import type { CommandRunInput } from "claude-code";
import { expect, mock, test } from "claude-code/testing";

const key = "fixture-profile";
const sessionId = "6ba7b810-9dad-4d11-80b4-00c04fd430c8";
const scope = "fixture-binding";
const targets = ["planner", "executor", "reviewer"].map((role) => ({
  stepId: role,
  route: "antigravity/claude-opus-4-6",
  efforts: ["medium", "high"],
  connectionIds: [`account-${role}`],
}));
const executable = {
  primaryStepId: "executor",
  fallbackStepIds: [],
  reasoningMode: "explicit",
  reasoningEffort: "medium",
};
const current = {
  profileId: key,
  ownerMode: "gateway",
  revision: 7,
  roles: {
    planner: { ...executable, primaryStepId: "planner" },
    executor: executable,
    reviewer: { ...executable, primaryStepId: "reviewer" },
  },
};
const reply = {
  profile: current,
  capabilities: {
    roles: Object.fromEntries(
      targets.map((target) => [
        target.stepId,
        {
          targets,
          efforts: target.efforts,
          reasoningModes: ["inherit", "provider-default", "explicit"],
        },
      ])
    ),
  },
};
const commandInput = (args: string): CommandRunInput => ({
  command: "omni-orchestrator",
  args,
  origin: { kind: "composer" },
  presentation: { isFullscreen: true, columns: 80 },
});
const ok = (value: unknown) => ({
  value: { content: [], structuredContent: value, isError: false },
});

test("opens a terminal pane and edits one role using the confirmed revision", async ($, on) => {
  let revision = 7;
  let opened = false;
  on("session.id", () => ({ value: sessionId }));
  on("ui.open", (_, event) => {
    expect(event.id).toBe("omniroute-orchestrator");
    opened = true;
    return { value: { isPlaced: true } };
  });
  on("mcp.call", (_, event) => {
    expect(event.server).toBe("omniroute");
    if (event.tool === "omniroute_orchestration_bind_session") {
      expect(event.args).toEqual({ profileId: key, sessionId });
      return ok({ profileId: key, status: "observed" });
    }
    if (event.tool === "omniroute_orchestration_patch_profile") {
      expect(event.args).toEqual({
        profileId: key,
        expectedRevision: 7,
        patch: { roles: { executor: { ...executable, reasoningEffort: "high" } } },
      });
      revision += 1;
      return ok({
        profile: {
          ...current,
          revision,
          roles: {
            ...current.roles,
            executor: { ...executable, reasoningEffort: "high" },
          },
        },
      });
    }
    if (event.tool === "omniroute_orchestration_get_activity") {
      return ok({ observed: true, profileId: key, bindings: [{ bindingId: scope }] });
    }
    expect(event.tool).toBe("omniroute_orchestration_get_profile");
    return ok({ ...reply, profile: { ...current, revision } });
  });
  const selected = await $.command.run(commandInput(`mode gateway ${key}`));
  expect(selected.text).toContain("revision 7");
  await $.command.run(commandInput(""));
  expect(opened).toBe(true);
  const changed = await $.command.run(commandInput("effort executor high"));
  expect(changed.text).toContain("revision 8");
  expect(changed.text).toContain(
    "executor · antigravity/claude-opus-4-6 [account-executor] · explicit high"
  );
  expect(changed.text).toContain(
    "planner · antigravity/claude-opus-4-6 [account-planner] · explicit medium"
  );
});

test("offers text status when the host cannot place the pane", async ($, on) => {
  on("session.id", () => ({ value: sessionId }));
  on("ui.open", () => ({ value: { isPlaced: false, reason: "No terminal surface" } }));
  on("mcp.call", (_, event) => {
    expect(event.tool).toBe("omniroute_orchestration_get_profile");
    return ok({ profiles: [{ profileId: key, ownerMode: "gateway", revision: 7 }] });
  });
  const result = await $.command.run(commandInput(""));
  expect(result.text).toContain("Session unbound");
  expect(result.text).toContain("fixture-profile");
});

test("refuses cancellation when the wire session did not match", async ($, on) => {
  on("session.id", () => ({ value: sessionId }));
  on("mcp.call", (_, event) => {
    if (event.tool === "omniroute_orchestration_bind_session")
      return ok({ profileId: key, status: "pending" });
    if (event.tool === "omniroute_orchestration_get_activity") {
      return ok({ observed: false, profileId: key, bindings: [{ bindingId: scope }] });
    }
    expect(event.tool).toBe("omniroute_orchestration_get_profile");
    return ok(reply);
  });
  await $.command.run(commandInput(`mode gateway ${key}`));
  const result = await $.command.run(commandInput(`cancel ${scope}`));
  expect(result.exitCode).toBe(1);
  expect(result.text).toContain("verified session");
});

test("reports a stale profile conflict and never confirms its requested effort", async ($, on) => {
  on("session.id", () => ({ value: sessionId }));
  on("mcp.call", (_, event) => {
    if (event.tool === "omniroute_orchestration_patch_profile") {
      return {
        value: {
          content: [{ type: "text", text: '{"code":"profile_revision_conflict"}' }],
          isError: true,
        },
      };
    }
    if (event.tool === "omniroute_orchestration_bind_session")
      return ok({ profileId: key, status: "observed" });
    if (event.tool === "omniroute_orchestration_get_activity")
      return ok({ observed: true, profileId: key });
    expect(event.tool).toBe("omniroute_orchestration_get_profile");
    return ok(reply);
  });
  await $.command.run(commandInput(`mode gateway ${key}`));
  const failed = await $.command.run(commandInput("effort executor high"));
  expect(failed.text).toContain("revision conflict");
  const status = await $.command.run(commandInput("status"));
  expect(status.text).toContain(
    "executor · antigravity/claude-opus-4-6 [account-executor] · explicit medium"
  );
});

