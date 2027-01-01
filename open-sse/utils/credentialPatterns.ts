/** Pure credential signatures shared by guardrails and public error sanitization. */
export interface CredentialPattern {
  name: string;
  regex: RegExp;
  replacement: string;
}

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

/** Label words whose trailing fragments must stay joined across streamed metadata values. */
export const CREDENTIAL_LABEL_WORDS = [...SECRET_LABEL_WORDS, "authorization", "x-api-key"];

const SECRET_LABEL =
  String.raw`(?<![A-Za-z0-9_-])[A-Za-z0-9_-]*` +
  `(?:${SECRET_LABEL_WORDS.join("|")})` +
  String.raw`["']?\s*[:=]\s*["']?`;
const SECRET_VALUE_CHAR = String.raw`[A-Za-z0-9._~+/=!@#$%^*:-]`;

/** A label and a value that is still shorter than a match: the stream must not emit it yet. */
export const LABELLED_SECRET_TAIL = new RegExp(`${SECRET_LABEL}${SECRET_VALUE_CHAR}{0,11}$`, "i");

export const CREDENTIAL_PATTERNS: CredentialPattern[] = [
  { name: "openai_proj", regex: /sk-proj-[A-Za-z0-9_-]{20,}/g, replacement: "[REDACTED:openai]" },
  { name: "openai", regex: /\bsk-[A-Za-z0-9]{48}\b/g, replacement: "[REDACTED:openai]" },
  {
    name: "anthropic",
    regex: /sk-ant-api[0-9]?-[A-Za-z0-9_-]{20,}/g,
    replacement: "[REDACTED:anthropic]",
  },
  {
    name: "anthropic_alt",
    regex: /sk-ant-[A-Za-z0-9_-]{20,}/g,
    replacement: "[REDACTED:anthropic]",
  },
  // GHSA-r4q7-7f24-m29p: Groq (`gsk_` + 52) and xAI (`xai-` + 80) had no entry, so both
  // the opt-in guardrail and the public error sanitizer echoed them verbatim. Lower bound
  // only, for the same reason as `google` below — an error body that over-redacts a
  // look-alike costs nothing; one that under-redacts leaks a credential.
  { name: "groq", regex: /\bgsk_[A-Za-z0-9]{20,}/g, replacement: "[REDACTED:groq]" },
  { name: "xai", regex: /\bxai-[A-Za-z0-9]{20,}/g, replacement: "[REDACTED:xai]" },
  // Same family: house access tokens (`oma_live_` + base64url, 43 chars in
  // production) had no entry either. `{20,}` spares the short placeholders
  // quoted in setup guides (`oma_live_xxx`) and short test fixtures.
  { name: "oma_live", regex: /\boma_live_[A-Za-z0-9_-]{20,}/g, replacement: "[REDACTED:oma]" },
  // {20,} rather than the exact {35} of a standard 39-char Google API key. #12506 added
  // this pattern with the exact length; #12620 landed the anti-drift test that asserts
  // /\bAIza[A-Za-z0-9_-]{20,}/ must not survive. Anything shorter or longer than 39 was
  // therefore passing straight through into error bodies. In an error message
  // over-redacting a string that merely starts with AIza costs nothing; under-redacting
  // one leaks a credential, so the loose bound is the correct side to err on.
  { name: "google", regex: /AIza[0-9A-Za-z_-]{20,}/g, replacement: "[REDACTED:google]" },
  { name: "huggingface", regex: /hf_[A-Za-z0-9]{34}/g, replacement: "[REDACTED:hf]" },
  { name: "replicate", regex: /r8_[A-Za-z0-9]{37}/g, replacement: "[REDACTED:replicate]" },
  { name: "github", regex: /gh[pousr]_[A-Za-z0-9]{36,}/g, replacement: "[REDACTED:github]" },
  { name: "slack", regex: /xox[bpoa]-[A-Za-z0-9-]{10,}/g, replacement: "[REDACTED:slack]" },
  { name: "linear", regex: /lin_api_[A-Za-z0-9]{40}/g, replacement: "[REDACTED:linear]" },
  { name: "notion", regex: /secret_[A-Za-z0-9]{43}/g, replacement: "[REDACTED:notion]" },
  { name: "npm", regex: /npm_[A-Za-z0-9]{36}/g, replacement: "[REDACTED:npm]" },
  {
    name: "postman",
    regex: /PMAK-[a-f0-9]{8}-[a-f0-9]{32}/g,
    replacement: "[REDACTED:postman]",
  },
  {
    name: "discord",
    regex: /\b[MN][A-Za-z0-9]{23}\.[A-Za-z0-9]{6}\.[A-Za-z0-9]{27}\b/g,
    replacement: "[REDACTED:discord]",
  },
  {
    name: "stripe",
    regex: /(?:sk|rk)_(?:live|test)_[0-9a-zA-Z]{24,}/g,
    replacement: "[REDACTED:stripe]",
  },
  {
    name: "square",
    regex: /sq0(?:atp-[0-9A-Za-z_-]{22}|csp-[0-9A-Za-z_-]{43})/g,
    replacement: "[REDACTED:square]",
  },
  { name: "aws_access_key", regex: /AKIA[0-9A-Z]{16}/g, replacement: "[REDACTED:aws]" },
  { name: "twilio", regex: /\bSK[0-9a-fA-F]{32}\b/g, replacement: "[REDACTED:twilio]" },
  {
    name: "sendgrid",
    regex: /SG\.[A-Za-z0-9_-]{22}\.[A-Za-z0-9_-]{43}/g,
    replacement: "[REDACTED:sendgrid]",
  },
  { name: "mailgun", regex: /key-[a-f0-9]{32}/g, replacement: "[REDACTED:mailgun]" },
  {
    name: "private_key",
    // The body may not contain "-----", so a scan from one BEGIN stops at the next
    // marker instead of running to the end of the text: linear even for a body of
    // repeated BEGIN headers with no END. A real PEM body never contains "-----".
    regex:
      /-----BEGIN (?:RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY-----(?:[^-]|-(?!----))*-----END (?:RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY-----/g,
    replacement: "[REDACTED:private_key]",
  },
  {
    name: "jwt",
    // Only the first "eyJ" of a run of token characters is tried: a later one needs the same text
    // after the run, so it cannot match when the first one does not. A token that follows a hyphen
    // is still masked.
    regex:
      /\beyJ(?<!\beyJ[A-Za-z0-9_-]*?eyJ)[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g,
    replacement: "[REDACTED:jwt]",
  },
  {
    name: "connection_string",
    regex: /(?:mongodb(?:\+srv)?|postgres(?:ql)?|mysql|redis|amqp):\/\/[^:/@\s"']+:[^:/@\s"']+@/g,
    replacement: "[REDACTED:connection_string]",
  },
  {
    name: "auth_header",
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
    regex: /(?<![A-Za-z0-9])sk-[A-Za-z0-9._~+/=-]{20,}/g,
    replacement: "[REDACTED:openai_compatible]",
  },
];
