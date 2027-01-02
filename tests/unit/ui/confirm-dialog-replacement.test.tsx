import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { useConfirmDialog } from "@/shared/hooks/useConfirmDialog";

afterEach(cleanup);

it("cancels the superseded confirmation before the user answers the latest request", async () => {
  const first = vi.fn();
  const second = vi.fn();

  function Probe() {
    const { requestConfirm, confirmDialog } = useConfirmDialog();
    function askTwice() {
      void requestConfirm("Discard changes?").then(first);
      void requestConfirm({
        title: "Save draft",
        message: "Keep these changes?",
        confirmText: "Save",
        cancelText: "Back",
        variant: "primary",
      }).then(second);
    }
    return (
      <>
        <button onClick={askTwice}>Start</button>
        {confirmDialog}
      </>
    );
  }

  render(<Probe />);
  fireEvent.click(screen.getByRole("button", { name: "Start" }));
  await waitFor(() => expect(first).toHaveBeenCalledWith(false));
  expect(second).not.toHaveBeenCalled();
  const dialog = within(screen.getByRole("alertdialog", { name: "Save draft" }));
  expect(dialog.queryByText("Discard changes?")).toBeNull();
  expect(dialog.getByText("Keep these changes?")).toBeDefined();
  expect(dialog.getByRole("button", { name: "Back" })).toBeDefined();
  fireEvent.click(dialog.getByRole("button", { name: "Save" }));
  await waitFor(() => expect(second).toHaveBeenCalledWith(true));
  expect(first).toHaveBeenCalledTimes(1);
});
