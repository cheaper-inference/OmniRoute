# Resilience Guide (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute har tre distinkta men relaterade motståndsmekanismer. Var och en har olika omfattning och syfte. Håll dem åtskilda när du felsöker routingbeteende.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Källa: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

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
- API-nyckel 429: föredrar uppströms `Retry-After` /reset headers/parseable återställningstext
- Backoff: `baseCooldownMs * 2 ** failureIndex`

**Fördröjning för ett nytt försök per leverantör.** Leverantörens detaljsida har en** Försök fördröjning igen** välj (Auto, 15s upp till 1h). Den sparar `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, genom `PATCH /api/resilience`). När ett hastighetsgränsfel inte ger någon uppströms-försökstips, ersätter det värdet den skalade backoffen för leverantören och återställer `backoffLevel` till 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Företräde för ett hastighetsbegränsat fel, högst först: uppströms återförsökstips, sedan per anslutning `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, sedan fördröjningen för återförsök per leverantör, sedan env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, sedan den skalade backoffen. Auto tar bort fältet. Det påverkar bara skälet till gränsen, aldrig terminaltillstånd.

**Internt `Retry-After` tak per leverantör.** En valfri `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (heltal, 1–2592000, `PATCH /api/resilience`, tom som standard) begränsar en intern NEW väntning som kommer från uppströms `Retry-After` huvudet: connection/model nedkylningen i `checkFallbackError()`, den interna väntan som läses av strömmande och icke-strömmande felvägar (`internalRetryAfterMs`), pausen för nyckelhälsa och nedkylningen av Codex. Det löser sig till den effektiva profilen som `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Regler:

- Endast väntar som skapats efter att inställningen har sparats är begränsade; cooldowns som redan lagrats upphör att gälla vid sin ursprungliga tidpunkt.
- Med taket inställt läses `Retry-After` strikt: positiva hela sekunder eller ett framtida HTTP datum. `60junk`, `-1`, `0`, `1.5` och utgångsdatum kasseras, och en giltig `X-RateLimit-Reset` gäller då fortfarande med sin ursprungliga varaktighet (den är aldrig begränsad).
- Explicita regelnedkylningar, de dagliga (TPD), vecko- och sessionskvotvägarna, body/`RetryInfo`-tips och den syntetiska gateway-omställningen håller sina egna deadlines.
- `Retry-After` som skickas tillbaka till klienter begränsas inte av den här inställningen, med eller utan ett värde, i både strömmande och icke-strömmande fel: den förblir som uppströms skickade den, endast med förbehåll för `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- En leverantör utan värde behåller det tidigare beteendet exakt. Det finns ingen funktionsflagga.

**Anti-dundrande flockvakt:** förhindrar samtidiga fel från att förlänga nedkylningen eller dubbelinkrementera `backoffLevel`.

**Concurrency-limit 429:or klättrar inte uppför backoff-stegen.** En `429` vars kropp rapporterar en samtidighetsgräns ("för många samtidiga förfrågningar", "samtidsgräns", "gräns för parallell begäran", GLM `并发数过高`) betyder att kontot är friskt men upptaget. `checkFallbackError()` returnerar anledning `concurrency_limited`: misslyckas över till nästa anslutning nu, kyl den här för en fast `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) eller uppströms-försökstipset, håll `backoffLevel` oförändrad och ställ in `skipProviderBreaker`. Ett uttryckligt kvotorgan vinner fortfarande, så ett organ som också matchar ett kvotmönster förblir en kvotdom. Detektion: `looksLikeConcurrencyLimit()` i `src/shared/utils/classify429.ts`; dom: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (brytarens `FailureKind`) är oförändrad och läser fortfarande `rate_limit` för dessa kroppar.

**Streama innehållsstånd kyler inte kontot.** När content-stall watchdog (`open-sse/utils/streamHandler.ts`) ger upp på en stream som inte skickade någon modellutdata i tid, registrerar `markAccountUnavailable()` felet på anslutningen men ställer ingen nedkylning: stallen tillhör den begäran, oftast en lång resonemangsväng utan utdata ännu. Operatörer kan välja tillbaka med `resilienceSettings.streamStallCooldown.enabled` (standard `false`).

**Opt-in latenssignal för val av `p2c` konto.** Varje skickat försök registrerar dess tid-till-första-byte och resultat per anslutning (och per anslutning +-modell) i ett rullande fönster i minnet: de senaste 20 proven inom 15 minuter (`open-sse/services/connectionLatencyTracker.ts`, inspelad från `safeLogEvents()` i `src/sse/handlers/chatHelpers.ts`). När `resilienceSettings.p2cLatency.weight` är över `0` (intervall 0-20, standard `0` = av), summerar `compareP2CConnections()` i `src/sse/services/auth.ts` till `weight` poäng för varje kandidat i paret. Hälften av det kommer från latens som ett förhållande till den snabbare kandidaten (dubbelt så långsam tar hela hälften) och hälften från rullande felfrekvens. Termen gäller endast när båda kandidaterna har minst 3 prover, så nya konton straffas inte, och dess tak förblir under de kvotblockerade och kvoterade påföljderna. Den regeln innebär att ett långsamt konto fortsätter att vinna oavgjort mot en som aldrig har prövats, så den oprövade aldrig får sina första prover. `p2cLatency.oneSidedFloorMs` (intervall 0-600000, standard `0` = av) väljer en ensidig jämförelse: när bara en kandidat har 3 sampel, tar den latensstraffet om dess genomsnittliga TTFB är över golvet, mätt mot golvet (två gånger golvet tar hela hälften), plus dess felfrekvenshalva. Den oprövade kandidaten straffas aldrig. Den lägger inte till någon egen krets: misslyckade konton hanteras fortfarande av nedkylnings-, lockout- och breaker-lagren. Ställ in den med `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`, eller `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` för att lägga till det ensidiga golvet.

**Resoneringsramar startar om budgeten för innehållsstall.** En resonemangsmodell kan tänka i minuter före sin första synliga token: Claude strömmar `thinking_delta` ramar vars tanketext kan vara tom, och Responses API strömmar det ena resonemangsobjektet efter det andra. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) känner igen dessa ramar och vakthunden startar om sin budget på var och en istället för att avbryta turnen. De är fortfarande inte modellutgångar, så en sväng som slutar med enbart resonemang rapporteras fortfarande som tom, och en sväng som stoppar resonemang och bara skickar hjärtslag snubblar fortfarande vakthunden.

Kiro binära `reasoningContentEvent` ramar med en icke-tom signatur bevarar denna resonemangsaktivitet genom executorn som ett tomt `reasoning_content` delta. Signaturen vidarebefordras inte. Metadata, ofullständiga ramar och tomma signaturer startar inte om innehållsbudgeten; den oberoende timeouten för aktiv ström och klientavstängning gäller fortfarande (`open-sse/executors/kiro/reasoning.ts`).

**Terminaltillstånd (NOT nedkylningar):**

