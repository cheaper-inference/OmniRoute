import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// Any module reachable from src/lib/db opens a real SQLite file and runs migrations.
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-agy-lease-state-"));

const state = await import("../../src/sse/services/antigravityRoutingState.ts");

test.beforeEach(() => state.__resetAntigravityRoutingStateForTests());

test("canonicalizes prefix, case and aliases onto the callable upstream id", () => {
  // Every `gemini-3.7-flash-*` tier is callable only as the tiered endpoint.
  assert.equal(
    state.canonicalizeAntigravityExactModel("gemini-3.7-flash-high"),
    "gemini-3.7-flash-tiered"
  );
  assert.equal(
    state.canonicalizeAntigravityExactModel("  ANTIGRAVITY/Gemini-3.7-Flash-Medium "),
    "gemini-3.7-flash-tiered"
  );
  assert.equal(
    state.canonicalizeAntigravityExactModel("agy/gemini-3.7-flash-low"),
    "gemini-3.7-flash-tiered"
  );
  // The Antigravity alias table wins over the generic catalog alias: the `-high`
  // pro tier is callable as gemini-pro-agent, NOT as plain gemini-3.1-pro.
  assert.equal(state.canonicalizeAntigravityExactModel("gemini-3.1-pro-high"), "gemini-pro-agent");
  assert.equal(state.canonicalizeAntigravityExactModel("gemini-3.1-pro"), "gemini-3.1-pro");
  assert.equal(state.canonicalizeAntigravityExactModel(null), "");
});

test("a lease fences the same connection and model, and only that pair", () => {
  const first = state.tryAcquireAntigravityLease({
    connectionId: "account-a",
    requestedModel: "gemini-3.1-pro",
    requestId: "request-a",
    now: 1_000,
  });
  assert.equal(first.kind, "acquired");
  if (first.kind !== "acquired") return;
  assert.equal(first.lease.exactModel, "gemini-3.1-pro");
  assert.equal(first.lease.connectionId, "account-a");
  assert.ok(first.lease.id.startsWith("request-a:"));
  assert.equal(first.lease.retryHintAtMs, 1_000 + state.ANTIGRAVITY_LEASE_RETRY_HINT_MS);

  // Same account + same model → busy, carrying the held lease's retry hint.
  assert.deepEqual(
    state.tryAcquireAntigravityLease({
      connectionId: "account-a",
      requestedModel: "gemini-3.1-pro",
      now: 1_001,
    }),
    { kind: "busy", retryHintAtMs: first.lease.retryHintAtMs, width: 1 }
  );

  // A different account for the same model is free.
  assert.equal(
    state.tryAcquireAntigravityLease({
      connectionId: "account-b",
      requestedModel: "gemini-3.1-pro",
      now: 1_001,
    }).kind,
    "acquired"
  );

  // A different upstream model on the SAME account is free: the lease scopes a
  // (connection, model) pair, it does not serialize the whole account.
  assert.equal(
    state.tryAcquireAntigravityLease({
      connectionId: "account-a",
      requestedModel: "gemini-3.7-flash-high",
      now: 1_001,
    }).kind,
    "acquired"
  );
});

test("aliases of one upstream model contend for the same lease", () => {
  const held = state.tryAcquireAntigravityLease({
    connectionId: "account-a",
    requestedModel: "gemini-3.7-flash-high",
    requestId: "request-a",
    now: 1_000,
  });
  assert.equal(held.kind, "acquired");
  if (held.kind !== "acquired") return;

  // `-medium` and `-high` are two catalog names for gemini-3.7-flash-tiered.
  assert.deepEqual(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-a",
      requestedModel: "gemini-3.7-flash-medium",
    }),
    { available: false, retryHintAtMs: held.lease.retryHintAtMs }
  );
  assert.deepEqual(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-a",
      requestedModel: "antigravity/gemini-3.7-flash-tiered",
    }),
    { available: false, retryHintAtMs: held.lease.retryHintAtMs }
  );
  // A genuinely different upstream model is untouched.
  assert.deepEqual(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-a",
      requestedModel: "gemini-3.1-pro",
    }),
    { available: true }
  );
});

test("release is fenced by lease id and restores availability", () => {
  const acquired = state.tryAcquireAntigravityLease({
    connectionId: "account-a",
    requestedModel: "gemini-3.7-flash-high",
    requestId: "request-a",
    now: 1_000,
  });
  assert.equal(acquired.kind, "acquired");
  if (acquired.kind !== "acquired") return;

  // A foreign / stale id must not free somebody else's lease.
  assert.equal(state.releaseAntigravityLease("wrong-lease"), false);
  assert.equal(state.releaseAntigravityLease(null), false);
  assert.equal(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-a",
      requestedModel: "gemini-3.7-flash-medium",
    }).available,
    false
  );

  assert.equal(state.releaseAntigravityLease(acquired.lease.id), true);
  assert.deepEqual(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-a",
      requestedModel: "gemini-3.7-flash-medium",
    }),
    { available: true }
  );

  // Double release is a no-op, and a late release cannot free the NEXT holder.
  const second = state.tryAcquireAntigravityLease({
    connectionId: "account-a",
    requestedModel: "gemini-3.7-flash-medium",
    requestId: "request-b",
    now: 2_000,
  });
  assert.equal(second.kind, "acquired");
  assert.equal(state.releaseAntigravityLease(acquired.lease.id), false);
  assert.equal(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-a",
      requestedModel: "gemini-3.7-flash-high",
    }).available,
    false
  );
});

