import assert from "node:assert/strict";
import test from "node:test";
import { JSDOM } from "jsdom";
import { NextIntlClientProvider } from "next-intl";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import A2aAuditTab from "../../../src/app/(dashboard)/dashboard/audit/A2aAuditTab.tsx";
import AuditTableSkeletonRows from "../../../src/app/(dashboard)/dashboard/audit/AuditTableSkeletonRows.tsx";
import ComplianceTab from "../../../src/app/(dashboard)/dashboard/audit/ComplianceTab.tsx";
import McpAuditTab from "../../../src/app/(dashboard)/dashboard/audit/McpAuditTab.tsx";
import CliCompanionPanel from "../../../src/app/(dashboard)/dashboard/cli-code/components/CliCompanionPanel.tsx";
import enMessages from "../../../src/i18n/messages/en.json" with { type: "json" };

const skeletonSelector = '[data-slot="skeleton"]';

function withEnglishMessages(element: React.ReactElement): React.ReactElement {
  return React.createElement(
    NextIntlClientProvider,
    { locale: "en", timeZone: "UTC", messages: enMessages },
    element
  );
}

function renderLoadingMarkup(element: React.ReactElement): DocumentFragment {
  const html = renderToStaticMarkup(withEnglishMessages(element));
  assert.equal(html.match(/Loading audit events|Loading A2A tasks|Loading\.\.\./)?.[0], undefined);
  const markup = JSDOM.fragment(html);
  assert.equal(markup.querySelector('[data-slot="brand-loader"]'), null);
  return markup;
}

function assertSkeletonRows(markup: ParentNode, columns: number): void {
  const rows = markup.querySelectorAll<HTMLTableRowElement>("tbody tr");
  assert.equal(rows.length, 6);
  for (const row of rows) {
    assert.equal(row.cells.length, columns);
    for (const cell of row.cells) {
      assert.equal(cell.querySelectorAll(skeletonSelector).length, 1);
    }
  }
}

for (const [name, Tab, columns] of [
  ["compliance audit", ComplianceTab, 8],
  ["MCP audit", McpAuditTab, 6],
  ["A2A audit", A2aAuditTab, 7],
] as const) {
  test(`${name} renders six rows of ${columns} skeleton cells while loading`, () => {
    assertSkeletonRows(renderLoadingMarkup(React.createElement(Tab)), columns);
  });
}

