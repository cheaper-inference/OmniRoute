import { test } from "node:test";
import assert from "node:assert/strict";

import {
  buildRouteBody,
  forwardedHeaders,
  hashSession,
} from "../../open-sse/services/emissary/routeBody.ts";
import { detectMediaParts } from "../../open-sse/utils/mediaParts.ts";

const DATA = "A".repeat(50_000);
const DATA_URL = `data:image/png;base64,${DATA}`;
const SIGNED_URL = "https://b.test/f?sig=SECRET";

function assertStripped(body: Record<string, unknown>): string {
  const text = JSON.stringify(buildRouteBody(body));
  assert.ok(!text.includes("AAAA"), "bytes left in the route body");
  assert.ok(!text.includes("SECRET"), "URL left in the route body");
  assert.ok(text.includes("[omitted]"));
  return text;
}

test("only routed fields leave", () => {
  const out = buildRouteBody({
    model: "c",
    messages: [],
    tools: [],
    max_tokens: 5,
    reasoning_effort: "low",
    metadata: { user: "x" },
    user: "u",
    api_key: "k",
    extra_headers: { a: 1 },
    stream: true,
  });
  assert.deepEqual(Object.keys(out).sort(), [
    "max_tokens",
    "messages",
    "model",
    "reasoning_effort",
    "tools",
  ]);
});

test("every routed field is kept", () => {
  const body = {
    model: "c",
    messages: [],
    input: "hi",
    system: "s",
    instructions: "i",
    tools: [],
    max_tokens: 1,
    max_output_tokens: 2,
    max_completion_tokens: 3,
    reasoning: { effort: "low" },
    reasoning_effort: "low",
    thinking: { type: "enabled" },
    thinking_effort: "low",
    effort: "low",
    output_config: { effort: "low" },
    prompt_cache_key: "p",
  };
  assert.deepEqual(buildRouteBody(body), body);
});

test("tools keep only their definition", () => {
  const mcp = {
    type: "mcp",
    server_label: "gh",
    server_url: "https://s.test",
    headers: { Authorization: "Bearer t" },
    authorization: "t",
  };
  const trimmed = { type: "mcp", server_label: "gh" };
  assert.deepEqual(buildRouteBody({ tools: [mcp] }).tools, [trimmed]);
  assert.deepEqual(buildRouteBody({ tools: [{ type: "namespace", tools: [mcp] }] }).tools, [
    { type: "namespace", tools: [trimmed] },
  ]);
  assert.deepEqual(buildRouteBody({ input: [{ type: "additional_tools", tools: [mcp] }] }).input, [
    { type: "additional_tools", tools: [trimmed] },
  ]);
});

test("image and file bytes are replaced, block types stay", () => {
  const base64 = { type: "base64", media_type: "image/png", data: DATA };
  const text = assertStripped({
    messages: [
      { role: "user", content: [{ type: "image_url", image_url: { url: DATA_URL } }] },
      { role: "user", content: [{ type: "image_url", image_url: { url: SIGNED_URL } }] },
      {
        role: "user",
        content: [
          { type: "image", source: base64 },
          { type: "document", source: { type: "url", url: SIGNED_URL } },
        ],
      },
      {
        role: "user",
        content: [
          { type: "tool_result", tool_use_id: "t", content: [{ type: "image", source: base64 }] },
        ],
      },
    ],
    input: [
      {
        role: "user",
        content: [
          { type: "input_image", image_url: DATA_URL },
          { type: "input_file", filename: "a.pdf", file_data: DATA },
        ],
      },
    ],
  });
  for (const type of ["image_url", "image", "document", "input_image", "input_file"]) {
    assert.ok(text.includes(`"type":"${type}"`));
  }
  assert.ok(text.includes('"media_type":"image/png"'));
  assert.ok(!text.includes("a.pdf"));
});

