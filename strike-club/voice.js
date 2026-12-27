/* The commentary box: two recorded voices, a cue table and a director that decides who speaks, when, and when to stay quiet.
   Every clip is a complete little MP3 inside a pack file. Only the clip that is about to play is decoded, so memory stays low on iPad. */
(()=>{
 'use strict';
 // Packs and clips. sound.js uses this for the crowd and the pitch too.
 const files={},raw={};
 function load(file){
  return files[file]??=fetch('assets/'+file+'.mp3').then(r=>{if(!r.ok)throw Error(file);return r.arrayBuffer()}).then(b=>raw[file]=b).catch(e=>{setTimeout(()=>delete files[file],6000);throw e})
 }
 const decodeWith=(c,bytes)=>new Promise((ok,no)=>{const p=c.decodeAudioData(bytes,ok,no);p?.catch?.(no)});
 // rate: decode at the recorded rate instead of the device's. The long crowd loops need a third less memory that way.
 async function decode(ctx,file,frames,size,rate=0,frame=96){
  const all=raw[file]||await load(file),cut=()=>all.slice(frames*frame,(frames+size)*frame);
  if(rate)try{const Off=window.OfflineAudioContext||window.webkitOfflineAudioContext;return await decodeWith(new Off(1,1,rate),cut())}catch{}
  return decodeWith(ctx,cut())
 }
 window.scBank={load,decode,ready:file=>!!raw[file]};

 // [first frame, frames, hundredths of a second, words]. Written by build/audio/pack.py
 const cues=/*cues*/{"L":{"shout":[[0,55,125,"It's a goal!"],[55,71,164,"Goal! What a goal!"],[126,56,128,"Yes! Goal!"],[182,53,120,"What a goal!"],[235,39,88,"Goal!"],[274,60,138,"It's a goal!"]],"welcome":[[334,152,358,"Hello and welcome! It's match day, and we have a cracker in store."],[486,176,415,"Good to have you with us. Two good sides, one ball, and everything to play for."],[662,169,400,"Welcome along, everyone! The teams are out, and we are nearly ready to go."]],"welcomeFriendly":[[831,140,330,"Welcome to a friendly. Well, that's what it says on the ticket!"],[971,141,331,"Friends on the sofa, rivals on the pitch. Welcome along!"]],"welcomeLeague":[[1112,146,345,"League football is back, and there are three big points up for grabs."],[1258,134,316,"Welcome to league day. Every single point counts from here."]],"welcomeCup":[[1392,146,344,"It's cup football! Win, and you're through. Lose, and you're going home."],[1538,126,297,"Welcome to the cup. There are no second chances today!"]],"welcomeFinal":[[1664,123,290,"Two teams, one trophy. Welcome to the final!"],[1787,135,319,"This is what every player dreams of. It's cup final day!"],[1922,155,365,"The trophy is polished, and it's waiting for a winner. This is the final!"]],"welcomeDerby":[[2077,156,368,"It's derby day! Neighbours, rivals, and bragging rights on the line."],[2233,102,239,"Forget the form book. This one is a derby!"]],"welcomeCareer":[[2335,152,358,"Another big day for this manager. Let's see what the team can do."],[2487,133,313,"The boss has picked the team. Now it's down to the players."]],"welcomeStory":[[2620,135,317,"There's a story to be written today. Who wants to be the hero?"],[2755,123,289,"Some matches you never forget. This could be one of them."]],"welcomePlayer":[[2878,135,318,"All eyes on one young player today. What a chance to shine!"]],"wxNight":[[3013,108,253,"There is nothing quite like a match under the lights."]],"wxClear":[[3121,153,361,"Blue skies, green grass, and not a cloud in sight. Perfect."]],"wxRain":[[3274,154,365,"It's pouring down out there. The ball is going to skid on this surface."]],"wxStorm":[[3428,124,291,"Stormy weather here today. Hold on to your hats!"]],"wxSnow":[[3552,120,283,"There's snow on the pitch! Wrap up warm, everyone."]],"wxFog":[[3672,151,356,"The fog has rolled in. We'll do our best to see the far side."]],"wxSunset":[[3823,155,366,"The sun is going down, and this place looks absolutely beautiful."]],"wxGrey":[[3978,130,305,"Grey skies above, but there's plenty of colour in the stands."]],"placeBig":[[4108,144,340,"Just listen to that noise! This place is packed to the rafters."]],"placeSmall":[[4252,144,339,"It's a lovely little ground, this. You can hear every kick."]],"placeRoof":[[4396,147,346,"We're indoors today, and the sound just bounces off that roof."]],"placeSea":[[4543,103,240,"You can almost smell the sea air from up here."]],"placeHills":[[4646,132,312,"What a backdrop. Football doesn't get much prettier than this."]],"placeStreet":[[4778,148,349,"Street football at its very best. Tight spaces, quick feet!"]],"kickoff":[[4926,58,134,"And we're under way!"],[4984,46,104,"Here we go!"],[5030,77,178,"The whistle goes, and we are off!"],[5107,85,198,"Kick-off! Let's see who settles first."]],"restartGoal":[[5192,66,153,"Back to the middle we go."],[5258,57,130,"Off we go again."],[5315,74,171,"Right then. Can they respond?"]],"secondHalf":[[5389,75,173,"Here comes the second half!"],[5464,101,237,"We're back, and there is still plenty to play for."],[5565,78,181,"Off we go again. Second half!"]],"halfLevel":[[5643,110,259,"That's half-time, and there's nothing between them."],[5753,120,281,"All square at the break. It's been a proper contest."]],"halfUp":[[5873,102,238,"Half-time, and they'll be very happy with that."],[5975,105,246,"In front at the break. So far, so good."]],"halfDown":[[6080,88,206,"Half-time, and there's work to do."],[6168,105,246,"Behind at the break. Time for a team talk."]],"extraTime":[[6273,96,224,"Extra time! Nobody wants to go home."],[6369,99,231,"We need more football. It's extra time!"]],"stoppage":[[6468,98,228,"There's a little bit of added time to play."],[6566,67,156,"Into added time now!"]],"finalMinute":[[6633,63,144,"Into the final minute!"],[6696,67,154,"The clock is ticking now!"],[6763,81,189,"Not long left. Who wants it more?"]],"win":[[6844,72,166,"There's the whistle! They've won it!"],[6916,104,244,"Full time, and it's a victory! Well played!"],[7020,80,186,"That's it! Three cheers for the winners!"]],"winBig":[[7100,95,222,"Full time, and that was a stunning display!"],[7195,77,179,"It's all over! What a performance!"]],"winTight":[[7272,81,188,"It's all over, and they've held on!"],[7353,118,277,"Full time! By the skin of their teeth, but they've done it!"]],"winBack":[[7471,99,232,"What a comeback that was! They never gave up!"]],"draw":[[7570,83,194,"Full time, and honours are even."],[7653,107,250,"It ends all square. What a battle that was."]],"loss":[[7760,120,283,"That's the final whistle. It wasn't their day today."],[7880,121,284,"It's all over. Chin up, there's always the next one."],[8001,134,316,"Full time. So much effort, and nothing to show for it."]],"pensNext":[[8135,119,280,"Nothing can separate them. It's going to penalties!"]],"champions":[[8254,78,182,"Champions! They are the champions!"],[8332,82,191,"They've done it! The trophy is theirs!"],[8414,83,194,"Lift it high! What a team this is!"]],"finalLost":[[8497,158,373,"So close to the trophy. Heads held high, they gave everything."]],"five":[[8655,34,75,"Five!"]],"four":[[8689,31,67,"Four!"]],"three":[[8720,34,75,"Three!"]],"two_":[[8754,31,68,"Two!"]],"one":[[8785,30,67,"One!"]],"build":[[8815,69,159,"Nice and patient here."],[8884,81,188,"They're knocking it around nicely."],[8965,56,128,"Looking for the gap."],[9021,74,171,"No rush. Just keep the ball."],[9095,72,167,"Lovely tempo to this."],[9167,81,188,"Plenty of movement up front."],[9248,75,174,"Good shape from the defenders."],[9323,70,161,"Options left and right."],[9393,59,135,"Switching the play."],[9452,64,147,"Working it from the back."]],"pass":[[9516,72,166,"Oh, that's a lovely pass!"],[9588,58,133,"What a ball that is!"],[9646,46,105,"Great vision!"],[9692,52,119,"Inch perfect!"],[9744,69,160,"That has opened them right up!"],[9813,85,199,"Quick feet, quick pass. Beautiful."]],"through":[[9898,70,163,"Threaded right through the middle!"],[9968,62,143,"And they're in behind!"],[10030,58,132,"Splits the defence!"]],"lob":[[10088,62,143,"Lifted over the top!"],[10150,72,166,"Dropped right on a sixpence!"]],"skill":[[10222,57,131,"Oh, that's clever!"],[10279,39,88,"Quick feet!"],[10318,68,158,"Dancing through the defence!"],[10386,64,146,"Twisting and turning!"],[10450,66,153,"How did they get out of that?"],[10516,85,199,"The crowd love that one!"],[10601,54,125,"Oh, that's cheeky!"]],"run":[[10655,62,143,"Bursting forward here!"],[10717,69,159,"There's space to run into!"],[10786,50,114,"Look at the pace!"],[10836,62,143,"Driving at the defence!"]],"counter":[[10898,63,146,"They're breaking at speed!"],[10961,62,143,"It's a counter-attack!"]],"cross":[[11023,60,138,"The cross comes in!"],[11083,57,131,"Swung into the middle!"],[11140,76,176,"Dangerous ball into the box!"],[11216,79,183,"Can anyone get on the end of it?"]],"corner":[[11295,90,209,"It's a corner. Here come the tall ones."],[11385,107,250,"Corner kick. A chance to put this in the mixer."],[11492,91,212,"They win the corner, and up they all come."],[11583,93,216,"Another corner. The pressure is building."],[11676,82,191,"This could be dangerous from the corner."]],"freeKick":[[11758,105,245,"Free kick, and that's a very useful spot."],[11863,83,193,"They'll fancy a shot from here."],[11946,72,168,"The wall is getting ready."],[12018,79,184,"Good position for this free kick."]],"freeKickDeep":[[12097,104,243,"A free kick, and a chance to take a breath."],[12201,59,136,"Free kick given."]],"overhit":[[12260,74,173,"Too much power on that one."],[12334,76,177,"That needed a softer touch."],[12410,76,178,"Overhit, and that one's gone."]],"call":[[12486,48,109,"Wants the ball!"],[12534,49,111,"Calling for it!"],[12583,58,132,"Asking for the pass!"]],"shot":[[12641,47,106,"Goes for goal!"],[12688,42,96,"Lets fly!"],[12730,42,94,"Strikes it!"],[12772,42,94,"Goes for it!"],[12814,31,69,"Shoots!"],[12845,56,127,"Here's the chance!"]],"longShot":[[12901,43,98,"From way out!"],[12944,59,136,"Tries from distance!"]],"bigChance":[[13003,65,149,"This is a great chance!"],[13068,32,72,"Surely!"],[13100,51,116,"Clean through!"]],"wide":[[13151,39,88,"Just wide!"],[13190,60,139,"Oh, inches away!"],[13250,84,195,"Past the post, and that was so close!"],[13334,56,128,"So, so close!"],[13390,72,166,"It whistles past the upright!"],[13462,58,134,"Flashed just wide!"]],"over":[[13520,46,104,"Over the bar!"],[13566,57,131,"Just over the top!"],[13623,68,157,"Too high, but not by much!"],[13691,79,183,"It clears the bar by a whisker!"],[13770,63,145,"Lifted just over!"],[13833,86,201,"Oh, that one's heading for the car park!"]],"farMiss":[[13919,59,136,"Well off target."],[13978,63,145,"Not quite the one."],[14041,81,188,"That's a souvenir for the back row."],[14122,67,154,"Never troubled the keeper."]],"post":[[14189,47,106,"Off the post!"],[14236,56,127,"It's hit the woodwork!"],[14292,96,224,"Against the upright! How unlucky is that?"],[14388,61,141,"The post saves them!"]],"bar":[[14449,66,152,"Crashes off the crossbar!"],[14515,67,154,"The bar is still shaking!"],[14582,62,143,"It's smacked the crossbar!"]],"block":[[14644,33,73,"Blocked!"],[14677,56,127,"What a brave block!"],[14733,68,157,"Somehow they got in the way!"],[14801,62,142,"Body on the line there!"],[14863,67,156,"A wall of defenders!"]],"save":[[14930,44,99,"What a save!"],[14974,80,186,"Oh, that is brilliant goalkeeping!"],[15054,67,155,"Full stretch, and saved!"],[15121,73,168,"How did the keeper get to that?"],[15194,63,146,"Unbelievable save!"],[15257,59,137,"The keeper says no!"],[15316,64,148,"Wonderful reflexes!"],[15380,49,111,"Strong hands!"],[15429,45,102,"Beaten away!"]],"tip":[[15474,72,168,"Fingertips! Just fingertips!"],[15546,42,96,"Tipped away!"],[15588,101,236,"The tiniest of touches, and it stays out!"]],"catch":[[15689,56,129,"Safely gathered."],[15745,63,146,"Comfortable for the keeper."],[15808,64,148,"Straight into the gloves."],[15872,66,153,"The keeper holds on."],[15938,63,146,"No problems there."]],"punch":[[16001,46,105,"Punched clear!"],[16047,70,161,"A big fist on that one!"]],"tackle":[[16117,45,102,"Great tackle!"],[16162,47,107,"Won it back!"],[16209,58,133,"Perfectly timed!"],[16267,65,150,"Strong in the challenge."],[16332,63,146,"Clean as a whistle!"],[16395,40,89,"Pinched it!"],[16435,66,154,"That's brilliant defending!"],[16501,59,135,"Stopped in their tracks!"]],"intercept":[[16560,77,178,"Read that one beautifully."],[16637,36,80,"Cut out."],[16673,52,119,"Stolen away!"],[16725,72,166,"Good anticipation."]],"foul":[[16797,52,118,"That's a foul."],[16849,91,213,"The referee has seen it. Free kick."],[16940,64,147,"A bit late, that one."],[17004,71,164,"Too strong in the challenge."]],"yellow":[[17075,69,160,"That's a yellow card."],[17144,103,242,"The yellow card comes out. Careful now."],[17247,81,189,"Into the book, and no complaints."]],"red":[[17328,74,171,"It's a red card! Off you go!"],[17402,86,201,"Red card! That changes everything!"]],"offside":[[17488,76,176,"The flag is up. Offside."],[17564,93,216,"Just a step too early. Offside."],[17657,86,200,"Offside. Timing is everything."]],"advantage":[[17743,76,175,"Play on, says the referee."],[17819,79,183,"Advantage. Good refereeing."]],"sub":[[17898,66,153,"A change to be made."],[17964,70,162,"Fresh legs coming on."]],"penalty":[[18034,95,223,"Penalty! The referee points to the spot!"],[18129,76,177,"It's a penalty! What a moment!"],[18205,85,198,"The referee has given it! Penalty!"]],"penWait":[[18290,85,199,"Deep breath. Just the keeper to beat."],[18375,81,189,"The whole ground holds its breath."],[18456,108,253,"One kick. One keeper. One big moment."]],"penGoal":[[18564,70,162,"No mistake from the spot!"],[18634,76,177,"Cool as you like from the spot!"],[18710,60,139,"A perfect penalty!"]],"penSave":[[18770,97,227,"Saved! The keeper has saved the penalty!"],[18867,98,228,"It's saved! What a moment for the goalkeeper!"],[18965,91,213,"The keeper guessed right! Unbelievable!"]],"penMiss":[[19056,92,214,"They've missed it! The penalty is wasted!"],[19148,79,184,"Oh no! The penalty stays out!"]],"goal":[[19227,57,131,"It's in! It's in!"],[19284,54,125,"In the back of the net!"],[19338,70,163,"What a goal! Oh, what a goal!"],[19408,57,130,"Yes! It's there!"],[19465,43,96,"They've scored!"],[19508,60,138,"Oh, that's brilliant!"],[19568,59,136,"Get in! What a finish!"],[19627,49,112,"And it's a goal!"]],"opener":[[19676,67,154,"The deadlock is broken!"],[19743,79,183,"And that's the first goal of the game!"],[19822,54,123,"They take the lead!"]],"equal":[[19876,61,141,"They're level! Game on!"],[19937,53,122,"All square again!"],[19990,96,224,"It's the equaliser! What a match this is!"]],"ahead":[[20086,56,128,"They've got the lead!"],[20142,76,175,"In front! What a time to score!"],[20218,54,123,"They hit the front!"]],"turned":[[20272,117,275,"They were behind, and now they lead! Incredible!"],[20389,84,195,"They've turned it around! What a comeback!"]],"two":[[20473,59,136,"They've doubled the lead!"],[20532,70,163,"Two clear, and looking good!"],[20602,84,195,"That's daylight between the teams now!"]],"many":[[20686,80,187,"It's turning into a party out there!"],[20766,63,144,"The goals keep coming!"],[20829,68,156,"This is a masterclass!"],[20897,71,163,"They are absolutely flying!"]],"hope":[[20968,95,223,"They've got one back. There's life in this yet!"],[21063,65,149,"A goal to give them hope!"],[21128,60,139,"Is there time for more?"]],"late":[[21188,83,193,"Right at the end! Can you believe it?"],[21271,92,215,"In the dying seconds! Unbelievable!"],[21363,72,166,"They've surely won it at the last!"]],"lateEqual":[[21435,94,220,"Level at the last gasp! Incredible!"]],"hatTrick":[[21529,74,171,"That's three! It's a hat-trick!"],[21603,95,223,"A hat-trick hero! Keep that match ball!"]],"brace":[[21698,96,224,"And that's a second goal today! Red hot!"],[21794,68,157,"Two for the day! On fire!"]],"gLong":[[21862,72,166,"From miles out! What a strike!"],[21934,90,211,"A thunderbolt! You cannot save those!"],[22024,70,163,"Hit it from another postcode!"]],"gHeader":[[22094,67,155,"What a header! Powered home!"],[22161,79,183,"Rises highest, and heads it in!"]],"gVolley":[[22240,83,194,"Hit on the volley! Oh, that is special!"],[22323,86,200,"Straight out of the sky, and into the net!"]],"gAcro":[[22409,87,203,"An overhead kick! I don't believe it!"]],"gChip":[[22496,83,194,"Chipped over the keeper! The cheek of it!"],[22579,88,206,"A delicate little chip! Pure class!"]],"gCurl":[[22667,78,181,"Curled into the corner! Lovely!"],[22745,84,196,"It bends, and it bends, and it's in!"]],"gClose":[[22829,103,242,"From close range, and they don't miss from there!"],[22932,65,151,"Right place, right time!"]],"gFree":[[22997,92,214,"Straight from the free kick! Sensational!"]],"ownGoal":[[23089,74,173,"Oh dear. It's an own goal."],[23163,98,228,"That's gone into the wrong net! So unlucky."]],"conceded":[[23261,72,168,"And they've scored at the other end."],[23333,56,129,"Oh, it's gone in."],[23389,78,181,"That's a goal for the opposition."],[23467,51,116,"They find the net."],[23518,75,174,"It's in, and that's a setback."]],"cNext":[[23593,62,142,"That will need an answer."],[23655,78,181,"There's still time to respond."],[23733,95,222,"This is a real test of character now."]],"cLevel":[[23828,78,181,"And we're back on level terms."]],"cLate":[[23906,78,182,"That hurts. Right when it mattered."]],"still0":[[23984,112,263,"Still goalless. One moment could settle this."],[24096,90,210,"Nil nil, and it's a proper battle."]],"level":[[24186,93,217,"All square, and it's anybody's game."],[24279,79,185,"There is nothing between these two."]],"lead1":[[24358,70,162,"Just the one goal in it."],[24428,110,259,"They're protecting a lead now. Can they hold on?"]],"behind":[[24538,92,214,"They need a goal, and they need it soon."],[24630,88,204,"Time to throw everything forward."]],"easy":[[24718,71,164,"They're comfortably ahead here."],[24789,82,192,"They're playing with real confidence."]],"coGoal":[[24871,107,250,"You just don't save those. Perfect technique."],[24978,93,218,"That's all about staying calm in front of goal."],[25071,78,182,"The keeper had no chance with that one."],[25149,78,182,"That will do wonders for the confidence."],[25227,66,152,"I could watch that one all day!"],[25293,134,315,"Look how early that shot was taken. That's why it went in."]],"coAssist":[[25427,66,152,"What a pass to set it up, too."],[25493,104,243,"Great team goal. Everybody played a part."]],"coConcede":[[25597,111,260,"They switched off for a second, and that's all it takes."],[25708,115,269,"It happens to everyone. Heads up, and go again."],[25823,123,289,"Don't panic. Keep the ball, and the chances will come."],[25946,89,207,"You have to give credit for that finish, though."]],"coSave":[[26035,126,296,"Great positioning. That save was made before the shot."],[26161,70,163,"Really strong wrists on that one."],[26231,83,193,"Those eyes were on the ball the whole way."]],"coOver":[[26314,86,201,"Just needed to keep that one a little lower."],[26400,70,163,"Lean over the ball, and that's in."]],"coWide":[[26470,104,244,"Good idea. It just needed a bit more curl."],[26574,107,251,"Keep getting into those spots, and one will go in."]],"coPost":[[26681,100,234,"An inch the other way, and we're celebrating."],[26781,98,230,"The keeper wasn't getting there. So unlucky."]],"coTackle":[[26879,148,348,"That's textbook defending. Stay on your feet, and pick your moment."],[27027,80,185,"That's as good as a goal, that tackle."]],"coCard":[[27107,99,232,"You just can't dive in like that. Use your head."]],"coPen":[[27206,111,260,"Pick a corner, and trust it. That's all you can do."]],"coHalf":[[27317,84,195,"A drink, a deep breath, and go again."],[27401,112,262,"I'd tell them to be brave on the ball in the second half."],[27513,72,167,"Plenty to talk about at the break."]],"coEnd":[[27585,87,202,"What a game. Everyone gave everything."],[27672,57,130,"That's one to remember."],[27729,80,187,"I need a sit down after that one!"],[27809,75,173,"You could see how much that meant to them."]],"coTalk":[[27884,147,348,"I like how they're spreading the field. It's making space in the middle."],[28031,147,346,"Quick passes are the key today. One touch, two touch, and go."],[28178,126,296,"Watch the runs off the ball. That's where the danger is."],[28304,117,274,"Whoever wins the midfield wins this game, I think."],[28421,85,197,"They need to talk to each other at the back."],[28506,110,259,"Tired legs make space. Keep an eye on that."],[28616,100,233,"If they shoot early, the keeper won't be set."],[28716,77,178,"This is such a good game to watch."],[28793,98,230,"It's so important to look up before you pass."]],"coIntro":[[28891,127,300,"I can't wait for this one. Both teams love to attack."],[29018,89,207,"It's all about the first goal today, for me."],[29107,124,291,"Everybody looks sharp in the warm-up. This should be fun."]]},"X":{"Beck":[0,26,56,"Beck!"],"Vale":[54,36,80,"Vale!"],"Cross":[120,31,69,"Cross!"],"Mercer":[185,34,76,"Mercer!"],"Khalil":[257,35,78,"Khalil!"],"Mori":[328,34,77,"Mori!"],"Costa":[397,33,73,"Costa!"],"Santos":[466,35,77,"Santos!"],"Cole":[544,32,70,"Cole!"],"Sadiq":[610,32,72,"Sadiq!"],"Holm":[676,30,67,"Holm!"],"King":[742,28,61,"King!"],"Cruz":[801,34,76,"Cruz!"],"Ito":[872,31,68,"Ito!"],"Wolf":[937,30,66,"Wolf!"],"Reed":[999,30,66,"Reed!"],"Khan":[1058,32,71,"Khan!"],"Hayes":[1123,32,72,"Hayes!"],"Vega":[1195,33,73,"Vega!"],"Frost":[1264,31,68,"Frost!"],"Sol":[1328,27,59,"Sol!"],"Bauer":[1387,29,64,"Bauer!"],"Silva":[1447,32,70,"Silva!"],"Grant":[1514,31,68,"Grant!"],"Rossi":[1577,35,78,"Rossi!"],"Fox":[1650,30,67,"Fox!"],"Noor":[1712,31,69,"Noor!"],"West":[1774,32,71,"West!"],"Chen":[1837,31,67,"Chen!"],"Vidal":[1900,36,80,"Vidal!"],"Park":[1973,28,60,"Park!"],"Hart":[2032,30,67,"Hart!"],"Stone":[2096,31,69,"Stone!"],"Rios":[2158,35,77,"Rios!"],"Finn":[2228,28,62,"Finn!"],"Nash":[2286,33,74,"Nash!"],"Rivas":[2353,35,79,"Rivas!"],"Atto":[2426,31,68,"Atto!"],"Kay":[2491,25,54,"Kay!"],"Brown":[2544,31,69,"Brown!"],"Burns":[2608,33,74,"Burns!"],"Aubry":[2680,33,74,"Aubry!"],"Dubois":[2747,38,84,"Dubois!"],"Adler":[2823,31,67,"Adler!"],"Onana":[2886,37,83,"Onana!"],"Roy":[2962,29,64,"Roy!"],"Nadim":[3021,37,83,"Nadim!"],"Peres":[3095,36,82,"Peres!"],"Bridges":[3167,35,78,"Bridges!"],"Tan":[3237,30,65,"Tan!"],"Coletti":[3299,34,77,"Coletti!"],"Mendes":[3369,39,88,"Mendes!"],"Hahn":[3450,33,74,"Hahn!"],"Wilde":[3518,35,78,"Wilde!"],"Rune":[3589,33,73,"Rune!"],"Patel":[3658,34,75,"Patel!"],"Moreno":[3728,37,83,"Moreno!"],"Elia":[3805,31,68,"Elia!"],"Greer":[3868,30,65,"Greer!"],"Toma":[3930,33,72,"Toma!"],"Ugo":[3996,29,64,"Ugo!"],"Quill":[4059,28,61,"Quill!"],"Ahmed":[4116,34,75,"Ahmed!"],"Diaz":[4184,35,79,"Diaz!"],"Gray":[4254,27,58,"Gray!"],"Kato":[4312,33,73,"Kato!"],"Pires":[4382,36,80,"Pires!"],"Yusuf":[4454,35,78,"Yusuf!"],"Drake":[4528,29,63,"Drake!"],"Fjord":[4588,31,68,"Fjord!"],"Luna":[4654,32,71,"Luna!"],"Mejia":[4719,38,85,"Mejia!"],"Blair":[4795,28,62,"Blair!"],"Callan":[4853,32,71,"Callan!"],"Ayala":[4919,34,75,"Ayala!"],"Toure":[4991,37,83,"Toure!"],"Bell":[5063,27,59,"Bell!"],"Snow":[5120,32,70,"Snow!"],"Salem":[5186,33,74,"Salem!"],"Han":[5253,31,69,"Han!"],"Ramos":[5316,37,84,"Ramos!"],"Gale":[5393,28,61,"Gale!"],"Rocha":[5454,34,75,"Rocha!"],"Wong":[5526,32,70,"Wong!"],"Duff":[5591,29,64,"Duff!"],"Foster":[5650,34,76,"Foster!"],"Moss":[5719,32,70,"Moss!"],"Rose":[5785,34,75,"Rose!"],"Gallagher":[5855,32,70,"Gallagher!"],"Keller":[5922,29,63,"Keller!"]},"N":{"Beck":[26,28,60,"Beck."],"Vale":[90,30,67,"Vale."],"Cross":[151,34,75,"Cross."],"Mercer":[219,38,86,"Mercer."],"Khalil":[292,36,80,"Khalil."],"Mori":[362,35,79,"Mori."],"Costa":[430,36,80,"Costa."],"Santos":[501,43,98,"Santos."],"Cole":[576,34,75,"Cole."],"Sadiq":[642,34,75,"Sadiq."],"Holm":[706,36,81,"Holm."],"King":[770,31,68,"King."],"Cruz":[835,37,83,"Cruz."],"Ito":[903,34,75,"Ito."],"Wolf":[967,32,71,"Wolf."],"Reed":[1029,29,64,"Reed."],"Khan":[1090,33,73,"Khan."],"Hayes":[1155,40,89,"Hayes."],"Vega":[1228,36,80,"Vega."],"Frost":[1295,33,72,"Frost."],"Sol":[1355,32,70,"Sol."],"Bauer":[1416,31,69,"Bauer."],"Silva":[1479,35,78,"Silva."],"Grant":[1545,32,71,"Grant."],"Rossi":[1612,38,85,"Rossi."],"Fox":[1680,32,71,"Fox."],"Noor":[1743,31,69,"Noor."],"West":[1806,31,69,"West."],"Chen":[1868,32,71,"Chen."],"Vidal":[1936,37,83,"Vidal."],"Park":[2001,31,67,"Park."],"Hart":[2062,34,76,"Hart."],"Stone":[2127,31,67,"Stone."],"Rios":[2193,35,78,"Rios."],"Finn":[2256,30,65,"Finn."],"Nash":[2319,34,75,"Nash."],"Rivas":[2388,38,85,"Rivas."],"Atto":[2457,34,76,"Atto."],"Kay":[2516,28,60,"Kay."],"Brown":[2575,33,73,"Brown."],"Burns":[2641,39,87,"Burns."],"Aubry":[2713,34,75,"Aubry."],"Dubois":[2785,38,86,"Dubois."],"Adler":[2854,32,70,"Adler."],"Onana":[2923,39,87,"Onana."],"Roy":[2991,30,67,"Roy."],"Nadim":[3058,37,82,"Nadim."],"Peres":[3131,36,81,"Peres."],"Bridges":[3202,35,78,"Bridges."],"Tan":[3267,32,71,"Tan."],"Coletti":[3333,36,80,"Coletti."],"Mendes":[3408,42,95,"Mendes."],"Hahn":[3483,35,79,"Hahn."],"Wilde":[3553,36,80,"Wilde."],"Rune":[3622,36,80,"Rune."],"Patel":[3692,36,81,"Patel."],"Moreno":[3765,40,90,"Moreno."],"Elia":[3836,32,70,"Elia."],"Greer":[3898,32,70,"Greer."],"Toma":[3963,33,73,"Toma."],"Ugo":[4025,34,75,"Ugo."],"Quill":[4087,29,65,"Quill."],"Ahmed":[4150,34,75,"Ahmed."],"Diaz":[4219,35,78,"Diaz."],"Gray":[4281,31,67,"Gray."],"Kato":[4345,37,83,"Kato."],"Pires":[4418,36,82,"Pires."],"Yusuf":[4489,39,88,"Yusuf."],"Drake":[4557,31,68,"Drake."],"Fjord":[4619,35,78,"Fjord."],"Luna":[4686,33,73,"Luna."],"Mejia":[4757,38,86,"Mejia."],"Blair":[4823,30,65,"Blair."],"Callan":[4885,34,75,"Callan."],"Ayala":[4953,38,84,"Ayala."],"Toure":[5028,35,77,"Toure."],"Bell":[5090,30,65,"Bell."],"Snow":[5152,34,75,"Snow."],"Salem":[5219,34,76,"Salem."],"Han":[5284,32,71,"Han."],"Ramos":[5353,40,90,"Ramos."],"Gale":[5421,33,72,"Gale."],"Rocha":[5488,38,86,"Rocha."],"Wong":[5558,33,73,"Wong."],"Duff":[5620,30,67,"Duff."],"Foster":[5684,35,78,"Foster."],"Moss":[5751,34,75,"Moss."],"Rose":[5819,36,81,"Rose."],"Gallagher":[5887,35,77,"Gallagher."],"Keller":[5951,32,72,"Keller."]},"C":{"Metro United":[5983,54,123,"Metro United."],"Royal City":[6037,47,107,"Royal City."],"Solar SC":[6084,52,118,"Solar SC."],"Aurora FC":[6136,52,120,"Aurora FC."],"Summit AC":[6188,55,125,"Summit AC."],"Harbor Rovers":[6243,54,124,"Harbor Rovers."],"Pacific Comets":[6297,52,119,"Pacific Comets."],"Old Town":[6349,44,100,"Old Town."],"Atlas City":[6393,45,103,"Atlas City."],"Kingsport":[6438,45,101,"Kingsport."],"Palm Athletic":[6483,51,117,"Palm Athletic."],"Northbank":[6534,42,95,"Northbank."],"Dragon SC":[6576,48,109,"Dragon SC."],"Eagle Park":[6624,43,98,"Eagle Park."],"Lakeside":[6667,38,86,"Lakeside."],"Violet Stars":[6705,50,114,"Violet Stars."],"Lionheart":[6755,41,93,"Lionheart."],"Orchard United":[6796,54,123,"Orchard United."],"Capital Athletic":[6850,57,132,"Capital Athletic."],"Snow Caps":[6907,48,108,"Snow Caps."],"Galaxy Rovers":[6955,53,121,"Galaxy Rovers."],"High Street":[7008,43,98,"High Street."],"Nova City":[7051,47,106,"Nova City."],"Royal Sharks":[7098,49,113,"Royal Sharks."],"Oceanside":[7147,44,101,"Oceanside."],"Emerald AC":[7191,52,118,"Emerald AC."],"Skyline":[7243,40,90,"Skyline."],"Western Wolves":[7283,52,119,"Western Wolves."],"Central Saints":[7335,52,118,"Central Saints."],"Falcon United":[7387,53,120,"Falcon United."],"Neptune":[7440,41,91,"Neptune."],"Thunder FC":[7481,49,113,"Thunder FC."],"Lightning SC":[7530,53,122,"Lightning SC."],"Crown Club":[7583,44,99,"Crown Club."],"United Juniors":[7627,58,133,"United Juniors."],"East Coast":[7685,43,96,"East Coast."],"Union Blue":[7728,44,100,"Union Blue."],"South Bay":[7772,38,86,"South Bay."],"Wave United":[7810,53,122,"Wave United."],"Delta Athletic":[7863,53,122,"Delta Athletic."],"Coral SC":[7916,47,106,"Coral SC."],"Marble City":[7963,51,115,"Marble City."]},"P":{"its":[29231,11,21,"It's"],"heres":[29242,21,44,"Here's"],"nowIts":[29263,25,55,"Now it's"],"goodWork":[29288,35,78,"Good work by"],"lovelyFrom":[29323,31,67,"Lovely from"],"savedBy":[29354,29,64,"Saved by"],"brilliantFrom":[29383,30,67,"Brilliant from"],"yellowFor":[29413,41,92,"Yellow card for"],"redFor":[29454,36,80,"Red card for"],"onComes":[29490,28,61,"On comes"],"backTo":[29518,25,54,"Back to"],"against":[29543,50,113,"Today's opponents are"],"upAgainst":[29593,53,120,"Standing in the way today,"],"goalFor":[29646,34,74,"It's a goal for"]},"Q":{"onBall":[29680,40,89,"on the ball."],"picksUp":[29720,39,87,"picks it up."],"looking":[29759,58,132,"looking for options."],"space":[29817,56,127,"with time and space."],"drives":[29873,50,115,"drives forward!"],"cross":[29923,41,93,"with the cross!"],"beats":[29964,48,110,"beats a player!"],"winsIt":[30012,43,98,"wins it back!"],"reads":[30055,48,110,"reads it well."],"toTake":[30103,39,88,"to take it."],"stepsUp":[30142,35,79,"steps up."],"shoots":[30177,32,70,"shoots!"],"letsFly":[30209,42,94,"lets fly!"],"goesFor":[30251,45,102,"goes for goal!"],"header":[30296,38,86,"with the header!"],"volley":[30334,41,94,"on the volley!"],"distance":[30375,43,98,"from distance!"],"chip":[30418,44,101,"tries the chip!"],"through":[30462,38,86,"is through!"],"scores":[30500,36,81,"scores!"],"again":[30536,33,72,"again!"]}}/*end*/;
 const LINES='voice-lines',NAMES='voice-names',{L,X,N,C,P,Q}=cues;
 let ctx,output,bus,clips=new Map(),current=null,parked=[],serial=0,failed=0,lastEnd=0,nextFill=6,timer=0;
 const now=()=>performance.now()/1000,chance=p=>Math.random()<p,among=a=>a[Math.floor(Math.random()*a.length)];
 const volume=()=>Math.min(1,Math.max(0,(profile.vol?.voice??75)/100)),audible=()=>!!(profile.sound&&profile.announcer&&volume());
 const busy=()=>!!current;

 function init(shared,target){
  if(shared&&ctx!==shared){stop();ctx=shared;bus=null;clips.clear();output=target||shared.destination}
  if(!ctx||ctx.state==='closed')return false;
  if(!bus){
   bus=ctx.createGain();bus.connect(output);
   // A short wooden booth and a hint of the ground behind it, so the voice sits in the place.
   if(ctx.createConvolver)try{
    const n=Math.floor(ctx.sampleRate*.32),ir=ctx.createBuffer(2,n,ctx.sampleRate);
    for(const c of [0,1]){const d=ir.getChannelData(c);let l=0;for(let i=0;i<n;i++){const t=i/ctx.sampleRate;l+=((Math.random()*2-1)-l)*.32;d[i]=l*Math.exp(-t/.045)*(t<.004?t/.004:1)+(i===Math.floor(ctx.sampleRate*(c?.019:.013))?.5:0)}}
    const room=ctx.createConvolver(),wet=ctx.createGain();room.buffer=ir;wet.gain.value=.16;bus.connect(room);room.connect(wet);wet.connect(output)
   }catch{}
  }
  load(LINES).catch(()=>failed=now());load(NAMES).catch(()=>{});return true
 }
 const fileOf=c=>c.n?NAMES:LINES;
 // Newest clips stay decoded. The first sound is found by ear, because decoders disagree about the silence an MP3 starts with.
 function fetchClip(c){
  const key=fileOf(c)+c[0],have=clips.get(key);
  if(have){clips.delete(key);clips.set(key,have);return have}
  const job=decode(ctx,fileOf(c),c[0],c[1]).then(b=>{const d=b.getChannelData(0),end=Math.min(d.length,b.sampleRate*.16);let i=0;while(i<end&&Math.abs(d[i])<.006)i++;return {b,at:Math.max(0,i/b.sampleRate-.004)}});
  job.catch(()=>clips.delete(key));clips.set(key,job);
  while(clips.size>26)clips.delete(clips.keys().next().value);
  return job
 }
 // A pool is dealt like a deck: nothing repeats before every line has had its turn, and never twice in a row.
 const decks={};
 function deal(pool,fits,peek){
  const all=L[pool];if(!all?.length)return null;
  let deck=decks[pool];
  if(!deck?.length){
   const last=deck?.last;deck=decks[pool]=[...all.keys()];deck.last=last;
   for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
   if(deck.length>1&&deck.at(-1)===last)deck.unshift(deck.pop())
  }
  let k=deck.length-1;if(fits){while(k>=0&&!fits(all[deck[k]][3]))k--;if(k<0)return null}
  if(peek)return all[deck[k]];
  const [i]=deck.splice(k,1);deck.last=i;return all[i]
 }
 const prime=(...pools)=>{if(ctx&&audible())for(const p of pools){const c=deal(p,null,true);if(c)fetchClip(c)}};

 function stop(){
  parked=[];serial++;if(!current)return;
  const c=current;current=null;lastEnd=now();fadeOut(c,.012)
 }
 function fadeOut(c,s){
  clearTimeout(c.done);clearInterval(c.words);
  if(c.src&&ctx)for(const [src,g] of c.src)try{const t=ctx.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+s);src.stop(t+s+.004)}catch{try{src.stop()}catch{}}
 }
 function caption(text){
  const hud=document.querySelector('#playHUD');if(!hud||!text)return;
  let el=hud.querySelector('.voice-line');if(!el){el=document.createElement('span');el.className='voice-line';hud.append(el)}
  el.textContent=text;return el
 }
 /* u: parts [cue, pause before it], pri 1..9, lock (nothing cuts in), wait (seconds it may stand in line), over (may replace an equal). */
 function offer(u){
  if(!u?.parts?.length)return false;
  // Leave some air: small talk never treads on the heels of the last line.
  if(!busy()&&u.pri<=3&&!u.co&&now()-lastEnd<1.3){if(u.wait)park(u);return !!u.wait}
  if(busy()){
   const left=current.ends-now();
   if(current.lock||u.pri<current.pri||u.pri===current.pri&&!u.over){if(u.wait)park(u);return !!u.wait}
   if(left<.45||left<.9&&(current.pri>=5&&left<.7||current.type==='name')){u.wait=Math.max(u.wait||0,.8);u.next=true;park(u);return true}
   const old=current;current=null;serial++;fadeOut(old,.07)
  }
  begin(u);return true
 }
 function park(u){u.until=now()+u.wait;parked.push(u);parked.sort((a,b)=>b.pri-a.pri||a.until-b.until);if(parked.length>5)parked.length=5}
 function begin(u){
  if(u.co)u.pri=4;                                                  // once the second voice has started, only the ball can stop it
  const id=++serial,sum=u.parts.reduce((n,[c,g=0])=>n+c[2]/100+g,0),t0=now();
  u.text??=u.parts.map(([c])=>c[3]).filter(Boolean).join(' ').replace(/ +/g,' ').replace(/[.!] (?=[a-z])/g,' ');
  u.ends=t0+sum+.1;current=u;history.push([+t0.toFixed(2),u.type,u.text,u.pri,+sum.toFixed(2)]);if(history.length>400)history.shift();
  const finish=()=>{if(current===u){current=null;lastEnd=now();clearInterval(u.words);nextFill=lastEnd+(u.pri>5?3.2:4)+Math.random()*5.5;pump()}};
  const show=()=>{const el=caption(u.text);clearInterval(u.words);u.words=setInterval(()=>{if(current===u&&u.ends-now()>.5)caption(u.text)},1400);clearTimeout(caption.t);caption.t=setTimeout(()=>el?.remove(),Math.max(1700,sum*1000+500))};
  if(!audible()||!ctx||!init()){show();u.done=setTimeout(finish,Math.max(1200,sum*1000));return}
  Promise.all(u.parts.map(([c])=>fetchClip(c))).then(got=>{
   if(id!==serial||current!==u||document.hidden)return;
   // The first pack can still be on its way. Late news is no news.
   if(now()-t0>(u.slow||(u.pri>4?1.5:.8))){current=null;return}
   bus.gain.value=volume()*1.3;let t=ctx.currentTime+.012;u.src=[];
   got.forEach(({b,at},i)=>{
    const [c,gap=0]=u.parts[i],src=ctx.createBufferSource(),g=ctx.createGain(),len=Math.min(c[2]/100,b.duration-at);t+=gap;
    src.buffer=b;src.connect(g);g.connect(bus);g.gain.setValueAtTime(1,Math.max(0,t));g.gain.setValueAtTime(1,t+len-.012);g.gain.linearRampToValueAtTime(0,t+len);src.start(t,at,len+.002);
    src.onended=()=>{src.disconnect();g.disconnect()};u.src.push([src,g]);t+=len
   });
   const real=t-ctx.currentTime;u.ends=now()+real;show();u.done=setTimeout(finish,real*1000+30);window.scVoiceDuck?.(real,u.lock?.5:u.pri>5?.6:u.pri>2?.7:.8)
  }).catch(()=>{if(id!==serial)return;show();window.speakGame?.(u.text,u.pri>5);u.done=setTimeout(finish,1500)})
 }
 function pump(){
  if(!parked.length||busy()||document.hidden)return;
  const t=now();parked=parked.filter(u=>u.until>t);
  const k=parked.findIndex(u=>u.next||t-lastEnd>(u.pri>5?.12:u.pri>2?.4:.8)+(u.air||0)&&(!u.ready||u.ready()));
  if(k>=0)begin(parked.splice(k,1)[0])
 }
 const history=[];

 // ------------------------------------------------------------------ what to say
 let S={};
 const fresh=m=>({m,at:{},seen:new Set(),behind:[false,false],said:{},spoke:0,shot:null,owner:null,won:null,corners:0,period:1});
 // A new match clears the notebook. The welcome can come before the match object does.
 const follow=m=>{if(!S.at||S.m!==m&&S.m!==null)S=fresh(m);else S.m=m};
 const cool=(key,s)=>{const t=now();if(t<(S.at[key]??0))return false;S.at[key]=t+s;return true};
 const surname=p=>p?.name?String(p.name).trim().split(/\s+/).at(-1):'';
 const nameOf=(p,loud)=>{const s=surname(p),c=(loud?X:N)[s];return c&&Object.assign(c,{n:true})};
 const club=n=>{const c=C[n];return c&&Object.assign(c,{n:true})};
 const recent=(p,s)=>{const k=surname(p),t=now(),was=S.said[k]??-99;if(t-was<s)return true;S.said[k]=t;return false};
 const line=(pool,o={})=>{const c=deal(pool,o.fits);return c&&{type:pool,parts:[[c]],...o}};
 const reply=(pool,p=.5,wait=5)=>{if(!chance(p)||!cool('co',14))return;const u=line(pool,{pri:2,wait,air:.25,co:true});if(u)park(u)};
 const side=()=>/Away/.test(document.querySelector('#playHUD .netSide')?.textContent||'')?1:0;
 const both=()=>{const c=window.liveCfg||{};return !!c.duel&&c.mode!=='wifi'||c.familyMode==='coach'};
 const ours=t=>both()||t===side();
 const pitch=()=>window.SCPitch?.of?.(S.m)||{L:60,W:38,cx:30,cy:19,box:{d:10.5,w:21}};
 const left=()=>S.m?S.m.duration-S.m.time:99;
 const toGoal=(p,t=p.team)=>{const P=pitch();return Math.hypot((t?0:P.L)-p.x,P.cy-p.y)};
 const forward=p=>{const P=pitch();return (p.team?P.L-p.x:p.x)/P.L};

 function intro(cfg=window.liveCfg||{}){
  if(!profile.commentary)return;follow(typeof contest!=='undefined'&&contest?.m||null);S.intro=true;
  const label=String(cfg.label||''),big=cfg.championship,derby=/derby/i.test(label)||cfg.mode==='career'&&cfg.id!=null&&cfg.id===profile.career?.derby;
  const kind=big?'welcomeFinal':derby?'welcomeDerby':cfg.mode==='story'?'welcomeStory':cfg.mode==='player'?'welcomePlayer':['wifi','family'].includes(cfg.mode)?'welcomeFriendly':cfg.shootout?'welcomeCup':cfg.mode==='tournament'?'welcomeLeague':cfg.mode==='career'?chance(.5)?'welcomeCareer':'welcomeLeague':'welcome';
  offer(line(kind,{pri:3,wait:3,slow:5}));
  const foe=club(cfg.awayName);if(foe&&P.against)park({type:'opponent',parts:[[chance(.5)?P.against:P.upAgainst],[foe,.03]],pri:3,wait:8});
  const w=scenery(cfg);if(w)park({...w,pri:2,wait:9});
  if(chance(.5)){const u=line('coIntro',{pri:2,wait:10,co:true});if(u)park(u)}
 }
 function scenery(cfg=window.liveCfg||{}){
  const g=window.strikeGround?.(cfg.venue,cfg.weather,cfg.timeOfDay,cfg.arcade,cfg.stadium)||{},w=cfg.weather,wx=g.covered?null:{rain:'wxRain',storm:'wxStorm',snow:'wxSnow',fog:'wxFog',sunset:'wxSunset',cloudy:'wxGrey',overcast:'wxGrey'}[w]||(g.night?'wxNight':g.mood===2?'wxSunset':'wxClear');
  const place={11:'placeRoof',2:'placeSea',4:'placeSea',5:'placeHills',9:'placeStreet',7:'placeSmall',8:'placeSmall',0:'placeBig',3:'placeBig'}[cfg.venue];
  const left=[wx,place].filter(k=>k&&L[k]&&!S.seen.has(k));if(!left.length)return null;
  const k=left[0]===wx&&(chance(.6)||left.length<2)?wx:left.at(-1);S.seen.add(k);return line(k)
 }

 function goal(d,m){
  const p=d.player,t=p?d.ownGoal?1-p.team:p.team:d.team,a=m.score[t],b=m.score[1-t],end=left()<Math.max(12,m.duration*.07),shot=S.shot&&S.shot.t===t&&now()-S.shot.at<5?S.shot:null,P_=pitch();
  parked=parked.filter(u=>u.pri>7);
  const was=S.behind[t];if(a>b)S.behind[t]=false;if(a<b)S.behind[t]=true;if(b<a)S.behind[1-t]=true;
  const hat=p?.goals===3&&!d.ownGoal,again=p?.goals===2&&!d.ownGoal,doubled=x=>a===2&&b===0||!/doubled/.test(x);
  const u={type:'goal',parts:[],pri:9,lock:true,over:true};
  if(!ours(t)){
   u.type='conceded';u.parts.push([deal('conceded')]);const n=!d.ownGoal&&nameOf(p);if(n&&chance(.5))u.parts.push([n,.32]);
   const next=deal(end&&a>=b?'cLate':a===b?'cLevel':'cNext');if(next&&a-b<4)u.parts.push([next,.5]);
   offer(u);reply('coConcede',.5,7);return
  }
  if(d.ownGoal){u.parts.push([deal('ownGoal')]);const s=deal(a===b?'equal':a>b?a-b>2?'many':a-b>1?'two':'ahead':'hope',doubled);if(s)u.parts.push([s,.4]);offer(u);return}
  const pen=shot?.pen,call=deal(pen&&chance(.6)?'penGoal':chance(.55)?'shout':'goal');u.parts.push([call]);
  const n=nameOf(p,true);if(n){u.parts.push([n,.16]);const tail=again&&chance(.6)?Q.again:chance(.18)?Q.scores:null;if(tail)u.parts.push([tail,.02])}
  const k=shot?.kind,how=pen?null:shot?.free?'gFree':k==='bicycle'?'gAcro':['volley','scissor'].includes(k)?'gVolley':['header','divingHeader'].includes(k)?'gHeader':k==='chip'?'gChip':shot&&shot.d>P_.L*.33?'gLong':k==='finesse'?'gCurl':shot&&shot.d<P_.L*.11?'gClose':null;
  const state=hat?'hatTrick':end&&a===b+1?'late':end&&a===b?'lateEqual':was&&a===b+1?'turned':a===1&&!b?'opener':a===b?'equal':a<b?'hope':a===b+1?'ahead':again&&chance(.5)?'brace':a===b+2?'two':'many',loud=['hatTrick','late','lateEqual','turned'].includes(state);
  const tell=how&&(!loud||chance(.35))&&chance(how==='gClose'?.4:.75)?how:null;
  if(tell){const c=deal(tell);if(c)u.parts.push([c,.3])}
  if(!tell||loud||m.score[0]+m.score[1]<3&&chance(.35)){const c=deal(state,doubled);if(c)u.parts.push([c,.38])}
  offer(u);
  if(pen)reply('coPen',.5,8);else if(d.assist&&chance(.45))reply('coAssist',.9,8);else reply('coGoal',.7,8)
 }
 function shot(d,m){
  const p=d.player;if(!p)return;
  const s=S.shot={p,t:p.team,kind:d.kind,power:d.power,d:toGoal(p),at:now(),pen:S.dead==='Penalty'&&now()-S.deadAt<9,free:/kick/.test(S.dead||'')&&S.dead!=='Goal kick'&&now()-S.deadAt<9&&!S.moved,near:false,over:s0(d)};S.dead='';
  prime('save','wide','over','shout','goal',ours(p.team)?'opener':'conceded');
  if(s.pen||!chance(.86))return;
  const n=nameOf(p,true),far=s.d>pitch().L*.32,head=['header','divingHeader'].includes(d.kind),was=recent(p,1.6);
  let u;
  if(n&&!was){
   const tail=head?Q.header:d.kind==='volley'||d.kind==='scissor'?Q.volley:d.kind==='chip'?Q.chip:far?among([Q.distance,Q.letsFly,Q.goesFor]):chance(.4)?among([Q.shoots,Q.letsFly,Q.goesFor]):null;
   u={type:'shot',parts:[[n],...(tail?[[tail,.02]]:[])]}
  }else u=line(far&&chance(.6)?'longShot':'shot');
  if(u)offer({...u,pri:5,over:true})
 }
 const s0=d=>d.over||0;
 function outcome(pool,pri,o={}){const u=line(pool,{pri,wait:.9,over:true,...o});if(u)offer(u)}
 function event(type,d={}){
  const m=typeof contest!=='undefined'&&contest?.m;if(!m||!profile.commentary)return;
  follow(m);
  const p=d.player,t=now(),quiet=t-lastEnd,late=left()<8;
  if(['pass','contact','completed','tackle'].includes(type)&&S.dead&&t-S.deadAt>.5&&type!=='contact'){if(type!=='pass')S.moved=true;if(type==='completed')S.dead=''}
  switch(type){
   case 'goal':goal(d,m);break;
   case 'shot':shot(d,m);break;
   case 'overhit':if(S.shot)S.shot.over=true;break;
   case 'near':if(S.shot)S.shot.near=true;if(S.shot?.pen){outcome('penMiss',8);break}outcome(d.side==='over'?'over':'wide',6,d.dist>.7?{}:{fits:x=>!/car park/.test(x)});if(ours(d.team))reply(d.side==='over'?'coOver':'coWide',.45);break;
   case 'post':outcome(d.bar?'bar':'post',6);S.shot&&(S.shot.near=true);reply('coPost',.5);break;
   case 'save':{
    const s=S.shot,hot=s&&t-s.at<3.2;if(s)s.near=true;
    if(hot&&s.pen){outcome('penSave',8,{lock:true});break}
    if(t<(S.at.save??0))break;S.at.save=t+1.8;
    if(d.kind==='tip')outcome('tip',6);else if(d.kind==='punch')outcome('punch',5);
    else if(!hot||d.kind==='catch'&&(s.power<.62||s.d>pitch().L*.36))outcome('catch',3,{wait:1.4});
    else{const n=nameOf(p,true);if(n&&P.savedBy&&chance(.22)&&!recent(p,12))offer({type:'save',parts:[[P.savedBy],[n,.01]],pri:6,wait:.9,over:true});else outcome('save',6,d.kind==='catch'?{fits:x=>!/Beaten/.test(x)}:{})}
    if(d.kind!=='catch'||hot&&s.power>.8)reply('coSave',.35);break
   }
   case 'block':if(S.shot)S.shot.near=true;if(chance(.75))outcome('block',4,{wait:.5});break;
   case 'tackle':case 'intercept':{
    S.won={t:p?.team,at:t,x:p?forward(p):.5};if(late||!cool(type,type==='tackle'?6.5:9)||!chance(type==='tackle'?.7:.4))break;
    const n=nameOf(p),q=type==='tackle'?Q.winsIt:Q.reads;
    if(n&&q&&chance(.3)&&!recent(p,7))offer({type,parts:[[n],[q,.03]],pri:2,over:true});else{const u=line(type,{pri:2,over:true});if(u)offer(u)}
    if(type==='tackle')reply('coTackle',.16);break
   }
   case 'pass':if(d.kind==='cross'&&p&&forward(p)>.6&&cool('cross',7)){const n=nameOf(p);offer(n&&chance(.35)&&!recent(p,5)?{type:'cross',parts:[[n],[Q.cross,.02]],pri:3,over:true}:line('cross',{pri:3,over:true}))}break;
   case 'completed':{
    if(!p||!d.from||late)break;S.owner=p;
    const far=Math.hypot(d.from.x-p.x,d.from.y-p.y),k=d.kind;
    if(['through','lob','oneTwo'].includes(k)&&far>8||far>17){if(cool('pass',8)&&chance(.72)){const u=line(k==='through'&&forward(p)>.55?'through':k==='lob'&&chance(.6)?'lob':'pass',{pri:3,over:true});if(u)offer(u)}break}
    if(!busy()&&quiet>1.5&&chance(.3)){const n=nameOf(p);if(n&&!recent(p,9))offer({type:'name',parts:[[n]],pri:1})}
    break
   }
   case 'skill':if(cool('skill',7.5)&&chance(.75)){const n=nameOf(p);offer(n&&chance(.25)&&!recent(p,5)?{type,parts:[[n],[Q.beats,.03]],pri:3,over:true}:line('skill',{pri:3,over:true}))}break;
   case 'run':if(quiet>2.5&&!busy()&&chance(.14)&&cool('run',14))offer(line('run',{pri:1}));break;
   case 'call':if(!late&&quiet>2&&chance(.3)&&cool('call',22))offer(line('call',{pri:1}));break;
   case 'foul':if(chance(.65))outcome('foul',4,{wait:.7});break;
   case 'card':{
    const n=nameOf(p),pre=d.color==='red'?P.redFor:P.yellowFor;parked=parked.filter(u=>u.type!=='foul');
    if(n&&pre&&chance(.6))offer({type:'card',parts:[[pre],[n,.02]],pri:d.color==='red'?7:5,wait:3});else outcome(d.color==='red'?'red':'yellow',d.color==='red'?7:5,{wait:3});
    reply('coCard',.5,6);break
   }
   case 'offside':outcome('offside',4,{wait:1.2});break;
   case 'advantage':if(chance(.7))outcome('advantage',3);break;
   case 'substitute':if(cool('sub',6)){const n=nameOf(p);offer(n&&P.onComes&&chance(.75)?{type:'sub',parts:[[P.onComes],[n,.02]],pri:3,wait:5}:line('sub',{pri:3,wait:5}))}break;
   case 'restart':{
    const s=S.shot;S.dead=d.kind;S.deadAt=t;S.moved=false;
    if(d.kind==='Penalty'){outcome('penalty',8,{lock:true,wait:2});S.penAt=t+3;prime('penSave','penGoal','penMiss');break}
    if(s&&t-s.at<3.6&&!s.near&&['Goal kick','Throw-in'].includes(d.kind)){s.near=true;if(s.pen)outcome('penMiss',8);else outcome(s.over?'overhit':'farMiss',4,{wait:1.3})}
    else if(d.kind==='Corner'){S.corners++;if(chance(.8))outcome('corner',4,{wait:1.8,over:false,fits:x=>S.corners>2||!/Another/.test(x)})}
    else if(/^(Free|Indirect)/.test(d.kind)&&p){const close=forward(p)>.6;if(chance(close?.8:.35))outcome(close?'freeKick':'freeKickDeep',3,{wait:2.2,over:false,fits:x=>close&&d.kind==='Free kick'||!/shot|wall/.test(x)})}
    break
   }
   case 'kickoff':
    if(m.time<1){offer(line('kickoff',{pri:4,over:true,wait:.6}));if(!S.intro){S.intro=true;const cfg=window.liveCfg||{},foe=club(cfg.awayName);if(foe&&P.upAgainst&&chance(.6))park({type:'opponent',parts:[[chance(.5)?P.against:P.upAgainst],[foe,.03]],pri:2,wait:7,air:.5});else{const w=scenery(cfg);if(w)park({...w,pri:2,wait:7,air:.5})}}}
    else if((m.half||1)>S.period&&m.period!==3){S.period=2;offer(line('secondHalf',{pri:4,wait:4}))}
    else if(m.period!==3&&!busy()&&chance(.5))offer(line('restartGoal',{pri:2}));
    break;
   case 'halftime':{const me=side(),x=m.score[me]-m.score[1-me];outcome(!x||both()?'halfLevel':x>0?'halfUp':'halfDown',8,{wait:4,over:false,fits:x||!both()?null:undefined});if(both()&&x)parked=parked.filter(u=>u.type!=='halfLevel');reply('coHalf',.6,7);break}
   case 'extraTime':outcome('extraTime',8,{wait:4});break;
   case 'stoppage':outcome('stoppage',4,{wait:2});break;
   case 'end':{
    parked=[];const me=side(),x=m.score[me]-m.score[1-me],cfg=window.liveCfg||{},total=x>0?x:-x;let k;
    if(!x)k=cfg.shootout?'pensNext':'draw';else if(both())k=total>2?'winBig':'win';else if(x<0)k=cfg.championship?'finalLost':'loss';
    else k=S.behind.was===me&&chance(.8)?'winBack':total>2?'winBig':total===1&&S.squeezed&&chance(.7)?'winTight':'win';
    outcome(k,8,{wait:8,over:true});if(x||!cfg.shootout){S.at.co=0;reply('coEnd',.75,12)}break
   }
  }
  if(type==='goal'){for(const k of [0,1])if(m.score[k]<m.score[1-k]&&k===side())S.behind.was=k;S.squeezed=Math.abs(m.score[0]-m.score[1])===1&&left()<m.duration*.35}
 }

 // Called about fourteen times a second by the match sound. e: how hot the game is, 0 to 1.
 function tick(m,e){
  if(!profile.commentary)return;follow(m);pump();
  const t=now(),rest=left(),o=m.owner;
  if(m.phase==='restart'&&S.penAt&&t>S.penAt&&m.resetKind==='Penalty'){S.penAt=0;offer(line('penWait',{pri:2}))}
  if(m.phase!=='play'||window.scReplay)return;
  if(m.duration>=150&&rest<60&&rest>30&&!S.seen.has('last')&&!busy()){S.seen.add('last');offer(line('finalMinute',{pri:3}));return}
  if(o&&!busy()&&t-lastEnd>.5&&rest>7){
   const f=forward(o);
   // One against the keeper, or a break from deep, is worth a word before anything happens.
   if(f>.74&&!o.gk&&ours(o.team)&&toGoal(o)<pitch().L*.24&&!m.teams[1-o.team].some(q=>!q.out&&!q.gk&&Math.hypot(q.x-o.x,q.y-o.y)<4&&forward({...q,team:o.team})>f)&&cool('chance',16)){const n=nameOf(o,true);offer(n&&chance(.5)&&!recent(o,3)?{type:'bigChance',parts:[[n],[Q.through,.02]],pri:4}:line('bigChance',{pri:4}));return}
   if(S.won&&S.won.t===o.team&&S.won.x<.42&&t-S.won.at<4.2&&f>.62&&cool('counter',18)){S.won=null;offer(line('counter',{pri:3}));return}
  }
  if(busy()||parked.length||m.time<3||t<nextFill||t-lastEnd<2.4||rest<9)return;
  filler(m,e,t,o)
 }
 function filler(m,e,t,o){
  nextFill=t+2.5+Math.random()*3;
  const n=o&&nameOf(o),r=Math.random();
  if(e>.55||r<.46){
   if(!n||recent(o,8))return;
   const f=forward(o),run=Math.hypot(o.vx,o.vy)>5.4,tail=o.gk?null:run&&f>.45?chance(.6)?Q.drives:null:chance(.45)?among([Q.onBall,Q.picksUp,Q.looking,Q.space]):null;
   if(run&&f>.55&&!tail&&chance(.4)){offer(line('run',{pri:1}));return}
   offer(!tail&&chance(.25)&&P.heres?{type:'name',parts:[[P.heres],[n,.02]],pri:1}:{type:'name',parts:[[n],...(tail?[[tail,.04]]:[])],pri:1});return
  }
  if(r<.62&&e<.45&&cool('coTalk',30)&&m.duration-m.time>18){offer({...line('coTalk'),pri:1,co:true});return}
  if(r<.78&&cool('state',38)&&m.time>m.duration*.3){
   const me=side(),x=both()?0:m.score[me]-m.score[1-me],zero=!(m.score[0]+m.score[1]);
   if(both()&&!zero&&m.score[0]!==m.score[1])return;
   offer(line(zero?'still0':!x?'level':x===1?'lead1':x>1?'easy':'behind',{pri:1}));return
  }
  if(r<.84){const w=scenery();if(w){offer({...w,pri:1});return}}
  if(o&&!o.gk&&e<.5&&cool('build',11))offer(line('build',{pri:1}))
 }

 // ------------------------------------------------------------------ the old one-word interface still works
 const single={goal2:'goal',finalStart:'welcomeFinal',late:'late',miss:'farMiss',end:'win',1:'one',2:'two_',3:'three',4:'four',5:'five'};
 function broadcast(key,shared,target){
  if(key==='init')return init(shared,target);
  if(key==='stop'){stop();return true}
  if(typeof profile==='undefined'||!profile?.sound||document.hidden||!volume()||!init(shared))return false;
  if(key==='countdown'){const parts=['five','four','three','two_','one'].map((k,i)=>[L[k]?.[0],i?.28:0]).filter(([c])=>c);return !!parts.length&&play({type:'count',parts,pri:4,over:true})}
  const pool=single[key]||key;if(!L[pool])return false;
  if(busy()&&(current.lock||current.pri>4)&&/^[1-5]$/.test(key))return false;
  return play(line(pool,{pri:/^[1-5]$/.test(key)?4:5,over:true}))
 }
 // Menus ask for a line directly, so it plays even while the match announcer is switched off.
 function play(u){const was=profile.announcer;profile.announcer=true;try{return offer(u)}finally{profile.announcer=was}}
 Object.assign(broadcast,{event,tick,intro,pump,history,
  caption:key=>L[single[key]||key]?.[0]?.[3]||'',loaded:()=>!!raw[LINES],speaking:busy,
  say:(pool,pri=5,o={})=>{if(!profile.commentary)return false;if(!S.at)S=fresh(null);const u=line(pool,{pri,over:true,...o});return u?offer(u):false},
  memory:()=>({clips:clips.size,parked:parked.length})});
 window.broadcast=broadcast;
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
})();
