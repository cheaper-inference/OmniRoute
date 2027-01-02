import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { buildTarGz } from "../helpers/tarGzFixture.ts";

const binaryManager = await import("../../src/lib/versionManager/binaryManager.ts");

function makeTempDir(prefix: string): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function releaseResponse(version: string, assetName: string): Response {
  return new Response(
    JSON.stringify({
      tag_name: `v${version}`,
      published_at: "2026-01-01T00:00:00Z",
      assets: [
        {
          name: assetName,
          browser_download_url: `https://example.test/${assetName}`,
          size: 1,
        },
      ],
    }),
    { status: 200, headers: { "content-type": "application/json" } }
  );
}

function checksumsResponse(assetName: string, body: string | Buffer): Response {
  const sha = crypto.createHash("sha256").update(body).digest("hex");
  return new Response(`${sha}  ${assetName}\n`, { status: 200 });
}

test("downloadRelease rejects a tar member escaping the version directory (#23705)", async () => {
  const root = makeTempDir("omni-binary-tar-slip-");
  const binDir = path.join(root, "bin");
  fs.mkdirSync(binDir, { recursive: true });
  const outside = path.join(root, "outside");
  fs.writeFileSync(outside, "outside", { mode: 0o644 });
  const version = "9.9.7";
  const archive = buildTarGz([
    { name: "cli-proxy-api", type: "2", linkName: "../../outside" },
    { name: "README.md", content: "release" },
  ]);
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: string | URL | Request) => {
    const url = String(input);
    if (url.includes("/releases/tags/")) {
      return releaseResponse(version, `CLIProxyAPI_${version}_linux_amd64.tar.gz`);
    }
    if (url.endsWith("checksums.txt")) {
      return checksumsResponse(`CLIProxyAPI_${version}_linux_amd64.tar.gz`, archive);
    }
    return new Response(archive, { status: 200 });
  }) as typeof fetch;

  try {
    await assert.rejects(
      () =>
        binaryManager.downloadRelease(version, binDir, undefined, {
          platform: "linux",
          arch: "amd64",
        }),
      /Unsafe archive entry type "2" .* is not allowed in release archives/
    );
    assert.equal(fs.statSync(outside).mode & 0o777, 0o644, "outside file must not be chmodded");
    assert.equal(
      fs.existsSync(path.join(binDir, `cliproxyapi-${version}`, "cli-proxy-api")),
      false,
      "escaping symlink must not be left in the version directory"
    );
  } finally {
    globalThis.fetch = originalFetch;
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("downloadRelease keeps an installed version and removes staging files when validation fails (#23705)", async () => {
  const root = makeTempDir("omni-binary-staging-");
  const binDir = path.join(root, "bin");
  const version = "9.9.6";
  const versionDir = path.join(binDir, `cliproxyapi-${version}`);
  fs.mkdirSync(versionDir, { recursive: true });
  fs.writeFileSync(path.join(versionDir, "cli-proxy-api"), "installed-binary");
  const archive = buildTarGz([{ name: "../escaped.txt", content: "escaped" }]);
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: string | URL | Request) => {
    const url = String(input);
    if (url.includes("/releases/tags/")) {
      return releaseResponse(version, `CLIProxyAPI_${version}_linux_amd64.tar.gz`);
    }
    if (url.endsWith("checksums.txt")) {
      return checksumsResponse(`CLIProxyAPI_${version}_linux_amd64.tar.gz`, archive);
    }
    return new Response(archive, { status: 200 });
  }) as typeof fetch;

  try {
    await assert.rejects(
      () =>
        binaryManager.downloadRelease(version, binDir, undefined, {
          platform: "linux",
          arch: "amd64",
        }),
      /Unsafe archive member .* escapes the extraction directory/
    );
    assert.equal(
      fs.readFileSync(path.join(versionDir, "cli-proxy-api"), "utf8"),
      "installed-binary",
      "an already installed copy must survive a rejected download"
    );
    assert.deepEqual(
      fs.readdirSync(binDir),
      [`cliproxyapi-${version}`],
      "staging and backup directories must be cleaned up"
    );
    assert.equal(fs.existsSync(path.join(binDir, "escaped.txt")), false);
  } finally {
    globalThis.fetch = originalFetch;
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test(
  "downloadRelease rejects Windows zip members escaping the version directory (#23705)",
  {
    skip: process.platform === "win32",
  },
  async () => {
    const root = makeTempDir("omni-binary-zip-slip-");
    const binDir = path.join(root, "bin");
    fs.mkdirSync(binDir, { recursive: true });
    const version = "9.9.8";
    const versionDir = path.join(binDir, `cliproxyapi-${version}`);
    const fakePowerShellDir = path.join(root, "fake-powershell");
    const marker = path.join(root, "expand-archive-ran");
    fs.mkdirSync(fakePowerShellDir);
    fs.writeFileSync(
      path.join(fakePowerShellDir, "powershell"),
      '#!/bin/sh\ncase "$*" in\n' +
        '  *OpenRead*) printf "%s\\n" "../escape.txt"; exit 0 ;;\n' +
        "  *Expand-Archive*)\n" +
        '    mkdir -p "$OMNI_TEST_ZIP_DEST"\n' +
        '    printf "installed-binary" > "$OMNI_TEST_ZIP_DEST/cli-proxy-api"\n' +
        '    printf "ran" > "$OMNI_TEST_ZIP_MARKER"\n' +
        "    exit 0 ;;\n" +
        "esac\nexit 1\n"
    );
    fs.chmodSync(path.join(fakePowerShellDir, "powershell"), 0o755);
    const originalPath = process.env.PATH;
    const originalFetch = globalThis.fetch;
    process.env.PATH = `${fakePowerShellDir}:${originalPath || ""}`;
    process.env.OMNI_TEST_ZIP_MARKER = marker;
    process.env.OMNI_TEST_ZIP_DEST = versionDir;
    globalThis.fetch = (async (input: string | URL | Request) => {
      const url = String(input);
      if (url.includes("/releases/tags/")) {
        return releaseResponse(version, `CLIProxyAPI_${version}_windows_amd64.zip`);
      }
      if (url.endsWith("checksums.txt")) {
        return checksumsResponse(`CLIProxyAPI_${version}_windows_amd64.zip`, "zip");
      }
      return new Response("zip", { status: 200 });
    }) as typeof fetch;

    try {
      await assert.rejects(
        () =>
          binaryManager.downloadRelease(version, binDir, undefined, {
            platform: "windows",
            arch: "amd64",
          }),
        /Unsafe archive member .* escapes the extraction directory/
      );
      assert.equal(fs.existsSync(marker), false, "Expand-Archive must not run for unsafe members");
    } finally {
      globalThis.fetch = originalFetch;
      process.env.PATH = originalPath;
      delete process.env.OMNI_TEST_ZIP_MARKER;
      delete process.env.OMNI_TEST_ZIP_DEST;
      fs.rmSync(root, { recursive: true, force: true });
    }
  }
);