test("a configured width lets that many requests share one lease, and no more", () => {
  const first = state.tryAcquireAntigravityLease({
    connectionId: "account-wide",
    requestedModel: "gemini-3.1-pro",
    requestId: "wide-a",
    now: 1_000,
    width: 2,
  });
  assert.equal(first.kind, "acquired");

  // Callers pass the width they resolved from the connection config; a second
  // request showing the same width shares the lease instead of being fenced.
  const second = state.tryAcquireAntigravityLease({
    connectionId: "account-wide",
    requestedModel: "gemini-3.1-pro",
    requestId: "wide-b",
    now: 1_002,
    width: 2,
  });
  assert.equal(second.kind, "acquired");

  // Both are in flight, so the third one is fenced and reports the latest hint.
  const third = state.tryAcquireAntigravityLease({
    connectionId: "account-wide",
    requestedModel: "gemini-3.1-pro",
    now: 1_003,
    width: 2,
  });
  assert.equal(third.kind, "busy");
  if (third.kind === "busy")
    assert.equal(third.retryHintAtMs, 1_002 + state.ANTIGRAVITY_LEASE_RETRY_HINT_MS);
  assert.deepEqual(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-wide",
      requestedModel: "gemini-3.1-pro",
      width: 2,
    }),
    { available: false, retryHintAtMs: 1_002 + state.ANTIGRAVITY_LEASE_RETRY_HINT_MS }
  );

  // Releasing one of the two frees exactly one slot: width 2 has room again,
  // while the default width 1 still reports the surviving lease as held.
  assert.equal(first.kind, "acquired");
  if (first.kind !== "acquired") return;
  assert.equal(state.releaseAntigravityLease(first.lease.id), true);
  assert.deepEqual(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-wide",
      requestedModel: "gemini-3.1-pro",
      width: 2,
    }),
    { available: true }
  );
  // Omitting the width is the same as asking for the default of 1, so the
  // surviving lease still reads as held; there is no inheritance from the entry.
  assert.deepEqual(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-wide",
      requestedModel: "gemini-3.1-pro",
    }),
    { available: false, retryHintAtMs: 1_002 + state.ANTIGRAVITY_LEASE_RETRY_HINT_MS }
  );
  // Asking explicitly for width 1 still reports the surviving lease as held.
  assert.deepEqual(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-wide",
      requestedModel: "gemini-3.1-pro",
      width: 1,
    }),
    { available: false, retryHintAtMs: 1_002 + state.ANTIGRAVITY_LEASE_RETRY_HINT_MS }
  );

  assert.equal(second.kind, "acquired");
  if (second.kind !== "acquired") return;
  assert.equal(state.releaseAntigravityLease(second.lease.id), true);
  assert.deepEqual(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-wide",
      requestedModel: "gemini-3.1-pro",
      width: 2,
    }),
    { available: true }
  );

  // A stale id cannot release anything twice, and cannot free a newer lease.
  const thirdAfterRelease = state.tryAcquireAntigravityLease({
    connectionId: "account-wide",
    requestedModel: "gemini-3.1-pro",
    requestId: "wide-c",
    now: 1_004,
    width: 2,
  });
  assert.equal(thirdAfterRelease.kind, "acquired");
  assert.equal(state.releaseAntigravityLease(first.lease.id), false);
  assert.deepEqual(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-wide",
      requestedModel: "gemini-3.1-pro",
      width: 1,
    }),
    { available: false, retryHintAtMs: 1_004 + state.ANTIGRAVITY_LEASE_RETRY_HINT_MS }
  );
});

test("lease width comes from providerSpecificData, with 1 as the fallback", () => {
  const model = "gemini-3.1-pro";
  const claude = "claude-sonnet-4-5";
  assert.equal(state.resolveAntigravityLeaseWidth(undefined, model), 1);
  assert.equal(state.resolveAntigravityLeaseWidth(null, model), 1);
  assert.equal(state.resolveAntigravityLeaseWidth({}, model), 1);
  assert.equal(state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: 2 }, model), 2);
  assert.equal(state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: "3" }, model), 3);
  assert.equal(state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: 2.9 }, model), 2);
  assert.equal(state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: 0 }, model), 1);
  assert.equal(state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: -4 }, model), 1);
  assert.equal(state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: "abc" }, model), 1);
  assert.equal(state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: [] }, model), 1);
  assert.equal(
    state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: 99 }, model),
    state.ANTIGRAVITY_LEASE_MAX_WIDTH
  );

  // Per-family: gemini opens up, everything else keeps the historical default.
  const perFamily = { antigravityLeaseWidth: { gemini: 2, default: 1 } };
  assert.equal(state.resolveAntigravityLeaseWidth(perFamily, model), 2);
  assert.equal(state.resolveAntigravityLeaseWidth(perFamily, claude), 1);
  assert.equal(
    state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: { gemini: 2 } }, claude),
    1
  );
  assert.equal(
    state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: { default: 3 } }, claude),
    3
  );
});

