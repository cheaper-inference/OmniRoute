import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { setImmediate } from "node:timers/promises";
import { KIE_IMAGE_MODELS } from "../../open-sse/config/providers/registry/kie/imageModels.ts";
import { handleImageGeneration } from "../../open-sse/handlers/imageGeneration.ts";
import { resolveKieSourceLinks } from "../../open-sse/handlers/kieMedia/source.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import { dataUrl, installFakeKie, KIE_KEY, KIE_UPLOAD_URL, pngBytes } from "./_helpers/fakeKie.ts";

const PROMPT = "make the apple green";
const LINKS = Array.from({ length: 17 }, (_, i) => `https://photos.example/${i + 1}.png`);

type Result = { success: boolean; status?: number; error?: unknown };

async function generate(
  model: string,
  body: Record<string, unknown> = {},
  signal: AbortSignal | null = null
): Promise<Result> {
  return (await handleImageGeneration({
    body: { model: `kie/${model}`, prompt: PROMPT, ...body },
    credentials: { apiKey: KIE_KEY },
    log: null,
    signal,
  })) as Result;
}

test.after(async () => {
  await waitForCallLogSaves(2000);
  resetDbInstance();
});

// Each of these sent the photo in `image_url`, a field its page does not have.
const LIST_MODELS: Array<{
  model: string;
  upstream: string;
  field: string;
  max: number;
  required?: Record<string, unknown>;
}> = [
  {
    model: "seedream/4.5-edit",
    upstream: "seedream/4.5-edit",
    field: "image_urls",
    max: 14,
    required: { quality: "basic" },
  },
  {
    model: "seedream/5.0-lite-image-to-image",
    upstream: "seedream/5-lite-image-to-image",
    field: "image_urls",
    max: 14,
    required: { quality: "basic" },
  },
  {
    model: "google-imagen/nano-banana-edit",
    upstream: "google/nano-banana-edit",
    field: "image_urls",
    max: 10,
  },
  {
    model: "google-imagen/nano-banana-2",
    upstream: "nano-banana-2",
    field: "image_input",
    max: 14,
  },
  {
    model: "google-imagen/nano-banana-pro",
    upstream: "nano-banana-pro",
    field: "image_input",
    max: 8,
  },
  {
    model: "flux/2-pro-image-to-image",
    upstream: "flux-2/pro-image-to-image",
    field: "input_urls",
    max: 8,
    required: { resolution: "1K" },
  },
  {
    model: "flux/2-image-to-image",
    upstream: "flux-2/flex-image-to-image",
    field: "input_urls",
    max: 8,
    required: { resolution: "1K" },
  },
  {
    model: "grok-imagine/image-to-image",
    upstream: "grok-imagine/image-to-image",
    field: "image_urls",
    max: 5,
  },
  {
    model: "gpt/gpt-image-1.5-image-to-image",
    upstream: "gpt-image/1.5-image-to-image",
    field: "input_urls",
    max: 16,
    required: { quality: "medium" },
  },
  {
    model: "gpt/gpt-image-2-image-to-image",
    upstream: "gpt-image-2-image-to-image",
    field: "input_urls",
    max: 16,
  },
  {
    model: "wan/2.7-image",
    upstream: "wan/2-7-image",
    field: "input_urls",
    max: 9,
    required: { n: 1 },
  },
  {
    model: "wan/2.7-image-pro",
    upstream: "wan/2-7-image-pro",
    field: "input_urls",
    max: 9,
    required: { n: 1 },
  },
];

