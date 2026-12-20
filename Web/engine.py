"""Geometry Nodes adapter. All bpy calls are made on Blender's main thread."""
import bpy, sys, os, time, json, math, struct, hashlib, tempfile
from pathlib import Path
from collections import OrderedDict
import numpy as np

HOME = Path(__file__).resolve().parent
B = bpy.context
SCENE = B.scene
obj = next(o for o in SCENE.objects if o.name.startswith('栖霞亭') and any(m.type=='NODES' for m in o.modifiers))
mod = next(m for m in obj.modifiers if m.type=='NODES')
root = mod.node_group

sockets = {s.name:s for s in root.interface.items_tree if s.item_type=='SOCKET' and s.in_out=='INPUT'}
lookup = {k:s.identifier for k,s in sockets.items()}
def get(name):
    return mod.properties.inputs[lookup[name]]['value']
def assign(name,value):
    record = mod.properties.inputs[lookup[name]]
    if record['value'] != value:
        record['value'] = value
        return True
    return False
TITLES = {1:'台基与踏步',2:'立柱与柱础',3:'斗拱',4:'额枋彩绘',5:'座栏',7:'屋面瓦作',8:'椽列与瓦当',9:'角梁与屋脊',10:'宝顶',11:'风铎',12:'藻井与下架',13:'石栏',14:'匾额与挂饰',15:'井心'}
def group(tree,prefix):
    return next(n for n in tree.nodes if n.type=='GROUP' and n.node_tree.name.startswith(prefix+' ·'))
class Markers:
    """Install reversible, face-domain labels after instance evaluation."""
    def __init__(self):
        self.wires = []
        self.nodes = []
    def mark(self,tree,node,idx,attr):
        source = node.outputs[0]
        ends = [l.to_socket for l in source.links]
        self.wires.append((tree,source,ends))
        realize = tree.nodes.new('GeometryNodeRealizeInstances')
        tag = tree.nodes.new('GeometryNodeStoreNamedAttribute')
        self.nodes.extend([(tree,realize),(tree,tag)])
        tag.data_type='INT'
        tag.domain='FACE'
        tag.inputs['Name'].default_value=attr
        tag.inputs['Value'].default_value=idx
        tag.label = '网页分件 · '+TITLES[idx]
        for link in list(source.links):
            tree.links.remove(link)
        tree.links.new(source,realize.inputs[0])
        tree.links.new(realize.outputs[0],tag.inputs[0])
        output=tag.outputs[0]
        if tree==root and idx!=2:
            gate=tree.nodes.new('GeometryNodeSwitch')
            gate.input_type='GEOMETRY'
            gate.inputs[0].default_value=True
            tree.links.new(output,gate.inputs[2])
            self.nodes.append((tree,gate))
            self.gates[idx]=gate
            output=gate.outputs[0]
        for end in ends:
            tree.links.new(output,end)
    def select(self,subset):
        for i,gate in self.gates.items():
            desired=not subset or i in subset
            if gate.inputs[0].default_value!=desired:gate.inputs[0].default_value=desired
    def install(self):
        assert not self.wires
        self.gates={}
        for idx in TITLES:
            if idx == 15:
                t = group(group(root,'12').node_tree,'12g').node_tree
                self.mark(t,group(t,'12f'),15,'qx_detail')
            else:
                self.mark(root,group(root,'%02d'%idx),idx,'qx_detail' if idx==2 else 'qx_group')
    def restore(self):
        for tree,node in reversed(self.nodes):
            tree.nodes.remove(node)
        for tree,source,ends in self.wires:
            for end in ends:tree.links.new(source,end)
        self.nodes.clear()
        self.wires.clear()
markers=Markers()

def read(coll,field,width=1,kind=np.int32):
    out=np.empty((len(coll),width),kind)
    coll.foreach_get(field,out.ravel())
    return out[:,0] if width==1 else out

def evaluated():
    obj.update_tag()
    B.view_layer.update()
    ev=obj.evaluated_get(B.evaluated_depsgraph_get())
    return ev.data

