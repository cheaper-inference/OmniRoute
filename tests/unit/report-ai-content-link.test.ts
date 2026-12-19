import assert from "node:assert/strict";
import test from "node:test";

import en from "@/i18n/messages/en.json";
import * as projectLinks from "@/shared/constants/projectLinks";
import {
  getSectionItems,
  SIDEBAR_PRESETS,
  SIDEBAR_SECTIONS,
} from "@/shared/constants/sidebarVisibility";
import { updateSettingsSchema } from "@/shared/validation/settingsSchemas";

test("the AI content reporting destination is the OmniRoute issue tracker", () => {
  assert.equal(
    projectLinks.OMNIROUTE_AI_CONTENT_REPORT_URL,
    `${projectLinks.OMNIROUTE_REPO_URL}/issues/new`
  );
});

test("the Help menu offers an external AI content reporting link without query parameters", () => {
  const help = SIDEBAR_SECTIONS.find((section) => section.id === "help");
  assert.ok(help);
  const item = getSectionItems(help).find((entry) => entry.id === "report-ai-content");
  assert.ok(item);
  assert.equal(item.href, projectLinks.OMNIROUTE_AI_CONTENT_REPORT_URL);
  assert.equal(item.external, true);
  assert.equal(new URL(item.href).search, "");
  assert.equal(en.sidebar[item.i18nKey as keyof typeof en.sidebar], "Report AI content");
  assert.equal(
    en.sidebar[item.subtitleKey as keyof typeof en.sidebar],
    "Report inappropriate AI-generated content"
  );
});

test("sidebar visibility settings accept the reporting link and presets show it by default", () => {
  assert.deepEqual(
    updateSettingsSchema.parse({ hiddenSidebarItems: ["report-ai-content"] }).hiddenSidebarItems,
    ["report-ai-content"]
  );
  for (const preset of SIDEBAR_PRESETS) {
    assert.equal(preset.hiddenItems.includes("report-ai-content"), false, preset.id);
  }
});
