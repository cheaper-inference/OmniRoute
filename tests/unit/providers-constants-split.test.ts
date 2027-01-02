// Characterization of the providers.ts catalog split (god-file decomposition): the host became a
// barrel that re-exports 10 data catalogs now living under constants/providers/*, and APIKEY is
// merged from 6 semantic family files (apikey/<family>.ts). Locks: the public surface (every catalog
// + helpers still exported), the spread-merge integrity (198 APIKEY entries, no loss/dup), and that
// load-time Zod validation still runs. Pure-data move → behavior must be identical.
// Count was 171 before obsolete provider removals (PR #6675: glhf/kluster/cablyai/inclusionai etc.,
// 171->167) plus #6126 (ClinePass dual-auth): the API-key-only APIKEY_PROVIDERS_GATEWAYS entry was
// removed as a duplicate now that clinepass is OAuth-primary (OAUTH_PROVIDERS.clinepass) with its
// BYOK path admitted through the DUAL_AUTH_APIKEY_PROVIDER_IDS gate instead (167->166), then the
// OpenVecta inference-gateway addition brought it back to 167, then #7246 (Chenzk API gateway)
// brought it to 168, then more additions brought it to 172, then #6650 (g4f.space no-key gateway:
// 5 new sub-path entries — g4f-groq/g4f-gemini/g4f-pollinations/g4f-ollama/g4f-nvidia) brought it
// to 177, then 2 more provider additions in the v3.8.49 cycle brought it to 179, the free-catalog
// expansion (#7840, navy) to 180, the Alibaba/Qwen Cloud regional additions (#7882) to 182, and
// #7887 (5 free-tier providers: ainative/aion/sealion/routeway/nara) to 187, then #8077 (clova-studio/
// internlm/ant-ling, all regional) to 190, then #8161 (sarvam/writer/plamo — writer in frontier-labs,
// sarvam+plamo in regional) to 193, then #8170 (inception/typhoon — inception in frontier-labs,
// typhoon in regional) to 195, then Firecrawl dual search+fetch under SEARCH_PROVIDERS.firecrawl
// (removed specialty-media duplicate) to 194, #8861 (Xiaomi MiMo Token Plan, regional) to 195, and
// the Cheaper Inference gateway (OSS-sponsor reseller, gateways family) to 198 (UnoRouter #9009),
// then later additions to 199; retiring GitHub Models brings it to 198.
// The v3.8.50 free-tier gateway waves (#9631 registry cycle, waves 2-5, #9210 phase 3) grew the
// gateways family to 228 measured on the tip; Puter retired (#10210) and chatanywhere restored
// (base-reds round 3, #9985) are both included in that measurement; Cursor API (specialty-media,
// #10729) brings it to 229; Token Kiosk (gateways, #10722) — merged in the same
// merge-train batch — independently bumped the gateways family too, landing at 231; Freebuff
// (gateways, #10531) brings it to 232. #8864 moves uncloseai (gateways family) into
// NOAUTH_PROVIDERS, dropping the APIKEY_PROVIDERS count to 231. Logfare (gateways, #10987) brings it back to 232.
// #11176 removes hackclub (gateways family), landing at 231.
// The v3.8.50 back-merge (f95b03d) adds Synthetic (specialty-media) and
// Kilo Gateway (gateways); #11434 adds volcengine-agent-plan and
// volcengine-coding-plan (regional family) — both land at 233.
// release/v3.8.51 adds Opper (gateways, #11629) and 1min.ai (gateways, #11631) — lands at 235;
// Perplexity Agent API (#12103) makes it 236;
// UC Direct (#11513, uncensored.com metered Developer API) adds one frontier-labs entry — 237;
// SeekAi (#11786, QuantumNous New-API gateway) adds one gateways entry — 238.
// GreenPT (#13024, 2b9e7fb3e) and EURouter (#13025, 22473dee5) each add one gateways entry — 240.
// Agnes AI China (#13399, cdcde97c7) adds one apikey/regional entry — 241.
// xKiro (#12648, 83fa4328f) adds one apikey entry — 242.
// Lyceum (pay-per-use OpenAI-compatible gateway, 2026-09-20) adds one apikey entry — 243.
// Muse Code device OAuth dual-auth moves `muse-code` from frontier-labs into
// OAUTH_PROVIDERS (same pattern as clinepass/codebuddy-cn) — 242.
// Retiring suno (#14224, 4af4937e) removes one specialty-media apikey entry — 241.
// origin/release/v3.8.52 already measures 242 live APIKEY entries (test still 241, inherited).
// onomeo (gateways) adds one apikey entry — 243.
// Unifically (gateways, #14182) adds one apikey entry — 244.
// BeatAPI (#14875) extracts one aggregator gateway into apikey/beatapi.ts and spreads it
// from the barrel — 245.
// TypeSafe System One (#15278, non-chat `typesafe` credential provider) adds one specialty-media entry — 249.
// ainetcafe (#13862, OpenAI-compatible gateway) adds one apikey/gateways entry — 253.
import { test } from "node:test";
import assert from "node:assert/strict";

