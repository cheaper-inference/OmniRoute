/**
 * An `auto` route can prefer one model family (`autoConfig.preferFamily`). placeFamilyFirst() gives
 * it two tries and then leaves the request to the usual order (#21906).
 */
import test from "node:test";
import assert from "node:assert/strict";
import type { ComboLike, ResolvedComboTarget } from "../../open-sse/services/combo/types.ts";

const { placeFamilyFirst } = await import("../../open-sse/services/combo/familyPreference.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

// Each target is written as "account model"; the account's first word is its provider.
const FABLE = "claude-fable-5-2";
const HAIKU = "claude-haiku-5-5";
const SONNET = "claude-sonnet-5";
const SONNET_5_5 = "claude-sonnet-5-5";
const GPT = "gpt-6.2-sol";
const GEMINI = "gemini-3.1-pro-preview";

function toTarget(name: string) {
  const [connectionId, model] = name.split(" ");
  const [provider] = connectionId.split("-");
  const modelStr = `${provider}/${model}`;
  return { provider, connectionId, modelStr, executionKey: name } as ResolvedComboTarget;
}

type Options = {
  family?: string;
  /** The candidates in the order the route lists them, which does not change between requests. */
  route?: string[];
  sessionAccount?: string;
  body?: object;
};

async function order(usual: string[], options: Options = {}) {
  const { family = "claude-sonnet", route = usual, sessionAccount = null, body } = options;
  const combo = { name: "auto", models: [], autoConfig: { preferFamily: family } } as ComboLike;
  const targets = await placeFamilyFirst(combo, usual.map(toTarget), {
    body: { messages: [{ role: "user", content: "hi" }], ...body },
    primaryTierKeys: new Set(route),
    lookupConnectionId: async () => sessionAccount,
  });
  return targets.map((target) => target.executionKey);
}

test.after(() => resetDbInstance());

test("the family gets two tries, on two accounts, and the usual order follows", async () => {
  assert.deepEqual(
    await order([
      `openai-a ${GPT}`,
      `claude-a ${HAIKU}`,
      `claude-a ${SONNET}`,
      `claude-a ${SONNET_5_5}`,
      `claude-b ${SONNET}`,
      `gemini-a ${GEMINI}`,
    ]),
    [
      `claude-a ${SONNET}`,
      `claude-b ${SONNET}`,
      `openai-a ${GPT}`,
      `claude-a ${HAIKU}`,
      `claude-a ${SONNET_5_5}`,
      `gemini-a ${GEMINI}`,
    ]
  );
});

test("with one account, the second try is another model of the family", async () => {
  assert.deepEqual(
    await order([`openai-a ${GPT}`, `claude-a ${SONNET}`, `claude-a ${SONNET_5_5}`]),
    [`claude-a ${SONNET}`, `claude-a ${SONNET_5_5}`, `openai-a ${GPT}`]
  );
});

test("a single target of the family gets one try", async () => {
  assert.deepEqual(await order([`openai-a ${GPT}`, `claude-a ${SONNET}`]), [
    `claude-a ${SONNET}`,
    `openai-a ${GPT}`,
  ]);
});

// Three equal refusals in a row end a combo, and one account can refuse all of its models.
test("another provider comes right after the tries", async () => {
  assert.deepEqual(
    await order([
      `claude-a ${FABLE}`,
      `claude-a ${SONNET}`,
      `claude-a ${SONNET_5_5}`,
      `claude-a ${HAIKU}`,
      `openai-a ${GPT}`,
    ]),
    [
      `claude-a ${SONNET}`,
      `claude-a ${SONNET_5_5}`,
      `openai-a ${GPT}`,
      `claude-a ${FABLE}`,
      `claude-a ${HAIKU}`,
    ]
  );
});

test("without another provider, the family's own provider goes on", async () => {
  assert.deepEqual(await order([`claude-a ${FABLE}`, `claude-a ${SONNET}`]), [
    `claude-a ${SONNET}`,
    `claude-a ${FABLE}`,
  ]);
});

// The usual order ranks the models of an account by how fast they have been, so it changes from one
// turn to the next. A conversation that followed it would lose its prompt cache at every change.
test("the model comes from the order of the route, not from the usual order", async () => {
  const route = [`claude-a ${SONNET}`, `claude-a ${SONNET_5_5}`, `openai-a ${GPT}`];
  for (const usual of [route, [...route].reverse()]) {
    assert.deepEqual(await order(usual, { route }), route);
  }
});

test("the account comes from the usual order", async () => {
  const route = [
    `claude-a ${HAIKU}`,
    `claude-b ${HAIKU}`,
    `claude-a ${SONNET}`,
    `claude-b ${SONNET}`,
    `claude-b ${SONNET_5_5}`,
    `openai-a ${GPT}`,
  ];
  const [haikuA, haikuB, sonnetA, sonnetB, sonnet55B, gpt] = route;
  // The conversation is on account b, and the usual order starts there with another model.
  assert.deepEqual(await order([haikuB, haikuA, sonnetA, sonnetB, sonnet55B, gpt], { route }), [
    sonnetB,
    sonnetA,
    gpt,
    haikuB,
    haikuA,
    sonnet55B,
  ]);
  // The usual order starts with another provider. Its first Sonnet is on account b.
  assert.deepEqual(await order([gpt, sonnet55B, sonnetA, sonnetB, haikuA, haikuB], { route }), [
    sonnetB,
    sonnetA,
    gpt,
    sonnet55B,
    haikuA,
    haikuB,
  ]);
});

test("another account of the same provider goes before another provider", async () => {
  const [other, sonnetA, sonnetB, gpt] = [
    `gisoo-a ${SONNET}`,
    `claude-a ${SONNET}`,
    `claude-b ${SONNET}`,
    `openai-a ${GPT}`,
  ];
  // For the second try.
  const usual = [sonnetA, other, sonnetB, gpt];
  assert.deepEqual(await order(usual, { route: [other, sonnetA, sonnetB, gpt] }), [
    sonnetA,
    sonnetB,
    other,
    gpt,
  ]);
  // For the first one, when the account the usual order starts with has no Sonnet to offer.
  const haiku = `claude-c ${HAIKU}`;
  assert.deepEqual(await order([haiku, other, sonnetB, gpt]), [sonnetB, other, gpt, haiku]);
});

// With a prompt cache key, the usual order lists every target again at its end.
test("a target that is in the usual order twice gets one try", async () => {
  const usual = [`openai-a ${GPT}`, `claude-a ${SONNET}`, `claude-a ${HAIKU}`];
  assert.deepEqual(await order([...usual, ...usual], { route: usual }), [
    `claude-a ${SONNET}`,
    `openai-a ${GPT}`,
    `claude-a ${HAIKU}`,
    ...usual,
  ]);
});

test("the provider at the head of the usual order gets the first try", async () => {
  assert.deepEqual(
    await order([`gisoo-a ${GPT}`, `claude-a ${SONNET}`, `gisoo-a ${SONNET}`, `openai-a ${GPT}`]),
    [`gisoo-a ${SONNET}`, `claude-a ${SONNET}`, `openai-a ${GPT}`, `gisoo-a ${GPT}`]
  );
});

test("the first try stays on the account the session already uses", async () => {
  assert.deepEqual(
    await order(
      [`openai-a ${GPT}`, `claude-a ${SONNET}`, `claude-b ${SONNET}`, `claude-c ${SONNET}`],
      { sessionAccount: "claude-c" }
    ),
    [`claude-c ${SONNET}`, `claude-a ${SONNET}`, `openai-a ${GPT}`, `claude-b ${SONNET}`]
  );
});

test("a target the usual order would not start with is not moved", async () => {
  const usual = [`openai-a ${GPT}`, `claude-a ${SONNET}`];
  assert.deepEqual(await order(usual, { route: [usual[0]] }), usual);
});

test("a model known to be too small for the request is not moved", async () => {
  const usual = [`openai-a ${GPT}`, "zenmux-a claude-sonnet-4.5"]; // takes 200,000 tokens
  assert.deepEqual(await order(usual), [...usual].reverse());
  assert.deepEqual(await order(usual, { body: { max_tokens: 250_000 } }), usual);
});

// Each of these is at the end of the usual order, and a try of the family does not change why.
for (const [why, other, options] of [
  ["is too small for the request", "openai-a gpt-4o-mini", { body: { max_tokens: 250_000 } }],
  [
    "may not read the image of the request",
    "vercel-a mystery-model",
    {
      body: {
        messages: [
          {
            role: "user",
            content: [{ type: "image_url", image_url: { url: "data:image/png;base64,AA==" } }],
          },
        ],
      },
    },
  ],
  [
    "is below its quota cutoff",
    `openai-a ${GPT}`,
    { route: [`claude-a ${SONNET}`, `claude-a ${FABLE}`] },
  ],
] as Array<[string, string, Options]>) {
  test(`a target of another provider that ${why} stays at the end`, async () => {
    const usual = [`claude-a ${FABLE}`, `claude-a ${SONNET}`, other];
    assert.deepEqual(await order(usual, options), [usual[1], usual[0], other]);
  });
}

test("a route without a preferred family keeps its order", async () => {
  const usual = [`openai-a ${GPT}`, `claude-a ${SONNET}`];
  assert.deepEqual(await order(usual, { family: "" }), usual);
});
