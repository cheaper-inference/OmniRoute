import assert from "node:assert/strict";
import { test } from "node:test";

import { protectCredentialContent } from "../../open-sse/utils/credentialStructuredScanner.ts";
import { isOpaqueBlob } from "../../open-sse/utils/credentialTextScanner.ts";
import {
  CREDENTIAL_PATTERNS,
  SECRET_LABEL_KEYWORDS,
} from "../../open-sse/utils/credentialPatterns.ts";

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

for (const [name, input, expected] of [
  ["missing closing quote", 'password="unterminated', 'password="[REDACTED:secret]'],
  ["trailing literal", 'password="done" literal-tail', 'password="[REDACTED:secret]" literal-tail'],
  ["adjacent hash is not a comment", 'password="done"#tail', 'password="[REDACTED:secret]"#tail'],
  ["unterminated marker", "password='[REDACTED:secret]", "password='[REDACTED:secret]"],
]) {
  test(`an ambiguous quoted assignment is redacted, not rejected: ${name}`, async () => {
    const result = await protectCredentialContent(input, options);
    assert.equal(result.value, expected);
  });
}

test("a pasted shell line with a trailing command does not fail the request", async () => {
  const input = 'export API_KEY="abc123" && curl -fsS https://api.example.com';
  const result = await protectCredentialContent(input, options);
  assert.equal(
    result.value,
    'export API_KEY="[REDACTED:secret]" && curl -fsS https://api.example.com'
  );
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
  const result = await protectCredentialContent(source, { ...options, carrier: "text" });
  assert.deepEqual(result.value, { ...source, dbPassword: marker });
  assert.equal(source.dbPassword, "x");
  assert.deepEqual(result.detections, [{ type: "secret", count: 1 }]);
});

test("primitive data and empty carriers are preserved without a false modification", async () => {
  for (const input of [null, undefined, false, 0, -0, NaN, Infinity, [], {}]) {
    const result = await protectCredentialContent(input, { ...options, carrier: "text" });
    assert.ok(Object.is(result.value, input));
    assert.equal(result.modified, false);
    assert.deepEqual(result.detections, []);
  }
  const input = { count: NaN, limit: Infinity, missing: undefined, zero: -0 };
  const result = await protectCredentialContent(input, { ...options, carrier: "text" });
  assert.equal(result.value, input);
  assert.equal(result.modified, false);
});

test("copy-on-write preserves properties after a redacted object key", async () => {
  const token = "sk-proj-" + "a".repeat(20);
  const source = { before: "keep-before", [token]: "ordinary value", after: "keep-after" };
  const result = await protectCredentialContent(source, { ...options, carrier: "text" });
  assert.deepEqual(result.value, {
    before: "keep-before",
    "[REDACTED:openai]": "ordinary value",
    after: "keep-after",
  });
  assert.deepEqual(result.detections, [{ type: "openai_proj", count: 1 }]);
  assert.equal(source.before, "keep-before");
  assert.equal(source[token], "ordinary value");
  assert.equal(source.after, "keep-after");
});

