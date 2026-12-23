/**
 * #22961: the Gemini Web model menu can label the 4 Neon option with a
 * non-breaking space (U+00A0, e.g. "4\u00A0Neon"). The in-page sublabel match
 * used `.trim() === args.sublabel`, which does not collapse internal whitespace,
 * so an available, already-selected option failed closed as `mode_not_offered`.
 *
 * These tests drive the real in-page matcher against a JSDOM menu and prove the
 * safety checks (aria-checked, locked/upsell, missing option) still fail closed.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

const { selectGeminiModel, findMenuOptionInPage, GEMINI_WEB_MODE_MENU_BUTTON } =
  await import("../../open-sse/executors/gemini-web/modeSelection.ts");
const { toInPageExpression } = await import("../../open-sse/executors/gemini-web/domReply.ts");

const NEON_ASCII = "4 Neon";
const NEON_NBSP = "4\u00A0Neon";
const HYDROGEN_ASCII = "4 Hydrogen";
const MENU_SELECTOR = '[role="menuitemradio"][data-test-id^="bard-mode-option-"]';

interface MenuOption {
  sublabel: string;
  testId: string;
  checked?: boolean;
  disabled?: boolean;
}

function menuHtml(options: readonly MenuOption[]): string {
  const items = options
    .map((o) => {
      const attrs =
        `role="menuitemradio" data-test-id="${o.testId}"` +
        ` aria-checked="${o.checked ? "true" : "false"}"` +
        (o.disabled ? ' aria-disabled="true"' : "");
      return (
        `<gem-menu-item ${attrs}>` +
        `<div class="mode-title">Localized title</div>` +
        `<span class="mode-sublabel">${o.sublabel}</span>` +
        `</gem-menu-item>`
      );
    })
    .join("");
  return (
    `<body><button data-test-id="bard-mode-menu-button">mode</button>` +
    `<gem-menu>${items}</gem-menu></body>`
  );
}

/** Fake page whose evaluate runs the real in-page expression against a JSDOM menu. */
function domMenuPage(html: string, calls: string[] = [], opts: { keepUnchecked?: boolean } = {}) {
  const dom = new JSDOM(html, { runScripts: "outside-only" });
  const { window } = dom;
  const document = window.document;
  return {
    waitForSelector: async (selector: string) =>
      selector === GEMINI_WEB_MODE_MENU_BUTTON ? { click: async () => {} } : null,
    click: async (selector: string) => {
      calls.push(`click ${selector}`);
      const testId = /^\[data-test-id="(.+)"\]$/.exec(selector)?.[1];
      if (!testId || testId === "bard-mode-menu-button") return;
      const target = document.querySelector(`[data-test-id="${testId}"]`);
      if (!target) return;
      const locked = /upsell/i.test(testId) || target.getAttribute("aria-disabled") === "true";
      if (locked || opts.keepUnchecked) return;
      for (const item of Array.from(document.querySelectorAll('[role="menuitemradio"]'))) {
        item.setAttribute("aria-checked", item === target ? "true" : "false");
      }
    },
    evaluate: async (expression: string) => window.eval(expression),
    waitForTimeout: async () => {},
    keyboard: { press: async (key: string) => void calls.push(`press ${key}`) },
  };
}

test("#22961: findMenuOptionInPage matches an ASCII-space and a U+00A0 sublabel", () => {
  for (const sublabel of [NEON_ASCII, NEON_NBSP]) {
    const dom = new JSDOM(
      menuHtml([{ sublabel, testId: "bard-mode-option-neon", checked: true }]),
      { runScripts: "outside-only" }
    );
    // JSON round-trip mirrors Playwright's page.evaluate serialization across realms.
    const state = JSON.parse(
      JSON.stringify(
        dom.window.eval(
          toInPageExpression(findMenuOptionInPage, {
            selector: MENU_SELECTOR,
            sublabel: NEON_ASCII,
          })
        )
      )
    );
    assert.deepEqual(
      state,
      { testId: "bard-mode-option-neon", checked: true, locked: false },
      sublabel
    );
  }
});

