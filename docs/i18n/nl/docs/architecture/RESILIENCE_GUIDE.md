# Resilience Guide (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute heeft drie verschillende, maar gerelateerde veerkrachtmechanismen. Elk heeft een ander bereik en doel. Houd ze gescheiden bij het opsporen van fouten in het routeringsgedrag.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Bron: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Env-vs-dashboard-prioriteit voor veerkrachtschakelaars.** De opt-in veerkrachtschakelaars die uit de omgeving — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — komen, leveren alleen de _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Er bleef een Booleaanse waarde bestaan in `resilienceSettings` (Dashboard →** Instellingen → Veerkracht** / `PATCH /api/resilience`, opgeslagen in `key_value`) wint de env-waarde: normalisatie (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) behoudt de opgeslagen boolean wanneer deze bestaat. Het instellen van een dergelijke env var op `true` in een implementatie waarbij het dashboard `false` al heeft opgeslagen, verandert daarom niets — zet de schakelaar naar binnen** Instellingen → Veerkracht** (of wis het opgeslagen veld).

## 1. Stroomonderbreker van leverancier

**Domein:** hele provider (bijvoorbeeld `glm`, `openai`, `anthropic`).

**Doel:** stop met het sturen van verkeer naar een provider die herhaaldelijk faalt op upstream/service niveau.

**Uitvoering:**

- Kernklasse: `src/shared/utils/circuitBreaker.ts`
- Bedrading: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Status API: `GET /api/monitoring/health`
- API opnieuw instellen: `POST /api/resilience/reset`
- Wikkeltjes: `open-sse/services/accountFallback.ts`
- DB tabel: `domain_circuit_breakers`

**Staten:**

- `CLOSED` — normaal verkeer toegestaan
- `DEGRADED` — verkeer is nog steeds toegestaan, maar er worden verhoogde providerfouten bijgehouden; keert terug naar `CLOSED` bij voldoende successen, bij een geldige verbindingstest, of na de langste `OPEN` -hold voor de laatste foutsoort (de `cooldownByKind` waarde, anders `resetTimeout`, × `maxBackoffMultiplier`, ten minste één cooldown) zonder een nieuwe fout
- `OPEN` — -aanbieder tijdelijk geblokkeerd; combo-routing slaat dit over
- `HALF_OPEN` — reset time-out verstreken; sondeverzoek toegestaan

**Configureerbare standaardinstellingen (`open-sse/config/constants.ts`, weergegeven in Dashboard → Instellingen → Veerkracht):**

| Klas        | Gedegradeerd bij | Opent om        | Time-out opnieuw instellen |
| ----------- | ---------------- | --------------- | -------------------------- |
| OAuth       | 5 mislukkingen   | 8 mislukkingen  | Jaren 60                   |
| API-sleutel | 7 mislukkingen   | 12 mislukkingen | Jaren '30                  |

`degradationThreshold` controleert wanneer een provider `DEGRADED` betreedt; `failureThreshold` bepaalt wanneer het wordt geopend en wordt overgeslagen. `PROVIDER_PROFILES.local` (2 fouten / 15s) is gedefinieerd in `open-sse/config/constants.ts` maar** nog niet bedraad** : `getProviderCategory()` retourneert alleen `oauth` of `apikey`, dus lokale providers gebruiken het OAuth of API-sleutelprofiel.

**Reiscodes:** alleen statussen op providerniveau `[408, 500, 502, 503, 504]`. Voer NOT trip uit voor fouten op accountniveau (de meeste 401/403/429 — behoren tot cooldown of lockout).

**Lui herstel:** wanneer `OPEN` verloopt, vernieuwen `getStatus()`, `canExecute()`, `getRetryAfterMs()` de status naar `HALF_OPEN`. Hetzelfde leest (en de volgende mislukking) vervalt een verouderde `DEGRADED` terug naar `CLOSED`. Geen achtergrondtimer nodig.

---

### Opt-in wereldwijde Provider Cooldown (raampoort)

Een vierde,** aanmelden** laag (`PROVIDER_COOLDOWN_ENABLED`, standaard** uit** ) houdt een kruisverzoekgeheugen bij van falende providers in `open-sse/services/providerCooldownTracker.ts`, geraadpleegd door combo-doelresolutie, zodat opeenvolgende combo-verzoeken stoppen met het opnieuw lopen van een provider die net heeft gefaald. Inzendingen op providerniveau eren de `PROVIDER_PROFILES` vensterpoort:

| Profiel     | reizen na (`providerFailureThreshold`) | binnen (`providerFailureWindowMs`) | koelt voor (`providerCooldownMs`) |
| ----------- | -------------------------------------: | ---------------------------------: | --------------------------------: |
| OAuth       |                                   `10` |                            `15min` |                            `5min` |
| API sleutel |                                   `15` |                            `30min` |                           `10min` |

Onder de drempel bevindt de aanbieder zich** niet** beschouwd als koeling; een succes maakt het raam leeg. Invoeren op verbindingsniveau (`provider:connectionId`) behouden in plaats daarvan de exponentiële `minRetryCooldownMs → maxRetryCooldownMs` backoff. Overschrijvingen: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Regressiewacht: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Afkoelperiode van verbinding

**Domein:** enkele aanbieder connection/account/key.

**Doel:** sla één slechte sleutel over terwijl andere verbindingen voor dezelfde provider blijven werken.

**Uitvoering:**

- Markeer niet beschikbaar: `src/sse/services/auth.ts::markAccountUnavailable()`
- Selectie: `getProviderCredentials*` in hetzelfde bestand
- Cooldown-berekening: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Instellingen: `src/lib/resilience/settings.ts`

**Velden per verbinding:**

- `rateLimitedUntil` — tijdstempel totdat de cooldown verloopt
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — exponentiële uitstelteller

**Standaard cooldowns:**

- OAuth basis: 5s
- API-sleutelbasis: 3s
- API-sleutel 429: geeft de voorkeur aan upstream `Retry-After` /reset headers/parseable reset-tekst
- Terugtrekking: `baseCooldownMs * 2 ** failureIndex`

**Vertraging bij nieuwe pogingen per provider.** De providerdetailpagina bevat een** Vertraging opnieuw proberen** selecteer (Auto, 15s tot 1u). Het bespaart `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, via `PATCH /api/resilience`). Wanneer een snelheidslimietfout geen hint voor opnieuw proberen bevat, vervangt die waarde de geschaalde back-off voor de provider en wordt `backoffLevel` opnieuw ingesteld op 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Prioriteit voor een fout met beperkte frequentie, de hoogste eerst: hint voor opnieuw proberen upstream, vervolgens `providerSpecificData.rotationOverrides.rateLimitResetSeconds` per verbinding, vervolgens de vertraging voor nieuwe pogingen per provider, vervolgens env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS` en vervolgens de geschaalde uitstel. Automatisch verwijdert het veld. Het heeft alleen invloed op de reden van de snelheidslimiet, nooit op de eindtoestand.

**Intern `Retry-After` plafond per aanbieder.** Een optionele `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (geheel getal, 1–2592000, `PATCH /api/resilience`, standaard leeg) begrenst een interne NEW wachttijd die afkomstig is van de upstream `Retry-After` header: de connection/model cooldown in `checkFallbackError()`, de interne wachttijd gelezen door de streaming- en niet-streaming-foutpaden (`internalRetryAfterMs`), de sleutelgezondheidspauze en de Codex-rotatie-cooldown. Het wordt omgezet in het effectieve profiel als `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Regels:

- Alleen wachttijden die zijn aangemaakt nadat de instelling is opgeslagen, worden beperkt; Reeds opgeslagen cooldowns verlopen op hun oorspronkelijke tijdstip.
- Met het plafond ingesteld wordt `Retry-After` strikt gelezen: positieve hele seconden of een toekomstige HTTP datum. `60junk`, `-1`, `0`, `1.5` en verlopen datums worden verwijderd, en een geldige `X-RateLimit-Reset` is dan nog steeds van toepassing met de oorspronkelijke duur (deze is nooit beperkt).
- Expliciete cooldowns van regels, de dagelijkse (TPD), wekelijkse en sessiequotumpaden, body/`RetryInfo`-hints en de synthetische gateway-herformulering behouden hun eigen deadlines.
- De `Retry-After` die wordt teruggestuurd naar clients wordt niet beperkt door deze instelling, met of zonder waarde, zowel bij streaming- als bij niet-streamingfouten: het blijft zoals het upstream heeft verzonden, alleen onderworpen aan `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Een aanbieder zonder waarde behoudt het voorgaande gedrag exact. Er is geen functievlag.

**Bewaker tegen donderende kudde:** voorkomt dat gelijktijdige fouten de cooldown te lang verlengen of `backoffLevel` dubbel verhogen.

**Concurrency-limit 429's beklimmen de backoff-ladder niet.** Een `429` waarvan de hoofdtekst een gelijktijdigheidslimiet rapporteert ("te veel gelijktijdige verzoeken", "gelijktijdigheidslimiet", "parallelle verzoeklimiet", GLM `并发数过高`) betekent dat het account in orde is maar druk is. `checkFallbackError()` retourneert reden `concurrency_limited`: ga nu over naar de volgende verbinding, koel deze af voor een vaste `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) of de upstream-hint voor opnieuw proberen, houd `backoffLevel` ongewijzigd en stel `skipProviderBreaker` in. Een expliciete quota-instantie wint nog steeds, dus een instantie die ook aan een quotapatroon voldoet, blijft een quota-oordeel. Detectie: `looksLikeConcurrencyLimit()` in `src/shared/utils/classify429.ts`; oordeel: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (de `FailureKind` van de breker) is ongewijzigd en leest nog steeds `rate_limit` voor deze instanties.

**Streaminhoudkraampjes koelen het account niet af.** Wanneer de content-stall watchdog (`open-sse/utils/streamHandler.ts`) een stream opgeeft die geen modeluitvoer op tijd heeft verzonden, registreert `markAccountUnavailable()` de fout op de verbinding, maar stelt geen cooldown in: de stall behoort tot dat verzoek, meestal een lange redeneerbeurt zonder nog uitvoer. Operators kunnen zich weer aanmelden met `resilienceSettings.streamStallCooldown.enabled` (standaard `false`).

**Opt-in latentiesignaal voor `p2c`-accountselectie.** Elke verzonden poging registreert de tijd tot de eerste byte en het resultaat per verbinding (en per +-model voor verbinding) in een in-memory rolling-venster: de laatste 20 monsters binnen 15 minuten (`open-sse/services/connectionLatencyTracker.ts`, opgenomen van `safeLogEvents()` in `src/sse/handlers/chatHelpers.ts`). Wanneer `resilienceSettings.p2cLatency.weight` hoger is dan `0` (bereik 0-20, standaard `0` = uit), telt `compareP2CConnections()` in `src/sse/services/auth.ts` op tot `weight` punten voor elke kandidaat van het paar. De helft daarvan komt van de latentie als verhouding tot de snellere kandidaat (twee keer zo langzaam is de volledige helft) en de helft van het voortschrijdende foutenpercentage. De termijn is alleen van toepassing als beide kandidaten ten minste drie monsters hebben. Nieuwe accounts worden dus niet bestraft en het plafond blijft onder de boetes voor geblokkeerde en uitgeputte quota. Deze regel betekent dat een langzaam account gelijkspel blijft winnen tegen een account dat nog nooit is geprobeerd, zodat het niet-geprobeerde account nooit zijn eerste monsters krijgt. `p2cLatency.oneSidedFloorMs` (bereik 0-600000, standaard `0` = uit) kiest voor een eenzijdige vergelijking: wanneer slechts één kandidaat 3 monsters heeft, wordt er een latentiestraf opgelegd als de gemiddelde TTFB boven de vloer ligt, gemeten ten opzichte van de vloer (twee keer neemt de vloer de volledige helft in beslag), plus de helft van het foutenpercentage. De niet-beproefde kandidaat wordt nooit bestraft. Het voegt geen eigen circuit toe: falende accounts worden nog steeds afgehandeld door de cooldown-, lockout- en breaker-lagen. Stel het in met `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` of `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` om de eenzijdige verdieping toe te voegen.

**Redeneringsframes herstarten het budget voor de inhoudsstalling.** Een redeneermodel kan minutenlang nadenken voordat het voor het eerst zichtbaar is: Claude streamt `thinking_delta` frames waarvan de denktekst mogelijk leeg is, en de Responses API streamt het ene redeneringsitem na het andere. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) herkent deze frames, en de waakhond herstart zijn budget voor elk frame in plaats van de beurt te annuleren. Ze zijn nog steeds geen modeluitvoer, dus een beurt die eindigt met alleen redeneren wordt nog steeds als leeg gerapporteerd, en een beurt die stopt met redeneren en alleen hartslagen verzendt, laat de waakhond nog steeds struikelen.

