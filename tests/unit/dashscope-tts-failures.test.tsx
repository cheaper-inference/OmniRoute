// @vitest-environment node
import { afterEach, expect, test, vi } from "vitest";
import { handleDashscopeTtsSpeech } from "../../open-sse/executors/dashscopeTts.ts";
import { fetchRemoteMedia } from "../../open-sse/utils/chatgptWebAttachments.ts";

vi.mock("../../open-sse/utils/chatgptWebAttachments.ts", () => ({ fetchRemoteMedia: vi.fn() }));
vi.mock("../../open-sse/handlers/videoGeneration/dashscopeHandler.ts", () => ({
  resolveAlibabaProviderMediaBaseUrl: () => "https://speech.example.com",
}));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});

function speech(payload: unknown) {
  vi.stubGlobal("fetch", async () => Response.json(payload));
  return handleDashscopeTtsSpeech(
    { id: "dashscope", baseUrl: "https://speech.example.com" },
    { input: "Hello" },
    "qwen-audio-3.0-tts-plus",
    "fixture"
  );
}

test.each([null, { output: "invalid" }, { output: { audio: [] } }])(
  "malformed speech payload %j does not start a download",
  async (payload) => {
    const response = await speech(payload);
    expect(response.status).toBe(502);
    expect(await response.text()).toContain("DashScope TTS returned no audio");
    expect(fetchRemoteMedia).not.toHaveBeenCalled();
  }
);

test.each([new Error("download interrupted"), "download interrupted"])(
  "download failure %j produces a gateway error",
  async (reason) => {
    vi.mocked(fetchRemoteMedia).mockRejectedValueOnce(reason);
    const url = "https://audio.example.com/clip.mp3";
    const response = await speech({ output: { audio: { url } } });
    expect(fetchRemoteMedia).toHaveBeenCalledWith(url, {
      guard: "public-only",
      pinDns: true,
      maxBytes: 50 * 1024 * 1024,
    });
    expect(response.status).toBe(502);
    expect(await response.text()).toContain(
      "DashScope TTS audio download failed: download interrupted"
    );
  }
);
