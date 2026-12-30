// What the machines measured around each cut. Written by scripts/collect.ts.
import type { Series } from "./change.ts";
import json from "./measurements.json" with { type: "json" };

export type Measurements = Record<
  string,
  {
    /** The times of the round's six connections, for every half hour. */
    connections: Series[];
    /** How many other connections there was something to say about, and how many got slower. */
    counted: number;
    slower: number;
  }
>;

export const MEASUREMENTS: Measurements = json;
