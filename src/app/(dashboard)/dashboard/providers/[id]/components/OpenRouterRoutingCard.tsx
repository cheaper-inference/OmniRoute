"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

import {
  OPENROUTER_QUANTIZATIONS,
  type OpenRouterRouting,
} from "@omniroute/open-sse/config/openRouterRouting.ts";
import Button from "@/shared/components/Button";
import Card from "@/shared/components/Card";
import Select from "@/shared/components/Select";

const endpoint = "/api/settings/openrouter-routing";
const presets = {
  unrestricted: [],
  eightBit: ["int8", "fp8", "fp16", "bf16", "fp32"],
  sixteenBit: ["fp16", "bf16", "fp32"],
} satisfies Record<string, NonNullable<OpenRouterRouting["quantizations"]>>;
const presetNames = Object.keys(presets) as (keyof typeof presets)[];
type Precision = keyof typeof presets | "custom";
type Toggle = "zdr" | "allowImageWithoutZdr" | "allowVideoWithoutZdr";

function findPrecision(formats: OpenRouterRouting["quantizations"] = []): Precision {
  return (
    presetNames.find(
      (name) =>
        formats.length === presets[name].length &&
        presets[name].every((format) => formats.includes(format))
    ) ?? "custom"
  );
}

function useRoutingPolicy() {
  const [policy, setPolicy] = useState<OpenRouterRouting>({});
  const [precision, setPrecision] = useState<Precision>("unrestricted");
  const [status, setStatus] = useState<
    "loading" | "ready" | "saving" | "saved" | "loadError" | "saveError"
  >("loading");

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      const response = await fetch(endpoint, { cache: "no-store", signal: controller.signal });
      if (!response.ok) throw new Error("Could not load routing policy");
      const saved: OpenRouterRouting | null = await response.json();
      if (controller.signal.aborted) return;
      setPolicy(saved ?? {});
      setPrecision(findPrecision(saved?.quantizations));
      setStatus("ready");
    }
    load().catch(() => {
      if (!controller.signal.aborted) setStatus("loadError");
    });
    return () => controller.abort();
  }, []);

  async function save() {
    setStatus("saving");
    try {
      const response = await fetch(endpoint, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(policy),
      });
      if (!response.ok) throw new Error("Could not save routing policy");
      setStatus("saved");
    } catch {
      setStatus("saveError");
    }
  }

  function changePolicy(next: OpenRouterRouting) {
    setPolicy(next);
    setStatus("ready");
  }

  function changePrecision(next: Precision) {
    setPrecision(next);
    if (next !== "custom") {
      changePolicy({
        ...policy,
        quantizations: next === "unrestricted" ? undefined : presets[next],
      });
    }
  }

  return { policy, status, precision, changePolicy, changePrecision, save };
}

export default function OpenRouterRoutingCard() {
  const t = useTranslations("providers.openRouterRouting");
  const { policy, status, precision, changePolicy, changePrecision, save } = useRoutingPolicy();
  const formats = policy.quantizations ?? [];
  const toggles: Toggle[] = policy.zdr
    ? ["zdr", "allowImageWithoutZdr", "allowVideoWithoutZdr"]
    : ["zdr"];
  const controlsDisabled = status === "loading" || status === "saving" || status === "loadError";

  return (
    <Card>
      <h2 className="text-base font-semibold">{t("title")}</h2>
      <p className="mt-1 text-sm text-text-muted">{t("description")}</p>
      <fieldset className="mt-4 space-y-4" disabled={controlsDisabled}>
        <Select
          label={t("precision")}
          value={precision}
          onChange={(event) => changePrecision(event.target.value as Precision)}
          options={[...presetNames, "custom" as const].map((name) => ({
            value: name,
            label: t(name),
          }))}
        />
        {precision === "custom" && (
          <fieldset className="flex flex-wrap gap-3">
            <legend className="mb-2 text-sm">{t("formats")}</legend>
            {OPENROUTER_QUANTIZATIONS.map((format) => (
              <label key={format} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={formats.includes(format)}
                  onChange={(event) =>
                    changePolicy({
                      ...policy,
                      quantizations: event.target.checked
                        ? [...formats, format]
                        : formats.filter((item) => item !== format),
                    })
                  }
                />
                {format}
              </label>
            ))}
          </fieldset>
        )}
        <div className="space-y-2">
          {toggles.map((key) => (
            <label key={key} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={policy[key] ?? false}
                onChange={(event) => changePolicy({ ...policy, [key]: event.target.checked })}
              />
              {t(key)}
            </label>
          ))}
        </div>
        <Button
          onClick={save}
          disabled={controlsDisabled || (precision === "custom" && formats.length === 0)}
        >
          {t(status === "saving" ? "saving" : "save")}
        </Button>
      </fieldset>
      {status !== "ready" && status !== "saving" && (
        <p role="status" className="mt-2 text-sm text-text-muted">
          {t(status)}
        </p>
      )}
    </Card>
  );
}