- `banned` — ställs in av banned-keyword / account-ban upptäckt (se [BAN_DETECTION](../security/BAN_DETECTION.md) ). Uppströms avslag per begäran (`request_rejected`, t.ex. Anthropic OAuth 403 "Request not allowed") ställer aldrig in det: de räknas per anslutning och modell och tar den modellen ur rotation med en växande nedkylning som är begränsad till `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h), eller kyler anslutningen när ingen modell är känd — `open-sse/services/requestRejectedStreak.ts`
- `expired` (övergår till terminal efter begränsade försök — `EXPIRED_RETRY_MAX = 3` med exponentiell backoff — så att övergående OAuth fel kan självläka innan kontot avaktiveras permanent)
- `credits_exhausted`

Dessa kvarstår tills autentiseringsuppgifterna ändras eller en operatör återställer dem. Skriv inte över terminaltillstånd med transient nedkylningstillstånd.

**Lat återhämtning:** när `rateLimitedUntil` är förbi blir anslutningen berättigad igen. Vid framgångsrik användning rensar `clearAccountError()` alla felfält.

### Avbryta kylning per anslutning (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` håller en anslutning routbar genom varje övergående fel. Felet är fortfarande registrerat (`lastError`, `errorCode`), men:

- ihållande kylning fastnar aldrig: `buildMergedConnectionUpdate()` i `src/lib/db/providers.ts` tappar en framtida `rateLimitedUntil`, en transient `testStatus` (`unavailable` / `rate_limited`) och `backoffLevel` genom `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), vilken författare som än producerade dem; `setConnectionRateLimitUntil()` är en no-op;
- aktivering av flaggan rensar det som redan fanns kvar, och `clearCoolingForOptedOutConnections()` sveper sådana rader vid start;
- modelllåsningar (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex child (codex/spark) nedkylningar, den anslutningsomfattade strömbrytaren, den kombinerade nedkylningsspåraren per anslutning, kontosemaforblocket och rate-limit-hanterarens uppströms paus alla läser `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2s cache).

Terminaltillstånd (`banned`, `expired`, `credits_exhausted`, `deactivated`) tar fortfarande bort anslutningen, och det gör även Claude "block extra usage" spend guard (`lastErrorSource: "extra_usage"`), vilket är operatörens policy snarare än kylning. Leverantörsomfattande mekanismer (leverantörens strömbrytare, leverantörens nedkylningsfönster) påverkas inte.

### Claude OAuth användningsvägg: körfält med lägre prioritet +-återställning av sessionsgräns

**Omfattning:** en anslutning för Claude-abonnemang (OAuth). Båda funktionerna är** opt-in per anslutning** (Redigera anslutning → Claude sektion → `lowPriorityMode` / `autoLimitReset` i `providerSpecificData`, båda standard av) och spegla Claude Code `/low-priority` och `/limit-reset`-kommandon (trådkontrakt hämtat från Claude Code 2.1.263).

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

**Omfattning:** Codex och Claude-prenumerationsanslutningar (OAuth).** Välj att delta** : `bankedResetAutoApply` inställningen är avstängd och i `dry-run` läge som standard (Settings → AI → Auto-apply banked resets).

**Ändamål:** spendera bankåterställningar på egen hand när ett konto träffar en användningsvägg, istället för att vänta på att en operatör ska trycka på "Lös in" på sidan Leverantörsgränser.

| Kredittyp (`creditTypes`) | Vad är inlöst                                      | Där det går                                        |
| ------------------------- | -------------------------------------------------- | -------------------------------------------------- |
| `codexCredits`            | Codex återställ krediter                           | bakgrundsjobb, var 60:e s                          |
| `claudeCredits`           | Claude-anslag (`GRANT` krediter)                   | bakgrundsjobb, var 60:e s                          |
| `claudeSessionReset`      | Claude veckovis session-gräns återställning (ovan) | sökväg, genom samma policy som växlingen per konto |

**Genomförande:**

- Rent beslut (en regeluppsättning för båda vägarna): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Bakgrundsjobb: `src/lib/services/bankedResetAutoApply.ts` (startade i `src/instrumentation-node.ts`)
- Claude request-path gate: `src/lib/usage/claudeSessionResetPolicy.ts`, registrerad genom `setClaudeLimitResetPolicy()` i `open-sse/services/claudeLimitReset.ts`
- Historia, kepsar och webhook: `src/lib/usage/bankedResetAudit.ts`
- Historik API: `GET /api/settings/banked-reset-auto/history?limit=50` (hanteringsaut.)

**Beslutsordning** (den första felaktiga regeln är den registrerade orsaken):

1. Funktion av, kredittyp av eller konto utanför räckvidd (`accountScope` `all` / `selected` plus `connections`-kartan per konto).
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

**Ändamål:** ha en multi-turn agent (Claude Code, aider, custom agents) på samma konto över förfrågningar, vilket minskar kontextförlust över flera konton och upprepade kallstarts 429s på leverantörer med sessionstillstånd per konto.

**Genomförande:**

- TTL upplösning: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Nya pins: `fill-first`, `priority` och `cost-optimized` fäster en ny session till det första kvalificerade kontot i prioritetsordning (hoppar över konton vid deras samtidighetstak), så lägre prioriteter förblir endast failover. `expiry-first` med `expiryFirstOrder: "deadline"` fäster den till kontot vars kvot återställs först. De andra kontostrategierna, och `expiry-first` i sin standard- `rate` ordning, fäster det på det minst nyligen använda kontot (`startsNewSessionsOnLru()`).
- Rubrikextraktion (generisk, valfri leverantör): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Beständig pin-tabell: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Inställning: `sessionAffinityTtlMs` (global TTL i ms, `0` inaktiverar) — `src/lib/db/settings.ts`. Omdöpt från Codex-only `codexSessionAffinityTtlMs` genom migration `124_generic_session_affinity_ttl.sql`, som överför alla tidigare konfigurerade Codex TTL som ny standard.

Före #7274, `resolveSessionAffinityTtlMs()` hårt bailed till `0` för alla leverantörer utom `codex`, så TTL inställningen (och sessionshuvuden) hade ingen effekt någon annanstans även om pinningsmekanismen och headerextraktionen redan var leverantörs-agnostisk. Korrigeringen tog bort den tidiga återkomsten; TTL gäller nu enhetligt för alla leverantörer som en gång satt globalt över `0`.

De tre sessionsaffinitetshuvudena vidarebefordras aldrig uppströms. — exekutorer bygger sina egna uppströmshuvuden från början snarare än att passera klienthuvuden, så detta förblir endast ett internt korrelations-id.

### Failover efter en återkallad referens (`revokedCredentialFailover`)

**Omfattning:** en klientbegäran (varje mål i en kombinationsbegäran delar den). Opt-in; absent eller `any-account` behåller standard failover.

