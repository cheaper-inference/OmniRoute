// @vitest-environment jsdom
import { screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import RelayPage from "@/app/(dashboard)/dashboard/relay/RelayProxyClient";
import { expectReason, fill, mountWithToasts, press } from "../../helpers/refusedRequests";

vi.unmock("next-intl");

const listed = {
  id: "relay-1",
  name: "Existing relay",
  tokenPrefix: "example",
  description: "Test entry",
  enabled: true,
  maxRequestsPerMinute: 60,
  maxRequestsPerDay: 10000,
};

async function submit(response: Response) {
  vi.stubGlobal(
    "fetch",
    vi.fn<typeof fetch>(async (_input: RequestInfo | URL, init?: RequestInit) =>
      init?.method === "POST" ? response : Response.json([listed])
    )
  );
  mountWithToasts(<RelayPage />);
  await screen.findByText(listed.name);
  press("New Relay Token");
  fill(screen.getByLabelText("Name *"), "Example app");
  press("Create Token");
}

it("shows the created value until dismissed and retains the listed prefix", async () => {
  await submit(Response.json({ rawToken: "fixture-value", name: "Example app" }));
  await screen.findByText("fixture-value");
  expect(screen.getByText("Example app").tagName).toBe("STRONG");
  press("Dismiss");
  expect(screen.queryByText("fixture-value")).toBeNull();
  await screen.findByText("example...");
});

it("shows the structured refusal and keeps the entered name", async () => {
  await submit(Response.json({ error: { message: "Invalid relay limit" } }, { status: 400 }));
  await expectReason(/^Invalid relay limit$/);
  expect(screen.getByDisplayValue("Example app")).toBeTruthy();
});
