/* The other dugout. Every club has a manager with a face, a plan that maps to a real team style, and a memory:
   what they say comes from the results between the two of you (career.rivalries), never from a random script. */
(()=>{
'use strict';
// name | wear | glasses | mood | team style | about. The order follows the club list, so index = club id.
const book=[
 'Vince Marlow|suit|0|show|attack|Signs autographs before the match, not after.',
 'Viktor Stahl|suit|0|boss|press|Runs up the stadium steps every morning. Twice.',
 'Rico Salgado|track|0|joke|wide|Once gave a team talk using only sound effects.',
 'Elias Nord|suit|1|prof|possession|Draws passing lanes on his breakfast toast.',
 'Jon Hale|coat|0|grump|defend|Smiled in 2014. Nobody got a photo.',
 'Cap Dooley|coat|0|kind|counter|Sends every young player a birthday card.',
 'Kenji Morita|track|0|dream|wide|Says the wind tells him where to cross.',
 'Walter Finch|coat|1|kind|defend|Forty years in soccer and one lucky scarf.',
 'Omar Rahal|track|0|boss|press|Counts every sprint. Every single one.',
 'Marcus Bell|suit|1|prof|counter|Carries three notebooks. One is only for corners.',
 'Leo Montoya|suit|0|show|attack|Has a theme song. Plays it himself.',
 'Gordon Pike|coat|0|grump|balanced|Thinks the weather is against him.',
 'Tao Lin|track|0|dream|possession|Never shouts. The team leans in to listen.',
 'Frank Dalton|track|0|joke|counter|Keeps a rubber chicken in the dugout for luck.',
 'Benny Cole|track|0|joke|attack|Celebrates throw-ins like goals.',
 'Luca Ferri|suit|0|show|wide|Says his hair is worth two points a season.',
 'Rex Harlan|track|0|boss|press|His warm-ups are harder than most matches.',
 'Arthur Penn|coat|1|kind|possession|Grows apples behind the training field.',
 'Nadir Haddad|suit|1|prof|counter|Solved a puzzle cube during a penalty shootout.',
 'Anders Frost|coat|0|dream|defend|Trains in the snow. Says it is warm.',
 'Zeke Monroe|track|0|show|attack|Practices his victory wave in the mirror.',
 'Tommy Briggs|track|0|joke|press|Tells knock-knock jokes to the referee.',
 'Dario Conti|suit|1|prof|attack|Writes a page about every goal he sees.',
 'Kofi Mensah|suit|0|boss|counter|A captain for ten years. Still talks like one.',
 'Kai Kealoha|track|0|dream|wide|Surfs at dawn, coaches at noon.',
 'Declan Roark|coat|0|kind|balanced|Knows the name of every kit helper in the league.',
 'Andre Fontaine|suit|0|show|possession|Wears a new tie for every match.',
 'Hank Colter|coat|0|grump|defend|Has a chair. Do not sit in the chair.',
 'Pablo Reyes|track|0|kind|wide|Brings his mom’s cookies to away matches.',
 'Samir Aziz|track|0|boss|counter|His whistle can be heard in the next town.',
 'Stavros Pappas|track|0|joke|balanced|Lost his voice cheering in 2019. It came back louder.',
 'Duke Ellison|coat|0|grump|attack|Says fun is allowed after the match.',
 'Jin Park|suit|1|prof|press|Watches every match three times. Once backward.',
 'Sebastian Crowe|suit|0|show|counter|Arrives last. On purpose.',
 'Nico Vargas|track|0|dream|attack|Doodles his tactics as comic strips.',
 'Ray Costello|coat|0|grump|press|Complains about the grass. Every match.',
 'Idris Kane|suit|0|kind|defend|Shakes hands with every player on both teams.',
 'Mateo Cruz|track|0|joke|wide|Wears odd socks when he needs a win.',
 'Hiro Tanaka|suit|1|kind|possession|Bows to the field before every match.',
 'Yusuf Demir|track|0|boss|attack|Two words before every match: go again.',
 'Emil Novak|coat|0|dream|balanced|Names his soccer balls. Today’s is Gerald.',
 'Emeka Vance|suit|1|prof|defend|Has a chart for his charts.'
].map((s,id)=>{const [name,wear,specs,mood,style,about]=s.split('|');return {id,name,wear,specs:+specs,mood,style,about}});
const moods={show:'The Showman',boss:'The Sergeant',joke:'The Joker',prof:'The Professor',grump:'The Grump',kind:'The Gentleman',dream:'The Dreamer'};
const plans={
 press:{name:'High press',see:'They chase the ball all over the field.',tip:'Pass early and play it long.',beat:'counter'},
 attack:{name:'All-out attack',see:'They send lots of players forward.',tip:'Win the ball and break fast.',beat:'counter'},
 defend:{name:'Deep defense',see:'They pack the middle and wait.',tip:'Go wide, then cross it in.',beat:'wide'},
 counter:{name:'Fast breaks',see:'They sit back, then sprint.',tip:'Keep the ball. Leave one defender home.',beat:'possession'},
 wide:{name:'Wing play',see:'They run the sides and cross.',tip:'Close down early on the wings.',beat:'press'},
 possession:{name:'Pass and move',see:'They love to keep the ball.',tip:'Press them before they settle.',beat:'press'},
 balanced:{name:'Balanced',see:'They change plans as they go.',tip:'Play your own game.',beat:'balanced'}
};
/* Lines by mood. {club} is your club, {us} is theirs, {who} a player, {score} the result being talked about, {n} a count. */
const say={
 show:{
  first:['New club, new fans for me to win over. Smile, {club}!','So this is {club}. Did you bring a camera?'],
  won:['You beat us {score}. I told everyone it was a warm-up.','{score} to you last time. Tonight I want the headline back.'],
  wonBig:['{score}! I still have not opened my mail since that one.'],
  lost:['Remember {score}? I framed it.','Last time was {score} to us. The crowd wants a repeat.'],
  lostBig:['{score}. I watched it again at breakfast. Twice.'],
  drew:['{score} last time. A draw? I do not do draws. Not twice.'],
  who:['Your {who} stole my show last time. Two of my players are on him today.'],
  runYou:['{n} wins in a row against me. Somebody call a scriptwriter.'],
  runMe:['{n} in a row for {us}. The sequel is always better.'],
  bought:['You took {who} from me. He still has my theme song on his phone.'],
  sold:['Thank you for {who}. He looks wonderful in my colors.'],
  derby:['Derby night! Lights, noise, me. What more could anyone want?'],
  nemesis:['You and me again. They should sell popcorn.'],
  big:['A match this big deserves a star. Luckily, I am here.'],
  hot:['{n} wins in a row? Lovely story. I do endings.'],
  cold:['I hear it has been a hard few weeks. My fans say hello.'],
  aLost:['{score}. Fine. Tonight the headline is yours.','You win. But I had the better coat.'],
  aLostBig:['{score}? I will be in my dressing room. With the lights off.'],
  aWon:['{score}! Did you hear that crowd? They know my name.','Do not be sad. You lost to a legend.'],
  aWonBig:['{score}! Somebody frame the ball!'],
  aDrew:['{score}. We shared the stage. This time.'],
  aWho:['{who} again! I want his autograph. Do not tell him.'],
  aEx:['Of course it was {who}. I taught him that goal!']},
 boss:{
  first:['{club}. I have studied you. We will not stop running.','Good to meet you. Now get ready to work.'],
  won:['You won {score}. We ran extra laps for a week.','{score}. I wrote it on the locker room wall.'],
  wonBig:['{score}. My team has not had a day off since.'],
  lost:['We won {score} by working harder. Same plan today.','{score} last time. My team is even fitter now.'],
  lostBig:['{score} last time. We trained the next morning anyway.'],
  drew:['{score}. A draw means we both should have run more.'],
  who:['{who} hurt us last time. Today he gets no space.'],
  runYou:['{n} losses to you. That number stops today.'],
  runMe:['{n} wins over you. Discipline works.'],
  bought:['You signed {who}. He knows our drills. We changed them.'],
  sold:['{who} is one of mine now. He is faster already.'],
  derby:['Derby day. Nobody walks today. Everybody runs.'],
  nemesis:['I think about beating you when I tie my shoes.'],
  big:['Big match. Same rules. Work, work, work.'],
  hot:['{n} straight wins. Good. I like a real test.'],
  cold:['Bad run? Get up. Everyone gets up.'],
  aLost:['{score}. You earned it. We train at six.','Well played. I hate saying that.'],
  aLostBig:['{score}. No excuses. Not one.'],
  aWon:['{score}. That is what hard work looks like.','Good fight. We ran more.'],
  aWonBig:['{score}. My team never eased off. Be proud you kept going.'],
  aDrew:['{score}. One point. One more thing to fix.'],
  aWho:['{who} was too quick for us. I respect that.'],
  aEx:['{who}. I trained him well. Too well.']},
 joke:{
  first:['Knock knock. Who’s there? {us}. Get used to it!','Nice to meet you! Do you like chickens? Never mind.'],
  won:['{score} to you last time. I laughed so hard I cried. Mostly cried.','You beat us {score}. My mom says it was the referee.'],
  wonBig:['{score}! I thought the scoreboard was broken!'],
  lost:['We won {score}! I still have confetti in my shoes.','{score} last time. Want to hear it again? {score}!'],
  lostBig:['{score}! I told my dog. He did a little dance.'],
  drew:['{score}. A draw is like a sandwich with no filling.'],
  who:['Can {who} please play with his shoes tied together today?'],
  runYou:['You beat me {n} times in a row. I am starting to take the hint.'],
  runMe:['{n} in a row for us! What do you call that? A joke with a good ending.'],
  bought:['You bought {who}! Does he still hide the snacks?'],
  sold:['{who} says hi! He also says our snacks are better.'],
  derby:['It’s derby day! I wore my lucky socks. Both of them!'],
  nemesis:['My best enemy! I made you a card. It says boo.'],
  big:['Big match! My knees are playing the drums.'],
  hot:['{n} wins in a row? Save some for the rest of us!'],
  cold:['Rough run? Here is a joke. Your midfield. Kidding! Kidding!'],
  aLost:['{score}! Well, my bus is faster than yours.','You win. Can I at least keep the ball?'],
  aLostBig:['{score}! I am going to live in a cave now.'],
  aWon:['{score}! I did a cartwheel. Then I needed help.','We won! Quick, everybody look surprised!'],
  aWonBig:['{score}! Pinch me. Not that hard!'],
  aDrew:['{score}. Nobody wins, nobody cries. Who wants pizza?'],
  aWho:['{who} scored so much that I clapped by accident.'],
  aEx:['{who} scored against us! I knew he was cheeky.']},
 prof:{
  first:['I have forty pages on {club}. Page one says: be careful.','Hello. I have already drawn your first three passes.'],
  won:['You won {score}. I found the mistake at minute one.','{score} last time. An interesting result. I have a new plan.'],
  wonBig:['{score}. I needed a second notebook for that one.'],
  lost:['We won {score}. The numbers say it can happen again.','{score} last time. You left a gap on the left. Did you fix it?'],
  lostBig:['{score}. Even my own chart did not believe it.'],
  drew:['{score}. A perfect balance. Let us break it.'],
  who:['{who} was the answer last time. Today I changed the question.'],
  runYou:['{n} losses to you. That is no longer luck. That is data.'],
  runMe:['{n} wins over you. A pattern. I enjoy patterns.'],
  bought:['{who} now plays for you. I know which way he turns.'],
  sold:['{who} fits our system very well. Thank you.'],
  derby:['In a derby, plans last ten minutes. So I made twelve.'],
  nemesis:['Nobody has cost me more sleep, or more pencils.'],
  big:['One match decides a lot. I checked everything twice.'],
  hot:['{n} wins in a row. Every streak has a last page.'],
  cold:['Your results dipped. Your passing did not. Be patient.'],
  aLost:['{score}. You solved us. Well done.','A fair result. I will write it down in red.'],
  aLostBig:['{score}. I have run out of red ink.'],
  aWon:['{score}. Just as I drew it. Almost.','The plan worked. You made it hard, though.'],
  aWonBig:['{score}. Better than the plan. I must check the plan.'],
  aDrew:['{score}. Two good ideas met in the middle.'],
  aWho:['{who} is not in my book. I will add a chapter.'],
  aEx:['{who} knew our plan. I taught him to read it.']},
 grump:{
  first:['Hmph. {club}. Never heard of you. Get off my grass.','You look cheerful. That will change.'],
  won:['You beat us {score}. The sun was in our eyes.','{score}. I am still not over it. Do not ask.'],
  wonBig:['{score}. We do not talk about that match.'],
  lost:['We won {score}. I nearly enjoyed it.','{score} to us. It should have been more.'],
  lostBig:['{score}. I smiled. Once. It hurt.'],
  drew:['{score}. A draw. I hate draws. I hate most things.'],
  who:['Keep that {who} away from my goal.'],
  runYou:['{n} losses to you. My tea has gone cold {n} times.'],
  runMe:['{n} wins against you. I have no complaints. Strange.'],
  bought:['You took {who}. I told him to wear a coat.'],
  sold:['{who} is mine now. He talks too much. Good player.'],
  derby:['Derby day. Too loud. Let us get on with it.'],
  nemesis:['You again. Of course it is you again.'],
  big:['Everyone says big match. It is a ball and some grass.'],
  hot:['{n} wins in a row? I will put a stop to that.'],
  cold:['You look sad. Good. Now you know how I feel.'],
  aLost:['{score}. Hmph. You were better. Do not tell anyone.','Fine. You won. Close the door on your way out.'],
  aLostBig:['{score}. I am going home. Turn the lights off.'],
  aWon:['{score}. Good. I can have my soup in peace.','We won. That was my happy face.'],
  aWonBig:['{score}. I may hum on the bus.'],
  aDrew:['{score}. All that running for one point.'],
  aWho:['{who} is a pest. I would sign him tomorrow.'],
  aEx:['{who}. Scored against his old boss. No manners.']},
 kind:{
  first:['Welcome, {club}. May the best team win. I hope it is us.','A pleasure to meet you. Your fans sing beautifully.'],
  won:['You were wonderful last time. {score}. We have worked hard since.','{score} to you. I told my team to learn from it.'],
  wonBig:['{score}. You played like a dream that day.'],
  lost:['We were lucky last time. {score}. You will want this one.','{score} for us last time. You never gave up. I noticed.'],
  lostBig:['{score} was a harsh score. You are better than that.'],
  drew:['{score} last time. I could watch that match again.'],
  who:['Your {who} is a joy to watch. A little less joy today, please.'],
  runYou:['{n} wins over us! My team begs you to be kind.'],
  runMe:['{n} in a row for us. I sense your day is coming.'],
  bought:['Please look after {who}. He likes an early night.'],
  sold:['{who} speaks very well of you. He is happy here.'],
  derby:['The whole town is here. Let us give them a good one.'],
  nemesis:['Every good story needs a rival. I am glad mine is you.'],
  big:['A day to remember, whatever happens. Good luck.'],
  hot:['{n} wins in a row. What a time to be a {club} fan!'],
  cold:['Everyone has a tough spell. Chin up, friend.'],
  aLost:['{score}. You deserved it. Enjoy tonight.','Well played. Tell your team I said so.'],
  aLostBig:['{score}. I should have bought a ticket. Superb!'],
  aWon:['{score}. Do not be hard on them. They gave everything.','We had the luck today. See you next time.'],
  aWonBig:['{score}. Keep your heads up. Tomorrow is a new day.'],
  aDrew:['{score}. A fair result and a fine match.'],
  aWho:['{who} was magic today. I clapped. I could not help it.'],
  aEx:['{who} scored, then said sorry to me. What a good lad.']},
 dream:{
  first:['I dreamed about this match. There was a dog. We won.','{club}. A good sound. Like rain on a roof.'],
  won:['You won {score}. The ball chose you that day.','{score}. I went for a long walk. Now I am ready.'],
  wonBig:['{score}. Even the birds went quiet.'],
  lost:['{score} for us. The wind was kind. Will it be again?','Last time was {score}. I still hear the crowd.'],
  lostBig:['{score}. Some days the goal is as big as the sky.'],
  drew:['{score}. Like the sun and moon sharing the sky.'],
  who:['{who} moves like water. Today we brought a dam.'],
  runYou:['{n} losses to you. Every tide turns.'],
  runMe:['{n} wins. The river knows the way now.'],
  bought:['{who} left us. We planted a tree for him.'],
  sold:['{who} found a new home with us. He smiles more.'],
  derby:['Two halves of one town. One ball. Beautiful.'],
  nemesis:['You are the storm I keep walking into.'],
  big:['Breathe in. Breathe out. Now we play.'],
  hot:['{n} wins. You are riding a tall wave.'],
  cold:['After rain, the grass is greenest.'],
  aLost:['{score}. Today the river ran to you.','You played with open hearts. I saw it.'],
  aLostBig:['{score}. I will go and sit under a tree.'],
  aWon:['{score}. It felt like flying.','Quiet minds. Quick feet. Thank you for the match.'],
  aWonBig:['{score}. Did that really happen? Good.'],
  aDrew:['{score}. Neither of us fell. That is enough.'],
  aWho:['{who} danced through us. I forgot to be sad.'],
  aEx:['{who} scored. A leaf that fell far, and well.']}
};
const get=id=>book[id]||book[0];
function pickLine(id,key,data,salt=0){
 const list=say[get(id).mood][key];if(!list)return '';
 const text=list[Math.abs(salt)%list.length];
 return text.replace(/\{(\w+)\}/g,(_,k)=>data[k]??'')
}
/* rec is career.rivalries[id]. last.gf/ga are from your side. */
function before(id,rec,o={}){
 const last=rec?.last,n=(rec?.w||0)+(rec?.d||0)+(rec?.l||0),salt=o.salt||0;
 const hi=last?Math.max(last.gf,last.ga):0,lo=last?Math.min(last.gf,last.ga):0;
 const data={club:profile.name,us:rivals[id].name,score:hi+'–'+lo,who:'',n:Math.abs(rec?.run||0)};
 const key=(k,x)=>pickLine(id,k,{...data,...x},salt);
 if(o.bought)return key('bought',{who:o.bought});
 if(o.sold)return key('sold',{who:o.sold});
 if(o.nemesis&&salt%3!==1)return key('nemesis');
 if(o.big&&salt%2)return key('big');
 if(o.derby&&(!n||salt%3===0))return key('derby');
 if(!n)return o.big?key('big'):key('first');
 if((rec.run||0)>=2&&salt%2)return key('runYou');
 if((rec.run||0)<=-2&&salt%2)return key('runMe');
 if(last){
  if(last.gf>last.ga&&last.who&&salt%3===2)return key('who',{who:last.who});
  const d=last.gf-last.ga;
  return key(d>=3?'wonBig':d>0||last.won?'won':d<=-3?'lostBig':d<0||last.lost?'lost':'drew')
 }
 if(o.streak>=3)return key('hot',{n:o.streak});
 if(o.streak<=-3)return key('cold');
 // Results from before managers were in the game: only the totals are known.
 return rec.w>rec.l?key('hot',{n:Math.max(2,rec.w)}):o.derby?key('derby'):key('big')
}
function after(id,{gf,ga,won,draw,who,ex,salt=0}){
 const data={club:profile.name,us:rivals[id].name,score:Math.max(gf,ga)+'–'+Math.min(gf,ga)},key=(k,x)=>pickLine(id,k,{...data,...x},salt);
 if(ex)return key('aEx',{who:ex});
 if(won&&who&&salt%2)return key('aWho',{who});
 if(draw)return key('aDrew');
 return won?key(gf-ga>=3?'aLostBig':'aLost'):key(ga-gf>=3?'aWonBig':'aWon')
}
/* Portraits: a cut-out head from the sheet, and clothes drawn here so they always carry the club's own colors. */
const shade=(hex,k)=>'#'+[1,3,5].map(i=>{const v=parseInt(hex.slice(i,i+2),16);return Math.round(k<0?v*(1+k):v+(255-v)*k).toString(16).padStart(2,'0')}).join('');
const lum=hex=>{const v=i=>parseInt(hex.slice(i,i+2),16);return v(1)*.3+v(3)*.59+v(5)*.11};
let serial=0;
const sheets={m:['managers',7,6,320],c:['cast',4,3,520]};
function bust({sheet='m',cell=0,wear='track',specs=0,kit,label='',flip=false}){
 const [file,cols,rowsN,S]=sheets[sheet],n='b'+(++serial),x=cell%cols*S,y=Math.floor(cell/cols)*S;
 const p=kit.primary,q=contrast(kit.secondary,p)<90?(lum(p)>120?'#152235':'#f3f7fb'):kit.secondary;
 const dark=lum(p)<150?shade(p,-.35):shade(p,-.5);
 const body='M100 146C86 146 80 135 74 131C58 141 30 146 17 158C7 168 3 190 0 226H200C197 190 193 168 183 158C170 146 142 141 126 131C120 135 114 146 100 146Z';
 const folds='<path d="M34 226C36 200 32 184 26 172M166 226C164 200 168 184 174 172M62 226C64 206 58 190 48 178M138 226C136 206 142 190 152 178" stroke="#000" stroke-opacity=".16" stroke-width="3" fill="none" stroke-linecap="round"/>';
 const light='<path d="'+body+'" fill="url(#'+n+'l)"/><path d="'+body+'" fill="url(#'+n+'d)"/>';
 let front,back;
 if(wear==='suit'){
  const cloth=lum(p)<70?shade(p,.04):'#1b2434';
  back='<path d="M70 124Q100 104 130 124L128 146H72Z" fill="#dfe6ee"/>';
  front='<path d="M74 129L100 158 126 129 131 138 116 226H84L69 138Z" fill="#eef2f7"/><path d="M94 151H106L103.5 162 110 226H90L96.5 162Z" fill="'+p+'"/><path d="M96 163L104 162 108 180 92 194Z" fill="'+q+'" opacity=".85"/><path d="M91 207L109 193 110 203 91 218Z" fill="'+q+'" opacity=".85"/><path d="M94 151H106L103.5 162H96.5Z" fill="#0003"/>'+
   '<path d="M73 128L100 153 89 170 67 139Z" fill="#fff" stroke="#0002" stroke-width=".8"/><path d="M127 128L100 153 111 170 133 139Z" fill="#e6ebf2" stroke="#0002" stroke-width=".8"/>'+
   '<path d="M71 132C52 143 28 147 17 158C7 168 3 190 0 226H88L98 196Z" fill="'+cloth+'"/><path d="M129 132C148 143 172 147 183 158C193 168 197 190 200 226H112L102 196Z" fill="'+cloth+'"/>'+
   '<path d="M71 132L98 197 91 212 58 178 70 170 56 159Z" fill="'+shade(cloth,.1)+'" stroke="#0005" stroke-width="1"/><path d="M129 132L102 197 109 212 142 178 130 170 144 159Z" fill="'+shade(cloth,.07)+'" stroke="#0005" stroke-width="1"/><circle cx="135" cy="166" r="3.4" fill="'+q+'" stroke="'+p+'" stroke-width="1.6"/>'+folds
 }else if(wear==='coat'){
  const cloth=lum(p)<90?shade(p,-.25):'#18222f';
  back='<path d="M58 128Q100 92 142 128L140 150H60Z" fill="'+shade(cloth,-.3)+'"/>';
  const stripe=(d,w)=>'<path d="'+d+'" fill="none" stroke="'+p+'" stroke-width="'+w+'" stroke-linecap="butt"/>'+'<path d="'+d+'" fill="none" stroke="'+q+'" stroke-width="'+w+'" stroke-dasharray="7 9"/>';
  front='<path d="'+body+'" fill="'+cloth+'"/><path d="M20 176Q60 188 98 184M180 176Q140 188 102 184M10 200Q56 212 98 207M190 200Q144 212 102 207" stroke="#0007" stroke-width="2.2" fill="none"/><path d="M22 179Q60 191 98 187M178 179Q140 191 102 187" stroke="#fff" stroke-opacity=".08" stroke-width="2" fill="none"/>'+
   '<path d="M100 172V226" stroke="#0009" stroke-width="3"/>'+stripe('M106 150Q112 178 108 219',19)+stripe('M68 137Q100 168 132 137',20)+'<path d="M64 146Q100 180 136 146L133 151Q100 186 67 151Z" fill="#0004"/>'+folds
 }else if(wear==='track'){
  back='<path d="M66 124Q100 100 134 124L131 150H69Z" fill="'+shade(p,-.55)+'"/>';
  front='<path d="'+body+'" fill="'+p+'"/><path d="M17 158C30 146 50 143 65 135L68 143C54 151 38 154 24 168ZM183 158C170 146 150 143 135 135L132 143C146 151 162 154 176 168Z" fill="'+q+'"/><path d="M68 128Q100 178 132 128L132 150 100 168 68 150Z" fill="'+shade(p,-.6)+'"/>'+
   '<path d="M72 126C70 137 74 150 99 160V175C78 168 64 154 64 134Z" fill="'+dark+'"/><path d="M128 126C130 137 126 150 101 160V175C122 168 136 154 136 134Z" fill="'+shade(dark,-.18)+'"/><path d="M72 127C71 138 76 150 100 160C124 150 129 138 128 127" fill="none" stroke="'+q+'" stroke-width="2"/>'+
   '<path d="M100 160V226" stroke="#0008" stroke-width="3.4"/><path d="M100 160V226" stroke="#fff" stroke-opacity=".5" stroke-width="1" stroke-dasharray="2 2"/>'+folds+'<g transform="translate(127 178) scale(.4)"><path d="M3 10 30 2 57 10 54 36Q51 48 30 62Q8 48 6 36Z" fill="'+q+'"/><path d="M10 15 30 9 50 15 47 34Q45 44 30 54Q15 44 13 34Z" fill="'+dark+'"/></g>'
 }else{ // a playing shirt
  const cut='<clipPath id="'+n+'c"><path d="'+body+'"/></clipPath>',s='fill="'+kit.secondary+'"';
  const art={stripes:[22,58,94,130,166].map(v=>'<path '+s+' d="M'+(v-7)+' 120h18v110h-18z"/>').join(''),pinstripes:[14,34,54,74,94,114,134,154,174].map(v=>'<path '+s+' d="M'+v+' 120h4v110h-4z"/>').join(''),hoops:'<path '+s+' d="M0 158h200v15H0ZM0 190h200v15H0Z"/>',band:'<path '+s+' d="M0 178h200v28H0Z"/>',sash:'<path '+s+' d="M20 130L62 130 190 226 140 226Z"/>',halves:'<path '+s+' d="M100 120H200V226H100Z"/>',
   checks:[0,1,2,3,4].map(i=>'<path '+s+' d="M'+(i*44-4)+' 134h22v22h-22zM'+(i*44+18)+' 156h22v22h-22zM'+(i*44-4)+' 178h22v22h-22zM'+(i*44+18)+' 200h22v26h-22z"/>').join(''),chevron:'<path '+s+' d="M0 160L100 200 200 160V178L100 220 0 178Z"/>',gradient:'<path fill="url(#'+n+'g)" d="M0 120H200V226H0Z"/>',lightning:'<path '+s+' d="M112 150L78 192H98L88 226 128 182H106L120 150Z"/>',aurora:'<path fill="'+kit.secondary+'" opacity=".8" d="M0 226L50 170 92 214 130 166 200 226Z"/>',geometry:'<path '+s+' d="M40 140L200 200V214L30 158Z"/>'}[kit.pattern]||'';
  back='<path d="M70 126Q100 106 130 126L128 148H72Z" fill="'+shade(p,-.5)+'"/>';
  front=cut+'<path d="'+body+'" fill="'+p+'"/><g clip-path="url(#'+n+'c)">'+art+'</g><path d="M72 131C76 150 88 158 100 158C112 158 124 150 128 131" fill="none" stroke="'+q+'" stroke-width="7"/><path d="M44 146Q50 168 40 190M156 146Q150 168 160 190" stroke="#0003" stroke-width="2" fill="none"/>'+folds+
   '<g transform="translate(126 170) scale(.42)"><path d="M3 10 30 2 57 10 54 36Q51 48 30 62Q8 48 6 36Z" fill="'+q+'"/><path d="M10 15 30 9 50 15 47 34Q45 44 30 54Q15 44 13 34Z" fill="'+shade(p,-.45)+'"/><path d="M33 15L20 35H29L26 48 41 28H31Z" fill="'+q+'"/></g>'
 }
 const frames=specs?'<g fill="#ffffff14" stroke="#1b2029" stroke-width="1.9"><rect x="71.5" y="63" width="24" height="16.5" rx="7"/><rect x="104.5" y="63" width="24" height="16.5" rx="7"/><path d="M95.5 69Q100 66 104.5 69M71.5 68L65 66.5M128.5 68L135 66.5" fill="none"/></g><path d="M75 66L81 65 77 77ZM108 66L114 65 110 77Z" fill="#fff" opacity=".16"/>':'';
 return '<svg class="bust" viewBox="0 0 200 226" '+(label?'role="img" aria-label="'+esc(label)+'"':'aria-hidden="true"')+(flip?' style="transform:scaleX(-1)"':'')+'><defs><linearGradient id="'+n+'l" x1="0" y1="0" x2="1" y2=".35"><stop stop-color="#fff" stop-opacity=".2"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient><linearGradient id="'+n+'d" x2="0" y2="1"><stop offset=".25" stop-opacity="0"/><stop offset="1" stop-opacity=".4"/></linearGradient><linearGradient id="'+n+'g" x2="0" y2="1"><stop stop-color="'+p+'"/><stop offset="1" stop-color="'+kit.secondary+'"/></linearGradient><radialGradient id="'+n+'n" cx=".5" cy="0" r=".8"><stop stop-opacity=".55"/><stop offset="1" stop-opacity="0"/></radialGradient></defs>'+
  back+'<svg x="22" y="-3" width="156" height="156" viewBox="'+x+' '+y+' '+S+' '+S+'"><image href="assets/'+file+'.webp" width="'+cols*S+'" height="'+rowsN*S+'"/></svg>'+frames+
  '<path d="M76 118Q100 138 124 118L126 146Q100 160 74 146Z" fill="url(#'+n+'n)"/>'+front+light+'</svg>'
}
const portrait=(id,cls='')=>{const m=get(id),k=rivals[id]||rivals[0];return '<span class="mgr '+cls+'" style="--club:'+k.primary+';--club2:'+k.secondary+'">'+bust({cell:m.id,wear:m.wear,specs:m.specs,kit:k,label:m.name})+'</span>'};
window.SCManagers={book,get,moods,plans,before,after,bust,portrait,plan:id=>plans[get(id).style],mood:id=>moods[get(id).mood]};
})();
