/**
 * Arena (formerly LMArena) Direct-chat model allowlist (scraped 2026-12-22 from
 * the `initialModels` list on arena.ai/?mode=direct).
 * Rows are the user-selectable models with an Arena UUID and text input; one row
 * per public name (a same-name image twin that requires an upload is dropped).
 * Arena now marks search as a capability of a chat model, so it has no
 * separate Search rows; the "Search" category stays accepted below.
 * - Text + Search → chat registry (providers/registry/lmarena, wire id unchanged)
 * - Image → IMAGE_PROVIDERS in imageRegistry.ts (not chat catalog)
 * Live HTML discovery is disabled. Scrape JSON stays local/desktop only — not shipped.
 */
import type { RegistryModel } from "../../shared.ts";

export interface LmarenaDirectModelEntry {
  catalogId: string;
  arenaId: string;
  publicName: string;
  displayName: string;
  organization: string;
  vision: boolean;
  category: string;
}

export const LMARENA_DIRECT_MODEL_ENTRIES: readonly LmarenaDirectModelEntry[] = Object.freeze([
  {
    catalogId: "claude-fable-5.2-high",
    arenaId: "01a1c1cf-5a46-749b-a636-b69ba68a2219",
    publicName: "claude-fable-5.2-high",
    displayName: "claude-fable-5.2-high",
    organization: "anthropic",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "claude-haiku-5.5-high",
    arenaId: "01a117ba-842b-76c6-bffb-9ca7bc4a6e45",
    publicName: "claude-haiku-5.5-high",
    displayName: "claude-haiku-5.5-high",
    organization: "anthropic",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "claude-opus-5.5-high",
    arenaId: "01a0cbfd-4634-710c-9b29-30fcd802bb48",
    publicName: "claude-opus-5.5-high",
    displayName: "claude-opus-5.5-high",
    organization: "anthropic",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "claude-sonnet-5-5-high",
    arenaId: "01a0e982-1984-7919-9dec-0fef46824d29",
    publicName: "claude-sonnet-5-5-high",
    displayName: "claude-sonnet-5-5-high",
    organization: "anthropic",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "deepseek-v4.1-flash-high",
    arenaId: "01a2754c-f48a-7db8-b327-6127795f1ab5",
    publicName: "deepseek-v4.1-flash-high",
    displayName: "deepseek-v4.1-flash-high",
    organization: "deepseek",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "deepseek-v4.1-flash-max",
    arenaId: "01a2754d-2f4b-7718-8557-edf6fa8d8ce6",
    publicName: "deepseek-v4.1-flash-max",
    displayName: "deepseek-v4.1-flash-max",
    organization: "deepseek",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "ergo-1.0",
    arenaId: "01a233a8-c768-7bc4-ad04-eb4f075732c7",
    publicName: "ergo-1.0",
    displayName: "ergo-1.0",
    organization: "amazon",
    vision: false,
    category: "Text",
  },
  {
    catalogId: "gemini-3.8-flash-high",
    arenaId: "01a0681c-b561-76b6-b338-a44ff0cff460",
    publicName: "gemini-3.8-flash-high",
    displayName: "gemini-3.8-flash-high",
    organization: "google",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "gemini-4-carbon-high",
    arenaId: "01a1ce53-7c0e-7d15-82d6-466ad5c79f31",
    publicName: "gemini-4-carbon-high",
    displayName: "gemini-4-carbon-high",
    organization: "google",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "gemini-4-hydrogen-high",
    arenaId: "01a1d64a-9ead-774f-b1e0-e1819f56b10f",
    publicName: "gemini-4-hydrogen-high",
    displayName: "gemini-4-hydrogen-high",
    organization: "google",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "gemini-4-neon-high",
    arenaId: "01a1f6df-3a9f-740b-8bb7-a54d8db0d25c",
    publicName: "gemini-4-neon-high",
    displayName: "gemini-4-neon-high",
    organization: "google",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "gpt-6-luna-max",
    arenaId: "01a0ca93-91d0-7bb4-843e-02dc64ca64f6",
    publicName: "gpt-6-luna-max",
    displayName: "gpt-6-luna-max",
    organization: "openai",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "gpt-6.1-terra-low",
    arenaId: "01a17964-d631-70ad-99d5-54f60ed1b6cd",
    publicName: "gpt-6.1-terra-low",
    displayName: "gpt-6.1-terra-low",
    organization: "openai",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "gpt-6.1-terra-max",
    arenaId: "01a17965-91dc-7aae-a8d7-cc9da5857497",
    publicName: "gpt-6.1-terra-max",
    displayName: "gpt-6.1-terra-max",
    organization: "openai",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "gpt-6.2-astra-max",
    arenaId: "01a1eac7-d35a-7565-a226-fd1f3cb6712a",
    publicName: "gpt-6.2-astra-max",
    displayName: "gpt-6.2-astra-max",
    organization: "openai",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "gpt-6.2-sol-max",
    arenaId: "01a1eac0-c0e0-7aec-b4bb-f6829e2c28a8",
    publicName: "gpt-6.2-sol-max",
    displayName: "gpt-6.2-sol-max",
    organization: "openai",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "gpt-6.3-astra-medium",
    arenaId: "01a26688-59cd-7db7-83d6-5a1691060af1",
    publicName: "gpt-6.3-astra-medium",
    displayName: "gpt-6.3-astra-medium",
    organization: "openai",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "grok-4.6",
    arenaId: "019ff69d-0234-7d00-a218-8fefcc9b7a9d",
    publicName: "grok-4.6",
    displayName: "grok-4.6-medium",
    organization: "xai",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "grok-4.7-xhigh",
    arenaId: "01a0c469-f59d-7f2d-93eb-606f7b9bdbe5",
    publicName: "grok-4.7-xhigh",
    displayName: "grok-4.7-xhigh",
    organization: "xai",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "hy4",
    arenaId: "01a1efe9-7de6-7750-86f7-67d444a4ab00",
    publicName: "hy4",
    displayName: "hy4",
    organization: "tencent",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "hy4-flash",
    arenaId: "01a1efe9-cc5c-7814-9a3d-ac4a3ee43b65",
    publicName: "hy4-flash",
    displayName: "hy4-flash",
    organization: "tencent",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "kimi-k3",
    arenaId: "019f7cb6-9dc5-70ef-aadb-e1287c3384e3",
    publicName: "kimi-k3",
    displayName: "kimi-k3",
    organization: "moonshot",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "kimi-k3.1-pro-max",
    arenaId: "01a19e62-c6bc-7fc5-985e-9dbf4584f080",
    publicName: "kimi-k3.1-pro-max",
    displayName: "kimi-k3.1-pro-max",
    organization: "moonshot",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "Max",
    arenaId: "019b24bb-5caf-71c3-b854-37d0c7086f21",
    publicName: "Max",
    displayName: "Max",
    organization: "boss-bandit",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "mimo-v2.6-flash",
    arenaId: "01a0c5d1-9000-71c6-9c2c-b1b958c71006",
    publicName: "mimo-v2.6-flash",
    displayName: "mimo-v2.6-flash",
    organization: "xiaomi",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "mimo-v2.6-pro",
    arenaId: "01a0dc86-c4b7-7c3e-812f-891aba9574d1",
    publicName: "mimo-v2.6-pro",
    displayName: "mimo-v2.6-pro",
    organization: "xiaomi",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "minimax-m3",
    arenaId: "019e809d-f62d-7192-bb7f-1657e066b5f2",
    publicName: "minimax-m3",
    displayName: "minimax-m3",
    organization: "minimax",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "MiniMax-M4",
    arenaId: "01a23387-426a-7bca-a410-e9d6e906e8a0",
    publicName: "MiniMax-M4",
    displayName: "MiniMax-M4",
    organization: "minimax",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "mistral-large-4-high",
    arenaId: "01a18e6a-bfd8-730b-abac-89ccaff0bcb7",
    publicName: "mistral-large-4-high",
    displayName: "mistral-large-4-high",
    organization: "mistral",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "muse-ember-max",
    arenaId: "01a1c1ad-c7fd-71bb-ae40-b95422e61018",
    publicName: "muse-ember-max",
    displayName: "muse-ember-max",
    organization: "meta",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "muse-spark-1.3-xhigh",
    arenaId: "01a063c1-adb1-73e2-9c02-10b6e7cfb1eb",
    publicName: "muse-spark-1.3-xhigh",
    displayName: "muse-spark-1.3-xhigh",
    organization: "meta",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "muse-wonder-max",
    arenaId: "01a13128-fbce-7dfb-94e0-6a032479956d",
    publicName: "muse-wonder-max",
    displayName: "muse-wonder-max",
    organization: "meta",
    vision: true,
    category: "Text",
  },
  {
    catalogId: "flux-3-image-klein",
    arenaId: "01a14695-753c-7feb-91bb-35a8019af769",
    publicName: "flux-3-image-klein",
    displayName: "flux-3-image-klein",
    organization: "bfl",
    vision: true,
    category: "Image",
  },
  {
    catalogId: "flux-3.1-image",
    arenaId: "01a23ff8-9cb6-7988-9fb0-c317c8880e59",
    publicName: "flux-3.1-image",
    displayName: "flux-3.1-image",
    organization: "bfl",
    vision: true,
    category: "Image",
  },
  {
    catalogId: "gemini-3.1-flash-lite-image (nano-banana-2-lite)",
    arenaId: "019fbb94-0662-7830-808f-ee8dfe6098a2",
    publicName: "gemini-3.1-flash-lite-image (nano-banana-2-lite)",
    displayName: "gemini-3.1-flash-lite-image (nano-banana-2-lite)",
    organization: "google",
    vision: true,
    category: "Image",
  },
  {
    catalogId: "gemini-nano-banana-2.1-2k [web-search]",
    arenaId: "01a11966-2cf0-750f-b7cc-bdafa503fa4b",
    publicName: "gemini-nano-banana-2.1-2k [web-search]",
    displayName: "gemini-nano-banana-2.1-2k [web-search]",
    organization: "google",
    vision: true,
    category: "Image",
  },
  {
    catalogId: "gpt-image-2 (medium)",
    arenaId: "019db344-75b0-7acd-aa20-bcc095ca0ed9",
    publicName: "gpt-image-2 (medium)",
    displayName: "gpt-image-2 (medium)",
    organization: "openai",
    vision: true,
    category: "Image",
  },
  {
    catalogId: "gpt-image-2.5-flare",
    arenaId: "01a0843e-441c-7e8a-aed9-925d8130b7e4",
    publicName: "gpt-image-2.5-flare",
    displayName: "gpt-image-2.5-flare",
    organization: "openai",
    vision: true,
    category: "Image",
  },
  {
    catalogId: "gpt-image-2.5-sunburst",
    arenaId: "01a0843d-e019-78b5-be43-ec2291edc2cf",
    publicName: "gpt-image-2.5-sunburst",
    displayName: "gpt-image-2.5-sunburst",
    organization: "openai",
    vision: true,
    category: "Image",
  },
  {
    catalogId: "gpt-image-2.6-flare (medium)",
    arenaId: "01a1eb2f-acf0-7d5e-aab1-77c0295fcd98",
    publicName: "gpt-image-2.6-flare (medium)",
    displayName: "gpt-image-2.6-flare (medium)",
    organization: "openai",
    vision: true,
    category: "Image",
  },
  {
    catalogId: "gpt-image-2.6-sunburst (medium)",
    arenaId: "01a1eb2f-bc65-7bdd-9b1c-742f5e9a0315",
    publicName: "gpt-image-2.6-sunburst (medium)",
    displayName: "gpt-image-2.6-sunburst (medium)",
    organization: "openai",
    vision: true,
    category: "Image",
  },
  {
    catalogId: "grok-imagine-image",
    arenaId: "019cc6e2-6e4a-76c1-bf57-76b12d98dbf3",
    publicName: "grok-imagine-image",
    displayName: "grok-imagine-image",
    organization: "xai",
    vision: true,
    category: "Image",
  },
  {
    catalogId: "grok-imagine-image-2.0",
    arenaId: "01a0a727-6fa3-7125-9279-0909d492d480",
    publicName: "grok-imagine-image-2.0",
    displayName: "grok-imagine-image-2.0",
    organization: "xai",
    vision: true,
    category: "Image",
  },
  {
    catalogId: "ideogram-4-6",
    arenaId: "01a1f6df-4f08-75eb-8654-265d5d65a526",
    publicName: "ideogram-4-6",
    displayName: "ideogram-4-6",
    organization: "ideogram",
    vision: true,
    category: "Image",
  },
  {
    catalogId: "ideogram-4.5",
    arenaId: "01a0e8eb-2266-7683-9e2a-f6acdaff6cd5",
    publicName: "ideogram-4.5",
    displayName: "ideogram-4.5",
    organization: "ideogram",
    vision: true,
    category: "Image",
  },
  {
    catalogId: "krea-3-high",
    arenaId: "01a1d205-71ca-7517-9671-1257f4d66a80",
    publicName: "krea-3-high",
    displayName: "krea-3-high",
    organization: "krea",
    vision: false,
    category: "Image",
  },
  {
    catalogId: "mai-image-2.7",
    arenaId: "01a20b76-3358-79fb-906a-670d08c61187",
    publicName: "mai-image-2.7",
    displayName: "mai-image-2.7",
    organization: "microsoft-ai",
    vision: false,
    category: "Image",
  },
  {
    catalogId: "muse-image",
    arenaId: "01a1407b-22ea-7a91-a894-b63dc081a05a",
    publicName: "muse-image",
    displayName: "muse-image",
    organization: "meta",
    vision: true,
    category: "Image",
  },
  {
    catalogId: "recraft-v4.1-flash-v2",
    arenaId: "01a1d630-938f-7495-80bc-de9283547469",
    publicName: "recraft-v4.1-flash-v2",
    displayName: "recraft-v4.1-flash-v2",
    organization: "recraft",
    vision: false,
    category: "Image",
  },
  {
    catalogId: "seedream-5.0-lite",
    arenaId: "019c9078-386f-7c92-99f3-97d5d6b0f239",
    publicName: "seedream-5.0-lite",
    displayName: "seedream-5.0-lite",
    organization: "bytedance",
    vision: true,
    category: "Image",
  },
  {
    catalogId: "seedream-5.0-pro",
    arenaId: "019f42b5-8c52-7793-9be8-de35eecf7ea9",
    publicName: "seedream-5.0-pro",
    displayName: "seedream-5.0-pro",
    organization: "bytedance",
    vision: true,
    category: "Image",
  },
  {
    catalogId: "seedream-5.5",
    arenaId: "01a1fa3a-c17c-72ee-93cf-3d0fea0be4d7",
    publicName: "seedream-5.5",
    displayName: "seedream-5.5",
    organization: "bytedance",
    vision: true,
    category: "Image",
  },
  {
    catalogId: "wan2.7-image",
    arenaId: "019db3ef-f2e3-7508-b3bc-c2ba377804ea",
    publicName: "wan2.7-image",
    displayName: "wan2.7-image",
    organization: "wan",
    vision: true,
    category: "Image",
  },
  {
    catalogId: "wan2.7-image-pro",
    arenaId: "019db3f0-b024-7478-bd4d-55ea1ec1d421",
    publicName: "wan2.7-image-pro",
    displayName: "wan2.7-image-pro",
    organization: "wan",
    vision: true,
    category: "Image",
  },
] as LmarenaDirectModelEntry[]);

