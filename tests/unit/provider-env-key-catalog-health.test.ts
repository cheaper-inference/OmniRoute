import assert from "node:assert/strict";
import test from "node:test";
import { withEnvApiKeyCatalogConnections } from "../../src/lib/providers/envApiKey.ts";

test("a terminal-only dashboard pool does not advertise environment credentials", () => {
  const envNames = ["OMNIROUTE_PROVIDER_ENV_KEYS", "GROQ_API_KEY"];
  const previousValues = envNames.map((name) => process.env[name]);
  process.env.OMNIROUTE_PROVIDER_ENV_KEYS = "true";
  process.env.GROQ_API_KEY = "groq-catalog-test-key";
  try {
    const banned = { provider: "groq", isActive: false, testStatus: "banned" };
    const inactive = { provider: "groq", isActive: false, testStatus: "unavailable" };
    const groqIsListed = (dashboardConnections: Array<typeof banned>) =>
      withEnvApiKeyCatalogConnections([], dashboardConnections).some(
        (connection) => connection.provider === "groq"
      );

    assert.equal(groqIsListed([]), true);
    assert.equal(groqIsListed([inactive]), true);
    assert.equal(groqIsListed([banned, inactive]), true);
    assert.equal(groqIsListed([banned]), false);
  } finally {
    envNames.forEach((name, index) => {
      const previous = previousValues[index];
      if (previous === undefined) delete process.env[name];
      else process.env[name] = previous;
    });
  }
});
