// @vitest-environment jsdom
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { it, expect } from "vitest";
import {
  ActiveChats,
  ReportBody,
} from "../../../src/app/(dashboard)/dashboard/analytics/RolloverReport";
it("reports occupied rollover segments and partial prefix reuse", () => {
  const html = renderToStaticMarkup(
    <ReportBody
      samples={[
        {
          at: 1,
          provider: "local",
          model: "test",
          limit: 1000,
          input: 430,
          reclaimed: 350,
          blocks: 3,
          reason: "archived",
          trigger: 900,
          compacted: false,
          followup: false,
          outcome: "direct",
          ttft: 19,
          prompt: 430,
          cache: 360,
          priorWindow: 400,
          rolloverGroups: [40, 30],
          originalChars: 3000,
        },
      ]}
    />
  );
  expect(html).toContain("70 rollover, 360 active, 570 free");
  expect(html).toContain("90.0%");
  expect(html).toContain("10.0%");
  const root = document.createElement("div");
  root.innerHTML = html;
  const key = root.querySelector('ol[aria-label="Rollover footprints in tokens"]')!;
  expect([...key.children].map((node) => node.textContent?.replace(/\s/g, ""))).toEqual([
    "R1≈40",
    "R2≈30",
  ]);
  const segments = root.querySelectorAll<HTMLElement>("[data-segmented] > div");
  expect([...segments].map((node) => node.style.width)).toEqual(["4%", "3%", "36%"]);
  expect(segments[0].style.backgroundColor).not.toBe(segments[1].style.backgroundColor);
  expect(segments[0].title).toContain("≈40 tokens");
  expect(html).not.toContain("Window details");
  expect(html).toContain("Effective window");
  expect(html).toContain("420 original archived tokens + 360 active + 570 free");
  expect(html).toContain("1.35×");
  for (const value of ["7.0%", "36.0%", "57.0%"]) expect(html).toContain(value);
  expect(html).toContain("70 + 360");
  expect(html).not.toContain(">Free<");
  expect(html).not.toContain(">Rollover<");
});
it("does not show a made-up hit rate for an idle server", () => {
  const html = renderToStaticMarkup(<ReportBody samples={[]} />);
  expect(html).toContain("Waiting for a request");
  expect(html).not.toContain("100.0%");
});

it("keeps ordinary KV measurements independent of archive reports", () => {
  const sample = {
    at: 1,
    provider: "local",
    model: "test",
    limit: 100000,
    input: 56000,
    reclaimed: 0,
    blocks: 0,
    reason: "inactive",
    trigger: 0,
    compacted: false,
    followup: false,
    outcome: "other" as const,
    ttft: 12,
    prompt: 56000,
    cache: 49000,
    priorWindow: 50000,
    newReferences: 0,
  };
  const html = renderToStaticMarkup(
    <ReportBody samples={[{ ...sample, gatewayAttempts: 3, gatewayDelivered: 2 }]} />
  );
  expect(html).toContain("98.0%");
  expect(html).toContain("2.0%");
  expect(html).toContain("7,000");
  expect(html).toContain("66.7% CCR delivery rate");
  expect(html.indexOf("Rollover space")).toBeLessThan(html.indexOf("Active context"));
  expect(html.indexOf("Active context")).toBeLessThan(html.indexOf("Remaining free"));
  expect(html).not.toContain("Retrieval tool missing");
  const history = renderToStaticMarkup(
    <ReportBody
      samples={[
        { ...sample, model: "failed-only", outcome: "failed" },
        { ...sample, model: "pending-only", outcome: "unknown", prompt: null },
        sample,
        { ...sample, at: 2 },
        { ...sample, model: "another", at: 3 },
      ]}
    />
  );
  expect(history).not.toContain("failed-only");
  expect(history).not.toContain("pending-only");
  expect(history.match(/<table/g)).toHaveLength(2);
  expect(history.match(/<tbody/g)).toHaveLength(2);
  expect(history.match(/scope="row"/g)).toHaveLength(3);
  expect(history).toContain("147,000");
  expect(history).not.toContain(">Previous<");
  expect(history).toContain('data-label="Active">56,000</td>');
  expect(history).not.toContain("0 + 56,000");
  expect(history).toContain('aria-label="Measured"');
});

