/**
 * agyCliAcp.ts — the transport that drives the operator's own `agy acp`.
 *
 * Every other antigravity path in this repository talks HTTP to Antigravity with
 * a harvested token. This one does not: it runs the installed `agy`, which signs
 * its own calls. That is the anti-ban half of the port — the account, the quota
 * and the client fingerprint are the CLI's, so there is no token to burn and no
 * request shape to imitate. The HTTP path stays the default; this one is opt-in
 * (`AGY_CLI_TRANSPORT=acp` or `providerSpecificData.transport`).
 *
 * One agy process per connection, one ACP session per conversation on it: the
 * process pays for the handshake, a session is cheap.
 *
 * Four things about agy shape this module, and none are obvious from the ACP
 * spec:
 *
 *   - agy reports a failed upstream call as reply text, not as an ACP error.
 *     `agyAgentText` classifies it; here it becomes the turn's failure status.
 *   - agy asks before running a client tool. The caller's tools reach it through
 *     the `ide-tools` MCP bridge (`agyMcpBridge`), so a permission request that
 *     names one of them is allowed once; anything agy would run on its own
 *     (shell, edits, questions, browser) is refused, because the caller's tools
 *     are the only ones this transport offers.
 *   - The session runs as an agent definition with `tools: []` and
 *     `inheritMcp: false`, written into a throwaway workspace, so agy cannot
 *     reach the operator's global MCP servers, skills or plugins through it.
 *   - The client's system prompt is not sent as session instructions by default.
 *     Antigravity answers a bare 429 "Resource has been exhausted" to a system
 *     prompt it turns away, whatever quota is left, and the set of lines it
 *     refuses keeps growing. It goes into the first user turn as
 *     `<external_system_instructions>` instead, which is what upstream does;
 *     `AGY_BRIDGE_SYSTEM_APPEND=1` restores the ACP field.
 *
 * Ported from magpie-community/plugins packages/agy-cli index.mjs (Proc + the
 * ACP half), keeping this repository's error and lifecycle conventions. The
 * state-free half (prompt parts, model selection, errors, the PATH shim) lives
 * in agyCliProtocol.ts and is re-exported below.
 */

import crypto from "node:crypto";
import { spawn, type ChildProcess } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";

import { AcpConnection, AcpTimeoutError, type JsonRecord } from "./agyAcpConnection.ts";
import {
  assertAttachmentsSupported,
  createTurn,
  consumeTurnChunk,
  nextReplayCallId,
  type AgyPromptInput,
  type AgyToolCall,
  type AgyTurnResult,
  type TurnState,
} from "./agyTurn.ts";
import { AgyClientTools } from "./agyClientTools.ts";
import { outgoing } from "./antigravityPromptCloak.ts";
import {
  ACP_PROTOCOL_VERSION,
  AGENT_NAME,
  AgyNativeOrchestratorError,
  assertNativeSelection,
  type ModelSelectionOptions,
  AgyTurnError,
  CLIENT_INFO,
  EFFORT_ORDER,
  agentDefinition,
  agyTooOld,
  bareToolName,
  closestEffort,
  configModelSelection,
  configSelect,
  configSelectById,
  configured,
  ensureShimDir,
  firstTurnParts,
  fitBridgeTools,
  isRecord,
  legacyModelChoices,
  maxSessionTokens,
  promptTokens,
  readAgyAccountTier,
  readUsage,
  resetShimDir,
  resolveAgyBinary,
  selectedAgyEffort,
  selectValues,
  systemAppend,
  transcriptTokens,
  turnFailure,
  unadvertisedModel,
  userTurnParts,
  type AgyAccountTier,
  type AgyConfigModelSelection,
  type AgyOfferedModel,
  type PromptPart,
} from "./agyCliProtocol.ts";
import {
  appendPrompt,
  hasPrefix,
  renderFunctionCall,
  renderContinuedTurnParts,
  renderInitialPromptParts,
  type AgyMessage,
} from "./agyPromptRender.ts";
import {
  agySpawnSpec,
  agyRuntimeIdentity,
  childEnv,
  currentHome,
  getOfficialAgyInstallCommand,
  inAccount,
  windowsTreeKill,
} from "./agyCliPlatform.ts";
import { agyNativeOrchestrator } from "./agyNativeOrchestrator.ts";
import { agyProxyFingerprint, connectionProxyEnv } from "./agyCliProxy.ts";
import {
  BridgeToolCatalog,
  closeControlServer,
  ensureControlServer,
  ideToolOf,
  registerBridgePeer,
  stableJSON,
  unregisterBridgePeer,
  type BridgePeer,
  type BridgeTool,
} from "./agyMcpBridge.ts";
import { estimateTokens } from "./contextManager.ts";
import { stripSentGeminiPlaceholderArgs } from "../translator/helpers/geminiPlaceholderArgs.ts";

// The state-free half of the transport lives in agyCliProtocol.ts. Re-exported
// so the executor and the tests keep a single entry point.
export * from "./agyCliProtocol.ts";

const DEFAULT_PROC_START_TIMEOUT_MS = 60_000;
const DEFAULT_TURN_TIMEOUT_MS = 5 * 60 * 1000;
const DEFAULT_IDLE_MS = 10 * 60 * 1000;
const DEFAULT_MAX_PROCS = 16;
const RETIRE_GRACE_MS = 2_000;
const DEFAULT_IDE_CALL_DEADLINE_MS = 150_000;
const DEFAULT_CANCEL_GRACE_MS = 250;

/**
 * How long one session setup request (create, resume, model or option change)
 * may take. It shares the start-up budget: both are agy answering a request that
 * does no model work, and a request with no deadline would hold the turn forever.
 */
const setupTimeoutMs = (): number =>
  configured("AGY_BRIDGE_START_TIMEOUT_MS", DEFAULT_PROC_START_TIMEOUT_MS);
/** agy's stderr is kept for the death message, bounded. */
const STDERR_TAIL = 32 * 1024;

/**
 * Write the agent definition into `workspace`, which is what keeps agy from
 * reaching the operator's own tools.
 */ async function writeAgentDefinition(workspace: string): Promise<void> {
  const agentDir = path.join(workspace, ".agents", "agents", AGENT_NAME);
  await fs.promises.mkdir(agentDir, { recursive: true });
  await fs.promises.writeFile(path.join(agentDir, "agent.md"), agentDefinition(), {
    mode: 0o600,
  });
}

// ── One agy process ─────────────────────────────────────────────────────────

export type { AgyAccountTier } from "./agyCliProtocol.ts";

export type { AgyPromptInput, AgyToolCall, AgyTurnResult } from "./agyTurn.ts";

