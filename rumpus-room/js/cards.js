/* Rumpus Room: playing cards and a die, shared by the card and dice games. */
(() => {
'use strict';
const G = window.G, h = G.h;
const RANK = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], SUIT = ['♠\uFE0E', '♥\uFE0E', '♦\uFE0E', '♣\uFE0E'], SUITNAME = ['Spades', 'Hearts', 'Diamonds', 'Clubs'];
const RANKNAME = ['', 'Ace', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Jack', 'Queen', 'King'], PLURAL = ['', 'Aces', '2s', '3s', '4s', '5s', '6s', '7s', '8s', '9s', '10s', 'Jacks', 'Queens', 'Kings'];
G.cards = {
  RANK, SUIT, SUITNAME, RANKNAME, PLURAL,
  /* a shuffled deck: each card is { r: 1 to 13, s: 0 to 3 }. top is the highest rank to include. */
  deck: (top = 13) => G.shuffle(G.range(top * 4, i => ({ r: i % top + 1, s: Math.floor(i / top) }))),
  name: cd => RANKNAME[cd.r] + ' of ' + SUITNAME[cd.s],
  /* a card to show on screen. up = false shows its back. */
  el: (cd, up = true, cls = '') => h('span.card' + (up && cd ? (cd.s === 1 || cd.s === 2 ? '.red' : '') : '.down') + (cls ? '.' + cls : ''), up && cd ? { 'aria-label': G.cards.name(cd) } : { 'aria-label': 'Card face down' }, up && cd ? [h('b', RANK[cd.r]), h('i', SUIT[cd.s])] : null),
  /* a die face showing v (1 to 6) */
  die: v => h('span.die', { 'data-v': v, role: 'img', 'aria-label': 'Die showing ' + v }, G.range(9, () => h('i')))
};
})();
