"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/Button";
import Select from "@/shared/components/Select";
import Toggle from "@/shared/components/Toggle";
import { sources, statuses } from "@/shared/orchestration/activity";
import { ActivityDetails } from "../drawer/ActivityDetails";
import {
  activityGroups,
  activityKey,
  type ActivityFilter,
  type ActivityItem,
  type Inbox,
} from "../model/activityInbox";

interface Props {
  inbox: Inbox;
  local: boolean;
  unavailable?: boolean;
  storageError?: boolean;
  onChange: (inbox: Inbox) => void;
  onOpen: (key: string) => void;
  available?: ReadonlySet<string>;
}

function ActivityFilters({
  items,
  filters,
  update,
}: {
  items: ActivityItem[];
  filters: ActivityFilter;
  update: (filters: ActivityFilter) => void;
}) {
  const t = useTranslations("orchestration.inbox");
  const selectors = {
    project: [...new Set(items.map((row) => row.project))].sort(),
    source: sources,
    status: [...statuses, "resolved", "archived"],
    schedule: ["scheduled", "manual"],
  };
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
      {(Object.keys(selectors) as (keyof ActivityFilter)[]).map((name) => {
        const options = selectors[name].map((value) => ({
          value,
          label:
            name === "project" ? value : name === "schedule" ? t(value) : t(name + "." + value),
        }));
        return (
          <Select
            key={name}
            native
            nativeSize="sm"
            className="min-w-0"
            name={name}
            label={t("filters." + name)}
            value={filters[name] ?? ""}
            options={[{ value: "", label: t("all") }, ...options]}
            onChange={(e) => update({ ...filters, [name]: e.target.value })}
          />
        );
      })}
    </div>
  );
}

type UpdateItem = (
  item: ActivityItem,
  patch: Partial<Pick<ActivityItem, "pinned" | "unread">>
) => void;
function ActivityRow({
  item,
  localOwner,
  available,
  onOpen,
  clock,
  update,
}: Pick<Props, "available" | "onOpen"> & {
  item: ActivityItem;
  clock: Intl.DateTimeFormat;
  localOwner?: string;
  update: UpdateItem;
}) {
  const t = useTranslations("orchestration.inbox");
  const key = activityKey(item);
  const canOpen = !!available?.has(key);
  return (
    <li className="flex flex-wrap items-start justify-between gap-3 py-3">
      <div className="min-w-0 space-y-1">
        <div className="flex flex-wrap items-baseline gap-2">
          <time className="text-xs text-text-muted" dateTime={item.updatedAt}>
            {clock.format(new Date(item.updatedAt))}
          </time>
          {item.unread && <span className="text-xs text-primary">{t("unread")}</span>}
        </div>
        <ActivityDetails item={item} localOwner={localOwner} />
        <code className="break-all text-xs text-text-muted" dir="ltr">
          {item.runId}
        </code>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="ghost"
          aria-pressed={item.pinned}
          onClick={() => update(item, { pinned: !item.pinned })}
        >
          {item.pinned ? t("unpin") : t("pin")}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => update(item, { unread: !item.unread })}>
          {item.unread ? t("read") : t("markUnread")}
        </Button>
        {item.source !== "launcher" && (
          <Button
            size="sm"
            variant="outline"
            disabled={!canOpen}
            onClick={() => {
              update(item, { unread: false });
              onOpen(key);
            }}
          >
            {t("open")}
          </Button>
        )}
      </div>
    </li>
  );
}
export function ActivityTab({
  inbox,
  local,
  unavailable,
  storageError,
  onChange,
  onOpen,
  available,
}: Props) {
  const t = useTranslations("orchestration.inbox");
  const [filters, setFilters] = useState<ActivityFilter>({});
  const groups = activityGroups(inbox.items, filters);
  const clock = new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    numberingSystem: "latn",
  });
  function update(item: ActivityItem, patch: Partial<Pick<ActivityItem, "pinned" | "unread">>) {
    onChange({
      ...inbox,
      items: inbox.items.map((row) => (row === item ? { ...row, ...patch } : row)),
    });
  }
  return (
    <section className="h-full space-y-4 overflow-y-auto p-1" aria-label={t("label")}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Toggle
          size="sm"
          label={t("quiet")}
          checked={inbox.quiet}
          onChange={(quiet) => onChange({ ...inbox, quiet })}
        />
        {local && (
          <details className="min-w-0 text-xs">
            <summary className="cursor-pointer">{t("owner")}</summary>
            <p>{t("ownerHint")}</p>
            <code className="break-all" dir="ltr">
              {inbox.owner}
            </code>
          </details>
        )}
      </div>
      {!local && <p className="text-sm text-text-muted">{t("localOnly")}</p>}
      {unavailable && <p role="alert">{t("unavailable")}</p>}
      {(storageError || !inbox.owner) && <p role="status">{t("temporary")}</p>}
      <ActivityFilters items={inbox.items} filters={filters} update={setFilters} />
      {!groups.length && <p className="text-sm text-text-muted">{t("empty")}</p>}
      {groups.map(({ day, projects }) => (
        <section key={day} className="space-y-3">
          <h2 className="ci-heading" data-size="md">
            <time dateTime={day} dir="ltr">
              {day}
            </time>
          </h2>
          {projects.map(({ project, items }) => (
            <section key={project}>
              <h3 className="ci-heading break-all" data-size="sm">
                <bdi>{project}</bdi>
              </h3>
              <ul className="divide-y divide-border">
                {items.map((item) => (
                  <ActivityRow
                    key={activityKey(item)}
                    item={item}
                    localOwner={local ? inbox.owner : undefined}
                    clock={clock}
                    update={update}
                    onOpen={onOpen}
                    available={available}
                  />
                ))}
              </ul>
            </section>
          ))}
        </section>
      ))}
    </section>
  );
}