export class AgyAcpProcess implements BridgePeer {
  readonly token = crypto.randomUUID();
  readonly catalog: BridgeToolCatalog;
  private child: ChildProcess | null = null;
  private childClosed: Promise<void> | null = null;
  private conn: AcpConnection | null = null;
  private stderrTail = "";
  private sessionId: string | null = null;
  private currentModel: string | null = null;
  private configOptions: unknown[] = [];
  private legacyModels: AgyOfferedModel[] = [];
  private nativeOrchestratorSelected = false;
  private configMethodUnsupported = false;
  private outputOverride: { id: string; previous: string } | null = null;
  private agentVersion: string | null = null;
  private accountTier: AgyAccountTier | null = null;
  private supportsImages = false;
  private supportsAudio = false;
  private supportsDocuments = false;
  private instructionsInSession = false;
  private instructionHash?: string;
  private systemAppendSupported = false;
  private resumeSupported = false;
  private hasSentFirstTurn = false;
  /**
   * Held from the moment a prompt is accepted until its turn ends, so a second
   * request for the same conversation is refused while the first is still
   * setting its session up, before `turn` exists.
   */
  private reserved = false;
  /**
   * Tokens this session has been sent, estimated as it goes.
   *
   * agy compacts on its own schedule and does not say when; the only way to stay
   * ahead of it is to measure what this process handed it. Kept per session and
   * reset when a session is replaced, because that is the moment the transcript
   * starts over.
   */
  private sessionTokens = 0;
  /**
   * The conversation this process has handed agy, turn for turn.
   *
   * Only the turns already sent are recorded, never the current one: a turn that
   * failed must be replayed, not assumed seen.
   */
  private sentMessages: AgyMessage[] = [];
  private dead = false;
  private deadError: Error | null = null;
  private disposed = false;
  private deniedPermissions = 0;
  private startPromise: Promise<void> | null = null;
  private starting = false;
  private idleTimer: ReturnType<typeof setTimeout> | null = null;
  private turn: TurnState | null = null;
  private nextCallId = 0;
  private readonly clientTools = new AgyClientTools(() =>
    this.dispose("agy bridge: tool wait ended")
  );
  private toolHandler: ((name: string, args: unknown) => unknown) | null = null;
  private workspace: string | null = null;

  constructor(
    private readonly key: string,
    private readonly options: ModelSelectionOptions & {
      agyPath: string;
      workDir: string;
      tools: BridgeTool[];
      model?: string | null;
      extraEnv?: Record<string, string>;
    },
    private readonly onDispose: (
      key: string,
      instance: AgyAcpProcess,
      closed: Promise<void> | null
    ) => void
  ) {
    this.catalog = new BridgeToolCatalog(options.tools, fitBridgeTools);
  }

  get isDisposed(): boolean {
    return this.disposed;
  }

  get isDead(): boolean {
    return this.dead;
  }

  get isIdle(): boolean {
    return !this.dead && !this.disposed && !this.turn && !this.reserved && !this.starting;
  }

  get canEvict(): boolean {
    return this.isIdle && !this.clientTools.waiting;
  }

  get version(): string | null {
    return this.agentVersion;
  }

  get denied(): number {
    return this.deniedPermissions;
  }

  get activeSessionId(): string | null {
    return this.sessionId;
  }

  // ── BridgePeer ────────────────────────────────────────────────────────────

  listTools(): BridgeTool[] {
    return this.catalog.listTools();
  }

  addWatcher(socket: net.Socket): void {
    this.catalog.addWatcher(socket);
  }

  /** A client-run tool must keep its original MCP socket until the client answers. */
  acceptMcpCall(message: { name: string; arguments: unknown }, socket: net.Socket): void {
    const handler = this.toolHandler;
    const turn = this.turn;
    if (!turn || turn.cancelRequested || this.clientTools.waiting) {
      this.reply(socket, { error: { code: -32603, message: "No active ACP tool request." } });
      return;
    }
    if (!turn.parallelToolCalls && turn.handoffRequested) {
      this.reply(socket, { error: { code: -32600, message: "Parallel tool calls are disabled." } });
      return;
    }
    const name = bareToolName(message.name);
    const tool = this.catalog.current().find((entry) => entry.name === name);
    if (!tool) {
      this.reply(socket, { error: { code: -32602, message: "Tool not declared for this turn." } });
      return;
    }
    const id = `agy_call_${this.nextCallId++}`;
    const args = stripSentGeminiPlaceholderArgs(tool.inputSchema, message.arguments);
    turn.toolCalls.push({ id, name, arguments: args });
    if (!handler) {
      turn.handoffRequested = true;
      this.clientTools.add(id, socket, turn.parallelToolCalls, ideCallDeadlineMs());
      return;
    }
    let result: unknown;
    try {
      // Managed handlers use agy's wire name, not the bare name in the transcript.
      result = handler(message.name, args);
    } catch (error) {
      this.reply(socket, { error: { code: -32603, message: this.messageOf(error) } });
      return;
    }
    if (result && typeof (result as Promise<unknown>).then === "function") {
      (result as Promise<unknown>).then(
        (value) => this.reply(socket, { result: value ?? {} }),
        (error: unknown) =>
          this.reply(socket, { error: { code: -32603, message: this.messageOf(error) } })
      );
      return;
    }
    this.reply(socket, { result: result ?? {} });
  }

  private messageOf(error: unknown): string {
    return error instanceof Error ? error.message : String(error);
  }

  private reply(socket: net.Socket, payload: unknown): void {
    try {
      socket.end(`${stableJSON(payload)}\n`);
    } catch {
      socket.destroy();
    }
  }

  // ── Lifecycle ─────────────────────────────────────────────────────────────

  start(): Promise<void> {
    if (!this.startPromise) this.startPromise = this.spawnAndHandshake();
    return this.startPromise;
  }

  private async spawnAndHandshake(): Promise<void> {
    this.starting = true;
    try {
      const port = await ensureControlServer();
      registerBridgePeer(this);
      const binDir = await ensureShimDir();

      // A workspace of its own per process: the agent definition and agy's log go
      // here, so a proxied request never writes into the operator's project.
      const workspace = await fs.promises.mkdtemp(path.join(os.tmpdir(), "omniroute-agy-bridge-"));
      this.workspace = workspace;
      await writeAgentDefinition(workspace);

      const child = this.spawnChild(port, binDir, workspace);
      this.watchChild(child);
      this.conn = this.openConnection(child);

      await this.raceStartup(
        configured("AGY_BRIDGE_START_TIMEOUT_MS", DEFAULT_PROC_START_TIMEOUT_MS)
      );
    } finally {
      this.starting = false;
    }
    this.touch();
  }

  /**
   * The agy process for this instance, already in its own workspace.
   *
   * `workspace` is passed in rather than read from `this.workspace`: that field
   * is `string | null` (it is null until the bridge starts, and the teardown
   * check relies on that), so reading it here would hand `spawn` a `cwd` of
   * `null`, which its overloads reject.
   */
  private spawnChild(port: number, binDir: string, workspace: string): ChildProcess {
    const args = ["acp", "--agent", AGENT_NAME, "--ide-mcp-port", String(port)];
    const effort = this.options.effort;
    if (effort && /^(none|low|medium|high|xhigh|max)$/.test(effort)) args.push("--effort", effort);
    if (this.options.workDir) args.push("--add-dir", this.options.workDir);
    const spawnSpec = agySpawnSpec(this.options.agyPath, args, process.platform, process.env);
    const env = childEnv(process.env, {
      ...this.options.extraEnv,
      PATH: `${binDir}${path.delimiter}${process.env.PATH || ""}`,
      AGY_BRIDGE_CONTROL_PORT: String(port),
      AGY_BRIDGE_TOKEN: this.token,
    });

    let child: ChildProcess;
    try {
      child = spawn(spawnSpec.file, spawnSpec.args, {
        cwd: workspace,
        // `childEnv` builds a plain record; Next augments `NodeJS.ProcessEnv`
        // with a required `NODE_ENV`, which a spawn env does not need.
        env: env as NodeJS.ProcessEnv,
        stdio: ["pipe", "pipe", "pipe"],
        windowsHide: true,
        ...spawnSpec.options,
      });
    } catch (error) {
      this.markDead(error instanceof Error ? error : new Error(String(error)));
      throw error;
    }
    this.child = child;
    this.childClosed = new Promise((resolve) => child.once("close", () => resolve()));
    return child;
  }

