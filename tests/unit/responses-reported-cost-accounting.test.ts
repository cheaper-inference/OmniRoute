import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const upstream = "https://openrouter.ai/api/v1";
const model = "fixture/model";
const modes = ["chat", "responses"] as const;
const figures = [
  { name: "first", input: 100, output: 12, amount: 0.013 },
  { name: "second", input: 200, output: 26, amount: 0.027 },
];
type Mode = (typeof modes)[number];
type Scenario = { mode: Mode; fixture: (typeof figures)[number]; suffix: string | null };
const scenarios: Scenario[] = modes.flatMap((mode) =>
  figures.flatMap((fixture) =>
    (mode === "chat" ? [null, "\n\n"] : [null, "", "\n", "\n\n"]).map((suffix) => ({
      mode,
      fixture,
      suffix,
    }))
  )
);
const prefix = (mode: Mode) => `fixture-cost-${mode}`;
const node = (mode: Mode) => `openai-compatible-${mode}-cost-fixture`;
const connection = (mode: Mode) => `cost-fixture-${mode}`;
const caseName = (c: Scenario) =>
  `cost-${c.mode}-${c.fixture.name}-${c.suffix === null ? "json" : `sse-${c.suffix.length}`}`;
const frame = (value: object) => `data: ${JSON.stringify(value)}`;

function upstreamResponse(c: Scenario) {
  const { input, output, amount } = c.fixture;
  if (c.mode === "responses") {
    const response = {
      id: `resp_${caseName(c)}`,
      object: "response",
      status: "completed",
      created_at: 1,
      model,
      output: [
        {
          id: "msg_fixture",
          type: "message",
          role: "assistant",
          status: "completed",
          content: [{ type: "output_text", text: "Fixture answer.", annotations: [] }],
        },
      ],
      usage: {
        input_tokens: input,
        output_tokens: output,
        total_tokens: input + output,
        cost: amount,
      },
    };
    if (c.suffix === null) return Response.json(response);
    return new Response(
      [
        frame({
          type: "response.output_text.delta",
          item_id: "msg_fixture",
          output_index: 0,
          content_index: 0,
          delta: "Fixture answer.",
        }),
        frame({ type: "response.completed", response }),
      ].join("\n\n") + c.suffix,
      { headers: { "content-type": "text/event-stream" } }
    );
  }
  const head = { id: caseName(c), model, created: 1 };
  const usage = {
    prompt_tokens: input,
    completion_tokens: output,
    total_tokens: input + output,
    cost: amount,
  };
  if (c.suffix === null)
    return Response.json({
      ...head,
      object: "chat.completion",
      usage,
      choices: [
        {
          index: 0,
          message: { role: "assistant", content: "Fixture answer." },
          finish_reason: "stop",
        },
      ],
    });
  const chunk = { ...head, object: "chat.completion.chunk" };
  return new Response(
    [
      frame({
        ...chunk,
        choices: [
          {
            index: 0,
            delta: { role: "assistant", content: "Fixture answer." },
            finish_reason: null,
          },
        ],
      }),
      frame({ ...chunk, choices: [{ index: 0, delta: {}, finish_reason: "stop" }] }),
      frame({ ...chunk, choices: [], usage }),
      "data: [DONE]",
    ].join("\n\n") + c.suffix,
    { headers: { "content-type": "text/event-stream" } }
  );
}

