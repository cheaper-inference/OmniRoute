import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

// KEA-9362: English strings in the German dashboard.
const ROOT = process.env.KEA_ROOT || process.cwd();
const read = (p: string) => fs.readFileSync(path.join(ROOT, p), "utf8");
const flat = (o: Record<string, unknown>, p = "", m: Record<string, string> = {}) => {
  for (const [k, v] of Object.entries(o)) {
    const key = p ? p + "." + k : k;
    if (v && typeof v === "object") flat(v as Record<string, unknown>, key, m);
    else m[key] = String(v);
  }
  return m;
};
const en = flat(JSON.parse(read("src/i18n/messages/en.json")));
const de = flat(JSON.parse(read("src/i18n/messages/de.json")));

test("proxy registry header is not the 'Title' / 'Description' placeholder in German", () => {
  assert.notEqual(de["proxyRegistry.title"], "Title");
  assert.notEqual(de["proxyRegistry.description"], "Description");
});

test("the Model field label is German on the media pages", () => {
  for (const key of ["media.model", "cache.model"]) assert.notEqual(de[key], "Model", key);
});

test("the empty batch list description is German", () => {
  const keys = Object.keys(de).filter((k) => k.endsWith("batchListEmptyDescription"));
  for (const key of keys) assert.doesNotMatch(de[key], /^A batch runs/, key + " = " + de[key]);
});

test("German uses one word for batch (no 'Chargen' next to 'Batch')", () => {
  const batchKeys = Object.keys(en).filter((k) => /batch/i.test(en[k]) && de[k]);
  const withBatch = batchKeys.filter((k) => /Batch/.test(de[k]));
  const withCharge = batchKeys.filter((k) => /Charge/.test(de[k]));
  assert.ok(
    withBatch.length === 0 || withCharge.length === 0,
    "Batch: " + withBatch.length + ", Charge(n): " + withCharge.slice(0, 6).join(", ")
  );
});

test("the sidebar toggle has no hard-coded English label", () => {
  for (const file of ["src/components/ui/sidebar.tsx", "src/shared/components/Sidebar.tsx"]) {
    if (!fs.existsSync(path.join(ROOT, file))) continue;
    assert.doesNotMatch(read(file), /["'>]Toggle Sidebar["'<]/, file);
  }
});
