import test from "node:test";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import assert from "node:assert/strict";

const SKILLS_DATA = [
  { id: "sk_pdf", name: "PDF Parser", type: "sandbox", version: "1.0.0", enabled: true },
  { id: "sk_img", name: "Image Resize", type: "custom", version: "2.1.0", enabled: false },
];

const EXECUTIONS_DATA = [
  {
    id: "ex_001",
    skillId: "sk_pdf",
    status: "completed",
    startedAt: "2026-05-10T10:00:00Z",
    duration: 342,
  },
  {
    id: "ex_002",
    skillId: "sk_pdf",
    status: "failed",
    startedAt: "2026-05-09T12:00:00Z",
    duration: 100,
    error: "timeout",
  },
];

const MARKETPLACE_DATA = [
  {
    id: "pkg_pdf",
    name: "PDF Toolkit",
    category: "documents",
    version: "1.0.0",
    downloads: 1200,
    rating: 4.5,
    author: "acme",
  },
];

function makeResp(data: unknown, status = 200) {
  const obj = {
    ok: status < 400,
    status,
    exitCode: status < 400 ? 0 : 1,
    json: () => Promise.resolve(data),
    text: () => Promise.resolve(JSON.stringify(data)),
    headers: new Headers(),
  };
  obj.json = obj.json.bind(obj);
  obj.text = obj.text.bind(obj);
  return obj;
}

async function captureStdout(fn: () => Promise<void>): Promise<string> {
  const chunks: string[] = [];
  const orig = process.stdout.write.bind(process.stdout);
  process.stdout.write = (c: string | Uint8Array) => {
    if (typeof c === "string") chunks.push(c);
    return true;
  };
  try {
    await fn();
  } finally {
    process.stdout.write = orig;
  }
  return chunks.join("");
}

function makeCmd(output = "json") {
  return { optsWithGlobals: () => ({ output, quiet: output !== "table" }) };
}

test("runSkillsList retorna lista de skills", async () => {
  const origFetch = globalThis.fetch;
  globalThis.fetch = (() => Promise.resolve(makeResp({ items: SKILLS_DATA }))) as any;

  const { runSkillsList } = await import("../../bin/cli/commands/skills.mjs");
  const out = await captureStdout(() => runSkillsList({}, makeCmd() as any));

  globalThis.fetch = origFetch;
  const parsed = JSON.parse(out);
  assert.ok(Array.isArray(parsed));
  assert.equal(parsed[0].id, "sk_pdf");
});

test("runSkillsList filtra por --enabled", async () => {
  let capturedUrl = "";
  const origFetch = globalThis.fetch;
  globalThis.fetch = ((url: string) => {
    capturedUrl = url;
    return Promise.resolve(makeResp({ items: [SKILLS_DATA[0]] }));
  }) as any;

  const { runSkillsList } = await import("../../bin/cli/commands/skills.mjs");
  await captureStdout(() => runSkillsList({ enabled: true }, makeCmd() as any));

  globalThis.fetch = origFetch;
  assert.ok(capturedUrl.includes("enabled=true"));
});

test("runSkillsGet finds the skill in the list", async () => {
  let capturedUrl = "";
  const origFetch = globalThis.fetch;
  globalThis.fetch = ((url: string) => {
    capturedUrl = url;
    return Promise.resolve(makeResp({ skills: SKILLS_DATA, totalPages: 1 }));
  }) as any;

  const { runSkillsGet } = await import("../../bin/cli/commands/skills.mjs");
  const out = await captureStdout(() => runSkillsGet("sk_pdf", {}, makeCmd() as any));

  globalThis.fetch = origFetch;
  assert.ok(capturedUrl.includes("/api/skills?"));
  const parsed = JSON.parse(out);
  assert.equal(parsed.id, "sk_pdf");
});

test("runSkillsEnable and runSkillsDisable send a PUT for the skill", async () => {
  const requests: { path: string; method?: string; body: unknown }[] = [];
  const origFetch = globalThis.fetch;
  globalThis.fetch = ((url: string, init: RequestInit) => {
    const path = new URL(url).pathname;
    requests.push({ path, method: init.method, body: JSON.parse(String(init.body)) });
    return Promise.resolve(makeResp({ success: true }));
  }) as typeof fetch;

  try {
    const { runSkillsEnable, runSkillsDisable } = await import("../../bin/cli/commands/skills.mjs");
    const enabled = await captureStdout(() => runSkillsEnable("sk_pdf", {}, makeCmd()));
    assert.equal(enabled, "Enabled: sk_pdf\n");
    const disabled = await captureStdout(() => runSkillsDisable("a/b", { yes: true }, makeCmd()));
    assert.equal(disabled, "Disabled: a/b\n");
  } finally {
    globalThis.fetch = origFetch;
  }

  assert.equal(requests.length, 2);
  assert.equal(requests[0].path, "/api/skills/sk_pdf");
  assert.equal(requests[0].method, "PUT");
  assert.deepEqual(requests[0].body, { enabled: true });
  assert.equal(requests[1].path, "/api/skills/a%2Fb");
  assert.equal(requests[1].method, "PUT");
  assert.deepEqual(requests[1].body, { enabled: false });
});

