# GeoAI-Pav · 案上有园

**一座可以从画样开始、走进去看的中国古亭。** 画一瓣花，把它绕中心排成八份，再走进亭子，抬头就能看见自己的纹样嵌在藻井中央。

![Unity 书案上的六角亭，竹影映在桌面上，亭子的石阶朝向观者](docs/images/unity-desk.jpg)

以「栖霞亭」为原型，我把古亭的设计过程做成了三种可以动手的体验。想试一试造型，可以从网页开始。想看各个构件怎样生成，可以打开 Blender。想亲自营造、对照实景，再走进自己的亭子，可以从 Unity 书案出发。

[下载完整工程 ZIP](https://github.com/michen2004/GeoAI-Pav/archive/refs/heads/main.zip)　·　[网页营造坊](#网页营造坊)　·　[Blender 几何节点](#blender-几何节点)　·　[Unity 案上有园](#unity-案上有园)　·　[运行指南](#运行指南)

## 网页营造坊

在浏览器里转动亭子，点选屋顶、斗拱或石栏，就能找到对应的参数。右侧的平面图可以直接选开间，最多开四处入口。试着把入口挪到另一面，看看台阶、石栏和座凳怎样让出通道。

![网页营造坊全景，三维亭子周围标出构件名称，右侧为六角平面与尺寸控制](docs/images/web-atelier.png)

| 拆看构造 | 绘制井心 |
| :---: | :---: |
| ![网页工序视图，台基上立起柱梁，屋面尚未覆盖](docs/images/web-frame.png) | ![网页贝塞尔画板，右侧编辑一瓣，左侧显示八瓣井心](docs/images/web-petal.png) |

- **看懂一座亭。** 沿九道演示工序从筑台看到安顶，也可以单独显示屋顶，揭开瓦面看椽子。
- **用一条线做不同的构件。** 栏芯按开间连续排列，宝顶由半边轮廓旋转成形，额枋彩绘可以镜像，井心可以放射重复。画板支持 16 个部位的贝塞尔曲线。
- **把设计带走。** 「常用」适合快速试形，「全谱」可搜索 Blender 主修改器的 395 个输入。可以保存 JSON 方案、导出 GLB 模型，或下载保留节点、材质和曲线的 `.blend` 工程。

网页用 Vue 和 Three.js 显示界面与模型。[本机服务](Web/server.py)通过[参数映射](Web/engine.py)驱动 Blender 几何节点，重新生成模型后送回浏览器。

## Blender 几何节点

下面三座亭子来自[同一份工程](Blender/Qixia-Readable.blend)。只改平面边数，柱列、栏板、转角斗拱和屋脊就随新的平面重新排布。

| 四角亭 | 六角亭 | 八角亭 |
| :---: | :---: | :---: |
| ![四角亭，正面石阶与两侧栏板](docs/images/blender-4.jpg) | ![六角亭，入口两侧的柱列和屋面随平面转折](docs/images/blender-6.jpg) | ![八角亭，增加的开间与攒尖屋面](docs/images/blender-8.jpg) |

另一个值得试的参数是 **柱高**。升高柱子，柱头、额枋、斗拱和屋架会随之抬升，座栏仍落在台面上。再抬高台基，座栏和立柱就会一起上移。

<details>
<summary>展开几何节点总图，查看构件之间的连接</summary>

![Blender 几何节点总图，按构件划分节点组，连线汇入右侧输出](docs/images/blender-nodes.png)

从左侧的放样和标高开始，沿连线追踪柱头与斗拱、屋面瓦作、梁架和藻井。工程的文本编辑器内附《节点导读》和《设计指南》。在「设计曲线」集合中显示一条样条，按 `Tab` 进入编辑模式，就可以继续调整轮廓。

</details>

## Unity 案上有园

第一次坐到书案前，桌上散放着 12 件白模。点一件起稿，定形筑台、立柱架梁，再覆瓦安顶。成亭后，作品回到书案上缓慢旋转，随后就能进入「寻源」和「游园」。

| 白模起稿 | 立柱架梁 | 覆瓦安顶 |
| :---: | :---: | :---: |
| ![书案上散放的柱、梁、瓦和装饰白模](docs/images/unity-start.jpg) | ![营造中的台基、立柱与斗拱](docs/images/unity-frame.jpg) | ![铺瓦安顶后的亭子](docs/images/unity-roof.jpg) |

**营造**　Unity 用 [C# 在本机生成网格](Unity/Assets/GardenDesk/PavilionMesh.cs)，运行时无需启动 Blender。进入完整营造后，可以调节 372 项参数，换斗拱铺作、调檐角起翘，或重画栏芯和井心。

**寻源**　八卷图志收录 9 张实景照片，设置了 21 个观察位置。翻到「封顶构造」，沿着左图戏台藻井的木构件看它们怎样旋向井心。再看右图，试着从六角外框旁选一根金色椽条，一直追到中心。

<table>
<tr><th width="43%">宁波 · 秦氏支祠戏台</th><th width="57%">Unity · 旋转叠枋藻井</th></tr>
<tr><td><img src="Unity/Assets/StreamingAssets/Garden/Photo-Stage.jpg" alt="宁波秦氏支祠戏台内旋向中心的藻井"></td><td><img src="docs/images/unity-ceiling.jpg" alt="仰视 Unity 旋转叠枋藻井，金色椽条从外圈旋向青绿井心"></td></tr>
</table>

左图由钉钉于 2021 年 10 月 30 日拍摄，见 [Wikimedia Commons 原图页](https://commons.wikimedia.org/wiki/File:Qin%27s_Ancestral_Temple_Theare_Stage_Ceiling.jpg)，采用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 许可。右图是参考旋转形态的设计练习。

**试一试**　在 Unity 营造中选择「旋转叠枋藻井」，将「藻井环数」设为 7，「每层转角」设为 18°。把转角调到 0°，观察椽条怎样变直，再调到 −18°，看看旋向如何反转。

在「图式研习」里，拖动分界线可以对照线稿和三维构件。旋转模型、拆开层次或切换式样，线稿会跟着变化。试完再点「应用到我的亭子」，把喜欢的式样带回营造。

| 斗拱 · 逐层拆开看出挑 | 藻井 · 从下方看旋枋 |
| :---: | :---: |
| ![单攒斗拱分层，左半为线稿，右半为实体](docs/images/unity-brackets.jpg) | ![旋转叠枋藻井的结构线稿与实体对照](docs/images/unity-spiral.jpg) |

**游园**　走到座栏前看花格的疏密，再抬头看藻井。天花中央层层内收的部分称为藻井，最中心的一块就是井心。可以从这里回到画样，改一瓣花，再回到亭中看整圈纹样的变化。

<details>
<summary>展开井心六式，从重瓣金莲到自绘曲线</summary>

![六种井心依次为日轮明珠、重瓣金莲、如意团云、自绘曲线、错金十瓣宝相花和素面圆心](docs/images/unity-medallions.png)

还可以分别调整浮雕起伏、边缘连珠数量和旋转角度。想画一幅完整的图案，可以把放射份数设为 1。

</details>

## 运行指南

[下载完整工程](https://github.com/michen2004/GeoAI-Pav/archive/refs/heads/main.zip)并解压，或克隆仓库。下面是 Windows 上的运行方式。网页和 Blender 共用一份工程，请保留这两个目录的相对位置。Unity 可以单独打开。

| 想体验什么 | 环境 | 从这里开始 |
| --- | --- | --- |
| [网页营造坊](Web) | Blender 5.3.1，支持 WebGL 2 的浏览器 | 双击 `Web/Start.cmd`，等待[本机营造坊](http://127.0.0.1:8792/)打开。网页需要本机服务，直接打开 HTML 无法生成模型。 |
| [几何节点工程](Blender/Qixia-Readable.blend) | Blender 5.3.1 | 打开 `Blender/Qixia-Readable.blend`，选中亭子，在修改器里调整参数，或进入几何节点工作区。 |
| [Unity 展项](Unity) | Unity 2022.3.62f3，Windows x64 | 用 Unity Hub 打开 `Unity` 目录，加载 [GardenDesk.unity](Unity/Assets/GardenDesk/Scenes/GardenDesk.unity)，点击 Play。 |

**Unity 操作**　按 `F2` 进入完整营造，成亭后按 `F3` 打开寻源。营造中按 `Ctrl + S` 保存方案，按 `Ctrl + O` 读取。网页与 Unity 的参数和式样有差异，建议分别保存方案。

<details>
<summary>启动设置、源码构建和导出</summary>

- 如果启动器找不到 Blender，把环境变量 `QIXIA_BLENDER` 设为 `blender.exe` 的完整路径。网页运行时双击 [Follow-Blender.cmd](Web/Follow-Blender.cmd)，可以在 Blender 临时副本中跟随网页设计。结束前先保存作品，再从网页菜单停止本机服务。
- [Web/site](Web/site) 已包含运行文件。修改前端源码时，在 [Web/source](Web/source) 依次运行 `npm install` 和 `npm run build`，生成 `compiled.js` 和 `../site/app.js`。
- Unity 编辑器的 **Garden Desk** 菜单提供 **Build Windows player** 和 **Export portfolio package**，分别用于生成 Windows 程序和导出展项包。

</details>

## 资料与许可

[实景照片署名、许可与史料出处](Unity/Assets/StreamingAssets/Garden/PhotoCredits.txt)按图志卷目列出。网页随附 [Vue](Web/licenses/Vue.txt) 与 [Three.js](Web/licenses/Three.txt) 的许可。Blender 内嵌字体的许可见工程文本编辑器。
