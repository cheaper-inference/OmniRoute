import { applyEdits, modify, parse, printParseErrorCode, type ParseError } from "jsonc-parser";

type V1ModelEntry = Record<string, unknown>;

type OpenCodeCatalogModel = {
  id: string;
  context_length?: number;
  max_context_window_tokens?: number;
  max_output_tokens?: number;
  capabilities?: {
    attachment?: boolean;
    reasoning?: boolean;
    temperature?: boolean;
    tool_calling?: boolean;
    vision?: boolean;
  };
  input_modalities?: string[];
};

type OpenCodeConfigInput = {
  baseUrl?: string;
  apiKey?: string;
  model?: string;
  models?: string[];
  modelLabels?: Record<string, string>;
  /** Live catalog entries. Unknown models keep the documented 128K/8K default. */
  catalog?: OpenCodeCatalogModel[];
  /**
   * Installed OpenCode version as `opencode --version` prints it. A 2.x (or later) version writes the
   * v2 `providers` block only; a 1.x version or none (unknown) keeps the dual-written v1 + v2 blocks.
   */
  opencodeVersion?: string | null;
};

/**
 * Documented fallback when the catalog has no usable window for a model.
 * Same numbers the CLI writer emits (#11035, #10940) — never a silent
 * substitute for a catalog value the writer simply ignored.
 */
const DOCUMENTED_DEFAULT_LIMIT = { context: 128_000, output: 8_192 } as const;

const positiveNumber = (value: unknown): number | undefined =>
  typeof value === "number" && Number.isFinite(value) && value > 0 ? value : undefined;

const resolveCatalogLimit = (entry: OpenCodeCatalogModel | undefined) => {
  const context =
    positiveNumber(entry?.context_length) ??
    positiveNumber(entry?.max_context_window_tokens) ??
    DOCUMENTED_DEFAULT_LIMIT.context;
  const output = positiveNumber(entry?.max_output_tokens) ?? DOCUMENTED_DEFAULT_LIMIT.output;
  return { context, output };
};

const resolveCatalogFlags = (entry: OpenCodeCatalogModel | undefined) => {
  const flags: {
    attachment?: boolean;
    reasoning?: boolean;
    temperature?: boolean;
    tool_call?: boolean;
  } = {};
  const caps = entry?.capabilities;
  if (!caps) return flags;

  if (typeof caps.attachment === "boolean") flags.attachment = caps.attachment;
  else if (caps.vision === true) flags.attachment = true;
  else if (Array.isArray(entry?.input_modalities) && entry.input_modalities.includes("image")) {
    flags.attachment = true;
  }
  if (caps.reasoning === true) flags.reasoning = true;
  if (caps.temperature === true) flags.temperature = true;
  if (caps.tool_calling === true) flags.tool_call = true;
  return flags;
};

/** Effort levels OmniRoute accepts as `reasoning_effort` on every route. */
const V2_REASONING_EFFORTS = ["low", "medium", "high"] as const;

/**
 * v2 model entry from a v1 one. The v2 schema has no flat `attachment`, `reasoning`, `temperature`
 * or `tool_call` keys (the client drops them as excess); it reads `capabilities` instead.
 */
const toV2Model = (v1Model: V1ModelEntry) => {
  const capabilities: Record<string, unknown> = {};
  if (v1Model.tool_call === true) capabilities.tools = true;
  if (typeof v1Model.attachment === "boolean") {
    capabilities.input = v1Model.attachment ? ["text", "image"] : ["text"];
  }
  if (v1Model.temperature === true) capabilities.temperature = true;
  if (v1Model.reasoning === true) {
    capabilities.reasoning = { supported: true, effort: [...V2_REASONING_EFFORTS] };
  }
  return {
    name: v1Model.name,
    ...(Object.keys(capabilities).length > 0 ? { capabilities } : {}),
    limit: v1Model.limit,
  };
};

/** Package scope OpenCode 2.x documents for its native providers; its loader still maps the old one. */
const V2_PACKAGE_CURRENT = "@opencode/ai/providers/openai-compatible";
const V2_PACKAGE_LEGACY = "@opencode-ai/ai/providers/openai-compatible";

