using UnityEngine;
using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using V=UnityEngine.Vector3;
using static UnityEngine.Mathf;
namespace QixiaDesk {
internal sealed partial class Forge {
 void Signs(){
  if(B("plaque")){
   Begin(true,Gate);
   float w=Span*F("p348"),h=F("p349");
   V c=X*(A+.63f+F("p351"))+Y*(F("p352")-F("p51")*.6f);
   int style=I("plaqueType");
   if(style==3){
    Box(373,c,.4f,h,w*.96f);
    for(int i=-1;i<=1;i+=2)Ring(372,c+Z*(w*.42f*i)+X*.21f,Z*(w*.068f),Y*(h*.36f),Min(h,w)*.055f,16);
   }
   else{
    Box(style==0?373:style==1?410:211,c,.34f,h,w);
    for(int i=-1;i<=1;i+=2){
     Box(372,c+Y*(h*.45f*i)+X*.19f,.042f,.057f,w*.97f);
     Box(372,c+Z*(w*.477f*i)+X*.19f,.042f,h*.93f,.055f);
     Box(212,c+Y*(h*.53f*i),.4f,.104f,w+.27f);
    }
   }
   if(style!=3||B("p347")){
    string s=S("text");float em=Min(h*.77f,w*.85f/Max(1,s.Length))*F("p350");
    for(int i=0;i<s.Length;i++){
     var offset=c+X*.236f+Z*((i-(s.Length-1)*.5f)*em);
     foreach(var rect in Lettering.Glyph(s[i],S("p344"))){
      Box(372,offset+Z*(em*rect.center.x)+Y*(em*rect.center.y),.048f,em*rect.height,em*rect.width);
     }
    }
   }
  }
  if(!B("light"))return;
  int loc=I("p356");
  Begin(true,i=>loc==4?i==0:loc>1||Gate(i));
  bool single=loc==1||loc==3;
  for(int j=single?0:-1;j<=1;j+=2){
   V p=Pt(A+F("p362"),-F("p51")*1.37f+F("p363"),j*F("p360")*Span);
   Map(p,O,Vec("p358"),Vec("p359")*F("p357"),()=>Lantern(p));
  }
 }
 void Lantern(V p){
  var c=p-Y*F("p361");int style=I("lightType");
  Stem(372,p,c,.032f);
  V foot=c-Y*1.64f;
  if(style==4){
   Ring(373,Mid(c,foot),Z*.5f,Y*.67f,.067f,24);Ring(372,Mid(c,foot),Z*.32f,Y*.43f,.047f,24);
   Stem(372,foot,c,.04f);
  }
  else if(style==2){
   Ring(371,Mid(c,foot),Y*.83f,Z*.62f,.08f,4);
   Ring(372,Mid(c,foot),Y*.57f,Z*.4f,.055f,4);
  }else{
   if(style==3)Profile(371,foot,.76f,1.64f,Round,Paths("p365")[0]);
   else{
    int sides=style==1?6:Round;
    Spin(371,foot,.78f,1.64f,sides,.43f,0,.86f,.14f,1,.29f,1,.71f,.86f,.86f,.43f,1);
    int ribs=style==1?6:10;
    for(int i=0;i<ribs;i++){
     var v=Dir(Tau*i/ribs)*.782f;
     Tube(372,new[]{foot+v*.45f,foot+Y*.24f+v*.87f,foot+Y*.49f+v,c-Y*.49f+v,c-Y*.24f+v*.87f,c+v*.45f},style==1?.046f:.018f,4);
    }
   }
   Disk(372,c-Y*.07f,.13f,.42f,12);Disk(372,foot-Y*.06f,.13f,.42f,12);
  }
  if(B("p364")){
   Stem(372,foot,foot-Y*.39f,.043f);
   Frustum(371,foot-Y*.89f,.56f,.125f,.046f,K);
  }
 }
}
// Rasterise text in a private font DC. Merge consecutive equal scanline runs into
// extruded rectangles, so plaque inscriptions remain real geometry in the GLB.
internal static class Lettering {
 static readonly Dictionary<string,List<Rect>> cache=new Dictionary<string,List<Rect>>();
 [StructLayout(LayoutKind.Sequential)]struct Header {
  public uint bytes; public int width,height; public ushort planes,bits; public uint compression,size;
  public int x,y;public uint used,important;
 }
 const string G="gdi32.dll";
 [DllImport(G)]static extern IntPtr CreateCompatibleDC(IntPtr ptr);
 [DllImport(G)]static extern IntPtr SelectObject(IntPtr dc,IntPtr obj);
 [DllImport(G)]static extern bool DeleteObject(IntPtr obj);
 [DllImport(G)]static extern bool DeleteDC(IntPtr dc);
 [DllImport(G)]static extern IntPtr CreateDIBSection(IntPtr dc,ref Header info,uint usage,out IntPtr data,IntPtr section,uint offset);
 [DllImport(G,CharSet=CharSet.Unicode)]static extern IntPtr CreateFontW(int height,int width,int esc,int ori,int weight,uint italic,uint under,uint strike,uint charset,uint output,uint clip,uint quality,uint pitch,string face);
 [DllImport(G)]static extern uint SetTextColor(IntPtr dc,uint color);
 [DllImport(G)]static extern uint SetBkColor(IntPtr dc,uint color);
 [DllImport(G,CharSet=CharSet.Unicode)]static extern bool TextOutW(IntPtr dc,int x,int y,string s,int count);
 internal static List<Rect> Glyph(char letter,string family){
  string key=family+letter;if(cache.TryGetValue(key,out var old))return old;
  var result=new List<Rect>();if(cache.Count>512)cache.Clear();cache[key]=result;
  if(char.IsWhiteSpace(letter))return result;
#if UNITY_STANDALONE_WIN || UNITY_EDITOR_WIN
  if(family.StartsWith("Noto"))family="微软雅黑";if(family=="Bfont Regular")family="宋体";
  if(family=="行楷")family="华文行楷";
  const int N=96;
  var dc=CreateCompatibleDC(IntPtr.Zero);
  var info=new Header{bytes=40,width=N,height=-N,planes=1,bits=32};
  var image=CreateDIBSection(dc,ref info,0,out var bytes,IntPtr.Zero,0);
  var font=CreateFontW(-74,0,0,0,520,0,0,0,1,0,0,4,0,family);
  var prev=SelectObject(dc,image);var prevFont=SelectObject(dc,font);
  try{
   if(bytes==IntPtr.Zero)return result;
   byte[] pixels=new byte[N*N*4];Marshal.Copy(pixels,0,bytes,pixels.Length);
   SetTextColor(dc,0xffffff);SetBkColor(dc,0);TextOutW(dc,7,2,letter.ToString(),1);
   Marshal.Copy(bytes,pixels,0,pixels.Length);
   int x0=N,x1=0,y0=N,y1=0;var spans=new List<RectInt>();var active=new Dictionary<int,int>();
   for(int j=0;j<N;j++)for(int i=0;i<N;){
    if(pixels[(i+j*N)*4]<90){i++;continue;}
    int start=i;while(i<N&&pixels[(i+j*N)*4]>=90)i++;
    x0=Min(x0,start);x1=Max(x1,i);y0=Min(y0,j);y1=Max(y1,j+1);
    int id=start*N+i;
    if(active.TryGetValue(id,out int idx)&&spans[idx].yMax==j){
     var r=spans[idx];r.height++;spans[idx]=r;
    }else{active[id]=spans.Count;spans.Add(new RectInt(start,j,i-start,1));}
   }
   foreach(var r in spans)result.Add(new Rect((r.x-(x0+x1)*.5f)/77f,((y0+y1)*.5f-r.yMax)/77f,r.width/77f,r.height/77f));
  }finally{SelectObject(dc,prevFont);SelectObject(dc,prev);DeleteObject(font);DeleteObject(image);DeleteDC(dc);}
#endif
  return result;
 }
}
}
