import { registerGame } from "@klallam/game-kit";
import type { LexiconEntry } from "@klallam/lexicon";
import styles from "./style.css?inline";

function element(tag: string, className: string, text?: string): HTMLElement {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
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
    } else {
      body.append(
        element("h2", "title", "Phrase Rain"),
        element("p", "lead", `${phrases.length} phrases are ready to fall.`)
      );
    }
    context.root.append(sheet, body);
  },
});