/**
 * True only when the version text ends in an x.y.z with major 2 or higher. Same reading as the launch
 * adapter: the last whitespace field of `opencode --version`, minus a leading "v". Anything else is "unknown".
 */
export const isOpenCodeV2 = (version: unknown): boolean => {
  const last = (typeof version === "string" ? version : "").trim().split(/\s+/).pop() ?? "";
  const match = /^v?(\d+)\.\d+\.\d+/.exec(last);
  return match !== null && Number(match[1]) >= 2;
};

const OPENCODE_DEFAULT_MODELS = [
  "claude-opus-4-5-thinking",
  "claude-sonnet-4-5-thinking",
  "gemini-3.1-pro-high",
  "gemini-3-flash",
] as const;

const normalizeValue = (value: unknown) =>
  String(value || "")
    .trim()
    .replace(/^\/+/, "");

const normalizeModels = (models: unknown): string[] => {
  if (!Array.isArray(models)) return [];
  return [...new Set(models.map((model) => normalizeValue(model)).filter(Boolean))];
};

const normalizeModelLabels = (labels: unknown): Record<string, string> => {
  if (!labels || typeof labels !== "object" || Array.isArray(labels)) return {};

  return Object.fromEntries(
    Object.entries(labels)
      .map(([key, value]) => [normalizeValue(key), String(value || "").trim()])
      .filter(([key, value]) => key && value)
  );
};

const getModelEntryName = (modelId: string, labels: Record<string, string>) =>
  labels[modelId] || modelId;

export const buildOpenCodeProviderConfig = ({
  baseUrl,
  apiKey,
  model,
  models,
  modelLabels,
  catalog,
}: OpenCodeConfigInput): Record<string, any> => {
  const normalizedBaseUrl = String(baseUrl || "")
    .trim()
    .replace(/\/+$/, "");
  const normalizedModel = normalizeValue(model);
  const normalizedModels = normalizeModels(models);
  const normalizedLabels = normalizeModelLabels(modelLabels);

  const uniqueModels =
    normalizedModels.length > 0
      ? normalizedModels
      : [...new Set([normalizedModel, ...OPENCODE_DEFAULT_MODELS].filter(Boolean))];

  const catalogById = new Map(
    (Array.isArray(catalog) ? catalog : [])
      .filter((entry) => entry && typeof entry.id === "string" && entry.id.trim())
      .map((entry) => [entry.id.trim(), entry])
  );

  const modelsRecord: Record<string, V1ModelEntry> = {};
  for (const m of uniqueModels) {
    if (m) {
      modelsRecord[m] = {
        name: getModelEntryName(m, normalizedLabels),
        ...resolveCatalogFlags(catalogById.get(m)),
        limit: resolveCatalogLimit(catalogById.get(m)),
      };
    }
  }

  return {
    npm: "@ai-sdk/openai-compatible",
    name: "OmniRoute",
    options: {
      baseURL: normalizedBaseUrl,
      apiKey: apiKey || "sk_omniroute",
    },
    models: modelsRecord,
  };
};

export const buildOpenCodeV2ProviderConfig = (input: OpenCodeConfigInput): Record<string, any> => {
  const v1Config = buildOpenCodeProviderConfig(input);
  return {
    name: v1Config.name,
    package: isOpenCodeV2(input.opencodeVersion) ? V2_PACKAGE_CURRENT : V2_PACKAGE_LEGACY,
    settings: {
      baseURL: v1Config.options.baseURL,
      apiKey: v1Config.options.apiKey,
    },
    models: Object.fromEntries(
      Object.entries<V1ModelEntry>(v1Config.models).map(([id, model]) => [id, toV2Model(model)])
    ),
  };
};

export const buildOpenCodeConfigDocument = (input: OpenCodeConfigInput): Record<string, any> =>
  isOpenCodeV2(input.opencodeVersion)
    ? {
        $schema: "https://opencode.ai/config.json",
        providers: {
          omniroute: buildOpenCodeV2ProviderConfig(input),
        },
      }
    : {
        $schema: "https://opencode.ai/config.json",
        provider: {
          omniroute: buildOpenCodeProviderConfig(input),
        },
        providers: {
          omniroute: buildOpenCodeV2ProviderConfig(input),
        },
      };

