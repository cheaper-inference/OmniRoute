import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { parse } from "yaml";

const read = (path) => readFileSync(new URL(`../../../${path}`, import.meta.url), "utf8");
const npm = JSON.parse(read("config/ci/toolchain.json")).npm;
const instructions = (file) =>
  read(file)
    .split("\n")
    .filter((line) => !line.trimStart().startsWith("#"))
    .join("\n")
    .replace(/[ \t]*\\\r?\n[ \t]*/g, " ");

for (const file of ["Dockerfile", "Dockerfile.bun", "docker/devin-bridge/Dockerfile"]) {
  test(`${file} pins npm and proves the lockfile install with workspace optionals`, () => {
    const source = instructions(file);
    assert.ok(source.includes(`npm@${npm}`), "bootstrap must match config/ci/toolchain.json");
    assert.doesNotMatch(source, /npm@latest/);
    assert.match(source, /\bnpm --version\b/);
    const install = source.search(/\bnpm ci --include=optional\b.*--ignore-scripts/);
    const verify = source.indexOf("node scripts/ci/verify-ci-install.mjs");
    assert.ok(install >= 0 && verify > install, "verify the npm tree after a script-free install");
    const beforeInstall = source.slice(0, install).replace(/^COPY --chown=\S+ /gm, "COPY ");
    assert.match(beforeInstall, /COPY .*\.npmrc/);
    for (const workspace of JSON.parse(read("package.json")).workspaces) {
      assert.ok(
        beforeInstall.includes(`COPY ${workspace}/package.json ./${workspace}/package.json`) ||
          beforeInstall.includes(`COPY ${workspace}/ ./${workspace}/`),
        `copy ${workspace} before the locked install`
      );
    }
  });
}

test("the builder pins npm, and the Wolfi runner keeps its apk npm-12", () => {
  const source = instructions("Dockerfile");
  const bootstrap = source.split("\n").find((line) => line.includes(`npm@${npm}`));
  assert.match(bootstrap, /--ignore-scripts/);
  assert.doesNotMatch(bootstrap, /npm-cve-patch/);
  // npm 11's bundled minimatch and glob carry CVEs that Wolfi's npm-12 package has
  // fixed (#21293), and npm 12 runs only allow-listed lifecycle scripts for the app's
  // runtime installers. The runner must not take npm from the builder stage.
  const runtime = source.split(/^FROM [^\n]+ AS runtime-os$/m)[1].split(/^FROM\s/m)[0];
  assert.match(runtime, /\bapk add --no-cache nodejs-26 npm-12\b/);
  assert.doesNotMatch(source, /^COPY --from=base \/usr\/local\/lib\/node_modules\/npm\b/m);
});

test("the bridge checks the SQLite prebuild without a package rebuild or compiler", () => {
  const source = instructions("docker/devin-bridge/Dockerfile");
  assert.doesNotMatch(source, /\bnpm rebuild\b|\bnode-gyp\b|(?:^|\s)g\+\+(?=\s|$)/);
  assert.match(source, /^RUN --network=none claude --version && devin --version$/m);
});

const claudeFinalizer =
  'RUN --network=none node "$(npm root --global)/@anthropic-ai/claude-code/install.cjs"';

test("the bridge materializes the pinned Claude binary offline before the CLI smoke", () => {
  const source = instructions("docker/devin-bridge/Dockerfile");
  const install = source.indexOf('"@anthropic-ai/claude-code@${CLAUDE_CODE_VERSION}"');
  const prepare = source.indexOf(claudeFinalizer);
  const smoke = source.indexOf("RUN --network=none claude --version");
  assert.ok(install >= 0 && prepare > install && prepare < smoke);
});

test("each CLI gets a separate script-free npm transaction with explicit offline finalizers", () => {
  const core = instructions("Dockerfile").split("FROM runner-base AS runner-cli-core\n")[1];
  const installs = core.match(/npm install -g [^&\n]+/g);
  assert.equal(installs?.length, 5);
  for (const install of installs) {
    assert.match(install, /--ignore-scripts\b.*--include=optional\b.*\S+@\d+\.\d+\.\d+\s*$/);
  }
  assert.doesNotMatch(core, /--allow-scripts|\bnpm rebuild\b/);
  assert.ok(core.includes(claudeFinalizer));
  assert.match(
    core,
    /^RUN --network=none node "\$\(npm root --global\)\/openclaw\/scripts\/postinstall-bundled-plugins\.mjs"$/m
  );
  assert.match(
    core,
    /^RUN --network=none codex --version && claude --version && droid --version && openclaw --version && qodercli --version$/m
  );
});

