import { cleanup, render, screen } from "@testing-library/react";
import { useRef } from "react";
import { afterEach, expect, it } from "vitest";

import { useTimestampTitles } from "@/shared/hooks/useTimestampTitles";

afterEach(cleanup);

function Row({
  value,
  active = true,
  keyed = true,
}: {
  value: number;
  active?: boolean;
  keyed?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useTimestampTitles(ref, active);
  return (
    <div ref={ref}>
      {keyed && <span data-tone="key">{'"updated_at"'}</span>}
      <span data-tone="number">{String(value)}</span>
    </div>
  );
}

const lower = Date.UTC(2000, 0, 1);
const upper = Date.UTC(2100, 0, 1);

it.each([lower, upper])("gives equivalent seconds and milliseconds the same title at %i", (ms) => {
  render(
    <>
      <Row value={ms / 1000} />
      <Row value={ms} />
    </>
  );
  const seconds = screen.getByText(String(ms / 1000));
  const millis = screen.getByText(String(ms));
  expect(seconds.title).not.toBe("");
  expect(millis.title).toBe(seconds.title);
});

it.each([lower / 1000 - 1, upper / 1000 + 1, lower - 1, upper + 1, Infinity])(
  "leaves %s outside the timestamp ranges untitled",
  (value) => {
    render(<Row value={value} />);
    expect(screen.getByText(String(value)).title).toBe("");
  }
);

it("annotates a timestamp only when its tree is active and the number has a field name", () => {
  const { rerender } = render(<Row value={lower} active={false} />);
  const number = screen.getByText(String(lower));
  expect(number.title).toBe("");
  rerender(<Row value={lower} />);
  expect(number.title).not.toBe("");
  cleanup();
  render(<Row value={lower} keyed={false} />);
  expect(screen.getByText(String(lower)).title).toBe("");
});
