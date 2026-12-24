# Wordlighter

A word search game for kids, made for iPad. 60 topics with 20 searches each, and every one can be played on Easy, Medium or Hard. After it has been opened once, it works with no internet.

Play: https://jmstro.github.io/wordlighter/

## Put it on an iPad

1. Open the link in Safari.
2. Tap Share, then Add to Home Screen.
3. Open Wordlighter from its new picture and make a player for each child. Safari and the Home Screen app keep separate saves, so make the players in the app.

## Levels

- Easy: 6 words, across and down.
- Medium: 9 words, slanted ones too.
- Hard: 12 words, every direction, even backward.

Every puzzle also hides one gold word that is not on the list, and the leftover letters spell the answer to a joke.

## For grown-ups

Tap Grown-ups on the first screen. The first time, you choose a PIN. Inside are a report for each child, a switch to hide any topic, and a code that copies players to another iPad.

Names, stars and word lists stay on the iPad. Nothing is sent anywhere unless you share it. Make my own can turn a list, such as this week's spelling words, into a link or a printed page. The link itself holds the words and the name of the player who made it.

## Changing the app

It is plain HTML, CSS and JavaScript with nothing to install.

- `js/words-*.js` holds the word lists and jokes. Each line is one search: its name, then its words.
- `js/grid.js` makes the puzzles, `js/board.js` is the marking, and `js/play.js` is the puzzle screen.
- `js/screens.js`, `js/race.js`, `js/maker.js`, `js/print.js`, `js/grown.js` and `js/music.js` are the shelves and prizes, two-player race, make your own, printing, grown-ups area and music.
- `js/art.js` and `js/pals.js` are the drawings. They are all original.
- Run `python3 build.py` after changing any file. It updates `sw.js`, which is how iPads learn there is a new version.

Fonts: Sour Gummy and Lexend (SIL Open Font License, in `fonts/OFL.txt`).

Fortnite, Pokémon, Minecraft and the other names in the word lists belong to their owners. This game is not made by or connected with them.