for (const { model, upstream, field, max, required = {} } of LIST_MODELS) {
  test(`KIE ${model} receives every photo in ${field}, up to ${max}`, async (t) => {
    const kie = installFakeKie();
    t.after(kie.restore);
    const result = await generate(model, { size: "1024x1536", image_urls: LINKS.slice(0, max) });
    assert.equal(result.success, true);
    assert.deepEqual(kie.jobs, [
      {
        url: "https://api.kie.ai/api/v1/jobs/createTask",
        payload: {
          model: upstream,
          input: {
            ...required,
            prompt: PROMPT,
            aspect_ratio: "2:3",
            [field]: LINKS.slice(0, max),
          },
        },
      },
    ]);
    assert.deepEqual(kie.uploads, [], "a link is passed along, never uploaded");

    const refused = await generate(model, { image_urls: LINKS.slice(0, max + 1) });
    assert.equal(refused.status, 400);
    assert.match(String(refused.error), new RegExp(`at most ${max} source photos`));
    assert.equal(kie.jobs.length, 1, "a refused request creates no paid job");
  });
}

for (const model of [
  "ideogram/v3-remix",
  "ideogram/v3-reframe",
  "qwen/image-to-image",
  "qwen/image-edit",
  "qwen2/image-edit",
]) {
  test(`KIE ${model} keeps its single image_url and now takes a photo sent as bytes`, async (t) => {
    const kie = installFakeKie();
    t.after(kie.restore);
    await generate(model, { image_urls: LINKS.slice(0, 2) });
    await generate(model, { image: dataUrl(pngBytes(7)) });
    const input = { prompt: PROMPT, aspect_ratio: "1:1" };
    assert.deepEqual(
      kie.jobs.map((job) => job.payload),
      [
        { model, input: { ...input, image_url: LINKS[0] } },
        { model, input: { ...input, image_url: "https://tempfile.example/1.png" } },
      ]
    );
  });
}

for (const [model, tier] of [
  ["flux/kontext", "flux-kontext-pro"],
  ["flux/kontext-max", "flux-kontext-max"],
]) {
  test(`KIE ${model} edits the photo whether it is a link or bytes`, async (t) => {
    const kie = installFakeKie();
    t.after(kie.restore);
    await generate(model, { image_url: LINKS[0] });
    await generate(model, { image: dataUrl(pngBytes(9)) });
    const url = "https://api.kie.ai/api/v1/flux/kontext/generate";
    const payload = { prompt: PROMPT, aspectRatio: "1:1", model: tier };
    assert.deepEqual(kie.jobs, [
      { url, payload: { ...payload, inputImage: LINKS[0] } },
      { url, payload: { ...payload, inputImage: "https://tempfile.example/1.png" } },
    ]);
    assert.deepEqual(kie.uploads[0].bytes, pngBytes(9));
  });
}

test("KIE ideogram/v3-edit sends the photo and its mask, and refuses to run without one", async (t) => {
  const kie = installFakeKie();
  t.after(kie.restore);
  const model = "ideogram/v3-edit";
  const refused = await generate(model, { image_url: LINKS[0] });
  assert.equal(refused.status, 400);
  assert.match(String(refused.error), /requires a mask/);
  assert.deepEqual(kie.urls, []);

  await generate(model, { image: dataUrl(pngBytes(1)), mask: dataUrl(pngBytes(2)) });
  assert.deepEqual(
    kie.uploads.map((upload) => upload.bytes),
    [pngBytes(1), pngBytes(2)]
  );
  assert.deepEqual(kie.jobs[0].payload, {
    model,
    input: {
      prompt: PROMPT,
      aspect_ratio: "1:1",
      image_url: "https://tempfile.example/1.png",
      mask_url: "https://tempfile.example/2.png",
    },
  });
});

test("a KIE request without a photo is unchanged for every catalog model", async (t) => {
  const kie = installFakeKie();
  t.after(kie.restore);
  const market = KIE_IMAGE_MODELS.filter((entry) => entry.isMarket);
  assert.ok(market.length > 25);
  for (const { id } of market) await generate(id, { size: "1024x1792", input: { quality: "x" } });
  for (const job of kie.jobs) {
    assert.deepEqual(job.payload.input, { prompt: PROMPT, aspect_ratio: "9:16" });
  }
  assert.equal(kie.jobs.length, market.length);
  assert.ok(!kie.urls.includes(KIE_UPLOAD_URL));
});

