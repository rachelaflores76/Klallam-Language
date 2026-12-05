import { storageFor } from "./storage";

// Finished rounds of the games that report to the maintainer's sheet (CLAUDE.md, the one
// exception): Build the Phrase and Phrase Rain. FishyBird keeps its own list, which its My
// Progress page reads. Each round is saved here first and marked sent once the sheet has it.

const KEY = "results.v1";
const SCHEMA = 1;
/** Plenty for years of classroom play, far inside browser storage limits. */
const MAX_RESULTS = 2000;

/** The details a round reports. Only what CLAUDE.md lists for that game. */
export type ResultDetails = Record<string, string | number | string[]>;

export interface RoundRecord {
  /** Unique, so the sheet ignores a round sent twice. */
  id: string;
  /** ISO date and time the round ended. */
  at: string;
  playerName: string;
  details: ResultDetails;
  sent: boolean;
}

function isDetails(value: unknown): value is ResultDetails {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  return Object.values(value).every(
    (item) =>
      typeof item === "string" ||
      (typeof item === "number" && Number.isFinite(item)) ||
      (Array.isArray(item) && item.every((part) => typeof part === "string"))
  );
}

function read(gameId: string): RoundRecord[] {
  const parsed = storageFor(gameId).read(KEY);
  if (typeof parsed !== "object" || parsed === null) return [];
  const stored = parsed as { version?: unknown; rounds?: unknown };
  if (stored.version !== SCHEMA || !Array.isArray(stored.rounds)) return [];
  const out: RoundRecord[] = [];
  for (const value of stored.rounds as unknown[]) {
    if (typeof value !== "object" || value === null) continue;
    const r = value as Partial<RoundRecord>;
    if (typeof r.id !== "string" || typeof r.at !== "string" || typeof r.playerName !== "string") continue;
    if (!isDetails(r.details)) continue;
    out.push({ id: r.id, at: r.at, playerName: r.playerName, details: r.details, sent: r.sent === true });
  }
  return out;
}

function write(gameId: string, rounds: RoundRecord[]): void {
  storageFor(gameId).write(KEY, { version: SCHEMA, rounds: rounds.slice(-MAX_RESULTS) });
}

export function saveResult(gameId: string, playerName: string, details: ResultDetails): RoundRecord {
  const round: RoundRecord = {
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    at: new Date().toISOString(),
    playerName,
    details,
    sent: false,
  };
  const rounds = read(gameId);
  rounds.push(round);
  write(gameId, rounds);
  return round;
}

export function unsentResults(gameId: string): RoundRecord[] {
  return read(gameId).filter((round) => !round.sent);
}

export function markResultsSent(gameId: string, ids: readonly string[]): void {
  if (ids.length === 0) return;
  const done = new Set(ids);
  const rounds = read(gameId);
  for (const round of rounds) if (done.has(round.id)) round.sent = true;
  write(gameId, rounds);
}
