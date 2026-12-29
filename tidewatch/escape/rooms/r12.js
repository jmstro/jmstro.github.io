export default {
 key:'r12',title:'The Submarine',short:'The Submarine',mood:'deep',
 target:'Diver’s Helmet',item:'r12-relic',relicIcon:'Fish',relicName:'the Diver’s Helmet',cheer:'Ready to dive!',
 exit:'Airlock',exitVerb:'Open the airlock',exitIcon:'Waves',goal:'Mend the helmet',
 opening:'Down we go! Captain Wren steers the little brass submarine through the kelp, toward a light that went out long ago. To step outside you will need the old Diver’s Helmet. Three of its parts are missing somewhere on the bridge.',
 end:'The helmet fits, and the small fish inside does not mind sharing. Through the great window you can see marble columns. The airlock opens onto the Sunken Temple.',
 puzzles:[
  {file:'sonar',title:'The Shy Creatures',icon:'Radar',name:'Sonar',prize:'a round window',prizeIcon:'CircleDot'},
  {file:'periscope',title:'Three Islands',icon:'Binoculars',name:'Periscope',prize:'an air valve',prizeIcon:'LifeBuoy',clue:{name:'Pilot’s card',icon:'Map'}},
  {file:'ballast',title:'Level the Submarine',icon:'Waves',name:'Ballast tanks',prize:'a brass fan',prizeIcon:'Fan'}
 ],
 air:{fx:[['bubbles',345,120,60,200,16,'#d8fffa'],['bubbles',470,150,60,170,10,'#c8f4ff'],['motes',300,80,260,220,34,'#d9fff4',9],['motes',40,120,780,320,22,'#ffdf9a',7],['glow',177,272,62,'#3fffd6',.32,1.1],['glow',352,162,26,'#c77bff',.4,.7],['glow',765,330,58,'#5fe8ff',.24,.8],['glitter',430,270,7,'#ffe9b0',.5]]}
}
