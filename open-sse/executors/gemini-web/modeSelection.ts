/**
 * Per-model Gemini Web UI mode selection + verification (#13381, Option B).
 *
 * Before this module, `GeminiWebExecutor.execute()` read the `model` field
 * only AFTER Gemini had already answered — purely to stamp the OpenAI-shaped
 * response, never to influence what was actually typed/clicked in the
 * browser (../gemini-web.ts). Every advertised `gweb/<model>` alias ran the
 * identical automation, so the response `model` field was a caller-supplied
 * label, not an observed fact.
 *
 * This module gives the executor a real selection step: for each advertised
 * model (and for the Extended Thinking control, #13381 follow-up comment
 * 2026-09-11), it tries the corresponding UI control, then READS BACK the
 * active-mode indicator to confirm the switch actually took effect before
 * the caller is allowed to proceed. Every advertised model requires a
 * confirmed switch: there is no "default" mode that is assumed active, because
 * an account's active mode varies (the #21116 reporter's is Hydrogen, whose
 * menu has no "3.1 Pro"), and assuming it would answer under the wrong label.
 *
 * ⚠️ SELECTOR SET IS UNVALIDATED. Every CSS selector below is a best-effort
 * guess at Gemini's current DOM, not a value confirmed against a live
 * account — this checkout has no live Gemini session and no way to inspect
 * Google's current markup (which also changes without notice). That is fine
 * BY DESIGN: `selectGeminiUiMode()` never trusts an unconfirmed guess. If a
 * selector is wrong — the likely outcome until the mandatory live smoke in
 * the PR is run and these values are corrected against the real DOM — the
 * toggle/indicator lookup simply fails, the read-back does not confirm the
 * requested mode, and the caller gets a clear 400
 * (`unsupported_control_for_provider`) instead of a response silently
 * labeled with a model/mode that never actually ran — the exact dishonesty
 * #13381 reported. Update the selectors only after inspecting the real DOM
 * on a live account, never from guesswork.
 */

import {
  GEMINI_WEB_ARGON_MODEL,
  isGeminiWebArgonEnabled,
} from "../../config/providers/registry/gemini/web/index.ts";
import { isGeminiSignedOutInPage, toInPageExpression } from "./domReply.ts";

/** Reasons `selectGeminiUiMode`/`selectGeminiModel` can fail closed. */
export type GeminiModeSelectionFailureReason =
  | "control_not_found"
  | "indicator_not_found"
  | "indicator_mismatch"
  | "unknown_model"
  | "mode_not_offered"
  | "mode_locked"
  | "signed_out";

export interface GeminiWebModeDescriptor {
  /** The advertised `gweb/<model>` id, or a synthetic label for non-model controls. */
  readonly id: string;
  /** UNVALIDATED — opens/activates the control for this mode. */
  readonly toggleSelector?: string;
  /** UNVALIDATED — element whose text proves which mode is now active. */
  readonly activeIndicatorSelector?: string;
  /** Text the active-mode indicator must contain once the switch is confirmed. */
  readonly expectedIndicatorPattern?: RegExp;
  /**
   * Model-menu selection (#21116): the non-localized sublabel of the option in
   * the mode menu (e.g. "4 Hydrogen"); matched with internal whitespace normalized
   * (U+00A0 non-breaking spaces collapse to a single space). When set, the menu
   * path is used instead of the toggle/indicator selectors above.
   */
  readonly menuSublabel?: string;
  /**
   * Other exact labels the current Gemini interface uses for the same menu
   * option (#22589). The interface now renders the codenames without the
   * numbered prefix ("Neon", "Carbon") where older builds rendered "4 Neon",
   * "4 Carbon". Helium is a different model from Hydrogen, never an alias of it.
   * Matched exactly (whitespace-normalized, case-insensitive) — never as a
   * substring or prefix of another option.
   */
  readonly menuAliases?: readonly string[];
}

/**
 * Model menu, checked live 2026-11-24 (consumer Pro account, pt-BR UI):
 *   button[data-test-id="bard-mode-menu-button"]           opens the menu
 *   gem-menu-item[role="menuitemradio"][data-test-id^="bard-mode-option-"]
 *     title (localized, e.g. "Ajuda no dia a dia") + sublabel ("4 Hydrogen")
 *     aria-checked="true" on the active option
 *     data-test-id contains "upsell" or aria-disabled="true" when locked
 * The current Gemini interface (#22589) lists "Auto", "Helium", "Neon" and
 * "Carbon". "Neon" and "Carbon" are the older "4 Neon" and "4 Carbon", and
 * `menuAliases` matches either label. "Helium" is not the older "4 Hydrogen":
 * it is a different model with its own id.
 */
