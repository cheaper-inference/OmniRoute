// The transport picked in the connection edit modal is an operator setting, like the other ones
// #20620 keeps: a new sign-in never carries it, so the re-login must not drop it. An app-server
// choice is only useful together with its address, token and policy, so they travel as a group.
//
// The qodercli choice is a closed set as well: it picks how the operator's own qodercli is run,
// never which program runs.

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const data = fs.mkdtempSync(path.join(os.tmpdir(), "omni-connection-transport-"));
process.env.DATA_DIR = data;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_TO_FILE = "false";
process.env.STORAGE_ENCRYPTION_KEY = "synthetic-connection-transport-storage";
for (const key of Object.keys(process.env)) {
  if (key.startsWith("OMNIROUTE_CODEX_APPSERVER_")) delete process.env[key];
}

const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const { isCodexAppServerRequired } =
  await import("../../open-sse/executors/codex/appServerTransport.ts");
const { QoderExecutor } = await import("../../open-sse/executors/qoder.ts");
const { disposeQoderAcpProcesses } = await import("../../open-sse/services/qoderCliAcp.ts");
const { __clearQoderCliInvocationCache } =
  await import("../../open-sse/services/qoderCliResolve.ts");

type Row = Record<string, unknown>;

const appServerSettings = {
  codexTransport: "app-server",
  codexAppServerUrl: "ws://127.0.0.1:1456",
  codexAppServerToken: "fixture-capability",
  codexAppServerTokenFile: "/fixture/app-server-token",
  codexAppServerCwd: "/fixture/workspace",
  codexAppServerApprovalPolicy: "never",
  codexAppServerSandbox: "read-only",
  codexAppServerAutoApprove: "false",
  codexAppServerAllowCommands: "false",
};

function metadata(connection: unknown): Row {
  assert.ok(connection && typeof connection === "object", "connection must exist");
  return ((connection as Row).providerSpecificData ?? {}) as Row;
}

function codexLogin(email: string, generation: number, settings: Row = {}) {
  return {
    provider: "codex",
    authType: "oauth",
    email,
    name: email,
    accessToken: `codex-access-${generation}`,
    refreshToken: `codex-refresh-${generation}`,
    providerSpecificData: {
      workspaceId: "ws-transport-fixture",
      chatgptUserId: "user-transport-fixture",
      ...settings,
    },
  };
}

test.after(() => {
  disposeQoderAcpProcesses();
  core.resetDbInstance();
  fs.rmSync(data, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a Codex re-login keeps the transport chosen for the connection", async () => {
  const email = "websocket@example.invalid";
  const first = await providers.createProviderConnection(
    codexLogin(email, 1, { codexTransport: "websocket" })
  );
  const again = await providers.createProviderConnection(codexLogin(email, 2));
  assert.equal(again?.id, first?.id, "the login updates the same connection");
  const stored = await providers.getProviderConnectionById(String(first?.id));
  assert.equal(metadata(stored).codexTransport, "websocket");
});

test("a Codex re-login keeps the app-server choice together with its settings", async () => {
  const email = "app-server@example.invalid";
  const first = await providers.createProviderConnection(codexLogin(email, 1, appServerSettings));
  await providers.createProviderConnection(codexLogin(email, 2));
  const stored = await providers.getProviderConnectionById(String(first?.id));
  const kept = metadata(stored);
  for (const [key, value] of Object.entries(appServerSettings)) {
    assert.equal(kept[key], value, `${key} must survive the re-login`);
  }
  assert.equal(isCodexAppServerRequired(stored), true, "the account still uses the app-server");
});

test("a connection edit can still go back to the default transport", async () => {
  const email = "cleared@example.invalid";
  const first = await providers.createProviderConnection(
    codexLogin(email, 1, { codexTransport: "websocket" })
  );
  const { codexTransport: _cleared, ...rest } = metadata(first);
  await providers.updateProviderConnection(String(first?.id), { providerSpecificData: rest });
  const stored = await providers.getProviderConnectionById(String(first?.id));
  assert.equal(Object.hasOwn(metadata(stored), "codexTransport"), false);
});

test("replacing a Qoder token keeps the qodercli transport", async () => {
  const token = (generation: number, settings: Row = {}) => ({
    provider: "qoder",
    authType: "apikey",
    name: "qoder-fixture",
    apiKey: `pt-fixture-${generation}`,
    providerSpecificData: settings,
  });
  const first = await providers.createProviderConnection(token(1, { qoderCliTransport: "acp" }));
  const again = await providers.createProviderConnection(token(2));
  assert.equal(again?.id, first?.id, "the same name updates the same connection");
  const stored = await providers.getProviderConnectionById(String(first?.id));
  assert.equal(metadata(stored).qoderCliTransport, "acp");
});

test(
  "the Qoder choice only changes how the operator's qodercli runs, never which program",
  { skip: process.platform === "win32" },
  async () => {
    const dir = fs.mkdtempSync(path.join(data, "qodercli-"));
    const write = (name: string) => {
      const file = path.join(dir, name);
      fs.writeFileSync(
        file,
        `#!/bin/sh\ncase "$*" in *--version*) echo 1.0.0; exit 0;; esac\necho "$1" >> "${file}.runs"\nexit 3\n`,
        { mode: 0o755 }
      );
      return file;
    };
    const configured = write("qodercli");
    const other = write("other-program");
    const runs = (file: string) =>
      fs.existsSync(`${file}.runs`)
        ? fs.readFileSync(`${file}.runs`, "utf8").trim().split("\n")
        : [];

    const keys = ["CLI_QODER_BIN", "QODER_CLI_CONFIG_DIR", "QODER_CLI_TRANSPORT"] as const;
    const previous = keys.map((key) => [key, process.env[key]] as const);
    process.env.CLI_QODER_BIN = configured;
    process.env.QODER_CLI_CONFIG_DIR = path.join(dir, "cfg");
    delete process.env.QODER_CLI_TRANSPORT;
    __clearQoderCliInvocationCache();
    try {
      const send = (qoderCliTransport: string) =>
        new QoderExecutor().execute({
          model: "auto",
          body: { messages: [{ role: "user", content: "hi" }] },
          stream: false,
          credentials: {
            apiKey: "pt-fixture",
            providerSpecificData: {
              qoderCliTransport,
              command: other,
              acpBinary: other,
              qoderCliCommand: other,
            },
          },
        } as never);

      await send("acp");
      assert.deepEqual(runs(configured), ["--acp"], "the connection's choice reaches qodercli");
      fs.rmSync(`${configured}.runs`);

      // A value outside the set (a row written without validation) falls back to the default.
      await send(other);
      assert.ok(runs(configured).length > 0, "the configured qodercli still answers");
      assert.equal(runs(configured).includes("--acp"), false);
      assert.deepEqual(runs(other), [], "nothing stored on the connection picks the program");
    } finally {
      disposeQoderAcpProcesses();
      for (const [key, value] of previous) {
        if (value === undefined) delete process.env[key];
        else process.env[key] = value;
      }
      __clearQoderCliInvocationCache();
    }
  }
);
