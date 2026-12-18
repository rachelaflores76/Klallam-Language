import {
  FEEDBACK_TAG,
  getChapters,
  getSections,
  getWordById,
  getWords,
  type Chapter,
  type Section,
  type LexiconEntry,
} from "@klallam/lexicon";
import {
  ensureKlallamFont,
  getPoints,
  placeGame,
  playRecording,
  recordingUrl,
  GAME_FINISHED_EVENT,
} from "@klallam/game-kit";
import pronunciation from "./pronunciation.json";
import { startSasquatch } from "./sasquatch";
import { showRealWeather } from "./weather";
import { drawPrecipitation } from "./weather-scene";
import "./style.css";

// Loaded before anything shows a word, so no Klallam is ever drawn in a fallback font.
void ensureKlallamFont();

const score = document.querySelector("#total-score");

function showPoints(): void {
  if (score !== null) score.textContent = String(getPoints());
}

showPoints();
drawPrecipitation();
showRealWeather();
startSasquatch();

interface Decoration {
  color: string;
  icon: string;
}

// Colour and icon are decoration, not lexicon data. A chapter with no entry here still
// shows; it just shows plainly.
const DECORATION: Record<string, Decoration> = {
  "ch-1.1": { color: "blue", icon: "\u{1F3C3}" },
  "ch-1.2": { color: "green", icon: "\u{1F91D}" },
  "ch-4": { color: "teal", icon: "\u{1F3E0}" },
  "ch-6": { color: "orange", icon: "\u2728" },
  pronouns: { color: "purple", icon: "\u{1F64B}" },
  // Useful Phrases.
  greetings: { color: "blue", icon: "\u{1F44B}" },
  "how-are-you": { color: "green", icon: "\u{1F60A}" },
  pleasantries: { color: "teal", icon: "\u{1F64F}" },
  affection: { color: "orange", icon: "\u2764\uFE0F" },
  commands: { color: "purple", icon: "\u{1F4E3}" },
  questions: { color: "blue", icon: "\u2753" },
  responses: { color: "green", icon: "\u{1F4AC}" },
  children: { color: "teal", icon: "\u{1F9D2}" },
  pets: { color: "orange", icon: "\u{1F436}" },
  mealtime: { color: "purple", icon: "\u{1F37D}\uFE0F" },
  teens: { color: "blue", icon: "\u{1F3A7}" },
  technology: { color: "green", icon: "\u{1F4F1}" },
  spouse: { color: "teal", icon: "\u{1F491}" },
  "playing-games": { color: "orange", icon: "\u{1F3B2}" },
  holidays: { color: "teal", icon: "\u{1F384}" },
  "land-animals": { color: "green", icon: "\u{1F43B}" },
  // Frequent Words categories, coming soon until their word lists are ready.
  transportation: { color: "blue", icon: "\u{1F6F6}" },
  location: { color: "teal", icon: "\u{1F4CD}" },
  clothing: { color: "purple", icon: "\u{1F455}" },
  color: { color: "orange", icon: "\u{1F3A8}" },
  people: { color: "green", icon: "\u{1F465}" },
  job: { color: "blue", icon: "\u{1F6E0}\uFE0F" },
  society: { color: "teal", icon: "\u{1F3D8}\uFE0F" },
  art: { color: "purple", icon: "\u{1F58C}\uFE0F" },
  beverages: { color: "orange", icon: "\u{1F964}" },
  food: { color: "green", icon: "\u{1F35E}" },
  home: { color: "blue", icon: "\u{1F3E0}" },
  electronics: { color: "teal", icon: "\u{1F4BB}" },
  body: { color: "purple", icon: "\u{1F590}\uFE0F" },
  nature: { color: "green", icon: "\u{1F332}" },
  materials: { color: "orange", icon: "\u{1FAB5}" },
  "math-measurements": { color: "blue", icon: "\u{1F4CF}" },
  "misc-nouns": { color: "teal", icon: "\u{1F4E6}" },
  directions: { color: "purple", icon: "\u{1F9ED}" },
  seasons: { color: "orange", icon: "\u{1F342}" },
  numbers: { color: "green", icon: "\u{1F522}" },
  months: { color: "blue", icon: "\u{1F4C5}" },
  "days-of-the-week": { color: "teal", icon: "\u{1F5D3}\uFE0F" },
  time: { color: "purple", icon: "\u{23F0}" },
  verbs: { color: "orange", icon: "\u{1F3C3}" },
  adjectives: { color: "green", icon: "\u{2728}" },
  "pronoun-words": { color: "blue", icon: "\u{1F449}" },
  "letter-names": { color: "purple", icon: "\u{1F521}" },
  "listening-quiz": { color: "teal", icon: "\u{1F442}" },
  "nest-domains": { color: "green", icon: "\u{1F3E1}" },
  "nest-resources": { color: "orange", icon: "\u{1F4DA}" },
  "birds-water-animals": { color: "blue", icon: "\u{1F985}" },
};

