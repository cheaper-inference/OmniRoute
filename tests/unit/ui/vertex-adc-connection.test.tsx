import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import AddApiKeyModal from "../../../src/app/(dashboard)/dashboard/providers/[id]/components/modals/AddApiKeyModal";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function renderVertex() {
  const onSave = vi.fn().mockResolvedValue(undefined);
  render(<AddApiKeyModal isOpen provider="vertex" onSave={onSave} onClose={vi.fn()} />);
  return onSave;
}

it("validates and saves Vertex using ADC without a pasted credential", async () => {
  const validate = vi.fn().mockResolvedValue(Response.json({ valid: true }));
  vi.stubGlobal("fetch", validate);
  const onSave = renderVertex();

  fireEvent.change(screen.getByLabelText("Google Cloud project ID"), {
    target: { value: "vertex-project" },
  });
  fireEvent.change(screen.getByLabelText("regionLabel"), { target: { value: "eu" } });
  fireEvent.click(screen.getByRole("button", { name: "save" }));

  await waitFor(() =>
    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({
        apiKey: undefined,
        providerSpecificData: expect.objectContaining({
          projectId: "vertex-project",
          region: "eu",
        }),
      })
    )
  );
  const [url, request] = validate.mock.calls[0];
  expect(url).toBe("/api/providers/validate");
  expect(JSON.parse(request.body)).toMatchObject({
    provider: "vertex",
    apiKey: "",
    projectId: "vertex-project",
    region: "eu",
  });
});

it("surfaces the server ADC error and keeps the unsaved connection open", async () => {
  const error = "Vertex AI ADC is unavailable. Run gcloud auth application-default login.";
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ valid: false, error })));
  const onSave = renderVertex();

  fireEvent.click(screen.getByRole("button", { name: "save" }));

  expect(await screen.findByText(error)).toBeTruthy();
  expect(onSave).not.toHaveBeenCalled();
});
