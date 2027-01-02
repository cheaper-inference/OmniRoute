# Resilience Guide (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute on kolm erinevat, kuid omavahel seotud vastupidavusmehhanismi. Igal neist on erinev ulatus ja eesmärk. Hoidke need marsruutimise käitumise silumisel eraldi.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Allikas: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Vastupidavuse lülitite ümbris-vs-armatuurlaua prioriteetsus.** Lubatud vastupidavus lülitab keskkonnast külvatud — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — ainult _vaikeväärtuse_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). `resilienceSettings` (Armatuurlaud →** Seaded → Vastupidavus** / `PATCH /api/resilience`, salvestatud `key_value`) võidab env väärtuse: normaliseerimine (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) säilitab salvestatud tõeväärtuse, kui see on olemas. Sellise env var väärtuseks `true` määramine juurutamisel, kus armatuurlaud on `false` juba salvestatud, ei muuda seetõttu midagi — lülitab lüliti sisse** Seadistused → Vastupidavus** (või tühjendage salvestatud väli).

## 1. Pakkuja kaitselüliti

**Ulatus:** kogu pakkuja (nt `glm`, `openai`, `anthropic`).

**Eesmärk:** lõpetage liikluse saatmine teenusepakkujale, mis upstream/service tasemel korduvalt ebaõnnestub.

**Rakendamine:**

- Põhiklass: `src/shared/utils/circuitBreaker.ts`
- Juhtmed: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Olek API: `GET /api/monitoring/health`
- API lähtestamine: `POST /api/resilience/reset`
- Ümbrised: `open-sse/services/accountFallback.ts`
- DB tabel: `domain_circuit_breakers`

**Osariigid:**

- `CLOSED` — tavaline liiklus lubatud
- `DEGRADED` — liiklus on endiselt lubatud, kuid teenusepakkuja kõrgendatud tõrkeid jälgitakse; naaseb `CLOSED` -le piisava õnnestumise korral, kehtiva ühenduse testi korral või pärast viimase tõrketüübi pikimat `OPEN` -hoidmist (selle `cooldownByKind` väärtus, muidu `resetTimeout`, × `maxBackoffMultiplier`, vähemalt üks jahtumine) ilma uue veata
- `OPEN` — pakkuja ajutiselt blokeeritud; kombineeritud marsruutimine jätab selle vahele
- `HALF_OPEN` — lähtestamise ajalõpp on möödunud; sondi taotlus lubatud

**Konfigureeritavad vaikeseaded (`open-sse/config/constants.ts`, kuvatakse armatuurlaual → Seaded → Vastupidavus):**

| Klass    | Degradeeritud kell | Avatakse kl       | Lähtesta ajalõpp |
| -------- | ------------------ | ----------------- | ---------------- |
| OAuth    | 5 ebaõnnestumist   | 8 ebaõnnestumist  | 60ndad           |
| API-võti | 7 ebaõnnestumist   | 12 ebaõnnestumist | 30ndad           |

`degradationThreshold` kontrollib, millal pakkuja sisestab `DEGRADED`; `failureThreshold` juhib selle avanemist ja vahelejätmist. `PROVIDER_PROFILES.local` (2 tõrget / 15 s) on määratletud `open-sse/config/constants.ts` but** pole veel ühendatud** : `getProviderCategory()` tagastab ainult `oauth` või `apikey`, nii et kohalikud pakkujad kasutavad OAuth või API-võtme profiili.

**Reisi koodid:** ainult pakkuja tasemel olekud `[408, 500, 502, 503, 504]`. Kontotaseme vigade puhul tehke NOT reis (enamik 401/403/429 — neist kuulub jahtumis- või lukustusse).

**Laisk taastumine:** kui `OPEN` aegub, `getStatus()`, `canExecute()`, `getRetryAfterMs()` värskendab olekut olekusse `HALF_OPEN`. Sama näit (ja järgmine tõrge) lagundab aegunud `DEGRADED` tagasi väärtuseks `CLOSED`. Taustataimerit pole vaja.

---

### Lubage ülemaailmne pakkuja jahutamine (aknavärav)

Neljas,** opt-in** kiht (`PROVIDER_COOLDOWN_ENABLED`, vaikimisi** välja** ) `open-sse/services/providerCooldownTracker.ts` Pakkuja taseme kirjed austavad `PROVIDER_PROFILES` aknaväravat:

| Profiil  | reisid pärast (`providerFailureThreshold`) | sees (`providerFailureWindowMs`) | jahutab (`providerCooldownMs`) |
| -------- | -----------------------------------------: | -------------------------------: | -----------------------------: |
| OAuth    |                                       `10` |                          `15min` |                         `5min` |
| API võti |                                       `15` |                          `30min` |                        `10min` |

Allpool künnist on teenusepakkuja** mitte** peetakse jahutamiseks; edu teeb akna puhtaks. Ühenduse taseme kirjed (`provider:connectionId`) hoiavad selle asemel eksponentsiaalset `minRetryCooldownMs → maxRetryCooldownMs` -tagasi. Alistab: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Regressioonikaitse: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Ühenduse jahtumine

**Ulatus:** ühe pakkuja connection/account/key.

**Eesmärk:** jätke üks halb võti vahele, samal ajal kui teised sama teenusepakkuja ühendused jätkavad teenindamist.

**Rakendamine:**

- Märgi kättesaamatuks: `src/sse/services/auth.ts::markAccountUnavailable()`
- Valik: `getProviderCredentials*` samas failis
- Jahutusarvutus: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Seaded: `src/lib/resilience/settings.ts`

**Väljad ühenduse kohta:**

- `rateLimitedUntil` — ajatempel kuni jahtumise aegumiseni
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — eksponentsiaalne taganemisloendur

**Vaikimisi jahtumine:**

- OAuth alus: 5s
- API-võtmebaas: 3 s
- API-võti 429: eelistab ülesvoolu `Retry-After` /reset headers/parseable lähtestamise teksti
- Tagasivõtmine: `baseCooldownMs * 2 ** failureIndex`

**Pakkujapõhine korduskatse viivitus.** Pakkuja üksikasjade lehel on a** Proovi viivitus uuesti** vali (Automaatne, 15s kuni 1h). See säästab `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, `PATCH /api/resilience` kaudu). Kui kiiruspiirangu tõrge ei sisalda ülesvoolu uuesti proovimise vihjet, asendab see väärtus pakkuja skaleeritud tagasilöögi ja lähtestab `backoffLevel` väärtusele 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Piiratud sagedusega vea prioriteetsus, kõrgeim kõigepealt: ülesvoolu uuesti proovimise vihje, seejärel ühendusepõhine `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, seejärel teenusepakkujapõhine korduskatse viivitus, seejärel env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, seejärel skaleeritud tagasiminek. Auto eemaldab välja. See mõjutab ainult kiiruspiirangu põhjust, mitte kunagi lõppolekuid.

**Sisemine `Retry-After` ülemmäär pakkuja kohta.** Valikuline `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (täisarv, 1–2592000, `PATCH /api/resilience`, vaikimisi tühi) piirab NEW sisemist ootamist, mis pärineb ülesvoolu `Retry-After` päisest: connection/model jahtumine `checkFallbackError()`, sisemine ooteaeg, mida loevad voogesituse ja mittevoogedastuse veateed (`internalRetryAfterMs` Codex, võti jahenduspause ning See muutub efektiivseks profiiliks `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Reeglid:

- Piiratakse ainult pärast sätte salvestamist loodud ooteaegu; juba salvestatud jahtumised aeguvad oma algsel ajal.
- Laekomplekti korral loetakse `Retry-After` rangelt: positiivsed terved sekundid või tulevane HTTP kuupäev. `60junk`, `-1`, `0`, `1.5` ja aegunud kuupäevad jäetakse kõrvale ning kehtiv `X-RateLimit-Reset` kehtib siis endiselt selle algse kestusega (sellele ei määrata kunagi ülempiiri).
- Selgesõnalised reeglite jahtumised, igapäevased (TPD), nädala- ja seansi kvooditeed, keha/`RetryInfo` vihjed ja sünteetilise lüüsi ümbersõnastamine hoiavad oma tähtaegu.
- See seade ei piira klientidele tagasi saadetud `Retry-After` väärtust, väärtusega või ilma, nii voogesitus- kui ka mittevoogedastusvigade puhul: see jääb samamoodi nagu ülesvoolu saadetud, sõltudes ainult `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Väärtuseta pakkuja säilitab täpselt eelmise käitumise. Funktsioonilipp puudub.

**Äikesevastane karjavalvur:** hoiab ära samaaegsete rikete liigse jahtumise või `backoffLevel` kahekordse suurendamise.

**Samaaegsuse limiit 429 ei roni tagandusredelil.** `429` mille keha teatab samaaegsuse piirangust ("liiga palju samaaegseid taotlusi", "samaaegsuse limiit", "paralleeltaotluse limiit", GLM `并发数过高`), tähendab, et konto on korras, kuid hõivatud. `checkFallbackError()` tagastab põhjuse `concurrency_limited`: viige kohe üle järgmisele ühendusele, jahutage seda fikseeritud `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) või ülesvoolu uuesti proovimise vihje jaoks, hoidke `backoffLevel` muutmata ja määrake `skipProviderBreaker`. Selgesõnaline kvoodi keha võidab ikkagi, seega jääb keha, mis vastab ka kvoodimustrile, kvoodiotsuseks. Tuvastamine: `looksLikeConcurrencyLimit()` in `src/shared/utils/classify429.ts`; otsus: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (murdja `FailureKind`) on muutumatu ja loeb nende kehade puhul endiselt `rate_limit`.

**Voogesisu kioskid ei jahuta kontot.** Kui sisu seiskumise valvekoer (`open-sse/utils/streamHandler.ts`) loobub voost, mis ei saatnud õigel ajal mudeliväljundit, registreerib `markAccountUnavailable()` ühenduse vea, kuid ei seadista jahtumist: seiskumine kuulub selle päringu juurde, enamasti pikk arutluskäik ilma väljundita. Operaatorid saavad uuesti lubada `resilienceSettings.streamStallCooldown.enabled` (vaikimisi `false`).

**Lubatud latentsussignaal `p2c` konto valimiseks.** Iga saadetud katse salvestab oma aja esimese baidini ja tulemuse ühenduse kohta (ja ühenduse + mudeli kohta) mälus jooksvas aknas: viimased 20 proovi 15 minuti jooksul (`open-sse/services/connectionLatencyTracker.ts`, salvestatud `safeLogEvents()`-st `src/sse/handlers/chatHelpers.ts`). Kui `resilienceSettings.p2cLatency.weight` on suurem kui `0` (vahemik 0–20, vaikimisi `0` = on välja lülitatud), liidab `compareP2CConnections()` - `src/sse/services/auth.ts` `weight`-punktid igale paari kandidaadile. Pool sellest tuleneb latentsusest kui suhtarvust kiirema kandidaadiga (kaks korda aeglasem võtab täis poole) ja pool veerevast veamäärast. See tähtaeg kehtib ainult siis, kui mõlemal kandidaadil on vähemalt 3 näidist, nii et uusi kontosid ei karistata ja selle ülemmäär jääb allapoole kvoodiga blokeeritud ja kvoodiga ammendatud karistusi. See reegel tähendab, et aeglane konto võidab jätkuvalt sidemeid kontoga, mida pole kunagi proovitud, nii et proovimata konto ei saa kunagi esimesi näidiseid. `p2cLatency.oneSidedFloorMs` (vahemik 0–600000, vaikimisi `0` = välja lülitatud) valib ühepoolse võrdluse: kui ainult ühel kandidaadil on 3 valimit, rakendatakse latentsustrahvi, kui selle keskmine TTFB on põrandast kõrgemal, mõõdetuna põranda suhtes (kaks korda korrus võtab täis poole), pluss selle veamäära pool. Proovimata kandidaati ei karistata kunagi. See ei lisa oma vooluringi: ebaõnnestunud kontodega tegelevad endiselt jahtumis-, lukustus- ja katkestuskihid. Ühepoolse põranda lisamiseks määrake see `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` või `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` abil.

**Põhjendusraamid taaskäivitavad sisu seiskumise eelarve.** Arutlusmudel suudab mõelda minutite jooksul enne oma esimest nähtavat tunnust: Claude voogestab `thinking_delta`-kaadreid, mille mõtlemistekst võib olla tühi, ja Responses API voogestab ühe arutlusüksuse teise järel. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) tunneb need kaadrid ära ja valvekoer taaskäivitab oma eelarve pöörde tühistamise asemel. Need ei ole ikka veel mudeliväljundid, nii et pööre, mis lõpeb ainult arutlemisega, teatatakse endiselt tühjaks ja pööre, mis peatab arutlemise ja saadab ainult südamelööke, paneb valvekoera ikkagi komistama.

Kiro binaarsed `reasoningContentEvent` kaadrid mittetühja allkirjaga säilitavad selle arutlustegevuse läbi täitja tühja `reasoning_content` deltana. Allkirja ei edastata. Metaandmed, mittetäielikud raamid ja tühjad allkirjad ei taaskäivita sisueelarvet; sõltumatu aktiivse voo ajalõpp ja kliendi tühistamine kehtivad endiselt (`open-sse/executors/kiro/reasoning.ts`).

**Terminalolekud (NOT jahtumine):**