def batches(mesh):
    pos=read(mesh.vertices,'co',3,np.float32)
    pos=pos[:,[0,2,1]].copy()
    pos[:,2]*=-1
    if not np.isfinite(pos).all():raise ValueError('模型坐标无效，请检查参数')
    tri=mesh.loop_triangles
    face=read(tri,'polygon_index')
    ids=read(tri,'vertices',3)
    mats=read(mesh.polygons,'material_index')[face]
    parts=read(mesh.attributes['qx_group'].data,'value')
    minor=mesh.attributes.get('qx_detail')
    if minor:
        detail=read(minor.data,'value')
        parts=np.where(detail>0,detail,parts)
    parts=parts[face]
    if not len(parts) or np.min(parts)<1:raise ValueError('存在无法识别的几何分支')
    boundaries=np.r_[0,np.flatnonzero(parts[1:]!=parts[:-1])+1,len(parts)]
    runs={}
    for a,z in zip(boundaries[:-1],boundaries[1:]):
        runs.setdefault(int(parts[a]),[]).append(slice(a,z))
    for idx,slices in sorted(runs.items()):
        local=ids[slices[0]] if len(slices)==1 else np.concatenate([ids[s] for s in slices])
        slots=mats[slices[0]] if len(slices)==1 else np.concatenate([mats[s] for s in slices])
        first,last=int(local.min()),int(local.max())
        if len(slices)==1:
            pts=pos[first:last+1]
            indices=local-first
        else:
            occupied=np.zeros(last-first+1,dtype=np.bool_)
            rel=local-first
            occupied[rel]=True
            lut=np.cumsum(occupied,dtype=np.int32)-1
            indices=lut[rel]
            pts=pos[first:last+1][occupied]
        yield idx,pts,indices,slots

# Explicit public controls, mapped by socket name. Bounds limit mesh density during interactive editing.
FIELDS = []
def add(group, key, name, title=None, rng=None, options=None):
    s=sockets[name]
    raw=get(name)
    f={'group':group,'id':key,'socket':name,'label':title or name,'value':round(raw,5) if isinstance(raw,float) else raw}
    if options is not None:
        f.update(kind='menu',options=options)
    elif s.socket_type=='NodeSocketMenu':
        sel=next(n for n in root.nodes if n.type=='MENU_SWITCH' and n.label==name)
        f.update(kind='menu',options=[j.name for j in sel.enum_items])
    elif type(raw)==bool:f['kind']='bool'
    elif type(raw)==str:f['kind']='text'
    else:
        assert rng,name
        f.update(kind='number',lo=rng[0],hi=rng[1],step=rng[2],integer=type(raw)==int)
    FIELDS.append(f)
def controls(section,rows):
    for line in rows.strip().splitlines():
        a=line.strip().split('|')
        k,name=a[:2]
        title=a[2] if len(a)>2 and a[2] else None
        rng=list(map(float,a[3].split())) if len(a)>3 else None
        add(section,k,name,title,rng)
