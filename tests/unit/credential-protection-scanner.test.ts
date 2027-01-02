import assert from "node:assert/strict";
import { test } from "node:test";

import { protectCredentialContent } from "../../open-sse/utils/credentialStructuredScanner.ts";
import { CREDENTIAL_PATTERNS } from "../../open-sse/utils/credentialPatterns.ts";

function signatureOracle(text: string) {
  const regions: { start: number; end: number; order: number }[] = [];
  for (const [order, pattern] of CREDENTIAL_PATTERNS.entries()) {
    for (const match of text.matchAll(new RegExp(pattern.regex.source, pattern.regex.flags))) {
      regions.push({
        start: match.index + (match[1]?.length ?? 0),
        end: match.index + match[0].length,
        order,
      });
    }
  }
  regions.sort((a, b) => a.start - b.start || b.end - a.end);
  const merged: typeof regions = [];
  for (const span of regions) {
    const previous = merged.at(-1);
    if (previous && span.start < previous.end) {
      previous.end = Math.max(previous.end, span.end);
      previous.order = Math.min(previous.order, span.order);
    } else merged.push({ ...span });
  }
  let value = "";
  let offset = 0;
  const counts = new Map<number, number>();
  for (const span of merged) {
    value +=
      text.slice(offset, span.start) +
      CREDENTIAL_PATTERNS[span.order].replacement.replace("$1", "");
    offset = span.end;
    counts.set(span.order, (counts.get(span.order) ?? 0) + 1);
  }
  value += text.slice(offset);
  return {
    value,
    detections: [...counts]
      .sort((a, b) => a[0] - b[0])
      .map(([order, count]) => ({ type: CREDENTIAL_PATTERNS[order].name, count })),
  };
}

const options = { signal: null, carrier: "text" } as const;
const marker = "[REDACTED:secret]";

const assignments = [
  ["one character", "DB_PASSWORD=x", `DB_PASSWORD=${marker}`],
  [
    "quoted spaces",
    'export DB_PASSWORD="two words !" # keep',
    `export DB_PASSWORD="${marker}" # keep`,
  ],
  ["single quotes", "\tapiKey = 'one two'\r\n", `\tapiKey = '${marker}'\r\n`],
  ["escaped quotes", String.raw`PASSWORD="left\"right"`, `PASSWORD="${marker}"`],
  ["unquoted spaces", "password=one two three # note", `password=${marker} # note`],
  ["literal hash", "password=left#right", `password=${marker}`],
  ["escaped hash", String.raw`password=left \#right`, `password=${marker}`],
  ["embedded reference", "password=left${NAME}right", `password=${marker}`],
  ["embedded marker", 'password="x[REDACTED:secret]y"', `password="${marker}"`],
  ["other angle text", "password=<actual-value>", `password=${marker}`],
] as const;

for (const [name, input, expected] of assignments) {
  test(`protects complete environment value: ${name}`, async () => {
    const result = await protectCredentialContent(input, options);
    assert.equal(result.value, expected);
    assert.equal(result.modified, true);
    assert.deepEqual(result.detections, [{ type: "secret", count: 1 }]);
    assert.equal(result.countsSaturated, false);
    const second = await protectCredentialContent(result.value, options);
    assert.equal(second.value, expected);
    assert.equal(second.modified, false);
    assert.deepEqual(second.detections, []);
  });
}

for (const value of [
  "",
  "${NAME}",
  "$NAME",
  "%NAME%",
  "<password>",
  "[REDACTED]",
  marker,
  "<<PII_EMAIL_ABCDEFGH_1>>",
]) {
  test(`preserves whole reference or marker: ${value || "empty"}`, async () => {
    const input = `password=${value}`;
    const result = await protectCredentialContent(input, options);
    assert.equal(result.value, input);
    assert.equal(result.modified, false);
    assert.deepEqual(result.detections, []);
  });
}

for (const [input, expected] of [
  ['password="unterminated', 'password="' + marker],
  ['password="done" literal-tail', 'password="' + marker + '" literal-tail'],
  ['password="done"#tail', 'password="' + marker + '"#tail'],
  ["password='[REDACTED:secret]", "password='[REDACTED:secret]"],
  ['api_key="x",', 'api_key="' + marker + '",'],
  ['password = "abc";', 'password = "' + marker + '";'],
  ["password = value,", "password = " + marker + ","],
  ["password = None", "password = None"],
  ['api_key = os.environ["KEY"]', 'api_key = os.environ["KEY"]'],
  ...[
    'getenv("db")',
    'os.getenv("KEY")',
    "process.env.DB_PASSWORD",
    'readSecretFromEnvironment("DB")',
  ].map((expression) => {
    const line = "password = " + expression;
    return [line, line];
  }),
]) {
  test(`assignment preserves surrounding code: ${input}`, async () => {
    const result = await protectCredentialContent(input, options);
    assert.equal(result.value, expected);
  });
}

test("credential fields in truncated or invalid JSON mask the remaining text", async () => {
  for (const suffix of ["short", 'bad\\q", "tail":1}', 'line\nbreak"}']) {
    const prefix = '{"api_key":"';
    assert.equal((await protectCredentialContent(prefix + suffix, options)).value, prefix + marker);
  }
});

test("reasoning text is scanned without changing opaque provider data", async () => {
  const payload = 'password="x"';
  const blocks = [
    { type: "redacted_thinking", data: payload },
    { type: "reasoning", encrypted_content: payload },
  ];
  for (const carrier of ["request", "text"] as const) {
    const request = { messages: [{ reasoning_content: payload, content: blocks }] };
    const result = await protectCredentialContent(request, { ...options, carrier });
    assert.deepEqual(result.value, {
      messages: [{ reasoning_content: 'password="' + marker + '"', content: blocks }],
    });
  }
  const encoded = JSON.stringify([{ data: payload, type: "redacted_thinking" }]);
  assert.equal((await protectCredentialContent(encoded, options)).value, encoded);
});

test("header values stop at a closing quote but not a scan window", async () => {
  const basic = '"Authorization: Basic ' + "dXNlcjp0ZXN0MQ==" + '" then "next"';
  const masked = (await protectCredentialContent(basic, options)).value;
  assert.match(
    String(masked),
    /^"Authorization: (?:Basic )?\[REDACTED:auth_header\]" then "next"$/
  );
  const list = 'Authorization: Digest username="' + "a".repeat(640) + '", nonce="tail"';
  assert.equal(
    (await protectCredentialContent(list, options)).value,
    "Authorization: [REDACTED:auth_header]"
  );
  const many =
    "Authorization: Digest " + Array.from({ length: 52 }, (_, i) => "k" + i + "=v").join(", ");
  assert.equal(
    (await protectCredentialContent(many, options)).value,
    "Authorization: [REDACTED:auth_header]"
  );
});

test("a query or fragment character in a password stays inside the masked authority", async () => {
  const pattern = CREDENTIAL_PATTERNS.find((p) => p.name === "connection_string");
  assert.ok(pattern);
  for (const separator of ["?", "#"]) {
    const input = "postgres" + "://user:test" + separator + "more" + "@host/db";
    const expected = "[REDACTED:connection_string]host/db";
    assert.equal(input.replace(pattern.regex, pattern.replacement), expected);
    assert.equal((await protectCredentialContent(input, options)).value, expected);
  }
});

test("does not broaden short literals into arbitrary source expressions", async () => {
  const input = 'const password = "x";\ncheck(password);\npasswordHint=x\nmypassword=x';
  const result = await protectCredentialContent(input, options);
  assert.equal(result.value, input);
  assert.deepEqual(result.detections, []);
});

