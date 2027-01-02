# Chaos Mode (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CHAOS-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/CHAOS-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/CHAOS-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/CHAOS-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/CHAOS-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/CHAOS-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/CHAOS-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/CHAOS-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/CHAOS-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/CHAOS-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/CHAOS-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/CHAOS-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/CHAOS-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/CHAOS-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/CHAOS-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/CHAOS-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/CHAOS-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/CHAOS-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/CHAOS-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/CHAOS-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/CHAOS-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/CHAOS-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/CHAOS-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/CHAOS-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/CHAOS-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/CHAOS-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/CHAOS-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/CHAOS-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/CHAOS-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/CHAOS-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/CHAOS-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/CHAOS-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/CHAOS-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/CHAOS-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/CHAOS-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/CHAOS-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/CHAOS-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/CHAOS-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/CHAOS-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/CHAOS-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/CHAOS-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/CHAOS-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/CHAOS-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CHAOS-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/CHAOS-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/CHAOS-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/CHAOS-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/CHAOS-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/CHAOS-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/CHAOS-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/CHAOS-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/CHAOS-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/CHAOS-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/CHAOS-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/CHAOS-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CHAOS-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/CHAOS-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/CHAOS-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/CHAOS-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/CHAOS-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CHAOS-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CHAOS-MODE.md)

---

> **Dashboard:**** Kaosmodus** (sidefelt) → `/dashboard/chaos`**API:** `GET` / `PUT` `/api/chaos/config` · `POST /api/chaos/run` (dashbordøkt) · `POST /api/skills/collect/chaos` (API tast)** Kilde:** `src/lib/chaos/chaosExecutor.ts`, `src/lib/chaos/chaosConfig.ts`

Kaosmodus sender** én oppgave til flere tilbydere samtidig** — hver deltakende leverandør bidrar med én modellforekomst, og du får alle svarene side om side (eller lenket). Det er en utførelsesoverflate med flere modeller, ikke en rutingstrategi: din normale `/v1/chat/completions` trafikk blir aldri påvirket av den.

**Disambiguation — tre forskjellige ting sendes med "kaos" i navnet:**