/** Chat-completions catalog (Text + Search). Image rows are excluded. */
export const LMARENA_DIRECT_CHAT_ENTRIES: readonly LmarenaDirectModelEntry[] =
  LMARENA_DIRECT_MODEL_ENTRIES.filter((m) => m.category === "Text" || m.category === "Search");

/** Image-generation catalog rows (IMAGE_PROVIDERS). */
export const LMARENA_DIRECT_IMAGE_ENTRIES: readonly LmarenaDirectModelEntry[] =
  LMARENA_DIRECT_MODEL_ENTRIES.filter((m) => m.category === "Image");

/**
 * `vision` records Arena's own input capability, but the Direct chat executor sends
 * the prompt as text with no attachments (image parts become "[image]"), so chat rows
 * set supportsVision: false until the executor can upload images. The flag must be an
 * explicit false: a missing flag falls through to MODEL_SPECS and the id heuristic,
 * which would mark vendor-named rows (gemini-*, kimi-k3, ...) as vision-capable.
 *
 * `requiresProviderPrefix`: Arena serves other vendors' models under their own names
 * (gemini-4-neon-high, minimax-m3, ...) plus generic labels such as `Max`, so a bare
 * id must not infer Arena and shadow the vendor's provider. Use `lmarena/<id>`.
 */