Kiro's binaire `reasoningContentEvent` frames met een niet-lege handtekening behouden deze redeneeractiviteit via de uitvoerder als een lege `reasoning_content` delta. De handtekening wordt niet doorgestuurd. Metadata, onvolledige frames en lege handtekeningen herstarten het contentbudget niet; de onafhankelijke active-stream time-out en clientannulering zijn nog steeds van toepassing (`open-sse/executors/kiro/reasoning.ts`).

**Terminalstatussen (NOT cooldowns):**

- `banned` — ingesteld door detectie van verboden trefwoord / accountverbod (zie [BAN_DETECTION](../security/BAN_DETECTION.md) ). Stroomopwaartse weigeringen per verzoek (`request_rejected`, bijv. Anthropic OAuth 403 "Verzoek niet toegestaan") stellen dit nooit in: ze worden geteld per verbinding en model en halen dat model uit de rotatie met een groeiende afkoeling beperkt tot `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 uur), of koelen de verbinding af als er geen model bekend is — `open-sse/services/requestRejectedStreak.ts`
- `expired` (overgangen naar terminal na begrensde nieuwe pogingen — `EXPIRED_RETRY_MAX = 3` met exponentiële uitstel — zodat tijdelijke OAuth fouten zichzelf kunnen herstellen voordat het account permanent wordt gedeactiveerd)
- `credits_exhausted`

Deze blijven bestaan totdat de inloggegevens veranderen of een operator ze opnieuw instelt. Overschrijf terminalstatussen niet met een tijdelijke afkoelstatus.

**Lui herstel:** als `rateLimitedUntil` voorbij is, komt verbinding weer in aanmerking. Bij succesvol gebruik wist `clearAccountError()` alle foutvelden.

### Opt-out voor koeling per aansluiting (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` zorgt ervoor dat een verbinding routeerbaar blijft bij elke tijdelijke storing. De fout wordt nog steeds geregistreerd (`lastError`, `errorCode`), maar:

- aanhoudende afkoeling blijft nooit hangen: `buildMergedConnectionUpdate()` in `src/lib/db/providers.ts` laat een toekomstige `rateLimitedUntil` vallen, een voorbijgaande `testStatus` (`unavailable` / `rate_limited`) en `backoffLevel` tot en met `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), welke schrijver ze ook heeft geproduceerd; `setConnectionRateLimitUntil()` is een no-op;
- het inschakelen van de vlag wist wat al aanwezig was, en `clearCoolingForOptedOutConnections()` veegt dergelijke rijen weg bij het opstarten;
- modeluitsluitingen (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex child (codex/spark) cooldowns, de verbindingsgerichte stroomonderbreker, de combo per-verbinding cooldown-tracker, het account-semafoorblok en de stroomopwaartse pauzes van de snelheidslimietmanager lezen allemaal `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2s cache).

Terminalstatussen (`banned`, `expired`, `credits_exhausted`, `deactivated`) halen nog steeds de verbinding weg, en dat geldt ook voor de Claude "blokkeer extra gebruik" spend guard (`lastErrorSource: "extra_usage"`), wat operatorbeleid is in plaats van koeling. Mechanismen voor de hele provider (stroomonderbreker provider, afkoelperiode provider) blijven onaangetast.

### Claude OAuth gebruiksmuur: +-sessielimiet met lagere prioriteit voor rijstrook

**Domein:** één Claude-abonnement (OAuth)-verbinding. Beide kenmerken zijn** opt-in per verbinding** (Bewerk verbinding → Claude sectie → `lowPriorityMode` / `autoLimitReset` in `providerSpecificData`, beide standaard uitgeschakeld) en spiegel Claude Code's `/low-priority` en `/limit-reset`-opdrachten (draadcontract overgenomen uit Claude Code 2.1.263).

**Uitvoering:**

- State machine +-antwoordclassificatie: `open-sse/services/claudeLowPriority.ts`
- status/claim client opnieuw instellen: `open-sse/services/claudeLimitReset.ts`
- Executor hook (headerinjectie + opnieuw proberen met hetzelfde account): `open-sse/executors/base.ts::execute()`
- Opt-in persistentie: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Trekker:** de 5-uurs gebruiksmuur — a `429` waarvan de headers `anthropic-ratelimit-unified-status: rejected` bevatten en, wanneer het account in aanmerking komt, `anthropic-ratelimit-unified-slow-offer: treatment`. Er wordt niets vóór die eerste muur 429 verzonden; een burst 429 zonder verenigde headers gaat via het normale afkoelpad.

**Rijstrook met lagere prioriteit** (`lowPriorityMode`):

- Op muur 429 accepteert de executeur het aanbod en probeert het onmiddellijk opnieuw** dezelfde** rekening bij `anthropic-usage-limit: slow`; de baan blijft actief tot de aangekondigde `anthropic-ratelimit-unified-reset` (+ 60s grace) en elk verzoek in dat venster draagt de header. De onderschepte 429 bereikt `handleChatCore` nooit, dus de verbinding is er** niet** in cooldown gezet en wordt niet weggedraaid.
- `anthropic-ratelimit-unified-slow-status` op latere reacties: `active` / `not_needed` baan aanhouden; `slot_busy` (429) of een `529` wacht op de `anthropic-ratelimit-unified-slow-retry-after` van de server (standaard 20s, klem 5–600s, ± 30% jitter) en probeer het opnieuw, begrensd door `anthropic-ratelimit-unified-slow-max-wait` (standaard 20 min, klem 1 min–6 uur) — voorbij dat de baan eindigt en een afkoeling van 10 minuten blokkeert heracceptatie. Het wachten wordt bovendien begrensd door wat er overblijft van de eigen upstream-starttime-out van het verzoek (`resolveFetchStartTimeout`, standaard 10 min) minus een marge van 5 s: zonder die limiet zou de standaard maximale wachttijd van 20 minuten langer duren dan het verzoek en zou de slaap halverwege het wachten worden afgebroken, waardoor een `TimeoutError` naar voren komt in plaats van de sierlijke `max_wait` eind- +-afkoeling.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, een 5h-window rollover, of `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (die eindigt als `extra_usage` op welke status dan ook, aangezien betaald overschot nu de muur bedekt) beëindigt de baan; het antwoord stroomt dan naar het normale afkoelpad. `budget_exhausted` wordt onthouden tot de aangekondigde budgetreset (≤ 8 dagen).
- De muurcontrole wordt uitgevoerd na de eigen 400 aangestuurde intra-pogingpogingen van de uitvoerder (contextbewerking, thinking/effort klemmen, param auto-learn), dus een muur 429 die alleen bij één van die nieuwe pogingen opduikt, wordt nog steeds onderschept in plaats van het afkoelpad te bereiken.
- De status is per verbinding in het geheugen (een herstart kost één extra muur 429 om opnieuw te accepteren).

**Sessielimiet opnieuw instellen** (`autoLimitReset`, geprobeerd vóór de baan als beide aan zijn):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` blok; wanneer `arm: "reset"` en `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` met `{ "program": "juniper_tide" }` (organisatie UUID uit `providerSpecificData.organizationUUID`, bootstrap fallback).
- `result: reset|not_limited` → het verzoek wordt opnieuw op volle snelheid geprobeerd (geen langzame header). `already_used` / `not_offered` memoise `next_available_at` (standaard één week); elke storing duurt 15 minuten. De reset vindt eenmaal per week plaats en telt nog steeds mee voor de wekelijkse limiet.

Regressiewachters: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Bankresets automatisch toepassen

**Domein:** Codex en Claude-abonnementsverbindingen (OAuth).** Aanmelden** : de `bankedResetAutoApply` instelling is standaard uitgeschakeld en in `dry-run`-modus (Instellingen → AI → Banked resets automatisch toepassen).

**Doel:** voer zelf bankresets uit wanneer een account een gebruikslimiet bereikt, in plaats van te wachten tot een operator op "Inwisselen" drukt op de pagina Providerlimieten.

| Krediettype (`creditTypes`) | Wat wordt verzilverd                                     | Waar het draait                                                |
| --------------------------- | -------------------------------------------------------- | -------------------------------------------------------------- |
| `codexCredits`              | Codex resetten                                           | achtergrondtaak, elke 60 s                                     |
| `claudeCredits`             | Claude-banksubsidies (`GRANT`-kredieten)                 | achtergrondtaak, elke 60 s                                     |
| `claudeSessionReset`        | Claude wekelijkse sessielimiet opnieuw instellen (boven) | verzoekpad, via hetzelfde beleid als de schakelaar per account |

**Uitvoering:**

- Zuivere beslissing (één regelset voor beide paden): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Achtergrondtaak: `src/lib/services/bankedResetAutoApply.ts` (gestart in `src/instrumentation-node.ts`)
- Claude verzoekpadpoort: `src/lib/usage/claudeSessionResetPolicy.ts`, geregistreerd via `setClaudeLimitResetPolicy()` in `open-sse/services/claudeLimitReset.ts`
- Geschiedenis, hoofdletters en webhook: `src/lib/usage/bankedResetAudit.ts`
- Geschiedenis API: `GET /api/settings/banked-reset-auto/history?limit=50` (managementauthenticatie)

**Beslissingsvolgorde** (de eerste falende regel is de geregistreerde reden):

1. Functie uitgeschakeld, krediettype uitgeschakeld of account buiten bereik (`accountScope` `all` / `selected` plus de `connections`-kaart per account).
2. Buiten het optionele UTC schema (`startHourUtc` > `endHourUtc` overschrijdt middernacht).
3. Maximaal aantal over de afgelopen 24 uur: `maxPerAccountPerDay` (1), `maxPerDay` (3) en `minSpacingMinutes` (30) tussen twee willekeurige aflossingen.
4. Trigger: een ommuurd `session` of `weekly` venster (lees van `getQuotaWindowStatus().reachedThreshold`, niet `isAccountQuotaExhausted()`, dat alleen een account rapporteert bij elk uitgegeven venster), of een tegoed dat binnen `expiringCreditHours` (24) vervalt op een account dat ten minste `expiringCreditMinUsedPercent` (50) heeft gebruikt.
5. Bewaking met natuurlijke reset: overslaan wanneer het ommuurde 5-uursvenster binnen `sessionResetGuardMinutes` (90) wordt gereset, of het ommuurde wekelijkse venster binnen `weeklyResetGuardHours` (12).
6. Wekelijkse bodem: sla een reset van 5 uur over als de resterende week lager is dan `weeklyFloorPercent` (10).
7. `last-resort` modus: overslaan terwijl een ander binnen het bereik vallend account van dezelfde provider in beide vensters ten minste `poolHeadroomPercent` (10) over heeft. Triggers voor aflopende kredieten omzeilen dit.
8. `dry-run` registreert een rij en verzilvert niets; `last-resort` en `eager` verzilveren.

Ontbrekende quotagegevens ontgrendelen nooit een inwisseling: een onbekende resettijd of wekelijks gebruik wordt overgeslagen.

**Claude sessie opnieuw instellen:** als de functie is uitgeschakeld, of `claudeSessionReset` is uitgeschakeld, beslist de `autoLimitReset` schakelaar per account precies zoals voorheen. Als beide zijn ingeschakeld, vervangt de functie de schakelaars per account: een account binnen het bereik kan alleen claimen als het beleid dit toestaat, en in `dry-run` modus wordt er geen claim gemaakt.

