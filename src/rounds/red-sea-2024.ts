import type { Round } from "./round.ts";

export const redSea2024: Round = {
  id: "red-sea-2024",
  title: "A ship without a crew",
  before:
    "The Rubymar, a cargo ship, has been hit by missiles off Yemen. Its crew dropped anchor and left. For days it drifts through the southern Red Sea, dragging that anchor over some of the busiest cables in the world.",
  breaks: [{ cables: ["Seacom", "AAE-1", "EIG"], at: "2024-02-24T09:46Z", place: [41.9, 14.6] }],
  center: [60, 10],
  connections: [
    { from: "Hong Kong", to: "Paris", probe: 6773, measurement: 33008006 },
    { from: "Riyadh", to: "Paris", probe: 7009, measurement: 33008006 },
    { from: "Dubai", to: "Singapore", probe: 6798, measurement: 29779918 },
    { from: "Maputo", to: "Paris", probe: 6777, measurement: 33008006 },
    { from: "Singapore", to: "Bangalore", probe: 7166, measurement: 29558384 },
    { from: "Johannesburg", to: "Paris", probe: 7063, measurement: 33008006 },
  ],
  after: [
    "At least two of the three failed within five minutes of each other. The anchor is the likely culprit, though nobody saw it happen. The Rubymar sank a week later.",
    "Dubai and Singapore are both east of the break, so why did that connection suffer? It took 236 ms before the cut, which is far too long for the direct way. It was probably making a detour already, and lost that too.",
  ],
  sources: [
    {
      title: "Kentik on what cut the cables",
      url: "https://www.kentik.com/blog/what-caused-the-red-sea-submarine-cable-cuts",
    },
  ],
  watch: {
    countries: ["IN", "AE", "SG", "SA", "KE", "HK", "TH", "ID", "MY", "VN", "MZ", "TZ", "ZA", "UG"],
    measurements: [33008006, 31579852, 23795656, 29779918, 29558384],
  },
};
