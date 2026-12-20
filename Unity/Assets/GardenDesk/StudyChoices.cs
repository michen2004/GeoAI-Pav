using System;
using System.Linq;
using UnityEngine;
using L=System.Collections.Generic.List<object>;
namespace QixiaDesk {
public sealed partial class GardenDesk {
 enum CeilingPage { Open,Timber,Panel,Well,Heart }
 CeilingPage ceilingPage;
 int frameStudy,cofferStudy,gridStudy;
 static readonly string[] ceilingNames={"露明","梁架","天花","藻井","井心"};
 bool IsExposed=>volume==5&&!trial.B("ceiling");
 bool IsEye=>volume==5&&ceilingPage==CeilingPage.Heart;
 void StartCeiling(){
  int style=trial.I("style");
  frameStudy=style<=6?style:0;cofferStudy=style>=7&&style<=11?style:7;gridStudy=style>=12?style:12;
  ceilingPage=!trial.B("ceiling")?CeilingPage.Open:style<=6?CeilingPage.Timber:style<12?CeilingPage.Well:CeilingPage.Panel;
  if(ceilingPage==CeilingPage.Timber)trial["style"]=frameStudy;
  if(IsExposed){trial["p153"]=true;trial["p154"]=true;}
 }
 void ChooseCeiling(CeilingPage next){
  ceilingPage=next;fullView=false;lit=0;
  trial["ceiling"]=next!=CeilingPage.Open;
  if(next==CeilingPage.Open)trial["p153"]=trial["p154"]=true;
  if(next==CeilingPage.Timber)trial["style"]=frameStudy;
  if(next==CeilingPage.Panel)trial["style"]=gridStudy;
  if(next==CeilingPage.Well||next==CeilingPage.Heart&&trial.I("style")<7)trial["style"]=cofferStudy;
  CentreBook();RefreshBook();
 }
 L CeilingStory(){
  string key;
  switch(ceilingPage){
   case CeilingPage.Open:key="openRoof";break;
   case CeilingPage.Timber:key="timberRoof";break;
   case CeilingPage.Panel:key="panelRoof";break;
   case CeilingPage.Heart:key="heartView";break;
   default:return (L)book.List("stories")[Mathf.Clamp(trial.I("style")-7,0,4)];
  }
  return book.Map("excerpts").List(key);
 }
 string StyleName(string key)=>Caption(key,trial.I(key));
 string StudyLabel(){
  if(fullView)return "全亭   /   "+trial.I("sides")+" 角";
  switch(volume){
   case 0:return trial.I("sides")+" 角柱网";
   case 1:return StyleName("railType");
   case 2:return trial.I("sides")+" 角   /   柱高 "+trial.F("height").ToString("0.##");
   case 3:return StyleName("bracketType");
   case 4:return new[]{"完整屋面","揭瓦看椽","角梁与脊"}[cover];
   case 5:return IsExposed?"露明 · 椽与角梁":IsEye?StyleName(trial.B("p407")?"capType":"heart"):StyleName("style");
   case 6:return StyleName("paint");
   default:return StyleName("tipType");
  }
 }
 void StudyPick(string key,int value){
  if(Choice(index[key],value)<0)return;
  if(key=="style"){
   if(value<7)frameStudy=value;else if(value<12)cofferStudy=value;else gridStudy=value;
  }
  if(key=="heart"){trial["p407"]=false;trial["flowerPanel"]=false;}
  if(key=="bracketType"){trial["p113"]=true;if(value==5&&trial.I("infill")==0)trial["infill"]=1;}
  trial[key]=value;RefreshBook();
 }
 void StyleList(string key,string title,int lo=0,int hi=int.MaxValue){
  var names=index[key].List("options");
  var ids=Enumerable.Range(0,names.Count).Select(i=>Code(index[key],i)).Where(i=>i>=lo&&i<=hi).ToArray();
  Select(title,ids.Select(i=>Caption(key,i)).ToArray(),i=>StudyPick(key,ids[i]),StyleName(key));
 }
 void StyleField(float x,float y,float w,string key,string title,int lo=0,int hi=int.MaxValue){
  if(Btn(x,y,w,36,Short(StyleName(key),(int)((w-37)/16))+"  ▾",false,true,16))StyleList(key,title,lo,hi);
 }
 void TrialSwitch(float x,float y,float w,string key,string caption){
  if(Btn(x,y,w,36,(trial.B(key)?"✓  ":"")+caption,trial.B(key),true,16))SetPageValue(key,!trial.B(key));
 }
 void BracketExercise(){
  StyleField(1171,481,235,"bracketType","斗拱铺作 · 换式");
  if(Btn(1413,481,117,36,bookWide||fullView?"看单攒":"看整圈",false,true,16)){
   bookWide=!(bookWide||fullView);fullView=false;lit=0;CentreBook();RefreshBook();
  }
  int type=trial.I("bracketType");
  if(type==5){
   if(!bookWide&&!fullView){
    if(Btn(1171,525,359,35,"看补间   /   每间 "+trial.I("infill")+" 攒   →",false,true,16)){
     bookWide=true;CentreBook();RefreshBook();
    }
   }else PageSlider(523,"每间补间数",trial.F("infill"),0,10,true,v=>SetPageValue("infill",(int)v));
  }else{
   TrialSwitch(1171,524,130,"p113","外挑拱");
   T(1313,524,221,35,new[]{"顺梁与外挑","一层拱臂","两侧分出斜拱","向内外两侧出挑","纵横交接"}[type],16,true,false,pine);
  }
  if(!bookWide&&!fullView)PageSlider(581,"拉开各层",offsetLayers,0,1.45f,false,v=>{offsetLayers=v;RefreshBook();});
  else if(type==2)PageSlider(581,"斜拱分叉角 °",trial.F("fork"),0,86,false,v=>SetPageValue("fork",v));
  else PageSlider(581,"向外出跳",trial.F("jump"),.1f,2.5f,false,v=>SetPageValue("jump",v));
 }
 void CeilingExercise(){
  PageOptions(477,ceilingNames,(int)ceilingPage,i=>ChooseCeiling((CeilingPage)i));
  const int y=525;
  switch(ceilingPage){
   case CeilingPage.Open:
    TrialSwitch(1171,y,113,"p153","椽列");TrialSwitch(1294,y,114,"p154","桁枋");TrialSwitch(1417,y,114,"eave","连檐");
    PageSlider(578,"檐角起翘",trial.F("kick"),0,5,false,v=>SetPageValue("kick",v));break;
   case CeilingPage.Timber:
    StyleField(1171,y,174,"style","下架 · 换式",0,6);
    StyleField(1354,y,177,"capType","柱底垂饰");
    if(trial.I("style")==3)PageSlider(578,"搭接偏转",trial.F("p261"),-3,3,false,v=>SetPageValue("p261",v));
    else if(trial.I("style")==1)PageSlider(578,"叠井环数",trial.F("p262"),1,8,true,v=>SetPageValue("p262",(int)v));
    else if(trial.I("style")==4)PageSlider(578,"曲梁起伏",trial.F("p267"),-3,3,false,v=>SetPageValue("p267",v));
    else PageSlider(578,"承枋半径比",trial.F("beamRatio"),.38f,1,false,v=>SetPageValue("beamRatio",v));break;
   case CeilingPage.Panel:
    StyleField(1171,y,190,"style","平天花",12,13);
    TrialSwitch(1371,y,160,"back","衬板");
    PageSlider(578,"每向分格",trial.F("ribs"),2,24,true,v=>SetPageValue("ribs",(int)v));break;
   case CeilingPage.Well:
    StyleField(1171,y,204,"style","藻井 · 换式",7,11);
    TrialSwitch(1384,y,147,"back","衬板");
    if(trial.I("style")==10)PageOptions(581,new[]{"一瓣","四瓣","八瓣成花"},Array.IndexOf(new[]{1,4,8},trial.I("petals")),i=>BudStage(new[]{1,4,8}[i]));
    else if(trial.I("style")==8)PageSlider(578,"每层转角 °",trial.F("twist"),-85,85,false,v=>SetPageValue("twist",v));
    else PageSlider(578,"藻井环数",trial.F("rings"),2,12,true,v=>SetPageValue("rings",(int)v));break;
   case CeilingPage.Heart:
    bool cap=trial.B("p407");
    if(Btn(1171,y,125,36,cap?"换井心":"换垂饰",false,true,16)){
     trial["p407"]=!cap;if(!cap&&trial.I("capType")==5)trial["capType"]=0;
     CentreBook();RefreshBook();
    }
    StyleField(1304,y,227,cap?"capType":"heart",cap?"垂饰 · 换式":"井心 · 换式",0,cap?4:5);
    if(cap)PageSlider(578,"垂饰半径",trial.F("p281"),.3f,2.5f,false,v=>SetPageValue("p281",v));
    else if(trial.I("heart")==3)PageSlider(578,"放射份数",trial.F("petals"),1,24,true,v=>SetPageValue("petals",(int)v));
    else if(trial.I("heart")==0)PageSlider(578,"日轮辐条",trial.F("p405"),6,96,true,v=>SetPageValue("p405",(int)v));
    else if(trial.I("heart")==5)PageSlider(578,"边圈连珠数",trial.F("eyeBeads"),0,96,true,v=>SetPageValue("eyeBeads",(int)v));
    else PageSlider(578,"浮雕起伏",trial.F("eyeDepth"),.15f,3,false,v=>SetPageValue("eyeDepth",v));break;
  }
 }
 void TipExercise(){
  StyleField(1171,481,211,"tipType","宝顶 · 换式");
  TrialSwitch(1390,481,141,"p164","覆莲座");
  if(trial.I("tipType")==2)PageSlider(521,"相轮层数",trial.F("p167"),1,20,true,v=>SetPageValue("p167",(int)v));
  else if(trial.B("p164"))PageSlider(521,"莲瓣数",trial.F("p163"),6,24,true,v=>SetPageValue("p163",(int)v));
  else T(1171,530,360,36,"切换宝顶式样，比较收颈与顶部的轮廓。",16,false,false,pine);
  PageSlider(578,"宝顶比例",trial.F("tipScale"),.5f,2,false,v=>SetPageValue("tipScale",v));
 }
}
}
