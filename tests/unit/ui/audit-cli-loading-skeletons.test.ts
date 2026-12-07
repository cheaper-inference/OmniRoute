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

function renderLoadingMarkup(element: React.ReactElement): DocumentFragment {
  const html = renderToStaticMarkup(
    React.createElement(
      NextIntlClientProvider,
      { locale: "en", timeZone: "UTC", messages: enMessages },
      element
    )
  );
  assert.equal(html.match(/Loading audit events|Loading A2A tasks|Loading\.\.\./)?.[0], undefined);
  const markup = JSDOM.fragment(html);
  assert.equal(markup.querySelector('[data-slot="brand-loader"]'), null);
  return markup;
}

function assertSkeletonRows(markup: DocumentFragment, columns: number): void {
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