test("protects explicit tool fields and preserves non-string values", async () => {
  const source = {
    dbPassword: "x",
    passwordHint: "x",
    secret: null,
    passwd: 0,
    private_key: false,
    access_token: "",
  };
  const result = await protectCredentialContent(source, { ...options, carrier: "tool-data" });
  assert.deepEqual(result.value, { ...source, dbPassword: marker });
  assert.equal(source.dbPassword, "x");
  assert.deepEqual(result.detections, [{ type: "secret", count: 1 }]);
});

test("primitive data and empty carriers are preserved without a false modification", async () => {
  for (const input of [null, undefined, false, 0, -0, NaN, Infinity, [], {}]) {
    const result = await protectCredentialContent(input, { ...options, carrier: "tool-data" });
    assert.ok(Object.is(result.value, input));
    assert.equal(result.modified, false);
    assert.deepEqual(result.detections, []);
  }
  const input = { count: NaN, limit: Infinity, missing: undefined, zero: -0 };
  const result = await protectCredentialContent(input, { ...options, carrier: "tool-data" });
  assert.equal(result.value, input);
  assert.equal(result.modified, false);
});

test("counts repeated object occurrences independently without mutating input", async () => {
  const shared = { password: "x" };
  const source = [shared, shared];
  const result = await protectCredentialContent(source, { ...options, carrier: "tool-data" });
  assert.deepEqual(result.value, [{ password: marker }, { password: marker }]);
  assert.deepEqual(result.detections, [{ type: "secret", count: 2 }]);
  assert.equal(shared.password, "x");
});

const signatureCases = [
  ["openai_proj", "sk-proj-" + "a".repeat(20), "openai"],
  ["openai", "sk-" + "a".repeat(48), "openai"],
  ["anthropic", "sk-ant-api3-" + "a".repeat(20), "anthropic"],
  ["anthropic_alt", "sk-ant-" + "a".repeat(20), "anthropic"],
  ["groq", "gsk_" + "a".repeat(20), "groq"],
  ["xai", "xai-" + "a".repeat(20), "xai"],
  ["oma_live", "oma_live_" + "a".repeat(20), "oma"],
  ["google", "AIza" + "a".repeat(20), "google"],
  ["huggingface", "hf_" + "a".repeat(34), "hf"],
  ["replicate", "r8_" + "a".repeat(37), "replicate"],
  ["github", "ghp_" + "a".repeat(36), "github"],
  ["slack", "xoxb-" + "a".repeat(10), "slack"],
  ["linear", "lin_api_" + "a".repeat(40), "linear"],
  ["notion", "secret_" + "a".repeat(43), "notion"],
  ["npm", "npm_" + "a".repeat(36), "npm"],
  ["postman", "PMAK-" + "a".repeat(8) + "-" + "b".repeat(32), "postman"],
  ["discord", "M" + "a".repeat(23) + "." + "b".repeat(6) + "." + "c".repeat(27), "discord"],
  ["stripe", "sk_live_" + "a".repeat(24), "stripe"],
  ["square", "sq0atp-" + "a".repeat(22), "square"],
  ["aws_access_key", "AKIA" + "A".repeat(16), "aws"],
  ["twilio", "SK" + "a".repeat(32), "twilio"],
  ["sendgrid", "SG." + "a".repeat(22) + "." + "b".repeat(43), "sendgrid"],
  ["mailgun", "key-" + "a".repeat(32), "mailgun"],
  [
    "private_key",
    "-----BEGIN " + "PRIVATE KEY-----\n" + "abc\n" + "-----END " + "PRIVATE KEY-----",
    "private_key",
  ],
  ["jwt", "eyJ" + "a".repeat(10) + "." + "b".repeat(10) + "." + "c".repeat(10), "jwt"],
  ["connection_string", "postgres" + "://" + "user" + ":" + "synthetic" + "@", "connection_string"],
  ["openai_compatible", "sk-" + "a".repeat(20), "openai_compatible"],
  ...["", "0", "1", "2", "4", "5", "6", "7", "8", "9"].map(
    (version) => ["anthropic", `sk-ant-api${version}-` + "a".repeat(20), "anthropic"] as const
  ),
  ...["gho_", "ghu_", "ghs_", "ghr_"].map(
    (prefix) => ["github", prefix + "a".repeat(36), "github"] as const
  ),
  ...["xoxp-", "xoxo-", "xoxa-"].map(
    (prefix) => ["slack", prefix + "a".repeat(10), "slack"] as const
  ),
  ...["sk_test_", "rk_live_", "rk_test_"].map(
    (prefix) => ["stripe", prefix + "a".repeat(24), "stripe"] as const
  ),
  ["discord", "N" + "a".repeat(23) + "." + "b".repeat(6) + "." + "c".repeat(27), "discord"],
  ["square", "sq0csp-" + "a".repeat(43), "square"],
  ...["mongodb", "mongodb+srv", "postgresql", "mysql", "redis", "amqp"].map(
    (scheme) => ["connection_string", scheme + "://user:synthetic@", "connection_string"] as const
  ),
  ...["RSA ", "EC ", "DSA ", "OPENSSH ", "PGP "].map(
    (label) =>
      [
        "private_key",
        `-----BEGIN ${label}PRIVATE KEY-----\nabc\n-----END ${label}PRIVATE KEY-----`,
        "private_key",
      ] as const
  ),
] as const;

for (const [index, [category, specimen, label]] of signatureCases.entries()) {
  test(`preserves catalog recognition and category: ${category} ${index}`, async () => {
    const result = await protectCredentialContent(`before ${specimen} after`, options);
    assert.equal(result.value, `before [REDACTED:${label}] after`);
    assert.deepEqual(result.detections, [{ type: category, count: 1 }]);
    const second = await protectCredentialContent(result.value, options);
    assert.equal(second.modified, false);
    assert.deepEqual(second.detections, []);
  });
}

test("catalog cases exercise every declared signature prefix", () => {
  for (const pattern of CREDENTIAL_PATTERNS) {
    if (pattern.scan.kind === "header" || pattern.scan.kind === "label") continue;
    for (const prefix of pattern.scan.prefixes) {
      assert.ok(
        signatureCases.some(
          ([category, specimen]) => category === pattern.name && specimen.startsWith(prefix)
        ),
        `${pattern.name}: ${prefix}`
      );
    }
  }
});

test("bounded signatures agree with the unchanged regular-expression catalog", async () => {
  let cases = 0;
  for (const [category, specimen] of signatureCases) {
    for (const text of [
      specimen,
      specimen.slice(0, -1),
      specimen + "a",
      "!" + specimen + "!",
      "a" + specimen + "a",
      specimen + "-",
      " ".repeat(4095) + specimen,
    ]) {
      const expected = signatureOracle(text);
      const actual = await protectCredentialContent(text, options);
      assert.deepEqual(
        { value: actual.value, detections: actual.detections },
        expected,
        `${category} differential case ${cases}`
      );
      cases++;
    }
  }
  assert.equal(cases, signatureCases.length * 7);
});

test("label and header signatures agree at prose and prefix boundaries", async () => {
  const token = "a".repeat(20);
  for (const label of [
    "Authorization",
    "authorization",
    "x-api-key",
    "api-key",
    "apikey",
    "myAuthorization",
    "password",
    "DB_PASSWORD",
    "myPassword",
    "client-secret",
    "xpassword",
  ]) {
    for (const prefix of ["", "?", '"', "some "]) {
      for (const scheme of ["", "Bearer ", "Token ", "Basic "]) {
        const text = `${prefix}${label}: ${scheme}${token}!`;
        const expected = signatureOracle(text);
        const actual = await protectCredentialContent(text, options);
        assert.deepEqual(
          { value: actual.value, detections: actual.detections },
          expected,
          `${prefix}${label} ${scheme}`
        );
      }
    }
  }
});

