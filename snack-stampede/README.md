# Snack Stampede

Race to catch the runaway snacks in a tiny bakery. One to four players, on iPhone, iPad or computer.

**Play:** https://jmstro.github.io/snack-stampede/

## Play together

1. On one device tap Create room and read out the five digits.
2. On the others tap Join room and type them in.
3. When everyone is in, the player with the crown taps Start round.

Tap snacks for 1 point and stars for 5. A purple bug freezes you for a moment. First tap wins each snack. Try for 100 points together in 45 seconds. New players can join between rounds.

The devices need internet to find each other, but don't have to be on the same WiFi. Solo play works offline after the first visit.

## How rooms work here

The original version kept rooms on a server. GitHub Pages can't run one, so the players' devices run the room themselves (`room.js`), with the same rules (`rules.js`). One device keeps the score and the others hold a copy. If it goes away, another takes over. Rooms expire after an hour.

## What leaves the device

Nothing, when playing solo. Playing together uses free public message relays (EMQX, HiveMQ and Mosquitto) so the devices can find each other, scrambled with a key made from the room code. Google and Cloudflare servers help the devices learn their own address. After that, taps go straight from device to device when the network allows it, and through the relays when it doesn't. There are no names and no chat. Anyone with the five digits can join, so only share them with people you want in the game.

## The files

- `game.js` is the game, `art.js` draws the characters and the bakery, and `style.css` is the look of the menus.
- `sw.js` saves the game on the device.
