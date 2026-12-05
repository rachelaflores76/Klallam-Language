# Track Build the Phrase and Phrase Rain in the Google Sheet

**Goal:** Build the Phrase and Phrase Rain ask who is playing, like FishyBird, and send each
finished round to Rachel's Google Sheet, each game on its own tab.

**Not doing:**
- My Progress pages for the two new games (FishyBird keeps its own).
- Tracking Flashcards, Quiz, Match, Memory Flip or Words.
- Changing any Klallam. Missed phrases are sent by their English meaning, as FishyBird does.

## Steps

### 1. Update the rules
CLAUDE.md's one exception grows to cover Build the Phrase and Phrase Rain, listing exactly
what they send. Rachel asked for this (Dec 2026).
**Done when:** CLAUDE.md names all three games and their fields.

### 2. One list of names for all three games
The "Who's playing?" names move to the shared game kit, so a name added in any game appears
in the others on that device. FishyBird's saved names and progress stay exactly as they are.
**Done when:** a name added in FishyBird shows up in Build the Phrase, and FishyBird works as before.

### 3. "Who's playing?" in the two new games
Both games ask for a name before starting, show it while playing, and have Switch player.
**Done when:** each game shows the name picker first and the chosen name while playing.

### 4. Save each finished round on the device ✔
- Build the Phrase: player, date, chapter, first-try count out of the phrases in the round,
  and the English of phrases that took more than one try.
- Phrase Rain: player, date, chapter, score, wrong taps, and the English of phrases tapped
  wrong or missed.
**Done when:** a finished round of each game is saved with these details.

### 5. Send to the sheet, one tab per game ✔
One shared sender for all three games. A new version of the Google script puts each game on
its own tab: FishyBird (the existing Rounds tab is renamed, nothing lost), Build the Phrase,
and Phrase Rain. Rachel pastes the new script and deploys it as a new version, which keeps
the same web address. The new games only start sending once she confirms that is done, so no
row lands on the wrong tab.
**Done when:** test rounds from each game show on their own tab in Rachel's sheet.

### 6. Checks and publish
**Done when:** the live site has the name picker in both new games and sends their rounds.

## Risks
- Step 5 needs Rachel to update the script in her Google account.
- We still have not seen a FishyBird row arrive in the real sheet; step 5 checks all three.
- Students' names go to Google for two more games; the department check still applies.
