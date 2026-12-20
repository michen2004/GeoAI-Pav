using UnityEngine;
namespace QixiaDesk {
 [RequireComponent(typeof(Camera))]
 public sealed class FinishPass: MonoBehaviour {
  Material m;
  public bool wire;
  internal Vector4 proof;
  internal bool HasPlate=>m&&m.shader.isSupported&&m.HasProperty("_Proof");
  internal void Ink(float split,float unit){
   float x=(Screen.width-1600*unit)*.5f;
   proof=new Vector4((x+238*unit)/Screen.width,(x+(238+860*split)*unit)/Screen.width,278*unit/Screen.height,unit);
  }
  void OnPreRender(){if(wire)GL.wireframe=true;}
  void OnPostRender(){if(wire)GL.wireframe=false;}
  void Awake(){GetComponent<Camera>().depthTextureMode|=DepthTextureMode.Depth;m=new Material(Resources.Load<Shader>("GardenDesk/Patina"));}
  void OnRenderImage(RenderTexture src,RenderTexture dst){
   if(m&&m.shader.isSupported){m.SetVector("_Proof",proof);Graphics.Blit(src,dst,m);}else Graphics.Blit(src,dst);
  }
  void OnDestroy(){if(m)Destroy(m);}
 }
}
