# GeoAI-Pav · 案上有园

**一座可以从画样开始、走进去看的中国古亭。** 画一瓣花，把它绕中心排成八份，再走进亭子，抬头就能看见自己的纹样嵌在藻井中央。

![Unity 书案上的六角亭，竹影映在桌面上，亭子的石阶朝向观者](docs/images/unity-desk.jpg)

以「栖霞亭」为原型，这个项目把古亭的构造变成可以动手的设计体验。用 Unity 从一桌白模开始营造，带着自己的亭子去对照古建筑实景。打开 Blender，可以沿着几何节点查看柱网、斗拱和屋顶怎样一起变化。

[下载完整工程 ZIP](https://github.com/michen2004/GeoAI-Pav/archive/refs/heads/main.zip)　·　[Unity 案上有园](#unity-案上有园)　·　[Blender 几何节点](#blender-几何节点)　·　[运行指南](#运行指南)

## Unity 案上有园

第一次坐到书案前，桌上散放着 12 件白模。点一件起稿，定形筑台、立柱架梁，再覆瓦安顶。成亭后，作品回到书案上缓慢旋转，随后就能进入「寻源」和「游园」。

| 白模起稿 | 立柱架梁 | 覆瓦安顶 |
| :---: | :---: | :---: |
| ![书案上散放的柱、梁、瓦和装饰白模](docs/images/unity-start.jpg) | ![营造中的台基、立柱与斗拱](docs/images/unity-frame.jpg) | ![铺瓦安顶后的亭子](docs/images/unity-roof.jpg) |

**营造**　Unity 用 [C# 在本机生成网格](Unity/Assets/GardenDesk/PavilionMesh.cs)，运行时无需启动 Blender。进入完整营造后，可以调节 386 项参数，换斗拱铺作、调檐角起翘，或重画栏芯和井心。

**寻源**　八卷图志收录 9 张实景照片，设置了 21 个观察位置。右侧默认显示随照片切换的「实景参考式」，可随时点「我的亭子」并排查看自己的设计。翻到「封顶构造」，沿着左图戏台藻井的木构件看它们怎样旋向井心。再看右图，试着从六角外框旁选一根金色椽条，一直追到中心。

<table>
<tr><th width="43%">宁波 · 秦氏支祠戏台</th><th width="57%">Unity · 旋转叠枋藻井</th></tr>
<tr><td><img src="Unity/Assets/StreamingAssets/Garden/Photo-Stage.jpg" alt="宁波秦氏支祠戏台内旋向中心的藻井"></td><td><img src="docs/images/unity-ceiling.jpg" alt="仰视 Unity 旋转叠枋藻井，金色椽条从外圈旋向青绿井心"></td></tr>
</table>

左图由钉钉于 2021 年 10 月 30 日拍摄，见 [Wikimedia Commons 原图页](https://commons.wikimedia.org/wiki/File:Qin%27s_Ancestral_Temple_Theare_Stage_Ceiling.jpg)，采用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 许可。右图是参考旋转形态的设计练习。

**试一试**　在 Unity 营造中选择「旋转叠枋藻井」，将「藻井环数」设为 7，「每层转角」设为 18°。把转角调到 0°，观察椽条怎样变直，再调到 −18°，看看旋向如何反转。

**还可以看什么**　从万春亭的上下两重檐，到东井亭中央开孔的八角盝顶，再到浮碧亭的绿瓦黄剪边，逐一对照屋面和柱网的关系。参考式提取照片中的主要特征，省略环境与部分雕饰。万春亭、千秋亭的盘龙井心在模型中以团花和卷云示意。

### 把实景参考式用到自己的亭子上

在「寻源 → 实景对照」里换照片，选「实景参考式」，点击模型下方的应用按钮。第一卷「亭与形制」会应用整亭形制和设色，保留题字和自绘曲线。其他卷只应用对应部件。比如在「屋顶瓦作」里选万春亭，就能把重檐和配套宝顶安到原来的六角柱网上。

| 万春亭 · 重檐 | 东井亭 · 盝顶 | 浮碧亭 · 抱厦 |
| :---: | :---: | :---: |
| ![六角柱网上的双层黄瓦屋顶与宝瓶华盖](docs/images/unity-double.jpg) | ![四柱托八角盝顶，俯看中央天井](docs/images/unity-well.jpg) | ![沿入口伸出的抱厦，绿瓦配黄剪边](docs/images/unity-porch.jpg) |
| 调上檐半径比、檐间高度比和下檐抱出 | 调盝顶边数和天井开口比 | 调出深、宽度比、脊高比和剪边瓦行 |

也可以按 `F2` 进入「营造 → 瓦作与宝顶」。选「取法实景 · 屋顶」会带入示例配色和相应式样。只想换造型时，在「屋顶形制」里直接选，保留自己的配色。盝顶暂时隐藏宝顶和藻井，切回有顶心的形制即可恢复。若在盝顶上应用宝顶或封顶参考式，程序会改用单檐攒尖。按 `Ctrl + Z` 撤销，满意后点「成亭」更新书案。

**图式研习**　研习试样从自己的方案出发，拖动分界线可以对照线稿和三维构件。旋转模型、拆开层次或切换式样，线稿会跟着变化。试完再点「应用到我的亭子」，把喜欢的式样带回营造。

| 斗拱 · 逐层拆开看出挑 | 藻井 · 从下方看旋枋 |
| :---: | :---: |
| ![单攒斗拱分层，左半为线稿，右半为实体](docs/images/unity-brackets.jpg) | ![旋转叠枋藻井的结构线稿与实体对照](docs/images/unity-spiral.jpg) |

**游园**　走到座栏前看花格的疏密，再抬头看藻井。天花中央层层内收的部分称为藻井，最中心的一块就是井心。可以从这里回到画样，改一瓣花，再回到亭中看整圈纹样的变化。

<details>
<summary>展开井心六式，从重瓣金莲到自绘曲线</summary>

![六种井心依次为日轮明珠、重瓣金莲、如意团云、自绘曲线、错金十瓣宝相花和素面圆心](docs/images/unity-medallions.png)

还可以分别调整浮雕起伏、边缘连珠数量和旋转角度。想画一幅完整的图案，可以把放射份数设为 1。

</details>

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

## 运行指南

[下载完整工程](https://github.com/michen2004/GeoAI-Pav/archive/refs/heads/main.zip)并解压，或克隆仓库。下面是 Windows 上的运行方式。两个工程可单独使用。

| 想体验什么 | 环境 | 从这里开始 |
| --- | --- | --- |
| [几何节点工程](Blender/Qixia-Readable.blend) | Blender 5.3.1 | 打开 `Blender/Qixia-Readable.blend`，选中亭子，在修改器里调整参数，或进入几何节点工作区。 |
| [Unity 展项](Unity) | Unity 2022.3.62f3，Windows x64 | 用 Unity Hub 打开 `Unity` 目录，加载 [GardenDesk.unity](Unity/Assets/GardenDesk/Scenes/GardenDesk.unity)，点击 Play。 |

**Unity 操作**　按 `F2` 进入完整营造，成亭后按 `F3` 打开寻源。营造中按 `Ctrl + S` 保存方案，按 `Ctrl + O` 读取。共支持 16 个部位的贝塞尔画样，可另存 JSON 方案或导出 GLB 模型。

<details>
<summary>构建和导出</summary>

- Unity 编辑器的 **Garden Desk** 菜单提供 **Build Windows player** 和 **Export portfolio package**，分别用于生成 Windows 程序和导出展项包。

</details>

## 资料与许可

[实景照片署名、许可与史料出处](Unity/Assets/StreamingAssets/Garden/PhotoCredits.txt)按图志卷目列出。Blender 内嵌字体的许可见工程文本编辑器。
