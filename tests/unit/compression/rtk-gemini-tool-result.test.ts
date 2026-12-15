import assert from "node:assert/strict";
import { test } from "node:test";

import { applyRtkCompression } from "../../../open-sse/services/compression/engines/rtk/index.ts";
import { applyStackedCompression } from "../../../open-sse/services/compression/strategySelector.ts";

function buildLog(label: string): string {
  return Array.from({ length: 40 }, () => `${label}: repeated build progress`).join("\n");
}

function toolPart<T>(id: string, response: T) {
  return { functionResponse: { id, name: "run_command", response } };
}

test("RTK compresses text in native Gemini function responses and preserves other parts", () => {
  const log = buildLog("server");
  const prompt = { text: log };
  const call = { functionCall: { id: "build", name: "run_command", args: { command: "make" } } };
  const media = { inlineData: { mimeType: "image/png", data: "abc" } };
  const body = {
    contents: [
      { role: "user", parts: [prompt] },
      { role: "model", parts: [call] },
      { role: "user", parts: [media, toolPart("build", { result: { result: log } })] },
    ],
  };
  const before = structuredClone(body);

  const result = applyRtkCompression(body);

  assert.equal(result.compressed, true, "RTK should compress native contents");
  assert.equal(result.stats?.engine, "rtk");
  assert.ok(result.stats!.compressedTokens < result.stats!.originalTokens);
  assert.equal(Object.hasOwn(result.body, "messages"), false);
  const contents = result.body.contents as typeof body.contents;
  assert.deepEqual(contents.slice(0, 2), before.contents.slice(0, 2));
  const [restoredMedia, restoredTool] = contents[2].parts;
  assert.deepEqual(restoredMedia, media);
  assert.ok("functionResponse" in restoredTool);
  assert.equal(restoredTool.functionResponse.id, "build");
  assert.equal(restoredTool.functionResponse.name, "run_command");
  const compressed = restoredTool.functionResponse.response.result.result;
  assert.match(compressed, /server: repeated build progress/);
  assert.ok(compressed.length < log.length);
  assert.deepEqual(body, before);
});

test("stacked RTK restores Cloud Code outputs to their original parts and skips protected results", () => {
  const firstLog = buildLog("frontend");
  const secondLog = buildLog("backend");
  const structured = JSON.stringify({ entries: Array(45).fill(firstLog.slice(0, 30)) }, null, 2);
  const largeJson = JSON.stringify(Array(3000).fill(secondLog.slice(0, 30)), null, 2);
  const protectedParts = [
    toolPart("structured", { result: { entries: [{ text: firstLog }] } }),
    toolPart("json", { output: structured }),
    toolPart("large-json", { output: largeJson }),
    toolPart("error", { error: null, output: firstLog }),
    toolPart("status", { status: "error", output: firstLog }),
    toolPart("nested-error", { result: { is_error: true, content: secondLog } }),
  ];
  const image = { type: "image", text: firstLog, source: { data: "abc" } };
  const body = {
    project: "test-project",
    request: {
      generationConfig: { temperature: 0.5 },
      contents: [
        {
          role: "user",
          parts: [
            toolPart("frontend", { output: firstLog }),
            ...protectedParts,
            toolPart("backend", { content: [image, { type: "text", text: secondLog }] }),
          ],
        },
      ],
    },
  };
  const before = structuredClone(body);

  const result = applyStackedCompression(body, [{ engine: "rtk", intensity: "standard" }]);

  assert.equal(result.compressed, true, "RTK should compress request.contents in a stack");
  assert.equal(Object.hasOwn(result.body, "messages"), false);
  assert.equal(result.body.project, body.project);
  const request = result.body.request as typeof body.request;
  assert.deepEqual(request.generationConfig, body.request.generationConfig);
  const parts = request.contents[0].parts;
  const first = parts[0].functionResponse;
  const last = parts.at(-1)!.functionResponse;
  assert.equal(first.id, "frontend");
  assert.equal(last.id, "backend");
  assert.deepEqual(parts.slice(1, -1), before.request.contents[0].parts.slice(1, -1));
  assert.ok("output" in first.response && typeof first.response.output === "string");
  assert.ok("content" in last.response);
  assert.deepEqual(last.response.content[0], image);
  const firstText = first.response.output;
  const lastText = last.response.content[1].text;
  assert.match(firstText, /frontend: repeated build progress/);
  assert.match(lastText, /backend: repeated build progress/);
  assert.ok(firstText.length < firstLog.length);
  assert.ok(lastText.length < secondLog.length);
  assert.deepEqual(body, before);
});

test("RTK leaves malformed and disabled native Gemini bodies untouched", () => {
  const malformed = { contents: [null, { parts: [null, { functionResponse: { response: 3 } }] }] };
  const disabled = { contents: [{ parts: [toolPart("build", { result: buildLog("build") })] }] };

  assert.deepEqual(applyRtkCompression(malformed), {
    body: malformed,
    compressed: false,
    stats: null,
  });
  assert.deepEqual(applyRtkCompression(disabled, { config: { enabled: false } }), {
    body: disabled,
    compressed: false,
    stats: null,
  });
});
