/**
 * A key's model list must hold on every route that dispatches the requested model itself.
 *
 * The policy used to skip the model check whenever the requested model resolved to a combo
 * (exact name, "combo/<name>" or a model-to-combo glob mapping). Only the chat pipeline routes
 * through the glob mapping and re-checks the resolved targets afterwards; every other route
 * either runs a combo by its exact stored name or dispatches the model as-is. These tests pin
 * the per-route `comboRouting` contract at the policy level and on the route sources.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";

const directory = mkdtempSync(join(tmpdir(), "key-combo-routing-scope-"));
process.env.DATA_DIR = directory;
process.env.API_KEY_SECRET = "key-combo-routing-scope-fixture-only";

const { enforceApiKeyPolicy } = await import("../../src/shared/utils/apiKeyPolicy.ts");
const { gateBifrostFastPath } =
  await import("../../src/shared/services/bifrost/bifrostFastPathGate.ts");
const keys = await import("../../src/lib/db/apiKeys.ts");
const combos = await import("../../src/lib/db/combos.ts");
const mappings = await import("../../src/lib/db/modelComboMappings.ts");
const core = await import("../../src/lib/db/core.ts");

const ALLOWED_MODEL = "openai/gpt-4o-mini";
/** Not in the key's list, but a glob mapping sends it to a combo. */
const GLOB_MAPPED_MODEL = "blocked-model-1";
/** A stored combo with a bare name: the media routes run it as a combo. */
const BARE_COMBO = "team-combo";
/** A stored combo whose name has a slash: bare-name routes dispatch it as provider/model. */
const SLASH_COMBO = "openai/gpt-5-team";

type ComboRouting = "full" | "exact" | "exact-bare" | "exact-or-prefixed" | "none";

let restrictedKey = "";
let namedCombosKey = "";

test.before(async () => {
  const globTarget = await combos.createCombo({
    name: "glob-target",
    strategy: "priority",
    models: [ALLOWED_MODEL],
  });
  await combos.createCombo({ name: BARE_COMBO, strategy: "priority", models: [ALLOWED_MODEL] });
  await combos.createCombo({ name: SLASH_COMBO, strategy: "priority", models: [ALLOWED_MODEL] });
  await mappings.createModelComboMapping({
    pattern: "blocked-model-*",
    comboId: globTarget.id as string,
  });
  // Default combo grant ("combo/*"): the combo check passes and names the mapped combo.
  restrictedKey = (
    await keys.createApiKey("combo-routing-scope", "fixture-machine", [], {
      modelAccessMode: "restricted",
      allowedModels: [ALLOWED_MODEL],
    })
  ).key;
  // Explicit combo grant that includes every combo used here.
  namedCombosKey = (
    await keys.createApiKey("combo-routing-scope-named", "fixture-machine", [], {
      modelAccessMode: "restricted",
      allowedModels: [ALLOWED_MODEL],
      allowedCombos: ["glob-target", BARE_COMBO, SLASH_COMBO],
    })
  ).key;
});

test.after(() => {
  core.resetDbInstance();
  rmSync(directory, { recursive: true, force: true });
});

async function statusFor(
  key: string,
  path: string,
  model: string,
  comboRouting?: ComboRouting
): Promise<number | null> {
  const request = new Request(`http://localhost${path}`, {
    method: "POST",
    headers: { authorization: `Bearer ${key}` },
  });
  const options = comboRouting ? { comboRouting } : undefined;
  const policy = await enforceApiKeyPolicy(request, model, options);
  return policy.rejection ? policy.rejection.status : null;
}

const FAMILIES: Array<{ family: string; mode: ComboRouting | undefined; paths: string[] }> = [
  { family: "chat pipeline", mode: "full", paths: ["/v1/chat/completions", "/v1/responses"] },
  { family: "embeddings", mode: "exact-or-prefixed", paths: ["/v1/embeddings"] },
  {
    family: "media routes that run a combo by its bare name",
    mode: "exact-bare",
    paths: [
      "/v1/rerank",
      "/v1/audio/speech",
      "/v1/audio/transcriptions",
      "/v1/audio/translations",
      "/v1/images/generations",
      "/v1/images/edits",
      "/v1/videos/generations",
      "/v1/music/generations",
      "/v1/ocr",
      "/v1/music",
      "/v1/sound-generation",
    ],
  },
  { family: "web routes that run any stored combo name", mode: "exact", paths: ["/v1/search"] },
  {
    family: "direct dispatch (explicit none)",
    mode: "none",
    paths: ["/v1/chat/completions", "/v1/moderations", "/v1/images/upscale"],
  },
  {
    family: "direct dispatch (default)",
    mode: undefined,
    paths: [
      "/v1/moderations",
      "/v1/classify",
      "/v1/providers/openai/embeddings",
      "/v1/providers/openai/images/generations",
      "/v1/images/upscale",
      "/v1/music/detailed",
      "/v1/fal/run",
      "/v1/decisions",
      "/v1/systemone/chat",
      "/api/internal/codex-responses-ws",
      "/v1/session-leases",
    ],
  },
];

