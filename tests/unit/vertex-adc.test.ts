import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { createProviderSchema } from "../../src/shared/validation/schemas/provider.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { vertexTranscribe } from "../../open-sse/executors/vertexMedia.ts";
import { VertexExecutor } from "../../open-sse/executors/vertex.ts";
import {
  isVertexAdcEnabled,
  resolveVertexAdcCredentials,
  vertexAdcAllowedProjects,
} from "../../open-sse/executors/vertexAuth.ts";

// ADC is opt-in on the server; these tests exercise it enabled.
process.env.OMNIROUTE_VERTEX_ADC = "true";

test.after(() => resetDbInstance());

const OAUTH_URL = "https://oauth2.googleapis.com/token";
const METADATA_URL = "http://metadata.google.internal/computeMetadata/v1";
const MODEL_PATH = "/publishers/google/models/gemini-2.5-flash:generateContent";

async function adcDirectory(t: TestContext) {
  const directory = await mkdtemp(join(tmpdir(), "omniroute-vertex-adc-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const env = {
    CLOUDSDK_CONFIG: directory,
    GOOGLE_APPLICATION_CREDENTIALS: undefined,
    GOOGLE_CLOUD_PROJECT: undefined,
    GCLOUD_PROJECT: undefined,
  };
  for (const [key, value] of Object.entries(env)) {
    const original = process.env[key];
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
    t.after(() => {
      if (original === undefined) delete process.env[key];
      else process.env[key] = original;
    });
  }
  return directory;
}

function invokeVertex(credentials: Parameters<VertexExecutor["execute"]>[0]["credentials"] = {}) {
  return new VertexExecutor().execute({
    model: "gemini-2.5-flash",
    stream: false,
    body: { contents: [] },
    credentials,
  });
}

test("Vertex ADC stays off unless OMNIROUTE_VERTEX_ADC is set", async () => {
  assert.equal(isVertexAdcEnabled({}), false);
  assert.equal(isVertexAdcEnabled({ OMNIROUTE_VERTEX_ADC: "false" }), false);
  assert.equal(isVertexAdcEnabled({ OMNIROUTE_VERTEX_ADC: "1" }), true);
});

test("Vertex chat uses gcloud ADC, keeping the project and region on token renewal", async (t) => {
  const directory = await adcDirectory(t);
  await writeFile(
    join(directory, "application_default_credentials.json"),
    JSON.stringify({
      type: "authorized_user",
      client_id: "test-client",
      client_secret: "test-client-secret",
      refresh_token: "test-refresh",
      quota_project_id: "billing-project",
    })
  );
  let now = Date.now();
  t.mock.method(Date, "now", () => now);
  let exchanges = 0;
  const authorization: Array<string | null> = [];
  t.mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) => {
    if (String(url) === OAUTH_URL) {
      const body = new URLSearchParams(String(init?.body));
      assert.equal(body.get("grant_type"), "refresh_token");
      assert.equal(body.get("refresh_token"), "test-refresh");
      return Response.json({ access_token: `adc-${++exchanges}`, expires_in: 120 });
    }
    assert.equal(
      String(url),
      `https://aiplatform.eu.rep.googleapis.com/v1/projects/explicit-project/locations/eu${MODEL_PATH}`
    );
    const headers = new Headers(init?.headers);
    assert.equal(headers.get("x-goog-user-project"), "billing-project");
    authorization.push(headers.get("Authorization"));
    return Response.json({});
  });

  const credentials = { providerSpecificData: { projectId: "explicit-project", region: "eu" } };
  await invokeVertex(credentials);
  await invokeVertex(credentials);
  now += 120_001;
  await invokeVertex(credentials);

  assert.deepEqual(authorization, ["Bearer adc-1", "Bearer adc-1", "Bearer adc-2"]);
});

