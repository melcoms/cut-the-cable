// During the cut: the clock, and what each connection takes right now.
import type { Round } from "../rounds/round.ts";
import { colorOfDelay } from "../map/colors.ts";
import { formatMoment } from "./clock.ts";
import { button, el } from "./dom.ts";

export interface Watch {
  /** Shows another moment. */
  update(now: number, times: number[], isBroken: boolean): void;
}

export function showWatch(
  panel: HTMLElement,
  round: Round,
  guess: number[],
  usual: number[],
  onSkip: () => void,
): Watch {
  const clock = el("p.clock");
  const news = el("p.news");
  news.setAttribute("aria-live", "polite");
  const longest = Math.max(...usual) * 2;

  const rows = round.connections.map(({ from, to }, i) => {
    const bar = el("i.bar");
    const time = el("b");
    const row = el("li.connection", el("span", `${from} to ${to}`), time, bar);
    row.classList.toggle("picked", guess.includes(i));
    return { row, bar, time };
  });
  panel.replaceChildren(
    el("p.kicker", round.title),
    clock,
    news,
    el("ul.connections", ...rows.map(({ row }) => row)),
    button("quiet", "Skip to the end", onSkip),
  );

  return {
    update(now, times, isBroken) {
      clock.textContent = formatMoment(now);
      const text = isBroken ? "The cable is broken." : "All quiet.";
      if (news.textContent !== text) news.textContent = text;
      rows.forEach(({ bar, time }, i) => {
        const current = times[i]!;
        const color = colorOfDelay(current - usual[i]!);
        time.textContent = `${current} ms`;
        bar.style.width = `${Math.min(100, (current / longest) * 100)}%`;
        bar.style.background = time.style.color = color;
      });
    },
  };
}
