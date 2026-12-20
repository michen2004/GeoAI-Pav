using System;
using System.Collections.Generic;
using System.IO;
using System.Text;
using UnityEngine;
using L=System.Collections.Generic.List<object>;
namespace QixiaDesk {
internal sealed partial class PavilionMesh {
 // Keep shared bays instanced. Model coordinates are independent of camera and exploded view.
 internal void SaveGLB(string file){
  var nodes=new L();var roots=new L();var meshes=new L();var materials=new L();
  var views=new L();var accessors=new L();
  var matIds=new Dictionary<int,int>();var meshIds=new Dictionary<Mesh,int>();
  int Mat(int slot){
   if(matIds.TryGetValue(slot,out var id))return id;
   var m=palette[slot];Color c=m.GetColor("_Tone").linear;
   bool metal=m.GetFloat("_Kind")==1;
   id=materials.Count;matIds.Add(slot,id);
   materials.Add(new D{{"name",m.name},{"doubleSided",true},{"pbrMetallicRoughness",
     new D{{"baseColorFactor",new L{c.r,c.g,c.b,1}},{"metallicFactor",metal?.65f:0},{"roughnessFactor",metal?.36f:.7f}}}});
   return id;
  }
  using(var buffer=new MemoryStream())
  using(var bin=new BinaryWriter(buffer)){
   int Access(int count,bool vertex,Bounds b=default){
    var a=new D{{"bufferView",views.Count},{"count",count},{"type",vertex?"VEC3":"SCALAR"},{"componentType",vertex?5126:5125}};
    views.Add(new D{{"buffer",0},{"byteOffset",buffer.Position},{"byteLength",count*(vertex?12:4)},{"target",vertex?34962:34963}});
    if(vertex){a["min"]=new L{b.min.x,b.min.y,-b.max.z};a["max"]=new L{b.max.x,b.max.y,-b.min.z};}
    accessors.Add(a);return accessors.Count-1;
   }
   int WriteMesh(Instance part){
    var m=part.geometry;
    if(meshIds.TryGetValue(m,out int id))return id;
    var primitives=new L();int pos=Access(m.vertexCount,true,m.bounds);
    foreach(var v in m.vertices){bin.Write(v.x);bin.Write(v.y);bin.Write(-v.z);}
    for(int j=0;j<m.subMeshCount;j++){
     var tri=m.GetTriangles(j);int idx=Access(tri.Length,false);
     for(int k=0;k<tri.Length;k+=3){bin.Write(tri[k]);bin.Write(tri[k+2]);bin.Write(tri[k+1]);}
     primitives.Add(new D{{"attributes",new D{{"POSITION",pos}}},{"indices",idx},{"material",Mat(part.slots[j])}});
    }
    id=meshes.Count;meshes.Add(new D{{"name",m.name},{"primitives",primitives}});meshIds.Add(m,id);return id;
   }
   foreach(var layer in layers.Values){
    if(!layer.visible||layer.group==16||layer.pieces.Count==0)continue;
    var children=new L();roots.Add(nodes.Count);
    nodes.Add(new D{{"name",names[layer.group]},{"children",children},{"translation",new L{0,layer.baseY,0}}});
    foreach(var part in layer.pieces){
     var q=layer.parent.transform.localRotation*part.transform.localRotation;
     children.Add(nodes.Count);
     nodes.Add(new D{{"mesh",WriteMesh(part)},{"name",part.transform.name},{"rotation",new L{-q.x,-q.y,q.z,q.w}}});
    }
   }
   if(roots.Count==0)throw new InvalidOperationException("当前设计没有可导出的构件");
   var json=new D{{"asset",new D{{"version","2.0"},{"generator","Qixia / Unity"}}},{"scene",0},
    {"scenes",new L{new D{{"nodes",roots}}}},{"nodes",nodes},{"meshes",meshes},{"materials",materials},
    {"bufferViews",views},{"accessors",accessors},{"buffers",new L{new D{{"byteLength",buffer.Length}}}}};
   byte[] data=Encoding.UTF8.GetBytes(D.Json(json));int size=(data.Length+3)&~3;
   using(var w=new BinaryWriter(File.Open(file,FileMode.CreateNew))){
    w.Write(0x46546C67);w.Write(2);w.Write((int)buffer.Length+size+28);
    w.Write(size);w.Write(0x4E4F534A);w.Write(data);for(int i=data.Length;i<size;i++)w.Write((byte)32);
    w.Write((int)buffer.Length);w.Write(0x004E4942);buffer.WriteTo(w.BaseStream);
   }
  }
 }
}
}
