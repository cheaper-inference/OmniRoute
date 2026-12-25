import http from "node:http";
import type { AddressInfo } from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";

export interface MockUpstreamOptions {
  port?: number;
  host?: string;
  chunkDelayMs?: number;
}

export interface StartedMockUpstream {
  port: number;
  baseUrl: string;
  getHitCount: () => number;
  resetHits: () => void;
  close: () => Promise<void>;
}

const OPENAI_STREAM_TOKENS = [
  "OmniRoute",
  " baseline",
  " mock",
  " streaming",
  " chunk",
  " payload",
  " for",
  " deterministic",
  " latency",
  " measurement.",
] as const;

const CLAUDE_STREAM_TOKENS = [
  "OmniRoute",
  " anthropic",
  " mock",
  " streaming",
  " chunk",
  " payload",
  " parity.",
] as const;

function readJsonBody(req: http.IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk: Buffer | string) => {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    });
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8");
      if (!raw) {
        resolve({});
        return;
      }
      try {
        const parsed = JSON.parse(raw) as unknown;
        resolve(
          parsed && typeof parsed === "object" && !Array.isArray(parsed)
            ? (parsed as Record<string, unknown>)
            : {}
        );
      } catch {
        resolve({});
      }
    });
    req.on("error", () => resolve({}));
  });
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function writeOpenAiSse(
  res: http.ServerResponse,
  model: string,
  chunkDelayMs: number
): Promise<void> {
  res.writeHead(200, {
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive",
  });
  const created = Math.floor(Date.now() / 1000);
  const id = "chatcmpl-bench-mock-stream";

  // Deterministic 12-chunk OpenAI SSE stream: 10 content chunks + 1 terminal chunk + [DONE]
  for (let i = 0; i < OPENAI_STREAM_TOKENS.length; i++) {
    const frame = {
      id,
      object: "chat.completion.chunk",
      created,
      model,
      choices: [
        {
          index: 0,
          delta:
            i === 0
              ? { role: "assistant", content: OPENAI_STREAM_TOKENS[i] }
              : { content: OPENAI_STREAM_TOKENS[i] },
          finish_reason: null,
        },
      ],
    };
    res.write(`data: ${JSON.stringify(frame)}\n\n`);
    if (chunkDelayMs > 0) await delay(chunkDelayMs);
  }

  const finalFrame = {
    id,
    object: "chat.completion.chunk",
    created,
    model,
    choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
    usage: { prompt_tokens: 16, completion_tokens: 10, total_tokens: 26 },
  };
  res.write(`data: ${JSON.stringify(finalFrame)}\n\n`);
  res.write("data: [DONE]\n\n");
  res.end();
}

async function writeClaudeSse(
  res: http.ServerResponse,
  model: string,
  chunkDelayMs: number
): Promise<void> {
  res.writeHead(200, {
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive",
  });

  // Deterministic 12-chunk Anthropic SSE stream:
  // message_start (1) + content_block_start (2) + 8 deltas (3..10) + content_block_stop (11) + message_delta/stop (12)
  const writeEvent = (event: string, data: Record<string, unknown>) => {
    res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
  };

  writeEvent("message_start", {
    type: "message_start",
    message: {
      id: "msg_bench_mock_stream",
      type: "message",
      role: "assistant",
      model,
      content: [],
      stop_reason: null,
      stop_sequence: null,
      usage: { input_tokens: 16, output_tokens: 1 },
    },
  });
  writeEvent("content_block_start", {
    type: "content_block_start",
    index: 0,
    content_block: { type: "text", text: "" },
  });

  for (const token of CLAUDE_STREAM_TOKENS) {
    if (chunkDelayMs > 0) await delay(chunkDelayMs);
    writeEvent("content_block_delta", {
      type: "content_block_delta",
      index: 0,
      delta: { type: "text_delta", text: token },
    });
  }

  writeEvent("content_block_stop", { type: "content_block_stop", index: 0 });
  writeEvent("message_delta", {
    type: "message_delta",
    delta: { stop_reason: "end_turn", stop_sequence: null },
    usage: { output_tokens: 8 },
  });
  writeEvent("message_stop", { type: "message_stop" });
  res.end();
}