export const LMARENA_DIRECT_MODELS: RegistryModel[] = LMARENA_DIRECT_CHAT_ENTRIES.map((m) => ({
  id: m.catalogId,
  name: m.displayName,
  supportsVision: false,
  requiresProviderPrefix: true,
}));

export const LMARENA_DIRECT_IMAGE_MODELS: Array<{
  id: string;
  name: string;
  inputModalities?: string[];
}> = LMARENA_DIRECT_IMAGE_ENTRIES.map((m) => ({
  id: m.catalogId,
  name: m.displayName,
  inputModalities: m.vision ? ["text", "image"] : ["text"],
}));

export function resolveLmarenaArenaId(catalogOrArenaId: string): string | null {
  const raw = catalogOrArenaId.replace(/^(?:lmarena|lma|arena)\//i, "").trim();
  if (!raw) return null;
  const uuidRe = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (uuidRe.test(raw)) return raw;
  const lower = raw.toLowerCase();
  const hit = LMARENA_DIRECT_MODEL_ENTRIES.find(
    (m) =>
      m.catalogId === raw ||
      m.publicName === raw ||
      m.displayName === raw ||
      m.catalogId.toLowerCase() === lower ||
      m.publicName.toLowerCase() === lower ||
      m.displayName.toLowerCase() === lower
  );
  return hit?.arenaId ?? null;
}
