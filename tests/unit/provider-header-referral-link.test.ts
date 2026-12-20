import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import en from "@/i18n/messages/en.json";
import {
  resolveDashboardProviderInfo,
  resolveProviderHeaderLinks,
} from "@/app/(dashboard)/dashboard/providers/providerPageUtils";
import { withRadarOfficialUrl } from "@/lib/radar/referrals";
import { referralDisclosureOf } from "@/lib/radar/referralsFeedSchema";
import { STATIC_PROVIDER_CATALOG_GROUPS } from "@/lib/providers/catalog";
import {
  APIKEY_PROVIDERS,
  OAUTH_PROVIDERS,
  WEB_COOKIE_PROVIDERS,
} from "@/shared/constants/providers";
import { ProviderSchema } from "@/shared/validation/providerSchema";

const catalogWebsite = "https://provider.example";
const radarOfficialUrl = "https://provider.example/signup";
const staticReferral = {
  url: "https://provider.example/?ref=static",
  userBenefitKey: null,
  termsUrl: "https://provider.example/static-terms",
};
const radarReferral = {
  kind: "fixo",
  isDefault: true,
  disclosure: "referral" as const,
  officialUrl: radarOfficialUrl,
  url: "https://provider.example/signup?ref=radar",
  termsUrl: "https://provider.example/radar-terms",
};

test("C17 replaces D28: the provider name links to the official website with or without a referral", () => {
  assert.deepEqual(resolveProviderHeaderLinks(catalogWebsite, staticReferral, null), {
    officialUrl: catalogWebsite,
    referral: staticReferral,
  });
  assert.deepEqual(resolveProviderHeaderLinks(catalogWebsite, null, null), {
    officialUrl: catalogWebsite,
    referral: null,
  });
  assert.deepEqual(resolveProviderHeaderLinks(undefined, undefined, null), {
    officialUrl: undefined,
    referral: null,
  });
});

test("a fixed default Radar referral takes precedence over the static referral", () => {
  assert.deepEqual(resolveProviderHeaderLinks(catalogWebsite, staticReferral, radarReferral), {
    officialUrl: radarOfficialUrl,
    referral: {
      url: radarReferral.url,
      userBenefitKey: null,
      termsUrl: radarReferral.termsUrl,
    },
  });
});

test("a disclosed Radar referral can supply the official page without program terms", () => {
  assert.deepEqual(
    resolveProviderHeaderLinks(undefined, null, { ...radarReferral, termsUrl: undefined }),
    {
      officialUrl: radarOfficialUrl,
      referral: { url: radarReferral.url, userBenefitKey: null, termsUrl: null },
    }
  );
});

test("a Radar referral that omits officialUrl derives it from requiredAction (#21954)", () => {
  const requiredAction = "Referral link · Prefer no referral? https://provider.example/";
  const referral = withRadarOfficialUrl({
    kind: "fixo",
    isDefault: true,
    requiredAction,
    url: "https://provider.example/?ref=radar",
  });
  assert.equal(referral.officialUrl, "https://provider.example/");

  // Exactly what useProviderRadarReferral now returns for the header.
  const headerReferral = {
    ...referral,
    disclosure: referralDisclosureOf(requiredAction),
  };
  assert.deepEqual(resolveProviderHeaderLinks(catalogWebsite, null, headerReferral), {
    officialUrl: "https://provider.example/",
    referral: {
      url: "https://provider.example/?ref=radar",
      userBenefitKey: null,
      termsUrl: null,
    },
  });
});

test("an explicit officialUrl wins over the requiredAction copy", () => {
  const referral = withRadarOfficialUrl({
    requiredAction: "Referral link · Prefer no referral? https://provider.example/",
    officialUrl: radarOfficialUrl,
  });
  assert.equal(referral.officialUrl, radarOfficialUrl);
});

test("a no-referral requiredAction never invents an officialUrl", () => {
  const referral = withRadarOfficialUrl({
    requiredAction: "No referral · https://provider.example/",
    url: "https://provider.example/",
  });
  assert.equal(referral.officialUrl, undefined);
  assert.deepEqual(
    resolveProviderHeaderLinks(catalogWebsite, staticReferral, {
      ...referral,
      kind: "fixo",
      isDefault: true,
      disclosure: referralDisclosureOf(referral.requiredAction),
    }),
    { officialUrl: catalogWebsite, referral: staticReferral },
    "the static catalog referral is kept"
  );
});

