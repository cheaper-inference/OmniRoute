// @vitest-environment node
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { POST } from "@/app/api/cloud/model/resolve/route";
import { getModelAliases, validateApiKey } from "@/models";

vi.mock("@/models", () => ({ getModelAliases: vi.fn(), validateApiKey: vi.fn() }));

function resolveAlias(body: string) {
  return POST(
    new Request("http://localhost/api/cloud/model/resolve", {
      method: "POST",
      headers: { Authorization: "Bearer fixture" },
      body,
    })
  );
}

beforeEach(() => {
  vi.resetAllMocks();
  vi.mocked(validateApiKey).mockResolvedValue(true);
});

afterEach(() => {
  vi.restoreAllMocks();
});

it.each(["{", "null", '{"alias":42}', '{"alias":"  "}'])(
  "rejects invalid input %s before reading aliases",
  async (body) => {
    const response = await resolveAlias(body);
    expect(response.status).toBe(400);
    expect(getModelAliases).not.toHaveBeenCalled();
  }
);

it("trims the alias and keeps slashes inside the model name", async () => {
  vi.mocked(getModelAliases).mockResolvedValue({ demo: "provider/group/model" });
  const response = await resolveAlias('{"alias":" demo "}');
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({
    alias: "demo",
    provider: "provider",
    model: "group/model",
  });
});

it("keeps a failed lookup private even when the rejection is a plain object", async () => {
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.mocked(getModelAliases).mockRejectedValue({ message: "private detail" });
  const response = await resolveAlias('{"alias":"demo"}');
  expect(response.status).toBe(500);
  expect(await response.json()).toEqual({ error: "Internal error" });
});
