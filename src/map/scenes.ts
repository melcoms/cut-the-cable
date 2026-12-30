// What to draw on top of the map: broken cables, connections and the names of cities.
import { geoInterpolate, geoPath } from "d3-geo";
import { CABLES } from "../cables/cables.ts";
import type { Round } from "../rounds/round.ts";
import { ROUNDS } from "../rounds/rounds.ts";
import { wantsCalm } from "./calm.ts";
import { colorOfDelay, COLORS } from "./colors.ts";
import type { Frame, Scene } from "./globe.ts";
import { CITIES, type City, type Point } from "./places.ts";
import { isInSight, project } from "./view.ts";

/** One connection, at the moment that's shown. */
export interface Line {
  /** What it takes now and what it took before, in ms. */
  now: number;
  before: number;
  isPicked: boolean;
}

export interface Moment {
  lines: Line[];
  /** For each break in the round, whether it has happened. */
  isBroken: boolean[];
}

/** How long a light takes to run along a connection, for each ms that it takes in reality. */
const SLOWED_DOWN = 11;
const NAME_FONT = "600 14px Barlow, system-ui, sans-serif";

/** The break in every round, for the first page. */
export const allBreaks: Scene = (frame) => {
  for (const { breaks } of ROUNDS) {
    for (const { place } of breaks) drawBreak(frame, place);
  }
};

/** Asks for the current moment in every frame. */
export function roundScene(round: Round, moment: () => Moment): Scene {
  const trips = round.connections.map(({ from, to }) => ({
    from: CITIES[from] as Point,
    to: CITIES[to] as Point,
    progress: Math.random(),
  }));
  const cities = [...new Set(round.connections.flatMap(({ from, to }) => [from, to]))];

  return (frame) => {
    const { pen, passed } = frame;
    const { lines, isBroken } = moment();
    pen.lineCap = pen.lineJoin = "round";

    round.breaks.forEach(({ cables }, i) => {
      for (const cable of cables) {
        trace(frame, CABLES[cable]);
        pen.strokeStyle = isBroken[i] ? COLORS.break : COLORS.ink;
        pen.lineWidth = 2.6;
        pen.setLineDash(isBroken[i] ? [2, 7] : []);
        pen.stroke();
      }
    });
    pen.setLineDash([]);

    trips.forEach((trip, i) => {
      const { now, before, isPicked } = lines[i]!;
      const color = colorOfDelay(now - before);
      trace(frame, [trip.from, trip.to]);
      pen.strokeStyle = COLORS.halo;
      pen.lineWidth = isPicked ? 7 : 4.5;
      pen.stroke();
      pen.strokeStyle = color;
      pen.lineWidth = isPicked ? 4 : 2;
      pen.stroke();

      if (wantsCalm()) return;
      trip.progress = (trip.progress + passed / (now * SLOWED_DOWN)) % 2;
      // There and back again, because that's what's being timed.
      const along = trip.progress < 1 ? trip.progress : 2 - trip.progress;
      drawDot(frame, geoInterpolate(trip.from, trip.to)(along) as Point, 5, color);
    });

    round.breaks.forEach(({ place }, i) => isBroken[i] && drawBreak(frame, place));
    drawCities(frame, cities);
  };
}

function trace({ pen, view, size }: Frame, points: Point[]): void {
  pen.beginPath();
  geoPath(project(view, size), pen)({ type: "LineString", coordinates: points });
}

function locate({ view, size }: Frame, point: Point): Point | undefined {
  return isInSight(view, point) ? (project(view, size)(point) ?? undefined) : undefined;
}

function drawDot(frame: Frame, point: Point, radius: number, color: string): void {
  const at = locate(frame, point);
  if (!at) return;
  const { pen } = frame;
  pen.beginPath();
  pen.arc(...at, radius, 0, 2 * Math.PI);
  pen.fillStyle = color;
  pen.fill();
  pen.strokeStyle = COLORS.halo;
  pen.lineWidth = 1.5;
  pen.stroke();
}

/** A cross, like the ones for wrecks on a sea chart. */
function drawBreak(frame: Frame, place: Point): void {
  const at = locate(frame, place);
  if (!at) return;
  const { pen } = frame;
  const [x, y] = at;
  const arm = 9;
  pen.beginPath();
  pen.moveTo(x - arm, y - arm);
  pen.lineTo(x + arm, y + arm);
  pen.moveTo(x + arm, y - arm);
  pen.lineTo(x - arm, y + arm);
  pen.lineCap = "round";
  pen.strokeStyle = COLORS.halo;
  pen.lineWidth = 9;
  pen.stroke();
  pen.strokeStyle = COLORS.break;
  pen.lineWidth = 4.5;
  pen.stroke();
}

type Box = [left: number, top: number, right: number, bottom: number];

const overlaps = (one: Box, other: Box): boolean =>
  one[0] < other[2] && other[0] < one[2] && one[1] < other[3] && other[1] < one[3];

/** Puts each name on whichever side of its city has room for it. */
function drawCities(frame: Frame, cities: City[]): void {
  const { pen, size } = frame;
  const spots = cities.flatMap((city) => {
    const at = locate(frame, CITIES[city]);
    return at ? [{ city, at }] : [];
  });
  const taken: Box[] = spots.map(({ at: [x, y] }) => [x - 5, y - 5, x + 5, y + 5]);
  pen.font = NAME_FONT;
  pen.textBaseline = "middle";
  pen.textAlign = "left";
  for (const { city, at } of spots) {
    const [x, y] = at;
    const width = pen.measureText(city).width;
    const sides: Point[] = [
      [x + 10, y],
      [x - 10 - width, y],
      [x - width / 2, y - 17],
      [x - width / 2, y + 17],
    ];
    const boxAt = ([left, middle]: Point): Box => [left, middle - 9, left + width, middle + 9];
    const isFree = (side: Point) => {
      const box = boxAt(side);
      const isOnScreen = box[0] > 4 && box[2] < size.width - 4 && box[1] > 4;
      return isOnScreen && !taken.some((other) => overlaps(box, other));
    };
    const side = sides.find(isFree) ?? sides[0]!;
    taken.push(boxAt(side));
    drawDot(frame, CITIES[city], 4, COLORS.ink);
    pen.strokeStyle = COLORS.halo;
    pen.lineWidth = 4;
    pen.strokeText(city, ...side);
    pen.fillStyle = COLORS.ink;
    pen.fillText(city, ...side);
  }
}