**Ändamål:** när ett konto svarar med en återkallelseklass 401 (`token_invalidated`, `token_revoked`, en avvisad uppdateringstoken, ett inaktiverat konto), spelar standardroutern upp begäran på nästa konto. För OAuth platser som delar en uppströms-arbetsyta (till exempel flera ChatGPT Business/Team-platser), spelar det upp en konversation som startade på den återkallade plats på en syskonplats i samma arbetsyta. Operatörer som hellre vill använda 401:an kan begränsa eller stänga av den failover.

- Inställning: `revokedCredentialFailover: { mode, providers }` — `mode` är `any-account` (standard), `other-workspace` (hoppa över konton med samma `providerSpecificData.workspaceId`, värdet Codex skickar som `chatgpt-account-id`) eller `none` (inget annat konto hos leverantören; klienten får 401). `providers` åsidosätter `mode` per leverantörs-id. Schema: `src/shared/validation/settingsSchemas.ts`; upplösning: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Tillämpning: `src/sse/handlers/chat/revokedCredentialFailover.ts` (klassificerare och begäran-omfattad vakt), kopplad till `handleSingleModelChat` i `src/sse/handlers/chat.ts`. Ett kombinationsmål som vaktblockeringen besvaras lokalt med `revoked_credential_failover_blocked`, en kod med förfrågningar, så att kontot som den aldrig ringde inte kyls ner.
- Endast failover på begäran ändras. Det återkallade kontot är fortfarande markerat med `markAccountUnavailable` och uppdateringssökvägen som tidigare, och en senare begäran dirigeras normalt. Konton utan ett arbetsyte-id behandlas aldrig som att de delar ett; använd `none` när det är för tillåtande.

Regressionsskydd: `tests/unit/revoked-credential-failover.test.ts`.

### Exklusiva leasingavtal för anslutning av hanterade sessioner

**Omfattning:** en aktiv hanterad HTTP client/session äger en kvalificerad OmniRoute anslutning.

**Ändamål:** tillhandahålla varaktigt exklusivt anslutningsägande för kunder som behöver ett hårt routingstängsel över förfrågningar. Detta skiljer sig från sessionsaffinitet, som är en mjuk kontinuitetspreferens: ett exklusivt hyresavtal kvarstår i livscykeltillståndet i SQLite, upprätthåller globala unika aktiva ägare och aktiva anslutningar och avvisar en inaktuell generation innan leverantören skickas.

Funktionen är opt-in per API nyckel. En hanterad nyckel måste ha `lease:exclusive` omfattningen och en explicit icke-tom `allowedConnections` lista. Alla HTTP klienter kan använda livscykelslutpunkten; inget klientnamn, användaragent, leverantör, OAuth-metod eller modell krävs. Hyresavtalet äger en anslutning, inte en modell, så en modelländring behåller bindningen medan anslutningen förblir normalt kvalificerad. Regler för normal modell, kvot, hälsa, nedkylning och godkännandelista förblir auktoritativa och kan överföra samma generation till en annan gratis kvalificerad anslutning.

Livscykeln är `POST /api/v1/session-leases` med JSON-åtgärderna `acquire`, `renew` och `release`. Hanterade slutledningsbegäranden presenterar det opaka `X-OmniRoute-Lease-Owner` värdet och exakta `X-OmniRoute-Lease-Generation`. Ägaren använder `vlo_` följt av 43 base64url-tecken; endast dess SHA-256 hash lagras. Varje sista sändningsstängsel binder också den autentiserade API nyckeln ID och aktiv anslutning ID. Hyreskontrollrubriker tas bort från loggar, kvarhållna ögonblicksbilder av begäran och uppströms executor-rubriker.

Om ordinarie routing har kvalificerade hanterade kandidater men varje ledig kandidat är upptagen av ett utländskt aktivt hyresavtal, returnerar OmniRoute HTTP `429`, lease-capacity-unavailable-kod, en väntande-på-kapacitet-tillstånd och en begränsad `Retry-After` härledd från det tidigaste relevanta utgången. Vanlig tom kvalificering är inte leasingstrid och behåller sin befintliga routingfelsemantik.

Relaterade mekanismer förblir separata:

- OAuth sessionsbeläggning är processlokal mjuk distribution för OAuth konton.
- Kontosemaforer beviljar tillstånd för begäran om samtidighet och avslutas när en begäran slutförs.
- Exklusiva leasingavtal för hanterade sessioner är hållbart livscykelägande med ett generationsstängsel.

---

## 3. Modelllåsning

**Omfattning:** leverantör + anslutning + modell trippel.

