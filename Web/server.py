"""Local web bridge for Qixia. The HTTP workers never touch bpy."""
import sys,os,json,threading,queue,time,secrets,traceback
from pathlib import Path
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from urllib.parse import urlsplit
from urllib.request import urlopen
from collections import OrderedDict
sys.dont_write_bytecode=True
HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE))
import engine as e

ARGS=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
PORT=int(ARGS[ARGS.index('--port')+1]) if '--port' in ARGS else 8792
HOST='127.0.0.1'
URL=f'http://{HOST}:{PORT}'
TOKEN=secrets.token_urlsafe(24)
schema=e.compact(dict(fields=e.FIELDS,resources=e.RESOURCES,version=e.bpy.app.version_string,template='Qixia-Zaojing',parts=e.TITLES,token=TOKEN,inputs=len(e.sockets)))
live=e.compact(dict(revision=0,design=e.DEFAULT))
jobs=queue.Queue(maxsize=6)
quit_event=threading.Event()
assets={'/':('index.html','text/html; charset=utf-8'),'/style.css':('style.css','text/css; charset=utf-8'),'/app.js':('app.js','text/javascript; charset=utf-8'),'/mark.svg':('mark.svg','image/svg+xml')}
class Web(BaseHTTPRequestHandler):
    def setup(self):
        super().setup()
        self.connection.settimeout(45)
    def log_message(self,*args):
        pass
    def result(self,data,kind='application/json',code=200,download=None):
        try:
            self.send_response(code)
            self.send_header('Content-Type',kind)
            self.send_header('Content-Length',str(len(data)))
            self.send_header('Cache-Control','no-store')
            self.send_header('X-Content-Type-Options','nosniff')
            self.send_header('Cross-Origin-Resource-Policy','same-origin')
            self.send_header('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; frame-ancestors 'none'; object-src 'none'; base-uri 'none'; connect-src 'self'")
            if download:self.send_header('Content-Disposition','attachment; filename="Qixia.'+download+'"')
            self.end_headers()
            if data:self.wfile.write(data)
        except (TimeoutError,ConnectionError):pass
    def fail(self,status,reason):
        self.result(e.compact(dict(error=reason)),code=status)
    def allowed(self):
        return self.headers.get('Host','')==f'{HOST}:{PORT}'
    def do_GET(self):
        if not self.allowed():return self.fail(403,'请使用本机地址')
        path=urlsplit(self.path).path
        if path=='/api/schema':return self.result(schema)
        if path=='/api/live':
            if self.headers.get('X-Qixia')!=TOKEN:return self.fail(403,'请重新连接')
            return self.result(live)
        if path=='/api/ping':return self.result(b'{"id":"qixia-atelier-v2"}')
        if path in assets:
            file,kind=assets[path]
            return self.result((HERE/'site'/file).read_bytes(),kind)
        self.fail(404,'没有此资源')
    def do_POST(self):
        if not self.allowed() or self.headers.get('Origin',URL)!=URL or self.headers.get('X-Qixia')!=TOKEN:
            return self.fail(403,'连接已换新，请刷新页面')
        if self.path=='/api/stop':
            self.result(b'{}')
            quit_event.set()
            return
        if self.path not in ('/api/model','/api/glb','/api/blend','/api/prepare'):return self.fail(404,'没有该接口')
        try:
            size=int(self.headers.get('Content-Length','0'))
            if not 0<size<1600000:raise ValueError()
            data=json.loads(self.rfile.read(size))
            if not isinstance(data,dict):raise ValueError()
            reply=queue.Queue(maxsize=1)
            jobs.put_nowait((self.path,data,reply))
        except queue.Full:return self.fail(429,'当前任务较多，请稍后重试')
        except (ValueError,TypeError,RecursionError):return self.fail(400,'请求格式无效')
        try:
            ok,payload=reply.get(timeout=90)
        except queue.Empty:return self.fail(504,'生成超时，请降低细节后重试')
        if not ok:return self.fail(422,payload)
        blend=self.path=='/api/blend'
        self.result(payload,'application/octet-stream' if blend else 'application/json' if self.path=='/api/prepare' else 'model/gltf-binary',download='blend' if blend else 'glb' if self.path=='/api/glb' else None)
class LocalServer(ThreadingHTTPServer):
    daemon_threads=True
    request_queue_size=24

def generate(route,body):
    design=e.normalize(body.get('design'))
    if route=='/api/prepare':
        e.budget(design,'fast')
        return e.compact(design)
    if route=='/api/blend':
        e.budget(design,'full')
        return e.save_project(design)
    if route=='/api/glb':
        return e.build_glb(design,'full')
    quality='full' if body.get('quality')=='full' else 'fast'
    known=body.get('known',{})
    if not isinstance(known,dict):raise ValueError('缓存信息无效')
    return e.build_glb(design,quality,known,body.get('anchor'))
def open_url():
    if '--open' in ARGS:
        if sys.platform=='win32':os.startfile(URL+'/')
        else:
            import webbrowser
            webbrowser.open(URL+'/')
def main():
    global live
    serial=0
    try:
        server=LocalServer((HOST,PORT),Web)
    except OSError:
        with urlopen(URL+'/api/ping',timeout=3) as response:
            if json.load(response).get('id')!='qixia-atelier-v2':raise
        open_url()
        return
    e.markers.install()
    io=threading.Thread(target=server.serve_forever,daemon=True)
    io.start()
    print(f'QIXIA READY   {URL}/   Blender {e.bpy.app.version_string}',flush=True)
    try:
        open_url()
        while not quit_event.is_set():
            try:route,body,reply=jobs.get(timeout=.15)
            except queue.Empty:continue
            try:
                t=time.perf_counter()
                data=generate(route,body)
                if route=='/api/model':
                    serial+=1
                    live=e.compact(dict(revision=serial,design=e.normalize(body['design'])))
                reply.put((True,data))
                print(f'{route}  {len(data)/1e6:.2f} MB  {time.perf_counter()-t:.3f} s',flush=True)
                del data
            except ValueError as err:reply.put((False,str(err)))
            except Exception:
                traceback.print_exc()
                reply.put((False,'节点生成失败，已保留上一次模型。请撤销当前修改。'))
    except KeyboardInterrupt:pass
    finally:
        server.shutdown()
        server.server_close()
        io.join()
if __name__=='__main__':main()
