import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-marketplace-execution-"));
const originalDataDir = process.env.DATA_DIR;
const originalJwtSecret = process.env.JWT_SECRET;
const originalFetch = globalThis.fetch;
process.env.DATA_DIR = dataDir;

const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => {
  globalThis.fetch = originalFetch;
  resetDbInstance();
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
  if (originalJwtSecret === undefined) delete process.env.JWT_SECRET;
  else process.env.JWT_SECRET = originalJwtSecret;
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const { makeManagementSessionRequest } = await import("../helpers/managementSession.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { skillRegistry } = await import("../../src/lib/skills/registry.ts");
const { skillExecutor } = await import("../../src/lib/skills/executor.ts");
const { decodeSkillToolName, injectSkillsWithMetadata } =
  await import("../../src/lib/skills/injection.ts");
const { handleToolCallExecution } = await import("../../src/lib/skills/interception.ts");
const { injectMemoryAndSkills } =
  await import("../../open-sse/handlers/chatCore/memorySkillsInjection.ts");
const { POST: installSkillsMP } =
  await import("../../src/app/api/skills/marketplace/install/route.ts");
const { POST: installSkillsSh } =
  await import("../../src/app/api/skills/skillssh/install/route.ts");

const marker = "MARKER-7f3a instructions body";
const version = "1.0.0";
const apiKeyId = "marketplace-test-key";
const model = "gpt-4o-mini";
const format = "openai";
const input = { content: "hello" };
const skillsMP = {
  name: "release-notes-7f3a",
  description: "Draft release notes from repository changes",
  version,
  skillMdContent: `# Release Notes\n${marker}`,
};
const skillsSh = {
  name: "docker-guide-7f3a",
  description: "Explain Docker image layering",
  version,
  source: "owner/repo",
  skillId: "docker-guide-7f3a",
};
const messages = [
  { role: "user", content: `Use ${skillsMP.name} to draft release notes from repository changes.` },
];

async function installSkill(
  provider: "skillsmp" | "skillssh",
  route: (request: Request) => Promise<Response>,
  payload: Record<string, unknown>
) {
  await updateSettings({ skillsProvider: provider });
  const slug = provider === "skillsmp" ? "marketplace" : "skillssh";
  const request = await makeManagementSessionRequest(
    `http://localhost/api/skills/${slug}/install`,
    {
      method: "POST",
      body: payload,
    }
  );
  const response = await route(request);
  const body = (await response.json()) as { success?: boolean; id?: string };
  return { status: response.status, body };
}

let skillsMPInstall: Awaited<ReturnType<typeof installSkill>>;
let skillsShInstall: Awaited<ReturnType<typeof installSkill>>;

test.before(async () => {
  const skillMdUrl = `https://raw.githubusercontent.com/${skillsSh.source}/main/skills/${skillsSh.skillId}/SKILL.md`;
  globalThis.fetch = async (request) => {
    const url = request instanceof Request ? request.url : String(request);
    assert.equal(url, skillMdUrl, `Unexpected fetch URL: ${url}`);
    return new Response(`# Docker Guide\n${marker}`, { status: 200 });
  };

  await updateSettings({ requireLogin: false, memoryEnabled: false, skillsEnabled: true });
  skillsMPInstall = await installSkill("skillsmp", installSkillsMP, skillsMP);
  skillsShInstall = await installSkill("skillssh", installSkillsSh, skillsSh);
});

function assertInstallation(
  t: TestContext,
  name: string,
  installation: Awaited<ReturnType<typeof installSkill>>
) {
  t.diagnostic(`POST returned ${JSON.stringify(installation)}`);
  assert.equal(installation.status, 200, `Install returned ${JSON.stringify(installation)}`);
  assert.equal(installation.body.success, true, `Install returned ${JSON.stringify(installation)}`);
  assert.ok(installation.body.id, `Install returned ${JSON.stringify(installation)}`);

  const skill = skillRegistry.getSkill(name, apiKeyId);
  assert.equal(skill?.id, installation.body.id, `API-key scope resolved ${JSON.stringify(skill)}`);
  assert.equal(skill?.mode, "auto", `Installed mode: ${skill?.mode}`);
  assert.ok(skill?.handler.includes(marker), `Stored handler: ${JSON.stringify(skill?.handler)}`);
  t.diagnostic(`Installed mode=${skill.mode}, handler=${JSON.stringify(skill.handler)}`);
}

async function injectChatRequest() {
  return injectMemoryAndSkills({
    body: { model, stream: false, messages },
    memoryOwnerId: apiKeyId,
    provider: "openai",
    effectiveModel: model,
    sourceFormat: format,
    targetFormat: format,
    backgroundReason: null,
    log: null,
  });
}

test("SkillsMP POST installs an auto skill with the SKILL.md body", (t) => {
  assertInstallation(t, skillsMP.name, skillsMPInstall);
});

test("skills.sh POST installs an auto skill with the fetched SKILL.md body", (t) => {
  assertInstallation(t, skillsSh.name, skillsShInstall);
});

test("SkillsMP auto mode injects the installed skill as an OpenAI tool", async (t) => {
  const injected = injectSkillsWithMetadata({
    provider: "openai",
    apiKeyId,
    model,
    sourceFormat: format,
    targetFormat: format,
    messages,
  });
  const chat = await injectChatRequest();
  t.diagnostic(`Skill injection returned ${JSON.stringify(injected)}`);
  assert.deepEqual(
    chat.body.tools,
    injected.tools,
    `Chat tools: ${JSON.stringify(chat.body.tools)}`
  );
  assert.deepEqual(
    chat.injectedCustomSkillNames.map(decodeSkillToolName),
    [`${skillsMP.name}@${version}`],
    `Injected names: ${JSON.stringify(chat.injectedCustomSkillNames)}`
  );
});

test("the SkillsMP SKILL.md body reaches the model through injection", async () => {
  const chat = await injectChatRequest();
  const injected = JSON.stringify(chat);
  assert.ok(injected.includes(marker), `Expected marker ${JSON.stringify(marker)} in ${injected}`);
});

test("SkillsMP tool call executes without a missing handler in chat interception", async (t) => {
  const chat = await injectChatRequest();
  const toolName = chat.injectedCustomSkillNames.find(
    (name) => decodeSkillToolName(name) === `${skillsMP.name}@${version}`
  );
  assert.ok(toolName, `SkillsMP tool absent from ${JSON.stringify(chat.injectedCustomSkillNames)}`);

  const callId = "call_marketplace_7f3a";
  const modelResponse = {
    id: "chatcmpl-marketplace-7f3a",
    object: "chat.completion",
    model,
    choices: [
      {
        index: 0,
        finish_reason: "tool_calls",
        message: {
          role: "assistant",
          content: null,
          tool_calls: [
            {
              id: callId,
              type: "function",
              function: { name: toolName, arguments: JSON.stringify(input) },
            },
          ],
        },
      },
    ],
  };
  const result = (await handleToolCallExecution(modelResponse, model, {
    apiKeyId,
    sessionId: "marketplace-test-session",
    requestId: "marketplace-test-request",
    builtinToolNames: chat.builtinToolNames,
    customSkillExecutionEnabled: chat.memorySettings?.skillsEnabled === true,
    provider: "openai",
    model,
  })) as { tool_results?: Array<{ tool_call_id: string; output: string }> };
  const serialized = JSON.stringify(result);
  t.diagnostic(`handleToolCallExecution returned ${serialized}`);
  const output = result.tool_results?.find((row) => row.tool_call_id === callId)?.output;
  assert.ok(typeof output === "string", `No output for ${callId} in ${serialized}`);
  assert.doesNotMatch(output, /Handler not found/, `Tool output: ${output}`);
});

async function assertDirectExecution(t: TestContext, name: string) {
  const skill = skillRegistry.getSkill(name, apiKeyId);
  assert.ok(skill, `Skill ${name} is absent from API-key scope ${apiKeyId}`);
  const outcome = await skillExecutor.execute(name, input, { apiKeyId }).then(
    (execution) => ({ execution }),
    (error: unknown) => ({ rejection: error instanceof Error ? error.message : String(error) })
  );
  const row = skillExecutor
    .listExecutions(apiKeyId)
    .find((execution) => execution.skillId === skill.id && execution.sessionId === "");
  t.diagnostic(`execute returned ${JSON.stringify(outcome)}`);
  t.diagnostic(`listExecutions returned row ${JSON.stringify(row)}`);
  assert.deepEqual(row?.input, input, `Execution history row: ${JSON.stringify(row)}`);
  assert.doesNotMatch(
    JSON.stringify(outcome),
    /Handler not found/,
    `Direct execution: ${JSON.stringify(outcome)}. History: ${JSON.stringify(row)}`
  );
}

test("SkillsMP installed skill executes directly without a missing handler", (t) =>
  assertDirectExecution(t, skillsMP.name));

test("skills.sh installed skill executes directly without a missing handler", (t) =>
  assertDirectExecution(t, skillsSh.name));