export async function startMockUpstreamServer(
  options: MockUpstreamOptions = {}
): Promise<StartedMockUpstream> {
  const host = options.host ?? "127.0.0.1";
  const port = options.port ?? 0;
  const chunkDelayMs = options.chunkDelayMs ?? Number(process.env.MOCK_CHUNK_DELAY_MS || "0");
  let hitCount = 0;

  const server = http.createServer(async (req, res) => {
    const reqUrl = req.url ?? "/";
    if (req.method === "GET" && (reqUrl === "/health" || reqUrl.startsWith("/health?"))) {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: true }));
      return;
    }

    if (req.method === "GET" && reqUrl.startsWith("/v1/models")) {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          object: "list",
          data: [
            { id: "gpt-4o-mini", object: "model", owned_by: "mock" },
            { id: "claude-3-5-sonnet", object: "model", owned_by: "mock" },
          ],
        })
      );
      return;
    }

    if (req.method === "POST" && reqUrl.startsWith("/v1/chat/completions")) {
      hitCount += 1;
      const body = await readJsonBody(req);
      const model = typeof body.model === "string" && body.model ? body.model : "gpt-4o-mini";
      if (body.stream === true) {
        await writeOpenAiSse(res, model, chunkDelayMs);
        return;
      }
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          id: "chatcmpl-bench-mock-json",
          object: "chat.completion",
          created: Math.floor(Date.now() / 1000),
          model,
          choices: [
            {
              index: 0,
              message: { role: "assistant", content: "OmniRoute baseline mock JSON response." },
              finish_reason: "stop",
            },
          ],
          usage: { prompt_tokens: 16, completion_tokens: 8, total_tokens: 24 },
        })
      );
      return;
    }

    if (req.method === "POST" && reqUrl.startsWith("/v1/messages")) {
      hitCount += 1;
      const body = await readJsonBody(req);
      const model = typeof body.model === "string" && body.model ? body.model : "claude-3-5-sonnet";
      if (body.stream === true) {
        await writeClaudeSse(res, model, chunkDelayMs);
        return;
      }
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          id: "msg_bench_mock_json",
          type: "message",
          role: "assistant",
          model,
          content: [{ type: "text", text: "OmniRoute anthropic mock JSON response." }],
          stop_reason: "end_turn",
          stop_sequence: null,
          usage: { input_tokens: 16, output_tokens: 8 },
        })
      );
      return;
    }

    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({ error: { message: `Unhandled mock route: ${req.method} ${reqUrl}` } })
    );
  });

  server.keepAliveTimeout = 60_000;
  server.headersTimeout = 65_000;

  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, host, () => resolve());
  });

  const addr = server.address() as AddressInfo;
  const baseUrl = `http://${host}:${addr.port}/v1`;

  return {
    port: addr.port,
    baseUrl,
    getHitCount: () => hitCount,
    resetHits: () => {
      hitCount = 0;
    },
    close: async () => {
      server.closeIdleConnections?.();
      server.closeAllConnections?.();
      await new Promise<void>((resolve) => server.close(() => resolve()));
    },
  };
}

const isDirectRun =
  Boolean(process.argv[1]) &&
  path.resolve(fileURLToPath(import.meta.url)) === path.resolve(process.argv[1]);

if (isDirectRun) {
  const portArgIdx = process.argv.indexOf("--port");
  const requestedPort =
    portArgIdx >= 0 && process.argv[portArgIdx + 1] ? Number(process.argv[portArgIdx + 1]) : 0;
  const started = await startMockUpstreamServer({
    port: Number.isFinite(requestedPort) ? requestedPort : 0,
  });
  process.stdout.write(
    JSON.stringify({ ready: true, port: started.port, baseUrl: started.baseUrl }) + "\n"
  );

  const shutdown = async () => {
    await started.close();
    process.exit(0);
  };
  process.on("SIGINT", () => void shutdown());
  process.on("SIGTERM", () => void shutdown());
}
