'use strict';
let form,spots,budget,bench,whichSort='ovr',minStat=0,onlyPos='all',locked=[],reserveSlot=false,limitAffordable=false;
function naturalSpots(s){
 const out=[];if(s==='1')return [{x:24,y:19}];
 let nums=[1,...s.split('-').map(Number)].filter(Boolean);
 nums.forEach((n,i)=>{for(let j=0;j<n;j++)out.push({x:i===0?4:nums.length===2?26:12+22*(i-1)/(nums.length-2),y:38*(j+1)/(n+1)})});return out
}
function adjustForm(s){
 let prev=draft.slice();form=s;const rs=formationRoles(form);draft=rs.map(r=>{let j=prev.findIndex(id=>pool[id]?.role===r);return j===-1?-1:prev.splice(j,1)[0]});
 let plan=availablePlan(draft)||availablePlan(locked.filter(id=>draft.includes(id)).length?draft.map(id=>locked.includes(id)?id:-1):[]);
 draft=plan||availablePlan([]);bench=bench.filter(id=>!draft.includes(id));spots=naturalSpots(s);slot=Math.min(slot,draft.length-1);reserveSlot=false;onlyPos='all'
}
function availablePlan(xs,style){return draftPlan(formationRoles(form),budget,style,xs,pool.filter(p=>p.id<144||profile.cards.includes(p.id)).map(p=>playerData(p.id)))}
function spareAfter(id){
 if(reserveSlot)return budget-cost(draft);
 const a=draft.slice();a[slot]=id;
 for(let i=0;i<a.length;i++)if(a[i]<0)a[i]=cheapest(formationRoles(form)[i],a).id;
 return budget-cost(a)
}
function planStart(){
 scene='squad';form=profile.formation;draft=profile.squad.slice();spots=clone(profile.spots||naturalSpots(form));slot=Math.min(draft.length-1,3);budget=profile.budget;bench=profile.bench.slice();locked=profile.favs.slice();limitAffordable=false;onlyPos='all';minStat=0;reserveSlot=false;whichSort='ovr';squad()
}
function playerLine(p,action,caption,end=''){
 return `<button class="sign" data-go="${action}">${face(p.id)}<span class="ovr">${p.ovr}</span><span class="grow"><b>${esc(p.name)}</b><small>${esc(caption)}</small></span>${end}</button>`
}
function squad(){
 const rs=formationRoles(form),r=reserveSlot?null:rs[slot],empty=draft.filter(i=>i<0).length,free=budget-cost(draft);
 const sortBy=whichSort==='price'?'price':whichSort==='ovr'?'ovr':whichSort;
 const list=pool.map(p=>playerData(p.id)).filter(p=>(!r||p.role===r)&&(onlyPos==='all'||onlyPos===p.position||onlyPos==='favs'&&profile.favs.includes(p.id))&&p[sortBy]>=minStat&&(!limitAffordable||spareAfter(p.id)>=0)).sort((a,b)=>sortBy==='price'?a.price-b.price:b[sortBy]-a[sortBy]||a.price-b.price);
 const field=rs.map((role,i)=>{
 let id=draft[i],p=pool[id],spot=spots[i];
 return `<button class="person ${i===slot&&!reserveSlot?'active':''}" data-index="${i}" data-go="slot:${i}" style="left:${spot.y/38*100}%;top:${100-spot.x*2.53}%" aria-label="${role} ${p?p.name:'Open'}">${p?face(id):'<span class="face empty">'+ico('plus')+'</span>'}<span class="person-name"><b>${role}</b> ${p?(locked.includes(id)?'★ ':'')+p.name.split(' ').at(-1):'Open'}</span>${p?'<span class="pinRate">'+playerData(id).ovr+'</span>':''}</button>`
 }).join('');
 const srt=[['ovr','Overall'],['price','Lowest cost'],['potential','Potential'],...Object.entries(allStats)];
 const market=list.map(p=>{let chosen=draft.includes(p.id),isBench=bench.includes(p.id),mark=p.id>=144&&!profile.cards.includes(p.id)?'Unlock in card book':chosen?'Starter':isBench?'Reserve':p.position+' · '+(p.potential-p.ovr>16?'Hidden gem · ':'')+(allStats[whichSort]?allStats[whichSort]+' '+p[whichSort]:p.trait);
 return playerLine(playerData(p.id),'offer:'+p.id,mark,'<span class="price '+(!chosen&&!reserveSlot&&spareAfter(p.id)<0?'danger':'')+'">'+(reserveSlot?(isBench?'Remove':'Add'):p.price)+'</span>')}).join('');
 section('My squad',`<div class="draft-grid grid grow"><div class="col">
 <div class="row">${B(draft.length+'v'+draft.length+' · '+form,'shape','sliders-horizontal','small')}${B('Auto-pick','autoPick','zap','small')}${C('Saved squads','savedSquads','save')}</div>
 <div class="formation roster ${draft.length>=9?'many':''}"><div class="lines"><div></div></div>${field}</div>
 <div class="row">${B('Bench · '+bench.length,'reserves','users','small '+(reserveSlot?'selectedBtn':''))}${B('Tactics','tacticsMenu','flag','small')}${C('Clear starters','clear','minus')}</div></div>
 <div class="panel col market"><div class="row"><h2>${reserveSlot?'Reserves':roleName[r]+'s'}</h2>${C('Filter players','playerFilter','list-filter')}<select id="sort2" aria-label="Sort players" class="pick">${srt.map(([v,n])=>`<option value="${v}" ${whichSort===v?'selected':''}>${n}</option>`).join('')}</select></div>
 <small>${reserveSlot?'Up to five reserves. The budget covers starters.':'Tap to compare · '+list.length+' players · '+(empty?empty+' open':average(draft)+' OVR')}</small>
 <div class="market-list">${market||B('Clear filters','filterClear')}</div></div></div>
 <div class="row page-bottom"><span class="dim">${empty?'Fill all positions to play.':'Tap to swap or drag to move.'}</span><button class="btn primary xl" data-go="saveDraft" ${empty||free<0?'disabled':''}>${ico('check')} Save squad</button></div>`,'leaveDraft',B(budget===999?'Unlimited':free+' / '+budget+' left','shape','coins','wallet')+C('Coach picks','suggest','lightbulb')+C('Draft rules','rules','circle-question-mark'),'draft');
 $('#sort2').onchange=e=>{whichSort=e.target.value;minStat=0;squad()};
 for(let el of club.querySelectorAll('[data-index]')){
  let drag=false,x,y;
  el.onpointerdown=e=>{drag=false;x=e.clientX;y=e.clientY;el.setPointerCapture(e.pointerId)};
  el.onpointermove=e=>{if(!el.hasPointerCapture(e.pointerId)||Math.hypot(x-e.clientX,y-e.clientY)<8&&!drag)return;
   let box=$('.roster').getBoundingClientRect();drag=true;let l=Math.max(10,Math.min(90,(e.clientX-box.left)*100/box.width)),t=Math.max(10,Math.min(90,(e.clientY-box.top)*100/box.height));el.style.left=l+'%';el.style.top=t+'%';spots[+el.dataset.index]={x:(100-t)/2.53,y:l*.38}}
  el.onpointerup=()=>{if(drag)slot=+el.dataset.index};
  el.onclick=e=>{if(drag){e.stopPropagation();squad()}}
 }
}
function abilities(p,old,more=false){
 return Object.entries(more?moreStats:statsLabels).map(([k,label])=>{let d=old?p[k]-old[k]:0;return `<div class="stat"><span>${label}</span><div class="meter grow"><i style="width:${p[k]}%"></i>${old?'<u style="left:'+old[k]+'%"></u>':''}</div><b>${p[k]}</b><small class="${d>0?'mint':d<0?'danger':''}">${d>0?'+'+d:d||'–'}</small></div>`}).join('')
}
function playerIntro(p){
 return `<div class="row profile">${face(p.id)}<div class="grow"><h2>${esc(p.name)}</h2><span class="dim">${p.position} · ${p.trait} · ${p.foot==='L'?'Left':'Right'} foot</span></div><div class="ovr">${p.ovr}<small>OVR</small></div></div>`
}
function offer(id){
 const p=playerData(id),old=!reserveSlot&&draft[slot]>=0?playerData(draft[slot]):null,same=old?.id===id,other=draft.includes(id),free=spareAfter(id),a=draft.slice();a[slot]=id;
 const pos=formationRoles(form)[slot],best=pool.map(p=>playerData(p.id)).filter(x=>x.role===pos&&x.id<144&&!draft.includes(x.id)&&spareAfter(x.id)>=0).sort((a,b)=>b.ovr-a.ovr)[0];
 let action=id>=144&&!profile.cards.includes(id)?'<p>Win this legend in the card book.</p>':reserveSlot?(other?'Already starting':B(bench.includes(id)?'Remove from bench':'Add to bench','reserve:'+id,'users','primary')):same?B('Remove starter','drop','minus'):other?B('Swap positions','swap:'+id,'replace','primary'):free>=0?B('Sign for '+p.price+' credits','buy:'+id,'coins','primary'):best?B('Try '+best.name+' · '+best.price,'offer:'+best.id,'zap'):B('Free up credits','close');
 let extra=old&&!same&&!other?`<p>${old.name} → ${p.name} · ${free<0?'Need '+(-free)+' more credits':'Team '+average(draft)+' → '+average(a)+' OVR'}</p>`:'';
 if(old&&!same&&!other){let impact=Object.keys(statsLabels).map(k=>[statsLabels[k],(p[k]-old[k])/draft.length]).sort((a,b)=>b[1]-a[1]);extra+='<small>Team change · '+[impact[0],impact.at(-1)].map(([k,v])=>k+' '+(v>0?'+':'')+v.toFixed(1)).join(' · ')+'</small>'}pop('Player comparison',playerIntro(p)+extra+action+'<div>'+abilities(p,old)+'</div><details><summary>All skills & scouting</summary>'+bio(p)+abilities(p,old,true)+'</details>'+wrap(B(profile.favs.includes(id)?'Unfavorite':'Favorite & lock','fav:'+id,'star')+(other?B('Captain','captain:'+id,'crown'):'')))
}
function shapeMenu(){
 pop('Team setup',pick('Players per side','num',Object.keys(shapes),draft.length)+pick('Formation','form',shapes[draft.length],form)+pick('Budget','budget',[[75,'75 · Underdog'],[100,'100 · Standard'],[150,'150 · Pro'],[200,'200 · Elite'],[999,'Unlimited'],[0,'Custom']],budget)+`<label id="customWrap" ${[75,100,150,200,999].includes(budget)?'hidden':''}>Custom credits<input id="customFunds" class="pick" type="number" min="75" max="500" value="${Math.min(500,budget)}"></label>`+'<small>Changing size or budget keeps eligible players and fills open spots.</small>'+saveBtn('shapeApply','Apply'));
 $('#num').onchange=e=>{$('#form').innerHTML=shapes[e.target.value].map(v=>'<option>'+v+'</option>').join('')};$('#budget').onchange=e=>$('#customWrap').hidden=+e.target.value!==0;
 if(![75,100,150,200,999].includes(budget))$('#budget').value=0
}
// Focus on the last five results. Older saves can have zero accuracy with no attempts.
function coachForm(log,roles=formationRoles(form)){
 const recent=log.filter(g=>Number.isFinite(g?.goals)&&Number.isFinite(g.against)).slice(0,5);
 const n=recent.length;
 if(!n)return {focus:'',text:'Let’s build around the skills each position needs. After a match, I’ll use your results too.'};
 const total=k=>recent.reduce((a,g)=>a+g[k],0),goals=total('goals'),against=total('against');
 const passes=recent.filter(g=>Number.isFinite(g.accuracy)&&(g.passes>0||g.passes==null&&g.accuracy>0));
 const weighted=passes.every(g=>g.passes>0),count=weighted?passes.reduce((a,g)=>a+g.passes,0):passes.length;
 const accuracy=count?Math.round(passes.reduce((a,g)=>a+g.accuracy*(weighted?g.passes:1),0)/count):null;
 const history=(n===1?'Last game':'Last '+n+' games')+' · '+goals+' scored · '+against+' conceded'+(accuracy===null?'':' · '+accuracy+'% passing');
 const shots=recent.every(g=>Number.isFinite(g.shots))?total('shots'):null;
 const finish=shots===null?'Get closer to goal and aim for an open corner.':shots<n*2?'You took '+shots+' '+(shots===1?'shot':'shots')+'. Try shooting when you see a clear path to goal.':'You scored '+goals+' from '+shots+' shots. Move closer and aim away from the keeper.';
 if(roles.length===1)return {focus:'attack',text:history+'. '+(goals<n*1.4?finish:'Change direction before shooting to make room.')};
 const gaps=[
  ['defense',(against/n-1)*1.6,roles.includes('DF')?'Protect the middle. Keep one defender back while the other players attack.':'When you lose the ball, run back between the attacker and your goal.'],
  ['passing',accuracy===null?-1:(73-accuracy)/13,'Try shorter passes. Look for a teammate with no defender in the way.'],
  ['attack',(1.4-goals/n)*1.1,finish]
 ].sort((a,b)=>b[1]-a[1]);
 if(gaps[0][1]<=0)return {focus:'',text:history+'. Your team looks balanced. Try a one-two to open up space.'};
 return {focus:gaps[0][0],text:history+'. '+gaps[0][2]};
}
function coachPicks(){
 const {focus,text}=coachForm(profile.log||[]),roles=formationRoles(form);
 const eligible=pool.filter(p=>!bench.includes(p.id)&&(p.id<144||profile.cards.includes(p.id))).map(p=>playerData(p.id));
 const needs=draft.includes(-1),plan=needs&&draftPlan(roles,budget,'balanced',draft,eligible);
 const picks=[],keyByRole={GK:'keep',DF:'def',MF:'pass',FW:'shot'};
 const fits={defense:['GK','DF'],passing:['MF','DF'],attack:['FW','MF']};
 for(let i=0;i<roles.length;i++){
  const id=draft[i],role=roles[i];
  if(locked.includes(id)||needs&&id>=0)continue;
  const old=id>=0?playerData(id):null,core=keyByRole[role];
  const fit=fits[focus]?.includes(role)||focus==='passing'&&!roles.includes('MF')&&role==='FW';
  const key=fit&&focus==='passing'?'pass':fit&&focus==='attack'?'shot':core;
  const score=p=>p.ovr*.5+p[core]*.3+p[key]*.2;
  for(const p of eligible){
   if(p.role!==role||draft.includes(p.id))continue;
   if(needs&&plan&&plan[i]!==p.id)continue;
   if(old&&(p.ovr<=old.ovr||p[key]<=old[key]||score(p)<=score(old)))continue;
   const lineup=draft.slice();lineup[i]=p.id;
   for(let j=0;j<lineup.length;j++)if(lineup[j]<0)lineup[j]=cheapest(roles[j],lineup,eligible)?.id??-1;
   const spare=budget-cost(lineup);
   if(spare<0||lineup.includes(-1))continue;
   const rank=score(p)-(old?score(old):0)+(fit?24:0)-p.price*.035;
   picks.push({p,old,i,spare,key,rank});
  }
 }
 // Show alternatives at different positions. Each price assumes the current lineup.
 const choices=[];
 for(const pick of picks.sort((a,b)=>b.rank-a.rank)){
  if(!choices.some(c=>c.i===pick.i||c.p.id===pick.p.id))choices.push(pick);
  if(choices.length===3)break;
 }
 return {choices,text};
}
function coachMenu(){
 const {choices,text}=coachPicks(),empty=draft.includes(-1);
 const rows=choices.map(({p,old,i,spare,key})=>{
  const change=old?'For '+old.name+' · +'+(p.ovr-old.ovr)+' OVR':'Fill '+roleName[p.role].toLowerCase();
  const strength=allStats[key]+' '+(old?old[key]+' → ':'')+p[key];
  return playerLine(p,'coachCompare:'+i+'-'+p.id,change+' · '+strength+(budget===999?'':' · '+spare+(empty?' spare':' left')),'<span class="price">'+p.price+' cr</span>');
 }).join('');
 const fallback=empty?'I can’t fill every spot with the credits left. Free up a few credits or try a different budget.':draft.every(id=>locked.includes(id))?'All your starters are locked. Keep your favorites and work on their skills.':'I’d keep this lineup. No available signing improves both overall rating and the key skill within your budget.';
 pop('Coach picks','<p>'+text+'</p>'+(rows?'<small>'+(empty?'Spare credits are what’s left after filling the other spots at the lowest cost.':'Each suggestion includes the refund for that starter.')+' Tap to compare.</small><div>'+rows+'</div>':'<p>'+fallback+'</p>')+wrap(B('Team tactics','tacticsMenu','flag')+B('Back to squad','close','users')));
}
const fieldOrders=[
 ['auto','Follow formation','Play the team’s normal shape.'],
 ['stay','Stay back','Hold a deeper position to stop counterattacks.'],
 ['overlap','Overlap','Run ahead of the ball along the wing.'],
 ['mark','Tight marking','Stay close to an opponent when defending.'],
 ['free','Free role','Roam away from the usual position to find space.']
];
function tacticsMenu(){
 const players=draft.filter(i=>i>=0).map(i=>scene==='career'&&window.careerPlayerData?careerPlayerData(i):playerData(i));
 const roster=players.map(p=>[p.id,p.name]),outfield=players.filter(p=>p.role!=='GK');
 let html=grid(pick('Team style','tactics',['balanced','attack','defend','press','counter','wide','possession'],profile.tactics)+pick('Pressure','pressure',['low','normal','high'],profile.pressure||'normal')+pick('Passing','passing',['short','mixed','long'],profile.passing||'mixed')+['penalty','free','corner'].map((k,i)=>pick(['Penalty kick','Free kick','Corner'][i],k,[[-1,'Automatic'],...roster],profile.takers[k]??-1)).join(''));
 if(outfield.length)html+='<h3>Player instructions</h3>'+grid(outfield.map(p=>'<div>'+pick(p.position+' · '+esc(p.name),'in'+p.id,fieldOrders,profile.instructions?.[p.id]||'auto')+'<small id="hint'+p.id+'"></small></div>').join(''));
 pop('Team tactics',html+saveBtn('applyTactics'),'close',true);
 for(const p of outfield){
  const select=$('#in'+p.id),hint=$('#hint'+p.id);
  select.onchange=()=>{hint.textContent=fieldOrders.find(([k])=>k===select.value)?.[2]||''};
  select.onchange();
 }
}
Object.assign(handlers,{
 squad:planStart,shape:shapeMenu,shapeApply(){budget=+$('#budget').value||Math.min(500,Math.max(75,Math.floor(+$('#customFunds').value||100)));adjustForm($('#form').value);squad()},
 rules(){pop('Build your lineup','<p>Tap a position to shop. The budget covers starters. A swap refunds the old cost. Drag a face to move your player. Save formations in the disk menu.</p>'+B('Coach recommendation','suggest','lightbulb'))},
 suggest:coachMenu,
 coachCompare(pair){
  const [i,id]=String(pair).split('-').map(Number);
  if(!coachPicks().choices.some(c=>c.i===i&&c.p.id===id))return coachMenu();
  slot=i;reserveSlot=false;onlyPos='all';minStat=0;whichSort='ovr';limitAffordable=true;
  squad();offer(id)
 },
 playerFilter(){pop('Player filters',pick('Position','pos',[['all','All positions'],['favs','Favorites'],...Object.keys(roleGroups).filter(k=>reserveSlot||roleGroups[k]===formationRoles(form)[slot])],onlyPos)+pick('Minimum '+(allStats[whichSort]||whichSort),'thresh',[0,10,20,30,50,60,70,80,85,90,95],minStat)+pick('Price','canBuy',[[0,'Show all'],[1,'Affordable']],+limitAffordable)+saveBtn('applyFilter')+B('Reset','filterClear'))},
 applyFilter(){onlyPos=$('#pos').value;minStat=+$('#thresh').value;limitAffordable=!!+$('#canBuy').value;squad()},filterClear(){onlyPos='all';minStat=0;limitAffordable=false;squad()},
 slot(i){slot=i;reserveSlot=false;onlyPos='all';squad();if(innerWidth<680)$('.market').scrollIntoView({block:'nearest'})},offer,
 reserves(){reserveSlot=!reserveSlot;onlyPos='all';squad()},reserve(i){if(bench.includes(i))bench.splice(bench.indexOf(i),1);else if(bench.length<5)bench.push(i);else return toast('Remove a reserve first');squad()},
 autoPick(){pop('Auto-pick',`<p>Keep favorites in place and optimize all other positions for ${budget===999?'unlimited funds':budget+' credits'}.</p>`+['balanced','attack','defend'].map(t=>B(titlecase(t),'selectTeam:'+t,'zap')).join(''))},
 selectTeam(style){let ids=availablePlan(draft.map(id=>locked.includes(id)?id:-1),style);if(!ids)return toast('Unlock a favorite or raise the budget');draft=ids;bench=bench.filter(i=>!ids.includes(i));squad()},
 clear(){draft=draft.map(()=>-1);reserveSlot=false;slot=0;squad()},buy(id){if(spareAfter(id)<0||draft.includes(id))return;draft[slot]=id;bench=bench.filter(i=>i!==id);if(draft.includes(-1))slot=draft.indexOf(-1);onlyPos='all';squad();toast(pool[id].name+' signed')},
 drop(){draft[slot]=-1;squad()},swap(id){let j=draft.indexOf(id);[draft[j],draft[slot]]=[draft[slot],draft[j]];squad()},
 fav(id){let a=profile.favs;if(a.includes(id))a.splice(a.indexOf(id),1);else a.unshift(id);locked=a.slice();save();offer(id)},
 captain(id){profile.captain=id;save();squad();toast(pool[id].name+' is captain')},
 savedSquads(){pop('Saved teams',profile.lineups.map((v,i)=>wrap(B('Load '+(i+1)+' · '+v.form+' · '+average(v.draft)+' OVR','loadLine:'+i)+C('Delete saved lineup','removeLine:'+i,'minus'))).join('')+(draft.includes(-1)?'<small>Fill all positions to save.</small>':saveBtn('storeLine','Save lineup & positions')))},
 storeLine(){profile.lineups.push(clone({draft,form,budget,spots,bench}));save();handlers.savedSquads()},removeLine(i){profile.lineups.splice(i,1);save();handlers.savedSquads()},
 loadLine(i){({draft,form,budget,spots,bench}=clone(profile.lineups[i]));slot=0;reserveSlot=false;onlyPos='all';squad()},
 tacticsMenu,applyTactics(){for(let k of ['tactics','pressure','passing'])profile[k]=$('#'+k).value;for(let k of ['penalty','free','corner'])profile.takers[k]=+$('#'+k).value;profile.instructions??={};for(let i of draft)if(i>=0){const key=$('#in'+i)?.value;if(!key||key==='auto')delete profile.instructions[i];else profile.instructions[i]=key;}save();closePop()},
 leaveDraft(){if(draft.join()===profile.squad.join()&&budget===profile.budget&&bench.join()===profile.bench.join()&&JSON.stringify(spots)===JSON.stringify(profile.spots||naturalSpots(form)))return backHome();pop('Leave draft?',B('Keep drafting','close','users','primary')+B('Discard draft','home'))},
 saveDraft(){if(cost(draft)>budget||draft.includes(-1)||new Set(draft).size!==draft.length)return;Object.assign(profile,{squad:draft.slice(),budget,bench,formation:form,spots});profile.cards=Array.from(new Set(profile.cards.concat(draft)));save();backHome();toast('Squad saved')}
});
