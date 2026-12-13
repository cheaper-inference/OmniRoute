import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const FAMILY_FLAG = "ANTIGRAVITY_EFFORT_FAMILY_ROUTING";
const NEON = "gemini-4-neon";
const CARBON = "gemini-4-carbon";
const tool = {
  name: "lookup_color",
  description: "Look up a color code",
  parameters: {
    type: "object",
    properties: { color: { type: "string" } },
    required: ["color"],
  },
};

type CloudCodeBody = {
  model: string;
  project: string;
  request?: { tools?: Array<{ functionDeclarations?: (typeof tool)[] }> };
};

const outbound: string[] = [];
const generation: Array<{ body: CloudCodeBody; authorization: string | null }> = [];
const interceptedFetch: typeof fetch = async (input, init) => {
  const url = new URL(input instanceof Request ? input.url : String(input));
  outbound.push(url.href);
  if (!url.pathname.endsWith(":streamGenerateContent")) {
    return Response.json({ error: "Unexpected fetch in AGY test" }, { status: 404 });
  }

  const body: CloudCodeBody = JSON.parse(String(init?.body));
  generation.push({ body, authorization: new Headers(init?.headers).get("authorization") });
  const payload = {
    response: {
      responseId: "resp-agy-fixture",
      modelVersion: body.model,
      candidates: [{ content: { parts: [{ text: "fixture answer" }] }, finishReason: "STOP" }],
    },
  };
  return new Response(`data: ${JSON.stringify(payload)}\n\n`, {
    headers: { "Content-Type": "text/event-stream" },
  });
};

