import React from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import CacheSettingsTab from "@/app/(dashboard)/dashboard/settings/components/CacheSettingsTab";
import en from "@/i18n/messages/en.json";

const models = [
  {
    id: "lemonade/harrier-oss-v1-0.6b",
    rawId: "harrier-oss-v1-0.6b",
    name: "Harrier OSS v1 0.6B",
    dimensions: 1024,
    maxTokens: 8192,
    supportedInputTypes: ["text"],
  },
  {
    id: "lemonade/custom-unknown-embed",
    rawId: "custom-unknown-embed",
    name: "Custom Unknown Embed",
    maxTokens: 4096,
    supportedInputTypes: ["text"],
  },
];

function configWith(overrides: Record<string, unknown> = {}) {
  return {
    modelCatalogCacheTtlMs: 1500,
    semanticCacheEnabled: true,
    semanticCacheVectorEnabled: false,
    semanticCacheEmbeddingProvider: "lemonade",
    semanticCacheEmbeddingModel: "harrier-oss-v1-0.6b",
    semanticCacheEmbeddingDimension: 1024,
    semanticCacheEmbeddingDimensionSource: "db",
    semanticCacheEmbeddingDimensionConfigured: 1024,
    embeddingOptions: [
      { id: "lemonade", name: "Lemonade", hasConnection: true, models },
      { id: "openai", name: "OpenAI", hasConnection: true, models: [] },
    ],
    ...overrides,
  };
}

vi.unmock("next-intl");

const reply = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status });
const fetchMock = vi.fn<typeof fetch>();

beforeAll(() => {
  const proto = window.HTMLElement.prototype as unknown as Record<string, unknown>;
  proto.hasPointerCapture ??= () => false;
  proto.releasePointerCapture ??= () => {};
  proto.scrollIntoView ??= () => {};
});

function mount() {
  return render(
    <NextIntlClientProvider
      locale="en"
      timeZone="UTC"
      messages={{ settings: en.settings, common: en.common }}
      onError={(error) => {
        throw error;
      }}
    >
      <CacheSettingsTab />
    </NextIntlClientProvider>
  );
}

async function loaded() {
  const view = mount();
  await waitFor(() => expect(screen.getAllByRole("combobox")[0]).toHaveProperty("disabled", false));
  return view;
}

function dimensionInput(): HTMLInputElement {
  return screen.getByLabelText(en.settings.semanticCacheEmbeddingDimension) as HTMLInputElement;
}

function selectKitOption(comboboxIndex: number, namePattern: RegExp) {
  const trigger = screen.getAllByRole("combobox")[comboboxIndex];
  fireEvent.keyDown(trigger, { key: "Enter" });
  const option = screen.getByRole("option", { name: namePattern });
  fireEvent.click(option);
}

beforeEach(() => {
  fetchMock.mockReset();
  fetchMock.mockImplementation(async () => reply(configWith()));
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("CacheSettingsTab #21185 regression checks", () => {
  it("clears stale dimension on model switch only when not env-pinned", async () => {
    await loaded();

    selectKitOption(1, /Custom Unknown Embed/);
    expect(dimensionInput().value).toBe("");

    selectKitOption(1, /Harrier OSS v1 0\.6B/);
    expect(dimensionInput().value).toBe("1024");
  });

  it("keeps env-set dimension when switching models", async () => {
    fetchMock.mockImplementation(async () =>
      reply(
        configWith({
          semanticCacheEmbeddingDimension: 768,
          semanticCacheEmbeddingDimensionSource: "env",
          semanticCacheEmbeddingDimensionConfigured: 1024,
        })
      )
    );
    await loaded();

    selectKitOption(1, /Custom Unknown Embed/);
    expect(dimensionInput().value).toBe("768");
  });

  it("drops an in-flight embedding test result when Base URL or API key changes and clears typed key on provider switch", async () => {
    await loaded();

    fireEvent.click(
      screen.getByRole("button", { name: new RegExp(en.settings.semanticCacheShowAdvanced) })
    );
    const baseUrlInput = screen.getByLabelText(
      en.settings.semanticCacheBaseUrl
    ) as HTMLInputElement;
    const apiKeyInput = screen.getByLabelText(en.settings.semanticCacheApiKey) as HTMLInputElement;

    fireEvent.change(apiKeyInput, { target: { value: "typed-secret-key" } });
    expect(apiKeyInput.value).toBe("typed-secret-key");

    let resolveTest!: (value: Response) => void;
    fetchMock.mockImplementationOnce(
      () =>
        new Promise<Response>((resolve) => {
          resolveTest = resolve;
        })
    );

    fireEvent.click(screen.getByRole("button", { name: en.settings.semanticCacheTest }));
    fireEvent.change(baseUrlInput, { target: { value: "https://other.endpoint/v1" } });

    resolveTest(
      reply({
        ok: true,
        latencyMs: 9,
        dimensions: 768,
        configuredDimensions: 1024,
      })
    );
    await Promise.resolve();
    await Promise.resolve();

    expect(dimensionInput().value).toBe("1024");
    expect(screen.queryByText(/768 dims/)).toBeNull();

    selectKitOption(0, /OpenAI/);
    expect(apiKeyInput.value).toBe("");
    expect(dimensionInput().value).toBe("");
  });
});