export const mergeOpenCodeConfig = (
  existingConfig: Record<string, any> | null | undefined,
  input: OpenCodeConfigInput
) => {
  const safeConfig =
    existingConfig && typeof existingConfig === "object" && !Array.isArray(existingConfig)
      ? existingConfig
      : {};

  const existingProvider = (safeConfig as Record<string, unknown>).provider;
  const safeProvider =
    existingProvider && typeof existingProvider === "object" && !Array.isArray(existingProvider)
      ? (existingProvider as Record<string, unknown>)
      : {};

  const existingProviders = (safeConfig as Record<string, unknown>).providers;
  const safeProviders =
    existingProviders && typeof existingProviders === "object" && !Array.isArray(existingProviders)
      ? (existingProviders as Record<string, unknown>)
      : {};

  if (isOpenCodeV2(input.opencodeVersion)) {
    // OpenCode 2.x reads `providers`; the v1 `provider.omniroute` entry (ours, from an earlier dual
    // write) would only raise a conflict diagnostic there, so it goes. Other providers stay.
    const next: Record<string, unknown> = {
      ...safeConfig,
      $schema: safeConfig.$schema || "https://opencode.ai/config.json",
      providers: {
        ...safeProviders,
        omniroute: buildOpenCodeV2ProviderConfig(input),
      },
    };
    const otherProviders = { ...safeProvider };
    delete otherProviders.omniroute;
    if (Object.keys(otherProviders).length > 0) next.provider = otherProviders;
    else delete next.provider;
    return next;
  }

  return {
    ...safeConfig,
    $schema: safeConfig.$schema || "https://opencode.ai/config.json",
    provider: {
      ...safeProvider,
      omniroute: buildOpenCodeProviderConfig(input),
    },
    providers: {
      ...safeProviders,
      omniroute: buildOpenCodeV2ProviderConfig(input),
    },
  };
};

export const mergeOpenCodeConfigText = (
  existingText: string | null | undefined,
  input: OpenCodeConfigInput
) => {
  const providerConfig = buildOpenCodeProviderConfig(input);
  const v2ProviderConfig = buildOpenCodeV2ProviderConfig(input);
  const content = typeof existingText === "string" ? existingText : "";
  const trimmedContent = content.trim();

  if (!trimmedContent) {
    return JSON.stringify(buildOpenCodeConfigDocument(input), null, 2);
  }

  const errors: ParseError[] = [];
  const parsed = parse(content, errors, { allowTrailingComma: true, disallowComments: false });

  if (errors.length > 0 || !parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    const detail = errors[0]
      ? `${printParseErrorCode(errors[0].error)} at offset ${errors[0].offset}`
      : "root must be an object";
    throw new Error(
      `Existing OpenCode config is invalid JSONC (${detail}); refusing to overwrite it.`
    );
  }

  let nextText = content;

  const schemaEdits = modify(
    nextText,
    ["$schema"],
    parsed.$schema || "https://opencode.ai/config.json",
    {
      formattingOptions: { insertSpaces: true, tabSize: 2 },
    }
  );
  nextText = applyEdits(nextText, schemaEdits);

  if (isOpenCodeV2(input.opencodeVersion)) {
    // v2 only: drop our v1 entry (and the `provider` object when it was the only one in it).
    if (parsed.provider && typeof parsed.provider === "object" && "omniroute" in parsed.provider) {
      nextText = applyEdits(
        nextText,
        modify(nextText, ["provider", "omniroute"], undefined, {
          formattingOptions: { insertSpaces: true, tabSize: 2 },
        })
      );
      if (Object.keys(parsed.provider).length === 1) {
        nextText = applyEdits(
          nextText,
          modify(nextText, ["provider"], undefined, {
            formattingOptions: { insertSpaces: true, tabSize: 2 },
          })
        );
      }
    }
  } else {
    const providerEdits = modify(nextText, ["provider", "omniroute"], providerConfig, {
      formattingOptions: { insertSpaces: true, tabSize: 2 },
    });
    nextText = applyEdits(nextText, providerEdits);
  }

  const v2ProviderEdits = modify(nextText, ["providers", "omniroute"], v2ProviderConfig, {
    formattingOptions: { insertSpaces: true, tabSize: 2 },
  });

  return applyEdits(nextText, v2ProviderEdits);
};
