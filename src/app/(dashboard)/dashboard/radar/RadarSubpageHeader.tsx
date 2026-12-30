import type { ReactNode } from "react";
import Link from "next/link";
import { PageHeader } from "@omniroute/ui-kit/page-header";

export default function RadarSubpageHeader({
  title,
  description,
  backLabel,
  actions,
}: {
  title: string;
  description: string;
  backLabel: string;
  actions?: ReactNode;
}) {
  return (
    <PageHeader
      compact
      breadcrumbs={
        <Link
          href="/dashboard/radar"
          className="text-sm text-text-muted hover:text-text-main transition-colors"
        >
          ← {backLabel}
        </Link>
      }
      title={title}
      description={description}
      actions={actions}
    />
  );
}
