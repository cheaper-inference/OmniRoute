/**
 * A client that asks for `thinking.display: "titles"` sends the beta
 * `thinking-display-titles-2026-12-01`. A client that wants fine-grained tool streaming sends
 * `fine-grained-tool-streaming-2025-05-14`. The body fields pass through, so both betas must
 * pass through too when the client sent them. Betas the client did not send are never added.
 */
import test from "node:test";
import assert from "node:assert/strict";

const {
  ANTHROPIC_BETA_API_KEY,
  FORWARDABLE_CLIENT_BETAS,
  applyClientAnthropicBeta,
  mergeClientAnthropicBeta,
} = await import("../../open-sse/config/anthropicHeaders.ts");
const { applyBetaRejectionRecovery, stripLearnedRejectedBetas } =
  await import("../../open-sse/executors/base/betaRejectionRecovery.ts");
const { stripRedactThinkingBetaForVisibleThinking } =
  await import("../../open-sse/executors/base/redactThinkingBeta.ts");

const TITLES = "thinking-display-titles-2026-12-01";
const FINE_GRAINED = "fine-grained-tool-streaming-2025-05-14";

for (const beta of [TITLES, FINE_GRAINED]) {
  test(`the forward list holds ${beta}`, () => {
    assert.ok(FORWARDABLE_CLIENT_BETAS.includes(beta));
  });

  test(`an API-key request keeps ${beta} when the client sent it`, () => {
    const out = mergeClientAnthropicBeta(ANTHROPIC_BETA_API_KEY, `other-client-beta,${beta}`);
    assert.equal(out.split(",").filter((token) => token === beta).length, 1, out);
  });

  test(`a relay request with no beta of its own keeps ${beta} when the client sent it`, () => {
    const headers: Record<string, string> = {};
    applyClientAnthropicBeta(headers, `other-client-beta,${beta}`, { seedWhenAbsent: true });
    assert.equal(headers["anthropic-beta"], beta);
  });

  test(`${beta} is not added when the client did not send it`, () => {
    const out = mergeClientAnthropicBeta("oauth-2025-04-20", "effort-2025-11-24");
    assert.equal(out.split(",").includes(beta), false, out);
  });
}

test("a beta that is not on the list is still dropped", () => {
  const out = mergeClientAnthropicBeta("oauth-2025-04-20", "some-future-beta-2099-01-01");
  assert.equal(out, "oauth-2025-04-20");
});

const CONTEXT_1M = "context-1m-2025-08-07";

const unnamed = (_beta: string) => "invalid beta flag";
const named = (beta: string) => `Unexpected value(s) \`${beta}\` for the \`anthropic-beta\` header`;

/** One request to a relay that refuses some betas: the reply status and the betas of each send. */
async function ask(connectionId: string, clientBeta: string, refused: string[], say = unnamed) {
  const sends: string[] = [];
  const provider = "anthropic-compatible-relay";
  const headers: Record<string, string> = { "anthropic-beta": clientBeta };
  const relay = () => {
    const betas = headers["anthropic-beta"] ?? "";
    sends.push(betas);
    const first = betas.split(",").find((beta) => refused.includes(beta));
    return first
      ? Response.json({ type: "error", error: { message: say(first) } }, { status: 400 })
      : Response.json({ type: "message" });
  };
  stripLearnedRejectedBetas(headers, provider, connectionId);
  const response = await applyBetaRejectionRecovery({
    response: relay(),
    url: "https://relay.example/v1/messages",
    provider,
    connectionId,
    headers,
    clientBeta,
    fetchOptions: { method: "POST" },
    fetchFn: async () => relay(),
  });
  return { status: response.status, sends };
}

for (const beta of [TITLES, FINE_GRAINED]) {
  test(`a relay that refuses ${beta} without naming it is asked again without it`, async () => {
    const connection = `refuses-${beta}`;
    const clientBeta = `${CONTEXT_1M},${beta}`;
    assert.deepEqual(await ask(connection, clientBeta, [beta]), {
      status: 200,
      sends: [clientBeta, CONTEXT_1M],
    });
    // Remembered, and the long-context beta the relay takes is still there.
    assert.deepEqual(await ask(connection, clientBeta, [beta]), {
      status: 200,
      sends: [CONTEXT_1M],
    });
  });
}

test("a relay that refuses the long-context beta without naming it loses only that one", async () => {
  const clientBeta = `${CONTEXT_1M},${TITLES},${FINE_GRAINED}`;
  assert.deepEqual(await ask("refuses-1m", clientBeta, [CONTEXT_1M]), {
    status: 200,
    sends: [clientBeta, CONTEXT_1M, ""],
  });
  assert.deepEqual(await ask("refuses-1m", clientBeta, [CONTEXT_1M]), {
    status: 200,
    sends: [`${TITLES},${FINE_GRAINED}`],
  });
});

test("a relay that names one refused beta at a time still gets a request it takes", async () => {
  const clientBeta = `${CONTEXT_1M},${TITLES},${FINE_GRAINED}`;
  assert.deepEqual(await ask("names-one", clientBeta, [TITLES, FINE_GRAINED], named), {
    status: 200,
    sends: [clientBeta, `${CONTEXT_1M},${FINE_GRAINED}`, CONTEXT_1M],
  });
});

test("a refusal without the long-context beta does not take it from a later request", async () => {
  await ask("no-1m", `effort-2025-11-24,${TITLES}`, [TITLES]);
  assert.deepEqual(await ask("no-1m", CONTEXT_1M, [TITLES]), { status: 200, sends: [CONTEXT_1M] });
});

test("a refused long-context beta does not take the other betas out", async () => {
  const message = "The long context beta is not yet available for this subscription.";
  const clientBeta = `${CONTEXT_1M},${FINE_GRAINED}`;
  assert.deepEqual(await ask("says-1m", clientBeta, [CONTEXT_1M], () => message), {
    status: 200,
    sends: [clientBeta, FINE_GRAINED],
  });
});

test("the redact-thinking beta OmniRoute adds does not go with a request for titles", () => {
  const headers = { "anthropic-beta": `${ANTHROPIC_BETA_API_KEY},${TITLES}` };
  assert.match(headers["anthropic-beta"], /redact-thinking-/);
  const thinking = { type: "adaptive", display: "titles" };
  stripRedactThinkingBetaForVisibleThinking(headers, { thinking }, { "anthropic-beta": TITLES });
  assert.doesNotMatch(headers["anthropic-beta"], /redact-thinking-/);
  assert.ok(headers["anthropic-beta"].endsWith(TITLES));
});

test("a Claude login keeps the redact-thinking beta", () => {
  const headers = { "anthropic-beta": "oauth-2025-04-20,redact-thinking-2026-02-12" };
  const body = { thinking: { type: "adaptive", display: "titles" } };
  stripRedactThinkingBetaForVisibleThinking(headers, body, null, { claudeOAuth: true });
  assert.match(headers["anthropic-beta"], /redact-thinking-/);
});
