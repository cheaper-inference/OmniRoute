"use client";

import Icon from "@/shared/components/Icon";

import { type ReactNode } from "react";
import { Card } from "@/shared/components";
import type { AdvancedSlug } from "../../types";
import { useTranslatorLabels } from "../useTranslatorLabels";

export interface AdvancedSectionProps {
  /** Slug to force-open on initial mount (deep-link from URL). */
  forceOpenSlug?: AdvancedSlug | null;
  /** F9 passes the 5 accordions as children, each with a slug prop. */
  children?: ReactNode;
}

/**
 * Container for the 5 Advanced accordions.
 * Does NOT implement lazy-render itself — each accordion (RawJsonPanel,
 * PipelineView, StreamTransformerAccordion, TestBenchAccordion,
 * CompressionPreviewAccordion) controls its own mount guard (D7).
 *
 * forceOpenSlug is forwarded as data-slug on the wrapper div so each
 * accordion child can read it via props passed down by F9's TranslateTab.
 */
export default function AdvancedSection({ forceOpenSlug, children }: AdvancedSectionProps) {
  const { tr } = useTranslatorLabels();

  return (
    <Card
      id="translator-advanced-section"
      className="w-full min-w-0 border-warning/20 bg-warning/[0.02] max-sm:p-0"
    >
      <div className="p-4 space-y-3">
        {/* Header */}
        <div className="flex items-start gap-3">
          <Icon name="tune" size={20} className="text-warning mt-0.5" />
          <div className="min-w-0">
            <h3 className="ci-heading" data-size="sm">
              {tr("advancedSectionTitle", "Advanced")}
            </h3>
            <p className="text-xs text-text-muted">
              {tr(
                "advancedSectionSubtitle",
                "Raw JSON, pipeline and technical tools. Everything here is the same as the old tabs — just reorganized."
              )}
            </p>
          </div>
        </div>

        {/* Let accordion and disclosure headings and subtitles wrap on phones. */}
        <div
          className="min-w-0 space-y-2 max-sm:[&_:is([data-slot=accordion-trigger],[data-slot=disclosure-trigger])_.truncate]:whitespace-normal max-sm:[&_:is([data-slot=accordion-trigger],[data-slot=disclosure-trigger])_.truncate]:wrap-anywhere"
          data-advanced-container="true"
          data-slug={forceOpenSlug ?? "none"}
        >
          {children}
        </div>
      </div>
    </Card>
  );
}
