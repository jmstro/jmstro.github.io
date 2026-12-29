export default {
 key:'r21',title:'The Storm Forge',short:'Storm Forge',mood:'works',
 target:'Lightning Bottle',item:'r21-relic',relicIcon:'Zap',relicName:'the lightning bottle',cheer:'Caught it!',
 exit:'Cloud bridge',exitVerb:'Cross the clouds',exitIcon:'Cloud',goal:'Bottle the lightning',
 opening:'This tower stands in the middle of a thundercloud. Smiths once caught lightning here to light the lamps along the coast. Their bottle is in pieces now. Find all three and we can catch a bolt of our own.',
 end:'The lightning curls up in its bottle, bright and warm. Outside the thunder stops, and the clouds turn pink. The cloud bridge leads to a garden in the sky.',
 puzzles:[
  {file:'rods',title:'Six Lightning Rods',icon:'CloudLightning',name:'Roof board',prize:'a tame spark',prizeIcon:'Zap'},
  {file:'hammer',title:'The Forge Line',icon:'Hammer',name:'Forge line',prize:'a golden cage',prizeIcon:'Shield'},
  {file:'coils',title:'The Copper Net',icon:'Waypoints',name:'Copper coils',prize:'a glass bottle',prizeIcon:'FlaskConical'}
 ],
 air:{fx:[['embers',262,225,110,110,18,'#ffb04a'],['embers',150,150,560,300,24,'#ffb04a'],['glow',309,328,72,'#ff9a3a',.32,1.2],['glow',389,330,40,'#ffb04a',.3,1.7],['glow',434,157,58,'#a9d8ff',.45,1.6],['glow',620,168,36,'#a9d8ff',.4,2.3],['glow',676,193,30,'#a9d8ff',.4,1.9],['glow',553,216,28,'#a9d8ff',.4,2.7],['glow',167,228,62,'#a9d8ff',.28,1.3],['flash',430,60,120,5,'#a9d4ff'],['flash',150,190,80,8,'#c9c2ff'],['flash',700,160,80,11,'#c9c2ff'],['rain',474,192,72,150,12,'#b9c4ff'],['motes',60,60,740,260,16,'#a9d4ff',10]]}
}
