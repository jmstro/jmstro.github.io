export default {
 key:'r04',title:'The Smugglers’ Cave',short:'Smugglers’ Cave',mood:'cave',
 target:'Moonstone Lantern',item:'r04-relic',relicIcon:'MoonStar',relicName:'the Moonstone Lantern',cheer:'The moonstone wakes!',
 exit:'Rowboat',exitVerb:'Row out to the ship',exitIcon:'Sailboat',goal:'Light the Moonstone Lantern',
 opening:'Deep under the tower lies a secret sea cave. Long ago, smugglers hid the Moonstone Lantern here, a lamp that can guide a boat through any fog. Find its three missing parts, and the rowboat is yours.',
 end:'The Moonstone Lantern glows, and far out in the bay a ship’s lamp blinks back. It is the Marigold! Captain Wren is waiting for you.',
 puzzles:[
  {file:'lanterns',title:'The Lantern Rack',icon:'LampCeiling',name:'Lantern rack',prize:'a ring of stars',prizeIcon:'Orbit'},
  {file:'barrels',title:'The Barrel Crane',icon:'Barrel',name:'Barrel crane',prize:'a silver handle',prizeIcon:'Magnet'},
  {file:'smugglers',title:'The Smugglers’ Message',icon:'KeyRound',name:'Marked chests',prize:'a moonstone',prizeIcon:'Moon',clue:{name:'Cave wall',icon:'PencilLine'}}
 ],
 air:{fx:[['ripple',355,322,120,60,26,.95,'#9ffff0'],['ripple',590,350,95,36,14,.8,'#9ffff0'],['ripple',485,240,62,60,18,.8,'#dbeeff'],['motes',60,60,740,320,26,'#7ff0e4',10],['motes',230,90,180,130,10,'#ffd98a',8],['glow',430,262,58,'#cfe6ff',.34,1.6],['glitter',430,262,16,'#eaf6ff',1.1],['glitter',286,232,9,'#9be4ff',1.4],['glitter',146,240,8,'#d9b0ff',.9],['glitter',575,90,8,'#8ff5ff',1.2],['glow',245,452,70,'#37e6d2',.2,1.1],['bubbles',200,440,90,34,6,'#c9fff6'],['glow',522,112,46,'#dfeaff',.26,.7]]}
}
