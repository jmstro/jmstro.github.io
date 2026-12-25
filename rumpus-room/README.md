# Rumpus Room

28 classic mini games for kids, made for iPad. Play a friend on the same iPad or play the computer. After it has been opened once, it works with no internet.

Play: https://jmstro.github.io/rumpus-room/

## The games

| Game | Players | Notes |
| --- | --- | --- |
| Tic-Tac-Toe | 1 to 3 | Classic board or a big board where four in a row wins. Hint and Undo |
| Five in a Row | 1 or 2 | A 9 by 9 board. Hint and Undo |
| Four in a Row | 1 or 2 | Shows where the disc will land. Hint and Undo |
| Checkers | 1 or 2 | Kings, double jumps. Jumps can be a must or a choice. Hint and Undo |
| Dots and Boxes | 1 to 3 | Four board sizes |
| Memory Match | 1 to 3 | 12, 20 or 30 cards, six sets of pictures, alone or against the computer |
| Word Guess | 1 or 2 | Eight kinds of word, or your own spelling words. With two players, one types the secret word |
| Sea Battle | 1 or 2 | Place your own ships. Two players each hide a fleet |
| Go Fish | 1 to 3 | Against the computer or passing the iPad |
| Crazy Eights | 1 to 3 | Against the computer or passing the iPad |
| War | 1 or 2 | Once through the deck, or until someone has every card |
| Snap | 1 to 4 | Tap first when two cards match |
| Pig | 1 to 4 | Roll for points, hold before you roll a 1 |
| Slides and Ladders | 1 to 4 | Roll and race to square 64 |
| Code Breaker | 1 to 3 | Crack the colour code in eight guesses |
| Draw and Guess | 2 to 4 | One draws, everyone guesses |
| Hot Potato | 2 to 4 | Pass it on before it pops |
| Snake | 1 to 3 | Three speeds, solid or go-through walls, rocks |
| Brick Breaker | 1 to 3 | Levels with different patterns, falling prizes |
| Paddle Battle | 1 or 2 | One player at each end of the iPad |
| Air Hockey | 1 or 2 | One player at each end of the iPad |
| Mini Golf | 1 to 4 | Six holes. Fewest shots wins |
| Bop the Mole | 1 to 3 | 20 seconds, 30 seconds or a minute. Skip the cactus |
| Copy Cat | 1 to 3 | Repeat the lights. Classic, Fast or Backwards |
| Rock Paper Scissors | 1 to 3 | First to 3 or 5 |
| Quick Tap | 1 to 4 | Tap first when the screen turns green. Tricky colours can be turned on |
| Tug of War | 1 or 2 | Tap fast to pull the rope |
| Slide Puzzle | 1 to 3 | Up to 5 by 5, numbers or a picture |

In the score games (Snake, Brick Breaker, Bop the Mole, Copy Cat, Slide Puzzle, Code Breaker), two or three players take turns and the best score wins.

## Around the games

- **Game Night.** Pick the players and how many games. The app picks the games, keeps a table and crowns a champion.
- **Winner stays on.** With three or four kids and a two-player game, the loser goes to the back of the line.
- **Head start.** In a player's card, give a younger child a small or big head start. It also helps in the score games.
- **Stickers and a daily challenge.** Wins, streaks and trying new games earn stickers. Some stickers unlock extra animals.
- **Pause and pick up later.** Every game can be paused. Turn-by-turn games are kept if the app is closed in the middle.
- **Read to me.** The how-to-play card can be read aloud.
- **Favourites and Surprise me** on the shelf.

## Grown-ups

The Grown-ups link is at the bottom of the shelf. Hold the button for three seconds, or set a 4-digit PIN. Inside you can:

- clear one child's scores or remove a player
- hide games from the shelf
- set a break reminder
- type spelling words for Word Guess
- make a backup code, and load it on another iPad

## Put it on an iPad

1. Open the link in Safari.
2. Tap Share, then Add to Home Screen.
3. Open Rumpus Room from its new picture. Tap Players to give each child a name, an animal and a colour. Safari and the Home Screen app keep separate saves, so make the players in the app.

Names, wins, stickers and best scores stay on the iPad. Nothing is sent anywhere.

## Changing the app

It is plain HTML, CSS and JavaScript with nothing to install.

- `js/g-*.js` holds the games. A game adds itself to the shelf with `G.game({...})`.
- `js/core.js` has the shared tools: building the screen, sounds, saving, players, and the look-ahead helper the computer players use.
- `js/shell.js` is everything around a game: the shelf, players, set-up cards, pause, turns and the winner card.
- `js/extras.js` has stickers, the daily challenge, Game Night, the welcome card and the grown-ups area.
- `js/cards.js` draws playing cards and dice.
- `css/app.css` styles the shell and `css/games.css` styles each game.
- Run `python3 build.py` after changing any file. It updates `sw.js`, which is how iPads learn there is a new version.

Fonts: Bagel Fat One and Fredoka (SIL Open Font License). All drawings are original.
