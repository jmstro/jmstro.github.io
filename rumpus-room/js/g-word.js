/* Rumpus Room game: Word Guess (guess the letters before the balloons run out) */
(() => {
'use strict';
const G = window.G, h = G.h;
const WORDS = {
  Animals: 'cat dog pig cow hen fox owl bee ant bat duck frog goat lion bear deer crab seal wolf swan horse sheep tiger zebra whale shark snake mouse panda koala otter eagle camel monkey rabbit turtle parrot donkey spider lizard beaver dolphin giraffe penguin gorilla hamster octopus leopard peacock raccoon elephant kangaroo squirrel flamingo hedgehog butterfly crocodile alligator',
  Food: 'pie jam egg nut ham corn rice milk cake soup taco plum pear bread apple grape lemon peach pizza salad toast candy honey bacon cheese banana cookie carrot orange muffin noodle waffle butter cherry pancake popcorn pretzel sausage avocado burrito pumpkin sandwich broccoli cucumber spaghetti blueberry pineapple chocolate strawberry watermelon',
  Outside: 'sun sky mud bug log sea tree rain snow wind leaf rock sand moon star lake hill pond cloud river beach grass storm ocean plant field flower garden forest desert island meadow stream sunset rainbow thunder volcano weather seashell mountain waterfall lightning hurricane sunflower snowflake',
  Play: 'toy run tag hop ball kite game swim jump race bike doll swing slide skate catch chess dance puzzle soccer tennis hockey crayon marble blocks bowling scooter balloon cartoon drawing baseball football painting trampoline skateboard playground basketball gymnastics',
  Home: 'bed cup rug pan mop key door lamp sink sofa desk fork bowl soap chair table clock couch spoon shelf towel plate window pillow mirror closet garage carpet blanket kitchen bedroom curtain toaster bathroom backyard doorbell bookshelf staircase fireplace dishwasher' };
const BAND = { Easy: [3, 4], Medium: [5, 6], Hard: [7, 10] }, LIVES = 7, ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const pickWord = (cat, lv, not) => { const cats = cat === 'Mix' ? Object.keys(WORDS) : [cat], k = G.pick(cats), [lo, hi] = BAND[lv];
  const list = WORDS[k].split(' ').filter(w => w.length >= lo && w.length <= hi && !not.includes(w)); return { cat: k, word: (list.length ? G.pick(list) : G.pick(WORDS[k].split(' '))).toUpperCase() }; };
G.wordList = WORDS;
const BAL = ['#ff5a4f', '#ffc93c', '#3aa7ff', '#34c98a', '#ff72b6', '#ff9838', '#9b6bff'];
const sky = face => { const cx = 100, by = 118, b = G.range(LIVES, i => { const a = (-66 + i * 22) * Math.PI / 180, r = 78 - Math.abs(i - 3) * 3, x = cx + Math.sin(a) * r, y = by - Math.cos(a) * r - 6;
    return `<g class="bal" data-i="${i}"><path d="M${cx} ${by}L${x.toFixed(1)} ${(y + 15).toFixed(1)}" stroke="#1c1740" stroke-width="1.4" fill="none"/><g class="bal-b" style="transform-origin:${x.toFixed(1)}px ${y.toFixed(1)}px"><ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="13" ry="16" fill="${BAL[i]}" stroke="#1c1740" stroke-width="2.4"/><ellipse cx="${(x - 4.5).toFixed(1)}" cy="${(y - 6).toFixed(1)}" rx="3" ry="5" fill="#fff" opacity=".55"/></g></g>`; }).join('');
  return G.svg('0 0 200 180', `<g class="bunch">${b}<circle cx="${cx}" cy="${by + 17}" r="19" fill="var(--pc)" stroke="#1c1740" stroke-width="2.6"/><text x="${cx}" y="${by + 19}" text-anchor="middle" dominant-baseline="central" font-size="23">${face}</text></g>`, 'word-sky'); };

G.game({ id: 'word', name: 'Word Guess', blurb: 'Guess letters. Save the balloons.', tint: '#ff72b6', seats: [1, 2],
  options: [{ key: 'cat', label: 'Kind of word', def: 'Mix', when: f => f.seats === 1, choices: [['Mix', 'Mix'], ['Animals', 'Animals'], ['Food', 'Food'], ['Outside', 'Outside'], ['Play', 'Play'], ['Home', 'Home']] },
    { key: 'len', label: 'Words are', def: 'Easy', when: f => f.seats === 1, choices: [['Easy', 'Short'], ['Medium', 'Medium'], ['Hard', 'Long']] }],
  bestKey: o => 'word:' + ({ Easy: 'Short', Medium: 'Medium', Hard: 'Long' })[o.len], unit: v => v + (v === 1 ? ' word' : ' words') + ' in a row',
  how: ['There is a secret word. Tap a letter to guess it.', 'If the letter is in the word, it shows up. If not, one balloon pops.', 'Finish the word before all seven balloons pop.', 'With two players, one of you types a secret word and the other guesses. Then you swap.'],
  art: '<svg viewBox="0 0 120 84"><g stroke="#1c1740" stroke-width="3"><path d="M60 52L40 30M60 52V24M60 52l20-22" fill="none" stroke-width="1.8"/><ellipse cx="38" cy="22" rx="10" ry="12.5" fill="#ffc93c"/><ellipse cx="60" cy="16" rx="10" ry="12.5" fill="#3aa7ff"/><ellipse cx="82" cy="22" rx="10" ry="12.5" fill="#34c98a"/></g><g fill="#fff8ea" stroke="#1c1740" stroke-width="3"><rect x="17" y="56" width="19" height="21" rx="5"/><rect x="40" y="56" width="19" height="21" rx="5"/><rect x="63" y="56" width="19" height="21" rx="5"/><rect x="86" y="56" width="19" height="21" rx="5"/></g><g font-family="Fredoka, sans-serif" font-weight="700" font-size="15" fill="#1c1740" text-anchor="middle"><text x="26.5" y="72">C</text><text x="72.5" y="72">T</text></g></svg>',
  start(c) { const two = c.players.length === 2, setter = two ? c.round % 2 : -1, guesser = two ? 1 - setter : 0, used = []; let streak = 0;
    const keys = (onKey, extra) => h('div.word-keys', ABC.map(L => h('button.key', { type: 'button', 'data-l': L, onclick: e => onKey(L, e.currentTarget) }, L)), extra);
    /* the guessing part */
    const round = (word, cat) => { let lives = LIVES, done = false; const got = new Set(), p = c.players[guesser];
      const view = sky(p.face); view.style.setProperty('--pc', p.hex);
      const slots = h('div.word-slots', { 'aria-label': 'The secret word has ' + word.length + ' letters' }, word.split('').map(() => h('span.slot')));
      const note = h('p.word-note');
      const tell = () => { note.textContent = (cat ? cat + '  ·  ' : '') + lives + (lives === 1 ? ' balloon left' : ' balloons left'); view.style.setProperty('--sink', (LIVES - lives)); };
      const finish = won => { done = true; c.turn(-1); word.split('').forEach((L, i) => { if (!slots.children[i].textContent) { slots.children[i].textContent = L; slots.children[i].classList.add('missed'); } });
        if (two) return c.after(1500, () => c.end({ winner: won ? guesser : setter, sub: 'The word was ' + word + '.' }));
        if (won) { streak++; c.score(0, streak); G.sfx('win'); c.say('You got it!'); used.push(word.toLowerCase()); c.after(1500, solo); }
        else c.after(1500, () => c.end({ score: streak, lost: true, title: 'The word was ' + word, sub: 'You solved ' + streak + (streak === 1 ? ' word' : ' words') + ' in a row.' })); };
      const onKey = (L, el) => { if (done || el.disabled) return; el.disabled = true;
        if (word.includes(L)) { got.add(L); el.classList.add('hit'); G.sfx('good'); word.split('').forEach((x, i) => { if (x === L) { slots.children[i].textContent = L; slots.children[i].classList.add('pop'); } });
          if (word.split('').every(x => got.has(x))) { view.classList.add('fly'); finish(true); } }
        else { el.classList.add('miss'); lives--; G.sfx('pop'); const b = view.querySelector('.bal[data-i="' + [3, 2, 4, 1, 5, 0, 6][LIVES - lives - 1] + '"]'); if (b) b.classList.add('popped'); tell();
          if (!lives) { view.classList.add('fall'); G.sfx('lose'); finish(false); } } };
      c.stage.replaceChildren(h('div.word', view, slots, note, keys(onKey))); tell(); c.turn(guesser); c.say(two ? p.name + ', guess a letter.' : 'Guess a letter.'); };
    const solo = () => { const w = pickWord(c.opts.cat, c.opts.len, used); round(w.word, w.cat); };
    /* two players: one types the secret word first */
    const secret = () => { let w = ''; const a = c.players[setter], b = c.players[guesser];
      const out = h('div.word-slots.typing'), ok = h('button.btn.go.big', { type: 'button', disabled: true, onclick: () => { G.sfx('good'); round(w, ''); } }, 'Hide it and start');
      const paint = () => { out.replaceChildren(...(w ? w.split('').map(L => h('span.slot', L)) : [h('span.slot.ghost', '?'), h('span.slot.ghost', '?'), h('span.slot.ghost', '?')])); ok.disabled = w.length < 3; };
      const del = h('button.key.wide', { type: 'button', 'aria-label': 'Erase the last letter', onclick: () => { w = w.slice(0, -1); G.sfx('tap'); paint(); } }, '⌫');
      c.stage.replaceChildren(h('div.word.secret', h('p.word-ask', h('b', a.name), ', type a secret word with 3 to 10 letters.'), h('p.word-peek', b.name + ', no peeking!'), out, keys(L => { if (w.length < 10) { w += L; G.sfx('tap'); paint(); } }, del), ok));
      paint(); c.turn(setter); c.say(''); };
    c.fit((W, H) => ({ a: W / H })); if (two) secret(); else { c.score(0, 0); solo(); } } });
})();
