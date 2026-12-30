import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import { Writable } from "node:stream";
import { stripVTControlCharacters } from "node:util";

test("shouldUseSpinner retorna false quando quiet=true", async () => {
  const { shouldUseSpinner } = await import("../../bin/cli/spinner.mjs");
  assert.equal(shouldUseSpinner({ quiet: true }), false);
});

test("shouldUseSpinner retorna false quando output=json", async () => {
  const { shouldUseSpinner } = await import("../../bin/cli/spinner.mjs");
  assert.equal(shouldUseSpinner({ output: "json" }), false);
  assert.equal(shouldUseSpinner({ output: "jsonl" }), false);
  assert.equal(shouldUseSpinner({ output: "csv" }), false);
});

test("shouldUseSpinner retorna false quando NO_COLOR definido", async () => {
  const { shouldUseSpinner } = await import("../../bin/cli/spinner.mjs");
  const orig = process.env.NO_COLOR;
  process.env.NO_COLOR = "1";
  try {
    assert.equal(shouldUseSpinner({}), false);
  } finally {
    if (orig === undefined) delete process.env.NO_COLOR;
    else process.env.NO_COLOR = orig;
  }
});

test("shouldUseSpinner retorna false quando CI=1", async () => {
  const { shouldUseSpinner } = await import("../../bin/cli/spinner.mjs");
  const orig = process.env.CI;
  process.env.CI = "1";
  try {
    assert.equal(shouldUseSpinner({}), false);
  } finally {
    if (orig === undefined) delete process.env.CI;
    else process.env.CI = orig;
  }
});

test("withSpinner executa fn e retorna resultado", async () => {
  const { withSpinner } = await import("../../bin/cli/spinner.mjs");
  const result = await withSpinner("test", async () => 42, { quiet: true });
  assert.equal(result, 42);
});

test("withSpinner propaga erros da fn", async () => {
  const { withSpinner } = await import("../../bin/cli/spinner.mjs");
  await assert.rejects(
    () =>
      withSpinner(
        "test",
        async () => {
          throw new Error("boom");
        },
        { quiet: true }
      ),
    /boom/
  );
});

test("withSpinner aceita update callback sem erro", async () => {
  const { withSpinner } = await import("../../bin/cli/spinner.mjs");
  let updateCalled = false;
  await withSpinner(
    "test",
    async ({ update }) => {
      update("progress 50%");
      updateCalled = true;
    },
    { quiet: true }
  );
  assert.ok(updateCalled);
});

test("spinner.mjs pode ser importado sem erro", async () => {
  const mod = await import("../../bin/cli/spinner.mjs");
  assert.equal(typeof mod.withSpinner, "function");
  assert.equal(typeof mod.shouldUseSpinner, "function");
});

function captureTerminal(t: TestContext) {
  const chunks: string[] = [];
  const terminal = Object.assign(
    new Writable({
      write(chunk, _encoding, done) {
        chunks.push(chunk.toString());
        done();
      },
    }),
    { isTTY: true, columns: 80 }
  );
  t.mock.getter(process, "stderr", () => terminal);

  const { CI, NO_COLOR, TERM } = process.env;
  t.after(() => {
    for (const [key, value] of Object.entries({ CI, NO_COLOR, TERM })) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });
  delete process.env.CI;
  delete process.env.NO_COLOR;
  // Keep Ora's final output while disabling its animation timer and cursor controls.
  process.env.TERM = "dumb";
  return () => stripVTControlCharacters(chunks.join("")).trimEnd();
}

test("terminal output respects CI and NO_COLOR independently", async (t) => {
  const { shouldUseSpinner } = await import("../../bin/cli/spinner.mjs");
  captureTerminal(t);
  assert.equal(shouldUseSpinner(), true);
  process.env.CI = "1";
  assert.equal(shouldUseSpinner(), false);
  delete process.env.CI;
  process.env.NO_COLOR = "1";
  assert.equal(shouldUseSpinner(), false);
});

test("spinner finishes with the original label and preserves the result", async (t) => {
  const { withSpinner } = await import("../../bin/cli/spinner.mjs");
  const output = captureTerminal(t);
  const result = { count: 0 };
  const actual = await withSpinner("Loading", async ({ update }) => {
    update("Halfway");
    return result;
  });
  assert.equal(actual, result);
  assert.match(output(), /Loading$/);
  assert.doesNotMatch(output(), /Halfway/);
});

test("spinner reports failure on stderr and rethrows the same error", async (t) => {
  const { withSpinner } = await import("../../bin/cli/spinner.mjs");
  const output = captureTerminal(t);
  const failure = new Error("offline");
  await assert.rejects(
    withSpinner("Loading", async () => {
      throw failure;
    }),
    (error) => error === failure
  );
  assert.match(output(), /Loading.*offline$/);
});

test("machine-readable output suppresses progress even on a terminal", async (t) => {
  const { withSpinner } = await import("../../bin/cli/spinner.mjs");
  const output = captureTerminal(t);
  for (const format of ["json", "jsonl", "csv"]) {
    const result = await withSpinner(
      "Loading",
      async ({ update }) => {
        update("Halfway");
        return format;
      },
      { output: format }
    );
    assert.equal(result, format);
  }
  assert.equal(output(), "");
});
