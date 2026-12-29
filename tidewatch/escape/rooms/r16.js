export default {
 key:'r16',title:'The Ice Cavern',short:'Ice Cavern',mood:'ice',
 target:'Snow Globe',item:'r16-relic',relicIcon:'Snowflake',relicName:'the snow globe',cheer:'Let it snow!',
 exit:'Ice steps',exitVerb:'Climb to the sky',exitIcon:'Mountain',goal:'Mend the snow globe',
 opening:'The Marigold slipped into a blue ice cavern to hide from the wind. A snow globe stands in the middle, dark and still. Captain Wren says its tiny lighthouse can light the whole north. Find the three missing parts.',
 end:'Snow whirls and the tiny lighthouse shines. The ice steps glow with morning light. At the top, a great telescope is waiting under the northern lights.',
 puzzles:[
  {file:'icefloor',title:'The Puffin Slide',icon:'Fish',name:'Puffin pond',prize:'a tiny lighthouse',prizeIcon:'TowerControl'},
  {file:'icicles',title:'The Icicle Chimes',icon:'Bell',name:'Icicle chimes',prize:'a silver snowflake',prizeIcon:'Snowflake'},
  {file:'mirrorice',title:'The Frozen Mirror',icon:'LayoutGrid',name:'Frozen mirror',prize:'a golden star',prizeIcon:'Star'}
 ],
 air:{fx:[['snow',330,60,240,330,34,2.2,'#f4fbff',6],['beam',600,120,430,130,2.45,'#ffdc94',.2,.05],['motes',330,110,300,240,22,'#ffe7b0',10],['glow',583,150,60,'#ffd27a',.35,1.4],['embers',770,250,70,90,14,'#ffa040'],['glow',808,345,70,'#ff9a3c',.35,2.2],['glitter',428,236,8,'#dff8ff',1.2],['glitter',700,250,8,'#c9f6ff',.9],['glitter',180,240,8,'#e8fbff',.8],['glitter',262,385,8,'#8ffcff',1.4]]}
}
