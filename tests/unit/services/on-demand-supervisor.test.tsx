import { expect, it, vi } from "vitest";

import type { ServiceConfig } from "@/lib/services/types";
import { getOrInitSupervisor as bifrost } from "@/app/api/services/bifrost/_lib";
import { getOrInitSupervisor as llmlingua } from "@/app/api/services/llmlingua/_lib";
import { getOrInitSupervisor as singbox } from "@/app/api/services/singbox/_lib";

const configs = vi.hoisted(() => new Map<string, ServiceConfig>());
vi.mock("@/lib/services/ServiceSupervisor", () => ({
  ServiceSupervisor: class {
    constructor(private config: ServiceConfig) {
      configs.set(config.tool, config);
    }
    getStatus() {
      return { tool: this.config.tool };
    }
  },
}));

it.each([
  ["bifrost", bifrost, "/v1/models"],
  ["llmlingua", llmlingua, "/health"],
  ["singbox", singbox, "/"],
] as const)(
  "registers and reuses the %s supervisor without starting it",
  async (tool, create, path) => {
    const supervisor = await create();
    expect(await create()).toBe(supervisor);
    const config = configs.get(tool);
    expect(config).toMatchObject({
      tool,
      healthIntervalMs: 5000,
      stopTimeoutMs: 15000,
      logsBufferBytes: 5242880,
      probeBeforeSpawn: true,
    });
    expect(config?.healthUrl()).toBe(`http://127.0.0.1:${config?.port}${path}`);
  }
);
