import {drawing,sheets,nibs} from './drawing.js'
import {createApp,reactive,toRefs,ref,computed,watch,onMounted,nextTick,h} from 'vue'
import {studio} from './studio.js'
import {render} from './compiled.js'
const sources={"twin":["故宫博物院《万春亭和千秋亭》","https://www.dpm.org.cn/explore/building/236521.html"],"ring":["中国非物质文化遗产网《朱金漆木雕》","https://www.ihchina.cn/Article/Index/detail?id=10230"],"spiral":["上海市政府新闻办·天后宫修复","https://www.shio.gov.cn/TrueCMS/shxwbgs/ywts/content/5ba517cd-b6b2-4459-a33d-b1ee82b40b51.htm"],"lotus":["敦煌研究院《莫高窟第407窟》","https://www.dha.ac.cn/info/1425/3569.htm"],"pavilion":["故宫博物院《攒尖顶》","https://www.dpm.org.cn/lemmas/241403.html"],"bracket":["故宫博物院《斗栱千千万》","https://www.dpm.org.cn/architectural_art/246282.html"],"mei":["故宫博物院《碧螺亭》","https://www.dpm.org.cn/explore/building/236435.html"],"well":["故宫博物院《御花园东井亭》","https://www.dpm.org.cn/explore/building/236530.html"],"exporter":["Blender 的 glTF 导出说明","https://docs.blender.org/manual/en/5.3/addons/scene_gltf2.html"],"gl":["Three.js 模型加载","https://threejs.org/docs/pages/GLTFLoader.html"],"draco":["Draco 解码","https://threejs.org/docs/pages/DRACOLoader.html"],"unity":["Unity 编辑器导入","https://docs.unity3d.com/Packages/com.unity.cloud.gltfast@6.10/manual/ImportEditor.html"],"run":["Unity 运行时加载","https://docs.unity3d.com/Packages/com.unity.cloud.gltfast@6.10/manual/ImportRuntime.html"]}
const stories=[["放射叠涩","明 · 北京｜御花园","两座亭子，哪里不同？","万春亭和千秋亭建于明嘉靖十五年（1536）。两亭形制相同，藻井彩画却略有差别。亭内藻井都置有贴金盘龙。","把视线从外圈移向中心，数一数逐层收小的井枋。在同一副井架里换一幅井心，体会两亭同中有异的设计。","twin","空间比较","选同一副井架，试两种井心。"],["旋转叠枋","上海 · 天后宫戏台｜修复记录","木头怎样让眼睛感到旋转？","上海天后宫戏台修复资料记载，圆形木藻井用十六个螺旋形花板逐层挑起，整座藻井汇集了七百余件木构件。","沿着相邻两圈的金色角钉找出错位。这里用逐层转角表现旋势，真实戏台的花板与斗栱做法更复杂。","spiral","形态对照","观察相邻井枋转过的角度。"],["圆光伞盖","浙江 · 宁波｜朱金漆木雕","方角之内，如何安放一轮圆？","宁波秦氏支祠戏台的藻井以同心圆组织穹顶，匠人用贴金和彩绘强调层次。藻井也出现在戏台这样的公共活动空间。","先看外圈转角，再看一圈圈木枋。这里把同心圆的构图放入多边形亭口，伞盖是本项目为这款造型取的名字。","ring","构图借鉴","圆枋、放射椽与外圈转角。"],["重瓣莲花","隋 · 敦煌｜莫高窟第 407 窟","一瓣莲花，怎样开满穹顶？","隋代的第 407 窟把莲花画在窟顶。方井中央画了四层八瓣莲花，花心有三只追逐的兔子。三只耳朵两两共用，画面便有了旋转的动势。","这里借用层层围绕中心的构图，把平面莲瓣做成三排立体构件。试画一瓣，让它在井心绕成八瓣。","lotus","纹样借鉴","八瓣取意自壁画，井架是当代设计。"],["菱格锦","隋 · 敦煌｜莫高窟第 407 窟","菱格原来在花的外面？","第 407 窟的莲花井心外围还有多层菱格莲花边饰与垂幔纹。中心用曲线，外缘用连续的几何图形，层次由此分开。","这一款把边饰中的菱格放大，改作两组交叉斜棂。试着沿一根斜棂追到下一圈，找它与另一方向的交点。","lotus","纹样转化","从绘制的边饰到交叉的斜棂。"]]
const icons={"base":"M2 19h20M5 16h14M6 15V9m12 6V9M3 8q5 .5 9-5 4 5 9 5l-3 2H6Z M9 11v4m6-4v4 M12 3V1","stone":"M2 20h20M4 20V6H2l2-3 2 3H4m16 14V6h-2l2-3 2 3h-2M4 9h16M4 16h16M8 10v5m8-5v5M4 18h16M10 12l2-2 2 2-2 2Z","wood":"M2 4h20v3H2zM5 7v11H4v3h5v-3H8V7m8 0v11h-1v3h5v-3h-1V7M4 18h5m6 0h5M10 12l2-2 2 2-2 2Z","bracket":"M2 4h20M4 4v3h4V4m8 0v3h4V4M3 9q9 6 18 0M3 9v3q3 3 7 3v6h4v-6q4 0 7-3V9M9 16h6M12 4v7","roof":"M1 14q7 0 11-10 4 10 11 10l-3 3H4ZM6 14q4 0 6-10 2 10 6 10M12 4V2m0 4v9M3 19h18","well":"M5 3h14l4 9-4 9H5l-4-9zM7 7h10l2 5-2 5H7l-2-5zM5 3l2 4m12-4-2 4m0 10 2 4M5 21l2-4M1 12h4m14 0h4M12 10l2 2-2 2-2-2Z","heart":"M12 12C3 5 10 1 12 1s9 4 0 11C5 21 1 14 1 12s4-9 11 0c9-7 11-2 11 0s-4 9-11 0c7 9 2 11 0 11s-9-4 0-11Z M5 5l2 2m12-2-2 2m0 10 2 2M5 19l2-2","paint":"M15 5l4 4M8 14 19 3l2 2-10 12ZM11 17q0 5-8 4 3-1 3-4 0-3 2-3M4 6h5m-5 4h3","fit":"M3 10V3h7m4 0h7v7m0 4v7h-7m-4 0H3v-7M8 12h8m-4-4v8","rotate":"M4 10a8 8 0 1 1 2 8M3 4v7l7-1M10 7l7 5-7 5Z","lines":"M12 2 2 7v10l10 5 10-5V7ZM2 7l10 5 10-5M12 12v10m0-20v10m-10 5 10-5 10 5","expand":"M12 2 2 7l10 5 10-5ZM2 12l10 5 10-5M2 17l10 5 10-5","minus":"M5 12h14","plus":"M5 12h14M12 5v14","undo":"M5 7h9a7 7 0 1 1 0 14H8M9 2 4 7l5 5","redo":"M19 7h-9a7 7 0 1 0 0 14h6M15 2l5 5-5 5","save":"M12 3v12M6 9l6 6 6-6M3 15v6h18v-6","up":"M12 16V4M7 9l5-5 5 5M3 15v6h18v-6","chev":"M6 9l6 6 6-6","hide":"M5 5l14 14M5 19 19 5","reset":"M4 10a8 8 0 1 1 2 8M3 4v7l7-1","book":"M12 6q-6-4-10-1v15q5-3 10 0 5-3 10 0V5q-4-3-10 1v14","dot":"M3 5h18M3 12h18M3 19h18M7 3v4m10 3v4M9 17v4"}
Object.assign(icons,{brush:'M21 3c-4 0-12 8-12 11l2 2c4-1 9-8 10-13ZM9 14c-6 1-2 5-7 7 6 1 9-1 9-5M14 8l3 3',hue:'M12 2a10 10 0 1 0 0 20c3 0 2-3 1-5s1-3 3-3h3c5 0 4-12-7-12ZM6 11h1m2-4h1m4 0h1m2 3h1',tag:'M4 4h16v12H9l-5 4ZM8 8h8m-8 4h5',find:'M17 10a7 7 0 1 0-14 0 7 7 0 0 0 14 0Zm-2 5 6 6',build:'M2 18h20M4 14h16M6 10h12M9 6h6M12 3v3M4 18v3m16-3v3'})
const sections=[['base','形制','亭形与尺度','01'],['stone','台明','台基与石栏','02'],['wood','梁柱','梁柱与座栏','03'],['bracket','斗拱','斗拱与铺作','04'],['roof','屋盖','瓦作与宝顶','05'],['well','藻井','梁架与藻井','06'],['heart','井心','井心纹样','07'],['paint','彩绘','彩枋与题匾','08']]
const groups={1:'stone',2:'wood',3:'bracket',4:'paint',5:'wood',7:'roof',8:'roof',9:'roof',10:'roof',11:'roof',12:'well',13:'stone',14:'paint',15:'heart'}
const views=[['front','全亭'],['corner','鸟瞰'],['top','俯视'],['under','檐下'],['ceiling','仰视']]
const files=[['blend','Blender 工程','可编辑的几何节点与曲线 · .blend'],['glb','三维模型','当前构件组合 · 全精度分件 GLB'],['json','设计参数','保存后可再次导入 · JSON']]
const excerpts={
  base:['','屋顶 · 攒尖','屋脊汇向哪里？','从檐角沿脊向上，攒尖顶的几道脊在屋顶中心汇合。方、六角和八角平面都可以用这种屋顶。','在俯视图中切换四角、六角、八角，数一数屋脊，再看看每一条与柱网的关系。','pavilion','试做'],
  stone:['','北京 · 御花园东井亭','莲花在哪里？','东井亭的考察记录分别描述白石栏板、云龙望柱头和覆莲柱础。看似成套的石作，各部位有各自的纹样。','我们的莲花放在石栏板上。将莲华卷草栏板与素栏板对照，看看阴影和透空怎样改变。','well','部位对照'],
  wood:['','北京 · 御花园东井亭','四根柱能托起几边屋架？','东井亭的下部为方形，借转角桁把上部变为八方形。在井亭上方还留着采光和取水用的开口。','栖霞亭采用规则柱网。切到四角，观察立柱和屋角是否一一对应。东井亭的转接方式提供了另一种思路。','well','结构比较'],
  bracket:['','北京 · 紫禁城','檐下的斗栱都叫什么？','按明清宫殿木作的常见称呼，转角有角科，柱间有平身科。斗栱由斗、栱等多件组合，位置和构造都有变化。','选「层叠挑昂与补间铺作」，把每间补间数从 0 改到 2。找出哪些构件跟着出现，看看哪些一直留在角柱上。','bracket','观察任务'],
  roof:['','北京 · 明嘉靖十五年','一把伞藏在哪里？','万春亭和千秋亭的重檐顶由下方的方形过渡到上方的圆形，明人用「一把伞」形容这类圆攒尖。','这里先看单檐攒尖。选择单显屋顶，再揭瓦看椽，观察木构件的放射方向。','twin','构造对照'],
  paint:['','清乾隆三十七年 · 碧螺亭','一枝梅能出现几次？','1772 年建成的碧螺亭，平面取意梅花，栏板、额枋彩画和天花也能找到梅花。','选择海棠团锦或贝塞尔彩绘，让纹样左右呼应。栖霞亭以自绘卷云为例，图案可在导出的工程里继续修改。','mei','纹样对照']
}
const tips={base:'尺寸沿用 Blender 工程单位。数值框可以直接输入。',stone:'分段为 0 时自动计算。可在全谱中为各物体指定 OBJ。',wood:'画样可编辑栏芯和柱的母线，全谱可指定替换网格。',bracket:'补间参数用于层叠挑昂。较大的出跳与铺作高度可能产生交叠。',roof:'每坡瓦列为 0 时自动排瓦。流畅模式降低断面采样，导出时自动恢复原始精度。',well:'梁数为 0 时随亭形变化。穹顶瓣数为 0 时取梁数的两倍。',heart:'放射份数为 1 时整幅居中。自绘曲线会写入下载的 Blender 文件。',paint:'匾额最多 40 个字符，在全谱中还可以选用本机字体和挂件模型。'}
const fmt=n=>Math.round(n*100)/100, clone=o=>JSON.parse(JSON.stringify(o))
const app=createApp({render,setup(){
 const d=reactive({})
 const s=reactive({tab:'base',fields:[],version:'',history:false,quality:'fast',error:'',notice:'',stopped:false,offline:false,busy:true,ready:false,saving:false,stats:'',cam:'front',picked:0,isolated:0,partNames:{},turn:false,wire:false,distance:0,dissect:false,menu:false,past:[],future:[]})
 const holder=ref(),file=ref(),scroll=ref(),pad=ref()
 let rt,token,defaults,booted=false,timer,hideTimer,active=false,pending=false,focus='',silent=false,historyTime=0,lastState,scheduleAt=0,rev=0
 const heading=computed(()=>sections.find(t=>t[0]===s.tab))
 const story=computed(()=>excerpts[s.tab]||stories[Math.max(0,d.style-7)]||stories[2])
 const tip=computed(()=>tips[s.tab])
 const lessonText=computed(()=>({base:'从上面看屋脊',wood:'切换到四角亭',roof:'揭瓦看椽',bracket:'试用补间铺作',stone:'查看莲纹石栏',paint:'查看彩枋',well:'自绘一瓣',heart:'编辑井心'})[s.tab])
 const dynamic={twist:()=>d.style===8,flowerCount:()=>d.style===10,flowerArch:()=>d.style===10,diamond:()=>d.style===11,inner:()=>d.bracketType===3,fork:()=>d.bracketType===2,infill:()=>d.bracketType===5,capType:()=>d.style<7,curve:()=>d.heart===3,ink:()=>d.heart===3,petals:()=>d.heart===3,stroke:()=>d.heart===3,plate:()=>[3,4].includes(d.heart),bend:()=>d.heart===3&&d.curve===1,lift:()=>d.heart===3&&d.curve===1,mirror:()=>d.paint===5,pair:()=>d.paint===5,paintLine:()=>d.paint===5,repeat:()=>d.paint>=4,board:()=>d.paint>=4,ratio:()=>d.paint>=4}
 const controls=computed(()=>s.fields.filter(f=>f.common&&f.group===s.tab&&(!dynamic[f.id]||dynamic[f.id]())).sort((a,b)=>['curve','ink'].includes(b.id)-['curve','ink'].includes(a.id)))
 const options=id=>s.fields.find(f=>f.id===id)?.options||[]
 const polygon=(n,r)=>Array.from({length:n},(_,i)=>[31+r*Math.cos((2*i+1)*Math.PI/n),29+r*Math.sin((2*i+1)*Math.PI/n)].join(',')).join(' ')
 const spokes=n=>polygon(n,24).split(' ').map(x=>'M31 29L'+x).join('')
 const notify=msg=>{s.notice=msg;clearTimeout(hideTimer);hideTimer=setTimeout(()=>s.notice='',2800)}
 const requested=()=>({...rt.known(),design:clone(d),quality:s.quality})
 async function post(route,body){
   const r=await fetch('/api/'+route,{method:'POST',headers:{'Content-Type':'application/json','X-Qixia':token},body:JSON.stringify(body)})
   if(!r.ok){let data=await r.json();if(r.status===403||r.status>499)s.offline=true;throw Error(data.error||'请求失败')}
   return r
 }
 function fail(e){
   s.offline=s.offline||/fetch|network/i.test(e.message)
   s.error=s.offline?'无法连接本机服务，请重新启动工作台后重试。':e.message
   s.busy=false
 }
 async function sync(){
   if(active||s.stopped||!booted)return
   let job=requested(),serial=rev
   active=true;pending=false;scheduleAt=0;s.busy=true
   try{
     let r=await post('model',job),buffer=await r.arrayBuffer()
     if(serial!==rev&&s.ready&&(!pending||job.design.solo!==d.solo))return
     const result=rt.accept(buffer,job.design,serial===rev?focus:'')
     if(serial===rev)focus='';s.ready=true;s.error='';s.offline=false;s.cam=rt.view
     if(s.picked&&!result.parts.includes(s.picked))pick(0)
     s.stats=result.parts.length+' 组构件   ·   '+fmt(result.triangles/10000)+' 万面   ·   '+result.ms+' ms'
     if(result.warn.length)notify(result.warn[0])
     if(serial!==rev)rt.preview(d)
   }catch(e){if(serial===rev){rt.preview(null);fail(e)}}
   finally{active=false;if(pending||serial!==rev){clearTimeout(timer);timer=setTimeout(sync,20)}else s.busy=false}
 }
 function schedule(){
   if(!booted)return
   rev++;pending=true;s.busy=true;s.error=''
   rt.preview(d)
   clearTimeout(timer)
   if(!scheduleAt)scheduleAt=performance.now()
   timer=setTimeout(sync,performance.now()-scheduleAt>180?0:78)
 }
 function update(){
   if(!booted)return
   for(let k of ['beamCount','flowerCount','tileCols']){let least=k==='tileCols'?2:3;if(d[k]>0&&d[k]<least){d[k]=(lastState?.[k]||0)>=least?0:least;return}}
   if(!silent){
     if(Date.now()-historyTime>470&&lastState){s.past.push(lastState);if(s.past.length>(JSON.stringify(lastState).length>60000?22:65))s.past.shift()}
     historyTime=Date.now();s.future=[]
   }
   silent=false;lastState=clone(d);schedule()
 }
 watch(d,update)
 watch(()=>s.quality,schedule)
 watch(()=>s.wire,v=>rt?.lines(v));watch(()=>s.turn,v=>rt?.spin(v))
 watch(()=>s.distance,v=>rt?.explode(v/100))
 function undo(redo=false){
   const from=redo?s.future:s.past,to=redo?s.past:s.future;if(!from.length)return
   to.push(clone(d));silent=true;historyTime=0
   Object.assign(d,from.pop());nextTick(()=>silent=false)
 }
 function go(k){
   s.tab=k;s.history=false;ui.mode='design';ui.codex=false
   nextTick(()=>{if(scroll.value)scroll.value.scrollTop=0})
 }
 function openTab(k){
   if(s.isolated||s.picked)pick(0)
   go(k)
   if(k==='well'||k==='heart'){
     if(!d.roof&&!d.solo)d.roof=true
     if(d.ceiling)view(k==='heart'&&d.style>=7?'heart':'ceiling')
   }else if(k!=='roof'&&d.solo){d.solo=false;focus='front';view('front')}
   else if((['heart','ceiling'].includes(s.cam)||s.cam.startsWith('edit'))&&!d.solo)view('front')
 }
 function pick(id){
   if(s.isolated&&id!==s.isolated)isolate(0)
   s.picked=id;rt?.highlight(id)
   if(id&&groups[id]){if(ui.mode==='history'){s.tab=groups[id];up()}else go(groups[id])}
 }
 function isolate(id){s.isolated=id;rt.solo(id);s.cam=rt.view}
 function view(k){
   if(!rt)return
   s.turn=false
   if(s.isolated)pick(0)
   if(k==='front'&&d.solo){d.solo=false;focus='front'}
   rt.look(k);s.cam=rt.view
 }
 function fit(){if(rt){rt.look(s.cam);s.cam=rt.view}}
 function toggleExpand(){
   if(ui.phase)phase(0);s.dissect=!s.dissect;s.distance=s.dissect?54:0
   nextTick(()=>view('corner'))
 }
 function toggleRoof(){
   if(ui.phase)phase(0);if(ui.plates)labelMode();pick(0);d.solo=!d.solo
   if(d.solo){d.layer=0;focus='corner'}else focus='front'
 }
 function setLayer(i){d.layer=i;focus=i===3?'ceiling':'corner'}
 function showWell(i){
   d.roof=true;d.ceiling=true;d.style=i+7
   s.distance=0;s.dissect=false;pick(0)
   focus='ceiling';view('ceiling')
 }
 function learn(){
   let k=s.tab;s.history=false;ui.mode='design';ui.codex=false;pick(0)
   if(k==='base')view('top')
   if(k==='wood'){d.sides=4;focus='front';d.solo=false;view('front')}
   if(k==='bracket'){d.bracket=true;d.bracketType=5;d.solo=false;focus='under';view('under')}
   if(k==='stone'){d.solo=false;d.rail=true;d.railType=8;focus='front';view('front')}
   if(k==='paint'){d.solo=false;d.paintOn=true;d.paint=5;focus='front';view('front')}
   if(k==='roof'){d.solo=true;d.frame=false;setLayer(1)}
   if(k==='heart'||k==='well'){showWell(Math.max(d.style-7,0));connect('p424')}
 }
 function typeNumber(f,e){
   let value=e.target.valueAsNumber
   if(Number.isFinite(value)){value=Math.max(f.lo,Math.min(f.hi,value));d[f.id]=f.integer?Math.round(value):value}
   e.target.value=d[f.id]
 }
 function reset(){
   dr.beginPen('')
   historyTime=0;pick(0);closePanel();if(ui.phase)phase(0);if(ui.plates)labelMode();Object.assign(d,clone(defaults));s.distance=0;s.dissect=false;s.turn=false;s.wire=false
   focus='front';rt.look('front');s.cam='front';notify('已恢复栖霞亭初值，可撤销')
 }
 function restoreSection(){
   historyTime=0;for(let f of s.fields)if(f.section===s.tab)d[f.id]=clone(f.value)
 }
 const ui=reactive({mode:'design',draw:'p88',codex:false,search:'',area:'',page:'',plates:false,phase:0,palette:'',resource:{materials:{},objects:[],fonts:[]},key:'',help:false})
 const phases=[
  ['筑台','台明与踏步','台基定出地坪和入口，石栏在开口处断开。'],
  ['立柱','柱础与檐柱','按平面放柱，柱脚落在台面，柱顶确定梁架标高。'],
  ['安栏','座凳与栏芯','在没有出入口的开间安装座凳，观察栏芯分格。'],
  ['架枋','额枋与彩绘','环向枋材连接柱列，枋心可取对称纹样。'],
  ['铺作','斗拱与出跳','从斗口向外伸展，观察柱头与补间的区别。'],
  ['结井','梁架与藻井','抬头看层层收拢的井口，再看井心的纹样。'],
  ['布椽','角梁与椽列','角梁定下坡界，飞椽、连檐托起屋面。'],
  ['覆瓦','筒瓦与板瓦','沿坡面观察瓦垄如何在攒尖附近收口。'],
  ['安顶','宝顶与悬饰','宝顶落在各坡交汇处，最后看檐下的风铎与匾额。']
 ]
 const areas=[...sections.map(a=>[a[0],a[1]]),['color','材质']]
 const shapeFor={wood:'p88',roof:'p168',paint:'p435',heart:'p424',well:'p424',stone:'p333'}
 const record=()=>{historyTime=0}
 const index=computed(()=>Object.fromEntries(s.fields.map(f=>[f.id,f])))
 const art=drawing(d,ui,s,connect,record,notify)
 const artboard=art.svg,dr=reactive(art)
 const match=computed(()=>s.fields.filter(f=>(!ui.area||f.section===ui.area)&&(!ui.search.trim()||[f.socket,f.label,f.ref,f.panel,f.tip,...(f.options||[])].join(' ').toLowerCase().includes(ui.search.trim().toLowerCase()))))
 const volumes=computed(()=>[...new Set(match.value.map(f=>f.panel))])
 const folios=computed(()=>[...new Set(s.fields.filter(f=>f.kind==='material').map(f=>f.panel))])
 const groupsToShow=computed(()=>{
    if(ui.mode==='draw')return [['',dr.sheet[4].map(k=>index.value[k]).filter(Boolean)]]
    if(ui.mode==='color')return folios.value.filter(x=>!ui.palette||ui.palette===x).map(x=>[x,s.fields.filter(f=>f.kind==='material'&&f.panel===x)])
    if(!ui.codex)return [['',controls.value]]
    return volumes.value.filter(k=>!ui.page||ui.page===k).map(k=>[k,match.value.filter(f=>f.panel===k)])
 })
 const chapters=computed(()=>match.value.length)
 const byLabel=computed(()=>Object.fromEntries(s.fields.map(f=>[f.socket,f.id])))
 function bookmark(id){
    if(ui.phase)phase(0)
    ui.mode='design';s.history=false;ui.codex=true;ui.page='';ui.area='';ui.search=id||''
    up()
 }
 function up(){nextTick(()=>{if(scroll.value)scroll.value.scrollTop=0})}
 function mode(name){
    if(ui.phase)phase(0)
    ui.mode=name;s.history=name==='history';ui.help=false
    if(name==='draw')connect(shapeFor[s.tab]||ui.draw)
    if(name==='design'){ui.codex=false;ui.search='';ui.area='';ui.page=''}
    up()
 }
 function connect(k,want=true){
    if(!s.fields.length)return
    historyTime=0;ui.draw=k;ui.mode='draw';s.history=false
    if(s.picked||s.isolated)pick(0)
    if(ui.plates)labelMode()
    if(ui.phase)phase(0)
    if(s.dissect){s.dissect=false;s.distance=0}
    const [title,target,changes]=sheets[k]
    Object.assign(d,changes)
    if(k==='p424'&&d.style<7)d.style=9
    if((k==='p284'||k==='p278')&&d.style>=7){d.style=0;notify('切到放射穿梁，可从亭内看清雷公柱与垂饰。')}
    if(k==='p195'){const key=byLabel.value['生成筒瓦'];if(key)d[key]=true}
    if(k==='p88'&&new Set([d.gate1,d.gate2,d.gate3,d.gate4].filter(i=>i>0&&i<=d.sides)).size===d.sides){notify('每边都有入口，关闭一个入口即可显示座栏。')}
    d.solo=false;s.tab=index.value[k].section
    if(want){
       up()
       nextTick(()=>{dr.resetSelection();detail()})
    }
 }
 function detail(){
    if(s.isolated)pick(0)
    let id=dr.sheet[1]
    const cam=({15:'heart',12:'ceiling',9:'corner',7:'corner',14:'front',2:'front',13:'front'})[id]||'edit'+id
    view(cam);focus=s.busy?cam:''
 }
 function labelMode(){
   ui.plates=!ui.plates;rt?.annotate(ui.plates)
   if(ui.plates){
     if(ui.phase)phase(0)
     if(d.solo){d.solo=false;focus='front'}
     view('front')
   }
 }
 function phase(n){
   if(ui.plates&&n)labelMode()
   if(n&&d.solo){d.solo=false;focus='corner'}
   if(s.dissect){s.dissect=false;s.distance=0}
   pick(0);s.turn=false;ui.phase=n;rt?.phase(n)
   view(n===6?'ceiling':n?'corner':'front')
 }
 const themes=[
   ['丹楹黛瓦',['#a54d34','#325554','#dcaf63'],{}],
   ['青碧描金',['#18685c','#863e28','#c49852'],{210:'松石',211:'灰绿',214:'碧玉',217:'墨青',218:'青瓦',225:'哑金',226:'松石',368:'月白石',409:'松石',410:'绛红',412:'胡桃',413:'赭金',414:'碧玉',452:'浅金'}],
   ['本色素木',['#855c42','#493d32','#c2b9a6'],{210:'赭木',211:'栗壳',212:'胡桃',213:'栗壳',214:'栗壳',215:'古铜',225:'赭木',226:'胡桃',217:'黛青',218:'烟青',409:'栗壳',410:'赭木',411:'熟铜',371:'月白石',413:'胡桃',414:'榉木',451:'熟铜',452:'熟铜'}],
   ['月白青瓦',['#eae1d0','#456368','#bd7855'],{210:'月白石',211:'青灰石',212:'灰绿',214:'青白釉',216:'熟铜',217:'青白釉',218:'青瓦',219:'黛青',225:'灰绿',226:'灰绿',368:'月白石',409:'灰绿',410:'松石',411:'浅金',412:'墨青',414:'青白釉',451:'浅金',452:'白玉色'}]
 ]
 function colorTheme(i){
    record()
    const scheme=themes[i]
    for(let f of s.fields)if(f.kind==='material'){
       const word=scheme[2][f.id.slice(1)]
       d[f.id]=(word&&Object.keys(ui.resource.materials).find(n=>n.startsWith(word)))||f.value
    }
    notify('已设色 · '+scheme[0]+'，可撤销')
 }
 function branch(k){
    ui.mode='design';ui.codex=false;ui.search='';ui.page='';ui.area=''
    if(ui.phase)phase(0)
    openTab(k)
 }
 function rewind(f){record();d[f.id]=clone(f.value)}
 function low(f){return ui.codex||ui.mode!=='design'?f.lo:Math.min(d[f.id],f.start)}
 function high(f){return ui.codex||ui.mode!=='design'?f.hi:Math.max(d[f.id],f.end)}
 function vector(f,i,e){
    const v=e.target.valueAsNumber
    if(Number.isFinite(v)){const a=d[f.id].slice();a[i]=Math.max(f.lo,Math.min(f.hi,v));d[f.id]=a}
    e.target.value=d[f.id][i]
 }
 const gates=computed(()=>[d.gate1,d.gate2,d.gate3,d.gate4].filter((v,i,a)=>v>0&&v<=d.sides&&a.indexOf(v)===i))
 const gateDiagram=computed(()=>{
    const n=d.sides,step=2*Math.PI/n
    const point=(a,r)=>[93-Math.sin(a)*r,85+Math.cos(a)*r]
    return Array.from({length:n},(_,i)=>{
      const a=i*step
      return {i:i+1,draw:gates.value.includes(i+1),a:point(a-step/2,54),b:point(a+step/2,54),text:point(a,n>10?73:69)}
    })
 })
 function toggleGate(i){
    let a=gates.value.slice()
    if(a.includes(i))a.splice(a.indexOf(i),1)
    else if(a.length<4)a.push(i)
    else return notify('最多四个入口。再点一次红色编号可以关闭。')
    record()
    for(let j=1;j<=4;j++)d['gate'+j]=a[j-1]||0
 }

 const uses={
 p317:{rail:true,cap:5,p319:false},p320:{rail:true,p319:true},p331:{rail:true,railType:1,p329:3},p334:{rail:true,railType:5},p336:{rail:true,railType:0,relief:3},
 p440:{paintOn:true,paint:6,p74:false},p64:{shaft:5},p68:{p52:true,foot:4},p75:{p74:true},p89:{seat:true,p97:false,seatType:6},p98:{seat:true,p97:true},
 p428:{ceiling:true,roof:true,p407:false,heart:4},p156:{roof:true,wind:true,p155:2},p169:{roof:true,tip:true,tipType:6},p269:{roof:true,ceiling:true,style:5},p279:{roof:true,ceiling:true,p275:4,style:0},p285:{roof:true,ceiling:true,capType:4,p407:true,style:0},p206:{roof:true,tile:true,valance:3},p346:{plaque:true,plaqueType:3},p366:{light:true,lightType:4}}
 function useObject(k){
    record();Object.assign(d,uses[k]);d.solo=false
    if(k==='p428'&&d.style<7)d.style=9
    if(k==='p206')d[byLabel.value['檐口瓦当']]=true
    const cam=({p428:'heart',p169:'edit10',p89:'edit5',p440:'edit4',p269:'ceiling',p279:'ceiling',p285:'ceiling'})[k]||'front'
    focus=cam;view(cam)
 }
 function setAsset(f,v){record();d[f.id]=v}
 function assetItem(f,key,v){record();d[f.id]={...d[f.id],[key]:v}}
 async function readOBJ(e,f){
   const file=e.target.files?.[0]
   if(!file)return
   e.target.value=''
   try{
     if(file.size>4_000_000||!file.name.toLowerCase().endsWith('.obj'))throw Error('请选择 4 MB 以内的 OBJ')
     const xyz=[],tri=[]
     for(let raw of (await file.text()).split(/\r?\n/)){
       const line=raw.split('#')[0].trim()
       if(!line)continue
       const [kind,...rest]=line.split(/\s+/)
       if(kind==='v'){
          const x=rest.slice(0,3).map(Number)
          if(x.length!==3||!x.every(v=>Number.isFinite(v)&&Math.abs(v)<=10000))throw Error('顶点超出范围')
          xyz.push(...x.map(v=>Math.round(v*1e6)/1e6))
       }else if(kind==='f'){
          const face=rest.map(t=>{let i=Number(t.split('/')[0]);return i<0?xyz.length/3+i:i-1})
          if(face.length<3||face.some(i=>!Number.isInteger(i)||i<0))throw Error('面索引无效')
          for(let j=2;j<face.length;j++){
            if(tri.length>=30000)throw Error('请将模型简化到 1 万个三角面以内')
            tri.push(face[0],face[j-1],face[j])
          }
       }
       if(xyz.length>18000)throw Error('请将模型简化到 6000 个顶点以内')
     }
     if(!xyz.length||!tri.length||tri.some(i=>i>=xyz.length/3))throw Error('需要含顶点与面的 OBJ 模型')
     const mat=['p317','p320','p331','p334','p336','p68'].includes(f.id)?'月白石 · 石栏身':['p169','p428','p440','p156','p285'].includes(f.id)?'哑金 · 勾线':'赭木 · 梁架'
     const spec={label:file.name.slice(0,60),xyz,tri,axis:'Y',material:mat}
     const test={...d,[f.id]:spec}
     if(new Blob([JSON.stringify(test)]).size>1420000)throw Error('此方案的网格总量过大，请简化后再试')
     await post('prepare',{design:test})
     setAsset(f,spec);useObject(f.id)
     notify('已装配 '+spec.label+' · '+tri.length/3+' 个三角面')
   }catch(err){notify(err.message)}
 }

 function closePanel(){
    ui.mode='design';ui.codex=false;ui.search='';s.history=false;up()
 }

 function draft(obj){
    let p=obj.parameters,o=obj.drawing.outline
    return {...defaults,sides:p.sides,style:7+['radial','twist','umbrella','lotus','lattice'].indexOf(p.frame),heart:3,petals:p.repeat,spin:p.rotationDeg,text:obj.title,curve:1,bend:o[1][0],lift:100-o[2][1],ink:Math.max(0,['#f7ce79','#ff9071','#94d7b2','#fff3cf'].indexOf(p.color))}
 }
 async function readFile(e){
   let input=e.target,f=input.files[0];if(!f)return
   try{
     if(f.size>5500000)throw Error('参数文件过大')
     let x=JSON.parse(await f.text()),data=x.schema==='qixia.draft.v0.1'?draft(x):['qixia.live.v1','qixia.live.v2'].includes(x.schema)?x.design:null
     if(!data||!Object.hasOwn(data,'height'))throw Error('请选择本工作台保存的 JSON 文件')
     const result=await post('prepare',{design:data})
     const design=await result.json()
     closePanel();historyTime=0;pick(0);if(ui.phase)phase(0)
     focus=design.solo?'corner':'front'
     Object.assign(d,design)
     notify('已导入设计参数')
   }catch(err){notify(err.message)}finally{input.value=''}
 }
 async function save(k){
   s.menu=false
   if(dr.sel.pen){notify('请先收笔或取消这笔草稿');return}
   s.saving=true
   try{
     let blob
     if(k==='json')blob=new Blob([JSON.stringify({schema:'qixia.live.v2',template:'Qixia-Zaojing',design:d})],{type:'application/json'})
     else blob=await (await post(k,{design:d})).blob()
     const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=(d.text||'栖霞亭').replace(/[\\/:*?"<>|]/g,'_')+'-设计.'+k;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
     notify('已生成 '+k.toUpperCase()+' 文件')
   }catch(err){notify(err.message)}finally{s.saving=false}
 }
 async function stop(){
    s.menu=false;if(!confirm('停止本机 Blender 服务？请先保存需要的设计。'))return
    try{await post('stop',{});s.stopped=s.offline=true;s.error='服务已停止。双击启动文件可再次使用。'}catch(e){fail(e)}
 }
 async function reconnect(){
   s.error='';s.busy=true
   try{
     const res=await fetch('/api/schema'),api=await res.json()
     token=api.token;s.version=api.version;s.partNames=api.parts;ui.resource=api.resources
     defaults=Object.fromEntries(api.fields.map(f=>[f.id,f.value]))
     if(!rt){
       try{rt=studio(holder.value,pick,()=>{s.turn=false})}
       catch(e){throw Error('三维视图启动失败，请使用支持 WebGL 2 的浏览器并开启硬件加速。')}
     }
     if(!booted){
       const snapshot=await fetch('/api/live',{headers:{'X-Qixia':token}})
       if(!snapshot.ok)throw Error('无法读取当前设计，请重试。')
       const last=await snapshot.json()
       Object.assign(d,defaults,last.design)
       if(d.solo)focus=d.layer===3?'ceiling':'corner'
       await nextTick();lastState=clone(d);booted=true
     }
     s.fields=api.fields
     s.offline=false;await sync()
   }catch(e){fail(e)}
 }
 onMounted(()=>{
   window.addEventListener('keydown',e=>{
     if(e.key==='Escape'){s.menu=false;pick(0);dr.beginPen('')}
     if(['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return
     if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();undo(e.shiftKey)}
   })
   reconnect()
 })
 return {...toRefs(s),d,icons,sections,sources,views,files,stories,heading,tip,controls,lessonText,story,holder,file,scroll,options,polygon,spokes,pick,zoom:f=>rt?.zoom(f),view,fit,go,openTab,isolate,setLayer,toggleRoof,toggleExpand,restoreSection,typeNumber,showWell,learn,ui,phases,areas,shapeFor,artboard,dr,volumes,folios,groupsToShow,chapters,mode,bookmark,connect,detail,labelMode,phase,themes,colorTheme,branch,rewind,low,high,vector,gates,gateDiagram,toggleGate,closePanel,sheets,nibs,up,readOBJ,setAsset,assetItem,useObject,readFile,save,reconnect,stop,reset,undo}
}})
app.component('ico',{props:['k'],setup:p=>()=>h('svg',{class:'ico',viewBox:'0 0 24 24','aria-hidden':'true'},[h('use',{href:'#ic-'+p.k})])})
app.mount('#app')
