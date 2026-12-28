// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import { createLogStream } from "@/lib/cli-helper/log-streamer";

afterEach(() => {
  vi.unstubAllGlobals();
});

it("preserves the original fetch error for the stream reader", async () => {
  const failure = new TypeError("offline");
  vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockRejectedValueOnce(failure));
  const reader = createLogStream().stream.getReader();
  try {
    await expect(reader.read()).rejects.toBe(failure);
  } finally {
    reader.releaseLock();
  }
});

it("wraps a non-Error failure after delivering the first log chunk", async () => {
  const chunk = new TextEncoder().encode("first line\n");
  let sent = false;
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (sent) {
        controller.error("stream interrupted");
        return;
      }
      sent = true;
      controller.enqueue(chunk);
    },
  });
  vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockResolvedValueOnce(new Response(body)));
  const reader = createLogStream({ follow: true }).stream.getReader();
  try {
    expect(await reader.read()).toEqual({ done: false, value: chunk });
    await expect(reader.read()).rejects.toEqual(new Error("stream interrupted"));
  } finally {
    reader.releaseLock();
  }
});
