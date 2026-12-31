import assert from "node:assert/strict";
import test from "node:test";

import { buildDataRobotCatalogUrl } from "../../open-sse/config/datarobot.ts";
import { fetchDataRobotCatalogModels } from "../../src/app/api/providers/[id]/models/discovery/datarobot.ts";
import { validateDataRobotProvider } from "../../src/lib/providers/validation/cloudProviders.ts";

const HOST = "https://app.datarobot.com";
const CATALOG = `${HOST}/api/v2/genai/llmgw/catalog/`;

test("every documented DataRobot base URL reaches the same catalog", () => {
  for (const base of [
    undefined,
    HOST,
    `${HOST}/`,
    `${HOST}/api/v2`,
    `${HOST}/api/v2/genai/llmgw`,
    `${HOST}/api/v2/genai/llmgw/chat`,
    `${HOST}/api/v2/genai/llmgw/chat/completions/`,
  ]) {
    assert.equal(buildDataRobotCatalogUrl(base), CATALOG, String(base));
  }
  assert.equal(
    buildDataRobotCatalogUrl("https://proxy.example/team/api/v2/genai/llmgw"),
    "https://proxy.example/team/api/v2/genai/llmgw/catalog/"
  );
});

test("an unrecognized DataRobot base URL keeps its current catalog address", () => {
  const catalog = "/genai/llmgw/catalog/";
  for (const [base, expected] of [
    ["https://proxy.example/team", `https://proxy.example/team${catalog}`],
    [`${HOST}/api/v2/other`, `${HOST}${catalog}`],
    [`${HOST}/genai/llmgw`, `${HOST}/genai/llmgw${catalog}`],
  ]) {
    assert.equal(buildDataRobotCatalogUrl(base), expected);
  }
  assert.equal(buildDataRobotCatalogUrl(`${HOST}/api/v2/deployments/abc123`), null);
});

// Entry fields as decoded by DataRobot's own CLI (datarobot-oss/cli, internal/drapi/llms.go).
function catalogEntry(llmId: string, model: string, name: string, isActive = true) {
  return { llmId, model, name, provider: "Azure OpenAI", contextSize: 400000, isActive };
}

test("the catalog reader follows every page and skips retired models", async () => {
  const requested: string[] = [];
  const pages = [
    {
      data: [
        catalogEntry("azure-openai-gpt-5", "azure/gpt-5-2025-08-07", "Azure OpenAI GPT-5"),
        catalogEntry("azure-openai-gpt-4", "azure/gpt-4", "Azure OpenAI GPT-4", false),
      ],
      count: 2,
      totalCount: 3,
      next: `https://internal.example/api/v2/genai/llmgw/catalog/?offset=100&limit=100`,
      previous: null,
    },
    {
      data: [catalogEntry("claude", "bedrock/anthropic.claude-sonnet-4-6", "Claude Sonnet 4.6")],
      count: 1,
      totalCount: 3,
      next: null,
      previous: `${CATALOG}?limit=100`,
    },
  ];
  const result = await fetchDataRobotCatalogModels(CATALOG, async (url) => {
    requested.push(url);
    return Response.json(pages[requested.length - 1]);
  });

  assert.deepEqual(result, {
    failedStatus: null,
    models: [
      { id: "azure/gpt-5-2025-08-07", name: "Azure OpenAI GPT-5" },
      { id: "bedrock/anthropic.claude-sonnet-4-6", name: "Claude Sonnet 4.6" },
    ],
  });
  // The token is only ever sent to the configured host, whatever host `next` names.
  assert.deepEqual(requested, [`${CATALOG}?limit=100`, `${CATALOG}?offset=100&limit=100`]);
});

test("a failed later page discards the partial catalog", async () => {
  let calls = 0;
  const result = await fetchDataRobotCatalogModels(CATALOG, async () => {
    calls += 1;
    return calls === 1
      ? Response.json({
          data: [catalogEntry("a", "azure/a", "A")],
          next: `${CATALOG}?offset=100`,
        })
      : new Response("busy", { status: 503 });
  });
  assert.deepEqual(result, { failedStatus: 503, models: [] });
});

test("a catalog that repeats a page is rejected instead of looping", async () => {
  let calls = 0;
  await assert.rejects(
    fetchDataRobotCatalogModels(CATALOG, async () => {
      calls += 1;
      return Response.json({ data: [], next: `${CATALOG}?limit=100` });
    }),
    /pagination/
  );
  assert.equal(calls, 1);
});

test("a wrong DataRobot key is refused for every documented base URL", async (t) => {
  // Same answers as the live service: 401 at the catalog, 404 at any other address.
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
    const url = new URL(input instanceof Request ? input.url : String(input));
    return `${url.origin}${url.pathname}` === CATALOG
      ? Response.json({ message: "Invalid Authorization header" }, { status: 401 })
      : new Response("Not Found", { status: 404 });
  });
  for (const baseUrl of [HOST, `${HOST}/api/v2`, `${HOST}/api/v2/genai/llmgw`]) {
    const result = await validateDataRobotProvider({
      apiKey: "wrong-key",
      providerSpecificData: { baseUrl },
    });
    assert.deepEqual(result, { valid: false, error: "Invalid API key" }, baseUrl);
  }
});
