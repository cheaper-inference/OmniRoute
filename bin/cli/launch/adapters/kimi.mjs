// bin/cli/launch/adapters/kimi.mjs: Kimi Code CLI launch adapter.
// Env-only ephemeral overlay (KIMI_MODEL_*), one model, nothing written to the user's config.
import {
  compareStringsByCodeUnit,
  LaunchError,
  createPlan,
  defineAdapter,
  ensureV1,
  findFlag,
  findTokenSites,
  stripTrailingSlash,
} from "../contract.mjs";
import { requireLaunchModel } from "./_shared/gemini-preflight.mjs";
import { parseSemver } from "./_shared/semver.mjs";

const VERSION_GATE = { args: ["--version"], min: "2.0.0", recommended: "2.6.2" };
const NPM_INSTALL = "npm install -g @moonshot-ai/kimi-code";
const INSTALL_SH = "curl -fsSL https://code.kimi.com/kimi-code/install.sh | bash";
const FALLBACK_CONTEXT = 128000;

const PLATFORMS = ["darwin", "linux", "win32"];
const PASSTHROUGH = [
  {
    flag: "--model",
    aliases: ["-m"],
    action: "reject",
    message:
      "kimi -m switches away from the OmniRoute overlay; use omniroute launch kimi --model <id>",
  },
];

// Env keys we set ourselves; every other KIMI_MODEL_* key in baseEnv is stripped.
const SET_KEYS = new Set([
  "KIMI_MODEL_NAME",
  "KIMI_MODEL_API_KEY",
  "KIMI_MODEL_PROVIDER_TYPE",
  "KIMI_MODEL_BASE_URL",
  "KIMI_MODEL_MAX_CONTEXT_SIZE",
  "KIMI_MODEL_CAPABILITIES",
  "KIMI_MODEL_DISPLAY_NAME",
  "KIMI_DISABLE_TELEMETRY",
  "KIMI_CODE_NO_AUTO_UPDATE",
]);
const ALWAYS_UNSET = [
  "KIMI_API_KEY",
  "KIMI_BASE_URL",
  "KIMI_CODE_BASE_URL",
  "KIMI_CODE_PROVIDER_NAME",
];

const MODEL_HINT = "use omniroute launch kimi --model <id>";

// Claude-routed models use Kimi's Anthropic protocol, so Kimi's own cache markers reach the gateway on
// /v1/messages instead of the gateway guessing them on chat. Automatic when the installed kimi-code
// version is readable; KIMI_ANTHROPIC_PROTOCOL=0/1 overrides both ways. The first kimi-code that takes
// KIMI_MODEL_PROVIDER_TYPE=anthropic is 0.7.0 (apps/kimi-code/CHANGELOG.md "## 0.7.0": KIMI_MODEL_ADAPTIVE_THINKING,
// an anthropic-only variable; the channel itself is "## 0.6.0"). VERSION_GATE.min (2.0.0) is above it, so every
// version that passes the gate has the type and "readable" is the whole version test.
const ANTHROPIC_PROTOCOL_ENV = "KIMI_ANTHROPIC_PROTOCOL";
const PROTOCOL_ON = ["1", "true", "yes", "on"];
const PROTOCOL_OFF = ["0", "false", "no", "off"];
const CLAUDE_ROUTED = /^(?:cc|claude|anthropic)\//;

function anthropicProtocolWanted(ctx) {
  const raw = String(ctx.baseEnv?.[ANTHROPIC_PROTOCOL_ENV] ?? "")
    .trim()
    .toLowerCase();
  if (PROTOCOL_ON.includes(raw)) return true;
  if (PROTOCOL_OFF.includes(raw)) return false;
  return parseSemver(ctx.tool.version) !== null;
}

/** Provider type and base URL Kimi gets for the model; the Anthropic SDK appends /v1/messages itself. */
function modelRoute(ctx, id, notes) {
  if (!CLAUDE_ROUTED.test(id) || !anthropicProtocolWanted(ctx)) {
    return { type: "openai", baseUrl: ensureV1(ctx.gateway.rootUrl) };
  }
  notes.push(
    `Kimi talks to ${id} over the Anthropic protocol (/v1/messages), so its cache markers reach the gateway. Set ${ANTHROPIC_PROTOCOL_ENV}=0 to use the OpenAI protocol.`
  );
  return { type: "anthropic", baseUrl: stripTrailingSlash(ctx.gateway.rootUrl) };
}