test("a KIE text-to-image model keeps the field it has always received", async (t) => {
  const kie = installFakeKie();
  t.after(kie.restore);
  await generate("seedream/4.5-text-to-image", { image_url: LINKS[0] });
  assert.deepEqual(kie.jobs[0].payload.input, {
    prompt: PROMPT,
    aspect_ratio: "1:1",
    image_url: LINKS[0],
  });
});

test("KIE uploads describe the photo by its content, under a name of their own", async (t) => {
  const kie = installFakeKie();
  t.after(kie.restore);
  const webp = Buffer.concat([
    Buffer.from("RIFF"),
    Buffer.alloc(4),
    Buffer.from("WEBPVP8 "),
    Buffer.alloc(4),
  ]);
  const jpeg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 1, 2]);
  await generate("seedream/4.5-edit", {
    image_urls: [
      dataUrl(jpeg, "application/octet-stream"),
      LINKS[4],
      dataUrl(webp),
      dataUrl(pngBytes(3)),
    ],
  });
  assert.deepEqual(
    kie.uploads.map(({ mime }) => mime),
    ["image/jpeg", "image/webp", "image/png"]
  );
  for (const { fileName, uploadPath } of kie.uploads) {
    assert.match(fileName, /^[0-9a-f-]{36}\.(jpg|webp|png)$/);
    assert.equal(uploadPath, "images/user-uploads");
  }
  assert.equal(new Set(kie.uploads.map(({ fileName }) => fileName)).size, 3);
  const input = kie.jobs[0].payload.input as Record<string, unknown>;
  assert.deepEqual(input.image_urls, [
    "https://tempfile.example/1.png",
    LINKS[4],
    "https://tempfile.example/2.png",
    "https://tempfile.example/3.png",
  ]);
});

const MIB = 1024 * 1024;
for (const [label, model, photos, message] of [
  ["not a PNG, JPEG or WebP", "seedream/4.5-edit", [dataUrl(Buffer.from("GIF89a....."))], /PNG/],
  ["neither a link nor a data URL", "seedream/4.5-edit", ["/etc/hostname"], /links or base64/],
  ["over the model's 10 MiB", "qwen/image-edit", [dataUrl(pngBytes(1, 10 * MIB))], /10 MiB/],
  [
    "over 30 MiB together",
    "seedream/4.5-edit",
    [dataUrl(pngBytes(1, 16 * MIB)), dataUrl(pngBytes(2, 16 * MIB))],
    /30 MiB in one request/,
  ],
] as Array<[string, string, string[], RegExp]>) {
  test(`KIE refuses a photo that is ${label} before sending anything`, async (t) => {
    const kie = installFakeKie();
    t.after(kie.restore);
    // A valid photo comes first: it must not leave either.
    const image_urls = model === "qwen/image-edit" ? photos : [dataUrl(pngBytes(5)), ...photos];
    const result = await generate(model, { image_urls });
    assert.equal(result.status, 400);
    assert.match(String(result.error), message);
    assert.deepEqual(kie.urls, []);
  });
}

