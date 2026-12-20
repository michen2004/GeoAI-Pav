import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'

// The Blender bridge emits one node per part. Each mesh shares a position buffer
// and the material groups point into consecutive ranges of one index buffer.
function packet(data) {
  let dv=new DataView(data)
  if (dv.getUint32(0,true)!==0x46546c67 || dv.getUint32(8,true)!==data.byteLength) throw Error('几何数据传输不完整')
  const end=20+dv.getUint32(12,true)
  const g=JSON.parse(new TextDecoder().decode(new Uint8Array(data,20,end-20)))
  function offset(a){ return end+8+g.bufferViews[a.bufferView].byteOffset+(a.byteOffset||0) }
  const update=new Map()
  for(let n of g.nodes||[]) {
    let ps=g.meshes[n.mesh].primitives, a=g.accessors[ps[0].attributes.POSITION], ix=g.accessors[ps[0].indices], type=ix.componentType===5123?Uint16Array:Uint32Array
    let geometry=new T.BufferGeometry(), materials=[], count=0
    for(const p of ps) {
      const j=g.accessors[p.indices]
      geometry.addGroup(count,j.count,materials.length)
      count+=j.count
      materials.push(g.materials[p.material])
    }
    geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(data,offset(a),a.count*3).slice(),3))
    geometry.setIndex(new T.BufferAttribute(new type(data,offset(ix),count).slice(),1))
    geometry.boundingBox=new T.Box3(new T.Vector3(...a.min),new T.Vector3(...a.max))
    geometry.boundingSphere=geometry.boundingBox.getBoundingSphere(new T.Sphere())
    update.set(n.extras.part,{geometry,materials,name:n.name})
  }
  return {update,...g.extras}
}
const toY=new T.Vector3(0,1,0)
export function studio(host,onPick,onMove) {
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(32,1,.06,800)
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:true})
  const el=renderer.domElement
  el.setAttribute('aria-label','栖霞亭三维视图，拖动旋转、滚轮缩放、点选构件')
  el.tabIndex=0; host.append(el)
  const gl=renderer.getContext(), debugInfo=gl.getExtension('WEBGL_debug_renderer_info')
  const software=!!debugInfo && /swiftshader|llvmpipe|basic render/i.test(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL))
  const ctrl=new OrbitControls(camera,el)
  ctrl.enableDamping=false;ctrl.minDistance=.35;ctrl.maxDistance=290;ctrl.zoomToCursor=true
  ctrl.autoRotateSpeed=1.1
  renderer.setPixelRatio(Math.min(software?1:1.7,window.devicePixelRatio||1))
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate=false
  scene.add(new T.HemisphereLight(0xfffaeb,0xefdbcd,1.65))
  const sun=new T.DirectionalLight(0xfff3d8,1.68)
  sun.position.set(38,76,-18);sun.target.position.set(0,14,0)
  sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
  Object.assign(sun.shadow.camera,{left:-37,right:37,top:37,bottom:-37,near:2,far:165})
  sun.shadow.normalBias=.045;sun.shadow.bias=-.00015
  scene.add(sun,sun.target)
  const fill=new T.DirectionalLight(0xe7f7ff,1.02)
  fill.position.set(22,20,46);scene.add(fill)
  const rim=new T.DirectionalLight(0xffedcb,1.25)
  rim.position.set(-30,20,10);scene.add(rim)
  const lamp=new T.PointLight(0xffeddb,0,60,1.5);scene.add(lamp)
  const floor=new T.Mesh(new T.PlaneGeometry(290,290),new T.ShadowMaterial({opacity:.19,color:0x354744}))
  floor.rotation.x=-Math.PI/2;floor.position.y=-.016;floor.receiveShadow=true
  const map=document.createElement('canvas');map.width=map.height=256
  const pen=map.getContext('2d'),grad=pen.createRadialGradient(128,128,0,128,128,127)
  for(const [v,col] of [[0,'#263f38bd'],[.59,'#30352ca1'],[.78,'#30352c44'],[1,'#30352c00']])grad.addColorStop(v,col)
  pen.fillStyle=grad;pen.fillRect(0,0,256,256)
  const shadow=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(map),transparent:true,depthWrite:false,opacity:.67}))
  shadow.rotation.x=-Math.PI/2;shadow.position.y=-.03
  scene.add(floor,shadow)
  let parts=new Map(),anchor='',applied=null,pending=null,section=0,wire=false,expanded=0,mark=0,turn=false,current='front',ready=false,queued=false
  const explodeBy={1:0,13:2,2:4,5:5,14:7,4:9,3:10,12:13,15:10,9:16,8:19,7:22,10:25,11:18}
  function material(source) {
    let p=source.pbrMetallicRoughness
    let mat=new T.MeshPhongMaterial({color:new T.Color().fromArray(p.baseColorFactor),
      specular:new T.Color().setScalar(.035+p.metallicFactor*.47),
      shininess:26+45*p.metallicFactor,flatShading:true,side:T.DoubleSide,wireframe:wire})
    mat.name=source.name
    mat.onBeforeCompile=shader=>{
      shader.vertexShader='varying vec3 vQxLocal;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvQxLocal=position;')
      shader.fragmentShader='varying vec3 vQxLocal;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
        vec3 vQ=floor(vQxLocal*vec3(33.,68.,34.));
        float mottling=fract(sin(dot(vQ,vec3(4.9898,31.233,19.267)))*4375.55);
        diffuseColor.rgb*=0.965+0.06*mottling+0.014*sin(vQxLocal.y*6.0+sin(vQxLocal.x*2.0)*1.7);`)
    }
    return mat
  }
  function discard(id) {
    const ob=parts.get(id)
    if(ob){scene.remove(ob);ob.geometry.dispose();ob.material.forEach(m=>m.dispose());parts.delete(id)}
  }
  const phases={1:1,13:1,2:2,5:3,4:4,3:5,12:6,15:6,8:7,9:7,7:8,10:9,11:9,14:9}
  let step=0,pinsOn=false
  const captions=new Map()
  const labels=[[10,'宝顶',1],[7,'筒板瓦',-1],[3,'斗拱',1],[4,'额枋',-1],[2,'檐柱',1],[5,'座栏',-1],[13,'石栏',1],[1,'台明',-1]]
  const markLayer=document.createElement('div')
  markLayer.className='projection';host.append(markLayer)
  for(let [id,title,side] of labels){
    let el=document.createElement('button')
    el.className='inscription '+(side<0?'fromL':'fromR')
    el.textContent=title
    el.onclick=()=>onPick(id);el.hidden=true
    captions.set(id,el);markLayer.append(el)
  }
  function placeLabels(){
    if(!applied||!pinsOn)return
    let W=host.clientWidth,H=host.clientHeight
    const last={1:H<480?22:58,'-1':H<480?22:58},gap=H<480?24:35,limit=H-(H<480?57:98)
    for(let [id,title,side] of labels){
      let ob=parts.get(id),tag=captions.get(id)
      tag.hidden=true
      if(!ob?.visible)continue
      let b=ob.geometry.boundingBox,cc=b.getCenter(new T.Vector3()),w=b.getSize(new T.Vector3())
      // Project a vertex on the near side of each actual component.
      const buf=ob.geometry.attributes.position,local=new T.Vector3(),delta=local.clone()
      let right=new T.Vector3(1,0,0).applyQuaternion(camera.quaternion)
      let out=new T.Vector3(0,0,1).applyQuaternion(camera.quaternion)
      let best=Infinity,ctr=cc.clone()
      let horizontal=side*w.x*({10:.17,7:.31,5:.255,1:.19,13:.34,2:.35}[id]||.24)
      if(id===7)ctr.y=b.min.y+w.y*.33
      if(id===1)ctr.y=b.min.y+w.y*.34
      for(let j=0,inc=Math.max(1,Math.floor(buf.count/1800));j<buf.count;j+=inc){
        local.fromBufferAttribute(buf,j);delta.copy(local).sub(ctr)
        let score=Math.abs(delta.dot(right)-horizontal)/Math.max(1,w.x)+.56*Math.abs(delta.y)/Math.max(1,w.y)-.63*delta.dot(out)/Math.max(1,w.z)
        if(score<best){best=score;cc.copy(local)}
      }
      if(id===2)cc.y=ctr.y
      cc.multiply(ob.scale).add(ob.position).project(camera)
      let dx=(cc.x+1)*W*.5,dy=(1-cc.y)*H*.5
      if(Math.abs(cc.z)>1||dx<0||dx>W||dy<0||dy>H)continue
      let y=Math.max(last[side]+gap,Math.min(limit-gap,dy)),x=side<0?Math.max(12,dx-Math.min(175,W*.195)):Math.min(W-83,dx+Math.min(125,W*.132))
      if(y>limit)continue
      last[side]=y
      let a=dx-x-(side<0?(W<=760?54:64):0),z=dy-y
      tag.style.cssText='left:'+x+'px;top:'+y+'px;--span:'+Math.hypot(a,z)+'px;--dir:'+Math.atan2(z,a)+'rad'
      tag.hidden=false
    }
  }
  function makePhase(n){
    step=n;positions()
    look('corner')
  }
  function render() {
    queued=false
    if(turn)ctrl.update()
    const ground=!!parts.get(1)?.visible && camera.position.y>0
    floor.visible=ground;shadow.visible=ground
    lamp.position.copy(camera.position);lamp.intensity=['ceiling','heart','under'].includes(current)?95:current==='edit5'?1.5:current==='edit10'?2.3:17
    renderer.render(scene,camera);placeLabels()
    if(turn)invalidate()
  }
  function invalidate(shadows=false) {
    if(shadows===true)renderer.shadowMap.needsUpdate=true
    if(!queued){queued=true;requestAnimationFrame(render)}
  }
  ctrl.addEventListener('change',()=>invalidate())
  ctrl.addEventListener('start',()=>{if(turn){spin(false);onMove()} })
  function resize(){
    let w=host.clientWidth,h=host.clientHeight
    if(!w||!h)return
    camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false)
    invalidate()
  }
  new ResizeObserver(resize).observe(host);resize()
  function spin(v){turn=ctrl.autoRotate=v;invalidate()}
  function bounds(){
    let box=new T.Box3()
    for(const ob of parts.values())if(ob.visible)box.union(ob.geometry.boundingBox.clone().translate(ob.position))
    return box
  }
  function look(name='front') {
    if(!parts.size)return
    let box=bounds()
    if(box.isEmpty())return
    let center=box.getCenter(new T.Vector3()),s=box.getSize(new T.Vector3())
    camera.fov=32
    let turn0=(applied.yaw||0)*Math.PI/180
    let dir=new T.Vector3(1,.295,.405)
    if(name==='top')dir.set(.001,1,0)
    if(name==='under')dir.set(1,-.41,.38)
    if(name==='corner')dir.set(1,.85,.65)
    let target=center.clone(),dist=Math.max(s.x,s.z,s.y)*2.28
    if(name==='ceiling'||name==='heart'){
      let ob=parts.get(15)||parts.get(12)||parts.get(9)
      if(ob){
        let mid=ob.geometry.boundingBox.getCenter(new T.Vector3()).add(ob.position)
        target.set(0,mid.y,0)
        let half=name==='heart'&&parts.has(15)?ob.geometry.boundingBox.getSize(new T.Vector3()).x*.64:applied.radius*applied.beamRatio*1.05
        target.y=name==='heart'?mid.y:parts.get(12)?.geometry.boundingBox.min.y+expanded*13||mid.y
        dist=half*1.14/(Math.min(1,camera.aspect)*Math.tan(16*Math.PI/180))
        if(applied.solo&&applied.layer===3&&name!=='heart')dist*=1.32
        let limit=Math.max(6,target.y-applied.tiers*applied.course-1.2)
        if(!applied.solo && dist>limit){dist=limit;camera.fov=Math.min(122,360/Math.PI*Math.atan(half*1.11/(dist*Math.min(1,camera.aspect))))}
        dir.set(.00008,-1,0)
      }else name='front'
    }
    dir.applyAxisAngle(toY,turn0).normalize()
    if(name!=='ceiling'&&name!=='heart'){
      let right=new T.Vector3().crossVectors(toY,dir).normalize()
      let vertical=new T.Vector3().crossVectors(dir,right).normalize()
      let maxZ=1
      for(const ob of parts.values())if(ob.visible){
        const bb=ob.geometry.boundingBox
        for(let j=0;j<8;j++){
          let pt=new T.Vector3(j&1?bb.max.x:bb.min.x,j&2?bb.max.y:bb.min.y,j&4?bb.max.z:bb.min.z).add(ob.position).sub(center)
          maxZ=Math.max(maxZ,pt.dot(dir)+Math.max(Math.abs(pt.dot(right))/camera.aspect,Math.abs(pt.dot(vertical)))/Math.tan(Math.PI*16/180))
        }
      }
      dist=maxZ*(host.clientHeight<470 ? 1.15:1.08)
      if(name==='under'&&parts.get(3)?.visible&&parts.get(2)?.visible){target.y=applied.tiers*applied.course+applied.height-1+expanded*9;dir.set(1,-.175,.25).applyAxisAngle(toY,turn0).normalize();dist=Math.max(31,applied.radius*3.33)/Math.min(1,camera.aspect)}
      if(name==='front'&&!applied.solo&&!section)target.y-=s.y*.118
    }
    if(name.startsWith('edit')){
      let id=Number(name.slice(4)),m=parts.get(id),n=applied.sides
      if(m){
        const bb=m.geometry.boundingBox,ctr=bb.getCenter(new T.Vector3()).add(m.position)
        const size=bb.getSize(new T.Vector3())
        const base=applied.tiers*applied.course, R=applied.radius*Math.cos(Math.PI/n)
        let i=0
        if(id===5)while(i<n&&[applied.gate1,applied.gate2,applied.gate3,applied.gate4].includes(i+1))i++
        const front=new T.Vector3(1,0,0).applyAxisAngle(toY,turn0-i*2*Math.PI/n)
        const outside=front.clone()
        if(id===10){
          target.copy(ctr)
          dir.set(1,.095,.06)
          dist=Math.max(size.y,size.x/Math.min(1,camera.aspect))*2.54
        }else if(id===4||id===5){
          target.copy(front).multiplyScalar(R)
          target.y=base+(id===5?applied.seatHigh+applied.rest*.55:applied.height-applied.stack-.39)+m.position.y
          if(id===4)target.y=ctr.y
          dir.copy(outside);dir.y=id===5?.22:-.16
          dist=Math.max(6.2,Math.min(id===5?11:24,applied.radius*Math.sin(Math.PI/n)*(id===5?1.55:3.9)))/Math.min(1,camera.aspect)
        }else {
          target.copy(ctr);dir.set(1,.22,.42);dist=Math.max(size.y,size.x/Math.min(1,camera.aspect),size.z)*2.32
        }
        dir.normalize()
      }
    }
    camera.far=Math.max(900,dist*5);ctrl.maxDistance=Math.max(360,dist*2.22)
    camera.near=Math.min(1,dist*.009);camera.updateProjectionMatrix();current=name
    ctrl.target.copy(target)
    camera.position.copy(target).addScaledVector(dir,dist)
    ctrl.update();invalidate()
  }
  function highlight(v){
    mark=v
    for(const [id,ob] of parts)ob.material.forEach(m=>m.emissive.setHex(id===mark?0x562602:0))
    invalidate()
  }
  function positions(){
    if(!applied)return
    const dh=pending?pending.height-applied.height:0
    const under=applied.course*applied.tiers
    for(const [id,ob] of parts){
      ob.visible=(!section||id===section)&&(!step||phases[id]<=step)
      ob.position.set(0,expanded*(explodeBy[id]||0),0);ob.scale.set(1,1,1)
      if(id===2){
        const ratio=1+dh/Math.max(.1,ob.geometry.boundingBox.max.y-under)
        ob.scale.y=Math.max(.05,ratio);ob.position.y+=under*(1-ob.scale.y)
      }else if(![1,5,13].includes(id))ob.position.y+=dh
      if(pending&&pending.solo) {
        let k=pending.layer
        if([1,2,5,13,14].includes(id)||([3,4].includes(id)&&(!pending.frame||k===3))||
         (k>=1&&[7,10,11].includes(id))||(k>=2&&id===8)||(k>=3&&id===9))ob.visible=false
      }
    }
    invalidate(true)
  }
  function accept(buf,d,focus){
    const pkt=packet(buf), old=applied
    const keep=new Map(pkt.parts.map(x=>[x.id,x]))
    for(const [id,ob] of parts)if((!keep.has(id)&&(!pkt.partial||pkt.changed.includes(id)))||pkt.update.has(id))discard(id)
    for(const [id,p] of pkt.update){
      const mesh=new T.Mesh(p.geometry,p.materials.map(material))
      mesh.name=p.name;mesh.userData={...keep.get(id)}
      mesh.receiveShadow=mesh.castShadow=true
      parts.set(id,mesh);scene.add(mesh)
    }
    if(section&&!parts.has(section))section=0
    applied=d;anchor=pkt.anchor;pending=null
    shadow.scale.setScalar(2.65*(d.radius+d.extension))
    positions();highlight(mark)
    if(!ready||focus||(old?.solo!==d.solo&&current!=='ceiling'&&current!=='heart'))look(focus||'front')
    else if(current.startsWith('edit')&&old&&(d.sides!==old.sides||d.height!==old.height||d.radius!==old.radius||d.rise!==old.rise||d.tipScale!==old.tipScale||d.yaw!==old.yaw))look(current)
    else if(['ceiling','heart'].includes(current)&&old&&(d.height!==old.height||d.radius!==old.radius||d.course!==old.course||d.tiers!==old.tiers||d.depth!==old.depth||d.coreRatio!==old.coreRatio))look(current)
    ready=true;invalidate(true)
    return {ms:pkt.ms,parts:[...parts.keys()],updated:pkt.update.size,triangles:[...parts.values()].reduce((s,x)=>s+x.userData.count,0),warn:pkt.warnings,anchor}
  }
  const pointer=new T.Vector2(),ray=new T.Raycaster()
  let start
  el.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY,e.button]})
  el.addEventListener('pointerup',e=>{
    if(!start||start[2]!==0||Math.hypot(start[0]-e.clientX,start[1]-e.clientY)>4)return
    let r=el.getBoundingClientRect()
    pointer.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2)
    ray.setFromCamera(pointer,camera)
    let hit=ray.intersectObjects([...parts.values()].filter(ob=>ob.visible),false)[0]
    onPick(hit?.object.userData.id||0)
  })
  return {accept,look,spin,highlight,software,phase:makePhase,annotate(v){pinsOn=v;markLayer.hidden=!v;invalidate()},
    get view(){return current},
    known:()=>({anchor,known:Object.fromEntries([...parts].map(([id,x])=>[id,x.userData.key]))}),
    preview(d){pending=d;positions()},
    explode(n){expanded=n;positions()},
    solo(id){section=id;positions();look('front')},
    zoom(factor){camera.position.sub(ctrl.target).multiplyScalar(factor).add(ctrl.target);ctrl.update();invalidate()},
    lines(val){wire=val;for(const ob of parts.values())ob.material.forEach(m=>{m.wireframe=wire;m.needsUpdate=true});invalidate()},
  }
}
