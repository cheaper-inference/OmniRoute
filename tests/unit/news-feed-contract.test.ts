import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../../", import.meta.url);
// The app picks the exact locale entry (src/shared/utils/releaseNotes.ts resolveLocalizedText), so
// every locale carries its own copy: a pt-BR reader must not get the English text.
const RADAR_UNLOCK_COPY = {
  en: {
    title: "Unlock the live catalog with a GitHub star",
    message:
      "Radar keeps the free-tier catalog current between releases. The live Radar catalog and the offers club are free. In return, we ask for a star on GitHub. Sync is opt-in. GitHub sign-in requests no permissions. Radar never receives your prompts, responses, model traffic or provider settings.",
  },
  "pt-BR": {
    title: "Desbloqueie o catálogo ao vivo com uma estrela no GitHub",
    message:
      "O Radar mantém o catálogo de cotas grátis atualizado entre as versões. O catálogo ao vivo do Radar e o clube de ofertas são grátis. Em troca, pedimos uma estrela no GitHub. A sincronização é opcional (opt-in). O login com o GitHub não pede nenhuma permissão. O Radar nunca recebe seus prompts, suas respostas, seu tráfego de modelos nem a configuração dos provedores.",
  },
} as const;

test("news.json ships Radar inactive in the localized v2 feed without commercial details", async () => {
  const source = await readFile(new URL("news.json", root), "utf8");
  const payload = JSON.parse(source);
  const radar = payload.items.find((item: { id?: string }) => item.id === "radar-launch-2026-08");

  assert.equal(payload.schemaVersion, 2);
  assert.equal(radar.active, false);
  assert.equal(radar.link, "https://radar.omniroute.online/");
  assert.match(radar.text.en.message, /opt-in/i);
  assert.match(radar.text.en.message, /GET-only/i);
  assert.match(radar.text.en.message, /no telemetry/i);
  assert.doesNotMatch(source, /R\$|US\$|coupon|cupom|discount|desconto/i);
});

test("news.json ships the active Radar unlock announcement linking the Radar home", async () => {
  const source = await readFile(new URL("news.json", root), "utf8");
  const payload = JSON.parse(source);
  const item = payload.items.find((entry: { id?: string }) => entry.id === "radar-free-2026-11");

  assert.ok(item, "the radar-free-2026-11 item must exist");
  assert.equal(item.active, true);
  assert.equal(item.icon, "radar");
  assert.equal(item.link, "https://radar.omniroute.online/");
  for (const [locale, copy] of Object.entries(RADAR_UNLOCK_COPY)) {
    assert.equal(item.text[locale]?.title, copy.title, `${locale} title`);
    assert.equal(item.text[locale]?.message, copy.message, `${locale} message`);
  }
  assert.notEqual(item.text["pt-BR"].title, item.text.en.title, "pt-BR title is translated");
  assert.notEqual(item.text["pt-BR"].message, item.text.en.message, "pt-BR message is translated");
  assert.match(item.text["pt-BR"].message, /opcional \(opt-in\)/);
  assert.match(item.text["pt-BR"].message, /nunca recebe seus prompts/);

  const en = item.text.en;
  assert.match(en.message, /free/i);
  assert.match(en.message, /opt-in/i);
  assert.match(en.message, /never receives your prompts/i);
  // A star unlock sends a pass with the GitHub login and a promotion vote is a POST, so the
  // active copy must not promise GET-only or no telemetry (src/lib/radar/promotionsFeedback.ts).
  assert.doesNotMatch(JSON.stringify(item.text), /GET-only|no telemetry|sem telemetria/i);
  // The star copy names what Radar never receives; it must not reword the dropped promise either.
  assert.doesNotMatch(JSON.stringify(item.text), /usage telemetry/i);
  // The feed is read from `main` by every client since 3.8.50: the copy must hold for versions
  // that do not have the in-app switch.
  assert.doesNotMatch(JSON.stringify(item.text), /one click|Free Tiers page|turn it on from/i);

  const copy = JSON.stringify(item.text);
  // No number at all: a token count here would go stale without a recount.
  assert.doesNotMatch(copy, /\d/);
  assert.doesNotMatch(copy, /R\$|US\$|coupon|cupom|discount|desconto|10[.,]1/i);

  // The approved named references are OmniRoute, Radar, and GitHub.
  const allowedNames = new Set(["OmniRoute", "Radar", "GitHub"]);
  for (const locale of Object.values(item.text) as Array<Record<string, string>>) {
    for (const field of Object.values(locale)) {
      for (const sentence of field.split(/[.!?]\s+/)) {
        const words = sentence.match(/[\p{L}]+/gu) ?? [];
        for (const word of words.slice(1)) {
          if (/^\p{Lu}/u.test(word)) {
            assert.ok(allowedNames.has(word), `unexpected proper noun "${word}" in "${field}"`);
          }
        }
      }
    }
  }
});

