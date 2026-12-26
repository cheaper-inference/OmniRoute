import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// #21229: the runner-web image installs Chromium through `playwright install chromium`, which
// lands under PLAYWRIGHT_BROWSERS_PATH. detectChromeExecutable only looked at CHROME_PATH,
// CHROMIUM_PATH and hard-coded system paths, so the ChatGPT Web (Codex) executor reported
// "no supported Chrome or Chromium found" on an image that has a perfectly good browser.

const { pickPlaywrightChromium, detectChromeExecutable } =
  await import("../../open-sse/executors/chatgpt-web-codex.ts");

/** Fake browser cache: dir -> children, and a set of existing file paths. */
function fakeBrowsers(dirs: Record<string, string[]>, files: string[]) {
  const existing = new Set(files);
  return {
    readdir: (dir: string) => {
      const entries = dirs[normalize(dir)];
      if (!entries) throw Object.assign(new Error("ENOENT"), { code: "ENOENT" });
      return entries;
    },
    exists: (candidate: string) => existing.has(normalize(candidate)),
  };
}

const normalize = (value: string) => value.replace(/\\/g, "/");

const ROOT = "/ms-playwright";

test("no PLAYWRIGHT_BROWSERS_PATH means no Playwright candidate", () => {
  const deps = fakeBrowsers({}, []);
  assert.equal(pickPlaywrightChromium(undefined, deps), undefined);
  assert.equal(pickPlaywrightChromium("", deps), undefined);
});

test("a missing/unreadable cache directory is not an error", () => {
  const deps = fakeBrowsers({}, []);
  assert.equal(pickPlaywrightChromium(ROOT, deps), undefined);
});

test("picks the newest revision's full Chromium build", () => {
  const deps = fakeBrowsers(
    { [ROOT]: ["chromium-1199", "chromium-1200", "chromium_headless_shell-1200", "ffmpeg-1"] },
    [`${ROOT}/chromium-1199/chrome-linux/chrome`, `${ROOT}/chromium-1200/chrome-linux64/chrome`]
  );
  assert.equal(
    normalize(pickPlaywrightChromium(ROOT, deps) ?? ""),
    `${ROOT}/chromium-1200/chrome-linux64/chrome`
  );
});

test("finds Chromium in the Playwright Linux arm64 layout", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "pw-browsers-arm64-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const binary = path.join(dir, "chromium-1200", "chrome-linux-arm64", "chrome");
  fs.mkdirSync(path.dirname(binary), { recursive: true });
  fs.writeFileSync(binary, "#!/bin/sh\n");

  const found = pickPlaywrightChromium(dir, { readdir: fs.readdirSync, exists: fs.existsSync });
  assert.equal(found, binary);
});

test("skips headless_shell-only installs, which lack the features the executor needs", () => {
  const deps = fakeBrowsers({ [ROOT]: ["chromium_headless_shell-1200"] }, [
    `${ROOT}/chromium_headless_shell-1200/chrome-linux/headless_shell`,
  ]);
  assert.equal(pickPlaywrightChromium(ROOT, deps), undefined);
});

test("falls back to an older revision when the newest has no binary", () => {
  const deps = fakeBrowsers({ [ROOT]: ["chromium-1200", "chromium-1199"] }, [
    `${ROOT}/chromium-1199/chrome-linux/chrome`,
  ]);
  assert.equal(
    normalize(pickPlaywrightChromium(ROOT, deps) ?? ""),
    `${ROOT}/chromium-1199/chrome-linux/chrome`
  );
});

test("supports the mac and windows layouts Playwright uses", () => {
  const macArm = fakeBrowsers({ [ROOT]: ["chromium-1200"] }, [
    `${ROOT}/chromium-1200/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`,
  ]);
  assert.equal(
    normalize(pickPlaywrightChromium(ROOT, macArm) ?? ""),
    `${ROOT}/chromium-1200/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`
  );
  const macIntel = fakeBrowsers({ [ROOT]: ["chromium-1200"] }, [
    `${ROOT}/chromium-1200/chrome-mac-x64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`,
  ]);
  assert.equal(
    normalize(pickPlaywrightChromium(ROOT, macIntel) ?? ""),
    `${ROOT}/chromium-1200/chrome-mac-x64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`
  );
  const legacyMac = fakeBrowsers({ [ROOT]: ["chromium-1200"] }, [
    `${ROOT}/chromium-1200/chrome-mac/Chromium.app/Contents/MacOS/Chromium`,
  ]);
  assert.equal(
    normalize(pickPlaywrightChromium(ROOT, legacyMac) ?? ""),
    `${ROOT}/chromium-1200/chrome-mac/Chromium.app/Contents/MacOS/Chromium`
  );
  const win = fakeBrowsers({ [ROOT]: ["chromium-1200"] }, [
    `${ROOT}/chromium-1200/chrome-win64/chrome.exe`,
  ]);
  assert.equal(
    normalize(pickPlaywrightChromium(ROOT, win) ?? ""),
    `${ROOT}/chromium-1200/chrome-win64/chrome.exe`
  );
});

test("detectChromeExecutable uses PLAYWRIGHT_BROWSERS_PATH before the system defaults", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "pw-browsers-21229-"));
  const binary = path.join(dir, "chromium-1200", "chrome-linux", "chrome");
  fs.mkdirSync(path.dirname(binary), { recursive: true });
  fs.writeFileSync(binary, "#!/bin/sh\n");
  const previous = {
    PLAYWRIGHT_BROWSERS_PATH: process.env.PLAYWRIGHT_BROWSERS_PATH,
    CHROME_PATH: process.env.CHROME_PATH,
    CHATGPT_WEB_CODEX_CHROME_PATH: process.env.CHATGPT_WEB_CODEX_CHROME_PATH,
  };
  try {
    process.env.PLAYWRIGHT_BROWSERS_PATH = dir;
    delete process.env.CHROME_PATH;
    delete process.env.CHATGPT_WEB_CODEX_CHROME_PATH;
    assert.equal(detectChromeExecutable(), binary);
  } finally {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
