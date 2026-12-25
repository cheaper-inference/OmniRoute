/**
 * claude-web picked the FIRST organization from /api/organizations. Accounts that
 * also own an Anthropic Console (API) organization often get that one first
 * (`capabilities: ["api"]`, no "chat"), and every conversation posted there
 * answered 403 `permission_denied` for every model. The executor now prefers the
 * `lastActiveOrg` cookie only when that organization advertises "chat", then an
 * organization with the "chat" capability, and otherwise falls back to orgs[0].
 */
import test from "node:test";
import assert from "node:assert/strict";

const { pickClaudeChatOrganization } = await import("../../open-sse/executors/claude-web.ts");
const { REGISTRY } = await import("../../open-sse/config/providerRegistry.ts");

const API_ORG = { uuid: "org-api", capabilities: ["customer_terms:standard", "api"] };
const CHAT_ORG = { uuid: "org-chat", capabilities: ["chat"] };
const OTHER_CHAT_ORG = { uuid: "org-chat-2", capabilities: ["chat", "claude_pro"] };

test("prefers the lastActiveOrg cookie when it is a chat-capable listed organization", () => {
  assert.equal(
    pickClaudeChatOrganization(
      [API_ORG, CHAT_ORG, OTHER_CHAT_ORG],
      "sessionKey=x; lastActiveOrg=org-chat-2"
    ),
    "org-chat-2"
  );
});

test("without lastActiveOrg, skips an API-only organization listed first", () => {
  assert.equal(pickClaudeChatOrganization([API_ORG, CHAT_ORG], "sessionKey=x"), "org-chat");
});

test("an unknown lastActiveOrg falls back to the chat organization", () => {
  assert.equal(pickClaudeChatOrganization([API_ORG, CHAT_ORG], "lastActiveOrg=gone"), "org-chat");
});

test("lastActiveOrg pointing to an API-only organization falls back to a chat organization", () => {
  assert.equal(
    pickClaudeChatOrganization([API_ORG, CHAT_ORG], "sessionKey=x; lastActiveOrg=org-api"),
    "org-chat"
  );
});

test("keeps the first organization when none advertises chat (never API-only byCookie), and handles bad input", () => {
  assert.equal(pickClaudeChatOrganization([{ id: "only" }]), "only");
  assert.equal(
    pickClaudeChatOrganization(
      [{ uuid: "org-first", capabilities: ["api"] }, API_ORG],
      "sessionKey=x; lastActiveOrg=org-api"
    ),
    "org-first"
  );
  assert.equal(pickClaudeChatOrganization([]), null);
  assert.equal(pickClaudeChatOrganization({ not: "a list" }), null);
  assert.equal(pickClaudeChatOrganization([null, { uuid: "  " }, CHAT_ORG]), "org-chat");
  // Wrong field types are skipped per record; bad capabilities count as none.
  assert.equal(
    pickClaudeChatOrganization([{ uuid: 42 }, { uuid: "org-x", capabilities: "chat" }, CHAT_ORG]),
    "org-chat"
  );
  assert.equal(pickClaudeChatOrganization([{ uuid: "org-x", capabilities: "chat" }]), "org-x");
});

test("accepts the numeric organization id claude.ai returns (#23754)", () => {
  // `uuid` stays a string; `id` is a JSON number on some accounts.
  assert.equal(
    pickClaudeChatOrganization([{ uuid: "org-chat", id: 1234567890, capabilities: ["chat"] }]),
    "org-chat"
  );
  assert.equal(
    pickClaudeChatOrganization([
      { uuid: "org-api", id: 1, capabilities: ["api"] },
      { uuid: "org-chat", id: 2, capabilities: ["chat"] },
    ]),
    "org-chat"
  );
  // A numeric id with no uuid is normalized to its decimal string form.
  assert.equal(pickClaudeChatOrganization([{ id: 42, capabilities: ["chat"] }]), "42");
  assert.equal(pickClaudeChatOrganization([{ id: 0 }]), "0");
});

test("claude-web advertises Claude Haiku 5.5", () => {
  const ids = REGISTRY["claude-web"].models.map((m: { id: string }) => m.id);
  assert.ok(ids.includes("claude-haiku-5-5"));
});
