import assert from "node:assert/strict";
import type { TestContext } from "node:test";
import { Command } from "commander";

function capture(t: TestContext, stream: NodeJS.WriteStream) {
  const chunks: string[] = [];
  t.mock.method(stream, "write", (chunk: string) => {
    chunks.push(chunk);
    return true;
  });
  return chunks;
}

export function interceptExit(t: TestContext, expected: number) {
  const errors = capture(t, process.stderr);
  const stopped = new Error("exit");
  t.mock.method(process, "exit", (code: number) => {
    assert.equal(code, expected);
    throw stopped;
  });
  return { errors, stopped };
}

export function commandIO(t: TestContext, response: Response) {
  const token = process.env.OMNIROUTE_CLI_TOKEN;
  process.env.OMNIROUTE_CLI_TOKEN = "";
  t.after(() => {
    if (token === undefined) delete process.env.OMNIROUTE_CLI_TOKEN;
    else process.env.OMNIROUTE_CLI_TOKEN = token;
  });
  const requests: { method: string; path: string; body: unknown }[] = [];
  t.mock.method(globalThis, "fetch", async (input: string, options: RequestInit) => {
    const url = new URL(input);
    requests.push({
      method: options.method ?? "GET",
      path: url.pathname + url.search,
      body: options.body ? JSON.parse(String(options.body)) : null,
    });
    return response;
  });
  const cli = new Command().option("--output <format>", "output format", "json");
  return { cli, requests, output: capture(t, process.stdout) };
}
