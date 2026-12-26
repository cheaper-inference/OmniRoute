import { useEffect, useState } from "react";

function asSettingsRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" ? (value as Record<string, unknown>) : {};
}

// The field already brings an edited value into min/max when the edit ends; an empty field
// (`null`) falls back to the default. The clamp stays as the last guard before the PATCH.
export function clampNumber(
  value: number | null,
  min: number,
  max: number,
  fallback: number
): number {
  return Math.min(max, Math.max(min, Math.trunc(value ?? fallback)));
}

export function useBridgeSettings<T extends object>(
  fromApi: (data: Record<string, unknown>) => T,
  errorMessage: string
) {
  const [settings, setSettings] = useState<T | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/settings")
      .then((response) => (response.ok ? response.json() : null))
      .then((data: unknown) => {
        if (!cancelled) setSettings(fromApi(asSettingsRecord(data)));
      })
      .catch(() => {
        if (!cancelled) setSettings(fromApi({}));
      });
    return () => {
      cancelled = true;
    };
  }, [fromApi]);

  const setLocal = (patch: Partial<T>) => {
    setSettings((previous) => (previous ? { ...previous, ...patch } : previous));
  };

  const update = async (patch: Partial<T>) => {
    try {
      const response = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (response.ok) {
        setLocal(patch);
      }
    } catch (error) {
      console.error(errorMessage, error);
    }
  };

  return { settings, setLocal, update };
}
