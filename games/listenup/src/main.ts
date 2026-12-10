import {
  button,
  confettiAt,
  element,
  fitText,
  funStyles,
  registerGame,
  shuffle,
  voices,
} from "@klallam/game-kit";
import { pickDistractors, type LexiconEntry } from "@klallam/lexicon";
import styles from "./style.css?inline";

// Listen Up! (Dec 2026), a review for older students: a Klallam word is played, never
// shown, and the player picks it from four written Klallam words that sound alike.
// Only recorded words are asked; the wrong choices may be any word in the chapter.

const CHOICES = 4;
const ROUND_LENGTH = 10;
/** Fewer recorded words than this and the chapter waits for more recordings. */
const MIN_RECORDED = 3;
const POINTS_PER_WORD = 10;
const PAUSE_BEFORE_NEXT = 1600;
/** How often a wrong choice is a sound-alike, and from how many of the nearest. */
const LOOKALIKE_CHANCE = 0.85;
const LOOKALIKE_POOL = 6;

/** One entry per written form, so the same spelling never appears twice. */
function oneEntryPerSpelling(words: readonly LexiconEntry[]): LexiconEntry[] {
  const seen = new Set<string>();
  return words.filter((entry) => {
    if (seen.has(entry.klallam)) return false;
    seen.add(entry.klallam);
    return true;
  });
}

registerGame({
  id: "listenup",
  name: "Listen Up!",
  icon: "\u{1F442}",
  layout: "panel",
  start(context) {
    const sheet = document.createElement("style");
    sheet.textContent = styles;
    const body = element("div", "listenup");
    context.root.append(sheet, funStyles(), body);

    const pool = oneEntryPerSpelling(context.words());
    const recorded = pool.filter((entry) => context.canPlay(entry));
    if (recorded.length < MIN_RECORDED || pool.length < CHOICES) {
      body.append(
        element("p", "empty", "Listen Up! is coming soon here: it needs more recorded words first.")
      );
      return;
    }

    const voice = voices(context);
    const timers = new Set<number>();
    const wait = (run: () => void, ms: number): void => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        run();
      }, ms);
      timers.add(id);
    };

    /** Always plays, even with game sounds switched off: hearing the word is the game. */
    const play = (entry: LexiconEntry): void => context.playRecording(entry);

    function showStart(): void {
      const go = button("go", "Start listening");
      go.addEventListener("click", playRound);
      body.replaceChildren(
        element("div", "big-ear", "\u{1F442}"),
        element("h2", "title", "Listen Up!"),
        element(
          "p",
          "lead",
          "You will hear a Klallam word. Tap the word you heard \u2014 the choices sound alike, so listen closely! Tap the speaker to hear it again."
        ),
        go,
        voice.soundButton()
      );
    }

    function playRound(): void {
      const round = shuffle(recorded).slice(0, ROUND_LENGTH);
      let index = 0;
      let firstTries = 0;
      const next = (): void => {
        const word = round[index];
        if (word === undefined) {
          finished(firstTries, round.length);
          return;
        }
        ask(word, index, round.length, (firstTry) => {
          if (firstTry) {
            firstTries += 1;
            context.awardPoints(POINTS_PER_WORD);
          }
          index += 1;
          wait(next, PAUSE_BEFORE_NEXT);
        });
      };
      next();
    }

    function ask(word: LexiconEntry, index: number, total: number, done: (firstTry: boolean) => void): void {
      const top = element("div", "top");
      top.append(element("span", "count", `Word ${index + 1} of ${total}`), voice.soundButton());

      const speaker = button("speaker", "\u{1F50A}");
      speaker.setAttribute("aria-label", "Play the word again");
      speaker.addEventListener("click", () => {
        play(word);
        speaker.classList.remove("pop");
        void speaker.offsetWidth;
        speaker.classList.add("pop");
      });

      const wrongOnes = pickDistractors({
        target: word,
        pool,
        count: CHOICES - 1,
        chance: LOOKALIKE_CHANCE,
        poolSize: LOOKALIKE_POOL,
        random: Math.random,
      });
      const choices = element("div", "choices");
      const meaning = element("div", "meaning");
      let wrong = 0;
      let over = false;
      const buttons = shuffle([word, ...wrongOnes]).map((entry) => {
        // Built as text, never markup, so no Klallam mark can be lost to HTML parsing.
        const choice = button("choice", entry.klallam);
        choice.addEventListener("click", () => {
          if (over || choice.disabled) return;
          if (entry === word) {
            over = true;
            choice.classList.add("right", "pop");
            for (const other of buttons) other.disabled = true;
            meaning.className = "meaning good";
            meaning.textContent = `\u2713 ${wrong === 0 ? `Yes! +${POINTS_PER_WORD} \u00B7 ` : ""}It means \u201C${word.english}\u201D`;
            voice.praise();
            confettiAt(body, choice);
            done(wrong === 0);
            return;
          }
          wrong += 1;
          choice.disabled = true;
          choice.classList.add("wrong", "shake");
          meaning.className = "meaning bad";
          meaning.textContent = "Not that one \u2014 listen again and try another!";
          voice.darn();
        });
        return choice;
      });
      choices.append(...buttons);
      body.replaceChildren(
        top,
        speaker,
        element("p", "ask", "Which word did you hear?"),
        choices,
        meaning
      );
      for (const choice of buttons) fitText(choice);
      play(word);
    }

    function finished(firstTries: number, total: number): void {
      context.finish({ score: firstTries, outOf: total });
      const great = firstTries >= Math.ceil(total * 0.8);
      const again = button("go", "Listen again");
      again.addEventListener("click", playRound);
      const done = element("div", "done");
      done.append(
        element("div", "emoji", great ? "\u{1F3A7}" : "\u{1F44F}"),
        element("h2", "", great ? "Sharp ears!" : "Nice listening!"),
        element("p", "", `${firstTries} of ${total} right on the first try \u2014 +${firstTries * POINTS_PER_WORD} points`),
        again
      );
      body.replaceChildren(done);
      if (great) {
        for (let i = 0; i < 3; i += 1) wait(() => confettiAt(body, done, 30, 140), i * 250);
      }
    }

    showStart();
    return () => {
      for (const id of timers) window.clearTimeout(id);
    };
  },
});
