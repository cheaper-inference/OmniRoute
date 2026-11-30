"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Button, Input, Select } from "@/shared/components";
import {
  modelRequestDefaultsProfileSchema,
  modelRequestDefaultsSchema,
  type ModelRequestDefaults,
  type ModelRequestDefaultsProfile,
} from "@omniroute/open-sse/config/modelRequestDefaults";

type Draft = Partial<Record<keyof ModelRequestDefaults, string>>;
type DefaultsStatus = "loading" | "loadError" | "saving" | "saved" | "invalid" | "error";

const NUMBER_FIELDS = {
  temperature: { min: 0, max: 2, step: "any" },
  topP: { min: 0, max: 1, step: "any" },
  topK: { min: 1, step: 1 },
  maxTokens: { min: 1, step: 1 },
  seed: { step: 1 },
};

function toDraft(defaults: ModelRequestDefaults | null): Draft {
  return Object.fromEntries(
    Object.entries(defaults ?? {}).map(([key, value]) => [
      key,
      Array.isArray(value) ? value.join("\n") : String(value),
    ])
  );
}

function toDefaults(draft: Draft, profile: ModelRequestDefaultsProfile) {
  const keys = [
    ...profile.parameters,
    ...(profile.thinkingModes.length ? ["thinking" as const] : []),
  ];
  return modelRequestDefaultsSchema.safeParse(
    Object.fromEntries(
      keys.flatMap((key) => {
        const value = draft[key];
        if (value === undefined || value === "") return [];
        if (key === "thinking") return [[key, value]];
        if (key === "stop") return [[key, value.split("\n").filter((line) => line !== "")]];
        return [[key, Number(value)]];
      })
    )
  );
}

type FormProps = {
  providerId: string;
  modelId: string;
  t: (key: string) => string;
  disabled?: boolean;
};

export function ModelRequestDefaultsSection(props: FormProps) {
  const [open, setOpen] = useState(false);
  return (
    <details
      className="mt-4 border-t border-border pt-3"
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary className="cursor-pointer text-xs font-semibold text-text-main">
        {props.t("compatDefaultsTitle")}
      </summary>
      {open && <ModelRequestDefaultsForm {...props} />}
    </details>
  );
}

function ModelRequestFields({
  profile,
  draft,
  edit,
  t,
  disabled: locked,
}: Pick<FormProps, "t" | "disabled"> & {
  profile: ModelRequestDefaultsProfile;
  draft: Draft;
  edit: (key: keyof Draft, value: string) => void;
}) {
  const inherited = t("compatDefaultsInherit");
  return (
    <>
      <p className="text-xs text-text-muted">{t("compatDefaultsHint")}</p>
      {profile.thinkingModes.length > 0 && (
        <Select
          label={t("compatDefaultsFields.thinking")}
          size="xs"
          value={draft.thinking ?? ""}
          onChange={(event) => edit("thinking", event.target.value)}
          disabled={locked}
        >
          <option value="">{inherited}</option>
          {profile.thinkingModes.map((mode) => (
            <option key={mode} value={mode}>
              {t(`compatDefaultsThinking.${mode}`)}
            </option>
          ))}
        </Select>
      )}
      <div className="grid grid-cols-2 gap-2">
        {profile.parameters
          .filter((key) => key !== "stop")
          .map((key) => (
            <Input
              key={key}
              label={t(`compatDefaultsFields.${key}`)}
              type="number"
              size="xs"
              {...NUMBER_FIELDS[key]}
              value={draft[key] ?? ""}
              placeholder={inherited}
              onChange={(event) => edit(key, event.target.value)}
              disabled={locked}
            />
          ))}
      </div>
      {profile.parameters.includes("stop") && (
        <label className="block text-xs text-text-main">
          {t("compatDefaultsFields.stop")}
          <textarea
            className="mt-1 block w-full rounded-md border border-border bg-bg-subtle px-2 py-1.5 text-xs text-text-main"
            rows={2}
            value={draft.stop ?? ""}
            placeholder={inherited}
            onChange={(event) => edit("stop", event.target.value)}
            disabled={locked}
          />
          <span className="mt-1 block text-text-muted">{t("compatDefaultsStopHint")}</span>
        </label>
      )}
    </>
  );
}

function ModelRequestStatus({ status, t }: { status: DefaultsStatus; t: FormProps["t"] }) {
  const error = status === "loadError" || status === "invalid" || status === "error";
  return (
    <p
      role={error ? "alert" : "status"}
      className={error ? "text-xs text-error" : "text-xs text-text-muted"}
    >
      {t(`compatDefaultsStatus.${status}`)}
    </p>
  );
}

function ModelRequestDefaultsForm({ providerId, modelId, t, disabled }: FormProps) {
  const [profile, setProfile] = useState<ModelRequestDefaultsProfile | null>(null);
  const [draft, setDraft] = useState<Draft>({});
  const [status, setStatus] = useState<DefaultsStatus | null>("loading");

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const query = new URLSearchParams({ provider: providerId, requestDefaultsFor: modelId });
        const response = await fetch(`/api/provider-models?${query}`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Could not load model request defaults");
        const data = modelRequestDefaultsProfileSchema.parse(await response.json());
        if (controller.signal.aborted) return;
        setProfile(data);
        setDraft(toDraft(data.requestDefaults));
        setStatus(null);
      } catch {
        if (!controller.signal.aborted) setStatus("loadError");
      }
    }
    void load();
    return () => controller.abort();
  }, [providerId, modelId]);

  function edit(key: keyof Draft, value: string) {
    setDraft((current) => ({ ...current, [key]: value }));
    setStatus(null);
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!profile || status === "saving") return;
    const result = toDefaults(draft, profile);
    if (!result.success) {
      setStatus("invalid");
      return;
    }
    setStatus("saving");
    try {
      const response = await fetch("/api/provider-models", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider: providerId,
          modelId,
          requestDefaults: Object.keys(result.data).length ? result.data : null,
        }),
      });
      if (!response.ok) throw new Error("Could not save model request defaults");
      setStatus("saved");
    } catch {
      setStatus("error");
    }
  }

  const locked = disabled || status === "saving";
  const unavailable = profile && !profile.parameters.length && !profile.thinkingModes.length;
  return (
    <form onSubmit={save} className="mt-2.5 space-y-2.5">
      {status && <ModelRequestStatus status={status} t={t} />}
      {unavailable && <p className="text-xs text-text-muted">{t("compatDefaultsUnavailable")}</p>}
      {profile && !unavailable && (
        <>
          <ModelRequestFields profile={profile} draft={draft} edit={edit} t={t} disabled={locked} />
          <Button type="submit" size="sm" disabled={locked}>
            {t("compatDefaultsSave")}
          </Button>
        </>
      )}
    </form>
  );
}
