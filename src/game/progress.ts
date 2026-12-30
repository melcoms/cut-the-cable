// Remembers what the player guessed. Kept in this browser only.
const KEY = "cut-the-cable";

/** For each round that was played, the numbers of the connections that would get slower. */
export type Guesses = number[][];

export function loadGuesses(): Guesses {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(saved) && saved.every(Array.isArray) ? saved : [];
  } catch {
    return [];
  }
}

export function saveGuesses(guesses: Guesses): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(guesses));
  } catch {
    // It just won't be there after a reload.
  }
}