const P = await import("../../src/shared/constants/providers.ts");

// Apmix (#14821) adds one apikey/regional entry — 246.
// Token Market (#13191) adds one apikey/gateways entry — measured 248 on the #13191 branch.
// NaN.Builders adds one apikey/gateways entry — 250.
// DaoXE adds one apikey/gateways entry — 251.
// ainetcafe (#13862) adds one apikey/gateways entry — 253.
// Freebuff browser login dual-auth (#15336) moves `freebuff` from gateways into
// OAUTH_PROVIDERS (same pattern as codebuddy-cn/muse-code) — 252.
// Token Harbor (#16315) adds one apikey/gateways entry — 253.
// Runcrate (#18061) adds one apikey/inference-hosts entry — 254.
// Gisoo (#18112) adds one apikey/gateways entry — 255.
// deAPI adds one apikey/specialty-media entry — 256.
// EmpirioLabs AI (#17209) adds one apikey entry in its own extract, apikey/empiriolabs.ts: 257.
// ParalonCloud adds one apikey/inference-hosts entry — 258.
// Replicate, Cerebrium, Hetzner Inference and Grokified (#19206) add four
// apikey/inference-hosts entries — 262.
// Atlas Cloud adds one apikey/gateways entry — 264.
// TTOken adds one apikey/gateways entry — 265.
// JembatanAI adds one apikey/gateways entry — 266.
// CloudGPU adds one apikey/gateways entry — 267.
// W04 adds five API-key providers in apikey/coverage-n1.ts — 272.
// SubQ Decisions adds one apikey/specialty-media entry — 273.
// DotHoosh adds one gateway entry — 274.
// W06 adds six API-key providers in apikey/coverage-c1.ts (+6: 274 -> 280).
// LLMTR adds one API-key provider in the gateways family (+1: 280 -> 281).
// W09 adds seven API-key providers in apikey/coverage-n2.ts (281 → 288).
// W10 adds Inferbase in apikey/coverage-inferbase.ts (288 → 289).
// MartLLM adds one apikey/gateways entry (289 → 290).
// W11 adds JamAI Base in apikey/coverage-jamaibase.ts (290 → 291).
// Radar v2 plan 09 W01 adds seven API-key providers (291 → 298).
// Plan 05 W16 adds nine API-key providers (298 → 307).
// Radar v2 plan 09 W02 adds eight API-key providers (307 → 315).
// Plan 05 W17 adds nine API-key providers (315 → 324).
// Plan 05 W18 adds four API-key providers; Bilibili uses the unauthenticated registry (324 → 328).
// Plan 05 W19 adds nine registry-only API-key providers (328 → 337).
// Plan 05 W20b adds Nace (337 → 338).
// Plan 05 W20c adds ScaleDown in apikey/coverage-w20c.ts (338 → 339).
// W15 (C2) adds six API-key providers (339 → 345).
// Radar v2 plan 09 W05 adds six API-key providers (345 → 351).
// Radar v2 plan 09 W03 and W04 add four API-key providers (351 → 355).
// Radar v2 plan 08 D1 adds five OCR providers in apikey/coverage-d1.ts (355 → 360).
// Plan 05 W20 adds five registry-only API-key providers in apikey/coverage-c5.ts (360 → 365).
// Plan 05 W22 adds six registry-only API-key providers in apikey/coverage-c6.ts (365 → 371).
// Plan 05 W23 adds five API-key providers in apikey/coverage-n4.ts (371 → 376).
// #14308 adds three apikey/regional entries (Ashna, GapGPT, Hooshyar) (376 → 379).
// The prov1b train adds EVREN (#18365), cheapaimodel (#18408), fal-openrouter (#18877),
// AssetFeed (#22281) and BharatCode (#22528) (379 → 384).
// Consolidating the duplicate Moonshot API entry under Kimi (#20090) leaves 383.
// The prov2 train adds Obscurify (#18463), Pareto (#19238), Infomaniak (#19770),
// IteraCompute (#21998), Lunomi (#22689) and Nodecode (#22917) (383 → 389).
// The prov3 train adds ModAPI (#22970), WaveSpeedAI (#20994), TrustedRouter (#21364),
// AIGROW (#20851), Dagon Inference (#21602), FlexAI (#22595) and bf16.ai (#22523) (389 → 396).
// Logfare shut down 2026-12-17 and is removed entirely (396 → 395).
// LunaRoute (#19800) adds one API-key gateway (395 → 396).
// Telnyx Inference adds one API-key inference host (396 → 397).
// fastrun adds its own apikey/fastrun.ts (397 → 398).
// Pinecone, Contextual AI, Lumenfall and Moondream (apikey/coverage-m3.ts), then Vidu and
// Varosity (apikey/coverage-m4.ts) (398 → 404).
// Clarifai, Lambda AI, Galadriel, CrofAI and the duplicate gitlawb-gmi entry are retired
// (404 → 399).
// EU-Jev, AI SENSE, FastGPT Cloud, iAsk and AkashML (apikey/coverage-w12.ts) (399 → 404).
// Coze China (apikey/coverage-w12.ts) (404 → 405).
// Fluence adds one API-key gateway (405 → 406).
// Atlara adds one apikey/gateways entry (406 → 407).
// Hengpan AI Gateway, Hopscotch, Flatkey and Pixel Router add one entry each (407 → 411).
// ImagineArt adds one apikey/specialty-media entry (411 → 412).
// CrowLLM (#21068), Scenepond (#24089), Voight (#24272), Sidehop (#23765), Ainestra Cloud (#24254),
// PopNow (#24273), SparkRay (#24226), OpenKodo (#23604) and NodeHelix (#23586) (412 → 421).
// DropRouter adds one API-key gateway (421 → 422).
// LlamaGate is retired: its API domain is not registered anymore (422 → 421).
// MonsterAPI is retired: the service shut down on 2026-06-30 (421 → 420).
// Chenzk API is retired: its domain expired after the announced shutdown (420 → 419).
// ainetcafe is retired: its API address does not answer anymore (419 → 418).
// Empower is retired: its API address does not answer anymore (418 → 417).
// bailian-coding-plan is merged into qwen-cloud-token-plan: one plan, sold in two consoles (417 → 416).
const APIKEY_PROVIDER_COUNT = 416;