test("Vertex uses the ADC environment file before the gcloud file", async (t) => {
  const directory = await adcDirectory(t);
  await writeFile(join(directory, "application_default_credentials.json"), "invalid gcloud file");
  const path = join(directory, "service-account.json");
  process.env.GOOGLE_APPLICATION_CREDENTIALS = path;
  const { privateKey } = generateKeyPairSync("rsa", {
    modulusLength: 2048,
    privateKeyEncoding: { type: "pkcs8", format: "pem" },
    publicKeyEncoding: { type: "spki", format: "pem" },
  });
  await writeFile(
    path,
    JSON.stringify({
      type: "service_account",
      project_id: "file-project",
      private_key: privateKey,
      client_email: "test@example.iam.gserviceaccount.com",
    })
  );
  t.mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) => {
    if (String(url) === OAUTH_URL) {
      assert.equal(
        new URLSearchParams(String(init?.body)).get("grant_type"),
        "urn:ietf:params:oauth:grant-type:jwt-bearer"
      );
      return Response.json({ access_token: "file-token", expires_in: 3600 });
    }
    assert.equal(
      String(url),
      `https://aiplatform.googleapis.com/v1/projects/file-project/locations/us-central1${MODEL_PATH}`
    );
    assert.equal(new Headers(init?.headers).get("Authorization"), "Bearer file-token");
    return Response.json({});
  });
  const result = await invokeVertex();
  assert.equal(result.response.status, 200);
});

test("Vertex uses the attached runtime identity and metadata project when ADC files are absent", async (t) => {
  await adcDirectory(t);
  t.mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) => {
    if (String(url).startsWith(METADATA_URL)) {
      assert.equal(new Headers(init?.headers).get("Metadata-Flavor"), "Google");
      const headers = { "Metadata-Flavor": "Google" };
      if (String(url) === `${METADATA_URL}/project/project-id`) {
        return new Response("runtime-project", { headers });
      }
      assert.equal(String(url), `${METADATA_URL}/instance/service-accounts/default/token`);
      return Response.json({ access_token: "runtime-token", expires_in: 3600 }, { headers });
    }
    assert.equal(
      String(url),
      `https://aiplatform.googleapis.com/v1/projects/runtime-project/locations/global${MODEL_PATH}`
    );
    assert.equal(new Headers(init?.headers).get("Authorization"), "Bearer runtime-token");
    return Response.json({});
  });
  const result = await invokeVertex({ providerSpecificData: { region: "global" } });
  assert.equal(result.response.status, 200);
});

test("Vertex ADC honours the project allowlist and logs each connection once, never the token", async (t) => {
  await adcDirectory(t);
  const previous = process.env.OMNIROUTE_VERTEX_ADC_PROJECTS;
  process.env.OMNIROUTE_VERTEX_ADC_PROJECTS = " allowed-project , second-project ";
  t.after(() => {
    if (previous === undefined) delete process.env.OMNIROUTE_VERTEX_ADC_PROJECTS;
    else process.env.OMNIROUTE_VERTEX_ADC_PROJECTS = previous;
  });
  assert.deepEqual(vertexAdcAllowedProjects(), ["allowed-project", "second-project"]);
  assert.deepEqual(vertexAdcAllowedProjects({ OMNIROUTE_VERTEX_ADC_PROJECTS: "My-Project" }), [
    "my-project",
  ]);
  assert.deepEqual(vertexAdcAllowedProjects({}), []);
  t.mock.method(globalThis, "fetch", async () =>
    Response.json(
      { access_token: "runtime-token", expires_in: 3600 },
      { headers: { "Metadata-Flavor": "Google" } }
    )
  );
  const lines: string[] = [];
  for (const method of ["log", "info"] as const) {
    t.mock.method(console, method, (...args: unknown[]) => lines.push(args.join(" ")));
  }

  await assert.rejects(
    resolveVertexAdcCredentials({ projectId: "other-project", connectionId: "conn-a" }),
    /OMNIROUTE_VERTEX_ADC_PROJECTS/
  );
  for (let i = 0; i < 2; i++) {
    const adc = await resolveVertexAdcCredentials({
      // Spelling differences do not matter: project ids are compared case-insensitively.
      projectId: i === 0 ? "allowed-project" : "Allowed-Project",
      connectionId: "conn-allowlist-log",
    });
    assert.equal(adc.projectId.toLowerCase(), "allowed-project");
  }
  const adcLines = lines.filter((line) => line.includes("VERTEX_ADC"));
  assert.equal(adcLines.length, 1);
  assert.match(adcLines[0], /conn-allowlist-log/);
  assert.match(adcLines[0], /allowed-project/);
  assert.doesNotMatch(adcLines.join("\n"), /runtime-token/);
});