test("equals labels in prose retain their complete nonsecret prefix", async () => {
  const input = "some DB_PASSWORD = " + "a".repeat(20) + "!";
  const result = await protectCredentialContent(input, options);
  assert.equal(result.value, "some DB_PASSWORD = [REDACTED:secret]");
  assert.deepEqual(result.detections, [{ type: "labelled_secret", count: 1 }]);
  assert.deepEqual({ value: result.value, detections: result.detections }, signatureOracle(input));
});

test("a private_key label is the catalog's to recognise, and only an assignment masks it", async () => {
  // The catalog's label words no longer include `private_key`: a PEM block has its own pattern, and
  // a bare `private_key: <value>` beside it is prose the catalog leaves alone. The assignment form
  // still masks through the field suffix, which is what the next case pins. This test exists so the
  // two lanes cannot drift back into disagreeing about the same text.
  const token = "a".repeat(20);
  for (const text of [
    `private_key: ${token}`,
    `private-key: ${token}`,
    `aws:\n  private_key: "${token}"\n`,
    `some my_private_key = ${token} end`,
  ]) {
    const result = await protectCredentialContent(text, options);
    assert.deepEqual({ value: result.value, detections: result.detections }, signatureOracle(text));
  }
});

test("an environment form of private_key stays in the assignment family", async () => {
  const token = "a".repeat(20);
  const result = await protectCredentialContent(`PRIVATE_KEY=${token}`, options);
  assert.equal(result.value, `PRIVATE_KEY=${marker}`);
  assert.deepEqual(result.detections, [{ type: "secret", count: 1 }]);
});

test("private_key prose keeps references, non-string and short values", async () => {
  for (const input of [
    "private_key: ${SSL_KEY}",
    "private_key: %SSL_KEY%",
    "private_key: null",
    "private_key: false",
    "private_key: ",
    "the private_key field is described here",
  ]) {
    const result = await protectCredentialContent(input, options);
    assert.equal(result.value, input);
    assert.deepEqual(result.detections, []);
  }
});

test("a fixed-width signature is detected at every occurrence", async () => {
  const first = "AKIA" + "A".repeat(16);
  const second = "AKIA" + "B".repeat(16);
  const input = `first ${first} then ${second}`;
  const result = await protectCredentialContent(input, options);
  assert.deepEqual({ value: result.value, detections: result.detections }, signatureOracle(input));
  assert.deepEqual(result.detections, [{ type: "aws_access_key", count: 2 }]);
});

test("catalog boundary and repeated-prefix failures remain bounded", async () => {
  for (const input of [
    "xsk-" + "a".repeat(48),
    "eyJ" + "a".repeat(10) + "." + "b".repeat(10) + "." + "c".repeat(9) + "-",
    "M".repeat(20000),
  ]) {
    const result = await protectCredentialContent(input, options);
    assert.equal(result.value, input);
    assert.equal(result.modified, false);
    assert.deepEqual(result.detections, []);
  }
});

test("many explicit fields keep whole-value classification and exact counts", async () => {
  const literal = "hf_" + "a".repeat(34) + " tail";
  const input = Array.from({ length: 10000 }, () => `password="${literal}"`).join("\n");
  const result = await protectCredentialContent(input, options);
  assert.equal(
    result.value,
    Array.from({ length: 10000 }, () => 'password="[REDACTED:hf]"').join("\n")
  );
  assert.deepEqual(result.detections, [{ type: "huggingface", count: 10000 }]);
});

test("whole references remain intact even when their names resemble signatures", async () => {
  const input = "password=$hf_" + "a".repeat(34);
  const result = await protectCredentialContent(input, options);
  assert.equal(result.value, input);
  assert.deepEqual(result.detections, []);
});

const jsonCases = [
  [
    ` { "password" : "x", "n":${String(2n ** 53n + 1n)}, "e":1.2300e+04, "z":-0 } `,
    ` { "password" : "${marker}", "n":${String(2n ** 53n + 1n)}, "e":1.2300e+04, "z":-0 } `,
  ],
  [
    String.raw`{"pass\u0077ord":"a\"b\\c\nend","keep":"\u0061"}`,
    `{"pass\\u0077ord":"${marker}","keep":"\\u0061"}`,
  ],
  ['[{"password":"x"},{"api_key":"y"}]', `[{"password":"${marker}"},{"api_key":"${marker}"}]`],
  ['{"password":"x","password":"y"}', `{"password":"${marker}","password":"${marker}"}`],
  ['{"properties":{"password":"x"}}', `{"properties":{"password":"${marker}"}}`],
  [
    '{"type":"object","properties":{"password":{"type":"string","default":"x"}}}',
    '{"type":"object","properties":{"password":{"type":"string","default":"x"}}}',
  ],
  [
    '{"properties":{"secret":"required"},"type":"object"}',
    '{"properties":{"secret":"required"},"type":"object"}',
  ],
  [
    '{"password":null,"secret":false,"api_key":7,"passwd":""}',
    '{"password":null,"secret":false,"api_key":7,"passwd":""}',
  ],
  ['{"password":"$NAME","secret":"<password>"}', '{"password":"$NAME","secret":"<password>"}'],
] as const;
for (const [index, [input, expected]] of jsonCases.entries()) {
  test(`preserves JSON token bytes outside credential values: ${index}`, async () => {
    const result = await protectCredentialContent(input, options);
    assert.equal(result.value, expected);
    assert.doesNotThrow(() => JSON.parse(String(result.value)));
    const second = await protectCredentialContent(result.value, options);
    assert.equal(second.value, result.value);
    assert.deepEqual(second.detections, []);
  });
}

test("protects complete JSON fences while preserving surrounding prose", async () => {
  const input = 'notes\n```json\n{"password":"x","n":1e+09}\n```\nend';
  const result = await protectCredentialContent(input, options);
  assert.equal(result.value, `notes\n\`\`\`json\n{"password":"${marker}","n":1e+09}\n\`\`\`\nend`);
  assert.deepEqual(result.detections, [{ type: "secret", count: 1 }]);
});

test("ordinary non-JSON fences do not exhaust the detector dispatch budget", async () => {
  for (const count of [4, 32, 256]) {
    const input = "```\na=1\n```\n".repeat(count) + "tail";
    const result = await protectCredentialContent(input, options);
    assert.equal(result.value, input);
    assert.equal(result.modified, false);
    assert.deepEqual(result.detections, []);
  }
});

test("complete JSON fences accept padding across yield boundaries", async () => {
  for (const padding of [" ".repeat(20), "\t".repeat(20), " ".repeat(8192)]) {
    const input = `notes\n\`\`\`json${padding}\n{"password":"x","n":1.00}\n\`\`\`${padding}\nend`;
    const result = await protectCredentialContent(input, options);
    assert.equal(result.value, input.replace('"password":"x"', `"password":"${marker}"`));
    assert.deepEqual(result.detections, [{ type: "secret", count: 1 }]);
    const again = await protectCredentialContent(result.value, options);
    assert.equal(again.modified, false);
    assert.deepEqual(again.detections, []);
  }
});

