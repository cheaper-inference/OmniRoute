import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import http from "node:http";
import { registerHooks } from "node:module";
import { WebSocket } from "ws";
import { TAIL_DELIM } from "../../open-sse/services/compression/quantumLock/quantumPatterns.ts";

process.env.OMNIROUTE_WS_BRIDGE_SECRET = "compression-parity-fixture";
process.env.REQUIRE_API_KEY = "false";

const { createResponsesWsProxy } = await import("../../scripts/dev/responses-ws-proxy.mjs");
const { POST } = await import("../../src/app/api/internal/codex-responses-ws/route.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { updateCompressionSettings } = await import("../../src/lib/db/compression.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

const rows = Array.from({ length: 30 }, (_, i) => ({ name: `fixture-${i}`, status: "ok" }));
const prettyOutput = JSON.stringify(rows, null, 2);
const compactOutput = JSON.stringify(rows);
const compressionHeader = "x-omniroute-compression";
const sessionId = "550e8400-e29b-41d4-a716-446655440000";
const developerText = `Rules for session ${sessionId}.`;

test("Codex Responses WS prepares and applies compression policy on both turns of a socket", async (t) => {
  await createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "WS compression parity fixture",
    accessToken: "test-oauth-token",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { codexFingerprintMode: "off" },
  });
  await updateCompressionSettings({
    enabled: true,
    engines: { "codex-responses": { enabled: true } },
  });
  t.after(async () => {
    // Compression analytics writes are asynchronous.
    await new Promise((resolve) => setTimeout(resolve, 50));
    resetDbInstance();
  });

  const server = http.createServer();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => new Promise<void>((resolve) => server.close(() => resolve())));
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  const { port } = address;
  const baseUrl = `http://127.0.0.1:${port}`;
  const preparedHeaders: Array<string | undefined> = [];
  const upstreamSends: Array<{ input: Array<Record<string, unknown>> }> = [];
  let turn = 0;
  const proxy = createResponsesWsProxy({
    baseUrl,
    bridgeSecret: process.env.OMNIROUTE_WS_BRIDGE_SECRET,
    fetchImpl: async (url: URL, init: RequestInit) => {
      const request = new Request(url, init);
      const body = await request.clone().json();
      if (body.action === "prepare") preparedHeaders.push(body.headers?.[compressionHeader]);
      return POST(request);
    },
    wsFactory: async () => {
      const upstream = {
        onmessage: null as ((event: { data: string }) => void) | null,
        onclose: null as (() => void) | null,
        onerror: null,
        send(data: string) {
          upstreamSends.push(JSON.parse(data));
          const id = `resp_${++turn}`;
          setImmediate(() => {
            upstream.onmessage?.({
              data: JSON.stringify({
                type: "response.completed",
                response: { id, status: "completed" },
              }),
            });
          });
        },
        close() {
          upstream.onclose?.();
        },
      };
      return upstream;
    },
  });
  server.on("upgrade", async (req, socket, head) => {
    if (!(await proxy.handleUpgrade(req, socket, head))) socket.destroy();
  });

  async function checkSocket(
    directive: string | undefined,
    expectCompression: boolean,
    expectQuantumLock = false
  ) {
    const firstPrepare = preparedHeaders.length;
    const ws = new WebSocket(`ws://127.0.0.1:${port}/api/v1/responses`, {
      headers: directive ? { [compressionHeader]: directive } : {},
    });
    const closed = once(ws, "close");
    try {
      await once(ws, "open", { signal: AbortSignal.timeout(30_000) });
      for (const turnNumber of [1, 2]) {
        const callId = `fixture_${turnNumber}`;
        const message = once(ws, "message", { signal: AbortSignal.timeout(30_000) });
        ws.send(
          JSON.stringify({
            type: "response.create",
            model: "codex/gpt-5.5",
            input: [
              { type: "message", role: "developer", content: developerText },
              { role: "user", content: "Run the command." },
              { type: "function_call", call_id: callId, name: "run_command", arguments: "{}" },
              { type: "function_call_output", call_id: callId, output: prettyOutput },
            ],
          })
        );
        const [data] = await message;
        const response = JSON.parse(String(data));
        assert.equal(response.type, "response.completed", JSON.stringify(response));
        const { input } = upstreamSends.at(-1)!;
        assert.deepEqual(
          input.find((item) => item.type === "function_call_output"),
          {
            type: "function_call_output",
            call_id: callId,
            output: expectCompression ? compactOutput : prettyOutput,
          }
        );
        const content = input.find((item) => item.role === "developer")?.content;
        assert.deepEqual(content, [
          {
            type: "input_text",
            text: expectQuantumLock
              ? `Rules for session ⟦Q0⟧.\n\n${TAIL_DELIM}\n⟦Q0⟧=${sessionId}`
              : developerText,
          },
        ]);
      }
      assert.deepEqual(preparedHeaders.slice(firstPrepare), [directive, directive]);
    } finally {
      ws.close();
      await closed;
    }
  }

  await t.test("saved engines without an opt-in keep tool output intact", async () => {
    await checkSocket(undefined, false);
  });
  await updateCompressionSettings({ allowLossyByDefault: true });
  await t.test("headerless opted-in turns compress tool output", async () => {
    await checkSocket(undefined, true);
  });
  for (const directive of ["safe", "default", "off"]) {
    await t.test(`${directive} preserves tool output despite the opt-in`, async () => {
      await checkSocket(directive, false);
    });
  }
  await updateCompressionSettings({ allowLossyByDefault: false });
  await t.test("saving the opt-in off restores safe behavior", async () => {
    await checkSocket(undefined, false);
  });
  await t.test(
    "QuantumLock stabilizes the developer prefix while tool output is compressed",
    async () => {
      await updateCompressionSettings({ allowLossyByDefault: true });
      // QuantumLock is not exposed in stored settings. Override only the runtime settings read.
      const settingsUrl = new URL("../../src/lib/db/compression.ts", import.meta.url).href;
      const resolverUrl = new URL(
        "../../open-sse/handlers/chatCore/compressionSettings.ts",
        import.meta.url
      ).href;
      const fixture = `
      import { getCompressionSettings as read } from ${JSON.stringify(settingsUrl)};
      export async function getCompressionSettings() {
        return { ...(await read()), quantumLock: { enabled: true } };
      }
    `;
      const hook = registerHooks({
        resolve(specifier, context, nextResolve) {
          if (specifier === "@/lib/db/compression" && context.parentURL === resolverUrl) {
            return {
              url: `data:text/javascript,${encodeURIComponent(fixture)}`,
              shortCircuit: true,
            };
          }
          return nextResolve(specifier, context);
        },
      });
      try {
        await checkSocket(undefined, true, true);
      } finally {
        hook.deregister();
      }
    }
  );
});
