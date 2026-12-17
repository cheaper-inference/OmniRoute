"use client";

import { useTranslations } from "next-intl";
import type { ImageEvidenceSnapshot } from "@/lib/playground/imageEvidence";

export default function ImageEvidence({ evidence }: { evidence: ImageEvidenceSnapshot | null }) {
  const t = useTranslations("previewFiles");
  if (!evidence || (!evidence.images.length && !evidence.detail)) return null;
  const { detail, images } = evidence;
  return (
    <div className="space-y-2 text-sm">
      {detail && (
        <p role="status">
          {detail === "unknown"
            ? t("detailUnknown")
            : detail === "original"
              ? t("detailOriginal")
              : t("detailChanged", { detail })}
        </p>
      )}
      {!!images.length && (
        <section aria-label={t("references")} className="space-y-2">
          <h4 className="ci-heading" data-size="sm">
            {t("references")}
          </h4>
          {images.map((image, index) => (
            <figure
              key={image.url}
              className="flex flex-wrap gap-2 rounded border border-border p-2 text-sm"
            >
              <figcaption className="min-w-0 grow break-words">
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={image.url}
                  className="text-info underline"
                >
                  {image.caption ?? t("numberedImage", { index: String(index + 1) })}
                </a>
                {image.width && image.height && (
                  <bdi className="ms-2 text-text-muted">
                    {image.width} × {image.height}
                  </bdi>
                )}
              </figcaption>
              {image.thumbnail && (
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-info underline"
                  href={image.thumbnail}
                >
                  {t("thumbnail")}
                </a>
              )}
              {image.source && (
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-info underline"
                  href={image.source}
                >
                  {t("source")}
                </a>
              )}
            </figure>
          ))}
        </section>
      )}
    </div>
  );
}
