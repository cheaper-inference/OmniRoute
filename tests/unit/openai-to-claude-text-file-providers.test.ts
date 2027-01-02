import test from "node:test";
import assert from "node:assert/strict";

const { openaiToClaudeRequest } =
  await import("../../open-sse/translator/request/openai-to-claude.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

type Block = { type: string; text?: string; title?: string; source?: Record<string, unknown> };

const CSV = "name,price\nbolt,3 €\n";
const CSV_DATA_URL = `data:text/csv;base64,${Buffer.from(CSV).toString("base64")}`;

function fileBlocks(provider: string | undefined, file: Record<string, unknown>): Block[] {
  const translated = openaiToClaudeRequest(
    "some-model",
    { messages: [{ role: "user", content: [{ type: "file", file }] }] },
    false,
    provider ? { _provider: provider } : null
  );
  const user = translated.messages.find((message) => message.role === "user");
  return (Array.isArray(user?.content) ? user.content : []) as Block[];
}

for (const provider of ["anthropic", "claude", undefined]) {
  test(`a text file goes to ${provider ?? "an unnamed provider"} as a document block`, () => {
    const blocks = fileBlocks(provider, { filename: "stock.csv", file_data: CSV_DATA_URL });
    assert.deepEqual(blocks, [
      {
        type: "document",
        source: { type: "text", media_type: "text/plain", data: CSV },
        title: "stock.csv",
      },
    ]);
  });
}

for (const provider of [
  "zai",
  "kimi-coding",
  "opencode-go",
  "qwen-cloud-token-plan",
  "github",
  "anthropic-compatible-node",
]) {
  test(`a text file goes to ${provider} as a text block`, () => {
    const blocks = fileBlocks(provider, { filename: "stock.csv", file_data: CSV_DATA_URL });
    assert.deepEqual(blocks, [{ type: "text", text: `[stock.csv]\n${CSV}` }]);
  });
}

test("a text file without a name still reaches a Claude-format provider", () => {
  assert.deepEqual(fileBlocks("zai", { file_data: CSV_DATA_URL }), [
    { type: "text", text: `[attachment]\n${CSV}` },
  ]);
});

test("a PDF still goes to a Claude-format provider as a document block", () => {
  const [block] = fileBlocks("zai", {
    filename: "a.pdf",
    file_data: "data:application/pdf;base64,JVBERiAtMQ==",
  });
  assert.equal(block?.type, "document");
  assert.equal(block?.source?.type, "base64");
});

test("a Responses input_file follows the same rule", () => {
  const body = {
    model: "glm-5.2",
    input: [
      {
        role: "user",
        content: [{ type: "input_file", filename: "stock.csv", file_data: CSV_DATA_URL }],
      },
    ],
  };
  const translated = translateRequest(
    FORMATS.OPENAI_RESPONSES,
    FORMATS.CLAUDE,
    "glm-5.2",
    body,
    false,
    null,
    "zai"
  ) as { messages: Array<{ content: Block[] }> };
  assert.deepEqual(
    translated.messages
      .flatMap((message) => message.content)
      .map(({ type, text }) => ({ type, text })),
    [{ type: "text", text: `[stock.csv]\n${CSV}` }]
  );
});