export const GEMINI_WEB_MODE_MENU_BUTTON = '[data-test-id="bard-mode-menu-button"]';
const GEMINI_WEB_MODE_OPTION = '[role="menuitemradio"][data-test-id^="bard-mode-option-"]';

/**
 * Model -> Gemini UI mode map for the `gweb/<model>` ids advertised by
 * `open-sse/config/providers/registry/gemini/web/index.ts` (gemini-4-argon only
 * when OMNIROUTE_GEMINI_WEB_ARGON_ENABLED is on, #16573). Keep the two
 * catalogs in sync: an advertised model with no entry here fails closed as
 * `unknown_model` (see `resolveGeminiModelMode`), which is the intended,
 * honest behavior for a model this module cannot yet select.
 */
export const GEMINI_WEB_MODEL_MODES: Readonly<Record<string, GeminiWebModeDescriptor>> = {
  // Sublabels (not localized): "4 Hydrogen", "4 Hydrogen Thinking" and "3.1 Pro" are the
  // ones PGSCOM saw on a live account (#20842, 2026-11-20, Spanish UI); "4 Neon" and
  // "4 Carbon" come from the #21116 account (pt-BR). The current interface (#22589,
  // 2026-12) renders the codenames without the "4 " prefix ("Neon", "Helium", "Carbon")
  // and adds "Auto"; the aliases keep an advertised model selectable on either build.
  // A mode the menu lacks or locks still fails closed.
  "gemini-3.1-pro": { id: "gemini-3.1-pro", menuSublabel: "3.1 Pro" },
  "gemini-auto": { id: "gemini-auto", menuSublabel: "Auto" },
  "gemini-4-helium": {
    id: "gemini-4-helium",
    menuSublabel: "Helium",
    menuAliases: ["4 Helium", "Heli"],
  },
  "gemini-4-hydrogen": {
    id: "gemini-4-hydrogen",
    menuSublabel: "4 Hydrogen",
    menuAliases: ["Hydrogen"],
  },
  "gemini-4-hydrogen-thinking": {
    id: "gemini-4-hydrogen-thinking",
    menuSublabel: "4 Hydrogen Thinking",
  },
  "gemini-4-neon": { id: "gemini-4-neon", menuSublabel: "4 Neon", menuAliases: ["Neon"] },
  "gemini-4-carbon": {
    id: "gemini-4-carbon",
    menuSublabel: "4 Carbon",
    menuAliases: ["Carbon"],
  },
  "gemini-4-argon": {
    id: "gemini-4-argon",

    toggleSelector:
      '[data-test-id="bard-mode-menu-button"], button[aria-haspopup="menu"][aria-label*="model" i]',
    activeIndicatorSelector:
      '[data-test-id="bard-mode-menu-button"] .mode-title, [data-test-id="bard-mode-menu-button"]',
    expectedIndicatorPattern: /\b(argon|gemini\s*4)\b/i,
  },
  "gemini-3.7-flash": {
    id: "gemini-3.7-flash",

    toggleSelector:
      '[data-test-id="bard-mode-menu-button"], button[aria-haspopup="menu"][aria-label*="model" i]',
    activeIndicatorSelector:
      '[data-test-id="bard-mode-menu-button"] .mode-title, [data-test-id="bard-mode-menu-button"]',
    expectedIndicatorPattern: /\bflash\b(?!.*\blite\b)/i,
  },
  "gemini-3.1-flash-lite": {
    id: "gemini-3.1-flash-lite",

    toggleSelector:
      '[data-test-id="bard-mode-menu-button"], button[aria-haspopup="menu"][aria-label*="model" i]',
    activeIndicatorSelector:
      '[data-test-id="bard-mode-menu-button"] .mode-title, [data-test-id="bard-mode-menu-button"]',
    expectedIndicatorPattern: /flash.*\blite\b/i,
  },
};

/**
 * Thinking levels (#22415). Google documents Low/Medium/High where the chosen
 * model offers selectable thinking. The mode menu lists a reasoning-level
 * group whose items have NO `bard-mode-option-` id (live note above), so the
 * model selector never matches them; level items are found by their visible
 * label instead. Labels are localized (en/pt-BR/es observed shapes), so each
 * level carries its spellings and matching is exact-label, never substring.
 * UNVALIDATED like the other selectors: no live account backs these strings,
 * so an unmatched label fails closed (`mode_not_offered`) instead of
 * answering at the site default under a requested-level label.
 */
