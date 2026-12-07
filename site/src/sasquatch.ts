// Now and then, just for fun, a sasquatch runs through the banner's trees: every 5 to 7
// minutes at random, in either direction. If the banner is scrolled away or the tab is in
// the background when one is due, it waits and runs as soon as the banner is seen again. Never for anyone whose device asks for less
// motion. "?sasquatch=1" in the address sends one across straight away, and again every
// 10 seconds, for showing students or checking.

const MIN_WAIT_MS = 5 * 60 * 1000;
const MAX_WAIT_MS = 7 * 60 * 1000;
const PREVIEW_EVERY_MS = 10 * 1000;

let bannerInView = true;
let waiting = false;

/** Runs now if someone can see the banner; otherwise as soon as they can. */
function runWhenSeen(squatch: Element): void {
  if (document.hidden || !bannerInView) {
    waiting = true;
    return;
  }
  waiting = false;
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
  const banner = document.querySelector(".hero");
  if (banner !== null && "IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      bannerInView = entries.some((entry) => entry.isIntersecting);
      if (bannerInView && waiting) window.setTimeout(() => runWhenSeen(squatch), 600);
    }).observe(banner);
  }
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && waiting) window.setTimeout(() => runWhenSeen(squatch), 600);
  });
  squatch.addEventListener("animationend", (event) => {
    if ((event as AnimationEvent).animationName === "squatch-cross") squatch.classList.remove("run");
  });
  if (new URLSearchParams(location.search).get("sasquatch") === "1") {
    window.setTimeout(() => runWhenSeen(squatch), 1000);
    window.setInterval(() => runWhenSeen(squatch), PREVIEW_EVERY_MS);
    return;
  }
  const next = (): void => {
    const wait = MIN_WAIT_MS + Math.random() * (MAX_WAIT_MS - MIN_WAIT_MS);
    window.setTimeout(() => {
      runWhenSeen(squatch);
      next();
    }, wait);
  };
  next();
}
