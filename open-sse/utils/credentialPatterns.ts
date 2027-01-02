/** Pure credential signatures shared by guardrails and public error sanitization. */
export type CredentialScannerDescriptor =
  | { kind: "fixed"; prefixes: readonly string[]; width: number }
  | {
      kind: "run";
      prefixes: readonly string[];
      alphabet: string;
      minimum: number;
      boundary?: "word" | "alnum";
    }
  | { kind: "pem"; prefixes: readonly string[]; endings: readonly string[] }
  | { kind: "jwt" | "connection" | "label" | "header"; prefixes: readonly string[] };

const PEM_LABELS = ["", "RSA ", "EC ", "DSA ", "OPENSSH ", "PGP "] as const;

export interface CredentialPattern {
  name: string;
  regex: RegExp;
  replacement: string;
  scan: CredentialScannerDescriptor;
}

/** Terminal credential key words, shared so the regex and text-scanner lanes cannot drift.
 * `private_key` is not one of them: a PEM block has its own pattern, and a bare
 * `private_key: <value>` is prose the catalog leaves alone. The assignment form still masks
 * through the scanner's field suffix. */
// Key word, then the separator and an optional opening quote. The lookbehind lets a match start
// only at the start of a key word, so the scan stays linear on long runs of word characters.
const SEPARATORS = ["", "_", "-"];
const SECRET_LABEL_WORDS = [
  "password",
  "passwd",
  "secret",
  ...SEPARATORS.map((separator) => `secret${separator}key`),
  ...SEPARATORS.flatMap((first) => SEPARATORS.map((second) => `secret${first}access${second}key`)),
  ...SEPARATORS.map((separator) => `api${separator}key`),
  ...["access", "refresh", "auth"].flatMap((word) =>
    SEPARATORS.map((separator) => `${word}${separator}token`)
  ),
];

/** The same words the catalog regex uses, derived so the two lanes cannot drift apart. */
export const SECRET_LABEL_KEYWORDS = SECRET_LABEL_WORDS.join("|");

/** Label words whose trailing fragments must stay joined across streamed metadata values. */
export const CREDENTIAL_LABEL_WORDS = [...SECRET_LABEL_WORDS, "authorization", "x-api-key"];

const SECRET_LABEL =
  String.raw`(?<![A-Za-z0-9_-])[A-Za-z0-9_-]*` +
  `(?:${SECRET_LABEL_KEYWORDS})` +
  String.raw`["']?\s*[:=]\s*["']?`;
const SECRET_VALUE_CHAR = String.raw`[A-Za-z0-9._~+/=!@#$%^*:-]`;

/** A label and a value that is still shorter than a match: the stream must not emit it yet. */
export const LABELLED_SECRET_TAIL = new RegExp(`${SECRET_LABEL}${SECRET_VALUE_CHAR}{0,11}$`, "i");

