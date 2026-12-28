// Enamel crew pins. Paint layers stay self-contained so any pin can appear
// several times on the same page, even at different sizes.
import {badges} from './world.js'

const ink='#0c1b32', cream='#fff0cc', light='#fffbeb', blush='#ff9a7f'
const path=(d,c,stroke='none',w=2)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`
const edge=(d,c)=>path(d,c,ink,2.4)
const line=(d,c=ink,w=1.9)=>path(d,'none',c,w)
const oval=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`
const pair=art=>art+`<g transform="translate(64 0)scale(-1 1)">${art}</g>`
const eyes=(x,y)=>pair(eye(x,y))
const eye=(x,y)=>oval(x,y,3.15,4.05,ink)+oval(x-.75,y-1.35,1.18,1.27,'white')
const nose=y=>`<g transform="translate(32 ${y})">`+path('M-5-1C-5-4 5-4 5-1Q5 1 0 4Q-5 1-5-1Z',ink)+oval(-1,-1,1.9,.85,'#768995')+'</g>'
const smile=y=>line(`M32 ${y}q-3 5-7 1M32 ${y}q3 5 7 1`)
const jacket=(c,glow)=>edge('M14 56Q15 42 32 43T50 56Q32 68 14 56Z',c)+path('M15 56Q16 51 23 50L32 60L41 50Q47 51 49 56L39 57L32 62L24 57Z',glow)
const otter=()=>{
 const fur='#b4673b'
 return jacket('#0b5365','#54e4cd')+
 pair(edge('M11 29C1 18 14 9 21 17L22 25Z',fur)+oval(14.5,21.5,4,4,'#613434'))+
 edge('M32 10C43 10 51 16 53 28C62 44 46 55 32 55C18 55 2 44 11 28C13 16 21 10 32 10Z',fur)+
 path('M11 33Q17 8 32 13Q47 10 53 33Q46 42 32 41Q18 42 11 33Z','#e79651')+
 path('M10 35Q14 19 32 33Q50 19 54 35C54 54 10 61 10 35Z','#ffcf89')+
 pair(oval(23,39,10,7,light)+oval(16,37,3.7,2,blush)+line('M16 39L6 38M16 42L8 45',ink,1.65)+oval(20,40,.9,.9,'#965738')+oval(23,38,.9,.9,'#965738'))+
 pair(line('M18 25L22 23','#683331',2.6))+eyes(21,31)+nose(37)+smile(42)+line('M24 16Q28 14 32 15','#ffcc87',2.6)
}
const puffin=()=>jacket('#ab3927','#ffab42')+
 edge('M6 36Q4 11 27 9Q27 6 25 5Q32 5 34 9Q38 7 41 8L38 11Q48 15 50 28Q56 44 36 55Q10 59 6 36Z','#24354c')+
 path('M12 27Q14 10 36 13Q22 15 12 27Z','#586985')+
 path('M12 36C10 20 27 11 35 23C39 16 48 21 48 31L46 42Q35 57 21 50Q13 46 12 36Z',light)+
 path('M14 41Q26 51 40 44L44 46Q24 61 14 41Z','#fad294')+
 path('M16 36Q16 21 22 23T28 34L23 32Z','#f47637')+eye(22,30)+eye(41,25.5)+oval(19,39,4,2,blush)+
 edge('M31 39Q34 26 46 29Q55 30 59 42L40 46Q33 44 31 39Z','#fa5b34')+
 path('M33 39Q36 30 42 30Q45 37 43 44L39 44Z','#ffa528')+
 path('M34 38L39 32L40 40Z','#167390')+
 line('M31 39Q37 43 46 41L57 41')+line('M46 31L50 33','#ffd76b',2.2)
const dolphin=()=>jacket('#135575','#72cdeb')+
 edge('M10 32Q1 33 3 28Q4 23 13 22Q22 9 37 12Q54 14 53 31Q66 32 59 41Q52 48 44 48C35 61 8 55 8 42Z','#357dc6')+
 path('M11 37Q12 18 28 14Q52 11 52 33Q61 32 59 37L46 42Q17 54 11 37Z','#5abddd')+
 path('M11 43Q16 37 25 38Q33 42 44 40L57 40Q52 46 43 46Q28 60 11 43Z','#d9fcfa')+
 edge('M15 38Q9 35 6 40Q5 51 11 51Q19 50 22 44','#4f9cd9')+
 path('M7 41Q11 36 15 39Q8 43 8 48Z','#8ed9f3')+
 line('M29 39Q34 44 43 41L58 38',ink,2.2)+line('M28 40Q27 37 31 37')+
 oval(24,36,4,2,'#f8af90')+eye(28,28)+eye(46,27)+
 line('M21 22Q26 16 33 17','#c0f9fd',3)+path('M17 16Q7 12 13 9Q18 7 17 16ZM22 11Q20 2 26 5Q29 8 22 11Z','#8ee6ff')
