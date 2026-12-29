export default {
 key:'r11',title:'The Windmill',short:'The Windmill',mood:'island',
 target:'Golden Weathercock',item:'r11-relic',relicIcon:'Wind',relicName:'the Golden Weathercock',cheer:'The wind is with us!',
 exit:'Trapdoor',exitVerb:'Climb down to the harbor',exitIcon:'ArrowDownToLine',goal:'Mend the weathercock',
 opening:'The owl lands high in the old windmill. The Golden Weathercock always knew when a storm was coming, until the wind blew it apart. Find its three missing pieces among the sacks and wheels.',
 end:'The weathercock swings round and points to the sea. Under the trapdoor a ladder leads down to the harbor, where a brass submarine is waiting.',
 puzzles:[
  {file:'sacks',title:'The Sack Triangle',icon:'Triangle',name:'Grain sacks',prize:'a golden tail feather',prizeIcon:'Feather'},
  {file:'vanes',title:'The Path of the Wind',icon:'Wind',name:'Weathervanes',prize:'a golden arrow',prizeIcon:'MoveUpRight'},
  {file:'millstone',title:'The Great Millstone',icon:'Disc3',name:'Millstone',prize:'a ruby comb',prizeIcon:'Gem',clue:{name:'Carved lintel',icon:'Wheat'}}
 ],
 air:{fx:[['motes',320,90,250,330,46,'#ffd9a0',12],
  ['motes',40,140,780,300,26,'#fff0d0',6],
  ['glow',465,137,34,'#ffd98a',.35,.6],
  ['ripple',446,186,56,20,9,.8,'#ffe0a0'],
  ['beam',452,170,290,70,1.66,'#ffc27a',.1,.02],
  ['embers',688,288,34,30,9,'#ffb04a'],
  ['glow',704,312,30,'#ff9a45',.3,2.3],
  ['glow',607,432,44,'#4ff2e4',.3,.8],
  ['motes',574,392,70,48,9,'#8ffff0',-10]]}
}
