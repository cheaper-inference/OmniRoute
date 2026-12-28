/**
 * The Pi card writes the model's catalog capabilities into models.json: `contextWindow` and
 * `maxTokens` (Pi assumes 128000 / 16384 without them and compacts a long session far too
 * early), `input: ["text", "image"]` for a vision model and `reasoning: true` for a model that
 * can think. A model the catalog does not know, and a combo name, keep the plain entry. A key the
 * user set by hand in models.json is kept. Runs against a temp PI_CODING_AGENT_DIR.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fsp from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { pathToFileURL } from "node:url";

const routePath = path.join(process.cwd(), "src/app/api/cli-tools/pi-settings/route.ts");
const TMP_ROOT = path.join(os.tmpdir(), "omniroute-pi-card-model-fields-test");
const originalEnv = { ...process.env };
const tempDirs = new Set<string>();

async function tempAgentDir(seed?: unknown): Promise<string> {
  await fsp.mkdir(TMP_ROOT, { recursive: true });
  const dir = await fsp.mkdtemp(path.join(TMP_ROOT, "pi-"));
  tempDirs.add(dir);
  process.env.PI_CODING_AGENT_DIR = dir;
  if (seed) await fsp.writeFile(path.join(dir, "models.json"), JSON.stringify(seed), "utf-8");
  return dir;
}

async function apply(model: string, seed?: unknown) {
  const dir = await tempAgentDir(seed);
  const { POST } = await import(`${pathToFileURL(routePath).href}?case=${Math.random()}`);
  const response = await POST(
    new Request("http://localhost:20128/api/cli-tools/pi-settings", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ baseUrl: "http://127.0.0.1:20128", apiKey: "sk-test", model }),
    })
  );
  assert.equal(response.status, 200);
  const written = JSON.parse(await fsp.readFile(path.join(dir, "models.json"), "utf-8"));
  return written.providers.omniroute.models as Array<Record<string, unknown>>;
}

test.beforeEach(() => {
  process.env.OMNIROUTE_CONTAINER = "0";
  delete process.env.OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE;
});

test.afterEach(() => {
  for (const key of Object.keys(process.env)) {
    if (!(key in originalEnv)) delete process.env[key];
  }
  Object.assign(process.env, originalEnv);
});

test.after(async () => {
  try {
    const { resetDbInstance } = await import("../../src/lib/db/core.ts");
    resetDbInstance();
  } catch {
    // the DB was never opened
  }
  for (const dir of tempDirs) await fsp.rm(dir, { recursive: true, force: true });
});

test("a 1M-window reasoning and vision model gets contextWindow, maxTokens, input and reasoning", async () => {
  const [entry] = await apply("glm/glm-5.3-flash");
  assert.equal(entry.id, "glm/glm-5.3-flash");
  assert.equal(entry.contextWindow, 1000000);
  assert.equal(entry.maxTokens, 131072);
  assert.deepEqual(entry.input, ["text", "image"]);
  assert.equal(entry.reasoning, true);
});

test("a vision model that declares no reasoning gets input but no reasoning key", async () => {
  const [entry] = await apply("openai/gpt-4o");
  assert.equal(entry.contextWindow, 128000);
  assert.deepEqual(entry.input, ["text", "image"]);
  assert.equal("reasoning" in entry, false);
});

test("a 200k-window model gets its own window, not 128000", async () => {
  const [entry] = await apply("anthropic/claude-sonnet-4-5");
  assert.equal(entry.contextWindow, 200000);
  assert.equal(entry.reasoning, true);
});

test("a model unknown to the catalog and a combo name keep the plain entry", async () => {
  for (const model of ["ai21/jamba-large-1.7", "auto/best-coding"]) {
    const [entry] = await apply(model);
    assert.deepEqual(entry, { id: model, name: model });
  }
});

test("keys the user set by hand in models.json win over the catalog values", async () => {
  const [entry] = await apply("glm/glm-5.3-flash", {
    providers: {
      omniroute: {
        baseUrl: "http://127.0.0.1:20128/v1",
        api: "openai-completions",
        omnirouteManaged: true,
        models: [
          {
            id: "glm/glm-5.3-flash",
            name: "My Label",
            contextWindow: 123456,
            maxTokens: 9999,
            input: ["text"],
            reasoning: false,
          },
        ],
      },
    },
  });
  assert.equal(entry.name, "My Label");
  assert.equal(entry.contextWindow, 123456);
  assert.equal(entry.maxTokens, 9999);
  assert.deepEqual(entry.input, ["text"]);
  assert.equal(entry.reasoning, false);
});

test("an entry written by an older Apply gains the catalog keys it lacks", async () => {
  const [entry] = await apply("glm/glm-5.3-flash", {
    providers: {
      omniroute: {
        baseUrl: "http://127.0.0.1:20128/v1",
        api: "openai-completions",
        omnirouteManaged: true,
        models: [{ id: "glm/glm-5.3-flash", name: "glm/glm-5.3-flash" }],
      },
    },
  });
  assert.equal(entry.contextWindow, 1000000);
  assert.equal(entry.reasoning, true);
});

test("other models the user listed by hand are kept as they are", async () => {
  const models = await apply("glm/glm-5.3-flash", {
    providers: {
      omniroute: {
        baseUrl: "http://127.0.0.1:20128/v1",
        api: "openai-completions",
        omnirouteManaged: true,
        models: [{ id: "other/model", contextWindow: 5 }],
      },
    },
  });
  assert.deepEqual(
    models.map((m) => m.id),
    ["glm/glm-5.3-flash", "other/model"]
  );
  assert.deepEqual(models[1], { id: "other/model", contextWindow: 5 });
});
