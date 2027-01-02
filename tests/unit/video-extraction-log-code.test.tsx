// @vitest-environment node
import { expect, it, vi } from "vitest";
import { handleVideoExtractionBrokerRequest } from "@/app/api/modality-bridge/video/extract/route";
import {
  buildVideoBridgeBrokerHeaders,
  VIDEO_BRIDGE_BROKER_PATH,
} from "@/lib/guardrails/videoBridgeBrokerClient";
import { VideoExtractionQueueError } from "@/lib/guardrails/videoBridgeBrokerQueue";
import { AUTHZ_HEADER_PEER_LOCALITY } from "@/server/authz/headers";

const { warn } = vi.hoisted(() => ({ warn: vi.fn() }));
vi.mock("@/shared/utils/logger", () => ({ createLogger: () => ({ warn }) }));
vi.mock("@/shared/services/modelSyncScheduler", () => ({
  resolveModelSyncInternalBaseUrl: () => "http://localhost",
}));

for (const mode of ["audio", "frames"]) {
  it.each([
    ["CLIENT_ABORTED", true, true, true, false, 499],
    ["QUEUE_CAPACITY", false, true, true, false, 504],
    ["QUEUE_CAPACITY", false, false, true, false, 503],
    ["DEADLINE_EXCEEDED", false, true, false, true, 504],
    ["RUNTIME_UNAVAILABLE", false, false, false, true, 503],
    ["EXTRACTION_FAILED", false, false, false, false, 422],
  ] as const)(
    mode + " logs %s (cancelled=%s, expired=%s, full=%s, missing=%s) with HTTP %i",
    async (code, cancelled, expired, full, missing, status) => {
      warn.mockClear();
      const client = new AbortController();
      const deadline = new AbortController();
      const request = new Request(
        `http://localhost${VIDEO_BRIDGE_BROKER_PATH}?${mode === "audio" ? "mode=audio" : "mode=frames&frames=1"}`,
        {
          method: "POST",
          signal: client.signal,
          body: Buffer.from("video"),
          headers: {
            ...buildVideoBridgeBrokerHeaders(),
            [AUTHZ_HEADER_PEER_LOCALITY]: "loopback",
            "Content-Type": "application/octet-stream",
          },
        }
      );
      const response = await handleVideoExtractionBrokerRequest(request, {
        deadlineSignal: deadline.signal,
        queue: {
          run: async () => {
            if (cancelled) client.abort();
            if (expired) deadline.abort();
            if (full) throw new VideoExtractionQueueError("QUEUE_CAPACITY", "full");
            throw Object.assign(new Error("synthetic"), { code: missing ? "ENOENT" : "OTHER" });
          },
        },
      });
      expect(response.status).toBe(status);
      expect(warn).toHaveBeenCalledWith(
        { aborted: cancelled, code, inputBytes: 5, mode },
        "Video Bridge broker extraction failed"
      );
    }
  );
}
