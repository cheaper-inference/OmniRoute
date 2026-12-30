import assert from "node:assert/strict";
import test from "node:test";
import "../../tests/_setup/isolateDataDir.ts";
import { CodexExecutor } from "../../open-sse/executors/codex.ts";
import { prepareWebSearchFallbackBody } from "../../open-sse/services/webSearchFallback.ts";
import { createImageEvidence } from "../../src/lib/playground/imageEvidence.ts";

test.after(async () => {
  const { resetDbInstance } = await import("../../src/lib/db/core.ts");
  resetDbInstance();
});

const item = {
  type: "web_search_call",
  id: "search1",
  status: "completed",
  results: [
    {
      type: "image_result",
      image_url: "https://cdn.example.org/item.png",
      caption: "دریا",
      thumbnail_url: "https://cdn.example.org/thumb.png",
      source_website_url: "https://example.org/story",
    },
  ],
};

test("the native Responses route retains image search options, include and original detail at final dispatch", () => {
  const request = {
    model: "fixture",
    _nativeCodexPassthrough: true,
    input: [
      {
        role: "user",
        content: [
          { type: "input_image", image_url: "data:image/png;base64,AA==", detail: "original" },
        ],
      },
    ],
    tools: [
      {
        type: "web_search",
        search_content_types: ["image", "text"],
        image_settings: { max_results: 3, caption: true },
      },
    ],
    include: ["web_search_call.results"],
  };
  const forwarded = prepareWebSearchFallbackBody(request, {
    provider: "codex",
    nativeCodexPassthrough: true,
  });
  assert.equal(forwarded.fallback.enabled, false);
  const result = new CodexExecutor().transformRequest("fixture", forwarded.body, true, {});
  assert.deepEqual(result.include, request.include);
  assert.deepEqual(result.tools, request.tools);
  const input = result.input as typeof request.input;
  assert.equal(input[0].content[0].detail, "original");
});

test("a split image result precedes text, survives terminal replay and never comes from assistant prose", () => {
  const stream = createImageEvidence({});
  const frame = "data: " + JSON.stringify({ type: "response.output_item.done", item }) + "\r\n\r\n";
  stream.push(frame.slice(0, 37));
  assert.equal(stream.snapshot().images.length, 0);
  stream.push(frame.slice(37));
  assert.equal(stream.snapshot().images[0]?.caption, "دریا");
  stream.push('data: {"type":"response.output_text.delta","delta":"answer"}\n\n');
  stream.push(
    "data: " + JSON.stringify({ type: "response.completed", response: { output: [item] } }) + "\n\n"
  );
  assert.equal(stream.snapshot().images.length, 1);
  assert.equal(stream.snapshot().images[0]?.source, "https://example.org/story");
  const text = createImageEvidence({});
  text.read({
    output: [
      { type: "message", content: [item] },
      {
        type: "web_search_call",
        results: [
          { type: "image_result" },
          { type: "image_result", image_url: "javascript:alert(1)" },
        ],
      },
    ],
  });
  assert.deepEqual(text.snapshot().images, []);
  assert.equal(text.snapshot().detail, null);
});

test("only reported image detail establishes a downgrade, never a model name or earlier request", () => {
  const content = { type: "input_image", file_id: "selected", detail: "original" };
  const evidence = createImageEvidence({ input: [{ role: "user", content: [content] }] });
  assert.equal(evidence.snapshot().detail, "unknown");
  evidence.read({
    input: [{ role: "user", content: [{ ...content, file_id: "other", detail: "auto" }] }],
  });
  assert.equal(evidence.snapshot().detail, "unknown");
  evidence.read({ input: [{ role: "user", content: [{ ...content, detail: "high" }] }] });
  assert.equal(evidence.snapshot().detail, "high");
  assert.equal(createImageEvidence({ model: "vision" }).snapshot().detail, null);
});
