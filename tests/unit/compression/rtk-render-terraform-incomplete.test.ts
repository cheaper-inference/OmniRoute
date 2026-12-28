import assert from "node:assert/strict";
import { test } from "node:test";

import { renderTerraformPlan } from "../../../open-sse/services/compression/engines/rtk/renderers/terraformPlan.ts";
import type { CommandDetectionResult } from "../../../open-sse/services/compression/engines/rtk/renderers/types.ts";

const detection: CommandDetectionResult = {
  type: "terraform-plan",
  command: "terraform plan",
  confidence: 1,
  category: "infra",
  matchedPatterns: [],
};

test("an interrupted plan retains diagnostics and resource details byte for byte", () => {
  const text = [
    "  # module.web.aws_instance.node[0] will be created",
    '  + resource "aws_instance" "node" {',
    '      + instance_type = "small"',
    "    }",
    "Error: Planning failed",
    "",
  ].join("\r\n");
  assert.deepEqual(renderTerraformPlan(text, detection), { text, changed: false, renderer: "" });
});

test("a partial summary stays intact until all three counts are available", () => {
  const text =
    "  # module.web.aws_instance.node[0] will be destroyed\nPlan: 0 to add, 0 to change, ";
  assert.deepEqual(renderTerraformPlan(text, detection), { text, changed: false, renderer: "" });
  assert.deepEqual(renderTerraformPlan(text + "1 to destroy.", detection), {
    text: "Plan: +0 ~0 -1\n  # module.web.aws_instance.node[0] will be destroyed",
    changed: true,
    renderer: "terraform-plan",
  });
});