**Nyckelomfattning efter status:** den felaktiga statusen avgör vilken nyckel en lockout skriver till (`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — en kvot eller rättighetssignal — lås** kvotfamilj** : för codex hela `codex` / `spark` -omfattningen (varje `gpt-5*` modell av anslutningen), för andra leverantörer `getQuotaScopedModelForProvider()`.
- `404` låser den kala modellen (`getModelLockKey()` smalnar `not_found`).
- Alla andra status — `5xx` transport/server fel och OmniRoute:s egen syntetiserade `502` från kvalitetsvalidering — låser** exakt** endast provider/connection/model tupel. En dålig stream på en modell är inte bevis på kontots kvot; före denna regel tog ett tomt svar på `codex/gpt-5.6-luna` bort varje `gpt-5*` modell av den anslutningen från routing i 2–30 minuter (eskalerande) medan dess kvot var orörd.
- En anropares explicita `scope` alternativ vinner alltid (Antigravity passerar `"exact"`).

**Ändamål:** undvik att inaktivera en hel anslutning när bara en modell är otillgänglig eller kvotbegränsad.

**Exempel:**

- Kvoteleverantörer per modell returnerar 429
- Lokala leverantörer returnerar 404 för en saknad modell
- Leverantörsspecifika mode/model -behörighetsfel (t.ex. Grok lägen)

**Genomförande:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Modell Cooldowns Dashboard (v3.8.0)

UI: Inställningar → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Listar aktiva låsningar med: leverantör, anslutning, modell, orsak, expiresAt. Operatörer kan manuellt återaktivera en modell från kortet.

**REST API:**

- `GET /api/resilience/model-cooldowns` — lista aktiva lockouter
- `DELETE /api/resilience/model-cooldowns` — manuell återaktivering. Kropp: `{provider, connection, model}`. Auth: ledning.

### Cooldown Manager

UI: Övervakar → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

En sida för varje anslutning som är ute av routing av en övergående anledning, istället för att öppna varje leverantörssida. Den listar anslutningsnedkylningar, modelllåsningar och terminaltillstånd, rensar dem per anslutning, för ett urval eller för alla anslutningar hos en leverantör, och redigerar de mest anpassade nedkylningsreglerna: `streamStallCooldown.enabled` och OAuth / API-nyckeln `connectionCooldown` basnedkylning och maximala backoff-steg (sparad genom `PATCH /api/resilience`). Terminaltillstånd (`banned`, `expired`, `credits_exhausted`) listas men rensas aldrig här.

De** Felnedkylningsregler** kortet på samma sida redigerar operatörens felregler (`settings.providerErrorRules`) och per-leverantörens catch-all-standardvärden (`settings.providerErrorDefaults`) till och med `PATCH /api/settings` — se "Operator-deklarerade regler" under §7 för hur de matchar. Varaktigheter är standard (ingen explicit nedkylning), 30 min, 1 timme, 5 timmar, 24 timmar eller anpassade 1 till 43 200 minuter (30 dagar).

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: management):

- `GET /api/resilience/cooldowns[?provider=]` — anslutningar med status, återstående nedkylning, backoff-nivå, senaste feltyp och modelllåsningar (inga referenser)
- `POST /api/resilience/cooldowns` — body `{connectionIds: string[]}` eller `{all: true, provider?}`; returnerar `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Lockout-inställningar UI + success-decay recovery (v3.8.23)

Modelllåsning gick från alltid-på hårdkodat beteende till en fullt konfigurerbar, opt-in-funktion med ett eget inställningskort och en självläkande återställningsväg.

**Inställningskort:** Inställningar → Model Lockout (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`). Detta är** distinkt** från skrivskyddad `ModelCooldownsCard` ovan (som endast _listar_ aktiva låsningar) — det nya kortet _konfigurerar parametrarna_. Standardvärden live i `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`):

| Miljö                   | Standard                         | Menande                                                                |
| ----------------------- | -------------------------------- | ---------------------------------------------------------------------- |
| `enabled`               | `false`                          | Master toggle — modell lockout är** av som standard** .                |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Uppströmsstatusar som räknas som ett fel med modellomfattning.         |
| `baseCooldownMs`        | `120_000` (120 s)                | Initial spärrtid för det första felet.                                 |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Cap på den eskalerade nedkylningen.                                    |
| `maxBackoffSteps`       | `10`                             | Max exponentiell backoff-eskaleringssteg.                              |
| `useExponentialBackoff` | `true`                           | Huruvida upprepade misslyckanden eskalerar nedkylningen exponentiellt. |

Inställningarna kvarstår genom det normala inställningsarkivet och valideras via schemat för resiliensinställningar; kortet klämmer `baseCooldownMs`/`maxCooldownMs` (med `maxCooldownMs ≥ baseCooldownMs`) och `maxBackoffSteps`.

**Framgång-förfall återhämtning:** återhämtning är** inte** rent timers utgång. Ett hälsosamt svar gör att modellens misslyckande räknas tillbaka så att en modell som återställts i mitten av fönstret slutar eskalera (och rensas) innan dess timer gjorde det. På ett lyckat kombinationsmål anropar `open-sse/services/combo.ts` `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`), vilket** halvor** den lagrade `failureCount` (`Math.floor(failureCount / 2)`); när den når `0` raderas lockoutposten helt. Motparten `recordModelLockoutFailure()` ökar antalet (och eskalerar nedkylningen) på fel inom eskaleringsfönstret. Detta framgångsförfall är ett tillägg till det vanliga timerförfallodatumet — vilken väg som helst kan återaktivera en modell.

### Cross-Key Model Cooldown (opt-in, av som standard)

**Omfattning:** provider + -modell, över varje connection/key hos den leverantören.

**Ändamål:** stoppa ett enstaka övergående uppströmsavbrott från att multipliceras med storleken på nyckelpoolen. När flera distinkta nycklar från en leverantör svarar på samma modell med ett övergående serverfel, bränns bara varje försök på samma fel genom att rotera genom de återstående nycklarna. När vakten väl löser sig kyler den modellen på ALL nycklar under en kort period så routing går vidare till en syskonmodell eller mål omedelbart; andra modeller på samma leverantör förblir kvalificerade.

**Genomförande:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), inspelad från `markAccountUnavailable()` i `src/sse/services/auth.ts`, konsulterad av `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` i `open-sse/services/accountFallback.ts`, och raderad av `clearModelLock()`, `decayModelFailureCount()` (hälsosamt svar) och `clearAllModelLockouts()`. `scanTransientModelLock()` och combo cooldown-hjälparen klassificerar anledningen till `cross_key_model_cooldown` som övergående för korta väntetider för återförsök.

**Invarianter:**

- Av om inte `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (standard `false`).
- Reser endast efter >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (standard `2`)** distinkt** `connectionId` s misslyckas med samma `(provider, model)` med en kvalificerande status inom `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (standard `120000`).
- En nyckel som misslyckas upprepade gånger snubblar aldrig den; felfönstret återställs när nedkylningen löser ut.
- `429` räknas aldrig, även om det är listat; endast transienta 5xx-koder accepteras (standard `502,503,504`).
- Nedkylningstiden är `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (standard `45000`); utgången är lat och inaktuella failures/entries beskärs vid läsning och skrivning, med en avgränsad karta så att tillståndet inte kan läcka minne.
- Valfritt leverantörsfilter: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (kommaseparerade kanoniska id, avaktivera = alla leverantörer).

Regressionsskydd: `tests/unit/cross-key-model-cooldown.test.ts`.

**Ange:** lockout hålls** i minnet** (per process `Map` s av `ModelLockoutEntry` nycklade av `provider:connectionId:model`, exakt-omfattning låser av `provider:connectionId:exact:model`), inte kvarstår till DB — de går förlorade vid omstart. _inställningarna_ är kvar; den aktiva lockouten _tillstånd_ är tillfällig.

---

## 4. Kvotandelskontroll av samtidighet (v3.8.36)

Prenumerationskonton (GLM, MiniMax, etc.) accepterar ofta endast ~ 1–3 samtidiga förfrågningar; överskrider det utlöser 429s och nedkylningar. Detta är akut under** kvotandel** (`qtSd/…`) combos, där flera API nycklar delar ett uppströmskonto. Tre lager håller ett delat konto från att översvämmas.

### Samtidighetstak per anslutning (`max_concurrent`)

Varje leverantörsanslutning kan deklarera ett `max_concurrent`-tak (`provider_connections.max_concurrent`, inställt i anslutningsmodal / API / DB). Lämna det tomt utan gräns. Detta är den enda ratten som driver serialiseringslagret under — ställ in det på kontots verkliga samtidighet (t.ex. GLM ~ 1, MiniMax ~ 2).

I en combo med en ordnad strategi passeras ett mål vars anslutningar är i topp, medan ett annat mål kan betjäna begäran. När ett steg inte namnger någon anslutning, väljer leverantörens kontostrategi bland de anslutningar som fortfarande har en plats. När ingen kan, eller när kombinationen har ett enda mål, väntar ett steg som namnger ingen anslutning på en plats. Ett steg som namnger sin anslutning, eller att strategin expanderar till ett mål per anslutning, väntar inte om inte dess leverantör har sin egen kontokö: när varje steg hoppas över på detta sätt är svaret `429 concurrency_limited`. Med `queueDepth` över `0` på combo, väntar båda typerna av steg upp till `queueTimeoutMs` för en plats innan combo går vidare.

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
- **Exakt modell-nyckelmatchning:** nyckeln är modellsträngen som skickas till executorn efter routningsupplösningen — normalt det blotta uppströmsmodell-id (`glm-5`), inte ett `provider/model` alias på klientsidan (`zai/glm-5` matchar inte `glm-5`). Värden är positiva heltal samtidigt-begäran tak.
- **Lokal kö, ingen upptäckt:** överflödiga förfrågningar köar lokalt med den befintliga queue/timeout semantiken (skrivna `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL`-tillträdesfel). OmniRoute upptäcker eller sluter inte uppströms policy — den tillämpar de exakta tak som operatören konfigurerat. En mättad modellgrind inaktiverar aldrig leverantören och skapar aldrig en permanent modelllåsning; uppströms 429/cooldown/fallback beteende förblir felbackspärren.
- **Per anslutning, per process omfattning:** caps är per databasanslutning och hålls i minnet, så två anslutningar som återanvänder samma uppströms API nyckel koordinerar inte med varandra.
- **Okonfigurerad betyder oförändrad:** Om du utelämnar kartan (eller lämnar instrumentpanelsfältet tomt) läggs ingen modellport till. Exempelkonfiguration utan att hävda någon universell leverantörsgräns:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Daglig begäran per anslutning (`rpd`)

`rateLimitOverrides.rpd` begränsar hur många chattförfrågningar en anslutning skickar per dag. Ställ in den i anslutningsmodal (** Hastighetsgränsen åsidosätter → RPD** ) eller genom API; `0` eller ett tomt fält betyder inget tak:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Återställa:** `rolling` (standard) räknar de senaste 24 timmarna; `fixed` börjar en ny dag på `rpdResetTime` (UTC, standard `00:00`).
- **Fönster:** `rpdWindowHours` (1–24, standard 24) förkortar perioden som locket täcker. Att rulla räknar så många timmar tillbaka. Fast räknar fönster med den längden från `rpdResetTime` och börjar därifrån varje dag: `5` från `00:00` återställs vid 05, 10, 15, 20 och 00 h.
- **Vad räknas:** varje chattförsök som lämnats till leverantören, misslyckade sådana och instrumentpanelsmodelltester ingår. En begäran som den lokala kön vägrar ger tillbaka sin plats.
- **Vid mössan:** anslutningen får `rate_limited_until` = nästa återställning, och begäran går till ett annat konto eller kombinationsmål. Med ingen kvar får klienten ett hastighetsgränsfel. Det är en lokal vägran: inget brytarfel, ingen modelllåsning.
- **Byte av lock** lyfter paus den gamla skrev och behåller räkningen. En längre nedkylning som ställts in av leverantören förkortas eller hävs aldrig.
- **Starta om:** räkningar hålls i `key_value` (namnutrymme `rpdCounters`), skrivs inom 15 sekunder och vid avstängning.

### Serialisering av begäran om kvotdelning

När en utsändning av kvotandelar riktar sig till en anslutning som deklarerar en positiv `max_concurrent`, kommer samtidiga förfrågningar till det** konto** serialiseras genom en semafor per anslutning (nyckel `qsconn:<connectionId>`): överflödiga förfrågningar** vänta i kön** istället för att översvämma kontot. Det är det** misslyckas öppna** — en mättad kö eller timeout fortsätter utan en lucka snarare än att någonsin avvisa en sändningsbar begäran. Växla in** Inställningar → Resilience → Kvotandel per anslutning samtidighet** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, standard på). Utan ett `max_concurrent` tak är beteendet oförändrat.

> Rutningsgrinden för kvotandel (`selectQuotaShareTarget`, DRR + P2C) är själv felöppen och _avprioriterar_ endast en at-cap-anslutning — med en pool med en enda anslutning som den inte kan begränsa, så denna semafor är vad som faktiskt innehåller översvämningen.

### Combo nedkylningsmedveten försök igen

För varje kombinationsstrategi utom round-robin, fusion och pipeline (när den är aktiverad), väntar en begäran som skulle kristallisera en 429:a för en SHORT transient nedkylning och skickar ut den på nytt istället för att returnera 429 — Detta täcker Gemini-klass TPM/RPM fönster (~ 60s retry-after) på en-bo-modeller, t.ex. nå en prisgräns per modell. Avgränsas av `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) i** Inställningar → Resilience** ; `COMBO_COOLDOWN_WAIT_*` env vars ställer in standardinställningarna tills ett värde sparas där. Den väntar aldrig på `quota_exhausted` (låst till midnatt) eller auth/not-found skäl. Med `comboTimeoutMs` inställt startar inte en väntan som inte kan avslutas före den deadline (#18998): kombinationen svarar på en gång med sitt terminalsvar istället för en `COMBO_TIMEOUT` 504.

Ett mål vars lås togs ut medan ett långsammare mål fortfarande vägrade är redan ledigt, så kombinationen startar en extra runda på en gång istället för att vänta på den långsammare. Den extra rundan räknas inte mot `maxAttempts`, men dess samtal räknas mot `maxGlobalAttempts`. Om det misslyckas är nästa väntan på målen som fortfarande var låsta när den startade, och den väntan räknas. Det finns ingen extra runda när ingen väntan är tillåten, eller när `comboTimeoutMs` lämnar kortare tid än den senaste omgången tog.

Round-robin använder fortfarande denna väntan på en native-Codex-sväng som är fäst vid en anslutning.

En combo kan välja bort med `config.comboCooldownWaitEnabled: false`. Endast bokstavlig `false` inaktiverar dessa delade kombinationsväntningar (nedkylning efter avsändning och circuit-open/model-lock-väntningar före avsändning) och deras förlängning av timeout för vänta-budget. Saknas eller `true` bevarar den globala policyn; `true` kan inte aktivera globalt inaktiverad väntan. En explicit `targetTimeoutMs` vinner fortfarande. Detta borttagande ändrar inte den separata inbyggda Codex-vändningen före leverans.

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

## 7. Uppströms statusåterställning (felangivna kvotfel)

**Omfattning:** en uppströms gateway som rapporterar tillfällig kvotutmattning med fel HTTP status.

**Ändamål:** korrigera en vilseledande status BEFORE klassificering, så att nedströmskonsumenter (reservmotor, combo-aggregation, det klientinriktade svaret) ser felets sanna omprövningsbara natur.

Vissa gateways signalerar TEMPORARY kvoten är slut med en HTTP status som inte går att försöka igen. `agentrouter.org` returnerar `403` (ibland `400`) med en kinesisk kropp (`用户额度不足` / `额度不足`) istället för standarden `429`. Klienter som Claude Code behandlar `403` som permanent och avbryter sessionen, och utan korrigering skulle reservmotorn klassificera den som `AUTH_ERROR` istället för en kvothändelse.

**Genomförande:**

- Registry + matcher: `open-sse/config/upstreamStatusRestatement.ts` — en lista per leverantör av regler (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), matchad via `applyStatusRestatement()`.
- Anropsplats: `providerFailure:` blocket i `open-sse/handlers/chatCore.ts` (runt linje 3654), precis efter `parseUpstreamError()` analyserar ett uppströmssvar med ett fel HTTP status (`!providerResponse.ok`), och innan någon klassificering körs, så att varje nedströmskonsument ser den korrigerade statusen. Fel inbäddade i en `200` SSE ström följer en separat, senare strömanalysväg och är** inte** täcks av denna krok idag — en känd begränsning, som ännu inte behövs för agentrouterns felstatus (som dyker upp som ett fel HTTP status).
- Berättigande för ett nytt försök: `429` är i `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`), så ett omarbetat fel medför ett verkligt försök igen istället för att visas som en död `403`.
- Den syntetiska `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) är bara vad det omarbetade svaret säger till** klient** ; det är inte i sig anslutningens interna cooldown/lockout varaktighet — som styrs separat av vilken mekanism som än hanterar det omarbetade felet (Connection Cooldowns eskalerande backoff, §2, bas `3s` för API-nyckelleverantörer; eller Model Lockout, §3, för leverantörer av kvot per modell som agentrouter). Routern kan bli berättigad att försöka igen internt tidigare än det 60-talsfönster den annonserar för klienten — avsiktligt utrymme, inte en bugg.

