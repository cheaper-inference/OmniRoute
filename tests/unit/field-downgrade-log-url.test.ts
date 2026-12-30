import assert from "node:assert/strict";
import test from "node:test";

import {
  applyFieldDowngradeRecovery,
  urlForLog,
} from "../../open-sse/executors/base/fieldDowngradeRecovery.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { deleteParamFilterConfig, setParamFilterConfig } from "../../src/lib/db/paramFilters.ts";

const PROVIDER = "url-log-test-provider";
const URL_WITH_QUERY = "https://upstream.example/v1/chat/completions?key=fixture-secret&alt=sse";

test.after(() => {
  deleteParamFilterConfig(PROVIDER);
  resetDbInstance();
});

function recorder() {
  const lines: string[] = [];
  const push = (_tag: string, message: string) => {
    lines.push(message);
  };
  return { lines, log: { debug: push, info: push, warn: push } };
}

async function recover(errorBody: string, body: Record<string, unknown>) {
  const { lines, log } = recorder();
  const calls: string[] = [];
  await applyFieldDowngradeRecovery({
    response: new Response(errorBody, { status: 400 }),
    url: URL_WITH_QUERY,
    provider: PROVIDER,
    model: "m",
    body,
    fetchOptions: { method: "POST" },
    fetchFn: async (url) => {
      calls.push(url);
      return new Response("{}", { status: 200 });
    },
    serializeBody: (value) => JSON.stringify(value),
    strippedFields: new Set(),
    log,
  });
  return { lines, calls };
}

test("urlForLog keeps origin and path and drops the query string", () => {
  assert.equal(urlForLog(URL_WITH_QUERY), "https://upstream.example/v1/chat/completions");
  assert.equal(urlForLog("not a url"), "(url)");
});

test("the model-has-no-thinking retry logs the URL without its query string", async () => {
  const { lines, calls } = await recover('"m" does not support thinking', {
    messages: [{ role: "user", content: "hi" }],
    thinking: { type: "enabled" },
  });
  assert.deepEqual(calls, [URL_WITH_QUERY], "the retry still goes to the full URL");
  const logged = lines.filter((line) => line.includes("has no thinking mode"));
  assert.deepEqual(logged, [
    "Upstream 400: m has no thinking mode on https://upstream.example/v1/chat/completions — retrying without thinking",
  ]);
  assert.ok(!lines.some((line) => line.includes("fixture-secret")));
});

test("the auto-learn retry logs the URL without its query string", async () => {
  setParamFilterConfig(PROVIDER, { block: [], allow: [], autoLearn: true });
  const { lines, calls } = await recover('Unsupported parameter: "frobnicate"', {
    messages: [{ role: "user", content: "hi" }],
    frobnicate: 1,
  });
  assert.deepEqual(calls, [URL_WITH_QUERY], "the retry still goes to the full URL");
  const logged = lines.filter((line) => line.includes('Auto-learned "frobnicate"'));
  assert.deepEqual(logged, [
    `Auto-learned "frobnicate" for provider ${PROVIDER} (model: m) from 400 on https://upstream.example/v1/chat/completions — retrying`,
  ]);
  assert.ok(!lines.some((line) => line.includes("fixture-secret")));
});
