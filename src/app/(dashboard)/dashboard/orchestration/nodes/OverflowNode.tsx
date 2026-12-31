"use client";
import { memo } from "react";
import { Handle, Position } from "@xyflow/react";
import { useTranslations } from "next-intl";
import { FlowNode } from "@omniroute/ui-kit/flow-node";
import type { OrchNode } from "../model/orchestrationTypes";
import { renderStateCounts } from "./renderStateCounts";
const HANDLE = "!bg-transparent !border-0 !w-0 !h-0";

function OverflowNodeImpl({ data }: { data: OrchNode }) {
  const t = useTranslations("orchestration");
  const count = Object.values(data.counts ?? {}).reduce((a, b) => a + (b ?? 0), 0);
  return (
    <>
      <FlowNode
        size="sm"
        className="cursor-pointer border-dashed"
        aria-label={t("overflowMore", { count })}
        title={t("overflowMore", { count })}
      >
        {renderStateCounts(data.counts)}
      </FlowNode>
      <Handle type="target" position={Position.Top} className={HANDLE} />
    </>
  );
}

export const OverflowNode = memo(OverflowNodeImpl);
OverflowNode.displayName = "OverflowNode";
