# Resilience Guide (Română)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute are trei mecanisme de reziliență distincte, dar legate. Fiecare are un scop și un scop diferit. Păstrați-le separate atunci când depanați comportamentul de rutare.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Sursa: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

> **Prioritatea Env-vs-dashboard pentru comutările de reziliență.** Reziliența opt-in comută generată din mediu — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — furnizează doar _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Un boolean a persistat în `resilienceSettings` (Dashboard →** Setări → Reziliență** / `PATCH /api/resilience`, stocat în `key_value`) câștigă peste valoarea env: normalizarea (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) păstrează booleanul stocat ori de câte ori există unul. Setarea unui astfel de env var la `true` într-o implementare în care tabloul de bord deja salvat `false` prin urmare, nu schimbă nimic — răsturnați comutatorul** Setări → Reziliență** (sau ștergeți câmpul stocat).

## 1. Furnizor întrerupător de circuit

**Domeniu de aplicare:** întregul furnizor (de exemplu, `glm`, `openai`, `anthropic`).

**Scop:** opriți trimiterea de trafic către un furnizor care eșuează în mod repetat la nivelul upstream/service.

**Implementare:**

- Clasa de bază: `src/shared/utils/circuitBreaker.ts`
- Cablaj: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Stare API: `GET /api/monitoring/health`
- Resetează API: `POST /api/resilience/reset`
- Ambalaje: `open-sse/services/accountFallback.ts`
- masa DB : `domain_circuit_breakers`

**State:**

- `CLOSED` — trafic normal permis
- traficul `DEGRADED` — încă este permis, dar erorile ridicate ale furnizorului sunt urmărite; revine la `CLOSED` la succese suficiente, la un test de conexiune valid sau după cea mai lungă reținere `OPEN` pentru ultimul tip de eșec (valoarea sa `cooldownByKind`, altfel `resetTimeout`, × `maxBackoffMultiplier`, cel puțin o perioadă de răcire) fără un nou eșec
- furnizorul `OPEN` — blocat temporar; rutarea combinată îl omite
- `HALF_OPEN` — reset timeout a expirat; cererea de sondă permisă

**Valori implicite configurabile (`open-sse/config/constants.ts`, expuse în Dashboard → Settings → Resilience):**

| Clasă     | Degradat la | Se deschide la | Resetați timeout |
| --------- | ----------- | -------------- | ---------------- |
| OAuth     | 5 eșecuri   | 8 eșecuri      | anii 60          |
| Cheie API | 7 eșecuri   | 12 eșecuri     | 30 de ani        |

`degradationThreshold` controlează când un furnizor introduce `DEGRADED`; `failureThreshold` controlează când se deschide și este omis. `PROVIDER_PROFILES.local` (2 eșecuri / 15s) este definit în `open-sse/config/constants.ts` dar** încă neconectat** : `getProviderCategory()` returnează numai `oauth` sau `apikey`, astfel încât furnizorii locali folosesc profilul OAuth sau API-key.

**Coduri de călătorie:** numai stările la nivel de furnizor `[408, 500, 502, 503, 504]`. Efectuați NOT trip pentru erori la nivel de cont (majoritatea 401/403/429 — aparțin cooldown-ului sau blocării).

**Recuperare leneșă:** când `OPEN` expiră, `getStatus()`, `canExecute()`, `getRetryAfterMs()` reîmprospătează starea la `HALF_OPEN`. Aceleași citiri (și următorul eșec) reduc un `DEGRADED` învechit înapoi la `CLOSED`. Nu este nevoie de temporizator de fundal.

---

### Înscrieți-vă pentru răcirea globală a furnizorului (poarta ferestrei)

Un al patrulea,** înscriere** strat (`PROVIDER_COOLDOWN_ENABLED`, implicit** oprit** ) păstrează o memorie de solicitări încrucișate a furnizorilor care nu au eșuat în `open-sse/services/providerCooldownTracker.ts`, consultată prin rezoluția țintei combo, astfel încât solicitările combo consecutive nu mai redirecționează un furnizor care tocmai a eșuat. Intrările la nivel de furnizor onorează poarta ferestrei `PROVIDER_PROFILES` :

| Profil | călătorii după (`providerFailureThreshold`) | înăuntru (`providerFailureWindowMs`) | se răcește pentru (`providerCooldownMs`) |
| ------ | ------------------------------------------: | -----------------------------------: | ---------------------------------------: |
| OAuth  |                                        `10` |                              `15min` |                                   `5min` |
| API    |                                        `15` |                              `30min` |                                  `10min` |

Sub pragul se află furnizorul** nu** considerată răcire; un succes curăță fereastra. Intrările la nivel de conexiune (`provider:connectionId`) păstrează în schimb `minRetryCooldownMs → maxRetryCooldownMs` exponențial. Anulează: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Garda de regresie: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Cooldown conexiune

**Domeniu de aplicare:** furnizor unic connection/account/key.

**Scop:** omiteți o cheie greșită în timp ce alte conexiuni pentru același furnizor continuă să funcționeze.

**Implementare:**

- Marcați ca indisponibil: `src/sse/services/auth.ts::markAccountUnavailable()`
- Selecție: `getProviderCredentials*` în același fișier
- Calcul de răcire: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Setări: `src/lib/resilience/settings.ts`

**Câmpuri per conexiune:**

- `rateLimitedUntil` — timestamp până la expirarea perioadei de răcire
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — contor exponențial de backoff

**Timpurile de răcire implicite:**

- Baza OAuth : 5s
- Baza cheii API: 3s
- Cheia API 429: preferă textul de resetare `Retry-After`/reset headers/parseable în amonte
- Backoff: `baseCooldownMs * 2 ** failureIndex`

**Întârziere de reîncercare pentru fiecare furnizor.** Pagina de detalii a furnizorului are un** Reîncercați întârziere** selectați (Automat, 15s până la 1h). Salvează `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, prin `PATCH /api/resilience`). Când o eroare de limită a ratei nu prezintă nicio indicație de reîncercare în amonte, acea valoare înlocuiește backoff-ul scalat pentru furnizor și resetează `backoffLevel` la 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Prioritate pentru o eroare cu rată limitată, mai întâi cea mai mare: indiciu de reîncercare în amonte, apoi `providerSpecificData.rotationOverrides.rateLimitResetSeconds` per conexiune, apoi întârzierea reîncercării per furnizor, apoi env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, apoi retragerea scalată. Auto elimină câmpul. Afectează doar motivul pentru limita de rată, niciodată stările terminale.

**Plafon `Retry-After` intern per furnizor.** Un `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` opțional (întreg, 1–2592000, `PATCH /api/resilience`, gol în mod implicit) limitează o așteptare internă NEW care provine din antetul `Retry-After` din amonte: connection/model cooldown în `checkFallbackError()`, așteptarea internă citită de căile de eroare în flux și non-streaming (`internalRetryAfterMs`), întreruperea rotației și cooldown- Codex. Se rezolvă în profilul efectiv ca `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Reguli:

- Numai așteptările create după salvarea setării sunt limitate; cooldown-urile deja stocate expiră la momentul lor inițial.
- Cu plafonul setat, `Retry-After` este citit strict: secunde întregi pozitive sau o dată viitoare HTTP. `60junk`, `-1`, `0`, `1.5` și datele expirate sunt eliminate, iar un `X-RateLimit-Reset` valid se aplică în continuare cu durata inițială (nu este niciodată limitat).
- Reducerile explicite ale regulilor, căile zilnice (TPD), săptămânale și ale cotelor de sesiune, sugestiile body/`RetryInfo` și reformularea sintetică a gateway-ului își păstrează propriile termene limită.
- `Retry-After` trimis înapoi către clienți nu este limitat de această setare, cu sau fără o valoare, atât în erori de streaming, cât și în erorile de non-streaming: rămâne așa cum l-a trimis în amonte, sub rezerva `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Un furnizor fără valoare păstrează exact comportamentul anterior. Nu există niciun steag de caracteristică.

**Garda anti-tunet:** previne eșecurile concurente de la supraextinderea timpului de răcire sau creșterea dublă `backoffLevel`.

**Limitele de concurență 429 nu urcă pe scara de backoff.** Un `429` al cărui corp raportează o limită de concurență („prea multe solicitări simultane”, „limită de concurență”, „limită de cereri paralele”, GLM `并发数过高`) înseamnă că contul este sănătos, dar ocupat. `checkFallbackError()` returnează motivul `concurrency_limited`: treceți la următoarea conexiune acum, răciți-o pe aceasta pentru un `CONCURRENCY_LIMIT_COOLDOWN_MS` fix (1s) sau indiciu de reîncercare în amonte, păstrați `backoffLevel` neschimbat și setați `skipProviderBreaker`. Un organism de cotă explicit câștigă în continuare, așa că un organism care se potrivește și cu un model de cotă rămâne un verdict de cotă. Detectare: `looksLikeConcurrencyLimit()` în `src/shared/utils/classify429.ts`; verdictul: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` ( `FailureKind`-ul întrerupător) este neschimbat și încă citește `rate_limit` pentru aceste corpuri.

**Standurile de conținut în flux nu răcesc contul.** Când supraveghetorul de blocare a conținutului (`open-sse/utils/streamHandler.ts`) renunță la un flux care nu a trimis nicio ieșire a modelului la timp, `markAccountUnavailable()` înregistrează eroarea la conexiune, dar nu stabilește nicio perioadă de răcire: blocarea aparține acelei solicitări, de cele mai multe ori o întoarcere lungă de raționament fără încă o ieșire. Operatorii se pot înscrie din nou cu `resilienceSettings.streamStallCooldown.enabled` (implicit `false`).

**Semnal de latență de înscriere pentru selectarea contului `p2c`.** Fiecare încercare expediată înregistrează timpul până la primul octet și rezultatul pe conexiune (și pe modelul + de conexiune) într-o fereastră de rulare în memorie: ultimele 20 de mostre în 15 minute (`open-sse/services/connectionLatencyTracker.ts`, înregistrat de la `safeLogEvents()` în `src/sse/handlers/chatHelpers.ts`). Când `resilienceSettings.p2cLatency.weight` este peste `0` (interval 0-20, `0` = implicit dezactivat), `compareP2CConnections()` în `src/sse/services/auth.ts` adaugă până la `weight` puncte pentru fiecare candidat al perechii. Jumătate din aceasta provine din latență ca raport față de candidatul mai rapid (de două ori mai lent ia jumătatea completă) și jumătate din rata de eroare de rulare. Termenul se aplică doar atunci când ambii candidați au cel puțin 3 eșantioane, astfel conturile noi nu sunt penalizate, iar plafonul acestuia rămâne sub penalitățile blocate și epuizate de cotă. Nu adaugă nici un circuit propriu: conturile eșuate sunt încă gestionate de straturile de răcire, blocare și întrerupere. Setați-l cu `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`.