- `banned` — määratud keelatud märksõna / konto keelu tuvastamisega (vt [BAN_DETECTION](../security/BAN_DETECTION.md) ). Päringupõhised ülesvoolu keeldumised (`request_rejected`, nt Anthropic OAuth 403 "Taotlus ei ole lubatud") ei määra seda kunagi: neid loendatakse ühenduse ja mudeli järgi ning see mudel eemaldatakse pöörlemisest kasvava jahtumise piirmääraga `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h) või jahutatakse ühendust, kui mudelit pole teada — `open-sse/services/requestRejectedStreak.ts`
- `expired` (üleminek terminalile pärast piiratud korduskatseid — `EXPIRED_RETRY_MAX = 3` eksponentsiaalse tagasilöögiga —, et mööduvad OAuth vead saaksid ise paraneda enne, kui konto jäädavalt inaktiveeritakse)
- `credits_exhausted`

Need püsivad seni, kuni mandaadid muutuvad või operaator need lähtestab. Ärge kirjutage terminali olekuid üle mööduva jahtumise olekuga.

**Laisk taastumine:** kui `rateLimitedUntil` on möödas, muutub ühendus uuesti sobivaks. Eduka kasutamise korral kustutab `clearAccountError()` kõik veaväljad.

### Ühendusepõhine jahutusest loobumine (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` hoiab ühenduse iga mööduva tõrke korral suunatavana. Viga on endiselt salvestatud (`lastError`, `errorCode`), kuid:

- püsiv jahutus ei jää kunagi külge: `buildMergedConnectionUpdate()` `src/lib/db/providers.ts` jätab maha tulevase `rateLimitedUntil`, mööduva `testStatus` (`unavailable` / `rate_limited`) ja `backoffLevel` läbi `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), olenevalt sellest, kumb kirjutaja need koostas; `setConnectionRateLimitUntil()` on no-op;
- lipu lubamine kustutab selle, mis oli juba säilinud, ja `clearCoolingForOptedOutConnections()` pühib sellised read käivitamisel;
- Mudeli lukustused (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex lapse (codex/spark) jahtumised, ühenduse ulatusega kaitselüliti, kombineeritud ühendusepõhine jahutusjälgija, konto semaforiplokk ja kiiruspiiranguhalduri ülesvoolu pausid loevad kõik vahemälu `isConnectionCoolingDisabled()`, (2 `src/lib/db/providers/rateLimit.ts`).

Terminalolekud (`banned`, `expired`, `credits_exhausted`, `deactivated`) võtavad ikka ühenduse välja ja sama teeb ka Claude "lisakasutuse blokeerimise" kulukaitse (`lastErrorSource: "extra_usage"`), mis on pigem operaatoripoliitika kui jahutamine. Pakkujaüleseid mehhanisme (teenusepakkuja kaitselüliti, pakkuja jahtumisaken) see ei mõjuta.

### Claude OAuth kasutussein: madalama prioriteediga rada + seansipiirangu lähtestamine

**Ulatus:** üks Claude abonemendi (OAuth) ühendus. Mõlemad omadused on** luba ühenduse kohta** (Redigeeri ühenduse → Claude sektsiooni → `lowPriorityMode` / `autoLimitReset` in `providerSpecificData`, mõlemad on vaikimisi välja lülitatud) ja peegeldage Claude Code `/low-priority` ja `/limit-reset` käske (juhtmeleping on jäädvustatud versioonist Claude Code 2.1.263).

**Rakendamine:**

- Oleku masina + vastuse klassifikatsioon: `open-sse/services/claudeLowPriority.ts`
- status/claim kliendi lähtestamine: `open-sse/services/claudeLimitReset.ts`
- Täitja konks (päise süstimine + sama konto uuesti proovimine): `open-sse/executors/base.ts::execute()`
- Valiku püsivus: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Päästiku:** 5-tunnise kasutuse sein — a `429`, mille päistel on `anthropic-ratelimit-unified-status: rejected` ja kui konto on sobilik, `anthropic-ratelimit-unified-slow-offer: treatment`. Midagi ei saadeta enne seda esimest seina 429; sarivõte 429 ilma ühtsete päisteta läbib tavalise jahtumise tee.

**Madalama prioriteediga sõidurada** (`lowPriorityMode`):

- Seinal 429 võtab testamenditäitja pakkumise vastu ja proovib kohe uuesti** sama** konto `anthropic-usage-limit: slow`; rada jääb aktiivseks kuni väljakuulutatud `anthropic-ratelimit-unified-reset` (+ 60s grace) ja iga selles aknas olev päring kannab päist. Pealt võetud 429 ei jõua kunagi `handleChatCore`, seega ühendus on** mitte** panna jahutusse ja seda ei pöörata ära.
- `anthropic-ratelimit-unified-slow-status` hilisematel vastustel: `active` / `not_needed` hoia sõidurada; `slot_busy` (429) või `529` ootavad serveri `anthropic-ratelimit-unified-slow-retry-after` (vaikimisi 20 s, klamber 5–600 s, ± 30% värinat) ja proovige uuesti, piirnedes `anthropic-ratelimit-unified-slow-max-wait` (vaikeseade 20 min, klambriga 1 min–6 h) — möödudes sellest, kui rada lõpeb ja jahtub 10-minutiline blokeering. Ooteaeg on lisaks piiratud päringu enda ülesvoolu käivituse ajalõpu järelejäämisega (`resolveFetchStartTimeout`, vaikimisi 10 min) miinus 5 s varu: ilma selle ülempiirita ületaks 20-minutiline vaikimisi maksimaalne ooteaeg taotluse ja unerežiim katkestataks keset ootamist, jäädes nähtavale `TimeoutError` asemel `max_wait` lõpp- +.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, 5-tunnine akna ümberminek või `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (mis lõpetab selle mis tahes olekus kui `extra_usage`, kuna tasuline ülejääk katab nüüd seina) lõpetab sõiduraja; reaktsioon liigub seejärel tavalisele jahtumisrajale. `budget_exhausted` jäetakse meelde kuni väljakuulutatud eelarve lähtestamiseni (≤ 8 päeva).
- Seinakontroll käitatakse pärast täitja enda 400 juhitud sisekatset (konteksti redigeerimine, thinking/effort klambrid, parameeter automaatne õppimine), nii et sein 429, mis jääb pinnale ainult ühel neist korduskatsetest, püütakse siiski kinni, selle asemel et jõuda jahtumisrajale.
- Olek on ühenduse kohta mälus (taaskäivitamine maksab ühe lisaseina 429 uuesti vastuvõtmiseks).

**Seansipiirangu lähtestamine** (`autoLimitReset`, proovitud enne sõidurada, kui mõlemad on sisse lülitatud):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` plokk; kui `arm: "reset"` ja `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` koos `{ "program": "juniper_tide" }` (organisatsioon UUID alates `providerSpecificData.organizationUUID`, alglaadimisvaru).
- `result: reset|not_limited` → taotlust proovitakse uuesti täiskiirusel (aeglast päist pole). `already_used` / `not_offered` memoise `next_available_at` (vaikimisi üks nädal); iga rike taandub 15 minutiga. Lähtestamine toimub kord nädalas ja see arvestatakse ikkagi nädala limiidi hulka.

Regressioonikaitsed: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Rakenda panga lähtestused automaatselt

**Ulatus:** Codex ja Claude abonemendi (OAuth) ühendused.** Lubatud** : `bankedResetAutoApply` säte on vaikimisi välja lülitatud ja `dry-run`-režiimis (Settings → AI → Rakenda panga lähtestused automaatselt).

**Eesmärk:** kulutavad panga lähtestamisi ise, kui konto satub kasutusseinale, selle asemel, et oodata, kuni operaator vajutab teenusepakkuja piirangute lehel nuppu "Lunasta".

| Krediidi tüüp (`creditTypes`) | Mis on lunastatud                               | Kus see jookseb                                          |
| ----------------------------- | ----------------------------------------------- | -------------------------------------------------------- |
| `codexCredits`                | Codex lähtesta krediiti                         | taustatöö, iga 60 s                                      |
| `claudeCredits`               | Claude pangatoetused (`GRANT` krediidid)        | taustatöö, iga 60 s                                      |
| `claudeSessionReset`          | Claude nädalaseansi limiidi lähtestamine (ülal) | päringu tee sama poliitika kaudu nagu kontopõhine lüliti |

**Rakendamine:**

- Puhas otsus (üks reegel mõlema tee jaoks): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Taustatöö: `src/lib/services/bankedResetAutoApply.ts` (algas `src/instrumentation-node.ts`)
- Claude päringu tee värav: `src/lib/usage/claudeSessionResetPolicy.ts`, registreeritud `setClaudeLimitResetPolicy()` kaudu `open-sse/services/claudeLimitReset.ts`
- Ajalugu, mütsid ja veebihaak: `src/lib/usage/bankedResetAudit.ts`
- Ajalugu API: `GET /api/settings/banked-reset-auto/history?limit=50` (halduse autentimine)

**Otsuse järjekord** (esimene ebaõnnestunud reegel on registreeritud põhjus):

1. Funktsioon on välja lülitatud, krediiditüüp on välja lülitatud või konto on väljaspool rakendust (`accountScope` `all` / `selected` pluss kontopõhine `connections`-kaart).
2. Väljaspool valikulist UTC ajakava (`startHourUtc` > `endHourUtc` ületab keskööd).
3. Ülemmäärad viimase 24 tunni jooksul: `maxPerAccountPerDay` (1), `maxPerDay` (3) ja `minSpacingMinutes` (30) mis tahes kahe lunastamise vahel.
4. Päästik: seinaga ümbritsetud `session` või `weekly` aken (loe `getQuotaWindowStatus().reachedThreshold`, mitte `isAccountQuotaExhausted()`, mis kajastab ainult kontot iga kulutatud aknaga) või krediit, mis aegub `expiringCreditHours` (24) jooksul kontol, mis on kasutanud vähemalt `expiringCreditMinUsedPercent` (50).
5. Loomuliku lähtestamise kaitse: jätke vahele, kui seinaga 5-tunnine aken lähtestub `sessionResetGuardMinutes` (90) piires või seinaga iganädalane aken `weeklyResetGuardHours` (12) piires.
6. Nädala alammäär: jätke 5-tunnine lähtestamine vahele, kui nädalane järelejäänud väärtus on alla `weeklyFloorPercent` (10).
7. `last-resort` režiim: jätke vahele, kui sama teenusepakkuja mõnel teisel rakendusalasse kuuluval kontol on mõlemas aknas vähemalt `poolHeadroomPercent` (10). Krediidi aegumise käivitajad mööduvad sellest.
8. `dry-run` salvestab rea ja ei lunasta midagi; `last-resort` ja `eager` lunastada.

Puuduvad kvoodiandmed ei võimalda kunagi lunastada: teadmata lähtestamisaeg või iganädalane kasutus jäetakse vahele.

**Claude seansi lähtestamine:** kui funktsioon on välja lülitatud või `claudeSessionReset` välja lülitatud, otsustab kontopõhine `autoLimitReset` lüliti täpselt nagu varem. Kui mõlemad on sisse lülitatud, asendab funktsioon kontopõhised lülitid: kohaldamisalasse kuuluv konto võib nõuda ainult siis, kui poliitika seda lubab, ja `dry-run`-režiimis nõuet ei esitata.

**Ohutus:** töö lunastab maksimaalselt ühe krediidi iga linnukese kohta, otsustab enne krediitide lisamist (vahelejäetud kontot ei loetleta kunagi), kasutab idempotentsusklahve `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` ja tühistab konto 1 tunni jooksul pärast ebaõnnestunud kandmist või lunastamist. Iga lunastamine, ebaõnnestumine ja kuivkäivitusotsus kirjutatakse `audit_log`-sse (`action: "bankedReset.redeem"`, ei märke ega krediidi ID-sid); mütsid loetakse nendest ridadest, nii et need jäävad taaskäivitamise ellu. Edukad lunastamised käivitavad ka `provider.reset_redeemed` veebihaagi.

Regressioonikaitsed: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Seansi afiinsus (#7274)

**Ulatus:** üks kliendiseanss (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` päis) on kinnitatud ühele ühendusele,** ükskõik milline** pakkuja.

**Eesmärk:** hoidke mitme käiguga agenti (Claude Code, abistaja, kohandatud agendid) taotluste lõikes samal kontol, vähendades kontoülese konteksti kadu ja korduvaid külmkäivitusi kontopõhise seansi olekuga pakkujate puhul.

**Rakendamine:**

- TTL eraldusvõime: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Uued tihvtid: `fill-first`, `priority` ja `cost-optimized` kinnitavad uue seansi esimesele sobilikule kontole prioriteedi järjekorras (kontode vahelejätmine nende samaaegsuse ülempiiriga), nii et madalamad prioriteedid jäävad ainult tõrkesiirde alla. `expiry-first` koos `expiryFirstOrder: "deadline"` ga kinnitab selle kontole, mille kvoot lähtestatakse esimesena. Teised kontostrateegiad ja `expiry-first` vaikejärjestuses `rate` kinnitavad selle kõige vähem kasutatud kontole (`startsNewSessionsOnLru()`).
- Päise ekstraheerimine (üldine, mis tahes pakkuja): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Püsiva nööpnõelaga laud: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Seade: `sessionAffinityTtlMs` (globaalne TTL ms-des, `0` keelab) — `src/lib/db/settings.ts`. Nimetatud ümber ainult Codexi jaoks mõeldud `codexSessionAffinityTtlMs` migreerimise teel `124_generic_session_affinity_ttl.sql`, mis kannab uue vaikeväärtusena üle kõik varem konfigureeritud Codex TTL.

