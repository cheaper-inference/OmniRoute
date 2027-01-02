import assert from "node:assert/strict";
import { test } from "node:test";
import { getEventListeners } from "node:events";
import {
  CredentialProtectionFailure,
  isCredentialProtectionFailure,
} from "../../open-sse/utils/credentialProtectionTypes.ts";

import { protectCredentialContent } from "../../open-sse/utils/credentialStructuredScanner.ts";
import {
  CredentialScanBudget,
  scheduleCredentialScan,
} from "../../open-sse/utils/credentialScanScheduler.ts";
import {
  CredentialDetections,
  findCredentialSpans,
} from "../../open-sse/utils/credentialTextScanner.ts";
import { CREDENTIAL_PATTERNS } from "../../open-sse/utils/credentialPatterns.ts";

const options = { signal: null, carrier: "tool-data" } as const;
const MiB = 1024 * 1024;
const fixedFailure = {
  name: "CredentialProtectionFailure",
  code: "credential_redaction_failed",
  message: "Credential protection could not complete",
};

for (const resource of ["work", "allocation", "deadline"] as const) {
  test(`budget exhaustion ${resource} returns no partial result`, async (t) => {
    let reached = false;
    if (resource === "work") {
      const step = CredentialScanBudget.prototype.step;
      t.mock.method(
        CredentialScanBudget.prototype,
        "step",
        function (this: CredentialScanBudget, units = 1) {
          if (!reached) {
            reached = true;
            return step.call(this, 128 * (this.textUnits + this.slots + 1) + 1);
          }
          return step.call(this, units);
        }
      );
    } else if (resource === "allocation") {
      const allocate = CredentialScanBudget.prototype.allocate;
      t.mock.method(
        CredentialScanBudget.prototype,
        "allocate",
        function (this: CredentialScanBudget, slots: number) {
          if (!reached) {
            reached = true;
            return allocate.call(this, 4 * this.textUnits + 16 * this.slots + 65537);
          }
          return allocate.call(this, slots);
        }
      );
    } else {
      // The ceiling is time this scan spent running, so the injection charges it rather than
      // moving the clock: a wall-clock jump would also bill queue wait.
      const charge = CredentialScanBudget.prototype.charge;
      t.mock.method(
        CredentialScanBudget.prototype,
        "charge",
        function (this: CredentialScanBudget, milliseconds: number) {
          reached = true;
          return charge.call(this, milliseconds + 60000);
        }
      );
    }
    const source = { text: "safe context", password: "synthetic-value-tail" };
    await assert.rejects(protectCredentialContent(source, options), fixedFailure);
    assert.equal(reached, true);
    assert.equal(source.password, "synthetic-value-tail");
    t.mock.restoreAll();
    assert.deepEqual((await protectCredentialContent(source, options)).value, {
      text: "safe context",
      password: "[REDACTED:secret]",
    });
  });
}

test("plain text is charged without checking each character in every scan", () => {
  const text = "useful nonsecret context ".repeat(4096);
  const budget = new CredentialScanBudget();
  budget.text(text.length);
  let calls = 0;
  let charged = 0;
  const step = budget.step.bind(budget);
  budget.step = (units = 1) => {
    calls++;
    charged += units;
    return step(units);
  };
  const cursor = findCredentialSpans(text, budget);
  let result = cursor.next();
  let yields = 0;
  while (!result.done) {
    yields++;
    result = cursor.next();
  }
  assert.deepEqual(result.value, []);
  // Both the assignment and signature passes must charge for the full input.
  assert.ok(charged >= 2 * text.length);
  assert.ok(yields >= 2 * Math.floor(text.length / 4096) - 1);
  // The assignment pass may still visit every character, but the signature pass can skip prose.
  assert.ok(calls < text.length * 1.1, `${calls} work checks for ${text.length} characters`);
});

