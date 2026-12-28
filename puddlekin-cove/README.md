# Puddlekin Cove

Hatch, care for and dress up island pets, explore, play games and decorate a home. For iPad, iPhone and computer.

**Play:** https://jmstro.github.io/puddlekin-cove/

## Put it on an iPad

1. Open the link in Safari.
2. Tap Share, then Add to Home Screen.
3. Open it from its new picture and start your pet there. Safari and the Home Screen app keep separate saves.

Leave it open for a minute the first time. After that, solo play works offline. Settings says when it is ready.

## Play together

1. On one device tap Family, then Make a room.
2. On the others tap Family, type the six numbers and tap Join room.

Up to four can play. The devices need internet, but don't have to be on the same WiFi.

## How rooms work here

The original version kept rooms on a server. GitHub Pages can't run one, so the players' devices run the room themselves (`radio.js`), with the same rules (`rules.js`). One device keeps the room and the others hold a copy. If it goes away, another takes over.

## What leaves the device

Nothing, when playing solo. Pets, coins and photos are saved in the browser on each device.

Playing together shares pet designs, room nicknames and the host's first room, never pet names or photos. It uses free public message relays (EMQX, HiveMQ and Mosquitto) so the devices can find each other, scrambled with a key made from the room code. Google and Cloudflare servers help the devices learn their own address. After that, play goes straight from device to device when the network allows it, and through the relays when it doesn't. There is no chat. Anyone with the six numbers can join, so only share them with family.

## The files

- `app.js` starts the game. `pet.js`, `world.js`, `games.js` and the others each hold one part of it.
- `assets/` holds the pets, island, pictures, music and lettering.
- `sw.js` saves the game on the device. After changing any file, run `node stamp.mjs` so returning players get the update.

Licences for three.js, the icons and the fonts are in `credits.txt`.
