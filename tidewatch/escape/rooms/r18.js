export default {
 key:'r18',title:'The Ice Keeper’s Lodge',short:'Ice Keeper’s Lodge',mood:'ice',
 target:'Carved Bear',item:'r18-relic',relicIcon:'PawPrint',relicName:'the carved bear',cheer:'Warm paws, bright lamp!',
 exit:'Storm door',exitVerb:'Open the storm door',goal:'Mend the carved bear',
 opening:'The fire is burning and six sled dogs rest on the rug, but the ice keeper is out in the storm. The carved bear on the stump guards this house, and three of its parts are gone. Look around and put it right.',
 end:'The bear lifts its little lantern and the dogs jump up. They know the way to a mine where the ice itself shines. Out through the storm door!',
 puzzles:[
  {file:'snowflake',title:'Paper Snowflakes',icon:'Scissors',name:'Paper snowflakes',prize:'a snowflake badge',prizeIcon:'Snowflake'},
  {file:'sleddogs',title:'The Sled Team',icon:'Dog',name:'Sled dogs',prize:'a red scarf',prizeIcon:'Ribbon'},
  {file:'quilt',title:'The Unfinished Quilt',icon:'Grid3X3',name:'Patchwork quilt',prize:'a tiny lantern',prizeIcon:'Lamp'}
 ],
 air:{fx:[['embers',300,235,60,120,26,'#ffa24a'],['glow',330,300,120,'#ff8a3a',.24,1.6],['snow',500,130,110,110,26,1.8,'#eef8ff',-6],['glow',552,170,60,'#5dffc0',.16,.5],['motes',80,120,700,320,30,'#ffd792',9],['glitter',492,305,20,'#ffe7a6',1],['steam',372,300,14,40,6]]}
}