test("JSON fences match delimiter width and info whitespace", async () => {
  const value = '{"password":"x","n":1.00}';
  const schema = '{"type":"object","properties":{"password":{"default":"x"}}}';
  for (const [open, close] of [
    ["``` json", "```"],
    ["```\tjson", "```"],
    ["````json", "````"],
    ["~~~json", "~~~"],
    ["```JSON", "`````"],
    ["~~~~ JSON", "~~~~~"],
    ["```", "```"],
    ["~~~", "~~~"],
  ]) {
    const input = `notes\n${open}\n${value}\n${close}\nend`;
    const result = await protectCredentialContent(input, options);
    assert.equal(result.value, input.replace('"password":"x"', `"password":"${marker}"`));
    assert.deepEqual(result.detections, [{ type: "secret", count: 1 }]);
    const schemaInput = `notes\n${open}\n${schema}\n${close}\nend`;
    assert.equal((await protectCredentialContent(schemaInput, options)).value, schemaInput);
  }
  for (const [open, close] of [
    ["````json", "```"],
    ["~~~json", "```"],
    ["```json", "~~~"],
  ]) {
    const input = `notes\n${open}\n${value}\n${close}\nend`;
    assert.equal((await protectCredentialContent(input, options)).value, input);
  }
});

test("a media-looking prefix cannot exempt a textual carrier", async () => {
  const token = "sk-proj-" + "a".repeat(20);
  for (const kind of ["image/png", "audio/wav", "video/mp4"]) {
    const input = `data:${kind};base64,not-media ${token}\npassword=x`;
    const expected = `data:${kind};base64,not-media [REDACTED:openai]\npassword=${marker}`;
    const result = await protectCredentialContent(input, options);
    assert.equal(result.value, expected);
    assert.deepEqual(result.detections, [
      { type: "openai_proj", count: 1 },
      { type: "secret", count: 1 },
    ]);
  }
});

test("explicit credential fields replace media-looking literals completely", async () => {
  const input = { password: "data:image/png;base64,bGl0ZXJhbA==" };
  const result = await protectCredentialContent(input, { ...options, carrier: "tool-data" });
  assert.deepEqual(result.value, { password: marker });
  assert.deepEqual(result.detections, [{ type: "secret", count: 1 }]);
  assert.equal(input.password, "data:image/png;base64,bGl0ZXJhbA==");
});

test("malformed JSON falls back only when its complete value span is safe", async () => {
  const safe = '{ broken\npassword="x"\n}';
  assert.equal(
    (await protectCredentialContent(safe, options)).value,
    `{ broken\npassword="${marker}"\n}`
  );
  const identified = '{"password":"x", broken}';
  assert.equal(
    (await protectCredentialContent(identified, options)).value,
    `{"password":"${marker}", broken}`
  );
  const prefix = '{"password":"';
  assert.equal(
    (await protectCredentialContent(prefix + "unterminated", options)).value,
    prefix + marker
  );
});

test("decodes signature escapes without normalizing unrelated JSON tokens", async () => {
  const input = '{"note":"s\\u006b-proj-' + "a".repeat(20) + '","keep":1.000}';
  const result = await protectCredentialContent(input, options);
  assert.equal(result.value, '{"note":"[REDACTED:openai]","keep":1.000}');
  assert.deepEqual(result.detections, [{ type: "openai_proj", count: 1 }]);
});

test("protocol carriers preserve IDs and transport metadata beside tool content", async () => {
  const id = "sk-proj-" + "a".repeat(20);
  const input = {
    model: id,
    metadata: { password: "x" },
    tools: [{ function: { name: id, parameters: { properties: { password: { default: "x" } } } } }],
    messages: [
      {
        role: "assistant",
        tool_calls: [{ id, function: { name: id, arguments: '{"password":"x"}' } }],
      },
      {
        role: "tool",
        tool_call_id: id,
        content: { password: "x", nested: [{ text: "password=y" }] },
      },
    ],
  };
  const result = await protectCredentialContent(input, { ...options, carrier: "request" });
  assert.deepEqual(result.value, {
    ...input,
    messages: [
      {
        role: "assistant",
        tool_calls: [{ id, function: { name: id, arguments: `{"password":"${marker}"}` } }],
      },
      {
        role: "tool",
        tool_call_id: id,
        content: { password: marker, nested: [{ text: `password=${marker}` }] },
      },
    ],
  });
  assert.deepEqual(result.detections, [{ type: "secret", count: 3 }]);
});

test("preserves image, signature, encrypted and typed transport fields", async () => {
  const token = "sk-proj-" + "a".repeat(20);
  const blob = {
    signature: token,
    encrypted_content: "password=x",
    image_url: { url: "data:image/png;base64," + token },
    bytes: new Uint8Array([1, 2]),
  };
  const source = { ...blob, text: "password=x" };
  const result = await protectCredentialContent(source, { ...options, carrier: "tool-data" });
  assert.deepEqual(result.value, { ...blob, text: `password=${marker}` });
});

test("explicit value classification does not leave a sensitive suffix", async () => {
  const specimen = "hf_" + "a".repeat(34);
  const result = await protectCredentialContent(
    `password="${specimen} secret suffix" # safe`,
    options
  );
  assert.equal(result.value, 'password="[REDACTED:hf]" # safe');
  assert.deepEqual(result.detections, [{ type: "huggingface", count: 1 }]);
});

test("catalog order wins inside one explicit value with multiple signatures", async () => {
  const first = "hf_" + "a".repeat(34);
  const later = "sk-proj-" + "a".repeat(20);
  const result = await protectCredentialContent(`password="${first} ${later} suffix"`, options);
  assert.equal(result.value, 'password="[REDACTED:openai]"');
  assert.deepEqual(result.detections, [{ type: "openai_proj", count: 1 }]);
});

test("overlapping signatures count once and disjoint signatures twice", async () => {
  const input = "sk-proj-" + "a".repeat(20);
  const result = await protectCredentialContent(`${input} ${input}`, options);
  assert.equal(result.value, "[REDACTED:openai] [REDACTED:openai]");
  assert.deepEqual(result.detections, [{ type: "openai_proj", count: 2 }]);
});

test("labelled prose and authorization retain their nonsecret prefix", async () => {
  const value = "a".repeat(20);
  const result = await protectCredentialContent(
    `password: ${value}\nAuthorization: Bearer ${value}`,
    options
  );
  assert.equal(
    result.value,
    ["password: [REDACTED:secret]\nAuthorization:", "Bearer", "[REDACTED:auth_header]"].join(" ")
  );
  assert.deepEqual(result.detections, [
    { type: "auth_header", count: 1 },
    { type: "labelled_secret", count: 1 },
  ]);
});

test("invalid JSON primitives do not suppress text signatures", async () => {
  const token = "sk-proj-" + "a".repeat(20);
  for (const input of [`{"note":${token}}`, `{"safe":true,} ${token}`, `["safe",] ${token}`]) {
    const result = await protectCredentialContent(input, options);
    assert.equal(result.value, input.replace(token, "[REDACTED:openai]"));
    assert.deepEqual(result.detections, [{ type: "openai_proj", count: 1 }]);
  }
});

test("JSON collections charge every visited slot without a field-count cap", async () => {
  const member = '{"password":"x","keep":"value","n":1.00}';
  const expected = '{"password":"[REDACTED:secret]","keep":"value","n":1.00}';
  const input = `[${Array(100).fill(member).join(",")}]`;
  const result = await protectCredentialContent(input, options);
  assert.equal(result.value, `[${Array(100).fill(expected).join(",")}]`);
  assert.deepEqual(result.detections, [{ type: "secret", count: 100 }]);
});

test("JSON opaque fields remain byte-identical beside explicit data", async () => {
  const token = "sk-proj-" + "a".repeat(20);
  const input = `{"signature":"${token}","encrypted_content":"password=x","password":"y"}`;
  const result = await protectCredentialContent(input, options);
  assert.equal(result.value, input.replace('"password":"y"', `"password":"${marker}"`));
  assert.deepEqual(result.detections, [{ type: "secret", count: 1 }]);
});

