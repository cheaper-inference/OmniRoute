// Reserved provider prefixes — compatible-node prefix guard (TDD, tokenrouter bug).
//
// Bug: an operator-created openai-compatible node with prefix "tokenrouter" was
// accepted at creation time, but the runtime model resolver
// (src/sse/services/model.ts) treats built-in registry ids/aliases as reserved
// and skips the node lookup — so `tokenrouter/qwen/...` routed to the BUILT-IN
// tokenrouter provider ("No active credentials for provider: tokenrouter")
// instead of the operator's node. The same node addressed by its internal id
// worked fine. Fix: reject reserved prefixes at the write path (node
// create/update schemas) so the misconfiguration can no longer be created.
//
// The reserved set is shared between the runtime guard and the validation
// schemas via src/shared/constants/reservedProviderPrefixes.ts (single source of
// truth). Live set semantics mirror the old inline guard exactly; exact retired
// ids remain reserved after registry removal and use trim + lowercase matching:
//   - REGISTRY entry ids + aliases, plus retired ids;
//   - live ids remain case-sensitive (mixed-case "TokenRouter" does NOT collide);
//   - manual alias ids that live outside REGISTRY (xiaomi/llamacpp/aq) are NOT
//     included — verified they do not intercept nodes at runtime.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-reserved-prefix-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providerNodesRoute = await import("../../src/app/api/provider-nodes/route.ts");
const providerNodesIdRoute = await import("../../src/app/api/provider-nodes/[id]/route.ts");
const { createProviderNodeSchema, updateProviderNodeSchema } =
  await import("../../src/shared/validation/schemas.ts");
const { RESERVED_PROVIDER_PREFIXES, isReservedProviderPrefix, RESERVED_PREFIX_COUNT } =
  await import("../../src/shared/constants/reservedProviderPrefixes.ts");
const { buildReservedPrefixes, getProviderPrefixIndex } =
  await import("../../src/lib/providerNodePrefixes.ts");
const providerNodesDb = await import("../../src/lib/db/providers/nodes.ts");
const { isCommonChatGptWebRetiredProviderId } =
  await import("../../src/shared/constants/chatgptWebRetirement.ts");

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

// Minimal response-body shapes (no `any` — new eslint violations must be fixed,
// not suppressed). `unknown` fields are narrowed through helpers before use.
type ValidationDetail = { field: string; message: string };
type ValidationBody = { error?: { details?: ValidationDetail[] } };
type NodeBody = { node?: { id?: string; prefix?: string } };

function asValidationBody(value: unknown): ValidationBody {
  return value && typeof value === "object" ? (value as ValidationBody) : {};
}

function asNodeBody(value: unknown): NodeBody {
  return value && typeof value === "object" ? (value as NodeBody) : {};
}

function findPrefixDetail(body: unknown): ValidationDetail | undefined {
  const details = asValidationBody(body).error?.details ?? [];
  return details.find((d) => d.field === "prefix");
}

