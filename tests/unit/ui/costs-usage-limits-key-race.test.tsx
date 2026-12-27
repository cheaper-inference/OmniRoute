// @vitest-environment jsdom
// The Costs page keeps the limits card mounted when the selected API key changes. A late answer
// for the previous key used to fill the card, and Save then wrote those limits to the new key.
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { useApiKeyUsageLimits } from "@/app/(dashboard)/dashboard/costs/useApiKeyUsageLimits";
import { ApiKeyUsageLimitCard } from "@/app/(dashboard)/dashboard/costs/components/ApiKeyUsageLimitCard";

const DAILY: Record<string, number> = { A: 5, B: 50 };
let root: Root;
let el: HTMLDivElement;
let calls: Array<{ method: string; key: string; daily?: number; answer: () => void }>;

function limitsOf(id: string) {
  return {
    key: {
      id,
      name: `key ${id}`,
      usageLimitEnabled: true,
      dailyUsageLimitUsd: DAILY[id],
      weeklyUsageLimitUsd: null,
    },
    status: { enabled: true, dailySpentUsd: 0, weeklySpentUsd: 0, weeklyResetAtIso: null },
  };
}

function Limits({ keyId }: { keyId: string | null }) {
  const { payload, loading, save } = useApiKeyUsageLimits(keyId);
  return <ApiKeyUsageLimitCard payload={payload} loading={loading} locale="en" onSave={save} />;
}

const settle = () =>
  act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 5));
  });

async function select(keyId: string | null) {
  await act(async () => root.render(<Limits keyId={keyId} />));
  await settle();
}

/** Answers the oldest request still waiting for this key. */
async function answer(method: string, key: string) {
  const index = calls.findIndex((call) => call.method === method && call.key === key);
  if (index < 0) throw new Error(`no ${method} is waiting for key ${key}`);
  const [call] = calls.splice(index, 1);
  await act(async () => call.answer());
  await settle();
}

const saveButton = () =>
  Array.from(el.querySelectorAll("button")).find((button) =>
    (button.textContent || "").includes("Save quota")
  )!;

beforeEach(() => {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  calls = [];
  globalThis.fetch = vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
    const key = String(input).split("/")[3];
    const method = init?.method ?? "GET";
    const daily = init?.body ? JSON.parse(String(init.body)).dailyUsageLimitUsd : undefined;
    return new Promise<Response>((resolve) => {
      const answerIt = () => resolve(new Response(JSON.stringify(limitsOf(key))));
      calls.push({ method, key, daily, answer: answerIt });
    });
  }) as typeof fetch;
  el = document.body.appendChild(document.createElement("div"));
  root = createRoot(el);
});

afterEach(() => {
  act(() => root.unmount());
  el.remove();
  vi.restoreAllMocks();
});

it("does not offer the previous key's limits while the selected key is loading", async () => {
  await select("A");
  await select("B");
  await answer("GET", "A");
  expect(el.textContent).not.toContain("key A");
  expect(saveButton().disabled).toBe(true);
});

it("saves the selected key's own limits when the previous key answers last", async () => {
  await select("A");
  await select("B");
  await answer("GET", "B");
  await answer("GET", "A");
  expect(el.textContent).toContain("key B");
  await act(async () => saveButton().click());
  expect(calls).toMatchObject([{ method: "PATCH", key: "B", daily: 50 }]);
});

it("keeps the selected key on screen when a save of the previous key ends late", async () => {
  await select("A");
  await answer("GET", "A");
  await act(async () => saveButton().click());
  await select("B");
  await answer("GET", "B");
  await answer("PATCH", "A");
  expect(calls).toEqual([]);
  expect(el.textContent).toContain("key B");
});

it("stops loading when the selection is cleared before the answer", async () => {
  await select("A");
  await select(null);
  await answer("GET", "A");
  expect(el.textContent).not.toContain("key A");
  await select("B");
  await answer("GET", "B");
  expect(saveButton().disabled).toBe(false);
});
