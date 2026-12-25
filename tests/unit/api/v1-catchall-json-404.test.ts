import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

import { CORS_HEADERS } from "../../../src/shared/utils/cors.ts";

/**
 * Regression: issue #6405 — unknown /v1/* routes returned HTML dashboard 404
 * instead of a JSON error. Phase 1 Go Routes replaces the legacy TS catch-all
 * `src/app/api/v1/[...omnirouteCatchAll]/route.ts` with the single Go
 * catch-all adapter `src/app/api/v1/[...path]/route.go` backed by
 * `internal/gateway/router.go`, preserving the OpenAI-compatible JSON
 * `not_found` / `unknown_route` contract, HEAD body suppression, and CORS
 * parity across every HTTP method.
 */

const repoRoot = process.cwd();
const legacyCatchAllPath = path.join(
  repoRoot,
  "src",
  "app",
  "api",
  "v1",
  "[...omnirouteCatchAll]",
  "route.ts"
);
const goRoutePath = path.join(repoRoot, "src", "app", "api", "v1", "[...path]", "route.go");
const goRouterPath = path.join(repoRoot, "internal", "gateway", "router.go");

test("v1 catchall cutover removes legacy TS catchall and ships thin Go adapter", () => {
  assert.equal(
    fs.existsSync(legacyCatchAllPath),
    false,
    "legacy [...omnirouteCatchAll]/route.ts must be removed to avoid ambiguous /api/v1/[...*] conflict"
  );
  assert.equal(fs.existsSync(goRoutePath), true, "src/app/api/v1/[...path]/route.go must exist");

  const routeGo = fs.readFileSync(goRoutePath, "utf8");
  assert.match(routeGo, /^\s*package\s+route\b/m);
  assert.match(routeGo, /\bconst\s+MaxDuration\s*=\s*300\b/);
  assert.match(routeGo, /"omniroute\/internal\/gateway"/);

  for (const method of ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD"] as const) {
    const methodRe = new RegExp(
      `func\\s+${method}\\s*\\(\\s*w\\s+http\\.ResponseWriter\\s*,\\s*r\\s+\\*http\\.Request\\s*\\)\\s*\\{[^{}]*?gateway\\.ServeV1\\s*\\(\\s*w\\s*,\\s*r\\s*,\\s*ParamValues\\s*\\(\\s*r\\s*,\\s*"path"\\s*\\)\\s*\\)`
    );
    assert.match(
      routeGo,
      methodRe,
      `route.go must export ${method} delegating via gateway.ServeV1(w, r, ParamValues(r, "path"))`
    );
  }
});

test("internal/gateway/router.go implements _go_health, JSON 404 fallback, HEAD suppression, and CORS parity", () => {
  assert.equal(fs.existsSync(goRouterPath), true, "internal/gateway/router.go must exist");

  const routerGo = fs.readFileSync(goRouterPath, "utf8");
  assert.match(routerGo, /^\s*package\s+gateway\b/m);
  assert.match(routerGo, /\bfunc\s+NormalizePath\s*\(/);
  assert.match(routerGo, /\bfunc\s+ServeV1\s*\(/);

  // _go_health contract
  assert.match(routerGo, /"_go_health"/);
  assert.match(routerGo, /Cache-Control[\s\S]*?no-store/);
  assert.match(routerGo, /Status:\s*"ok"/);
  assert.match(routerGo, /Runtime:\s*"go"/);

  // #6405 JSON 404 fallback + HEAD suppression
  assert.match(routerGo, /"not_found"/);
  assert.match(routerGo, /"unknown_route"/);
  assert.match(routerGo, /"Unknown API route: "/);
  assert.match(routerGo, /http\.MethodHead/);

  // CORS parity with src/shared/utils/cors.ts (origin echoing stays in src/proxy.ts)
  assert.ok(
    routerGo.includes(CORS_HEADERS["Access-Control-Allow-Methods"]),
    "router.go must match CORS_HEADERS Access-Control-Allow-Methods"
  );
  assert.ok(
    routerGo.includes(CORS_HEADERS["Access-Control-Allow-Headers"]),
    "router.go must match CORS_HEADERS Access-Control-Allow-Headers"
  );
  assert.equal(
    routerGo.includes("Access-Control-Allow-Origin"),
    false,
    "router.go must not hardcode Access-Control-Allow-Origin"
  );
});

test("next.config.mjs enables experimental.goRoutes and excludes Go build artifacts from tracing", async () => {
  const prevDisable = process.env.OMNIROUTE_DISABLE_GO_ROUTES;
  const prevTurbopack = process.env.OMNIROUTE_USE_TURBOPACK;
  delete process.env.OMNIROUTE_DISABLE_GO_ROUTES;
  delete process.env.OMNIROUTE_USE_TURBOPACK;
  try {
    const { default: nextConfig } = (await import(
      `${pathToFileURL(path.join(repoRoot, "next.config.mjs")).href}?t=${Date.now()}`
    )) as {
      default: {
        experimental?: { goRoutes?: boolean };
        outputFileTracingExcludes?: Record<string, string[]>;
      };
    };

    assert.equal(nextConfig.experimental?.goRoutes, true);
    const excludes = nextConfig.outputFileTracingExcludes?.["**/*"] ?? [];
    for (const pattern of [
      "**/migration/**",
      "**/internal/**",
      "**/cmd/**",
      "./go.mod",
      "./go.sum",
    ] as const) {
      assert.ok(
        excludes.includes(pattern),
        `outputFileTracingExcludes["**/*"] must include ${pattern}`
      );
    }
  } finally {
    if (prevDisable === undefined) delete process.env.OMNIROUTE_DISABLE_GO_ROUTES;
    else process.env.OMNIROUTE_DISABLE_GO_ROUTES = prevDisable;
    if (prevTurbopack === undefined) delete process.env.OMNIROUTE_USE_TURBOPACK;
    else process.env.OMNIROUTE_USE_TURBOPACK = prevTurbopack;
  }
});

test("go test ./internal/gateway passes when Go toolchain is installed (ENOENT-safe in Node-only CI)", (t) => {
  try {
    const out = execFileSync("go", ["test", "-count=1", "./internal/gateway"], {
      cwd: repoRoot,
      env: { ...process.env, CGO_ENABLED: "0" },
      encoding: "utf8",
    });
    assert.match(out, /^ok\s+omniroute\/internal\/gateway/m);
  } catch (err) {
    if (err && typeof err === "object" && "code" in err && err.code === "ENOENT") {
      t.skip("go toolchain not found on PATH");
      return;
    }
    throw err;
  }
});
