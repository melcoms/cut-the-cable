// A point for every connection that was judged right, whether it got slower or not.
import { changeIn, isSlower } from "../data/change.ts";
import { MEASUREMENTS } from "../data/measurements.ts";
import type { Round } from "../rounds/round.ts";
import { ROUNDS } from "../rounds/rounds.ts";
import type { Guesses } from "./progress.ts";

export const BEST = ROUNDS.reduce((sum, { connections }) => sum + connections.length, 0);

/** The numbers of the connections that got slower. */
export const answersOf = ({ id }: Round): number[] =>
  MEASUREMENTS[id]!.connections.flatMap((series, i) => (isSlower(changeIn(series)!) ? [i] : []));

export function scoreRound(round: Round, guess: number[]): number {
  const answers = answersOf(round);
  return round.connections.filter((_, i) => guess.includes(i) === answers.includes(i)).length;
}

export const totalOf = (guesses: Guesses): number =>
  guesses.reduce((sum, guess, i) => sum + scoreRound(ROUNDS[i]!, guess), 0);
