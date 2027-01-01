#!/usr/bin/env node
/**
 * Generates bin/cli/api-commands/<tag>.mjs from the OpenAPI spec.
 * Run: npm run build:cli-api
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from "node:fs";
import { join, dirname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import * as yaml from "js-yaml";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..", "..");
const SPEC_PATH = process.env.OPENAPI_SPEC || join(ROOT, "docs/openapi.yaml");
const OUT_DIR = process.env.OPENAPI_OUT_DIR || join(ROOT, "bin/cli/api-commands");

// Operations already covered by hand-crafted commands — skip in generated output.
const IGNORED_OP_IDS = new Set([
  "createChatCompletion",
  "streamChatCompletion",
  "listModels",
  "getModel",
  "createEmbedding",
  "createImage",
  "createImageEdit",
  "createImageVariation",
  "createTranscription",
  "createSpeech",
  "createModeration",
]);

function kebab(s) {
  return s
    .replace(/([A-Z])/g, (m) => "-" + m.toLowerCase())
    .replace(/^-/, "")
    .replace(/_/g, "-")
    .replace(/--+/g, "-");
}

function camelCase(s) {
  return s.replace(/[-_](\w)/g, (_, c) => c.toUpperCase());
}

// Text for a double-quoted literal. A folded YAML block ends in a newline, which
// is a syntax error there. Cut before escaping, so the cut never splits an escape.
function escapeStr(s) {
  const text = String(s || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 150);
  return JSON.stringify(text).slice(1, -1);
}

// "image[]" is a valid form field but not a valid JavaScript property. Drop the
// brackets. When the form also has the plain field ("image"), use --image-list.
function formFieldOption(name, properties) {
  const base = name.replace(/\[\]$/, "");
  const label = base !== name && Object.hasOwn(properties, base) ? `${base}-list` : base;
  const flag = kebab(label);
  return { flag, prop: camelCase(flag), label };
}

// Global CLI options (bin/cli/program.mjs) that a local generated option must
// never shadow: Commander's optsWithGlobals() lets a same-named local option
// overwrite the global one, which would redirect the management request.
const RESERVED_OPTION_PROPS = new Set([
  "baseUrl",
  "apiKey",
  "output",
  "quiet",
  "color",
  "timeout",
  "context",
  "lang",
]);

function queryOptionName(name) {
  const flag = kebab(name);
  const prop = camelCase(flag);
  if (flag === "base-url") return { flag: "target-base-url", prop: "targetBaseUrl" };
  if (RESERVED_OPTION_PROPS.has(prop)) {
    return { flag: `query-${flag}`, prop: `query${prop[0].toUpperCase()}${prop.slice(1)}` };
  }
  return { flag, prop };
}

if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });

const spec = yaml.load(readFileSync(SPEC_PATH, "utf8"));

// Minimal, scoped $ref resolver — only follows refs into components/parameters.
// This is not a generic dereferencer (no cycle handling, no cross-file refs):
// OpenAPI `parameters` entries in this spec only ever $ref a component parameter
// (see docs/openapi.yaml → components/parameters/ResourceId), so a full
// dereferencer would be scope creep. Without this, `p.in === "path"` silently
// drops every $ref'd path parameter (a bare `{ $ref }` object has no `.in`),
// which is what let generated PATCH/DELETE combo commands lose --id (#10955).
const PARAM_REF_PREFIX = "#/components/parameters/";
function resolveParam(p) {
  if (p && typeof p === "object" && typeof p.$ref === "string") {
    if (!p.$ref.startsWith(PARAM_REF_PREFIX)) {
      throw new Error(
        `Unsupported parameter $ref (only ${PARAM_REF_PREFIX}* is resolved): ${p.$ref}`
      );
    }
    const name = p.$ref.slice(PARAM_REF_PREFIX.length);
    const resolved = spec.components?.parameters?.[name];
    if (!resolved) {
      throw new Error(`Unresolvable parameter $ref: ${p.$ref}`);
    }
    return resolved;
  }
  return p;
}

// OpenAPI path-item parameters are inherited by every operation. An operation
// overrides the same (in, name) pair. Some management routes have placeholders
// without parameter declarations; the CLI still needs a required value for them.
function operationParameters(path, pathItem, operation) {
  const parameters = new Map();
  for (const parameter of [...(pathItem.parameters || []), ...(operation.parameters || [])]) {
    const resolved = resolveParam(parameter);
    parameters.set(`${resolved.in}:${resolved.name}`, resolved);
  }
  // Nested braces are malformed OpenAPI templates, not parameter names. Leave
  // their pre-existing literal behavior rather than generating invalid JS.
  for (const match of path.matchAll(/(?<!\{)\{([^{}]+)\}(?!\})/g)) {
    const name = match[1];
    const key = `path:${name}`;
    if (!parameters.has(key)) {
      parameters.set(key, {
        name,
        in: "path",
        required: true,
        description: `${name} path parameter`,
      });
    }
  }
  return [...parameters.values()];
}

// Infer missing OpenAPI request bodies from the route handler: some JSON
// mutations never declared requestBody in docs/openapi.yaml. Reading the route
// source keeps genuinely bodyless maintenance endpoints bodyless (and test
// fixtures without a route file fall back to the spec only).
function normalizePathPattern(path) {
  return path.replace(/\{[^}]+\}/g, "{}").replace(/\[[^\]]+\]/g, "{}");
}

function buildRouteFileMap() {
  const routes = new Map();
  const apiRoot = join(ROOT, "src", "app", "api");
  if (!existsSync(apiRoot)) return routes;
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (/^route\.(ts|tsx|mjs|js)$/.test(entry.name)) {
        const rel = full
          .slice(apiRoot.length + 1)
          .split(sep)
          .slice(0, -1)
          .join("/");
        routes.set(normalizePathPattern(`/api/${rel}`), full);
      }
    }
  };
  walk(apiRoot);
  return routes;
}

const ROUTE_FILE_MAP = buildRouteFileMap();
const HANDLER_RE = /\bexport\s+(?:async\s+)?(?:function|const)\s+(GET|POST|PUT|PATCH|DELETE)\b/g;

const JSON_BODY_READ_RE = /\b(?:request|req)\s*\.\s*json\s*\(/;
// Routes often parse JSON through a shared helper instead of reading the request
// inline. Match the common helper names used across src/app/api so mutations
// delegating to them still get an optional --body option.
const JSON_BODY_HELPER_RE =
  /\b(?:parseRequestBody|parseJsonBody|readJsonBody|readJsonBodyWithLimit|readState|validatedJsonBody)\s*\(/;

function operationReadsJsonBody(path, method) {
  const routeFile = ROUTE_FILE_MAP.get(normalizePathPattern(path));
  if (!routeFile) return false;
  const source = readFileSync(routeFile, "utf8");
  const handlers = [];
  HANDLER_RE.lastIndex = 0;
  let match;
  while ((match = HANDLER_RE.exec(source))) {
    handlers.push({ method: match[1], start: match.index });
  }
  const index = handlers.findIndex((entry) => entry.method === method.toUpperCase());
  if (index < 0) return false;
  const end = handlers[index + 1]?.start ?? source.length;
  const handlerSource = source.slice(handlers[index].start, end);
  return JSON_BODY_READ_RE.test(handlerSource) || JSON_BODY_HELPER_RE.test(handlerSource);
}

/** @type {Record<string, Array<{path: string, method: string, opId: string, op: object}>>} */
const byTag = {};

