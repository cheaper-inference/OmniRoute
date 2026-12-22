// @vitest-environment jsdom
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";

import CostEstimateStep from "@/app/(dashboard)/dashboard/batch/components/wizard/CostEstimateStep";
import JsonlValidationStep from "@/app/(dashboard)/dashboard/batch/components/wizard/JsonlValidationStep";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

const input = { jsonl: "", endpoint: "/v1/responses" } as const;

it.each([
  [
    "wizardCostEstimating",
    <CostEstimateStep
      key="cost"
      {...input}
      model="example"
      onCreate={vi.fn()}
      creating={false}
      error={null}
    />,
  ],
  ["wizardValidating", <JsonlValidationStep key="validation" {...input} onResult={vi.fn()} />],
] as const)("announces %s once before the step finishes", (label, step) => {
  const container = document.createElement("div");
  container.innerHTML = renderToStaticMarkup(step);
  const statuses = container.querySelectorAll('[role="status"]');
  expect(statuses).toHaveLength(1);
  expect(statuses[0].textContent).toBe(label);
});
