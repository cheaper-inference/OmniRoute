import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { load } from "js-yaml";
import { loopGateArrays } from "../../scripts/quality/release-green-static-profile.mjs";

// The workflow audit (check:workflows) runs once per commit, in ci.yml quality-extended (C7):
// quality.yml's fast-gates loop ran the same audit on the same commit and is no longer a site.
// quality.yml keeps one scanner install, gitleaks only, for the impacted unit tests (the gitleaks
// cases of tests/unit/build/check-secrets.test.ts skip without the binary): before that step, in
// the job that runs them (tia-shadow, since the subset left fast-gates).
test("quality.yml runs no scanner audit; its one install is gitleaks, for the impacted tests", () => {
  const source = readFileSync(
    new URL("../../.github/workflows/quality.yml", import.meta.url),
    "utf8"
  );
  assert.doesNotMatch(source, /install-workflow-scanners\.sh/);
  const steps = load(source).jobs["fast-gates"].steps;
  const names = steps.flatMap((step) => loopGateArrays(step.run).flat());
  assert.ok(names.length > 0, "the fast-gates loop is still parsed");
  for (const audit of ["secrets", "vuln-ratchet", "workflows", "openapi-breaking"]) {
    assert.ok(!names.includes(audit), `${audit} runs in ci.yml quality-extended only`);
  }
  const downloads = [...source.matchAll(/gh release download (.*)/g)].map((m) => m[1]);
  assert.equal(downloads.length, 1, "one scanner download in quality.yml");
  assert.match(downloads[0], /--repo gitleaks\/gitleaks /);
  assert.ok(
    !steps.some((step) => /gitleaks\/gitleaks/.test(step.run ?? "")),
    "fast-gates no longer runs the impacted unit tests, so it installs no scanner"
  );
  const shadow = load(source).jobs["tia-shadow"].steps;
  const install = shadow.findIndex((step) => /gitleaks\/gitleaks/.test(step.run ?? ""));
  const tia = shadow.findIndex((step) => step.name === "Impacted unit tests (TIA subset; shadow)");
  assert.ok(install >= 0 && tia > install, "gitleaks is on PATH before the impacted unit tests");
  assert.match(shadow[install].run, /^GITLEAKS_VERSION=v\d+\.\d+\.\d+$/m);
  assert.match(shadow[install].run, /"\$GITHUB_PATH"/);
});

for (const [file, job] of [["ci.yml", "quality-extended"]]) {
  test(`${file} requires the shared pinned scanner installer before auditing`, () => {
    const source = readFileSync(
      new URL(`../../.github/workflows/${file}`, import.meta.url),
      "utf8"
    );
    const workflow = load(source);
    const steps = workflow.jobs[job].steps;
    const setup = steps.findIndex(
      (step) => step.run === "bash scripts/ci/install-workflow-scanners.sh"
    );
    assert.ok(setup >= 0);
    assert.notEqual(steps[setup]["continue-on-error"], true);
    assert.equal(steps[setup].env.GH_TOKEN, "${{ github.token }}");
    assert.ok(steps.slice(setup + 1).some((step) => /\bworkflows\b/.test(step.run || "")));
    assert.doesNotMatch(source, /download-actionlint\.bash|pipx install "zizmor/);
  });
}

test("the shared installer pins release asset identity and validates before publishing PATH", () => {
  const source = readFileSync(
    new URL("../../scripts/ci/install-workflow-scanners.sh", import.meta.url),
    "utf8"
  );
  assert.match(source, /gh release download v1\.7\.12 --repo rhysd\/actionlint/);
  assert.match(source, /--pattern actionlint_1\.7\.12_linux_amd64\.tar\.gz/);
  assert.match(source, /8aca8db96f1b94770f1b0d72b6dddcb1ebb8123cb3712530b08cc387b349a3d8/);
  assert.match(source, /aa1facd105f0d83fe5c55b1adcd9d7417de5d83aa27471f91dc0b66cf3803577/);
  assert.ok(source.indexOf("sha256sum --check --strict") < source.indexOf("tar -xzf"));
  assert.ok(
    source.indexOf("Workflow scanner version mismatch") < source.indexOf('>> "$GITHUB_PATH"')
  );
});
