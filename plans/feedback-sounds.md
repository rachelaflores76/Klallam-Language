# FishyBird feedback sounds and a phrase guide

**Goal:** FishyBird says "Darn" in Klallam when a wrong fish is grabbed, and rotates four
Klallam praise phrases when the right fish is caught. The five phrases also appear in a
quick guide under the pronunciation guide.

**Not doing:**
- Feedback sounds in the other games (Rachel chose FishyBird only).
- Typing, copying or changing any Klallam. Rachel types the five phrases into
  lexicon.xlsx; the site shows them exactly as entered, checked by the import.

## Steps

### 1. Make room for phrases in the word list
A new "feedback" tag for phrases that are not vocabulary. It never shows as a chapter, and
FishyBird and Memory Flip never use these phrases as words to learn.
**Done when:** the checks prove a feedback phrase is not a chapter and is not handed to
any game as a word.

### 2. Add the five recordings
Copy the recordings into the word list's audio folder under plain names: darn.mp3,
correct.mp3, good-job.mp3, very-good.mp3, very-good-job.mp3.
**Done when:** the five files are in lexicon/audio.

### 3. Rachel types the phrases (depends on Rachel)
Claude sends lexicon.xlsx with five new rows already filled in except the Klallam column
(id, English, recording, tag). Rachel types each phrase in the Klallam column and sends
the sheet back. Claude runs the import as a dry run, shows Rachel the report, then applies.
**Done when:** the five phrases are in the word list with their recordings linked.

### 4. FishyBird plays them
Wrong fish: "Darn", then the word again as now. Right fish on the first try or later: the
next praise phrase in turn (Correct, Good job, Very good, Very good job, then round
again), replacing the catch sound that was switched off. Sound Off silences both.
**Done when:** a wrong grab plays Darn, and four catches play the four phrases in turn.

### 5. Phrase quick guide
A "Game Phrases" section under the Pronunciation Quick Guide: each phrase in Klallam (from
the word list), its English meaning, and a play button.
**Done when:** the five phrases show under the pronunciation guide and each one plays.

### 6. Checks and publish
**Done when:** the live site has the phrase guide and FishyBird plays the phrases.

## Risks
- Steps 4 and 5 show nothing until step 3 is done; built first, they stay quiet.
- The English for each phrase is taken from the file names: Darn, Correct, Good job, Very
  good, Very good job. Rachel can change any of them in the sheet.