  /** Report the child's death and keep its stderr for the message. */
  private watchChild(child: ChildProcess): void {
    child.on("error", (error) => this.markDead(error));
    child.on("close", (code, signal) => {
      if (this.dead) return;
      const tail = this.stderrTail.trim();
      this.markDead(
        new Error(
          `agy exited (code=${code} signal=${signal})${tail ? `: ${tail.slice(-1000)}` : ""}`
        )
      );
    });
    child.stderr?.setEncoding("utf8");
    child.stderr?.on("data", (chunk: string) => {
      this.stderrTail = (this.stderrTail + chunk).slice(-STDERR_TAIL);
    });
    child.stdin?.on("error", () => {
      /* the close handler reports the death */
    });
  }

  /** Frame the child's stdio into ACP messages for this instance. */
  private openConnection(child: ChildProcess): AcpConnection {
    return new AcpConnection(child as unknown as ConstructorParameters<typeof AcpConnection>[0], {
      onNotification: (method, params) => this.onNotification(method, params),
      onRequest: (method, params) => this.onRequest(method, params),
      onProtocolError: (error) => this.markDead(error),
    });
  }

  /** Handshake against the start timeout, unwrapping a death that beat it. */
  private async raceStartup(timeoutMs: number): Promise<void> {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const timeout = new Promise<never>((_resolve, reject) => {
      timer = setTimeout(
        () =>
          reject(
            new Error(
              `agy bridge: timed out starting agy acp after ${timeoutMs}ms; stderr tail: ${
                this.stderrTail.trim() || "(empty)"
              }`
            )
          ),
        timeoutMs
      );
      timer.unref?.();
    });
    try {
      await Promise.race([this.handshake(), timeout]);
    } catch (error) {
      const failure = error as Error;
      if (
        this.dead &&
        this.deadError &&
        failure !== this.deadError &&
        !/timed out starting/.test(failure.message)
      ) {
        throw new Error(`agy failed before the ACP session started: ${this.deadError.message}`);
      }
      throw failure;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  /**
   * `initialize`: the version check and the capability flags, nothing else.
   *
   * The session is created later, on the first prompt, for one reason: whether
   * the system prompt may ride on the session depends on the caller's prompt
   * (`_meta.antigravity.systemPrompt.append`), and a pooled process outlives any
   * single caller. Announcing the session up front would mean guessing whose
   * instructions it carries.
   *
   * Both capability flags are read from what agy says, never assumed: whether a
   * system prompt may ride on the session, and whether images can be sent.
   */
  async handshake(): Promise<void> {
    const init = await this.request("initialize", {
      protocolVersion: ACP_PROTOCOL_VERSION,
      clientInfo: CLIENT_INFO,
      // This client renders nothing itself and runs no terminal for agy: the
      // caller's tools are the only actions on offer, and they arrive over MCP.
      clientCapabilities: { fs: { readTextFile: false, writeTextFile: false }, terminal: false },
    });

    const agentInfo = isRecord(init?.agentInfo) ? init.agentInfo : {};
    this.agentVersion = typeof agentInfo.version === "string" ? agentInfo.version : null;
    const tooOld = agyTooOld(this.agentVersion);
    if (tooOld) throw new Error(tooOld);

    const capabilities = isRecord(init?.agentCapabilities) ? init.agentCapabilities : {};
    const promptCapabilities = isRecord(capabilities.promptCapabilities)
      ? capabilities.promptCapabilities
      : isRecord(capabilities.prompt_capabilities)
        ? capabilities.prompt_capabilities
        : {};
    this.supportsImages = promptCapabilities.image === true;
    this.supportsAudio = promptCapabilities.audio === true;
    this.supportsDocuments = Boolean(
      promptCapabilities.embeddedContext ?? promptCapabilities.embedded_context
    );

    const meta = isRecord(capabilities._meta) ? capabilities._meta : {};
    const antigravity = isRecord(meta.antigravity) ? meta.antigravity : {};
    // The plan badge only ever comes from what agy says about the account: the
    // ACP transport holds no token to ask Google with.
    this.accountTier = readAgyAccountTier(antigravity.tier);
    const systemPrompt = isRecord(antigravity.systemPrompt) ? antigravity.systemPrompt : {};
    this.systemAppendSupported = systemPrompt.append === true;
    // agy only resumes a session when it says it can; asking one that cannot is
    // a wasted round-trip before every continued conversation.
    const sessionCapabilities = isRecord(capabilities.sessionCapabilities)
      ? capabilities.sessionCapabilities
      : isRecord(capabilities.session_capabilities)
        ? capabilities.session_capabilities
        : {};
    this.resumeSupported = Boolean(sessionCapabilities.resume);
  }

  private readSessionTier(session: JsonRecord | null): void {
    // Some CLIs only advertise a boolean tier capability during initialization.
    const meta = isRecord(session?._meta) ? session._meta : {};
    const account = isRecord(meta.antigravity) ? meta.antigravity : {};
    this.accountTier = readAgyAccountTier(account.tier) ?? this.accountTier;
  }

  /**
   * Create the session this process will run, once, with the caller's system
   * prompt when it is allowed to carry one.
   *
   * `instructionsInSession` is decided here rather than in the handshake because
   * it is a property of the prompt: the same pooled process serves a caller that
   * sent a system prompt and one that did not, and only the latter can use the
   * user-turn wrapper.
   */
  private async ensureSession(instructions: string): Promise<void> {
    if (this.sessionId) return;

    this.instructionsInSession =
      this.systemAppendSupported && systemAppend() && instructions.length > 0;
    const meta: JsonRecord = this.instructionsInSession
      ? { _meta: { antigravity: { systemPrompt: { append: outgoing(instructions) } } } }
      : {};

    const session = await this.request(
      "session/new",
      {
        cwd: this.options.workDir,
        // No upstream MCP servers: the bridge is the only one, and it is dialled
        // through --ide-mcp-port rather than named here.
        mcpServers: [],
        ...meta,
      },
      setupTimeoutMs()
    );
    const sessionId =
      isRecord(session) && typeof session.sessionId === "string" ? session.sessionId : null;
    if (!sessionId) throw new Error("agy session/new returned no sessionId");
    this.sessionId = sessionId;
    // The transcript starts over with a new session, so does its size.
    this.sessionTokens = 0;
    const models = isRecord(session?.models) ? session.models : {};
    this.currentModel = typeof models.currentModelId === "string" ? models.currentModelId : null;
    this.configOptions = Array.isArray(session?.configOptions) ? session.configOptions : [];
    this.legacyModels = legacyModelChoices(session?.models);
    this.nativeOrchestratorSelected = false;
    this.outputOverride = null;
    this.readSessionTier(session);

    if (this.options.model) await this.selectModel(this.options.model, this.options, true);
  }

  /** Read the caller's real session catalog without sending a prompt. */
  async modelChoices(): Promise<AgyOfferedModel[]> {
    if (!this.isIdle) throw conversationBusy();
    this.reserved = true;
    try {
      await this.start();
      await this.ensureSession("");
      const model = configSelect(this.configOptions, "model");
      return model ? selectValues(model.options) : this.legacyModels;
    } finally {
      this.reserved = false;
    }
  }

  /** The CLI can report the account tier on initialize or session/new, without a prompt. */
  async probeTier(): Promise<AgyAccountTier | null> {
    await this.start();
    if (!this.accountTier) await this.ensureSession("");
    return this.accountTier;
  }

  private resolveModel(model: string, selection: ModelSelectionOptions | null | undefined) {
    const target = configModelSelection(this.configOptions, model, {
      effort: selection?.effort ?? undefined,
    });
    const legacy = this.legacyModels.find((option) => option.value === model);
    const native = Boolean(
      target?.nativeOrchestrator ||
      agyNativeOrchestrator(model, legacy?.name) ||
      selection?.nativeOrchestrator ||
      (this.nativeOrchestratorSelected && this.currentModel === model)
    );
    return { target, legacy, native };
  }

  private assertEffortAvailable(
    model: string,
    target: AgyConfigModelSelection | null,
    selection: ModelSelectionOptions | null | undefined
  ): void {
    if (
      !target &&
      selection?.effort &&
      !this.configMethodUnsupported &&
      configModelSelection(this.configOptions, model)
    ) {
      throw new AgyTurnError(
        `agy: the CLI does not offer the requested effort for ${model} on this connection.`,
        400,
        true
      );
    }
  }

  /** Apply a model (and its effort) through the session's own config. */
  async selectModel(
    model: string,
    selection?: ModelSelectionOptions | null,
    force = false
  ): Promise<void> {
    const { target, legacy, native } = this.resolveModel(model, selection);
    if (native) {
      assertNativeSelection(model, target, selection);
      try {
        await this.selectNativeModel(model, target, legacy);
      } catch (error) {
        if (error instanceof AgyNativeOrchestratorError) throw error;
        throw new AgyNativeOrchestratorError(
          error instanceof Error ? error.message : "Native Orchestrator selection failed.",
          502
        );
      }
      this.nativeOrchestratorSelected = true;
      this.currentModel = model;
      return;
    }

    this.nativeOrchestratorSelected = false;
    this.assertEffortAvailable(model, target, selection);
    if (
      !force &&
      this.currentModel === model &&
      (!target || target.config.currentValue === target.value)
    )
      return;
    if (!this.configMethodUnsupported && target && (await this.applyConfig(target, force))) {
      this.currentModel = model;
      return;
    }
    const offered = !this.configMethodUnsupported && unadvertisedModel(this.configOptions, model);
    if (offered) {
      throw new AgyTurnError(
        `agy: the agy CLI does not offer ${model} on this connection (the Antigravity app may). The CLI offers: ${offered.slice(0, 10).join(", ")}.`,
        404,
        true
      );
    }
    // An older agy has no session/set_config_option; the documented
    // session/set_model is the only route, and it carries no effort.
    await this.request(
      "session/set_model",
      { sessionId: this.sessionId, modelId: model },
      setupTimeoutMs()
    );
    this.currentModel = model;
  }

  private async selectNativeModel(
    model: string,
    target: AgyConfigModelSelection | null,
    legacy: AgyOfferedModel | undefined
  ): Promise<void> {
    if (target?.value === model && !this.configMethodUnsupported) {
      if (target.config.currentValue === model) return;
      try {
        await this.setConfig(target.config, model, true);
        return;
      } catch (error) {
        if (!this.detectUnsupportedConfig(error)) throw error;
      }
    }

    if (legacy && (this.configMethodUnsupported || !configSelect(this.configOptions, "model"))) {
      if (this.currentModel === model) return;
      // The legacy protocol acknowledges the requested operation with an empty
      // success result. Only use it when the session advertised this exact value.
      await this.request(
        "session/set_model",
        { sessionId: this.sessionId, modelId: model },
        setupTimeoutMs()
      );
      return;
    }

    throw new AgyNativeOrchestratorError(
      "Native Orchestrator is unavailable for this Antigravity ACP session."
    );
  }

  private detectUnsupportedConfig(error: unknown): boolean {
    if ((error as { acpError?: { code?: number } }).acpError?.code !== -32601) return false;
    this.configMethodUnsupported = true;
    return true;
  }

  /**
   * Set the model and its effort through the session config.
   *
   * False means this agy has no `session/set_config_option` at all, which is the
   * one failure `selectModel` falls back for; every other error propagates.
   */
  private async applyConfig(
    target: { config: JsonRecord; value: string; effort: string },
    force: boolean
  ): Promise<boolean> {
    try {
      if (force || target.config.currentValue !== target.value) {
        await this.setConfig(target.config, target.value);
      }
      await this.applyEffort(target.effort, force);
      return true;
    } catch (error) {
      if (!this.detectUnsupportedConfig(error)) throw error;
      return false;
    }
  }

  /** Move `thought_level` as close to the requested effort as agy offers. */
  private async applyEffort(effort: string, force: boolean): Promise<void> {
    if (!effort) return;
    const thought = configSelect(this.configOptions, "thought_level");
    if (!thought) return;
    const levels = selectValues(thought.options)
      .map((option) => option.value)
      .filter((value) => value === "none" || EFFORT_ORDER.includes(value));
    if (!levels.length) return;
    const level = levels.includes(effort)
      ? effort
      : closestEffort(effort === "none" ? "minimal" : effort, levels);
    if (force || thought.currentValue !== level) await this.setConfig(thought, level);
  }

  private async setConfig(
    config: JsonRecord,
    value: string,
    requireAcknowledgement = false
  ): Promise<void> {
    if (requireAcknowledgement && (typeof config.id !== "string" || !config.id)) {
      throw new AgyNativeOrchestratorError(
        "Antigravity ACP did not provide a valid model selector.",
        502
      );
    }
    const result = await this.request(
      "session/set_config_option",
      { sessionId: this.sessionId, configId: config.id, value },
      setupTimeoutMs()
    );
    if (!Array.isArray(result?.configOptions)) {
      throw new Error("agy returned no configOptions after setting a session option");
    }
    this.configOptions = result.configOptions;
    const updated = configSelectById(this.configOptions, config.id);
    if (requireAcknowledgement && updated?.currentValue !== value) {
      throw new AgyNativeOrchestratorError(
        "Antigravity ACP did not acknowledge the native Orchestrator selection.",
        502
      );
    }
    if (updated && updated.currentValue !== value) {
      throw new Error(`agy did not apply session option ${String(config.id)}`);
    }
  }

  private request(method: string, params: JsonRecord, timeoutMs = 0): Promise<JsonRecord | null> {
    if (!this.conn) return Promise.reject(new Error("agy ACP connection is not open"));
    return this.conn.request(method, params, timeoutMs);
  }

  // ── What agy says while a turn runs ───────────────────────────────────────

  private onNotification(method: string, params: JsonRecord): void {
    if (this.dead || method !== "session/update" || params.sessionId !== this.sessionId) return;
    const update = isRecord(params.update) ? params.update : {};

    if (update.sessionUpdate === "config_option_update" && Array.isArray(update.configOptions)) {
      this.configOptions = update.configOptions;
      return;
    }

    if (this.turn && !consumeTurnChunk(this.turn, update)) {
      this.markDead(new AgyTurnError("ACP exceeded the thought buffer limit.", 502, true));
      this.dispose("agy bridge: oversized thought transcript");
    }
  }

  /**
   * Answer what agy asks the client to do.
   *
   * A client tool reaches agy over the bridge and runs in the caller, under the
   * caller's permissions, so it is allowed once. Everything else — a shell
   * command, a file edit, a question — would run inside agy, which is not what
   * this transport offers, so it is refused.
   */
  private onRequest(method: string, params: JsonRecord): unknown {
    if (typeof params.sessionId === "string" && params.sessionId !== this.sessionId) {
      throw Object.assign(new Error("unknown session"), { code: -32602 });
    }
    if (method !== "session/request_permission") {
      throw Object.assign(new Error(`agy bridge does not serve ${method}`), { code: -32601 });
    }

    const options = Array.isArray(params.options) ? params.options : [];
    const tool = ideToolOf(params.toolCall);
    // The catalog, not the constructor's list: a continued request can declare
    // a tool the process was not started with, and agy lists it from here.
    const declared = tool && this.catalog.current().some((entry) => entry.name === tool);
    if (declared) {
      const allow = options.find((option) => isRecord(option) && option.kind === "allow_once");
      if (allow) return { outcome: { outcome: "selected", optionId: allow.optionId } };
    }

    this.deniedPermissions++;
    const reject =
      options.find((option) => isRecord(option) && option.kind === "reject_once") ||
      options.find((option) => isRecord(option) && option.kind === "reject_always");
    return reject
      ? { outcome: { outcome: "selected", optionId: (reject as JsonRecord).optionId } }
      : { outcome: { outcome: "cancelled" } };
  }

  // ── One turn ──────────────────────────────────────────────────────────────

  private assertCanPrompt(): void {
    if (this.dead) throw this.deadError || new Error("agy process is not running");
    if (!this.isIdle) throw conversationBusy();
  }

  private promptInstructions(input: AgyPromptInput) {
    const instructions = (input.instructions || "").trim();
    const instructionHash = crypto.createHash("sha256").update(instructions).digest("hex");
    const changed = this.instructionHash && this.instructionHash !== instructionHash;
    if (changed && this.clientTools.waiting) {
      throw new AgyTurnError("System instructions changed during a pending ACP call.", 400, true);
    }
    return { instructions, instructionHash, changed };
  }

  private toolReplyMessage(input: AgyPromptInput): AgyMessage | undefined {
    const messages = input.messages ?? [];
    return this.holdsHistory(messages) ? messages.at(-1) : undefined;
  }

  /**
   * Run one prompt and resolve with what the caller should see.
   *
   * The turn holds a text filter across chunks because classification is only
   * possible at the end (see `agyAgentText`), and a cancel is honoured by asking
   * agy rather than by dropping the reply: agy keeps the conversation, and a
   * caller that retries continues instead of replaying its history.
   */
  async prompt(input: AgyPromptInput): Promise<AgyTurnResult> {
    this.assertCanPrompt();

    this.reserved = true;
    try {
      try {
        await this.start();
      } catch (error) {
        this.dispose("agy bridge: start failed");
        throw error;
      }
      if (input.signal?.aborted) return this.cancelledBeforeStart([]);
      const { instructions, instructionHash, changed } = this.promptInstructions(input);
      if (changed) {
        this.retireSession();
        input = { ...input, sessionId: undefined };
      }
      this.instructionHash = instructionHash;
      if (this.clientTools.waiting) {
        const message = this.toolReplyMessage(input);
        const resume = this.clientTools.prepareResume(message);
        if (input.tools) await this.catalog.syncTools(input.tools);
        if (input.signal?.aborted) return this.cancelledBeforeStart([]);
        return await this.runTurn(input, {
          turn: this.startTurn(input),
          parts: message?.parts ?? [],
          instructions,
          preCompacted: false,
          resume,
        });
      }
      const { preCompacted, directive } = await this.prepareTurn(input, instructions);
      // The abort listener is bound with the turn, so an abort that landed
      // during setup has not been heard yet: honour it before agy is sent anything.
      if (input.signal?.aborted) return this.cancelledBeforeStart([]);
      const parts = this.turnParts(input, instructions, directive);
      assertAttachmentsSupported(parts, {
        images: this.supportsImages,
        audio: this.supportsAudio,
        documents: this.supportsDocuments,
      });
      this.toolHandler = input.onToolCall || null;

      return await this.runTurn(input, {
        turn: this.startTurn(input),
        parts,
        instructions,
        preCompacted,
      });
    } finally {
      this.reserved = false;
      this.touch();
    }
  }

  /** Open the session and apply this turn's model, effort, limit and tool catalog. */
  private async prepareTurn(
    input: AgyPromptInput,
    instructions: string
  ): Promise<{ preCompacted: boolean; directive: string }> {
    const preCompacted = await this.openSession(input, instructions);
    const modelChanged = input.model && this.currentModel !== input.model;
    if (modelChanged) await this.restoreOutputLimit();
    if (input.model) await this.selectModel(input.model, input);
    if (
      !modelChanged &&
      input.effort &&
      !this.configMethodUnsupported &&
      !this.nativeOrchestratorSelected
    ) {
      await this.applyEffort(input.effort, false);
    }
    const directive = await this.outputDirective(input);
    if (Array.isArray(input.tools)) await this.catalog.syncTools(input.tools);
    return { preCompacted, directive };
  }

  private async restoreOutputLimit(): Promise<void> {
    const prior = this.outputOverride;
    if (!prior) return;
    const control = configSelect(this.configOptions, prior.id);
    if (control?.currentValue !== prior.previous)
      await this.setConfig({ id: prior.id }, prior.previous);
    this.outputOverride = null;
  }

  /** The caller's directive plus the output limit, as a control or as instruction. */
  private async outputDirective(input: AgyPromptInput): Promise<string> {
    const directive = input.directive?.trim() || "";
    const limit = input.maxOutputTokens;
    if (typeof limit !== "number" || !Number.isInteger(limit) || limit <= 0) {
      await this.restoreOutputLimit();
      return directive;
    }
    const control = this.configMethodUnsupported
      ? undefined
      : ["max_output_tokens", "maxOutputTokens", "output_tokens"]
          .map((id) => configSelect(this.configOptions, id))
          .find(Boolean);
    if (control && typeof control.id === "string" && typeof control.currentValue === "string") {
      if (control.currentValue !== String(limit)) {
        this.outputOverride ??= { id: control.id, previous: control.currentValue };
        await this.setConfig(control, String(limit));
      }
      return directive;
    }
    return [directive, `[Output limit: keep the reply under about ${limit} tokens.]`]
      .filter(Boolean)
      .join("\n");
  }

  /** Send one turn and settle it, whatever agy answers. */
  private async runTurn(
    input: AgyPromptInput,
    ctx: {
      turn: TurnState;
      parts: PromptPart[];
      instructions: string;
      preCompacted: boolean;
      resume?: () => void;
    }
  ): Promise<AgyTurnResult> {
    const abort = this.bindAbort(input, ctx.turn);
    try {
      if (!this.nativeOrchestratorSelected && !this.configMethodUnsupported) {
        input.onSelectedEffort?.(selectedAgyEffort(this.configOptions, this.currentModel));
      }
      const result = await this.clientTools.wait(() => this.sendPrompt(ctx.parts), ctx.resume);
      if (ctx.turn.handoffRequested && (ctx.turn.cancelRequested || !this.clientTools.waiting)) {
        // The prompt ended before the batch was published. No client action is pending.
        this.dispose("agy bridge: cancelled during tool handoff");
        return this.cancelledBeforeStart([]);
      }
      return this.finishTurn(input, ctx, result);
    } catch (error) {
      if (error instanceof AcpTimeoutError) {
        this.conn?.notify("session/cancel", { sessionId: this.sessionId });
        // The kill is immediate, so give the child a bounded moment to read the
        // line first; a fast runner otherwise kills it before it can act on it.
        await new Promise((resolve) =>
          setTimeout(resolve, configured("AGY_BRIDGE_CANCEL_GRACE_MS", DEFAULT_CANCEL_GRACE_MS))
        );
        this.dispose("agy bridge: turn timed out");
        throw error;
      }
      if (ctx.turn.cancelRequested) {
        if (ctx.turn.handoffRequested) this.dispose("agy bridge: aborted tool batch");
        return this.cancelledBeforeStart([]);
      }
      throw error;
    } finally {
      input.signal?.removeEventListener("abort", abort);
      this.turn = null;
      this.toolHandler = null;
    }
  }

  /** Ask agy for one turn under the turn deadline. */
  private sendPrompt(parts: PromptPart[]): Promise<JsonRecord | null> {
    return this.request(
      "session/prompt",
      { sessionId: this.sessionId, prompt: parts.length ? parts : [{ type: "text", text: "" }] },
      configured("AGY_BRIDGE_TURN_TIMEOUT_MS", DEFAULT_TURN_TIMEOUT_MS)
    );
  }

  /** Account for a completed turn and turn it into the caller's result. */
  private finishTurn(
    input: AgyPromptInput,
    ctx: { turn: TurnState; parts: PromptPart[]; instructions: string; preCompacted: boolean },
    result: JsonRecord | null
  ): AgyTurnResult {
    const { turn, preCompacted } = ctx;
    const stopReason =
      isRecord(result) && typeof result.stopReason === "string" ? result.stopReason : "end_turn";
    this.hasSentFirstTurn = true;

    const ended = turn.text.end();
    if (ended.text) turn.onText?.(ended.text);
    const text = turn.emitted + ended.text;

    this.recordTurn(input.messages, turn, text);
    this.sessionTokens +=
      promptTokens(ctx.parts) + (text ? estimateTokens(text) : 0) + estimateTokens(turn.thinking);

    const usage = readUsage(result);

    // A handoff is a finished turn, not a failed one: the tool is the caller's to run.
    if (turn.handoffRequested) return this.turnResult(turn, text, "tool_use", preCompacted, usage);
    if (ended.failed) {
      throw turnFailure(ended.detail || "", ended.core || "", ctx.instructions);
    }
    if (turn.cancelRequested) return this.turnResult(turn, "", "cancelled", preCompacted, usage);
    return this.turnResult(turn, text, stopReason, preCompacted, usage);
  }

  /** Record the assistant side of a finished turn as the session's transcript boundary. */
  private recordTurn(messages: AgyMessage[] | undefined, turn: TurnState, text: string): void {
    if (!messages?.length) return;
    if (!text.trim() && !turn.toolCalls.length && turn.thinking) {
      // No public assistant turn exists for the client to replay.
      this.dispose("agy bridge: incomplete turn");
      return;
    }
    const parts: PromptPart[] = text ? [{ type: "text", text }] : [];
    for (const call of turn.toolCalls) {
      const args = isRecord(call.arguments) ? call.arguments : {};
      appendPrompt(parts, renderFunctionCall({ name: call.name, id: call.id, args }));
    }
    const toolCallIds = turn.toolCalls.map((call) => call.id ?? "");
    if (parts.length) {
      this.noteSent(messages, {
        role: "assistant",
        parts,
        ...(toolCallIds.length && { toolCallIds }),
      });
    }
  }

  /** The result of a turn that never reached agy, because it was already aborted. */
  private cancelledBeforeStart(toolCalls: AgyToolCall[]): AgyTurnResult {
    return {
      text: "",
      thinking: "",
      stopReason: "cancelled",
      sessionId: this.sessionId,
      model: this.currentModel,
      toolCalls,
    };
  }

  /**
   * Make sure a session is open for this turn, and say whether it had to be
   * retired first.
   *
   * agy compacts its own transcript somewhere around 300k tokens and keeps
   * whatever it decides; retiring the session a little before that is the only
   * way for this side to choose. Nothing is lost: the caller holds the
   * conversation and the replay is bounded by this module's budget.
   */
  private async openSession(input: AgyPromptInput, instructions: string): Promise<boolean> {
    let preCompacted = false;
    if (this.sessionId && this.sessionTokens >= maxSessionTokens()) {
      this.retireSession();
      preCompacted = true;
    }
    if (!preCompacted && input.sessionId && input.sessionId !== this.sessionId) {
      await this.resume(input.sessionId, instructions);
      if (!this.sessionId) {
        await this.ensureSession(instructions);
      } else {
        // A resumed session was filled by someone else, so its size is only
        // knowable from the conversation the caller sent along with it.
        this.sessionTokens = transcriptTokens(input.messages ?? []);
      }
    } else {
      await this.ensureSession(instructions);
    }
    return preCompacted;
  }

  /** The bookkeeping one running turn needs, made current. */
  private startTurn(input: AgyPromptInput): TurnState {
    if (!this.nextCallId) this.nextCallId = nextReplayCallId(input.messages);
    const turn = createTurn(input);
    this.turn = turn;
    this.touch();
    return turn;
  }

  /**
   * What to send agy this turn.
   *
   * The client's system prompt rides the first user turn unless the session was
   * asked to carry it, which is what keeps Antigravity from turning the request
   * away.
   */
  private turnParts(input: AgyPromptInput, instructions: string, directive: string): PromptPart[] {
    const parts = userTurnParts(this.renderParts(input));
    if (directive) appendPrompt(parts, `\n\n${directive}`);
    if (this.instructionsInSession || !instructions || this.hasSentFirstTurn) return parts;
    return firstTurnParts(parts, instructions);
  }

  /** Ask agy to cancel when the caller aborts; returns the unbind callback. */
  private bindAbort(input: AgyPromptInput, turn: TurnState): () => void {
    const abort = (): void => {
      if (turn.cancelRequested) return;
      turn.cancelRequested = true;
      this.conn?.notify("session/cancel", { sessionId: this.sessionId });
      if (turn.handoffRequested) this.dispose("agy bridge: aborted pending tool");
    };
    input.signal?.addEventListener("abort", abort, { once: true });
    return abort;
  }

  /** What the caller sees for a turn that ended, whatever the reason was. */
  private turnResult(
    turn: TurnState,
    text: string,
    stopReason: string,
    preCompacted: boolean,
    usage?: AgyTurnResult["usage"]
  ): AgyTurnResult {
    return {
      text,
      thinking: turn.thinking,
      stopReason,
      tier: this.accountTier,
      sessionId: this.sessionId,
      model: this.currentModel,
      toolCalls: turn.toolCalls,
      estimatedSessionTokens: this.sessionTokens,
      preCompacted,
      ...(usage && Object.keys(usage).length ? { usage } : {}),
    };
  }

  /**
   * Whether an incoming conversation continues what this session was sent.
   *
   * A client that resends its full history on every call sends this session's
   * own turns back as a prefix; a client that edited or rewound its history
   * does not. Only the second case is a divergence, and it has to be detected
   * here because it is the process — not the caller — that knows what it holds.
   *
   * A session that has been sent nothing continues anything: it is about to be
   * opened with whatever the first request carries.
   */
  private continuation(messages: AgyMessage[]): number | null {
    if (this.hasSentFirstTurn && !hasPrefix(messages, this.sentMessages)) return null;
    // Only the next user turn can answer the suspended prompt.
    if (this.clientTools.waiting) {
      const last = messages.at(-1);
      if (messages.length !== this.sentMessages.length + 1) return null;
      if (last?.role !== "user" || !last.toolResults) return null;
    }
    return this.sentMessages.length;
  }

  holdsHistory(messages: AgyMessage[]): boolean {
    return this.continuation(messages) !== null;
  }

  /**
   * What to send agy for this turn: the whole conversation with its history for
   * a session that has not been sent anything, or just the live turn for one
   * that has.
   *
   * `sentMessages` is this process's own record of what it handed agy. It exists
   * because a proxied request resends the whole conversation on every call while
   * the session already holds its part of it: replaying that part would show the
   * model its own transcript twice, and a model answers what it reads.
   */
  private renderParts(input: AgyPromptInput): PromptPart[] {
    if (!input.messages?.length) return input.parts;
    const parts = this.hasSentFirstTurn
      ? renderContinuedTurnParts({ messages: input.messages, from: this.sentMessages.length })
      : renderInitialPromptParts({ messages: input.messages });
    return parts.length ? parts : input.parts;
  }

  /**
   * Record the turns agy now holds.
   *
   * The whole conversation is recorded, including the turn just answered: that
   * is what the session was told, and it is the boundary the next render
   * compares against. Recording only the part before the live turn would let an
   * edit inside that turn pass as a continuation.
   */
  private noteSent(messages: AgyMessage[], assistant?: AgyMessage): void {
    this.sentMessages = messages.map((message) => ({ ...message }));
    if (assistant) this.sentMessages.push(assistant);
  }

  /**
   * Drop the current session so the next prompt opens a fresh one.
   *
   * Not a dispose: the process, its handshake and the operator's sign-in are all
   * still good, and reopening a session is one round-trip. The transcript is what
   * has to go — agy would otherwise decide by itself what to keep.
   */
  private retireSession(): void {
    this.sessionId = null;
    this.hasSentFirstTurn = false;
    this.sessionTokens = 0;
    this.sentMessages = [];
    this.instructionsInSession = false;
    this.nativeOrchestratorSelected = false;
    this.configOptions = [];
    this.legacyModels = [];
  }

  /**
   * Continue an existing agy session, falling back to a fresh one.
   *
   * A conversation agy no longer has is not a failure: this transport is reached
   * through a proxy, and the client keeps its own history. Starting a new
   * session serves that request; refusing it would turn a lost conversation
   * into an outage.
   */
  async resume(sessionId: string, instructions = ""): Promise<void> {
    if (sessionId === this.sessionId) return;
    if (!this.resumeSupported) {
      await this.ensureSession(instructions);
      return;
    }
    try {
      const session = await this.request(
        "session/resume",
        { sessionId, cwd: this.options.workDir, mcpServers: [] },
        setupTimeoutMs()
      );
      if (!isRecord(session)) throw new Error("empty session/resume result");
      this.readSessionTier(session);
      this.sessionId = sessionId;
      this.hasSentFirstTurn = true;
      const models = isRecord(session.models) ? session.models : {};
      this.currentModel =
        typeof models.currentModelId === "string" ? models.currentModelId : this.currentModel;
      if (Array.isArray(session.configOptions)) this.configOptions = session.configOptions;
      else if (this.nativeOrchestratorSelected) this.configOptions = [];
      this.legacyModels = legacyModelChoices(session.models);
    } catch {
      // agy does not have it any more; a new session is the only answer that
      // still serves the caller.
      this.sessionId = null;
      await this.ensureSession(instructions);
    }
  }

  // ── Death and disposal ────────────────────────────────────────────────────

  private markDead(error: Error): void {
    if (this.dead) return;
    this.dead = true;
    this.deadError = error;
    this.conn?.close(error);
  }

  /** Restart the idle timer; the pool drops a process nobody is using. */
  private touch(): void {
    if (this.idleTimer) clearTimeout(this.idleTimer);
    this.idleTimer = null;
    if (this.disposed) return;
    if (this.dead) {
      this.dispose("agy bridge: process died");
      return;
    }
    const idleMs = configured("AGY_BRIDGE_IDLE_MS", DEFAULT_IDLE_MS);
    this.idleTimer = setTimeout(() => {
      if (this.turn || this.reserved || this.starting || this.clientTools.waiting) this.touch();
      else this.dispose("agy bridge: idle");
    }, idleMs);
    this.idleTimer.unref?.();
  }

  dispose(reason: string): void {
    if (this.disposed) return;
    this.disposed = true;
    if (this.idleTimer) clearTimeout(this.idleTimer);
    unregisterBridgePeer(this.token);
    this.clientTools.close();
    this.catalog.dispose();
    this.markDead(new Error(reason));
    if (this.child?.pid) {
      const kill = windowsTreeKill([this.child.pid]);
      if (kill) {
        try {
          const killer = spawn(kill.file, kill.args, { stdio: "ignore", windowsHide: true });
          // A spawn failure (no taskkill) arrives as an event, not a throw; an
          // unheard "error" event would take the whole server down.
          killer.on("error", () => {
            /* the process is going either way */
          });
          killer.unref();
        } catch {
          /* the process is going either way */
        }
      } else {
        try {
          this.child.kill();
        } catch {
          /* already gone */
        }
      }
    }
    if (this.workspace) {
      try {
        fs.rmSync(this.workspace, { recursive: true, force: true });
      } catch {
        /* a temp directory left behind is not worth failing over */
      }
    }
    this.onDispose(this.key, this, this.childClosed);
  }
}

// `ideToolOf` is re-exported here because both halves reason about the same
// names, and a caller of this module should not have to reach into the bridge.
export { ideToolOf };

/** Read CLI metadata at sign-in without starting a model turn or borrowing a pooled session. */
export async function probeAgyAccountTier(agyPath: string, home: string, connectionId?: string) {
  return inAccount(home, async () => {
    const extraEnv = await connectionProxyEnv(connectionId, undefined, "account");
    const probe = new AgyAcpProcess(
      crypto.randomUUID(),
      { agyPath, workDir: process.cwd(), tools: [], extraEnv },
      () => {}
    );
    try {
      return await probe.probeTier();
    } finally {
      probe.dispose("agy bridge: sign-in tier probe finished");
    }
  });
}

// ── The pool ────────────────────────────────────────────────────────────────

const processes = new Map<string, AgyAcpProcess>();
const retiring = new Set<Promise<void>>();
let waitingForRetirement = false;

function conversationBusy(): AgyTurnError {
  return new AgyTurnError(
    "agy bridge: this conversation still has an unfinished response",
    409,
    true
  );
}

/**
 * The pool key: one process per connection and conversation.
 *
 * The conversation is part of it because agy keeps the session inside the
 * process: two conversations sharing a process would each see the other's
 * history in its replies. The binary path is part of it too, so an operator who
 * points at a different agy gets a process of its own.
 */
export function processKey(parts: {
  connectionId: string;
  conversationId: string;
  agyPath: string;
  model?: string | null;
  home?: string | null;
  accountContext?: string;
  extraEnv?: Record<string, string>;
}): string {
  const { connectionId, conversationId, agyPath, model, home } = parts;
  const route = agyProxyFingerprint(parts.extraEnv);
  return crypto
    .createHash("sha256")
    .update(
      JSON.stringify([
        connectionId,
        conversationId,
        agyRuntimeIdentity(agyPath, home ?? null, parts.accountContext),
        model || "",
        route,
      ])
    )
    .digest("hex");
}

export function agyProcessCount(): number {
  return processes.size;
}

/** Every live process's key; a test and an ops probe. */
export function agyProcessKeys(): string[] {
  return [...processes.keys()];
}

export type AgyPromptRequest = AgyPromptInput & {
  connectionId: string;
  /** Omit for a single-use worker that receives the full client transcript. */
  conversationId?: string;
  workDir: string;
  agyPath?: string | null;
  accountContext?: string;
  /** Per-account egress (sticky proxy) and other spawn-only variables. */
  extraEnv?: Record<string, string>;
};

/**
 * Run one prompt through the pooled process for this connection/conversation.
 *
 * A dead or overflowing pool entry is replaced rather than reused: agy keeps its
 * state in the process, so a process that lost its connection cannot be repaired.
 */
export async function runAgyPrompt(request: AgyPromptRequest): Promise<AgyTurnResult> {
  const agyPath = requiredAgyPath(request);
  const singleUse = !request.conversationId;
  const key = processKey({
    connectionId: request.connectionId,
    conversationId: request.conversationId || crypto.randomUUID(),
    agyPath,
    model: request.model,
    home: currentHome(),
    accountContext: request.accountContext,
    extraEnv: request.extraEnv,
  });

  const existing = reuseInstance(key, request);
  if (existing) return existing.prompt({ ...request, sessionId: existing.activeSessionId });

  const limit = Math.max(1, configured("AGY_BRIDGE_MAX_PROCS", DEFAULT_MAX_PROCS));
  if (processes.size + retiring.size >= limit) {
    await makeRoom();
    const admitted = reuseInstance(key, request);
    if (admitted) return admitted.prompt({ ...request, sessionId: admitted.activeSessionId });
    if (processes.size + retiring.size >= limit) throw poolBusy();
  }
  const instance = createInstance(key, request, agyPath);
  try {
    return await instance.prompt(request);
  } finally {
    if (singleUse) instance.dispose("agy bridge: scoped request ended");
  }
}

export async function inspectAgyAcpModels(
  connectionId: string,
  agyPath: string,
  workDir: string,
  extraEnv?: Record<string, string>
): Promise<AgyOfferedModel[]> {
  const capacity = Math.max(1, configured("AGY_BRIDGE_MAX_PROCS", DEFAULT_MAX_PROCS));
  if (processes.size + retiring.size >= capacity) throw poolBusy();
  const instance = createInstance(
    `catalog:${crypto.randomUUID()}`,
    { connectionId, workDir, agyPath, extraEnv, parts: [] },
    agyPath
  );
  try {
    return await instance.modelChoices();
  } finally {
    instance.dispose("agy bridge: catalog read ended");
  }
}

function poolBusy(): AgyTurnError {
  return new AgyTurnError("agy bridge: all workers are busy; retry shortly", 503);
}

/** Count a retiring worker until its child exits, with at most one waiting request. */
async function makeRoom(): Promise<void> {
  if (waitingForRetirement) throw poolBusy();
  if (!retiring.size) {
    const idle = [...processes.values()].find((instance) => instance.canEvict);
    if (!idle) throw poolBusy();
    idle.dispose("agy bridge: pool pressure");
  }
  if (!retiring.size) return;
  waitingForRetirement = true;
  let timeout: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      ...retiring,
      new Promise<never>((_, reject) => {
        timeout = setTimeout(() => reject(poolBusy()), RETIRE_GRACE_MS);
      }),
    ]);
  } finally {
    if (timeout) clearTimeout(timeout);
    waitingForRetirement = false;
  }
}

