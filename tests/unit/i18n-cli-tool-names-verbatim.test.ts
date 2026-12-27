import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

// Machine translation turned product names on the CLI tools page into common words:
// French showed Cursor as "du curseur" and Factory Droid as "droïdes d'usine", and
// German told the reader to open the claw. These names stay as written in every locale.

const messagesDir = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../src/i18n/messages"
);

// Each entry lists the spellings accepted for one name.
const NAMES: Record<string, string[][]> = {
  antigravity: [["Google"], ["Antigravity"]],
  claude: [["Anthropic"], ["Claude Code"]],
  codex: [["OpenAI Codex", "Codex OpenAI", "Codex da OpenAI"]],
  "grok-build": [["xAI"], ["Grok Build"]],
  droid: [["Factory Droid"]],
  openclaw: [["Open Claw", "OpenClaw"]],
  cline: [["Cline"]],
  kilo: [["Kilo Code"]],
  qwen: [["Qwen Code"]],
  cursor: [["Cursor"]],
  continue: [["Continue"]],
  hermes: [["Hermes"]],
  "hermes-agent": [["Hermes Agent"]],
  custom: [["OpenAI"]],
  "mistral-vibe": [["Mistral Vibe"], ["vibe-acp"]],
};

// These two leave the vendor out and keep the product name.
const VENDOR_LEFT_OUT = new Set(["zh-CN claude Anthropic", "zh-TW claude Anthropic"]);

type Catalog = {
  cliTools: { toolDescriptions: Record<string, string> };
  toolDescriptions: Record<string, string>;
};

function load(locale: string): Catalog {
  return JSON.parse(readFileSync(path.join(messagesDir, `${locale}.json`), "utf8")) as Catalog;
}

// Whole word only: "Continuer" is a translation of Continue, not the name.
function hasName(value: string, name: string): boolean {
  const at = value.indexOf(name);
  if (at === -1) return false;
  const before = value[at - 1] ?? "";
  const after = value[at + name.length] ?? "";
  return !/[A-Za-z]/.test(before) && !/[a-z]/.test(after);
}

const locales = readdirSync(messagesDir)
  .filter((f) => f.endsWith(".json"))
  .map((f) => f.slice(0, -".json".length));

test("CLI tool descriptions keep product names untranslated in every locale", () => {
  assert.ok(locales.length > 60, "expected the full set of locale catalogs");
  const violations: string[] = [];
  for (const locale of locales) {
    const descriptions = load(locale).cliTools.toolDescriptions;
    for (const [tool, names] of Object.entries(NAMES)) {
      const value = descriptions[tool];
      assert.ok(value, `${locale} has no description for ${tool}`);
      for (const spellings of names) {
        if (spellings.some((name) => hasName(value, name))) continue;
        if (VENDOR_LEFT_OUT.has(`${locale} ${tool} ${spellings[0]}`)) continue;
        violations.push(`${locale} ${tool}: ${JSON.stringify(value)} lacks ${spellings[0]}`);
      }
    }
  }
  assert.deepEqual(violations, [], `translated product names:\n  ${violations.join("\n  ")}`);
});

test("the short tool names are the same in every locale, letter case aside", () => {
  const en = load("en").toolDescriptions;
  const violations: string[] = [];
  for (const locale of locales) {
    const names = load(locale).toolDescriptions;
    for (const [tool, name] of Object.entries(en)) {
      if (names[tool]?.toLowerCase() !== name.toLowerCase())
        violations.push(`${locale} ${tool}: ${names[tool]}`);
    }
  }
  assert.deepEqual(violations, []);
});

function flatten(node: unknown, prefix = "", out = new Map<string, string>()) {
  if (typeof node === "string") out.set(prefix, node);
  else if (node && typeof node === "object") {
    for (const [key, child] of Object.entries(node)) {
      flatten(child, prefix ? `${prefix}.${key}` : key, out);
    }
  }
  return out;
}

// Translation used to split a path at "~/" and move the rest to the end of the sentence.
test("a file path under the home directory is the same in every locale", () => {
  const paths = [...flatten(load("en"))].flatMap(([key, value]) =>
    [...new Set(value.match(/~\/[.\w][\w./-]*\w/g) ?? [])].map((path) => ({ key, path }))
  );
  assert.ok(
    paths.some(({ key }) => key === "cliTools.toolDescriptions.mistral-vibe"),
    "expected the English catalog to name the Mistral Vibe config file"
  );
  const violations: string[] = [];
  for (const locale of locales) {
    const messages = flatten(load(locale));
    for (const { key, path: filePath } of paths) {
      const value = messages.get(key);
      if (value && !value.includes(filePath)) violations.push(`${locale} ${key}: ${value}`);
    }
  }
  assert.deepEqual(violations, []);
});

// A path that starts with "/" and stands on its own. URLs, "and/or" and "image/free-tier" are not routes.
const ROUTE = /(?<![\w./<>:~}*)\]-])\/[A-Za-z][\w.{}[\]:*-]*(?:\/[\w.{}[\]:*-]+)*\/?/g;

// This one shows a regular expression, not a route.
const NOT_A_ROUTE = new Set(["combos.agentFeaturesToolFilterRegex"]);

