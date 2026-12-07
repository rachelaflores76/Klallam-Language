// Now and then, just for fun, a sasquatch runs through the banner's trees: every 5 to 7
// minutes at random, in either direction. Never for anyone whose device asks for less
// motion. "?sasquatch=1" in the address sends one across straight away, and again every
// 10 seconds, for showing students or checking.

const MIN_WAIT_MS = 5 * 60 * 1000;
const MAX_WAIT_MS = 7 * 60 * 1000;
const PREVIEW_EVERY_MS = 10 * 1000;

function run(squatch: Element): void {
  if (document.hidden) return;
  squatch.classList.remove("run", "leftward");
  // Reading layout restarts the animation if a run was somehow still going.
  void (squatch as SVGGElement).getBBox();
  if (Math.random() < 0.5) squatch.classList.add("leftward");
  squatch.classList.add("run");
}

export function startSasquatch(): void {
  const squatch = document.querySelector(".scene .sasquatch");
  if (squatch === null) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  squatch.addEventListener("animationend", (event) => {
    if ((event as AnimationEvent).animationName === "squatch-cross") squatch.classList.remove("run");
  });
  if (new URLSearchParams(location.search).get("sasquatch") === "1") {
    window.setTimeout(() => run(squatch), 1000);
    window.setInterval(() => run(squatch), PREVIEW_EVERY_MS);
    return;
  }
  const next = (): void => {
    const wait = MIN_WAIT_MS + Math.random() * (MAX_WAIT_MS - MIN_WAIT_MS);
    window.setTimeout(() => {
      run(squatch);
      next();
    }, wait);
  };
  next();
}
