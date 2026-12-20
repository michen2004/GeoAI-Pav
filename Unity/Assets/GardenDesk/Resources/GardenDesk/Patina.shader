Shader "Qixia/Patina"{
 Properties {
  _MainTex ("Scene", 2D) = "white" {}
  _Proof ("Plate limits",Vector)=(0,0,0,0)
 }
 SubShader {
 Cull Off ZWrite Off ZTest Always
 Pass {
 CGPROGRAM
 #pragma vertex vert_img
 #pragma fragment frag
 #pragma target 3.0
 #include "UnityCG.cginc"
 sampler2D _MainTex;
 UNITY_DECLARE_DEPTH_TEXTURE(_CameraDepthTexture);
 float4 _MainTex_TexelSize,_Proof;
 float depth(float2 uv){return LinearEyeDepth(SAMPLE_DEPTH_TEXTURE(_CameraDepthTexture,uv));}
 // Project the construction drawing from the same depth samples as the
 // shaded half. A planar face has linear inverse depth, even at grazing angles.
 float3 plate(float2 uv,float2 d,float z,float3 albedo,float2 tex) {
  float2 pixel=uv/tex;
  float2 plan=(uv-.5)/tex/max(.12,_Proof.w);
  float2 gx=abs(frac(plan/24.+.5)-.5)*24.;
  float grid=1.-smoothstep(.1,1.1,min(gx.x,gx.y));
  float grain=frac(52.982*frac(dot(floor(pixel),float2(.06711056,.00583715))))-.5;
  float3 paper=float3(.967,.924,.806)+.022*grain;
  float3 blue=float3(.085,.221,.206);
  float3 vermilion=float3(.64,.239,.122);
  float sky=step(.997*_ProjectionParams.z,z);
  float2 x=float2(tex.x,0),y=float2(0,tex.y);
  float4 tap=float4(depth(d-x),depth(d+x),depth(d-y),depth(d+y));
  float4 delta=1.-z/max(.00001,tap);
  float2 curvature=abs(delta.xz+delta.yw)/tex.y;
  float silhouette=smoothstep(1.6,14.,max(curvature.x,curvature.y));
  float fold=smoothstep(.25,2.2,max(curvature.x,curvature.y));
  float3 dc=abs(tex2D(_MainTex,uv+x).rgb-tex2D(_MainTex,uv-x).rgb);
  dc+=abs(tex2D(_MainTex,uv+y).rgb-tex2D(_MainTex,uv-y).rgb);
  float outline=saturate(silhouette+.64*fold+.58*smoothstep(.17,.62,max(max(dc.x,dc.y),dc.z)));
  float accent=smoothstep(.09,.34,albedo.r-albedo.b)*smoothstep(.22,.54,albedo.g);
  float3 stroke=lerp(blue,vermilion,accent);
  float hatch=1.-smoothstep(.06,.26,abs(frac((plan.x+plan.y)/6.3)-.5));
  float shade=1.-saturate(dot(albedo,float3(.29,.57,.14))*1.9);
  float3 base=lerp(paper,stroke,.04+.17*shade+.10*hatch*shade+.08*accent);
  base=lerp(base,lerp(paper,blue,.078*grid),sky);
  return lerp(base,stroke,outline*(1.-.49*sky));
 }
 fixed4 frag(v2f_img input):SV_Target{
  float2 uv=input.uv;
  float2 d=uv;
  #if UNITY_UV_STARTS_AT_TOP
  if(_MainTex_TexelSize.y<0) d.y=1.-d.y;
  #endif
  float z=depth(d);
  float3 c=tex2D(_MainTex,uv).rgb;
  float2 tex=abs(_MainTex_TexelSize.xy);
  [branch] if(_Proof.w>0. && uv.x>=_Proof.x && uv.x<=_Proof.y && abs(uv.y-.5)<=_Proof.z)
   return fixed4(plate(uv,d,z,c,tex),1.);
  float radius=clamp(255./max(z,.2),4,20);
  float occ=0.;
  float2 dir=float2(.924,.382);
  [unroll] for(int k=0;k<8;k++){
   float2 offset=tex*dir*radius;
   float cover=z-depth(d+offset);
   float small=z-depth(d+.285*offset);
   occ+=smoothstep(.022,.27,cover)*(1.-smoothstep(.4,2.6,cover));
   occ+=smoothstep(.009,.11,small)*(1.-smoothstep(.17,1.25,small));
   dir=float2(dir.x-dir.y,dir.x+dir.y)*.707107;
  }
  c*=1.-min(.34,occ*.0375);
  float2 edge=uv*2.-1.;
  c*=1.-.052*dot(edge,edge);
  return fixed4(c*float3(1.025,1.,.968)+float3(.006,.004,.005),1.);
 }
 ENDCG
 }
 }
}
