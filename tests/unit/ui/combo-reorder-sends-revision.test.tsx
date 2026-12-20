import "@testing-library/jest-dom/vitest";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import type { PropsWithChildren } from "react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import CombosPage from "@/app/(dashboard)/dashboard/combos/page";
import { useNotificationStore } from "@/store/notificationStore";
import messages from "@/i18n/messages/en.json";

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

const combos = [
  { id: "first", name: "first", strategy: "priority" },
  { id: "second", name: "second", strategy: "priority" },
  { id: "third", name: "third", strategy: "priority" },
];

function mockReorderApi(options: { postStatus?: number } = {}) {
  const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
    if (url === "/api/combos") return Response.json({ combos });
    if (url === "/api/combos/reorder" && (!init || !init.method || init.method === "GET")) {
      return Response.json({ revision: "rev-read" });
    }
    if (url === "/api/combos/reorder" && init?.method === "POST") {
      const status = options.postStatus ?? 200;
      if (status === 409) {
        return Response.json(
          { error: { message: "Combo order changed; reload and retry", type: "conflict" } },
          { status }
        );
      }
      const ids = JSON.parse(String(init.body)).comboIds as string[];
      return Response.json({
        combos: ids.map((id) => combos.find((combo) => combo.id === id)),
        revision: "rev-after",
      });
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

async function dragFirstOntoThird() {
  render(<CombosPage />);
  const toggle = await screen.findByTestId("combo-reorder-all-toggle");
  await act(async () => {
    fireEvent.click(toggle);
  });
  const first = await screen.findByTestId("combo-card-first");
  const third = await screen.findByTestId("combo-card-third");
  const draggable = first.querySelector('[draggable="true"]') as HTMLElement;
  expect(draggable).not.toBeNull();
  const dataTransfer = { setData: vi.fn(), effectAllowed: "", dropEffect: "" };
  await act(async () => {
    fireEvent.dragStart(draggable, { dataTransfer });
  });
  await act(async () => {
    fireEvent.dragOver(third, { dataTransfer });
  });
  await act(async () => {
    fireEvent.drop(third, { dataTransfer });
  });
}

it("sends the revision it last read with the new order", async () => {
  const fetchMock = mockReorderApi();
  await dragFirstOntoThird();

  const post = fetchMock.mock.calls.find(
    ([url, init]) => url === "/api/combos/reorder" && (init as RequestInit)?.method === "POST"
  );
  expect(post).toBeDefined();
  const body = JSON.parse(String((post![1] as RequestInit).body));
  expect(body.comboIds).toEqual(["second", "third", "first"]);
  expect(body.revision).toBe("rev-read");
});

it("keeps the old order and says so when the server answers 409", async () => {
  mockReorderApi({ postStatus: 409 });
  await dragFirstOntoThird();

  expect(useNotificationStore.getState().notifications.at(-1)?.type).toBe("error");
  const cards = (await screen.findAllByTestId(/^combo-card-/)).map((card) =>
    card.getAttribute("data-testid")
  );
  expect(cards).toEqual(["combo-card-first", "combo-card-second", "combo-card-third"]);
});

it("a drag right after deleting a combo is saved on the first try", async () => {
  // A server that derives the revision from the ids, as the route does, and refuses a stale one.
  let serverCombos = [...combos];
  const revisionOf = () => `rev-${serverCombos.map((combo) => combo.id).join(",")}`;
  const reorderPosts: Array<{ status: number }> = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init?: RequestInit) => {
      const method = init?.method ?? "GET";
      if (url === "/api/combos") return Response.json({ combos: serverCombos });
      if (url === "/api/combos/reorder" && method === "GET") {
        return Response.json({ revision: revisionOf() });
      }
      if (url.startsWith("/api/combos/") && method === "DELETE") {
        const id = url.slice("/api/combos/".length);
        serverCombos = serverCombos.filter((combo) => combo.id !== id);
        return Response.json({ success: true });
      }
      if (url === "/api/combos/reorder" && method === "POST") {
        const body = JSON.parse(String(init?.body));
        if (body.revision !== revisionOf()) {
          reorderPosts.push({ status: 409 });
          return Response.json(
            { error: { message: "Combo order changed; reload and retry", type: "conflict" } },
            { status: 409 }
          );
        }
        serverCombos = (body.comboIds as string[]).map((id) =>
          serverCombos.find((combo) => combo.id === id)!
        );
        reorderPosts.push({ status: 200 });
        return Response.json({ combos: serverCombos, revision: revisionOf() });
      }
      return Response.json({});
    })
  );

  render(<CombosPage />);
  const second = await screen.findByTestId("combo-card-second");
  await act(async () => {
    fireEvent.click(within(second).getByRole("button", { name: messages.common.delete }));
  });
  const dialog = await screen.findByRole("alertdialog", { name: messages.common.confirmTitle });
  await act(async () => {
    fireEvent.click(within(dialog).getByRole("button", { name: messages.common.confirmAction }));
  });
  await waitFor(() => expect(screen.queryByTestId("combo-card-second")).toBeNull());

  const toggle = await screen.findByTestId("combo-reorder-all-toggle");
  await act(async () => {
    fireEvent.click(toggle);
  });
  const first = await screen.findByTestId("combo-card-first");
  const third = await screen.findByTestId("combo-card-third");
  const draggable = first.querySelector('[draggable="true"]') as HTMLElement;
  const dataTransfer = { setData: vi.fn(), effectAllowed: "", dropEffect: "" };
  await act(async () => {
    fireEvent.dragStart(draggable, { dataTransfer });
  });
  await act(async () => {
    fireEvent.dragOver(third, { dataTransfer });
  });
  await act(async () => {
    fireEvent.drop(third, { dataTransfer });
  });

  await waitFor(() => expect(reorderPosts).toHaveLength(1));
  expect(reorderPosts).toEqual([{ status: 200 }]);
  expect(serverCombos.map((combo) => combo.id)).toEqual(["third", "first"]);
  expect(useNotificationStore.getState().notifications.some((n) => n.type === "error")).toBe(false);
});
