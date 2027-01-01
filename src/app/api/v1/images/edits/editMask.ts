import { isKieMaskEditTarget, withoutRefusingKieTargets } from "./kieEdit.ts";
import type { EditTarget, KieEditInput } from "./kieEdit.ts";
import { isBuiltinOpenAIEditProvider } from "./openAIEdit.ts";

export function isGeminiImageEditTarget(
  parsed: EditTarget["parsed"],
  providerConfig: EditTarget["providerConfig"]
): boolean {
  return providerConfig?.format === "gemini-image" || parsed.provider === "antigravity";
}

/**
 * Only a built-in OpenAI target (dispatchBuiltinOpenAIEdit) and KIE's mask model send the mask
 * upstream. A masked Combo that has one never falls back to a target that would edit without the
 * mask; a Combo without one keeps ignoring the mask for legacy targets (e.g. OpenRouter,
 * #21031), while excluding Antigravity/Gemini edit targets that explicitly reject masks.
 * KIE targets that would refuse the request leave first, so none of them claims the mask.
 */
export function maskHonoringEditTargets<T extends EditTarget>(
  targets: T[],
  ctx: KieEditInput
): T[] {
  const able = withoutRefusingKieTargets(targets, ctx);
  if (!ctx.hasMask) return able;
  const honoring = able.filter(
    (target) => isBuiltinOpenAIEditProvider(target.providerConfig) || isKieMaskEditTarget(target)
  );
  if (honoring.length > 0) return honoring;
  return able.filter(
    ({ parsed, providerConfig }) => !isGeminiImageEditTarget(parsed, providerConfig)
  );
}
