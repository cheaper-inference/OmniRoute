// @vitest-environment node
import { expect, it, vi } from "vitest";

import { getMcpRadarCatalog } from "../../open-sse/mcp-server/radarCatalog.ts";

vi.mock("../../open-sse/mcp-server/audit.ts", () => ({ logToolCall: vi.fn() }));
vi.mock("../../open-sse/mcp-server/internalFetch.ts", () => ({ omniRouteFetch: vi.fn() }));

it.each([null, {}, { entries: "unexpected" }])(
  "returns an empty catalog for %j",
  async (payload) => {
    await expect(getMcpRadarCatalog({}, { fetchJson: async () => payload })).resolves.toEqual({
      meta: null,
      models: [],
    });
  }
);

it("projects valid models in order and omits malformed and disabled rows", async () => {
  const entries = [
    null,
    [],
    { provider: "a", modelId: 42 },
    { provider: "b", modelId: "second" },
    { provider: "a", modelId: "disabled", enabled: false },
    {
      provider: " a ",
      modelId: " first ",
      capabilities: { vision: true, tools: "false" },
      limits: { rpm: 5, tpm: -1 },
    },
  ];
  const { models } = await getMcpRadarCatalog({}, { fetchJson: async () => ({ entries }) });
  expect(models.map((model) => model.modelId)).toEqual(["first", "second"]);
  expect(models[0]).toMatchObject({
    provider: "a",
    capabilities: { vision: true, tools: false },
    quota: { limits: { rpm: 5, tpm: null } },
  });
});

it("includes disabled models on request and applies provider and family filters together", async () => {
  const entries = [
    { provider: "A", modelId: "one", familyId: "X", enabled: false },
    { provider: "B", modelId: "two", familyId: "X" },
    { provider: "A", modelId: "three", familyId: "Y" },
  ];
  const { models } = await getMcpRadarCatalog(
    { enabledOnly: false, provider: " a ", familyId: "x" },
    { fetchJson: async () => ({ entries }) }
  );
  expect(models.map((model) => model.modelId)).toEqual(["one"]);
});
