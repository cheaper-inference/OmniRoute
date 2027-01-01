// @vitest-environment jsdom
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import {
  RadarCatalogTable,
  type RadarMergedEntry,
} from "@/app/(dashboard)/dashboard/radar/RadarCatalogTable";

function cells(monthlyTokens: number, budget?: RadarMergedEntry["budget"]) {
  const entry: RadarMergedEntry = {
    provider: "example",
    modelId: "small",
    displayName: "Small",
    monthlyTokens,
    creditTokens: 0,
    freeType: "free",
    poolKey: null,
    tos: "",
    origin: "radar",
    budget,
    limits: { rpm: 0, rpd: null, tpm: null, tpd: null },
  };
  const markup = renderToStaticMarkup(
    <RadarCatalogTable entries={[entry]} refreshCatalog={async () => {}} onError={vi.fn()} />
  );
  const table = new DOMParser().parseFromString(markup, "text/html");
  return Array.from(table.querySelectorAll("tbody td"), (cell) => cell.textContent?.trim());
}

it("prefers the shared pool allowance and falls back to the model budget when absent", () => {
  expect(cells(25000, { kind: "shared_pool", tokensPerMonth: 1500000 })).toContain(
    "shared (1.5M/mo)"
  );
  expect(cells(25000, { kind: "shared_pool" })).toContain("shared (25K/mo)");
});

it("keeps an explicit rate-only budget even with a nonzero monthly count", () => {
  const values = cells(25000, { kind: "rate_only" });
  expect(values).toContain("rate-only");
  expect(values).not.toContain("25K/mo");
});

it("distinguishes a zero monthly allowance from a zero request limit", () => {
  const values = cells(0);
  expect(values).toContain("rate-only");
  expect(values).toContain("0/min");
});
