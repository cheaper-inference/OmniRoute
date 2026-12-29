import Ajv, { type ValidateFunction } from "ajv";
import Ajv2019 from "ajv/dist/2019.js";
import Ajv2020 from "ajv/dist/2020.js";

export interface OpenAIToolDef {
  type?: string;
  function?: { name?: string; description?: string; parameters?: unknown };
}

const compilerOptions = {
  strict: false,
  allErrors: false,
  validateFormats: false,
  addUsedSchema: false,
} as const;
const toolValidatorCache = new WeakMap<object, Map<object, ValidateFunction | null>>();

function createSchemaCompiler(dialect: unknown) {
  if (dialect === undefined) return new Ajv2020(compilerOptions);
  if (typeof dialect !== "string") return null;

  switch (dialect.replace(/#\/?$/, "")) {
    case "http://json-schema.org/draft-07/schema":
      return new Ajv(compilerOptions);
    case "https://json-schema.org/draft/2019-09/schema":
      return new Ajv2019(compilerOptions);
    case "http://json-schema.org/schema":
    case "https://json-schema.org/draft/2020-12/schema":
      return new Ajv2020(compilerOptions);
    default:
      return null;
  }
}

function compileToolSchema(schema: Record<string, unknown>): ValidateFunction | null {
  if (schema.$async) return null;
  try {
    // Ajv retains generated validators even after removing a registered schema. Each
    // compiler lives only with this validator, which is held by the active tools array.
    return createSchemaCompiler(schema.$schema)?.compile(schema) ?? null;
  } catch {
    return null;
  }
}

function requestedToolDefinition(requestedTools: unknown, name: string): OpenAIToolDef | null {
  if (!Array.isArray(requestedTools)) return null;
  return (requestedTools as OpenAIToolDef[]).find((tool) => tool?.function?.name === name) ?? null;
}

export function validateToolArguments(
  requestedTools: unknown,
  name: string,
  args: Record<string, unknown>
): boolean {
  const definition = requestedToolDefinition(requestedTools, name);
  if (!definition) return false;
  const schema = definition.function?.parameters;
  if (schema === undefined || schema === true) return true;
  if (!schema || typeof schema !== "object" || Array.isArray(schema)) return false;

  let validators = toolValidatorCache.get(requestedTools as object);
  if (!validators) {
    validators = new Map();
    toolValidatorCache.set(requestedTools as object, validators);
  }
  let validate = validators.get(schema);
  if (validate === undefined) {
    validate = compileToolSchema(schema as Record<string, unknown>);
    validators.set(schema, validate);
  }
  return validate ? validate(args) === true : false;
}
