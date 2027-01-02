# Cost & Spend Tracking (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/COST_TRACKING.md) · 🇪🇹 [am](../../../am/docs/guides/COST_TRACKING.md) · 🇸🇦 [ar](../../../ar/docs/guides/COST_TRACKING.md) · 🇦🇿 [az](../../../az/docs/guides/COST_TRACKING.md) · 🇧🇬 [bg](../../../bg/docs/guides/COST_TRACKING.md) · 🇧🇩 [bn](../../../bn/docs/guides/COST_TRACKING.md) · 🇧🇦 [bs](../../../bs/docs/guides/COST_TRACKING.md) · 🇨🇿 [cs](../../../cs/docs/guides/COST_TRACKING.md) · 🇩🇰 [da](../../../da/docs/guides/COST_TRACKING.md) · 🇩🇪 [de](../../../de/docs/guides/COST_TRACKING.md) · 🇬🇷 [el](../../../el/docs/guides/COST_TRACKING.md) · 🇪🇸 [es](../../../es/docs/guides/COST_TRACKING.md) · 🇪🇪 [et](../../../et/docs/guides/COST_TRACKING.md) · 🇮🇷 [fa](../../../fa/docs/guides/COST_TRACKING.md) · 🇫🇮 [fi](../../../fi/docs/guides/COST_TRACKING.md) · 🇫🇷 [fr](../../../fr/docs/guides/COST_TRACKING.md) · 🇮🇪 [ga](../../../ga/docs/guides/COST_TRACKING.md) · 🇮🇳 [gu](../../../gu/docs/guides/COST_TRACKING.md) · 🇳🇬 [ha](../../../ha/docs/guides/COST_TRACKING.md) · 🇮🇱 [he](../../../he/docs/guides/COST_TRACKING.md) · 🇮🇳 [hi](../../../hi/docs/guides/COST_TRACKING.md) · 🇭🇷 [hr](../../../hr/docs/guides/COST_TRACKING.md) · 🇭🇺 [hu](../../../hu/docs/guides/COST_TRACKING.md) · 🇦🇲 [hy](../../../hy/docs/guides/COST_TRACKING.md) · 🇮🇩 [id](../../../id/docs/guides/COST_TRACKING.md) · 🇳🇬 [ig](../../../ig/docs/guides/COST_TRACKING.md) · 🇮🇹 [it](../../../it/docs/guides/COST_TRACKING.md) · 🇯🇵 [ja](../../../ja/docs/guides/COST_TRACKING.md) · 🇬🇪 [ka](../../../ka/docs/guides/COST_TRACKING.md) · 🇰🇭 [km](../../../km/docs/guides/COST_TRACKING.md) · 🇮🇳 [kn](../../../kn/docs/guides/COST_TRACKING.md) · 🇰🇷 [ko](../../../ko/docs/guides/COST_TRACKING.md) · 🇱🇹 [lt](../../../lt/docs/guides/COST_TRACKING.md) · 🇱🇻 [lv](../../../lv/docs/guides/COST_TRACKING.md) · 🇮🇳 [ml](../../../ml/docs/guides/COST_TRACKING.md) · 🇮🇳 [mr](../../../mr/docs/guides/COST_TRACKING.md) · 🇲🇾 [ms](../../../ms/docs/guides/COST_TRACKING.md) · 🇲🇹 [mt](../../../mt/docs/guides/COST_TRACKING.md) · 🇲🇲 [my](../../../my/docs/guides/COST_TRACKING.md) · 🇳🇵 [ne](../../../ne/docs/guides/COST_TRACKING.md) · 🇳🇱 [nl](../../../nl/docs/guides/COST_TRACKING.md) · 🇮🇳 [or](../../../or/docs/guides/COST_TRACKING.md) · 🇮🇳 [pa](../../../pa/docs/guides/COST_TRACKING.md) · 🇵🇭 [phi](../../../phi/docs/guides/COST_TRACKING.md) · 🇵🇱 [pl](../../../pl/docs/guides/COST_TRACKING.md) · 🇵🇹 [pt](../../../pt/docs/guides/COST_TRACKING.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/COST_TRACKING.md) · 🇷🇴 [ro](../../../ro/docs/guides/COST_TRACKING.md) · 🇷🇺 [ru](../../../ru/docs/guides/COST_TRACKING.md) · 🇱🇰 [si](../../../si/docs/guides/COST_TRACKING.md) · 🇸🇰 [sk](../../../sk/docs/guides/COST_TRACKING.md) · 🇸🇮 [sl](../../../sl/docs/guides/COST_TRACKING.md) · 🇷🇸 [sr](../../../sr/docs/guides/COST_TRACKING.md) · 🇸🇪 [sv](../../../sv/docs/guides/COST_TRACKING.md) · 🇰🇪 [sw](../../../sw/docs/guides/COST_TRACKING.md) · 🇮🇳 [ta](../../../ta/docs/guides/COST_TRACKING.md) · 🇮🇳 [te](../../../te/docs/guides/COST_TRACKING.md) · 🇹🇭 [th](../../../th/docs/guides/COST_TRACKING.md) · 🇹🇷 [tr](../../../tr/docs/guides/COST_TRACKING.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/COST_TRACKING.md) · 🇵🇰 [ur](../../../ur/docs/guides/COST_TRACKING.md) · 🇺🇿 [uz](../../../uz/docs/guides/COST_TRACKING.md) · 🇻🇳 [vi](../../../vi/docs/guides/COST_TRACKING.md) · 🇳🇬 [yo](../../../yo/docs/guides/COST_TRACKING.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/COST_TRACKING.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/COST_TRACKING.md)

