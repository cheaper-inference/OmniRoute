#!/usr/bin/env node
/**
 * Offline preview of the built-in PII rules.
 *
 * Reads one line from stdin, or the argument after --text. Prints the
 * redacted line and the counts. Does not save the input.
 *
 * The built-in rules cover email, cpf, cnpj, credit_card, phone_br and
 * ssn_us. They do not recognise personal names or street addresses.
 * Pass --unavailable to show the failure state instead of the text.
 */
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dataDir = mkdtempSync(join(tmpdir(), "redaction-preview-"));
process.env.DATA_DIR = dataDir;
process.on("exit", () => {
  rmSync(dataDir, { recursive: true, force: true });
});

import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const { previewRedaction } = await import("./redaction-decode.mjs");

const RULES = [
  ["email", /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[EMAIL_REDACTED]"],
  ["cpf", /\d{3}\.\d{3}\.\d{3}-\d{2}/g, "[CPF_REDACTED]"],
  ["cnpj", /\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}/g, "[CNPJ_REDACTED]"],
  ["credit_card", /(?:\d{4}[-\s]?){3}\d{4}/g, "[CARD_REDACTED]"],
  ["phone_br", /\(\d{2}\)\s?\d{4,5}-\d{4}/g, "[PHONE_REDACTED]"],
  ["ssn_us", /\d{3}-\d{2}-\d{4}/g, "[SSN_REDACTED]"],
];

function applyRules(text) {
  const counts = [];
  let out = text;
  for (const [name, pattern, replacement] of RULES) {
    const found = out.match(pattern);
    if (!found) continue;
    counts.push([name, found.length]);
    out = out.replace(pattern, replacement);
  }
  return { text: out, counts };
}

const unavailable = process.argv.includes("--unavailable");
const given = process.argv.indexOf("--text");
const text = given >= 0 ? (process.argv[given + 1] ?? "") : await readStdin();

if (unavailable) {
  process.stdout.write("status: unavailable\n");
  process.stdout.write("rules: none ran\n");
  process.exit(0);
}

const modelFlag = process.argv.indexOf("--model");
if (modelFlag >= 0) {
  const modelDir = process.argv[modelFlag + 1] ?? "";
  const modelReady =
    modelDir &&
    !modelDir.startsWith("--") &&
    existsSync(join(modelDir, "tokenizer.json")) &&
    existsSync(join(modelDir, "labels.json")) &&
    existsSync(join(modelDir, "model_int8.onnx")) &&
    existsSync(join(modelDir, "model_int8.onnx_data"));
  if (!modelReady) {
    process.stdout.write("status: unavailable\n");
    process.stdout.write("reason: model directory\n");
    process.exit(0);
  }
  const tokenized = spawnSync("python3", [join(here, "redaction-tokenize.py"), modelDir], {
    input: text,
    encoding: "utf8",
  });
  if (tokenized.status !== 0) {
    process.stdout.write("status: failed\n");
    process.stdout.write("reason: tokenizer\n");
    process.exit(0);
  }
  let parsed;
  let rows;
  try {
    parsed = JSON.parse(tokenized.stdout);
    rows = parsed.rows;
  } catch {
    process.stdout.write("status: failed\n");
    process.stdout.write("reason: tokenizer output\n");
    process.exit(0);
  }
  const inferred = spawnSync("node", [join(here, "redaction-infer.mjs"), modelDir], {
    input: tokenized.stdout,
    encoding: "utf8",
  });
  if (inferred.status !== 0) {
    process.stdout.write("status: failed\n");
    process.stdout.write("reason: model\n");
    process.exit(0);
  }
  const hits = [];
  for (const line of inferred.stdout.split("\n")) {
    if (line === "spans: 0" || line === "") continue;
    const parts = line.split(" ");
    const start = Number(parts[1]);
    const end = Number(parts[2]);
    if (
      (parts.length !== 3 && parts.length !== 4) ||
      parts.some((part) => part === "") ||
      !Number.isInteger(start) ||
      !Number.isInteger(end)
    ) {
      process.stdout.write("status: failed\n");
      process.stdout.write("reason: model output\n");
      process.exit(0);
    }
    hits.push({ type: parts[0], start, end });
  }
  const preview = previewRedaction(text, () => hits, true);
  process.stdout.write("status: evaluated\n");
  process.stdout.write(`spans: ${preview.counts.reduce((sum, hit) => sum + hit.count, 0)}\n`);
  for (const hit of preview.counts) process.stdout.write(`count: ${hit.type} ${hit.count}\n`);
  if (process.argv.includes("--show-text") && preview.counts.length) {
    process.stdout.write(`text: ${preview.text}\n`);
    process.stdout.write("note: a miss is not shown, so this is not a full redaction\n");
  }
  process.exit(0);
}

const result = applyRules(text);
process.stdout.write(`status: ok\n`);
process.stdout.write(`rules: email cpf cnpj credit_card phone_br ssn_us\n`);
process.stdout.write(`names: not recognised\n`);
process.stdout.write(`addresses: not recognised\n`);
for (const [name, count] of result.counts) {
  process.stdout.write(`count: ${name} ${count}\n`);
}
if (process.argv.includes("--show-text")) {
  process.stdout.write(`text: ${result.text}\n`);
}

async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString("utf8").replace(/\n$/, "");
}