test("runSkillsExecute runs the skill as its owner", async () => {
  const requests: { path: string; method?: string; body?: Record<string, unknown> }[] = [];
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-skill-input-"));
  const inputFile = path.join(folder, "input.json");
  fs.writeFileSync(inputFile, '{"file":"from-disk.pdf"}');
  const origFetch = globalThis.fetch;
  globalThis.fetch = ((url: string, { method, body }: RequestInit = {}) => {
    const { pathname } = new URL(url);
    requests.push({ path: pathname, method, body: body && JSON.parse(String(body)) });
    return Promise.resolve(
      makeResp(
        pathname === "/api/skills"
          ? { skills: [{ id: "sk_pdf", apiKeyId: "key-1" }], totalPages: 1 }
          : { execution: { status: "success", output: { text: "parsed" } } }
      )
    );
  }) as typeof fetch;

  try {
    const { runSkillsExecute } = await import("../../bin/cli/commands/skills.mjs");
    const out = await captureStdout(() =>
      runSkillsExecute("sk_pdf", { input: '{"file":"doc.pdf"}' }, makeCmd())
    );
    assert.deepEqual(JSON.parse(out), { status: "success", output: { text: "parsed" } });
    await captureStdout(() => runSkillsExecute("sk_pdf", {}, makeCmd()));
    await captureStdout(() => runSkillsExecute("sk_pdf", { inputFile }, makeCmd()));
  } finally {
    globalThis.fetch = origFetch;
    fs.rmSync(folder, { recursive: true, force: true });
  }

  assert.equal(requests.length, 6);
  assert.equal(requests[0].path, "/api/skills");
  assert.equal(requests[1].path, "/api/skills/executions");
  assert.equal(requests[1].method, "POST");
  assert.deepEqual(requests[1].body, {
    skillName: "sk_pdf",
    apiKeyId: "key-1",
    input: { file: "doc.pdf" },
  });
  assert.deepEqual(requests[3].body, { skillName: "sk_pdf", apiKeyId: "key-1", input: {} });
  assert.deepEqual(requests[5].body?.input, { file: "from-disk.pdf" });
});

test("runSkillsExecutions filtra por skill e status", async () => {
  let capturedUrl = "";
  const origFetch = globalThis.fetch;
  globalThis.fetch = ((url: string) => {
    capturedUrl = url;
    return Promise.resolve(makeResp({ items: EXECUTIONS_DATA }));
  }) as any;

  const { runSkillsExecutions } = await import("../../bin/cli/commands/skills.mjs");
  const out = await captureStdout(() =>
    runSkillsExecutions({ skill: "sk_pdf", limit: 20, status: "completed" }, makeCmd() as any)
  );

  globalThis.fetch = origFetch;
  assert.ok(capturedUrl.includes("skillId=sk_pdf"));
  assert.ok(capturedUrl.includes("status=completed"));
  const parsed = JSON.parse(out);
  assert.ok(Array.isArray(parsed));
});

test("runMarketplaceSearch retorna pacotes com query e filtros", async () => {
  let capturedUrl = "";
  const origFetch = globalThis.fetch;
  globalThis.fetch = ((url: string) => {
    capturedUrl = url;
    return Promise.resolve(makeResp({ items: MARKETPLACE_DATA }));
  }) as any;

  const { runMarketplaceSearch } = await import("../../bin/cli/commands/skills.mjs");
  const out = await captureStdout(() =>
    runMarketplaceSearch("pdf", { limit: 30, category: "documents" }, makeCmd() as any)
  );

  globalThis.fetch = origFetch;
  assert.ok(capturedUrl.includes("q=pdf"));
  assert.ok(capturedUrl.includes("category=documents"));
  const parsed = JSON.parse(out);
  assert.ok(Array.isArray(parsed));
  assert.equal(parsed[0].id, "pkg_pdf");
});

test("runMarketplaceInstall --yes envia POST sem confirmação", async () => {
  let capturedBody: unknown = null;
  const origFetch = globalThis.fetch;
  globalThis.fetch = ((_url: string, init: unknown) => {
    capturedBody = JSON.parse(init?.body ?? "{}");
    return Promise.resolve(makeResp({ skillId: "sk_pdf_installed" }));
  }) as any;

  const { runMarketplaceInstall } = await import("../../bin/cli/commands/skills.mjs");
  const out = await captureStdout(() =>
    runMarketplaceInstall(
      "pkg_pdf",
      { yes: true, packageVersion: "latest", enable: true },
      makeCmd() as any
    )
  );

  globalThis.fetch = origFetch;
  assert.equal(capturedBody.packageId, "pkg_pdf");
  assert.equal(capturedBody.version, "latest");
  assert.equal(capturedBody.enable, true);
  assert.ok(out.includes("sk_pdf_installed"));
});
