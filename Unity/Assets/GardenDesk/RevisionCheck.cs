using System;
using System.Collections;
using UnityEngine;
using V=UnityEngine.Vector3;
using L=System.Collections.Generic.List<object>;
namespace QixiaDesk {
public sealed partial class GardenDesk {
 // Opt-in hit tests for a normal, rendered window. Use throwaway data before
 // the desk accepts input. No OS input is sent, no user design is committed.
 int probeStep;
 bool probing;
 void ProbeControls(){
  if(Event.current.type!=EventType.Layout||probeStep==0)return;
  var original=Event.current;
  D saved=design,sample=trial;string note=help;int step=probeStep;
  try{
   probing=true;design=initial.Snapshot();trial=initial.Snapshot();
   design["bracket"]=true;design["bracketType"]=5;
   int pair=step<=8?(step-1)/2:(step-9)/2+1;bool down=step%2==1,scrolling=step>8;
   // Inject in the active clip's local space. Opening a scroll view restores
   // the device mouse from the window and would discard an outer test event.
   if(scrolling)GUI.BeginScrollView(new Rect(-120,-120,1840,1140),new Vector2(0,80),new Rect(0,0,1840,1400));
   var previous=Event.current;
   try{
    Event.current=new Event{type=down?EventType.MouseDown:EventType.MouseUp,button=0,clickCount=1};
    Event.current.mousePosition=pair==0?new Vector2(1257,495):new Vector2(pair==1?271:pair==2?238:341,145);
    if(pair==0)StyleField(1171,481,235,"bracketType","斗拱铺作");
    else Control(index[pair==3?"bracketType":"bracket"],130);
    Debug.Log("UI_HIT "+step+" event="+Event.current.type+" active="+GUIUtility.hotControl+" point="+Event.current.mousePosition+" info="+help);
   }finally{
    Event.current=previous;
    if(scrolling)GUI.EndScrollView();
   }
   if(!down){
    bool correct=pair==0?popup=="list"&&options.Length==6:pair==3?design.I("bracketType")==Reference.I("bracketType"):!design.B("bracket")&&help==note;
    Debug.Log("UI_PROBE "+new[]{"inline selector","switch centre","switch edge","reset arrow"}[pair]+" "+(correct?"OK":"FAIL"));
    DismissList();
   }
   probeStep=step==14?0:step+1;
  }finally{Event.current=original;design=saved;trial=sample;help=note;probing=false;}
 }
 IEnumerator RevisionTests(){
  void Check(bool ok,string why){if(!ok)throw new Exception("Revision: "+why);}
  var before=Archive();int oldPast=past.Count;
  LoadVolume(3);compare=true;split=1;BookCamera();
  var pass=cam.GetComponent<FinishPass>();
  Check(pass.HasPlate&&pass.proof.y>pass.proof.x&&pass.proof.w>0,"line rendering");
  StyleList("bracketType","斗拱铺作");
  Check(popup=="list"&&options.Length==6,"six directly selectable styles");
  PickChoice(2);Check(popup==""&&trial.I("bracketType")==2,"direct selection");
  for(int i=0;i<6;i++){
   StudyPick("bracketType",i);GatherPins(1098);
   Check(model.IsDrawn(3)&&!bookFailed&&pins.Count>=4&&StudyLabel()==StyleName("bracketType"),"bracket pins "+i+" "+pins.Count);
   bookWide=true;RefreshBook();Check(trial.I("bracketType")==i,"changed style on switch");
   bookWide=false;RefreshBook();yield return null;
  }
  LoadVolume(5);compare=true;split=1;
  void CheckStyle(string id,int i){
   StudyPick(id,i);GatherPins(1098);
   Check(!bookFailed&&pins.Count>0&&Entry.Count>=7&&trial.I(id)==i&&PlateKey().Length>3,"plate "+id+" "+i+" "+trialError);
   Check(UiStyle(17,dark,TextAnchor.MiddleLeft,false,true).CalcHeight(new GUIContent((string)Entry[3]),356)<=110,"story "+id+i);
  }
  ChooseCeiling(CeilingPage.Open);GatherPins(1098);
  Check(!model.IsDrawn(12)&&!model.IsDrawn(15)&&model.IsDrawn(8)&&model.IsDrawn(9)&&pins.Count>=2,"exposed underside");
  yield return null;
  ChooseCeiling(CeilingPage.Timber);
  for(int i=0;i<5;i++){CheckStyle("style",i);Check(!model.IsDrawn(15),"timber");yield return null;}
  ChooseCeiling(CeilingPage.Panel);
  for(int i=12;i<14;i++){
   CheckStyle("style",i);int t=model.triangles;SetPageValue("back",false);Check(model.triangles<t,"ceiling panels");
   SetPageValue("back",true);yield return null;
  }
  ChooseCeiling(CeilingPage.Well);
  for(int i=7;i<12;i++){CheckStyle("style",i);yield return null;}
  StudyPick("style",8);
  foreach(int deg in new[]{-85,-60,-40,-19,-1,0,1,19,40,60,85}){
   SetPageValue("twist",deg);
   Check(!bookFailed&&model.IsDrawn(12)&&model.IsDrawn(15)&&trial.I("twist")==deg,"twist "+deg);
   yield return null;
  }
  foreach(int n in new[]{3,6,8,16}){
   trial["rings"]=12;trial["coreRatio"]=.88f;trial["sides"]=n;
   foreach(float t in new[]{-85f,-40f,40f,85f}){
    SetPageValue("twist",t);
    Check(!bookFailed&&model.IsDrawn(12),"dense twist "+n+" "+t+" "+trialError);
   }
   yield return null;
  }
  Debug.Log("DENSE_SWEEP_OK 16 complete 12-tier assemblies");
  LoadVolume(5);compare=true;split=1;
  ChooseCeiling(CeilingPage.Heart);
  for(int i=0;i<6;i++){CheckStyle("heart",i);Check(model.IsDrawn(15)&&!model.IsDrawn(12),"isolate heart");yield return null;}
  trial["p407"]=true;CentreBook();
  for(int i=0;i<4;i++){CheckStyle("capType",i);yield return null;}
  LoadVolume(7);compare=true;split=1;
  for(int i=0;i<6;i++){
   CheckStyle("tipType",i);Check(model.IsDrawn(10)&&pins.Count>=2,"tip "+i);
   if(i==2){int t=model.triangles;SetPageValue("p167",15);Check(model.triangles>t,"finial rings");}
   yield return null;
  }
  SetPhotoMode(true);Check(pass.proof==Vector4.zero&&Archive()==before&&past.Count==oldPast,"wipe restored");
  Debug.Log("PLATES_OK brackets=6 ceiling=12 + exposed heart=6 caps=4 finials=6 indexed labels and material wipe");
  CloseBook(1);
  Set("bracketType",Reference["bracketType"]);ApplyDesign(true);
  Check(design.I("bracketType")==Reference.I("bracketType"),"reset");History(false);ApplyDesign(true);Check(Archive()==before,"undo reset");
  foreach(string key in new[]{"roof","ceiling","seat","bracket","wind","tip","paintOn","tile","rail","stair","back","p153","stud","plaque"}){
   var prior=Archive();int t=model.triangles;
   TogglePart(key);ApplyDesign(true);
   Check(problem==""&&t!=model.triangles,"no change "+key);
   if(key=="roof")Check(!model.IsDrawn(7)&&!model.IsDrawn(8)&&!model.IsDrawn(10),"roof switch");
   if(key=="ceiling")Check(!model.IsDrawn(12)&&!model.IsDrawn(15),"linked ceiling");
   History(false);ApplyDesign(true);Check(prior==Archive()&&model.triangles==t,"undo switch "+key);
  }
  TogglePart("solo");ApplyDesign(true);Check(!model.IsDrawn(1)&&model.IsDrawn(7),"solo switch");
  TogglePart("frame");ApplyDesign(true);Check(!model.IsDrawn(3)&&!model.IsDrawn(4),"frame switch");
  TogglePart("roof");ApplyDesign(true);Check(!design.B("solo")&&!model.IsDrawn(7)&&model.IsDrawn(1),"solo exit");
  for(int j=0;j<3;j++)History(false);
  ApplyDesign(true);Check(Archive()==before,"restore tests");
  past.RemoveRange(oldPast,past.Count-oldPast);future.Clear();
  Debug.Log("SWITCHES_OK 17 toggles with geometry checks, reset, undo");
  OpenBook(0);SetPhotoMode(false);
 }
 // Check the signed area of both triangles in every swept cell. Each inner
 // contour must lie on the inside of the previous turn with either handedness.
 void TestSpiral(){
  long cells=0;int plans=0;
  foreach(int n in new[]{3,4,6,8,16,48})foreach(float core in new[]{.1f,.418f,.88f})
  foreach(int levels in new[]{2,4,12})foreach(float turn in new[]{-85f,-37f,-19f,-.1f,0,.1f,19,37,85}){
   var p=new Forge.SpiralPlan(n,levels,7,turn*Mathf.Deg2Rad,.13f,10,core*10,.164f,.349f);
   plans++;
   float step=p.turn/p.segments;var rot=Quaternion.Euler(0,-step*Mathf.Rad2Deg,0);
   int count=p.rays.Count;
   for(int i=0;i<count;i++){
    V a=p.Ray(i),b=p.Ray((i+1)%count);
    // The outermost step is the one with the least relative clearance.
    V c=rot*a*(1-p.pitch/p.outer/p.segments),d=rot*b*(1-p.pitch/p.outer/p.segments);
    if(V.Cross(b-a,d-a).y>=0||V.Cross(c-d,a-d).y>=0)throw new Exception("Spiral fold "+n+" "+levels+" "+core+" "+turn+" "+i);
    cells++;
   }
  }
  Debug.Log("SPIRAL_OK "+plans+" layouts, "+cells+" angular cells, no folded faces");
 }
}

}