export type GeminiWebThinkingLevelName = "low" | "medium" | "high";

export const GEMINI_WEB_THINKING_LEVEL_LABELS: Record<
  GeminiWebThinkingLevelName,
  readonly string[]
> = {
  low: ["Low", "Baixo", "Bajo"],
  medium: ["Medium", "Médio", "Medio"],
  high: ["High", "Alto"],
};

/** Selector for the level group: same radio items as the model group, minus model options. */
const GEMINI_WEB_THINKING_LEVEL_OPTION =
  '[role="menuitemradio"]:not([data-test-id^="bard-mode-option-"])';

/** Runs in the page: find the open menu's thinking-level item with exactly this label. */
export function findThinkingLevelOptionInPage(args: {
  selector: string;
  labels: readonly string[];
}): GeminiMenuOptionState | null {
  const wanted = new Set(args.labels.map((label) => label.trim().toLowerCase()));
  const options = Array.from(document.querySelectorAll(args.selector));
  for (const opt of options) {
    const leaves = Array.from(opt.querySelectorAll("*")).filter((e) => e.children.length === 0);
    const label = leaves
      .map((e) => (e.textContent || "").trim())
      .find((text) => wanted.has(text.toLowerCase()));
    if (!label) continue;
    const testId = opt.getAttribute("data-test-id") || "";
    return {
      testId,
      checked: opt.getAttribute("aria-checked") === "true",
      locked: /upsell/i.test(testId) || opt.getAttribute("aria-disabled") === "true",
    };
  }
  return null;
}

/** The Extended Thinking control (#13381 follow-up, 2026-09-11) — account-dependent, not a model. */
export const GEMINI_WEB_EXTENDED_THINKING_MODE: GeminiWebModeDescriptor = {
  id: "extended-thinking",

  toggleSelector:
    '[data-test-id="deep-think-toggle"], button[aria-label*="extended thinking" i], ' +
    'button[aria-label*="deep think" i]',
  activeIndicatorSelector:
    '[data-test-id="deep-think-toggle"][aria-pressed="true"], [data-test-id="deep-think-toggle"].is-active',
  expectedIndicatorPattern: /thinking|deep think/i,
};

/** Minimal Playwright-shaped element the read-back needs — real `ElementHandle`s satisfy this. */
export interface GeminiAutomationElement {
  click(): Promise<void>;
  textContent?(): Promise<string | null>;
  innerText?(): Promise<string>;
}

/** Minimal Playwright-shaped page the selection step needs — the real `Page` satisfies this. */
export interface GeminiAutomationPage {
  waitForSelector(
    selector: string,
    opts?: { timeout?: number }
  ): Promise<GeminiAutomationElement | null>;
  /** Real Playwright pages have these; the menu path needs them. */
  evaluate?: (expression: string) => Promise<unknown>;
  click?: (selector: string, opts?: { timeout?: number }) => Promise<void>;
  waitForTimeout?: (ms: number) => Promise<void>;
  keyboard?: { press(key: string): Promise<void> };
}

interface GeminiMenuOptionState {
  testId: string;
  checked: boolean;
  locked: boolean;
}

/**
 * Runs in the page: find the open mode menu's option whose sublabel (or exact
 * alias) matches. Labels are compared exactly after collapsing whitespace and
 * lowercasing — never as a token or prefix, so "4 Hydrogen" can neither match
 * "4 Hydrogen Thinking" nor "Neon" match "Neon Medium".
 */
export function findMenuOptionInPage(args: {
  selector: string;
  sublabel: string;
  aliases?: readonly string[];
}): GeminiMenuOptionState | null {
  const normalize = (text: string | null | undefined) =>
    (text || "").replace(/\s+/g, " ").trim().toLowerCase();
  const wantedLabels = new Set(
    [args.sublabel, ...(args.aliases || [])].map((label) => normalize(label))
  );
  const matchesLabel = (opt: Element): boolean => {
    // Compare each complete leaf label (or a childless option) — never a direct
    // text node or line fragment — so "Neon <span>Thinking</span>" and
    // "4 Hydrogen" followed by "Thinking" on another line cannot match the shorter alias.
    const leaves =
      opt.children.length === 0
        ? [opt]
        : Array.from(opt.querySelectorAll("*")).filter((el) => el.children.length === 0);
    return leaves.some((leaf) => {
      const leafEl = leaf as HTMLElement;
      const text = typeof leafEl.innerText === "string" ? leafEl.innerText : leafEl.textContent;
      return wantedLabels.has(normalize(text));
    });
  };
  for (const opt of Array.from(document.querySelectorAll(args.selector))) {
    if (!matchesLabel(opt)) continue;
    const testId = opt.getAttribute("data-test-id") || "";
    return {
      testId,
      checked: opt.getAttribute("aria-checked") === "true",
      locked: /upsell/i.test(testId) || opt.getAttribute("aria-disabled") === "true",
    };
  }
  return null;
}

