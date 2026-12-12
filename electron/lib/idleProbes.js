"use strict";

let sequence = 0;

// One request at a time per probe. A missing, late or mismatched answer is never evidence of idle.
function ask(target, channel, send, decode) {
  const seq = ++sequence;
  return new Promise((resolve) => {
    function finish(result) {
      clearTimeout(timeout);
      target.off(channel, receive);
      resolve(result);
    }
    function receive(...args) {
      const result = decode(seq, ...args);
      if (result !== null) finish(result);
    }
    const timeout = setTimeout(() => finish(false), 1500);
    target.on(channel, receive);
    try {
      send(seq, () => finish(false));
    } catch {
      finish(false);
    }
  });
}

function checkChild(child, port, readinessOnly = false) {
  if (!child?.connected || child.exitCode !== null || child.killed) return false;
  return ask(
    child,
    "message",
    (seq, failed) =>
      child.send({ type: "omniroute:idle-check", seq }, (error) => {
        if (error) failed();
      }),
    (seq, message) => {
      if (message?.type !== "omniroute:idle-state" || message.seq !== seq || message.port !== port)
        return null;
      // Include jobs shorter than the shell's one-second polling interval.
      return (
        readinessOnly ||
        (message.busy === false && Number.isFinite(message.quietMs) && message.quietMs >= 2000)
      );
    }
  );
}

function checkDashboard(ipcMain, webContents, trusted) {
  return ask(
    ipcMain,
    "idle-report",
    (seq) => webContents.send("idle-check", { seq }),
    (seq, event, report) => {
      if (!trusted(event) || report?.seq !== seq) return null;
      return report.busy === false;
    }
  );
}

module.exports = { checkChild, checkDashboard };
