export const badges=[
 ['Otter','Waves','#72eed7'],['Puffin','Bird','#ffba73'],['Dolphin','Fish','#80caff'],['Fox','PawPrint','#ffa2bb'],
 ['Turtle','Turtle','#ade881'],['Cat','Cat','#d6acff'],['Hare','Rabbit','#e6da8b'],['Dog','Dog','#f99f7d']
]
export const mysteries=[
 ['books','The Keeper’s Library','LibraryBig','Leather books','a brass tooth'],
 ['chart','The Smuggler’s Chart','Map','Sea chart','a compass needle'],
 ['chest','The Brass Strongbox','KeyRound','Strongbox','a compass face','Telescope','Telescope'],
 ['gauges','Pressure Valves','Gauge','Pressure valves','a power cell','Aquarium','Fish'],
 ['organ','The Singing Pipes','Music','Pipe organ','a tuning fork'],
 ['pipes','The Waterworks','Droplets','Copper pipes','a wind-up key'],
 ['stars','The Star Atlas','Sparkles','Star chart','a northern star'],
 ['orrery','The Clockwork Sky','Orbit','Planet model','an orbital ring'],
 ['glass','Prism Control','Gem','Control panel','a sun prism','Rose window','Sun']
]
export const rooms=[
 {key:'study',title:'The Keeper’s Study',short:'The Study',target:'Compass',item:'compass',exit:'Wheel door',goal:'Mend the compass',opening:'A ship has lost its way in the storm. Find three parts to repair the keeper’s compass and open the wheel door.',end:'The compass needle points upstairs. Water is roaring behind the door.',spots:[
 ['p0',10.3,30],['p1',28.3,39],['p2',12.2,71.4],['c2',64,33.3],['r',46.8,67],['d',92,39.7]]},
 {key:'works',title:'The Waterworks',short:'Waterworks',target:'Pip',item:'fish',exit:'Anchor door',goal:'Wake up Pip',opening:'Meet Pip, the keeper’s clockwork fish. Restore pressure, music and water flow to wake him and power the lift.',end:'Pip is awake! The waterwheel is turning and the lift can carry you to the lantern room.',spots:[
 ['p3',10.1,29],['p4',15.3,70],['p5',93,55],['c3',76.7,42],['r',53,62],['d',53.5,38]]},
 {key:'crown',title:'The Lantern Room',short:'Lantern Room',target:'Fresnel lens',item:'beacon',exit:'Beacon switch',goal:'Restore the beacon',opening:'The ship is just beyond the reef. Follow the stars, set the planets in motion and bring color back to the lantern.',end:'Light spills across the waves. A bell rings from the ship below.',spots:[
 ['p6',11.5,28],['p7',10.2,62],['p8',86.5,66],['c8',91.5,29],['r',50.5,37],['d',50.9,80.5]]}
]
export const calls=['Look here!','I found a clue!','Need a hand?','Try the door!','I need help!','I’ve got this!','Nice work!','Ready!']
export const chapters=['I','II','III']
export function label(s,k){
 if(s.chapter<0||s.chapter>2)return ''
 const r=rooms[s.chapter],m=mysteries[+k?.slice(1)]
 return k==='r'?r.target:k==='d'?r.exit:k?.[0]==='p'?m?.[3]:k?.[0]==='c'?m?.[5]:''
}
