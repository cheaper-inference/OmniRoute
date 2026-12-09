# Resilience Guide (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute har tre distinkta men relaterade motståndsmekanismer. Var och en har olika omfattning och syfte. Håll dem åtskilda när du felsöker routingbeteende.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Källa: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

> **Env-vs-dashboard-företräde för resilience-växlingar.** Opt-in resilience växlar seeded från miljön — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — tillhandahåller endast _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). En boolean kvarstod i `resilienceSettings` (Dashboard →** Inställningar → Resilience** / `PATCH /api/resilience`, lagrad i `key_value`) vinner över env-värdet: normalisering (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) behåller den lagrade boolean när en sådan existerar. Att ställa in en sådan env var till `true` på en distribution där instrumentpanelen redan har sparat `false` ändrar därför ingenting — vänd reglaget in** Inställningar → Resilience** (eller rensa det lagrade fältet) istället.

## 1. Leverantörs strömbrytare

**Omfattning:** hela leverantören (t.ex. `glm`, `openai`, `anthropic`).

**Ändamål:** sluta skicka trafik till en leverantör som upprepade gånger misslyckas på upstream/service nivån.

**Genomförande:**

- Kärnklass: `src/shared/utils/circuitBreaker.ts`
- Kabeldragning: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Status API: `GET /api/monitoring/health`
- Återställ API: `POST /api/resilience/reset`
- Omslag: `open-sse/services/accountFallback.ts`
- DB tabell: `domain_circuit_breakers`

**Stater:**

- `CLOSED` — normal trafik tillåten
- `DEGRADED` — -trafik fortfarande tillåten, men förhöjda leverantörsfel spåras; återgår till `CLOSED` vid tillräckligt många framgångar, vid ett giltigt anslutningstest, eller efter den längsta `OPEN` hållningen för den senaste feltypen (dess `cooldownByKind` värde, annars `resetTimeout`, × `maxBackoffMultiplier`, minst en nedkylning) utan ett nytt fel
- `OPEN` — leverantör tillfälligt blockerad; combo routing hoppar över det
- `HALF_OPEN` — timeout för återställning har förflutit; sondbegäran tillåts

**Konfigurerbara standardvärden (`open-sse/config/constants.ts`, exponerad i Dashboard → Settings → Resilience):**

| Klass      | Degraderas kl   | Öppnar kl        | Återställ timeout |
| ---------- | --------------- | ---------------- | ----------------- |
| OAuth      | 5 misslyckanden | 8 misslyckanden  | 60-tal            |
| API-nyckel | 7 misslyckanden | 12 misslyckanden | 30-talet          |

`degradationThreshold` styr när en leverantör anger `DEGRADED`; `failureThreshold` styr när den öppnas och hoppas över. `PROVIDER_PROFILES.local` (2 misslyckanden / 15s) definieras i `open-sse/config/constants.ts` men** inte ansluten än** : `getProviderCategory()` returnerar endast `oauth` eller `apikey`, så lokala leverantörer använder OAuth eller API-nyckelprofilen.

**Resekoder:** endast statuser på leverantörsnivå `[408, 500, 502, 503, 504]`. Gör NOT trip för fel på kontonivå (de flesta 401/403/429 — som tillhör nedkylning eller lockout).

**Lat återhämtning:** när `OPEN` löper ut uppdateras `getStatus()`, `canExecute()`, `getRetryAfterMs()` till `HALF_OPEN`. Samma läser (och nästa misslyckande) förfaller en inaktuell `DEGRADED` tillbaka till `CLOSED`. Ingen bakgrundstimer behövs.

---

### Opt-in global Provider Cooldown (fönsterport)

En fjärde,** opt-in** lager (`PROVIDER_COOLDOWN_ENABLED`, standard** av** ) behåller ett korsförfrågningsminne av misslyckade leverantörer i `open-sse/services/providerCooldownTracker.ts`, konsulterat av kombinationsmålsupplösning så att på varandra följande kombinationsförfrågningar slutar att gå tillbaka till en leverantör som just misslyckats. Inlägg på leverantörsnivå hedrar `PROVIDER_PROFILES` window gate:

| Profil     | resor efter (`providerFailureThreshold`) | inuti (`providerFailureWindowMs`) | kyler för (`providerCooldownMs`) |
| ---------- | ---------------------------------------: | --------------------------------: | -------------------------------: |
| OAuth      |                                     `10` |                           `15min` |                           `5min` |
| API nyckel |                                     `15` |                           `30min` |                          `10min` |

Under tröskeln är leverantören** inte** anses kyla; en framgång rensar fönstret. Poster på anslutningsnivå (`provider:connectionId`) behåller den exponentiella `minRetryCooldownMs → maxRetryCooldownMs` backoff istället. Åsidosättanden: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Regressionsskydd: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Anslutning Nedkylning

**Omfattning:** enda leverantör connection/account/key.

**Ändamål:** hoppa över en dålig nyckel medan andra anslutningar för samma leverantör fortsätter att fungera.

**Genomförande:**

- Markera otillgängligt: `src/sse/services/auth.ts::markAccountUnavailable()`
- Urval: `getProviderCredentials*` i samma fil
- Nedkylningsberäkn.: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Inställningar: `src/lib/resilience/settings.ts`

**Fält per anslutning:**

- `rateLimitedUntil` — tidsstämpel tills nedkylningen löper ut
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — exponentiell backoff-räknare

**Standardnedkylningar:**

- OAuth bas: 5s
- API-nyckelbas: 3s
- API-nyckel 429: föredrar uppströms `Retry-After`/reset headers/parseable återställningstext
- Backoff: `baseCooldownMs * 2 ** failureIndex`

**Fördröjning för ett nytt försök per leverantör.** Leverantörens detaljsida har en** Försök fördröjning igen** välj (Auto, 15s upp till 1h). Den sparar `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, genom `PATCH /api/resilience`). När ett hastighetsgränsfel inte ger någon uppströms-försökstips, ersätter det värdet den skalade backoffen för leverantören och återställer `backoffLevel` till 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Företräde för ett hastighetsbegränsat fel, högst först: uppströms återförsökstips, sedan per anslutning `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, sedan fördröjningen för återförsök per leverantör, sedan env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, sedan den skalade backoffen. Auto tar bort fältet. Det påverkar bara skälet till gränsen, aldrig terminaltillstånd.

**Internt `Retry-After` tak per leverantör.** En valfri `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (heltal, 1–2592000, `PATCH /api/resilience`, tom som standard) begränsar en intern NEW väntning som kommer från uppströms `Retry-After` huvudet: connection/model nedkylningen i `checkFallbackError()`, den interna väntan som läses av strömmande och icke-strömmande felvägar (`internalRetryAfterMs`), pausen för nyckelhälsa och nedkylningen av Codex. Det löser sig till den effektiva profilen som `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Regler:

- Endast väntar som skapats efter att inställningen har sparats är begränsade; cooldowns som redan lagrats upphör att gälla vid sin ursprungliga tidpunkt.
- Med taket inställt läses `Retry-After` strikt: positiva hela sekunder eller ett framtida HTTP datum. `60junk`, `-1`, `0`, `1.5` och utgångsdatum kasseras, och en giltig `X-RateLimit-Reset` gäller då fortfarande med sin ursprungliga varaktighet (den är aldrig begränsad).
- Explicita regelnedkylningar, de dagliga (TPD), vecko- och sessionskvotvägarna, body/`RetryInfo` -tips och den syntetiska gateway-omställningen håller sina egna deadlines.
- `Retry-After` som skickas tillbaka till klienter begränsas inte av den här inställningen, med eller utan ett värde, i både strömmande och icke-strömmande fel: den förblir som uppströms skickade den, endast med förbehåll för `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- En leverantör utan värde behåller det tidigare beteendet exakt. Det finns ingen funktionsflagga.

**Anti-dundrande flockvakt:** förhindrar samtidiga fel från att förlänga nedkylningen eller dubbelinkrementera `backoffLevel`.

**Concurrency-limit 429:or klättrar inte uppför backoff-stegen.** En `429` vars kropp rapporterar en samtidighetsgräns ("för många samtidiga förfrågningar", "samtidsgräns", "gräns för parallell begäran", GLM `并发数过高`) betyder att kontot är friskt men upptaget. `checkFallbackError()` returnerar anledning `concurrency_limited`: misslyckas över till nästa anslutning nu, kyl den här för en fast `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) eller uppströms-försökstipset, håll `backoffLevel` oförändrad och ställ in `skipProviderBreaker`. Ett uttryckligt kvotorgan vinner fortfarande, så ett organ som också matchar ett kvotmönster förblir en kvotdom. Detektion: `looksLikeConcurrencyLimit()` i `src/shared/utils/classify429.ts`; dom: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (brytarens `FailureKind`) är oförändrad och läser fortfarande `rate_limit` för dessa kroppar.

**Streama innehållsstånd kyler inte kontot.** När content-stall watchdog (`open-sse/utils/streamHandler.ts`) ger upp på en stream som inte skickade någon modellutdata i tid, registrerar `markAccountUnavailable()` felet på anslutningen men ställer ingen nedkylning: stallen tillhör den begäran, oftast en lång resonemangsväng utan utdata ännu. Operatörer kan välja tillbaka med `resilienceSettings.streamStallCooldown.enabled` (standard `false`).

**Opt-in latenssignal för val av `p2c` konto.** Varje skickat försök registrerar dess tid-till-första-byte och resultat per anslutning (och per anslutning + -modell) i ett rullande fönster i minnet: de senaste 20 proven inom 15 minuter (`open-sse/services/connectionLatencyTracker.ts`, inspelad från `safeLogEvents()` i `src/sse/handlers/chatHelpers.ts`). När `resilienceSettings.p2cLatency.weight` är över `0` (intervall 0-20, standard `0` = av), summerar `compareP2CConnections()` i `src/sse/services/auth.ts` till `weight` poäng för varje kandidat i paret. Hälften av det kommer från latens som ett förhållande till den snabbare kandidaten (dubbelt så långsam tar hela hälften) och hälften från den rullande felfrekvensen. Termen gäller endast när båda kandidaterna har minst 3 prover, så nya konton straffas inte, och dess tak förblir under de kvotblockerade och kvoterade påföljderna. Den lägger inte till någon egen krets: konton som misslyckas hanteras fortfarande av nedkylnings-, lockout- och breaker-lagren. Ställ in den med `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`.