test("audit tabs replace skeletons with rows from the first request", async (t) => {
  const dom = new JSDOM("<!doctype html><html><body></body></html>", {
    url: "http://localhost/",
    pretendToBeVisual: true,
  });
  const { window } = dom;
  const globals = {
    window,
    document: window.document,
    localStorage: window.localStorage,
    Event: window.Event,
    CustomEvent: window.CustomEvent,
    Element: window.Element,
    HTMLElement: window.HTMLElement,
    HTMLInputElement: window.HTMLInputElement,
    Node: window.Node,
    NodeFilter: window.NodeFilter,
    MutationObserver: window.MutationObserver,
    ResizeObserver: class {
      observe() {}
      disconnect() {}
    },
    getComputedStyle: window.getComputedStyle.bind(window),
    requestAnimationFrame: window.requestAnimationFrame.bind(window),
    cancelAnimationFrame: window.cancelAnimationFrame.bind(window),
  };
  const previousGlobals = Object.entries(globals).map(([name, value]) => {
    const previous = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
    return [name, previous] as const;
  });
  t.after(() => {
    for (const [name, previous] of previousGlobals) {
      if (previous) Object.defineProperty(globalThis, name, previous);
      else Reflect.deleteProperty(globalThis, name);
    }
    window.close();
  });
  const { act, cleanup, render, within } = await import("@testing-library/react");
  const timestamp = "2026-12-01T12:00:00.000Z";

  for (const { name, Tab, path, response, columns, cells } of [
    {
      name: "compliance audit",
      Tab: ComplianceTab,
      path: "/api/compliance/audit-log",
      response: Response.json(
        [
          {
            id: 1,
            timestamp,
            action: "settings.update",
            actor: "audit-reviewer",
            target: "routing-policy",
            ip_address: "192.0.2.42",
            status: "success",
          },
        ],
        { headers: { "x-total-count": "1" } }
      ),
      columns: 8,
      cells: ["audit-reviewer", "routing-policy", "192.0.2.42"],
    },
    {
      name: "MCP audit",
      Tab: McpAuditTab,
      path: "/api/mcp/audit",
      response: Response.json({
        entries: [
          {
            id: 1,
            toolName: "omniroute_list_models_catalog",
            inputHash: "44136fa355b3678a1146ad16f7e8649e94fb4fc21fe77e8310c060f61caaff8a",
            outputSummary: "3 models returned",
            durationMs: 28,
            apiKeyId: "key-1",
            success: true,
            errorCode: null,
            createdAt: timestamp,
          },
        ],
        total: 1,
        limit: 25,
        offset: 0,
      }),
      columns: 6,
      cells: ["omniroute_list_models_catalog", "3 models returned", "28ms"],
    },
    {
      name: "A2A audit",
      Tab: A2aAuditTab,
      path: "/api/a2a/tasks",
      response: Response.json({
        tasks: [
          {
            id: "3e2be5bb-bcc4-493f-8a01-95032d63a7a6",
            skill: "summarize",
            state: "completed",
            input: { skill: "summarize", messages: [{ role: "user", content: "Summarize this." }] },
            artifacts: [{ type: "text", content: "Audit summary" }],
            events: [{ timestamp: "2026-12-01T12:00:01.500Z", state: "completed" }],
            metadata: {},
            createdAt: timestamp,
            updatedAt: "2026-12-01T12:00:01.500Z",
            expiresAt: "2026-12-02T12:00:00.000Z",
          },
        ],
        total: 1,
        limit: 25,
        offset: 0,
      }),
      columns: 7,
      cells: ["summarize", "Completed", "1.5s"],
    },
  ]) {
    await t.test(name, async (t) => {
      const pending = Promise.withResolvers<Response>();
      const originalFetch = globalThis.fetch;
      t.after(async () => {
        try {
          await act(async () => cleanup());
        } finally {
          globalThis.fetch = originalFetch;
        }
      });
      globalThis.fetch = async (input) => {
        const url = new URL(input instanceof Request ? input.url : input, window.location.href);
        if (url.pathname === "/api/mcp/audit/stats" && Tab === McpAuditTab) {
          return Response.json({ totalCalls: 1, successRate: 1, avgDurationMs: 28, topTools: [] });
        }
        assert.equal(url.pathname, path);
        return pending.promise;
      };

      const view = render(withEnglishMessages(React.createElement(Tab)));
      assertSkeletonRows(view.getByRole("table"), columns);

      await act(async () => {
        pending.resolve(response);
      });
      const [firstCell, ...otherCells] = cells;
      const cell = await view.findByRole("cell", { name: firstCell });
      const row = cell.closest("tr");
      assert.ok(row);
      const table = view.getByRole("table");
      assert.ok(table.contains(row));
      assert.equal(table.querySelectorAll("tbody tr").length, 1);
      assert.equal(table.querySelector(skeletonSelector), null);
      for (const name of otherCells) {
        assert.ok(within(row).getByRole("cell", { name }));
      }
    });
  }
});

test("audit skeleton rows render six rows with the requested column count", () => {
  const columns = 4;
  const table = React.createElement(
    "table",
    null,
    React.createElement("tbody", null, React.createElement(AuditTableSkeletonRows, { columns }))
  );
  assertSkeletonRows(renderLoadingMarkup(table), columns);
});

test("CLI companion renders a skeleton in each of its three host status fields while loading", () => {
  const markup = renderLoadingMarkup(
    React.createElement(CliCompanionPanel, {
      targets: [
        { id: "claude", name: "Claude Code", configure: true, run: true, requiresModel: false },
      ],
      statuses: null,
      loading: true,
      error: false,
    })
  );
  const fields = markup.querySelectorAll('dl[aria-busy="true"] dd');
  assert.equal(fields.length, 3);
  for (const field of fields) {
    assert.equal(field.querySelectorAll(skeletonSelector).length, 1);
  }
});
