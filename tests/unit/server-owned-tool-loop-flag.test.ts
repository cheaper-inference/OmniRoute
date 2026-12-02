import { describe, it, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import os from "node:os";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-test-flag-loop-"));
process.env.DATA_DIR = tmpDir;

const { FEATURE_FLAG_DEFINITIONS } =
  await import("../../src/shared/constants/featureFlagDefinitions.ts");
const { setFeatureFlagOverride, clearAllFeatureFlagOverrides } =
  await import("../../src/lib/db/featureFlags.ts");
const { isServerOwnedToolLoopEnabled } = await import("../../src/shared/utils/featureFlags.ts");

describe("SERVER_OWNED_TOOL_LOOP_ENABLED flag definition", () => {
  it("exists in FEATURE_FLAG_DEFINITIONS", () => {
    const def = FEATURE_FLAG_DEFINITIONS.find((d) => d.key === "SERVER_OWNED_TOOL_LOOP_ENABLED");
    assert.ok(def, "SERVER_OWNED_TOOL_LOOP_ENABLED should exist");
    assert.equal(def.category, "runtime");
    assert.equal(def.defaultValue, "false");
    assert.equal(def.requiresRestart, false);
    assert.equal(def.descriptionI18nKey, "featureFlagServerOwnedToolLoopDescription");
  });
});

describe("isServerOwnedToolLoopEnabled wrapper", () => {
  beforeEach(() => {
    clearAllFeatureFlagOverrides();
  });

  it("returns false when no override is set (default)", () => {
    assert.equal(isServerOwnedToolLoopEnabled(), false);
  });

  it("returns true when DB override is set to true", () => {
    setFeatureFlagOverride("SERVER_OWNED_TOOL_LOOP_ENABLED", "true");
    assert.equal(isServerOwnedToolLoopEnabled(), true);
  });

  it("returns false and logs when injected reader throws", () => {
    const logs: unknown[] = [];
    const origError = console.error;
    console.error = (...args: unknown[]) => {
      logs.push(args);
    };
    try {
      const throwingReader = () => {
        throw new Error("flag read failed");
      };
      const result = isServerOwnedToolLoopEnabled(throwingReader);
      assert.equal(result, false);
      assert.ok(logs.length >= 1, "console.error should be called at least once");
      assert.ok(
        logs.some((args) =>
          String(args).includes("Failed to resolve SERVER_OWNED_TOOL_LOOP_ENABLED")
        ),
        "error log should mention the flag key"
      );
    } finally {
      console.error = origError;
    }
  });
});

describe("feature-flags-settings count update", () => {
  it("flag count matches updated expected value", () => {
    // 893fef9c added OPENCODE_PARK_AND_RESUME (74 -> 75); FLUSH_EMPTY_RETRY_ENABLED
    // (flush empty-turn retry, default off) bumps it to 76; ROTATION_ATTRIBUTION (#14223,
    // default off) to 77; STREAM_READINESS_STALL_RETRY (#14669, default off) to 78;
    // OPENCODE_POOL_RESELECT (default off) to 79; PROXY_POOL_SHARED_EGRESS_ORDER
    // (#14657, default off) to 80; PROXY_OPERATOR_EGRESS_ENABLED (#15314,
    // default off) to 82; USAGE_LIMIT_IGNORE_UNPRICED (#14799, default off) to 83;
    // REASONING_REPLAY_ENABLED (#12486, default on) to 84; COMBO_AUTO_PRUNE_STALE_STEPS
    // (#13505, default off) to 85; KIRO_TOOL_CALL_REPAIR_ENABLED (default on) to 86;
    // OPENCODE_PUBLISHED_CATALOG_ROUTING_ENABLED (#16798, default off) to 87.
    // FAL_NATIVE_ENABLED (#18849) adds the 120th flag; CODEX_SEARCH_AUTO_FALLBACK_ENABLED (#17933) the 121st;
    // CODE_ASSIST_INELIGIBLE_ONBOARD_LEGACY_TIER (#18060) the 122nd;
    // PII_REVERSIBLE_VAULT_ENABLED (#18017 wiring, default off) the 123rd;
    // SYSTEMONE_CLOUDFLARE_BACKEND_ENABLED, SYSTEMONE_OLLAMA_LOCAL_BACKEND_ENABLED and
    // COMBO_JEV_STRATEGY_ENABLED (System One, default off) to 126;
    // PLUGIN_PERMISSION_MODEL_ENABLED (opt-in plugin sandbox, default off) to 127;
    // COMBO_DECISION_ROUTER_ENABLED (decision auto-router, default off) to 128.
    // AGENT_GUARD_MODE (client-agent observation mode, default off) takes it to 129.
    // AGENT_GUARD_STRICT (agent guard strict mode, default off) takes it to 130.
    // QUOTA_SELF_PANEL (self-service quota API, default off) to 131.
    // CLAUDE_CODE_LOCAL_{COMMAND_PREFIX,SUGGESTION,FILEPATHS}_ENABLED (default off) to 134.
    // PROXY_REEGRESS_ON_QUOTA_429 (pool re-send after a per-IP 429, default off) to 135.
    // QUOTA_DAILY_REVALIDATION (#20343, default off) to 136.
    // CODEBUDDY_TELEMETRY_ENABLED (#18398, codebuddy-intl turn reports, default off) to 137.
    // AGENT_SESSION_MESSAGES_ENABLED (#14864, opt-in session turn capture, default off) to 138.
    // AIHORDE_CATALOG_BACKGROUND_REFRESH_ENABLED (default off) to 139.
    // MODEL_AVAILABILITY_EVIDENCE_ENABLED (confirmed model absence per connection, default off) to 140.
    // ANNOUNCEMENT_SEVERITY_ENABLED (public announcement severity + expiry reader, default off) to 141.
    // ELECTRON_LOCAL_PORT_FALLBACK_ENABLED (desktop next-free-port search, default off) to 142.
    // PLUGIN_MARKETPLACE_INTEGRITY_ENABLED (signed marketplace install, default off) to 143.
    // STREAM_LENGTH_CONTINUATION_ENABLED (bounded continuation after a genuine length finish, default off) to 144.
    // MANAGED_UPDATE_ROLLBACK_ENABLED (dashboard update with automatic rollback, default off) to 145.
    // COMBO_REASONING_HOLDBACK_ENABLED (opt-in reasoning holdback before the first answer, default off) to 146.
    // COMBO_STREAM_CHECKPOINT_ENABLED (opt-in resume of a cut combo stream at the next target, default off) to 147.
    // OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED (opt-in RTK structural diff rendering, default off) to 148.
    // Five opt-in usage accounting flags from #21244 to 153.
    // OPENAI_CHAT_STREAM_DROP_UNREQUESTED_USAGE_CHUNK_ENABLED (default off) to 154.
    assert.equal(FEATURE_FLAG_DEFINITIONS.length, 154);
    // COMPRESSION_CACHE_AUTOMATIC_PREFIX_ESTIMATE (#17114, default off) to 114.
    // CURSOR_GROK_47_DROP_MAX_EFFORT (#17386, default off) to 112.
    // UNPRICED_USAGE_BUDGET_POLICY (#14604, default fail_closed) to 113.
    // API_KEY_AUDIT_CLIENT_DETAILS_ENABLED (#17982, default off) to 115.
    // CLAUDE_CACHE_TAIL_TTL_1H (Claude cache tail 1h TTL, default off) to 116.
    // ANTHROPIC_COMPATIBLE_MID_CONVERSATION_SYSTEM moved to a per-connection opt-in (#18341) back to 115.
    // PROXY_STRICT_POST_REPLAY_ENABLED + RESPONSES_TRANSPORT_KEEPALIVE_ENABLED (#18312, default off) to 117.
    // OPENCODE_FREE_TIER_EGRESS_PROBE (one-hop egress probe after a FreeTierError, default off) to 118.
    // PROXY_REFUSAL_MODEL_SCOPE (#18686, default off) to 119.
    // PII_REVERSIBLE_VAULT_ENABLED (#18017 wiring, default off) to 120.
    // OPENCODE_V2_CLIENT_FINGERPRINT_ENABLED (#16571, default off) to 87.
    // COMBO_EMPTY_POOL_NO_ELIGIBLE_TARGETS_ENABLED (#16256, default off) to 87.
    // OPENCODE_ZEN_EGRESS_IP_LOCK_ENABLED (#16797, default off) to 87;
    // OPENCODE_FULL_TEXT_ERROR_RULES_ENABLED + CLOUDFLARE_AI_FULL_TEXT_ERROR_RULES_ENABLED
    // (#16797, default off) to 89.
    // CLAUDE_OAUTH_SUMMARIZED_THINKING_UNREDACTED (#17003, default off) to 87;
    // MODEL_ENDPOINT_CAPABILITY_GATE_ENABLED (#16929/#16956, default off) to 88.
    // ANTHROPIC_COMPATIBLE_MID_CONVERSATION_SYSTEM (#16236, moved to the per-connection keepMidConversationSystem opt-in) — 115 back to 114.
    // MODELS_DEV_EFFORT_TIERS_ENABLED (#15944, default off) to 88.
    // CREDENTIAL_HEALTH_RETEST_AUTO_DISABLED (#16190, default off) to 88.
    // CREDENTIAL_GATE_AUTH_DIAGNOSES_ONLY (#16599, default off) to 88.
    // STREAM_LATE_OUTPUT_PROBE_ENABLED (#16927 late-output stream probe, default off) to 88.
    // LMARENA_SYNTHESIZED_CX_ENABLED (#16895, default off) to 88.
    // NATIVE_CODEX_REACTIVE_COMPACTION_ENABLED (#16632, default off) to 88.
    // UNPRICED_USAGE_BUDGET_POLICY (#14604, explicit enum policy, default fail_closed) to 112.
  });
});

describe("i18n key parity for SERVER_OWNED_TOOL_LOOP_ENABLED", () => {
  let enMessages: Record<string, unknown>;
  let ptBrMessages: Record<string, unknown>;

  before(async () => {
    const enRaw = fs.readFileSync(
      path.resolve(__dirname, "../../src/i18n/messages/en.json"),
      "utf8"
    );
    enMessages = JSON.parse(enRaw);
    const ptBrRaw = fs.readFileSync(
      path.resolve(__dirname, "../../src/i18n/messages/pt-BR.json"),
      "utf8"
    );
    ptBrMessages = JSON.parse(ptBrRaw);
  });

  it("en.json has nested featureFlags.definitions.SERVER_OWNED_TOOL_LOOP_ENABLED.label", () => {
    const defs = enMessages.featureFlags as Record<string, unknown> | undefined;
    assert.ok(defs, "en.json should have featureFlags section");
    const definitions = (defs as Record<string, unknown>).definitions as
      Record<string, unknown> | undefined;
    assert.ok(definitions, "en.json featureFlags should have definitions");
    const flagDef = definitions.SERVER_OWNED_TOOL_LOOP_ENABLED as
      Record<string, unknown> | undefined;
    assert.ok(flagDef, "definitions should contain SERVER_OWNED_TOOL_LOOP_ENABLED");
    assert.equal(flagDef.label, "Server-Owned Tool Loop");
    assert.equal(
      flagDef.description,
      "Continue non-streaming server-owned tool calls until the model returns a client-usable response."
    );
  });

  it("pt-BR.json has nested featureFlags.definitions.SERVER_OWNED_TOOL_LOOP_ENABLED.label", () => {
    const defs = ptBrMessages.featureFlags as Record<string, unknown> | undefined;
    assert.ok(defs, "pt-BR.json should have featureFlags section");
    const definitions = (defs as Record<string, unknown>).definitions as
      Record<string, unknown> | undefined;
    assert.ok(definitions, "pt-BR.json featureFlags should have definitions");
    const flagDef = definitions.SERVER_OWNED_TOOL_LOOP_ENABLED as
      Record<string, unknown> | undefined;
    assert.ok(flagDef, "definitions should contain SERVER_OWNED_TOOL_LOOP_ENABLED");
    assert.equal(flagDef.label, "Loop de ferramentas controlado pelo servidor");
    assert.equal(typeof flagDef.description, "string");
    assert.ok(
      ((flagDef.description as string) || "").length > 0,
      "description should be non-empty"
    );
  });

  it("en.json does NOT have stale top-level featureFlagServerOwnedToolLoopDescription", () => {
    assert.equal(
      (enMessages as Record<string, unknown>).featureFlagServerOwnedToolLoopDescription,
      undefined,
      "top-level key should be removed"
    );
  });
});

after(() => {
  try {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  } catch {
    // ignore
  }
});
