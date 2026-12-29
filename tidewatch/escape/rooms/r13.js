export default {
 key:'r13',title:'The Sunken Temple',short:'Sunken Temple',mood:'deep',
 target:'Pearl Seahorse',item:'r13-relic',relicIcon:'Shell',relicName:'the seahorse',cheer:'It swims again!',
 exit:'Bronze gates',exitVerb:'Open the gates',exitIcon:'Landmark',goal:'Wake the seahorse',
 opening:'Sunbeams fall through the water onto a temple no one has visited for a hundred years. The Pearl Seahorse on the altar once lit the way for lost ships. Three of its parts are hidden here, and the stone mermaids are watching.',
 end:'The seahorse curls its tail and shines. With a deep groan the bronze gates swing open. Something golden glitters behind them: the Pearl Vault.',
 puzzles:[
  {file:'mosaic',title:'The Broken Mosaic',icon:'LayoutGrid',name:'Mosaic',prize:'a crown of pearls',prizeIcon:'Crown'},
  {file:'statues',title:'The Four Mermaids',icon:'RotateCw',name:'Mermaids',prize:'a coral fin',prizeIcon:'Feather'},
  {file:'glyphs',title:'The Floor of Signs',icon:'Footprints',name:'Sign floor',prize:'a ring of pearls',prizeIcon:'CircleDot',clue:{name:'Broken tablet',icon:'ScrollText'}}
 ],
 air:{fx:[['motes',90,60,680,330,48,'#eafff4',9],['motes',300,90,260,230,18,'#ffe9b4',7],['bubbles',50,170,70,230,14,'#e6fffb'],['bubbles',742,160,70,240,14,'#e6fffb'],['bubbles',560,120,60,170,8,'#dffcff'],['glow',430,235,64,'#ffe6b8',.3,.8],['glow',430,150,46,'#ffcf7a',.22,.6],['glitter',430,215,7,'#ffffff',.6]]}
}
