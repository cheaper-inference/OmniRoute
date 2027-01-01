import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";

import CursorModelUsageTable, {
  normalizeCursorModelUsage,
} from "@/app/(dashboard)/dashboard/usage/components/ProviderLimits/CursorModelUsageTable";

vi.mock("next-intl", () => ({
  useTranslations: () => Object.assign((key: string) => key, { has: () => false }),
}));

it("keeps valid cached counts and clears invalid fields independently", () => {
  const row = Object.freeze({
    model: "  sample  ",
    inputTokens: "12",
    outputTokens: -5,
    cacheReadTokens: "unknown",
    cacheWriteTokens: 7,
    costUsd: Infinity,
  });
  expect(normalizeCursorModelUsage([row])).toEqual([
    {
      model: "sample",
      inputTokens: 12,
      outputTokens: 0,
      cacheReadTokens: 0,
      cacheWriteTokens: 7,
      costUsd: 0,
    },
  ]);
});

it("orders equal billed amounts by trimmed model name without changing cache order", () => {
  const rows = Object.freeze([
    { model: "beta", costUsd: "2.50" },
    { model: "alpha ", costUsd: 2.5 },
    { model: "gamma", costUsd: 10 },
  ]);
  expect(normalizeCursorModelUsage(rows).map((row) => row.model)).toEqual([
    "gamma",
    "alpha",
    "beta",
  ]);
});

it("omits a table with no usable model names and displays zero cost for a valid free model", () => {
  const invalid = [{ model: 123 }, { model: "  " }, false];
  expect(renderToStaticMarkup(<CursorModelUsageTable rows={invalid} />)).toBe("");
  const root = document.createElement("div");
  root.innerHTML = renderToStaticMarkup(
    <CursorModelUsageTable rows={[...invalid, { model: "free", costUsd: 0 }]} />
  );
  expect([...root.querySelectorAll("tbody td")].map((cell) => cell.textContent)).toEqual([
    "free",
    "0",
    "0",
    "0",
    "0",
    "$0.00",
  ]);
});
