// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import messages from "@/i18n/messages/en.json";
import ProviderInfoNotice from "@/shared/components/ProviderInfoNotice";
import { ProviderProtocolField } from "@/app/(dashboard)/dashboard/providers/[id]/components/modals/ProviderProtocolField";
import { buildAddProviderSpecificData } from "@/app/(dashboard)/dashboard/providers/[id]/components/modals/connectionProviderSpecificData";
import { createInitialAddApiKeyFormData } from "@/app/(dashboard)/dashboard/providers/[id]/components/modals/addApiKeyInitialFormData";

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

function render(node: React.ReactNode) {
  act(() =>
    root.render(
      <NextIntlClientProvider locale="en" messages={messages}>
        {node}
      </NextIntlClientProvider>
    )
  );
}

describe("Token Plan page", () => {
  it("says that keys from both consoles belong here", () => {
    render(<ProviderInfoNotice providerId="qwen-cloud-token-plan" />);
    expect(container.querySelector("aside")?.textContent).toBe(
      messages.providers.tokenPlanSharedNoticeTitle +
        messages.providers.tokenPlanSharedNoticeDescription +
        messages.providers.tokenPlanUsageRuleNotice
    );
  });

  it("shows the notice on no other provider", () => {
    for (const providerId of ["qwen-cloud", "alibaba", "toString"]) {
      render(<ProviderInfoNotice providerId={providerId} />);
      expect(container.textContent, providerId).toBe("");
    }
  });

  it("offers the three protocols and follows the client by default", () => {
    render(<ProviderProtocolField provider="qwen-cloud-token-plan" value="" onChange={vi.fn()} />);
    expect(container.textContent).toContain("Same as the client (default)");
  });

  it("says that a server of its own gets OpenAI requests by default", () => {
    const field = (baseUrl: string) => {
      render(
        <ProviderProtocolField
          provider="qwen-cloud-token-plan"
          baseUrl={baseUrl}
          value=""
          onChange={vi.fn()}
        />
      );
      return container.textContent;
    };
    expect(field("https://gateway.example/v1")).toContain("OpenAI-compatible (default)");
    expect(field("https://gateway.example/v1")).not.toContain("Same as the client");
    // A saved address of the plan itself is not one.
    expect(field("https://token-plan.maas.qwencloudapi.com/compatible-mode/v1")).toContain(
      "Same as the client (default)"
    );
  });

  it("keeps the OpenAI default name for an OpenAI provider and hides a single protocol", () => {
    render(<ProviderProtocolField provider="deepseek" value="" onChange={vi.fn()} />);
    expect(container.textContent).toContain("OpenAI-compatible (default)");
    render(<ProviderProtocolField provider="groq" value="" onChange={vi.fn()} />);
    expect(container.textContent).toBe("");
  });

  it("saves the protocol chosen while adding a connection, and nothing for the default", () => {
    const form = createInitialAddApiKeyFormData({
      provider: "qwen-cloud-token-plan",
      defaultBaseUrl: "",
      showsRegion: true,
      defaultRegion: "global-sg",
    });
    const save = (targetFormat: string) =>
      buildAddProviderSpecificData({
        provider: "qwen-cloud-token-plan",
        formData: { ...form, targetFormat },
        openRouterPreset: { applyTo: () => {} },
        showFreeModelsToggle: false,
        isGooglePse: false,
        usesBaseUrl: false,
        validatedBaseUrl: null,
        showsRegion: true,
        defaultRegion: "global-sg",
        isGlm: false,
        isCloudflare: false,
      });
    expect(save("openai-responses")).toMatchObject({
      targetFormat: "openai-responses",
      region: "global-sg",
    });
    expect(save("")).not.toHaveProperty("targetFormat");
  });
});