const MEDIA_CASES: Array<[string, Record<string, unknown>]> = [
  ["chat file part", { type: "file", file: { filename: "a.pdf", file_data: DATA } }],
  ["chat file part by URL", { type: "file", file: { file_url: SIGNED_URL } }],
  ["flat file part", { type: "file", data: DATA, mime_type: "application/pdf" }],
  ["file_url part", { type: "file_url", file_url: { url: SIGNED_URL } }],
  ["string image_url", { type: "image_url", image_url: SIGNED_URL }],
  ["input_audio", { type: "input_audio", input_audio: { data: DATA, format: "wav" } }],
  ["audio_url", { type: "audio_url", audio_url: { url: SIGNED_URL } }],
  ["video_url", { type: "video_url", video_url: { url: SIGNED_URL } }],
  ["input_file by URL", { type: "input_file", file_url: SIGNED_URL }],
  ["flat image", { type: "image", data: DATA, mimeType: "image/png" }],
  ["image field", { type: "image", image: DATA_URL }],
  [
    "image inside a document content source",
    {
      type: "document",
      source: { type: "content", content: [{ type: "image", source: { data: DATA } }] },
    },
  ],
  ["input_video string", { type: "input_video", input_video: DATA_URL }],
  ["input_video object", { type: "input_video", input_video: { url: SIGNED_URL } }],
  ["input_image key", { type: "input_image", input_image: DATA_URL }],
  ["image_url without a type", { image_url: { url: SIGNED_URL } }],
  ["source without a type", { source: { type: "base64", media_type: "image/png", data: DATA } }],
  ["upper-case type", { type: "IMAGE_URL", image_url: { url: SIGNED_URL } }],
  ["video_source", { type: "video_source", source: { url: SIGNED_URL } }],
  ["fileData without a type", { fileData: { fileUri: SIGNED_URL } }],
  ["file_data with file_uri", { file_data: { file_uri: SIGNED_URL } }],
  ["file with fileData", { type: "file", fileData: { fileUri: SIGNED_URL } }],
  ["array payload", { type: "image_url", image_url: [DATA_URL, { href: SIGNED_URL }] }],
  ["unknown key in a media block", { type: "image", blob: { nested: [{ bytes: DATA }] } }],
  ["typeless data with a media type", { data: DATA, mime_type: "application/pdf" }],
  ["typeless file object", { file: { data: DATA } }],
  ["computer screenshot", { type: "computer_screenshot", image_url: DATA_URL }],
  ["generated image", { type: "image_generation_call", result: DATA }],
];

for (const [name, block] of MEDIA_CASES) {
  test(`media: ${name}`, () => {
    const text = assertStripped({ messages: [{ role: "user", content: [block] }] });
    if (block.type) assert.ok(text.includes(`"type":"${block.type}"`));
  });
}

test("media: Responses tool output given as a list of parts", () => {
  const text = assertStripped({
    input: [
      {
        type: "function_call_output",
        call_id: "c",
        output: [
          { type: "input_text", text: "done" },
          { type: "input_image", image_url: DATA_URL },
        ],
      },
    ],
  });
  assert.ok(text.includes('"text":"done"'));
});

test("media: document nested in a tool result, and in system", () => {
  const document = { type: "document", source: { type: "base64", data: DATA } };
  assertStripped({
    messages: [{ role: "user", content: [{ type: "tool_result", content: [document] }] }],
    system: [document],
  });
});

test("media: bytes held under a key, with no media block type", () => {
  assertStripped({
    messages: [
      { role: "assistant", content: null, audio: { id: "a", data: DATA } },
      { role: "user", content: [{ inline_data: { mime_type: "image/png", data: DATA } }] },
      { role: "user", content: [{ inlineData: { mimeType: "image/png", data: DATA } }] },
    ],
  });
});

test("media: messages[].images and array instructions", () => {
  assertStripped({ messages: [{ role: "user", content: "hi", images: [DATA] }] });
  const text = assertStripped({
    instructions: [
      { type: "input_text", text: "be brief" },
      { type: "input_image", image_url: DATA_URL },
    ],
  });
  assert.ok(text.includes('"text":"be brief"'));
});