test("ordinary data named parameters is not a schema declaration", async () => {
  const input = '{"parameters":{"password":"x"},"input_schema":{"secret":"y"}}';
  const result = await protectCredentialContent(input, options);
  assert.equal(
    result.value,
    `{"parameters":{"password":"${marker}"},"input_schema":{"secret":"${marker}"}}`
  );
  assert.deepEqual(result.detections, [{ type: "secret", count: 2 }]);
});

test("malformed JSON still protects a later physical assignment", async () => {
  for (const input of [
    '{"password":"x"}\npassword="y"',
    '{"password":"x", broken\npassword="y"\n}',
  ]) {
    const result = await protectCredentialContent(input, options);
    assert.equal(result.value, input.replace('"x"', `"${marker}"`).replace('"y"', `"${marker}"`));
    assert.deepEqual(result.detections, [{ type: "secret", count: 2 }]);
  }
});

test("opaque media content remains intact beside textual content", async () => {
  const token = "sk-proj-" + "a".repeat(20);
  const image = { type: "image", source: { type: "base64", media_type: "image/png", data: token } };
  const inputImage = { type: "input_image", image_url: token };
  const inputAudio = { type: "input_audio", input_audio: { data: token, format: "wav" } };
  const input = {
    messages: [
      {
        role: "user",
        content: [image, inputImage, inputAudio, { type: "text", text: "password=x" }],
      },
    ],
  };
  const result = await protectCredentialContent(input, { ...options, carrier: "request" });
  assert.deepEqual(result.value, {
    messages: [
      {
        role: "user",
        content: [image, inputImage, inputAudio, { type: "text", text: `password=${marker}` }],
      },
    ],
  });
  assert.deepEqual(result.detections, [{ type: "secret", count: 1 }]);
});

test("label value spans cannot reorder an earlier signature region", async () => {
  const embedded = "hf_" + "a".repeat(34);
  for (const prefix of ["", "DB_", "second-"]) {
    const input = `${prefix}${embedded}_password: ${"b".repeat(20)}`;
    const expected = signatureOracle(input);
    const result = await protectCredentialContent(input, options);
    assert.deepEqual({ value: result.value, detections: result.detections }, expected);
  }
});

test("long catalog runs and explicit literals cross yield boundaries", async () => {
  const body = "a".repeat(20000);
  const result = await protectCredentialContent(
    `prefix sk-proj-${body} tail\npassword="${body}\\\"end"`,
    options
  );
  assert.equal(result.value, 'prefix [REDACTED:openai] tail\npassword="[REDACTED:secret]"');
});

test("typed media bytes are preserved across object and JSON carriers", async () => {
  const bytes = "AKIA" + "A".repeat(16);
  for (const type of ["image", "audio", "video", "document"]) {
    for (const reversed of [false, true]) {
      const source = reversed
        ? { data: bytes, media_type: "application/octet-stream", type: "base64" }
        : { type: "base64", media_type: "application/octet-stream", data: bytes };
      const part = reversed
        ? { source, text: "password=x", type }
        : { type, source, text: "password=x" };
      const protectedPart = { ...part, text: `password=${marker}` };
      const request = { messages: [{ role: "user", content: [part] }] };
      const result = await protectCredentialContent(request, { ...options, carrier: "request" });
      assert.deepEqual(result.value, { messages: [{ role: "user", content: [protectedPart] }] });
      for (const input of [part, [part]]) {
        const actual = await protectCredentialContent(input, { ...options, carrier: "tool-data" });
        assert.deepEqual(actual.value, Array.isArray(input) ? [protectedPart] : protectedPart);
        assert.deepEqual(actual.detections, [{ type: "secret", count: 1 }]);
        const text = JSON.stringify(input);
        const serialized = await protectCredentialContent(text, options);
        assert.equal(serialized.value, text.replace("password=x", `password=${marker}`));
        assert.deepEqual(serialized.detections, [{ type: "secret", count: 1 }]);
      }
      assert.equal(source.data, bytes);
    }
  }
});

test("text document sources and ordinary data remain credential content", async () => {
  for (const input of [
    { type: "document", source: { type: "text", data: "password=x" } },
    { source: { data: "password=x", type: "text" }, type: "document" },
    { type: "ordinary", source: { type: "base64", data: "password=x" } },
  ]) {
    const expected = { ...input, source: { ...input.source, data: `password=${marker}` } };
    assert.deepEqual(
      (await protectCredentialContent(input, { ...options, carrier: "tool-data" })).value,
      expected
    );
    const text = JSON.stringify(input);
    assert.equal(
      (await protectCredentialContent(text, options)).value,
      text.replace("password=x", `password=${marker}`)
    );
  }
});

test("response carriers protect content without rewriting identifiers", async () => {
  const id = "sk-proj-" + "a".repeat(20);
  const fixtures = [
    [
      { id, choices: [{ delta: { content: "password=x" } }] },
      { id, choices: [{ delta: { content: `password=${marker}` } }] },
    ],
    [
      { id, output: [{ type: "message", content: [{ type: "output_text", text: "password=x" }] }] },
      {
        id,
        output: [
          { type: "message", content: [{ type: "output_text", text: `password=${marker}` }] },
        ],
      },
    ],
    [
      { id, error: { message: "password=x" } },
      { id, error: { message: `password=${marker}` } },
    ],
  ];
  for (const [input, expected] of fixtures) {
    const result = await protectCredentialContent(input, { ...options, carrier: "response" });
    assert.deepEqual(result.value, expected);
    assert.deepEqual(result.detections, [{ type: "secret", count: 1 }]);
  }
});

test("JSON media selectors do not hide sibling credentials or textual documents", async () => {
  const bytes = "AKIA" + "A".repeat(16);
  for (const [input, expected] of [
    [
      `{"data":"${bytes}","type":"image","password":"x","n":1.00}`,
      `{"data":"${bytes}","type":"image","password":"${marker}","n":1.00}`,
    ],
    [
      `{"source":{"data":"${bytes}","type":"base64"},"type":"document","password":"x"}`,
      `{"source":{"data":"${bytes}","type":"base64"},"type":"document","password":"${marker}"}`,
    ],
    [
      String.raw`{"source":{"data":"password=x","type":"text"},"type":"document"}`,
      `{"source":{"data":"password=${marker}","type":"text"},"type":"document"}`,
    ],
    [
      `{"data":"${bytes}","type":"image","type":null}`,
      '{"data":"[REDACTED:aws]","type":"image","type":null}',
    ],
    [
      `{"data":"${bytes}","type":"image","type":"other"}`,
      '{"data":"[REDACTED:aws]","type":"image","type":"other"}',
    ],
    [
      `{"data":"${bytes}","type":"im\\u0061ge","password":"x"}`,
      `{"data":"${bytes}","type":"im\\u0061ge","password":"${marker}"}`,
    ],
  ]) {
    const result = await protectCredentialContent(input, options);
    assert.equal(result.value, expected);
  }
  const input = `{"data":"${"a".repeat(20000)}${bytes}","type":"image","password":"x"}`;
  assert.equal(
    (await protectCredentialContent(input, options)).value,
    input.replace('"password":"x"', `"password":"${marker}"`)
  );
});

test("a query or fragment is not read as connection userinfo", async () => {
  // A URL with no userinfo whose query holds a colon and an at-sign used to be rewritten from
  // the scheme through the query, because the authority scan only stopped at a path.
  const text = "mongodb://db.example.com?next=a:b@c&x=1";
  const result = await protectCredentialContent(text, options);
  assert.equal(result.value, text);
  assert.deepEqual(result.detections, []);
});

