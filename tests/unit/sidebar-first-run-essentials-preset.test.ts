// A fresh install lands on all ~97 sidebar entries. The onboarding wizard now switches an
// uncustomized sidebar to the Essentials preset, and the sidebar footer offers a one-click
// toggle between Essentials and All so the full menu is never more than a click away.
// These helpers decide when that is allowed: never over an operator's own layout.
import test from "node:test";
import assert from "node:assert/strict";

const sidebar = await import("../../src/shared/constants/sidebarVisibility.ts");

test("first-run preset is Essentials", () => {
  assert.equal(sidebar.FIRST_RUN_SIDEBAR_PRESET, "essentials");
});

test("buildSidebarPresetPatch mirrors the preset and resets other layout settings", () => {
  const patch = sidebar.buildSidebarPresetPatch("essentials");
  assert.ok(patch);
  const essentials = sidebar.SIDEBAR_PRESETS.find((p) => p.id === "essentials");
  const hidden = patch[sidebar.HIDDEN_SIDEBAR_ITEMS_SETTING_KEY] as string[];
  assert.deepEqual(
    hidden,
    essentials!.hiddenItems.filter((id) => !sidebar.PROTECTED_SIDEBAR_ITEM_IDS.has(id))
  );
  for (const id of sidebar.PROTECTED_SIDEBAR_ITEM_IDS) assert.ok(!hidden.includes(id as string));
  assert.ok(!hidden.includes("providers"), "Essentials keeps Providers visible");
  assert.equal(patch[sidebar.SIDEBAR_PRESET_KEY], "essentials");
  assert.deepEqual(patch[sidebar.HIDDEN_SIDEBAR_SECTIONS_SETTING_KEY], []);
  assert.deepEqual(patch.hiddenSidebarGroupLabels, []);
  assert.deepEqual(patch[sidebar.SIDEBAR_SECTION_ORDER_KEY], []);
  assert.deepEqual(patch[sidebar.SIDEBAR_ITEM_ORDER_KEY], {});
});

test("buildSidebarPresetPatch for All hides nothing", () => {
  const patch = sidebar.buildSidebarPresetPatch("all");
  assert.deepEqual(patch?.[sidebar.HIDDEN_SIDEBAR_ITEMS_SETTING_KEY], []);
});

test("buildSidebarPresetPatch returns null for an unknown preset", () => {
  assert.equal(sidebar.buildSidebarPresetPatch("nope" as never), null);
});

test("isSidebarUncustomized is true only for an untouched sidebar", () => {
  assert.equal(sidebar.isSidebarUncustomized({}), true);
  assert.equal(
    sidebar.isSidebarUncustomized({
      sidebarActivePreset: null,
      hiddenSidebarItems: [],
      hiddenSidebarSections: [],
      hiddenSidebarGroupLabels: [],
      sidebarSectionOrder: [],
      sidebarItemOrder: {},
    }),
    true
  );
  assert.equal(sidebar.isSidebarUncustomized(null), false, "unknown settings: do not touch");
  assert.equal(sidebar.isSidebarUncustomized({ sidebarActivePreset: "developer" }), false);
  assert.equal(sidebar.isSidebarUncustomized({ sidebarActivePreset: "all" }), false);
  assert.equal(sidebar.isSidebarUncustomized({ hiddenSidebarItems: ["logs"] }), false);
  assert.equal(sidebar.isSidebarUncustomized({ hiddenSidebarSections: ["help"] }), false);
  assert.equal(sidebar.isSidebarUncustomized({ hiddenSidebarGroupLabels: ["x"] }), false);
  assert.equal(sidebar.isSidebarUncustomized({ sidebarSectionOrder: ["help"] }), false);
  assert.equal(sidebar.isSidebarUncustomized({ sidebarItemOrder: { home: ["home"] } }), false);
});

test("footer toggle only flips between Essentials and All", () => {
  assert.equal(sidebar.getSidebarFooterTogglePreset("essentials"), "all");
  assert.equal(sidebar.getSidebarFooterTogglePreset("all"), "essentials");
  assert.equal(sidebar.getSidebarFooterTogglePreset(null), null);
  assert.equal(sidebar.getSidebarFooterTogglePreset(undefined), null);
  assert.equal(sidebar.getSidebarFooterTogglePreset("developer"), null);
  assert.equal(sidebar.getSidebarFooterTogglePreset("minimal"), null);
});
