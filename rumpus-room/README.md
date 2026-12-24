# Rumpus Room

16 classic mini games for kids, made for iPad. Play a friend on the same iPad or play the computer. After it has been opened once, it works with no internet.

Play: https://jmstro.github.io/rumpus-room/

## The games

| Game | Players | Notes |
| --- | --- | --- |
| Tic-Tac-Toe | 1 or 2 | Computer has Easy, Medium and Hard |
| Four in a Row | 1 or 2 | Computer has Easy, Medium and Hard |
| Checkers | 1 or 2 | Jumps are a must, kings, double jumps |
| Dots and Boxes | 1 to 3 | Small, Medium or Big board |
| Memory Match | 1 to 3 | 12, 20 or 30 cards, three sets of pictures |
| Word Guess | 1 or 2 | Guess letters before seven balloons pop. With two players, one types the secret word |
| Sea Battle | 1 | Find the computer's five hidden ships |
| Snake | 1 to 3 | Slow, Medium or Fast |
| Brick Breaker | 1 to 3 | Wide or normal paddle |
| Paddle Battle | 1 or 2 | One player at each end of the iPad |
| Bop the Mole | 1 to 3 | 30 seconds. Skip the cactus |
| Copy Cat | 1 to 3 | Repeat the lights, 4 or 6 of them |
| Rock Paper Scissors | 1 or 2 | First to 3 or 5 |
| Quick Tap | 1 to 4 | Tap first when the screen turns green |
| Tug of War | 1 or 2 | Tap fast to pull the rope |
| Slide Puzzle | 1 to 3 | 3 by 3 or 4 by 4 |

In the one-player score games (Snake, Brick Breaker, Bop the Mole, Copy Cat, Slide Puzzle), two or three players take turns and the best score wins.

## Put it on an iPad

1. Open the link in Safari.
2. Tap Share, then Add to Home Screen.
3. Open Rumpus Room from its new picture. Tap Players to give each child a name, an animal and a colour. Safari and the Home Screen app keep separate saves, so make the players in the app.

Names, wins and best scores stay on the iPad. Nothing is sent anywhere.

## Changing the app

It is plain HTML, CSS and JavaScript with nothing to install.

- `js/g-*.js` holds the games, one file each. A game adds itself to the shelf with `G.game({...})`.
- `js/core.js` has the shared tools: building the screen, sounds, saving, players, and the look-ahead helper the computer players use.
- `js/shell.js` is everything around the games: the shelf, players, set-up cards, scoreboard and winner card.
- `css/app.css` styles the shell and `css/games.css` styles each game.
- Run `python3 build.py` after changing any file. It updates `sw.js`, which is how iPads learn there is a new version.

Fonts: Bagel Fat One and Fredoka (SIL Open Font License). All drawings are original.