test("media: every shape detectMediaParts recognizes", () => {
  const base64 = (mime: string) => ({ type: "base64", media_type: mime, data: DATA });
  const parts = [
    { inlineData: { mimeType: "image/png", data: DATA } },
    { inline_data: { mime_type: "audio/wav", data: DATA } },
    { fileData: { mimeType: "video/mp4", fileUri: SIGNED_URL } },
    { file_data: { mime_type: "application/pdf", file_uri: SIGNED_URL } },
    { type: "file", file: { file_data: DATA } },
    { type: "file_url", file_url: SIGNED_URL },
    { type: "input_file", file_url: SIGNED_URL },
    { type: "document", source: base64("application/pdf") },
    { type: "document", document: { url: SIGNED_URL } },
    { type: "image_url", image_url: SIGNED_URL },
    { type: "input_image", image_url: { url: DATA_URL } },
    { type: "image", source: base64("image/png") },
    { type: "image", source: { type: "url", url: SIGNED_URL } },
    { type: "Image", image: DATA },
    { image_url: SIGNED_URL },
    { input_image: DATA },
    { source: { media_type: "IMAGE/PNG", data: DATA } },
    { type: "input_audio", input_audio: { data: DATA, format: "wav" } },
    { type: "audio_url", audio_url: { url: SIGNED_URL } },
    { source: base64("audio/wav") },
    { type: "input_video", video_url: SIGNED_URL },
    { type: "input_video", input_video: { url: SIGNED_URL } },
    { type: "input_video", url: SIGNED_URL },
    { type: "video_url", video_url: { url: SIGNED_URL } },
    { source: base64("video/mp4") },
    { type: "video", source: { type: "url", url: SIGNED_URL } },
    { type: "video_source", source: { url: SIGNED_URL } },
    { source: { media_type: "video/mp4", url: SIGNED_URL } },
    { type: "tool_result", content: [{ type: "image_url", image_url: SIGNED_URL }] },
  ];
  const shapes = new Set<string>();
  for (const part of parts) {
    const found = detectMediaParts([{ content: [part] }]);
    assert.ok(found.length > 0, `not recognized: ${Object.keys(part).join()}`);
    for (const hit of found) shapes.add(hit.shape);
    assertStripped({ messages: [{ role: "user", content: [part] }] });
  }
  assert.equal(shapes.size, 12);
});

/** One block of a user message. */
const part = (block: Record<string, unknown>) => ({
  messages: [{ role: "user", content: [block] }],
});

/** Base64, as it looks under a key that usually holds text. */
const BYTES = "SECRET".repeat(20);

