import assert from "node:assert/strict";
import test from "node:test";
import { parseProviderImportFile } from "../../src/app/(dashboard)/dashboard/providers/components/parseProviderImportFile.ts";
import { parseBulkImportText } from "../../src/app/(dashboard)/dashboard/settings/components/parseBulkProxyImport.ts";

test("provider CSV counts the first header and reports physical line numbers", () => {
  const parsed = parseProviderImportFile(
    "  # comment\r\n \r\n Provider,name,apiKey\r\n broken\r\n  # ignored\r\n",
    "csv"
  );
  assert.equal(parsed.skipped, 5);
  assert.deepEqual(parsed.errors, [{ line: 4, reason: "importErrorMalformedRow" }]);
  assert.deepEqual(parsed.entries, []);
});

test("proxy protocol headers apply across skipped lines without counting as skipped", () => {
  const parsed = parseBulkImportText(
    "  # comment\r\n HTTP \r\n \r\n name||80\r\n  # ignored\r\n 127.0.0.1:8080 \r\n"
  );
  assert.equal(parsed.skipped, 4);
  assert.deepEqual(parsed.errors, [{ line: 4, reason: "bulkImportErrorMissingHost" }]);
  assert.equal(parsed.entries.length, 1);
  assert.equal(parsed.entries[0].type, "http");
});
