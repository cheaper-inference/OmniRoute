// Wolfi runtime base: the pinned wolfi-base digest only fixes the starting point. The runtime-os
// stage upgrades the base's own packages (glibc, openssl, ...) to the same index that its
// `apk add` reads at build time, so a fix published in Wolfi reaches the image before the next
// digest bump. Code scanning alerts #1454-#1487 sat on glibc 2.44-r25 and openssl 4.0.3-r8 that
// came from the pinned base, not from `apk add`. apko pins every base package in /etc/apk/world
// (openssl-4.0-libcrypto=4.0.3-r8) and `apk upgrade` honours those pins, so the stage drops them
// first; an upgrade without that step leaves the image unchanged.
//
// apk.cgr.dev refused every package download for about two minutes on 2026-12-09 (Publish to
// Docker Hub run 48321531517, both architectures; apk prints "Permission denied" for an HTTP 403)
// although the index had loaded. The same files downloaded fine before and after, so the stage
// retries the upgrade and the install a bounded number of times instead of failing the whole
// publish, and still fails the build when the last attempt fails.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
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

  test(`${file}: runtime-os unpins the apk world and upgrades the base before its first apk add`, () => {
    const body = stage(read(file), "runtime-os");
    const firstRun = body.search(/^RUN /m);
    const unpin = body.search(/\bsed -i 's\/\[=<>~\]\.\*\$\/\/' \/etc\/apk\/world\b/);
    const upgrade = body.search(/\bapk upgrade --no-cache\b/);
    const firstAdd = body.search(/\bapk add\b/);
    assert.equal(
      unpin,
      firstRun + 4,
      "the first RUN must start by dropping the version pins in /etc/apk/world"
    );
    assert.ok(upgrade > unpin, "apk upgrade must run after the pins are dropped");
    assert.ok(firstAdd > upgrade, "apk upgrade must run before the first apk add");
    // The pinned shape may carry one optional proxy export right before the retry loop: a
    // build-arg like APK_PROXY (unset by default) exported behind a `[ -n … ]` guard, so a
    // proxied build changes nothing about the unpin-first / upgrade-before-add / bounded-retry
    // contract. Stages without the export match without the group.
    assert.match(
      body,
      /^RUN sed -i '[^']+' \/etc\/apk\/world( && if \[ -n "\$\{[A-Z][A-Z_]*:-\}" \]; then export https?_proxy="\$\{?[A-Z][A-Z_]*\}?" https_proxy="\$\{?[A-Z][A-Z_]*\}?"; fi)? && for attempt in 1 2 3; do apk upgrade --no-cache && apk add --no-cache [^;&|]+ && break; if \[ "\$attempt" = 3 \]; then exit 1; fi; echo "[^"]*" >&2; sleep \d+; done && /m
    );
  });

  test(`${file}: runtime-os retries apk three times and fails the build on the last failure`, (t) => {
    const loop = /for attempt in 1 2 3; do .*?; done/.exec(stage(read(file), "runtime-os"))?.[0];
    assert.ok(loop, "runtime-os must wrap apk upgrade and apk add in a bounded retry loop");
    assert.match(loop, /\bsleep ([3-9]\d|[1-9]\d{2,})\b/, "wait at least 30 s between attempts");

    const directory = mkdtempSync(join(tmpdir(), "omniroute-apk-retry-"));
    t.after(() => rmSync(directory, { recursive: true, force: true }));
    const log = join(directory, "calls.log");
    const fake = (name, body) => {
      writeFileSync(join(directory, name), `#!/bin/sh\n${body}\n`);
      chmodSync(join(directory, name), 0o755);
    };
    // apk fails its first FAIL_TIMES calls; sleep only records that it was called.
    fake(
      "apk",
      'n=$(grep -c "^apk" "$CALL_LOG" 2>/dev/null); echo "apk $1" >> "$CALL_LOG"; [ "$n" -ge "$FAIL_TIMES" ]'
    );
    fake("sleep", 'echo "sleep $1" >> "$CALL_LOG"');
    const run = (failTimes) => {
      rmSync(log, { force: true });
      const result = spawnSync("/bin/sh", ["-c", loop], {
        encoding: "utf8",
        env: {
          PATH: `${directory}:${process.env.PATH}`,
          CALL_LOG: log,
          FAIL_TIMES: String(failTimes),
        },
      });
      const calls = readFileSync(log, "utf8").trim().split("\n");
      return { status: result.status, calls };
    };

    const recovered = run(2);
    assert.equal(recovered.status, 0);
    assert.deepEqual(
      recovered.calls.map((call) => call.split(" ")[0] + " " + call.split(" ")[1]),
      [
        "apk upgrade",
        "sleep " + /sleep (\d+)/.exec(loop)[1],
        "apk upgrade",
        "sleep " + /sleep (\d+)/.exec(loop)[1],
        "apk upgrade",
        "apk add",
      ]
    );

    const exhausted = run(99);
    assert.equal(exhausted.status, 1);
    assert.deepEqual(
      exhausted.calls.filter((call) => call.startsWith("apk")),
      ["apk upgrade", "apk upgrade", "apk upgrade"]
    );
    assert.equal(exhausted.calls.filter((call) => call.startsWith("sleep")).length, 2);
    assert.ok(!exhausted.calls.at(-1).startsWith("sleep"), "no wait after the last attempt");
  });
}
