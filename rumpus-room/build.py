# Makes the install file and the offline worker. Run it after changing any file, or iPads will keep the old version.
import hashlib, json, os, glob
here = os.path.dirname(os.path.abspath(__file__)); os.chdir(here)
NAME, COLOR = 'Rumpus Room', '#3a2fa8'
json.dump({"name": NAME, "short_name": NAME, "description": "16 classic mini games for kids. Play a friend on the same iPad or play the computer. Works offline.",
           "start_url": "./", "scope": "./", "id": "./", "display": "standalone", "orientation": "any", "background_color": COLOR, "theme_color": COLOR,
           "icons": [{"src": "icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
                     {"src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
                     {"src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]}, open('manifest.webmanifest', 'w'), indent=1)
files = ['index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'] + sorted(glob.glob('css/*.css') + glob.glob('js/*.js') + glob.glob('fonts/*.woff2'))
h = hashlib.sha256(b''.join(open(f, 'rb').read() for f in files)).hexdigest()[:10]
open('sw.js', 'w').write(f"""/* Rumpus Room: saves the whole app on the device so it opens with no internet. */
const CACHE='rumpus-room-{h}',FILES={json.dumps(['./'] + files)};
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{{cache:'reload'}})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rumpus-room-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request,{{ignoreSearch:true}}))||(e.request.mode==='navigate'?(await c.match('index.html')):null)||fetch(e.request)))}});
""")
print('version', h, 'files', len(files), 'size KB', sum(os.path.getsize(f) for f in files) // 1024)
