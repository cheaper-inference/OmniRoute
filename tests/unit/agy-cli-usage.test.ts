/**
 * usage/agyCli.ts — the quota read on the ACP transport.
 *
 * The fixture below is the real output of `agy usage --output-format json` on
 * agy 1.5.24, including the two cases that matter: a spent weekly window whose
 * 5-hour bucket is `disabled` (reported with `remaining_fraction: 1`), and a
 * fraction of 0.997 that must not round up to "full".
 */
import test from "node:test";
import assert from "node:assert/strict";

import {
  agyUsageArgs,
  buildAgyCliUsage,
  clearAgyUsageBackoff,
  getAgyCliUsage,
  missingAgyUsageMessage,
  readAgyUsage,
} from "../../open-sse/services/usage/agyCli.ts";

const REAL_USAGE = JSON.stringify({
  conversation_id: "",
  status: "SUCCESS",
  response: "Gemini Models\tWeekly Limit Remaining\t100%\t2026-12-10T22:26:10Z\n",
  command: {
    name: "usage",
    data: {
      groups: [
        {
          name: "Gemini Models",
          buckets: [
            {
              id: "gemini-weekly",
              name: "Weekly Limit Remaining",
              window: "weekly",
              remaining_fraction: 0.9971463084220886,
              reset_time: "2026-12-10T22:26:10Z",
            },
            {
              id: "gemini-5h",
              name: "Five Hour Limit Remaining",
              window: "5h",
              remaining_fraction: 1,
              reset_time: "2026-12-04T20:31:22Z",
            },
          ],
        },
        {
          name: "Claude and GPT models",
          buckets: [
            {
              id: "3p-weekly",
              name: "Weekly Limit Remaining",
              window: "weekly",
              remaining_fraction: 0,
              reset_time: "2026-12-06T12:57:17Z",
            },
            {
              id: "3p-5h",
              name: "Five Hour Limit Remaining",
              window: "5h",
              disabled: true,
              remaining_fraction: 1,
            },
          ],
        },
      ],
    },
  },
});

test("the CLI report becomes the two family windows with agyUsage provenance", () => {
  const usage = buildAgyCliUsage(REAL_USAGE, "Google AI Pro");

  assert.equal(usage.quotaSource, "agyUsage");
  assert.equal(usage.plan, "Google AI Pro");
  assert.deepEqual(
    usage.quotaGroups.map((group) => group.id),
    ["gemini", "claude_gpt"]
  );

  const geminiWeekly = usage.quotas.gemini_weekly;
  assert.equal(geminiWeekly.quotaSource, "agyUsage");
  assert.equal(geminiWeekly.window, "weekly");
  // 0.997 is 99.7%, not 100%: the remaining fraction must survive intact.
  assert.ok(geminiWeekly.remainingPercentage !== undefined);
  assert.ok(geminiWeekly.remainingPercentage < 99.75);
  assert.ok(geminiWeekly.remainingPercentage > 99.65);
  assert.equal(new Date(geminiWeekly.resetAt ?? "").toISOString(), "2026-12-10T22:26:10.000Z");

  // A full bucket with a reset time is not "unlimited": it resets.
  assert.equal(usage.quotas.gemini_session.unlimited, false);
  assert.equal(usage.quotas.gemini_session.used, 0);

  assert.equal(usage.quotas.claude_gpt_weekly.used, 1000);
  assert.equal(usage.quotas.claude_gpt_weekly.remainingPercentage, 0);

  // `disabled` means "does not apply", never "100% free".
  assert.equal(usage.quotas.claude_gpt_session, undefined);
  assert.equal(usage.quotaGroups[1].windows.session, undefined);
});

test("the version decides how the CLI is asked", () => {
  assert.deepEqual(agyUsageArgs("1.5.24", 45_000), ["usage", "--output-format", "json"]);
  assert.deepEqual(agyUsageArgs("1.5.22", 45_000), ["usage", "--output-format", "json"]);
  assert.deepEqual(agyUsageArgs("1.5.21", 45_000), [
    "-p",
    "/usage",
    "--output-format",
    "json",
    "--print-timeout",
    "45s",
  ]);
  // An unreadable version takes the widest-compatible form.
  assert.deepEqual(agyUsageArgs(null, 45_000).slice(0, 2), ["-p", "/usage"]);
});

test("a report without groups is a failure, not an empty quota", () => {
  assert.throws(() => buildAgyCliUsage("not json"));
  const noGroups = buildAgyCliUsage(JSON.stringify({ status: "SUCCESS", command: { data: {} } }));
  assert.deepEqual(noGroups.quotas, {});
  assert.deepEqual(noGroups.quotaGroups, []);
});

