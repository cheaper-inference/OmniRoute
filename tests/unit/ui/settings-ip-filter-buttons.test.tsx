import React from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import IPFilterSection from "@/app/(dashboard)/dashboard/settings/components/IPFilterSection";
import en from "@/i18n/messages/en.json";

// #23783: the Block/Allow buttons used to read `listTarget` from the closure after
// calling setListTarget() in the same click, so every add landed in the list selected
// by the PREVIOUS click (first Allow -> blacklist). updateConfig()/loadConfig() also
// swallowed every failure, so an expired session looked like a successful add. These
// tests pin both behaviours: the request body must name the clicked list, and a failed
// load/save must render an error instead of silently leaving the UI unchanged.
vi.unmock("next-intl");

type IPFilterConfig = {
  enabled: boolean;
  mode: string;
  blacklist: string[];
  whitelist: string[];
  tempBans: unknown[];
};

const fetchMock = vi.fn<typeof fetch>();
let serverConfig: IPFilterConfig;

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status });
}

function applyUpdate(updates: Record<string, unknown>) {
  if (typeof updates.enabled === "boolean") serverConfig.enabled = updates.enabled;
  if (typeof updates.mode === "string") serverConfig.mode = updates.mode;
  if (typeof updates.addBlacklist === "string") {
    serverConfig.blacklist.push(updates.addBlacklist);
  }
  if (typeof updates.removeBlacklist === "string") {
    serverConfig.blacklist = serverConfig.blacklist.filter((ip) => ip !== updates.removeBlacklist);
  }
  if (typeof updates.addWhitelist === "string") {
    serverConfig.whitelist.push(updates.addWhitelist);
  }
  if (typeof updates.removeWhitelist === "string") {
    serverConfig.whitelist = serverConfig.whitelist.filter((ip) => ip !== updates.removeWhitelist);
  }
}

function putBodies(): Record<string, string>[] {
  return fetchMock.mock.calls
    .filter(([, init]) => init?.method === "PUT")
    .map(([, init]) => JSON.parse(String(init?.body)) as Record<string, string>);
}

