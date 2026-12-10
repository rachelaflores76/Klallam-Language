import { getWordById, type LexiconEntry } from "@klallam/lexicon";
import { afterCurrentRecording } from "./audio";
import type { GameContext } from "./index";

// Shared by the picture games (Animals, Dec 2026): small DOM helpers, confetti, and the
// feedback voices ("Darn", and the four praise phrases in turn) with a sound switch.

export function element(tag: string, className: string, text?: string): HTMLElement {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function button(className: string, text: string): HTMLButtonElement {
  const node = element("button", className, text) as HTMLButtonElement;
  node.type = "button";
  return node;
}

export function shuffle<T>(items: readonly T[]): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j] as T, out[i] as T];
  }
  return out;
}

export function reducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Two words with the same English would make a right answer look wrong. */
export function oneWordPerMeaning(words: readonly LexiconEntry[]): LexiconEntry[] {
  const seen = new Set<string>();
  return words.filter((entry) => {
    if (seen.has(entry.english)) return false;
    seen.add(entry.english);
    return true;
  });
}

/**
 * Shrinks a box's text until its longest word fits on one line, so a Klallam word is
 * never cut in two. Stops at a size that is still readable.
 */
export function fitText(node: HTMLElement): void {
  let size = parseFloat(getComputedStyle(node).fontSize);
  while (node.scrollWidth > node.clientWidth + 1 && size > 11) {
    size -= 1;
    node.style.fontSize = `${size}px`;
  }
}

/** A word's picture, as an image with the English as its description. */
export function picture(url: string, english: string, className = "pic"): HTMLImageElement {
  const image = document.createElement("img");
  image.className = className;
  image.src = url;
  image.alt = english;
  image.draggable = false;
  return image;
}

const CONFETTI_COLOURS = ["#ffd447", "#ff5c8a", "#18c29c", "#2f9bff", "#ffffff", "#ff9a3c"];

/** A small burst of confetti from a point inside a positioned box. */
export function confetti(box: HTMLElement, x: number, y: number, pieces: number, spread: number): void {
  if (reducedMotion()) return;
  for (let i = 0; i < pieces; i += 1) {
    const piece = element("span", "confetti");
    const angle = Math.random() * Math.PI * 2;
    const distance = spread * (0.5 + Math.random() * 0.7);
    piece.style.left = `${x}px`;
    piece.style.top = `${y}px`;
    piece.style.background = CONFETTI_COLOURS[i % CONFETTI_COLOURS.length] ?? "#ffffff";
    piece.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--dy", `${Math.sin(angle) * distance - spread * 0.3}px`);
    piece.style.setProperty("--r", `${Math.round(Math.random() * 720 - 360)}deg`);
    piece.addEventListener("animationend", () => piece.remove());
    box.append(piece);
  }
}

/** Confetti from the middle of an element, inside the positioned box that holds it. */
export function confettiAt(box: HTMLElement, target: HTMLElement, pieces = 22, spread = 90): void {
  const outer = box.getBoundingClientRect();
  const inner = target.getBoundingClientRect();
  confetti(box, inner.left - outer.left + inner.width / 2, inner.top - outer.top + inner.height / 2, pieces, spread);
}

// The feedback phrases Rachel recorded ("Darn", "Correct"...), from the shared lexicon.
const DARN_ID = "darn";
const PRAISE_IDS = ["correct", "good-job", "very-good", "very-good-job"];
const SOUND_KEY = "sound.v1";

export interface Voices {
  soundOn(): boolean;
  /** A button that switches this game's sounds on and off on this device. */
  soundButton(): HTMLButtonElement;
  praise(): void;
  darn(): void;
  /** Plays a word's own recording, when it has one and sound is on. */
  say(entry: LexiconEntry): void;
  /** The same, but only once whatever is playing now ("Good job", "Darn") has finished. */
  sayNext(entry: LexiconEntry): void;
}

export function voices(context: GameContext): Voices {
  const soundOn = (): boolean => context.storage.read(SOUND_KEY) !== false;
  let nextPraise = 0;
  const sayId = (id: string): void => {
    const entry = getWordById(id);
    if (entry !== undefined && soundOn()) context.playRecording(entry);
  };
  return {
    soundOn,
    soundButton() {
      const toggle = button("sound", "");
      const show = (): void => {
        toggle.textContent = soundOn() ? "\u{1F50A} Sound: On" : "\u{1F507} Sound: Off";
        toggle.setAttribute("aria-pressed", String(soundOn()));
      };
      show();
      toggle.addEventListener("click", () => {
        context.storage.write(SOUND_KEY, !soundOn());
        show();
      });
      return toggle;
    },
    praise() {
      sayId(PRAISE_IDS[nextPraise % PRAISE_IDS.length] ?? "correct");
      nextPraise += 1;
    },
    darn() {
      sayId(DARN_ID);
    },
    say(entry) {
      if (soundOn() && context.canPlay(entry)) context.playRecording(entry);
    },
    sayNext(entry) {
      if (!soundOn() || !context.canPlay(entry)) return;
      afterCurrentRecording(() => context.playRecording(entry));
    },
  };
}

/** The styles every picture game shares: confetti, the sound button, shake and pop. */
export function funStyles(): HTMLStyleElement {
  const sheet = document.createElement("style");
  sheet.textContent = `
.confetti { position: absolute; width: 9px; height: 13px; border-radius: 2px; pointer-events: none;
  z-index: 5; animation: burst 0.9s ease-out forwards; }
@keyframes burst { to { transform: translate(var(--dx), var(--dy)) rotate(var(--r)); opacity: 0; } }
.sound { font: inherit; font-size: 0.85rem; font-weight: 800; padding: 7px 12px; border-radius: 999px;
  border: 2px solid #d5ddef; background: #fff; color: #1f2a44; cursor: pointer; }
.shake { animation: shake 0.4s; }
@keyframes shake { 20%, 60% { transform: translateX(-7px); } 40%, 80% { transform: translateX(7px); } }
.pop { animation: pop 0.45s ease-out; }
@keyframes pop { 40% { transform: scale(1.12); } }
@media (prefers-reduced-motion: reduce) { .shake, .pop { animation: none; } }
`;
  return sheet;
}
