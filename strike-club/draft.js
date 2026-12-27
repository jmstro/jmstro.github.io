'use strict';
// Optimize a full lineup at each cost. Every signing goes through the same solvency check.
function cheapest(r,ids,players=pool){return players.filter(p=>p.role===r&&!ids.includes(p.id)).reduce((a,p)=>!a||a.price>p.price?p:a,null)}
function draftPlan(shape,funds=100,style='balanced',locked=[],players=pool){
 const ids=shape.map((r,i)=>players.some(p=>p.id===locked[i]&&p.role===r)&&locked.indexOf(locked[i])===i?locked[i]:-1);
 const open=shape.filter((r,i)=>ids[i]<0);
 const map=new Map(players.map(p=>[p.id,p]));
 funds=Math.min(700,funds-ids.reduce((n,id)=>n+(map.get(id)?.price||0),0));
 if(funds<0)return null;
 let plans=new Map([[0,{score:0,list:[]}]]);
 for(const role of new Set(open)){
  const count=open.filter(x=>x===role).length,tiers=[plans,...Array.from({length:count},()=>new Map())];
  const group=players.filter(p=>p.role===role&&!ids.includes(p.id));
  for(const p of group){
   const bias={attack:{FW:1.55,MF:1.08,DF:.7,GK:.75},defend:{DF:1.4,GK:1.5,FW:.65,MF:.85}}[style]?.[role]||1;
   const score=(p.ovr+.01*(role==='GK'?p.keep:role==='DF'?p.def:role==='MF'?p.pass:p.shot))*bias;
   for(let j=count;j>0;j--)for(const [spent,prev] of tiers[j-1]){
    let k=spent+p.price,n=prev.score+score;
    if(k>funds||(tiers[j].get(k)?.score??-1)>=n)continue;
    tiers[j].set(k,{score:n,list:prev.list.concat(p.id)});
   }
  }
  plans=tiers[count];
 }
 const best=Array.from(plans).sort((a,b)=>b[1].score-a[1].score||a[0]-b[0])[0]?.[1];if(!best)return null;
 for(const id of best.list)ids[shape.findIndex((r,i)=>ids[i]<0&&r===map.get(id).role)]=id;
 return ids;
}
