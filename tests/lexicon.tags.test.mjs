import { test } from "node:test";
import assert from "node:assert/strict";
import { closestTag, knownTags, readChapters } from "../tools/lexicon-cli/lib.mjs";
import { parseTags } from "../tools/lexicon-cli/sheet-schema.mjs";

test("a capitalised tag still names its chapter", () => {
  assert.deepEqual(parseTags("CH-4"), ["ch-4"]);
  assert.ok(knownTags().includes("ch-4"));
});

test("a tag with stray spaces still names its chapter", () => {
  assert.deepEqual(parseTags("  ch-4  , ch-6 "), ["ch-4", "ch-6"]);
});

test("the same tag typed two ways is stored once", () => {
  assert.deepEqual(parseTags("CH-4 , ch-4"), ["ch-4"]);
});

test("a mistyped tag is not a chapter, and the one meant is suggested", () => {
  const tags = knownTags();
  assert.ok(!tags.includes("ch-11"), "a typo must not pass as a chapter");
  assert.equal(closestTag("ch-11", tags), "ch-1.1");
});

test("a tag nothing like a chapter is left unguessed", () => {
  assert.equal(closestTag("household", knownTags()), null);
});

// Tags are lowercased on the way in, so a capital in the list could never be matched.
test("every chapter in tags.json is written the way a tidied tag would be", () => {
  for (const chapter of readChapters()) {
    assert.deepEqual(parseTags(chapter.tag), [chapter.tag], `chapter "${chapter.tag}"`);
    assert.ok(chapter.label, `chapter "${chapter.tag}" has no label`);
    assert.equal(typeof chapter.order, "number", `chapter "${chapter.tag}" has no order`);
  }
});

// The game feedback phrases share the word list but are not a chapter to study.
test("the feedback tag is accepted on words but hidden from the chapter list", () => {
  assert.ok(knownTags().includes("feedback"));
  const feedback = readChapters().find((chapter) => chapter.tag === "feedback");
  assert.equal(feedback?.hidden, true);
});

// Grammar and Useful Phrases are separate sections of the site.
test("every chapter a learner can choose belongs to a known section", async () => {
  const { readFile } = await import("node:fs/promises");
  const file = JSON.parse(await readFile(new URL("../lexicon/tags.json", import.meta.url), "utf8"));
  const ids = new Set(file.sections.map((section) => section.id));
  assert.ok(ids.has("grammar") && ids.has("phrases"));
  for (const chapter of file.chapters) {
    if (chapter.hidden === true) continue;
    assert.ok(ids.has(chapter.section), `${chapter.tag} has no known section`);
  }
});

// The home page's five areas, in the maintainer's order (Dec 10, 2026: Language Nests
// moved up under Frequent Words), all on the page.
test("the five areas are live and in the maintainer's order", async () => {
  const { readFile } = await import("node:fs/promises");
  const file = JSON.parse(await readFile(new URL("../lexicon/tags.json", import.meta.url), "utf8"));
  const order = [...file.sections].sort((a, b) => a.order - b.order).map((section) => section.id);
  assert.deepEqual(order, ["phrases", "frequent-words", "nests", "grammar", "sounds"]);
  for (const id of order) {
    assert.equal(file.sections.find((section) => section.id === id).live, true);
  }
});
