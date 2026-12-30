# Beacon Key

First-person island laser tag for one to four players. Works on iPhone, iPad and computer.

**Play:** https://jmstro.github.io/beacon-key/

This is the web build of family build 0.7.1.

## Play together

1. On one device tap Host on Wi-Fi, choose the match, then tap Open room.
2. On the others tap Join a room and type the five digits.
3. When everyone's name shows, tap Start together on the first device.

Turn the devices sideways. Only one device hosts, and the match runs on it, so use the fastest one and keep the game open there. If the host closes the game, the room ends. If someone else drops out, they can join again with the same PIN and player. Coming back within about 20 seconds usually keeps their score.

The devices need internet to find each other, but don't have to be on the same WiFi. Solo play works offline after the first visit, once everything has been saved (about 42 MB, so leave it open for a minute the first time).

On an older iPad, open Settings and set Graphics to Battery. It takes effect the next time the game opens.

## Two-thumb controls

Move with the left thumb. Drag the LOOK ring with the right thumb to turn without firing; drag farther to turn faster, and lift to stop. Tap FIRE in the center to shoot, or hold it and drag to follow someone. Settings has Look speed and a left-handed layout.

## How rooms work here

The downloaded edition passes packets through a small program on a Windows PC. GitHub Pages can't run one, so `room.js` answers the game's connection inside the browser instead. The devices meet using the PIN and then link straight to each other. If they can't, message relays carry a slower version of the match.

## What leaves the device

Nothing, when playing solo. Playing together uses free public message relays (EMQX, HiveMQ and Mosquitto) so the devices can find each other. Google and Cloudflare servers help the devices learn their own address, and a free public helper server (turn.evan-brass.net) can pass the match along when two networks can't connect directly. Player names and the match are encrypted the whole way, with a key made from the PIN or between the devices themselves. The helper servers can see the devices' internet addresses. There is no chat. Anyone with the five digits can join, so only share them with people you want in the game.

## The files

- `index-071.pck` is the game and `index.wasm` and `index.js` are the engine, Godot 4.8. Its licences are in `Godot-notices.txt`.
- The game data matches the 0.7.1 download except for two scripts, `menu.gd` and `web_lan.gd`. Messages about the PC were reworded, and joining may take up to 18 seconds instead of 8.5.
- `sw.js` saves the game on the device. For a new version of the game, give the `.pck` a new name, then put that name in `PACK` in `sw.js` and in `mainPack` and `fileSizes` in `index.html`. Change `V` only when `index.wasm` or `index.js` changes.
