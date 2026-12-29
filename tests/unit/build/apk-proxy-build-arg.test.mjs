import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

// Contract for the optional APK_PROXY build-arg:
// - Declared with an empty default in runtime-os and runner-cli-core, and inherited by the
//   stages built from them (runner-base, runner-cli) — opt-in, unset = direct downloads,
//   exactly the pre-existing behaviour.
// - Only ever consumed through a guarded, step-scoped export
//   (`[ -n "${APK_PROXY:-}" ] && export http_proxy=... https_proxy=...`), never as a
//   global ENV, so no Node-based RUN (the npm install steps) ever sees a proxy env.
// - The runner-web fonts/chromium step stays un-proxied: that RUN also downloads
//   Chromium from Playwright's CDN, and proxying that download would be a separate,
//   undeclared behaviour change.

const read = (rel) => readFileSync(new URL(`../../../${rel}`, import.meta.url), "utf8");

const dockerfile = read("Dockerfile");

test("APK_PROXY is declared with an empty default (opt-in) in runtime-os and runner-cli-core", () => {
  const declarations = [...dockerfile.matchAll(/^ARG APK_PROXY=$/gm)];
  assert.ok(
    declarations.length === 2,
    `expected "ARG APK_PROXY=" in runtime-os and runner-cli-core, found ${declarations.length}`
  );
});

test("every APK_PROXY read is a guarded, step-scoped export inside a RUN", () => {
  const lines = dockerfile.split("\n");
  for (const [i, line] of lines.entries()) {
    if (line.startsWith("#")) continue;
    if (line.includes("APK_PROXY") && !/^ARG APK_PROXY=$/.test(line.trim())) {
      assert.match(
        line,
        /\$\{APK_PROXY:-\}/,
        `line ${i + 1}: APK_PROXY may only be read through the guarded \${APK_PROXY:-} form`
      );
    }
  }
  const exportLines = lines.filter((line) => line.includes('export http_proxy="$APK_PROXY"'));
  assert.ok(
    exportLines.length === 4,
    `expected the export in exactly the 4 pure-apk RUNs (runtime-os, runner-base ffmpeg, runner-cli-core, runner-cli), found ${exportLines.length}`
  );
  for (const line of exportLines) {
    assert.ok(
      line.includes('[ -n "${APK_PROXY:-}" ]'),
      "the export must be guarded so an unset APK_PROXY leaves the RUN unchanged"
    );
  }
});

test("the optional ffmpeg step exports APK_PROXY before it installs the package", () => {
  const start = dockerfile.indexOf('RUN if [ "$OMNIROUTE_INSTALL_FFMPEG" = "1" ]');
  assert.ok(start !== -1, "sanity: ffmpeg step found");
  const runBody = dockerfile.slice(start, dockerfile.indexOf("\n\n", start));
  const exportAt = runBody.indexOf('export http_proxy="$APK_PROXY" https_proxy="$APK_PROXY"');
  assert.ok(exportAt !== -1, "the ffmpeg step must use the proxy");
  assert.ok(runBody.indexOf("apk add --no-cache ffmpeg") > exportAt);
});

test("the Dockerfile warns that the APK_PROXY value stays in the image history", () => {
  assert.match(
    dockerfile,
    /^# The value stays in the image history, so the address must not contain a user name or password\.\nARG APK_PROXY=$/m
  );
});

test("APK_PROXY never leaks as a global ENV in any stage", () => {
  assert.doesNotMatch(dockerfile, /^ENV [^\n]*APK_PROXY/m);
  assert.doesNotMatch(dockerfile, /^ENV (https?_proxy|no_proxy)=/gim);
});

test("the runner-web fonts/chromium step is not proxied", () => {
  const start = dockerfile.indexOf("fontconfig font-liberation");
  assert.ok(start !== -1, "sanity: runner-web fonts step found");
  const runStart = dockerfile.lastIndexOf("RUN ", start);
  const runBody = dockerfile.slice(runStart, dockerfile.indexOf("\n\n", start));
  assert.ok(runBody.includes("apk add"), "sanity: fonts RUN body found");
  assert.ok(runBody.includes("playwright"), "sanity: chromium download in the same RUN");
  assert.ok(
    !runBody.includes("APK_PROXY"),
    "the fonts+chromium RUN must stay un-proxied (Playwright CDN download is out of scope)"
  );
});