**Veiligheid:** de baan wisselt maximaal één credit per tick in, beslist voordat credits worden aangeboden (een overgeslagen account wordt nooit vermeld), gebruikt idempotentiesleutels `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` en zet een account gedurende 1 uur terug na een mislukte aanbieding of inwisseling. Elke inwisselings-, mislukkings- en proefbeslissing wordt naar `audit_log` geschreven (`action: "bankedReset.redeem"`, geen tokens of krediet-ID's); de caps worden vanaf die rijen geteld, zodat ze een herstart overleven. Succesvolle inwisselingen activeren ook de `provider.reset_redeemed` webhook.

Regressiewachters: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Sessieaffiniteit (#7274)

**Domein:** één clientsessie (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` header) vastgemaakt aan één verbinding, voor** elk** aanbieder.

**Doel:** een multi-turn agent (Claude Code, aider, aangepaste agenten) op hetzelfde account houden voor alle verzoeken, waardoor contextverlies tussen accounts en herhaalde koude start 429's bij providers met een sessiestatus per account worden verminderd.

**Uitvoering:**

- TTL-resolutie: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Nieuwe pinnen: `fill-first`, `priority` en `cost-optimized` zetten een nieuwe sessie vast op het eerste in aanmerking komende account in prioriteitsvolgorde (waarbij accounts worden overgeslagen bij hun gelijktijdigheidslimiet), zodat lagere prioriteiten alleen failover blijven. `expiry-first` met `expiryFirstOrder: "deadline"` zet het vast op het account waarvan het quotum als eerste wordt gereset. De andere accountstrategieën, en `expiry-first` in de standaard `rate` volgorde, pinnen het vast aan de minst recent gebruikte account (`startsNewSessionsOnLru()`).
- Headerextractie (algemeen, elke provider): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Aanhoudende pintabel: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Instelling: `sessionAffinityTtlMs` (algemene TTL in ms, `0` wordt uitgeschakeld) — `src/lib/db/settings.ts`. Hernoemd van de alleen-Codex `codexSessionAffinityTtlMs` door migratie `124_generic_session_affinity_ttl.sql`, die alle eerder geconfigureerde Codex TTL overneemt als de nieuwe standaard.

Vóór #7274 `resolveSessionAffinityTtlMs()` voor elke provider behalve `codex` een harde borgtocht naar `0`, dus de TTL instelling (en de sessieheaders) had nergens anders effect, ook al waren het vastzetmechanisme en de header-extractie al provider-agnostisch. De oplossing maakte een einde aan die vervroegde terugkeer; de TTL is nu uniform van toepassing op elke aanbieder die eenmaal globaal boven `0` is ingesteld.

De drie sessie-affiniteitsheaders worden nooit stroomopwaarts doorgestuurd. — uitvoerders bouwen hun eigen upstream-headers helemaal opnieuw, in plaats van clientheaders door te geven, dus dit blijft alleen een interne correlatie-ID.

### Failover na een ingetrokken referentie (`revokedCredentialFailover`)

**Domein:** één clientverzoek (elk doel van een comboverzoek deelt dit). Aanmelden; afwezig of `any-account` behoudt de standaard failover.

**Doel:** wanneer een account antwoordt met een intrekkingsklasse 401 (`token_invalidated`, `token_revoked`, een afgewezen vernieuwingstoken, een gedeactiveerd account), speelt de standaardrouter het verzoek opnieuw af op het volgende account. Voor OAuth stoelen die één upstream-werkruimte delen (bijvoorbeeld meerdere ChatGPT Business/Team-stoelen), wordt een gesprek herhaald dat begon op de ingetrokken stoel op een zusterstoel van dezelfde werkruimte. Operators die liever de 401 aan de oppervlakte willen brengen, kunnen die failover beperken of uitschakelen.

- Instelling: `revokedCredentialFailover: { mode, providers }` — `mode` is `any-account` (standaard), `other-workspace` (sla accounts over met dezelfde `providerSpecificData.workspaceId`, de waarde Codex verzendt als `chatgpt-account-id`) of `none` (geen ander account van de provider; de klant krijgt de 401). `providers` overschrijft `mode` per provider-ID. Schema: `src/shared/validation/settingsSchemas.ts`; resolutie: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Handhaving: `src/sse/handlers/chat/revokedCredentialFailover.ts` (classifier en request-scoped guard), aangesloten op `handleSingleModelChat` in `src/sse/handlers/chat.ts`. Een combo-doelwit dat de bewaker blokkeert, wordt lokaal beantwoord met `revoked_credential_failover_blocked`, een verzoekgerichte code, zodat het account dat het nooit heeft gebeld, niet wordt afgekoeld.
- Alleen de failover op aanvraag verandert. Het ingetrokken account wordt nog steeds gemarkeerd door `markAccountUnavailable` en het vernieuwingspad zoals voorheen, en een later verzoek wordt normaal gerouteerd. Accounts zonder werkruimte-ID worden nooit behandeld als gedeelde accounts; gebruik `none` als dat te tolerant is.

Regressiewacht: `tests/unit/revoked-credential-failover.test.ts`.

### Exclusieve beheerde sessieverbindingsleases

**Domein:** één actief beheerde HTTP client/session is eigenaar van één in aanmerking komende OmniRoute verbinding.

**Doel:** Bied duurzaam exclusief verbindingseigendom voor klanten die behoefte hebben aan een harde routering tussen verzoeken. Dit verschilt van sessieaffiniteit, wat een zachte continuïteitsvoorkeur is: een exclusieve lease houdt de levenscyclusstatus in SQLite aan, dwingt de globale uniciteit van de actieve eigenaar en de actieve verbinding af, en wijst een verouderde generatie af voordat de provider wordt verzonden.

De functie is opt-in per API sleutel. Een beheerde sleutel moet het `lease:exclusive` bereik en een expliciete, niet-lege `allowedConnections` lijst hebben. Elke HTTP client kan het levenscycluseindpunt gebruiken; er is geen clientnaam, user-agent, provider, OAuth methode of model vereist. De leaseovereenkomst is eigenaar van een verbinding, niet van een model, dus bij een modelwijziging blijft de binding behouden terwijl de verbinding normaal gesproken in aanmerking blijft komen. De normale model-, quota-, status-, cooldown- en toelatingslijstregels blijven gezaghebbend en kunnen dezelfde generatie overzetten naar een andere gratis in aanmerking komende verbinding.

De levenscyclus is `POST /api/v1/session-leases` met JSON acties `acquire`, `renew` en `release`. Beheerde inferentieverzoeken presenteren de ondoorzichtige `X-OmniRoute-Lease-Owner` waarde en exacte `X-OmniRoute-Lease-Generation`. De eigenaar gebruikt `vlo_` gevolgd door 43 base64url-tekens; alleen de SHA-256 hash wordt opgeslagen. Elke definitieve verzendafrastering bindt ook de geverifieerde API-sleutel ID en actieve verbinding ID. Leasecontroleheaders worden verwijderd uit logboeken, bewaarde momentopnamen van aanvragen en upstream-executorheaders.

Als gewone routering in aanmerking komende beheerde kandidaten heeft, maar elke vrije kandidaat wordt bezet door een buitenlandse actieve lease, retourneert OmniRoute HTTP `429`, code voor leasecapaciteit niet beschikbaar, een status voor wachten op capaciteit en een begrensde `Retry-After` afgeleid van de vroegste relevante vervaldatum. Gewone lege geschiktheid is geen leaseconflict en behoudt de bestaande semantiek van routeringsfouten.

Gerelateerde mechanismen blijven gescheiden:

- OAuth-sessiebezetting is proces-lokale zachte distributie voor OAuth accounts.
- Accountsemaforen verlenen gelijktijdigheidsvergunningen voor verzoeken en eindigen wanneer een verzoek is voltooid.
- Exclusieve beheerde sessieleases zijn duurzaam levenscycluseigendom met een generatiehek.

---

## 3. Modelvergrendeling

**Domein:** aanbieder + aansluiting + model triple.

**Belangrijkste bereik per status:** de falende status bepaalt naar welke sleutel een lockout schrijft (`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — een quotum- of rechtensignaal — vergrendelt de** quota familie** : voor codex de hele `codex` / `spark` -scope (elk `gpt-5*` model van de verbinding), voor andere providers `getQuotaScopedModelForProvider()`.
- `404` vergrendelt het kale model (`getModelLockKey()` vernauwt `not_found`).
- Elke andere status — `5xx` transport/server fouten en OmniRoute's eigen gesynthetiseerde `502` van kwaliteitsvalidatie — vergrendelt de** exact** alleen provider/connection/model tuple. Een slechte stroom op één model is geen bewijs voor de quota van het account; Vóór deze regel verwijderde een leeg antwoord op `codex/gpt-5.6-luna` elk `gpt-5*` model van die verbinding gedurende 2 tot 30 minuten van de routering (escalerend) terwijl het quotum onaangetast bleef.
- De expliciete `scope` -optie van een beller wint altijd (Antigravity passeert `"exact"`).

**Doel:** vermijd het uitschakelen van een hele verbinding wanneer slechts één model niet beschikbaar is of een quotumbeperking heeft.

**Voorbeelden:**

- Quotumaanbieders per model retourneren 429
- Lokale providers retourneren 404 voor één ontbrekend model
- Providerspecifieke mode/model -machtigingsfouten (bijv. Grok modi)

**Uitvoering:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Dashboard voor cooldowns van modellen (v3.8.0)

UI: Instellingen → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Geeft actieve uitsluitingen weer met: provider, verbinding, model, reden, expiresAt. Operators kunnen een model handmatig opnieuw inschakelen vanaf de kaart.

**REST API:**

- `GET /api/resilience/model-cooldowns` — lijst actieve uitsluitingen
- `DELETE /api/resilience/model-cooldowns` — handmatig opnieuw inschakelen. Lichaam: `{provider, connection, model}`. Autorisatie: beheer.

### Cooldown-manager

UI: Controle → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Eén pagina voor elke verbinding die om een tijdelijke reden buiten de routering valt, in plaats van elke providerpagina te openen. Het geeft een overzicht van verbindingscooldowns, modelblokkeringen en terminalstatussen, wist ze per verbinding, voor een selectie of voor alle verbindingen van een provider, en bewerkt de meest afgestemde cooldownregels: `streamStallCooldown.enabled` en de OAuth / API-sleutel `connectionCooldown` basiscooldown en maximale backoff-stappen (opgeslagen via `PATCH /api/resilience`). Terminalstatussen (`banned`, `expired`, `credits_exhausted`) worden hier vermeld, maar worden hier nooit gewist.

De** Foutafkoelregels** card op dezelfde pagina bewerkt de operatorfoutregels (`settings.providerErrorRules`) en de catch-all standaardwaarden per provider (`settings.providerErrorDefaults`) via `PATCH /api/settings` — Zie "Door de operator gedeclareerde regels" onder §7 voor hoe ze overeenkomen. De duur is standaard (geen expliciete cooldown), 30 min, 1 uur, 5 uur, 24 uur of een aangepaste periode van 1 tot 43.200 minuten (30 dagen).

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: beheer):

- `GET /api/resilience/cooldowns[?provider=]` — -verbindingen met status, resterende cooldown, backoff-niveau, laatste fouttype en modelvergrendelingen (geen inloggegevens)
- `POST /api/resilience/cooldowns` — lichaam `{connectionIds: string[]}` of `{all: true, provider?}`; retourneert `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Uitsluitingsinstellingen UI + succes-verval herstel (v3.8.23)

Modelvergrendeling ging van altijd-aan-hardgecodeerd gedrag naar een volledig configureerbare, opt-in-functie met een eigen instellingenkaart en een zelfherstellend herstelpad.

**Instellingenkaart:** Instellingen → Modelvergrendeling (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`). Dit is** verschillend** uit de alleen-lezen `ModelCooldownsCard` hierboven (die alleen actieve uitsluitingen weergeeft) — de nieuwe kaart _configureert de parameters_. Standaardwaarden live in `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`):

| Instelling              | Standaard                        | Betekenis                                                           |
| ----------------------- | -------------------------------- | ------------------------------------------------------------------- |
| `enabled`               | `false`                          | Master toggle — modelvergrendeling is** standaard uitgeschakeld** . |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Upstream-statussen die gelden als een modelgerichte fout.           |
| `baseCooldownMs`        | `120_000` (120 s)                | Initiële uitsluitingsduur voor de eerste storing.                   |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Sluit de geëscaleerde cooldown af.                                  |
| `maxBackoffSteps`       | `10`                             | Maximaal escalatiestappen met exponentiële uitstel.                 |
| `useExponentialBackoff` | `true`                           | Of herhaalde mislukkingen de cooldown exponentieel laten escaleren. |

Instellingen blijven behouden via de normale instellingenopslag en valideren via het veerkrachtinstellingenschema; de kaart klemt `baseCooldownMs`/`maxCooldownMs` (met `maxCooldownMs ≥ baseCooldownMs`) en `maxBackoffSteps`.

**Succes-verval herstel:** herstel is** niet** puur timerverloop. Bij een gezonde reactie wordt het aantal mislukkingen van het model teruggedraaid, zodat een model dat zich halverwege het venster heeft hersteld, stopt met escaleren (en wordt gewist) voordat de timer dat zou doen. Bij een succesvol combodoel roept `open-sse/services/combo.ts` `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`), welke** helften** de opgeslagen `failureCount` (`Math.floor(failureCount / 2)`); wanneer het `0` bereikt, wordt de uitsluitingsinvoer volledig verwijderd. De tegenhanger `recordModelLockoutFailure()` verhoogt het aantal (en escaleert de cooldown) bij fouten binnen het escalatievenster. Dit succes-verval is een aanvulling op het normale verloop van de timer — elk pad een model opnieuw kan inschakelen.

### Cross-Key Model Cooldown (opt-in, standaard uitgeschakeld)

**Domein:** provider + model, voor elke connection/key van die provider.

