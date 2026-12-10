import {
  button,
  confettiAt,
  element,
  fitText,
  funStyles,
  oneWordPerMeaning,
  pickerStyles,
  pictureUrl,
  playerBadge,
  playerPicker,
  reducedMotion,
  registerGame,
  saveResult,
  sendResultsWhenOnline,
  shuffle,
  voices,
  whenPlayerChosen,
  type Player,
} from "@klallam/game-kit";
import { chapterOf, type LexiconEntry } from "@klallam/lexicon";
import styles from "./style.css?inline";

// Animal Parade (Animals, Dec 2026), FishyBird's idea made for pictures: a Klallam word
// at the top, animals parade across the meadow in rows, tap the one the word names.
// A wrong tap says "Darn"; letting the right animal get away costs a heart.

const LIVES = 3;
const LANES = 3;
const POINTS_PER_CATCH = 5;
/** Pixels per second at the start, how much each point adds, and the top speed. */
const START_SPEED = 70;
const SPEED_PER_POINT = 6;
const TOP_SPEED = 210;
/** Size of an animal on the meadow, in pixels. */
const ANIMAL_SIZE = 96;
const BEST_KEY = "best.v1";
/**
 * At sea the top row is sky and the two below are water, so these fly in the top row and
 * everything else swims. Lexicon ids, never shown.
 */
const FLYERS = new Set(["bird", "crow", "raven", "eagle", "hummingbird", "robin", "butterfly", "chicken"]);

interface Walker {
  entry: LexiconEntry;
  node: HTMLButtonElement;
  x: number;
  /** +1 walks left to right, -1 right to left. */
  direction: number;
  /** Each animal keeps its own pace, a little faster or slower than the parade. */
  pace: number;
  right: boolean;
  gone: boolean;
}

