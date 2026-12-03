// The autoland workflow runs without installed dependencies, so it cannot import the counts registry.
// tests/unit/derived-refresh-digit-docs.test.ts keeps this allowlist in sync with that registry.
export const DIGITS_ONLY_DOCS = Object.freeze([
  "README.md",
  "docs/README.md",
  "docs/architecture/ARCHITECTURE.md",
  "docs/architecture/CODEBASE_DOCUMENTATION.md",
  "docs/architecture/REPOSITORY_MAP.md",
  "docs/architecture/RESILIENCE_GUIDE.md",
  "docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md",
  "docs/frameworks/A2A-SERVER.md",
  "docs/frameworks/ACP.md",
  "docs/frameworks/AGENTBRIDGE.md",
  "docs/frameworks/AGENT_PROTOCOLS_GUIDE.md",
  "docs/frameworks/CLOUD_AGENT.md",
  "docs/frameworks/MCP-SERVER.md",
  "docs/frameworks/OPEN_SSE_ARCHITECTURE.md",
  "docs/getting-started/AUTO-COMBO-GUIDE.md",
  "docs/getting-started/FREE-TIERS-GUIDE.md",
  "docs/getting-started/SELF_HOST_GUIDE.md",
  "docs/guides/FEATURES.md",
  "docs/guides/FREE_PROVIDER_RANKINGS.md",
  "docs/guides/I18N.md",
  "docs/guides/TIERS.md",
  "docs/reference/FREE_TIERS.md",
  "docs/routing/AUTO-COMBO.md",
  "open-sse/mcp-server/README.md",
  "skills/README.md",
]);

export const DIGITS_ONLY_SVGS = Object.freeze([
  "public/images/tier-flow-dark.svg",
  "public/images/tier-flow-light.svg",
]);