test("KIE input options cannot replace the photo, computed values or limits", async (t) => {
  const kie = installFakeKie();
  t.after(kie.restore);
  const image_urls = [LINKS[0]];
  for (const key of ["image_urls", "image_url", "mask_url", "prompt", "aspect_ratio", "model"]) {
    const result = await generate("seedream/4.5-edit", { image_urls, input: { [key]: "other" } });
    assert.equal(result.status, 400, key);
    assert.match(String(result.error), new RegExp(`Invalid input .*: ${key}$`));
  }
  for (const input of [{ n: 12 }, { enable_sequential: true }, { resolution: "8K" }, "text", []]) {
    assert.equal((await generate("wan/2.7-image", { image_urls, input })).status, 400);
  }
  // The refusal names the option, so a credential sent as an option name must not come back.
  const input = { "api_key=synthetic-value": "x" };
  const refused = await generate("seedream/4.5-edit", { image_urls, input });
  assert.equal(refused.status, 400);
  assert.doesNotMatch(String(refused.error), /synthetic-value/);
  assert.deepEqual(kie.urls, []);

  await generate("seedream/4.5-edit", { image_urls, input: { quality: "high" } });
  await generate("wan/2.7-image", { image_urls, n: 3, input: { resolution: "1K", seed: 7 } });
  await generate("wan/2.7-image", { image_urls, n: 9 });
  assert.deepEqual(
    kie.jobs.map((job) => job.payload.input),
    [
      { quality: "high", prompt: PROMPT, aspect_ratio: "1:1", image_urls },
      {
        resolution: "1K",
        seed: 7,
        n: 3,
        prompt: PROMPT,
        aspect_ratio: "1:1",
        input_urls: image_urls,
      },
      { n: 4, prompt: PROMPT, aspect_ratio: "1:1", input_urls: image_urls },
    ]
  );
});

for (const [label, answer, status] of [
  ["HTTP 401", () => new Response(`denied ${KIE_KEY}`, { status: 401 }), 401],
  ["a redirect", () => new Response(null, { status: 302 }), 502],
  ["HTTP 200 with code 429", () => Response.json({ success: false, code: 429, msg: "x" }), 429],
  ["no link", () => Response.json({ success: true, code: 200, data: {} }), 502],
  ["a link that is not https", () => Response.json({ data: { downloadUrl: "file:///x" } }), 502],
  ["text instead of JSON", () => new Response("<html>"), 502],
] as Array<[string, () => Response, number]>) {
  test(`KIE upload answering ${label} stops before the paid job`, async (t) => {
    const kie = installFakeKie({ onUpload: answer });
    t.after(kie.restore);
    const result = await generate("flux/kontext", { image: dataUrl(pngBytes(1)) });
    assert.equal(result.success, false);
    assert.equal(result.status, status);
    assert.ok(!String(result.error).includes(KIE_KEY));
    assert.deepEqual(kie.jobs, []);
  });
}

test("a client that leaves during a KIE upload creates no paid job", async (t) => {
  const controller = new AbortController();
  const kie = installFakeKie({
    onUpload: () => {
      controller.abort();
      throw new DOMException("aborted", "AbortError");
    },
  });
  t.after(kie.restore);
  const result = await generate(
    "seedream/4.5-edit",
    { image_urls: [dataUrl(pngBytes(1)), dataUrl(pngBytes(2))] },
    controller.signal
  );
  assert.equal(result.status, 499);
  assert.equal(kie.uploads.length, 1);
  assert.deepEqual(kie.jobs, []);
});

for (const [label, stop, status] of [
  ["runs out of time", (_: AbortController, t: TestContext) => t.mock.timers.tick(60_000), 502],
  ["loses its client", (client: AbortController) => client.abort(), 499],
] as Array<[string, (client: AbortController, t: TestContext) => void, number]>) {
  test(`a KIE upload whose answer stalls halfway ends when it ${label}`, async (t) => {
    const client = new AbortController();
    const answered = Promise.withResolvers<void>();
    const kie = installFakeKie({
      onUpload: (_index, signal) => {
        answered.resolve();
        const start = (body: ReadableStreamDefaultController) =>
          signal?.addEventListener("abort", () => body.error(signal.reason), { once: true });
        return new Response(new ReadableStream({ start }));
      },
    });
    t.after(kie.restore);
    t.mock.timers.enable({ apis: ["setTimeout"] });
    const context = { token: KIE_KEY, maxPhotoMib: 10, signal: client.signal };
    const upload = resolveKieSourceLinks([dataUrl(pngBytes(1))], context).catch((error) => error);
    await answered.promise;
    await setImmediate();
    stop(client, t);
    const outcome = await Promise.race([upload, setImmediate({ status: "still waiting" })]);
    assert.equal(outcome.status, status);
  });
}