test("the generic banner is ID-dismissable and independent from the Radar feature flag", async () => {
  const source = await readFile(
    new URL("src/app/(dashboard)/dashboard/NewsBanner.tsx", root),
    "utf8"
  );

  assert.match(source, /selectVisibleNews/);
  assert.match(source, /parseDismissedNewsIds/);
  assert.match(source, /localStorage/);
  assert.match(source, /announcement\.id/);
  assert.doesNotMatch(source, /RADAR_ENABLED/);
  assert.doesNotMatch(source, /method:\s*["']POST["']/);
});

test("public/announcements/v3.json mirrors the v2 ids, activation state, and Radar unlock copy", async () => {
  const releaseNotes = await import("../../src/shared/utils/releaseNotes.ts");
  const v2 = JSON.parse(await readFile(new URL("news.json", root), "utf8"));
  const source = await readFile(new URL("public/announcements/v3.json", root), "utf8");
  const v3 = JSON.parse(source);

  assert.equal(v3.schemaVersion, 3);
  assert.deepEqual(
    v3.items.map((item: { id: string; active: boolean }) => [item.id, item.active]),
    v2.items.map((item: { id: string; active: boolean }) => [item.id, item.active])
  );
  for (const item of v3.items) {
    const isUpdateNotice = item.id === "update-v3-8-57";
    assert.equal(item.severity, isUpdateNotice ? "critical" : "info");
    assert.equal(item.expiresAt, isUpdateNotice ? "2027-04-01T00:00:00.000Z" : undefined);
  }
  const isRadarUnlock = (item: { id: string }) => item.id === "radar-free-2026-11";
  const radarUnlock = v3.items.find(isRadarUnlock);
  assert.equal(radarUnlock?.active, true);
  assert.deepEqual(radarUnlock.text, v2.items.find(isRadarUnlock)?.text);
  assert.equal(
    v3.items.find((item: { id: string }) => item.id === "radar-launch-2026-08")?.active,
    false
  );
  assert.doesNotMatch(source, /R\$|US\$|coupon|cupom|discount|desconto/i);

  // Closed schema: the file parses as a v3 feed (an invalid one would read as no announcements
  // and the distribution fixture would pass vacuously), and only the free Radar item is active.
  assert.equal(releaseNotes.parseSeverityNewsPayload(v3)?.length, v2.items.length);
  const now = new Date("2026-12-01T00:00:00.000Z");
  assert.deepEqual(
    releaseNotes
      .listVisibleNews(v3, "en", { severityEnabled: true, now })
      .map((item: { id: string }) => item.id),
    ["radar-free-2026-11"]
  );
});

test("the announcement severity flag is registered off and the readers share one clock hook", async () => {
  const flags = await import("../../src/shared/constants/featureFlagDefinitions.ts");
  const flag = flags.FEATURE_FLAG_DEFINITIONS.find(
    (entry: { key: string }) => entry.key === "ANNOUNCEMENT_SEVERITY_ENABLED"
  );
  assert.equal(flag?.defaultValue, "false");
  assert.equal(flag?.type, "boolean");

  for (const file of [
    "src/app/(dashboard)/dashboard/NewsBanner.tsx",
    "src/app/(dashboard)/dashboard/changelog/components/NewsViewer.tsx",
  ]) {
    const source = await readFile(new URL(file, root), "utf8");
    assert.match(source, /useNewsFeed/);
    assert.doesNotMatch(source, /dangerouslySetInnerHTML/);
    assert.doesNotMatch(source, /method:\s*["']POST["']/);
  }
});
