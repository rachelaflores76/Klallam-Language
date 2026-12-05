import {
  pickerStyles,
  playerBadge,
  playerPicker,
  registerGame,
  saveResult,
  sendResultsWhenOnline,
  whenPlayerChosen,
  type Player,
} from "@klallam/game-kit";
import { chapterOf, type LexiconEntry } from "@klallam/lexicon";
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

const ROUND_LENGTH = 8;
const POINTS_PER_PHRASE = 10;
const CONFETTI_COLOURS = ["#7b5cff", "#ff5c8a", "#ffb020", "#18c29c", "#2f9bff", "#ff7a3d"];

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
    piece.style.background = CONFETTI_COLOURS[i % CONFETTI_COLOURS.length] ?? "#7b5cff";
    piece.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--dy", `${Math.sin(angle) * distance - spread * 0.3}px`);
    piece.style.setProperty("--r", `${Math.round(Math.random() * 720 - 360)}deg`);
    piece.addEventListener("animationend", () => piece.remove());
    box.append(piece);
  }
}

interface Tile {
  /** Position in the phrase; only used to tell two identical words apart. */
  key: number;
  text: string;
}

/**
 * The Klallam words of a phrase, split at its spaces. The pieces are slices of the
 * lexicon text itself, so every tile is exactly what was entered in lexicon.xlsx.
 */
export function tilesOf(entry: LexiconEntry): string[] {
  return entry.klallam.split(" ").filter((piece) => piece !== "");
}

