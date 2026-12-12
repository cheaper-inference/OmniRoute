/**
 * KEA-9787: the BigQuery destination dialog keeps Create destination disabled while the form has
 * errors and shows them inline from the first edit. Rendered under JSDOM in the node runner so the
 * dialog wiring is part of the unit coverage; tests/unit/ui/log-export-bigquery-form-validation
 * covers the same flow through the page with Testing Library.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { NextIntlClientProvider } from "next-intl";
import React, { act } from "react";
import type { Root } from "react-dom/client";
import enMessages from "../../src/i18n/messages/en.json" with { type: "json" };

// Globals Node already has but must come from the JSDOM window, so React and the kit see one DOM.
const OVERRIDDEN = ["window", "document", "navigator", "Event", "CustomEvent"] as const;

function installDom() {
  const dom = new JSDOM("<!doctype html><html><body></body></html>", {
    pretendToBeVisual: true,
    url: "http://localhost/",
  });
  const g = globalThis as Record<string, unknown>;
  const win = dom.window as unknown as Record<string, unknown>;
  const missing = Object.getOwnPropertyNames(win).filter((key) => !(key in g));
  const keys = [...OVERRIDDEN, ...missing, "ResizeObserver"];
  const saved = new Map(keys.map((key) => [key, Object.getOwnPropertyDescriptor(g, key)]));
  for (const key of [...OVERRIDDEN, ...missing]) {
    const value = win[key];
    Object.defineProperty(g, key, {
      value: typeof value === "function" && /^[a-z]/.test(key) ? value.bind(dom.window) : value,
      configurable: true,
      writable: true,
    });
  }
  g.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  g.IS_REACT_ACT_ENVIRONMENT = true;
  return {
    window: dom.window,
    restore() {
      for (const [key, descriptor] of saved) {
        if (descriptor) Object.defineProperty(g, key, descriptor);
        else delete g[key];
      }
      dom.window.close();
    },
  };
}

function controlByLabel(document: Document, text: RegExp) {
  const label = Array.from(document.querySelectorAll("label")).find((node) =>
    text.test(node.textContent?.trim() ?? "")
  );
  const id = label?.getAttribute("for");
  const control = id ? document.getElementById(id) : null;
  assert.ok(control, `no control labelled ${text}`);
  return control as HTMLInputElement | HTMLTextAreaElement;
}

test("BigQuery dialog: Create destination stays disabled and errors show inline from the first edit", async () => {
  const { window, restore } = installDom();
  // react-dom reads the DOM once at load, so it is loaded only after the JSDOM globals exist.
  const { createRoot } = await import("react-dom/client");
  const document = window.document;
  const { DestinationFormModal } =
    await import("../../src/app/(dashboard)/dashboard/log-export/components/DestinationFormModal.tsx");
  const { describeLogExportDestinationTypes } = await import("../../src/lib/logExport/registry.ts");
  const types = describeLogExportDestinationTypes().filter(({ id }) => id === "bigquery");
  const submitted: unknown[] = [];

  const host = document.createElement("div");
  document.body.appendChild(host);
  let root: Root | null = null;
  try {
    root = createRoot(host);
    await act(async () => {
      root!.render(
        React.createElement(
          NextIntlClientProvider,
          { locale: "en", messages: enMessages, timeZone: "UTC" },
          React.createElement(DestinationFormModal, {
            open: true,
            types,
            editing: null,
            saving: false,
            error: null,
            onClose: () => {},
            onSubmit: (payload: unknown) => submitted.push(payload),
          })
        )
      );
    });

    const type = async (label: RegExp, value: string) => {
      const control = controlByLabel(document, label);
      const proto = Object.getPrototypeOf(control);
      await act(async () => {
        Object.getOwnPropertyDescriptor(proto, "value")!.set!.call(control, value);
        control.dispatchEvent(new window.Event("input", { bubbles: true }));
      });
    };
    const button = () =>
      Array.from(document.querySelectorAll("button")).find(
        (node) => node.textContent?.trim() === "Create destination"
      ) as HTMLButtonElement;
    const invalid = (label: RegExp) =>
      controlByLabel(document, label).getAttribute("aria-invalid") === "true";

    assert.equal(button().disabled, true, "disabled on an empty form");
    assert.equal(invalid(/^GCP project id/), false, "no error before the first edit");

    await type(/^Name/, "QA-test-export");
    await type(/^Partition retention/, "-5");
    await type(/^Batch size/, "99999999");
    assert.equal(button().disabled, true, "still disabled with only a name");
    for (const label of [
      /^GCP project id/,
      /^Dataset id/,
      /^Table id/,
      /^Service account key/,
      /^Partition retention/,
      /^Batch size/,
    ]) {
      assert.equal(invalid(label), true, `${label} is marked invalid`);
    }

    await type(/^GCP project id/, "qa-project");
    await type(/^Dataset id/, "qa_dataset");
    await type(/^Table id/, "call_logs");
    await type(
      /^Service account key/,
      JSON.stringify({ client_email: "exporter@example.test", private_key: "x" })
    );
    await type(/^Partition retention/, "30");
    await type(/^Batch size/, "500");
    await type(/^Max rows per run/, "10000");
    assert.equal(button().disabled, false, "enabled once the form is valid");

    await act(async () => {
      button().click();
    });
    assert.equal(submitted.length, 1);
    assert.equal((submitted[0] as { batchSize: number }).batchSize, 500);
  } finally {
    await act(async () => {
      root?.unmount();
    });
    await new Promise((resolve) => setImmediate(resolve));
    host.remove();
    restore();
  }
});