---

Hvordan OmniRoute estimerer, registrerer og rapporterer kostnaden for hver forespørsel — og hvorfor
tallet i kontrollpanelet er en **sporing av besparelser**, ikke en faktura.

Se også: [Brukerveiledning](./USER_GUIDE.md) · [Funksjonsgalleri](./FEATURES.md)

---

## Hva det er (og hva det ikke er)

OmniRoute tilordner en kostnad i USD per forespørsel til hver fullføring ved å multiplisere
antall token med prismodellens satser. Disse tallene driver kontrollpanelet **Kostnader**,
CLI-kommandoene `omniroute cost` / `omniroute usage`, CSV-/JSON-eksporter og budsjetter per API-nøkkel.

> **«Kostnaden» i kontrollpanelet er en sporing av besparelser, ikke en faktura.** OmniRoute belaster deg aldri
> — det ruter forespørslene dine til leverandører du allerede har koblet til (dine egne
> abonnementer, gratiskvoter og API-nøkler). En «total kostnad på $290» som utelukkende er opptjent med gratis
> modeller, betyr at du omtrent **ikke betalte $290** til et betalt API. Tallet er et _estimat_
> på hva den samme trafikken ville ha kostet til standard listepriser, slik at du kan se hvor
> bruken din er konsentrert, og hvor mye du sparer ved å rute til rimeligere/gratis leverandører.

Denne fremstillingen er angitt direkte i prosjektets [README](../../README.md) («'kostnaden'
i kontrollpanelet er en sporing av besparelser, ikke en faktura»).

Fordi tallet er et estimat:

- Det avhenger av pristabellen OmniRoute har for hver modell. En modell uten en prisoppføring
  bidrar med en kostnad på `0` (den vises som en «Eldre / gratis»-rad i utforskeren).
- Trafikk gjennom gratiskvoter og abonnementer får fortsatt en _estimert_ kostnad — dette er
  beløpet du sparer, ikke et beløp du skylder.

---

## Hvordan kostnadene beregnes

### Priskilden

Kostnadene kommer fra den sammenslåtte pristabellen i [`src/lib/db/settings/pricing.ts`](../../src/lib/db/settings/pricing.ts), i denne rekkefølgen (** høyest først** ):

