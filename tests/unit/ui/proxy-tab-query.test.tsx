// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";

import ProxyTab from "@/app/(dashboard)/dashboard/settings/components/ProxyTab";

const navigation = vi.hoisted(() => ({ replace: vi.fn(), search: "" }));
vi.mock("next/navigation", () => ({
  useRouter: () => navigation,
  usePathname: () => "/dashboard/settings/proxy",
  useSearchParams: () => new URLSearchParams(navigation.search),
}));
vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/app/(dashboard)/dashboard/settings/components/proxy/GlobalConfigTab", () => ({
  default: () => null,
}));
vi.mock("@/app/(dashboard)/dashboard/settings/components/proxy/ProxyPoolTab", () => ({
  default: () => null,
}));
vi.mock("@/app/(dashboard)/dashboard/settings/components/proxy/FreePoolTab", () => ({
  default: () => null,
}));
vi.mock("@/app/(dashboard)/dashboard/settings/components/proxy/DocumentationTab", () => ({
  default: () => null,
}));
vi.mock("@/app/(dashboard)/dashboard/settings/components/proxy/SubscriptionTab", () => ({
  default: () => null,
}));

it("uses the proxy default for unknown tabs and keeps other query parameters when switching", () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const el = document.createElement("div");
  const root = createRoot(el);
  try {
    navigation.search = "source=menu&tab=vision";
    act(() => root.render(<ProxyTab />));
    const selected = () => el.querySelector('[role="tab"][aria-selected="true"]')?.textContent;
    expect(selected()).toBe("proxyGlobalConfigTab");
    navigation.search = "source=menu&tab=proxy-pool";
    act(() => root.render(<ProxyTab />));
    expect(selected()).toBe("proxyPoolTab");
    const first = el.querySelector<HTMLButtonElement>('[role="tab"]');
    act(() => first?.click());
    expect(navigation.replace).toHaveBeenCalledWith(
      "/dashboard/settings/proxy?source=menu&tab=global-config",
      { scroll: false }
    );
  } finally {
    act(() => root.unmount());
    vi.unstubAllGlobals();
  }
});
