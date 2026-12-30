// @vitest-environment node
import { expect, it, vi } from "vitest";

import { GET } from "@/app/api/headroom/status/route";
import { POST } from "@/app/api/headroom/stop/route";
import { getHeadroomStatus } from "@/lib/headroom/detect";
import { stopHeadroomProxy } from "@/lib/headroom/process";

vi.mock("@/lib/db/settings", () => ({
  getCachedSettings: async () => ({ headroomUrl: "http://127.0.0.1:8123" }),
}));
vi.mock("@/shared/utils/apiAuth", () => ({ getRequestPeerLocality: () => "remote" }));
vi.mock(import("@/lib/headroom/detect"), async (original) => ({
  ...(await original()),
  getHeadroomStatus: vi.fn(),
}));
vi.mock("@/lib/headroom/process", () => ({ stopHeadroomProxy: vi.fn(), getManagedPid: vi.fn() }));

const requestId: unknown = expect.any(String);
const statusMessage: unknown = expect.stringContaining("Status failed");

it("removes local paths from Headroom status errors", async () => {
  vi.mocked(getHeadroomStatus).mockRejectedValueOnce(
    new Error("Status failed at /home/example/private/status.ts:10:2")
  );
  const response = await GET(new Request("http://localhost/api/headroom/status"));
  expect(response.status).toBe(500);
  const body: unknown = await response.json();
  expect(body).toMatchObject({
    error: { type: "server_error", message: statusMessage },
    requestId,
  });
  expect(JSON.stringify(body)).not.toContain("/home/example");
});

it("keeps the server error format when stopping Headroom rejects with a string", async () => {
  vi.mocked(stopHeadroomProxy).mockRejectedValueOnce("Stop failed");
  const response = await POST();
  expect(stopHeadroomProxy).toHaveBeenCalledWith({ port: 8123 });
  expect(response.status).toBe(500);
  expect(await response.json()).toEqual({
    error: { type: "server_error", message: "Stop failed" },
    requestId,
  });
});
