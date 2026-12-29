export default {
 key:'r23',title:'The First Light',short:'The First Light',mood:'crown',
 target:'First Flame',item:'r23-relic',relicIcon:'Flame',relicName:'the First Flame',cheer:'The light is back!',
 exit:'Great lens',exitVerb:'Light every lamp',exitIcon:'Sunrise',goal:'Wake the First Flame',
 opening:'This is the lighthouse that lit all the others, high above the storm. Every treasure you mended has flown here to help. Wake the First Flame, and no coast will ever be dark again.',
 end:'The First Flame burns, and the great lens turns toward the sea. Far below, one by one, every lamp on the coast answers.',
 puzzles:[
  {file:'greatclock',title:'The Great Clock',icon:'Clock4',name:'Great clock',prize:'a ring of gold',prizeIcon:'Orbit',clue:{name:'Sundial',icon:'SunMedium'}},
  {file:'seals',title:'The Seven Seals',icon:'Shapes',name:'Seven seals',prize:'a crown of jewels',prizeIcon:'Gem'},
  {file:'heart',title:'The Heart of Light',icon:'Heart',name:'Heart of Light',prize:'a spark of dawn',prizeIcon:'Sparkles'}
 ],
 air:{fx:[['glow',430,182,150,'#ffd27a',.34,.7],['glow',430,182,70,'#fff6d6',.5,1.1],['beam',430,182,420,60,1.25,'#ffe2a0',.13,.06],['beam',430,182,420,60,1.89,'#ffe2a0',.13,-.06],['beam',430,182,430,44,.42,'#ffd98a',.12,.05],['beam',430,182,430,44,2.72,'#ffd98a',.12,-.05],['motes',90,60,680,380,46,'#ffe08a',10],['embers',430,250,46,90,16,'#ffb04a'],['glow',430,268,60,'#ff9a3c',.42,2.1],['glitter',430,248,9,'#fff0b0',1.5],['glitter',165,214,6,'#ffe9a8',.9],['glitter',695,214,6,'#9ff8ee',1.2],['glitter',638,316,6,'#ffb4c4',1.6],['stars',120,8,620,90,14],['ripple',190,392,480,74,18,.7,'#ffdf9c']]}
}
