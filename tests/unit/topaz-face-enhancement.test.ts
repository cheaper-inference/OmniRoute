import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "topaz-face-"));
const { handleTopazImageUpscale } = await import("../../open-sse/handlers/imageUpscale/topaz.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
test.after(() => resetDbInstance());

async function enhancementForm(enabled: string | undefined) {
  const forms: FormData[] = [];
  const result = await handleTopazImageUpscale({
    model: "topaz-enhance",
    provider: "topaz",
    providerConfig: { baseUrl: "https://example.com" },
    credentials: { apiKey: "test" },
    body: {
      image: "data:image/png;base64,QUJD",
      face_enhancement: enabled,
      creativity: "45%",
      face_enhancement_creativity: 0.1,
      face_enhancement_strength: 2,
    },
    fetchImpl: async (_url, init) => {
      forms.push(init?.body as FormData);
      return new Response("result", { headers: { "content-type": "image/png" } });
    },
  });
  assert.equal(result.success, true);
  return forms[0];
}

test("Topaz omits face settings when disabled or unspecified", async () => {
  for (const enabled of ["off", undefined]) {
    const form = await enhancementForm(enabled);
    assert.equal(form.get("face_enhancement"), enabled ? "false" : null);
    assert.equal(form.has("face_enhancement_creativity"), false);
    assert.equal(form.has("face_enhancement_strength"), false);
  }
});

test("Topaz prefers percentage creativity and clamps strength when enabled", async () => {
  const form = await enhancementForm("yes");
  assert.equal(form.get("face_enhancement"), "true");
  assert.equal(form.get("face_enhancement_creativity"), "0.45");
  assert.equal(form.get("face_enhancement_strength"), "1");
});
