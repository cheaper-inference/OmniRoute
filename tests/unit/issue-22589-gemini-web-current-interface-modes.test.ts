/**
 * #22589: the current Gemini Web interface offers the model modes
 * "Auto", "Helium", "Neon" and "Carbon" instead of the older labels
 * "4 Hydrogen", "4 Neon" and "4 Carbon". Requesting `gweb/gemini-4-neon`
 * against that menu failed closed as `mode_not_offered` even though Neon was
 * available and already active.
 *
 * These tests drive the real in-page matcher and `selectGeminiModel` against a
 * JSDOM menu shaped like the current menu (category line, "New" badge,
 * thinking-level radios) and the legacy menu, proving both label sets select
 * the same model and locked, unrelated or missing options still fail closed.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

const { selectGeminiModel, findMenuOptionInPage, GEMINI_WEB_MODEL_MODES } =
  await import("../../open-sse/executors/gemini-web/modeSelection.ts");
const { toInPageExpression } = await import("../../open-sse/executors/gemini-web/domReply.ts");
const { gemini_webProvider } =
  await import("../../open-sse/config/providers/registry/gemini/web/index.ts");
const { resolveResponseTimeoutMs } =
  await import("../../open-sse/executors/gemini-web/browserErrors.ts");

const MENU_BUTTON = '[data-test-id="bard-mode-menu-button"]';
const MENU_SELECTOR = '[role="menuitemradio"][data-test-id^="bard-mode-option-"]';

interface MenuItemSpec {
  name: string;
  testId: string;
  /** Inner HTML; defaults to a plain model-name leaf. */
  html?: string;
  checked?: boolean;
  disabled?: boolean;
}

