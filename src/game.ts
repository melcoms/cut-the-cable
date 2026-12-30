// Moves the player through the cuts: guess, watch, and see what happened.
import { loadGuesses, saveGuesses } from "./game/progress.ts";
import { Replay } from "./game/replay.ts";
import { wantsCalm } from "./map/calm.ts";
import type { Scene } from "./map/globe.ts";
import { allBreaks, roundScene } from "./map/scenes.ts";
import { type View, viewOf } from "./map/view.ts";
import { ROUNDS } from "./rounds/rounds.ts";
import { $ } from "./ui/dom.ts";
import { showHome } from "./ui/home.ts";
import { showPrediction } from "./ui/predict.ts";
import { showResult } from "./ui/result.ts";
import { showSummary } from "./ui/summary.ts";
import { showWatch } from "./ui/watch.ts";

/** What the game needs from a globe. */
export interface Stage {
  scene: Scene;
  turnTo(view: View): void;
  spin(): void;
}

export function startGame(globe: Stage): void {
  const panel = $("panel");
  let guesses = loadGuesses().slice(0, ROUNDS.length);

  /** Every new page starts at its top. */
  const turnPage = () => panel.scrollIntoView({ block: "start" });

  function goHome(): void {
    globe.spin();
    globe.scene = allBreaks;
    showHome(panel, guesses, carryOn);
  }

  function carryOn(): void {
    if (guesses.length < ROUNDS.length) predict(guesses.length);
    else finish();
  }

  function predict(index: number): void {
    const round = ROUNDS[index]!;
    const replay = new Replay(round);
    let guess: number[] = [];
    globe.turnTo(viewOf(round));
    globe.scene = roundScene(round, () => ({
      lines: replay.usual.map((usual, i) => ({
        now: usual,
        before: usual,
        isPicked: guess.includes(i),
      })),
      isBroken: round.breaks.map((_, i) => replay.isBroken(i)),
    }));
    showPrediction(panel, {
      round,
      number: index + 1,
      of: ROUNDS.length,
      usual: replay.usual,
      onChange: (next) => (guess = next),
      onCut: (final) => watch(index, replay, final),
    });
    turnPage();
  }

  function watch(index: number, replay: Replay, guess: number[]): void {
    const round = ROUNDS[index]!;
    guesses = [...guesses.slice(0, index), guess];
    saveGuesses(guesses);
    let isShown = false;

    const finishWatching = () => {
      if (isShown) return;
      isShown = true;
      replay.now = replay.end;
      const isLast = index === ROUNDS.length - 1;
      const label = isLast ? "See how you did" : "Next cut";
      showResult(panel, round, guess, { label, go: carryOn });
      turnPage();
    };

    const board = showWatch(panel, round, guess, replay.usual, finishWatching);
    const draw = roundScene(round, () => ({
      lines: replay.times.map((now, i) => ({
        now,
        before: replay.usual[i]!,
        isPicked: guess.includes(i),
      })),
      isBroken: round.breaks.map((_, i) => replay.isBroken(i)),
    }));
    globe.scene = (frame) => {
      if (!isShown) {
        replay.advance(frame.passed);
        board.update(replay.now, replay.times, replay.isBroken(0));
        if (replay.isOver) finishWatching();
      }
      draw(frame);
    };
    turnPage();
    if (wantsCalm()) finishWatching();
  }

  function finish(): void {
    globe.spin();
    globe.scene = allBreaks;
    showSummary(panel, guesses, () => {
      guesses = [];
      saveGuesses(guesses);
      goHome();
    });
    turnPage();
  }

  $("go-home").addEventListener("click", goHome);
  goHome();
}
