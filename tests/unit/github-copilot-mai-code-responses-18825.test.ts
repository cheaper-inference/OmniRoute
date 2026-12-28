import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

// #18825: GitHub Copilot serves its MAI Code models (mai-code-2-flash, mai-code-2, ...)
// on /responses only. /chat/completions answers 400 no_available_model_endpoints, even when
// the live /models entry lists both endpoints. Like the codex ids (9router#102), an
// uncatalogued mai-code-* id must get a Responses body and go to /responses.

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-copilot-mai-code-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET ||= "copilot-mai-code-test-secret";

const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const { persistDiscoveredModels } = await import("../../src/lib/providerModels/modelDiscovery.ts");
const { getModelInfo } = await import("../../src/sse/services/model.ts");
const { getModelTargetFormat } = await import("../../open-sse/config/providerModels.ts");
const { parseGitHubCopilotModels } = await import("../../open-sse/services/githubCopilotModels.ts");
const { resolveChatCoreTargetFormat } =
  await import("../../open-sse/handlers/chatCore/targetFormat.ts");
const { resolveExecutionCredentials } =
  await import("../../open-sse/handlers/chatCore/executionCredentials.ts");
const { GithubExecutor } = await import("../../open-sse/executors/github.ts");
const { inferGithubUnsyncedTargetFormat } =
  await import("../../src/sse/services/githubResponsesFallback.ts");

const RESPONSES_URL = "https://api.githubcopilot.com/responses";
// mai-code-2-flash is in the curated catalog since #18825; mai-code-2 is a real Copilot id
// that is not, so it still exercises the uncatalogued path.
const MODEL = "mai-code-2";
const executor = new GithubExecutor();

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function resolveRouting(model: string) {
  const info = await getModelInfo(`gh/${model}`);
  assert.equal(info.provider, "github");
  assert.equal(info.model, model);
  const { targetFormat } = resolveChatCoreTargetFormat({
    provider: info.provider,
    resolvedModel: info.model,
    apiFormat: info.apiFormat,
    sourceFormat: "openai",
    customModelTargetFormat: info.targetFormat,
    providerSpecificData: {},
  });
  const credentials = resolveExecutionCredentials({
    credentials: { providerSpecificData: {} },
    provider: info.provider,
    targetFormat,
    nativeCodexPassthrough: false,
    endpointPath: "/v1/chat/completions",
    ccSessionId: null,
  });
  return {
    infoTargetFormat: info.targetFormat,
    targetFormat,
    url: executor.buildUrl(info.model, false, 0, credentials),
  };
}

test("an unsynced mai-code id routes to /responses with a Responses body", async () => {
  assert.deepEqual(await resolveRouting(MODEL), {
    infoTargetFormat: "openai-responses",
    targetFormat: "openai-responses",
    url: RESPONSES_URL,
  });
});

test("a synced row listing /chat/completions next to /responses still routes mai-code to /responses", async () => {
  const connection = await providers.createProviderConnection({
    provider: "github",
    authType: "oauth",
    name: "mai-code-sync-test",
    isActive: true,
    testStatus: "active",
  });
  const rows = parseGitHubCopilotModels({
    data: [{ id: MODEL, supported_endpoints: ["/chat/completions", "/responses"] }],
  });
  await persistDiscoveredModels("github", connection.id, rows);

  const routing = await resolveRouting(MODEL);
  assert.equal(routing.targetFormat, "openai-responses");
  assert.equal(routing.url, RESPONSES_URL);
});

test("GithubExecutor.buildUrl keeps mai-code on /responses under an explicit Chat format, like codex", () => {
  const credentials = { providerSpecificData: { targetFormat: "openai" } };
  assert.equal(executor.buildUrl(MODEL, false, 0, credentials), RESPONSES_URL);
});

test("getModelTargetFormat tags uncatalogued mai-code ids on github, gh and ghe-copilot", () => {
  for (const providerId of ["github", "gh", "ghe-copilot"]) {
    assert.equal(getModelTargetFormat(providerId, MODEL), "openai-responses", providerId);
    assert.equal(getModelTargetFormat(providerId, "MAI-Code-2"), "openai-responses", providerId);
  }
});

test("inferGithubUnsyncedTargetFormat covers mai-code ids, provider prefixes and casing", () => {
  for (const providerId of ["github", "gh", "ghe-copilot"]) {
    assert.equal(
      inferGithubUnsyncedTargetFormat(providerId, MODEL),
      "openai-responses",
      providerId
    );
    assert.equal(
      inferGithubUnsyncedTargetFormat(providerId, `${providerId}/${MODEL}`),
      "openai-responses",
      providerId
    );
    assert.equal(
      inferGithubUnsyncedTargetFormat(providerId, "MAI-Code-2"),
      "openai-responses",
      providerId
    );
  }
});
