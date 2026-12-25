# First Tracks

A realistic 3D snowboard game made for iPad. Pick a mountain, pick an event and drop in. After it has been opened once and left a minute to save itself, it works with no internet.

**Play:** https://jmstro.github.io/first-tracks/

## Put it on an iPad

1. Open the link in Safari (iPadOS 15.4 or newer).
2. Tap Share, then Add to Home Screen.
3. Open First Tracks from its new picture and leave it on the menu for a minute the first time, so every mountain can save itself. Safari and the Home Screen app keep separate saves, so play from the app.

## What is in it

- Five mountains: Timber Ridge (sunny forest), Goldspire (sunset peaks), Blue Glacier (ice arches), Mount Kumo (snowy dawn) and Aurora Peak (night, under the northern lights).
- Seven events on every mountain: Downhill Race, Halfpipe, Slopestyle, Big Air, Slalom, Avalanche and Free Ride.
- Easy helps with steering, landings and balance. Normal and Pro are there for more of a challenge.
- Three players, each with their own rider, outfits, boards, medals and golden snowflakes.
- There are no ads, no purchases and no links out. Names and scores stay on the iPad. Nothing is sent anywhere.

## How it plays

| | Touch | Keyboard | Gamepad |
|---|---|---|---|
| Steer, or spin in the air | stick left and right | arrows or A D | left stick |
| Tuck to go faster, or front flip | stick up | up or W | stick up |
| Brake, or backflip | stick down | down or S | stick down |
| Hold and let go to jump, hold in the air to grab | JUMP | space | A |
| Boost | BOOST | shift | X or right trigger |

## If it is not smooth

The game measures the iPad and picks a picture quality by itself. To choose one yourself, open Settings and look for Picture quality. Fast is the lightest. Turning off Camera shake makes the ride calmer.

## The files

- `index.html` starts the game. All of the code is in `app.js`, the look of the menus is in `style.css`, and the lettering is in `fonts/`.
- `assets/` holds the mountains (`m`), snow, rock and trees (`tex`), riders (`r`), sound (`a`) and menu pictures (`ui`).
- `sw.js` saves everything on the device (about 25 MB). It carries a version name that changes with every build, so iPads pick up new versions by themselves.

## Credits

Skies, snow, rock and fir photographs: Poly Haven (CC0). Rider body, skin and hair: based on MakeHuman (CC0). 3D drawing: three.js (MIT License). Unpacking: fflate (MIT License). Fonts: Barlow (SIL Open Font License). Announcer and crowd voices: made with Kokoro (Apache License 2.0). The mountains, riders' gear, boards and music were made for this game.
