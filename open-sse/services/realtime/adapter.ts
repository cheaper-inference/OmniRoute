import type WebSocket from "ws";

import { openAIRealtimeAdapter } from "./openAI.ts";

export { isRealtimeModel, listRealtimeProviders } from "../../config/realtimeRegistry.ts";

export type RealtimeUsage = {
  responseId: string;
  status?: "completed" | "cancelled" | "failed" | "incomplete";
  inputTokens: number;
  inputTextTokens?: number;
  outputTokens: number;
  outputTextTokens?: number;
  totalTokens: number;
  cachedInputTokens?: number;
  cachedInputTextTokens?: number;
  inputAudioTokens?: number;
  inputImageTokens?: number;
  outputAudioTokens?: number;
  cachedInputAudioTokens?: number;
  cachedInputImageTokens?: number;
};

export type RealtimeConnectOptions = {
  model: string;
  apiKey: string;
  /** Resolved connection proxy. Null means direct egress is authorized. */
  proxy: string | null;
  signal: AbortSignal;
  maxPayload: number;
};

export type RealtimeClientAction = "forward" | "response" | "reject" | "audio";

export interface RealtimeAdapter {
  proxyTarget: string;
  connect(options: RealtimeConnectOptions): WebSocket;
  isResponseCreated(event: unknown): boolean;
  isResponseDone(event: unknown): boolean;
  getUsage(event: unknown): RealtimeUsage | undefined;
  classifyClientMessage(
    event: unknown,
    model: string,
    options?: { allowAutomaticResponses: boolean }
  ): RealtimeClientAction;
  isSessionManualResponse(event: unknown): boolean | undefined;
}

const adapters: ReadonlyMap<string, RealtimeAdapter> = new Map([["openai", openAIRealtimeAdapter]]);

export function getRealtimeAdapter(provider: string): RealtimeAdapter | undefined {
  return adapters.get(provider);
}
