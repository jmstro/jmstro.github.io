export default {
 key:'r06',title:'The Cargo Hold',short:'Cargo Hold',mood:'ship',
 target:'Golden Figurehead',item:'r06-relic',relicIcon:'Crown',relicName:'the Golden Figurehead',cheer:'The lion shines!',
 exit:'Iron hatch',exitVerb:'Climb to the engine deck',exitIcon:'DoorOpen',goal:'Mend the Golden Figurehead',
 opening:'The Golden Figurehead always watched the way ahead for the Marigold, until the storm shook it to pieces. Captain Wren stowed what was left down here, between cargo from every port. Find the three missing parts, and try not to wake the parrot.',
 end:'The golden lion is whole, and its eyes light up. But listen, the ship has gone quiet. The engine has stopped! Climb through the iron hatch.',
 puzzles:[
  {file:'crates',title:'The Stuck Crate',icon:'Package',name:'Red crate',prize:'a golden crown',prizeIcon:'Crown'},
  {file:'scales',title:'The Cargo Scales',icon:'Scale',name:'Cargo scales',prize:'a sea-glass eye',prizeIcon:'Gem'},
  {file:'knots',title:'The Tangled Ropes',icon:'Waypoints',name:'Rope board',prize:'a sun wheel',prizeIcon:'Sun'}
 ],
 air:{fx:[['motes',330,70,210,300,44,'#fff0c4',9],['motes',60,80,740,340,28,'#ffd48a',12]]}
}
