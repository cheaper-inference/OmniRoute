// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import A2aAuditTab from "@/app/(dashboard)/dashboard/audit/A2aAuditTab";
import ComplianceTab from "@/app/(dashboard)/dashboard/audit/ComplianceTab";
import McpAuditTab from "@/app/(dashboard)/dashboard/audit/McpAuditTab";
import CliCodePageClient from "@/app/(dashboard)/dashboard/cli-code/CliCodePageClient";

const pendingFetch = vi.fn(() => new Promise<Response>(() => {}));

beforeEach(() => {
  pendingFetch.mockClear();
  vi.stubGlobal("fetch", pendingFetch);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([
  ["Audit log", ComplianceTab, "/api/compliance/audit-log?", "Loading audit events...", 8],
  ["MCP audit", McpAuditTab, "/api/mcp/audit?", "Loading audit events...", 6],
  ["A2A audit", A2aAuditTab, "/api/a2a/tasks?", "Loading A2A tasks...", 7],
] as const)(
  "%s shows skeleton table rows during its first request",
  (_, Tab, endpoint, label, columns) => {
    const { container } = render(<Tab />);

    expect(pendingFetch).toHaveBeenCalledWith(expect.stringContaining(endpoint));
    expect.soft(screen.queryAllByText(label)).toHaveLength(0);
    expect.soft(container.querySelectorAll('[data-slot="brand-loader"]')).toHaveLength(0);
    expect.soft(container.querySelectorAll(".ci-button__spinner")).toHaveLength(0);
    expect(
      Array.from(container.querySelectorAll("tbody tr")).map(
        (row) => row.querySelectorAll('td [data-slot="skeleton"]').length
      )
    ).toEqual(Array(6).fill(columns));
  }
);

it("CLI code shows skeletons in all three host status fields during detection", () => {
  const { container } = render(
    <CliCodePageClient
      machineId="test-machine"
      companionTargets={[
        { id: "claude", name: "Claude Code", configure: true, run: true, requiresModel: false },
      ]}
    />
  );

  expect(pendingFetch).toHaveBeenCalledWith("/api/cli-tools/all-statuses");
  expect.soft(screen.queryAllByText("Loading...")).toHaveLength(0);
  expect.soft(container.querySelectorAll('[data-slot="brand-loader"]')).toHaveLength(0);
  expect(container.querySelectorAll('dl[aria-busy="true"] dd [data-slot="skeleton"]')).toHaveLength(
    3
  );
});