function makeCreateRequest(body: Record<string, unknown>) {
  return new Request("http://localhost/api/provider-nodes", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

function makeUpdateRequest(id: string, body: Record<string, unknown>) {
  return new Request(`http://localhost/api/provider-nodes/${id}`, {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

test.beforeEach(async () => {
  await resetStorage();
});

test.after(async () => {
  await resetStorage();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// ──── Shared module ────

test("shared set contains REGISTRY ids and aliases (tokenrouter + trk)", () => {
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("tokenrouter"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("trk"), true);
});

test("legacy Moonshot API prefix remains reserved after consolidation", () => {
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("moonshot"), true);
  assert.equal(isReservedProviderPrefix("moonshot"), true);
  assert.equal(
    createProviderNodeSchema.safeParse({ name: "Shadow", prefix: "moonshot", apiType: "chat" })
      .success,
    false
  );
  assert.equal(updateProviderNodeSchema.safeParse({ prefix: "moonshot" }).success, false);
});

test("shared guard keeps retired Felo ids reserved after registry removal", () => {
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("felo-web"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("felo"), true);
  assert.equal(isReservedProviderPrefix(" FeLo-Web "), true);
  assert.equal(isReservedProviderPrefix("\u00a0FELO\uFEFF"), true);
});

test("shared guard keeps retired Qwen Web ids reserved after registry removal", () => {
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("qwen-web"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("qw"), true);
  assert.equal(isReservedProviderPrefix(" QwEn-WeB "), true);
  assert.equal(isReservedProviderPrefix("\u00a0QW\uFEFF"), true);
});

test("shared guard keeps retired Logfare id reserved after registry removal", () => {
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("logfare"), true);
  assert.equal(isReservedProviderPrefix("logfare"), true);
  assert.equal(isReservedProviderPrefix(" LOGFARE "), true);
  assert.equal(
    createProviderNodeSchema.safeParse({ name: "Shadow", prefix: "logfare", apiType: "chat" })
      .success,
    false
  );
  assert.equal(updateProviderNodeSchema.safeParse({ prefix: "logfare" }).success, false);
});

test("clean-room ChatGPT Web and its retired alias stay reserved without capturing Codex variants", () => {
  assert.equal(isReservedProviderPrefix("chatgpt-web"), true);
  for (const prefix of ["cgpt-web", " CGPT-Web ", "CGPT-WEB"]) {
    assert.equal(isReservedProviderPrefix(prefix), true, `${prefix} must stay reserved`);
  }
  assert.equal(buildReservedPrefixes().has("chatgpt-web"), true);
  assert.equal(buildReservedPrefixes().has("cgpt-web"), true);

  for (const prefix of ["chatgpt-web-codex", "cgpt-codex"]) {
    assert.equal(isReservedProviderPrefix(prefix), true, `${prefix} remains a live built-in`);
    assert.equal(isCommonChatGptWebRetiredProviderId(prefix), false);
  }
  assert.equal(isReservedProviderPrefix("ChatGPT-Web"), false);
  assert.equal(isReservedProviderPrefix("chatgpt-web-preview"), false);
  assert.equal(isCommonChatGptWebRetiredProviderId("chatgpt-web-preview"), false);
});

test("mixed-case legacy aliases stay retired while live ids retain case-sensitive semantics", async () => {
  for (const [index, prefix] of ["ChatGPT-Web", "CGPT-WEB"].entries()) {
    const id = `openai-compatible-retired-prefix-${index}`;
    await providerNodesDb.createProviderNode({
      id,
      type: "openai-compatible",
      name: `Retired mixed-case prefix ${index}`,
      prefix,
      apiType: "chat",
      baseUrl: "https://retired.example.invalid/v1",
    });
  }

  const index = await getProviderPrefixIndex();
  assert.equal(index.entries.get("ChatGPT-Web")?.status, "unique");
  assert.equal(index.prefixToNode.has("ChatGPT-Web"), true);
  assert.equal(index.entries.get("CGPT-WEB")?.status, "reserved");
  assert.equal(index.prefixToNode.has("CGPT-WEB"), false);
});

test("shared set is case-sensitive like the runtime guard", () => {
  assert.equal(isReservedProviderPrefix("TokenRouter"), false);
  assert.equal(isReservedProviderPrefix("TOKENROUTER"), false);
  assert.equal(isReservedProviderPrefix("tokenrouter"), true);
});

test("shared set excludes manual aliases that never intercept nodes at runtime", () => {
  // Verified against src/sse/services/model.ts behavior: xiaomi/llamacpp/aq are
  // not REGISTRY members and do NOT shadow compatible nodes, so rejecting them
  // would be a false positive.
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("qwen"), false);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("xiaomi"), false);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("llamacpp"), false);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("aq"), false);
});

test("shared set size includes live REGISTRY and retired Designer + Felo + Qwen Web prefixes", () => {
  // 2026-08-30: 398 → 400 with Perplexity Agent API (#12103) and the second prefix the same
  // afternoon batch registered — computed, not hand-derived (see the note below).
  // Computed (not hand-derived) after combining Designer's 2 retired
  // ids/aliases with Felo's 2 retired ids/aliases and Qwen Web's 2 retired
  // ids/aliases (qwen-web's REGISTRY id/alias were identical strings, so its
  // live-REGISTRY contribution was 1 unique member; retiring it removes that
  // 1 and adds 2 distinct tombstones "qwen-web"/"qw", a net +1) on top of the
  // live REGISTRY walk, minus the 3 GPL-derived Raycast/Hailuo Web
  // ids/aliases removed from REGISTRY by #11691's migration 166.
  // #11513: the two UC providers add four REGISTRY prefixes — the persona id "uc" +
  // alias "ucn", and the Developer API id "uc-direct" + alias "ucd" (402 → 406).
  // #12389: the gemini-business registry entry adds its id "gemini-business" and
  // alias "gembiz" to the REGISTRY walk (406 → 408).
  // 2026-09-02: a keyless provider was removed at its operator's request, taking its id and
  // alias out of the REGISTRY walk (408 → 406).
  // #11786: SeekAi adds id "seekai" + alias "ska" (406 → 408).
  // #13024 (2b9e7fb3e) GreenPT and #13025 (22473dee5) EURouter each add one REGISTRY member (id ==
  // alias); #13277 (02128f334) registers Arcee AI, adding id "arcee-ai" + alias "arcee" (408 → 412).
  // #13399 (cdcde97c7) registers Agnes AI (China): id "agnes-cn" + alias "agnescn" — the only
  // two provider-level members added since (412 -> 414); everything else in that range is
  // model ids. Same entry that moved the apikey/regional count to 241 in #13905.
  // #13131 then retires `chipotle`/`pepper` (dead upstream), removing its id "chipotle" and
  // alias "pepper" from the REGISTRY walk (414 -> 412) — the two land back on the same total.
  // #12648 registers xKiro: id "xkiro" with no separate alias — a single REGISTRY
  // member (412 -> 413).
  // Base 413. Lyceum (pay-per-use OpenAI-compatible gateway, 2026-09-20, #12474) registers
  // id "lyceum" PLUS a distinct alias — two REGISTRY members, not one (413 -> 415). #12474's
  // own comment said "identical alias" and left this assertion at 414, so the release tip
  // carries this test RED; measured directly on origin/release/v3.8.51 (198b3bfd), the live
  // set is 415. #14217 then retires gemini-business (protocol death, no live account to
  // validate a rewrite against — see docs/reference/REMOVED_PROVIDERS.md), removing its id
  // "gemini-business" and alias "gembiz" from the REGISTRY walk and adding no tombstones
  // (415 -> 413). Measured, not hand-derived: RESERVED_PROVIDER_PREFIXES.size on this head.
  // Reconciled 2026-09-23: #14468 (suno retirement) landed on the tip first, which already
  // measured 413 there; with gemini-business also retired on top of it the live set is 412
  // (413 -> 412). Measured, not hand-derived: RESERVED_PROVIDER_PREFIXES.size on this head.
  // origin/release/v3.8.52 already measures 413 (test still 412, inherited).
  // onomeo registers id "onomeo" with the same alias — one REGISTRY member (413 -> 414).
  // Unifically (#14182) registers id "unifically" with the same alias — one REGISTRY member
  // (414 -> 415). BeatAPI (#14875) registers id "beatapi" with an identical alias — one more
  // (415 -> 416). Measured, not hand-derived: RESERVED_PROVIDER_PREFIXES.size.
  // ChatPlayground (#12690) registers id "chatplayground" and alias "cpl" — two more
  // (416 -> 418). Measured: RESERVED_PROVIDER_PREFIXES.size after #12690 and #14875 both landed.
  // notrack-web (#12534): registry entry registers its id "notrack-web" + alias "ntw"
  // (two new members, 418 -> 420). Do not fold this into a generic catalog bump — the
  // dedicated notrack-web prefix test below is the regression lock for this provider.
  // Apmix (#14821) registers id "apmix" with the same alias — one more (420 -> 421).
  // Token Market (#13191) registers id "tokenmarket" with the same alias — one more.
  // Twinmind (#14131) registers id "twinmind" and alias "tm" — two more.
  // SYNTX.ai (#14269) registers id "syntx" and alias "stx" — two more.
  // CodeBuddy International (#15173) adds id "codebuddy-intl" plus alias "cbai" (429 -> 431).
  // Measured on the merged tree: RESERVED_PROVIDER_PREFIXES.size = 431.
  // The current catalog removes the Free provider id and oc alias (432 -> 430).
  // ainetcafe (#13862) registers id "ainetcafe" with the same alias — one more (432 -> 433).
  // Token Harbor (#16315) registers id "tokenharbor" with the same alias — one more
  // (433 -> 434). Measured on the merged tree: RESERVED_PROVIDER_PREFIXES.size = 434.
  // Runcrate (#18061) registers id "runcrate" with the same alias — one more
  // (434 -> 435). Measured on the merged tree: RESERVED_PROVIDER_PREFIXES.size = 435.
  // Gisoo (#18112) adds id and alias "gisoo" (+1 distinct prefix: 435 -> 436).
  // MiniMax Code (#17286) registers id "minimax-code" and alias "mmcode" — two
  // more (436 -> 438).
  // EmpirioLabs AI (#17209) registers id "empiriolabs" with the same alias (+1: 438 -> 439).
  // ParalonCloud registers id "paraloncloud" plus alias "paralon" (+2: 439 -> 441).
  // MegaBrain (#18129) registers id "megabrain" and alias "mb" (+2: 441 -> 443).
  // Sign in with ChatGPT (#15201) registers id "chatgpt" with the same alias (+1: 443 -> 444).
  // opencode-server (#16995) registers id "opencode-server" plus the distinct alias "ocs" —
  // two more (444 -> 446).
  // Replicate, Cerebrium, Hetzner and Grokified (#19206) add four distinct prefixes (+4: 446 -> 450).
  // Atlas Cloud reserves its id "atlascloud" and alias "ac" (450 -> 452).
  // TTOken registers id and alias "ttoken" (+1: 452 -> 453).
  // JembatanAI registers its id and the alias "jai" (+2 distinct prefixes: 453 -> 455).
  // CloudGPU adds its id "cloudgpu" and alias "cgpu" (455 -> 457).
  // The five W04 providers have aliases matching their IDs (+5: 457 -> 462).
  // SubQ Decisions adds one shared provider id and alias (462 -> 463).
  // DotHoosh reserves its id and the distinct alias "dh" (+2: 463 -> 465).
  // The six W06 providers also use their IDs as aliases (+6: 465 -> 471).
  // LLMTR reserves its id and its short alias (+2: 471 -> 473).
  // QwenWork and QwenWork Enterprise add their IDs and aliases (+4: 473 -> 477),
  // W09 reserves seven provider IDs (477 -> 484) and W10 adds Inferbase (484 -> 485),
  // measured by the prefix probe.
  // MartLLM adds its canonical id and the mll alias (+2: 485 -> 487).
  // W11 reserves the JamAI Base ID as its alias (487 -> 488).
  // Radar v2 plan 09 W01 adds seven distinct prefixes with matching IDs and aliases.
  // Plan 05 W16 reserves nine provider IDs as aliases (495 → 504).
  // Radar v2 plan 09 W02 adds eight distinct prefixes with matching IDs and aliases (504 → 512).
  // Plan 05 W17 adds nine prefixes with matching IDs and aliases (512 → 521).
  // Plan 05 W18 reserves five provider IDs as aliases (521 → 526).
  // Plan 05 W19 adds nine providers whose aliases match their IDs (526 → 535).
  // PiAPI, GoAPI and LaoZhang reserve their IDs and the pi/ggo/lz aliases (+6: 535 → 541).
  // Plan 05 W20b: Nace uses the same provider ID and alias (541 → 542).
  // Plan 05 W20c reserves the ScaleDown ID as its alias (542 → 543).
  // W15 (C2) adds six API-key providers (543 → 549).
  // Radar v2 plan 09 W05 adds six API-key providers (549 → 555).
  // Radar v2 plan 09 W03 and W04 add four API-key providers (555 → 559).
  // Plan 05 W20 adds five providers whose aliases match their IDs (559 → 564).
  // Plan 05 W22 adds six providers whose aliases match their IDs (564 → 570).
  // Plan 05 W23 adds five providers whose aliases match their IDs (570 → 575).
  // Rosebud registers id and alias "rosebud" (+1: 575 → 576).
  // #14308 registers Ashna, GapGPT and Hooshyar (id == alias each): +3 (576 → 579).
  // The prov1b train registers EVREN (#18365), cheapaimodel (#18408), fal-openrouter (#18877)
  // and BharatCode (#22528), each id == alias: +4 (579 → 583).
  // The prov2 train registers Obscurify (#18463), Pareto (#19238), Lunomi (#22689) and
  // Nodecode (#22917), each id == alias (+4), plus Infomaniak (#19770, alias imk) and
  // IteraCompute (#21998, alias ic), id and alias each (+4): 583 → 591.
  // The prov3 train registers ModAPI (#22970), TrustedRouter (#21364), AIGROW (#20851),
  // Dagon Inference (#21602), FlexAI (#22595) and bf16.ai (#22523), each id == alias (+6),
  // plus InfCode (#18820, id inf-code and alias infc, +2): 591 → 599.
  // Logfare shut down 2026-12-17 and is removed entirely; its id == alias was a
  // single reserved prefix (599 → 598), then the retirement tombstone in
  // RUNTIME_RETIRED_PROVIDER_IDS keeps that one prefix reserved (598 → 599) so
  // stale pins fail closed instead of falling back to a combo or a custom node.
  // Mistral Vibe (#21601) registers id "mistral-vibe" and alias "mvibe" (+2: 599 → 601).
  // #21021 retires tencent-aistudio-web (its chat endpoint answers HTTP 405; see
  // docs/reference/REMOVED_PROVIDERS.md): its id "tencent-aistudio-web" and alias "tasw"
  // leave the REGISTRY walk (601 → 599), and both join RUNTIME_RETIRED_PROVIDER_IDS as
  // tombstones (599 → 601), as the logfare and qwen-web retirements did, so a stale pin
  // fails closed instead of reaching a homonymous combo or a custom node.
  // google-ai-ultra-hermes (alias gau) adds two reserved prefixes (+2: 601 → 603).
  // #23000 retires tinycms-web the same way: its id "tinycms-web" and alias "tcw" leave
  // the REGISTRY walk (603 → 601) and join RUNTIME_RETIRED_PROVIDER_IDS as tombstones
  // (601 → 603), so the count stays and a stale pin still fails closed.
  // LunaRoute (#19800) reserves its ID and the distinct alias "lr" (603 → 605).
  // Telnyx reserves its ID, which is also its alias (605 → 606).
  // fastrun registers id == alias "fastrun" (+1: 606 → 607).
  // megabrain is retired at its operator's request: its id "megabrain" and alias "mb"
  // leave the REGISTRY walk (607 → 605) and join RUNTIME_RETIRED_PROVIDER_IDS as
  // tombstones (605 → 607), so the count stays and a stale pin still fails closed.
  // renderhour is retired at its operator's request. It served media only, so it was never in
  // the REGISTRY walk: its tombstone adds one prefix (607 → 608).
  // Moondream registers id == alias (608 → 609).
  // Clarifai, Lambda AI, Galadriel, CrofAI, PlayHT and the duplicate gitlawb-gmi entry are
  // retired: their ids and aliases are tombstones in RUNTIME_RETIRED_PROVIDER_IDS. Only
  // "clarifai" and "playht" were not reserved before (609 → 611).
  // EU-Jev, AI SENSE, FastGPT Cloud, iAsk and AkashML register id == alias (611 → 616).
  // Coze China registers id == alias (616 → 617).
  // Fluence registers id "fluence" and alias "fluence" (one prefix, +1: 617 → 618).
  // Atlara reserves its id "atlara" and alias "atl" (618 → 620).
  // Flatkey, Hengpan AI Gateway and Hopscotch register id == alias (620 → 623).
  // CrowLLM, Scenepond, Sidehop, Ainestra Cloud, PopNow, SparkRay, OpenKodo and NodeHelix register
  // id == alias; Voight reserves its id and the alias "vgt" (623 → 633).
  // DropRouter uses the same provider ID and alias (633 → 634).
  // Empower is retired. It had no registry entry, so its tombstone adds one prefix (634 → 635).
  // HIPS uses the same provider ID and alias (635 → 636).
  assert.equal(RESERVED_PREFIX_COUNT, 636);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("empower"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("droprouter"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("flatkey"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("popnow"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("sparkray"), true);
  assert.equal(isReservedProviderPrefix("SparkRay"), false);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("renderhour"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("ainestra"), true);
  for (const id of [
    "clarifai",
    "lambda-ai",
    "lambda",
    "galadriel",
    "crof",
    "playht",
    "gitlawb-gmi",
    "glb-gmi",
  ]) {
    assert.equal(RESERVED_PROVIDER_PREFIXES.has(id), true, id);
  }
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("tinycms-web"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("tcw"), true);
  assert.equal(isReservedProviderPrefix(" TCW "), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("tencent-aistudio-web"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("tasw"), true);
  assert.equal(isReservedProviderPrefix(" TASW "), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("lunaroute"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("lr"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("openkodo"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("nodehelix"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("mistral-vibe"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("mvibe"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("rosebud"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("evren"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("fal-openrouter"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("bf16"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("fastrun"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("obscurify"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("pareto"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("infomaniak"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("imk"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("lunomi"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("atlara"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("atl"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("hopscotch"), true);
  for (const id of ["getnadir", "vispark-in", "zerogpu", "darkbloom", "clfaigateway"]) {
    assert.equal(RESERVED_PROVIDER_PREFIXES.has(id), true, id);
  }
  for (const id of [
    "pipellm",
    "matrixorigin",
    "jiekou",
    "tokenfactory",
    "tokenplus",
    "tokenflux",
  ]) {
    assert.equal(RESERVED_PROVIDER_PREFIXES.has(id), true, id);
  }
  for (const id of ["merkium", "gonka-broker", "moark", "munito", "experiential-labs"]) {
    assert.equal(RESERVED_PROVIDER_PREFIXES.has(id), true, id);
  }
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("aigrow"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("scaledown"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("atlara"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("atl"), true);
  for (const id of ["bilibili-index-translate", "hanzo", "unisound", "infini-ai", "router9"]) {
    assert.equal(RESERVED_PROVIDER_PREFIXES.has(id), true, id);
  }
  for (const id of [
    "compactif",
    "helicone",
    "therouter",
    "hostinger",
    "inferenceapis",
    "parasail",
    "prisminference",
    "openinfer",
    "scx",
  ]) {
    assert.equal(RESERVED_PROVIDER_PREFIXES.has(id), true, id);
  }
  for (const id of ["gizmo", "kiosapi", "plugsky", "septor"]) {
    assert.equal(RESERVED_PROVIDER_PREFIXES.has(id), true, id);
  }
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("atlascloud"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("ac"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("dagon"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("telnyx"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("ttoken"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("dothoosh"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("dh"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("jembatanai"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("jai"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("cloudgpu"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("cgpu"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("subq"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("nace"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("llmtr"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("lt"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("martllm"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("mll"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("voight"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("vgt"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("opencode-server"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("ocs"), true);
  for (const id of ["replicate", "cerebrium", "hetzner", "grokified", "obscurify"]) {
    assert.equal(RESERVED_PROVIDER_PREFIXES.has(id), true);
  }
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("ainetcafe"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("tokenharbor"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("runcrate"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("gisoo"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("minimax-code"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("mmcode"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("empiriolabs"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("megabrain"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("mb"), true);
  assert.equal(isReservedProviderPrefix(" MB "), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("chatgpt"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("trustedrouter"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("inf-code"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("infc"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("cheapaimodel"), true);
});

test("notrack-web registry id and alias stay reserved", () => {
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("notrack-web"), true);
  assert.equal(RESERVED_PROVIDER_PREFIXES.has("ntw"), true);
  assert.equal(isReservedProviderPrefix("notrack-web"), true);
  assert.equal(isReservedProviderPrefix("ntw"), true);
});

test("isReservedProviderPrefix rejects non-string input", () => {
  assert.equal(isReservedProviderPrefix(undefined), false);
  assert.equal(isReservedProviderPrefix(null), false);
  assert.equal(isReservedProviderPrefix(42), false);
});

// ──── Schema-level guard ────

test("createProviderNodeSchema rejects reserved prefix 'tokenrouter'", () => {
  const result = createProviderNodeSchema.safeParse({
    name: "TokenRouter Node",
    prefix: "tokenrouter",
    apiType: "chat",
    baseUrl: "https://api.tokenrouter.com/v1",
  });
  assert.equal(result.success, false);
  if (!result.success) {
    const prefixIssue = result.error.issues.find((i) => i.path[0] === "prefix");
    assert.ok(prefixIssue, "expected a 'prefix' issue");
    assert.match(prefixIssue.message, /reserved/i);
    assert.match(prefixIssue.message, /tokenrouter/);
  }
});

test("createProviderNodeSchema rejects reserved alias 'trk'", () => {
  const result = createProviderNodeSchema.safeParse({
    name: "TRK Node",
    prefix: "trk",
    apiType: "chat",
  });
  assert.equal(result.success, false);
});

test("provider node schemas reject retired Felo prefixes and normalized variants", () => {
  for (const prefix of ["felo-web", "felo", " FeLo-Web ", "\u00a0FELO\uFEFF"]) {
    const created = createProviderNodeSchema.safeParse({
      name: "Retired prefix",
      prefix,
      apiType: "chat",
    });
    assert.equal(created.success, false, `create must reject ${JSON.stringify(prefix)}`);

    const updated = updateProviderNodeSchema.safeParse({
      name: "Retired prefix",
      prefix,
      baseUrl: "https://retired.example.invalid/v1",
    });
    assert.equal(updated.success, false, `update must reject ${JSON.stringify(prefix)}`);

    const preset = createProviderNodeSchema.safeParse({
      preset: "vibeproxy-openai",
      prefix,
      baseUrl: "http://localhost:8317",
    });
    assert.equal(preset.success, false, `preset create must reject ${JSON.stringify(prefix)}`);
  }
});

test("provider node schemas reject retired Qwen Web prefixes and normalized variants", () => {
  for (const prefix of ["qwen-web", "qw", " QwEn-WeB ", "\u00a0QW\uFEFF"]) {
    const created = createProviderNodeSchema.safeParse({
      name: "Retired prefix",
      prefix,
      apiType: "chat",
    });
    assert.equal(created.success, false, `create must reject ${JSON.stringify(prefix)}`);

    const updated = updateProviderNodeSchema.safeParse({
      name: "Retired prefix",
      prefix,
      baseUrl: "https://retired.example.invalid/v1",
    });
    assert.equal(updated.success, false, `update must reject ${JSON.stringify(prefix)}`);

    const preset = createProviderNodeSchema.safeParse({
      preset: "vibeproxy-openai",
      prefix,
      baseUrl: "http://localhost:8317",
    });
    assert.equal(preset.success, false, `preset create must reject ${JSON.stringify(prefix)}`);
  }
});

test("provider-node schemas reject the live canonical id and normalized retired alias", () => {
  for (const prefix of ["chatgpt-web", "cgpt-web", "CGPT-WEB"]) {
    const createResult = createProviderNodeSchema.safeParse({
      name: "Retired provider shadow",
      prefix,
      apiType: "chat",
      baseUrl: "https://example.invalid/v1",
    });
    assert.equal(createResult.success, false, `create accepted ${prefix}`);

    const updateResult = updateProviderNodeSchema.safeParse({
      name: "Retired provider shadow",
      prefix,
    });
    assert.equal(updateResult.success, false, `update accepted ${prefix}`);
  }

  const mixedCaseLiveId = createProviderNodeSchema.safeParse({
    name: "Case-sensitive compatible node",
    prefix: "ChatGPT-Web",
    apiType: "chat",
    baseUrl: "https://example.invalid/v1",
  });
  assert.equal(mixedCaseLiveId.success, true);
});

test("createProviderNodeSchema accepts mixed-case 'TokenRouter' (no runtime collision)", () => {
  const result = createProviderNodeSchema.safeParse({
    name: "Case Test",
    prefix: "TokenRouter",
    apiType: "chat",
  });
  assert.equal(result.success, true);
});

test("createProviderNodeSchema accepts non-reserved prefixes", () => {
  for (const prefix of ["my-gateway", "llamacpp", "aq", "xiaomi"]) {
    const result = createProviderNodeSchema.safeParse({
      name: "Free Prefix",
      prefix,
      apiType: "chat",
    });
    assert.equal(result.success, true, `prefix "${prefix}" should be accepted`);
  }
});

test("updateProviderNodeSchema rejects reserved prefix", () => {
  const result = updateProviderNodeSchema.safeParse({
    name: "Renamed",
    prefix: "openai",
  });
  assert.equal(result.success, false);
});

test("updateProviderNodeSchema accepts non-reserved prefix", () => {
  const result = updateProviderNodeSchema.safeParse({
    name: "Renamed",
    prefix: "still-fine",
    baseUrl: "https://renamed.example.com/v1",
  });
  assert.equal(result.success, true);
});

// ──── Route-level guard (POST /api/provider-nodes) ────

test("provider nodes route returns 400 with prefix issue for reserved prefix", async () => {
  const response = await providerNodesRoute.POST(
    makeCreateRequest({
      name: "TokenRouter Node",
      prefix: "tokenrouter",
      apiType: "chat",
      baseUrl: "https://api.tokenrouter.com/v1",
    })
  );
  assert.equal(response.status, 400);
  const detail = findPrefixDetail(await response.json());
  assert.ok(detail, "expected a prefix validation detail");
  assert.match(detail.message, /reserved/i);
});

test("provider nodes route still creates non-reserved nodes", async () => {
  const response = await providerNodesRoute.POST(
    makeCreateRequest({
      name: "Good Node",
      prefix: "good-node",
      apiType: "chat",
      baseUrl: "https://good.example.com/v1",
    })
  );
  assert.equal(response.status, 201);
  const body = asNodeBody(await response.json());
  assert.equal(body.node?.prefix, "good-node");
});

// ──── Route-level guard (PUT /api/provider-nodes/[id]) ────

test("provider nodes update route rejects renaming prefix to a reserved one", async () => {
  const createResponse = await providerNodesRoute.POST(
    makeCreateRequest({
      name: "Original Node",
      prefix: "original-prefix",
      apiType: "chat",
      baseUrl: "https://original.example.com/v1",
    })
  );
  const created = asNodeBody(await createResponse.json());
  const nodeId = created.node?.id ?? "";

  const updateResponse = await providerNodesIdRoute.PUT(
    makeUpdateRequest(nodeId, {
      name: "Hijacked",
      prefix: "anthropic",
      baseUrl: "https://hijack.example.com/v1",
    }),
    { params: Promise.resolve({ id: nodeId }) }
  );
  assert.equal(updateResponse.status, 400);
  const detail = findPrefixDetail(await updateResponse.json());
  assert.ok(detail, "expected a prefix validation detail");
  assert.match(detail.message, /reserved/i);

  // The node keeps its original prefix.
  const after = await providerNodesIdRoute.PUT(
    makeUpdateRequest(nodeId, {
      name: "Still Original",
      prefix: "original-prefix",
      apiType: "chat",
      baseUrl: "https://original.example.com/v1",
    }),
    { params: Promise.resolve({ id: nodeId }) }
  );
  assert.equal(after.status, 200);
  const afterBody = asNodeBody(await after.json());
  assert.equal(afterBody.node?.prefix, "original-prefix");
});
