export default {
 key:'r14',title:'The Pearl Vault',short:'Pearl Vault',mood:'deep',
 target:'Great Pearl',item:'r14-relic',relicIcon:'Gem',relicName:'the Great Pearl',cheer:'It glows!',
 exit:'Vault wheel',exitVerb:'Spin the wheel',exitIcon:'ShipWheel',goal:'Light the Great Pearl',
 opening:'The mermaids kept their finest treasure in this round vault. The Great Pearl used to glow like a small moon in its golden shell, and the whole sea could see it. Find its three missing parts among the coins, the clams and the necklaces.',
 end:'The Great Pearl fills the vault with moonlight, and a little octopus claps with all eight arms. Give the big wheel a spin. Behind it, the sea floor drops away beside a dome of glass.',
 puzzles:[
  {file:'necklace',title:'The Unfinished Necklaces',icon:'Link',name:'Necklaces',prize:'a string of pearls',prizeIcon:'CircleDot'},
  {file:'clams',title:'The Jumping Pearls',icon:'Shell',name:'Giant clams',prize:'a golden hinge',prizeIcon:'Key'},
  {file:'vaultdial',title:'The Great Dial',icon:'CircleGauge',name:'Great dial',prize:'a ring of stars',prizeIcon:'Sparkles',clue:{name:'Engraved coins',icon:'Coins'}}
 ],
 air:{fx:[['motes',300,60,260,240,40,'#efe2ff',8],['motes',40,120,780,310,30,'#ffdf9a',7],['bubbles',70,150,90,230,12,'#e9dcff'],['bubbles',700,150,90,230,12,'#e9dcff'],['glow',430,235,72,'#e9d2ff',.36,.7],['glitter',430,225,8,'#ffffff',.6]]}
}
