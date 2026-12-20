import {computed,reactive,ref,nextTick,watch} from 'vue'
const cp=x=>JSON.parse(JSON.stringify(x)),fix=x=>Math.round(x*1e5)/1e5
const stroke=(coords,closed=false,k=.165)=>[closed,coords.map(([x,z],i)=>{
 const [ax,az]=coords[i-1]|| (closed?coords.at(-1):coords[i])
 const [bx,bz]=coords[i+1]|| (closed?coords[0]:coords[i])
 return [x,z,x-k*(bx-ax),z-k*(bz-az),x+k*(bx-ax),z+k*(bz-az)].map(fix)
})]
const ellipse=(x,y,w,h)=>stroke([[x+w,y],[x,y+h],[x-w,y],[x,y-h]],true,.276142)
const petal=(w,b,t)=>stroke([[0,b],[w*.77,b+(t-b)*.27],[w,b+(t-b)*.56],[0,t],[-w,b+(t-b)*.56],[-w*.77,b+(t-b)*.27]],true,.115)
const presets={
 p88:{
   '连钱':[ellipse(-.39,0,.59,.89),ellipse(.39,0,.59,.89),stroke([[-1,0],[0,1],[1,0],[0,-1]],true,.005)],
   '冰裂':[stroke([[-1,1],[-.28,.47],[-.45,-.22],[.13,-1]],false,.012),stroke([[-.28,.47],[.35,.33],[1,.64]],false,.012),stroke([[-1,-.7],[-.45,-.22],[.47,-.32],[1,-1]],false,.012),stroke([[.35,.33],[.47,-.32],[1,-.12]],false,.012)],
   '菱花':[stroke([[0,1],[.42,.46],[1,0],[.42,-.46],[0,-1],[-.42,-.46],[-1,0],[-.42,.46]],true,.04),ellipse(0,0,.41,.41)]
 },
 p168:{
   '葫芦':[stroke([[.56,0],[.74,.18],[.92,.67],[.76,1.1],[.3,1.39],[.59,1.77],[.56,2.07],[.22,2.41],[.16,2.7],[.016,2.78]])],
   '宝珠':[stroke([[.54,0],[.52,.19],[1.02,.64],[1.07,1.18],[.81,1.65],[.31,2.13],[.012,2.82]])],
   '三叠':[stroke([[.74,0],[.88,.2],[.52,.42],[.76,.62],[.41,.81],[.61,1.04],[.28,1.24],[.53,1.69],[.23,2.26],[.015,2.71]],false,.105)]
 },
 p435:{
   '如意':[stroke([[0,0],[.5,.62],[1,.68],[1.36,.49],[1.21,.2],[.92,.16],[.83,.35],[1.01,.43],[1.02,.3]]),stroke([[0,-.15],[.52,-.54],[1.04,-.52],[1.68,.05],[2.48,.19],[2.95,-.12],[3.7,.08]]),ellipse(2.21,-.15,.29,.15)],
   '卷草':[stroke([[0,0],[.5,.45],[1,.38],[1.4,-.2],[2.1,-.56],[2.7,-.18],[2.5,.37],[2.06,.29],[2.04,-.02],[2.27,.04]]),stroke([[.37,.4],[.94,-.38],[.65,-.47],[.49,-.26],[.68,-.13]]),stroke([[2.68,-.1],[3.22,.49],[3.63,.43],[3.37,.11],[3.02,.25]])],
   '团锦':[ellipse(0,0,.58,.58),ellipse(1.52,0,.65,.54),ellipse(1.52,0,.46,.34),stroke([[.42,0],[1.52,.84],[2.69,0],[1.52,-.84]],true,.09),ellipse(3.02,0,.31,.31)]
 },
 p424:{
   '双莲':[petal(.26,.09,.97),petal(.13,.31,.8),ellipse(0,.53,.024,.024)],
   '如意':[stroke([[0,.12],[.15,.55],[.27,.69],[.23,.84],[.1,.85],[0,.99],[-.1,.85],[-.23,.84],[-.27,.69],[-.15,.55]],true),ellipse(0,.68,.105,.117)],
   '星芒':[stroke([[0,.06],[.13,.49],[0,1],[-.13,.49]],true,.017),ellipse(0,.48,.04,.094)]
 }}
