export const GPT_6_3_ASTRA = "gpt-6.3-astra";
export const GPT_6_3_ASTRA_EFFORTS = ["low", "medium", "high", "xhigh", "max"] as const;
export const ASTRA_CODEX_DEFAULT_CONTEXT = 272_000;
export const ASTRA_CODEX_MAX_CONTEXT = 872_000;

export function isAstraSlug(model: string): boolean {
  return (
    model === GPT_6_3_ASTRA || splitCodexGptReasoningSelector(model)?.baseModel === GPT_6_3_ASTRA
  );
}

export const GPT_6_2_MODEL_IDS = ["gpt-6.2-sol", "gpt-6.2-astra"] as const;

export function isGpt62Model(model: string): boolean {
  return GPT_6_2_MODEL_IDS.some((id) => id === model);
}

/** Recognize the GPT-6.2 selectors used by the catalog and clients. */
export function splitGpt62ReasoningSelector(model: string) {
  const selector = splitCodexGptReasoningSelector(model);
  return selector && isGpt62Model(selector.baseModel) ? selector : null;
}

/** Codex accepts Astra 6.3 on the OAuth route. Other providers keep their existing IDs. */
export function splitCodexGptReasoningSelector(model: string) {
  const match =
    /^(gpt-6\.(?:2-(?:sol|astra)|3-astra))(?:-(low|medium|high|xhigh|max)|\s*\((low|medium|high|xhigh|max)\))$/.exec(
      model
    );
  if (!match) return null;
  const [, baseModel, hyphenEffort, parenthesizedEffort] = match;
  return {
    baseModel,
    effort: (hyphenEffort ?? parenthesizedEffort) as "low" | "medium" | "high" | "xhigh" | "max",
  };
}
