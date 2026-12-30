/**
 * Entries skipped during generation surface as a dedicated warning.
 *
 * A generation that drops entries (bad listener lines, unusable nodes,
 * pruned nodes the core check rejects, shaped nodes the renderer drops)
 * warns once with CORE_CONFIG_ENTRIES_SKIPPED and a counts-only detail;
 * a clean generation stays silent (null warning).
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import type { NeedsCoreNode, ParsedSubscription } from "../../src/lib/proxySubscription/parse.ts";
import type { RunCheck } from "../../src/lib/proxySubscription/coreConfig/apply.ts";

const { generateCoreConfigIntention } =
  await import("../../src/lib/proxySubscription/coreConfig/sync.ts");

function parseWarning(warning: string | null) {
  assert.ok(warning);
  const parsed: unknown = JSON.parse(warning);
  assert.ok(parsed && typeof parsed === "object" && "code" in parsed && "detail" in parsed);
  assert.equal(parsed.code, "CORE_CONFIG_ENTRIES_SKIPPED");
  assert.ok(typeof parsed.detail === "string");
  return parsed.detail;
}

function skippedMessage(file: string): unknown {
  let value: unknown = JSON.parse(
    fs.readFileSync(new URL(`../../src/i18n/messages/${file}`, import.meta.url), "utf8")
  );
  for (const key of ["settings", "proxySubscription", "error", "CORE_CONFIG_ENTRIES_SKIPPED"]) {
    if (!isRecord(value)) return undefined;
    value = value[key];
  }
  return value;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

const ENDPOINTS = "socks5://127.0.0.1:1080 selector=a\nsocks5://127.0.0.1:1081 selector=b";

function feed(names: string[]): ParsedSubscription {
  return {
    nodes: [],
    needsCore: names.map((name, i): NeedsCoreNode => ({
      rawProtocol: "vless",
      detail: `vless://203.0.113.${i + 1}:443`,
      name,
      source: {
        kind: "object",
        value: { type: "vless", server: `203.0.113.${i + 1}`, server_port: 443, uuid: `u-${i}` },
      },
    })),
    format: "v2ray-json",
  };
}

function setup(): { dir: string; target: string; binary: string } {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-core-skipped-"));
  const target = path.join(dir, "core.json");
  fs.writeFileSync(target, JSON.stringify({ inbounds: [], outbounds: [] }));
  const binary = path.join(dir, "sing-box");
  fs.writeFileSync(binary, "#!/bin/sh\nexit 1\n");
  fs.chmodSync(binary, 0o755);
  return { dir, target, binary };
}

function rejecting(victims: string[]): RunCheck {
  return async (_bin, args) => {
    const candidate = args[args.length - 1];
    const config: unknown = JSON.parse(fs.readFileSync(candidate, "utf8"));
    assert.ok(isRecord(config));
    const isArray: (value: unknown) => value is unknown[] = Array.isArray;
    assert.ok(isArray(config.outbounds));
    const tags = config.outbounds.map((outbound) => {
      assert.ok(isRecord(outbound) && typeof outbound.tag === "string");
      return outbound.tag;
    });
    for (const victim of victims) {
      const index = tags.findIndex((tag) => tag.startsWith(`omniroute-${victim}`));
      if (index >= 0) {
        throw Object.assign(new Error("Command failed"), {
          stderr: `FATAL initialize outbound[${index}]: rejected field value`,
        });
      }
    }
    return { stdout: "", stderr: "" };
  };
}

async function verifiedWarning(
  target: string,
  binary: string,
  victims: string[]
): Promise<string | null> {
  process.env.OMNIROUTE_PROXY_CORE_BINARY_PATH = binary;
  try {
    return (
      await generateCoreConfigIntention(
        { coreConfigPath: target, localCoreEndpoint: ENDPOINTS, id: "s-skipped" },
        feed(["node-a", "node-b", "node-c"]),
        { runCheck: rejecting(victims) }
      )
    ).warning;
  } finally {
    delete process.env.OMNIROUTE_PROXY_CORE_BINARY_PATH;
  }
}

test("one pruned node warns with the dedicated code and count 1", async (t) => {
  const { dir, target, binary } = setup();
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const warning = await verifiedWarning(target, binary, ["node-b"]);
  assert.ok(warning?.includes("CORE_CONFIG_ENTRIES_SKIPPED"), `got: ${warning}`);
  assert.equal(parseWarning(warning), "skipped:1:core_rejected=1");
});

test("beside path merges model and render skips with an exact detail", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-core-mixed-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const target = path.join(dir, "core.json");
  fs.writeFileSync(target, JSON.stringify({ inbounds: [], outbounds: [] }));
  const cap: string[] = [];
  const orig = console.warn;
  console.warn = (...args: unknown[]) => void cap.push(args.map(String).join(" "));
  try {
    const warning = await generateCoreConfigIntention(
      {
        coreConfigPath: target,
        localCoreEndpoint:
          "socks5://127.0.0.1:1080 selector=g1\nsocks5://127.0.0.1:1081 selector=g2\nhttp://192.168.1.10:8080 selector=lan",
      },
      {
        nodes: [],
        needsCore: [
          {
            name: "shared",
            rawProtocol: "vless",
            detail: "vless://10.9.0.1:443",
            source: { kind: "uri", value: "vless://u@10.9.0.1:443#shared" },
          },
        ],
        format: "lines",
      }
    );
    assert.ok(warning.warning?.includes("CORE_CONFIG_ENTRIES_SKIPPED"), `got: ${warning.warning}`);
    assert.equal(parseWarning(warning.warning), "skipped:2:empty_group=1,invalid_endpoint=1");
    assert.equal(cap.length, 1);
    assert.ok(cap[0].includes("empty_group=1"));
    assert.ok(cap[0].includes("invalid_endpoint=1"));
    assert.ok(!cap[0].includes("source_not_singbox_shape"));
  } finally {
    console.warn = orig;
  }
});

test("verified path keeps the same detail as the beside path", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-core-verified-parity-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const target = path.join(dir, "core.json");
  fs.writeFileSync(target, JSON.stringify({ inbounds: [], outbounds: [] }));
  const binary = path.join(dir, "sing-box");
  fs.writeFileSync(binary, "#!/bin/sh\nexit 0\n");
  fs.chmodSync(binary, 0o755);
  process.env.OMNIROUTE_PROXY_CORE_BINARY_PATH = binary;
  try {
    const intention = await generateCoreConfigIntention(
      {
        coreConfigPath: target,
        localCoreEndpoint:
          "socks5://127.0.0.1:1080 selector=g1\nsocks5://127.0.0.1:1081 selector=g2\nhttp://192.168.1.10:8080 selector=lan",
        id: "s-parity",
      },
      {
        nodes: [],
        needsCore: [
          {
            name: "shared",
            rawProtocol: "vless",
            detail: "vless://10.9.0.1:443",
            source: { kind: "uri", value: "vless://u@10.9.0.1:443#shared" },
          },
        ],
        format: "lines",
      },
      { runCheck: async () => ({ stdout: "", stderr: "" }) }
    );
    assert.ok(
      intention.warning?.includes("CORE_CONFIG_ENTRIES_SKIPPED"),
      `got: ${intention.warning}`
    );
    // model.skipped is the array already spread into initialSkipped. Counting
    // both reports 6 (empty_group=3, invalid_endpoint=2) instead of 2.
    assert.equal(
      parseWarning(intention.warning),
      "skipped:2:empty_group=1,invalid_endpoint=1",
      "model.skipped is already inside initialSkipped; the warning must not count it twice"
    );
    delete process.env.OMNIROUTE_PROXY_CORE_BINARY_PATH;
    const beside = await generateCoreConfigIntention(
      {
        coreConfigPath: path.join(dir, "core-beside.json"),
        localCoreEndpoint:
          "socks5://127.0.0.1:1080 selector=g1\nsocks5://127.0.0.1:1081 selector=g2\nhttp://192.168.1.10:8080 selector=lan",
      },
      {
        nodes: [],
        needsCore: [
          {
            name: "shared",
            rawProtocol: "vless",
            detail: "vless://10.9.0.1:443",
            source: { kind: "uri", value: "vless://u@10.9.0.1:443#shared" },
          },
        ],
        format: "lines",
      }
    );
    assert.equal(parseWarning(beside.warning), parseWarning(intention.warning));
  } finally {
    delete process.env.OMNIROUTE_PROXY_CORE_BINARY_PATH;
  }
});

test("clean generation stays silent", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-core-clean-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const target = path.join(dir, "core.json");
  fs.writeFileSync(target, JSON.stringify({ inbounds: [], outbounds: [] }));
  const cap: string[] = [];
  const orig = console.warn;
  console.warn = (...args: unknown[]) => void cap.push(args.map(String).join(" "));
  try {
    const warning = (
      await generateCoreConfigIntention(
        { coreConfigPath: target, localCoreEndpoint: ENDPOINTS },
        feed(["node-a", "node-b", "node-c"])
      )
    ).warning;
    assert.equal(warning, null);
    assert.equal(cap.length, 0);
  } finally {
    console.warn = orig;
  }
});

test("rendered message shows the fixed phrase with the raw counts beside it", () => {
  const dir = new URL("../../src/i18n/messages/", import.meta.url);
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json"));
  assert.ok(files.length >= 60, `expected the full locale set, got ${files.length}`);
  const failures: string[] = [];
  for (const file of files) {
    const value = skippedMessage(file);
    if (typeof value !== "string" || value.length === 0) {
      failures.push(`${file}: CORE_CONFIG_ENTRIES_SKIPPED missing`);
    } else if (value.includes("{count") || value.includes("{dominant")) {
      failures.push(`${file}: message still takes parameters the screen never passes`);
    }
  }
  assert.deepEqual(failures, [], `invalid messages:\n${failures.join("\n")}`);
  assert.equal(
    skippedMessage("en.json"),
    "Some entries were skipped during generation. See the server log."
  );
});
