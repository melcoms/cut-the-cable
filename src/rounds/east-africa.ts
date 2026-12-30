import type { Round } from "./round.ts";

export const eastAfrica: Round = {
  id: "east-africa-2024",
  title: "The other coast",
  before:
    "Africa's west coast has just been through four broken cables, and the Red Sea still has three. On a Sunday morning, two more break off South Africa. They're the ones that run up the east coast.",
  breaks: [
    { cables: ["EASSy", "Seacom"], at: "2024-05-12T07:28Z", place: [33.4, -28] },
    { cables: ["AAE-1", "EIG"], at: "2024-02-24T09:51Z", place: [41.9, 14.6] },
  ],
  center: [18, 6],
  connections: [
    { from: "Dar es Salaam", to: "Cape Town", probe: 6224, measurement: 68489984 },
    { from: "Kampala", to: "Manchester", probe: 6358, measurement: 23795656 },
    { from: "Nairobi", to: "Paris", probe: 6882, measurement: 33008006 },
    { from: "Cape Town", to: "Paris", probe: 7062, measurement: 33008006 },
    { from: "Accra", to: "Nairobi", probe: 6380, measurement: 27849462 },
    { from: "Johannesburg", to: "Nairobi", probe: 6993, measurement: 27849462 },
  ],
  after: [
    "Nairobi to Paris went from slow to painful. The break was far to the south, but with the Red Sea cables still out, south was the way many connections were going.",
    "Accra to Nairobi got faster. That happens more often than you'd think. Networks pick the cheapest way, not the shortest, and when it's gone they sometimes end up with a better one.",
  ],
  sources: [
    {
      title: "Kentik on the East African cuts",
      url: "https://www.kentik.com/blog/east-africa-struck-by-more-submarine-cable-woes",
    },
    {
      title: "Cloudflare's view of the outage",
      url: "https://blog.cloudflare.com/east-african-internet-connectivity-again-impacted-by-submarine-cable-cuts",
    },
  ],
  watch: {
    countries: ["GH", "ZA", "BF", "CM", "AO", "KE", "UG", "MZ", "TZ", "MU"],
    measurements: [33008006, 31579852, 23795656, 68489984, 27849462],
  },
};
