/**
 * SonarCloud analyses go to the Cheaper Inference organization's project. Until 2026-11-19 the
 * scanner still sent every PR analysis to the personal project diegosouzapw_OmniRoute
 * (CI log: "Project key: diegosouzapw_OmniRoute", "Organization key: diegosouzapw"), a month
 * after the repository moved to the cheaper-inference GitHub organization.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

function sonarProperties(): Map<string, string> {
  const text = fs.readFileSync(path.join(repoRoot, "sonar-project.properties"), "utf8");
  const props = new Map<string, string>();
  for (const line of text.split("\n")) {
    const m = line.match(/^\s*([\w.]+)\s*=\s*(.*)$/);
    if (m) props.set(m[1], m[2].trim());
  }
  return props;
}

test("sonar-project.properties targets the cheaper-inference SonarCloud project", () => {
  const props = sonarProperties();
  assert.equal(props.get("sonar.organization"), "cheaper-inference");
  assert.equal(props.get("sonar.projectKey"), "cheaper-inference_OmniRoute");
});

// Owner decision of 2026-12-04, for now: the scan runs without the JS/TS taint sensor
// (JsSecuritySensorV2 [jasmin]), which took 863 to 1036 s of a 1637 to 1797 s scan step. Deleting
// the line from sonar-project.properties turns the sensor back on; delete this test with it.
test("sonar-project.properties turns the JS/TS taint sensor off", () => {
  assert.equal(sonarProperties().get("sonar.jasmin.internal.js.ts.disabled"), "true");
});

// The JS/TS analyzer kept running out of memory. The tests were 57% of the files it analyzed and
// more than half of the TypeScript program it holds in memory. Both have to stay out: a program
// that loads tests/ costs the memory even when none of its files is analyzed.
test("the JS/TS analyzer leaves tests/ out of the analysis", () => {
  const props = sonarProperties();
  assert.equal(props.get("sonar.tests"), undefined);
  assert.equal(props.get("sonar.test.inclusions"), undefined);
  const sources = props.get("sonar.sources")?.split(",") ?? [];
  assert.ok(sources.includes("src"));
  assert.deepEqual(
    sources.filter((source) => source.split("/")[0] === "tests"),
    []
  );
});

test("the JS/TS analyzer leaves tests/ out of its TypeScript program", () => {
  // Without this property the analyzer loads every tsconfig.json, and the root one includes tests/.
  const configs = sonarProperties().get("sonar.typescript.tsconfigPaths")?.split(",") ?? [];
  assert.ok(configs.length > 0, "sonar.typescript.tsconfigPaths is not set");
  for (const config of configs) {
    const { config: json, error } = ts.readConfigFile(path.join(repoRoot, config), ts.sys.readFile);
    assert.equal(error, undefined);
    const files = ts
      .parseJsonConfigFileContent(json, ts.sys, repoRoot)
      .fileNames.map((name) => path.relative(repoRoot, name).split(path.sep).join("/"));
    assert.ok(files.includes("src/lib/db/core.ts"), `${config} loads the shipped code`);
    assert.deepEqual(
      files.filter((name) => name.startsWith("tests/")),
      []
    );
  }
});