test("labels, header separators and provider prefixes may cross a prose block", async () => {
  const prose = "ordinary context ".repeat(300).slice(0, 4093);
  const value = "a".repeat(28);
  const token = "sk-proj-" + value;
  for (const [prefix, replacement] of [
    ["myPassword'" + " ".repeat(8200) + ": ", "[REDACTED:secret]"],
    ["AUTHORIZATION" + " ".repeat(8200) + ": Bearer ", "[REDACTED:auth_header]"],
  ]) {
    const input = prose + prefix + value;
    assert.equal(
      (await protectCredentialContent(input, options)).value,
      prose + prefix + replacement
    );
  }
  // A PEM prefix can contain the last space in the block. It must be seen in full.
  const lead = prose.slice(0, 4082);
  const pem = "-----BEGIN " + "RSA PRIVATE KEY-----\nabc\n-----END " + "RSA PRIVATE KEY-----";
  assert.equal(
    (await protectCredentialContent(lead + pem, options)).value,
    lead + "[REDACTED:private_key]"
  );
  const input = prose + token + " end " + token;
  const expected = prose + "[REDACTED:openai] end [REDACTED:openai]";
  assert.equal((await protectCredentialContent(input, options)).value, expected);
});

test("detector dispatch budget accepts its ceiling and rejects the next dispatch", () => {
  const budget = new CredentialScanBudget();
  const limit = 8 * CREDENTIAL_PATTERNS.length;
  for (let i = 0; i < limit; i++) budget.dispatch();
  assert.throws(() => budget.dispatch(), fixedFailure);
});

test("detection counts saturate independently at the fixed ceiling", () => {
  const independent = new CredentialDetections();
  independent.add("secret", 600000);
  independent.add("openai_proj", 600000);
  assert.equal(independent.saturated, false);
  assert.deepEqual(independent.entries(), [
    { type: "openai_proj", count: 600000 },
    { type: "secret", count: 600000 },
  ]);
  const counts = new CredentialDetections();
  counts.add("secret", 1000000);
  assert.equal(counts.saturated, false);
  counts.add("secret");
  counts.add("openai_proj", 2);
  assert.equal(counts.saturated, true);
  assert.deepEqual(counts.entries(), [
    { type: "openai_proj", count: 2 },
    { type: "secret", count: 1000000 },
  ]);
});

test("scan results propagate saturated detection state", async (t) => {
  const add = CredentialDetections.prototype.add;
  t.mock.method(
    CredentialDetections.prototype,
    "add",
    function (
      this: CredentialDetections,
      ...[type, count = 1]: Parameters<CredentialDetections["add"]>
    ) {
      add.call(this, type, 1000000);
      add.call(this, type, count);
    }
  );
  const result = await protectCredentialContent({ password: "x" }, options);
  assert.deepEqual(result.value, { password: "[REDACTED:secret]" });
  assert.deepEqual(result.detections, [{ type: "secret", count: 1000000 }]);
  assert.equal(result.countsSaturated, true);
});

test("separate module instances share one round-robin scheduler", async (t) => {
  const bundleUrl = new URL("../../open-sse/utils/credentialScanScheduler.ts", import.meta.url);
  bundleUrl.searchParams.set("instance", "independent-bundle");
  const alternate: typeof import("../../open-sse/utils/credentialScanScheduler.ts") = await import(
    bundleUrl.href
  );
  const sequence: string[] = [];
  const firstResult = Object.freeze({
    value: "first",
    modified: false,
    detections: [],
    countsSaturated: false,
  });
  const secondResult = Object.freeze({
    value: "second",
    modified: false,
    detections: [],
    countsSaturated: false,
  });
  function* cursor(result: typeof firstResult | typeof secondResult) {
    const id = result.value;
    sequence.push(`${id}:start`);
    yield;
    sequence.push(`${id}:end`);
    return result;
  }
  const immediate = globalThis.setImmediate;
  let pumps = 0;
  t.mock.method(globalThis, "setImmediate", (...args: Parameters<typeof setImmediate>) => {
    pumps++;
    return immediate(...args);
  });
  const first = scheduleCredentialScan(cursor(firstResult), null);
  const second = alternate.scheduleCredentialScan(cursor(secondResult), null);
  assert.equal(pumps, 1);
  t.mock.restoreAll();
  assert.deepEqual(await Promise.all([first, second]), [firstResult, secondResult]);
  assert.deepEqual(sequence, ["first:start", "second:start", "first:end", "second:end"]);
});

