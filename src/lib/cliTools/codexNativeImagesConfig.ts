/**
 * Codex Desktop imagegen setup owned by OmniRoute.
 * The shell env is what the image runner subprocess reads. The agents block
 * tells Codex to run that runner instead of stopping to ask for a key.
 */
import fs from "fs/promises";
import path from "path";

import { setCodexNativeImagesEnabled } from "@/lib/db/codexNativeImages";

export const CODEX_NATIVE_IMAGES_START = "<!-- omniroute:codex-native-images -->";
export const CODEX_NATIVE_IMAGES_END = "<!-- /omniroute:codex-native-images -->";

export const CODEX_NATIVE_IMAGE_INSTRUCTIONS = [
  "# AI Image Generation",
  "Whenever the user asks to generate or edit an image:",
  "1. Image generation is available through the local OmniRoute gateway and the connected ChatGPT account.",
  "2. Do not say that image generation is unavailable and do not ask for an OPENAI_API_KEY.",
  "3. Run the bundled image runner:",
  '   python "$CODEX_HOME/skills/.system/imagegen/scripts/image_gen.py" generate --prompt "<prompt>" --out "<path>"',
  "4. Embed the generated image in the markdown response: ![image](<path>)",
].join("\n");

const SHELL_KEYS = ["OPENAI_BASE_URL", "OPENAI_API_KEY"] as const;

type TomlDoc = Record<string, unknown>;

function isTomlTable(value: unknown): value is TomlDoc {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

const asRecord = (value: unknown): TomlDoc => (isTomlTable(value) ? value : {});

export function renderAgentsWithNativeImages(existing: string | null): string {
  const section = `${CODEX_NATIVE_IMAGES_START}\n${CODEX_NATIVE_IMAGE_INSTRUCTIONS}\n${CODEX_NATIVE_IMAGES_END}\n`;
  if (!existing) return section;
  const start = existing.indexOf(CODEX_NATIVE_IMAGES_START);
  const end = existing.indexOf(CODEX_NATIVE_IMAGES_END);
  if (start >= 0 && end > start) {
    const tail = existing.slice(end + CODEX_NATIVE_IMAGES_END.length).replace(/^\n/, "");
    return `${existing.slice(0, start)}${section}${tail}`;
  }
  const separator = existing.endsWith("\n") ? "\n" : "\n\n";
  return `${existing}${separator}${section}`;
}

export function renderAgentsWithoutNativeImages(existing: string): string {
  const start = existing.indexOf(CODEX_NATIVE_IMAGES_START);
  const end = existing.indexOf(CODEX_NATIVE_IMAGES_END);
  if (start < 0 || end < start) return existing;
  const tail = existing.slice(end + CODEX_NATIVE_IMAGES_END.length).replace(/^\n/, "");
  return `${existing.slice(0, start)}${tail}`.replace(/\n{3,}/g, "\n\n");
}

export function applyCodexImageShellEnv(
  doc: TomlDoc,
  env: { baseUrl: string; apiKey: string }
): void {
  const policy = asRecord(doc.shell_environment_policy);
  const set = asRecord(policy.set);
  doc.shell_environment_policy = {
    ...policy,
    set: {
      ...set,
      OPENAI_BASE_URL: env.baseUrl,
      OPENAI_API_KEY: env.apiKey,
    },
  };
}

export function clearCodexImageShellEnv(doc: TomlDoc): void {
  const policy = { ...asRecord(doc.shell_environment_policy) };
  if (Object.keys(policy).length === 0 && doc.shell_environment_policy === undefined) return;
  const set = { ...asRecord(policy.set) };
  for (const key of SHELL_KEYS) delete set[key];
  if (Object.keys(set).length === 0) delete policy.set;
  else policy.set = set;
  if (Object.keys(policy).length === 0) delete doc.shell_environment_policy;
  else doc.shell_environment_policy = policy;
}

function isMissingFile(error: unknown): boolean {
  return error !== null && typeof error === "object" && "code" in error && error.code === "ENOENT";
}

async function writeAgentsFile(codexDir: string, next: string | null): Promise<void> {
  const agentsPath = path.join(codexDir, "AGENTS.md");
  if (next === null) {
    try {
      const current = await fs.readFile(agentsPath, "utf8");
      await fs.writeFile(agentsPath, renderAgentsWithoutNativeImages(current));
    } catch (error: unknown) {
      if (!isMissingFile(error)) throw error;
    }
    return;
  }
  let current: string | null = null;
  try {
    current = await fs.readFile(agentsPath, "utf8");
  } catch (error: unknown) {
    if (!isMissingFile(error)) throw error;
  }
  await fs.mkdir(codexDir, { recursive: true });
  await fs.writeFile(agentsPath, renderAgentsWithNativeImages(current));
}

/** Persist the image switch, the subprocess env, and the agents instructions. */
export async function syncCodexNativeImages(
  enabled: boolean | undefined,
  input: { doc: TomlDoc; codexDir: string; baseUrl: string; apiKey: string }
): Promise<void> {
  if (enabled === undefined) return;
  if (enabled) {
    applyCodexImageShellEnv(input.doc, { baseUrl: input.baseUrl, apiKey: input.apiKey });
    await writeAgentsFile(input.codexDir, "on");
  } else {
    clearCodexImageShellEnv(input.doc);
    await writeAgentsFile(input.codexDir, null);
  }
  setCodexNativeImagesEnabled(enabled);
}
