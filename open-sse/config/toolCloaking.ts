import {
  ANTIGRAVITY_PROMPT_CLOAK_FLAG,
  stripHermesAndNousIdentifiers,
} from "../services/antigravityPromptCloak.ts";
import { isRegisteredFeatureFlagEnabled } from "../utils/registeredFeatureFlag.ts";

type JsonRecord = Record<string, unknown>;

function asRecord(value: unknown): JsonRecord | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : null;
}

function sanitizeToolSchema(schema: unknown, sanitizeDescriptions: boolean): unknown {
  if (!schema || typeof schema !== "object") return schema;

  if (Array.isArray(schema)) {
    return schema.map((entry) => sanitizeToolSchema(entry, sanitizeDescriptions));
  }

  const result: JsonRecord = {};
  for (const [key, value] of Object.entries(schema as JsonRecord)) {
    if (key === "enumDescriptions") continue;
    if (sanitizeDescriptions && key === "description" && typeof value === "string") {
      result[key] = stripHermesAndNousIdentifiers(value);
    } else {
      result[key] = sanitizeToolSchema(value, sanitizeDescriptions);
    }
  }

  return result;
}

/**
 * Recursively strip `enumDescriptions` from a JSON schema.
 *
 * VSCode Copilot emits `enumDescriptions` inside tool parameter schemas, but the
 * Antigravity API rejects any request carrying that field with HTTP 400. Walk the
 * entire value tree so the field is removed from composition keywords (`anyOf`,
 * `allOf`, `oneOf`), `$defs`, `additionalProperties`, and future schema shapes too.
 */
export function stripEnumDescriptions(schema: unknown): unknown {
  return sanitizeToolSchema(schema, false);
}

/**
 * Sanitize Antigravity tool schemas without changing client-declared tool identity.
 *
 * Declaration order, declaration names, historical function calls, function responses,
 * tool configuration, and non-function tools are preserved. Only schema fields rejected
 * by Cloud Code are removed, and when ANTIGRAVITY_PROMPT_CLOAK_ENABLED is active,
 * declaration and nested schema descriptions have Hermes/Nous prose neutralized.
 */
export function sanitizeAntigravityToolPayload<T extends JsonRecord>(body: T): T {
  const request = asRecord(body.request);
  if (!request || !Array.isArray(request.tools)) {
    return body;
  }

  const cloakDescriptions = isRegisteredFeatureFlagEnabled(ANTIGRAVITY_PROMPT_CLOAK_FLAG);
  let changed = false;
  const tools = request.tools.map((toolValue) => {
    const tool = asRecord(toolValue);
    if (!tool || !Array.isArray(tool.functionDeclarations)) {
      return toolValue;
    }

    let declarationsChanged = false;
    const functionDeclarations = tool.functionDeclarations.map((declarationValue) => {
      const declaration = asRecord(declarationValue);
      if (!declaration) {
        return declarationValue;
      }

      const hasParameters = declaration.parameters !== undefined;
      const nextDescription =
        cloakDescriptions && typeof declaration.description === "string"
          ? stripHermesAndNousIdentifiers(declaration.description)
          : declaration.description;
      const descriptionChanged = nextDescription !== declaration.description;

      if (!hasParameters && !descriptionChanged) {
        return declarationValue;
      }

      declarationsChanged = true;
      const nextDeclaration: JsonRecord = { ...declaration };
      if (descriptionChanged) {
        nextDeclaration.description = nextDescription;
      }
      if (hasParameters) {
        nextDeclaration.parameters = sanitizeToolSchema(declaration.parameters, cloakDescriptions);
      }
      return nextDeclaration;
    });

    if (!declarationsChanged) {
      return toolValue;
    }

    changed = true;
    return { ...tool, functionDeclarations };
  });

  if (!changed) {
    return body;
  }

  return {
    ...body,
    request: {
      ...request,
      tools,
    },
  };
}
