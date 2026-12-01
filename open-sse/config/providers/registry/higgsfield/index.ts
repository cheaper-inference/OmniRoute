import type { RegistryEntry } from "../../shared.ts";

export const HIGGSFIELD_IMAGE_MODELS = [
  { id: "higgsfield-ai/soul/standard", name: "Soul Standard" },
  { id: "higgsfield-ai/soul/cinema", name: "Soul Cinema" },
  { id: "higgsfield-ai/cinema-studio", name: "Cinema Studio" },
  { id: "higgsfield-ai/soul/v2/image-to-image", name: "Soul V2 Image-to-Image" },
  { id: "bytedance/seedream/v5.0/pro/text-to-image", name: "Seedream 5.0 Pro Text-to-Image" },
  { id: "bytedance/seedream/v5.0/pro/edit", name: "Seedream 5.0 Pro Edit" },
] as const;

export const higgsfieldProvider: RegistryEntry = {
  id: "higgsfield",
  // Key API image/video models address as hfld-api/<slug>.
  alias: "hfld-api",
  format: "openai",
  executor: "default",
  baseUrl: "https://api.higgsfield.ai",
  authType: "apikey",
  authHeader: "key",
  models: [...HIGGSFIELD_IMAGE_MODELS],
};

/**
 * Plan MCP OAuth sibling for the unified Higgsfield dashboard card.
 * Tokens authorize https://mcp.higgsfield.ai/mcp (Streamable HTTP).
 * Live catalog via MCP `models_explore` → public ids `hfld-mcp/<id>`.
 */
export const higgsfield_oauthProvider: RegistryEntry = {
  id: "higgsfield-oauth",
  alias: "hfld-mcp",
  format: higgsfieldProvider.format,
  executor: "default",
  baseUrl: "https://mcp.higgsfield.ai/mcp",
  authType: "oauth",
  authHeader: "bearer",
  oauth: {
    tokenUrl: "https://higgsfield.ai/_clerk/oauth/token",
  },
  models: [],
};