controls('base',"""
sides|亭子边数|亭形边数|3 16 1
radius|柱圈半径||7 20 0.1
height|立柱高度 Z|柱高|11 36 0.1
post|柱半径||0.3 1.5 0.01
overhang|檐口出挑||1 10 0.1
yaw|入口朝向 °|朝向 °|-180 180 1
gate1|开口 1|开口一|0 16 1
gate2|开口 2|开口二|0 16 1
gate3|开口 3|开口三|0 16 1
gate4|开口 4|开口四|0 16 1
""")
controls('stone',"""
deck|台基样式
extension|台面外扩||2 13 0.1
tiers|台基层数||1 5 1
course|每层高度||0.4 2.6 0.02
stair|入口踏步
stepType|踏步样式
steps|踏步级数||1 12 1
stepWidth|踏步宽度||2 15 0.1
stepDepth|踏步进深||0.5 2.8 0.02
rail|台基石栏
stairRail|踏步两侧石栏
railType|石栏式样
stairStyle|梯栏式样
railHigh|石栏高度||1.5 7 0.05
bays|每边分段 · 0 自动|每边分段|0 6 1
cap|望柱头造型
relief|栏板浮雕
""")
controls('wood',"""
shaft|柱身样式
foot|柱础样式
rim|柱头束带
seat|围合座凳
seatType|栏芯样式
seatHigh|座面高度||1 4 0.05
seatWidth|凳面宽度||0.8 4 0.05
rest|靠背高度||0.6 5 0.05
panelCount|每间栏芯数 · 0 自动|每间栏芯数|0 10 1
""")
controls('bracket',"""
bracket|启用斗拱
bracketType|衔接样式|斗拱组合
stack|铺作高度||1.4 6 0.02
spread|沿梁伸展||0.4 2 0.02
jump|向外出跳||0.4 2 0.02
arm|拱厚||0.25 1.05 0.01
infill|每间补间铺作||0 5 1
inner|里跳长度比||0.2 1.7 0.02
fork|斜拱分叉角 °||8 64 1
beams|穿插梁与雀替
""")
controls('roof',"""
roof|显示屋盖
rise|屋顶举高||3 20 0.1
kick|檐角起翘||-1 5 0.05
hip|角梁线型
ridge|垂脊截面
eave|连檐与椽头
ridgeOn|垂脊与脊端
tile|显示实体瓦片|实体瓦片
tileType|筒瓦断面
tileRows|瓦行数||4 18 1
tileCols|每坡瓦列 · 0 自动|每坡瓦列|0 42 1
valance|瓦当样式
tip|宝顶
tipType|宝顶样式
tipScale|宝顶缩放||0.3 2 0.01
wind|檐角风铎
""")
controls('well',"""
ceiling|启用宝顶下架
style|梁架式样|梁架与藻井
rings|藻井环数||2 8 1
ribs|每边放射椽||2 18 1
coreRatio|井心径比||0.19 0.54 0.005
depth|藻井进深||0.4 3.8 0.02
twist|每层转角 °||-42 42 1
flowerCount|穹顶瓣数 · 0 随亭|穹顶瓣数|0 28 1
flowerArch|莲瓣拱起||0 1.4 0.02
stud|转角铜钉
back|藻井衬板
diamond|菱格交点缀钉
beamCount|梁数 · 0 随亭|梁数|0 16 1
wellRotate|梁架转角 °||-180 180 1
beamRatio|外端半径比||0.38 0.98 0.005
capType|柱底式样
""")
controls('heart',"""
heart|井心纹样
petals|井心放射份数|放射份数|1 36 1
stroke|井心描线直径|描线直径|0.008 0.12 0.002
spin|井心纹样旋转 °|纹样旋转 °|-180 180 1
scale|井心纹样缩放|纹样缩放|0.25 1.5 0.01
plate|保留井心底盘
""")
controls('paint',"""
paintOn|彩枋与铜线
paint|额枋纹样
mirror|彩绘左右对称
pair|彩绘上下对称
paintLine|彩绘描线直径||0.01 0.15 0.001
repeat|每枋单元数||1 4 1
board|保留枋心底框
ratio|彩绘保持长宽比
plaque|入口挂匾
text|匾额文字
plaqueType|匾额式样
light|檐下挂饰
lightType|挂件式样
""")
controls('view',"""
solo|单独显示屋顶
layer|屋顶单显范围
frame|单显时带斗拱和额枋
""")

# The modifier interface is authoritative. Common controls carry their v1 keys.
COMMON={f['socket']:f for f in FIELDS}
FIELDS=[]
ORIGINALS={}
CACHE={}
MESHES=[o.name for o in bpy.data.objects if o.type=='MESH' and o!=obj]
MATERIALS={m.name:['#'+''.join('%02x'%round(min(1,max(0,12.92*c if c<=.0031308 else 1.055*c**(1/2.4)-.055))*255) for c in m.diffuse_color[:3]),m] for m in bpy.data.materials}
FONTS={f.name:f for f in bpy.data.fonts}
fontfiles={}
for title,filename in [('楷体','simkai.ttf'),('行楷','STXINGKA.TTF'),('隶书','SIMLI.TTF'),('仿宋','simfang.ttf'),('宋体','simsun.ttc'),('黑体','simhei.ttf'),('微软雅黑','msyh.ttc')]:
    src=Path(os.environ.get('WINDIR','C:/Windows'))/'Fonts'/filename
    if src.is_file():fontfiles[title]=str(src)
def spline_data(curve):
    return [[bool(sp.use_cyclic_u),[[round(vec[i],5) for vec in (p.co,p.handle_left,p.handle_right) for i in (0,2)] for p in sp.bezier_points]] for sp in curve.splines]
