import { randomUUID } from "node:crypto";
import { realpathSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildClaudeEnv, executeLegacyLaunch, resolveClaudeSpawn } from "../commands/launch.mjs";
import { loadContexts, contextCredentialFor, resolveActiveContext } from "../contexts.mjs";
import { check, digest, identity, safeName } from "./git.ts";
import { handoff } from "./handoff.ts";
import { nativeSession, type ClientProbe } from "./nativeSession.ts";
import { context } from "./receipt.ts";
import { readWorktree } from "./worktree.ts";

export type LaunchOptions = {
  cwd: string;
  profile: string;
  model: string;
  name?: string;
  handoff?: string;
  resume?: string;
  resumeSessionAt?: string;
  baseUrl?: string;
  apiKey?: string;
  context?: string;
  dataDir?: string;
};

function checkGateway(baseUrl: string) {
  const url = new URL(baseUrl);
  check(
    !url.password &&
      !url.username &&
      !url.hash &&
      !url.search &&
      (url.protocol === "https:" ||
        (url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname))),
    "gateway"
  );
}

function gateway(options: LaunchOptions) {
  const config = loadContexts();
  const contextName =
    options.context ??
    process.env.OMNIROUTE_CONTEXT ??
    config.currentContext ??
    config.activeProfile ??
    "default";
  check(Object.hasOwn(config.contexts ?? config.profiles ?? {}, contextName), "gateway");
  const active = resolveActiveContext(contextName);
  const baseUrl = options.baseUrl ?? active.baseUrl;
  const authToken = options.apiKey ?? contextCredentialFor(active, baseUrl);
  check(typeof baseUrl === "string" && !/[\\\s]/.test(baseUrl), "gateway");

  checkGateway(baseUrl);
  return { contextName, baseUrl, authToken };
}
function resolveWorkspace(options: LaunchOptions) {
  check(
    options.name || options.handoff || options.resume || options.resumeSessionAt,
    "offerHandoff"
  );
  const worktree = options.name ? { ...options, name: options.name } : null;
  const status = worktree ? readWorktree(worktree) : null;
  check(!status || status.state === "ready", "incomplete");
  const cwd = status?.destination ?? realpathSync(options.cwd);
  return { worktree, status, cwd };
}
function resolveSession(options: LaunchOptions, probe?: ClientProbe) {
  const profile = safeName(options.profile);
  const { model } = options;
  check(/^[a-z0-9_][a-z0-9_.:+/-]{0,127}$/i.test(model), "model");
  const { worktree, status, cwd } = resolveWorkspace(options);
  const configDir = join(homedir(), ".claude", "profiles", profile);
  const native = nativeSession(options, configDir, probe);
  const input = options.handoff ? handoff(options.handoff) : null;
  const { contextName, baseUrl, authToken } = gateway(options);
  const preview = {
    session: native ? "native-fork" : input ? "new-session-handoff" : "new-session",
    parent: native?.summary,
    profile,
    model,
    baseUrl,
    context: contextName,
    cwd,
    worktree: status ?? undefined,
    handoff: input?.summary,
  };
  const source = worktree ? context(worktree).source : null;
  const confirmation = digest([
    preview,
    identity(cwd),
    source,
    input?.hash,
    authToken,
    native?.revision,
  ]).slice(0, 24);
  return { preview: { ...preview, confirmation }, input, authToken, native, configDir };
}

export function prepareLaunch(options: LaunchOptions, probe?: ClientProbe) {
  return resolveSession(options, probe).preview;
}

type Child = { command: string; cwd: string; args: string[]; env: Record<string, string> };
async function runChild(input: Child) {
  return executeLegacyLaunch({ ...input, notFoundMessage: "", stderr: { write: () => undefined } });
}

export async function launch(
  options: LaunchOptions,
  confirmation: string,
  run: (input: Child) => Promise<number> = runChild,
  probe?: ClientProbe
) {
  const { preview, input, authToken, native, configDir } = resolveSession(options, probe);
  check(preview.confirmation === confirmation, "stale");
  const { command, shell } = native
    ? { command: native.command, shell: false }
    : run === runChild
      ? await resolveClaudeSpawn(process.platform)
      : { command: "claude", shell: false };
  check(!shell, "native");
  const base = Object.fromEntries(
    Object.entries(process.env).filter((pair): pair is [string, string] => pair[1] !== undefined)
  );
  const env = buildClaudeEnv(base, preview.baseUrl, authToken, { configDir, model: preview.model });
  env.PWD = preview.cwd;
  if (process.env.OMNIROUTE_FORK_DEBUG === "1") env.OMNIROUTE_FORK_DEBUG = "1";
  const session = randomUUID();
  const args = ["--session-id", session, "--model", preview.model, "--setting-sources", "user"];
  if (native) args.push(...native.args);
  if (input) {
    const helper = fileURLToPath(new URL("./startup.ts", import.meta.url));
    const hook = {
      type: "command",
      command: process.execPath,
      timeout: 15,
      args: [
        "--import",
        import.meta.resolve("tsx/esm"),
        helper,
        input.file,
        input.hash,
        session,
        preview.cwd,
      ],
    };
    check(!JSON.stringify(hook).includes("$" + "{"), "path");
    args.push(
      "--settings",
      JSON.stringify({ hooks: { SessionStart: [{ matcher: "startup", hooks: [hook] }] } })
    );
  }
  return run({ command, cwd: preview.cwd, args, env });
}
