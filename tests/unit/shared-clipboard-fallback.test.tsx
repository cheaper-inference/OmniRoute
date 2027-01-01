import { afterEach, expect, it, vi } from "vitest";
import { copyToClipboard } from "../../src/shared/utils/clipboard";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("returns false without browser APIs or a document", async () => {
  vi.stubGlobal("navigator", undefined);
  vi.stubGlobal("document", undefined);
  await expect(copyToClipboard("example")).resolves.toBe(false);
});

it("returns false before a document body is available", async () => {
  vi.stubGlobal("navigator", {});
  vi.stubGlobal("document", { body: null });
  await expect(copyToClipboard("example")).resolves.toBe(false);
});

it("cleans up the selection and restores focus when both copy methods fail", async () => {
  const writeText = vi.fn().mockRejectedValue(new Error("unavailable"));
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  const dialog = document.createElement("div");
  dialog.setAttribute("role", "alertdialog");
  dialog.dataset.state = "open";
  const button = document.createElement("button");
  dialog.append(button);
  document.body.append(dialog);
  const original = Object.getOwnPropertyDescriptor(document, "execCommand");
  let selected: string | undefined;
  const copy = vi.fn(() => {
    const field = dialog.querySelector("textarea");
    if (field) selected = field.value.slice(field.selectionStart, field.selectionEnd);
    throw new Error("copy unavailable");
  });
  try {
    Object.defineProperty(document, "execCommand", { configurable: true, value: copy });
    button.focus();
    await expect(copyToClipboard("first\nsecond")).resolves.toBe(false);
    expect(writeText).toHaveBeenCalledWith("first\nsecond");
    expect(copy).toHaveBeenCalledWith("copy");
    expect(selected).toBe("first\nsecond");
    expect(dialog.querySelector("textarea")).toBeNull();
    expect(document.activeElement).toBe(button);
  } finally {
    dialog.remove();
    if (original) Object.defineProperty(document, "execCommand", original);
    else Reflect.deleteProperty(document, "execCommand");
  }
});

it("reports a declined copy and removes the temporary field without a previous focus target", async () => {
  vi.stubGlobal("navigator", {});
  const detached = document.implementation.createHTMLDocument();
  vi.stubGlobal("document", detached);
  const copy = vi.fn(() => false);
  detached.execCommand = copy;
  vi.spyOn(detached, "activeElement", "get").mockReturnValue(null);
  await expect(copyToClipboard("example")).resolves.toBe(false);
  expect(copy).toHaveBeenCalledWith("copy");
  expect(detached.querySelector("textarea")).toBeNull();
});
