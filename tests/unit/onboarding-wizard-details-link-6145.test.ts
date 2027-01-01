import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Regression guard for #6145: the onboarding success-screen "Open provider
// details" link is built by one tested helper. The `/dashboard/providers/[id]`
// route takes a provider id (a custom provider's node id is its connection's
// `provider`), so the helper routes by `connection.provider`.
//
// #6166 refactored the inline `href={`/dashboard/providers/${connection.id}`}`
// literal into the tested `buildProviderDetailsHref(connection)` helper (its
// routing + null-safety is guarded behaviorally in
// `provider-onboarding-href.test.ts`). This guard now tracks that refactor: the
// wizard must delegate to the helper and must NOT build the URL itself.

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(here, "..", "..");
const wizard = readFileSync(
  join(
    repoRoot,
    "src/app/(dashboard)/dashboard/providers/components/onboarding/ProviderOnboardingWizard.tsx"
  ),
  "utf8"
);

test("#6145: provider-details link routes through buildProviderDetailsHref", () => {
  assert.match(
    wizard,
    /buildProviderDetailsHref\(connection\)/,
    "the details link must be built by the tested buildProviderDetailsHref helper"
  );
});

test("#6145: provider-details link must NOT be built inline from connection.provider", () => {
  assert.doesNotMatch(
    wizard,
    /href=\{`\/dashboard\/providers\/\$\{connection\.provider\}`\}/,
    "an inline URL skips the helper's encoding and its check for a missing provider id"
  );
});
