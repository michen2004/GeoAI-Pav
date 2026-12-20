using UnityEngine;
using UnityEngine.Rendering;
using System;
using System.Collections;
using System.Collections.Generic;
using System.IO;

namespace QixiaDesk {
[DisallowMultipleComponent]
public sealed partial class GardenDesk : MonoBehaviour {
 public enum Stop { Desk, Draw, Rail, Ceiling, Seal }
 [Tooltip("在自有作品集场景内保留现有摄像机并关闭本项时恢复它")] public bool suspendOtherCameras=true;
 public event Action ReturnToPortfolio;
 public Stop Page=>page;
 public string LinkStatus=>"Unity 原生";
 bool showingTourInk,guideInkSent;
 float guideProgress;
 bool interrupted;
 public static readonly Vector2[] Example={new Vector2(0,0),new Vector2(.25f,.18f),new Vector2(.83f,.37f),new Vector2(.89f,.55f),new Vector2(.76f,.70f),new Vector2(.42f,.68f),new Vector2(.39f,.53f),new Vector2(.59f,.52f),new Vector2(.64f,.68f),new Vector2(.29f,.88f),new Vector2(0,1)};
 Vector2[] ink=Example,undo=Example;
 readonly List<Vector2> raw=new List<Vector2>();
 readonly List<Camera> otherCameras=new List<Camera>();
 Stop page;
 int petals=8;
 bool pen,tour,mute,look,hideUI;
 float entered,flash,toastTime,spin,tilt,pan,zoom,roomAt,drawer,veil;
 Vector2 mouse,pressAt;
 GameObject stage,back;
 Camera cam;
 PavilionMesh model;
 Texture2D wood,lake,paper,soft;
 Material background;
 AudioSource sound;
 AudioClip note;
 Font heading,text;
 string toast="";
 int oldAA,oldTarget;
 float oldDistance;
 ShadowQuality oldShadows;
 ShadowResolution oldResolution;
 Transform Child(string name){
  var g=new GameObject(name);
  g.transform.SetParent(stage.transform,false);
  return g.transform;
 }
 static Texture2D LoadPicture(string file){
  var t=new Texture2D(2,2,TextureFormat.RGBA32,false);
  t.LoadImage(File.ReadAllBytes(Local(file)),true);
  t.wrapMode=TextureWrapMode.Clamp;t.filterMode=FilterMode.Bilinear;return t;
 }
 void Awake(){
  Application.runInBackground=true;
  oldTarget=Application.targetFrameRate;oldAA=QualitySettings.antiAliasing;
  oldShadows=QualitySettings.shadows;oldResolution=QualitySettings.shadowResolution;oldDistance=QualitySettings.shadowDistance;
  Application.targetFrameRate=60;QualitySettings.antiAliasing=4;
  QualitySettings.shadows=ShadowQuality.All;QualitySettings.shadowResolution=ShadowResolution.High;QualitySettings.shadowDistance=132;
  stage=new GameObject("案上有园 · 展示");stage.transform.SetParent(transform,false);
  if(suspendOtherCameras)foreach(var c in Camera.allCameras){if(c.enabled){otherCameras.Add(c);c.enabled=false;}}
  cam=Child("游观").gameObject.AddComponent<Camera>();
  cam.nearClipPlane=.09f;cam.farClipPlane=2000;cam.clearFlags=CameraClearFlags.SolidColor;
  cam.gameObject.AddComponent<FinishPass>();cam.allowHDR=false;cam.allowMSAA=true;cam.depth=60;
  var light=Child("窗光").gameObject.AddComponent<Light>();light.type=LightType.Directional;
  light.transform.rotation=Quaternion.LookRotation(new Vector3(-.68f,-1.1f,-.4f));
  light.shadows=LightShadows.Soft;light.shadowBias=.022f;light.shadowNormalBias=.1f;
  light.intensity=1.2f;
  wood=LoadPicture("Desk.png");lake=LoadPicture("Lake.png");
  back=GameObject.CreatePrimitive(PrimitiveType.Quad);back.name="书窗 · 远景";
  Destroy(back.GetComponent<Collider>());back.transform.SetParent(cam.transform,false);
  back.transform.localPosition=Vector3.forward*20;back.transform.localScale=Vector3.one*100;
  background=new Material(Resources.Load<Shader>("GardenDesk/Backdrop"));
  background.SetTexture("_Desk",wood);background.SetTexture("_Lake",lake);
  var rb=back.GetComponent<MeshRenderer>();rb.shadowCastingMode=ShadowCastingMode.Off;rb.receiveShadows=false;rb.sharedMaterial=background;
  model=new PavilionMesh(Child("栖霞亭 · 实体构件"));
  var args=Environment.GetCommandLineArgs();
  MakeGui();SetupAtelier(args);
  if(!FindObjectOfType<AudioListener>())cam.gameObject.AddComponent<AudioListener>();
  sound=cam.gameObject.AddComponent<AudioSource>();sound.spatialBlend=0;
  note=AudioClip.Create("一声檐铃",88200,1,44100,false);
  var samples=new float[88200];
  for(int i=0;i<samples.Length;i++){
   float t=i/44100f;
   samples[i]=.12f*Mathf.Exp(-2.8f*t)*Mathf.Min(t*180,1)*(Mathf.Sin(t*2770)+.37f*Mathf.Sin(t*5623)+.18f*Mathf.Sin(t*8273));
  }
  note.SetData(samples,0);entered=Time.unscaledTime;
  if(Array.IndexOf(args,"-gardenTour")>=0){
   StartCoroutine(Welcome());
  }
 }
 IEnumerator Welcome(){
  yield return new WaitForSecondsRealtime(3.5f);
  if(interrupted||page!=Stop.Desk||finding||crafting)yield break;
  if(!Made){BeginBuild();yield break;}
  tour=true;Go(Stop.Draw);
 }
 void OnDestroy(){
  ReleasePrint();
  Input.imeCompositionMode=IMECompositionMode.Auto;
  RemoveStudies();if(model!=null){model.Dispose();}
  foreach(var c in otherCameras)if(c)c.enabled=true;
  QualitySettings.antiAliasing=oldAA;QualitySettings.shadows=oldShadows;QualitySettings.shadowDistance=oldDistance;QualitySettings.shadowResolution=oldResolution;
  Application.targetFrameRate=oldTarget;
  foreach(var o in new UnityEngine.Object[]{background,wood,lake,note,soft,paper,heading,text,stage})if(o)Destroy(o);
 }
 void Ring(float pitch){if(mute)return;sound.pitch=pitch;sound.PlayOneShot(note);}
 void Toast(string s){toast=s;toastTime=Time.unscaledTime+3.1f;}
 public void Go(Stop s){
  if(finding)return;
  if(!Made&&s!=Stop.Desk){BeginBuild();return;}
  if(s==page)return;
  if(s==Stop.Desk&&Made&&problem==""&&personal){if(dirty)ApplyDesign(true);if(problem=="")KeepExhibit();}
  guideInkSent=false;showingTourInk=false;
  page=s;look=pen=hideUI=false;entered=Time.unscaledTime;
  if(s==Stop.Desk&&roomAt>.01f)deskTurn=0;
  ShowStage();spin=tilt=pan=zoom=0;Ring(.74f+(int)s*.13f);
 }
 void Next(){
  if(page==Stop.Seal){tour=false;Go(Stop.Desk);}
  else Go((Stop)((int)page+1));
 }
 void Send(){
  TourInk();
  flash=1;
 }
 void SetPetals(int n){if(petals==n)return;petals=n;
  if(personal&&!tourPattern){Commit(()=>{var was=design["solo"];EnableSheet("p424");design["solo"]=was;design["petals"]=n;});}
  else Send();Ring(.84f+petals/30f);}
 public void Draw(Vector2[] points,int count){
  if(points==null||points.Length<3||points.Length>48)throw new ArgumentException("3–48 points");
  undo=ink;ink=(Vector2[])points.Clone();
  petals=count==6||count==12?count:8;
  Send();
 }
 void BeginInk(Vector2 p){pen=true;raw.Clear();raw.Add(p);undo=ink;}
 void InkPoint(Vector2 p){
  if((raw[raw.Count-1]-p).sqrMagnitude<9)return;
  if(raw.Count<1800)raw.Add(p);
 }
 public static Vector2[] Normalise(List<Vector2> path){
  if(path.Count<3)return null;
  float[] d=new float[path.Count];float x0=path[0].x,x1=x0,y0=path[0].y,y1=y0;
  for(int i=1;i<path.Count;i++){
   Vector2 p=path[i];x0=Mathf.Min(x0,p.x);x1=Mathf.Max(x1,p.x);y0=Mathf.Min(y0,p.y);y1=Mathf.Max(y1,p.y);
   d[i]=d[i-1]+Vector2.Distance(p,path[i-1]);
  }
  if(d[d.Length-1]<25)return null;
  int count=Mathf.Clamp(Mathf.CeilToInt(d[d.Length-1]/14f),9,32);
  var s=new Vector2[count+2];int k=1;
  bool flip=path[0].y<path[path.Count-1].y;
  for(int i=0;i<count;i++){
   float u=d[d.Length-1]*i/(count-1f);while(k<d.Length-1&&d[k]<u)k++;
   Vector2 p=Vector2.Lerp(path[k-1],path[k],Mathf.InverseLerp(d[k-1],d[k],u));
   float x=(p.x-x0)/Mathf.Max(24,x1-x0), y=(y1-p.y)/Mathf.Max(22,y1-y0);
   if(y1-y0<18)y=flip?1-i/(count-1f):i/(count-1f);
   s[flip?count-i:i+1]=new Vector2(.06f+.855f*x,.045f+.91f*y);
  }
  s[0]=Vector2.zero;s[s.Length-1]=Vector2.up;return s;
 }
 void EndInk(){
  pen=false;var a=Normalise(raw);
  if(a==null){Toast("请再画长一点");return;}
  ink=a;Send();Ring(1.38f);
 }
 void Update(){
  if(Input.GetMouseButtonDown(0)||Input.anyKeyDown||Mathf.Abs(Input.mouseScrollDelta.y)>.001f)interrupted=true;
  if(finding){BookUpdate();return;}
  if(guide!=0){GuideUpdate();return;}
  if(Made&&Input.GetKeyDown(KeyCode.F3)&&popup==""&&editKey==""){OpenBook(crafting?VolumeFor(section):page==Stop.Ceiling?5:page==Stop.Rail?2:0);return;}
  AtelierUpdate();
  if(crafting||finding)return;
  if(Input.GetKeyDown(KeyCode.Escape)){
   if(hideUI)hideUI=false;
   else if(page!=Stop.Desk){tour=false;Go(Stop.Desk);}
   else if(ReturnToPortfolio!=null)ReturnToPortfolio();else Application.Quit();
  }
  if(Input.GetKeyDown(KeyCode.H))hideUI=!hideUI;
  if(Loose){
   if((Input.GetKeyDown(KeyCode.Space)||Input.GetKeyDown(KeyCode.Return)))BeginBuild();
   else{StudyCamera();HoverStudy();}
   return;
  }
  if(Input.GetKeyDown(KeyCode.Space)){
   if(page==Stop.Desk){OpenBook(0);return;}
   tour=false;Next();
  }
  if(Input.GetKeyDown(KeyCode.R)){tour=false;Go(Stop.Draw);}
  if(Input.GetKeyDown(KeyCode.Alpha6))SetPetals(6);
  if(Input.GetKeyDown(KeyCode.Alpha8))SetPetals(8);
  if(Input.GetKeyDown(KeyCode.Alpha0))SetPetals(12);
  float dt=Mathf.Min(.20f,Time.unscaledDeltaTime),t=Time.unscaledTime-entered;
  if(tour&&t>(page==Stop.Draw?5f:page==Stop.Rail?7f:page==Stop.Ceiling?8f:5f)){Next();return;}
  if(tour&&page==Stop.Draw){
   guideProgress=Smooth(Mathf.InverseLerp(.44f,2.9f,t));
   showingTourInk=guideProgress<1;
   if(!showingTourInk&&!guideInkSent){guideInkSent=true;if(!personal)Send();Ring(1.22f);}
  }else showingTourInk=false;
  float old=roomAt;
  if((int)page>=2||skyAt<.05f)roomAt=Mathf.MoveTowards(roomAt,(int)page>=2?1:0,dt*.34f);
  drawer=Mathf.MoveTowards(drawer,page==Stop.Draw?1:0,dt*2.1f);
  float skyGoal=page>=Stop.Ceiling&&roomAt>.985f?1:0;
  skyAt=Mathf.MoveTowards(skyAt,skyGoal,dt*.39f);
  if(old<.58f&&roomAt>=.58f)Ring(1.63f);
  flash=Mathf.Max(0,flash-dt*.68f);
  if(!pen)zoom=Mathf.Clamp(zoom+Input.mouseScrollDelta.y*.083f,-.26f,.52f);
  if(page==Stop.Desk||page==Stop.Draw)spin+=Input.GetAxisRaw("Horizontal")*dt*42;
  if(page==Stop.Rail)pan=Mathf.Clamp(pan+Input.GetAxisRaw("Horizontal")*dt*3,-4.2f,4.2f);
  if(page==Stop.Desk&&roomAt<.01f)TurnTable(dt);
  PositionCamera();
 }
 float skyAt;
 static float Smooth(float x)=>Mathf.SmoothStep(0,1,x);
 void PositionCamera(){
  if(Loose){StudyCamera();return;}
  if(crafting){AtelierCamera();return;}
  float r=Smooth(roomAt),s=Smooth(skyAt),d=Smooth(drawer);
  float a=(spin+14+(page==Stop.Desk?0:Mathf.Sin(Time.unscaledTime*.24f)*4))*(1-r)*Mathf.Deg2Rad;
  float dist=Mathf.Lerp(83.8f,16,r);
  var from=new Vector3(Mathf.Cos(a)*dist,Mathf.Lerp(32,8.4f,r)+tilt*(1-r),Mathf.Sin(a)*dist);
  var target=Vector3.Lerp(new Vector3(0,14.95f,0),new Vector3(-10.73f,7.2f,0),r);
  float move=Smooth(Mathf.InverseLerp(.54f,1f,roomAt));
  Vector3 eye=Vector3.Lerp(from,new Vector3(1.12f,8.28f+tilt*.13f,pan),move);
  target.z=pan*move;
  if(personal)AdaptVisit(ref eye,ref target,a,r,s,move);
  var railRot=Quaternion.LookRotation(target-eye,Vector3.up);
  var skyRot=Quaternion.Euler(-90+Mathf.Clamp(tilt,-11,11),-90+spin,0);
  eye=Vector3.Lerp(eye,personal?SkyEye():new Vector3(0,11.4f,0),s);
  cam.transform.SetPositionAndRotation(eye,Quaternion.Slerp(railRot,skyRot,s));
  float aspect=cam.aspect;
  float mainFov=Mathf.Lerp(37.6f,38.8f,d)*Mathf.Max(1,1.56f/aspect);
  float fov=Mathf.Lerp(Mathf.Lerp(mainFov,40.2f,r),page==Stop.Seal?50:71,s);
  fov*=1-zoom*(page==Stop.Desk||page==Stop.Draw?.59f:1);
  cam.fieldOfView=Mathf.Clamp(fov,16,100);
  Matrix4x4 p=Matrix4x4.Perspective(cam.fieldOfView,aspect,cam.nearClipPlane,cam.farClipPlane);
  p.m02=-Mathf.Lerp(.322f,.375f,d)*(1-r)-(page==Stop.Seal?.27f*s:0);
  cam.projectionMatrix=p;
  float room=Smooth(Mathf.InverseLerp(.49f,.72f,roomAt));
  veil=.58f*Mathf.Exp(-Mathf.Pow((roomAt-.602f)/.067f,2f));
  background.SetFloat("_Room",room);background.SetFloat("_Turn",spin*Mathf.Deg2Rad+pan*.13f);
  background.SetFloat("_Rise",s*Mathf.PI*.5f);background.SetFloat("_Aspect",aspect);
  Shader.SetGlobalFloat("_QiFlash",flash);Shader.SetGlobalFloat("_QiRoom",room);
 }
 Color milk=new Color32(252,241,208,255),gold=new Color32(235,193,121,255),red=new Color32(166,58,36,255),dark=new Color32(26,42,38,255);
 const float W=1600,H=900;
 Rect sketch=new Rect(130,222,354,347);
 void MakeGui(){
  heading=Font.CreateDynamicFontFromOSFont(new[]{"SimSun","STSong","Microsoft YaHei","Arial"},62);
  text=Font.CreateDynamicFontFromOSFont(new[]{"Microsoft YaHei","SimHei","Arial"},26);
  paper=new Texture2D(320,400,TextureFormat.RGBA32,false);
  var random=new System.Random(19);
  for(int y=0;y<400;y++)for(int x=0;x<320;x++){
   float v=.95f+.046f*(float)random.NextDouble()+.018f*Mathf.PerlinNoise(x*.18f,y*.45f);
   paper.SetPixel(x,y,new Color(.995f*v,.94f*v,.811f*v));
  }
  paper.Apply();
  soft=new Texture2D(4,128,TextureFormat.RGBA32,false);
  for(int y=0;y<128;y++)for(int x=0;x<4;x++)soft.SetPixel(x,y,new Color(1,1,1,y/127f));soft.Apply();
 }
 static Color A(Color c,float alpha){c.a=alpha;return c;}
 void Panel(Rect rect,Color c,Texture2D tex=null){GUI.color=c;GUI.DrawTexture(rect,tex?tex:Texture2D.whiteTexture);GUI.color=Color.white;}
 void Label(float x,float y,float w,float h,string msg,int size,Color c,bool serif=false,TextAnchor align=TextAnchor.MiddleLeft){
  GUIStyle gs=new GUIStyle(GUI.skin.label){font=serif?heading:text,fontSize=size,alignment=align,wordWrap=false,clipping=TextClipping.Overflow};
  gs.normal.textColor=c;gs.padding=new RectOffset();GUI.Label(new Rect(x,y,w,h),msg,gs);
 }
 void Line(Vector2 a, Vector2 b,float stroke,Color color){
  Vector2 d=b-a;if(d.sqrMagnitude<.0001f)return;
  if(Event.current.type!=EventType.Repaint)return;
  var pre=GUI.matrix;
  if(crafting){
   // Use clipped, unrotated spans in nested IMGUI scroll views.
   float size=Mathf.Max(1.25f,stroke);
   int spans=Mathf.Clamp(Mathf.CeilToInt(Mathf.Min(Mathf.Abs(d.x),Mathf.Abs(d.y))*1.45f),1,900);
   var step=d/spans;
   GUI.color=color;
   for(int i=0;i<spans;i++){
    var p=a+step*(i+.5f);
    GUI.DrawTexture(new Rect(p.x-(Mathf.Abs(step.x)+size)/2,p.y-(Mathf.Abs(step.y)+size)/2,Mathf.Abs(step.x)+size,Mathf.Abs(step.y)+size),Texture2D.whiteTexture);
   }
   GUI.color=Color.white;
  }else{
   GUI.matrix=pre*Matrix4x4.TRS(new Vector3(a.x,a.y,0),Quaternion.AngleAxis(Mathf.Atan2(d.y,d.x)*Mathf.Rad2Deg,Vector3.forward),Vector3.one);
   Panel(new Rect(-stroke*.47f,-stroke*.5f,d.magnitude+.94f*stroke,stroke),color);
  }
  GUI.matrix=pre;
 }
 void Frame(Rect r,Color c,float t=1){
  Panel(new Rect(r.x,r.y,r.width,t),c);Panel(new Rect(r.x,r.yMax-t,r.width,t),c);
  Panel(new Rect(r.x,r.y,t,r.height),c);Panel(new Rect(r.xMax-t,r.y,t,r.height),c);
 }
 bool Button(float x,float y,float w,float h,string title,bool accent=false,bool selected=false){
  var r=new Rect(x,y,w,h);
  bool hover=r.Contains(Event.current.mousePosition);
  Panel(r,accent?(hover?new Color(.79f,.32f,.18f):red):selected?gold:A(dark,hover?.98f:.8f));
  Frame(r,A(milk,accent?.5f:hover?.9f:.34f));
  Label(x,y,w,h,title,20,selected?dark:milk,false,TextAnchor.MiddleCenter);
  return GUI.Button(r,GUIContent.none,GUIStyle.none);
 }
 void Emblem(float x,float y,string glyph){
  Panel(new Rect(x,y,50,53),red);
  Frame(new Rect(x+4,y+4,42,45),A(milk,.91f),1.4f);Label(x,y-1,50,53,glyph,30,milk,true,TextAnchor.MiddleCenter);
 }
 void Rosette(Vector2 center,float radius,Color c){
  if(personal){DesignSeal(center,radius,c);return;}
  var points=PavilionMesh.Sample(ink,38);
  for(int i=0;i<petals;i++){
   float a=i*2*Mathf.PI/petals;
   Vector2 v=new Vector2(Mathf.Cos(a),Mathf.Sin(a))*radius,t=new Vector2(-v.y,v.x)*.82f*Mathf.Tan(Mathf.PI/petals);
   foreach(int sign in new[]{1,-1}){
    Vector2 prev=center;
    foreach(Vector2 p in points){var q=center+p.y*v+p.x*sign*t;Line(prev,q,radius<30?.88f:1.7f,c);prev=q;}
   }
  }
 }
 void DrawPaper(){
  var r=new Rect(75,136,459,503);
  Panel(new Rect(84,147,459,503),A(Color.black,.37f));Panel(r,Color.white,paper);
  Frame(new Rect(85,146,439,483),A(red,.46f));
  Label(116,164,300,30,"半  纹  稿",21,dark,true);Label(284,166,211,27,"从下向上画一笔",17,red,false,TextAnchor.MiddleRight);
  for(int i=0;i<=8;i++){
   float x=sketch.x+i*sketch.width/8,y=sketch.y+i*sketch.height/8;
   Line(new Vector2(x,sketch.y),new Vector2(x,sketch.yMax),i==4?1.5f:1,A(red,i==4?.43f:.14f));
   Line(new Vector2(sketch.x,y),new Vector2(sketch.xMax,y),1,A(red,.14f));
  }
  if(pen){for(int i=1;i<raw.Count;i++)Line(raw[i-1],raw[i],4.5f,dark);}
  else{
   var s=PavilionMesh.Sample(ink,66);
   foreach(int sign in new[]{-1,1}){
    Vector2 prev=new Vector2(307,560);
    for(int j=0;j<s.Length;j++){
     if(showingTourInk&&j>(s.Length-1)*guideProgress)break;
     var p=s[j];var q=new Vector2(307+p.x*165*sign,560-p.y*327);Line(prev,q,sign==1?4.6f:2.2f,sign==1?dark:A(red,.6f));prev=q;}
   }
  }
  Panel(new Rect(302,555,10,10),red);Label(111,581,388,34,personal?"落笔将同时替换栏芯与井心，可撤销":"一笔回折为栏　 ·　 环转为花",17,dark,true,TextAnchor.MiddleCenter);
  Event e=Event.current;var pnt=e.mousePosition;
  if(e.isMouse){
   // Use the actual viewport to map pointer samples to the same 1600 x 900 paper.
   float k=Mathf.Min(Screen.width/W,Screen.height/H);
   pnt=new Vector2((Input.mousePosition.x-(Screen.width-W*k)*.5f)/k,(Screen.height-Input.mousePosition.y-(Screen.height-H*k)*.5f)/k);
  }
  if(e.type==EventType.MouseDown&&e.button==0&&sketch.Contains(pnt)){tour=false;BeginInk(pnt);e.Use();}
  if(e.type==EventType.MouseDrag&&pen){InkPoint(new Vector2(Mathf.Clamp(pnt.x,130,484),Mathf.Clamp(pnt.y,222,569)));e.Use();}
  if(e.type==EventType.MouseUp&&pen){EndInk();e.Use();}
  if(Button(75,659,95,48,"撤回")){
   var tmp=ink;ink=undo;undo=tmp;
   if(personal){History(false);tourPattern=false;}else Send();
  }
  if(Button(177,659,95,48,"示例")){undo=ink;ink=Example;Send();}
  Petals(283,659,79,48);
  if(Button(75,727,459,64,"循 纹 入 亭　 →",true)){tour=false;Go(Stop.Rail);}
 }
 void Petals(float x,float y,float w,float h){
  int k=0;foreach(var n in new[]{6,8,12}){
   if(Button(x+k*(w+7),y,w,h,n+" 瓣",false,n==petals)){tour=false;SetPetals(n);}
   k++;
  }
 }
 void OnGUI(){
  if(!stage||!cam)return;

  float unit=Mathf.Min(Screen.width/W,Screen.height/H);
  var pre=GUI.matrix;
  GUI.matrix=Matrix4x4.TRS(new Vector3((Screen.width-unit*W)/2,(Screen.height-unit*H)/2,0),Quaternion.identity,new Vector3(unit,unit,1));
  var e=Event.current;
  if(probeStep!=0)ProbeControls();
  if(finding||crafting)ChoiceInput();
  if(finding){BookGUI();InlineList();GUI.matrix=pre;return;}
  if(guide!=0){GuideGUI();GUI.matrix=pre;return;}
  if(crafting){AtelierGUI();InlineList();GUI.matrix=pre;return;}
  if(veil>.002f)Panel(new Rect(-500,-500,2600,1900),A(milk,veil));
  if(!hideUI){
   if(page==Stop.Desk){
    DeskFront();
    if(crafting||finding){GUI.matrix=pre;return;}
   }else{
    {
    Panel(new Rect(-480,-500,2550,627),A(Color.black,.65f),soft);
    if(Button(73,46,140,49,"←  书案")){tour=false;Go(Stop.Desk);}
    string[] stops={"画样","栏芯","藻井","落款"};
    for(int i=0;i<4;i++){
     if(Button(562+i*119,46,114,49,stops[i],false,i==(int)page-1)){tour=false;Go((Stop)(i+1));}
    }
    }
    if(page==Stop.Draw)DrawPaper();
    if(page==Stop.Rail||page==Stop.Ceiling){
     bool rail=page==Stop.Rail;
     Panel(new Rect(-480,689,2550,290),A(Color.black,.63f));
     Label(76,718,930,60,personal?(rail?"倚栏  /  "+Title:"仰观  /  "+Title):(rail?"栏芯  /  一笔成双":"藻井  /  环转生花"),39,milk,true);
     Label(79,788,921,38,personal?(rail?(model.Has(5)?"单击构件寻源，拖动移看座栏，滚轮推近。":"当前方案没有座栏，可在梁柱中开启。"):(model.Has(12)?"单击构件寻源，拖动旋转，滚轮推近。":"当前方案未设藻井，可在营造模式中开启。")):rail?"同一笔左右相映，沿两柱之间排成四格。拖动可移看，滚轮可推近。":"顺着头顶的金线找原稿。切换瓣数，看看同一笔如何改变疏密。",20,milk);
     if(!rail&&(!personal||design.I("heart")==3))Petals(900,758,86,56);
     if(Button(1206,754,313,65,rail?"抬 头 看 藻 井    ↑":"为 作 品 落 款   →",true)){tour=false;Next();}
     if(rail&&Button(1014,758,164,56,"重画一笔")){tour=false;Go(Stop.Draw);}
    }
    if(page==Stop.Seal){
     Panel(new Rect(81,164,419,578),Color.white,paper);Frame(new Rect(92,175,397,556),A(red,.65f));
     Label(95,196,390,68,"一 笔 一 亭",42,dark,true,TextAnchor.MiddleCenter);
     Rosette(new Vector2(292,405),122,red);
     Label(108,548,370,45,personal?design.I("sides")+" 角亭　 ·　 "+Short(Title,9):petals+" 瓣井心　 ·　 四格座栏",22,dark,true,TextAnchor.MiddleCenter);
     Emblem(146,628,"亭");Panel(new Rect(211,628,50,53),red);Rosette(new Vector2(236,654),20,milk);
     Label(290,635,158,46,DateTime.Today.ToString("yyyy.MM.dd"),19,red,true);
     if(Button(83,766,194,56,"回到书案",true)){tour=false;Go(Stop.Desk);}
     if(Button(289,766,210,56,"再画一笔")){tour=false;Go(Stop.Draw);}
    }
   }
   {
   if(tour&&Button(1070,46,137,49,"停止导览"))tour=false;
   if(!tour&&page!=Stop.Desk&&Button(1070,46,137,49,"寻源图志")){OpenBook(page==Stop.Ceiling?5:page==Stop.Rail?2:6);GUI.matrix=pre;return;}
   if(page!=Stop.Desk&&Button(1214,46,166,49,"营造模式",true))SwitchMode(true);
   if(Button(1393,46,126,49,mute?"开铃声":"静音"))mute=!mute;
   Label(1030,852,492,29,Loose?"素 胎   /   待 营 造":LinkStatus+"  ·  "+Short(Title,12),15,A(milk,.88f),false,TextAnchor.MiddleRight);
   }
  }
  if(personal&&problem!=""&&Time.unscaledTime>=toastTime)Label(301,112,998,42,"上次修改未生成，请回到营造模式修正或撤销。",19,milk,false,TextAnchor.MiddleCenter);
  if(Time.unscaledTime<toastTime){Panel(new Rect(280,111,1040,49),A(dark,.93f));Label(285,111,1030,49,toast,17,milk,false,TextAnchor.MiddleCenter);}
  Vector2 pt=e.mousePosition;
  if(!pen&&!Loose){
   if(e.type==EventType.MouseDown&&e.button==0&&(hideUI||pt.y>105&&pt.y<689&&(page!=Stop.Draw||pt.x>538))){look=true;mouse=pressAt=pt;}
   if(e.type==EventType.MouseDrag&&look){
    Vector2 delta=pt-mouse;mouse=pt;
    if(page==Stop.Rail)pan=Mathf.Clamp(pan-delta.x*.008f,-4.2f,4.2f);else spin+=delta.x*.18f;
    tilt=Mathf.Clamp(tilt+delta.y*.062f,-10,13);
   }
   if(e.rawType==EventType.MouseUp&&look){
    look=false;turnAfter=Time.unscaledTime+2f;
    if(!hideUI&&e.button==0&&e.type==EventType.MouseUp&&(pt-pressAt).sqrMagnitude<16&&(page==Stop.Rail||page==Stop.Ceiling)){
     int hit=model.Pick(cam.ScreenPointToRay(Input.mousePosition));
     if(hit>0)OpenBook(ChapterOf(hit));
    }
   }
  }
  GUI.matrix=pre;
 }
}
}
