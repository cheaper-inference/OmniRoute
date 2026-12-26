import test from "node:test";
import assert from "node:assert/strict";

import {
  MCP_TOOLS,
  MCP_TOOL_MAP,
  generateImageInput,
  editImageInput,
} from "../../open-sse/mcp-server/schemas/tools.ts";
import { MCP_TOOL_SCOPES, MCP_SCOPE_LIST } from "../../src/shared/constants/mcpScopes.ts";
import {
  handleEditImage,
  handleGenerateImage,
  handleListImageModels,
  imageResponseToContent,
  sniffImageMime,
} from "../../open-sse/mcp-server/tools/imageTools.ts";
import { setPinnedFetchTestOverride } from "../../open-sse/utils/remoteMediaFetch.ts";
import {
  evaluateToolScopes,
  shouldForceScopeEnforcement,
  resolveCallerScopeContext,
} from "../../open-sse/mcp-server/scopeEnforcement.ts";

const PNG_B64 =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==";

test("image tools are registered with the generate:images scope", () => {
  for (const name of ["omniroute_generate_image", "omniroute_edit_image"]) {
    assert.ok(
      MCP_TOOLS.some((t) => t.name === name),
      `${name} in MCP_TOOLS`
    );
    assert.deepEqual(MCP_TOOL_MAP[name].scopes, ["generate:images"]);
    assert.deepEqual(MCP_TOOL_SCOPES[name], ["generate:images"]);
  }
  assert.ok(MCP_TOOL_MAP["omniroute_list_image_models"]);
  assert.deepEqual(MCP_TOOL_SCOPES["omniroute_list_image_models"], ["read:models"]);
  assert.ok((MCP_SCOPE_LIST as readonly string[]).includes("generate:images"));
});

test("generate/edit input schemas validate and default", () => {
  const g = generateImageInput.parse({ prompt: "cat", model: "agy/gemini-3.1-flash-image" });
  assert.equal(g.n, 1);
  assert.throws(() => generateImageInput.parse({ prompt: "", model: "x" }));
  assert.throws(() => editImageInput.parse({ prompt: "x", model: "m", images: [] }));
  assert.equal(
    editImageInput.parse({ prompt: "x", model: "m", images: ["data:image/png;base64,AA"] }).n,
    1
  );
});

test("a mcp:connect-only key cannot call image tools; generate:images unlocks them", () => {
  const ctx = resolveCallerScopeContext({ authInfo: { clientId: "k", scopes: ["mcp:connect"] } });
  assert.equal(shouldForceScopeEnforcement(ctx), true);
  assert.equal(evaluateToolScopes("omniroute_generate_image", ctx.scopes, true).allowed, false);
  assert.equal(
    evaluateToolScopes("omniroute_generate_image", ["mcp:connect", "generate:images"], true)
      .allowed,
    true
  );
});

test("sniffImageMime / imageResponseToContent build MCP image blocks", () => {
  assert.equal(sniffImageMime(PNG_B64), "image/png");
  assert.equal(sniffImageMime("/9j/4AAQ"), "image/jpeg");
  const content = imageResponseToContent(
    { data: [{ b64_json: PNG_B64, revised_prompt: "a cat" }, { url: "https://x.test/a.png" }] },
    "m/x"
  );
  assert.equal(content[0].type, "text");
  assert.equal(content[1].type, "image");
  assert.deepEqual(content[1], { type: "image", data: PNG_B64, mimeType: "image/png" });
  assert.match((content[0] as { text: string }).text, /revised_prompt: a cat/);
  assert.match((content[0] as { text: string }).text, /url: https:\/\/x\.test\/a\.png/);
});

