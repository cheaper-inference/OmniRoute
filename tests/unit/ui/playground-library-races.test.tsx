// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { waitFor } from "@testing-library/react";
import { DEFAULT_PARAMS } from "@/app/(dashboard)/dashboard/playground/components/ParamSliders";
import { createThreadLibrary } from "@/lib/playground/threadLibrary";
import { createLibrary, serializeLibrary } from "@/lib/playground/threadArchive";

const vault = vi.hoisted(() => ({
  key: "saved",
  write: vi.fn(),
  read: vi.fn(),
  remove: vi.fn(),
  unlock: vi.fn(),
}));
vi.mock("@/lib/playground/threadStorage", () => ({
  openVault: async () => vault,
  archiveLog: vi.fn(),
  acquireLease: async () => vault.unlock,
  savedProviders: () => [],
}));
const config = {
  endpoint: "chat.completions" as const,
  model: "cx/example",
  params: DEFAULT_PARAMS,
  systemPrompt: "",
  baseUrl: "http://localhost",
};
const scope = {
  ownerId: "owner",
  accountId: "A",
  connectionId: "one",
  profileId: "playground",
  provider: "codex",
  context: "ctx",
  projectId: "project",
};
function response(available = true, ownerId = "owner") {
  return Response.json({
    ownerId,
    provider: "codex",
    accounts: [{ accountId: "A", connectionId: "one", available, name: "A" }],
  });
}
const request = vi.fn();
let host: ReturnType<typeof createThreadLibrary>;
let release: () => void;
const thread = () => host.getSnapshot().active.thread;
const saved = () => serializeLibrary(createLibrary(config, "Existing", scope));
beforeEach(async () => {
  vi.resetAllMocks();
  request.mockImplementation(async () => response());
  vi.stubGlobal("fetch", request);
  vi.stubGlobal("navigator", { locks: {} });
  vault.read.mockResolvedValue(null);
  vault.write.mockResolvedValue(undefined);
  vault.remove.mockResolvedValue(undefined);
  host = createThreadLibrary(config, "First", "Project");
  release = host.attach();
  await Promise.resolve();
  thread().update({ selection: scope, selectedName: "A" });
});
afterEach(() => {
  release();
  vi.unstubAllGlobals();
  localStorage.clear();
});
it("preserves an inactive completed chat instead of replacing it with a saved library", async () => {
  thread().update({ messages: [{ id: "complete", role: "assistant", content: "Completed" }] });
  host.addChat("New chat", host.getSnapshot().active.projectId);
  vault.read.mockResolvedValue(saved());
  await host.open();
  expect(host.getSnapshot().issue).toBe("review");
  expect(host.getSnapshot().library.entries[0].thread.getSnapshot().messages[0].content).toBe(
    "Completed"
  );
  expect(vault.unlock).toHaveBeenCalledOnce();
});
it("opens an existing library on a genuinely empty account", async () => {
  vault.read.mockResolvedValue(saved());
  await host.open();
  expect(host.getSnapshot().active.title).toBe("Existing");
  expect(host.getSnapshot().enabled).toBe(true);
});
it("does not install an old account after a change during preflight", async () => {
  const gate = Promise.withResolvers<Response>();
  request.mockReturnValueOnce(gate.promise);
  vault.read.mockResolvedValue(saved());
  const opening = host.open();
  thread().update({ selection: { ...scope, accountId: "B" } });
  gate.resolve(response());
  await opening;
  expect(host.getSnapshot().enabled).toBe(false);
  expect(thread().getSnapshot().selection?.accountId).toBe("B");
});
it("releases the lease if selection changes during an archive read", async () => {
  const gate = Promise.withResolvers<ReturnType<typeof saved>>();
  vault.read.mockReturnValue(gate.promise);
  const opening = host.open();
  await waitFor(() => expect(vault.read).toHaveBeenCalled());
  thread().update({ selection: { ...scope, accountId: "B" } });
  gate.resolve(saved());
  await opening;
  expect(host.getSnapshot().enabled).toBe(false);
  expect(thread().getSnapshot().selection?.accountId).toBe("B");
  expect(vault.unlock).toHaveBeenCalledOnce();
});
it("closes writes before deleting, even when a late streaming checkpoint arrives", async () => {
  const gate = Promise.withResolvers<void>();
  vault.write.mockReturnValueOnce(gate.promise);
  await host.open();
  await waitFor(() => expect(vault.write).toHaveBeenCalledOnce());
  const removing = host.forget();
  thread().update({ draft: "late text" });
  gate.resolve();
  await removing;
  await Promise.resolve();
  expect(vault.write).toHaveBeenCalledOnce();
  expect(vault.remove).toHaveBeenCalledOnce();
  expect(host.getSnapshot().enabled).toBe(false);
  expect(vault.unlock).toHaveBeenCalledOnce();
});
it("keeps the lease after a deletion failure and allows retry", async () => {
  await host.open();
  vault.remove.mockRejectedValueOnce(new Error("Busy"));
  await host.forget();
  expect(host.getSnapshot().enabled).toBe(true);
  expect(vault.unlock).not.toHaveBeenCalled();
  await host.forget();
  expect(vault.remove).toHaveBeenCalledTimes(2);
  expect(host.getSnapshot().enabled).toBe(false);
});
it.each(["cooldown", "timeout", "server"])(
  "keeps a private draft and suspends sends on temporary %s",
  async (problem) => {
    await host.open();
    thread().update({ draft: "Keep me" });
    if (problem === "timeout") request.mockRejectedValueOnce(new Error("Delayed"));
    else
      request.mockResolvedValueOnce(
        problem === "cooldown" ? response(false) : new Response(null, { status: 503 })
      );
    document.dispatchEvent(new Event("visibilitychange"));
    await waitFor(() => expect(host.getSnapshot().issue).toBeTruthy());
    expect(host.getSnapshot().enabled).toBe(true);
    expect(thread().getSnapshot()).toMatchObject({ draft: "Keep me", suspended: true });
  }
);
it.each(["replacement", "logout"])("clears in-memory data after confirmed %s", async (problem) => {
  await host.open();
  thread().update({ draft: "Private" });
  request.mockResolvedValueOnce(
    problem === "logout" ? new Response(null, { status: 401 }) : response(true, "other")
  );
  document.dispatchEvent(new Event("visibilitychange"));
  await waitFor(() => expect(host.getSnapshot().issue).toBe("signedOut"));
  expect(thread().getSnapshot().draft).toBe("");
  expect(host.getSnapshot().enabled).toBe(false);
});
