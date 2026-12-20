"""Optional read-only desktop follower. Runs in a separate Blender process."""
import bpy,sys,os,json,tempfile,shutil,http.client,traceback
from pathlib import Path
sys.dont_write_bytecode=True
HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE))
args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
port=int(args[args.index('--port')+1]) if '--port' in args else 8792
session=Path(tempfile.mkdtemp(prefix='Qixia-view-'))/'Qixia-Atelier.blend'
shutil.copyfile(HERE.parent/'Blender'/'Qixia-Readable.blend',session)
bpy.ops.wm.open_mainfile(filepath=str(session),load_ui=True,use_scripts=False)
import engine as e
from mathutils import Vector
def fetch(path,token=''):
    c=http.client.HTTPConnection('127.0.0.1',port,timeout=.25)
    try:
        c.request('GET','/api/'+path,headers={'X-Qixia':token})
        r=c.getresponse()
        if r.status!=200:raise ConnectionError(str(r.status))
        return json.loads(r.read(1800000))
    finally:c.close()
state={'serial':-1,'token':None,'offline':False}
def info(text):
    if not bpy.app.background:
        bpy.context.workspace.status_text_set(text)
def tick():
    if Path(bpy.data.filepath)!=session:
        info(None)
        return None
    if bpy.context.mode!='OBJECT' or not e.SCENE.get('跟随网页',True):return .65
    try:
        if not state['token']:
            state['token']=fetch('schema')['token']
        item=fetch('live',state['token'])
    except (OSError,KeyError,ValueError,http.client.HTTPException):
        state['token']=None;state['serial']=-1
        info('栖霞亭 · 等待网页服务。请先运行 Start.cmd')
        return 1.8
    if item['revision']!=state['serial']:
        try:
            d=e.normalize(item['design'])
            e.budget(d,'full')
            e.apply_design(d,editing=True)
            bpy.context.view_layer.update()
            state['serial']=item['revision']
            info('栖霞亭 · 跟随网页　｜　更新 '+str(state['serial'])+'　｜　另存为可退出跟随')
            print('QIXIA FOLLOW',state['serial'],e.get('亭子边数'),e.get('立柱高度 Z'),e.get('匾额文字'),flush=True)
        except Exception:
            traceback.print_exc()
            info('同步暂停，请重新打开跟随窗口')
            return 1.
    return .32
e.SCENE['跟随网页']=True
if bpy.app.background:
    tick()
    assert state['serial']>=0
else:
    def start():
        for a in bpy.context.screen.areas:
            if a.type=='VIEW_3D':
                v=a.spaces.active;rr=v.region_3d
                rr.view_perspective='ORTHO'
                rr.view_rotation=Vector((-74.,26.,-17.)).to_track_quat('-Z','Y')
                rr.view_location=(.18,0.,16.)
                rr.view_distance=34.8*max(1,a.width/max(1,a.height))
                v.overlay.show_face_orientation=False
                v.overlay.show_wireframes=False
                v.overlay.show_extras=False
                v.shading.type='SOLID';v.shading.color_type='MATERIAL'
                a.tag_redraw()
        bpy.app.timers.register(tick,first_interval=.1)
    bpy.app.timers.register(start,first_interval=.4)
