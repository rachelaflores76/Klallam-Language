import { getChapters, getSections, type LexiconEntry } from "@klallam/lexicon";

// The site hands FishyBird one section's words (Grammar or Useful Phrases). The section's
// name goes in front of the level in saved rounds and the Google Sheet, for example
// "Grammar: Level 1", so the two sections' rounds can be told apart.
const DEFAULT_SECTION = "grammar";

function sectionIdOf(entry: LexiconEntry): string {
  for (const tag of entry.tags) {
    const section = getChapters().find((chapter) => chapter.tag === tag)?.section;
    if (section !== undefined) return section;
  }
  return DEFAULT_SECTION;
}

/** The section's name for this pool of words; Grammar when it cannot tell. */
export function sectionLabel(pool: readonly LexiconEntry[]): string {
  const first = pool[0];
  const id = first === undefined ? DEFAULT_SECTION : sectionIdOf(first);
  return getSections().find((section) => section.id === id)?.label ?? "Grammar";
}
