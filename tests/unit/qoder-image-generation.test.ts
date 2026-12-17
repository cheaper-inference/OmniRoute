import assert from "node:assert/strict";
import { after, test, type TestContext } from "node:test";

import "../_setup/isolateDataDir.ts";
import { handleImageGeneration } from "../../open-sse/handlers/imageGeneration.ts";
import { setPinnedFetchTestOverride } from "../../open-sse/utils/remoteMediaFetch.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { flushPayloadTraffic } from "../../src/lib/db/proxyTraffic.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import { getSettledModelCatalogRouteResponse } from "../_setup/modelCatalogFixture.ts";
import { CALL_LOG_SETTLE_TIMEOUT_MS } from "../helpers/callLogSettle.ts";

const PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO7+gX0AAAAASUVORK5CYII=",
  "base64"
);
const SIGNED_URL = "https://93.184.216.34/image.png?signature=test";
const CLOUD = "https://api.qoder.com/api/v1/cloud";

after(async () => {
  assert.equal(await waitForCallLogSaves(CALL_LOG_SETTLE_TIMEOUT_MS), true);
  flushPayloadTraffic();
  resetDbInstance();
});

function fakeCloud(
  t: TestContext,
  options: {
    onPoll?: (signal: AbortSignal | null | undefined) => Promise<Response>;
    artifactUrl?: string;
    artifactStatus?: number;
  } = {}
) {
  const calls: Array<{
    token: string | null;
    headers: Headers;
    path: string;
    method: string;
    body: RequestInit["body"];
  }> = [];
  let sessions = 0;
  const cloud = async (input: RequestInfo | URL, init?: RequestInit) => {
    const address = new URL(String(input));
    assert.ok(address.href.startsWith(CLOUD + "/"));
    assert.equal(init?.redirect, "error");
    const path = address.pathname.slice(new URL(CLOUD).pathname.length);
    const method = init?.method || "GET";
    const headers = new Headers(init?.headers);
    const token = headers.get("authorization");
    calls.push({ token, headers, path, method, body: init?.body });
    const account = token?.split("-").at(-1);
    if (method === "GET" && ["/agents", "/environments"].includes(path)) {
      return Response.json({ data: [], has_more: false });
    }
    if (path === "/agents") return Response.json({ id: `agent-${account}` });
    if (path === "/environments") return Response.json({ id: `env-${account}` });
    if (path === "/sessions") return Response.json({ id: `session-${++sessions}` });
    if (path === "/files") return Response.json({ id: `input-${account}` });
    if (path.endsWith("/content")) {
      return Response.json(
        { url: options.artifactUrl ?? SIGNED_URL },
        { status: options.artifactStatus ?? 200 }
      );
    }
    if (path.endsWith("/events") && method === "GET") {
      if (options.onPoll) return options.onPoll(init?.signal);
      return Response.json({
        data: [
          { id: "1", type: "session.status_running" },
          {
            id: "2",
            type: "agent.artifact_delivered",
            file_id: "output",
            content_type: "image/png",
          },
          { id: "3", type: "session.usage", total_credits: 0.07 },
          { id: "4", type: "session.status_idle" },
        ],
      });
    }
    return Response.json({});
  };
  t.mock.method(globalThis, "fetch", cloud);
  return calls;
}

function generate(
  pat: string,
  body: Record<string, unknown> = {},
  signal: AbortSignal | null = null
) {
  return handleImageGeneration({
    body: { model: "qoder/imagegen", prompt: "A lighthouse after dark", ...body },
    credentials: { apiKey: pat },
    log: null,
    signal,
  });
}

test("Qoder generates two images through isolated sessions and returns signed URLs", async (t) => {
  const calls = fakeCloud(t);
  const result = await generate("pt-generate", {
    model: "if/imagegen",
    n: 2,
    aspect_ratio: "16:9",
  });
  assert.equal(result.success, true, JSON.stringify(result));
  assert.equal(result.data.data.length, 2);
  assert.ok("usage" in result);
  assert.deepEqual(result.usage, { provider_credits: 0.14 });
  assert.ok(result.data.data.every((image: { url?: string }) => image.url === SIGNED_URL));
  const agent = calls.find((call) => call.path === "/agents" && call.method === "POST");
  assert.deepEqual(JSON.parse(String(agent?.body)).tools, [
    {
      type: "agent_toolset_20260401",
      enabled_tools: ["ImageGen", "DeliverArtifacts"],
    },
  ]);
  const messages = calls.filter((call) => call.path.endsWith("/events") && call.method === "POST");
  assert.equal(messages.length, 2);
  assert.ok(messages.every((message) => String(message.body).includes("1792x1024")));
  assert.deepEqual(
    calls.filter((call) => call.path.endsWith("/archive")).map((call) => call.path),
    ["/sessions/session-1/archive", "/sessions/session-2/archive"]
  );
});

