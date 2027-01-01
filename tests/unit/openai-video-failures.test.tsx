// @vitest-environment node
import { expect, test, vi } from "vitest";
import { fetchWithTimeout, FetchTimeoutError } from "@/shared/utils/fetchTimeout";
import { handleOpenAIVideoGeneration } from "../../open-sse/handlers/videoGeneration/openai.ts";

vi.mock(import("@/shared/utils/fetchTimeout"), async (importOriginal) => ({
  ...(await importOriginal()),
  fetchWithTimeout: vi.fn(),
}));
vi.mock("@/lib/usageDb", () => ({
  saveCallLog: vi.fn(),
  saveRequestUsage: vi.fn(),
}));

const baseUrl = "https://video.example.com/videos/generations";

test.each([
  {
    reason: new Proxy(
      {},
      {
        get(_target, key) {
          if (key === "name") return "AbortError";
          if (key === "message") return "interrupted";
          return undefined;
        },
      }
    ),
    status: 504,
    message: "interrupted",
  },
  {
    reason: new FetchTimeoutError("deadline reached", 100, baseUrl),
    status: 504,
    message: "deadline reached",
  },
  { reason: { name: "AbortError", message: "cancelled" }, status: 504, message: "cancelled" },
  { reason: new Error("offline"), status: 502, message: "offline" },
  { reason: "connection lost", status: 502, message: "connection lost" },
])("video request failure returns $status for $message", async ({ reason, status, message }) => {
  vi.mocked(fetchWithTimeout).mockRejectedValueOnce(reason);
  const result = await handleOpenAIVideoGeneration({
    model: "test-video",
    provider: "fixture",
    providerConfig: { baseUrl, authHeader: "bearer" },
    body: { model: "test-video", prompt: "waves" },
    credentials: {},
  });
  expect(result).toEqual({ success: false, status, error: `Video provider error: ${message}` });
});