/** The agy to drive, or the actionable error a caller gets when there is none. */
function requiredAgyPath(request: AgyPromptRequest): string {
  const agyPath = request.agyPath || resolveAgyBinary();
  if (agyPath) return agyPath;
  throw new AgyTurnError(
    `agy: the \`agy\` CLI was not found. Install it manually (${getOfficialAgyInstallCommand()}) and sign in, or turn AGY_CLI_TRANSPORT off.`,
    500,
    true
  );
}

/**
 * The pooled process this request may continue, if any.
 *
 * A conversation that does not continue what this session holds is a different
 * conversation wearing the same id — an edited or rewound history. Replaying it
 * into the live session would leave the model holding two versions of the same
 * turn, so that process is retired and a fresh session opened under it, which is
 * also what upstream does.
 */
function reuseInstance(key: string, request: AgyPromptRequest): AgyAcpProcess | undefined {
  const instance = processes.get(key);
  if (!instance) return undefined;
  if (instance.isDisposed || instance.isDead) {
    instance.dispose("agy bridge: process died");
    return undefined;
  }
  if (!instance.isIdle) throw conversationBusy();
  // Text cannot replace a missing result. Only attachments still require a full prompt replay.
  const last = request.messages?.at(-1);
  if (!instance.canEvict && (last?.toolResults || !last?.parts.some((p) => p.type !== "text"))) {
    return instance;
  }
  if (request.messages?.length && !instance.holdsHistory(request.messages)) {
    instance.dispose("agy bridge: conversation diverged");
    processes.delete(key);
    return undefined;
  }
  return instance;
}

