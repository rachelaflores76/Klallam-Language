import { markResultsSent, unsentResults } from "./results";

/**
 * The Web app URL of the maintainer's Google Apps Script (tools/google-sheet/README.md).
 * Empty means nothing is sent: rounds stay on the device, and the games play as before.
 * These are the only network requests the games make; see the exception in CLAUDE.md.
 */
export const SHEET_URL: string =
  "https://script.google.com/macros/s/AKfycbz4HCoMNrmrEBVk_EVptHzfDBgqjvvdEykzd9RgYB89CA1ihWC-DABIa3eg1DF2dsHZXw/exec";

/**
 * Games whose rounds the sheet's script knows how to file. Build the Phrase and Phrase
 * Rain join this list once the maintainer has deployed version 2 of the script; until then
 * their rounds wait on the device and are sent the first time they are allowed.
 */
const SENDING: ReadonlySet<string> = new Set<string>([]);

/**
 * Posts rounds to the sheet. True only when the sheet confirms it has them. Never throws:
 * offline, blocked or not set up all come back false, and the rounds wait on the device.
 */
export async function postRounds(game: string, rounds: readonly object[]): Promise<boolean> {
  if (SHEET_URL === "" || rounds.length === 0) return false;
  try {
    // Plain text keeps this a simple request, which Apps Script can answer across sites.
    const response = await fetch(SHEET_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ game, rounds }),
    });
    if (!response.ok) return false;
    const reply = (await response.json()) as { ok?: unknown };
    return reply.ok === true;
  } catch {
    return false;
  }
}

const busy = new Set<string>();
const listening = new Set<string>();

async function sendResults(gameId: string): Promise<void> {
  if (!SENDING.has(gameId) || busy.has(gameId)) return;
  const rounds = unsentResults(gameId);
  if (rounds.length === 0) return;
  busy.add(gameId);
  try {
    // Only what CLAUDE.md allows to leave the device.
    const payload = rounds.map((round) => ({
      id: round.id,
      at: round.at,
      playerName: round.playerName,
      ...round.details,
    }));
    if (await postRounds(gameId, payload)) markResultsSent(gameId, rounds.map((round) => round.id));
  } finally {
    busy.delete(gameId);
  }
}

/** Sends this game's waiting rounds now, and again whenever the device comes back online. */
export function sendResultsWhenOnline(gameId: string): void {
  void sendResults(gameId);
  if (listening.has(gameId)) return;
  listening.add(gameId);
  window.addEventListener("online", () => void sendResults(gameId));
}
