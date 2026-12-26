import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { SlackConfigForm } from "@/app/(dashboard)/dashboard/webhooks/components/steps/integrations/SlackConfigForm";
import { DiscordConfigForm } from "@/app/(dashboard)/dashboard/webhooks/components/steps/integrations/DiscordConfigForm";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
afterEach(cleanup);

it.each([
  ["slack", SlackConfigForm],
  ["discord", DiscordConfigForm],
] as const)("preserves %s URL labels, validation timing and edits", (service, Form) => {
  const props = { value: { webhookUrl: "" }, onChange: vi.fn(), t: (key: string) => key };
  const view = render(<Form {...props} />);
  expect(screen.queryByText("required")).toBeNull();
  expect(screen.getByText(service + ".webhookUrlHint")).toBeTruthy();
  view.rerender(<Form {...props} showRequired />);
  expect(screen.getByText("required")).toBeTruthy();
  fireEvent.change(screen.getByPlaceholderText(service + ".webhookUrlPlaceholder"), {
    target: { value: "example" },
  });
  expect(props.onChange).toHaveBeenCalledWith({ webhookUrl: "example" });
});
