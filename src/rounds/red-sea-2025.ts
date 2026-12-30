import type { Round } from "./round.ts";

export const redSea2025: Round = {
  id: "red-sea-2025",
  title: "The Red Sea, again",
  before:
    "A year and a half later, cables break in the Red Sea once more. Two are confirmed within days, and two others are said to be damaged too. You know this sea by now. Can you tell who depends on it?",
  breaks: [{ cables: ["SEA-ME-WE 4", "IMEWE"], at: "2025-09-05T22:32Z", place: [38.8, 20.2] }],
  center: [52, 18],
  connections: [
    { from: "Riyadh", to: "Paris", probe: 6616, measurement: 33008006 },
    { from: "Dubai", to: "Manchester", probe: 6798, measurement: 79650653 },
    { from: "Nairobi", to: "Bangalore", probe: 6882, measurement: 29558384 },
    { from: "Singapore", to: "Paris", probe: 6996, measurement: 33008006 },
    { from: "Bangalore", to: "Paris", probe: 6968, measurement: 33008006 },
    { from: "Dubai", to: "Singapore", probe: 6798, measurement: 29779918 },
  ],
  after: [
    "It depends on more than where you live. While this machine in Dubai lost over 100 ms to Manchester, another one in the same city, on another network, hardly lost any. The difference is which cables your provider rents space on.",
    "Nobody had confirmed the cause or the exact spot at the time. A ship's anchor was the favorite theory.",
  ],
  sources: [
    {
      title: "Kentik on the 2025 cuts",
      url: "https://www.kentik.com/blog/subsea-cables-parted-in-red-sea-again",
    },
  ],
  watch: {
    countries: ["IN", "PK", "AE", "SG", "SA", "KE", "LK", "BD", "MY", "TH", "VN", "HK", "ID", "DJ"],
    measurements: [33008006, 31579852, 79650653, 29779918, 29558384],
  },
};
