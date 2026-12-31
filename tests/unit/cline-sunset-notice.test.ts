import assert from "node:assert/strict";
import test from "node:test";

import { getProviderById } from "../../src/shared/constants/providers.ts";

// https://docs.cline.bot/joining-replit.md (2026-12-29): credits, ClinePass and
// sign-in end on 2027-01-15; new accounts and subscriptions closed on 2026-12-16.
const REASON =
  "Cline credits, ClinePass and Cline sign-in stop working on 2027-01-15. New accounts and subscriptions closed on 2026-12-16.";

for (const id of ["cline", "clinepass"]) {
  test(`${id} shows its shutdown date and stays available until then`, () => {
    const provider = getProviderById(id);
    assert.ok(provider, `${id} stays in the catalog`);
    assert.equal(provider.deprecated, true);
    assert.equal(provider.deprecationReason, REASON);
    assert.equal(provider.disabled, undefined);
    assert.equal(provider.riskNoticeVariant, "oauth");
  });
}