test("selection glue applies the configured width to gemini only", async () => {
  const selection = await import("../../src/sse/services/antigravityLeaseSelection.ts");
  const connection = {
    id: "account-glue",
    providerSpecificData: { antigravityLeaseWidth: { gemini: 2 } },
  };
  const options = { reserveAntigravityLease: true, routingRequestId: "glue" };
  const held: string[] = [];
  const reserve = (model: string) =>
    selection.reserveAntigravityLeaseForSelection("antigravity", connection, model, options);
  try {
    const first = reserve("gemini-3.1-pro");
    assert.ok(first.lease);
    held.push(first.lease.id);
    const second = reserve("gemini-3.1-pro");
    assert.ok(second.lease);
    held.push(second.lease.id);
    assert.equal(reserve("gemini-3.1-pro").busy?.leaseUnavailable, true);

    // Claude on the same connection keeps the single-slot default.
    const claudeFirst = reserve("claude-sonnet-4-5");
    assert.ok(claudeFirst.lease);
    held.push(claudeFirst.lease.id);
    assert.equal(reserve("claude-sonnet-4-5").busy?.leaseUnavailable, true);
  } finally {
    // A failed assertion must not leak held leases into the next test.
    for (const leaseId of held) {
      selection.releaseRoutingLeaseFromCredentials({ routing: { leaseId } });
    }
  }
  assert.deepEqual(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-glue",
      requestedModel: "gemini-3.1-pro",
      width: 2,
    }),
    { available: true }
  );
  // The claude slot must be freed too, not only the gemini one.
  assert.deepEqual(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-glue",
      requestedModel: "claude-sonnet-4-5",
    }),
    { available: true }
  );

  // The scalar numeric form takes the same path through the selection glue, and
  // a busy result carries no lease plus a positive retry hint.
  const scalarConnection = {
    id: "account-glue-scalar",
    providerSpecificData: { antigravityLeaseWidth: 2 },
  };
  const reserveScalar = (model: string) =>
    selection.reserveAntigravityLeaseForSelection("antigravity", scalarConnection, model, options);
  const scalarFirst = reserveScalar("gemini-3.1-pro");
  assert.ok(scalarFirst.lease);
  const scalarSecond = reserveScalar("gemini-3.1-pro");
  assert.ok(scalarSecond.lease);
  const scalarBusy = reserveScalar("gemini-3.1-pro");
  assert.equal(scalarBusy.busy?.leaseUnavailable, true);
  assert.equal(scalarBusy.lease, undefined);
  assert.ok(scalarBusy.busy?.retryHintAtMs > 0);
  selection.releaseRoutingLeaseFromCredentials({ routing: { leaseId: scalarFirst.lease.id } });
  selection.releaseRoutingLeaseFromCredentials({ routing: { leaseId: scalarSecond.lease.id } });
});

test("width settings also parse from JSON text, and bad values warn instead of hiding", () => {
  state.__resetAntigravityRoutingStateForTests();
  const model = "gemini-3.1-pro";
  // The database can hand this layer JSON text rather than a materialized object.
  const warnings: string[] = [];
  const originalWarn = console.warn;
  console.warn = (...args: unknown[]) => {
    warnings.push(args.join(" "));
  };
  try {
    assert.equal(state.resolveAntigravityLeaseWidth('{"antigravityLeaseWidth":2}', model), 2);
    assert.equal(
      state.resolveAntigravityLeaseWidth('{"antigravityLeaseWidth":{"gemini":2}}', model),
      2
    );
    assert.equal(
      state.resolveAntigravityLeaseWidth(
        '{"antigravityLeaseWidth":{"gemini":2}}',
        "claude-sonnet-4-5"
      ),
      1
    );
    assert.equal(
      state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: '{"gemini":2}' }, model),
      2
    );
    // Every well-formed call above must have been silent.
    assert.equal(warnings.length, 0);

    // Unparsable or mistyped settings still mean 1, but they now say so out loud.
    assert.equal(state.resolveAntigravityLeaseWidth("not json", model), 1);
    assert.equal(state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: "abc" }, model), 1);
    assert.equal(state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: 99 }, model), 4);
    assert.ok(warnings.some((w) => w.includes("unusable antigravityLeaseWidth")));
    assert.ok(warnings.some((w) => w.includes("clamped antigravityLeaseWidth")));
    const count = warnings.length;
    // The same bad setting must not spam once per request.
    state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: "abc" }, model);
    assert.equal(warnings.length, count);
  } finally {
    console.warn = originalWarn;
  }
});

test("width passed straight to the acquire helpers is clamped at the same cap", () => {
  const acquired: ReturnType<typeof state.tryAcquireAntigravityLease>[] = [];
  for (let i = 0; i < state.ANTIGRAVITY_LEASE_MAX_WIDTH; i += 1) {
    const result = state.tryAcquireAntigravityLease({
      connectionId: "account-direct",
      requestedModel: "gemini-3.1-pro",
      requestId: `direct-${i}`,
      now: 1_000 + i,
      width: 99,
    });
    assert.equal(result.kind, "acquired");
    acquired.push(result);
  }
  // The 99 the caller asked for must not become a fifth concurrent request.
  assert.equal(
    state.tryAcquireAntigravityLease({
      connectionId: "account-direct",
      requestedModel: "gemini-3.1-pro",
      now: 1_100,
      width: 99,
    }).kind,
    "busy"
  );

  // A nonsensical argument degrades to the historical single slot.
  assert.equal(
    state.tryAcquireAntigravityLease({
      connectionId: "account-direct-2",
      requestedModel: "gemini-3.1-pro",
      now: 1_200,
      width: Number.NaN,
    }).kind,
    "acquired"
  );
  assert.equal(
    state.tryAcquireAntigravityLease({
      connectionId: "account-direct-2",
      requestedModel: "gemini-3.1-pro",
      now: 1_201,
      width: Number.NaN,
    }).kind,
    "busy"
  );

  for (const lease of acquired) {
    if (lease.kind === "acquired") state.releaseAntigravityLease(lease.lease.id);
  }
});

