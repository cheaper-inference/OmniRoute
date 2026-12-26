import { cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useTranslatorLabels } from "@/app/(dashboard)/dashboard/translator/components/useTranslatorLabels";

const translate = vi.hoisted(() => vi.fn());
vi.mock("next-intl", () => ({ useTranslations: () => translate }));
afterEach(cleanup);

it("uses the fallback for both missing-key formats and translation failures", () => {
  const { result } = renderHook(() => useTranslatorLabels());
  for (const missing of ["title", "translator.title"]) {
    translate.mockReturnValueOnce(missing);
    expect(result.current.tr("title", "Title")).toBe("Title");
  }
  translate.mockImplementationOnce(() => {
    throw new Error("Missing message");
  });
  expect(result.current.tr("title", "Title")).toBe("Title");
});

it("preserves translated text and explicit empty labels", () => {
  const { result } = renderHook(() => useTranslatorLabels());
  for (const label of ["Titel", ""]) {
    translate.mockReturnValueOnce(label);
    expect(result.current.tr("title", "Title")).toBe(label);
  }
});