for (const [path, methods] of Object.entries(spec.paths || {})) {
  for (const [method, op] of Object.entries(methods)) {
    if (["parameters", "summary", "description", "servers"].includes(method)) continue;
    if (typeof op !== "object" || op === null) continue;
    if (IGNORED_OP_IDS.has(op.operationId)) continue;

    const rawTag = op.tags?.[0] || "uncategorized";
    const tag = rawTag
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
    const opId = op.operationId || `${method}-${path.replace(/[^a-z0-9]/gi, "-")}`;

    byTag[tag] = byTag[tag] || [];
    byTag[tag].push({ path, method, opId, op, params: operationParameters(path, methods, op) });
  }
}

const generatedTags = [];

for (const [tag, ops] of Object.entries(byTag)) {
  const fnName = `register_${tag.replace(/-/g, "_")}`;
  const hasMultipart = ops.some(
    ({ op }) =>
      op["x-cli-skip"] !== true &&
      Object.keys(op.requestBody?.content || {}).includes("multipart/form-data")
  );
  const apiImports = [
    "apiFetch",
    ...(hasMultipart ? ["getUploadMeta"] : []),
    "parseJsonBodyArg",
    "runApiCommand",
  ].join(", ");
  const lines = [
    `// AUTO-GENERATED from ${SPEC_PATH.replace(ROOT + "/", "")}. Do not edit.`,
    `import { ${apiImports} } from "../api.mjs";`,
    `import { emit } from "../output.mjs";`,
    `import { readFileSync } from "node:fs";`,
    ``,
    `export function ${fnName}(parent) {`,
    `  const tag = parent.command("${tag}").description("${escapeStr(ops[0]?.op?.tags?.[0] || tag)} endpoints");`,
  ];

  for (const { path, method, opId, op, params } of ops) {
    if (op["x-cli-skip"] === true) continue;
    const cmdName = kebab(opId);
    const pathParams = params.filter((p) => p.in === "path");
    const queryParams = params.filter((p) => p.in === "query");
    const headerParams = params.filter((p) => p.in === "header");
    const requestBody = op.requestBody || null;
    const contentTypes = requestBody ? Object.keys(requestBody.content || {}) : [];
    const multipartContent = contentTypes.includes("multipart/form-data")
      ? requestBody.content["multipart/form-data"]
      : null;
    const jsonContentType =
      contentTypes.find((ct) => ct === "application/json" || ct.endsWith("+json")) || null;
    const rawContentType = contentTypes.find(
      (ct) => ct !== "multipart/form-data" && ct !== "application/json" && !ct.endsWith("+json")
    );
    const methodLower = method.toLowerCase();
    const defaultBody =
      op["x-cli-default-body"] !== undefined ? String(op["x-cli-default-body"]) : null;
    // JSON mutations whose OpenAPI entry omits requestBody still get an optional
    // --body when the route handler reads a JSON body; genuinely bodyless
    // maintenance endpoints stay bodyless.
    const needsJsonBody =
      Boolean(jsonContentType) ||
      defaultBody !== null ||
      (!requestBody &&
        ["post", "put", "patch", "delete"].includes(methodLower) &&
        operationReadsJsonBody(path, method));
    const bodyKind = multipartContent
      ? "multipart"
      : rawContentType
        ? "raw"
        : needsJsonBody
          ? "json"
          : "none";
    const bodyRequired =
      Boolean(requestBody && requestBody.required === true) && defaultBody === null;
    const summary = escapeStr(op.summary || op.description || cmdName);

    const responseContentTypes = new Set();
    for (const response of Object.values(op.responses || {})) {
      for (const ct of Object.keys(response?.content || {})) responseContentTypes.add(ct);
    }
    const binaryQueryParam = op["x-cli-binary-response-query"] || null;
    const hasOutOption =
      Boolean(binaryQueryParam) ||
      [...responseContentTypes].some((ct) => ct !== "application/json" && !ct.endsWith("+json"));

    lines.push(`  tag.command("${cmdName}")`);
    lines.push(`    .description("${summary}")`);
    for (const p of pathParams) {
      lines.push(
        `    .requiredOption("--${kebab(p.name)} <${p.name}>", "${escapeStr(p.description)}")`
      );
    }
    for (const p of queryParams) {
      const { flag } = queryOptionName(p.name);
      const optFlag = p.required ? "requiredOption" : "option";
      if (p.schema?.type === "array") {
        lines.push(
          `    .${optFlag}("--${flag} <${p.name}>", "${escapeStr(p.description)}", (value, previous) => [...(previous ?? []), value])`
        );
      } else {
        lines.push(`    .${optFlag}("--${flag} <${p.name}>", "${escapeStr(p.description)}")`);
      }
    }
    for (const p of headerParams) {
      const optFlag = p.required ? "requiredOption" : "option";
      lines.push(
        `    .${optFlag}("--${kebab(p.name)} <value>", "${escapeStr(p.description || p.name)}")`
      );
    }
    if (bodyKind === "multipart") {
      const schema = multipartContent.schema || {};
      const requiredProps = new Set(Array.isArray(schema.required) ? schema.required : []);
      const properties = schema.properties || {};
      for (const [propName, propSchema] of Object.entries(properties)) {
        const schemaObj = propSchema || {};
        const isArray = schemaObj.type === "array";
        const isBinary = (isArray ? schemaObj.items : schemaObj)?.format === "binary";
        const optFlag = requiredProps.has(propName) ? "requiredOption" : "option";
        const { flag, label } = formFieldOption(propName, properties);
        const placeholder = isBinary ? "<path>" : `<${label}>`;
        const description = escapeStr(
          schemaObj.description ||
            (isBinary
              ? propName === "file"
                ? "Path to file to upload"
                : `Path to ${propName} upload`
              : `Form field ${propName}`)
        );
        const collect = isArray ? ", (value, previous) => [...(previous ?? []), value]" : "";
        lines.push(`    .${optFlag}("--${flag} ${placeholder}", "${description}"${collect})`);
      }
    } else if (bodyKind === "raw") {
      const rawFlag = bodyRequired ? "requiredOption" : "option";
      lines.push(`    .${rawFlag}("--file <path>", "Path to raw request body file")`);
    } else if (bodyKind === "json") {
      const bodyFlag = bodyRequired ? "requiredOption" : "option";
      lines.push(`    .${bodyFlag}("--body <jsonOrPath>", "JSON body or @path/to/file.json")`);
    }
    if (hasOutOption) {
      lines.push(`    .option("--out-file <file>", "Write the response body to a file")`);
    }
    lines.push(`    .action(async (opts, cmd) => {`);
    lines.push(`      const gOpts = cmd.optsWithGlobals();`);
    lines.push(
      `      if (cmd.getOptionValueSourceWithGlobals("timeout") !== "cli") delete gOpts.timeout;`
    );
    // Build URL with path param substitution (compat routes may target another path).
    lines.push(`      let url = "${op["x-cli-target-path"] || path}";`);
    for (const p of pathParams) {
      lines.push(
        `      url = url.replaceAll("{${p.name}}", encodeURIComponent(opts.${camelCase(kebab(p.name))} ?? ""));`
      );
    }
    // Build query string from query params
    if (queryParams.length > 0) {
      lines.push(`      const qs = new URLSearchParams();`);
      for (const p of queryParams) {
        const { prop } = queryOptionName(p.name);
        if (p.schema?.type === "array") {
          lines.push(
            `      if (opts.${prop} != null) {`,
            `        const values = Array.isArray(opts.${prop}) ? opts.${prop} : [opts.${prop}];`,
            `        for (const value of values) qs.append("${p.name}", String(value));`,
            `      }`
          );
        } else {
          lines.push(`      if (opts.${prop} != null) qs.set("${p.name}", String(opts.${prop}));`);
        }
      }
      lines.push(`      if (qs.toString()) url += "?" + qs.toString();`);
    }

    const needsHeaders = headerParams.length > 0 || bodyKind === "raw";
    if (needsHeaders) {
      lines.push(`      const headers = {};`);
      for (const p of headerParams) {
        const prop = camelCase(kebab(p.name));
        lines.push(`      if (opts.${prop} != null) headers["${p.name}"] = String(opts.${prop});`);
      }
      if (bodyKind === "raw") {
        const contentTypeLine = `headers["content-type"] = "${escapeStr(rawContentType)}";`;
        lines.push(
          bodyRequired
            ? `      ${contentTypeLine}`
            : `      if (opts.file != null) ${contentTypeLine}`
        );
      }
    }

    // Body handling + dispatch via shared runner (see bin/cli/api.mjs).
    const dispatchOpts = [`method: "${method.toUpperCase()}"`];
    if (bodyKind === "json") {
      const bodyExpr =
        defaultBody !== null
          ? `parseJsonBodyArg(opts.body ?? ${JSON.stringify(defaultBody)}, readFileSync)`
          : `parseJsonBodyArg(opts.body, readFileSync)`;
      lines.push(`      const body = ${bodyExpr};`);
      dispatchOpts.push("body");
    } else if (bodyKind === "multipart") {
      lines.push(`      const form = new FormData();`);
      const schema = multipartContent.schema || {};
      const properties = schema.properties || {};
      for (const [propName, propSchema] of Object.entries(properties)) {
        const { prop } = formFieldOption(propName, properties);
        if (propSchema?.type === "array") {
          lines.push(`      for (const value of opts.${prop} ?? []) {`);
          if (propSchema.items?.format === "binary") {
            lines.push(
              `        const upload = getUploadMeta(value);`,
              `        form.append("${propName}", new Blob([readFileSync(value)], { type: upload.contentType }), upload.filename);`
            );
          } else {
            lines.push(`        form.append("${propName}", String(value));`);
          }
          lines.push(`      }`);
        } else if ((propSchema || {}).format === "binary") {
          lines.push(
            `      if (opts.${prop} != null) {`,
            `        const ${prop}Upload = getUploadMeta(opts.${prop});`,
            `        form.append("${propName}", new Blob([readFileSync(opts.${prop})], { type: ${prop}Upload.contentType }), ${prop}Upload.filename);`,
            `      }`
          );
        } else {
          lines.push(
            `      if (opts.${prop} != null) form.append("${propName}", String(opts.${prop}));`
          );
        }
      }
      dispatchOpts.push("body: form");
    } else if (bodyKind === "raw") {
      if (bodyRequired) {
        lines.push(`      const rawBody = readFileSync(opts.file);`);
      } else {
        lines.push(
          `      let rawBody;`,
          `      if (opts.file != null) rawBody = readFileSync(opts.file);`
        );
      }
      dispatchOpts.push("body: rawBody");
    }
    if (needsHeaders) dispatchOpts.push("headers");
    if (binaryQueryParam) {
      const binaryProp = queryOptionName(binaryQueryParam).prop;
      dispatchOpts.push(`...(opts.${binaryProp} != null ? { binary: true } : {})`);
    }
    if (hasOutOption) dispatchOpts.push("outFile: opts.outFile");
    lines.push(`      await runApiCommand(url, { ${dispatchOpts.join(", ")} }, gOpts, emit);`);
    lines.push(`    });`);
  }

  lines.push(`}`);

  const content = lines.join("\n") + "\n";
  writeFileSync(join(OUT_DIR, `${tag}.mjs`), content);
  generatedTags.push(tag);
  console.log(`[generate] ${tag}.mjs — ${ops.length} operations`);
}

// Generate registry
const registryLines = [
  `// AUTO-GENERATED. Do not edit.`,
  ...generatedTags.map((t) => `import { register_${t.replace(/-/g, "_")} } from "./${t}.mjs";`),
  ``,
  `export const API_TAGS = ${JSON.stringify(generatedTags)};`,
  ``,
  `export function registerApiCommands(program) {`,
  `  const api = program`,
  `    .command("api")`,
  `    .description("Direct REST API access (generated from OpenAPI spec)");`,
  `  api`,
  `    .command("tags")`,
  `    .description("List available API tag groups")`,
  `    .action(() => { API_TAGS.forEach((t) => console.log(t)); });`,
  ...generatedTags.map((t) => `  register_${t.replace(/-/g, "_")}(api);`),
  `}`,
];

writeFileSync(join(OUT_DIR, "registry.mjs"), registryLines.join("\n") + "\n");
console.log(`[generate] registry.mjs — ${generatedTags.length} tags`);
console.log("[generate] Done.");
