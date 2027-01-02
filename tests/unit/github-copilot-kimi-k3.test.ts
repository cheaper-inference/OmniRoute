import assert from "node:assert/strict";
import test from "node:test";

import { getModelsByProviderId } from "../../open-sse/config/providerModels.ts";
import { isRetiredGitHubCopilotModelId } from "../../open-sse/config/providers/registry/github/retiredModels.ts";
import { GithubExecutor } from "../../open-sse/executors/github.ts";
import {
  GITHUB_COPILOT_STATIC_FALLBACK_MODELS,
  fetchGitHubCopilotModels,
  parseGitHubCopilotModels,
} from "../../open-sse/services/githubCopilotModels.ts";

test("Copilot offers no Kimi model after GitHub retired Kimi K3", () => {
  const kimiModels = getModelsByProviderId("github").filter((model) => /kimi/i.test(model.id));
  assert.deepEqual(kimiModels, []);
  assert.ok(!GITHUB_COPILOT_STATIC_FALLBACK_MODELS.some((id) => /kimi/i.test(id)));
  assert.equal(isRetiredGitHubCopilotModelId("github", "kimi-k3"), true);
});

test("a saved Copilot Kimi K3 target still builds the Chat Completions URL", () => {
  const executor = new GithubExecutor();
  for (const stream of [false, true]) {
    assert.equal(
      executor.buildUrl("kimi-k3", stream),
      "https://api.githubcopilot.com/chat/completions"
    );
  }
});

test("Copilot discovery does not bring Kimi K3 back", async () => {
  const listed = [
    { id: "kimi-k3", name: "Kimi K3" },
    { id: "gpt-6-astra", name: "GPT-6 Astra" },
  ];
  const result = await fetchGitHubCopilotModels({ token: "", fallbackModels: listed });
  assert.equal(result.source, "fallback");
  assert.deepEqual(
    result.models.map((model) => model.id),
    ["gpt-6-astra"]
  );
  assert.deepEqual(
    parseGitHubCopilotModels({ data: listed }).map((model) => model.id),
    ["gpt-6-astra"]
  );
});

test("Moonshot keeps Kimi K3 and its limits", () => {
  const model = getModelsByProviderId("moonshot").find((entry) => entry.id === "kimi-k3");
  assert.ok(model, "kimi-k3 must stay registered under moonshot");
  assert.equal(model.name, "Kimi K3");
  assert.equal(model.contextLength, 1048576);
  assert.equal(model.maxOutputTokens, 1048576);
  assert.equal(model.supportsVision, true);
  assert.equal(isRetiredGitHubCopilotModelId("moonshot", "kimi-k3"), false);
});
