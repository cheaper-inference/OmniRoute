// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import CostFormFooter from "@/app/(dashboard)/dashboard/costs/CostFormFooter";

vi.mock("next-intl", () => ({
  useTranslations: (namespace: string) => (key: string) => namespace + "." + key,
}));
afterEach(cleanup);

it.each(["teamCosts", "budgetRules"] as const)(
  "uses %s messages and submits only on save",
  (namespace) => {
    const close = vi.fn();
    const submit = vi.fn((event: React.FormEvent) => event.preventDefault());
    const { rerender } = render(
      <form onSubmit={submit}>
        <CostFormFooter namespace={namespace} problem="invalid" pending={false} onClose={close} />
      </form>
    );
    expect(screen.getByRole("alert").textContent).toBe(namespace + ".invalid");
    fireEvent.click(screen.getByRole("button", { name: namespace + ".cancel" }));
    expect(close).toHaveBeenCalledTimes(1);
    expect(submit).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: namespace + ".save" }));
    expect(submit).toHaveBeenCalledTimes(1);
    rerender(<CostFormFooter namespace={namespace} problem="" pending onClose={close} />);
    expect(screen.queryByRole("alert")).toBeNull();
    for (const button of screen.getAllByRole("button"))
      expect(button.hasAttribute("disabled")).toBe(true);
  }
);
