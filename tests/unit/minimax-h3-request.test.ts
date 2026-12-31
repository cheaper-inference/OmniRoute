import assert from "node:assert/strict";
import test from "node:test";
import sharp from "sharp";

import type { H3Input } from "../../open-sse/handlers/imageGeneration/providers/minimaxH3Request.ts";
import { installOfflineCatalogNetwork } from "../_helpers/offlineCatalogNetwork.ts";

const offline = installOfflineCatalogNetwork();
const { prepareH3Request, isMinimaxH3 } =
  await import("../../open-sse/handlers/imageGeneration/providers/minimaxH3Request.ts");
test.after(async () => {
  await offline.restore();
  assert.deepEqual(offline.unexpectedRequests, []);
  assert.equal(offline.hordeRequests, 0);
});

const standard = "MiniMax-H3-Image";
const highspeed = "MiniMax-H3-Image-Highspeed";
const prompt = "给猫戴上一顶帽子";
const edits = { operation: "edits" } as const;
const remote = "https://images.example.org/cat.jpg?expires=1234&sig=a%2Bb";
const fileId = "mm_file://1234567890";
const image = sharp({ create: { width: 256, height: 128, channels: 3, background: "#aabbcc" } });
const png = await image.clone().png().toBuffer();
const jpeg = await image.clone().jpeg({ progressive: true }).toBuffer();
const webp = await image.clone().webp().toBuffer();
const pngUrl = `data:image/png;base64,${png.toString("base64")}`;
const file = { bytes: png, mime: "image/png" };
const multipart = { ...edits, files: [file] };
type Options = Partial<Omit<H3Input, "body">>;

function prepare(body: H3Input["body"], options: Options = {}) {
  return prepareH3Request({ model: standard, operation: "generations", body, ...options });
}

function accepted(body: H3Input["body"], options?: Options) {
  const result = prepare(body, options);
  assert.equal(result.ok, true, result.ok === false ? result.error : undefined);
  return result;
}

function rejected(body: H3Input["body"], options?: Options, status = 400) {
  const result = prepare(body, options);
  assert.equal(result.ok, false);
  assert.equal(result.status, status);
  assert.ok(result.error);
  return result.error;
}

test("model matching is exact for both regions, with the resolved model taking precedence", () => {
  for (const model of [standard, highspeed]) {
    assert.ok(isMinimaxH3("minimax", model));
    assert.ok(isMinimaxH3("minimax-cn", model));
    assert.ok(!isMinimaxH3("openai", model));
    const input = Object.freeze({ model: `minimax-cn/${model}`, prompt: `  ${prompt}\n` });
    assert.deepEqual(accepted(input, { model }), {
      ok: true,
      body: { model, prompt },
      n: 1,
      stream: false,
      format: "url",
    });
  }
  for (const model of ["image-01", "minimax-h3-image", `minimax/${standard}`, "", null]) {
    assert.ok(!isMinimaxH3("minimax", model));
  }
  rejected({ prompt, model: standard }, { model: "image-01" });
});

test("prompts count trimmed Unicode code points and reject blank or malformed text", () => {
  const full = "🐈".repeat(32_000);
  assert.deepEqual(accepted({ prompt: `\t${full}　` }).body, { model: standard, prompt: full });
  rejected({});
  for (const text of ["", "　 \n", `${full}猫`, "\ud800", null, 42]) rejected({ prompt: text });
});

test("generation passes every supported scalar and normalizes a legacy size ratio", () => {
  const options = {
    prompt,
    n: 10,
    area: "2K",
    output_format: "jpg",
    output_compression: 0,
    response_format: "url",
    stream: true,
    aigc_watermark: false,
    disable_prompt_enhanced: true,
  };
  const result = accepted({ ...options, size: "21:9" }, { model: highspeed });
  assert.deepEqual(result, {
    ok: true,
    body: { model: highspeed, ...options, aspect_ratio: "21:9" },
    n: 10,
    stream: true,
    format: "url",
  });
  accepted({ ...options, size: "auto", aspect_ratio: "1:3" });
  accepted({ prompt, size: "2720x1536", disable_prompt_enhanced: true });
  accepted({ prompt, aspect_ratio: "auto", size: "auto", area: "1K" });
  for (const invalid of [{}, { size: "auto" }, { aspect_ratio: "auto" }, { area: "4K" }]) {
    rejected({ prompt, ...invalid, disable_prompt_enhanced: true });
  }
});

