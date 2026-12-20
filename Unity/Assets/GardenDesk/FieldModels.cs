using UnityEngine;
using static UnityEngine.Mathf;
using V=UnityEngine.Vector3;

namespace QixiaDesk {
internal sealed partial class Forge {
 // These silhouettes belong to the photo viewer only. Reading each flag through
 // S/B also invalidates the mesh cache when returning to a personal design.
 bool FieldDetail(int id){
  if(id==2&&S("_field")!=""){Columns();FieldBays();return true;}
  if(id==12||id==15){
   string motif=S("_motif");
   if(motif=="flowers"){if(id==12)FlowerPanels();return true;}
   if(motif=="round"&&id==12){Ceiling();RoundPanels();return true;}
   if(S("_field")=="well")return true;
  }
  if(id<7||id>10)return false;
  string kind=S("_field");
  if(kind=="")return false;
  if(id==10){if(kind!="well")FieldCrown(kind);return true;}
  if(kind=="hill")return false;
  if(id==7){
   Begin();
   if(kind=="spring")DoubleEaves();
   if(kind=="well")WellOpening();
   if(kind=="pond")PondCanopy();
  }
  return true;
 }
 // Tile paths follow the same surface as the boards. Cross-sections may be
 // circular, polygonal or stepped; t increases from the upper rim to the eave.
 void FieldSlope(System.Func<float,float,V> at,int cols,bool border=false,bool ridge=false){
  const int rows=12;
  for(int k=0;k<rows;k++){
   float t=(float)k/rows,b=(k+1f)/rows;
   for(int j=0;j<cols;j++){
    float u=(float)j/cols,v=(j+1f)/cols;
    V a=at(t,u),c=at(b,u),e=at(t,v),f=at(b,v);
    int m=border&&(k>=rows-2||j==0||j==cols-1)?219:218;
    Mat(m);Face(a,c,f,e);
    Mat(213);Face(a-Y*.28f,e-Y*.28f,f-Y*.28f,c-Y*.28f);
    if(k==0)Beam(219,a,e,.23f,.36f);
    if(j==0&&ridge)Stem(219,a+Y*.12f,c+Y*.12f,.24f,9);
    else Stem(m==219?219:217,a,c,.106f,6);
    if(k!=rows-1)continue;
    Beam(219,c,f,.29f,.38f);
    Beam(226,c-Y*.41f,f-Y*.41f,.35f,.47f);
    Beam(215,c-Y*.64f,f-Y*.64f,.36f,.055f);
    Stem(219,c,c+(c-a).normalized*.2f,.15f,8);
   }
  }
 }
 void DoubleEaves(){
  // Cross-shaped lower eaves, circular clerestory and a second umbrella roof.
  float a=A+3.4f,b=a+5;
  for(int i=0;i<4;i++){
   float angle=i*PI*.5f;
   V[] corners={Pt(a,0,-a),Pt(b,0,-a),Pt(b,0,a),Pt(a,0,a)};
   for(int j=0;j<3;j++){
    V l=Turn(corners[j],angle),r=Turn(corners[j+1],angle);
    FieldSlope((t,u)=>{
     V edge=V.Lerp(l,r,u);
     float up=j==1?Pow(2*u-1,2):j==0?u:1-u;
     return V.Lerp(edge.normalized*9.75f,edge,t)+Y*(1.4f+4.6f*(1-t)*(1-t)+up*t*t*1.65f);
    },j==1?38:9,false,true);
   }

  }
  Disk(210,Y*5.1f,4.2f,9.81f,64);
  for(int j=0;j<32;j++){
   V v=Dir(j*Tau/32);
   Stem(226,v*9.87f+Y*6,v*9.87f+Y*9.2f,.24f);
   Beam(226,v*9.8f+Y*8.3f,v*11.9f+Y*9.52f,.53f,.43f);
  }
  foreach(float h in new[]{6.2f,8.3f,9.15f})Disk(214,Y*h,.35f,10.12f,64);
  FieldSlope((t,u)=>Dir(u*Tau)*Lerp(1.03f,13.2f,t)+Y*Lerp(9.7f,Rise,Pow(1-t,1.6f)),120);
 }
 void WellOpening(){
  for(int j=0;j<8;j++){
   V a=Dir((j-.5f)*PI/4),b=Dir((j+.5f)*PI/4);
   FieldSlope((t,u)=>V.Lerp(a,b,u)*Lerp(5.2f,16,t)+Y*(1.4f+4.6f*Pow(1-t,1.65f)+.85f*t*t*Pow(u*2-1,2)),19,false,true);
   Beam(219,a*5.2f+Y*6,b*5.2f+Y*6,.55f,.86f);
   Beam(211,a*13+Y*.3f,b*13+Y*.3f,.68f,.91f);
  }
 }
 void PondCanopy(){
  for(int j=0;j<4;j++){
   float angle=j*PI*.5f;
   FieldSlope((t,u)=>Turn(Pt(1,0,2*u-1),angle)*Lerp(.65f,Eave,t)+Y*(1.74f+(Rise-1.74f)*Pow(1-t,1.55f)+1.16f*t*t*Pow(u*2-1,2)),40,true,true);
  }
  // A projecting gable on the front bay.
  float end=Eave+7;
  for(int i=-1;i<=1;i+=2){
   V At(float t,float u)=>Pt(Lerp(5,end,u),1.4f+4.8f*Pow(1-t,1.55f)+.76f*t*t,i*t*8.4f);
   FieldSlope(At,25,true);
   for(int j=0;j<12;j++){
    V l=At(j/12f,1),r=At((j+1)/12f,1);
    Beam(211,l,r,.51f,.71f);
    Beam(219,l+Y*.28f,r+Y*.28f,.6f,.18f);
    Mat(210);Face(l,r,new V(end,1,r.z),new V(end,1,l.z));
   }
   V c=Pt(end-2.15f,0,i*6.38f);
   Box(210,c-Y*.33f,1.1f,.91f,1.1f);
   Box(226,c+Y*.55f,1.88f,1.2f,1.76f);
   Beam(211,c,X*A+Z*i*6.38f,.88f,1.16f);
  }
  Beam(211,Pt(end-2.15f,0,-6.38f),Pt(end-2.15f,0,6.38f),1,1.8f);
  Beam(219,Pt(5,6.3f),Pt(end+.35f,6.3f),.51f,.51f);
 }
 void FieldBays(){
  float h=F("height");
  switch(S("_field")){
   case "spring":
    Begin(true);
    float top=h-Stack-.61f;
    for(int j=0;j<10;j++){
     V b=X*(A-.12f)+Z*((j-4.5f)*Span/10);
     Box(210,b+Y*top*.5f,.24f,top,Span*.10f);
     Box(211,b+X*.16f+Y*top*.5f-Z*(Span*.05f),.18f,top,.15f);
     Box(213,b+X*.135f+Y*top*.65f,.12f,top*.53f,Span*.081f);
     for(int k=-2;k<=2;k++)Box(210,b+X*.22f+Y*top*.65f+Z*k*.25f,.12f,top*.53f,.095f);
     for(int k=-6;k<=6;k++)Box(210,b+X*.24f+Y*(top*.65f+k*.56f),.1f,.086f,Span*.082f);
    }
    break;
   case "pond":
    Begin();
    for(int i=-1;i<=1;i+=2){
     var foot=Pt(Eave+4.85f,0,i*6.38f);
     Box(210,foot+Y*h*.5f,1.1f,h,1.1f);
     Box(221,foot+Y*.48f,1.5f,.96f,1.5f);
    }
    break;
   case "well":
    Begin(true);
    Beam(211,Pt(A,h-.8f,A*.33f),Pt(A*.33f,h-.8f,A),1.15f,1.28f);
    Beam(211,Pt(A,h-.8f,-A*.33f),Pt(A,h-.8f,A*.33f),1.15f,1.28f);
    break;
  }
 }
 void FieldCrown(string kind){
  Begin();
  V a=Y*(Rise-.15f);
  if(kind=="spring"){
   Spin(226,a,1.63f,3,48,1,0,.98f,.14f,.53f,.28f,.76f,.47f,.7f,.65f,.38f,.83f,.51f,1);
   for(int i=0;i<4;i++)Disk(216,a+Y*(i*.86f+.16f),.12f,i==0?1.68f:i==3?.75f:1.21f,48);
   Spin(216,a+Y*2.94f,2,1.31f,48,.97f,0,1,.17f,.77f,.34f,.48f,.59f,.19f,1);
   for(int j=0;j<16;j++)Disk(216,a+Dir(Tau*j/16)*1.9f+Y*2.63f,.48f,.09f,8);
   Spin(216,a+Y*4.17f,.35f,.75f,32,.8f,0,1,.42f,.84f,.8f,.02f,1);
  }else{
   float r=kind=="hill"?1.42f:1.03f;
   Spin(219,a,r,1.05f,40,1,0,1,.26f,.55f,.47f,.48f,.91f,.64f,1);
   Disk(216,a+Y*.89f,.19f,r*.79f,48);
   Spin(231,a+Y*.99f,r,r*1.87f,48,.38f,0,.68f,.09f,.87f,.23f,.98f,.38f,1,.5f,.97f,.64f,.84f,.78f,.63f,.91f,.32f,.98f,.01f,1);
  }
 }
 void FlowerPanels(){
  Begin();
  float y=EyeY,step=Outer*1.414214f/4;
  V c=Y*y;
  Box(412,c+Y*.13f,step*4,.24f,step*4);
  for(int j=-2;j<=2;j++){
   Box(413,c+X*(step*j),.33f,.42f,4*step+.31f);
   Box(413,c+Z*(step*j),4*step+.31f,.42f,.33f);
   for(int i=-2;i<=2;i++)Disk(411,c+step*(j*X+i*Z)-Y*.28f,.12f,.245f,8);
  }
  for(int j=0;j<4;j++)for(int k=0;k<4;k++){
   V p=c+step*((j-1.5f)*X+(k-1.5f)*Z)-Y*.09f;
   Disk(214,p,.15f,.385f*step,28);
   Ring(411,p,X*.38f*step,Z*.38f*step,.072f,32);
   Flower(370,p-Y*.036f,X*.30f*step,Z*.30f*step,.15f,5+(j+k)%3,.36f);
   Disk(411,p-Y*.23f,.24f,.28f,16);
  }
 }
 void RoundPanels(){
  for(int j=0;j<24;j++){
   float a=Tau*(j+.5f)/24+SpinAngle;
   float f=.5f/I("rings"),r=Lerp(Outer,Inner,f)*.99f;
   V p=Dir(a)*r+Y*(WellY+F("depth")*f*(2-f)-.48f);
   Disk(214,p,.13f,.52f,24);
   Ring(411,p,Dir(a)*.51f,Side(Dir(a))*.51f,.054f,20);
   Flower(411,p-Y*.025f,Dir(a)*.43f,Side(Dir(a))*.43f,.095f,6,.33f);
  }
 }
}
}
