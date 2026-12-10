"use client";

import { useMemo, useSyncExternalStore } from "react";

import { resolveDisplayTimeZone } from "@/shared/utils/displayTimeZone";

const STORAGE_KEY = "omniroute:display-time-zone";
const UPDATED_EVENT = "omniroute:display-time-zone-updated";
let unsavedPreference: string | null = null;

function readPreference(): string {
  if (unsavedPreference !== null) return unsavedPreference;
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

const serverPreference = () => null;

function subscribe(onChange: () => void) {
  const storageChanged = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    unsavedPreference = null;
    onChange();
  };
  window.addEventListener("storage", storageChanged);
  window.addEventListener(UPDATED_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", storageChanged);
    window.removeEventListener(UPDATED_EVENT, onChange);
  };
}

export function setDisplayTimeZone(value: string): string | undefined {
  const preference = value ? resolveDisplayTimeZone(value) : "";
  if (preference === undefined) return undefined;
  try {
    localStorage.setItem(STORAGE_KEY, preference);
    unsavedPreference = null;
  } catch {
    unsavedPreference = preference;
  }
  window.dispatchEvent(new Event(UPDATED_EVENT));
  return preference;
}

export function useDisplayTimeZonePreference() {
  const stored = useSyncExternalStore(subscribe, readPreference, serverPreference);
  return useMemo(() => {
    const preference = resolveDisplayTimeZone(stored ?? "") ?? "";
    const browserZone = stored === null ? "UTC" : Intl.DateTimeFormat().resolvedOptions().timeZone;
    return { preference, timeZone: preference || browserZone || "UTC" };
  }, [stored]);
}

export function useDisplayTimeZone(): string {
  return useDisplayTimeZonePreference().timeZone;
}
