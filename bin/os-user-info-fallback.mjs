/**
 * os.userInfo() guard for restricted Windows execution environments (#23819).
 *
 * `uv_os_get_passwd` can fail with ENOMEM in automated command-execution
 * environments on Windows (agent runners, service contexts). os.userInfo()
 * has no fallback and throws a SystemError. os.homedir() is not a safe
 * substitute either: on Windows it prefers USERPROFILE (then
 * HOMEDRIVE/HOMEPATH), but with none of those set it performs the same
 * native lookup that just failed and throws too — so it needs the same
 * guarded read (safeHomeDir()). tsx's temporary-directory module calls
 * os.userInfo() unguarded at import time, so the `tsx/esm` registration in
 * bin/omniroute.mjs killed `omniroute --help` before any help text was
 * printed — while `--version` survived only because its fast path returns
 * before the tsx import.
 *
 * installOsUserInfoFallback() probes os.userInfo() once; only when the native
 * call actually fails does it replace os.userInfo with an env-var-backed
 * implementation, matching Node's UserInfo shape (including the
 * `{ encoding: "buffer" }` variant). When the probe succeeds, nothing is
 * touched — the real os.userInfo stays in place.
 */
import os from "node:os";
import { safeHomeDir } from "./cli/data-dir.mjs";

export function installOsUserInfoFallback() {
  try {
    const probe = os.userInfo();
    return { patched: false, username: probe.username };
  } catch {
    const originalUserInfo = os.userInfo;
    const username = process.env.USERNAME || process.env.USER || "node";
    const fallbackUserInfo = (options) => {
      if (options && options.encoding === "buffer") {
        return {
          username: Buffer.from(username),
          uid: -1,
          gid: -1,
          shell: null,
          homedir: Buffer.from(safeHomeDir()),
        };
      }
      return {
        username,
        uid: -1,
        gid: -1,
        shell: null,
        homedir: safeHomeDir(),
      };
    };
    os.userInfo = fallbackUserInfo;
    return { patched: true, originalUserInfo, username };
  }
}
