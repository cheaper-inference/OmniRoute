import assert from "node:assert/strict";
import test from "node:test";
import {
  parseNativeRequestHints,
  resolveAgentRequestIdentity,
} from "../../open-sse/services/agentRequestContext.ts";

const uuid = "901c78a3-ce1a-417d-865d-fa52d9da28c0";
const base = new Headers({
  "X-Claude-Code-Session-Id": "CaseSensitive",
  "x-claude-code-prompt-id": uuid.toUpperCase(),
  "x-claude-code-request-class": "subagent",
  "x-claude-code-agent-id": "child-A",
  "x-claude-code-parent-agent-id": "parent-B",
});

test("native wire identifiers allow case-insensitive header names without folding opaque IDs", () => {
  const hints = parseNativeRequestHints(base);
  assert.deepEqual(hints, {
    sessionId: "CaseSensitive",
    promptId: uuid,
    requestClass: "subagent",
    agentId: "child-A",
    parentAgentId: "parent-B",
    malformed: false,
  });
  const long = new Headers(base);
  long.set("x-claude-code-session-id", "a".repeat(129));
  assert.equal(parseNativeRequestHints(long).sessionId, null);
  assert.equal(parseNativeRequestHints(long).malformed, true);
  const duplicate = new Headers(base);
  duplicate.append("x-claude-code-prompt-id", uuid);
  assert.equal(parseNativeRequestHints(duplicate).malformed, true);
  const selfParent = new Headers(base);
  selfParent.set("x-claude-code-parent-agent-id", "child-A");
  assert.equal(parseNativeRequestHints(selfParent).malformed, true);
});

test("actor isolation is distinct from scope and independent of prompt and request IDs", () => {
  const hints = parseNativeRequestHints(base);
  const initial = resolveAgentRequestIdentity({ ownerId: "owner", hints, requestId: "r1" });
  const continuation = resolveAgentRequestIdentity({
    ownerId: "owner",
    hints: { ...hints, promptId: null },
    requestId: "r2",
  });
  const sibling = resolveAgentRequestIdentity({
    ownerId: "owner",
    hints: { ...hints, agentId: "child-B" },
  });
  const parent = resolveAgentRequestIdentity({
    ownerId: "owner",
    hints: { ...hints, agentId: hints.parentAgentId },
  });
  assert.equal(initial.actorRef, continuation.actorRef);
  assert.notEqual(initial.actorRef, sibling.actorRef);
  assert.equal(initial.conversationRef, sibling.conversationRef);
  assert.equal(initial.parentActorRef, parent.actorRef);
  assert.notEqual(
    initial.actorRef,
    resolveAgentRequestIdentity({ ownerId: "another", hints }).actorRef
  );
  const unattributed = { ...hints, sessionId: null };
  const one = resolveAgentRequestIdentity({
    ownerId: "owner",
    hints: unattributed,
    requestId: "one",
  });
  const two = resolveAgentRequestIdentity({
    ownerId: "owner",
    hints: unattributed,
    requestId: "two",
  });
  assert.notEqual(one.conversationRef, two.conversationRef);
  assert.equal(one.conversationSource, "request-local");
});
