import { describe, it } from "node:test";
import assert from "node:assert/strict";
import os from "node:os";
import { installOsUserInfoFallback } from "../../bin/os-user-info-fallback.mjs";

describe("bin/os-user-info-fallback.mjs", () => {
  it("does not patch os.userInfo when the native call works", () => {
    const originalUserInfo = os.userInfo;
    const result = installOsUserInfoFallback();

    if (result.patched) {
      // This environment already fails the native probe (#23819); the
      // fallback must still expose the real function it replaced.
      assert.equal(typeof result.originalUserInfo, "function");
    } else {
      assert.equal(os.userInfo, originalUserInfo);
      assert.equal(typeof result.username, "string");
      assert.ok(result.username.length > 0);
    }
  });

  it("installs an env-backed os.userInfo only when the native call throws", () => {
    const originalUserInfo = os.userInfo;
    try {
      os.userInfo = () => {
        throw new Error(
          "A system error occurred: uv_os_get_passwd returned ENOMEM (not enough memory)"
        );
      };

      const result = installOsUserInfoFallback();

      assert.equal(result.patched, true, "the throwing probe must trigger the fallback");
      assert.equal(
        typeof result.originalUserInfo,
        "function",
        "the original throwing function is preserved"
      );

      const patched = os.userInfo();
      const expected = process.env.USERNAME || process.env.USER || "node";
      assert.equal(patched.username, expected);
      assert.equal(patched.uid, -1);
      assert.equal(patched.gid, -1);
      assert.equal(patched.shell, null);
      assert.equal(patched.homedir, os.homedir());

      const buffered = os.userInfo({ encoding: "buffer" });
      assert.ok(Buffer.isBuffer(buffered.username));
      assert.equal(buffered.username.toString("utf8"), expected);
      assert.ok(Buffer.isBuffer(buffered.homedir));
      assert.equal(buffered.homedir.toString("utf8"), os.homedir());
    } finally {
      os.userInfo = originalUserInfo;
    }
  });

  it("still returns a homedir when os.homedir throws too", () => {
    const originalUserInfo = os.userInfo;
    const originalHomedir = os.homedir;
    const originalHome = process.env.HOME;
    const throwEnomem = () => {
      throw new Error("uv_os_get_passwd ENOMEM");
    };
    try {
      process.env.HOME = "/home/from-env";
      os.userInfo = throwEnomem;
      os.homedir = throwEnomem;
      assert.equal(installOsUserInfoFallback().patched, true);

      assert.equal(os.userInfo().homedir, "/home/from-env");
      const buffered = os.userInfo({ encoding: "buffer" });
      assert.equal(buffered.homedir.toString("utf8"), "/home/from-env");
    } finally {
      if (originalHome === undefined) delete process.env.HOME;
      else process.env.HOME = originalHome;
      os.homedir = originalHomedir;
      os.userInfo = originalUserInfo;
    }
  });

  it("prefers USERNAME over USER, then falls back to 'node'", () => {
    const originalUserInfo = os.userInfo;
    const originalUsername = process.env.USERNAME;
    const originalUser = process.env.USER;
    try {
      const throwEnomem = () => {
        throw new Error("uv_os_get_passwd ENOMEM");
      };

      process.env.USERNAME = "winuser";
      process.env.USER = "unixuser";
      os.userInfo = throwEnomem;
      assert.equal(installOsUserInfoFallback().username, "winuser");

      delete process.env.USERNAME;
      // The previous install replaced the throwing stub with the working
      // fallback, so restore the stub to exercise the fallback branch again.
      os.userInfo = throwEnomem;
      assert.equal(installOsUserInfoFallback().username, "unixuser");

      delete process.env.USER;
      os.userInfo = throwEnomem;
      assert.equal(installOsUserInfoFallback().username, "node");
    } finally {
      if (originalUsername === undefined) delete process.env.USERNAME;
      else process.env.USERNAME = originalUsername;
      if (originalUser === undefined) delete process.env.USER;
      else process.env.USER = originalUser;
      os.userInfo = originalUserInfo;
    }
  });
});