**Doel:** voorkomen dat een enkele tijdelijke stroomopwaartse uitval wordt vermenigvuldigd met de grootte van de sleutelpool. Wanneer verschillende afzonderlijke sleutels van een provider hetzelfde model beantwoorden met een tijdelijke serverfout, wordt door het doornemen van de resterende sleutels elke poging tot dezelfde fout verbrand. Zodra de bewaker struikelt, koelt hij het model gedurende een korte periode af op ALL -toetsen, zodat de voortgang onmiddellijk naar een broer of zus of doelwit wordt geleid; andere modellen van dezelfde aanbieder blijven in aanmerking.

**Uitvoering:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), opgenomen van `markAccountUnavailable()` in `src/sse/services/auth.ts`, geraadpleegd door `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` in `open-sse/services/accountFallback.ts`, en gewist door `clearModelLock()`, `decayModelFailureCount()` (gezonde reactie) en `clearAllModelLockouts()`. `scanTransientModelLock()` en de combo cooldown-helper classificeren de reden `cross_key_model_cooldown` als voorbijgaand voor korte combo-wachttijden.

**Invarianten:**

- Uit tenzij `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (standaard `false`).
- Trips alleen na >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (standaard `2`)** verschillend** `connectionId` s mislukken dezelfde `(provider, model)` met een kwalificerende status binnen `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (standaard `120000`).
- Eén sleutel die herhaaldelijk faalt, laat hem nooit struikelen; het storingsvenster wordt gereset wanneer de cooldown wordt geactiveerd.
- `429` wordt nooit meegeteld, zelfs niet als het wordt vermeld; alleen tijdelijke 5xx-codes worden geaccepteerd (standaard `502,503,504`).
- De duur van de afkoelperiode is `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (standaard `45000`); expiratie is lui en oud failures/entries wordt gesnoeid bij lezen en schrijven, met een begrensde kaart zodat de staat geen geheugen kan lekken.
- Optioneel providerfilter: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (door komma's gescheiden canonieke ID's, schakel = uit voor alle providers).

Regressiewacht: `tests/unit/cross-key-model-cooldown.test.ts`.

**Staat:** uitsluitingen worden gehouden** in het geheugen** (per proces `Map` s van `ModelLockoutEntry` ingetoetst door `provider:connectionId:model`, exacte scope vergrendelingen door `provider:connectionId:exact:model`), niet voortgezet tot de DB — ze gaan verloren bij opnieuw opstarten. De _settings_ blijven bestaan; de actieve uitsluiting _state_ is kortstondig.

---

## 4. Gelijktijdigheidscontrole van quota-aandelen (v3.8.36)

Abonnementsaccounts (GLM, MiniMax, etc.) accepteren vaak alleen ~ 1–3 gelijktijdige verzoeken; als je dat overschrijdt, worden 429's en cooldowns geactiveerd. Dit is acuut onder** quota-aandeel** (`qtSd/…`) combo's, waarbij verschillende API sleutels één upstream-account delen. Drie lagen zorgen ervoor dat een gedeeld account niet overstroomt.

### Gelijktijdigheidslimiet per verbinding (`max_concurrent`)

Elke provideraansluiting kan een `max_concurrent` plafond declareren (`provider_connections.max_concurrent`, ingesteld in de aansluiting modal / API / DB). Laat het onbeperkt leeg. Dit is de enige knop die de serialisatielaag onder — aanstuurt en deze instelt op de echte gelijktijdigheid van het account (bijvoorbeeld GLM ~ 1, MiniMax ~ 2).

In een combo met een geordende strategie wordt een doelwit waarvan de verbindingen allemaal op hun maximum zitten, gepasseerd terwijl een ander doelwit aan het verzoek kan voldoen. Wanneer een stap geen verbinding noemt, kiest de accountstrategie van de provider uit de verbindingen die nog een slot hebben. Als niemand dat kan, of als de combo één enkel doelwit heeft, wacht een stap die geen verbinding noemt op een slot. Een stap die de verbinding een naam geeft, of die de strategie uitbreidt naar één doel per verbinding, wacht niet tenzij de provider een eigen accountwachtrij heeft: wanneer elke stap op deze manier wordt overgeslagen, is het antwoord `429 concurrency_limited`. Met `queueDepth` boven `0` op de combo, wachten beide soorten stappen tot `queueTimeoutMs` op een slot voordat de combo verder gaat.

### Gelijktijdigheidslimieten per model (`modelConcurrency`)

Een verbinding kan bovendien exacte gelijktijdigheidsplafonds per model declareren in de `rateLimitOverrides`-kaart:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Stel het in het verbindingsmodal (** Tarieflimiet overschrijft → Gelijktijdigheidslimieten per model** , één `model=cap` per regel) of via `PATCH /api/providers/[id]` met dezelfde JSON vorm. Belangrijkste semantiek:

- **Verbindingsbreed versus modelspecifiek:** `maxConcurrent` blijft het gedeelde verbindingsbrede plafond. Wanneer beide van toepassing zijn, worden beide poorten atomair verkregen in dezelfde samengestelde poort (`global → provider → account → model`); het effectieve gedrag is de strengste geldende grens.
- **Exacte overeenkomst tussen model en sleutel:** de sleutel is de modelstring die wordt doorgegeven aan de uitvoerder na routeringsresolutie — normaal gesproken de kale upstream-model-ID (`glm-5`), niet een `provider/model` alias aan de clientzijde (`zai/glm-5` komt niet overeen met `glm-5`). Waarden zijn plafonds voor gelijktijdige aanvragen met positieve gehele getallen.
- **Lokale wachtrij, geen ontdekking:** overtollige verzoeken worden lokaal in de wachtrij geplaatst met de bestaande queue/timeout semantiek (getypte `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL`-toegangsfouten). OmniRoute ontdekt of leidt geen upstream-beleid af. — dwingt de exacte plafonds af die de operator heeft geconfigureerd. Een verzadigde modelpoort schakelt de provider nooit uit en creëert nooit een permanente modeluitsluiting; stroomopwaarts 429/cooldown/fallback-gedrag blijft de foutbackstop.
- **Per verbinding, per procesbereik:** caps zijn per databaseverbinding en worden in het geheugen bewaard, dus twee verbindingen die dezelfde upstream API sleutel hergebruiken, coördineren niet met elkaar.
- **Niet-geconfigureerd betekent ongewijzigd:** het weglaten van de kaart (of het leeg laten van het dashboardveld) voegt geen modelpoort toe. Voorbeeldconfiguratie zonder enige universele providerlimiet op te leggen:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Dagelijkse verzoeklimiet per verbinding (`rpd`)

`rateLimitOverrides.rpd` beperkt hoeveel chatverzoeken een verbinding per dag verzendt. Stel het in het verbindingsmodal (** Tarieflimiet overschrijft → RPD** ) of via de API; `0` of een leeg veld betekent geen limiet:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Opnieuw instellen:** `rolling` (standaard) telt de afgelopen 24 uur; `fixed` begint een nieuwe dag op `rpdResetTime` (UTC, standaard `00:00`).
- **Raam:** `rpdWindowHours` (1–24, standaard 24) verkort de periode die de dop bedekt. Rolling telt zoveel uren terug. Vaste telling van vensters van die lengte vanaf `rpdResetTime` en begint daar elke dag opnieuw: `5` vanaf `00:00` wordt gereset op 05, 10, 15, 20 en 00 uur.
- **Wat telt:** elke chatpoging wordt doorgegeven aan de provider, inclusief mislukte pogingen en tests van dashboardmodellen. Een verzoek dat de lokale wachtrij weigert, geeft zijn slot terug.
- **Bij de dop:** de verbinding krijgt `rate_limited_until` = de volgende reset en het verzoek gaat naar een ander account of combo-doel. Als er niets meer over is, krijgt de cliënt een snelheidslimietfout. Het is een lokale weigering: geen defecte stroomonderbreker, geen modelvergrendeling.
- **Het verwisselen van de dop** heft de pauze op die de oude schreef en houdt de telling bij. Een door de aanbieder ingestelde langere cooldown wordt nooit ingekort of opgeheven.
- **Opnieuw opstarten:** tellingen worden bewaard in `key_value` (naamruimte `rpdCounters`), geschreven binnen 15 seconden en bij afsluiten.

### Serialisatie van aanvragen voor het delen van quota

Wanneer een quota-share-verzending zich richt op een verbinding die een positieve `max_concurrent` declareert, worden daar gelijktijdige aanvragen voor ingediend** rekening** worden geserialiseerd via een semafoor per verbinding (sleutel `qsconn:<connectionId>`): overtollige verzoeken** wacht in de rij** in plaats van de rekening te laten overstromen. Het is** fail-open** — een verzadigde wachtrij of time-out verloopt zonder een slot in plaats van ooit een verzendbaar verzoek af te wijzen. Schakel in** Instellingen → Veerkracht → Gelijktijdigheid van quotumaandeel per verbinding** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, standaard ingeschakeld). Zonder een `max_concurrent` limiet blijft het gedrag ongewijzigd.

> De quota-share routing gate (`selectQuotaShareTarget`, DRR + P2C) is zelf fail-open en _deprioritiseert_ alleen een at-cap-verbinding — met een pool met één verbinding die niet hard kan worden beperkt, dus deze semafoor is wat feitelijk de flood bevat.

### Combo cooldown-bewuste nieuwe poging

Voor elke combo-strategie behalve round-robin, fusion en pipeline (indien ingeschakeld), wacht een verzoek dat een 429 voor een tijdelijke SHORT cooldown zou kristalliseren, op het wachten en verzendt het opnieuw in plaats van de 429 — terug te sturen. Dit heeft betrekking op TPM/RPM vensters van de Gemini-klasse (~ 60s retry-after) op combo's met meerdere modellen, bijvoorbeeld beide doelen van een combo met 2 modellen die een snelheidslimiet per model bereiken. Gegrensd door `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) in** Instellingen → Veerkracht** ; `COMBO_COOLDOWN_WAIT_*` env vars stelt de standaardwaarden in totdat daar een waarde wordt opgeslagen. Het wacht nooit op `quota_exhausted` (vergrendeld tot middernacht) of auth/not-found redenen. Als `comboTimeoutMs` is ingesteld, begint een wachttijd die niet vóór die deadline kan eindigen niet (#18998): de combo antwoordt onmiddellijk met zijn terminalantwoord in plaats van een `COMBO_TIMEOUT` 504.

Een doelwit waarvan het slot opraakte terwijl een langzamer doelwit nog steeds weigerde, is al vrij, dus de combo begint meteen een extra ronde in plaats van te wachten op de langzamere. De extra ronde telt niet mee voor `maxAttempts`, maar de oproepen ervan tellen wel mee voor `maxGlobalAttempts`. Als het mislukt, is het volgende wachten op de doelen die nog steeds vergrendeld waren toen het begon, en dat wachten telt. Er is geen extra ronde als er niet gewacht mag worden, of als `comboTimeoutMs` minder tijd verlaat dan de laatste ronde duurde.

Round-robin gebruikt nog steeds dit wachten op een native-Codex-beurt die aan één verbinding is vastgemaakt.

Een combo kan zich afmelden met `config.comboCooldownWaitEnabled: false`. Alleen letterlijke `false` schakelt deze gedeelde combo-wachttijden uit (afkoelperiode na verzending en circuit-open/model-lock wachttijden vóór verzending) en hun verlenging van de time-out-minimum voor het wachtbudget. Ontbrekend of `true` handhaaft het mondiale beleid; `true` kan wachten voor globaal uitgeschakeld niet inschakelen. Een expliciete `targetTimeoutMs` wint nog steeds. Deze opt-out verandert niets aan de afzonderlijke wachttijd vóór verzending van de native Codex-turn-pin.

Dezelfde poort dekt de pre-dispatch-zaak (#16319): wanneer elk doelwit van een combo wordt overgeslagen voordat er een poging wordt gedaan, omdat het model zich in een korte voorbijgaande lock-out bevindt, wacht het nul-poging-pad op de lock-out onder dezelfde plafonds en verzendt het opnieuw, in plaats van een hintloze `503 ALL_TARGETS_SKIPPED` te beantwoorden. Als er niet gewacht mag worden (plafond, poging of budget opgebruikt, of de functie uitgeschakeld), wordt de terminalrespons geüpgraded naar `429 rate_limit_error` met `retry_after` / `reset_at` vanaf de vroegste tijdelijke vergrendelingsverloop; quota, auth en not-found sloten behouden de hintloze 503.

```text
#16319 · comboCooldownWait · pre-dispatch (attempts = 0)
all targets skipped + transient model lockout:
  enabled ∧ 0 < waitMs ≤ maxWaitMs ∧ attempt < maxAttempts ∧ budgetLeftMs ≥ waitMs
    → wait → re-dispatch
  wait = false → HTTP 429 rate_limit_error
  retry_after / reset_at ← earliest transient lock expiry
quota_exhausted / auth_error / not_found / not_found_local:
  no transient hint → HTTP 503 ALL_TARGETS_SKIPPED
```

---

## 5. Toelatingscontrole voor de requestwachtrij (v3.8.49 · issue #6593)

**Scope**: de lokale wachtrij voor rate-limiting per provider+verbinding (`open-sse/services/rateLimitManager.ts`,
ondersteund door Bottleneck), één laag onder de drie mechanismen hierboven.

**`maxWaitMs` begrenst het wachten in de wachtrij; `executionMaxWaitMs` begrenst de uitvoering.**
De twee zijn bewust gescheiden en geen van beiden voedt de ander.

`resilienceSettings.requestQueue.maxWaitMs` is het **budget voor wachten in de wachtrij**: het
dekt het wachten op een providerslot en vervolgens het in QUEUED-status staan, en de timer ervan
wordt geannuleerd op het moment dat de job QUEUED verlaat en begint met uitvoeren
(`rateLimitManager.ts`, `wrappedFn`). Een request die dit budget overschrijdt, bereikt de
upstream nooit. Standaard 30000ms, geleverd door `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS`
in `src/lib/resilience/settings.ts` en vastgezet door
`tests/unit/ratelimit-admission-control-6593.test.ts`, zodat een wijziging daaraan
die test op rood zet in plaats van deze alinea stilletjes verouderd te laten.

`resilienceSettings.requestQueue.executionMaxWaitMs` is wat Bottleneck
ontvangt als de job-`expiration`, waarvan de timer pas na dispatch start. Het is
een vangnet voor executors zonder eigen upstream-timeout, en het wordt verhoogd
naar de eigen fetch-start-timeout van de executor wanneer die langer is, zodat het
een gezonde, lopende response niet kan afkappen. Standaard 600000ms (10 min).

Het invoeren van het wachtrijbudget in `expiration` is wat vroeger niet-incrementele
gateways midden in de vlucht afbrak — die lopen legitiem minutenlang vóór de eerste
bytes — en het is waarom een expiration zichtbaar wordt als `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) terwijl het wachtrijbudget de
wachtrij-timeoutcode draagt. Overschrijf beide via `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) of het dashboard
(**Instellingen → Resilience**). Beide worden bij normalisatie begrensd tot 1ms–24u.

**Prioriteit, voor beide:** de env-var levert alleen de _standaardwaarde_. Een waarde
die is opgeslagen in `resilienceSettings.requestQueue` (dashboard / API-patch, opgeslagen
in `key_value`) gaat daarboven, en een `rateLimitOverrides.maxWaitMs` /
`.executionMaxWaitMs` per verbinding gaat daar weer boven. Het instellen van
de env-var op een deployment die al een opgeslagen waarde heeft, verandert
dus niets — wis of werk in plaats daarvan de opgeslagen instelling bij.

Het verblijf in de wachtrij wordt begrensd door `maxWaitMs`; `maxQueueDepth` hieronder begrenst hoeveel
aanroepers tegelijk in de wachtrij mogen staan.

**Retries uit de body: pacing versus lockout.** Een 429-body kan een eigen wachttijd
noemen (Gemini `RetryInfo.retryDelay`, "retry after Ns"-tekst), die
`updateFromResponseBody` uitleest. Een wachttijd die binnen de `maxWaitMs`
van de verbinding past, is pacing: de limiter leegt zijn reservoir voor die duur en
requests in de wachtrij worden verzonden zodra het weer is bijgevuld. Een wachttijd
langer dan `maxWaitMs` is niet iets dat de wachtrij kan uitzitten — Gemini
beantwoordt een uitgeput dagquotum met `retryDelay: "86399s"`. De doorgestuurde
`Retry-After` op de herbouwde 429 (#16528) zorgt er al voor dat de
fallback-engine het model voor dat venster vergrendelt, maar de limiter er ook voor
pauzeren zou nog steeds elke aanroep die de sleutel te vroeg bereikt
(bijvoorbeeld na een resilience-reset) de volledige `maxWaitMs` laten wachten. Wanneer
zo'n wachttijd afkomstig is van een getypeerd Google `RetryInfo`-detail
(de `google_rpc_retry_info`-herkomst) en de limiter van de sleutel
al op het model is toegespitst (zie `getLimiterKey`), wordt de 429 in plaats daarvan
een model-lockout op die verbinding (`lockModelForLongBodyRetry` in
`open-sse/services/rateLimitManager/bodyRetryPause.ts`, begrensd tot 24u), en
blijft de limiter ongepauzeerd. De accountselectie slaat over op dat slot via
`isModelLocked()`, en datzelfde geldt voor de pre-dispatch-poort van de combo voor targets
die aan de verbinding zijn vastgezet. Op antigravity, waarvan de limiter per quotumfamilie
is, geldt het slot voor het exacte model, net als de andere quotumsloten. De naam die de client
aanvroeg, wordt ook vergrendeld wanneer een alias die naar dat model heeft omgezet,
omdat die controles de aangevraagde naam gebruiken; het wordt exact vergrendeld
(`lockExactModel`), zodat een alias die een antigravity-quotumfamilie of een
codex-scope kruist nooit zijn eigen naam vergrendelt. Een
hint in gewone tekst, een ongetypeerde `retryDelay`, of een
limiter die door de hele verbinding wordt gedeeld, behoudt de pauze. Wanneer de limiter die
het 429-pad zojuist heeft herbouwd wél pauzeert, wordt een aanroeper wiens resterende
wachtrijtijd vóór het einde van de pauze afloopt, onmiddellijk afgewezen met de
wachtrij-timeoutcode (`checkLimiterPause`) in plaats van die tijd af te wachten;
het geregistreerde einde is verankerd vóór het bouwen van de limiter, waar
Bottleneck zijn refreshklok start, en elke latere wijziging aan het reservoir vergeet het.
Gedekt door `tests/unit/rate-limit-long-body-retry-lockout.test.ts` en
`tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — opt-in toelatingslimiet (nieuw).** `resilienceSettings.requestQueue.maxQueueDepth`
begrenst hoeveel requests tegelijk in de wachtrij mogen staan (nog niet
verzonden) voor één provider+verbinding. Wanneer de wachtrij al `maxQueueDepth`
requests bevat, wordt een nieuw request direct afgewezen met een getypeerde
`code: "RATE_LIMIT_QUEUE_FULL"`-fout **voordat** het ooit `limiter.schedule()` bereikt
— de afwijzing is dus goedkoop en vindt plaats vóór eventueel downstream
prompt-compressie- / vertaalwerk voor dat request. Standaard `0` =
uitgeschakeld, waarmee het bestaande gedrag van een onbegrensde wachtrij behouden blijft;
begrensd 0–100000. Overschrijven via `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) of
`resilienceSettings.requestQueue.maxQueueDepth` (dashboard/API-patch).

De toelatingscontrole zelf is een pure functie
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), zodat
deze unit-testbaar is zonder een echte Bottleneck-limiter.

