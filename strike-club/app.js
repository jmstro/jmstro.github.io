'use strict';
const $=s=>document.querySelector(s),club=$('#club'),live=$('#live'),overlay=$('#overlay');
const cleanLabel=s=>String(s).trim().replaceAll('<','‹').replaceAll('>','›').replaceAll('"','”');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const B=(text,action,icon='',cls='')=>'<button class="btn '+cls+'" data-go="'+action+'">'+(icon?ico(icon):'')+text+'</button>';
const C=(title,action,icon)=>'<button type="button" class="circle" data-go="'+action+'" aria-label="'+title+'" title="'+title+'">'+ico(icon)+'</button>';
const heading=(title,back='home',right='')=>`<header class="row top"><div class="headline row">${C('Back',back,'chevron-left')}<h1>${title}</h1></div><div class="tools">${right}</div></header>`;
const section=(title,html,back='home',right='',cls='')=>{closePop();clearView();club.innerHTML=`<div class="shell ${cls}">${heading(title,back,right)}${html}</div>`;club.scrollTop=0};
const segment=(action,list,value)=>'<div class="segment">'+list.map((title,i)=>`<button aria-pressed="${i===value}" class="${i===value?'on':''}" data-go="${action}:${i}">${title}</button>`).join('')+'</div>';
const baseBadge=(kit,w=48,icon=0)=>`<svg width="${w}" height="${w*1.07}" viewBox="0 0 60 64" aria-hidden="true"><path d="M3 10 30 2 57 10 54 36Q51 48 30 62Q8 48 6 36Z" fill="${kit.primary}" stroke="#fff8" stroke-width="1.4"/><path d="M8 14 30 7 52 14 49 35Q47 45 30 56Q13 45 11 35Z" fill="#071528" opacity=".85"/>${icon?'<path d="M30 13 35 24 47 26 38 34 40 45 30 40 19 45 22 34 13 26 25 24Z" fill="'+kit.primary+'"/>':'<path d="M26 15H45L31 28H44L18 49 26 33H15Z" fill="'+(contrast(kit.secondary,'#071528')>110?kit.secondary:kit.primary)+'"/>'}</svg>`;
const logo=`<div class="brand"><svg viewBox="0 0 54 46"><path fill="#caff32" d="M24 3H53L32 21H49L11 46 23 26H8Z"/><path fill="#fff" d="M4 8H17L14 13H1ZM3 17H11L8 22H0Z"/></svg><span>STRIKE <span class="lime">CLUB</span></span></div>`;
const tick='<span class="tick">'+ico('check',20)+'</span>';
let scene='home',lastDialogAction=null,offline='Preparing offline play',draft,slot=3,order=0,workingKit,part=0,playingCup=false,drill=null,trial=0,toastID;
const played=()=>profile.won+profile.drawn+profile.lost;
function toast(text){const el=$('#toast');el.textContent=text;el.classList.add('show');clearTimeout(toastID);toastID=setTimeout(()=>el.classList.remove('show'),2600)}
function pop(title,body,back='close',wide=false){
 lastDialogAction=back;
 overlay.innerHTML=`<section class="panel dialog col ${wide?'wide':''}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="row"><h2>${title}</h2>${back?C('Close',back,'x'):''}</div>${body}</section>`;
 overlay.hidden=false;club.inert=true;live.inert=true;
}
function closePop(){overlay.hidden=true;overlay.innerHTML='';club.inert=false;live.inert=false;lastDialogAction=null}
function statusText(){return ico(offline==='Ready offline'?'circle-check':offline.startsWith('Preparing')?'cloud-download':'wifi-off',19)+offline}
function infoRow(icon,title,text){return `<div class="setting row"><div class="help-icon">${ico(icon,26)}</div><div class="grow"><b>${title}</b><p>${text}</p></div></div>`}
function offlineInfo(){pop('Play offline',`<b class="offline flex mint">${statusText()}</b>${window.cachedFiles?'<small>'+window.cachedFiles+' local files checked</small>':''}<div>${infoRow('download','Add the game to your iPad','Open this game in Safari while connected. Tap Share, then Add to Home Screen. Turn on Open as Web App if shown, then tap Add.')}${infoRow('wifi-off','Open the new icon while online','Wait for “Ready offline” on this screen. Then close the game, switch on airplane mode with Wi-Fi off and launch it again.')}${infoRow('save','Progress stays on this device','Always open the same icon. Deleting the app or clearing website data can remove your team and records.')}</div>${B('Check game files','verify','refresh-cw','primary')}`)}
function help(back='close',start=false){pop('How to play',`<div>${infoRow('gamepad-2','Run toward the right goal','Drag the left stick to move. Hold Sprint for a burst of speed. The ring marks your player.')}${infoRow('goal','Pass or shoot','Point the stick at a teammate and tap Pass. Tap Shoot near goal, or hold it and let go in the lime zone. Swipe down on Shoot for a power shot. The game helps you aim.')}${infoRow('hand','Make a run','Tap a teammate or press Switch. Run into space and tap Call to ask for a pass. Tap Ball to take control of the ball carrier.')}${infoRow('shield','Win it back','Press Ball to pick the closest defender. Get close and tap Tackle. Your goalkeeper can save shots on his own.')}</div>
 ${!start?'<p class="tiny">Keyboard &nbsp; WASD or arrows move · Shift sprints · Space shoots or tackles · Q with Space is a power shot · J passes or calls · K switches · L follows the ball · E dodges · Esc pauses</p>':''}
 ${B(start?'Kick off':'Got it',start?'first':back,'check','primary xl')}`,back,true)}
