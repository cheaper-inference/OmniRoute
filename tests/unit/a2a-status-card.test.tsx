// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";
import { GET } from "@/app/api/a2a/status/route";

const { settings, card } = vi.hoisted(() => ({ settings: vi.fn(), card: vi.fn() }));
vi.mock("@/lib/db/settings", () => ({ getCachedSettings: settings }));
vi.mock("@/lib/a2a/taskManager", () => ({
  getTaskManager: () => ({ getStats: () => ({ running: 2 }) }),
}));
vi.mock("@/app/.well-known/agent.json/route", () => ({ GET: card }));

beforeEach(() => {
  card.mockReset();
  settings.mockResolvedValue({ a2aEnabled: true });
});

it("separates agent identity from capabilities and skills", async () => {
  const agent = {
    name: "Example",
    description: "Sample",
    version: "1",
    url: "https://example.test/a2a",
  };
  const capabilities = { streaming: true, pushNotifications: false };
  const skills = [{ id: "sample", name: "Sample" }];
  card.mockResolvedValue(Response.json({ ...agent, capabilities, skills, extra: "omit" }));
  expect(await (await GET()).json()).toEqual({
    status: "ok",
    enabled: true,
    online: true,
    tasks: { running: 2 },
    agent,
    capabilities,
    skills,
  });
});

it("skips discovery when disabled", async () => {
  settings.mockResolvedValue({ a2aEnabled: false });
  expect(await (await GET()).json()).toEqual({
    status: "disabled",
    enabled: false,
    online: false,
    tasks: { running: 2 },
    agent: null,
    capabilities: null,
    skills: [],
  });
  expect(card).not.toHaveBeenCalled();
});

it("keeps task statistics available when card loading fails", async () => {
  card.mockRejectedValue(new Error("offline"));
  expect(await (await GET()).json()).toEqual({
    status: "ok",
    enabled: true,
    online: true,
    tasks: { running: 2 },
    agent: null,
    capabilities: null,
    skills: [],
  });
});
