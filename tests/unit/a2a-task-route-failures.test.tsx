// @vitest-environment node
import { expect, it, vi } from "vitest";

import { POST as cancel } from "@/app/api/a2a/tasks/[id]/cancel/route";
import { GET as lookup } from "@/app/api/a2a/tasks/[id]/route";
import { GET as history } from "@/app/api/a2a/tasks/history/route";

const events: { event_type: string; data_json: string }[] = [];
const fail = vi.hoisted(() => vi.fn());
vi.mock("@/app/api/a2a/_auth", () => ({
  authorizeA2ATaskRoute: async () => ({ owner: "fixture" }),
}));
vi.mock("@/lib/a2a/taskManager", () => ({
  getTaskManager: () => ({ getTask: fail, cancelTask: fail }),
}));
vi.mock("@/lib/db/a2aTasks", () => ({
  listA2ATaskHistory: fail,
  getA2ATaskHistoryById: () => ({ id: "example" }),
  listA2ATaskEvents: () => events,
}));

const params = Promise.resolve({ id: "example" });
const base = "http://localhost/api/a2a/tasks";
const cases = [
  {
    name: "lookup",
    run: () => lookup(new Request(base + "/example"), { params }),
    fallback: "Failed to load A2A task",
    status: 500,
  },
  {
    name: "cancel",
    run: () => cancel(new Request(base + "/example/cancel", { method: "POST" }), { params }),
    fallback: "Failed to cancel A2A task",
    status: 400,
  },
  {
    name: "history",
    run: () => history(new Request(base + "/history")),
    fallback: "Failed to list A2A task history",
    status: 500,
  },
];
for (const { name, run, fallback, status } of cases) {
  it.each([
    [new Error("unavailable"), "unavailable"],
    ["unexpected", fallback],
  ] as const)(`${name} handles %s`, async (failure, message) => {
    fail.mockImplementationOnce(() => {
      throw failure;
    });
    const response = await run();
    expect(response.status).toBe(status);
    expect(await response.json()).toMatchObject({
      error: name === "history" ? { message } : message,
    });
  });
}

it("retains only complete text hits in historical task metadata", async () => {
  const hit = { id: "one", key: "test", type: "note", snippet: "sample" };
  events.push({
    event_type: "memory_hits",
    data_json: JSON.stringify([null, 42, {}, hit, { ...hit, snippet: {} }, { ...hit, key: null }]),
  });
  const response = await lookup(new Request(base + "/example"), { params });
  expect(response.status).toBe(200);
  expect(await response.json()).toMatchObject({
    task: { metadata: { memoryHits: [hit] }, events: [] },
  });
});