function menuOptionLookupArgs(descriptor: GeminiWebModeDescriptor) {
  return {
    selector: GEMINI_WEB_MODE_OPTION,
    sublabel: descriptor.menuSublabel || "",
    ...(descriptor.menuAliases?.length ? { aliases: descriptor.menuAliases } : {}),
  };
}

async function readMenuOption(
  page: GeminiAutomationPage,
  descriptor: GeminiWebModeDescriptor,
  timeoutMs: number
): Promise<GeminiMenuOptionState | null> {
  if (!descriptor.menuSublabel) return null;
  const args = menuOptionLookupArgs(descriptor);
  const end = Date.now() + timeoutMs;
  while (Date.now() < end) {
    const state = (await page.evaluate!(toInPageExpression(findMenuOptionInPage, args)).catch(
      () => null
    )) as GeminiMenuOptionState | null;
    if (state) return state;
    await page.waitForTimeout?.(200);
  }
  return null;
}

async function readThinkingLevelOption(
  page: GeminiAutomationPage,
  labels: readonly string[],
  timeoutMs: number
): Promise<GeminiMenuOptionState | null> {
  const end = Date.now() + timeoutMs;
  while (Date.now() < end) {
    const state = (await page.evaluate!(
      toInPageExpression(findThinkingLevelOptionInPage, {
        selector: GEMINI_WEB_THINKING_LEVEL_OPTION,
        labels,
      })
    ).catch(() => null)) as GeminiMenuOptionState | null;
    if (state) return state;
    await page.waitForTimeout?.(200);
  }
  return null;
}

async function isMenuSignedOut(page: GeminiAutomationPage): Promise<boolean> {
  try {
    return Boolean(await page.evaluate!(toInPageExpression(isGeminiSignedOutInPage)));
  } catch {
    return false;
  }
}

/**
 * Model-menu path (#21116): open the mode menu, pick the option whose sublabel
 * matches (whitespace-normalized), then reopen the menu and require
 * `aria-checked="true"` on it.
 * A locked (upsell) or missing option fails closed instead of answering with
 * whatever model the account currently has selected.
 */
export async function selectGeminiMenuMode(
  page: GeminiAutomationPage,
  descriptor: GeminiWebModeDescriptor,
  timeoutMs = 5000
): Promise<GeminiModeSelectionResult> {
  const sublabel = descriptor.menuSublabel;
  if (!sublabel || typeof page.evaluate !== "function" || typeof page.click !== "function") {
    return { confirmed: false, reason: "control_not_found", descriptor };
  }
  const closeMenu = async () => {
    await page.keyboard?.press("Escape").catch(() => {});
  };
  const button = await page
    .waitForSelector(GEMINI_WEB_MODE_MENU_BUTTON, { timeout: timeoutMs })
    .catch(() => null);
  if (!button) return { confirmed: false, reason: "control_not_found", descriptor };

  await page.click(GEMINI_WEB_MODE_MENU_BUTTON, { timeout: timeoutMs });
  let option = await readMenuOption(page, descriptor, timeoutMs);
  // The signed-out "Sign in" item only exists inside the open menu (live, 2026-11-25),
  // and there the Gemini 4 options are aria-disabled, which would read as mode_locked.
  if (await isMenuSignedOut(page)) {
    await closeMenu();
    return { confirmed: false, reason: "signed_out", descriptor };
  }
  if (!option) {
    await closeMenu();
    return { confirmed: false, reason: "mode_not_offered", descriptor };
  }
  if (option.locked) {
    await closeMenu();
    return { confirmed: false, reason: "mode_locked", descriptor };
  }
  if (!option.checked) {
    await page.click(`[data-test-id="${option.testId}"]`, { timeout: timeoutMs });
    await page.waitForTimeout?.(500);
    await page.click(GEMINI_WEB_MODE_MENU_BUTTON, { timeout: timeoutMs });
    option = await readMenuOption(page, descriptor, timeoutMs);
  }
  await closeMenu();
  if (!option?.checked) return { confirmed: false, reason: "indicator_mismatch", descriptor };
  return { confirmed: true, descriptor };
}

