import test from "node:test";
import assert from "node:assert/strict";

// Regression guard: the provider-page Playground must resolve serviceKinds the
// same way the media-providers pages do (declared kinds unioned with the
// registry-derived media kinds). Media-only providers such as fal-ai declare
// `serviceKinds: []`; reading only the declared list made the panel fall back
// to the LLM chat card, which sent the media API key to a chat endpoint and
// got a 401 that then marked the connection expired.

const { resolveProviderServiceKinds } = await import("../../open-sse/config/mediaServiceKinds.ts");
const { AI_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const { VIDEO_PROVIDERS } = await import("../../open-sse/config/videoRegistry.ts");
const { resolvePlaygroundKinds } =
  await import("../../src/app/(dashboard)/dashboard/providers/[id]/components/playgroundKinds.ts");
const { buildServiceCatalog } =
  await import("../../src/app/(dashboard)/dashboard/providers/providerServiceCatalog.ts");

test("fal-ai resolves to image + video, not the llm fallback", () => {
  const declared = (AI_PROVIDERS as Record<string, { serviceKinds?: string[] }>)["fal-ai"]
    ?.serviceKinds;
  const kinds = resolveProviderServiceKinds("fal-ai", declared);
  assert.ok(kinds.includes("image"), `fal-ai should resolve image; got ${kinds.join(",")}`);
  assert.ok(kinds.includes("video"), `fal-ai should resolve video; got ${kinds.join(",")}`);
  assert.ok(!kinds.includes("llm"), "fal-ai has no chat surface");
});

test("the Playground shows media cards, not the chat card, for a media-only provider", () => {
  const kinds = resolvePlaygroundKinds("fal-ai");
  assert.ok(!kinds.includes("llm"), `fal-ai must not get the chat card; got ${kinds.join(",")}`);
  assert.ok(kinds.includes("image"), `fal-ai should get the image card; got ${kinds.join(",")}`);
  assert.ok(kinds.includes("video"), `fal-ai should get the video card; got ${kinds.join(",")}`);
});

test("a provider that declares llm keeps the chat card first and gains its media kinds", () => {
  const kinds = resolvePlaygroundKinds("openai");
  assert.equal(kinds[0], "llm", `openai keeps the chat card first; got ${kinds.join(",")}`);
  assert.ok(kinds.includes("image"), `openai should get the image card; got ${kinds.join(",")}`);
});

test("together keeps the chat card first and gets no video card while its video is unsupported", () => {
  const kinds = resolvePlaygroundKinds("together");
  assert.equal(kinds[0], "llm", `together keeps the chat card first; got ${kinds.join(",")}`);
  assert.ok(
    !kinds.includes("video"),
    `together must not get the video card; got ${kinds.join(",")}`
  );
});

test("no provider whose video the registry flags unsupported gets a video card (#10285)", () => {
  const flagged = Object.entries(VIDEO_PROVIDERS as Record<string, { unsupported?: boolean }>)
    .filter(([, config]) => config.unsupported === true)
    .map(([id]) => id);
  assert.ok(flagged.length > 0, "the registry still flags some video providers");
  const advertised = flagged.filter((id) => resolvePlaygroundKinds(id).includes("video"));
  assert.deepEqual(
    advertised,
    [],
    `video card offered for unsupported providers: ${advertised.join(",")}`
  );
});

test("a provider with no kinds at all still gets the chat card", () => {
  assert.deepEqual(resolvePlaygroundKinds("no-such-provider-playground-kinds"), ["llm"]);
});

test("OCR providers get a document playground", () => {
  assert.deepEqual(resolvePlaygroundKinds("ocr-space"), ["ocr"]);
  assert.ok(resolvePlaygroundKinds("mistral").includes("ocr"));
});

const provider = "openrouter";
const openRouter = [provider, provider, provider] as const;
const id = "google/gemini-2.5-flash-image";
const dual = { id, owned_by: provider, type: "image", supported_endpoints: ["chat", "images"] };
const chatOnly = { id, owned_by: provider, type: "chat", supported_endpoints: ["chat"] };
const imageDisabled = { provider, providerSpecificData: { disabledKinds: ["image"] } };

test("manual OpenRouter models keep registry-declared chat before and after catalog loading", () => {
  const manual = { id, supportedEndpoints: ["chat"] };
  for (const catalog of [[], [dual], [chatOnly]]) {
    const groups = buildServiceCatalog(...openRouter, [{ provider }], catalog, false, [manual]);
    // CompatibleModelsSection passes just the id of each merged row.
    assert.equal(groups.isChat({ id }), true);
    assert.equal(groups.isChat({ id, supportedEndpoints: ["images"] }), false);
    assert.equal(groups.isChat({ id: "krea/krea-2-large", supportedEndpoints: ["chat"] }), false);
    assert.equal(groups.chat.length, catalog.length);
    assert.deepEqual(
      groups.rows.map((row) => row.id),
      catalog.includes(dual) ? [id] : []
    );
  }
});

for (const row of [dual, chatOnly]) {
  test(`OpenRouter ${row.type} row keeps chat when only image access is disabled`, () => {
    const connections = [
      imageDisabled,
      { provider, providerSpecificData: { excludedModels: [id] } },
    ];
    const groups = buildServiceCatalog(...openRouter, connections, [row], false, [dual]);
    assert.deepEqual(groups.rows, []);
    assert.deepEqual(
      groups.chat.map((model) => model.id),
      [id]
    );
    assert.equal(groups.isChat({ id }), true);
    assert.equal(groups.isChat({ id, type: "image" }), false);
    assert.equal(groups.isChat({ id, modelType: "embedding" }), false);
  });

  test(`OpenRouter ${row.type} row cannot override a local image-only endpoint selection`, () => {
    const groups = buildServiceCatalog(...openRouter, [imageDisabled], [row], false, [
      { id, supportedEndpoints: ["images"] },
    ]);
    assert.equal(groups.isChat({ id }), false);
    assert.deepEqual(groups.chat, []);
  });

  test(`OpenRouter ${row.type} row requires an active connection allowing the model`, () => {
    const connections = [
      { provider, isActive: false },
      { provider: "other" },
      { provider, providerSpecificData: { excludedModels: [`${provider}/${id}`] } },
    ];
    const groups = buildServiceCatalog(...openRouter, connections, [row], false);
    assert.deepEqual(groups.rows, []);
    assert.deepEqual(groups.chat, []);
  });
}

test("disabling images does not turn image-only or batch-only rows into chat", () => {
  const catalog = [
    { ...dual, supported_endpoints: ["images"] },
    { ...dual, id: "krea/krea-2-large", supported_endpoints: ["chat"] },
    { ...dual, id: `${id}:batch` },
  ];
  const groups = buildServiceCatalog(...openRouter, [imageDisabled], catalog, false);
  assert.deepEqual(groups.rows, []);
  assert.deepEqual(groups.chat, []);
});