const fox=()=>jacket('#982648','#ffa8ac')+
 edge('M10 30Q4 10 10 9Q16 9 24 16Q32 13 40 16Q48 9 54 9Q60 10 54 30L60 38L55 39L58 43L41 51Q32 60 23 51L6 43L9 39L4 38Z','#e35327')+
 pair(path('M10 13Q13 13 21 20L13 27Z','#632e39')+path('M12 16L18 21L14 24Z','#ffad84'))+
 path('M10 37Q19 17 32 17T54 37L32 45Z','#ff982c')+
 pair(path('M32 41Q18 31 10 33L7 37L13 39L9 42Q22 47 28 53L32 54Z',light)+oval(15,39,3.5,1.8,blush)+line('M18 27L23 26','#7c341f',2.4))+
 path('M32 17L36 21L32 30L28 21Z','#ffde7c')+
 eyes(21,33)+oval(32,44,9,7,light)+nose(41)+smile(46)
const turtle=()=>edge('M2 36Q5 19 21 21Q33 21 38 47L13 56Q6 51 1 36Z','#855027')+
 path('M3 35Q7 22 20 23L20 42L11 50Z','#d79c43')+line('M4 38L11 35L15 28L12 25M11 35L18 42','#60441f',2)+
 edge('M11 55Q22 40 37 41L52 55Q33 70 11 55Z','#ffc76e')+line('M19 56Q32 62 46 56','#bc6d2c')+
 edge('M12 34Q11 13 34 11Q56 9 58 29Q62 41 48 47Q33 57 19 46Q12 41 12 34Z','#409455')+
 path('M15 32Q14 13 34 13Q56 12 57 32L48 42L20 41Z','#95df57')+
 path('M15 36Q21 33 28 36Q36 39 46 35Q54 32 57 33Q56 45 36 49Q19 48 15 36Z','#fff0ac')+
 oval(34,19,4,3,'#4da862')+oval(41,21,2.5,2,'#4da862')+oval(28,21,2,1.5,'#4da862')+
 eye(25,30)+eye(48,29)+oval(34,34,1,1,ink)+oval(39,34,1,1,ink)+
 oval(21,36,4,2,blush)+oval(52,35,3.4,1.8,blush)+line('M28 39Q37 46 46 38')+
 line('M18 25Q20 21 23 20','#e2ff9b',2.4)
const cat=()=>jacket('#6d3e83','#dca7ee')+
 edge('M10 30L9 12Q9 8 13 10L25 17Q31 15 39 17L51 10Q55 8 55 12L54 30Q60 42 47 50Q33 59 17 50Q4 42 10 30Z','#877ca5')+
 pair(path('M12 13L22 21L13 27Z','#f99cad'))+
 path('M12 31Q32 3 52 31Q56 44 39 50H26Q8 44 12 31Z','#c7bddf')+
 path('M18 36Q32 31 46 36T40 51Q32 55 23 51Q11 45 18 36Z',light)+
 pair(path('M21 21L27 19L28 26ZM10 34L17 37L11 39Z','#645479')+line('M19 39L5 37M19 42L6 45',ink,1.75)+oval(18,39,3.7,1.9,blush))+
 path('M29 18H35L32 28Z','#645479')+eyes(22,32)+smile(42)+
 edge('M28 38Q32 37 36 38L32 42Z','#ef8592')
const hare=()=>jacket('#7f532a','#f6c45e')+
 edge('M18 24Q6 6 19 6Q26 5 29 21L35 21Q37-1 46 4Q55 7 46 24Q52 28 52 35Q61 48 41 54Q32 58 23 54Q3 48 12 35Q12 28 18 24Z','#dac5aa')+
 path('M20 24Q11 9 19 9Q23 8 26 22ZM38 22Q40 3 46 8Q50 11 43 24Z','#f89b8b')+
 path('M13 37Q13 23 31 22Q48 22 51 37Q60 49 32 54Q4 49 13 37Z',light)+
 pair(oval(17.5,42,4,2.5,'#ffafa5'))+eyes(22,35)+smile(44)+
 edge('M28 40Q32 38 36 40L32 44Z','#f3917a')+line('M25 27L28 25','#c99473',2)
const dog=()=>jacket('#8d3b37','#f67945')+
 edge('M12 37Q8 8 32 10Q55 8 52 37Q54 54 32 55Q10 54 12 37Z','#db944f')+
 path('M24 14Q32 10 40 14L37 36H27Z','#fff1ce')+
 pair(edge('M21 15Q14 8 9 16Q1 26 5 40Q7 45 12 41Q18 33 21 15Z','#83402d')+
 path('M18 15Q8 14 6 31Q12 17 18 19Z','#bf6745'))+
 path('M35 30Q36 12 46 21Q53 27 48 37Q36 43 35 30Z','#9d4e2f')+
 eyes(22,30)+edge('M25 45Q25 57 32 57Q39 57 39 45Z','#ff7d83')+line('M32 50V53','#bb4347',1.5)+
 pair(oval(25,41,10,7,cream))+smile(43)+nose(37)+line('M19 23L23 22','#85432d',2.5)+line('M40 22L44 23',cream,2.5)
const art=[otter,puffin,dolphin,fox,turtle,cat,hare,dog].map((draw,i)=>
 `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" style="border-radius:50%;display:block" viewBox="0 0 64 64" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round"><circle cx="32" cy="32" r="31" fill="#12354a"/><circle cx="32" cy="32" r="29" fill="${badges[i][2]}" fill-opacity=".45"/>${draw()}<circle cx="32" cy="32" r="31" fill="none" stroke="${badges[i][2]}" stroke-width="2"/></svg>`)
export function portrait(index){return art[index]||art[0]}