test("a schema declaration does not exempt the credential field beside it", async () => {
  const key = "sk-" + "a".repeat(48);
  // The object looks like a schema, but `api_key` is data: exempting the whole object left the
  // key verbatim in the body that gets persisted.
  const body = JSON.stringify({ type: "object", properties: { a: 1 }, api_key: key });
  const text = await protectCredentialContent(body, options);
  assert.ok(typeof text.value === "string");
  assert.equal(text.value.includes(key), false, "text path leaks the key");
  assert.deepEqual(text.detections, [{ type: "openai", count: 1 }]);

  const object = await protectCredentialContent(
    {
      messages: [
        { role: "user", content: [{ type: "object", properties: { a: 1 }, api_key: key }] },
      ],
    },
    options
  );
  assert.equal(JSON.stringify(object.value).includes(key), false, "decoded path leaks the key");
  assert.ok(object.detections.length > 0);
});

test("reading $schema does not exempt its siblings", async () => {
  const opened = JSON.stringify({ messages: [{ role: "user", content: "" }] });
  const cases = [
    // The declaration marker alone used to mark the whole object as a schema.
    '{"$schema":"https://example.test/s.json","password":"hunter2"}',
    '{"$schema":"https://example.test/s.json","note":"plain","api_key":"hunter2"}',
  ];
  for (const content of cases) {
    const body = JSON.parse(opened) as { messages: Array<{ role: string; content: string }> };
    body.messages[0].content = content;
    const result = await protectCredentialContent(body, options);
    assert.equal(
      JSON.stringify(result.value).includes("hunter2"),
      false,
      `a sibling beside $schema kept its secret: ${content}`
    );
    assert.ok(result.detections.length > 0, `no detection for ${content}`);
    assert.equal(
      (result.value as typeof body).messages[0].content.includes('"$schema"'),
      true,
      "the declaration key itself must survive"
    );
  }
});

test("an authorization value is masked and keeps its scheme word", async () => {
  const literal = '{"Authorization":"Bearer abc123tokenvalue"}';
  const escaped = '{"\\u0041uthorization":"Bearer abc123tokenvalue"}';
  const bodies: Array<[string, string]> = [
    [literal, '{"Authorization":"Bearer [REDACTED:secret]"}'],
    [escaped, '{"\\u0041uthorization":"Bearer [REDACTED:secret]"}'],
    ['{"Authorization":"Basic abc123tokenvalue"}', '{"Authorization":"Basic [REDACTED:secret]"}'],
    ['{"Authorization":"Token abc123tokenvalue"}', '{"Authorization":"Token [REDACTED:secret]"}'],
    ['{"Authorization":"abc123tokenvalue"}', '{"Authorization":"[REDACTED:secret]"}'],
    [
      '{"Proxy-Authorization":"Bearer abc123tokenvalue"}',
      '{"Proxy-Authorization":"Bearer [REDACTED:secret]"}',
    ],
  ];
  for (const [content, expected] of bodies) {
    const result = await protectCredentialContent(
      { messages: [{ role: "user", content }] },
      options
    );
    const out = (result.value as { messages: Array<{ content: string }> }).messages[0].content;
    assert.equal(out, expected, `masked form for ${content}`);
    assert.equal(out.includes("abc123tokenvalue"), false);
    assert.deepEqual(result.detections, [{ type: "secret", count: 1 }]);
  }
});

test("declaration children are exempt and repeated declarations do not shield siblings", async () => {
  const content =
    '{"type":"object","properties":{"keep":"me"},"properties":{},"password":"first","properties":{"x":1},"api_key":"second"}';
  const result = await protectCredentialContent({ messages: [{ role: "user", content }] }, options);
  const out = (result.value as { messages: Array<{ content: string }> }).messages[0].content;
  assert.equal(out.includes("first"), false, "a sibling between declarations survived");
  assert.equal(out.includes("second"), false, "a sibling after the last declaration survived");
  assert.equal(out.includes('{"keep":"me"}'), true, "a declared subtree was rewritten");
  assert.equal(out.includes('{"x":1}'), true, "a second declared subtree was rewritten");
});

test("a credential inside a declaration is still a credential", async () => {
  const key = "sk-live-" + "b".repeat(32);
  // The exemption exists so a tool definition keeps its shape; a string in a declaration position
  // is data, and a real key sitting there reached the provider and the log verbatim.
  const stringCarrier = `{"type":"object","properties":{"api_key":{"type":"string","default":"${key}"}}}`;
  const fromString = await protectCredentialContent(
    { messages: [{ role: "user", content: stringCarrier }] },
    options
  );
  assert.equal(
    (fromString.value as { messages: Array<{ content: string }> }).messages[0].content.includes(
      key
    ),
    false,
    "the string carrier kept a key declared inside a schema"
  );

  const objectCarrier = await protectCredentialContent(
    {
      messages: [
        {
          role: "user",
          content: [{ type: "object", properties: { api_key: { type: "string", default: key } } }],
        },
      ],
    },
    options
  );
  assert.equal(
    JSON.stringify(objectCarrier.value).includes(key),
    false,
    "the decoded carrier kept a key declared inside a schema"
  );

  // The declaration's own shape survives: a property named like a credential is structure, not a
  // value, so the key-name mask must not fire here even though it does on the same text as data.
  const shape = '{"type":"object","properties":{"password":"hunter2","api_key":{"type":"string"}}}';
  const kept = await protectCredentialContent(
    { messages: [{ role: "user", content: shape }] },
    options
  );
  assert.equal((kept.value as { messages: Array<{ content: string }> }).messages[0].content, shape);
  assert.deepEqual(kept.detections, []);
});

test("an authorization header keeps a legitimate value and a reference", async () => {
  const cases: Array<[string, string]> = [
    // A header whose value is an ordinary word must survive: masking it breaks the request.
    ['{"authorization":"read"}', '{"authorization":"read"}'],
    ['{"Authorization":"Bearer ${AUTH_TOKEN}"}', '{"Authorization":"Bearer ${AUTH_TOKEN}"}'],
    ['{"Authorization":"Bearer "}', '{"Authorization":"[REDACTED:secret]"}'],
  ];
  for (const [content, expected] of cases) {
    const result = await protectCredentialContent(
      { messages: [{ role: "user", content }] },
      options
    );
    const out = (result.value as { messages: Array<{ content: string }> }).messages[0].content;
    assert.equal(out, expected, `masked form for ${content}`);
    if (expected === content) assert.deepEqual(result.detections, []);
  }
});

test("a scheme-only or parameter-form authorization value is masked whole", async () => {
  const cases: Array<[string, string]> = [
    // Custom and SASL schemes carry the secret after a space, so the space cannot mean "not a key".
    [
      '{"authorization":"SharedKey myaccount:abc123"}',
      '{"authorization":"SharedKey [REDACTED:secret]"}',
    ],
    ['{"authorization":"ApiKey abc123def456"}', '{"authorization":"ApiKey [REDACTED:secret]"}'],
    [
      '{"authorization":"Digest username=\\"u\\", nonce=\\"n\\"","x":1}',
      '{"authorization":"Digest [REDACTED:secret]","x":1}',
    ],
    ['{"authorization":"token1234567"}', '{"authorization":"[REDACTED:secret]"}'],
    // A sentence behind a scheme word is a message, not a credential: the predicate declines every
    // lower-case word and the header lane finds nothing else to mask.
    ['{"authorization":"Token budget is 500"}', '{"authorization":"Token budget is 500"}'],
  ];
  for (const [content, expected] of cases) {
    const result = await protectCredentialContent(
      { messages: [{ role: "user", content }] },
      options
    );
    const out = (result.value as { messages: Array<{ content: string }> }).messages[0].content;
    assert.equal(out, expected, `masked form for ${content}`);
  }
});