test("only fixed, default and disclosed Radar referrals with an official page qualify", () => {
  const ineligible = [
    { ...radarReferral, kind: "campanha" },
    { ...radarReferral, isDefault: false },
    { ...radarReferral, disclosure: "legacy" as const },
    { ...radarReferral, disclosure: "no-referral" as const },
    { ...radarReferral, officialUrl: undefined },
  ];
  for (const candidate of ineligible) {
    assert.deepEqual(resolveProviderHeaderLinks(catalogWebsite, staticReferral, candidate), {
      officialUrl: catalogWebsite,
      referral: staticReferral,
    });
  }
});

test("providerPageUtils.ts stays free of Radar and database imports", () => {
  const source = readFileSync(
    new URL("../../src/app/(dashboard)/dashboard/providers/providerPageUtils.ts", import.meta.url),
    "utf8"
  );
  assert.match(source, /export function resolveProviderHeaderLinks\(/);
  assert.doesNotMatch(source, /(?:\bfrom\s+|\bimport\s*(?:\(\s*)?)["'][^"']*\/lib\/(?:radar|db)\b/);
});

test("catalog website fields exclude referral and campaign parameters except approved links", () => {
  // D53: patrocinador, decisão do dono (2026-11-21)
  const kimiIds = new Set(["moonshot", "kimi", "kimi-coding-apikey", "kimi-coding"]);
  const providers = [
    ...Object.values(APIKEY_PROVIDERS),
    ...Object.values(OAUTH_PROVIDERS),
    ...Object.values(WEB_COOKIE_PROVIDERS),
  ];
  for (const provider of providers) {
    if (!provider.website) continue;
    const params = new URL(provider.website).searchParams;
    if (!kimiIds.has(provider.id)) {
      assert.equal(params.has("aff"), false, provider.id);
    }
    assert.equal(params.has("ref"), false, provider.id);
    // UTM permitido só em cheaperinference, sem rótulo de indicação: decisão do dono de 2026-11-25
    if (provider.id !== "cheaperinference") {
      assert.equal(params.has("utm_source"), false, provider.id);
    }
  }
});

test("legacy catalog links do not add a separate referral to the header", () => {
  for (const id of ["moonshot", "kimi", "kimi-coding-apikey", "kimi-coding", "cheaperinference"]) {
    const provider = resolveDashboardProviderInfo(id);
    assert.ok(provider?.website, id);
    assert.deepEqual(
      resolveProviderHeaderLinks(provider.website, provider.referral, {
        ...radarReferral,
        disclosure: "legacy",
      }),
      { officialUrl: provider.website, referral: null },
      id
    );
  }
  const agentRouter = resolveDashboardProviderInfo("agentrouter");
  assert.equal(agentRouter?.website, "https://agentrouter.org");
  assert.equal(agentRouter?.referral, undefined);
});

test("ProviderSchema validates the static referral as an optional field with required program terms", () => {
  const provider = {
    id: "example",
    name: "Example Provider",
    icon: "example",
    color: "#112233",
    serviceKinds: [],
  };
  assert.equal(ProviderSchema.parse(provider).referral, undefined);
  assert.deepEqual(
    ProviderSchema.parse({ ...provider, referral: staticReferral }).referral,
    staticReferral
  );
  for (const referral of [
    { ...staticReferral, url: "javascript:void(0)" },
    { ...staticReferral, termsUrl: undefined },
    { ...staticReferral, termsUrl: "invalid" },
    { ...staticReferral, userBenefitKey: undefined },
    { ...staticReferral, userBenefitKey: "" },
    { ...staticReferral, projectBenefitKey: "private.credits" },
  ]) {
    assert.equal(ProviderSchema.safeParse({ ...provider, referral }).success, false);
  }
});

test("any catalog userBenefitKey points to an English message", () => {
  for (const { providers } of Object.values(STATIC_PROVIDER_CATALOG_GROUPS)) {
    for (const provider of Object.values(providers)) {
      const key = provider.referral?.userBenefitKey;
      if (key == null) continue;

      let value: unknown = en;
      for (const part of key.split(".")) {
        assert.ok(value && typeof value === "object" && Object.hasOwn(value, part), key);
        value = (value as Record<string, unknown>)[part];
      }
      assert.equal(typeof value, "string", key);
    }
  }
});
