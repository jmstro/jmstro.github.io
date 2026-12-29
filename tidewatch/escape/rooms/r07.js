export default {
 key:'r07',title:'The Engine Room',short:'Engine Room',mood:'works',
 target:'Engine Heart',item:'r07-relic',relicIcon:'HeartPulse',relicName:'the Engine Heart',cheer:'Full steam!',
 exit:'Boiler door',exitVerb:'Full steam ahead',goal:'Mend the Engine Heart',
 opening:'The Marigold has stopped in the middle of the sea. Her Engine Heart has gone quiet, and three of its parts are missing. Get the engine room running to win them back.',
 end:'The Engine Heart beats, and the pistons roll. Through the smoke a windmill turns on a green hill. Windmill Island is dead ahead!',
 puzzles:[
  {file:'gears',title:'The Gear Case',icon:'Cog',name:'Gear case',prize:'a golden gear',prizeIcon:'Cog'},
  {file:'fuses',title:'The Fuse Board',icon:'Cable',name:'Fuse board',prize:'a spark coil',prizeIcon:'Zap'},
  {file:'stoker',title:'The Hungry Furnace',icon:'Flame',name:'Furnace',prize:'a ruby valve',prizeIcon:'Gem',clue:{name:'Brass plate',icon:'BookOpen'}}
 ],
 air:{fx:[['glow',293,298,70,'#ff8a2e',.5,2],['embers',262,238,64,70,16,'#ffb04a'],['glow',430,265,46,'#ff5a4a',.35,1.6],['steam',385,80,46,58,6],['steam',468,80,46,58,6],['steam',92,120,60,60,5],['motes',60,90,740,330,24,'#ffc888',10],['glow',241,400,60,'#ff7a22',.28,1.2],['glow',619,400,60,'#ff7a22',.28,1.4],['flash',150,225,26,6,'#b8f4ff'],['glitter',430,228,24,'#ffe6a0',3]]}
}
