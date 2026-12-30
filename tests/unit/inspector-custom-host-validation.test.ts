/**
 * A custom traffic-inspector host must be a plain hostname. A host that carries a newline or a
 * second "IP host" pair must never reach the hosts-file write: the write appends each entry as
 * one line, so extra lines would add entries for other names.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { addDNSEntries } from "../../src/mitm/dns/dnsConfig.ts";
import { AgentBridgeConfigSchema } from "../../src/lib/inspector/configPortability.ts";
import { InspectorCustomHostSchema } from "../../src/shared/schemas/inspector.ts";

const EXTRA_LINE = "127.0.0.1 extra.example";

test("the custom-host schema refuses a host that carries a newline", () => {
  const parsed = InspectorCustomHostSchema.safeParse({ host: `ok.example\n${EXTRA_LINE}` });
  assert.equal(parsed.success, false);
});

test("the custom-host schema refuses spaces, URLs, ports and over-long names", () => {
  for (const host of [
    "two words.example",
    "https://api.example.com",
    "api.example.com:8443",
    "api.example.com/path",
    "-leading.example",
    "a..b.example",
    `${"a".repeat(64)}.example`,
    `${"a.".repeat(130)}example`,
  ]) {
    assert.equal(InspectorCustomHostSchema.safeParse({ host }).success, false, host);
  }
});

test("the custom-host schema accepts a plain hostname", () => {
  for (const host of [
    "api.example.com",
    "localhost",
    "my-host",
    "under_score.example",
    "10.0.0.5",
  ]) {
    assert.equal(InspectorCustomHostSchema.safeParse({ host }).success, true, host);
  }
});

test("the config import schema applies the same hostname rule", () => {
  const config = (host: string) => ({
    version: 1,
    bypassPatterns: [],
    customHosts: [{ host }],
    agentMappings: {},
  });
  assert.equal(AgentBridgeConfigSchema.safeParse(config("api.example.com")).success, true);
  assert.equal(
    AgentBridgeConfigSchema.safeParse(config(`ok.example\n${EXTRA_LINE}`)).success,
    false
  );
});

async function writtenBy(hosts: string[]): Promise<string> {
  const previous = process.env.OMNIROUTE_SKIP_DNS_WRITE;
  delete process.env.OMNIROUTE_SKIP_DNS_WRITE;
  const written: string[] = [];
  try {
    await addDNSEntries(hosts, "test-only-placeholder", {
      execFileWithPassword: async (_cmd: string, _args: string[], _pw: string, data?: string) => {
        written.push(String(data ?? ""));
      },
      runElevatedPowerShell: async (script: string) => {
        written.push(script);
      },
    } as never).catch(() => {
      // Refusing the whole call is also acceptable: only what reaches the write matters here.
    });
  } finally {
    if (previous !== undefined) process.env.OMNIROUTE_SKIP_DNS_WRITE = previous;
  }
  return written.join("\n");
}

test("addDNSEntries never writes a second hosts line for a host that carries a newline", async () => {
  const all = await writtenBy([`ok.example\n${EXTRA_LINE}`]);
  assert.equal(all.includes("extra.example"), false, `extra line reached the write: ${all}`);
});

test("addDNSEntries skips a stored host that is not a hostname and still writes the valid ones", async () => {
  const all = await writtenBy([`ok.example\n${EXTRA_LINE}`, "valid-one.example.test"]);
  assert.equal(all.includes("extra.example"), false, `extra line reached the write: ${all}`);
  assert.ok(all.includes("127.0.0.1 valid-one.example.test"), `valid host not written: ${all}`);
});
