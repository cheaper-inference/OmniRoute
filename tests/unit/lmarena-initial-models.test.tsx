// @vitest-environment node
import { expect, it, vi } from "vitest";
import {
  parseLMArenaInitialModels,
  resolveLMArenaModelId,
} from "../../open-sse/executors/lmarena/models.ts";

vi.mock("../../open-sse/config/providers/registry/lmarena/directModels.ts", () => ({
  resolveLmarenaArenaId: vi.fn().mockImplementation(() => {
    throw null;
  }),
}));

it("parses plain and escaped initial model arrays without losing metadata", () => {
  const models = [
    { id: "first", rank: 2 },
    { id: "second", userSelectable: false },
  ];
  const payload = JSON.stringify({ initialModels: models, initialModelAId: "first" });
  expect(parseLMArenaInitialModels(payload)).toEqual(models);
  expect(parseLMArenaInitialModels(JSON.stringify(payload))).toEqual(models);
});

it("returns an empty list for a malformed array between valid markers", () => {
  expect(
    parseLMArenaInitialModels('{"initialModels":[invalid],"initialModelAId":"first"}')
  ).toEqual([]);
});

it("keeps the unprefixed id and warns when catalog lookup throws null", async () => {
  const warn = vi.fn();
  await expect(resolveLMArenaModelId("arena/fixture", { warn })).resolves.toBe("fixture");
  expect(warn).toHaveBeenCalledWith(
    "LMArenaExecutor",
    expect.stringContaining("Using raw model id")
  );
});
