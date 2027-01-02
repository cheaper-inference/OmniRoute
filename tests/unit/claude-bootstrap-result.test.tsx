// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";
import {
  parseAllClaudeResetCredits,
  resolveClaudeOrganizationUuid,
} from "../../open-sse/services/claudeLimitReset.ts";

const bootstrap = vi.hoisted(() => vi.fn());
vi.mock("../../open-sse/executors/claudeIdentity.ts", () => ({ fetchClaudeBootstrap: bootstrap }));
vi.mock("../../open-sse/services/usage/claude.ts", () => ({ expireClaudeUsageCache: vi.fn() }));

beforeEach(() => {
  bootstrap.mockReset();
});

it("prefers persisted organization identifiers without a lookup", async () => {
  const data = { organizationUUID: "primary", organization_uuid: "alternate" };
  expect(await resolveClaudeOrganizationUuid(data, "fixture")).toBe("primary");
  expect(await resolveClaudeOrganizationUuid({ ...data, organizationUUID: " " }, "fixture")).toBe(
    "alternate"
  );
  expect(bootstrap).not.toHaveBeenCalled();
});

it("ignores array properties and uses the bootstrap organization", async () => {
  const data = Object.assign([], { organizationUUID: "ignored" });
  bootstrap.mockResolvedValueOnce({ organization_uuid: "fallback" });
  expect(await resolveClaudeOrganizationUuid(data, "fixture")).toBe("fallback");
});

it("returns null for missing or rejected bootstrap results", async () => {
  bootstrap.mockResolvedValueOnce(null).mockRejectedValueOnce(new Error("offline"));
  expect(await resolveClaudeOrganizationUuid(null, "fixture")).toBeNull();
  expect(await resolveClaudeOrganizationUuid({ organizationUUID: 42 }, "fixture")).toBeNull();
  expect(bootstrap).toHaveBeenCalledTimes(2);
});

it("ignores malformed grants and non-string descriptions", () => {
  const { credits, availableCount } = parseAllClaudeResetCredits({
    cedar_ember: {
      grants: [
        null,
        42,
        { id: 5, usable_now: true },
        { id: "first", resets_left: 2, usable_now: true, clears: ["daily", 1, null, "weekly"] },
        { id: "second", resets_left: 1, clears: "ignored" },
      ],
    },
  });
  expect(availableCount).toBe(2);
  expect(credits.map(({ id, description }) => ({ id, description }))).toEqual([
    { id: "first", description: "Clears: daily, weekly (2 resets left)" },
    { id: "second", description: "1 reset available" },
  ]);
});
