// Return fresh arrays for each model, including models exposed through both providers.
// contextLength stays in each row: claude-context-1m-supported-models.test.ts reads it from the source text.
export function claudeFixedSamplingCapabilities() {
  return {
    maxOutputTokens: 128000,
    supportsReasoning: true,
    supportedThinkingEfforts: ["low", "medium", "high", "xhigh", "max"],
    supportsXHighEffort: true,
    supportsVision: true,
    unsupportedParams: ["temperature", "top_p", "top_k"],
  } as const;
}