**Cadrele de raționament repornesc bugetul de blocare a conținutului.** Un model de raționament poate gândi câteva minute înainte de primul său simbol vizibil: Claude transmite cadre `thinking_delta` al căror text de gândire poate fi gol, iar răspunsurile API transmite un element de raționament după altul. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) recunoaște aceste cadre, iar watchdog-ul își repornește bugetul pentru fiecare în loc să anuleze turnul. Încă nu sunt ieșite de model, așa că o viraj care se termină doar cu raționament este în continuare raportată ca goală, iar o viraj care oprește raționamentul și trimite doar bătăile inimii declanșează în continuare câinele de pază.

Cadrele `reasoningContentEvent` binare ale Kiro cu o semnătură nevidă păstrează această activitate de raționament prin executant ca o deltă `reasoning_content` goală. Semnătura nu este transmisă. Metadatele, cadrele incomplete și semnăturile goale nu repornesc bugetul de conținut; timeout-ul independent de flux activ și anularea clientului încă se aplică (`open-sse/executors/kiro/reasoning.ts`).

**Stări terminale (NOT cooldowns):**

- `banned` — setat prin detectarea cuvintelor cheie interzise/interzicerea contului (vezi [BAN_DETECTION](../security/BAN_DETECTION.md) ). Refuzurile în amonte per cerere (`request_rejected`, de exemplu Anthropic OAuth 403 „Solicitarea nu este permisă”) nu le setează niciodată: sunt contorizate pe conexiune și model și scot modelul respectiv din rotație cu un timp de răcire în creștere limitat la `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h) sau răcește conexiunea atunci când nu se cunoaște niciun model — `open-sse/services/requestRejectedStreak.ts`
- `expired` (tranziții la terminal după reîncercări limitate — `EXPIRED_RETRY_MAX = 3` cu backoff exponențial — astfel încât erorile tranzitorii OAuth să se poată auto-vindeca înainte ca contul să fie dezactivat definitiv)
- `credits_exhausted`

Acestea persistă până când acreditările se schimbă sau un operator le resetează. Nu suprascrieți stările terminale cu starea de răcire tranzitorie.

**Recuperare leneșă:** când `rateLimitedUntil` este trecut, conexiunea devine din nou eligibilă. La utilizarea cu succes, `clearAccountError()` șterge toate câmpurile de eroare.

### Zidul de utilizare Claude OAuth : resetarea limitei de sesiune a benzii cu prioritate inferioară +

**Domeniu de aplicare:** o conexiune de abonament Claude (OAuth). Ambele caracteristici sunt** înscriere pe conexiune** (Editați conexiunea → Claude secțiunea → `lowPriorityMode` / `autoLimitReset` în `providerSpecificData`, ambele dezactivate implicit) și oglindiți comenzile `/low-priority` și `/limit-reset` ale codului Claude (contractul prin cablu capturat din Codul Claude 2.1.263).

**Implementare:**

- Clasificarea răspunsului + a mașinii de stat: `open-sse/services/claudeLowPriority.ts`
- Resetați clientul status/claim : `open-sse/services/claudeLimitReset.ts`
- Cârlig de execuție (injecție antet + reîncercare cu același cont): `open-sse/executors/base.ts::execute()`
- Opt-in persistente: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Declanșator:** peretele de utilizare de 5 ore — a `429` ale cărui anteturi poartă `anthropic-ratelimit-unified-status: rejected` și, atunci când contul este eligibil, `anthropic-ratelimit-unified-slow-offer: treatment`. Nimic nu este trimis înaintea acelui prim zid 429; o explozie 429 fără anteturi unificate parcurge calea normală de răcire.

**Banda cu prioritate inferioară** (`lowPriorityMode`):

- Pe peretele 429 executorul acceptă oferta și reîncercă imediat** aceleaşi** cont cu `anthropic-usage-limit: slow`; banda rămâne activă până la `anthropic-ratelimit-unified-reset` anunțat (+ 60s grace) și fiecare cerere din acea fereastră poartă antetul. 429 interceptat nu ajunge niciodată `handleChatCore`, deci conexiunea este** nu** pus în răcire și nu este rotit.
- `anthropic-ratelimit-unified-slow-status` la răspunsurile ulterioare: `active` / `not_needed` păstrează banda; `slot_busy` (429) sau un `529` așteptați `anthropic-ratelimit-unified-slow-retry-after` al serverului (implicit 20s, clamp 5–600s, ± 30% jitter) și reîncercați, delimitat de `anthropic-ratelimit-unified-slow-max-wait` (implicit 20 min, clamp 1 min–6 h) — după ce se termină banda și reacceptați a cool-10-minut blocuri. În plus, așteptarea este limitată de ceea ce rămâne din timpul de expirare a pornirii în amonte al cererii (`resolveFetchStartTimeout`, 10 min în mod implicit) minus o marjă de 5 s: fără acest plafon, așteptarea maximă implicită de 20 de minute ar supraviețui cererii, iar + ar fi întrerupt la jumătatea așteptării, arătând un `TimeoutError` în loc de sfârșitul grațios `max_wait`.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, o răsturnare a ferestrei de 5 ore sau `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (care se termină cu `extra_usage` pe orice statut, deoarece suprasolicitarea plătită acoperă acum peretele) capătă banda; răspunsul curge apoi către calea normală de răcire. `budget_exhausted` este reținut până la resetarea bugetului anunțată (≤ 8 zile).
- Verificarea peretelui rulează după reîncercări intra-încercări conduse de executant de 400 (editare context, cleme thinking/effort, auto-învățare param), astfel încât un perete 429 care iese la suprafață doar pe una dintre acele reîncercări este încă interceptat în loc să ajungă pe calea de răcire.
- Starea este în memorie per conexiune (o repornire costă un perete suplimentar 429 pentru a reaccepta).

**Resetarea limitei sesiunii** (`autoLimitReset`, încercat înaintea benzii când ambele sunt activate):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` bloc; când `arm: "reset"` și `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` cu `{ "program": "juniper_tide" }` (organizație UUID din `providerSpecificData.organizationUUID`, bootstrap fallback).
- `result: reset|not_limited` → cererea este reîncercată la viteză maximă (fără antet lent). `already_used` / `not_offered` memoise `next_available_at` (implicit o săptămână); orice eșec se retrage cu 15 minute. Resetarea are loc o dată pe săptămână și încă contează pentru limita săptămânală.

Gardieni de regresie: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Aplicați automat resetările bancare

**Domeniu de aplicare:** conexiuni cu abonament Codex și Claude (OAuth).** Înscrieți-vă** : setarea `bankedResetAutoApply` este dezactivată și în modul `dry-run` în mod implicit (Setări → AI → Aplicare automată a resetărilor bancare).

**Scop:** cheltuiește resetările bancare pe cont propriu atunci când un cont lovește un perete de utilizare, în loc să aștepți ca un operator să apese „Valorați” pe pagina Limitele furnizorului.

| Tip de credit (`creditTypes`) | Ceea ce este răscumpărat                                   | Unde rulează                                                    |
| ----------------------------- | ---------------------------------------------------------- | --------------------------------------------------------------- |
| `codexCredits`                | Codex resetează creditele                                  | job de fundal, la fiecare 60 de secunde                         |
| `claudeCredits`               | granturi bancare Claude (credite `GRANT` )                 | job de fundal, la fiecare 60 de secunde                         |
| `claudeSessionReset`          | Resetare săptămânală a limitei de sesiune Claude (mai sus) | calea cererii, prin aceeași politică ca și comutatorul per cont |

**Implementare:**

- Decizie pură (o singură regulă pentru ambele căi): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Lucrări de fundal: `src/lib/services/bankedResetAutoApply.ts` (începe în `src/instrumentation-node.ts`)
- Claude request-path gate: `src/lib/usage/claudeSessionResetPolicy.ts`, înregistrată prin `setClaudeLimitResetPolicy()` în `open-sse/services/claudeLimitReset.ts`
- Istoric, majuscule și webhook: `src/lib/usage/bankedResetAudit.ts`
- Istoric API: `GET /api/settings/banked-reset-auto/history?limit=50` (autentificare de gestionare)

**Ordin de decizie** (prima regulă eșuată este motivul înregistrat):

1. Funcția dezactivată, tipul de credit dezactivat sau contul în afara domeniului de aplicare (`accountScope` `all` / `selected` plus harta `connections` per cont).
2. În afara programului opțional UTC (`startHourUtc` > `endHourUtc` traversează miezul nopții).
3. Limite în ultimele 24 de ore: `maxPerAccountPerDay` (1), `maxPerDay` (3) și `minSpacingMinutes` (30) între oricare două răscumpărări.
4. Declanșator: o fereastră `session` sau `weekly` cu perete (se citește din `getQuotaWindowStatus().reachedThreshold`, nu `isAccountQuotaExhausted()`, care raportează doar un cont cu fiecare fereastră cheltuită) sau un credit care expiră în `expiringCreditHours` (24) pe un cont care a folosit cel puțin `expiringCreditMinUsedPercent` (50).
5. Protecție cu resetare naturală: omiteți când fereastra de 5 ore cu pereți se resetează în `sessionResetGuardMinutes` (90) sau fereastra săptămânală cu pereți în `weeklyResetGuardHours` (12).
6. Etajul săptămânal: omiteți o resetare de 5 ore când rămâne săptămânal este sub `weeklyFloorPercent` (10).
7. Modul `last-resort` : săriți în timp ce un alt cont din domeniul de aplicare al aceluiași furnizor are cel puțin `poolHeadroomPercent` (10) în ambele ferestre. Declanșatoarele de credit care expiră ocolesc acest lucru.
8. `dry-run` înregistrează un rând și nu răscumpără nimic; `last-resort` și `eager` răscumpără.

Lipsa datelor privind cotele nu deblochează niciodată o răscumpărare: o oră de resetare necunoscută sau o utilizare săptămânală omisă.

**resetarea sesiunii Claude :** cu funcția dezactivată sau `claudeSessionReset` dezactivat, comutatorul `autoLimitReset` per cont decide exact ca înainte. Cu ambele activate, funcția înlocuiește comutarile per cont: un cont în domeniu poate revendica numai atunci când politica o permite, iar în modul `dry-run` nu se face nicio revendicare.

**Siguranţă:** slujba valorifică cel mult un credit pe bifă, decide înainte de a lista credite (un cont omis nu este niciodată listat), folosește cheile de idempotence `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` și respinge un cont timp de 1 oră după o listare sau o răscumpărare eșuată. Fiecare decizie de răscumpărare, de eșec și de executare la uscat este scrisă în `audit_log` (`action: "bankedReset.redeem"`, fără simboluri sau coduri de credit); limitele sunt numărate din acele rânduri, astfel încât să supraviețuiască repornirilor. De asemenea, răscumpărările reușite declanșează webhook-ul `provider.reset_redeemed`.

Gardieni de regresie: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Afinitate sesiune (#7274)

**Domeniu de aplicare:** o sesiune client (antet `X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ) fixată la o conexiune, pt.** orice** furnizor.

**Scop:** păstrați un agent cu mai multe rânduri (codul Claude, asistență, agenți personalizați) în același cont în toate solicitările, reducând pierderea de context între conturi și 429 repetate de pornire la rece la furnizorii cu stare de sesiune per cont.

**Implementare:**

