"use strict";

const http = require("node:http");

const HIGH_RISK_METHOD_RULES = [
  [/^\/api\/auth\/login\/?$/, ["POST"]],
  [/^\/api\/auth\/logout\/?$/, ["POST"]],
  // dast-smoke 2026-12-19: every /api/auth and /api/keys operation in the dast-smoke
  // include set must answer 405 (method-first) to an undeclared method like QUERY.
  // These paths had no rule, so the request fell through to the auth layer, which
  // answered 401/400 (Schemathesis ST204). Keep each rule's method list in sync with
  // the route's exported handlers; Next auto-implements HEAD from GET, so every rule
  // added here that lists GET also lists HEAD (head-response-guard.cjs preserves the
  // GET status/headers).
  [/^\/api\/auth\/csrf\/?$/, ["GET", "HEAD"]],
  [/^\/api\/auth\/status\/?$/, ["GET", "HEAD"]],
  [/^\/api\/auth\/mfa\/setup\/?$/, ["POST"]],
  [/^\/api\/auth\/mfa\/enable\/?$/, ["POST"]],
  [/^\/api\/auth\/mfa\/disable\/?$/, ["POST"]],
  [/^\/api\/auth\/mfa\/status\/?$/, ["GET", "HEAD"]],
  [/^\/api\/auth\/mfa\/verify\/?$/, ["POST"]],
  [/^\/api\/keys\/?$/, ["GET", "POST"]],
  // Must precede the generic /api/keys/{id} rule: "groups" and "import" are static segments, not key ids.
  [/^\/api\/keys\/groups\/?$/, ["GET", "HEAD", "POST"]],
  [/^\/api\/keys\/groups\/[^/]+\/?$/, ["GET", "HEAD", "PUT", "DELETE"]],
  [/^\/api\/keys\/groups\/[^/]+\/keys\/?$/, ["GET", "HEAD", "POST", "DELETE"]],
  [/^\/api\/keys\/groups\/[^/]+\/permissions\/?$/, ["GET", "HEAD", "POST", "DELETE"]],
  [/^\/api\/keys\/import\/?$/, ["POST"]],
  [/^\/api\/keys\/[^/]+\/?$/, ["GET", "PATCH", "DELETE"]],
  [/^\/api\/keys\/[^/]+\/devices\/?$/, ["GET"]],
  [/^\/api\/keys\/[^/]+\/access\/?$/, ["POST"]],
  [/^\/api\/keys\/[^/]+\/regenerate\/?$/, ["POST"]],
  [/^\/api\/keys\/[^/]+\/reveal\/?$/, ["GET", "HEAD"]],
  [/^\/api\/keys\/[^/]+\/self-service\/?$/, ["GET", "HEAD", "PUT"]],
  [/^\/api\/keys\/[^/]+\/template-policy\/?$/, ["GET", "HEAD"]],
  [/^\/api\/keys\/[^/]+\/usage-limits\/?$/, ["GET", "HEAD"]],
];

let installed = false;

function getPathname(req) {
  const rawUrl = typeof req?.url === "string" && req.url ? req.url : "/";
  try {
    return new URL(rawUrl, "http://localhost").pathname;
  } catch {
    return rawUrl.split("?")[0] || "/";
  }
}

function getAllowedMethods(pathname) {
  for (const [pattern, methods] of HIGH_RISK_METHOD_RULES) {
    if (pattern.test(pathname)) return methods;
  }
  return null;
}

function getAllowHeader(pathname) {
  const methods = getAllowedMethods(pathname);
  return methods ? methods.join(", ") : null;
}

// Methods undici/fetch cannot represent: Next's middleware adapter throws
// `TypeError: 'TRACE' HTTP method is unsupported.` while building the Request,
// which surfaces as an unhandled 500 on EVERY route (caught by the dast-smoke
// Schemathesis negative tests). Reject them up-front with a clean 405.
const UNSUPPORTED_METHODS = new Set(["TRACE", "TRACK", "CONNECT"]);

function maybeHandleDisallowedMethod(req, res) {
  const method = typeof req?.method === "string" ? req.method.toUpperCase() : "";
  const pathname = getPathname(req);
  if (UNSUPPORTED_METHODS.has(method)) {
    res.statusCode = 405;
    res.setHeader("Allow", getAllowHeader(pathname) || "GET, POST, OPTIONS");
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(
      JSON.stringify({
        error: {
          code: "METHOD_NOT_ALLOWED",
          message: `${method} is not allowed`,
        },
      })
    );
    return true;
  }
  const methods = getAllowedMethods(pathname);
  if (!methods || method === "OPTIONS" || methods.includes(method)) return false;

  res.statusCode = 405;
  res.setHeader("Allow", methods.join(", "));
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(
    JSON.stringify({
      error: {
        code: "METHOD_NOT_ALLOWED",
        message: `${method || "Method"} is not allowed`,
      },
    })
  );
  return true;
}

function wrapRequestListenerWithMethodGuard(listener) {
  return function methodGuardRequestHandler(req, res) {
    if (maybeHandleDisallowedMethod(req, res)) return;
    return listener.call(this, req, res);
  };
}

function installHttpMethodGuard() {
  if (installed) return;
  installed = true;

  const originalCreateServer = http.createServer.bind(http);
  http.createServer = function createServerWithMethodGuard(...args) {
    const lastFnIdx = args.map((arg) => typeof arg === "function").lastIndexOf(true);
    if (lastFnIdx >= 0) {
      args[lastFnIdx] = wrapRequestListenerWithMethodGuard(args[lastFnIdx]);
    }
    return originalCreateServer(...args);
  };
}

module.exports = {
  getAllowHeader,
  maybeHandleDisallowedMethod,
  wrapRequestListenerWithMethodGuard,
  installHttpMethodGuard,
};
