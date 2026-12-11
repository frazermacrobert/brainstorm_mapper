# Who Knew

A daily guessing game that helps colleagues learn about each other. One colleague hides on a felt board of 16 faces. Players get four clues and four goes. Wrong guesses walk off the board, and clues three and four send whole groups home.

## Files

- `index.html` is the finished game: one self-contained file with fonts and data built in. This is the file to embed on the hub.
- `src/game.html` is the game source.
- `src/people.js` is the data: one entry per colleague with their facts.
- `src/fonts/` holds the fallback web fonts (Playfair Display and Montserrat, both under the SIL Open Font Licence).
- `build.mjs` rebuilds `index.html` after any change: `node who-knew/build.mjs`

## Editing the people

Each person in `src/people.js` has a name, role, team, office (York or London), start date, optional work email (switches on "Say hello on Teams"), optional photo, and a list of approved facts. Two facts are used as clues each time someone appears and a third as a bonus, so more facts means more appearances before anything repeats.

The first person is demo data with real facts under a placeholder name, team, office and start date. Everyone else is made up.

## How the days work

- A new puzzle every weekday at midnight UK time. At weekends the Friday puzzle stays up.
- No. 1 is the date in `START` near the top of the script in `src/game.html`.
- Everyone sees the same board on the same day.
- Add `#day-12` to the address to preview any day.
- Progress, streaks and the colleague album are saved in each person's browser.

## Known limits of the prototype

- The facts sit inside the page, so someone who views the source could find future answers.
- Without a server, the game can't count how many people found someone, and the "who are you" choice relies on trust.
- Photos linked from the hub may not load inside an embedded page. Test this early.
- Proxima Nova and Butler need licensed web font files to show. Until then, Montserrat and Playfair Display stand in.
