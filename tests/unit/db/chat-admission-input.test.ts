import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const directory = mkdtempSync(join(tmpdir(), "chat-admission-input-"));
const original = process.env;
process.env = { ...original, DATA_DIR: directory };
const { resetDbInstance } = await import("../../../src/lib/db/core.ts");
const {
  DEFAULT_CHAT_ADMISSION_SETTINGS,
  getChatAdmissionSettingsSource,
  getEffectiveChatAdmissionSettings,
  normalizeChatAdmissionSettings,
  updateChatAdmissionSettings,
} = await import("../../../src/lib/db/chatAdmissionSettings.ts");

test.after(() => {
  resetDbInstance();
  process.env = original;
  rmSync(directory, { recursive: true, force: true });
});

test("admission settings reject non-records and unsafe counts independently", () => {
  for (const input of [null, undefined, "5", false]) {
    assert.deepEqual(normalizeChatAdmissionSettings(input), DEFAULT_CHAT_ADMISSION_SETTINGS);
  }
  assert.deepEqual(
    normalizeChatAdmissionSettings({
      chatMaxHeavyInFlight: Number.MAX_SAFE_INTEGER + 1,
      chatAdmissionHeapShedRatio: 0.6,
      chatAdmissionHealthyHeadroom: 0,
    }),
    {
      chatMaxHeavyInFlight: DEFAULT_CHAT_ADMISSION_SETTINGS.chatMaxHeavyInFlight,
      chatAdmissionHeapShedRatio: 0.6,
      chatAdmissionHealthyHeadroom: 0,
    }
  );
});

test("ratio and headroom overrides retain the stored count and release their settings when blank", async () => {
  const stored = {
    chatMaxHeavyInFlight: 4,
    chatAdmissionHeapShedRatio: 0.55,
    chatAdmissionHealthyHeadroom: 3,
  };
  delete process.env.OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT;
  process.env.OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO = "1";
  process.env.OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM = "0";
  assert.deepEqual(await updateChatAdmissionSettings(stored), {
    ...stored,
    chatAdmissionHeapShedRatio: 1,
    chatAdmissionHealthyHeadroom: 0,
  });
  assert.deepEqual(getChatAdmissionSettingsSource(), {
    chatMaxHeavyInFlight: "db",
    chatAdmissionHeapShedRatio: "env",
    chatAdmissionHealthyHeadroom: "env",
  });
  process.env.OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO = " ";
  process.env.OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM = "";
  assert.deepEqual(getEffectiveChatAdmissionSettings(), stored);
  assert.deepEqual(getChatAdmissionSettingsSource(), {
    chatMaxHeavyInFlight: "db",
    chatAdmissionHeapShedRatio: "db",
    chatAdmissionHealthyHeadroom: "db",
  });
});
