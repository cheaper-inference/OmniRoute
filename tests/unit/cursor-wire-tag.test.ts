import assert from "node:assert/strict";
import test from "node:test";

import {
  pushTtftBreakdown,
  type TtftBreakdownDelta,
} from "../../open-sse/utils/cursorAgentProtobuf/ttft.ts";
import {
  decodeFields,
  encodeBytes,
  encodeDoubleField,
  encodeUInt32Field,
} from "../../open-sse/utils/cursorAgentProtobuf/wire.ts";

function telemetry(bytes: Buffer) {
  const out: TtftBreakdownDelta[] = [];
  assert.equal(pushTtftBreakdown({ fieldNumber: 8, wireType: 2, bytes }, out), true);
  return out;
}

test("multi-byte tags advance to the correct value across mixed wire types", () => {
  const data = Buffer.from("abc");
  const bytes = Buffer.concat([
    encodeUInt32Field(31, 300),
    encodeDoubleField(1, 4.5),
    encodeBytes(2048, data),
    encodeDoubleField(4, 2.25),
  ]);
  assert.deepEqual(decodeFields(bytes), [
    { fieldNumber: 31, wireType: 0, varint: 300n },
    { fieldNumber: 2048, wireType: 2, bytes: data },
  ]);
  assert.deepEqual(telemetry(bytes), [
    {
      kind: "ttft_breakdown",
      serverFirstTokenMs: 4.5,
      preStreamSetupMs: 0,
      waitForFirstEventMs: 0,
      providerTtftMs: 2.25,
      slowPoolWaitMs: 0,
    },
  ]);
});

test("a truncated tag throws for generic fields and drops only the malformed telemetry", () => {
  const bytes = Buffer.concat([encodeDoubleField(1, 1), Buffer.from([0x80])]);
  assert.throws(() => decodeFields(bytes), /varint truncated/);
  assert.deepEqual(telemetry(bytes), []);
});