1. **Bruker overstyrer** — priser satt i dashbordet eller via `PATCH /api/pricing` (navneområdet `pricing` ).
2. **Leverandørkatalog** — prisen en leverandør publiserer for sin egen modell i `/v1/models`, lagret med modelllisten når den importeres eller synkroniseres. Bare for leverandører hvis registeroppføring setter `catalogPricing`, fordi kataloger ikke er enige om enheten. I dag er det FreeTheAi. Når kontoer ser forskjellige priser for en modell, brukes den høyeste prisen av hver type.
3. **models.dev synkronisering** —-priser hentet fra `https://models.dev/api.json` (navneområdet `models_dev_pricing` ).
4. **LiteLLM synkronisering** — priser hentet fra LiteLLM offentlige `model_prices_and_context_window.json` (navneområdet `pricing_synced` ).
5. **Hardkodede standarder** — priser sendes i [`src/shared/constants/pricing/`](../../src/shared/constants/pricing/).

For samme provider/model overskriver verdier fra høyere prioriterte lag samsvarende felt i lavere lag; felt fraværende fra et øvre lag kan fortsatt komme fra et nedre lag. Rekkefølgen er fast selv når begge uavhengige synkroniseringsjobber kjører samtidig. `GET /api/pricing?includeSources=1` returnerer `pricing` og `sourceMap`, hvis etiketter per modell (`user`, `catalog`, `modelsDev`, `litellm`, `default`) identifiserer det høyest prioriterte laget som inneholder den modellen.

**LiteLLM synkronisering** er opt-in, deaktivert som standard. Dens miljøvariabler (se [`.env.example`](../../.env.example) ) er:

| Env var                 | Misligholde | Hensikt                                                                     |
| ----------------------- | ----------- | --------------------------------------------------------------------------- |
| `PRICING_SYNC_ENABLED`  | `false`     | Aktiver bakgrunnssynkronisering av LiteLLM priser.                          |
| `PRICING_SYNC_INTERVAL` | `86400`     | Synkroniseringsintervall i sekunder (daglig).                               |
| `PRICING_SYNC_SOURCES`  | `litellm`   | Kildevalg kun for denne synkroniseringen; `litellm` og `freetheai` støttes. |

**models.dev synkronisering** er atskilt fra LiteLLM synkroniseringen og er også deaktivert som standard. Aktiver den i Innstillinger (models.dev sync) eller bruk disse variablene:

| Env var                    | Misligholde   | Hensikt                                                                                                                             |
| -------------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `MODELS_DEV_SYNC_ENABLED`  | _(uaktivert)_ | Unset følger innstillingsbryteren; `1/true/on/yes` tvinger på og `0/false/off/no` tvinger av (selv om Innstillinger aktiverer det). |
| `MODELS_DEV_SYNC_INTERVAL` | `86400`       | Standard models.dev synkroniseringsintervall i sekunder (daglig).                                                                   |

`PRICING_SYNC_SOURCES` gjør det** ikke** aktivere models.dev; den kontrollerer bare LiteLLM synkroniseringen. Sletting av en brukeroverstyring sletter ikke noen av de synkroniserte navneområdene. neste tilgjengelige prislag trer i kraft. For en upriset modell, sjekk både synkroniseringsinnstillinger og `sourceMap` før du legger til en manuell overstyring.

### Kostnadsformelen

Kostnaden beregnes per forespørsel fra tokenantall og per million tokenpriser i [`src/lib/usage/costCalculator.ts`](../../src/lib/usage/costCalculator.ts) (`computeCostFromPricing` / `calculateCost`):

- **Skriv inn tokens** (minus cache lesing og cache-oppretting tokens) × `input` rate.
- **Bufferleste tokens** × `cached` rate (faller tilbake til inngangshastigheten).
- **Tokener for å lage cache** × `cache_creation` rate (faller tilbake til inngangshastigheten).
- **Output tokens** × `output` rate.
- **Resonneringstegn** × `reasoning` rate (faller tilbake til utgangshastigheten).