test("barrel still exports every catalog + key helpers", () => {
  for (const name of [
    "NOAUTH_PROVIDERS",
    "OAUTH_PROVIDERS",
    "WEB_COOKIE_PROVIDERS",
    "APIKEY_PROVIDERS",
    "LOCAL_PROVIDERS",
    "SEARCH_PROVIDERS",
    "AUDIO_ONLY_PROVIDERS",
    "UPSTREAM_PROXY_PROVIDERS",
    "CLOUD_AGENT_PROVIDERS",
    "SYSTEM_PROVIDERS",
    "AI_PROVIDERS",
    "ALIAS_TO_ID",
    "ID_TO_ALIAS",
    "getProviderById",
    "getProviderByAlias",
    "resolveProviderId",
  ]) {
    assert.ok(name in P, `missing export: ${name}`);
  }
});

test(`APIKEY_PROVIDERS merges the family files into ${APIKEY_PROVIDER_COUNT} entries (no loss / no dup)`, async () => {
  const keys = Object.keys(P.APIKEY_PROVIDERS);
  assert.equal(keys.length, APIKEY_PROVIDER_COUNT);
  assert.equal(new Set(keys).size, APIKEY_PROVIDER_COUNT, "duplicate keys after spread-merge");
  assert.ok(keys.includes("evren"), "evren must be in APIKEY_PROVIDERS");
  assert.ok(keys.includes("cheapaimodel"), "cheapaimodel must be in APIKEY_PROVIDERS");
  // The family files are a strict partition, so every provider must appear exactly once.
  const families: [string, string][] = [
    ["gateways", "APIKEY_PROVIDERS_GATEWAYS"],
    ["beatapi", "APIKEY_PROVIDERS_BEATAPI"],
    ["bharatcode", "APIKEY_PROVIDERS_BHARATCODE"],
    ["bf16", "APIKEY_PROVIDERS_BF16"],
    ["empiriolabs", "APIKEY_PROVIDERS_EMPIRIOLABS"],
    ["trustedrouter", "APIKEY_PROVIDERS_TRUSTEDROUTER"],
    ["flexai", "APIKEY_PROVIDERS_FLEXAI"],
    ["fastrun", "APIKEY_PROVIDERS_FASTRUN"],
    ["flatkey", "APIKEY_PROVIDERS_FLATKEY"],
    ["nodehelix", "APIKEY_PROVIDERS_NODEHELIX"],
    ["frontier-labs", "APIKEY_PROVIDERS_FRONTIER"],
    ["inference-hosts", "APIKEY_PROVIDERS_INFERENCE"],
    ["enterprise-cloud", "APIKEY_PROVIDERS_ENTERPRISE"],
    ["regional", "APIKEY_PROVIDERS_REGIONAL"],
    ["specialty-media", "APIKEY_PROVIDERS_SPECIALTY"],
    ["coverage-n1", "APIKEY_PROVIDERS_COVERAGE_N1"],
    ["coverage-c1", "APIKEY_PROVIDERS_COVERAGE_C1"],
    ["coverage-c2", "APIKEY_PROVIDERS_COVERAGE_C2"],
    ["coverage-n2", "APIKEY_PROVIDERS_COVERAGE_N2"],
    ["coverage-n3", "APIKEY_PROVIDERS_COVERAGE_N3"],
    ["coverage-c3", "APIKEY_PROVIDERS_COVERAGE_C3"],
    ["coverage-n5", "APIKEY_PROVIDERS_COVERAGE_N5"],
    ["coverage-inferbase", "APIKEY_PROVIDERS_COVERAGE_INFERBASE"],
    ["coverage-jamaibase", "APIKEY_PROVIDERS_COVERAGE_JAMAIBASE"],
    ["coverage-c4", "APIKEY_PROVIDERS_COVERAGE_C4"],
    ["coverage-c5", "APIKEY_PROVIDERS_COVERAGE_C5"],
    ["coverage-c6", "APIKEY_PROVIDERS_COVERAGE_C6"],
    ["coverage-d1", "APIKEY_PROVIDERS_COVERAGE_D1"],
    ["coverage-m3", "APIKEY_PROVIDERS_COVERAGE_M3"],
    ["coverage-m4", "APIKEY_PROVIDERS_COVERAGE_M4"],
    ["coverage-n4", "APIKEY_PROVIDERS_COVERAGE_N4"],
    ["radar-v2-09-w01", "APIKEY_PROVIDERS_RADAR_V2_09_W01"],
    ["radar-v2-09-w02", "APIKEY_PROVIDERS_RADAR_V2_09_W02"],
    ["coverage-w20c", "APIKEY_PROVIDERS_COVERAGE_W20C"],
    ["radar-v2-09-w05", "APIKEY_PROVIDERS_RADAR_V2_09_W05"],
    ["radar-v2-09-w03", "APIKEY_PROVIDERS_RADAR_V2_09_W03"],
    ["coverage-w12", "APIKEY_PROVIDERS_COVERAGE_W12"],
  ];
  let famTotal = 0;
  const seen = new Set<string>();
  for (const [file, exportName] of families) {
    const mod = await import(`../../src/shared/constants/providers/apikey/${file}.ts`);
    const famKeys = Object.keys(mod[exportName]);
    famTotal += famKeys.length;
    for (const k of famKeys) {
      assert.ok(!seen.has(k), `provider ${k} appears in more than one family`);
      seen.add(k);
    }
  }
  assert.equal(
    famTotal,
    APIKEY_PROVIDER_COUNT,
    `families must partition all ${APIKEY_PROVIDER_COUNT} providers`
  );
  assert.ok(seen.has("evren"), "evren must live in a family file");
  assert.ok(seen.has("cheapaimodel"), "cheapaimodel must live in a family file");
});

