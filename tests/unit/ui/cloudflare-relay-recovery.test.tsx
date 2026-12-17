// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import ProxyPoolTab from "@/app/(dashboard)/dashboard/settings/components/proxy/ProxyPoolTab";

const translate = (key: string) => key;
vi.mock("next-intl", () => ({ useTranslations: () => translate, useLocale: () => "en" }));
vi.mock("@/app/(dashboard)/dashboard/settings/components/proxy/ProxyTrafficPanel", () => ({
  default: () => null,
}));
const id = "selected-entry";
let writes: Record<string, unknown>[];
let deployed: Record<string, unknown>[];
let host: string;
let oldDeploy: Promise<Response> | undefined;
let oldProbe: Promise<Response> | undefined;
let calls: string[];
let mode: "missing" | "rejected" | "unknown" | "pending";
beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  );
  oldDeploy = undefined;
  oldProbe = undefined;
  calls = [];
  writes = [];
  deployed = [];
  host = "custom.example";
  mode = "missing";
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL, init: RequestInit = {}) => {
      const url = String(input);
      calls.push(url);
      if (oldProbe && (url.endsWith("/test") || url.endsWith("/auto-test"))) return oldProbe;
      if (url === "/api/settings/proxies" && init.method === "PATCH") {
        const payload = JSON.parse(String(init.body));
        writes.push(payload);
        host = payload.host;
        return Response.json({ id });
      }
      if (url === "/api/settings/proxies") {
        const missing = mode === "missing" && deployed.length === 0;
        const relayInfo = {
          isRelay: true,
          authMissing: missing,
          repairMode: missing ? "redeploy" : "noop",
          userNotes: "Operator text",
          deployment: {
            projectName: "known-worker",
            pending: mode === "pending" && deployed.length === 0,
          },
        };
        return Response.json({
          items: [
            {
              id,
              name: "Selected relay",
              type: "cloudflare",
              host,
              port: 443,
              status: "active",
              notes: '{"relayAuth":"***","deployment":"private"}',
              relayInfo,
            },
          ],
        });
      }
      if (url === "/api/settings/proxy/test")
        return Response.json({ success: false, authStatus: mode, error: "Access failed" });
      if (url.endsWith("/repair-relay"))
        return Response.json({ error: { message: "Needs recovery" } }, { status: 409 });
      if (url.endsWith("/cloudflare-deploy")) {
        deployed.push(JSON.parse(String(init.body)));
        if (oldDeploy) return oldDeploy;
        return Response.json({
          success: true,
          verified: true,
          relayUrl: "https://" + host,
          poolProxyId: id,
        });
      }
      return Response.json({ items: [] });
    })
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function action(label: string) {
  const row = screen.getByText("Selected relay").closest("tr")!;
  return Array.from(row.querySelectorAll("button")).find((button) =>
    button.textContent?.trim().endsWith(label)
  );
}
it("edits the selected endpoint without submitting masked private notes", async () => {
  render(<ProxyPoolTab />);
  await screen.findByText("Selected relay");
  fireEvent.click(action("edit")!);
  const address = await screen.findByLabelText("labelHost");
  expect((screen.getByLabelText("labelNotes") as HTMLTextAreaElement).value).toBe("Operator text");
  fireEvent.change(address, { target: { value: "new.custom.example" } });
  fireEvent.submit(address.closest("form")!);
  await waitFor(() => expect(writes.length).toBe(1));
  expect(writes[0]).toMatchObject({ id, host: "new.custom.example", type: "cloudflare" });
  expect(writes[0]).not.toHaveProperty("notes");
  expect(JSON.stringify(writes)).not.toContain("***");
  await waitFor(() => expect(document.body.textContent).toContain("new.custom.example"));
});
it.each(["missing", "rejected", "pending"] as const)(
  "recovers the %s row by ID and refreshes after verification",
  async (state) => {
    mode = state;
    render(<ProxyPoolTab />);
    await screen.findByText("Selected relay");
    if (state === "rejected") fireEvent.click(action("test")!);
    await waitFor(() => expect(action("repair")).toBeTruthy());
    fireEvent.click(action("repair")!);
    await screen.findByText("cloudflareRelayDeploy");
    expect(
      (screen.getByLabelText("cloudflareRelayProjectNameLabel") as HTMLInputElement).value
    ).toBe("known-worker");
    fillDeployment();
    const replace = screen.queryByLabelText("cloudflareReplaceAuth");
    if (state !== "pending") {
      expect(replace).toBeTruthy();
      fireEvent.click(replace!);
    }
    fireEvent.click(screen.getByText("cloudflareRelayDeploy"));
    await waitFor(() =>
      expect(deployed[0]).toMatchObject({
        proxyId: id,
        projectName: "known-worker",
        replaceAuth: state !== "pending",
      })
    );
    await waitFor(() => expect(action("repair")).toBeFalsy());
  }
);
it("an unmarked rejection does not request a rotation", async () => {
  mode = "unknown";
  render(<ProxyPoolTab />);
  await screen.findByText("Selected relay");
  fireEvent.click(action("test")!);
  await screen.findByText(/Access failed/);
  expect(action("repair")).toBeFalsy();
  expect(deployed).toHaveLength(0);
});

