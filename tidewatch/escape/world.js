import extra from './rooms/index.js'
import {ROOMS} from './state.js'
export const badges=[
 ['Otter','Waves','#72eed7'],['Puffin','Bird','#ffba73'],['Dolphin','Fish','#80caff'],['Fox','PawPrint','#ffa2bb'],
 ['Turtle','Turtle','#ade881'],['Cat','Cat','#d6acff'],['Hare','Rabbit','#e6da8b'],['Dog','Dog','#f99f7d']
]
export const mysteries=[
 ['books','The Keeper’s Library','LibraryBig','Leather books','a brass tooth',,,'Cog'],
 ['chart','The Smuggler’s Chart','Map','Sea chart','a compass needle',,,'Navigation'],
 ['chest','The Brass Strongbox','KeyRound','Strongbox','a compass face','Telescope','Telescope','Compass'],
 ['gauges','Pressure Valves','Gauge','Pressure valves','a power cell','Aquarium','Fish','Bolt'],
 ['organ','The Singing Pipes','Music','Pipe organ','a tuning fork',,,'Music2'],
 ['pipes','The Waterworks','Droplets','Copper pipes','a wind-up key',,,'Key'],
 ['stars','The Star Atlas','Sparkles','Star chart','a northern star',,,'Star'],
 ['orrery','The Clockwork Sky','Orbit','Planet model','an orbital ring',,,'Orbit'],
 ['glass','Prism Control','Gem','Control panel','a sun prism','Rose window','Sun','Gem']
]
export const rooms=[
 {key:'study',relicIcon:'Compass',relicName:'the compass',cheer:'True north!',exitVerb:'Open the wheel door',title:'The Keeper’s Study',short:'The Study',target:'Compass',item:'compass',exit:'Wheel door',goal:'Mend the compass',opening:'A ship has lost its way in the storm. Find three parts to repair the keeper’s compass and open the wheel door.',end:'The compass needle points upstairs. Water is roaring behind the door.',spots:[
 ['p0',10.3,30],['p1',28.3,39],['p2',12.2,71.4],['c2',64,33.3],['r',46.8,67],['d',92,39.7]]},
 {key:'works',relicIcon:'Fish',relicName:'Pip',cheer:'Pip is awake!',exitVerb:'Ride the lift',title:'The Waterworks',short:'Waterworks',target:'Pip',item:'fish',exit:'Anchor door',goal:'Wake up Pip',opening:'Meet Pip, the keeper’s clockwork fish. Restore pressure, music and water flow to wake him and power the lift.',end:'Pip is awake! The waterwheel is turning and the lift can carry you to the lantern room.',spots:[
 ['p3',10.1,29],['p4',15.3,70],['p5',93,55],['c3',76.7,42],['r',53,62],['d',53.5,38]]},
 {key:'crown',relicIcon:'Lamp',relicName:'the Fresnel lens',cheer:'A light in the storm!',exitVerb:'Light the beacon',exitIcon:'Sun',title:'The Lantern Room',short:'Lantern Room',target:'Fresnel lens',item:'beacon',exit:'Beacon switch',goal:'Restore the beacon',opening:'The ship is just beyond the reef. Follow the stars, set the planets in motion and bring color back to the lantern.',end:'Light spills across the waves. A bell rings from the ship below.',spots:[
 ['p6',11.5,28],['p7',10.2,62],['p8',86.5,66],['c8',91.5,29],['r',50.5,37],['d',50.9,80.5]]}
]
export const calls=['Look here!','I found a clue!','Need a hand?','Try the door!','I need help!','I’ve got this!','Nice work!','Ready!']
const roman=n=>[['X',10],['IX',9],['V',5],['IV',4],['I',1]].reduce((a,[r,v])=>{while(n>=v){a+=r;n-=v}return a},'')
for(const r of extra){
 const i=rooms.length*3,name=k=>k.replace(/^([pc])(\d)$/,(_,t,n)=>t+(i+ +n))
 r.puzzles.forEach(p=>mysteries.push(['p/'+p.file,p.title,p.icon,p.name,p.prize,p.clue?.name,p.clue?.icon,p.prizeIcon]))
 rooms.push({...r,spots:r.spots.map(([k,x,y])=>[name(k),x,y])})
}
export const chapters=Array.from({length:ROOMS},(_,i)=>roman(i+1))
// The voyage. Each act opens with a page of story.
export const acts=[
 {at:0,name:'The Lost Lighthouse',icon:'Lamp'},
 {at:3,name:'Aboard the Marigold',icon:'Anchor',img:'dawn',lead:'Ship saved!',text:'Captain Wren of the Marigold rows ashore to thank you. She brings bad news. The great storm put out every light along the coast. A secret cave under the tower leads out to her ship. Go through it, then sail with her and light them all again.'},
 {at:7,name:'Windmill Island',icon:'Wind',img:'r08',lead:'Land ahead!',text:'The Marigold drops anchor at Windmill Island. Its people have gone quiet since the storm, and the harbor light is dark. Someone here still keeps the clockwork running.'},
 {at:11,name:'The Deep',icon:'Waves',img:'r12',lead:'Dive, dive, dive!',text:'The next light does not stand on land. It shines from a sunken city. The island’s toymaker lends you her submarine, and Pip leads the way down.'},
 {at:15,name:'The Frozen North',icon:'Snowflake',img:'r16',lead:'Ice on the bow!',text:'The Marigold sails north until the sea turns white. Four frozen halls stand between you and the northern light.'},
 {at:19,name:'Above the Clouds',icon:'Cloud',img:'r20',lead:'Up we go!',text:'One light is left, the first one ever lit. It floats above the storm that started all of this. An airship waits on the ice.'}
]
export const actOf=i=>acts.findLast?.(a=>a.at<=i)??acts.filter(a=>a.at<=i).pop()
export function label(s,k){
 if(s.chapter<0||s.chapter>=ROOMS)return ''
 const r=rooms[s.chapter],m=mysteries[+k?.slice(1)]
 return k==='r'?r.target:k==='d'?r.exit:k?.[0]==='p'?m?.[3]:k?.[0]==='c'?m?.[5]:''
}
