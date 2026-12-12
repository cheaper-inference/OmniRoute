import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// Regression guard: the provider-page Playground must resolve serviceKinds the
// same way the media-providers pages do (declared kinds unioned with the
// registry-derived media kinds). Media-only providers such as fal-ai declare
// `serviceKinds: []`; reading only the declared list made the panel fall back
// to the LLM chat card, which sent the media API key to a chat endpoint and
// got a 401 that then marked the connection expired.

const root = join(import.meta.dirname, "../..");

const { resolveProviderServiceKinds } = await import("../../open-sse/config/mediaServiceKinds.ts");
const { AI_PROVIDERS } = await import("../../src/shared/constants/providers.ts");

test("fal-ai resolves to image + video, not the llm fallback", () => {
  const declared = (AI_PROVIDERS as Record<string, { serviceKinds?: string[] }>)["fal-ai"]
    ?.serviceKinds;
  const kinds = resolveProviderServiceKinds("fal-ai", declared);
  assert.ok(kinds.includes("image"), `fal-ai should resolve image; got ${kinds.join(",")}`);
  assert.ok(kinds.includes("video"), `fal-ai should resolve video; got ${kinds.join(",")}`);
  assert.ok(!kinds.includes("llm"), "fal-ai has no chat surface");
});

test("ProviderPlaygroundPanel uses the registry-aware serviceKinds resolver", () => {
  const src = readFileSync(
    join(root, "src/app/(dashboard)/dashboard/providers/[id]/components/ProviderPlaygroundPanel.tsx"),
    "utf8"
  );
  assert.ok(
    src.includes("getProviderServiceKinds(providerId, providerEntry?.serviceKinds)"),
    "panel resolves kinds via getProviderServiceKinds"
  );
  assert.ok(
    !/providerEntry\?\.serviceKinds \?\? \[\]/.test(src),
    "panel no longer reads only the declared serviceKinds"
  );
});