**Resoneringsramar startar om budgeten för innehållsstall.** En resonemangsmodell kan tänka i minuter innan dess första synliga token: Claude strömmar `thinking_delta` ramar vars tanketext kan vara tom, och Responses API strömmar det ena resonemangsobjektet efter det andra. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) känner igen dessa ramar och vakthunden startar om sin budget på var och en istället för att avbryta turnen. De är fortfarande inte modellutgångar, så en sväng som slutar med enbart resonemang rapporteras fortfarande som tom, och en sväng som stoppar resonemang och bara skickar hjärtslag snubblar fortfarande vakthunden.

Kiro binära `reasoningContentEvent` ramar med en icke-tom signatur bevarar denna resonemangsaktivitet genom executorn som ett tomt `reasoning_content` delta. Signaturen vidarebefordras inte. Metadata, ofullständiga ramar och tomma signaturer startar inte om innehållsbudgeten; den oberoende timeouten för aktiv ström och klientavstängning gäller fortfarande (`open-sse/executors/kiro/reasoning.ts`).

**Terminaltillstånd (NOT nedkylningar):**

- `banned` — ställs in av banned-keyword / account-ban upptäckt (se [BAN_DETECTION](../security/BAN_DETECTION.md) ). Uppströms avslag per begäran (`request_rejected`, t.ex. Anthropic OAuth 403 "Request not allowed") ställer aldrig in det: de räknas per anslutning och modell och tar den modellen ur rotation med en växande nedkylning som är begränsad till `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h), eller kyler anslutningen när ingen modell är känd — `open-sse/services/requestRejectedStreak.ts`
- `expired` (övergår till terminal efter begränsade försök — `EXPIRED_RETRY_MAX = 3` med exponentiell backoff — så att övergående OAuth fel kan självläka innan kontot avaktiveras permanent)
- `credits_exhausted`

Dessa kvarstår tills autentiseringsuppgifterna ändras eller en operatör återställer dem. Skriv inte över terminaltillstånd med transient nedkylningstillstånd.

**Lat återhämtning:** när `rateLimitedUntil` är förbi blir anslutningen berättigad igen. Vid framgångsrik användning rensar `clearAccountError()` alla felfält.

### Claude OAuth användningsvägg: körfält med lägre prioritet + -återställning av sessionsgräns

**Omfattning:** en anslutning för Claude -abonnemang (OAuth). Båda funktionerna är** opt-in per anslutning** (Redigera anslutning → Claude avsnitt → `lowPriorityMode` / `autoLimitReset` i `providerSpecificData`, båda standard av) och spegla Claude Codes `/low-priority` och `/limit-reset` kommandon (trådkontrakt hämtat från Claude Code 2.1.263).

**Genomförande:**

- Tillståndsmaskin + svarsklassificering: `open-sse/services/claudeLowPriority.ts`
- Återställ status/claim klienten: `open-sse/services/claudeLimitReset.ts`
- Executor hook (header injection + samma konto igen): `open-sse/executors/base.ts::execute()`
- Opt-in persistens: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Utlösare:** 5-timmars användningsväggen — a `429` vars rubriker bär `anthropic-ratelimit-unified-status: rejected` och, när kontot är kvalificerat, `anthropic-ratelimit-unified-slow-offer: treatment`. Ingenting skickas före den första väggen 429; en skur 429 utan enhetliga rubriker går genom den normala nedkylningsvägen.

**Lägre prioritet körfält** (`lowPriorityMode`):

- På väggen 429 accepterar testamentsexekutor erbjudandet och omedelbart försöker igen** samma** konto med `anthropic-usage-limit: slow`; banan förblir aktiv tills den aviserade `anthropic-ratelimit-unified-reset` (+ 60s grace) och varje begäran i det fönstret bär rubriken. Den avlyssnade 429:an når aldrig `handleChatCore`, så anslutningen är det** inte** sätts i cooldown och roteras inte bort.
- `anthropic-ratelimit-unified-slow-status` på senare svar: `active` / `not_needed` behåll körfältet; `slot_busy` (429) eller en `529` vänta serverns `anthropic-ratelimit-unified-slow-retry-after` (standard 20s, clamp 5–600s, ± 30% jitter) och försök igen, begränsat av `anthropic-ratelimit-unified-slow-max-wait` (standard 20 min, clamp 1 min–6 h) — förbi att banan slutar och en 10-minuters avkylningsblockering. Väntetiden begränsas dessutom av vad som är kvar av begärans egen uppströms-start timeout (`resolveFetchStartTimeout`, 10 min som standard) minus en 5 s marginal: utan det taket skulle 20-minuters standard max-wait överleva begäran och sömnen skulle avbrytas mitt i väntan, och få en `TimeoutError` i stället för den graciösa `max_wait` + avsvalkningen.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, en 5h-window rollover, eller `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (som slutar det som `extra_usage` på valfri status, eftersom betald överskott nu täcker väggen) avslutar banan; svaret går sedan till den normala nedkylningsvägen. `budget_exhausted` kommer ihåg tills den aviserade budgetåterställningen (≤ 8 dagar).
- Väggkontrollen körs efter exekutorns egna 400-drivna intra-försök-försök (sammanhangsredigering, thinking/effort klämmor, param auto-learn), så en vägg 429 som bara ytor på ett av dessa försök fortfarande fångas upp istället för att nå nedkylningsvägen.
- Tillståndet är i minnet per anslutning (en omstart kostar en extra vägg 429 att återacceptera).

**Återställning av sessionsgräns** (`autoLimitReset`, försökt före körfältet när båda är på):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` block; när `arm: "reset"` och `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` med `{ "program": "juniper_tide" }` (organisation UUID från `providerSpecificData.organizationUUID`, bootstrap fallback).
- `result: reset|not_limited` → begäran görs om i full hastighet (ingen långsam rubrik). `already_used` / `not_offered` memoise `next_available_at` (standard en vecka); eventuella fel backar efter 15 minuter. Återställningen sker en gång i veckan och räknas fortfarande mot veckogränsen.

Regressionsskydd: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Tillämpa bankåterställningar automatiskt

**Omfattning:** Codex och Claude -prenumerationsanslutningar (OAuth).** Välj att delta** : `bankedResetAutoApply` inställningen är avstängd och i `dry-run` läge som standard (Settings → AI → Auto-apply banked resets).

**Ändamål:** spendera bankåterställningar på egen hand när ett konto träffar en användningsvägg, istället för att vänta på att en operatör ska trycka på "Lös in" på sidan Leverantörsgränser.

| Kredittyp (`creditTypes`) | Vad är inlöst                                      | Där det går                                        |
| ------------------------- | -------------------------------------------------- | -------------------------------------------------- |
| `codexCredits`            | Codex återställ krediter                           | bakgrundsjobb, var 60:e s                          |
| `claudeCredits`           | Claude -anslag (`GRANT` krediter)                  | bakgrundsjobb, var 60:e s                          |
| `claudeSessionReset`      | Claude veckovis session-gräns återställning (ovan) | sökväg, genom samma policy som växlingen per konto |

**Genomförande:**

- Rent beslut (en regeluppsättning för båda vägarna): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Bakgrundsjobb: `src/lib/services/bankedResetAutoApply.ts` (startade i `src/instrumentation-node.ts`)
- Claude request-path gate: `src/lib/usage/claudeSessionResetPolicy.ts`, registrerad genom `setClaudeLimitResetPolicy()` i `open-sse/services/claudeLimitReset.ts`
- Historia, kepsar och webhook: `src/lib/usage/bankedResetAudit.ts`
- Historik API: `GET /api/settings/banked-reset-auto/history?limit=50` (hanteringsaut.)

**Beslutsordning** (den första felaktiga regeln är den registrerade orsaken):

1. Funktion av, kredittyp av eller konto utanför räckvidd (`accountScope` `all` / `selected` plus `connections` -kartan per konto).
2. Utanför det valfria UTC schemat (`startHourUtc` > `endHourUtc` passerar midnatt).
3. Caps under de senaste 24 timmarna: `maxPerAccountPerDay` (1), `maxPerDay` (3) och `minSpacingMinutes` (30) mellan två valfria inlösen.
4. Utlösare: ett murat `session` eller `weekly` fönster (läs från `getQuotaWindowStatus().reachedThreshold`, inte `isAccountQuotaExhausted()`, som bara rapporterar ett konto med varje fönster förbrukat), eller en kredit som löper ut inom `expiringCreditHours` (24) på ett konto som har använt minst `expiringCreditMinUsedPercent` (50).
5. Naturlig återställningsskydd: hoppa över när det murade 5-timmarsfönstret återställs inom `sessionResetGuardMinutes` (90), eller det murade veckofönstret inom `weeklyResetGuardHours` (12).
6. Veckogolv: hoppa över en 5-timmars återställning när den återstående veckan är under `weeklyFloorPercent` (10).
7. `last-resort` läge: hoppa över medan ett annat konto inom scope från samma leverantör har minst `poolHeadroomPercent` (10) kvar i båda fönstren. Utlösande kreditutlösare förbigår detta.
8. `dry-run` spelar in en rad och löser in ingenting; `last-resort` och `eager` lösa in.

Saknade kvotdata låser aldrig upp en inlösen: en okänd återställningstid eller veckovis användning hoppar över.

**Claude session återställning:** med funktionen av, eller `claudeSessionReset` av, bestämmer `autoLimitReset` växlingen per konto exakt som tidigare. Med båda på, ersätter funktionen växlingarna per konto: ett konto inom scope kan endast göra anspråk när policyn tillåter det, och i `dry-run` läge görs inget anspråk.

**Säkerhet:** jobbet löser in högst en kredit per bock, bestämmer sig innan krediter noteras (ett överhoppat konto listas aldrig), använder idempotensnycklar `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` och backar ett konto i 1 timme efter en misslyckad notering eller inlösen. Varje inlösen, misslyckande och torrkörningsbeslut skrivs till `audit_log` (`action: "bankedReset.redeem"`, inga tokens eller kredit-ID); kepsarna räknas från dessa rader, så de överlever omstarter. Framgångsrika inlösen avfyrar också `provider.reset_redeemed` webhook.

Regressionsskydd: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Sessionsaffinitet (#7274)

**Omfattning:** en klientsession (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` header) fäst till en anslutning, för** några** leverantör.

**Ändamål:** ha en multi-turn agent (Claude Code, aider, anpassade agenter) på samma konto över förfrågningar, vilket minskar kontextförluster över flera konton och upprepade kallstarts 429s på leverantörer med sessionstillstånd per konto.

**Genomförande:**

