import { test } from "node:test";
import { strict as assert } from "node:assert";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { mkdtempSync, rmSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

test("the local Claude controller checks without a task, rebinds every step and blocks an over-cap follow-up", (t) => {
  const folder = mkdtempSync(join(tmpdir(), "controller فارسی "));
  t.after(() => rmSync(folder, { force: true, recursive: true }));
  const script = join(folder, "scheduler.mjs");
  const target = new URL("../../../../bin/cli/launch/scheduledClaude.ts", import.meta.url);
  assert.ok(existsSync(fileURLToPath(target)));
  const events = join(folder, "events");
  writeFileSync(
    script,
    [
      "import { serveScheduledClaude } from " + JSON.stringify(target.href) + ";",
      'import {appendFileSync} from "node:fs";',
      'const record=entry=>appendFileSync("events",entry+"\\n");',
      'const model={id:"cx/example",contextTokens:64000};',
      "const mode=process.argv[2];",
      'const ctx={cwd:process.cwd(),tool:{command:"claude",version:"2.1.346",shell:false},view:{name:"fixture",rows:[model]},platform:process.platform,settings:{privateMode:true},model,baseEnv:{},homeDir:process.cwd(),gateway:{rootUrl:"http://127.0.0.1:9999",origin:"external-local"},auth:{source:"session",token:"${TOKEN}"},passthroughArgs:[],passthroughJson:{}};',
      "let pending=false;",
      'await serveScheduledClaude(mode==="unsupported"?undefined:{',
      ' async inspect(scope){if("task" in scope)throw Error();return {scope:{...scope,revision:mode==="stale"?2:scope.revision,connection:mode==="wrong"?"changed":scope.connection},context:ctx,remainingCredits:3,upperBound:0.7,oneCharge:true,holdsExternalActions:true,ownsProcessTree:true,active:mode!=="paused"&&!(mode==="later"&&pending)}},',
      ' async reserve(scope,key,max){record("reserve "+max);return true},',
      ' async execute(scope,key,plan,input){if(!plan.argv.includes("--model")||!plan.argv.includes("--print")||input!=="local check")throw Error();record("step");pending=true;return {status:"continue",credits:0.6,tokens:3}},',
      ' async reconcile(scope,key,spent){record("settled "+spent)}',
      "});",
    ].join("\n")
  );
  const request = {
    version: 1,
    owner: "c".repeat(32),
    id: "b".repeat(32),
    revision: 1,
    model: "cx/example",
    connection: "fixture",
    workspace: "current",
    credits: 1,
    until: Date.now() + 40000,
  };
  const call = (mode: string, run = false) => {
    const input = JSON.stringify(
      run ? { ...request, kind: "run", task: "local check" } : { ...request, kind: "preflight" }
    );
    // Resolve from the checkout so the child uses the same TypeScript loader
    // as the test runner even when its working directory is outside the repo.
    const args = ["--import", import.meta.resolve("tsx/esm"), script, mode];
    const result = spawnSync(process.execPath, args, {
      cwd: folder,
      encoding: "utf8",
      input,
      timeout: 8000,
    });
    assert.equal(result.status, 0, result.stderr);
    return JSON.parse(result.stdout);
  };
  for (const mode of ["unsupported", "wrong", "paused", "stale"])
    assert.equal(call(mode).approved, false);
  assert.equal(call("ready").approved, true);
  assert.equal(existsSync(events), false);
  assert.equal(call("wrong", true).reason, "permission");
  const final = call("ready", true);
  assert.equal(final.status, "blocked");
  assert.equal(final.reason, "budget");
  assert.equal(final.credits, 0.6);
  assert.equal(final.tokens, 3);
  assert.equal(readFileSync(events, "utf8"), "reserve 0.7\nstep\nsettled 0.6\n");
  assert.equal(call("later", true).reason, "paused");
});