test("lease-width warnings dedupe per distinct value and forget the coldest beyond the cap", () => {
  const warnings: string[] = [];
  const originalWarn = console.warn;
  console.warn = (message?: unknown) => {
    warnings.push(String(message));
  };
  try {
    state.resolveAntigravityLeaseWidth(
      { antigravityLeaseWidth: { gemini: "abc" } },
      "gemini-3.1-pro"
    );
    state.resolveAntigravityLeaseWidth(
      { antigravityLeaseWidth: { gemini: "abc" } },
      "gemini-3.1-pro"
    );
    state.resolveAntigravityLeaseWidth(
      { antigravityLeaseWidth: { claude: "abc" } },
      "claude-sonnet-4-5"
    );
    assert.equal(warnings.length, 2);
    assert.ok(warnings[0].includes("family gemini"));
    assert.ok(warnings[1].includes("family claude"));

    // The arithmetic below depends on unknown model ids passing canonicalization
    // unchanged; pin that assumption instead of relying on it.
    assert.equal(state.canonicalizeAntigravityExactModel("fam0-model"), "fam0-model");
    for (let i = 0; i < 70; i += 1) {
      state.resolveAntigravityLeaseWidth(
        { antigravityLeaseWidth: { [`fam${i}`]: "abc" } },
        `fam${i}-model`
      );
    }
    assert.equal(warnings.length, 72);

    // Past the retention cap a NEW misconfiguration is still reported: the
    // oldest signature is forgotten instead of every later problem going quiet.
    state.resolveAntigravityLeaseWidth(
      { antigravityLeaseWidth: { brandnew: "abc" } },
      "brandnew-model"
    );
    assert.equal(warnings.length, 73);
    assert.ok(warnings.at(-1)?.includes("family brandnew"));
    // A repeat of the same setting is still deduplicated.
    state.resolveAntigravityLeaseWidth(
      { antigravityLeaseWidth: { brandnew: "abc" } },
      "brandnew-model"
    );
    assert.equal(warnings.length, 73);
  } finally {
    console.warn = originalWarn;
  }
});

test("availability fails closed when the caller omits the width", () => {
  state.tryAcquireAntigravityLease({
    connectionId: "account-inherit",
    requestedModel: "gemini-3.1-pro",
    now: 1_000,
    width: 2,
  });
  // One of two slots is used. A caller that cannot show the configuration is
  // admitted against the default limit of 1, not against a recorded width.
  assert.deepEqual(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-inherit",
      requestedModel: "gemini-3.1-pro",
    }),
    { available: false, retryHintAtMs: 1_000 + state.ANTIGRAVITY_LEASE_RETRY_HINT_MS }
  );
  // The same probe with the configured width still sees the remaining slot.
  assert.deepEqual(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-inherit",
      requestedModel: "gemini-3.1-pro",
      width: 2,
    }),
    { available: true }
  );

  state.tryAcquireAntigravityLease({
    connectionId: "account-inherit",
    requestedModel: "gemini-3.1-pro",
    now: 1_001,
    width: 2,
  });
  assert.deepEqual(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-inherit",
      requestedModel: "gemini-3.1-pro",
    }),
    { available: false, retryHintAtMs: 1_001 + state.ANTIGRAVITY_LEASE_RETRY_HINT_MS }
  );
});

test("the busy hint is the maximum across held leases, not merely the newest", () => {
  state.tryAcquireAntigravityLease({
    connectionId: "account-hint",
    requestedModel: "gemini-3.1-pro",
    now: 5_000,
    width: 2,
  });
  state.tryAcquireAntigravityLease({
    connectionId: "account-hint",
    requestedModel: "gemini-3.1-pro",
    now: 1_000,
    width: 2,
  });
  // The second lease was taken earlier in wall time, so max !== latest here.
  assert.deepEqual(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-hint",
      requestedModel: "gemini-3.1-pro",
      width: 2,
    }),
    { available: false, retryHintAtMs: 5_000 + state.ANTIGRAVITY_LEASE_RETRY_HINT_MS }
  );
});

test("resolver and helper edge cases stay on the documented fallbacks", () => {
  const model = "gemini-3.1-pro";
  // Per-family values are clamped at the same cap, with a family-labelled warning.
  const warnings: string[] = [];
  const originalWarn = console.warn;
  console.warn = (...args: unknown[]) => {
    warnings.push(args.join(" "));
  };
  try {
    assert.equal(
      state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: { gemini: 99 } }, model),
      state.ANTIGRAVITY_LEASE_MAX_WIDTH
    );
    assert.ok(warnings.some((w) => w.includes("family gemini")));

    // Missing model id still resolves without throwing, and falls back to 1.
    assert.equal(
      state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: { gemini: 2 } }, null),
      1
    );
    assert.equal(
      state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: { gemini: 2 } }, undefined),
      1
    );

    // JSON primitives and operator typos cannot raise the width.
    assert.equal(state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: true }, model), 1);
    assert.equal(state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: Infinity }, model), 1);
    assert.equal(
      state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: -Infinity }, model),
      1
    );
    assert.equal(state.resolveAntigravityLeaseWidth(' {"antigravityLeaseWidth":2} ', model), 2);
    assert.equal(state.resolveAntigravityLeaseWidth("3", model), 1);
    assert.equal(state.resolveAntigravityLeaseWidth("[1,2]", model), 1);
  } finally {
    console.warn = originalWarn;
  }

  // A non-positive or non-finite width at the helper boundary means one slot.
  assert.equal(
    state.tryAcquireAntigravityLease({
      connectionId: "account-edge",
      requestedModel: model,
      now: 1_000,
      width: 0,
    }).kind,
    "acquired"
  );
  assert.equal(
    state.tryAcquireAntigravityLease({
      connectionId: "account-edge",
      requestedModel: model,
      now: 1_001,
      width: -3,
    }).kind,
    "busy"
  );
  assert.deepEqual(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-edge",
      requestedModel: model,
      width: 99,
    }),
    { available: true }
  );
});