test("Qoder selects the supported size closest to unsupported dimensions", async (t) => {
  const calls = fakeCloud(t);
  const result = await generate("pt-dimensions", { size: "800x1200" });
  assert.equal(result.success, true, JSON.stringify(result));
  const message = calls.find((call) => call.path.endsWith("/events") && call.method === "POST");
  assert.ok(message);
  assert.match(String(message.body), /ImageGen size: 1024x1536/);
});

test("Qoder edits a reference image, downloads the artifact without the PAT and deletes the upload", async (t) => {
  const calls = fakeCloud(t);
  setPinnedFetchTestOverride(async (input, init) => {
    assert.equal(String(input), SIGNED_URL);
    assert.equal(new Headers(init?.headers).has("authorization"), false);
    return new Response(new Uint8Array(PNG));
  });
  t.after(() => setPinnedFetchTestOverride(undefined));
  const result = await generate("pt-edit", {
    reference_images: [{ b64_json: PNG.toString("base64") }],
    response_format: "b64_json",
  });
  assert.equal(result.success, true, JSON.stringify(result));
  assert.deepEqual(result.data.data, [{ b64_json: PNG.toString("base64") }]);
  const upload = calls.find((call) => call.path === "/files" && call.method === "POST");
  assert.ok(upload);
  const wireRequest = new Request(`${CLOUD}/files`, {
    method: "POST",
    headers: upload.headers,
    body: upload.body,
  });
  assert.match(wireRequest.headers.get("content-type") ?? "", /^multipart\/form-data; boundary=/);
  const file = (await wireRequest.formData()).get("file") as File;
  assert.equal(file.type, "image/png");
  assert.deepEqual(Buffer.from(await file.arrayBuffer()), PNG);
  const mount = calls.find((call) => call.path.endsWith("/resources"));
  assert.deepEqual(JSON.parse(String(mount?.body)), {
    type: "file",
    file_id: "input-edit",
    mount_path: "/data/inputs/input-1.png",
  });
  assert.ok(calls.some((call) => call.path.endsWith("/archive")));
  assert.ok(calls.some((call) => call.method === "DELETE" && call.path === "/files/input-edit"));
});

test("Qoder aborts polling and cleans up with the originating credential", async (t) => {
  const abort = new AbortController();
  const calls = fakeCloud(t, {
    onPoll: async (signal) => {
      assert.ok(signal);
      abort.abort();
      signal.throwIfAborted();
      throw new Error("Polling continued after cancellation");
    },
  });
  const result = await generate("pt-cancel", { image: PNG.toString("base64") }, abort.signal);
  assert.equal(result.success, false);
  assert.equal(result.status, 499);
  assert.ok(
    calls.some((call) => call.path.endsWith("/archive") && call.token === "Bearer pt-cancel")
  );
  assert.ok(calls.some((call) => call.method === "DELETE" && call.token === "Bearer pt-cancel"));
  assert.ok(!calls.some((call) => call.path.endsWith("/content")));
});

test("Qoder reuses setup for concurrent work on one PAT and isolates other accounts", async (t) => {
  const calls = fakeCloud(t);
  const results = await Promise.all([
    generate("pt-alpha"),
    generate("pt-beta"),
    generate("pt-alpha"),
  ]);
  assert.ok(
    results.every((result) => result.success),
    JSON.stringify(results)
  );
  const sessions = calls.filter((call) => call.path === "/sessions");
  assert.equal(sessions.length, 3);
  for (const { token, body } of sessions) {
    const account = token?.split("-").at(-1);
    assert.deepEqual(JSON.parse(String(body)), {
      agent: `agent-${account}`,
      environment_id: `env-${account}`,
      title: "OmniRoute ImageGen",
    });
  }
  assert.equal(calls.filter((call) => call.path === "/agents" && call.method === "POST").length, 2);
});