export const CREDENTIAL_PATTERNS = [
  {
    name: "openai_proj",
    scan: { kind: "run", prefixes: ["sk-proj-"], alphabet: "A-Za-z0-9_-", minimum: 20 },
    regex: /sk-proj-[A-Za-z0-9_-]{20,}/g,
    replacement: "[REDACTED:openai]",
  },
  {
    name: "openai",
    scan: { kind: "fixed", prefixes: ["sk-"], width: 51 },
    regex: /\bsk-[A-Za-z0-9]{48}\b/g,
    replacement: "[REDACTED:openai]",
  },
  {
    name: "anthropic",
    scan: {
      kind: "run",
      prefixes: [
        "sk-ant-api-",
        "sk-ant-api0-",
        "sk-ant-api1-",
        "sk-ant-api2-",
        "sk-ant-api3-",
        "sk-ant-api4-",
        "sk-ant-api5-",
        "sk-ant-api6-",
        "sk-ant-api7-",
        "sk-ant-api8-",
        "sk-ant-api9-",
      ],
      alphabet: "A-Za-z0-9_-",
      minimum: 20,
    },
    regex: /sk-ant-api[0-9]?-[A-Za-z0-9_-]{20,}/g,
    replacement: "[REDACTED:anthropic]",
  },
  {
    name: "anthropic_alt",
    scan: { kind: "run", prefixes: ["sk-ant-"], alphabet: "A-Za-z0-9_-", minimum: 20 },
    regex: /sk-ant-[A-Za-z0-9_-]{20,}/g,
    replacement: "[REDACTED:anthropic]",
  },
  // GHSA-r4q7-7f24-m29p: Groq (`gsk_` + 52) and xAI (`xai-` + 80) had no entry, so both
  // the opt-in guardrail and the public error sanitizer echoed them verbatim. Lower bound
  // only, for the same reason as `google` below — an error body that over-redacts a
  // look-alike costs nothing; one that under-redacts leaks a credential.
  {
    name: "groq",
    scan: { kind: "run", prefixes: ["gsk_"], alphabet: "A-Za-z0-9", minimum: 20, boundary: "word" },
    regex: /\bgsk_[A-Za-z0-9]{20,}/g,
    replacement: "[REDACTED:groq]",
  },
  {
    name: "xai",
    scan: { kind: "run", prefixes: ["xai-"], alphabet: "A-Za-z0-9", minimum: 20, boundary: "word" },
    regex: /\bxai-[A-Za-z0-9]{20,}/g,
    replacement: "[REDACTED:xai]",
  },
  // Same family: house access tokens (`oma_live_` + base64url, 43 chars in
  // production) had no entry either. `{20,}` spares the short placeholders
  // quoted in setup guides (`oma_live_xxx`) and short test fixtures.
  {
    name: "oma_live",
    scan: {
      kind: "run",
      prefixes: ["oma_live_"],
      alphabet: "A-Za-z0-9_-",
      minimum: 20,
      boundary: "word",
    },
    regex: /\boma_live_[A-Za-z0-9_-]{20,}/g,
    replacement: "[REDACTED:oma]",
  },
  // {20,} rather than the exact {35} of a standard 39-char Google API key. #12506 added
  // this pattern with the exact length; #12620 landed the anti-drift test that asserts
  // /\bAIza[A-Za-z0-9_-]{20,}/ must not survive. Anything shorter or longer than 39 was
  // therefore passing straight through into error bodies. In an error message
  // over-redacting a string that merely starts with AIza costs nothing; under-redacting
  // one leaks a credential, so the loose bound is the correct side to err on.
  {
    name: "google",
    scan: { kind: "run", prefixes: ["AIza"], alphabet: "A-Za-z0-9_-", minimum: 20 },
    regex: /AIza[0-9A-Za-z_-]{20,}/g,
    replacement: "[REDACTED:google]",
  },
  {
    name: "huggingface",
    scan: { kind: "fixed", prefixes: ["hf_"], width: 37 },
    regex: /hf_[A-Za-z0-9]{34}/g,
    replacement: "[REDACTED:hf]",
  },
  {
    name: "replicate",
    scan: { kind: "fixed", prefixes: ["r8_"], width: 40 },
    regex: /r8_[A-Za-z0-9]{37}/g,
    replacement: "[REDACTED:replicate]",
  },
  {
    name: "github",
    scan: {
      kind: "run",
      prefixes: ["ghp_", "gho_", "ghu_", "ghs_", "ghr_"],
      alphabet: "A-Za-z0-9",
      minimum: 36,
    },
    regex: /gh[pousr]_[A-Za-z0-9]{36,}/g,
    replacement: "[REDACTED:github]",
  },
  {
    name: "slack",
    scan: {
      kind: "run",
      prefixes: ["xoxb-", "xoxp-", "xoxo-", "xoxa-"],
      alphabet: "A-Za-z0-9-",
      minimum: 10,
    },
    regex: /xox[bpoa]-[A-Za-z0-9-]{10,}/g,
    replacement: "[REDACTED:slack]",
  },
  {
    name: "linear",
    scan: { kind: "fixed", prefixes: ["lin_api_"], width: 48 },
    regex: /lin_api_[A-Za-z0-9]{40}/g,
    replacement: "[REDACTED:linear]",
  },
  {
    name: "notion",
    scan: { kind: "fixed", prefixes: ["secret_"], width: 50 },
    regex: /secret_[A-Za-z0-9]{43}/g,
    replacement: "[REDACTED:notion]",
  },
  {
    name: "npm",
    scan: { kind: "fixed", prefixes: ["npm_"], width: 40 },
    regex: /npm_[A-Za-z0-9]{36}/g,
    replacement: "[REDACTED:npm]",
  },
  {
    name: "postman",
    scan: { kind: "fixed", prefixes: ["PMAK-"], width: 46 },
    regex: /PMAK-[a-f0-9]{8}-[a-f0-9]{32}/g,
    replacement: "[REDACTED:postman]",
  },
  {
    name: "discord",
    scan: { kind: "fixed", prefixes: ["M", "N"], width: 59 },
    regex: /\b[MN][A-Za-z0-9]{23}\.[A-Za-z0-9]{6}\.[A-Za-z0-9]{27}\b/g,
    replacement: "[REDACTED:discord]",
  },
  {
    name: "stripe",
    scan: {
      kind: "run",
      prefixes: ["sk_live_", "sk_test_", "rk_live_", "rk_test_"],
      alphabet: "A-Za-z0-9",
      minimum: 24,
    },
    regex: /(?:sk|rk)_(?:live|test)_[0-9a-zA-Z]{24,}/g,
    replacement: "[REDACTED:stripe]",
  },
  {
    name: "square",
    scan: { kind: "fixed", prefixes: ["sq0atp-", "sq0csp-"], width: 50 },
    regex: /sq0(?:atp-[0-9A-Za-z_-]{22}|csp-[0-9A-Za-z_-]{43})/g,
    replacement: "[REDACTED:square]",
  },
  {
    name: "aws_access_key",
    scan: { kind: "fixed", prefixes: ["AKIA"], width: 20 },
    regex: /AKIA[0-9A-Z]{16}/g,
    replacement: "[REDACTED:aws]",
  },
  {
    name: "twilio",
    scan: { kind: "fixed", prefixes: ["SK"], width: 34 },
    regex: /\bSK[0-9a-fA-F]{32}\b/g,
    replacement: "[REDACTED:twilio]",
  },
  {
    name: "sendgrid",
    scan: { kind: "fixed", prefixes: ["SG."], width: 69 },
    regex: /SG\.[A-Za-z0-9_-]{22}\.[A-Za-z0-9_-]{43}/g,
    replacement: "[REDACTED:sendgrid]",
  },
  {
    name: "mailgun",
    scan: { kind: "fixed", prefixes: ["key-"], width: 36 },
    regex: /key-[a-f0-9]{32}/g,
    replacement: "[REDACTED:mailgun]",
  },
  {
    name: "private_key",
    scan: {
      kind: "pem",
      prefixes: PEM_LABELS.map((label) => `-----BEGIN ${label}PRIVATE KEY-----`),
      endings: PEM_LABELS.map((label) => `-----END ${label}PRIVATE KEY-----`),
    },
    // The body may not contain "-----", so a scan from one BEGIN stops at the next
    // marker instead of running to the end of the text: linear even for a body of
    // repeated BEGIN headers with no END. A real PEM body never contains "-----".
    regex:
      /-----BEGIN (?:RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY-----(?:[^-]|-(?!----))*-----END (?:RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY-----/g,
    replacement: "[REDACTED:private_key]",
  },
  {
    name: "jwt",
    scan: { kind: "jwt", prefixes: ["eyJ"] },
    // Only the first "eyJ" of a run of token characters is tried: a later one needs the same text
    // after the run, so it cannot match when the first one does not. A token that follows a hyphen
    // is still masked.
    regex:
      /\beyJ(?<!\beyJ[A-Za-z0-9_-]*?eyJ)[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g,
    replacement: "[REDACTED:jwt]",
  },
  {
    name: "connection_string",
    scan: {
      kind: "connection",
      prefixes: [
        "mongodb://",
        "mongodb+srv://",
        "postgres://",
        "postgresql://",
        "mysql://",
        "redis://",
        "amqp://",
      ],
    },
    // A query or fragment before the first colon is not userinfo. After
    // the colon, keep matching a password pasted without percent encoding.
    regex: /(?:mongodb(?:\+srv)?|postgres(?:ql)?|mysql|redis|amqp):\/\/[^:/@?#\s"']+:[^:/@\s"']+@/g,
    replacement: "[REDACTED:connection_string]",
  },
  {
    name: "auth_header",
    scan: { kind: "header", prefixes: ["Authorization", "x-api-key", "api-key", "apikey"] },
    regex:
      /((?:["\x27]?(?:Authorization|x-api-key|api-key|apikey)["\x27]?\s*[:=]\s*["\x27]?)(?:(?:Bearer|Basic|Token)\s+)?)[A-Za-z0-9._~+/=-]{10,}/gi,
    replacement: "$1[REDACTED:auth_header]",
  },
  // A value behind a label (.env, YAML, JSON, query string): `DB_PASSWORD=…`, `client_secret: …`,
  // `?api_key=…`. These carry no provider prefix, so no pattern above knows them. The 12-character
  // floor keeps prose such as `password: required` readable. A first character of `$` or `%` is a
  // variable reference, and `[`, `<`, `{` end the value class, so `[REDACTED:…]`, `<placeholder>`
  // and `${VAR}` stay as they are. Must stay above the `sk-` fallback, which is the last entry.
  {
    name: "labelled_secret",
    scan: { kind: "label", prefixes: [] },
    regex: new RegExp(`(${SECRET_LABEL})(?![$%])${SECRET_VALUE_CHAR}{12,}`, "gi"),
    replacement: "$1[REDACTED:secret]",
  },
  // GHSA-r4q7-7f24-m29p: generic `sk-` fallback for every OpenAI-compatible provider whose
  // key is not exactly 48 chars (DeepSeek 32-hex, Moonshot/Kimi 47-49, Together, …). The
  // guardrail is catalog-only, so all of those passed through it untouched. MUST stay the
  // LAST entry: both consumers iterate in order and replace as they go, so `openai_proj`,
  // `openai` and `anthropic*` have already stamped their specific label before this one
  // runs — it only ever sees the `sk-` shapes nothing else claimed. The lookbehind
  // (mirroring STRONG_CREDENTIAL_TOKEN in errorSanitization.ts) keeps `risk-…`-style words
  // from matching.
  {
    name: "openai_compatible",
    scan: {
      kind: "run",
      prefixes: ["sk-"],
      alphabet: "A-Za-z0-9._~+/=-",
      minimum: 20,
      boundary: "alnum",
    },
    regex: /(?<![A-Za-z0-9])sk-[A-Za-z0-9._~+/=-]{20,}/g,
    replacement: "[REDACTED:openai_compatible]",
  },
] as const satisfies readonly CredentialPattern[];
