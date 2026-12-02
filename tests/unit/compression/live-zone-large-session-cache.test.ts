import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { afterEach, beforeEach, it } from "node:test";

import {
  applyLiveZoneCompression,
  getLiveZoneCacheStats,
  resetLiveZoneCache,
} from "../../../open-sse/services/compression/liveZone.ts";
import type { CompressionResult } from "../../../open-sse/services/compression/types.ts";

type Message = { role: string; content: unknown; tool_call_id?: string };

const MIB = 1024 * 1024;
const options = {
  principalId: "test-principal",
  sessionId: "test-session",
  variant: { mode: "stacked" },
};

function result(body: Record<string, unknown>): CompressionResult {
  return { body, compressed: true, stats: null };
}

function messagePrefixHash(run: CompressionResult, length: number): string {
  const messages = run.body.messages as Message[];
  return createHash("sha256")
    .update(JSON.stringify(messages.slice(0, length)))
    .digest("hex");
}

beforeEach(resetLiveZoneCache);
afterEach(resetLiveZoneCache);

for (const preserveRawPrefixOnMiss of [false, true]) {
  it(`reuses the transformed prefix above 2 MiB with raw-prefix protection ${preserveRawPrefixOnMiss}`, async () => {
    const mode = { ...options, preserveRawPrefixOnMiss };
    const messages: Message[] = [
      { role: "user", content: "x".repeat(Math.floor(2.4 * MIB)) },
      { role: "tool", tool_call_id: "first", content: "first raw output" },
      { role: "assistant", content: "Continue" },
    ];
    assert.ok(Buffer.byteLength(JSON.stringify(messages)) > 2 * MIB);

    let runs = 0;
    const compress = async (body: Record<string, unknown>) => {
      const run = ++runs;
      return result({
        ...body,
        messages: (body.messages as Message[]).map((message) =>
          message.role === "tool" ? { ...message, content: `compressed:${run}` } : message
        ),
      });
    };

    const first = await applyLiveZoneCompression({ messages }, mode, compress);
    assert.equal(
      (first.body.messages as Message[])[1].content,
      preserveRawPrefixOnMiss ? "first raw output" : "compressed:1"
    );
    const secondRequest = {
      messages: [...messages, { role: "tool", tool_call_id: "second", content: "next output" }],
    };
    const second = await applyLiveZoneCompression(secondRequest, mode, compress);
    assert.equal(second.stats?.liveZone?.cacheHit, true);
    assert.equal(
      messagePrefixHash(second, messages.length),
      messagePrefixHash(first, messages.length)
    );
    assert.equal((second.body.messages as Message[])[3].content, `compressed:${runs}`);
    assert.equal(secondRequest.messages[3].content, "next output");

    const third = await applyLiveZoneCompression(secondRequest, mode, compress);
    assert.equal(third.stats?.liveZone?.cacheHit, true);
    assert.equal(messagePrefixHash(third, 4), messagePrefixHash(second, 4));
    assert.ok(getLiveZoneCacheStats().bytes < MIB / 100, "retain patches rather than raw copies");
  });
}

