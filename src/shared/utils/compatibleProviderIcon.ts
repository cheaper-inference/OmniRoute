import {
  isAnthropicCompatibleProvider,
  isClaudeCodeCompatibleProvider,
  isOpenAICompatibleProvider,
} from "@/shared/constants/providers";

const COMPATIBLE_PROVIDER_ICON_SRC = "/providers/cli-generic.svg";

export function getCompatibleProviderIcon(providerId: string) {
  const src = COMPATIBLE_PROVIDER_ICON_SRC;
  if (isOpenAICompatibleProvider(providerId)) return { src, fallbackText: "OC" };
  if (isClaudeCodeCompatibleProvider(providerId)) return { src, fallbackText: "CC" };
  if (isAnthropicCompatibleProvider(providerId)) return { src, fallbackText: "AC" };
  return undefined;
}
