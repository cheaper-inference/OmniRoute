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

const options = { signal: null, carrier: "text" } as const;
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
      const checkTime = CredentialScanBudget.prototype.checkTime;
      t.mock.method(
        CredentialScanBudget.prototype,
        "checkTime",
        function (this: CredentialScanBudget) {
          reached = true;
          this.accountRun(60000);
          return checkTime.call(this);
        }
      );
    }
    const source = { text: "safe context", password: "synthetic-value-tail" };
    const scan = protectCredentialContent(source, options);
    await assert.rejects(scan, fixedFailure);
    assert.equal(reached, true);
    assert.equal(source.password, "synthetic-value-tail");
    t.mock.restoreAll();
    assert.deepEqual((await protectCredentialContent(source, options)).value, {
      text: "safe context",
      password: "[REDACTED:secret]",
    });
  });
}

function countScanChecks(text: string) {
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
  return calls;
}

test("plain text is charged without checking each character in every scan", () => {
  const text = "useful nonsecret context ".repeat(4096);
  const calls = countScanChecks(text);
  // The assignment pass may still visit every character, but the signature pass can skip prose.
  assert.ok(calls < text.length * 1.1, `${calls} work checks for ${text.length} characters`);
});

test("long runs without separators still check the next header and value", async () => {
  const run = "." + "A".repeat(128 * 1024);
  const calls = countScanChecks(run);
  // The initial label walk and the assignment pass both visit the run once.
  assert.ok(calls < run.length * 2.5, `${calls} work checks for the long run`);
  const value = "b".repeat(24);
  const gap = " ".repeat(8192);
  const header = run.slice(0, 8191) + "aUThoriZation" + gap + ": Bearer ";
  // The label starts at a block boundary and ends several blocks later.
  const label = ".".repeat(4096) + "A".repeat(9000) + "Password" + gap + ": ";
  assert.equal(
    (await protectCredentialContent(header + value, options)).value,
    header + "[REDACTED:auth_header]"
  );
  assert.equal(
    (await protectCredentialContent(label + value, options)).value,
    label + "[REDACTED:secret]"
  );
  const prefix = run.slice(0, 8190);
  const input = prefix + "sk-proj-" + value;
  assert.equal(
    (await protectCredentialContent(input, options)).value,
    prefix + "[REDACTED:openai]"
  );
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
  ["long-value", 50, false],
  ["mixed", 50, true],
  ["raised-size", 75, false],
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
      assert.ok(metrics.heapDelta <= 4 * metrics.inputBytes + 32 * MiB);
      assert.ok(metrics.elapsedMs < 10000 + 1000 * Math.ceil(input.length / MiB));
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
    index === 0 ? `password="${"z".repeat(50 * MiB)}"` : `${plain}\npassword="x"`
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
      for (const [index, result] of results.entries()) {
        assert.equal(result.status, "fulfilled");
        if (result.status !== "fulfilled") continue;
        assert.ok(result.value.elapsedMs < 10000 + 1000 * Math.ceil(inputs[index].length / MiB));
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
  // Escaped JSON legitimately holds several copies while decoding; the other workloads keep 4x.
  assert.ok(metrics.heapDelta <= 12 * metrics.inputBytes + 32 * MiB);
  assert.ok(metrics.elapsedMs < 10000 + 1000 * Math.ceil(input.length / MiB));
  assert.equal(result.value, `{"password":"[REDACTED:secret]","keep":"${escaped}"}`);
  assert.deepEqual(result.detections, [{ type: "secret", count: 1 }]);
});

test("walks deep data without recursive stack exhaustion", async () => {
  let input: unknown = { password: "x" };
  for (let i = 0; i < 4000; i++) input = [input];
  const result = await protectCredentialContent(input, options);
  let current = result.value;
  for (let i = 0; i < 4000; i++) {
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
  const start = performance.now();
  cancelled.abort(reason);
  await assert.rejects(second, (error: unknown) => error === reason);
  assert.ok(performance.now() - start <= 100);
  assert.equal(getEventListeners(cancelled.signal, "abort").length, 0);
  await first;
  assert.equal(getEventListeners(sibling.signal, "abort").length, 0);
});

test("a large JSON value inside a request is scanned without blocking the pump", async (t) => {
  const phrase = "useful nonsecret context ";
  const size = 4 * MiB;
  const filler = phrase.repeat(Math.ceil(size / phrase.length)).slice(0, size);
  const body = { messages: [{ role: "user", content: `{"note":"${filler}"}` }] };
  await collectBeforeBaseline();
  const baseline = process.memoryUsage();
  let heapPeak = baseline.heapUsed;
  let last = performance.now();
  const delays: number[] = [];
  const timer = setInterval(() => {
    const now = performance.now();
    delays.push(Math.max(0, now - last - 5));
    last = now;
    heapPeak = Math.max(heapPeak, process.memoryUsage().heapUsed);
  }, 5);
  try {
    const result = await protectCredentialContent(body, { ...options, carrier: "request" });
    const timerMaxMs = Math.max(...delays);
    const heapMiB = Math.round((heapPeak - baseline.heapUsed) / MiB);
    t.diagnostic(JSON.stringify({ timerMaxMs, heapMiB }));
    assert.equal(result.value, body);
    assert.ok(timerMaxMs <= 100, `timer tail ${timerMaxMs} ms`);
    assert.ok(heapPeak - baseline.heapUsed <= 4 * size + 32 * MiB);
  } finally {
    clearInterval(timer);
  }
});

test("an object wider than the key cap fails closed instead of enumerating unbounded", async () => {
  const wide = Object.fromEntries(Array.from({ length: 70000 }, (_, index) => [`k${index}`, "v"]));
  await assert.rejects(protectCredentialContent(wide, { ...options, carrier: "text" }), (error) =>
    isCredentialProtectionFailure(error)
  );
});

test("concurrent scans all fulfil inside their own budgets", async () => {
  const phrase = "useful nonsecret context ";
  const input = phrase.repeat(Math.ceil((2 * MiB) / phrase.length)).slice(0, 2 * MiB);
  const results = await Promise.allSettled(
    Array.from({ length: 4 }, () =>
      protectCredentialContent(input, { ...options, carrier: "text" })
    )
  );
  assert.deepEqual(
    results.map((result) => result.status),
    ["fulfilled", "fulfilled", "fulfilled", "fulfilled"]
  );
});

test("a container nest past the depth cap fails closed instead of exhausting the heap", async () => {
  let input: unknown = { password: "x" };
  for (let i = 0; i < 200000; i++) input = [input];
  await assert.rejects(protectCredentialContent(input, options), (error: unknown) =>
    isCredentialProtectionFailure(error)
  );
});

test("a bracket-only JSON nest past the depth cap fails closed", async () => {
  const deep = "[".repeat(8000) + "]".repeat(8000);
  await assert.rejects(
    protectCredentialContent(deep, { ...options, carrier: "text" }),
    (error: unknown) => isCredentialProtectionFailure(error)
  );
  const shallow = "[".repeat(4000) + "]".repeat(4000);
  const result = await protectCredentialContent(shallow, { ...options, carrier: "text" });
  assert.equal(result.value, shallow);
});

test("a 50 MiB request object stays inside the heap and timer ceilings", async (t) => {
  const phrase = "useful nonsecret context ";
  const size = 50 * MiB;
  const filler = phrase.repeat(Math.ceil(size / phrase.length)).slice(0, size);
  const body = { messages: [{ role: "user", content: filler }] };
  await collectBeforeBaseline();
  const baseline = process.memoryUsage();
  let heapPeak = baseline.heapUsed;
  let last = performance.now();
  const delays: number[] = [];
  const timer = setInterval(() => {
    const now = performance.now();
    delays.push(Math.max(0, now - last - 5));
    last = now;
    heapPeak = Math.max(heapPeak, process.memoryUsage().heapUsed);
  }, 5);
  try {
    const result = await protectCredentialContent(body, { ...options, carrier: "request" });
    const timerMaxMs = Math.max(...delays);
    const heapMiB = Math.round((heapPeak - baseline.heapUsed) / MiB);
    t.diagnostic(JSON.stringify({ timerMaxMs, heapMiB }));
    assert.equal(result.value, body);
    assert.ok(timerMaxMs <= 100, `timer tail ${timerMaxMs} ms`);
    assert.ok(heapPeak - baseline.heapUsed <= 4 * Buffer.byteLength(filler) + 32 * MiB);
  } finally {
    clearInterval(timer);
  }
});

test("the scan budget charges run time, not queue wait", () => {
  const budget = new CredentialScanBudget();
  budget.text(MiB);
  budget.accountRun(10000);
  assert.doesNotThrow(() => budget.checkTime());
  budget.accountRun(1500);
  assert.throws(() => budget.checkTime(), fixedFailure);
});

test("a multi-megabyte base64 run is classified without a stack overflow", async () => {
  const blob = "A".repeat(6 * MiB);
  const result = await protectCredentialContent(blob, { ...options, carrier: "text" });
  assert.equal(result.value, blob);
  assert.deepEqual(result.detections, []);
});

test("run time charged by the pump feeds the deadline", async (t) => {
  let calls = 0;
  const base = performance.now();
  t.mock.method(performance, "now", () => base + calls++ * 11000);
  const input = "useful nonsecret context ".repeat(Math.ceil(MiB / 26)).slice(0, MiB);
  await assert.rejects(
    protectCredentialContent(input, { ...options, carrier: "text" }),
    (error: unknown) => isCredentialProtectionFailure(error)
  );
});

test("a span-dense body fails closed instead of growing past the heap envelope", async () => {
  const line = 'password="value"\n';
  const input = line.repeat(Math.ceil((8 * MiB) / line.length));
  await assert.rejects(protectCredentialContent(input, options), (error: unknown) =>
    isCredentialProtectionFailure(error)
  );
});

test("leading whitespace before an inline image does not stall the pump", async (t) => {
  const input = " ".repeat(50 * MiB) + "data:image/png;base64,AAAA";
  let last = performance.now();
  const delays: number[] = [];
  const timer = setInterval(() => {
    const now = performance.now();
    delays.push(Math.max(0, now - last - 5));
    last = now;
  }, 5);
  try {
    const result = await protectCredentialContent(input, { ...options, carrier: "text" });
    const timerMaxMs = Math.max(...delays);
    t.diagnostic(JSON.stringify({ timerMaxMs }));
    assert.equal(result.value, input);
    assert.deepEqual(result.detections, []);
    assert.ok(timerMaxMs <= 100, `timer tail ${timerMaxMs} ms`);
  } finally {
    clearInterval(timer);
  }
});

test("an escape-dense string above the fragment cap fails closed", async () => {
  const escaped = String.raw`\u007a`.repeat(Math.ceil((10 * MiB) / 6) + 1);
  await assert.rejects(
    protectCredentialContent(`{"password":"${escaped}"}`, options),
    (error: unknown) => isCredentialProtectionFailure(error)
  );
});

test("a JSON document above the edit cap fails closed", async () => {
  const keys = Array.from({ length: 120000 }, (_, i) => `"k${i}":"password=x"`).join(",");
  await assert.rejects(protectCredentialContent(`{${keys}}`, options), (error: unknown) =>
    isCredentialProtectionFailure(error)
  );
});