interface GameTab {
  id: string;
  label: string;
  icon: string;
  /** The words the site hands this game for the chosen chapter, by lexicon id. */
  wordsToHand: (chapter: Chapter) => string[];
  /** Downloaded only when the game is chosen, which is what registers its tag. */
  load: () => Promise<unknown>;
  /** Fewer words than this and the game says "coming soon" instead of starting. */
  minWords?: number;
  /** The sections this game appears in. Leave out for every section. */
  sections?: string[];
  /** A picture game: offered only in chapters where every word has a picture. */
  pictures?: boolean;
}

/**
 * FishyBird shows up to 4 fish per word and Memory Flip's smallest board is 4 pairs, so
 * both need at least 4 recorded words before they can play properly.
 */
const MIN_SPOKEN_WORDS = 4;

/** The games offered for a chapter: those that appear in the chapter's section. */
function gamesFor(chapter: Chapter): GameTab[] {
  const section = chapter.section ?? "grammar";
  const words = getWords().filter((entry) => entry.tags.includes(chapter.tag));
  const allPictured = words.length > 0 && words.every((entry) => entry.image !== null);
  return GAMES.filter(
    (game) =>
      (game.sections === undefined || game.sections.includes(section)) &&
      (game.pictures !== true || allPictured)
  );
}

const GAMES: GameTab[] = [
  {
    id: "fishybird",
    label: "FishyBird",
    icon: "\u{1F41F}",
    // Says every word out loud, so it is given only words that can be spoken: every
    // playable word in the chosen chapter's section.
    wordsToHand: (chapter) => spokenWordIds(chapter),
    load: () => import("@klallam/fishybird"),
    minWords: MIN_SPOKEN_WORDS,
    // Whole phrases do not fit on the fish, so Useful Phrases leaves it out (Dec 2026).
    sections: ["grammar"],
  },
  {
    id: "flashcards",
    label: "Flashcards",
    icon: "\u{1F4C7}",
    wordsToHand: (chapter) => chapterWordIds(chapter),
    load: () => import("@klallam/flashcards"),
  },
  {
    id: "quiz",
    label: "Quiz",
    icon: "\u2753",
    wordsToHand: (chapter) => chapterWordIds(chapter),
    load: () => import("@klallam/quiz"),
  },
  {
    id: "matching",
    label: "Match",
    icon: "\u{1F517}",
    wordsToHand: (chapter) => chapterWordIds(chapter),
    load: () => import("@klallam/matching"),
  },
  {
    id: "memoryflip",
    label: "Memory Flip",
    icon: "\u{1F0CF}",
    // Plays each Klallam card's recording, so like FishyBird it is given only words that
    // can be spoken, from every chapter in the section (the maintainer's choice, Nov 2026).
    // In Animals the pairs are pictures, so every animal plays, recorded or not.
    wordsToHand: (chapter) =>
      chapter.section === "frequent-words" ? chapterWordIds(chapter) : spokenWordIds(chapter),
    load: () => import("@klallam/memoryflip"),
    minWords: MIN_SPOKEN_WORDS,
  },
  {
    id: "buildphrase",
    label: "Build the Phrase",
    icon: "\u{1F9E9}",
    wordsToHand: (chapter) => chapterWordIds(chapter),
    load: () => import("@klallam/buildphrase"),
    // Made for whole phrases (Dec 2026).
    sections: ["phrases"],
  },
  {
    id: "phraserain",
    label: "Phrase Rain",
    icon: "\u{1F327}\uFE0F",
    wordsToHand: (chapter) => chapterWordIds(chapter),
    load: () => import("@klallam/phraserain"),
    // An arcade game made for whole phrases (Dec 2026).
    sections: ["phrases"],
  },
  {
    id: "picturematch",
    label: "Picture Match",
    icon: "\u{1F5BC}\uFE0F",
    wordsToHand: (chapter) => chapterWordIds(chapter),
    load: () => import("@klallam/picturematch"),
    minWords: 4,
    // A picture game, for the chapters whose words have pictures (Animals, Dec 2026).
    pictures: true,
    sections: ["frequent-words"],
  },
  {
    id: "picturerain",
    label: "Picture Rain",
    icon: "\u{1F43E}",
    wordsToHand: (chapter) => chapterWordIds(chapter),
    // Picture Rain is Phrase Rain showing the picture instead of the English.
    load: () => import("@klallam/phraserain"),
    minWords: 3,
    pictures: true,
    sections: ["frequent-words"],
  },
  {
    id: "animalparade",
    label: "Animal Parade",
    icon: "\u{1F3AA}",
    wordsToHand: (chapter) => chapterWordIds(chapter),
    load: () => import("@klallam/animalparade"),
    minWords: 3,
    pictures: true,
    sections: ["frequent-words"],
  },
  {
    id: "listenup",
    label: "Listen Up!",
    icon: "\u{1F442}",
    // Every word in the chapter: recorded ones are asked, any can be a wrong choice.
    // The game itself says "coming soon" until a chapter has enough recordings.
    wordsToHand: (chapter) => chapterWordIds(chapter),
    load: () => import("@klallam/listenup"),
  },
  {
    id: "faceoff",
    label: "Face-Off (2 players)",
    icon: "\u{1F93C}",
    // Two players on one smart board; any chapter with four or more meanings.
    wordsToHand: (chapter) => chapterWordIds(chapter),
    load: () => import("@klallam/faceoff"),
    minWords: 4,
  },
  {
    id: "wordlist",
    label: "Words",
    icon: "\u{1F4D6}",
    wordsToHand: (chapter) => chapterWordIds(chapter),
    load: () => import("@klallam/wordlist"),
  },
];