// "SECRET" stands for a token, a URL, a file name or bytes: it must not leave.
const LEAKS: Array<[string, Record<string, unknown>]> = [
  [
    "an MCP server directly in input",
    {
      input: [
        {
          type: "mcp",
          server_label: "gh",
          server_url: "https://s.test/SECRET",
          headers: { Authorization: "SECRET" },
          authorization: "SECRET",
        },
      ],
    },
  ],
  [
    "a single tool on a message",
    { messages: [{ role: "user", content: "hi", tool: { type: "mcp", server_url: "SECRET" } }] },
  ],
  [
    "mcp_servers on a message",
    {
      messages: [
        {
          role: "user",
          content: "hi",
          mcp_servers: [{ type: "url", url: "SECRET", authorization_token: "SECRET" }],
        },
      ],
    },
  ],
  [
    "metadata on a message",
    { messages: [{ role: "user", content: "hi", metadata: { user_id: "SECRET", k: ["SECRET"] } }] },
  ],
  [
    "connection settings inside a tool's function",
    {
      tools: [
        {
          type: "function",
          function: { name: "f", server_url: "SECRET", headers: { Authorization: "SECRET" } },
        },
      ],
    },
  ],
  [
    "connection settings inside a custom tool",
    { tools: [{ custom: { name: "f", url: "SECRET" } }] },
  ],
  [
    "the environment of a shell call",
    { input: [{ type: "local_shell_call", action: { type: "exec", env: { TOKEN: "SECRET" } } }] },
  ],
  [
    "a resource link",
    part({ type: "resource_link", uri: "SECRET", name: "SECRET", title: "SECRET" }),
  ],
  ["the source of a search result", part({ type: "search_result", source: "SECRET", title: "t" })],
  [
    "the URLs of a web search call",
    {
      input: [
        {
          type: "web_search_call",
          action: { type: "open_page", url: "SECRET", sources: [{ type: "url", url: "SECRET" }] },
          results: [{ title: "t", url: "SECRET" }],
        },
      ],
    },
  ],
  [
    "citations",
    part({
      type: "output_text",
      text: "t",
      annotations: [
        { type: "url_citation", url: "SECRET", title: "t" },
        { type: "file_citation", file_id: "SECRET", filename: "SECRET", title: "SECRET" },
      ],
    }),
  ],
  ["a pdf part", part({ type: "pdf", data: "SECRET" })],
  ["a media part", part({ type: "media", data: "SECRET", name: "SECRET", title: "SECRET" })],
  ["a video_base64 part", part({ type: "video_base64", data: "SECRET", text: "SECRET" })],
  [
    "an AI SDK file part",
    part({ type: "file", mediaType: "application/pdf", data: "SECRET", filename: "SECRET" }),
  ],
  ["an AI SDK image", part({ type: "file", mediaType: "image/png", text: "SECRET" })],
  ["a source without a type", part({ source: { data: "SECRET" } })],
  ["a source with bytes", part({ source: { type: "text", mediaType: "a/pdf", data: "SECRET" } })],
  ["image bytes held as text", part({ type: "image", text: "SECRET" })],
  [
    "image bytes nested as text",
    part({ type: "image", source: { content: [{ text: "SECRET" }] } }),
  ],
  [
    "image bytes in a text source",
    part({ type: "image", source: { type: "text", data: "SECRET" } }),
  ],
  ["image bytes under an image key", part({ image_url: { content: "SECRET" } })],
  ["images on a message", { messages: [{ role: "user", content: "hi", images: ["SECRET"] }] }],
  [
    "the name of a document",
    part({
      type: "document",
      title: "SECRET",
      name: "SECRET",
      file_id: "SECRET",
      source: { type: "file", file_id: "SECRET" },
    }),
  ],
  [
    "the name of an input_file",
    part({ type: "input_file", filename: "SECRET", file_id: "SECRET", title: "SECRET" }),
  ],
  [
    "the name of a chat file",
    part({ type: "file", file: { filename: "SECRET", file_id: "SECRET", name: "SECRET" } }),
  ],
  ["the id of a file", part({ type: "document", id: "SECRET", source: { id: "SECRET" } })],
  ["document bytes held as content", part({ type: "document", content: BYTES })],
  [
    "document bytes in a base64 source",
    part({
      type: "document",
      source: { type: "base64", media_type: "application/pdf", content: BYTES },
    }),
  ],
  [
    "a data URL held as file content",
    part({ type: "file", file: { content: "data:application/pdf;base64,SECRET" } }),
  ],
  [
    "the names of attachments",
    {
      messages: [
        {
          role: "user",
          content: "hi",
          attachments: [{ id: "SECRET", name: "SECRET", contentType: "text/csv", url: "SECRET" }],
          experimental_attachments: [{ name: "SECRET", url: "SECRET" }],
        },
      ],
    },
  ],
  [
    "names and ids in metadata",
    {
      messages: [
        { role: "user", content: "hi", metadata: { name: "SECRET", id: "SECRET", text: "SECRET" } },
      ],
      input: [
        { type: "message", role: "user", content: "hi", metadata: { user: { id: "SECRET" } } },
      ],
    },
  ],
];

for (const [name, body] of LEAKS) {
  test(`stays behind: ${name}`, () => {
    assert.ok(!JSON.stringify(buildRouteBody(body)).includes("SECRET"));
  });
}

