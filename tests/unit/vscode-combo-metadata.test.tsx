// @vitest-environment node
import { expect, it, vi } from "vitest";
import { GET as grouped } from "@/app/api/v1/vscode/[token]/combos/route";
import { GET as raw } from "@/app/api/v1/vscode/raw/[token]/combos/route";

const { load, project } = vi.hoisted(() => ({
  load: vi.fn(),
  project: vi.fn((rows: unknown[]) => rows),
}));
vi.mock("@/lib/db/combos", () => ({ getCombos: load }));
vi.mock("@/app/api/v1/combos/projectCombo", () => ({
  projectComboCollectionWithCapabilities: project,
}));
vi.mock("@/app/api/v1/vscode/[token]/route", () => ({
  OPTIONS: vi.fn(),
  GET: () => new Response("grouped"),
}));
vi.mock("@/app/api/v1/vscode/raw/[token]/route", () => ({
  OPTIONS: vi.fn(),
  GET: () => new Response("raw"),
}));

const request = (path = "") => new Request("http://localhost/combos" + path);

for (const [mode, get] of [
  ["grouped", grouped],
  ["raw", raw],
] as const) {
  it(mode + " returns projected combos in both list fields", async () => {
    load.mockResolvedValueOnce([{ id: "a" }]);
    const data = [{ id: "a", vision: true }];
    project.mockReturnValueOnce(data);
    const response = await get(request());
    expect(project).toHaveBeenLastCalledWith([{ id: "a" }]);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(await response.json()).toEqual({ object: "list", data, combos: data });
  });
  it(mode + " normalizes missing lists and hides storage errors", async () => {
    load.mockResolvedValueOnce(null).mockRejectedValueOnce(new Error("internal"));
    expect(await (await get(request())).json()).toEqual({ object: "list", data: [], combos: [] });
    const failure = await get(request());
    expect(failure.status).toBe(500);
    expect(await failure.json()).toEqual({ error: "Failed to fetch combos" });
  });
  it(mode + " delegates compatibility requests to its own parent", async () => {
    for (const path of ["/api/version", "/api/tags"]) {
      expect(await (await get(request(path))).text()).toBe(mode);
    }
  });
}
