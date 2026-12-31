import assert from "node:assert/strict";
import { Readable } from "node:stream";
import test, { type TestContext } from "node:test";
import { commandIO, interceptExit } from "./helpers/cliCommandIO.ts";
import { registerTags } from "../../bin/cli/commands/tags.mjs";

function setup(t: TestContext, data: unknown, status = 200) {
  const { cli, requests, output } = commandIO(t, Response.json(data, { status }));
  registerTags(cli);
  return {
    requests,
    output,
    run: (...args: string[]) => cli.parseAsync(["tags", ...args], { from: "user" }),
  };
}

test("tags list formats missing, exact-width and oversized descriptions in CSV", async (t) => {
  const exact = "x".repeat(40);
  const { output, run } = setup(t, {
    items: [
      { name: "empty", description: "" },
      { name: "exact", description: exact },
      { name: "long", description: exact + "!" },
    ],
  });
  await run("list", "--output", "csv");
  const rows = output.join("").trim().split(/\r?\n/);
  assert.match(rows[1], /empty,,-,/);
  assert.ok(rows[2].includes(exact));
  assert.ok(rows[3].includes("x".repeat(39) + "…"));
});

test("tags list preserves a bare JSON collection", async (t) => {
  const rows = [{ id: "one", name: "alpha" }];
  const { output, run } = setup(t, rows);
  await run("list");
  assert.deepEqual(JSON.parse(output.join("")), rows);
});

for (const wrapped of [true, false]) {
  test("tags resources encodes reserved characters with wrapped=" + wrapped, async (t) => {
    const rows = [{ id: "r1" }];
    const { requests, output, run } = setup(t, wrapped ? { resources: rows } : rows);
    await run("resources", "A & B/#");
    assert.equal(requests[0].path, "/api/tags?name=A%20%26%20B%2F%23&resources=true");
    assert.deepEqual(JSON.parse(output.join("")), rows);
  });
}

test("tags add sends optional metadata and prints the created tag", async (t) => {
  const tag = { name: "blue", color: "#123456", description: "Team B" };
  const { requests, output, run } = setup(t, { id: "t1", ...tag });
  await run("add", tag.name, "--color", tag.color, "--description", tag.description);
  assert.deepEqual(requests, [{ path: "/api/tags", method: "POST", body: tag }]);
  assert.deepEqual(JSON.parse(output.join("")), { id: "t1", ...tag });
});

for (const [op, flag] of [
  ["assign", "--to"],
  ["unassign", "--from"],
]) {
  test("tags " + op + " splits a typed resource and posts the correct operation", async (t) => {
    const { requests, output, run } = setup(t, {});
    await run(op, "--tag", "blue", flag, "provider:p1");
    assert.deepEqual(requests, [
      {
        path: "/api/tags?op=" + op,
        method: "POST",
        body: { tag: "blue", resourceType: "provider", resourceId: "p1" },
      },
    ]);
    assert.match(output.join(""), /blue.*provider:p1/);
  });
}

for (const answer of ["", " Y "]) {
  test(
    "tags remove requires explicit confirmation for input " + JSON.stringify(answer),
    async (t) => {
      const { requests, run } = setup(t, {});
      t.mock.getter(process, "stdin", () => Readable.from([answer + "\n"]));
      await run("remove", "t1");
      assert.deepEqual(
        requests,
        answer ? [{ path: "/api/tags?id=t1", method: "DELETE", body: null }] : []
      );
    }
  );
}

for (const args of [
  ["list"],
  ["resources", "blue"],
  ["add", "blue"],
  ["assign", "--tag", "blue", "--to", "provider:p1"],
  ["unassign", "--tag", "blue", "--from", "provider:p1"],
  ["remove", "t1", "--yes"],
]) {
  test(
    "tags " + args[0] + " exits with an error on HTTP 400 without printing success",
    async (t) => {
      const { output, run } = setup(t, {}, 400);
      const { errors, stopped } = interceptExit(t, 1);
      await assert.rejects(run(...args), (err) => err === stopped);
      assert.match(errors.join(""), /Error: 400/);
      assert.deepEqual(output, []);
    }
  );
}