test("family map edge values and alias canonicalization stay fail-closed", () => {
  // Nested arrays/objects inside the family map are not widths.
  assert.equal(
    state.resolveAntigravityLeaseWidth(
      { antigravityLeaseWidth: { gemini: [2] } },
      "gemini-3.1-pro"
    ),
    1
  );
  assert.equal(
    state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: { gemini: {} } }, "gemini-3.1-pro"),
    1
  );

  // The family is taken from the canonical upstream id, not from the alias the
  // caller typed: every gemini-3.7-flash-* tier shares gemini-3.7-flash-tiered,
  // so the gemini override applies to all of them.
  const config = { antigravityLeaseWidth: { gemini: 2, default: 1 } };
  for (const alias of [
    "gemini-3.7-flash-high",
    "gemini-3.7-flash-medium",
    "gemini-3.7-flash-low",
  ]) {
    assert.equal(state.resolveAntigravityLeaseWidth(config, alias), 2);
  }
  // The Antigravity alias table wins: gemini-3.1-pro-high canonicalizes to
  // gemini-pro-agent, still inside the gemini family.
  assert.equal(state.resolveAntigravityLeaseWidth(config, "gemini-3.1-pro-high"), 2);
});

test("each acquire applies its own width, and a drained key is single-slot again", () => {
  // Each acquire brings its own resolved width, so a config edit takes effect on
  // the next request; there is no per-entry width state to keep in sync.
  state.tryAcquireAntigravityLease({
    connectionId: "account-repoint",
    requestedModel: "gemini-3.1-pro",
    now: 1_000,
    width: 2,
  });
  state.tryAcquireAntigravityLease({
    connectionId: "account-repoint",
    requestedModel: "gemini-3.1-pro",
    now: 1_001,
    width: 4,
  });
  // Two of four slots are used, so a caller showing the new width still sees room.
  assert.deepEqual(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-repoint",
      requestedModel: "gemini-3.1-pro",
      width: 4,
    }),
    { available: true }
  );
  // A width-less probe is judged against the default of 1, not an earlier width.
  assert.deepEqual(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-repoint",
      requestedModel: "gemini-3.1-pro",
    }),
    { available: false, retryHintAtMs: 1_001 + state.ANTIGRAVITY_LEASE_RETRY_HINT_MS }
  );
  // A width-1 acquire is fenced on the acquire path too, not just availability.
  assert.equal(
    state.tryAcquireAntigravityLease({
      connectionId: "account-repoint",
      requestedModel: "gemini-3.1-pro",
      now: 1_002,
      width: 1,
    }).kind,
    "busy"
  );

  // Once every slot is released the entry disappears, so the key behaves like a
  // fresh single-slot key again: one lease is allowed, the next is fenced.
  const first = state.tryAcquireAntigravityLease({
    connectionId: "account-fresh",
    requestedModel: "gemini-3.1-pro",
    now: 2_000,
    width: 3,
  });
  const second = state.tryAcquireAntigravityLease({
    connectionId: "account-fresh",
    requestedModel: "gemini-3.1-pro",
    now: 2_001,
    width: 3,
  });
  for (const result of [first, second]) {
    assert.equal(result.kind, "acquired");
    if (result.kind === "acquired")
      assert.equal(state.releaseAntigravityLease(result.lease.id), true);
  }
  assert.deepEqual(
    state.getAntigravityLeaseAvailability({
      connectionId: "account-fresh",
      requestedModel: "gemini-3.1-pro",
    }),
    { available: true }
  );
  assert.equal(
    state.tryAcquireAntigravityLease({
      connectionId: "account-fresh",
      requestedModel: "gemini-3.1-pro",
      now: 2_002,
    }).kind,
    "acquired"
  );
  assert.equal(
    state.tryAcquireAntigravityLease({
      connectionId: "account-fresh",
      requestedModel: "gemini-3.1-pro",
      now: 2_003,
    }).kind,
    "busy"
  );
});