test("handleGenerateImage / handleEditImage hit the images endpoints and return image content", async () => {
  const calls: Array<{ url: string; body: Record<string, unknown> }> = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
    calls.push({ url: String(url), body: JSON.parse(String(init?.body)) });
    return new Response(JSON.stringify({ created: 1, data: [{ b64_json: PNG_B64 }] }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;
  try {
    const gen = await handleGenerateImage({
      prompt: "cat",
      model: "agy/gemini-3.1-flash-image",
      n: 1,
    });
    assert.equal(gen.isError, undefined);
    assert.ok(gen.content.some((c) => c.type === "image"));
    assert.match(calls[0].url, /\/v1\/images\/generations$/);
    // gpt-image-* rejects response_format, so the tool must not force it.
    assert.equal("response_format" in calls[0].body, false);
    assert.equal(calls[0].body.prompt, "cat");

    const edit = await handleEditImage({
      prompt: "make it blue",
      model: "openrouter/openai/gpt-5-image",
      images: [`data:image/png;base64,${PNG_B64}`],
    });
    assert.ok(edit.content.some((c) => c.type === "image"));
    assert.match(calls[1].url, /\/v1\/images\/edits$/);
    assert.deepEqual(calls[1].body.images, [{ image_url: `data:image/png;base64,${PNG_B64}` }]);
  } finally {
    globalThis.fetch = realFetch;
  }
});

test("handleGenerateImage inlines a hosted url as a base64 image block", async () => {
  const realFetch = globalThis.fetch;
  const png = Buffer.from(PNG_B64, "base64");
  globalThis.fetch = (async () =>
    new Response(JSON.stringify({ data: [{ url: "https://93.184.216.34/a.png" }] }), {
      status: 200,
      headers: { "content-type": "application/json" },
    })) as typeof fetch;
  // The guarded downloader pins DNS; route its hop to a fake CDN instead of the network.
  setPinnedFetchTestOverride(
    (async () =>
      new Response(png, { status: 200, headers: { "content-type": "image/png" } })) as typeof fetch
  );
  try {
    const res = await handleGenerateImage({ prompt: "x", model: "openai/dall-e-3", n: 1 });
    assert.equal(res.isError, undefined);
    const img = res.content.find((c) => c.type === "image") as { data: string } | undefined;
    assert.equal(img?.data, PNG_B64);
  } finally {
    setPinnedFetchTestOverride(undefined);
    globalThis.fetch = realFetch;
  }
});

test("handleGenerateImage never downloads a private-network url (SSRF guard)", async () => {
  const realFetch = globalThis.fetch;
  let downloads = 0;
  globalThis.fetch = (async () =>
    new Response(JSON.stringify({ data: [{ url: "https://127.0.0.1/secret.png" }] }), {
      status: 200,
      headers: { "content-type": "application/json" },
    })) as typeof fetch;
  setPinnedFetchTestOverride((async () => {
    downloads += 1;
    return new Response(Buffer.from(PNG_B64, "base64"), { status: 200 });
  }) as typeof fetch);
  try {
    const res = await handleGenerateImage({ prompt: "x", model: "openai/dall-e-3", n: 1 });
    assert.equal(downloads, 0);
    assert.equal(
      res.content.some((c) => c.type === "image"),
      false
    );
    assert.match((res.content[0] as { text: string }).text, /url: https:\/\/127\.0\.0\.1/);
  } finally {
    setPinnedFetchTestOverride(undefined);
    globalThis.fetch = realFetch;
  }
});

test("handleListImageModels returns only image models from /v1/models", async () => {
  const realFetch = globalThis.fetch;
  globalThis.fetch = (async () =>
    new Response(
      JSON.stringify({
        data: [
          { id: "openai/gpt-image-1-mini", type: "image", supported_sizes: ["1024x1024"] },
          { id: "openrouter/google/gemini-3.1-flash-image", output_modalities: ["image"] },
          { id: "openai/gpt-5", type: "chat", output_modalities: ["text"] },
        ],
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    )) as typeof fetch;
  try {
    const all = await handleListImageModels({});
    const parsed = JSON.parse((all.content[0] as { text: string }).text);
    assert.deepEqual(
      parsed.models.map((m: { id: string }) => m.id),
      ["openai/gpt-image-1-mini", "openrouter/google/gemini-3.1-flash-image"]
    );
    const onlyOpenAi = await handleListImageModels({ provider: "openai" });
    const filtered = JSON.parse((onlyOpenAi.content[0] as { text: string }).text);
    assert.equal(filtered.models.length, 1);
  } finally {
    globalThis.fetch = realFetch;
  }
});

test("handleGenerateImage reports isError when upstream returns no image", async () => {
  const realFetch = globalThis.fetch;
  globalThis.fetch = (async () =>
    new Response(JSON.stringify({ data: [] }), { status: 200 })) as typeof fetch;
  try {
    const res = await handleGenerateImage({ prompt: "x", model: "m", n: 1 });
    assert.equal(res.isError, true);
  } finally {
    globalThis.fetch = realFetch;
  }
});
