// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import AuditPagination from "@/app/(dashboard)/dashboard/audit/AuditPagination";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string, values?: { page: number; pageCount: number }) =>
    values ? values.page + "/" + values.pageCount : key,
}));
afterEach(cleanup);

it("maps record offsets to pages and back for a partial last page", () => {
  const setOffset = vi.fn();
  render(
    <AuditPagination offset={25} pageSize={25} total={51} setOffset={setOffset} loading={false} />
  );
  expect(screen.getByText("2/3")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "previousPage" }));
  fireEvent.click(screen.getByRole("button", { name: "nextPage" }));
  expect(setOffset.mock.calls).toEqual([[0], [50]]);
});

it("shows one page for empty results and blocks navigation while loading", () => {
  const props = { offset: 0, pageSize: 25, total: 0, setOffset: vi.fn(), loading: false };
  const { rerender } = render(<AuditPagination {...props} />);
  expect(screen.getByText("1/1")).toBeTruthy();
  rerender(<AuditPagination {...props} total={80} offset={25} loading />);
  for (const button of screen.getAllByRole("button")) fireEvent.click(button);
  expect(props.setOffset).not.toHaveBeenCalled();
});
