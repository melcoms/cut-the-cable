// Where everything is, as [longitude, latitude].
export type Point = [longitude: number, latitude: number];

/** Cities with a machine that measures. Some stand in a smaller town close by. */
export const CITIES = {
  Accra: [-0.2, 5.6],
  Auckland: [174.8, -36.9],
  Bangalore: [77.6, 13],
  Boden: [21.7, 65.8],
  "Cape Town": [18.4, -33.9],
  "Dar es Salaam": [39.3, -6.8],
  Douala: [9.7, 4.1],
  Dubai: [55.3, 25.2],
  Hamburg: [10, 53.6],
  Helsinki: [24.9, 60.2],
  "Hong Kong": [114.2, 22.3],
  Johannesburg: [28, -26.2],
  Kampala: [32.6, 0.3],
  Kumasi: [-1.6, 6.7],
  Luanda: [13.2, -8.8],
  Malmö: [13, 55.6],
  Manchester: [-2.2, 53.5],
  Maputo: [32.6, -25.9],
  Melbourne: [145, -37.8],
  Nairobi: [36.8, -1.3],
  Ouagadougou: [-1.5, 12.4],
  Paris: [2.4, 48.9],
  Perth: [115.9, -31.9],
  Riga: [24.1, 56.9],
  Riyadh: [46.7, 24.7],
  Šiauliai: [23.3, 55.9],
  Singapore: [103.8, 1.3],
  Sydney: [151.2, -33.9],
  Tallinn: [24.8, 59.4],
  Tokyo: [139.7, 35.5],
  Vilnius: [25.3, 54.7],
} satisfies Record<string, Point>;

export type City = keyof typeof CITIES;
