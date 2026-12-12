import { useCallback, useState, useSyncExternalStore, useEffect } from "react";
import { useTranslations } from "next-intl";
import { createThreadLibrary } from "@/lib/playground/threadLibrary";
import type { ConfigState, ConfigStateSetter } from "../components/StudioConfigPane";

export function useChatLibrary(defaults: ConfigState) {
  const t = useTranslations("playground.threads");
  const [host] = useState(() =>
    createThreadLibrary(defaults, t("number", { number: 1 }), t("project"))
  );
  useEffect(() => host.attach(), [host]);
  const state = useSyncExternalStore(host.subscribe, host.getSnapshot, host.getSnapshot);
  const activeId = state.active.id;
  const setConfigState = useCallback<ConfigStateSetter>(
    (next) => {
      const entry = host.getSnapshot().active;
      if (entry.id !== activeId) return;
      const config = typeof next === "function" ? next(entry.config) : next;
      if (config !== entry.config) host.patch(entry.id, { config });
    },
    [activeId, host]
  );
  return { host, ...state, setConfigState };
}
export type ChatLibrary = ReturnType<typeof useChatLibrary>;
