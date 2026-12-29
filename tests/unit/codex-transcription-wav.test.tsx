// @vitest-environment node
import { expect, it, vi } from "vitest";
import { convertToPcm16k, GeminiLiveError } from "../../open-sse/executors/geminiLiveTranscribe.ts";
import {
  convertCodexTranscriptionWav,
  CodexTranscriptionError,
} from "../../open-sse/executors/codex/transcriptionWav.ts";

vi.mock(import("../../open-sse/executors/geminiLiveTranscribe.ts"), async (original) => ({
  ...(await original()),
  convertToPcm16k: vi.fn(),
}));

it.each([
  [new GeminiLiveError("duration", 413), 413],
  [new GeminiLiveError("timeout", 504), 504],
  [{ status: 413 }, 400],
  [null, 400],
] as const)("maps decoder rejection %j to status %i", async (reason, status) => {
  vi.mocked(convertToPcm16k).mockRejectedValueOnce(reason);
  const result = convertCodexTranscriptionWav(
    new File(["audio"], "sample.wav"),
    new AbortController().signal
  );
  await expect(result).rejects.toBeInstanceOf(CodexTranscriptionError);
  await expect(result).rejects.toMatchObject({ status });
});