def clean(x):
    return round(float(x),6)
def buildfields():
    for k,slot in sockets.items():
        v=get(k);kind=slot.socket_type[10:]
        parent=slot.parent
        path=[]
        while parent and parent.name:
            path.insert(0,parent.name)
            parent=parent.parent
        section={'01':'base','02':'stone','03':'wood','04':'bracket','05':'roof','06':'roof','07':'color','08':'paint'}[path[0][:2]]
        title=path[-1] if len(path)>1 else path[0].split('/')[-1].strip()
        if title.startswith(('宝顶下架','藻井 ·','雷公柱与垂饰')):section='well'
        if title.startswith('井心 ·'):section='heart'
        if title.startswith('额枋 · 彩绘') or k=='彩枋与铜线':section='paint'
        old=COMMON.get(k,{})
        f=dict(id=old.get('id','p'+slot.identifier.split('_')[-1]),socket=k,label=old.get('label',k),section=section,group=old.get('group',section),common=bool(old),panel=title,tip=slot.description,kind=kind.lower(),ref=slot.identifier)
        if kind in ('Int','Float','Vector'):
            lo=clean(slot.min_value);hi=clean(slot.max_value)
            if kind=='Vector':
                v=list(map(clean,v));f.update(lo=lo,hi=hi)
            else:
                integer=kind=='Int'
                if not integer:v=clean(v)
                step=1 if integer else min(old.get('step',.01),.001 if hi-lo<3 or abs(v*100-round(v*100))>.0001 else .01)
                f.update(kind='number',integer=integer,lo=lo,hi=hi,step=step,start=old.get('lo',lo),end=old.get('hi',hi))
        elif kind=='Menu':
            sel=next(n for n in root.nodes if n.type=='MENU_SWITCH' and n.label==k)
            f['options']=[j.name for j in sel.enum_items]
        elif kind=='Object':
            if v and v.type=='CURVE':
                ORIGINALS[k]=(v,v.data)
                f.update(kind='curve',drawing=spline_data(v.data),source=v.name)
                v=None
            else:v=v.name if v else ''
        elif kind in ('Font','Material'):v=v.name
        elif kind=='String':f['kind']='text'
        elif kind!='Bool':raise ValueError(k+' '+kind)
        f['value']=v
        FIELDS.append(f)
buildfields()
DEFAULT={f['id']:f['value'] for f in FIELDS}
assert len(DEFAULT)==len(sockets)
BY_ID={f['id']:f for f in FIELDS}
RESOURCES=dict(materials={n:c for n,(c,_) in MATERIALS.items()},objects=MESHES,fonts=list(FONTS)+list(fontfiles))
def legacy(data):
    if not isinstance(data,dict):return data
    d=dict(data)
    if any(k in data for k in ('bend','lift','ink','curve')):
        w,h,ink,sk=[d.pop(k,v) for k,v in [('bend',31),('lift',24),('ink',0),('curve',0)]]
        if type(w) not in (float,int) or type(h) not in (float,int) or type(ink)!=int or not 0<=ink<4:raise ValueError('旧版井心参数有误')
        d['p451']=['哑金 · 勾线','绛红 · 朱地彩画','碧玉 · 环佩','白玉色 · 雕花'][ink]
        if sk:
            paths=[]
            for sx,sz,y in [(1.,1.,0),(.48,.55,.23)]:
                a=w*sx*.01;t=y+.14*sz;u=y+.35*sz;b=y+.91*sz;c=y+(1-h*.01)*sz
                paths.append([True,[[0,t,-a,u,a,u],[0,b,a,c,-a,c]]])
            z=.51;r=.028;q=.552285*r
            paths.append([True,[[r,z,r,z-q,r,z+q],[0,z+r,q,z+r,-q,z+r],[-r,z,-r,z+q,-r,z-q],[0,z-r,-q,z-r,q,z-r]]])
            d['p424']=paths
    return d
