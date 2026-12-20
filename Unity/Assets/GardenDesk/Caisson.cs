using UnityEngine;
using System;
using V=UnityEngine.Vector3;
using P=UnityEngine.Vector2;
using static UnityEngine.Mathf;
namespace QixiaDesk {
internal sealed partial class Forge {
 int Beams=>I("beamCount")==0?N:Max(3,I("beamCount"));
 float Outer=>R*F("beamRatio");
 float Inner=>Outer*F("coreRatio");
 float WellY=>F("p242")-2.56f;
 float EyeY=>WellY+F("p399")+(I("style")>=12?0:F("depth"));
 float EyeSeat=>EyeY-(I("style")>=12?F("p401")*.5f+.094f:I("style")==8?PlanSpiral().bar*.31f+.055f:.17f);
 float SpinAngle=>Rad(F("wellRotate"))+Half;
 void Circumference(int mat,int n,float angle,float radius,float level,float w,float h){
  for(int i=0;i<n;i++){
   var a=Dir(angle+Tau*i/n);var b=Dir(angle+Tau*(i+1)/n);
   Beam(mat,a*radius+Y*level,b*radius+Y*level,w,h);
  }
 }
 void Ceiling(){
  if(!B("ceiling"))return;
  int mode=I("style"),n=Beams;
  float w=F("p243"),h=F("p244"),angle=SpinAngle,y=WellY,r=Outer;
  Begin();
  var spiral=mode==8?PlanSpiral():null;
  if(mode<12&&spiral==null&&B("p247"))Circumference(288,n,angle,r,y,.7f,h);
  // Tie the inner ring to the outer wall even when beam count and side count differ.
  for(int j=0;j<N;j++){
   float azimuth=Half+j*Tau/N;
   V dir=Dir(azimuth);
   float start=spiral!=null?spiral.Radius(azimuth):r*Cos(PI/n)/Cos(Repeat(azimuth-angle,Tau/n)-PI/n);
   float join=(mode>=12||mode==8)?y+F("p399"):y;
   V from=dir*start+Y*join,to=dir*R+Y*Min(y+.14f,0);
   Beam(287,from,to,w*.94f,h*.93f);
  }
  if(mode!=8&&(B("p247")||mode>=7))Mark("外圈承枋",Dir(angle)*r+Y*(mode>=12?EyeY:y));
  if(mode>=12)PanelCeiling(mode==13);
  else if(spiral!=null)SpiralWell(spiral);
  else if(mode>=7)Well(mode);
  else{
   float hub=F("p246");float lift=F("p245");
   for(int j=0;j<n;j++){
    var v=Dir(angle+j*Tau/n);var t=Side(v);
    V start=v*hub*.7f+Y*(y+lift),end=v*r+Y*y;
    if(mode==1){
     int rings=I("p262");
     for(int k=0;k<rings;k++){
      float u=1f-(float)(k+1)/(rings+1);
      V a=Rot(v,-180f/n)*r*u+Y*(y+k*F("p263")),b=Rot(v,180f/n)*r*u+Y*(y+k*F("p263"));
      Beam(288,a,b,F("p264"),F("p263"));
     }
    }
    if(mode==3){
     float swing=Atan2(F("p261"),hub*.7f);
     start=Turn(v,swing)*Min(hub*.87f,r*.88f)+Y*(y+lift);
    }
    if(mode==4){
     var line=Paths("p266",I("p268"))[0];Limits(new[]{line},out var low,out var hi);
     V previous=start;
     for(int k=1;k<line.Length;k++){
      float u=(line[k].x-low.x)/Safe(hi.x-low.x);
      V p=V.Lerp(start,end,u)+Y*F("p267")*(line[k].y-Lerp(line[0].y,line[line.Length-1].y,u));
      Beam(287,previous,p,w,h);previous=p;
     }
    }else Beam(287,start,end,w,h);
    if(j==n/2)Mark(mode==4?"曲梁":mode==3?"搭接梁":"穿梁",Mid(start,end));
    if(B("p248"))Beam(293,start-Y*h*.5f,end-Y*h*.5f,F("p273"),F("p273"));
    if(B("p272"))for(int k=1;k<=2;k++){
     var p=V.Lerp(start,end,k==1?.13f:.88f);
     Block(292,p,v*.134f,Y*h*.56f,t*w*.54f);Block(293,p,v*.039f,Y*h*.58f,t*w*.56f);
    }
    float dist=r*F("p252");
    float z=B("p253")?Roof.At(Clamp01(dist/Roof.edge),1,-.82f-F("p255")).y:y+F("p254");z=Max(z,y+.42f);
    V highPt=v*dist+Y*z;
    if(j==0&&B("p250"))Mark("童柱",Mid(v*dist+Y*y,highPt));
    if(j==1&&B("p251"))Mark("金桁",Mid(highPt,Turn(highPt,Tau/n)));
    if(B("p250"))Beam(289,v*dist+Y*y,highPt,F("p256"),F("p256"));
    if(B("p251"))Beam(288,highPt,Turn(highPt,Tau/n),F("p258"),F("p257"));
    if(mode==2){
     Beam(289,end,highPt,F("p259"),F("p260"));
     Beam(289,start,highPt,F("p259"),F("p260"));
    }
   }
   Disk(288,Y*(y+lift-h*.5f),h,hub,n*2);
  }
  float postY=mode>=7?(B("p407")?EyeSeat-F("p432")-F("p277"):EyeY+.15f):y+F("p245")-F("p277");
  float high=Max(.1f,Rise-postY);
  float pr=F("p276");V foot=Y*postY;
  Mark("雷公柱",foot+Y*high*.52f);
  switch(I("p275")){
   case 0:Disk(290,foot,high,pr,Round);break;
   case 1:Disk(290,foot,high,pr,8);break;
   case 2:Box(290,foot+Y*high*.5f,pr*2,high,pr*2);break;
   case 3:Profile(290,foot,pr,high,Round,Paths("p278")[0]);break;
  }
  if(mode<7)Pendant(postY);
 }
 void Pendant(float y){
  float r=F("p281"),h=F("p282")*1.4f;V c=Y*(y-h);
  if(I("capType")!=5)Mark("柱底垂饰",c+Y*h*.48f);
  switch(I("capType")){
   case 0:
    Spin(291,c,r,h,Round,.08f,0,.35f,.15f,.25f,.43f,.92f,.69f,.87f,.95f,.55f,1);
    int n=I("p283");for(int j=0;j<n;j++){
     var v=Dir(j*Tau/n);Leaf(291,c+Y*h*.62f+v*r*.62f,Y*h*.3f+v*r*.23f,Side(v)*r*2.5f/n,v*r*.28f);
    }break;
   case 1:Spin(291,c,r,h,Round,.22f,0,.55f,.15f,.87f,.47f,1,.77f,.65f,.83f,.64f,1);break;
   case 2:Box(290,c+Y*h*.5f,r*1.44f,h,r*1.44f);break;
   case 3:Profile(291,c,r,h,Round,Paths("p284")[0]);break;
  }
 }
 void Well(int style){
  int n=Beams,rings=I("rings"),spokes=I("ribs");
  float r=Outer,core=Inner,y=WellY+F("p399"),depth=F("depth");
  float t0=SpinAngle;
  float thick=F("p401"),width=F("p400"),ring=F("p402");
  int count=style==9?Max(n*4,32):n;
  bool backing=B("back"),stud=B("stud");
  V Node(int k,int j){
   float u=(float)k/rings;
   return Dir(t0+Tau*j/count)*Lerp(r,core,u)+Y*(y+depth*(1-(1-u)*(1-u)));
  }
  for(int k=0;k<=rings;k++){
   for(int j=0;j<count;j++){
    V a=Node(k,j),b=Node(k,j+1);
    if(k==1&&j==1)Mark("井枋",Mid(a,b));
    if(k==2&&j==0&&stud)Mark("铜钉",a);
    Beam(414,a,b,ring,ring*.78f);
    Beam(411,a-Y*ring*.39f,b-Y*ring*.39f,ring*.68f,ring*.082f);
    if(stud&&(style!=9||j%4==0)){
     Disk(411,a-Y*ring*.57f,ring*.3f,ring*.46f,9);Disk(410,a-Y*ring*.61f,ring*.06f,ring*.26f,8);
    }
    if(k==rings)continue;
    V c=Node(k+1,j),e=Node(k+1,j+1);
    if(k==1&&j==count/2)Mark(style==11?"斜棂":"放射椽",Mid(a,c));
    if(backing){
     Mat(412);V h=Y*thick*.7f;Face(a+h,b+h,e+h,c+h);
    }
    if(style==11){
     Beam(413,a,e,width,thick);Beam(413,b,c,width,thick);
     if(B("diamond"))Disk(411,(a+b+c+e)*.25f-Y*.135f,.17f,width*.93f,8);
    }else if(style!=9){
     for(int i=0;i<spokes;i++){
      float f=(float)i/spokes;
      Beam(413,V.Lerp(a,b,f),V.Lerp(c,e,f),width,thick);
     }
    }
   }
  }
  if(style==9){
   int total=n*spokes;
   V Point(int k,float t)=>V.Lerp(Node(k,FloorToInt(t)),Node(k,FloorToInt(t)+1),t-Floor(t));
   for(int i=0;i<total;i++)for(int k=0;k<rings;k++){
    float t=(float)i*count/total;Beam(413,Point(k,t),Point(k+1,t),width,thick);
   }
  }
  if(style==10){
   int num=Max(3,I("flowerCount")==0?2*n:I("flowerCount"));
   float arch=F("flowerArch");
   // Sample both edges against the same polygonal course as the lining.
   // A petal centred on a flat side has a shorter reach than one on a corner.
   int samples=quick?5:fine?17:11;
   float pitch=Tau/count;
   V OnCourse(float az,float t,float relief){
    float scale=Cos(.5f*pitch)/Cos(Repeat(az-t0,pitch)-.5f*pitch);
    return Dir(az)*(Lerp(r,core,t)*scale)+Y*(y+depth*(2*t-t*t)-ring*.49f-relief);
   }
   for(int k=0;k<rings;k++)for(int j=0;j<num;j++){
    float a=t0+Tau*(j+(k%2)*.5f)/num;
    var vein=new V[samples+1];
    Mat(k%2==0?410:409);
    for(int i=0;i<=samples;i++){
     float f=i/(float)samples,t=(k+f)/rings;
     float swell=Sin(PI*f),angle=swell*(1.15f-.46f*f)*2.94f/num;
     V p=vein[i]=OnCourse(a,t,arch*swell);
     int first=Push(OnCourse(a-angle,t,0));Push(p);Push(OnCourse(a+angle,t,0));
     if(i==0)continue;
     if(i>1){Tri(first-3,first-2,first);Tri(first-2,first-1,first+1);}
     if(i<samples){Tri(first-2,first+1,first);Tri(first-1,first+2,first+1);}
    }
    if(k==0&&j==num/3)Mark("莲瓣",vein[samples/2]);
    Tube(411,vein,Min(width*.148f,(r-core)*.092f/rings),5);
   }
  }
  // Leave the opening clear for pierced work.
  int centre=I("heart");
  bool open=!B("p407")&&!B("plate")&&(centre==3||centre==4);
  if(!open)Frustum(213,Y*(EyeY-.12f),.28f,core,core,count,t0);
  else{
   Mat(414);
   for(int j=0;j<count;j++){
    var a=Node(rings,j);var b=Node(rings,j+1);
    var c=Y*EyeY+(a-Y*EyeY)*.9f;var d=Y*EyeY+(b-Y*EyeY)*.9f;
    var down=Y*.12f;var up=Y*.16f;
    Face(a-down,b-down,d-down,c-down);Face(a+up,c+up,d+up,b+up);
    Face(c-down,d-down,d+up,c+up);Face(a-down,a+up,b+up,b-down);
   }
  }
 }
}
}
