export default {
 key:'r19',title:'The Crystal Mine',short:'Crystal Mine',mood:'ice',
 target:'Geode Crown',item:'r19-relic',relicIcon:'Crown',relicName:'the geode crown',cheer:'Shine on!',
 exit:'Old elevator',exitVerb:'Ride to the surface',exitIcon:'ArrowUpFromLine',goal:'Mend the geode crown',
 opening:'Deep under the snow, crystals grow as tall as trees. The miners made a crown from the brightest stones, but its lights went out with the storm. Win back three crystals and wake it up.',
 end:'The crown glitters and every crystal in the mine answers. The old elevator hums awake. Up on the ice, something with a striped balloon is waiting.',
 puzzles:[
  {file:'minecart',title:'The Switchyard',icon:'TrainTrack',name:'Mine cart',prize:'an amber crystal',prizeIcon:'Gem'},
  {file:'facets',title:'The Crystal Honeycomb',icon:'Hexagon',name:'Crystal lock',prize:'a violet geode',prizeIcon:'Hexagon'},
  {file:'drill',title:'The Deep Drill',icon:'Drill',name:'Drilling machine',prize:'a heart crystal',prizeIcon:'Heart'}
 ],
 air:{fx:[['motes',60,60,740,340,38,'#ffd9a0',9],['ripple',262,294,84,22,9,3,'#a8fff6'],['motes',270,200,130,90,10,'#7ff6ff',6],['steam',168,150,14,46,5],['glow',409,232,52,'#c98aff',.3,1.3],['glow',300,304,60,'#4df0ea',.22,.9],
  ['glitter',206,176,9,'#e6c8ff',1.1],['glitter',338,176,10,'#d9d0ff',.8],['glitter',232,226,8,'#ffc4e2',1.4],['glitter',484,146,9,'#c8f3ff',.9],['glitter',648,66,8,'#cfffdc',1.2],['glitter',700,168,9,'#ffc4e2',.7],['glitter',618,322,9,'#fff3c8',1.5],['glitter',409,196,9,'#fff0ff',1.7],['glitter',690,262,9,'#fff6d8',1],['glitter',374,354,7,'#e6c8ff',1.3],['glitter',84,66,8,'#ffe2a8',.8],['glitter',786,356,8,'#dccbff',1.1]]}
}
