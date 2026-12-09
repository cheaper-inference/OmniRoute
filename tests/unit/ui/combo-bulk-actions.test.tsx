import "@testing-library/jest-dom/vitest";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import type { PropsWithChildren } from "react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import CombosPage from "@/app/(dashboard)/dashboard/combos/page";
import { useNotificationStore } from "@/store/notificationStore";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn(), prefetch: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/dashboard/combos",
}));

vi.mock("@/app/(dashboard)/dashboard/combos/AutoComboCatalog", () => ({
  default: () => null,
}));

vi.mock("@/shared/components/Tooltip", () => ({
  default: ({ children }: PropsWithChildren) => children,
}));

type TestCombo = { id: string; name: string; strategy: string; isHidden?: boolean };

function mockInventory(initial: TestCombo[]) {
  let combos = initial;
  const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
    if (url === "/api/combos") return Response.json({ combos });
    if (url === "/api/combos/presets") {
      combos = [...combos, { id: "new", name: "composer-2.5", strategy: "priority" }];
      return Response.json({ created: ["composer-2.5"], skipped: ["occupied"], failed: [] });
    }
    if (url === "/api/combos/parent?preserveReferences=true" && init?.method === "DELETE") {
      combos = combos.filter(({ id }) => id !== "parent");
      return Response.json({ success: true });
    }
    if (url === "/api/combos/child?preserveReferences=true" && init?.method === "DELETE") {
      if (combos.find(({ id }) => id === "parent")) {
        return Response.json(
          { error: { code: "COMBO_009", message: "Used by another combo" } },
          { status: 409 }
        );
      }
      combos = combos.filter(({ id }) => id !== "child");
      return Response.json({ success: true });
    }
    if (url === "/api/combos/blocked?preserveReferences=true" && init?.method === "DELETE") {
      return Response.json(
        { error: { code: "COMBO_009", message: "Used by a hidden combo" } },
        { status: 409 }
      );
    }
    if (url === "/api/combos/child" && init?.method === "PATCH") {
      combos = combos.map((combo) =>
        combo.id === "child"
          ? { ...combo, strategy: JSON.parse(String(init.body)).strategy }
          : combo
      );
      return Response.json(combos.find(({ id }) => id === "child"));
    }
    if (url === "/api/combos/blocked" && init?.method === "PATCH") {
      return Response.json({ error: { message: "Strategy rejected" } }, { status: 400 });
    }
    return Response.json({});
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

beforeEach(() => {
  localStorage.setItem("omniroute:combos:hide-usage-guide", "1");
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.unstubAllGlobals();
  useNotificationStore.getState().clearAll();
});

const inventory = [
  { id: "child", name: "child", strategy: "priority" },
  { id: "parent", name: "parent", strategy: "priority" },
  { id: "blocked", name: "blocked", strategy: "priority" },
  { id: "untouched", name: "untouched", strategy: "priority" },
];

async function pickCombo(name: string) {
  const card = await screen.findByTestId(`combo-card-${name}`);
  fireEvent.click(within(card).getByRole("checkbox", { name: `Select ${name}` }));
}

async function clickAsync(button: HTMLElement) {
  await act(async () => {
    fireEvent.click(button);
  });
}

it("creates a Cursor preset, refreshes the combo list and reports skipped names", async () => {
  const fetchMock = mockInventory(inventory);
  render(<CombosPage />);
  await clickAsync(await screen.findByRole("button", { name: "Cursor Default" }));

  expect(fetchMock).toHaveBeenCalledWith(
    "/api/combos/presets",
    expect.objectContaining({ method: "POST", body: JSON.stringify({ preset: "cursor" }) })
  );
  expect(await screen.findByTestId("combo-card-new")).toBeInTheDocument();
  expect(useNotificationStore.getState().notifications.at(-1)?.message).toMatch(
    /1 created.*1 skipped/i
  );
}, 90_000);

it("changes only selected strategies and keeps unsuccessful selections", async () => {
  const fetchMock = mockInventory(inventory);
  render(<CombosPage />);
  await pickCombo("child");
  await pickCombo("blocked");
  fireEvent.change(screen.getByRole("combobox", { name: "Bulk routing strategy" }), {
    target: { value: "round-robin" },
  });
  await clickAsync(screen.getByRole("button", { name: "Set strategy" }));

  expect(useNotificationStore.getState().notifications.at(-1)?.message).toMatch(
    /1 updated.*1 failed.*blocked.*Strategy rejected/s
  );
  expect(
    fetchMock.mock.calls.filter(([, init]) => init?.method === "PATCH").map(([url]) => url)
  ).toEqual(["/api/combos/child", "/api/combos/blocked"]);
  expect(screen.getByRole("checkbox", { name: "Select child" })).not.toBeChecked();
  expect(screen.getByRole("checkbox", { name: "Select blocked" })).toBeChecked();
  expect(
    within(screen.getByTestId("combo-card-child")).getByText("Round Robin")
  ).toBeInTheDocument();
  expect(
    within(screen.getByTestId("combo-card-untouched")).getByText("Priority")
  ).toBeInTheDocument();
}, 90_000);

it("confirms deletion, retries selected children after their parent, and preserves failed selections", async () => {
  const fetchMock = mockInventory(inventory);
  render(<CombosPage />);
  await pickCombo("child");
  await pickCombo("parent");
  await pickCombo("blocked");
  fireEvent.click(screen.getByRole("button", { name: "Delete selected" }));
  expect(fetchMock.mock.calls.filter(([, init]) => init?.method === "DELETE")).toHaveLength(0);
  await clickAsync(
    within(await screen.findByRole("alertdialog")).getByRole("button", { name: "Delete" })
  );

  expect(screen.queryByTestId("combo-card-child")).not.toBeInTheDocument();
  expect(screen.queryByTestId("combo-card-parent")).not.toBeInTheDocument();
  expect(screen.getByTestId("combo-card-untouched")).toBeInTheDocument();
  expect(screen.getByRole("checkbox", { name: "Select blocked" })).toBeChecked();
  expect(useNotificationStore.getState().notifications.at(-1)?.message).toMatch(
    /2 deleted.*1 failed.*blocked/s
  );
  expect(
    fetchMock.mock.calls.filter(([, init]) => init?.method === "DELETE").map(([url]) => url)
  ).not.toContain("/api/combos/untouched?preserveReferences=true");
}, 90_000);

it("selects all matching combos across pages and excludes hidden combos", async () => {
  const paged = Array.from({ length: 25 }, (_, index) => ({
    id: `id-${index}`,
    name: `combo-${index}`,
    strategy: "priority",
  }));
  mockInventory([...paged, { id: "hidden", name: "hidden", strategy: "priority", isHidden: true }]);
  render(<CombosPage />);
  const toolbar = await screen.findByTestId("combo-list-toolbar");
  const selectAll = within(toolbar).getByRole("checkbox", { name: "Select all matching combos" });
  fireEvent.click(selectAll);
  expect(screen.getByText("25 selected")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /next combo page/i }));
  const finalCard = within(await screen.findByTestId("combo-card-id-24"));
  expect(finalCard.getByRole("checkbox", { name: "Select combo-24" })).toBeChecked();
  fireEvent.click(selectAll);
  expect(finalCard.getByRole("checkbox", { name: "Select combo-24" })).not.toBeChecked();
}, 90_000);
