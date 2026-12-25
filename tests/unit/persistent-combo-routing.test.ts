import assert from "node:assert/strict";
import test from "node:test";
import {
  resolvePersistentTargetCapability,
  persistentTransportForConnection,
} from "../../open-sse/services/persistentCapability.ts";
import { filterCombosForPersistentRequest } from "../../src/lib/combos/persistentComboFilter.ts";
import { mergeComboPersistentCapability } from "../../src/app/api/v1/models/catalogHelpers.ts";
import { detectMalformedNonStream } from "../../open-sse/utils/diagnostics.ts";
import {
  deriveRequestCompatibilityRequirements,
  isPersistentIncompatibleTarget,
} from "../../open-sse/services/combo/comboStructure.ts";
import type { ComboLike } from "../../open-sse/services/combo/types.ts";

const OPENAI_CONNECTION = { id: "openai-1", provider: "openai", isActive: true };
const CODEX_OAUTH_CONNECTION = {
  id: "codex-oauth-1",
  provider: "codex",
  isActive: true,
  providerSpecificData: {},
};
const CODEX_APP_SERVER_CONNECTION = {
  id: "codex-app-1",
  provider: "codex",
  isActive: true,
  providerSpecificData: {
    codexTransport: "app-server",
    codexAppServerUrl: "ws://127.0.0.1:1456",
    codexAppServerToken: "token-123",
  },
};
const FIRST_CLASS_APP_SERVER_CONNECTION = {
  id: "cxa-1",
  provider: "codex-app-server",
  isActive: true,
  providerSpecificData: {
    codexAppServerUrl: "ws://127.0.0.1:1456",
    codexAppServerToken: "token-123",
  },
};

test("Persistent capability: public OpenAI Responses only for an eligible model", () => {
  const supported = resolvePersistentTargetCapability({
    provider: "openai",
    model: "gpt-6.3-astra",
    connections: [OPENAI_CONNECTION],
  });
  assert.equal(supported.supportsPersistent, true);
  assert.equal(supported.persistentTransport, "openai-responses");

  const unsupportedModel = resolvePersistentTargetCapability({
    provider: "openai",
    model: "gpt-5",
    connections: [OPENAI_CONNECTION],
  });
  assert.equal(unsupportedModel.supportsPersistent, false);
  assert.equal(unsupportedModel.persistentCandidate, false);

  const unsupportedProvider = resolvePersistentTargetCapability({
    provider: "anthropic",
    model: "gpt-6.3-astra",
    connections: [{ id: "anthropic-1", provider: "anthropic", isActive: true }],
  });
  assert.equal(unsupportedProvider.supportsPersistent, false);
});

test("Persistent capability: Codex OAuth HTTP is rejected while app-server transports are accepted", () => {
  const oauth = resolvePersistentTargetCapability({
    provider: "codex",
    model: "gpt-6.3-astra",
    connections: [CODEX_OAUTH_CONNECTION],
  });
  assert.equal(oauth.supportsPersistent, false);
  assert.equal(oauth.persistentCandidate, true);
  assert.match(oauth.persistentUnavailableReason || "", /codex-app-server|OAuth/);

  const appServer = resolvePersistentTargetCapability({
    provider: "codex",
    model: "gpt-6.3-astra",
    connections: [CODEX_APP_SERVER_CONNECTION],
  });
  assert.equal(appServer.supportsPersistent, true);
  assert.equal(appServer.persistentTransport, "codex-app-server");

  const firstClass = resolvePersistentTargetCapability({
    provider: "codex-app-server",
    model: "gpt-6.3-astra",
    connections: [FIRST_CLASS_APP_SERVER_CONNECTION],
  });
  assert.equal(firstClass.supportsPersistent, true);
  assert.equal(firstClass.persistentTransport, "codex-app-server");
  assert.equal(
    persistentTransportForConnection(FIRST_CLASS_APP_SERVER_CONNECTION),
    "codex-app-server"
  );
});