function fillDeployment() {
  for (const label of ["cloudflareRelayAccountIdLabel", "cloudflareRelayApiTokenLabel"]) {
    fireEvent.change(screen.getByLabelText(label), { target: { value: "a".repeat(32) } });
  }
}

it("a dismissed deployment cannot close a newer recovery dialog", async () => {
  const pending = Promise.withResolvers<Response>();
  oldDeploy = pending.promise;
  render(<ProxyPoolTab />);
  await screen.findByText("Selected relay");
  fireEvent.click(action("repair")!);
  await screen.findByText("cloudflareRelayDeploy");
  fillDeployment();
  fireEvent.click(screen.getByLabelText("cloudflareReplaceAuth"));
  fireEvent.click(screen.getByText("cloudflareRelayDeploy"));
  await waitFor(() => expect(deployed.length).toBe(1));
  fireEvent.keyDown(document, { key: "Escape" });
  await waitFor(() => expect(screen.queryByText("cloudflareRelayDeploying")).toBeNull());
  fireEvent.click(action("repair")!);
  const active = await screen.findByLabelText("cloudflareRelayProjectNameLabel");
  await act(async () => {
    pending.resolve(
      Response.json({
        success: true,
        verified: true,
        poolProxyId: id,
        relayUrl: "https://custom.example",
      })
    );
    await pending.promise;
  });
  expect(screen.queryByLabelText("cloudflareRelayProjectNameLabel")).toBe(active);
});

it.each(["single", "all"])("ignores a stale %s test after successful recovery", async (kind) => {
  mode = "rejected";
  const pending = Promise.withResolvers<Response>();
  oldProbe = pending.promise;
  render(<ProxyPoolTab />);
  await screen.findByText("Selected relay");
  const single = kind === "single";
  fireEvent.click(single ? action("test")! : screen.getByText("testAll"));
  const path = single ? "/api/settings/proxy/test" : "/api/settings/proxies/auto-test";
  await waitFor(() => expect(calls).toContain(path));
  fireEvent.click(action("relayRedeploy")!);
  await screen.findByText("cloudflareRelayDeploy");
  fillDeployment();
  fireEvent.click(screen.getByLabelText("cloudflareReplaceAuth"));
  fireEvent.click(screen.getByText("cloudflareRelayDeploy"));
  await waitFor(() => expect(deployed.length).toBe(1));
  await waitFor(() => expect(screen.queryByText("cloudflareRelayDeploy")).toBeNull());
  oldProbe = undefined;
  await act(async () => {
    const result = { success: false, authStatus: "rejected", error: "Outdated probe response" };
    pending.resolve(
      Response.json(single ? result : { results: [{ ...result, proxyId: id, alive: false }] })
    );
    await pending.promise;
  });
  expect(document.body.textContent).not.toContain("Outdated probe response");
  expect(action("repair")).toBeFalsy();
  fireEvent.click(action("test")!);
  await screen.findByText(/Access failed/);
});
