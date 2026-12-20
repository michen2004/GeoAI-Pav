Shader "Qixia/Carved"{
 Properties {
 _Tone ("Surface",Color)=(1,1,1,1)
 _Kind ("Finish",Float)=0
 _Ink ("Drawn",Float)=0
 }
 SubShader {
 Tags { "RenderType"="Opaque" "Queue"="Geometry" }
 Pass {
 Tags {"LightMode"="ForwardBase"}
 Cull Off
 CGPROGRAM
 #pragma target 3.0
 #pragma vertex vert
 #pragma fragment frag
 #pragma multi_compile_fwdbase nolightmap nodirlightmap nodynlightmap novertexlight
 #include "UnityCG.cginc"
 #include "AutoLight.cginc"
 struct app {float4 vertex:POSITION;};
 struct vertOut{float4 pos:SV_POSITION;float3 p:TEXCOORD0;SHADOW_COORDS(1)};
 float _Selected,_Medallion;float4 _Tone;float _Kind, _Ink,_QiFlash,_QiRoom;
 vertOut vert(app v){
  vertOut o;o.p=mul(unity_ObjectToWorld,v.vertex).xyz;
  o.pos=UnityObjectToClipPos(v.vertex);TRANSFER_SHADOW(o);
  return o;
 }
 float hash(float2 p){float3 p3=frac(p.xyx*float3(.1031,.1030,.0973));p3+=dot(p3,p3.yzx+33.33);return frac((p3.x+p3.y)*p3.z);}
 float noise(float2 p){float2 i=floor(p);float2 f=frac(p);f=f*f*(3.-2.*f); return lerp(lerp(hash(i),hash(i+float2(1,0)),f.x),lerp(hash(i+float2(0,1)),hash(i+1.),f.x),f.y);}
 fixed4 frag(vertOut i):SV_Target {
  float3 p=i.p,V=normalize(_WorldSpaceCameraPos-p);
  float3 N=normalize(cross(ddy(p),ddx(p)));
  if(dot(N,V)<0)N=-N;
  float3 R=normalize(_WorldSpaceLightPos0.xyz);
  float sun=saturate(dot(R,N)),sh=SHADOW_ATTENUATION(i);
  float metal=step(.5,_Kind)*step(_Kind,1.5),stone=step(1.5,_Kind)*step(_Kind,2.5),tile=step(2.5,_Kind)*step(_Kind,3.5);
  float3 base=_Tone.rgb;
  float2 uv=float2(p.x*.83+p.z,p.y+.12*p.x);
  if(abs(N.y)>.74)uv=p.xz;
  float m=noise(uv*.8)+.5*noise(uv*2.2);
  float grain=noise(uv*float2(17,1.3)+m*2.4);
  float mottled=noise(uv*23.2);
  float v=lerp(.79+grain*.255+.137*m,.91+.082*m+.058*mottled,saturate(metal+stone+tile));
  float rim=pow(1.-saturate(dot(N,V)),3.2);
  float lightY=.5+.5*N.y;
  float top=step(23.,p.y);
  float ambient=.403+lightY*.22+.075*_QiRoom;
  ambient+=.105*top*_QiRoom+.093*metal;
  float3 bounce=lerp(float3(1.04,.86,.74),float3(.95,1.,1.035),lightY);
  float3 H=normalize(V+R);
  float sheen=pow(saturate(dot(N,H)),lerp(21,62,saturate(metal+tile)));
  float3 spec=(.069+.42*metal+.22*tile)*(.12+.88*sh)*sheen*float3(1.,.87,.68);
  float3 light=ambient*bounce+sun*(.1+.66*sh)*float3(1.,.92,.79);
  float3 color=v*base*light+spec+rim*(.045+.12*metal+.075*tile)*float3(1.,.87,.6);
  float occ=smoothstep(2.92,3.88,p.y);
  if(p.y>2.93 && p.y<4.3)color*=.9+.1*occ;
  if(_Medallion>.5){
   // Soft reflected light from the courtyard reaches the underside of the carving.
   float3 fill=normalize(float3(-.58,-.74,.34));
   float nd=saturate(dot(N,fill));
   float glint=pow(saturate(dot(N,normalize(fill+V))),26.);
   float3 tint=lerp(float3(.89,.99,1.04),float3(1.,.82,.59),metal);
   color=base*(.36+.48*nd+.14*sun*sh)*tint*(.92+.085*m+.042*mottled)
        +(.052+.42*metal)*glint*tint+(.022+.063*metal)*rim*tint;
   color+=_Ink*_QiFlash*float3(.38,.24,.08);
  }else if(_Ink>.5){
   float shine=pow(.5+.5*dot(N,normalize(float3(.6,.6,-.5))),5.);
   color+=float3(1.,.75,.35)*(.065+.31*shine+.21*_QiFlash);
   color+=float3(.25,.18,.09)*pow(saturate(dot(V,N)),6.);
   color+=float3(1.,.8,.29)*(.32*_QiFlash)*pow(saturate(1.-abs(p.y-6.9+_QiFlash*2.)),3.);
  }
  if(_Kind>3.5)color+=float3(.19,.042,.006);
  return fixed4(saturate(color+_Selected*float3(.29,.17,.04)),1);
 }
 ENDCG
 }
 Pass{
 Tags {"LightMode"="ShadowCaster"}
 Cull Off
 CGPROGRAM
 #pragma vertex vert
 #pragma fragment frag
 #pragma multi_compile_shadowcaster
 #include "UnityCG.cginc"
 struct v2f{V2F_SHADOW_CASTER;};
 v2f vert(appdata_base v){v2f o;TRANSFER_SHADOW_CASTER_NORMALOFFSET(o) return o;}
 float4 frag(v2f i):SV_Target{SHADOW_CASTER_FRAGMENT(i)}
 ENDCG
 }
 }
}
