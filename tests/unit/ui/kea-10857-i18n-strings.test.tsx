// @vitest-environment jsdom
/**
 * KEA-10857: the Security tier descriptions, the Services "Auto-restart adopted process"
 * setting and the Services switches must come from the message catalog, so German and
 * French show them translated and no switch is announced as a bare "Toggle".
 */
import React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// Stable identity: AuthzSection memoizes on `t`, so a fresh closure per render would loop.
const translate = Object.assign((key: string) => `tr:${key}`, {
  has: () => true,
  rich: (key: string) => `tr:${key}`,
});
vi.mock("next-intl", () => ({
  useTranslations: () => translate,
  useLocale: () => "de",
}));
vi.mock("../../../src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus", () => ({
  useServiceStatus: () => ({
    data: { autoRestartAdopted: false, autoStart: false, providerExpose: false },
    mutate: vi.fn(),
  }),
}));

const AuthzSection = (
  await import("../../../src/app/(dashboard)/dashboard/settings/components/AuthzSection")
).default;
const services = "../../../src/app/(dashboard)/dashboard/providers/services/components/";
const { AutoRestartAdoptedToggle } = await import(`${services}AutoRestartAdoptedToggle`);
const { AutoStartToggle } = await import(`${services}AutoStartToggle`);

const cleanup: Array<() => void> = [];

async function render(element: React.ReactElement): Promise<HTMLElement> {
  const container = document.createElement("div");
  document.body.appendChild(container);
  cleanup.push(() => container.remove());
  await act(async () => {
    createRoot(container).render(element);
  });
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
  });
  return container;
}

describe("KEA-10857 translated strings", { timeout: 60000 }, () => {
  beforeEach(() => {
    (
      globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
  });

  afterEach(() => {
    while (cleanup.length > 0) cleanup.pop()?.();
    document.body.innerHTML = "";
    vi.clearAllMocks();
  });

  it("renders each tier description from the catalog, not the API's English text", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          tiers: [
            {
              name: "PUBLIC",
              prefixes: ["/api/health"],
              description:
                "Unauthenticated routes: health probes, public assets, onboarding bootstrap.",
              bypassable: false,
            },
          ],
          bypassEnabled: true,
          bypassPrefixes: [],
          spawnCapablePrefixes: [],
          cors: { allowAll: false, allowedOrigins: [] },
        }),
    } as unknown as Response);
    const container = await render(React.createElement(AuthzSection));
    expect(container.textContent).toContain("tr:authz.tierDescription.PUBLIC");
    expect(container.textContent).not.toContain("Unauthenticated routes");
  });

  it("translates the auto-restart setting and names its switch", async () => {
    const container = await render(
      React.createElement(AutoRestartAdoptedToggle, { name: "cliproxy" })
    );
    expect(container.textContent).toContain("tr:autoRestartAdopted");
    expect(container.textContent).toContain("tr:autoRestartAdoptedDescription");
    expect(container.textContent).not.toContain("Auto-restart adopted process");
    const sw = container.querySelector('[role="switch"]');
    expect(sw?.getAttribute("aria-label")).toBe("tr:autoRestartAdopted");
  });

  it("names the auto-start switch after its visible label", async () => {
    const container = await render(React.createElement(AutoStartToggle, { name: "cliproxy" }));
    const sw = container.querySelector('[role="switch"]');
    expect(sw?.getAttribute("aria-label")).toBe("tr:autoStart");
  });
});
