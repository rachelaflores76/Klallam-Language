import {
  button,
  confettiAt,
  element,
  fitText,
  funStyles,
  oneWordPerMeaning,
  picture,
  pickerStyles,
  pictureUrl,
  playerBadge,
  playerPicker,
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

// Picture Match (Animals, Dec 2026): a picture, four Klallam words, tap the right one.
// Points only for a right answer on the first try; a wrong tap says "Darn" and the
// player tries again.

const CHOICES = 4;
const ROUND_LENGTH = 8;
const POINTS_PER_PICTURE = 10;
const PAUSE_BEFORE_NEXT = 1100;

registerGame({
  id: "picturematch",
  name: "Picture Match",
  icon: "\u{1F5BC}\uFE0F",
  layout: "panel",
  start(context) {
    const sheet = document.createElement("style");
    sheet.textContent = styles;
    const body = element("div", "picturematch");
    context.root.append(sheet, funStyles(), pickerStyles(), body);

    const words = oneWordPerMeaning(context.words().filter((entry) => pictureUrl(entry) !== null));
    if (words.length < CHOICES) {
      body.append(element("p", "empty", "Picture Match needs at least four words with pictures in this chapter."));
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

    let player: Player | null = null;

    function badge(): HTMLElement {
      const row = element("div", "who");
      if (player !== null) {
        row.append(
          playerBadge(player, () => {
            for (const id of timers) window.clearTimeout(id);
            body.replaceChildren(
              playerPicker((chosen) => {
                player = chosen;
                playRound();
              })
            );
          })
        );
      }
      return row;
    }

    function playRound(): void {
      const round = shuffle(words).slice(0, ROUND_LENGTH);
      let index = 0;
      let firstTries = 0;
      // The English of animals that took more than one try, for the sheet.
      const practice: string[] = [];

      function next(): void {
        const word = round[index];
        if (word === undefined) {
          // Saved on the device first, then sent to the sheet when it can be.
          if (player !== null) {
            saveResult("picturematch", player.name, {
              chapter: chapterOf(words)?.label ?? "",
              firstTry: firstTries,
              outOf: round.length,
              practice,
            });
            sendResultsWhenOnline("picturematch");
          }
          finished(firstTries, round.length);
          return;
        }
        showPicture(word, index, round.length, (firstTry) => {
          if (firstTry) {
            firstTries += 1;
            context.awardPoints(POINTS_PER_PICTURE);
          } else {
            practice.push(word.english);
          }
          index += 1;
          wait(next, PAUSE_BEFORE_NEXT);
        });
      }
      next();
    }

    function showPicture(
      word: LexiconEntry,
      index: number,
      total: number,
      done: (firstTry: boolean) => void
    ): void {
      const top = element("div", "top");
      top.append(element("span", "count", `Picture ${index + 1} of ${total}`), voice.soundButton());

      const frame = element("div", "frame");
      frame.append(picture(pictureUrl(word) ?? "", word.english));

      const others = shuffle(words.filter((entry) => entry !== word)).slice(0, CHOICES - 1);
      const choices = element("div", "choices");
      const feedback = element("div", "feedback");
      let wrong = 0;
      let over = false;

      const buttons = shuffle([word, ...others]).map((entry) => {
        // Built as text, never markup, so no Klallam mark can be lost to HTML parsing.
        const choice = button("choice", entry.klallam);
        choice.addEventListener("click", () => {
          if (over || choice.disabled) return;
          if (entry === word) {
            over = true;
            choice.classList.add("right", "pop");
            for (const other of buttons) other.disabled = true;
            feedback.className = "feedback good";
            feedback.textContent = wrong === 0 ? `\u2713 Yes! +${POINTS_PER_PICTURE}` : "\u2713 You got it!";
            if (context.canPlay(word)) voice.say(word);
            else voice.praise();
            confettiAt(body, choice);
            done(wrong === 0);
            return;
          }
          wrong += 1;
          choice.disabled = true;
          choice.classList.add("wrong", "shake");
          feedback.className = "feedback bad";
          feedback.textContent = "Not that one \u2014 try again!";
          voice.darn();
        });
        return choice;
      });
      choices.append(...buttons);
      body.replaceChildren(badge(), top, frame, element("p", "ask", "Which Klallam word is this?"), choices, feedback);
      for (const choice of buttons) fitText(choice);
    }

    function finished(firstTries: number, total: number): void {
      context.finish({ score: firstTries, outOf: total });
      const great = firstTries >= Math.ceil(total * 0.75);
      const again = button("go", "Play again");
      again.addEventListener("click", playRound);
      const done = element("div", "done");
      done.append(
        element("div", "emoji", great ? "\u{1F389}" : "\u{1F44F}"),
        element("h2", "", great ? "Amazing!" : "Nice work!"),
        element("p", "", `${firstTries} of ${total} right on the first try \u2014 +${firstTries * POINTS_PER_PICTURE} points`),
        again
      );
      body.replaceChildren(badge(), done);
      if (great) {
        for (let i = 0; i < 3; i += 1) wait(() => confettiAt(body, done, 30, 140), i * 250);
      }
    }

    whenPlayerChosen(
      (picker) => body.replaceChildren(picker),
      (chosen) => {
        player = chosen;
        playRound();
      }
    );
    return () => {
      for (const id of timers) window.clearTimeout(id);
    };
  },
});
