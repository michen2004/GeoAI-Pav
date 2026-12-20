using UnityEngine;
using System;
using System.Linq;
using System.Collections.Generic;
using System.Globalization;
using L=System.Collections.Generic.List<object>;

namespace QixiaDesk {
public sealed partial class GardenDesk {
 Color pine=new Color32(25,54,49,255),sand=new Color32(241,227,195,255),inkGreen=new Color32(30,70,62,255);
 string popup="",editKey="",editValue="",help="",sliderKey="";D slideBefore;
 bool pickStart;
 Vector2 downAt,prevAt,scroll;
 Action<int> choose;
 string[] options;
 string choiceTitle,currentChoice;
 int dragKind;
 float contentH=710;
 readonly Dictionary<string,GUIStyle> styles=new Dictionary<string,GUIStyle>();
 GUIStyle UiStyle(int sz,Color color,TextAnchor align,bool serif=false,bool wrap=false){
  string key=sz+"_"+ColorUtility.ToHtmlStringRGBA(color)+"_"+align+serif+wrap;
  if(styles.TryGetValue(key,out var style))return style;
  var st=new GUIStyle(GUIStyle.none){font=serif?heading:text,fontSize=sz,alignment=align,wordWrap=wrap,clipping=TextClipping.Clip};
  st.normal.textColor=color;st.hover.textColor=color;st.focused.textColor=color;st.active.textColor=color;
  styles[key]=st;return st;
 }
 void T(float x,float y,float w,float h,string msg,int sz=18,bool center=false,bool serif=false,Color? color=null,bool wrap=false){
  GUI.Label(new Rect(x,y,w,h),msg,UiStyle(sz,color??dark,center?TextAnchor.MiddleCenter:TextAnchor.MiddleLeft,serif,wrap));
 }
 bool Btn(float x,float y,float w,float h,string title,bool on=false,bool light=false,int size=17){
  var r=new Rect(x,y,w,h);bool hover=r.Contains(Event.current.mousePosition);
  var c=on?red:light?A(inkGreen,hover?.22f:.085f):hover?inkGreen:pine;
  Panel(r,c);Frame(r,A(light?pine:gold,hover?.72f:.25f));
  T(x+3,y,w-6,h,title,size,true,false,light&&!on?pine:milk);
  bool pressed=GUI.Button(r,GUIContent.none,GUIStyle.none);
  if(pressed)RememberButton(r);
  return pressed;
 }
 string Field(string key,float x,float y,float w,string val,int limit=48){
  var r=new Rect(x,y,w,32);Panel(r,A(Color.white,.44f));Frame(r,A(pine,.29f));
  GUI.SetNextControlName(key);
  return GUI.TextField(new Rect(x+4,y+1,w-8,30),val,limit,UiStyle(17,dark,TextAnchor.MiddleCenter));
 }
 void Editor(string key,float x,float y,float w,string val,Action<string> set,int limit=20){
  bool active=editKey==key;
  string input=Field(key,x,y,w,active?editValue:val,limit);
  if(GUI.GetNameOfFocusedControl()==key){
   if(!active){editKey=key;editValue=input;}else editValue=input;
   if(Event.current.rawType==EventType.KeyDown&&(Event.current.keyCode==KeyCode.Return||Event.current.keyCode==KeyCode.KeypadEnter)){
    GUI.FocusControl(null);editKey="";if(input!=val)set(input);
   }
  }else if(active){editKey="";if(editValue!=val)set(editValue);}
 }
 void Numeric(string key,float x,float y,float w,float val,float lo,float hi,Action<float> set){
  Editor(key,x,y,w,val.ToString("0.######",CultureInfo.InvariantCulture),s=>{
   if(float.TryParse(s,NumberStyles.Float,CultureInfo.InvariantCulture,out float a)&&!float.IsNaN(a)&&!float.IsInfinity(a))set(Mathf.Clamp(a,lo,hi));else Toast("请输入有效数值");
  });
 }
 void OpenSection(string k){
  section=k;tab=k=="color"?"设色":"常用";panel=query=help="";scroll=Vector2.zero;
  editKey="";draft=null;if(Event.current!=null)GUI.FocusControl(null);
 }
 void SelectPart(int id){
  if(id!=alone)alone=0;picked=id;
  if(id!=0)OpenSection(book.Map("groups").S(id.ToString()));
  Filter();
 }
 void Nav(string name){
  if(name=="画样"){
   var pairs=new Dictionary<string,string>{{"wood","p88"},{"stone","p333"},{"roof","p168"},{"well","p424"},{"heart","p424"},{"paint","p435"}};
   string key=pairs.TryGetValue(section,out string k)?k:sheet;
   Sheet(key);return;
  }
  if(name=="寻源"){if(Made)OpenBook(VolumeFor(section));else Toast("先点击右上角「成亭」，再到书案翻阅图志。");return;}
  if(name=="常用"&&section=="color")section="base";
  tab=name;area="";query=panel=help="";scroll=Vector2.zero;draft=null;editKey="";
 }
 void AtelierGUI(){
  Input.imeCompositionMode=Input.compositionString!=""||GUI.GetNameOfFocusedControl()=="search"||GUI.GetNameOfFocusedControl()=="text"?IMECompositionMode.On:IMECompositionMode.Auto;
  bool blocked=popup!="";
  if(Event.current.type==EventType.MouseDown&&editKey!="")GUI.FocusControl(null);
  Panel(new Rect(-550,-550,2800,636),A(pine,.98f));Panel(new Rect(-550,84,2800,2),gold);
  Emblem(31,15,"造");T(101,11,248,60,"案上有园",36,false,true,milk);
  T(297,21,246,43,"营 造  /  "+Short(Title,8),18,false,true,gold);
  if(Btn(558,21,75,43,"撤销"))History(false);
  if(Btn(640,21,75,43,"重做"))History(true);
  if(Btn(731,21,114,43,fine?"精细  ✓":"流畅  ✓")){fine=!fine;Schedule();}
  if(Made&&Btn(853,21,103,43,"实景对照",false,false,16)){OpenBook(VolumeFor(section));return;}
  if(Btn(966,21,104,43,"读方案",false,false,17))ImportFile();
  if(Btn(1078,21,117,43,"存方案",false,false,17))Export("json");
  if(Btn(1210,17,172,51,Made?"成亭 · 回书案":"成亭   →",true)){FinishPavilion();return;}
  if(Made){
   if(Btn(1390,17,177,51,"入亭游园")){SwitchMode(false);return;}
  }else if(Btn(1390,17,177,51,"返回白模")){DeskHome();return;}
  bool drawing=tab=="画样";
  float left=drawing?926:1148;
  Panel(new Rect(left+6,111,1574-left,754),A(Color.black,.23f));
  Panel(new Rect(left,104,1574-left,754),Color.white,paper);
  Frame(new Rect(left+7,111,1560-left,740),A(red,.42f));
  int j=0;
  foreach(L part in book.List("sections")){
   string k=(string)part[0];float y=132+j*76;
   bool active=section==k;
   if(Btn(31,y,107,66,"",active)) {picked=alone=0;Filter();OpenSection(k);SetView(k=="well"?4:k=="heart"?15:0);}
   T(38,y+5,93,17,(string)part[3],13,true,false,gold);T(38,y+20,93,40,(string)part[1],24,true,true,milk);
   j++;
  }
  if(ResetIcon(31,746,107,50,"复原整亭",false)){
   Commit(()=>design=D.Read(D.Json(Reference)),true);ResetPad();phase=picked=alone=0;lift=0;turn=wire=labels=false;Filter();SetView(0);
  }
  string[] tabs={"常用","全谱","画样","设色","寻源"};
  for(int i=0;i<5;i++){float step=(1550-left)/5;if(Btn(left+14+i*step,121,step-4,43,tabs[i],tab==tabs[i]||i==1&&tab=="全谱",true,18))Nav(i==1?"全谱":tabs[i]);}
  if(finding)return;
  if(tab=="画样")PadUI();
  else Catalogue();
  for(int i=0;i<5;i++)if(Btn(163+i*88,110,82,39,(string)((L)book.List("views")[i])[1],view==i)){SetView(i);}
  if(Btn(611,110,80,39,"自转",turn))turn=!turn;
  if(Btn(697,110,80,39,"线框",wire)){wire=!wire;Filter();}
  if(Btn(783,110,86,39,"适配"))SetView(view);
  if(picked>0){
   Panel(new Rect(163,164,335,46),A(pine,.91f));
   T(175,165,160,43,catalog.Map("parts").S(picked.ToString()),18,false,false,milk);
   if(Btn(322,167,107,40,alone>0?"合看":"单独看",true)){alone=alone>0?0:picked;Filter();SetView(0);}
   if(Btn(435,167,60,40,"×"))SelectPart(0);
  }
  if(labels)NameTags(left);
  if(phase>0){
   var data=(L)book.List("phases")[phase-1];
   Panel(new Rect(161,687,732,91),A(pine,.93f));T(183,689,675,40,phase+"   "+data[1],23,false,true,gold);T(183,728,695,41,data[2].ToString(),17,false,false,milk);
  }
  if(lift>0){Panel(new Rect(160,728,348,49),pine);T(170,731,102,42,"层间距",18,true,false,gold);
   float l=GUI.HorizontalSlider(new Rect(276,747,213,22),lift,.05f,1.65f);
   if(l!=lift){lift=l;Filter();SetView(1);}
  }
  if(Btn(161,795,101,46,"题签",labels)){labels=!labels;if(labels){lift=phase=alone=0;if(design.B("solo"))Set("solo",false);Filter();SetView(0);}}
  if(Btn(269,795,101,46,"拆解",lift>0)){lift=lift>0?0:.8f;phase=alone=0;labels=false;Filter();SetView(lift>0?1:0);}
  if(Btn(377,795,102,46,"工序",phase>0)){
   Select("营造次序",new[]{"完整亭子"}.Concat(book.List("phases").Cast<L>().Select((a,i)=>(i+1)+"    "+a[0]+"   ·   "+a[1])).ToArray(),SetPhase);
  }
  if(Btn(486,795,127,46,design.B("solo")?"合看全亭":"单显屋顶",design.B("solo"))){
   Commit(()=>{design["solo"]=!design.B("solo");if(design.B("solo"))design["roof"]=true;design["layer"]=0;},true);SetPhase(0);SetView(design.B("solo")?1:0);
  }
  if(design.B("solo")){
   if(Btn(619,795,141,46,Short(Option("layer"),7)))Menu(index["layer"]);
   if(Btn(767,795,132,46,"带斗拱额枋",design.B("frame")))Set("frame",!design.B("frame"));
  }else if(!drawing){
   if(Btn(620,795,141,46,"画一幅纹样"))Nav("画样");
   if(Btn(768,795,136,46,"回正视角"))SetView(0);
  }
  if(!drawing){
   if(Btn(885,110,124,39,"导出 GLB",false,false,16))Export("glb");
  if(Btn(1016,110,92,39,"目录",false,false,16))OpenOutput();
  }
  string status=PreviewDrag?"拖动预览 · 松手恢复细节":dirty?"生成中":"Unity 原生 · "+design.I("sides")+" 角亭";
  Panel(new Rect(-550,866,2800,600),pine);
  T(32,867,750,32,resetHint!=""?resetHint:status+"    /    "+model.Count+" 组构件    ·    "+(model.triangles/10000f).ToString("0.0")+" 万面",16,false,false,gold);
  T(790,867,794,32,Made?"左键旋转    右键平移    滚轮缩放    单击选取    F2 游园    F3 寻源":"左键旋转    右键平移    滚轮缩放    完成后点「成亭」开启寻源",16,true,false,milk);
  if(!blocked&&popup==""&&crafting)Orbit(left);
  GUI.enabled=true;

  if(problem!=""||Time.unscaledTime<toastTime){
   Panel(new Rect(179,213,713,62),problem!=""?red:pine);T(195,213,646,62,Short(problem!=""?problem:toast,70),17,false,false,milk,true);
   if(Btn(847,225,35,35,"×")){problem="";toastTime=0;}
  }
 }
 void SetPhase(int n){
  if(n>0&&design.B("solo"))Set("solo",false);
  picked=alone=0;phase=n;lift=0;labels=false;Filter();SetView(n==6?4:n==0?0:1);
 }
 void NameTags(float right){
  int[] ids={10,7,3,4,2,5,13,1};int i=0;
  foreach(int g in ids){
   if(!model.Has(g))continue;
   var b=model.Part(g);float y=226+i*60;
   var p=cam.WorldToScreenPoint(b.center+cam.transform.right*(b.extents.x*.63f));
   float k=Mathf.Min(Screen.width/W,Screen.height/H);
   Vector2 v=new Vector2((p.x-Screen.width/2)/k+800,(Screen.height/2-p.y)/k+450);
   float x=right-169;
   Line(v,new Vector2(x,y+19),1.3f,milk);Panel(new Rect(v.x-4,v.y-4,8,8),red);
   if(Btn(x,y,148,39,catalog.Map("parts").S(g.ToString()),picked==g))SelectPart(g);i++;
  }
 }
 void Orbit(float right){
  var e=Event.current;var p=e.mousePosition;
  bool inside=p.x>146&&p.x<right-8&&p.y>154&&p.y<792;
  if(e.type==EventType.MouseDown&&inside){
   pickStart=true;downAt=prevAt=p;turn=false;GUI.FocusControl(null);
  }
  if(e.type==EventType.MouseDrag&&pickStart){
   manualCamera=true;var delta=p-prevAt;prevAt=p;
   if(e.button==0){yaw+=delta.x*.32f;pitch=Mathf.Clamp(pitch+delta.y*.29f,-89.98f,89.98f);}
   else focus+=(cam.transform.up*delta.y-cam.transform.right*delta.x)*distance*.00088f;
  }
  if(e.rawType==EventType.MouseUp&&pickStart){
   pickStart=false;
   if(e.type==EventType.MouseUp&&inside&&e.button==0&&(p-downAt).magnitude<4)SelectPart(model.Pick(cam.ScreenPointToRay(Input.mousePosition)));
  }
  if(e.type==EventType.ScrollWheel&&inside){manualCamera=true;distance=Mathf.Clamp(distance*Mathf.Exp(e.delta.y*.052f),.15f,1550);e.Use();}
 }
}
}
