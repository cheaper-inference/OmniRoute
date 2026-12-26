// A minimal fake Redis for tests that need ioredis to reach `connected`.
//
// It answers one reply per command, not one per `data` event. ioredis pipelines
// commands (two CLIENT SETINFO calls right after connect), and whether they arrive
// as one TCP chunk or two depends on the Node version and timing. Node 24 usually
// delivers them separately; Node 26 coalesces them. A fake that replies once per
// chunk then leaves one command unanswered, ioredis never sends its INFO
// ready-check, and `connect()` never settles (#22483, Node 26 nightly).

import net from "node:net";

/** What to do with one command: write this raw RESP reply, or drop the connection. */
export type FakeRedisReply = string | "destroy";

/** Receives the command split into arguments; the command name is lower-cased. */
export type FakeRedisHandler = (args: string[]) => FakeRedisReply;

export interface FakeRedisServer {
  port: number;
  /** Connections accepted so far. */
  connections: () => number;
  /** True once any accepted socket has closed. */
  socketClosed: () => boolean;
  close: () => void;
}

/** RESP bulk string, e.g. for an INFO reply. */
export function bulkString(body: string): string {
  return `$${Buffer.byteLength(body)}\r\n${body}\r\n`;
}

/** The INFO reply ioredis's ready-check accepts. */
export const INFO_REPLY = bulkString("redis_version:7.0.0\r\n");

/**
 * Splits every complete RESP array at the front of `buf`. Returns the commands
 * and the unparsed remainder, which waits for the next chunk.
 */
export function parseRespCommands(buf: Buffer): { commands: string[][]; rest: Buffer } {
  const commands: string[][] = [];
  let pos = 0;
  for (;;) {
    const parsed = parseOneCommand(buf, pos);
    if (!parsed) break;
    commands.push(parsed.args);
    pos = parsed.next;
  }
  return { commands, rest: buf.subarray(pos) };
}

function readLine(buf: Buffer, pos: number): { line: string; next: number } | null {
  const end = buf.indexOf("\r\n", pos);
  if (end === -1) return null;
  return { line: buf.toString("utf8", pos, end), next: end + 2 };
}

function parseOneCommand(buf: Buffer, start: number): { args: string[]; next: number } | null {
  const header = readLine(buf, start);
  if (!header || !header.line.startsWith("*")) return null;
  const count = Number(header.line.slice(1));
  const args: string[] = [];
  let pos = header.next;
  for (let i = 0; i < count; i++) {
    const len = readLine(buf, pos);
    if (!len || !len.line.startsWith("$")) return null;
    const size = Number(len.line.slice(1));
    if (buf.length < len.next + size + 2) return null;
    args.push(buf.toString("utf8", len.next, len.next + size));
    pos = len.next + size + 2;
  }
  if (args.length > 0) args[0] = args[0].toLowerCase();
  return { args, next: pos };
}

export function startFakeRedis(handler: FakeRedisHandler): Promise<FakeRedisServer> {
  return new Promise((resolve) => {
    let connections = 0;
    let closed = false;
    const server = net.createServer((socket) => {
      connections += 1;
      let pending = Buffer.alloc(0);
      socket.on("close", () => {
        closed = true;
      });
      socket.on("error", () => {});
      socket.on("data", (chunk) => {
        const { commands, rest } = parseRespCommands(Buffer.concat([pending, chunk]));
        pending = rest;
        for (const args of commands) {
          const reply = handler(args);
          if (reply === "destroy") {
            socket.destroy();
            return;
          }
          socket.write(reply);
        }
      });
    });
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address() as net.AddressInfo;
      resolve({
        port,
        connections: () => connections,
        socketClosed: () => closed,
        close: () => server.close(),
      });
    });
  });
}
