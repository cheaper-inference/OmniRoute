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
  // The preview must see the same pin as dispatch, without persisting a
  // second copy in presets or reusing a stale binding after unpinning.
  const { active } = state;
  const selection = active.thread.getSnapshot().selection;
  const config = selection
    ? {
        ...active.config,
        chatConnectionId: selection.connectionId,
        chatAccountId: selection.accountId,
      }
    : active.config;
  return { host, ...state, active: { ...active, config }, setConfigState };
}
export type ChatLibrary = ReturnType<typeof useChatLibrary>;