test("readAgyUsage runs the version probe and the report for the account's home", async () => {
  const calls: Array<{ args: string[]; timeoutMs: number }> = [];
  const usage = await readAgyUsage("/fake/agy", {
    home: null,
    run: async (run) => {
      calls.push({ args: run.args, timeoutMs: run.timeoutMs });
      return run.args.includes("--version") ? "1.5.24\n" : REAL_USAGE;
    },
  });

  assert.equal(calls.length, 2);
  assert.deepEqual(calls[0].args, ["--version"]);
  assert.deepEqual(calls[1].args, ["usage", "--output-format", "json"]);
  assert.equal(calls[1].timeoutMs > 0, true);
  assert.equal(usage.quotaSource, "agyUsage");
});

test("a missing binary is a message, not a throw", () => {
  assert.match(missingAgyUsageMessage(null), /was not found/);
  assert.match(missingAgyUsageMessage("/home/acct"), /for the account at \/home\/acct/);
  assert.match(missingAgyUsageMessage(null), /move this connection back to HTTP/);
});

test("a failed reading is backed off, and a success clears it", async () => {
  clearAgyUsageBackoff();
  let usageAttempts = 0;
  let now = 1_000_000;
  const failing = async (run: { args: string[] }) => {
    if (run.args.includes("--version")) return "1.5.24\n";
    usageAttempts += 1;
    throw new Error("agy exited 1");
  };

  const first = await getAgyCliUsage(
    { id: "c", provider: "agy", providerSpecificData: { transport: "acp" } },
    { binary: "/fake/agy", run: failing, now: () => now }
  );
  assert.equal(usageAttempts, 1);
  assert.match(first.message ?? "", /agy exited 1/);

  const second = await getAgyCliUsage(
    { id: "c", provider: "agy", providerSpecificData: { transport: "acp" } },
    { binary: "/fake/agy", run: failing, now: () => now }
  );
  assert.equal(usageAttempts, 1, "the backoff window must not spawn again");
  assert.match(second.message ?? "", /backoff/);

  // Past the window it tries again, and a success drops the backoff.
  now += 11 * 60 * 1000;
  const third = await getAgyCliUsage(
    { id: "c", provider: "agy", providerSpecificData: { transport: "acp" } },
    {
      binary: "/fake/agy",
      run: async (run) => (run.args.includes("--version") ? "1.5.24" : REAL_USAGE),
      now: () => now,
    }
  );
  assert.equal(usageAttempts, 1);
  assert.deepEqual(Object.keys(third.quotas), [
    "gemini_weekly",
    "gemini_session",
    "claude_gpt_weekly",
  ]);
  assert.equal(third.message, undefined);
});

test("manual retry bypasses the failed account's backoff without clearing another home", async () => {
  clearAgyUsageBackoff();
  const account = (agyHome: string) => ({
    provider: "agy-acp",
    providerSpecificData: { agyHome, agyStorage: "file" },
  });
  let reads = 0;
  const opts = {
    binary: "/fake/retry",
    now: () => 1_000,
    run: async ({ args }: { args: string[] }) => {
      if (args[0] === "--version") return "1.5.30";
      if (++reads <= 2) throw new Error("unavailable");
      return REAL_USAGE;
    },
  };
  await getAgyCliUsage(account("aaaabbbb"), opts);
  await getAgyCliUsage(account("ccccdddd"), opts);
  const fresh = await getAgyCliUsage(account("aaaabbbb"), { ...opts, forceRefresh: true });
  assert.ok(fresh.quotas.gemini_weekly);
  assert.match((await getAgyCliUsage(account("ccccdddd"), opts)).message ?? "", /backoff/);
  assert.equal(reads, 3);
});

test("a current CLI plan beats a cached tier from an earlier sign-in", () => {
  const report = JSON.parse(REAL_USAGE);
  report._meta = { plan: "Google AI Pro" };
  const reading = buildAgyCliUsage(JSON.stringify(report), "Google AI Pro · Trial");
  assert.equal(reading.plan, "Google AI Pro");
});

test("both CLI probes run in the selected account and preserve its exact plan", async () => {
  const { currentHome, homeOf } = await import("../../open-sse/services/agyCliPlatform.ts");
  const homes: Array<string | null> = [];
  const agyHome = "abcd1234";
  const usage = await getAgyCliUsage(
    { provider: "agy-acp", providerSpecificData: { agyHome, agyStorage: "file" } },
    {
      binary: "/fake/agy-isolated",
      run: async ({ args }) => {
        homes.push(currentHome());
        if (args.includes("--version")) return "1.5.30";
        return JSON.stringify({ ...JSON.parse(REAL_USAGE), _meta: { plan: "Paid Pro" } });
      },
    }
  );
  assert.deepEqual(homes, [homeOf(agyHome), homeOf(agyHome)]);
  assert.equal(usage.plan, "Paid Pro");
});

