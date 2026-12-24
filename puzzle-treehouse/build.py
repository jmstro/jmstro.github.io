# Makes the install file and the offline worker. Run it after changing any file, or iPads will keep the old version.
import hashlib,json,os,glob,sys
here=os.path.dirname(os.path.abspath(__file__)); os.chdir(here)
if '--icons' in sys.argv or not os.path.exists('icon-512.png'):   # only for new icons: needs the app on localhost:8124
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=b.new_page(viewport={'width':512,'height':512}); pg.goto('http://localhost:8124/index.html'); pg.wait_for_timeout(300)
        pg.evaluate("""()=>{document.body.innerHTML='<div style="position:fixed;inset:0;background:#2A3768"></div>'; const s=T.svg(512,512,`<rect width="512" height="512" fill="#2A3768"/><path d="M0 330Q130 280 256 320T512 300V512H0z" fill="#574F93"/><path d="M0 420Q130 370 256 410T512 396V512H0z" fill="#235A4C"/><g fill="#FFF3C9"><circle cx="70" cy="70" r="5"/><circle cx="440" cy="60" r="6"/><circle cx="462" cy="170" r="4"/><circle cx="44" cy="190" r="4"/></g><path d="M222 300h68l22 212H200z" fill="#6E4633"/><path d="M256 300h34l22 212h-56z" fill="#5C3928"/><g fill="#2A7A52"><circle cx="150" cy="170" r="84"/><circle cx="362" cy="170" r="84"/><circle cx="256" cy="110" r="96"/></g><g fill="#38966A"><circle cx="160" cy="140" r="58"/><circle cx="256" cy="86" r="68"/><circle cx="352" cy="140" r="58"/></g><path d="M106 222L256 142 406 222z" fill="#7A2430"/><rect x="126" y="218" width="260" height="170" rx="10" fill="#B93442"/><rect x="134" y="226" width="244" height="154" rx="6" fill="#E8505B"/><path d="M134 278h244M134 330h244" stroke="#B93442" stroke-width="5" opacity=".5"/><rect x="104" y="384" width="304" height="26" rx="10" fill="#8A5A3C"/><circle cx="256" cy="304" r="70" fill="#4B2F26"/><circle cx="256" cy="304" r="61" fill="#FFE08A"/><g transform="translate(203 246) scale(1.06)">${T.crit('fox','yay')}</g>`); s.style.cssText='position:fixed;inset:0;width:512px;height:512px'; document.body.append(s)}""")
        pg.screenshot(path='icon-512.png'); b.close()
    from PIL import Image
    im=Image.open('icon-512.png').convert('RGB'); im.save('icon-512.png')
    for z in (192,180): im.resize((z,z),Image.LANCZOS).save(f'icon-{z}.png')
json.dump({"name":"Puzzle Treehouse","short_name":"Treehouse","description":"66 thinking games for kindergarten through 5th grade. Works offline.","start_url":"./","scope":"./","display":"standalone","background_color":"#2A3768","theme_color":"#2A3768","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png","purpose":"any"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"any"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},open('manifest.webmanifest','w'),indent=1)
files=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png']+sorted(glob.glob('css/*.css')+glob.glob('js/*.js')+glob.glob('fonts/*.woff2'))
h=hashlib.sha256(b''.join(open(f,'rb').read() for f in files)).hexdigest()[:10]
open('sw.js','w').write(f"""/* Puzzle Treehouse: saves the whole app on the device so it opens with no internet. */
const CACHE='treehouse-{h}',FILES={json.dumps(['./']+files)};
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{{cache:'reload'}})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('treehouse-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request,{{ignoreSearch:true}}))||(e.request.mode==='navigate'?(await c.match('index.html')):null)||fetch(e.request)))}});
""")
print('version',h,'files',len(files),'size KB',sum(os.path.getsize(f) for f in files)//1024)
