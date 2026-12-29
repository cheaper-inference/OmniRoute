import assert from "node:assert/strict";
import test from "node:test";

import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("layout-metadata-types-");
test.after(cleanup);
const { getDbInstance } = await import("../../src/lib/db/core.ts");
const { getRootLayoutSettings } = await import("../../src/lib/db/rootLayoutSettings.ts");

test("invalid layout fields fall back independently while valid metadata survives", async () => {
  const write = getDbInstance().prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', ?, ?)"
  );
  write.run("instanceName", JSON.stringify(""));
  write.run("customFaviconUrl", JSON.stringify(["/wrong.png"]));
  write.run("customFaviconBase64", JSON.stringify("data:image/png;base64,AA=="));

  assert.deepEqual(await getRootLayoutSettings(), {
    instanceName: "OmniRoute",
    customFaviconUrl: "",
    customFaviconBase64: "data:image/png;base64,AA==",
  });

  write.run("instanceName", JSON.stringify("Lab"));
  write.run("customFaviconUrl", JSON.stringify("/lab.png"));
  // A SQLite blob is not a stored JSON string, even if its bytes would decode as one.
  write.run("customFaviconBase64", Buffer.from(JSON.stringify("binary")));
  assert.deepEqual(await getRootLayoutSettings(), {
    instanceName: "Lab",
    customFaviconUrl: "/lab.png",
    customFaviconBase64: "",
  });
});
