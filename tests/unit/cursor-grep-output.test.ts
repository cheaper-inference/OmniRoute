import assert from "node:assert/strict";
import { test } from "node:test";
import {
  encodeExecGrepSuccess,
  encodeExecGrepError,
} from "../../open-sse/utils/cursorAgentProtobuf/execResults.ts";

function encode(output: string, mode = "content") {
  return encodeExecGrepSuccess(1, "id", "foo", "root", output, mode);
}
test("grouped matches and raw Windows paths yield identical content and counts", () => {
  const file = "C:/work/a";
  for (const mode of ["content", "count"]) {
    const raw = encode(file + ":0:foo:a\n" + file + ":4294967295:foo:b", mode);
    assert.deepEqual(
      raw,
      encode("Found 2 matches\n" + file + ":\nLine 0: foo:a\nLine 4294967295: foo:b", mode)
    );
    assert.notDeepEqual(raw, encode("No matches found", mode));
  }
});
test("rejects malformed or oversized raw line numbers", () => {
  for (const value of ["4294967296", "00000000001", "-1", "1x", ""]) {
    assert.deepEqual(
      encode("file:" + value + ":foo"),
      encodeExecGrepError(1, "id", "Unrecognized grep result format")
    );
  }
});
test("file mode retains both the parsed file and the raw entry", () => {
  assert.deepEqual(
    encode("a:2:foo", "files_with_matches"),
    encode("a:\na:2:foo:", "files_with_matches")
  );
  assert.notDeepEqual(encode("a:2:foo", "files_with_matches"), encode("a", "files_with_matches"));
});
