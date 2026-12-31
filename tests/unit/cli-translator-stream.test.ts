import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import { commandIO, interceptExit } from "./helpers/cliCommandIO.ts";
import { registerTranslator } from "../../bin/cli/commands/translator.mjs";

const payload = { messages: [{ role: "user", content: "Hallo" }] };
const formats = ["--from", "openai", "--to", "gemini"];

function setup(t: TestContext, response: Response) {
  const dir = mkdtempSync(join(tmpdir(), "translator-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const file = join(dir, "input file.json");
  const out = join(dir, "result.json");
  writeFileSync(file, JSON.stringify(payload));
  const { cli, requests, output } = commandIO(t, response);
  registerTranslator(cli);
  function run(command: string, ...args: string[]) {
    const input = command === "history" ? [] : ["--file", file];
    return cli.parseAsync(["translator", command, ...input, ...args], { from: "user" });
  }
  return { requests, output, run, file, out };
}

test("translator stream joins split UTF-8 data and ignores event metadata, empty data and DONE", async (t) => {
  const bytes = Buffer.from(
    ': ping\nevent: update\ndata: {"text":"🌊"}\r\n\ndata:  \ndata: next\ndata: [DONE]\n\n'
  );
  const split = bytes.indexOf("🌊") + 2;
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(bytes.subarray(0, split));
      controller.enqueue(bytes.subarray(split, split + 7));
      controller.enqueue(bytes.subarray(split + 7));
      controller.close();
    },
  });
  const { run, output, requests } = setup(t, new Response(stream));
  await run("stream", ...formats);
  assert.deepEqual(requests, [
    {
      path: "/api/translator/transform-stream",
      method: "POST",
      body: { from: "openai", to: "gemini", payload },
    },
  ]);
  assert.equal(output.join(""), '{"text":"🌊"}\nnext\n');
});

for (const wrapped of [true, false]) {
  const result = { contents: [{ text: "Hallo" }] };
  test(
    "translator writes only the translated payload to disk with wrapped=" + wrapped,
    async (t) => {
      const { run, out, output } = setup(
        t,
        Response.json(wrapped ? { translated: result, metadata: {} } : result)
      );
      await run("translate", ...formats, "--out", out);
      assert.deepEqual(JSON.parse(readFileSync(out, "utf8")), result);
      assert.equal(output.join(""), "Saved to " + out + "\n");
    }
  );
  test("translator prints the translated JSON with wrapped=" + wrapped, async (t) => {
    const { run, output } = setup(t, Response.json(wrapped ? { translated: result } : result));
    await run("translate", ...formats);
    assert.deepEqual(JSON.parse(output.join("")), result);
  });
  test(
    "translator history uses the default limit and emits rows with wrapped=" + wrapped,
    async (t) => {
      const items = [{ id: "sample" }];
      const { run, output, requests } = setup(t, Response.json(wrapped ? { items } : items));
      await run("history");
      assert.equal(requests[0].path, "/api/translator/history?limit=50");
      assert.deepEqual(JSON.parse(output.join("")), items);
    }
  );
}

test("translator detect posts the original JSON without a translation envelope", async (t) => {
  const { run, requests, output } = setup(t, Response.json({ format: "openai" }));
  await run("detect");
  assert.deepEqual(requests, [{ path: "/api/translator/detect", method: "POST", body: payload }]);
  assert.deepEqual(JSON.parse(output.join("")), { format: "openai" });
});

test("translator send includes the selected model and both formats", async (t) => {
  const { run, requests, output } = setup(t, Response.json({ ok: true }));
  await run("send", ...formats, "--model", "sample");
  assert.deepEqual(requests, [
    {
      path: "/api/translator/send",
      method: "POST",
      body: { from: "openai", to: "gemini", model: "sample", payload },
    },
  ]);
  assert.deepEqual(JSON.parse(output.join("")), { ok: true });
});

for (const flag of ["--from", "--to"]) {
  test("translator validates " + flag + " before reading malformed input", async (t) => {
    const { run, file, requests } = setup(t, Response.json({}));
    writeFileSync(file, "{");
    const { errors, stopped } = interceptExit(t, 2);
    const args = [...formats];
    args[args.indexOf(flag) + 1] = "unsupported";
    await assert.rejects(run("translate", ...args), (err) => err === stopped);
    assert.ok(errors.join("").includes("Invalid " + flag + ": unsupported"));
    assert.deepEqual(requests, []);
  });
}

for (const command of ["detect", "translate", "stream", "send", "history"]) {
  test(
    "translator " + command + " reports HTTP failure without emitting or saving a result",
    async (t) => {
      const { run, out, output, requests } = setup(t, new Response(null, { status: 422 }));
      writeFileSync(out, "original");
      const { errors, stopped } = interceptExit(t, 1);
      const args = ["detect", "history"].includes(command) ? [] : [...formats];
      if (command === "translate") args.push("--out", out);
      await assert.rejects(run(command, ...args), (err) => err === stopped);
      assert.equal(requests.length, 1);
      assert.match(errors.join(""), /422/);
      assert.deepEqual(output, []);
      assert.equal(readFileSync(out, "utf8"), "original");
    }
  );
}
