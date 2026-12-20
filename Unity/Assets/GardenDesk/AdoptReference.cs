using System;
using System.Linq;
using UnityEngine;
using L=System.Collections.Generic.List<object>;
namespace QixiaDesk {
public sealed partial class GardenDesk {
 static readonly string[] transferNames={"整亭形制","台基石栏","柱梁","斗拱","屋顶","封顶构造","额枋彩绘","宝顶"};
 static readonly string[] transferFields={
  "",
  "deck tiers course stepType steps stepWidth stepDepth stair rail stairRail railType stairStyle cap relief bays p220 p227 p228 p368 p369 p370",
  "shaft foot rim post p210 p211 beams latticeDoors cornerTies",
  "bracket bracketType stack infill p113 p226 p211",
  "roofForm rise kick upperRadius drumRatio crossReach ventSides ventRatio porchReach porchWidth porchHeight borderRows p217 p218 p219",
  "ceiling style beamCount wellRotate beamRatio rings ribs depth twist coreRatio p400 p401 p402 back stud flowerPanel roundFlowers p407 p412 p413 p414 p411 p453",
  "paintOn paint board repeat p51 p409 p410 p411 p452 paintLine",
  "tip tipType tipScale p164 p216 p231"
 };
 D PhotoModel(D item){
  var sample=initial.Snapshot();
  sample["plaque"]=sample["light"]=sample["wind"]=sample["seat"]=false;
  sample["p210"]="#ad392c";sample["p211"]="#614134";
  sample["p226"]="#36615a";sample["p409"]="#376360";sample["paint"]=2;
  sample.Merge(item.Map("sample").Map("model"));
  return sample;
 }
 // Copy only the selected trade. The first volume describes a whole layout.
 D FromReference(D item,int chapter){
  var source=PhotoModel(item);
  var result=design.Snapshot();
  if(chapter==0){
   foreach(var f in fields){
    string key=f.S("id");
    if(f.S("kind")=="curve"||key=="text"||key=="yaw"||key=="p9"||key=="p39")continue;
    result[key]=source[key];
   }
  }else{
   foreach(string k in transferFields[chapter].Split(' '))result[k]=source[k];
   var custom=item.Map("sample").Map("model");
   if(chapter==4){
    result["roof"]=result["tile"]=result["ridgeOn"]=result["eave"]=result["p153"]=true;
    if(result.I("roofForm")!=2)foreach(string k in new[]{"tip","tipType","p216","p231"})result[k]=source[k];
   }
   if(chapter==5){
    foreach(string k in new[]{"heart","eyeBeads","p214","p370","p424","petals"})
     if(custom.ContainsKey(k))result[k]=source[k];
   }
   if(chapter==5||chapter==7){
    result["roof"]=true;
    if(result.I("roofForm")==2)result["roofForm"]=0;
   }
  }
  result["solo"]=false;
  return result;
 }
 bool UseReference(D item,int chapter){
  if(draft!=null){Toast("请先收笔或取消草稿");return false;}
  D next;
  try{
   next=FromReference(item,chapter);
   model.UpdateModel(next,index,resources.Map("materials"),fine,true,false);
  }catch(Exception ex){
   if(finding){RefreshBook();trialError=ex.Message;bookFailed=true;}
   else Report(ex.Message);
   return false;
  }
  if(finding)CloseBook(1);
  manualCamera=labels=wire=false;lift=0;phase=picked=alone=0;
  Commit(()=>design=next,true);
  OpenSection(areas[chapter]);ResetPad();ApplyDesign(true);Filter();
  SetView(chapter==4?1:chapter==5?4:chapter==6?6:chapter==7?10:0);
  Toast("已应用"+transferNames[chapter]+"，Ctrl + Z 可撤销。点「成亭」更新书案。");
  return true;
 }
 void ReferenceChoices(int chapter){
  var items=fieldGuide.List("volumes")[chapter] as L;
  var names=items.Cast<D>().Select(v=>fieldGuide.Map("photos").Map(v.S("id")).S("title").Split('·').Last().Trim()+" · "+v.S("title")).ToArray();
  if(chapter==4||chapter==7){
   string key=chapter==4?"roofForm":"tipType";
   names=items.Cast<D>().Select(v=>Caption(key,PhotoModel(v).I(key))).ToArray();
  }
  Select("取法实景 · "+transferNames[chapter],names,i=>UseReference((D)items[i],chapter));
 }
 bool ShowField(string key){
  int form=design.I("roofForm");
  switch(key){
   case "upperRadius":case "drumRatio":case "crossReach":return form==1;
   case "ventRatio":case "ventSides":return form==2;
   case "porchReach":case "porchWidth":case "porchHeight":case "borderRows":return form==3;
   case "tip":case "tipScale":case "tipType":case "p164":return form!=2;
   case "hip":case "ridge":case "tileType":case "valance":return form==0;
   case "cornerTies":return form!=2;
   case "flowerPanel":return design.I("style")==12;
   case "roundFlowers":return design.I("style")==9;
   default:return true;
  }
 }
}
}
