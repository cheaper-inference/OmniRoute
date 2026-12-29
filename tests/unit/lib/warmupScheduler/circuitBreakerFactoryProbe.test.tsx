// @vitest-environment node
import { expect, it, vi } from "vitest";
import {
  getCircuitBreakerStore,
  __resetCircuitBreakerFactory,
} from "@/lib/warmupScheduler/circuitBreakerFactory";
import { SqliteCircuitBreakerStore } from "@/lib/warmupScheduler/sqliteCircuitBreakerStore";

vi.mock("@/lib/warmupScheduler/sqliteCircuitBreakerStore", () => ({
  SqliteCircuitBreakerStore: class {},
}));
const events = vi.hoisted(() => [] as string[]);
vi.mock("ioredis", () => ({
  default: class {
    async connect() {
      events.push("connect");
      throw "offline";
    }
    async ping() {
      events.push("ping");
    }
    disconnect() {
      events.push("disconnect");
    }
  },
}));

it("releases a client that fails to connect and reuses the fallback without probing again", async () => {
  vi.stubEnv("REDIS_URL", "redis://localhost");
  try {
    const fallback = await getCircuitBreakerStore();
    expect(fallback).toBeInstanceOf(SqliteCircuitBreakerStore);
    expect(await getCircuitBreakerStore()).toBe(fallback);
    expect(events).toEqual(["connect", "disconnect"]);
  } finally {
    __resetCircuitBreakerFactory();
    vi.unstubAllEnvs();
  }
});
