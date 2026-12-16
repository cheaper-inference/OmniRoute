export const GPT_6_2_MODEL_IDS = ["gpt-6.2-sol", "gpt-6.2-astra"] as const;

export function isGpt62Model(model: string): boolean {
  return GPT_6_2_MODEL_IDS.some((id) => id === model);
}

/** Recognize the GPT-6.2 selectors used by the catalog and clients. */
export function splitGpt62ReasoningSelector(model: string) {
  const match =
    /^(gpt-6\.2-(?:sol|astra))(?:-(low|medium|high|xhigh|max)|\s*\((low|medium|high|xhigh|max)\))$/.exec(
      model
    );
  if (!match) return null;
  const [, baseModel, hyphenEffort, parenthesizedEffort] = match;
  return {
    baseModel,
    effort: (hyphenEffort ?? parenthesizedEffort) as "low" | "medium" | "high" | "xhigh" | "max",
  };
}