Enne #7274 oli `resolveSessionAffinityTtlMs()` kõvasti `0`-ga kõigi pakkujate jaoks, välja arvatud `codex`, nii et TTL seadistus (ja seansi päised) ei mõjutanud kusagil mujal, kuigi kinnitusmehhanism ja päise ekstraheerimine olid juba pakkuja-agnostilised. Parandus eemaldas selle varajase tagastamise; TTL kehtib nüüd ühtselt kõikidele pakkujatele, kui see on globaalselt seatud `0` kõrgemale.

Kolme seansi afiinsusega päist ei edastata kunagi ülesvoolu — täitjad loovad oma ülesvoolu päised nullist, selle asemel, et klientide päiseid läbi lasta, nii et see jääb ainult sisemiseks korrelatsiooni ID-ks.

### Tõrkevahetus pärast tühistatud mandaati (`revokedCredentialFailover`)

**Ulatus:** üks kliendipäring (iga kombineeritud päringu sihtmärk jagab seda). liitumine; absent või `any-account` säilitab vaiketõrkesiirde.

**Eesmärk:** kui konto vastab tühistamisklassiga 401 (`token_invalidated`, `token_revoked`, tagasilükatud värskendusluba, deaktiveeritud konto), esitab vaikeruuter päringu järgmisel kontol. OAuth istmete puhul, mis jagavad ühte ülesvoolu asuvat tööruumi (nt mitu ChatGPT Business/Team istekohta), taasesitab see vestluse, mis algas tühistatud istmel sama tööruumi venna-istmel. Operaatorid, kes eelistavad 401-le, saavad seda tõrkesiiret piirata või välja lülitada.

- Säte: `revokedCredentialFailover: { mode, providers }` — `mode` on `any-account` (vaikeseade), `other-workspace` (jätke vahele sama `providerSpecificData.workspaceId` kontod, väärtus Codex saadab kui `chatgpt-account-id`) või `none` (mitte muud pakkuja kontot, klient saab 401). `providers` alistab `mode` pakkuja ID kohta. Skeem: `src/shared/validation/settingsSchemas.ts`; Eraldusvõime: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Enforcement: `src/sse/handlers/chat/revokedCredentialFailover.ts` (classifier and request-scoped guard), wired into `handleSingleModelChat` in `src/sse/handlers/chat.ts`. A combo target the guard blocks is answered locally with `revoked_credential_failover_blocked`, a request-scoped code, so the account it never dialed is not cooled down.
- Muutub ainult päringupõhine tõrkesiirde. Tühistatud kontot tähistavad endiselt `markAccountUnavailable` ja värskendustee nagu varem ning hilisem päring suunatakse tavapäraselt. Ilma tööruumi ID-ta kontosid ei käsitleta kunagi selle jagamisena; kasutage `none`, kui see on liiga lubav.

Regressioonikaitsja: `tests/unit/revoked-credential-failover.test.ts`.

### Eksklusiivsed hallatud seansiühenduse liisingud

**Ulatus:** üks aktiivne hallatav HTTP client/session omab ühte sobilikku OmniRoute ühendust.

**Eesmärk:** pakkuda püsivat eksklusiivset ühenduse omandiõigust klientidele, kes vajavad rasket marsruutimispiiret üle taotluste. See erineb seansi afiinsusest, mis on pehme järjepidevuse eelistus: eksklusiivne liising püsib SQLite elutsükli olekus, jõustab globaalse aktiivse omaniku ja aktiivse ühenduse unikaalsuse ning lükkab tagasi aegunud genereerimise enne pakkuja väljasaatmist.

Funktsioon on valitav API klahvi kohta. Hallatud võtmel peab olema `lease:exclusive` ulatus ja selge, mittetühi `allowedConnections` loend. Iga HTTP klient saab kasutada elutsükli lõpp-punkti; kliendi nime, kasutajaagenti, pakkujat, OAuth meetodit ega mudelit pole vaja. Liisingulepingule kuulub ühendus, mitte mudel, nii et mudeli muudatus säilitab siduvuse, kuni ühendus jääb tavaliselt kõlblikuks. Tavamudeli-, kvoodi-, tervise-, jahtumis- ja lubade loendi reeglid jäävad autoriteetseks ning võivad sama põlvkonna üle kanda teisele tasuta sobilikule ühendusele.

Elutsükkel on `POST /api/v1/session-leases` koos JSON toimingutega `acquire`, `renew` ja `release`. Hallatud järelduspäringud esitavad läbipaistmatu `X-OmniRoute-Lease-Owner` väärtuse ja täpse `X-OmniRoute-Lease-Generation`. Omanik kasutab `vlo_` millele järgneb 43 märki base64url; salvestatakse ainult selle SHA-256 räsi. Iga lõplik väljasaatmispiirkond seob ka autentitud API-klahvi ID ja aktiivse ühenduse ID. Rendikontrolli päised eemaldatakse logidest, säilitatud päringu hetktõmmistest ja ülesvoolu täitjapäistest.

Kui tavalisel marsruutimisel on sobilikud hallatud kandidaadid, kuid iga vaba kandidaadi hõivab välisriigi aktiivne liising, tagastab OmniRoute koodi HTTP `429`, rendivõimsuse puudumise koodi, võimsuse ootamise oleku ja piiratud `Retry-After` mis on tuletatud varaseimast asjakohasest aegumistähtamisest. Tavaline tühi sobivus ei ole rendivaidlus ja säilitab olemasoleva marsruutimise vea semantika.

Seotud mehhanismid jäävad eraldiseisvaks:

- OAuth seansi hõivatus on protsessi kohalik pehme jaotus OAuth kontode jaoks.
- Konto semaforid annavad päringu samaaegsuse load ja lõpevad, kui päring on lõpule viidud.
- Eksklusiivsed hallatud seansirendilepingud on kestvad elutsükli omad koos põlvkonnataraga.

---

## 3. Mudeli lukustus

**Ulatus:** pakkuja + ühenduse + mudeli kolmik.

**Olekujärgne ulatus:** tõrke põhjustanud olek määrab, millisesse võtmesse lukustus kirjutatakse
(`resolveLockoutScope()` asukohas `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — kvoodi- või õigussignaal — lukustatakse **kvoodipere**:
  codexi puhul kogu `codex` / `spark`-ulatus (ühenduse kõik `gpt-5*` mudelid), teiste pakkujate puhul `getQuotaScopedModelForProvider()`.
- `404` lukustab palja mudeli (`getModelLockKey()` kitsendab väärtusele `not_found`).
- Mis tahes muu olek — `5xx` transpordi-/serveritõrked ja OmniRoute’i enda kvaliteedi valideerimise põhjal sünteesitud
  `502` — lukustab ainult **täpse** pakkuja/ühenduse/mudeli kolmiku. Ühe mudeli vigane voog ei anna teavet konto kvoodi kohta; enne seda reeglit eemaldas üks tühi vastus mudelil
  `codex/gpt-5.6-luna` selle ühenduse kõik `gpt-5*` mudelid marsruutimisest 2–30 minutiks (eskaleerudes), samal ajal kui selle kvoot jäi puutumata.
- Kutsuja sõnaselge `scope`-valik on alati ülimuslik (Antigravity edastab väärtuse `"exact"`).

**Eesmärk:** vältida terve ühenduse keelamist olukorras, kus saadaval pole või kvoodipiiranguga on ainult üks mudel.

**Näited:**

- Mudelipõhised kvoodipakkujad, mis tagastavad `429`
- Kohalikud pakkujad, mis tagastavad ühe puuduva mudeli korral `404`
- Pakkujaspetsiifilised režiimi-/mudeliõiguste tõrked (nt Groki režiimid)

**Teostus:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Mudelite jahtumiste juhtpaneel (v3.8.0)

Kasutajaliides: Settings → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Loetleb aktiivsed lukustused järgmiste andmetega: pakkuja, ühendus, mudel, põhjus, expiresAt. Operaatorid saavad kaardilt mudeli käsitsi uuesti lubada.

**REST API:**

- `GET /api/resilience/model-cooldowns` — aktiivsete lukustuste loend
- `DELETE /api/resilience/model-cooldowns` — käsitsi uuesti lubamine. Keha: `{provider, connection, model}`. Autentimine: management.

### Jahtumiste haldur

Kasutajaliides: Monitoring → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Üks leht iga ühenduse jaoks, mis on ajutisel põhjusel marsruutimisest väljas, selle asemel et avada iga pakkuja leht eraldi. See loetleb ühenduste jahtumised, mudelite lukustused ja lõppolekud, eemaldab need ühenduse, valiku või pakkuja kõigi ühenduste kaupa ning muudab enim häälestatud jahtumisreegleid: `streamStallCooldown.enabled` ja OAuthi-/API-võtme `connectionCooldown`-i algset jahtumisaega ning maksimaalseid tagasipöördumise samme (salvestatakse `PATCH /api/resilience` kaudu). Lõppolekud (`banned`, `expired`, `credits_exhausted`) on loetletud, kuid neid siin kunagi ei eemaldata.

Sama lehe kaart **Error cooldown rules** muudab operaatori tõrjereegleid
(`settings.providerErrorRules`) ja pakkujakohaseid kõikehõlmavaid vaikeväärtusi
(`settings.providerErrorDefaults`) `PATCH /api/settings` kaudu — sobitamise kohta vaadake jaotise §7 alajaotist „Operaatori deklareeritud reeglid“. Kestused on Default (selgesõnaline jahtumine puudub), 30 min,
1 h, 5 h, 24 h või kohandatud 1 kuni 43 200 minutini (30 päeva).

**REST API** (`src/lib/resilience/cooldownManager.ts`, autentimine: management):

- `GET /api/resilience/cooldowns[?provider=]` — oleku, allesjäänud jahtumise, tagasipöördumise taseme,
  viimase tõrketüübi ja mudelite lukustustega ühendused (mandaate ei tagastata)
- `POST /api/resilience/cooldowns` — keha `{connectionIds: string[]}` või
  `{all: true, provider?}`; tagastab `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Lukustuse seadete kasutajaliides + eduka päringu põhine taandumisega taastumine (v3.8.23)

Mudeli lukustus muutus alati sisse lülitatud kõvakodeeritud käitumisest täielikult seadistatavaks,
vaikimisi välja lülitatud funktsiooniks, millel on oma seadete kaart ja isetaastuv taastetee.

**Seadete kaart:** Settings → Model Lockout
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
See on **eraldiseisev** eespool kirjeldatud kirjutuskaitstud `ModelCooldownsCard` (mis ainult
_loetleb_ aktiivseid lukustusi) — uus kaart _seadistab parameetreid_. Vaikeväärtused asuvad failis
`DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`):

| Seade                   | Vaikeväärtus                     | Tähendus                                                             |
| ----------------------- | -------------------------------- | -------------------------------------------------------------------- |
| `enabled`               | `false`                          | Põhilüliti — mudeli lukustus on **vaikimisi välja lülitatud**.       |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Ülemteenuse olekud, mida käsitletakse mudelipõhise tõrkena.          |
| `baseCooldownMs`        | `120_000` (120 s)                | Esmase tõrke algne lukustuse kestus.                                 |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Eskaleerunud jahtumise ülempiir.                                     |
| `maxBackoffSteps`       | `10`                             | Eksponentsiaalse tagasipöördumise eskaleerimise sammude maksimumarv. |
| `useExponentialBackoff` | `true`                           | Kas korduvad tõrked eskaleerivad jahtumist eksponentsiaalselt.       |

Seaded säilitatakse tavapärase seadetehoidla kaudu ja valideeritakse vastupidavusseadete skeemi abil; kaart piirab
`baseCooldownMs`/`maxCooldownMs` väärtusi (tingimusel `maxCooldownMs ≥ baseCooldownMs`) ja
`maxBackoffSteps` väärtust.

**Edul põhinev taandumisega taastumine:** taastumine ei toimu **ainult** taimeri aegumise kaudu. Terve
vastus vähendab mudeli tõrgete arvu, nii et vahepeal taastunud mudel lõpetab eskaleerumise
(ja lukustus eemaldatakse) enne taimeri aegumist. Eduka kombinatsiooni sihtmärgi korral kutsub
`open-sse/services/combo.ts` välja `decayModelFailureCount()`
(`open-sse/services/accountFallback.ts`), mis **poolitab** salvestatud
`failureCount` väärtuse (`Math.floor(failureCount / 2)`); kui väärtus jõuab `0`-ni, kustutatakse lukustuskirje täielikult. Selle vastand `recordModelLockoutFailure()` suurendab tõrgete korral arvu
(ja eskaleerib jahtumist) eskaleerimisakna sees. See edul põhinev taandumine täiendab tavalist taimeri aegumist —
kumbki tee võib mudeli uuesti lubada.

### Cross-Key mudeli jahutamine (lubatud, vaikimisi välja lülitatud)

**Ulatus:** teenusepakkuja + mudel, selle pakkuja igas connection/key s.

