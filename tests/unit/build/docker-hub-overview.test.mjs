import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";

import { load } from "js-yaml";

const root = new URL("../../../", import.meta.url);
const overviewPath = "./deploy/dockerhub/README.md";
const overviewFile = new URL(overviewPath, root);
const workflowFile = new URL(".github/workflows/docker-publish.yml", root);
const merge = load(readFileSync(workflowFile, "utf8")).jobs.merge;

test("Docker Hub description uses the dedicated overview", () => {
  const description = merge.steps.find((step) => step.name === "Update Docker Hub description");

  assert.ok(description, "Docker Hub description step must exist");
  assert.equal(description.with["readme-filepath"], overviewPath);
});

test("Docker Hub overview is nonempty and fits the 25,000-byte limit", () => {
  const overview = readFileSync(overviewFile, "utf8");

  assert.ok(overview.trim(), "Docker Hub overview must have content");
  assert.ok(
    Buffer.byteLength(overview, "utf8") <= 25_000,
    "Docker Hub overview exceeds 25,000 bytes"
  );
});

test("Docker run and pull examples use the organization image", () => {
  const overview = readFileSync(overviewFile, "utf8");
  const commands = overview.replace(/\\\r?\n/g, " ").match(/^\s*docker (?:run|pull)\b[^\r\n]*/gm);

  assert.ok(commands, "Docker Hub overview must show how to run the image");
  for (const command of commands) {
    const imageReferences = command.matchAll(/\s([\w.-]+(?::\d+)?(?:\/[\w.-]+)+)(?=[:@\s]|$)/g);
    const repositories = Array.from(imageReferences, ([, repository]) => repository);
    assert.deepEqual(repositories, ["cheaperinference/omniroute"], command.trim());
  }
});

test("GitHub file links in the Docker Hub overview point to existing files", () => {
  const overview = readFileSync(overviewFile, "utf8");
  const links = Array.from(
    overview.matchAll(
      /https:\/\/github\.com\/cheaper-inference\/OmniRoute\/blob\/[^/\s]+\/([^\s)#?]+)/g
    )
  );

  assert.ok(links.length > 0, "Docker Hub overview must link to repository files");
  for (const [link, file] of links) {
    assert.ok(statSync(new URL(file, root), { throwIfNoEntry: false })?.isFile(), link);
  }
});

test("CycloneDX SBOM step disables release uploads and remains advisory", () => {
  const sbom = merge.steps.find(
    (step) => step.name === "Generate CycloneDX SBOM (image, advisory)"
  );

  assert.ok(sbom, "CycloneDX SBOM step must exist");
  assert.ok([false, "false"].includes(sbom.with["upload-release-assets"]));
  assert.equal(sbom["continue-on-error"], true);
});

test("Docker merge job cannot write to release contents", () => {
  assert.notEqual(merge.permissions?.contents, "write");
  assert.notEqual(merge.permissions, "write-all");
});
