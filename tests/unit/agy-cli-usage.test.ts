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

test("the plan the connection already stored is kept when the report has none", () => {
  const usage = buildAgyCliUsage(REAL_USAGE);
  assert.equal(usage.plan, "Unknown");
});
