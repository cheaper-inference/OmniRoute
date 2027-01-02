/**
 * The personal Token Plan is sold through two consoles (QwenCloud and Alibaba Model
 * Studio) with different hosts, gateways and login tickets. Two operator-facing
 * messages ignored that split (both bit the operator in the 2026-08/09 audits):
 *
 * 1. The cookie guidance always said "get the cookie at home.qwencloud.com", even for
 *    connections served by the Alibaba console — whose cookie comes from
 *    modelstudio.console.alibabacloud.com and carries login_aliyunid_ticket. Following
 *    the instructions verbatim produced a cookie the gateway rejects (console
 *    mismatch → BailianGateway.Login.NotLogined).
 * 2. Key validation mapped upstream 401 to a bare "Invalid API key". For Token Plan
 *    keys, an expired/lapsed subscription produces the exact same upstream 401
 *    (observed live 2026-09-01: subscription ended 08-23, key started failing), so
 *    the message must point at the subscription as a cause worth checking.
 */

import test from "node:test";
import assert from "node:assert/strict";

import { getQwenTokenPlanUsage } from "../../open-sse/services/usage/qwen-token-plan.ts";
import { qwenCloudCookieHint } from "../../src/app/(dashboard)/dashboard/providers/[id]/components/modals/quotaScrapingFieldValues.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";

test("a plan without a quota login asks for the login", async () => {
  const result = await getQwenTokenPlanUsage("conn-guidance", "sk-sp-any", {});

  assert.ok("message" in result, "no login or cookie stored → guidance message expected");
  const { message } = result as { message: string };
  assert.match(message, /API key cannot read the quota/);
  assert.match(message, /Log in on the provider page/);
});

test("cookie guidance names the gateway and the login ticket of each console", () => {
  const message = qwenCloudCookieHint(false);
  // One provider serves both consoles, so the operator picks the one where the plan was bought.
  const [aliyun, qwenCloud] = message.split("At home.qwencloud.com");
  assert.ok(qwenCloud, "the two consoles are described one after the other");
  assert.match(aliyun, /modelstudio\.console\.alibabacloud\.com/);
  assert.match(aliyun, /bailian-singapore-cs\.alibabacloud\.com/);
  assert.match(aliyun, /login_aliyunid_ticket/);
  assert.doesNotMatch(aliyun, /login_qwencloud_ticket/);
  assert.match(qwenCloud, /cs-data\.qwencloud\.com/);
  assert.match(qwenCloud, /login_qwencloud_ticket/);
  assert.doesNotMatch(qwenCloud, /login_aliyunid_ticket/);
});

test("bailian 401 mentions the subscription as a possible cause", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(JSON.stringify({ error: { code: "invalid_api_key" } }), { status: 401 });
  try {
    const result = await validateProviderApiKey({
      provider: "qwen-cloud-token-plan",
      apiKey: "sk-sp-expired-subscription",
    });
    assert.equal(result.valid, false);
    assert.match(String(result.error), /Invalid API key/);
    assert.match(
      String(result.error),
      /subscription/i,
      "an expired Token Plan subscription yields the same upstream 401 — say so"
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});
