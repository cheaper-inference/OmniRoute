import assert from "node:assert/strict";
import test from "node:test";

import { computeConnectionDefaultName } from "../../src/app/(dashboard)/dashboard/providers/[id]/components/modals/computeConnectionDefaultName.ts";

test("unnamed connections leave the default name available", () => {
  assert.equal(computeConnectionDefaultName([{}, { name: "" }, { name: "main-2" }]), "main");
});

test("unnamed and duplicate connections do not consume numbered defaults", () => {
  const connections = [
    { name: "main-4" },
    {},
    { name: "main-2" },
    { name: "main" },
    { name: "main-2" },
  ];
  assert.equal(computeConnectionDefaultName(connections), "main-3");
});
