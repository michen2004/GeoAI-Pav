using UnityEngine;
using System;
using System.Linq;
using L=System.Collections.Generic.List<object>;
using P=UnityEngine.Vector2;
namespace QixiaDesk {
public sealed partial class GardenDesk {
 void PageOptions(float y,string[] names,int selected,Action<int> select){
  float w=(360-(names.Length-1)*7f)/names.Length;
  for(int i=0;i<names.Length;i++)if(Btn(1171+i*(w+7),y,w,38,names[i],i==selected,true,16))select(i);
 }
 void PageSlider(float y,string title,float a,float lo,float hi,bool integral,Action<float> change){
  T(1173,y,254,29,title,17,false,true,pine);
  T(1440,y,84,29,a.ToString(integral?"0":"0.00"),17,true,false,red);
  float v=GUI.HorizontalSlider(new Rect(1174,y+37,350,20),a,Mathf.Min(lo,a),Mathf.Max(hi,a));
  if(Mathf.Abs(v-a)<.0001f)return;
  v=integral?Mathf.Round(v):Mathf.Round(v*100f)/100f;
  if(Mathf.Abs(v-a)>.0001f)change(v);
 }
 void PrintedExercise(){
  const int y=517;
  int[] choices;
  switch(volume){
   case 0:
    choices=new[]{4,6,8};
    PageOptions(y,new[]{"四角","六角","八角"},Array.IndexOf(choices,trial.I("sides")),i=>SetPageValue("sides",choices[i]));
    PageSlider(y+52,"柱网边数",trial.F("sides"),3,16,true,v=>SetPageValue("sides",(int)v));break;
   case 1:
    choices=new[]{6,2,8};
    PageOptions(y,new[]{"素栏板","镂空菱花","莲华卷草"},Array.IndexOf(choices,trial.I("railType")),i=>SetPageValue("railType",choices[i]));
    PageSlider(y+52,"每边栏板分段",trial.F("bays"),1,6,true,v=>SetPageValue("bays",(int)v));break;
   case 2:
    choices=new[]{4,6,8};
    PageOptions(y,new[]{"四柱","六柱","八柱"},Array.IndexOf(choices,trial.I("sides")),i=>SetPageValue("sides",choices[i]));
    PageSlider(y+52,"柱高",trial.F("height"),10,32,false,v=>SetPageValue("height",v));break;
   case 3:BracketExercise();break;
   case 4:
    PageOptions(y,new[]{"完整屋面","揭瓦看椽","只留角梁"},cover,i=>{cover=i;fullView=false;CentreBook();RefreshBook();});
    PageSlider(y+52,"起翘",trial.F("kick"),0,5,false,v=>SetPageValue("kick",v));break;
   case 5:CeilingExercise();break;
   case 6:
    PageOptions(y,new[]{"卷草","如意","团锦"},-1,i=>{
     trial["paint"]=5;trial["mirror"]=true;trial["p435"]=D.Copy(book.Map("presets").Map("p435").List(new[]{"卷草","如意","团锦"}[i]));RefreshBook();
    });
    PageSlider(y+52,"每间重复",trial.F("repeat"),1,6,true,v=>{if(trial.I("paint")<4)trial["paint"]=5;SetPageValue("repeat",(int)v);});break;
   case 7:TipExercise();break;
  }
 }
 void BookGUI(){
  Panel(new Rect(-600,-600,2800,689),pine);
  Emblem(31,17,"源");T(102,15,330,55,"案上有园   /   寻源",29,false,true,milk);
  T(478,21,490,44,"营  造  图  志     ·     卷 "+numerals[volume]+"    "+chapters[volume],22,true,true,gold);
  if(Btn(1089,19,152,51,"回到书案",false,false,18)){CloseBook(0);return;}
  if(Btn(1250,19,152,51,"继续营造",false,false,18)){CloseBook(1);return;}
  if(Btn(1411,19,152,51,"入亭游园",true,false,18)){CloseBook(2);return;}
  if(photosOpen)RecordBoard();
  Panel(new Rect(37,125,174,666),A(dark,.94f));
  Frame(new Rect(44,132,160,652),A(gold,.5f));
  T(56,148,134,40,"八 卷 索 引",21,true,true,gold);
  for(int i=0;i<8;i++){
   float y=204+67*i;
   if(Btn(52,y,145,53,"",volume==i)){LoadVolume(i);return;}
   T(59,y,26,51,numerals[i],15,true,true,gold);T(85,y,105,51,chapters[i],20,true,true,milk);
   if((seenVolumes&(1<<i))!=0)Panel(new Rect(186,y+22,5,8),gold);
  }
  T(49,738,148,38,"←    翻卷    →",16,true,false,gold);
  Panel(new Rect(1140,119,432,700),A(dark,.26f));
  Panel(new Rect(1133,112,432,700),Color.white,paper);
  Frame(new Rect(1142,121,414,682),A(red,.42f));
  if(photosOpen){RecordGUI();return;}
  var item=Entry;var source=book.Map("sources").List((string)item[5]);
  T(1171,133,361,32,"史 料    /    "+item[1],16,false,false,red);
  T(1170,164,365,64,(string)item[2],25,false,true,pine,true);
  T(1172,229,356,110,(string)item[3],17,false,false,dark,true);
  Panel(new Rect(1172,344,357,1),A(red,.38f));
  T(1171,353,359,31,"取 意    /    "+item[6],17,false,true,red);
  string cue=volume==5&&(trial.I("style")!=10||ceilingPage!=CeilingPage.Well)?(string)item[4]:cues[volume];
  T(1171,383,357,89,cue,16,false,false,pine,true);
  PrintedExercise();
  if(Btn(1171,642,360,37,source[0]+"   ↗",false,true,15))Application.OpenURL((string)source[1]);
  bool canTrace=volume!=0&&volume!=3&&!IsExposed;
  if(Btn(1171,699,canTrace?236:360,53,"应用到我的亭子",true,false,18)){Adopt(false);return;}
  if(canTrace&&Btn(1416,699,115,53,"临摹   →",false,false,17)){Adopt(true);return;}
  T(1169,757,364,31,"以史例取意，模型为当代参数化设计。",15,true,false,red);
  if(Btn(242,123,145,41,fullView?"回到局部":"点选全亭",fullView)){
   fullView=!fullView;lit=0;CentreBook();RefreshBook();
  }
  if(Btn(397,123,135,41,"图式对照",compare)){compare=!compare;if(compare)bookWire=false;lastPick=Vector3.positiveInfinity;lit=0;BookMask();}
  if(Btn(542,123,114,41,"线框",bookWire)){bookWire=!bookWire;if(bookWire)compare=false;BookMask();}
  if(Btn(666,123,114,41,"回正"))CentreBook();
  if(fieldGuide!=null&&Btn(947,123,149,41,"实景对照",true)){SetPhotoMode(true);return;}
  if(compare)StudyPrint();
  if(lit>0&&fullView&&!compare){
   Panel(new Rect(790,123,147,42),pine);T(793,123,141,42,"翻至  "+chapters[ChapterOf(lit)],16,true,true,milk);
  }
  Panel(new Rect(241,785,854,41),A(pine,.89f));
  string hint=fullView?"点击亭上的构件，翻到对应图志。":compare?"拖动金线对照结构线稿与实体。点「展开全图」查看完整标注。":"旋转、缩放试样，或点「点选全亭」探索别处。";
  T(254,785,828,40,trialError!=""?Short(trialError,43):hint,17,true,false,milk);
  Panel(new Rect(-500,852,2600,550),pine);
  T(49,853,640,43,"当前作品   /   "+Short(Title,14)+"      ·      寻源试样",17,false,false,gold);
  T(867,853,685,43,"左键旋转      滚轮缩放      F2 营造      Esc 返回",16,true,false,milk);
  BookPointer();
  float fade=Mathf.Clamp01((bookOpenAt+.28f-Time.unscaledTime)/.28f);
  if(fade>0)Panel(new Rect(1133,112,432*fade,700),A(milk,.62f*fade));
 }
 void BookPointer(){
  var e=Event.current;P p=e.mousePosition;
  bool inside=p.x>=222&&p.x<=1122&&p.y>=172&&p.y<=(compare?728:784);
  float seam=238+split*860;
  if(e.type==EventType.MouseDown&&e.button==0&&inside){
   turnWipe=compare&&Mathf.Abs(p.x-seam)<35;
   movePage=!turnWipe;lastPointer=bookStart=p;
  }
  if(e.type==EventType.MouseDrag){
   if(turnWipe)split=Mathf.Clamp((p.x-238)/860,.04f,1);
   if(movePage){lastPick=Vector3.positiveInfinity;bookYaw+=(p.x-lastPointer.x)*.34f;bookPitch=Mathf.Clamp(bookPitch+(p.y-lastPointer.y)*.29f,-89.97f,89.97f);lastPointer=p;}
  }
  if(e.rawType==EventType.MouseUp){
   bool open=movePage&&inside&&fullView&&!compare&&(p-bookStart).magnitude<5;
   movePage=turnWipe=false;
   if(open){int g=model.Pick(cam.ScreenPointToRay(Input.mousePosition));if(g>0)LoadVolume(ChapterOf(g));}
  }
  if(inside&&e.type==EventType.ScrollWheel){
   lastPick=Vector3.positiveInfinity;bookZoom=Mathf.Clamp(bookZoom*Mathf.Exp(.057f*e.delta.y),.2f,3);e.Use();
  }
 }

}
}