/** Pool a fresh process for `key`, replacing a dead entry in place. */
function createInstance(key: string, request: AgyPromptRequest, agyPath: string): AgyAcpProcess {
  processes.get(key)?.dispose("agy bridge: replaced");
  const instance = new AgyAcpProcess(
    key,
    {
      agyPath,
      workDir: request.workDir,
      tools: request.tools || [],
      model: request.model,
      effort: request.effort,
      explicitEffort: request.explicitEffort,
      nativeOrchestrator: request.nativeOrchestrator,
      extraEnv: request.extraEnv,
    },
    (disposedKey, disposed, closed) => {
      if (processes.get(disposedKey) === disposed) processes.delete(disposedKey);
      if (closed) {
        retiring.add(closed);
        void closed.then(() => retiring.delete(closed));
      }
    }
  );
  processes.set(key, instance);
  return instance;
}

/** Stop every pooled process; a test and shutdown helper. */
export async function shutdownAgyPool(): Promise<void> {
  for (const [key, instance] of [...processes]) {
    try {
      instance.dispose("agy bridge: shutting down");
    } catch {
      /* one process failing to stop must not block the rest */
    }
    processes.delete(key);
  }
  resetShimDir();
  // The loopback control server outlives individual processes, so a shutdown
  // has to close it too: the shim dials it, and nothing else will.
  await closeControlServer();
}

/** The deadline agy gives an MCP call before it fails it itself. */
export function ideCallDeadlineMs(): number {
  return configured("AGY_BRIDGE_IDE_CALL_DEADLINE_MS", DEFAULT_IDE_CALL_DEADLINE_MS);
}
