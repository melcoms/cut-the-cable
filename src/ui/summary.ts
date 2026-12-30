import type { Guesses } from "../game/progress.ts";
import { BEST, scoreRound, totalOf } from "../game/score.ts";
import { ROUNDS } from "../rounds/rounds.ts";
import { button, el } from "./dom.ts";
import { shareText } from "./share.ts";

const LINK = "https://cables.melcom.dev/";

export function showSummary(panel: HTMLElement, guesses: Guesses, onRestart: () => void): void {
  const total = totalOf(guesses);
  const text = `I guessed who'd feel seven real undersea cable cuts. ${total} / ${BEST}\n${LINK}`;
  const share = button("quiet", "Share", () => void shareText(share, text));
  const rows = ROUNDS.map((round, i) =>
    el(
      "li.connection",
      el("span", round.title),
      el("b", `${scoreRound(round, guesses[i]!)} / ${round.connections.length}`),
    ),
  );
  panel.replaceChildren(
    el("p.kicker", "All seven cuts"),
    el("h2", `${total} of ${BEST}`),
    el(
      "p",
      "Somewhere, a ship is out repairing a cable right now. If your internet feels fine, that's because yours had another way to go.",
    ),
    el("ul.connections", ...rows),
    el("div.actions", share, button("quiet", "Play again", onRestart)),
  );
}