Alle priser tolkes som USD per 1 000 000 tokens. En Codex "rask"/"prioritet" eller "flex" tjenestenivå bruker en kostnadsmultiplikator (`getCodexFastCostMultiplier`) —, f.eks. flex faktureres med en 50 % symbolrabatt, dukket opp som** flex besparelser** i dashbordet.

Modellnavn normaliseres først (leverandørbaneprefikser som `openai/` eller `accounts/fireworks/models/` fjernes) slik at historiske rader fortsatt samsvarer med en pris.

### Hvordan forbruk registreres

- Kostnaden per forespørsel beregnes ved fullføring av forespørselen. Forbruk av delt kvote er planlagt på neste event-loop-merke via [`src/lib/quota/spendRecorder.ts`](../../src/lib/quota/spendRecorder.ts).
- API-nøkkelforbruk bufres og tømmes i batcher av [`SpendBatchWriter`](../../src/lib/spend/batchWriter.ts) (standard 60-talls skylleintervall, 1000 inngangsbuffer). Kan justeres via:

  | Env var                             | Misligholde | Hensikt                             |
  | ----------------------------------- | ----------- | ----------------------------------- |
  | `OMNIROUTE_SPEND_FLUSH_INTERVAL_MS` | `60000`     | Skylleintervall i millisekunder.    |
  | `OMNIROUTE_SPEND_MAX_BUFFER_SIZE`   | `1000`      | Maks bufrede oppføringer før flush. |

Kostnader foretrekker en eksakt leverandørrapportert belastning (`provider_cost_usd`), deretter et øyeblikksbilde av forespørselen med katalogpriset (`calculated_cost_usd`), og deretter token-reprising fra gjeldende katalog. Lagrede kostnader belastes ikke igjen gjennom token-tellingene. Eldre token-rader endres fortsatt når katalogprisen deres endres.

### OCR og embeddings

