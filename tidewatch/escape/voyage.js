// The voyage map: every room, part by part. Rooms you have reached can be opened again.
import {rooms,acts} from './world.js'
import {icon} from './design.js'
const own={study:1,works:1,crown:1}
export function voyage(mode,here,open,seen=open){
 return '<style>'+css+'</style><div class="twMap">'+acts.map((a,k)=>{
  const end=acts[k+1]?.at??rooms.length
  return '<h3>'+icon(a.icon)+'<span>Part '+(k+1)+'</span>'+a.name+'</h3><div class="twIsles">'+rooms.slice(a.at,end).map((r,j)=>{
   const i=a.at+j,now=i===here,go=i<=open,ok=i<=seen||now
   return '<button '+(go?'data-open data-cmd="sail-'+mode+'-'+i+'"':'disabled')+' class="'+(now?'twHereNow ':'')+(ok?'':'twFog')+'" aria-label="Room '+(i+1)+', '+(ok?r.title:'not reached yet')+(now?', you are here':'')+'"><img loading="lazy" alt="" src="art/'+r.key+'-t.webp"><i>'+(i+1)+'</i><b>'+(ok?r.short:icon('Lock'))+'</b></button>'
  }).join('')+'</div>'
 }).join('')+'</div>'+(mode!=='look'&&here>=0?'<p class="twFine">Opening a room starts it fresh with new puzzles.</p>':'')
}
const css=`
.twBox.twVoyage{width:min(100%,900px)}
.twMap{text-align:left}
.twMap h3{display:flex;align-items:center;gap:10px;margin:18px 0 9px;font:700 1.12rem var(--serif);color:#ffdf9e}
.twMap h3:first-child{margin-top:2px}
.twMap h3 svg{color:var(--teal);width:23px;height:23px;flex:none}
.twMap h3 span{font:900 .8rem Nunito,sans-serif;color:#9cc3cf;letter-spacing:.04em}
.twIsles{display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:10px}
.twIsles button{position:relative;aspect-ratio:16/10;border-radius:12px;overflow:hidden;border:1.5px solid #b98f55;background:#06202e;padding:0;display:block;color:#fff3cf}
.twIsles button:focus-visible{outline:3px solid #74fffc}
.twIsles img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.twIsles button:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 38%,#031420ed 88%)}
.twIsles i{position:absolute;left:7px;top:7px;z-index:1;min-width:26px;height:26px;display:grid;place-items:center;border-radius:13px;background:#0b2738e8;border:1px solid #efc985;font:900 .86rem Nunito,sans-serif}
.twIsles b{position:absolute;left:8px;right:8px;bottom:7px;z-index:1;font:900 .95rem/1.15 Nunito,sans-serif;text-shadow:0 1px 3px #000}
.twIsles .twFog{border-color:#35566a}
.twIsles .twFog img{filter:grayscale(1) brightness(.33) blur(3px);transform:scale(1.08)}
.twIsles .twFog b{color:#8fb0bd}.twIsles .twFog i{border-color:#4d7384;color:#a6c0ca}
.twIsles .twHereNow{border-color:var(--teal);box-shadow:0 0 0 2px var(--teal),0 0 18px #2be6d066}
@media(max-height:520px) and (orientation:landscape){.twIsles{grid-template-columns:repeat(auto-fill,minmax(128px,1fr))}}
`
