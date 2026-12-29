export default {
 key:'r17',title:'The Aurora Observatory',short:'Aurora Observatory',mood:'ice',
 target:'Astrolabe',item:'r17-relic',relicIcon:'Orbit',relicName:'the astrolabe',cheer:'The stars line up!',
 exit:'Spiral stair',exitVerb:'Take the spiral stair',exitIcon:'DoorStairwell',goal:'Mend the astrolabe',
 opening:'High above the ice stands an old tower with its dome open to the northern lights. Its astrolabe shows the way by the stars, but three parts are missing. Read the sky and find them.',
 end:'The astrolabe hums and its star ring points north, to a warm yellow window far down in the snow. The spiral stair winds down to it.',
 puzzles:[
  {file:'auroras',title:'The Aurora Machine',icon:'Waves',name:'Aurora machine',prize:'a star ring',prizeIcon:'Orbit'},
  {file:'mirrors',title:'The Starlight Table',icon:'Telescope',name:'Great telescope',prize:'a silver pointer',prizeIcon:'MoveUpRight'},
  {file:'moons',title:'The Moon Calendar',icon:'Moon',name:'Moon calendar',prize:'a star map',prizeIcon:'Stars',clue:{name:'Almanac page',icon:'BookOpenText'}}
 ],
 air:{fx:[['stars',300,10,260,110,16],['snow',255,0,360,330,46,2.2,'#eaf6ff',-9],['snow',60,120,740,340,16,1.7,'#f4faff',-5],['glow',430,150,190,'#4dffb0',.13,.5],['glow',520,70,170,'#9a6bff',.12,.4],['glow',198,262,64,'#4dffc0',.2,1.1],['glitter',498,302,22,'#ffe7a6',1],['embers',318,300,26,30,8,'#ffb24d'],['motes',120,200,620,240,18,'#ffe2a0',8],['comet',560,20,13,90,2.6]]}
}
