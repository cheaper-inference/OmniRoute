// Use the same deterministic, non-sensitive originals as the operator diagnostic.
export { mp3Fixture, mp4Fixture } from "../../src/lib/nativeMedia/fixtures.ts";

export const mediaExamples = {
  tag: "<command-message>omni-media</command-message> is a tag",
  marker: "[[omni-media:v1]]\nwhat does this marker mean?",
  fence: "\x60\x60\x60text\n[[omni-media:v1]]\n\x60\x60\x60",
};