test("an unusable family value fails closed instead of widening into the default", () => {
  const warnings: string[] = [];
  const originalWarn = console.warn;
  console.warn = (message?: unknown) => {
    warnings.push(String(message));
  };
  try {
    // 0 or an unparsable family value must not unlock the wider default.
    assert.equal(
      state.resolveAntigravityLeaseWidth(
        { antigravityLeaseWidth: { gemini: 0, default: 4 } },
        "gemini-3.1-pro"
      ),
      1
    );
    assert.equal(
      state.resolveAntigravityLeaseWidth(
        { antigravityLeaseWidth: { gemini: "bad-value", default: 4 } },
        "gemini-3.1-pro"
      ),
      1
    );
    // An absent family key still honours the default.
    assert.equal(
      state.resolveAntigravityLeaseWidth(
        { antigravityLeaseWidth: { default: 4 } },
        "gemini-3.1-pro"
      ),
      4
    );
    assert.equal(
      state.resolveAntigravityLeaseWidth(
        { antigravityLeaseWidth: { claude: 2, default: 3 } },
        "gemini-3.1-pro"
      ),
      3
    );

    // Prototype-chain names are not settings and must not warn.
    const beforePrototype = warnings.length;
    assert.equal(
      state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: {} }, "constructor-pro"),
      1
    );
    assert.equal(warnings.length, beforePrototype);

    // Two different bad values under one label are both reported, and the text
    // names the width actually applied on each path.
    const beforeDistinct = warnings.length;
    state.resolveAntigravityLeaseWidth(
      { antigravityLeaseWidth: { gemini: "nope-1" } },
      "gemini-3.1-pro"
    );
    state.resolveAntigravityLeaseWidth(
      { antigravityLeaseWidth: { gemini: "nope-2" } },
      "gemini-3.1-pro"
    );
    assert.equal(warnings.length - beforeDistinct, 2);
    assert.ok(warnings.some((w) => w.includes("using width 1 instead")));

    assert.equal(
      state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: 12345 }, "gemini-3.1-pro"),
      4
    );
    assert.ok(warnings.some((w) => w.includes("using width 4 instead")));
  } finally {
    console.warn = originalWarn;
  }
});

test("prototype pollution cannot widen a connection, and hostile values cannot throw", () => {
  // An inherited antigravityLeaseWidth is not configuration.
  const inherited = { __proto__: { antigravityLeaseWidth: 4 } };
  assert.equal(state.resolveAntigravityLeaseWidth(inherited, "gemini-3.1-pro"), 1);
  // Neither is an inherited default inside the family map.
  const inheritedDefault = { __proto__: { default: 4 } };
  assert.equal(
    state.resolveAntigravityLeaseWidth(
      { antigravityLeaseWidth: inheritedDefault },
      "gemini-3.1-pro"
    ),
    1
  );
  // String(raw) is not total: these must fall back, not escape as a TypeError.
  const hostile = { toString: 1 };
  assert.equal(
    state.resolveAntigravityLeaseWidth(
      { antigravityLeaseWidth: { gemini: hostile } },
      "gemini-3.1-pro"
    ),
    1
  );
  assert.equal(
    state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: hostile }, "gemini-3.1-pro"),
    1
  );
  assert.equal(
    state.resolveAntigravityLeaseWidth(
      { antigravityLeaseWidth: { gemini: { __proto__: null } } },
      "gemini-3.1-pro"
    ),
    1
  );
  // Truncated JSON still lands on the parse-failure fallback.
  assert.equal(
    state.resolveAntigravityLeaseWidth('{"antigravityLeaseWidth":', "gemini-3.1-pro"),
    1
  );
});

test("a partial family map stays silent for other families by design", () => {
  const warnings: string[] = [];
  const originalWarn = console.warn;
  console.warn = (message?: unknown) => {
    warnings.push(String(message));
  };
  try {
    // A gemini-only map on a connection that also serves claude is a legitimate
    // configuration, so it must NOT warn: the other family just keeps the
    // default. A typo in a family name is indistinguishable from this case, so
    // the diagnosable signal is the saturated width in the 503, not a warning.
    assert.equal(
      state.resolveAntigravityLeaseWidth(
        { antigravityLeaseWidth: { gemini: 2 } },
        "claude-sonnet-4-5"
      ),
      1
    );
    assert.equal(warnings.length, 0);
    assert.equal(
      state.resolveAntigravityLeaseWidth({ antigravityLeaseWidth: { gemni: 2 } }, "gemini-3.1-pro"),
      1
    );
    assert.equal(warnings.length, 0);
  } finally {
    console.warn = originalWarn;
  }
});

test("a width written on the connection root is reported, not silently ignored", async () => {
  const selection = await import("../../src/sse/services/antigravityLeaseSelection.ts");
  const warnings: string[] = [];
  const originalWarn = console.warn;
  console.warn = (message?: unknown) => {
    warnings.push(String(message));
  };
  try {
    const connection = {
      id: "account-misplaced",
      antigravityLeaseWidth: 4,
      providerSpecificData: {},
    };
    const options = {
      provider: "antigravity",
      model: "gemini-3.1-pro",
      reserveAntigravityLease: true,
    };
    const result = selection.reserveAntigravityLeaseForSelection(
      "antigravity",
      connection,
      "gemini-3.1-pro",
      options
    );
    // The misplaced knob does not take effect; the default still applies.
    assert.ok(result.lease);
    assert.ok(warnings.some((w) => w.includes("belongs inside providerSpecificData")));
    selection.releaseRoutingLeaseFromCredentials({ routing: { leaseId: result.lease.id } });
  } finally {
    console.warn = originalWarn;
  }
});