test("Responses returns and records each verified upstream cost exactly once", async (t) => {
  const harness = await createChatPipelineHarness("responses-cost-accounting");
  t.after(() => harness.cleanup());
  const { POST } = await import("../../src/app/api/v1/responses/route.ts");
  await harness.resetStorage();
  const db = harness.core.getDbInstance();
  const now = new Date().toISOString();
  for (const mode of modes) {
    db.prepare(
      `INSERT INTO provider_nodes(id,type,name,prefix,api_type,base_url,created_at,updated_at)
      VALUES (?,'openai-compatible',?,?,?,?,?,?)`
    ).run(node(mode), node(mode), prefix(mode), mode, upstream, now, now);
    db.prepare(
      `INSERT INTO provider_connections(id,provider,auth_type,name,priority,is_active,api_key,test_status,
      provider_specific_data,created_at,updated_at,synced_models_at) VALUES (?,?,'apikey',?,1,1,?,'active',?,?,?,?)`
    ).run(
      connection(mode),
      node(mode),
      node(mode),
      `synthetic-fixture-key-${mode}`,
      JSON.stringify({ prefix: prefix(mode), baseUrl: upstream, apiType: mode }),
      now,
      now,
      now
    );
    db.prepare(
      "INSERT INTO key_value(namespace,key,value) VALUES ('syncedAvailableModels',?,?)"
    ).run(`${node(mode)}:${connection(mode)}`, JSON.stringify([{ id: model, name: model }]));
  }
  const key = await harness.seedApiKey({
    allowedModels: modes.map((mode) => `${prefix(mode)}/${model}`),
    allowedConnections: modes.map(connection),
  });
  const upstreamCalls: string[] = [];
  let active: Scenario;
  globalThis.fetch = async (input, init) => {
    const url = input instanceof Request ? input.url : String(input);
    assert.equal(
      url,
      `${upstream}/${active.mode === "chat" ? "chat/completions" : "responses"}`,
      "offline fixture must not call another destination"
    );
    assert.equal(init?.method ?? (input instanceof Request ? input.method : null), "POST");
    upstreamCalls.push(caseName(active));
    return upstreamResponse(active);
  };

  const ids = new Set<string>();
  let apiUsd = 0;
  const readRows = db.prepare(`SELECT connection_id AS connection, tokens_input AS input,
    tokens_output AS output, provider_cost_usd AS cost FROM usage_history
    WHERE connection_id IN (?,?) ORDER BY id`);
  for (const c of scenarios) {
    active = c;
    const response = await POST(
      harness.buildRequest({
        url: "http://localhost/v1/responses",
        authKey: key.key,
        body: {
          model: `${prefix(c.mode)}/${model}`,
          input: caseName(c),
          stream: c.suffix !== null,
        },
      })
    );
    const wire = await response.text();
    assert.equal(response.status, 200, wire);
    const terminal =
      c.suffix === null
        ? [{ response: JSON.parse(wire) }]
        : wire
            .split("\n")
            .filter((line) => line.startsWith("data: ") && line !== "data: [DONE]")
            .map((line) => JSON.parse(line.slice(6)))
            .filter((event) => event.type === "response.completed");
    assert.equal(terminal.length, 1);
    const out = terminal[0].response;
    assert.equal(out.id.endsWith(caseName(c)), true);
    assert.equal(ids.has(out.id), false);
    ids.add(out.id);
    assert.equal(out.usage.total_tokens, c.fixture.input + c.fixture.output);
    assert.equal(out.usage_metadata.amount, String(c.fixture.amount));
    assert.equal(out.usage.currency, "USD");
    apiUsd += Number(out.usage_metadata.amount);
  }
  assert.deepEqual(upstreamCalls, scenarios.map(caseName));
  assert.equal(apiUsd.toFixed(3), "0.240");
  const rows = await harness.waitFor(() => {
    const entries = readRows.all(...modes.map(connection));
    return entries.length >= scenarios.length ? entries : null;
  }, 5000);
  assert.ok(rows, "expected one SQLite row per request");
  assert.deepEqual(
    rows,
    scenarios.map(({ mode, fixture }) => ({
      connection: connection(mode),
      input: fixture.input,
      output: fixture.output,
      cost: fixture.amount,
    }))
  );
  const total = db
    .prepare(
      `SELECT count(*) AS requests, sum(tokens_input + tokens_output) AS tokens,
    round(sum(provider_cost_usd), 6) AS usd FROM usage_history WHERE connection_id IN (?,?)`
    )
    .get(...modes.map(connection));
  assert.deepEqual(total, { requests: 12, tokens: 2028, usd: 0.24 });
});
