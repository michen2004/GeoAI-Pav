using UnityEngine;
using V=UnityEngine.Vector3;
using static UnityEngine.Mathf;
namespace QixiaDesk {
internal sealed partial class Forge {
 // Clip each straight lattice member to the n actual ring planes. Both the
 // orthogonal and diagonal layouts fit a non-square pavilion.
 void PanelCeiling(bool diagonal){
  int n=Beams,divisions=I("ribs");
  float r=Outer,a=SpinAngle,y=EyeY,half=PI/n,apothem=r*Cos(half);
  float pitch=2*r/divisions,bar=Min(pitch*.46f,F("p400")),depth=F("p401");
  float edge=Min(F("p402"),r*.12f);
  V c=Y*y;
  Mark("支条",c+Dir(a)*apothem*.64f);
  if(B("back"))Mark("天花板",c+Dir(a+PI)*apothem*.72f);
  if(B("back"))Frustum(412,c+Y*depth*.45f,Max(.045f,depth*.36f),r,r,n,a);
  Circumference(414,n,a,r,y,edge,depth*1.4f);
  if(B("p247"))Circumference(288,n,a,r,y+depth*.75f,edge*1.4f,depth*.74f);
  Circumference(411,n,a,r,y-depth*.7f,edge*.51f,depth*.12f);
  bool copper=B("stud");
  V x=Dir(a-half+(diagonal?PI*.25f:0)),z=Side(x);
  void Row(V along,V normal,bool upper){
   for(int i=1;i<divisions;i++){
    float distance=pitch*i-r;V shift=normal*distance;
    float from=-r,to=r;
    for(int j=0;j<n;j++){
     V v=Dir(a+half+Tau*j/n);
     float projection=V.Dot(v,along),clear=apothem-V.Dot(v,shift);
     if(Abs(projection)<.00001f){if(clear<0)to=from;continue;}
     if(projection>0)to=Min(to,clear/projection);else from=Max(from,clear/projection);
    }
    if(to<=from+.001f)continue;
    V origin=c+shift+(upper?Y:-Y)*depth*.229f;
    Beam(413,origin+along*from,origin+along*to,bar,depth*.49f);
    if(!upper&&copper)for(int j=1;j<divisions;j++){
     float t=pitch*j-r;
     if(t<from+bar||t>to-bar)continue;
     V p=origin+along*t;
     Disk(411,p-Y*depth*.47f,depth*.27f,bar*.67f,8);
    }
   }
  }
  Row(x,z,true);Row(z,x,false);
  Disk(414,c-Y*(depth*.5f+.04f),depth*.51f+.055f,Min(Inner,apothem)*.98f,Max(32,n*3));
 }
}
}
