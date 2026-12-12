import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";

import { EventChecklist } from "@/app/(dashboard)/dashboard/webhooks/components/shared/EventChecklist";

function WebhookSubscriptions() {
  const [events, setEvents] = useState(["*"]);
  return (
    <>
      <EventChecklist selected={events} onChange={setEvents} />
      <output aria-label="Subscriptions">{JSON.stringify(events)}</output>
    </>
  );
}

describe("EventChecklist", () => {
  it("opts into OAuth refresh failures separately from the wildcard subscription", () => {
    render(<WebhookSubscriptions />);
    const alert = screen.getByRole("checkbox", { name: "token.refresh_failed" });
    const selection = screen.getByLabelText("Subscriptions");

    expect(alert).not.toBeChecked();
    fireEvent.click(alert);
    expect(alert).toBeChecked();
    expect(selection.textContent).toBe('["*","token.refresh_failed"]');

    fireEvent.click(alert);
    expect(alert).not.toBeChecked();
    expect(selection.textContent).toBe('["*"]');
  });

  it("opts into connection auth failures separately from the wildcard subscription", () => {
    render(<WebhookSubscriptions />);
    const alert = screen.getByRole("checkbox", { name: "connection.auth_failed" });
    const selection = screen.getByLabelText("Subscriptions");

    expect(alert).not.toBeChecked();
    fireEvent.click(alert);
    expect(alert).toBeChecked();
    expect(selection.textContent).toBe('["*","connection.auth_failed"]');

    fireEvent.click(screen.getByRole("checkbox", { name: "All events" }));
    expect(alert).toBeChecked();
    expect(selection.textContent).toBe('["*","connection.auth_failed"]');
  });
});
