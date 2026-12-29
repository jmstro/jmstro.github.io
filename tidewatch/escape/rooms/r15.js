export default {
 key:'r15',title:'The Abyss Lab',short:'The Abyss Lab',mood:'deep',
 target:'Lantern Jelly',item:'r15-relic',relicIcon:'FlaskRound',relicName:'the Lantern Jelly',cheer:'It glows again!',
 exit:'Pressure lift',exitVerb:'Ride the lift up',exitIcon:'ArrowUpFromLine',goal:'Wake the Lantern Jelly',
 opening:'Behind the vault lies a glass dome at the edge of the deepest trench in the sea. A scientist once kept the Lantern Jelly here, a light so bright that whales came to look. Its jar has gone dark. Find the three things it needs.',
 end:'The Lantern Jelly lights the whole dome, and the whale sings hello. High above, the Marigold is waiting, and Captain Wren has set her course for the frozen north. The lift goes all the way up.',
 puzzles:[
  {file:'jellies',title:'The Glowing Jellies',icon:'Droplets',name:'Jelly tanks',prize:'a drop of living light',prizeIcon:'Droplet'},
  {file:'circuit',title:'The Angler’s Lure',icon:'CircuitBoard',name:'Angler fish',prize:'a tiny star lamp',prizeIcon:'Sparkles'},
  {file:'vials',title:'The Layered Vials',icon:'TestTubes',name:'Glowing vials',prize:'a vial of sea stars',prizeIcon:'TestTube'}
 ],
 air:{fx:[['motes',60,40,740,230,54,'#bff6ff',8],['motes',120,60,620,180,24,'#e3c8ff',10],['bubbles',120,150,140,140,16,'#e8ffff'],['glow',190,215,70,'#8f8bff',.26,.7],['glow',430,262,60,'#e59bff',.34,.9],['glitter',430,250,8,'#ffe9ff',.6]]}
}
