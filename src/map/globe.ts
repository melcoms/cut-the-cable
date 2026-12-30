// The globe. The map lies on one canvas and everything that moves on another, so that the map only
// has to be drawn again when the globe turns.
import { geoGraticule10, geoPath } from "d3-geo";
import type { MultiPolygon } from "geojson";
import { CABLES } from "../cables/cables.ts";
import { wantsCalm } from "./calm.ts";
import { COLORS } from "./colors.ts";
import type { Land } from "./land.ts";
import { between, horizonOf, project, type Size, type View } from "./view.ts";

const TURN_MS = 1600;
const SPIN_DEGREES_PER_MS = 0.004;
const SHARPEST = 2;

export interface Frame {
  pen: CanvasRenderingContext2D;
  view: View;
  size: Size;
  /** Time since the last frame, in ms. */
  passed: number;
}

export type Scene = (frame: Frame) => void;

const ease = (part: number): number => (part < 0.5 ? 4 * part ** 3 : 1 - (2 - 2 * part) ** 3 / 2);

export class Globe {
  readonly #map: HTMLCanvasElement;
  readonly #top: HTMLCanvasElement;
  readonly #land: Land;
  #size: Size = { width: 0, height: 0 };
  #view: View = { center: [40, 12], zoom: 1 };
  #turn?: { from: View; to: View; start: number };
  #isSpinning = false;
  #isMapOld = true;
  #scene: Scene = () => {};
  #last = 0;

  constructor(map: HTMLCanvasElement, top: HTMLCanvasElement, land: Land) {
    this.#map = map;
    this.#top = top;
    this.#land = land;
    land.onChange(() => (this.#isMapOld = true));
    new ResizeObserver(() => this.#resize()).observe(top);
    this.#resize();
    requestAnimationFrame((now) => this.#tick(now));
  }

  /** What to draw on top of the map, in every frame. */
  set scene(scene: Scene) {
    this.#scene = scene;
  }

  turnTo(to: View): void {
    this.#isSpinning = false;
    if (wantsCalm()) {
      this.#view = to;
      this.#isMapOld = true;
    } else this.#turn = { from: this.#view, to, start: performance.now() };
  }

  /** Turns slowly, all the time. */
  spin(): void {
    this.turnTo({ center: [this.#view.center[0], 12], zoom: 1 });
    this.#isSpinning = !wantsCalm();
  }

  #resize(): void {
    const { clientWidth: width, clientHeight: height } = this.#top;
    this.#size = { width, height };
    const sharpness = Math.min(SHARPEST, devicePixelRatio || 1);
    for (const canvas of [this.#map, this.#top]) {
      canvas.width = width * sharpness;
      canvas.height = height * sharpness;
      canvas.getContext("2d")!.setTransform(sharpness, 0, 0, sharpness, 0, 0);
    }
    this.#isMapOld = true;
  }

  #tick(now: number): void {
    const passed = Math.min(100, now - this.#last);
    this.#last = now;
    this.#move(now, passed);
    if (this.#size.width > 0) {
      if (this.#isMapOld) this.#drawMap();
      const pen = this.#top.getContext("2d")!;
      pen.clearRect(0, 0, this.#size.width, this.#size.height);
      this.#scene({ pen, view: this.#view, size: this.#size, passed });
    }
    requestAnimationFrame((next) => this.#tick(next));
  }

  #move(now: number, passed: number): void {
    if (this.#turn) {
      const { from, to, start } = this.#turn;
      const part = Math.min(1, Math.max(0, (now - start) / TURN_MS));
      this.#view = between(from, to, ease(part));
      if (part === 1) this.#turn = undefined;
    } else if (this.#isSpinning) {
      const [longitude, latitude] = this.#view.center;
      const next = ((longitude - passed * SPIN_DEGREES_PER_MS + 540) % 360) - 180;
      this.#view = { ...this.#view, center: [next, latitude] };
    } else return;
    this.#isMapOld = true;
  }

  #drawMap(): void {
    const { width, height } = this.#size;
    const pen = this.#map.getContext("2d")!;
    const path = geoPath(project(this.#view, this.#size), pen);
    const isMoving = this.#turn !== undefined || this.#isSpinning;
    this.#isMapOld = false;

    pen.clearRect(0, 0, width, height);
    pen.lineJoin = pen.lineCap = "round";
    pen.beginPath();
    path(horizonOf(this.#view));
    const water = pen.createRadialGradient(
      ...[width / 2, height / 2, 0],
      ...([width / 2, height / 2, (Math.min(width, height) / 2) * this.#view.zoom] as const),
    );
    water.addColorStop(0, COLORS.sea);
    water.addColorStop(1, COLORS.deep);
    pen.fillStyle = water;
    pen.fill();

    pen.beginPath();
    path(geoGraticule10());
    pen.strokeStyle = COLORS.grid;
    pen.lineWidth = 0.75;
    pen.stroke();

    const land: MultiPolygon | undefined = this.#land.shapes(isMoving);
    if (land) {
      pen.beginPath();
      path(land);
      pen.fillStyle = COLORS.land;
      pen.fill();
      pen.strokeStyle = COLORS.coast;
      pen.lineWidth = 0.8;
      pen.stroke();
    }

    pen.beginPath();
    path({ type: "MultiLineString", coordinates: Object.values(CABLES) });
    pen.strokeStyle = COLORS.cable;
    pen.lineWidth = 1.2;
    pen.stroke();
  }
}