// "/modelo" and "/v1/models" both contain "/model", and neither of them is the route "/model".
// In the same way, "/v1/v1/messages" does not name "/v1/messages".
function names(value: string, route: string): boolean {
  const literal = route.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?<!/[\\w.-]*)${literal}(?![\\w/])`).test(value);
}

function slashesLeft(value: string, routes: string[]): number {
  let rest = value.replace(/https?:\/\/[^\s),;،]+/g, "");
  for (const route of routes) rest = rest.replaceAll(route, "");
  return rest.split("/").length - 1;
}

// Translation used to turn "/v1/models" into "/v1/modelos", an address that does not exist.
test("an API route is the same in every locale", () => {
  const routesByKey = [...flatten(load("en"))]
    .filter(([key]) => !NOT_A_ROUTE.has(key))
    .map(([key, value]) => {
      const found = (value.match(ROUTE) ?? []).map((route) => route.replace(/[.:]+$/, ""));
      const routes = [...new Set(found)].sort((a, b) => b.length - a.length);
      return { key, routes, slashes: slashesLeft(value, routes) };
    })
    .filter(({ routes }) => routes.length > 0);
  assert.ok(routesByKey.length > 100, "expected the English catalog to name many routes");
  const violations: string[] = [];
  for (const locale of locales) {
    const messages = flatten(load(locale));
    for (const { key, routes, slashes } of routesByKey) {
      const value = messages.get(key);
      if (!value || routes.every((route) => names(value, route))) continue;
      // Some older translations do not name the route at all. A slash left over means it was changed.
      const kept = routes.filter((route) => names(value, route));
      if (slashesLeft(value, kept) > slashes) violations.push(`${locale} ${key}: ${value}`);
    }
  }
  assert.deepEqual(violations, []);
});

// Translation left markers such as @@PH0@@ where a code span belongs. @@om-usage is a real command.
test("no locale shows an internal translation marker", () => {
  const violations: string[] = [];
  for (const locale of locales) {
    for (const [key, value] of flatten(load(locale))) {
      if (/@@\s*PH\s*\d/i.test(value)) violations.push(`${locale} ${key}: ${value}`);
    }
  }
  assert.deepEqual(violations, []);
});

// Commands the reader types, and other literals shown as code. Translation had turned "npm install" and "setup-crush" into words of
// the language, and the privacy page told people to run a command that does not exist.
const COMMANDS: Record<string, string[]> = {
  "cliTools.guides.opencode.steps.1.desc": ["npm install -g @opencode/cli@latest"],
  "cliTools.guides.crush.steps.1.desc": [
    "brew install charmbracelet/tap/crush",
    "npm install -g @charmland/crush",
  ],
  "cliTools.guides.crush.steps.4.desc": ["omniroute setup-crush"],
  "cliTools.guides.omp.steps.1.desc": [
    "curl -fsSL https://omp.sh/install | sh",
    "bun install -g @oh-my-pi/pi-coding-agent",
  ],
  "cliTools.guides.omp.steps.3.desc": ["omniroute setup-omp"],
  "cliTools.guides.omp.notes.2": [
    "omp models find PATTERN",
    "omniroute setup-omp --role ROLE=MODEL_ID",
  ],
  "cliTools.toolUseCases.mistral-vibe": ["`vibe`", "`vibe-acp`"],
  "cliTools.mistralVibeInstallHint": ["`vibe`", "`vibe-acp`"],
  "cliTools.piInstallCommand": ["npm install -g --ignore-scripts @earendil-works/pi-coding-agent"],
  "endpoint.cloudWorkerUnreachable": ["npm run dev", "/cloud"],
  "endpoint.mcpQuickStartStep1": ["omniroute --mcp"],
  "docs.protocolMcpStep1": ["omniroute --mcp"],
  "mcpDashboard.transportStdioDesc": ["omniroute --mcp"],
  "memory.engine.vectorStoreInstallHint": ["npm install sqlite-vec"],
  "settings.redisLauncherHint": ["omniroute redis up"],
  "contextRtk.learnCommandPlaceholder": ["npm install"],
  "legal.privacyRadarStarForget": ["omniroute radar star --forget"],
  "oauthModal.devinPasteDescription": ["devin auth login"],
  "oauthModal.claudeSetupTokenDescription": ["claude setup-token"],
  "oauthModal.step2Hint": ["<code>code#state</code>"],
  "docs.clientWindsurfBullet2": ["/v1/chat/completions", "/v1/responses"],
  "omniglyph.enableDescription": ["<code>omniglyph</code>"],
  "agentSkills.catalog.cli-health.description": [
    "`health`",
    "`health components`",
    "`health watch`",
  ],
};

// This translation leaves the subcommands out of the sentence.
const COMMANDS_LEFT_OUT = new Set(["pt agentSkills.catalog.cli-health.description"]);

test("a command to type is the same in every locale", () => {
  const english = flatten(load("en"));
  for (const [key, commands] of Object.entries(COMMANDS)) {
    for (const command of commands) {
      assert.ok(english.get(key)?.includes(command), `en ${key} no longer has: ${command}`);
    }
  }
  const violations: string[] = [];
  for (const locale of locales) {
    const messages = flatten(load(locale));
    for (const [key, commands] of Object.entries(COMMANDS)) {
      const value = messages.get(key);
      if (!value || COMMANDS_LEFT_OUT.has(`${locale} ${key}`)) continue;
      if (commands.some((command) => !value.includes(command))) {
        violations.push(`${locale} ${key}: ${value}`);
      }
    }
  }
  assert.deepEqual(violations, []);
});
