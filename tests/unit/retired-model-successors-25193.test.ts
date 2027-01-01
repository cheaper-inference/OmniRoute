import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import type { ExecuteInput } from "../../open-sse/executors/base.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-retired-models-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection, deleteProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const { getModelInfo } = await import("../../src/sse/services/model.ts");
const { getRegistryEntry } = await import("../../open-sse/config/providerRegistry.ts");
const { resolveLifecycle } =
  await import("../../open-sse/handlers/chatCore/modelLifecyclePolicy.ts");
const { resolveModelAlias } = await import("../../open-sse/services/modelDeprecation.ts");
const { createHiddenModelLookup } = await import("../../src/lib/hiddenModelLookup.ts");
const { getTokenLimit } = await import("../../open-sse/services/contextManager.ts");
const { FreebuffExecutor } = await import("../../open-sse/executors/freebuff.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

/** The provider that gets the request and the model name it receives. */
async function route(model: string): Promise<string> {
  const info = (await getModelInfo(model)) as { provider?: string | null; model?: string | null };
  assert.ok(info.provider && info.model, `${model} must resolve to a provider`);
  const [sentModel] = resolveLifecycle(info.provider, info.model, null);
  return `${info.provider}/${sentModel}`;
}

async function withConnection(provider: string, run: () => Promise<void>): Promise<void> {
  const connection = await createProviderConnection({
    provider,
    authType: "apikey",
    name: `retired-${provider}`,
    apiKey: "sk-test",
    isActive: true,
  } as Parameters<typeof createProviderConnection>[0]);
  try {
    await run();
  } finally {
    await deleteProviderConnection((connection as { id: string }).id);
  }
}

// [provider, retired name, successor, whether the name also works without the provider].
// A name with its own vendor prefix (XiaomiMiMo/..., cline-pass/...) needs the provider.
const SUCCESSORS: Array<[string, string, string, boolean]> = [
  ["xiaomi-mimo", "mimo-v2.5-pro", "mimo-v2.6-pro", true],
  ["xiaomi-mimo", "mimo-v2.5", "mimo-v2.6-flash", true],
  ["xiaomi-mimo-token-plan", "mimo-v2.5-pro", "mimo-v2.6-pro", true],
  ["xiaomi-mimo-token-plan", "mimo-v2.5", "mimo-v2.6-flash", true],
  ["apmix", "mimo-v2.5-pro", "mimo-v2.6-pro", true],
  ["apmix", "mimo-v2.5", "mimo-v2.6-flash", true],
  ["nan", "mimo-v2.5", "mimo-v2.6-flash", true],
  ["opencode-go", "mimo-v2.5-pro", "mimo-v2.6-pro", true],
  ["opencode-go", "mimo-v2.5", "mimo-v2.6-flash", true],
  ["opencode-go", "mimo-v2.5-high", "mimo-v2.6-flash", true],
  ["opencode-go", "mimo-v2.5-max", "mimo-v2.6-flash", true],
  ["novita", "xiaomimimo/mimo-v2.5-pro", "xiaomimimo/mimo-v2.6-pro", true],
  ["deepinfra", "XiaomiMiMo/MiMo-V2.5-Pro", "XiaomiMiMo/MiMo-V2.6-Pro", false],
  ["deepinfra", "XiaomiMiMo/MiMo-V2.5", "XiaomiMiMo/MiMo-V2.6-Flash", false],
  ["huggingchat", "XiaomiMiMo/MiMo-V2.5-Pro", "XiaomiMiMo/MiMo-V2.6-Pro-RL", false],
  ["clinepass", "cline-pass/mimo-v2.5-pro", "cline-pass/mimo-v2.6-pro", false],
  ["clinepass", "cline-pass/mimo-v2.5", "cline-pass/mimo-v2.6-flash", false],
  ["upstage", "solar-pro3", "solar-pro-4", true],
  ["upstage", "solar-mini", "solar-mini-4-5", true],
];

for (const [provider, retired, successor, worksBare] of SUCCESSORS) {
  test(`${provider}: a saved ${retired} is sent as ${successor}`, async () => {
    const ids = getRegistryEntry(provider)?.models?.map((model) => model.id) ?? [];
    assert.ok(ids.includes(successor), `${successor} must be in the ${provider} list`);
    assert.ok(!ids.includes(retired), `${retired} must be gone from the ${provider} list`);

    await withConnection(provider, async () => {
      assert.equal(await route(`${provider}/${retired}`), `${provider}/${successor}`);
      if (worksBare) assert.equal(await route(retired), `${provider}/${successor}`);
    });
  });
}

test("Gitlawb still accepts the MiMo V2.5 names, so they are sent as written", async () => {
  await withConnection("gitlawb", async () => {
    for (const name of ["mimo-v2.5-pro", "mimo-v2.5"]) {
      assert.equal(await route(name), `gitlawb/${name}`);
      assert.equal(await route(`gitlawb/${name}`), `gitlawb/${name}`);
      assert.equal(await route(`gitlawb/xiaomi/${name}`), `gitlawb/xiaomi/${name}`);
    }
  });
});

test("Freebuff still runs a saved mimo/mimo-v2.5 with the MiMo agent", async () => {
  assert.equal(await route("freebuff/mimo/mimo-v2.5"), "freebuff/mimo/mimo-v2.5");

  const originalFetch = globalThis.fetch;
  const agents: string[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init: RequestInit = {}) => {
    const url = String(input instanceof Request ? input.url : input);
    if (url.endsWith("/freebuff/session")) return Response.json({ instanceId: "inst-1" });
    if (url.endsWith("/agent-runs")) {
      const body = JSON.parse(String(init.body)) as { action?: string; agentId?: string };
      if (body.action === "START") agents.push(String(body.agentId));
      return Response.json({ runId: "run-1" });
    }
    return Response.json({});
  }) as typeof fetch;
  try {
    await new FreebuffExecutor().execute({
      model: "mimo/mimo-v2.5",
      body: { messages: [{ role: "user", content: "hello" }] },
      stream: false,
      credentials: { apiKey: "fb-test" },
    } as unknown as ExecuteInput);
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.deepEqual(agents, ["base2-free-mimo"]);
});

test("other providers and self-hosted servers keep the old name", () => {
  for (const provider of ["openai-compatible-my-server", "command-code", null]) {
    assert.equal(resolveModelAlias("mimo-v2.5", provider), "mimo-v2.5", String(provider));
  }
});

test("hiding a retired name does not hide its successor", () => {
  const isHidden = createHiddenModelLookup(new Map([["opencode-go", new Set(["mimo-v2.5"])]]));
  assert.equal(isHidden("opencode-go", "mimo-v2.5"), true);
  assert.equal(isHidden("opencode-go", "mimo-v2.6-flash"), false);
});

test("the Upstage models keep the 512K window that Upstage documents", () => {
  for (const id of ["solar-pro-4", "solar-pro-4-contributor", "solar-mini-4-5"]) {
    assert.equal(getTokenLimit("upstage", id), 512000, id);
  }
});