- rezoluție TTL : `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Pinuri noi: `fill-first`, `priority` și `cost-optimized` fixează o nouă sesiune la primul cont eligibil în ordinea priorităților (sărirea conturilor la limita de concurență), astfel încât prioritățile inferioare rămân doar pentru trecerea la erori. Celelalte strategii de cont îl fixează pe contul cel mai puțin folosit recent (`startsNewSessionsOnLru()`).
- Extragere antet (generic, orice furnizor): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Tabel de pin persistent: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Setare: `sessionAffinityTtlMs` ( TTL global în ms, `0` dezactivează) — `src/lib/db/settings.ts`. Redenumit din `codexSessionAffinityTtlMs` numai pentru Codex prin migrare `124_generic_session_affinity_ttl.sql`, care transferă orice Codex TTL configurat anterior ca noua versiune implicită.

Înainte de #7274, `resolveSessionAffinityTtlMs()` a transferat `0` pentru fiecare furnizor, cu excepția `codex`, astfel încât setarea TTL (și anteturile de sesiune) nu a avut niciun efect în altă parte, chiar dacă mecanismul de fixare și extragerea antetului erau deja agnostice de furnizor. Remedierea a eliminat acea revenire anticipată; TTL se aplică acum în mod uniform fiecărui furnizor odată setat global peste `0`.

Cele trei anteturi de afinitate de sesiune nu sunt niciodată redirecționate în amonte. Executorii — își construiesc propriile anteturi în amonte de la zero, mai degrabă decât să treacă anteturile clientului, astfel încât acesta rămâne doar un ID de corelare internă.

### Închiriere exclusivă de conexiuni de sesiune gestionată

**Domeniu de aplicare:** un HTTP client/session gestionat activ deține o conexiune OmniRoute eligibilă.

**Scop:** oferiți o proprietate durabilă exclusivă a conexiunii pentru clienții care au nevoie de un gard dur de rutare între solicitări. Aceasta diferă de afinitatea sesiunii, care este o preferință de continuitate ușoară: o închiriere exclusivă persistă starea ciclului de viață în SQLite, impune unicitatea globală a proprietarului activ și a conexiunii active și respinge o generație învechită înainte de expedierea furnizorului.

Caracteristica este opt-in pe cheie API. O cheie gestionată trebuie să aibă domeniul de aplicare `lease:exclusive` și o listă `allowedConnections` explicită nevide. Orice client HTTP poate folosi punctul final al ciclului de viață; nu este necesar un nume de client, utilizator-agent, furnizor, metodă OAuth sau model. Contractul de închiriere deține o conexiune, nu un model, astfel încât o schimbare de model păstrează obligația în timp ce conexiunea rămâne în mod obișnuit eligibilă. Regulile normale de model, cotă, sănătate, cooldown și liste de permise rămân autoritare și pot trece aceeași generație la o altă conexiune eligibilă gratuită.

Ciclul de viață este `POST /api/v1/session-leases` cu acțiuni JSON `acquire`, `renew` și `release`. Solicitările de inferență gestionate prezintă valoarea `X-OmniRoute-Lease-Owner` opac și `X-OmniRoute-Lease-Generation` exact. Proprietarul folosește `vlo_` urmat de 43 de caractere base64url; numai hash-ul său SHA-256 este stocat. Fiecare gard final de expediere leagă, de asemenea, cheia API ID autentificată și conexiunea activă ID. Antetele de control al leasingului sunt eliminate din jurnale, instantaneele cererilor reținute și antetele executorului din amonte.

Dacă ruta obișnuită are candidați gestionați eligibili, dar fiecare candidat liber este ocupat de un contract de închiriere activ străin, OmniRoute returnează HTTP `429`, codul de închiriere-capacitate indisponibilă, o stare de așteptare a capacității și un `Retry-After` limitat derivat din cea mai devreme expirare relevantă. Eligibilitatea goală obișnuită nu este o dispută de închiriere și își păstrează semantica existentă a erorilor de rutare.

Mecanismele conexe rămân separate:

- Ocuparea sesiunii OAuth este o distribuție soft locală de proces pentru conturile OAuth.
- Semaforele contului acordă permise de solicitare-concurență și se termină când o solicitare este finalizată.
- Închirierile de sesiune gestionate exclusiv sunt o proprietate durabilă pe ciclul de viață cu un gard generațional.

---

## 3. Blocarea modelului

**Domeniu:** tripletul provider + conexiune + model.

**Domeniul în funcție de status:** statusul care a eșuat decide cheia în care scrie blocarea
(`resolveLockoutScope()` în `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — un semnal de cotă sau drepturi — blochează **familia cotei**:
  pentru codex, întregul domeniu `codex` / `spark` (fiecare model `gpt-5*` al
  conexiunii), iar pentru ceilalți provideri `getQuotaScopedModelForProvider()`.
- `404` blochează modelul simplu (`getModelLockKey()` restrânge `not_found`).
- Orice alt status — erori de transport/server `5xx` și `502` sintetizat de OmniRoute
  în urma validării calității — blochează doar tuplul **exact**
  provider/conexiune/model. Un flux defect pentru un model nu oferă dovezi despre
  cota contului; înainte de această regulă, un singur răspuns gol pentru
  `codex/gpt-5.6-luna` elimina din rutare fiecare model `gpt-5*` al acelei conexiuni
  timp de 2–30 de minute (cu escaladare), în timp ce cota sa rămânea neafectată.
- Opțiunea explicită `scope` a apelantului are întotdeauna prioritate (Antigravity
  transmite `"exact"`).

**Scop:** evitarea dezactivării unei conexiuni întregi atunci când un singur model este indisponibil sau limitat de cotă.

**Exemple:**

- Provideri cu cote per model care returnează 429
- Provideri locali care returnează 404 pentru un model lipsă
- Eșecuri de permisiuni specifice providerului pentru mod/model (de exemplu, modurile Grok)

**Implementare:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Tabloul de bord pentru perioadele de așteptare ale modelelor (v3.8.0)

Interfață: Settings → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Afișează blocările active cu: provider, conexiune, model, motiv, expiresAt. Operatorii pot reactiva manual un model din card.

**API REST:**

- `GET /api/resilience/model-cooldowns` — listează blocările active
- `DELETE /api/resilience/model-cooldowns` — reactivare manuală. Corp: `{provider, connection, model}`. Autentificare: management.

### Managerul perioadelor de așteptare

Interfață: Monitoring → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

O singură pagină pentru fiecare conexiune care nu mai este disponibilă pentru rutare dintr-un motiv tranzitoriu, în loc să
deschidă pagina fiecărui provider. Listează perioadele de așteptare ale conexiunilor, blocările modelelor și
stările terminale, le șterge pentru fiecare conexiune, pentru o selecție sau pentru toate conexiunile unui provider
și editează cele mai utilizate reguli pentru perioadele de așteptare: `streamStallCooldown.enabled` și perioada de așteptare de bază
`connectionCooldown` și numărul maxim de pași de backoff pentru conexiunile OAuth / cu cheie API (salvate prin
`PATCH /api/resilience`). Stările terminale (`banned`, `expired`, `credits_exhausted`) sunt
listate, dar nu sunt șterse niciodată de aici.

Cardul **Reguli pentru perioadele de așteptare ale erorilor** de pe aceeași pagină editează regulile pentru erorile operatorului
(`settings.providerErrorRules`) și valorile implicite generale per provider
(`settings.providerErrorDefaults`) prin `PATCH /api/settings` — consultați „Reguli declarate de operator”
din §7 pentru modul în care sunt potrivite. Duratele sunt Implicit (fără perioadă de așteptare explicită), 30 de minute,
1 oră, 5 ore, 24 de ore sau o valoare personalizată între 1 și 43.200 de minute (30 de zile).

**API REST** (`src/lib/resilience/cooldownManager.ts`, autentificare: management):

- `GET /api/resilience/cooldowns[?provider=]` — conexiuni cu status, perioada de așteptare rămasă,
  nivelul backoff, ultimul tip de eroare și blocările modelelor (fără credențiale)
