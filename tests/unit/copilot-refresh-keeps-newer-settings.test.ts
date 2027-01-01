import assert from "node:assert/strict";
import test from "node:test";

const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const { updateProviderCredentials } = await import("../../src/sse/services/tokenRefresh.ts");
const { GithubExecutor } = await import("../../open-sse/executors/github.ts");

const originalFetch = globalThis.fetch;
test.afterEach(() => {
  globalThis.fetch = originalFetch;
});
test.after(() => core.resetDbInstance());

type Connection = { id: string; providerSpecificData?: Record<string, unknown> };

async function readSettings(id: string) {
  const row = (await providers.getProviderConnectionById(id)) as Connection;
  return row.providerSpecificData ?? {};
}

for (const viaGitHubToken of [false, true]) {
  const path = viaGitHubToken ? "through the GitHub token" : "directly";
  test(`settings saved during a Copilot token renewal (${path}) stay on the connection`, async () => {
    const row = (await providers.createProviderConnection({
      provider: "github",
      authType: "oauth",
      name: `copilot-${viaGitHubToken}`,
      email: `copilot-${viaGitHubToken}@example.test`,
      accessToken: "gh-access-token",
      refreshToken: "gh-refresh-token",
      isActive: true,
      providerSpecificData: {
        copilotToken: "old-copilot-token",
        tags: ["team-a"],
        excludedModels: ["gpt-4o"],
        quotaPreflightEnabled: true,
      },
    })) as Connection;
    const loadedByTheRequest = {
      connectionId: row.id,
      accessToken: "gh-access-token",
      refreshToken: "gh-refresh-token",
      providerSpecificData: await readSettings(row.id),
    };

    let copilotCalls = 0;
    globalThis.fetch = async (url) => {
      if (String(url).includes("/oauth/access_token")) {
        return Response.json({ access_token: "new-gh-token", expires_in: 3600 });
      }
      copilotCalls += 1;
      if (viaGitHubToken && copilotCalls === 1) return new Response("no", { status: 401 });
      // The operator saves the connection before GitHub answers.
      await providers.updateProviderConnection(row.id, {
        providerSpecificData: {
          ...(await readSettings(row.id)),
          tags: ["team-b"],
          excludedModels: [],
          quotaPreflightEnabled: false,
        },
      });
      return Response.json({ token: "new-copilot-token", expires_at: 1_888_888_888 });
    };

    const refreshed = await new GithubExecutor().refreshCredentials(loadedByTheRequest, null);
    assert.ok(await updateProviderCredentials(row.id, refreshed));

    const saved = await readSettings(row.id);
    assert.deepEqual(saved.tags, ["team-b"]);
    // An empty list is stored as no list: the exclusion the operator removed must not return.
    assert.equal(saved.excludedModels, undefined);
    assert.equal(saved.quotaPreflightEnabled, false);
    assert.equal(saved.copilotToken, "new-copilot-token");
    assert.equal(saved.copilotTokenExpiresAt, 1_888_888_888);
  });
}