registerGame({
  id: "buildphrase",
  name: "Build the Phrase",
  icon: "\u{1F9E9}",
  layout: "panel",
  start(context) {
    const sheet = document.createElement("style");
    sheet.textContent = styles;

    // A one-word phrase has nothing to put in order, so it is left to the other games.
    const phrases = context.words().filter((entry) => tilesOf(entry).length >= 2);
    const body = element("div", "buildphrase");
    if (phrases.length === 0) {
      body.append(
        element("p", "empty", "This chapter's phrases are all one word, so there is nothing to build here.")
      );
      context.root.append(sheet, body);
      return;
    }

    /** How many wrong checks before "Show me" appears. */
    const TRIES_BEFORE_SHOW = 2;

    function showPhrase(
      entry: LexiconEntry,
      progress: string,
      onDone: (firstTry: boolean) => void
    ): void {
      const answer = tilesOf(entry);
      const tiles: Tile[] = answer.map((text, key) => ({ key, text }));
      // Shuffle until the bank is not already in the right order.
      let bank = shuffle(tiles);
      for (let tries = 0; tries < 10 && bank.every((tile, i) => tile.text === answer[i]); tries += 1) {
        bank = shuffle(tiles);
      }
      const placed: Tile[] = [];
      let wrongTries = 0;
      let locked = false;

      const prompt = element("div", "prompt");
      prompt.append(element("span", "prompt-label", "Build this phrase in Klallam:"));
      // The English is shown as text, never markup.
      prompt.append(element("div", "english", entry.english));

      const answerRow = element("div", "answer-row");
      const bankRow = element("div", "bank-row");

      function tileButton(tile: Tile, where: "bank" | "answer"): HTMLButtonElement {
        // Built as text, never markup, so no Klallam mark can be lost to HTML parsing.
        const node = button(`tile ${where}`, tile.text);
        node.dataset["key"] = String(tile.key);
        node.addEventListener("click", () => {
          if (locked) return;
          if (where === "bank") {
            bank = bank.filter((item) => item !== tile);
            placed.push(tile);
          } else {
            placed.splice(placed.indexOf(tile), 1);
            bank.push(tile);
          }
          draw();
        });
        return node;
      }

      const feedback = element("p", "feedback");
      feedback.setAttribute("aria-live", "polite");
      const checkButton = button("action check", "Check");
      const showButton = button("action show", "Show me");
      const nextButton = button("action next", "Next");
      const actions = element("div", "actions");
      actions.append(checkButton, showButton, nextButton);

      function draw(): void {
        answerRow.replaceChildren(
          ...(placed.length === 0
            ? [element("span", "hint", "Tap the words below in order")]
            : placed.map((tile) => tileButton(tile, "answer")))
        );
        bankRow.replaceChildren(...bank.map((tile) => tileButton(tile, "bank")));
        bankRow.hidden = bank.length === 0;
        checkButton.hidden = locked;
        checkButton.disabled = bank.length > 0;
        showButton.hidden = locked || wrongTries < TRIES_BEFORE_SHOW;
        nextButton.hidden = !locked;
      }

      /** Right when every place holds the right word; identical words count either way. */
      function marks(): boolean[] {
        return placed.map((tile, i) => tile.text === answer[i]);
      }

      function finishPhrase(message: string, className: string): void {
        locked = true;
        feedback.textContent = message;
        feedback.className = `feedback ${className}`;
        draw();
        nextButton.focus();
      }

      checkButton.addEventListener("click", () => {
        const right = marks();
        if (right.every(Boolean)) {
          finishPhrase(wrongTries === 0 ? "Perfect! First try!" : "You got it!", "good");
          answerRow.classList.add("solved");
          const box = body.getBoundingClientRect();
          const row = answerRow.getBoundingClientRect();
          confetti(body, row.left - box.left + row.width / 2, row.top - box.top + row.height / 2, 26, 140);
          return;
        }
        wrongTries += 1;
        draw();
        // Green for words in the right place, red for the rest, until the next move.
        answerRow.querySelectorAll(".tile").forEach((node, i) => {
          node.classList.add(right[i] === true ? "right" : "wrong");
        });
        feedback.textContent =
          wrongTries < TRIES_BEFORE_SHOW
            ? "Not quite. Green words are in the right place. Try again!"
            : "Not quite. Try again, or tap Show me.";
        feedback.className = "feedback try";
      });

      showButton.addEventListener("click", () => {
        // Lay the tiles out in the right order, matching identical words in turn.
        const pool = [...placed, ...bank];
        placed.length = 0;
        for (const word of answer) {
          const at = pool.findIndex((tile) => tile.text === word);
          placed.push(pool.splice(at, 1)[0] as Tile);
        }
        bank = [];
        finishPhrase("Here's how it goes. Read it once, then on to the next!", "shown");
      });

      nextButton.addEventListener("click", () => onDone(wrongTries === 0));

      draw();
      body.replaceChildren(
        badge(),
        element("h2", "title", "Build the Phrase"),
        element("p", "progress", progress),
        prompt,
        answerRow,
        bankRow,
        feedback,
        actions
      );
    }

    let player: Player | null = null;

    /** "Who's playing?" first, unless a name is already chosen on this device. */
    function choosePlayerThen(start: () => void): void {
      whenPlayerChosen(
        (picker) => body.replaceChildren(picker),
        (chosen) => {
          player = chosen;
          start();
        }
      );
    }

    function switchPlayer(): void {
      body.replaceChildren(
        playerPicker((chosen) => {
          player = chosen;
          playRound();
        })
      );
    }

    function badge(): HTMLElement {
      const row = element("div", "who");
      if (player !== null) row.append(playerBadge(player, switchPlayer));
      return row;
    }

    function playRound(): void {
      const round = shuffle(phrases).slice(0, ROUND_LENGTH);
      let at = 0;
      let score = 0;
      const practice: string[] = [];
      const step = (): void => {
        const entry = round[at] as LexiconEntry;
        showPhrase(entry, `Phrase ${at + 1} of ${round.length} \u00B7 Score ${score}`, (firstTry) => {
          if (firstTry) {
            score += 1;
            context.awardPoints(POINTS_PER_PHRASE);
          } else {
            practice.push(entry.english);
          }
          at += 1;
          if (at < round.length) step();
          else {
            // Saved on the device first, then sent to the sheet when it can be.
            if (player !== null) {
              saveResult("buildphrase", player.name, {
                chapter: chapterOf(phrases)?.label ?? "",
                firstTry: score,
                outOf: round.length,
                practice,
              });
              sendResultsWhenOnline("buildphrase");
            }
            finished(score, round.length);
          }
        });
      };
      step();
    }

    function finished(score: number, outOf: number): void {
      context.finish({ score, outOf });
      const again = button("action next", "Play again");
      again.addEventListener("click", playRound);
      const cheer =
        score === outOf
          ? "Every phrase on the first try!"
          : score >= outOf / 2
            ? "Great building!"
            : "Nice practice! Try again to build them faster.";
      const done = element("div", "done");
      done.append(
        element("div", "big", score === outOf ? "\u{1F3C6}" : "\u{1F9E9}"),
        element("h2", "title", "Round complete!"),
        element("p", "result", `${score} of ${outOf} on the first try`),
        element("p", "lead", cheer),
        element("p", "points", `+${score * POINTS_PER_PHRASE} points`),
        again
      );
      body.replaceChildren(badge(), done);
      const box = done.getBoundingClientRect();
      confetti(done, box.width / 2, 40, score === outOf ? 90 : 40, 240);
    }

    choosePlayerThen(playRound);
    context.root.append(sheet, pickerStyles(), body);
  },
});
