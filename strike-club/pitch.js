/* STRIKE CLUB 5 • field sizes. One table for the engine, both renderers and the HUD.
   Metres. x runs 0..L (home attacks +x), y runs 0..W. */
(function(global){
'use strict';
const sizes={1:[40,26],2:[44,28],3:[48,31],4:[52,34],5:[56,36],6:[60,38],7:[68,43],8:[74,47],9:[82,52],10:[90,57],11:[98,63]};
const cache={};
function forTeam(n){
 n=Math.max(1,Math.min(11,Math.round(+n)||6));
 if(cache[n])return cache[n];
 const [L,W]=sizes[n],k=n<=6?Math.max(.78,L/60):1+(L/60-1)*.62;
 const r=v=>Math.round(v*100)/100;
 return cache[n]=Object.freeze({n,L,W,cx:L/2,cy:W/2,
  box:Object.freeze({d:r(10.5*k),w:r(21*k)}),six:Object.freeze({d:r(4*k),w:r(12*Math.min(k,1.25))}),
  spot:r(8*k),circle:r(5.6*k),corner:.85})
}
const base=forTeam(6);
// Kick clock shared by the engine and the animation. p.kick falls from 1 to 0 in "kick" seconds and
// the boot meets the ball exactly when it reaches contactK. A pass starts at passK, so it arrives sooner.
const kick=.46,shotContact=.12,passContact=.07;
const timing=Object.freeze({kick,shotContact,passContact,contactK:1-shotContact/kick,passK:1-(shotContact-passContact)/kick});
global.SCPitch={forTeam,base,timing,
 // Old saves and replay clips have no field size. They were all 60 x 38.
 of(x){return x?.pitch?.L?x.pitch:x?.teams?.[0]?.length&&x.L?forTeam(x.teams[0].length):base}};
})(typeof window==='undefined'?globalThis:window);
