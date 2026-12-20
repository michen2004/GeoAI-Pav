using System;
using System.Text;
using System.Globalization;
using System.Collections.Generic;
using L=System.Collections.Generic.List<object>;

namespace QixiaDesk {
// The web archive contains mixed arrays (including the individual Bézier handles).
internal class D:Dictionary<string,object>{
 public string S(string key)=>TryGetValue(key,out var v)?v?.ToString()??"":"";
 public float F(string key)=>TryGetValue(key,out var v)?Convert.ToSingle(v,CultureInfo.InvariantCulture):0;
 public int I(string key)=>(int)F(key);
 public bool B(string key)=>TryGetValue(key,out var v)&&v is bool b&&b;
 public D Map(string k)=>(D)this[k];
 public L List(string k)=>(L)this[k];
 public D Snapshot(){var d=new D();d.Merge(this);return d;}
 public void Merge(D source){foreach(var p in source)this[p.Key]=p.Value;}
 public static string Json(object value){var s=new StringBuilder();Write(s,value);return s.ToString();}
 static void Write(StringBuilder s,object value){
  if(value==null)s.Append("null");
  else if(value is string t){
   s.Append('"');foreach(char c in t){
    if(c<32)s.Append("\\u"+((int)c).ToString("X4"));
    else{if(c=='"'||c=='\\')s.Append('\\');s.Append(c);}
   }s.Append('"');
  }else if(value is bool b)s.Append(b?"true":"false");
  else if(value is D d){
   s.Append('{');int n=0;foreach(var p in d){if(n++>0)s.Append(',');Write(s,p.Key);s.Append(':');Write(s,p.Value);}s.Append('}');
  }else if(value is L a){
   s.Append('[');for(int i=0;i<a.Count;i++){if(i>0)s.Append(',');Write(s,a[i]);}s.Append(']');
  }else s.Append(Convert.ToString(value,CultureInfo.InvariantCulture));
 }
 public static D Read(string s)=>(D)new Reader(s).Value();
 public static L Copy(L a)=>(L)new Reader(Json(a)).Value();
 class Reader{
  readonly string s;int i;
  public Reader(string s){this.s=s;}
  char Next(){while(char.IsWhiteSpace(s[i]))i++;return s[i++];}
  string Str(){
   int a=i;StringBuilder b=null;
   for(;;){
    char c=s[i++];
    if(c=='"')return b==null?s.Substring(a,i-1-a):b.Append(s,a,i-a-1).ToString();
    if(c!='\\')continue;
    if(b==null)b=new StringBuilder();b.Append(s,a,i-a-1);
    c=s[i++];if(c=='u'){c=(char)Convert.ToInt32(s.Substring(i,4),16);i+=4;}
    else{int j="nrtfb".IndexOf(c);if(j>=0)c="\n\r\t\f\b"[j];}
    b.Append(c);a=i;
   }
  }
  public object Value(int depth=0){
   if(depth>32)throw new FormatException();
   char c=Next();
   if(c=='"')return Str();
   if(c=='{'){
    D d=new D();c=Next();if(c=='}')return d;
    do{if(c!='"')throw new FormatException();string k=Str();if(Next()!=':')throw new FormatException();d[k]=Value(depth+1);c=Next();if(c=='}')return d;c=Next();}while(true);
   }
   if(c=='['){
    L a=new L();if(Next()==']')return a;i--;
    do{a.Add(Value(depth+1));}while(Next()==',');return a;
   }
   if(c=='n'){i+=3;return null;}if(c=='t'){i+=3;return true;}if(c=='f'){i+=4;return false;}
   int start=i-1;while(i<s.Length&&"0123456789eE+.-".IndexOf(s[i])>=0)i++;
   return double.Parse(s.Substring(start,i-start),CultureInfo.InvariantCulture);
  }
 }
}
}
