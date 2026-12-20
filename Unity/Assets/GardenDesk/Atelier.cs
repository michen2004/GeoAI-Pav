using UnityEngine;
using System;
using System.Linq;
using System.IO;
using System.Collections;
using System.Collections.Generic;
using System.Globalization;
using L=System.Collections.Generic.List<object>;

namespace QixiaDesk {
public sealed partial class GardenDesk {
 D book,catalog,design,initial,defaults,applied;
 D resources=>catalog.Map("resources");
 readonly List<D> fields=new List<D>();
 readonly Dictionary<string,D> index=new Dictionary<string,D>();
 // History shares immutable point lists. Editors copy only the branch they edit.
 readonly List<D> past=new List<D>(),future=new List<D>();
 bool tourPattern=true,enteredWorkshop,crafting,personal,fine,dirty,labels,wire,turn;
 string section="base",tab="常用",query="",panel="",problem="",folderOut;
 string Title=>string.IsNullOrWhiteSpace(design.S("text"))?"栖霞亭":design.S("text");
 string Short(string s,int n)=>s.Length>n?s.Substring(0,n-1)+"…":s;
 int picked,alone,phase,view;
 float lift,yaw=24,pitch=17,distance=85;
 Vector3 focus;
 bool refit,manualCamera;
 static string Local(string p)=>Path.Combine(Application.streamingAssetsPath,"Garden",p);
 void SetupAtelier(string[] args){
  catalog=D.Read(File.ReadAllText(Local("Catalog.json")));
  book=D.Read(File.ReadAllText(Local("Atlas.json")));
  InitFieldGuide();
  defaults=new D();
  foreach(D f in catalog.List("fields")){
   string k=f.S("id");fields.Add(f);index[k]=f;defaults[k]=f["value"];
  }
  initial=catalog.Map("initial");design=D.Read(D.Json(initial));applied=design;
  folderOut=Path.Combine(Application.persistentDataPath,"营造作品");
  InitializeDesk(args);
  if(Array.IndexOf(args,"-verifyControls")>=0)probeStep=1;
  if(Array.IndexOf(args,"-nativeCheck")>=0)StartCoroutine(CheckNative());
  if(Array.IndexOf(args,"-gardenTiming")>=0)StartCoroutine(MeasureFrames());
  if(Array.IndexOf(args,"-atelier")>=0)SwitchMode(true);
 }
 void Report(string message){problem=message;Toast(Short(message,54));Debug.LogWarning("[Atelier] "+message);}
 public bool IsDesigning=>crafting;
 public void SwitchMode(bool build){
  if(finding){CloseBook(build?1:2);return;}
  if(crafting==build)return;
  if(!build&&!Made){if(guide>0)AdvancedBuild();else FinishPavilion();return;}
  if(!build&&Made&&!Acceptable())return;
  if(sliderKey!=""){Changed(slideBefore,true);sliderKey="";}
  if(dragKind>=1&&dragKind<=4)Changed(padBefore);
  Debug.Log("Garden mode "+build+" at "+Time.unscaledTime);
  tour=pen=hideUI=look=false;interrupted=true;
  crafting=build;popup="";dragKind=0;Input.imeCompositionMode=IMECompositionMode.Auto;editKey="";pickStart=false;
  ShowStage();
  if(!build){
   if(design.B("solo"))Schedule();
   if(problem!="")Toast("未能生成最近的修改，正在参观上一次有效方案");
   page=Stop.Desk;roomAt=skyAt=drawer=0;Go(Stop.Rail);
  }else{
   if(design.B("solo"))Schedule();
   if(!enteredWorkshop){enteredWorkshop=true;SetView(view);}
  }
  Filter();PositionCamera();
 }
 void Filter(){
  model.Filter(crafting?alone:0,crafting?phase:0,crafting?lift:0,crafting?picked:0,crafting);
  cam.GetComponent<FinishPass>().wire=crafting&&wire;
 }
 D Reference=>initial;
 void Schedule(){dirty=true;problem="";}
 bool PreviewDrag=>sliderKey!=""&&(" sides radius post overhang p11 extension tiers course steps stepDepth stepWidth railHigh p300 p301 p302 bays p304 p305 p307 p308 kick rise p130 p131 p132 p133 stack ".Contains(" "+sliderKey+" "));
 void ApplyDesign(bool settle=false){
  dirty=false;
  try{
   int track=alone!=0?alone:view==5?5:view==6?4:view==4||view==15?15:view==10?10:view==12?12:picked;
   var oldCentre=manualCamera?model.Part(track).center:Vector3.zero;
   model.UpdateModel(design,index,resources.Map("materials"),fine,crafting,!settle&&PreviewDrag);
   applied=design.Snapshot();
   if(!model.Has(picked)){picked=alone=0;}
   Filter();
   if(crafting&&manualCamera)focus+=model.Part(track).center-oldCentre;
   else if(crafting&&(refit||view>=4))SetView(view);
   refit=false;problem="";
  }catch(Exception ex){Report(ex.Message);}
 }
 void Changed(D previous,bool fit=false){
  if(probing)return;
  if(previous==null||previous.Count==design.Count&&previous.All(p=>design.TryGetValue(p.Key,out var v)&&Equals(v,p.Value))){Schedule();return;}
  if(crafting)tourPattern=false;
  past.Add(previous);if(past.Count>64)past.RemoveAt(0);future.Clear();
  personal=true;Schedule();refit|=fit;petals=design.I("petals");
 }
 void Commit(Action act,bool fit=false){
  var before=design.Snapshot();act();Changed(before,fit);
 }
 void Set(string k,object v){
  Commit(()=>{
   design[k]=v;
   if(k=="roofForm"){
    design["roof"]=true;
    if(design.B("solo"))design["layer"]=0;
   }
   if(k=="tipType"){design["tip"]=design["roof"]=true;}
   if(k=="style"){design["ceiling"]=design["roof"]=true;}
   if(k=="paint")design["paintOn"]=true;
  }," sides radius height rise solo layer tiers course extension roofForm upperRadius drumRatio crossReach ventRatio ventSides porchReach porchWidth porchHeight ".Contains(" "+k+" "));
  if(k=="roofForm"){picked=alone=phase=0;lift=0;manualCamera=false;view=1;scroll=Vector2.zero;}
 }
 void History(bool redo){
  var src=redo?future:past;var dest=redo?past:future;if(src.Count==0)return;
  dest.Add(design);design=src.Last();src.RemoveAt(src.Count-1);
  personal=true;petals=design.I("petals");editKey=popup="";refit=true;ResetPad();Schedule();
 }
 void AtelierUpdate(){
  if(Input.GetKeyDown(KeyCode.F2)){if(Loose)BeginBuild();else SwitchMode(!crafting);return;}
  if(sliderKey!=""&&!Input.GetMouseButton(0)){sliderKey="";Changed(slideBefore,true);}
  if(dirty)ApplyDesign();
  if(!crafting)return;
  if(Input.GetKeyDown(KeyCode.Escape)){
   if(popup!="")DismissList();
   else if(draft!=null)ResetPad();
   else if(picked!=0){picked=alone=0;Filter();SetView(0);}
   else if(tab!="常用")OpenSection(section);
   else{if(!Made)DeskHome();else SwitchMode(false);return;}
  }
  if(Input.GetKey(KeyCode.LeftControl)||Input.GetKey(KeyCode.RightControl)){
   if(Input.GetKeyDown(KeyCode.Z))History(Input.GetKey(KeyCode.LeftShift)||Input.GetKey(KeyCode.RightShift));
   if(Input.GetKeyDown(KeyCode.Y))History(true);
   if(Input.GetKeyDown(KeyCode.S))Export("json");
   if(crafting&&Input.GetKeyDown(KeyCode.O))ImportFile();
  }
  if(turn)yaw+=Time.unscaledDeltaTime*13;
  flash=Mathf.Max(0,flash-Time.unscaledDeltaTime);
  AtelierCamera();
 }
 static Vector3 Dir(float degrees){float a=degrees*Mathf.Deg2Rad;return new Vector3(Mathf.Cos(a),0,Mathf.Sin(a));}
 static int Bay(D d,bool gate){
  int n=d.I("sides");float score=-2;int best=0;
  int first=Mathf.Clamp(d.I("gate1")-1,0,n-1);
  for(int i=0;i<n;i++){
   bool found=false;for(int k=1;k<=4;k++)found|=d.I("gate"+k)==i+1;
   if(found!=gate)continue;
   float priority=Mathf.Cos((i-first)*2*Mathf.PI/n)*(gate?1:-1);
   if(priority>score){score=priority;best=i;}
  }
  return best;
 }
 float Angle(bool gate)=>applied.F("yaw")-360f*Bay(applied,gate)/applied.I("sides");
 float Floor=>applied.F("tiers")*applied.F("course");
 float R=>applied.F("radius")*Mathf.Cos(Mathf.PI/applied.I("sides"));
 float SeatY=>Floor+applied.F("seatHigh")+applied.F("rest")*.55f;
 float Span=>Mathf.Max(model.all.size.y,model.Radius*2,model.all.size.x,model.all.size.z);
 void AdaptVisit(ref Vector3 eye,ref Vector3 at,float a,float r,float s,float move){
  var front=Dir(Angle(true));var side=Dir(Angle(false));var tangent=Vector3.Cross(Vector3.up,side);
  float scale=Span/46f;
  var pos=Dir(Angle(true)+a*Mathf.Rad2Deg)*Mathf.Lerp(Span*1.83f,R*1.3f,r);
  pos.y=Mathf.Lerp(model.all.center.y+scale*(16+tilt),SeatY+1.4f,r);
  float reach=Mathf.Min(R*.93f,Mathf.Max(4,applied.F("rest")*3.5f));
  float slide=Mathf.Clamp(pan,-R*.44f,R*.44f);
  eye=Vector3.Lerp(pos,side*(R-reach)+Vector3.up*(SeatY+.45f+tilt*.13f)+tangent*slide,move);
  at=Vector3.Lerp(Vector3.up*(model.all.center.y-1.8f*scale),side*R+Vector3.up*SeatY+tangent*slide,r);
 }
 Vector3 SkyEye(){
  var b=model.Part(model.Has(15)?15:model.Has(12)?12:7);
  float y=Mathf.Max(Floor+1.2f,b.min.y-Mathf.Max(4.2f,applied.F("radius")*1.04f));
  return Vector3.up*Mathf.Min(y,b.center.y-.42f);
 }
 void SetView(int n){
  view=n;turn=manualCamera=false;
  var b=alone!=0?model.Part(alone):model.all;
  focus=b.center+Vector3.up*(alone==0?model.Lift(10,lift)*.5f:model.Lift(alone,lift));
  yaw=Angle(true)+23;pitch=18;
  distance=Mathf.Max(b.size.x,b.size.z,b.size.y+model.Lift(10,lift))*(alone>0?1.88f:1.69f);
  if(n==1)pitch=43;if(n==2){pitch=89.95f;yaw=Angle(true);}
  if(n==3){pitch=-15;distance*=.86f;focus.y+=b.size.y*.13f;}
  if(n==4||n==15||n==12){
   pitch=-89.96f;yaw=0;int g=model.Has(15)&&alone!=12?15:model.Has(12)?12:7;
   var bb=model.Part(g);focus=Vector3.up*(bb.center.y+model.Lift(g,lift));
   distance=Mathf.Max(1,Mathf.Min(focus.y-Floor-.5f,(n==15?bb.size.x*1.9f:applied.F("radius")*1.55f)));
  }
  if(n==10&&model.Has(10)){focus=model.Part(10).center+Vector3.up*model.Lift(10,lift);distance=Mathf.Max(model.Part(10).size.y,model.Part(10).size.x)*2.1f;pitch=6;}
  if(n==5||n==6){
   bool rail=n==5;float angle=Angle(false);
   focus=Dir(angle)*R+Vector3.up*((rail?SeatY:model.Part(4).center.y)+model.Lift(rail?5:4,lift));
   yaw=angle+(rail?180:0);pitch=rail?4:1;
   distance=rail?Mathf.Max(2,Mathf.Min(R*1.15f,applied.F("rest")*3)):Mathf.Max(6,applied.F("radius")*.98f);
  }
  distance=Mathf.Max(.6f,distance);
 }
 void AtelierCamera(){
  var dir=Dir(yaw)*Mathf.Cos(pitch*Mathf.Deg2Rad)+Vector3.up*Mathf.Sin(pitch*Mathf.Deg2Rad);
  cam.transform.SetPositionAndRotation(focus+dir*distance,Quaternion.LookRotation(-dir,Vector3.up));
  float fov=view==4||view==12?62:view==15||view==5||view==6||view==10?39:48;
  cam.fieldOfView=fov;
  float k=Mathf.Min(Screen.width/W,Screen.height/H);
  var p=Matrix4x4.Perspective(fov,cam.aspect,.035f,2200f);
  p.m02=(tab=="画样"?.325f:.192f)*W*k/Screen.width;p.m12=(view==0||view==1?-.042f:.015f)*H*k/Screen.height;cam.projectionMatrix=p;
  Shader.SetGlobalFloat("_QiFlash",flash);Shader.SetGlobalFloat("_QiRoom",.56f);
  background.SetFloat("_Aspect",cam.aspect);background.SetFloat("_Turn",yaw*.008f);
 }
 void TourInk(){
  L InkPaths(float width,bool sky){
   L lines=new L();
   foreach(int sign in new[]{1,-1}){
    L path=new L();for(int i=0;i<ink.Length;i++){
     var t=(ink[Math.Min(ink.Length-1,i+1)]-ink[Math.Max(0,i-1)])/6;
     var p=ink[i];float x=p.x*sign*width,y=p.y-(sky?0:.5f),dx=t.x*sign*width;
     path.Add(new L{x,y,x-dx,y-t.y,x+dx,y+t.y});
    }
    lines.Add(new L{false,path});
   }return lines;
  }
  if(petals!=6&&petals!=8&&petals!=12)petals=8;
  tourPattern=true;
  Commit(()=>{var was=design["solo"];EnableSheet("p88");EnableSheet("p424");design["solo"]=was;design["petals"]=petals;
    design["p88"]=InkPaths(.5f,false);design["p424"]=InkPaths(.85f*Mathf.Tan(Mathf.PI/petals),true);});
  if(!dirty)Schedule();
 }
}
}