test("dimensions enforce both inclusive area and ratio bounds without rounding", () => {
  for (const size of ["1024x640", "5000x4000", "1800x600", "600x1800"]) accepted({ prompt, size });
  for (const size of [
    "1024x639",
    "5001x4000",
    "1801x600",
    "600x1801",
    "0x1280",
    "1K",
    "1024X1024",
    "1280x720.0",
  ]) {
    rejected({ prompt, size });
  }
  for (const aspect_ratio of ["300:100", "100:300", "300:299", "16:9"]) {
    accepted({ prompt, aspect_ratio });
  }
  for (const aspect_ratio of ["300:99", "99:300", "301:300", "1:0", "0:1", "1.5:1", "1:1:1"]) {
    rejected({ prompt, aspect_ratio });
    rejected({ prompt, size: aspect_ratio });
  }
  rejected({ prompt, size: "3:2", aspect_ratio: "4:3" });
  rejected({ prompt, size: "1024x1024", aspect_ratio: "auto" });
  rejected({ prompt, size: "1024x1024", area: "2K" });
});

test("Base64 limits apply to the whole batch, including the implicit 4K area", () => {
  const base = { prompt, response_format: "b64_json" };
  assert.equal(accepted({ ...base, n: 4 }).format, "b64_json");
  rejected({ ...base, n: 5 });
  rejected({ ...base, stream: true });
  for (const output_format of ["jpeg", "jpg", "webp"]) {
    accepted({ ...base, n: 4, size: "5000x4000", output_format });
    rejected({ ...base, n: 5, size: "5000x4000", output_format });
    accepted({ ...base, n: 10, area: "2K", output_format });
  }
  const pngOutput = { ...base, output_format: "png" };
  accepted({ ...pngOutput, n: 2, size: "4000x2500" });
  rejected({ ...pngOutput, n: 2, size: "4001x2500" });
  rejected({ ...pngOutput, n: 2, size: "auto" });
  accepted({ ...pngOutput, n: 10, area: "1K" });
  rejected({ ...pngOutput, n: 5, area: "2K", image: fileId }, edits);
});

test("JSON options are strictly typed and unknown fields cannot reach the provider or errors", () => {
  for (const invalid of [
    { n: 0 },
    { n: 11 },
    { n: 1.5 },
    { n: "2" },
    { stream: "false" },
    { stream: 0 },
    { output_compression: "95" },
    { output_compression: -1 },
    { output_compression: 101 },
    { output_compression: 0.5 },
    { output_format: "bmp" },
    { response_format: "base64" },
    { area: "auto" },
    { area: "2k" },
    { aigc_watermark: 1 },
    { disable_prompt_enhanced: "true" },
    { highspeed: true },
    { quality: "high" },
    { image: pngUrl },
    { images: [{ image_url: remote }] },
    { "private-unknown-key": "private-header" },
    { mask: null },
  ]) {
    assert.doesNotMatch(rejected({ prompt, ...invalid }), /private/);
  }
  rejected({ prompt }, { files: [file] });
});

test("JSON edits preserve reference order and signed URLs without downloading", () => {
  const images = [remote, pngUrl, fileId, "http://images.example.org/a"].map((image_url) => ({
    image_url,
  }));
  const body = {
    prompt,
    images,
    n: 2,
    output_format: "webp",
    output_compression: 100,
    aigc_watermark: true,
  };
  assert.deepEqual(accepted(body, { ...edits, model: highspeed }).body, {
    ...body,
    model: highspeed,
  });
  assert.deepEqual(accepted({ prompt, image: pngUrl }, edits).body, {
    prompt,
    model: standard,
    images: [{ image_url: pngUrl }],
  });
  assert.deepEqual(
    accepted({ prompt, image: [remote, { b64_json: pngUrl }, { url: fileId }, images[3]] }, edits)
      .body,
    { model: standard, prompt, images }
  );
  accepted({ prompt, images: Array(16).fill({ image_url: remote }) }, edits);
  assert.deepEqual(offline.unexpectedRequests, []);
});

