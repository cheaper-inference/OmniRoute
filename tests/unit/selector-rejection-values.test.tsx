// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";

import { notifyProxyTransition } from "@omniroute/open-sse/utils/proxyTransitionListeners.ts";
import { maybeSwitchOnSetAside } from "@/lib/proxySubscription/selectorTrigger";
import {
  __resetSubscriberForTesting,
  registerSelectorTransitionSubscriber,
} from "@/lib/proxySubscription/proxyTransitionSubscriber";
import { noteProxyOutcome } from "@/sse/handlers/proxyOutcomeMemory";

vi.mock("@/lib/proxySubscription/selectorTrigger", () => ({ maybeSwitchOnSetAside: vi.fn() }));
vi.mock("@/shared/utils/featureFlags", () => ({ isProxySkipRecentlyFailedEnabled: () => true }));
vi.mock("@omniroute/open-sse/config/providerErrorRules.ts", () => ({
  isEgressBucketedLockScope: () => true,
  rotatesEgressOnQuotaRefusal: () => true,
}));
vi.mock("@omniroute/open-sse/utils/proxyRefusalMemory.ts", () => ({
  proxyEgressKey: () => "member",
  noteProxyRefusal: () => 1000,
}));

afterEach(() => {
  __resetSubscriberForTesting();
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

it("reports a rejected transition without blocking the subscriber", async () => {
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.mocked(maybeSwitchOnSetAside).mockRejectedValueOnce("unavailable");
  registerSelectorTransitionSubscriber();
  notifyProxyTransition({ key: "member", kind: "slow", periodMs: 1000, until: 1000 });
  expect(maybeSwitchOnSetAside).toHaveBeenCalledWith("member", { kind: "slow" });
  await Promise.resolve();
  expect(warn).toHaveBeenCalledWith("[SelectorControl] trigger failed: unavailable");
});

it("reports only the error message when the immediate selector call rejects", async () => {
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.mocked(maybeSwitchOnSetAside).mockRejectedValueOnce(new Error("offline"));
  noteProxyOutcome("demo", { upstreamStatus: 429 });
  expect(maybeSwitchOnSetAside).toHaveBeenCalledWith("member");
  await Promise.resolve();
  expect(warn).toHaveBeenCalledWith("[SelectorControl] trigger failed: offline");
});
