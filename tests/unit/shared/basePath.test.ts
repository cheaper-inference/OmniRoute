import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  normalizeBasePath as normalizeDisplayPath,
  resolveDeployBasePath,
} from "../../../src/shared/hooks/useDisplayBaseUrl";
import {
  getDeployBasePath,
  normalizeBasePath,
  withBasePath,
} from "../../../src/shared/utils/basePath";

describe("normalizeBasePath", () => {
  it("keeps displayed deployment paths consistent with API prefixes", () => {
    const configured = "https://example.com/fallback///";
    const path = " tenant/app/// ";
    assert.equal(normalizeDisplayPath(path), "/tenant/app");
    assert.equal(
      resolveDeployBasePath(path, configured),
      getDeployBasePath({ OMNIROUTE_BASE_PATH: path })
    );
    assert.equal(resolveDeployBasePath(" / ", configured), "/fallback");
    assert.equal(resolveDeployBasePath("", "https://example.com/", "/dashboard"), "");
  });

  it("normalizes leading/trailing slashes", () => {
    assert.equal(normalizeBasePath("omniroute"), "/omniroute");
    assert.equal(normalizeBasePath("/omniroute/"), "/omniroute");
    assert.equal(normalizeBasePath("/omniroute"), "/omniroute");
    assert.equal(normalizeBasePath(""), "");
    assert.equal(normalizeBasePath("/"), "");
    assert.equal(normalizeBasePath(null), "");
  });
});

describe("getDeployBasePath", () => {
  it("reads NEXT_PUBLIC_OMNIROUTE_BASE_PATH first", () => {
    assert.equal(
      getDeployBasePath({
        NEXT_PUBLIC_OMNIROUTE_BASE_PATH: "/omniroute",
        OMNIROUTE_BASE_PATH: "/other",
      } as NodeJS.ProcessEnv),
      "/omniroute"
    );
  });

  it("falls back to OMNIROUTE_BASE_PATH", () => {
    assert.equal(
      getDeployBasePath({
        OMNIROUTE_BASE_PATH: "/omniroute",
      } as NodeJS.ProcessEnv),
      "/omniroute"
    );
  });
});

describe("withBasePath", () => {
  const base = "/omniroute";

  it("is a no-op when basePath is empty", () => {
    assert.equal(withBasePath("/api/health/ping", ""), "/api/health/ping");
  });

  it("prefixes absolute app paths", () => {
    assert.equal(withBasePath("/api/health/ping", base), "/omniroute/api/health/ping");
    assert.equal(withBasePath("/v1/models", base), "/omniroute/v1/models");
  });

  it("does not double-prefix", () => {
    assert.equal(withBasePath("/omniroute/api/health/ping", base), "/omniroute/api/health/ping");
    assert.equal(withBasePath("/omniroute", base), "/omniroute");
  });

  it("rewrites same-origin absolute URLs", () => {
    assert.equal(
      withBasePath("https://host.example/api/x", base, "https://host.example"),
      "https://host.example/omniroute/api/x"
    );
  });

  it("leaves external absolute URLs alone", () => {
    assert.equal(
      withBasePath("https://other.example/api/x", base, "https://host.example"),
      "https://other.example/api/x"
    );
  });

  it("leaves protocol-relative URLs alone", () => {
    assert.equal(withBasePath("//cdn.example/app.js", base), "//cdn.example/app.js");
  });
});