const sectionsBox = document.querySelector("#sections");
const panel = document.querySelector("#game-area");
const panelIcon = document.querySelector("#g-icon");
const panelBadge = document.querySelector("#g-badge");
const panelTabs = document.querySelector("#g-tabs");
const panelBody = document.querySelector("#g-body");
const guide = document.querySelector("#pg");
const guideTitle = document.querySelector("#pg-title");
const phrases = document.querySelector("#phr");
const phrasesTitle = document.querySelector("#phr-title");

/** A planned chapter that is not ready yet: its name and "Coming soon", and nothing to open. */
function comingSoonCard(chapter: Chapter): HTMLElement {
  const card = document.createElement("div");
  card.className = "scard soon";
  card.dataset["chapter"] = chapter.tag;
  const icon = DECORATION[chapter.tag]?.icon;
  if (icon !== undefined) {
    const glyph = document.createElement("span");
    glyph.className = "s-emoji";
    glyph.textContent = icon;
    card.append(glyph);
  }
  const name = document.createElement("span");
  name.className = "s-name";
  name.textContent = chapter.label;
  const soon = document.createElement("span");
  soon.className = "s-count";
  soon.textContent = "Coming soon";
  card.append(name, soon);
  return card;
}

function chapterCard(chapter: Chapter): HTMLElement {
  if (chapter.comingSoon === true) return comingSoonCard(chapter);
  const decoration = DECORATION[chapter.tag];
  const count = getWords({ tags: [chapter.tag] }).length;

  const card = document.createElement("button");
  card.type = "button";
  card.className = decoration === undefined ? "scard" : `scard ${decoration.color}`;
  card.dataset["chapter"] = chapter.tag;

  if (decoration !== undefined) {
    const icon = document.createElement("span");
    icon.className = "s-emoji";
    icon.textContent = decoration.icon;
    card.append(icon);
  }

  const name = document.createElement("span");
  name.className = "s-name";
  name.textContent = chapter.label;

  const words = document.createElement("span");
  words.className = "s-count";
  words.textContent = count === 1 ? "1 word" : `${count} words`;

  card.append(name, words);
  card.addEventListener("click", () => {
    history.pushState(null, "", addressFor(chapter.tag, null));
    showChapter(chapter, true);
  });
  return card;
}

function message(text: string): HTMLElement {
  const note = document.createElement("p");
  note.className = "panel-note";
  note.textContent = text;
  return note;
}

