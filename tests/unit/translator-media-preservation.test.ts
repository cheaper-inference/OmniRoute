import assert from "node:assert/strict";
import test from "node:test";

import {
  assertCIMediaPreserved,
  requestMediaRefs,
} from "../../open-sse/translator/helpers/mediaIntegrity.ts";

const remote = "https://example.org/diagram.png";
const data = "aW1hZ2U=";
const image = (url: string) => ({ type: "image_url", image_url: { url } });

test("media references survive a change of image representation and order", () => {
  const before = requestMediaRefs({
    messages: [
      {
        role: "user",
        content: [image(remote), image("data:image/png;base64," + data), image(remote)],
      },
    ],
  });
  assert.deepEqual(before, new Set(["image:" + remote, "image:" + data]));
  assert.doesNotThrow(() =>
    assertCIMediaPreserved(before, {
      messages: [
        {
          role: "user",
          content: [
            { type: "image", source: { type: "base64", media_type: "image/png", data } },
            { type: "image", source: { type: "url", url: remote } },
          ],
        },
      ],
    })
  );
});

test("repeating a retained image cannot compensate for a missing attachment", () => {
  const before = requestMediaRefs({
    input: [
      {
        role: "user",
        content: [
          { type: "input_image", image_url: remote },
          { type: "input_image", image_url: "data:image/png;base64," + data },
        ],
      },
    ],
  });
  assert.equal(before.size, 2);
  assert.throws(
    () =>
      assertCIMediaPreserved(before, {
        messages: [{ role: "user", content: [image(remote), image(remote)] }],
      }),
    { statusCode: 400, errorType: "unsupported_media_input" }
  );
});
