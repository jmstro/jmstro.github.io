'use strict';
const emblemPaths=['M4 9L30 2 56 9 54 37Q50 50 30 62Q10 50 6 37Z','M30 3A27 29 0 1 1 29.9 3Z','M30 2L58 32 30 62 2 32Z','M5 5H55V44L30 60 5 44Z','M30 3L56 17V47L30 61 4 47V17Z'];
const symbols=['⚡︎','★','◆','♞','♛','✦','▲','♜','✚','⚓︎','☀︎','♠','✪'];
const skyguardPath='M5 20L25 25 30 30 35 25 55 20 51 26 39 30 49 29 44 34 36 35 41 37 35 40 30 38 25 40 19 37 24 35 16 34 11 29 21 30 9 26Z';
const skyguardGold='M23 23L29 20 36 21 40 24 34 24 30 28ZM26 32L34 32 30 38Z';
const unlockedPatterns=()=>earnedStyle('aurora')?[...pats,'aurora']:pats;
function cleatPick(value,individual=false){
 if(!earnedStyle('solar'))return '';
 const a=[['classic','Classic'],['solar','Solar flare']];
 if(individual)a.unshift(['team','Team design']);
 return pick('Cleat design','bootStyle',a,value||a[0][0])
}
function crestKit(k){return {c1:k.primary,c2:k.secondary,border:'#ffffff',shape:0,symbol:0,stars:0,initials:'',font:'sans-serif',...k.crest}}
function badge(k,w=48,icon=0){
 if(!k.crest)return baseBadge(k,w,icon);
 let c=crestKit(k);
 return `<svg width="${w}" height="${w*1.07}" viewBox="0 0 60 64" aria-hidden="true"><path d="${emblemPaths[c.shape]}" fill="${c.c1}" stroke="${c.border}" stroke-width="3"/><g text-anchor="middle" font-family="${esc(c.font)}" font-weight="bold" fill="${c.c2}"><text x="30" y="${c.initials?39:44}" font-size="${c.initials?26:31}">${c.symbol===13?'':symbols[c.symbol]}</text>${c.symbol===13?'<path d="'+skyguardPath+'"/><path fill="#ffcc50" d="'+skyguardGold+'"/>':''}<text x="30" y="50" font-size="11">${esc(c.initials)}</text><text x="30" y="17" font-size="9">${'★'.repeat(c.stars)}</text></g></svg>`
}
function clubLogo(k){
 const el=document.createElement('canvas');el.width=240;el.height=256;let g=el.getContext('2d'),c=crestKit(k);g.scale(4,4);
 g.fillStyle=c.c1;g.strokeStyle=c.border;g.lineWidth=3;const path=new Path2D(emblemPaths[c.shape]);g.fill(path);g.stroke(path);g.textAlign='center';g.fillStyle=c.c2;
 if(c.symbol===13){
  g.fill(new Path2D(skyguardPath));g.fillStyle='#ffcc50';g.fill(new Path2D(skyguardGold));g.fillStyle=c.c2
 }else if(c.symbol===0){let bolt=new Path2D('M28 14L18 34H28L24 45L43 24H32L38 14Z');g.fill(bolt)}else{g.font='bold 25px '+c.font;g.fillText(symbols[c.symbol],30,39)}
 g.font='bold 10px '+c.font;g.fillText(c.initials,30,50);g.font='bold 8px sans-serif';g.fillText('★'.repeat(c.stars),30,15);return el
}
let previewDance,kits,editKit,uniformGroup,uniformAngle=0,styleTab=0,viewer,lookPlayer,lookDraft,lookPro;
function colorInput(k,v,label=titlecase(k)){return `<label class="colorfield">${label}<input type="color" aria-label="${label}" data-color="${k}" value="${v}"></label>`}
function playerPreview(players,k,angle=0,side=false){
 const c=$('#lookCanvas');if(!c)return;
 let render;
 try{
  if(gameQuality()==='2d')throw Error('2D');
  const kk={...k,logo:clubLogo(k)};
  let v=window.previewTeam(c,{kits:[kk,awayKit(1)],quality:gameQuality()},players);
  let f=0,last=0,drag=false,x=0,a=angle,danceStart=null;
  const loop=!profile.lessMotion&&!profile.lowPower;
  render=()=>v.render(a);
  const frame=t=>{
   const dance=danceStart!=null;
   if(!drag&&t-last>(dance?32:65)&&c.isConnected&&!document.hidden){
    last=t;
    if(dance&&t-danceStart<2250)v.render(a,Math.max(0,t-danceStart)/1000);
    else {danceStart=null;if(loop)a+=.011;render()}
   }
   f=loop||danceStart!=null?requestAnimationFrame(frame):0
  };
  previewDance=()=>{
   a=0;
   if(profile.lessMotion){v.render(a,.85);return}
   danceStart=performance.now();if(!f)f=requestAnimationFrame(frame)
  };
  c.onpointerdown=e=>{danceStart=null;drag=true;x=e.clientX;c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(drag){a+=(e.clientX-x)*.017;x=e.clientX;render()}};
  c.onpointerup=c.onpointercancel=()=>drag=false;
  viewRelease=()=>{previewDance=null;cancelAnimationFrame(f);v.dispose();window.removeEventListener('resize',render)};
  viewer=()=>{danceStart=null;a+=Math.PI;render()};window.addEventListener('resize',render);render();if(loop)f=requestAnimationFrame(frame)
 }catch(e){c.outerHTML='<div class="flatkit">'+jersey(k)+badge(k,65)+'</div>';viewer=()=>toast('Choose 3D in Graphics for a rotating view')}
}
function kitPage(){
 scene='kit';workingKit=kits[editKit];let k=workingKit,c=crestKit(k);
 let uniform=pick('Pattern','pattern',unlockedPatterns(),k.pattern)+cleatPick(k.bootStyle)+grid(['primary','secondary','shorts','socks','trim','boots','keeper'].map((key,i)=>colorInput(key,k[key]||[null,null,null,k.primary,k.secondary,'#182232','#ffbc24'][i],['Jersey','Pattern','Shorts','Socks','Trim','Cleats','Goalkeeper'][i])).join(''))+grid(pick('Collar','collar',['round','v','polo'],k.collar)+pick('Sleeves','sleeves',['short','long'],k.sleeves));
 let crest=`<div class="row">${badge({...k,crest:c},85)}<label class="grow fieldlabel">Initials<input id="initials" value="${esc(c.initials)}" class="pick" maxlength="4"></label></div>`+grid(pick('Shield','shape',['Classic','Round','Diamond','Pennant','Hex'].map((a,i)=>[i,a]),c.shape)+pick('Symbol','symbol',symbols.map((a,i)=>[i,a+' '+['Bolt','Star','Diamond','Horse','Crown','Spark','Peak','Tower','Cross','Anchor','Sun','Spade','All-star'][i]]).concat(earnedStyle('skyguard')?[[13,'Skyguard']]:[]),c.symbol)+pick('Font','font',['serif','sans-serif','monospace'],c.font)+pick('Stars','stars',[0,1,2,3],c.stars))+grid(colorInput('c1',c.c1,'Shield')+colorInput('c2',c.c2,'Symbol')+colorInput('border',c.border,'Border'));
 section('Kit studio',`<div class="grid kit-grid grow"><div class="col"><div class="panel lookstage grow"><canvas id="lookCanvas" aria-label="Rotate player"></canvas></div>${wrap(B('Rotate','turnLook','rotate-cw')+B(uniformGroup?'One player':'Full team','teamPreview','users')+C('Random kit','surprise','shuffle'))}</div>
 ${panel(`<input class="pick" aria-label="Club name" id="kitName" maxlength="22" value="${esc(kits[0].name)}">`+segment('kitSlot',['Home','Away','Third'],editKit)+segment('styleTab',['Uniform','Crest'],styleTab)+(styleTab?crest:uniform))}</div>
 <div class="row page-bottom mcGo">${B('Saved designs','kitSaves','save')}${saveBtn('saveKit','Wear & save')}</div>`,'leaveKit');
 playerPreview(uniformGroup?getSquad():[getSquad().at(-1)],{...k,crest:c},uniformAngle);
 $('#kitName').oninput=e=>kits[0].name=e.target.value;
 if(styleTab)$('#initials').oninput=e=>{c.initials=e.target.value.toUpperCase();k.crest=c};
 if(styleTab)$('#initials').onchange=()=>keepScroll(kitPage);
 bindPick(styleTab?{shape:0,symbol:0,stars:0,font:''}:{pattern:'',sleeves:'',collar:'',bootStyle:''},(key,val)=>{if(styleTab){c[key]=val;k.crest=c}else k[key]=val;keepScroll(kitPage)});
 club.querySelectorAll('[data-color]').forEach(x=>x.onchange=()=>{if(styleTab){c[x.dataset.color]=x.value;k.crest=c}else {k[x.dataset.color]=x.value;if(x.dataset.color==='boots')k.bootStyle='classic'}keepScroll(kitPage)})
}
function locker(){
 scene='locker';section('Locker room','<div class="lockers">'+getSquad(profile.squad.concat(profile.bench)).map(p=>'<button data-go="look:'+p.id+'" style="--c:'+profile.kit.primary+'"><em>'+p.num+'</em>'+face(p.id)+'<b>'+esc(p.name)+'</b><small>'+p.position+' · '+titlecase(p.celebration)+' celebration</small></button>').join('')+'<button class="new" data-go="pro">'+ico('star',34)+'<b>'+(profile.pro?esc(profile.pro.name):'Create your player')+'</b><small>'+(profile.pro?'Your own star':'Your face on the team')+'</small></button></div>','clubHub')
}
function showLook(){
 const p=lookDraft;scene='look';
 const fields=grid(pick('Hair','hairStyle',hairCuts,p.hairStyle)+pick('Build','build',['lean','athletic','strong'],p.build)+pick('Celebration','celebration',earnedStyle('cyclone')?[...celebrations,'cyclone']:celebrations,p.celebration)+cleatPick(p.bootStyle,true)+pick('Sleeves','sleeves',['short','long'],p.sleeves)+`<label class="fieldlabel">Number<input class="pick" type="number" id="numLook" value="${p.num}" min="1" max="99"></label><label class="fieldlabel">Height in cm<input class="pick" id="height" type="number" min="155" max="201" value="${p.height}"></label>`);
 const colors=grid(['hair','skin','boots','gloves','wrist','headband'].map(k=>colorInput(k,p[k]||'#ffffff')).join(''));
 const more=lookPro?`<input id="proName" class="pick" aria-label="Your name" maxlength="20" value="${esc(p.name)}">`+grid(pick('Position','position',Object.keys(roleGroups),p.position)+pick('Strong foot','foot',[['L','Left'],['R','Right']],p.foot)+(!profile.pro?pick('Starting strength','talent',Object.entries(statsLabels),p.talent):'')):'';
 section(lookPro?'My player':esc(p.name),grid(`<div class="col"><div class="panel lookstage grow"><canvas id="lookCanvas"></canvas></div>${wrap(B('Rotate','turnLook','rotate-cw')+(gameQuality()!=='2d'?B('Celebrate','tryDance','play'):'')+saveBtn('saveLook'))}</div>`+panel(more+fields+colors+wrap(['beard','headband','wrist','gloves'].map(k=>choice(titlecase(k),'accessory:'+k,!!p[k])).join(''))),'kit-grid grow'),lookPro?(profile.pro?'pro':'modes'):'locker');
 playerPreview([p],profile.kit);
 if(lookPro)$('#proName').oninput=e=>p.name=e.target.value;
 bindPick({foot:'',position:'',talent:'',hairStyle:'',celebration:'',bootStyle:'',sleeves:'',build:'',height:0,numLook:0},(k,v)=>{if(k==='numLook')p.num=Math.min(99,Math.max(1,v|0));else if(k==='height')p.height=Math.max(155,Math.min(201,v|0));else p[k]=v;p.role=roleGroups[p.position];keepScroll(showLook)});
 club.querySelectorAll('[data-color]').forEach(x=>x.onchange=()=>{p[x.dataset.color]=x.value;if(x.dataset.color==='boots')p.bootStyle='classic';keepScroll(showLook)})
}
Object.assign(handlers,{
 kit(){kits=clone(profile.kits);kits[0].name=profile.name;editKit=profile.kitIndex;styleTab=0;uniformGroup=false;kitPage()},styleTab(i){styleTab=i;kitPage()},kitSlot(i){editKit=i;kitPage()},turnLook(){viewer?.()},tryDance(){if(previewDance)previewDance();else toast('Choose 3D in Graphics to preview celebrations')},teamPreview(){uniformGroup=!uniformGroup;kitPage()},
 surprise(){const choices=unlockedPatterns();Object.assign(workingKit,{pattern:choices[Math.floor(Math.random()*choices.length)],primary:palette[Math.floor(Math.random()*palette.length)],secondary:palette[Math.floor(Math.random()*palette.length)]});kitPage()},
 leaveKit(){pop('Leave kit studio?',saveBtn('saveKit','Wear & save')+B('Discard changes','home'))},
 kitSaves(){pop('Kit archive',profile.archive.map((k,i)=>`<div class="row">${badge(k)}${B('Load '+titlecase(k.pattern),'kitLoad:'+i)}${C('Remove design','kitRemove:'+i,'minus')}</div>`).join('')+saveBtn('kitStore','Store design & crest'))},kitStore(){profile.archive.push(clone(workingKit));save();closePop();toast('Design stored')},kitLoad(i){let name=kits[0].name;kits[editKit]=clone(profile.archive[i]);kits[0].name=name;kitPage()},kitRemove(i){profile.archive.splice(i,1);save();handlers.kitSaves()},
 saveKit(){profile.kits=kits;profile.kitIndex=editKit;profile.kit=kits[editKit];profile.name=kits[0].name.trim()||'Bolt FC';save();backHome();toast('Kit saved')},
 locker,look(i){lookPlayer=i;lookPro=i===150;lookDraft=lookPro&&!profile.pro?{...pool[25],id:150,name:'Rising Star',num:10,position:'ST',role:'FW',potential:99,talent:'pace'}:lookPro?clone(profile.pro):playerData(i);showLook()},
 accessory(k){lookDraft[k]=lookDraft[k]?null:k==='beard'?true:'#ffffff';keepScroll(showLook)},
 saveLook(){let p=lookDraft;
 if(lookPro){if(!profile.pro){p.ovr=62;p.age=16;p.trait=({pace:'Speed Demon',keep:'Safe Hands',shot:'Golden Foot',pass:'Playmaker',skill:'Magician',def:'The Wall'})[p.talent];for(let k in allStats)p[k]=k===p.talent?81:('keep'===k&&p.role!=='GK'?17:58+seedValue(150,k.length)%12);if(p.talent==='shot')p.finish=83;if(p.talent==='pass')p.shortPass=83;if(p.talent==='keep')p.handling=83;if(p.talent==='def')p.tackling=83;Object.assign(p,{appearances:0,team:'Academy XI',stage:0,season:1,points:0})}
 p.name=p.name.trim()||'Rising Star';p.id=150;profile.pro={...p};save();handlers.pro();return}
 profile.looks[lookPlayer]=Object.fromEntries(['num','hair','hairStyle','skin','boots','bootStyle','sleeves','wrist','gloves','headband','celebration','beard','height','build'].map(k=>[k,p[k]]));save();locker()}
});
