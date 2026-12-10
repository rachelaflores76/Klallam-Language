# CLAUDE.md

## Project Purpose
This project exists to teach the Klallam language (also referred to by the user as "Khallam").
It will contain multiple games over time, all sharing a single lexicon.

## Architecture Constraints (Permanent)
These are not v1 limitations. They apply for the life of the project.
- No backend, no servers, no APIs, no databases.
- No user accounts, authentication, or login.
- No multiplayer, leaderboards, or networked features. One exception, decided by the
  maintainer (Dec 10, 2026): two players on one shared screen, such as a classroom smart
  board, is allowed. Playing across devices or over the internet is still not allowed.
- Everything runs client-side and ships as static files.
- Persist player progress in `localStorage` only.
- Do not introduce a dependency that requires a server to function.

### The one exception: game round results (decided by the maintainer, Nov and Dec 2026)
The maintainer changed the rules so she can track each player's improvement.
- These games, and only these, may send a finished round's result to the maintainer's
  own Google Sheet, through a Google Apps Script web app she deploys from her account:
  FishyBird (Nov 2026), Build the Phrase and Phrase Rain (Dec 2026), and the Animals
  picture games Picture Match, Memory Flip (only when played with pictures, in Animals),
  Picture Rain and Animal Parade (Dec 10, 2026). Each has its own tab.
- What is sent, and nothing else: a round id, the game, the player name typed on the
  device, the date and time, and
  - FishyBird: the level (starting with the site section, for example "Grammar: Level 1"),
    caught out of total, and the English meaning of words missed.
  - Build the Phrase: the chapter, first-try count out of the round's phrases, and the
    English of phrases that took more than one try.
  - Phrase Rain: the chapter, the score, the number of wrong taps, and the English of
    phrases tapped wrong or missed.
  - Picture Match: the chapter, first-try count out of the round's pictures, and the
    English of animals that took more than one try.
  - Memory Flip (pictures): the chapter, the number of pairs, moves, and seconds taken.
  - Picture Rain and Animal Parade: the chapter, the score, the number of wrong taps, and
    the English of animals tapped wrong or missed.
- Every round is saved on the device first. Sending is best effort: with no internet, or
  no sheet address set, the game plays exactly as before and sends later.
- Still not allowed, for every game: logins, passwords, accounts, leaderboards, showing one
  player another player's scores, any other server or service, and sending anything from
  the other games.
- Do not widen this exception without the maintainer asking for it.

### The second exception: the banner's weather (decided by the maintainer, Dec 2026)
The maintainer asked for the main page's sky to show the real weather in Kitsap County.
- The main page, and only the main page, may ask Open-Meteo (free, no account, no key) for
  the current weather at one fixed spot near Port Gamble, WA.
- Nothing is sent but that request: no player name, no score, nothing typed or stored on
  the device. The answer is kept on the device for 30 minutes and only chooses the look of
  the sky (clear, cloudy, fog, rain, snow).
- It is best effort: with no internet or no answer, the sky shows clear, the page never
  waits for it, and nothing else on the page depends on it.
- Still not allowed: any other weather or data service, sending anything with the request,
  and using the weather anywhere but the banner.
- Do not widen this exception without the maintainer asking for it.

## Shared Lexicon Rules
- All Klallam content lives in the shared lexicon package, never inside a single game.
- Games consume the lexicon; they never define, duplicate, or override word data.
- Never copy word entries into a game folder.

## Critical Language Preservation Rules
- Treat all Klallam text as authoritative source material.
- Do not alter, normalize, simplify, transliterate, or "correct" any Klallam words.
- Preserve all diacritics, accent marks, special characters, punctuation, spacing, and capitalization exactly as written.
- Never replace characters with ASCII alternatives.
- If copying text between files, copy it exactly character-for-character.

## Translation Integrity Rules
- Do not rewrite direct translations unless explicitly asked.
- Do not "improve" or reinterpret the meaning of established translations.
- If a translation seems unusual, flag it and ask before changing anything.
- When uncertain, prefer leaving original wording unchanged.

## Editing Behavior for Agents
- Assume unusual spellings/marks are intentional and linguistically meaningful.
- Prioritize fidelity over style edits in language content.
- Keep educational examples and vocabulary entries stable unless the user requests a specific correction.

## Adding or Changing Lexicon Entries

- `lexicon/lexicon.xlsx` is the only place a human edits Klallam text. There is no second option.
- `lexicon.json` and `lexicon.lock` are generated from it. Never hand-edit either.
- Use the `update-lexicon` skill, which drives the spreadsheet workflow and handles re-locking.
- The user types or pastes Klallam into the spreadsheet, so no agent ever retypes the characters.
- Always show the user the `lexicon:import` dry-run report before applying it.
- Codepoints are for whoever reviews the change technically, in the import report and the
  git diff. Never ask a speaker to verify Unicode codepoints; they verify a word by reading
  it rendered in the sheet or on the review page.
- Changing the Klallam of an existing word needs a speaker's confirmation, not agent judgement.

## Looking at the Site
- Use the `run` skill. Starting the site is: check port 5173, start `site:dev` in the
  background if nothing answers, hand over <http://localhost:5173/>. Nothing else.
- Never run the checks, a build or an install as a prelude to showing someone the site.
- A dev server does not exit. Never wait in the foreground for it to finish.

## Setting Up a Computer
- Use the `setup` skill. Do not improvise an install sequence.
- Install the tooling yourself rather than handing the user commands to paste; the
  maintainer is not a programmer and has no developer tools installed.
- Credentials are the one thing you never touch. A password, a token or a sign-in
  prompt is handed to the user to type directly into the terminal.

## Making Any Other Change
- Every change that is not a lexicon entry goes through the same loop: `outline` &rarr; `build` &rarr; `validate`.
- The skills live in `.claude/skills/`. Use them; do not improvise a substitute.
- `outline` settles the steps and stops for approval. No code is written before that yes.
- A written plan file is for big changes only &mdash; several files, real unknowns, more than about four steps. Anything smaller gets its steps proposed in chat and starts on the user's yes. Demanding a document for a two-line change is friction, not rigour.
- Plan files are transient. `validate` deletes `plans/<slug>.md` when the work is done, and git history keeps the record.
- Never read an old plan to learn how the project works. The code is the source of truth; a plan only ever recorded an intention.
- `build` does one step at a time and runs `npm run ci` after each. A red check stops the work.
- `validate` reports what the checks proved and what a human still has to confirm by eye.
- `validate` has to pass before anything is called done. A Stop hook in `.claude/settings.json` runs `npm run ci` and refuses to end a turn that left the checks red.
- Reading Klallam from the lexicon is fine and expected; producing a Klallam character is not. Work needing a new or respelled word waits on the user editing `lexicon/lexicon.xlsx` and running `update-lexicon`. Say so and build the rest.
- The maintainer is not a programmer. Report in plain language and never let a caveat go unsaid.

## If Conflicts Arise
When there is a conflict between style/formatting preferences and Klallam text fidelity, preserve the original Klallam text exactly.