// These switches put the edited curve into the active construction.
export const sheets={
 p88:['栏芯',5,{seat:true,seatType:5,p97:false},'正面画一格，自动沿座栏分格。',['p84','panelCount','rest','p96','p225']],
 p168:['宝顶',10,{roof:true,tip:true,tipType:5},'以金线为轴，自下而上画半边轮廓。',['tipScale','p174','p175','p231']],
 p435:['额枋',4,{paintOn:true,paint:5,p74:false},'画卷草的半幅，左右对称时自动成对。',['mirror','pair','paintLine','repeat','ratio','p452']],
 p424:['井心',15,{roof:true,ceiling:true,heart:3,p407:false},'自绘一瓣绕井心放射，份数为 1 时使用整幅。',['petals','stroke','spin','scale','p451']],
 p333:['石栏花格',13,{rail:true,railType:4},'正视画一格，斜栏跟随踏步坡度。',['p332','bays','stairStyle']],
 p378:['莲栏卷草',13,{rail:true,railType:8,relief:5,p377:true},'右侧半幅自动镜像到莲纹两侧。',['p379','bays']],
 p316:['望柱头',13,{rail:true,cap:4,p319:false},'从基座向上画一条柱头母线。',['cap','railHigh']],
 p330:['石短柱',13,{rail:true,railType:1,p329:2},'调整短柱的旋转轮廓。',['p326','p328']],
 p65:['柱身',2,{shaft:4},'由下向上画柱身的收分与曲线。',['height','post']],
 p67:['柱础',2,{foot:3,p52:true},'沿中轴画半边柱础。',['post','p69','p70']],
 p145:['角梁',9,{roof:true,hip:3},'左端攒尖，右端檐角，端点自动贴合。',['rise','kick','p134']],
 p195:['筒瓦',7,{roof:true,tile:true,tileType:3},'从左到右勾勒筒瓦的断面。',['p196','tileRows','tileCols']],
 p266:['穿梁',12,{roof:true,ceiling:true,style:4},'从左侧承座向右侧檐口描梁底。',['p267','p268']],
 p278:['雷公柱',12,{roof:true,ceiling:true,p275:3},'母线随雷公柱高和半径适配。',['p276']],
 p284:['柱底垂饰',12,{roof:true,ceiling:true,capType:3,p407:true},'上端接雷公柱，适合画垂珠和收颈。',['p281','p282']],
 p365:['灯身',14,{light:true,lightType:3},'从灯底向上画出一半灯身。',['lightType','p371']]
}
export const nibs=Object.keys(sheets)
const axis=new Set(['p168','p316','p330','p65','p67','p278','p284','p365'])
const profile=k=>axis.has(k)||['p145','p266','p195'].includes(k)
export function drawing(d,ui,s,connect,record,notify) {
 const svg=ref(),sel=reactive({line:0,index:0,pen:'',snap:false,tangent:false})
 const sheet=computed(()=>sheets[ui.draw])
 const slot=computed(()=>s.fields.find(f=>f.id===ui.draw))
 const choices=computed(()=>Object.keys(presets[ui.draw]||{}))
 const data=computed(()=>d[ui.draw]||slot.value?.drawing||[])
 const many=computed(()=>!profile(ui.draw))
 const lathe=computed(()=>axis.has(ui.draw))
 const line=computed(()=>data.value[sel.line]||data.value[0])
 const point=computed(()=>line.value?.[1][sel.index]||line.value?.[1][0])
 const linked=computed(()=>Object.entries(sheet.value[2]).every(([k,v])=>d[k]===v)&&!(ui.draw==='p424'&&d.style<7))
 const cv=reactive({k:60,x:184,y:118})
 function size(){
   const pts=data.value.flatMap(v=>v[1])
   if(!pts.length)return
   let xs=pts.flatMap(p=>[p[0],p[2],p[4]]),zs=pts.flatMap(p=>[p[1],p[3],p[5]])
   let l=Math.min(...xs),r=Math.max(...xs),b=Math.min(...zs),t=Math.max(...zs)
   if(lathe.value){l=-r;b=Math.min(0,b)}
   if(ui.draw==='p424'){b=Math.min(0,b);l=Math.min(-.45,l);r=Math.max(.45,r)}
   if(ui.draw==='p435'||ui.draw==='p378')l=Math.min(l,0)
   cv.k=Math.min(312/Math.max(r-l,.2),180/Math.max(t-b,.2))
   cv.x=180-(l+r)*cv.k/2;cv.y=116+(t+b)*cv.k/2
 }
 const xy=(p,k=0)=>[cv.x+cv.k*p[k],cv.y-cv.k*p[k+1]]
 function grip(h){
    const p=point.value,a=xy(p),b=xy(p,h)
    let dx=b[0]-a[0],dy=b[1]-a[1],dist=Math.hypot(dx,dy)
    if(dist<.01)return [a[0]+(h===2?-16:16),a[1]]
    return dist>=15?b:[a[0]+15*dx/dist,a[1]+15*dy/dist]
 }
 const path=([loop,ps])=>{
    const pts=loop?[...ps,ps[0]]:ps
    return 'M'+xy(pts[0]).join(' ')+pts.slice(1).map((p,i)=>'C'+[...xy(pts[i],4),...xy(p,2),...xy(p)].join(' ')).join(' ')+(loop?'Z':'')
 }
 function resetSelection(){sel.line=0;sel.index=line.value?.[1]?.length>3?1:0;size()}
 watch(()=>ui.draw,resetSelection)
 watch(data,()=>{if(!data.value[sel.line])sel.line=0;if(!line.value?.[1][sel.index])sel.index=0})
 let drag=null
 const ink=ref([])
 function beginPen(job){
    if(job==='more'&&data.value.length>=20){notify('每个画样最多 20 笔');return}
    ink.value=[];sel.pen=job;drag=null;gesture=null
 }
 const usablePen=computed(()=>ink.value.length>=2)
 const painted=computed(()=>ink.value.length?path([false,ink.value]):'')
 let gesture
 function place(e){
    if(e.button!==0)return
    if(!sel.pen){
       if(e.target===svg.value||e.target.classList.contains('blankBoard')){
         gesture={id:e.pointerId,x:e.clientX,y:e.clientY,l:cv.x,t:cv.y}
         svg.value.setPointerCapture(e.pointerId)
       }
       return
    }
    e.preventDefault()
    if(ink.value.length>=220)return
    let [x,z]=loc(e)
    if(sel.snap){let u=10/cv.k;x=Math.round(x/u)*u;z=Math.round(z/u)*u}
    if(lathe.value)x=Math.max(.001,x)
    x=fix(x);z=fix(z)
    ink.value.push([x,z,x,z,x,z]);svg.value.setPointerCapture(e.pointerId)
    gesture={id:e.pointerId,pen:true,x,z}
 }
 function penMotion(e){
    if(!gesture||gesture.id!==e.pointerId)return
    if(gesture.pen){
       const {x,z}=gesture,[u,v]=loc(e)
       if(!ink.value.length)return
       const cap=x=>lathe.value?Math.max(.001,x):x
       ink.value[ink.value.length-1]=[x,z,cap(2*x-u),2*z-v,cap(u),v].map(fix)
    }else{
       const k=360/svg.value.getBoundingClientRect().width
       cv.x=gesture.l+k*(e.clientX-gesture.x)
       cv.y=gesture.t+k*(e.clientY-gesture.y)
    }
 }
 function finishPen(loop=false){
   if(!usablePen.value)return notify('在画板点出两个以上结点，再收笔')
   const v=sel.pen==='more'?cp(data.value):[]
   v.push([loop,cp(ink.value)])
   if(v.reduce((n,part)=>n+part[1].length,0)>220)return notify('合计最多 220 个结点，请删减笔画。')
   record();edit(v);sel.line=v.length-1;sel.index=0
   beginPen('');connect(ui.draw,false);size()
 }
 watch(()=>[ui.draw,ui.mode],()=>{if(sel.pen)beginPen('')})
 function start(e,i,j,handle){
   if(sel.pen)return
   if(e.button!==0)return
   sel.line=i;sel.index=j
   record()
   drag={id:e.pointerId,i,j,handle,at:loc(e),orig:point.value.slice()}
   svg.value.setPointerCapture(e.pointerId)
 }
 function loc(e){
   let p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.value.getScreenCTM().inverse())
   return [(p.x-cv.x)/cv.k,(cv.y-p.y)/cv.k]
 }
 function change(p,offset,x,y){
    let step=sel.snap?10/cv.k:0
    if(step){x=Math.round(x/step)*step;y=Math.round(y/step)*step}
    if(lathe.value)x=Math.max(.001,x)
    let a=p.slice(),dx=x-p[offset],dy=y-p[offset+1]
    if(!offset){for(let k of [2,4]){a[k]+=dx;a[k+1]+=dy}}
    else if(sel.tangent){a[6-offset]=2*p[0]-x;a[7-offset]=2*p[1]-y}
    a[offset]=x;a[offset+1]=y
    return a.map((v,i)=>fix(Math.max(lathe.value&&!(i%2)?.001:-500,Math.min(500,v))))
 }
 function edit(v){d[ui.draw]=v}
 function move(e){
   if(gesture){penMotion(e);return}
   if(!drag||e.pointerId!==drag.id)return
   let {at,i,j,handle:h,orig}=drag,pt=loc(e)
   const v=cp(data.value);if(!v[i]?.[1][j])return
   v[i][1][j]=change(orig,h,orig[h]+pt[0]-at[0],orig[h+1]+pt[1]-at[1])
   edit(v)
 }
 function end(){drag=null;gesture=null}
 function number(i,e){
    let x=e.target.valueAsNumber
    if(Number.isFinite(x)&&point.value){
       record()
       let v=cp(data.value),p=point.value
       v[sel.line][1][sel.index]=change(p,0,i?p[0]:x,i?x:p[1]);edit(v)
    }
    e.target.value=point.value[i]
 }
 function preset(name){
    record()
    edit(name?cp(presets[ui.draw][name]):null)
    connect(ui.draw,false);resetSelection()
 }
 const mid=(a,b)=>a.map((v,i)=>fix((v+b[i])/2))
 function action(key){
    let v=cp(data.value),[closed,ps]=v[sel.line],i=sel.index
    record()
    if(key==='insert'){
       if(!closed&&i===ps.length-1)i--
       let a=ps[i],b=ps[(i+1)%ps.length]
       const first=mid(a.slice(0,2),a.slice(4)),last=mid(b.slice(2,4),b.slice(0,2)),q=mid(a.slice(4),b.slice(2,4))
       const l=mid(first,q),r=mid(q,last)
       a.splice(4,2,...first);b.splice(2,2,...last)
       ps.splice(i+1,0,[...mid(l,r),...l,...r]);sel.index=i+1
    }else if(key==='remove'){
       if(ps.length>2){ps.splice(i,1);sel.index=Math.max(0,i-1)}
       else if(v.length>1){v.splice(sel.line,1);sel.line=0;sel.index=0}
       else return notify('最后一笔至少保留两个结点')
    }else if(key==='loop')v[sel.line][0]=!closed
    else if(key==='drop'){
       if(v.length===1)return
       v.splice(sel.line,1);sel.line=sel.index=0
    }else if(key==='plus'){
       if(v.length>=20)return notify('每个画样最多 20 笔')
       let a=(180-cv.x)/cv.k,b=(cv.y-116)/cv.k,j=42/cv.k
       v.push(stroke([[a-j,b],[a,b+.55*j],[a+j,b]]));sel.line=v.length-1;sel.index=1
    }else if(key==='smooth'){
       let pp=stroke(ps,closed)[1];ps[i]=pp[i]
    }else if(key==='corner'){
       const a=ps[i],prev=ps[i-1]||ps.at(-1),next=ps[i+1]||ps[0]
       ps[i]=[a[0],a[1],...prev.slice(0,2).map((x,j)=>fix(a[j]*.85+x*.15)),...next.slice(0,2).map((x,j)=>fix(a[j]*.85+x*.15))]
    }else if(key==='flip'){
       let all=v.flatMap(x=>x[1].map(y=>y[0])),t=Math.max(...all)+Math.min(...all)
       for(let [,pts] of v)for(let p of pts)for(let n of [0,2,4])p[n]=fix(t-p[n])
    }
    edit(v)
 }
 function zoom(k){cv.x=180+(cv.x-180)*k;cv.y=116+(cv.y-116)*k;cv.k*=k}
 return {ink,place,beginPen,finishPen,usablePen,painted,grip,svg,sel,cv,sheet,choices,slot,data,line,point,linked,many,lathe,xy,path,size,start,move,end,number,preset,action,resetSelection,zoom}
}
