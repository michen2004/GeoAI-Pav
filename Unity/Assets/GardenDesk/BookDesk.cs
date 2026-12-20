using System;
using System.IO;
using UnityEngine;
using L=System.Collections.Generic.List<object>;
namespace QixiaDesk {
public sealed partial class GardenDesk {
 D displayed;
 bool fresh,checking,holdTurn;
 int guide,fromStage,chosenColor=-1;
 float landingAt=-10,turnAfter,deskTurn;
 string shelfPath;
 bool Made=>displayed!=null&&!fresh;
 bool Loose=>!Made&&!crafting&&!finding&&page==Stop.Desk;
 public bool HasPavilion=>Made;
 public bool IsExploring=>finding;
 void InitializeDesk(string[] args){
  checking=Array.IndexOf(args,"-nativeCheck")>=0;
  shelfPath=Path.Combine(Application.persistentDataPath,"GardenDesk-exhibit-v1.json");
  if(checking)shelfPath=Path.Combine(Application.temporaryCachePath,"Exhibit-"+Guid.NewGuid().ToString("N")+".json");
  if(!checking&&Array.IndexOf(args,"-firstDesk")<0)Recall();
  ApplyDesign();
  if(problem!=""&&displayed!=null){
   displayed=null;design=initial.Snapshot();personal=false;ApplyDesign();Toast("上次的展亭无法生成，先从白模起稿。");
  }
  ShowStage();PositionCamera();
 }
 void Recall(){
  if(!File.Exists(shelfPath))return;
  try{
   if(new FileInfo(shelfPath).Length>32000000)throw new IOException();
   design=Restore(File.ReadAllText(shelfPath));
   if(fallback){
    if(!File.Exists(shelfPath+".original"))File.Copy(shelfPath,shelfPath+".original");
    Toast("旧展亭已保留备份，外部构件改用内置式样。");
   }displayed=design.Snapshot();personal=true;petals=design.I("petals");tourPattern=false;
  }catch(Exception){Toast("未能读取上次的展亭，仍可在营造中读入方案。");}
 }
 void KeepExhibit(){
  displayed=design.Snapshot();fresh=false;personal=true;
  try{
   Directory.CreateDirectory(Path.GetDirectoryName(shelfPath));
   string staging=shelfPath+".tmp";
   File.WriteAllText(staging,Archive(),new System.Text.UTF8Encoding(false));
   if(File.Exists(shelfPath))File.Replace(staging,shelfPath,null);
   else File.Move(staging,shelfPath);
  }catch(Exception e){Debug.LogWarning("GardenDesk save: "+e.Message);Toast("未能记住展亭，请点「存方案」另存 JSON。");}
 }
 void ShowStage(){
  if(Loose)BuildStudies();
  if(studies)studies.SetActive(Loose);
  background.SetFloat("_Blank",Loose?1:0);
  background.SetFloat("_Workshop",crafting||finding?1:0);
  model.Place(!Loose,!crafting&&!finding&&page==Stop.Desk?deskTurn:0);
 }
 void TurnTable(float dt){
  if(Loose){HoverStudy();return;}
  if(!holdTurn&&!look&&Time.unscaledTime>turnAfter)deskTurn=Mathf.Repeat(deskTurn+dt*4.5f,360);
  model.Place(true,deskTurn);
 }
 void SettleEditor(){
  if(sliderKey!=""){sliderKey="";Changed(slideBefore,true);}
  if(dragKind>=1&&dragKind<=4)Changed(padBefore);
  dragKind=0;editKey="";pickStart=false;
 }
 bool Acceptable(){
  if(draft!=null){Toast("请先收笔或取消草稿");return false;}
  SettleEditor();ApplyDesign(true);return problem=="";
 }
 void DeskHome(){
  guide=0;landingAt=-10;crafting=finding=tour=pen=look=hideUI=false;
  interrupted=true;roomAt=skyAt=drawer=veil=zoom=spin=tilt=pan=0;popup="";
  page=Stop.Desk;entered=Time.unscaledTime;turnAfter=entered+.26f;
  Input.imeCompositionMode=IMECompositionMode.Auto;
  ShowStage();ApplyDesign(true);Filter();PositionCamera();
 }
 void FinishPavilion(){
  if(!Acceptable())return;
  if(guide!=0){phase=0;OpenSection("base");SetView(0);}
  KeepExhibit();holdTurn=false;deskTurn=0;
  DeskHome();Ring(1.33f);
 }
 void ClearWorkspace(){
  guide=phase=picked=alone=view=0;lift=0;labels=manualCamera=turn=wire=false;
  chosenColor=-1;past.Clear();future.Clear();OpenSection("base");ResetPad();
  petals=design.I("petals");tourPattern=!personal;enteredWorkshop=false;
 }
 void NewKit(){
  if(Made){if(!Acceptable())return;KeepExhibit();}
  fresh=true;personal=false;design=initial.Snapshot();ClearWorkspace();DeskHome();
 }
 void Revisit(){
  if(displayed==null)return;
  design=displayed.Snapshot();fresh=false;personal=true;ClearWorkspace();DeskHome();
 }
 void BeginBuild(){
  if(crafting||finding)return;
  if(Made){SwitchMode(true);return;}
  SwitchMode(true);GuideStep(1);Ring(.91f);
 }
 static readonly int[] tradeEnd={0,1,5,9};
 void GuideStep(int next){
  fromStage=tradeEnd[guide];guide=next;
  phase=tradeEnd[guide];landingAt=Time.unscaledTime;
  picked=alone=0;lift=0;wire=labels=false;
  if(design.B("solo")){design["solo"]=false;Schedule();}
  ApplyDesign(true);Filter();SetView(0);GuideCamera();
 }
 void GuideCamera(){
  if(guide==0)return;
  float top=guide==1?Mathf.Max(model.Part(1).max.y,model.Has(13)?model.Part(13).max.y:0):guide==2?model.Part(3).max.y:model.all.max.y;
  focus=Vector3.up*top*.48f;view=0;pitch=guide==1?30:guide==2?17:14;
  distance=Mathf.Max(model.Radius*3.24f,top*1.78f);
  AtelierCamera();
 }
 void MoveGuide(int delta){
  SettleEditor();
  int target=guide+delta;
  if(target<1){DeskHome();return;}
  if(target>3){FinishPavilion();return;}
  GuideStep(target);Ring(1+.12f*target);
 }
 void AdvancedBuild(){
  SettleEditor();guide=phase=0;landingAt=-10;OpenSection("base");Filter();SetView(0);ApplyDesign(true);
 }
 void GuideUpdate(){
  if(Input.GetKeyDown(KeyCode.Escape)){MoveGuide(-1);return;}
  if(Input.GetKeyDown(KeyCode.F2)){AdvancedBuild();return;}
  if(Input.GetKeyDown(KeyCode.Return)||Input.GetKeyDown(KeyCode.Space)){MoveGuide(1);return;}
  if(dirty){ApplyDesign();GuideCamera();}
  float t=Mathf.Clamp01((Time.unscaledTime-landingAt)/.83f);
  if(landingAt>=0){
   model.BuildUp(fromStage,tradeEnd[guide],t);
   if(t>=1){landingAt=-10;Filter();}
  }
  AtelierCamera();
 }
 void DeskFront(){
  Emblem(84,95,"园");
  Label(156,95,460,51,Made?"案 上 展 亭     /     "+Short(Title,9):"案 头 白 模     /     待 造",18,gold,true);
  Label(77,165,544,112,"案上有园",90,milk,true);
  Panel(new Rect(86,298,62,2),gold);
  Label(85,319,570,49,Made?"亭已成。再看一眼，檐下藏着什么？":"从一案散件，造一座自己的亭。",23,milk,true);
  float x=86;
  for(int i=0;i<3;i++){
   bool now=i==(Made?1:0);
   Label(x+148*i,393,120,39,new[]{"壹   营造","贰   寻源","叁   游园"}[i],18,now?gold:A(milk,.62f),true);
   if(i<2)Panel(new Rect(x+148*i+99,412,28,1),A(gold,.62f));
  }
  if(!Made){
   if(Button(84,466,364,75,"开 始 营 造      →",true)){BeginBuild();return;}
   Label(87,556,536,37,"点击白模起稿，选亭形、架梁柱、定屋顶。",18,milk);
   Label(88,595,480,33,"成亭后开启「寻源」与「游园」",16,A(milk,.8f));
   if(displayed!=null&&Button(84,655,206,48,"回看上一座亭")){Revisit();return;}
   if(hovering!=null){
    var mid=cam.WorldToScreenPoint(hovering.renderer.bounds.center+Vector3.up*hovering.renderer.bounds.extents.y);
    float k=Mathf.Min(Screen.width/W,Screen.height/H);
    float left=Mathf.Clamp((mid.x-Screen.width*.5f)/k+W*.5f-86,510,1405);
    float top=(Screen.height*.5f-mid.y)/k+H*.5f-57;
    Panel(new Rect(left,top,172,38),A(pine,.94f));Label(left,top,172,38,pieceName[hovering.id],18,milk,true,TextAnchor.MiddleCenter);
    if(Event.current.type==EventType.MouseDown&&Event.current.button==0){
     Event.current.Use();BeginBuild();return;
    }
   }
  }else{
   if(Button(84,463,370,68,"寻 源    /    实景对照与研习    →",true)){OpenBook(0);return;}
   if(Button(84,553,178,54,"继续营造")){SwitchMode(true);return;}
   if(Button(276,553,178,54,"入亭游园")){Go(Stop.Rail);return;}
   if(Button(84,622,178,49,"案上画样")){Go(Stop.Draw);return;}
   if(Button(276,622,178,49,"自动导览")){tour=true;Go(Stop.Draw);return;}
   if(Button(84,687,178,48,"另起新亭")){NewKit();return;}
   if(Button(276,687,178,48,holdTurn?"继续慢转":"暂停慢转"))holdTurn=!holdTurn;
   Label(86,747,560,34,"拖动旋转   ·   滚轮推近   ·   H 隐藏界面",16,A(milk,.8f));
  }
 }
 void GuideChoice(int n,string[] words,int selected,Action<int> onChoose){
  int count=words.Length;float w=(345-9*(count-1))/count;
  for(int i=0;i<count;i++)if(Btn(1162+i*(w+9),n,w,45,words[i],selected==i,true,17))onChoose(i);
 }
 void GuideRange(string key,string caption,float y,float lo,float hi){
  float current=design.F(key);
  T(1162,y,221,33,caption,19,false,true,pine);
  T(1390,y,114,33,current.ToString("0.00"),19,true,false,red);
  float a=GUI.HorizontalSlider(new Rect(1162,y+51,340,22),current,lo,hi);
  if(Mathf.Abs(a-current)>.0001f){
   if(sliderKey==""){slideBefore=design.Snapshot();sliderKey=key;}
   design[key]=Mathf.Round(a*100)/100;Schedule();
  }
  if(Event.current.rawType==EventType.MouseUp&&sliderKey==key)SettleEditor();
 }
 void GuideGUI(){
  Panel(new Rect(-500,-500,2600,591),pine);
  Emblem(48,18,"造");T(116,16,320,54,"案上有园   /   初次营造",26,false,true,milk);
  string[] steps={"定形筑台","立柱架梁","覆瓦安顶"};
  for(int j=0;j<3;j++){
   float x=485+j*204;bool now=j+1==guide;
   T(x,16,180,55,"0"+(j+1)+"   "+steps[j],20,true,true,now?gold:milk);
   if(now)Panel(new Rect(x+32,74,116,3),gold);
  }
  if(Btn(1316,22,211,46,"进入完整营造   →",false,false,18)){AdvancedBuild();return;}
  Panel(new Rect(1116,149,444,641),A(dark,.2f));Panel(new Rect(1110,142,444,641),Color.white,paper);
  Frame(new Rect(1119,151,426,623),A(pine,.41f));
  T(1161,189,345,60,steps[guide-1],38,false,true,pine);
  Panel(new Rect(1162,265,49,2),red);
  string[] caption={"柱网围成亭子的平面。换一换角数，看看台明与入口如何重新排布。","抬高立柱，斗拱随柱头上移。座栏仍然留在台面上。","试试不同的起翘与配色。成亭后，回到书案，翻阅这座亭子的营造图志。"};
  T(1162,281,345,90,caption[guide-1],19,false,false,dark,true);
  if(guide==1){
   var ns=new[]{4,6,8};GuideChoice(399,new[]{"四角","六角","八角"},Array.IndexOf(ns,design.I("sides")),i=>Set("sides",ns[i]));
   GuideRange("radius","柱圈半径",481,9,18);
  }else if(guide==2){
   int[] modes={1,0,5};
   GuideChoice(399,new[]{"单层托斗","双层顺梁","层叠挑昂"},Array.IndexOf(modes,design.I("bracketType")),i=>Set("bracketType",modes[i]));
   GuideRange("height","柱高",481,14,28);
  }else{
   GuideChoice(399,new[]{"丹楹黛瓦","青碧描金","本色素木"},chosenColor,i=>{chosenColor=i;Palette(i);});
   GuideRange("kick","檐角起翘",481,0,4.5f);
  }
  if(Btn(1162,601,345,63,guide==3?"成亭  ·  回到书案   →":"下一步   →",true)) {MoveGuide(1);return;}
  if(Btn(1162,684,345,44,guide==1?"返回书案":"上一步",false,true,17)){MoveGuide(-1);return;}
  T(48,824,700,35,problem!=""?problem:"空格  下一步      Esc  返回      F2  完整营造",17,false,false,problem!=""?red:milk);
  var e=Event.current;
  if(e.type==EventType.MouseDrag&&e.button==0&&e.mousePosition.x<1090&&sliderKey=="")yaw+=e.delta.x*.32f;
 }
}
}
