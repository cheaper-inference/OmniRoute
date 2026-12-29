// @vitest-environment node
import { expect, it, vi } from "vitest";
import { expandVscodeRawModels } from "@/app/api/v1/vscode/[token]/models/route";

vi.mock("@/app/api/v1/models/catalog", () => ({}));
vi.mock("@/lib/modelCapabilities", () => ({}));
vi.mock("@/lib/modelMetadataRegistry", () => ({}));
vi.mock("@/app/api/v1/vscode/[token]/modelPresentation", () => ({}));
vi.mock("@/app/api/v1/vscode/[token]/reasoningMetadata", () => ({
  getReasoningEffortValues: (model: { owned_by?: string }) =>
    model.owned_by === "demo" ? ["none", "low", "high"] : undefined,
  getReasoningVariantBaseModelId: (id: string) => id.replace(/-(low|high)$/, ""),
}));
vi.mock("@/app/api/v1/vscode/[token]/serviceTierVariants", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/app/api/v1/vscode/[token]/serviceTierVariants")>()),
  expandVscodeServiceTierModels: (models: unknown[]) => models,
}));

it("keeps the first duplicate and puts reasoning before the service tier suffix", () => {
  const first = {
    name: "model-high__tier_flex",
    root: "original",
    owned_by: "demo",
    context_length: 100,
  };
  const duplicate = { ...first, name: "model__tier_flex", context_length: 200 };
  const result = expandVscodeRawModels([first, duplicate]);
  expect(result).toEqual(
    ["model", "model-low", "model-high"].map((base) => ({
      ...first,
      name: base + "__tier_flex",
      root: base + "__tier_flex",
    }))
  );
  expect(first.root).toBe("original");
  expect(first.name).toBe("model-high__tier_flex");
});

it("drops blank identifiers and preserves row order and absent fields", () => {
  const plain = { id: "plain" };
  const root = { root: "demo/model", owned_by: "demo" };
  const result = expandVscodeRawModels([
    { id: "  ", owned_by: "demo" },
    plain,
    root,
    { id: " plain " },
  ]);
  expect(result).toEqual([
    plain,
    root,
    { ...root, root: "demo/model-low" },
    { ...root, root: "demo/model-high" },
  ]);
  expect(result[0]).toBe(plain);
  expect(result[1]).toBe(root);
});

it("updates every populated identifier while preserving metadata", () => {
  const model = { id: "m-low", name: "label", root: "base", owned_by: "demo", type: "chat" };
  expect(expandVscodeRawModels([model])).toEqual(
    ["m", "m-low", "m-high"].map((id) => ({ ...model, id, name: id, root: id }))
  );
});
