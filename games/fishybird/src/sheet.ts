import { postRounds, SHEET_URL } from "@klallam/game-kit";
import { markSent, unsentRounds } from "./rounds";

export { SHEET_URL };

let sending = false;
let listening = false;

/**
 * Sends every round not yet sent. Best effort: any failure leaves the rounds unsent, to
 * be tried again next time. It never throws and never holds up the game.
 */
export async function sendUnsentRounds(): Promise<void> {
  if (SHEET_URL === "" || sending) return;
  const rounds = unsentRounds();
  if (rounds.length === 0) return;
  sending = true;
  try {
    // Only what CLAUDE.md allows to leave the device.
    const payload = rounds.map((round) => ({
      id: round.id,
      at: round.at,
      playerName: round.playerName,
      level: round.level,
      caught: round.caught,
      outOf: round.outOf,
      missed: round.missed,
    }));
    if (await postRounds("fishybird", payload)) markSent(rounds.map((round) => round.id));
  } finally {
    sending = false;
  }
}

/** Tries now, and again whenever the device comes back online. */
export function startSending(): void {
  void sendUnsentRounds();
  if (listening) return;
  listening = true;
  window.addEventListener("online", () => void sendUnsentRounds());
}
