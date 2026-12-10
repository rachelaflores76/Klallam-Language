# Animals: a new section with pictures and picture games

**Goal:** a third section, Animals, with two chapters (Land Animals; Birds & Water
Animals), every animal with a fun cartoon picture, and games where players match the
Klallam word to the picture.
**Not doing:** recordings (added later by the maintainer), changing any Klallam spelling, going live before
the maintainer says go.

This is two plans, done one after the other. Part 1 (steps 1-3): words and pictures.
Part 2 (steps 4-9): the four picture games, publishing hidden for preview, and tracking.

## Decisions taken
- One Animals section, hidden until the maintainer says go (`?preview=animals` shows it).
- Land (15): animal, cat, chipmunk, cow, dog, horse, mink, mouse, pig, rabbit, wolf,
  raccoon, squirrel, grizzly bear, black bear.
  Birds & Water (13): bird, crow, raven, eagle, hummingbird, robin, butterfly, fish, orca,
  otter, octopus, shark, frog.
- Eight animals are already words in the lexicon (cat, cow, dog, bird, raven, raccoon, and
  the existing "salmon" and "pork" entries for fish and pig). They are reused and tagged
  into the new chapters, recordings included. Assumed: their English stays as it is until
  the maintainer says otherwise. Bird, raven and raccoon in the document use the other,
  identical-looking glottal mark; the lexicon's existing spelling is kept.
- Pictures: drawn by Claude, fun and with personality, plain cartoon style, no Native-style
  art. Games (maintainer, Dec 10): Picture Match, Memory Flip with pictures, Picture Rain,
  Animal Parade.

## Steps

### 1. The words into the lexicon ✔
Copy the 20 new animals from the maintainer's document into `lexicon/lexicon.xlsx` by
script, character for character (never retyped), tag all 28 into the two chapters, and
add the hidden section and chapters to `tags.json`.
**Done when:** the maintainer has seen the import dry run and said apply, and the checks pass.

### 2. Pictures in the lexicon ✔
A "picture file" column in the sheet, carried through the import into each word's
`image`, with the files kept in `lexicon/images/`. The verifier fails on a missing file.
**Done when:** a word with a picture in the sheet has it after import, and a missing file is refused.

### 3. Draw the 28 animals ✔
One SVG per animal, one shared style: bold outlines, bright colours, expressive faces
and poses. A contact sheet goes to the maintainer.
**Done when:** the maintainer approves the set (any she dislikes are redrawn first).

### 4. Picture Match ✔
New game: a picture appears, tap the right Klallam word from four. Recording plays where
there is one. Rounds of 8, points, confetti, Darn and praise sounds like the other games.
**Done when:** a full round plays in Land Animals with no recordings needed.

### 5. Memory Flip with pictures ✔
In the Animals section, each pair is a picture card and its Klallam word card, so it no
longer needs recordings there. Grammar and Useful Phrases are unchanged.
**Done when:** a board plays to the end in both Animals chapters.

### 6. Picture Rain ✔
Phrase Rain with the animal picture at the top in place of the English; Klallam words fall
and the player taps the one that matches. Lives, speed-up, splashes and confetti as in
Phrase Rain.
**Done when:** a game plays to game over in both Animals chapters.

### 7. Animal Parade ✔
The Klallam word at the top; animal pictures move across the screen at different heights
and speeds; tap the right animal. Speeds up with the score; Darn on a wrong tap.
**Done when:** a game plays to the end in both Animals chapters.

### 8. Animals section games, checks and preview ✔
The Animals chapters offer the four picture games plus Flashcards, Quiz, Matching and Word
List. Checks run, the site publishes with Animals still hidden, and the maintainer previews.
**Done when:** the preview link shows both chapters with their games, and the main page
still shows only Grammar and Useful Phrases.

### 9. Track the four new games
The maintainer asked (Dec 10) for these games' rounds in her Google Sheet. Widen the
CLAUDE.md exception to name them and what each sends (player, date, chapter, score, and the
English of animals missed), a tab per game in the sheet script, and redeploy steps for her.
**Done when:** she has redeployed and a row from each game reaches its tab.

## Risks
- 28 drawings is the bulk of the work; some may need a second try.
- Recordings: only cat, cow, dog, bird and raccoon have one; the maintainer adds the rest later.
