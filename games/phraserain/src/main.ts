import {
  pickerStyles,
  playerBadge,
  pictureUrl,
  playerPicker,
  registerGame,
  saveResult,
  sendResultsWhenOnline,
  whenPlayerChosen,
  type Player,
} from "@klallam/game-kit";
import { chapterOf, getWordById, type LexiconEntry } from "@klallam/lexicon";
import styles from "./style.css?inline";

function element(tag: string, className: string, text?: string): HTMLElement {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function button(className: string, text: string): HTMLButtonElement {
  const node = element("button", className, text) as HTMLButtonElement;
  node.type = "button";
  return node;
}

function shuffle<T>(items: readonly T[]): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j] as T, out[i] as T];
  }
  return out;
}

const CONFETTI_COLOURS = ["#ffd447", "#ff5c8a", "#18c29c", "#2f9bff", "#ffffff", "#ff9a3c"];
// The game feedback phrases Rachel recorded ("Darn", "Correct"...), from the shared lexicon.
const DARN_ID = "darn";
const PRAISE_IDS = ["correct", "good-job", "very-good", "very-good-job"];
const SOUND_KEY = "sound.v1";

function reducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** A small burst of confetti from a point inside a positioned box. */
function confetti(box: HTMLElement, x: number, y: number, pieces: number, spread: number): void {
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

/**
 * Shrinks a card's text until its longest word fits on one line, so a Klallam word is
 * never cut in two. Stops at a size that is still readable.
 */
function fitText(node: HTMLElement): void {
  let size = parseFloat(getComputedStyle(node).fontSize);
  while (node.scrollWidth > node.clientWidth + 1 && size > 11) {
    size -= 1;
    node.style.fontSize = `${size}px`;
  }
}

const LIVES = 3;
/** Pixels per second a card falls at the start, how much each point adds, and the top. */
const START_SPEED = 38;
const SPEED_PER_POINT = 4;
const TOP_SPEED = 130;
const POINTS_PER_CATCH = 5;
const BEST_KEY = "best.v1";
/** Cards start just above the sky, staggered by up to this much, so they drift in. */
const STAGGER = 50;

interface Falling {
  entry: LexiconEntry;
  node: HTMLButtonElement;
  y: number;
  right: boolean;
  gone: boolean;
}

/**
 * The meaning without an "(another way)" or "(a third way)" label, so another way of
 * saying the same thing is never offered as a wrong answer.
 */
function meaning(entry: LexiconEntry): string {
  return entry.english.replace(/\s*\((another|a third|a fourth) way\)\s*$/i, "").trim();
}

/** Two phrases with the same English would make a right tap look wrong. */
function oneEntryPerMeaning(words: readonly LexiconEntry[]): LexiconEntry[] {
  const seen = new Set<string>();
  return words.filter((entry) => {
    if (seen.has(entry.english)) return false;
    seen.add(entry.english);
    return true;
  });
}

interface RainOptions {
  id: string;
  name: string;
  icon: string;
  /** Show the word's picture at the top in place of its English (Picture Rain, Animals). */
  pictures: boolean;
  /** Whether finished rounds go to the maintainer's sheet (CLAUDE.md, the exception). */
  track: boolean;
}

/** Phrase Rain and its picture twin are one game told what to show at the top. */
function registerRain(options: RainOptions): void {
  registerGame({
    id: options.id,
    name: options.name,
    icon: options.icon,
    layout: "panel",
    start(context) {
      const sheet = document.createElement("style");
      sheet.textContent = styles;
      const phrases = oneEntryPerMeaning(
        options.pictures ? context.words().filter((entry) => pictureUrl(entry) !== null) : context.words()
      );
      const body = element("div", "phraserain");
      if (phrases.length < 3) {
        body.append(
          element(
            "p",
            "empty",
            options.pictures
              ? "Picture Rain needs at least three words with pictures in this chapter."
              : "Phrase Rain needs at least three phrases in this chapter."
          )
        );
        context.root.append(sheet, body);
        return;
      }

      // Sound: on unless switched off on this device; the button is in the bar and on the start screen.
      const soundOn = (): boolean => context.storage.read(SOUND_KEY) !== false;
      function soundButton(): HTMLButtonElement {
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
      }
      let nextPraise = 0;
      function say(id: string): void {
        const entry = getWordById(id);
        if (entry !== undefined && soundOn()) context.playRecording(entry);
      }
      const praise = (): void => {
        say(PRAISE_IDS[nextPraise % PRAISE_IDS.length] ?? "correct");
        nextPraise += 1;
      };

      let frame = 0;
      const timers = new Set<number>();
      const wait = (run: () => void, ms: number): void => {
        const id = window.setTimeout(() => {
          timers.delete(id);
          run();
        }, ms);
        timers.add(id);
      };
      const stop = (): void => {
        cancelAnimationFrame(frame);
        for (const id of timers) window.clearTimeout(id);
        timers.clear();
      };

      let player: Player | null = null;

      function badge(): HTMLElement {
        const row = element("div", "who");
        if (player !== null) {
          row.append(
            playerBadge(player, () => {
              stop();
              body.replaceChildren(
                playerPicker((chosen) => {
                  player = chosen;
                  showStart();
                })
              );
            })
          );
        }
        return row;
      }

      function showStart(): void {
        const go = button("go", "Start");
        go.addEventListener("click", play);
        body.replaceChildren(
          badge(),
          element("h2", "title", options.name),
          element(
            "p",
            "lead",
            options.pictures
              ? "Klallam words fall toward the water. Tap the one that matches the animal before it splashes in!"
              : "Klallam phrases fall toward the water. Tap the one that matches the English before it splashes in!"
          ),
          go,
          soundButton()
        );
      }

      /** Clouds drifting across the sky; decoration only. */
      function clouds(): HTMLElement[] {
        return [1, 2, 3].map((n) => element("span", `cloud c${n}`));
      }

      function play(): void {
        stop();
        let lives = LIVES;
        let score = 0;
        let falling: Falling[] = [];
        let last = 0;
        let wrongTaps = 0;
        let target: LexiconEntry | null = null;
        // The English of phrases tapped wrong or missed, once each, for the sheet.
        const practice = new Set<string>();

        const prompt = element("div", "prompt");
        const status = element("div", "status");
        const sky = element("div", "sky");
        const water = element("div", "water");
        sky.append(...clouds(), water);
        const bar = element("div", "bar");
        bar.append(status, soundButton());
        body.replaceChildren(badge(), bar, prompt, sky);

        function showStatus(): void {
          status.textContent = `Score ${score} \u00B7 ${"\u2764\uFE0F".repeat(lives)}${"\u{1F90D}".repeat(LIVES - lives)}`;
        }

        /** How many cards fall side by side: fewer on a narrow screen so long ones fit. */
        function lanes(): number {
          return sky.clientWidth < 560 ? 3 : 4;
        }

        function newWave(): void {
          for (const item of falling) item.node.remove();
          const count = Math.min(lanes(), phrases.length);
          const goal = phrases[Math.floor(Math.random() * phrases.length)] as LexiconEntry;
          target = goal;
          const others = shuffle(
            phrases.filter((entry) => entry !== goal && meaning(entry) !== meaning(goal))
          ).slice(0, count - 1);
          const wave = shuffle([goal, ...others]);
          // The English is shown as text, never markup.
          const url = pictureUrl(goal);
          if (options.pictures && url !== null) {
            const image = document.createElement("img");
            image.className = "prompt-pic";
            image.src = url;
            image.alt = goal.english;
            image.draggable = false;
            prompt.replaceChildren(element("span", "prompt-label", "Tap the Klallam for this animal:"), image);
          } else {
            prompt.replaceChildren(
              element("span", "prompt-label", "Tap the Klallam for:"),
              element("span", "english", goal.english)
            );
          }
          const laneWidth = 100 / count;
          falling = wave.map((entry, lane) => {
            // Built as text, never markup, so no Klallam mark can be lost to HTML parsing.
            const node = button("card", entry.klallam);
            node.style.left = `calc(${lane * laneWidth}% + 6px)`;
            node.style.width = `calc(${laneWidth}% - 12px)`;
            const item: Falling = {
              entry,
              node,
              y: 0,
              right: entry === goal,
              gone: false,
            };
            node.addEventListener("click", () => tapped(item));
            sky.append(node);
            fitText(node);
            // Just above the top edge, once its height is known, so it slides into view.
            item.y = -node.offsetHeight - Math.random() * STAGGER;
            node.style.transform = `translateY(${item.y}px)`;
            return item;
          });
        }

        function tapped(item: Falling): void {
          if (item.gone) return;
          if (item.right) {
            score += 1;
            context.awardPoints(POINTS_PER_CATCH);
            item.gone = true;
            item.node.classList.add("caught");
            showStatus();
            praise();
            const box = sky.getBoundingClientRect();
            const card = item.node.getBoundingClientRect();
            confetti(sky, card.left - box.left + card.width / 2, card.top - box.top + card.height / 2, 22, 90);
            wait(newWave, 450);
            for (const other of falling) other.gone = true;
            return;
          }
          // A wrong tap shakes; the card keeps falling and cannot be tapped again.
          item.node.classList.add("wrong");
          item.node.disabled = true;
          wrongTaps += 1;
          if (target !== null) practice.add(target.english);
          say(DARN_ID);
        }

        function lostOne(item: Falling): void {
          for (const other of falling) other.gone = true;
          item.node.classList.add("splash");
          practice.add(item.entry.english);
          splash(item);
          say(DARN_ID);
          lives -= 1;
          showStatus();
          if (lives <= 0) {
            // Saved on the device first, then sent to the sheet when it can be.
            if (player !== null && options.track) {
              saveResult(options.id, player.name, {
                chapter: chapterOf(phrases)?.label ?? "",
                score,
                wrongTaps,
                practice: [...practice],
              });
              sendResultsWhenOnline(options.id);
            }
            wait(() => gameOver(score), 700);
          }
          else wait(newWave, 700);
        }

        /** Rings on the water where a card went in. */
        function splash(item: Falling): void {
          if (reducedMotion()) return;
          const ring = element("span", "ring");
          const box = sky.getBoundingClientRect();
          const card = item.node.getBoundingClientRect();
          ring.style.left = `${card.left - box.left + card.width / 2}px`;
          ring.addEventListener("animationend", () => ring.remove());
          water.append(ring);
        }

        function tick(now: number): void {
          const seconds = last === 0 ? 0 : Math.min((now - last) / 1000, 0.1);
          last = now;
          const floor = sky.clientHeight - water.clientHeight;
          for (const item of falling) {
            if (item.gone) continue;
            item.y += Math.min(START_SPEED + score * SPEED_PER_POINT, TOP_SPEED) * seconds;
            item.node.style.transform = `translateY(${item.y}px)`;
            if (item.y + item.node.offsetHeight >= floor) {
              if (item.right) {
                lostOne(item);
                break;
              }
              item.gone = true;
              item.node.classList.add("sunk");
              splash(item);
            }
          }
          frame = requestAnimationFrame(tick);
        }

        showStatus();
        // Bring the whole sky into view, clear of the page's top bar, before cards appear.
        bar.scrollIntoView({ block: "start", behavior: "smooth" });
        newWave();
        frame = requestAnimationFrame(tick);
      }

      /**
       * The best score is kept per chapter. The game is told its words, not its chapter, so
       * the chapter is recognised by a short fingerprint of its phrase ids.
       */
      function bestKey(): string {
        let hash = 0;
        for (const char of phrases.map((entry) => entry.id).sort().join(",")) {
          hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
        }
        return `${BEST_KEY}.${hash.toString(36)}`;
      }

      function gameOver(score: number): void {
        stop();
        context.finish({ score, outOf: score });
        const stored = context.storage.read(bestKey());
        const previous = typeof stored === "number" && Number.isFinite(stored) ? stored : null;
        const newBest = score > 0 && (previous === null || score > previous);
        if (newBest) context.storage.write(bestKey(), score);
        const bestLine = newBest
          ? previous === null
            ? `Your first best score: ${score}!`
            : `New best! ${score} beats your old best of ${previous}.`
          : previous === null
            ? `Catch a ${options.pictures ? "word" : "phrase"} to set your best score.`
            : `Your best here is ${previous}. Can you beat it?`;
        const again = button("go", "Play again");
        again.addEventListener("click", play);
        body.replaceChildren(
          badge(),
          element("h2", "title", "Game over"),
          element("p", "result", `Score: ${score}`),
          element("p", newBest ? "best new" : "best", bestLine),
          element("p", "points", `+${score * POINTS_PER_CATCH} points`),
          again
        );
      }

      whenPlayerChosen(
        (picker) => body.replaceChildren(picker),
        (chosen) => {
          player = chosen;
          showStart();
        }
      );
      context.root.append(sheet, pickerStyles(), body);
      return stop;
    },
  });
}

registerRain({ id: "phraserain", name: "Phrase Rain", icon: "\u{1F327}\uFE0F", pictures: false, track: true });
registerRain({ id: "picturerain", name: "Picture Rain", icon: "\u{1F43E}", pictures: true, track: false });