test("invalid references, ambiguous sources and edit-only restrictions fail closed", () => {
  for (const invalid of [
    {},
    { images: [] },
    { images: remote },
    { images: Array(17).fill(remote) },
    { images: [remote, null] },
    { images: [{ image_url: remote, extra: true }] },
    { image: remote, images: [remote] },
    { image: remote, mask: pngUrl },
    { image: remote, mask_url: remote },
    { image: remote, disable_prompt_enhanced: false },
    { image: remote, n: "1" },
    { image: remote, stream: "false" },
  ])
    rejected({ prompt, ...invalid }, edits);
  for (const image of [
    "http://localhost./",
    "http://intranet/",
    "http://test.lan/",
    "http://test.local/",
    "http://127.1/",
    "https://0x7f000001/",
    "http://192.168.1.100/",
    "http://[::1]/",
    "http://[::ffff:10.0.0.1]/",
    "http://metadata.google.internal/",
    "http://169.254.169.254/",
    "https://metadata.goog/",
    "https://user:private@images.example.org/",
    "https://images.example.org\\@private/",
    "//images.example.org/",
    "file:///private",
    "ftp://example.org",
    "https://",
    "mm_file://",
    "mm_file://a/b",
    "data:text/plain;base64,YQ==",
    "data:image/png;base64,AA!=",
    "data:image/png;base64,",
    pngUrl + "!",
    pngUrl.replace("png", "jpeg"),
    pngUrl.replace("png", "PNG"),
    pngUrl.replace("png", "gif"),
  ])
    assert.doesNotMatch(rejected({ prompt, image }, edits), /private/);
});

test("multipart emits repeated image[] fields, preserving order and normalizing string scalars", async () => {
  const files = [file, { bytes: jpeg, mime: "image/jpeg" }, { bytes: webp, mime: "image/webp" }];
  const result = accepted(
    {
      prompt,
      n: "10",
      stream: "true",
      output_compression: "0",
      aigc_watermark: "false",
      size: "16:9",
      area: "2K",
    },
    { ...edits, model: highspeed, files }
  );
  assert.equal(result.n, 10);
  assert.equal(result.stream, true);
  assert.ok(result.body instanceof FormData);
  const form = result.body;
  assert.deepEqual(Object.fromEntries([...form].filter(([, value]) => typeof value === "string")), {
    model: highspeed,
    prompt,
    n: "10",
    stream: "true",
    output_compression: "0",
    aigc_watermark: "false",
    aspect_ratio: "16:9",
    area: "2K",
  });
  assert.equal(form.has("image"), false);
  const parts = form.getAll("image[]");
  assert.equal(parts.length, files.length);
  for (const [index, part] of parts.entries()) {
    assert.ok(part instanceof Blob);
    assert.equal(part.type, files[index].mime);
    assert.deepEqual(Buffer.from(await part.arrayBuffer()), files[index].bytes);
  }
  const base64 = accepted(
    { prompt, stream: "false", response_format: "b64_json", n: 1 },
    multipart
  );
  assert.equal(base64.stream, false);
  assert.equal(base64.format, "b64_json");
  const flags = accepted({ prompt, stream: "0", aigc_watermark: "1" }, multipart);
  assert.ok(flags.body instanceof FormData);
  assert.equal(flags.body.get("stream"), "false");
  assert.equal(flags.body.get("aigc_watermark"), "true");
});

test("multipart rejects masks, unsupported fields, malformed scalars, MIME and file counts", () => {
  for (const invalid of [
    { n: "0" },
    { n: "11" },
    { n: "1.2" },
    { n: "1e0" },
    { stream: "no" },
    { stream: "true", response_format: "b64_json" },
    { aigc_watermark: "" },
    { output_compression: "101" },
    { output_compression: "-1" },
    { mask: "" },
    { image: remote },
    { images: [remote] },
    { disable_prompt_enhanced: "false" },
  ])
    rejected({ prompt, ...invalid }, multipart);
  accepted({ prompt }, { ...edits, files: Array(16).fill(file) });
  for (const files of [
    [],
    Array(17).fill(file),
    [{ ...file, bytes: new Uint8Array() }],
    [{ ...file, mime: "image/jpeg" }],
    [{ ...file, mime: "application/octet-stream" }],
    [{ ...file, mime: "image/svg+xml" }],
  ])
    rejected({ prompt }, { ...edits, files });
});

test("inline and uploaded references check dimensions and a maximum 4:1 aspect ratio", () => {
  for (const [width, height, ok] of [
    [128, 512, true],
    [8192, 2048, true],
    [127, 128, false],
    [8193, 8192, false],
    [513, 128, false],
  ] as const) {
    const bytes = Buffer.from(png);
    bytes.writeUInt32BE(width, 16);
    bytes.writeUInt32BE(height, 20);
    assert.equal(prepare({ prompt }, { ...edits, files: [{ bytes, mime: "image/png" }] }).ok, ok);
    assert.equal(
      prepare({ prompt, image: `data:image/png;base64,${bytes.toString("base64")}` }, edits).ok,
      ok
    );
  }
  for (const mime of ["image/jpg", "image/jpeg"])
    accepted({ prompt }, { ...edits, files: [{ bytes: jpeg, mime }] });
});

