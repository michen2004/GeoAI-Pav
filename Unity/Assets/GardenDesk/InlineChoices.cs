using UnityEngine;
using System;
namespace QixiaDesk {
public sealed partial class GardenDesk {
 Vector2 triggerScreen,triggerSize;
 string resetHint="";
 int listStart,listFocus,mixChannel=-1;
 const int RowH=35, MaxRows=7;
 void RememberButton(Rect button){
  triggerScreen=GUIUtility.GUIToScreenPoint(button.position);
  triggerSize=button.size;
 }
 bool ResetIcon(float x,float y,float w,float h,string label,bool light=true){
  var r=new Rect(x,y,w,h);bool over=r.Contains(Event.current.mousePosition);
  if(over)resetHint=label+"    /    可用 Ctrl + Z 撤销";
  bool pressed=Btn(x,y,w,h,"",false,light);
  var c=r.center+Vector2.right*.6f;float radius=Mathf.Min(w,h)*.273f;
  Color col=light?(over?red:pine):milk;
  Vector2 Arc(float deg)=>c+new Vector2(Mathf.Cos(deg*Mathf.Deg2Rad),Mathf.Sin(deg*Mathf.Deg2Rad))*radius;
  for(int i=0;i<19;i++)Line(Arc(-142+15*i),Arc(-127+15*i),h>40?2.7f:1.7f,col);
  var end=Arc(-142);
  Line(end,end+new Vector2(.65f,0)*radius,2,col);
  Line(end,end-Vector2.up*radius*.65f,2,col);
  return pressed;
 }
 void Select(string title,string[] ops,Action<int> fn,string current=""){
  if(ops.Length==0)return;
  popup="list";choiceTitle=title;options=ops;choose=fn;currentChoice=current;
  listFocus=Mathf.Max(0,Array.IndexOf(ops,current));listStart=Mathf.Clamp(listFocus-2,0,Mathf.Max(0,ops.Length-MaxRows));
  if(Event.current!=null)GUI.FocusControl(null);
 }
 void DismissList(){
  popup="";choose=null;options=null;mixChannel=-1;
 }
 void PickChoice(int i){
  if(popup!="list"||i<0||i>=options.Length)return;
  var action=choose;DismissList();action(i);
 }
 Rect ListRect(){
  var at=GUIUtility.ScreenToGUIPoint(triggerScreen);
  bool mixBox=popup=="mix";
  float w=mixBox?338:Mathf.Clamp(triggerSize.x,270,358);
  float h=mixBox?237:43+RowH*Mathf.Min(options.Length,MaxRows);
  float x=at.x>=1140?Mathf.Clamp(at.x,1165,1543-w):Mathf.Clamp(at.x,42,1543-w);
  float y=at.y+triggerSize.y+5;
  if(y+h>842)y=at.y-h-5;
  return new Rect(x,Mathf.Clamp(y,94,842-h),w,h);
 }
 void ScrollChoices(int by){
  listStart=Mathf.Clamp(listStart+by,0,Mathf.Max(0,options.Length-MaxRows));
  listFocus=Mathf.Clamp(listFocus,listStart,listStart+MaxRows-1);
 }
 void ChoiceInput(){
  resetHint="";
  if(popup=="")return;
  var e=Event.current;var b=ListRect();var p=e.mousePosition-b.position;
  if(popup=="list"&&e.type==EventType.KeyDown){
   if(e.keyCode==KeyCode.UpArrow||e.keyCode==KeyCode.DownArrow){
    listFocus=Mathf.Clamp(listFocus+(e.keyCode==KeyCode.UpArrow?-1:1),0,options.Length-1);
    listStart=Mathf.Clamp(listStart,Mathf.Max(0,listFocus-MaxRows+1),listFocus);e.Use();
   }else if(e.keyCode==KeyCode.Return||e.keyCode==KeyCode.KeypadEnter){PickChoice(listFocus);e.Use();}
   return;
  }
  if(e.rawType==EventType.MouseUp)mixChannel=-1;
  if(!b.Contains(e.mousePosition)&&mixChannel<0){
   if(e.type==EventType.MouseDown||e.type==EventType.ScrollWheel)DismissList();
   return;
  }
  if(e.type==EventType.ScrollWheel){if(popup=="list")ScrollChoices(e.delta.y>0?2:-2);e.Use();return;}
  if(e.type==EventType.MouseDown){
   if(e.button!=0||p.y<35&&p.x>b.width-36){DismissList();e.Use();return;}
   if(popup=="list"){
    if(p.y>=36){
     int index=listStart+Mathf.FloorToInt((p.y-36)/RowH);
     if(p.x>b.width-21&&options.Length>MaxRows)ScrollChoices(p.y<36+(b.height-36)/2?-MaxRows:MaxRows);
     else if(index<listStart+MaxRows)PickChoice(index);
    }else if(p.x>b.width-123&&options.Length>MaxRows)ScrollChoices(p.x>b.width-80?MaxRows:-MaxRows);
   }else if(p.y>184){
    if(p.x>157){string hex="#"+ColorUtility.ToHtmlStringRGB(mix);DismissList();Set(paintSlot,hex);}
   }else if(p.y>=68&&p.x>=43&&p.x<285)mixChannel=Mathf.Clamp((int)((p.y-68)/37),0,2);
  }
  if(mixChannel>=0&&(e.type==EventType.MouseDown||e.type==EventType.MouseDrag))mix[mixChannel]=Mathf.Clamp01((p.x-54)/220);
  if(e.isMouse)e.Use();
 }
 void InlineList(){
  if(popup==""||Event.current.type!=EventType.Repaint)return;
  Rect box=ListRect();
  Panel(new Rect(box.x+3,box.y+4,box.width,box.height),A(dark,.25f));
  Panel(box,Color.white,paper);Frame(box,pine);
  float x=box.x,y=box.y,w=box.width;bool list=popup=="list";
  Panel(new Rect(x,y,w,35),pine);
  T(x+12,y,w-70,35,Short(list?choiceTitle:index[paintSlot].S("label"),list&&options.Length>MaxRows?9:13),16,false,true,gold);
  T(x+w-35,y,32,35,"×",21,true,false,milk);
  if(!list){
   Panel(new Rect(x+14,y+42,310,22),mix);
   for(int i=0;i<3;i++){
    float yy=y+86+i*37;
    T(x+12,yy-16,32,32,"红绿蓝"[i].ToString(),16,true,false,pine);
    Panel(new Rect(x+54,yy-2,220,4),A(pine,.3f));
    Panel(new Rect(x+54,yy-2,220*mix[i],4),pine);
    Panel(new Rect(x+50+220*mix[i],yy-8,8,16),red);
    T(x+280,yy-16,48,32,Mathf.RoundToInt(255*mix[i]).ToString(),15,true);
   }
   T(x+14,y+188,130,36,"#"+ColorUtility.ToHtmlStringRGB(mix),18,true,false,pine);
   Panel(new Rect(x+157,y+188,166,36),red);T(x+157,y+188,166,36,"使用此色",16,true,false,milk);
   return;
  }
  if(options.Length>MaxRows){
   T(x+w-122,y,42,35,"上一页",13,true,false,milk);T(x+w-79,y,42,35,"下一页",13,true,false,milk);
   float step=(box.height-42)/options.Length;
   Panel(new Rect(x+w-14,y+36,7,box.height-42),A(pine,.13f));
   Panel(new Rect(x+w-14,y+36+step*listStart,7,MaxRows*step),red);
  }
  for(int j=0;j<MaxRows&&listStart+j<options.Length;j++){
   int i=listStart+j;float yy=y+36+j*RowH;
   bool on=options[i]==currentChoice;var r=new Rect(x+4,yy,w-24,RowH-1);
   bool over=r.Contains(Event.current.mousePosition);
   if(over||i==listFocus||on)Panel(r,A(on?red:pine,over?.19f:.105f));
   if(on)Panel(new Rect(x+5,yy+5,3,24),red);
   T(x+13,yy,w-36,RowH,Short(options[i],(int)((w-36)/16)),16,false,false,on?red:pine);
  }
 }
}
}