test("Docker install validation runs clean builds and image smokes on both native architectures", () => {
  const workflow = parse(read(".github/workflows/docker-install-validation.yml"));
  const job = workflow.jobs.validate;
  assert.deepEqual(job.strategy.matrix.arch, ["amd64", "arm64"]);
  const variants = job.strategy.matrix.variant;
  assert.deepEqual(
    variants.map(({ file, target }) => [file, target]),
    [
      ["Dockerfile", "runner-base"],
      ["Dockerfile", "runner-web"],
      ["Dockerfile", "runner-cli"],
      ["Dockerfile", "runner-cli-no-docker"],
      ["Dockerfile.bun", "runner-base"],
      ["Dockerfile.bun", "runner-web"],
      ["docker/devin-bridge/Dockerfile", ""],
    ]
  );
  const shell = job.steps.map(({ run }) => run ?? "").join("\n");
  assert.match(shell, /docker buildx build --no-cache --load --platform "\$PLATFORM"/);
  assert.match(shell, /docker inspect.*\.State\.Health\.Status/);
  assert.match(shell, /SELECT 42 AS value/);
  assert.match(shell, /createTransport\(/);
  assert.match(shell, /executionProviders: \["cpu"\]/);
  assert.match(shell, /chromium --headless/);
  assert.match(shell, /docker exec "\$container" "\$cli" --version/);
});

test("the amd64 validation of the published variants runs the publish Trivy gate", () => {
  const workflow = parse(read(".github/workflows/docker-install-validation.yml"));
  const steps = workflow.jobs.validate.steps;
  const scan =
    'matrix.arch == \'amd64\' && contains(fromJSON(\'["node-base","node-web","bun-base","bun-web"]\'), matrix.variant.name)';
  const report = steps.find((step) => step.name?.startsWith("Trivy report"));
  const gate = steps.find((step) => step.name?.startsWith("Trivy gate"));
  assert.ok(report && gate, "report and gate steps exist");
  for (const step of [report, gate]) {
    assert.equal(
      step.if,
      `steps.build.outcome == 'success' && ${scan}`,
      "every image that builds on amd64 among the four published variants is scanned"
    );
    assert.equal(step["continue-on-error"], undefined, "the scan is never best-effort");
    assert.equal(step.uses, "aquasecurity/trivy-action@ed142fd0673e97e23eac54620cfb913e5ce36c25");
    assert.equal(step.with["image-ref"], "omniroute-install:${{ matrix.variant.name }}");
    assert.equal(step.with.trivyignores, ".trivyignore");
    assert.equal(step.with.scanners, "vuln");
  }
  assert.equal(report.with["exit-code"], "0");
  assert.equal(gate.with.severity, "HIGH,CRITICAL");
  assert.equal(gate.with["ignore-unfixed"], true);
  assert.equal(gate.with["exit-code"], "1");
});

test("the validation builds with the publish args and keeps the publish's best-effort variants", () => {
  const workflow = parse(read(".github/workflows/docker-install-validation.yml"));
  const job = workflow.jobs.validate;
  // Best-effort covers build and boot only, never the Trivy gate (no job-level escape hatch).
  assert.equal(job["continue-on-error"], undefined);
  const buildStep = job.steps.find((step) => step.id === "build");
  const smokeStep = job.steps.find((step) => step.id === "smoke");
  assert.equal(buildStep["continue-on-error"], "${{ matrix.variant.best-effort == true }}");
  assert.equal(smokeStep["continue-on-error"], "${{ matrix.variant.best-effort == true }}");
  assert.equal(smokeStep.if, "steps.build.outcome == 'success'");
  const bestEffort = job.strategy.matrix.variant.filter((v) => v["best-effort"]).map((v) => v.name);
  assert.deepEqual(bestEffort, ["bun-base", "bun-web", "devin-bridge"]);
  const build = job.steps.find((step) => step.name?.startsWith("Build a clean image")).run;
  assert.match(build, /"\$DOCKERFILE" == Dockerfile \|\| "\$DOCKERFILE" == Dockerfile\.bun/);
  assert.match(build, /OMNIROUTE_USE_TURBOPACK=0 --build-arg OMNIROUTE_BUILD_MEMORY_MB=12288/);
});

test("Dockerfile.bun node-deps copies every script its install checks import", () => {
  const source = read("Dockerfile.bun");
  const stage = source.split(/^FROM [^\n]+ AS node-deps$/m)[1].split(/^FROM\s/m)[0];
  const copied = new Set();
  for (const [, args] of stage.matchAll(/^COPY ((?:scripts|config)\/[^\n]+)$/gm)) {
    const parts = args.trim().split(/\s+/);
    const destination = parts.pop();
    for (const file of parts) {
      copied.add(
        destination.endsWith("/")
          ? `${destination.replace(/^\.\//, "")}${file.split("/").pop()}`
          : destination.replace(/^\.\//, "")
      );
    }
  }
  for (const file of copied) {
    if (!file.endsWith(".mjs")) continue;
    const dir = file.split("/").slice(0, -1);
    for (const [, specifier] of read(file).matchAll(/^import [^\n]* from "(\.{1,2}\/[^"]+)";$/gm)) {
      const target = [...dir];
      for (const part of specifier.split("/")) {
        if (part === "..") target.pop();
        else if (part !== ".") target.push(part);
      }
      assert.ok(
        copied.has(target.join("/")),
        `${file} imports ${target.join("/")}, which node-deps does not copy`
      );
    }
  }
});
