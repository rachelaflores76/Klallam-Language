import { storageFor } from "@klallam/game-kit";

// The list of names is shared by every game and lives in the game kit. FishyBird keeps
// only what is its own: where each player's word memory is saved.
export {
  addPlayer,
  choosePlayer,
  cleanName,
  currentPlayer,
  listPlayers,
  MAX_NAME_LENGTH,
  type AddResult,
  type Player,
} from "@klallam/game-kit";

const store = storageFor("fishybird");

/** The name word memory was saved under before players existed. */
export const SHARED_WORDS_KEY = "words.v1";

/** Where one player's word memory is saved. */
export function wordsKeyFor(playerId: string): string {
  return `${SHARED_WORDS_KEY}.player.${playerId}`;
}

/**
 * FishyBird's memory from before players existed goes to the first name on the list, so
 * nobody's progress is lost, whichever game that name was added in. Copied, never moved.
 */
export function inheritEarlierMemory(firstPlayerId: string): void {
  const key = wordsKeyFor(firstPlayerId);
  if (store.read(key) !== null) return;
  const earlier = store.read(SHARED_WORDS_KEY);
  if (earlier !== null) store.write(key, earlier);
}
