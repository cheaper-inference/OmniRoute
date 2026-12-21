/**
 * PDF advertisement for native Claude document models when the catalog has no
 * modality row. Opus, Sonnet and Haiku generations 4 and 5, plus Fable and
 * Mythos. Claude 3 and earlier stay on the vision-only fallback.
 */
import { ciTransportSupportsInput } from "@omniroute/open-sse/utils/ciTransportInput.ts";

const VISION_PDF_PROVIDERS = new Set(["openai", "claude", "anthropic", "gemini", "vertex"]);

const MODERN_CLAUDE_DOCUMENT =
  /(?:^|[^a-z0-9])claude-(?:opus|sonnet|haiku)-[45](?:[^0-9]|$)|(?:^|[^a-z0-9])claude-(?:fable|mythos)(?:[^a-z0-9]|$)/;

export interface ClaudePdfResolutionInput {
  textOnlyTransport: boolean;
  provider: string | null;
  model: string | null;
  inputDeclarations: readonly string[] | undefined;
  modalitiesInput: readonly string[];
  modalitiesOutput: readonly string[];
  supportsVision: boolean | null;
}

export interface AdvertisedModalities {
  supportsPdf: boolean | null;
  input: string[];
  output: string[];
}

export function isConfirmedClaudeDocumentModel(model: string | null | undefined): boolean {
  if (!model) return false;
  const leaf = model.trim().toLowerCase().replaceAll(".", "-").split("/").pop() ?? "";
  return MODERN_CLAUDE_DOCUMENT.test(leaf);
}

function isNativeClaudeDocumentProvider(provider: string | null | undefined): boolean {
  return provider === "claude" || provider === "anthropic";
}

function filterTransportKinds(provider: string, model: string, kinds: readonly string[]): string[] {
  return kinds.filter((kind) => ciTransportSupportsInput(provider, model, kind));
}

function syncedDeclaresPdf(modalities: readonly string[]): boolean {
  return modalities.includes("pdf") || modalities.includes("application/pdf");
}

function synthesizeClaudeDocumentInput(supportsVision: boolean | null): string[] {
  return supportsVision === true ? ["text", "image", "pdf"] : ["text", "pdf"];
}

/** Preserve the historical PDF verdict, then fill confirmed native Claude models. */
export function resolveSupportsPdf(input: ClaudePdfResolutionInput): boolean | null {
  if (
    input.textOnlyTransport ||
    !ciTransportSupportsInput(input.provider ?? "", input.model ?? "", "pdf")
  ) {
    return false;
  }
  if (input.inputDeclarations) {
    return input.inputDeclarations.includes("pdf") || input.inputDeclarations.includes("file");
  }
  if (syncedDeclaresPdf(input.modalitiesInput)) return true;
  if (input.supportsVision === true && VISION_PDF_PROVIDERS.has(input.provider ?? "")) return true;
  if (
    input.modalitiesInput.length === 0 &&
    isNativeClaudeDocumentProvider(input.provider) &&
    isConfirmedClaudeDocumentModel(input.model)
  ) {
    return true;
  }
  return null;
}

function shouldSynthesizeClaudePdf(
  input: ClaudePdfResolutionInput,
  supportsPdf: boolean | null
): boolean {
  return (
    supportsPdf === true &&
    isNativeClaudeDocumentProvider(input.provider) &&
    isConfirmedClaudeDocumentModel(input.model)
  );
}

/**
 * Modalities shipped to catalog clients. A confirmed Claude document model with
 * an empty catalog gains `pdf` beside text (and image when the model is vision
 * capable). Explicit declarations and non-empty synced lists are returned as-is.
 */
export function resolveAdvertisedModalities(input: ClaudePdfResolutionInput): AdvertisedModalities {
  const supportsPdf = resolveSupportsPdf(input);
  if (input.textOnlyTransport) {
    return { supportsPdf, input: ["text"], output: ["text"] };
  }

  const provider = input.provider ?? "";
  const model = input.model ?? "";
  const output = [...input.modalitiesOutput];
  if (input.inputDeclarations) {
    return {
      supportsPdf,
      input: filterTransportKinds(provider, model, input.inputDeclarations),
      output,
    };
  }

  const synced = filterTransportKinds(provider, model, input.modalitiesInput);
  if (synced.length > 0 || !shouldSynthesizeClaudePdf(input, supportsPdf)) {
    return { supportsPdf, input: synced, output };
  }

  return {
    supportsPdf,
    input: filterTransportKinds(
      provider,
      model,
      synthesizeClaudeDocumentInput(input.supportsVision)
    ),
    output: output.length > 0 ? output : ["text"],
  };
}