function preflightSpec(ctx) {
  const version = ctx.tool.version;
  return {
    platforms: PLATFORMS,
    platformMessage: `Kimi Code CLI is not supported on ${ctx.platform}.`,
    gate: VERSION_GATE,
    tooOld: `kimi ${version} is older than ${VERSION_GATE.min}; it looks like the legacy Python kimi-cli, which is not supported.`,
    tooOldHint: `${NPM_INSTALL} (or: ${INSTALL_SH})`,
    behind: `kimi ${version} is older than the recommended ${VERSION_GATE.recommended}; upgrade with: ${NPM_INSTALL}`,
    noRows: "No OmniRoute model matches the kimi view.",
    noRowsHint: "Connect a provider with tool-calling chat models, then retry.",
    noModel: "kimi needs a model.",
    noModelHint: MODEL_HINT,
  };
}

function rejectPassthrough(args) {
  for (const rule of PASSTHROUGH) {
    if (findFlag(args, [rule.flag, ...(rule.aliases || [])])) {
      throw new LaunchError("ConfigConflict", rule.message, { hint: MODEL_HINT });
    }
  }
}

/** The model's context window, or FALLBACK_CONTEXT (with a note) when it is unknown. */
function contextSize(model, notes) {
  if (typeof model.contextTokens === "number" && model.contextTokens > 0) {
    return model.contextTokens;
  }
  notes.push(
    `Context size of ${model.id} is unknown; using ${FALLBACK_CONTEXT} for KIMI_MODEL_MAX_CONTEXT_SIZE.`
  );
  return FALLBACK_CONTEXT;
}

function capabilityList(model) {
  const modelCaps = Array.isArray(model.capabilities) ? model.capabilities : [];
  const capList = ["tool_use"];
  if (modelCaps.includes("vision")) capList.push("image_in");
  if (modelCaps.includes("reasoning")) capList.push("thinking");
  return capList.join(",");
}

/** ALWAYS_UNSET plus every KIMI_MODEL_* key in baseEnv that we do not set, sorted. */
function unsetKeys(baseEnv) {
  const unset = new Set(ALWAYS_UNSET);
  for (const key of Object.keys(baseEnv).sort(compareStringsByCodeUnit)) {
    if (key.startsWith("KIMI_MODEL_") && !SET_KEYS.has(key)) unset.add(key);
  }
  return [...unset].sort(compareStringsByCodeUnit);
}

export default defineAdapter({
  contract: { major: 1, minor: 1 },
  id: "kimi",
  displayName: "Kimi Code CLI",
  binaries: ["kimi"],
  capabilities: {
    protocol: "openai-chat",
    tier: "supported",
    model: "required",
    versionGate: VERSION_GATE,
    modelList: {
      strategy: "inject",
      view: {
        name: "kimi",
        filter: { protocols: ["openai-chat"], kinds: ["chat"], capabilities: ["tools"] },
        order: "preferences",
      },
    },
    install: {
      commands: {
        any: [NPM_INSTALL],
        darwin: [INSTALL_SH],
        linux: [INSTALL_SH],
        win32: ["irm https://code.kimi.com/kimi-code/install.ps1 | iex"],
      },
      url: "https://moonshotai.github.io/kimi-code/en/guides/getting-started",
    },
    supportsProfile: false,
    platforms: PLATFORMS,
    passthrough: PASSTHROUGH,
  },
  plan(ctx) {
    const warnings = [];
    const notes = [];
    const model = requireLaunchModel(ctx, preflightSpec(ctx), warnings);
    rejectPassthrough(ctx.passthroughArgs);

    const id = model.id;
    const maxContext = contextSize(model, notes);
    notes.push("Your own config.toml models stay visible in /model (merged with the overlay).");

    const route = modelRoute(ctx, id, notes);
    const set = {
      KIMI_MODEL_NAME: id,
      KIMI_MODEL_API_KEY: ctx.auth.token,
      KIMI_MODEL_PROVIDER_TYPE: route.type,
      KIMI_MODEL_BASE_URL: route.baseUrl,
      KIMI_MODEL_MAX_CONTEXT_SIZE: String(maxContext),
      KIMI_MODEL_CAPABILITIES: capabilityList(model),
      KIMI_MODEL_DISPLAY_NAME: `OmniRoute ${id}`,
      KIMI_DISABLE_TELEMETRY: "1",
      KIMI_CODE_NO_AUTO_UPDATE: "1",
    };

    const plan = createPlan("kimi", {
      argv: [...ctx.passthroughArgs],
      env: { set, unset: unsetKeys(ctx.baseEnv) },
      notes,
      warnings,
      modelList: { strategy: "inject", viewHash: ctx.view.hash, injected: 1 },
    });
    plan.secretSites = findTokenSites(plan);
    return plan;
  },
});
