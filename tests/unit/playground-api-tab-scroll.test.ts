import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Playground (Chat, Compare, API, Build tabs): all tabs and the Config pane expand to
// their natural height without inner scrollbars so the outer dashboard shell owns
// vertical scrolling.

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const playgroundDir = join(root, "src", "app", "(dashboard)", "dashboard", "playground");
const apiTab = join(playgroundDir, "components", "tabs", "ApiTab.tsx");
const chatTab = join(playgroundDir, "components", "tabs", "ChatTab.tsx");
const compareTab = join(playgroundDir, "components", "tabs", "CompareTab.tsx");
const compareColumn = join(playgroundDir, "components", "CompareColumn.tsx");
const buildWizard = join(playgroundDir, "components", "tabs", "build", "BuildWizard.tsx");
const studio = join(playgroundDir, "PlaygroundStudio.tsx");
const configPane = join(playgroundDir, "components", "StudioConfigPane.tsx");

test("ApiTab, ChatTab, CompareTab, CompareColumn, and BuildWizard flow naturally without inner scrollers", () => {
  const apiSrc = readFileSync(apiTab, "utf8");
  const apiRootClass = apiSrc.match(/<div className="([^"]*space-y-5[^"]*)"/)?.[1] ?? "";
  assert.ok(apiRootClass.length > 0, "ApiTab root wrapper className should exist");
  assert.doesNotMatch(apiRootClass, /\bh-full\b/);
  assert.doesNotMatch(apiRootClass, /\boverflow-y-auto\b/);

  const chatSrc = readFileSync(chatTab, "utf8");
  assert.doesNotMatch(chatSrc, /\boverflow-y-auto\b/);
  assert.doesNotMatch(chatSrc, /space-y-4/);

  const compareSrc = readFileSync(compareTab, "utf8");
  assert.doesNotMatch(compareSrc, /\boverflow-y-auto\b/);
  assert.doesNotMatch(compareSrc, /\boverflow-x-hidden\b/);
  assert.match(compareSrc, /className="flex flex-1 flex-col"/);

  const compareColSrc = readFileSync(compareColumn, "utf8");
  assert.doesNotMatch(compareColSrc, /\boverflow-y-auto\b/);
  assert.doesNotMatch(compareColSrc, /\boverflow-hidden\b/);
  assert.doesNotMatch(compareColSrc, /\bh-full\b/);

  const buildSrc = readFileSync(buildWizard, "utf8");
  assert.doesNotMatch(buildSrc, /\boverflow-y-auto\b/);
  assert.doesNotMatch(buildSrc, /\boverflow-hidden\b/);
});

test("PlaygroundStudio removes height/overflow traps for all tabs", () => {
  const src = readFileSync(studio, "utf8");
  assert.doesNotMatch(src, /h-\[calc\(100vh-4rem\)\]/);
  assert.doesNotMatch(src, /\boverflow-y-auto\b/);
  assert.doesNotMatch(src, /\boverflow-hidden\b/);
  assert.match(src, /className="min-h-full gap-0 pb-6"/);
  assert.match(src, /className="flex min-w-0 flex-1 flex-col"/);
  assert.match(src, /<SegmentedPanel value="compare" className="flex flex-1 flex-col">/);
});

test("StudioConfigPane omits inner scroll and mobile max-height so the outer shell scrolls", () => {
  const src = readFileSync(configPane, "utf8");
  assert.doesNotMatch(src, /\boverflow-y-auto\b/);
  assert.doesNotMatch(src, /\bmax-h-\[45vh\]\b/);
});
