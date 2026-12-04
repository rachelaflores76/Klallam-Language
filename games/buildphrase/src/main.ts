import { registerGame } from "@klallam/game-kit";
import type { LexiconEntry } from "@klallam/lexicon";
import styles from "./style.css?inline";

function element(tag: string, className: string, text?: string): HTMLElement {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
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
    } else {
      body.append(
        element("h2", "title", "Build the Phrase"),
        element("p", "lead", `${phrases.length} phrases to build in this chapter.`)
      );
    }
    context.root.append(sheet, body);
  },
});
