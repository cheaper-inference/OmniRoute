import { randomUUID } from "node:crypto";
import { createInterface } from "node:readline";

const sessionId = `official-${randomUUID()}`;
const history = [];
let grantMarker = null;
let serverMetadata = null;
const levels = new Set(["INFO", "WARNING", "ERROR", "DEBUG"]);
const log = (severity, message) => {
  const level = levels.has(severity) ? severity : "INFO";
  process.stderr.write(`${new Date().toISOString()} ${level} ${message}\n`);
};
const send = (payload) =>
  process.stdout.write(JSON.stringify({ jsonrpc: "2.0", ...payload }) + "\n");
const reply = (id, result) => send({ id, result });
const update = (value) => send({ method: "session/update", params: { sessionId, update: value } });

if (process.env.ACP_FIXTURE_HOLD_SHUTDOWN === "true") {
  // Let the test release this worker after checking retirement capacity.
  setInterval(() => {}, 1000);
  process.on("SIGTERM", () => log("WARNING", "Holding fixture shutdown until test release"));
}

log("INFO", "Conversation fixture started");
createInterface({ input: process.stdin }).on("line", (line) => {
  const request = JSON.parse(line);
  if (request.method === "initialize") {
    reply(request.id, {
      protocolVersion: 1,
      agentCapabilities: { mcpCapabilities: { http: true } },
      authMethods: [],
    });
  } else if (request.method === "session/new") {
    const descriptor = request.params.mcpServers[0];
    grantMarker = descriptor?.headers[0]?._meta?.fixture?.marker ?? null;
    serverMetadata = descriptor?._meta ?? null;
    reply(request.id, { sessionId });
  } else if (request.method === "session/prompt") {
    if (request.params.sessionId !== sessionId) {
      log("ERROR", "Unexpected session identifier");
      send({ id: request.id, error: { code: -32602, message: "Wrong session" } });
      return;
    }
    const prompt = request.params.prompt.map((part) => part.text || "").join("");
    history.push(prompt);
    log("DEBUG", "Prompt received");
    if (prompt === "fixture:exit") return process.exit(3);
    if (prompt === "fixture:fail") {
      log("ERROR", "Requested fixture failure");
      send({ id: request.id, error: { code: -32603, message: "Fixture failure" } });
      return;
    }
    if (prompt === "fixture:hang") return;
    const finish = () => {
      update({
        sessionUpdate: "tool_call",
        toolCallId: `turn-${history.length}`,
        title: "Observed fixture tool",
        status: "completed",
      });
      update({ sessionUpdate: "usage_update", used: history.length * 10, size: 1000 });
      update({
        sessionUpdate: "agent_message_chunk",
        content: {
          type: "text",
          text: JSON.stringify({
            sessionId,
            pid: process.pid,
            history: [...history],
            grantMarker,
            serverMetadata,
          }),
        },
      });
      reply(request.id, {
        stopReason:
          prompt === "fixture:cancelled"
            ? "cancelled"
            : prompt === "fixture:max-tokens"
              ? "max_tokens"
              : "end_turn",
      });
    };
    if (prompt === "fixture:delay") setTimeout(finish, 100);
    else finish();
  } else if (request.method === "session/cancel") {
    log("WARNING", "Cancellation received");
  }
});
