/* Wordlighter: the markers kids collect, the marker pals, and the prize road that unlocks them. */
(() => {
'use strict';
const W = window.W, h = W.h, K = W.INK;
/* x = the look of the ink, c = the colors it takes turns with, v = its voice, f = what flies off it, lite = needs white letters on top */
const M = W.markers = [
  { id: 'fruit', n: 'Fruit Punch', s: 'Smells like cherry, lemon and grape', x: '', v: 'marker', f: 'star', c: ['#FF9CBD', '#FFDC5C', '#96E68E', '#86CCFF', '#CDA9FF', '#FFB876'] },
  { id: 'dots', n: 'Polka Pop', s: 'Smells like popcorn and confetti', x: 't-dots', v: 'bubble', f: 'dot', c: ['#FF9F9F', '#8CD8FF', '#FFD45E', '#B9A4FF', '#8EE6B0', '#FFA9DC'] },
  { id: 'candy', n: 'Candy Stripe', s: 'Smells like peppermint', x: 't-stripe', v: 'bell', f: 'star', c: ['#FF8D99', '#7FDDB0', '#FF97CB', '#86BEFF', '#FFB070', '#C39BFF'] },
  { id: 'gum', n: 'Bubble Gum', s: 'Smells like gum stuck under a desk', x: 't-bubble', v: 'bubble', f: 'bubble', c: ['#FF9CCF', '#FFB0E2', '#F7A0F0', '#FFA8BF', '#E9A8FF', '#FF98B8'] },
  { id: 'slime', n: 'Slime Time', s: 'Smells like swamp water and pickles', x: 't-slime', v: 'bubble', f: 'bubble', c: ['#A9E34F', '#8EE07A', '#C9EE5C', '#84DDA0', '#B8E86A', '#9BE35F'] },
  { id: 'rainbow', n: 'Rainbow Ribbon', s: 'Smells like every fruit at once', x: 't-rainbow', v: 'bell', f: 'star', c: ['#FFC46B', '#9CEB92', '#8AD4FF', '#FF9FD6', '#FFF07A', '#C2A6FF'] },
  { id: 'pixel', n: 'Pixel Power', s: 'Smells like a brand new game', x: 't-pixel', v: 'chip', f: 'pixel', c: ['#7FE08A', '#6FC7FF', '#FFB457', '#FF8FB8', '#C6A2FF', '#FFE05A'] },
  { id: 'ice', n: 'Ice Pop', s: 'Smells like blue raspberry', x: 't-ice', v: 'glass', f: 'flake', c: ['#8FDDFF', '#A9C9FF', '#8FF0EC', '#B6D9FF', '#A2E6FF', '#C3CFFF'] },
  { id: 'bee', n: 'Busy Bee', s: 'Smells like honey and buttercups', x: 't-bee', v: 'pluck', f: 'dot', c: ['#FFD84A', '#FFC94A', '#FFE26A', '#FFD060', '#FFDF50', '#FFC65C'] },
  { id: 'melon', n: 'Watermelon', s: 'Smells like a summer picnic', x: 't-melon', v: 'pluck', f: 'dot', c: ['#FF8DA1', '#3FAE5A', '#FF8DA1', '#FFB3C0', '#FF8DA1', '#7FD48F'] },
  { id: 'zig', n: 'Zig Zag', s: 'Smells like sneakers that squeak', x: 't-zig', v: 'drum', f: 'bit', c: ['#FF9E7A', '#7FD0FF', '#C5A6FF', '#FFD75E', '#8CE5A8', '#FF9DC8'] },
  { id: 'lava', n: 'Lava Flow', s: 'Smells like a burnt marshmallow', x: 't-lava', v: 'drum', f: 'flame', c: ['#FF7A45', '#FFB03A', '#FF6B4A', '#FFC93A', '#FF9A3D', '#FF7A45'] },
  { id: 'tail', n: 'Mermaid Tail', s: 'Smells like salt water taffy', x: 't-scales', v: 'bubble', f: 'bubble', c: ['#6FDCD0', '#B79CFF', '#7FC8FF', '#7FE6BE', '#F2A0E0', '#8FD8F0'] },
  { id: 'choco', n: 'Choco Chip', s: 'Smells like warm cookies', x: 't-choco', v: 'drum', f: 'dot', c: ['#F0C48A', '#E8B878', '#F0C48A', '#F5D3A2', '#EBBC80', '#F0C48A'] },
  { id: 'hearts', n: 'Sweet Hearts', s: 'Smells like strawberry milk', x: 't-hearts', v: 'bell', f: 'heart', c: ['#FF93B0', '#FFA6D6', '#FF9A9A', '#E8A0FF', '#FFB08F', '#FF8FC4'] },
  { id: 'camo', n: 'Sneaky Camo', s: 'Smells like pine trees and mud', x: 't-camo', v: 'pluck', f: 'bit', c: ['#B9CF86', '#C9D69A', '#A9C888', '#D3CF98', '#B4D09A', '#C4C98A'] },
  { id: 'nap', n: 'Cat Nap', s: 'Smells like warm laundry', x: 't-paws', v: 'meow', f: 'heart', c: ['#FFB26B', '#C9B8F5', '#FFA0A8', '#9FD0F5', '#F5C56B', '#B5DD9A'] },
  { id: 'galaxy', n: 'Galaxy Goo', s: 'Smells like stardust and grape', x: 't-galaxy', v: 'laser', f: 'star', lite: true, c: ['#5A35B0', '#3A4DB8', '#7A3FC0', '#5A35B0', '#3A4DB8', '#7A3FC0'] },
  { id: 'sock', n: 'Stinky Sock', s: 'Smells like gym class. Eww!', x: 't-sock', v: 'toot', f: 'bubble', c: ['#F4F4F6', '#F07A7A', '#7AA7F0', '#A8C84A', '#F4F4F6', '#7AA7F0'] },
  { id: 'neon', n: 'Neon Zap', s: 'Smells like lightning and lime', x: 't-glow', v: 'laser', f: 'star', c: ['#7DFF9E', '#FFF75E', '#FF9BF2', '#7DF4FF', '#FFBF66', '#CBFF6B'] },
  { id: 'pizza', n: 'Cheesy Pizza', s: 'Smells like Friday night', x: 't-pizza', v: 'drum', f: 'dot', c: ['#FFD76A', '#E8442F', '#FFD76A', '#6FBF4F', '#FFD76A', '#E8442F'] },
  { id: 'robot', n: 'Robot Oil', s: 'Smells like fresh batteries', x: 't-robot', v: 'chip', f: 'pixel', c: ['#8FE3E0', '#A8C8E8', '#9BE8C4', '#B4C4F0', '#8FD8F0', '#A8E8D8'] },
  { id: 'aurora', n: 'Northern Lights', s: 'Smells like snow and pine', x: 't-aurora', v: 'glass', f: 'flake', c: ['#8FF0C0', '#9BD8FF', '#C9A8FF', '#B8F59A', '#8FF0C0', '#9BD8FF'] },
  { id: 'sprinkle', n: 'Unicorn Sprinkle', s: 'Smells like cotton candy clouds', x: 't-sprinkle', v: 'bell', f: 'star', c: ['#FFC4E4', '#BFE4FF', '#FFF0A8', '#D9C4FF', '#C4F2D0', '#FFC4E4'] },
  { id: 'dragon', n: 'Dragon Breath', s: 'Smells like smoke and hot sauce', x: 't-dragon', v: 'drum', f: 'flame', c: ['#FF8A5C', '#FF6F6F', '#FFA24D', '#FF8A5C', '#FF6F6F', '#FFA24D'] },
  { id: 'disco', n: 'Disco Fever', s: 'Smells like roller rink nachos', x: 't-disco', v: 'pluck', f: 'star', c: ['#FF9FD6', '#FFE27A', '#9BE7FF', '#C9A8FF', '#FF9FD6', '#FFE27A'] },
  { id: 'gold', n: 'Solid Gold', s: 'Smells like buried treasure', x: 't-gold', v: 'bell', f: 'star', c: ['#FFC93A', '#FFD95C', '#FFC93A', '#F2A91E', '#FFD95C', '#FFC93A'] },
  { id: 'comet', n: 'Rainbow Comet', s: 'Smells like the end of the rainbow', x: 't-comet', v: 'glass', f: 'star', c: ['#FF9FD6', '#FFC46B', '#FFF07A', '#9CEB92', '#8AD4FF', '#C2A6FF'] },
];
W.mk = id => M.find(m => m.id === id) || M[0];

/* ---------- hats ---------- */
const HAT = {
  '': '',
  bow: '<path d="M50 24L24 10v28zM50 24l26-14v28z" fill="#FF4D94"/><circle cx="50" cy="24" r="8" fill="#D92C74"/>',
  cap: '<path d="M22 36C22 8 78 8 78 36z" fill="#2F7DF0"/><path d="M48 36h46c2-9-12-13-24-12z" fill="#1F5BC0"/><circle cx="50" cy="13" r="4.500" fill="#fff"/>',
  party: '<path d="M28 38L52-8 72 38z" fill="#8A54E8"/><path d="M36 24l28 8M43 10l17 6" stroke="#FFC61A" stroke-width="5"/><circle cx="52" cy="-8" r="7" fill="#FFC61A"/>',
  crown: '<path d="M20 38L16 6l18 14L50 0l16 20L84 6l-4 32z" fill="#FFC61A"/><circle cx="50" cy="28" r="4.500" fill="#F2453D" stroke-width="3"/><circle cx="33" cy="29" r="3.500" fill="#2F7DF0" stroke-width="3"/><circle cx="67" cy="29" r="3.500" fill="#2F7DF0" stroke-width="3"/>',
  flower: '<g transform="translate(66 22)"><g fill="#fff" stroke-width="3.500"><circle cx="0" cy="-11" r="8"/><circle cx="10.500" cy="-3" r="8"/><circle cx="6.500" cy="9" r="8"/><circle cx="-6.500" cy="9" r="8"/><circle cx="-10.500" cy="-3" r="8"/></g><circle r="6.500" fill="#FFC61A" stroke-width="3.500"/></g>',
  phones: '<path d="M16 62C10 4 90 4 84 62" stroke-width="9"/><rect x="7" y="50" width="17" height="28" rx="8" fill="#F2453D"/><rect x="76" y="50" width="17" height="28" rx="8" fill="#F2453D"/>',
  prop: '<path d="M22 38C22 12 78 12 78 38z" fill="#F2453D"/><path d="M50 14c-10 4-14 14-14 24h28c0-10-4-20-14-24z" fill="#FFC61A"/><path d="M50 14V4"/><path d="M50 4C38-6 22-2 20 4s18 4 30 0c12 4 28 6 30 0S62-6 50 4z" fill="#5BC4F5"/>',
  horn: '<path d="M40 38L50-10 62 38z" fill="#FFC61A"/><path d="M43 24l15 5M46 11l9 4" stroke-width="3.500"/><path d="M24 40c0-14 8-20 14-20 2 10-2 18-6 22zM76 40c0-14-8-20-14-20-2 10 2 18 6 22z" fill="#FFB3D1"/>',
  pirate: '<path d="M8 38Q50 18 92 38 88 2 50 0 12 2 8 38z" fill="#3A3357"/><circle cx="50" cy="15" r="6.500" fill="#fff" stroke="none"/><path d="M38 26l24 4M62 26l-24 4" stroke="#fff" stroke-width="4"/>',
  chef: '<path d="M26 40V24C10 20 14-4 32 0 38-12 62-12 68 0 86-4 90 20 74 24v16z" fill="#fff"/><path d="M26 32h48" stroke-width="3.500"/>',
  tophat: '<path d="M12 38h76" stroke-width="9"/><path d="M26 36V0c0-3 2-5 5-5h38c3 0 5 2 5 5v36z" fill="#4A4368"/><path d="M27 28h46" stroke="#F2453D" stroke-width="7" stroke-linecap="butt"/>',
  wizard: '<path d="M24 38L58-14 76 38z" fill="#4B3FC4"/><path d="M8 38q42 12 84 0-6-9-20-10H28Q14 29 8 38z" fill="#6A5CE8"/><path transform="translate(52 16) scale(.8)" d="M0-10l3 6.400 7 .9-5.100 4.800 1.300 6.900L0 5.600l-6.200 3.400 1.300-6.900L-10-2.700l7-.9z" fill="#FFC61A" stroke="none"/>',
  viking: '<path d="M20 38C20 8 80 8 80 38z" fill="#B9C2D6"/><path d="M20 38h60" stroke="#D0935A" stroke-width="8"/><path d="M22 26C6 26 2 12 6-4c6 10 14 14 22 18zM78 26c16 0 20-14 16-30-6 10-14 14-22 18z" fill="#FFF1D6"/>',
  space: '<circle cx="50" cy="58" r="45" fill="#BFE9FF" fill-opacity=".35" stroke="#fff" stroke-width="9"/><circle cx="50" cy="58" r="49.500"/><path d="M22 40q8-16 24-20" stroke="#fff" stroke-width="6"/><path d="M84 18V4"/><circle cx="84" cy="2" r="5" fill="#F2453D"/>',
};
const HN = W.hats = [['', 'No hat'], ['bow', 'Big bow'], ['cap', 'Ball cap'], ['flower', 'Daisy'], ['party', 'Party hat'], ['phones', 'Headphones'], ['prop', 'Propeller cap'], ['crown', 'Crown'], ['chef', 'Chef hat'], ['pirate', 'Pirate hat'], ['horn', 'Unicorn horn'], ['tophat', 'Top hat'], ['wizard', 'Wizard hat'], ['viking', 'Viking helmet'], ['space', 'Space helmet']];
const FREE = ['', 'bow', 'cap'];

/* ---------- faces ---------- */
const e2 = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K}" stroke="none"/><circle cx="${x + r * .35}" cy="${y - r * .4}" r="${r * .38}" fill="#fff" stroke="none"/>`;
const EYES = [
  () => e2(39, 62, 5.500) + e2(61, 62, 5.500),
  () => `<ellipse cx="38" cy="61" rx="9" ry="11" fill="#fff" stroke-width="3.500"/><ellipse cx="62" cy="61" rx="9" ry="11" fill="#fff" stroke-width="3.500"/>${e2(39, 63, 5.500)}${e2(61, 63, 5.500)}`,
  () => `<circle cx="37" cy="62" r="11" fill="#fff" stroke-width="4"/><circle cx="63" cy="62" r="11" fill="#fff" stroke-width="4"/><path d="M48 60q2-3 4 0" stroke-width="4"/>${e2(38, 63, 4.500)}${e2(62, 63, 4.500)}`,
  () => `${e2(39, 62, 6)}<path d="M54 63q7-7 14 0" stroke-width="4.500"/>`,
  () => `<circle cx="50" cy="61" r="15" fill="#fff" stroke-width="4"/>${e2(51, 62, 7)}`,
  () => `<path d="M24 54h52M27 55h20v8c0 9-20 9-20 0zM53 55h20v8c0 9-20 9-20 0z" fill="${K}" stroke-width="4"/><path d="M31 59l6 6M57 59l6 6" stroke="#fff" stroke-width="3"/>`,
  () => `${e2(39, 63, 5.500)}${e2(61, 63, 5.500)}<path d="M31 56l-5-4M34 53l-3-5M69 56l5-4M66 53l3-5" stroke-width="3.500"/>`,
  () => `<path d="M31 58h16M53 58h16" stroke-width="4"/><path d="M33 59c0 9 12 9 12 0zM55 59c0 9 12 9 12 0z" fill="${K}" stroke="none"/>`,
  () => `${e2(39, 62, 5.500)}${e2(61, 62, 5.500)}<path d="M26 74L12 70M26 80l-13 3M74 74l14-4M74 80l13 3" stroke-width="3"/><path d="M46 71h8l-4 5z" fill="#FF6FA8" stroke-width="2.500"/>`,
  () => `<path d="M39 52l3 6 6 1-4.500 4 1 6.500L39 66l-5.500 3.500 1-6.500L30 59l6-1zM61 52l3 6 6 1-4.500 4 1 6.500L61 66l-5.500 3.500 1-6.500L52 59l6-1z" fill="#FFC61A" stroke-width="3"/>`,
];
W.faces = EYES.length;
const MOUTH = { happy: '<path d="M40 78q10 9 20 0" stroke-width="4.200"/>', yay: '<path d="M38 77h24c0 9-5 15-12 15s-12-6-12-15z" fill="#7A1F45" stroke-width="4"/><path d="M43 87c4-4 10-4 14 0-2 3-4 5-7 5s-5-2-7-5z" fill="#FF6FA8" stroke="none"/>', oops: '<ellipse cx="50" cy="83" rx="5" ry="6" fill="#7A1F45" stroke-width="4"/>', sleep: '<path d="M44 82q6 4 12 0" stroke-width="4"/>' };
const ARMS = { happy: '<path d="M21 78C10 80 6 88 8 98M79 78c11 2 15 10 13 20"/>', yay: '<path d="M21 76C10 72 4 62 6 48M79 76c11-4 17-14 15-28"/>', oops: '<path d="M21 78C12 76 8 70 12 62M79 78c9-2 13-8 9-16"/>', sleep: '<path d="M21 80C12 84 10 92 14 100M79 80c9 4 11 12 7 20"/>' };
/* p = {mk, eyes, top, wall} */
W.pal = (p, mood = 'happy', size) => { const m = W.mk(p.mk), c = m.id === 'fruit' ? W.mix(p.wall || '#FFD93B', '#FF7A2F', .12) : m.c[0], hat = HAT[p.top] === undefined ? '' : p.top;
  const g = i => `<g fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${i}</g>`;
  const back = W.svg('0 0 100 124', g(`${ARMS[mood] || ARMS.happy}<path d="M38 118v3M62 118v3" stroke-width="11"/>${['', 'bow', 'flower', 'phones', 'space'].includes(hat) ? `<path d="M38 30V13c0-2 1-3 3-4l16-6c3-1 5 0 5 3v24z" fill="${W.mix(c, '#FFFFFF', .12)}"/><path d="M29 41l5-13h32l5 13z" fill="${W.mix(c, K, .3)}"/>` : ''}`));
  const eyes = mood === 'sleep' ? '<path d="M32 63q6 5 12 0M56 63q6 5 12 0" stroke-width="4.200"/>' : `<g class="lid">${EYES[p.eyes % EYES.length]()}</g>`;
  const front = W.svg('0 0 100 124', g(`${eyes}${p.eyes === 8 && mood === 'happy' ? '<path d="M42 79q4 5 8 0 4 5 8 0" stroke-width="3.500"/>' : MOUTH[mood] || MOUTH.happy}<circle cx="30" cy="76" r="4" fill="#FF6FA8" fill-opacity=".55" stroke="none"/><circle cx="70" cy="76" r="4" fill="#FF6FA8" fill-opacity=".55" stroke="none"/>${HAT[hat]}`));
  return h('div.pal', { cls: mood === 'yay' || mood === 'oops' ? mood : '', style: size ? `font-size:${size}px` : null, 'aria-hidden': 'true' }, back, h('div.bod.mk', { cls: m.x, style: `--c:${c}` }), front); };

/* a marker standing up, for the case and the road */
W.pen = (id, size) => { const m = W.mk(id), c = m.c[0]; return h('div.pen', { style: size ? `font-size:${size}px` : null, 'aria-hidden': 'true' }, h('div.nib', W.svg('0 0 100 95', `<g stroke="${K}" stroke-width="7" stroke-linejoin="round"><path d="M34 62V28c0-3 1-5 4-6l24-14c3-2 6 0 6 4v50z" fill="${W.mix(c, '#FFFFFF', .12)}"/><path d="M12 91l12-31h52l12 31z" fill="${W.mix(c, K, .3)}"/></g>`)), h('div.bar.mk', { cls: m.x, style: `--c:${c}` })); };
W.swipe = (id, k = 0, cls = '') => { const m = W.mk(id); return h('i.swipe.mk', { cls: m.x + ' ' + cls, style: `--c:${m.c[k % m.c.length]}` }); };

/* ---------- the prize road: a new marker or hat every few stars ---------- */
const road = []; { const mk = M.slice(1), hat = HN.filter(x => !FREE.includes(x[0])); let a = 0, b = 0; while (a < mk.length || b < hat.length) { if ((road.length % 3 === 2 && b < hat.length) || a >= mk.length) road.push({ k: 'hat', id: hat[b][0], n: hat[b++][1] }); else road.push({ k: 'mk', id: mk[a].id, n: mk[a++].n }); } }
W.road = road.map((x, i) => ({ ...x, need: Math.round(1 + 1.200 * (i + 1) + .13 * (i + 1) * (i + 1)) }));
W.prizes = p => W.road.filter(x => p.stars >= x.need);
W.nextPrize = p => W.road.find(x => p.stars < x.need) || null;
W.hasMk = (p, id) => id === 'fruit' || W.road.some(x => x.k === 'mk' && x.id === id && p.stars >= x.need);
W.hasHat = (p, id) => FREE.includes(id) || W.road.some(x => x.k === 'hat' && x.id === id && p.stars >= x.need);
W.walls = ['#FFD93B', '#FFB35C', '#FF9F92', '#FF9FCE', '#CBADFF', '#93CDFF', '#76E0DF', '#93EAB4', '#CDEB62', '#DCE3F2'];
})();
