import React from "react";
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import ProviderMetrics from "@/app/(dashboard)/dashboard/playground/components/ProviderMetrics";
import type { StreamMetrics } from "@/shared/schemas/playground";

afterEach(cleanup);

function metrics(values: Pick<StreamMetrics, "ttftMs" | "tps" | "costUsd">) {
  return <ProviderMetrics metrics={{ totalMs: null, tokensIn: 12, tokensOut: 3, ...values }} />;
}

it("switches time and cost units at one second and one thousandth of a dollar", () => {
  const { container, rerender } = render(metrics({ ttftMs: 999, tps: 12.36, costUsd: 0.000999 }));
  expect(container.textContent).toContain("TTFT 999ms");
  expect(container.textContent).toContain("12.4 t/s");
  expect(container.textContent).toContain("$0.999m (estimated)");

  rerender(metrics({ ttftMs: 1000, tps: 12.36, costUsd: 0.001 }));
  expect(container.textContent).toContain("TTFT 1.00s");
  expect(container.textContent).toContain("$0.0010 (estimated)");
});

it("distinguishes missing stream measurements from measured zeros", () => {
  const { getByTitle, rerender } = render(metrics({ ttftMs: null, tps: null, costUsd: null }));
  expect(getByTitle(/Time to first token/).textContent).toBe("TTFT —");
  expect(getByTitle(/Tokens per second/).textContent).toContain("—");
  expect(getByTitle(/Estimated cost/).textContent).toContain("— (estimated)");
  rerender(metrics({ ttftMs: 0, tps: 0, costUsd: 0 }));
  expect(getByTitle(/Time to first token/).textContent).toBe("TTFT 0ms");
  expect(getByTitle(/Tokens per second/).textContent).toContain("0.0 t/s");
  expect(getByTitle(/Estimated cost/).textContent).toContain("$0.000m (estimated)");
});
