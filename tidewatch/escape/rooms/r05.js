export default {
 key:'r05',title:'The Captain’s Cabin',short:'Captain’s Cabin',mood:'ship',
 target:'Sextant',item:'r05-relic',relicIcon:'Navigation',relicName:'the sextant',cheer:'Course set!',
 exit:'Star door',exitVerb:'Go below deck',goal:'Mend the sextant',
 opening:'Welcome aboard the Marigold! Captain Wren steers by the stars, but the storm broke her sextant. Search her cabin for the three missing parts.',
 end:'The sextant points true, and the ship turns toward the next light. But something is rattling below deck. The star door leads down.',
 puzzles:[
  {file:'bottle',title:'The Ship in the Bottle',icon:'Ship',name:'Ship in a bottle',prize:'a tiny telescope',prizeIcon:'Telescope'},
  {file:'flags',title:'The Signal Line',icon:'Flag',name:'Signal flags',prize:'a mirror',prizeIcon:'Sparkles',clue:{name:'Flag book',icon:'BookOpen'}},
  {file:'logbook',title:'The Captain’s Log',icon:'NotebookPen',name:'Captain’s log',prize:'a brass arm',prizeIcon:'Ruler'}
 ],
 air:{fx:[['motes',60,60,740,330,34,'#ffdc7b',12],['stars',250,135,360,50,16],['ripple',320,246,50,18,7,4,'#d8ecff'],['glitter',428,270,30,'#8ffff0',3],['glow',368,175,46,'#dfeaff',.3,3]]}
}
