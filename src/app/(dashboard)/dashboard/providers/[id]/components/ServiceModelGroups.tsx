"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { buttonVariants } from "@omniroute/ui-kit/button";
import { AutoGrid, Button } from "@/shared/components";
import Icon from "@/shared/components/Icon";
import { AI_PROVIDERS } from "@/shared/constants/providers";
import { cn } from "@/shared/utils/cn";
import { resolvePlaygroundKinds } from "./playgroundKinds";
import {
  serviceKinds,
  type CatalogKind,
  type ServiceRow,
  type ServiceVisibility,
} from "../../providerServiceCatalog";

const icons: Record<CatalogKind, string> = {
  image: "image",
  video: "videocam",
  tts: "record_voice_over",
  stt: "mic",
  audio: "graphic_eq",
  music: "music_note",
  embedding: "data_object",
  rerank: "sort",
  ocr: "document_scanner",
  moderation: "shield",
  decisions: "account_tree",
  webSearch: "search",
  webFetch: "language",
};

type Props = {
  controls?: ServiceVisibility;
  provider: string;
  rows: ServiceRow[];
  chatCount: number;
  copied?: string | null;
  onCopy: (value: string, key: string) => void;
  /** The page's own row for a model it manages, with the alias, test and limit controls. */
  renderModel?: (row: ServiceRow) => ReactNode;
  /** The chat list, which comes before the services. */
  children?: ReactNode;
  t: (key: string) => string;
};

function ServiceVisibilityButton({
  controls,
  management,
  value,
  t,
}: Pick<Props, "t"> & {
  controls: ServiceVisibility;
  management: NonNullable<ServiceRow["management"]>;
  value: string;
}) {
  const label = management.hidden ? t("showModel") : t("hideModel");
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      tone="muted"
      icon={management.hidden ? "visibility_off" : "visibility"}
      disabled={controls.visibilityBusy}
      onClick={() => void controls.applyVisibility([management], !management.hidden)}
      title={label}
      aria-label={`${label} ${value}`}
    />
  );
}

type ServiceModelProps = Pick<Props, "copied" | "onCopy" | "controls" | "renderModel" | "t"> & {
  copyLabel: string;
};

function ServiceModel({
  row,
  copied,
  onCopy,
  copyLabel,
  controls,
  renderModel,
  t,
}: ServiceModelProps & { row: ServiceRow }) {
  const [open, setOpen] = useState(false);
  const { id, value, management } = row;
  const settings = renderModel?.(row);
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-2 rounded-lg border border-border px-3 py-2",
        open && settings && "col-span-full"
      )}
    >
      <div className="flex min-w-0 items-center justify-between gap-2">
        <code className="min-w-0 flex-1 break-all font-mono text-xs leading-5">{value}</code>
        {settings && (
          <Button
            variant="ghost"
            size="icon-sm"
            tone="muted"
            icon="tune"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            title={t("advancedSettings")}
            aria-label={`${t("advancedSettings")} ${value}`}
          />
        )}
        {controls && management?.visibility && (
          <ServiceVisibilityButton
            controls={controls}
            management={management}
            value={value}
            t={t}
          />
        )}
        {!management?.hidden && (
          <Button
            variant="ghost"
            size="icon-sm"
            tone="muted"
            icon={copied === `model-${id}` ? "check" : "content_copy"}
            onClick={() => onCopy(value, `model-${id}`)}
            title={copyLabel}
            aria-label={`${copyLabel} ${id}`}
          />
        )}
      </div>
      {open && settings}
    </div>
  );
}

function ServiceModelGrid({ rows, ...props }: ServiceModelProps & Pick<Props, "rows">) {
  return (
    <AutoGrid>
      {rows.map((row) => (
        <ServiceModel key={row.value} row={row} {...props} />
      ))}
    </AutoGrid>
  );
}

function useServiceLabel(t: Props["t"]) {
  const media = useTranslations("media.kinds");
  return (kind: CatalogKind) => {
    switch (kind) {
      case "image":
        return t("imageModels");
      case "rerank":
        return t("rerank");
      case "moderation":
        return t("moderationModels");
      case "decisions":
        return t("supportedEndpointDecisions");
      case "audio":
        return t("audio");
      default:
        return media(kind);
    }
  };
}

export default function ServiceModelGroups({
  provider,
  controls,
  rows,
  chatCount,
  copied,
  onCopy,
  renderModel,
  children,
  t,
}: Props) {
  const label = useServiceLabel(t);
  if (!rows.length && !children) return null;
  // The chat list keeps its place in the tree, so an open row stays open when the services load.
  return (
    <div className="flex min-w-0 flex-col gap-4">
      {rows.length > 0 && chatCount > 0 && (
        <h3 className="ci-heading flex items-center gap-2" data-size="sm">
          <Icon name="chat" size={16} />
          {t("chatModels")}
          <span className="text-xs text-text-muted">{chatCount}</span>
        </h3>
      )}
      {children}
      {serviceKinds.map((kind) => {
        const items = rows.filter((row) => row.kind === kind);
        if (!items.length) return null;
        const title = label(kind);
        const web = kind === "webSearch" || kind === "webFetch";
        const target = web ? items[0].value : provider;
        const hasPlayground =
          Object.hasOwn(AI_PROVIDERS, target) &&
          resolvePlaygroundKinds(target).some((k) => k === kind);
        return (
          <section key={kind} aria-label={title} className="flex min-w-0 flex-col gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="ci-heading flex items-center gap-2" data-size="sm">
                <Icon name={icons[kind]} size={16} />
                {title}
                <span className="text-xs text-text-muted">{items.length}</span>
              </h3>
              {hasPlayground && (
                <Link
                  href={`/dashboard/media-providers/${kind}/${encodeURIComponent(target)}`}
                  prefetch={false}
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  {t("playgroundTitle")}
                  <Icon name="arrow_forward" size={14} />
                </Link>
              )}
            </div>
            <ServiceModelGrid
              controls={controls}
              t={t}
              rows={items}
              copied={copied}
              onCopy={onCopy}
              renderModel={renderModel}
              copyLabel={t(web ? "copyServiceId" : "copyModel")}
            />
          </section>
        );
      })}
      {rows.length > 0 && (
        <p className="text-xs text-text-muted">
          {t(
            rows.every((row) => row.kind === "webSearch" || row.kind === "webFetch")
              ? "webServicesHint"
              : "serviceModelsHint"
          )}
        </p>
      )}
    </div>
  );
}