it("accounts for replacement and evicts the least recently used large entry", async () => {
  const payload = "é".repeat((15 * MIB) / 4);
  const seed = { messages: [{ role: "tool", content: "seed" }] };
  const edit = { messages: [{ role: "tool", content: "edit" }] };
  const compress = async (body: Record<string, unknown>) =>
    result({
      messages: [{ role: "tool", content: body === edit ? payload + "é" : payload }],
    });
  const session = (index: number) => ({ ...options, sessionId: `session-${index}` });

  await applyLiveZoneCompression(seed, session(0), compress);
  const entryBytes = getLiveZoneCacheStats().bytes;
  assert.ok(entryBytes > 7 * MIB && entryBytes < 8 * MIB);
  for (let index = 1; index < 8; index++) {
    await applyLiveZoneCompression(seed, session(index), compress);
  }
  assert.deepEqual(getLiveZoneCacheStats(), { entries: 8, bytes: 8 * entryBytes });

  assert.equal(
    (await applyLiveZoneCompression(seed, session(0), compress)).stats?.liveZone?.cacheHit,
    true
  );
  const refreshedBytes = getLiveZoneCacheStats().bytes;
  await applyLiveZoneCompression(seed, session(8), compress);
  assert.deepEqual(getLiveZoneCacheStats(), { entries: 8, bytes: refreshedBytes });

  await applyLiveZoneCompression(edit, session(2), compress);
  assert.deepEqual(getLiveZoneCacheStats(), { entries: 8, bytes: refreshedBytes + 2 });
  assert.equal(
    (await applyLiveZoneCompression(seed, session(0), compress)).stats?.liveZone?.cacheHit,
    true
  );
  assert.equal(
    (await applyLiveZoneCompression(seed, session(1), compress)).stats?.liveZone,
    undefined
  );
  assert.ok(getLiveZoneCacheStats().bytes <= 64 * MIB);
});

const marker = { type: "ephemeral" };
const delayedMarker = { type: "ephemeral", ttl: "1h" };

it("keeps the frozen text block when an older user message collapses to a string", async () => {
  const text = "hello ".repeat(20_000);
  const compress = async (body: Record<string, unknown>) => result(body);
  const before = {
    messages: [{ role: "user", content: [{ text, type: "text", cache_control: marker }] }],
  };
  const after = { messages: [{ role: "user", content: text }] };
  await applyLiveZoneCompression(before, options, compress);
  const replay = await applyLiveZoneCompression(after, options, compress);

  assert.equal(replay.stats?.liveZone?.cacheHit, true);
  assert.equal(
    JSON.stringify(replay.body.messages),
    JSON.stringify([{ role: "user", content: [{ text, type: "text" }] }])
  );
  assert.ok(getLiveZoneCacheStats().bytes < 1024, "a frozen shape must not duplicate its text");
  assert.deepEqual(after, { messages: [{ role: "user", content: text }] });
});

it("wraps the previously compressed string to carry the current text block's marker", async () => {
  let runs = 0;
  const compress = async (body: Record<string, unknown>) => {
    runs++;
    const [message] = body.messages as Message[];
    return result({ ...body, messages: [{ ...message, content: "compressed hello" }] });
  };
  await applyLiveZoneCompression(
    { messages: [{ role: "user", content: "hello" }] },
    options,
    compress
  );
  const currentBlock = { type: "text", text: "hello", cache_control: delayedMarker };
  const after = { messages: [{ role: "user", content: [currentBlock] }] };
  const original = structuredClone(after);
  const replay = await applyLiveZoneCompression(after, options, compress);

  assert.equal(runs, 1);
  assert.equal(replay.stats?.liveZone?.cacheHit, true);
  assert.deepEqual(replay.body.messages, [
    {
      role: "user",
      content: [{ type: "text", text: "compressed hello", cache_control: delayedMarker }],
    },
  ]);
  const [message] = replay.body.messages as Array<{ content: (typeof currentBlock)[] }>;
  assert.notEqual(message.content[0].cache_control, currentBlock.cache_control);
  assert.deepEqual(after, original);
});

const textBlock = { type: "text", text: "hello" };
for (const { label, before, after } of [
  { label: "a character changes as an array collapses", before: [textBlock], after: "hell0" },
  {
    label: "a character changes as a string is wrapped",
    before: "hello",
    after: [{ ...textBlock, text: "hell0" }],
  },
  {
    label: "a text block has citation metadata",
    before: "hello",
    after: [{ ...textBlock, citations: [] }],
  },
  {
    label: "an array contains multiple text blocks",
    before: "hello",
    after: [textBlock, textBlock],
  },
  {
    label: "the block is a tool result",
    before: "hello",
    after: [{ type: "tool_result", content: "hello", tool_use_id: "call" }],
  },
]) {
  it(`misses when ${label}`, async () => {
    const compress = async (body: Record<string, unknown>) => result(body);
    await applyLiveZoneCompression(
      { messages: [{ role: "user", content: before }] },
      options,
      compress
    );
    const replay = await applyLiveZoneCompression(
      { messages: [{ role: "user", content: after }] },
      options,
      compress
    );
    assert.equal(replay.stats?.liveZone, undefined);
  });
}

