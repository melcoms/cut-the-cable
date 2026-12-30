// Fetches the measurements around each cut from RIPE Atlas, and writes them down for the game.
//
// RIPE Atlas keeps over a thousand fixed machines that time each other every four minutes, and
// anyone can look up what they measured. This takes a while, so the results are in the repository.
// To fetch a single round again, give its name: `npm run collect -- baltic-2024`.
import { writeFileSync } from "node:fs";
import {
  changeIn,
  HOURS_BEFORE,
  isSlower,
  middleOf,
  type Series,
  STEP_MS,
  STEPS,
} from "../src/data/change.ts";
import { MEASUREMENTS, type Measurements } from "../src/data/measurements.ts";
import type { Round } from "../src/rounds/round.ts";
import { ROUNDS } from "../src/rounds/rounds.ts";

const API = "https://atlas.ripe.net/api/v2";
const MOST_PER_COUNTRY = 6;
const TRIES = 4;
const CHUNK = STEPS / 4;

interface Machine {
  probe: number;
  country: string;
  date_live: string | null;
  date_decommissioned: string | null;
}

interface Ping {
  prb_id: number;
  timestamp: number;
  /** The fastest of three, or -1 if none came back. */
  min?: number;
}

async function ask(path: string): Promise<string> {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(path.startsWith("http") ? path : `${API}/${path}`);
      if (!response.ok) throw new Error(`${response.status} for ${path}`);
      return await response.text();
    } catch (error) {
      if (attempt === TRIES) throw error;
      await new Promise((resolve) => setTimeout(resolve, attempt * 3000));
    }
  }
}

async function listMachines(): Promise<Machine[]> {
  const machines: Machine[] = [];
  let next: string | null = "anchors/?page_size=500&include_disabled=true";
  while (next) {
    const page: { results: Machine[]; next: string | null } = JSON.parse(await ask(next));
    machines.push(...page.results);
    next = page.next;
  }
  return machines;
}

/** The half-hourly times of each machine in one measurement. */
async function fetchSeries(
  measurement: number,
  probes: number[],
  start: number,
): Promise<Map<number, Series>> {
  const values = new Map(
    probes.map((probe) => [probe, Array.from({ length: STEPS }, (): number[] => [])]),
  );
  for (let step = 0; step < STEPS; step += CHUNK) {
    const from = (start + step * STEP_MS) / 1000;
    const query = new URLSearchParams({
      start: String(from),
      stop: String(from + (CHUNK * STEP_MS) / 1000 - 1),
      probe_ids: probes.join(","),
      format: "txt",
    });
    const lines = (await ask(`measurements/${measurement}/results/?${query}`)).split("\n");
    for (const line of lines.filter(Boolean)) {
      const { prb_id, timestamp, min = -1 }: Ping = JSON.parse(line);
      const at = Math.floor((timestamp * 1000 - start) / STEP_MS);
      if (min > 0) values.get(prb_id)?.[at]?.push(min);
    }
  }
  return new Map(
    [...values].map(([probe, steps]) => [
      probe,
      steps.map((times) => {
        const middle = middleOf(times);
        return middle === undefined ? null : Math.round(middle);
      }),
    ]),
  );
}

function pickMachines(machines: Machine[], countries: string[], start: number): number[] {
  const wasLive = ({ date_live, date_decommissioned }: Machine) =>
    date_live !== null &&
    Date.parse(date_live) < start &&
    (date_decommissioned === null || Date.parse(date_decommissioned) > start + STEPS * STEP_MS);
  return countries.flatMap((country) =>
    machines
      .filter((machine) => machine.country === country && wasLive(machine))
      .slice(0, MOST_PER_COUNTRY)
      .map(({ probe }) => probe),
  );
}

async function collect(round: Round, machines: Machine[]): Promise<Measurements[string]> {
  const start = Date.parse(round.breaks[0].at) - HOURS_BEFORE * 3_600_000;
  const { countries, measurements } = round.watch;
  const watched = pickMachines(machines, countries, start);
  const wanted = new Set([...measurements, ...round.connections.map((c) => c.measurement)]);

  const found = new Map<number, Map<number, Series>>();
  for (const measurement of wanted) {
    const own = round.connections.filter((c) => c.measurement === measurement).map((c) => c.probe);
    const probes = [...new Set([...own, ...(measurements.includes(measurement) ? watched : [])])];
    found.set(measurement, await fetchSeries(measurement, probes, start));
  }

  const changes = measurements
    .flatMap((measurement) => watched.map((probe) => found.get(measurement)!.get(probe)!))
    .map(changeIn)
    .filter((change) => change !== undefined);
  return {
    connections: round.connections.map((c) => found.get(c.measurement)!.get(c.probe)!),
    counted: changes.length,
    slower: changes.filter(isSlower).length,
  };
}

const machines = await listMachines();
const wanted = process.argv.slice(2);
const all: Measurements = { ...MEASUREMENTS };
for (const round of ROUNDS.filter(({ id }) => wanted.length === 0 || wanted.includes(id))) {
  const result = (all[round.id] = await collect(round, machines));
  console.log(`${round.id}: ${result.slower} of ${result.counted} got slower`);
  round.connections.forEach(({ from, to }, i) => {
    const change = changeIn(result.connections[i]!);
    console.log(`  ${from} to ${to}: ${change ? `${change.before} to ${change.after} ms` : "?"}`);
  });
}
writeFileSync(new URL("../src/data/measurements.json", import.meta.url), JSON.stringify(all));
