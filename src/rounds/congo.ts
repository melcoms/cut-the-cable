import type { Round } from "./round.ts";

export const congo: Round = {
  id: "congo-2023",
  title: "The canyon",
  before:
    "Where the Congo River meets the sea, it has carved one of the longest canyons in the world, and it's all under water. Every few years mud comes thundering down it. Two cables lie across. SAT-3 failed this morning, and WACS is next.",
  breaks: [
    { cables: ["WACS"], at: "2023-08-06T17:30Z", place: [9.8, -6.4] },
    { cables: ["SAT-3"], at: "2023-08-06T06:00Z", place: [10.8, -6] },
  ],
  center: [12, 8],
  connections: [
    { from: "Accra", to: "Paris", probe: 6380, measurement: 33008006 },
    { from: "Accra", to: "Cape Town", probe: 6380, measurement: 35361303 },
    { from: "Luanda", to: "Paris", probe: 7239, measurement: 33008006 },
    { from: "Kampala", to: "Cape Town", probe: 6358, measurement: 35361303 },
    { from: "Johannesburg", to: "Cape Town", probe: 6779, measurement: 35361303 },
    { from: "Cape Town", to: "Paris", probe: 7062, measurement: 33008006 },
  ],
  after: [
    "Accra is north of the canyon and so is Paris, so that connection never noticed. Cape Town is on the other side of it.",
    "The same two cables broke in the same canyon in 2020. It's a bad place for a cable, but going around it is expensive.",
  ],
  sources: [
    {
      title: "Kentik on the Congo Canyon landslide",
      url: "https://www.kentik.com/blog/dual-subsea-cable-cuts-disrupt-african-internet",
    },
  ],
  watch: {
    countries: ["GH", "ZA", "BF", "CM", "AO", "KE", "UG", "MZ", "TZ", "MU"],
    measurements: [33008006, 31579852, 23795656, 35361303],
  },
};
