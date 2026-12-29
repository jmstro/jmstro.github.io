export default {
 key:'r08',title:'The Wreck Beach',short:'Wreck Beach',mood:'island',
 target:'Singing Conch',item:'r08-relic',relicIcon:'Shell',relicName:'the singing conch',cheer:'Hear it sing!',
 exit:'Dune path',exitVerb:'Follow the path',exitIcon:'Footprints',goal:'Wake the conch',
 opening:'Windmill Island at last! An old wreck sleeps in the warm sand, and beside it waits the Singing Conch. The storm took its voice. Find the three missing parts so it can call the way to the next light.',
 end:'The conch sings out, and far up the dunes something answers: sunlight ringing on glass. Follow the path to the old glasshouse.',
 puzzles:[
  {file:'treasure',title:'The Pirate’s Map',icon:'Map',name:'Pirate’s map',prize:'a golden mouthpiece',prizeIcon:'Gem',clue:{name:'Carved board',icon:'Signpost'}},
  {file:'shellsong',title:'The Backward Song',icon:'Music',name:'Singing shells',prize:'a ring of notes',prizeIcon:'Music2'},
  {file:'sieve',title:'A Picture in the Sand',icon:'Grid3X3',name:'Raked sand',prize:'a sea pearl',prizeIcon:'Sparkles'}
 ],
 air:{fx:[['glow',412,164,86,'#ffcf7a',.24,.7],['beam',412,164,330,46,2.55,'#ffdc96',.12,.05],['beam',412,164,300,40,.62,'#ffdc96',.11,-.05],['beam',412,164,260,34,1.75,'#ffdc96',.09,.07],
  ['ripple',300,224,196,70,24,.8,'#fff0c4'],['ripple',350,354,128,34,12,.7,'#d8fff6'],['ripple',202,420,124,36,12,.75,'#d8fff6'],['ripple',596,427,68,22,7,.65,'#d8fff6'],
  ['glitter',432,250,7,'#fff2c4',1.1],['glitter',588,306,5,'#eafff9',.8],['glitter',118,300,4,'#ffe6a0',.6],['motes',30,130,800,300,46,'#ffe6a6',9]]}
}