test("JPEG marker boundaries and WebP lossless and extended dimension headers", async () => {
  const lossless = await image.clone().webp({ lossless: true }).toBuffer();
  const extended = await image.clone().ensureAlpha(0.5).webp().toBuffer();
  for (const bytes of [lossless, extended]) {
    accepted({ prompt }, { ...edits, files: [{ bytes, mime: "image/webp" }] });
    rejected(
      { prompt },
      { ...edits, files: [{ bytes: bytes.subarray(0, 23), mime: "image/webp" }] }
    );
  }
  for (const bytes of [jpeg.subarray(0, 16), Buffer.from("ffd8ffc00001000000", "hex")]) {
    rejected({ prompt }, { ...edits, files: [{ bytes, mime: "image/jpeg" }] });
  }
});

function box(type: string, ...parts: Buffer[]) {
  const bytes = Buffer.concat([Buffer.alloc(4), Buffer.from(type), ...parts]);
  bytes.writeUInt32BE(bytes.length, 0);
  return bytes;
}

test("HEIC and HEIF use image property dimensions, excluding AVIF and media payload lookalikes", () => {
  const properties = Buffer.alloc(12);
  properties.writeUInt32BE(640, 4);
  properties.writeUInt32BE(480, 8);
  const container = box("iprp", box("ipco", box("ispe", properties)));
  const meta = box("meta", Buffer.alloc(4), container);
  for (const [brand, mime] of [
    ["heic", "image/heic"],
    ["mif1", "image/heif"],
  ]) {
    const ftyp = box("ftyp", Buffer.from(brand), Buffer.alloc(4));
    const bytes = Buffer.concat([ftyp, meta]);
    accepted({ prompt }, { ...edits, files: [{ bytes, mime }] });
    accepted({ prompt, image: `data:${mime};base64,${bytes.toString("base64")}` }, edits);
    for (const invalid of [
      Buffer.concat([ftyp, box("mdat", meta)]),
      bytes.subarray(0, bytes.length - 1),
      Buffer.concat([box("ftyp", Buffer.from("avif"), Buffer.alloc(4)), meta]),
      Buffer.concat([box("ftyp", Buffer.from("mif1"), Buffer.alloc(4), Buffer.from("avif")), meta]),
    ]) {
      rejected({ prompt }, { ...edits, files: [{ bytes: invalid, mime }] });
    }
  }
});

test("HEIF primary dimensions take precedence over unrelated thumbnails and tiles", () => {
  const ftyp = box("ftyp", Buffer.from("heic"), Buffer.alloc(4));
  const pitm = box("pitm", Buffer.from([0, 0, 0, 0, 0, 7]));
  const ipco = box(
    "ipco",
    box("ispe", Buffer.from("000000000000020000000200", "hex")),
    box("ispe", Buffer.from("000000000000004000000040", "hex"))
  );
  for (const property of [1, 2, 3]) {
    const ipma = box(
      "ipma",
      Buffer.from([0, 0, 0, 0, 0, 0, 0, 2, 0, 6, 1, 1, 0, 7, 1, 0x80 | property])
    );
    const meta = box("meta", Buffer.alloc(4), pitm, box("iprp", ipco, ipma));
    const bytes = Buffer.concat([ftyp, meta]);
    assert.equal(
      prepare({ prompt }, { ...edits, files: [{ bytes, mime: "image/heic" }] }).ok,
      property === 1
    );
  }
});

test("64 MiB cap includes JSON encoding, multipart fields and part headers before decoding or copying", () => {
  const chunk = Buffer.alloc(4 * 1024 * 1024);
  const prefix = "data:image/png;base64,";
  const data = prefix + "A".repeat(chunk.length - prefix.length);
  rejected({ prompt, images: Array(16).fill({ image_url: data }) }, edits, 413);
  rejected({ prompt }, { ...edits, files: Array(16).fill({ ...file, bytes: chunk }) }, 413);
  rejected(
    { prompt },
    { ...edits, files: [{ ...file, bytes: Buffer.alloc(64 * 1024 * 1024 + 1) }] },
    413
  );
});
