# Makes the install file and the offline worker. Run it after changing any file, or iPads will keep the old version.
import hashlib,json,os,glob,sys
here=os.path.dirname(os.path.abspath(__file__)); os.chdir(here)
if '--icons' in sys.argv:   # only for new icons: needs the app on localhost:8124/wordlighter/
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); c=b.new_context(viewport={'width':512,'height':512},service_workers='block'); pg=c.new_page(); pg.goto('http://localhost:8124/wordlighter/index.html'); pg.wait_for_timeout(600)
        pg.evaluate("""()=>{document.body.innerHTML='';const B=document.createElement('div');B.style.cssText='position:fixed;inset:0;width:512px;height:512px;overflow:hidden;background:#FFD93B';document.body.append(B);
          const put=(t,x,y,f)=>{const e=document.createElement('b');e.textContent=t;e.style.cssText=`position:absolute;left:${x}px;top:${y}px;width:112px;height:112px;font:900 100px/112px "Sour Gummy";text-align:center;color:${f}`;B.append(e)};
          const rows=['BSEK','','M  S','S  N'];rows.forEach((r,y)=>[...r].forEach((t,x)=>put(t,32+x*112,20+y*122,'#EBC22C')));
          const s=document.createElement('i');s.style.cssText='position:absolute;left:28px;top:138px;width:456px;height:120px;border-radius:99px;background:#FF7DB5';B.append(s);[...'WORD'].forEach((t,x)=>put(t,32+x*112,142,'#221A47'));
          const m=W.pal({mk:'fruit',eyes:1,top:'',wall:'#5BB8FF'},'yay',286);m.style.cssText+=';position:absolute;left:113px;top:226px;animation:none';m.querySelectorAll('.lid').forEach(q=>q.style.animation='none');B.append(m)}""")
        pg.wait_for_timeout(300); pg.screenshot(path='icon-512.png'); b.close()
    from PIL import Image
    im=Image.open('icon-512.png').convert('RGB'); im.quantize(200,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE).save('icon-512.png')
    for z in (192,180): im.resize((z,z),Image.LANCZOS).save(f'icon-{z}.png')
json.dump({"name":"Wordlighter","short_name":"Wordlighter","description":"Word searches for kids. 60 topics, 1,200 pages, Easy, Medium and Hard. Works offline.","start_url":"./","scope":"./","id":"./","display":"standalone","orientation":"any","background_color":"#FFD93B","theme_color":"#FFD93B","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png","purpose":"any"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"any"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},open('manifest.webmanifest','w'),indent=1)
files=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png']+sorted(glob.glob('css/*.css')+glob.glob('js/*.js')+glob.glob('fonts/*.woff2'))
h=hashlib.sha256(b''.join(open(f,'rb').read() for f in files)).hexdigest()[:10]
open('sw.js','w').write(f"""/* Wordlighter: saves the whole app on the device so it opens with no internet. */
const CACHE='wordlighter-{h}',FILES={json.dumps(['./']+files)};
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{{cache:'reload'}})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('wordlighter-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request,{{ignoreSearch:true}}))||(e.request.mode==='navigate'?(await c.match('index.html')):null)||fetch(e.request)))}});
""")
print('version',h,'files',len(files),'size KB',sum(os.path.getsize(f) for f in files)//1024)