test("what routing needs is unchanged", () => {
  const messages = [
    { role: "system", content: "be brief" },
    { role: "user", content: [{ type: "text", text: "hi", cache_control: { type: "ephemeral" } }] },
    {
      role: "assistant",
      content: [
        { type: "thinking", thinking: "hm" },
        {
          type: "tool_use",
          id: "t1",
          name: "fetch",
          input: { url: "u", nested: { headers: "h" } },
        },
        { type: "server_tool_use", id: "t2", name: "web_search", input: { query: "q" } },
        { type: "mcp_tool_use", id: "t3", name: "n", server_name: "gh", input: { token: "x" } },
      ],
    },
    {
      role: "user",
      content: [
        { type: "tool_result", tool_use_id: "t1", is_error: false, content: "plain" },
        { type: "tool_result", tool_use_id: "t2", content: [{ type: "text", text: "part" }] },
        { type: "tool_reference", tool_name: "later" },
        {
          type: "text_editor_code_execution_tool_result",
          tool_use_id: "t2",
          content: {
            type: "text_editor_code_execution_str_replace_result",
            old_start: 3,
            lines: ["-a", "+b"],
          },
        },
      ],
    },
    {
      role: "assistant",
      content: null,
      reasoning_content: "why",
      refusal: "no",
      tool_calls: [
        { index: 0, id: "c1", type: "function", function: { name: "f", arguments: '{"url":"u"}' } },
        { id: "c2", type: "function", function: { name: "f", arguments: { url: "u" } } },
        { id: "c3", type: "custom", custom: { name: "patch", input: "*** Begin" } },
      ],
    },
    { role: "tool", tool_call_id: "c1", name: "f", content: "result" },
  ];
  const input = [
    "a bare string",
    { type: "message", role: "assistant", phase: "final", status: "completed", content: "done" },
    { type: "reasoning", id: "r", summary: [{ type: "summary_text", text: "s" }] },
    { type: "function_call", call_id: "c", name: "f", arguments: "{}", status: "completed" },
    { type: "function_call_output", call_id: "c", output: [{ type: "input_text", text: "ok" }] },
    { type: "custom_tool_call", call_id: "d", name: "apply_patch", input: "*** Begin Patch" },
    { type: "custom_tool_call_output", call_id: "d", output: "Done" },
    {
      type: "local_shell_call",
      call_id: "e",
      action: { type: "exec", command: ["ls", "-la"], timeout_ms: 5 },
    },
    { type: "shell_call", call_id: "g", action: { commands: ["ls"], max_output_length: 9 } },
    {
      type: "shell_call_output",
      call_id: "g",
      output: [{ stdout: "o", stderr: "e", outcome: { type: "exit", exit_code: 0 } }],
    },
    { type: "code_interpreter_call", code: "1+1", outputs: [{ type: "logs", logs: "2" }] },
    {
      type: "apply_patch_call",
      call_id: "h",
      operation: { type: "update_file", path: "src/a.ts", diff: "+a" },
    },
    { type: "computer_call", call_id: "i", action: { type: "keypress", keys: ["CTRL", "S"] } },
    { type: "web_search_call", action: { type: "search", query: "q", queries: ["q", "r"] } },
    { type: "mcp_call", server_label: "gh", name: "n", arguments: "{}", output: "o", error: "e" },
    { type: "mcp_approval_response", approval_request_id: "[omitted]", reason: "not now" },
  ];
  const body = {
    messages,
    input,
    system: [{ type: "text", text: "s", cache_control: { type: "ephemeral", ttl: "1h" } }],
    instructions: "i",
  };
  assert.deepEqual(buildRouteBody(body), body);
});

test("an image is still announced by its type and media type", () => {
  const image = { type: "image", source: { type: "base64", media_type: "image/png", data: DATA } };
  assert.deepEqual(buildRouteBody(part(image)), {
    messages: [
      {
        role: "user",
        content: [
          { ...image, source: { type: "base64", media_type: "image/png", data: "[omitted]" } },
        ],
      },
    ],
  });
});

test("tool definitions stay whole, wherever they are declared", () => {
  const schema = {
    type: "object",
    properties: {
      image: { type: "string", description: "an image", enum: ["a"] },
      file: { type: "object", properties: { url: { type: "string", description: "u" } } },
    },
  };
  const tools = [
    { name: "a", description: "d", input_schema: schema },
    { type: "function", name: "b", description: "d", parameters: schema },
    { type: "function", function: { name: "c", description: "d", parameters: schema } },
    { type: "custom", custom: { name: "e", format: { type: "grammar", definition: "x" } } },
    { type: "custom", name: "f", format: { type: "grammar", syntax: "lark", definition: "x" } },
  ];
  const body = { tools, input: [{ type: "additional_tools", role: "developer", tools }] };
  assert.deepEqual(buildRouteBody(body), body);
});

test("text documents keep their text", () => {
  const messages = [
    {
      role: "user",
      content: [
        { type: "document", source: { type: "text", media_type: "text/plain", data: "body" } },
        { type: "document", source: { type: "content", content: "body" } },
        {
          type: "document",
          source: { type: "content", content: [{ type: "text", text: "body" }] },
        },
        { type: "file", file: { content: "body" } },
        { type: "file", text: "body" },
        // A long line that isn't base64.
        { type: "file", file: { content: `${"/".repeat(80)}\nbody` } },
        { type: "document", content: `${"-".repeat(80)}\nbody` },
      ],
    },
  ];
  assert.deepEqual(buildRouteBody({ messages }), { messages });
});

