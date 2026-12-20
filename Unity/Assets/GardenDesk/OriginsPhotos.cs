using System;
using System.IO;
using UnityEngine;
using L=System.Collections.Generic.List<object>;
namespace QixiaDesk {
public sealed partial class GardenDesk {
 // A reference is rebuilt from a clean template, never from the player's history or the study draft.
 D fieldGuide,reference;
 bool showReference;
 D RecordDesign=>showReference?reference:design;
 D Sample=>FieldView.Map("sample");
 void CompareReference(bool enabled){
  showReference=enabled;photoWhole=false;photoDrag=0;RefreshBook();
 }
 bool photosOpen,photoWide,photoWhole,missingDetail;
 Texture2D photograph;
 string loadedPhoto;
 int photoIndex,photoDrag;
 float photoScale;
 Vector2 photoCentre;
 static readonly Rect LeftPrint=new Rect(239,210,424,500);
 static readonly Rect RightPrint=new Rect(677,210,424,500);
 static readonly Rect WidePrint=new Rect(239,210,862,500);
 Rect PhotoRect=>photoWide?WidePrint:LeftPrint;
 L Views=>(L)fieldGuide.List("volumes")[volume];
 D FieldView=>(D)Views[photoIndex];
 D PhotoInfo=>fieldGuide.Map("photos").Map(FieldView.S("id"));
 static readonly int[] recordGroups={0,1,2,3,7,12,4,10};
 static readonly float[] recordAngles={8,14,3,-12,26,-89.97f,-3,4};
 void InitFieldGuide(){
  try{
   var guide=D.Read(File.ReadAllText(Local("FieldPhotos.json")));
   var volumes=guide.List("volumes");
   if(volumes.Count!=chapters.Length)throw new InvalidDataException("卷目数量不符");
   foreach(L views in volumes){
    if(views.Count==0)throw new InvalidDataException("缺少观察位置");
    foreach(D v in views){
     var example=v.Map("sample");
     if(example.S("name")==""||example.F("zoom")<=0||example.Map("model")==null)
      throw new InvalidDataException("缺少参考式 "+v.S("id"));
    }
   }
   fieldGuide=guide;
  }
  catch(Exception e){Debug.LogWarning("实景目录未载入 "+e.Message);}
 }
 void ReleasePrint(){
  if(photograph)Destroy(photograph);
  photograph=null;loadedPhoto=null;photoDrag=0;
 }
 void BrowsePrint(int i,bool refresh=true){
  photoIndex=(i+Views.Count)%Views.Count;
  var file=PhotoInfo.S("file");
  if(loadedPhoto!=file){
   ReleasePrint();
   try{
    photograph=LoadPicture(file);
    if(photograph.width<4)throw new IOException(file);
    loadedPhoto=file;
   }catch(Exception e){ReleasePrint();Debug.LogWarning("实景照片未载入 "+e.Message);}
  }
  ReframePrint(false);
  reference=PhotoModel(FieldView);
  if(refresh&&showReference){photoWhole=false;RefreshBook();}
 }
 void ReframePrint(bool whole){
  photoDrag=0;
  var v=FieldView;
  photoScale=whole?1:v.F("z");
  photoCentre=whole?new Vector2(.5f,.5f):new Vector2(v.F("x"),v.F("y"));
  LimitCentre();
 }
 void NewRecord(){
  photoWide=photoWhole=missingDetail=false;photoIndex=photoDrag=0;
  if(!photosOpen)return;
  int style=design.I("style");
  string preferred=volume==5&&design.B("ceiling")?(style>=12?"Flowers":style==8?"Stage":"Dragon"):"";
  int first=Views.FindIndex(v=>((D)v).S("id")==preferred);
  BrowsePrint(Mathf.Max(0,first),false);
 }
 void SetPhotoMode(bool open){
  if(photosOpen==open||open&&fieldGuide==null)return;
  photosOpen=open;photoWide=false;photoDrag=0;
  movePage=turnWipe=false;lit=0;
  if(open){BrowsePrint(photoIndex,false);photoWhole=false;}
  else CentreBook();
  RefreshBook();
 }
 void RecordMask(){
  bool present=model.Has(recordGroups[volume]);
  if(volume==4)present|=model.Has(8)||model.Has(9);
  bool openRoof=volume==5&&(!RecordDesign.B("ceiling")||RecordDesign.I("roofForm")==2)&&model.Has(9);
  if(volume==5)present|=model.Has(15)||openRoof;
  missingDetail=volume!=0&&!present;
  photoWhole=photoWhole||volume==0||missingDetail;
  model.StudyMask(volume,photoWhole,0,volume!=6||showReference,0,openRoof);
  cam.GetComponent<FinishPass>().wire=false;
 }
 void ResetRecord(){
  if(showReference&&(!photoWhole||volume==0)){
   bookPitch=Sample.F("pitch");bookYaw=Sample.F("yaw");bookZoom=Sample.F("zoom");photoDrag=0;return;
  }
  bookPitch=photoWhole?10:recordAngles[volume];
  bookYaw=RecordDesign.F("yaw")+(photoWhole?21:volume==3?180f/RecordDesign.I("sides")+13:volume==2||volume==4||volume==1?18:0);
  bookZoom=1;photoDrag=0;
 }
 void RecordCamera(){
  Bounds b=model.all;
  if(!photoWhole){
   bool start=true;
   for(int i=1;i<=15;i++)if(model.IsDrawn(i)){
    if(start){b=model.Part(i);start=false;}else b.Encapsulate(model.Part(i));
   }
  }
  var target=b.center;
  float radius=RecordDesign.F("radius"),half=Mathf.PI/RecordDesign.I("sides");
  float span=Mathf.Max(.25f,b.size.x,b.size.z,b.size.y*.87f);
  if(!photoWhole){
   if(volume==3){
    var br=model.Part(3);
    target=Dir(RecordDesign.F("yaw")+half*Mathf.Rad2Deg)*radius+Vector3.up*br.center.y;
    span=Mathf.Max(br.size.y*1.73f,Mathf.Min(radius*2*Mathf.Sin(half),br.size.y*3.1f),1.4f);
   }else if(volume==6){
    var beam=model.Part(4);
    target=Dir(RecordDesign.F("yaw"))*(radius*Mathf.Cos(half))+Vector3.up*(beam.center.y-beam.size.y*.18f);
    span=Mathf.Max(radius*2*Mathf.Sin(half),model.Part(4).size.y,1.5f);
   }else if(volume==5){
    span=Mathf.Max(b.size.x,b.size.z,1);
   }
  }
  var dir=Dir(bookYaw)*Mathf.Cos(bookPitch*Mathf.Deg2Rad)+Vector3.up*Mathf.Sin(bookPitch*Mathf.Deg2Rad);
  float k=Mathf.Min(Screen.width/W,Screen.height/H);
  // Frame the measured object in the right aperture, even on a letterboxed window.
  const float fov=40;
  float window=RightPrint.width*k*.85f;
  float dist=span*Screen.height/(2*window*Mathf.Tan(fov*.5f*Mathf.Deg2Rad))*bookZoom;
  cam.transform.SetPositionAndRotation(target+dir*dist,Quaternion.LookRotation(-dir,Vector3.up));
  cam.fieldOfView=fov;
  var p=Matrix4x4.Perspective(fov,cam.aspect,.027f,Mathf.Max(3600,dist+span*2));
  p.m02=(W-2*RightPrint.center.x)*k/Screen.width;
  p.m12=(2*RightPrint.center.y-H)*k/Screen.height;
  cam.projectionMatrix=p;
  background.SetFloat("_Aspect",cam.aspect);background.SetFloat("_Room",0);background.SetFloat("_Turn",0);
  Shader.SetGlobalFloat("_QiFlash",0);Shader.SetGlobalFloat("_QiRoom",.63f);
 }
 // Keep an unmodified JPEG. The viewing window uses downward-positive coordinates from the top left.
 Vector2 PhotoSize(){
  var r=PhotoRect;var size=new Vector2(photograph.width,photograph.height);
  return size*(photoScale*Mathf.Min(r.width/size.x,r.height/size.y));
 }
 void LimitCentre(){
  if(!photograph)return;
  var size=PhotoSize();var r=PhotoRect;
  float u=.5f*Mathf.Min(1,r.width/size.x),v=.5f*Mathf.Min(1,r.height/size.y);
  photoCentre=new Vector2(Mathf.Clamp(photoCentre.x,u,1-u),Mathf.Clamp(photoCentre.y,v,1-v));
 }
 void DrawPrint(){
  var box=PhotoRect;
  Panel(box,dark);
  if(!photograph){T(box.x,383,box.width,130,"图片暂缺，可在右侧打开照片原页。",17,true,false,milk);return;}
  Vector2 size=PhotoSize();
  float w=Mathf.Min(box.width,size.x),h=Mathf.Min(box.height,size.y);
  var dest=new Rect(box.center.x-w*.5f,box.center.y-h*.5f,w,h);
  float u=w/size.x,v=h/size.y;
  GUI.DrawTextureWithTexCoords(dest,photograph,new Rect(photoCentre.x-u*.5f,1-photoCentre.y-v*.5f,u,v),false);
  Frame(box,A(gold,.7f));
 }
 void RecordPointer(){
  var e=Event.current;Vector2 pos=e.mousePosition;
  bool left=photograph&&PhotoRect.Contains(pos),right=!photoWide&&RightPrint.Contains(pos);
  if(e.type==EventType.MouseDown&&e.button==0&&(left||right)){
   lastPointer=bookStart=pos;photoDrag=left?1:2;e.Use();
  }else if(e.type==EventType.MouseDrag&&photoDrag!=0){
   Vector2 delta=pos-lastPointer;lastPointer=pos;
   if(photoDrag==1&&photograph){
    var size=PhotoSize();photoCentre-=new Vector2(delta.x/size.x,delta.y/size.y);LimitCentre();
   }else if(photoDrag==2){
    bookYaw+=delta.x*.37f;bookPitch=Mathf.Clamp(bookPitch+delta.y*.31f,-89.97f,89.97f);
   }
   e.Use();
  }else if(e.type==EventType.ScrollWheel&&(left||right)){
   float step=Mathf.Exp(e.delta.y*.063f);
   if(left){
    var old=PhotoSize();var d=pos-PhotoRect.center;
    photoScale=Mathf.Clamp(photoScale/step,1,9);var now=PhotoSize();
    photoCentre+=new Vector2(d.x/old.x-d.x/now.x,d.y/old.y-d.y/now.y);LimitCentre();
   }else bookZoom=Mathf.Clamp(bookZoom*step,.12f,3);
   e.Use();
  }else if(e.rawType==EventType.MouseUp&&photoDrag!=0){
   bool pick=photoDrag==2&&right&&photoWhole&&(pos-bookStart).sqrMagnitude<25;
   photoDrag=0;
   if(pick){
    int hit=model.Pick(cam.ScreenPointToRay(Input.mousePosition));
    if(hit>0)LoadVolume(ChapterOf(hit));
   }
  }
 }

