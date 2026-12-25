/**
 * The fake Redis behind the circuit-breaker factory tests must answer every
 * command, however the commands are split across TCP chunks. Node 26 delivers
 * ioredis's two pipelined CLIENT SETINFO calls as one chunk; a fake that replied
 * once per chunk left the second unanswered and the factory tests hung (#22483).
 */

import test from "node:test";
import assert from "node:assert/strict";
import net from "node:net";

import {
  INFO_REPLY,
  parseRespCommands,
  startFakeRedis,
} from "../../../_helpers/fakeRedisServer.ts";

const resp = (...args: string[]) =>
  `*${args.length}\r\n${args.map((a) => `$${Buffer.byteLength(a)}\r\n${a}\r\n`).join("")}`;

test("parseRespCommands splits two commands that arrive in one chunk", () => {
  const chunk = Buffer.from(
    resp("CLIENT", "SETINFO", "lib-name", "ioredis") +
      resp("CLIENT", "SETINFO", "lib-ver", "5.11.1")
  );
  const { commands, rest } = parseRespCommands(chunk);
  assert.deepEqual(commands, [
    ["client", "SETINFO", "lib-name", "ioredis"],
    ["client", "SETINFO", "lib-ver", "5.11.1"],
  ]);
  assert.equal(rest.length, 0);
});

test("parseRespCommands keeps an incomplete command for the next chunk", () => {
  const whole = resp("PING") + resp("INFO");
  const cut = whole.length - 3;
  const first = parseRespCommands(Buffer.from(whole.slice(0, cut)));
  assert.deepEqual(first.commands, [["ping"]]);

  const second = parseRespCommands(Buffer.concat([first.rest, Buffer.from(whole.slice(cut))]));
  assert.deepEqual(second.commands, [["info"]]);
  assert.equal(second.rest.length, 0);
});

// Bounded: before the fix the missing reply left this waiting forever, which reads as a hang.
test(
  "the fake writes one reply per command when commands share a chunk",
  { timeout: 5000 },
  async (t) => {
    const server = await startFakeRedis(([cmd]) => (cmd === "info" ? INFO_REPLY : "+OK\r\n"));
    // t.after, not finally: a timed-out test never unwinds into its finally, and the
    // open server and socket would then keep a focused run alive.
    t.after(() => server.close());
    const socket = net.connect(server.port, "127.0.0.1");
    t.after(() => socket.destroy());
    await new Promise<void>((resolve, reject) => {
      socket.once("connect", resolve);
      socket.once("error", reject);
    });
    const expected = "+OK\r\n+OK\r\n" + INFO_REPLY;
    const received = new Promise<string>((resolve, reject) => {
      let data = "";
      socket.on("data", (buf) => {
        data += buf.toString();
        if (data.length >= expected.length) resolve(data);
      });
      socket.once("close", () => reject(new Error(`socket closed after ${JSON.stringify(data)}`)));
    });
    // One write, so the server sees all three commands in a single chunk.
    socket.write(
      resp("CLIENT", "SETINFO", "lib-name", "x") +
        resp("CLIENT", "SETINFO", "lib-ver", "1") +
        resp("INFO")
    );
    assert.equal(await received, expected);
    assert.equal(server.connections(), 1);
  }
);
