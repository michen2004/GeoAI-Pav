Shader "Qixia/PaperShadow"{
 SubShader {
 Tags {"Queue"="Transparent-10" "RenderType"="Transparent"}
 Pass{
  Cull Off ZWrite Off Blend SrcAlpha OneMinusSrcAlpha
  CGPROGRAM
  #pragma vertex vert
  #pragma fragment frag
  #include "UnityCG.cginc"
  struct vary{float4 pos:SV_POSITION;float2 uv:TEXCOORD0;};
  vary vert(appdata_img v){vary o;o.pos=UnityObjectToClipPos(v.vertex);o.uv=v.texcoord*2-1;return o;}
  fixed4 frag(vary i):SV_Target{
   float2 p=i.uv;
   float a=saturate(1-dot(p,p));
   return float4(.066,.029,.012,.59*a*a+.24*pow(a,9.0));
  }
  ENDCG
 }
 }
}
