import { createInterface } from "node:readline";

const sessionId = "usage-fixture";
const levels = new Set(["INFO", "WARNING", "ERROR", "DEBUG"]);
function log(level, message) {
  if (!levels.has(level)) throw new TypeError("Invalid fixture log level");
  process.stderr.write(`${new Date().toISOString()} [${level}] ${message}\n`);
}
function send(message) {
  process.stdout.write(`${JSON.stringify({ jsonrpc: "2.0", ...message })}\n`);
}
function usageFor(mode) {
  if (mode === "missing") return undefined;
  if (mode === "invalid") {
    return {
      totalTokens: -1,
      inputTokens: 1.5,
      outputTokens: Number.MAX_SAFE_INTEGER + 1,
      thoughtTokens: "not-a-counter",
      cachedReadTokens: -7,
      cachedWriteTokens: 0.5,
    };
  }
  const usage = { totalTokens: 1100, inputTokens: 1000, outputTokens: 100 };
  if (mode === "partial") return usage;
  return {
    ...usage,
    thoughtTokens: 20,
    cachedReadTokens: mode === "zero" ? 0 : 700,
    cachedWriteTokens: mode === "zero" ? 0 : 100,
    _meta: { unrelated: "discard-this-metadata" },
  };
}

for await (const line of createInterface({ input: process.stdin })) {
  const { id, method, params } = JSON.parse(line);
  if (method === "initialize") {
    send({ id, result: { protocolVersion: 1, agentCapabilities: {} } });
  } else if (method === "session/new") {
    send({ id, result: { sessionId } });
  } else if (method === "session/prompt") {
    const update = {
      sessionUpdate: "usage_update",
      used: 123,
      size: 200000,
      cost: { amount: 0.02, currency: "USD" },
      _meta: { cachedReadTokens: 9999 },
    };
    send({ method: "session/update", params: { sessionId: "unrelated-session", update } });
    send({ method: "session/update", params: { sessionId, update } });
    send({
      method: "session/update",
      params: {
        sessionId,
        update: {
          sessionUpdate: "agent_message_chunk",
          content: { type: "text", text: "usage fixture answer" },
        },
      },
    });
    send({
      id,
      result: {
        stopReason: "end_turn",
        usage: usageFor(params.prompt[0].text),
        _meta: { usage: { cachedReadTokens: 9999 } },
      },
    });
    log("DEBUG", "Sent synthetic usage observation");
  }
}
