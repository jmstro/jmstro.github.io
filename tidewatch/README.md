# Tidewatch: The Lost Lighthouse

A cooperative escape room for one to four explorers. Search each room, solve its puzzles and relight every lamp on the coast. 23 rooms, 69 puzzles, six parts. Works on iPhone, iPad and computer.

**Play:** https://jmstro.github.io/tidewatch/

## Play together

1. On one device tap Create a room.
2. On the others tap Join a room and type the five digits.
3. Pick badges, then tap Begin adventure on the first device.

The voyage is long, so play it a few rooms at a time. The Voyage map (on the title screen, in the lobby and in the menu) opens any room the device has reached. In a crew, the host picks. A room opened again gets new puzzles. To open every room at once on a device, visit https://jmstro.github.io/tidewatch/#all once.

Turn the devices sideways for a wider view. The devices don't have to be on the same WiFi, but they do need internet. Solo play works offline after the first visit, once everything has been saved (about 35 MB, so leave it open for a few minutes the first time).

## How rooms work here

GitHub Pages can't run a server, so the players' devices keep the room themselves (`escape/radio.js`). One device keeps the rules and the others hold a copy. If it goes away, another takes over. Rooms expire after 24 hours.

## What leaves the device

Nothing, when playing solo. Playing together passes the room's progress through free public message relays (EMQX, HiveMQ and Mosquitto). It is scrambled with a key made from the room code. There are no names and no chat. Anyone with the five digits can join, so only share them with your crew.

## The files

- `escape/` holds the code: `game.js` is the game, `state.js` the rules, `world.js` the first three rooms and the story, `voyage.js` the map.
- `escape/rooms/` has a file for each of rooms 4 to 23, and `escape/p/` their 60 puzzles. `escape/kit.js` holds what those puzzles share.
- `art/`, `sound/` and `font/` hold the pictures, 3D models, music and lettering. Rooms 4 to 23 and their treasures were built in Blender.
- `sw.js` saves the game on the device. Change `V` in it when a picture, sound or model changes.

Licences for the fonts, icons and three.js are beside them in `font/` and `escape/`.
