import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Playground (Chat, API, Build tabs): these tabs and the Config pane expand to their
// natural height without inner scrollbars so the outer dashboard shell owns vertical
// scrolling, while Compare stays viewport-bounded for independent column scrollbars.

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const playgroundDir = join(root, "src", "app", "(dashboard)", "dashboard", "playground");
const apiTab = join(playgroundDir, "components", "tabs", "ApiTab.tsx");
const chatTab = join(playgroundDir, "components", "tabs", "ChatTab.tsx");
const buildWizard = join(playgroundDir, "components", "tabs", "build", "BuildWizard.tsx");
const studio = join(playgroundDir, "PlaygroundStudio.tsx");
const configPane = join(playgroundDir, "components", "StudioConfigPane.tsx");

test("ApiTab, ChatTab, and BuildWizard flow naturally without inner scrollers", () => {
  const apiSrc = readFileSync(apiTab, "utf8");
  const apiRootClass = apiSrc.match(/<div className="([^"]*space-y-5[^"]*)"/)?.[1] ?? "";
  assert.ok(apiRootClass.length > 0, "ApiTab root wrapper className should exist");
  assert.doesNotMatch(apiRootClass, /\bh-full\b/);
  assert.doesNotMatch(apiRootClass, /\boverflow-y-auto\b/);

  const chatSrc = readFileSync(chatTab, "utf8");
  assert.doesNotMatch(chatSrc, /\boverflow-y-auto\b/);
  assert.doesNotMatch(chatSrc, /space-y-4/);

  const buildSrc = readFileSync(buildWizard, "utf8");
  assert.doesNotMatch(buildSrc, /\boverflow-y-auto\b/);
  assert.doesNotMatch(buildSrc, /\boverflow-hidden\b/);
});

test("PlaygroundStudio removes height/overflow traps for Chat/API/Build and passes flowScroll", () => {
  const src = readFileSync(studio, "utf8");
  assert.match(src, /const isFlowScrollTab = effectiveTab !== "compare";/);
  assert.match(src, /flowScroll=\{isFlowScrollTab\}/);
  assert.match(src, /isFlowScrollTab \? "min-h-full gap-0 pb-6"/);
  assert.match(src, /isFlowScrollTab\s*\?\s*"flex min-w-0 flex-1 flex-col"/);
});

test("StudioConfigPane drops inner scroll and mobile max-height when flowScroll is enabled", () => {
  const src = readFileSync(configPane, "utf8");
  assert.match(src, /flowScroll\?: boolean;/);
  const flowBranch = src.match(/flowScroll\s*\?\s*"([^"]+)"\s*:\s*"([^"]+)"/)?.[1] ?? "";
  assert.ok(flowBranch.length > 0, "StudioConfigPane flowScroll branch should exist");
  assert.doesNotMatch(flowBranch, /\boverflow-y-auto\b/);
  assert.doesNotMatch(flowBranch, /\bmax-h-\[45vh\]\b/);
});