it("keeps simultaneous same-model chats separate and expires idle gauges", () => {
  const now = 2000000;
  const base = {
    at: now,
    provider: "local",
    model: "qwen",
    limit: 1000,
    input: 400,
    reclaimed: 0,
    blocks: 0,
    reason: "gateway-ready",
    trigger: 900,
    compacted: false,
    followup: false,
    outcome: "direct" as const,
    ttft: 2,
    prompt: 400,
    cache: 0,
  };
  const html = renderToStaticMarkup(
    <ActiveChats
      now={now}
      samples={[
        { ...base, chatKey: "aaaa1111", outcome: "unknown", prompt: null },
        { ...base, chatKey: "bbbb2222" },
        { ...base, chatKey: "aaaa1111", at: now - 10, rolloverGroups: [40, 10, 10, 10] },
        { ...base, chatKey: "cccc3333", outcome: "failed" },
        { ...base },
        { ...base, chatKey: "dddd4444", at: now - 900001 },
      ]}
    />
  );
  expect(html.match(/ rollover, /g)).toHaveLength(2);
  expect(html).toContain("70 rollover, 330 active, 600 free");
  expect(html).toContain("0 rollover, 400 active, 600 free");
  expect(html).toContain("4 rollover segments");
  expect(html).toContain("Chat aaaa1111 · In progress");
  expect(html).not.toContain("Chat dddd4444");
  expect(html).not.toContain("Chat cccc3333");
  const root = document.createElement("div");
  root.innerHTML = html;
  expect(root.textContent).not.toContain("How reuse is measured");
  const folds = [...root.querySelectorAll("details")];
  expect(folds).toHaveLength(6);
  for (const scope of ["Chat aaaa1111 · In progress", "Chat bbbb2222", "All chats"]) {
    const section = root.querySelector('section[aria-label="' + scope + '"]')!;
    const [stats, history] = section.querySelectorAll("details");
    expect(stats.parentElement).toBe(history.parentElement);
    expect(stats.querySelector("summary")?.textContent).toContain("Running stats");
    expect(stats.textContent).toContain("CCR retrieval");
    expect(stats.textContent).toContain("Archive compression");
    expect(stats.textContent).toContain("KV cache");
    expect(stats.textContent).not.toContain("Recent windows");
    expect(stats.querySelector("table")).toBeNull();
    expect(history.querySelector("summary")?.textContent).toContain(
      scope === "All chats" ? "All turn history" : "Turn history"
    );
    expect(history.querySelector("table")).toBeTruthy();
    stats.querySelector("summary")!.click();
    expect(folds.filter((d) => d.open)).toEqual([stats]);
    history.querySelector("summary")!.click();
    stats.querySelector("summary")!.click();
    expect(folds.filter((d) => d.open)).toEqual([history]);
    history.querySelector("summary")!.click();
  }
});

it("shows live tags and call-weighted CCR delivery by chat, separate from KV hits", () => {
  const base = {
    at: 100,
    provider: "local",
    model: "qwen",
    limit: 10000,
    input: 5000,
    reclaimed: 0,
    blocks: 27,
    reason: "archived",
    trigger: 9000,
    compacted: false,
    followup: false,
    outcome: "direct" as const,
    ttft: 12,
    prompt: 5000,
    cache: 4999,
    rolloverGroups: [90],
    chatKey: "one",
  };
  const node = document.createElement("div");
  node.innerHTML = renderToStaticMarkup(
    <ActiveChats
      now={110}
      samples={[
        base,
        { ...base, chatKey: "two", gatewayAttempts: 2, gatewayDelivered: 0 },
        { ...base, chatKey: "three" },
        { ...base, chatKey: "four", rolloverGroups: [], blocks: 0 },
        { ...base, at: 98, gatewayAttempts: 3, gatewayDelivered: 2 },
        { ...base, at: 96, gatewayAttempts: 1, gatewayDelivered: 1 },
        { ...base, at: 95, outcome: "failed", gatewayAttempts: 2, gatewayDelivered: 1 },
      ]}
    />
  );
  const chat = (id: string) => node.querySelector('section[aria-label="Chat ' + id + '"]')!;
  expect(chat("one").querySelector('[aria-label="75.0% CCR delivery rate"]')).toBeTruthy();
  const stats = chat("one").querySelector('[aria-label="CCR retrieval"]')!;
  expect([...stats.querySelectorAll("dd")].map((x) => x.textContent)).toEqual(["27", "4", "3"]);
  expect(chat("two").querySelector('[aria-label="0.0% CCR delivery rate"]')).toBeTruthy();
  expect(chat("three").querySelector('[aria-label="No CCR lookups yet"]')).toBeTruthy();
  const global = node.querySelector('section[aria-label="All chats"]')!;
  expect(global.querySelector('[aria-label="50.0% CCR delivery rate"]')).toBeTruthy();
  expect(global.textContent).toContain("Latest tags81");
  expect(node.querySelectorAll('ol[aria-label="Rollover footprints in tokens"]')).toHaveLength(0);
});