test("failure identity survives independent types-module evaluation", async () => {
  const url = new URL("../../open-sse/utils/credentialProtectionTypes.ts", import.meta.url);
  url.searchParams.set("instance", "independent-types");
  const other: typeof import("../../open-sse/utils/credentialProtectionTypes.ts") = await import(
    url.href
  );
  assert.notEqual(other.CredentialProtectionFailure, CredentialProtectionFailure);
  assert.equal(isCredentialProtectionFailure(new other.CredentialProtectionFailure()), true);
  assert.equal(other.isCredentialProtectionFailure(new CredentialProtectionFailure()), true);
  function* failingCursor(): Generator<void, never, void> {
    yield;
    throw new other.CredentialProtectionFailure();
  }
  await assert.rejects(scheduleCredentialScan(failingCursor(), null), (error: unknown) => {
    assert.equal(isCredentialProtectionFailure(error), true);
    assert.equal(other.isCredentialProtectionFailure(error), true);
    return true;
  });
  for (const input of [
    null,
    {},
    new Error("ordinary"),
    { ...fixedFailure },
    new DOMException("Aborted", "AbortError"),
  ]) {
    assert.equal(isCredentialProtectionFailure(input), false);
  }
});

test("pre-aborted scans never enter the queue or dispatch a cursor", async (t) => {
  const controller = new AbortController();
  const reason = new DOMException("Aborted", "AbortError");
  controller.abort(reason);
  let dispatched = 0;
  const immediate = globalThis.setImmediate;
  t.mock.method(globalThis, "setImmediate", (...args: Parameters<typeof setImmediate>) => {
    dispatched++;
    return immediate(...args);
  });
  await assert.rejects(
    protectCredentialContent({ password: "x" }, { ...options, signal: controller.signal }),
    (error) => error === reason
  );
  assert.equal(dispatched, 0);
  assert.equal(getEventListeners(controller.signal, "abort").length, 0);
  t.mock.restoreAll();
  assert.deepEqual((await protectCredentialContent({ password: "x" }, options)).value, {
    password: "[REDACTED:secret]",
  });
});

async function collectBeforeBaseline() {
  if (typeof globalThis.gc === "function") {
    globalThis.gc();
    return "global";
  }
  // The ordinary unit runner omits --expose-gc. Collect in this process without a listening port.
  const { Session } = await import("node:inspector/promises");
  const session = new Session();
  session.connect();
  try {
    await session.post("HeapProfiler.collectGarbage");
    return "inspector";
  } finally {
    session.disconnect();
  }
}

async function measureScan(input: string, enabled: boolean) {
  Buffer.byteLength(input, "utf8");
  const gcMethod = await collectBeforeBaseline();
  const baseline = process.memoryUsage();
  let heapPeak = baseline.heapUsed;
  let rssPeak = baseline.rss;
  let last = performance.now();
  const delays: number[] = [];
  const timer = setInterval(() => {
    const now = performance.now();
    delays.push(Math.max(0, now - last - 5));
    last = now;
    const memory = process.memoryUsage();
    heapPeak = Math.max(heapPeak, memory.heapUsed);
    rssPeak = Math.max(rssPeak, memory.rss);
  }, 5);
  const started = performance.now();
  try {
    const result = enabled
      ? await protectCredentialContent(input, { ...options, carrier: "text" })
      : { value: input, modified: false, detections: [], countsSaturated: false };
    const elapsedMs = performance.now() - started;
    const memory = process.memoryUsage();
    heapPeak = Math.max(heapPeak, memory.heapUsed);
    rssPeak = Math.max(rssPeak, memory.rss);
    // Keep a sampling floor for the off control; exclude it from scanner duration.
    await new Promise((resolve) => setTimeout(resolve, 150));
    delays.sort((a, b) => a - b);
    return {
      result,
      metrics: {
        enabled,
        gcMethod,
        tailStatistic: delays.length < 100 ? "maximum" : "p99",
        inputBytes: Buffer.byteLength(input),
        elapsedMs,
        samples: delays.length,
        timerTailMs: delays[Math.ceil(delays.length * 0.99) - 1],
        timerMaxMs: Math.max(...delays),
        heapDelta: heapPeak - baseline.heapUsed,
        rssDelta: rssPeak - baseline.rss,
      },
    };
  } finally {
    clearInterval(timer);
  }
}

