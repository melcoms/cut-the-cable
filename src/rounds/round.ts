// What a round is made of.
import type { Cable } from "../cables/cables.ts";
import type { City, Point } from "../map/places.ts";

/** Two cities whose machines time each other every four minutes. */
export interface Connection {
  from: City;
  to: City;
  /** The machine that asks: a RIPE Atlas probe. */
  probe: number;
  /** The RIPE Atlas measurement in which it asks the other one. */
  measurement: number;
}

export interface Break {
  cables: Cable[];
  /** When it broke, as far as anyone could tell. In UTC. */
  at: string;
  place: Point;
}

export interface Source {
  title: string;
  url: string;
}

export interface Round {
  id: string;
  title: string;
  /** What's known before the cable breaks. */
  before: string;
  /** The first one is the cut to watch. The others may be later, or old damage from before. */
  breaks: [Break, ...Break[]];
  /** What the globe turns toward. */
  center: Point;
  connections: Connection[];
  /** What happened, and what to make of it. */
  after: string[];
  sources: Source[];
  /** Which other connections to count: from these countries, to these measurements. */
  watch: { countries: string[]; measurements: number[] };
}