test("counts repeated object occurrences independently without mutating input", async () => {
  const shared = { password: "x" };
  const source = [shared, shared];
  const result = await protectCredentialContent(source, { ...options, carrier: "text" });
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

test("overlapping labels and provider signatures keep both surrounding words", async () => {
  const specimen = "sk-proj-" + "A".repeat(48);
  const result = await protectCredentialContent(
    "before api_key: " + specimen + ", then " + specimen + " after",
    options
  );
  assert.equal(result.value, "before api_key: [REDACTED:openai], then [REDACTED:openai] after");
  assert.deepEqual(result.detections, [{ type: "openai_proj", count: 2 }]);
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

test("private_key prose and YAML forms take the label lane", async () => {
  const token = "a".repeat(20);
  for (const text of [
    `private_key: ${token}`,
    `private-key: ${token}`,
    `aws:\n  private_key: "${token}"\n`,
    `some my_private_key = ${token} end`,
  ]) {
    const result = await protectCredentialContent(text, options);
    assert.equal(result.value, text.replace(token, marker));
    assert.deepEqual(result.detections, [{ type: "labelled_secret", count: 1 }]);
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
];
const tokenUsedAsJsonKey = "sk-proj-" + "a".repeat(20);
jsonCases.push([
  `{"before":"keep-before","${tokenUsedAsJsonKey}":"ordinary value","after":"keep-after"}`,
  `{"before":"keep-before","[REDACTED:openai]":"ordinary value","after":"keep-after"}`,
]);
const escapedTokenUsedAsJsonKey = `sk\\u002dproj-${"a".repeat(20)}`;
jsonCases.push([
  `{"before":"keep-before","${escapedTokenUsedAsJsonKey}":"ordinary value","after":"keep-after"}`,
  `{"before":"keep-before","[REDACTED:openai]":"ordinary value","after":"keep-after"}`,
]);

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

test("explicit token and authorization fields stay private in objects and JSON", async () => {
  const payload = { token: "sample", authorization: "Bearer sample", tokenCount: "keep" };
  const expected = { token: marker, authorization: marker, tokenCount: "keep" };
  for (const carrier of ["request", "text"] as const) {
    const result = await protectCredentialContent(payload, { ...options, carrier });
    assert.deepEqual(result.value, expected);
    const encoded = await protectCredentialContent(JSON.stringify(payload), {
      ...options,
      carrier,
    });
    assert.deepEqual(encoded.value, JSON.stringify(expected));
  }
});

test("Responses reasoning summaries scan text and fields without changing encrypted data", async () => {
  const summary = [{ type: "summary_text", text: 'password="x"', api_key: "sample" }];
  const item = { type: "reasoning", summary, encrypted_content: 'password="opaque"' };
  const result = await protectCredentialContent(
    { input: [item] },
    { ...options, carrier: "request" }
  );
  const masked = [{ type: "summary_text", text: 'password="' + marker + '"', api_key: marker }];
  assert.deepEqual(result.value, { input: [{ ...item, summary: masked }] });
  assert.deepEqual(result.detections, [{ type: "secret", count: 2 }]);
});

test("explicit credential fields replace media-looking literals completely", async () => {
  const input = { password: "data:image/png;base64,bGl0ZXJhbA==" };
  const result = await protectCredentialContent(input, { ...options, carrier: "text" });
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
  await assert.rejects(protectCredentialContent('{"password":"unterminated', options), {
    message: "Credential protection could not complete",
  });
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
    metadata: { password: marker },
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
  assert.deepEqual(result.detections, [{ type: "secret", count: 4 }]);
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
  const result = await protectCredentialContent(source, { ...options, carrier: "text" });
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
        const actual = await protectCredentialContent(input, { ...options, carrier: "text" });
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
      (await protectCredentialContent(input, { ...options, carrier: "text" })).value,
      expected
    );
    const text = JSON.stringify(input);
    assert.equal(
      (await protectCredentialContent(text, options)).value,
      text.replace("password=x", `password=${marker}`)
    );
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

test("an object walker preserves a schema's properties.secret like the JSON path", async () => {
  const schema = { properties: { secret: "required", password: "x" } };
  const result = await protectCredentialContent(schema, { ...options, carrier: "text" });
  assert.deepEqual(result.value, {
    properties: { secret: "required", password: `[REDACTED:secret]` },
  });
  assert.deepEqual(result.detections, [{ type: "secret", count: 1 }]);
  const ordinary = { payload: { secret: "value" } };
  assert.deepEqual(
    (await protectCredentialContent(ordinary, { ...options, carrier: "text" })).value,
    { payload: { secret: `[REDACTED:secret]` } }
  );
});

test("a credential-shaped key after an opaque member is still rewritten", async () => {
  const token = "sk-proj-" + "a".repeat(20);
  const input = `{"signature":"abc","${token}":"value","keep":1}`;
  const result = await protectCredentialContent(input, options);
  assert.equal(result.value, `{"signature":"abc","[REDACTED:openai]":"value","keep":1}`);
  assert.deepEqual(result.detections, [{ type: "openai_proj", count: 1 }]);
});

test("several signatures inside one key are replaced separately", async () => {
  const first = "sk-proj-" + "a".repeat(20);
  const second = "sk-proj-" + "b".repeat(20);
  const input = `{"${first} keep ${second}":"value"}`;
  const result = await protectCredentialContent(input, options);
  assert.equal(result.value, `{"[REDACTED:openai] keep [REDACTED:openai]":"value"}`);
  assert.deepEqual(result.detections, [{ type: "openai_proj", count: 2 }]);
  assert.doesNotThrow(() => JSON.parse(String(result.value)));
});

test("an escaped final key character is consumed whole", async () => {
  const input = `{"sk-proj-${"a".repeat(19)}\\u0061":"value"}`;
  const result = await protectCredentialContent(input, options);
  assert.equal(result.value, `{"[REDACTED:openai]":"value"}`);
  assert.deepEqual(result.detections, [{ type: "openai_proj", count: 1 }]);
  assert.doesNotThrow(() => JSON.parse(String(result.value)));
});

test("two rewritten keys that collide fail closed instead of dropping a member", async () => {
  const first = "sk-proj-" + "a".repeat(20);
  const second = "sk-proj-" + "b".repeat(20);
  await assert.rejects(
    protectCredentialContent(`{"${first}":"one","${second}":"two"}`, options),
    (error: unknown) => error instanceof Error && error.name === "CredentialProtectionFailure"
  );
});

test("a JWT lookalike run without a period does not exhaust the scan budget", async () => {
  // Every `eyJ` start used to rescan the same period-free suffix, so 400 repetitions rejected
  // credential-free input as a protection failure.
  const input = "eyJ-".repeat(400);
  const result = await protectCredentialContent(input, options);
  assert.equal(result.value, input);
  assert.deepEqual(result.detections, []);
});

test("auth header labels fold ASCII case only, like the catalog", async () => {
  const value = "a".repeat(20);
  const ascii = await protectCredentialContent(`X-API-KEY: ${value}`, options);
  assert.deepEqual(ascii.detections, [{ type: "auth_header", count: 1 }]);
  const kelvin = `x-api-\u212Aey: ${value}`;
  const folded = await protectCredentialContent(kelvin, options);
  assert.deepEqual(folded.detections, []);
  assert.equal(folded.value, kelvin);
});

test("a whole-string base64 blob keeps short-prefix lookalikes but not long prefixes", async () => {
  const preserved = "A".repeat(120) + "+sk-" + "B".repeat(48) + "/C".repeat(60);
  const kept = await protectCredentialContent(preserved, options);
  assert.equal(kept.value, preserved);
  assert.deepEqual(kept.detections, []);

  const projectKey = "sk-proj-" + "a".repeat(20);
  const blob = "A".repeat(120) + projectKey + "+" + "B".repeat(120);
  assert.equal(isOpaqueBlob(blob), true);
  const rewritten = await protectCredentialContent(blob, options);
  assert.equal(rewritten.value, "A".repeat(120) + "[REDACTED:openai]" + "+" + "B".repeat(120));
  assert.deepEqual(rewritten.detections, [{ type: "openai_proj", count: 1 }]);
});

test("an ordinary member cannot overwrite an earlier rewritten key", async () => {
  const token = "sk-proj-" + "a".repeat(20);
  const object = { [token]: "one", "[REDACTED:openai]": "two" };
  await assert.rejects(
    protectCredentialContent(object, { ...options, carrier: "text" }),
    (error: unknown) => error instanceof Error && error.name === "CredentialProtectionFailure"
  );
  const text = `{"${token}":"one","[REDACTED:openai]":"two"}`;
  await assert.rejects(
    protectCredentialContent(text, options),
    (error: unknown) => error instanceof Error && error.name === "CredentialProtectionFailure"
  );
  // The opposite order collides too, in both carriers.
  await assert.rejects(
    protectCredentialContent(
      { "[REDACTED:openai]": "one", [token]: "two" },
      {
        ...options,
        carrier: "text",
      }
    ),
    (error: unknown) => error instanceof Error && error.name === "CredentialProtectionFailure"
  );
  await assert.rejects(
    protectCredentialContent(`{"[REDACTED:openai]":"one","${token}":"two"}`, options),
    (error: unknown) => error instanceof Error && error.name === "CredentialProtectionFailure"
  );
});

test("a credential shaped like a schema secret member is still redacted", async () => {
  const key = "sk-ant-api03-" + "a".repeat(40);
  const text = `{"properties":{"secret":"${key}"}}`;
  const fromText = await protectCredentialContent(text, options);
  assert.equal(fromText.value, '{"properties":{"secret":"[REDACTED:anthropic]"}}');
  assert.deepEqual(fromText.detections, [{ type: "anthropic_alt", count: 1 }]);
  const fromObject = await protectCredentialContent(
    { properties: { secret: key } },
    { ...options, carrier: "text" }
  );
  assert.deepEqual(fromObject.value, { properties: { secret: "[REDACTED:anthropic]" } });
  assert.deepEqual(fromObject.detections, [{ type: "anthropic_alt", count: 1 }]);
});

test("inline image data URLs are copied through while surrounding text is scanned", async () => {
  const mime = "data:image/png;base64,";
  const alnum = "A".repeat(80) + "AIza" + "B".repeat(60);
  const input = `see ${mime}${alnum} and sk-proj-${"a".repeat(20)}`;
  const result = await protectCredentialContent(input, options);
  assert.equal(result.value, `see ${mime}${alnum} and [REDACTED:openai]`);
  assert.deepEqual(result.detections, [{ type: "openai_proj", count: 1 }]);
});

test("every declared secret label matches its own specimen", async () => {
  for (const keyword of SECRET_LABEL_KEYWORDS.split("|")) {
    const label = keyword.replaceAll("[_-]?", "_");
    const input = `${label}: abcdefghijkl`;
    const result = await protectCredentialContent(input, options);
    assert.equal(
      result.value,
      String(result.value).replace("abcdefghijkl", ""),
      `label ${label} must not leak its value`
    );
    assert.match(String(result.value), new RegExp(`^${label}: \\[REDACTED:[a-z_]+\\]$`));
  }
});

test("a malformed document does not lose an escaped credential", async () => {
  const input = '{"junk":"\\q","api_key":"\\u0073k-proj-' + "a".repeat(24) + '"}';
  for (const carrier of ["request", "text"] as const) {
    const result = await protectCredentialContent(input, { ...options, carrier });
    const text = String(result.value);
    assert.equal(text.includes("\\u0073k-proj-"), false);
    assert.match(text, /\[REDACTED:[a-z_]+\]/);
  }
});

test("an escaped credential survives neither a prior edit nor a neutral key", async () => {
  const token = "sk-proj-" + "b".repeat(24);
  const cases = [
    `{"note":"sk-proj-${"a".repeat(24)}","junk":"\\q","api_key":"\\u0073k-proj-${"b".repeat(24)}"}`,
    `{"junk":"\\q","note":"\\u0073k-proj-${"b".repeat(24)}"}`,
    `{"password":"hunter2hunter2","oops" "api_key":"sk-\\u0061bcdefghijklmnopqrstuvwxyz"}`,
  ];
  for (const input of cases) {
    for (const carrier of ["request", "text"] as const) {
      const result = await protectCredentialContent(input, { ...options, carrier });
      const text = String(result.value);
      assert.equal(text.includes(token), false, `leak in ${carrier}: ${text}`);
      assert.equal(text.includes("\\u0073k-proj-"), false);
    }
  }
});

test("a detected credential is not dropped when lanes arrive out of order", async () => {
  const token = "sk-proj-" + "A".repeat(48);
  for (const input of [
    `{} ${token} "password":"hunter2"`,
    `{"a":1} ${token} "api_key":"y"`,
    `"password":"hunter2"  ${token}`,
  ]) {
    for (const carrier of ["request", "text"] as const) {
      const result = await protectCredentialContent(input, { ...options, carrier });
      assert.equal(String(result.value).includes(token), false, `leak in ${carrier}: ${input}`);
    }
  }
});

test("a long escaped credential is redacted whole, not clipped at the window edge", async () => {
  const body = "B".repeat(300);
  const input = `{"ok":true} sk-proj-\\u0041${body}`;
  for (const carrier of ["request", "text"] as const) {
    const result = await protectCredentialContent(input, { ...options, carrier });
    const text = String(result.value);
    assert.equal(text.includes(body), false, `tail survived in ${carrier}`);
  }
});

test("many escapes with trailing text do not reject the request", async () => {
  const escaped = "\\u007a".repeat(5000);
  const input = `{"note":"${escaped}"} tail`;
  const result = await protectCredentialContent(input, { ...options, carrier: "text" });
  assert.match(String(result.value), /\{"note":/);
});

test("the sorted union keeps a plain-lane span that precedes a later edit", async () => {
  const slack = "xoxb-" + "9".repeat(40);
  const proj = "sk-proj-" + "E".repeat(48);
  const input = `{"signature":"${slack}", broken, "api_key":"${proj}"}`;
  for (const carrier of ["request", "text"] as const) {
    const result = await protectCredentialContent(input, { ...options, carrier });
    const text = String(result.value);
    assert.equal(text.includes(slack), false, `slack token kept in ${carrier}`);
    assert.equal(text.includes(proj), false, `proj token kept in ${carrier}`);
  }
});

test("an escape-bearing body above the shadow threshold is not rejected", async () => {
  const pad = "x".repeat(600 * 1024);
  const input = `{"note":"${pad}\\u007a\\u007a"}`;
  const result = await protectCredentialContent(input, { ...options, carrier: "text" });
  assert.equal(String(result.value).length > 600 * 1024, true);
});

test("prose without a JSON root still decodes an escaped credential", async () => {
  const cases = [
    "note: \\u0073k-proj-" + "F".repeat(48),
    'junk {"api_key":"\\u0073k-proj-' + "F".repeat(48) + '"}',
    'here: api_key="\\u0073k-proj-' + "F".repeat(48) + '\"',
  ];
  for (const input of cases) {
    for (const carrier of ["request", "text"] as const) {
      const result = await protectCredentialContent(input, { ...options, carrier });
      assert.equal(
        String(result.value).includes("\\u0073k-proj-"),
        false,
        `escaped kept: ${input}`
      );
    }
  }
});

test("a large partially escaped credential is redacted whole", async () => {
  const pad = "z".repeat(600 * 1024);
  const tail = "B".repeat(1000);
  const input = `{"note":"${pad}sk-proj-${"A".repeat(1000)}\\u0041${tail}"}`;
  for (const carrier of ["request", "text"] as const) {
    const result = await protectCredentialContent(input, { ...options, carrier });
    assert.equal(String(result.value).includes(tail), false, `tail kept in ${carrier}`);
  }
});

test("chunk seams and window growth do not leak escaped tokens, JWTs or PEMs", async () => {
  const CHUNK = 65536;
  const LIMIT = 512 * 1024;
  const h = "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9";
  const pPart = "A".repeat(1800);
  const sPart = "B".repeat(43);
  const escJwt = "\\u0065" + (h + "." + pPart + "." + sPart).slice(1);
  const jwtStart = CHUNK - 200;
  const tail = " end ";
  const rawLenWithoutPad = jwtStart + escJwt.length + tail.length + 1;
  const makeBody = (totalTarget: number) =>
    "q" +
    " ".repeat(jwtStart - 1) +
    escJwt +
    tail +
    "x".repeat(Math.max(0, totalTarget - rawLenWithoutPad));

  for (const total of [LIMIT, LIMIT + 4096]) {
    const content = makeBody(total);
    for (const carrier of ["request", "text"] as const) {
      const input = carrier === "request" ? { messages: [{ role: "user", content }] } : content;
      const result = await protectCredentialContent(input, { ...options, carrier });
      const text = JSON.stringify(result.value);
      assert.equal(text.includes(sPart), false, `jwt sig kept at ${total} in ${carrier}`);
      assert.equal(
        text.includes("A".repeat(500)),
        false,
        `jwt payload kept at ${total} in ${carrier}`
      );
    }
  }

  const pemBody = "C".repeat(2000);
  const pem = "-----BEGIN PRIVATE KEY-----\n" + pemBody + "\n-----END PRIVATE KEY-----";
  const escPem = "\\u002d" + pem.slice(1);
  const pemInput = "q".repeat(CHUNK - 200) + escPem + " \\u0078" + "z".repeat(600 * 1024);
  const pemResult = await protectCredentialContent(pemInput, { ...options, carrier: "text" });
  const pemText = String(pemResult.value);
  assert.equal(pemText.includes(pemBody.slice(500, 600)), false, "pem body kept");
  assert.equal(pemText.includes("-----END PRIVATE KEY-----"), false, "pem end kept");

  const longToken = "\\u0073k-proj-" + "A".repeat(1300 * 1024) + "TAILSECRET1234567890" + "\\u0078";
  const longResult = await protectCredentialContent(
    { messages: [{ role: "user", content: longToken }] },
    { ...options, carrier: "request" }
  );
  assert.equal(JSON.stringify(longResult.value).includes("TAILSECRET1234567890"), false);
});

test("an escaped credential elsewhere does not suppress fence credential redaction", async () => {
  const msg =
    'Intro\n\`\`\`json\n{"password": "s3cr3t"}\n\`\`\`\nOutro \\u0073k-proj-' + "B".repeat(48);
  for (const carrier of ["request", "text"] as const) {
    const input = carrier === "request" ? { messages: [{ role: "user", content: msg }] } : msg;
    const result = await protectCredentialContent(input, { ...options, carrier });
    assert.equal(
      JSON.stringify(result.value).includes("s3cr3t"),
      false,
      `fence secret kept in ${carrier}`
    );
  }
});

test("overlapping lanes keep the specific category in the union", async () => {
  const { unionCredentialSpans } = await import("../../open-sse/utils/credentialTextScanner.ts");
  const merged = unionCredentialSpans([
    { start: 0, end: 10, type: "secret", kind: "explicit" },
    { start: 2, end: 5, type: "slack", kind: "signature" },
  ]);
  assert.deepEqual(merged, [{ start: 0, end: 10, type: "slack", kind: "signature" }]);
});

test("an escaped image across large offsets still preserves its bytes", async () => {
  const imgBytes = "AIza" + "Q".repeat(40);
  const big = "data:image/png;base64," + "A".repeat(70000) + imgBytes + "B".repeat(70000);
  const input = `{"junk":"\\q","note":"${big}"} tail`;
  const result = await protectCredentialContent(input, { ...options, carrier: "text" });
  assert.equal(String(result.value).includes(imgBytes), true);
});
