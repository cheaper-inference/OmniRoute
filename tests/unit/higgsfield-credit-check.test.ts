import test from "node:test";
import assert from "node:assert/strict";
import {
  higgsfieldCreditCheckModelId,
  higgsfieldCreditCheckModelLabel,
  isHiggsfieldCreditCheckProvider,
  parseHiggsfieldMcpCreditBalance,
} from "../../src/lib/providers/higgsfieldCreditCheck.ts";

test("higgsfield providers use credit-check Test message path", () => {
  assert.equal(isHiggsfieldCreditCheckProvider("higgsfield"), true);
  assert.equal(isHiggsfieldCreditCheckProvider("higgsfield-oauth"), true);
  assert.equal(isHiggsfieldCreditCheckProvider("openai"), false);
  assert.equal(higgsfieldCreditCheckModelId("higgsfield"), "hfld-api/account-credits");
  assert.equal(higgsfieldCreditCheckModelId("higgsfield-oauth"), "hfld-mcp/account-credits");
  assert.equal(higgsfieldCreditCheckModelLabel("higgsfield-oauth"), "Plan MCP credits");
  assert.equal(higgsfieldCreditCheckModelLabel("higgsfield"), "API usage / balance");
});

test("parseHiggsfieldMcpCreditBalance reads Credits label and JSON shapes", () => {
  assert.equal(parseHiggsfieldMcpCreditBalance("Credits: 0 | Plan: Free"), 0);
  assert.equal(parseHiggsfieldMcpCreditBalance("Credits: 12 | Plan: Pro"), 12);
  assert.equal(parseHiggsfieldMcpCreditBalance('{"credits":0,"plan":"Free"}'), 0);
  assert.equal(parseHiggsfieldMcpCreditBalance('{"remaining":3.5}'), 3.5);
  assert.equal(parseHiggsfieldMcpCreditBalance("no balance here"), null);
});
