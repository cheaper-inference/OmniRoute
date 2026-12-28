"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Button, Card, ModelSelectField, Toggle } from "@/shared/components";
import Icon from "@/shared/components/Icon";
import IconChip from "@/shared/components/IconChip";
import { isQuotaModelName } from "@/lib/quota/quotaModelNaming";
import SavedNumberInput from "./SavedNumberInput";

type TaskType =
  "coding" | "analysis" | "summarization" | "background" | "vision" | "creative" | "chat";

const TASK_LABEL_KEYS: Record<TaskType, string> = {
  coding: "taskRoutingTaskCoding",
  analysis: "taskRoutingTaskAnalysis",
  summarization: "taskRoutingTaskSummarization",
  background: "taskRoutingTaskBackground",
  vision: "taskRoutingTaskVision",
  creative: "taskRoutingTaskCreative",
  chat: "taskRoutingTaskChat",
};

type TaskModelMap = Partial<Record<TaskType, string>>;

type ComplexityRouting = { enabled: boolean; minScore: number; model: string };

type TaskRoutingSettings = {
  enabled: boolean;
  detectionAnchor: "latest-user" | "first-user";
  taskModelMap: TaskModelMap;
  complexityRouting: ComplexityRouting;
  defaultTaskModelMap: TaskModelMap;
  stats: { detected: number; routed: number };
};

type TaskRoutingResponse = Partial<
  Omit<TaskRoutingSettings, "complexityRouting" | "stats" | "detectionAnchor">
> & {
  detectionAnchor?: string;
  complexityRouting?: Partial<ComplexityRouting>;
  stats?: Partial<TaskRoutingSettings["stats"]>;
};

type TaskRoutingUpdate = Partial<
  Pick<TaskRoutingSettings, "enabled" | "detectionAnchor" | "taskModelMap">
> & { complexityRouting?: Partial<ComplexityRouting> };

type SaveUpdate = (update: TaskRoutingUpdate) => Promise<void>;

/** PUT replaces both blocks as a whole, so a changed field goes out with the stored others. */
function toRequestBody(update: TaskRoutingUpdate, stored: TaskRoutingSettings | null) {
  const { taskModelMap, complexityRouting } = update;
  return {
    ...update,
    ...(taskModelMap && { taskModelMap: { ...stored?.taskModelMap, ...taskModelMap } }),
    ...(complexityRouting && {
      complexityRouting: { ...stored?.complexityRouting, ...complexityRouting },
    }),
  };
}

// PUT responds without defaultTaskModelMap, so keep the one GET returned.
function toSettings(
  data: TaskRoutingResponse,
  previous: TaskRoutingSettings | null
): TaskRoutingSettings {
  return {
    enabled: data.enabled === true,
    detectionAnchor: data.detectionAnchor === "first-user" ? "first-user" : "latest-user",
    taskModelMap: { ...data.taskModelMap },
    complexityRouting: { enabled: false, minScore: 6, model: "", ...data.complexityRouting },
    defaultTaskModelMap: data.defaultTaskModelMap ?? previous?.defaultTaskModelMap ?? {},
    stats: { detected: Number(data.stats?.detected ?? 0), routed: Number(data.stats?.routed ?? 0) },
  };
}

