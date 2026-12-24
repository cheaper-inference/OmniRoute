import React from "react";
import { afterEach, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import messages from "@/i18n/messages/en.json";
import RequestLogTokens from "@/shared/components/RequestLogTokens";

vi.unmock("next-intl");
afterEach(cleanup);

type Source = "reported" | "estimated" | "unknown";
const label = messages.cache.cachedTokensCol;

function renderCacheRead(
  tokens: { in?: number; cacheRead?: number | null },
  sources: { input: Source; cacheRead: Source } | null
) {
  render(
    <NextIntlClientProvider
      locale="en"
      timeZone="UTC"
      messages={{
        common: { usageEvidence: messages.common.usageEvidence },
        cache: messages.cache,
        requestLogger: { detail: messages.requestLogger.detail },
      }}
    >
      <RequestLogTokens
        log={{
          tokens,
          usageEvidence: sources && {
            input: { source: sources.input },
            output: { source: "reported" },
            cacheRead: { source: sources.cacheRead },
            cacheCreation: { source: "unknown" },
          },
        }}
      />
    </NextIntlClientProvider>
  );
}

const reported = { input: "reported", cacheRead: "reported" } as const;

it.each([
  {
    name: "the share of input for a reported cache read",
    tokens: { in: 1000, cacheRead: 800 },
    sources: reported,
    expected: "800 (80%)",
  },
  {
    name: "a reported cache miss without a percentage",
    tokens: { in: 1000, cacheRead: 0 },
    sources: reported,
    expected: "0 (reported)",
  },
  {
    name: "the source label when there is no input total",
    tokens: { in: 0, cacheRead: 800 },
    sources: reported,
    expected: "800 (reported)",
  },
  {
    name: "both label and percentage when the source was never recorded",
    tokens: { in: 1000, cacheRead: 800 },
    sources: null,
    expected: "800 (source unknown) · 80%",
  },
  {
    name: "both label and percentage when the input total is estimated",
    tokens: { in: 1000, cacheRead: 800 },
    sources: { input: "estimated", cacheRead: "reported" } as const,
    expected: "800 (reported) · 80%",
  },
  {
    name: "no percentage when the input total is unknown",
    tokens: { in: 1000, cacheRead: 800 },
    sources: { input: "unknown", cacheRead: "reported" } as const,
    expected: "800 (reported)",
  },
  {
    name: "N/A when the provider sent no usable cache count",
    tokens: { in: 1000, cacheRead: 800 },
    sources: { input: "reported", cacheRead: "unknown" } as const,
    expected: "N/A",
  },
])("shows $name", ({ tokens, sources, expected }) => {
  renderCacheRead(tokens, sources);
  expect(screen.getByLabelText(`${label}: ${expected}`).textContent).toBe(`CR: ${expected}`);
});

it("keeps the source in the tooltip when the percentage replaces it", () => {
  renderCacheRead({ in: 1000, cacheRead: 800 }, reported);
  expect(screen.getByText("800 (80%)").getAttribute("title")).toBe(`${label}: 800 (reported)`);
});