test("Vertex ADC refuses a non-listed file project before any token request", async (t) => {
  const directory = await adcDirectory(t);
  const path = join(directory, "service-account.json");
  process.env.GOOGLE_APPLICATION_CREDENTIALS = path;
  await writeFile(
    path,
    JSON.stringify({
      type: "service_account",
      project_id: "file-project",
      private_key: "not-a-real-key",
      client_email: "test@example.iam.gserviceaccount.com",
    })
  );
  const previous = process.env.OMNIROUTE_VERTEX_ADC_PROJECTS;
  process.env.OMNIROUTE_VERTEX_ADC_PROJECTS = "other-project";
  t.after(() => {
    if (previous === undefined) delete process.env.OMNIROUTE_VERTEX_ADC_PROJECTS;
    else process.env.OMNIROUTE_VERTEX_ADC_PROJECTS = previous;
  });
  const fetchMock = t.mock.method(globalThis, "fetch", async () => Response.json({}));
  await assert.rejects(
    resolveVertexAdcCredentials({ connectionId: "conn-file-order" }),
    /OMNIROUTE_VERTEX_ADC_PROJECTS/
  );
  assert.equal(fetchMock.mock.callCount(), 0);
});

test("Vertex keeps explicit API-key precedence over a broken ADC configuration", async (t) => {
  const directory = await adcDirectory(t);
  process.env.GOOGLE_APPLICATION_CREDENTIALS = join(directory, "missing.json");
  t.mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) => {
    assert.equal(String(url), `https://aiplatform.googleapis.com/v1${MODEL_PATH}?key=express-key`);
    assert.equal(new Headers(init?.headers).get("Authorization"), null);
    return Response.json({});
  });
  const result = await invokeVertex({ apiKey: "express-key" });
  assert.equal(result.response.status, 200);
});

test("Vertex reports unavailable ADC without dispatching a model request or exposing secrets", async (t) => {
  const directory = await adcDirectory(t);
  process.env.GOOGLE_APPLICATION_CREDENTIALS = join(directory, "missing.json");
  const fetchMock = t.mock.method(globalThis, "fetch", async () => Response.json({}));

  await assert.rejects(
    invokeVertex({ projectId: "test-project" }),
    /Vertex AI ADC.*GOOGLE_APPLICATION_CREDENTIALS/i
  );
  assert.equal(fetchMock.mock.callCount(), 0);
});

test("Vertex ADC distinguishes a missing project from a credential exchange failure", async (t) => {
  const directory = await adcDirectory(t);
  await writeFile(
    join(directory, "application_default_credentials.json"),
    JSON.stringify({
      type: "authorized_user",
      client_id: "test-client",
      client_secret: "local-secret",
      refresh_token: "test-refresh",
      quota_project_id: "billing-project",
    })
  );
  const fetchMock = t.mock.method(globalThis, "fetch", async (url: string) => {
    assert.equal(String(url), OAUTH_URL);
    return Response.json({ error: "local-secret" }, { status: 400 });
  });
  await assert.rejects(invokeVertex(), /ADC requires a valid Google Cloud project ID/i);
  await assert.rejects(
    invokeVertex({
      projectId: "test-project",
      providerSpecificData: { region: "wrong/region" },
    }),
    /ADC requires a valid Vertex region/i
  );
  assert.equal(fetchMock.mock.callCount(), 0);

  await assert.rejects(invokeVertex({ projectId: "test-project" }), {
    message:
      "Vertex AI ADC token exchange failed. Check the Google Cloud credentials on the server.",
  });
});

test("Vertex can validate and use a keyless connection for media", async (t) => {
  const directory = await adcDirectory(t);
  await writeFile(
    join(directory, "application_default_credentials.json"),
    JSON.stringify({
      type: "authorized_user",
      client_id: "test-client",
      client_secret: "media-client-secret",
      refresh_token: "media-refresh",
      quota_project_id: "billing-project",
    })
  );
  t.mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) => {
    if (String(url) === OAUTH_URL) {
      return Response.json({ access_token: "media-token", expires_in: 3600 });
    }
    assert.equal(
      String(url),
      `https://aiplatform.eu.rep.googleapis.com/v1/projects/media-project/locations/eu${MODEL_PATH}`
    );
    const headers = new Headers(init?.headers);
    assert.equal(headers.get("Authorization"), "Bearer media-token");
    assert.equal(headers.get("x-goog-user-project"), "billing-project");
    return Response.json({ candidates: [{ content: { parts: [{ text: "Transcript" }] } }] });
  });

  const connection = createProviderSchema.parse({
    provider: "vertex",
    name: "ADC",
    providerSpecificData: { projectId: "media-project", region: "eu" },
  });
  assert.equal((await validateProviderApiKey(connection)).valid, true);
  assert.equal(
    await vertexTranscribe(connection, {
      model: "gemini-2.5-flash",
      audioBase64: "eA==",
    }),
    "Transcript"
  );
});
