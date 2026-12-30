// Decides whether a connection got slower.

/** Half an hour. Every value in the data is the middle one of a half hour. */
export const STEP_MS = 30 * 60_000;
export const HOURS_BEFORE = 24;
export const HOURS_AFTER = 24;
export const STEPS = ((HOURS_BEFORE + HOURS_AFTER) * 3_600_000) / STEP_MS;

/** A connection counts as slower from this many ms. Anything less could be an ordinary day. */
export const SLOWER_MS = 15;

const PER_HOUR = 3_600_000 / STEP_MS;
const CUT = HOURS_BEFORE * PER_HOUR;

export type Series = (number | null)[];

export function middleOf(values: Series): number | undefined {
  const known = values.filter((value) => value !== null).sort((a, b) => a - b);
  return known[Math.floor(known.length / 2)];
}

export interface Change {
  before: number;
  after: number;
}

/** Compares the day before the cut with the half day that starts two hours after it. */
export function changeIn(series: Series): Change | undefined {
  const before = middleOf(series.slice(0, CUT));
  const after = middleOf(series.slice(CUT + 2 * PER_HOUR, CUT + 14 * PER_HOUR));
  return before === undefined || after === undefined ? undefined : { before, after };
}

export const isSlower = ({ before, after }: Change): boolean => after - before >= SLOWER_MS;
