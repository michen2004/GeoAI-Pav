using UnityEngine;
using System;
using System.Linq;
using System.Collections.Generic;
using V=UnityEngine.Vector3;
using P=UnityEngine.Vector2;
using L=System.Collections.Generic.List<object>;
using static UnityEngine.Mathf;
namespace QixiaDesk {
internal sealed partial class Forge {
 void Columns(){
  Begin(true,null,Half);float h=Max(.6f,F("height")-Stack);
  V c=X*R;Mark("檐柱",c+Y*h*.52f);float r=Post;float hf=B("p52")?Min(h*.32f,1.5f*F("p70")):0;
  float w=r*1.68f*F("p69");
  if(hf>0)switch(I("foot")){
   case 0:
    Disk(221,c,hf*.18f,w,8);Spin(230,c+Y*(hf*.18f),w,hf*.82f,Round,.93f,0,.94f,.12f,.79f,.23f,.73f,.5f,.85f,.62f,.74f,.78f,.64f,1);
    Disk(221,c+Y*hf*.87f,hf*.08f,w*.76f,Round);break;
   case 1:Frustum(230,c,hf,w,w*.8f,8);break;
   case 2:Box(230,c+Y*hf*.5f,2*w,hf,2*w);break;
   case 3:Profile(230,c,w,hf,Round,Paths("p67")[0]);break;
  }
  float top=Post*F("p63");int mode=I("shaft");V start=c+Y*hf;
  if(mode==4)Profile(210,start,r,h-hf,Round,Paths("p65")[0]);
  else Frustum(210,start,h-hf,r,top,mode==0?Round*2:mode==1?8:mode==2?4:I("p62"),mode==2?PI*.25f:0);
  if(B("rim")){
   foreach(float y in new[]{hf,h-.72f*r}){
    float width=(y==hf?r:top);
    Disk(213,c+Y*y,.18f*r,width*1.09f,Round);
    Disk(215,c+Y*(y+.175f*r),.046f*r,width*1.12f,Round);
   }
   Disk(214,c+Y*(h-.5f*r),.34f*r,top*1.08f,Round);
   Disk(215,c+Y*(h-.16f*r),.07f*r,top*1.1f,Round);
  }
 }
 void Seating(){
  if(!B("seat"))return;
  Begin(true,i=>!Gate(i));float w=Clear,h=F("seatHigh"),b=F("rest"),deep=F("seatWidth"),slab=F("p87");
  var c=X*A;float thickness=F("p84");
  V baseLine=c+Y*h+X*(deep*.135f),lean=Y*b+X*(b*Tan(Rad(F("p83"))));
  Adjust(c,104,()=>{
   Mark("座栏",baseLine+lean*.51f);
   Box(212,c+Y*(h-slab*.5f),deep,slab,w);
   Box(214,c+Y*(h-slab*1.26f),deep*.86f,slab*.55f,w*.98f);
   int legs=I("p86");
   for(int i=0;i<legs;i++)Box(212,c+Y*(h-slab)*.5f+Z*((i+.5f)/legs-.5f)*w,deep*.75f,h-slab,.35f);
   Box(212,baseLine+lean,.58f,.37f,w);Box(215,baseLine+lean-Y*.18f,.55f,.042f,w);
   Box(214,baseLine+lean-Y*.29f,.36f,.2f,w);Box(212,baseLine+Y*.17f,.38f,.34f,w);
   int count=Auto(I("panelCount"),w/F("p58"),100);
   float cell=w/count;int style=I("seatType");
   for(int i=0;i<count;i++){
    var p=baseLine+Z*((i+.5f)*cell-w*.5f);V mid=p+lean*.5f;
    if(B("p85")&&i>0)Beam(212,p-Z*cell*.5f,p+lean-Z*cell*.5f,thickness*2.4f,thickness*2.4f);
    Adjust(mid,100,()=>{
     V u=Z*(cell*.48f),v=lean*.41f;
     switch(style){
      case 0:Ring(225,mid,u,v,thickness,4);break;
      case 1:
       for(int a=-1;a<=1;a+=2)Tube(225,new[]{mid+u*a-v,mid+u*a-v*.4f,mid+u*.42f*a-v*.4f,mid+u*.42f*a+v},thickness);
       Stem(225,mid-u,mid+u,thickness);break;
      case 2:Stem(225,mid-v,mid+v,thickness);break;
      case 3:
       for(int a=0;a<4;a++){float angle=a*PI*.5f;Ring(225,mid+(u*Cos(angle)+v*Sin(angle))*.49f,u*.48f,v*.48f,thickness,12);}break;
      case 4:
       var line=Handles(92,I("p96"));
       for(int a=0;a<=(B("p90")?1:0);a++)for(int j=0;j<=(B("p91")?1:0);j++){
        var row=new V[line.Length];for(int k=0;k<line.Length;k++)row[k]=mid+u*(line[k].x*2*(1-a*2))+v*(line[k].y*2*(1-j*2));
        Tube(225,row,thickness);
       }break;
      case 5:Trace(225,Paths("p88",I("p96")),mid,u,v,thickness);break;
      case 6:Fret(225,mid,2*u,2*v);break;
     }
    });
   }
  });
 }
 void Lintels(){
  Begin(true);
  float thick=F("p72")*.74f,w=Span,h=F("p51");
  V c=X*A-Y*(h*.59f);
  Adjust(c,77,()=>{
   Mark("额枋",c);
   Box(213,c,thick,h,w);
   if(B("beams")){
    Box(211,c-Y*h*.63f,thick*.78f,h*.25f,w);
    for(int j=-1;j<=1;j+=2){
     var p=c+Z*j*(w*.5f-Post)-Y*h*.7f;
     Mark("雀替",p-Y*h*.38f);
     Beam(211,p-Y*h*.78f,p-Z*j*Min(1.85f,w*.22f),.43f,.38f);
     if(B("p389")){
      var row=new V[12];for(int i=0;i<12;i++)row[i]=p-Y*(h*.79f*(1-Sin(i*PI/22))) -Z*(j*Min(2,w*.24f)*(1-Cos(i*PI/22)));
      Tube(214,row,.11f);Tube(215,row.Select(v=>v+X*.109f).ToArray(),.028f);
     }
    }
   }
   if(B("paintOn")){Mark("枋心",c+X*thick*.6f+Z*Clear*.15f);Band(c,Clear,h,thick);}
  });
  float upper=Min(F("p390"),Max(.2f,Stack*.39f));
  Box(211,X*A+Y*(Stack-upper*.22f),thick*1.32f,upper,w);
  if(B("paintOn")){
   for(int j=-1;j<=1;j+=2){
    V p=X*(A+j*thick*.67f)+Y*(Stack-upper*.23f);
    Box(409,p,.06f,upper*.73f,w*.85f);
    for(int i=-1;i<=1;i+=2)Box(411,p+Y*upper*i*.39f,.12f,.048f,w);
    for(int i=-1;i<=1;i++)Ring(411,p+Z*(i*w*.27f)+X*j*.04f,Z*upper*.43f,Y*upper*.28f,.043f,4);
   }
  }
 }
 void Band(V centre,float w,float h,float thickness){
  int type=I("paint"),n=type>=4?I("repeat"):1;
  for(int face=-1;face<=1;face+=2){
   var basePt=centre+X*(face*(thickness*.5f+.032f));
   Box(409,basePt,.064f,h*.91f,w);
   if(B("board"))for(int i=-1;i<=1;i+=2){
    Box(411,basePt+Y*h*.455f*i,.12f,.055f,w);
    Box(411,basePt+Z*w*.495f*i,.12f,h*.95f,.063f);
   }
   float a=w*F("p444")/n,b=h*F("p445");
   for(int i=0;i<n;i++){
    V c=basePt+X*face*(.05f+F("p447"))+Y*F("p448")+Z*((i+.5f-n*.5f)*a);
    float t=Rad(F("p449"));V u=(Z*Cos(t)+Y*Sin(t))*a*.5f,v=(Y*Cos(t)-Z*Sin(t))*b*.5f;
    float r=F("paintLine")*.5f*F("p391");
    if(B("_band")){
     var edge=new[]{c-u*.47f,c-u*.37f+v*.84f,c+u*.37f+v*.84f,c+u*.47f,c+u*.37f-v*.84f,c-u*.37f-v*.84f};
     Tube(411,edge,r,6,true);
     for(int j=-1;j<=1;j+=2){
      for(int k=0;k<3;k++)Ring(411,c+u*(.53f+k*.106f)*j,u*.073f,v*.85f,r,4);
      Ring(411,c+u*.887f*j,u*.096f,v*.8f,r,20);
     }
     Flower(411,c,u*(-face*.32f),v*.65f,.08f,8);
    }else if(type==0||type==2)for(int j=-1;j<=1;j++)Ring(411,c+u*.57f*j,u*(type==0?.25f:.12f),v*.86f,r*1.5f,4);
    if(type==3||type==4){
     Block(410,c-X*face*.012f,X*.014f,v,u);
     for(int j=-1;j<=1;j++)Flower(411,c+u*.62f*j,u*.26f,v*.91f,.072f,type==3?7:4);
    }
    if(type==5)Trace(452,Paths("p435",I("p439")),c,u,v,r,B("mirror"),B("pair"),B("ratio"));
    if(type==6)for(int j=-1;j<=1;j++){
     V axis=c+u*(j*.66f);float z=F("p446");
     Flower(452,axis,u*(-face*.298f),v*.96f,z,6);
     Ring(411,axis,u*.298f,v*.96f,r,24);
    }
   }
  }
 }
 void Brackets(){
  if(!B("bracket"))return;
  if(B("_studyBracket")){
   Begin();Disk(210,X*R-Y*1.24f,1.24f,Post,Round);Disk(215,X*R-Y*.11f,.11f,Post*1.08f,Round);
   Bracket(X*R,1,1);return;
  }
  Begin(true,null,Half);Bracket(X*R,1,1);
  if(I("bracketType")==5){
   int n=I("infill");
   Begin(true);
   for(int j=0;j<n;j++)Bracket(X*A+Z*Span*((j+1f)/(n+1)-.5f),F("p388")*Min(.85f,Span/(n+1)/4.2f),F("p387"));
  }
 }
 void Bracket(V basePt,float wide,float outScale){
  Adjust(basePt,123,()=>{
   int style=I("bracketType");
   int levels=style==1?1:style==5?4:2;
   float dz=Stack/(levels+.66f),arm=Min(dz*.57f,F("arm")),limit=B("p10")?Span*.42f:1000;
   float reach=F("jump")*F("overhang")*.72f*outScale,foot=Min(F("p114")*wide,limit*1.4f);
   reach=Min(reach,limit);
   void Dou(V p,float width,float height){
    Box(213,p+Y*height*.12f,width*.62f,height*.24f,width*.62f);
    Frustum(211,p+Y*height*.24f,height*.68f,width*.46f,width*.7f,4,PI*.25f);
    Box(215,p+Y*height*.92f,width,height*.07f,width);
    Box(214,p+Y*height*.98f,width*.88f,height*.08f,width*.88f);
   }
   float gap=B("_studyBracket")?F("_separate")*Min(1f,dz):0;
   if(outScale==1)Mark("栌斗",basePt+Y*(gap*.6f+dz*.31f));else Mark("补间铺作",basePt+Y*Stack*.5f);
   Dou(basePt+Y*gap*.6f,foot,dz*.63f);
   for(int i=0;i<levels;i++){
    float f=(float)(i+1)/levels,ext=Min(limit,(.95f+1.65f*f)*F("spread")*wide);
    V p=basePt+Y*(dz*(.63f+i)+arm*.5f+gap*(1.6f+i*1.6f));
    float depth=F("p116")*arm;
    void Arm(V dir,float a,float b){
     float w=arm*.89f;
     Beam(226,p-dir*a,p+dir*b,w,arm*.74f);
     Beam(226,p-dir*a*.7f-Y*depth*.45f,p+dir*b*.7f-Y*depth*.45f,w*.94f,arm*.53f);
     Beam(215,p-dir*a+Y*arm*.33f,p+dir*b+Y*arm*.33f,w*1.02f,.048f);
     foreach(float s in new[]{-a,b}){
      var end=p+dir*s;
      Beam(226,end-dir*s*.32f-Y*depth*.48f,end-Y*arm*.11f,w,arm*.41f);
      Dou(end+Y*(arm*.37f+gap*.6f),Min(F("p117")*wide,ext*.72f),dz-arm*.87f);
     }
    }
    if(outScale==1&&i==0)Mark("横拱",p+Z*ext*.62f);
    if(outScale==1&&i==levels-1)Mark("散斗",p+Z*ext+Y*(arm*.37f+gap*.6f+.5f*(dz-arm*.87f)));
    Arm(Z,ext,ext);
    if(B("p113")){
     float inner=style==3?F("inner"):.34f;
     if(outScale==1&&i==levels-1){
      if(style==2||style==5)Mark("斜拱",p+Dir(-Rad(F("fork")))*(reach*f*.64f));
      else if(style==4)Mark("横联",p+X*reach*f);
      else if(style==3)Mark("里跳",p-X*reach*inner*.75f);
      else Mark("出跳",p+X*reach*f*.77f);
     }
     Arm(X,reach*inner*f,reach*f);
     if(style==2||style==5)for(int j=-1;j<=1;j+=2){
      V dir=Dir(Rad(F("fork"))*j);
      Arm(dir,reach*.15f,reach*f*.82f);
     }
     if(style==4||style==5)Beam(214,p+X*reach*f-Z*F("p121")*.5f,p+X*reach*f+Z*F("p121")*.5f,arm*.72f,arm*.69f);
    }
   }
   V cap=basePt+Y*(Stack-.12f+gap*(1.6f+levels*1.6f));
   if(outScale==1)Mark("承檐枋",cap);
   Box(211,cap,arm*1.42f,.28f,Min(2*limit,F("p118")*wide));
   if(B("p113"))Beam(213,cap-X*.2f,cap+X*reach,arm,.29f);
  });
 }
}
}
