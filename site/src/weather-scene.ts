// Draws the rain or snow in the banner. The look is chosen by the data-weather attribute
// on the page (set in index.html, then by src/weather.ts); this only adds the drops and
// flakes once, and the styles decide which of them show.

const SVG = "http://www.w3.org/2000/svg";
const DROPS = 90;
const FLAKES = 70;

/** The same scatter every visit, so the scene never jumps between reloads. */
function scatter(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648;
    return state / 2147483648;
  };
}

export function drawPrecipitation(): void {
  const layer = document.querySelector(".scene .precip");
  if (layer === null || layer.childElementCount > 0) return;
  const next = scatter(7);
  const rain = document.createElementNS(SVG, "g");
  rain.setAttribute("class", "rain");
  for (let i = 0; i < DROPS; i += 1) {
    const x = Math.round(next() * 1500 - 30);
    const y = Math.round(next() * 420 - 380);
    const length = 14 + Math.round(next() * 12);
    const drop = document.createElementNS(SVG, "line");
    drop.setAttribute("x1", String(x));
    drop.setAttribute("y1", String(y));
    drop.setAttribute("x2", String(x - 4));
    drop.setAttribute("y2", String(y + length));
    drop.setAttribute("style", `animation-delay:-${(next() * 0.9).toFixed(2)}s`);
    rain.append(drop);
  }
  const snow = document.createElementNS(SVG, "g");
  snow.setAttribute("class", "snowfall");
  for (let i = 0; i < FLAKES; i += 1) {
    const flake = document.createElementNS(SVG, "circle");
    flake.setAttribute("cx", String(Math.round(next() * 1440)));
    flake.setAttribute("cy", String(Math.round(next() * 420)));
    flake.setAttribute("r", (1.6 + next() * 2.6).toFixed(1));
    const duration = 8 + next() * 6;
    flake.setAttribute(
      "style",
      `animation-duration:${duration.toFixed(1)}s;animation-delay:-${(next() * duration).toFixed(1)}s`
    );
    snow.append(flake);
  }
  layer.append(rain, snow);
}
