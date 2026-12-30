/**
 * #24779 on the Responses API. The assistant writes a sentence and then calls a tool, so the turn
 * is still open, but the body adapter keeps the sentence and drops the call. The sentence then
 * looked like a final reply, and the user message before it was deduplicated.
 * Run: node --import tsx/esm --test tests/unit/compression/session-dedup-responses-turn-24779.test.ts
 */

import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  adaptBodyForCompression,
  applyCompressionMessageSymbols,
  extractCompressionMessageSymbols,
} from "../../../open-sse/services/compression/bodyAdapter.ts";
import { sessionDedupEngine } from "../../../open-sse/services/compression/engines/session-dedup/index.ts";

const APPROVAL = [
  "Yes, go ahead",
  "Please apply the migration across staging and production clusters,",
  "verify the rollback checkpoint is recorded before restarting workers,",
  "and summarize the health-check metrics once every node is back online.",
].join("\n");
const MARKER = /\[dedup:ref sha=[0-9a-f]{24}\]/;

type Item = Record<string, unknown>;
const say = (role: string, content: string): Item => ({ type: "message", role, content });
const call = (id: string): Item => ({
  type: "function_call",
  call_id: id,
  name: "migrate",
  arguments: "{}",
});
const output = (id: string, text = "ok"): Item => ({
  type: "function_call_output",
  call_id: id,
  output: text,
});

const ASKED_AND_APPROVED = [
  say("user", APPROVAL),
  say("assistant", "Do you want me to proceed with this plan?"),
  say("user", APPROVAL),
];

const sameThread = (body: Item): Item => body;

/** Messages cross to the compression worker as plain data; their symbols travel separately. */
function throughWorker(body: Item): Item {
  const messages = body.messages as unknown[];
  const meta = structuredClone(extractCompressionMessageSymbols(messages));
  const copy = structuredClone(body);
  applyCompressionMessageSymbols(copy.messages as unknown[], meta);
  return copy;
}

/** The latest approval after Session Dedup, through the same adapter that requests use. */
function latestApproval(later: Item[], carry = sameThread): string {
  const input = [...ASKED_AND_APPROVED, ...later];
  const adapter = adaptBodyForCompression({ model: "gpt-5.5", input });
  const { body } = sessionDedupEngine.apply(carry(adapter.body));
  const restored = adapter.restore(body).input as Array<{ content: string }>;
  assert.equal(restored.length, input.length);
  assert.equal(restored[0].content, APPROVAL);
  return restored[2].content;
}

describe("session-dedup current turn on the Responses API (#24779)", () => {
  const running = say("assistant", "Running the migration.");
  const open: Array<[string, Item[]]> = [
    ["the assistant writes before calling a tool", [running, call("c1"), output("c1")]],
    [
      "it writes before each of several calls",
      [
        running,
        call("c1"),
        output("c1"),
        say("assistant", "Checking the workers."),
        call("c2"),
        output("c2"),
      ],
    ],
    ["it calls the tool without writing", [call("c1"), output("c1")]],
    ["the tool returns nothing", [running, call("c1"), output("c1", "")]],
    ["it writes after the call", [call("c1"), running, output("c1")]],
    [
      "it writes twice before the call",
      [say("assistant", "The checkpoint is there."), running, call("c1"), output("c1", "")],
    ],
    [
      "it reasons between the sentence and the call",
      [running, { type: "reasoning", summary: [] }, call("c1"), output("c1", "")],
    ],
    ...["custom_tool_call", "local_shell_call", "apply_patch_call"].map(
      (type): [string, Item[]] => [
        `the call type is ${type}`,
        [running, { type, call_id: "c1" }, { type: `${type}_output`, call_id: "c1", output: "" }],
      ]
    ),
    ["it searches for a tool", [running, { type: "tool_search_call", call_id: "c1" }]],
    ...["tool_search_output", "tool_search_result"].map((type): [string, Item[]] => [
      `the search comes back as ${type}`,
      [running, { type, call_id: "c1", tools: [] }],
    ]),
  ];

  for (const [label, later] of open) {
    it(`keeps the approval when ${label}`, () => {
      assert.equal(latestApproval(later), APPROVAL);
      assert.equal(latestApproval(later, throughWorker), APPROVAL, "in the compression worker");
    });
  }

  it("still deduplicates the approval once a final reply closes the turn", () => {
    const later = [
      running,
      call("c1"),
      output("c1"),
      say("assistant", "All steps completed."),
      say("user", "thanks"),
    ];
    assert.match(latestApproval(later), MARKER);
    assert.match(latestApproval(later, throughWorker), MARKER);
  });

  it("does not mark an earlier final reply when a later turn calls a tool", () => {
    const later = [
      say("assistant", "All steps completed."),
      say("user", "thanks, now restart"),
      call("c1"),
      output("c1"),
    ];
    assert.match(latestApproval(later), MARKER);
  });

  it("does not mark an earlier final reply when the later turn opens with an image link", () => {
    const image = { type: "input_image", image_url: "https://example.com/screen.png" };
    const later = [
      say("assistant", "All steps completed."),
      { type: "message", role: "user", content: [image] },
      call("c1"),
      output("c1"),
    ];
    assert.match(latestApproval(later), MARKER);
  });

  it("does not go back over the same messages for every call", () => {
    // 40,000 of each take well under a second. Going back over all of them each time takes minutes.
    const many = 40_000;
    const input = [
      ...Array.from({ length: many }, () => say("assistant", "a")),
      ...Array.from({ length: many }, (_, i) => call(`c${i}`)),
    ];
    const start = performance.now();
    adaptBodyForCompression({ model: "gpt-5.5", input });
    const elapsed = performance.now() - start;
    assert.ok(elapsed < 10_000, `took ${Math.round(elapsed)} ms`);
  });
});
