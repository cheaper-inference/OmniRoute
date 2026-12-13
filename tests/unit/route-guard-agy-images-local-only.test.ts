import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { dispatchLocalImage } from "../../src/app/api/providers/agy-acp/images/dispatch.ts";
import { AUTHZ_HEADER_PEER_LOCALITY } from "../../src/server/authz/headers.ts";
import { classifyRoute } from "../../src/server/authz/classify.ts";
import {
  isAlwaysProtectedPath,
  isLocalOnlyBypassableByManageScope,
  isLocalOnlyPath,
} from "../../src/server/authz/routeGuard.ts";
import { SPAWN_CAPABLE_PATTERNS } from "../../src/shared/constants/spawnCapablePrefixes.ts";
import {
  buildImportGraph,
  reachesSpawnCapableModule,
} from "../../scripts/check/lib/spawnImportGraph.ts";

const path = "/api/providers/agy-acp/images";

function makeRequest(rawBody: string, peer?: string) {
  const headers = new Headers({ "Content-Type": "application/json" });
  if (peer) headers.set(AUTHZ_HEADER_PEER_LOCALITY, peer);
  return new Request("http://localhost" + path, { method: "POST", headers, body: rawBody });
}

test("local CLI image generation requires both loopback and management access", () => {
  for (const route of [path, path + "/"]) {
    assert.equal(classifyRoute(route, "POST").routeClass, "MANAGEMENT");
    assert.equal(isLocalOnlyPath(route, "POST"), true);
    assert.equal(isAlwaysProtectedPath(route), true);
    assert.ok(SPAWN_CAPABLE_PATTERNS.some((pattern) => pattern.test(route)));
    assert.equal(isLocalOnlyBypassableByManageScope(route), false);
  }
  assert.equal(isLocalOnlyPath("/api/providers/agy-acp/models"), false);
});

test("the local CLI belongs to the management route, outside the shared media handlers", () => {
  const local = "src/app/api/providers/agy-acp/images/route.ts";
  const publicRoutes = [
    "open-sse/handlers/imageGeneration.ts",
    "open-sse/handlers/videoGeneration.ts",
    "src/app/api/v1/images/edits/route.ts",
    "src/app/api/v1/images/generations/route.ts",
    "src/app/api/v1/providers/[provider]/images/generations/route.ts",
    "src/app/api/v1/videos/generations/route.ts",
  ];
  const repoRoot = process.cwd();
  const graph = buildImportGraph({ repoRoot, entryFiles: [local, ...publicRoutes], maxDepth: 2 });
  const reachesImageCli = (route: string) =>
    reachesSpawnCapableModule(graph, repoRoot, route, {
      isSpawnModule: (file) =>
        file === "open-sse/handlers/imageGeneration/providers/agyCliImage.ts",
    }).reachable;
  assert.equal(reachesImageCli(local), true);
  for (const route of publicRoutes) assert.equal(reachesImageCli(route), false, route);
});

test("OpenAPI describes both restrictions for local CLI images", () => {
  const spec = fs.readFileSync("docs/openapi.yaml", "utf8");
  const start = spec.indexOf("  " + path + ":");
  assert.notEqual(start, -1);
  const block = spec.slice(start, spec.indexOf("\n  /api/", start + 1));
  assert.match(block, /x-loopback-only: true/);
  assert.match(block, /x-always-protected: true/);
});

test("the image route refuses missing, nonlocal and anonymous callers before reading input", async (t) => {
  const { resetDbInstance } = await import("../../src/lib/db/core.ts");
  t.after(() => resetDbInstance());
  const { POST } = await import("../../src/app/api/providers/agy-acp/images/route.ts");
  for (const peer of [undefined, "lan", "remote", "loopback"]) {
    const request = makeRequest("invalid", peer);
    assert.equal((await POST(request)).status, peer === "loopback" ? 401 : 403);
    assert.equal(request.bodyUsed, false);
  }
});

test("only bounded prompt and image options reach the CLI", async () => {
  const invalid = [
    "{",
    "{}",
    ...[
      { prompt: " " },
      { prompt: "a\0b" },
      { prompt: "a".repeat(8193) },
      { connectionId: "other" },
      { credentials: {} },
      { model: "unknown" },
      { size: "wide" },
      { n: 5 },
      { n: 1.5 },
      { timeout_ms: 0 },
      { timeout_ms: 300001 },
    ].map((args) => JSON.stringify({ prompt: "map", ...args })),
  ];
  let calls = 0;
  const never = async () => {
    calls++;
    throw new Error("Unexpected CLI call");
  };
  for (const raw of invalid) {
    const response = await dispatchLocalImage(makeRequest(raw), "loopback", never);
    assert.equal(response.status, 400);
  }
  const oversized = makeRequest("x".repeat(65537));
  assert.equal((await dispatchLocalImage(oversized, "loopback", never)).status, 413);
  assert.equal(calls, 0);
});

test("both image aliases forward only validated options and return uncached image data", async () => {
  const data = { created: 1, data: [{ b64_json: "Zg==", revised_prompt: "map" }] };
  for (const model of [undefined, "gemini-nano-banana-3"]) {
    const request = makeRequest(
      JSON.stringify({ model, prompt: " map ", n: 1, size: "16:9", timeout_ms: 3000 })
    );
    const seen: unknown[] = [];
    const response = await dispatchLocalImage(request, "loopback", async (input) => {
      seen.push(input);
      return { success: true, data };
    });
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.deepEqual(await response.json(), data);
    assert.deepEqual(seen, [
      {
        model: model ?? "gemini-3.1-flash-image",
        provider: "agy-acp",
        peerLocality: "loopback",
        body: { prompt: "map", n: 1, size: "16:9", timeout_ms: 3000 },
      },
    ]);
  }
});

test("local image responses keep expected statuses without disclosing unexpected exceptions", async () => {
  const request = () => makeRequest('{"prompt":"map"}');
  const unavailable = await dispatchLocalImage(request(), "loopback", async () => ({
    success: false,
    status: 501,
    error: "CLI unavailable",
  }));
  assert.equal(unavailable.status, 501);
  const failed = await dispatchLocalImage(request(), "loopback", async () => {
    throw new Error("Private diagnostic");
  });
  assert.equal(failed.status, 502);
  assert.doesNotMatch(await failed.text(), /Private diagnostic/);
});
