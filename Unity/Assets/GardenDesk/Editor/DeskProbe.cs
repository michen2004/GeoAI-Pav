using UnityEngine;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEditor.Build.Reporting;
using System.IO;
using System;
namespace QixiaDesk.Editor {
public static class DeskProbe {
 const string Level="Assets/GardenDesk/Scenes/GardenDesk.unity";
 public static void Inspect(){Debug.Log("GARDEN_READY "+Application.unityVersion+" windows64 "+BuildPipeline.IsBuildTargetSupported(BuildTargetGroup.Standalone,BuildTarget.StandaloneWindows64));}
 [MenuItem("Garden Desk/Open exhibit scene")]
 public static void Show(){if(EditorSceneManager.SaveCurrentModifiedScenesIfUserWantsTo())EditorSceneManager.OpenScene(Level);}
 [MenuItem("Garden Desk/Export portfolio package")]
 public static void Export(){
  var path=Path.GetFullPath(Path.Combine(Application.dataPath,"../../GardenDesk.unitypackage"));
  AssetDatabase.ExportPackage(new[]{"Assets/GardenDesk","Assets/StreamingAssets/Garden"},path,ExportPackageOptions.Recurse);
  Debug.Log("QIXIA_PACKAGE "+path);
 }
 [MenuItem("Garden Desk/Build Windows player")]
 public static void Build(){
  var output=Path.GetFullPath(Path.Combine(Application.dataPath,"../../GardenDesk-Windows"));
  Directory.CreateDirectory(output);
  var scene=EditorSceneManager.OpenScene(Level);
  if(scene.rootCount!=1||!scene.GetRootGameObjects()[0].GetComponent<GardenDesk>())throw new Exception("展项缺失");
  foreach(var key in new[]{"Carved","Backdrop","Patina","PaperShadow"}){
   var shader=Resources.Load<Shader>("GardenDesk/"+key);
   if(!shader||ShaderUtil.ShaderHasError(shader))throw new Exception("Shader error "+key);
  }
  PlayerSettings.companyName="Qixia Atelier";PlayerSettings.productName="案上有园";
  PlayerSettings.fullScreenMode=FullScreenMode.Windowed;PlayerSettings.defaultScreenWidth=1440;PlayerSettings.defaultScreenHeight=810;
  PlayerSettings.resizableWindow=true;
  PlayerSettings.runInBackground=true;
  PlayerSettings.colorSpace=ColorSpace.Gamma;
  var opts=new BuildPlayerOptions{scenes=new[]{Level},locationPathName=Path.Combine(output,"GardenDesk.exe"),target=BuildTarget.StandaloneWindows64,options=BuildOptions.None};
  BuildReport report=BuildPipeline.BuildPlayer(opts);
  if(report.summary.result!=BuildResult.Succeeded)throw new Exception(report.summary.result.ToString());
  if (Application.isBatchMode)Export();
  Debug.Log("GARDEN_BUILD_OK "+report.summary.totalSize);
 }
}
}
