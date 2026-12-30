// Plays back the measurements of a round, from a few hours before the cut to a day after it.
import { changeIn, HOURS_AFTER, HOURS_BEFORE, type Series, STEP_MS } from "../data/change.ts";
import { MEASUREMENTS } from "../data/measurements.ts";
import type { Round } from "../rounds/round.ts";

const LEAD_HOURS = 5;
const HOUR_MS = 3_600_000;
export const REPLAY_MS = 20_000;

export class Replay {
  readonly #round: Round;
  readonly #series: Series[];
  readonly #cut: number;
  /** The usual time of each connection, in ms. */
  readonly usual: number[];
  /** The moment that's shown, in ms since 1970. */
  now: number;

  constructor(round: Round) {
    this.#round = round;
    this.#series = MEASUREMENTS[round.id]!.connections;
    this.#cut = Date.parse(round.breaks[0].at);
    this.usual = this.#series.map((series) => changeIn(series)!.before);
    this.now = this.#cut - LEAD_HOURS * HOUR_MS;
  }

  get end(): number {
    return this.#cut + HOURS_AFTER * HOUR_MS;
  }

  get isOver(): boolean {
    return this.now >= this.end;
  }

  /** Moves on by some ms of real time. */
  advance(passed: number): void {
    const whole = (LEAD_HOURS + HOURS_AFTER) * HOUR_MS;
    this.now = Math.min(this.end, this.now + (passed / REPLAY_MS) * whole);
  }

  isBroken(number: number): boolean {
    return this.now >= Date.parse(this.#round.breaks[number]!.at);
  }

  /** What each connection takes at this moment. Without an answer, what it took last. */
  get times(): number[] {
    const start = this.#cut - HOURS_BEFORE * HOUR_MS;
    const step = Math.floor((this.now - start) / STEP_MS);
    return this.#series.map(
      (series, i) => series.slice(0, step + 1).findLast((time) => time !== null) ?? this.usual[i]!,
    );
  }
}
