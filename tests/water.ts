// Tells land from sea, on the same map that the globe uses.
import { readFileSync } from "node:fs";
import type { Position } from "geojson";
import { toShapes } from "../src/map/land.ts";
import type { Point } from "../src/map/places.ts";

const file = new URL("../node_modules/world-atlas/land-50m.json", import.meta.url);

const coasts = toShapes(JSON.parse(readFileSync(file, "utf8"))).coordinates.map(([coast]) => {
  const longitudes = coast!.map(([longitude]) => longitude!);
  const latitudes = coast!.map(([, latitude]) => latitude!);
  return {
    coast: coast!,
    west: Math.min(...longitudes),
    east: Math.max(...longitudes),
    south: Math.min(...latitudes),
    north: Math.max(...latitudes),
  };
});

/** Counts how often a line to the east crosses the coast. */
function isInside([x, y]: Point, coast: Position[]): boolean {
  let inside = false;
  coast.forEach(([x1, y1], i) => {
    const [x2, y2] = coast[(i + 1) % coast.length]!;
    const crosses = y1! > y !== y2! > y;
    if (crosses && x < ((x2! - x1!) * (y - y1!)) / (y2! - y1!) + x1!) inside = !inside;
  });
  return inside;
}

export const isLand = (point: Point): boolean =>
  coasts.some(
    ({ coast, west, east, south, north }) =>
      point[0] >= west &&
      point[0] <= east &&
      point[1] >= south &&
      point[1] <= north &&
      isInside(point, coast),
  );