function menuHtml(items: readonly MenuItemSpec[]): string {
  const options = items
    .map((item) => {
      const attrs = [
        'role="menuitemradio"',
        `aria-checked="${item.checked ? "true" : "false"}"`,
        `data-name="${item.name}"`,
        `data-test-id="${item.testId}"`,
        item.disabled ? 'aria-disabled="true"' : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `<gem-menu-item ${attrs}>${item.html || `<span>${item.name}</span>`}</gem-menu-item>`;
    })
    .join("");
  return (
    `<body><button data-test-id="bard-mode-menu-button">Neon</button>` +
    `<gem-menu>${options}</gem-menu></body>`
  );
}

function newMenuPage(
  items: readonly MenuItemSpec[],
  options: { keepUnchecked?: boolean; calls?: string[] } = {}
) {
  const dom = new JSDOM(menuHtml(items), { runScripts: "outside-only" });
  const { window } = dom;
  const { document } = window;
  const calls = options.calls || [];
  for (const item of Array.from(document.querySelectorAll<HTMLElement>('[role="menuitemradio"]'))) {
    item.addEventListener("click", () => {
      if (item.getAttribute("aria-disabled") === "true" || options.keepUnchecked) return;
      calls.push(`option-click ${item.getAttribute("data-name")}`);
      for (const other of Array.from(
        document.querySelectorAll<HTMLElement>('[role="menuitemradio"]')
      )) {
        other.setAttribute("aria-checked", other === item ? "true" : "false");
      }
    });
  }
  return {
    calls,
    waitForSelector: async (selector: string) =>
      selector === MENU_BUTTON ? { click: async () => {} } : null,
    click: async (selector: string) => {
      calls.push(`click ${selector}`);
      const match = /^\[data-test-id="(.+)"\]$/.exec(selector);
      if (!match) return;
      const target = document.querySelector<HTMLElement>(`[data-test-id="${match[1]}"]`);
      if (target) target.dispatchEvent(new window.MouseEvent("click", { bubbles: true }));
    },
    evaluate: async (expression: string) => window.eval(expression),
    waitForTimeout: async () => {},
    keyboard: {
      press: async (key: string) => {
        calls.push(`press ${key}`);
      },
    },
  };
}

const CURRENT_MENU: MenuItemSpec[] = [
  { name: "Auto", testId: "bard-mode-option-auto", html: "<span>Auto</span>" },
  {
    name: "Helium",
    testId: "bard-mode-option-helium",
    html: "<div><span>Everyday help</span><span>New</span></div><div><span>Helium</span></div>",
  },
  {
    name: "Neon",
    testId: "bard-mode-option-neon",
    html: "<div><span>Deeper analysis</span></div><div><span>Neon</span></div>",
    checked: true,
  },
  {
    name: "Carbon",
    testId: "bard-mode-option-carbon",
    html: "<span>Carbon</span>",
    disabled: true,
  },
  // Thinking-level rows live in the same menu and must never be mistaken for a model.
  { name: "Low", testId: "bard-mode-option-thinking-low", html: "<span>Low</span>" },
  { name: "Medium", testId: "bard-mode-option-thinking-medium", html: "<span>Medium</span>" },
  { name: "High", testId: "bard-mode-option-thinking-high", html: "<span>High</span>" },
];

function findInDom(html: string, args: { selector: string; sublabel: string; aliases?: string[] }) {
  const dom = new JSDOM(html, { runScripts: "outside-only" });
  const state = dom.window.eval(toInPageExpression(findMenuOptionInPage, args));
  return state === null ? null : JSON.parse(JSON.stringify(state));
}

test("#22589: current-interface catalog adds Auto and Helium and keeps Neon/Carbon mapped", () => {
  const ids = gemini_webProvider.models.map((model) => model.id);
  for (const id of ["gemini-auto", "gemini-4-helium", "gemini-4-neon", "gemini-4-carbon"]) {
    assert.ok(ids.includes(id), `catalog must advertise ${id}`);
    assert.ok(GEMINI_WEB_MODEL_MODES[id], `${id} must have a UI mode descriptor`);
  }
});

test("#22589: Auto mode keeps the long Gemini 4 response timeout", () => {
  assert.equal(
    resolveResponseTimeoutMs("gemini-auto", {}),
    resolveResponseTimeoutMs("gemini-4-neon", {})
  );
  assert.ok(
    resolveResponseTimeoutMs("gemini-4-helium", {}) > resolveResponseTimeoutMs("gemini-3.1-pro", {})
  );
});

test("#22589: an unchecked Neon option rendered with the new label is clicked and verified", async () => {
  const items = CURRENT_MENU.map((item) =>
    item.name === "Neon" ? { ...item, checked: false } : item
  );
  const page = newMenuPage(items);
  const result = await selectGeminiModel(page, "gemini-4-neon", 200);
  assert.equal(result.confirmed, true);
  assert.equal(result.reason, undefined);
  assert.ok(page.calls.includes('click [data-test-id="bard-mode-option-neon"]'));
});

test("#22589: the already-active Neon option on the new interface is confirmed without clicking it", async () => {
  const page = newMenuPage(CURRENT_MENU);
  const result = await selectGeminiModel(page, "gemini-4-neon", 200);
  assert.equal(result.confirmed, true);
  assert.equal(
    page.calls.some((call) => call.startsWith("option-click")),
    false
  );
});

test("#22589: locked Carbon on the new interface still fails closed as mode_locked", async () => {
  const page = newMenuPage(CURRENT_MENU);
  const result = await selectGeminiModel(page, "gemini-4-carbon", 200);
  assert.deepEqual([result.confirmed, result.reason], [false, "mode_locked"]);
  assert.equal(
    page.calls.some((call) => call.startsWith("option-click")),
    false
  );
});

test("#22589: Helium and Auto are selectable on the current interface", async () => {
  for (const [modelId, label, testId] of [
    ["gemini-4-helium", "Helium", "bard-mode-option-helium"],
    ["gemini-auto", "Auto", "bard-mode-option-auto"],
  ] as const) {
    const page = newMenuPage(
      CURRENT_MENU.map((item) =>
        item.name === "Neon" || item.name === label ? { ...item, checked: false } : item
      )
    );
    const result = await selectGeminiModel(page, modelId, 200);
    assert.equal(result.confirmed, true, modelId);
    assert.ok(page.calls.includes(`click [data-test-id="${testId}"]`));
  }
});

test("#22589: legacy gemini-4-hydrogen is refused on the new interface instead of answering as Helium", async () => {
  const page = newMenuPage(
    CURRENT_MENU.map((item) => (item.name === "Neon" ? { ...item, checked: false } : item))
  );
  const result = await selectGeminiModel(page, "gemini-4-hydrogen", 200);
  assert.deepEqual([result.confirmed, result.reason], [false, "mode_not_offered"]);
  assert.equal(
    page.calls.some((call) => call.startsWith("option-click")),
    false
  );
});

test("#22589: legacy menu labels still select the same models", async () => {
  const page = newMenuPage([
    { name: "4 Hydrogen", testId: "bard-mode-option-hydrogen", checked: true },
    { name: "4 Neon", testId: "bard-mode-option-neon" },
    { name: "4 Carbon", testId: "bard-mode-option-upsell_MODE_CATEGORY_ULTRA" },
  ]);
  const neon = await selectGeminiModel(page, "gemini-4-neon", 200);
  assert.equal(neon.confirmed, true);
  assert.ok(page.calls.includes('click [data-test-id="bard-mode-option-neon"]'));
  const legacy = await selectGeminiModel(
    newMenuPage([
      { name: "4 Hydrogen", testId: "bard-mode-option-hydrogen", checked: true },
      { name: "4 Neon", testId: "bard-mode-option-neon" },
    ]),
    "gemini-4-hydrogen",
    200
  );
  assert.equal(legacy.confirmed, true);
});

test("#22589: Auto matches its non-localized sublabel next to a localized title", async () => {
  const page = newMenuPage([
    { name: "Neon", testId: "bard-mode-option-neon", checked: true },
    {
      name: "Auto",
      testId: "bard-mode-option-auto",
      html: '<span class="mode-title">Automático</span><span class="mode-sublabel">Auto</span>',
    },
  ]);
  const result = await selectGeminiModel(page, "gemini-auto", 200);
  assert.equal(result.confirmed, true);
  assert.ok(page.calls.includes('click [data-test-id="bard-mode-option-auto"]'));
});

test("#22589: an unconfirmed new-interface selection fails closed as indicator_mismatch", async () => {
  const page = newMenuPage(
    CURRENT_MENU.map((item) => (item.name === "Neon" ? { ...item, checked: false } : item)),
    { keepUnchecked: true }
  );
  const result = await selectGeminiModel(page, "gemini-4-neon", 200);
  assert.deepEqual([result.confirmed, result.reason], [false, "indicator_mismatch"]);
});

test("#22589: exact label matching rejects thinking-level and longer labels", () => {
  const cases: {
    label: string;
    args: { selector: string; sublabel: string; aliases?: string[] };
  }[] = [
    {
      label: "Neon Medium",
      args: { selector: MENU_SELECTOR, sublabel: "Neon", aliases: ["4 Neon"] },
    },
    {
      label: "Neon High",
      args: { selector: MENU_SELECTOR, sublabel: "Neon", aliases: ["4 Neon"] },
    },
    {
      label: "4 Hydrogen Thinking",
      args: { selector: MENU_SELECTOR, sublabel: "4 Hydrogen", aliases: ["Helium"] },
    },
    {
      label: "Helium 2",
      args: { selector: MENU_SELECTOR, sublabel: "Helium", aliases: ["4 Helium", "Heli"] },
    },
  ];
  for (const { label, args } of cases) {
    const html = menuHtml([{ name: label, testId: "bard-mode-option-other", checked: true }]);
    assert.equal(findInDom(html, args), null, label);
  }
});

test("#22589: mixed-inline and multiline longer labels never match a shorter alias", () => {
  const cases: {
    label: string;
    html: string;
    args: { selector: string; sublabel: string; aliases?: string[] };
  }[] = [
    {
      label: "inline Neon Thinking",
      html: "<div>Neon <span>Thinking</span></div>",
      args: { selector: MENU_SELECTOR, sublabel: "Neon", aliases: ["4 Neon"] },
    },
    {
      label: "multiline Neon Thinking",
      html: "<span>Neon\nThinking</span>",
      args: { selector: MENU_SELECTOR, sublabel: "Neon", aliases: ["4 Neon"] },
    },
    {
      label: "inline 4 Hydrogen Thinking",
      html: "<div>4 Hydrogen <span>Thinking</span></div>",
      args: { selector: MENU_SELECTOR, sublabel: "4 Hydrogen", aliases: ["Hydrogen", "Helium"] },
    },
    {
      label: "multiline 4 Hydrogen Thinking",
      html: "<span>4 Hydrogen\nThinking</span>",
      args: { selector: MENU_SELECTOR, sublabel: "4 Hydrogen", aliases: ["Hydrogen", "Helium"] },
    },
  ];
  for (const { label, html, args } of cases) {
    const menu = menuHtml([
      { name: label, testId: "bard-mode-option-longer", html, checked: true },
    ]);
    assert.equal(findInDom(menu, args), null, label);
  }
});

test("#22589: category and New-badge leaves beside the model label still match", () => {
  const html = menuHtml([
    {
      name: "Helium",
      testId: "bard-mode-option-helium",
      html: "<div><span>Everyday help</span><span>New</span></div><div><span>Helium</span></div>",
      checked: true,
    },
  ]);
  assert.deepEqual(
    findInDom(html, {
      selector: MENU_SELECTOR,
      sublabel: "4 Helium",
      aliases: ["Helium", "Heli"],
    }),
    { testId: "bard-mode-option-helium", checked: true, locked: false }
  );
});

test("#22589: Heli and transitional 4 Helium labels select Helium only for gemini-4-helium", async () => {
  for (const label of ["Heli", "4 Helium"]) {
    const items = [
      { name: "Neon", testId: "bard-mode-option-neon", checked: true },
      { name: label, testId: "bard-mode-option-helium" },
    ];
    const page = newMenuPage(items);
    const helium = await selectGeminiModel(page, "gemini-4-helium", 200);
    assert.equal(helium.confirmed, true, label);
    assert.ok(page.calls.includes('click [data-test-id="bard-mode-option-helium"]'));

    const hydrogenPage = newMenuPage(items);
    const hydrogen = await selectGeminiModel(hydrogenPage, "gemini-4-hydrogen", 200);
    assert.deepEqual([hydrogen.confirmed, hydrogen.reason], [false, "mode_not_offered"], label);
    assert.equal(
      hydrogenPage.calls.some((call) => call.startsWith("option-click")),
      false,
      label
    );
  }
});

test("#22589: unrelated menu items and non-aria-checked states are not accepted", () => {
  const html = `<body><div role="menu">
    <div role="menuitem" aria-checked="true"><span>Neon</span></div>
    <div role="menuitemradio" data-test-id="other-menu-auto" aria-checked="true"><span>Auto</span></div>
    <div role="menuitemradio" data-test-id="bard-mode-option-neon" aria-checked="false" aria-selected="true" data-state="checked"><span>Neon</span></div>
  </div></body>`;
  assert.equal(findInDom(html, { selector: MENU_SELECTOR, sublabel: "Auto" }), null);
  assert.deepEqual(
    findInDom(html, { selector: MENU_SELECTOR, sublabel: "4 Neon", aliases: ["Neon"] }),
    { testId: "bard-mode-option-neon", checked: false, locked: false }
  );
});