**Eesmärk:** peatada ühe ajutise ülesvoolu katkestuse korrutamine võtmekogumi suurusega. Kui teenusepakkuja mitu erinevat võtit vastavad samale mudelile mööduva serveriveaga, põleb ülejäänud klahvide vahel pööramine iga katse sama tõrke korral. Kui valvur komistab, jahutab see mudelit lühikeseks ajaks ALL klahvidel, nii et marsruutimine edeneb kohe vennamudeli või sihtmärgi juurde; sama teenusepakkuja teised mudelid jäävad sobilikuks.

**Rakendamine:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), salvestatud `markAccountUnavailable()` -st `src/sse/services/auth.ts`, konsulteerinud `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` kataloogis `open-sse/services/accountFallback.ts` ja tühjendanud `clearModelLock()`, `decayModelFailureCount()` (tervislik reaktsioon) ja `clearAllModelLockouts()`. `scanTransientModelLock()` ja kombineeritud jahutusabiline klassifitseerivad põhjuse `cross_key_model_cooldown` lühiajaliseks kombineeritud uuesti proovimise ootamiseks.

**Invariandid:**

- Väljas, välja arvatud juhul, kui `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (vaikeseade `false`).
- Reisid ainult pärast >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (vaikimisi `2`)** eristuvad** `connectionId`-d ei vasta samale `(provider, model)`, mille kvalifitseeruv olek on `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (vaikimisi `120000`).
- Korduvalt rikkiv võti ei lülita seda kunagi välja; rikkeaken lähtestub, kui jahutus lülitub välja.
- `429` ei võeta kunagi arvesse, isegi kui see on loetletud; aktsepteeritakse ainult mööduvaid 5xx koode (vaikimisi `502,503,504`).
- Jahutusaeg on `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (vaikimisi `45000`); aegumine on laisk ja aegunud failures/entries kärbitakse lugemisel ja kirjutamisel, piiratud kaardiga, nii et olek ei saa mälu lekkida.
- Valikuline pakkujafilter: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (komadega eraldatud kanoonilised ID-d, tühistada = kõik pakkujad).

Regressioonikaitsja: `tests/unit/cross-key-model-cooldown.test.ts`.

**Olekord:** lukustused on **mälus** (protsessipõhistes `Map`-ides, mille võtmeteks on
`ModelLockoutEntry`-d kujul `provider:connectionId:model`, täpse ulatusega lukud kujul
`provider:connectionId:exact:model`), mitte andmebaasi salvestatud
— taaskäivitamisel lähevad need kaotsi. _Seaded_ salvestatakse püsivalt; aktiivne lukustuse _olek_ on ajutine.

---

## 4. Kvoodi jagamise samaaegsuse juhtimine (v3.8.36)

Tellimuskontod (GLM, MiniMax jne) võtavad sageli vastu ainult ~ 1–3 samaaegset taotlust; selle ületamine käivitab 429 sekundit ja jahtumist. See on äge all** kvoodiosa** (`qtSd/…`) kombod, kus mitu API klahvi jagavad ühte ülesvoolu kontot. Kolm kihti hoiavad jagatud konto üle ujutamise eest.

### Ühendusepõhine samaaegsuse ülempiir (`max_concurrent`)

Iga teenusepakkuja ühendus saab deklareerida `max_concurrent` ülemmäära (`provider_connections.max_concurrent`, määratud ühenduses modal / API / DB). Jätke see piiranguteta tühjaks. See on ainuke nupp, mis juhib — all olevat serialiseerimiskihti, mis seab selle konto tegelikule samaaegsusele (nt GLM ~ 1, MiniMax ~ 2).

Järjestatud strateegiaga kombinatsioonis suunatakse sihtmärk, mille ühendused on täis piiri, üle, samal ajal kui teine sihtmärk saab taotlust teenindada. Kui toimingus ei nimetata ühendust, valib teenusepakkuja kontostrateegia ühenduste hulgast, millel on veel pesa. Kui ükski ei saa või kui kombinatsioonil on üks sihtmärk, ootab ühendusteta samm pesa. Samm, mis nimetab ühenduse või strateegia laieneb üheks sihtmärgiks ühenduse kohta, ei oota, kui selle pakkujal pole oma kontojärjekorda: kui iga samm sel viisil vahele jäetakse, on vastuseks `429 concurrency_limited`. Kui kombinatsioonis on `queueDepth` `0` kõrgemal, ootavad mõlemat tüüpi sammud kuni `queueTimeoutMs` ni, enne kui kombinatsioon liigub edasi.

### Mudelipõhised samaaegsuse piirid (`modelConcurrency`)

Ühendus võib lisaks deklareerida täpsed mudelipõhised samaaegsuse ülemmäärad oma `rateLimitOverrides` kaardil:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Seadke see ühenduse modaali (** Rate limiit alistab → mudelipõhised samaaegsuse ülemmäärad** , üks `model=cap` rea kohta) või `PATCH /api/providers/[id]` kaudu sama JSON-kujuga. Peamised semantika:

- **Kogu ühendust hõlmav vs mudelipõhine:** `maxConcurrent` jääb ühisühendust hõlmavaks laeks. Mõlema rakendumisel omandatakse mõlemad väravad aatomiliselt samas liitväravas (`global → provider → account → model`); tõhus käitumine on rangem kohaldatav piir.
- **Täpne mudeli ja võtme vaste:** võti on mudelistring, mis edastatakse täitjale pärast marsruutimislahutust — tavaliselt tühi ülesvoolu mudeli ID (`glm-5`), mitte kliendipoolne `provider/model` alias (`zai/glm-5` ei ühti `glm-5`). Väärtused on positiivse täisarvuga samaaegse taotluse ülemmäärad.
- **Kohalik järjekord, avastamata:** üleliigsed päringud lokaalselt olemasoleva queue/timeout semantikaga (tipitud `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` vastuvõtuvead). OmniRoute ei tuvasta ega järelda ülesvoolupoliitikat — see jõustab operaatori seadistatud täpsed ülemmäärad. Küllastunud mudelivärav ei keela kunagi teenusepakkujat ega loo kunagi püsivat mudeli lukustamist; ülesvoolu 429/cooldown/fallback käitumine jääb vea tagamise vahendiks.
- **Ühenduse kohta, protsessi ulatus:** piirangud on andmebaasiühenduse kohta ja neid hoitakse mälus, nii et kaks sama ülesvoolu API-võtit uuesti kasutavad ühendust ei koordineeri end üksteisega.
- **Konfigureerimata tähendab muutmata:** kaardi väljajätmine (või armatuurlaua välja tühjaks jätmine) ei lisa mudeliväravat. Konfiguratsiooni näide ilma universaalse pakkuja piiranguta:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Ühendusepõhise päevataotluse piirmäär (`rpd`)

`rateLimitOverrides.rpd` piirab, mitu vestlustaotlust ühendus päevas saadab. Seadke see ühenduse modaali (** Määra piirang alistab → RPD** ) või API kaudu; `0` või tühi väli tähendab, et korki pole:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Lähtesta:** `rolling` (vaikimisi) loeb viimased 24 tundi; `fixed` alustab uut päeva `rpdResetTime` (UTC, vaikimisi `00:00`).
- **Aken:** `rpdWindowHours` (1–24, vaikimisi 24) lühendab perioodi, mida kork katab. Veeremine loeb nii palju tunde tagasi. Fikseeritud loendab sellise pikkusega aknaid alates `rpdResetTime` ja alustab sealt iga päev: `5` alates `00:00` lähtestab kell 05, 10, 15, 20 ja 00 h.
- **Mis loeb:** kaasa arvatud kõik pakkujale antud vestluskatsed, ebaõnnestunud vestlused ja armatuurlaua mudelitestid. Taotlus, millest kohalik järjekord keeldub, annab oma pesa tagasi.
- **Korgi juures:** ühendus lähtestab `rate_limited_until` = järgmise ja päring läheb teisele kontole või kombineeritud sihtmärgile. Kui ühtki pole jäänud, kuvatakse kliendil kiiruspiirangu viga. See on kohalik keeldumine: kaitselüliti riket pole, mudeli lukustust pole.
- **Korgi vahetamine** tõstab pausi, mille vana kirjutas, ja jätkab loendust. Pakkuja määratud pikemat jahtumist ei lühendata ega tühistata kunagi.
- **Taaskäivita:** loendusi hoitakse `key_value` (nimeruum `rpdCounters`), kirjutatakse 15 sekundi jooksul ja väljalülitamisel.

### Kvoodi jagamise taotluse serialiseerimine

Kui kvoodijagamise saatmine sihib ühendust, mis deklareerib positiivse `max_concurrent`, esitatakse sellele samaaegsed taotlused** konto** serialiseeritakse ühendusepõhise semafoori kaudu (klahv `qsconn:<connectionId>`): liigsed päringud** järjekorras ootama** konto üle ujutamise asemel. On küll** tõrgeteta avatud** — küllastunud järjekord või ajalõpp kulgeb edasi ilma pesa, mitte ei lükka kunagi tagasi saadetavat taotlust. Lülitage sisse** Seaded → Vastupidavus → Kvoodi jagamine ühenduse kohta samaaegsus** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, vaikimisi sees). Ilma `max_concurrent` korgita on käitumine muutumatu.

> Kvoodijagamise marsruutimise värav (`selectQuotaShareTarget`, DRR + P2C) on ise tõrkeavatud ja _defitseerib_ ainult ühe ühendusega ühenduse — prioriteedid, nii et see semafor on see, mis tegelikult üleujutust sisaldab.

### Kombineeritud jahtumist arvestav uuesti proovimine

Iga kombineeritud strateegia puhul, välja arvatud ring-robin, fusioon ja konveier (kui see on lubatud), ootab taotlus, mis kristalliseerib 429 SHORT mööduva jahtumise jaoks, ja saadetakse uuesti, selle asemel, et tagastada 429 —, see hõlmab Gemini-klassi TPM/RPM aknaid (~ 60s uuesti proovimine pärast mõlemat mudelit) kombineeritud mudelite piirmäär. Piiratud `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`)** Seaded → Vastupidavus** ; `COMBO_COOLDOWN_WAIT_*` env vars määrab vaikeväärtused, kuni sinna väärtus salvestatakse. See ei oota kunagi `quota_exhausted` (lukus keskööni) või auth/not-found põhjustel. Kui `comboTimeoutMs` on seatud, ei alga ootamine, mis ei saa enne seda tähtaega lõppeda (#18998): kombinatsioon vastab `COMBO_TIMEOUT` 504 asemel kohe oma terminali vastusega.

Sihtmärk, mille lukk sai otsa ajal, mil aeglasem sihtmärk veel keeldus, on juba vaba, nii et kombinatsioon alustab korraga lisaringi, selle asemel, et oodata aeglasemat. Lisaraund ei lähe arvesse `maxAttempts` puhul, kuid selle kõned lähevad arvesse `maxGlobalAttempts` puhul. Kui see ebaõnnestub, tuleb järgmisena oodata sihtmärke, mis olid käivitamise ajal veel lukus, ja see ootamine läheb arvesse. Kui ootamine pole lubatud või kui `comboTimeoutMs` jätab vähem aega kui eelmisel ringil, siis lisaringi ei tehta.

Round-robin kasutab endiselt seda ühe ühendusega kinnitatud native-Codexi pöörde ootamist.

Kombo saab `config.comboCooldownWaitEnabled: false` abil loobuda. Ainult sõnasõnaline `false` keelab need jagatud kombineeritud ooteootused (saatmisjärgne jahtumine ja väljasaatmiseelne circuit-open/model-lock ootamine) ja nende oote-eelarve ajalõpu-põrandalaienduse. Puuduv või `true` säilitab globaalse poliitika; `true` ei saa lubada globaalselt keelatud ootamist. Selgesõnaline `targetTimeoutMs` võidab ikkagi. See loobumine ei muuda eraldi natiivse Codexi nööpnõela saatmiseelset ootamist.

Sama värav katab ärasaatmiseelse juhtumi (#16319): kui kombinatsiooni iga sihtmärk jäetakse vahele enne mis tahes katse tegemist, kuna selle mudel on lühikeses mööduvas lukustuses, ootab nullkatseta tee samade lagede all ja saadetakse uuesti, selle asemel et vastata vihjevabale `503 ALL_TARGETS_SKIPPED`-le. Kui ootamine pole lubatud (lagi, katse või eelarve on ammendatud või funktsioon on välja lülitatud), uuendatakse terminali vastust `429 rate_limit_error`, mis kannab `retry_after` / `reset_at` alates varaseimast mööduva lukustuse aegumist; kvoot, autentimine ja leidmata lukud hoiavad vihjeteta 503.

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

## 5. Päringujärjekorra vastuvõtukontroll (v3.8.49 · issue #6593)

**Ulatus**: kohalik pakkujapõhine+ühendusepõhine päringusageduse piirangu järjekord (`open-sse/services/rateLimitManager.ts`, mille aluseks on Bottleneck), üks kiht allpool kolmest eespool kirjeldatud mehhanismist.

**`maxWaitMs` piirab järjekorra-ootamist; `executionMaxWaitMs` piirab täitmist.**
Need kaks on teadlikult eraldatud ega toida teineteist.

`resilienceSettings.requestQueue.maxWaitMs` on **järjekorra-ootamise eelarve**: see hõlmab pakkujakoha ootamist ja seejärel olekus QUEUED viibimist ning selle taimer tühistatakse hetkel, kui töö lahkub olekust QUEUED ja alustab täitmist (`rateLimitManager.ts`, `wrappedFn`). Seda ületav päring ei jõua kunagi ülesvooluni. Vaikimisi 30000ms, mille määrab `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` failis `src/lib/resilience/settings.ts` ja mille kinnitab `tests/unit/ratelimit-admission-control-6593.test.ts`, nii et selle muutmine muudab selle testi punaseks, selle asemel et jätta see lõik vaikselt aegunuks.

`resilienceSettings.requestQueue.executionMaxWaitMs` on see, mida Bottleneck saab töö `expiration`-väärtusena ja mille taimer käivitub alles pärast väljasaatmist. See on varukaitse täitjatele, millel pole oma ülesvoolu ajalõppu, ja see tõstetakse täitja enda fetch'i-alustamise ajalõpuni, kui see on pikem, nii et see ei saa katkestada tervet käimasolevat vastust. Vaikimisi 600000ms (10 min).

Järjekorraeelarve suunamine `expiration`-väärtusse on see, mis varem tappis mitteinkrementaalsed lüüsid keset teekonda — need töötavad õiguspäraselt minuteid enne esimesi baite — ja seetõttu kuvatakse aegumine kujul `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504), samas kui järjekorraeelarve kannab järjekorra-ajalõpu koodi. Kumbagi saab alistada keskkonnamuutujate `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) või juhtpaneeli kaudu
(**Seaded → Vastupidavus**). Normaliseerimisel piiratakse mõlemad vahemikku 1ms–24h.

**Ülimuslikkus mõlema puhul:** keskkonnamuutuja määrab ainult _vaikimisi väärtuse_. `resilienceSettings.requestQueue`-s püsisalvestatud väärtus (juhtpaneel / API-patch, salvestatud `key_value`-sse) on sellest ülimuslikum ja ühendusepõhine `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` on omakorda sellest ülimuslikum. Keskkonnamuutuja seadmine juurutusel, kus püsisalvestatud väärtus on juba olemas, ei muuda seega midagi — selle asemel tühjendage või värskendage püsisalvestatud seadet.

Järjekorras viibimist piirab `maxWaitMs`; allolev `maxQueueDepth` piirab seda, kui palju kutsujaid võib korraga järjekorras olla.

**Kehas teatatud korduskatsed: tempo pidamine vs lukustus.** 429-keha võib nimetada oma ooteaja (Gemini `RetryInfo.retryDelay`, tekst "retry after Ns"), mille loeb `updateFromResponseBody`. Ühenduse `maxWaitMs`-i sisse mahtuv ootus on tempo pidamine: piiraja tühjendab selleks ajaks oma reservuaari ja järjekorras olevad kutsed saadetakse välja, kui see taas täitub. `maxWaitMs`-ist pikemat ootust ei suuda järjekord ära istuda — Gemini vastab ammendunud päevakvoodile `retryDelay: "86399s"`. Ümberehitatud 429 peal edastatud `Retry-After` (#16528) paneb reservmehhanismi mudeli selleks aknaks juba lukku, kuid ka piiraja peatamine selle pärast peataks ikkagi iga kutse, mis jõuab võtmeni liiga vara (näiteks pärast vastupidavuse lähtestamist), kogu `maxWaitMs`-i vältel. Kui selline ootus pärineb tüübitud Google'i `RetryInfo`-detailist (päritoluga `google_rpc_retry_info`) ja võtme piiraja on juba mudelile piiritletud (vt `getLimiterKey`), muutub 429 selle asemel mudeli lukustuseks sellel ühendusel (`lockModelForLongBodyRetry` failis
`open-sse/services/rateLimitManager/bodyRetryPause.ts`, ülempiiriga 24h) ning piirajat ei peatata. Kontovalik jätab selle luku tõttu mudeli vahele `isModelLocked()` kaudu ning samamoodi teeb seda kombo väljasaatuse-eelne värav ühendusele kinnitatud sihtmärkide puhul. Antigravity puhul, mille piiraja on kvoodiperekonna kohta, kehtib lukustus täpsele mudelile, nagu ka tema muud kvoodilukud. Ka kliendi küsitud nimi lukustatakse, kui alias lahendas selle sellele mudelile, sest need kontrollid kasutavad küsitud nime; see lukustatakse täpselt (`lockExactModel`), nii et alias, mis ületab antigravity kvoodiperekonda või codex'i ulatuse, ei lukusta kunagi iseennast. Proosavihje, tüüpimata `retryDelay` või kogu ühenduse jagatud piiraja jätab pausi alles. Kui piiraja, mille 429-tee just üles ehitas, siiski peatub, tõrjutakse kutsuja, kelle järelejäänud järjekorraaeg lõpeb enne pausi, kohe järjekorra-ajalõpu koodiga (`checkLimiterPause`), selle asemel et seda aega ära oodata; salvestatud lõpp ankurdatakse enne piiraja koostamist, kus Bottleneck käivitab oma värskenduskella, ja iga hilisem reservuaari muudatus unustab selle. Seda katavad
`tests/unit/rate-limit-long-body-retry-lockout.test.ts` ja
`tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — sisselülitatav vastuvõtu ülempiir (uus).** `resilienceSettings.requestQueue.maxQueueDepth`
piirab seda, kui palju päringuid võib ühe pakkuj+ühenduse kohta korraga järjekorras oodata (ilma et neid oleks veel välja saadetud). Kui järjekorras on juba `maxQueueDepth` päringut, tõrjutakse uus päring kiiresti tüübitud
`code: "RATE_LIMIT_QUEUE_FULL"` veaga **enne**, kui see üldse jõuab `limiter.schedule()`-ni
— nii on tõrjumine odav ja toimub enne igasugust allavoolu prompt'i tihendamise / tõlkimise tööd selle päringu jaoks. Vaikimisi `0` =
keelatud, mis säilitab olemasoleva piiramata järjekorra käitumise; piiratud vahemikku 0–100000.
Alistamine `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) või
`resilienceSettings.requestQueue.maxQueueDepth` (juhtpaneel / API-patch) kaudu.

Vastuvõtukontroll ise on puhas funktsioon
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), nii
et seda saab ühiktestida ilma tõelise Bottleneck'i piirajata.

> RFC, mis avas #6593, pakkus välja ka lipu `bypassCompressionOnRateLimit`.
> Selle repositooriumi toruliin `open-sse/services/compression/` on
> viiba/konteksti pakkimine väljuvas LLM-päringus (`chatCore.ts`,
> ploki `resolveCompressionSettings`/`selectCompressionStrategy` ümbruses),
> mitte HTTP-vastuse pakkimine sünteesitud 429-kehade puhul — sõnaselge
> möödaviigu lipu jaoks pole vastavat kooditeed olemas. See viibapakkimise
> samm käib päringu toruliinis praegu samuti _enne_ funktsiooni
> `withRateLimit()`, nii et ümberjärjestamine, et jätta see järjekorra
> täitumise tagasilükkamisel vahele, on eraldi ja suurem muudatus kui selle
> issue ulatus; seda **ei** juurutatud siin tahtlikult ja see jäetakse
> jätkutööks, juhul kui CPU kokkuhoiu võit kaalub üles ümberjärjestamise
> riski.

### Kiirusepiirangu automaatse lubamise turvavõrk ja ühenduse kaitse (`rateLimitProtection`)

**Automaatse lubamise turvavõrk** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, vaikeväärtus `true`):
Vaikimisi lubab OmniRoute automaatselt kiirusepiirangu järjekorrakaitse kõigil aktiivsetel API-võtme pakkujaühendustel (`getProviderCategory(provider) === "apikey"`). See tagab, et sissetulevad päringud kiirustundlikele ülesvoo API-võtmetele pannakse järjekorda ja neid piiratakse Bottleneck'i kaudu, selle asemel et need purskkuksid ülesvoo 429-vigadena. Turvavõrku saab alistada keskkonnamuutujaga `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` keelab, `true`/`1`/`on` sunnib sisse), mis läheb ette salvestatud armatuurlaua seadele (**Seaded → Vastupidavus** / `PATCH /api/resilience`).

**Ühendusepõhise `rateLimitProtection` semantika:**
Ühendusepõhist kiirusepiirangu kaitset jälgitakse pakkujaühenduste tõeväärtusväljaga `rateLimitProtection` (SQLite'is salvestatud kui `rate_limit_protection`):

- **Selgesõnaliselt sees (`rateLimitProtection === true`)**: Kiirusepiirangu kaitse on selle ühenduse jaoks selgesõnaliselt lubatud, olenemata pakkuja kategooriast või sellest, kas automaatse lubamise turvavõrk on sisse lülitatud.
- **Selgesõnaliselt väljas (`rateLimitProtection === false`)**: Keelab selgesõnalise kaitse, kuid **ei** jäta aktiivset API-võtme ühendust globaalsest automaatse lubamise turvavõrgust välja. Funktsioonis `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`) on `false` ja `undefined` võrdväärsed: ainult väärtust `rateLimitProtection === true` käsitletakse selgesõnalise alistamisena. Kui `rateLimitProtection` on `false` (või määramata), vastab aktiivne API-võtme ühendus ikkagi automaatse lubamise tingimusele ja jääb kiirusepiirangu kaitse alla.
- **Ühendusepõhist loobumist pole**: Operaator ei saa praegu väljendada "see üksik aktiivne API-võtme ühendus peab töötama ilma kiirusepiirangu järjekorrakaitseta", säilitades samal ajal automaatse lubamise teistele aktiivsena. Et API-võtme ühendused töötaksid täielikult ilma kiirusepiirangu järjekordadeta, tuleb turvavõrk globaalselt välja lülitada (`RATE_LIMIT_AUTO_ENABLE=false` või `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Toetatud kirjutamisteed:**

