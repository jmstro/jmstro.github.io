export default {
 key:'r09',title:'The Glasshouse',short:'Glasshouse',mood:'island',
 target:'Moonflower',item:'r09-relic',relicIcon:'Flower2',relicName:'the moonflower',cheer:'It’s in bloom!',
 exit:'Garden gate',exitVerb:'Open the gate',exitIcon:'DoorOpen',goal:'Mend the moonflower',
 opening:'Sunshine, glass and a thousand leaves! On the fountain stands the Moonflower. It once lit this island at night, but the storm shook it apart. Tend the garden and find its three missing parts.',
 end:'The Moonflower opens and silver light runs over every leaf. Beyond the garden gate, tiny hammers are tapping. Somebody left a workshop running!',
 puzzles:[
  {file:'vines',title:'One Long Vine',icon:'Sprout',name:'Climbing vine',prize:'a silver leaf',prizeIcon:'Leaf'},
  {file:'beds',title:'Five Flower Beds',icon:'Flower',name:'Flower beds',prize:'a glass petal',prizeIcon:'Gem'},
  {file:'cans',title:'Exactly Enough',icon:'Droplets',name:'Watering cans',prize:'a moon pearl',prizeIcon:'MoonStar'}
 ],
 air:{fx:[['beam',60,-20,620,86,.93,'#fff0b4',.13,.02],['beam',235,-30,600,70,.96,'#fff0b4',.11,-.02],['beam',430,-30,560,78,.95,'#fff0b4',.12,.025],['beam',640,-20,480,60,.98,'#fff0b4',.10,-.02],
  ['ripple',372,316,140,20,14,.75,'#eafffd'],['ripple',388,284,104,34,12,.6,'#f4fffe'],['glow',430,218,60,'#dfe8ff',.20,.9],['glitter',430,206,8,'#ffffff',1.2],['glitter',455,232,5,'#d9e6ff',.8],['motes',30,30,800,410,60,'#fff3c0',11]]}
}
