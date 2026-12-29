export default {
 key:'r10',title:'The Toymaker’s Workshop',short:'Toy Workshop',mood:'study',
 target:'Clockwork Owl',item:'r10-relic',relicIcon:'Bird',relicName:'the Clockwork Owl',cheer:'Whoo knew? You did!',
 exit:'Puppet theater',exitVerb:'Step through the curtain',exitIcon:'Theater',goal:'Wake the owl',
 opening:'The garden path ends at a toymaker’s door. A great Clockwork Owl sits on the bench, fast asleep. It knows the way to the windmill, but three of its parts are hidden among the toys.',
 end:'The owl opens its golden eyes and flies straight through the puppet theater. Behind the curtain, a path climbs to the windmill.',
 puzzles:[
  {file:'automaton',title:'The Sleeping Robot',icon:'Bot',name:'Tin robot',prize:'a winding key',prizeIcon:'KeyRound'},
  {file:'marbles',title:'The Marble Run',icon:'CircleDot',name:'Marble run',prize:'a pair of glass eyes',prizeIcon:'Eye'},
  {file:'dolls',title:'The Doll Parade',icon:'ArrowDownWideNarrow',name:'Nesting dolls',prize:'a silver feather',prizeIcon:'Feather'}
 ],
 air:{fx:[['motes',250,130,360,250,40,'#ffe2a0',10],
  ['motes',40,140,780,300,22,'#ffd27a',7],
  ['glow',553,262,50,'#ffe0a0',.2,1.1],
  ['stars',534,212,44,62,7],
  ['glitter',557,236,5,'#fff2b8',.9],
  ['glitter',322,196,5,'#ffe08a',.7],
  ['glitter',168,246,5,'#ffe08a',.55],
  ['glitter',716,268,5,'#ffe9b0',.8],
  ['steam',104,34,22,30,5]]}
}
