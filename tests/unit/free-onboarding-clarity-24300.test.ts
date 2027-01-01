/**
 * #24300: what a person sees before relying on a "free" provider. An incomplete NoTrack cookie is
 * reported by name, text with no NoTrack cookie is not sent, and Exa's page states its free plan.
 */
import test from "node:test";
import assert from "node:assert/strict";

const { NotrackWebExecutor } = await import("../../open-sse/executors/notrack-web.ts");
const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");
const { projectProviderValidationResultForPublicResponse } =
  await import("../../src/lib/providers/validation/transport.ts");
const { getProviderById } = await import("../../src/shared/constants/providers.ts");
const { surfacesValidationWarning } =
  await import("../../src/shared/providers/validationWarnings.ts");

const COMPLETE = "uid=secret-1; si_usr_id=secret-2; si_ses_id=secret-3";
const INCOMPLETE = [
  { pasted: "uid=secret-1; si_usr_id=secret-2", missing: "si_ses_id" },
  { pasted: "si_ses_id=secret-1", missing: "uid, si_usr_id" },
  { pasted: "nt_session=secret-1; foo=secret-2", missing: "uid, si_usr_id, si_ses_id" },
];
const NOT_A_SESSION = ["foo=secret-1; bar=secret-2", "secret-1"];

// Importing validation.ts installs a patched fetch, so the stub goes in after the imports.
let status = 200;
let sentCookies: (string | null)[] = [];
globalThis.fetch = (async (_url: RequestInfo | URL, init?: RequestInit) => {
  sentCookies.push(new Headers(init?.headers).get("cookie"));
  return new Response("", { status });
}) as typeof fetch;

function answerWith(nextStatus: number) {
  status = nextStatus;
  sentCookies = [];
}

async function chatError(apiKey: string) {
  const { response } = await new NotrackWebExecutor().execute({
    model: "notrack-c",
    body: { messages: [{ role: "user", content: "hi" }] },
    stream: false,
    credentials: { apiKey },
  });
  const body = (await response.json()) as { error: { message: string } };
  assert.doesNotMatch(body.error.message, /secret/, "the pasted values stay out of the message");
  return { status: response.status, message: body.error.message };
}

async function checkConnection(apiKey: string) {
  return projectProviderValidationResultForPublicResponse(
    await validateProviderApiKey({ provider: "notrack-web", apiKey })
  );
}

for (const { pasted, missing } of INCOMPLETE) {
  test(`NoTrack: a refused request names ${missing} and the cookie was sent as pasted`, async () => {
    for (const refusal of [401, 403]) {
      answerWith(refusal);
      const error = await chatError(pasted);
      assert.equal(error.status, refusal);
      assert.ok(error.message.includes(`your cookie has no ${missing}.`), error.message);
      assert.deepEqual(sentCookies, [pasted]);
    }
  });

  test(`NoTrack: the connection check warns about ${missing} and keeps its verdict`, async () => {
    for (const [answer, valid] of [
      [404, true],
      [401, false],
    ] as const) {
      answerWith(answer);
      const result = await checkConnection(pasted);
      assert.equal(result.valid, valid);
      assert.equal(sentCookies.length, 1);
      assert.ok(String(result.warning).startsWith(`This cookie has no ${missing}, `));
      assert.doesNotMatch(String(result.warning), /secret/);
    }
  });
}

for (const pasted of NOT_A_SESSION) {
  test(`NoTrack: text with no NoTrack cookie is not sent (${pasted.split("=")[0]})`, async () => {
    answerWith(401);
    const error = await chatError(pasted);
    assert.equal(error.status, 401);
    assert.match(error.message, /Notrack requires a session cookie/);

    const result = await checkConnection(pasted);
    assert.equal(result.valid, false);
    assert.match(String(result.error), /Notrack requires a session cookie/);
    assert.deepEqual(sentCookies, []);
  });
}

test("NoTrack: a complete cookie gets no warning and the general message", async () => {
  answerWith(404);
  assert.equal((await checkConnection(COMPLETE)).warning, undefined);
  answerWith(401);
  assert.match((await chatError(COMPLETE)).message, /cookies may be missing or expired/);
});

test("NoTrack: the dialogs show the warning", () => {
  assert.equal(surfacesValidationWarning("notrack-web"), true);
});

test("Exa: the free plan's limits are on the provider page", () => {
  const exa = getProviderById("exa-search");
  assert.equal(exa?.hasFree, true);
  // https://exa.ai/docs/admin/billing.md and pricing.md, read on 2026-12-30.
  assert.match(exa?.freeNote ?? "", /\$10 in credits every month.*do not carry over/);
  assert.match(exa?.freeNote ?? "", /first team/);
  assert.match(exa?.freeNote ?? "", /may ask for a card/);
});
