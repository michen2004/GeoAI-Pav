using UnityEngine;
using System;
using System.IO;
using System.Linq;
using System.Collections;
using System.Collections.Generic;
using Stopwatch=System.Diagnostics.Stopwatch;
using L=System.Collections.Generic.List<object>;
namespace QixiaDesk {
internal sealed partial class PavilionMesh {
 internal void Record(HashSet<string> seen){
  foreach(var p in layers.Values){
   seen.UnionWith(p.inputs);
   foreach(var item in p.pieces)foreach(int slot in item.slots)if(slot<900)seen.Add("p"+slot);
  }
 }
 internal bool HasDraft=>layers.Values.Any(p=>p.preview);
 internal bool Uses(string k)=>layers.Values.Any(p=>p.inputs.Contains(k));
}
public sealed partial class GardenDesk {
 // Opt-in wall clock sampling after rendering. No camera buffers or image files are read.
 IEnumerator MeasureFrames(){
  yield return new WaitForSecondsRealtime(1.8f);
  var fence=new WaitForEndOfFrame();
  var times=new List<double>();yield return fence;
  var sw=Stopwatch.StartNew();double last=0;
  while(times.Count<180&&last<9000){
   yield return fence;
   double now=sw.Elapsed.TotalMilliseconds;times.Add(now-last);last=now;
  }
  times.Sort();
  Debug.Log("GARDEN_TIMING "+Screen.width+"x"+Screen.height+" frames="+times.Count+" fps="+(1000*times.Count/last).ToString("F1")+" p95_ms="+times[(int)(times.Count*.95)].ToString("F2")+" design="+crafting+" triangles="+model.triangles);
 }
 IEnumerator CheckNative(){
  yield return new WaitForSecondsRealtime(.55f);
  var test=FullChecks();
  while(true){
   try{if(!test.MoveNext())break;}
   catch(Exception e){Debug.LogError("NATIVE_FAILURE "+e);Application.Quit(2);yield break;}
   yield return test.Current;
  }
  Debug.Log("NATIVE_OK");Application.Quit(0);
 }
 IEnumerator FullChecks(){
  var onboarding=ArrivalTests();
  while(onboarding.MoveNext())yield return onboarding.Current;
  var suite=NativeTests();
  while(suite.MoveNext())yield return suite.Current;
 }
 IEnumerator ArrivalTests(){
  void Assert(bool ok,string what){if(!ok)throw new Exception("Arrival: "+what);}
  Assert(Loose&&studies.activeInHierarchy&&!model.Showing&&stones.Count==12,"white kit");
  Assert(!File.Exists(shelfPath),"test isolation");
  OpenBook(0);Assert(!finding,"locked before construction");
  var lo=Vector2.one*10000;var hi=-lo;
  foreach(var p in stones){
   Assert(p.renderer.bounds.min.y>-.01f&&p.renderer.bounds.min.y<.15f,"ground "+p.id);
   foreach(var vertex in p.shape.vertices){
    var v=cam.WorldToViewportPoint(p.item.TransformPoint(vertex));
    lo=Vector2.Min(lo,v);hi=Vector2.Max(hi,v);
   }
  }
  Debug.Log("ARRIVAL kit screen "+lo.ToString("F3")+" .. "+hi.ToString("F3"));
  Assert(lo.x>.31f&&hi.x<.99f&&lo.y>.04f&&hi.y<.85f,"screen placement");
  BeginBuild();Assert(guide==1&&model.IsDrawn(1)&&!model.IsDrawn(7)&&!studies.activeSelf,"base only");
  Set("sides",8);ApplyDesign(true);yield return null;
  MoveGuide(1);Assert(model.IsDrawn(2)&&!model.IsDrawn(7),"timber");
  Set("height",22f);Set("bracketType",5);ApplyDesign();yield return null;
  MoveGuide(1);Assert(model.IsDrawn(7)&&model.IsDrawn(10),"roof");
  Set("kick",2.5f);Palette(1);yield return null;
  MoveGuide(1);Assert(Made&&page==Stop.Desk&&model.Showing&&!crafting,"placed");
  Assert(File.Exists(shelfPath)&&design.I("sides")==8&&design.F("height")==22,"persistent desk");
  float angle=deskTurn;turnAfter=0;TurnTable(1);
  Assert(Mathf.Abs(deskTurn-angle-4.5f)<.01f,"rotation rate");holdTurn=true;
  angle=deskTurn;TurnTable(1);Assert(angle==deskTurn,"rotation pause");holdTurn=false;
  NewKit();Assert(Loose&&!model.Showing,"new kit");
  BeginBuild();MoveGuide(-1);Assert(Loose&&!crafting&&!finding&&!model.Showing,"early return");
  Revisit();Assert(Made&&design.I("sides")==8,"return to previous");
  displayed=null;design=initial.Snapshot();Recall();
  Assert(Made&&design.I("sides")==8&&design.F("kick")==2.5f,"resume");
  Debug.Log("ARRIVAL_STEPS_OK");yield return null;
  Go(Stop.Ceiling);skyAt=roomAt=1;tilt=6;spin=28;PositionCamera();
  OpenBook(5);CloseBook(3);Assert(page==Stop.Ceiling&&spin==28&&tilt==6&&skyAt==1,"walking viewpoint");
  DeskHome();string before=Archive();int prior=past.Count;
  OpenBook(0);
  Assert(finding&&model.Showing&&photosOpen&&showReference,"open reference photos first");
  var photos=new HashSet<string>();int locations=0;
  for(int n=0;n<8;n++){
   LoadVolume(n);Assert(!bookFailed&&Views.Count>=2&&RecordCaption()!="","photo chapter "+n);
   float k=Mathf.Min(Screen.width/W,Screen.height/H);
   Vector3 p=cam.WorldToScreenPoint(cam.transform.position+cam.transform.forward*5f);
   Vector2 centre=new Vector2((p.x-Screen.width*.5f)/k+800,(Screen.height*.5f-p.y)/k+450);
   Assert((centre-RightPrint.center).magnitude<1,"camera position "+centre);
   int hit=0;
   for(int j=0;j<9&&hit==0;j++){
    float dx=(j%3-1)*88*k,dy=(j/3-1)*79*k;
    hit=model.Pick(cam.ScreenPointToRay(new Vector3(p.x+dx,p.y+dy,0)));
   }
   Assert(hit>0,"camera missed "+n);
   Debug.Log("FIELD_VIEW "+n+" picked="+hit+" caption="+RecordCaption());
   string draft=D.Json(trial);
   var captures=new HashSet<string>();
   for(int i=0;i<Views.Count;i++){
    BrowsePrint(i);photos.Add(loadedPhoto);locations++;
    Assert(photograph&&photograph.width==960&&photograph.height>300,"jpeg "+loadedPhoto);
    Assert(PhotoInfo.S("page").StartsWith("https://commons.wikimedia.org/wiki/File:")&&PhotoInfo.S("licenseUrl").StartsWith("https://creativecommons.org/licenses/by-sa/")&&PhotoInfo.S("author").Length>0,"credit");
    Assert(((string)book.Map("sources").List(FieldView.S("source"))[1]).StartsWith("https://"),"history");
    Assert(showReference&&!bookFailed&&!missingDetail&&photoScale>=1&&RecordCaption()==Sample.S("name"),"reference "+n+"."+i);
    Assert(captures.Add(D.Json(reference))&&bookYaw==Sample.F("yaw")&&bookZoom==Sample.F("zoom"),"per-photo settings");
    Assert(model.IsDrawn(n==0?2:recordGroups[n]),"photo detail "+n+"."+i);
    if(n==5)Assert(reference.I("style")==new[]{9,9,8,12}[i],"ceiling match");
    if(n==5&&i==2)Assert(reference.I("rings")==7&&reference.F("twist")==18,"spiral match");
    if(n==4&&i==2)Assert(!model.Has(10)&&!model.Has(15),"open well");
    if(n==6)Assert(model.IsDrawn(3),"linked lintel");
    if(n==7)Assert(model.Part(10).size.y>1,"crown");
    Assert(RecordDesign!=design&&D.Json(trial)==draft,"reference isolated");
    foreach(L extra in (L)fieldGuide.List("more")[n]){
     Assert(((string)book.Map("sources").List((string)extra[1])[1]).StartsWith("https://"),"external reading");
    }
    float HeightFor(string k,int size)=>UiStyle(size,pine,TextAnchor.MiddleLeft,false,true).CalcHeight(new GUIContent(FieldView.S(k)),357);
    Assert(HeightFor("story",18)<=111&&HeightFor("cue",17)<=94,"text fit "+FieldView.S("title"));
    yield return null;
    photoWide=true;ReframePrint(true);yield return null;
    photoWide=false;ReframePrint(false);
   }
   CompareReference(false);
   bookYaw+=15;float keepAngle=bookYaw;
   BrowsePrint(0);Assert(bookYaw==keepAngle&&RecordDesign==design&&!bookFailed,"preserve own view");
   Assert(Archive()==before&&prior==past.Count,"inspection changed design");
   photoWhole=true;BookMask();ResetRecord();BookCamera();
   Assert(model.IsDrawn(1)&&model.IsDrawn(2)&&model.IsDrawn(7),"photo full");
   CompareReference(true);Assert(RecordDesign!=design&&!bookFailed,"back to reference");
  }
  Assert(photos.Count==fieldGuide.Map("photos").Count&&!Adopt(false),"every photograph");
  CompareReference(false);
  var saved=design;design=design.Snapshot();design["bracket"]=design["tip"]=design["ceiling"]=false;
  foreach(int n in new[]{3,7}){
   LoadVolume(n);Assert(missingDetail&&photoWhole&&model.IsDrawn(1)&&!model.IsDrawn(recordGroups[n]),"no substitute "+n);
  }
  LoadVolume(5);Assert(!missingDetail&&model.IsDrawn(9)&&!model.IsDrawn(12),"open roof");
  design=saved;LoadVolume(0);SetPhotoMode(false);SetPageValue("sides",4);SetPhotoMode(true);
  Assert(design.I("sides")==8&&trial.I("sides")==4&&Archive()==before,"user design");
  SetPhotoMode(false);Assert(trial.I("sides")==4,"trial retained");
  string prevTab=tab,prevSheet=sheet;tab="画样";sheet="p168";
  Assert(VolumeFor("roof")==7&&VolumeFor("heart")==5,"detail shortcuts");
  tab=prevTab;sheet=prevSheet;
  Debug.Log("PHOTO_OK "+photos.Count+" photos, "+locations+" views, all camera targets and links, hidden details, temporary study isolation");
  for(int n=0;n<8;n++){
   LoadVolume(n);Assert(!bookFailed&&Entry.Count>=7&&model.Showing,"volume "+n);
   compare=true;split=.56f;yield return null;
   if(n==3){
    var height=model.Part(3).size.y;offsetLayers=1.3f;RefreshBook();
    Assert(model.Part(3).size.y>height,"dougong");
    bookWide=true;SetPageValue("infill",2);
   }
   if(n==4){
    cover=1;RefreshBook();Assert(!model.IsDrawn(7)&&model.IsDrawn(8),"roof layer");
    cover=2;RefreshBook();Assert(!model.IsDrawn(8)&&model.IsDrawn(9),"ridge layer");
   }
   if(n==5){
    for(int t=7;t<=11;t++){SetPageValue("style",t);Assert(!bookFailed&&model.IsDrawn(12),"caisson "+t);}
    BudStage(1);BudStage(4);BudStage(8);Assert(trial.I("petals")==8,"composition");
   }
   fullView=true;compare=false;CentreBook();RefreshBook();
   Assert(model.IsDrawn(1)&&model.IsDrawn(2)&&model.IsDrawn(7),"wide "+n);
   yield return null;
   Assert(Archive()==before&&prior==past.Count,"book changed design");
  }
  Assert(seenVolumes==255,"index");
  TestSpiral();var revisions=RevisionTests();
  while(revisions.MoveNext())yield return revisions.Current;
  CloseBook(0);Assert(!finding&&Archive()==before&&model.Has(7),"return");
  int applications=0;
  for(int n=0;n<8;n++){
   int count=((List<object>)fieldGuide.List("volumes")[n]).Count;
   for(int i=0;i<count;i++){
    OpenBook(n);BrowsePrint(i);
    string title=Title;
    Assert(UseReference(FieldView,n)&&crafting&&!finding&&problem=="","apply "+n+"."+i+" "+problem);
    Assert(design.Count==index.Count&&Title==title&&design.Keys.All(index.ContainsKey),"no preview keys");
    Assert(n==0||design.I("sides")==8&&design.F("height")==22,"preserve columns "+n);
    var stored=Restore(Archive());
    Assert(stored.I("roofForm")==design.I("roofForm")&&!fallback,"restore "+n+"."+i);
    if(n==4){
     Assert(design.I("roofForm")==new[]{3,1,2}[i]&&model.Has(10)==(i!=2),"roof transfer");
     Assert(model.Has(12)==(i!=2)&&model.Has(15)==(i!=2),"ceiling clearance");
    }
    if(n==5&&i==2)Assert(design.I("style")==8&&design.F("twist")==18,"spiral transfer");
    if(n==7)Assert(design.I("tipType")==7+i&&model.Has(10),"crown transfer");
    History(false);ApplyDesign(true);Assert(Archive()==before,"undo reference "+n+"."+i);
    applications++;yield return null;
   }
  }
  ReferenceChoices(4);Assert(options[1].Contains("重檐")&&options[2].Contains("盝顶"),"roof picker names");
  PickChoice(2);Assert(design.I("roofForm")==2&&!model.Has(10),"workshop reference picker");
  Set("roofForm",1);ApplyDesign(true);Assert(model.Has(10)&&model.Has(15),"restore covered roof");
  History(false);ApplyDesign(true);History(false);ApplyDesign(true);
  Assert(Archive()==before,"undo roof choices");
  Debug.Log("REFERENCE_APPLY_OK "+applications+" views, JSON, undo, inline picker, vent clearance");
  OpenBook(0);SetPhotoMode(false);SetPageValue("sides",6);Adopt(false);
  Assert(crafting&&design.I("sides")==6&&past.Count==prior+1,"apply");
  History(false);ApplyDesign();Assert(Archive()==before,"undo applied sample");
  OpenBook(6);SetPhotoMode(false);Adopt(true);Assert(tab=="画样"&&template!=null&&templateSheet=="p435","trace");yield return null;
  CopyPattern();PickChoice(1);Assert(sheet=="p88"&&design["p88"]!=null,"transfer");yield return null;
  template=null;OpenSection("base");
  Debug.Log("BOOK_OK 8 volumes + 5 ceilings + wipe + isolated preview + adoption + tracing + reuse");
  design=initial.Snapshot();personal=false;ClearWorkspace();ApplyDesign(true);SetView(0);
  File.Delete(shelfPath);
 }
 IEnumerator NativeTests(){
  void Verify(bool ok,string msg){if(!ok)throw new Exception(msg);}
  var seen=new HashSet<string>{"solo","layer","frame","roof","yaw","p9"};
  int runs=0;
  void Build(string name){
   ApplyDesign();runs++;
   Verify(problem==""&&model.Count>=1&&model.triangles>0&&model.all.size.sqrMagnitude<1e10f,name+" "+problem);
   model.Record(seen);
  }
  void Reset(){design=new D();design.Merge(initial);}
  SwitchMode(true);Reset();Build("initial");
  Debug.Log("BASE "+model.Count+" parts, "+model.triangles+" tris, bounds "+model.all+" materials "+resources.Map("materials").Count);
  Verify(Archive()==D.Json(new D{{"schema","qixia.live.v2"},{"template","Qixia-Zaojing"},{"design",Reference}}),"one default");
  Reset();design=Restore(Archive());Build("roundtrip");
  Verify(design.Count==386&&index.Count==design.Count&&fields.All(x=>x.S("kind")!="object"),"field count");
  for(int n=3;n<=16;n++){
   design["sides"]=n;design["gate1"]=1;design["gate2"]=2;design["gate3"]=3;design["gate4"]=n>=5?4:0;Build("sides "+n);
   Verify(model.Has(7)&&model.Has(3)&&model.Has(2)&&model.Has(13)&&model.Has(12),"missing "+n);
   yield return null;
  }
  Debug.Log("SHAPES 3..16");
  for(int mode=1;mode<=3;mode++){
   Reset();design["roofForm"]=mode;
   foreach(int n in new[]{3,4,6,8,16}){
    design["sides"]=n;Build("roof form "+mode+" sides "+n);
    Verify(model.Has(7)&&model.Has(8)&&model.Has(9)&&model.Has(10)==(mode!=2)&&model.Has(15)==(mode!=2),"roof layers");
    yield return null;
   }
  }
  Reset();
  design["sides"]=4;design["roofForm"]=2;Build("octagon over square");
  Verify(model.Part(7).extents.x>design.F("radius")+design.F("overhang")*.72f*design.F("jump"),"eaves clearance");
  float oldTop=model.Part(7).center.y;
  design["height"]=design.F("height")+4;Build("vent follows column");
  Verify(Mathf.Abs(model.Part(7).center.y-oldTop-4)<.001f,"vent height");
  design["ventRatio"]=.45f;Build("wider vent");Verify(model.Rebuilt>0,"vent change");
  design["roofForm"]=1;Build("double");float oldCrown=model.Part(10).center.y;
  design["rise"]=design.F("rise")+3;Build("upper roof lift");
  Verify(Mathf.Abs(model.Part(10).center.y-oldCrown-3)<.001f,"crown lift");
  Reset();design["roofForm"]=3;Build("porch");
  design["porchReach"]=11f;Build("porch reach");
  Verify(model.Part(1).max.x>model.Part(2).max.x,"porch support");
  design["gate1"]=3;Build("porch rotation");Verify(-model.Part(2).min.x>model.Part(2).max.x,"porch gate");
  var legacyRoof=initial.Snapshot();
  foreach(var item in fields.Where(f=>f.S("ref").StartsWith("Garden_")))legacyRoof.Remove(item.S("id"));
  design=Restore(D.Json(legacyRoof));Build("pre-roof archive");Verify(design.I("roofForm")==0&&!fallback&&legacyRoof.Count==372,"old roof default");
  Debug.Log("ROOF_LINKS_OK eaves, height, crown, porch, entry rotation, 372-field legacy");
  Reset();design["style"]=12;design["flowerPanel"]=true;Build("painted ceiling");
  Verify(!model.Has(15)&&model.Has(12),"panels");
  int menu=0;
  foreach(var f in fields.Where(f=>f.S("kind")=="menu")){
   Reset();string k=f.S("id");
   if(k=="layer")design["solo"]=true;
   if(k=="ventSides")design["roofForm"]=2;
   if(k=="capType"||k=="p275")design["style"]=0;
   if(k=="p329")design["railType"]=1;
   for(int j=0;j<f.List("options").Count;j++){
    design[k]=Code(f,j);Verify(Option(k)==(string)f.List("options")[j],"menu "+k);Build(k+"="+j);menu++;
    if(!model.Uses(k)&&k!="layer")Debug.LogWarning("INACTIVE "+k+"="+j);
    if(menu%3==0)yield return null;
   }
  }
  Debug.Log("MENUS "+menu);
  int curves=0;
  foreach(string k in book.List("nibs")){
   Reset();EnableSheet(k);design[k]=D.Copy(index[k].List("drawing"));
   Build("curve "+k);
   if(!model.Uses(k))Debug.LogWarning("CURVE NOT USED "+k);else curves++;
   yield return null;
  }
  Debug.Log("CURVES "+curves);
  Reset();design["style"]=0;design["p253"]=false;Build("manual support height");
  Reset();design["p319"]=true;Build("octagonal post");
  Verify(curves==16&&index.Keys.All(seen.Contains),"missing inputs "+string.Join(",",index.Keys.Except(seen)));
  Debug.Log("INPUTS_OK "+index.Count+" fields, "+curves+" curves");
  Reset();
  var legacy=design.Snapshot();foreach(var id in retired)legacy[id]="";
  legacy["p428"]=new D();legacy["heart"]=4;legacy["style"]=6;legacy["tipType"]=6;
  legacy["p424"]=D.Copy(index["p424"].List("drawing"));legacy["capType"]=5;
  design=Restore(D.Json(legacy));Build("legacy");
  Verify(fallback&&design.Count==index.Count&&design.I("style")==0&&design.I("heart")==4&&design.I("tipType")==0&&design.I("capType")==5&&design["p424"] is L,"old archive");
  Verify(!retired.Any(design.ContainsKey),"retired field");
  Debug.Log("MIGRATE_OK");
  var silhouettes=new HashSet<int>();
  for(int i=0;i<6;i++){
   Reset();design["heart"]=i;Build("medallion "+i);
   Verify(model.Has(15)&&silhouettes.Add(model.triangles),"missing or repeated ornament "+i);
   float high=model.Part(15).size.y;int totals=model.triangles;
   design["eyeBeads"]=0;Build("plain rim");
   Verify(model.triangles<totals,"rim bead count");
   if(i!=5){
    design["eyeDepth"]=2.2f;Build("relief");
    Verify(model.Part(15).size.y>high,"relief unchanged "+i);
   }
   if(i==3||i==4){
    totals=model.triangles;design["plate"]=false;Build("pierced");
    Verify(model.Has(15)&&model.triangles<totals,"pierced "+i);
   }
  }
  foreach(var ink in book.Map("presets").Map("p424")){
   Reset();design["p424"]=D.Copy((L)ink.Value);
   design=Restore(Archive());Build("drawing "+ink.Key);
   Verify(model.Has(15)&&D.Json(design["p424"])==D.Json(ink.Value),"saved pen paths");
  }
  Debug.Log("EYES_OK 6 reliefs, bead rings, 2 pierced bases, 4 ink presets");
  Reset();Build("reset");
  var column=model.Part(2);var stone=model.Part(1);var top=model.Part(3);var roof=model.Part(7);var bench=model.Part(5);
  var h=design.F("height");
  var sw=new Stopwatch();var samples=new List<double>();
  for(int j=1;j<=65;j++){
   design["height"]=h+.04f*j;sw.Restart();ApplyDesign();sw.Stop();if(j>1)samples.Add(sw.Elapsed.TotalMilliseconds);
   Verify(problem==""&&Mathf.Abs(model.Part(3).center.y-top.center.y-.04f*j)<.002f&&Mathf.Abs(model.Part(7).center.y-roof.center.y-.04f*j)<.002f,"height linkage");
   Verify(model.Part(1)==stone&&model.Part(5)==bench&&model.Part(2).max.y>column.max.y,"base linkage");
   yield return null;
  }
  samples.Sort();
  Debug.Log("HEIGHT 64 mean="+samples.Average().ToString("F3")+"ms p95="+samples[60].ToString("F3")+"ms groups="+model.LastGroups);
  design["p210"]="#aa2233";Build("color");Verify(model.Rebuilt==0,"color invalidation");
  design["yaw"]=31;Build("rotation");Verify(model.Rebuilt==0,"yaw invalidation");
  design["course"]=design.F("course")+.1f;float old=model.Part(3).center.y;Build("stone");
  Verify(Mathf.Abs(model.Part(3).center.y-old-.1f*design.I("tiers"))<.002f,"deck lift");
  foreach(string field in new[]{"radius","rise","railHigh","p210","idle"}){
   Reset();Build("warm");samples.Clear();var frames=new List<double>();
   tab="全谱";
   for(int j=0;j<36;j++){
    if(field=="p210")design[field]=j%2==0?"#cc5544":"#dd6655";
    else if(field!="idle")design[field]=initial.F(field)+.018f*j;
    sw.Restart();if(field!="idle"){sliderKey=field;ApplyDesign();sliderKey="";}sw.Stop();
    if(j>3)samples.Add(sw.Elapsed.TotalMilliseconds);
    Verify(problem=="",field+" failed");
    yield return null;
    if(j>3)frames.Add(Time.unscaledDeltaTime*1000);
   }
   samples.Sort();frames.Sort();string groups=model.LastGroups;
   Build("release "+field);
   Verify(!model.HasDraft,"draft after release "+field);
   Debug.Log("DRAG "+field+" mean="+samples.Average().ToString("F3")+"ms p95="+samples[30].ToString("F3")+"ms groups="+groups+" avg frame="+frames.Average().ToString("F3")+"ms p95="+frames[30].ToString("F3")+"ms");
  }
  tab="常用";Reset();Build("base");int faces=model.triangles;design["p9"]=true;Build("merged");
  Verify(faces==model.triangles,"merge");
  Reset();fine=true;Build("fine");Debug.Log("DETAIL "+model.triangles);
  fine=false;Reset();design["solo"]=true;Build("solo");Verify(!model.Has(1)&&model.Has(7),"solo");
  SwitchMode(false);Build("tour");Verify(model.Has(1)&&model.Has(7),"tour");
  Draw(Example,8);Build("ink");Verify(model.Uses("p88")&&model.Uses("p424"),"tour ink");
  Go(Stop.Rail);roomAt=1;PositionCamera();yield return null;
  Go(Stop.Ceiling);skyAt=1;PositionCamera();yield return null;
  SwitchMode(true);design["solo"]=false;Build("return");
  var history=Archive();
  Set("height",initial.F("height")+2);Build("set");
  History(false);Build("undo");Verify(Archive()==history,"undo history");
  History(true);Build("redo");Verify(design.F("height")==initial.F("height")+2,"redo");
  History(false);Build("undo again");
  Sheet("p424");Build("sheet");var prevInk=Archive();
  ModifyPoint(1);Build("add knot");Verify(Archive()!=prevInk,"ink edit");
  History(false);Build("undo knot");Verify(Archive()==prevInk,"undo knot");
  OpenSection("base");SetView(0);Build("final view");
  foreach(int n in new[]{3,4,6,8,16}){
   design["sides"]=n;Build("focus "+n);
   var ray=new Ray(SkyEye(),Vector3.up);
   int g=model.Pick(ray);
   Verify(g==12||g==15,"sky blocked "+n+" g="+g);
   yaw=Angle(false);float r=R;
   var seatRay=new Ray(Dir(yaw)*r*.32f+Vector3.up*(Floor+applied.F("seatHigh")-.18f),Dir(yaw));
   Verify(model.Pick(seatRay)==5,"bench "+n);
   yield return null;
  }
  Debug.Log("CAMERA and UNDO OK");
  Reset();Build("factory");SetView(0);
  var dir=Path.Combine(Path.GetDirectoryName(Application.consoleLogPath),Path.GetFileNameWithoutExtension(Application.consoleLogPath)+"-"+DateTime.Now.ToString("HHmmssfff"));
  Directory.CreateDirectory(dir);
  File.WriteAllText(Path.Combine(dir,"native-design.json"),Archive());
  model.SaveGLB(Path.Combine(dir,"native-design.glb"));
  Debug.Log("EXPORT "+dir+" tris="+model.triangles+" checks="+runs);
 }
}
}
