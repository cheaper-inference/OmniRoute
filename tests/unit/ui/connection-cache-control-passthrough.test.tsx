// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import AddApiKeyModal from "../../../src/app/(dashboard)/dashboard/providers/[id]/components/modals/AddApiKeyModal";
import EditConnectionModal from "../../../src/app/(dashboard)/dashboard/providers/[id]/components/modals/EditConnectionModal";

vi.mock("next/navigation", () => ({
  useParams: () => ({ id: "openai-compatible-test" }),
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
}));
vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));

const compatibleProvider = "openai-compatible-test";
const fieldLabel = "cacheControlPassthroughLabel";
const baseUrl = "https://proxy.example.test/v1";

async function editConnection(
  provider: string,
  providerSpecificData: Record<string, unknown>,
  onSave = vi.fn().mockResolvedValue(undefined)
) {
  await act(async () => {
    render(
      <EditConnectionModal
        isOpen
        providerId={provider}
        connection={{
          id: "key-1",
          provider,
          name: "Test",
          authType: "apikey",
          providerSpecificData,
        }}
        onSave={onSave}
        onClose={vi.fn()}
      />
    );
  });
  return onSave;
}

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json({ valid: true }))
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("Connection cache_control passthrough", () => {
  it("defaults to off and sends openai-format when selected for a new connection", async () => {
    const onSave = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        Response.json({
          valid: true,
          providerSpecificData: { baseUrl, cache: { supportsPromptCaching: true } },
        })
      )
    );
    render(
      <AddApiKeyModal
        isOpen
        isCompatible
        provider={compatibleProvider}
        initialBaseUrl={baseUrl}
        onSave={onSave}
        onClose={vi.fn()}
      />
    );

    const field = screen.getByRole<HTMLSelectElement>("combobox", { name: fieldLabel });
    expect(field.value).toBe("default");
    expect(Array.from(field.options, (option) => option.value)).toEqual([
      "default",
      "openai-format",
    ]);
    fireEvent.change(field, { target: { value: "openai-format" } });
    fireEvent.click(screen.getByRole("button", { name: "save" }));

    await waitFor(() =>
      expect(onSave).toHaveBeenCalledWith(
        expect.objectContaining({
          providerSpecificData: expect.objectContaining({
            baseUrl,
            cache: { supportsPromptCaching: true, cacheControlPassthrough: "openai-format" },
          }),
        })
      )
    );
  });

  it("applies the selected mode to connections created through bulk add", async () => {
    const fetchMock = vi.fn(async () =>
      Response.json({ success: 1, failed: 0, total: 1, errors: [] })
    );
    vi.stubGlobal("fetch", fetchMock);
    render(
      <AddApiKeyModal
        isOpen
        isCompatible
        provider={compatibleProvider}
        initialBaseUrl={baseUrl}
        onSave={vi.fn()}
        onClose={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole("radio", { name: "bulkTabBulkAdd" }));
    fireEvent.change(screen.getByRole("combobox", { name: fieldLabel }), {
      target: { value: "openai-format" },
    });
    fireEvent.change(screen.getByPlaceholderText(/name1\|sk-key1/), {
      target: { value: "test|test-key" },
    });
    fireEvent.click(screen.getByRole("button", { name: "bulkAddAllKeys" }));

    await waitFor(() =>
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/providers/bulk",
        expect.objectContaining({
          body: expect.stringContaining('"cacheControlPassthrough":"openai-format"'),
        })
      )
    );
  });

  it.each([{}, { supportsPromptCaching: false }])(
    "shows the saved mode and removes only the override when set to default (%j)",
    async (remainingCache) => {
      const providerSpecificData = {
        baseUrl,
        cache: { ...remainingCache, cacheControlPassthrough: "openai-format" },
      };
      const onSave = await editConnection(compatibleProvider, providerSpecificData);
      const field = screen.getByRole<HTMLSelectElement>("combobox", { name: fieldLabel });
      expect(field.value).toBe("openai-format");

      fireEvent.change(field, { target: { value: "default" } });
      fireEvent.click(screen.getByRole("button", { name: "save" }));

      await waitFor(() =>
        expect(onSave).toHaveBeenCalledWith(
          expect.objectContaining({
            providerSpecificData: expect.objectContaining({ baseUrl, cache: remainingCache }),
          })
        )
      );
      expect(providerSpecificData.cache.cacheControlPassthrough).toBe("openai-format");
    }
  );

  it.each(["openai", "anthropic-compatible-test"])("hides the field for %s", async (provider) => {
    await editConnection(provider, {});
    expect(screen.queryByRole("combobox", { name: fieldLabel })).toBeNull();
  });
});
