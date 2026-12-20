using UnityEngine;
using System;
using V=UnityEngine.Vector3;
using static UnityEngine.Mathf;
namespace QixiaDesk {
internal sealed partial class Forge {
 float Edge=>Form==3&&B("roof")?Max(A+F("extension"),PorchPost+1.58f):A+F("extension");
 float TreadWidth=>B("p10")?Min(F("stepWidth"),Max(.5f,Min(2*Edge*Tan(Half)-1.5f*F("p305"),Clear))):F("stepWidth");
 float RailOffset=>F("p305")*(B("p306")?.68f:.5f)+F("p307");
 float Verge=>B("p306")&&B("stairRail")?Max(F("p43"),RailOffset+F("p305")*.68f):F("p43");
 float Landing=>Max(0,Edge-F("p47"));
 float EdgeAt(int i)=>Edge+F("p34")*(I("tiers")-1-i);
 void Base(){
  Begin();
  int count=I("tiers"),style=I("deck");float h=F("course"),lip=F("p48");
  void Level(float y,float high,float edge,int mat)=>Disk(mat,Y*y,high,edge/Cos(Half),N);
  // Vertex phase places the midpoint of bay 1 on +X.
  batch.turns[0]=Half;Mark("台明",X*(Edge/Cos(Half))+Y*Deck*.54f);
  for(int i=0;i<count;i++){
   float y=h*i,r=EdgeAt(i);
   if(style==3){Level(y,h,r-.21f,220);continue;}
   if(style==2){Level(y,h,r,220);continue;}
   float inset=style==0?lip*1.6f:0;
   Level(y,h*.14f,r+lip*.4f,221);Level(y+.14f*h,.67f*h,r-inset,220);
   if(style==0){Level(y+h*.18f,h*.055f,r,221);Level(y+h*.72f,h*.07f,r,221);}
   Level(y+h*.81f,h*.08f,r,221);Level(y+h*.89f,h*.11f,r+lip,220);
  }
  Level(Deck-.003f,.024f,Max(.1f,Edge-F("p49")),222);
  Begin(true);
  if(style==3){
   for(int i=0;i<count;i++){
    float r=EdgeAt(i),end=r*Tan(Half),thick=Min(.24f,r*.24f);
    int n=Clamp(CeilToInt(2*end/F("p381")),2,250);
    float step=end*2/n,gap=Min(step*.12f,F("p382")),cap=h*F("p383");
    for(int band=0;band<2;band++){
     float height=band==0?h-cap:cap;
     float y=i*h+(band==0?0:h-cap)+height*.5f;
     float off=((i+band)%2)*.5f;
     for(int j=0;j<n+(off>0?1:0);j++){
      float a=Max(-end,-end+(j-off)*step)+gap*.5f,b=Min(end,-end+(j+1-off)*step)-gap*.5f;
      if(b<=a)continue;
      float outer=r+band*lip*.43f;
      V p=Pt(outer,y,a),q=Pt(outer,y,b),u=p*((r-thick)/outer),v=q*((r-thick)/outer);u.y=v.y=y;
      V d=Y*(Max(.001f,height-gap)*.5f);
      Mat(220);Face(p-d,p+d,q+d,q-d);Face(u+d,v+d,q+d,p+d);
      Face(u-d,u+d,p+d,p-d);Face(q-d,q+d,v+d,v-d);
      Face(v-d,v+d,u+d,u-d);Face(u-d,p-d,q-d,v-d);
     }
    }
   }
  }
  float rim=Min(F("p49"),Edge*.8f);
  Box(221,Pt(Edge-rim*.5f,Deck+.008f),rim,.022f,2*(Edge-rim)*Tan(Half));
  if(!B("stair"))return;
  Begin(true,Gate);int stairs=I("steps"),mode=I("stepType");
  float tread=F("stepDepth"),z=Deck/stairs,w=TreadWidth;
  Mark("踏步",Pt(Landing+tread*stairs*.54f,Deck*.52f));
  for(int j=0;j<stairs;j++){
   float start=Landing+j*tread,end=start+tread,y=Deck-j*z;
   if(j==0){
    float edge=Edge+(style==3?lip*.43f:style==2?0:lip);
    float overlap=Min(tread*.96f,Max(0,edge-start));
    start+=overlap;
   }
   float width=end-start;
   float nose=mode==1?0:Min(F("p46"),z*.36f),extra=mode==1?0:F("p45");
   Box(227,Pt((start+end)*.5f,(y-nose)*.5f),width,y-nose,w);
   if(nose>0)Box(228,Pt((start+end+extra)*.5f,y-nose*.5f),width+extra,nose,w+Min(.14f,extra));
   if(B("stairRail")&&B("p309")){
    float ledge=Max(0,RailOffset+F("p305")*.68f);
    if(mode==2)ledge=Max(ledge,Verge);
    if(ledge>.001f)for(int sign=-1;sign<=1;sign+=2){
     V centre=Pt((start+end)*.5f,y*.5f,sign*(w+ledge)*.5f);
     Box(228,centre,width,y,ledge);
    }
   }
  }
  if(mode==2)for(int j=-1;j<=1;j+=2){
   float t=Verge;var a=Pt(Landing,Deck+F("p44"),j*(w+t)*.5f);var b=a+X*tread*stairs-Y*(Deck-z);
   Beam(228,a,b,t,.27f);
  }
 }
 void Fret(int mat,V c,V along,V up){
  float t=Min(along.magnitude,up.magnitude)*.033f;
  for(int i=-1;i<=1;i+=2){
   V a=along*i,b=up*i;
   Tube(mat,new[]{c-a*.5f-b*.42f,c+a*.39f-b*.42f,c+a*.39f+b*.19f,c-a*.14f+b*.19f,c-a*.14f},t);
  }
 }
 void Railings(){
  if(!B("rail")&&!B("stairRail"))return;
  float edge=Max(.2f,Edge-F("p301")),height=F("railHigh"),pw=F("p305"),span=edge*Tan(Half);
  float start=Deck+F("p310"),len=TreadWidth*.5f+RailOffset;
  float stepDepth=F("stepDepth");int steps=I("steps");
  var p=Pt(edge,start,-span);var q=Pt(edge,start,span);
  float width=Min(span,Max(pw,len));
  void Section(V a,V b,int style,float h,bool slope,bool includeFirst,bool includeLast){
   float length=(b-a).magnitude;
   if(length<.015f)return;
   Mark(slope?"梯栏":"石栏",Mid(a,b)+Y*h*.8f);
   int n=Auto(I(slope?"p304":"bays"),length/F("p302"),64);
   if(!slope&&length<1.7f*pw)n=1;
   var axis=b-a;axis.y=0;axis.Normalize();var normal=V.Cross(Y,axis);
   for(int j=0;j<=n;j++){
    V point=V.Lerp(a,b,(float)j/n);
    if((j!=0||includeFirst)&&(j!=n||includeLast)){
     float baseShift=0;
     if(slope){
      int id=Clamp(FloorToInt((point.x-Landing)/stepDepth),0,steps-1);
      baseShift=Deck-id*Deck/steps+F("p310")-point.y;
     }
     PostStone(point+Y*baseShift,h-baseShift,j==0||j==n,axis,normal);
    }
    if(j==n)continue;
    V next=V.Lerp(a,b,(j+1f)/n);
    V d=next-point;
    float trim=B("p306")?Min(.45f,pw*.49f/Safe(Vector3.Project(d,axis).magnitude)):0;
    PanelStone(point+d*trim,next-d*trim,axis,normal,style,h,slope);
   }
  }
  float stairHeight=height*F("p300");
  if(B("rail")){
   Begin(true,i=>!Gate(i));Section(p,q,I("railType"),height,false,true,false);
   Begin(true,Gate);
   Section(p,Pt(edge,start,-width),I("railType"),height,false,true,true);
   Section(Pt(edge,start,width),q,I("railType"),height,false,true,false);
  }
  if(B("stairRail")&&B("stair")){
   Begin(true,Gate);
   for(int sign=-1;sign<=1;sign+=2){
    V a=Pt(edge,start,sign*width),b=Pt(Landing+(steps-1+F("p308"))*stepDepth,Deck/steps+F("p310"),sign*width);
    int st=I("stairStyle");
    if(B("rail")&&Abs(height-stairHeight)>.001f){
     V top=a+Y*(height*.86f),joint=a+Y*(stairHeight*.86f);
     Beam(368,top,joint,F("p323"),F("p323"));
    }
    Section(a,b,st==0?I("railType"):st-1,stairHeight,true,!B("rail"),true);
   }
  }
 }
 void PostStone(V foot,float h,bool main,V u,V n){
  float w=F("p305");h=Max(.3f,h);
  if(B("p319")){Spin(368,foot,w*.5f,h,8,1,0,1,.1f,.75f,.12f,.75f,.47f,1,.5f,.75f,.53f,.75f,.86f,1,.9f,1,1);return;}
  Block(368,foot+Y*h*.5f,n*w*.5f,Y*h*.5f,u*w*.5f);
  foreach(float y in new[]{.045f,.91f,.98f})Block(369,foot+Y*h*y,n*w*.64f,Y*h*.024f,u*w*.64f);
  if(B("p380"))for(int i=-1;i<=1;i+=2){
   V p=foot+n*w*.501f*i+Y*h*.49f;
   Block(369,p,n*.009f,Y*h*.34f,u*w*.32f);
   Block(368,p+n*.011f*i,n*.009f,Y*h*.316f,u*w*.25f);
  }
  if(!main&&!B("p318"))return;
  V c=foot+Y*h;float r=w*.67f*F("p313"),z=w*1.34f*F("p314");
  switch(I("cap")){
   case 0:case 1:case 7:
    Spin(370,c,r,z,K,.8f,0,.93f,.13f,.67f,.26f,.87f,.47f,.8f,.68f,.12f,1);
    if(I("cap")==0)Disk(369,c+Y*z*.18f,z*.12f,r,12);
    if(I("cap")==7&&!quick){
     int count=I("p315");
     for(int i=0;i<count;i++){V v=Dir(i*Tau/count);Leaf(370,c+v*r*.74f+Y*z*.49f,Y*z*.41f-v*r*.12f,Side(v)*r*2.9f/count,v*r*.29f,5);}
    }break;
   case 2:Frustum(370,c,z,1.12f*r,.04f,4,PI*.25f);break;
   case 3:Spin(370,c,r,z,12,.75f,0,1,.28f,1,.62f,.6f,.8f,.77f,1);break;
   case 4:Profile(370,c,r,z,Round,Paths("p316")[0]);break;
   case 5:Spin(370,c,r,z,Round,.45f,0,1,.23f,.85f,.4f,.31f,.53f,.7f,.7f,.52f,.88f,.12f,1);break;
   case 6:Box(370,c+Y*z*.2f,r*2,z*.4f,r*2);break;
  }
 }
 void PanelStone(V a,V b,V u,V normal,int style,float h,bool slope){
  V c=Mid(a,b),w=(b-a)*.5f;float len=w.magnitude;
  float hand=F("p323"),lower=F("p324"),depth=F("p325"),railH=h*.86f;
  if(I("p322")==1){
   Block(368,c+Y*railH,w,Y*hand*.41f,normal*hand*.65f);
   Block(369,c+Y*(railH-hand*.43f),w,Y*hand*.11f,normal*hand*.52f);
  }else Stem(368,a+Y*railH,b+Y*railH,hand*.5f,I("p322")==0?12:8);
  if(!slope||B("p309"))Block(369,c+Y*(h*.1f),w,Y*lower*.5f,normal*depth*.72f);
  if(style==7)return;
  float bottom=B("p384")?.17f:.08f,top=style==8?.64f:.81f;
  V mid=c+Y*h*(bottom+top)*.5f,v=Y*h*(top-bottom)*.5f;
  float r=F("p332")*.5f;
  if(style==1||style==8){
   int n=Auto(I("p326"),2*len/F("p328"),48);
   for(int j=0;j<n;j++){
    V foot=a+(b-a)*((j+.5f)/n)+Y*h*(style==8?top:.1f);
    float z=h*(style==8?.22f:.76f),t=F("p327")*.5f;
    switch(I("p329")){
     case 0:Spin(368,foot,t,z,quick?5:8,1,0,.65f,.18f,.44f,.26f,1,.46f,.49f,.68f,.71f,.86f,1,1);break;
     case 1:Disk(368,foot,z,t,8);break;
     case 2:Profile(368,foot,t,z,K,Paths("p330")[0]);break;
     case 3:Spin(368,foot,t,z,8,1,0,1,.1f,.75f,.12f,.75f,.47f,1,.5f,.75f,.53f,.75f,.86f,1,.9f,1,1);break;
    }
   }if(style==1)return;
  }
  if(style==2||style==3){
   Ring(369,mid,w,v,r,4);
   if(style==3)for(int i=-1;i<=1;i+=2)Ring(368,mid+w*.38f*i,w*.58f,v*.82f,r);
   return;
  }
  if(style==4){Trace(368,Paths("p333"),mid,w,v,r);return;}
  if(style==5){Fret(368,mid,w*2,v*2);return;}
  Block(368,mid,w,v,normal*depth*.5f);
  if(B("p384")&&!slope)for(int foot=-1;foot<=1;foot+=2)
   Block(368,c+w*(foot*.63f)+Y*h*.084f,w*.125f,Y*h*.086f,normal*depth*.74f);
  for(int i=-1;i<=1;i+=2){
   Block(369,mid+v*i,w,Y*.066f,normal*depth*.75f);
   if(style==6||i==-1&&(quick||!B("p338")))continue;
   V outDir=normal*i;V origin=mid+outDir*depth*.505f;
   float relief=F("p339"),s=F("p337");
   V a0=w*.75f*s,b0=v*.72f*s;
   for(int j=-1;j<=1;j+=2){
    Block(369,origin+w*.92f*j,w*.012f,v*.87f,outDir*.018f);
    Block(369,origin+v*.87f*j,w*.93f,v*.018f,outDir*.018f);
   }
   switch(I("relief")){
    case 0:Flower(370,origin,a0*i,b0,relief,6);break;
    case 1:Ring(370,origin,a0,b0,r,4);Ring(369,origin,a0*.55f,b0*.55f,r,4);break;
    case 2:for(int j=1;j<=3;j++)Ring(370,origin,a0*j/3,b0*j/3,r,12);break;
    case 3:Flower(370,origin,a0*i,b0,relief,5);break;
    case 5:
     int count=I("p375");
     for(int j=0;j<count;j++){
      float angle=Rad(F("p376"))*(2f*j/(count-1)-1);
      V axis=b0*Cos(angle)*.83f+a0*Sin(angle)*.56f;
      Leaf(370,origin-b0*.7f+axis,axis,a0*.125f,outDir*relief,5);
     }
     Ring(369,origin-b0*.66f,a0*.48f,b0*.16f,r*.56f,10,4);
     if(!quick&&B("p377"))for(int j=-1;j<=1;j+=2)
      Trace(370,Paths("p378"),origin+a0*.855f*j,a0*.275f*j,b0*.58f,r*.62f*F("p379"));
     break;
   }
  }
 }
 void Stand(){
  if(!B("p39"))return;
  Begin();float radius=Max(Edge/Cos(Half),B("stair")?Landing+I("steps")*F("stepDepth"):0)+.85f;
  Spin(900,O-Y*1.13f,radius,1.1f,96,.97f,0,1,.32f,1,.86f,.985f,1);
  Disk(215,O-Y*.64f,.065f,radius+.025f,96);Disk(223,O-Y*.083f,.034f,radius*.994f,96);Disk(900,O-Y*.039f,.039f,radius*.968f,96);
 }
}
}
