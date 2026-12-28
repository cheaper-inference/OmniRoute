// Mistral Vibe CLI tool registry entry — extracted from cliTools.ts to keep the
// registry modular and well under file-size limits.
import type { CliCatalogEntry } from "@/shared/schemas/cliCatalog";

/** Mistral Vibe CLI & vibe-acp coding agent — custom provider via ~/.vibe/config.toml */
export const MISTRAL_VIBE_CLI_TOOL: CliCatalogEntry = {
  id: "mistral-vibe",
  name: "Mistral Vibe CLI",
  icon: "air",
  color: "#FF7000",
  description: "Mistral Vibe CLI & vibe-acp coding agent — custom provider via ~/.vibe/config.toml",
  docsUrl: "https://docs.mistral.ai/studio/vibe",
  configType: "custom",
  category: "code",
  vendor: "Mistral AI",
  acpSpawnable: true,
  baseUrlSupport: "full",
  settingsFile: "~/.vibe/config.toml",
  defaultCommand: "vibe",
};