- Vellykkede `/v1/ocr`-forespørsler bruker oppstrøms `usage_info.pages_processed`, ikke det forespurte sideområdet eller antallet returnerte sideobjekter. Anslaget er sider × `ocr_cost_per_page` (absolutt USD/page,** ikke** USD/million).
- Forespørsler med dokument- eller avgrensningsmerknader krever en egen `ocr_cost_per_annotated_page` tariff. Uten det forblir kostnaden ukjent; den ordinære OCR tariffen erstattes ikke stille.
- LiteLLM sync kartlegger oppstrøms `annotation_cost_per_page` feltet til `ocr_cost_per_annotated_page`, og beholder den absolutte USD/page verdien og kun merknader, inkludert eksplisitt null. Et levert kanonisk felt har forrang; ugyldige aliasverdier ignoreres. Overstyring av brukerpriser beholder sin normale prioritet. Se [LiteLLM OCR-prisnøkler](https://docs.litellm.ai/docs/providers/mistral_batches#batch-ocr-cost-tracking).
- OCR-bruk lagrer sideantall, enhetspris, beregnet USD kostnad, API-nøkkel og valgt tilkobling. Sider er aldri representert som tokens. Anropslogger inneholder faktureringsmetadata, ikke dokument URLs, PDF byte eller ekstrahert tekst.
- Vellykkede `/v1/embeddings`-forespørsler registrerer én bruksrad per fysisk batch, inkludert separate batcher fullført i samme millisekund. Leverandørrapporterte belastninger har forrang over tokenestimater; combo wrappers legger ikke til en kostnad.
- Brukshistorikk, kostnadsanalyse, provider/account vinduer, API-nøkkelforbruksgrenser, forespørselskostnadsbok og daglig brukssammendrag inkluderer disse kostnadene. No-log-nøkler beholder numerisk regnskap uten å beholde kildetekst.
- Manglende bruk eller tariffer er** ukjent** , ikke gratis: svarkostnadsoverskriften er utelatt, og den eksisterende policyen for upriset bruk gjelder begrensede API nøkler. Eksplisitt konfigurerte nullsatser forblir gyldig nullkostnadsbruk.

Dette er kun foreløpig regnskap. Gamle OCR/embedding-anrop som aldri skrev brukshistorie kan ikke rekonstrueres fra denne migrasjonen. Kataloganslag er USD-anslag, ikke en faktura, og inkluderer ikke valutaomregning, avgifter eller rabatter.

### Tale og bilder

- Vellykkede forsøk på `/v1/audio/transcriptions`, `/v1/audio/speech` og bildegenerering deler numerisk regnskap. Direkte og kombinasjonsanrop bærer anroperens API-tast og den valgte forbindelsen; en combo wrapper legger aldri til en ekstra debet.
- Leverandørrapportert USD vinner over et katalogestimat, inkludert en eksplisitt nullavgift. OpenRouter JSON `usage.cost` er normalisert til `cost_usd`. Ellers bruker målte tokens tokenpriser, transkripsjonssekunder bruker priser per sekund, taleinndata bruker Unicode-tegnteller, og flatprisbilder bruker tallet som faktisk returneres, ikke den forespurte `n`.
- Binær OpenRouter TTS har ingen JSON-brukstekst. Etter at lyden er fullført eller den som ringer kansellerer, spør OmniRoute sin generasjon ID på** samme** konfigurert OpenRouter opprinnelse. En EU forespørsel faller aldri tilbake til den globale opprinnelsen. Dette er et avgrenset, skrivebeskyttet oppslag; syntese prøves ikke på nytt for regnskap. Faktureringsposter kan vises etter at lyden er ferdig: oppslagsforsøk kjører i bakgrunnen i opptil 52 sekunder, inkludert nettverksfrister.
- Under det oppslaget har lydresponsen `X-OmniRoute-Cost-Status: pending` og ingen responskostnadsoverskrift. Den endelige belastningen vises i brukshistorikk, analyser og hovedboken etter avstemming. Hvis metadata ikke er tilgjengelig, brukes et konfigurert tarifføyeblikksbilde; ellers forblir kostnaden ukjent.
- Sekunder, tegn og bildeantall har separate faktureringsenhetsfelt, aldri falske tokentellinger. Regnskap beholder kun numerisk bruk, ikke taletekst, transkripsjoner eller bildebytes. Eksisterende fritak for uprisede bilder er uendret: en virkelig manglende bildetariff låser ikke nylig en begrenset nøkkel, og svaret utelater kostnadsoverskriften i stedet for å erklære samtalen gratis. En svikt i prissettingsbutikken beholder fortsatt bruksbevis for feillukket håndhevelse.

Ingen historisk speech/image ladning er oppfunnet eller gjenfylt. Leverandørfakturering forblir referansen for fakturaer og for samtaler hvis kostnad ikke ble rapportert.

---

## Dashboard: siden Kostnader

De** Kostnader** siden bor på `/dashboard/costs` (`src/app/(dashboard)/dashboard/costs/`). Dens hovedsyn er** Kostnadsoversikt** tab (`src/app/(dashboard)/dashboard/costs/CostOverviewTab.tsx`), som laster alt fra `GET /api/usage/analytics`.

Hva den viser:

- **Bruk fliser** — beregnet forbruk for _Today (1d)_, _7d_, _30d_ og det valgte vinduet. Områdevelger: `7d`, `30d`, `90d`, `all`.
- **Overskriftsberegninger** —-forespørsler i vinduet, aktive leverandører, aktive modeller, gjennomsnittlig kostnad per forespørsel.
- **Kostnadsutforsker** — en sortable/filterable-tabell gruppert etter** leverandør** ,** modell** ,**API nøkkel** ,** konto** , eller** tjenestenivå** , med kostnad, forespørsler, tokens, gjennomsnittlig cost/request og andel av total %.
- **Tokenbruk** — total / input / output tokens og input:output ratio.
- **Rutingeffektivitet** — fallback count, fallback rate og forespurt modelldekning.
- **Månedlig prognose** — forbruket denne måneden så langt, pluss det siste daglige gjennomsnittet for hver dag som er igjen i måneden.
- **Periode sammenligning** — % endring mellom første og andre halvdel av vinduet.
- **Diagrammer** — daglig kostnadstrend, leverandørandel (pai), toppleverandører, toppmodeller, kostnad etter API nøkkel, kostnad etter konto, ukentlig bruksmønster og et aktivitetsvarmekart.
- **Eksport** — last ned gjeldende vindu som**CSV** eller**JSON** (knappene vises når det er kostnadsdata som ikke er null).

Når det ikke er priset trafikk, gjengis rader som en "Legacy / Free"-etikett i stedet for `$0`, noe som gjenspeiler sparesporingsmodellen.

### Undersider for relaterte kostnader

Kostnadsområdet er også vert for (alle under `/dashboard/costs/`):

- **Prissetting** (`/dashboard/costs/pricing`) — vise og overstyre priser per modell (gjengir den delte priskategorien).
- **Budsjett** (`/dashboard/costs/budget`) — angi forbruksgrenser per omfang (gjengir den delte Budsjett-fanen).
- **Kvoteandel** (`/dashboard/costs/quota-share`) — delte kvotepooler og visninger med brennhastighet.

---

## API-endepunkter

Alle disse krever administrasjonsgodkjenning (loopback/JWT, via `requireManagementAuth`) med mindre det er angitt.

### Bruks- og kostnadsanalyse

| Metode | Endepunkt                | Hensikt                                                                                                                                                                      |
| ------ | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET`  | `/api/usage/analytics`   | Full cost/usage-analyse: sammendrag, daglig trend, av provider/model/API key/account/tier. Spørring: `range`, `startDate`, `endDate`, `apiKeyIds`, `billingType`, `presets`. |
| `GET`  | `/api/usage/utilization` | Per-leverandør kvoteutnyttelse over tid. Spørring: `range` (`1h`/`24h`/`7d`/`30d`), `provider`.                                                                              |
| `GET`  | `/api/usage/history`     | Rå brukshistorikk rader.                                                                                                                                                     |
| `GET`  | `/api/usage/call-logs`   | Anropslogger per forespørsel (modell, tokens, kostnad, ventetid, status).                                                                                                    |
| `GET`  | `/api/usage/quota`       | Leverandørkvotestatus.                                                                                                                                                       |
| `GET`  | `/api/usage/proxy-logs`  | Logger for proxy-forespørsel.                                                                                                                                                |

`billingType` er `all` (standard), `api` eller `subscription`, og Analytics-siden har samme valg. `subscription` dekker fastprisplaner, nettøkter, OAuth-pålogginger og ClinePass. `api` dekker alt annet, inkludert Cline og Kilo Code, som bruker forhåndsbetalte kreditter selv etter at du har logget på. Arkiverte dager har ingen forbindelse, så de klassifiseres av leverandøren alene: trafikk fra en API nøkkel på Codex teller som `api` til dagen er arkivert, og som `subscription` etter det.

### Budsjetter

| Metode | Endepunkt                | Hensikt                                                                                      |
| ------ | ------------------------ | -------------------------------------------------------------------------------------------- |
| `GET`  | `/api/usage/budget`      | Kostnadssammendrag +-budsjettsjekk for én API nøkkel (`apiKeyId`-spørringsparameter kreves). |
| `POST` | `/api/usage/budget`      | Angi daily/weekly/monthly USD grenser + advarselsterskel for en API nøkkel.                  |
| `GET`  | `/api/usage/budget/bulk` | Massebudsjettsammendrag på tvers av API nøkler.                                              |

> Budsjettet API er scoped pr**API nøkkel** (`apiKeyId`). Grenser returnert av `GET /api/usage/budget` inkluderer `dailyLimitUsd`, `weeklyLimitUsd`, `monthlyLimitUsd`, a `warningThreshold`, og de løpende summene (`totalCostToday`, `totalCostMonth`, ...).

### Prissetting

| Metode   | Endepunkt               | Hensikt                                                                                                                                          |
| -------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `GET`    | `/api/pricing`          | Sammenslått femlagsprising (bruker, leverandørkatalog, models.dev, LiteLLM, standarder). `?includeSources=1` returnerer `pricing` + `sourceMap`. |
| `PATCH`  | `/api/pricing`          | Overstyr priser for `{ provider: { model: { input, output, cached, … } } }`.                                                                     |
| `DELETE` | `/api/pricing`          | Fjern brukerprisoverstyringer (valgfritt med `?provider=&model=`); synkroniserte priser eller innebygde standardverdier forblir som reserver.    |
| `GET`    | `/api/pricing/defaults` | Vis standard reservefrekvenser per-1M.                                                                                                           |
| `GET`    | `/api/pricing/models`   | Pris tastet etter modell.                                                                                                                        |
| `POST`   | `/api/pricing/sync`     | Utløs en manuell synkronisering fra eksterne kilder (LiteLLM).                                                                                   |
| `GET`    | `/api/pricing/sync`     | Gjeldende synkroniseringsstatus.                                                                                                                 |
| `DELETE` | `/api/pricing/sync`     | Slett kun LiteLLM-synkroniserte priser (`pricing_synced`); models.dev-data er separate.                                                          |

### Andre kostnadsrelevante endepunkter

| Metode | Endepunkt                     | Hensikt                                                                           |
| ------ | ----------------------------- | --------------------------------------------------------------------------------- |
| `GET`  | `/api/free-tier/summary`      | Token-totaler for gratismodeller, brukt denne måneden og gjenværende gratiskvote. |
| `GET`  | `/api/quota/pools/[id]/usage` | Bruk for en delt kvotepool.                                                       |

---

## CLI

OmniRoute CLI viser kostnads-, bruks- og priskommandoer (registrert i [`bin/cli/commands/registry.mjs`](../../bin/cli/commands/registry.mjs) ).

### `omniroute cost`

En kostnadsrapport samlet fra `/api/usage/analytics`.

```bash
omniroute cost                          # last 30d, grouped by provider
omniroute cost --period 7d              # last 7 days
omniroute cost --group-by model         # group by provider | model | combo | api-key | day
omniroute cost --since 2026-06-01 --until 2026-06-13
omniroute cost --api-key <name-or-id> --limit 50
```

`--since` og `--until` tar en dato eller et UTC-tidsstempel som `2026-06-13T12:00:00Z`. En dato alene i `--until` inkluderer hele dagen, i UTC: `--until 2026-06-13` går til slutten av 13. juni. `endDate` parameteren til `/api/usage/analytics` og `/api/usage/requests-by-provider-date` fungerer på samme måte.

Kolonner: gruppe, forespørsler, tokens in/out, kostnad (USD) og % av totalt. En totaltotallinje skrives ut på slutten (undertrykt med `--quiet` eller `--output json`).

`--group-by combo` leser anropsloggen, så den dekker bare forespørsler som gikk gjennom en kombinasjon og fortsatt er inne i anropsloggen.

### `omniroute usage`

```bash
omniroute usage analytics --period 30d [--provider <id>]   # per-provider cost summary
omniroute usage logs [--limit 100] [--follow] [--api-key <name-or-id>] [--search <q>]
omniroute usage quota [--provider <id>] [--check]
omniroute usage agy [--json]
omniroute usage utilization
omniroute usage history [--limit 100]
omniroute usage proxy-logs [--limit 100]

# Budgets: each one belongs to an API key, <key> is its name or ID
omniroute usage budget list
omniroute usage budget get [key]
omniroute usage budget set <amount> --scope <key> [--period daily|weekly|monthly]
omniroute usage budget reset <key> [--yes]   # removes every limit, asks first without --yes
```

Kjør `omniroute usage agy` på maskinen der du logger på Antigravity CLI. Den videresender [den opprinnelige kvoterapporten](https://github.com/google-antigravity/antigravity-cli/releases/tag/1.5.22) fra `agy usage`. Både `--json` og `--output json` returnerer den opprinnelige JSON responsen. Rapporten tilhører kontoen som er logget på den lokale CLI. For kjøpte kredittsaldoer åpner du det opprinnelige [`/credits` panelet](https://antigravity.google/docs/cli/commands/credits/). Kredittbruk er opt-in. Aktiver [`useG1Credits`](https://antigravity.google/docs/cli/credits/#settings-configuration) i Antigravity CLI-innstillingene for en kvalifisert personlig konto for å bruke kreditter etter at plankvoten din er tom.

### `omniroute pricing`

```bash
omniroute pricing list [--provider <p>] [--model <m>] [--limit 200]
omniroute pricing get <model>
omniroute pricing sync [--provider <p>] [--force]   # POST /api/pricing/sync
omniroute pricing diff [--model <m>]
omniroute pricing defaults show
omniroute pricing defaults set [--input <p>] [--output-price <p>] [--cache-read <p>] [--cache-write <p>]
```

> `pricing list` samsvarer med `--provider` etter id eller alias og `--model` med en del av modell-ID. `pricing diff` skriver bare ut prisene du endret, ved siden av oppstrømsprisen.
>
> `pricing defaults show` leser `GET /api/pricing/defaults`. For å redigere individuelle modellpriser i stedet, bruk** Prissetting** dashbordside eller `PATCH /api/pricing`.

---

## Feilsøking

- **Alle kostnader vises som $0 / «Legacy / Free».** Modellene som brukes, har ingen prisoppføring.
  Aktiver ekstern synkronisering (`PRICING_SYNC_ENABLED=true`) og kjør `omniroute pricing sync`, eller
  angi priser manuelt via siden Priser / `PATCH /api/pricing`.
- **En historisk modell har feil pris.** Korriger prisen (overstyr eller synkroniser på nytt) – kostnaden
  beregnes på nytt fra antall tokens hver gang analysedataene leses, slik at estimatene oppdateres med tilbakevirkende kraft.
- **Forbruket ligger etter sanntid.** Forbruk per nøkkel behandles satsvis. Reduser
  `OMNIROUTE_SPEND_FLUSH_INTERVAL_MS` hvis du trenger mer oppdaterte tall.

---

For å se hvordan dette passer inn i det overordnede instrumentbordet, kan du lese [brukerveiledningen](./USER_GUIDE.md) og
[funksjonsgalleriet](./FEATURES.md).

## Billigere Inference PAYG balanse

Leverandørgrenser kan vise de tilgjengelige og reserverte USD-beløpene til Cheaper Inference-kontoen.

1. Åpne [Cheaper Inference API Keys](https://api.cheaperinference.com/dashboard/keys) og rediger den eksisterende nøkkelen som brukes av OmniRoute.
2. Aktiver** Les kontodata** (`account:read`) og lagre. Beholde** Kjør slutning** aktivert hvis denne nøkkelen også tjener modellforespørsler.
3. OmniRoute, åpne** Leverandørkvote → Leverandørgrenser** og oppdater** Billigere slutning** . Hvis leverandøren utstedte en erstatningsnøkkelverdi, oppdater den lagrede leverandørtilkoblingen før du oppdaterer.

Kortet bruker brukbare `available_usd` for** Tilgjengelig** og viser eventuelle rom under flyet** Reservert** .
