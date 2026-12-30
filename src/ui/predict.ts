// Before the cut: which connections will get slower?
import { SLOWER_MS } from "../data/change.ts";
import type { Round } from "../rounds/round.ts";
import { formatDate } from "./clock.ts";
import { button, el } from "./dom.ts";

export interface Prediction {
  round: Round;
  number: number;
  of: number;
  /** What each connection usually takes, in ms. */
  usual: number[];
  onChange(guess: number[]): void;
  onCut(guess: number[]): void;
}

export function showPrediction(panel: HTMLElement, prediction: Prediction): void {
  const { round, number, of, usual, onChange, onCut } = prediction;
  const picked = new Set<number>();
  const [{ at: cutAt }] = round.breaks;
  const cables = round.breaks.flatMap(({ cables, at }) => (at >= cutAt ? cables : []));

  const choices = round.connections.map(({ from, to }, i) => {
    const choice = button("connection", "", () => {
      if (!picked.delete(i)) picked.add(i);
      choice.setAttribute("aria-pressed", String(picked.has(i)));
      onChange([...picked]);
    });
    choice.append(el("span", `${from} to ${to}`), el("b", `${usual[i]} ms`));
    choice.setAttribute("aria-pressed", "false");
    return el("li", choice);
  });

  panel.replaceChildren(
    el("p.kicker", `Cut ${number} of ${of} · ${formatDate(cutAt)}`),
    el("h2", round.title),
    el("p", round.before),
    el("p.cables", ...cables.map((cable) => el("span", cable))),
    el("p.question", `Which of these will take at least ${SLOWER_MS} ms longer?`),
    el("ul.connections", ...choices),
    el("p.note", "The times are for there and back. Pick as many as you like, or none."),
    button("cut", cables.length > 1 ? "Cut the cables" : "Cut the cable", () => onCut([...picked])),
  );
}
