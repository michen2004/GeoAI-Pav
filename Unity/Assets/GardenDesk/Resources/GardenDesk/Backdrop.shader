Shader "Qixia/Backdrop" {
 Properties { _Desk ("Desk",2D) = "white" {} _Lake ("Garden",2D)="white" {} }
 SubShader {
 Tags { "Queue"="Background" "RenderType"="Opaque" }
 Pass{
 Cull Off ZWrite Off ZTest Always
 CGPROGRAM
 #pragma vertex vert
 #pragma fragment frag
 #include "UnityCG.cginc"
 struct vf{float4 pos:SV_POSITION;float2 uv:TEXCOORD0;};
 sampler2D _Desk,_Lake;
 float _Workshop,_Blank;float _Room,_Turn,_Rise,_Aspect;
 vf vert(appdata_img v){vf o;o.pos=float4(v.vertex.xy*2,0,1);o.uv=v.texcoord;return o;}
 float2 cover(float2 p,float r){return (p-.5)*min(1.,float2(_Aspect/r,r/_Aspect))+.5;}
 fixed4 frag(vf i):SV_Target {
  float2 uv=i.uv;
  #if UNITY_UV_STARTS_AT_TOP
  if(_ProjectionParams.x < 0)uv.y=1.-uv.y;
  #endif
  float2 desk=cover(uv,1.782);
  float2 lake=cover(uv,2.594)*float2(.86,.88)+float2(.07,.065);
  lake.x+=.075*sin(_Turn*1.52);
  lake.y+=.045*sin(_Rise);
  float4 a=tex2D(_Desk,desk);
  float4 b=tex2D(_Lake,saturate(lake));
  b.rgb=lerp(b.rgb,float3(.93,.867,.74),smoothstep(.45,1.37,_Rise));
  float vign=1.-.24*dot(uv-.5,uv-.5);
  float shadow=exp(-dot((uv-float2(.675,.166))*float2(3.65,10.3),(uv-float2(.675,.166))*float2(3.65,10.3)));
  a.rgb*=1.-shadow*.85*(1.-_Blank);
  a.rgb*=.44+.56*smoothstep(.09,.55,uv.x);
  float4 col=lerp(a,b*float4(.91,.95,.91,1),_Room);
  float3 studio=lerp(float3(.34,.39,.33),float3(.92,.855,.703),smoothstep(-.05,.9,uv.y));
  studio=lerp(studio,b.rgb,.22);
  float2 spot=(uv-float2(.407,.183))*float2(3.65,11.);
  studio*=1.-.49*exp(-dot(spot,spot));
  return float4(lerp(col.rgb,studio,_Workshop)*vign,1.);
 }
 ENDCG
 }
 }
}