test("both carriers decide a schema the same way", async () => {
  const key = "sk-live-" + "c".repeat(32);
  const pairs: Array<[string, unknown]> = [
    [
      `{"type":"object","properties":{"api_key":"${key}"}}`,
      { type: "object", properties: { api_key: key } },
    ],
    [
      '{"type":"object","properties":{"password":"hunter2"}}',
      { type: "object", properties: { password: "hunter2" } },
    ],
    ['{"properties":{"password":"hunter2"}}', { properties: { password: "hunter2" } }],
    [
      '{"type":"object","properties":{"p":{"default":{"password":"hunter2"}}}}',
      { type: "object", properties: { p: { default: { password: "hunter2" } } } },
    ],
  ];
  for (const [asString, asObject] of pairs) {
    const fromString = await protectCredentialContent(
      { messages: [{ role: "user", content: asString }] },
      options
    );
    const fromObject = await protectCredentialContent(
      { messages: [{ role: "user", content: asObject }] },
      options
    );
    assert.deepEqual(
      JSON.parse(
        (fromString.value as { messages: Array<{ content: string }> }).messages[0].content
      ),
      (fromObject.value as { messages: Array<{ content: unknown }> }).messages[0].content,
      `the carriers disagreed on ${asString}`
    );
  }
});

test("the decoded carrier keeps an authorization value it must not rewrite", async () => {
  // The headline defect of the round was here: the decoded lane carried only a boolean, so every
  // authorization value was masked from its first character.
  const cases: Array<[unknown, string]> = [
    [{ headers: { Authorization: "Bearer ${GH_TOKEN}" } }, "Bearer ${GH_TOKEN}"],
    [{ authorization: "read" }, "read"],
    [{ authorization: "required" }, "required"],
  ];
  for (const [content, expected] of cases) {
    const result = await protectCredentialContent(
      { messages: [{ role: "assistant", tool_calls: [{ function: { arguments: content } }] }] },
      options
    );
    const kept = JSON.stringify(result.value);
    assert.equal(kept.includes(expected), true, `the decoded carrier lost ${expected}`);
    assert.equal(kept.includes("[REDACTED"), false, `the decoded carrier masked ${expected}`);
  }
  const masked = await protectCredentialContent(
    {
      messages: [
        {
          role: "assistant",
          tool_calls: [{ function: { arguments: { Authorization: "Bearer abc123def456" } } }],
        },
      ],
    },
    options
  );
  assert.equal(JSON.stringify(masked.value).includes("Bearer [REDACTED:secret]"), true);
});

test("an array named properties is data in both carriers", async () => {
  const asString = '{"type":"object","properties":[{"password":"hunter2"}]}';
  const asObject = { type: "object", properties: [{ password: "hunter2" }] };
  const fromString = await protectCredentialContent(
    { messages: [{ role: "user", content: asString }] },
    options
  );
  const fromObject = await protectCredentialContent(
    { messages: [{ role: "user", content: asObject }] },
    options
  );
  assert.equal(
    (fromString.value as { messages: Array<{ content: string }> }).messages[0].content.includes(
      "hunter2"
    ),
    false
  );
  assert.equal(
    (fromObject.value as { messages: Array<{ content: unknown }> }).messages[0].content
      ? JSON.stringify(fromObject.value).includes("hunter2")
      : false,
    false
  );
});

test("a credential-named sibling of a declaration is data in both carriers", async () => {
  // Round 4's own commit claimed this axis and no test pinned it: restoring the container-wide
  // exemption left every case green while the decoded carrier kept the sibling verbatim.
  const pairs: Array<[string, unknown]> = [
    [
      '{"type":"object","properties":{"a":{"type":"string"}},"password":"hunter2"}',
      { type: "object", properties: { a: { type: "string" } }, password: "hunter2" },
    ],
    [
      '{"type":"object","properties":{"a":{}},"authorization":"Bearer abc123def456"}',
      { type: "object", properties: { a: {} }, authorization: "Bearer abc123def456" },
    ],
  ];
  for (const [asString, asObject] of pairs) {
    const fromString = await protectCredentialContent(
      { messages: [{ role: "user", content: asString }] },
      options
    );
    const fromObject = await protectCredentialContent(
      { messages: [{ role: "user", content: asObject }] },
      options
    );
    for (const [name, value] of [
      ["string", fromString.value],
      ["decoded", fromObject.value],
    ] as const) {
      const text = JSON.stringify(value);
      assert.equal(text.includes("hunter2"), false, `${name} carrier kept the sibling`);
      assert.equal(text.includes("abc123def456"), false, `${name} carrier kept the sibling`);
      assert.equal(text.includes("[REDACTED"), true, `${name} carrier masked nothing`);
    }
  }
});

test("the prose header lane masks a parameter-form credential and leaves a sentence", async () => {
  const masked: Array<[string, string]> = [
    [
      'Authorization: Digest username="Mufasa", nonce="abc", response="def"',
      "Authorization: [REDACTED:auth_header]",
    ],
    ["Authorization: SharedKey mylongaccountname:abc123", "Authorization: [REDACTED:auth_header]"],
    [
      "Authorization: Digest nonce=abc123def456, response=deadbeef123456789",
      "Authorization: [REDACTED:auth_header]",
    ],
    [
      "Authorization: OAuth oauth_consumer_key=example1, oauth_token=example2",
      "Authorization: [REDACTED:auth_header]",
    ],
    [
      'Authorization: OAuth oauth_consumer_key="x", oauth_token="y"',
      "Authorization: [REDACTED:auth_header]",
    ],
    ["Authorization: SSWS 00T6hXabcdefghij", "Authorization: SSWS [REDACTED:auth_header]"],
    // base64 of `user:pass`, the shape a Kubernetes secret holds: no digit, no length to hide
    // behind, so only the case of the run tells it apart from a word.
    ["Authorization: Basic dXNlcjpwYXNz", "Authorization: Basic [REDACTED:auth_header]"],
    ["Authorization: Bearer abc123tokenvalue", "Authorization: Bearer [REDACTED:auth_header]"],
  ];
  for (const [content, expected] of masked) {
    const result = await protectCredentialContent(
      { messages: [{ role: "user", content }] },
      options
    );
    assert.equal(
      (result.value as { messages: Array<{ content: string }> }).messages[0].content,
      expected,
      `prose form for ${content}`
    );
  }
  const sentence = "The header Authorization: Basic authentication: required is optional";
  const kept = await protectCredentialContent(
    { messages: [{ role: "user", content: sentence }] },
    options
  );
  assert.equal(
    (kept.value as { messages: Array<{ content: string }> }).messages[0].content,
    sentence,
    "a sentence was rewritten"
  );
});

test("an assignment inside a declaration is masked in both carriers", async () => {
  const content = '{"type":"object","properties":{"blob":"DB_PASSWORD=supersecretvalue"}}';
  const fromString = await protectCredentialContent(
    { messages: [{ role: "user", content }] },
    options
  );
  const fromObject = await protectCredentialContent(
    {
      messages: [
        {
          role: "user",
          content: [{ type: "object", properties: { blob: "DB_PASSWORD=supersecretvalue" } }],
        },
      ],
    },
    options
  );
  assert.equal(
    JSON.stringify(fromString.value).includes("supersecretvalue"),
    false,
    "the string carrier kept an assignment inside a declaration"
  );
  assert.equal(
    JSON.stringify(fromObject.value).includes("supersecretvalue"),
    false,
    "the decoded carrier kept an assignment inside a declaration"
  );
});

