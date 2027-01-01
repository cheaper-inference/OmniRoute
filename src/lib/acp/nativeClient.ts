import { type ChildProcess } from "node:child_process";
import { Readable, Writable } from "node:stream";
import * as acp from "@agentclientprotocol/sdk";
import { boundedFrames } from "./buffers";
import {
  normalizeAcpUsage,
  normalizeAcpUsageUpdate,
  type NativeAcpUsageObservation,
  type NativeAcpUsageUpdate,
} from "./usage";

export type NativeAcpToolUpdate = Extract<
  acp.SessionUpdate,
  { sessionUpdate: "tool_call" | "tool_call_update" }
>;

export interface NativeAcpPromptResult {
  stopReason: acp.StopReason;
  usage?: NativeAcpUsageObservation;
}

export function snapshotHttpMcpServers(
  servers: readonly acp.McpServerHttp[] = []
): (acp.McpServerHttp & { type: "http" })[] {
  return servers.map(({ name, url, headers, _meta }) => ({
    type: "http",
    name,
    url,
    headers: structuredClone(headers),
    ...(_meta === undefined ? {} : { _meta: structuredClone(_meta) }),
  }));
}

export class NativeAcpClient {
  readonly connection: acp.ClientConnection;
  private sessionId?: string;

  constructor(
    child: ChildProcess,
    onText: (text: string) => void,
    onToolUpdate?: (update: NativeAcpToolUpdate) => void,
    onUsageUpdate?: (update: NativeAcpUsageUpdate) => void
  ) {
    if (!child.stdin || !child.stdout) throw new Error("ACP agent stdio is unavailable");
    const input = Readable.toWeb(child.stdout) as ReadableStream<Uint8Array>;
    const output = Writable.toWeb(child.stdin) as WritableStream<Uint8Array>;
    const app = acp
      .client({ name: "omniroute" })
      .onRequest(acp.methods.client.session.requestPermission, () => ({
        outcome: { outcome: "cancelled" },
      }))
      .onNotification(acp.methods.client.session.update, ({ params }) => {
        if (params.sessionId !== this.sessionId) return;
        const update = params.update;
        if (update.sessionUpdate === "agent_message_chunk" && update.content.type === "text")
          onText(update.content.text);
        if (update.sessionUpdate === "tool_call" || update.sessionUpdate === "tool_call_update")
          onToolUpdate?.(update);
        if (update.sessionUpdate === "usage_update") {
          const observation = normalizeAcpUsageUpdate(update);
          if (observation) onUsageUpdate?.(observation);
        }
      });
    this.connection = app.connect(acp.ndJsonStream(output, input.pipeThrough(boundedFrames())));
  }

  async initialize(cwd: string, httpMcpServers?: readonly acp.McpServerHttp[]): Promise<void> {
    const mcpServers = snapshotHttpMcpServers(httpMcpServers);
    const response = await this.connection.agent.request(acp.methods.agent.initialize, {
      protocolVersion: acp.PROTOCOL_VERSION,
      clientCapabilities: {},
    });
    if (response.protocolVersion !== acp.PROTOCOL_VERSION)
      throw new Error("ACP protocol version is unsupported");
    if (mcpServers.length > 0 && response.agentCapabilities?.mcpCapabilities?.http !== true)
      throw new Error("ACP agent does not support HTTP MCP servers");
    const session = await this.connection.agent.request(acp.methods.agent.session.new, {
      cwd,
      mcpServers,
    });
    this.sessionId = session.sessionId;
  }

  async prompt(text: string): Promise<acp.StopReason> {
    return (await this.promptResult(text)).stopReason;
  }

  async promptResult(text: string): Promise<NativeAcpPromptResult> {
    if (!this.sessionId) throw new Error("ACP session is not initialized");
    const response = await this.connection.agent.request(acp.methods.agent.session.prompt, {
      sessionId: this.sessionId,
      prompt: [{ type: "text", text }],
    });
    const usage = normalizeAcpUsage(response.usage);
    return { stopReason: response.stopReason, ...(usage ? { usage } : {}) };
  }

  async cancel(): Promise<void> {
    if (this.sessionId)
      await this.connection.agent.notify(acp.methods.agent.session.cancel, {
        sessionId: this.sessionId,
      });
  }

  close(): void {
    this.connection.close();
  }
}
