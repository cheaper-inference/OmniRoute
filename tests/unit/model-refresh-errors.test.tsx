// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";
import { GET } from "@/app/api/services/9router/models/route";

const deps = vi.hoisted(() => ({ read: vi.fn(), sync: vi.fn(), resolve: vi.fn() }));
vi.mock("@/lib/db/serviceModels", () => ({ getServiceModels: deps.read }));
vi.mock("@/lib/services/modelSync", () => ({ syncServiceModels: deps.sync }));
vi.mock("@/lib/services/registry", () => ({ getSupervisor: () => undefined }));
vi.mock("@/lib/services/apiKey", () => ({ getOrCreateApiKey: deps.resolve }));

beforeEach(() => {
  vi.resetAllMocks();
});

it.each([new Error("unavailable"), "unavailable"])(
  "stops refresh on resolution failure %s",
  async (failure) => {
    deps.resolve.mockRejectedValueOnce(failure);
    const response = await GET(
      new Request("http://localhost/api/services/9router/models?refresh=true")
    );
    expect(response.status).toBe(500);
    expect(await response.json()).toMatchObject({
      error: { message: "Failed to resolve API key: [REDACTED]" },
    });
    expect(deps.sync).not.toHaveBeenCalled();
    expect(deps.read).not.toHaveBeenCalled();
  }
);

it.each([new Error("storage offline"), "storage offline"])(
  "reports a model lookup failure %s",
  async (failure) => {
    deps.read.mockImplementationOnce(() => {
      throw failure;
    });
    const response = await GET(new Request("http://localhost/api/services/9router/models"));
    expect(response.status).toBe(500);
    expect(await response.json()).toMatchObject({ error: { message: "storage offline" } });
    expect(deps.resolve).not.toHaveBeenCalled();
  }
);
