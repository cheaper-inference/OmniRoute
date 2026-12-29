import { z } from "zod";
import { extractComboTestResponseText } from "@/lib/combos/testHealth";
import { isChatProbeRefusal } from "@/lib/providers/chatProbePolicy";
import {
  isSettledProbe,
  type ModelProbeCapabilities,
  type ModelProbeCapability,
  type ModelProbeVerdict,
} from "@/shared/contracts/modelCapabilityProbes";
import { classifyTestErrorQuota, extractProviderErrorMessage } from "./modelTestRunner";

const TOOL_NAME = "probe_ack";
const TEST_IMAGE =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";

type ProbeVerdicts = Partial<Record<ModelProbeCapability, ModelProbeVerdict>>;
type SendProbe = (
  capability: ModelProbeCapability,
  body: Record<string, unknown>
) => Promise<Response>;

function shortWav(): string {
  const sampleRate = 8000;
  const dataLength = (sampleRate / 10) * 2;
  const wav = Buffer.alloc(44 + dataLength);
  wav.write("RIFF", 0);
  wav.writeUInt32LE(wav.length - 8, 4);
  wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(sampleRate, 24);
  wav.writeUInt32LE(sampleRate * 2, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(dataLength, 40);
  return wav.toString("base64");
}

function buildProbeBody(model: string, capability: ModelProbeCapability) {
  const prompt = "Reply with OK.";
  const body = { model, stream: false, max_tokens: 64 };
  switch (capability) {
    case "tools":
      return {
        ...body,
        messages: [{ role: "user", content: `Call the ${TOOL_NAME} function with no arguments.` }],
        tools: [
          {
            type: "function",
            function: {
              name: TOOL_NAME,
              description: "Acknowledge a capability check",
              parameters: { type: "object", properties: {}, additionalProperties: false },
            },
          },
        ],
        tool_choice: "auto",
      };
    case "vision":
      return {
        ...body,
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: prompt },
              { type: "image_url", image_url: { url: TEST_IMAGE } },
            ],
          },
        ],
      };
    case "audioInput":
      return {
        ...body,
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: prompt },
              { type: "input_audio", input_audio: { data: shortWav(), format: "wav" } },
            ],
          },
        ],
      };
    default:
      return { ...body, messages: [{ role: "user", content: prompt }] };
  }
}

const completionSchema = z.object({
  error: z.unknown().optional(),
  choices: z
    .array(
      z.object({
        message: z
          .object({
            tool_calls: z
              .array(z.object({ function: z.object({ name: z.string() }).optional() }))
              .optional(),
          })
          .optional(),
      })
    )
    .optional(),
});

function classifyFailure(status: number, body: unknown): ModelProbeVerdict {
  const message = extractProviderErrorMessage(body, "");
  if (status === 429 || classifyTestErrorQuota(message).isQuota) return "rate_limited";
  if (status === 401 || status === 403) return "auth";
  if (status === 404) return "not_found";
  if (status === 408 || status === 504) return "timeout";
  if (status >= 500 || isChatProbeRefusal(body)) return "unavailable";
  return "error";
}

async function measureCapability(model: string, capability: ModelProbeCapability, send: SendProbe) {
  try {
    const response = await send(capability, buildProbeBody(model, capability));
    const body: unknown = await response.json().catch(() => null);
    const completion = completionSchema.safeParse(body);
    if (!response.ok || (completion.success && completion.data.error)) {
      return { verdict: classifyFailure(response.status, body), answered: false };
    }
    const calledTool =
      completion.success &&
      completion.data.choices?.some(({ message }) =>
        message?.tool_calls?.some((call) => call.function?.name === TOOL_NAME)
      );
    const canCountReasoning = capability === "chat" || capability === "tools";
    const hasText = Boolean(extractComboTestResponseText(body, canCountReasoning));
    const answered = Boolean(calledTool || hasText);
    const verified = capability === "tools" ? calledTool : hasText;
    const verdict: ModelProbeVerdict = verified ? "answered" : "error";
    return { verdict, answered };
  } catch (error: unknown) {
    const timedOut = error instanceof Error && ["AbortError", "TimeoutError"].includes(error.name);
    const verdict: ModelProbeVerdict = timedOut ? "timeout" : "unavailable";
    return { verdict, answered: false };
  }
}

async function measureChatAndTools(
  model: string,
  cached: ModelProbeCapabilities,
  now: number,
  send: SendProbe
): Promise<ProbeVerdicts> {
  const chatSettled = isSettledProbe(cached.chat, now);
  if (chatSettled && cached.chat?.verdict !== "answered") return {};

  const verdicts: ProbeVerdicts = {};
  if (!isSettledProbe(cached.tools, now)) {
    const tools = await measureCapability(model, "tools", send);
    verdicts.tools = tools.verdict;
    if (tools.answered && !chatSettled) verdicts.chat = "answered";
    if (tools.verdict !== "error" && !tools.answered) {
      if (!chatSettled) verdicts.chat = tools.verdict;
      return verdicts;
    }
  }
  if (!chatSettled && !verdicts.chat) {
    verdicts.chat = (await measureCapability(model, "chat", send)).verdict;
  }
  return verdicts;
}

export async function measureModelCapabilities(
  model: string,
  cached: ModelProbeCapabilities,
  probeAudio: boolean,
  now: number,
  send: SendProbe
): Promise<ProbeVerdicts> {
  const verdicts = await measureChatAndTools(model, cached, now, send);
  if ((verdicts.chat ?? cached.chat?.verdict) !== "answered") return verdicts;
  if (verdicts.tools && !["answered", "error"].includes(verdicts.tools)) return verdicts;

  const inputs = probeAudio ? (["vision", "audioInput"] as const) : (["vision"] as const);
  for (const capability of inputs) {
    if (isSettledProbe(cached[capability], now)) continue;
    const { verdict } = await measureCapability(model, capability, send);
    verdicts[capability] = verdict;
    if (verdict !== "answered" && verdict !== "error") break;
  }
  return verdicts;
}
