using UnityEngine;
using System;
using System.Collections.Generic;
using V=UnityEngine.Vector3;
using static UnityEngine.Mathf;
namespace QixiaDesk {
// The table holds independent, solid study models. These are never included in the pavilion export.
internal sealed partial class Forge {
 Forge(){
  fine=true;Begin();Mat(1);
 }
 internal static Mesh Study(int part){
  var f=new Forge();f.Sculpt(part);var b=f.batch;
  var m=new Mesh{name="案头白模 "+part};m.SetVertices(b.vertices);m.SetTriangles(b.faces[1],0);
  m.RecalculateNormals();m.RecalculateBounds();return m;
 }
 void Sculpt(int id){
  void Timber(V c,float w,float h,float depth){
   float trim=Min(.042f,h*.1f);
   Box(1,c,w,h-2*trim,depth);Box(1,c,w-trim*1.36f,h,depth-trim*1.36f);
  }
  void Bucket(V a,float s){
   Timber(a+Y*s*.128f,s*.7f,s*.256f,s*.7f);
   Frustum(1,a+Y*s*.23f,s*.38f,s*.49f,s*.695f,4,PI*.25f);
   Timber(a+Y*s*.67f,s,s*.15f,s);
  }
  switch(id){
   case 0:Timber(Y*.46f,.92f,.92f,.92f);break;
   case 1:Disk(1,O,1.3f,.4f,48);break;
   case 2:{
    var p=new float[42];
    for(int j=0;j<=20;j++){float t=PI*j/20f;p[2*j]=Sin(t);p[2*j+1]=.5f-.5f*Cos(t);}
    Spin(1,O,.49f,.98f,48,p);break;
   }
   case 3:Frustum(1,O,1.28f,.59f,.045f,6,PI/6);break;
   case 4: // Pedestal, tapered shaft and collar.
    Disk(1,O,.17f,.78f,8);
    Spin(1,Y*.16f,.73f,.59f,40,.99f,0,1,.18f,.89f,.28f,.88f,.49f,.68f,.77f,.65f,1);
    Frustum(1,Y*.74f,2.63f,.42f,.38f,40);
    foreach(float h in new[]{.75f,.88f,3.02f,3.23f})Disk(1,Y*h,.08f,.465f,36);
    break;
   case 5: // A single stepped dougong study, with transverse and longitudinal arms.
    Bucket(O,1.16f);
    for(int i=0;i<2;i++){
     float y=.96f+i*.82f,w=1.83f+i*1.42f;
     Timber(Y*y,w,.3f,.48f);Timber(Y*(y+.06f),.45f,.27f,w*.65f);
     for(int j=-1;j<=1;j+=2){
      Beam(1,Pt(j*.17f,y-.29f),Pt(j*(w*.5f-.09f),y-.04f),.45f,.22f);
      Bucket(Pt(j*(w*.5f-.23f),y+.14f),.56f);
      Bucket(Pt(0,y+.19f,j*(w*.325f-.2f)),.48f);
     }
     Timber(Y*(y+.34f),.7f,.4f,.74f);
    }
    Timber(Y*2.49f,3.92f,.36f,.65f);Timber(Y*2.73f,4.08f,.115f,.76f);
    break;
   case 6:
    Spin(1,O,1.02f,1.19f,48,.96f,0,1,.12f,.85f,.18f,.78f,.35f,1,.49f,.8f,.74f,.57f,.8f,.56f,.98f,.7f,1);
    for(int i=0;i<14;i++){
     var v=Dir(Tau*i/14);
     Leaf(1,Y*.68f+v*.84f,Y*.32f-v*.11f,Side(v)*.196f,v*.23f,12);
    }
    Spin(1,Y*1.17f,.76f,1.86f,52,.8f,0,.64f,.14f,.97f,.32f,1,.46f,.92f,.58f,.58f,.79f,.23f,.9f,.04f,1);
    break;
   case 7:{
    // Barrel tiles, closed at the ends, alongside a circular eave end.
    const int samples=16;
    for(int j=-1;j<=1;j++){
     V c=X*(j*.74f);
     Strip(1,1,samples,(i,k)=>c+Pt(-Cos(k*PI/samples)*.355f,.11f+Sin(k*PI/samples)*.38f,1.13f-i*2.26f),.106f);
     V end=c+Pt(0,.067f,-1.16f);
     Stem(1,end,end-Z*.13f,.352f,36);Ring(1,end-Z*.132f,X*.28f,Y*.28f,.04f,32,7);
     Flower(1,end-Z*.16f,-X*.244f,Y*.244f,.079f,7);
    }break;
   }
   case 8:
    for(int j=-1;j<=1;j+=2){
     Timber(Pt(j*1.5f,.84f),.195f,1.68f,.26f);
     Timber(Pt(0,.84f+j*.689f),3.12f,.177f,.257f);
    }
    for(int i=-1;i<=1;i++){
     Ring(1,Pt(i*.91f,.84f),X*.486f,Y*.584f,.071f,4,6);
     Stem(1,Pt(i*.91f,.78f),Pt(i*.91f,.9f),.112f,12);
    }break;
   case 9:
    Timber(Y*.22f,3.3f,.44f,.57f);Timber(Y*.22f,3.98f,.2f,.27f);
    Timber(Y*.53f,2.64f,.19f,.46f);break;
   case 10:
    Disk(1,O,.165f,1.26f,48);Ring(1,Y*.172f,X*1.11f,Z*1.11f,.068f,50,8);
    Flower(1,Y*.2f,X*1.031f,-Z*1.031f,.198f,10);Flower(1,Y*.29f,X*.6f,-Z*.6f,.13f,8);
    Disk(1,Y*.337f,.122f,.17f,28);break;
  }
 }
}
internal sealed partial class PavilionMesh {
 internal bool Showing=>root.gameObject.activeSelf;
 internal void Place(bool show,float angle=0){
  if(Showing!=show)root.gameObject.SetActive(show);
  root.localRotation=Quaternion.Euler(0,angle,0);
 }
 internal void BuildUp(int prior,int stage,float amount){
  foreach(var l in layers.Values){
   int g=l.group;
   bool appear=steps[g]>prior&&steps[g]<=stage;
   float t=appear?SmoothStep(0,1,Clamp01(amount*1.45f-.44f*(steps[g]-prior)/Max(1f,stage-prior))):1;
   l.parent.transform.localPosition=V.up*(l.baseY+(1-t)*5.8f);
   if(appear&&l.visible)l.parent.SetActive(t>.003f);
  }
 }
}
public sealed partial class GardenDesk {
 sealed class StudyPiece {
  internal Transform item;
  internal Renderer renderer;
  internal Mesh shape;
  internal int id;
  internal float ground;
 }
 readonly List<StudyPiece> stones=new List<StudyPiece>();
 static readonly string[] pieceName={"方材","圆柱","圆珠","六棱锥","柱与柱础","斗拱铺作","覆莲宝顶","筒瓦与瓦当","菱格栏芯","榫头与横梁","莲花井心"};
 GameObject studies;
 Material plaster,cast;
 StudyPiece hovering;
 void BuildStudies(){
  if(studies)return;
  studies=Child("营造初稿 · 素胎").gameObject;
  plaster=new Material(Resources.Load<Shader>("GardenDesk/Carved"));
  plaster.SetFloat("_Kind",2);plaster.SetColor("_Tone",new Color(.937f,.915f,.874f));
  cast=new Material(Resources.Load<Shader>("GardenDesk/PaperShadow"));
  void Place(int id,float x,float z,float angle,float scale=1){
   var part=new GameObject(pieceName[id]);var tr=part.transform;tr.SetParent(studies.transform,false);
   var mesh=Forge.Study(id);var b=mesh.bounds;
   tr.localScale=V.one*scale;tr.localRotation=Quaternion.Euler(0,angle,0);
   tr.localPosition=new V(x,-b.min.y*scale,z);part.AddComponent<MeshFilter>().sharedMesh=mesh;
   var rd=part.AddComponent<MeshRenderer>();rd.sharedMaterial=plaster;
   stones.Add(new StudyPiece{item=tr,renderer=rd,id=id,shape=mesh,ground=tr.localPosition.y});
   for(int j=0;j<2;j++){
    var blob=GameObject.CreatePrimitive(PrimitiveType.Quad);
    Destroy(blob.GetComponent<Collider>());blob.name="接触影";blob.GetComponent<MeshRenderer>().sharedMaterial=cast;
    blob.transform.SetParent(studies.transform,false);
    var size=b.size*scale;
    float w=id==5?1.33f*scale:size.x,d=id==5?1.33f*scale:size.z;
    float length=size.y*.29f;
    blob.transform.localPosition=new V(x-j*length*.58f,.004f,z-j*length*.35f);
    blob.transform.localRotation=Quaternion.Euler(90,angle,0);
    blob.transform.localScale=new V(w*1.48f+j*length*2.7f,d*1.5f+j*length*1.5f,1);
   }
  }
  Place(4,-5.03f,2.51f,-10,1.09f);Place(8,-2.62f,3.31f,-18,.85f);
  Place(5,.44f,1.76f,-22,1.19f);Place(6,4.52f,2.07f,11,1.11f);
  Place(9,-3.38f,.29f,19,.95f);Place(1,2.73f,-.25f,4,.84f);
  Place(0,-4.94f,-1.63f,-24,.94f);Place(2,-3.92f,-2.48f,0,.88f);
  Place(7,-1.83f,-2.66f,-21,.97f);Place(10,1.3f,-2.73f,0,1);
  Place(3,4.56f,-1.49f,-22,1.16f);Place(0,3.37f,-2.65f,14,.68f);
 }
 void RemoveStudies(){
  foreach(var p in stones)if(p.shape)Destroy(p.shape);
  stones.Clear();if(plaster)Destroy(plaster);if(cast)Destroy(cast);
 }
 void StudyCamera(){
  cam.transform.SetPositionAndRotation(new V(0,10,-22),Quaternion.LookRotation(new V(0,-10,22)));
  float scale=Min(1,cam.aspect*H/W);
  float fov=2*Atan(Tan(15*Deg2Rad)/scale)*Rad2Deg;
  cam.fieldOfView=fov;
  var proj=Matrix4x4.Perspective(fov,cam.aspect,cam.nearClipPlane,cam.farClipPlane);
  proj.m02=-.296f*Min(1,W/H/cam.aspect);proj.m12=.432f*scale;cam.projectionMatrix=proj;
  background.SetFloat("_Room",0);background.SetFloat("_Turn",0);background.SetFloat("_Rise",0);
  background.SetFloat("_Aspect",cam.aspect);Shader.SetGlobalFloat("_QiRoom",.12f);Shader.SetGlobalFloat("_QiFlash",0);
 }
 void HoverStudy(){
  var ray=cam.ScreenPointToRay(Input.mousePosition);
  StudyPiece next=null;float best=1000;
  foreach(var p in stones){
   var tr=p.item;var r=new Ray(tr.InverseTransformPoint(ray.origin),tr.InverseTransformDirection(ray.direction));
   if(!hideUI&&p.shape.bounds.IntersectRay(r,out float d)&&d*tr.localScale.x<best){next=p;best=d*tr.localScale.x;}
  }
  if(next!=hovering){
   if(hovering!=null)hovering.renderer.SetPropertyBlock(null);
   hovering=next;
   if(hovering!=null){var mark=new MaterialPropertyBlock();mark.SetFloat("_Selected",.67f);hovering.renderer.SetPropertyBlock(mark);}
  }
  foreach(var p in stones){
   var v=p.item.localPosition;v.y=MoveTowards(v.y,p.ground+(hovering==p?.115f:0),Time.unscaledDeltaTime*.81f);
   p.item.localPosition=v;
  }
 }
}
}
