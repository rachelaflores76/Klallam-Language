import { registerGame } from "@klallam/game-kit";
import type { LexiconEntry } from "@klallam/lexicon";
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

/** Two phrases with the same English would make a right tap look wrong. */
function oneEntryPerMeaning(words: readonly LexiconEntry[]): LexiconEntry[] {
  const seen = new Set<string>();
  return words.filter((entry) => {
    if (seen.has(entry.english)) return false;
    seen.add(entry.english);
    return true;
  });
}

registerGame({
  id: "phraserain",
  name: "Phrase Rain",
  icon: "\u{1F327}\uFE0F",
  layout: "panel",
  start(context) {
    const sheet = document.createElement("style");
    sheet.textContent = styles;
    const phrases = oneEntryPerMeaning(context.words());
    const body = element("div", "phraserain");
    if (phrases.length < 3) {
      body.append(element("p", "empty", "Phrase Rain needs at least three phrases in this chapter."));
      context.root.append(sheet, body);
      return;
    }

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

    function showStart(): void {
      const go = button("go", "Start");
      go.addEventListener("click", play);
      body.replaceChildren(
        element("h2", "title", "Phrase Rain"),
        element(
          "p",
          "lead",
          "Klallam phrases fall toward the water. Tap the one that matches the English before it splashes in!"
        ),
        go
      );
    }

    function play(): void {
      stop();
      let lives = LIVES;
      let score = 0;
      let falling: Falling[] = [];
      let last = 0;

      const prompt = element("div", "prompt");
      const status = element("div", "status");
      const sky = element("div", "sky");
      const water = element("div", "water");
      sky.append(water);
      body.replaceChildren(status, prompt, sky);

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
        const target = phrases[Math.floor(Math.random() * phrases.length)] as LexiconEntry;
        const others = shuffle(phrases.filter((entry) => entry !== target)).slice(0, count - 1);
        const wave = shuffle([target, ...others]);
        // The English is shown as text, never markup.
        prompt.replaceChildren(
          element("span", "prompt-label", "Tap the Klallam for:"),
          element("span", "english", target.english)
        );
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
            right: entry === target,
            gone: false,
          };
          node.addEventListener("click", () => tapped(item));
          sky.append(node);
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
          wait(newWave, 450);
          for (const other of falling) other.gone = true;
          return;
        }
        // A wrong tap shakes; the card keeps falling and cannot be tapped again.
        item.node.classList.add("wrong");
        item.node.disabled = true;
      }

      function lostOne(item: Falling): void {
        for (const other of falling) other.gone = true;
        item.node.classList.add("splash");
        lives -= 1;
        showStatus();
        if (lives <= 0) wait(() => gameOver(score), 700);
        else wait(newWave, 700);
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
          }
        }
        frame = requestAnimationFrame(tick);
      }

      showStatus();
      // Bring the whole sky into view, clear of the page's top bar, before cards appear.
      prompt.scrollIntoView({ block: "start", behavior: "smooth" });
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
          ? "Catch a phrase to set your best score."
          : `Your best here is ${previous}. Can you beat it?`;
      const again = button("go", "Play again");
      again.addEventListener("click", play);
      body.replaceChildren(
        element("h2", "title", "Game over"),
        element("p", "result", `Score: ${score}`),
        element("p", newBest ? "best new" : "best", bestLine),
        element("p", "points", `+${score * POINTS_PER_CATCH} points`),
        again
      );
    }

    showStart();
    context.root.append(sheet, body);
    return stop;
  },
});