test("release forgets the lease id in the ledger, not only the slot", () => {
  const first = state.tryAcquireAntigravityLease({
    connectionId: "account-ledger",
    requestedModel: "gemini-3.1-pro",
    now: 1_000,
    width: 2,
  });
  const second = state.tryAcquireAntigravityLease({
    connectionId: "account-ledger",
    requestedModel: "gemini-3.1-pro",
    now: 1_001,
    width: 2,
  });
  assert.equal(state.__leaseLedgerSizeForTests(), 2);
  if (first.kind === "acquired") assert.equal(state.releaseAntigravityLease(first.lease.id), true);
  assert.equal(state.__leaseLedgerSizeForTests(), 1);
  if (second.kind === "acquired")
    assert.equal(state.releaseAntigravityLease(second.lease.id), true);
  assert.equal(state.__leaseLedgerSizeForTests(), 0);
});

test("the pool-busy response names the saturated width when it is known", async () => {
  const lifecycle = await import("../../src/sse/services/antigravityLeaseLifecycle.ts");
  const withWidth = await lifecycle.buildAntigravityPoolBusyResponse(Date.now() + 30_000, 2).text();
  assert.ok(withWidth.includes("lease width 2 saturated"));
  const withoutWidth = await lifecycle.buildAntigravityPoolBusyResponse(Date.now() + 30_000).text();
  assert.ok(!withoutWidth.includes("lease width"));
});

test("a caller without a width fails closed to the default", () => {
  const ps = { antigravityLeaseWidth: 2 };
  const width = state.resolveAntigravityLeaseWidth(ps, "gemini-2.5-flash");
  assert.equal(width, 2);
  for (const requestId of ["s1", "s2"]) {
    assert.equal(
      state.tryAcquireAntigravityLease({
        connectionId: "shrink-1",
        requestedModel: "gemini-2.5-flash",
        requestId,
        now: 1_000,
        width,
      }).kind,
      "acquired"
    );
  }
  // Omitting the width must not inherit 2 from the entry: the default is the
  // only safe assumption when the configuration is not in hand.
  const noWidth = state.tryAcquireAntigravityLease({
    connectionId: "shrink-1",
    requestedModel: "gemini-2.5-flash",
    requestId: "s3",
    now: 1_001,
  });
  assert.equal(noWidth.kind, "busy");
});

test("family resolution follows the canonical id across the gemini/claude boundary", () => {
  // These aliases really exist: the requested id is gemini-*, the upstream id is
  // claude-*. A resolver keyed on the requested id would take the wrong family.
  const requested = "gemini-claude-sonnet-4-5-thinking";
  const canonical = state.canonicalizeAntigravityExactModel(requested);
  assert.equal(canonical, "claude-sonnet-4-6");

  const claudeWide = { antigravityLeaseWidth: { claude: 2 } };
  assert.equal(state.resolveAntigravityLeaseWidth(claudeWide, requested), 2);
  assert.equal(state.resolveAntigravityLeaseWidth(claudeWide, "claude-4-6-sonnet"), 2);
  // A claude-only map leaves gemini models at the default.
  assert.equal(state.resolveAntigravityLeaseWidth(claudeWide, "gemini-3.8-flash-medium"), 1);

  const geminiWide = { antigravityLeaseWidth: { gemini: 3 } };
  // Same requested id, but its canonical family is claude, so gemini: 3 must NOT apply.
  assert.equal(state.resolveAntigravityLeaseWidth(geminiWide, requested), 1);
  assert.equal(state.resolveAntigravityLeaseWidth(geminiWide, "gemini-3.8-flash-medium"), 3);

  // The width is honoured on the acquire path too, not only by the resolver.
  for (const requestId of ["c1", "c2"]) {
    assert.equal(
      state.tryAcquireAntigravityLease({
        connectionId: "claude-wide",
        requestedModel: "claude-4-6-sonnet",
        requestId,
        now: 1_000,
        width: state.resolveAntigravityLeaseWidth(claudeWide, "claude-4-6-sonnet"),
      }).kind,
      "acquired"
    );
  }

  // Hostile model ids cannot throw or select a family.
  for (const hostile of ["constructor", "__proto__", 123 as unknown as string, undefined]) {
    assert.equal(state.resolveAntigravityLeaseWidth(geminiWide, hostile), 1);
  }
});

test("selection surfaces the saturated width alongside the busy verdict", async () => {
  const { reserveAntigravityLeaseForSelection } =
    await import("@/sse/services/antigravityLeaseSelection.ts");
  const connection = { id: "sel-busy", providerSpecificData: { antigravityLeaseWidth: 2 } };
  const model = "gemini-2.5-flash";
  const first = reserveAntigravityLeaseForSelection("antigravity", connection, model, {
    reserveAntigravityLease: true,
    routingRequestId: "r1",
  });
  assert.ok(first.lease);
  assert.equal(state.resolveAntigravityLeaseWidth(connection.providerSpecificData, model), 2);
  const second = state.tryAcquireAntigravityLease({
    connectionId: "sel-busy",
    requestedModel: model,
    requestId: "second-slot",
    now: 1_000,
    width: 2,
  });
  assert.equal(second.kind, "acquired");
  const third = reserveAntigravityLeaseForSelection("antigravity", connection, model, {
    reserveAntigravityLease: true,
    routingRequestId: "r3",
  });
  assert.equal(third.busy?.leaseUnavailable, true);
  assert.equal(third.busy?.width, 2);
  state.releaseAntigravityLease(first.lease?.id);
  if (second.kind === "acquired") state.releaseAntigravityLease(second.lease.id);
});