Permanenta fel (agentrouterns `无权访问模型` — ingen åtkomst till denna modell) återställs NEVER : `excludeMarkers` lägger in sitt veto mot regeln även när `textMarkers` träffar, så felet behåller sin ursprungliga status och ingenting gör om det för alltid. Den matchande leverantörsklassificeringsregeln (`agentrouter-model-access-denied` i `open-sse/config/providerErrorRules.ts`: `reason: "auth_error"`, `scope: "model"`, en `6h` deklarerad baskylning) konsulteras av `checkFallbackError` (`open-sse/services/accountFallback.ts`) _before_ den generiska apikey-kategorin `FORBIDDEN` early-return, gated on `honorsRuleLockScope(provider)` (#10334 — tillåt för närvarande agenten i `HONORS_RULE_LOCK_SCOPE_PROVIDERS` -listan i `providerErrorRules.ts`). Regelns deklarerade nedkylningsperiod på 6 timmar flyter igenom som `fallbackResult.baseCooldownMs`, men den matar fortfarande den befintliga lockoutvägen per modell-kvot (`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`, oförändrad av #10334 utom för nedkylningskällan): den kläms ner till operatörens `mlSettings.maxCooldownMs` (standard `1_800_000ms` / 30min), och låser ut _anledningsskälen till redan existerande hårdkodad `"forbidden"`, inte regelns `"auth_error"` —, bara nedkylningstiden följs från början, inte orsakssträngen. Själva anslutningen förblir aktiv; syskonmodeller på samma anslutning påverkas inte.

Omarbetade kvotfel (`额度不足`) når en leverantörsregel i produktionen (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope: "connection"`, ingen egen deklarerad nedkylning — persistensskiktets skalade backoff-standard gäller). Sedan #10334, förbrukade `scope` på `ProviderErrorRuleMatch` IS ände-till-ände, men** endast** för leverantörer i `HONORS_RULE_LOCK_SCOPE_PROVIDERS` -tillståndslistan (`providerErrorRules.ts` — idag endast `"agentrouter"`, gated via `honorsRuleLockScope()`). För varje annan leverantör förblir `scope` informativ, precis som tidigare #10334. `checkFallbackError` visar den matchade regelns omfattning som `fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()` (`src/sse/services/auth.ts`) är det delade skyddet som bekräftar att en `ruleScope` verkligen är säker att respektera som en anslutningsomfattande, självåterställande signal (scope `"connection"`, reason `quota_exhausted`, never `permanent`, never `creditsExhausted` — ett försvar mot ett framtida regelparningsomfång `"connection"` med ett permanent kontotillstånd). Två konsumenter kallar det:

- **Uthållighet** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): istället för att falla in i passthrough-leverantören** per modell** lockout-gren (agentrouter är `passthroughModels: true` → `hasPerModelQuota()` returnerar `true`), den gäller en** tillfällig nedkylning av anslutningen** — `testStatus: "unavailable"` + `rateLimitedUntil`, aldrig en terminalstatus (`credits_exhausted`/`banned`/`expired`) — så anslutningen återställs själv när nedkylningen upphör istället för att kräva en manuell återställning av autentiseringsuppgifter. Hoppat över för anslutningar med `disableCooling: true` (#2997): detta opt-out hoppar också över låsningen per modell, så anslutningen förblir routbar (se "Utval för kylning per anslutning" nedan).
- **Kombinerad routing med samma begäran** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): samma skydd markerar anslutningen till den inbyggda `exhaustedConnections` -uppsättningen, knappad `${provider}:${connectionId}`. Detta hoppar bara över ett återstående SAME-REQUEST-mål som _själv redan bär den exakta `connectionId`_ på sitt eget målobjekt (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` före `exhaustedConnections` uppslagningen) — en vanlig modell-lista-kombination, där syskonmål inte har någon egen nålad `connectionId` och en endast löses per huvudsvarets träff, aldrig träffen `X-OmniRoute-Selected-Connection-Id` träff. För det vanliga fallet är det verkliga skyddet mot att ett kvarvarande ben återanvänder det nyss uttömda kontot NOT denna uppsättning — det är persistensskiktet ovan (anslutningens `rateLimitedUntil` är nu i framtiden) kombinerat med samma skydd som undertrycker `transientRateLimitedProviders` för felet (se "Tvåstegsdesign" och kodkommentaren på `isAgentrouterConnectionQuotaScope` grenen i zq-låg omarkerad `combo.ts`, `targetExhaustion.ts` `allowRateLimitedConnection` :`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) slår NOT in för leverantörens återstående ben, så autentiseringsvalets `rateLimitedUntil` -filter (`src/sse/services/auth.ts:1238`) respekteras normalt och en kvarvarande etapp väljer antingen en annan, fortfarande kvalificerad agentrouter-anslutning eller misslyckas utan tillgängliga autentiseringsuppgifter — det tvingar sig inte tillbaka till anslutningen den här grenen.

### Tvåstegsdesign: statusomräkning, sedan klassificering

Statusomräkning (`upstreamStatusRestatement.ts`) och leverantörsklassificeringsregler (`open-sse/config/providerErrorRules.ts`, `providerRuleRegistry`) är separata register som både nyckel på leverantörs-ID och textmarkörer, men de körs på olika ställen och tjänar olika syften: omformulering skriver om HTTP statusen tidigt i `chatCore.ts`; klassificeringsregler väljer reserv `reason` och lås `scope` (`model` / `provider` / `connection`) inuti `checkFallbackError()` (`open-sse/services/accountFallback.ts`).

Klassificeringsregler ser bara fullständigt fel** text** (behövs för att matcha kroppsmarkörer som `额度不足`) för leverantörer listade i `FULL_TEXT_RULE_PROVIDERS` -godkännandelistan i `providerErrorRules.ts` — för närvarande endast `"agentrouter"`. För varannan** inbyggd katalog** leverantör, `checkFallbackError` visar `getProviderErrorRuleMatch` endast det strukturerade felet (`{code, type}`), vilket räcker för header/status/code-based -regler men är blind för brödtextmarkörer. Hjälparen `resolveRuleMatchBody()` utför det här valet: fullständig feltext för leverantörer med godkännandelista, det strukturerade felet annars. Lägger till en** inbyggt** leverantör till `FULL_TEXT_RULE_PROVIDERS` är en explicit opt-in per leverantör — den finns så att standardsökvägen för varje leverantör som inte finns på listan förblir byte-för-byte oförändrad.

En regels `scope` (`model` / `provider` / `connection`) är en separat opt-in från `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` visar den bara som `fallbackResult.ruleScope`, och nedströmskonsumenter hedrar den bara som något annat än en informationsetikett, för leverantörer i `HONORS_RULE_LOCK_SCOPE_PROVIDERS` -godkännandelistan i samma fil (gated via `honorsRuleLockScope()` — idag endast `"agentrouter"`). Se "Restated quota errors" ovan för vad en `scope: "connection"` matchning faktiskt gör när en leverantör är på den godkännandelistan.

**#11104 — operatörsdeklarerade regler kringgår båda godkännandelistorna.** En operatör kan deklarera en regel per leverantör vid körning via `settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) utan att redigera den här filen. Att skapa en operatörsregel bakom `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — tillståndslistor för att skydda** standard** beteendet hos inbyggda katalogregler — skulle göra inställningsmekanismen inert för alla leverantörer utom de som redan är listade där, eftersom att förklara regeln redan är operatörens explicita opt-in. `resolveRuleMatchBody()` och `honorsRuleLockScope()` kontrollerar båda `hasOperatorRuleForProvider()` först: en leverantör med en operatörsregel får den råa feltexten och får sin deklarerade `scope` uppfylld, oavsett om den också förekommer i någon av godkännandelistan.

**Operatörsdeklarerade regler** (`OperatorProviderErrorRule`): varje regel har en valfri `status` och en valfri `match` (en vanlig, skiftlägesokänslig delsträng av feltexten, aldrig en RegExp, så den kan inte orsaka ReDoS), och måste ställa in minst en av de två. När båda är inställda är de AND-ed; ett utelämnat fält matchar vad som helst, så `{match: "insufficient_quota"}` matchar vilken status som helst som bär den koden. Den första matchningsregeln vinner. `cooldownMs` accepterar upp till 30 dagar; högst 50 regler totalt.

**Catch-all standardinställningar** (`settings.providerErrorDefaults`, opt-in, inställd till `setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}` med `cooldownMs` från 1 minut till 30 dagar. En standard gäller endast när ingen operatörsregel och ingen inbyggd katalogregel matchar, och endast för 402, 403, 408, 429 och 5xx-fel. Request-shape-fel (400, 404, 409, 413, 422) och blotta 401:or behåller sin egen hantering. Utan explicit `reason` kommer orsaken från statusen, på samma sätt som `classifyError` gör det. Att deklarera en standard räknas som en operatorregel för `hasOperatorRuleForProvider()`, så dess `scope` (standard `"connection"`) respekteras. Den effektiva nedkylningen av en standard är den längre av dess `cooldownMs` och leverantörens egna återförsökstips (`Retry-After`, `x-ratelimit-reset` eller en återställningstips i kroppen, samma ledtråd som motorn respekterar när anslutnings-nedkylningsinställningen "använd uppströms återförsökstips" är på), så en standard kan sträcka ut ett kort uppströmstips men aldrig avbryta en riktig återställning. En explicit operatorregel behåller sin exakta `cooldownMs`. Varken en regel eller en standard förbigår anslutnings-nedkylningsskydden i `markAccountUnavailable`: en aktiv, längre nedkylning förkortas aldrig och en terminalstatus skrivs aldrig över. De inbyggda textdetektorerna som körs tidigare i `checkFallbackError` (krediter förbrukade, daglig kvot, konto avaktiverat) har fortfarande företräde för sina egna fraser.

**Känd gap — `providerRuleRegistry` konsulteras aldrig för HTTP 400.** `checkFallbackError`:s `BAD_REQUEST` gren klassificerar status 400 helt och hållet genom sina egna mönstermatriser (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS`, etc. i `accountFallback.ts`) och returnerar innan `configuredRule`/`getProviderErrorRuleMatch` -grenen ovanför den nås. En inbyggd katalogregel (eller en operatorregel) med `status: 400` är syntaktisk giltig men kommer aldrig att aktiveras. Ingen befintlig regel är inriktad på 400 idag, så ingenting i produktionen påverkas — men en framtida 400-regel behöver den här grenen beröras först, vilket är en större förändring än att lägga till en regel (den omklassificerar 400 för varje leverantör som redan förlitar sig på mönstermatrisbeteendet) och är utom räckvidden för en regeltillägg för en leverantör.