- `POST /api/resilience/cooldowns` — corp `{connectionIds: string[]}` sau
  `{all: true, provider?}`; returnează `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Interfața pentru setările blocării modelelor + recuperarea prin reducerea succesului (v3.8.23)

Blocarea modelelor a trecut de la un comportament mereu activ, hardcodat, la o funcție complet configurabilă,
activată opțional, cu propriul card de setări și o cale de recuperare cu autoreparare.

**Card de setări:** Settings → Model Lockout
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
Acesta este **distinct** de `ModelCooldownsCard` disponibil doar pentru citire de mai sus (care doar
_ listează_ blocările active) — noul card _configurează parametrii_. Valorile implicite
se află în `DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`):

| Setare                  | Implicit                         | Semnificație                                                                  |
| ----------------------- | -------------------------------- | ----------------------------------------------------------------------------- |
| `enabled`               | `false`                          | Comutator principal — blocarea modelului este **dezactivată implicit**.       |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Statusurile upstream care sunt considerate eșecuri pentru domeniul modelului. |
| `baseCooldownMs`        | `120_000` (120 s)                | Durata inițială a blocării pentru primul eșec.                                |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Limita perioadei de așteptare escaladate.                                     |
| `maxBackoffSteps`       | `10`                             | Numărul maxim de pași de escaladare prin backoff exponențial.                 |
| `useExponentialBackoff` | `true`                           | Dacă eșecurile repetate escaladează exponențial perioada de așteptare.        |

Setările sunt persistate prin magazinul normal de setări și validate prin schema setărilor de reziliență; cardul limitează
`baseCooldownMs`/`maxCooldownMs` (cu `maxCooldownMs ≥ baseCooldownMs`) și `maxBackoffSteps`.

**Recuperarea prin reducerea succesului:** recuperarea nu constă **doar** în expirarea temporizatorului. Un
răspuns sănătos reduce treptat numărul de eșecuri al modelului, astfel încât un model care și-a revenit
în timpul intervalului să nu mai escaladeze (și să fie deblocat) înainte de expirarea temporizatorului. Pentru o țintă combo
reușită, `open-sse/services/combo.ts` apelează `decayModelFailureCount()`
(`open-sse/services/accountFallback.ts`), care **înjumătățește** `failureCount` stocat
(`Math.floor(failureCount / 2)`); când ajunge la `0`, intrarea de blocare este ștearsă complet. Contrapartea
`recordModelLockoutFailure()` incrementează numărul (și escaladează perioada de așteptare) pentru eșecurile din intervalul de escaladare. Această reducere prin succes se adaugă expirării simple a temporizatorului —
oricare dintre cele două căi poate reactiva un model.

**Stare:** blocările sunt păstrate **în memorie** (instanțe `Map` per proces, cu chei
`ModelLockoutEntry` de forma `provider:connectionId:model`, iar blocările cu domeniu exact de forma
`provider:connectionId:exact:model`), nu sunt persistate în
baza de date — se pierd la repornire. _Setările_ sunt persistate; _starea_ activă a blocării este efemeră.

---

## 4. Controlul concurenței cotelor de partajare (v3.8.36)

Conturile de abonament (GLM, MiniMax, etc.) acceptă adesea doar ~ 1–3 solicitări concurente; depășirea acesteia declanșează 429s și cooldown-uri. Acest lucru este acut sub** cotă-cotă** (`qtSd/…`) combo, în care mai multe chei API partajează un cont în amonte. Trei straturi împiedică inundarea unui cont partajat.

### Limită de concurență pe conexiune (`max_concurrent`)

Fiecare conexiune de furnizor poate declara un plafon `max_concurrent` (`provider_connections.max_concurrent`, setat în modal de conexiune / API / DB). Lăsați-l gol fără limită. Acesta este singurul buton care conduce stratul de serializare de mai jos — îl setează la concurența reală a contului (de exemplu GLM ~ 1, MiniMax ~ 2).

### Limite de concurență pe model (`modelConcurrency`)

În plus, o conexiune poate declara plafoane de concurență exacte pentru fiecare model în interiorul hărții sale `rateLimitOverrides` :

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Setați-l în modal de conectare (** Limita ratei depășește → limitele de concurență pe model** , câte un `model=cap` pe linie) sau prin `PATCH /api/providers/[id]` cu aceeași formă JSON. Semantică cheie:

- **La nivel de conexiune vs specific pentru model:** `maxConcurrent` rămâne plafonul comun la nivelul întregii conexiuni. Când se aplică ambele, ambele porți sunt achiziționate atomic în aceeași poartă compozită (`global → provider → account → model`); comportamentul efectiv este limita aplicabilă mai strictă.
- **Potrivire exactă model-cheie:** cheia este șirul de model transmis executorului după rezoluția de rutare — în mod normal, id-ul modelului în amonte (`glm-5`), nu un alias `provider/model` la nivelul clientului (`zai/glm-5` nu se potrivește `glm-5`). Valorile sunt plafoane de cereri concurente cu numere întregi pozitive.
- **Codă locală, fără descoperire:** solicitările în exces sunt în coadă local cu semantica queue/timeout existentă (erori de admitere `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` tastate). OmniRoute nu descoperă sau deduce politica în amonte — impune plafoanele exacte configurate de operator. O poartă de model saturată nu dezactivează niciodată furnizorul și nu creează niciodată o blocare permanentă a modelului; Comportamentul 429/cooldown/fallback în amonte rămâne salvarea erorii.
- **Per-conexiune, per-proces domeniu:** limitele sunt pentru fiecare conexiune de bază de date și sunt păstrate în memorie, astfel încât două conexiuni care reutilizează aceeași cheie API în amonte nu se coordonează între ele.
- **Neconfigurat înseamnă neschimbat:** omiterea hărții (sau lăsarea câmpului tabloului de bord necompletat) nu adaugă nicio poartă de model. Exemplu de configurare fără a afirma vreo limită universală a furnizorului:

```text
glm-5=1
glm-4.7=3
```

### Serializarea cererii de cotă de partajare

Când o trimitere de cotă-share vizează o conexiune care declară un `max_concurrent` pozitiv, solicitările concomitente către acel** cont** sunt serializate printr-un semafor per conexiune (cheie `qsconn:<connectionId>`): solicitări în exces** așteaptă la coadă** în loc să inunde contul. Este** fail-deschide** — o coadă saturată sau timeout continuă fără un slot, mai degrabă decât să respingă vreodată o solicitare care poate fi expediată. Comutați** Setări → Reziliență → Concurență de cotă per conexiune** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, implicit activat). Fără o limită `max_concurrent` comportamentul este neschimbat.

> Poarta de rutare cu cotă-share (`selectQuotaShareTarget`, DRR + P2C) este ea însăși deschisă prin eșec și doar _deprioritizează_ o conexiune at-cap — cu un pool de conexiune unică pe care nu-l poate limita, astfel încât acest semafor este ceea ce conține de fapt inundația.

### Reîncercare combinată care ține cont de cooldown

Pentru fiecare strategie combo (atunci când este activată), o solicitare care ar cristaliza un 429 pentru o răcire tranzitorie SHORT îl așteaptă și retrimite în loc să returneze 429 — acest lucru acoperă ferestrele TPM/RPM din clasa Gemini (~ 60s retry-after) pe combo-uri cu mai multe modele, de ex. limită. Delimitat de `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) în** Setări → Reziliență** . Nu așteaptă niciodată din motive `quota_exhausted` (blocat până la miezul nopții) sau auth/not-found. Cu `comboTimeoutMs` setat, o așteptare care nu se poate termina înainte de acel termen nu începe (#18998): combo răspunde imediat cu răspunsul său terminal în loc de un `COMBO_TIMEOUT` 504.

O combinație poate renunța cu `config.comboCooldownWaitEnabled: false`. Numai `false` literal dezactivează aceste așteptări combinate partajate (răcire după expediere și așteptări circuit-open/model-lock înainte de expediere) și extensia de etaj de expirare a bugetului de așteptare. Lipsă sau `true` păstrează politica globală; `true` nu poate activa așteptarea dezactivată la nivel global. Un `targetTimeoutMs` explicit încă câștigă. Această renunțare nu modifică așteptarea separată de pre-expediere a codului nativ-Codex.

Aceeași poartă acoperă cazul înainte de expediere (#16319): atunci când fiecare țintă a unui combo este omisă înainte de orice încercare, deoarece modelul său se află într-un blocaj tranzitoriu scurt, calea zero-tentativă așteaptă blocarea sub aceleași plafoane și re-expediază, în loc să răspundă la un `503 ALL_TARGETS_SKIPPED` fără indicii. Când nu este permisă nicio așteptare (plafon, încercare sau buget epuizat sau funcția dezactivată), răspunsul terminalului se actualizează la `429 rate_limit_error` care transportă `retry_after` / `reset_at` de la cea mai devreme expirare a blocării tranzitorii; Blocările de cotă, de autentificare și negăsit păstrează 503 fără indicii.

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

## 5. Controlul admiterii în coada de cereri (v3.8.49 · issue #6593)

**Domeniu**: coada locală de limitare a ratei per furnizor+conexiune (`open-sse/services/rateLimitManager.ts`, susținută de Bottleneck), cu un nivel sub cele trei mecanisme de mai sus.

**`maxWaitMs` limitează așteptarea în coadă; `executionMaxWaitMs` limitează execuția.**
Cele două sunt separate în mod deliberat și niciuna nu o alimentează pe cealaltă.

`resilienceSettings.requestQueue.maxWaitMs` este **bugetul de așteptare în coadă**: acoperă așteptarea unui slot de la furnizor și apoi starea în QUEUED, iar cronometrul său este anulat în momentul în care jobul părăsește QUEUED și începe execuția (`rateLimitManager.ts`, `wrappedFn`). O cerere care îl depășește nu ajunge niciodată la upstream. Valoare implicită 30000ms, furnizată de `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` în `src/lib/resilience/settings.ts` și fixată de `tests/unit/ratelimit-admission-control-6593.test.ts`, astfel încât o modificare a acesteia face acel test să devină roșu, în loc să lase acest paragraf să devină în tăcere depășit.

`resilienceSettings.requestQueue.executionMaxWaitMs` este ceea ce Bottleneck primește ca `expiration` a jobului, al cărui cronometru pornește abia după lansare. Este o plasă de siguranță pentru executorii fără un timeout propriu către upstream și este ridicat la timeout-ul propriu de începere a fetch-ului al executorului atunci când acesta este mai lung, astfel încât nu poate întrerupe un răspuns sănătos aflat în desfășurare. Valoare implicită 600000ms (10 min).

Alimentarea bugetului cozii în `expiration` este ceea ce obișnuia să omoare gateway-urile ne-incrementale la mijlocul execuției — acestea rulează legitim minute întregi înainte de primii octeți — și este motivul pentru care o expirare este raportată ca `code: "RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504), în timp ce bugetul cozii poartă codul de timeout al cozii. Suprascrieți oricare dintre ele prin `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) sau din panoul de control (**Setări → Reziliență**). Ambele sunt limitate la 1ms–24h la normalizare.

**Precedență, pentru ambele:** variabila de mediu furnizează doar valoarea _implicită_. O valoare persistentă în `resilienceSettings.requestQueue` (panou de control / patch API, stocată în `key_value`) are prioritate față de aceasta, iar un `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` per conexiune are prioritate față de aceasta. Prin urmare, setarea variabilei de mediu pe un deployment care are deja o valoare persistentă nu schimbă nimic — ștergeți sau actualizați în schimb setarea persistentă.

Șederea în coadă este limitată de `maxWaitMs`; `maxQueueDepth` de mai jos limitează câți apelanți pot fi în coadă simultan.

**Reîncercări declarate în corp: ritmare vs blocare.** Un corp 429 poate specifica propria așteptare (Gemini `RetryInfo.retryDelay`, text de tipul „retry after Ns"), pe care o citește `updateFromResponseBody`. O așteptare care încape în `maxWaitMs`-ul conexiunii este ritmare: limiterul își golește rezervorul pe acea durată, iar apelurile din coadă sunt lansate când acesta se reumple. O așteptare mai lungă decât `maxWaitMs` nu este ceva ce coada poate aștepta — Gemini răspunde la o cotă zilnică epuizată cu `retryDelay: "86399s"`. `Retry-After`-ul retransmis pe 429-ul reconstruit (#16528) face deja ca motorul de fallback să blocheze modelul pentru acea fereastră, dar întreruperea limiterului și pentru aceasta ar bloca totuși orice apel care ajunge devreme la cheie (după o resetare a rezilienței, de exemplu) pentru întregul `maxWaitMs`. Când o astfel de așteptare provine dintr-un detaliu Google `RetryInfo` tipizat (proveniența `google_rpc_retry_info`) și limiterul cheii este deja delimitat la model (vezi `getLimiterKey`), 429-ul devine în schimb o blocare a modelului pe acea conexiune (`lockModelForLongBodyRetry` în `open-sse/services/rateLimitManager/bodyRetryPause.ts`, limitată la 24h), iar limiterul rămâne neîntrerupt. Selecția contului sare peste acea blocare prin `isModelLocked()`, la fel și poarta combo de pre-lansare pentru țintele fixate pe conexiune. Pe antigravity, al cărui limiter este per familie de cote, blocarea este pe modelul exact, ca și celelalte blocări de cotă ale sale. Numele cerut de client este blocat de asemenea atunci când un alias l-a rezolvat la acel model, deoarece acele verificări folosesc numele cerut; este blocat exact (`lockExactModel`), astfel încât un alias care traversează o familie de cote antigravity sau un domeniu codex nu îl blochează niciodată pe al său. Un indiciu în proză, un `retryDelay` netipizat sau un limiter partajat de întreaga conexiune păstrează pauza. Când limiterul pe care calea 429 tocmai l-a reconstruit chiar se întrerupe, un apelant al cărui timp rămas în coadă se termină înaintea pauzei este respins imediat cu codul de timeout al cozii (`checkLimiterPause`), în loc să aștepte scurgerea acelui timp; sfârșitul înregistrat este ancorat înainte ca limiterul să fie construit, acolo unde Bottleneck își pornește ceasul de reîmprospătare, iar orice modificare ulterioară a rezervorului îl uită. Acoperit de `tests/unit/rate-limit-long-body-retry-lockout.test.ts` și `tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — limită de admitere opt-in (nou).** `resilienceSettings.requestQueue.maxQueueDepth` limitează câte cereri pot sta în coadă (încă nelansate) pentru un furnizor+conexiune simultan. Când coada conține deja `maxQueueDepth` cereri, o cerere nouă este respinsă rapid cu o eroare tipizată `code: "RATE_LIMIT_QUEUE_FULL"` **înainte** de a ajunge vreodată la `limiter.schedule()` — astfel încât respingerea este ieftină și are loc înaintea oricărei lucrări de compresie a promptului / traducere din aval pentru acea cerere. Implicit `0` = dezactivat, păstrând comportamentul existent de coadă nelimitată; limitat la 0–100000. Suprascrieți prin `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) sau `resilienceSettings.requestQueue.maxQueueDepth` (panou de control / patch API).

Verificarea admiterii în sine este o funcție pură (`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), astfel încât este testabilă unitar fără un limiter Bottleneck real.

> RFC-ul care a deschis #6593 a propus, de asemenea, un flag `bypassCompressionOnRateLimit`.
> Pipeline-ul `open-sse/services/compression/` din acest repo este compresia
> promptului/contextului pe cererea LLM de ieșire (`chatCore.ts`,
> în jurul blocului `resolveCompressionSettings`/`selectCompressionStrategy`),
> nu compresia răspunsurilor HTTP pe corpuri 429 sintetizate — nu există
> o cale de cod corespondentă pentru un flag literal de ocolire. Acea etapă
> de compresie a promptului rulează, de asemenea, în prezent _înainte de_
> `withRateLimit()` în pipeline-ul cererii, deci reordonarea pentru a o omite
> la o respingere cauzată de coada plină este o schimbare separată, mai amplă
> decât scopul acestei probleme; a fost intenționat **neimplementată**
> aici și este lăsată ca activitate ulterioară, în cazul în care câștigul de
> economisire a CPU-ului merită riscul reordonării.

### Plasa de siguranță pentru activarea automată a limitării ratei și protecția conexiunilor (`rateLimitProtection`)

**Plasa de siguranță pentru activarea automată** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, implicit `true`):
Implicit, OmniRoute activează automat protecția cozii de limitare a ratei pentru toate conexiunile active ale furnizorilor cu cheie API (`getProviderCategory(provider) === "apikey"`). Acest lucru asigură că cererile primite către cheile API upstream sensibile la rate sunt puse în coadă și limitate prin Bottleneck, în loc să genereze rafale de erori 429 de la upstream. Plasa de siguranță poate fi suprascrisă prin variabila de mediu `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` o dezactivează, `true`/`1`/`on` o forțează activată), care are prioritate față de setarea persistentizată din panoul de control (**Setări → Reziliență** / `PATCH /api/resilience`).

**Semantica câmpului `rateLimitProtection` per conexiune:**
Protecția per conexiune împotriva limitării ratei este urmărită prin câmpul boolean `rateLimitProtection` de pe conexiunile furnizorilor (persistentizat ca `rate_limit_protection` în SQLite):

- **Activat explicit (`rateLimitProtection === true`)**: Protecția împotriva limitării ratei este activată explicit pentru această conexiune, indiferent de categoria furnizorului sau de faptul că plasa de siguranță pentru activarea automată este pornită.
- **Dezactivat explicit (`rateLimitProtection === false`)**: Dezactivează protecția explicită, dar **nu** exclude o conexiune activă cu cheie API din plasa globală de siguranță pentru activarea automată. În `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`), `false` și `undefined` sunt echivalente: doar `rateLimitProtection === true` este tratat ca o suprascriere explicită. Dacă `rateLimitProtection` este `false` (sau nesetat), o conexiune activă cu cheie API îndeplinește în continuare condiția de activare automată și rămâne protejată împotriva limitării ratei.
- **Fără renunțare per conexiune**: Un operator nu poate exprima în prezent „această singură conexiune activă cu cheie API trebuie să ruleze fără protecția cozii de limitare a ratei", păstrând în același timp activarea automată activă pentru celelalte. Pentru a rula conexiunile cu cheie API complet fără cozi de limitare a ratei, plasa de siguranță trebuie dezactivată global (`RATE_LIMIT_AUTO_ENABLE=false` sau `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Căi de scriere acceptate:**

- **`POST /api/rate-limits`**: Calea de scriere de management acceptată pentru a comuta `rateLimitProtection` pentru o conexiune (`{ connectionId: string, enabled: boolean }`). Apelarea acesteia cu `enabled: true` activează protecția explicită; apelarea cu `enabled: false` elimină protecția explicită (deși conexiunile active cu cheie API rămân acoperite de plasa globală de siguranță dacă activarea automată este pornită).
- **`PUT /api/providers/[id]`**: În mod deliberat **nu** acceptă și nici nu comută `rateLimitProtection` (#11278). Actualizarea metadatelor conexiunii furnizorului prin `PUT /api/providers/[id]` nu va schimba niciodată starea persistentizată a protecției împotriva limitării ratei.

---

## 6. Câinele de supraveghere pentru flux lent (#9709)

Protecția `resilienceSettings.streamRecovery.throughputWatchdog` opțională detectează un flux în amonte care încă trimite bucăți, dar produce o ieșire de asistent sub rata de ieșire utilă configurată. Este în mod deliberat distinct de timeout-ul de inactivitate: bătăile inimii și metadatele nu resetează nici temporizatorul și nu contează ca progres. De asemenea, este diferit de termenul limită de încercare (#9153), care rămâne un plafon de siguranță absolut, indiferent de calitatea ieșirii.

Câinele de pază necesită o perioadă de încălzire urmată de o fereastră completă de rulare înainte de a putea avorta. Acesta numără deltele de text din evenimentele de ieșire API Finalizări și răspunsuri chat (un proxy UTF-8 byte conservator), ignoră evenimentele de utilizare și evenimentele goale și suspendă judecata în timp ce evenimentele de apelare a instrumentelor sau de raționament sunt în zbor. Este dezactivat în mod implicit și poate fi activat cu `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (aceasta valoare env generează doar — implicit un `resilienceSettings.streamRecovery.throughputWatchdog.enabled` boolean wins salvat; consultați nota de precedență env-vs-dashboard din partea de sus a acestui ghid); fereastra, încălzirea, rata minimă și ieșirea minimă măsurabilă sunt delimitate de stratul normal de normalizare a setărilor de rezistență.

Când este activată, o întrerupere a supravegherii este aplicată numai încercării active în amonte. Înainte de orice octeți vizibili de client, calea de recuperare anticipată existentă pentru același cont poate redeschide încercarea. După comitere, fluxul nu este niciodată reluat orbește; numai contractul de continuare sigur existent la mijlocul fluxului poate împere un sufix. Finalizarea rămâne unică, astfel încât contabilitatea utilizării și eliberarea semaforului nu sunt duplicate.

---

## 7. Reformularea statusului upstream (erori de cotă raportate greșit)

**Domeniu:** un gateway upstream care raportează epuizarea temporară a cotei cu un status HTTP greșit.

**Scop:** corectarea unui status înșelător ÎNAINTE de clasificare, astfel încât consumatorii din aval (motorul de fallback, agregarea combinațiilor, răspunsul adresat clientului) să vadă natura reală, reîncercabilă, a eșecului.

Unele gateway-uri semnalează epuizarea TEMPORARĂ a cotei cu un status HTTP care
nu permite reîncercarea. `agentrouter.org` returnează `403` (uneori `400`) cu un corp
în chineză (`用户额度不足` / `额度不足`) în locul valorii standard `429`. Clienții precum
Claude Code tratează `403` ca fiind permanent și abandonează sesiunea, iar fără corecție
motorul de fallback l-ar clasifica drept `AUTH_ERROR` în locul unui
eveniment de cotă.

**Implementare:**

- Registru + matcher: `open-sse/config/upstreamStatusRestatement.ts` — o
  listă de reguli per furnizor (`{id, fromStatuses, toStatus, textMarkers,
excludeMarkers, defaultRetryAfterMs}`), potrivite prin `applyStatusRestatement()`.
- Punct de apelare: blocul `providerFailure:` din `open-sse/handlers/chatCore.ts`
  (în jurul liniei 3654), imediat după ce `parseUpstreamError()` analizează un
  răspuns upstream cu un status HTTP de eroare (`!providerResponse.ok`) și înainte
  de orice clasificare, astfel încât fiecare consumator din aval să vadă statusul corectat. Erorile
  incluse într-un flux SSE `200` urmează o cale separată, ulterioară, de analizare a fluxului
  și **nu** sunt acoperite de acest hook în prezent — o limitare cunoscută, care nu este încă
  necesară pentru statusul greșit al agentrouter (care apare ca status HTTP de eroare).
- Eligibilitatea pentru reîncercare: `429` se află în `RETRY_AFTER_ELIGIBLE_STATUSES`
  (`open-sse/services/combo/unavailableRetryGate.ts`), astfel încât o eroare reformulată
  poartă o fereastră reală pentru reîncercare, în loc să fie prezentată ca un `403` fără
  posibilitate de recuperare.
- Valoarea sintetică `60s` pentru `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`)
  este doar ceea ce răspunsul reformulat îi comunică **clientului**; aceasta nu este durata
  internă de cooldown/blocare a conexiunii — ea este guvernată separat de mecanismul care
  gestionează efectiv eroarea reformulată (backoff-ul escaladant al Connection Cooldown,
  §2, cu valoarea de bază `3s` pentru furnizorii cu chei API; sau Model Lockout, §3, pentru
  furnizorii cu cotă per model, precum agentrouter). Routerul poate deveni eligibil pentru
  reîncercare internă mai devreme decât fereastra de 60s pe care o anunță clientului —
  o rezervă intenționată, nu o eroare.

Erorile permanente (agentrouter `无权访问模型` — lipsă de acces la acest model) nu sunt
NICIODATĂ reformulate: `excludeMarkers` anulează regula chiar și atunci când
`textMarkers` se potrivesc, astfel încât eroarea își păstrează statusul original și nimic
nu o reîncearcă la nesfârșit. Regula de clasificare a furnizorului corespunzătoare
(`agentrouter-model-access-denied` din `open-sse/config/providerErrorRules.ts`:
`reason: "auth_error"`, `scope: "model"`, un cooldown de bază declarat de `6h`) este
consultată de `checkFallbackError` (`open-sse/services/accountFallback.ts`)
_înainte de_ returnarea anticipată generică pentru categoria apikey `FORBIDDEN`,
condiționată de `honorsRuleLockScope(provider)` (#10334 — în prezent exclusivă pentru
agentrouter prin lista de furnizori permisă `HONORS_RULE_LOCK_SCOPE_PROVIDERS` din
`providerErrorRules.ts`). Cooldown-ul de 6h declarat de regulă este transmis prin
`fallbackResult.baseCooldownMs`, dar alimentează în continuare calea existentă de blocare
per model pentru cotele per model (`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`, nemodificată de #10334, cu excepția sursei cooldown-ului):
este limitat la valoarea `mlSettings.maxCooldownMs` a operatorului
(implicit `1_800_000ms` / 30min), la fel ca orice altă blocare per model, iar
_motivul blocării persistat_ rămâne valoarea hardcodată existentă `"forbidden"`,
nu `"auth_error"` din regulă — doar durata cooldown-ului este respectată de la un capăt la
altul, nu și șirul motivului. Conexiunea în sine rămâne activă;
modelele surori de pe aceeași conexiune nu sunt afectate.

Erorile de cotă reformulate (`额度不足`) ajung în producție la o regulă a furnizorului
(`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"`, fără un cooldown declarat propriu — se aplică valoarea implicită pentru
backoff-ul scalat al stratului de persistență). Începând cu #10334, `scope` din
`ProviderErrorRuleMatch` ESTE consumat de la un capăt la altul, dar **doar** pentru
furnizorii incluși în lista permisă `HONORS_RULE_LOCK_SCOPE_PROVIDERS`
(`providerErrorRules.ts` — astăzi doar `"agentrouter"`, condiționat prin
`honorsRuleLockScope()`). Pentru orice alt furnizor, `scope` rămâne informativ, exact ca
înainte de #10334. `checkFallbackError` expune domeniul regulii potrivite ca
`fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) este mecanismul comun de verificare care confirmă că un
`ruleScope` poate fi considerat în siguranță un semnal valabil la nivelul întregii
conexiuni, cu recuperare automată (scope `"connection"`, motiv `quota_exhausted`, niciodată
`permanent`, niciodată `creditsExhausted` — o protecție împotriva unei viitoare asocieri
a scope-ului `"connection"` cu o stare permanentă a contului). Doi consumatori îl apelează:

- **Persistență** (`markAccountUnavailable()`, `src/sse/services/auth.ts`):
  în loc să ajungă în ramura de blocare **per-model** a furnizorului passthrough
  (agentrouter are `passthroughModels: true` → `hasPerModelQuota()`
  returnează `true`), aplică o **perioadă temporară de răcire a conexiunii** —
  `testStatus: "unavailable"` + `rateLimitedUntil`, niciodată un status terminal
  (`credits_exhausted`/`banned`/`expired`) — astfel încât conexiunea să se
  recupereze automat după expirarea perioadei de răcire, fără a necesita
  resetarea manuală a acreditărilor.
  Se omite pentru conexiunile cu `disableCooling: true` (#2997): această
  opțiune de renunțare ajunge în schimb la blocarea per-model (un compromis
  documentat — consultați comentariul din cod de deasupra ramurii).
- **Rutarea combinației în aceeași cerere** (`applyComboTargetExhaustion()`,
  `open-sse/services/combo/targetExhaustion.ts`): același guard marchează
  conexiunea în setul `exhaustedConnections` din memorie, cu cheia
  `${provider}:${connectionId}`. Acest lucru omite doar o țintă rămasă din
  ACEEAȘI CERERE care _conține deja ea însăși acel `connectionId` exact_ în
  propriul obiect de țintă (`getExhaustedTargetSkipReason()`,
  `open-sse/services/combo/comboPredicates.ts`, `if (provider &&
connectionId)` înainte de căutarea în `exhaustedConnections`) — o combinație
  simplă bazată pe lista de modele, în care țintele surori nu au propriul
  `connectionId` fixat și unul este rezolvat o singură dată la fiecare
  expediere din antetul `X-OmniRoute-Selected-Connection-Id` al răspunsului,
  nu ajunge niciodată la această potrivire de cheie. În acest caz obișnuit,
  protecția reală împotriva reutilizării contului tocmai epuizat de către o
  etapă rămasă NU este acest Set — ci stratul de persistență de mai sus
  (`rateLimitedUntil` al conexiunii este acum în viitor), combinat cu același
  guard care suprimă `transientRateLimitedProviders` pentru eroare (consultați
  „Design în două etape” și comentariul din cod despre ramura
  `isAgentrouterConnectionQuotaScope` din `targetExhaustion.ts`): cu acel Set
  nemarcat, forțarea permiterii `allowRateLimitedConnection` din `combo.ts`
  (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) NU este activată
  pentru etapele rămase ale furnizorului, astfel încât filtrul
  `rateLimitedUntil` al selecției acreditărilor (`src/sse/services/auth.ts:1238`)
  este respectat în mod normal, iar o etapă rămasă fie selectează o altă
  conexiune agentrouter încă eligibilă, fie eșuează deoarece nu sunt
  disponibile acreditări — nu forțează revenirea la conexiunea căreia această
  ramură tocmai i-a aplicat perioada de răcire.

### Design în două etape: reformularea statusului, apoi clasificarea

Reformularea statusului (`upstreamStatusRestatement.ts`) și regulile de
clasificare ale furnizorilor (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) sunt registre separate care folosesc ambele
identificatorul furnizorului și marcatori de text drept chei, dar rulează în
locuri diferite și au scopuri diferite: reformularea rescrie statusul HTTP
devreme, în `chatCore.ts`; regulile de clasificare aleg `reason` de rezervă și
blochează `scope` (`model` / `provider` / `connection`) în
`checkFallbackError()` (`open-sse/services/accountFallback.ts`).

Regulile de clasificare văd doar **textul** complet al erorii (necesar pentru
potrivirea marcatorilor din corp, precum `额度不足`) pentru furnizorii listați
în lista permisă `FULL_TEXT_RULE_PROVIDERS` din `providerErrorRules.ts` —
în prezent doar `"agentrouter"`. Pentru orice alt furnizor din **catalogul
încorporat**, `checkFallbackError` îi transmite lui
`getProviderErrorRuleMatch` doar eroarea structurată (`{code, type}`), ceea ce
este suficient pentru regulile bazate pe antet/status/cod, dar nu poate vedea
marcatorii din textul corpului. Helperul `resolveRuleMatchBody()` efectuează
această selecție: textul complet al erorii pentru furnizorii din lista permisă,
iar în caz contrar eroarea structurată. Adăugarea unui furnizor **încorporat**
la `FULL_TEXT_RULE_PROVIDERS` este o activare explicită per furnizor — aceasta
există pentru ca traseul implicit pentru fiecare furnizor care nu se află în
listă să rămână neschimbat byte cu byte.

`scope` al unei reguli (`model` / `provider` / `connection`) este o activare
separată de `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` îl expune doar ca
`fallbackResult.ruleScope`, iar consumatorii din aval îl respectă ca altceva
decât o etichetă informativă doar pentru furnizorii din lista permisă
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` din același fișier (controlată prin
`honorsRuleLockScope()` — în prezent doar `"agentrouter"`). Consultați
„Erori de cotă reformulate” de mai sus pentru ce face efectiv o potrivire cu
`scope: "connection"` după ce un furnizor se află în acea listă permisă.

**#11104 — regulile declarate de operator ocolesc ambele liste permise.** Un
operator poate declara în timpul rulării o regulă per furnizor prin
`settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`)
fără a edita acest fișier. Controlarea unei reguli de operator prin
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — liste destinate
protejării comportamentului **implicit** al regulilor furnizorilor din
catalogul încorporat — ar face mecanismul de setări inoperant pentru orice
furnizor cu excepția celor deja listați, deoarece declararea regulii este deja
activarea explicită a operatorului. `resolveRuleMatchBody()` și
`honorsRuleLockScope()` verifică mai întâi `hasOperatorRuleForProvider()`:
un furnizor cu o regulă de operator primește textul brut al erorii și are
`scope` declarat respectat, indiferent dacă apare și în vreuna dintre listele
permise.

**Reguli declarate de operator** (`OperatorProviderErrorRule`): fiecare regulă
are un `status` opțional și un `match` opțional (un substring simplu,
insensibil la scriere, al textului erorii, niciodată un RegExp, astfel încât nu
poate cauza ReDoS) și trebuie să seteze cel puțin unul dintre cele două. Când
ambele sunt setate, sunt combinate prin AND; un câmp omis se potrivește cu
orice, astfel încât `{match: "insufficient_quota"}` se potrivește cu orice
status care conține acel cod. Prima regulă potrivită câștigă. `cooldownMs`
acceptă cel mult 30 de zile; în total sunt permise cel mult 50 de reguli.

**Valori implicite generale** (`settings.providerErrorDefaults`, opțional, setat prin
`setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}`
cu `cooldownMs` de la 1 minut la 30 de zile. O valoare implicită se aplică numai atunci când nicio regulă de operator și nicio regulă din catalogul încorporat nu s-au potrivit și numai pentru erorile 402, 403, 408, 429 și 5xx. Erorile privind forma solicitării (400, 404, 409, 413, 422) și erorile 401 fără alte informații își păstrează tratarea proprie. Fără un `reason` explicit, motivul este determinat din status, în același mod ca în `classifyError`. Declararea unei valori implicite este considerată o regulă de operator de către `hasOperatorRuleForProvider()`, astfel încât `scope` (implicit
`"connection"`) este respectat. Perioada efectivă de răcire a unei valori implicite este cea mai lungă dintre `cooldownMs` și indicația proprie de reîncercare a furnizorului (`Retry-After`,
`x-ratelimit-reset` sau o indicație de resetare din corp, aceeași indicație pe care motorul o respectă atunci când setarea de răcire a conexiunii „utilizează indicațiile upstream pentru reîncercare” este activată), astfel încât o valoare implicită poate prelungi o indicație upstream scurtă, dar nu poate scurta niciodată un reset real. O regulă explicită de operator își păstrează exact valoarea `cooldownMs`. Nici o regulă și nici o valoare implicită nu ocolesc protecțiile de răcire a conexiunii din `markAccountUnavailable`: o răcire activă și mai lungă nu este niciodată scurtată, iar un status terminal nu este niciodată suprascris. Detectoarele de text încorporate care rulează mai devreme în `checkFallbackError` (credite epuizate, cotă zilnică, cont dezactivat) au în continuare prioritate pentru expresiile proprii.

**Lacunoscută cunoscută — `providerRuleRegistry` nu este consultat niciodată pentru HTTP 400.**
Ramura `BAD_REQUEST` din `checkFallbackError` clasifică statusul 400 exclusiv prin propriile tablouri de tipare (`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS` etc. din `accountFallback.ts`) și returnează rezultatul înainte ca ramura `configuredRule`/`getProviderErrorRuleMatch` de mai sus să fie atinsă.
O regulă din catalogul încorporat (sau o regulă de operator) cu `status: 400` este validă sintactic, dar nu va fi niciodată aplicată. În prezent, nicio regulă existentă nu vizează 400, astfel încât nimic din producție nu este afectat — însă o regulă 400 viitoare necesită mai întâi modificarea acestei ramuri, ceea ce reprezintă o schimbare mai amplă decât adăugarea unei reguli (reclasifică 400 pentru fiecare furnizor care se bazează deja pe comportamentul tablourilor de tipare) și nu intră în domeniul de aplicare al adăugării unei reguli pentru un singur furnizor.

### Adăugarea unui gateway nou care denaturează informațiile despre cotă

1. Înregistrați un singur tablou de reguli în `statusRestatementRegistry`
   (`open-sse/config/upstreamStatusRestatement.ts`). Păstrați `textMarkers`
   specifice furnizorului; nu reutilizați niciodată expresii generice în engleză care intră în conflict cu
   `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Opțional, înregistrați reguli de clasificare în
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) pentru a alege domeniul corect al blocării (`connection` pentru cota la nivelul întregului cont, `model` pentru erori specifice unui model). Acest pas produce efecte în producție numai pentru furnizorii ale căror reguli necesită textul complet al erorii (marcatori din corp): adăugați identificatorul furnizorului la `FULL_TEXT_RULE_PROVIDERS` în același fișier — în caz contrar, `checkFallbackError` transmite regulii numai eroarea structurată
   `{code, type}`, iar o regulă bazată pe textul corpului nu se va potrivi niciodată traficului real.
   Regulile care se potrivesc exclusiv pe baza `status`/`headers` (precum cele pentru Opencode sau Minimax) nu necesită această activare. Separat, dacă regula declară `scope: "connection"` și intenția este o răcire reală la nivelul întregii conexiuni, împreună cu omiterea combinației pentru aceeași solicitare (nu doar o etichetă informativă), adăugați identificatorul furnizorului la `HONORS_RULE_LOCK_SCOPE_PROVIDERS` în același fișier — acest lucru controlează consumarea de tip `isAgentrouterConnectionQuotaScope()` în `markAccountUnavailable()` (`src/sse/services/auth.ts`) și
   `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`); fără aceasta, `scope`
   continuă să fie transmis prin `fallbackResult.ruleScope`, dar nimic nu acționează pe baza lui.
3. Adăugați teste unitare care să reflecte
   `tests/unit/upstream-status-restatement.test.ts`
   și `tests/unit/agentrouter-error-rules.test.ts` (inclusiv protecțiile
   not-permanent / not-creditsExhausted și — dacă furnizorul are nevoie de allowlist —
   un test care verifică faptul că `resolveRuleMatchBody()` returnează textul complet numai pentru acel furnizor).

Nu sunt necesare modificări în `chatCore.ts`, `classifyError` sau combo.

#### Blocare grupată pe compartimentul de ieșire (#10880)

Furnizorii din `EGRESS_BUCKETED_LOCK_PROVIDERS` (familia opencode) sunt tratați
ca upstream grupat după IP (nivelul gratuit opencode este grupat după IP, nu
după cont — consultați #9611): un status-429 clasificat ca `quota_exhausted`
**sau** `rate_limit_exceeded` răcește fiecare conexiune din familia permisă
a cărei ultimă adresă IP de ieșire cunoscută corespunde celei a conexiunii care a eșuat, înainte ca rotația să le poată încerca
— evitând N-1 apeluri upstream garantat eșuate (aceeași structură ca în #10460/#10525).
`rate_limit_exceeded` este inclus în mod intenționat: pe calea `markAccountUnavailable`
regulile specifice opencode nu se potrivesc niciodată (nu sunt transmise antetele/corpul către
`checkFallbackError`, iar opencode nu se află în `FULL_TEXT_RULE_PROVIDERS`), astfel încât un 429 al cărui corp conține textul privind cota abonamentului („limita lunară de utilizare a fost atinsă”) este clasificat ca `quota_exhausted` de către fallback-ul pentru textul cotei
(`buildSubscriptionQuotaFallback`, `accountFallback.ts`; răcire de 1 oră) înainte ca regula
`status_429` să fie atinsă — în timp ce un 429 fără text privind cota (limitare simplă a ratei) este clasificat prin regula `status_429` ca `rate_limit_exceeded`
și răcește în continuare familia IP. Pentru un furnizor permis, o limitare a ratei grupată după IP transmite același semnal ca o cotă epuizată. Limite reale:

- **Cel mai bun efort**: lock-ul rezolvă `egress_ip` cunoscut ultima dată al conexiunii
  din `proxy_logs` (fereastră de 24 h, sincron, fără cache). Cache rece (`egress
IP` nu a fost niciodată testat) sau nicio înregistrare → conexiunea care a eșuat
  este în continuare răcită de ramură (înregistrată ca astăzi), doar că niciun
  sibling nu este blocat.
- **Niciodată terminal**: perioada de răcire este o fereastră de cotă care se
  reînnoiește (`testStatus: "unavailable"`); o stare permanentă nu este derivată
  niciodată dintr-un semnal la nivel de IP. Conexiunile `disableCooling` omit
  complet ramura.
- **Granularitatea lock-ului se schimbă pentru familia din lista permisă**: aceasta
  este o schimbare de domeniu, nu doar o optimizare pentru sibling. opencode este
  un provider `passthroughModels`, astfel încât înainte de această ramură un 429
  producea un lockout per-MODEL; acum produce o perioadă de răcire a conexiunii —
  inclusiv pentru un operator care rulează o singură conexiune, fără niciun sibling.
  Aceasta este granularitatea pe care tabelul de reguli opencode o declară deja ca
  fiind corectă (`scope: "connection"`,
  `providerErrorRules.ts`), dar care nu a fost respectată până acum deoarece
  opencode nu se află în `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Ramura scrie
  direct perioada de răcire a conexiunii care a eșuat + `backoffLevel`, reflectând
  ramura cu domeniu connection-scoped a agentrouter, apoi returnează — blocarea
  per-model și calea generică de mai jos nu sunt niciodată atinse.
- **Combinația este inclusă**: la fel ca ramura agentrouter, domeniul ignoră în mod
  deliberat downgrade-ul `persistUnavailableState`/`isCombo` aplicat de un apelant
  combo unui 429. Un lockout per-model nu este o formă mai slabă a acestui domeniu,
  ci unitatea greșită: nu spune nimic despre IP-ul epuizat, astfel încât rotația
  combo ar continua să consume câte un apel garantat-eșuat pentru fiecare sibling.
- **Siguranța sibling-urilor**: un sibling deja terminal (banned/credits_exhausted)
  sau aflat deja într-o perioadă de răcire mai lungă nu este niciodată suprascris.
- **Lista permisă exclusivă**: extinderea `EGRESS_BUCKETED_LOCK_PROVIDERS` este o
  decizie explicită a proprietarului; nu există o integrare generică (pattern #10334/#10419).
  Interogarea sibling-urilor folosește aceeași listă permisă, în loc să o repete ca
  literal SQL, astfel încât extinderea ei rămâne o modificare de o singură linie.
- **Rotația IP-ului de ieșire, în ambele direcții**: fereastra de căutare (24 h) este
  mult mai largă decât TTL-ul cache-ului IP-ului de ieșire (5 min), astfel încât
  „ultimul IP cunoscut” reprezintă istoricul, nu starea curentă. Dacă proxy-ul unei
  conexiuni s-a rotit în interiorul ferestrei, lock-ul poate **rata** un IP partajat
  în mod real (IP-ul înregistrat este cel nou, neepuizat) — și, simetric, poate
  **răci un sibling care între timp s-a rotit** de la IP-ul epuizat. Al doilea caz
  costă acelui sibling o fereastră de răcire; ambele sunt limite acceptate, de cel
  mai bun efort, ale unei căutări bazate pe istoric.
- **Cost**: două scanări limitate ale `proxy_logs` (filtrate după fereastră prin
  `idx_pl_timestamp`), doar la frecvența 429. Niciun index nou (migrarea 134
  YAGNI). Măsurat pe o copie a unei baze de date cu trafic real, de dimensiune
  moderată; o instanță cu debit mare păstrează proporțional mai multe rânduri în
  aceeași fereastră.

## Alte caracteristici de rezistență

- **22 de strategii de rutare** (prioritate, ponderat, round-robin, context-releu, umplere mai întâi, p2c, aleatoriu, cel mai puțin utilizat, optimizat pentru cost, resetare-aware, reset-window, expiry-first, headroom, ponderat-cotă, strict-random, auto, lkgp, context-optimized, cache-optimized, fusion, pipeline, — [AUTO-COMBO.md](../routing/AUTO-COMBO.md) )
- **Resetare conștientă de rutare** (v3.8.0) — prioritizează conexiunile după timpul de resetare a cotei.
- **Degradarea modului de fundal** Răspunsuri — API `background: true` degradat pentru a se sincroniza cu avertisment.
- **Detectarea dinamică a limitei sculei** — dă înapoi furnizorii când ating limitele numărului de instrumente.
- **Rezervă de urgență** — controlat de `OMNIROUTE_EMERGENCY_FALLBACK`; operatorii îl pot suprascrie din pagina Indicatori de caracteristici fără repornire.

---

## Când OmniRoute în sine este inaccesibil

Întrerupătorul furnizorului, răcirea conexiunii și blocarea modelului rulează toate în interiorul gateway-ului. Dacă clientul nu poate ajunge la gateway, primește o eroare de conexiune. OmniRoute nu poate intercepta acel eșec. Clientul decide dacă să reîncerce și ce mesaj să afișeze.

În prezent,OmniRoute nu oferă nicio rezervă la nivel de client și nu definește nicio politică pentru aceasta. Configurați orice rută alternativă în client sau în fața gateway-ului.

- `GET /api/health` verifică vitalitatea fără autentificare.
- `GET /api/health/ping` verifică pregătirea, inclusiv dacă baza de date răspunde.
- `GET /api/monitoring/health` oferă apelanților autentificați o imagine de ansamblu mai profundă a stării de sănătate.
- `omniroute launch <tool>` probează `/api/monitoring/health` înainte de a porni clientul. Poate porni automat un gateway local. Cu `--no-start`, un gateway inaccesibil are ca rezultat `GatewayUnreachable` și codul de ieșire `69`.

Pentru a deconecta un client de la OmniRoute, urmați [Anulați configurația clientului](../guides/UNINSTALL.md#revert-client-configuration).

---

## Depanare

- Combo-ul weighted răspunde cu `503 all_targets_cooling_down` (`Retry-After` setat, `diagnostics.excluded` listează fiecare țintă cu `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → pool-ul este configurat și conectat, fiecare țintă este doar exclusă de un temporizator de reziliență; avertismentul `[COMBO] Weighted selection: every target excluded before dispatch — …` menționează motivele și secundele rămase. Un `404 no_executable_targets` de la același combo înseamnă că niciun temporizator de reziliență nu a fost implicat (nimic de rulat sau fiecare cont a eșuat la proba de disponibilitate). Construit în `open-sse/services/combo/pinRecovery.ts` din excluziunile colectate în `targetResolution.ts`.
- Toate cheile unui furnizor sunt ignorate → verificați atât starea circuit breaker-ului, CÂT și `rateLimitedUntil`/`testStatus` al fiecărei conexiuni.
- Furnizor exclus permanent după fereastra de resetare → cod care citește direct câmpul `state` în loc de `getStatus()`/`canExecute()`.
- O cheie eșuează, celelalte ar trebui să funcționeze → preferați cooldown-ul de conexiune în locul circuit breaker-ului.
- Doar un model eșuează → preferați blocarea modelului (model lockout) în locul cooldown-ului de conexiune.
- Starea ar trebui să se auto-recupereze, dar nu o face → verificați existența unui timestamp din viitor + o cale de citire care reîmprospătează starea expirată. Statusurile permanente necesită intervenții manuale.

---

## Indisponibilitatea modelului confirmată

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` este dezactivat în mod implicit și poate fi activat fără repornire. Se aplică conexiunilor OpenAI persistente, cu o singură cheie și conexiunilor compatibile cu un punct final verificabil de finalizări de chat sau răspunsuri în amonte. Un HTTP 404 explicit trebuie să identifice modelul exact trimis în amonte. Două solicitări independente în 24 de ore confirmă absența conexiunii, revizuirii, punctului final și modelului respectiv. Confirmarea expiră la 30 de zile după a doua observație. Un răspuns de succes acceptat pentru același domeniu îl șterge, iar modificările acreditărilor sau ale punctelor finale oferă conexiunii actualizate o nouă revizuire. Sondele pot verifica în continuare modelul, iar defecțiunile lor nu contribuie la confirmare.

Rutarea omite țintele confirmate și poate selecta în continuare o altă conexiune sau țintă combinată. Dacă nicio țintă nu rămâne eligibilă din cauza absenței confirmate, chatul direct returnează `404 model_not_found`. Expirarea nu furnizează niciodată un `Retry-After` orientat spre client. Vizibilitatea catalogului și perioadele de răcire obișnuite sunt gestionate separat.

## Starea de rulare a agentului — de referință rapidă

> S-a mutat textual din `AGENTS.md` → „Resilience Runtime State” (PR #12743), astfel încât ghidul agentului să rămână sub bugetul de context de 40k. Este imaginea condensată, orientată către agent, a secțiunilor de mai sus; secțiunile numerotate rămân referința completă.

OmniRoute are trei mecanisme de eșec temporare legate, dar distincte. Păstrați domeniul de aplicare separat atunci când depanați comportamentul de rutare. Consultați [diagrama de rezistență cu 3 straturi](../diagrams/exported/resilience-3layers.svg) (sursa: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) pentru o hartă dintr-o privire.

### Furnizor Circuit Breaker

**Domeniul de aplicare** : furnizorul întreg, de exemplu `glm`, `openai`, `anthropic`.

**Scop** : opriți trimiterea de trafic către un furnizor care eșuează în mod repetat la nivelul upstream/service, astfel încât un furnizor nesănătos să nu încetinească fiecare solicitare.

**Implementarea** :

- Clasa de bază: `src/shared/utils/circuitBreaker.ts`
- Cablajul gate/execution chat: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Stare de rulare API: `src/app/api/monitoring/health/route.ts`
- Învelișuri comune: `open-sse/services/accountFallback.ts`
- Tabel cu stări persistente: `domain_circuit_breakers`

**state** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: traficul normal este permis.
- `DEGRADED`: eșecurile — ale benzii de avertizare timpurie au depășit pragul de degradare, dar nu încă pragul întrerupător; traficul încă curge, tablourile de bord arată avertismentul. Un test de conexiune valid sau o fereastră silențioasă fără eșec nou îl returnează la `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` are fereastra).
- `OPEN`: furnizorul este blocat temporar; apelanții primesc un răspuns furnizor-circuit-deschis sau rutarea combinată trece către o altă țintă.
- `HALF_OPEN`: a expirat timpul de resetare; permite o cerere de sondă. Succesul închide întrerupătorul, eșecul îl deschide din nou.

**Valori implicite** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, consumat prin `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` în `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` în `src/sse/handlers/chatHelpers.ts`). Interruptorul întregului furnizor rulează pe `circuitBreakerThreshold` / `circuitBreakerReset`:

| Profil | se degradează la | se deschide la (`circuitBreakerThreshold`) | resetare (`circuitBreakerReset`) |
| ------ | ---------------: | -----------------------------------------: | -------------------------------: |
| OAuth  |              `5` |                                        `8` |                            `60s` |
| API    |              `7` |                                       `12` |                            `30s` |

Un profil `local` (`2` eșecuri / `15s`) există și în `PROVIDER_PROFILES`, dar nu este conectat la întrerupător: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) acceptă doar `oauth` sau `apikey`, iar `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) returnează unul dintre cei doi (furnizorii neînregistrați primesc `apikey`).

`PROVIDER_PROFILES` definește și `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) și `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, unde valorile locale sunt inerte din același motiv ca mai sus: acestea alimentează** poarta fereastră a opt-in-ul global de răcire a furnizorului** (`PROVIDER_COOLDOWN_ENABLED`, implicit dezactivat) — o intrare la nivel de furnizor în `open-sse/services/providerCooldownTracker.ts` contează doar ca răcire după eșecuri `providerFailureThreshold` în interiorul `providerFailureWindowMs`, iar apoi se răcește pentru `providerCooldownMs`. Ele sunt NOT pragurile întrerupătorului activ — nu le acordă așteptând comportamentul întreruptorului. Fiecare valoare implicită poate fi suprascrisă prin `OMNIROUTE_PROVIDER_BREAKER_*` și `OMNIROUTE_CIRCUIT_BREAKER_*` env vars; tabelul de referință cu precizie de rulare locuiește în `docs/architecture/RESILIENCE_GUIDE.md`.

Numai stările de eșec la nivel de furnizor ar trebui să declanșeze întrerupătorul furnizorului:

```ts
(408, 500, 502, 503, 504);
```

Nu declanșați întrerupătorul întregului furnizor pentru erori normale account/key/model, cum ar fi majoritatea cazurilor `401`, `403` sau `429`. Acestea aparțin de obicei răcirii conexiunii sau blocării modelului. Un furnizor generic de chei API `403` ar trebui să fie recuperabil, cu excepția cazului în care este clasificat ca o eroare provider/account terminală.

Disrupătorul folosește o recuperare leneșă, nu un temporizator de fundal. Când `OPEN` expiră, citirile precum `getStatus()`, `canExecute()` și `getRetryAfterMs()` reîmprospătează starea la `HALF_OPEN`, astfel încât tablourile de bord și generatorii de candidati combinați nu exclud pentru totdeauna un furnizor expirat.

### Răcirea conexiunii

**Domeniul de aplicare** : un furnizor connection/account/key.

**Scop** : omite temporar un key/account prost, permițând altor conexiuni pentru același furnizor să continue să servească cereri.

**Implementarea** :

- calea Write/update : `src/sse/services/auth.ts::markAccountUnavailable()`
- Cont selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Calcul de răcire: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Setări: `src/lib/resilience/settings.ts`

Câmpuri importante privind conexiunile la furnizor:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

În timpul selectării contului, o conexiune este omisă în timp ce:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

De asemenea, perioadele de răcire sunt leneșe: când `rateLimitedUntil` este în trecut, conexiunea devine din nou eligibilă. La utilizarea cu succes, `clearAccountError()` șterge `testStatus`, `rateLimitedUntil`, câmpurile de eroare și `backoffLevel`.

Comportamentul implicit de răcire a conexiunii:

- cooldown de bază OAuth : `5s`.
- Cooldown de bază pentru cheia API: `3s`.
- API-key `429` ar trebui să prefere sugestiile de reîncercare în amonte (`Retry-After`, anteturi de resetare sau text de resetare analizabil) atunci când sunt disponibile.
- Eșecurile repetate recuperabile folosesc retragerea exponențială:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Protecția anti-tunete previne defecțiunile concurente ale aceleiași conexiuni să extindă în mod repetat timpul de răcire sau să crească dublu `backoffLevel`.

Stările terminale nu sunt cooldown-uri. `banned`, `expired` (care devine terminal numai după N încercări limitate prin `EXPIRED_RETRY_MAX`) și `credits_exhausted` sunt destinate să rămână indisponibile până când credentials/settings se schimbă sau un operator le resetează. Nu suprascrieți stările terminale cu starea de răcire tranzitorie.

### Blocarea modelului

**Domeniul de aplicare** : furnizor de conexiune + model +.

**Scop** : evitați dezactivarea unei întregi conexiuni atunci când un singur model este indisponibil sau este limitat în cotă pentru acea conexiune.

Exemple:

- Furnizorii de cote pe model care returnează `429`.
- Furnizorii locali returnează `404` pentru un model lipsă.
- Eșecuri ale permisiunii mode/model specifice furnizorului, cum ar fi modurile Grok selectate.

Blocarea modelului locuiește în `open-sse/services/accountFallback.ts` și permite aceeași conexiune să continue să servească alte modele.

### Ghid de depanare

- Dacă toate cheile pentru un furnizor sunt omise, inspectați atât starea întreruptorului furnizorului, cât și `rateLimitedUntil`/`testStatus` ale fiecărei conexiuni.
- Dacă un furnizor apare exclus definitiv după fereastra de resetare, verificați dacă codul citește `state` brut în loc să folosească `getStatus()`/`canExecute()`.
- Dacă o cheie de furnizor eșuează, dar altele ar trebui să funcționeze, preferați răcirea conexiunii în locul întreruptorului furnizorului.
- Dacă un singur model eșuează, preferați blocarea modelului în loc de răcire a conexiunii.
- Dacă o stare ar trebui să se recupereze automat, ar trebui să aibă un viitor timeout timestamp/reset și o cale de citire care reîmprospătează starea expirată. Stările permanente necesită acreditări manuale sau modificări de configurare.

---

## TLS Fingerprinting și Stealth

Stealth-ul specific fiecărui provider (JA3/JA4, CCH, obfuscation) este documentat separat — vezi `docs/security/STEALTH_GUIDE.md` (git; nu este compilat în `/docs`).

---

## Testarea rezilienței (Faza 8 · Blocul C)

Dincolo de testele unitare pentru logica de reziliență, trei teste exercită runtime-ul în
condiții reale de stres/eșec (toate integration/nightly — niciunul nu blochează PR-urile):

| Test        | Ce face                                                                                                                                                                                   | Rulare                                   |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos       | Nodul fake-upstream injectează latență/reset/timeout/503 reale; validează că circuit breaker-ul se deschide/recuperează și că `checkFallbackError` clasifică 503 ca fallback recuperabil. | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | ~500 de stream-uri per `createSSEStream` sub `--expose-gc`; eșuează dacă heap-ul crește peste plafon (protecție OOM #3069).                                                               | `npm run test:heap`                      |
| k6 soak     | Sarcină susținută împotriva `/api/monitoring/health`; praguri p95/erori.                                                                                                                  | `k6 run tests/load/k6-soak.js` (nightly) |

Orchestrate de `.github/workflows/nightly-resilience.yml` (cron + dispatch). În
`test:integration` implicit, chaos și heap se auto-omite (fără `RUN_CHAOS_INT`/`--expose-gc`).

---

## Vezi și

- [Ghid de arhitectură](./ARCHITECTURE.md) — Arhitectura sistemului și interne
- [Ghid de utilizare](../guides/USER_GUIDE.md) — Provayderi, combo-uri, integrare CLI
- [Motorul Auto-Combo](../routing/AUTO-COMBO.md) — Scorare cu 16 factori, mode packs
