// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";

import { clearDispatcherCache } from "@omniroute/open-sse/utils/proxyDispatcher";
import * as settings from "@/app/api/settings/proxies/assignments/route";
import * as management from "@/app/api/v1/management/proxies/assignments/route";
import { assignProxyToScope, getProxyAssignments } from "@/lib/db/proxies";

vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: async () => null }));
vi.mock("@/lib/db/proxies", () => ({ assignProxyToScope: vi.fn(), getProxyAssignments: vi.fn() }));
vi.mock("@/lib/db/settings", () => ({ resolveProxyForConnection: vi.fn() }));
vi.mock("@omniroute/open-sse/utils/proxyDispatcher", () => ({ clearDispatcherCache: vi.fn() }));

beforeEach(() => {
  vi.resetAllMocks();
});

describe.each([
  { api: settings, path: "settings", writeError: "Failed to update assignment" },
  { api: management, path: "v1/management", writeError: "Failed to update proxy assignment" },
])("$path proxy assignments", ({ api, path, writeError }) => {
  const url = `http://localhost/api/${path}/proxies/assignments`;

  it("uses the list fallback for a rejection without a message", async () => {
    vi.mocked(getProxyAssignments).mockRejectedValueOnce(null);
    const response = await api.GET(new Request(url));
    expect(response.status).toBe(500);
    expect(await response.json()).toMatchObject({
      error: { type: "server_error", message: "Failed to load proxy assignments" },
    });
  });

  it("preserves the route-specific write fallback and leaves the dispatcher cache intact", async () => {
    vi.mocked(assignProxyToScope).mockRejectedValueOnce({});
    const response = await api.PUT(
      new Request(url, {
        method: "PUT",
        body: JSON.stringify({ scope: "global", proxyId: "example" }),
      })
    );
    expect(assignProxyToScope).toHaveBeenCalledWith("global", null, "example");
    expect(response.status).toBe(500);
    expect(await response.json()).toMatchObject({
      error: { type: "server_error", message: writeError },
    });
    expect(clearDispatcherCache).not.toHaveBeenCalled();
  });
});