beforeEach(() => {
  serverConfig = {
    enabled: true,
    mode: "blacklist",
    blacklist: [],
    whitelist: [],
    tempBans: [],
  };
  fetchMock.mockReset();
  fetchMock.mockImplementation(async (_input, init) => {
    if (init?.method === "PUT") {
      applyUpdate(JSON.parse(String(init.body)));
    }
    return jsonResponse(serverConfig);
  });
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function mount() {
  return render(
    <NextIntlClientProvider
      locale="en"
      timeZone="UTC"
      messages={{ settings: en.settings, common: en.common }}
      onError={(error) => {
        throw error;
      }}
    >
      <IPFilterSection />
    </NextIntlClientProvider>
  );
}

async function typeIP(ip: string) {
  const input = (await screen.findByLabelText(en.settings.addIpAddress)) as HTMLInputElement;
  await userEvent.clear(input);
  await userEvent.type(input, ip);
  return input;
}

describe("IP filter add buttons", () => {
  it("writes the first Allow click to the whitelist, not the blacklist", async () => {
    mount();
    await typeIP("10.0.0.0/24");

    await userEvent.click(screen.getByRole("button", { name: en.settings.allow }));

    await waitFor(() => expect(putBodies()).toEqual([{ addWhitelist: "10.0.0.0/24" }]));
    expect(await screen.findByText("Allowed (1)")).toBeTruthy();
    expect(screen.queryByText("Blocked (1)")).toBeNull();
    await waitFor(() =>
      expect((screen.getByLabelText(en.settings.addIpAddress) as HTMLInputElement).value).toBe("")
    );
  });

  it("writes the first Block click to the blacklist", async () => {
    mount();
    await typeIP("192.168.5.0/24");

    await userEvent.click(screen.getByRole("button", { name: en.settings.block }));

    await waitFor(() => expect(putBodies()).toEqual([{ addBlacklist: "192.168.5.0/24" }]));
    expect(await screen.findByText("Blocked (1)")).toBeTruthy();
    expect(screen.queryByText("Allowed (1)")).toBeNull();
  });

  it("keeps each list on its own side when Allow and Block alternate", async () => {
    mount();
    await typeIP("10.0.0.0/24");
    await userEvent.click(screen.getByRole("button", { name: en.settings.allow }));
    await waitFor(() => expect(putBodies()).toHaveLength(1));

    await typeIP("192.168.5.0/24");
    await userEvent.click(screen.getByRole("button", { name: en.settings.block }));

    await waitFor(() =>
      expect(putBodies()).toEqual([
        { addWhitelist: "10.0.0.0/24" },
        { addBlacklist: "192.168.5.0/24" },
      ])
    );
  });

  it("keeps a newer draft typed while the save is in flight", async () => {
    let resolvePut: (response: Response) => void = () => {};
    const pendingPut = new Promise<Response>((resolve) => {
      resolvePut = resolve;
    });
    fetchMock.mockImplementation(async (_input, init) => {
      if (init?.method === "PUT") return pendingPut;
      return jsonResponse(serverConfig);
    });
    mount();
    const input = await typeIP("10.0.0.0/24");

    await userEvent.click(screen.getByRole("button", { name: en.settings.allow }));
    await waitFor(() => expect(putBodies()).toHaveLength(1));

    // The field stays editable, so a newer draft must not be wiped by the pending save.
    await userEvent.clear(input);
    await userEvent.type(input, "172.16.0.1");
    serverConfig.whitelist.push("10.0.0.0/24");
    resolvePut(jsonResponse(serverConfig));

    await waitFor(() => expect(screen.getByText("Allowed (1)")).toBeTruthy());
    expect(input.value).toBe("172.16.0.1");
  });
});

describe("IP filter save failures", () => {
  it("shows a visible error and keeps the typed IP when the save fails", async () => {
    fetchMock.mockImplementation(async (_input, init) => {
      if (init?.method === "PUT") return jsonResponse({ error: "Unauthorized" }, 401);
      return jsonResponse(serverConfig);
    });
    mount();
    const input = await typeIP("10.0.0.0/24");

    await userEvent.click(screen.getByRole("button", { name: en.settings.allow }));

    await waitFor(() => expect(putBodies()).toHaveLength(1));
    await waitFor(() => expect(screen.getByRole("alert")).toBeTruthy());
    expect(screen.getByRole("alert").textContent).toContain(en.settings.settingSaveFailed);
    // The field must keep the entry so the admin can retry after re-authenticating.
    expect(input.value).toBe("10.0.0.0/24");

    // A successful retry clears the error and the field.
    fetchMock.mockImplementation(async (_input, init) => {
      if (init?.method === "PUT") applyUpdate(JSON.parse(String(init.body)));
      return jsonResponse(serverConfig);
    });
    await userEvent.click(screen.getByRole("button", { name: en.settings.allow }));
    await waitFor(() => expect(putBodies()).toHaveLength(2));
    await waitFor(() => expect(screen.queryByRole("alert")).toBeNull());
    await waitFor(() => expect(input.value).toBe(""));
  });

  it("surfaces a failed config load instead of rendering defaults as loaded", async () => {
    fetchMock.mockImplementation(async () => jsonResponse({ error: "Unauthorized" }, 401));
    mount();

    await waitFor(() => expect(screen.getByRole("alert")).toBeTruthy());
    expect(screen.getByRole("alert").textContent).toContain(en.common.failedToLoad);
  });

  it("keeps the load retry available when a mode save also fails", async () => {
    fetchMock.mockImplementation(async (_input, init) => {
      if (init?.method === "PUT") return jsonResponse({ error: "Unauthorized" }, 401);
      return jsonResponse({ error: "Unauthorized" }, 401);
    });
    mount();
    await waitFor(() =>
      expect(screen.getByRole("alert").textContent).toContain(en.common.failedToLoad)
    );

    // A mode change now fails too; the load error and its Retry must survive it.
    await userEvent.click(screen.getByRole("radio", { name: en.settings.ipModeBlacklist }));
    await waitFor(() => expect(putBodies()).toHaveLength(1));
    const alerts = screen.getAllByRole("alert").map((alert) => alert.textContent ?? "");
    expect(alerts.some((text) => text.includes(en.common.failedToLoad))).toBe(true);
    expect(alerts.some((text) => text.includes(en.settings.settingSaveFailed))).toBe(true);

    // Retrying the load recovers the config from the server; the earlier save failure stays
    // visible until a save succeeds.
    fetchMock.mockImplementation(async () => jsonResponse(serverConfig));
    await userEvent.click(screen.getByRole("button", { name: en.common.retry }));
    await waitFor(() =>
      expect(
        screen
          .queryAllByRole("alert")
          .some((alert) => (alert.textContent ?? "").includes(en.common.failedToLoad))
      ).toBe(false)
    );
    expect(await screen.findByLabelText(en.settings.addIpAddress)).toBeTruthy();
    const remaining = screen.getAllByRole("alert").map((alert) => alert.textContent ?? "");
    expect(remaining.some((text) => text.includes(en.settings.settingSaveFailed))).toBe(true);
  });

  it("does not let Retry start a load while a mode save is in flight", async () => {
    let resolvePut: (response: Response) => void = () => {};
    const pendingPut = new Promise<Response>((resolve) => {
      resolvePut = resolve;
    });
    let firstGet = true;
    fetchMock.mockImplementation(async (_input, init) => {
      if (init?.method === "PUT") return pendingPut;
      if (firstGet) {
        firstGet = false;
        return jsonResponse({ error: "Unauthorized" }, 401);
      }
      return jsonResponse(serverConfig);
    });
    mount();
    await waitFor(() =>
      expect(screen.getByRole("alert").textContent).toContain(en.common.failedToLoad)
    );

    await userEvent.click(screen.getByRole("radio", { name: en.settings.ipModeBlacklist }));
    await waitFor(() => expect(putBodies()).toHaveLength(1));

    const retry = screen.getByRole("button", { name: en.common.retry }) as HTMLButtonElement;
    expect(retry.disabled).toBe(true);
    fireEvent.click(retry);
    // No GET was started while the PUT is pending, so no stale load can overwrite the save.
    expect(fetchMock.mock.calls.filter(([, init]) => !init?.method)).toHaveLength(1);

    serverConfig.enabled = true;
    serverConfig.mode = "blacklist";
    resolvePut(jsonResponse(serverConfig));
    await waitFor(() => expect(screen.queryByRole("alert")).toBeNull());
    expect(await screen.findByLabelText(en.settings.addIpAddress)).toBeTruthy();
  });

  it("ignores a list removal while an add is in flight", async () => {
    serverConfig.blacklist = ["1.1.1.1"];
    let resolvePut: (response: Response) => void = () => {};
    const pendingPut = new Promise<Response>((resolve) => {
      resolvePut = resolve;
    });
    fetchMock.mockImplementation(async (_input, init) => {
      if (init?.method === "PUT") return pendingPut;
      return jsonResponse(serverConfig);
    });
    mount();
    await typeIP("10.0.0.0/24");
    await userEvent.click(screen.getByRole("button", { name: en.settings.block }));
    await waitFor(() => expect(putBodies()).toHaveLength(1));

    fireEvent.click(screen.getByRole("button", { name: `${en.settings.remove} 1.1.1.1` }));
    // Still one PUT: the removal was ignored while the add was pending.
    expect(putBodies()).toHaveLength(1);

    serverConfig.blacklist.push("10.0.0.0/24");
    resolvePut(jsonResponse(serverConfig));
    await waitFor(() => expect(screen.getByText("10.0.0.0/24")).toBeTruthy());
  });
});
