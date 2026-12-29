import assert from "node:assert/strict";
import test from "node:test";

import { runModelValidation } from "../../../bin/cli/commands/model-validation.mjs";

const options = {
  provider: "local",
  connection: "preview",
  allowInference: true,
  yes: true,
  output: "jsonl",
};
const receipt = {
  schemaVersion: 1,
  persistenceVerified: true,
  validation: {
    id: "b738b890-78ed-49ba-84ad-14e01ba24ecd",
    status: "passed",
    provider: options.provider,
    modelId: "modèle",
    connectionId: options.connection,
    validatedAt: "2026-09-22T12:00:00.000Z",
    stages: { generation: "passed", toolCall: "passed", continuation: "passed" },
  },
};

function streamedReceipt(size: number) {
  const json = JSON.stringify(receipt);
  const bytes = Buffer.from(json + " ".repeat(size - Buffer.byteLength(json)));
  const split = bytes.indexOf("è") + 1;
  return new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(bytes.subarray(0, split));
      controller.enqueue(bytes.subarray(split));
      controller.close();
    },
  });
}

async function validate(body: ReadableStream<Uint8Array> | null) {
  const output: string[] = [];
  const errors: string[] = [];
  let requests = 0;
  const code = await runModelValidation(receipt.validation.modelId, options, {
    fetch: async () => {
      requests++;
      return new Response(body, { status: 201 });
    },
    writeOut: (value: string) => output.push(value),
    writeError: (value: string) => errors.push(value),
  });
  assert.equal(requests, 1);
  assert.ok(!body?.locked);
  return { code, output, errors };
}

test("a receipt at the byte limit preserves split UTF-8 characters in JSONL", async () => {
  assert.deepEqual(await validate(streamedReceipt(65_536)), {
    code: 0,
    output: [JSON.stringify(receipt)],
    errors: [],
  });
});

test("a receipt one byte over the limit or missing entirely is unverified without retry", async () => {
  for (const body of [streamedReceipt(65_537), null]) {
    const { code, output, errors } = await validate(body);
    assert.equal(code, 1);
    assert.deepEqual(output, []);
    assert.equal(errors.length, 1);
    assert.match(errors[0], /outcome is not verified.*no automatic retry/);
  }
});

test("an unavailable named context stops validation before sending the request", async () => {
  const errors: string[] = [];
  let requests = 0;
  const code = await runModelValidation(
    "sample",
    { ...options, context: "missing" },
    {
      resolveContext: async () => null,
      fetch: async () => {
        requests++;
        return Response.json(receipt);
      },
      writeError: (value: string) => errors.push(value),
    }
  );
  assert.equal(code, 2);
  assert.equal(requests, 0);
  assert.deepEqual(errors, [
    "Invalid destination or unavailable context. No validation request was sent.",
  ]);
});
