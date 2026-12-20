using UnityEngine;
using static UnityEngine.Mathf;
using V=UnityEngine.Vector3;

namespace QixiaDesk {
internal sealed partial class Forge {
 // All views, saved designs and exports use these same geometry paths.
 int Form=>I("roofForm");
 float Lip=>Min(F("p11"),Rise-.52f);
 float PitchHeight=>Rise-Lip;
 int VentCount=>I("ventSides")==0?N:I("ventSides");
 float PorchAzimuth{
  get{for(int k=1;k<=4;k++){int gate=I("gate"+k);if(gate>0&&gate<=N)return -(gate-1)*Tau/N;}return 0;}
 }
 float PorchEnd=>Eave+F("porchReach");
 float PorchPost=>Max(A+.6f,PorchEnd-Min(2.15f,.32f*F("porchReach")));
 float PorchHalf=>Span*.5f*F("porchWidth");
 float FrontPostOffset=>PorchHalf*.79f;
 float PorchRidge=>Lip+PitchHeight*F("porchHeight");
 bool FieldDetail(int id){
  if(id==2){
   Columns();
   if(B("latticeDoors"))Screens();
   if(B("roof")&&(Form==2||Form==3||B("cornerTies")))FieldBays();
   return true;
  }
  if(id==12||id==15){
   if(Form==2)return true;
   if(B("ceiling")&&I("style")==12&&B("flowerPanel")){
    if(id==12)FlowerPanels();return true;
   }
   if(id==12&&B("ceiling")&&I("style")==9&&B("roundFlowers")){Ceiling();RoundPanels();return true;}
  }
  if(id<7||id>11)return false;
  int form=Form;
  if(id==10){
   if(form==2)return true;
   if(I("tipType")<7)return false;
   if(B("tip"))FieldCrown(I("tipType"));
   return true;
  }
  if(form==0)return false;
  if(id==11){
   if(B("wind"))FieldBells();
   return true;
  }
  Begin();
  if(form==1)DoubleEaves();
  if(form==2)WellOpening();
  if(form==3)PondCanopy();
  return true;
 }
 int BayCols=>Clamp(Auto(I("tileCols"),2*Eave*Tan(Half)/Max(.05f,F("p184")),96),2,quick?12:96);
 // Tile paths, rafters, ridge lines and the timber lining sample a single surface.
 void FieldSlope(System.Func<float,float,V> at,int cols,bool border=false,bool ridge=false){
  int rows=Min(I("tileRows"),quick?5:48);
  int trim=border?Min(I("borderRows"),rows):0;
  if(group==9){
   if(!ridge)return;
   bool show=B("ridgeOn");float w=F("p149");
   Mark("角梁",at(.58f,0));
   for(int i=0;i<rows;i++){
    var a=at((float)i/rows,0);var b=at((i+1f)/rows,0);
    Beam(213,a-Y*(.26f+w*.46f),b-Y*(.26f+w*.46f),w,w);
    if(show)Stem(219,a+Y*.17f,b+Y*.17f,F("p147")*.31f,8);
   }
   return;
  }
  if(group==8){
   if(B("p153")){
    Mark("椽列",at(.66f,.41f)-Y*.45f);
    int n=Clamp(I("p150")==0?RoundToInt((at(1,0)-at(1,1)).magnitude):I("p150"),2,64);
    if(!ridge)n=Max(4,cols/2);
    for(int j=0;j<n;j++){
     float u=(j+.5f)/n;
     for(int i=0;i<rows;i++){
      float a=(float)i/rows,b=(i+1f)/rows;
      V drop=Y*(.26f+F("p152")*.46f);
      Beam(211,at(a,u)-drop,at(b,u)-drop,F("p151")*Lerp(.36f,1,b),F("p152"));
     }
    }
   }
   if(B("eave"))for(int j=0;j<cols;j++){
    V a=at(1,(float)j/cols),b=at(1,(j+1f)/cols);
    Beam(226,a-Y*.41f,b-Y*.41f,.35f,.47f);
    Beam(215,a-Y*.64f,b-Y*.64f,.36f,.055f);
   }
   return;
  }
  bool pan=B("tile")&&B("p198"),cap=B("tile")&&B("p199"),back=B("p182");
  float gauge=Clamp(F("p188")*.52f,.055f,.27f);
  for(int k=0;k<rows;k++){
   float t=(float)k/rows,b=(k+1f)/rows;
   for(int j=0;j<cols;j++){
    float u=(float)j/cols,v=(j+1f)/cols;
    V a=at(t,u),c=at(b,u),e=at(t,v),f=at(b,v);
    bool edge=trim>0&&(k>=rows-trim||j==0||j==cols-1);
    if(back){
     Mat(213);V dy=Y*.28f,top=Y*.05f;
     Face(a-dy,e-dy,f-dy,c-dy);Face(a-top,c-top,f-top,e-top);
     if(k==0)Face(a-dy,a-top,e-top,e-dy);
     if(k==rows-1)Face(c-dy,f-dy,f-top,c-top);
    }
    if(pan){
     Mat(edge?219:218);V up=Y*F("p190");
     Face(a,c+up,f+up,e);Face(c,c+up,f+up,f);
    }
    if(cap&&(j>0||!ridge)){
     float size=Min(gauge,(f-c).magnitude*.4f);
     Stem(edge?219:217,a,c+Y*F("p190"),size,quick?4:7);
     if(k==rows-1&&B("p185"))Stem(219,c,c+(c-a).normalized*.2f,size*1.35f,8);
    }
   }
  }
 }
 float LowerEdge=>Eave+Eave*F("crossReach");
 float LowerKick=>Clamp(F("kick"),-PitchHeight*.25f,PitchHeight*.31f);
 void DoubleEaves(){
  float a=Eave,b=LowerEdge,half=a*Tan(Half);
  float upper=a*F("upperRadius"),band=PitchHeight*F("drumRatio");
  float wall=Min(upper*.76f,a*.76f),low=Lip+(PitchHeight-band)*.47f,high=low+band;
  float s=Min(1,band/2.25f,wall*.22f);
  for(int i=0;i<N;i++){
   float angle=i*Tau/N;
   V[] corners={Pt(a,0,-half),Pt(b,0,-half),Pt(b,0,half),Pt(a,0,half)};
   for(int j=0;j<3;j++){
    if(j!=1&&b-a<.001f)continue;
    V l=Turn(corners[j],angle),r=Turn(corners[j+1],angle);
    FieldSlope((t,u)=>{
     V edge=V.Lerp(l,r,u);
     float up=j==1?Pow(2*u-1,2):j==0?u:1-u;
     return V.Lerp(edge.normalized*wall,edge,t)+Y*(Lip+(low-Lip)*(1-t)*(1-t)+up*t*t*LowerKick);
    },j==1?BayCols:Max(2,RoundToInt(BayCols*(b-a)/(2*half))),false,true);
   }
  }
  if(group==8){
   int n=Max(24,4*N);
   Disk(210,Y*(low-.3f*s),band+.32f*s,wall,96);
   Mark("上架桁枋",Y*low+X*wall);
   for(int j=0;j<n;j++){
    V v=Dir(j*Tau/n);
    Stem(226,v*wall+Y*low,v*wall+Y*high,.19f*s);
    Beam(226,v*wall+Y*(high-.65f*s),v*upper*.9f+Y*(high-.47f*s),.53f*s,.43f*s);
   }
   foreach(float f in new[]{0f,.74f,.94f})Disk(214,Y*(low+f*band-.09f*s),.24f*s,wall+.24f*s,96);
  }
  FieldSlope((t,u)=>Dir(u*Tau)*Lerp(Min(.4f,.04f*upper),upper,t)+Y*Lerp(high,Rise,Pow(1-t,1.6f)),Clamp(BayCols*N,24,240));
  if(group==8){
   Disk(219,Y*(Rise-.32f),.4f,Min(.9f,upper*.21f),40);
   RoofSeats(a,wall,low,b);
  }
 }
 // A square corner post can be below a flat octagonal eave.
 // Reserve the projection of the bracket before converting apothem to radius.
 float VentRadius{
  get{
   float reach=B("bracket")&&B("p113")?Min(F("jump")*F("overhang")*.72f,B("p10")?Span*.42f:1000):0;
   return Max(Eave,R+reach+Max(.68f,F("arm")))/Cos(PI/VentCount);
  }
 }
 void RoofSeats(float baseRadius,float start,float peak,float end){
  if(!B("p154"))return;
  for(int i=0;i<N;i++){
   V dir=Dir(i*Tau/N);
   float foot=Min(baseRadius,Max(A,start)),t=Clamp01((foot-start)/Safe(end-start));
   float y=Lip+(peak-Lip)*Pow(1-t,Form==1?2f:1.55f);
   V a=dir*A+Y*.2f,b=dir*foot+Y*(y-.36f),side=Side(dir)*Span*.5f;
   Beam(288,a-side,a+side,.86f,.64f);
   Beam(211,a,b,.81f,.71f);
   Beam(211,b-side*.4f,b+side*.4f,.53f,.45f);
  }
 }
 void WellOpening(){
  int n=VentCount;float outer=VentRadius,inner=outer*F("ventRatio");
  for(int j=0;j<n;j++){
   V a=Dir((j-.5f)*Tau/n),b=Dir((j+.5f)*Tau/n);
   FieldSlope((t,u)=>V.Lerp(a,b,u)*Lerp(inner,outer,t)+Y*(Lip+PitchHeight*Pow(1-t,1.65f)+LowerKick*t*t*Pow(u*2-1,2)),BayCols,false,true);
   if(group!=8)continue;
   Beam(219,a*inner+Y*Rise,b*inner+Y*Rise,Min(.55f,inner*.26f),.86f);
   float seat=Lerp(inner,outer,.78f);
   Beam(211,a*seat+Y*.25f,b*seat+Y*.25f,.68f,.91f);
   V v=Dir(j*Tau/n);float radius=seat*Cos(PI/n);
   Beam(211,v*radius,v*radius+Y*(Lip+Pow(.22f,1.65f)*PitchHeight-.32f),.48f,.52f);
   Beam(211,v*Min(A,radius)+Y*.25f,v*radius+Y*.25f,.61f,.66f);
   Mark("天井",a*inner+Y*Rise);
  }
 }
 void PondCanopy(){
  for(int j=0;j<N;j++){
   float angle=j*Tau/N;
   FieldSlope((t,u)=>Turn(Pt(1,0,(2*u-1)*Tan(Half)),angle)*Lerp(.38f,Eave,t)+Y*(Lip+PitchHeight*Pow(1-t,1.55f)+LowerKick*t*t*Pow(u*2-1,2)),BayCols,true,true);
  }
  float end=PorchEnd,half=PorchHalf,baseX=Eave*(1-Pow(F("porchHeight"),1/1.55f));
  V Point(float x,float y,float z=0)=>Turn(Pt(x,y,z),PorchAzimuth);
  for(int i=-1;i<=1;i+=2){
   V At(float t,float u)=>Point(Lerp(baseX,end,u),Lip+(PorchRidge-Lip)*Pow(1-t,1.55f)+.48f*LowerKick*t*t,i*t*half);
   FieldSlope(At,BayCols,true);
   if(group!=8)continue;
   for(int j=0;j<12;j++){
    V l=At(j/12f,1),r=At((j+1)/12f,1);
    Beam(211,l,r,.51f,.71f);
    Beam(219,l+Y*.28f,r+Y*.28f,.6f,.18f);
    Mat(210);Face(l,r,r-Y*(r.y-.34f),l-Y*(l.y-.34f));
   }
   V c=Point(PorchPost,0,i*FrontPostOffset);
   Box(226,c+Y*.57f,1.32f,1.17f,1.32f);
   Beam(211,c,Point(A,0,i*FrontPostOffset),.88f,1.16f);
  }
  if(group==8){
   Disk(219,Y*(Rise-.34f),.46f,.65f,32);
   RoofSeats(Eave,.38f,Rise,Eave);
   Beam(211,Point(PorchPost,0,-FrontPostOffset),Point(PorchPost,0,FrontPostOffset),1,1.8f);
   Beam(211,Point(end,.34f,-half),Point(end,.34f,half),.61f,.6f);
   Beam(211,Point(PorchPost,0),Point(PorchPost,PorchRidge),.48f,.48f);
  }
  if(group==9&&B("ridgeOn"))Beam(219,Point(baseX,PorchRidge+.1f),Point(end+.35f,PorchRidge+.1f),.51f,.51f);
 }
 void Screens(){
  float h=Max(.25f,F("height")-Stack-.61f),w=Clear/10;
  for(int bay=0;bay<N;bay++){
   Begin(false,null,-bay*Tau/N);
   for(int j=0;j<10;j++){
   if(Gate(bay)&&j>=3&&j<=6)continue;
   V b=X*(A-.12f)+Z*((j-4.5f)*w);
   Box(210,b+Y*h*.5f,.24f,h,w);
   Box(211,b+X*.16f+Y*h*.5f-Z*(w*.5f),.18f,h,.14f);
   Box(213,b+X*.135f+Y*h*.65f,.12f,h*.53f,w*.81f);
   for(int k=-2;k<=2;k++)Box(210,b+X*.22f+Y*h*.65f+Z*k*w*.15f,.12f,h*.53f,w*.059f);
   for(int k=-6;k<=6;k++)Box(210,b+X*.24f+Y*h*(.65f+k*.035f),.1f,.086f,w*.82f);
   }
  }
 }
 void FieldBays(){
  float h=F("height");
  if(Form==3){
   Begin(false,null,PorchAzimuth);
   float post=Min(1.1f,Post*1.4f,FrontPostOffset*.66f);
   for(int i=-1;i<=1;i+=2){
    var foot=Pt(PorchPost,0,i*FrontPostOffset);
    Box(210,foot+Y*h*.5f,post,h,post);
    Box(221,foot+Y*.48f,post*1.36f,.96f,post*1.36f);
   }
  }
  if(Form==2||B("cornerTies")){
   Begin(true);
   Beam(211,Pt(A,h-.8f,Span*.17f),Pt(A,h-.8f,Span*.5f),.88f,1);
   Beam(211,Pt(A,h-.8f,Span*.17f),Turn(Pt(A,h-.8f,-Span*.17f),2*Half),.91f,1);
  }
 }
 void FieldBells(){
  int count=Form==2?VentCount:N;
  Begin();
  float s=F("p138");
  for(int j=0;j<count;j++){
   V c=Form==2?Dir(Tau*(j+.5f)/count)*VentRadius:
      Turn(Pt(Form==1?LowerEdge:Eave,0,Eave*Tan(Half)),j*Tau/N);
   c+=Y*(Lip+LowerKick-.51f);
   Stem(215,c,c-Y*.56f*s,.036f*s);
   Spin(229,c-Y*1.26f*s,.42f*s,.76f*s,12,1,0,.95f,.12f,.6f,.38f,.5f,.85f,.15f,1);
   Stem(215,c-Y*1.2f*s,c-Y*1.71f*s,.043f*s);
  }
 }
 void FieldCrown(int type){
  Begin();
  V a=Y*(Rise+(Form==0?F("p187")+F("p203")+.14f:0));
  float s=F("tipScale");
  Mark("宝顶",a+Y*s*1.5f);
  Adjust(a,177,()=>Map(O,a,O,V.one*s,()=>{
   V basePoint=-Y*.15f;
   if(B("p164")){
    Spin(219,basePoint,1.42f,.74f,32,1,0,.95f,.42f,.76f,.79f,.71f,1);
    int count=I("p163");
    for(int j=0;j<count;j++){
     var dir=Dir(Tau*j/count);
     Leaf(218,basePoint+Y*.35f+dir*1.27f,Y*.32f-dir*.17f,Side(dir)*3.9f/count,dir*.18f);
    }
    basePoint+=Y*.68f;
   }
   CrownBody(type,basePoint);
  }));
 }
 void CrownBody(int type,V a){
  if(type==8){
   Mark("华盖",a+Y*3.2f);
   Spin(226,a,1.63f,3,48,1,0,.98f,.14f,.53f,.28f,.76f,.47f,.7f,.65f,.38f,.83f,.51f,1);
   for(int i=0;i<4;i++)Disk(216,a+Y*(i*.86f+.16f),.12f,i==0?1.68f:i==3?.75f:1.21f,48);
   Spin(216,a+Y*2.94f,2,1.31f,48,.97f,0,1,.17f,.77f,.34f,.48f,.59f,.19f,1);
   for(int j=0;j<16;j++)Disk(216,a+Dir(Tau*j/16)*1.9f+Y*2.63f,.48f,.09f,8);
   Spin(216,a+Y*4.17f,.35f,.75f,32,.8f,0,1,.42f,.84f,.8f,.02f,1);
  }else{
   float r=type==7?1.42f:1.03f;
   Mark("圆珠",a+Y*(1+r));
   Spin(219,a,r,1.05f,40,1,0,1,.26f,.55f,.47f,.48f,.91f,.64f,1);
   Disk(216,a+Y*.89f,.19f,r*.79f,48);
   Spin(231,a+Y*.99f,r,r*1.87f,48,.38f,0,.68f,.09f,.87f,.23f,.98f,.38f,1,.5f,.97f,.64f,.84f,.78f,.63f,.91f,.32f,.98f,.01f,1);
  }
 }
 void FlowerPanels(){
  Begin();
  int cells=Clamp(I("ribs"),1,18);
  float y=EyeY,side=Outer*1.414214f,step=side/cells,bar=Min(.23f*step,F("p400"));
  V c=Y*y;
  Mark("支条",c+X*.4f*side);
  if(B("back"))Box(412,c+Y*.13f,side,.24f,side);
  for(int j=0;j<=cells;j++){
   float at=j*step-side*.5f;
   Box(413,c+X*at,bar,.42f,side+bar);
   Box(413,c+Z*at,side+bar,.42f,bar);
   if(B("stud"))for(int i=0;i<=cells;i++)Disk(411,c+X*at+Z*(step*i-side*.5f)-Y*.28f,.12f,bar*.73f,8);
  }
  if(!B("back"))return;
  for(int j=0;j<cells;j++)for(int k=0;k<cells;k++){
   V p=c+step*((j+.5f-cells*.5f)*X+(k+.5f-cells*.5f)*Z)-Y*.09f;
   Disk(214,p,.15f,.385f*step,28);
   Ring(411,p,X*.38f*step,Z*.38f*step,Min(.072f,step*.035f),32);
   Flower(370,p-Y*.036f,X*.30f*step,Z*.30f*step,.15f,5+(j+k)%3,.36f);
   Disk(411,p-Y*.23f,.24f,step*.08f,16);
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