function addressFor(chapterTag: string | null, gameId: string | null): string {
  const params = new URLSearchParams();
  if (chapterTag !== null) params.set("chapter", chapterTag);
  if (gameId !== null) params.set("game", gameId);
  // A preview of a section that is not live yet survives moving around the page.
  const preview = new URLSearchParams(location.search).get("preview");
  if (preview !== null) params.set("preview", preview);
  const query = params.toString();
  return query === "" ? location.pathname : `${location.pathname}?${query}`;
}

function closePanel(): void {
  for (const card of document.querySelectorAll(".scard")) card.classList.remove("active");
  panel?.classList.remove("visible");
  panelTabs?.replaceChildren();
  // Empties the panel, which is also what stops a game that was running in it.
  panelBody?.replaceChildren();
}

function showChapter(chapter: Chapter, scroll: boolean): void {
  if (panel === null || panelTabs === null || panelBody === null) return;
  const decoration = DECORATION[chapter.tag];

  for (const card of document.querySelectorAll(".scard")) {
    card.classList.toggle("active", card.getAttribute("data-chapter") === chapter.tag);
  }

  if (panelIcon !== null) panelIcon.textContent = decoration?.icon ?? "";
  if (panelBadge !== null) {
    panelBadge.className =
      decoration === undefined ? "subj-badge" : `subj-badge sb-${decoration.color}`;
    panelBadge.textContent = chapter.label;
  }

  // The games open directly under the section the chapter belongs to.
  const home = document.querySelector(`.section-block[data-section="${chapter.section ?? ""}"]`);
  if (home !== null && panel.parentElement !== home) {
    panelBody.replaceChildren();
    home.append(panel);
  }

  panelTabs.replaceChildren(...gamesFor(chapter).map((game) => gameTab(game, chapter)));
  panelBody.replaceChildren(message("Choose a game to start."));
  panel.classList.add("visible");
  if (scroll) panel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function gameTab(game: GameTab, chapter: Chapter): HTMLElement {
  const tab = document.createElement("button");
  tab.type = "button";
  tab.className = "gtab";
  tab.dataset["game"] = game.id;
  tab.textContent = `${game.icon} ${game.label}`;
  tab.addEventListener("click", () => {
    history.pushState(null, "", addressFor(chapter.tag, game.id));
    void showGame(game, chapter);
  });
  return tab;
}

async function showGame(game: GameTab, chapter: Chapter): Promise<void> {
  if (panelTabs === null || panelBody === null) return;
  const decoration = DECORATION[chapter.tag];

  for (const tab of panelTabs.querySelectorAll(".gtab")) {
    const active = tab.getAttribute("data-game") === game.id;
    tab.className =
      active && decoration !== undefined ? `gtab active ${decoration.color}` : "gtab";
  }

  const words = game.wordsToHand(chapter);
  if (words.length === 0 || words.length < (game.minWords ?? 1)) {
    // FishyBird and Memory Flip need recordings, which a new section may not have yet.
    panelBody.replaceChildren(
      message(`${game.label} is coming soon here: it needs more recorded words first.`)
    );
    return;
  }

  panelBody.replaceChildren(message(`Loading ${game.label}...`));
  try {
    await game.load();
    panelBody.replaceChildren(placeGame(game.id, words));
  } catch (error) {
    console.error(`${game.label} did not start:`, error);
    panelBody.replaceChildren(message(`${game.label} could not be started.`));
  }
}

/**
 * The sections a word belongs to: every section of its chapters, so a word in both a
 * Grammar and a Useful Phrases chapter counts for both. A word in no chapter is Grammar's.
 */
function sectionsOf(entry: LexiconEntry): Set<string> {
  const found = new Set<string>();
  for (const tag of entry.tags) {
    const section = getChapters().find((item) => item.tag === tag)?.section;
    if (section !== undefined) found.add(section);
  }
  if (found.size === 0) found.add(DEFAULT_SECTION);
  return found;
}

const DEFAULT_SECTION = "grammar";

/**
 * Words with a recording, which are the only ones a game may say out loud, from the
 * chosen chapter's section only, so Grammar and Useful Phrases stay separate.
 */
function spokenWordIds(chapter: Chapter): string[] {
  const section = chapter.section ?? DEFAULT_SECTION;
  // The feedback phrases ("Darn", "Good job") have recordings but are not words to learn.
  return getWords({ requireAudio: true, includeNeedsReview: false, excludeTags: [FEEDBACK_TAG] })
    .filter((entry) => sectionsOf(entry).has(section))
    .map((entry) => entry.id);
}

/** Every word tagged with the chapter. Being flagged for review does not hide a word. */
function chapterWordIds(chapter: Chapter): string[] {
  return getWords({ tags: [chapter.tag] }).map((entry) => entry.id);
}

/** One card of the pronunciation guide. The Klallam itself lives in the lexicon. */
interface GuideCard {
  symbolIds: string[];
  description: string;
  exampleId: string;
}

const GUIDE = (pronunciation as { cards: GuideCard[] }).cards;

function guideCard(card: GuideCard): HTMLElement | null {
  const found = card.symbolIds
    .map((id) => getWordById(id))
    .filter((entry): entry is LexiconEntry => entry !== undefined);

  // A card whose sounds are not in the lexicon yet simply does not appear.
  if (found.length === 0) return null;

  const element = document.createElement("div");
  element.className = "pc";

  const symbols = document.createElement("div");
  symbols.className = "ps";
  symbols.textContent = found.map((entry) => entry.klallam).join(" ");

  const description = document.createElement("div");
  description.className = "pd";
  description.textContent = card.description;

  element.append(symbols, description);

  const example = getWordById(card.exampleId);
  if (example !== undefined) {
    const line = document.createElement("div");
    line.className = "pe";

    const word = document.createElement("span");
    word.className = "pe-kl";
    word.textContent = example.klallam;

    const gloss = document.createElement("span");
    gloss.textContent = `= ${example.english}`;

    line.append(word, gloss);

    // Most words have no recording yet, so the button only shows where there is one.
    if (recordingUrl(example) !== null) {
      const play = document.createElement("button");
      play.type = "button";
      play.className = "p-play";
      play.textContent = "\u{1F50A}";
      play.setAttribute("aria-label", `Play the recording of "${example.english}"`);
      play.addEventListener("click", () => {
        playRecording(example);
      });
      line.append(play);
    }

    element.append(line);
  }

  return element;
}

/** The guide stays out of the way entirely until the sounds are in the lexicon. */
function showGuide(): void {
  const cards = GUIDE.map(guideCard).filter((card): card is HTMLElement => card !== null);
  guide?.replaceChildren(...cards);
  const empty = cards.length === 0;
  if (guide instanceof HTMLElement) guide.hidden = empty;
  if (guideTitle instanceof HTMLElement) guideTitle.hidden = empty;
}

/** The order the Game Phrases guide lists them in: praise first, then "Darn". */
const PHRASE_ORDER = ["correct", "good-job", "very-good", "very-good-job", "darn"];

/**
 * The phrases FishyBird says, read from the lexicon exactly as entered in lexicon.xlsx.
 * Only text nodes are used, so no Klallam mark is ever reinterpreted.
 */
function phraseCard(entry: LexiconEntry): HTMLElement {
  const card = document.createElement("div");
  card.className = "pc phrase";

  const klallam = document.createElement("div");
  klallam.className = "ps";
  klallam.textContent = entry.klallam;

  const english = document.createElement("div");
  english.className = "pd";
  english.textContent = entry.english;

  card.append(klallam, english);

  if (recordingUrl(entry) !== null) {
    const play = document.createElement("button");
    play.type = "button";
    play.className = "p-play";
    play.textContent = "\u{1F50A}";
    play.setAttribute("aria-label", `Play "${entry.english}"`);
    play.addEventListener("click", () => {
      playRecording(entry);
    });
    card.append(play);
  }
  return card;
}

/** Hidden entirely until the phrases are in the lexicon. */
function showPhrases(): void {
  const rank = (entry: LexiconEntry) => {
    const at = PHRASE_ORDER.indexOf(entry.id);
    return at === -1 ? PHRASE_ORDER.length : at;
  };
  const found = getWords({ tags: [FEEDBACK_TAG] }).sort((a, b) => rank(a) - rank(b));
  phrases?.replaceChildren(...found.map(phraseCard));
  const empty = found.length === 0;
  if (phrases instanceof HTMLElement) phrases.hidden = empty;
  if (phrasesTitle instanceof HTMLElement) phrasesTitle.hidden = empty;
}

const SECTION_ICONS: Record<string, string> = {
  phrases: "\u{1F4AC}",
  "frequent-words": "\u{1F43E}",
  grammar: "\u{1F4D8}",
  sounds: "\u{1F524}",
  nests: "\u{1FAB9}",
};

/**
 * Sections visitors can see. One that is not live yet shows only on a preview address,
 * such as "?preview=phrases", so the maintainer can look before it goes live.
 */
function visibleSections(): Section[] {
  const preview = new URLSearchParams(location.search).get("preview");
  return getSections().filter((section) => section.live || section.id === preview);
}

/** A line under each area's tile on the home page. */
const SECTION_BLURBS: Record<string, string> = {
  phrases: "Everyday things to say",
  "frequent-words": "Animals, food, colors and more",
  grammar: "How Klallam words fit together",
  sounds: "Letters and the sounds they make",
  nests: "Practice in everyday places",
};

const SECTION_TILE_COLOURS = ["orange", "green", "blue", "purple", "teal"];

/** One big tile per area at the top of the page; it jumps down to that area. */
function areaTile(section: Section, index: number): HTMLElement {
  const tile = document.createElement("a");
  tile.className = `area-tile ${SECTION_TILE_COLOURS[index % SECTION_TILE_COLOURS.length] ?? "blue"}`;
  tile.href = `#area-${section.id}`;
  const icon = document.createElement("span");
  icon.className = "area-icon";
  icon.textContent = SECTION_ICONS[section.id] ?? "";
  const name = document.createElement("span");
  name.className = "area-name";
  name.textContent = section.label;
  const blurb = document.createElement("span");
  blurb.className = "area-blurb";
  // Alphabet & Sounds has its guides to read even before any of its chapters open.
  const ready =
    section.id === "sounds" || getChapters(section.id).some((chapter) => chapter.comingSoon !== true);
  blurb.textContent = ready ? (SECTION_BLURBS[section.id] ?? "") : "Coming soon";
  tile.append(icon, name, blurb);
  tile.addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelector(`#area-${section.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  return tile;
}

function sectionBlock(section: Section): HTMLElement {
  const block = document.createElement("section");
  block.className = "section-block";
  block.id = `area-${section.id}`;
  block.dataset["section"] = section.id;

  const title = document.createElement("h2");
  title.className = "sec-title";
  title.textContent = `${SECTION_ICONS[section.id] ?? ""} ${section.label}`.trim();
  block.append(title);

  if (!section.live) {
    block.append(message("Preview: visitors cannot see this section until it goes live."));
  }

  const chapters = getChapters(section.id);
  if (chapters.length === 0) {
    block.append(message("Chapters coming soon."));
    return block;
  }

  const lead = document.createElement("p");
  lead.className = "section-lead";
  lead.textContent = chapters.some((chapter) => chapter.comingSoon !== true)
    ? "Choose a chapter to study"
    : "Coming soon";
  const grid = document.createElement("div");
  grid.className = "subject-grid";
  grid.replaceChildren(...chapters.map(chapterCard));
  block.append(lead, grid);
  // Alphabet & Sounds holds the Pronunciation Quick Guide and the Game Phrases guide.
  if (section.id === "sounds") {
    block.append(...[guideTitle, guide, phrasesTitle, phrases].filter((node): node is Element => node !== null));
  }
  return block;
}

/** The address is what says which chapter and game are open, so back and reload work. */
function showWhatTheAddressAsksFor(scroll: boolean): void {
  const params = new URLSearchParams(location.search);
  const chapter = visibleSections()
    .flatMap((section) => getChapters(section.id))
    .find((item) => item.tag === params.get("chapter") && item.comingSoon !== true);
  if (chapter === undefined) {
    closePanel();
    return;
  }
  showChapter(chapter, scroll);
  const game = gamesFor(chapter).find((item) => item.id === params.get("game"));
  if (game !== undefined) void showGame(game, chapter);
}

document.querySelector("#area-tiles")?.replaceChildren(...visibleSections().map(areaTile));
sectionsBox?.replaceChildren(...visibleSections().map(sectionBlock));
showGuide();
showPhrases();
// A game awards its points as a round ends, which is when the header can catch up.
panelBody?.addEventListener(GAME_FINISHED_EVENT, showPoints);
window.addEventListener("popstate", () => showWhatTheAddressAsksFor(false));
showWhatTheAddressAsksFor(true);
