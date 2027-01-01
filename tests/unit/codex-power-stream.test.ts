import assert from "node:assert/strict";
import test from "node:test";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { createSSEStream } from "../../open-sse/utils/stream.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { trackCodexUsage } from "../../src/shared/reasoning/codexPower.ts";

test.after(() => resetDbInstance());

async function translatedUsage(provider: string, reportedModel?: string) {
  const model = "gpt-6.3-astra";
  const stream = createSSEStream({
    mode: "translate",
    targetFormat: FORMATS.OPENAI_RESPONSES,
    sourceFormat: FORMATS.OPENAI,
    provider,
    model,
    body: { messages: [{ role: "user", content: "lorem ipsum ".repeat(4600) }] },
  });
  const events = [
    { type: "response.output_text.delta", delta: "Hello" },
    {
      type: "response.completed",
      response: {
        model: reportedModel,
        service_tier: "default",
        status: "completed",
        usage: {
          input_tokens: 10000,
          input_tokens_details: { cached_tokens: 8000 },
          output_tokens: 500,
          cost_usd: 0.04,
          private_detail: "not for the client",
        },
      },
    },
  ];
  const frames = events.map((event) => `data: ${JSON.stringify(event)}\n\n`).join("");
  const input = new Response(frames).body!;
  const wire = await new Response(input.pipeThrough(stream)).text();
  const usage = trackCodexUsage(
    "cx/" + model,
    "priority",
    "priority",
    Date.parse("2026-12-12T12:00:00Z"),
    "pro"
  );
  for (const line of wire.split("\n")) {
    if (line.startsWith("data: {")) usage.ingest(JSON.parse(line.slice(6)));
  }
  return { wire, result: usage.result() };
}

test("Codex Chat retains the observed charge and rates a translated terminal by its reported model", async () => {
  const { result, wire } = await translatedUsage("codex", "gpt-6.2-sol");
  assert.equal(result.reportedModel, "gpt-6.2-sol");
  assert.equal(result.observed, 0.04);
  assert.equal(result.reported, "default");
  assert.equal(result.mismatch, true);
  assert.equal(result.credits, 0.245);
  assert.equal(result.apiEquivalent, null);
  assert.doesNotMatch(wire, /private_detail/);
});

test("an echoed request stays unpriced and unrelated providers retain standard Chat fields", async () => {
  const { result } = await translatedUsage("codex");
  assert.equal(result.reportedModel, null);
  assert.equal(result.credits, null);
  assert.equal(result.apiEquivalent, null);
  assert.equal(result.observed, 0.04);
  const { wire } = await translatedUsage("openai", "gpt-6.2-sol");
  assert.doesNotMatch(wire, /provider_model|cost_usd|private_detail/);
});
for (const format of ["translate", "passthrough"] as const) {
  test(
    "Codex " + format + " retains reported charges on a failed terminal and omits private details",
    async () => {
      const stream = createSSEStream({
        mode: format,
        provider: "codex",
        targetFormat: FORMATS.OPENAI_RESPONSES,
        sourceFormat: format === "translate" ? FORMATS.OPENAI : FORMATS.OPENAI_RESPONSES,
        clientResponseFormat: format === "translate" ? FORMATS.OPENAI : FORMATS.OPENAI_RESPONSES,
        model: "gpt-6.3-astra",
        body: { messages: [{ role: "user", content: "lorem ipsum ".repeat(4600) }] },
      });
      const response = {
        id: "resp_case",
        status: "failed",
        model: "gpt-6.2-sol",
        service_tier: "default",
        error: { message: "Request failed", code: "server_error", private_debug: "removed" },
        usage: {
          input_tokens: 10000,
          input_tokens_details: { cached_tokens: 8000 },
          output_tokens: 500,
          total_tokens: 10500,
          cost_usd: 0.04,
          private_detail: "removed",
        },
      };
      const frames =
        "data: " +
        JSON.stringify({ type: "response.output_text.delta", delta: "Partial" }) +
        "\n\ndata: " +
        JSON.stringify({ type: "response.failed", response }) +
        "\n\n";
      const wire = await new Response(new Response(frames).body!.pipeThrough(stream)).text();
      assert.doesNotMatch(wire, /private_detail|private_debug|removed/);
      assert.match(wire, /error/);
      const tracker = trackCodexUsage(
        "cx/gpt-6.3-astra",
        "priority",
        "priority",
        Date.parse("2026-12-12T12:00:00Z"),
        "pro"
      );
      for (const line of wire.split("\n"))
        if (line.startsWith("data: {")) tracker.ingest(JSON.parse(line.slice(6)));
      const receipt = tracker.result();
      assert.equal(receipt.observed, 0.04);
      assert.equal(receipt.credits, 0.245);
      assert.equal(receipt.reportedModel, "gpt-6.2-sol");
      assert.equal(receipt.apiEquivalent, null);
    }
  );
}
