using UnityEngine;
using System.Collections.Generic;
using static UnityEngine.Mathf;
using V=UnityEngine.Vector3;
using P=UnityEngine.Vector2;

namespace QixiaDesk {
internal sealed partial class Forge {
 // Work on a unit disk, with the viewer looking up along Y. Relief grows toward -Y.
 int RimSteps=>quick?40:fine?112:72;
 void Heart(){
  int mode=I("style");
  if(!B("ceiling")||mode<7)return;
  Begin();
  float y=EyeSeat-F("p432");
  if(B("p407")){Pendant(y-F("p277"));return;}
  int style=I("heart");
  float room=mode==8?PlanSpiral().core:mode>=12?Min(Inner,Outer*Cos(PI/Beams)):
             Inner*Cos(PI/(mode==9?Max(32,Beams*4):Beams));
  float r=room*.918f;
  V seat=Y*y;
  bool ground=B("plate")||style!=3&&style!=4;
  if(ground){
   // Return to the support even if the user drops the medallion below its seat.
   float top=Max(.11f,EyeY-y+.035f);
   Disk(213,seat,top,r*.85f,RimSteps);
   Map(O,seat,O,V.one*r,()=>EyeFrame(style==0));
   seat-=Y*r*.082f;
  }
  if(style==5){Mark("素面",seat);return;}
  float s=F("scale")*r*.895f;
  float turn=Rad(F("spin")+F("wellRotate"));
  if(mode==8)turn+=I("rings")*Rad(F("twist"));
  Map(O,seat,Y*(turn*Rad2Deg),Pt(s,s*F("eyeDepth"),s),()=>{
   switch(style){
    case 0:SunWheel();break;
    case 1:
     Blossom(12,0,.98f,.013f,410,411);
     Blossom(8,PI/8,.68f,.141f,453,411);
     Mark("外层莲瓣",X*.81f-Y*.082f);
     Mark("内层莲瓣",Dir(PI*.625f)*.44f-Y*.18f);
     Jewel(.204f,.144f);break;
    case 2:CloudScroll();break;
    case 3:DrawnHeart();break;
    case 4:InlaidFlower();break;
   }
  });
 }
 void EyeFrame(bool sun){
  int n=RimSteps,count=I("eyeBeads");
  Spin(213,O-Y*.064f,1,.086f,n,.944f,0,.99f,.28f,1,.6f,.98f,1);
  Disk(414,-Y*.073f,.04f,.948f,n);
  Disk(sun?213:453,-Y*.082f,.025f,.865f,n);
  Ring(411,-Y*.053f,X*.975f,Z*.975f,.023f,n,8);
  Ring(213,-Y*.074f,X*.902f,Z*.902f,.033f,n,8);
  Ring(411,-Y*.075f,X*.942f,Z*.942f,.009f,n,6);
  Ring(411,-Y*.082f,X*.86f,Z*.86f,.012f,n,7);
  Mark("描金边",Z*.86f-Y*.09f);
  Mark("底盘",Dir(2.6f)*.965f-Y*.05f);
  for(int i=0;i<count;i++){
   V pos=Dir(i*Tau/count)*.902f-Y*.091f;
   if(i==0)Mark("连珠",pos);
   Dome(411,pos,.018f,.021f,quick?6:10,3);
  }
 }
 // Latitude rings share vertices, including a single apex and a closed back.
 void Dome(int mat,V c,float r,float depth,int n,int rows){
  Mat(mat);
  int pole=Push(c-Y*depth),back=Push(c+Y*(depth*.12f));
  for(int i=1;i<=rows;i++){
   float a=PI*.5f*i/rows;
   for(int j=0;j<n;j++)Push(c+Dir(j*Tau/n)*(r*Sin(a))-Y*(depth*Cos(a)));
   int k=back+1+(i-1)*n;
   for(int j=0;j<n;j++){
    int p=k+j,q=k+(j+1)%n;
    if(i==1)Tri(pole,p,q);else Q(p-n,p,q,q-n);
    if(i==rows)Tri(back,q,p);
   }
  }
 }
 void Jewel(float drop,float size){
  float r=size*F("p406");
  V c=-Y*drop;
  Disk(213,c-Y*.032f,drop+.038f,r*1.32f,RimSteps);
  Ring(411,c-Y*.035f,X*r*1.22f,Z*r*1.22f,r*.085f,RimSteps,8);
  Ring(414,c-Y*.038f,X*r,Z*r,r*.065f,RimSteps,8);
  Dome(411,c-Y*.035f,r,r*.81f,quick?18:fine?56:36,quick?6:fine?16:10);
  Mark("明珠",c-Y*(.035f+r*.81f));
 }
 void SunWheel(){
  int n=I("p405");
  for(int j=0;j<n;j++){
   V a=Dir(Tau*j/n);
   Beam(414,a*.55f-Y*.021f,a*.99f-Y*.021f,Min(.042f,1.6f/n),.06f);
   Beam(411,a*.56f-Y*.052f,a*.982f-Y*.052f,Min(.012f,.58f/n),.008f);
  }
  Mark("日轮辐条",Dir(Tau*(n/3)/n)*.76f-Y*.05f);
  Spin(213,-Y*.105f,.57f,.118f,RimSteps,.88f,0,1,.36f,1,1);
  Ring(411,-Y*.075f,X*.56f,Z*.56f,.028f,RimSteps,9);
  Disk(414,-Y*.127f,.036f,.508f,RimSteps);
  Disk(213,-Y*.143f,.027f,.445f,RimSteps);
  Jewel(.142f,.28f);
 }
 // A pointed petal is a crowned, closed relief with a contrasting central inlay.
 void Petal(V dir,float start,float tip,float width,float drop,float arch,int border,int color){
  int steps=quick?6:fine?18:12;
  V side=Side(dir);
  Mat(border);
  int root=Push(dir*start-Y*drop);
  for(int j=1;j<steps;j++){
   float t=(float)j/steps;
   float swell=Sin(t*PI);
   V v=dir*Lerp(start,tip,t)-Y*drop;
   V w=side*width*(swell*(.49f+.98f*t));
   V ridge=-Y*arch*swell;
   Push(v-w);Push(v-w*.80f+ridge*.33f);Push(v+ridge);
   Push(v+w*.80f+ridge*.33f);Push(v+w);Push(v-ridge*.14f);
  }
  int end=Push(dir*tip-Y*drop);
  for(int i=0;i<6;i++){
   int a=root+1+i,b=root+1+(i+1)%6;
   Mat(i==1||i==2?color:border);
   Tri(root,a,b);
   for(int j=1;j<steps-1;j++){Q(a,a+6,b+6,b);a+=6;b+=6;}
   Tri(a,end,b);
  }
 }
 void Blossom(int count,float phase,float radius,float drop,int color,int trim){
  for(int i=0;i<count;i++){
   V dir=Dir(phase+Tau*i/count);
   Petal(dir,.10f*radius,radius,.53f*radius*Sin(PI/count),drop,.118f*radius,trim,color);
  }
 }
 void CloudScroll(){
  int steps=quick?6:fine?20:12;
  var path=new List<P>();
  void Arc(P a,P b,P c,P d){
   for(int i=path.Count==0?0:1;i<=steps;i++)path.Add(Cubic(a,b,c,d,i/(float)steps));
  }
  Arc(new P(0,.111f),new P(.057f,.487f),new P(.527f,.572f),new P(.224f,.791f));
  Arc(new P(.224f,.791f),new P(.159f,1.025f),new P(-.074f,.916f),new P(0,.736f));
  Arc(new P(0,.736f),new P(.154f,.499f),new P(.266f,.803f),new P(.121f,.785f));
  for(int j=0;j<8;j++){
   V v=Dir(j*Tau/8),u=Side(v);
   var line=new V[path.Count];
   for(int k=0;k<line.Length;k++)line[k]=u*path[k].x+v*path[k].y-Y*.024f;
   Tube(411,line,.021f,fine?10:7);
   Dome(411,line[line.Length-1],.03f,.028f,10,4);
   Petal(v,.215f,.674f,.071f,.018f,.064f,414,410);
   if(j==3)Mark("如意云头",line[steps+steps/2]);
  }
  Blossom(8,PI/8,.35f,.077f,453,411);
  Jewel(.102f,.092f);
 }
 void InlaidFlower(){
  // Each diamond has a gold bevel and four sloping cinnabar faces.
  for(int j=0;j<10;j++){
   V v=Dir(Tau*j/10),u=Side(v);
   V[] corners={v*.19f,v*.682f-u*.213f,v*.943f,v*.682f+u*.213f};
   V c=v*.661f;
   Mat(411);
   int back=Push(c+Y*.004f),peak=Push(c-Y*.114f);
   foreach(V p in corners){
    Push(p+Y*.004f);Push(p-Y*.027f);Push(V.Lerp(c,p,.78f)-Y*.068f);Push(V.Lerp(c,p,.56f)-Y*.072f);
   }
   for(int i=0;i<4;i++){
    int a=peak+1+i*4,b=peak+1+((i+1)%4)*4;
    Mat(411);Tri(back,b,a);Q(a,b,b+1,a+1);Q(a+1,b+1,b+2,a+2);Q(a+2,b+2,b+3,a+3);
    Mat(410);Tri(peak,a+3,b+3);
   }
   Dome(411,Dir(Tau*(j+.5f)/10)*.85f,.044f,.04f,12,5);
  }
  Mark("错金嵌瓣",Dir(Tau*.3f)*.67f-Y*.112f);
  Disk(410,-Y*.10f,.12f,.265f,RimSteps);
  Ring(411,-Y*.1f,X*.25f,Z*.25f,.026f,RimSteps,8);
  Jewel(.108f,.15f);
 }
 void DrawnHeart(){
  int petals=I("petals");var curves=Paths("p424",I("p427"));
  Limits(curves,out var lo,out var hi);
  P origin=petals==1?(lo+hi)*.5f:P.zero;
  float max=.0001f,min=float.MaxValue;
  foreach(var row in curves)foreach(var p in row){
   float m=(p-origin).magnitude;max=Max(max,m);min=Min(min,m);
  }
  float wire=F("stroke")*.5f;
  for(int i=0;i<petals;i++){
   V v=Dir(i*Tau/petals)*(.963f/max),u=Side(v);
   foreach(var path in curves){
    bool closed=path.Length>3&&path[0]==path[path.Length-1];
    V[] line=new V[path.Length-(closed?1:0)];
    for(int j=0;j<line.Length;j++){
     P p=path[j]-origin;line[j]=u*p.x+v*p.y-Y*(wire*.72f);
    }
    if(i==0)Mark("贝塞尔描金",line[line.Length/2]);
    Tube(451,line,wire,fine?10:7,closed);
   }
  }
  if(petals>1&&B("plate")&&min/max>.135f+wire){
   Ring(414,-Y*.013f,X*.105f,Z*.105f,.012f,32,6);
   Dome(411,O,.077f,.057f,24,7);
  }
 }
}
}
