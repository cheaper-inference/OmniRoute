/**
 * Test helper (#21116 review): every gemini-web model, `gemini-3.1-pro` included, is now
 * selected from the model menu and read back (no "already the default" shortcut), so a
 * fake Playwright page needs a menu to answer a request. This adds a menu that offers (and
 * has already checked) any sublabel, WITHOUT making the page DOM-readable for the answer:
 * every other in-page expression resolves to `null`, so the executor keeps taking the
 * StreamGenerate-only path these legacy fakes were written for.
 */
const MENU_BUTTON = '[data-test-id="bard-mode-menu-button"]';

export interface GeminiMenuStubOptions {
  /** Sublabels the fake menu does NOT offer (the option is absent). */
  missing?: readonly string[];
  /** Sublabels the fake menu lists as locked (upsell). */
  locked?: readonly string[];
  /**
   * Thinking-level labels the fake menu offers already-checked (#22415).
   * Absent by default: a level lookup then finds nothing (mode_not_offered),
   * which is the fail-closed path.
   */
  thinkingLevels?: readonly string[];
  /** Offered thinking-level labels listed as locked (upsell). */
  thinkingLevelsLocked?: readonly string[];
  /**
   * Start offered thinking levels UNCHECKED (#22415 nitpick): the executor must
   * click the requested level and read it back. When false, a click on the
   * level option flips it to checked; when `thinkingClickFlips` is false the
   * click lands but `aria-checked` never changes (indicator_mismatch path).
   */
  thinkingLevelsUnchecked?: boolean;
  thinkingClickFlips?: boolean;
}

type FakeElement = { click: () => Promise<void> };
type FakePage = {
  waitForSelector?: (selector: string, ...rest: unknown[]) => Promise<unknown>;
  evaluate?: unknown;
  click?: unknown;
  keyboard?: { press?: (key: string) => Promise<void>; [k: string]: unknown };
  [k: string]: unknown;
};

export function withGeminiMenu<T extends FakePage>(
  page: T,
  options: GeminiMenuStubOptions = {}
): T {
  const waitForSelector = page.waitForSelector?.bind(page);
  const press = page.keyboard?.press?.bind(page.keyboard);
  const menuElement: FakeElement = { click: async () => {} };
  let thinkingChecked = !options.thinkingLevelsUnchecked;
  return {
    ...page,
    waitForSelector: async (selector: string, ...rest: unknown[]) =>
      selector === MENU_BUTTON ? menuElement : waitForSelector?.(selector, ...rest),
    click: async (selector?: string) => {
      if (
        typeof selector === "string" &&
        selector.includes(">> nth=") &&
        options.thinkingClickFlips !== false
      ) {
        thinkingChecked = true;
      }
    },
    evaluate: async (expression: string) => {
      if (/"withPosition":true/.test(expression)) {
        // A thinking-level lookup: the label and its other spellings, over every menu row.
        const labels = [
          ...expression.matchAll(/"(?:sublabel|aliases)":(\[[^\]]*\]|"[^"]*")/g),
        ].flatMap(([, value]) => JSON.parse(value) as string | string[]);
        const hit = labels.some((label) => options.thinkingLevels?.includes(label));
        const locked =
          !hit && labels.some((label) => options.thinkingLevelsLocked?.includes(label));
        if (!hit && !locked) return null;
        return { testId: "", checked: hit && thinkingChecked, locked, position: 0 };
      }
      if (/"sublabel":/.test(expression)) {
        const sublabel = JSON.parse(/"sublabel":("(?:[^"\\]|\\.)*")/.exec(expression)![1]);
        if (options.missing?.includes(sublabel)) return null;
        const locked = Boolean(options.locked?.includes(sublabel));
        return {
          testId: `bard-mode-option-${locked ? "upsell-" : ""}stub`,
          checked: !locked,
          locked,
        };
      }
      if (/mode-picker-sign-in-button/.test(expression)) return false;
      return null;
    },
    keyboard: page.keyboard && {
      ...page.keyboard,
      // Escape closes the menu; it must not count as a prompt keypress.
      press: async (key: string) => {
        if (key !== "Escape") await press?.(key);
      },
    },
  } as T;
}