def finite(x):return type(x) in (float,int) and math.isfinite(x)
def curve_ok(paths,k):
    if paths is None:return None
    if not isinstance(paths,list) or not 1<=len(paths)<=20:raise ValueError(k+'需有 1 至 20 笔')
    answer=[];count=0
    for entry in paths:
        if not isinstance(entry,list) or len(entry)!=2 or type(entry[0])!=bool or not isinstance(entry[1],list) or len(entry[1])<2:raise ValueError(k+'每笔至少两个结点')
        pts=[]
        for point in entry[1]:
            if not isinstance(point,list) or len(point)!=6 or not all(finite(x) and abs(x)<=500 for x in point):raise ValueError(k+'坐标或控制柄无效')
            pts.append([clean(x) for x in point])
        count+=len(pts)
        if count>220:raise ValueError(k+'结点过多')
        if not any(p!=pts[0] for p in pts[1:]):raise ValueError(k+'结点完全重叠')
        answer.append([entry[0],pts])
    return answer
def normalize(data):
    data=legacy(data)
    if not isinstance(data,dict) or any(k not in DEFAULT for k in data):raise ValueError('请使用工坊导出的设计文件')
    d={}
    for f in FIELDS:
        k=f['id'];v=data.get(k,DEFAULT[k]);kind=f['kind'];err=f['label']+' 的值无效'
        if kind=='bool':ok=type(v)==bool
        elif kind=='text':ok=isinstance(v,str) and len(v)<=40 and (not v or v.isprintable())
        elif kind=='curve':v=curve_ok(v,f['label']);ok=True
        elif kind=='object':ok=(isinstance(v,str) and (v=='' or v in MESHES)) or usermesh(v)
        elif kind=='material':ok=isinstance(v,str) and (v in MATERIALS or re.fullmatch('#[a-fA-F0-9]{6}',v))
        elif kind=='font':ok=isinstance(v,str) and (v in FONTS or v in fontfiles)
        elif kind=='menu':ok=type(v)==int and 0<=v<len(f['options'])
        elif kind=='vector':
            ok=isinstance(v,list) and len(v)==3 and all(finite(x) and f['lo']<=x<=f['hi'] for x in v)
            if ok:v=list(map(clean,v))
        else:
            ok=finite(v) and f['lo']-1e-6<=v<=f['hi']+1e-6 and (not f['integer'] or int(v)==v)
            if ok:v=int(v) if f['integer'] else clean(v)
        if not ok:raise ValueError(err)
        d[k]=v
    for k in ('beamCount','flowerCount'):
        if d[k] in (1,2):d[k]=3
    if d['tileCols']==1:d['tileCols']=2
    return d

def budget(d,quality):
    # Bound multiplication of high-density arrays before Blender allocates them.
    sides=d['sides'];span=2*d['radius']*math.sin(math.pi/sides)
    cols=d['tileCols'] or 2*(d['radius']*math.cos(math.pi/sides)+d['overhang'])*math.tan(math.pi/sides)/d['p184']
    top=d['solo'] or d['roof']
    below=not d['solo']
    if top and (below or d['layer']==0) and d['tile'] and sides*cols*d['tileRows']*(d['p196']+10)>235000:
        raise ValueError('瓦片阵列过密。减少每坡瓦列、瓦行数或筒瓦采样，或先关闭实体瓦片。')
    if (below or d['frame']) and d['paintOn'] and d['paint']==5:
        count=sum(len(x[1]) for x in d['p435']) if d['p435'] else 53
        if sides*d['repeat']*(2 if d['pair'] else 1)*(2 if d['mirror'] else 1)*max(1,count/53)*max(1,d['p439']/60)>220:
            raise ValueError('彩绘阵列过密，请降低每枋单元、曲线采样或镜像次数。')
    cost=0
    for key,v in d.items():
        if not isinstance(v,dict):continue
        factor={'p317':sides*max(3,d['bays']),'p320':sides*max(3,d['bays']),'p331':sides*max(3,d['bays'])*max(3,d['p326']),'p334':sides*max(3,d['bays']),'p336':2*sides*max(3,d['bays']),'p89':sides*max(1,d['panelCount'] or span/max(.25,d['p58'])),'p440':sides*d['repeat'],'p206':sides*cols,'p428':1,'p169':1}.get(key,2*sides)
        cost+=factor*len(v['tri'])/3
    if cost>1200000:raise ValueError('替换模型重复后面数过多，请减少分段数或使用更轻的模型。')
    if below and d['rail']:
        bays=d['bays'] or min(64,(span+2*d['extension']*math.tan(math.pi/sides))/d['p302'])
        if sides*bays>240 or (d['railType']==1 and sides*bays*d['p326']>1300):
            raise ValueError('石栏阵列过密，请加大柱距或降低分段。')
    if below and d['seat'] and d['seatType'] in (3,4,5) and sides*(d['panelCount'] or span/max(.25,d['p58']))*max(1,d['p96']/42)>580:
        raise ValueError('栏芯阵列过密，请减少每间栏芯数、采样或增大节距。')