> De RFC die #6593 opende stelde ook een `bypassCompressionOnRateLimit`-vlag
> voor. De `open-sse/services/compression/`-pipeline van deze repo is
> prompt/context-compressie op het uitgaande LLM-verzoek (`chatCore.ts`,
> rond het `resolveCompressionSettings`/`selectCompressionStrategy`-blok),
> geen HTTP-responsecompressie op gesynthetiseerde 429-bodies — er is geen
> overeenkomstig codepad voor een letterlijke bypass-vlag. Die
> prompt-compressiestap draait momenteel ook _vóór_ `withRateLimit()` in de
> request-pipeline, dus het herordenen om deze stap over te slaan bij een
> wachtrij-vol-afwijzing is een aparte, grotere wijziging dan de scope van
> dit issue; dit werd hier bewust **niet** geïmplementeerd en is
> achtergelaten als vervolgstap voor het geval de CPU-besparing het
> herordeningsrisico waard is.

### Vangnet voor automatisch inschakelen van rate-limits & verbindingsbescherming (`rateLimitProtection`)

**Vangnet voor automatisch inschakelen** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, standaard `true`):
OmniRoute schakelt standaard automatisch rate-limit-wachtrijbescherming in voor alle actieve API-key-providerverbindingen (`getProviderCategory(provider) === "apikey"`). Dit zorgt ervoor dat inkomende verzoeken naar rate-gevoelige upstream API-keys in een wachtrij worden geplaatst en via Bottleneck worden afgeremd in plaats van uit te lopen op upstream 429-fouten. Het vangnet kan worden overschreven via de omgevingsvariabele `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` schakelt uit, `true`/`1`/`on` forceert aan), die voorrang heeft op de opgeslagen dashboardinstelling (**Settings → Resilience** / `PATCH /api/resilience`).

**Semantiek van per-verbinding `rateLimitProtection`:**
Per-verbinding rate-limit-bescherming wordt bijgehouden via het booleaanse veld `rateLimitProtection` op providerverbindingen (opgeslagen als `rate_limit_protection` in SQLite):