test("Persistent capability respects connection scope and allowed connections", () => {
  const scopedOut = resolvePersistentTargetCapability({
    provider: "openai",
    model: "gpt-6.3-astra",
    connections: [OPENAI_CONNECTION],
    connectionId: "other-connection",
  });
  assert.equal(scopedOut.supportsPersistent, false);
  assert.match(scopedOut.persistentUnavailableReason || "", /scope|No active/);

  const keyScopedOut = resolvePersistentTargetCapability({
    provider: "openai",
    model: "gpt-6.3-astra",
    connections: [OPENAI_CONNECTION],
    allowedConnections: ["codex-oauth-1"],
  });
  assert.equal(keyScopedOut.supportsPersistent, false);

  const allowed = resolvePersistentTargetCapability({
    provider: "openai",
    model: "gpt-6.3-astra",
    connections: [OPENAI_CONNECTION],
    allowedConnections: ["openai-1"],
  });
  assert.equal(allowed.supportsPersistent, true);
});

test("Persistent combo filter removes non-eligible targets before any strategy sees them", async () => {
  const combo = {
    name: "persistent-priority",
    strategy: "priority",
    models: ["codex/gpt-6.3-astra", "openai/gpt-5", "openai/gpt-6.3-astra"],
  } as unknown as ComboLike;
  const result = await filterCombosForPersistentRequest({
    combo,
    allCombos: [combo],
    connections: [CODEX_OAUTH_CONNECTION, OPENAI_CONNECTION],
  });
  assert.equal(result.exhausted, false);
  assert.equal(result.eligibleCount, 1);
  assert.deepEqual(result.combo.models, ["openai/gpt-6.3-astra"]);
  assert.ok(result.excluded.some((entry) => entry.model.includes("codex/gpt-6.3-astra")));
  assert.ok(result.excluded.some((entry) => entry.model.includes("openai/gpt-5")));
});

test("Persistent combo filter keeps the caller-filtered root over a same-named allCombos entry", async () => {
  const storedRoot = {
    name: "persistent-caller-filtered-root",
    strategy: "priority",
    models: ["openai/gpt-6.3-astra", "codex-app-server/gpt-6.3-astra"],
  } as unknown as ComboLike;
  const callerFilteredRoot = {
    name: "persistent-caller-filtered-root",
    strategy: "priority",
    models: ["openai/gpt-6.3-astra"],
  } as unknown as ComboLike;
  const result = await filterCombosForPersistentRequest({
    combo: callerFilteredRoot,
    allCombos: [storedRoot],
    connections: [OPENAI_CONNECTION, FIRST_CLASS_APP_SERVER_CONNECTION],
  });
  assert.equal(result.exhausted, false);
  assert.equal(result.eligibleCount, 1);
  assert.deepEqual(result.combo.models, ["openai/gpt-6.3-astra"]);
  const filteredStored = result.allCombos.find(
    (candidate) => candidate.name === "persistent-caller-filtered-root"
  ) as { models?: string[] };
  assert.deepEqual(filteredStored.models, ["openai/gpt-6.3-astra"]);
});

test("Persistent combo filter keeps weighted order and prunes nested combos", async () => {
  const child = {
    name: "child",
    strategy: "priority",
    models: [
      { id: "child-openai", providerId: "openai", model: "gpt-6.3-astra", weight: 10 },
      { id: "child-codex-oauth", providerId: "codex", model: "gpt-6.3-astra", weight: 90 },
    ],
  };
  const root = {
    name: "root",
    strategy: "weighted",
    models: [
      { id: "root-unsupported", providerId: "openai", model: "gpt-5", weight: 50 },
      { id: "nested", kind: "combo-ref", comboName: "child", weight: 50 },
    ],
  } as unknown as ComboLike;
  const result = await filterCombosForPersistentRequest({
    combo: root,
    allCombos: [root, child] as unknown as ComboLike[],
    connections: [CODEX_OAUTH_CONNECTION, OPENAI_CONNECTION],
  });
  assert.equal(result.exhausted, false);
  assert.equal(result.eligibleCount, 1);
  assert.deepEqual(
    (result.combo.models as Array<{ id?: string }>).map((step) => step.id),
    ["nested"]
  );
  const filteredChild = result.allCombos.find((candidate) => candidate.name === "child") as {
    models?: Array<{ id?: string }>;
  };
  assert.deepEqual(
    filteredChild.models?.map((step) => step.id),
    ["child-openai"]
  );
  assert.deepEqual(
    (child.models as Array<{ id?: string }>).map((step) => step.id),
    ["child-openai", "child-codex-oauth"]
  );
});

