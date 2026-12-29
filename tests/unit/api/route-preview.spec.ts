import { expect, it, vi } from "vitest";
import { POST } from "../../../src/app/api/omniroute/route/preview/route";

vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: async () => null }));

const candidate = {
  providerId: "available",
  modelId: "model",
  capabilityScore: 1,
  allocation: "allow",
  healthScore: 1,
  circuit: "closed",
  quota: "healthy",
};

function preview(candidates: unknown[]) {
  return POST(
    new Request("http://localhost/api/omniroute/route/preview", {
      method: "POST",
      body: JSON.stringify({ candidates }),
    })
  );
}

it("ranks the validated candidates and returns the selected provider without a live call", async () => {
  const response = await preview([
    { ...candidate, providerId: "blocked", circuit: "open" },
    candidate,
  ]);
  expect(response.status).toBe(200);
  expect(await response.json()).toMatchObject({
    request: { candidateCount: 2 },
    selected: "available",
    candidates: [
      { providerId: "available", eligible: true },
      { providerId: "blocked", eligible: false },
    ],
    liveRequestExecuted: false,
  });
});

it("returns a null selection when no candidate is eligible", async () => {
  const response = await preview([{ ...candidate, quota: "exhausted" }]);
  expect(await response.json()).toMatchObject({ selected: null, liveRequestExecuted: false });
});

it("rejects an empty candidate list before ranking", async () => {
  expect((await preview([])).status).toBe(400);
});
