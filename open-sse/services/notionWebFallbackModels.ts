/**
 * Notion Web fallback model catalog (seeded from the live AI picker).
 * Extracted from notionWebModels.ts to keep that module under the 800-line
 * file-size cap; notionWebModels.ts re-exports both symbols for consumers.
 */

export type NotionDiscoveredModel = {
  /**
   * Catalog / OpenAI-compatible model id shown to clients.
   * Prefer the web picker label slug (e.g. `fable-5.2`, `gpt-6.3-astra`) so users
   * never have to choose Notion's internal food codenames.
   */
  id: string;
  /** Human label from Notion's AI picker (`modelMessage`), e.g. "Fable 5.2". */
  name: string;
  owned_by: string;
  supportsReasoning?: boolean;
  disabled?: boolean;
  /**
   * Internal Notion `model` codename for `runInferenceTranscript`
   * (e.g. `ahipa-pickle`). When omitted, `id` is the codename itself
   * (rare; only when no display label was available).
   */
  notionCodename?: string;
};

/**
 * Offline fallback when getAvailableModels is unreachable (seeded from live picker).
 * Catalog ids use real web-picker labels; `notionCodename` is what the API accepts.
 * Order is the product-facing model order: Anthropic, OpenAI, Google, xAI, Kimi,
 * DeepSeek, GLM, with strongest tier first inside each manufacturer.
 */
export const NOTION_WEB_FALLBACK_MODELS: NotionDiscoveredModel[] = [
  { id: "notion-ai", name: "Notion AI (default)", owned_by: "notion" },
  {
    id: "fable-5.2",
    name: "Fable 5.2",
    owned_by: "anthropic",
    supportsReasoning: true,
    disabled: true,
    notionCodename: "ahipa-pickle",
  },
  {
    id: "fable-5.1",
    name: "Fable 5.1",
    owned_by: "anthropic",
    supportsReasoning: true,
    disabled: true,
    notionCodename: "assam-chai",
  },
  {
    id: "opus-5.5",
    name: "Opus 5.5",
    owned_by: "anthropic",
    supportsReasoning: true,
    notionCodename: "albuquerque-quinn",
  },
  {
    id: "sonnet-5.5",
    name: "Sonnet 5.5",
    owned_by: "anthropic",
    supportsReasoning: true,
    notionCodename: "achira-donut",
  },
  {
    id: "haiku-5.5",
    name: "Haiku 5.5",
    owned_by: "anthropic",
    supportsReasoning: true,
    notionCodename: "amla-jam",
  },
  {
    id: "gpt-6.3-astra",
    name: "GPT-6.3 Astra",
    owned_by: "openai",
    supportsReasoning: true,
    notionCodename: "olive-macaron",
  },
  {
    id: "gpt-6.2-astra",
    name: "GPT-6.2 Astra",
    owned_by: "openai",
    supportsReasoning: true,
    notionCodename: "opera-cake",
  },
  {
    id: "gpt-6.2-sol",
    name: "GPT-6.2 Sol",
    owned_by: "openai",
    supportsReasoning: true,
    notionCodename: "orchard-oncall",
  },
  {
    id: "gpt-6.1-sol",
    name: "GPT-6.1 Sol",
    owned_by: "openai",
    supportsReasoning: true,
    notionCodename: "omniberry-sundae",
  },
  {
    id: "gpt-6.1-terra",
    name: "GPT-6.1 Terra",
    owned_by: "openai",
    supportsReasoning: true,
    notionCodename: "ortinique-oken",
  },
  {
    id: "gpt-5.6-terra",
    name: "GPT-5.6 Terra",
    owned_by: "openai",
    supportsReasoning: true,
    notionCodename: "orchid-muffin",
  },
  {
    id: "gpt-6-luna",
    name: "GPT-6 Luna",
    owned_by: "openai",
    supportsReasoning: true,
    notionCodename: "omodi",
  },
  {
    id: "gpt-5.6-luna",
    name: "GPT-5.6 Luna",
    owned_by: "openai",
    supportsReasoning: true,
    notionCodename: "olive-jellyroll",
  },
  {
    id: "gemini-4-neon",
    name: "Gemini 4 Neon",
    owned_by: "gemini",
    supportsReasoning: true,
    notionCodename: "vertex-gemini-4-neon",
  },
  {
    id: "gemini-3.1-pro",
    name: "Gemini 3.1 Pro",
    owned_by: "gemini",
    supportsReasoning: true,
    notionCodename: "galette-medium-thinking",
  },
  {
    id: "gemini-3.8-flash",
    name: "Gemini 3.8 Flash",
    owned_by: "gemini",
    supportsReasoning: true,
    notionCodename: "vertex-gemini-3.8-flash",
  },
  {
    id: "grok-4.7",
    name: "Grok 4.7",
    owned_by: "xai",
    supportsReasoning: true,
    notionCodename: "grok-4.7",
  },
  {
    id: "kimi-k3",
    name: "Kimi K3",
    owned_by: "kimi",
    supportsReasoning: true,
    notionCodename: "baseten-kimi-k3",
  },
  {
    id: "deepseek-v4-pro",
    name: "DeepSeek V4 Pro",
    owned_by: "deepseek",
    supportsReasoning: true,
    notionCodename: "baseten-deepseek-v4-pro",
  },
  {
    id: "deepseek-v4.1-flash",
    name: "DeepSeek V4.1 Flash",
    owned_by: "deepseek",
    supportsReasoning: true,
    notionCodename: "baseten-deepseek-v4.1-flash",
  },
  {
    id: "glm-5.3",
    name: "GLM 5.3",
    owned_by: "glm",
    supportsReasoning: true,
    notionCodename: "baseten-glm-5.3",
  },
  {
    id: "glm-5.2",
    name: "GLM 5.2",
    owned_by: "glm",
    supportsReasoning: true,
    notionCodename: "baseten-glm-5.2",
  },
  {
    id: "glm-5.3-flash",
    name: "GLM 5.3 Flash",
    owned_by: "glm",
    supportsReasoning: true,
    notionCodename: "baseten-glm-5.3-flash",
  },
];
