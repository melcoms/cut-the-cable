// All rounds, in the order they're played. The Baltic comes last on purpose.
import { baltic } from "./baltic.ts";
import { congo } from "./congo.ts";
import { eastAfrica } from "./east-africa.ts";
import { perth } from "./perth.ts";
import { redSea2024 } from "./red-sea-2024.ts";
import { redSea2025 } from "./red-sea-2025.ts";
import type { Round } from "./round.ts";
import { westAfrica } from "./west-africa.ts";

export const ROUNDS: Round[] = [
  perth,
  congo,
  redSea2024,
  westAfrica,
  eastAfrica,
  redSea2025,
  baltic,
];
