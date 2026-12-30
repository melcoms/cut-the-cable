import "./style.css";
import { startGame } from "./game.ts";
import { Globe } from "./map/globe.ts";
import { Land } from "./map/land.ts";
import { $ } from "./ui/dom.ts";

const land = new Land();
startGame(new Globe($<HTMLCanvasElement>("map"), $<HTMLCanvasElement>("top"), land));
// Without the land, the names of the cities still show where everything is.
void land.load().catch(console.error);
void document.fonts.load("600 14px Barlow");
