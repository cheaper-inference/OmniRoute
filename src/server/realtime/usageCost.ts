import type { RealtimeUsage } from "@omniroute/open-sse/services/realtime/adapter.ts";

// USD per million tokens, from https://developers.openai.com/api/docs/pricing
// and the GPT-Realtime, GPT-Realtime-1.5 and GPT-Realtime-2 model pages.
type Rates = { input: number; cached: number; output: number };
type RealtimeRates = { text: Rates; audio?: Rates; image?: Omit<Rates, "output"> };

const realtimeRates: RealtimeRates = {
  text: { input: 4, cached: 0.4, output: 16 },
  audio: { input: 32, cached: 0.4, output: 64 },
  image: { input: 5, cached: 0.5 },
};
const realtime2Rates: RealtimeRates = {
  ...realtimeRates,
  text: { ...realtimeRates.text, output: 24 },
};
const miniText = { input: 0.6, cached: 0.06, output: 2.4 };
const openAiRates = new Map<string, RealtimeRates>([
  ["gpt-realtime", realtimeRates],
  ["gpt-realtime-2025-08-28", realtimeRates],
  ["gpt-realtime-1.5", realtimeRates],
  ["gpt-realtime-2", realtime2Rates],
  ["gpt-realtime-2.1", realtime2Rates],
  [
    "gpt-realtime-2.1-mini",
    {
      text: miniText,
      audio: { input: 10, cached: 0.3, output: 20 },
      image: { input: 0.8, cached: 0.08 },
    },
  ],
  ["gpt-realtime-mini", { text: miniText }],
  ["gpt-realtime-mini-2025-12-15", { text: miniText }],
]);

export function hasRealtimePricing(provider: string, model: string): boolean {
  const rates = provider === "openai" ? openAiRates.get(model) : undefined;
  return Boolean(rates?.audio && rates.image);
}

function inputCost(total: number, cached: number, rates: Omit<Rates, "output">) {
  return (total - cached) * rates.input + cached * rates.cached;
}

function splitModalities(total: number, text?: number, audio?: number, image?: number) {
  const counts = [total, text, audio, image];
  if (counts.some((count) => count !== undefined && (!Number.isSafeInteger(count) || count < 0))) {
    return null;
  }
  const remainder = total - ((text ?? 0) + (audio ?? 0) + (image ?? 0));
  const unspecified = counts.filter((count) => count === undefined).length;
  if (remainder < 0 || (remainder > 0 && unspecified !== 1)) return null;
  return { text: text ?? remainder, audio: audio ?? remainder, image: image ?? remainder };
}

export function estimateRealtimeCost(provider: string, model: string, usage: RealtimeUsage) {
  const rates = provider === "openai" ? openAiRates.get(model) : undefined;
  const { inputTokens, outputTokens, totalTokens } = usage;
  if (!rates || !Number.isSafeInteger(totalTokens) || inputTokens + outputTokens !== totalTokens) {
    return null;
  }
  const input = splitModalities(
    inputTokens,
    usage.inputTextTokens,
    usage.inputAudioTokens,
    usage.inputImageTokens
  );
  const output = splitModalities(outputTokens, usage.outputTextTokens, usage.outputAudioTokens, 0);
  const cached = splitModalities(
    usage.cachedInputTokens ?? 0,
    usage.cachedInputTextTokens ?? (input?.text === 0 ? 0 : undefined),
    usage.cachedInputAudioTokens ?? (input?.audio === 0 ? 0 : undefined),
    usage.cachedInputImageTokens ?? (input?.image === 0 ? 0 : undefined)
  );
  if (
    !input ||
    !output ||
    !cached ||
    (inputTokens > 0 && usage.cachedInputTokens === undefined) ||
    (input.audio + output.audio > 0 && !rates.audio) ||
    (input.image > 0 && !rates.image) ||
    cached.text > input.text ||
    cached.audio > input.audio ||
    cached.image > input.image
  ) {
    return null;
  }
  const inputUsdPerMillion =
    inputCost(input.text, cached.text, rates.text) +
    (rates.audio ? inputCost(input.audio, cached.audio, rates.audio) : 0) +
    (rates.image ? inputCost(input.image, cached.image, rates.image) : 0);
  const outputUsdPerMillion =
    output.text * rates.text.output + output.audio * (rates.audio?.output ?? 0);
  return {
    amountUsd: (inputUsdPerMillion + outputUsdPerMillion) / 1_000_000,
    // The ledger's scalar input and output prices are effective (weighted) rates.
    unitPriceInput: inputTokens ? inputUsdPerMillion / inputTokens : 0,
    unitPriceOutput: outputTokens ? outputUsdPerMillion / outputTokens : 0,
  };
}