for (const [name, size, mixed] of [
  ["normal", 1, false],
  ["long-value", 8, false],
  ["mixed", 8, true],
  ["raised-size", 12, false],
] as const) {
  test(`frozen workload ${name} ${size} MiB`, async (t) => {
    const fragment = "useful nonsecret context ";
    const plain = fragment.repeat(Math.ceil(MiB / fragment.length)).slice(0, MiB);
    const input = mixed
      ? (plain + '\npassword="x"\n').repeat(size)
      : name === "normal"
        ? plain
        : `password="${"z".repeat(size * MiB)}"`;
    for (const enabled of [false, true]) {
      const { result, metrics } = await measureScan(input, enabled);
      t.diagnostic(JSON.stringify({ name, ...metrics }));
      assert.ok(metrics.samples > 0);
      assert.ok(metrics.timerTailMs <= 50);
      assert.ok(metrics.timerMaxMs <= 100);
      assert.ok(metrics.heapDelta <= 12 * metrics.inputBytes + 32 * MiB);
      assert.ok(metrics.elapsedMs < 5000 + 500 * Math.ceil(input.length / MiB));
      if (!enabled || name === "normal") {
        assert.equal(result.value, input);
        assert.deepEqual(result.detections, []);
      } else {
        const expected = mixed
          ? (plain + '\npassword="[REDACTED:secret]"\n').repeat(size)
          : 'password="[REDACTED:secret]"';
        assert.equal(result.value, expected);
        assert.deepEqual(result.detections, [{ type: "secret", count: mixed ? size : 1 }]);
      }
    }
  });
}

test("one admitted large value and 31 lightweight scans share the pump", async (t) => {
  const fragment = "useful nonsecret context ";
  const plain = fragment.repeat(Math.ceil((128 * 1024) / fragment.length)).slice(0, 128 * 1024);
  const inputs = Array.from({ length: 32 }, (_, index) =>
    index === 0 ? `password="${"z".repeat(8 * MiB)}"` : `${plain}\npassword="x"`
  );
  for (const input of inputs) Buffer.byteLength(input);
  for (const enabled of [false, true]) {
    const started = performance.now();
    let last = started;
    const delays: number[] = [];
    const timer = setInterval(() => {
      const now = performance.now();
      delays.push(Math.max(0, now - last - 5));
      last = now;
    }, 5);
    try {
      const results = await Promise.allSettled(
        inputs.map(async (input) => {
          const result = enabled
            ? await protectCredentialContent(input, { ...options, carrier: "text" })
            : { value: input, detections: [] };
          return { result, elapsedMs: performance.now() - started };
        })
      );
      const elapsedMs = performance.now() - started;
      await new Promise((resolve) => setTimeout(resolve, 150));
      delays.sort((a, b) => a - b);
      const timerTailMs = delays[Math.ceil(delays.length * 0.99) - 1];
      const timerMaxMs = Math.max(...delays);
      t.diagnostic(
        JSON.stringify({
          name: "concurrent",
          enabled,
          tailStatistic: delays.length < 100 ? "maximum" : "p99",
          concurrency: inputs.length,
          elapsedMs,
          timerTailMs,
          timerMaxMs,
          samples: delays.length,
          fulfilled: results.filter((result) => result.status === "fulfilled").length,
        })
      );
      assert.equal(results.filter((result) => result.status === "fulfilled").length, inputs.length);
      assert.ok(delays.length > 0);
      assert.ok(timerTailMs <= 50);
      assert.ok(timerMaxMs <= 100);
      // No wall-clock bound per job here: the ceiling bills the slices a scan ran, so elapsed time
      // from the shared start measures the siblings' work too. The solo "frozen workload" cases
      // above are where wall clock is the scan's own and the ceiling is asserted.
      for (const [index, result] of results.entries()) {
        assert.equal(result.status, "fulfilled");
        if (result.status !== "fulfilled") continue;
        assert.equal(
          result.value.result.value,
          enabled
            ? index === 0
              ? 'password="[REDACTED:secret]"'
              : `${plain}\npassword="[REDACTED:secret]"`
            : inputs[index]
        );
        assert.deepEqual(
          result.value.result.detections,
          enabled ? [{ type: "secret", count: 1 }] : []
        );
      }
    } finally {
      clearInterval(timer);
    }
  }
});

