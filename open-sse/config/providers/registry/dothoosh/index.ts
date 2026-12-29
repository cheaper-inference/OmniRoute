import type { RegistryEntry } from "../../shared.ts";

export const DOTHOOSH_API = "https://gateway.dothoosh.com";
export const DOTHOOSH_MIRROR = "https://www.dothoosh.com/gateway";
export const DOTHOOSH_ANTHROPIC_VERSION = "2023-06-01";
export const DOTHOOSH_FORMATS = ["openai", "openai-responses", "claude"] as const;
export type DotHooshFormat = (typeof DOTHOOSH_FORMATS)[number];

export const DOTHOOSH_INFERENCE_URLS = {
  openai: `${DOTHOOSH_API}/v1/chat/completions`,
  "openai-responses": `${DOTHOOSH_API}/v1/responses`,
  claude: `${DOTHOOSH_API}/anthropic/v1/messages`,
} satisfies Record<DotHooshFormat, string>;

function isFormatList(value: unknown): value is readonly unknown[] {
  return Array.isArray(value);
}

export function readDotHooshFormats(value: unknown): DotHooshFormat[] {
  return isFormatList(value) ? DOTHOOSH_FORMATS.filter((format) => value.includes(format)) : [];
}

export function preferredDotHooshFormat(formats: readonly DotHooshFormat[]): DotHooshFormat {
  return formats.includes("openai-responses") ? "openai-responses" : (formats[0] ?? "openai");
}

export function chooseDotHooshFormat(
  model: string,
  supportedFormats: unknown,
  sourceFormat: string | undefined,
  connectionFormat: unknown
): DotHooshFormat {
  const declared = readDotHooshFormats(supportedFormats);
  const formats: readonly DotHooshFormat[] =
    declared.length > 0 ? declared : inferDotHooshFormats(model);
  return (
    formats.find((format) => format === connectionFormat) ??
    formats.find((format) => format === sourceFormat) ??
    preferredDotHooshFormat(formats)
  );
}

function inferDotHooshFormats(model: string): readonly DotHooshFormat[] {
  if (/^claude-/i.test(model)) return ["claude"];
  if (/^gpt-/i.test(model)) return ["openai", "openai-responses"];
  if (/^deepseek-/i.test(model)) return ["openai", "claude"];
  return ["openai"];
}

export const dothooshProvider: RegistryEntry = {
  id: "dothoosh",
  alias: "dh",
  format: "openai",
  executor: "default",
  baseUrl: DOTHOOSH_INFERENCE_URLS.openai,
  authType: "apikey",
  authHeader: "Authorization",
  authPrefix: "Bearer",
  modelsUrl: `${DOTHOOSH_API}/v1/models`,
  models: [],
  passthroughModels: true,
  alternateFormats: [
    {
      format: "openai",
      label: "OpenAI Chat Completions",
      baseUrl: DOTHOOSH_INFERENCE_URLS.openai,
    },
    {
      format: "openai-responses",
      label: "OpenAI Responses",
      baseUrl: DOTHOOSH_INFERENCE_URLS["openai-responses"],
    },
    {
      format: "claude",
      label: "Anthropic Messages",
      baseUrl: DOTHOOSH_INFERENCE_URLS.claude,
      authHeader: "x-api-key",
      headers: { "anthropic-version": DOTHOOSH_ANTHROPIC_VERSION },
    },
  ],
};