it("uses cumulative net savings once across three rollovers and repeated requests", () => {
  const s = {
    at: 500,
    chatKey: "stable",
    model: "model",
    provider: "local",
    limit: 65536,
    input: 46253,
    blocks: 48,
    prompt: 46253,
    trigger: 58522,
    rolloverGroups: [2298, 1742, 2088],
    retainedAtCut: 2495,
    originalChars: 567645,
    referenceChars: 22526,
    newReferences: 0,
    reclaimed: 138031,
    reason: "archived",
    compacted: false,
    followup: false,
    outcome: "direct" as const,
    ttft: 50,
    cache: 0,
  };
  const html = renderToStaticMarkup(
    <ActiveChats
      now={500}
      samples={[
        s,
        { ...s, at: 400, reclaimed: 138030, newReferences: 15 },
        { ...s, at: 300, reclaimed: 91911, rolloverGroups: [2298, 1742], blocks: 33 },
      ]}
    />
  );
  expect(html).toContain("203,566");
  expect(html).toContain("≈144,158</strong>");
  expect(html).toContain("≈2,495</dd>");
  expect(html).not.toContain("\u2248138,030 saved");
  expect(html).toContain("3.11×");
  expect(html).toContain("144,158 original archived tokens + 40,125 active + 19,283 free");
  const before = renderToStaticMarkup(
    <ReportBody samples={[{ ...s, blocks: 0, rolloverGroups: [], reclaimed: 0 }]} />
  );
  expect(before).toContain("1.00×");
  expect(before).not.toContain("Window details");
});

it("shows a zero-hit rollover as a reread in bars, history and weighted reuse", () => {
  const sample = {
    at: 2,
    provider: "local",
    model: "test",
    limit: 65536,
    input: 22040,
    reclaimed: 30000,
    blocks: 75,
    reason: "archived",
    trigger: 58522,
    compacted: false,
    followup: false,
    outcome: "direct" as const,
    ttft: 9721,
    prompt: 22040,
    cache: 0,
    priorWindow: null,
    newReferences: 12,
  };
  const root = document.createElement("div");
  root.innerHTML = renderToStaticMarkup(
    <ReportBody
      samples={[
        sample,
        { ...sample, at: 1, newReferences: 0, priorWindow: 22040, prompt: 23000, cache: 22040 },
      ]}
    />
  );
  expect(root.textContent).toContain("50.0%Weighted reuse");
  expect(root.textContent).toContain("Tokens reread22,040");
  expect(root.textContent).not.toContain("Recent windows");
  const row = root.querySelector("tbody tr")!;
  expect(row.querySelector('[data-label="Reread"]')?.textContent).toBe("22,040100.0%");
  expect(row.querySelector('[data-label="New"]')?.textContent).toBe("\u2014");
});

it("weights compression by footprint and counts each identified chat only once", () => {
  const base = {
    at: 10,
    chatKey: "a",
    provider: "local",
    model: "qwen",
    limit: 1000,
    input: 500,
    blocks: 3,
    prompt: 500,
    trigger: 900,
    rolloverGroups: [20],
    retainedAtCut: 10,
    reclaimed: 380,
    reason: "archived",
    compacted: false,
    followup: false,
    outcome: "direct" as const,
    ttft: 0,
    cache: 100,
  };
  const root = document.createElement("div");
  root.innerHTML = renderToStaticMarkup(
    <ActiveChats
      now={12}
      samples={[
        { ...base, at: 12, chatKey: "b", followup: true, reclaimed: 9000 },
        { ...base, at: 11, chatKey: "b", rolloverGroups: [80], reclaimed: 720, retainedAtCut: 30 },
        base,
        { ...base, at: 9, reclaimed: 999 },
        { ...base, at: 8, chatKey: undefined, reclaimed: 7000 },
      ]}
    />
  );
  const global = root.querySelector('section[aria-label="All chats"]')!;
  const archive = global.querySelector('section[aria-label="Archive compression"]')!;
  expect(archive.textContent).toContain("≈1,200Original tokens stored");
  expect(archive.textContent).toContain("Compression12.0×");
  expect(archive.textContent).toContain("Space saved91.7%");
  expect(archive.textContent).toContain("Rollover footprint≈100");
  expect(global.textContent).toContain("Latest tags6");
  expect(root.querySelector('section[aria-label="Chat a"]')!.textContent).toContain(
    "Compression20.0×"
  );
});

it.each([
  [10000, 1, "1"],
  [128000, 3, "≈18"],
] as const)("only shows the goal count beside the model at %i", (limit, count, max) => {
  const html = renderToStaticMarkup(
    <ReportBody
      samples={[
        {
          at: 1,
          provider: "llama-cpp",
          model: "test",
          limit,
          input: 6000,
          reclaimed: 0,
          blocks: 0,
          reason: "gateway-ready",
          trigger: 9000,
          compacted: false,
          followup: false,
          outcome: "direct",
          ttft: 1,
          prompt: 6000,
          cache: 100,
          goalCount: count,
          goalMax: limit >= 128000 ? 18 : 1,
        },
      ]}
    />
  );
  const root = document.createElement("div");
  root.innerHTML = html;
  expect(
    Array.from(root.querySelectorAll("h3")).some(
      (h) => h.textContent === "testGoals: " + count + " / " + max
    )
  ).toBe(true);
  expect(html).not.toContain("Working context");
  if (limit === 10000) expect(html).toContain("6,000 active, 4,000 free");
});
