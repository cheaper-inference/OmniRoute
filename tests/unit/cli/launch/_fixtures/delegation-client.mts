import type { AgentInfo } from "claude-code";
import { expect, test, mock } from "claude-code/testing";
test("read-only analyses in one client", async ($, on) => {
  const agents: AgentInfo[] = [];
  let refuse = false;
  const answers = [
    "Start read-only analyses",
    "Source",
    "Retry",
    "Start read-only analyses",
    "Retry",
    "Start read-only analyses",
  ];
  const sent: string[] = [];
  let draft = "";
  let fills = 0;
  mock.env(on, { OMNIROUTER_SESSION_ID: "launch", CLAUDE_CODE_SUBAGENT_MODEL: "cx/test" });
  mock.clock(on);
  mock.store(on, {});
  on("session.start", () => ({ cwd: "/test" }));
  on("session.root", () => ({ value: "/test" }));
  on("session.model", () => ({ value: "cx/test" }));
  on("session.id", () => ({ value: "local" }));
  on("command.register", () => ({ value: { command: "omni-delegate" } }));
  on("agent.register", ($, e) => {
    expect(e.tools).toEqual(["Read", "Glob", "Grep"]);
    return { value: { agent: "omniroute-delegation:reader" } };
  });
  on("ui.status", () => ({ value: undefined }));
  on("ui.log", ($, e) => {
    expect(e.text).not.toContain("Which scope");
    return { value: undefined };
  });
  on("agent.limits", () => ({ value: { depth: 1, concurrent: 3, isBackgroundEnabled: true } }));
  on("agent.list", () => ({ value: agents }));
  on("session.usage", () => ({
    value: {
      startedAt: 0,
      context: { window: 100000 },
      rateLimits: [{ kind: "five_hour", percentUsed: 20 }],
    },
  }));
  on("tool.check", ($, e) => ({ decision: refuse && e.tool === "Agent" ? "deny" : "allow" }));
  on("tool.call", ($, e) => {
    if (e.tool !== "AskUserQuestion" || !Array.isArray(e.questions))
      return { deny: "No other tool is expected" };
    return { result: { answers: { [e.questions[0].question]: answers.shift() } } };
  });
  on("agent.spawn", ($, e) => {
    const agentId = "a" + (agents.length + 1);
    agents.push({
      id: agentId,
      description: e.description,
      type: "omniroute-delegation:reader",
      status: "running",
      kind: "local_agent",
      taskStatus: "running",
      label: "Analysis",
      startTime: 0,
      cwd: "/test",
      tokenCount: 100,
      tokenSamples: [],
      hasRow: true,
      lastRequest: { at: 0, model: "cx/answered", effort: "high" },
      usage: [
        {
          model: "cx/answered",
          input_tokens: 70,
          output_tokens: 10,
          cache_read_input_tokens: 10,
          cache_creation_input_tokens: 10,
        },
      ],
      spawnedBy: "omniroute-delegation",
    });
    return { agentId, model: e.model ?? "cx/test" };
  });
  on("agent.report", ($, e) => ({ text: e.text, review: "off" }));
  on("session.send", ($, e) => {
    sent.push(e.text);
    return { isDelivered: true };
  });
  on("prompt.read", () => ({ value: { text: "", cursor: 0 } }));
  on("prompt.fill", ($, e) => {
    fills++;
    if (fills === 1) return { isFilled: false };
    if (fills === 2) throw new Error("Dialog interrupted");
    draft = e.text;
    return { isFilled: true };
  });
  await $.session.start({ cwd: "/test", surface: "terminal", isInteractive: true });
  const run = async (command: string, args = "") =>
    (
      await $.command.run({
        command: "omni-" + command,
        args,
        origin: { kind: "composer" },
        presentation: { isFullscreen: false, columns: 80 },
      })
    ).text;
  const report = async (i: number, text: string, status: "completed" | "failed" = "completed") => {
    const active = agents[i - 1];
    if (!active) throw new Error("Fixture agent does not exist.");
    active.status = status;
    await $.agent.report({
      agentId: "a" + i,
      subagentType: "omniroute-delegation:reader",
      status,
      text,
      provider: { plugin: "omniroute-delegation", tier: "user" },
    });
  };
  const fixture = "A | B | C";
  expect(agents.length).toBe(0);
  const initial = await run("delegate", fixture);
  expect(initial).toContain("Reader 1 · running");
  expect(initial).toContain("cx/answered · effort high");
  expect(initial).toContain("five_hour 80.0% left");
  expect(await run("status")).toEqual(initial);
  expect(agents.length).toBe(3);
  await report(1, JSON.stringify({ question: "Which scope?", options: ["Source", "Tests"] }));
  await report(2, "Evidence in unit tests");
  await report(3, "", "failed");
  await $.session.start({ cwd: "/test", surface: "terminal", isInteractive: true });
  expect(await run("status")).toContain("Awaiting your answer");
  expect(await run("finish", "Apply the fix")).toContain("Wait");
  await Promise.all([run("questions"), run("questions")]);
  expect(sent.length).toBe(1);
  expect(await run("retry", "3")).toContain("queued");
  expect(sent.length).toBe(2);
  await report(1, "Done");
  await report(3, "Done");
  for (let attempt = 0; attempt < 2; attempt++) {
    await run("finish", "Apply the fix");
    expect(draft).toBe("");
    expect(await run("status")).toContain("Review the reports");
  }
  expect(await run("finish", "Apply the fix")).toContain("draft");
  expect(await run("finish", "Apply the fix")).toContain("Wait");
  expect(draft).toContain("Apply the fix");
  expect(fills).toBe(3);
  expect(await run("delegate", fixture)).toContain("running");
  await report(4, JSON.stringify({ question: "Which scope?", options: ["Source", "Tests"] }));
  await report(5, "   ");
  expect(await run("status")).toContain("Reader 2 · failed");
  const second = agents[4];
  if (!second) throw new Error("Missing reader");
  second.status = "running";
  expect(await run("retry", "2")).toContain("unavailable");
  second.status = "completed";
  second.spawnedBy = "different-plugin";
  expect(await run("retry", "2")).toContain("unavailable");
  second.spawnedBy = "omniroute-delegation";
  expect(await run("retry", "2")).toContain("queued");
  expect(await run("retry", "2")).toContain("Only a failed analysis");
  expect(await run("cancel")).toContain("cancelled");
  await report(5, "Late answer");
  expect(await run("questions")).toContain("No open");
  expect(await run("status")).toContain("unconfirmed");
  expect(await run("delegate", fixture)).toContain("unavailable");
  await report(6, "Stopped");
  refuse = true;
  expect(await run("delegate", fixture)).toContain("denied");
  expect(agents.length).toBe(6);
  expect(await run("retry", "1")).toContain("Only a failed analysis");
  expect(await run("cancel")).toContain("cancelled");
  expect(await run("questions")).toContain("No open");
  expect(sent.length).toBe(3);
});
