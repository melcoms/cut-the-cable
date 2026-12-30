import type { Round } from "./round.ts";

export const perth: Round = {
  id: "perth-2026",
  title: "Perth's last way north",
  before:
    "Two cables run from Perth to Singapore. INDIGO West has been out of order for almost a month. Now the other one breaks as well, somewhere in Indonesian waters.",
  breaks: [
    { cables: ["Australia-Singapore Cable"], at: "2026-09-04T05:00Z", place: [106.6, -4.3] },
    { cables: ["INDIGO West"], at: "2026-08-08T00:00Z", place: [115.1, -31.8] },
  ],
  center: [140, -4],
  connections: [
    { from: "Perth", to: "Singapore", probe: 7432, measurement: 29779918 },
    { from: "Perth", to: "Sydney", probe: 7432, measurement: 68453928 },
    { from: "Melbourne", to: "Singapore", probe: 7325, measurement: 29779918 },
    { from: "Auckland", to: "Singapore", probe: 7726, measurement: 29779918 },
    { from: "Hong Kong", to: "Sydney", probe: 7292, measurement: 68453928 },
    { from: "Singapore", to: "Tokyo", probe: 6970, measurement: 109063401 },
  ],
  after: [
    "Perth is closer to Singapore than to Auckland. But once both direct cables were gone, its traffic had to go the long way. Someone who traced a similar connection from Melbourne saw it cross the Pacific to California, and come back through Tokyo and Hong Kong.",
    "This connection from New Zealand had probably been passing through Perth too, so it got slower along with it.",
  ],
  sources: [
    {
      title: "Submarine Networks on the Perth outages",
      url: "https://www.submarinenetworks.com/en/nv/insights/a-deep-dive-analysis-of-the-perth%E2%80%93singapore-subsea-outages",
    },
    {
      title: "Tech Business News on the detour",
      url: "https://www.techbusinessnews.com.au/news/vocus-com-network-sends-melbourne-singapore-traffic-across-the-pacific-twice-via-us-and-japan/",
    },
  ],
  watch: {
    countries: ["AU", "NZ", "SG", "ID", "MY", "IN", "HK", "JP", "PH", "TH"],
    measurements: [29779918, 68453928, 109063401],
  },
};