### Lägger till en ny gateway för kvotfel

1. Registrera en regelmatris i `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`). Håll `textMarkers` -leverantörsspecifik; återanvänd aldrig generiska engelska fraser som kolliderar med `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Du kan eventuellt registrera klassificeringsregler i `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) för att välja rätt låsomfång (`connection` för kontotäckande kvot, `model` för fel per modell). Det här steget träder bara i kraft i produktionen för leverantörer vars regler behöver den fullständiga feltexten (brödmarkörer): lägg till leverantörs-id:t till `FULL_TEXT_RULE_PROVIDERS` i samma fil — annars ger `checkFallbackError` bara regeln det strukturerade `{code, type}` felet och en brödtextregel kommer aldrig att matcha livetrafik. Regler som matchar rent på `status`/`headers` (som Opencodes eller Minimaxs) behöver inte denna opt-in. Separat, om regeln deklarerar `scope: "connection"` och avsikten är en verklig anslutningsomfattande nedkylning plus samma-begäran combo skip (inte bara en informationsetikett), lägg till leverantörs-id till `HONORS_RULE_LOCK_SCOPE_PROVIDERS` i samma fil — detta är vad som styr `isAgentrouterConnectionQuotaScope()` -style konsumtionen i `markAccountUnavailable()` (`src/sse/services/auth.ts`) och `applyComboTargetExhaustion()` (`open-sse/services/combo/targetExhaustion.ts`); utan den flyter `scope` fortfarande genom `fallbackResult.ruleScope` men ingenting påverkar den.
3. Lägg till enhetstester som speglar `tests/unit/upstream-status-restatement.test.ts` och `tests/unit/agentrouter-error-rules.test.ts` (inklusive de icke-permanenta / icke-krediter Utmattade vakterna, och — om leverantören behöver godkännandelistan — ett test som hävdar `resolveRuleMatchBody()` returnerar endast den fullständiga texten för den leverantören).

