using System.Collections.Generic;
using UnityEngine;
namespace QixiaDesk {
internal sealed partial class PavilionMesh {
 // Pins originate at construction points in each assembly's local frame.
 // Choose a legible copy of each repeated element after applying the live transform.
 internal void ProjectPins(Camera cam,int id,float right,List<KeyValuePair<string,Vector2>> output){
  if(!IsDrawn(id))return;
  var layer=layers[id];
  float k=Mathf.Min(Screen.width/1600f,Screen.height/900f);
  foreach(var entry in layer.marks){
   float score=float.MaxValue;
   Vector2 best=Vector2.zero;
   foreach(var v in entry.Value){
    var p=cam.WorldToScreenPoint(layer.parent.transform.TransformPoint(v));
    var at=new Vector2(800+(p.x-Screen.width*.5f)/k,450-(p.y-Screen.height*.5f)/k);
    if(p.z<.1f||at.x<369||at.x>=right-12||at.y<187||at.y>713)continue;
    float cost=Mathf.Abs(at.x-498)+p.z*.8f;
    if(cost<score){score=cost;best=at;}
   }
   if(score<float.MaxValue)output.Add(new KeyValuePair<string,Vector2>(entry.Key,best));
  }
 }
}
public sealed partial class GardenDesk {
 readonly List<KeyValuePair<string,Vector2>> pins=new List<KeyValuePair<string,Vector2>>(16);
 bool pinsOn=true;
 void GatherPins(float edge){
  pins.Clear();
  if(!pinsOn||edge<395)return;
  void Group(int id)=>model.ProjectPins(cam,id,edge,pins);
  switch(volume){
   case 0:Group(2);Group(4);Group(9);Group(10);break;
   case 1:Group(1);Group(13);break;
   case 2:Group(2);Group(4);Group(5);break;
   case 3:Group(3);break;
   case 4:Group(9);Group(8);Group(10);break;
   case 5:if(IsExposed){Group(9);Group(8);}else{Group(15);Group(12);}break;
   case 6:Group(4);Group(2);break;
   case 7:Group(10);break;
  }
  pins.Sort((a,b)=>a.Value.y.CompareTo(b.Value.y));
 }
 void StudyPrint(){
  float edge=238+split*860;
  if(Btn(790,123,150,41,split>.985f?"回到对照":"展开全图",split>.985f))split=split>.985f?.49f:1;
  if(Event.current.type==EventType.Repaint){
   GatherPins(edge);
   float lastY=201;
   int count=Mathf.Min(pins.Count,7);
   for(int i=0;i<count;i++){
    var pin=pins[i];var to=pin.Value;
    float y=Mathf.Clamp(to.y,lastY+42,705-42*(count-1-i));lastY=y;
    float w=Mathf.Max(63,18+pin.Key.Length*16);
    var a=new Vector2(255+w,y);var elbow=new Vector2(a.x+13,y);
    Line(a,elbow,1.3f,red);Line(elbow,to,1.2f,red);
    Panel(new Rect(to.x-4,to.y-4,8,8),milk);Panel(new Rect(to.x-2.5f,to.y-2.5f,5,5),red);
    Panel(new Rect(255,y-14,w,28),A(milk,.95f));Frame(new Rect(255,y-14,w,28),A(red,.62f));
    T(255,y-14,w,28,pin.Key,15,true,true,red);
   }
   if(edge>425){
    string label=StudyLabel();
    float width=Mathf.Min(edge-274,300);
    Panel(new Rect(253,188,width,34),pine);
    T(259,188,width-12,34,Short("图 "+numerals[volume]+"    "+label,(int)((width-16)/17)),17,true,true,milk);
   }
   Frame(new Rect(238,172,edge-238,556),A(gold,.72f));
   Panel(new Rect(edge-1.5f,171,3,558),gold);Panel(new Rect(edge-17,428,34,46),red);
   T(edge-17,428,34,46,"↔",20,true,false,milk);
  }
  Panel(new Rect(239,733,859,41),A(pine,.93f));
  T(253,733,616,41,PlateKey(),16,false,false,milk);
  if(Btn(929,736,158,34,pinsOn?"收起标注":"构件标注",pinsOn,false,16))pinsOn=!pinsOn;
 }
 string PlateKey(){
  if(fullView)return "整亭   /   "+trial.I("sides")+" 角     ·     旋转亭子可查看各处构件";
  if(volume==3){
   int type=trial.I("bracketType");
   string pitch=type==5&&(bookWide||fullView)?"每间补间 "+trial.I("infill")+" 攒":bookWide?"环列":"层间距 "+offsetLayers.ToString("0.00");
   return "铺作   /   "+StyleName("bracketType")+"    ·    "+(type==1?1:type==5?4:2)+" 层    ·    "+pitch;
  }
  if(volume==5){
   int style=trial.I("style");
   if(IsExposed)return "露明   /   从檐角向上追踪角梁与椽列";
   if(IsEye)return "井心   /   "+StudyLabel()+"    ·    "+(trial.B("p407")?"柱底垂饰":"中心装饰");
   if(style>=12)return "平天花   /   "+StudyLabel()+"    ·    "+trial.I("ribs")+" 等分    ·    "+(trial.B("back")?"覆板":"露格");
   if(style<7)return "梁架   /   "+StudyLabel()+"    ·    "+StyleName("capType");
   return "藻井   /   "+StudyLabel()+"    ·    "+trial.I("rings")+" 层"+(style==8?"    ·    每层 "+trial.F("twist").ToString("0.#")+"°":"")+"    ·    "+StyleName(trial.B("p407")?"capType":"heart");
  }
  if(volume==7)return "宝顶   /   "+StudyLabel()+(trial.I("tipType")==2?"   ·   "+trial.I("p167")+" 道相轮":"")+(trial.B("p164")?"   ·   覆莲座":"")+"   ·   比例 "+trial.F("tipScale").ToString("0.00");
  return chapters[volume]+"   /   "+StudyLabel()+"   ·   线稿随模型同步";
 }
}
}