/**
 * After the answer (#20842 review item on #21119): true only when the requested
 * menu mode is listed and no longer checked, i.e. Gemini switched to another model
 * while answering (high demand). A model without a menu entry, a page without
 * in-page access, or an unreadable menu answers false: an unconfirmed switch never
 * discards an answer.
 */
export async function isGeminiMenuModeReplaced(
  page: GeminiAutomationPage,
  modelId: string,
  timeoutMs = 3000
): Promise<boolean> {
  const descriptor = GEMINI_WEB_MODEL_MODES[modelId];
  const sublabel = descriptor?.menuSublabel;
  if (
    !descriptor ||
    !sublabel ||
    typeof page.evaluate !== "function" ||
    typeof page.click !== "function"
  ) {
    return false;
  }
  try {
    const button = await page
      .waitForSelector(GEMINI_WEB_MODE_MENU_BUTTON, { timeout: timeoutMs })
      .catch(() => null);
    if (!button) return false;
    await page.click(GEMINI_WEB_MODE_MENU_BUTTON, { timeout: timeoutMs });
    const option = await readMenuOption(page, descriptor, timeoutMs);
    await page.keyboard?.press("Escape").catch(() => {});
    return option !== null && !option.checked;
  } catch {
    return false;
  }
}

export interface GeminiModeSelectionResult {
  confirmed: boolean;
  reason?: GeminiModeSelectionFailureReason;
  descriptor?: GeminiWebModeDescriptor;
}

async function readIndicatorText(el: GeminiAutomationElement): Promise<string | null> {
  try {
    if (typeof el.textContent === "function") {
      const text = await el.textContent();
      if (typeof text === "string") return text;
    }
    if (typeof el.innerText === "function") {
      return await el.innerText();
    }
  } catch {
    // Unreadable is treated the same as "did not confirm" below — never a pass.
  }
  return null;
}

/**
 * Try to switch the live Gemini Web page to `descriptor`'s mode, then READ
 * BACK the active-mode indicator before reporting success. A click landing
 * is never itself treated as success — only a confirmed, pattern-matching
 * indicator text is (#13381).
 */
export async function selectGeminiUiMode(
  page: GeminiAutomationPage,
  descriptor: GeminiWebModeDescriptor,
  timeoutMs = 5000
): Promise<GeminiModeSelectionResult> {
  if (descriptor.menuSublabel) return selectGeminiMenuMode(page, descriptor, timeoutMs);

  const { toggleSelector, activeIndicatorSelector, expectedIndicatorPattern } = descriptor;
  if (!toggleSelector || !activeIndicatorSelector || !expectedIndicatorPattern) {
    return { confirmed: false, reason: "control_not_found", descriptor };
  }

  const toggle = await page
    .waitForSelector(toggleSelector, { timeout: timeoutMs })
    .catch(() => null);
  if (!toggle) return { confirmed: false, reason: "control_not_found", descriptor };

  await toggle.click();
  // The toggle is the mode-menu button on current pages; a signed-out session shows
  // its "Sign in" item only now that the menu is open (live, 2026-11-25).
  if (typeof page.evaluate === "function" && (await isMenuSignedOut(page))) {
    await page.keyboard?.press("Escape").catch(() => {});
    return { confirmed: false, reason: "signed_out", descriptor };
  }

  const indicator = await page
    .waitForSelector(activeIndicatorSelector, { timeout: timeoutMs })
    .catch(() => null);
  if (!indicator) return { confirmed: false, reason: "indicator_not_found", descriptor };

  const text = await readIndicatorText(indicator);
  if (!text || !expectedIndicatorPattern.test(text)) {
    return { confirmed: false, reason: "indicator_mismatch", descriptor };
  }

  return { confirmed: true, descriptor };
}

export function resolveGeminiModelMode(modelId: string): GeminiWebModeDescriptor | null {
  // #16573: gemini-4-argon is opt-in until its selectors are checked live; with
  // the switch off it stays an unknown model, exactly as before it was added.
  if (modelId === GEMINI_WEB_ARGON_MODEL.id && !isGeminiWebArgonEnabled()) return null;
  return GEMINI_WEB_MODEL_MODES[modelId] ?? null;
}