test("a token a sentence ends with is still masked", async () => {
  // A word before the colon is a sentence; a token the sentence happens to end with is not, and the
  // shared predicate is what tells them apart.
  const content = "sent Authorization: Bearer abc123def456: it failed";
  const result = await protectCredentialContent({ messages: [{ role: "user", content }] }, options);
  const out = (result.value as { messages: Array<{ content: string }> }).messages[0].content;
  assert.equal(out.includes("abc123def456"), false, "a token before a colon was left unmasked");
  assert.equal(out.includes("Authorization: Bearer"), true, "the scheme was rewritten");

  // A base64-looking run is a token even though it carries no digit, so the predicate keys on shape
  // rather than on "has a digit".
  const base64 = "Authorization: Basic MIIEowIBAAKCAQEA:";
  const token = await protectCredentialContent(
    { messages: [{ role: "user", content: base64 }] },
    options
  );
  assert.equal(
    (token.value as { messages: Array<{ content: string }> }).messages[0].content,
    "Authorization: Basic [REDACTED:auth_header]:",
    "a mixed-case run was read as a sentence"
  );
});

test("an array beside a declaration child is still data", async () => {
  // The guard only bites when a real declaration child sits next to an array: without it the array
  // is exempt and a value only the key rule would catch survives. L1's row is the one that fails
  // when the guard is withdrawn.
  const pairs: Array<[string, unknown]> = [
    [
      '{"type":"object","$defs":{},"properties":[{"password":"hunter2"}]}',
      { type: "object", $defs: {}, properties: [{ password: "hunter2" }] },
    ],
    [
      '{"type":"object","definitions":{},"labels":[{"api_key":"hunter2"}]}',
      { type: "object", definitions: {}, labels: [{ api_key: "hunter2" }] },
    ],
  ];
  for (const [asString, asObject] of pairs) {
    const fromString = await protectCredentialContent(
      { messages: [{ role: "user", content: asString }] },
      options
    );
    // The decoded lane only judges under the request carrier; the text carrier never reaches the
    // declaration walk, which is why this half used to pass with the guard withdrawn.
    const fromObject = await protectCredentialContent(
      { messages: [{ role: "user", content: asObject }] },
      { signal: null, carrier: "request" }
    );
    assert.equal(
      JSON.stringify(fromString.value).includes("hunter2"),
      false,
      "string carrier kept it"
    );
    assert.equal(
      JSON.stringify(fromObject.value).includes("hunter2"),
      false,
      "decoded carrier kept it"
    );
  }
});

test("a parameter list written with spaces around the equals is masked too", async () => {
  // Both shapes reach the same list: `name="value"` and `name = "value"`. The second used to be
  // forwarded whole, three raw copies of a shared key in the persisted artifact.
  const cases: Array<[string, string]> = [
    [
      'Authorization: Digest username = "Mufasa", nonce = "abc", response = "deadbeef"',
      "Authorization: [REDACTED:auth_header]",
    ],
    [
      'Authorization: SharedKey account = "acct", key = "s3cr3t"',
      "Authorization: [REDACTED:auth_header]",
    ],
  ];
  for (const [content, expected] of cases) {
    const result = await protectCredentialContent(
      { messages: [{ role: "user", content }] },
      options
    );
    assert.equal(
      (result.value as { messages: Array<{ content: string }> }).messages[0].content,
      expected,
      `spaced list for ${content}`
    );
  }
  // An unquoted value still has to sit immediately after the `=`: this sentence ends in one, and the
  // words behind it must survive.
  const sentence = "I sent Authorization: Bearer dG9rZW4= and got a 401";
  const kept = await protectCredentialContent(
    { messages: [{ role: "user", content: sentence }] },
    options
  );
  const text = (kept.value as { messages: Array<{ content: string }> }).messages[0].content;
  assert.equal(text.includes("and got a 401"), true, "the word behind a trailing equals was eaten");
  assert.equal(text.includes("dG9rZW4="), false, "the padded token was left in the clear");
});

test("a capitalised word behind a scheme stays a word", async () => {
  // Counting any upper case made this a credential and rewrote the user's sentence.
  for (const word of ["Credentials", "Authentication"]) {
    const content = `Authorization: Basic ${word} for this endpoint`;
    const result = await protectCredentialContent(
      { messages: [{ role: "user", content }] },
      options
    );
    assert.equal(
      (
        (result.value as { messages: Array<{ content: string }> }).messages[0].content as string
      ).includes(word),
      true,
      `${word} was rewritten`
    );
  }
  // Base64 case mixing is the other shape: `dX` is a lowercase run followed by upper case.
  const base64 = await protectCredentialContent(
    { messages: [{ role: "user", content: "Authorization: Basic dXNlcjpwYXNz" }] },
    options
  );
  assert.equal(
    (base64.value as { messages: Array<{ content: string }> }).messages[0].content,
    "Authorization: Basic [REDACTED:auth_header]"
  );
});

test("the padded-run rule keeps its punctuation and its shape gate", async () => {
  // A comma glued to the padding is data: the run is cut at the separator before it is judged, and
  // the comma survives next to the mask.
  const comma = await protectCredentialContent(
    { messages: [{ role: "user", content: "Authorization: Bearer YWJjZGU=, next hop" }] },
    options
  );
  assert.equal(
    (comma.value as { messages: Array<{ content: string }> }).messages[0].content,
    "Authorization: [REDACTED:auth_header], next hop"
  );

  // The gate is the shape of the run, not its length: an all-uppercase run with no digit and no case
  // mixing stays a word, exactly like an all-lowercase one.
  const word = await protectCredentialContent(
    { messages: [{ role: "user", content: "Authorization: Bearer ABCDEFG=" }] },
    options
  );
  assert.equal(
    (word.value as { messages: Array<{ content: string }> }).messages[0].content,
    "Authorization: Bearer ABCDEFG="
  );

  // An unquoted spaced value is not a list value, so it is left alone rather than masked by halves.
  // `Digest` is in the scheme list, so this row actually reaches the list path; `token` did not.
  const unquoted = await protectCredentialContent(
    { messages: [{ role: "user", content: "Authorization: Digest account = abc123def456" }] },
    options
  );
  assert.equal(
    (unquoted.value as { messages: Array<{ content: string }> }).messages[0].content,
    "Authorization: Digest account = abc123def456"
  );

  // A separator only ends the padded run when what stands before it is still padding. The dotted row
  // is the one that discriminates: without the condition it is cut to `a` and forwarded, while the
  // glued-comma row masks either way.
  const glued = await protectCredentialContent(
    { messages: [{ role: "user", content: "Authorization: Bearer dG9rZW4=,next=1" }] },
    options
  );
  assert.equal(
    (glued.value as { messages: Array<{ content: string }> }).messages[0].content,
    "Authorization: [REDACTED:auth_header],next=1"
  );
  const dotted = await protectCredentialContent(
    { messages: [{ role: "user", content: "Authorization: Bearer a.b1=" }] },
    options
  );
  assert.equal(
    (dotted.value as { messages: Array<{ content: string }> }).messages[0].content,
    "Authorization: [REDACTED:auth_header]"
  );

  // A quoted value with a space before the `=` is a list value and must be masked as one; the fix
  // for that had nothing that noticed it before this row.
  const spaced = await protectCredentialContent(
    { messages: [{ role: "user", content: 'Authorization: Digest key= "s3cr3tvalue"' }] },
    options
  );
  assert.equal(
    (spaced.value as { messages: Array<{ content: string }> }).messages[0].content,
    "Authorization: [REDACTED:auth_header]"
  );
});