test("Persistent combo filter resolves model aliases before capability and scope checks", async () => {
  const combo = {
    name: "persistent-alias",
    strategy: "weighted",
    models: [
      { id: "alias-hit", model: "long-task", weight: 70 },
      { id: "alias-miss", model: "short-task", weight: 30 },
    ],
  } as unknown as ComboLike;
  const result = await filterCombosForPersistentRequest({
    combo,
    allCombos: [combo],
    connections: [OPENAI_CONNECTION],
    keyScope: { allowedConnections: ["openai-1"] },
    resolveModelTarget: async (modelString) =>
      modelString === "long-task"
        ? { provider: "openai", model: "gpt-6.3-astra" }
        : { provider: "openai", model: "gpt-5" },
  });
  assert.equal(result.exhausted, false);
  assert.equal(result.eligibleCount, 1);
  assert.deepEqual(
    (result.combo.models as Array<{ id?: string }>).map((step) => step.id),
    ["alias-hit"]
  );
  assert.equal((result.combo.models[0] as { weight?: number }).weight, 70);
});

test("Persistent direct target rejects only aliases whose resolved model is unsupported", async () => {
  const { rejectUnsupportedPersistentTarget } =
    await import("../../src/sse/handlers/chat/persistent.ts");
  const body = { background: true, persistent_mode: true } as unknown as Record<string, unknown>;
  const accepted = rejectUnsupportedPersistentTarget(body, "openai", "long-task", "gpt-6.3-astra");
  assert.equal(accepted, null);
  const rejected = rejectUnsupportedPersistentTarget(body, "openai", "gpt-5", "gpt-5");
  assert.equal(rejected?.status, 400);
});

test("Persistent combo filter reports exhaustion and key denial distinctly", async () => {
  const combo = {
    name: "persistent-none",
    strategy: "priority",
    models: ["openai/gpt-5", "anthropic/claude-sonnet-4"],
  } as unknown as ComboLike;
  const exhausted = await filterCombosForPersistentRequest({
    combo,
    allCombos: [combo],
    connections: [OPENAI_CONNECTION],
  });
  assert.equal(exhausted.exhausted, true);
  assert.equal(exhausted.keyDenied, false);

  const keyDeniedCombo = {
    name: "persistent-key-denied",
    strategy: "priority",
    models: ["openai/gpt-6.3-astra"],
  } as unknown as ComboLike;
  const keyDenied = await filterCombosForPersistentRequest({
    combo: keyDeniedCombo,
    allCombos: [keyDeniedCombo],
    connections: [OPENAI_CONNECTION],
    isTargetAllowed: async () => false,
  });
  assert.equal(keyDenied.exhausted, true);
  assert.equal(keyDenied.keyDenied, true);
});

test("Persistent combo filter scope-excludes a connection not allowed for the key", async () => {
  const combo = {
    name: "persistent-key-scope",
    strategy: "priority",
    models: ["openai/gpt-6.3-astra"],
  } as unknown as ComboLike;
  const result = await filterCombosForPersistentRequest({
    combo,
    allCombos: [combo],
    connections: [OPENAI_CONNECTION],
    keyScope: { allowedConnections: ["some-other-connection"] },
  });
  assert.equal(result.exhausted, true);
  assert.equal(result.keyDenied, true);
  assert.match(result.excluded[0].reason, /API key|scope/i);
});

