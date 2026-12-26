import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { buildTar, buildTarGz } from "../helpers/tarGzFixture.ts";
import {
  extractTarGzSafely,
  extractZipSafely,
  validateArchiveMembers,
  validateExtractedTree,
} from "../../src/lib/versionManager/archiveSafety.ts";

function makeTempDir(prefix: string): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function paxRecord(key: string, value: string): string {
  const payload = ` ${key}=${value}\n`;
  const payloadBytes = Buffer.byteLength(payload);
  let total = payloadBytes + 1;
  while (String(total).length + payloadBytes !== total) {
    total = String(total).length + payloadBytes;
  }
  return `${total}${payload}`;
}

test("validateArchiveMembers accepts ordinary nested release members", () => {
  const dest = makeTempDir("omni-archive-safe-");
  try {
    assert.doesNotThrow(() =>
      validateArchiveMembers(
        [
          { name: "sing-box-1.14.1-linux-amd64" },
          { name: "sing-box-1.14.1-linux-amd64/sing-box" },
          { name: "sing-box-1.14.1-linux-amd64/LICENSE" },
        ],
        dest,
        "/tmp/release.tar.gz"
      )
    );
  } finally {
    fs.rmSync(dest, { recursive: true, force: true });
  }
});

test("validateArchiveMembers rejects members that escape the extraction directory (#23705)", () => {
  const dest = makeTempDir("omni-archive-slip-");
  try {
    for (const name of [
      "../escaped.txt",
      "bin/../../escaped.txt",
      "bin/../escaped.txt",
      "/etc/passwd",
      "C:/Windows/System32/evil.dll",
      "C:escaped.txt",
      "..\\..\\escaped.txt",
    ]) {
      assert.throws(
        () => validateArchiveMembers([{ name }], dest, "/tmp/release.tar.gz"),
        /Unsafe archive member .*/,
        `member ${JSON.stringify(name)} must be rejected`
      );
    }
  } finally {
    fs.rmSync(dest, { recursive: true, force: true });
  }
});

test("validateArchiveMembers rejects every symlink and hardlink entry (#23705)", () => {
  const dest = makeTempDir("omni-archive-link-");
  try {
    assert.throws(
      () =>
        validateArchiveMembers(
          [{ name: "bin/tool", linkType: "symlink", linkName: "bin/real-tool" }],
          dest,
          "/tmp/release.tar.gz"
        ),
      /Unsafe archive link .* is not allowed in release archives/
    );
    assert.throws(
      () =>
        validateArchiveMembers(
          [{ name: "bin/tool", linkType: "hardlink", linkName: "bin/real-tool" }],
          dest,
          "/tmp/release.tar.gz"
        ),
      /Unsafe archive link .* is not allowed in release archives/
    );
  } finally {
    fs.rmSync(dest, { recursive: true, force: true });
  }
});