test("long escaped JSON values retain noncredential escapes", async (t) => {
  const escaped = String.raw`\u007a`.repeat(Math.ceil((8 * MiB) / 6));
  const input = `{"password":"${escaped}","keep":"${escaped}"}`;
  const { result, metrics } = await measureScan(input, true);
  t.diagnostic(JSON.stringify({ name: "escaped-json", ...metrics }));
  assert.ok(metrics.samples > 0);
  assert.ok(metrics.timerTailMs <= 50);
  assert.ok(metrics.timerMaxMs <= 100);
  assert.ok(metrics.heapDelta <= 12 * metrics.inputBytes + 32 * MiB);
  assert.ok(metrics.elapsedMs < 5000 + 500 * Math.ceil(input.length / MiB));
  assert.equal(result.value, `{"password":"[REDACTED:secret]","keep":"${escaped}"}`);
  assert.deepEqual(result.detections, [{ type: "secret", count: 1 }]);
});

test("walks deep data without recursive stack exhaustion", async () => {
  let input: unknown = { password: "x" };
  for (let i = 0; i < 20000; i++) input = [input];
  const result = await protectCredentialContent(input, options);
  let current = result.value;
  for (let i = 0; i < 20000; i++) {
    assert.ok(Array.isArray(current));
    current = current[0];
  }
  assert.deepEqual(current, { password: "[REDACTED:secret]" });
  assert.deepEqual(result.detections, [{ type: "secret", count: 1 }]);
});

test("rejects ancestor cycles without evaluating accessors or proxies", async () => {
  let accessed = 0;
  const accessor = {
    get password() {
      accessed++;
      return "x";
    },
  };
  const proxy = new Proxy(
    {},
    {
      ownKeys() {
        accessed++;
        return [];
      },
    }
  );
  const cycle: { self?: unknown } = {};
  cycle.self = cycle;
  for (const input of [cycle, accessor, proxy]) {
    await assert.rejects(protectCredentialContent(input, options), (error: unknown) => {
      assert.ok(error instanceof Error);
      assert.equal(error.name, fixedFailure.name);
      assert.equal(error.message, fixedFailure.message);
      assert.equal(Reflect.get(error, "code"), fixedFailure.code);
      assert.equal(Object.hasOwn(error, "cause"), false);
      return true;
    });
  }
  assert.equal(accessed, 0);
});

test("abort during a single long value settles and returns no partial projection", async () => {
  const controller = new AbortController();
  const reason = new DOMException("Aborted", "AbortError");
  const input = `password="${"z".repeat(16 * 1024 * 1024)}"`;
  let abortedAt = 0;
  const task = protectCredentialContent(input, {
    ...options,
    carrier: "text",
    signal: controller.signal,
  });
  setImmediate(() => {
    abortedAt = performance.now();
    controller.abort(reason);
  });
  await assert.rejects(task, (error: unknown) => error === reason);
  assert.ok(abortedAt > 0);
  assert.ok(performance.now() - abortedAt <= 100);
  assert.equal(getEventListeners(controller.signal, "abort").length, 0);
});

test("queued cancellation does not wait for sibling scans", async () => {
  const sibling = new AbortController();
  const cancelled = new AbortController();
  const reason = new DOMException("Aborted", "AbortError");
  const text = "z".repeat(4 * 1024 * 1024);
  const start = performance.now();
  const first = protectCredentialContent(text, {
    ...options,
    carrier: "text",
    signal: sibling.signal,
  });
  const second = protectCredentialContent(text, {
    ...options,
    carrier: "text",
    signal: cancelled.signal,
  });
  cancelled.abort(reason);
  await assert.rejects(second, (error: unknown) => error === reason);
  assert.ok(performance.now() - start <= 100);
  assert.equal(getEventListeners(cancelled.signal, "abort").length, 0);
  await first;
  assert.equal(getEventListeners(sibling.signal, "abort").length, 0);
});

test("a scan waiting behind siblings is not billed for their time", async () => {
  // Sixteen 1 MiB bodies at once: the pump round-robins, so wall clock since queueing is mostly
  // other requests' work. Only the slices this scan ran count against its own ceiling.
  const body = "x".repeat(1024 * 1024) + " sk-" + "a".repeat(48);
  const results = await Promise.all(
    Array.from({ length: 8 }, () =>
      protectCredentialContent(body, { signal: null, carrier: "text" }).then(
        () => "ok",
        () => "refused"
      )
    )
  );
  assert.deepEqual(results, Array(8).fill("ok"));
});

