import test from "node:test";
import assert from "node:assert/strict";
import net from "node:net";

import { waitForServer } from "../../bin/cli/utils/pid.mjs";

// #2460 / #6800: waitForServer must (a) respect a 60s default timeout,
// (b) return true when the port is listening for >= 3s and health requests
// are being fast-rejected/reset (route not yet mounted, common on Windows
// during slow Next.js cold start), (c) return false cleanly when nothing is
// listening, and (d) return false when the port merely accepts TCP and then
// hangs without ever answering a request (#6800 — a still-booting/CPU-bound
// process must NOT be reported as ready just because the socket is open).
// #11766: also test that IPv6 loopback is checked when IPv4 is unavailable.

async function freePort() {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.unref();
    server.listen(0, () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

function listenOnEphemeral(server, host) {
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, host, () => resolve(server.address().port));
  });
}

function connectSocket(options, sockets) {
  return new Promise((resolve, reject) => {
    const socket = net.connect(options);
    sockets.push(socket);
    socket.once("error", reject);
    socket.once("connect", () => resolve(socket));
  });
}

// A loopback port that stays closed until release() runs. freePort() returns a
// port the kernel has just released, so a test file running beside this one
// (the CI shards run 4 files at once) can be handed that same port by its own
// listen(0), answer the health probe with 200 and turn the expected `false`
// into `true`. Here the port stays BOUND on 127.0.0.1 and ::1, by the local
// end of an outgoing connection to a throwaway listener, but never LISTENS:
// a probe to it is refused, and the kernel assigns it to nobody else.
const RETRYABLE_RESERVE_ERRORS = new Set(["EADDRINUSE", "EADDRNOTAVAIL"]);

async function reserveClosedPort(maxAttempts = 20) {
  for (let attempt = 1; ; attempt++) {
    const sockets = [];
    const anchors = [];
    const release = async () => {
      // RST instead of FIN: no TIME_WAIT entry keeps the port pair busy after the test.
      for (const socket of sockets) {
        if (!socket.destroyed) socket.resetAndDestroy();
      }
      await Promise.all(anchors.map((anchor) => new Promise((resolve) => anchor.close(resolve))));
    };
    try {
      for (const host of ["127.0.0.1", "::1"]) {
        const anchor = net.createServer((socket) => {
          socket.on("error", () => socket.destroy());
          sockets.push(socket);
        });
        anchors.push(anchor);
        await listenOnEphemeral(anchor, host);
      }
      // IPv4 first with no localPort: the kernel picks the port while binding
      // it, so there is no window in which it is free.
      const ipv4 = await connectSocket(
        { host: "127.0.0.1", port: anchors[0].address().port },
        sockets
      );
      const port = ipv4.localPort;
      await connectSocket(
        { host: "::1", port: anchors[1].address().port, localAddress: "::1", localPort: port },
        sockets
      );
      return { port, release };
    } catch (err) {
      await release();
      // The ::1 bind can collide with another process's port, and a busy host
      // can run short of ephemeral ports for a moment: both clear on retry.
      if (!RETRYABLE_RESERVE_ERRORS.has(err?.code) || attempt >= maxAttempts) throw err;
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
  }
}

test("waitForServer returns false on a closed port within the given timeout (#2460)", async () => {
  const { port, release } = await reserveClosedPort();
  try {
    const outcomes = [];
    const start = Date.now();
    const result = await waitForServer(port, 1200, {
      onOutcome: (outcome) => outcomes.push(outcome),
    });
    const elapsed = Date.now() - start;
    assert.equal(result, false);
    assert.ok(elapsed >= 1200 && elapsed < 4000, `elapsed ${elapsed}ms outside expected range`);
    assert.ok(outcomes.length > 0, "waitForServer must probe the port at least once");
    assert.ok(
      outcomes.every((outcome) => outcome !== "ready" && outcome !== "fast-reject"),
      `no probe may find a listener on the reserved port, got ${outcomes.join(",")}`
    );
  } finally {
    await release();
  }
});

test("waitForServer returns true via TCP fallback when health requests are fast-rejected (route not yet mounted) (#2460)", async () => {
  const port = await freePort();
  const server = net.createServer((socket) => {
    // Actively reset the connection quickly — simulates a Node process
    // that has bound the port and is responsive, but has not yet mounted
    // the health route (the original #2460 Windows cold-start scenario).
    socket.destroy();
  });
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, "127.0.0.1", () => resolve());
  });

  try {
    const result = await waitForServer(port, 8000);
    assert.equal(result, true, "expected TCP fallback to mark the server ready");
  } finally {
    await new Promise((resolve) => server.close(() => resolve()));
  }
});

test("waitForServer returns false when the port accepts TCP but never answers a request (#6800)", async () => {
  const port = await freePort();
  const server = net.createServer((socket) => {
    // Accept the connection but never respond and never close it — a
    // still-booting/CPU-bound process that has bound the port but cannot
    // yet process any request. This must NOT be reported as ready.
    socket.on("data", () => {});
  });
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, "127.0.0.1", () => resolve());
  });

  try {
    const result = await waitForServer(port, 8000);
    assert.equal(
      result,
      false,
      "expected waitForServer to NOT report ready for a TCP-open-but-never-responding socket"
    );
  } finally {
    await new Promise((resolve) => server.close(() => resolve()));
  }
});

test("waitForServer detects IPv6 loopback health endpoint when IPv4 is unavailable (#11766)", async () => {
  const port = await freePort();
  let healthRequests = 0;
  const server = net.createServer((socket) => {
    socket.on("data", (data) => {
      const request = data.toString();
      if (request.includes("GET /api/monitoring/health")) {
        healthRequests += 1;
        socket.end("HTTP/1.1 200 OK\r\nContent-Length: 2\r\n\r\nok");
      }
    });
  });

  // Listen only on IPv6 loopback
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, "::1", () => resolve());
  });

  try {
    const outcomes = [];
    const result = await waitForServer(port, 8000, {
      onOutcome: (outcome) => outcomes.push(outcome),
    });
    assert.equal(
      result,
      true,
      "expected waitForServer to detect health endpoint on IPv6 loopback even when IPv4 is unavailable"
    );
    assert.equal(outcomes[0], "ready", "IPv6 health must succeed without the TCP grace fallback");
    assert.ok(healthRequests > 0, "the IPv6 health endpoint must receive an HTTP request");
  } finally {
    await new Promise((resolve) => server.close(() => resolve()));
  }
});
