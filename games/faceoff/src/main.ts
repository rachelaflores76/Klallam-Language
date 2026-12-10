import {
  button,
  confettiAt,
  element,
  fitText,
  funStyles,
  oneWordPerMeaning,
  picture,
  pictureUrl,
  registerGame,
  shuffle,
  voices,
} from "@klallam/game-kit";
import type { LexiconEntry } from "@klallam/lexicon";
import styles from "./style.css?inline";

// Klallam Face-Off (Dec 10, 2026): two players on one shared screen, made for a classroom
// smart board (CLAUDE.md allows two players on one screen, nothing networked). The screen
// splits in two; both sides get the same Klallam choices, shuffled differently; the first
// to tap the right one wins the point. A wrong tap freezes that side for a moment.

const CHOICES = 4;
const WINNING_SCORE = 10;
const FREEZE_MS = 1200;
const PAUSE_AFTER_POINT = 1500;
/** If nobody gets it, the answer is shown and play moves on. */
const QUESTION_TIME_MS = 15000;

interface Side {
  name: string;
  colour: "left" | "right";
  score: number;
  frozen: boolean;
  panel: HTMLElement;
  scoreText: HTMLElement;
  choices: HTMLElement;
}

registerGame({
  id: "faceoff",
  name: "Klallam Face-Off",
  icon: "\u{1F93C}",
  layout: "panel",
  start(context) {
    const sheet = document.createElement("style");
    sheet.textContent = styles;
    const body = element("div", "faceoff");
    context.root.append(sheet, funStyles(), body);

    const words = oneWordPerMeaning(context.words());
    if (words.length < CHOICES) {
      body.append(element("p", "empty", "Klallam Face-Off needs at least four words in this chapter."));
      return;
    }
    // Chapters whose words all have pictures (Animals) show the picture; others the English.
    const pictures = words.every((entry) => pictureUrl(entry) !== null);

    const voice = voices(context);
    const timers = new Set<number>();
    const wait = (run: () => void, ms: number): number => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        run();
      }, ms);
      timers.add(id);
      return id;
    };
    const stopAll = (): void => {
      for (const id of timers) window.clearTimeout(id);
      timers.clear();
    };

    function fullScreenButton(): HTMLButtonElement {
      const full = button("full", "\u26F6 Full screen");
      full.addEventListener("click", () => {
        if (document.fullscreenElement !== null) void document.exitFullscreen();
        else void (body as HTMLElement).requestFullscreen?.().catch(() => undefined);
      });
      return full;
    }

    function showStart(): void {
      const go = button("go", "Start the Face-Off!");
      go.addEventListener("click", play);
      const notice = element("div", "notice");
      notice.append(
        element("div", "notice-icon", "\u{1F4FA}"),
        element(
          "p",
          "notice-text",
          "Made for a classroom smart board. Two players stand side by side and play at the same time on one screen."
        ),
        element(
          "p",
          "notice-small",
          "Player 1 uses the left side, Player 2 the right. On a phone or a small screen, it is hard to play."
        )
      );
      body.replaceChildren(
        element("h2", "title", "Klallam Face-Off"),
        notice,
        element(
          "p",
          "lead",
          pictures
            ? `An animal appears in the middle. Be the first to tap its Klallam word on your side! A wrong tap freezes you for a moment. First to ${WINNING_SCORE} wins.`
            : `An English word appears in the middle. Be the first to tap its Klallam word on your side! A wrong tap freezes you for a moment. First to ${WINNING_SCORE} wins.`
        ),
        go,
        element("div", "start-buttons")
      );
      body.querySelector(".start-buttons")?.append(voice.soundButton(), fullScreenButton());
    }

    function makeSide(name: string, colour: "left" | "right"): Side {
      const panel = element("div", `side ${colour}`);
      const scoreText = element("div", "score", "0");
      const choices = element("div", "choices");
      panel.append(element("div", "player", name), scoreText, choices);
      return { name, colour, score: 0, frozen: false, panel, scoreText, choices };
    }

    function play(): void {
      stopAll();
      const left = makeSide("Player 1", "left");
      const right = makeSide("Player 2", "right");
      const middle = element("div", "middle");
      const arena = element("div", "arena");
      arena.append(left.panel, middle, right.panel);
      const bar = element("div", "bar");
      bar.append(voice.soundButton(), fullScreenButton());
      body.replaceChildren(bar, arena);

      let deck = shuffle(words);
      let questionTimer = 0;

      function nextQuestion(): void {
        if (deck.length === 0) deck = shuffle(words);
        const goal = deck.pop() as LexiconEntry;
        const others = shuffle(words.filter((entry) => entry !== goal)).slice(0, CHOICES - 1);
        const prompt = element("div", "prompt");
        const url = pictureUrl(goal);
        if (pictures && url !== null) prompt.append(picture(url, goal.english, "prompt-pic"));
        else prompt.append(element("span", "english", goal.english));
        middle.replaceChildren(element("div", "vs", "VS"), prompt, element("div", "answer"));
        let over = false;

        function finishQuestion(winner: Side | null): void {
          over = true;
          window.clearTimeout(questionTimer);
          timers.delete(questionTimer);
          const answer = middle.querySelector(".answer");
          if (answer instanceof HTMLElement) {
            // Built as text, never markup, so no Klallam mark can be lost to HTML parsing.
            answer.textContent = goal.klallam;
            answer.classList.add("shown");
          }
          for (const side of [left, right]) {
            for (const choice of side.choices.querySelectorAll<HTMLButtonElement>(".choice")) {
              choice.disabled = true;
              if (choice.dataset["word"] === goal.id) choice.classList.add(side === winner ? "won" : "answer");
            }
          }
          if (winner !== null) {
            winner.score += 1;
            winner.scoreText.textContent = String(winner.score);
            winner.scoreText.classList.remove("pop");
            void winner.scoreText.offsetWidth;
            winner.scoreText.classList.add("pop");
            context.awardPoints(1);
            voice.praise();
            const won = winner.choices.querySelector<HTMLElement>(".won");
            if (won !== null) confettiAt(body, won, 24, 90);
            if (winner.score >= WINNING_SCORE) {
              wait(() => champion(winner, winner === left ? right : left), PAUSE_AFTER_POINT);
              return;
            }
          }
          wait(nextQuestion, PAUSE_AFTER_POINT);
        }

        for (const side of [left, right]) {
          side.frozen = false;
          side.panel.classList.remove("frozen");
          const buttons = shuffle([goal, ...others]).map((entry) => {
            const choice = button("choice", entry.klallam);
            choice.dataset["word"] = entry.id;
            // pointerdown, not click: on a smart board two hands touch at once, and each
            // touch must count on its own side straight away.
            choice.addEventListener("pointerdown", (event) => {
              event.preventDefault();
              if (over || side.frozen || choice.disabled) return;
              if (entry === goal) {
                finishQuestion(side);
                return;
              }
              choice.disabled = true;
              choice.classList.add("wrong", "shake");
              side.frozen = true;
              side.panel.classList.add("frozen");
              voice.darn();
              wait(() => {
                side.frozen = false;
                side.panel.classList.remove("frozen");
              }, FREEZE_MS);
            });
            return choice;
          });
          side.choices.replaceChildren(...buttons);
          for (const choice of buttons) fitText(choice);
        }
        questionTimer = wait(() => {
          if (!over) finishQuestion(null);
        }, QUESTION_TIME_MS);
      }

      nextQuestion();
    }

    function champion(winner: Side, loser: Side): void {
      stopAll();
      context.finish({ score: winner.score, outOf: WINNING_SCORE });
      const again = button("go", "Rematch!");
      again.addEventListener("click", play);
      const done = element("div", `done ${winner.colour}`);
      done.append(
        element("div", "trophy", "\u{1F3C6}"),
        element("h2", "", `${winner.name} wins!`),
        element("p", "", `${winner.score} to ${loser.score}. Great game, both of you!`),
        again
      );
      body.replaceChildren(done);
      for (let i = 0; i < 4; i += 1) wait(() => confettiAt(body, done, 40, 180), i * 250);
    }

    showStart();
    return stopAll;
  },
});
