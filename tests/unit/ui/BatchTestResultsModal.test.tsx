// @vitest-environment jsdom
import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import BatchTestResultsModal from "@/app/(dashboard)/dashboard/providers/[id]/components/BatchTestResultsModal";

afterEach(cleanup);

const props = {
  providerId: "demo",
  providerInfo: null,
  emailsVisible: false,
  onClose: vi.fn(),
  t: (key: string, values?: Record<string, unknown>) =>
    values ? `${key}:${values.count ?? values.value}` : key,
};

it("distinguishes a closed modal, a failed batch and an empty group", () => {
  const { rerender } = render(<BatchTestResultsModal {...props} batchTestResults={null} />);
  expect(screen.queryByRole("dialog")).toBeNull();
  rerender(
    <BatchTestResultsModal {...props} batchTestResults={{ error: "Batch failed", results: [] }} />
  );
  expect(screen.getByText("Batch failed")).toBeTruthy();
  expect(screen.queryByText("noActiveConnectionsInGroup")).toBeNull();
  rerender(<BatchTestResultsModal {...props} batchTestResults={{ error: null, results: [] }} />);
  expect(screen.getByText("noActiveConnectionsInGroup")).toBeTruthy();
});

it("shows partial results with zero latency and only reveals the email when enabled", () => {
  const batchTestResults = {
    error: "Partial failure",
    summary: { passed: 1, failed: 1, total: 2 },
    results: [
      { connectionName: "alice@example.com", valid: true, latencyMs: 0 },
      { connectionName: "Secondary", valid: false, diagnosis: { type: "timeout" } },
    ],
  };
  const { rerender } = render(
    <BatchTestResultsModal {...props} batchTestResults={batchTestResults} />
  );
  expect(screen.queryByText("Partial failure")).toBeNull();
  for (const label of [
    "demo",
    "passedCount:1",
    "failedCount:1",
    "testedCount:2",
    "millisecondsAbbr:0",
    "okShort",
    "timeout",
    "ali**@********com",
  ])
    expect(screen.getByText(label)).toBeTruthy();
  expect(screen.queryByText("alice@example.com")).toBeNull();
  rerender(
    <BatchTestResultsModal
      {...props}
      providerInfo={{ name: "Example" }}
      emailsVisible
      batchTestResults={batchTestResults}
    />
  );
  expect(screen.getByText("Example")).toBeTruthy();
  expect(screen.getByText("alice@example.com")).toBeTruthy();
});
