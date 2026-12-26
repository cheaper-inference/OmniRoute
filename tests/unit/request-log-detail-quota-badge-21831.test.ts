import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import React from "react";
import { renderToStaticMarkup as reactRenderToStaticMarkup } from "react-dom/server";
import { NextIntlClientProvider } from "next-intl";

// #21831: the call-log detail view shows the provider quota window that OmniRoute persisted for
// a rate-limited attempt. Rendering with the REAL English messages pins the copy that lands.

const { RequestLoggerDetailPanel: RequestLoggerDetail } =
  await import("../../src/shared/components/RequestLoggerDetail.tsx");

const here = dirname(fileURLToPath(import.meta.url));
const enMessages = JSON.parse(
  readFileSync(resolve(here, "../../src/i18n/messages/en.json"), "utf8")
);

function renderToStaticMarkup(element: React.ReactElement) {
  return reactRenderToStaticMarkup(
    React.createElement(
      NextIntlClientProvider,
      {
        locale: "en",
        timeZone: "UTC",
        messages: { requestLogger: enMessages.requestLogger, common: enMessages.common },
      },
      element
    )
  );
}

const BASE_LOG = {
  status: 429,
  method: "POST",
  path: "/v1/chat/completions",
  timestamp: "2026-12-01T00:00:00.000Z",
  duration: 1200,
  provider: "gemini",
  account: "key-1",
  model: "gemini-4-hydrogen",
  requestedModel: "gemini/gemini-4-hydrogen",
  cacheSource: "upstream",
  tokens: { in: 10, out: 0, cacheRead: null, cacheWrite: null, reasoning: null },
};

function renderDetail(quota: unknown) {
  return renderToStaticMarkup(
    React.createElement(RequestLoggerDetail, {
      log: { ...BASE_LOG, quota },
      detail: { ...BASE_LOG, quota },
      loading: false,
      onClose: () => {},
      onCopy: async () => true,
    })
  );
}

test("a persisted per-day quota window renders its badge with the raw quota id in the title", () => {
  const html = renderDetail({
    id: "GenerateRequestsPerDayPerProjectPerModel-FreeTier",
    window: "per_day",
    retryDelayMs: 31_719_000,
    resetAtMs: 1_800_000_000_000,
  });
  assert.match(html, /Quota: per-day limit/);
  assert.match(
    html,
    /title="Provider quota window: GenerateRequestsPerDayPerProjectPerModel-FreeTier"/
  );
});

test("a per-minute throttle reads differently from a daily exhaustion", () => {
  const html = renderDetail({
    id: "GenerateRequestsPerMinutePerProjectPerModel-FreeTier",
    window: "per_minute",
    retryDelayMs: 12_000,
    resetAtMs: 1_800_000_012_000,
  });
  assert.match(html, /Quota: per-minute limit/);
  assert.doesNotMatch(html, /Quota: per-day limit/);
});

test("a request without quota metadata renders no quota badge", () => {
  const html = renderDetail(null);
  assert.doesNotMatch(html, /Quota: (per-day|per-minute) limit/);
  assert.doesNotMatch(html, /Provider quota window:/);
});