/** Select + verify the requested advertised model's Gemini UI mode. */
export async function selectGeminiModel(
  page: GeminiAutomationPage,
  modelId: string,
  timeoutMs?: number
): Promise<GeminiModeSelectionResult> {
  const descriptor = resolveGeminiModelMode(modelId);
  if (!descriptor) return { confirmed: false, reason: "unknown_model" };
  return selectGeminiUiMode(page, descriptor, timeoutMs);
}

/**
 * Thinking-level path (#22415): open the mode menu, pick the level item by
 * exact label, then reopen the menu and require `aria-checked="true"` on it.
 * Only called when a level was explicitly requested — no level requested
 * leaves the site default untouched. A missing or locked level item fails
 * closed with the same distinct reasons as model selection.
 */
export async function selectGeminiThinkingLevel(
  page: GeminiAutomationPage,
  level: GeminiWebThinkingLevelName,
  timeoutMs = 5000
): Promise<GeminiModeSelectionResult> {
  const descriptor: GeminiWebModeDescriptor = { id: `thinking-level-${level}` };
  const labels = GEMINI_WEB_THINKING_LEVEL_LABELS[level];
  if (typeof page.evaluate !== "function" || typeof page.click !== "function") {
    return { confirmed: false, reason: "control_not_found", descriptor };
  }
  const closeMenu = async () => {
    await page.keyboard?.press("Escape").catch(() => {});
  };
  const button = await page
    .waitForSelector(GEMINI_WEB_MODE_MENU_BUTTON, { timeout: timeoutMs })
    .catch(() => null);
  if (!button) return { confirmed: false, reason: "control_not_found", descriptor };

  await page.click(GEMINI_WEB_MODE_MENU_BUTTON, { timeout: timeoutMs });
  let option = await readThinkingLevelOption(page, labels, timeoutMs);
  if (await isMenuSignedOut(page)) {
    await closeMenu();
    return { confirmed: false, reason: "signed_out", descriptor };
  }
  if (!option) {
    await closeMenu();
    return { confirmed: false, reason: "mode_not_offered", descriptor };
  }
  if (option.locked) {
    await closeMenu();
    return { confirmed: false, reason: "mode_locked", descriptor };
  }
  if (!option.checked) {
    if (!option.testId) {
      await closeMenu();
      return { confirmed: false, reason: "indicator_mismatch", descriptor };
    }
    await page.click(`[data-test-id="${option.testId}"]`, { timeout: timeoutMs });
    await page.waitForTimeout?.(500);
    await page.click(GEMINI_WEB_MODE_MENU_BUTTON, { timeout: timeoutMs });
    option = await readThinkingLevelOption(page, labels, timeoutMs);
  }
  await closeMenu();
  if (!option?.checked) return { confirmed: false, reason: "indicator_mismatch", descriptor };
  return { confirmed: true, descriptor };
}

/** Select + verify the Extended Thinking control (#13381 follow-up). */
export async function selectGeminiExtendedThinking(
  page: GeminiAutomationPage,
  timeoutMs?: number
): Promise<GeminiModeSelectionResult> {
  return selectGeminiUiMode(page, GEMINI_WEB_EXTENDED_THINKING_MODE, timeoutMs);
}

const REASON_DETAIL: Record<GeminiModeSelectionFailureReason, string> = {
  unknown_model: "it is not one of the advertised, selectable gweb models",
  control_not_found: "the Gemini UI control used to switch modes was not found",
  indicator_not_found: "the active-mode indicator used to confirm the switch was not found",
  indicator_mismatch: "the active-mode indicator did not confirm the switch after attempting it",
  mode_not_offered:
    "this account's Gemini mode menu does not offer it (the model or thinking level is absent for this account)",
  mode_locked:
    "this account's Gemini plan does not include it (the model or thinking-level option is locked)",
  signed_out: "the stored cookie no longer signs in to Gemini",
};

/**
 * Client-facing explanation for a failed-closed selection, safe to put
 * directly in a response body (no selector text, no stack trace).
 */
export function describeModeSelectionFailure(
  controlLabel: string,
  reason: GeminiModeSelectionFailureReason | undefined
): string {
  const detail = (reason && REASON_DETAIL[reason]) || "the switch could not be verified";
  return (
    `Model provider "gemini-web" could not verify that "${controlLabel}" is actually active in ` +
    `the Gemini web UI (${detail}). Rather than silently answering under a model/mode label that ` +
    'may not be accurate, the request was rejected with "unsupported_control_for_provider" — ' +
    "see #13381."
  );
}