registerGame({
  id: "animalparade",
  name: "Animal Parade",
  icon: "\u{1F3AA}",
  layout: "panel",
  start(context) {
    const sheet = document.createElement("style");
    sheet.textContent = styles;
    const body = element("div", "animalparade");
    context.root.append(sheet, funStyles(), pickerStyles(), body);

    const animals = oneWordPerMeaning(context.words().filter((entry) => pictureUrl(entry) !== null));
    if (animals.length < LANES) {
      body.append(element("p", "empty", "Animal Parade needs at least three animals with pictures in this chapter."));
      return;
    }

    // Birds and water animals parade over the sea, not across a meadow.
    const atSea = chapterOf(animals)?.tag === "birds-water-animals";

    const voice = voices(context);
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
      const go = button("go", "Start the parade!");
      go.addEventListener("click", play);
      body.replaceChildren(
        badge(),
        element("h2", "title", "Animal Parade"),
        element(
          "p",
          "lead",
          atSea
            ? "Read the Klallam word at the top. Birds and sea animals go by \u2014 tap the one it names before it gets away!"
            : "Read the Klallam word at the top. The animals parade across \u2014 tap the one it names before it gets away!"
        ),
        go,
        voice.soundButton()
      );
    }

    function play(): void {
      stop();
      let lives = LIVES;
      let score = 0;
      let walkers: Walker[] = [];
      let last = 0;
      let wrongTaps = 0;
      let goalNow: LexiconEntry | null = null;
      // The English of animals tapped wrong or missed, once each, for the sheet.
      const practice = new Set<string>();

      const status = element("div", "status");
      const bar = element("div", "bar");
      bar.append(status, voice.soundButton());
      const prompt = element("div", "prompt");
      const meadow = element("div", atSea ? "meadow sea" : "meadow");
      meadow.append(
        element("span", "sun"),
        ...(atSea
          ? [element("span", "cloud c1"), element("span", "cloud c2"), element("span", "waves")]
          : [element("span", "hill h1"), element("span", "hill h2")])
      );
      const lanes = Array.from({ length: LANES }, (_, i) => {
        const lane = element("div", `lane l${i + 1}`);
        meadow.append(lane);
        return lane;
      });
      body.replaceChildren(badge(), bar, prompt, meadow);

      function showStatus(): void {
        status.textContent = `Score ${score} \u00B7 ${"\u2764\uFE0F".repeat(lives)}${"\u{1F90D}".repeat(LIVES - lives)}`;
      }

      function speed(): number {
        return Math.min(START_SPEED + score * SPEED_PER_POINT, TOP_SPEED);
      }

      function newWave(): void {
        for (const walker of walkers) walker.node.remove();
        const goal = animals[Math.floor(Math.random() * animals.length)] as LexiconEntry;
        const others = shuffle(animals.filter((entry) => entry !== goal)).slice(0, LANES - 1);
        const wave = atSea ? seaWave(goal) : shuffle([goal, ...others]);
        goalNow = goal;
        // Built as text, never markup, so no Klallam mark can be lost to HTML parsing.
        const word = element("span", "word", goal.klallam);
        prompt.replaceChildren(element("span", "prompt-label", "Tap the animal for:"), word);
        fitText(word);
        // The word is spoken as it appears, when it has a recording, once any "Good job"
        // or "Darn" still playing has finished.
        voice.sayNext(goal);
        const width = meadow.clientWidth;
        walkers = wave.map((entry, i) => {
          const direction = Math.random() < 0.5 ? 1 : -1;
          const node = button("animal", "");
          node.setAttribute("aria-label", entry.english);
          const image = document.createElement("img");
          image.src = pictureUrl(entry) ?? "";
          image.alt = "";
          image.draggable = false;
          node.append(image);
          // Staggered starts, just off the edge, so they come in one after another.
          const offset = ANIMAL_SIZE + Math.random() * 160;
          const walker: Walker = {
            entry,
            node,
            x: direction > 0 ? -offset : width + offset - ANIMAL_SIZE,
            direction,
            pace: 0.8 + Math.random() * 0.45,
            right: entry === goal,
            gone: false,
          };
          node.style.transform = `translateX(${walker.x}px)`;
          node.addEventListener("click", () => tapped(walker));
          lanes[i]?.append(node);
          return walker;
        });
      }

      /** One flyer for the sky row, swimmers for the water rows; the goal is always one of them. */
      function seaWave(goal: LexiconEntry): LexiconEntry[] {
        const flyers = shuffle(animals.filter((entry) => FLYERS.has(entry.id) && entry !== goal));
        const swimmers = shuffle(animals.filter((entry) => !FLYERS.has(entry.id) && entry !== goal));
        if (FLYERS.has(goal.id)) {
          if (swimmers.length >= LANES - 1) return [goal, ...shuffle(swimmers.slice(0, LANES - 1))];
        } else if (flyers.length > 0 && swimmers.length >= LANES - 2) {
          return [flyers[0] as LexiconEntry, ...shuffle([goal, ...swimmers.slice(0, LANES - 2)])];
        }
        // Not enough of one kind: fall back to any rows.
        return shuffle([goal, ...shuffle(animals.filter((entry) => entry !== goal)).slice(0, LANES - 1)]);
      }

      function tapped(walker: Walker): void {
        if (walker.gone) return;
        if (walker.right) {
          score += 1;
          context.awardPoints(POINTS_PER_CATCH);
          walker.gone = true;
          walker.node.classList.add("caught");
          for (const other of walkers) other.gone = true;
          showStatus();
          voice.praise();
          confettiAt(meadow, walker.node, 26, 100);
          wait(newWave, 650);
          return;
        }
        walker.gone = true;
        walker.node.disabled = true;
        walker.node.classList.add("wrong");
        wrongTaps += 1;
        if (goalNow !== null) practice.add(goalNow.english);
        voice.darn();
      }

      function gotAway(): void {
        for (const walker of walkers) walker.gone = true;
        if (goalNow !== null) practice.add(goalNow.english);
        voice.darn();
        lives -= 1;
        showStatus();
        prompt.classList.add("shake");
        wait(() => prompt.classList.remove("shake"), 450);
        if (lives <= 0) {
          // Saved on the device first, then sent to the sheet when it can be.
          if (player !== null) {
            saveResult("animalparade", player.name, {
              chapter: chapterOf(animals)?.label ?? "",
              score,
              wrongTaps,
              practice: [...practice],
            });
            sendResultsWhenOnline("animalparade");
          }
          wait(() => gameOver(score), 700);
        }
        else wait(newWave, 700);
      }

      function tick(now: number): void {
        const seconds = last === 0 ? 0 : Math.min((now - last) / 1000, 0.1);
        last = now;
        const width = meadow.clientWidth;
        for (const walker of walkers) {
          if (walker.gone && !walker.node.classList.contains("wrong")) continue;
          walker.x += walker.direction * speed() * walker.pace * seconds;
          walker.node.style.transform = `translateX(${walker.x}px)`;
          const away = walker.direction > 0 ? walker.x > width + 10 : walker.x < -ANIMAL_SIZE - 10;
          if (away && !walker.gone && walker.right) {
            gotAway();
            break;
          }
        }
        frame = requestAnimationFrame(tick);
      }

      showStatus();
      bar.scrollIntoView({ block: "start", behavior: reducedMotion() ? "auto" : "smooth" });
      newWave();
      frame = requestAnimationFrame(tick);
    }

    /** The best score is kept per chapter, recognised by a fingerprint of its animals. */
    function bestKey(): string {
      let hash = 0;
      for (const char of animals.map((entry) => entry.id).sort().join(",")) {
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
          ? "Catch an animal to set your best score."
          : `Your best here is ${previous}. Can you beat it?`;
      const again = button("go", "Play again");
      again.addEventListener("click", play);
      const done = element("div", "done");
      done.append(
        element("h2", "title", "The parade is over!"),
        element("p", "result", `Score: ${score}`),
        element("p", newBest ? "best new" : "best", bestLine),
        element("p", "points", `+${score * POINTS_PER_CATCH} points`),
        again
      );
      body.replaceChildren(badge(), done);
      if (newBest) wait(() => confettiAt(body, done, 60, 200), 100);
    }

    whenPlayerChosen(
      (picker) => body.replaceChildren(picker),
      (chosen) => {
        player = chosen;
        showStart();
      }
    );
    return stop;
  },
});
