using UnityEngine;
using UnityEngine.Rendering;
using System;
using System.Collections.Generic;
using System.Linq;
using Object=UnityEngine.Object;
using V=UnityEngine.Vector3;
namespace QixiaDesk {
internal sealed partial class PavilionMesh : IDisposable {
 static readonly int[] ids={1,2,3,4,5,7,8,9,10,11,12,13,14,15,16};
 static readonly int[] steps={0,1,2,5,4,3,0,8,7,7,9,9,6,1,9,6,0};
 static readonly string[] names={"","台基与踏步","梁柱","斗拱","额枋彩绘","座栏","","瓦作","椽列","角梁与垂脊","宝顶","风铎","藻井与下架","石栏","匾额与挂饰","井心","展托"};
 readonly Transform root;
 readonly Shader shader;
 readonly Dictionary<int,Material> palette=new Dictionary<int,Material>();
 readonly Dictionary<int,Layer> layers=new Dictionary<int,Layer>();
 readonly Dictionary<string,object> observed=new Dictionary<string,object>();
 readonly HashSet<string> changed=new HashSet<string>();
 readonly MaterialPropertyBlock highlight=new MaterialPropertyBlock();
 internal int triangles,Count,Rebuilt;
 internal Bounds all;
 internal float Radius;
 internal string LastGroups="";
 internal bool Has(int id)=>layers.TryGetValue(id,out var entry)&&entry.visible;
 internal Bounds Part(int id)=>Has(id)?layers[id].bounds:all;
 internal float Lift(int id,float t)=>Mathf.Max(0,steps[id]-1)*t*Mathf.Max(2,all.size.y*.112f);
 internal sealed class Instance {
  public Transform transform; public Mesh geometry; public MeshRenderer renderer; public int[] slots;
 }
 internal sealed class Layer {
  public int group,triangles;
  public HashSet<string> inputs;
  public GameObject parent;
  public readonly List<Instance> pieces=new List<Instance>();
  public readonly List<Mesh> shared=new List<Mesh>();
  public readonly Dictionary<string,List<V>> marks=new Dictionary<string,List<V>>();
  public Bounds bounds;public float baseY;
  public bool visible,fine,merged,preview;
  public float radius;
  public void Destroy(){
   foreach(var mesh in shared)if(mesh)Object.Destroy(mesh);
   if(parent){parent.SetActive(false);Object.Destroy(parent);}
  }
 }
 internal PavilionMesh(Transform parent){
  root=parent;shader=Resources.Load<Shader>("GardenDesk/Carved");
  if(!shader)throw new Exception("缺少木作着色器");
 }
 Material Finish(int key){
  if(!palette.TryGetValue(key,out var material))palette[key]=material=new Material(shader);
  return material;
 }
 void Paint(D design,D colors){
  foreach(var entry in palette){
   int id=entry.Key;Material m=entry.Value;
   string name=id==900?"#421c0e":design.S("p"+id);
   if(name==m.name)continue;
   m.name=name;
   string hex=colors.ContainsKey(name)?colors.S(name):name;
   if(!ColorUtility.TryParseHtmlString(hex,out Color c))c=new Color(.46f,.28f,.16f);
   int kind=0;
   if(name.Contains("铜")||name.Contains("金")||id==225||id==451)kind=1;
   if(name.Contains("石")||name.Contains("铺地")||name.Contains("白玉"))kind=2;
   if(name.Contains("瓦")||name.Contains("釉"))kind=3;
   if(id==371)kind=4;
   m.SetColor("_Tone",c);m.SetFloat("_Kind",kind);m.SetFloat("_Ink",id==225||id==451?1:0);
  }
 }
 static Quaternion Rotation(float radians)=>Quaternion.AngleAxis(-radians*Mathf.Rad2Deg,V.up);
 Layer Create(int id,Forge data,bool fine,bool merge){
  var layer=new Layer{group=id,inputs=data.inputs,fine=fine,merged=merge,parent=new GameObject(names[id])};
  layer.parent.transform.SetParent(root,false);layer.parent.SetActive(false);
  try{
   foreach(var batch in data.batches){
    foreach(var tag in batch.marks){
     if(!layer.marks.TryGetValue(tag.Key,out var points))layer.marks.Add(tag.Key,points=new List<V>());
     foreach(float a in batch.turns)points.Add(Rotation(a)*tag.Value);
    }
    foreach(var p in batch.vertices)layer.radius=Mathf.Max(layer.radius,p.x*p.x+p.z*p.z);
    int n=batch.vertices.Count,count=merge?batch.turns.Count:1;
    int[] slots=batch.faces.Where(p=>p.Value.Count>0).Select(p=>p.Key).ToArray();
    var mats=slots.Select(Finish).ToArray();
    var mesh=new Mesh{name=names[id],indexFormat=n*count>65535?IndexFormat.UInt32:IndexFormat.UInt16};
    layer.shared.Add(mesh);
    if(merge){
     var verts=new V[n*count];
     for(int k=0;k<count;k++){var rot=Rotation(batch.turns[k]);for(int i=0;i<n;i++)verts[k*n+i]=rot*batch.vertices[i];}
     mesh.vertices=verts;
    }else mesh.SetVertices(batch.vertices);
    mesh.subMeshCount=slots.Length;
    for(int j=0;j<slots.Length;j++){
     var src=batch.faces[slots[j]];
     if(count==1)mesh.SetTriangles(src,j,false);
     else{
      var dst=new int[src.Count*count];
      for(int k=0;k<count;k++)for(int i=0;i<src.Count;i++)dst[src.Count*k+i]=src[i]+k*n;
      mesh.SetTriangles(dst,j,false);
     }
    }
    mesh.RecalculateBounds();
    for(int k=0;k<(merge?1:batch.turns.Count);k++){
     var go=new GameObject(names[id]+" · "+layer.pieces.Count);var tr=go.transform;
     tr.SetParent(layer.parent.transform,false);if(!merge)tr.localRotation=Rotation(batch.turns[k]);
     go.AddComponent<MeshFilter>().sharedMesh=mesh;
     var renderer=go.AddComponent<MeshRenderer>();renderer.sharedMaterials=mats;
     renderer.shadowCastingMode=ShadowCastingMode.TwoSided;
     layer.pieces.Add(new Instance{transform=tr,geometry=mesh,renderer=renderer,slots=slots});
    }
   }
   layer.radius=Mathf.Sqrt(layer.radius);layer.triangles=data.cost;return layer;
  }catch{layer.Destroy();throw;}
 }
 static bool Shown(int g,D d,bool workshop){
  if(g==16)return !workshop;
  if(workshop&&d.B("solo")){
   int mode=d.I("layer");
   if(g==3||g==4)return d.B("frame");
   if(g==12||g==15)return true;
   if(mode==3)return false;
   if(mode==2)return g==9||g==10;
   return (mode==0&&g==7)||g==8||g==9||g==10||g==11;
  }
  return g<7||g==13||g==14||d.B("roof");
 }
 static float Anchor(int id,D d){
  if(id==1||id==13||id==16)return 0;
  float deck=d.F("course")*d.I("tiers");
  if(id==2||id==5)return deck;
  float top=deck+d.F("height");
  if(id==3||id==4||id==14)return top-(d.B("bracket")?d.F("stack"):0);
  return top;
 }
 static Bounds TransformBounds(Bounds b,Matrix4x4 mat){
  V e=b.extents;
  V a=mat.MultiplyVector(V.right*e.x),u=mat.MultiplyVector(V.up*e.y),v=mat.MultiplyVector(V.forward*e.z);
  V Abs(V x)=>new V(Mathf.Abs(x.x),Mathf.Abs(x.y),Mathf.Abs(x.z));
  return new Bounds(mat.MultiplyPoint3x4(b.center),2*(Abs(a)+Abs(u)+Abs(v)));
 }
 internal void UpdateModel(D d,Dictionary<string,D> fields,D colors,bool fine,bool workshop,bool dragging){
  if(d.B("p10")&&d.B("bracket")&&d.F("stack")>d.F("height")-.6f){
   d=d.Snapshot();d["stack"]=d.F("height")-.6f;
  }
  changed.Clear();var next=new Dictionary<string,object>(d.Count);
  foreach(var e in d){
   var v=e.Value;next[e.Key]=v;
   if(!observed.TryGetValue(e.Key,out object old)||!Equals(old,v))changed.Add(e.Key);
  }
  foreach(string key in observed.Keys)if(!next.ContainsKey(key))changed.Add(key);
  bool merge=d.B("p9");
  var pending=new Dictionary<int,Layer>();int cost=0;
  try{
   foreach(int id in ids){
    bool preview=dragging&&(id==7||id==8||id==13||id==4||id==12||id==15);
    if(!layers.TryGetValue(id,out var layer)||layer.fine!=fine||layer.merged!=merge||layer.inputs.Overlaps(changed)||layer.preview&&!preview){
     var builder=new Forge(id,d,fields,fine,preview);
     layer=Create(id,builder,fine,merge);layer.preview=preview;pending.Add(id,layer);
    }
    cost+=layer.triangles;
    if(cost>4800000)throw new InvalidOperationException("模型过密，减少阵列数量或切换到流畅模式。");
   }
  }catch{foreach(var l in pending.Values)l.Destroy();throw;}
  foreach(var p in pending){
   if(layers.TryGetValue(p.Key,out var old))old.Destroy();layers[p.Key]=p.Value;
  }
  Rebuilt=pending.Count;LastGroups=string.Join(",",pending.Keys);
  observed.Clear();foreach(var item in next)observed.Add(item.Key,item.Value);
  Paint(d,colors);Count=triangles=0;Radius=0;
  bool first=true;
  foreach(var kv in layers){
   int id=kv.Key;var l=kv.Value;
   l.baseY=Anchor(id,d);l.visible=l.pieces.Count!=0&&Shown(id,d,workshop);
   l.parent.transform.localRotation=Quaternion.Euler(0,-d.F("yaw"),0);
   l.parent.transform.localPosition=V.up*l.baseY;
   if(!l.visible||id==16)continue;
   Count++;triangles+=l.triangles;bool start=true;
   foreach(var piece in l.pieces){
    var box=TransformBounds(piece.geometry.bounds,root.worldToLocalMatrix*piece.transform.localToWorldMatrix);
    if(start)l.bounds=box;else l.bounds.Encapsulate(box);start=false;
   }
   var min=l.bounds.min;var max=l.bounds.max;
   min.x=Mathf.Max(min.x,-l.radius);min.z=Mathf.Max(min.z,-l.radius);
   max.x=Mathf.Min(max.x,l.radius);max.z=Mathf.Min(max.z,l.radius);
   l.bounds.SetMinMax(min,max);
   if(first)all=l.bounds;else all.Encapsulate(l.bounds);first=false;
  }
  if(first)all=new Bounds(V.up*d.F("height"),V.one*d.F("radius")*2);
  Radius=Mathf.Max(all.extents.x,all.extents.z);
 }
 public void Filter(int solo,int phase,float lift,int mark,bool workshop){
  foreach(var pair in layers){
   int g=pair.Key;var layer=pair.Value;
   layer.parent.SetActive(g==16?!workshop:layer.visible&&(solo==0||solo==g)&&(phase==0||steps[g]<=phase));
   layer.parent.transform.localPosition=V.up*(layer.baseY+Lift(g,lift));
   highlight.SetFloat("_Selected",mark==g?1:0);
   highlight.SetFloat("_Medallion",g==15?1:0);
   foreach(var f in layer.pieces)f.renderer.SetPropertyBlock(mark==g||g==15?highlight:null);
  }
 }
 public int Pick(Ray ray){
  float best=float.MaxValue;int which=0;
  var cache=new Dictionary<Mesh,Tuple<V[],int[]>>();
  foreach(var layer in layers.Values)if(layer.parent.activeSelf&&layer.group!=16)foreach(var f in layer.pieces){
   var m=f.geometry;var dir=f.transform.InverseTransformVector(ray.direction);float factor=dir.magnitude;
   var r=new Ray(f.transform.InverseTransformPoint(ray.origin),dir);
   if(!m.bounds.IntersectRay(r,out float start)||start>best*factor)continue;
   if(!cache.TryGetValue(m,out var pair))cache[m]=pair=Tuple.Create(m.vertices,m.triangles);
   var v=pair.Item1;var t=pair.Item2;
   for(int i=0;i<t.Length;i+=3){
    var a=v[t[i]];var b=v[t[i+1]]-a;var c=v[t[i+2]]-a;
    var h=V.Cross(r.direction,c);float det=V.Dot(b,h);if(Mathf.Abs(det)<1e-7f)continue;
    var offset=r.origin-a;float u=V.Dot(offset,h)/det;if(u<0||u>1)continue;
    var q=V.Cross(offset,b);float w=V.Dot(r.direction,q)/det;if(w<0||u+w>1)continue;
    float hit=V.Dot(c,q)/det/factor;
    if(hit>.04f&&hit<best){best=hit;which=layer.group;}
   }
  }
  return which;
 }
 public void Dispose(){
  foreach(var l in layers.Values)l.Destroy();
  foreach(var m in palette.Values)if(m)Object.Destroy(m);
 }
 public static Vector2[] Sample(Vector2[] a,int n){
  var pts=new Vector2[n+1];
  for(int j=0;j<=n;j++){
   float u=(a.Length-1)*j/(float)n;int i=Mathf.Min((int)u,a.Length-2);
   float t=u-i;
   Vector2 p=a[Mathf.Max(0,i-1)],q=a[i],r=a[i+1],s=a[Mathf.Min(i+2,a.Length-1)];
   pts[j]=.5f*((2*q)+(-p+r)*t+(2*p-5*q+4*r-s)*(t*t)+(-p+3*q-3*r+s)*(t*t*t));
  }
  return pts;
 }
}
}
