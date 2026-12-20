using UnityEngine;
using System;
using System.Linq;
using System.Collections.Generic;
using L=System.Collections.Generic.List<object>;
namespace QixiaDesk {
public sealed partial class GardenDesk {
 // Stable archive codes need not coincide with positions in the menu.
 static int Code(D f,int i)=>f.ContainsKey("codes")?Convert.ToInt32(f.List("codes")[i]):i;
 static int Choice(D f,int value){
  if(!f.ContainsKey("codes"))return value>=0&&value<f.List("options").Count?value:-1;
  return f.List("codes").FindIndex(x=>Convert.ToInt32(x)==value);
 }
 string Caption(string id,int value)=>index[id].List("options")[Choice(index[id],value)].ToString();
 string Option(string id)=>Caption(id,design.I(id));
 string SectionTitle(string name)=>name=="color"?"材质与设色":(string)book.List("sections").Cast<L>().First(a=>a[0].ToString()==name)[2];
 string area="";
 void Catalogue(){
  bool full=tab=="全谱",paint=tab=="设色";
  float y0=225;
  IEnumerable<D> result=fields;
  if(full){
   query=Field("search",1170,184,231,query);
   if(query==""&&GUI.GetNameOfFocusedControl()!="search")T(1184,184,212,32,"搜参数、式样或编号",17,false,false,A(dark,.57f));
   if(Btn(1409,182,75,36,"清空",false,true)){query=area=panel="";scroll=Vector2.zero;GUI.FocusControl(null);}
   if(Btn(1490,182,60,36,"本部",area==section,true)){area=area==section?"":section;panel="";scroll=Vector2.zero;}
   string find=query.Trim().ToLowerInvariant();
   result=result.Where(f=>(area==""||f.S("section")==area)&&(find==""||(f.S("id")+f.S("ref")+f.S("socket")+f.S("label")+f.S("panel")+f.S("tip")+(f.ContainsKey("options")?string.Join(" ",f.List("options")):"")).ToLowerInvariant().Contains(find)));
  }else if(paint){
   int n=0;
   foreach(L theme in book.List("themes")){
    int i=n++;float x=1170+i%2*192,y=178+i/2*51;
    if(Btn(x,y,185,47,theme[0].ToString(),false,true,17))Palette(i);
    int j=0;foreach(string hex in (L)theme[1])Panel(new Rect(x+(j++)*61,y+41,61,5),Tint(hex));
   }
   y0=283;result=result.Where(f=>f.S("kind")=="material");
  }else{
   T(1173,175,254,44,SectionTitle(section),26,false,true);
   if(ResetIcon(1494,181,52,35,"复原本部 · "+SectionTitle(section)))Commit(()=>{foreach(var f in fields.Where(f=>f.S("section")==section))design[f.S("id")]=Reference[f.S("id")];},true);
   result=result.Where(f=>f.B("common")&&f.S("group")==section);
  }
  if(full||paint){
   var groups=new[]{"全部分组"}.Concat(result.Select(f=>f.S("panel")).Distinct()).ToArray();
   if(!groups.Contains(panel))panel="";
   if(Btn(1170,y0,277,35,panel==""?"全部分组  ▾":Short(panel,15)+"  ▾",false,true,16))Select("构件分组",groups,i=>{panel=i==0?"":groups[i];scroll=Vector2.zero;});
   if(panel!="")result=result.Where(f=>f.S("panel")==panel);
   T(1450,y0,103,35,result.Count()+" 项",17,true,false,red);y0+=44;
  }
  float bottom=help==""?837:757;
  scroll=GUI.BeginScrollView(new Rect(1169,y0,387,bottom-y0),scroll,new Rect(0,0,363,contentH));
  float next=0;
  if(!paint&&!full&&section=="base"){
   Plan();next=208;
  }
  if(!paint&&!full&&(section=="heart"||section=="well"||section=="paint"||section=="stone"||section=="wood"||section=="roof")){
   if(Btn(1,next+2,358,42,"进入画样   /   编辑贝塞尔曲线",true))Nav("画样");next+=54;
  }
  if(!full&&!paint&&fieldGuide!=null){
   int n=section=="roof"?4:section=="heart"?5:Mathf.Max(0,Array.IndexOf(areas,section));
   if(section=="roof"){
    if(Btn(1,next+1,175,41,"取法实景 · 屋顶",false,true,16))ReferenceChoices(4);
    if(Btn(182,next+1,177,41,"取法实景 · 宝顶",false,true,16))ReferenceChoices(7);
   }else if(Btn(1,next+1,358,41,n==0?"取法实景 · 套用整亭形制":"取法实景 · "+transferNames[n],false,true,16))ReferenceChoices(n);
   next+=49;
   if(design.I("roofForm")==2&&(n==4||n==5)){
    T(3,next,358,42,"盝顶留空，暂隐宝顶和天花。切换形制后恢复。",15,false,false,red,true);next+=46;
   }
  }
  string last="";
  foreach(D f in result.ToArray()){
   if(!full&&!paint&&!ShowField(f.S("id")))continue;
   if(!full&&!paint&&section=="heart"){
    int h=design.I("heart");string key=f.S("id");
    if(design.B("p407")&&key!="p407"&&key!="p432")continue;
    if(key=="p405"&&h!=0||key=="p406"&&(h==3||h==5))continue;
    if((key=="petals"||key=="stroke"||key=="plate"&&h!=4)&&h!=3)continue;
    if(key=="eyeBeads"&&!design.B("plate")&&(h==3||h==4))continue;
    if(h==5&&(key=="spin"||key=="scale"||key=="eyeDepth"))continue;
   }
   if(last!=f.S("panel")){
    last=f.S("panel");Panel(new Rect(1,next+8,4,17),red);
    T(14,next,346,35,last,17,false,true,red);next+=36;
   }
   string id=f.S("id");
   if((full||paint)&&sliderKey!=id&&!editKey.StartsWith(id,StringComparison.Ordinal)&&(next+160<scroll.y||next>scroll.y+bottom-y0+40)){
    next+=f.S("kind")=="bool"?43:78;
   }else next+=Control(f,next,!full&&!paint);
  }
  if(next==0)T(6,27,351,60,"本组没有匹配项，请清空筛选。",18);
  if(Event.current.type==EventType.Repaint)contentH=next+10;
  GUI.EndScrollView();
  if(help!=""){
   var f=index[help];Panel(new Rect(1169,765,384,72),A(pine,.1f));
   string range=f.ContainsKey("lo")?"  范围 "+f.S("lo")+" 至 "+f.S("hi"):"";
   T(1177,766,335,68,f.S("ref")+range+"   "+(f.S("tip")==""?f.S("socket"):f.S("tip")),15,false,false,pine,true);
   if(Btn(1513,782,32,34,"×",false,true))help="";
  }
 }
 void Plan(){
  int n=design.I("sides");
  List<int> gates=Enumerable.Range(1,4).Select(k=>design.I("gate"+k)).Where(v=>v>0&&v<=n).Distinct().ToList();
  var mid=new Vector2(115,103);float a=360f/n;
  Vector2 Point(float u,float r)=>mid+new Vector2(-Mathf.Sin(u*Mathf.Deg2Rad),Mathf.Cos(u*Mathf.Deg2Rad))*r;
  for(int i=0;i<n;i++){
   var p=Point(a*i,84);var v=Point(a*(i-.5f),58);
   Line(v,Point(a*(i+.5f),58),3,gates.Contains(i+1)?red:pine);
   Line(mid,v,1,A(pine,.26f));Panel(new Rect(v.x-3,v.y-3,6,6),pine);
   if(Btn(p.x-15,p.y-14,31,29,(i+1).ToString(),gates.Contains(i+1),true,15)){
    if(gates.Contains(i+1))gates.Remove(i+1);else if(gates.Count<4)gates.Add(i+1);else{Toast("最多四个入口");return;}
    Commit(()=>{for(int j=1;j<=4;j++)design["gate"+j]=gates.Count>=j?gates[j-1]:0;});
   }
  }
  T(232,37,124,40,"开间布置",23,false,true);
  T(231,78,124,74,"点数字设入口\n朱色为开口\n最多四间",17,false,false,red,true);
 }
 static Color Tint(string hex){ColorUtility.TryParseHtmlString(hex,out var c);return c;}
 void Palette(int n){
  var theme=(L)book.List("themes")[n];var map=(D)theme[2];var mats=resources.Map("materials");
  Commit(()=>{foreach(var f in fields.Where(f=>f.S("kind")=="material")){
   string k=f.S("id"),prefix=map.S(k.Substring(1));
   design[k]=(prefix==""?null:mats.Keys.FirstOrDefault(m=>m.StartsWith(prefix)))??f["value"];
  }});
 }
 void Menu(D f){
  string k=f.S("id");var choices=f.List("options").Cast<string>().ToArray();
  Select(f.S("socket"),choices,i=>{
   int value=Code(f,i);
   if(k=="heart")Commit(()=>{
    design["heart"]=value;design["p407"]=design["flowerPanel"]=false;design["roof"]=design["ceiling"]=true;
    if(design.I("roofForm")==2)design["roofForm"]=0;
    if(design.I("style")<7)design["style"]=9;
   },true);
   else Set(k,value);
   if(k=="layer")SetView(value==3?4:1);
  },Option(k));
 }
 float Control(D f,float y,bool common=false){
  string id=f.S("id"),kind=f.S("kind"),label=f.S("label");
  bool flag=kind=="bool";
  float labelWidth=flag?228:310;
  T(3,y,labelWidth,32,label,label.Length>(flag?13:17)?14:17);
  if(GUI.Button(new Rect(0,y,labelWidth,31),GUIContent.none,GUIStyle.none))help=help==id?"":id;
  if(ResetIcon(325,y+1,32,29,"复原 · "+label))Set(id,Reference[id]);
  if(flag){
   bool on=design.B(id);
   if(Btn(235,y,81,32,on?"开启":"关闭",on,true,16))TogglePart(id);
   return 43;
  }
  y+=33;
  if(kind=="number"){
   float current=design.F(id),lo=f.F("lo"),hi=f.F("hi"),step=f.F("step");
   float min=common?Mathf.Min(f.F("start"),current):lo,max=common?Mathf.Max(f.F("end"),current):hi;
   min=Mathf.Max(min,lo);max=Mathf.Min(max,hi);
   float Fix(float n){
    n=Mathf.Clamp(n,lo,hi);
    if(f.B("integer"))n=Mathf.Round(n);
    if(id=="tileCols"||id=="beamCount"||id=="flowerCount"){
     int threshold=id=="tileCols"?2:3;if(n>0&&n<threshold)n=current==0?threshold:0;
    }
    return n;
   }
   if(Btn(2,y,31,32,"−",false,true))Set(id,Fix(current-step));
   float v=GUI.HorizontalSlider(new Rect(43,y+9,170,20),current,min,max);
   if(Mathf.Abs(v-current)>1e-6f){
    if(sliderKey==""){slideBefore=design.Snapshot();sliderKey=id;}
    design[id]=Fix(Mathf.Round(v/step)*step);Schedule();refit=true;
   }
   if(Event.current.rawType==EventType.MouseUp&&sliderKey==id){sliderKey="";Changed(slideBefore,true);}
   if(Btn(222,y,31,32,"+",false,true))Set(id,Fix(current+step));
   Numeric(id,261,y,96,current,lo,hi,n=>Set(id,Fix(n)));
  }else if(kind=="menu"){
   if(Btn(2,y,355,34,Option(id)+"   ▾",false,true))Menu(f);
  }else if(kind=="text")Editor(id,2,y,355,design.S(id),v=>Set(id,v),40);
  else if(kind=="vector"){
   for(int i=0;i<3;i++){
    int j=i;T(i*120,y,20,32,"XYZ"[i].ToString(),15,true);
    Numeric(id+i,i*120+21,y,96,Convert.ToSingle(design.List(id)[i]),f.F("lo"),f.F("hi"),v=>{
     var a=new L(design.List(id));a[j]=v;Set(id,a);
    });
   }
  }else if(kind=="font"){
   string[] names=resources.List("fonts").Cast<string>().ToArray();
   if(Btn(2,y,355,33,design.S(id)+"  ▾",false,true))Select("题字字体",names,i=>Set(id,names[i]),design.S(id));
  }else if(kind=="material"){
   var mats=resources.Map("materials");string name=design.S(id);string hex=mats.ContainsKey(name)?mats.S(name):name;
   Panel(new Rect(2,y,35,32),Tint(hex));Frame(new Rect(2,y,35,32),pine);
   if(GUI.Button(new Rect(2,y,35,32),GUIContent.none,GUIStyle.none)){RememberButton(new Rect(2,y,35,32));paintSlot=id;mix=Tint(hex);popup="mix";}
   if(Btn(44,y,207,32,Short(name,12)+" ▾",false,true,16)){
    var names=mats.Keys.ToArray();Select(label,names,i=>Set(id,names[i]),name);
   }
   Editor(id,257,y,100,hex,v=>{if(v.Length==7&&v[0]=='#'&&ColorUtility.TryParseHtmlString(v,out var _))Set(id,v);else Toast("请输入 #RRGGBB 色值");},7);
  }else if(kind=="curve"){
   if(Btn(2,y,355,34,design[id]==null?"工程原样   /   编辑曲线":"自绘   /   继续编辑",false,true))Sheet(id);
  }
  return 78;
 }
 string paintSlot;Color mix;
 void TogglePart(string id){
  bool enable=!design.B(id);
  Commit(()=>{
   design[id]=enable;
   if(id=="roof"&&!enable)design["solo"]=false;
   if(id=="solo"&&enable)design["roof"]=true;
   if(enable&&(id=="ceiling"||id=="tip"||id=="tile"||id=="wind"||id=="ridgeOn"||id=="eave"))design["roof"]=true;
   if(enable&&id=="stairRail")design["stair"]=true;
  },id=="roof"||id=="solo");
  if(id=="p39")Toast(enable?"书案上的展托已开启":"书案上的展托已关闭");
  if(id=="solo"||id=="roof"){phase=picked=alone=0;lift=0;labels=false;SetView(design.B("solo")?1:0);}
  if(id=="ceiling"&&!enable&&(view==4||view==12||view==15))SetView(3);
 }
}
}