- **Expliciet aan (`rateLimitProtection === true`)**: Rate-limit-bescherming is expliciet ingeschakeld voor deze verbinding, ongeacht de providercategorie en ongeacht of het vangnet voor automatisch inschakelen is ingeschakeld.
- **Expliciet uit (`rateLimitProtection === false`)**: Schakelt expliciete bescherming uit, maar sluit een actieve API-key-verbinding **niet** uit van het globale vangnet voor automatisch inschakelen. In `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`) zijn `false` en `undefined` equivalent: alleen `rateLimitProtection === true` wordt behandeld als een expliciete overschrijving. Als `rateLimitProtection` `false` is (of niet ingesteld), voldoet een actieve API-key-verbinding nog steeds aan de auto-enable-voorwaarde en blijft deze rate-limit-beschermd.
- **Geen per-verbinding opt-out**: Een operator kan momenteel niet uitdrukken "deze ene actieve API-key-verbinding moet zonder rate-limit-wachtrijbescherming draaien" terwijl auto-enable voor anderen actief blijft. Om API-key-verbindingen volledig zonder rate-limit-wachtrijen te laten draaien, moet het vangnet globaal worden uitgeschakeld (`RATE_LIMIT_AUTO_ENABLE=false` of `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Ondersteunde schrijfpaden:**

- **`POST /api/rate-limits`**: Het ondersteunde beheer-schrijfpad om `rateLimitProtection` voor een verbinding om te zetten (`{ connectionId: string, enabled: boolean }`). Aanroepen met `enabled: true` schakelt expliciete bescherming in; aanroepen met `enabled: false` verwijdert expliciete bescherming (hoewel actieve API-key-verbindingen gedekt blijven onder het globale vangnet als auto-enable aan staat).
- **`PUT /api/providers/[id]`**: Accepteert of wijzigt `rateLimitProtection` bewust **niet** (#11278). Het bijwerken van metadata van providerverbindingen via `PUT /api/providers/[id]` zal nooit de opgeslagen rate-limit-beschermingsstatus wijzigen.

---

## 6. Watchdog voor langzame doorvoer (#9709)

De optionele `resilienceSettings.streamRecovery.throughputWatchdog` guard detecteert een stroomopwaartse stroom die nog steeds chunks verzendt, maar assistent-uitvoer produceert onder de geconfigureerde bruikbare uitvoersnelheid. Het onderscheidt zich bewust van de time-out bij inactiviteit: hartslagen en metagegevens resetten geen van beide timers en tellen niet mee als voortgang. Het onderscheidt zich ook van de deadline voor harde pogingen (#9153), die een absoluut veiligheidsplafond blijft, ongeacht de uitvoerkwaliteit.

De waakhond heeft een opwarmperiode nodig, gevolgd door een volledig rollend venster voordat hij kan afbreken. Het telt tekstdelta's van API uitvoergebeurtenissen voor chatvoltooiingen en reacties (een conservatieve UTF-8 byteproxy), negeert alleen-gebruiks- en lege gebeurtenissen en schort het oordeel op terwijl tool-call- of redeneringsgebeurtenissen aan de gang zijn. Het is standaard uitgeschakeld en kan worden ingeschakeld met `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (die env-waarde zaait alleen de standaard — een opgeslagen `resilienceSettings.streamRecovery.throughputWatchdog.enabled` boolean wint; zie de prioriteitsopmerking env-vs-dashboard bovenaan deze handleiding); het venster, de opwarming, de minimumsnelheid en de minimaal meetbare output worden begrensd door de normale normalisatielaag met veerkrachtinstellingen.

Indien ingeschakeld, wordt een watchdog-afbreking alleen toegepast op de actieve stroomopwaartse poging. Voordat er bytes zichtbaar zijn voor de client, kan het bestaande pad voor vroegtijdig herstel van hetzelfde account de poging opnieuw openen. Na commit wordt de stream nooit blindelings opnieuw afgespeeld; alleen het bestaande veilige midstream-voortzettingscontract kan een achtervoegsel hechten. De voltooiing blijft in één keer plaatsvinden, dus de gebruiksboekhouding en de vrijgave van de semafoor worden niet gedupliceerd.

---

## 7. Herformulering van de upstream-status (verkeerd aangegeven quotafouten)

**Domein:** één upstream gateway die tijdelijke quota-uitputting rapporteert met de verkeerde HTTP status.

**Doel:** corrigeer een misleidende status BEFORE classificatie, zodat downstream-consumenten (fallback-engine, combo-aggregatie, de klantgerichte reactie) de werkelijke, opnieuw te proberen aard van de fout zien.

Sommige gateways signaleren de uitputting TEMPORARY quota met een niet-opnieuw te proberen HTTP status. `agentrouter.org` retourneert `403` (soms `400`) met een Chinese body (`用户额度不足` / `额度不足`) in plaats van de standaard `429`. Klanten zoals Claude Code behandelen `403` als permanent en breken de sessie af, en zonder correctie zou de fallback-engine deze classificeren als `AUTH_ERROR` in plaats van een quota-gebeurtenis.

**Uitvoering:**

- Register + matcher: `open-sse/config/upstreamStatusRestatement.ts` — een lijst met regels per provider (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), gematcht via `applyStatusRestatement()`.
- Roep site aan: het `providerFailure:` blok in `open-sse/handlers/chatCore.ts` (rond regel 3654), direct nadat `parseUpstreamError()` een stroomopwaarts antwoord met een fout HTTP status (`!providerResponse.ok`) heeft geparseerd, en voordat er enige classificatie wordt uitgevoerd, zodat elke stroomafwaartse consument de gecorrigeerde status ziet. Fouten die zijn ingebed in een `200` SSE -stream volgen een afzonderlijk, later stream-parsing-pad en zijn dat ook** niet** vandaag gedekt door deze hook — een bekende beperking, nog niet nodig voor de misstatus van agentrouter (die naar voren komt als een fout HTTP status).
- Geschiktheid voor nieuwe pogingen: `429` bevindt zich in `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`), dus een opnieuw geformuleerde fout heeft een echt venster voor nieuwe pogingen in plaats van op te duiken als een dode `403`.
- De synthetische `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) is alleen wat het herhaalde antwoord vertelt** cliënt** ; het is niet zelf de interne cooldown/lockout duur — van de verbinding die afzonderlijk wordt bepaald door welk mechanisme dan ook daadwerkelijk de opnieuw geformuleerde fout afhandelt (de escalerende backoff van Connection Cooldown, §2, basis `3s` voor API-sleutelproviders; of Model Lockout, §3, voor providers met quota per model, zoals agentrouter). De router kan eerder in aanmerking komen voor een interne nieuwe poging dan de periode van de jaren 60 die hij aan de klant adverteert, — opzettelijke speelruimte, en geen bug.

Permanente fouten (agentrouter's `无权访问模型` — geen toegang tot dit model) zijn NEVER opnieuw geformuleerd: `excludeMarkers` spreekt zijn veto uit over de regel, zelfs als `textMarkers` hit, zodat de fout zijn oorspronkelijke status behoudt en niets deze voor altijd opnieuw probeert. De overeenkomende providerclassificatieregel (`agentrouter-model-access-denied` in `open-sse/config/providerErrorRules.ts`: `reason: "auth_error"`, `scope: "model"`, een door `6h` aangegeven basis cooldown) wordt geraadpleegd door `checkFallbackError` (`open-sse/services/accountFallback.ts`) _before_ de generieke apikey-categorie `FORBIDDEN` early-return, gated op `honorsRuleLockScope(provider)` (#10334 — momenteel agentrouter-exclusief via de `HONORS_RULE_LOCK_SCOPE_PROVIDERS` toelatingslijst in `providerErrorRules.ts`). De door de regel gedeclareerde afkoelperiode van 6 uur loopt door als `fallbackResult.baseCooldownMs`, maar voedt nog steeds het reeds bestaande vergrendelingspad per modelquota (`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`, ongewijzigd door #10334 behalve de afkoelbron): het wordt beperkt tot de `mlSettings.maxCooldownMs` van de operator (standaard `1_800_000ms` / 30min), net als elke andere modelvergrendeling, en de _persisted lockout-reden_ blijft de reeds bestaande hardgecodeerde `"forbidden"`, niet de `"auth_error"` — van de regel, alleen de duur van de cooldown wordt end-to-end gerespecteerd, niet de redenreeks. De verbinding zelf blijft actief; broers en zussen op dezelfde verbinding blijven onaangetast.

Opnieuw geformuleerde quotafouten (`额度不足`) bereiken een providerregel in productie (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope: "connection"`, geen aangegeven cooldown van zijn eigen — de geschaalde backoff-standaard van de persistentielaag is van toepassing). Sinds #10334 heeft `scope` op `ProviderErrorRuleMatch` IS end-to-end verbruikt, maar** alleen** voor providers op de `HONORS_RULE_LOCK_SCOPE_PROVIDERS` toelatingslijst (`providerErrorRules.ts` — vandaag alleen `"agentrouter"`, gated via `honorsRuleLockScope()`). Voor elke andere aanbieder blijft `scope` informatief, precies zoals voorheen #10334. `checkFallbackError` geeft het bereik van de overeenkomende regel weer als `fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()` (`src/sse/services/auth.ts`) is de gedeelde bewaker die bevestigt dat een `ruleScope` echt veilig kan worden geëerbiedigd als een verbindingsbreed, zelfherstellend signaal (scope `"connection"`, reden `quota_exhausted`, nooit `permanent`, nooit `creditsExhausted` — een verdediging tegen een toekomstige regel die scope `"connection"` koppelt aan een permanente accountstatus). Twee consumenten noemen het:

- **Vasthoudendheid** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): in plaats van in de passthrough-provider te vallen** per model** lockout branch (agentrouter is `passthroughModels: true` → `hasPerModelQuota()` retourneert `true`), het past a toe** tijdelijke afkoeling van de verbinding** — `testStatus: "unavailable"` + `rateLimitedUntil`, nooit een terminalstatus (`credits_exhausted`/`banned`/`expired`) —, zodat de verbinding zichzelf herstelt zodra de afkoelperiode is verstreken, in plaats van dat een handmatige reset van de inloggegevens vereist is. Overgeslagen voor verbindingen met `disableCooling: true` (#2997): deze opt-out slaat ook de blokkering per model over, zodat de verbinding routeerbaar blijft (zie "Opt-out voor koeling per verbinding" hieronder).
- **Combinatieroutering met hetzelfde verzoek** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): dezelfde bewaker markeert de verbinding met de `exhaustedConnections` -set in het geheugen, ingetoetst `${provider}:${connectionId}`. Hiermee wordt alleen een overblijvend SAME-REQUEST-doel overgeslagen dat zelf al die exacte `connectionId` draagt op zijn eigen doelobject (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` vóór de `exhaustedConnections` zoekopdracht) — een gewone combinatie van modellijsten, waarbij zusterdoelen zelf geen vastgezette `connectionId` dragen en één alleen per verzending wordt opgelost vanuit de `X-OmniRoute-Selected-Connection-Id` header van het antwoord, en nooit die sleutelmatch raakt. Voor dat veel voorkomende geval is de echte bescherming tegen een resterende leg die het zojuist uitgeputte account hergebruikt NOT this Set — het is de persistentielaag erboven (de `rateLimitedUntil` van de verbinding is nu in de toekomst) gecombineerd met dezelfde bewaker die `transientRateLimitedProviders` onderdrukt voor de mislukking (zie "Tweefasig ontwerp" en het codecommentaar op de `isAgentrouterConnectionQuotaScope` tak in `targetExhaustion.ts`): met die Set ongemarkeerd gelaten, `combo.ts`' `allowRateLimitedConnection` force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) treedt NOT in werking voor de resterende delen van de provider, dus `rateLimitedUntil` filter (`src/sse/services/auth.ts:1238`) van de referentieselectie wordt normaal gehonoreerd en een resterende tak kiest een andere, nog steeds in aanmerking komende agentrouter-verbinding of mislukt omdat er geen inloggegevens beschikbaar zijn. — het forceert niet zijn weg terug naar de verbinding waarvan deze tak zojuist is afgekoeld.

### Ontwerp in twee fasen: herformulering van de status en vervolgens classificatie

Statusherformulering (`upstreamStatusRestatement.ts`) en providerclassificatieregels (`open-sse/config/providerErrorRules.ts`, `providerRuleRegistry`) zijn afzonderlijke registers die zowel de provider-ID als tekstmarkeringen intoetsen, maar ze worden op verschillende plaatsen uitgevoerd en dienen verschillende doeleinden: herformulering herschrijft de HTTP status vroeg in `chatCore.ts`; classificatieregels kiezen de fallback `reason` en vergrendelen `scope` (`model` / `provider` / `connection`) binnen `checkFallbackError()` (`open-sse/services/accountFallback.ts`).

Classificatieregels zien alleen de volledige fout** tekst** (nodig om bodymarkers zoals `额度不足` te matchen) voor providers die op de `FULL_TEXT_RULE_PROVIDERS` toelatingslijst in `providerErrorRules.ts` staan. — momenteel alleen `"agentrouter"`. Voor elke ander** ingebouwde catalogus** provider, `checkFallbackError` geeft `getProviderErrorRuleMatch` alleen de gestructureerde fout (`{code, type}`), wat voldoende is voor header/status/code-based -regels, maar blind voor markeringen in de hoofdtekst. De helper `resolveRuleMatchBody()` voert deze selectie uit: volledige fouttekst voor providers die op de toelatingslijst staan, anders de gestructureerde fout. Het toevoegen van een** ingebouwd** provider naar `FULL_TEXT_RULE_PROVIDERS` is een expliciete opt-in- — per provider. Het bestaat zodat het standaardpad voor elke provider die niet op de lijst staat byte-voor-byte ongewijzigd blijft.

De `scope` (`model` / `provider` / `connection`) van een regel is een aparte opt-in van `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` laat het alleen zien als `fallbackResult.ruleScope`, en downstream-consumenten eren het alleen als iets anders dan een informatief label, voor providers op de `HONORS_RULE_LOCK_SCOPE_PROVIDERS` -toelatingslijst in hetzelfde bestand (via `honorsRuleLockScope()` — vandaag alleen `"agentrouter"`). Zie 'Herstelde quotafouten' hierboven voor wat een `scope: "connection"` match feitelijk doet zodra een provider op de toelatingslijst staat.

**#11104 — -operatorgedeclareerde regels omzeilen beide toelatingslijsten.** Een operator kan tijdens runtime een regel per provider declareren via `settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) zonder dit bestand te bewerken. Een operatorregel achter `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — toelatingslijsten plaatsen, bedoeld om de** standaard** Het gedrag van ingebouwde catalogusregels — zou het instellingenmechanisme inert maken voor elke provider, behalve degene die daar al zijn vermeld, aangezien het declareren van de regel al de expliciete opt-in van de operator is. `resolveRuleMatchBody()` en `honorsRuleLockScope()` controleren beide eerst `hasOperatorRuleForProvider()` : een provider met een operatorregel krijgt de onbewerkte fouttekst en laat de gedeclareerde `scope` honoreren, ongeacht of deze ook op een van beide toelatingslijsten voorkomt.

**Door de exploitant aangegeven regels** (`OperatorProviderErrorRule`): elke regel heeft een optionele `status` en een optionele `match` (een gewone, hoofdletterongevoelige subtekenreeks van de fouttekst, nooit een RegExp, dus deze kan ReDoS veroorzaken), en moet ten minste één van de twee instellen. Wanneer beide zijn ingesteld, worden ze EN-ed; een weggelaten veld komt overeen met alles, dus `{match: "insufficient_quota"}` komt overeen met elke status die die code draagt. De eerste matchingregel wint. `cooldownMs` accepteert maximaal 30 dagen; in totaal maximaal 50 regels.

**Alle standaardinstellingen** (`settings.providerErrorDefaults`, opt-in, ingesteld via `setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}` met `cooldownMs` van 1 minuut tot 30 dagen. Een standaardwaarde is alleen van toepassing als er geen operatorregel en geen ingebouwde catalogusregel overeenkomen, en alleen bij 402-, 403-, 408-, 429- en 5xx-fouten. Request-shape-fouten (400, 404, 409, 413, 422) en kale 401's behouden hun eigen afhandeling. Zonder expliciete `reason` komt de reden voort uit de status, op dezelfde manier als `classifyError` dat doet. Het declareren van een standaard telt als een operatorregel voor `hasOperatorRuleForProvider()`, dus de `scope` (standaard `"connection"`) wordt gerespecteerd. De effectieve cooldown van een standaard is de langste van de `cooldownMs` en de hint voor opnieuw proberen van de provider (`Retry-After`, `x-ratelimit-reset` of een reset-hint in de body, dezelfde hint die de engine respecteert als de verbindings-cooldown-instelling "gebruik upstream-hints voor opnieuw proberen" is ingeschakeld), dus een standaard kan een korte upstream-hint uitrekken, maar nooit een echte reset onderbreken. Een expliciete operatorregel behoudt de exacte `cooldownMs`. Noch een regel, noch een standaard omzeilt de verbindings-cooldown-bewakers in `markAccountUnavailable`: een actieve, langere cooldown wordt nooit verkort en een terminalstatus wordt nooit overschreven. De ingebouwde tekstdetectoren die eerder in `checkFallbackError` actief waren (tegoeden op, dagelijkse quota, account gedeactiveerd) hebben nog steeds voorrang voor hun eigen zinnen.

**Bekende kloof — `providerRuleRegistry` wordt nooit geraadpleegd voor HTTP 400.** De `BAD_REQUEST` -tak van `checkFallbackError` classificeert status 400 volledig via zijn eigen patroonarrays (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS`, enz. in `accountFallback.ts`) en keert terug voordat de `configuredRule`/`getProviderErrorRuleMatch` -tak erboven wordt bereikt. Een ingebouwde catalogusregel (of een operatorregel) met `status: 400` is syntactisch geldig maar zal nooit worden geactiveerd. Er is momenteel geen bestaande regel die gericht is op 400, dus niets in de productie wordt beïnvloed door — maar voor een toekomstige 400-regel moet eerst deze tak worden aangeraakt, wat een grotere verandering is dan het toevoegen van een regel (het herclassificeert 400 voor elke provider die al afhankelijk is van het patroon-array-gedrag) en valt buiten het bereik van een regeltoevoeging voor één provider.

