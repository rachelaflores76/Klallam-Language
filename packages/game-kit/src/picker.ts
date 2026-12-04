import { addPlayer, choosePlayer, currentPlayer, listPlayers, MAX_NAME_LENGTH, type Player } from "./players";

// The "Who's playing?" screen for games that track rounds (Build the Phrase, Phrase Rain).
// FishyBird has its own, drawn inside its scene, but reads and writes the same names.

const STYLES = `
.kp { text-align: center; padding: 10px 4px 16px; }
.kp-title { margin: 0 0 12px; font-size: 1.5rem; color: #12406a; }
.kp-names { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-bottom: 14px; }
.kp-name { font: inherit; font-weight: 800; font-size: 1.05rem; padding: 10px 18px; border: 0;
  border-radius: 12px; color: #fff; background: #2f9bff; cursor: pointer; box-shadow: 0 4px 0 rgba(0,0,0,.15); }
.kp-name:nth-child(4n+2) { background: #ff5c8a; }
.kp-name:nth-child(4n+3) { background: #18c29c; }
.kp-name:nth-child(4n+4) { background: #7b5cff; }
.kp-form { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }
.kp-input { font: inherit; font-size: 1.05rem; padding: 9px 12px; border: 2px solid #b9d6ee;
  border-radius: 10px; min-width: 12rem; }
.kp-add { font: inherit; font-weight: 800; padding: 9px 16px; border: 0; border-radius: 10px;
  background: #12406a; color: #fff; cursor: pointer; }
.kp-error { min-height: 1.2em; margin: 8px 0 0; color: #d23a67; font-weight: 700; }
.kp-badge { display: inline-flex; align-items: center; gap: 8px; font-weight: 800; color: #12406a; }
.kp-switch { font: inherit; font-weight: 700; padding: 4px 10px; border-radius: 8px;
  border: 2px solid #cfe3f3; background: #fff; color: #12406a; cursor: pointer; }
`;

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/** A style element for the picker and badge; add it once to the game's root. */
export function pickerStyles(): HTMLStyleElement {
  const sheet = document.createElement("style");
  sheet.textContent = STYLES;
  return sheet;
}

/** The "Who's playing?" screen. Calls back with the chosen or newly added player. */
export function playerPicker(onChosen: (player: Player) => void): HTMLElement {
  const box = el("div", "kp");
  const names = el("div", "kp-names");
  for (const player of listPlayers()) {
    // A name is shown as text, never markup.
    const pick = el("button", "kp-name", player.name);
    pick.type = "button";
    pick.addEventListener("click", () => {
      choosePlayer(player.id);
      onChosen(player);
    });
    names.append(pick);
  }
  const form = el("form", "kp-form");
  const input = el("input", "kp-input");
  input.type = "text";
  input.maxLength = MAX_NAME_LENGTH;
  input.placeholder = "Type your name";
  input.autocomplete = "off";
  input.setAttribute("aria-label", "Your name");
  const add = el("button", "kp-add", "Add my name");
  add.type = "submit";
  const error = el("p", "kp-error");
  error.setAttribute("aria-live", "polite");
  form.append(input, add);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const added = addPlayer(input.value);
    if (!added.ok) {
      error.textContent = added.reason;
      return;
    }
    onChosen(added.player);
  });
  box.append(el("h2", "kp-title", "Who's playing?"), names, form, error);
  return box;
}

/** "Playing as Ava" with a Switch player button. */
export function playerBadge(player: Player, onSwitch: () => void): HTMLElement {
  const badge = el("span", "kp-badge", `Playing as ${player.name}`);
  const change = el("button", "kp-switch", "Switch player");
  change.type = "button";
  change.addEventListener("click", onSwitch);
  badge.append(change);
  return badge;
}

/** Shows the picker unless someone is already chosen on this device. */
export function whenPlayerChosen(show: (node: HTMLElement) => void, then: (player: Player) => void): void {
  const player = currentPlayer();
  if (player !== null) {
    then(player);
    return;
  }
  show(playerPicker(then));
}
