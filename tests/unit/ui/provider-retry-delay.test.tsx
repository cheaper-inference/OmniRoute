// @vitest-environment jsdom
import type { SelectHTMLAttributes } from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ProviderRetryDelaySelect from "@/app/(dashboard)/dashboard/providers/[id]/components/ProviderRetryDelaySelect";

const notify = vi.hoisted(() => ({ error: vi.fn(), success: vi.fn() }));
vi.mock("@/store/notificationStore", () => ({ useNotificationStore: () => notify }));
vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/shared/components/Select", () => ({
  default: (
    props: SelectHTMLAttributes<HTMLSelectElement> & { options: { value: string; label: string }[] }
  ) => (
    <select
      aria-label={props["aria-label"]}
      value={props.value}
      disabled={props.disabled}
      onChange={props.onChange}
    >
      {props.options.map(({ value, label }) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  ),
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

async function changeDelay(reply: Response) {
  const request = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(
      Response.json({
        providerQuotaOverrides: {
          demo: { rateLimitCooldownSeconds: 45, rpm: 20 },
          other: { concurrency: 2, extra: "keep" },
        },
      })
    )
    .mockResolvedValueOnce(reply);
  vi.stubGlobal("fetch", request);
  render(<ProviderRetryDelaySelect providerId="demo" />);
  const select = await screen.findByDisplayValue("45s");
  fireEvent.change(select, { target: { value: "120" } });
  return request;
}

it("preserves other settings and displays the server-confirmed delay", async () => {
  const request = await changeDelay(
    Response.json({ providerQuotaOverrides: { demo: { rateLimitCooldownSeconds: 60 } } })
  );
  await screen.findByDisplayValue("1m");
  expect(request.mock.calls[1][1]).toMatchObject({
    method: "PATCH",
    body: JSON.stringify({
      providerQuotaOverrides: {
        demo: { rateLimitCooldownSeconds: 120, rpm: 20 },
        other: { concurrency: 2, extra: "keep" },
      },
    }),
  });
});

it.each([
  [{ error: { message: "Nested error" } }, "Nested error"],
  [{ error: "Plain error" }, "Plain error"],
  [{ error: { message: 123 } }, "Failed to update retry delay"],
] as const)("restores the previous delay on failure %j", async (body, message) => {
  await changeDelay(Response.json(body, { status: 400 }));
  await waitFor(() => expect(notify.error).toHaveBeenCalledWith(message));
  expect(screen.getByDisplayValue("45s")).toBeTruthy();
});