- TTL upplösning: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Nya pins: `fill-first`, `priority` och `cost-optimized` fäster en ny session till det första kvalificerade kontot i prioritetsordning (hoppar över konton vid deras samtidighetstak), så lägre prioriteter förblir endast failover. De andra kontostrategierna fäster det på det minst nyligen använda kontot (`startsNewSessionsOnLru()`).
- Rubrikextraktion (generisk, valfri leverantör): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Beständig pin-tabell: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Inställning: `sessionAffinityTtlMs` (global TTL i ms, `0` inaktiverar) — `src/lib/db/settings.ts`. Omdöpt från Codex-only `codexSessionAffinityTtlMs` genom migration `124_generic_session_affinity_ttl.sql`, som överför alla tidigare konfigurerade Codex TTL som ny standard.

Före #7274, `resolveSessionAffinityTtlMs()` hårt bailed till `0` för alla leverantörer utom `codex`, så TTL inställningen (och sessionshuvuden) hade ingen effekt någon annanstans även om pinningsmekanismen och headerextraktionen redan var leverantörs-agnostisk. Korrigeringen tog bort den tidiga återkomsten; TTL gäller nu enhetligt för alla leverantörer som en gång satt globalt över `0`.

De tre sessionsaffinitetshuvudena vidarebefordras aldrig uppströms. — exekutorer bygger sina egna uppströmshuvuden från början snarare än att passera klienthuvuden, så detta förblir endast ett internt korrelations-id.

### Exklusiva leasingavtal för anslutning av hanterade sessioner

**Omfattning:** en aktiv hanterad HTTP client/session äger en kvalificerad OmniRoute anslutning.

**Ändamål:** tillhandahålla varaktigt exklusivt anslutningsägande för kunder som behöver ett hårt routingstängsel över förfrågningar. Detta skiljer sig från sessionsaffinitet, som är en mjuk kontinuitetspreferens: ett exklusivt hyresavtal kvarstår i livscykeltillståndet i SQLite, upprätthåller globala unika aktiva ägare och aktiva anslutningar och avvisar en inaktuell generation innan leverantören skickas.

Funktionen är opt-in per API nyckel. En hanterad nyckel måste ha `lease:exclusive` omfattningen och en explicit icke-tom `allowedConnections` lista. Alla HTTP klienter kan använda livscykelslutpunkten; inget klientnamn, användaragent, leverantör, OAuth -metod eller modell krävs. Hyresavtalet äger en anslutning, inte en modell, så en modelländring behåller bindningen medan anslutningen förblir normalt kvalificerad. Regler för normal modell, kvot, hälsa, nedkylning och godkännandelista förblir auktoritativa och kan överföra samma generation till en annan gratis kvalificerad anslutning.

Livscykeln är `POST /api/v1/session-leases` med JSON -åtgärderna `acquire`, `renew` och `release`. Hanterade slutledningsbegäranden presenterar det opaka `X-OmniRoute-Lease-Owner` värdet och exakta `X-OmniRoute-Lease-Generation`. Ägaren använder `vlo_` följt av 43 base64url-tecken; endast dess SHA-256 hash lagras. Varje sista sändningsstängsel binder också den autentiserade API nyckeln ID och aktiv anslutning ID. Hyreskontrollrubriker tas bort från loggar, kvarhållna ögonblicksbilder av begäran och uppströms executor-rubriker.

Om ordinarie routing har kvalificerade hanterade kandidater men varje ledig kandidat är upptagen av ett utländskt aktivt hyresavtal, returnerar OmniRoute HTTP `429`, lease-capacity-unavailable-kod, en väntande-på-kapacitet-tillstånd och en begränsad `Retry-After` härledd från det tidigaste relevanta utgången. Vanlig tom kvalificering är inte leasingstrid och behåller sin befintliga routingfelsemantik.

Relaterade mekanismer förblir separata:

- OAuth sessionsbeläggning är processlokal mjuk distribution för OAuth konton.
- Kontosemaforer beviljar tillstånd för begäran om samtidighet och avslutas när en begäran slutförs.
- Exklusiva leasingavtal för hanterade sessioner är hållbart livscykelägande med ett generationsstängsel.

---

## 3. Modellblockering

**Omfattning:** kombinationen leverantör + anslutning + modell.

**Omfattning per status:** den status som orsakar felet avgör vilken nyckel en blockering skriver till
(`resolveLockoutScope()` i `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — en kvot- eller behörighetssignal — låser **kvotfamiljen**:
  för codex hela omfånget `codex` / `spark` (alla `gpt-5*`-modeller för
  anslutningen), för andra leverantörer `getQuotaScopedModelForProvider()`.
- `404` låser den nakna modellen (`getModelLockKey()` begränsar `not_found`).
- Alla andra statusar — `5xx`-transport-/serverfel och OmniRoutes egen
  syntetiserade `502` från kvalitetsvalidering — låser endast den **exakta**
  kombinationen leverantör/anslutning/modell. En felaktig ström från en modell är
  inte bevis på något om kontots kvot; före denna regel tog ett tomt svar på
  `codex/gpt-5.6-luna` bort alla `gpt-5*`-modeller för anslutningen från
  routningen i 2–30 minuter (med eskalering), medan kvoten förblev orörd.
- En explicit `scope`-parameter från anroparen har alltid företräde (Antigravity skickar `"exact"`).

**Syfte:** undvika att inaktivera en hel anslutning när endast en modell är otillgänglig eller kvotbegränsad.

**Exempel:**

- Kvotbaserade leverantörer som returnerar 429
- Lokala leverantörer som returnerar 404 för en modell som saknas
- Leverantörsspecifika fel för läges-/modellbehörighet (t.ex. Grok-lägen)

**Implementering:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Instrumentpanel för modellfördröjningar (v3.8.0)

Gränssnitt: Inställningar → Modellfördröjningar (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Visar aktiva blockeringar med: leverantör, anslutning, modell, orsak, expiresAt. Operatörer kan manuellt återaktivera en modell från kortet.

**REST API:**

- `GET /api/resilience/model-cooldowns` — lista aktiva blockeringar
- `DELETE /api/resilience/model-cooldowns` — manuell återaktivering. Body: `{provider, connection, model}`. Auth: management.

### Hantering av fördröjningar

Gränssnitt: Övervakning → Hantering av fördröjningar (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

En sida för varje anslutning som är utesluten från routningen av en tillfällig anledning, i stället för
att öppna varje leverantörssida. Den listar anslutningsfördröjningar, modellblockeringar och terminala
tillstånd, rensar dem per anslutning, för ett urval eller för alla anslutningar hos en leverantör,
och redigerar de mest justerade fördröjningsreglerna: `streamStallCooldown.enabled` och OAuth-/API-nyckelns
basfördröjning för `connectionCooldown` samt maximalt antal backoff-steg (sparas via
`PATCH /api/resilience`). Terminala tillstånd (`banned`, `expired`, `credits_exhausted`) listas
men rensas aldrig här.

Kortet **Regler för felrelaterade fördröjningar** på samma sida redigerar operatörens felregler
(`settings.providerErrorRules`) och standardvärdena för varje leverantörs catch-all
(`settings.providerErrorDefaults`) via `PATCH /api/settings` — se ”Regler deklarerade av
operatören” under §7 för hur de matchas. Varaktigheter är Standard (ingen explicit fördröjning), 30 min,
1 h, 5 h, 24 h eller ett anpassat värde från 1 till 43 200 minuter (30 dagar).

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: management):

- `GET /api/resilience/cooldowns[?provider=]` — anslutningar med status, återstående fördröjning,
  backoff-nivå, senaste feltyp och modellblockeringar (inga autentiseringsuppgifter)
- `POST /api/resilience/cooldowns` — body `{connectionIds: string[]}` eller
  `{all: true, provider?}`; returnerar `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Gränssnitt för blockeringsinställningar + återställning genom lyckade anrop (v3.8.23)

Modellblockering gick från ett alltid aktiverat hårdkodat beteende till en fullt konfigurerbar,
opt-in-funktion med ett eget inställningskort och en självläkande återställningsväg.

**Inställningskort:** Inställningar → Modellblockering
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
Detta är **separat** från det skrivskyddade `ModelCooldownsCard` ovan (som endast
_visar_ aktiva blockeringar) — det nya kortet _konfigurerar parametrarna_. Standardvärdena
finns i `DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`):

| Inställning             | Standardvärde                    | Betydelse                                                      |
| ----------------------- | -------------------------------- | -------------------------------------------------------------- |
| `enabled`               | `false`                          | Huvudväxel — modellblockering är **av som standard**.          |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Statusar från upstream som räknas som ett modellspecifikt fel. |
| `baseCooldownMs`        | `120_000` (120 s)                | Inledande blockeringsvaraktighet för det första felet.         |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Tak för den eskalerade fördröjningen.                          |
| `maxBackoffSteps`       | `10`                             | Maximalt antal steg för exponentiell backoff-eskalering.       |
| `useExponentialBackoff` | `true`                           | Om upprepade fel ska eskalera fördröjningen exponentiellt.     |

Inställningarna sparas via det normala inställningslagret och valideras genom
schemat för resiliensinställningar; kortet begränsar `baseCooldownMs`/`maxCooldownMs`
(med `maxCooldownMs ≥ baseCooldownMs`) och `maxBackoffSteps`.

**Återställning genom lyckade anrop:** återställningen beror **inte** enbart på att timern löper ut. Ett felfritt
svar minskar modellens felräknare, så att en modell som återhämtat sig
under tidsfönstret slutar eskalera (och avblockeras) innan timern skulle ha gjort det. Vid ett lyckat kombinationsmål anropar
`open-sse/services/combo.ts` `decayModelFailureCount()`
(`open-sse/services/accountFallback.ts`), vilket **halverar** det lagrade
`failureCount` (`Math.floor(failureCount / 2)`); när värdet når `0` tas blockeringsposten bort helt. Motsvarigheten
`recordModelLockoutFailure()` ökar räknaren (och eskalerar fördröjningen) vid fel inom eskaleringsfönstret. Denna återställning genom lyckade anrop sker utöver vanlig timerutgång —
vilken väg som helst kan återaktivera en modell.

**Tillstånd:** lockouts hålls **i minnet** (`Map`s per process med
`ModelLockoutEntry`-poster som är nycklade efter `provider:connectionId:model`, lås med exakt omfång efter
`provider:connectionId:exact:model`), och sparas inte i
databasen — de går förlorade vid omstart. _Inställningarna_ sparas; det aktiva _lockout-tillståndet_ är temporärt.

---

## 4. Kvotandelskontroll av samtidighet (v3.8.36)

