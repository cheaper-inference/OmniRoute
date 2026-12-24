// #19862: providers with a verified contract that accepts `thinking: {type: "disabled"}` on a
// Claude-format request: anthropic and claude (services/claudeAdaptiveThinking.ts), deepseek
// (services/deepseekThinking.ts), kimi-coding and kimi-coding-apikey
// (translator/helpers/claudeHelper.ts) and xiaomi-mimo (services/mimoThinking.ts).
const THINKING_DISABLED_VERIFIED_PROVIDERS: ReadonlySet<string> = new Set([
  "anthropic",
  "claude",
  "deepseek",
  "kimi-coding",
  "kimi-coding-apikey",
  "xiaomi-mimo",
]);

export function acceptsThinkingDisabled(provider: unknown): boolean {
  return typeof provider === "string" && THINKING_DISABLED_VERIFIED_PROVIDERS.has(provider);
}