test("#22961: whitespace normalization does not drop spaces or match a shorter prefix", () => {
  const cases = [
    { menuLabel: "4Neon", expected: NEON_ASCII },
    { menuLabel: "4 Hydrogen Thinking", expected: "4 Hydrogen" },
  ];
  for (const { menuLabel, expected } of cases) {
    const dom = new JSDOM(
      menuHtml([{ sublabel: menuLabel, testId: "bard-mode-option-other", checked: true }]),
      { runScripts: "outside-only" }
    );
    const state = dom.window.eval(
      toInPageExpression(findMenuOptionInPage, { selector: MENU_SELECTOR, sublabel: expected })
    );
    assert.equal(state, null, menuLabel);
  }
});

test("#22961: an already-selected 4 Neon option labeled with a non-breaking space is confirmed", async () => {
  const calls: string[] = [];
  const page = domMenuPage(
    menuHtml([
      { sublabel: HYDROGEN_ASCII, testId: "bard-mode-option-hydrogen", checked: false },
      { sublabel: NEON_NBSP, testId: "bard-mode-option-neon", checked: true },
    ]),
    calls
  );
  const r = await selectGeminiModel(page, "gemini-4-neon", 200);
  assert.equal(r.confirmed, true);
  assert.deepEqual(calls, [`click ${GEMINI_WEB_MODE_MENU_BUTTON}`, "press Escape"]);
});

test("#22961: an unselected 4 Neon option is clicked and verified for ASCII and U+00A0 labels", async () => {
  for (const sublabel of [NEON_ASCII, NEON_NBSP]) {
    const calls: string[] = [];
    const page = domMenuPage(
      menuHtml([
        { sublabel: HYDROGEN_ASCII, testId: "bard-mode-option-hydrogen", checked: true },
        { sublabel, testId: "bard-mode-option-neon", checked: false },
      ]),
      calls
    );
    const r = await selectGeminiModel(page, "gemini-4-neon", 200);
    assert.equal(r.confirmed, true, sublabel);
    assert.ok(calls.includes('click [data-test-id="bard-mode-option-neon"]'), sublabel);
  }
});

test("#22961: a locked (upsell) 4 Neon option is still rejected as mode_locked", async () => {
  for (const sublabel of [NEON_ASCII, NEON_NBSP]) {
    const page = domMenuPage(
      menuHtml([
        { sublabel, testId: "bard-mode-option-upsell_MODE_CATEGORY_ULTRA", checked: false },
      ])
    );
    const r = await selectGeminiModel(page, "gemini-4-neon", 200);
    assert.deepEqual([r.confirmed, r.reason], [false, "mode_locked"], sublabel);
  }
});

test("#22961: a model missing from the menu still fails closed as mode_not_offered", async () => {
  const page = domMenuPage(
    menuHtml([
      { sublabel: HYDROGEN_ASCII, testId: "bard-mode-option-hydrogen", checked: true },
      { sublabel: NEON_NBSP, testId: "bard-mode-option-neon", checked: false },
    ])
  );
  const r = await selectGeminiModel(page, "gemini-4-carbon", 200);
  assert.deepEqual([r.confirmed, r.reason], [false, "mode_not_offered"]);
});

test("#22961: aria-checked stays required — an option that stays unchecked is not confirmed", async () => {
  const calls: string[] = [];
  const page = domMenuPage(
    menuHtml([{ sublabel: NEON_NBSP, testId: "bard-mode-option-neon", checked: false }]),
    calls,
    { keepUnchecked: true }
  );
  const r = await selectGeminiModel(page, "gemini-4-neon", 200);
  assert.deepEqual([r.confirmed, r.reason], [false, "indicator_mismatch"]);
  assert.ok(calls.includes('click [data-test-id="bard-mode-option-neon"]'));
});