 string RecordCaption(){
  if(missingDetail)return "当前作品未设此构件，显示全亭";
  if(showReference)return Sample.S("name");
  if(photoWhole)return design.I("sides")+" 角    /    柱高 "+design.F("height").ToString("0.##");
  switch(volume){
   case 1:return design.I("tiers")+" 层台基    /    "+(design.B("rail")?Option("railType"):"无台基石栏");
   case 2:return design.I("sides")+" 角柱网    /    柱高 "+design.F("height").ToString("0.##");
   case 3:return Option("bracketType");
   case 4:return Option("roofForm")+"    /    起翘 "+design.F("kick").ToString("0.##");
   case 5:return design.I("roofForm")==2?"盝顶   /   天井留空":design.B("ceiling")?Option("style"):"露明   /   椽列与角梁";
   case 6:return design.B("paintOn")?Option("paint"):"素枋";
   default:return Option("tipType");
  }
 }
 void RecordBoard(){
  // Leave a single opening for the live camera so the model never overlaps the captions.
  var r=RightPrint;var tone=new Color32(211,202,174,255);
  Panel(new Rect(-1000,89,3600,r.y-89),tone,paper);
  Panel(new Rect(-1000,r.y,1000+r.x,r.height),tone,paper);
  Panel(new Rect(r.xMax,r.y,2600-r.xMax,r.height),tone,paper);
  Panel(new Rect(-1000,r.yMax,3600,1800),tone,paper);
  Panel(new Rect(232,169,876,41),pine);
  Panel(new Rect(232,210,445,500),pine);
  Panel(new Rect(1101,210,7,500),pine);
  Panel(new Rect(232,710,876,66),pine);
 }
 void RecordGUI(){
  var v=FieldView;var info=PhotoInfo;
  var s=book.Map("sources").List(v.S("source"));
  if(Btn(237,113,132,43,"实景对照",true))return;
  if(Btn(374,113,136,43,"图式研习")){SetPhotoMode(false);return;}
  if(Btn(518,113,112,43,photoWide?"并排看":"大图看")){photoWide=!photoWide;LimitCentre();return;}
  if(Btn(636,113,89,43,"全图"))ReframePrint(true);
  if(Btn(731,113,105,43,"看细部"))ReframePrint(false);
  if(!photoWide){
   if(volume!=0&&!missingDetail&&Btn(857,113,135,43,photoWhole?"看局部":"看全亭",photoWhole)){
    photoWhole=!photoWhole;BookMask();ResetRecord();BookCamera();
   }
   if(Btn(998,113,105,43,"回正"))ResetRecord();
  }
  T(252,171,402,36,"实 景     /     "+info.S("title"),18,false,true,gold);
  if(photoWide)T(697,171,389,36,"拖动移看     ·     滚轮放大     ·     Esc 并排看",16,true,false,milk);
  else{
   if(Btn(683,172,196,35,"实景参考式",showReference,true,17)&&!showReference){CompareReference(true);return;}
   if(Btn(884,172,210,35,"我的亭子",!showReference,true,17)&&showReference){CompareReference(false);return;}
   Frame(RightPrint,A(gold,.62f));
  }
  DrawPrint();
  if(Btn(243,720,114,44,"←  上一张")){BrowsePrint(photoIndex-1);return;}
  T(361,720,180,44,"实景   "+(photoIndex+1)+"   /   "+Views.Count,18,true,true,milk);
  if(Btn(546,720,112,44,"下一张  →")){BrowsePrint(photoIndex+1);return;}
  T(681,720,414,44,photoWide?info.S("author")+"    /    "+info.S("license"):RecordCaption(),17,true,false,gold);
  string help=photoWide?"用滚轮放大局部，拖动照片移动视野。":showReference?
   volume==0?"套用整亭会重设形制和设色，保留题字与画样，可撤销。":
   (volume==5||volume==7)&&design.I("roofForm")==2?"应用此式会将盝顶切为攒尖，留出安装位置，可撤销。":
   "仅替换"+transferNames[volume]+"，保留其他设计。应用后可继续调节或撤销。":
   photoWhole?"拖动照片移看，拖动亭子转动。单击亭上构件，可翻到对应一卷。":"左侧拖动照片，右侧旋转作品。换照片保留作品视角。";
  bool canUse=showReference&&!photoWide;
  T(238,781,canUse?610:865,46,bookFailed?Short(trialError,34):help,16,true,false,pine);
  if(canUse&&!bookFailed&&Btn(851,781,249,47,"应用"+transferNames[volume]+"到我的亭子",true,true,17)){
   UseReference(FieldView,volume);return;
  }
  T(1171,141,360,36,"实 景    /    "+info.S("title"),17,false,false,red);
  T(1170,180,361,51,v.S("title"),27,false,true,pine);
  Panel(new Rect(1171,240,48,3),red);
  T(1171,253,357,111,v.S("story"),18,false,false,dark,true);
  T(1171,373,357,33,"对 照    /    "+chapters[volume],17,false,true,red);
  T(1171,408,357,94,v.S("cue"),17,false,false,pine,true);
  Panel(new Rect(1171,516,357,1),A(red,.38f));
  T(1171,531,357,32,"照片出处    /    Wikimedia Commons",16,false,true,red);
  T(1171,564,357,34,info.S("author")+"   ·   "+info.S("date"),17,false,false,pine);
  if(Btn(1171,606,143,43,"照片原页  ↗",false,true,16))Application.OpenURL(info.S("page"));
  if(Btn(1322,606,207,43,info.S("license")+"   ↗",false,true,16))Application.OpenURL(info.S("licenseUrl"));
  T(1171,664,357,35,"史料出处",16,false,true,red);
  if(Btn(1171,705,358,46,s[0]+"   ↗",false,true,16))Application.OpenURL((string)s[1]);
  var extra=(L)fieldGuide.List("more")[volume];
  T(1170,754,65,38,"延伸",15,false,false,red);
  for(int j=0;j<extra.Count;j++){
   var item=(L)extra[j];var link=book.Map("sources").List((string)item[1]);
   float width=302f/extra.Count;
   if(Btn(1230+j*width,758,width-4,33,item[0]+"  ↗",false,true,15))Application.OpenURL((string)link[1]);
  }
  Panel(new Rect(-1000,852,3600,1500),pine);
  T(48,852,750,45,"实景照片可离线查看    /    ↗ 在线原页    /    切到「图式研习」可拆解与临摹",17,false,false,gold);
  T(815,852,750,45,"← → 翻卷       ↑ ↓ 换照片       F2 营造       Esc 返回",17,true,false,milk);
  RecordPointer();
 }
}
}