test("repeated schema declarations do not stall the loop", async (t) => {
  // Every declaration that owns an edit adds a range to keep out of the mask pass, and each range
  // is compared against the edits around it. Comparing every edit against every range is
  // quadratic; the sweep walks both sides once.
  const declarations = 12000;
  const parts: string[] = ['{"type":"object"'];
  for (let i = 0; i < declarations; i++) {
    parts.push(',"properties":{"password":"placeholder"}', `,"password":"${i}"`);
  }
  parts.push("}");
  const content = parts.join("");
  let result: Awaited<ReturnType<typeof protectCredentialContent>>;
  let last = performance.now();
  const delays: number[] = [];
  const timer = setInterval(() => {
    const now = performance.now();
    delays.push(Math.max(0, now - last - 5));
    last = now;
  }, 5);
  try {
    result = await protectCredentialContent({ messages: [{ role: "user", content }] }, options);
    await new Promise((resolve) => setTimeout(resolve, 150));
  } finally {
    clearInterval(timer);
  }
  const out = (result.value as { messages: Array<{ content: string }> }).messages[0].content;
  assert.equal(
    out.includes('"properties":{"password":"placeholder"}'),
    true,
    "a declaration lost its own shape"
  );
  assert.equal(out.includes('"password":"0"'), false, "the first sibling kept its secret");
  assert.equal(
    out.includes(`"password":"${declarations - 1}"`),
    false,
    "the last sibling kept its secret"
  );
  const max = Math.max(...delays);
  t.diagnostic(
    JSON.stringify({ name: "declaration-sweep", samples: delays.length, maxDelayMs: max })
  );
  assert.ok(max <= 100, `event loop stalled for ${max}ms during the sweep`);
});

test("a scan is billed CPU time, not wall time it was preempted for", async (t) => {
  // Model preemption by making performance.now() jump 20 s between calls: the pump's own yield
  // deadline still works, and no slice may be billed for wall time nobody spent computing.
  const realNow = performance.now.bind(performance);
  let tick = 0;
  t.mock.method(performance, "now", () => {
    tick += 1;
    return realNow() + tick * 20_000;
  });
  const sample = "abc123".repeat(4);
  const input = `password="${sample}"\n`.repeat(500);
  const result = await protectCredentialContent(input, { ...options, carrier: "text" });
  assert.equal(result.modified, true);
  assert.ok(typeof result.value === "string");
  assert.ok(result.value.includes("[REDACTED:"), "scan still redacted");
  assert.ok(!result.value.includes(sample), "no key left in clear");
});

function* scanSlices(count: number) {
  for (let i = 0; i < count; i++) yield;
  return { value: "finished", modified: false, detections: [], countsSaturated: false };
}

test("each pump slice is charged what it ran, not zero", async (t) => {
  // A pump that forgets to charge would run every slice without ever tripping the CPU ceiling.
  // Advance CPU and wall together per slice and require refusal once the 5.5 s budget is passed.
  let micros = 0;
  t.mock.method(process, "cpuUsage", (previous?: { user: number; system: number }) => {
    micros += 20_000;
    return previous ? { user: micros - previous.user, system: 0 } : { user: micros, system: 0 };
  });
  const realNow = performance.now.bind(performance);
  let extraMs = 0;
  t.mock.method(performance, "now", () => {
    extraMs += 5;
    return realNow() + extraMs;
  });
  const budget = new CredentialScanBudget();
  budget.text(1000);
  await assert.rejects(
    () => scheduleCredentialScan(scanSlices(2_000), null, budget),
    (error: unknown) => isCredentialProtectionFailure(error)
  );
});

test("CPU used by other threads in the same process is not billed to the scan", async (t) => {
  // process.cpuUsage() is process-wide: a spinning worker thread adds far more CPU than the slice
  // took wall time. Charging CPU alone fails this scan; charging min(CPU, wall) keeps it clean.
  t.mock.method(process, "cpuUsage", (previous?: { user: number; system: number }) =>
    previous ? { user: 500_000, system: 0 } : { user: 1_000_000, system: 0 }
  );
  const input = "ordinary prose without credentials ".repeat(3000);
  const result = await protectCredentialContent(input, { ...options, carrier: "text" });
  assert.equal(result.value, input);
  assert.equal(result.modified, false);
});