function toggle(id,title,sub){return `<div class="row setting"><div><b>${title}</b><p>${sub}</p></div><button aria-label="${title}" class="toggle ${profile[id]?'on':''}" aria-pressed="${profile[id]}" data-go="toggle:${id}"></button></div>`}
const palette=['#00bbbe','#0d2140','#caff32','#f8fbff','#f83948','#fc8d24','#fbca22','#32b758','#0874f2','#6f4cff','#d52b82','#19191e'];
const pats=['solid','stripes','band','sash','halves','hoops','checks','chevron','pinstripes','gradient','lightning','geometry'];
function jersey(k,num=10){
 const p=k.primary,s=k.secondary,sh=k.shorts,number=contrast(p,'#fffefe')<227?'#102034':'#ffffff';
 const aurora=k.pattern==='aurora'?'<g><path d="M0 5L150 75 300 5V43L150 85 0 43Z M0 261L63 133 105 210 150 169 194 206 231 134 300 232V260Z"/><path fill="#7b4eff" d="M15 256L62 154 120 251 149 187 179 251 230 156 285 252Z"/><path fill="#ffce52" d="M71 185L91 214 80 230 85 213ZM213 186L196 215 202 229 203 213ZM146 65L150 54 154 65 165 69 154 73 150 84 146 73 135 69Z"/></g>':'';
 const path='M103 20 Q90 27 51 37 L9 104 54 131 76 102 70 245 Q146 259 230 245 L224 102 246 131 291 104 249 37 Q211 27 197 20 Q150 50 103 20Z';
 return `<svg viewBox="0 0 300 365" class="jersey" aria-label="Jersey and shorts preview"><defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="${p}"/><stop offset="1" stop-color="${s}"/></linearGradient><pattern id="gridcheck" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M0 0H32V32H0ZM32 32H64V64H32Z" fill="${s}"/></pattern><pattern id="pins" width="17" height="100" patternUnits="userSpaceOnUse"><path d="M0 0H4V100H0Z" fill="${s}"/></pattern><linearGradient id="folds"><stop stop-opacity=".4"/><stop offset=".2" stop-color="white" stop-opacity=".18"/><stop offset=".26" stop-opacity=".24"/><stop offset=".32" stop-color="white" stop-opacity=".18"/><stop offset=".44" stop-opacity=".11"/><stop offset=".63" stop-color="white" stop-opacity=".18"/><stop offset=".72" stop-opacity=".22"/><stop offset=".84" stop-color="white" stop-opacity=".12"/><stop offset="1" stop-opacity=".32"/></linearGradient>
 <linearGradient id="shine" x2=".5" y2="1"><stop stop-color="white" stop-opacity=".3"/><stop offset=".38" stop-opacity=".06"/><stop offset=".9" stop-opacity=".24"/></linearGradient><clipPath id="shape"><path d="${path}"/></clipPath><pattern id="mesh" patternUnits="userSpaceOnUse" width="3" height="3"><circle cx="1.5" cy="1.5" r=".56" fill="black" opacity=".22"/></pattern></defs>
 <path id="shorts" d="M74 230H226L246 332 163 347 150 282 137 347 54 332Z" fill="${sh}"/>
 <use href="#shorts" fill="url(#folds)"/><path d="M79 242 62 332M221 242 238 332" stroke="${s}" stroke-width="6"/>
 <path d="${path}" fill="${p}"/><g clip-path="url(#shape)" fill="${s}">${['','<path d="M83 11h25v243H83Zm54 0h26v243h-26Zm55 0h25v243h-25Z"/>','<path d="M57 104h187v55H57Z"/>','<path d="M75 37 239 201v48L54 61Z"/>','<path d="M150 10h166v250H150Z"/>','<path d="M20 58h260v25H20ZM20 111h260v25H20ZM20 164h260v25H20ZM20 217h260v25H20Z"/>','<rect width="300" height="270" fill="url(#gridcheck)"/>','<path d="M20 58L150 132 280 58V95L150 169 20 95Z"/>','<rect width="300" height="270" fill="url(#pins)"/>','<rect width="300" height="270" fill="url(#shade)"/>','<path d="M154 0L90 149H139L111 255 212 93H161L207 0Z"/>','<path d="M60 0L220 143 79 218 244 251 250 237 130 208 256 144 100 0Z"/>'][pats.indexOf(k.pattern)]||aurora}
 <path d="M5 99 58 129M295 99 242 129M40 49 105 26M260 49 195 26" stroke="${s}" stroke-width="9"/><path d="M76 102 56 44M224 102 244 44 M72 237Q150 251 228 237" fill="none" stroke="#0003"/>
 <path d="${path}" fill="url(#folds)"/><path d="${path}" fill="url(#shine)"/><path d="${path}" fill="url(#mesh)"/></g>
 <path d="M103 20Q150 44 197 20 Q185 52 150 59 Q115 52 103 20" fill="#061525"/><path d="M103 20Q115 52 150 59Q185 52 197 20" fill="none" stroke="${s}" stroke-width="8"/>
 <g transform="translate(180 69) scale(.45)">${badge(k,54)}</g><text x="150" y="171" font-family="Barlow Condensed" text-anchor="middle" font-size="75" font-weight="900" fill="${number}" stroke="${number==='#ffffff'?'#0d2140':'#ffffff'}" stroke-width="1.25">${num}</text></svg>`
}
// Auto graphics step down if the device really cannot keep up: full 3D, light 3D, then the flat view for that match.
// Only a second fall in one session keeps later matches flat.
let slowDevice=false,slowTier=0,slowFalls=0;
function gameQuality(){return profile.quality==='auto'&&slowDevice?'2d':profile.quality!=='2d'&&(profile.lowPower||profile.quality==='auto'&&slowTier>0)?'low':profile.quality}
const handlers={
 home:()=>backHome(),close:closePop,settings:()=>settings(),help:()=>help(),offline:offlineInfo,verify:()=>{closePop();checkOffline(true)},record:()=>records(),
 sound(){profile.sound=!profile.sound;save();audioGame.activate();backHome()},
 toggle(field){profile[field]=!profile[field];save();audioGame.activate();backHome();settings()},
 quick:()=>beginMatch(false),
 first(){profile.seen=true;save();closePop();launchGame(playingCup)}
};
let starting=false;
// True while the loading cover is up. A match draws real frames behind it but keeps its clock still.
const covered=()=>starting;
const loadingTips=['Let go of Shoot in the lime zone for your best strike.','Swipe down on Shoot for a power shot. Find space first.','Swipe up on Shoot to chip a keeper who has come out.','Hold Pass when a teammate starts to run. That plays it into space.','The mint ring is your best pass. Amber means a defender is close.','Tap Call when you are free and a teammate has the ball.','Swipe across Shoot to curl the ball around a defender.','Hold Skill to shield the ball when you are under pressure.','Tap a teammate on the radar to control them.','Save your sprint for open grass. Tired players slow down.','Tap anywhere to skip a replay.','Swipe Tackle to slide. Time it well or it is a foul.'];
let tipAt=Math.floor(Math.random()*loadingTips.length);
// The two sides of the match about to start, if this is a match.
function upcoming(kind){
 try{
  const o=typeof matchPending!=='undefined'&&matchPending||{};
  if(kind!==(o.label||venues[profile.venue]))return null;
  const id=o.id??profile.opponent,kits=o.kits||[profile.kit,awayKit(id,profile.kit)];
  return {kits,names:[o.homeName||profile.name,o.awayName||rivals[id].name],note:venues[(o.venue??profile.venue)]===venues[12]?profile.stadium.name:venues[o.venue??profile.venue]}
 }catch{return null}
}
function launch(kind,start,sides=upcoming(kind)){
 if(starting)return;
 starting=true;
 const screen=document.createElement('div');screen.id='loading';screen.setAttribute('role','status');
 const club=t=>'<div class="loadClub" style="--kit:'+sides.kits[t].primary+'">'+badge(sides.kits[t],96,t)+'<b>'+esc(sides.names[t])+'</b></div>';
 screen.innerHTML='<div class="loadTop">'+logo+'</div>'+(sides?'<div class="loadVersus">'+club(0)+'<em>v</em>'+club(1)+'</div><div class="loadLine"><b>'+esc(kind)+'</b>'+(sides.note&&sides.note!==kind?'<span>'+esc(sides.note)+'</span>':'')+'</div>':'<div class="display">'+esc(kind)+'</div>')+
  '<div class="loadFoot"><div class="loader" role="progressbar" aria-label="Loading"><i></i></div><p class="loadTip"><b>Tip</b><span></span></p></div>';
 document.body.appendChild(screen);
 const bar=screen.querySelector('.loader i'),tip=screen.querySelector('.loadTip span'),pack=window.SCAssets,began=performance.now();
 let shown=.04,stage=0,ready=!pack,over=false;
 const nextTip=()=>{tip.textContent=loadingTips[tipAt++%loadingTips.length]};
 nextTip();const tips=setInterval(nextTip,4200);
 // Real progress: files first, then the first frames of the pitch.
 const paint=()=>{const goal=stage?.8+.2*Math.min(1,stage/3):Math.min(.78,.06+.72*(ready?1:pack?.progress||0));shown+=(goal-shown)*(stage?.5:.22);bar.style.transform='scaleX('+Math.min(1,shown).toFixed(3)+')'};
 const meterTimer=setInterval(paint,60);paint();
 function lift(){
  if(over)return;over=true;starting=false;clearInterval(tips);clearInterval(meterTimer);bar.style.transform='scaleX(1)';
  screen.classList.add('lift');setTimeout(()=>screen.remove(),document.body.classList.contains('still')?0:380)
 }
 function open(){
  // Two frames so this screen is painted before the pitch is built, which holds up the page for a moment.
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(over)return;
   try{start()}catch(err){console.error(err);if(typeof contest!=='undefined'&&contest)contest.stop();lift();backHome();toast('Try 2D in Graphics settings.');return}
   // Wait for a few steady frames behind the cover: shaders and textures finish on their first use.
   let last=performance.now(),calm=0;const from=last;
   const settle=()=>{
    if(over)return;
    const t=performance.now(),gap=t-last;last=t;stage=Math.min(3,stage+1);calm=gap<42?calm+1:0;paint();
    if(calm>=3||t-from>1600)lift();else requestAnimationFrame(settle)
   };
   requestAnimationFrame(settle)
  }))
 }
 if(!pack)open();
 else{
  let gone=false;const go=()=>{if(gone)return;gone=true;ready=true;open()};
  // A slow or missing file must never keep anyone from playing. The game has a simpler stand-in for each of them.
  const limit=setTimeout(go,pack.progress>=1?1500:12000);
  Promise.resolve(pack.ready()).then(()=>{clearTimeout(limit);setTimeout(go,Math.max(0,(sides?500:0)-(performance.now()-began)))},go)
 }
}
function route(action){if(!action||starting)return;const [key,arg]=action.split(':');handlers[key]?.(arg==null?undefined:/^\d+$/.test(arg)?Number(arg):arg)}
document.addEventListener('click',e=>{let t=e.target.closest('[data-go]');if(!t||t.disabled)return;sfx('click');route(t.dataset.go)});
document.addEventListener('change',e=>{
 switch(e.target.id){
 case 'quality':slowDevice=false;slowTier=slowFalls=0;profile.quality=e.target.value;save();break;
 }
});
document.addEventListener('input',e=>{if(e.target.id==='clubname')workingKit.name=e.target.value});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 if(!overlay.hidden){route(lastDialogAction);e.stopImmediatePropagation();return}
 if(scene==='squad')handlers.leaveDraft();else if(scene==='kit')handlers.leaveKit();else if(!['match','drill','result','penalties'].includes(scene))backHome()
});


document.addEventListener('input',e=>{if(e.target instanceof HTMLInputElement&&e.target.type==='text'&&/[<>"]/.test(e.target.value)){e.target.value=cleanLabel(e.target.value);e.target.oninput?.(e)}});
