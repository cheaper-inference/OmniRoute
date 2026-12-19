import { resolveProviderName, type ProviderNodeEntry } from "@/lib/display/useProviderNodeMap";
import {
  isAnthropicCompatibleProvider,
  isOpenAICompatibleProvider,
} from "@/shared/constants/providers";

export const PROVIDER_LABEL: Record<string, string> = {
  chatgpt: "ChatGPT",
  antigravity: "Antigravity",
  github: "GitHub Copilot",
  kiro: "Kiro AI",
  "amazon-q": "Amazon Q",
  codex: "OpenAI Codex",
  claude: "Claude Code",
  glm: "GLM (Z.AI)",
  zai: "Z.AI",
  glmt: "GLM Thinking",
  "opencode-go": "OpenCode Go",
  "ollama-cloud": "Ollama Cloud",
  moonshot: "Kimi",
  kimi: "Kimi",
  "kimi-coding": "Kimi Coding",
  "kimi-coding-apikey": "Kimi Coding",
  minimax: "MiniMax",
  "minimax-cn": "MiniMax CN",
  nanogpt: "NanoGPT",
  nan: "NaN.Builders",
  apmix: "Apmix",
  deepseek: "DeepSeek",
  "xai-oauth": "xAI OAuth (Grok)",
  "grok-cli": "Grok Build",
  llmgateway: "LLM Gateway",
  lyceum: "Lyceum",
  clinepass: "ClinePass",
  stencil: "OMP Pass (Stencil Cloud)",
  "omp-pass": "OMP Pass (Stencil Cloud)",
  "inf-code": "InfCode",
  "mistral-vibe": "Mistral Vibe CLI",
};

export function buildQuotaProviderLabels(
  providers: readonly string[],
  nodeMap: Map<string, ProviderNodeEntry>
): Record<string, string> {
  const labels = { ...PROVIDER_LABEL };
  for (const provider of providers) {
    if (
      !Object.hasOwn(labels, provider) &&
      (isOpenAICompatibleProvider(provider) || isAnthropicCompatibleProvider(provider))
    ) {
      labels[provider] = resolveProviderName(provider, nodeMap);
    }
  }
  return labels;
}

export const PROVIDER_ORDER: Record<string, number> = {
  antigravity: 1,
  github: 3,
  codex: 4,
  claude: 5,
  kiro: 6,
  glm: 7,
  zai: 8,
  glmt: 9,
  "opencode-go": 10,
  "ollama-cloud": 11,
  "kimi-coding": 12,
  "kimi-coding-apikey": 12,
  minimax: 13,
  "minimax-cn": 14,
  nanogpt: 15,
  "xai-oauth": 16,
  "grok-cli": 17,
  llmgateway: 18,
  lyceum: 19,
  clinepass: 20,
  "inf-code": 21,
  "mistral-vibe": 22,
  stencil: 23,
};

export const TIER_FILTERS = [
  { key: "all", labelKey: "tierAll" },
  { key: "enterprise", labelKey: "tierEnterprise" },
  { key: "team", labelKey: "tierTeam" },
  { key: "business", labelKey: "tierBusiness" },
  { key: "ultra", labelKey: "tierUltra" },
  { key: "pro", labelKey: "tierPro" },
  { key: "plus", labelKey: "tierPlus" },
  { key: "lite", labelKey: "tierLite" },
  { key: "free", labelKey: "tierFree" },
  { key: "unknown", labelKey: "tierUnknown" },
];

/** Fold family API-key alias ids into their canonical dashboard quota group. */
const QUOTA_PROVIDER_GROUP_ALIASES: Readonly<Record<string, string>> = {
  "kimi-coding-apikey": "kimi-coding",
  "omp-pass": "stencil",
};

export function canonicalQuotaProviderGroup(provider: string): string {
  return QUOTA_PROVIDER_GROUP_ALIASES[provider] ?? provider;
}
