// @vitest-environment node
import { NextRequest } from "next/server";
import { expect, it, vi } from "vitest";
import { GET } from "@/app/api/plugins/route";
import { listPlugins, type PluginRow } from "@/lib/db/plugins";

vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: async () => null }));
vi.mock("@/lib/db/plugins", () => ({ listPlugins: vi.fn() }));
vi.mock("@/lib/plugins/manager", () => ({ pluginManager: {} }));

const fields = {
  id: "p",
  name: "Example",
  version: "1.2.3",
  description: null,
  author: "Sample",
  installedAt: "2026-01-01",
  updatedAt: "2026-01-02",
  activatedAt: null,
};
const row: PluginRow = {
  ...fields,
  license: "MIT",
  main: "index.js",
  source: "local",
  tags: "[]",
  status: "installed",
  enabled: 0,
  manifest: "{}",
  config: "{}",
  configSchema: "{}",
  hooks: "",
  permissions: "",
  pluginDir: "example",
  errorMessage: null,
};

it("returns public plugin fields and decodes hooks and permissions", async () => {
  vi.mocked(listPlugins).mockReturnValue([
    { ...row, status: "active", enabled: 1, hooks: '["onRequest"]', permissions: '["read"]' },
  ]);
  const response = await GET(new NextRequest("http://localhost/api/plugins?status=active"));
  expect(listPlugins).toHaveBeenCalledWith("active");
  expect(await response.json()).toEqual({
    plugins: [
      { ...fields, status: "active", enabled: true, hooks: ["onRequest"], permissions: ["read"] },
    ],
  });
});
it("renders disabled plugins with empty lists when serialized fields are blank", async () => {
  vi.mocked(listPlugins).mockReturnValue([row]);
  const response = await GET(new NextRequest("http://localhost/api/plugins"));
  expect(await response.json()).toEqual({
    plugins: [{ ...fields, status: "installed", enabled: false, hooks: [], permissions: [] }],
  });
});