### Er wordt een nieuwe gateway met onjuiste quota toegevoegd

1. Registreer één regelarray in `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`). Houd `textMarkers` provider-specifiek; gebruik nooit generieke Engelse uitdrukkingen die in botsing komen met `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Registreer eventueel classificatieregels in `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) om het juiste vergrendelingsbereik te kiezen (`connection` voor accountbrede quota, `model` voor fouten per model). Deze stap wordt alleen van kracht in de productie voor providers waarvan de regels de volledige fouttekst (body-markers) nodig hebben: voeg de provider-ID toe aan `FULL_TEXT_RULE_PROVIDERS` in hetzelfde bestand — anders geeft `checkFallbackError` de regel alleen de gestructureerde `{code, type}` fout door en zal een body-text-regel nooit overeenkomen met live verkeer. Regels die puur op `status`/`headers` overeenkomen (zoals Opencode's of Minimax's) hebben deze opt-in niet nodig. Als de regel `scope: "connection"` declareert en de bedoeling is een daadwerkelijke cooldown voor de hele verbinding plus combo-skip met hetzelfde verzoek (niet alleen een informatielabel), voeg dan de provider-ID toe aan `HONORS_RULE_LOCK_SCOPE_PROVIDERS` in hetzelfde bestand — dit is wat `isAgentrouterConnectionQuotaScope()` -style -verbruik in `markAccountUnavailable()` (`src/sse/services/auth.ts`) en `applyComboTargetExhaustion()` (`open-sse/services/combo/targetExhaustion.ts`); zonder dit stroomt `scope` nog steeds door `fallbackResult.ruleScope`, maar er gebeurt niets op.
3. Voeg eenheidstests toe die `tests/unit/upstream-status-restatement.test.ts` en `tests/unit/agentrouter-error-rules.test.ts` weerspiegelen (inclusief de niet-permanente / niet-creditsExhausted bewakers, en — als de provider de toelatingslijst — nodig heeft, retourneert een test die beweert dat `resolveRuleMatchBody()` alleen de volledige tekst voor die provider).

Er zijn geen wijzigingen aan `chatCore.ts`, `classifyError` of combo nodig.

#### Uitgangsslot (#10880)

