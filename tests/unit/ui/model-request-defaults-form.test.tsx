import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { ModelRequestDefaultsSection } from "@/app/(dashboard)/dashboard/providers/[id]/components/ModelRequestDefaultsForm";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
  useLocale: () => "en",
}));

afterEach(() => vi.unstubAllGlobals());

test("shows supported controls, loads customized values, and saves inherited fields as absent", async () => {
  const fetchModel = vi.fn(async (_url: string, init?: RequestInit) =>
    init?.method === "PUT"
      ? Response.json({ ok: true })
      : Response.json({
          requestDefaults: { topP: 0.4, seed: 19 },
          parameters: ["topP", "maxTokens"],
          thinkingModes: ["enabled", "deep"],
        })
  );
  vi.stubGlobal("fetch", fetchModel);

  render(
    <ModelRequestDefaultsSection
      providerId="gemini"
      modelId="gemini-3.5-flash-lite"
      t={(key) => key}
    />
  );
  const details = screen.getByText("compatDefaultsTitle").closest("details");
  expect(fetchModel).not.toHaveBeenCalled();
  expect(details).toBeInstanceOf(HTMLDetailsElement);
  if (!details) throw new Error("Missing defaults section");
  details.open = true;
  fireEvent(details, new Event("toggle"));

  const topP = await screen.findByRole("textbox", { name: "compatDefaultsFields.topP" });
  expect(topP).toHaveProperty("value", "0.4");
  expect(screen.queryByText("compatDefaultsFields.seed")).toBeNull();
  expect(screen.queryByText("compatDefaultsThinking.disabled")).toBeNull();

  fireEvent.change(topP, { target: { value: "" } });
  fireEvent.change(screen.getByRole("textbox", { name: "compatDefaultsFields.maxTokens" }), {
    target: { value: "2000" },
  });
  fireEvent.change(screen.getByRole("combobox", { name: "compatDefaultsFields.thinking" }), {
    target: { value: "deep" },
  });
  fireEvent.click(screen.getByRole("button", { name: "compatDefaultsSave" }));

  expect((await screen.findByText("compatDefaultsStatus.saved")).getAttribute("role")).toBe(
    "status"
  );
  expect(fetchModel.mock.calls[1]?.[0]).toBe("/api/provider-models");
  expect(JSON.parse(String(fetchModel.mock.calls[1]?.[1]?.body))).toEqual({
    provider: "gemini",
    modelId: "gemini-3.5-flash-lite",
    requestDefaults: { maxTokens: 2000, thinking: "deep" },
  });
});