test("misplaced-knob reporting survives hostile accessors and a polluted prototype", async () => {
  const { reportMisplacedAntigravityLeaseWidth } =
    await import("@/sse/services/antigravityLeaseWidth.ts");
  const warnings: string[] = [];
  const originalWarn = console.warn;
  console.warn = (message?: unknown) => {
    warnings.push(String(message));
  };
  try {
    const hostile = {
      id: "hostile-1",
      antigravityLeaseWidth: 2,
      get providerSpecificData(): unknown {
        throw new Error("getter must not run");
      },
    };
    assert.doesNotThrow(() => reportMisplacedAntigravityLeaseWidth(hostile));
    assert.equal(warnings.length, 1);
    assert.match(warnings[0] ?? "", /providerSpecificData/);

    // An inherited providerSpecificData must not read as a correct configuration.
    const proto = { providerSpecificData: { antigravityLeaseWidth: 2 } };
    const inherited = { __proto__: proto, antigravityLeaseWidth: 2 };
    assert.doesNotThrow(() => reportMisplacedAntigravityLeaseWidth(inherited));
    assert.equal(warnings.length, 2);
  } finally {
    console.warn = originalWarn;
  }
});

test("a hot misconfiguration is refreshed, and the cold one is evicted first", async () => {
  const { readAntigravityLeaseWidth } = await import("@/sse/services/antigravityLeaseWidth.ts");
  state.__resetAntigravityRoutingStateForTests();
  const warnings: string[] = [];
  const originalWarn = console.warn;
  console.warn = (message?: unknown) => {
    warnings.push(String(message));
  };
  try {
    const read = (id: string, value: unknown) =>
      readAntigravityLeaseWidth(value, `family gemini (connection ${id})`);
    for (let i = 0; i < 64; i += 1) read(`c${i}`, `bad-${i}`);
    assert.equal(warnings.length, 64);
    // Re-reading c0 is deduped AND makes it the most recently used signature.
    read("c0", "bad-0");
    assert.equal(warnings.length, 64);
    // A new signature evicts the coldest one (c1), not the refreshed c0.
    read("new", "bad-new");
    assert.equal(warnings.length, 65);
    read("c0", "bad-0");
    assert.equal(warnings.length, 65); // still resident, still deduped
    read("c1", "bad-1");
    assert.equal(warnings.length, 66); // evicted earlier, so it reports again
  } finally {
    console.warn = originalWarn;
    state.__resetAntigravityRoutingStateForTests();
  }
});
test("selection never executes a hostile providerSpecificData getter", async () => {
  const { reserveAntigravityLeaseForSelection } =
    await import("@/sse/services/antigravityLeaseSelection.ts");
  const connection = {
    id: "getter-1",
    get providerSpecificData(): unknown {
      throw new Error("getter must not run");
    },
  };
  const result = reserveAntigravityLeaseForSelection(
    "antigravity",
    connection,
    "gemini-2.5-flash",
    {
      reserveAntigravityLease: true,
      routingRequestId: "getter-req",
    }
  );
  // The width falls back to the default and selection still works.
  assert.ok(result.lease);
  state.releaseAntigravityLease(result.lease?.id);

  const proto = { providerSpecificData: { antigravityLeaseWidth: 4 } };
  const inherited = { __proto__: proto, id: "inherited-1" };
  const second = reserveAntigravityLeaseForSelection("antigravity", inherited, "gemini-2.5-flash", {
    reserveAntigravityLease: true,
    routingRequestId: "inherited-req",
  });
  // An inherited providerSpecificData is not configuration: width stays 1, so a
  // second acquire without a width is fenced rather than widened to 4.
  assert.ok(second.lease);
  const busy = state.tryAcquireAntigravityLease({
    connectionId: "inherited-1",
    requestedModel: "gemini-2.5-flash",
    requestId: "inherited-other",
    now: 1_000,
  });
  assert.equal(busy.kind, "busy");
  state.releaseAntigravityLease(second.lease?.id);
});

test("the misplaced-knob warning strips control characters from the connection id", async () => {
  const { reportMisplacedAntigravityLeaseWidth } =
    await import("@/sse/services/antigravityLeaseWidth.ts");
  const warnings: string[] = [];
  const originalWarn = console.warn;
  console.warn = (message?: unknown) => {
    warnings.push(String(message));
  };
  try {
    reportMisplacedAntigravityLeaseWidth({
      id: "conn-\nFORGED LOG LINE\u001b[31m",
      antigravityLeaseWidth: 2,
    });
    assert.equal(warnings.length, 1);
    assert.doesNotMatch(warnings[0] ?? "", /FORGED LOG LINE\n/);
    assert.equal((warnings[0] ?? "").includes("\n"), false);
    assert.equal((warnings[0] ?? "").includes("\u001b"), false);
  } finally {
    console.warn = originalWarn;
  }
});
test("a family key with control characters cannot forge extra log lines", async () => {
  const { readAntigravityLeaseWidth } = await import("@/sse/services/antigravityLeaseWidth.ts");
  const warnings: string[] = [];
  const originalWarn = console.warn;
  console.warn = (message?: unknown) => {
    warnings.push(String(message));
  };
  try {
    // The family name reaches the warning label when its value is unusable.
    readAntigravityLeaseWidth("nope", "family gemini\nFORGED\u2028LINE");
    assert.equal(warnings.length, 1);
    const line = warnings[0] ?? "";
    assert.equal(line.includes("\n"), false);
    assert.equal(line.includes("\u2028"), false);
  } finally {
    console.warn = originalWarn;
  }
});
