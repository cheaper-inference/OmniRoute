import assert from "node:assert/strict";
import test from "node:test";
import { providersWithActiveConnection } from "@/app/(dashboard)/dashboard/settings/components/comboDefaultsProviders";

// GET /api/providers returns { connections, total }. The Combo Defaults tab read that body as
// an array, so its "Select provider..." override picker never offered a provider.

test("offers each provider that has an active connection, from { connections }", () => {
  assert.deepEqual(
    providersWithActiveConnection({
      connections: [
        { id: "1", provider: "openai", isActive: true },
        { id: "2", provider: "openai", isActive: false },
        { id: "3", provider: "anthropic", isActive: false },
        { id: "4", provider: "gemini" },
      ],
      total: 4,
    }),
    ["gemini", "openai"]
  );
});

test("offers nothing when the body has no connections list", () => {
  assert.deepEqual(providersWithActiveConnection(null), []);
  assert.deepEqual(providersWithActiveConnection({ total: 0 }), []);
  assert.deepEqual(providersWithActiveConnection([{ provider: "openai" }]), []);
  assert.deepEqual(providersWithActiveConnection({ connections: [{ id: "x" }, null] }), []);
});
