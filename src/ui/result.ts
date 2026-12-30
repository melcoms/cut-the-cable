// After the cut: what happened to each connection, and why.
import { changeIn, isSlower } from "../data/change.ts";
import { MEASUREMENTS } from "../data/measurements.ts";
import { scoreRound } from "../game/score.ts";
import { colorOfDelay } from "../map/colors.ts";
import type { Round, Source } from "../rounds/round.ts";
import { button, el } from "./dom.ts";

function describe({ connections, id }: Round, i: number, isPicked: boolean): HTMLElement {
  const { from, to } = connections[i]!;
  const change = changeIn(MEASUREMENTS[id]!.connections[i]!)!;
  const isRight = isSlower(change) === isPicked;
  const extra = change.after - change.before;
  const difference = extra > 0 ? `+${extra}` : extra < 0 ? `−${-extra}` : "Same";
  const time = el("b", difference);
  time.style.color = colorOfDelay(extra);

  const row = el(
    "li.connection",
    el("span", `${from} to ${to}`),
    time,
    el("small", `${change.before} ms before, ${change.after} ms after. `),
    el(
      "small.call",
      isRight ? "You called it." : isPicked ? "You expected worse." : "You missed it.",
    ),
  );
  row.dataset.state = isRight ? "right" : "wrong";
  return row;
}

function linkTo({ title, url }: Source): HTMLElement {
  const link = el("a", title);
  link.href = url;
  return el("li", link);
}

export function showResult(
  panel: HTMLElement,
  round: Round,
  guess: number[],
  next: { label: string; go(): void },
): void {
  const { slower, counted } = MEASUREMENTS[round.id]!;
  panel.replaceChildren(
    el("p.kicker", round.title),
    el("h2", `${scoreRound(round, guess)} of ${round.connections.length}`),
    el("ul.connections", ...round.connections.map((_, i) => describe(round, i, guess.includes(i)))),
    el(
      "p.wider",
      el("b", `${slower} of ${counted}`),
      " connections that we checked in this part of the world got slower.",
    ),
    ...round.after.map((text) => el("p", text)),
    button("next", next.label, next.go),
    el("ul.sources", ...round.sources.map(linkTo)),
  );
}