/** null = admitted, 403 = rejected. */
const EXPECTED: Record<string, Record<string, number | null>> = {
  full: {
    [ALLOWED_MODEL]: null,
    [GLOB_MAPPED_MODEL]: null,
    [BARE_COMBO]: null,
    [`combo/${BARE_COMBO}`]: null,
  },
  "exact-or-prefixed": {
    [ALLOWED_MODEL]: null,
    [GLOB_MAPPED_MODEL]: 403,
    [BARE_COMBO]: null,
    [`combo/${BARE_COMBO}`]: null,
    [SLASH_COMBO]: 403,
  },
  "exact-bare": {
    [ALLOWED_MODEL]: null,
    [GLOB_MAPPED_MODEL]: 403,
    [BARE_COMBO]: null,
    [`combo/${BARE_COMBO}`]: 403,
    [SLASH_COMBO]: 403,
  },
  exact: {
    [ALLOWED_MODEL]: null,
    [GLOB_MAPPED_MODEL]: 403,
    [BARE_COMBO]: null,
    [`combo/${BARE_COMBO}`]: 403,
    [SLASH_COMBO]: null,
  },
  none: {
    [ALLOWED_MODEL]: null,
    [GLOB_MAPPED_MODEL]: 403,
    [BARE_COMBO]: 403,
    [`combo/${BARE_COMBO}`]: 403,
    [SLASH_COMBO]: 403,
  },
};

for (const { family, mode, paths } of FAMILIES) {
  for (const [keyLabel, pickKey] of [
    ["default combo grant", () => restrictedKey],
    ["named combo grant", () => namedCombosKey],
  ] as const) {
    test(`${family}: model list vs combo shortcut (${keyLabel})`, async () => {
      const expected = EXPECTED[mode ?? "none"];
      for (const path of paths) {
        for (const [model, status] of Object.entries(expected)) {
          assert.equal(
            await statusFor(pickKey(), path, model, mode),
            status,
            `${path} ${model} (comboRouting=${mode ?? "default"})`
          );
        }
      }
    });
  }
}

test("a combo the key's combo list excludes stays refused on every route", async () => {
  const key = (
    await keys.createApiKey("combo-routing-scope-no-glob", "fixture-machine", [], {
      modelAccessMode: "restricted",
      allowedModels: [ALLOWED_MODEL],
      allowedCombos: [BARE_COMBO],
    })
  ).key;
  for (const mode of ["full", "exact", "exact-bare", "exact-or-prefixed", "none"] as const) {
    assert.equal(await statusFor(key, "/v1/embeddings", GLOB_MAPPED_MODEL, mode), 403, mode);
  }
});

// The Bifrost sidecar sends the requested model as-is. A model the chat router runs as a
// combo goes to the native pipeline instead (allow: false), which routes it and applies the
// full policy; any other model is checked against the key's model list.
test("Bifrost fast path: combos go native, direct models face the model list", async () => {
  const gate = async (model: string) => {
    const result = await gateBifrostFastPath(
      new Request("http://localhost/v1/chat/completions", {
        method: "POST",
        headers: { authorization: `Bearer ${restrictedKey}` },
      }),
      { model, messages: [] }
    );
    return { status: result.rejection?.status ?? null, allow: result.allow };
  };
  for (const model of [BARE_COMBO, `combo/${BARE_COMBO}`, GLOB_MAPPED_MODEL]) {
    assert.deepEqual(await gate(model), { status: null, allow: false }, model);
  }
  assert.deepEqual(await gate("openai/gpt-4.1"), { status: 403, allow: false });
  assert.deepEqual(await gate(ALLOWED_MODEL), { status: null, allow: true });
});

// ── Route contract ─────────────────────────────────────────────────────────────
// Every route that names a model to the policy must say how it routes combos. A route
// absent from this table may only use the default (no shortcut) or "none".

