# Puzzle Treehouse

66 thinking games for kindergarten through 5th grade, 11 per grade, made for iPad. After it has been opened once, it works with no internet.

Play: https://jmstro.github.io/puzzle-treehouse/

## Put it on an iPad

1. Open the link in Safari.
2. Tap Share, then Add to Home Screen.
3. Open Treehouse from its new picture and make a player for each child. Safari and the Home Screen app keep separate saves, so make the players in the app.

## For grown-ups

Tap Grown-ups on the first screen. The first time, you choose a PIN. Inside are a report for each child, a daily play-time limit, sound and difficulty settings, and a code that copies players to another iPad.

Names, stars and levels stay on the iPad. Nothing is sent anywhere.

## Changing the app

It is plain HTML, CSS and JavaScript with nothing to install.

- `js/grade-*.js` holds the games, one file per grade. `js/play.js` runs them: levels, hints, saved games and demos.
- `js/data.js` holds the word lists, pictures and chess puzzles.
- `js/room.js`, `js/race.js`, `js/grown.js`, `js/scenes.js` and `js/music.js` are the room, sibling races, grown-ups area, backgrounds and music.
- Run `python3 build.py` after changing any file. It updates `sw.js`, which is how iPads learn there is a new version.

Fonts: Lilita One and Andika (SIL Open Font License).
