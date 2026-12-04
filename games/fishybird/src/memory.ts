import { storageFor } from "@klallam/game-kit";
import { TUNING } from "./config";
import { currentPlayer, inheritEarlierMemory, listPlayers, SHARED_WORDS_KEY, wordsKeyFor } from "./players";

// Each player's word memory is saved under their own name. "fishybird.words.v1", the
// name this game stored under before players existed, is left in place untouched; the
// first player added received a copy of it, and it is used only if nobody is picked.
const progress = storageFor("fishybird");
const SCHEMA = 1;

function key(): string {
  const player = currentPlayer();
  if (player === null) return SHARED_WORDS_KEY;
  if (listPlayers()[0]?.id === player.id) inheritEarlierMemory(player.id);
  return wordsKeyFor(player.id);
}

export interface WordRecord {
  box: number;
  lastRound: number;
  seen: number;
  correct: number;
}

interface Store {
  version: number;
  round: number;
  words: Record<string, WordRecord>;
}

// What is in storage may have been written by an older version, so every path here has
// a working fallback. The kit handles storage being missing or throwing outright.

function emptyStore(): Store {
  return { version: SCHEMA, round: 0, words: {} };
}

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function readRecord(value: unknown): WordRecord | null {
  if (typeof value !== "object" || value === null) return null;
  const record = value as Partial<WordRecord>;
  if (!isCount(record.box) || !isCount(record.lastRound)) return null;
  if (!isCount(record.seen) || !isCount(record.correct)) return null;
  return {
    box: Math.min(Math.max(Math.trunc(record.box), 1), TUNING.boxCount),
    lastRound: Math.trunc(record.lastRound),
    seen: Math.trunc(record.seen),
    correct: Math.trunc(record.correct),
  };
}

function read(): Store {
  const parsed = progress.read(key());
  if (typeof parsed !== "object" || parsed === null) return emptyStore();
  const stored = parsed as Partial<Store>;
  if (stored.version !== SCHEMA) return emptyStore();
  if (!isCount(stored.round)) return emptyStore();
  if (typeof stored.words !== "object" || stored.words === null) return emptyStore();

  const words: Record<string, WordRecord> = {};
  for (const [id, value] of Object.entries(stored.words)) {
    const record = readRecord(value);
    if (record !== null) words[id] = record;
  }
  return { version: SCHEMA, round: Math.trunc(stored.round), words };
}

function write(store: Store): void {
  progress.write(key(), store);
}

export function startRound(): number {
  const store = read();
  store.round += 1;
  write(store);
  return store.round;
}

export function recordAnswer(id: string, correct: boolean): void {
  const store = read();
  const existing = store.words[id] ?? { box: 1, lastRound: store.round, seen: 0, correct: 0 };
  const box = correct
    ? Math.min(existing.box + 1, TUNING.boxCount)
    : TUNING.missDropsToFirstBox
      ? 1
      : Math.max(1, existing.box - 1);

  store.words[id] = {
    box,
    lastRound: store.round,
    seen: existing.seen + 1,
    correct: existing.correct + (correct ? 1 : 0),
  };
  write(store);
}

export function getMemory(): { round: number; words: Record<string, WordRecord> } {
  const store = read();
  return { round: store.round, words: store.words };
}
