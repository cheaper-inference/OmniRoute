// @vitest-environment jsdom
//
// Two screens that said nothing, or the wrong thing, when the server refused. The Relay page
// announced a token as deleted while it was still valid. The parameter filter of a provider called a
// function the notification store does not have, so neither its successes nor its failures were shown.
import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import ProviderParamFilterSection from "@/app/(dashboard)/dashboard/providers/[id]/components/ProviderParamFilterSection";
import RelayPage from "@/app/(dashboard)/dashboard/relay/RelayProxyClient";
import { useNotificationStore } from "@/store/notificationStore";
import {
  type Handler,
  expectReason,
  fill,
  mountWithToasts,
  press,
  pressOnceShown,
  serve,
  serverStopping,
  sessionEnded,
} from "../../helpers/refusedRequests";

vi.setConfig({ testTimeout: 60_000 });
vi.unmock("next-intl");

const relayToken = await import("@/app/api/relay/tokens/[id]/route");
const paramFilters = await import("@/app/api/providers/[id]/param-filters/route");
const { getParamFilterConfig } = await import("@/lib/db/paramFilters");

const requestsTo = (url: string, method = "GET") =>
  vi
    .mocked(fetch)
    .mock.calls.filter(
      ([input, init]) => String(input) === url && (init?.method ?? "GET") === method
    );

const TOKENS = "/api/relay/tokens";
const TOKEN = `${TOKENS}/token-1`;
const tokens = [
  {
    id: "token-1",
    name: "partner-app",
    tokenPrefix: "relay_abc",
    description: "",
    maxRequestsPerMinute: 60,
    maxRequestsPerDay: 10000,
    enabled: true,
    createdAt: 1,
  },
];

async function deleteToken(): Promise<void> {
  await pressOnceShown("Delete");
  const dialog = await screen.findByRole("alertdialog");
  const buttons = within(dialog).getAllByRole("button");
  fireEvent.click(buttons[buttons.length - 1]);
}

it("a relay token the server refused to delete is not announced as deleted", async () => {
  serve("DELETE", TOKEN, sessionEnded, tokens);
  mountWithToasts(<RelayPage />);
  await deleteToken();

  await expectReason(/^Authentication required$/);
  expect(screen.getByText("Failed to delete token")).toBeTruthy();
  expect(screen.queryByText("Token deleted")).toBeNull();
  // The list was not read again: the same refusal would have emptied it.
  expect(screen.getByText("partner-app")).toBeTruthy();
  expect(requestsTo(TOKENS)).toHaveLength(1);
});

it("a relay token that was deleted is announced and the list is read again", async () => {
  serve(
    "DELETE",
    TOKEN,
    (request) => relayToken.DELETE(request, { params: Promise.resolve({ id: "token-1" }) }),
    tokens
  );
  mountWithToasts(<RelayPage />);
  await deleteToken();

  await expectReason(/^Token deleted$/);
  await waitFor(() => expect(requestsTo(TOKENS)).toHaveLength(2));
});

it("a relay token the server refused to disable says so", async () => {
  serve("PATCH", TOKEN, serverStopping, tokens);
  mountWithToasts(<RelayPage />);
  await pressOnceShown("Disable");

  await expectReason(/^Server is shutting down$/);
  expect(screen.getByText("Failed to toggle token")).toBeTruthy();
});

const FILTERS = "/api/providers/nvidia/param-filters";
const params = { params: Promise.resolve({ id: "nvidia" }) };
const stored = { block: ["reasoning"], allow: [], autoLearn: false };
const blocked = () => screen.findByLabelText<HTMLInputElement>("Blocked parameters");

it("a saved parameter filter says so and keeps what was typed", async () => {
  serve("PUT", FILTERS, (request) => paramFilters.PUT(request, params), stored);
  mountWithToasts(<ProviderParamFilterSection providerId="nvidia" />);
  fill(await blocked(), "thinking");
  press("Save Changes");

  await expectReason(/^Param filter config saved$/);
  expect((await blocked()).value).toBe("thinking");
  // Read when it opened and once more to save. The notice does not load the form again.
  expect(requestsTo(FILTERS)).toHaveLength(2);
});

it("saving the filter of a provider keeps the filters of its models", async () => {
  const config = { ...stored };
  serve("PUT", FILTERS, (request) => paramFilters.PUT(request, params), config);
  mountWithToasts(<ProviderParamFilterSection providerId="nvidia" />);
  fill(await blocked(), "thinking");
  // A refused request teaches one while the page is open.
  const models = { "model-a": { block: ["top_k"] } };
  Object.assign(config, { models });
  press("Save Changes");

  await expectReason(/^Param filter config saved$/);
  expect(getParamFilterConfig("nvidia")).toEqual({ ...stored, block: ["thinking"], models });
});

it("a parameter filter the server refused to save says why", async () => {
  serve("PUT", FILTERS, serverStopping, stored);
  mountWithToasts(<ProviderParamFilterSection providerId="nvidia" />);
  fill(await blocked(), "thinking");
  press("Save Changes");

  await expectReason(/^Failed to save param filter config: Server is shutting down$/);
});

it("a parameter filter reset to the defaults says so", async () => {
  serve("DELETE", FILTERS, (request) => paramFilters.DELETE(request, params), stored);
  mountWithToasts(<ProviderParamFilterSection providerId="nvidia" />);
  await blocked();
  press("Reset to Default");

  await expectReason(/^Param filter config reset to defaults$/);
});

it("a parameter filter that could not be read says why, once", async () => {
  serve("GET", FILTERS, sessionEnded);
  mountWithToasts(<ProviderParamFilterSection providerId="nvidia" />);

  await expectReason(/^Failed to load param filter config: Authentication required$/);
  await new Promise((done) => setTimeout(done, 50));
  expect(requestsTo(FILTERS)).toHaveLength(1);
});

// The form would open empty, and saving it would replace the stored filters with what is on it.
it.each<[string, Handler, RegExp]>([
  ["the server refused", sessionEnded, /: Authentication required$/],
  ["nobody answered", () => Promise.reject(new TypeError("Failed to fetch")), /: Failed to fetch$/],
])("a parameter filter that could not be read cannot be saved over: %s", async (_, answer, why) => {
  serve("GET", FILTERS, answer);
  mountWithToasts(<ProviderParamFilterSection providerId="nvidia" />);

  await expectReason(why);
  expect(screen.queryByLabelText("Blocked parameters")).toBeNull();
  expect(screen.queryByRole("button", { name: "Save Changes" })).toBeNull();
});

it("a notice from another part of the page does not undo what was typed in the filter", async () => {
  serve("PUT", FILTERS, serverStopping, stored);
  mountWithToasts(<ProviderParamFilterSection providerId="nvidia" />);
  fill(await blocked(), "thinking");
  useNotificationStore.getState().info("Backup finished");

  await expectReason(/^Backup finished$/);
  await new Promise((done) => setTimeout(done, 50));
  expect((await blocked()).value).toBe("thinking");
});
