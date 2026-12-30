import type { Round } from "./round.ts";

export const westAfrica: Round = {
  id: "west-africa-2024",
  title: "Four cables in one morning",
  before:
    "Four cables pass Ivory Coast on their way between Europe and Africa's west coast. They were laid by different companies in different years, but in the same stretch of sea. One morning they go quiet, one after another.",
  breaks: [
    { cables: ["WACS", "SAT-3", "ACE", "MainOne"], at: "2024-03-14T05:00Z", place: [-4, 2.9] },
  ],
  center: [8, 10],
  connections: [
    { from: "Douala", to: "Paris", probe: 7050, measurement: 33008006 },
    { from: "Douala", to: "Cape Town", probe: 7050, measurement: 67438815 },
    { from: "Cape Town", to: "Paris", probe: 7328, measurement: 33008006 },
    { from: "Johannesburg", to: "Manchester", probe: 6779, measurement: 23795656 },
    { from: "Kampala", to: "Paris", probe: 6358, measurement: 33008006 },
    { from: "Ouagadougou", to: "Paris", probe: 6299, measurement: 33008006 },
  ],
  after: [
    "A rock slide on the sea floor is the likely cause. Having four cables helps very little when they all lie at the foot of the same slope. It took a few hours, so some connections only slowed down later in the morning.",
    "Douala and Cape Town are both in Africa, but 285 ms is long enough to go up to Europe and back down. It probably did.",
    "Thirteen countries were affected. Burkina Faso has no coast at all, and still felt it, because its traffic reaches the sea through its neighbors.",
  ],
  sources: [
    {
      title: "Internet Society's report",
      url: "https://www.internetsociety.org/resources/doc/2024/2024-west-africa-submarine-cable-outage-report/",
    },
    {
      title: "Cloudflare's view of the outage",
      url: "https://blog.cloudflare.com/undersea-cable-failures-cause-internet-disruptions-across-africa-march-14-2024",
    },
  ],
  watch: {
    countries: ["GH", "ZA", "BF", "CM", "AO", "KE", "UG", "MZ", "TZ", "MU"],
    measurements: [33008006, 31579852, 23795656, 67438815],
  },
};
