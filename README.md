# GeoAI-Pav · 案上有园

以栖霞亭为原型，从柱网、斗拱和屋面到井心纹样，设计一座可以走进去参观的亭子。

| 入口 | 打开方式 | 环境 |
| --- | --- | --- |
| [网页营造坊](Web) | 保持目录结构，在 Windows 双击 `Web/Start.cmd` | Blender 5.3.1，支持 WebGL 2 的浏览器 |
| [几何节点工程](Blender/Qixia-Readable.blend) | 在 Blender 中选择亭子，打开几何节点修改器。文本编辑器内有《节点导读》和《设计指南》 | Blender 5.3.1 |
| [Unity 展项](Unity) | 用 Unity Hub 打开 `Unity`，加载 `Assets/GardenDesk/Scenes/GardenDesk.unity`，点击 Play | Unity 2022.3.62f3，Windows x64 |

## 网页与 Blender

网页与 Blender 共用一份模型。请克隆仓库或下载并完整解压，保留 `Web` 和 `Blender` 的相对位置。若启动器找不到 Blender，请把环境变量 `QIXIA_BLENDER` 设为 `blender.exe` 的完整路径。

启动后访问 [本机营造坊](http://127.0.0.1:8792/)。页面依赖本机几何节点服务，无法通过静态托管直接运行。双击 `Web/Follow-Blender.cmd` 可以在 Blender 的临时副本中同步查看设计。结束前保存方案，再从网页菜单停止服务。

`Web/site` 已包含前端运行文件。修改源码时，在 `Web/source` 运行 `npm install` 和 `npm run build`。构建会生成 `compiled.js` 和 `../site/app.js`。

## Unity

Unity 原生生成模型，可独立运行。初次从书案开始营造，成亭后可游园、寻源。按 F2 进入营造，成亭后按 F3 寻源。营造中按 Ctrl + S 保存方案，Ctrl + O 读取方案。网页和 Unity 的式样及参数有所不同，建议分别保存设计。

在 Unity 编辑器的 **Garden Desk** 菜单中选择 **Build Windows player** 可生成 Windows 版。选择 **Export portfolio package** 可导出展项包。

## 资源许可

[Vue](Web/licenses/Vue.txt) 与 [Three.js](Web/licenses/Three.txt) 的许可随网页提供。Blender 内嵌字体许可见工程文本编辑器。Unity 的[实景照片署名、许可和史料来源](Unity/Assets/StreamingAssets/Garden/PhotoCredits.txt)随项目保留。
