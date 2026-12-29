// @vitest-environment node
import { NextRequest } from "next/server";
import { afterEach, expect, it, vi } from "vitest";
import { POST } from "@/app/api/openapi/try/route";

vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: () => null }));
vi.mock(
  "@omniroute/open-sse/utils/error",
  () => import("@omniroute/open-sse/utils/errorSanitization")
);

afterEach(() => {
  vi.unstubAllGlobals();
});

function preview() {
  return POST(
    new NextRequest("https://example.org/api/openapi/try", {
      method: "POST",
      body: JSON.stringify({ method: "GET", path: "/api/example" }),
    })
  );
}

it("preserves a falsy JSON body and the upstream status", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json(false, { status: 422 })));
  expect(await (await preview()).json()).toMatchObject({ status: 422, body: false });
});

it("marks truncated text at the preview limit", async () => {
  const visible = "a".repeat(10000);
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(visible + "extra")));
  expect((await (await preview()).json()).body).toBe(visible + "\n... (truncated)");
});

it("returns a displayable network failure when fetch rejects without a reason", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(undefined));
  const response = await preview();
  expect(response.status).toBe(200);
  expect(await response.json()).toMatchObject({
    status: 0,
    statusText: "Network Error",
    body: { error: "Request failed" },
    latencyMs: 0,
  });
});