test("draws independent terminal selectors and stops refreshing a hidden pane", async ($, on) => {
  const clock = mock.clock(on);
  let reads = 0;
  let changedRole: unknown;
  on("session.id", () => ({ value: sessionId }));
  on("ui.panes", () => ({ value: [] }));
  on("mcp.call", (_, event) => {
    if (event.tool === "omniroute_orchestration_bind_session")
      return ok({ profileId: key, status: "observed" });
    if (event.tool === "omniroute_orchestration_get_activity")
      return ok({ observed: true, profileId: key });
    if (event.tool === "omniroute_orchestration_patch_profile") {
      const patch = event.args.patch as { roles: Record<string, unknown> };
      changedRole = Object.keys(patch.roles);
      return ok({ profile: { ...current, revision: 8 } });
    }
    expect(event.tool).toBe("omniroute_orchestration_get_profile");
    reads += 1;
    return ok(reply);
  });
  await $.command.run(commandInput(`mode gateway ${key}`));
  const pane = await $.ui.mount({
    plugin: "omniroute",
    component: "Pane",
    requestId: "omniroute-orchestrator",
    surface: "terminal",
    viewport: { columns: 100, rows: 30 },
    props: {
      title: "OmniRoute Orchestrator",
      isFocused: true,
      bodyColumns: 60,
      placement: "inline",
      scroll: { offset: 0, bodyRows: 10 },
      view: {},
    },
  });
  expect(await pane.find({ key: "effort-planner" })).toBeDefined();
  expect(await pane.find({ key: "effort-executor" })).toBeDefined();
  expect(await pane.find({ key: "effort-reviewer" })).toBeDefined();
  await pane.select({ key: "effort-reviewer", value: "high" });
  expect(changedRole).toEqual(["reviewer"]);
  await pane.unmount();
  const oldReads = reads;
  await clock.advance(60_000);
  expect(reads).toBe(oldReads);
});

test("updates the planner without changing the executor or reviewer", async ($, on) => {
  on("session.id", () => ({ value: sessionId }));
  on("mcp.call", (_, event) => {
    if (event.tool === "omniroute_orchestration_bind_session")
      return ok({ profileId: key, status: "observed" });
    if (event.tool === "omniroute_orchestration_get_activity")
      return ok({ observed: true, profileId: key });
    if (event.tool === "omniroute_orchestration_patch_profile") {
      const planner = { ...current.roles.planner, reasoningEffort: "high" };
      expect(event.args).toEqual({
        profileId: key,
        expectedRevision: 7,
        patch: { roles: { planner } },
      });
      return ok({ profile: { ...current, revision: 8, roles: { ...current.roles, planner } } });
    }
    expect(event.tool).toBe("omniroute_orchestration_get_profile");
    return ok(reply);
  });
  await $.command.run(commandInput(`mode gateway ${key}`));
  const changed = await $.command.run(commandInput("effort planner high"));
  expect(changed.text).toContain(
    "planner · antigravity/claude-opus-4-6 [account-planner] · explicit high"
  );
  expect(changed.text).toContain(
    "executor · antigravity/claude-opus-4-6 [account-executor] · explicit medium"
  );
  expect(changed.text).toContain(
    "reviewer · antigravity/claude-opus-4-6 [account-reviewer] · explicit medium"
  );
});

test("retries a failed new session association without reusing an old binding", async ($, on) => {
  const nextSessionId = "6ba7b810-9dad-4d11-80b4-00c04fd430c9";
  let activeId = sessionId;
  const associated: unknown[] = [];
  on("session.id", () => ({ value: activeId }));
  on("mcp.call", (_, event) => {
    if (event.tool === "omniroute_orchestration_bind_session") {
      associated.push(event.args.sessionId);
      if (activeId === nextSessionId && associated.length === 2) {
        return { value: { content: [], isError: true } };
      }
      return ok({ profileId: key, status: activeId === sessionId ? "observed" : "pending" });
    }
    if (event.tool === "omniroute_orchestration_get_activity") {
      expect(event.args).toEqual({ sessionId: activeId });
      return ok({
        observed: activeId === sessionId,
        profileId: key,
        bindings: [{ bindingId: scope }],
      });
    }
    expect(event.tool).toBe("omniroute_orchestration_get_profile");
    return ok(reply);
  });
  await $.command.run(commandInput(`mode gateway ${key}`));
  activeId = nextSessionId;
  const failed = await $.command.run(commandInput("status"));
  expect(failed.exitCode).toBe(1);
  const status = await $.command.run(commandInput("status"));
  expect(status.text).toContain("Session unbound");
  expect(associated).toEqual([sessionId, nextSessionId, nextSessionId]);
  const stale = await $.command.run(commandInput(`trace ${scope}`));
  expect(stale.exitCode).toBe(1);
  expect(stale.text).toContain("verified session");
});