const MINUTE = 60_000;
const hourlyRequests = [
  { label: "the request", fields: { cache_control: delayedMarker } },
  {
    label: "a message",
    fields: { messages: [{ role: "user", content: "hello", cache_control: delayedMarker }] },
  },
  {
    label: "a message block",
    fields: {
      messages: [{ role: "user", content: [{ ...textBlock, cache_control: delayedMarker }] }],
    },
  },
  { label: "a system block", fields: { system: [{ ...textBlock, cache_control: delayedMarker }] } },
  {
    label: "a tool definition",
    fields: { tools: [{ name: "read", cache_control: delayedMarker }] },
  },
];

for (const { label, fields } of hourlyRequests) {
  it(`uses a 60-minute TTL for an explicit hourly marker on ${label}`, async (t) => {
    t.mock.timers.enable({ apis: ["Date"], now: 0 });
    const body = { messages: [{ role: "user", content: "hello" }], ...fields };
    const compress = async (input: Record<string, unknown>) => result(input);
    const mode = { ...options, ttlMinutes: 5 };
    await applyLiveZoneCompression(body, mode, compress);

    t.mock.timers.tick(6 * MINUTE);
    const warm = await applyLiveZoneCompression(body, mode, compress);
    assert.equal(warm.stats?.liveZone?.cacheHit, true);

    t.mock.timers.tick(60 * MINUTE);
    const expired = await applyLiveZoneCompression(body, mode, compress);
    assert.equal(expired.stats?.liveZone, undefined);
  });
}

for (const preserveRawPrefixOnMiss of [false, true]) {
  it(`keeps the hourly deadline through unmarked replays with raw-prefix protection ${preserveRawPrefixOnMiss}`, async (t) => {
    t.mock.timers.enable({ apis: ["Date"], now: 0 });
    const compress = async (body: Record<string, unknown>) => result(body);
    const mode = { ...options, preserveRawPrefixOnMiss, ttlMinutes: 5 };
    const marked = {
      messages: [{ role: "user", content: [{ ...textBlock, cache_control: delayedMarker }] }],
    };
    const unmarked = { messages: [{ role: "user", content: "hello" }] };
    await applyLiveZoneCompression(marked, mode, compress);

    t.mock.timers.tick(6 * MINUTE);
    const firstReplay = await applyLiveZoneCompression(unmarked, mode, compress);
    assert.equal(firstReplay.stats?.liveZone?.cacheHit, true);

    t.mock.timers.tick(24 * MINUTE);
    const secondReplay = await applyLiveZoneCompression(unmarked, mode, compress);
    assert.equal(secondReplay.stats?.liveZone?.cacheHit, true);

    t.mock.timers.tick(30 * MINUTE);
    const expired = await applyLiveZoneCompression(unmarked, mode, compress);
    assert.equal(expired.stats?.liveZone, undefined);
  });
}

it("keeps the default five-minute TTL without an explicit hourly marker", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: 0 });
  const body = {
    messages: [{ role: "user", content: [{ ...textBlock, cache_control: marker }] }],
    tools: [{ name: "read", input_schema: { properties: { cache_control: delayedMarker } } }],
  };
  const compress = async (input: Record<string, unknown>) => result(input);
  await applyLiveZoneCompression(body, options, compress);
  t.mock.timers.tick(5 * MINUTE);
  const expired = await applyLiveZoneCompression(body, options, compress);
  assert.equal(expired.stats?.liveZone, undefined);
});

