// @vitest-environment node
import { expect, it, vi } from "vitest";
import { container } from "@/lib/container";

vi.mock("@/lib/db/core", () => ({}));
vi.mock("@/lib/db/encryption", () => ({}));
vi.mock("@/lib/db/settings", () => ({}));
vi.mock("@/domain/policyEngine", () => ({}));
vi.mock("@/shared/utils/circuitBreaker", () => ({}));
vi.mock("@/shared/utils/requestTelemetry", () => ({}));

it("caches even undefined instances and invalidates them on replacement", () => {
  const initial = vi.fn(() => undefined);
  container.register("example", initial);
  expect(initial).not.toHaveBeenCalled();
  expect(container.resolve<undefined>("example")).toBeUndefined();
  expect(container.resolve<undefined>("example")).toBeUndefined();
  expect(initial).toHaveBeenCalledTimes(1);
  const replacement = vi.fn(() => ({ value: 42 }));
  container.register("example", replacement);
  const instance = container.resolve<{ value: number }>("example");
  expect(instance.value).toBe(42);
  expect(container.resolve<typeof instance>("example")).toBe(instance);
  expect(replacement).toHaveBeenCalledTimes(1);
});
