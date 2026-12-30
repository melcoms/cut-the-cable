# Cut the Cable

Seven times that undersea internet cables really broke, and what it did to the world's connections.

**[cables.melcom.dev](https://cables.melcom.dev/)**

For each cut you see a globe, the cable, and six connections between cities. You decide which of them will get slower. Then the cable breaks, and you watch a day of real measurements go by in twenty seconds.

## Nothing is simulated

The times come from [RIPE Atlas](https://atlas.ripe.net/), which has over a thousand fixed machines around the world that ping each other every four minutes. Anyone can look up what they measured, even years later. `npm run collect` fetches the hours around each cut and keeps the middle value of every half hour.

A connection counts as slower if it takes at least 15 ms longer. That compares the day before the cut with the twelve hours that start two hours after it.

The cuts were picked by going through eleven known ones, and comparing each with the same days a week earlier. In the seven that made it, connections jumped at the time that others reported for the cut. The Baltic one is the exception: hardly anything jumped, and that's why it's there.

## What it can't tell you

- **Which way a connection goes.** Networks keep that to themselves. So the lines are straight, and all that's known is that a connection got slower when the cable broke.
- **How a whole city fared.** Two machines in the same city can have very different days, because their networks rent space on different cables. Each connection here is one machine timing one other.
- **Where the cables lie exactly.** They're drawn by hand from the places where they come ashore. The breaks are roughly where they were reported.

## Adding a cut

Each one is a file in `src/rounds`: the story, the cables, when and where they broke, six connections and the sources. A connection needs the number of a RIPE Atlas probe and of the measurement that it takes part in. Then run `npm run collect`.

The tests check that each round has connections of both kinds, that they were steady before the cut, that cables stay in the water, and that every city is in sight.

## Where things are

| Path         | What's in it                                         |
| ------------ | ---------------------------------------------------- |
| `src/rounds` | The seven cuts                                       |
| `src/cables` | The routes of the cables                             |
| `src/data`   | The measurements, and what counts as slower          |
| `src/map`    | The globe, and everything that's drawn on it         |
| `src/game`   | Scoring, playing back the measurements, and progress |
| `src/ui`     | The panel next to the globe                          |
| `scripts`    | Fetches the measurements                             |

## Run it

```sh
npm install
npm run build
npx wrangler dev
```

`npm run deploy` tests it, builds it and puts it on Cloudflare.

## Credits

The measurements are from RIPE Atlas, by the RIPE NCC and everyone who hosts a machine. The land is from [Natural Earth](https://www.naturalearthdata.com/), by way of [world-atlas](https://github.com/topojson/world-atlas), and [d3-geo](https://github.com/d3/d3-geo) turns it into a globe (both ISC). The typefaces are [Big Shoulders](https://github.com/xotypeco/big_shoulders) and [Barlow](https://github.com/jpt/barlow), under the SIL Open Font License in `public/fonts/OFL.txt`.
