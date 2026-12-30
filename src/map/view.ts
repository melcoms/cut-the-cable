// Which side of the globe to look at, and from how close.
import { geoCircle, geoDistance, geoOrthographic, type GeoProjection } from "d3-geo";
import { CITIES, type Point } from "./places.ts";
import type { Round } from "../rounds/round.ts";

export interface View {
  center: Point;
  /** At 1, the whole globe just fits. */
  zoom: number;
}

export interface Size {
  width: number;
  height: number;
}

/** How much of the screen a round may fill. The rest is for the names. */
const FILL = 0.8;
const CLOSEST = 9;

export const pointsOf = ({ connections, breaks }: Round): Point[] => [
  ...connections.flatMap(({ from, to }) => [CITIES[from], CITIES[to]] as Point[]),
  ...breaks.map(({ place }) => place),
];

/** Gets as close as possible with everything in the round still in sight. */
export function viewOf(round: Round): View {
  const farthest = Math.max(...pointsOf(round).map((point) => geoDistance(round.center, point)));
  const reach = farthest < Math.PI / 2 ? Math.sin(farthest) : 1;
  return { center: round.center, zoom: Math.min(CLOSEST, FILL / reach) };
}

const RIM = 0.46;

export function project({ center: [longitude, latitude], zoom }: View, size: Size): GeoProjection {
  return geoOrthographic()
    .rotate([-longitude, -latitude])
    .scale(Math.min(size.width, size.height) * RIM * zoom)
    .translate([size.width / 2, size.height / 2])
    .clipAngle(90)
    .precision(0.4);
}

export const isInSight = ({ center }: View, point: Point): boolean =>
  geoDistance(center, point) < Math.PI / 2 - 0.03;

/** The edge of the half of the globe that's in sight. */
export const horizonOf = ({ center }: View) => geoCircle().center(center).radius(89.9)();

/** Somewhere between two views. `part` runs from 0 to 1. */
export function between(from: View, to: View, part: number): View {
  const turn = ((to.center[0] - from.center[0] + 540) % 360) - 180;
  return {
    center: [from.center[0] + turn * part, from.center[1] + (to.center[1] - from.center[1]) * part],
    zoom: from.zoom * (to.zoom / from.zoom) ** part,
  };
}