const ROUTE_COMBO_ROUTING: Record<string, Array<string | null>> = {
  "src/sse/handlers/chat.ts": ['"full"'],
  // Token counting answers locally and mirrors the /v1/responses policy boundary.
  "src/app/api/v1/responses/input_tokens/route.ts": ['"full"'],
  // Self-hosted divert: answers every request without the combo router.
  "src/app/api/v1/chat/completions/handler.ts": ['"none"'],
  "src/shared/services/bifrost/bifrostFastPathGate.ts": ['"none"'],
  "src/app/api/v1/embeddings/route.ts": ['"exact-or-prefixed"'],
  "src/app/api/v1/rerank/route.ts": ['"exact-bare"'],
  "src/app/api/v1/audio/speech/route.ts": ['"exact-bare"'],
  "src/app/api/v1/audio/transcriptions/route.ts": ['"exact-bare"'],
  "src/app/api/v1/audio/translations/route.ts": ['"exact-bare"'],
  "src/app/api/v1/images/generations/route.ts": ['"exact-bare"'],
  // The second call runs only when the model is not a stored combo name.
  "src/app/api/v1/images/edits/route.ts": ['"exact-bare"', null],
  "src/app/api/v1/videos/generations/route.ts": ['"exact-bare"'],
  "src/app/api/v1/music/generations/route.ts": ['"exact-bare"'],
  "src/app/api/v1/ocr/route.ts": ['"exact-bare"'],
  "src/app/api/v1/music/route.ts": ['"exact-bare"'],
  "src/app/api/v1/sound-generation/route.ts": ['"exact-bare"'],
  "src/app/api/v1/search/route.ts": ['body.model ? "exact" : "none"'],
  "src/app/api/v1/web/fetch/route.ts": ['body.model ? "exact" : "none"'],
};

/** The options-forwarding wrapper and the policy module itself. */
const NOT_CALL_SITES = new Set([
  "src/shared/utils/apiKeyPolicy.ts",
  "src/app/api/v1/_shared/keyScopedRoute.ts",
]);

function listCallerFiles(): string[] {
  const out = execFileSync(
    "git",
    ["grep", "-lE", "enforceApiKeyPolicy(WithScope)?\\(", "--", "src", "open-sse"],
    { encoding: "utf8" }
  );
  return out
    .split("\n")
    .map((line) => line.trim())
    .filter((file) => /\.(ts|tsx)$/.test(file) && !NOT_CALL_SITES.has(file));
}

/** The argument text of each real call (comments, imports and type positions skipped). */
function callArguments(source: string): string[] {
  const calls: string[] = [];
  const pattern = /\benforceApiKeyPolicy(?:WithScope)?\(/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(source))) {
    const lineStart = source.lastIndexOf("\n", match.index) + 1;
    const linePrefix = source.slice(lineStart, match.index).trim();
    if (linePrefix.startsWith("*") || linePrefix.startsWith("//") || linePrefix.includes("`")) {
      continue;
    }
    if (/(function|typeof)\s*$/.test(linePrefix)) continue;
    let depth = 1;
    let index = match.index + match[0].length;
    const start = index;
    while (index < source.length && depth > 0) {
      const char = source[index];
      if (char === "(") depth++;
      else if (char === ")") depth--;
      index++;
    }
    const args = source.slice(start, index - 1);
    if (args.trim() === "") continue;
    calls.push(args);
  }
  return calls;
}

function comboRoutingOf(args: string): string | null {
  const found = /comboRouting:\s*([^,}\n]+(?:\?[^,}\n]+:[^,}\n]+)?)/.exec(args);
  return found ? found[1].trim().replace(/\s+/g, " ") : null;
}

test("route contract: every policy caller passes the combo routing it actually performs", () => {
  const files = listCallerFiles();
  for (const file of Object.keys(ROUTE_COMBO_ROUTING)) {
    assert.ok(files.includes(file), `${file} no longer calls the policy; update the table`);
  }
  for (const file of files) {
    const actual = callArguments(readFileSync(file, "utf8")).map(comboRoutingOf);
    const expected = ROUTE_COMBO_ROUTING[file];
    if (expected) {
      assert.deepEqual(actual, expected, `${file} comboRouting per call`);
      continue;
    }
    for (const value of actual) {
      assert.ok(
        value === null || value === '"none"',
        `${file} passes comboRouting ${value}; only routes in the table may grant a combo shortcut`
      );
    }
  }
});
