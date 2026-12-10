import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { parse } from "yaml";

import { isCompleteMultiArchManifest } from "../../../scripts/ci/docker-image-complete.mjs";

const { jobs } = parse(
  readFileSync(new URL("../../../.github/workflows/docker-publish.yml", import.meta.url), "utf8")
);

test("all four image builds attach SBOM and max provenance and still push by digest", () => {
  const builds = jobs.build.steps.filter((step) =>
    step.uses?.startsWith("docker/build-push-action@")
  );
  assert.equal(builds.length, 4);
  assert.deepEqual(
    builds.map(({ with: inputs }) => `${inputs.file ?? "Dockerfile"}:${inputs.target}`).sort(),
    [
      "Dockerfile.bun:runner-base",
      "Dockerfile.bun:runner-web",
      "Dockerfile:runner-base",
      "Dockerfile:runner-web",
    ]
  );

  const sbomGenerator = builds[0].with.sbom;
  for (const { id, with: inputs } of builds) {
    assert.match(
      inputs.sbom,
      /^generator=docker\/buildkit-syft-scanner:\d+\.\d+\.\d+@sha256:[0-9a-f]{64}$/,
      `${id} must use a versioned Syft SBOM generator pinned by digest`
    );
    assert.equal(
      inputs.sbom,
      sbomGenerator,
      `${id} must use the same SBOM generator as ${builds[0].id}`
    );
    assert.equal(inputs.provenance, "mode=max", `${id} must enable max provenance`);
    assert.match(inputs.outputs, /(?:^|,)push-by-digest=true(?:,|$)/, id);
  }
});

test("merge creates version tags from digest indexes and promotes those indexes to latest", () => {
  for (const [registry, image] of [
    ["Docker Hub", "${IMAGE_NAME}"],
    ["GHCR", "${GHCR_IMAGE_NAME}"],
  ]) {
    const version = jobs.merge.steps.find(
      (step) => step.name === `Create ${registry} version manifests`
    );
    assert.ok(version, `missing version manifest step for ${registry}`);
    assert.match(version.run, /refs\+=\("\$\{image\}@sha256:\$\(basename "\$digest_file"\)"\)/);
    assert.match(
      version.run,
      /^\s*docker buildx imagetools create -t "\$\{image\}:\$\{VERSION\}\$\{suffix\}" "\$\{refs\[@\]\}"/m
    );

    const latest = jobs.merge.steps.find((step) => step.name === `Promote ${registry} latest tags`);
    assert.ok(latest, `missing latest promotion step for ${registry}`);
    const command = `docker buildx imagetools create -t "${image}:latest\${suffix}" "${image}:\${VERSION}\${suffix}"`;
    assert.ok(
      latest.run.split("\n").some((line) => line.trim() === command),
      registry
    );
  }
});

test("the multi-arch validator ignores both attestation manifests and rejects duplicate amd64", () => {
  const amd64 = { platform: { os: "linux", architecture: "amd64" } };
  const arm64 = { platform: { os: "linux", architecture: "arm64" } };
  const attestation = { platform: { os: "unknown", architecture: "unknown" } };

  assert.equal(
    isCompleteMultiArchManifest({ manifests: [amd64, attestation, arm64, attestation] }),
    true
  );
  assert.equal(
    isCompleteMultiArchManifest({ manifests: [amd64, attestation, amd64, attestation] }),
    false
  );
});

test("Trivy still blocks on findings for each published image variant", () => {
  const scan = jobs["scan-variants"];
  assert.deepEqual(scan.strategy.matrix.variant, ["base", "web", "bun", "web-bun"]);
  const gate = scan.steps.find(
    (step) =>
      step.uses?.startsWith("aquasecurity/trivy-action@") && step.with?.["exit-code"] === "1"
  );
  assert.ok(gate, "missing blocking Trivy gate");
  assert.equal(gate["continue-on-error"], undefined);
  assert.equal(scan["continue-on-error"], undefined);
});
