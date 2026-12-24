/**
 * Trust checks between the Electron main process and its renderers.
 *
 * - navigationDecision keeps the dashboard window on the app origin.
 * - isTrustedAppSender admits IPC only from a top-level frame on the app origin.
 * - isSenderWindow admits IPC only from one given window (the remote-server prompt).
 */

/** The origin of an http(s) URL, or null for anything else (file:, data:, malformed, …). */
function httpOrigin(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:" ? url.origin : null;
  } catch {
    return null;
  }
}

function isAppOrigin(url, appUrl) {
  const origin = httpOrigin(url);
  return origin !== null && origin === httpOrigin(appUrl);
}

/**
 * "allow" for the app origin, "external" for another http(s) origin (open it in the system
 * browser), "block" for any other scheme or a malformed URL.
 */
function navigationDecision(url, appUrl) {
  if (isAppOrigin(url, appUrl)) return "allow";
  return httpOrigin(url) === null ? "block" : "external";
}

/** True when an IPC event comes from a top-level frame on the app origin. */
function isTrustedAppSender(event, appUrl) {
  const frame = event?.senderFrame;
  if (!frame || frame.parent) return false;
  return isAppOrigin(frame.url, appUrl);
}

/** True when an IPC event comes from the given window's own web contents. */
function isSenderWindow(event, window) {
  if (!event || !window) return false;
  if (typeof window.isDestroyed === "function" && window.isDestroyed()) return false;
  return event.sender === window.webContents;
}

module.exports = {
  httpOrigin,
  isAppOrigin,
  navigationDecision,
  isTrustedAppSender,
  isSenderWindow,
};