function markerRequest(moved: boolean) {
  const oldMarker = moved ? {} : { cache_control: marker };
  const newMarker = moved ? { cache_control: delayedMarker } : {};
  return {
    system: [
      { type: "text", text: "System 1", ...oldMarker },
      { type: "text", text: "System 2", ...newMarker },
    ],
    tools: [
      { name: "read", description: "Read", ...oldMarker },
      { name: "write", description: "Write", ...newMarker },
    ],
    messages: [
      { role: "user", content: "Start", ...oldMarker },
      {
        role: "assistant",
        content: [
          { type: "text", text: "First", ...oldMarker },
          { type: "text", text: "Second", ...newMarker },
        ],
        ...newMarker,
      },
    ],
  };
}

function markerOptions(body: ReturnType<typeof markerRequest>) {
  return {
    ...options,
    variant: { ...options.variant, cachePrefix: { system: body.system, tools: body.tools } },
  };
}

it("replays changed prefix content with current message, system, and tool markers", async () => {
  let runs = 0;
  const compress = async (body: Record<string, unknown>) => {
    runs++;
    const { messages, system, tools } = body as ReturnType<typeof markerRequest>;
    const assistant = messages[1];
    return result({
      ...body,
      messages: [
        { ...messages[0], content: "Compressed user" },
        {
          ...assistant,
          content: [
            { type: "text", text: "Compressed assistant" },
            { type: "text", text: "Second" },
          ],
        },
      ],
      system: [
        { ...system[0], text: "Compressed system" },
        system[1],
        { type: "text", text: "Appended instruction" },
      ],
      tools: [{ ...tools[0], description: "Compressed tool" }, tools[1]],
    });
  };

  const first = markerRequest(false);
  await applyLiveZoneCompression(first, markerOptions(first), compress);
  const next = markerRequest(true);
  const original = structuredClone(next);
  const replay = await applyLiveZoneCompression(next, markerOptions(next), compress);

  assert.equal(runs, 1);
  assert.equal(replay.stats?.liveZone?.cacheHit, true);
  assert.deepEqual(replay.body, {
    messages: [
      { ...next.messages[0], content: "Compressed user" },
      {
        ...next.messages[1],
        content: [
          { type: "text", text: "Compressed assistant" },
          { type: "text", text: "Second", cache_control: delayedMarker },
        ],
      },
    ],
    system: [
      { ...next.system[0], text: "Compressed system" },
      next.system[1],
      { type: "text", text: "Appended instruction" },
    ],
    tools: [{ ...next.tools[0], description: "Compressed tool" }, next.tools[1]],
  });
  assert.deepEqual(next, original);
});

for (const change of [
  "system text",
  "tool description",
  "schema property",
  "variant schema property",
] as const) {
  it(`misses after a change to ${change}`, async () => {
    let runs = 0;
    const compress = async (body: Record<string, unknown>) => {
      runs++;
      return result(body);
    };
    const definition = (description: string, schemaType: string) => ({
      name: "read",
      description,
      input_schema: { type: "object", properties: { cache_control: { type: schemaType } } },
    });
    const first = {
      ...markerRequest(false),
      tools: [definition("Read", "string")],
    };
    const next = {
      ...first,
      system: change === "system text" ? [{ type: "text", text: "Edited" }] : first.system,
      tools: [
        definition(
          change === "tool description" ? "Edited" : "Read",
          change === "schema property" ? "number" : "string"
        ),
      ],
    };
    const nextVariant =
      change === "variant schema property"
        ? {
            ...options.variant,
            cachePrefix: { system: next.system, tools: [definition("Read", "number")] },
          }
        : markerOptions(next).variant;
    await applyLiveZoneCompression(first, markerOptions(first), compress);
    const replay = await applyLiveZoneCompression(
      next,
      { ...options, variant: nextVariant },
      compress
    );
    assert.equal(runs, 2);
    assert.equal(replay.stats?.liveZone, undefined);
    assert.deepEqual(replay.body, next);
  });
}
