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

    function showPhrase(entry: LexiconEntry): void {
      const answer = tilesOf(entry);
      const tiles: Tile[] = answer.map((text, key) => ({ key, text }));
      // Shuffle until the bank is not already in the right order.
      let bank = shuffle(tiles);
      for (let tries = 0; tries < 10 && bank.every((tile, i) => tile.text === answer[i]); tries += 1) {
        bank = shuffle(tiles);
      }
      const placed: Tile[] = [];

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

      function draw(): void {
        answerRow.replaceChildren(
          ...(placed.length === 0
            ? [element("span", "hint", "Tap the words below in order")]
            : placed.map((tile) => tileButton(tile, "answer")))
        );
        bankRow.replaceChildren(...bank.map((tile) => tileButton(tile, "bank")));
      }

      draw();
      body.replaceChildren(element("h2", "title", "Build the Phrase"), prompt, answerRow, bankRow);
    }

    showPhrase(shuffle(phrases)[0] as LexiconEntry);
    context.root.append(sheet, body);
  },
});
