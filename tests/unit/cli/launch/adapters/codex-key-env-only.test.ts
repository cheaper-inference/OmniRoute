// `omniroute launch codex` must keep the gateway key out of the Codex process arguments.
//
// With native images on, the launcher used to add `-c shell_environment_policy.set.OPENAI_API_KEY=<key>`.
// Process arguments are visible to other users of the machine (`ps`, /proc/<pid>/cmdline), and the plan
// check refuses a key in argv. The key is in the child environment instead: Codex hands its own
// environment to the image subprocesses (default shell policy), so nothing else needs to carry it.

import { test } from "node:test";
import assert from "node:assert/strict";

import adapter from "../../../../../bin/cli/launch/adapters/codex.mjs";
import { planLaunch } from "../../../../../bin/cli/launch/core/plan.mjs";
import { substitutePlan } from "../../../../../bin/cli/launch/core/execute.mjs";
import { PLACEHOLDERS } from "../../../../../bin/cli/launch/contract.mjs";
import { fixtureCtx } from "../_helpers/fixtureCtx.mjs";

const view = adapter.capabilities.modelList.view;
const GATEWAY_CREDENTIAL = "launch-credential-for-the-test-0001";

type Plan = {
  argv: string[];
  env: { set: Record<string, string>; unset: string[] };
  secretSites: Array<{ kind: string; key: string }>;
};

function ctxFor(env: Record<string, string>) {
  return fixtureCtx({ tool: adapter.id, viewSpec: view, env });
}

const IMAGES_ON = { OMNIROUTE_CODEX_NATIVE_IMAGES: "1" };

test("native images on: no argv entry sets OPENAI_API_KEY, the child env carries it", () => {
  const plan = adapter.plan(ctxFor(IMAGES_ON)) as Plan;

  assert.equal(
    plan.argv.some((arg) => arg.includes("OPENAI_API_KEY")),
    false,
    "no -c value names OPENAI_API_KEY"
  );
  assert.equal(
    plan.argv.some((arg) => arg.includes(PLACEHOLDERS.TOKEN)),
    false,
    "no argv entry holds the key"
  );
  assert.equal(plan.env.set.OPENAI_API_KEY, PLACEHOLDERS.TOKEN);
  assert.equal(plan.env.set.OMNIROUTE_API_KEY, PLACEHOLDERS.TOKEN);
  assert.ok(plan.secretSites.some((site) => site.kind === "env" && site.key === "OPENAI_API_KEY"));
});

test("native images on: the launch plan passes the plan check (no key in argv)", () => {
  const { plan } = planLaunch(adapter, ctxFor(IMAGES_ON)) as { plan: Plan };
  assert.equal(plan.env.set.OPENAI_API_KEY, PLACEHOLDERS.TOKEN);
});

test("native images on: the process arguments hold no key value after substitution", () => {
  const plan = adapter.plan(ctxFor(IMAGES_ON)) as Plan;
  const spawned = substitutePlan(plan as never, {
    token: GATEWAY_CREDENTIAL,
    stateDir: "/state",
    tmpDir: "/tmp/launch",
  }) as unknown as Plan;

  assert.equal(
    spawned.argv.some((arg) => arg.includes(GATEWAY_CREDENTIAL)),
    false,
    "the key value is not in the arguments"
  );
  assert.equal(spawned.env.set.OPENAI_API_KEY, GATEWAY_CREDENTIAL);
  assert.equal(spawned.env.set.OMNIROUTE_API_KEY, GATEWAY_CREDENTIAL);
});

test("native images on: the base URL is still passed to image subprocesses", () => {
  const plan = adapter.plan(ctxFor(IMAGES_ON)) as Plan;
  assert.ok(
    plan.argv.includes('shell_environment_policy.set.OPENAI_BASE_URL="http://127.0.0.1:20128/v1"')
  );
  assert.equal(plan.env.set.OPENAI_BASE_URL, "http://127.0.0.1:20128/v1");
});

test("native images off: no OPENAI_API_KEY in argv or env, same as before", () => {
  const plan = adapter.plan(ctxFor({})) as Plan;
  assert.equal(
    plan.argv.some((arg) => arg.includes("OPENAI_API_KEY")),
    false
  );
  assert.equal(plan.env.set.OPENAI_API_KEY, undefined);
  assert.ok(plan.env.unset.includes("OPENAI_API_KEY"));
  assert.deepEqual(plan.env.set, { OMNIROUTE_API_KEY: PLACEHOLDERS.TOKEN });
});
