import type { ButtonHTMLAttributes } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import CodexPingNowButton from "../../src/app/(dashboard)/dashboard/providers/[id]/components/CodexPingNowButton";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/shared/components", () => ({
  Button: ({ onClick, children }: ButtonHTMLAttributes<HTMLButtonElement>) => (
    <button onClick={onClick}>{children}</button>
  ),
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([
  {
    body: { status: "succeeded", reason: "completed" },
    http: 200,
    color: "success",
    message: "completed",
  },
  {
    body: { status: "skipped", reason: "no_model" },
    http: 200,
    color: "warning",
    message: "noModel",
  },
  { body: { status: "failed", reason: "timeout" }, http: 200, color: "error", message: "timeout" },
  { body: { status: "succeeded", reason: "busy" }, http: 503, color: "error", message: "busy" },
  { body: { status: ["skipped"], reason: 42 }, http: 200, color: "error", message: "failed" },
  { body: null, http: 200, color: "error", message: "failed" },
])("renders $body with HTTP $http", async ({ body, http, color, message }) => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json(body, { status: http })));
  render(<CodexPingNowButton connectionId="test" />);
  fireEvent.click(screen.getByRole("button"));
  const status = await screen.findByRole("status");
  expect(status.classList.contains("text-" + color)).toBe(true);
  expect(status.textContent).toBe("pingNow." + message);
});
