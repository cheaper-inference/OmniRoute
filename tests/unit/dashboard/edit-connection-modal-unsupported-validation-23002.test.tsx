import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import EditConnectionModal from "@/app/(dashboard)/dashboard/providers/[id]/components/modals/EditConnectionModal";

// #23002: Poe Web has no cookie probe, so /api/providers/validate answers
// { valid: false, unsupported: true }. The add dialog shows a neutral "N/A" badge for
// that answer (#5442); the edit dialog showed a red "Invalid" badge, which reads as a
// verdict on a cookie that was never checked.

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function renderPoeWebEdit() {
  const validateCalls: string[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/api/providers/validate")) {
        validateCalls.push(url);
        return Response.json({ valid: false, unsupported: true });
      }
      return Response.json({});
    })
  );
  const onSave = vi.fn(async () => undefined);
  render(
    <EditConnectionModal
      isOpen
      providerId="poe-web"
      connection={{ id: "conn-poe", name: "Poe", provider: "poe-web", authType: "apikey" }}
      onSave={onSave}
      onClose={vi.fn()}
    />
  );
  const cookieInput = document.body.querySelector<HTMLInputElement>('input[type="password"]');
  expect(cookieInput).toBeTruthy();
  fireEvent.change(cookieInput!, { target: { value: "p-b=test-cookie-value" } });
  return { validateCalls, onSave };
}

it("shows N/A, not Invalid, when the cookie check is unsupported", async () => {
  const { validateCalls } = renderPoeWebEdit();
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: /^check( cookie)?$/i }));
  });
  expect(validateCalls).toHaveLength(1);
  expect(await screen.findByText("N/A")).toBeTruthy();
  expect(screen.queryByText("Invalid")).toBeNull();
});

it("shows N/A, not Invalid, when Save re-checks an unsupported cookie", async () => {
  const { validateCalls } = renderPoeWebEdit();
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
  });
  expect(validateCalls).toHaveLength(1);
  expect(await screen.findByText("N/A")).toBeTruthy();
  expect(screen.queryByText("Invalid")).toBeNull();
});

// #23002 (407): the edit dialog also dropped the new cookie on Save when the check was
// unsupported. The add dialog saves an unchecked credential as-is in that case (#5565).
it("saves the new cookie when Save re-checks an unsupported cookie, as the add dialog does", async () => {
  const { validateCalls, onSave } = renderPoeWebEdit();
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
  });
  expect(validateCalls).toHaveLength(1);
  expect(onSave).toHaveBeenCalledTimes(1);
  expect(onSave).toHaveBeenCalledWith(
    expect.objectContaining({ apiKey: "p-b=test-cookie-value", testStatus: "active" })
  );
});
