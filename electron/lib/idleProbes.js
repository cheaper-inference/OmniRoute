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

function matchesDashboard(event, contents, serverUrl) {
  return (
    event.sender === contents &&
    event.senderFrame === contents.mainFrame &&
    event.senderFrame?.url.startsWith(serverUrl + "/")
  );
}

function checkDashboard(ipcMain, webContents, trusted, readinessOnly = false) {
  return ask(
    ipcMain,
    "idle-report",
    (seq) => webContents.send("idle-check", { seq }),
    (seq, event, report) => {
      if (!trusted(event) || report?.seq !== seq) return null;
      return report.busy === false || (readinessOnly && report.busy === true);
    }
  );
}

function waitForChildExit(child, forceStop, timeoutMs) {
  if (!child || child.exitCode !== null || child.signalCode !== null) return Promise.resolve(true);
  return new Promise((resolve) => {
    function finish(exited) {
      clearTimeout(timer);
      child.off("exit", exitedNormally);
      resolve(exited);
    }
    const exitedNormally = () => finish(true);
    let timer = setTimeout(() => {
      // Sending SIGKILL does not imply the executable has been released.
      timer = setTimeout(() => finish(false), timeoutMs);
      try {
        forceStop(child);
      } catch {
        // The exit notification may still arrive during the final grace period.
      }
    }, timeoutMs);
    child.once("exit", exitedNormally);
  });
}

module.exports = { checkChild, checkDashboard, matchesDashboard, waitForChildExit };
