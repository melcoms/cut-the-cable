import { type Guesses } from "../game/progress.ts";
import { BEST, totalOf } from "../game/score.ts";
import { ROUNDS } from "../rounds/rounds.ts";
import { button, el } from "./dom.ts";

export function showHome(panel: HTMLElement, guesses: Guesses, start: () => void): void {
  const isStarted = guesses.length > 0;
  panel.replaceChildren(
    el("h1", "Cut the Cable"),
    el(
      "p.lead",
      "Nearly everything that crosses an ocean on the internet goes through a cable on the sea floor. Sometimes one breaks.",
    ),
    el(
      "p",
      `These are ${ROUNDS.length} real cuts. For each one, you decide which connections will suffer. Then you watch what they really did, as measured by machines around the world.`,
    ),
    button("next", isStarted ? `Carry on with cut ${guesses.length + 1}` : "Start", start),
    el(
      "p.note",
      isStarted
        ? `You have ${totalOf(guesses)} points so far.`
        : `There are ${BEST} points to get.`,
    ),
  );
}
