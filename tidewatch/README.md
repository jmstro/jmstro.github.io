# Tidewatch: The Lost Lighthouse

A cooperative escape room for one to four explorers. Search the lighthouse, solve its puzzles and lead the ship home. Works on iPhone, iPad and computer.

**Play:** https://jmstro.github.io/tidewatch/

## Play together

1. On one device tap Create a room.
2. On the others tap Join a room and type the five digits.
3. Pick badges, then tap Begin adventure on the first device.

Turn the devices sideways for a wider view. The devices don't have to be on the same WiFi, but they do need internet. Solo play works offline after the first visit.

## How rooms work here

GitHub Pages can't run a server, so the players' devices keep the room themselves (`escape/radio.js`). One device keeps the rules and the others hold a copy. If it goes away, another takes over. Rooms expire after 24 hours.

## What leaves the device

Nothing, when playing solo. Playing together passes the room's progress through free public message relays (EMQX, HiveMQ, Mosquitto and Eclipse). It is scrambled with a key made from the room code. There are no names and no chat. Anyone with the five digits can join, so only share them with your crew.

## The files

- `escape/` holds the code: `game.js` is the game, `state.js` the rules, and each puzzle has its own file.
- `art/`, `sound/` and `font/` hold the pictures, 3D models, music and lettering.
- `sw.js` saves the game on the device. Change `V` in it when a picture, sound or model changes.

Licences for the fonts, icons and three.js are beside them in `font/` and `escape/`.