test("Qoder rejects non-PAT credentials and invalid input without contacting the cloud", async (t) => {
  const calls = fakeCloud(t);
  assert.equal((await generate("jt-test")).status, 403);
  assert.equal((await generate("pt-invalid", { n: 5 })).status, 400);
  assert.equal((await generate("pt-invalid", { image: "not an image" })).status, 400);
  assert.equal(
    (await generate("pt-invalid", { image: "http://127.0.0.1/reference.png" })).status,
    400
  );
  assert.deepEqual(calls, []);
});

test("Qoder rejects unsafe artifact URLs and still archives the session", async (t) => {
  const calls = fakeCloud(t, { artifactUrl: "https://127.0.0.1/image.png" });
  const result = await generate("pt-unsafe");
  assert.equal(result.status, 502);
  assert.ok(calls.some((call) => call.path.endsWith("/archive")));
  assert.equal(calls.filter((call) => call.path === "/sessions").length, 1);
});

test("Qoder does not rerun a submitted image when artifact authorization fails", async (t) => {
  const calls = fakeCloud(t, { artifactStatus: 401 });
  assert.equal((await generate("pt-artifact")).status, 502);
  assert.equal(calls.filter((call) => call.path === "/sessions").length, 1);
  assert.ok(calls.some((call) => call.path.endsWith("/archive")));
});

async function seedQoderConnection(token: string, priority: number) {
  const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
  return createProviderConnection({
    provider: "qoder",
    authType: "apikey",
    name: token,
    apiKey: token,
    priority,
    isActive: true,
    testStatus: "active",
  });
}

test("Qoder HTTP catalog and generation require a PAT and honor the API key connection scope", async (t) => {
  const catalog = await import("../../src/app/api/v1/models/catalog.ts");
  const imageRoute = await import("../../src/app/api/v1/images/generations/route.ts");
  const apiKeys = await import("../../src/lib/db/apiKeys.ts");
  const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");
  const { updateSettings } = await import("../../src/lib/db/settings.ts");
  process.env.API_KEY_SECRET ||= "qoder-image-generation-test";
  await updateSettings({ autoRoutingEnabled: false });

  const selectCatalog = async (key?: string) => {
    catalog.__resetCatalogBuilderRunsForTest();
    const response = await getSettledModelCatalogRouteResponse(catalog, () =>
      imageRoute.GET(
        new Request("http://localhost/v1/images/generations", {
          headers: key ? { Authorization: `Bearer ${key}` } : undefined,
        })
      )
    );
    assert.equal(response.status, 200);
    const payload = (await response.json()) as { data: Array<{ id: string }> };
    return payload.data.some((entry) => entry.id === "qoder/imagegen");
  };
  const generateThroughRoute = (key?: string) =>
    imageRoute.POST(
      new Request("http://localhost/v1/images/generations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(key && { Authorization: `Bearer ${key}` }),
        },
        body: JSON.stringify({
          model: "if/imagegen",
          prompt: "a city street",
          image: PNG.toString("base64"),
        }),
      })
    );
  const loginId = (await seedQoderConnection("dt-login", 1))?.id;
  assert.ok(typeof loginId === "string");
  assert.equal(await selectCatalog(), false);
  assert.equal((await generateThroughRoute()).status, 403);

  await seedQoderConnection("pt-route", 2);
  invalidateDbCache();
  assert.equal(await selectCatalog(), true);

  const scopedKey = await apiKeys.createApiKey("Qoder login only", "qoder-image-tests");
  await apiKeys.updateApiKeyPermissions(scopedKey.id, { allowedConnections: [loginId] });
  apiKeys.clearApiKeyCaches();
  assert.equal(await selectCatalog(scopedKey.key), false);

  const calls = fakeCloud(t);
  assert.equal((await generateThroughRoute(scopedKey.key)).status, 403);
  assert.deepEqual(calls, []);
  const response = await generateThroughRoute();
  assert.equal(response.status, 200, await response.clone().text());
  assert.ok(calls.some((call) => call.path.endsWith("/resources")));
  assert.ok(calls.every((call) => call.token === "Bearer pt-route"));
});
