import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Command } from "commander";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");

// Only the npm publish regenerates bin/cli/api-commands from docs/openapi.yaml, so a
// description or field name that breaks the generated JavaScript stayed hidden until
// `omniroute --help` failed on the packed release. This test generates from the real spec.
function generateFromRealSpec(t: { after(fn: () => void): void }) {
  const dir = mkdtempSync(join(tmpdir(), "omniroute-cli-real-spec-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const out = join(dir, "api-commands");
  mkdirSync(out);
  for (const shared of ["api.mjs", "output.mjs"]) {
    const url = pathToFileURL(join(ROOT, "bin/cli", shared)).href;
    writeFileSync(join(dir, shared), `export * from ${JSON.stringify(url)};\n`);
  }
  execFileSync(process.execPath, [join(ROOT, "scripts/cli/generate-api-commands.mjs")], {
    cwd: ROOT,
    env: {
      ...process.env,
      OPENAPI_SPEC: join(ROOT, "docs/openapi.yaml"),
      OPENAPI_OUT_DIR: out,
    },
    stdio: "pipe",
  });
  return { dir, out };
}

test("every command generated from docs/openapi.yaml loads, registers and prints its help", async (t) => {
  const { out } = generateFromRealSpec(t);
  const registry = await import(pathToFileURL(join(out, "registry.mjs")).href);
  assert.equal(readdirSync(out).length, registry.API_TAGS.length + 1);

  const program = new Command().name("omniroute");
  registry.registerApiCommands(program);
  const api = program.commands.find((command) => command.name() === "api");
  assert.ok(api);
  for (const tag of registry.API_TAGS) {
    const group = api.commands.find((command) => command.name() === tag);
    assert.ok(group, `missing group ${tag}`);
    for (const command of group.commands) assert.ok(command.helpInformation().length > 0);
  }
});

test("the image edits command uploads image and image[] as separate form fields", async (t) => {
  const { dir, out } = generateFromRealSpec(t);
  const { register_v1_images } = await import(pathToFileURL(join(out, "v1-images.mjs")).href);
  const files = ["one.png", "two.png", "three.png"].map((name) => join(dir, name));
  for (const file of files) writeFileSync(file, file);

  const originalFetch = globalThis.fetch;
  const bodies: FormData[] = [];
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
    if (init?.body instanceof FormData) bodies.push(init.body);
    return new Response("{}", { status: 200, headers: { "content-type": "application/json" } });
  }) as typeof fetch;
  t.after(() => {
    globalThis.fetch = originalFetch;
  });

  const program = new Command()
    .option("--base-url <url>")
    .option("--api-key <key>")
    .option("--output <format>", "format", "json")
    .option("--timeout <ms>", "timeout", "30000");
  register_v1_images(program);
  const group = program.commands.find((command) => command.name() === "v1-images");
  const edits = group?.commands.find((command) => /images-edits/.test(command.name()));
  assert.ok(edits);
  const [first, second, third] = files;
  const args = ["--base-url", "http://127.0.0.1:9", "--api-key", "test", "v1-images", edits.name()];
  await program.parseAsync(
    [...args, "--image", first, "--image-list", second, "--image-list", third],
    { from: "user" }
  );

  assert.equal(bodies.length, 1);
  const names = (field: string) => bodies[0].getAll(field).map((value) => (value as File).name);
  assert.deepEqual(names("image"), ["one.png"]);
  assert.deepEqual(names("image[]"), ["two.png", "three.png"]);
});
