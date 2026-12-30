// The shapes of the land: rough ones to start with and while the globe turns, and fine ones for
// when it stands still.
import type { MultiPolygon } from "geojson";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import roughAddress from "world-atlas/land-110m.json?url";
import fineAddress from "world-atlas/land-50m.json?url";

type World = Topology<{ land: GeometryCollection }>;

export function toShapes(world: World): MultiPolygon {
  const { features } = feature(world, world.objects.land);
  return {
    type: "MultiPolygon",
    coordinates: features.flatMap(({ geometry }) =>
      geometry.type === "MultiPolygon"
        ? geometry.coordinates
        : geometry.type === "Polygon"
          ? [geometry.coordinates]
          : [],
    ),
  };
}

export class Land {
  #rough?: MultiPolygon;
  #fine?: MultiPolygon;
  #tell: () => void = () => {};

  onChange(tell: () => void): void {
    this.#tell = tell;
  }

  shapes(isMoving: boolean): MultiPolygon | undefined {
    return isMoving ? this.#rough : (this.#fine ?? this.#rough);
  }

  async load(): Promise<void> {
    this.#rough = await fetchShapes(roughAddress);
    this.#tell();
    this.#fine = await fetchShapes(fineAddress);
    this.#tell();
  }
}

async function fetchShapes(address: string): Promise<MultiPolygon> {
  const response = await fetch(address);
  if (!response.ok) throw new Error(`The map didn't load (${response.status})`);
  return toShapes(await response.json());
}
