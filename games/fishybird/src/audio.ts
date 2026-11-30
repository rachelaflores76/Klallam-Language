import { audioUrl, getWordById } from "@klallam/lexicon";
import { soundOn } from "./sound";

/** Where the game serves the lexicon recordings from. See the audio plugin in vite.config.ts. */
const AUDIO_BASE = `${import.meta.env.BASE_URL}audio`;

const player = new Audio();
const feedback = new Audio();

/**
 * Plays a word's recording. With sound switched off, only a recording the player asked
 * for (the "Hear it again" button) plays; nothing plays on its own.
 */
export function playWord(url: string, requested = false): void {
  if (!requested && !soundOn()) return;
  player.pause();
  player.src = url;
  void player.play().catch((error: unknown) => {
    // Starting a new word interrupts the previous play() promise. That is not a fault.
    if (error instanceof DOMException && error.name === "AbortError") return;
    console.error("Recording did not play:", url, error);
  });
}

// The feedback phrases are lexicon entries tagged "feedback", typed by the maintainer in
// lexicon.xlsx. They are found by id; until one is in the lexicon it is simply skipped.
const WRONG_ID = "darn";
/** Played in this order, one per catch, then round again. */
const PRAISE_IDS = ["correct", "good-job", "very-good", "very-good-job"] as const;

function phraseUrl(id: string): string | null {
  const entry = getWordById(id);
  return entry === undefined ? null : audioUrl(entry, AUDIO_BASE);
}

// With no phrase to wait for, the next word still waits this long after a catch.
const SILENT_PAUSE_MS = 1000;
// A phrase that never reports finishing still cannot hold the game up longer than this.
const LONGEST_PHRASE_MS = 4000;

let nextPraise = 0;

/** Plays a feedback phrase and resolves when it finishes, fails, or runs too long. */
function playPhrase(url: string): Promise<void> {
  feedback.pause();
  feedback.src = url;
  return new Promise((resolve) => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve();
    };
    const timer = window.setTimeout(done, LONGEST_PHRASE_MS);
    feedback.addEventListener("ended", done, { once: true });
    feedback.addEventListener("error", done, { once: true });
    feedback.play().catch(done);
  });
}

/**
 * After a catch: the next praise phrase in turn, resolving when it has been said.
 * Silent (a short pause) with sound off or before the phrases are in the lexicon.
 */
export function playCatchChime(): Promise<void> {
  const url = soundOn() ? phraseUrl(PRAISE_IDS[nextPraise % PRAISE_IDS.length] ?? "") : null;
  if (url === null) return new Promise((resolve) => setTimeout(resolve, SILENT_PAUSE_MS));
  nextPraise += 1;
  return playPhrase(url);
}

/** After a wrong fish: "Darn", then the word again so the player hears what to find. */
export function playWrong(wordUrl: string | null): void {
  if (!soundOn()) return;
  const darn = phraseUrl(WRONG_ID);
  if (darn === null) {
    if (wordUrl !== null) playWord(wordUrl);
    return;
  }
  player.pause();
  void playPhrase(darn).then(() => {
    if (wordUrl !== null) playWord(wordUrl);
  });
}
