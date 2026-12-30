import { geoDistance, geoInterpolate } from "d3-geo";
import { describe, expect, test } from "vitest";
import { CABLES } from "../src/cables/cables.ts";
import { changeIn, isSlower, SLOWER_MS, STEPS } from "../src/data/change.ts";
import { MEASUREMENTS } from "../src/data/measurements.ts";
import { answersOf, scoreRound } from "../src/game/score.ts";
import type { Point } from "../src/map/places.ts";
import { isInSight, pointsOf, viewOf } from "../src/map/view.ts";
import { ROUNDS } from "../src/rounds/rounds.ts";
import { isLand } from "./water.ts";

const EARTH_KM = 6371;
const kmBetween = (one: Point, other: Point) => geoDistance(one, other) * EARTH_KM;

/** A point for about every 25 km of a cable. */
const walk = (cable: Point[]): Point[] =>
  cable.slice(1).flatMap((end, i) => {
    const start = cable[i]!;
    const steps = Math.ceil(kmBetween(start, end) / 25);
    return Array.from({ length: steps + 1 }, (_, at) => geoInterpolate(start, end)(at / steps));
  });

describe.each(ROUNDS)("$title", (round) => {
  const { connections, counted, slower } = MEASUREMENTS[round.id]!;

  test("has measurements for every connection", () => {
    expect(connections).toHaveLength(round.connections.length);
    for (const series of connections) {
      expect(series).toHaveLength(STEPS);
      expect(changeIn(series)).toBeDefined();
    }
    expect(slower).toBeLessThan(counted);
  });

  test("has connections that got slower and ones that didn't", () => {
    const answers = answersOf(round);
    expect(answers.length).toBeGreaterThan(0);
    expect(answers.length).toBeLessThan(round.connections.length);
  });

  test("isn't a close call anywhere", () => {
    for (const series of connections) {
      const { before, after } = changeIn(series)!;
      expect(Math.abs(after - before - SLOWER_MS)).toBeGreaterThanOrEqual(4);
    }
  });

  test("starts from connections that were steady for half a day", () => {
    for (const series of connections) {
      const { before } = changeIn(series)!;
      const halfDay = series.slice(STEPS / 4, STEPS / 2);
      const isOff = (time: number | null) => time === null || Math.abs(time - before) > 10;
      expect(halfDay.filter(isOff).length).toBeLessThanOrEqual(2);
    }
  });

  test("shows everything on the globe", () => {
    const view = viewOf(round);
    for (const point of pointsOf(round)) expect(isInSight(view, point)).toBe(true);
  });

  test("breaks its cables where they are", () => {
    for (const { cables, place } of round.breaks) {
      for (const cable of cables) {
        const nearest = Math.min(...walk(CABLES[cable]).map((point) => kmBetween(point, place)));
        expect(nearest, cable).toBeLessThan(200);
      }
    }
  });
});

describe("cables", () => {
  /** Where cables really do cross the land: between the Mediterranean and the Red Sea, and Thailand. */
  const isCrossing = ([longitude, latitude]: Point) =>
    (longitude > 28.5 && longitude < 34 && latitude > 27.5 && latitude < 32) ||
    (longitude > 99 && longitude < 102 && latitude > 6 && latitude < 8);

  test.each(Object.entries(CABLES))("%s stays in the water", (_, cable) => {
    const points = walk(cable);
    const ashore = points.slice(2, -2).filter((point) => isLand(point) && !isCrossing(point));
    expect(ashore.map((point) => point.map((part) => Math.round(part * 10) / 10))).toEqual([]);
  });
});

test("scoring counts what was left alone as well", () => {
  const round = ROUNDS[0]!;
  const answers = answersOf(round);
  expect(scoreRound(round, answers)).toBe(6);
  expect(scoreRound(round, [])).toBe(6 - answers.length);
  expect(scoreRound(round, [0, 1, 2, 3, 4, 5])).toBe(answers.length);
});

test("faster is never slower", () => {
  expect(isSlower({ before: 318, after: 270 })).toBe(false);
  expect(isSlower({ before: 100, after: 100 + SLOWER_MS })).toBe(true);
});
