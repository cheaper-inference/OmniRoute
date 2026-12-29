import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import EditConnectionModal, {
  type EditConnectionModalProps,
} from "@/app/(dashboard)/dashboard/providers/[id]/components/modals/EditConnectionModal";

const apiKey = { provider: "nvidia", authType: "apikey", priority: 5 };

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

async function saveRename(connection: typeof apiKey, newPriority?: string) {
  vi.stubGlobal("fetch", async () => Response.json({}));
  const onSave = vi.fn<EditConnectionModalProps["onSave"]>(async () => undefined);
  render(
    <EditConnectionModal
      isOpen
      providerId={connection.provider}
      connection={{ id: "conn-1", name: "Original", ...connection }}
      onSave={onSave}
      onClose={vi.fn()}
    />
  );

  fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Renamed" } });
  const priority = screen.getByLabelText<HTMLInputElement>("Priority");
  expect(priority.value).toBe(String(connection.priority));
  if (newPriority !== undefined) fireEvent.change(priority, { target: { value: newPriority } });
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
  });

  expect(onSave).toHaveBeenCalledOnce();
  const [updates] = onSave.mock.calls[0];
  expect(updates).toMatchObject({ name: "Renamed" });
  return updates;
}

it("omits the stale insertion priority when renaming a newly saved API key", async () => {
  expect(await saveRename(apiKey)).not.toHaveProperty("priority");
});

it("sends a deliberately changed API-key priority", async () => {
  expect(await saveRename(apiKey, "2")).toHaveProperty("priority", 2);
});

it("keeps the existing Codex OAuth priority on rename (#6562)", async () => {
  const codex = { provider: "codex", authType: "oauth", priority: 142 };
  expect(await saveRename(codex)).toHaveProperty("priority", 142);
});