| Ting               | Hva det er                                                                                                                                                     | Hvor dokumentert                             |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| **Kaosmodus**      | Dashboardsiden + API beskrevet her: vift ut én oppgave til mange leverandører (parallell eller samarbeidende).                                                 | Denne guiden                                 |
| `auto/chaos`       | Auto-Combo modell-ID: parallell vifte-ut, én modell per leverandør, én oppstrøms samtale hver. Ikke feilinjeksjon ( [detaljer](#autochaos-parallel-fan-out) ). | [AUTO-COMBO.md](../routing/AUTO-COMBO.md)    |
| Chaos combo konfig | En vedvarende kombinasjon med `config.chaos.enabled` vifter ut på samme måte (kun API); `judgeModel` velger bare det endelige svaret, ingen synteseanrop.      | `open-sse/services/autoCombo/chaosEngine.ts` |

## `auto/chaos`: parallell fan-out

`auto/chaos` er** ikke** en knott for feilinjeksjon eller spensttesting. Ber om `model: "auto/chaos"` på `/v1/chat/completions`:

1. Bygger et panel av** én modell per leverandør** : den første kandidaten til hver tilkoblet leverandør, i kandidatpoolrekkefølge, opptil 5 medlemmer (`OMNIROUTE_CHAOS_MAX_PANEL`, begrenset til 10) (`open-sse/services/autoCombo/virtualFactory.ts`). `chaos-mode` vektpakken setter kun hvert medlems `weight`; fan-out leser den ikke.
2. Sender samme forespørsel til hvert panelmedlem** parallelt** , så én forespørsel koster én oppstrømssamtale per panelmedlem (`open-sse/services/autoCombo/chaosEngine.ts`, sendt fra `open-sse/services/combo.ts`).
3. Strømmer én statuslinje per panelmedlem når den lander: en SSE-kommentar (`: chaos <index> ok|fail <model>`) som standard, pluss en `omni-chaos-part`-hendelse (`model`, `index`, `ok`, `error`) når forespørselen setter `stream_options.include_chaos_parts: true`. Disse har ingen svartekst.
4. Sender** en** panelsvar som den siste delen av OpenAI-stil: det første panelmedlemmets (`auto/chaos` setter det som `judgeModel`) når det lykkes, ellers det siste vellykkede medlemmets. De andre panelsvarene blir ikke returnert, så du betaler for N anrop og mottar én fullføring.

## Oppsett

1. Åpne** Dashboard → Chaos Mode** (`/dashboard/chaos`).
2. Snu den** på** — Chaos Mode-skip** deaktivert som standard** (`enabled: false` i `src/lib/chaos/chaosConfig.ts`). Mens de er deaktivert, svarer `POST /api/chaos/run` `400 — "Chaos Mode is not enabled. Enable it in Dashboard → Chaos Mode."`.
3. Velg deltakerne og standardinnstillingene (vedvarende per forekomst via innstillingsbutikken):

   | Felt                | Betydning                                                              | Standard / grenser                     |
   | ------------------- | ---------------------------------------------------------------------- | -------------------------------------- |
   | `enabled`           | Hovedbryter                                                            | `false`                                |
   | `defaultMode`       | `parallel` eller `collaborative` (se nedenfor)                         | `parallel`                             |
   | `providerOverrides` | Deltakelse per leverandør (`providerId`, valgfri `modelId`, `enabled`) | tom = hver aktive leverandør, maks 200 |
   | `systemPrompt`      | Overstyr for den innebygde Chaos-systemmeldingen                       | valgfritt, maks 10 000 tegn            |
   | `timeoutMs`         | Maks tid per modellanrop                                               | `120000` (5 000–600 000)               |
   | `maxTokens`         | `max_tokens` per modellanrop                                           | `4096` (256–128 000)                   |

4. Gi hver deltakende leverandør en** modell** . En leverandørs modell er `modelId` for dens aktiverte overstyring på Chaos Mode-siden (den vinner), ellers** standardmodell** av dens forbindelse. En leverandør-ID brukes aldri som modellnavn. En leverandør med ingen av dem** ikke ringt** : den vises i resultatene som `status: "error"` med meldingen _"Ingen modell satt for denne leverandøren. Sett en modell for den på Chaos Mode-siden eller en standardmodell på tilkoblingen."_ og en tom `modelId`, mens de andre leverandørene kjører normalt. Hvis ingen valgt leverandør har en modell, mislykkes kjøringen før en oppstrømsforespørsel med _"Ingen leverandør har et modellsett. …"_ (HTTP 500 på begge endepunkter).
5. Kjør a** test fra selve siden** — resultatpanelet viser hver leverandørs svar, status og varighet.

## Utførelsesmoduser

- **`parallel`** — hver modell mottar den samme oppgaven samtidig; du mottar alle svarene
  uavhengig av hverandre.
- **`collaborative`** — modellene kjører **i en kjede**: hver modell ser utdataene fra den forrige modellen og
  blir bedt om å forbedre, utvide, kritisere eller tilby et alternativ. Feltet `summary` i svaret
  slår sammen vellykkede utdata i kjederekkefølge (parallelle kjøringer har ingen `summary`).

## API

### `POST /api/chaos/run` — dashbordøkt

Cookie-autentisert (administrasjonsøkten — se [MANAGEMENT-AUTH.md](MANAGEMENT-AUTH.md) ); brukt av dashbordsiden.

```jsonc
// body
{
  "task": "Compare approaches to X", // required
  "providers": ["glm", "kimi"], // optional filter
  "mode": "parallel", // optional — overrides defaultMode
  "systemPrompt": "…", // optional override
  "maxTokens": 4096, // optional override
}
```

### `POST /api/skills/collect/chaos` — API nøkkel

Bærer-token-variant for eksterne oppringere. Nøkkelen må bære** Chaos Mode-tillatelse** (`chaosModeEnabled`), som er** av som standard** — aktivere det per nøkkel inn** Dashboard → API Manager → edit key → tillatelser → Chaos Mode** . Samme kropp som ovenfor.

```bash
curl -X POST http://localhost:20128/api/skills/collect/chaos \
  -H "Authorization: Bearer $OMNIROUTE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"task":"Compare approaches to X","mode":"parallel"}'
```

Begge endepunktene returnerer samme form:

```jsonc
{
  "task": "…",
  "mode": "parallel",
  "startedAt": "2026-09-01T00:00:00.000Z",
  "totalProviders": 3,
  "totalResults": 3,
  "models": [
    {
      "providerId": "glm",
      "providerName": "GLM",
      "modelId": "glm-4.7",
      "status": "success",
      "content": "…",
      "durationMs": 3210,
    },
  ],
  "summary": "…", // collaborative mode only
}
```

## Feilsøking

- **`400 Chaos Mode is not enabled`** — trinn 2 ovenfor: den globale bryteren er av.
- **API nøkkelen blir avvist på `/api/skills/collect/chaos`** — nøkkelen mangler per-nøkkel `chaosModeEnabled` tillatelsen (av som standard; dette er en innstilling, ikke en feil).
- **En leverandør viser `No model set for this provider`** — setter sin modell på Chaos Mode-siden eller en standardmodell på sin tilkobling (se Oppsett, trinn 4).
- **En leverandør du forventet mangler i resultatene** — sjekk `providerOverrides` på Chaos Mode-siden (en deaktivert overstyring utelukker den) og om leverandørtilkoblingen er aktiv.