test("Persistent combo filter: a Codex-only key gets key denial without touching OpenAI", async () => {
  const combo = {
    name: "persistent-codex-only-key",
    strategy: "priority",
    models: ["codex/gpt-6.3-astra", "openai/gpt-6.3-astra"],
  } as unknown as ComboLike;
  const result = await filterCombosForPersistentRequest({
    combo,
    allCombos: [combo],
    connections: [CODEX_OAUTH_CONNECTION, OPENAI_CONNECTION],
    keyScope: { allowedConnections: [CODEX_OAUTH_CONNECTION.id] },
  });
  assert.equal(result.exhausted, true);
  assert.equal(result.keyDenied, true);
  assert.match(
    result.excluded.find((entry) => entry.model.includes("openai"))?.reason || "",
    /API key/
  );
  assert.match(
    result.excluded.find((entry) => entry.model.includes("codex"))?.reason || "",
    /OAuth/
  );
});

test("Combo catalog Persistent union advertises mixed eligibility and uniform transport", () => {
  const mixed = mergeComboPersistentCapability([
    { capabilities: { supportsPersistent: true, persistentTransport: "openai-responses" } },
    { capabilities: { supportsPersistent: false, persistentUnavailableReason: "no transport" } },
  ]);
  assert.equal(mixed.supportsPersistent, true);
  assert.equal(mixed.persistentTransport, "openai-responses");

  const mixedTransports = mergeComboPersistentCapability([
    { capabilities: { supportsPersistent: true, persistentTransport: "openai-responses" } },
    { capabilities: { supportsPersistent: true, persistentTransport: "codex-app-server" } },
  ]);
  assert.equal(mixedTransports.supportsPersistent, true);
  assert.equal("persistentTransport" in mixedTransports, false);

  const none = mergeComboPersistentCapability([
    {
      capabilities: {
        supportsPersistent: false,
        persistentUnavailableReason: "no codex app-server",
      },
    },
  ]);
  assert.equal(none.supportsPersistent, false);
  assert.match(String(none.persistentUnavailableReason), /no codex app-server/);
});

test("Combo compatibility treats Persistent as a hard pre-routing requirement", () => {
  const persistentBody = {
    model: "persistent-combo",
    stream: false,
    background: true,
    persistent_mode: true,
    input: "work",
  };
  const requirements = deriveRequestCompatibilityRequirements(persistentBody);
  assert.equal(requirements.requiresPersistent, true);
  assert.equal(
    isPersistentIncompatibleTarget(
      { providerId: "openai", provider: "openai", modelStr: "gpt-6.3-astra", connectionId: null },
      requirements
    ),
    false
  );
  assert.equal(
    isPersistentIncompatibleTarget(
      { providerId: "openai", provider: "openai", modelStr: "gpt-5", connectionId: null },
      requirements
    ),
    true
  );
  assert.equal(
    isPersistentIncompatibleTarget(
      {
        providerId: "anthropic",
        provider: "anthropic",
        modelStr: "claude-sonnet-4",
        connectionId: null,
      },
      requirements
    ),
    true
  );
  const ordinary = deriveRequestCompatibilityRequirements({
    model: "openai/gpt-5",
    messages: [{ role: "user", content: "hello" }],
  });
  assert.equal(ordinary.requiresPersistent, false);
});

test("Background Responses in-progress snapshots are valid non-stream output", () => {
  const inProgress = {
    id: "resp_codex_abc",
    object: "response",
    status: "in_progress",
    output: [],
  };
  assert.equal(detectMalformedNonStream(inProgress), "empty_choices");
  assert.equal(detectMalformedNonStream(inProgress, "codex-app-server", false, true), null);

  const queued = { ...inProgress, status: "queued", background: true };
  assert.equal(detectMalformedNonStream(queued), "empty_choices");
  assert.equal(detectMalformedNonStream(queued, "codex-app-server", false, true), null);

  const completedEmpty = { ...inProgress, status: "completed" };
  assert.equal(detectMalformedNonStream(completedEmpty), "empty_choices");
});

test("Background response snapshot id is returned before the turn completes", () => {
  const snapshot = {
    id: "resp_codex_123",
    object: "response",
    status: "in_progress",
    background: true,
    output: [],
    metadata: { persistent_mode: true, transport: "codex-app-server" },
  };
  assert.equal(detectMalformedNonStream(snapshot, "codex-app-server", false, true), null);
});
