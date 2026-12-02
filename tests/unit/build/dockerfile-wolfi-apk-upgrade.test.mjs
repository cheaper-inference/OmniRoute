// Wolfi runtime base: the pinned wolfi-base digest only fixes the starting point. The runtime-os
// stage upgrades the base's own packages (glibc, openssl, ...) to the same index that its
// `apk add` reads at build time, so a fix published in Wolfi reaches the image before the next
// digest bump. Code scanning alerts #1454-#1487 sat on glibc 2.44-r25 and openssl 4.0.3-r8 that
// came from the pinned base, not from `apk add`.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (rel) => readFileSync(new URL(`../../../${rel}`, import.meta.url), "utf8");

/** Instructions of one `FROM … AS <name>` stage, comments dropped, continuations joined. */
function stage(dockerfile, name) {
  const lines = dockerfile.split("\n");
  const start = lines.findIndex((line) => new RegExp(`^FROM \\S+ AS ${name}$`).test(line));
  assert.notEqual(start, -1, `stage ${name} not found`);
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((line) => /^FROM /.test(line));
  return (end === -1 ? rest : rest.slice(0, end))
    .filter((line) => !/^\s*#/.test(line))
    .join("\n")
    .replace(/\s*\\\n\s*/g, " ");
}

for (const file of ["Dockerfile", "Dockerfile.bun"]) {
  test(`${file}: runtime-os starts from a pinned wolfi-base digest`, () => {
    assert.match(
      read(file),
      /^FROM cgr\.dev\/chainguard\/wolfi-base:latest@sha256:[0-9a-f]{64} AS runtime-os$/m
    );
  });

  test(`${file}: runtime-os upgrades the base packages before its first apk add`, () => {
    const body = stage(read(file), "runtime-os");
    const upgrade = body.search(/^RUN apk upgrade --no-cache && apk add --no-cache /m);
    assert.notEqual(
      upgrade,
      -1,
      "the first RUN must be `apk upgrade --no-cache && apk add --no-cache …`"
    );
    const firstAdd = body.search(/\bapk add\b/);
    assert.ok(upgrade < firstAdd, "apk upgrade must run before the first apk add");
  });
}
