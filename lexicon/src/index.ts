import lexiconData from "../lexicon.json";
import tagsData from "../tags.json";

export { pickDistractors, phoneticDistance } from "./phonetics.mjs";

export interface LexiconEntry {
  id: string;
  /** Authoritative Klallam text. Never transform, normalize, or reformat this. */
  klallam: string;
  codepoints: string[];
  english: string;
  audio: string | null;
  image: string | null;
  tags: string[];
  needs_review: boolean;
  review_reasons: string[];
}

export interface Lexicon {
  version: number;
  source: string;
  entries: LexiconEntry[];
}

/** A chapter a word may be tagged with. */
export interface Chapter {
  tag: string;
  label: string;
  order: number;
  /** A tag that is not a chapter to study, such as the game feedback phrases. */
  hidden?: boolean;
  /** The section the chapter belongs to; see Section. */
  section?: string;
  /** Planned but not ready: shown as "Coming soon" and cannot be opened. */
  comingSoon?: boolean;
}

/**
 * A part of the site with its own chapters and games: Grammar, Useful Phrases. A section
 * that is not live is hidden from visitors (the maintainer decides when it goes live).
 */
export interface Section {
  id: string;
  label: string;
  order: number;
  live: boolean;
}

/** Phrases games say ("Darn", "Good job"), not vocabulary to learn. */
export const FEEDBACK_TAG = "feedback";

const lexicon = lexiconData as unknown as Lexicon;
const tagsFile = tagsData as unknown as { sections?: Section[]; chapters: Chapter[] };
const chapters = tagsFile.chapters;
const sections = tagsFile.sections ?? [];

/**
 * The chapter a set of words comes from: the one chapter every word belongs to. Games are
 * handed words, not a chapter, so this is how a game names its chapter. Undefined when the
 * words share no chapter.
 */
export function chapterOf(entries: readonly LexiconEntry[]): Chapter | undefined {
  const first = entries[0];
  if (first === undefined) return undefined;
  return getChapters().find(
    (chapter) => first.tags.includes(chapter.tag) && entries.every((entry) => entry.tags.includes(chapter.tag))
  );
}

/** The sections, in page order, whether live or not. */
export function getSections(): Section[] {
  return [...sections].sort((a, b) => a.order - b.order);
}

/** The chapters, in the order they are meant to read; only one section's if one is named. */
export function getChapters(sectionId?: string): Chapter[] {
  return chapters
    .filter((chapter) => chapter.hidden !== true)
    .filter((chapter) => sectionId === undefined || chapter.section === sectionId)
    .sort((a, b) => a.order - b.order);
}

export interface WordQuery {
  requireAudio?: boolean;
  includeNeedsReview?: boolean;
  tags?: string[];
  /** Leave out any word carrying one of these tags. */
  excludeTags?: string[];
}

export function getWords(query: WordQuery = {}): LexiconEntry[] {
  const { requireAudio = false, includeNeedsReview = true, tags, excludeTags } = query;
  return lexicon.entries.filter((entry) => {
    if (requireAudio && !entry.audio) return false;
    if (!includeNeedsReview && entry.needs_review) return false;
    if (tags?.length && !tags.some((tag) => entry.tags.includes(tag))) return false;
    if (excludeTags?.some((tag) => entry.tags.includes(tag))) return false;
    return true;
  });
}

/** Words safe to put in front of a learner: confirmed text with a recording. */
export function getPlayableWords(): LexiconEntry[] {
  return getWords({ requireAudio: true, includeNeedsReview: false, excludeTags: [FEEDBACK_TAG] });
}

export function getWordById(id: string): LexiconEntry | undefined {
  return lexicon.entries.find((entry) => entry.id === id);
}

export function audioUrl(entry: LexiconEntry, basePath = "/audio"): string | null {
  return entry.audio ? `${basePath}/${encodeURIComponent(entry.audio)}` : null;
}

export function imageUrl(entry: LexiconEntry, basePath = "/images"): string | null {
  return entry.image ? `${basePath}/${encodeURIComponent(entry.image)}` : null;
}

export function getLexiconVersion(): number {
  return lexicon.version;
}