import re
def usermesh(a):
    if not isinstance(a,dict) or set(a)!={'label','xyz','tri','axis','material'}:return False
    name,coords,tri=a['label'],a['xyz'],a['tri']
    if not isinstance(name,str) or len(name)>64 or not name.isprintable() or a['axis'] not in ('Y','Z'):return False
    if not isinstance(a['material'],str) or a['material'] not in MATERIALS:return False
    if not isinstance(coords,list) or len(coords)%3 or not 9<=len(coords)<=18000 or not all(finite(x) and abs(x)<=10000 for x in coords):return False
    n=len(coords)//3
    if not isinstance(tri,list) or not 3<=len(tri)<=30000 or len(tri)%3 or not all(type(i)==int and 0<=i<n for i in tri):return False
    return all(len(set(tri[i:i+3]))==3 for i in range(0,len(tri),3))
LOCAL={}
SWATCHES={}
def tint(f,v):
    if v in MATERIALS:return MATERIALS[v][1]
    k=f['id']
    if k not in SWATCHES:
        m=bpy.data.materials.new('调色 · '+f['socket'])
        m.use_nodes=True
        SWATCHES[k]=(m,None)
    m,old=SWATCHES[k]
    if old!=v:
        rgb=[n/12.92 if n<=.04045 else ((n+.055)/1.055)**2.4 for n in [int(v[i:i+2],16)/255 for i in (1,3,5)]]
        m.diffuse_color=(*rgb,1.)
        bs=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
        bs.inputs['Base Color'].default_value=(*rgb,1.)
        bs.inputs['Roughness'].default_value=.48
        m.update_tag();SWATCHES[k]=(m,v)
    return m
def mesh_asset(f,spec):
    k=f['id']
    if isinstance(spec,str):
        if k in LOCAL:
            # A retired uploaded mesh should not travel in a later download.
            previous=LOCAL[k][0]
            for coll in list(previous.users_collection):
                if coll==bpy.data.objects[MESHES[0]].users_collection[0]:coll.objects.unlink(previous)
        return bpy.data.objects[spec] if spec else None
    if k not in LOCAL:
        name='自制 · '+f['socket']
        mesh=bpy.data.meshes.new(name)
        o=bpy.data.objects.new(name,mesh)
        model=bpy.data.objects[MESHES[0]]
        model.users_collection[0].objects.link(o)
        o.hide_render=True
        o.hide_set(True)
        LOCAL[k]=(o,None)
    o,prev=LOCAL[k]
    if not o.users_collection:
        bpy.data.objects[MESHES[0]].users_collection[0].objects.link(o)
        o.hide_set(True)
    if prev!=spec:
        v=spec['xyz'];ff=spec['tri']
        mesh=o.data
        mesh.clear_geometry()
        verts=[v[j:j+3] for j in range(0,len(v),3)]
        if spec['axis']=='Y':verts=[(x,-z,y) for x,y,z in verts]
        mesh.from_pydata(verts,[],[ff[i:i+3] for i in range(0,len(ff),3)])
        mesh.validate()
        mesh.materials.clear();mesh.materials.append(MATERIALS[spec['material']][1])
        mesh.update();o.update_tag()
        o.name='自制 · '+f['socket']+' · '+spec['label']
        LOCAL[k]=(o,spec)
    return o

