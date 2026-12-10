import { audioUrl, imageUrl, type LexiconEntry } from "@klallam/lexicon";

/** Where the recordings are served from. See the audio plugin this package ships. */
const AUDIO_BASE = `${import.meta.env.BASE_URL}audio`;

const player = new Audio();

export function recordingUrl(entry: LexiconEntry): string | null {
  return audioUrl(entry, AUDIO_BASE);
}

/** Where the pictures are served from, by the same plugin as the recordings. */
const IMAGES_BASE = `${import.meta.env.BASE_URL}images`;

export function pictureUrl(entry: LexiconEntry): string | null {
  return imageUrl(entry, IMAGES_BASE);
}

/**
 * Whether a recording started here is still going. Tracked rather than read from the
 * player, which reports "paused" for a moment while the next file loads.
 */
let speaking = false;
let waiting: Array<() => void> = [];

function quiet(): void {
  speaking = false;
  const next = waiting;
  waiting = [];
  for (const run of next) run();
}

player.addEventListener("ended", quiet);
player.addEventListener("error", quiet);

/**
 * Runs once the recording now playing has finished, so the next one never cuts it off.
 * Runs straight away when nothing is playing, and after a few seconds at most regardless.
 */
export function afterCurrentRecording(run: () => void, longestWait = 4000): void {
  if (!speaking) {
    run();
    return;
  }
  let done = false;
  const once = (): void => {
    if (done) return;
    done = true;
    window.clearTimeout(timer);
    run();
  };
  const timer = window.setTimeout(once, longestWait);
  waiting.push(once);
}

export function playRecording(entry: LexiconEntry): void {
  const url = recordingUrl(entry);
  if (url === null) return;
  playRecordingUrl(url);
}

export function playRecordingUrl(url: string): void {
  player.pause();
  speaking = true;
  player.src = url;
  void player.play().catch((error: unknown) => {
    // Starting a new word interrupts the previous play() promise. That is not a fault.
    if (error instanceof DOMException && error.name === "AbortError") return;
    // Could not play at all (blocked, or sound off on the device): nothing to wait for.
    quiet();
    console.error("Recording did not play:", url, error);
  });
}
