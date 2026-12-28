import assert from "node:assert/strict";
import test from "node:test";
import zlib from "node:zlib";

import { decodeRequestBodyBytes } from "../../src/shared/utils/requestBodyEncoding.ts";

const body = new TextEncoder().encode(JSON.stringify({ text: "Grüße" }));
const codecs = [
  ["gzip", zlib.gzipSync],
  ["x-gzip", zlib.gzipSync],
  ["br", zlib.brotliCompressSync],
  ["deflate", zlib.deflateSync],
  ["zstd", zlib.zstdCompressSync],
] as const;

for (const [encoding, compress] of codecs) {
  test(
    encoding + " distinguishes exact output limits from overflow and invalid input",
    async () => {
      const bytes = compress(body);
      assert.deepEqual(await decodeRequestBodyBytes(bytes, encoding, body.byteLength), {
        ok: true,
        body,
      });
      assert.deepEqual(await decodeRequestBodyBytes(bytes, encoding, body.byteLength - 1), {
        ok: false,
        reason: "too_large",
      });
      assert.deepEqual(
        await decodeRequestBodyBytes(bytes.subarray(0, 1), encoding, body.byteLength),
        { ok: false, reason: "invalid" }
      );
    }
  );
}
