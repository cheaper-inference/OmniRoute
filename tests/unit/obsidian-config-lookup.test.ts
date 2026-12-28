import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";

const stub =
  "data:text/javascript," +
  encodeURIComponent(`
  export const state = { ids: [], syncToken: null, configured: true };
  export function getObsidianConfigForApiKey(id) {
    state.ids.push(id);
    return { token: state.configured ? "mock-" + (id ?? "global") : null, baseUrl: "https://vault.invalid" };
  }
  export const getSyncToken = () => state.syncToken;
  export const createSyncServerClient = token => ({getStatus: () => token});
  export const createObsidianClient = (token, baseUrl) => ({checkStatus: () => ({token, baseUrl})});
  export const resolvePrincipalFromHeaders = async () => undefined;
  export const resolveMcpCallerApiKeyId = async () => undefined;
`);
const mocks = new Set([
  "../../../src/lib/db/obsidian.ts",
  "../../../src/lib/obsidian/api.ts",
  "../mcpCallerIdentity.ts",
]);
const hook = registerHooks({
  resolve(id, context, next) {
    // Give the mocked tools and their client a separate cache entry in the fast suite.
    if (
      id === "../../open-sse/mcp-server/tools/obsidianTools.ts" ||
      id === "./obsidianCallerClient.ts"
    ) {
      const result = next(id, context);
      return { ...result, url: result.url + "?obsidian-config-test" };
    }
    return context.parentURL?.endsWith("?obsidian-config-test") && mocks.has(id)
      ? { url: stub, shortCircuit: true }
      : next(id, context);
  },
});
const { state } = (await import(stub)) as {
  state: { ids: (string | undefined)[]; syncToken: string | null; configured: boolean };
};
const { obsidianTools } = await import("../../open-sse/mcp-server/tools/obsidianTools.ts").finally(
  () => hook.deregister()
);

const caller = (clientId: string) => ({ authInfo: { clientId } });
function statusTool(name: "obsidian_sync_status" | "obsidian_check_status") {
  const tool = obsidianTools.find((entry) => entry.name === name);
  assert.ok(tool);
  assert.deepEqual(tool.inputSchema.parse({}), {});
  return tool as {
    handler(args: Record<string, never>, extra?: ReturnType<typeof caller>): Promise<unknown>;
  };
}
const sync = statusTool("obsidian_sync_status");
const vault = statusTool("obsidian_check_status");

test.beforeEach(() => {
  state.ids.length = 0;
  state.syncToken = null;
  state.configured = true;
});

test("sync token takes precedence without a configuration lookup", async () => {
  state.syncToken = "dedicated";
  assert.equal(await sync.handler({}, caller("team")), "dedicated");
  assert.deepEqual(state.ids, []);
});

test("sync keeps the raw caller ID while vault access trims it", async () => {
  assert.equal(await sync.handler({}, caller(" team ")), "mock- team ");
  assert.deepEqual(await vault.handler({}, caller(" team ")), {
    token: "mock-team",
    baseUrl: "https://vault.invalid",
  });
  assert.deepEqual(state.ids, [" team ", "team"]);
});

test("placeholder callers can use global sync fallback but cannot open the vault", async () => {
  for (const id of ["anonymous", "env-key"]) {
    assert.equal(await sync.handler({}, caller(id)), "mock-global");
    await assert.rejects(vault.handler({}, caller(id)), {
      message:
        "Obsidian API token not configured. Authenticate with an API key to access Obsidian.",
    });
  }
  assert.deepEqual(state.ids, [undefined, undefined]);
});

test("missing configuration gives per-key guidance only for identified callers", async () => {
  state.configured = false;
  const message = "Obsidian API token not configured. Set it in Settings > Context Sources";
  await assert.rejects(sync.handler({}), { message: message + "." });
  for (const tool of [sync, vault]) {
    await assert.rejects(tool.handler({}, caller("team")), {
      message: message + " or in your API key's context source settings.",
    });
  }
  assert.deepEqual(state.ids, [undefined, "team", "team"]);
});
