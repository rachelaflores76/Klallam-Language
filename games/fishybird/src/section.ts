import { getChapters, getSections, type LexiconEntry } from "@klallam/lexicon";

// The site hands FishyBird one section's words (Grammar or Useful Phrases). The section's
// name goes in front of the level in saved rounds and the Google Sheet, for example
// "Grammar: Level 1", so the two sections' rounds can be told apart.
const DEFAULT_SECTION = "grammar";

/** Every section of the word's chapters; a word in no chapter is Grammar's. */
function sectionsOf(entry: LexiconEntry): Set<string> {
  const found = new Set<string>();
  for (const tag of entry.tags) {
    const section = getChapters().find((chapter) => chapter.tag === tag)?.section;
    if (section !== undefined) found.add(section);
  }
  if (found.size === 0) found.add(DEFAULT_SECTION);
  return found;
}

/**
 * The section all of these words share. A word can sit in both sections (a Grammar noun
 * also used in a phrase chapter), so the answer is the one section common to the whole
 * pool. Grammar when it cannot tell.
 */
export function sectionLabel(pool: readonly LexiconEntry[]): string {
  let shared: Set<string> | null = null;
  for (const entry of pool) {
    const mine = sectionsOf(entry);
    const before: Set<string> | null = shared;
    shared = before === null ? mine : new Set([...before].filter((id: string) => mine.has(id)));
  }
  const sections = getSections();
  const pick = sections.find((section) => shared?.has(section.id) === true);
  return pick?.label ?? sections.find((section) => section.id === DEFAULT_SECTION)?.label ?? "Grammar";
}
