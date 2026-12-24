# Capy Dash

An endless runner made for iPad, starring a furry capybara with a yuzu on its head. Swipe to change lanes, jump and slide through four worlds (Jungle River, Lost Temple, Hot Spring Village and Moonlit Bamboo), hop aboard a ride in each one, rescue lost baby capybaras, and stay ahead of Gus the goose. After it has been opened once, it works with no internet.

## Put it on an iPad

1. Open the link in Safari (iPadOS 15 or newer).
2. Tap Share, then Add to Home Screen.
3. Open Capy Dash from its new picture and make a player for each child. Safari and the Home Screen app keep separate saves, so make the players in the app.

## How it plays

- Swipe left or right to change lanes, up to jump, down to slide. The first run teaches each swipe.
- Easy has three hearts and a gentler pace. Normal is the classic one-bonk run. Turbo is for showing off. Every run gets one second chance.
- Each world has its own ride: a river log, a mine cart, a zip line and a lantern boat. Bonks on a ride never end the run.
- Lost babies come to live in the Capy Village, which grows as more arrive.
- Daily Dash is a new challenge every day. Races let you run beside a see-through copy of any player's best run.
- Oranges buy hats, fur colours and longer-lasting power-ups in the Shop. Goals pay bonus oranges.
- There are no ads, no purchases and no links out. Names and scores stay on the iPad. Nothing is sent anywhere.

## If it is not smooth

The game measures the iPad and picks a picture quality by itself. To choose one yourself, open Settings (the gear) and look for Graphics. Smooth is the lightest. Calm Camera turns off shaking, tilting and slow motion.

## The files

- `index.html` starts the game. All of the code is in `app.js`, the look of the menus is in `style.css`, and the lettering is in `fonts/`.
- `assets/` holds the painted surfaces and the 3D models. Every sound and tune is made by the code while the game runs.
- `sw.js` saves everything on the device (about 13 MB). It carries a version name that changes with every build, so iPads pick up new versions by themselves.
- The characters and worlds are original designs. 3D drawing: three.js (MIT License). Unpacking: fflate (MIT License). Fonts: Lilita One and Nunito (SIL Open Font License).
