// @vitest-environment jsdom
// Plays all seven cuts through the page, with a globe that draws nothing.
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { beforeEach, expect, test, vi } from "vitest";
import { type Stage, startGame } from "../src/game.ts";
import { BEST, answersOf } from "../src/game/score.ts";
import type { View } from "../src/map/view.ts";
import { ROUNDS } from "../src/rounds/rounds.ts";

/** Accepts every instruction to draw, and remembers the names that were written. */
function createPen(names: Set<string>): CanvasRenderingContext2D {
  return new Proxy({} as CanvasRenderingContext2D, {
    get: (_, key) => {
      if (key === "measureText") return (text: string) => ({ width: text.length * 8 });
      if (key === "fillText") return (text: string) => names.add(text);
      return () => {};
    },
    set: () => true,
  });
}

class QuietGlobe implements Stage {
  scene: Stage["scene"] = () => {};
  view: View = { center: [0, 0], zoom: 1 };
  names = new Set<string>();

  turnTo(view: View): void {
    this.view = view;
  }
  spin(): void {}

  run(frames: number, passed = 100): void {
    const pen = createPen(this.names);
    for (let i = 0; i < frames; i++) {
      this.scene({ pen, view: this.view, size: { width: 900, height: 700 }, passed });
    }
  }
}

let globe: QuietGlobe;
const panel = () => document.querySelector("#panel")!;

function press(label: string): void {
  const found = [...document.querySelectorAll("button")].find((b) => b.textContent === label);
  expect(found, `a button called ${label}`).toBeDefined();
  found!.click();
}

const pick = (numbers: number[]) => {
  const choices = panel().querySelectorAll<HTMLButtonElement>("button.connection");
  for (const number of numbers) choices[number]!.click();
};

const cut = () => panel().querySelector<HTMLButtonElement>("button.cut")!.click();

beforeEach(() => {
  localStorage.clear();
  const page = new JSDOM(readFileSync("index.html", "utf8")).window.document;
  document.body.innerHTML = page.body.innerHTML;
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  Element.prototype.scrollIntoView = () => {};
  globe = new QuietGlobe();
  startGame(globe);
});

test("a perfect game", () => {
  press("Start");
  ROUNDS.forEach((round, i) => {
    globe.names.clear();
    pick(answersOf(round));
    cut();
    globe.run(30);
    expect(panel().textContent).toContain("All quiet.");
    globe.run(10);
    expect(panel().textContent).toContain("The cable is broken.");
    globe.run(170);
    expect(panel().textContent).toContain("6 of 6");
    const cities = new Set(round.connections.flatMap(({ from, to }) => [from, to]));
    expect(globe.names).toEqual(cities);
    press(i === ROUNDS.length - 1 ? "See how you did" : "Next cut");
  });
  expect(panel().textContent).toContain(`${BEST} of ${BEST}`);
});

test("a pick can be taken back, and the replay skipped", () => {
  press("Start");
  const answers = answersOf(ROUNDS[0]!);
  pick([...answers, 1, 1]);
  cut();
  press("Skip to the end");
  expect(panel().textContent).toContain("6 of 6");
  globe.run(300);
  expect(panel().textContent).toContain("6 of 6");
});

test("cables that broke earlier aren't offered for cutting", () => {
  press("Start");
  const cables = panel().querySelector(".cables")!.textContent;
  expect(cables).toBe("Australia-Singapore Cable");
});

test("a reload goes on where it stopped", () => {
  press("Start");
  cut();
  press("Skip to the end");
  startGame(globe);
  press("Carry on with cut 2");
  expect(panel().textContent).toContain(ROUNDS[1]!.title);
});