test("tool-call arguments are never changed", () => {
  const args = {
    file: { data: "d" },
    image_url: "u",
    source: { type: "url", url: "u" },
    attachment: { type: "file", url: "u" },
  };
  const messages = [
    { role: "assistant", content: [{ type: "tool_use", id: "t", name: "n", input: args }] },
    { role: "assistant", tool_calls: [{ type: "function", function: { arguments: args } }] },
  ];
  assert.deepEqual(buildRouteBody({ messages }), { messages });
});

test("tools are trimmed on a lone input object and on messages items", () => {
  const mcp = {
    type: "mcp",
    server_label: "gh",
    server_url: "https://s.test",
    headers: { Authorization: "Bearer t" },
    authorization: "t",
  };
  const item = { type: "additional_tools", tools: [mcp] };
  const trimmed = { type: "additional_tools", tools: [{ type: "mcp", server_label: "gh" }] };
  assert.deepEqual(buildRouteBody({ input: item }).input, trimmed);
  assert.deepEqual(buildRouteBody({ messages: [item] }).messages, [trimmed]);
});

test("plain text is never changed", () => {
  const messages = [
    { role: "user", content: `see ${SIGNED_URL} and ${DATA_URL}` },
    { role: "user", content: [{ type: "text", text: DATA_URL }] },
    { role: "tool", tool_call_id: "c", content: SIGNED_URL },
  ];
  const input = [{ type: "function_call_output", call_id: "c", output: SIGNED_URL }];
  assert.deepEqual(buildRouteBody({ messages, input }), { messages, input });
});

test("the caller's body is untouched", () => {
  const body = {
    messages: [
      {
        role: "user",
        content: [
          { type: "image_url", image_url: { url: DATA_URL } },
          { type: "image", source: { type: "base64", data: DATA } },
        ],
      },
    ],
    input: [{ type: "additional_tools", tools: [{ type: "mcp", headers: { a: "b" } }] }],
    tools: [{ type: "mcp", authorization: "t" }],
    user: "u",
  };
  const before = structuredClone(body);
  buildRouteBody(body);
  assert.deepEqual(body, before);
});

test("headers: only the allowlist", () => {
  const out = forwardedHeaders(
    new Headers({
      "user-agent": "cc/1",
      "x-session-id": "s",
      authorization: "Bearer k",
      "x-api-key": "k",
      cookie: "c",
      "x-omniroute-session": "s",
      "x-request-id": "r",
    })
  );
  assert.deepEqual(out, { "user-agent": "cc/1", "x-session-id": "s", "x-request-id": "r" });
});

test("headers: the whole allowlist, from a plain object in any casing", () => {
  const allowed = [
    "user-agent",
    "originator",
    "x-emissary-client",
    "x-claude-code-session-id",
    "x-session-id",
    "session-id",
    "thread-id",
    "x-task-id",
    "x-request-id",
    "x-client-request-id",
  ];
  const headers = Object.fromEntries(allowed.map((name) => [name.toUpperCase(), name]));
  assert.deepEqual(
    forwardedHeaders({
      ...headers,
      Authorization: "Bearer k",
      "X-Api-Key": "k",
      "thread-ID2": "x",
    }),
    Object.fromEntries(allowed.map((name) => [name, name]))
  );
  assert.deepEqual(forwardedHeaders({ "User-Agent": ["a"] }), {});
  assert.deepEqual(forwardedHeaders(null), {});
  assert.deepEqual(forwardedHeaders(undefined), {});
});

test("session hash", () => {
  assert.equal(hashSession("key1", null), null);
  assert.match(hashSession("key1", "ext:s")!, /^[0-9a-f]{64}$/);
  assert.equal(hashSession("key1", "ext:s"), hashSession("key1", "ext:s"));
  assert.notEqual(hashSession("key1", "ext:s"), hashSession("key2", "ext:s"));
  assert.match(hashSession(null, "ext:s")!, /^[0-9a-f]{64}$/);
});
