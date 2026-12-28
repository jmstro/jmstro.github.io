# Atlantis Risen

A co-op puzzle adventure for iPad and iPhone. The lost city has risen out of the sea, and none of its gates will open for one explorer alone. Two to five people play together, each on their own device, on the same WiFi or from different homes.

**Play:** https://jmstro.github.io/atlantis-risen/

## Put it on an iPad or iPhone

1. Open the link in Safari (iOS or iPadOS 15 or newer).
2. Tap Share, then Add to Home Screen.
3. Open Atlantis Risen from its new picture and make an explorer. Leave it open for a few minutes the first time so everything can save itself (about 115 MB, so use WiFi). Safari and the Home Screen app keep separate saves, so make the explorer in the app.
4. Hold the device sideways.

## Play together

1. On one device tap Play together, then Lead an expedition.
2. On the others tap Play together. The expedition shows up by itself. Tap Join.
3. On a different WiFi, or if it does not show up, tap Type a code and enter the 4 numbers from the first device.
4. The leader taps Start. Start stays grey until a second explorer has joined. Everyone arrives in the Harbor Square, and the whole team walks through a gate together to start a chapter.
5. For a harder journey, the leader can switch on Challenge before tapping Start.

The game will not run with one explorer. If everyone else drops out, it waits. Someone who drops out can come back with the same code and carries on where the team is. If the leader's device goes away, another explorer can carry on as leader.

The devices need internet to find each other. After that they talk straight to each other. If two homes cannot reach each other directly, a helper server passes the game along. If that does not work either, there is a slower backup route. The game picks the best one by itself. It is smoothest when the person with the best internet leads the expedition. There is no chat. Only people on the same WiFi, or who have the code, can join.

## What is in it

- Eleven chapters around a harbor square that changes as the team gets further: the Harbor of Tides, the Aqueduct Quarter, the Garden of Mirrors, the Sunken Library, the Hall of Echoes, the Tide Engine, the Shifting Labyrinth, the Diving Bell, the Forge, the Observatory and the Temple of Poseidon. Finding everything opens something more.
- Puzzles in the style of Myst and escape rooms: clues painted in one place belong to a lock somewhere else, sometimes in another chapter, and nothing tells you what to do. Every chapter needs at least two explorers working in different places at the same moment. With three to five, extra jobs light up.
- The answers are shuffled each time a chapter starts, so a friend's answer from last week will not work.
- Challenge: the puzzles have fewer safety nets, and the Oracle says less and makes you wait longer.
- Three medals in every chapter: no hints, the Star Pearl, and a time to beat. They are kept and shown next to each chapter.
- A journal that keeps every painting, tablet and letter an explorer has looked at closely, with a page to draw on for each chapter. Pull a picture bigger with two fingers.
- A hidden room with a Star Pearl in every chapter.
- The Oracle's shells tell the story out loud and give hints, a small one first and a bigger one after a wait.
- Explorers to design: skin, eyes, 11 hair styles, 12 hair colours, clothes, headgear, capes and packs, face paint and a small friend for the shoulder.

## How it plays

- Slide your left thumb anywhere on the left side to walk. Slide on the right side to look around.
- Pinch on the right side to bring the camera closer or further away.
- The hand button puts down a marker that everyone can see.
- The round gold button does whatever is in front of you: pull, turn, pick up, place, look. If a ring fills around it, keep holding.
- Fall in the sea and you are put back where you last stood. Pause has "I am stuck" if you ever get wedged.
- On a computer: W A S D, drag the mouse to look, E to use, Space to jump.

## Easier to see, easier to hold

Settings has bigger letters, high contrast, less motion, subtitles and left-handed buttons.

## If it is not smooth

The game measures the device and lowers the picture sharpness by itself when frames run slow. To choose yourself, open Settings and look for Picture. Smooth is the lightest. The change takes effect the next time the game opens.

## What leaves the device

Names, explorers, the journal and progress stay on the device.

Playing together uses the same free public meeting points as Capy Kart so the devices can find each other: the PeerJS server, and the EMQX, HiveMQ and Mosquitto message servers. Google and Cloudflare servers help the devices learn their own address. The notes left at the message servers are scrambled and carry no names. Names, explorers and the game itself go over a private, encrypted line between the devices. When two networks cannot connect directly, the game is passed along by a free public helper server (turn.evan-brass.net), or as a last resort by the message servers. It stays encrypted the whole way, so they cannot read it. The helper server does see the internet addresses of the devices.

## The files

- `index.html` starts the game. All of the code is in `app.js`, and the look of the menus is in `style.css` and `ui.css`.
- `assets/` holds the worlds (`c0.bin` to `c12.bin`) with the light in them (`l*.webp`, `s*.webp`), the explorers (`chars.bin`, `hair.webp`), stone, cloth and plant pictures (`t/`), skies, and sound (`a/`). The clue paintings are drawn on the device while it plays.
- `sw.js` saves everything on the device. An update only downloads what changed.
- The version number is in the corner of the title screen and at the bottom of Settings. Devices playing together need the same one.

## Credits

The worlds, explorers, puzzles, clue paintings, music and sounds were made for this game.

The stone, wood, metal, cloth, plant and rock surfaces, a number of small objects (vases, crates, baskets, sea-creature bronzes, boulders, driftwood) and the photographed skies started from scans by Poly Haven (polyhaven.com) and ambientCG (ambientcg.com). Both give their work away under CC0, free for any use.

3D drawing: three.js (MIT License). Collision: three-mesh-bvh (MIT License). Unpacking: fflate (MIT License). Picture unpacking: Basis Universal transcoder (Apache License 2.0). The voices were made with Kokoro (Apache License 2.0). Fonts: Cinzel and Nunito (SIL Open Font License).
