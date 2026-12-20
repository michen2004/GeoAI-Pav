using UnityEngine;
using System;
using System.Collections;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Runtime.InteropServices;
using L=System.Collections.Generic.List<object>;
namespace QixiaDesk {
public sealed partial class GardenDesk {
 [StructLayout(LayoutKind.Sequential,CharSet=CharSet.Unicode)]
 class OpenDialog {
  public int size;
  public IntPtr owner,instance;
  public string filter;
  public IntPtr cust;
  public int maxCust,idx=1;
  public IntPtr file;
  public int length=8192;
  public IntPtr titleBuffer;
  public int titleLen;
  public string dir,title;
  public int flags=0x81808;
  public short fileOffset,extension;
  public string ext;
  public IntPtr custom,hook,template,reserved;
  public int one,two;
 }
 [DllImport("comdlg32.dll",CharSet=CharSet.Unicode)]static extern bool GetOpenFileNameW([In,Out]OpenDialog data);
 [DllImport("user32.dll")]static extern IntPtr GetActiveWindow();
 static string PickFile(string suffix,string dir){
  var data=new OpenDialog{owner=GetActiveWindow(),size=Marshal.SizeOf(typeof(OpenDialog)),dir=dir,
   filter=suffix+" 文件\0*."+suffix+"\0\0",title="案上有园  /  导入 "+suffix,file=Marshal.AllocHGlobal(16384)};
  try{Marshal.WriteInt16(data.file,0);return GetOpenFileNameW(data)?Marshal.PtrToStringUni(data.file):null;}
  finally{Marshal.FreeHGlobal(data.file);}
 }
 void ImportFile(){
  try{
   Directory.CreateDirectory(folderOut);
   var path=PickFile("json",folderOut);if(path==null)return;
   LoadDesign(path);
  }catch(Exception ex){Report(ex.Message);}
 }
 static double Scalar(object v){
  if(!(v is double||v is float||v is int))throw new FormatException("请输入有效数字");
  double n=Convert.ToDouble(v);
  if(double.IsNaN(n)||double.IsInfinity(n))throw new FormatException("数值超出范围");
  return n;
 }
 bool IsPaint(string name)=>resources.Map("materials").ContainsKey(name)||(name.Length==7&&name[0]=='#'&&ColorUtility.TryParseHtmlString(name,out _));
 static bool ValidInk(object obj){
  if(obj==null)return true;
  if(!(obj is L paths)||paths.Count<1||paths.Count>20)return false;
  int n=0;
  foreach(L path in paths){
   if(path.Count!=2||!(path[0] is bool)||!(path[1] is L knots)||knots.Count<2)return false;
   if((n+=knots.Count)>220)return false;
   foreach(L p in knots)if(p.Count!=6||p.Any(v=>Math.Abs(Scalar(v))>500))return false;
  }
  return true;
 }
 static readonly string[] retired="p317 p320 p331 p334 p336 p440 p64 p68 p75 p89 p98 p428 p156 p169 p269 p279 p285 p206 p346 p366 p74 p97 p270 p271 p433".Split(' ');
 bool fallback;
 void Migrate(D d){
  fallback=false;
  foreach(string id in retired){
   if(d.TryGetValue(id,out var v)&&(v is D||v is bool flag&&flag))fallback=true;
   d.Remove(id);
  }
  void Old(string key,int former){
   if(d.TryGetValue(key,out var v)&&Scalar(v)==former){d[key]=0;fallback=true;}
  }
  Old("style",5);Old("style",6);Old("shaft",5);Old("foot",4);Old("tipType",6);
  Old("p275",4);Old("capType",4);Old("p155",2);Old("valance",3);
  if(!new[]{"bend","lift","curve","ink"}.Any(d.ContainsKey))return;
  d["p451"]=new[]{"哑金 · 勾线","绛红 · 朱地彩画","碧玉 · 环佩","白玉色 · 雕花"}[Mathf.Clamp(d.I("ink"),0,3)];
  if(d.B("curve")||d.I("curve")!=0){
   float w=d.ContainsKey("bend")?d.F("bend"):31,h=d.ContainsKey("lift")?d.F("lift"):24;
   L Petal(float sx,float sz,float y){
    float a=w*sx*.01f,t=y+.14f*sz,u=y+.35f*sz,b=y+.91f*sz,c=y+(1-h*.01f)*sz;
    return new L{true,new L{new L{0,t,-a,u,a,u},new L{0,b,a,c,-a,c}}};
   }
   float z=.51f,r=.028f,q=.552285f*r;
   d["p424"]=new L{Petal(1,1,0),Petal(.48f,.55f,.23f),new L{true,new L{new L{r,z,r,z-q,r,z+q},new L{0,z+r,q,z+r,-q,z+r},new L{-r,z,-r,z+q,-r,z-q},new L{0,z-r,-q,z-r,q,z-r}}}};
  }
  foreach(string k in new[]{"bend","lift","ink","curve"})d.Remove(k);
 }
 D Restore(string raw){
  D data=D.Read(raw);if(data.ContainsKey("design"))data=data.Map("design");Migrate(data);
  if(data.Count==0||data.Keys.Any(k=>!index.ContainsKey(k)))throw new IOException("请使用营造坊的 JSON 方案");
  var result=new D();result.Merge(defaults);
  foreach(var kv in data){
   var id=kv.Key;var f=index[id];object v=kv.Value;bool ok=false;
   bool Within(object x)=>Scalar(x)>=f.F("lo")-.00001&&Scalar(x)<=f.F("hi")+.00001;
   switch(f.S("kind")){
    case "bool":ok=v is bool;break;
    case "number":ok=Within(v)&&(!f.B("integer")||Scalar(v)==Math.Round(Scalar(v)));break;
    case "menu":ok=Scalar(v)==Math.Round(Scalar(v))&&Scalar(v)>=0&&Scalar(v)<1000&&Choice(f,(int)Scalar(v))>=0;break;
    case "vector":ok=v is L a&&a.Count==3&&a.All(Within);break;
    case "material":ok=v is string m&&IsPaint(m);break;
    case "font":ok=v is string font&&resources.List("fonts").Contains(font);break;
    case "text":ok=v is string title&&title.Length<=40&&!title.Any(char.IsControl);break;
    case "curve":ok=ValidInk(v);break;
   }
   if(!ok)throw new IOException(f.S("label")+" 的值无效");
   result[id]=v;
  }
  return result;
 }
 void LoadDesign(string path){
  try{
   if(new FileInfo(path).Length>32000000)throw new IOException("方案超过 32 MB");
   var restored=Restore(File.ReadAllText(path));
   popup="";manualCamera=false;Commit(()=>design=restored,true);ResetPad();phase=picked=alone=0;lift=0;
   if(crafting)OpenSection("base");Toast(fallback?"已读入旧方案，外部构件改用内置式样。":"已读入  "+Title);
  }catch(Exception e){Report(e.Message);}
 }
 string Archive()=>D.Json(new D{{"schema","qixia.live.v2"},{"template","Qixia-Zaojing"},{"design",design}});
 string Export(string ext){
  if(draft!=null){Toast("请先收笔或取消草稿");return "";}
  try{
   Directory.CreateDirectory(folderOut);
   string name="亭-"+Short(string.Join("_",Title.Split(Path.GetInvalidFileNameChars())),24)+"-"+DateTime.Now.ToString("yyyyMMdd-HHmmss-fff")+"."+ext;
   string path=Path.Combine(folderOut,name);popup="";
   if(ext=="json")File.WriteAllText(path,Archive(),new System.Text.UTF8Encoding(false));
   else{
    ApplyDesign(true);
    if(problem!="")throw new InvalidOperationException("请先修正无法生成的参数");
    model.SaveGLB(path);
   }
   Toast("已保存   /   "+name+"，点「目录」查看");
   return path;
  }catch(Exception e){Report(e.Message);return "";}
 }
 void OpenOutput(){
  try{Directory.CreateDirectory(folderOut);Application.OpenURL(new Uri(folderOut).AbsoluteUri);}
  catch(Exception ex){Report(ex.Message);}
 }
}
}
