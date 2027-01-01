import assert from "node:assert/strict";
import { test } from "node:test";

import { auditHTML, generateReport, getContrastRatio } from "../../src/shared/utils/a11yAudit.ts";

test("audit keeps the offending markup and counts each impact", () => {
  const image = '<img src="logo.png">';
  const modal = '<div class="modal">';
  const findings = auditHTML(
    image + modal + '</div><img alt=""><div class="modal" role="dialog"></div>'
  );
  assert.deepEqual(
    findings.map(({ nodes }) => nodes),
    [[{ html: image }], [{ html: modal }]]
  );
  assert.deepEqual(generateReport(findings), {
    total: 2,
    critical: 1,
    serious: 1,
    moderate: 0,
    minor: 0,
    passed: false,
  });
});

test("contrast accepts short and long hex colors and ignores alpha", () => {
  assert.equal(getContrastRatio("#000", "#FFFFFF"), 21);
  assert.equal(getContrastRatio("#abc", "#AABBCC80"), 1);
  assert.equal(getContrastRatio("#12", "#fff"), 0);
});
