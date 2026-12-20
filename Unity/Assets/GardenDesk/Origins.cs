using UnityEngine;
using System;
using System.Linq;
using L=System.Collections.Generic.List<object>;
namespace QixiaDesk {
internal sealed partial class PavilionMesh {
 internal void StudyMask(int chapter,bool whole,int cover,bool wide,int highlightId,bool openRoof=false,bool centreOnly=false){
  Filter(0,0,0,highlightId,true);
  if(whole)return;
  foreach(var l in layers.Values){
   int id=l.group;
   bool on=false;
   switch(chapter){
    case 0:on=id!=16;break;
    case 1:on=id==1||id==13;break;
    case 2:on=id>=1&&id<=5;break;
    case 3:on=id==3||wide&&(id==2||id==4);break;
    case 4:on=id==7&&cover==0||id==8&&cover!=2||id==9||id==10;break;
    case 5:on=openRoof?id==8||id==9:centreOnly?id==15:id==12||id==15;break;
    case 6:on=id==2||id==4||id==3&&wide;break;
    case 7:on=id==10;break;
   }
   l.parent.SetActive(on&&l.visible);
  }
 }
 internal bool IsDrawn(int id)=>layers.TryGetValue(id,out var l)&&l.parent.activeInHierarchy;
}
public sealed partial class GardenDesk {
 bool finding,bookWide,fullView,compare,bookWire,movePage,turnWipe,wasWorkshop,bookFailed;
 int volume,cover,seenVolumes,lit,returnPage;
 float bookPitch,bookYaw,bookZoom,offsetLayers,split,bookNextPick,bookOpenAt;
 Vector2 lastPointer,bookStart;
 Vector3 lastPick;
 Vector4 lastAngles,lastRoom;
 D trial;
 string trialError;
 static readonly string[] chapters={"亭与形制","台基石作","柱梁木作","斗拱铺作","屋顶瓦作","封顶构造","额枋彩绘","宝顶装饰"};
 static readonly string[] numerals={"壹","贰","叁","肆","伍","陆","柒","捌"};
 static readonly string[] areas={"base","stone","wood","bracket","roof","well","paint","roof"};
 static readonly string[] cues={
  "俯看屋脊交会的位置。换一副柱网，沿着每条脊找到下方的柱头。",
  "在素面、菱花与莲华之间切换。留意栏板上的起伏，和两柱之间的透空。",
  "调节柱高，看哪些构件随柱头上移。这里的柱网采用规则多边形。",
  "换式后拉开各层，观察栌斗、拱臂、散斗与承枋。选层叠挑昂，切到整圈看补间。",
  "揭去瓦片，再移走椽列。比较四周檐角的起翘与汇向一点的角梁。",
  "试着改变层数，或由一瓣莲花推演出完整井心。",
  "在一根额枋上试排纹样。选「临摹」可沿着底稿画出自己的曲线。",
  "转动宝顶观察轮廓。选「临摹」可以画一条母线，旋转生成新的宝顶。"};
 int VolumeFor(string key){
  if(key=="roof"&&(tab=="画样"&&sheet=="p168"||picked==10||alone==10||panel.StartsWith("宝顶 ·")))return 7;
  return key=="heart"?5:Mathf.Max(0,Array.IndexOf(areas,key));
 }
 static int ChapterOf(int g)=>g==1||g==13?1:g==2||g==5?2:g==3?3:g==4||g==14?6:g==10?7:g==12||g==15?5:g>=7?4:0;
 L Entry=>volume==5?CeilingStory():
  volume==7?new L{"","北京 · 御花园","屋脊尽头，还要加什么？","万春亭、千秋亭的宝顶分成上下两部分。下部是彩色琉璃制成的宝瓶，上部如一柄鎏金的伞盖。两种材料把视线引向亭顶。","","twin","轮廓取意"}:book.Map("excerpts").List(areas[volume]);
 public void Explore(){if(Made)OpenBook(0);else if(!crafting)BeginBuild();}
 void OpenBook(int n){
  if(!Made||finding)return;
  if(!Acceptable())return;
  wasWorkshop=crafting;returnPage=(int)page;
  lastAngles=new Vector4(spin,pan,tilt,zoom);lastRoom=new Vector4(roomAt,skyAt,drawer,veil);
  finding=true;crafting=tour=look=pen=hideUI=turn=false;
  popup=editKey="";interrupted=true;wire=false;veil=0;ShowStage();
  cam.GetComponent<FinishPass>().wire=false;
  photosOpen=fieldGuide!=null;showReference=true;
  LoadVolume(n);
 }
 void LoadVolume(int n){
  DismissList();volume=Mathf.Clamp(n,0,7);seenVolumes|=1<<volume;
  fullView=bookWide=movePage=turnWipe=compare=bookWire=false;
  split=.49f;offsetLayers=.61f;lit=cover=0;bookOpenAt=Time.unscaledTime;
  trial=design.Snapshot();
  switch(volume){
   case 0:trial["roof"]=true;trial["ridgeOn"]=true;break;
   case 1:trial["rail"]=true;trial["railType"]=8;trial["relief"]=5;break;
   case 2:trial["seat"]=trial["beams"]=true;break;
   case 3:trial["bracket"]=true;break;
   case 4:trial["roof"]=trial["p153"]=trial["tile"]=true;break;
   case 5:trial["roof"]=true;if(trial.I("roofForm")==2)trial["roofForm"]=0;StartCeiling();break;
   case 6:trial["paintOn"]=true;break;
   case 7:trial["roof"]=trial["tip"]=true;if(trial.I("roofForm")==2)trial["roofForm"]=0;
    break;
  }
  NewRecord();CentreBook();RefreshBook();Ring(.89f+.048f*volume);
 }
 void CentreBook(){
  bookPitch=fullView?17:new float[]{76,24,12,19,39,-89.97f,1.7f,6}[volume];
  bookYaw=trial.F("yaw")+(fullView?22:volume==6||volume==5?0:volume==3?38:18);
  if(!fullView&&IsEye&&trial.B("p407"))bookPitch=-20;
  bookZoom=1;
 }
 void RefreshBook(){
  // Only the temporary copy contains the demonstration flags. Neither is a design socket.
  var inspect=(photosOpen?RecordDesign:trial).Snapshot();inspect["solo"]=false;
  if(!photosOpen&&volume==3&&!fullView&&!bookWide){inspect["_studyBracket"]=true;inspect["_separate"]=offsetLayers;}
  try{
   model.UpdateModel(inspect,index,resources.Map("materials"),fine,true,false);
   bookFailed=false;trialError="";
  }catch(Exception ex){bookFailed=true;trialError=ex.Message;}
  lastPick=Vector3.positiveInfinity;BookMask();if(photosOpen)ResetRecord();BookCamera();
 }
 void BookMask(){
  if(photosOpen){RecordMask();return;}
  model.StudyMask(volume,fullView,cover,bookWide,lit,IsExposed,IsEye&&model.Has(15));
  cam.GetComponent<FinishPass>().wire=bookWire;
 }
 void BookCamera(){
  var finish=cam.GetComponent<FinishPass>();
  if(!photosOpen&&compare)finish.Ink(split,Mathf.Min(Screen.width/W,Screen.height/H));else finish.proof=Vector4.zero;
  if(photosOpen){RecordCamera();return;}
  int group=volume==1?13:volume==2?2:volume==3?3:volume==4?9:volume==5?12:volume==6?4:volume==7?10:0;
  var b=fullView?model.all:model.Part(group);
  Vector3 target=b.center;
  float fov=44,dist=Mathf.Max(b.size.x,b.size.y,b.size.z,1f)*1.91f;
  if(!fullView){
   if(volume==1)target.y=Mathf.Max(.1f,b.center.y*.76f);
   if(volume==2||volume==3&&bookWide){
    var low=model.Part(volume==2?1:2);b.Encapsulate(low);b.Encapsulate(model.Part(3));
    target=b.center;dist=Mathf.Max(b.size.x,b.size.y,b.size.z)*1.94f;
   }
   if(volume==4){b.Encapsulate(model.Part(10));target=b.center;}
   if(volume==5){
    if(IsExposed){
     b=model.Part(9);if(model.Has(8))b.Encapsulate(model.Part(8));
    }else if(IsEye&&model.Has(15))b=model.Part(15);
    else if(model.Has(15))b.Encapsulate(model.Part(15));
    target=b.center;
    float horizontal=Mathf.Max(b.size.x,b.size.z,.5f);
    dist=1.82f*horizontal+.5f*b.size.y;
    if(!IsEye&&!IsExposed){
     target.y=trial.F("course")*trial.I("tiers")+trial.F("height")+trial.F("p242")-2.56f+
       (trial.I("style")>=7?trial.F("p399"):0)+(trial.I("style")>=7&&trial.I("style")<12?.4f*trial.F("depth"):0);
     dist=1.91f*horizontal;
    }
   }
   if(volume==6){
    float a=Mathf.PI/trial.I("sides"),r=trial.F("radius");
    float h=trial.F("course")*trial.I("tiers")+trial.F("height")-(trial.B("bracket")?trial.F("stack"):0)-trial.F("p51")*.61f;
    target=Dir(trial.F("yaw"))*r*Mathf.Cos(a)+Vector3.up*h;
    dist=Mathf.Max(4,3.47f*r*Mathf.Sin(a));
   }
  }
  var lookDir=Dir(bookYaw)*Mathf.Cos(bookPitch*Mathf.Deg2Rad)+Vector3.up*Mathf.Sin(bookPitch*Mathf.Deg2Rad);
  cam.transform.SetPositionAndRotation(target+lookDir*dist*bookZoom,Quaternion.LookRotation(-lookDir,Vector3.up));
  float k=Mathf.Min(Screen.width/W,Screen.height/H);
  // Fit the projected model to the scaled page, including margins on tall windows.
  fov=2*Mathf.Rad2Deg*Mathf.Atan(Mathf.Tan(fov*.5f*Mathf.Deg2Rad)*Screen.height/(H*k));
  cam.fieldOfView=fov;
  var p=Matrix4x4.Perspective(fov,cam.aspect,.035f,3600);
  p.m02=.161f*W*k/Screen.width;p.m12=-.017f*H*k/Screen.height;cam.projectionMatrix=p;
  background.SetFloat("_Aspect",cam.aspect);background.SetFloat("_Room",0);background.SetFloat("_Turn",0);
  Shader.SetGlobalFloat("_QiFlash",0);Shader.SetGlobalFloat("_QiRoom",.63f);
 }
 // Destination 0 = table, 1 = editor, 2 = visit, 3 = previous page.
 void CloseBook(int destination){
  if(!finding)return;
  if(destination==3)destination=wasWorkshop?1:returnPage==0?0:3;
  DismissList();finding=movePage=turnWipe=false;cam.GetComponent<FinishPass>().wire=false;
  cam.GetComponent<FinishPass>().proof=Vector4.zero;
  ReleasePrint();photosOpen=photoWide=false;reference=null;
  model.Place(true);trial=null;
  if(destination==0){DeskHome();return;}
  page=Stop.Desk;crafting=false;roomAt=skyAt=drawer=0;
  if(destination==1){
   SwitchMode(true);ApplyDesign(true);Filter();AtelierCamera();
  }else{
   ApplyDesign(true);Go(destination==2?Stop.Rail:(Stop)returnPage);
   if(destination==3){
    spin=lastAngles.x;pan=lastAngles.y;tilt=lastAngles.z;zoom=lastAngles.w;
    roomAt=lastRoom.x;skyAt=lastRoom.y;drawer=lastRoom.z;veil=lastRoom.w;
   }
   Filter();PositionCamera();
  }
 }
 bool Adopt(bool trace){
  if(bookFailed||photosOpen)return false;
  var patch=trial.Snapshot();int n=volume;bool trialCap=trial.B("p407");
  patch["solo"]=false;
  try{model.UpdateModel(patch,index,resources.Map("materials"),fine,true,false);}
  catch(Exception e){trialError=e.Message;return false;}
  CloseBook(1);
  picked=alone=phase=0;lift=0;labels=wire=false;
  OpenSection(IsEye?"heart":areas[n]);manualCamera=false;
  string draw=n==1?"p333":n==2?"p88":n==4?"p145":n==5?(ceilingPage==CeilingPage.Timber?"p266":IsEye&&trialCap?"p284":"p424"):n==6?"p435":"p168";
  Commit(()=>{design=patch;if(trace){EnableSheet(draw);design[draw]=D.Copy((L)(design[draw]??index[draw]["drawing"]));}},true);
  ApplyDesign(true);Filter();
  if(trace){tab="画样";sheet=draw;ResetPad();Detail();BeginTracing();}
  else SetView(IsEye?15:n==5?4:n==6?6:n==7?10:n==4?1:0);
  Toast(trace?"拖动结点或另起一笔，淡金色线条是临摹底稿。":"试样已带回营造，可撤销。点「成亭」更新书案。");
  return true;
 }
 void BookUpdate(){
  if(popup!=""){if(Input.GetKeyDown(KeyCode.Escape))DismissList();return;}
  if(photosOpen&&photoWide&&Input.GetKeyDown(KeyCode.Escape)){photoWide=false;LimitCentre();return;}
  if(Input.GetKeyDown(KeyCode.Escape)||Input.GetKeyDown(KeyCode.F3)){CloseBook(3);return;}
  if(Input.GetKeyDown(KeyCode.F2)){CloseBook(1);return;}
  if(Input.GetKeyDown(KeyCode.LeftArrow))LoadVolume((volume+7)%8);
  if(Input.GetKeyDown(KeyCode.RightArrow))LoadVolume((volume+1)%8);
  BookCamera();
  if(photosOpen){
   if(Input.GetKeyDown(KeyCode.UpArrow))BrowsePrint(photoIndex-1);
   if(Input.GetKeyDown(KeyCode.DownArrow))BrowsePrint(photoIndex+1);
   return;
  }
  if(fullView&&!compare&&!movePage&&Time.unscaledTime>=bookNextPick&&(Input.mousePosition-lastPick).sqrMagnitude>1){
   lastPick=Input.mousePosition;
   bookNextPick=Time.unscaledTime+.11f;
   float k=Mathf.Min(Screen.width/W,Screen.height/H);
   float x=(Input.mousePosition.x-Screen.width/2)/k+800,y=(Screen.height/2-Input.mousePosition.y)/k+450;
   int id=x>=222&&x<=1120&&y>=155&&y<=774?model.Pick(cam.ScreenPointToRay(Input.mousePosition)):0;
   if(id!=lit){lit=id;BookMask();}
  }
 }
 void SetPageValue(string k,object value){
  trial[k]=value;RefreshBook();
 }
 void BudStage(int n){
  trial["heart"]=3;trial["p407"]=false;trial["style"]=10;
  trial["p424"]=D.Copy(book.Map("presets").Map("p424").List("双莲"));
  trial["petals"]=n;trial["rings"]=n==1?2:n==4?3:4;
  RefreshBook();
 }
}
}
