// The banner's real weather (CLAUDE.md, the second exception): one request to Open-Meteo
// for the current conditions at a fixed spot near Port Gamble, WA. Nothing about the player
// is sent. The answer is kept for 30 minutes and only picks the look of the sky. With no
// internet or no answer, the sky simply stays as it is.

export type Weather = "clear" | "cloudy" | "fog" | "rain" | "snow";

const KINDS: readonly Weather[] = ["clear", "cloudy", "fog", "rain", "snow"];
const PLACE = { latitude: 47.854, longitude: -122.584 };
const FORECAST_URL =
  `https://api.open-meteo.com/v1/forecast?latitude=${PLACE.latitude}` +
  `&longitude=${PLACE.longitude}&current=weather_code`;
/** Kept in sync with the reader in index.html, which uses it before the page draws. */
export const WEATHER_KEY = "site.weather.v1";
const KEEP_FOR_MS = 30 * 60 * 1000;
const GIVE_UP_AFTER_MS = 8000;

/** The international weather codes Open-Meteo reports, grouped into the banner's five looks. */
export function weatherFromCode(code: number): Weather {
  if (code === 45 || code === 48) return "fog";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95) return "rain";
  if (code === 2 || code === 3) return "cloudy";
  return "clear";
}

function isWeather(value: unknown): value is Weather {
  return typeof value === "string" && (KINDS as readonly string[]).includes(value);
}

function saved(): Weather | null {
  try {
    const stored = JSON.parse(localStorage.getItem(WEATHER_KEY) ?? "null") as
      | { at?: unknown; weather?: unknown }
      | null;
    if (stored === null || typeof stored.at !== "number" || !isWeather(stored.weather)) return null;
    if (Date.now() - stored.at > KEEP_FOR_MS || stored.at > Date.now()) return null;
    return stored.weather;
  } catch {
    return null;
  }
}

function keep(weather: Weather): void {
  try {
    localStorage.setItem(WEATHER_KEY, JSON.stringify({ at: Date.now(), weather }));
  } catch {
    // Storage full or blocked: the sky still changes, it just asks again next visit.
  }
}

function show(weather: Weather): void {
  document.documentElement.setAttribute("data-weather", weather);
}

async function fetchWeather(): Promise<Weather | null> {
  const stop = new AbortController();
  const timer = window.setTimeout(() => stop.abort(), GIVE_UP_AFTER_MS);
  try {
    // No cookies, no referrer: the request carries nothing but the place.
    const response = await fetch(FORECAST_URL, {
      signal: stop.signal,
      credentials: "omit",
      referrerPolicy: "no-referrer",
    });
    if (!response.ok) return null;
    const body = (await response.json()) as { current?: { weather_code?: unknown } };
    const code = body.current?.weather_code;
    return typeof code === "number" && Number.isFinite(code) ? weatherFromCode(code) : null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

/** Shows Kitsap's current weather in the banner, unless "?weather=" forces a look. */
export function showRealWeather(): void {
  if (new URLSearchParams(location.search).has("weather")) return;
  const known = saved();
  if (known !== null) {
    show(known);
    return;
  }
  void fetchWeather().then((weather) => {
    if (weather === null) return;
    keep(weather);
    show(weather);
  });
}
