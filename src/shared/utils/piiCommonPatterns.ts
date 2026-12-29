/**
 * Built-in PII patterns without a validator that BOTH sanitizers run: the response side
 * (`src/lib/piiSanitizer.ts`) and the request side (`src/shared/utils/inputSanitizer.ts`).
 * One definition per type, so every id that `src/shared/constants/piiTypes.ts` offers for
 * these five matches the same text on both sides.
 *
 * Masking stays opt-in (PII_REDACTION_ENABLED / PII_RESPONSE_SANITIZATION, both default
 * off); nothing here turns it on.
 *
 * Quantifiers are bounded, except the trailing `{20,}` of `api_key_generic`: one character
 * class after a fixed prefix, so the scan stays linear.
 *
 * @module shared/utils/piiCommonPatterns
 */

interface SharedPiiPatternDef {
  regex: RegExp;
  replacement: string;
  severity: "high" | "medium" | "low";
}

const SHARED_PII_PATTERNS = {
  phone_us: {
    regex:
      /(?<=^|[^A-Za-z0-9])(?:\+?1[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}(?=$|[^A-Za-z0-9])/g,
    replacement: "[PHONE_REDACTED]",
    severity: "medium",
  },
  ip_address: {
    regex: /(?<=^|[^A-Za-z0-9])(?:\d{1,3}\.){3}\d{1,3}(?=$|[^A-Za-z0-9])/g,
    replacement: "[IP_REDACTED]",
    severity: "low",
  },
  ipv6_address: {
    // The bare `::` alternative is deliberately absent. `::` on its own is the
    // IPv6 unspecified address — never a usable host address — while a double
    // colon is load-bearing syntax in Python (`s[::-1]`), Rust (`::std`), C++
    // (`std::`), Haskell (`x :: Int`), Elixir, Scala and Markdown (`:::note`).
    // Matching it rewrote generated code to `[IP_REDACTED]`, and the result is
    // usually still syntactically valid (a function definition that is never
    // called), so downstream execution gates reported success on broken code.
    // The lookbehind admits a preceding `[` only when that bracket is itself
    // preceded by a non-alphanumeric character, so a URL literal
    // (`http://[::1]:8080/`) is still matched while a subscript (`s[::1]`) is
    // not. Every `::`-bearing IPv6 form is still caught: `::1`, `fe80::1`,
    // `::ffff:0:0`, `[::1]`.
    regex:
      /(?<=^|[^A-Za-z0-9:\[]|[^A-Za-z0-9]\[)(?:[0-9a-fA-F]{1,4}(?::[0-9a-fA-F]{1,4}){7}|(?:[0-9a-fA-F]{1,4}:){1,7}:|::(?:[0-9a-fA-F]{1,4}:){0,6}[0-9a-fA-F]{1,4}|[0-9a-fA-F]{1,4}::(?:[0-9a-fA-F]{1,4}:){0,5}[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){2}:(?:[0-9a-fA-F]{1,4}:){0,4}[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){3}:(?:[0-9a-fA-F]{1,4}:){0,3}[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){4}:(?:[0-9a-fA-F]{1,4}:){0,2}[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){5}:(?:[0-9a-fA-F]{1,4}:){0,1}[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){6}:[0-9a-fA-F]{1,4})(?=$|[^A-Za-z0-9])(?!:[0-9a-fA-F:])/g,
    replacement: "[IP_REDACTED]",
    severity: "low",
  },
  aws_key: {
    regex: /(?<=^|[^A-Za-z0-9])AKIA[0-9A-Z]{16}(?=$|[^A-Za-z0-9])/g,
    replacement: "[AWS_KEY_REDACTED]",
    severity: "high",
  },
  api_key_generic: {
    regex: /(?<=^|[^A-Za-z0-9])(?:sk|pk|api|key|token)[_-][a-zA-Z0-9]{20,}(?=$|[^A-Za-z0-9])/gi,
    replacement: "[API_KEY_REDACTED]",
    severity: "high",
  },
} satisfies Record<string, SharedPiiPatternDef>;

export type SharedPiiPatternName = keyof typeof SHARED_PII_PATTERNS;

export interface CompiledSharedPiiRule extends SharedPiiPatternDef {
  name: SharedPiiPatternName;
}

/**
 * A fresh copy of one shared pattern. Each sanitizer keeps its own, because the regexes are
 * global and carry `lastIndex` state.
 */
export function buildSharedPiiRule(name: SharedPiiPatternName): CompiledSharedPiiRule {
  const def: SharedPiiPatternDef = SHARED_PII_PATTERNS[name];
  return {
    name,
    regex: new RegExp(def.regex.source, def.regex.flags),
    replacement: def.replacement,
    severity: def.severity,
  };
}