// Install before importing application modules: proxy helpers may capture fetch on import.
test.mock.method(globalThis, "fetch", interceptedFetch);
const harness = await createChatPipelineHarness("agy-effort-routing");
const previousPluginsDir = process.env.OMNIROUTE_PLUGINS_DIR;
process.env.OMNIROUTE_PLUGINS_DIR = path.join(harness.TEST_DATA_DIR, "plugins");
const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { replaceSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");
const { createCombo } = await import("../../src/lib/db/combos.ts");
const { seedAntigravityCliVersionCache, seedAntigravityIdeVersionCache } =
  await import("../../open-sse/services/antigravityVersion.ts");
const { POST: chat } = await import("../../src/app/api/v1/chat/completions/route.ts");
const { POST: responses } = await import("../../src/app/api/v1/responses/route.ts");

async function seed(
  provider: "agy" | "antigravity",
  name: string,
  priority: number,
  ids: string[],
  isActive = true
): Promise<string> {
  const connection = await createProviderConnection({
    provider,
    name,
    authType: "oauth",
    email: `${name}@example.test`,
    accessToken: `token-${name}`,
    expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
    isActive,
    testStatus: "active",
    priority,
    providerSpecificData: { projectId: `project-${name}`, quotaPreflightEnabled: false },
  });
  assert.ok(connection);
  const { id } = connection;
  assert.ok(typeof id === "string");
  await replaceSyncedAvailableModelsForConnection(
    provider,
    id,
    ids.map((id) => ({ id, name: id, source: "imported" }))
  );
  return id;
}

let lowMediumId: string;

test.before(async () => {
  seedAntigravityCliVersionCache("1.3.4");
  seedAntigravityIdeVersionCache("2.1.1");
  lowMediumId = await seed("agy", "neon-low-medium", 1, [`${NEON}-low`, `${NEON}-medium`]);
  await seed("agy", "neon-high-carbon", 2, [`${NEON}-high`, `${CARBON}-high`, `${CARBON}-low`]);
  await seed("agy", "inactive-carbon", 1, [`${CARBON}-medium`], false);
  await seed("antigravity", "ide", 1, [`${NEON}-high`, `${CARBON}-medium`, `${CARBON}-xhigh`]);
});

test.beforeEach(() => {
  globalThis.fetch = interceptedFetch;
  outbound.length = 0;
  generation.length = 0;
  process.env[FAMILY_FLAG] = "true";
  process.env.ANTIGRAVITY_CLIENT_EFFORT_MODELS = "0";
  process.env.ANTIGRAVITY_EFFORT_TIER_SELECTION = "0";
});

test.after(async () => {
  try {
    await harness.cleanup();
  } finally {
    if (previousPluginsDir === undefined) delete process.env.OMNIROUTE_PLUGINS_DIR;
    else process.env.OMNIROUTE_PLUGINS_DIR = previousPluginsDir;
    test.mock.restoreAll();
  }
});

function chatRequest(model: string, reasoning_effort?: string) {
  return chat(
    harness.buildRequest({
      body: {
        model: `agy/${model}`,
        reasoning_effort,
        messages: [{ role: "user", content: "Hello" }],
        stream: false,
      },
    })
  );
}

function carbonResponse(effort: string, model = CARBON) {
  return responses(
    harness.buildRequest({
      url: "http://localhost/v1/responses",
      body: {
        model: `agy/${model}`,
        input: "Hello",
        reasoning: { effort },
        tools: [{ type: "function", ...tool }],
        stream: false,
      },
    })
  );
}

async function assertDispatch(response: Response, model: string, connection: string) {
  const text = await response.text();
  assert.equal(response.status, 200, text);
  assert.equal(outbound.length, 1, JSON.stringify(outbound));
  assert.equal(generation.length, 1, JSON.stringify(outbound));
  const { body, authorization } = generation[0];
  assert.equal(body.model, model);
  assert.equal(body.project, `project-${connection}`);
  assert.equal(authorization, `Bearer token-${connection}`);
  return body;
}

test("Chat high dispatches the exact Neon tier on its AGY connection, not IDE", async () => {
  await assertDispatch(await chatRequest(NEON, "high"), `${NEON}-high`, "neon-high-carbon");
});

test("with family routing off, the existing Neon alias still dispatches its fixed tier", async () => {
  process.env[FAMILY_FLAG] = "false";
  await assertDispatch(await chatRequest(NEON, "low"), `${NEON}-high`, "ide");
});

test("Responses xhigh dispatches when an AGY connection advertises that exact tier", async () => {
  await seed("agy", "neon-xhigh", 3, [`${NEON}-xhigh`]);
  await assertDispatch(await carbonResponse("xhigh", NEON), `${NEON}-xhigh`, "neon-xhigh");
});

test("Responses high dispatches the Carbon high tier with its function schema", async () => {
  const body = await assertDispatch(
    await carbonResponse("high"),
    `${CARBON}-high`,
    "neon-high-carbon"
  );
  assert.deepEqual(body.request?.tools?.[0]?.functionDeclarations, [tool]);
});

test("Carbon xhigh is rejected locally even if IDE advertises it", async () => {
  const response = await carbonResponse("xhigh");
  const text = await response.text();
  assert.deepEqual(outbound, []);
  assert.equal(response.status, 400, text);
  assert.match(text, /xhigh/i);
});

test("omitted effort prefers eligible Neon medium over low and high", async () => {
  await assertDispatch(await chatRequest(NEON), `${NEON}-medium`, "neon-low-medium");
});

test("omitted effort picks Carbon low before high when medium is ineligible", async () => {
  await assertDispatch(await chatRequest(CARBON), `${CARBON}-low`, "neon-high-carbon");
});

test("an exact Neon tier is not replaced by a conflicting effort", async () => {
  await assertDispatch(await chatRequest(`${NEON}-low`, "high"), `${NEON}-low`, "neon-low-medium");
});

test("an exact Carbon tier accepts a Responses function schema unchanged", async () => {
  const model = `${CARBON}-high`;
  const body = await assertDispatch(await carbonResponse("high", model), model, "neon-high-carbon");
  assert.deepEqual(body.request?.tools?.[0]?.functionDeclarations, [tool]);
});

test("a key scoped to one AGY account cannot reach another account's tier", async () => {
  const key = await createApiKey("agy scoped", "agy-effort-tests", [], {
    modelAccessMode: "restricted",
    allowedModels: [`agy/${NEON}`, `agy/${NEON}-low`, `agy/${NEON}-high`],
    allowedConnections: [lowMediumId],
  });
  const call = (effort: string) =>
    chat(
      harness.buildRequest({
        authKey: key.key,
        body: {
          model: `agy/${NEON}`,
          reasoning_effort: effort,
          messages: [{ role: "user", content: "Hello" }],
          stream: false,
        },
      })
    );
  const blocked = await call("high");
  assert.equal(blocked.status, 400, await blocked.text());
  assert.deepEqual(outbound, []);
  await assertDispatch(await call("low"), `${NEON}-low`, "neon-low-medium");
});

test("a stored combo granted to the key authorizes the tier it routes its family target to", async () => {
  await createCombo({
    name: "agy-neon-combo",
    strategy: "priority",
    config: { maxRetries: 0, retryDelayMs: 0 },
    models: [`agy/${NEON}`],
  });
  const key = await createApiKey("agy combo", "agy-effort-tests", [], {
    modelAccessMode: "restricted",
    allowedModels: [],
    allowedCombos: ["agy-neon-combo"],
  });
  const response = await chat(
    harness.buildRequest({
      authKey: key.key,
      body: {
        model: "agy-neon-combo",
        reasoning_effort: "high",
        messages: [{ role: "user", content: "Hello" }],
        stream: false,
      },
    })
  );
  await assertDispatch(response, `${NEON}-high`, "neon-high-carbon");
});