/** Loads GET /api/settings/task-routing and saves partial updates with PUT. */
function useTaskRoutingSettings() {
  const [settings, setSettings] = useState<TaskRoutingSettings | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<"idle" | "saved" | "error">("idle");
  const extraTargets = useExtraTargets(settings);
  // What the server last answered, and the save in progress. Saves run one at a time, each on
  // top of the stored settings, so an edit made during a save does not undo it.
  const stored = useRef<TaskRoutingSettings | null>(null);
  const lastSave = useRef<Promise<void>>(Promise.resolve());

  const accept = (data: TaskRoutingResponse) => {
    stored.current = toSettings(data, stored.current);
    setSettings(stored.current);
  };

  useEffect(() => {
    let alive = true;
    void (async () => {
      try {
        const res = await fetch("/api/settings/task-routing", { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as TaskRoutingResponse;
        if (alive) accept(data);
      } catch {
        if (alive) setLoadFailed(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const send = async (update: TaskRoutingUpdate) => {
    setSaving(true);
    setStatus("idle");
    try {
      const res = await fetch("/api/settings/task-routing", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toRequestBody(update, stored.current)),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      accept((await res.json()) as TaskRoutingResponse);
      setStatus("saved");
    } catch {
      setStatus("error");
    } finally {
      setSaving(false);
    }
  };

  // `send` never rejects, so one failed save does not block the next.
  const save: SaveUpdate = (update) =>
    (lastSave.current = lastSave.current.then(() => send(update)));

  return { settings, extraTargets, loadFailed, saving, status, save };
}

type ComboEntry = { name?: unknown; isActive?: boolean; isHidden?: boolean };

/** Combos a request can be routed to; `qtSd/*` ones only serve keys with a quota. */
function routableComboNames(combos: unknown): string[] {
  return (Array.isArray(combos) ? (combos as ComboEntry[]) : [])
    .filter((combo) => combo.isActive !== false && combo.isHidden !== true)
    .map((combo) => (typeof combo.name === "string" ? combo.name : ""))
    .filter((name) => name !== "" && !isQuotaModelName(name));
}

/** Targets `GET /api/models` does not list: the default `auto/*` intents and the saved combos. */
function useExtraTargets(settings: TaskRoutingSettings | null): string[] {
  const enabled = settings?.enabled === true;
  const [combos, setCombos] = useState<string[]>([]);

  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    void (async () => {
      try {
        const res = await fetch("/api/combos", { cache: "no-store" });
        const data = res.ok ? ((await res.json()) as { combos?: unknown }) : null;
        if (alive) setCombos(routableComboNames(data?.combos));
      } catch {
        // Without the combos the pickers still list the models and the default intents.
      }
    })();
    return () => {
      alive = false;
    };
  }, [enabled]);

  return [...Object.values(settings?.defaultTaskModelMap ?? {}).filter(Boolean), ...combos];
}

function SettingRow({
  title,
  hint,
  children,
}: {
  title: string;
  hint: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start sm:items-center justify-between gap-4">
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm sm:text-base">{title}</p>
        <p className="text-xs sm:text-sm text-text-muted">{hint}</p>
      </div>
      {children}
    </div>
  );
}

function TaskModelsSection({
  taskModelMap,
  defaults,
  extraTargets,
  saving,
  save,
}: {
  taskModelMap: TaskModelMap;
  defaults: TaskModelMap;
  extraTargets: string[];
  saving: boolean;
  save: SaveUpdate;
}) {
  const t = useTranslations("settings");
  return (
    <div className="pt-4 border-t border-border/50 flex flex-col gap-3">
      <div>
        <p className="font-medium text-sm sm:text-base">{t("taskRoutingModelsTitle")}</p>
        <p className="text-xs sm:text-sm text-text-muted">{t("taskRoutingModelsHint")}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {(Object.keys(TASK_LABEL_KEYS) as TaskType[]).map((type) => (
          <ModelSelectField
            key={type}
            label={t(TASK_LABEL_KEYS[type])}
            value={taskModelMap[type] ?? ""}
            placeholder={t("taskRoutingKeepRequested")}
            allowEmpty
            commitOnBlur
            extraIds={extraTargets}
            disabled={saving}
            testId={`task-routing-model-${type}`}
            onChange={(model) => save({ taskModelMap: { [type]: model } })}
          />
        ))}
      </div>
      <div>
        <Button
          variant="ghost"
          size="sm"
          disabled={saving}
          onClick={() => save({ taskModelMap: defaults })}
        >
          {t("taskRoutingRestoreDefaults")}
        </Button>
      </div>
    </div>
  );
}

function EscalationSection({
  complexity,
  extraTargets,
  saving,
  save,
}: {
  complexity: ComplexityRouting;
  extraTargets: string[];
  saving: boolean;
  save: SaveUpdate;
}) {
  const t = useTranslations("settings");
  const update = (complexityRouting: Partial<ComplexityRouting>) => save({ complexityRouting });
  return (
    <div className="pt-4 border-t border-border/50 flex flex-col gap-3">
      <SettingRow title={t("taskRoutingComplexityTitle")} hint={t("taskRoutingComplexityHint")}>
        <Toggle
          checked={complexity.enabled}
          ariaLabel={t("taskRoutingComplexityTitle")}
          disabled={saving || (!complexity.enabled && !complexity.model)}
          onChange={(enabled) => update({ enabled })}
        />
      </SettingRow>
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 sm:items-end">
        <ModelSelectField
          label={t("taskRoutingComplexityModel")}
          value={complexity.model}
          commitOnBlur
          extraIds={extraTargets}
          disabled={saving}
          testId="task-routing-complexity-model"
          onChange={(model) => update({ model })}
        />
        {/* Saved on blur or Enter, never per keystroke: typing "12" must not save 1 first. */}
        <SavedNumberInput
          className="w-32"
          label={t("taskRoutingComplexityThreshold")}
          min={0}
          max={100}
          value={complexity.minScore}
          disabled={saving}
          onSave={(minScore) => update({ minScore })}
        />
      </div>
      {!complexity.model && (
        <p className="text-xs text-text-muted">{t("taskRoutingComplexityModelRequired")}</p>
      )}
    </div>
  );
}

function CardHeader({ saved }: { saved: boolean }) {
  const t = useTranslations("settings");
  return (
    <div className="flex items-center gap-3 mb-4">
      <IconChip className="shrink-0">
        <Icon name="alt_route" size={20} />
      </IconChip>
      <div className="flex-1 min-w-0">
        <h3 className="ci-heading" data-size="lg">
          {t("taskRoutingTitle")}
        </h3>
        <p className="text-xs text-text-muted">{t("taskRoutingDesc")}</p>
      </div>
      {saved && (
        <span className="text-xs font-medium text-success flex items-center gap-1 shrink-0">
          <Icon name="check_circle" size={14} /> {t("saved")}
        </span>
      )}
    </div>
  );
}

/**
 * Task-Aware Routing card (Settings → Global Routing). Edits the same config as
 * PUT /api/settings/task-routing: the on/off switch, the conversation anchor, the
 * model per task type and complexity escalation. Pattern overrides stay API-only.
 */
export default function TaskAwareRoutingCard() {
  const t = useTranslations("settings");
  const { settings, extraTargets, loadFailed, saving, status, save } = useTaskRoutingSettings();

  if (loadFailed) {
    return (
      <Card className="p-6">
        <p className="text-sm text-text-muted">{t("taskRoutingLoadFailed")}</p>
      </Card>
    );
  }
  if (!settings) return null;

  return (
    <Card>
      <CardHeader saved={status === "saved"} />

      <div className="flex flex-col gap-4">
        <SettingRow title={t("taskRoutingEnable")} hint={t("taskRoutingEnableHint")}>
          <Toggle
            checked={settings.enabled}
            ariaLabel={t("taskRoutingEnable")}
            disabled={saving}
            onChange={(enabled) => save({ enabled })}
          />
        </SettingRow>
        {status === "error" && (
          <p role="alert" className="text-xs text-error">
            {t("taskRoutingSaveFailed")}
          </p>
        )}
        {settings.enabled && (
          <>
            <div className="pt-4 border-t border-border/50">
              <SettingRow title={t("taskRoutingAnchorTitle")} hint={t("taskRoutingAnchorHint")}>
                <Toggle
                  checked={settings.detectionAnchor === "first-user"}
                  ariaLabel={t("taskRoutingAnchorTitle")}
                  disabled={saving}
                  onChange={(on) => save({ detectionAnchor: on ? "first-user" : "latest-user" })}
                />
              </SettingRow>
            </div>
            <TaskModelsSection
              taskModelMap={settings.taskModelMap}
              defaults={settings.defaultTaskModelMap}
              extraTargets={extraTargets}
              saving={saving}
              save={save}
            />
            <EscalationSection
              complexity={settings.complexityRouting}
              extraTargets={extraTargets}
              saving={saving}
              save={save}
            />
            {settings.stats.detected > 0 && (
              <p className="text-xs text-text-muted">
                {t("taskRoutingStats", {
                  detected: settings.stats.detected,
                  routed: settings.stats.routed,
                })}
              </p>
            )}
          </>
        )}
      </div>
    </Card>
  );
}
