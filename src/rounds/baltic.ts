import type { Round } from "./round.ts";

export const baltic: Round = {
  id: "baltic-2024",
  title: "Two cuts in two days",
  before:
    "A cable between Sweden and Lithuania breaks on a Sunday morning. Less than a day later, so does the only direct one between Finland and Germany. The two cross each other on the sea floor. It's in the news all over the world, and you've seen by now what a broken cable can do.",
  breaks: [
    { cables: ["BCS East-West"], at: "2024-11-17T07:50Z", place: [20, 56.6] },
    { cables: ["C-Lion1"], at: "2024-11-18T02:00Z", place: [18.1, 56.13] },
  ],
  center: [19, 59.5],
  connections: [
    { from: "Vilnius", to: "Boden", probe: 6245, measurement: 20840382 },
    { from: "Helsinki", to: "Hamburg", probe: 6248, measurement: 31579852 },
    { from: "Malmö", to: "Šiauliai", probe: 7127, measurement: 29226877 },
    { from: "Tallinn", to: "Hamburg", probe: 6749, measurement: 31579852 },
    { from: "Riga", to: "Boden", probe: 6351, measurement: 20840382 },
    { from: "Vilnius", to: "Helsinki", probe: 7170, measurement: 10683825 },
  ],
  after: [
    "Almost nobody noticed. The countries around the Baltic are connected in so many ways, over land and under water, that traffic simply went around.",
    "That's the lesson of all seven. Cables break all the time, some 150 to 200 times a year. What matters is how many other ways there are.",
  ],
  sources: [
    {
      title: "RIPE Labs on the Baltic cuts",
      url: "https://labs.ripe.net/author/emileaben/does-the-internet-route-around-damage-baltic-sea-cable-cuts/",
    },
  ],
  watch: {
    countries: ["SE", "FI", "LT", "LV", "EE", "NO", "DK", "PL", "DE"],
    measurements: [29226877, 20840382, 10683825, 31579852],
  },
};
