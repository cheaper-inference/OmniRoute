import test from "node:test";
import assert from "node:assert/strict";
import { CliRunner } from "../helpers/cliRunner.ts";

const cli = new CliRunner();
const { createProgram } = await import("../../bin/cli/program.mjs");

test.after(() => cli.close());

/** What `dashboard --url` prints. */
async function dashboardUrl(typed: string[], env?: Record<string, string>) {
  const run = await cli.run(createProgram(), ["dashboard", "--url", ...typed], { env });
  return run.stdout.trim();
}

test("dashboard port: uses --port flag when explicitly provided, overriding env", async () => {
  assert.equal(await dashboardUrl(["--port", "3000"], { PORT: "9999" }), "http://localhost:3000");
});

test("dashboard port: falls back to PORT env var when --port is not provided", async () => {
  assert.equal(await dashboardUrl([], { PORT: "20129" }), "http://localhost:20129");
  // On Windows, `set PORT=3000 && omniroute dashboard` leaves a space after the port.
  assert.equal(await dashboardUrl([], { PORT: "3000 " }), "http://localhost:3000");
});

test("dashboard port: falls back to 20128 when neither --port nor PORT env var is set", async () => {
  assert.equal(await dashboardUrl([]), "http://localhost:20128");
});

test("dashboard port: an invalid --port falls back to 20128", async () => {
  assert.equal(await dashboardUrl(["--port", "abc"]), "http://localhost:20128");
  assert.equal(await dashboardUrl(["--port", "0"]), "http://localhost:20128");
  assert.equal(await dashboardUrl(["--port", "70000"]), "http://localhost:20128");
});

test("dashboard port: --port is a port of this machine, unless another server is typed", async () => {
  cli.saveContexts();
  const port = ["--port", "3000"];
  assert.equal(await dashboardUrl(port), "http://localhost:3000");
  assert.equal(await dashboardUrl([...port, "--context", "prod"]), "https://prod.example");
  const typed = "https://typed.example";
  assert.equal(await dashboardUrl([...port, "--base-url", typed]), typed);
});