Prenumerationskonton (GLM, MiniMax, etc.) accepterar ofta endast ~ 1–3 samtidiga förfrågningar; överskrider det utlöser 429s och nedkylningar. Detta är akut under** kvotandel** (`qtSd/…`) combos, där flera API nycklar delar ett uppströmskonto. Tre lager håller ett delat konto från att översvämmas.

### Samtidighetstak per anslutning (`max_concurrent`)

Varje leverantörsanslutning kan deklarera ett `max_concurrent` -tak (`provider_connections.max_concurrent`, inställt i anslutningsmodal / API / DB). Lämna det tomt utan gräns. Detta är den enda ratten som driver serialiseringslagret under — ställ in det på kontots verkliga samtidighet (t.ex. GLM ~ 1, MiniMax ~ 2).

### Samtidighetstak per modell (`modelConcurrency`)

En anslutning kan dessutom deklarera exakta samtidighetstak per modell i sin `rateLimitOverrides` karta:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Ställ in den i anslutningsmodal (** Rate limit åsidosätter → Per-modell samtidighetstak** , en `model=cap` per rad) eller via `PATCH /api/providers/[id]` med samma JSON form. Nyckelsemantik:

- **Anslutningsomfattande kontra modellspecifik:** `maxConcurrent` förblir det delade anslutningsövergripande taket. När båda gäller, förvärvas båda grindarna atomärt i samma sammansatta gate (`global → provider → account → model`); det effektiva beteendet är den strängare tillämpliga gränsen.
- **Exakt modell-nyckelmatchning:** nyckeln är modellsträngen som skickas till executorn efter routningsupplösningen — normalt det blotta uppströmsmodell-id (`glm-5`), inte ett `provider/model` alias på klientsidan (`zai/glm-5` matchar inte `glm-5`). Värden är positiva heltal samtidiga begärande tak.
- **Lokal kö, ingen upptäckt:** överflödiga förfrågningar köar lokalt med den befintliga queue/timeout semantiken (skrivna `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` -tillträdesfel). OmniRoute upptäcker eller sluter inte uppströms policy — den tillämpar de exakta tak som operatören har konfigurerat. En mättad modellgrind inaktiverar aldrig leverantören och skapar aldrig en permanent modelllåsning; uppströms 429/cooldown/fallback beteende förblir felbackspärren.
- **Per anslutning, per process omfattning:** caps är per databasanslutning och hålls i minnet, så två anslutningar som återanvänder samma uppströms API nyckel koordinerar inte med varandra.
- **Okonfigurerad betyder oförändrad:** Om du utelämnar kartan (eller lämnar instrumentpanelsfältet tomt) läggs ingen modellport till. Exempelkonfiguration utan att hävda någon universell leverantörsgräns:

```text
glm-5=1
glm-4.7=3
```

### Serialisering av begäran om kvotdelning

När en utsändning av kvotandelar riktar sig till en anslutning som deklarerar en positiv `max_concurrent`, kommer samtidiga förfrågningar till det** konto** serialiseras genom en semafor per anslutning (nyckel `qsconn:<connectionId>`): överflödiga förfrågningar** vänta i kön** istället för att översvämma kontot. Det är det** misslyckas öppna** — en mättad kö eller timeout fortsätter utan en lucka snarare än att någonsin avvisa en sändningsbar begäran. Växla in** Inställningar → Resilience → Kvotandel per anslutning samtidighet** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, standard på). Utan ett `max_concurrent` tak är beteendet oförändrat.

> Rutningsgrinden för kvotandel (`selectQuotaShareTarget`, DRR + P2C) är själv felöppen och _avprioriterar_ endast en at-cap-anslutning — med en pool med en enda anslutning som den inte kan begränsa, så denna semafor är vad som faktiskt innehåller översvämningen.

### Combo nedkylningsmedveten försök igen

För varje kombinationsstrategi (när den är aktiverad), väntar en begäran som skulle kristallisera en 429 för en transient nedkylning SHORT och skickar den igen istället för att returnera 429 — Detta täcker Gemini-klass TPM/RPM -fönster (~ 60-talet försök igen efter) på kombinationer av flera modeller, t.ex. Avgränsas av `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) i** Inställningar → Resilience** . Den väntar aldrig på `quota_exhausted` (låst till midnatt) eller auth/not-found skäl. Med `comboTimeoutMs` inställt startar inte en väntan som inte kan avslutas före den deadline (#18998): kombinationen svarar på en gång med sitt terminalsvar istället för en `COMBO_TIMEOUT` 504.

En kombination kan välja bort med `config.comboCooldownWaitEnabled: false`. Endast bokstavlig `false` inaktiverar dessa delade kombinationsväntningar (nedkylning efter avsändning och circuit-open/model-lock -väntningar före avsändning) och deras förlängning av timeout för vänta-budget. Saknas eller `true` bevarar den globala policyn; `true` kan inte aktivera globalt inaktiverad väntan. En explicit `targetTimeoutMs` vinner fortfarande. Det här bortfallet ändrar inte den separata inbyggda Codex-vändningen före leverans.

Samma grind täcker pre-dispatch-fallet (#16319): när varje mål i en combo hoppar över innan något försök görs eftersom dess modell sitter i en kort transient lockout, väntar nollförsöksvägen låsningen under samma tak och skickar om, istället för att svara på en antydningslös `503 ALL_TARGETS_SKIPPED`. När ingen väntan tillåts (tak, försök eller budget är slut, eller funktionen avstängd), uppgraderas terminalsvaret till `429 rate_limit_error` som bär `retry_after` / `reset_at` från det tidigaste tillfälliga låset som löper ut; kvot-, autentiserings- och icke-hittade lås behåller den antydningslösa 503.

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

## 5. Antagningskontroll för begärandekö (v3.8.49 · issue #6593)

**Omfattning**: den lokala hastighetsbegränsningskön per leverantör + anslutning (`open-sse/services/rateLimitManager.ts`,
med Bottleneck som grund), ett lager under de tre mekanismerna ovan.

**`maxWaitMs` begränsar väntetiden i kön; `executionMaxWaitMs` begränsar körningen.**
De två är avsiktligt separata, och ingen av dem påverkar den andra.

`resilienceSettings.requestQueue.maxWaitMs` är **budgeten för väntetid i kön**: den
omfattar väntan på en plats hos leverantören och därefter tiden i QUEUED, och dess timer
rensas så fort jobbet lämnar QUEUED och börjar köras
(`rateLimitManager.ts`, `wrappedFn`). En begäran som överskrider den når aldrig upstream. Standardvärdet är 30000ms, anges av
`DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS`
i `src/lib/resilience/settings.ts` och fastställs av
`tests/unit/ratelimit-admission-control-6593.test.ts`, så en ändring av det
gör att testet blir rött i stället för att detta stycke i tysthet blir inaktuellt.

`resilienceSettings.requestQueue.executionMaxWaitMs` är det värde som Bottleneck
tar emot som jobbets `expiration`, vars timer startar först efter dispatch. Det är
en reserv för exekverare som saknar en egen upstream-timeout, och höjs till exekverarens egen timeout för start av hämtning när den är längre, så att den inte kan avbryta ett friskt svar som redan pågår. Standardvärdet är 600000ms (10 min).

Att mata in köbudgeten i `expiration` brukade avsluta icke-inkrementella gateways mitt under körningen — de kör legitimt i flera minuter innan de första bytena kommer —
och det är därför en expiration exponeras som `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504), medan köbudgeten medför koden för timeout i kön. Åsidosätt något av dem via `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) eller instrumentpanelen
(**Settings → Resilience**). Båda begränsas till 1ms–24h vid normalisering.

**Prioritet, för båda:** env-variabeln anger endast _standardvärdet_. Ett värde
som sparats i `resilienceSettings.requestQueue` (instrumentpanelen / API-patch, lagrat
i `key_value`) har företräde framför det, och en anslutningsspecifik
`rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` har företräde framför det. Om env-variabeln anges i en driftsättning som redan har ett sparat värde
ändras därför ingenting — rensa eller uppdatera den sparade inställningen i stället.

Tiden i kön begränsas av `maxWaitMs`; `maxQueueDepth` nedan begränsar hur
många anropare som får vara köade samtidigt.

**Försök enligt svarstexten: pacing kontra blockering.** En 429-text kan ange sin egen väntetid
(Gemini `RetryInfo.retryDelay`, texten "retry after Ns"), som
`updateFromResponseBody` läser. En väntetid som ryms inom anslutningens
`maxWaitMs` är pacing: begränsaren tömmer sin reservoir under den tiden och köade anrop
skickas iväg när den fylls på igen. En väntetid som är längre än `maxWaitMs` är inget som
kön kan vänta ut — Gemini svarar på en uttömd dagskvot med
`retryDelay: "86399s"`. Den vidarebefordrade `Retry-After` i den återskapade 429:an (#16528)
gör redan att reservmotorn låser modellen under det tidsintervallet, men att pausa begränsaren
under samma tid skulle fortfarande stoppa alla anrop som når nyckeln tidigt
(efter en återställning av resiliensen, till exempel) under hela `maxWaitMs`. När en sådan väntetid kommer från en typad Google-`RetryInfo`
detalj (ursprunget `google_rpc_retry_info`) och nyckelns begränsare
redan är begränsad till modellen (se `getLimiterKey`), blir 429:an i stället en
modellblockering på den anslutningen (`lockModelForLongBodyRetry` i
`open-sse/services/rateLimitManager/bodyRetryPause.ts`, begränsad till 24h), och
begränsaren lämnas opausad. Kontoval hoppar över vid den blockeringen via
`isModelLocked()`, liksom kombinationsgrinden före dispatch för mål som är bundna till anslutningen. På antigravity, vars begränsare är per kvotfamilj,
gäller blockeringen exakt modellen, precis som för dess andra kvotblockeringar. Namnet som klienten angav blockeras också när ett alias löste det till den modellen, eftersom dessa kontroller använder det begärda namnet; det blockeras exakt (`lockExactModel`), så ett alias som korsar en antigravity-kvotfamilj eller ett codex-scope blockerar aldrig sitt eget. Ett tips i löptext, en otypad `retryDelay` eller en
begränsare som delas av hela anslutningen behåller pausen. När den begränsare som 429-sökvägen just återskapade faktiskt pausas, avvisas en anropare vars återstående kötid tar slut innan pausen gör det omedelbart med timeoutkoden för kön
(`checkLimiterPause`) i stället för att vänta tills den tiden löper ut; det registrerade slutet förankras innan begränsaren byggs, där Bottleneck startar sin uppdateringsklocka, och varje senare ändring av reservoaren glömmer det. Detta täcks av
`tests/unit/rate-limit-long-body-retry-lockout.test.ts` och
`tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — valfri antagningsgräns (ny).** `resilienceSettings.requestQueue.maxQueueDepth`
begränsar hur många begäranden som får vara köade (ännu inte skickade)
för en leverantör + anslutning åt gången. När kön redan innehåller
`maxQueueDepth` begäranden avvisas en ny begäran snabbt med ett typat
`code: "RATE_LIMIT_QUEUE_FULL"`-fel **innan** den någonsin når `limiter.schedule()`
— avvisningen är alltså billig och sker före allt efterföljande arbete med
promptkomprimering / översättning för den begäran. Standardvärdet `0` =
inaktiverad, vilket bevarar det befintliga beteendet med en obegränsad kö; begränsat till 0–100000.
Åsidosätt via `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) eller
`resilienceSettings.requestQueue.maxQueueDepth` (instrumentpanel/API-patch).

Själva antagningskontrollen är en ren funktion
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), så
den kan enhetstestas utan en riktig Bottleneck-begränsare.

> RFC:n som öppnade #6593 föreslog också en `bypassCompressionOnRateLimit`-flagga.
> Detta repos pipeline `open-sse/services/compression/` är
> prompt-/kontextkomprimering på den utgående LLM-förfrågan (`chatCore.ts`,
> runt blocket `resolveCompressionSettings`/`selectCompressionStrategy`),
> inte HTTP-svarskomprimering på syntetiserade 429-kroppar — det finns ingen
> matchande kodväg för en bokstavlig bypass-flagga. Detta promptkomprimeringssteg
> körs dessutom för närvarande _före_ `withRateLimit()` i förfrågningspipelinen, så
> att ordna om för att hoppa över det vid en avvisning på grund av full kö är en separat, större
> ändring än detta ärendes omfattning; det implementerades avsiktligt **inte**
> här och lämnas som en uppföljning om CPU-besparingsvinsten är värd
> omordningsrisken.

### Säkerhetsnät för automatisk aktivering av hastighetsbegränsning samt anslutningsskydd (`rateLimitProtection`)

**Säkerhetsnät för automatisk aktivering** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, standard `true`):
Som standard aktiverar OmniRoute automatiskt köskydd för hastighetsbegränsning för alla aktiva API-nyckel-leverantörsanslutningar (`getProviderCategory(provider) === "apikey"`). Detta säkerställer att inkommande förfrågningar till hastighetskänsliga uppströms-API-nycklar köas och stryps via Bottleneck istället för att skickas i skurar som resulterar i uppströms 429-fel. Säkerhetsnätet kan åsidosättas via miljövariabeln `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` inaktiverar, `true`/`1`/`on` tvingar på), vilken har företräde framför den sparade instrumentpanelsinställningen (**Inställningar → Resiliens** / `PATCH /api/resilience`).

**Semantik för `rateLimitProtection` per anslutning:**
Hastighetsbegränsningsskydd per anslutning spåras via det booleska fältet `rateLimitProtection` på leverantörsanslutningar (sparat som `rate_limit_protection` i SQLite):

- **Explicit på (`rateLimitProtection === true`)**: Hastighetsbegränsningsskydd är explicit aktiverat för denna anslutning, oavsett leverantörskategori eller om säkerhetsnätet för automatisk aktivering är påslaget.
- **Explicit av (`rateLimitProtection === false`)**: Inaktiverar explicit skydd, men undantar **inte** en aktiv API-nyckelanslutning från det globala säkerhetsnätet för automatisk aktivering. I `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`) är `false` och `undefined` likvärdiga: endast `rateLimitProtection === true` behandlas som en explicit åsidosättning. Om `rateLimitProtection` är `false` (eller inte satt) matchar en aktiv API-nyckelanslutning fortfarande villkoret för automatisk aktivering och förblir hastighetsbegränsningsskyddad.
- **Inget undantag per anslutning**: En operatör kan för närvarande inte uttrycka "denna enskilda aktiva API-nyckelanslutning måste köras utan köskydd för hastighetsbegränsning" samtidigt som automatisk aktivering förblir aktiv för andra. För att helt köra API-nyckelanslutningar utan hastighetsbegränsningsköer måste säkerhetsnätet stängas av globalt (`RATE_LIMIT_AUTO_ENABLE=false` eller `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Skrivvägar som stöds:**

