export default {
 key:'r20',title:'The Airship',short:'The Airship',mood:'sky',
 target:'Golden Propeller',item:'r20-relic',relicIcon:'Fan',relicName:'the golden propeller',cheer:'Up, up and away!',
 exit:'Rope ladder',exitVerb:'Climb the ladder',exitIcon:'ArrowUpFromLine',goal:'Mend the propeller',
 opening:'What a ship! She flies above the snow and the clouds, but only just. Her golden propeller fell apart in the storm wind. Find its three parts and we can rise to the lights in the sky.',
 end:'The golden propeller sings and the airship climbs. Above us a tower glows inside a thundercloud. The rope ladder leads straight up to it.',
 puzzles:[
  {file:'gasbags',title:'Six Gas Bags',icon:'Scale',name:'Gas bags',prize:'a golden blade',prizeIcon:'Fan'},
  {file:'winds',title:'Riding the Winds',icon:'Wind',name:'Steering wheel',prize:'a feather wing',prizeIcon:'Feather'},
  {file:'telegraph',title:'The Blinking Tower',icon:'Lightbulb',name:'Signal lamp',prize:'a shining hub',prizeIcon:'CircleDot',clue:{name:'Code card',icon:'BookOpen'}}
 ],
 air:{fx:[['motes',40,70,780,250,34,'#fff3d0',16],['flash',661,277,64,7,'#ffd98a'],['steam',782,322,26,40,5],['glitter',430,262,46,'#ffe9a8',.6],['glow',556,62,60,'#ffcf7a',.3,.7],['glitter',330,277,40,'#ffe9a8',.4]]}
}
