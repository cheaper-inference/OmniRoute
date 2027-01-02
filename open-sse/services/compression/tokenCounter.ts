import {
  countTextTokens,
  isCodexTokenizerContext,
  tokenizerContextFromBody,
  MAX_EXACT_TOKEN_COUNT_CHARS,
} from "../../../src/shared/utils/tiktokenCounter.ts";
import { jsonLength } from "../../utils/jsonSize.ts";

/** Bind text budgets and serialized estimates to the same request tokenizer. */
export function createCompressionTokenCounter(body: object) {
  const context = tokenizerContextFromBody(body);
  const countText = (text: string) => countTextTokens(text, context);
  return {
    countText,
    countSerialized(value: object): number | undefined {
      // Avoid allocating a large JSON string when the tokenizer would estimate it anyway.
      if (!isCodexTokenizerContext(context) || jsonLength(value) > MAX_EXACT_TOKEN_COUNT_CHARS) {
        return undefined;
      }
      return countText(JSON.stringify(value));
    },
  };
}
