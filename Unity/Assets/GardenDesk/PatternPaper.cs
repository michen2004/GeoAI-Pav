using UnityEngine;
using System;
using System.Linq;
using L=System.Collections.Generic.List<object>;
namespace QixiaDesk {
public sealed partial class GardenDesk {
 string sheet="p88";D padBefore;
 L SheetData=>book.Map("sheets").List(sheet);
 L Paths(string key)=>(L)(design[key]??index[key]["drawing"]);
 L draft;
 int strokeNo,knotNo;
 bool linked=true,snap,append;
 Vector2 offset,pointer;
 float factor;
 bool Axis=>book.List("axes").Contains(sheet);
 bool Multi=>!book.List("profiles").Contains(sheet);
 void EnableSheet(string key){
  var d=book.Map("sheets").List(key);
  design.Merge((D)d[2]);design["solo"]=false;
  if(key=="p168"||key=="p424"||key=="p284"||key=="p266"){
   if(design.I("roofForm")==2)design["roofForm"]=0;
   if(key=="p424")design["flowerPanel"]=false;
  }
  if(key=="p145"||key=="p195")design["roofForm"]=0;
  if(key=="p424"&&design.I("style")<7)design["style"]=9;
  if(key=="p284"&&design.I("style")>=7)design["p407"]=true;
  if(key=="p195")design["p199"]=true;
 }
 void Sheet(string k){
  tab="画样";sheet=k;section=index[k].S("section");scroll=Vector2.zero;
  Commit(()=>EnableSheet(k),true);SetPhase(0);ResetPad();Detail();
 }
 void Detail(){
  int i=Convert.ToInt32(SheetData[1]);SetView(i==4?6:i==5||i==10||i==15||i==12?i:i==7||i==9?1:0);
 }
 static Vector2 Pt(L p,int j=0)=>new Vector2(Convert.ToSingle(p[j]),Convert.ToSingle(p[j+1]));
 static void Put(L p,Vector2 v,int j=0){p[j]=Mathf.Clamp(v.x,-500,500);p[j+1]=Mathf.Clamp(v.y,-500,500);}
 static Vector2 Cubic(L p,L q,float t){
  float u=1-t;return u*u*u*Pt(p)+3*u*u*t*Pt(p,4)+3*u*t*t*Pt(q,2)+t*t*t*Pt(q);
 }
 static L PathAt(L paths,int i)=>(L)((L)paths[i])[1];
 void ResetPad(){draft=null;dragKind=strokeNo=knotNo=0;FitPad();}
 void FitPad(){
  var pts=Paths(sheet).Cast<L>().SelectMany(a=>((L)a[1]).Cast<L>()).Select(p=>Pt(p)).ToList();
  if(pts.Count==0)return;
  var low=pts.Aggregate(Vector2.Min);var high=pts.Aggregate(Vector2.Max);
  if(Axis)low.x=-high.x;
  factor=Mathf.Min(490/Mathf.Max(.01f,high.x-low.x),216/Mathf.Max(.01f,high.y-low.y));
  offset=-(low+high)*.5f;
 }
 Vector2 LocalPoint(Vector2 v){var p=(v+offset)*factor;return new Vector2(296+p.x,140-p.y);}
 Vector2 WorldPoint(Vector2 p){
  var v=new Vector2(p.x-296,140-p.y)/factor-offset;
  if(snap){float unit=ScaleStep;v=new Vector2(Mathf.Round(v.x/unit)*unit,Mathf.Round(v.y/unit)*unit);}
  return v;
 }
 float ScaleStep=>Mathf.Pow(2,Mathf.Round(Mathf.Log(32/factor,2)));
 void DrawPath(L pts,bool closed,bool mirror,bool handles){
  int n=pts.Count;if(n<1)return;
  for(int i=0;i<n;i++){
   var p=(L)pts[i];var q=(L)pts[(i+1)%n];
   var a=Pt(p);if(mirror)a.x*=-1;var prev=LocalPoint(a);
   if(i+1<n||closed)for(int j=1;j<=16;j++){
    var v=Cubic(p,q,j/16f);if(mirror)v.x*=-1;var b=LocalPoint(v);
    Line(prev,b,mirror?1.7f:2.6f,mirror?A(red,.5f):pine);prev=b;
   }
   if(!mirror){
    var mid=LocalPoint(a);bool sel=handles&&i==knotNo;
    if(sel)for(int j=2;j<=4;j+=2){
     var h=LocalPoint(Pt(p,j));Line(mid,h,1.3f,red);Panel(new Rect(h.x-4,h.y-4,8,8),red);
    }
    var box=new Rect(mid.x-5,mid.y-5,10,10);Panel(box,sel?gold:Color.white);Frame(box,sel?red:pine,1.6f);
   }
  }
 }
 L template;
 string templateSheet="";
 void BeginTracing(){
  templateSheet=sheet;template=D.Copy(Paths(sheet));
 }
 void CopyPattern(){
  if(draft!=null){Toast("请先收笔");return;}
  var source=D.Copy(Paths(sheet));
  var keys=new[]{"p435","p88","p424","p333"};
  Select("将这幅纹样应用到",new[]{"额枋彩绘","座栏栏芯","藻井井心","石栏栏芯"},i=>{
   string k=keys[i];Commit(()=>{EnableSheet(k);design[k]=source;if(k=="p424"&&design.I("petals")<2)design["petals"]=8;},true);
   sheet=k;section=index[k].S("section");scroll=Vector2.zero;ResetPad();Detail();
  });
 }
 void DrawTemplate(){
  if(template==null||templateSheet!=sheet)return;
  foreach(L stroke in template){
   var points=(L)stroke[1];int n=points.Count;
   for(int i=0;i<((bool)stroke[0]?n:n-1);i++){
    L p=(L)points[i],q=(L)points[(i+1)%n];var a=LocalPoint(Pt(p));
    for(int j=1;j<=12;j++){
     var b=LocalPoint(Cubic(p,q,j/12f));Line(a,b,4.8f,A(new Color(.81f,.55f,.14f),.57f));a=b;
    }
   }
  }
 }
 void EditPad(){
  var e=Event.current;var pos=e.mousePosition;
  L paths=Paths(sheet);
  var orig=LocalPoint(Vector2.zero);float step=ScaleStep*factor;
  for(float x=orig.x%step;x<593;x+=step)Line(new Vector2(x,0),new Vector2(x,280),1,A(pine,.14f));
  for(float y=orig.y%step;y<280;y+=step)Line(new Vector2(0,y),new Vector2(592,y),1,A(pine,.14f));
  Line(new Vector2(orig.x,0),new Vector2(orig.x,280),1.7f,A(red,.68f));
  Line(new Vector2(0,orig.y),new Vector2(592,orig.y),1.3f,A(pine,.55f));
  DrawTemplate();
  if(draft==null||append)for(int j=0;j<paths.Count;j++){
   var pts=PathAt(paths,j);bool closed=(bool)((L)paths[j])[0];
   if(Axis)DrawPath(pts,closed,true,false);
   DrawPath(pts,closed,false,draft==null&&strokeNo==j);
  }
  if(draft!=null)DrawPath(draft,false,false,true);
  if(!GUI.enabled||popup!="")return;
  bool inside=new Rect(0,0,592,280).Contains(pos);
  if(inside&&e.type==EventType.ScrollWheel){factor=Mathf.Clamp(factor*Mathf.Exp(-e.delta.y*.07f),.35f,6400);e.Use();}
  if(inside&&e.type==EventType.MouseDown){
   dragKind=9;pointer=pos;
   if(e.button==0){
    if(draft!=null){
     if(draft.Count>=220){Toast("最多 220 个结点");return;}
     var v=WorldPoint(pos);draft.Add(new L{v.x,v.y,v.x,v.y,v.x,v.y});knotNo=draft.Count-1;dragKind=8;
    }else{
     var active=(L)PathAt(paths,strokeNo)[knotNo];
     for(int h=2;h<=4;h+=2)if(Vector2.Distance(pos,LocalPoint(Pt(active,h)))<9)dragKind=h;
     float limit=8;
     for(int j=0;j<paths.Count;j++){
      L pts=PathAt(paths,j);
      for(int i=0;i<pts.Count;i++){
       float dist=Vector2.Distance(pos,LocalPoint(Pt((L)pts[i])));
       if(dist<limit){limit=dist;strokeNo=j;knotNo=i;dragKind=1;}
      }
     }
     if(dragKind==1&&e.alt)dragKind=4;
     padBefore=design.Snapshot();
    }
   }
   e.Use();
  }
  if(e.type==EventType.MouseDrag&&dragKind!=0){
   Vector2 v=WorldPoint(pos);
   if(dragKind==9)offset+=new Vector2(pos.x-pointer.x,pointer.y-pos.y)/factor;
   else if(dragKind==8&&draft!=null){var p=(L)draft.Last();Put(p,v,4);Put(p,2*Pt(p)-v,2);}
   else if(dragKind<=4){
    var lines=new L(paths);var stroke=new L((L)paths[strokeNo]);
    var knots=new L((L)stroke[1]);var p=new L((L)knots[knotNo]);
    knots[knotNo]=p;stroke[1]=knots;lines[strokeNo]=stroke;design[sheet]=lines;
    if(dragKind==1)TranslatePoint(p,v);else{Put(p,v,dragKind);if(linked)Put(p,2*Pt(p)-v,6-dragKind);}
    Schedule();
   }
   pointer=pos;e.Use();
  }
  if(e.rawType==EventType.MouseUp&&dragKind!=0){
   if(dragKind<=4)Changed(padBefore);dragKind=0;
  }
 }
 static void TranslatePoint(L p,Vector2 v){
  var delta=v-Pt(p);Put(p,Pt(p,2)+delta,2);Put(p,Pt(p,4)+delta,4);Put(p,v);
 }
 void FinishStroke(bool loop){
  if(draft==null||draft.Count<2){Toast("一笔至少需要两个结点");return;}
  L lines=append?D.Copy(Paths(sheet)):new L();
  lines.Add(new L{loop,draft});
  if(lines.Count>20||lines.Cast<L>().Sum(p=>((L)p[1]).Count)>220){Toast("最多 20 笔，共 220 个结点");return;}
  Set(sheet,lines);draft=null;strokeNo=lines.Count-1;knotNo=0;
 }
 void ModifyPoint(int op){
  L lines=D.Copy(Paths(sheet));var pts=PathAt(lines,strokeNo);var stroke=(L)lines[strokeNo];
  if(op==1){
   if(lines.Cast<L>().Sum(a=>((L)a[1]).Count)>=220){Toast("最多 220 个结点");return;}
   int i=knotNo;if(i==pts.Count-1&&!(bool)stroke[0])i--;
   var a=(L)pts[i];var b=(L)pts[(i+1)%pts.Count];
   var v=(Pt(a,4)+Pt(b,2))*.5f;
   var l=(Pt(a)+Pt(a,4))*.5f;var r=(Pt(b)+Pt(b,2))*.5f;
   var left=(l+v)*.5f;var right=(v+r)*.5f;var mid=(left+right)*.5f;
   Put(a,l,4);Put(b,r,2);pts.Insert(i+1,new L{mid.x,mid.y,left.x,left.y,right.x,right.y});knotNo=i+1;
  }else if(op==2&&pts.Count>2){pts.RemoveAt(knotNo);knotNo=0;}
  else if(op==3&&lines.Count>1){lines.RemoveAt(strokeNo);strokeNo=knotNo=0;}
  else if(op==4)stroke[0]=!(bool)stroke[0];
  else{Toast("请保留一笔和至少两个结点");return;}
  Set(sheet,lines);
 }
 void PadUI(){
  if(draft==null&&(strokeNo>=Paths(sheet).Count||knotNo>=PathAt(Paths(sheet),strokeNo).Count))ResetPad();
  var data=SheetData;var keys=book.List("nibs").Cast<string>().ToArray();
  if(Btn(952,176,205,39,"画样   /   "+data[0]+"  ▾",false,true,19))Select("选择构件  /  十六种画样",keys.Select(k=>book.Map("sheets").List(k)[0].ToString()).ToArray(),i=>Sheet(keys[i]));
  if(Btn(1166,176,87,39,"原样",false,true)){Set(sheet,null);ResetPad();}
  if(book.Map("presets").ContainsKey(sheet)){
   int i=0;foreach(var p in book.Map("presets").Map(sheet)){
    if(Btn(1260+72*i++,176,68,39,p.Key,false,true,15)){Set(sheet,D.Copy((L)p.Value));ResetPad();}
   }
  }
  bool tracing=template!=null&&templateSheet==sheet;
  T(955,217,325,34,Short((string)data[3],18),16,false,false,red);
  if(Btn(1288,220,112,29,tracing?"收起底稿":"留作底稿",tracing,true,15)){
   if(tracing)template=null;else BeginTracing();
  }
  if(Btn(1407,220,137,29,"转用此纹样",false,true,15))CopyPattern();
  var box=new Rect(954,253,592,280);Panel(box,A(Color.white,.42f));Frame(box,A(pine,.44f));
  GUI.BeginGroup(box);EditPad();GUI.EndGroup();
  if(draft==null){
   if(Btn(953,544,110,37,"空白起稿",true)){draft=new L();append=false;knotNo=0;}
   if(Multi&&Btn(1071,544,96,37,"续一笔",false,true)){draft=new L();append=true;knotNo=0;}
   if(Btn(1174,544,74,37,"加点",false,true))ModifyPoint(1);
   if(Btn(1256,544,74,37,"删点",false,true))ModifyPoint(2);
   if(Multi&&Btn(1338,544,86,37,"删整笔",false,true))ModifyPoint(3);
   if(Multi&&Btn(1430,544,114,37,"开合切换",false,true))ModifyPoint(4);
  }else{
   if(Btn(953,544,105,37,"收笔",true))FinishStroke(false);
   if(Multi&&Btn(1066,544,122,37,"闭合收笔",true))FinishStroke(true);
   if(Btn(1197,544,97,37,"退一点",false,true)&&draft!=null&&draft.Count>0)draft.RemoveAt(draft.Count-1);
   if(Btn(1302,544,91,37,"取消",false,true))ResetPad();
   T(1402,544,147,37,"单击或拖柄落点",16);
  }
  if(Btn(954,590,69,35,"联柄",linked,true))linked=!linked;
  if(Btn(1030,590,69,35,"吸附",snap,true))snap=!snap;
  if(Btn(1106,590,75,35,"适配",false,true))FitPad();
  if(Btn(1188,590,75,35,"特写",false,true))Detail();
  if(draft==null){
   var pt=(L)PathAt(Paths(sheet),strokeNo)[knotNo];
   for(int i=0;i<2;i++){
    int j=i;T(1275+137*i,590,25,34,i==0?"X":"Z",16,true);
    Numeric("pt"+j,1303+137*i,590,102,Convert.ToSingle(pt[i]),-500,500,n=>{
     var a=D.Copy(Paths(sheet));var p=(L)PathAt(a,strokeNo)[knotNo];Vector2 v=Pt(p);v[j]=n;TranslatePoint(p,v);Set(sheet,a);
    });
   }
  }
  scroll=GUI.BeginScrollView(new Rect(954,637,594,198),scroll,new Rect(0,0,558,((L)data[4]).Count*78+4));
  float y=0;foreach(string k in (L)data[4]){
   if(!index.ContainsKey(k))continue;
   float h=Control(index[k],y);T(377,y,174,h,Short(index[k].S("tip"),28),14,false,false,pine,true);y+=h;
  }GUI.EndScrollView();
 }
 void DesignSeal(Vector2 center,float radius,Color c){
  if(design.I("heart")!=3){
   int s=design.I("sides");for(int i=0;i<s;i++){
    float a=Mathf.PI*2*i/s,b=a+Mathf.PI*2/s;
    Vector2 p=new Vector2(Mathf.Cos(a),Mathf.Sin(a)),q=new Vector2(Mathf.Cos(b),Mathf.Sin(b));
    Line(center+p*radius,center+q*radius,2,c);Line(center+p*radius,center,1,c);
   }return;
  }
  var paths=Paths("p424");float max=.01f;
  foreach(L a in paths)foreach(L p in (L)a[1])max=Mathf.Max(max,Pt(p).magnitude);
  int n=design.I("petals");
  for(int i=0;i<n;i++){
   float a=i*2*Mathf.PI/n+design.F("spin")*Mathf.Deg2Rad;
   var v=new Vector2(Mathf.Cos(a),Mathf.Sin(a))*radius/max;var t=new Vector2(-v.y,v.x);
   foreach(L path in paths){
    var pts=(L)path[1];int m=pts.Count;
    for(int j=0;j<((bool)path[0]?m:m-1);j++){
     var p=(L)pts[j];var q=(L)pts[(j+1)%m];var prev=center+v*Pt(p).y+t*Pt(p).x;
     int seg=radius<30?3:8;
     for(int z=1;z<=seg;z++){var b=Cubic(p,q,z/(float)seg);var next=center+v*b.y+t*b.x;Line(prev,next,radius<30?.86f:1.7f,c);prev=next;}
    }
   }
  }
 }
}
}
