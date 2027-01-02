// @vitest-environment jsdom
/**
 * A server that has just started can take longer than one request to answer. The login page used to
 * give up after 5 seconds and ask for a password, which a new install does not have yet.
 */
import React, { act } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import en from "../../../src/i18n/messages/en.json";

const messages = en.auth as Record<string, string>;
const translate = (key: string) => messages[key] ?? key;
vi.mock("next-intl", () => ({ useTranslations: () => translate }));
const router = { push: vi.fn() };
vi.mock("next/navigation", () => ({ useRouter: () => router }));

const { default: LoginPage } = await import("../../../src/app/login/page");

const NEW_INSTALL = { requireLogin: true, hasPassword: false, setupComplete: false };
const WITH_PASSWORD = { requireLogin: true, hasPassword: true, setupComplete: true };
// What the server sends when it cannot read its settings: the values are not a real reading.
const UNREADABLE = { ...WITH_PASSWORD, settingsUnavailable: true };

type Answer = { status: number; body?: unknown } | "no answer";
let signals: AbortSignal[] = [];

/** Gives each answer once and then repeats the last one. "no answer" hangs until the page aborts. */
function serverAnswers(...answers: Answer[]) {
  signals = [];
  const fetchMock = vi.fn((_url: string, init: RequestInit) => {
    const signal = init.signal as AbortSignal; // the sign-in request has none
    signals.push(signal);
    const answer = answers.length > 1 ? answers.shift()! : answers[0];
    if (answer !== "no answer") {
      return Promise.resolve(new Response(JSON.stringify(answer.body ?? {}), answer));
    }
    return new Promise<Response>((_resolve, reject) => {
      signal.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
    });
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

const wait = (seconds: number) =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(seconds * 1000);
  });
const passwordField = () => document.querySelector('input[type="password"]');
const notice = () => screen.queryByText(translate("passwordStateUnknown"));

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it("waits for a slow server and then offers the setup wizard", async () => {
  serverAnswers("no answer", "no answer", { status: 200, body: NEW_INSTALL });
  render(<LoginPage />);

  await wait(6);
  expect(passwordField()).toBeNull();
  expect(screen.getAllByText(translate("serverStarting")).length).toBeGreaterThan(0);

  await wait(20);
  expect(screen.getByRole("button", { name: translate("startOnboarding") })).toBeTruthy();
});

it("asks again after a 503 and then shows the usual form", async () => {
  const fetchMock = serverAnswers({ status: 503 }, { status: 200, body: WITH_PASSWORD });
  render(<LoginPage />);

  await wait(0);
  expect(passwordField()).toBeNull();

  await wait(5);
  expect(passwordField()).not.toBeNull();
  expect(notice()).toBeNull();
  expect(fetchMock).toHaveBeenCalledTimes(2);
});

it("stops asking after the limit, shows the form with a notice and lets the user try again", async () => {
  const fetchMock = serverAnswers("no answer");
  render(<LoginPage />);

  await wait(180);
  const asked = fetchMock.mock.calls.length;
  expect(asked).toBeGreaterThan(1);
  expect(passwordField()).not.toBeNull();
  expect(notice()?.closest('[role="alert"]')).toBeTruthy();
  await wait(180);
  expect(fetchMock).toHaveBeenCalledTimes(asked);

  serverAnswers({ status: 200, body: NEW_INSTALL });
  fireEvent.click(screen.getByRole("button", { name: translate("tryAgain") }));
  await wait(0);
  expect(screen.getByRole("button", { name: translate("startOnboarding") })).toBeTruthy();
});

it("cancels the request when the user leaves the page", async () => {
  const fetchMock = serverAnswers("no answer");
  const { unmount } = render(<LoginPage />);

  await wait(1);
  unmount();
  expect(signals[0].aborted).toBe(true);
  await wait(60);
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

it("cancels the pause between two requests when the user leaves the page", async () => {
  const fetchMock = serverAnswers({ status: 503 });
  const { unmount } = render(<LoginPage />);

  await wait(0);
  unmount();
  await wait(60);
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

it("takes a 4xx answer as final, without a notice", async () => {
  const fetchMock = serverAnswers({ status: 404 });
  render(<LoginPage />);

  await wait(60);
  expect(passwordField()).not.toBeNull();
  expect(notice()).toBeNull();
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

it("shows the notice when the server answers but could not read its settings", async () => {
  serverAnswers({ status: 200, body: UNREADABLE }, { status: 200, body: NEW_INSTALL });
  render(<LoginPage />);

  await wait(0);
  expect(passwordField()).not.toBeNull();
  expect(notice()).not.toBeNull();

  fireEvent.click(screen.getByRole("button", { name: translate("tryAgain") }));
  await wait(0);
  expect(screen.getByRole("button", { name: translate("startOnboarding") })).toBeTruthy();
});

it("removes the notice once the server answers a sign-in attempt", async () => {
  const refused = { error: { message: "Invalid password" } };
  serverAnswers(
    { status: 200, body: UNREADABLE },
    { status: 503, body: {} },
    { status: 401, body: refused }
  );
  render(<LoginPage />);
  await wait(0);
  const signIn = async () => {
    fireEvent.change(passwordField()!, { target: { value: "wrong" } });
    fireEvent.submit(passwordField()!.closest("form")!);
    await wait(0);
  };

  await signIn();
  expect(notice()).not.toBeNull();

  await signIn();
  expect(notice()).toBeNull();
  expect(screen.getByText("Invalid password")).toBeTruthy();
});
