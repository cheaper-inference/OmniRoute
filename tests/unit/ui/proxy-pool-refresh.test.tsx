// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import ProxyPoolTab from "@/app/(dashboard)/dashboard/settings/components/proxy/ProxyPoolTab";

const translate = (key: string) => key;
vi.mock("next-intl", () => ({ useTranslations: () => translate, useLocale: () => "en" }));
vi.mock("@/app/(dashboard)/dashboard/settings/components/proxy/ProxyTrafficPanel", () => ({
  default: () => null,
}));

beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
      unobserve() {}
    }
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const saved = {
  id: "proxy-1",
  name: "Current entry",
  host: "saved.example",
  type: "http",
  port: 8080,
  status: "active",
};

function registry(options: { initial?: Promise<Response>; fail?: boolean } = {}) {
  const reads: RequestInit[] = [];
  let row: typeof saved | undefined;
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL, init: RequestInit = {}) => {
      const url = String(input);
      if (url === "/api/settings/proxies" && (!init.method || init.method === "GET")) {
        reads.push(init);
        if (reads.length === 1 && options.initial) return options.initial;
        return Response.json({ items: row && init.cache === "no-store" ? [row] : [] });
      }
      if (url === "/api/settings/proxies" || url.endsWith("-deploy")) {
        if (options.fail)
          return Response.json({ error: { message: "Deployment failed" } }, { status: 502 });
        row = url.endsWith("-deploy")
          ? saved
          : { ...saved, ...JSON.parse(String(init.body)), id: saved.id };
        return Response.json({
          success: true,
          poolProxyId: saved.id,
          relayUrl: "https://saved.example",
          proxy: row,
        });
      }
      return Response.json({ items: [] });
    })
  );
  return reads;
}

async function deploy(provider: string) {
  fireEvent.keyDown(screen.getByTestId("proxy-registry-deploy-relay"), { key: "Enter" });
  fireEvent.click(await screen.findByText(provider + "RelayButton"));
  const ids =
    provider === "deno"
      ? ["deno-token", "deno-org-domain"]
      : provider === "cloudflare"
        ? ["cloudflare-account-id", "cloudflare-api-token"]
        : ["vercel-token"];
  for (const id of ids) {
    fireEvent.change(document.getElementById(id)!, {
      target: { value: id.endsWith("account-id") ? "a".repeat(32) : "fixture" },
    });
  }
  fireEvent.click(screen.getByText(provider + "RelayDeploy"));
}

it.each(["vercel", "deno", "cloudflare"])(
  "shows a new %s relay without a tab switch",
  async (provider) => {
    const reads = registry();
    render(<ProxyPoolTab />);
    await deploy(provider);
    expect(await screen.findByText(saved.name)).toBeTruthy();
    expect(reads).toHaveLength(2);
  }
);

it("keeps an earlier response from replacing a completed deployment", async () => {
  let finish!: (value: Response) => void;
  const initial = new Promise<Response>((resolve) => {
    finish = resolve;
  });
  const reads = registry({ initial });
  render(<ProxyPoolTab />);
  await deploy("vercel");
  await screen.findByText(saved.name);
  await act(async () => {
    finish(Response.json({ items: [] }));
  });
  expect(screen.getByText(saved.name)).toBeTruthy();
  expect(reads[0].signal?.aborted).toBe(true);
});

it("does not refresh on deployment failure", async () => {
  const reads = registry({ fail: true });
  render(<ProxyPoolTab />);
  await deploy("vercel");
  expect(await screen.findByText("Deployment failed")).toBeTruthy();
  expect(reads).toHaveLength(1);
  expect(screen.queryByText(saved.name)).toBeNull();
});

it("shows both manual creation and rename in the same mounted registry", async () => {
  const reads = registry();
  render(<ProxyPoolTab />);
  fireEvent.click(screen.getByTestId("proxy-registry-open-create"));
  const name = await screen.findByTestId("proxy-registry-name-input");
  fireEvent.change(name, { target: { value: "First proxy" } });
  fireEvent.change(screen.getByTestId("proxy-registry-host-input"), {
    target: { value: saved.host },
  });
  fireEvent.submit(name.closest("form")!);
  await screen.findByText("First proxy");
  const row = screen.getByText("First proxy").closest("tr")!;
  const edit = Array.from(row.querySelectorAll("button")).find((b) =>
    b.textContent?.includes("edit")
  )!;
  fireEvent.click(edit);
  const renamed = await screen.findByTestId("proxy-registry-name-input");
  fireEvent.change(renamed, { target: { value: "Renamed proxy" } });
  fireEvent.submit(renamed.closest("form")!);
  await waitFor(() => expect(screen.getByText("Renamed proxy")).toBeTruthy());
  expect(screen.queryByText("First proxy")).toBeNull();
  expect(reads).toHaveLength(3);
});