test("validateExtractedTree rejects and removes symlink chains after extraction (#23705)", async () => {
  const root = makeTempDir("omni-extracted-tree-chain-");
  const dest = path.join(root, "extract");
  fs.mkdirSync(path.join(dest, "sub"), { recursive: true });
  const outside = path.join(root, "outside-binary");
  fs.writeFileSync(outside, "outside");
  const firstLink = path.join(dest, "a");
  const chainLink = path.join(dest, "cli-proxy-api");
  fs.symlinkSync("sub/..", firstLink);
  fs.symlinkSync("a/../outside-binary", chainLink);
  try {
    await assert.rejects(
      () => validateExtractedTree(dest),
      /Unsafe archive symlink .* is not allowed in extracted releases/
    );
    assert.equal(fs.lstatSync(firstLink, { throwIfNoEntry: false }), undefined);
    assert.equal(fs.lstatSync(chainLink, { throwIfNoEntry: false }), undefined);
    assert.equal(fs.readFileSync(outside, "utf8"), "outside");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("extractTarGzSafely extracts a valid archive", async () => {
  const root = makeTempDir("omni-tar-valid-");
  const dest = path.join(root, "extract");
  fs.mkdirSync(dest);
  try {
    const archive = path.join(root, "release.tar.gz");
    fs.writeFileSync(
      archive,
      buildTarGz([
        { name: "bin", type: "5" },
        { name: "bin/tool", content: "real-binary" },
      ])
    );
    await extractTarGzSafely(archive, dest);
    assert.equal(fs.readFileSync(path.join(dest, "bin", "tool"), "utf8"), "real-binary");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("extractTarGzSafely rejects a traversal member before writing outside the destination (#23705)", async () => {
  const root = makeTempDir("omni-tar-slip-");
  const dest = path.join(root, "extract");
  fs.mkdirSync(dest);
  try {
    const archive = path.join(root, "release.tar.gz");
    fs.writeFileSync(archive, buildTarGz([{ name: "../escaped.txt", content: "escaped" }]));
    await assert.rejects(
      () => extractTarGzSafely(archive, dest),
      /Unsafe archive member .* escapes the extraction directory/
    );
    assert.equal(fs.existsSync(path.join(root, "escaped.txt")), false);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("extractTarGzSafely rejects symlink chains and hardlinks before extraction (#23705)", async () => {
  const root = makeTempDir("omni-tar-links-");
  const dest = path.join(root, "extract");
  fs.mkdirSync(dest);
  const outside = path.join(root, "outside-binary");
  fs.writeFileSync(outside, "outside");
  try {
    const chained = path.join(root, "chained.tar.gz");
    fs.writeFileSync(
      chained,
      buildTarGz([
        { name: "sub", type: "5" },
        { name: "a", type: "2", linkName: "sub/.." },
        { name: "cli-proxy-api", type: "2", linkName: "a/../outside-binary" },
      ])
    );
    await assert.rejects(
      () => extractTarGzSafely(chained, dest),
      /Unsafe archive entry type "2" .* is not allowed in release archives/
    );
    assert.equal(fs.existsSync(path.join(dest, "a")), false);
    assert.equal(fs.existsSync(path.join(dest, "cli-proxy-api")), false);

    const hardlink = path.join(root, "hardlink.tar.gz");
    fs.writeFileSync(
      hardlink,
      buildTarGz([
        { name: "dir", type: "5" },
        { name: "dir/file", content: "linked-content" },
        { name: "dir/hard", type: "1", linkName: "dir/file" },
      ])
    );
    await assert.rejects(
      () => extractTarGzSafely(hardlink, dest),
      /Unsafe archive entry type "1" .* is not allowed in release archives/
    );
    assert.equal(fs.existsSync(path.join(dest, "dir", "hard")), false);
    assert.equal(fs.readFileSync(outside, "utf8"), "outside");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("extractTarGzSafely ignores tar owner-name metadata and link targets (#23705)", async () => {
  const root = makeTempDir("omni-tar-owner-spoof-");
  const dest = path.join(root, "extract");
  fs.mkdirSync(dest);
  try {
    const archive = path.join(root, "release.tar.gz");
    fs.writeFileSync(
      archive,
      buildTarGz([
        {
          name: "a",
          type: "2",
          linkName: "../outside -> a -> ",
          uname: "a -> inside",
          gname: "a -> inside",
        },
      ])
    );
    await assert.rejects(() => extractTarGzSafely(archive, dest), /Unsafe archive entry type "2"/);
    assert.equal(fs.existsSync(path.join(dest, "a")), false);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("extractTarGzSafely rejects a PAX size override that could hide a traversal member (#23705)", async () => {
  const root = makeTempDir("omni-tar-pax-size-");
  const dest = path.join(root, "extract");
  fs.mkdirSync(dest);
  try {
    const hiddenHeader = buildTar([{ name: "../escaped.txt", content: "" }]).subarray(0, 512);
    // Visible file body: 2 real bytes, 510 padding bytes, then a hidden tar header.
    const body = Buffer.concat([Buffer.from("ok"), Buffer.alloc(510), hiddenHeader]);
    const archive = path.join(root, "release.tar.gz");
    fs.writeFileSync(
      archive,
      buildTarGz([
        { name: "PaxHeaders.0/visible.txt", type: "x", content: paxRecord("size", "2") },
        { name: "visible.txt", content: body },
      ])
    );
    await assert.rejects(
      () => extractTarGzSafely(archive, dest),
      /Unsafe archive PAX header key "size" .* is not allowed/
    );
    assert.equal(fs.existsSync(path.join(root, "escaped.txt")), false);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("extractTarGzSafely rejects PAX linkpath, global PAX and sparse headers (#23705)", async () => {
  const root = makeTempDir("omni-tar-pax-unsupported-");
  const dest = path.join(root, "extract");
  fs.mkdirSync(dest);
  try {
    const cases: Array<{
      name: string;
      entries: Parameters<typeof buildTarGz>[0];
      pattern: RegExp;
    }> = [
      {
        name: "linkpath",
        entries: [
          { name: "PaxHeaders.0/file", type: "x", content: paxRecord("linkpath", "../outside") },
          { name: "file", content: "x" },
        ],
        pattern: /Unsafe archive PAX header key "linkpath"/,
      },
      {
        name: "global-pax",
        entries: [{ name: "pax_global_header", type: "g", content: paxRecord("comment", "x") }],
        pattern: /Unsafe archive entry type "g"/,
      },
      {
        name: "sparse",
        entries: [{ name: "sparse-file", type: "S", content: "x" }],
        pattern: /Unsafe archive entry type "S"/,
      },
      {
        name: "longlink",
        entries: [{ name: "././@LongLink", type: "K", content: `${"k".repeat(120)}\0` }],
        pattern: /Unsafe archive entry type "K"/,
      },
    ];
    for (const testCase of cases) {
      const archive = path.join(root, `${testCase.name}.tar.gz`);
      fs.writeFileSync(archive, buildTarGz(testCase.entries));
      await assert.rejects(
        () => extractTarGzSafely(archive, dest),
        testCase.pattern,
        `${testCase.name} fixture must be rejected`
      );
    }
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("extractTarGzSafely supports PAX path and GNU long-name metadata (#23705)", async () => {
  const root = makeTempDir("omni-tar-longnames-");
  const dest = path.join(root, "extract");
  fs.mkdirSync(dest);
  try {
    const paxPath = `pax-dir/${"a".repeat(120)}/file.txt`;
    const paxArchive = path.join(root, "pax-path.tar.gz");
    fs.writeFileSync(
      paxArchive,
      buildTarGz([
        { name: "PaxHeaders.0/short", type: "x", content: paxRecord("path", paxPath) },
        { name: "short", content: "pax-content" },
      ])
    );
    await extractTarGzSafely(paxArchive, dest);
    assert.equal(fs.readFileSync(path.join(dest, paxPath), "utf8"), "pax-content");

    const gnuPath = `gnu-dir/${"b".repeat(120)}/file.txt`;
    const gnuArchive = path.join(root, "gnu-longname.tar.gz");
    fs.writeFileSync(
      gnuArchive,
      buildTarGz([
        { name: "././@LongLink", type: "L", content: `${gnuPath}\0` },
        { name: "short-gnu", content: "gnu-content" },
      ])
    );
    await extractTarGzSafely(gnuArchive, dest);
    assert.equal(fs.readFileSync(path.join(dest, gnuPath), "utf8"), "gnu-content");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test(
  "extractZipSafely decodes UTF-16LE PowerShell listings before validating members (#23705)",
  {
    skip: process.platform === "win32",
  },
  async () => {
    const root = makeTempDir("omni-zip-utf16-");
    const dest = path.join(root, "extract");
    fs.mkdirSync(dest);
    const fakePowerShellDir = path.join(root, "fake-powershell");
    fs.mkdirSync(fakePowerShellDir);
    fs.writeFileSync(
      path.join(fakePowerShellDir, "powershell"),
      "#!/usr/bin/env node\n" +
        'if (process.argv.some((arg) => arg.includes("OpenRead"))) {\n' +
        '  const bytes = Buffer.from("../escape.txt", "utf16le");\n' +
        "  process.stdout.write(Buffer.concat([Buffer.from([0xff, 0xfe]), bytes]));\n" +
        "  process.exit(0);\n" +
        "}\n" +
        "process.exit(1);\n"
    );
    fs.chmodSync(path.join(fakePowerShellDir, "powershell"), 0o755);
    const originalPath = process.env.PATH;
    process.env.PATH = `${fakePowerShellDir}:${originalPath || ""}`;
    try {
      const archive = path.join(root, "release.zip");
      fs.writeFileSync(archive, "not-a-real-zip");
      await assert.rejects(
        () => extractZipSafely(archive, dest, "win32"),
        /Unsafe archive member .* escapes the extraction directory/
      );
    } finally {
      process.env.PATH = originalPath;
      fs.rmSync(root, { recursive: true, force: true });
    }
  }
);

test(
  "extractZipSafely rejects traversal members before running the Windows extractor (#23705)",
  {
    skip: process.platform === "win32",
  },
  async () => {
    const root = makeTempDir("omni-zip-slip-");
    const dest = path.join(root, "extract");
    fs.mkdirSync(dest);
    const fakePowerShellDir = path.join(root, "fake-powershell");
    const marker = path.join(root, "expand-archive-ran");
    fs.mkdirSync(fakePowerShellDir);
    fs.writeFileSync(
      path.join(fakePowerShellDir, "powershell"),
      '#!/bin/sh\ncase "$*" in\n' +
        '  *OpenRead*) printf "%s\\n" "../escape.txt"; exit 0 ;;\n' +
        '  *Expand-Archive*) printf "ran" > "$OMNI_TEST_ZIP_MARKER"; exit 0 ;;\n' +
        "esac\nexit 1\n"
    );
    fs.chmodSync(path.join(fakePowerShellDir, "powershell"), 0o755);
    const originalPath = process.env.PATH;
    process.env.PATH = `${fakePowerShellDir}:${originalPath || ""}`;
    process.env.OMNI_TEST_ZIP_MARKER = marker;
    try {
      const archive = path.join(root, "release.zip");
      fs.writeFileSync(archive, "not-a-real-zip");
      await assert.rejects(
        () => extractZipSafely(archive, dest, "win32"),
        /Unsafe archive member .* escapes the extraction directory/
      );
      assert.equal(fs.existsSync(marker), false, "Expand-Archive must not run for unsafe members");
    } finally {
      process.env.PATH = originalPath;
      delete process.env.OMNI_TEST_ZIP_MARKER;
      fs.rmSync(root, { recursive: true, force: true });
    }
  }
);

test("extractTarGzSafely rejects an unreadable archive instead of leaking an unhandled stream error (#23705)", async () => {
  const root = makeTempDir("omni-tar-unreadable-");
  const dest = path.join(root, "extract");
  fs.mkdirSync(dest);
  try {
    await assert.rejects(
      () => extractTarGzSafely(path.join(root, "missing.tar.gz"), dest),
      /ENOENT/
    );
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test(
  "extractZipSafely removes links left by a failing extractor (#23705)",
  {
    skip: process.platform === "win32",
  },
  async () => {
    const root = makeTempDir("omni-zip-failing-extractor-");
    const dest = path.join(root, "extract");
    fs.mkdirSync(dest);
    const outside = path.join(root, "outside-binary");
    fs.writeFileSync(outside, "outside");
    const fakePowerShellDir = path.join(root, "fake-powershell");
    fs.mkdirSync(fakePowerShellDir);
    fs.writeFileSync(
      path.join(fakePowerShellDir, "powershell"),
      '#!/bin/sh\ncase "$*" in\n' +
        '  *OpenRead*) printf "%s\\n" "a" "cli-proxy-api"; exit 0 ;;\n' +
        "  *Expand-Archive*)\n" +
        '    mkdir -p "$OMNI_TEST_ZIP_DEST/sub"\n' +
        '    ln -s sub/.. "$OMNI_TEST_ZIP_DEST/a"\n' +
        '    ln -s a/../outside-binary "$OMNI_TEST_ZIP_DEST/cli-proxy-api"\n' +
        "    exit 81 ;;\n" +
        "esac\nexit 1\n"
    );
    fs.chmodSync(path.join(fakePowerShellDir, "powershell"), 0o755);
    const originalPath = process.env.PATH;
    process.env.PATH = `${fakePowerShellDir}:${originalPath || ""}`;
    process.env.OMNI_TEST_ZIP_DEST = dest;
    try {
      const archive = path.join(root, "release.zip");
      fs.writeFileSync(archive, "not-a-real-zip");
      await assert.rejects(() => extractZipSafely(archive, dest, "win32"), /Command failed/);
      assert.equal(fs.lstatSync(path.join(dest, "a"), { throwIfNoEntry: false }), undefined);
      assert.equal(
        fs.lstatSync(path.join(dest, "cli-proxy-api"), { throwIfNoEntry: false }),
        undefined
      );
      assert.equal(fs.readFileSync(outside, "utf8"), "outside");
    } finally {
      process.env.PATH = originalPath;
      delete process.env.OMNI_TEST_ZIP_DEST;
      fs.rmSync(root, { recursive: true, force: true });
    }
  }
);

test(
  "extractZipSafely removes symlinks produced by the extractor and rejects them (#23705)",
  {
    skip: process.platform === "win32",
  },
  async () => {
    const root = makeTempDir("omni-zip-chain-");
    const dest = path.join(root, "extract");
    fs.mkdirSync(dest);
    const outside = path.join(root, "outside-binary");
    fs.writeFileSync(outside, "outside");
    const fakePowerShellDir = path.join(root, "fake-powershell");
    fs.mkdirSync(fakePowerShellDir);
    fs.writeFileSync(
      path.join(fakePowerShellDir, "powershell"),
      '#!/bin/sh\ncase "$*" in\n' +
        '  *OpenRead*) printf "%s\\n" "a" "cli-proxy-api"; exit 0 ;;\n' +
        "  *Expand-Archive*)\n" +
        '    mkdir -p "$OMNI_TEST_ZIP_DEST/sub"\n' +
        '    ln -s sub/.. "$OMNI_TEST_ZIP_DEST/a"\n' +
        '    ln -s a/../outside-binary "$OMNI_TEST_ZIP_DEST/cli-proxy-api"\n' +
        "    exit 0 ;;\n" +
        "esac\nexit 1\n"
    );
    fs.chmodSync(path.join(fakePowerShellDir, "powershell"), 0o755);
    const originalPath = process.env.PATH;
    process.env.PATH = `${fakePowerShellDir}:${originalPath || ""}`;
    process.env.OMNI_TEST_ZIP_DEST = dest;
    try {
      const archive = path.join(root, "release.zip");
      fs.writeFileSync(archive, "not-a-real-zip");
      await assert.rejects(
        () => extractZipSafely(archive, dest, "win32"),
        /Unsafe archive symlink .* is not allowed in extracted releases/
      );
      assert.equal(fs.lstatSync(path.join(dest, "a"), { throwIfNoEntry: false }), undefined);
      assert.equal(
        fs.lstatSync(path.join(dest, "cli-proxy-api"), { throwIfNoEntry: false }),
        undefined
      );
      assert.equal(fs.readFileSync(outside, "utf8"), "outside");
    } finally {
      process.env.PATH = originalPath;
      delete process.env.OMNI_TEST_ZIP_DEST;
      fs.rmSync(root, { recursive: true, force: true });
    }
  }
);

async function withTarFixture(
  prefix: string,
  entries: Parameters<typeof buildTarGz>[0],
  run: (archive: string, dest: string) => Promise<void>
): Promise<void> {
  const root = makeTempDir(prefix);
  const dest = path.join(root, "extract");
  const archive = path.join(root, "release.tar.gz");
  fs.mkdirSync(dest);
  try {
    fs.writeFileSync(archive, buildTarGz(entries));
    await run(archive, dest);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

const METADATA_LIMIT = 64 * 1024;
const HEADER_LIMIT = 1_000;

for (const [label, header] of [
  [
    "GNU long-name",
    { name: "././@LongLink", type: "L", content: "tool".padEnd(METADATA_LIMIT + 1, "\0") },
  ],
  [
    "PAX",
    {
      name: "PaxHeaders.0/tool",
      type: "x",
      // The record adds 15 bytes around the value: one byte over the limit in total.
      content: paxRecord("comment", "c".repeat(METADATA_LIMIT - 14)),
    },
  ],
] as const) {
  test(`extractTarGzSafely rejects a ${label} header above 64 KiB`, async () => {
    const entries = [header, { name: "tool", content: "binary" }];
    await withTarFixture("omni-tar-metadata-limit-", entries, async (archive, dest) => {
      await assert.rejects(
        () => extractTarGzSafely(archive, dest),
        /Unsafe archive metadata header in release\.tar\.gz: \d+ bytes exceeds the 65536 byte limit/
      );
      assert.deepEqual(fs.readdirSync(dest), []);
    });
  });
}

test("extractTarGzSafely accepts a metadata header of exactly 64 KiB", async () => {
  const entries = [
    { name: "././@LongLink", type: "L" as const, content: "tool".padEnd(METADATA_LIMIT, "\0") },
    { name: "short", content: "binary" },
  ];
  await withTarFixture("omni-tar-metadata-edge-", entries, async (archive, dest) => {
    await extractTarGzSafely(archive, dest);
    assert.equal(fs.readFileSync(path.join(dest, "tool"), "utf8"), "binary");
  });
});

for (const [label, header] of [
  ["members", { name: "bin", type: "5" }],
  [
    "metadata headers",
    { name: "PaxHeaders.0/tool", type: "x", content: paxRecord("comment", "c") },
  ],
] as const) {
  test(`extractTarGzSafely rejects an archive with too many ${label}`, async () => {
    const entries = [...Array(HEADER_LIMIT).fill(header), { name: "tool", content: "binary" }];
    await withTarFixture("omni-tar-header-limit-", entries, async (archive, dest) => {
      await assert.rejects(
        () => extractTarGzSafely(archive, dest),
        /Unsafe archive release\.tar\.gz: more than 1000 tar headers/
      );
      assert.deepEqual(fs.readdirSync(dest), []);
    });
  });
}

test("extractTarGzSafely accepts an archive at the header limit", async () => {
  const entries = [
    ...Array(HEADER_LIMIT - 1).fill({ name: "bin", type: "5" }),
    { name: "bin/tool", content: "binary" },
  ];
  await withTarFixture("omni-tar-header-edge-", entries, async (archive, dest) => {
    await extractTarGzSafely(archive, dest);
    assert.equal(fs.readFileSync(path.join(dest, "bin", "tool"), "utf8"), "binary");
  });
});

const longName = (name: string) => ({
  name: "././@LongLink",
  type: "L" as const,
  content: `${name}\0`,
});
const paxPaths = (...names: string[]) => ({
  name: "PaxHeaders.0/tool",
  type: "x" as const,
  content: names.map((name) => paxRecord("path", name)).join(""),
});

for (const [label, entries] of [
  [
    "the ustar name behind a PAX path",
    [paxPaths("tool"), { name: "../escaped.txt", content: "x" }],
  ],
  [
    "the ustar name behind a GNU long name",
    [longName("tool"), { name: "/escaped.txt", content: "x" }],
  ],
  [
    "a GNU long name behind a PAX path",
    [longName("../escaped.txt"), paxPaths("tool"), { name: "tool", content: "x" }],
  ],
  [
    "the first of two PAX paths",
    [paxPaths("../escaped.txt"), paxPaths("tool"), { name: "tool", content: "x" }],
  ],
  [
    "the ustar name without a prefix that old formats ignore",
    [{ name: "/escaped.txt", prefix: "safe", magic: "ustar  \0", content: "x" }],
  ],
  [
    "the first of two GNU long names",
    [longName("../escaped.txt"), longName("tool"), { name: "tool", content: "x" }],
  ],
] as const) {
  test(`extractTarGzSafely validates ${label}`, async () => {
    await withTarFixture("omni-tar-every-name-", entries, async (archive, dest) => {
      await assert.rejects(
        () => extractTarGzSafely(archive, dest),
        /Unsafe archive member "(\.\.)?\/escaped\.txt" .* escapes the extraction directory/
      );
      assert.deepEqual(fs.readdirSync(dest), []);
    });
  });
}

test("extractTarGzSafely rejects a PAX header that repeats a key", async () => {
  const entries = [paxPaths("../escaped.txt", "tool"), { name: "tool", content: "x" }];
  await withTarFixture("omni-tar-pax-repeat-", entries, async (archive, dest) => {
    await assert.rejects(
      () => extractTarGzSafely(archive, dest),
      /Unsafe archive PAX header repeats key "path" in release\.tar\.gz/
    );
    assert.deepEqual(fs.readdirSync(dest), []);
  });
});

for (const [label, header] of [
  ["a directory", { name: "dir/", type: "5", size: 1024 }],
  ["a file named like a directory", { name: "dir/", size: 1024 }],
] as const) {
  test(`extractTarGzSafely rejects ${label} that declares data`, async () => {
    // The 1024 bytes are the header and the body of the entry that follows.
    const entries = [header, { name: "hidden.txt", content: "x" }];
    await withTarFixture("omni-tar-directory-data-", entries, async (archive, dest) => {
      await assert.rejects(
        () => extractTarGzSafely(archive, dest),
        /Unsafe archive directory "dir\/" in release\.tar\.gz declares data/
      );
      assert.deepEqual(fs.readdirSync(dest), []);
    });
  });
}

for (const [label, header] of [
  ["PAX", { name: "hidden.txt", type: "\u00f8", content: paxRecord("path", "tool") }],
  ["GNU long-name", { name: "hidden.txt", type: "\u00cc", content: "tool\0" }],
] as const) {
  test(`extractTarGzSafely does not take a high-bit type for a ${label} header`, async () => {
    const entries = [header, { name: "tool", content: "x" }];
    await withTarFixture("omni-tar-high-bit-", entries, async (archive, dest) => {
      await assert.rejects(
        () => extractTarGzSafely(archive, dest),
        /Unsafe archive entry type "[\u00f8\u00cc]" in release\.tar\.gz is not allowed/
      );
      assert.deepEqual(fs.readdirSync(dest), []);
    });
  });
}

test("extractTarGzSafely accepts a name split between the ustar prefix and name", async () => {
  const entries = [{ name: "tool", prefix: "bin/linux", content: "binary" }];
  await withTarFixture("omni-tar-prefix-", entries, async (archive, dest) => {
    await extractTarGzSafely(archive, dest);
    assert.equal(fs.readFileSync(path.join(dest, "bin", "linux", "tool"), "utf8"), "binary");
  });
});

test("extractTarGzSafely accepts a blank ustar name when a PAX path names the member", async () => {
  const entries = [paxPaths("tool-é"), { name: "", content: "binary" }];
  await withTarFixture("omni-tar-blank-name-", entries, async (archive, dest) => {
    await extractTarGzSafely(archive, dest);
    assert.equal(fs.readFileSync(path.join(dest, "tool-é"), "utf8"), "binary");
  });
});