def draw_curve(f,paths):
    k=f['socket'];o,src=ORIGINALS[k]
    if paths is None:
        if o.data!=src:o.data=src
        return o
    if k not in CACHE:
        cv=bpy.data.curves.new('手绘 · '+k,'CURVE')
        cv.dimensions='3D'
        cv.resolution_u=src.resolution_u
        src.use_fake_user=True
        CACHE[k]=[cv,None]
    cv,last=CACHE[k]
    if paths!=last:
        cv.splines.clear()
        for loop,pts in paths:
            sp=cv.splines.new('BEZIER')
            sp.bezier_points.add(len(pts)-1)
            sp.use_cyclic_u=loop
            for p,(x,z,a,b,c,q) in zip(sp.bezier_points,pts):
                p.handle_left_type='FREE';p.handle_right_type='FREE'
                p.co=(x,0,z)
                p.handle_left=(a,0,b);p.handle_right=(c,0,q)
        cv.update_tag();CACHE[k][1]=paths
    if o.data!=cv:o.data=cv
    o.update_tag()
    return o
def apply_design(d,quality='full',editing=False):
    fast={'p196':5,'p134':18,'p439':17,'p427':24,'p174':32,'p175':28}
    for f in FIELDS:
        k=f['id'];v=d[k];kind=f['kind']
        if kind=='curve':v=draw_curve(f,v)
        elif kind=='material':v=tint(f,v)
        elif kind=='object':v=mesh_asset(f,v)
        elif kind=='font':
            if v not in FONTS:FONTS[v]=bpy.data.fonts.load(fontfiles[v],check_existing=True)
            v=FONTS[v]
        elif kind=='vector':
            if list(map(clean,get(f['socket'])))==v:continue
            v=tuple(v)
        elif k=='p9' and not editing:v=True
        elif quality=='fast' and k in fast and v==DEFAULT[k]:v=fast[k]
        assign(f['socket'],v)
    obj.update_tag()

def save_project(design):
    """Strip transient annotation nodes before saving an independent editable copy."""
    markers.restore()
    try:
        apply_design(design,editing=True)
        obj['网页方案']=json.dumps(design,ensure_ascii=False)
        SCENE.camera=next(cam for cam in SCENE.objects if cam.type=='CAMERA' and cam.name.startswith('15 ' if design['solo'] else '01 '))
        B.view_layer.update()
        with tempfile.TemporaryDirectory(prefix='qx-live-') as tmp:
            path=Path(tmp)/'Qixia.blend'
            result=bpy.ops.wm.save_as_mainfile(filepath=str(path),copy=True,check_existing=False,relative_remap=False)
            if 'FINISHED' not in result:raise ValueError('保存失败')
            return path.read_bytes()
    finally:
        markers.install()

def material(m):
    name=m.name
    rgb=list(m.diffuse_color[:3])
    metal=.39 if any(s in name for s in ('铜','哑金','浅金')) else .02
    rough=.39 if metal>.2 or '釉' in name else .73
    return dict(name=name,pbrMetallicRoughness=dict(baseColorFactor=[*rgb,1.],metallicFactor=metal,roughnessFactor=rough))

def compact(v):
    return json.dumps(v,ensure_ascii=False,allow_nan=False,separators=(',',':')).encode()
def pack_chunks(header,blob):
    data=compact(header)
    data+=b' '*(-len(data)%4)
    size=20+len(data)+(8+len(blob) if blob else 0)
    chunks=[struct.pack('<4sIIII',b'glTF',2,size,len(data),0x4E4F534A),data]
    if blob:chunks.extend([struct.pack('<II',len(blob),0x004E4942),blob])
    return b''.join(chunks)
# Only skip a branch for inputs whose downstream parts are known.
REVISIONS={}
BRANCHES={}
for idx,names in {
    4:'p435 p439 p452 paintLine mirror pair ratio board repeat',
    5:'p88 p84 p96 panelCount seatType p92 p93 p94 p95',
    10:'p168 p174 p175 tipType tipScale p231',
    12:'p424 p266 p278 p284 p451 p427 petals scale stroke spin plate heart p407 coreRatio depth rings ribs stud twist flowerCount flowerArch diamond back',
    13:'p316 p330 p333 p378',
    14:'p365 text lightType plaqueType'}.items():
    for key in names.split():BRANCHES[key]=idx
