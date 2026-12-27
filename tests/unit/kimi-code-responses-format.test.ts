// Kimi Code speaks Responses only on a connection whose saved choice says so. This walks the
// real path: chatCore's format resolution, then the execution credentials, then the executor,
// so the translator's target and the executor's URL and headers come from one answer.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  KIMI_CODING_ANTHROPIC_URL,
  KIMI_CODING_RESPONSES_URL,
} from "../../open-sse/config/providers/registry/kimi/coding/runtime.ts";
import { resolveExecutionCredentials } from "../../open-sse/handlers/chatCore/executionCredentials.ts";
import { resolveChatCoreTargetFormat } from "../../open-sse/handlers/chatCore/targetFormat.ts";
import type { ProviderCredentials } from "../../open-sse/executors/base.ts";
import { KimiExecutor } from "../../open-sse/executors/kimi.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

type Run = { targetFormat: string; url: string; headers: Record<string, string> };

/** One request on a Kimi Code connection: resolve the format, build the credentials, ask the executor. */
function run(
  provider: "kimi-coding" | "kimi-coding-apikey",
  savedChoice: Record<string, unknown>,
  caller: { apiFormat?: string; sourceFormat: string } // apiFormat: the model's own setting
): Run {
  const providerSpecificData = { ...savedChoice };
  const { targetFormat } = resolveChatCoreTargetFormat({
    provider,
    resolvedModel: "kimi-for-coding",
    apiFormat: caller.apiFormat,
    sourceFormat: caller.sourceFormat,
    customModelTargetFormat: undefined,
    providerSpecificData,
  });
  const credentials = resolveExecutionCredentials({
    credentials: { accessToken: "oauth-token", providerSpecificData },
    nativeCodexPassthrough: false,
    endpointPath: "/v1/chat/completions",
    targetFormat,
    provider,
    ccSessionId: null,
  }) as unknown as ProviderCredentials;
  const executor = new KimiExecutor(provider);
  return {
    targetFormat,
    url: executor.buildUrl("kimi-for-coding", true, 0, credentials),
    headers: executor.buildHeaders(credentials),
  };
}

const RESPONSES_CALLER = { apiFormat: "responses", sourceFormat: FORMATS.OPENAI_RESPONSES };
const CHAT_CALLER = { sourceFormat: FORMATS.OPENAI };

describe("Kimi Code Responses format follows the saved connection choice", () => {
  for (const provider of ["kimi-coding", "kimi-coding-apikey"] as const) {
    it(`${provider}: a saved Responses choice reaches /responses with Bearer auth`, () => {
      for (const caller of [CHAT_CALLER, RESPONSES_CALLER]) {
        const out = run(provider, { targetFormat: FORMATS.OPENAI_RESPONSES }, caller);
        assert.equal(out.targetFormat, FORMATS.OPENAI_RESPONSES);
        assert.equal(out.url, KIMI_CODING_RESPONSES_URL);
        assert.equal(out.headers.Authorization, "Bearer oauth-token");
        assert.equal(out.headers["x-api-key"], undefined);
      }
    });

    it(`${provider}: the Responses body keeps stream true when the call streams`, () => {
      const providerSpecificData = { targetFormat: FORMATS.OPENAI_RESPONSES };
      const credentials = resolveExecutionCredentials({
        credentials: { accessToken: "oauth-token", providerSpecificData },
        nativeCodexPassthrough: false,
        endpointPath: "/v1/responses",
        targetFormat: FORMATS.OPENAI_RESPONSES,
        provider,
        ccSessionId: null,
      }) as unknown as ProviderCredentials;
      const body = new KimiExecutor(provider).transformRequest(
        "kimi-for-coding",
        { input: "hi" },
        true,
        credentials
      ) as { stream?: boolean; input?: unknown };
      assert.equal(body.input, "hi");
      assert.equal(body.stream, true);
    });

    it(`${provider}: without a saved choice the connection stays on Messages, also for a Responses caller`, () => {
      for (const saved of [{}, { targetFormat: "" }, { targetFormat: "gemini" }]) {
        for (const caller of [CHAT_CALLER, RESPONSES_CALLER]) {
          const out = run(provider, saved, caller);
          assert.equal(out.targetFormat, FORMATS.CLAUDE);
          assert.equal(out.url, KIMI_CODING_ANTHROPIC_URL);
          assert.equal(out.headers["x-api-key"], "oauth-token");
          assert.equal(out.headers.Authorization, undefined);
        }
      }
    });
  }
});