- **`POST /api/rate-limits`**: Toetatud halduse kirjutamistee ühenduse `rateLimitProtection` lülitamiseks (`{ connectionId: string, enabled: boolean }`). Kutsumine väärtusega `enabled: true` lülitab selgesõnalise kaitse sisse; kutsumine väärtusega `enabled: false` eemaldab selgesõnalise kaitse (kuigi aktiivsed API-võtme ühendused jäävad globaalse turvavõrgu alla, kui automaatne lubamine on sees).
- **`PUT /api/providers/[id]`**: Tahtlikult **ei** võta vastu ega pööra väärtust `rateLimitProtection` (#11278). Pakkujaühenduse metaandmete uuendamine tee `PUT /api/providers/[id]` kaudu ei muuda kunagi salvestatud kiirusepiirangu kaitse olekut.

---

## 6. Aeglase voo läbilaskevõimega valvekoer (#9709)

Valikuline `resilienceSettings.streamRecovery.throughputWatchdog` valvur tuvastab ülesvoolu, mis saadab endiselt tükke, kuid toodab assistendi väljundit, mis jääb alla konfigureeritud kasuliku väljundkiiruse. See erineb teadlikult jõudeoleku ajalõpust: südamelöögid ja metaandmed ei lähtesta kumbagi taimerit ega loeta edenemiseks. See erineb ka raske katse tähtajast (#9153), mis jääb väljundkvaliteedist sõltumata absoluutseks ohutuks ülemmääraks.

Enne katkestamist vajab valvekoer soojendusperioodi, millele järgneb täielik veerev aken. See loendab teksti deltasid vestluse lõpuleviimistest ja vastustest API väljundsündmustest (konservatiivne UTF-8 baidi puhverserver), ignoreerib ainult kasutust ja tühje sündmusi ning peatab otsuse tegemise ajal, kui tööriistakutsung või arutlussündmused on lendu. See on vaikimisi keelatud ja seda saab lubada `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` ga (see env-väärtus annab ainult vaikeväärtuse — võidab salvestatud `resilienceSettings.streamRecovery.throughputWatchdog.enabled` tõeväärtus; vt selle juhendi ülaosas olevat env-vs-armatuurlaua tähtsuse märkust); aken, soojenemine, minimaalne kiirus ja minimaalne mõõdetav väljund on piiratud normaalse vastupidavuse seadete normaliseerimiskihiga.

Kui see on lubatud, rakendatakse valvekatkestus ainult aktiivsele ülesvoolu katsele. Enne mis tahes kliendile nähtavaid baite võib olemasolev sama konto varajase taastamise tee katse uuesti avada. Pärast sidumist ei esitata voogu kunagi pimesi uuesti; järelliite saab õmmelda ainult olemasolev turvalise keskvoo jätkulepinguga. Lõpetamine jääb ühekordseks, nii et kasutusarvestust ja semafori vabastamist ei dubleerita.

---

## 7. Ülesvoolu oleku ümbermääratlemine (valesti teatatud kvoodivead)

**Ulatus:** üks ülesvoolu lüüs, mis teatab ajutisest kvoodi ammendumisest vale HTTP-olekuga.

**Eesmärk:** parandada eksitav olek ENNE klassifitseerimist, et allavoolu tarbijad (varumootor, kombinatsioonide koondamine, kliendile suunatud vastus) näeksid tõrke tegelikku uuesti proovimise võimalust.

Mõned lüüsid annavad AJUTISEST kvoodi ammendumisest teada mitteuuesti-proovitava HTTP-olekuga. `agentrouter.org` tagastab standardse `429` asemel `403` (mõnikord `400`) koos hiinakeelse kehaga
(`用户额度不足` / `额度不足`). Kliendid nagu Claude
Code käsitlevad `403`-i püsiva veana ja katkestavad seansi ning ilma paranduseta
klassifitseeriks varumootor selle `AUTH_ERROR`-iks, mitte kvoodisündmuseks.

**Teostus:**

- Registri + vaste: `open-sse/config/upstreamStatusRestatement.ts` — pakkuja reeglite loend (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), sobitatud `applyStatusRestatement()` kaudu.
- Väljakutsekoht: `open-sse/handlers/chatCore.ts`-i plokk
  `providerFailure:` (umbes real 3654), kohe pärast seda, kui
  `parseUpstreamError()` töötleb ülesvoolu vastust, mille HTTP-olek näitab viga
  (`!providerResponse.ok`), ja enne mis tahes klassifitseerimise käivitamist, et iga allavoolu tarbija näeks parandatud olekut. `200` SSE-voo sisse põimitud vead läbivad eraldi hilisema voo töötlemise tee ja **ei ole** praegu selle haagi poolt kaetud — teadaolev piirang, mida pole agentrouteri vale oleku puhul veel vaja, sest selle viga avaldub veaga HTTP-olekuna.
- Uuesti proovimise sobivus: `429` kuulub loendisse `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`), seega kannab ümbermääratud viga tegelikku uuesti proovimise akent, selle asemel et avalduda surnud `403`-na.
- Sünteetiline `60s` väärtus `defaultRetryAfterMs`-i jaoks (`upstreamStatusRestatement.ts`) on ainult see, mida ümbermääratud vastus ütleb **kliendile**; see ei ole ühenduse sisemine jahutus-/lukustusperiood — seda juhib eraldi mehhanism, mis ümbermääratud viga tegelikult käsitleb (Connection Cooldowni astmeliselt kasvav tagasipöördumise viivitus, §2, API-võtmega pakkujate baasväärtus `3s`; või Model Lockout, §3, mudelipõhise kvoodiga pakkujate (nt agentrouter) puhul). Marsruuter võib sisemiselt uuesti proovimiseks sobivaks muutuda varem kui kliendile reklaamitav `60s` aken — see on tahtlik varu, mitte viga.

Püsivaid vigu (agentrouteri `无权访问模型` — sellele mudelile puudub juurdepääs) ei määrata KUNAGI ümber: `excludeMarkers` tühistab reegli isegi siis, kui `textMarkers` sobivad, mistõttu viga säilitab algse oleku ja miski ei proovi seda lõputult uuesti. Sobivat pakkuja klassifitseerimisreeglit
(`agentrouter-model-access-denied` failis `open-sse/config/providerErrorRules.ts`:
`reason: "auth_error"`, `scope: "model"`, deklareeritud `6h` baasjahutus)
kasutab `checkFallbackError` (`open-sse/services/accountFallback.ts`)
_enne_ üldist apikey-kategooria `FORBIDDEN` varajast tagastust, tingimusel
`honorsRuleLockScope(provider)` (#10334 — praegu ainult agentrouteri puhul `providerErrorRules.ts`-is oleva `HONORS_RULE_LOCK_SCOPE_PROVIDERS` lubatud loendi kaudu). Reeglis deklareeritud 6-tunnine jahutus liigub edasi väärtusena `fallbackResult.baseCooldownMs`, kuid see suunatakse endiselt olemasolevasse mudelipõhise kvoodi lukustuse teesse (`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`, mida #10334 ei muutnud, välja arvatud jahutuse allikas): see piiratakse operaatori `mlSettings.maxCooldownMs` väärtusega (vaikimisi `1_800_000ms` / 30 minutit), nagu kõik muud mudelilukustused, ning _püsiv lukustuse põhjus_ jääb olemasolevaks kõvakodeeritud väärtuseks `"forbidden"`, mitte reegli väärtuseks `"auth_error"` — kogu ahelas võetakse arvesse ainult jahutuse kestust, mitte põhjusestringi. Ühendus ise jääb aktiivseks; sama ühenduse sõsarmudeleid see ei mõjuta.

Ümbermääratud kvoodivead (`额度不足`) jõuavad tootmises pakkuja reeglini
(`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"`, ilma oma deklareeritud jahutuseta — rakendub püsivuskihi skaleeritud tagasipöördumise vaikeviivitus). Alates versioonist #10334 kasutatakse `scope`-i
`ProviderErrorRuleMatch`-is kogu töövoos, kuid **ainult** pakkujate puhul, kes kuuluvad loendisse `HONORS_RULE_LOCK_SCOPE_PROVIDERS` (`providerErrorRules.ts` —
praegu ainult `"agentrouter"`, tingimusel `honorsRuleLockScope()` kaudu). Kõigi
teiste pakkujate puhul jääb `scope` informatiivseks, täpselt nii nagu enne versiooni #10334.
`checkFallbackError` annab sobitatud reegli ulatuse edasi väärtusena
`fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) on jagatud kaitse, mis kinnitab, et
`ruleScope`-i on tõepoolest ohutu käsitleda ühenduseülese, isetaastuva signaalina (ulatus `"connection"`, põhjus `quota_exhausted`, mitte kunagi `permanent`, mitte kunagi `creditsExhausted` — kaitse juhuks, kui tulevases reeglis seotakse ulatus
`"connection"` püsiva konto olekuga). Seda kutsuvad kaks tarbijat:

- **Püsivus** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): selle asemel, et langeda läbipääsupakkujasse** mudeli kohta** lukustusharu (agentrouter on `passthroughModels: true` → `hasPerModelQuota()` tagastab `true`), rakendab see** ajutine ühenduse jahtumine** — `testStatus: "unavailable"` + `rateLimitedUntil`, mitte kunagi terminali olekut (`credits_exhausted`/`banned`/`expired`) —, nii et ühendus taastub ise, kui jahtumine möödub, selle asemel et nõuda mandaadi käsitsi lähtestamist. Vahele jäetud ühenduste puhul `disableCooling: true` (#2997): see loobumine jätab vahele ka mudelipõhise lukustuse, nii et ühendus jääb marsruutitavaks (vt allpool jaotist "Ühendusepõhise jahutuse loobumine").
- **Sama taotlusega kombineeritud marsruutimine** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): sama kaitse tähistab ühenduse mälus oleva `exhaustedConnections` komplektiga, võtmega `${provider}:${connectionId}`. See jätab vahele ainult ülejäänud SAME-REQUEST sihtmärgi, mis _ise juba kannab seda täpset `connectionId`_ oma sihtobjektil (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` enne `exhaustedConnections` otsingut) — tavaline mudeliloendi kombinatsioon, kus õdede-sihtmärkidel pole kinnitatud `connectionId` `X-OmniRoute-Selected-Connection-Id` ja ainult ühe väljasaatmise kohta. tabab seda võtmemängu. Sel tavalisel juhul on tõeline kaitse allesjäänud jala vastu, mis kasutab äsja ammendatud kontot, NOT see komplekt — see on ülaltoodud püsivuskiht (ühenduse `rateLimitedUntil` on nüüd tulevikus) koos sama valvuriga, mis tõrke korral `transientRateLimitedProviders` summutab (vt "Kaheastmeline disain" ja koodi kommentaari `isAgentrouterConnectionQuotaScope` `allowRateLimitedConnection` `combo.ts`(`open-sse/services/combo.ts:1005-1013`, `targetExhaustion.ts`) annab NOT sisse teenusepakkuja ülejäänud osadele, nii et mandaadivaliku `rateLimitedUntil` filtrit ( `:2734-2738`) austatakse tavaliselt ja ülejäänud jalg kas valib mõne muu, endiselt sobiliku agendiruuteri ühenduse või ebaõnnestub `src/sse/services/auth.ts:1238` — selle haru pole lihtsalt saadaval.

### Kaheastmeline ülesehitus: oleku ümberjutustus, seejärel klassifitseerimine

Oleku ümberjutustuse (`upstreamStatusRestatement.ts`) ja pakkuja
klassifitseerimise reeglid (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) on eraldi registrid, mis kasutavad mõlemad võtmena
pakkuja ID-d ja tekstimarkereid, kuid käivituvad eri kohtades ja täidavad eri
eesmärke: ümberjutustus kirjutab HTTP-oleku varakult `chatCore.ts`-is ümber;
klassifitseerimisreeglid valivad varuvariandi `reason` ja lukustuse `scope`
(`model` / `provider` / `connection`) `checkFallbackError()`-i sees
(`open-sse/services/accountFallback.ts`).

Klassifitseerimisreeglid näevad täielikku vea **teksti** (seda on vaja kehas
olevate markerite, näiteks `额度不足`, sobitamiseks) nende pakkujate puhul, kes
on loetletud faili `providerErrorRules.ts`
`FULL_TEXT_RULE_PROVIDERS` lubatud loendis — praegu ainult `"agentrouter"`.
Kõigi teiste **sisseehitatud kataloogi** pakkujate puhul annab
`checkFallbackError` funktsioonile `getProviderErrorRuleMatch` edasi ainult
struktureeritud vea (`{code, type}`), millest piisab päise-, oleku- ja
koodipõhiste reeglite jaoks, kuid mitte kehateksti markerite jaoks.
Abifunktsioon `resolveRuleMatchBody()` teeb selle valiku: lubatud loendis
olevate pakkujate puhul täielik veatekst, muul juhul struktureeritud viga.
**Sisseehitatud** pakkuja lisamine loendisse `FULL_TEXT_RULE_PROVIDERS` on
selgesõnaline pakkujapõhine lubamine — see on olemas selleks, et iga loendis
mitte oleva pakkuja vaikekäik jääks bait-baidilt muutumatuks.

Reegli `scope` (`model` / `provider` / `connection`) on eraldi lubamine
valikust `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` avaldab selle
ainult kujul `fallbackResult.ruleScope` ning järgnevad tarbijad arvestavad
sellega muuna kui informatiivse sildiga ainult nende pakkujate puhul, kes on
samas failis loetletud `HONORS_RULE_LOCK_SCOPE_PROVIDERS` lubatud loendis
(läbi `honorsRuleLockScope()` — praegu ainult `"agentrouter"`). Vt ülal
jaotist „Kvoodivigade ümberjutustus”, et näha, mida teeb
`scope: "connection"` vaste tegelikult pärast pakkuja sellesse lubatud
loendisse lisamist.

**#11104 — operaatori deklareeritud reeglid mööduvad mõlemast lubatud loendist.**
Operaator saab käitusaegse pakkujapõhise reegli deklareerida seadistuse kaudu
`settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`)
ilma seda faili muutmata. Operaatori reegli piiramine
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS`-iga — need loendid
on mõeldud sisseehitatud kataloogireeglite **vaikekäitumise** kaitsmiseks —
muudaks seadistusmehhanismi iga pakkuja puhul peale juba loetletud pakkujate
toimimatuks, sest reegli deklareerimine on juba operaatori selgesõnaline
lubamine. Nii `resolveRuleMatchBody()` kui ka `honorsRuleLockScope()` kontrollivad
esmalt `hasOperatorRuleForProvider()`-it: operaatori reegliga pakkuja saab
toorveateksti ja tema deklareeritud `scope`-i järgitakse olenemata sellest,
kas pakkuja esineb ühes või mõlemas lubatud loendis.

**Operaatori deklareeritud reeglid** (`OperatorProviderErrorRule`): igal reeglil
on valikuline `status` ja valikuline `match` (veateksti lihtne,
tõstutundetu alamstring, mitte kunagi RegExp, mistõttu ei saa see põhjustada
ReDoS-i) ning määratud peab olema vähemalt üks neist kahest. Kui mõlemad on
määratud, kasutatakse nende vahel tingimust AND; välja puudumine sobitub
kõigega, seega `{match: "insufficient_quota"}` sobitub mis tahes olekuga,
mis seda koodi sisaldab. Võidab esimene sobiv reegel. `cooldownMs` lubab
väärtuse kuni 30 päeva; reegleid võib kokku olla kõige rohkem 50.

**Kõikehõlmavad vaikeväärtused** (`settings.providerErrorDefaults`, lubatav, määratakse
`setOperatorProviderErrorDefaults` kaudu): `{[provider]: {cooldownMs, scope?, reason?}}`,
kus `cooldownMs` on 1 minutist kuni 30 päevani. Vaikeväärtust rakendatakse ainult siis,
kui ükski operaatori reegel ega sisseehitatud kataloogireegel ei sobinud, ning ainult
402, 403, 408, 429 ja 5xx vigadele. Päringu kuju vead (400, 404, 409, 413, 422) ja
paljad 401-d säilitavad oma senise käsitluse. Kui `reason` pole sõnaselgelt määratud,
tuleneb põhjus olekust samamoodi nagu `classifyError` puhul. Vaikeväärtuse deklareerimine
loetakse `hasOperatorRuleForProvider()` jaoks operaatori reegliks, seega järgitakse selle
`scope`-i (vaikimisi `"connection"`). Vaikeväärtuse tegelik ooteaeg on pikem väärtusest
`cooldownMs` ja teenusepakkuja enda korduskatse vihjest (`Retry-After`,
`x-ratelimit-reset` või kehas olev lähtestamisvihje — sama vihje, mida mootor järgib, kui
ühenduse ooteaja seadistus "use upstream retry hints" on sisse lülitatud), mistõttu võib
vaikeväärtus lühikest ülesvoolu vihjet pikendada, kuid ei lühenda kunagi tegelikku
lähtestamist. Sõnaselge operaatori reegel säilitab täpselt oma `cooldownMs`-i. Ei reegel
ega vaikeväärtus möödu ühenduse ooteaja kaitsetest `markAccountUnavailable`-is: aktiivset,
pikemat ooteaega ei lühendata ning lõplikku olekut ei kirjutata üle. Sisseehitatud
tekstidetektorid, mis käivituvad `checkFallbackError`-is varem (krediidid ammendatud,
päevane kvoot, konto deaktiveeritud), jäävad oma fraaside puhul endiselt eelisjärjekorda.

**Teadaolev puudujääk — `providerRuleRegistry`-it ei kontrollita HTTP 400 puhul.**
`checkFallbackError`-i `BAD_REQUEST` haru klassifitseerib oleku 400 täielikult oma
mustrimassiivide (`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS` jne failis `accountFallback.ts`) kaudu ning tagastab tulemuse
enne, kui jõutakse ülal asuva `configuredRule`/`getProviderErrorRuleMatch` haruni.
Sisseehitatud kataloogireegel (või operaatori reegel) väärtusega `status: 400` on
süntaktiliselt korrektne, kuid ei käivitu kunagi. Ükski olemasolev reegel ei sihi praegu
400-d, seega tootmises midagi ei mõjuta — kuid tulevase 400 reegli jaoks tuleb esmalt
seda haru muuta. See on suurem muudatus kui ühe reegli lisamine (see klassifitseerib 400
ümber kõigi teenusepakkujate puhul, kes juba tuginevad massiivipõhisele käitumisele) ning
jääb ühe teenusepakkuja reegli lisamise ulatusest välja.

### Uue kvooti valesti esitava lüüsi lisamine

1. Registreerige üks reeglimassiiv `statusRestatementRegistry`-is
   (`open-sse/config/upstreamStatusRestatement.ts`). Hoidke `textMarkers`-id
   teenusepakkujapõhistena; ärge taaskasutage üldisi ingliskeelseid fraase, mis võivad
   sattuda konflikti `CREDITS_EXHAUSTED_SIGNALS`-iga
   (`open-sse/services/accountFallback.ts`).
2. Soovi korral registreerige klassifitseerimisreeglid
   `open-sse/config/providerErrorRules.ts`-is (`providerRuleRegistry`), et valida õige
   lukustuse ulatus (`connection` kontot hõlmava kvoodi puhul, `model` mudelipõhiste
   vigade puhul). See samm jõustub tootmises ainult nende teenusepakkujate puhul, kelle
   reeglid vajavad kogu veateksti (kehamarkerid): lisage teenusepakkuja ID samas failis
   `FULL_TEXT_RULE_PROVIDERS`-isse — vastasel juhul edastab `checkFallbackError` reeglile
   ainult struktureeritud `{code, type}` vea ning kehateksti reegel ei sobitu aktiivse
   liiklusega kunagi. Ainult `status`-i/`headers`-ite põhjal sobituvad reeglid (nagu
   Opencode'i või Minimax'i omad) seda lubamist ei vaja. Eraldi, kui reegel deklareerib
   `scope: "connection"` ja eesmärk on tegelik kogu ühendust hõlmav ooteaeg koos sama
   päringu kombinatsiooni vahelejätmisega (mitte ainult informatiivne silt), lisage
   teenusepakkuja ID samas failis `HONORS_RULE_LOCK_SCOPE_PROVIDERS`-isse — see määrab,
   kas `isAgentrouterConnectionQuotaScope()`-i laadset kasutust lubatakse
   `markAccountUnavailable()`-is (`src/sse/services/auth.ts`) ja
   `applyComboTargetExhaustion()`-is
   (`open-sse/services/combo/targetExhaustion.ts`); ilma selleta liigub `scope`
   endiselt läbi `fallbackResult.ruleScope`-i, kuid miski ei rakenda seda.
3. Lisage ühiktestid, mis peegeldavad faile
   `tests/unit/upstream-status-restatement.test.ts` ja
   `tests/unit/agentrouter-error-rules.test.ts` (kaasa arvatud
   not-permanent / not-creditsExhausted kaitsed ning — kui teenusepakkuja vajab
   lubatud loendit — test, mis kinnitab, et `resolveRuleMatchBody()` tagastab kogu teksti
   ainult selle teenusepakkuja puhul).

`chatCore.ts`, `classifyError`-i ega kombinatsiooni jaoks pole muudatusi vaja.

#### Väljapääsu ämbriga lukk (#10880)

`EGRESS_BUCKETED_LOCK_PROVIDERS` (avatud koodi perekond) teenusepakkujaid käsitletakse IP-salgatuna ülesvoolu (avatud koodi tasuta tase on IP-salvestatud, mitte kontosalvestatud — vt #9611): status-429 -salastatud `quota_exhausted`** või** `rate_limit_exceeded` jahutab maha kõik lubatud loendis olevad perekonnaühendused, mille viimane teadaolev väljapääs IP ühtib ebaõnnestuva ühenduse omaga, enne kui rotatsioon saab neid proovida — väldib N-1 garanteeritud-ebaõnnestunud ülesvoolukõnesid (sama kujuga kui #10460/#10525). `rate_limit_exceeded` on lisatud teadlikult: `markAccountUnavailable` -teel avatud koodi spetsiifilised reeglid ei kattu kunagi ( headers/body ei anta `checkFallbackError`, avatud koodi pole `FULL_TEXT_RULE_PROVIDERS`), nii et 429, mille kehas on tellimiskvoodi tekst ("kuukasutuslimiit on saavutatud"), klassifitseeritakse `quota_exhausted` enne cooldown-teksti, (1 quota `accountFallback.ts` `buildSubscriptionQuotaFallback`; `status_429` reegel saavutatakse alati — samas kui kvoodivaba 429 (lihtne kiiruspiirang) klassifitseerib `status_429` reegli kaudu `rate_limit_exceeded` ja jahutab siiski IP perekonda. Lubatud teenusepakkuja jaoks on IP-salvestatud tariifipiirang sama signaal kui ammendatud kvoot. Ausad piirid:

- **Parim pingutus** : lukk lahendab ühenduse viimase teadaoleva `egress_ip` `proxy_logs` (24h aken, sünkroonne, vahemälu puudub). Külm vahemälu (egress IP never probed) või ükski rida → rikkis ühendust jahutab endiselt haru (salvestatud nagu täna), ainult ükski õde-vend pole lukustatud.
- **Mitte kunagi terminal** : jahtumine on kvoodiakna uuendamine (`testStatus: "unavailable"`); püsivat olekut ei tuletata kunagi IP-taseme signaalist. `disableCooling` ühendused jätavad haru täielikult vahele.
- **Lukustage lubatud loendis oleva perekonna detailsuse muudatused** : see on ulatuse muudatus, mitte ainult optimeerimine. opencode on `passthroughModels` pakkuja, nii et enne seda haru valmistas 429 MUDELIpõhise lukustuse; see loob nüüd ühenduse jahutamise — sealhulgas operaatori jaoks, kes kasutab üht ühendust ilma õdede-vendadeta. See on detailsus, mille avatud koodi reeglite tabel juba õigeks deklareerib (`scope: "connection"`, `providerErrorRules.ts`), mida pole seni austatud, kuna avatud koodi pole `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Haru kirjutab tõrkeühenduse jahtumise + `backoffLevel` ise, peegeldades ühenduse ulatusega agentruuteri haru, ja tagastab — mudelipõhise ploki ja alloleva üldise teeni jõudmist.
- **Komplektis** : nagu agentruuteri haru, eirab ulatus teadlikult `persistUnavailableState`/`isCombo` madalamat versiooni, mida kombineeritud helistaja rakendab numbrile 429. Mudelipõhine lukustus ei ole selle ulatuse nõrgem vorm, see on vale ühik: see ei ütle midagi ammendatud IP kohta, nii et kombineeritud pöörlemine jätkaks ühe garanteeritud ebaõnnestunud venna kõne põletamist.
- **Õdede-vendade ohutus** : õde-venda, kes on juba terminalis (banned/credits_exhausted) või on juba pikemal jahtumisel, ei kirjuta kunagi üle.
- **Eksklusiivne lubatud loend** : `EGRESS_BUCKETED_LOCK_PROVIDERS` laiendamine on selge omaniku otsus; puudub üldine juhtmestik (muster #10334/#10419). Sõsarpäring seob sama lubamisloendi, mitte ei korda seda SQL literaalina, nii et selle laiendamine jääb üherealiseks muudatuseks.
- **Väljapääsu IP pöörlemine, mõlemas suunas** : otsinguaken (24h) on palju laiem kui väljapääsu-IP vahemälu TTL (5 min), seega on "viimane teadaolev IP" ajalugu, mitte praegune olek. Kui ühenduse puhverserver aknas pöörleb, võib lukk olla** preili** tõeliselt jagatud IP (salvestatud IP on uus, ammendamata) — ja sümmeetriliselt võib see** jahutage õde-venda, kes on sellest ajast eemale pööranud** kurnatud IP. Teine juhtum maksab sellele vennale ühe jahutusakna; mõlemad on ajaloopõhise otsingu parima jõupingutuse piirangud.
- **Maksumus** : kaks `proxy_logs` piiratud skaneerimist (aknafiltreeritud `idx_pl_timestamp` kaudu), ainult sagedusel 429. Uut indeksit pole (migratsioon 134 YAGNI). Mõõdetud keskmise suurusega reaalliiklusega DB koopiaga; suure läbilaskevõimega eksemplar mahutab samas aknas proportsionaalselt rohkem ridu.

---

## Muud vastupidavuse omadused

- **22 marsruutimisstrateegiat** (prioriteedi, kaalutud, ümmargune, kontekstirelee, täitmine enne, p2c, juhuslik, vähimkasutatud, kuluoptimeeritud, lähtestamisteadlik, lähtestamisaken, aegumistähtaeg, pearuum, kvoodiga kaalutud, range-juhuslik, automaatne, lkgp, konteksti optimeeritud, vahemälu optimeeritud, fusioon) —, [AUTO-COMBO.md](../routing/AUTO-COMBO.md) )
- **Lähtestateadlik marsruutimine** (v3.8.0) — eelistab ühendusi kvoodi lähtestamise aja järgi.
- **Taustarežiimi halvenemine** — Responses API-päring, mis läbib vestluse lõpuleviimise, kaotab `background: true` ja lõpetatakse sünkroonselt, koos hoiatusega logis. Pakkujad, kes kasutavad otse Responses API seda veel ei toeta: vaadake [jaotist Tõrkeotsing](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Dünaamiline tööriistapiirangu tuvastamine** — loobub pakkujatest, kui tööriistade arvu piirangud saavutavad.
- **Hädaabi** — juhib `OMNIROUTE_EMERGENCY_FALLBACK`; operaatorid saavad selle ilma taaskäivitamiseta lehel Funktsioonilipud alistada. Kombineeritud sihtmärgid ja automatiseeritud proovid (armatuurlaua konto test, kombineeritud reaalajas test, hinnangud) ei võta seda kunagi, seega teatab test testitud konto veast.

---

## Kui OmniRoute ise on kättesaamatu

Pakkuja kaitselüliti, ühenduse jahutus ja mudeli lukustus töötavad kõik lüüsis. Kui klient ei saa lüüsiga ühendust, kuvatakse ühenduse tõrketeade. OmniRoute ei saa seda ebaõnnestumist vahele jätta. Klient otsustab, kas proovib uuesti ja millist teadet näidata.

OmniRoute ebaõnnestub kiiresti ja ei tarnita automaatset kliendipoolset tagavara. Päringute saatmine otse teenusepakkujale ajal, mil lüüs on maas, jätaks vahele eelarved, põhipoliitikad, piirded ja taotluste logid ning esitaks arve kasutaja enda teenusepakkuja kontole ilma ette teatamata. Kliendi kasutamiseks ilma OmniRoute-ta lülitage see selgesõnaliselt sisse:

- `omniroute config disconnect claude` (või `codex`) suunab kliendi tagasi oma teenusepakkuja juurde. See töötab peatatud lüüsiga: redigeerib ainult kliendi konfiguratsioonifaili ja kasutab uuesti `<DATA_DIR>/backups/<tool>/` olevaid varukoopiaid.
- `omniroute config reconnect claude` (või `codex`) suunab kliendi ühenduse ajal salvestatud sätetega tagasi OmniRoute.

- `GET /api/health` kontrollib elavust ilma autentimiseta.
- `GET /api/health/ping` kontrollib valmisolekut, sealhulgas seda, kas andmebaas reageerib.
- `GET /api/monitoring/health` annab autentitud helistajatele sügavama ülevaate tervisest.
- `omniroute launch <tool>` uurib `/api/monitoring/health` d enne kliendi käivitamist. See võib automaatselt käivitada kohaliku lüüsi. `--no-start` korral annab kättesaamatu lüüsi tulemuseks `GatewayUnreachable` ja väljumiskoodi `69`.

Kliendi ja OmniRoute ühenduse katkestamiseks järgige [käsku Taasta kliendi konfiguratsioon](../guides/UNINSTALL.md#revert-client-configuration).

---

## Silumine

- Kaalutud combo vastab `503 all_targets_cooling_down` (`Retry-After` on määratud, `diagnostics.excluded` loetleb kõik sihtmärgid koos `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → pool on seadistatud ja ühendatud, iga sihtmärk on lihtsalt tõrkekindlustaimeri poolt välistatud; hoiatus `[COMBO] Weighted selection: every target excluded before dispatch — …` nimetab põhjused ja järelejäänud sekundid. Sama combo `404 no_executable_targets` tähendab, et ükski tõrkekindlustaimer polnud kaasatud (pole midagi käivitada või iga konto ei läbinud saadavuse kontrolli). Ehitatud failis `open-sse/services/combo/pinRecovery.ts` failis `targetResolution.ts` kogutud välistamiste põhjal.
- Kõik pakkuja võtmed jäetakse vahele → kontrolli nii kaitselüliti olekut KUI ka iga ühenduse välju `rateLimitedUntil`/`testStatus`.
- Pakkuja jääb pärast lähtestamisakent jäädavalt välistatuks → kood loeb otse `state`-väärtust meetodite `getStatus()`/`canExecute()` asemel.
- Üks võti ebaõnnestub, teised peaksid töötama → eelista ühenduse jahutust, mitte kaitselülitit.
- Ainult üks mudel ebaõnnestub → eelista mudeli lukustust, mitte ühenduse jahutust.
- Olek peaks ise taastuma, kuid ei taastu → kontrolli tulevikku osutavat ajatemplit ja lugemisteed, mis värskendaks aegunud olekut. Püsivad olekud nõuavad käsitsi muutmist.

---

## Kinnitatud mudeli kättesaamatus

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` on vaikimisi välja lülitatud ja seda saab lubada ilma taaskäivituseta. See kehtib püsivate üheklahviliste OpenAI ühenduste ja ühilduvate ühenduste kohta, millel on kontrollitav ülesvoolu vestluse lõpetamine või vastuste lõpp-punkt. Selgesõnaline HTTP 404 peab tuvastama ülesvoolu saadetud täpse mudeli. Kaks sõltumatut päringut 24 tunni jooksul kinnitavad selle ühenduse, versiooni, lõpp-punkti ja mudeli puudumist. Kinnitus aegub 30 päeva pärast teist vaatlust. Sama ulatuse puhul aktsepteeritud edukas vastus tühjendab selle ja mandaadi või lõpp-punkti muudatused annavad värskendatud ühendusele uue versiooni. Sondid suudavad siiski mudelit kontrollida ja nende tõrked ei aita kinnitusele kaasa.

Marsruutimine jätab kinnitatud sihtmärgid vahele ja saab siiski valida mõne muu ühenduse või kombineeritud sihtmärgi. Kui ükski sihtmärk ei ole kinnitatud puudumise tõttu sobilik, tagastab otsevestlus `404 model_not_found`. Aegumine ei anna kunagi kliendile suunatud `Retry-After`. Kataloogi nähtavust ja tavalisi jahtumisi hallatakse eraldi.

<a id="runtime-state--agent-quick-reference"></a>

## Tööaja oleku — agendi kiirviide

> Teisaldati sõna-sõnalt olekust `AGENTS.md` → "Resilience Runtime State" (PR #12743), nii et agendijuhend jääb 40 000 kontekstieelarve alla. See on ülaltoodud jaotiste koondatud, agendi poole suunatud vaade; nummerdatud jaotised jäävad täielikuks viiteks.

OmniRoute on kolm omavahel seotud, kuid erinevat ajutise rikke mehhanismi. Marsruutimise käitumise silumisel hoidke nende ulatus eraldi. Vaadake [3-kihilist vastupidavusdiagrammi](../diagrams/exported/resilience-3layers.svg) (allikas: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ), et saada lühidalt kaarti.

### Pakkuja kaitselüliti

**Ulatus** : kogu pakkuja, nt `glm`, `openai`, `anthropic`.

**Eesmärk** : lõpetage liikluse saatmine teenusepakkujale, mis upstream/service tasemel korduvalt ebaõnnestub, nii et üks ebatervislik pakkuja ei aeglustaks iga päringut.

**Rakendamine** :

- Põhiklass: `src/shared/utils/circuitBreaker.ts`
- Chat gate/execution juhtmestik: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Tööaja olek API: `src/app/api/monitoring/health/route.ts`
- Jagatud ümbrised: `open-sse/services/accountFallback.ts`
- Püsiva oleku tabel: `domain_circuit_breakers`

**osariigid** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: tavaliiklus on lubatud.
- `DEGRADED`: varajase hoiatusriba — tõrked ületasid lagunemisläve, kuid mitte veel katkestusläve; liiklus liigub endiselt, armatuurlauad näitavad hoiatust. Kehtiv ühenduse test või vaikne aken ilma uue veata tagastab selle `CLOSED` (aken on `docs/architecture/RESILIENCE_GUIDE.md` -l).
- `OPEN`: teenusepakkuja on ajutiselt blokeeritud; helistajad saavad teenusepakkuja-ahela avatud vastuse või kombineeritud marsruutimine hüppab teisele sihtmärgile.
- `HALF_OPEN`: lähtestamise ajalõpp on möödas; lubage uurimistaotlus. Edu sulgeb kaitselüliti, ebaõnnestumine avab selle uuesti.

**Vaikimisi** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, tarbitakse `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` kaudu `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` in `src/sse/handlers/chatHelpers.ts`). Kogu teenusepakkuja kaitselüliti töötab `circuitBreakerThreshold` / `circuitBreakerReset` kaudu:

| Profiil  | degradeerub juures | avaneb kell (`circuitBreakerThreshold`) | lähtesta (`circuitBreakerReset`) |
| -------- | -----------------: | --------------------------------------: | -------------------------------: |
| OAuth    |                `5` |                                     `8` |                            `60s` |
| API võti |                `7` |                                    `12` |                            `30s` |

`local` profiil (`2` errors / `15s`) on olemas ka `PROVIDER_PROFILES`, kuid see pole kaitselülitisse ühendatud: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) aktsepteerib ainult `oauth` või `apikey` ja `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) tagastab ühe neist kahest (registreerimata pakkujad saavad `apikey`).

`PROVIDER_PROFILES` defineerib ka `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) ja `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, kus kohalikud väärtused on inertsed samal põhjusel nagu ülal: need võimsus** globaalse teenusepakkuja jahtumise lubamise aknavärav** (`PROVIDER_COOLDOWN_ENABLED`, vaikimisi välja lülitatud) — pakkujataseme kirje `open-sse/services/providerCooldownTracker.ts` is loetakse jahutuseks ainult pärast `providerFailureThreshold` tõrkeid `providerFailureWindowMs` ja seejärel jahutatakse `providerCooldownMs`. Need on NOT pingelülitite künnised — ei häälesta neid, oodates kaitselüliti käitumist. Iga vaikeväärtus on `OMNIROUTE_PROVIDER_BREAKER_*` ja `OMNIROUTE_CIRCUIT_BREAKER_*` env vars kaudu alistatav; käitusaja täpsusega viitetabel elab `docs/architecture/RESILIENCE_GUIDE.md`.

Ainult pakkuja taseme rikkeolekud peaksid teenusepakkuja kaitselüliti välja lülitama:

```ts
(408, 500, 502, 503, 504);
```

Ärge lülitage kogu teenusepakkuja kaitselülitit välja tavaliste account/key/model vigade korral, nagu enamik `401`, `403` või `429` juhtumeid. Need kuuluvad tavaliselt ühenduse jahtumisele või mudeli lukustamisele. Üldine API-võtme pakkuja `403` peaks olema taastatav, välja arvatud juhul, kui see on klassifitseeritud terminali provider/account veaks.

Kaitselüliti kasutab laiska taastamist, mitte taustataimerit. Kui `OPEN` aegub, värskendavad sellised lugemised nagu `getStatus()`, `canExecute()` ja `getRetryAfterMs()` olekut olekusse `HALF_OPEN`, nii et armatuurlauad ja kombineeritud koostajad ei välista aegunud pakkujat igaveseks.

### Ühenduse jahtumine

**Ulatus** : üks pakkuja connection/account/key.

**Eesmärk** : jätke ajutiselt vahele üks halb key/account, võimaldades samal teenusepakkujal teistel ühendustel jätkata päringute teenindamist.

**Rakendamine** :

- Write/update tee: `src/sse/services/auth.ts::markAccountUnavailable()`
- Konto selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Jahutusarvutus: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Seaded: `src/lib/resilience/settings.ts`

Olulised väljad pakkuja ühenduste kohta:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Konto valimise ajal jäetakse ühendus vahele, kui:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Ka jahtumised on laisad: kui `rateLimitedUntil` on minevik, muutub ühendus uuesti sobivaks. Eduka kasutamise korral kustutab `clearAccountError()` `testStatus`, `rateLimitedUntil`, veaväljad ja `backoffLevel`.

Ühenduse jahtumise vaikekäitumine:

- OAuth baasjahutus: `5s`.
- API-klahvi baasjahutus: `3s`.
- API-võti `429` peaks eelistama ülesvoolu uuesti proovimise vihjeid (`Retry-After`, lähtestamispäised või sõelutav lähtestamistekst), kui need on saadaval.
- Korduvad taastatavad tõrked kasutavad eksponentsiaalset tagandamist:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Äikesevastane karjakaitse hoiab ära sama ühenduse samaaegsete rikete korduva jahutusaja pikendamise või `backoffLevel` kahekordse suurendamise.

Terminali olekud ei ole jahtumised. `banned`, `expired` (mis muutub terminaliks alles pärast N piiratud korduskatset `EXPIRED_RETRY_MAX` kaudu) ja `credits_exhausted` jäävad kättesaamatuks seni, kuni credentials/settings muutub või operaator need lähtestab. Ärge kirjutage terminali olekuid üle mööduva jahtumise olekuga.

### Mudeli lukustus

**Ulatus** : pakkuja + ühenduse + mudel.

**Eesmärk** : vältige kogu ühenduse keelamist, kui ainult üks mudel pole saadaval või selle ühenduse jaoks on kvoot piiratud.

Näited:

- Mudelipõhise kvoodi pakkujad tagastavad `429`.
- Kohalikud pakkujad tagastavad ühe puuduva mudeli `404`.
- Pakkujapõhised mode/model -lubade tõrked, näiteks valitud Grok režiimid.

Mudeli lukustus töötab `open-sse/services/accountFallback.ts` ja võimaldab samal ühendusel jätkata teiste mudelite teenindamist.

### Silumisjuhised

- Kui kõik teenusepakkuja võtmed jäetakse vahele, kontrollige nii teenusepakkuja kaitselüliti olekut kui ka iga ühenduse `rateLimitedUntil`/`testStatus`.
- Kui pakkuja näib pärast lähtestusakent jäädavalt välistatud, kontrollige, kas kood loeb `getStatus()`/`canExecute()` asemel töötlemata `state`.
- Kui üks teenusepakkuja võti ebaõnnestub, kuid teised peaksid töötama, eelistage ühenduse jahtumist teenusepakkuja kaitselülitile.
- Kui ainult üks mudel ebaõnnestub, eelistage mudeli lukustamist ühenduse jahutamise asemel.
- Kui olek peaks ise taastuma, peaks sellel olema tulevane timestamp/reset ajalõpp ja lugemistee, mis värskendab aegunud olekut. Püsivad olekud nõuavad käsitsi mandaadi või konfiguratsiooni muutmist.

---

## TLS-i sõrmejäljed ja varjatus

Tarnijapõhine varjatus (JA3/JA4, CCH, obfuskeerimine) on dokumenteeritud eraldi — vt `docs/security/STEALTH_GUIDE.md` (git; ei kompileerita kataloogi `/docs`).

---

## Vastupidavuse testimine (faas 8 · plokk C)

Lisaks vastupidavusloogika ühiktestidele koormavad kolm testi käituskeskkonda tegelikes stressi- ja tõrkeolukordades (kõik on integratsiooni-/öötestid — ükski ei blokeeri PR-sid):

| Test        | Kirjeldus                                                                                                                                                                                                            | Käivitamine                            |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| Chaos       | Võltsitud ülesvoolu sõlm süstib tegelikku latentsust, lähtestamisi, ajalõppe ja 503-vigu; kontrollib, et kaitselüliti (circuit breaker) avaneb/taastub ja et `checkFallbackError` liigitab 503 taastatava varuveana. | `RUN_CHAOS_INT=1 npm run test:chaos`   |
| Heap-growth | ~500 voogu iga `createSSEStream` kohta `--expose-gc` all; ebaõnnestub, kui hunnik (heap) kasvab üle ülempiiri (OOM-kaitse #3069).                                                                                    | `npm run test:heap`                    |
| k6 soak     | Pidev koormus `/api/monitoring/health` vastu; p95- ja veakünnised.                                                                                                                                                   | `k6 run tests/load/k6-soak.js` (öösel) |

Teste orkestreerib `.github/workflows/nightly-resilience.yml` (cron + käsitsi käivitamine). Vaikimisi `test:integration` käigus jätavad kaaose- ja hunniku testid end ise vahele (ilma `RUN_CHAOS_INT`/`--expose-gc`-ta).

---

## Vaata ka

- [Arhitektuurijuhend](./ARCHITECTURE.md) — Süsteemi arhitektuur ja sisemised mehhanismid
- [Kasutusjuhend](../guides/USER_GUIDE.md) — Tarnijad, kombod, CLI-integratsioon
- [Auto-Combo mootor](../routing/AUTO-COMBO.md) — 16-faktoriline skoorimine, režiimipaketid