// InfCode (#18820, prov3 train) adds one OAuth provider, "inf-code" (33 → 34).
// Mistral Vibe (#21601, prov4 train) adds one more, "mistral-vibe" (34 → 35).
// Hermes Ultra adds one more, "google-ai-ultra-hermes" (35 → 36).
// megabrain is retired at its operator's request (36 → 35), and so is renderhour (35 → 34).
test("OAuth catalog includes 34 providers, including both QwenWork editions and Hermes Ultra", () => {
  assert.equal(Object.keys(P.OAUTH_PROVIDERS).length, 34);
  assert.ok(P.OAUTH_PROVIDERS["inf-code"], "inf-code must be in the OAuth catalog");
  assert.equal(P.OAUTH_PROVIDERS.qwenwork.alias, "qww");
  assert.equal(P.OAUTH_PROVIDERS["qwenwork-enterprise"].alias, "qwwe");
  assert.equal(P.OAUTH_PROVIDERS["mistral-vibe"].alias, "mvibe");
});

test("AI_PROVIDERS Proxy aggregates all sections; lookups resolve", () => {
  const ai = P.AI_PROVIDERS;
  assert.ok(Object.keys(ai).length > 200);
  assert.ok(P.getProviderById("openai"));
  assert.ok(P.getProviderById("claude"));
  // a moved catalog is reachable through the barrel re-export
  assert.ok(P.APIKEY_PROVIDERS.openai);
});

test("each extracted data module is importable on its own", async () => {
  const mods = [
    ["noauth", "NOAUTH_PROVIDERS"],
    ["oauth", "OAUTH_PROVIDERS"],
    ["web-cookie", "WEB_COOKIE_PROVIDERS"],
    ["local", "LOCAL_PROVIDERS"],
    ["search", "SEARCH_PROVIDERS"],
    ["audio", "AUDIO_ONLY_PROVIDERS"],
    ["upstream-proxy", "UPSTREAM_PROXY_PROVIDERS"],
    ["cloud-agent", "CLOUD_AGENT_PROVIDERS"],
    ["system", "SYSTEM_PROVIDERS"],
  ];
  for (const [file, name] of mods) {
    const m = await import(`../../src/shared/constants/providers/${file}.ts`);
    assert.ok(m[name] && typeof m[name] === "object", `${file}.ts must export ${name}`);
  }
});
