import assert from "node:assert/strict";
import { statSync } from "node:fs";
import test from "node:test";

import i18n from "../../config/i18n.json" with { type: "json" };

test("every regional language flag has a packaged PNG", () => {
  const regionalFlags = i18n.locales.filter(({ flag }) =>
    /^\p{Regional_Indicator}{2}$/u.test(flag)
  );
  assert.ok(regionalFlags.length > 0);
  for (const { code, flag } of regionalFlags) {
    const countryCode = Array.from(flag, (indicator) =>
      String.fromCharCode(indicator.codePointAt(0)! - 0x1f1e6 + 0x61)
    ).join("");
    const file = new URL(`../../public/flags/w40/${countryCode}.png`, import.meta.url);
    assert.ok(statSync(file, { throwIfNoEntry: false })?.isFile(), `Missing PNG for ${code}`);
  }
});
