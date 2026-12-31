import test from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

// #22415: the real in-page lookup over a menu, with the shapes a level row may have.
const { selectGeminiThinkingLevel, GEMINI_WEB_MODE_MENU_BUTTON } =
  await import("../../open-sse/executors/gemini-web/modeSelection.ts");

interface Row {
  html: string;
  testId?: string;
  checked?: boolean;
  disabled?: boolean;
}

const HYDROGEN: Row = {
  html: "<span>Everyday help</span><span>4 Hydrogen</span>",
  testId: "bard-mode-option-hydrogen",
  checked: true,
};

/** A page over a real DOM. Only the rows of the clicked row's own group change. */
function menuPage(rows: Row[], clicks: string[] = []) {
  const { window } = new JSDOM(
    rows
      .map(
        ({ html, testId, checked, disabled }) =>
          `<div role="menuitemradio" aria-checked="${Boolean(checked)}"` +
          (testId ? ` data-test-id="${testId}"` : "") +
          (disabled ? ' aria-disabled="true"' : "") +
          `>${html}</div>`
      )
      .join(""),
    { runScripts: "outside-only" }
  );
  const { document } = window;
  return {
    waitForSelector: async () => ({ click: async () => {} }),
    click: async (selector: string) => {
      if (selector === GEMINI_WEB_MODE_MENU_BUTTON) return;
      const [css, nth] = selector.split(" >> nth=");
      const target = document.querySelectorAll(css)[Number(nth ?? 0)];
      clicks.push((target?.textContent ?? "").trim());
      if (!target) return;
      const isLevel = (row: Element) => !row.textContent?.includes("Hydrogen");
      for (const row of document.querySelectorAll('[role="menuitemradio"]')) {
        if (isLevel(row) === isLevel(target)) {
          row.setAttribute("aria-checked", String(row === target));
        }
      }
    },
    evaluate: async (expression: string) => {
      const value = window.eval(expression);
      return value == null ? value : JSON.parse(JSON.stringify(value));
    },
    waitForTimeout: async () => {},
    keyboard: { press: async () => {} },
  };
}

const levels = (
  wrap: (label: string) => Omit<Row, "checked">,
  labels = ["Low", "Medium", "High"]
) => labels.map((label, index) => ({ ...wrap(label), checked: index === 0 }));

for (const [name, rows] of Object.entries({
  "without a test id": levels((label) => ({ html: `<span>${label}</span>` })),
  "without child elements": levels((label) => ({ html: label })),
  "with one test id shared by the group": levels((label) => ({
    html: `<span>${label}</span>`,
    testId: "reasoning-level",
  })),
  "with the prefix the model rows use": levels((label) => ({
    html: `<span>${label}</span>`,
    testId: `bard-mode-option-thinking-${label.toLowerCase()}`,
  })),
  "with a non-breaking space around the label": levels((label) => ({
    html: `<span>&nbsp;${label}&nbsp;</span>`,
  })),
  "in Brazilian Portuguese": levels(
    (label) => ({ html: `<span>${label}</span>` }),
    ["Baixo", "Médio", "Alto"]
  ),
})) {
  test(`selects and confirms a level row ${name}`, async () => {
    const clicks: string[] = [];
    const result = await selectGeminiThinkingLevel(
      menuPage([HYDROGEN, ...rows], clicks),
      "high",
      50
    );
    assert.equal(result.confirmed, true, JSON.stringify(result));
    assert.equal(clicks.length, 1);
    assert.match(clicks[0], /High|Alto/);
  });
}

test("a level that is already active is confirmed without a click", async () => {
  const clicks: string[] = [];
  const rows = levels((label) => ({ html: `<span>${label}</span>` }));
  const result = await selectGeminiThinkingLevel(menuPage([HYDROGEN, ...rows], clicks), "low", 50);
  assert.equal(result.confirmed, true);
  assert.deepEqual(clicks, []);
});

test("a longer label is not taken for the level", async () => {
  const page = menuPage([HYDROGEN, { html: "<span>High demand</span>" }]);
  const result = await selectGeminiThinkingLevel(page, "high", 50);
  assert.equal(result.confirmed, false);
  assert.equal(result.reason, "mode_not_offered");
});

test("a disabled level is reported as locked", async () => {
  const page = menuPage([HYDROGEN, { html: "<span>High</span>", disabled: true }]);
  const result = await selectGeminiThinkingLevel(page, "high", 50);
  assert.equal(result.reason, "mode_locked");
});
