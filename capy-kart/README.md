# Capy Kart

A capybara kart race made for iPad. Race on your own against computer racers, or race together from several iPads, on the same WiFi or from different homes. Win points, buy karts, paint them, upgrade them.

**Play:** https://jmstro.github.io/capy-kart/

## Put it on an iPad

1. Open the link in Safari (iPadOS 15 or newer).
2. Tap Share, then Add to Home Screen.
3. Open Capy Kart from its new picture and make a racer for each child. Leave it open for a minute the first time so everything can save itself (about 43 MB). Safari and the Home Screen app keep separate saves, so make the racers in the app.

## Race together

1. On one iPad tap Play Together, then Start a game.
2. On the others tap Play Together. The game shows up by itself. Tap Join.
3. On a different WiFi, or if it does not show up, tap Type a code and enter the 4 numbers from the first iPad.
4. The first iPad picks the track, the speed and how many computer racers there are, then taps Start.

Up to eight people can play. Everyone uses their own karts, paint and points. Fair race switches every upgrade off, so all karts are even. If someone's iPad drops out, a computer drives for them until they are back. If the first iPad leaves, the others finish the race against computer racers.

The iPads need internet to find each other. After that they talk straight to each other. There is no chat. Only people who are on the same WiFi, or who have the code, can join. iPads that have played together once also find each other on another WiFi.

### From different homes

- The little bars on each racer's card show how good the connection is. Tap a card to see more.
- It is smoothest when the person with the best internet taps Start a game, because the race runs through that iPad.
- If two homes cannot reach each other directly, a helper server passes the race along. If that does not work either, there is a slower backup route. The game picks the best one by itself, and moves over if a better one opens up during a race.
- Every iPad needs the same version. Open the game once with internet on each iPad to get an update.

## What is in it

- Eight tracks: Jungle River, Hot Spring Village, Sunny Shore, Pumpkin Farm, Lost Temple, Moonlit Bamboo, Snowy Peak and Rainbow Sky.
- Three cups, single races, and time trials against a ghost of your best run. Three speeds: Chill, Zoom and Turbo.
- 23 karts, with 20 paint colors, patterns, finishes, 13 sets of wheels, toppers, passengers, boost trails and horns, and five kinds of upgrade for every kart.
- 9 kinds of fur and 25 hats for the driver.
- 15 surprises, from Orange Toss and Slippy Soap to the Capy Rocket and Gus the goose.
- 26 goals that pay points. Up to four racers on one iPad.

## How it plays

- The kart drives by itself. Slide your left thumb to steer.
- Hold Drift in a turn. When the sparks change color, let go for a boost.
- Tap Drift as you fly off a ramp to do a trick.
- Drive through a surprise box, then tap the big round button. With nothing in it, the button honks.
- On a computer: arrow keys, Space to drift, E for the surprise, Q to look back. Game controllers work too.
- Settings has steering by arrows or tilt, left-handed buttons, help staying on the road (on to begin with), auto drift, a calm camera and picture quality.

## If it is not smooth

The game measures the iPad and picks a picture quality by itself. To choose one yourself, open Settings (the gear) and look for Graphics. Smooth is the lightest.

## What leaves the iPad

Nothing, when playing solo. Names, points and karts stay on the iPad.

Playing together uses free public meeting points so the iPads can find each other: the PeerJS server, and the EMQX, HiveMQ and Mosquitto message servers. Google and Cloudflare servers help the iPads learn their own address. The PeerJS server gets an ordinary connection request, which has network addresses in it but never a name. The notes left at the message servers are scrambled, and have no names in them either. Names, karts and the race itself go over a private, encrypted line between the iPads. When two networks cannot connect directly, the race is passed along by a free public helper server (turn.evan-brass.net), or as a last resort by the message servers. It stays encrypted the whole way, so they cannot read it. The helper server does see the internet addresses of the iPads.

## The files

- `index.html` starts the game. All of the code is in `app.js`, and the look of the menus is in `style.css`.
- `assets/` holds the tracks (`t_*.bin`), models (`karts.bin`, `scene.bin`, `k`), skies and ground (`sky`, `w`), music and sounds (`a`), menu pictures (`ui`), and the capybaras, plants and buildings shared with Capy Dash (`cd`).
- `sw.js` saves everything on the device. An update only downloads what changed.
- The version number is at the bottom of Settings. iPads playing together need the same one.

## Credits

The capybaras, jungle, village, temple and bamboo pieces come from Capy Dash. The karts, the other scenery, the tracks, music and sounds were made for this game. The announcer's voice is made with Kokoro (Apache License 2.0). 3D drawing: three.js (MIT License). Unpacking: fflate (MIT License). Fonts: Lilita One and Nunito (SIL Open Font License).