- **`POST /api/rate-limits`**: Den skrivväg för hantering som stöds för att växla `rateLimitProtection` för en anslutning (`{ connectionId: string, enabled: boolean }`). Ett anrop med `enabled: true` slår på explicit skydd; ett anrop med `enabled: false` tar bort explicit skydd (även om aktiva API-nyckelanslutningar förblir täckta av det globala säkerhetsnätet om automatisk aktivering är på).
- **`PUT /api/providers/[id]`**: Accepterar eller växlar avsiktligt **inte** `rateLimitProtection` (#11278). Att uppdatera metadata för en leverantörsanslutning via `PUT /api/providers/[id]` ändrar aldrig det sparade tillståndet för hastighetsbegränsningsskyddet.

---

## 6. Slow-stream throughput watchdog (#9709)

Den valfria `resilienceSettings.streamRecovery.throughputWatchdog` vakten upptäcker en uppströms som fortfarande skickar bitar men som producerar assistentutdata under den konfigurerade användbarhetshastigheten. Den är medvetet skild från den inaktiva timeouten: hjärtslag och metadata återställer ingen av timern och räknas inte som framsteg. Det skiljer sig också från den hårda försökstiden (#9153), som förblir ett absolut säkerhetstak oavsett utskriftskvalitet.

Vakthunden kräver en uppvärmningsperiod följt av ett helt rullande fönster innan den kan avbryta. Den räknar textdelta från chattavslut och svar API -utdatahändelser (en konservativ UTF-8 byte-proxy), ignorerar endast användnings- och tomma händelser och avbryter bedömningen medan verktygsanrop eller resonemangshändelser pågår. Det är inaktiverat som standard och kan aktiveras med `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (det env-värdet startar endast standardvärdet — a saved `resilienceSettings.streamRecovery.throughputWatchdog.enabled` boolean wins; se env-vs-dashboard-anmärkningen högst upp i den här guiden); fönstret, uppvärmningen, minimihastigheten och minsta mätbara uteffekten begränsas av normaliseringsskiktet för normala elasticitetsinställningar.

När det är aktiverat tillämpas en övervakningsavbrytning endast på det aktiva uppströmsförsöket. Innan några klientsynliga bytes kan den befintliga sökvägen för tidig återställning av samma konto öppna försöket igen. Efter commit spelas streamen aldrig blint upp igen; endast det befintliga säkra midstream-fortsättningskontraktet kan sy ett suffix. Slutförandet förblir enstaka tillfällen, så användningsredovisning och semaforfrigivning dupliceras inte.

---

## 7. Omformulering av upstream-status (felaktiga kvotfel)

**Omfattning:** en upstream-gateway som rapporterar tillfällig kvotbrist med fel HTTP-status.

**Syfte:** korrigera en missvisande status FÖRE klassificeringen, så att nedströmskonsumenter (fallback-motorn, kombinationsaggregeringen och det klientsynliga svaret) ser felets verkliga återförsökbara natur.

Vissa gateways signalerar TILLFÄLLIG kvotbrist med en HTTP-status som inte kan försökas igen. `agentrouter.org` returnerar `403` (ibland `400`) med en kinesisk body
(`用户额度不足` / `额度不足`) i stället för standardvärdet `429`. Klienter som Claude
Code betraktar `403` som permanent och avbryter sessionen, och utan korrigering
skulle fallback-motorn klassificera det som `AUTH_ERROR` i stället för som en kvothändelse.

**Implementering:**

- Register + matchare: `open-sse/config/upstreamStatusRestatement.ts` — en
  lista med regler per provider (`{id, fromStatuses, toStatus, textMarkers,
excludeMarkers, defaultRetryAfterMs}`), som matchas via `applyStatusRestatement()`.
- Anropsställe: blocket `providerFailure:` i `open-sse/handlers/chatCore.ts`
  (kring rad 3654), direkt efter att `parseUpstreamError()` har tolkat ett upstream-svar med en felaktig HTTP-status (`!providerResponse.ok`) och innan någon klassificering körs, så att alla nedströmskonsumenter ser den korrigerade statusen. Fel som bäddas in i en `200` SSE-ström följer en separat, senare sökväg för strömtolkning och omfattas **inte** av denna hook i dag — en känd begränsning som ännu inte behövs för agentrouters felaktiga status (den visas som en HTTP-felstatus).
- Återförsöksberättigande: `429` finns i `RETRY_AFTER_ELIGIBLE_STATUSES`
  (`open-sse/services/combo/unavailableRetryGate.ts`), så ett omformulerat fel innehåller ett faktiskt återförsöksfönster i stället för att visas som ett dött `403`.
- Den syntetiska `60s`-tiden i `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) är endast det som det omformulerade svaret anger för **klienten**; den är inte i sig anslutningens interna cooldown-/blockeringstid — den styrs separat av den mekanism som faktiskt hanterar det omformulerade felet (Connection Cooldowns eskalerande backoff, §2, med basvärdet `3s` för API-nyckelproviders; eller Model Lockout, §3, för providers med kvot per modell, som agentrouter). Routern kan internt bli berättigad till ett nytt försök tidigare än det 60-sekundersfönster som den annonserar till klienten — detta är avsiktligt spelrum, inte ett fel.

Permanenta fel (agentrouters `无权访问模型` — ingen åtkomst till denna modell) omformuleras ALDRIG: `excludeMarkers` stoppar regeln även när `textMarkers` matchar, så felet behåller sin ursprungliga status och inget försöker för evigt igen. Den matchande providerklassificeringsregeln
(`agentrouter-model-access-denied` i `open-sse/config/providerErrorRules.ts`:
`reason: "auth_error"`, `scope: "model"`, en deklarerad baskylning på `6h`) används av `checkFallbackError` (`open-sse/services/accountFallback.ts`)
_före_ den generiska tidiga retureringen för apikey-kategorin `FORBIDDEN`, och aktiveras endast när `honorsRuleLockScope(provider)` (#10334 — för närvarande exklusivt för agentrouter via allowlisten `HONORS_RULE_LOCK_SCOPE_PROVIDERS` i
`providerErrorRules.ts`). Regelns deklarerade cooldown på 6 timmar förs vidare som `fallbackResult.baseCooldownMs`, men den matar fortfarande den befintliga sökvägen för låsning per modellkvot (`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`, oförändrad av #10334 förutom källan för cooldown): den begränsas till operatorns `mlSettings.maxCooldownMs`
(standardvärde `1_800_000ms` / 30 minuter), precis som alla andra modellåsningar, och det _beständiga låsningsskälet_ förblir det befintliga hårdkodade `"forbidden"`, inte regelns `"auth_error"` — endast cooldownens varaktighet respekteras från början till slut, inte orsakssträngen. Själva anslutningen förblir aktiv; syskonmodeller på samma anslutning påverkas inte.

Omformulerade kvotfel (`额度不足`) når en providerregel i produktion
(`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"`, ingen egen deklarerad cooldown — persistence-lagrets skalade backoff-standard används). Sedan #10334 konsumeras `scope` i
`ProviderErrorRuleMatch` från början till slut, men **endast** för providers i allowlisten `HONORS_RULE_LOCK_SCOPE_PROVIDERS` (`providerErrorRules.ts` — i dag endast `"agentrouter"`, aktiverat via `honorsRuleLockScope()`). För alla andra providers förblir `scope` informativt, precis som före #10334.
`checkFallbackError` exponerar den matchade regelns scope som
`fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) är den gemensamma kontrollen som bekräftar att ett
`ruleScope` verkligen är säkert att respektera som en anslutningsomfattande,
självåterhämtande signal (scope `"connection"`, reason `quota_exhausted`, aldrig
`permanent`, aldrig `creditsExhausted` — ett skydd mot en framtida regelkombination där scope `"connection"` paras ihop med ett permanent kontotillstånd). Två konsumenter anropar den:

- **Persistens** (`markAccountUnavailable()`, `src/sse/services/auth.ts`):
  i stället för att hamna i grenen för låsning **per modell** för
  passthrough-providern (agentrouter har `passthroughModels: true` → `hasPerModelQuota()`
  returnerar `true`) tillämpas en **tillfällig anslutningspaus** —
  `testStatus: "unavailable"` + `rateLimitedUntil`, aldrig en slutgiltig status
  (`credits_exhausted`/`banned`/`expired`) — så att anslutningen återhämtar sig
  automatiskt när pausen löper ut, i stället för att kräva en manuell
  återställning av autentiseringsuppgifterna.
  Hoppar över anslutningar med `disableCooling: true` (#2997): detta opt-out
  faller i stället igenom till låsningen per modell (en dokumenterad avvägning —
  se kodkommentaren ovanför grenen).
- **Kombinationsdirigering i samma begäran** (`applyComboTargetExhaustion()`,
  `open-sse/services/combo/targetExhaustion.ts`): samma guard markerar
  anslutningen i den minnesbaserade uppsättningen `exhaustedConnections`, med nyckeln
  `${provider}:${connectionId}`. Detta hoppar bara över ett återstående mål i SAMMA
  BEGÄRAN som _självt redan innehåller exakt det `connectionId`_ i sitt eget
  målobjekt (`getExhaustedTargetSkipReason()`,
  `open-sse/services/combo/comboPredicates.ts`, `if (provider &&
connectionId)` före uppslagningen i `exhaustedConnections`) — en vanlig
  kombination med modellista, där syskonmålen inte har något eget fast angivet
  `connectionId` och ett sådant endast löses per dispatch från svarets
  `X-OmniRoute-Selected-Connection-Id`-header, träffar aldrig den
  nyckelmatchningen. I detta vanliga fall är det verkliga skyddet mot att en
  återstående del återanvänder det konto som nyss förbrukade sin kvot INTE denna
  uppsättning — det är persistenslagret ovan (`rateLimitedUntil` för anslutningen
  ligger nu i framtiden) kombinerat med att samma guard undertrycker
  `transientRateLimitedProviders` för felet (se "Tvåstegsdesign" och
  kodkommentaren för grenen
  `isAgentrouterConnectionQuotaScope` i `targetExhaustion.ts`): när uppsättningen
  lämnas omarkerad aktiveras INTE `combo.ts`'s
  `allowRateLimitedConnection`-forcerade tillåtelse
  (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) för providerns
  återstående delar, så autentiseringsuppgifternas filter för `rateLimitedUntil`
  (`src/sse/services/auth.ts:1238`) följs normalt och en återstående del väljer
  antingen en annan, fortfarande tillgänglig agentrouter-anslutning eller
  misslyckas med att hitta tillgängliga autentiseringsuppgifter — den tvingar sig
  inte tillbaka till anslutningen som den här grenen just satte i paus.

### Tvåstegsdesign: statusomformulering, sedan klassificering

Statusomformulering (`upstreamStatusRestatement.ts`) och reglerna för
providerklassificering (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) är separata register som båda använder provider-id och
textmarkörer som nycklar, men de körs på olika platser och har olika syften:
omformuleringen skriver om HTTP-statusen tidigt i `chatCore.ts`;
klassificeringsreglerna väljer reservvärdet `reason` och låsnings-`scope`
(`model` / `provider` / `connection`) i `checkFallbackError()`
(`open-sse/services/accountFallback.ts`).

Klassificeringsregler ser endast fullständig feltext (vilket behövs för att
matcha markörer i brödtexten, som `额度不足`) för providers som listas i
allowlistan `FULL_TEXT_RULE_PROVIDERS` i `providerErrorRules.ts` — för
närvarande endast `"agentrouter"`. För alla andra **inbyggda katalogproviders**
överlämnar `checkFallbackError` endast det strukturerade felet
(`{code, type}`) till `getProviderErrorRuleMatch`, vilket räcker för regler
baserade på header/status/code men inte kan se markörer i brödtexten.
Hjälpfunktionen `resolveRuleMatchBody()` utför detta val: fullständig feltext
för allowlistade providers, det strukturerade felet annars. Att lägga till en
**inbyggd** provider i `FULL_TEXT_RULE_PROVIDERS` är ett uttryckligt opt-in
per provider — det finns för att standardvägen för varje provider som inte
finns i listan ska förbli oförändrad byte för byte.

En regels `scope` (`model` / `provider` / `connection`) är ett separat opt-in
från `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` exponerar den endast som
`fallbackResult.ruleScope`, och efterföljande konsumenter respekterar den som
något annat än en informativ etikett endast för providers i allowlistan
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` i samma fil (styrt via
`honorsRuleLockScope()` — i dag endast `"agentrouter"`). Se "Omformulerade
kvotfel" ovan för vad en matchning med `scope: "connection"` faktiskt gör när
en provider finns i den allowlistan.

**#11104 — regler som deklarerats av operatören kringgår båda allowlistorna.**
En operatör kan deklarera en regel per provider vid körning via
`settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`)
utan att redigera den här filen. Att lägga en operatörsregel bakom
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — allowlistor
som är avsedda att skydda **standardbeteendet** för regler i den inbyggda
katalogen — skulle göra inställningsmekanismen verkningslös för alla providers
utom de som redan finns listade där, eftersom deklarationen av regeln redan
är operatörens uttryckliga opt-in. `resolveRuleMatchBody()` och
`honorsRuleLockScope()` kontrollerar båda `hasOperatorRuleForProvider()` först:
en provider med en operatörsregel får den råa feltexten och får sin deklarerade
`scope` respekterad, oavsett om den också förekommer i någon av allowlistorna.

**Regler som deklarerats av operatören** (`OperatorProviderErrorRule`): varje
regel har en valfri `status` och en valfri `match` (en enkel,
skiftlägesokänslig delsträng av feltexten, aldrig ett RegExp, så att den inte
kan orsaka ReDoS), och måste ange minst ett av de två. När båda anges
kombineras de med AND; ett utelämnat fält matchar vad som helst, så
`{match: "insufficient_quota"}` matchar alla statusar som innehåller den
koden. Den första matchande regeln vinner. `cooldownMs` accepterar upp till
30 dagar; högst 50 regler totalt.

**Övergripande standardvärden** (`settings.providerErrorDefaults`, opt-in, anges via
`setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}`
med `cooldownMs` från 1 minut till 30 dagar. Ett standardvärde tillämpas endast när
ingen operatörsregel och ingen inbyggd katalogregel matchade, och endast för 402, 403,
408, 429 och 5xx-fel. Fel i begärans struktur (400, 404, 409, 413, 422) och ensamma
401-fel behåller sin egen hantering. Utan ett explicit `reason` hämtas orsaken från
statusen, på samma sätt som `classifyError` gör. Att deklarera ett standardvärde räknas
som en operatörsregel för `hasOperatorRuleForProvider()`, så dess `scope` (standardvärde
`"connection"`) respekteras. Den effektiva nedkylningsperioden för ett standardvärde är
den längre av dess `cooldownMs` och leverantörens eget återförsöksvärde (`Retry-After`,
`x-ratelimit-reset` eller en återställningsindikering i brödtexten, samma indikering som
motorn respekterar när inställningen "use upstream retry hints" för anslutningsnedkylning
är aktiverad), så ett standardvärde kan förlänga en kort uppströmsindikering men aldrig
korta en faktisk återställning. En explicit operatörsregel behåller sitt exakta
`cooldownMs`. Varken en regel eller ett standardvärde kringgår skydden för
anslutningsnedkylning i `markAccountUnavailable`: en aktiv, längre nedkylningsperiod
förkortas aldrig och en terminal status skrivs aldrig över. De inbyggda textdetektorerna
som körs tidigare i `checkFallbackError` (slut på krediter, daglig kvot, konto
avaktiverat) har fortfarande företräde för sina egna fraser.

**Känd begränsning — `providerRuleRegistry` konsulteras aldrig för HTTP 400.**
Grenen `BAD_REQUEST` i `checkFallbackError` klassificerar status 400 helt genom sina
egna mönsterarrayer (`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS` osv. i `accountFallback.ts`) och returnerar innan grenen
för `configuredRule`/`getProviderErrorRuleMatch` ovanför nås. En inbyggd katalogregel
(eller en operatörsregel) med `status: 400` är syntaktiskt giltig men kommer aldrig att
utlösas. Ingen befintlig regel riktar sig mot 400 i dag, så inget i produktion påverkas
— men en framtida 400-regel kräver att denna gren ändras först, vilket är en större
ändring än att lägga till en regel (den omklassificerar 400 för varje leverantör som
redan förlitar sig på beteendet med mönsterarrayer) och ligger utanför omfattningen för
att lägga till en regel för en enda leverantör.

### Lägga till en ny kvotfelrapporterande gateway

1. Registrera en regelarray i `statusRestatementRegistry`
   (`open-sse/config/upstreamStatusRestatement.ts`). Håll `textMarkers`
   leverantörsspecifika; återanvänd aldrig generiska engelska fraser som kolliderar med
   `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Registrera valfritt klassificeringsregler i
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) för att välja rätt
   låsningsomfattning (`connection` för kvoter som gäller hela kontot, `model` för fel
   som gäller en enskild modell). Detta steg får endast effekt i produktion för
   leverantörer vars regler behöver hela feltexten (markörer i brödtexten): lägg till
   leverantörens id i `FULL_TEXT_RULE_PROVIDERS` i samma fil — annars skickar
   `checkFallbackError` endast det strukturerade felet `{code, type}` till regeln och en
   regel som matchar brödtext kommer aldrig att matcha verklig trafik.
   Regler som enbart matchar på `status`/`headers` (som Opencode-reglerna eller
   Minimax-reglerna) behöver inte detta opt-in. Separat gäller att om regeln deklarerar
   `scope: "connection"` och avsikten är en faktisk anslutningsomfattande nedkylning
   plus överhoppning av kombinationer för samma begäran (inte bara en informativ etikett),
   ska leverantörens id läggas till i `HONORS_RULE_LOCK_SCOPE_PROVIDERS` i samma fil —
   detta styr vad som får använda konsumtion i stil med
   `isAgentrouterConnectionQuotaScope()` i `markAccountUnavailable()`
   (`src/sse/services/auth.ts`) och
   `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`); utan detta fortsätter `scope`
   att föras vidare via `fallbackResult.ruleScope`, men inget agerar på det.
3. Lägg till enhetstester som följer
   `tests/unit/upstream-status-restatement.test.ts` och
   `tests/unit/agentrouter-error-rules.test.ts` (inklusive skydden
   not-permanent / not-creditsExhausted samt — om leverantören behöver
   tillåtelselistan — ett test som säkerställer att `resolveRuleMatchBody()` endast
   returnerar hela texten för den leverantören).

Inga ändringar i `chatCore.ts`, `classifyError` eller combo behövs.

#### Egress-baserad låsning (#10880)

Leverantörer i `EGRESS_BUCKETED_LOCK_PROVIDERS` (Opencode-familjen) behandlas som
uppströmsleverantörer med IP-baserade bucketar (Opencodes kostnadsfria nivå är
IP-baserad, inte kontobaserad — se #9611): en status-429 som klassificeras som
`quota_exhausted` **eller** `rate_limit_exceeded` kyler ned varje anslutning i den
tillåtna familjen vars senast kända egress-IP matchar den felande anslutningens, innan
rotationen kan försöka med dem
— vilket undviker N-1 garanterat misslyckade anrop till uppströmsleverantören (samma
form som #10460/#10525). `rate_limit_exceeded` inkluderas avsiktligt: på sökvägen via
`markAccountUnavailable` matchar de Opencode-specifika reglerna aldrig (inga
headers/brödtext lämnas över till `checkFallbackError`, och Opencode finns inte i
`FULL_TEXT_RULE_PROVIDERS`), så en 429 vars brödtext innehåller texten om
abonnemangskvoten ("monthly usage limit reached") klassificeras som `quota_exhausted`
av reservfallet för kvottext (`buildSubscriptionQuotaFallback`, `accountFallback.ts`;
1 timmes nedkylning) innan regeln `status_429` nås — medan en 429 utan kvottext
klassificeras via regeln `status_429` som `rate_limit_exceeded` och fortfarande kyler
ned IP-familjen. För en leverantör i tillåtelselistan är en IP-baserad hastighetsgräns
samma signal som en uttömd kvot. Rimliga begränsningar:

- **Bästa möjliga insats**: låsningen löser anslutningens senast kända `egress_ip`
  från `proxy_logs` (24-timmarsfönster, synkront, utan cache). Kall cache
  (egress-IP har aldrig undersökts) eller ingen rad → den felande anslutningen
  kyls fortfarande ned av grenen (registreras som i dag), endast ingen
  syskonanslutning låses.
- **Aldrig terminal**: nedkylningen är ett förnyande kvotfönster
  (`testStatus: "unavailable"`); ett permanent tillstånd härleds aldrig från
  en signal på IP-nivå. Anslutningar med `disableCooling` hoppar över grenen
  helt.
- **Låsningsgranulariteten ändras för den tillåtna familjen**: detta är en
  omfångsändring, inte bara en optimering av syskonanslutningar. opencode är en
  `passthroughModels`-leverantör, så före denna gren gav en 429 en låsning per
  MODEL; nu ger den en nedkylning av anslutningen — även för en operatör som kör
  en enda anslutning utan något syskon alls. Det är den granularitet som
  opencodes regel­tabell redan deklarerar som korrekt (`scope: "connection"`,
  `providerErrorRules.ts`), men som hittills aldrig har respekterats eftersom
  opencode inte finns i `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Grenen skriver den
  felande anslutningens nedkylning + `backoffLevel` själv, i likhet med den
  anslutningsomfattande agentrouter-grenen, och returnerar — blockeringen per
  modell och den generiska sökvägen nedan nås aldrig.
- **Kombination inkluderad**: liksom agentrouter-grenen ignorerar omfånget
  avsiktligt nedgraderingen `persistUnavailableState`/`isCombo` som en
  kombinationsanropare tillämpar på en 429. En låsning per modell är inte en
  svagare form av detta omfång, utan fel enhet: den säger ingenting om det
  uttömda IP:t, så kombinationsrotationen skulle fortsätta förbruka ett
  garanterat misslyckat anrop per syskon.
- **Syskonsäkerhet**: ett syskon som redan är terminalt (bannlyst/
  credits_exhausted) eller redan befinner sig i en längre nedkylning skrivs
  aldrig över.
- **Exklusiv tillåtelselista**: att utöka `EGRESS_BUCKETED_LOCK_PROVIDERS` är
  ett uttryckligt ägarbeslut; ingen generell inkoppling (mönster
  #10334/#10419). Syskonfrågan binder samma tillåtelselista i stället för att
  upprepa den som en SQL-literal, så att en utökning förblir en ändring på en
  rad.
- **Rotation av egress-IP, i båda riktningarna**: uppslagsfönstret (24 timmar)
  är mycket bredare än TTL för egress-IP-cachen (5 min), så ”senast kända IP”
  är historik, inte aktuellt tillstånd. Om en anslutnings proxy roterade inom
  fönstret kan låsningen **missa** ett genuint delat IP (det registrerade IP:t
  är det nya, outtömda) — och symmetriskt kan den **kyla ned ett syskon som
  sedan dess har roterat bort** från det uttömda IP:t. Det andra fallet kostar
  syskonanslutningen ett nedkylningsfönster; båda accepteras som bästa möjliga
  begränsningar hos en historikbaserad uppslagning.
- **Kostnad**: två begränsade genomsökningar av `proxy_logs` (fönsterfiltrerade
  via `idx_pl_timestamp`), endast med 429-frekvens. Inget nytt index
  (migrering 134, YAGNI). Mätt på en DB-kopia med verklig trafik av måttlig
  storlek; en instans med hög genomströmning innehåller proportionellt fler
  rader i samma fönster.

## Andra motståndskraftiga funktioner

- **22 routingstrategier** (prioritet, viktad, round-robin, context-relay, fill-first, p2c, random, minst använda, kostnadsoptimerad, reset-aware, reset-window, expiry-first, headroom, quota-weighted, strict-random, auto, lkgp, context-optimized, cache-optimized, — [AUTO-COMBO.md](../routing/AUTO-COMBO.md)
- **Återställningsmedveten routing** (v3.8.0) — prioriterar anslutningar efter kvotåterställningstid.
- **Försämring av bakgrundsläge** — Svar API `background: true` försämrades till synkronisering med varning.
- **Dynamisk verktygsgränsdetektering** — backar leverantörer när verktygsantalets gränser når.
- **Nödfall** — kontrolleras av `OMNIROUTE_EMERGENCY_FALLBACK`; operatörer kan åsidosätta det från sidan Funktionsflaggor utan omstart.

---

## När OmniRoute själv är otillgänglig

Leverantörens strömbrytare, anslutningskylning och modelllåsning körs alla inuti gatewayen. Om klienten inte kan nå gatewayen får den ett anslutningsfel. OmniRoute kan inte fånga upp det misslyckandet. Klienten bestämmer om den ska försöka igen och vilket meddelande som ska visas.

OmniRoute tillhandahåller för närvarande ingen reserv på klientsidan och definierar ingen policy för det. Konfigurera valfri alternativ rutt i klienten eller framför gatewayen.

- `GET /api/health` kontrollerar liv utan autentisering.
- `GET /api/health/ping` kontrollerar beredskapen, inklusive om databasen svarar.
- `GET /api/monitoring/health` ger autentiserade uppringare en djupare hälsoöversikt.
- `omniroute launch <tool>` sonderar `/api/monitoring/health` innan klienten startas. Den kan starta en lokal gateway automatiskt. Med `--no-start` resulterar en oåtkomlig gateway i `GatewayUnreachable` och utgångskoden `69`.

För att koppla bort en klient från OmniRoute, följ [Återställ klientkonfiguration](../guides/UNINSTALL.md#revert-client-configuration).

---

## Felsökning

- En viktad kombination svarar med `503 all_targets_cooling_down` (`Retry-After` är angivet, `diagnostics.excluded` listar varje mål med `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → poolen är konfigurerad och ansluten, men varje mål är exkluderat av en resiliens-timer; varningen `[COMBO] Weighted selection: every target excluded before dispatch — …` anger orsakerna och återstående antal sekunder. Ett `404 no_executable_targets` från samma kombination innebär att ingen resiliens-timer var inblandad (inget kunde köras eller så misslyckades tillgänglighetskontrollen för varje konto). Inbyggt i `open-sse/services/combo/pinRecovery.ts` från exkluderingarna som samlas in i `targetResolution.ts`.
- Alla nycklar för en leverantör hoppas över → kontrollera både kretsbrytarens tillstånd OCH varje anslutnings `rateLimitedUntil`/`testStatus`.
- Leverantören är permanent exkluderad efter återställningsfönstret → kod läser rått `state` i stället för `getStatus()`/`canExecute()`.
- En nyckel misslyckas, andra bör fungera → föredra nedkylning av anslutningen framför kretsbrytaren.
- Endast en modell misslyckas → föredra modellspärr framför nedkylning av anslutningen.
- Tillståndet bör återställas automatiskt men gör inte det → kontrollera om det finns en framtida tidsstämpel och en lässökväg som uppdaterar ett utgånget tillstånd. Permanenta statusar kräver manuella ändringar.

---

## Bekräftat att modellen inte är tillgänglig

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` är avstängt som standard och kan aktiveras utan omstart. Det gäller beständiga OpenAI -anslutningar med en nyckel och kompatibla anslutningar med en verifierbar uppströms chattslutpunkt eller svarsslutpunkt. En explicit HTTP 404 måste identifiera den exakta modellen som skickas till uppströms. Två oberoende förfrågningar inom 24 timmar bekräftar frånvaro för den anslutningen, revisionen, slutpunkten och modellen. Bekräftelsen löper ut 30 dagar efter den andra observationen. Ett framgångsrikt svar som accepteras för samma omfattning rensar det, och ändringar av autentiseringsuppgifter eller slutpunkt ger den uppdaterade anslutningen en ny version. Prober kan fortfarande kontrollera modellen, och deras fel bidrar inte till bekräftelse.

Routing hoppar över bekräftade mål och kan fortfarande välja en annan anslutning eller ett kombinerat mål. Om inget mål fortfarande är kvalificerat på grund av bekräftad frånvaro, returnerar direktchatt `404 model_not_found`. Utgångsdatumet ger aldrig en klientvänd `Retry-After`. Katalogsynlighet och vanliga nedkylningar hanteras separat.

## Runtime state — agent snabbreferens

> Flyttade ordagrant från `AGENTS.md` → "Resilience Runtime State" (PR #12743) så att agentguiden håller sig under 40k kontextbudgeten. Det är den förtätade vyn som vänder mot agenten av sektionerna ovan; de numrerade avsnitten förblir den fullständiga referensen.

OmniRoute har tre relaterade men distinkta mekanismer för tillfälligt misslyckande. Håll deras räckvidd åtskilda vid felsökning av routingbeteende. Se [3-lagers resiliensdiagram](../diagrams/exported/resilience-3layers.svg) (källa: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) för en snabb karta.

### Leverantörs strömbrytare

**Omfattning** : hel leverantör, t.ex. `glm`, `openai`, `anthropic`.

**Ändamål** : sluta skicka trafik till en leverantör som upprepade gånger misslyckas på upstream/service nivån, så att en ohälsosam leverantör inte saktar ner varje begäran.

**Genomförande** :

- Kärnklass: `src/shared/utils/circuitBreaker.ts`
- Chat gate/execution ledningar: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Körtidsstatus API: `src/app/api/monitoring/health/route.ts`
- Delade omslag: `open-sse/services/accountFallback.ts`
- Tabell för kvarstående tillstånd: `domain_circuit_breakers`

**stater** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: normal trafik är tillåten.
- `DEGRADED`: tidig varningsbandets — fel har passerat nedbrytningströskeln men inte brytningströskeln ännu; trafiken flyter fortfarande, instrumentpaneler visar varningen. Ett giltigt anslutningstest eller ett tyst fönster utan något nytt fel returnerar det till `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` har fönstret).
- `OPEN`: leverantören är tillfälligt blockerad; uppringare får ett svar från leverantörens krets öppen eller kombinerad routing hoppar till ett annat mål.
- `HALF_OPEN`: timeout för återställning har förflutit; tillåta en sondbegäran. Framgång stänger brytaren, fel öppnar den igen.

**Standardvärden** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, konsumeras via `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` i `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` i `src/sse/handlers/chatHelpers.ts`). Helleverantörsbrytaren körs på `circuitBreakerThreshold` / `circuitBreakerReset`:

| Profil     | försämras kl | öppnar kl (`circuitBreakerThreshold`) | återställ (`circuitBreakerReset`) |
| ---------- | -----------: | ------------------------------------: | --------------------------------: |
| OAuth      |          `5` |                                   `8` |                             `60s` |
| API nyckel |          `7` |                                  `12` |                             `30s` |

En `local` profil (`2` -fel / `15s`) finns också i `PROVIDER_PROFILES`, men den är inte kopplad till brytaren: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) accepterar bara `oauth` eller `apikey`, och `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) returnerar en av dessa två (oregistrerade leverantörer får `apikey`).

`PROVIDER_PROFILES` definierar också `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) och `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, där de lokala värdena är inerta av samma anledning som ovan: dessa driver** fönsterporten för den globala leverantören för opt-in Cooldown** (`PROVIDER_COOLDOWN_ENABLED`, standard av) — en post på leverantörsnivå i `open-sse/services/providerCooldownTracker.ts` räknas bara som kylning efter `providerFailureThreshold` fel inuti `providerFailureWindowMs`, och kyls sedan för `providerCooldownMs`. De är NOT live-brytarens trösklar — ställer inte in dem förväntar sig breaker-beteende. Varje standard kan åsidosättas genom `OMNIROUTE_PROVIDER_BREAKER_*` och `OMNIROUTE_CIRCUIT_BREAKER_*` env vars; den runtime-exakta referenstabellen lever i `docs/architecture/RESILIENCE_GUIDE.md`.

Endast felstatusar på leverantörsnivå bör lösa ut leverantörsbrytaren:

```ts
(408, 500, 502, 503, 504);
```

Släpp inte hela leverantörens brytare för normala account/key/model fel som de flesta `401`, `403`, eller `429` fall. De hör vanligtvis till anslutningskylning eller modelllåsning. En generisk API-nyckelleverantör `403` bör kunna återställas om den inte klassificeras som ett terminal provider/account fel.

Brytaren använder lat återställning, inte en bakgrundstimer. När `OPEN` löper ut uppdaterar läsningar som `getStatus()`, `canExecute()` och `getRetryAfterMs()` tillståndet till `HALF_OPEN`, så att instrumentpaneler och kombo-kandidatbyggare inte fortsätter att utesluta en utgången leverantör för alltid.

### Anslutning Nedkylning

**Omfattning** : en leverantör connection/account/key.

**Ändamål** : hoppa över tillfälligt en dålig key/account samtidigt som andra anslutningar tillåts för samma leverantör att fortsätta betjäna förfrågningar.

**Genomförande** :

- Write/update sökväg: `src/sse/services/auth.ts::markAccountUnavailable()`
- Konto selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Nedkylningsberäkning: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Inställningar: `src/lib/resilience/settings.ts`

Viktiga fält om leverantörsanslutningar:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Under kontoval hoppas en anslutning över medan:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Nedkylningar är också lata: när `rateLimitedUntil` är i det förflutna blir anslutningen berättigad igen. Vid framgångsrik användning rensar `clearAccountError()` `testStatus`, `rateLimitedUntil`, felfält och `backoffLevel`.

Standardbeteende för nedkylning av anslutning:

- OAuth basnedkylning: `5s`.
- API-nyckelbasnedkylning: `3s`.
- API-nyckel `429` bör föredra uppströms tips om försök (`Retry-After`, återställningsrubriker eller tolkbar återställningstext) när de är tillgängliga.
- Upprepade återställningsbara fel använder exponentiell backoff:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Anti-thundering-flockskyddet förhindrar samtidiga fel på samma anslutning från att upprepade gånger förlänga nedkylningen eller dubbelinkrementera `backoffLevel`.

Terminaltillstånd är inte nedkylningar. `banned`, `expired` (som blir terminal först efter N avgränsade försök via `EXPIRED_RETRY_MAX`), och `credits_exhausted` är avsedda att förbli otillgängliga tills credentials/settings ändras eller en operatör återställer dem. Skriv inte över terminaltillstånd med transient nedkylningstillstånd.

### Modell Lockout

**Omfattning** : leverantör + anslutning + modell.

**Ändamål** : undvik att inaktivera en hel anslutning när bara en modell är otillgänglig eller kvotbegränsad för den anslutningen.

Exempel:

- Kvoteleverantörer per modell som returnerar `429`.
- Lokala leverantörer returnerar `404` för en saknad modell.
- Leverantörsspecifika mode/model -behörighetsfel som valda Grok lägen.

Modell lockout bor i `open-sse/services/accountFallback.ts` och låter samma anslutning fortsätta att tjäna andra modeller.

### Felsökningsvägledning

- Om alla nycklar för en leverantör hoppas över, inspektera både leverantörsbrytarstatus och varje anslutnings `rateLimitedUntil`/`testStatus`.
- Om en leverantör visas permanent utesluten efter återställningsfönstret, kontrollera om koden läser rå `state` istället för att använda `getStatus()`/`canExecute()`.
- Om en leverantörsnyckel misslyckas men andra borde fungera, föredra anslutningsnedkylning framför leverantörsbrytare.
- Om bara en modell misslyckas, föredra modelllåsning framför anslutningsnedkylning.
- Om ett tillstånd skulle återhämta sig själv, bör det ha en framtida timestamp/reset timeout och en lässökväg som uppdaterar utgånget tillstånd. Permanenta statusar kräver manuella autentiserings- eller konfigurationsändringar.

---

## TLS-fingeravtryck och stealth

Providerspecifik stealth (JA3/JA4, CCH, obfuskering) dokumenteras separat — se `docs/security/STEALTH_GUIDE.md` (git; kompileras inte in i `/docs`).

---

## Resilienstestning (Fas 8 · Block C)

Utöver enhetstester för resilienslogiken utsätter tre tester körtidsmiljön för
verkliga belastnings-/felförhållanden (alla integration/nightly — ingen blockerar PR:er):

| Test        | Vad                                                                                                                                                                                          | Kör                                      |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos       | Fake-upstream-nod injicerar verklig latens/reset/timeout/503; validerar att circuit breakern öppnas/återhämtar sig och att `checkFallbackError` klassificerar 503 som återställbar fallback. | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | ~500 strömmar per `createSSEStream` under `--expose-gc`; misslyckas om heapen växer bortom taket (OOM-skydd #3069).                                                                          | `npm run test:heap`                      |
| k6 soak     | Långvarig belastning mot `/api/monitoring/health`; tröskelvärden för p95/fel.                                                                                                                | `k6 run tests/load/k6-soak.js` (nightly) |

Orkestreras av `.github/workflows/nightly-resilience.yml` (cron + dispatch). I
standard-`test:integration` hoppar chaos och heap automatiskt över sig själva (utan `RUN_CHAOS_INT`/`--expose-gc`).

---

## Se även

- [Arkitekturguide](./ARCHITECTURE.md) — Systemarkitektur och interna detaljer
- [Användarguide](../guides/USER_GUIDE.md) — Providers, kombos, CLI-integration
- [Auto-Combo-motorn](../routing/AUTO-COMBO.md) — 16-faktorspoängsättning, lägespaket
