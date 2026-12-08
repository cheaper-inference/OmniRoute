import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { computeFreeCatalogCounts } from "@omniroute/open-sse/config/freeModelCatalog.counts.ts";
import { AUDIO_ONLY_PROVIDERS } from "@/shared/constants/providers.ts";
import type { AudioFreeQuota } from "@/shared/constants/providers/audio.ts";

import { membershipFromProviderConstants } from "./_helpers/providerAccessMembership.ts";

const quotas = {
  deepgram: { amount: 200, unit: "usd", period: "once" },
  assemblyai: { amount: 50, unit: "usd", period: "once" },
  elevenlabs: { amount: 10_000, unit: "credits", period: "month" },
  cartesia: { amount: 20_000, unit: "credits", period: "month" },
  gladia: { amount: 50, unit: "credits", period: "once" },
  "rev-ai": { amount: 5, unit: "hours", period: "once" },
  speechmatics: { amount: 100, unit: "usd", period: "once" },
  "aws-polly": { amount: 100, unit: "usd", period: "once" },
} satisfies Partial<Record<keyof typeof AUDIO_ONLY_PROVIDERS, Omit<AudioFreeQuota, "checkedAt">>>;

const voiceProviders: Record<
  string,
  { id: string; hasFree?: boolean; freeQuota?: AudioFreeQuota }
> = AUDIO_ONLY_PROVIDERS;

for (const [id, quota] of Object.entries(quotas)) {
  test(`${id} records its free quota in the provider's unit and period`, () => {
    assert.deepEqual(voiceProviders[id].freeQuota, { ...quota, checkedAt: "2026-12-07" });
  });
}

test("voice providers with quotas have a free offer and Soniox has no free offer", () => {
  for (const [id, provider] of Object.entries(voiceProviders)) {
    if (provider.freeQuota) assert.equal(provider.hasFree, true, id);
  }

  assert.equal(voiceProviders.soniox.hasFree, false);
  assert.equal(voiceProviders.soniox.freeQuota, undefined);
});

test("Gladia and Speechmatics no longer advertise monthly hours in the audio registry", () => {
  const source = readFileSync(
    new URL("../../open-sse/config/audioRegistry.ts", import.meta.url),
    "utf8"
  );
  for (const id of ["gladia", "speechmatics"]) {
    const entry = source.match(new RegExp(`^  ${id}: \\{\\n([\\s\\S]*?)^  \\},`, "m"));
    assert.ok(entry, id);
    const comments = entry[1].match(/^\s*\/\/.*$/gm) ?? [];
    assert.doesNotMatch(comments.join("\n"), /\b(?:hours?|h)\s*\/\s*month\b/i, id);
  }
});

test("the LLM free-offer count excludes audio-only providers", () => {
  const llmFreeProviderIds = new Set<string>();
  const { providersWithFreeOffer } = computeFreeCatalogCounts({
    membershipOf(id) {
      llmFreeProviderIds.add(id);
      return membershipFromProviderConstants(id);
    },
  });

  assert.ok(providersWithFreeOffer.total > 0);
  assert.equal(llmFreeProviderIds.size, providersWithFreeOffer.total);
  for (const id of Object.keys(AUDIO_ONLY_PROVIDERS)) {
    assert.equal(llmFreeProviderIds.has(id), false, id);
  }
});
