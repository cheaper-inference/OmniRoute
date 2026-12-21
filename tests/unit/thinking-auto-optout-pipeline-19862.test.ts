import assert from "node:assert/strict";
import { test } from "node:test";

import { translateRequest } from "../../open-sse/translator/index.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { openaiToClaudeRequest } from "../../open-sse/translator/request/openai-to-claude.ts";
import { applyNoThinkingAlias } from "../../open-sse/utils/noThinkingAlias.ts";
import {
  DEFAULT_THINKING_CONFIG,
  setThinkingBudgetConfig,
  ThinkingMode,
} from "../../open-sse/services/thinkingBudget.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

const CLAUDE_MODEL = "claude-haiku-4-5-20251001";

test.after(() => {
  setThinkingBudgetConfig(DEFAULT_THINKING_CONFIG);
  resetDbInstance();
});

function withAutoMode(run: () => void) {
  setThinkingBudgetConfig({ mode: ThinkingMode.AUTO });
  try {
    run();
  } finally {
    setThinkingBudgetConfig(DEFAULT_THINKING_CONFIG);
  }
}

test("AUTO: a no-think/ Chat Completions request reaches Claude with thinking disabled", () => {
  withAutoMode(() => {
    const body: Record<string, unknown> = {
      model: `no-think/claude/${CLAUDE_MODEL}`,
      messages: [{ role: "user", content: "Hello" }],
      reasoning_effort: "high",
      thinking: { type: "enabled", budget_tokens: 2048 },
    };
    applyNoThinkingAlias(body, { claudeFormat: false });

    const result = translateRequest(
      FORMATS.OPENAI,
      FORMATS.CLAUDE,
      CLAUDE_MODEL,
      body,
      false,
      null,
      "claude"
    );
    assert.deepEqual(result.thinking, { type: "disabled" });
  });
});

test("AUTO: a no-think/ Messages request keeps thinking disabled", () => {
  withAutoMode(() => {
    const body: Record<string, unknown> = {
      model: `no-think/claude/${CLAUDE_MODEL}`,
      max_tokens: 1024,
      messages: [{ role: "user", content: "Hello" }],
      thinking: { type: "enabled", budget_tokens: 2048 },
    };
    applyNoThinkingAlias(body, { claudeFormat: true });

    const result = translateRequest(
      FORMATS.CLAUDE,
      FORMATS.CLAUDE,
      CLAUDE_MODEL,
      body,
      false,
      null,
      "claude"
    );
    assert.deepEqual(result.thinking, { type: "disabled" });
  });
});

test("AUTO: reasoning_effort none or off is stripped on an OpenAI-compatible target outside the list", () => {
  withAutoMode(() => {
    for (const effort of ["none", " OFF "]) {
      const result = translateRequest(
        FORMATS.OPENAI,
        FORMATS.OPENAI,
        "qwen3-32b",
        {
          model: "qwen3-32b",
          messages: [{ role: "user", content: "Hello" }],
          reasoning_effort: effort,
        },
        false,
        null,
        "openai-compatible-local"
      );
      // openai-compatible-local is outside config/thinkingDisabledProviders.ts: AUTO strips the
      // opt-out there, as before.
      assert.equal(result.reasoning_effort, undefined, effort);
    }
  });
});

test("AUTO: reasoning_effort none or off reaches an OpenAI-format provider in the list", () => {
  withAutoMode(() => {
    for (const effort of ["none", " OFF "]) {
      const result = translateRequest(
        FORMATS.OPENAI,
        FORMATS.OPENAI,
        "deepseek-chat",
        {
          model: "deepseek-chat",
          messages: [{ role: "user", content: "Hello" }],
          reasoning_effort: effort,
        },
        false,
        null,
        "deepseek"
      );
      assert.equal(result.reasoning_effort, effort.trim().toLowerCase(), effort);
    }
  });
});

test("AUTO: other reasoning levels are still stripped on an OpenAI-compatible target", () => {
  withAutoMode(() => {
    const result = translateRequest(
      FORMATS.OPENAI,
      FORMATS.OPENAI,
      "qwen3-32b",
      {
        model: "qwen3-32b",
        messages: [{ role: "user", content: "Hello" }],
        reasoning_effort: "high",
      },
      false,
      null,
      "openai-compatible-local"
    );
    assert.equal(result.reasoning_effort, undefined);
  });
});

function forcedToolRequest(fields: Record<string, unknown>) {
  return {
    model: CLAUDE_MODEL,
    messages: [{ role: "user", content: "Hello" }],
    tools: [
      {
        type: "function",
        function: { name: "lookup", parameters: { type: "object", properties: {} } },
      },
    ],
    tool_choice: { type: "function", function: { name: "lookup" } },
    ...fields,
  };
}

test("a forced tool_choice keeps an explicit thinking opt-out", () => {
  for (const fields of [{ reasoning_effort: "none" }, { thinking: { type: "disabled" } }]) {
    const result = openaiToClaudeRequest(CLAUDE_MODEL, forcedToolRequest(fields), false);
    assert.deepEqual(result.thinking, { type: "disabled" }, JSON.stringify(fields));
  }
});

test("a forced tool_choice still removes extended thinking", () => {
  const result = openaiToClaudeRequest(
    CLAUDE_MODEL,
    forcedToolRequest({ reasoning_effort: "high" }),
    false
  );
  assert.equal(result.thinking, undefined);
});

test("a forced tool_choice without a named tool keeps the opt-out and drops the choice", () => {
  for (const fields of [{ reasoning_effort: "none" }, { thinking: { type: "disabled" } }]) {
    for (const tools of [undefined, [], [{ type: "function", function: { name: " " } }]]) {
      const body: Record<string, unknown> = {
        model: CLAUDE_MODEL,
        messages: [{ role: "user", content: "Hello" }],
        tool_choice: "required",
        ...fields,
      };
      if (tools) body.tools = tools;
      const label = JSON.stringify({ fields, tools });
      const result = openaiToClaudeRequest(CLAUDE_MODEL, body, false);
      assert.deepEqual(result.thinking, { type: "disabled" }, label);
      assert.equal(result.tool_choice, undefined, label);
    }
  }
});

test("Chat Completions to Claude reads a padded, upper-case opt-out", () => {
  for (const effort of [" Off ", "NONE"]) {
    const result = openaiToClaudeRequest(
      CLAUDE_MODEL,
      {
        model: CLAUDE_MODEL,
        messages: [{ role: "user", content: "Hello" }],
        reasoning_effort: effort,
      },
      false
    );
    assert.deepEqual(result.thinking, { type: "disabled" }, effort);
  }
});

test("Chat Completions to Claude still ignores a padded effort that is not an opt-out", () => {
  for (const [effort, expected] of [
    [" high ", undefined],
    [" none ", { type: "disabled" }],
  ] as const) {
    const result = openaiToClaudeRequest(
      CLAUDE_MODEL,
      {
        model: CLAUDE_MODEL,
        messages: [{ role: "user", content: "Hello" }],
        reasoning_effort: effort,
      },
      false
    );
    assert.deepEqual(result.thinking, expected, JSON.stringify(effort));
  }
});