test("an unverified Windows home returns no cached plan or quota", async (t) => {
  if (process.platform !== "win32") return t.skip("Windows migration");
  let calls = 0;
  const usage = await getAgyCliUsage(
    { provider: "agy-acp", providerSpecificData: { agyHome: "abc12345", agyTier: "Trial" } },
    {
      binary: "/fake/old-profile",
      run: async () => {
        calls++;
        return REAL_USAGE;
      },
    }
  );
  assert.equal(calls, 0);
  assert.match(usage.message ?? "", /sign-in/i);
  assert.equal(usage.plan, "Unknown");
  assert.deepEqual(usage.quotas, {});
});

test("a missing ACP home cannot supply a cached tier", async () => {
  let calls = 0;
  const usage = await getAgyCliUsage(
    { provider: "agy-acp", providerSpecificData: { agyTier: "Trial" } },
    {
      binary: "/fake/missing-profile",
      run: async () => {
        calls++;
        return REAL_USAGE;
      },
    }
  );
  assert.equal(calls, 0);
  assert.equal(usage.plan, "Unknown");
  assert.deepEqual(usage.quotas, {});
  assert.match(usage.message ?? "", /home|sign-in/i);
});

test("a missing plan stays unknown", () => {
  const usage = buildAgyCliUsage(REAL_USAGE);
  assert.equal(usage.plan, "Unknown");
});

test("a supplied route overrides the outer attempt without another pool lookup", async (t) => {
  const { connectionProxyEnv } = await import("../../open-sse/services/agyCliProxy.ts");
  const { connectionProxyTestOverride } =
    await import("../../open-sse/services/connectionProxyFetch.ts");
  const { runWithDirectFetchContext, runWithProxyContext } =
    await import("../../open-sse/utils/proxyFetch.ts");
  const outer = "http://outer.invalid:8080";
  const selected = "http://selected.invalid:8080";
  let lookups = 0;
  t.after(() => {
    connectionProxyTestOverride.resolveProxyForConnection = null;
  });
  connectionProxyTestOverride.resolveProxyForConnection = async () => {
    lookups++;
    return null;
  };
  await runWithProxyContext(
    outer,
    async () => {
      assert.equal((await connectionProxyEnv("pinned")).HTTPS_PROXY, outer);
      assert.equal((await connectionProxyEnv("other", { proxy: selected })).HTTPS_PROXY, selected);
      const direct = await connectionProxyEnv("off", {
        proxy: null,
        directBy: "connection-disabled",
      });
      assert.equal(direct.https_proxy, "");
      assert.deepEqual(await connectionProxyEnv(undefined, { proxy: null }), {});
      await assert.rejects(connectionProxyEnv("failed", null), /assigned proxy is unavailable/i);
    },
    { noFastFail: true }
  );
  await runWithDirectFetchContext(async () => {
    const env = await connectionProxyEnv("other", { proxy: selected });
    assert.equal(env.HTTPS_PROXY, selected);
    assert.equal(env.NO_PROXY, "");
    assert.equal(env.no_proxy, "");
  });
  assert.equal(lookups, 0);
  await assert.rejects(connectionProxyEnv("failed"), /assigned proxy is unavailable/i);
  assert.equal(lookups, 1);
});

test("a proxy failure skips the health verdict, but a signed-out CLI still needs login", async () => {
  const proxy = "http://fixture:example@selected.invalid:8080";
  const probe = (failure: string) =>
    getAgyCliUsage(
      { provider: "agy-acp", providerSpecificData: { agyHome: "abcd1234", agyStorage: "file" } },
      {
        binary: "/fake/agy-proxy-probe",
        proxyDecision: { proxy },
        env: { ...process.env, NO_PROXY: "*", no_proxy: "*" },
        forceRefresh: true,
        run: async ({ args, env }) => {
          if (args[0] === "--version") return "1.5.30";
          if (env?.HTTPS_PROXY !== proxy || env.NO_PROXY || env.no_proxy) return REAL_USAGE;
          throw new Error(`agy exited 1: ${failure} (${proxy})`);
        },
      }
    );
  const blocked = await probe("proxyconnect tcp: connection refused");
  assert.equal(blocked.proxyUnavailable, true);
  assert.match(blocked.message ?? "", /assigned proxy is unavailable/i);
  const signedOut = await probe("not signed in");
  assert.equal(signedOut.proxyUnavailable, undefined);
  assert.match(signedOut.message ?? "", /not signed in/i);
  assert.doesNotMatch(JSON.stringify([blocked, signedOut]), /selected\.invalid|fixture:example/);
});
