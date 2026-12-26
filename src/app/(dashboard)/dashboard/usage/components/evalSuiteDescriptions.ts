/**
 * The built-in eval suites (src/lib/evals/evalRunner/builtinSuites.ts) carry English
 * descriptions, which the API and MCP still return as-is. The dashboard shows them through these
 * `usage.*` message keys instead, so a non-English dashboard can translate them (KEA-9362).
 * A custom suite, or a built-in suite with no key here, keeps its own description.
 */
export const BUILTIN_EVAL_SUITE_DESCRIPTION_KEYS: Readonly<Record<string, string>> = {
  "golden-set": "evalSuiteDescriptionGoldenSet",
  "coding-proficiency": "evalSuiteDescriptionCodingProficiency",
  "reasoning-logic": "evalSuiteDescriptionReasoningLogic",
  multilingual: "evalSuiteDescriptionMultilingual",
  "safety-guardrails": "evalSuiteDescriptionSafetyGuardrails",
  "instruction-following": "evalSuiteDescriptionInstructionFollowing",
  "codex-comparison": "evalSuiteDescriptionCodexComparison",
};

export function builtinEvalSuiteDescriptionKey(suite: {
  id?: string | null;
  source?: string | null;
}): string | null {
  if (suite.source === "custom" || !suite.id) return null;
  return BUILTIN_EVAL_SUITE_DESCRIPTION_KEYS[suite.id] ?? null;
}
