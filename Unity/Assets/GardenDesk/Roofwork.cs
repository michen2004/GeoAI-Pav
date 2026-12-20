using UnityEngine;
using System;
using V=UnityEngine.Vector3;
using P=UnityEngine.Vector2;
using static UnityEngine.Mathf;
namespace QixiaDesk {
internal sealed partial class Forge {
 sealed class Slope {
  public float run,half,peak,lip,kick,edge;
  readonly float[] y;
  readonly float[] drift;
  internal Slope(Forge f){
   run=f.Eave;half=run*Tan(f.Half);peak=f.Rise;lip=f.F("p11");kick=f.F("kick");
   edge=Sqrt(run*run+half*half);
   int n=f.I("p134");y=new float[n+1];drift=new float[n+1];
   int type=f.I("hip");
   P a=new P(0,peak),b=new P(edge,lip);
   P p=new P(edge*f.F("p133"),peak-f.F("p131")),q=new P(edge*(1-f.F("p132")),lip-f.F("p130"));
   float z1=0,z2=0;
   if(type==2){
    V v=f.Vec("p144"),u=f.Vec("p143");p=a+new P(v.x,v.y);q=b+new P(u.x,u.y);z1=v.z;z2=u.z;
   }
   P[] hand=type==3?f.Paths("p145",n)[0]:null;
   float prior=0;
   for(int i=0;i<=n;i++){
    float t=(float)i/n;
    P s=Cubic(a,p,q,b,t);
    if(type==3){
     float sample=t*(hand.Length-1);
     int k0=Min(hand.Length-2,FloorToInt(sample));
     s=P.Lerp(hand[k0],hand[k0+1],sample-k0);
     P start=hand[0],end=hand[hand.Length-1];
     float dx=end.x-start.x,dy=end.y-start.y;
     s=new P(edge*(Abs(dx)<.00001f?t:(s.x-start.x)/dx),
        Abs(dy)<.00001f?Lerp(peak,lip,t)+s.y-start.y:LerpUnclamped(peak,lip,(s.y-start.y)/dy));
    }
    if(type==1)s=P.Lerp(a,b,t);
    float pos=i==n?1:i==0?0:Clamp(s.x/edge,prior+.0001f,1-(n-i)*.0001f);
    int begin=i==0?0:FloorToInt(prior*n)+1;
    for(int k=begin;k<=Min(n,FloorToInt(pos*n));k++){
     float delta=((float)k/n-prior)/Max(.00001f,pos-prior);
     y[k]=i==0?peak:Lerp(oldY,s.y,delta);
     drift[k]=3*t*(1-t)*(z1*(1-t)+z2*t);
    }
    oldY=s.y;prior=pos;
   }
  }
  float oldY;
  public V At(float t,float u,float above=0){
   float j=Clamp01(t)*(y.Length-1);int i=Min(y.Length-2,(int)j);
   float h=Lerp(y[i],y[i+1],j-i)+kick*u*u*t*t*t;
   float shift=Lerp(drift[i],drift[i+1],j-i);
   return Pt(run*t,h+above,half*t*u+shift*(1-u*u));
  }
 }
 Slope roofLine;
 Slope Roof=>roofLine??(roofLine=new Slope(this));
 // A closed strip with distinct top, underside, thick front lip and side returns.
 void Strip(int mat,int along,int across,Func<int,int,V> point,float depth,float lip=0){
  Mat(mat);int start=batch.vertices.Count,step=(across+1)*2;
  for(int i=0;i<=along;i++)for(int j=0;j<=across;j++){
   V p=point(i,j);int k=Push(p);Push(p-Y*(depth+(i==along?lip:0)));
   if(i>0&&j>0){
    int a=k-step-2;Q(a,a+2,k,k-2);Q(a+1,k-1,k+1,a+3);
   }
   if(j>0){
    if(i==0)Q(k-2,k-1,k+1,k);
    if(i==along)Q(k,k+1,k-1,k-2);
   }
   if(i>0){
    if(j==0)Q(k,k+1,k-step+1,k-step);
    if(j==across)Q(k-step,k-step+1,k+1,k);
   }
  }
 }
 void Tiles(){
  var roof=Roof;Begin(true);
  float half=roof.half;
  int rows=I("tileRows"),cols=Max(2,Auto(I("tileCols"),2*half/F("p184"),180));
  int cross=I("p196");if(!fine)cross=Min(cross,quick?3:7);
  float lift=F("p187"),amp=F("p188"),lap=F("p189"),thick=F("p190"),rim=F("p191");
  float radius=Clamp(F("p201")/roof.run,.015f,.82f),start=Max(.004f,radius*.72f);
  float w=2f/cols,margin=F("p186")/half,halfCover=w*F("p192");
  if(B("p182")){
   int res=I("p134"),steps=fine?res:Min(quick?12:32,res);
   Strip(213,steps,Min(cols,40),(i,j)=>roof.At(Lerp(start*.72f,1,(float)i/steps),2f*j/Min(cols,40)-1,-.11f),.19f);
  }
  if(B("tile")){
   bool pan=B("p198"),cap=B("p199");float bowl=F("p197");int shape=I("tileType");
   int subdivisions=fine?Max(2,CeilToInt((float)I("p134")/rows)):1;
   if((long)N*rows*cols*(cross+6)*(subdivisions+1)>810000)throw new InvalidOperationException("瓦片总量过高，请减小瓦行、瓦列或曲线采样。");
   if(quick)rows=Min(rows,5);
   int panSteps=quick?2:4;
   P[] path=shape==3?Paths("p195",cross)[0]:null;
   if(path!=null)cross=path.Length-1;
   var arc=new P[cross+1];P min=P.zero,max=P.one;
   if(path!=null)Limits(new[]{path},out min,out max);
   for(int k=0;k<=cross;k++){
    float x=k*2f/cross-1;
    float a=Sqrt(Max(0,1-x*x));
    if(shape==1)a=1-Abs(x);
    if(shape==2)a*=.56f;
    arc[k]=path==null?new P(x,a):new P((path[k].x-min.x)*2/Safe(max.x-min.x)-1,(path[k].y-min.y)/Safe(max.y-min.y));
   }
   for(int i=0;i<rows;i++){
    float t0=Lerp(start,1f,(float)i/rows),t1=Lerp(start,1f,(i+1f)/rows);
    t1=Min(1,t1+(t1-t0)*lap);
    for(int j=0;j<cols;j++){
     float u=-1+w*j;
     if(pan)Strip(218,subdivisions,panSteps,(s,k)=>{
      float a=(float)s/subdivisions,t=Lerp(t0,t1,a);
      float off=Lerp(j==0?u-margin:u,j==cols-1?u+w+margin:u+w,(float)k/panSteps);
      return roof.At(t,off,lift+thick+a*(thick+rim)-amp*.28f*bowl*Sin(k*PI/panSteps));
     },thick,rim);
     if(cap&&j>0)Strip(217,subdivisions,cross,(s,k)=>{
      float a=(float)s/subdivisions,t=Lerp(t0,t1,a);
      return roof.At(t,u+arc[k].x*halfCover,lift+thick*1.3f+a*(thick+rim)+arc[k].y*amp*(.36f+.64f*t));
     },thick,rim);
    }
   }
   if(B("p185"))for(int j=1;j<cols;j++){
    V c=roof.At(1,-1+w*j,lift+thick+amp*.11f)+X*F("p208");
    float r=Min(w*half*.43f,Max(.1f,amp*.85f))*F("p207");int mode=I("valance");
    Stem(217,c-X*.1f,c+X*.1f,r,Round);
    if(mode!=2&&!quick){
     c+=X*.105f;
     Ring(218,c,Z*r*.83f,Y*r*.83f,r*.092f,Round,4);
     if(mode==0)Stem(215,c,c+X*.046f,r*.38f,K);
     else Flower(218,c,-Z*r*.67f,Y*r*.67f,.046f,6,.31f);
    }
   }
  }
  if(B("p204")){
   Begin();float r=F("p201"),z=F("p203");
   float mid=roof.At(radius,0).y+z+lift;
   Frustum(219,Y*(mid-.17f),Max(.2f,roof.peak-mid+.47f),r/Cos(Half)+F("p202"),r*.72f,Round);
   Disk(216,Y*(roof.peak+z+.24f+lift),.13f,r*.83f,Round);
  }
 }
 void Rafters(){
  Begin(true);var roof=Roof;
  int n=Auto(I("p150"),2*roof.half/1.04f,180);
  float width=F("p151"),h=F("p152");
  if(B("p153")){
   Mark("椽列",roof.At(.6f,0,-.3f-h*.47f));
   int seg=fine?I("p134"):Min(I("p134"),quick?6:18);
   for(int i=0;i<n;i++){
    float u=(i+.5f)*2/n-1;
    for(int j=0;j<seg;j++){
     V a=roof.At(Lerp(.066f,1,(float)j/seg),u,-.3f-h*.47f);
     V b=roof.At(Lerp(.066f,1,(j+1f)/seg),u,-.3f-h*.47f);
     Beam(211,a,b,width*(.48f+.52f*j/seg),h);
    }
    if(B("p392")){
     float r=F("p393");var c=roof.At(1,u,-.3f-h*.54f);
     Box(410,c,.21f,h*r,width*r);
     Disk(215,c+X*.122f,.05f,width*.29f,K);
     Stem(215,c+X*.11f,c+X*.145f,width*.26f*r,8);
    }
   }
  }
  if(B("eave"))for(int i=0;i<n;i++){
   float a=2f*i/n-1,b=2f*(i+1)/n-1;
   Beam(219,roof.At(1,a,-.12f),roof.At(1,b,-.12f),.33f,.3f);
   Beam(214,roof.At(.976f,a,-.6f),roof.At(.976f,b,-.6f),.34f,.28f);
   Beam(215,roof.At(.987f,a,-.71f),roof.At(.987f,b,-.71f),.06f,.052f);
  }
  if(B("p154")){
   Mark("上架桁枋",X*A+Y*.12f);
   V p=X*A+Y*.12f;Beam(288,p-Z*Span*.5f,p+Z*Span*.5f,.85f,.62f);
   float t=A/roof.run;
   float high=roof.At(t,0).y-.74f;
   if(high>.43f){
    Beam(211,p+Y*high-Z*Span*.5f,p+Y*high+Z*Span*.5f,.48f,.46f);
    for(int i=-1;i<=1;i++)Beam(211,p+Z*i*Span*.38f,p+Z*i*Span*.38f+Y*high,.53f,.56f);
   }
  }
 }
 void Hips(){
  Begin(true);var s=Roof;int n=I("p134");float core=F("p149");
  int style=I("ridge");float w=F("p147")*.4f,h=F("p148")*.45f;
  V[] row=new V[n+1];
  for(int j=0;j<=n;j++){
   float t=Lerp(.03f,1f,(float)j/n);
   row[j]=s.At(t,1);
   if(j>0)Beam(213,row[j-1]-Y*core*.55f,row[j]-Y*core*.55f,core,core);
  }
  Mark("角梁",row[n/2]-Y*core*.55f);
  if(!B("ridgeOn"))return;
  V along=Dir(Half),side=Side(along);
  float lift=F("p187")+F("p188")*.62f;
  for(int i=0;i<=n;i++){
   row[i]+=Y*(lift+h*.35f);
   if(i==0)continue;
   Beam(219,row[i-1],row[i],w*1.85f,h);
   if(style==1)Beam(218,row[i-1]+Y*h*.5f,row[i]+Y*h*.5f,w*1.28f,h*.5f);
  }
  if(style==0)Tube(219,row,w*.73f,K);
  if(style==2)for(int j=-1;j<=1;j+=2){
   var line=Array.ConvertAll(row,p=>p+side*j*w*.47f+Y*h*.45f);Tube(219,line,w*.42f,K);
  }
  V end=row[n];
  var tip=new[]{end-along*.22f,end+along*.38f+Y*.16f,end+along*.68f+Y*.64f,end+along*.72f+Y*1.1f,end+along*.58f+Y*1.38f};
  Tube(219,tip,.26f,8);Tube(218,Array.ConvertAll(tip,p=>p+Y*.22f),.072f,6);
  Spin(216,tip[4],.15f,.37f,9,.6f,0,1,.39f,.2f,1);
 }
 void Finial(){
  if(!B("tip"))return;Begin();
  float s=F("tipScale"),w=s*F("p165")*1.45f,h=s*F("p166")*1.66f;
  V a=Y*(Rise+F("p187")+.13f+(B("p204")?F("p203"):0));
  int sides=I("p174");if(!fine)sides=Min(sides,40);
  if(B("p164")){
   Mark("覆莲座",a+Y*(h*.48f-.36f)-Z*.8f*w);
   Spin(219,a-Y*.39f,w,h,sides,1,0,.92f,.27f,1,.33f,.91f,.45f,.74f,.78f,.85f,.96f,.75f,1);
   Disk(216,a+Y*(h*.75f-.39f),.115f*s,w*.89f,sides);
   int n=I("p163");for(int j=0;j<n;j++){
    var v=Dir(Tau*j/n);Leaf(218,a+Y*(h*.52f-.36f)+v*w*.84f,Y*h*.31f-v*w*.15f,Side(v)*w*3.2f/n,v*w*.17f);
   }
   a+=Y*(h-.38f);
  }
  Adjust(a,177,()=>{
   int style=I("tipType");float r=1.04f*s,z=s*3.15f;
   Mark(new[]{"铜珠","葫芦身","相轮","摩尼珠","旋转曲面","自绘曲面"}[style],a+Y*z*.47f);
   if(style==2)Mark("刹杆",a+Y*z*.92f);
   if(style==1)Mark("束腰",a+Y*z*.53f-X*r*.27f);
   if(style<=3)Mark("束带",a+Y*(z*.84f+.055f));
   if(style==4||style==5)Profile(231,a,r,z,sides,style==4?Handles(170,I("p175")):Paths("p168",I("p175"))[0]);
   else if(style==2){
    int count=I("p167");Frustum(231,a,z,.53f*r,.12f*r,sides);
    for(int i=0;i<count;i++)Frustum(216,a+Y*(i*z*.81f/count),z*.38f/count,r*(1-.63f*i/count),r*(.85f-.63f*i/count),sides);
   }else if(style==1)Spin(231,a,r,z,sides,.65f,0,.63f,.1f,1,.22f,.91f,.36f,.3f,.53f,.58f,.65f,.61f,.74f,.25f,.89f,.06f,1);
   else{
    Spin(231,a,r,z,sides,.78f,0,.62f,.13f,.93f,.27f,1,.45f,.9f,.63f,.28f,.8f,.095f,1);
    if(style==0)for(int i=0;i<10;i++){
     var v=Dir(i*Tau/10);Leaf(216,a+v*r*.75f+Y*z*.43f,Y*z*.32f,Side(v)*r*.3f,v*.3f*r);
    }
   }
   if(style<=3){Disk(215,a+Y*z*.09f,.14f*s,.84f*r,sides);Disk(215,a+Y*z*.84f,.11f*s,r*.25f,sides);}
  });
 }
 void Bells(){
  if(!B("wind"))return;Begin(true);V c=Roof.At(.982f,1,-.67f);
  Adjust(c,158,()=>{
   float s=F("p138");Stem(215,c,c-Y*.61f*s,.035f*s);
   bool bell=I("p155")==0;
   if(bell)Spin(229,c-Y*1.37f*s,.51f*s,.85f*s,12,1,0,.95f,.09f,.75f,.17f,.61f,.75f,.48f,.9f,.17f,1);
   else Spin(229,c-Y*1.37f*s,.42f*s,.83f*s,12,.18f,0,.84f,.2f,1,.5f,.84f,.8f,.18f,1);
   Stem(215,c-Y*1.25f*s,c-Y*1.85f*s,.038f*s);
   Leaf(214,c-Y*2*s,Y*.47f*s,Side(Dir(Half))*.28f*s,Dir(Half)*s*.067f);
  });
 }
}
}
