import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  closeSync,
  constants,
  fstatSync,
  lstatSync,
  openSync,
  readFileSync,
  realpathSync,
} from "node:fs";
import { isAbsolute, join } from "node:path";
import { z } from "zod";
import { legacyProbeWindowsBinary } from "../commands/launch.mjs";
import { buildSafeCliLaunchEnv } from "../launch-env.mjs";
import { findOnPath } from "../launch/core/resolve-bin.mjs";
import { check, digest, ForkError, identity, under } from "./git.ts";

const fallback = "offerHandoff";
const maxTranscript = 32 * 1024 * 1024;
const envelope = z.object({ type: z.string(), uuid: z.uuid().optional() });
const event = z.object({
  type: z.string(),
  uuid: z.uuid(),
  parentUuid: z.uuid().nullable(),
  sessionId: z.uuid(),
  cwd: z.string(),
  isSidechain: z.literal(false),
  entrypoint: z.enum(["cli", "sdk-cli"]),
  isApiErrorMessage: z.literal(false).optional(),
  message: z.unknown().optional(),
});
const terminal = z.object({
  role: z.literal("assistant"),
  stop_reason: z.enum(["end_turn", "stop_sequence"]),
  content: z.array(z.object({ type: z.string() })).min(1),
});
export type ClientProbe = (
  profile: string,
  cwd: string
) => {
  command: string;
  version: string;
  identity: string;
  help: string;
};

const installedClient: ClientProbe = (profile, cwd) => {
  const path =
    process.platform === "win32"
      ? legacyProbeWindowsBinary("claude")
      : findOnPath("claude", process.env.PATH);
  check(
    path && isAbsolute(path) && (process.platform !== "win32" || /\.exe$/i.test(path)),
    fallback
  );
  const command = realpathSync(path);
  check(!under(cwd, command), fallback);
  const inspect = (flag: string) =>
    execFileSync(command, [flag], {
      cwd: profile,
      encoding: "utf8",
      timeout: 5000,
      windowsHide: true,
      maxBuffer: 128 * 1024,
      stdio: "pipe",
      env: {
        ...buildSafeCliLaunchEnv(),
        PWD: profile,
        CLAUDE_CONFIG_DIR: profile,
        CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: "1",
        DISABLE_AUTOUPDATER: "1",
      },
    });
  const version = /^(\d+\.\d+\.\d+) \(Claude Code\)$/.exec(inspect("--version").trim());
  check(version, fallback);
  const file = lstatSync(command, { bigint: true });
  return {
    command,
    version: version[1],
    help: inspect("--help"),
    identity: digest([identity(command), String(file.size), String(file.mtimeNs)]),
  };
};

function capabilities(client: ReturnType<ClientProbe>) {
  const flags = new Set(client.help.split(/\s+/));
  check(
    ["--resume", "--fork-session", "--session-id"].every((flag) => flags.has(flag)),
    fallback
  );
  // This version accepts the point selector but omits it from --help. Its
  // earlier-turn and tip behavior were checked against a loopback fixture.
  return client.version === "2.1.346" || flags.has("--resume-session-at");
}

function readSelected(configDir: string, cwd: string, session: string) {
  const project = join(configDir, "projects", cwd.replace(/[^a-zA-Z0-9]/g, "-"));
  const file = join(project, session + ".jsonl");
  check(realpathSync(file) === file, fallback);
  const stat = lstatSync(file, { bigint: true });
  check(stat.isFile() && stat.nlink === 1n && stat.size <= maxTranscript, fallback);
  if (process.getuid) check(stat.uid === BigInt(process.getuid()), fallback);
  const fd = openSync(file, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
  try {
    const observed = fstatSync(fd, { bigint: true });
    check(
      observed.dev === stat.dev && observed.ino === stat.ino && observed.size === stat.size,
      fallback
    );
    const data = readFileSync(fd);
    const final = lstatSync(file, { bigint: true });
    check(
      final.dev === stat.dev &&
        final.ino === stat.ino &&
        final.ctimeNs === stat.ctimeNs &&
        final.size === BigInt(data.length),
      fallback
    );
    return {
      file,
      text: new TextDecoder("utf-8", { fatal: true }).decode(data),
      hash: createHash("sha256").update(data).digest("hex"),
    };
  } finally {
    closeSync(fd);
  }
}

function registerParent(
  raw: unknown,
  session: string,
  cwd: string,
  parents: Map<string, string | null>
) {
  const row = event.parse(raw);
  check(row.sessionId === session && row.cwd === cwd && !parents.has(row.uuid), fallback);
  check(
    row.parentUuid === null
      ? parents.size === 0 && row.type === "user"
      : parents.has(row.parentUuid),
    fallback
  );
  parents.set(row.uuid, row.parentUuid);
  return row;
}

function completedAssistantTurn(message: unknown) {
  const end = terminal.safeParse(message);
  return end.success && end.data.content.every((block) => block.type !== "tool_use");
}

function selectedPoint(text: string, session: string, cwd: string, at?: string) {
  const parents = new Map<string, string | null>();
  const complete = new Set<string>();
  let tip: string | undefined;
  for (const line of text.trimEnd().split("\n")) {
    const raw: unknown = JSON.parse(line);
    const { uuid, type } = envelope.parse(raw);
    if (!uuid && type !== "user" && type !== "assistant") continue;
    const row = registerParent(raw, session, cwd, parents);
    if (type !== "assistant" && type !== "user") continue;
    tip = row.uuid;
    if (type === "assistant") {
      if (completedAssistantTurn(row.message)) complete.add(row.uuid);
    } else check(z.object({ role: z.literal("user") }).safeParse(row.message).success, fallback);
  }
  const boundary = at ?? tip;
  check(tip && boundary && complete.has(boundary), fallback);
  let cursor: string | null = tip;
  while (cursor && cursor !== boundary) cursor = parents.get(cursor) ?? null;
  check(cursor === boundary, fallback);
  return { boundary, earlier: boundary !== tip };
}

type Request = { cwd: string; resume?: string; resumeSessionAt?: string; handoff?: string };
export function nativeSession(
  options: Request,
  configDir: string,
  probe: ClientProbe = installedClient
) {
  if (options.resume === undefined && options.resumeSessionAt === undefined) return null;
  try {
    check(options.handoff === undefined, fallback);
    const session = z.uuid().parse(options.resume);
    const boundary = z.uuid().optional().parse(options.resumeSessionAt);
    const cwd = realpathSync(options.cwd);
    check(realpathSync(configDir) === configDir, fallback);
    const client = probe(configDir, cwd);
    const canSelect = capabilities(client);
    const source = readSelected(configDir, cwd, session);
    const point = selectedPoint(source.text, session, cwd, boundary);
    check(!point.earlier || canSelect, fallback);
    return {
      command: client.command,
      summary: { session, ...point, client: client.version },
      revision: digest([
        client.identity,
        client.command,
        source.hash,
        identity(source.file),
        canSelect,
      ]),
      args: [
        "--resume",
        source.file,
        "--fork-session",
        ...(canSelect ? ["--resume-session-at", point.boundary] : []),
      ],
    };
  } catch {
    // Never substitute a new session or log a private transcript error.
    throw new ForkError(fallback);
  }
}
