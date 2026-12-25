# Planet Skipper

A one-finger space adventure made for iPad. Hold the screen to fly up, let go to come down, and skip from planet to planet through asteroid belts, canyons, oceans, lava caves and neon cities. After it has been opened once and left a minute to save itself, it works with no internet.

**Play:** https://jmstro.github.io/planet-skipper/

## Put it on an iPad

1. Open the link in Safari (iPadOS 15 or newer).
2. Tap Share, then Add to Home Screen.
3. Open Planet Skipper from its new picture and make a pilot for each child. Leave it on the menu for a minute the first time so everything can save itself. Safari and the Home Screen app keep separate saves, so make the pilots in the app.

## What is in it

- Eight worlds, each flown in three parts: the asteroid belt, the surface and the caves below. They are Pebble Moon, Rusthollow, Glowmoss, Frostfall, Tidewell, Cinderpeak, Neon Harbor and The Rift. Reaching the warp gate at the end of one opens the next.
- Three stars to earn on every world: reach the gate, collect enough crystals in one flight, and rescue all three lost pals.
- Wormhole Run, an endless flight that jumps between the worlds you have opened and keeps getting faster.
- Nine ships, each with its own perk and four paint jobs, plus eight engine trails and six kinds of upgrade.
- 24 pals to rescue. Any of them can ride along in a bubble behind the ship.
- Missions with crystal rewards, and nine pilot ranks from Cadet to Galaxy Legend.
- Up to four pilots, each with their own ships, stars and pals. Flags in the sky show how far everyone else got.

## How it plays

- Hold anywhere to rise, let go to fall. Space bar, up arrow or a mouse button work on a computer.
- Easy has five hearts, a slower ship and walls that only bounce you. Normal has three hearts. Ace has one.
- After a crash you can go on from the surface or the caves if you got that far.
- Power-ups: magnet, shield, blaster, hyperdrive, tiny ship and extra hearts.
- There are no ads, no purchases and no links out. Names and scores stay on the iPad. Nothing is sent anywhere.

## If it is not smooth

The game measures the iPad and picks a picture quality by itself. To choose one yourself, open Settings (the gear) and look for Picture. Smooth is the lightest. Calm camera turns off shaking, flashing and tilting.

## If the picture will not start

Open https://jmstro.github.io/planet-skipper.html once. It swaps an old saved copy of the game for the newest one and keeps every pilot. If the game says the 3D picture is stuck, close Safari all the way and open it again.

The first time it runs on a device, the game quietly tries each kind of drawing in a tiny hidden picture. If a device cannot manage one of them, the game leaves that one out and uses a simpler version. Settings then shows a line called Simple picture that says which, with a button to try the full picture again.

## The files

- `index.html` starts the game. All of the code is in `app.js`, and the look of the menus is in `style.css`.
- `assets/` holds the 3D models (`m`), planets, skies and rock (`t`), music (`a`), menu pictures (`ui`) and lettering (`f`). Sound effects are made by the code while the game runs.
- `sw.js` saves everything on the device (about 17 MB). It carries a version name that changes with every build, so iPads pick up new versions by themselves.
- `../planet-skipper.html` is the small swap page described above.

## Credits

The ships, creatures, worlds, paintings and music were made for this game. 3D drawing: three.js (MIT License). Unpacking: fflate (MIT License). Font: Saira (SIL Open Font License).
