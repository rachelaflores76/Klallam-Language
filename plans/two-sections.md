# Two sections: Grammar and Useful Phrases

**Goal:** The page gets two separate sections stacked one above the other: Grammar (every
chapter there now) and Useful Phrases (new chapters still to come). Each has its own
chapters and the same games. Useful Phrases stays hidden from visitors until Rachel's
chapters are in and she says it can go live.

**Not doing:**
- Any Useful Phrases chapters or words yet. Rachel sends the chapters later; their words
  come in through lexicon.xlsx like every other word.
- Different games for Useful Phrases. Same six for now; that can change later.
- Changing any Klallam text.

## Steps

### 1. Sections in the word list
The chapter list (lexicon/tags.json) gains two sections, Grammar and Useful Phrases. Every
existing chapter belongs to Grammar. Useful Phrases is listed but switched off.
**Done when:** the checks prove every chapter belongs to a known section, and Useful
Phrases is off.

### 2. Stacked sections on the page
A "Grammar" heading over today's chapter cards, then a "Useful Phrases" heading with its
own cards underneath. Choosing a chapter opens the games directly under that chapter's
section. While Useful Phrases is off, visitors see only Grammar; adding "?preview=phrases"
to the address shows the hidden section so Rachel can look at it.
**Done when:** the normal page shows Grammar only, and the preview address also shows
Useful Phrases with a "chapters coming soon" note.

### 3. Each section's own words in FishyBird and Memory Flip
FishyBird and Memory Flip use the recorded words of the section the chosen chapter is in.
Grammar keeps exactly the words they use today.
**Done when:** in Grammar, both games are handed the same words as before this change.

### 4. The section in FishyBird's level name
Rounds record their level as, for example, "Grammar: Level 1", on My Progress and in the
Google Sheet. CLAUDE.md's note on what may be sent is updated to say so.
**Done when:** a finished Grammar round is saved as "Grammar: Level 1".

### 5. Checks and publish
**Done when:** the live page shows the Grammar heading, and Useful Phrases stays hidden.

## Later, when Rachel sends the chapters
1. Claude adds the chapter names (English) to the Useful Phrases section.
2. Rachel adds the phrases in lexicon.xlsx, tagged with those chapters; the import report
   is checked as usual.
3. Rachel previews it, and says when to switch it on.

## Risks
- Rounds saved before this change say "Level 1"; new ones say "Grammar: Level 1". My
  Progress and the sheet will list them as separate levels.
- The preview address is not secret; anyone who types it sees an empty "coming soon"
  section. Nothing else is revealed.
