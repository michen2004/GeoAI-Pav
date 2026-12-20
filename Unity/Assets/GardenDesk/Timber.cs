using UnityEngine;
using System;
using System.Collections.Generic;
using System.Linq;
using V=UnityEngine.Vector3;
using P=UnityEngine.Vector2;
using L=System.Collections.Generic.List<object>;
using static UnityEngine.Mathf;
namespace QixiaDesk {
// Construction units are shared by all trades. X points out of a bay, Z runs along it.
internal sealed partial class Forge {
 readonly D d;
 readonly Dictionary<string,D> catalog;
 internal readonly HashSet<string> inputs=new HashSet<string>();
 internal readonly List<Batch> batches=new List<Batch>();
 readonly bool fine,quick;
 // Cache unit circles for the many small identical sections along rails and eaves.
 static readonly Dictionary<int,P[]> circles=new Dictionary<int,P[]>();
 static P[] Circle(int n){
  if(circles.TryGetValue(n,out var a))return a;
  a=new P[n];for(int i=0;i<n;i++)a[i]=new P(Cos(Tau*i/n),Sin(Tau*i/n));
  if(n<=256)circles[n]=a;return a;
 }
 readonly int group;
 internal int cost;
 static readonly V X=V.right,Y=V.up,Z=V.forward,O=V.zero;
 const float Tau=2*PI;
 static V Pt(float x,float y,float z=0)=>new V(x,y,z);
 static V Dir(float a)=>new V(Cos(a),0,Sin(a));
 static V Side(V v)=>new V(-v.z,0,v.x);
 static V Turn(V v,float a)=>Dir(a)*v.x+Y*v.y+Side(Dir(a))*v.z;
 static float Rad(float a)=>a*Deg2Rad;
 static V Rot(V v,float degrees)=>Turn(v,Rad(degrees));
 static V Mid(V a,V b)=>(a+b)*.5f;
 static float Safe(float f)=>Max(.001f,f);
 static int Auto(int explicitN,float target,int max)=>explicitN>0?explicitN:Clamp(RoundToInt(target),1,max);
 float F(string k){inputs.Add(k);return d.F(k);}
 int I(string k){inputs.Add(k);return d.I(k);}
 bool B(string k){inputs.Add(k);return d.B(k);}
 string S(string k){inputs.Add(k);return d.S(k);}
 object Value(string k){inputs.Add(k);return d[k];}
 static float Num(object x)=>Convert.ToSingle(x);
 V Vec(string k){L a=(L)Value(k);return new V(Num(a[0]),Num(a[2]),Num(a[1]));}
 int N=>I("sides");
 float Half=>PI/N;
 float R=>F("radius");
 float A=>R*Cos(Half);
 float Span=>2*R*Sin(Half);
 float Post=>F("post");
 float Clear=>Max(.15f,Span-Post*1.82f);
 float Deck=>F("course")*I("tiers");
 float Stack=>B("bracket")?F("stack"):0;
 float Eave=>A+F("overhang");
 float Rise=>F("rise");
 int K=>fine?12:7;
 int Round=>quick?9:fine?32:16;
 internal sealed class Batch {
  internal readonly List<V> vertices=new List<V>();
  internal readonly Dictionary<int,List<int>> faces=new Dictionary<int,List<int>>();
  internal readonly List<float> turns=new List<float>();
  internal int count;
  internal readonly Dictionary<string,V> marks=new Dictionary<string,V>();
 }
 Batch batch; List<int> indices;
 int current=-1;
 Matrix4x4 space=Matrix4x4.identity;
 bool mapped;
 void Mark(string name,V point){
  if(!batch.marks.ContainsKey(name))batch.marks.Add(name,mapped?space.MultiplyPoint3x4(point):point);
 }
 void Begin(bool repeat=false,Func<int,bool> test=null,float start=0){
  batch=new Batch();current=-1;
  if(!repeat)batch.turns.Add(start);
  else for(int j=0;j<N;j++)if(test==null||test(j))batch.turns.Add(start-j*Tau/N);
  if(batch.turns.Count>0)batches.Add(batch);
 }
 bool Gate(int j){int n=j+1;return I("gate1")==n||I("gate2")==n||I("gate3")==n||I("gate4")==n;}
 void Mat(int id){
  if(current==id)return;current=id;
  if(!batch.faces.TryGetValue(id,out indices))batch.faces[id]=indices=new List<int>();
 }
 int Push(V v){
  int i=batch.vertices.Count;
  if(i>=1050000)throw new InvalidOperationException("单组几何过密，请减少分段、重复数或曲线采样。");
  batch.vertices.Add(mapped?space.MultiplyPoint3x4(v):v);return i;
 }
 void Tri(int i,int j,int k){
  if(i==j||i==k||j==k)return;
  indices.Add(i);indices.Add(j);indices.Add(k);batch.count++;
  cost+=batch.turns.Count;
  if(cost>3600000)throw new InvalidOperationException("阵列面数过多，请减少重复数或采样。");
 }
 void Q(int a,int b,int c,int e){Tri(a,b,c);Tri(c,e,a);}
 void Face(V a,V b,V c,V e){Q(Push(a),Push(b),Push(c),Push(e));}
 void Map(V centre,V offset,V rotation,V scale,Action fn){
  var old=space;bool previous=mapped;
  space=space*Matrix4x4.TRS(centre+offset,Quaternion.Euler(-rotation),scale)*Matrix4x4.Translate(-centre);
  mapped=true;try{fn();}finally{space=old;mapped=previous;}
 }
 void Adjust(V p,int id,Action build)=>Map(p,Vec("p"+id),Vec("p"+(id+1)),Vec("p"+(id+2)),build);
 // Oriented box. Axis vectors are half-extents, including shear on ramp panels.
 void Block(int mat,V c,V x,V y,V z){
  Mat(mat);if(V.Dot(V.Cross(x,y),z)<0)z=-z;
  int a=Push(c-x-y-z),b=Push(c+x-y-z),u=Push(c+x+y-z),e=Push(c-x+y-z);
  int h=Push(c-x-y+z),i=Push(c+x-y+z),j=Push(c+x+y+z),k=Push(c-x+y+z);
  Q(a,e,u,b);Q(h,i,j,k);Q(a,b,i,h);Q(e,k,j,u);Q(a,h,k,e);Q(b,u,j,i);
 }
 void Box(int mat,V c,float width,float height,float length)=>Block(mat,c,X*width*.5f,Y*height*.5f,Z*length*.5f);
 void Beam(int mat,V a,V b,float width,float height){
  V v=b-a;if(v.sqrMagnitude<1e-10f)return;
  V side=V.Cross(v,Y).normalized;if(side.sqrMagnitude<.5f)side=X;
  Block(mat,Mid(a,b),side*(width*.5f),V.Cross(side,v).normalized*(height*.5f),v*.5f);
 }
 void Frustum(int mat,V foot,float height,float bottom,float top,int n=12,float angle=0){
  if(height<=.00001f)return;
  Mat(mat);int a=Push(foot),b=Push(foot+Y*height);
  for(int i=0;i<n;i++){var v=Dir(angle+i*Tau/n);Push(foot+bottom*v);Push(foot+Y*height+top*v);}
  for(int i=0;i<n;i++){
   int s=b+1+2*i,t=b+1+2*((i+1)%n);Q(s,s+1,t+1,t);
   if(bottom>.0001f)Tri(a,s,t);if(top>.0001f)Tri(b,t+1,s+1);
  }
 }
 void Disk(int mat,V foot,float h,float r,int n=16)=>Frustum(mat,foot,h,r,r,n);
 void Stem(int mat,V a,V b,float radius,int n=6){
  if((b-a).sqrMagnitude<1e-9f)return;
  Tube(mat,new[]{a,b},radius,n);
 }
 void Tube(int mat,IList<V> line,float r,int n=5,bool loop=false){
  if(line.Count<2||r<=0)return;
  if(quick)n=Min(n,4);
  Mat(mat);var axis=O;int first=batch.vertices.Count;var circle=Circle(n);
  for(int i=0;i<line.Count;i++){
   var dir=(line[i+1<line.Count?i+1:loop?0:i]-line[i>0?i-1:loop?line.Count-1:i]).normalized;
   if(dir.sqrMagnitude<.5f)dir=Y;
   var second=V.Cross(axis,dir).normalized;
   if(second.sqrMagnitude<.5f)second=V.Cross(Abs(dir.y)<.94f?Y:Z,dir).normalized;
   axis=V.Cross(dir,second);
   axis*=r;second*=r;for(int j=0;j<n;j++){var p=circle[j];Push(line[i]+axis*p.x+second*p.y);}axis/=r;
  }
  for(int i=0;i<line.Count-(loop?0:1);i++){
   int a=first+i*n,b=first+(i+1)%line.Count*n;
   for(int j=0;j<n;j++){int k=(j+1)%n;Q(a+j,b+j,b+k,a+k);}
  }
  if(!loop)for(int j=1;j<n-1;j++){
   int a=first+(line.Count-1)*n;Tri(first,first+j,first+j+1);Tri(a,a+j+1,a+j);
  }
 }
 void Ring(int m,V c,V u,V v,float r,int n=16,int sides=5){
  V[] pts=new V[n];for(int j=0;j<n;j++)pts[j]=c+u*Cos(j*Tau/n)+v*Sin(j*Tau/n);
  Tube(m,pts,r,sides,true);
 }
 void Leaf(int m,V c,V a,V b,V bulge,int n=8){
  Mat(m);if(quick)n=Min(n,3);
  int start=Push(c-a);
  for(int j=1;j<n;j++){
   float t=(float)j/n;V mid=c+a*(2*t-1),w=b*(Sin(PI*t)*(.68f+.58f*t));
   Push(mid+w);Push(mid+bulge*Sin(PI*t));Push(mid-w);
  }
  int end=Push(c+a);
  for(int i=0;i<2;i++){Tri(start,start+1+i,start+2+i);Tri(end,end-2+i,end-3+i);}
  for(int j=1;j<n-1;j++){int p=start+1+(j-1)*3;Q(p,p+3,p+4,p+1);Q(p+1,p+4,p+5,p+2);}
 }
 void Flower(int m,V c,V x,V y,float depth,int count,float spread=.26f){
  for(int j=0;j<count;j++){
   float a=Tau*j/count;var v=x*Cos(a)+y*Sin(a);var w=y*Cos(a)-x*Sin(a);
   Leaf(m,c+v*.49f,v*.51f,w*spread,V.Cross(x,y).normalized*depth,6);
  }
 }
 void Spin(int m,V centre,float width,float h,int n,params float[] profile){
  Mat(m);int len=profile.Length/2,first=batch.vertices.Count;
  for(int k=0;k<n;k++){
   V v=Dir(Tau*k/n)*width;
   for(int i=0;i<len;i++)Push(centre+v*profile[2*i]+Y*(h*profile[2*i+1]));
  }
  for(int k=0;k<n;k++){
   int a=first+k*len,b=first+((k+1)%n)*len;
   for(int i=1;i<len;i++)Q(a+i-1,a+i,b+i,b+i-1);
  }
  for(int i=1;i<n-1;i++){
   int a=first+len-1;Tri(first,first+len*i,first+len*(i+1));Tri(a,a+len*(i+1),a+len*i);
  }
 }
 static P Pair(L a,int i)=>new P(Num(a[i]),Num(a[i+1]));
 static P Cubic(P p,P a,P b,P q,float t){
  float u=1-t;return p*(u*u*u)+3*a*(t*u*u)+3*b*(t*t*u)+q*(t*t*t);
 }
 readonly Dictionary<string,List<P[]>> paths=new Dictionary<string,List<P[]>>();
 List<P[]> Paths(string key,int resolution=0){
  if(paths.TryGetValue(key,out var saved))return saved;
  var result=new List<P[]>();var strokes=(L)(Value(key)??catalog[key]["drawing"]);
  foreach(L s in strokes){
   var knots=(L)s[1];int count=knots.Count,edges=(bool)s[0]?count:count-1;
   int n=resolution>0?Max(1,CeilToInt((float)resolution/edges)):(fine?8:4);
   if(!fine)n=Min(quick?2:9,n);
   var points=new P[n*edges+1];
   for(int i=0;i<edges;i++){
    var a=(L)knots[i];var b=(L)knots[(i+1)%count];
    var p=Pair(a,0);var q=Pair(a,4);var r=Pair(b,2);var end=Pair(b,0);
    for(int j=0;j<=n;j++)points[i*n+j]=Cubic(p,q,r,end,(float)j/n);
   }
   result.Add(points);
  }
  paths[key]=result;return result;
 }
 static void Limits(IEnumerable<P[]> paths,out P low,out P high){
  low=P.one*100000;high=-low;
  foreach(var row in paths)foreach(P p in row){low=P.Min(low,p);high=P.Max(high,p);}
 }
 P[] Handles(int id,int n){
  P Read(int k){var p=Vec("p"+(id+k));return new P(p.x,p.y);}
  var a=Read(0);var b=Read(1);var c=Read(2);var e=Read(3);
  P[] row=new P[n+1];for(int i=0;i<=n;i++)row[i]=Cubic(a,b,c,e,(float)i/n);return row;
 }
 void Profile(int m,V foot,float r,float h,int sides,P[] curve){
  float width=.0001f,y0=float.MaxValue,y1=float.MinValue;
  foreach(var p in curve){width=Max(width,Abs(p.x));y0=Min(y0,p.y);y1=Max(y1,p.y);}
  var profile=new float[curve.Length*2];
  for(int j=0;j<curve.Length;j++){
   P p=curve[curve[0].y>curve[curve.Length-1].y?curve.Length-1-j:j];
   profile[2*j]=Abs(p.x)/width;profile[2*j+1]=(p.y-y0)/Safe(y1-y0);
  }
  Spin(m,foot,r,h,sides,profile);
 }
 void Trace(int m,IEnumerable<P[]> curves,V c,V u,V v,float radius,bool mirror=false,bool pair=false,bool ratio=false){
  Limits(curves,out var lo,out var hi);
  var mid=Mid(Pt(lo.x,lo.y),Pt(hi.x,hi.y));
  float dx=mirror?Max(Abs(lo.x),Abs(hi.x)):Abs(hi.x-lo.x)*.5f;
  float dy=pair?Max(Abs(lo.y),Abs(hi.y)):Abs(hi.y-lo.y)*.5f;
  u/=Safe(dx);v/=Safe(dy);
  if(ratio){float s=Min(u.magnitude,v.magnitude);u=u.normalized*s;v=v.normalized*s;}
  foreach(var path in curves){
   for(int i=0;i<=(mirror?1:0);i++)for(int k=0;k<=(pair?1:0);k++){
    V[] row=new V[path.Length];int j=0;
    foreach(var p in path)row[j++]=c+u*((p.x-(mirror?0:mid.x))*(1-2*i))+v*((p.y-(pair?0:mid.y))*(1-2*k));
    Tube(m,row,radius,fine?7:4);
   }
  }
 }
 internal Forge(int id,D values,Dictionary<string,D> fields,bool quality,bool preview){
  group=id;d=values;catalog=fields;fine=quality&&!preview;quick=preview;
  if(!FieldDetail(id))switch(id){
   case 1:Base();break;case 2:Columns();break;case 3:Brackets();break;case 4:Lintels();break;
   case 5:Seating();break;case 7:Tiles();break;case 8:Rafters();break;case 9:Hips();break;
   case 10:Finial();break;case 11:Bells();break;case 12:Ceiling();break;case 13:Railings();break;
   case 14:Signs();break;case 15:Heart();break;case 16:Stand();break;
  }
  batches.RemoveAll(b=>b.count==0);
 }
}
}
