import assert from "node:assert/strict";
import test from "node:test";

import {
  getLatestVersionFromRegistry,
  getLatestVersionFromGitHub,
  getDistTagsFromRegistry,
} from "@/lib/system/versionCheck";

function respond(body: unknown): typeof fetch {
  return async () => Response.json(body);
}

test("each version source reads its own field without normalizing the tag", async () => {
  const fetch = respond({ version: "1.2.3", tag_name: "v2.3.4-rc.1" });
  assert.equal(await getLatestVersionFromRegistry(fetch), "1.2.3");
  assert.equal(await getLatestVersionFromGitHub(fetch), "v2.3.4-rc.1");
});

test("wrongly shaped version responses remain unavailable", async () => {
  for (const body of [
    null,
    "1.2.3",
    [{ version: "1.2.3" }],
    { version: 42, tag_name: [] },
    { version: "", tag_name: "" },
  ]) {
    const fetch = respond(body);
    assert.equal(await getLatestVersionFromRegistry(fetch), null);
    assert.equal(await getLatestVersionFromGitHub(fetch), null);
  }
});

test("registry tags retain supported version strings only", async () => {
  assert.deepEqual(
    await getDistTagsFromRegistry(respond({ latest: "1.2.3", next: false, unknown: "1.2.4" })),
    { latest: "1.2.3" }
  );
  assert.equal(await getDistTagsFromRegistry(respond([{ latest: "1.2.3" }])), null);
});
