import { afterEach, expect, it, vi } from "vitest";

const tool = {
  displayName: "Example",
  aliases: ["ex"],
  binaries: ["example"],
  surfaces: {
    catalog: true,
    detect: true,
    run: false,
    configure: false,
    generate: false,
    launch: false,
  },
};
const runtime = { platforms: ["linux"], primaryConfigPaths: { example: [".example/config"] } };

function loadManifest(tools: Record<string, unknown>, settings: unknown = runtime) {
  vi.doMock("../../../config/cli-tools-manifest.json", () => ({
    default: { tools, runtime: settings },
  }));
  return import("../../../src/shared/constants/cliIntegrationManifest");
}

afterEach(() => {
  vi.doUnmock("../../../config/cli-tools-manifest.json");
  vi.resetModules();
});

it("rejects aliases colliding with canonical IDs after trimming and case folding", async () => {
  await expect(loadManifest({ example: { ...tool, aliases: [" EXAMPLE "] } })).rejects.toThrow(
    /conflicts with a canonical id/
  );
});

it("rejects equivalent aliases declared by different integrations", async () => {
  const other = { ...tool, aliases: [" Ex "], surfaces: { ...tool.surfaces, detect: false } };
  await expect(loadManifest({ example: tool, other })).rejects.toThrow(/Duplicate CLI alias/);
});

it.each([
  { id: "Example", entry: tool, error: /Invalid CLI manifest id/ },
  { id: "example", entry: { ...tool, binaries: null }, error: /Invalid CLI manifest entry/ },
  {
    id: "example",
    entry: { ...tool, surfaces: { ...tool.surfaces, configure: true } },
    error: /configure capability and recipe disagree/,
  },
  { id: "other", entry: tool, error: /no primary config-path contract/ },
])("rejects inconsistent CLI metadata matching $error", async ({ id, entry, error }) => {
  await expect(loadManifest({ [id]: entry })).rejects.toThrow(error);
});

it("rejects whitespace-only config paths among valid candidates", async () => {
  await expect(
    loadManifest({ example: tool }, { ...runtime, primaryConfigPaths: { example: ["valid", " "] } })
  ).rejects.toThrow(/Invalid primary config paths/);
});

it.each([{ platforms: [] }, { platforms: ["linux", "other"] }])(
  "rejects invalid runtime platforms $platforms",
  async ({ platforms }) => {
    await expect(loadManifest({ example: tool }, { ...runtime, platforms })).rejects.toThrow(
      /Invalid CLI manifest runtime platforms/
    );
  }
);

it("exposes immutable aliases and paths without inventing unknown integrations", async () => {
  const manifest = await loadManifest({ example: tool });
  const aliases = manifest.buildCliAliasMap();
  expect(aliases).toEqual({ ex: "example" });
  expect(Object.isFrozen(aliases)).toBe(true);
  expect(manifest.listCliIntegrationIds()).toEqual(["example"]);
  expect(manifest.listCliIntegrationIds("detect")).toEqual(["example"]);
  expect(manifest.listCliIntegrationIds("agentBackend")).toEqual([]);
  expect(manifest.getCliProviderAlias("example")).toBe("example");
  expect(manifest.getCliProviderAlias("missing")).toBeUndefined();
  const paths = manifest.getCliDeclaredPrimaryConfigPaths("example");
  expect(paths).toEqual([".example/config"]);
  expect(Object.isFrozen(paths)).toBe(true);
  expect(manifest.getCliDeclaredPrimaryConfigPaths("missing")).toEqual([]);
});
