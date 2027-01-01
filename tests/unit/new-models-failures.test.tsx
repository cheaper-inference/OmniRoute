// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import { GET } from "@/app/api/models/new/route";
import { POST } from "@/app/api/models/new/acknowledge/route";

const { read, acknowledge } = vi.hoisted(() => ({ read: vi.fn(), acknowledge: vi.fn() }));
vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: async () => null }));
vi.mock("@/lib/newModelsInbox", () => ({ getNewModelsInbox: read }));
vi.mock("@/lib/db/seenModels", () => ({ acknowledgeSeenModels: acknowledge }));

afterEach(() => {
  vi.restoreAllMocks();
});

it.each([new TypeError("internal detail"), "internal detail"])(
  "keeps inbox failures private for %s",
  async (reason) => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    read.mockRejectedValueOnce(reason);
    const response = await GET(new Request("http://localhost/api/models/new"));
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({
      error: { message: "Failed to load new models", type: "server_error" },
      requestId: expect.any(String),
    });
    expect(log).toHaveBeenCalledWith(
      "[API] GET /api/models/new failed:",
      reason instanceof Error ? "TypeError" : "unknown error"
    );
  }
);

it.each([new TypeError("internal detail"), "internal detail"])(
  "keeps acknowledgement failures private for %s",
  async (reason) => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    acknowledge.mockImplementationOnce(() => {
      throw reason;
    });
    const response = await POST(
      new Request("http://localhost/api/models/new/acknowledge", {
        method: "POST",
        body: JSON.stringify({ all: true }),
      })
    );
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({
      error: { message: "Failed to acknowledge models", type: "server_error" },
      requestId: expect.any(String),
    });
    expect(log).toHaveBeenCalledWith(
      "[API] POST /api/models/new/acknowledge failed:",
      reason instanceof Error ? "TypeError" : "unknown error"
    );
  }
);