def build_glb(d,quality,known=None,anchor=None):
    budget(d,quality)
    stamp=time.perf_counter()
    stamp_ext=hashlib.sha1(compact([d,quality])).hexdigest()[:24]
    isolated=[]
    if known and isinstance(anchor,str) and anchor in REVISIONS:
        prev,quality0=REVISIONS[anchor]
        diff={k for k in DEFAULT if prev[k]!=d[k]}
        if quality0==quality and diff and diff.issubset(BRANCHES):
            scope={BRANCHES[k] for k in diff}
            if all(str(i) in known for i in scope):
                if 12 in scope:scope.add(15)
                isolated=sorted(scope)
    markers.select(isolated)
    apply_design(d,quality)
    me=evaluated()
    if isolated and not len(me.vertices):
        isolated=[]
        markers.select(None)
        me=evaluated()
    if known is not None:
        REVISIONS[stamp_ext]=(dict(d),quality)
        if len(REVISIONS)>32:del REVISIONS[next(iter(REVISIONS))]
    if not len(me.vertices):raise ValueError('当前组合没有可显示的构件，请开启宝顶下架或换一个查看范围。')
    if len(me.vertices)>4500000:raise ValueError('细节过密，建议减小瓦列、分段或彩绘重复次数。')
    mats=[];mapping={}
    for i,mat in enumerate(me.materials):
        if mat is not None:
            mapping[i]=len(mats)
            mats.append(material(mat))
    unknown={} if known is None else known
    blob=bytearray()
    views=[];access=[];nodes=[];meshes=[];summary=[]
    def section(data,target):
        start=len(blob)
        blob.extend(memoryview(data).cast('B'))
        views.append({'buffer':0,'byteOffset':start,'byteLength':len(blob)-start,'target':target})
        if len(blob)%4:blob.extend(b'\x00'*(-len(blob)%4))
        return len(views)-1
    for idx,p,ids,slots in batches(me):
        if not len(ids):continue
        # Fingerprint the effective per-face material names, independent of unrelated slots.
        digest=hashlib.sha1()
        digest.update(p);digest.update(ids)
        used=np.flatnonzero(np.bincount(slots))
        palette=np.zeros(int(used.max())+1,dtype=np.uint32)
        for s in used:
            palette[s]=int.from_bytes(hashlib.sha1(compact(mats[mapping[s]])).digest()[:4],'little')
        digest.update(palette[slots])
        key=digest.hexdigest()[:24]
        summary.append(dict(id=idx,key=key,count=len(ids),title=TITLES[idx]))
        if unknown.get(str(idx))==key:continue
        lo=p.min(axis=0);hi=p.max(axis=0)
        pv=section(p,34962)
        position=len(access)
        access.append(dict(bufferView=pv,componentType=5126,count=len(p),type='VEC3',min=lo.tolist(),max=hi.tolist()))
        small=len(p)<65535
        ordered=ids[np.argsort(slots,kind='stable')] if len(used)>1 else ids
        if small:ordered=ordered.astype(np.uint16)
        iv=section(ordered,34963)
        pieces=[];start=0
        counts=np.bincount(slots)
        for s in used:
            count=int(counts[s])*3
            pieces.append(dict(attributes={'POSITION':position},indices=len(access),material=mapping[s]))
            access.append(dict(bufferView=iv,componentType=5123 if small else 5125,count=count,type='SCALAR',byteOffset=start))
            start+=count*ordered.itemsize
        name=f'{idx:02d} {TITLES[idx]}'
        nodes.append(dict(name=name,mesh=len(meshes),extras=dict(part=idx)))
        meshes.append(dict(name=name,primitives=pieces))
    ms=round((time.perf_counter()-stamp)*1000)
    meta={'partial':bool(isolated),'changed':isolated,'anchor':stamp_ext,'parts':summary,'ms':ms,'quality':quality,'version':bpy.app.version_string,
          'warnings':[w.message for w in mod.node_warnings],'triangles':sum(a['count'] for a in summary)}
    gltf=dict(asset={'version':'2.0','generator':'Qixia / Blender '+bpy.app.version_string},scene=0,scenes=[dict(name='栖霞亭')],extras=meta)
    if blob:
        gltf['scenes'][0]['nodes']=list(range(len(nodes)))
        gltf.update(nodes=nodes,meshes=meshes,accessors=access,materials=mats,buffers=[dict(byteLength=len(blob))],bufferViews=views)
    return pack_chunks(gltf,blob)
