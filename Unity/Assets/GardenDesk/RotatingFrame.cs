using UnityEngine;
using System;
using System.Collections.Generic;
using V=UnityEngine.Vector3;
using static UnityEngine.Mathf;
namespace QixiaDesk {
internal sealed partial class Forge {
 // One polar sweep for the lining and all ribs. A rib is a deeper strip of
 // the same surface. There are no straight chords through a turning panel.
 internal sealed class SpiralPlan {
  internal readonly float angle,turn,outer,inner,pitch,blend,half,core,step,bar;
  internal readonly int sides,rings,segments;
  internal readonly float interval,halfRib;
  internal bool Packed=>rays.Count*rings*segments>47000;
  internal readonly List<float> rays=new List<float>();
  internal readonly List<bool> rib=new List<bool>();
  internal SpiralPlan(int n,int levels,int bars,float rotation,float start,float r,float eye,float width,float frame){
   sides=n;rings=levels;angle=start;turn=rotation;outer=r;inner=eye;
   pitch=(r-eye)/levels;half=PI/n;
   // Reserve radial clearance as adjacent polygons rotate past one another.
   // Only round the corners that would overrun the next course. A tight
   // spiral needs shorter chords in both directions, even at zero depth.
   float sweep=Abs(turn),slope=pitch/r/Max(.00001f,sweep);
   blend=Clamp01(.25f*slope/Tan(half));
   core=inner*ProfileRadius(half);
   bar=Min(frame,pitch*.47f,core*.32f);
   step=Min(.13f,slope*.43f);
   segments=Max(1,CeilToInt(sweep/.10472f),CeilToInt(1.72f*sweep/slope));
   float spacing=Tau/(n*bars);
   float ribHalf=Min(width/(2*r)*Sqrt(1+.36f/(slope*slope)),spacing*.336f);
   interval=spacing;halfRib=ribHalf;
   void Piece(float a,float b,bool solid){
    int parts=Max(1,CeilToInt((b-a)/step));
    for(int j=0;j<parts;j++){rays.Add(Lerp(a,b,(float)j/parts));rib.Add(solid);}
   }
   for(int j=0;j<n*bars;j++){
    float a=j*spacing,b=(j+1)*spacing;
    Piece(a,a+ribHalf,true);Piece(a+ribHalf,b-ribHalf,false);Piece(b-ribHalf,b,true);
   }
  }
  internal float ProfileRadius(float a){
   float u=Repeat(a,2*half)-half;
   return Lerp(1,Cos(half)/Cos(u),blend);
  }
  internal V Ray(int j)=>Dir(angle+rays[j])*ProfileRadius(rays[j]);
  internal float Radius(float a)=>outer*ProfileRadius(a-angle);
 }
 SpiralPlan plan;
 SpiralPlan PlanSpiral()=>plan??(plan=new SpiralPlan(Beams,I("rings"),I("ribs"),Rad(F("twist")),SpinAngle,Outer,Inner,F("p400"),F("p402")));
 struct PanelCut {
  public V position;public float az;public bool rim;
  public PanelCut(V v,float t,bool edge){position=v;az=t;rim=edge;}
 }
 // Clip in the scalar coordinate angle - course * twist. Lines of constant
 // value follow a rib, exactly meeting their neighbours on shared edges.
 void CutRibs(SpiralPlan p,PanelCut a,PanelCut b,PanelCut c,PanelCut[] points,V drop,bool lined){
  int start=CeilToInt((Min(a.az,Min(b.az,c.az))-p.halfRib)/p.interval);
  int last=FloorToInt((Max(a.az,Max(b.az,c.az))+p.halfRib)/p.interval);
  Mat(413);
  for(int band=start;band<=last;band++){
   float left=band*p.interval-p.halfRib,right=band*p.interval+p.halfRib;
   points[0]=a;points[1]=b;points[2]=c;
   int n=3;
   for(int j=0;j<2&&n>=3;j++){
    int read=j*6,write=6-read;
    float edge=j==0?left:right;
    int size=0;var prev=points[read+n-1];
    for(int i=0;i<n;i++){
     var v=points[read+i];
     if((prev.az<edge&&v.az>edge)||(prev.az>edge&&v.az<edge)){
      float t=(edge-prev.az)/(v.az-prev.az);
      points[write+size++]=new PanelCut(V.Lerp(prev.position,v.position,t),edge,prev.rim&&v.rim);
     }
     if(j==0?v.az>=edge:v.az<=edge)points[write+size++]=v;
     prev=v;
    }
    n=size;
   }
   if(n<3)continue;
   int first=batch.vertices.Count;
   for(int j=0;j<n;j++){Push(points[j].position-drop);Push(points[j].position);}
   for(int j=1;j<n-1;j++){
    Tri(first,first+2*j,first+2*j+2);
    if(!lined)Tri(first+1,first+2*j+3,first+2*j+1);
   }
   for(int j=0;j<n;j++){
    int h=(j+1)%n;
    PanelCut x=points[j],z=points[h];
    if((x.rim&&z.rim)||(x.az==z.az&&(x.az==left||x.az==right)))
     Q(first+2*j,first+2*j+1,first+2*h+1,first+2*h);
   }
  }
 }
 void SpiralWell(SpiralPlan p){
  bool packed=p.Packed;
  // Tight pitches would otherwise need millions of nearly coplanar small
  // faces. For these, cut strips directly into fixed-azimuth triangles.
  int count=packed?p.sides*Max(2,CeilToInt(60f/p.sides)):p.rays.Count;
  int segments=packed?1:p.segments,last=p.rings*segments;
  float y=WellY+F("p399"),depth=F("depth"),bar=p.bar;
  float stock=Min(F("p401"),bar*.78f),skin=Max(.012f,stock*.52f);
  bool lined=B("back"),nails=B("stud"),border=B("p247");
  int style=I("heart");bool open=!B("p407")&&!B("plate")&&(style==3||style==4);
  var unit=new V[count];
  for(int i=0;i<count;i++)unit[i]=packed?Dir(p.angle+Tau*i/count):p.Ray(i);
  var clip=new PanelCut[12];
  var old=new V[count];var row=new V[count];
  V up=Y*skin,down=Y*stock;
  for(int k=0;k<=last;k++){
   float t=(float)k/last,level=y+depth*t*(2-t),radius=Lerp(p.outer,p.inner,t);
   V rot=Dir(p.turn*k/segments);
   for(int i=0;i<count;i++){
    V v=unit[i];
    V dir=packed?v*p.ProfileRadius(Tau*i/count-p.turn*k):new V(rot.x*v.x-rot.z*v.z,0,rot.z*v.x+rot.x*v.z);
    row[i]=dir*radius+Y*(level+stock*.5f);
   }
   if(k>0){
    for(int i=0;i<count;i++){
     int j=(i+1)%count,prev=(i+count-1)%count;
     V a=old[i],b=old[j],c=row[i],d=row[j];
     if(lined){Mat(412);Face(a+up,c+up,d+up,b+up);}
     if(packed){
      if(lined){
       Mat(412);Face(a,b,d,c);
       if(k==1)Face(a,a+up,b+up,b);
       if(k==last)Face(c,d,d+up,c+up);
      }
      float low=Tau*i/count-(k-1)*p.turn,high=Tau*(i+1)/count-(k-1)*p.turn;
      PanelCut av=new PanelCut(a,low,k==1),bv=new PanelCut(b,high,k==1);
      PanelCut cv=new PanelCut(c,low-p.turn,k==last),dv=new PanelCut(d,high-p.turn,k==last);
      CutRibs(p,av,bv,dv,clip,down,lined);
      CutRibs(p,dv,cv,av,clip,down,lined);
      continue;
     }
     if(p.rib[i]){
      Mat(413);Face(a-down,b-down,d-down,c-down);
      if(!lined)Face(a,c,d,b);
     }else if(lined){Mat(412);Face(a,b,d,c);}
     if(p.rib[i]!=p.rib[prev]){
      Mat(413);
      if(p.rib[i])Face(a,a-down,c-down,c);else Face(a,c,c-down,a-down);
     }
     if((k==1||k==last)&&(lined||p.rib[i])){
      Mat(p.rib[i]?413:412);
      V bottom=p.rib[i]?down:O,top=lined?up:O;
      if(k==1)Face(a-bottom,a+top,b+top,b-bottom);
      if(k==last)Face(c-bottom,d-bottom,d+top,c+top);
     }
    }
   }
   if(k%segments==0){
    int course=k/segments;
    if(course==0)Mark("井口",row[0]);
    if(course==1)Mark("旋枋",row[count/3]);
    if(course==2)Mark("随转椽",row[count/2]);
    // Mitred continuous ring with a separate recessed copper moulding.
    float width=bar*(course==0&&border?1.34f:1);
    V centre=Y*level;
    void Band(int mat,float w,float lo,float hi){
     Mat(mat);
     for(int i=0;i<count;i++){
      int j=(i+1)%count;
      V v=row[i]-Y*stock*.5f-centre,u=row[j]-Y*stock*.5f-centre;
      float m=.5f*w/radius;
      V a=centre+v*(1+m),b=centre+u*(1+m),c=centre+v*(1-m),d=centre+u*(1-m);
      V l=Y*lo,h=Y*hi;
      Face(a+l,b+l,d+l,c+l);Face(a+h,c+h,d+h,b+h);
      Face(a+l,a+h,b+h,b+l);Face(c+l,d+l,d+h,c+h);
     }
    }
    Band(414,width,-.56f*bar,.38f*bar);
    Band(411,width*.57f,-.654f*bar,-.537f*bar);
    if(nails)for(int i=0;i<p.sides;i++){
     var node=centre+Dir(p.angle+course*p.turn+i*Tau/p.sides)*radius;
     Disk(411,node-Y*bar*.8f,bar*.27f,bar*.45f,12);
     Disk(410,node-Y*bar*.84f,bar*.06f,bar*.245f,10);
    }
    if(k==last){
     // Fit the central medallion to the actual last contour. A round disk
     // over the corners of a rotating polygon otherwise shows through it.
     Mat(414);
     V h=Y*(bar*.31f),l=-Y*(bar*.23f);
     for(int i=0;i<count;i++){
      V a=row[i]-Y*stock*.5f,b=row[(i+1)%count]-Y*stock*.5f;
      V c=centre+(a-centre).normalized*p.core*.88f,d=centre+(b-centre).normalized*p.core*.88f;
      Face(a+l,b+l,d+l,c+l);Face(a+h,c+h,d+h,b+h);
      Face(a+l,a+h,b+h,b+l);
      if(open)Face(c+l,d+l,d+h,c+h);
      else{
       Tri(Push(centre+l),Push(c+l),Push(d+l));
       Tri(Push(centre+h),Push(d+h),Push(c+h));
      }
     }
     Ring(411,centre+l,X*p.core*.93f,Z*p.core*.93f,bar*.20f,Max(36,p.sides*5));
    }
   }
   var tmp=row;row=old;old=tmp;
  }
 }
}
}
