import assert from "node:assert/strict";
import { test } from "node:test";

import { getDeployBasePath, withBasePath } from "../../../src/shared/utils/basePath";

const origin = "https://example.test";

test("absolute URLs recognize the exact deploy path and distinct sibling paths", () => {
  for (const path of ["/app?tab=1#view", "/app/items?q=a%20b"]) {
    assert.equal(withBasePath(origin + path, "/app", origin), origin + path);
  }
  assert.equal(withBasePath(origin + "/apple?q=1", "/app", origin), origin + "/app/apple?q=1");
  assert.equal(withBasePath("/apple", "/app"), "/app/apple");
});

test("relative URLs resolve against the origin before prefixing and keep query and fragment", () => {
  assert.equal(withBasePath("./items?q=1#new", "/app", origin), origin + "/app/items?q=1#new");
  assert.equal(withBasePath("http://localhost/items", "/app"), "http://localhost/app/items");
});

test("empty input and malformed URLs pass through unchanged", () => {
  for (const input of ["", "https://[invalid"]) {
    assert.equal(withBasePath(input, "/app", origin), input);
  }
});

test("the default prefix follows public, server and root deployment settings", (t) => {
  const keys = ["NEXT_PUBLIC_OMNIROUTE_BASE_PATH", "OMNIROUTE_BASE_PATH"];
  const saved = keys.map((key) => process.env[key]);
  t.after(() => {
    keys.forEach((key, i) => {
      const value = saved[i];
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    });
  });
  process.env.NEXT_PUBLIC_OMNIROUTE_BASE_PATH = " public/// ";
  process.env.OMNIROUTE_BASE_PATH = "/server";
  assert.equal(withBasePath("/items"), "/public/items");
  delete process.env.NEXT_PUBLIC_OMNIROUTE_BASE_PATH;
  assert.equal(withBasePath("/items"), "/server/items");
  assert.equal(getDeployBasePath({}), "");
  delete process.env.OMNIROUTE_BASE_PATH;
  assert.equal(withBasePath("/items"), "/items");
});