Inga ändringar av `chatCore.ts`, `classifyError` eller combo behövs.

#### Lås med utträdesskopa (#10880)

Leverantörer i `EGRESS_BUCKETED_LOCK_PROVIDERS` (opencode-familjen) behandlas som IP-bucketed uppströms (den opencode-fria nivån är IP-bucketed, inte konto-bucketed — se #9611): en status-429 klassificerad `quota_exhausted`** eller** `rate_limit_exceeded` kyler ner alla tillåtna familjeanslutningar vars senaste kända utgång IP matchar den misslyckade anslutningen, innan rotationen kan prova dem — och undviker N-1 garanterat misslyckade uppströmsanrop (samma form som #10460/#10525). `rate_limit_exceeded` ingår medvetet: på `markAccountUnavailable` vägen matchar de opencode-specifika reglerna aldrig (ingen headers/body lämnas till `checkFallbackError`, opencode inte i `FULL_TEXT_RULE_PROVIDERS`), så en 429 vars kropp bär prenumerationskvottexten ("månatlig användningsgräns nådd") klassificeras `quota_exhausted` av kvottextens fallback (`buildSubscriptionQuotaFallback`, `accountFallback.ts`, ever `status_429` -regeln) medan en kvottextfri 429 (vanlig hastighetsbegränsning) klassificeras via — `status_429` regeln som `rate_limit_exceeded` och fortfarande kyler ner IP familjen. För en godkänd leverantör är en IP-bucket rate limit samma signal som en förbrukad kvot. Ärliga gränser:

- **Bästa ansträngning** : låset löser anslutningens senast kända `egress_ip` från `proxy_logs` (24h-fönster, synkront, ingen cache). Kall cache (utgående IP aldrig sonderad) eller ingen rad → den misslyckade anslutningen kyls fortfarande av grenen (inspelad som idag), bara inget syskon är låst.
- **Aldrig terminal** : nedkylningen är ett förnyande kvotfönster (`testStatus: "unavailable"`); ett permanent tillstånd härleds aldrig från en IP-nivåsignal. `disableCooling` anslutningar hoppar över grenen helt.
- **Lås granularitetsändringar för den godkända familjen** : detta är en omfattningsändring, inte bara en syskonoptimering. opencode är en `passthroughModels` leverantör, så innan denna gren producerade en 429 en lockout per MODELL; den producerar nu en anslutningsnedkylning — inklusive för en operatör som kör en enda anslutning utan syskon alls. Det är granulariteten som opencode-regeltabellen redan deklarerar korrekt (`scope: "connection"`, `providerErrorRules.ts`), som aldrig har respekterats hittills eftersom opencode inte är i `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Grenen skriver den misslyckade anslutningens nedkylning + `backoffLevel` själv, vilket speglar den anslutningsomfattade agentroutergrenen, och returnerar — per-modellblocket och den generiska sökvägen nedan aldrig nås.
- **Combo ingår** : liksom agentrouter-grenen ignorerar scopet medvetet `persistUnavailableState`/`isCombo` -nedgraderingen som en combo-anropare tillämpar på en 429. En lockout per modell är inte en svagare form av denna scope, det är fel enhet: den säger ingenting om den uttömda IP, så kombinationsrotationen skulle fortsätta att bränna ett samtal per syskon.
- **Syskons säkerhet** : ett syskon som redan är terminal (banned/credits_exhausted) eller som redan är i en längre nedkylning skrivs aldrig över.
- **Exklusiv godkännandelista** : att bredda `EGRESS_BUCKETED_LOCK_PROVIDERS` är ett explicit ägarbeslut; inga generiska ledningar (mönster #10334/#10419). Syskonfrågan binder samma godkännandelista snarare än att upprepa den som en SQL literal, så att utöka den förblir en ändring på en rad.
- **Utgående IP rotation, båda riktningarna** : uppslagsfönstret (24h) är mycket bredare än egress-IP-cachen TTL (5 min), så "senast kända IP" är historik, inte aktuellt tillstånd. Om en anslutnings proxy roterade inom fönstret kan låset** miss** en genuint delad IP (den inspelade IP är den nya, outtömda) — och symmetriskt kan den** cool ett syskon som sedan roterat bort** från den utmattade IP. Det andra fallet kostar det syskon ett nedkylningsfönster; båda är accepterade bästa ansträngningsgränser för en historikbaserad uppslagning.
- **Kosta** : två avgränsade skanningar av `proxy_logs` (fönsterfiltrerade via `idx_pl_timestamp`), endast vid 429 frekvens. Inget nytt index (migrering 134 YAGNI). Mätt på en verklig trafik DB kopia av måttlig storlek; en instans med hög genomströmning innehåller proportionellt fler rader i samma fönster.

---

## Andra motståndskraftiga funktioner

- **22 routingstrategier** (prioritet, viktad, round-robin, context-relay, fill-first, p2c, slumpmässig, minst använda, kostnadsoptimerad, reset-aware, reset-window, expiry-first, headroom, quota-weighted, strict-random, auto, lkgp, context-optimized, cache-optimized, — [AUTO-COMBO.md](../routing/AUTO-COMBO.md)
- **Återställningsmedveten routing** (v3.8.0) — prioriterar anslutningar efter kvotåterställningstid.
- **Försämring av bakgrundsläge** — en Responses API förfrågan som går igenom Chat Completions förlorar `background: true` och slutförs synkront, med en varning i loggen. Leverantörer som använder Responses API direkt stöder det inte ännu: se [Felsökning](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Dynamisk verktygsgränsdetektering** — backar leverantörer när verktygsantalets gränser når.
- **Nödfall** — kontrolleras av `OMNIROUTE_EMERGENCY_FALLBACK`; operatörer kan åsidosätta det från sidan Funktionsflaggor utan omstart. Kombinerade mål och automatiserade sonder (dashboard-kontotestet, combo live-testet, bedömningar) klarar aldrig det, så ett test rapporterar det testade kontots eget fel.

---

## När OmniRoute själv är otillgänglig

Leverantörens strömbrytare, anslutningskylning och modelllåsning körs alla inuti gatewayen. Om klienten inte kan nå gatewayen får den ett anslutningsfel. OmniRoute kan inte fånga upp det misslyckandet. Klienten bestämmer om den ska försöka igen och vilket meddelande som ska visas.

OmniRoute misslyckas snabbt och skickar ingen automatisk reserv på klientsidan. Att skicka förfrågningar direkt till en leverantör medan gatewayen är nere skulle hoppa över budgetar, nyckelpolicyer, skyddsräcken och förfrågningsloggar, och skulle fakturera användarens eget leverantörskonto utan förvarning. För att använda en klient utan OmniRoute, byt den explicit:

- `omniroute config disconnect claude` (eller `codex`) pekar klienten tillbaka till sin egen leverantör. Den fungerar med gatewayen stoppad: den redigerar endast klientens konfigurationsfil och återanvänder säkerhetskopiorna i `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (eller `codex`) pekar klienten tillbaka till OmniRoute med inställningarna sparade medan den var ansluten.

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

<a id="runtime-state--agent-quick-reference"></a>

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