test("a long whitespace run after a label keeps the event loop responsive", async (t) => {
  // A label followed by megabytes of whitespace drives scanWhile over one very long run; billing
  // it once at the end used to hold the thread for hundreds of milliseconds.
  const input = "password:" + " ".repeat(8 * MiB) + "x";
  const { metrics } = await measureScan(input, true);
  t.diagnostic(JSON.stringify({ name: "label-space-run", ...metrics }));
  assert.ok(metrics.timerTailMs <= 50, `tail ${metrics.timerTailMs} ms`);
  assert.ok(metrics.timerMaxMs <= 100, `max timer delay ${metrics.timerMaxMs} ms`);
});

test("each slice is billed its full charge, not a fraction", async (t) => {
  // 7,000 slices billed 1 ms each is 7 s against a 5.5 s ceiling: a pump billing only 60% (4.2 s)
  // would run to completion.
  let micros = 0;
  t.mock.method(process, "cpuUsage", (previous?: { user: number; system: number }) => {
    micros += 1_000;
    return previous ? { user: micros - previous.user, system: 0 } : { user: micros, system: 0 };
  });
  const realNow = performance.now.bind(performance);
  let extraMs = 0;
  t.mock.method(performance, "now", () => {
    extraMs += 1;
    return realNow() + extraMs;
  });
  const budget = new CredentialScanBudget();
  budget.text(1000);
  await assert.rejects(
    () => scheduleCredentialScan(scanSlices(7_000), null, budget),
    (error: unknown) => isCredentialProtectionFailure(error)
  );
});

test("scheduler converts non-branded scanner errors with a fixed reason and no leaked text", async () => {
  const leak = "synthetic-credential-material-should-never-log-90210";
  function* failing(): Generator<
    void,
    { value: string; modified: boolean; detections: never[]; countsSaturated: boolean },
    void
  > {
    throw new Error("scanner crashed on " + leak);
    yield;
    return { value: "", modified: false, detections: [], countsSaturated: false };
  }
  await assert.rejects(scheduleCredentialScan(failing(), null), (error: unknown) => {
    assert.equal(isCredentialProtectionFailure(error), true);
    assert.equal((error as { reason?: string }).reason, "scan_error");
    assert.equal((error as Error).message, "Credential protection could not complete");
    assert.equal((error as Error).cause, undefined);
    assert.equal(JSON.stringify(error).includes(leak), false);
    return true;
  });
});

test("budget failures carry budget_exceeded", () => {
  const budget = new CredentialScanBudget();
  assert.throws(
    () => budget.step(1_000_000),
    (error: unknown) => {
      assert.equal(isCredentialProtectionFailure(error), true);
      assert.equal((error as { reason?: string }).reason, "budget_exceeded");
      return true;
    }
  );
});

test("saturated scheduler queue rejects overflow at admission and frees slots after draining", async () => {
  function* trivial(): Generator<
    void,
    { value: string; modified: boolean; detections: never[]; countsSaturated: boolean },
    void
  > {
    return { value: "done", modified: false, detections: [], countsSaturated: false };
  }
  const pending = Array.from({ length: 1024 }, () => scheduleCredentialScan(trivial(), null));
  await assert.rejects(scheduleCredentialScan(trivial(), null), (error: unknown) => {
    assert.equal(isCredentialProtectionFailure(error), true);
    assert.equal((error as { reason?: string }).reason, "queue_full");
    return true;
  });
  await Promise.all(pending);
  const after = await scheduleCredentialScan(trivial(), null);
  assert.equal(after.value, "done");
});

test("a queued job that waits past the residency ceiling rejects with queue_timeout", async (t) => {
  const realHrtime = process.hrtime.bigint.bind(process.hrtime);
  let offsetNs = 0n;
  t.mock.method(process.hrtime, "bigint", () => realHrtime() + offsetNs);
  function* neverStarts(): Generator<
    void,
    { value: string; modified: boolean; detections: never[]; countsSaturated: boolean },
    void
  > {
    yield;
    return { value: "unreachable", modified: false, detections: [], countsSaturated: false };
  }
  const started = performance.now();
  void started;
  const pending = scheduleCredentialScan(neverStarts(), null);
  offsetNs = 16_000_000_000n;
  await assert.rejects(pending, (error: unknown) => {
    assert.equal(isCredentialProtectionFailure(error), true);
    assert.equal((error as { reason?: string }).reason, "queue_timeout");
    return true;
  });
});