Providers in `EGRESS_BUCKETED_LOCK_PROVIDERS` (opencode-familie) worden behandeld als IP-bucketed upstream (de opencode-vrije laag is IP-bucketed, niet account-bucketed — zie #9611): een status-429 -geclassificeerde `quota_exhausted`** of** `rate_limit_exceeded` koelt elke familieverbinding op de toelatingslijst af waarvan de laatst bekende uitgaande IP overeenkomt met die van de falende verbinding, voordat de rotatie ze kan proberen — waarbij N-1 gegarandeerd mislukte upstream-oproepen wordt vermeden (dezelfde vorm als #10460/#10525). `rate_limit_exceeded` is met opzet opgenomen: op het `markAccountUnavailable` pad komen de opencode-specifieke regels nooit overeen (geen headers/body overhandigd aan `checkFallbackError`, opencode niet in `FULL_TEXT_RULE_PROVIDERS`), dus een 429 waarvan de tekst de abonnementsquota-tekst bevat ("maandelijkse gebruikslimiet bereikt") wordt geclassificeerd als `quota_exhausted` door de quota-tekst fallback (`buildSubscriptionQuotaFallback`, `accountFallback.ts`; 1h cooldown) voordat de `status_429` regel ooit — wordt bereikt terwijl een quota-tekst-vrij 429 (plain rate limiting) classificeert via de `status_429` regel als `rate_limit_exceeded` en koelt de IP familie nog steeds af. Voor een provider die op de toelatingslijst staat, is een IP-bucketed-snelheidslimiet hetzelfde signaal als een uitgeput quotum. Eerlijke grenzen:

- **Beste inspanning** : het slot lost de laatst bekende `egress_ip` van de verbinding op van `proxy_logs` (24-uurs venster, synchroon, geen cache). Koude cache (uitgaande IP nooit onderzocht) of geen rij → De falende verbinding wordt nog steeds gekoeld door de branch (opgenomen zoals vandaag), alleen is er geen broer of zus vergrendeld.
- **Nooit terminaal** : de cooldown is een vernieuwend quotavenster (`testStatus: "unavailable"`); een permanente status wordt nooit afgeleid van een signaal op IP-niveau. `disableCooling` verbindingen slaan de branch volledig over.
- **Wijzigingen in de granulariteit vergrendelen voor de familie die op de toelatingslijst staat** : dit is een scopewijziging, niet alleen een optimalisatie van een broer of zus. opencode is een `passthroughModels` provider, dus vóór deze branch produceerde een 429 een lock-out per MODEL; het produceert nu een — verbindingsafkoelperiode, ook voor een operator die een enkele verbinding uitvoert zonder enige broer of zus. Dat is de granulariteit die de opencode-regeltabel al correct verklaart (`scope: "connection"`, `providerErrorRules.ts`), en tot nu toe nooit is gehonoreerd omdat opencode niet in `HONORS_RULE_LOCK_SCOPE_PROVIDERS` zit. De branch schrijft de cooldown + `backoffLevel` van de falende verbinding zelf, weerspiegelt de agentrouter-branch met verbindingsbereik, en retourneert — het blok per model en het generieke pad hieronder worden nooit bereikt.
- **Combinatie inbegrepen** : net als de agentrouter branch negeert de scope opzettelijk de `persistUnavailableState`/`isCombo` downgrade, een combo-caller is van toepassing op een 429. Een per-model lockout is geen zwakkere vorm van deze scope, het is de verkeerde eenheid: het zegt niets over de uitgeputte IP, dus de combo-rotatie zou één gegarandeerd mislukte oproep per broer of zus blijven branden.
- **Veiligheid van broers en zussen** : een broer of zus die al terminal is (banned/credits_exhausted) of zich al in een langere cooldown bevindt, wordt nooit overschreven.
- **Exclusieve toelatingslijst** : het verbreden van `EGRESS_BUCKETED_LOCK_PROVIDERS` is een expliciete beslissing van de eigenaar; geen generieke bedrading (patroon #10334/#10419). De broer/zus-query bindt diezelfde toelatingslijst in plaats van deze te herhalen als een SQL letterlijke waarde, zodat het verbreden ervan een wijziging van één regel blijft.
- **Uitgang IP rotatie, beide richtingen** : het opzoekvenster (24 uur) is veel breder dan de uitgaande IP-cache TTL (5 min), dus "laatst bekende IP" is geschiedenis, niet de huidige status. Als de proxy van een verbinding binnen het venster draait, kan de vergrendeling mogelijk optreden** missen** een werkelijk gedeelde IP (de opgenomen IP is de nieuwe, onuitgeputte) — en symmetrisch kan het** cool een broer of zus die sindsdien is weggedraaid** van de uitgeputte IP. Het tweede geval kost die broer of zus één afkoelperiode; beide zijn geaccepteerde uiterste inspanningslimieten van een op geschiedenis gebaseerde zoekopdracht.
- **Kosten** : twee begrensde scans van `proxy_logs` (venstergefilterd via `idx_pl_timestamp`), alleen op 429-frequentie. Geen nieuwe index (migratie 134 YAGNI). Gemeten op een DB -kopie voor echt verkeer van middelmatige grootte; een exemplaar met hoge doorvoer bevat proportioneel meer rijen in hetzelfde venster.

---

## Andere veerkrachtfuncties

- **22 routeringsstrategieën** (prioriteit, gewogen, round-robin, context-relay, eerst vullen, p2c, willekeurig, minst gebruikt, kostengeoptimaliseerd, reset-bewust, reset-venster, vervaldatum eerst, vrije ruimte, quota-gewogen, strikt willekeurig, auto, lkgp, context-geoptimaliseerd, cache-geoptimaliseerd, fusie, pijplijn, jev) — zie [AUTO-COMBO.md](../routing/AUTO-COMBO.md).
- **Reset-bewuste routering** (v3.8.0) — geeft prioriteit aan verbindingen op basis van de resettijd van de quota.
- **Verslechtering van de achtergrondmodus** — een Responses API-verzoek dat via Chat Completions gaat, verliest `background: true` en wordt synchroon voltooid, met een waarschuwing in het logboek. Providers die de Responses API direct gebruiken ondersteunen deze nog niet: zie [Probleemoplossing](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Dynamische gereedschapslimietdetectie** — trekt zich terug als de limieten voor het aantal gereedschappen worden bereikt.
- **Noodterugval** — gecontroleerd door `OMNIROUTE_EMERGENCY_FALLBACK`; operators kunnen dit overschrijven vanaf de pagina Functievlaggen zonder opnieuw op te starten. Combinatiedoelen en geautomatiseerde tests (de dashboardaccounttest, de gecombineerde livetest, beoordelingen) nemen dit nooit aan, dus een test rapporteert de eigen fout van het geteste account.

---

## Wanneer OmniRoute zelf onbereikbaar is

De stroomonderbreker van de provider, het afkoelen van de verbinding en het blokkeren van het model lopen allemaal binnen de gateway. Als de client de gateway niet kan bereiken, krijgt hij een verbindingsfout. OmniRoute kan dat falen niet onderscheppen. De client beslist of hij het opnieuw probeert en welk bericht wordt weergegeven.

OmniRoute faalt snel en levert geen automatische terugval aan de clientzijde. Als u verzoeken rechtstreeks naar een provider verzendt terwijl de gateway niet beschikbaar is, worden budgetten, belangrijke beleidsregels, vangrails en verzoeklogboeken overgeslagen en wordt de rekening van de eigen provider van de gebruiker zonder voorafgaande kennisgeving in rekening gebracht. Om een client zonder OmniRoute te gebruiken, schakel je deze expliciet om:

- `omniroute config disconnect claude` (of `codex`) verwijst de klant terug naar zijn eigen provider. Het werkt met de gateway gestopt: het bewerkt alleen het configuratiebestand van de klant en hergebruikt de back-ups in `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (of `codex`) verwijst de client terug naar OmniRoute met de instellingen die zijn opgeslagen terwijl deze was verbonden.

- `GET /api/health` controleert de levendigheid zonder authenticatie.
- `GET /api/health/ping` controleert de gereedheid, inclusief of de database reageert.
- `GET /api/monitoring/health` geeft geauthenticeerde bellers een dieper gezondheidsoverzicht.
- `omniroute launch <tool>` onderzoekt `/api/monitoring/health` voordat de client wordt gestart. Het kan automatisch een lokale gateway starten. Bij `--no-start` resulteert een onbereikbare gateway in `GatewayUnreachable` en exitcode `69`.

Om de verbinding tussen een client en OmniRoute te verbreken, volgt u [Clientconfiguratie terugzetten](../guides/UNINSTALL.md#revert-client-configuration).

---

## Foutopsporing

- Weighted-combo antwoordt `503 all_targets_cooling_down` (`Retry-After` ingesteld, `diagnostics.excluded` toont elk doel met `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → de pool is geconfigureerd en verbonden, elk doel is simpelweg uitgesloten door een resilientie-timer; de waarschuwing `[COMBO] Weighted selection: every target excluded before dispatch — …` noemt de redenen en de resterende seconden. Een `404 no_executable_targets` van dezelfde combo betekent dat er geen resilientie-timer in het spel was (niets om uit te voeren, of elk account faalde de beschikbaarheidstest). Gebouwd in `open-sse/services/combo/pinRecovery.ts` op basis van de uitsluitingen die in `targetResolution.ts` worden verzameld.
- Alle sleutels voor een provider overgeslagen → controleer zowel de circuitbreaker-status ALS de `rateLimitedUntil`/`testStatus` van elke verbinding.
- Provider permanent uitgesloten na het resetvenster → code die de ruwe `state` leest in plaats van `getStatus()`/`canExecute()`.
- Eén sleutel faalt, anderen zouden moeten werken → geef de voorkeur aan connection-cooldown boven de circuitbreaker.
- Slechts één model faalt → geef de voorkeur aan model-lockout boven connection-cooldown.
- Status zou zichzelf moeten herstellen maar doet dat niet → controleer op een toekomstige timestamp plus een leespad dat verlopen status ververst. Permanente statussen vereisen handmatige wijzigingen.

---

## Bevestigde onbeschikbaarheid van het model

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` is standaard uitgeschakeld en kan worden ingeschakeld zonder opnieuw op te starten. Het is van toepassing op persistente OpenAI -verbindingen met één sleutel en compatibele verbindingen met een verifieerbaar upstream chat-voltooiingen of Responses-eindpunt. Een expliciete HTTP 404 moet het exacte model identificeren dat naar de upstream wordt verzonden. Twee onafhankelijke verzoeken binnen 24 uur bevestigen de afwezigheid van die verbinding, revisie, eindpunt en model. De bevestiging vervalt 30 dagen na de tweede waarneming. Een succesvol antwoord dat voor hetzelfde bereik wordt geaccepteerd, maakt het leeg, en wijzigingen in de referenties of het eindpunt geven de bijgewerkte verbinding een nieuwe revisie. Sondes kunnen het model nog steeds controleren en hun mislukkingen dragen niet bij aan de bevestiging.

Routing slaat bevestigde doelen over en kan nog steeds een ander verbindings- of combodoel selecteren. Als er geen doel in aanmerking komt vanwege bevestigde afwezigheid, retourneert directe chat `404 model_not_found`. Het verstrijken levert nooit een klantgerichte `Retry-After` op. Cataloguszichtbaarheid en gewone cooldowns worden afzonderlijk beheerd.

<a id="runtime-state--agent-quick-reference"></a>

## Snelle referentie van — agent voor runtimestatus

> Letterlijk verplaatst van `AGENTS.md` → "Resilience Runtime State" (PR #12743) zodat de agentgids onder het contextbudget van 40k blijft. Het is het verkorte, naar de agent gerichte beeld van de bovenstaande secties; de genummerde secties blijven de volledige referentie.

OmniRoute heeft drie gerelateerde maar verschillende mechanismen voor tijdelijke mislukkingen. Houd hun bereik gescheiden bij het opsporen van fouten in het routeringsgedrag. Zie het [drielaagsveerkrachtdiagram](../diagrams/exported/resilience-3layers.svg) (bron: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) voor een overzichtskaart.

### Leverancier van stroomonderbreker

**Domein** : hele provider, bijvoorbeeld `glm`, `openai`, `anthropic`.

**Doel** : stop met het sturen van verkeer naar een provider die herhaaldelijk faalt op upstream/service niveau, zodat één ongezonde provider niet elk verzoek vertraagt.

**Uitvoering** :

- Kernklasse: `src/shared/utils/circuitBreaker.ts`
- Chat gate/execution -bedrading: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Runtimestatus API: `src/app/api/monitoring/health/route.ts`
- Gedeelde wikkels: `open-sse/services/accountFallback.ts`
- Tabel met persistente toestanden: `domain_circuit_breakers`

**Staten** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: normaal verkeer is toegestaan.
- `DEGRADED`: vroegtijdige waarschuwingsband — storingen overschreden de degradatiedrempel, maar nog niet de onderbrekerdrempel; het verkeer stroomt nog steeds, dashboards tonen de waarschuwing. Een geldige verbindingstest of een stil venster zonder nieuwe fout retourneert het naar `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` heeft het venster).
- `OPEN`: provider is tijdelijk geblokkeerd; bellers krijgen een provider-circuit-open antwoord of combo-routering springt naar een ander doel.
- `HALF_OPEN`: time-out voor resetten is verstreken; een sondeverzoek toestaan. Succes sluit de breker, mislukking opent hem weer.

**Standaardinstellingen** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, geconsumeerd via `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` in `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` in `src/sse/handlers/chatHelpers.ts`). De onderbreker voor de hele provider draait op `circuitBreakerThreshold` / `circuitBreakerReset`:

| Profiel     | degradeert bij | opent om (`circuitBreakerThreshold`) | resetten (`circuitBreakerReset`) |
| ----------- | -------------: | -----------------------------------: | -------------------------------: |
| OAuth       |            `5` |                                  `8` |                            `60s` |
| API sleutel |            `7` |                                 `12` |                            `30s` |

Er bestaat ook een `local` profiel (`2` mislukkingen / `15s`) in `PROVIDER_PROFILES`, maar het is niet aangesloten op de onderbreker: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) accepteert alleen `oauth` of `apikey`, en `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) retourneert een van die twee (niet-geregistreerde providers krijgen `apikey`).

`PROVIDER_PROFILES` definieert ook `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) en `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, waarbij de lokale waarden inert zijn om dezelfde reden als hierboven: deze voeden de** raampoort van de opt-in wereldwijde Provider Cooldown** (`PROVIDER_COOLDOWN_ENABLED`, standaard uit) — een vermelding op providerniveau in `open-sse/services/providerCooldownTracker.ts` telt alleen als koeling na `providerFailureThreshold` fouten binnen `providerFailureWindowMs` en koelt vervolgens af voor `providerCooldownMs`. Ze zijn NOT de drempelwaarden van de live-breker — stemmen ze niet af op het verwachten van brekergedrag. Elke standaard kan worden overschreven via de `OMNIROUTE_PROVIDER_BREAKER_*` en `OMNIROUTE_CIRCUIT_BREAKER_*` env vars; de runtime-nauwkeurige referentietabel bevindt zich in `docs/architecture/RESILIENCE_GUIDE.md`.

Alleen foutstatussen op providerniveau mogen de provideronderbreker activeren:

```ts
(408, 500, 502, 503, 504);
```

Schakel de onderbreker van de hele provider niet uit voor normale account/key/model fouten, zoals de meeste `401`, `403` of `429` gevallen. Deze behoren meestal tot het afkoelen van de verbinding of het blokkeren van modellen. Een generieke API-sleutelprovider `403` moet herstelbaar zijn, tenzij deze wordt geclassificeerd als een terminal provider/account fout.

De breker maakt gebruik van lui herstel, geen achtergrondtimer. Wanneer `OPEN` verloopt, vernieuwen leesbewerkingen zoals `getStatus()`, `canExecute()` en `getRetryAfterMs()` de status naar `HALF_OPEN`, zodat dashboards en combo-kandidaatbouwers een verlopen provider niet voor altijd blijven uitsluiten.

### Verbinding afkoelen

**Domein** : één aanbieder connection/account/key.

**Doel** : sla tijdelijk één slechte key/account over terwijl andere verbindingen voor dezelfde provider verzoeken kunnen blijven afhandelen.

**Uitvoering** :

- Write/update pad: `src/sse/services/auth.ts::markAccountUnavailable()`
- Rekening selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Cooldownberekening: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Instellingen: `src/lib/resilience/settings.ts`

Belangrijke velden bij providerverbindingen:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Tijdens accountselectie wordt een verbinding overgeslagen terwijl:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Cooldowns zijn ook lui: als `rateLimitedUntil` in het verleden ligt, komt de verbinding weer in aanmerking. Bij succesvol gebruik wist `clearAccountError()` `testStatus`, `rateLimitedUntil`, foutvelden en `backoffLevel`.

Standaard afkoelgedrag van de verbinding:

- OAuth basis cooldown: `5s`.
- Afkoelperiode van API-sleutelbasis: `3s`.
- API-sleutel `429` zou de voorkeur moeten geven aan hints voor opnieuw proberen (`Retry-After`, reset headers of parseerbare reset-tekst) indien beschikbaar.
- Herhaalde herstelbare fouten maken gebruik van exponentiële uitstel:

```ts
baseCooldownMs * 2 ** failureIndex;
```

De anti-donderende kudde-bewaker voorkomt dat gelijktijdige storingen op dezelfde verbinding de cooldown herhaaldelijk verlengen of `backoffLevel` dubbel verhogen.

Terminalstatussen zijn geen cooldowns. `banned`, `expired` (die pas terminal wordt na N begrensde nieuwe pogingen via `EXPIRED_RETRY_MAX`), en `credits_exhausted` zijn bedoeld om onbeschikbaar te blijven totdat credentials/settings verandert of een operator ze opnieuw instelt. Overschrijf terminalstatussen niet met een tijdelijke afkoelstatus.

### Modelvergrendeling

**Domein** : provider + -verbinding + model.

**Doel** : vermijd het uitschakelen van een hele verbinding wanneer slechts één model niet beschikbaar is of een quotumbeperking heeft voor die verbinding.

Voorbeelden:

- Quotumaanbieders per model retourneren `429`.
- Lokale providers retourneren `404` voor één ontbrekend model.
- Providerspecifieke mode/model -machtigingsfouten, zoals geselecteerde Grok modi.

Modelvergrendeling leeft in `open-sse/services/accountFallback.ts` en zorgt ervoor dat dezelfde verbinding andere modellen kan blijven bedienen.

### Begeleiding bij het opsporen van fouten

- Als alle sleutels voor een provider worden overgeslagen, inspecteer dan zowel de status van de provideronderbreker als `rateLimitedUntil`/`testStatus` van elke verbinding.
- Als een provider na het resetvenster permanent uitgesloten lijkt, controleer dan of de code raw `state` leest in plaats van `getStatus()`/`canExecute()` te gebruiken.
- Als één providersleutel mislukt, maar andere wel zouden moeten werken, geeft u de voorkeur aan het afkoelen van de verbinding boven het verbreken van de provider.
- Als slechts één model faalt, geeft u de voorkeur aan modelvergrendeling boven het afkoelen van de verbinding.
- Als een status zichzelf moet herstellen, moet deze een toekomstige timestamp/reset time-out hebben en een leespad dat de verlopen status vernieuwt. Voor permanente statussen zijn handmatige referentie- of configuratiewijzigingen vereist.

---

## TLS-fingerprinting & stealth

Providerspecifieke stealth (JA3/JA4, CCH, obfuscatie) is apart gedocumenteerd — zie `docs/security/STEALTH_GUIDE.md` (git; niet meegecompileerd in `/docs`).

---

## Veerkrachttests (fase 8 · blok C)

Naast unittesten voor de veerkrachtlogica oefenen drie tests de runtime onder
echte stress- en faalomstandigheden (allemaal integratie/nightly — geen ervan blokkeert PR's):

| Test        | Wat                                                                                                                                                                                    | Uitvoeren                                |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos       | Fake-upstream-node injecteert echte latency/reset/timeout/503; valideert dat de circuit breaker opent/herstelt en dat `checkFallbackError` 503 classificeert als herstelbare fallback. | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | ~500 streams per `createSSEStream` onder `--expose-gc`; faalt als de heap de bovengrens overschrijdt (OOM-beveiliging #3069).                                                          | `npm run test:heap`                      |
| k6 soak     | Aanhoudende belasting op `/api/monitoring/health`; p95-/foutdrempels.                                                                                                                  | `k6 run tests/load/k6-soak.js` (nightly) |

Georkestreerd door `.github/workflows/nightly-resilience.yml` (cron + dispatch). In de
standaard `test:integration` slaan chaos en heap zichzelf over (zonder `RUN_CHAOS_INT`/`--expose-gc`).

---

## Zie ook

- [Architectuurhandleiding](./ARCHITECTURE.md) — Systeemarchitectuur en interne werking
- [Gebruikershandleiding](../guides/USER_GUIDE.md) — Providers, combo's, CLI-integratie
- [Auto-Combo-engine](../routing/AUTO-COMBO.md) — 16-factor-scoring, moduspakketten
