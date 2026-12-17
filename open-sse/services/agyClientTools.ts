import type { Socket } from "node:net";
import type { JsonRecord } from "./agyAcpConnection.ts";
import type { AgyMessage } from "./agyPromptRender.ts";
import { AgyTurnError } from "./agyCliProtocol.ts";
import { stableJSON } from "./agyMcpBridge.ts";

function mcpResult(response: JsonRecord, before: string[] = [], after: string[] = []) {
  const value = response.error ?? response.result ?? response.content ?? response;
  const text = typeof value === "string" ? value : stableJSON(value);
  const failed =
    response.error != null ||
    response.isError === true ||
    response.is_error === true ||
    (response.isError !== false &&
      response.is_error !== false &&
      /^\[tool_error: true\](?:\n|$)/.test(text));
  // A suspended prompt only accepts MCP replies. Keep context in separate, labelled text blocks.
  const content = [...before, text, ...after].map((text) => ({ type: "text", text }));
  return { content, ...(failed && { isError: true }) };
}

/** A single ACP prompt can span several client requests. Only its owning worker may resume it. */
export class AgyClientTools {
  private sockets = new Map<string, Socket>();
  private prompt?: Promise<JsonRecord | null>;
  private handoff = Promise.withResolvers<null>();
  private batchTimer?: ReturnType<typeof setTimeout>;
  private expiry?: ReturnType<typeof setTimeout>;
  private published = false;

  private readonly retire: () => void;

  constructor(retire: () => void) {
    this.retire = retire;
  }

  get waiting(): boolean {
    return this.published;
  }

  add(id: string, socket: Socket, parallel: boolean, deadline: number): void {
    if (!this.sockets.size) {
      this.expiry = setTimeout(this.retire, deadline);
      this.expiry.unref?.();
      // Concurrent MCP calls arrive on separate sockets. Bound the batch from its first call.
      this.batchTimer = setTimeout(
        () => {
          this.published = true;
          this.handoff.resolve(null);
        },
        parallel ? 40 : 0
      );
      this.batchTimer.unref?.();
    }
    this.sockets.set(id, socket);
    socket.once("close", () => {
      if (this.sockets.get(id) === socket) this.retire();
    });
  }

  /** Validate the whole batch before changing the catalog or answering any socket. */
  prepareResume(message?: AgyMessage): () => void {
    const results = message?.toolResults ?? [];
    const byId = new Map(results.map((result, index) => [result.id, index]));
    if (
      results.length !== this.sockets.size ||
      byId.size !== this.sockets.size ||
      [...this.sockets.keys()].some((id) => !byId.has(id))
    ) {
      throw new AgyTurnError("The tool results do not match the pending ACP calls.", 400, true);
    }
    const context = message?.toolContext;
    const replies = [...this.sockets].map(([id, socket]) => {
      const index = byId.get(id)!;
      const before = index === 0 ? context?.[0] : undefined;
      const result = mcpResult(results[index].response, before, context?.[index + 1]);
      return { socket, payload: stableJSON({ result }) + "\n" };
    });
    return () => {
      if (!this.published) throw new AgyTurnError("The pending ACP calls expired.", 400, true);
      this.resetBatch();
      for (const { socket, payload } of replies) socket.end(payload);
    };
  }

  async wait(send: () => Promise<JsonRecord | null>, resume?: () => void) {
    if (resume) {
      resume();
    } else {
      const prompt = send();
      this.prompt = prompt;
      const settled = () => {
        if (this.prompt === prompt && this.published) this.retire();
      };
      void prompt.then(settled, settled);
    }
    try {
      return await Promise.race([this.prompt!, this.handoff.promise]);
    } finally {
      if (!this.published) this.close();
    }
  }

  private resetBatch(): void {
    clearTimeout(this.batchTimer);
    clearTimeout(this.expiry);
    this.published = false;
    this.sockets.clear();
    this.handoff = Promise.withResolvers<null>();
  }

  close(): void {
    this.prompt = undefined;
    for (const socket of this.sockets.values()) socket.destroy();
    this.resetBatch();
  }
}
