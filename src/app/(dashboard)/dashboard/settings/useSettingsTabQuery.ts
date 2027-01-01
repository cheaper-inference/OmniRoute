"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function useSettingsTabQuery<T extends string>(tabs: readonly { id: T }[], fallback: T) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const requested = searchParams.get("tab");
  const activeTab = tabs.find((tab) => tab.id === requested)?.id ?? fallback;

  function handleTabChange(tab: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", tab);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return { activeTab, handleTabChange };
}
