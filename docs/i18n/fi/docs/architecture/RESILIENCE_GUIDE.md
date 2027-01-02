# Resilience Guide (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute on kolme erillistä, mutta toisiinsa liittyvää joustavuusmekanismia. Jokaisella on eri laajuus ja tarkoitus. Pidä ne erillään, kun korjaat reitityskäyttäytymistä.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Lähde: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Env-vs-dashboard ensisijaisuus joustavuuden vaihtajille.** Opt-in resilience vaihtaa ympäristöstä — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — toimittaa vain _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Boolean säilyi `resilienceSettings` (Dashboard →** Asetukset → Resilience** / `PATCH /api/resilience`, tallennettu `key_value`) voittaa env-arvon: normalisointi (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) säilyttää tallennetun loogisen arvon aina, kun sellainen on olemassa. Tällaisen env var:n asettaminen `true` :ksi käyttöönotossa, jossa kojelautaan on jo tallennettu `false` ei siksi muutu mitään. — käännä kytkin sisään** Asetukset → Resilience** (tai tyhjennä tallennettu kenttä) sen sijaan.

## 1. Palveluntarjoajan katkaisija

**Laajuus:** koko palveluntarjoaja (esim. `glm`, `openai`, `anthropic`).

**Tarkoitus:** lopeta liikenteen lähettäminen palveluntarjoajalle, joka epäonnistuu toistuvasti upstream/service tasolla.

**Toteutus:**

- Ydinluokka: `src/shared/utils/circuitBreaker.ts`
- Johdot: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Tila API: `GET /api/monitoring/health`
- Palauta API: `POST /api/resilience/reset`
- Kääreet: `open-sse/services/accountFallback.ts`
- DB -pöytä: `domain_circuit_breakers`

**Osavaltiot:**

- `CLOSED` — normaali liikenne sallittu
- `DEGRADED` — -liikenne on edelleen sallittua, mutta kohonneita palveluntarjoajan vikoja seurataan; palaa `CLOSED` :hen riittävän onnistumisen yhteydessä, kelvollisen yhteystestin jälkeen tai pisimmän `OPEN` pidon jälkeen viimeiselle vikatyypille (sen `cooldownByKind` arvo, muuten `resetTimeout`, × `maxBackoffMultiplier`, vähintään yksi jäähtyminen) ilman uutta vikaa
- `OPEN` — palveluntarjoaja tilapäisesti estetty; yhdistelmäreititys ohittaa sen
- `HALF_OPEN` — reset aikakatkaisu kulunut; tutkintapyyntö sallittu

**Konfiguroitavat oletusasetukset (`open-sse/config/constants.ts`, näkyvät Dashboardissa → Settings → Resilience):**

| Luokka    | Heikentynyt klo   | Avautuu klo        | Nollaa aikakatkaisu |
| --------- | ----------------- | ------------------ | ------------------- |
| OAuth     | 5 epäonnistumista | 8 epäonnistumista  | 60-luku             |
| API-avain | 7 epäonnistumista | 12 epäonnistumista | 30s                 |

`degradationThreshold` ohjaa kun palveluntarjoaja syöttää `DEGRADED`; `failureThreshold` ohjaa, kun se avautuu ja ohitetaan. `PROVIDER_PROFILES.local` (2 vikaa / 15 s) on määritelty `open-sse/config/constants.ts` butissa** ei vielä kytketty** : `getProviderCategory()` palauttaa vain `oauth` tai `apikey`, joten paikalliset palveluntarjoajat käyttävät OAuth tai API-avainprofiilia.

**Matkakoodit:** vain tarjoajatason tilat `[408, 500, 502, 503, 504]`. Tee NOT laukaisu tilitason virheiden varalta (useimmat 401/403/429 — niistä kuuluvat cooldowniin tai työsulkuun).

**Laiska toipuminen:** kun `OPEN` vanhenee, `getStatus()`, `canExecute()`, `getRetryAfterMs()` päivittää tilaksi `HALF_OPEN`. Sama lukema (ja seuraava virhe) hajottaa vanhentuneen `DEGRADED` takaisin muotoon `CLOSED`. Taustaajastinta ei tarvita.

---

### Ota käyttöön maailmanlaajuinen palveluntarjoajan viilennys (ikkunaportti)

Neljäs,** opt-in** kerros (`PROVIDER_COOLDOWN_ENABLED`, oletus** pois** ) säilyttää ristiinpyyntömuistin epäonnistuneista palveluntarjoajista `open-sse/services/providerCooldownTracker.ts` ssä, jota tarkastelee yhdistelmäkohderesoluutio, joten peräkkäiset yhdistelmäpyynnöt lopettavat juuri epäonnistuneen palveluntarjoajan uudelleenkävelemisen. Palveluntarjoajatason merkinnät kunnioittavat `PROVIDER_PROFILES` -ikkunaporttia:

| Profiili  | matkat jälkeen (`providerFailureThreshold`) | sisällä (`providerFailureWindowMs`) | viilentää (`providerCooldownMs`) |
| --------- | ------------------------------------------: | ----------------------------------: | -------------------------------: |
| OAuth     |                                        `10` |                             `15min` |                           `5min` |
| API avain |                                        `15` |                             `30min` |                          `10min` |

Palveluntarjoaja on kynnyksen alapuolella** ei** harkittu jäähdytys; menestys tyhjentää ikkunan. Yhteystason merkinnät (`provider:connectionId`) säilyttävät sen sijaan eksponentiaalisen `minRetryCooldownMs → maxRetryCooldownMs` perääntymisen. Ohitus: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Regressiovartija: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Yhteyden jäähdytys

**Laajuus:** yksi palveluntarjoaja connection/account/key.

**Tarkoitus:** ohita yksi huono avain, kun muut saman palveluntarjoajan yhteydet palvelevat edelleen.

**Toteutus:**

- Merkki ei saatavilla: `src/sse/services/auth.ts::markAccountUnavailable()`
- Valinta: `getProviderCredentials*` samassa tiedostossa
- Jäähdytyslaskenta: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Asetukset: `src/lib/resilience/settings.ts`

**Kentät per yhteys:**

- `rateLimitedUntil` — aikaleima kunnes jäähtymisaika päättyy
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — eksponentiaalinen backoff laskuri

**Oletusjäähdytys:**

- OAuth pohja: 5s
- API-avainpohja: 3s
- API-avain 429: suosii ylävirran `Retry-After` /reset headers/parseable nollaustekstiä
- Takaisinkytkentä: `baseCooldownMs * 2 ** failureIndex`

**Palveluntarjoajakohtainen uudelleenyritysten viive.** Palveluntarjoajan tietosivulla on a** Yritä uudelleen viive** valitse (Auto, 15s - 1h). Se säästää `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, `PATCH /api/resilience` kautta). Kun nopeusrajoitusvirhe ei sisällä ylävirran uudelleenyritysvihjettä, tämä arvo korvaa palveluntarjoajan skaalatun peruutuksen ja palauttaa `backoffLevel` arvoon 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Nopeusrajoitetun virheen ensisijaisuus, korkein ensin: ylävirran uudelleenyritysvihje, sitten yhteyskohtainen `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, sitten palveluntarjoajakohtainen uudelleenyrityksen viive, sitten env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS` ja sitten skaalattu peruutus. Auto poistaa kentän. Se vaikuttaa vain nopeusrajan syytä, ei koskaan päätetiloihin.

**Sisäinen `Retry-After` katto tarjoajaa kohti.** Valinnainen `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (kokonaisluku, 1–2592000, `PATCH /api/resilience`, oletuksena tyhjä) rajoittaa NEW sisäistä odotusta, joka tulee ylävirran `Retry-After` otsikosta: connection/model jäähdytys `checkFallbackError()`:ssä, sisäinen odotus, jonka lukevat suoratoisto- ja ei-suoratoistovirhepolut (`internalRetryAfterMs` Codex, kierto-avain. Se erottuu tehokkaaksi profiiliksi muodossa `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Säännöt:

- Vain asetuksen tallentamisen jälkeen luodut odotukset on rajoitettu; jo tallennetut cooldownit vanhenevat alkuperäisenä aikana.
- Kattosarjassa `Retry-After` luetaan tarkasti: positiivisia kokonaisia sekunteja tai tuleva HTTP päivämäärä. `60junk`, `-1`, `0`, `1.5` ja vanhentuneet päivämäärät hylätään, ja kelvollinen `X-RateLimit-Reset` on tällöin edelleen voimassa sen alkuperäisen keston kanssa (sitä ei koskaan rajoiteta).
- Eksplisiittiset säännön jäähdyttelyt, päivittäiset (TPD), viikoittaiset ja istuntokiintiöpolut, body/`RetryInfo`-vinkit ja synteettinen yhdyskäytävän versio pitävät omat määräaikansa.
- Tämä asetus ei rajoita asiakkaille takaisin lähetettyä `Retry-After`, arvolla tai ilman, suoratoisto- ja ei-suoratoistovirheissä: se pysyy sellaisena kuin se lähetettiin ylävirtaan, vain `CLIENT_RETRY_AFTER_MAX_SECONDS` n alainen.
- Palveluntarjoaja, jolla ei ole arvoa, säilyttää edellisen käyttäytymisen täsmälleen. Ominaisuuslippua ei ole.

**Ukkosvartija:** estää samanaikaisia vikoja jäähdyttämästä liikaa tai lisäämästä `backoffLevel` kaksinkertaisesti.

**Samanaikaisuusrajan 429:t eivät nouse perääntymistikkailla.** `429` jonka runko ilmoittaa samanaikaisuusrajan ("liian monta samanaikaista pyyntöä", "samanaikaisuusraja", "rinnakkaispyyntöraja", GLM `并发数过高`), tarkoittaa, että tili on kunnossa, mutta varattu. `checkFallbackError()` palauttaa syyn `concurrency_limited`: siirry seuraavaan yhteyteen nyt, jäähdytä tämä kiinteää `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) tai ylävirran uudelleenyritysvinkkiä varten, pidä `backoffLevel` ennallaan ja aseta `skipProviderBreaker`. Eksplisiittinen kiintiön runko voittaa silti, joten myös kiintiömallia vastaava runko pysyy kiintiöpäätöksenä. Tunnistus: `looksLikeConcurrencyLimit()` in `src/shared/utils/classify429.ts`; tuomio: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (katkaisijan `FailureKind`) on muuttumaton ja lukee edelleen `rate_limit` näille kappaleille.

**Stream-sisältökojut eivät viilennä tiliä.** Kun sisältöpysähdysvahti (`open-sse/utils/streamHandler.ts`) luopuu streamista, joka ei lähettänyt mallitulostetta ajoissa, `markAccountUnavailable()` tallentaa yhteyden virheen, mutta ei aseta jäähdytystä: jumi kuuluu tähän pyyntöön, useimmiten pitkä päättelykierros ilman lähtöä. Operaattorit voivat valita takaisin `resilienceSettings.streamStallCooldown.enabled` llä (oletus `false`).

**Opt-in latenssisignaali `p2c`-tilin valinnassa.** Jokainen lähetetty yritys tallentaa aikansa ensimmäiseen tavuun ja tuloksensa yhteyskohtaisesti (ja yhteyskohtaisen +-mallin mukaan) muistissa olevaan rullaavaan ikkunaan: viimeiset 20 näytettä 15 minuutin sisällä (`open-sse/services/connectionLatencyTracker.ts`, tallennettu `safeLogEvents()` :stä `src/sse/handlers/chatHelpers.ts`:ssä). Kun `resilienceSettings.p2cLatency.weight` on arvon `0` yläpuolella (alue 0-20, oletusarvo `0` = pois päältä), `compareP2CConnections()` in `src/sse/services/auth.ts` laskee yhteen `weight` pisteitä jokaiseen parin ehdokkaaseen. Puolet siitä tulee latenssista suhteessa nopeampaan ehdokkaaseen (kaksi kertaa hitaampi vie koko puolet) ja puolet liukuvasta virhesuhteesta. Termi pätee vain, kun molemmilla ehdokkailla on vähintään 3 näytettä, joten uusia tilejä ei rangaista ja sen yläraja jää alle kiintiösuljettujen ja kiintiöiden loppuun kuluneiden sakkojen. Tämä sääntö tarkoittaa, että hidas tili voittaa tasapelit tiliä vastaan, jota ei ole koskaan kokeiltu, joten kokeilematon ei koskaan saa ensimmäisiä näytteitään. `p2cLatency.oneSidedFloorMs` (alue 0-600000, oletusarvo `0` = pois) valitsee yksipuolisen vertailun: kun vain yhdellä ehdokkaista on 3 näytettä, se ottaa latenssisakon, jos sen keskimääräinen TTFB on lattiaa vasten mitattuna (kaksi kertaa kerros vie koko puolet), plus sen virheprosentin puolikas. Kokematonta ehdokasta ei koskaan rangaista. Se ei lisää omaa piiriään: epäonnistuneet tilit käsitellään edelleen jäähdytys-, lukitus- ja katkaisijakerroksilla. Aseta se näppäimellä `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` tai `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` lisätäksesi yksipuolisen lattian.

**Päättelykehykset käynnistävät sisällön pysäytysbudjetin uudelleen.** Päättelymalli voi ajatella minuutteja ennen ensimmäistä näkyvää merkkiään: Claude suoratoistaa `thinking_delta`-kehyksiä, joiden ajatteluteksti voi olla tyhjä, ja Responses API suoratoistaa päättelykohteen toisensa jälkeen. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) tunnistaa nämä kehykset, ja vahtikoira käynnistää budjetin uudelleen jokaisessa käännöksen peruuttamisen sijaan. Ne eivät edelleenkään ole mallitulosteita, joten käännös, joka päättyy vain päättelyyn, raportoidaan silti tyhjäksi ja käännös, joka lopettaa päättelyn ja lähettää vain sydämenlyöntejä, laukaisee silti vahtikoiran.

Kiro:n binaariset `reasoningContentEvent` kehykset, joissa on ei-tyhjä allekirjoitus, säilyttävät tämän päättelytoiminnon suorittajan kautta tyhjänä `reasoning_content` deltana. Allekirjoitusta ei lähetetä eteenpäin. Metatiedot, epätäydelliset kehykset ja tyhjät allekirjoitukset eivät käynnistä sisältöbudjettia uudelleen. riippumaton aktiivisen virran aikakatkaisu ja asiakkaan peruutus ovat edelleen voimassa (`open-sse/executors/kiro/reasoning.ts`).

**Päätetilat (NOT jäähdytys):**

- `banned` — asetettu kielletyn avainsanan / tilikiellon tunnistuksen avulla (katso [BAN_DETECTION](../security/BAN_DETECTION.md) ). Ylävirran pyyntökohtaiset kieltäytymiset (`request_rejected`, esim. Anthropic OAuth 403 "Pyyntö ei sallittu") eivät koskaan aseta sitä: ne lasketaan kytkentä- ja mallikohtaisesti ja ne otetaan pois kierrosta kasvavan jäähtymisrajan ollessa `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h) tai jäähdytetään yhteys, kun mallia ei tunneta. — `open-sse/services/requestRejectedStreak.ts`
- `expired` (siirtymät terminaaliin rajattujen uudelleenyritysten jälkeen — `EXPIRED_RETRY_MAX = 3` eksponentiaalisella perääntymisellä — jotta ohimenevät OAuth-virheet voivat korjata itsensä ennen kuin tili poistetaan pysyvästi)
- `credits_exhausted`

Nämä säilyvät, kunnes tunnistetiedot muuttuvat tai operaattori nollaa ne. Älä kirjoita päätetiloja ohimenevällä jäähdytystilalla.

**Laiska palautuminen:** kun `rateLimitedUntil` on ohi, yhteys tulee jälleen kelvolliseksi. Onnistuneen käytön yhteydessä `clearAccountError()` tyhjentää kaikki virhekentät.

### Kytkentäkohtainen jäähdytyksen opt-out (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` pitää yhteyden reititettävissä jokaisen ohimenevän vian läpi. Virhe tallennetaan edelleen (`lastError`, `errorCode`), mutta:

- jatkuva jäähdytys ei koskaan tartu: `buildMergedConnectionUpdate()` `src/lib/db/providers.ts` :ssä pudottaa tulevan `rateLimitedUntil`, ohimenevän `testStatus` (`unavailable` / `rate_limited`) ja `backoffLevel` `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`) kautta, kumpi kirjoittaja on ne tuottanut; `setConnectionRateLimitUntil()` on no-op;
- lipun ottaminen käyttöön poistaa sen, mikä oli jo olemassa, ja `clearCoolingForOptedOutConnections()` pyyhkäisee tällaiset rivit käynnistyksen yhteydessä;
- mallin lukitukset (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex lapsi (codex/spark) jäähtymiset, yhteyslaajuinen katkaisija, yhdistelmä per yhteys jäähtymisseuranta, tilin semaforilohko ja nopeusrajoitusten hallinnan ylävirran tauot kaikki lukevat `isConnectionCoolingDisabled()`, ( 2 z `src/lib/db/providers/rateLimit.ts`).

Päätetilat (`banned`, `expired`, `credits_exhausted`, `deactivated`) poistavat edelleen yhteyden, ja niin tekee myös Claude "lisäkäytön esto" (`lastErrorSource: "extra_usage"`), joka on operaattorin käytäntö eikä jäähdytys. Palveluntarjoajan laajuisiin mekanismeihin (palveluntarjoajan katkaisija, palveluntarjoajan jäähtymisikkuna) ei ole vaikutusta.

### Claude OAuth käyttöseinä: alemman prioriteetin kaista +-istuntorajoituksen nollaus

**Laajuus:** yksi Claude-liittymä (OAuth) Molemmat ominaisuudet ovat** opt-in yhteyskohtaisesti** (Muokkaa yhteyden → Claude osaa → `lowPriorityMode` / `autoLimitReset` kentässä `providerSpecificData`, molemmat oletusarvoisesti pois päältä) ja peilaa Claude Code:n `/low-priority` ja `/limit-reset`-komennot (johtosopimus kaapattu Claude Code 2.1.263:sta).

**Toteutus:**

- Tilakoneen +-vasteluokitus: `open-sse/services/claudeLowPriority.ts`
- Nollaa status/claim-asiakas: `open-sse/services/claudeLimitReset.ts`
- Suoritinkoukku (otsikon lisäys + saman tilin uudelleenyritys): `open-sse/executors/base.ts::execute()`
- Opt-in pysyvyys: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Laukaista:** 5 tunnin käyttöseinä — a `429`, jonka otsikoissa on `anthropic-ratelimit-unified-status: rejected` ja, kun tili on kelvollinen, `anthropic-ratelimit-unified-slow-offer: treatment`. Mitään ei lähetetä ennen ensimmäistä seinää 429; purske 429 ilman yhtenäisiä otsikoita kulkee normaalin jäähtymispolun läpi.

**Alemman prioriteetin kaista** (`lowPriorityMode`):

- Seinällä 429 toimeenpanija hyväksyy tarjouksen ja yrittää välittömästi uudelleen** sama** tili `anthropic-usage-limit: slow`; kaista pysyy aktiivisena ilmoitettuun `anthropic-ratelimit-unified-reset` (+ 60s grace) asti ja jokainen pyyntö tuossa ikkunassa sisältää otsikon. Siepattu 429 ei koskaan saavuta `handleChatCore`, joten yhteys on** ei** laittaa jäähdytykseen eikä sitä käännetä pois.
- `anthropic-ratelimit-unified-slow-status` myöhemmissä vastauksissa: `active` / `not_needed` pidä kaista; `slot_busy` (429) tai `529` odota palvelimen `anthropic-ratelimit-unified-slow-retry-after` (oletus 20 s, clamp 5–600 s, ± 30 % jitter) ja yritä uudelleen, rajoittaa `anthropic-ratelimit-unified-slow-max-wait` (oletus 20 min, puristus 1 min - 6 h) — sen jälkeen, että kaista päättyy ja jäähtyä 10 minuuttia. Odotusta rajoittaa lisäksi se, mikä on jäljellä pyynnön omasta ylävirran aloitusaikakatkaisusta (`resolveFetchStartTimeout`, oletuksena 10 min) miinus 5 s marginaali: ilman tätä rajaa 20 minuutin oletusarvoinen enimmäisodotus kestäisi pyynnön ja nukkuminen keskeytettäisiin odottamisen puolivälissä, jolloin näkyviin tulee `TimeoutError` `max_wait` viileän loppumisen sijaan +.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, 5 tunnin ikkunan kaatuminen tai `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (joka päättyy `extra_usage` ksi missä tahansa tilassa, koska maksettu ylitys kattaa nyt seinän) lopettaa kaistan; sitten vaste virtaa normaalille jäähtymispolulle. `budget_exhausted` muistetaan ilmoitettuun budjetin nollaukseen saakka (≤ 8 päivää).
- Seinätarkistus suoritetaan toteuttajan omien 400 ohjaaman sisäisen yrityksen uudelleenyritysten jälkeen (kontekstin muokkaus, thinking/effort kiinnikkeet, param automaattinen oppiminen), joten seinä 429, joka tulee pintaan vain yhdellä näistä uudelleenyrityksistä, siepataan edelleen sen sijaan, että se saavuttaisi jäähtymispolun.
- Tila on muistissa per yhteys (uudelleenkäynnistys maksaa yhden ylimääräisen seinän 429 uudelleen hyväksymisestä).

**Istuntorajoituksen nollaus** (`autoLimitReset`, yritetty ennen kaistaa, kun molemmat ovat päällä):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` estää; kun `arm: "reset"` ja `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` `{ "program": "juniper_tide" }` kanssa (organisaatio UUID alkaen `providerSpecificData.organizationUUID`, bootstrap-varaus).
- `result: reset|not_limited` → pyyntöä yritetään uudelleen täydellä nopeudella (ei hidasta otsikkoa). `already_used` / `not_offered` memoise `next_available_at` (oletusarvo yksi viikko); mikä tahansa vika peruuntuu 15 minuutin kuluttua. Nollaus tapahtuu kerran viikossa ja se laskee silti viikoittaiseen rajaan.

Regressiovartijat: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Käytä automaattisesti talletettuja nollauksia

**Laajuus:** Codex ja Claude-liittymäliitännät (OAuth).** Osallistu** : `bankedResetAutoApply` asetus on pois päältä ja oletusarvoisesti `dry-run`-tilassa (Asetukset → AI → Käytä pankkikohtaisia nollauksia automaattisesti).

**Tarkoitus:** kuluttavat pankin palautuksia itsekseen, kun tili osuu käyttöseinään, sen sijaan, että odottaisi operaattorin painavan "Lunasta" Palveluntarjoajan rajoitukset -sivulla.

| Luottotyyppi (`creditTypes`) | Mitä lunastetaan                                   | Missä se juoksee                                                   |
| ---------------------------- | -------------------------------------------------- | ------------------------------------------------------------------ |
| `codexCredits`               | Codex nollaa krediittejä                           | taustatyö, 60s välein                                              |
| `claudeCredits`              | Claude pankin myöntämät apurahat (`GRANT` credits) | taustatyö, 60s välein                                              |
| `claudeSessionReset`         | Claude viikoittainen istuntorajan nollaus (yllä)   | pyyntöpolun kautta saman käytännön kuin tilikohtainen vaihtokytkin |

**Toteutus:**

- Puhdas päätös (yksi sääntö asetettu molemmille poluille): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Taustatyö: `src/lib/services/bankedResetAutoApply.ts` (alkoi `src/instrumentation-node.ts` ssä)
- Claude-pyyntöpolkuportti: `src/lib/usage/claudeSessionResetPolicy.ts`, rekisteröity `setClaudeLimitResetPolicy()` kautta `open-sse/services/claudeLimitReset.ts` ssä
- Historia, lippikset ja webhook: `src/lib/usage/bankedResetAudit.ts`
- Historia API: `GET /api/settings/banked-reset-auto/history?limit=50` (hallinnon todennus)

**Päätösjärjestys** (ensimmäinen epäonnistunut sääntö on tallennettu syy):

1. Ominaisuus pois käytöstä, luottotyyppi pois käytöstä tai tili soveltamisalan ulkopuolella (`accountScope` `all` / `selected` plus tilikohtainen `connections` kartta).
2. Valinnaisen UTC aikataulun ulkopuolella (`startHourUtc` > `endHourUtc` ylittää keskiyön).
3. Rajat viimeisen 24 tunnin ajalta: `maxPerAccountPerDay` (1), `maxPerDay` (3) ja `minSpacingMinutes` (30) kahden lunastuksen välillä.
4. Liipaisu: aidattu `session` tai `weekly` ikkuna (lue `getQuotaWindowStatus().reachedThreshold` stä, ei `isAccountQuotaExhausted()`, joka raportoi vain tilin jokaisella kulutetulla ikkunalla) tai `expiringCreditHours` (24):n sisällä umpeutuva luotto tilillä, joka on käyttänyt vähintään `expiringCreditMinUsedPercent` :a (50).
5. Luonnollinen nollaussuoja: ohita, kun aidattu 5 tunnin ikkuna nollautuu `sessionResetGuardMinutes` :n (90) sisällä tai aidattu viikoittainen ikkuna `weeklyResetGuardHours` sisällä (12).
6. Viikoittainen kerros: ohita 5 tunnin nollaus, kun viikoittainen jäljellä oleva aika on alle `weeklyFloorPercent` (10).
7. `last-resort`-tila: ohita, kun saman palveluntarjoajan toisella soveltamisalaan kuuluvalla tilillä on vähintään `poolHeadroomPercent` (10) jäljellä molemmissa ikkunoissa. Vanhenevan luotto-laukaisimet ohittavat tämän.
8. `dry-run` tallentaa rivin eikä lunasta mitään; `last-resort` ja `eager` lunastaa.

Puuttuvat kiintiötiedot eivät koskaan avaa lunastusta: tuntematon palautusaika tai viikoittainen käyttö ohittaa.

**Claude-istunnon nollaus:** Kun ominaisuus on pois päältä tai `claudeSessionReset` pois päältä, tilikohtainen `autoLimitReset`-kytkin päättää täsmälleen kuten ennen. Kun molemmat ovat käytössä, ominaisuus korvaa tilikohtaiset valinnat: soveltamisalaan kuuluva tili voi vaatia vain, kun käytäntö sallii sen, ja `dry-run`-tilassa vaatimuksia ei tehdä.

**Turvallisuus:** työ lunastaa enintään yhden pisteen per rasti, tekee päätöksen ennen krediittien listaamista (ohitettua tiliä ei koskaan listata), käyttää idempotenssiavaimia `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` ja peruuttaa tilin 1 tunnin ajan epäonnistuneen listauksen tai lunastuksen jälkeen. Jokainen lunastus, epäonnistuminen ja kuivakäyntipäätös kirjoitetaan `audit_log` (`action: "bankedReset.redeem"`, ei tokeneita tai luottotunnuksia); caps lasketaan noilta riveiltä, joten ne selviävät uudelleenkäynnistyksistä. Onnistuneet lunastukset käynnistävät myös `provider.reset_redeemed` webhookin.

Regressiovartijat: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Istuntosuhde (#7274)

**Laajuus:** yksi asiakasistunto (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` otsikko), joka on kiinnitetty yhteen yhteyteen,** mikä tahansa** tarjoaja.

**Tarkoitus:** pitää monen kierroksen agentti (Claude Code, aider, mukautetut agentit) samalla tilillä pyyntöjen välillä, mikä vähentää tilien välistä kontekstin menetystä ja toistuvia kylmäkäynnistystoimia palveluntarjoajille, joilla on tilikohtainen istuntotila.

**Toteutus:**

- TTL resoluutio: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Uudet nastat: `fill-first`, `priority` ja `cost-optimized` kiinnittävät uuden istunnon ensimmäiseen kelvolliseen tiliin tärkeysjärjestyksessä (tilien ohittaminen samanaikaisuusrajan kohdalla), joten alemmat prioriteetit pysyvät vain vikasietotilassa. `expiry-first` ja `expiryFirstOrder: "deadline"` kiinnittää sen tiliin, jonka kiintiö nollautuu ensin. Muut tilistrategiat ja `expiry-first` oletusjärjestyksessä `rate` kiinnittävät sen vähiten käytettyyn tiliin (`startsNewSessionsOnLru()`).
- Otsikon poiminta (yleinen, mikä tahansa toimittaja): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Pysyvä neulapöytä: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Asetus: `sessionAffinityTtlMs` (globaali TTL ms, `0` ei käytössä) — `src/lib/db/settings.ts`. Nimetty uudelleen Codex-vain `codexSessionAffinityTtlMs` stä migraatiolla `124_generic_session_affinity_ttl.sql`, joka siirtää minkä tahansa aiemmin määritetyn Codex TTL uutena oletuksena.

Ennen #7274: `resolveSessionAffinityTtlMs()` oli kiinteästi liitetty `0` kaikille palveluntarjoajille paitsi `codex`, joten TTL asetuksella (ja istunnon otsikoilla) ei ollut vaikutusta missään muualla, vaikka kiinnitysmekanismi ja otsikon purkaminen olivat jo palveluntarjoajan agnostikkoja. Korjaus poisti tuon aikaisen palautuksen; TTL koskee nyt yhtenäisesti jokaista palveluntarjoajaa, kun se on asetettu maailmanlaajuisesti `0` yläpuolelle.

Kolmea istuntoaffiniteettiotsikkoa ei koskaan välitetä eteenpäin. — suoritukset rakentavat omat ylävirran otsikkonsa tyhjästä sen sijaan, että välittäisivät asiakasotsikoita läpi, joten tämä pysyy vain sisäisenä korrelaatiotunnuksena.

### Virheensiirto peruutetun valtuustiedon jälkeen (`revokedCredentialFailover`)

**Laajuus:** yksi asiakaspyyntö (jokainen yhdistelmäpyynnön kohde jakaa sen). Opt-in; poissa tai `any-account` säilyttää oletusvirheensiirron.

**Tarkoitus:** kun tili vastaa peruutusluokalla 401 (`token_invalidated`, `token_revoked`, hylätty virkistystunnus, deaktivoitu tili), oletusreititin toistaa pyynnön uudelleen seuraavalla tilillä. Jos OAuth istuin jakaa yhden ylävirran työtilan (esimerkiksi useita ChatGPT Business/Team-paikkoja), se toistaa keskustelun, joka alkoi peruutetulla istuimella saman työtilan sisarusistuimella. Operaattorit, jotka mieluummin nousivat esiin 401:n, voivat rajoittaa tai poistaa käytöstä vikasiirtymän.

- Asetus: `revokedCredentialFailover: { mode, providers }` — `mode` on `any-account` (oletus), `other-workspace` (ohita tilit, joilla on sama `providerSpecificData.workspaceId`, arvo Codex lähettää muodossa `chatgpt-account-id`) tai `none` (ei muuta palveluntarjoajan tiliä, asiakas saa 401:n). `providers` ohittaa `mode` tarjoajan id:n mukaan. Kaavio: `src/shared/validation/settingsSchemas.ts`; resoluutio: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Täytäntöönpano: `src/sse/handlers/chat/revokedCredentialFailover.ts` (luokitin ja pyyntöön perustuva suoja), kytketty `handleSingleModelChat` `src/sse/handlers/chat.ts`:ssä. Yhdistelmäkohteeseen, jonka vartija estää, vastataan paikallisesti `revoked_credential_failover_blocked`, pyyntöaluekoodilla, joten tiliä, jolle se ei koskaan valinnut, ei jäähdytä.
- Vain pyynnön aikana tapahtuva vikasieto muuttuu. Peruutettu tili on edelleen merkitty `markAccountUnavailable` lla ja päivityspolulla kuten ennenkin, ja myöhempi pyyntö reititetään normaalisti. Tilejä, joilla ei ole työtilan tunnusta, ei koskaan käsitellä jakaina. käytä `none` tä, kun se on liian sallivaa.

Regressiovartija: `tests/unit/revoked-credential-failover.test.ts`.

### Ainutlaatuiset hallitun istunnon yhteysvuokrasopimukset

**Laajuus:** yksi aktiivinen hallittu HTTP client/session omistaa yhden kelvollisen OmniRoute yhteyden.

**Tarkoitus:** tarjoavat kestävän yksinomaisen yhteyden omistusoikeuden asiakkaille, jotka tarvitsevat kovan reititysaidan yli pyyntöjen. Tämä eroaa istunnon affiniteettista, joka on pehmeä jatkuvuusasetus: yksinoikeusvuokrasopimus säilyttää elinkaaren tilan SQLite:ssa, pakottaa maailmanlaajuisen aktiivisen omistajan ja aktiivisen yhteyden ainutlaatuisuuden ja hylkää vanhentuneen sukupolven ennen palveluntarjoajan lähettämistä.

Ominaisuus on valittavissa API-näppäimellä. Hallitulla avaimella on oltava `lease:exclusive`-alue ja selkeä ei-tyhjä `allowedConnections` luettelo. Mikä tahansa HTTP asiakas voi käyttää elinkaaren päätepistettä; asiakkaan nimeä, käyttäjäagenttia, toimittajaa, OAuth-menetelmää tai mallia ei vaadita. Vuokrasopimus omistaa yhteyden, ei mallia, joten mallin muutos säilyttää sitovuuden, kun yhteys on tavallisesti kelvollinen. Normaalimalli-, kiintiö-, terveys-, viilennys- ja sallittujen luettelosäännöt pysyvät pätevinä ja voivat siirtää saman sukupolven toiseen ilmaiseen kelvolliseen yhteyteen.

Elinkaari on `POST /api/v1/session-leases` JSON-toiminnot `acquire`, `renew` ja `release`. Hallitut päättelypyynnöt esittävät läpinäkymättömän `X-OmniRoute-Lease-Owner` arvon ja tarkan `X-OmniRoute-Lease-Generation`. Omistaja käyttää `vlo_`, jota seuraa 43 base64url-merkkiä; vain sen SHA-256 hash on tallennettu. Jokainen lopullinen lähetysaita sitoo myös autentikoidun API-avaimen ID ja aktiivisen yhteyden ID. Vuokraushallintaotsikot poistetaan lokeista, säilytetyistä pyyntöjen tilannekuvista ja ylävirran suorittajan otsikoista.

Jos tavallisella reitityksellä on kelvollisia hallittuja ehdokkaita, mutta jokainen vapaa ehdokas on ulkomaisen aktiivisen vuokrasopimuksen varassa, OmniRoute palauttaa HTTP `429`, lease-capacity-ei-available -koodin, odotuskapasiteetin tilan ja rajoitetun `Retry-After`, joka on johdettu aikaisimmasta asiaankuuluvasta vanhenemisesta. Tavallinen tyhjä kelpoisuus ei ole vuokrakiista ja säilyttää olemassa olevan reititysvirhesemantiikan.

Asiaan liittyvät mekanismit pysyvät erillisinä:

- OAuth-istunnon käyttöaste on prosessi-paikallinen pehmeä jakelu OAuth-tileille.
- Tilin semaforit myöntävät pyyntöjen samanaikaisuusluvat ja päättyvät, kun pyyntö on valmis.
- Eksklusiiviset hallitut istuntojen vuokrasopimukset ovat kestävää elinkaaren ajan omistusta sukupolven aidalla.

---

## 3. Mallin lukitus

**Laajuus:** palveluntarjoaja + yhteys + malli -kolmikko.

**Tilaan perustuva laajuus:** epäonnistunut tila määrittää, mihin avaimeen lukitus kirjoitetaan
(`resolveLockoutScope()` tiedostossa `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — kiintiö- tai käyttöoikeussignaali — lukitse **kiintiöperhe**:
  codexin tapauksessa koko `codex` / `spark` -laajuus (kaikki yhteyden
  `gpt-5*`-mallit), muiden palveluntarjoajien tapauksessa
  `getQuotaScopedModelForProvider()`.
- `404` lukitsee paljaan mallin (`getModelLockKey()` rajaa `not_found`-tilan).
- Kaikki muut tilat — `5xx`-siirto-/palvelinvirheet ja OmniRouten laadun
  tarkistuksen tuottama synteettinen `502` — lukitse vain **tarkka**
  palveluntarjoaja/yhteys/malli-kolmikko. Yhden mallin virheellinen stream ei ole todiste
  tilin kiintiöstä; ennen tätä sääntöä yksi tyhjä vastaus mallissa
  `codex/gpt-5.6-luna` poisti kaikki kyseisen yhteyden `gpt-5*`-mallit
  reitityksestä 2–30 minuutiksi (asteittain pitenevästi), vaikka sen kiintiöön ei
  koskettu.
- Kutsujan eksplisiittinen `scope`-asetus voittaa aina (Antigravity välittää arvon `"exact"`).

**Tarkoitus:** välttää koko yhteyden poistaminen käytöstä, kun vain yksi malli ei ole käytettävissä tai sen kiintiö on rajoitettu.

**Esimerkkejä:**

- Mallikohtaiset kiintiöpalveluntarjoajat, jotka palauttavat arvon 429
- Paikalliset palveluntarjoajat, jotka palauttavat arvon 404 yhden puuttuvan mallin vuoksi
- Palveluntarjoajakohtaiset tila-/mallikäyttöoikeusvirheet (esim. Grok-tilat)

**Toteutus:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Mallien jäähdytyksen hallintapaneeli (v3.8.0)

Käyttöliittymä: Asetukset → Mallien jäähdytys (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Luettelee aktiiviset lukitukset ja näyttää seuraavat tiedot: palveluntarjoaja, yhteys, malli, syy, expiresAt. Ylläpitäjät voivat ottaa mallin manuaalisesti uudelleen käyttöön kortista.

**REST API:**

- `GET /api/resilience/model-cooldowns` — luettele aktiiviset lukitukset
- `DELETE /api/resilience/model-cooldowns` — ota malli manuaalisesti uudelleen käyttöön. Runkosisältö: `{provider, connection, model}`. Todennus: hallinta.

### Jäähdytyksen hallinta

Käyttöliittymä: Valvonta → Jäähdytyksen hallinta (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Yksi sivu jokaiselle yhteydelle, joka on tilapäisen syyn vuoksi poissa reitityksestä, sen sijaan että
jokainen palveluntarjoajan sivu avattaisiin erikseen. Sivulla luetellaan yhteyksien jäähdytykset, mallien lukitukset ja päätetilat, ja ne voidaan tyhjentää yhteyskohtaisesti, valinnan osalta tai palveluntarjoajan kaikkien yhteyksien osalta. Lisäksi sivulla voi muokata eniten säädettyjä jäähdytyssääntöjä: `streamStallCooldown.enabled` sekä OAuth- ja API-avaimen
`connectionCooldown`-jäähdytyksen perusarvoa ja enimmäismäärää asteittaisia palautusaskelia (tallennetaan
kutsulla `PATCH /api/resilience`). Päätetilat (`banned`, `expired`, `credits_exhausted`) luetellaan,
mutta niitä ei koskaan tyhjennetä täällä.

Saman sivun **Virheiden jäähdytyssäännöt** -kortilla muokataan ylläpitäjän virhesääntöjä
(`settings.providerErrorRules`) ja palveluntarjoajakohtaisia yleisiä oletusarvoja
(`settings.providerErrorDefaults`) kutsulla `PATCH /api/settings` — katso kohdan §7
”Ylläpitäjän määrittämät säännöt” siitä, miten ne täsmäävät. Kestot ovat Oletus (ei eksplisiittistä jäähdytystä), 30 min,
1 h, 5 h, 24 h tai mukautettu 1–43 200 minuuttia (30 päivää).

**REST API** (`src/lib/resilience/cooldownManager.ts`, todennus: hallinta):

- `GET /api/resilience/cooldowns[?provider=]` — yhteydet, niiden tila, jäljellä oleva jäähdytys,
  palautusaskel, viimeisin virhetyyppi ja mallien lukitukset (ei tunnistetietoja)
- `POST /api/resilience/cooldowns` — runko `{connectionIds: string[]}` tai
  `{all: true, provider?}`; palauttaa `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Lukituksen asetusten käyttöliittymä + onnistumiseen perustuva palautuminen (v3.8.23)

Mallin lukitus siirtyi aina käytössä olevasta kovakoodatusta toiminnasta täysin määritettäväksi,
käyttäjän erikseen käyttöön ottamaksi ominaisuudeksi, jolla on oma asetuskorttinsa ja itsekorjautuva palautuspolku.

**Asetuskortti:** Asetukset → Mallin lukitus
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
Tämä on **eri asia** kuin vain luku -tilassa oleva yllä mainittu `ModelCooldownsCard` (joka vain
_luettelee_ aktiiviset lukitukset) — uusi kortti _määrittää asetukset_. Oletusarvot ovat
kohteessa `DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`):

| Asetus                  | Oletus                           | Merkitys                                                                       |
| ----------------------- | -------------------------------- | ------------------------------------------------------------------------------ |
| `enabled`               | `false`                          | Pääkytkin — mallin lukitus on **oletusarvoisesti pois käytöstä**.              |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Ylävirran tilat, jotka lasketaan mallikohtaiseksi virheeksi.                   |
| `baseCooldownMs`        | `120_000` (120 s)                | Ensimmäisen virheen aiheuttaman lukituksen alkuperäinen kesto.                 |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Asteittain pitenevän jäähdytyksen enimmäiskesto.                               |
| `maxBackoffSteps`       | `10`                             | Eksponentiaalisen palautuksen enimmäismäärä.                                   |
| `useExponentialBackoff` | `true`                           | Kasvatetaanko jäähdytystä toistuvien virheiden yhteydessä eksponentiaalisesti. |

Asetukset tallennetaan normaalin asetussäilön kautta ja validoidaan resilience-asetusten skeemaa käyttäen; kortti rajoittaa arvoja `baseCooldownMs`/`maxCooldownMs`
(siten, että `maxCooldownMs ≥ baseCooldownMs`) sekä arvoa `maxBackoffSteps`.

**Onnistumiseen perustuva palautuminen:** palautuminen ei perustu **pelkästään** ajastimen
umpeutumiseen. Onnistunut vastaus pienentää mallin virhelukua, joten kesken ikkunan palautunut
malli lakkaa kasvattamasta jäähdytystä (ja lukitus poistuu) ennen ajastimen umpeutumista. Kun yhdistelmäkohde onnistuu,
`open-sse/services/combo.ts` kutsuu funktiota `decayModelFailureCount()`
(`open-sse/services/accountFallback.ts`), joka **puolittaa** tallennetun
`failureCount`-arvon (`Math.floor(failureCount / 2)`); kun arvo saavuttaa `0`:n, lukitusmerkintä poistetaan kokonaan. Vastineena toimiva
`recordModelLockoutFailure()` kasvattaa lukua (ja pidentää jäähdytystä) eskalointi-ikkunan aikana tapahtuvien virheiden yhteydessä. Tämä onnistumiseen perustuva palautuminen toimii tavallisen ajastimen umpeutumisen lisäksi —
kumpi tahansa polku voi ottaa mallin uudelleen käyttöön.

### Cross-Key Model Cooldown (valinnainen, oletuksena pois päältä)

**Laajuus:** palveluntarjoajan + malli, jokaisessa palveluntarjoajan connection/key ssä.

**Tarkoitus:** estää yksittäisen ohimenevän tuotantokatkoksen kertomisen avainpoolin koolla. Kun useat palveluntarjoajan erilliset avaimet vastaavat samaan malliin ohimenevällä palvelinvirheellä, jäljellä olevien avainten kiertäminen vain polttaa jokaisen yrityksen samaan vikaan. Kun vartija laukeaa, se jäähdyttää mallia ALL -näppäimillä lyhyen aikaa, joten reititys etenee välittömästi sisarmalliin tai kohteeseen; muut saman toimittajan mallit pysyvät kelvollisina.

**Toteutus:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), tallennettu `markAccountUnavailable()` stä `src/sse/services/auth.ts` ssä, `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` tarkastanut `open-sse/services/accountFallback.ts` ssa ja tyhjennetty `clearModelLock()` llä, `decayModelFailureCount()` (terve vastaus) ja `clearAllModelLockouts()`. `scanTransientModelLock()` ja yhdistelmäjäähdytysapu luokittelevat `cross_key_model_cooldown` syyn ohimeneväksi lyhyiden yhdistelmän uudelleenyritysten odotusten vuoksi.

**Invariantit:**

- Pois päältä, ellei `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (oletus `false`).
- Matkat vain >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` jälkeen (oletus `2`)** erottuva** `connectionId`:t epäonnistuvat samassa `(provider, model)`, ja niiden kelpoisuustila on `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` ssä (oletusarvo `120000`).
- Yksi avaimen toistuva vikaantuminen ei koskaan laukaise sitä; vikaikkuna nollautuu, kun jäähdytys laukeaa.
- `429` ei koskaan lasketa, vaikka se olisi listattu; vain ohimenevät 5xx-koodit hyväksytään (oletus `502,503,504`).
- Jäähdytyskesto on `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (oletus `45000`); vanheneminen on laiska ja vanhentuneet failures/entries leikataan luku- ja kirjoitusvaiheessa rajatulla kartalla, joten tila ei voi vuotaa muistia.
- Valinnainen palveluntarjoajan suodatin: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (pilkuilla erotetut ensisijaiset tunnukset, poista = kaikki palveluntarjoajat).

Regressiovartija: `tests/unit/cross-key-model-cooldown.test.ts`.

**Tila:** estot säilytetään **muistissa** (prosessikohtaisissa `Map`-kokoelmissa, joiden avaimina ovat
`ModelLockoutEntry`-merkinnät muodossa `provider:connectionId:model`, tarkasti rajatut estot muodossa
`provider:connectionId:exact:model`), eikä niitä tallenneta
tietokantaan — ne menetetään uudelleenkäynnistyksen yhteydessä. _Asetukset_ tallennetaan; aktiivinen
estotila on väliaikainen.

---

## 4. Kiintiön jaon samanaikaisuuden hallinta (v3.8.36)

Tilaustilit (GLM, MiniMax jne.) hyväksyvät usein vain ~ 1–3 samanaikaista pyyntöä; sen ylittäminen laukaisee 429s ja jäähtymisen. Tämä on akuutti alla** kiintiöosuus** (`qtSd/…`) -yhdistelmät, joissa useat API näppäimet jakavat yhden ylävirran tilin. Kolme kerrosta estävät jaetun tilin tulvimisen.

### Yhteyskohtainen samanaikaisuuden yläraja (`max_concurrent`)

Jokainen palveluntarjoajayhteys voi ilmoittaa `max_concurrent`-katon (`provider_connections.max_concurrent`, asetettu yhteyden modaalissa / API / DB). Jätä se tyhjäksi ilman rajoituksia. Tämä on yksi nuppi, joka ohjaa sarjoituskerrosta — alapuolella ja asettaa sen tilin todelliseen samanaikaisuuteen (esim. GLM ~ 1, MiniMax ~ 2).

Järjestetyllä strategialla varustetussa yhdistelmässä kohde, jonka yhteydet ovat täydessä rajassa, ohitetaan, kun taas toinen kohde voi palvella pyyntöä. Kun vaiheessa ei nimetä yhteyttä, palveluntarjoajan tilistrategia valitsee yhteyksistä, joissa on vielä paikka. Kun kukaan ei voi tai kun yhdistelmällä on yksi kohde, vaihe, joka ei nimeä yhteyttä, odottaa paikkaa. Vaihe, joka nimeää yhteyden tai että strategia laajenee yhteen kohteeseen yhteyttä kohti, ei odota, ellei sen tarjoajalla ole omaa tilijonoa: kun jokainen vaihe ohitetaan tällä tavalla, vastaus on `429 concurrency_limited`. Kun `queueDepth` on `0` yläpuolella yhdistelmässä, molemmat askellajit odottavat `queueTimeoutMs` hen asti, ennen kuin yhdistelmä siirtyy eteenpäin.

### Mallikohtaiset samanaikaisuuden ylärajat (`modelConcurrency`)

Yhteys voi lisäksi ilmoittaa tarkat mallikohtaiset samanaikaisuuskatot `rateLimitOverrides` kartassa:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Aseta se yhteysmodaaliin (** Hintaraja ohittaa →-mallikohtaiset samanaikaisuuskatot** , yksi `model=cap` riviä kohden) tai `PATCH /api/providers/[id]` kautta samalla JSON muodolla. Keskeiset semantiikka:

- **Yhteydenlaajuinen vs mallikohtainen:** `maxConcurrent` pysyy jaetun yhteyden laajuisena kattona. Kun molemmat ovat voimassa, molemmat portit hankitaan atomisesti samassa komposiittiportissa (`global → provider → account → model`); tehokas käyttäytyminen on tiukempi sovellettava raja.
- **Tarkka malli-avain vastaavuus:** avain on mallimerkkijono, joka välitetään toteuttajalle reititysresoluution — jälkeen, yleensä paljas ylävirran mallitunnus (`glm-5`), ei asiakaspuolen `provider/model` alias (`zai/glm-5` ei vastaa `glm-5`). Arvot ovat positiivisten kokonaislukujen samanaikaisten pyyntöjen enimmäismääriä.
- **Paikallinen jonotus, ei löytöä:** ylimääräiset pyynnöt jonottavat paikallisesti olemassa olevan queue/timeout semantiikan kanssa (kirjoitettu `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL`-pääsyvirheet). OmniRoute ei löydä tai päättele ylävirran käytäntöä — se valvoo operaattorin määrittämiä tarkat enimmäismäärät. Kyllästynyt malliportti ei koskaan poista palveluntarjoajaa käytöstä eikä luo pysyvää mallin lukitusta; ylävirran 429/cooldown/fallback käyttäytyminen on edelleen virheen esto.
- **Yhteyskohtainen, prosessikohtainen laajuus:** caps ovat tietokantayhteyskohtaisia ja säilytetään muistissa, joten kaksi samaa ylävirran API avainta uudelleen käyttävää yhteyttä eivät koordinoi toisiaan.
- **Määrittämätön tarkoittaa muuttumatonta:** kartan jättäminen pois (tai kojelautakentän tyhjäksi jättäminen) ei lisää malliporttia. Esimerkki kokoonpanosta ilman yleispalvelun tarjoajan rajoitusta:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Yhteyskohtainen päivittäinen pyyntöraja (`rpd`)

`rateLimitOverrides.rpd` rajoittaa, kuinka monta chat-pyyntöä yhteys lähettää päivässä. Aseta se yhteysmodaaliin (** Nopeusraja ohittaa → RPD** ) tai API kautta; `0` tai tyhjä kenttä tarkoittaa, ettei korkkia ole:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Nollaa:** `rolling` (oletus) laskee viimeiset 24 tuntia; `fixed` aloittaa uuden päivän kohdasta `rpdResetTime` (UTC, oletus `00:00`).
- **Ikkuna:** `rpdWindowHours` (1–24, oletusarvo 24) lyhentää korkin peittämää ajanjaksoa. Rolling laskee monta tuntia taaksepäin. Fixed laskee tämän pituiset ikkunat `rpdResetTime` stä ja alkaa sieltä joka päivä: `5` from `00:00` nollautuu kello 05, 10, 15, 20 ja 00 h.
- **Mikä laskee:** kaikki palveluntarjoajalle annetut chat-yritykset, epäonnistuneet ja kojelautamallitestit mukaan lukien. Pyyntö, jonka paikallinen jono hylkää, palauttaa paikkansa.
- **Korkin kohdalla:** yhteys saa `rate_limited_until` = seuraavan nollauksen ja pyyntö siirtyy toiselle tilille tai yhdistelmäkohteeseen. Kun niitä ei ole jäljellä, asiakas saa nopeusrajoitusvirheen. Se on paikallinen kieltäytyminen: ei katkaisijavikaa, ei mallin lukitusta.
- **Korkin vaihto** poistaa vanhan kirjoittaman tauon ja pitää laskennan. Palveluntarjoajan asettamaa pidempää viilennystä ei koskaan lyhennetä tai nosteta.
- **Käynnistä uudelleen:** laskut säilytetään `key_value` ssa (nimiavaruus `rpdCounters`), kirjoitetaan 15 sekunnin sisällä ja sammutettaessa.

### Kiintiönjakopyynnön sarjoittaminen

Kun kiintiöosuuslähetys kohdistuu yhteyteen, joka ilmoittaa positiivisen `max_concurrent`, samanaikaiset pyynnöt** tili** sarjoitetaan yhteyskohtaisen semaforin kautta (avain `qsconn:<connectionId>`): ylimääräiset pyynnöt** odota jonossa** tilin tulvimisen sijaan. Se on** epäonnistunut** — kyllästynyt jono tai aikakatkaisu etenee ilman aikaväliä sen sijaan, että koskaan hylättäisiin lähetettävä pyyntö. Vaihda sisään** Asetukset → Resilience → Kiintiön osuus yhteyskohtaisesti samanaikaisuus** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, oletus käytössä). Ilman `max_concurrent` korkkia käyttäytyminen ei muutu.

> Kiintiön jaon reititysportti (`selectQuotaShareTarget`, DRR + P2C) on itsessään vikasietoinen ja vain _depriorisoi_ at-cap-yhteyden — jossa on yksiyhteyspooli, jota se ei voi tiukasti rajoittaa, joten tämä semafori on se, joka todella sisältää tulvan.

### Yhdistelmäjäähdytystietoinen uudelleenyritys

Jokaisessa yhdistelmästrategiassa paitsi round-robinissa, fuusiossa ja liukuhihnassa (kun käytössä) pyyntö, joka kiteyttää 429:n SHORT ohimenevään jäähdytykseen, odottaa sen ja lähettää sen uudelleen sen sijaan, että se palauttaisi 429 — n, tämä kattaa Gemini-luokan TPM/RPM ikkunat (~ 60s:n uudelleenyritysten yhdistelmät, esim. usean mallin yhdistelmät, esim. 2 mallien jälkeen) yhdistelmä saavuttaa mallikohtaisen hintarajan. `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) rajoittama** Asetukset → Resilience** ; `COMBO_COOLDOWN_WAIT_*` env vars asettaa oletusasetukset, kunnes arvo tallennetaan sinne. Se ei koskaan odota `quota_exhausted` (lukittu keskiyöhön asti) tai auth/not-found syistä. Kun `comboTimeoutMs` on asetettu, odotus, joka ei voi päättyä ennen tätä määräaikaa, ei ala (#18998): yhdistelmä vastaa heti päätevastauksellaan `COMBO_TIMEOUT` 504:n sijaan.

Kohde, jonka lukko loppui hitaamman kohteen vielä kieltäytyessä, on jo vapaa, joten yhdistelmä aloittaa ylimääräisen kierroksen kerralla sen sijaan, että odottaisi hitaampaa. Lisäkierrosta ei lasketa `maxAttempts`, mutta sen kutsut lasketaan `maxGlobalAttempts`. Jos se epäonnistuu, seuraava odotus koskee kohteita, jotka olivat vielä lukittuina sen alkaessa, ja tämä odotus lasketaan. Ei ole ylimääräistä kierrosta, kun odotus ei ole sallittua tai kun `comboTimeoutMs` jättää vähemmän aikaa kuin viime kierros kesti.

Round-robin käyttää edelleen tätä natiivi-Codex-käännön odottamista, joka on kiinnitetty yhteen yhteyteen.

Yhdistelmä voi kieltäytyä käytöstä `config.comboCooldownWaitEnabled: false` kanssa. Vain kirjaimellinen `false` poistaa käytöstä nämä jaetut yhdistelmä-odotukset (lähetyksen jälkeiset jäähdytys- ja lähetystä edeltävät circuit-open/model-lock odotukset) ja niiden odotusbudjetin aikakatkaisukerroslaajennus. Puuttuva tai `true` säilyttää globaalin käytännön; `true` ei voi ottaa käyttöön maailmanlaajuisesti käytöstä poistettua odotusta. Selkeä `targetTimeoutMs` voittaa silti. Tämä kieltäytyminen ei muuta erillistä alkuperäisen Codexin kääntönasta ennen lähettämistä.

Sama portti peittää lähettämistä edeltävän tapauksen (#16319): kun yhdistelmän jokainen kohde ohitetaan ennen kuin yritetään tehdä, koska sen malli on lyhyessä ohimenevässä lukituksessa, nollayrityspolku odottaa lukitusta samojen kattojen alla ja lähettää uudelleen sen sijaan, että vastaisi vihjeettömään `503 ALL_TARGETS_SKIPPED`. Kun odotus ei ole sallittua (katto, yritys tai budjetti on käytetty loppuun tai ominaisuus pois päältä), päätteen vastaus päivittyy `429 rate_limit_error`, joka kuljettaa `retry_after` / `reset_at` aikaisimmasta ohimenevän lukon päättymisestä; kiintiö-, todennus- ja ei-found-lukot pitävät vihjettömän 503:n.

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

## 5. Pyyntöjonoon pääsyn hallinta (v3.8.49 · ongelma #6593)

**Laajuus**: paikallinen palveluntarjoaja- ja yhteyskohtainen nopeusrajoitusjono (`open-sse/services/rateLimitManager.ts`,
jonka taustalla toimii Bottleneck), yksi taso edellä kuvattujen kolmen mekanismin alapuolella.

**`maxWaitMs` rajoittaa jonotusaikaa; `executionMaxWaitMs` rajoittaa suoritusaikaa.**
Nämä kaksi on tarkoituksella erotettu toisistaan, eikä kumpikaan vaikuta toiseen.

`resilienceSettings.requestQueue.maxWaitMs` on **jonotusajan enimmäisbudjetti**: se
kattaa palveluntarjoajan vapaan paikan odottamisen ja sitä seuraavan QUEUED-tilassa
vietetyn ajan, ja sen ajastin tyhjennetään heti, kun työ poistuu QUEUED-tilasta ja
sen suoritus alkaa (`rateLimitManager.ts`, `wrappedFn`). Sen ylittävä pyyntö ei
koskaan saavuta ylävirran palvelua. Oletusarvo on 30000ms, ja sen antaa
`DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` tiedostossa `src/lib/resilience/settings.ts`.
Arvo on kiinnitetty testillä `tests/unit/ratelimit-admission-control-6593.test.ts`,
joten sen muuttaminen saa testin epäonnistumaan sen sijaan, että tämä kappale
jäisi huomaamatta vanhentuneeksi.

`resilienceSettings.requestQueue.executionMaxWaitMs` on arvo, jonka Bottleneck
saa työn `expiration`-arvoksi ja jonka ajastin käynnistyy vasta lähettämisen
jälkeen. Se toimii varmistuksena suorittajille, joilla ei ole omaa ylävirran
aikakatkaisua, ja se nostetaan suorittajan oman haun aloituksen aikakatkaisun
tasolle, jos tämä on pidempi, joten se ei voi katkaista normaalisti toimivaa,
käynnissä olevaa vastausta. Oletusarvo on 600000ms (10 min).

Jonobudjetin syöttäminen `expiration`-arvoksi aiheutti aiemmin sen, että
ei-inkrementaaliset yhdyskäytävät keskeytettiin kesken suorituksen — ne voivat
hyväksyttävästi toimia minuutteja ennen ensimmäisten tavujen saapumista — ja
siksi vanheneminen esitetään muodossa `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504), kun taas jonobudjetti käyttää
jonon aikakatkaisukoodia. Kummankin voi ohittaa ympäristömuuttujalla
`RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` tai hallintapaneelissa
(**Asetukset → Vikasietoisuus**). Molemmat rajataan normalisoinnin yhteydessä
välille 1ms–24h.

**Molempien ensisijaisuusjärjestys:** ympäristömuuttuja määrittää vain
_oletusarvon_. Kohteeseen `resilienceSettings.requestQueue` tallennettu arvo
(hallintapaneelin / API-korjauksen kautta, tallennettuna kohteeseen `key_value`)
ohittaa sen, ja yhteyskohtainen `rateLimitOverrides.maxWaitMs` /
`.executionMaxWaitMs` ohittaa puolestaan tämän. Ympäristömuuttujan asettaminen
käyttöönotossa, jossa on jo tallennettu arvo, ei siksi muuta mitään — tyhjennä
tai päivitä sen sijaan tallennettu asetus.

`maxWaitMs` rajoittaa jonossa vietettyä aikaa; alla kuvattu `maxQueueDepth`
rajoittaa sitä, kuinka monta kutsujaa voi olla jonossa samanaikaisesti.

**Vastauksen rungossa ilmoitetut uudelleenyritykset: tahdistus vs. lukitus.**
429-vastauksen runko voi määrittää oman odotusaikansa (Geminin
`RetryInfo.retryDelay`, teksti "retry after Ns"), jonka `updateFromResponseBody`
lukee. Yhteyden `maxWaitMs`-rajaan mahtuva odotus käsitellään tahdistuksena:
rajoitin tyhjentää resurssivarantonsa kyseiseksi ajaksi, ja jonossa olevat kutsut
lähetetään, kun varanto täyttyy uudelleen. `maxWaitMs`-rajaa pidempää odotusta
jono ei voi odottaa loppuun — Gemini vastaa loppuun käytettyyn päiväkohtaiseen
kiintiöön arvolla `retryDelay: "86399s"`. Uudelleen muodostetussa
429-vastauksessa (#16528) välitetty `Retry-After` saa jo varajärjestelmän
lukitsemaan mallin kyseiseksi ajaksi, mutta myös rajoittimen keskeyttäminen sen
ajaksi pysäyttäisi silti jokaisen avaimen ennenaikaisesti saavuttavan kutsun
(esimerkiksi vikasietoisuuden nollauksen jälkeen) koko `maxWaitMs`-ajaksi. Kun
tällainen odotus tulee tyypitetystä Googlen `RetryInfo`-tiedosta
(`google_rpc_retry_info`-alkuperä) ja avaimen rajoitin on jo rajattu malliin
(katso `getLimiterKey`), 429-vastauksesta tulee sen sijaan kyseisen yhteyden
mallilukitus (`lockModelForLongBodyRetry` tiedostossa
`open-sse/services/rateLimitManager/bodyRetryPause.ts`, enintään 24h), eikä
rajoitinta keskeytetä. Tilin valinta ohittaa lukitun tilin `isModelLocked()`-tarkistuksen
perusteella, ja samoin toimii yhdistelmän lähettämistä edeltävä portti kohteille,
jotka on kiinnitetty kyseiseen yhteyteen. Antigravityssa, jossa rajoitin on
kiintiöperhekohtainen, lukitus kohdistuu täsmälliseen malliin samalla tavoin
kuin sen muutkin kiintiölukitukset. Myös asiakkaan pyytämä nimi lukitaan, kun
alias johti kyseiseen malliin, koska nämä tarkistukset käyttävät pyydettyä nimeä;
se lukitaan täsmällisesti (`lockExactModel`), joten antigravity-kiintiöperheen
tai codex-laajuuden ylittävä alias ei koskaan lukitse itseään. Proosamuotoinen
vihje, tyypittämätön `retryDelay` tai koko yhteyden jakama rajoitin säilyttää
keskeytyksen. Kun 429-käsittelypolun juuri uudelleen muodostama rajoitin
keskeytetään, kutsuja, jonka jäljellä oleva jonotusaika päättyy ennen keskeytyksen
päättymistä, hylätään välittömästi jonon aikakatkaisukoodilla
(`checkLimiterPause`) sen sijaan, että se odottaisi ajan loppuun. Tallennettu
päättymisaika ankkuroidaan hetkeen ennen rajoittimen muodostamista, jolloin
Bottleneck käynnistää päivityskellonsa, ja kaikki myöhemmät resurssivarannon
muutokset unohtavat sen. Tämän kattavat testit
`tests/unit/rate-limit-long-body-retry-lockout.test.ts` ja
`tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — valinnainen pääsyraja (uusi).** `resilienceSettings.requestQueue.maxQueueDepth`
rajoittaa sitä, kuinka monta pyyntöä voi samanaikaisesti odottaa jonossa
(ei vielä lähetettynä) yhtä palveluntarjoaja+yhteys-yhdistelmää kohden. Kun
jonossa on jo `maxQueueDepth` pyyntöä, uusi pyyntö hylätään nopeasti tyypitetyllä
`code: "RATE_LIMIT_QUEUE_FULL"`-virheellä **ennen** kuin se koskaan saavuttaa
kutsua `limiter.schedule()` — hylkäys on siten kevyt ja tapahtuu ennen kyseisen
pyynnön myöhempää kehotteen pakkaus- tai käännöstyötä. Oletusarvo `0` =
poistettu käytöstä, mikä säilyttää nykyisen rajoittamattoman jonon toiminnan;
sallittu väli on 0–100000. Arvon voi ohittaa ympäristömuuttujalla
`RATE_LIMIT_MAX_QUEUE_DEPTH` tai asetuksella
`resilienceSettings.requestQueue.maxQueueDepth` (hallintapaneelin/API:n korjaus).

Pääsytarkistus itsessään on puhdas funktio
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), joten
se voidaan yksikkötestata ilman todellista Bottleneck-rajoitinta.

> RFC, joka avasi tiketin #6593, ehdotti myös
> `bypassCompressionOnRateLimit`-lippua. Tämän repositorion
> `open-sse/services/compression/`-putki on lähtevän LLM-pyynnön
> kehote-/kontekstipakkausta (`chatCore.ts`,
> `resolveCompressionSettings`/`selectCompressionStrategy`-lohkon
> tuntumassa), ei HTTP-vastauspakkausta syntetisoiduille
> 429-runkovastauksille — kirjaimelliselle ohituslipulle ei ole
> olemassa vastaavaa koodipolkua. Kyseinen kehotepakkausvaihe
> suoritetaan lisäksi tällä hetkellä _ennen_ `withRateLimit()`-funktiota
> pyyntöputkessa, joten putken uudelleenjärjestäminen sen ohittamiseksi
> jonon täyttymisen aiheuttamassa hylkäyksessä on erillinen, laajempi
> muutos kuin tämän tiketin laajuus; sitä ei tarkoituksella toteutettu
> tässä, vaan se jätettiin jatkotoimeksi, jos prosessorisäästön hyöty
> on uudelleenjärjestelyriskin arvoinen.

### Nopeusrajoituksen automaattisen käyttöönoton turvaverkko ja yhteyssuojaus (`rateLimitProtection`)

**Automaattisen käyttöönoton turvaverkko** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, oletus `true`):
Oletusarvoisesti OmniRoute ottaa automaattisesti käyttöön nopeusrajoituksen jonosuojauksen kaikille aktiivisille API-avaintyyppisille palveluntarjoajayhteyksille (`getProviderCategory(provider) === "apikey"`). Tämä varmistaa, että rajoitusherkkiin upstream-API-avaimiin kohdistuvat saapuvat pyynnöt jonotetaan ja kuristetaan Bottleneckin kautta sen sijaan, että ne purkautuisivat äkillisinä upstream-429-virheinä. Turvaverkko voidaan ohittaa `RATE_LIMIT_AUTO_ENABLE`-ympäristömuuttujalla (`false`/`0`/`off` poistaa käytöstä, `true`/`1`/`on` pakottaa päälle), ja se menee hallintapaneeliin tallennetun asetuksen edelle (**Asetukset → Vikasietoisuus** / `PATCH /api/resilience`).

**Yhteyskohtaisen `rateLimitProtection`-kentän semantiikka:**
Yhteyskohtaista nopeusrajoitussuojausta seurataan palveluntarjoajayhteyksien `rateLimitProtection`-totuusarvokentällä (tallennetaan SQLiteen kenttänä `rate_limit_protection`):

- **Eksplisiittisesti päällä (`rateLimitProtection === true`)**: Nopeusrajoitussuojaus on nimenomaisesti käytössä tälle yhteydelle riippumatta palveluntarjoajan kategoriasta tai siitä, onko automaattisen käyttöönoton turvaverkko päällä.
- **Eksplisiittisesti pois (`rateLimitProtection === false`)**: Poistaa eksplisiittisen suojauksen käytöstä, mutta **ei** vapauta aktiivista API-avainyhteyttä globaalista automaattisen käyttöönoton turvaverkosta. Funktiossa `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`) `false` ja `undefined` ovat keskenään yhtäpitäviä: vain `rateLimitProtection === true` tulkitaan eksplisiittiseksi ohitukseksi. Jos `rateLimitProtection` on `false` (tai asettamatta), aktiivinen API-avainyhteys täyttää silti automaattisen käyttöönoton ehdon ja pysyy nopeusrajoitussuojattuna.
- **Ei yhteyskohtaista poisjääntimahdollisuutta**: Operaattori ei voi tällä hetkellä määrittää, että "tämän yksittäisen aktiivisen API-avainyhteyden on toimittava ilman nopeusrajoituksen jonosuojausta", samalla kun automaattinen käyttöönotto pidetään aktiivisena muille. Jotta API-avainyhteydet voisivat toimia kokonaan ilman nopeusrajoitusjonoja, turvaverkko on kytkettävä pois päältä globaalisti (`RATE_LIMIT_AUTO_ENABLE=false` tai `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Tuetut kirjoituspolut:**

- **`POST /api/rate-limits`**: Tuettu hallinnan kirjoituspolku yhteyden `rateLimitProtection`-arvon vaihtamiseksi (`{ connectionId: string, enabled: boolean }`). Kutsu arvolla `enabled: true` kytkee eksplisiittisen suojauksen päälle; kutsu arvolla `enabled: false` poistaa eksplisiittisen suojauksen (tosin aktiiviset API-avainyhteydet pysyvät globaalin turvaverkon suojaamina, jos automaattinen käyttöönotto on päällä).
- **`PUT /api/providers/[id]`**: Ei tarkoituksella hyväksy eikä muuta `rateLimitProtection`-arvoa (#11278). Palveluntarjoajayhteyden metatietojen päivittäminen `PUT /api/providers/[id]`-reitin kautta ei koskaan muuta tallennettua nopeusrajoitussuojauksen tilaa.

---

## 6. Slow-stream-vahtikoira (#9709)

Valinnainen `resilienceSettings.streamRecovery.throughputWatchdog` suoja havaitsee ylävirtaan, joka lähettää edelleen paloja, mutta tuottaa avustajan ulostulon määritetyn hyödyllisen tehon alapuolella. Se eroaa tarkoituksella tyhjäkäynnin aikakatkaisusta: sydämenlyönnit ja metatiedot eivät nollaa ajastinta, eikä niitä lasketa edistykseksi. Se eroaa myös kovan yrityksen määräajasta (#9153), joka on ehdoton turvakatto tulosten laadusta riippumatta.

Vahtikoira vaatii lämpenemisjakson, jota seuraa täydellinen rullaava ikkuna, ennen kuin se voi keskeyttää. Se laskee tekstin deltat Chat Completions and Responses API tulostustapahtumista (konservatiivinen UTF-8 tavuvälityspalvelin), jättää huomioimatta vain käyttöä koskevat tapahtumat ja tyhjät tapahtumat ja keskeyttää harkinnan työkalukutsun tai päättelytapahtumien ollessa käynnissä. Se on oletusarvoisesti poissa käytöstä ja voidaan ottaa käyttöön `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` llä (tämä env-arvo vain siementää oletusarvoisen — jonka tallennettu `resilienceSettings.streamRecovery.throughputWatchdog.enabled` boolean voittaa; katso tämän oppaan yläosassa olevaa env-vs-dashboard-ensisijaisuushuomautusta); ikkuna, lämpeneminen, miniminopeus ja pienin mitattava teho on rajoitettu normaalin kimmoisuuden asetusten normalisointikerrokseen.

Kun se on käytössä, vahtikoiran keskeytystä sovelletaan vain aktiiviseen ylävirran yritykseen. Ennen asiakkaan näkyviä tavuja olemassa oleva saman tilin varhaisen palautuksen polku voi avata yrityksen uudelleen. Sitoutumisen jälkeen streamia ei koskaan toisteta sokeasti. vain olemassa oleva turvallinen puolivälin jatkosopimus voi ommella jälkiliitteen. Viimeistely pysyy kertaheitolla, joten käyttölaskenta ja semaforien julkaisu eivät ole päällekkäisiä.

---

## 7. Ylävirran tilan uudelleenmäärittely (virheelliset kiintiövirheet)

**Laajuus:** yksi ylävirran yhdyskäytävä, joka ilmoittaa tilapäisestä kiintiön loppumisesta väärällä HTTP-tilalla.

**Tarkoitus:** korjata harhaanjohtava tila ENNEN luokittelua, jotta downstream-kuluttajat (varajärjestelmä, yhdistelmäaggregointi, asiakkaalle palautettava vastaus) näkevät virheen todellisen uudelleenyrityskelpoisen luonteen.

Jotkin yhdyskäytävät ilmoittavat TILAPÄISESTÄ kiintiön loppumisesta
tilalla, joka ei salli uudelleenyritystä. `agentrouter.org` palauttaa `403`-tilan
(ajoittain `400`) kiinankielisellä rungolla
(`用户额度不足` / `额度不足`) tavallisen `429`-tilan sijaan. Claude
Coden kaltaiset asiakkaat käsittelevät `403`-tilaa pysyvänä ja keskeyttävät
istunnon, ja ilman korjausta varajärjestelmä luokittelisi sen
`AUTH_ERROR`-virheeksi kiintiötapahtuman sijaan.

**Toteutus:**

- Rekisterin + -sovitus: `open-sse/config/upstreamStatusRestatement.ts` — palveluntarjoajan sääntöluettelo (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), sovitettu `applyStatusRestatement()` kautta.
- Kutsukohta: `providerFailure:`-lohko tiedostossa `open-sse/handlers/chatCore.ts`
  (rivin 3654 tienoilla), heti sen jälkeen kun `parseUpstreamError()` on
  jäsentänyt ylävirran vastauksen, jolla on virheen HTTP-tila
  (`!providerResponse.ok`), ja ennen minkään luokittelun suorittamista, jotta
  jokainen downstream-kuluttaja näkee korjatun tilan. `200`-tilaisessa SSE-virrassa
  olevat virheet kulkevat erillisen, myöhemmän virran jäsennysreitin kautta, eivätkä
  siksi kuulu tällä hetkellä tämän käsittelykoukun piiriin — tämä on tunnettu rajoitus,
  jota ei vielä tarvita agentrouterin virheellisen tilan tapauksessa (joka
  ilmenee virheen HTTP-tilana).
- Uudelleenyrityskelpoisuus: `429` kuuluu kohteeseen
  `RETRY_AFTER_ELIGIBLE_STATUSES`
  (`open-sse/services/combo/unavailableRetryGate.ts`), joten uudelleenmääritetty
  virhe sisältää todellisen uudelleenyritysikkunan sen sijaan, että se ilmenisi
  päättyneenä `403`-virheenä.
- Synteettinen `60s`-arvo `defaultRetryAfterMs`-kentässä
  (`upstreamStatusRestatement.ts`) on vain se, minkä uudelleenmääritetty vastaus kertoo
  **asiakkaalle**; se ei itsessään ole yhteyden sisäinen jäähdytys- tai lukitusaika —
  sen määrittää erikseen se mekanismi, joka tosiasiassa käsittelee uudelleenmääritetyn
  virheen (Connection Cooldownin kasvava backoff, §2, API-avainpalveluntarjoajien
  perusarvolla `3s`; tai Model Lockout, §3, mallikohtaista kiintiötä käyttävillä
  palveluntarjoajilla, kuten agentrouterilla). Reititin voi tulla sisäisesti
  uudelleenyrityskelpoiseksi ennen asiakkaalle ilmoitettavan 60 sekunnin ikkunan
  päättymistä — tämä on tarkoituksellista pelivaraa, ei virhe.

Pysyviä virheitä (agentrouterin `无权访问模型` — tähän malliin ei ole pääsyä) ei
KOSKAAN määritetä uudelleen: `excludeMarkers` estää säännön, vaikka
`textMarkers` täsmäisi, joten virhe säilyttää alkuperäisen tilansa eikä sitä
yritetä uudelleen loputtomasti. Vastaava palveluntarjoajan luokittelusääntö
(`agentrouter-model-access-denied` tiedostossa `open-sse/config/providerErrorRules.ts`:
`reason: "auth_error"`, `scope: "model"`, ilmoitettu `6h`:n perusjäähdytys)
tarkistetaan funktion `checkFallbackError` (`open-sse/services/accountFallback.ts`)
avulla _ennen_ yleistä apikey-luokan `FORBIDDEN`-pikapalautusta, ja se on
riippuvainen funktiosta `honorsRuleLockScope(provider)` (#10334 — tällä hetkellä
yksinomaan agentrouter käytössä `HONORS_RULE_LOCK_SCOPE_PROVIDERS`-sallittujen
palveluntarjoajien luettelon kautta tiedostossa
`providerErrorRules.ts`). Säännön ilmoitettu 6 tunnin jäähdytys kulkee läpi
arvona `fallbackResult.baseCooldownMs`, mutta se syötetään edelleen ennestään
olemassa olevaan mallikohtaiseen kiintiölukituspolkuun
(`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`; #10334 ei muuttanut sitä lukuun ottamatta
jäähdytyksen lähdettä): se rajoitetaan operaattorin
`mlSettings.maxCooldownMs`-arvoon (oletuksena `1_800_000ms` / 30 min), kuten
kaikki muutkin mallilukitukset, ja _pysyvään lukitukseen tallennettu syy_ säilyy
ennestään kovakoodattuna arvona `"forbidden"` eikä muutu säännön arvoksi
`"auth_error"` — ainoastaan jäähdytyksen kesto otetaan huomioon päästä päähän,
ei syymerkkijono. Yhteys itsessään säilyy aktiivisena; saman yhteyden
sisarusmallit eivät vaikutu.

Uudelleenmääritetyt kiintiövirheet (`额度不足`) osuvat tuotannossa
palveluntarjoajan sääntöön (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"`, ei omaa ilmoitettua jäähdytystä — pysyvyyskerroksen skaalattu
oletus-backoff pätee). #10334:n jälkeen `scope` kohteessa
`ProviderErrorRuleMatch` KÄYTETÄÄN päästä päähän, mutta **vain**
palveluntarjoajille, jotka kuuluvat `HONORS_RULE_LOCK_SCOPE_PROVIDERS`-sallittujen
palveluntarjoajien luetteloon (`providerErrorRules.ts` — tällä hetkellä vain
`"agentrouter"`, funktion `honorsRuleLockScope()` kautta). Kaikilla muilla
palveluntarjoajilla `scope` säilyy informatiivisena, täsmälleen kuten ennen
#10334:a. `checkFallbackError` välittää täsmäytetyn säännön scopena arvon
`fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) on jaettu tarkistus, joka vahvistaa, että
`ruleScope` on aidosti turvallinen käsitellä yhteydenlaajuisena,
itsestään palautuvana signaalina (scope `"connection"`, syy
`quota_exhausted`, ei koskaan `permanent` eikä `creditsExhausted` — suoja
tulevaa sääntöparia vastaan, jossa scope `"connection"` yhdistettäisiin
pysyvään tilitilaan). Sitä kutsuu kaksi kuluttajaa:

- **Pysyvyys** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): sen sijaan, että joutuisit läpikulkupalvelun tarjoajaan** mallikohtaisesti** lukitushaara (agentrouter on `passthroughModels: true` → `hasPerModelQuota()` palauttaa `true`), se käyttää** tilapäinen yhteyden jäähdytys** — `testStatus: "unavailable"` + `rateLimitedUntil`, ei koskaan päätteen tilaa (`credits_exhausted`/`banned`/`expired`) —, joten yhteys palautuu itsestään, kun jäähdytys päättyy sen sijaan, että se vaatisi manuaalista tunnistetietojen nollausta. Ohitettu yhteyksissä `disableCooling: true` (#2997): tämä opt-out ohittaa myös mallikohtaisen lukituksen, joten yhteys pysyy reititettävissä (katso "Yhteyskohtainen jäähdytyksen opt-out" alla).
- **Saman pyynnön yhdistelmäreititys** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): sama suoja merkitsee yhteyden muistissa olevaan `exhaustedConnections` -joukkoon, avainnoitu `${provider}:${connectionId}`. Tämä ohittaa vain jäljellä olevan SAME-REQUEST-kohteen, joka _itse jo kuljettaa täsmälleen `connectionId`_ omassa kohdeobjektissaan (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` ennen `exhaustedConnections` hakua) — yksinkertainen malliluettelo-yhdistelmä, jossa sisaruskohteet eivät kuljeta kiinnitettyä `connectionId` `X-OmniRoute-Selected-Connection-Id` vastausta omasta ja vain yhdestä lähetyksestä. osuu siihen avainotteluun. Tässä yleisessä tapauksessa todellinen suoja jäljellä olevaa jalkaa vastaan, joka käyttää juuri loppuun käytettyä tiliä, on NOT this Set —, se on yllä oleva pysyvyyskerros (yhteyden `rateLimitedUntil` on nyt tulevaisuudessa) yhdistettynä tähän samaan suojaukseen, joka estää `transientRateLimitedProviders` vian varalta (katso "Kaksivaiheinen suunnittelu" ja koodikommentti `isAgentrouterConnectionQuotaScope` -haaraan un `targetExhaustion.ts`:n kanssa): 's `combo.ts` `allowRateLimitedConnection` -salli (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) ei NOT potkaisee palveluntarjoajan jäljellä oleville jaloille, joten tunnistetietojen valinnan `rateLimitedUntil` suodatinta (`src/sse/services/auth.ts:1238`) kunnioitetaan normaalisti ja jäljelle jäävä osuus joko valitsee toisen, edelleen kelvollisen agenttireitittimen yhteyden tai epäonnistuu — se pakottaa tämän haaran takaisin liitäntään ei vain ole käytettävissä. alas.

### Kaksivaiheinen suunnittelu: tilan uudelleenilmaisu ja luokittelu

Tilan uudelleenilmaisu (`upstreamStatusRestatement.ts`) ja palveluntarjoajan
luokittelusäännöt (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) ovat erillisiä rekistereitä, jotka käyttävät avaimina
sekä palveluntarjoajan tunnistetta että tekstimerkkejä, mutta ne suoritetaan eri
paikoissa ja palvelevat eri tarkoituksia: uudelleenilmaisu kirjoittaa HTTP-tilan
uudelleen varhain `chatCore.ts`:ssä; luokittelusäännöt valitsevat varasyyn
`reason` ja lukituksen `scope`-arvon
(`model` / `provider` / `connection`) `checkFallbackError()`-funktion sisällä
(`open-sse/services/accountFallback.ts`).

Luokittelusäännöt näkevät täyden virhetekstin **vain** (`额度不足`-tyyppisten
runko-osan merkkien täsmäyttämiseksi) niillä palveluntarjoajilla, jotka on
lueteltu `providerErrorRules.ts`-tiedoston
`FULL_TEXT_RULE_PROVIDERS`-sallittujen luettelossa — tällä hetkellä vain
`"agentrouter"`. Kaikkien muiden **sisäänrakennettujen luettelon**
palveluntarjoajien kohdalla `checkFallbackError` välittää
`getProviderErrorRuleMatch`-funktiolle vain rakenteisen virheen (`{code, type}`),
mikä riittää otsake-, tila- ja koodipohjaisille säännöille mutta ei näe
virherungon tekstimerkkejä. Apufunktio `resolveRuleMatchBody()` valitsee tämän:
sallittujen palveluntarjoajien tapauksessa täyden virhetekstin ja muussa
tapauksessa rakenteisen virheen. **Sisäänrakennetun** palveluntarjoajan lisääminen
`FULL_TEXT_RULE_PROVIDERS`-luetteloon on nimenomainen palveluntarjoajakohtainen
opt-in — sen ansiosta jokaisen luettelon ulkopuolisen palveluntarjoajan
oletuspolku pysyy tavu tavulta muuttumattomana.

Säännön `scope` (`model` / `provider` / `connection`) on erillinen opt-in
asetuksesta `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` tuo sen esiin vain
arvossa `fallbackResult.ruleScope`, ja alavirran kuluttajat käsittelevät sitä
muuna kuin tiedoksi tarkoitetuna tunnisteena vain niillä palveluntarjoajilla,
jotka on lueteltu saman tiedoston
`HONORS_RULE_LOCK_SCOPE_PROVIDERS`-luettelossa (ohjattuna
`honorsRuleLockScope()`-funktion kautta — tällä hetkellä vain
`"agentrouter"`). Katso edeltävästä kohdasta "Kiintiövirheiden uudelleenilmaisu",
mitä `scope: "connection"`-osuma käytännössä tekee, kun palveluntarjoaja on
tässä luettelossa.

**#11104 — operaattorin ilmoittamat säännöt ohittavat molemmat sallittujen luettelot.**
Operaattori voi ilmoittaa palveluntarjoajakohtaisen säännön ajonaikaisesti
asetuksella `settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`)
muokkaamatta tätä tiedostoa. Operaattorin säännön rajoittaminen
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS`-luetteloilla —
luetteloilla, joiden tarkoitus on suojata **sisäänrakennettujen** luettelosääntöjen
**oletustoimintaa** — tekisi asetusmekanismista toimimattoman kaikilla muilla
palveluntarjoajilla kuin niillä, jotka on jo lueteltu, koska säännön ilmoittaminen
on jo operaattorin nimenomainen opt-in. Sekä `resolveRuleMatchBody()` että
`honorsRuleLockScope()` tarkistavat ensin `hasOperatorRuleForProvider()`-funktion:
operaattorin säännön sisältävä palveluntarjoaja saa raakavirhetekstin ja sen
ilmoittamaa `scope`-arvoa noudatetaan riippumatta siitä, esiintyykö se jommassakummassa
sallittujen luettelossa.

**Operaattorin ilmoittamat säännöt** (`OperatorProviderErrorRule`): jokaisella
säännöllä on valinnainen `status` ja valinnainen `match` (virhetekstin tavallinen,
kirjainkoosta riippumaton osamerkkijonohaku, ei koskaan RegExp, joten se ei voi
aiheuttaa ReDoS-hyökkäystä), ja vähintään toinen näistä on asetettava. Kun molemmat
on asetettu, niiden on täytyttävä yhtä aikaa; puuttuva kenttä täsmää kaikkeen, joten
`{match: "insufficient_quota"}` täsmää mihin tahansa tilaan, joka sisältää kyseisen
koodin. Ensimmäinen täsmäävä sääntö voittaa. `cooldownMs` hyväksyy enintään
30 päivää; sääntöjä voi olla yhteensä enintään 50.

**Kaikenkattavat oletusarvot** (`settings.providerErrorDefaults`, opt-in, määritetään
`setOperatorProviderErrorDefaults`-kutsulla): `{[provider]: {cooldownMs, scope?, reason?}}`
arvolla `cooldownMs` 1 minuutista 30 päivään. Oletusarvoa käytetään vain, kun mikään
operaattorin sääntö tai sisäänrakennetun luettelon sääntö ei täsmännyt, ja vain
virheille 402, 403, 408, 429 ja 5xx. Pyynnön rakenteeseen liittyvät virheet (400, 404,
409, 413, 422) sekä pelkät 401-virheet säilyttävät oman käsittelynsä. Jos `reason`-arvoa
ei ole määritetty erikseen, syy johdetaan tilasta samalla tavalla kuin
`classifyError`-funktiossa. Oletusarvon määrittäminen lasketaan operaattorin säännöksi
`hasOperatorRuleForProvider()`-funktion kannalta, joten sen `scope` (oletuksena
`"connection"`) otetaan huomioon. Oletusarvon todellinen jäähdytysaika on pidempi
seuraavista: sen `cooldownMs` ja palveluntarjoajan oma uudelleenyritysvihje
(`Retry-After`, `x-ratelimit-reset` tai rungossa oleva reset-vihje, sama vihje jota
moottori noudattaa, kun yhteyden jäähdytysasetuksen "use upstream retry hints" on
käytössä). Näin oletusarvo voi pidentää lyhyttä upstream-vihjettä, mutta se ei koskaan
lyhennä todellista resetointia. Eksplisiittinen operaattorin sääntö säilyttää täsmälleen
oman `cooldownMs`-arvonsa. Sääntö tai oletusarvo ei ohita
`markAccountUnavailable`-funktion yhteyden jäähdytyksen suojauksia: aktiivista,
pidempää jäähdytystä ei koskaan lyhennetä, eikä päätetilaa koskaan korvata. Aiemmin
`checkFallbackError`-funktiossa suoritettavat sisäänrakennetut tekstintunnistimet
(kiintiön loppuminen, päiväkohtainen kiintiö, tili poistettu käytöstä) ovat edelleen
etusijalla omien ilmaustensa kohdalla.

**Tunnettu puute — `providerRuleRegistry`-rekisteriä ei koskaan tarkisteta HTTP 400:n yhteydessä.**
`checkFallbackError`-funktion `BAD_REQUEST`-haara luokittelee tilan 400 kokonaan omien
mallitaulukkojensa avulla (`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS` jne. tiedostossa `accountFallback.ts`) ja palauttaa ennen
kuin sen yläpuolella oleva `configuredRule`/`getProviderErrorRuleMatch`-haara ehditään
saavuttaa. Sisäänrakennetun luettelon sääntö (tai operaattorin sääntö), jonka
`status: 400`, on syntaktisesti kelvollinen, mutta se ei koskaan aktivoidu. Yksikään
nykyinen sääntö ei kohdistu arvoon 400, joten tuotannossa ei ole vaikutuksia — mutta
tuleva 400-sääntö edellyttää tämän haaran muuttamista ensin. Tämä on suurempi muutos
kuin yhden palveluntarjoajakohtaisen säännön lisääminen (se luokittelee arvon 400
uudelleen jokaiselle palveluntarjoajalle, joka jo käyttää mallitaulukoiden mukaista
toimintaa), eikä se kuulu yhden palveluntarjoajakohtaisen säännön lisäämisen
laajuuteen.

### Uuden kiintiön väärin ilmoittavan yhdyskäytävän lisääminen

1. Rekisteröi yksi sääntötaulukko `statusRestatementRegistry`-rekisteriin
   (`open-sse/config/upstreamStatusRestatement.ts`). Pidä `textMarkers`-arvot
   palveluntarjoajakohtaisina; älä koskaan käytä uudelleen yleisiä englanninkielisiä
   ilmauksia, jotka voivat osua yhteen `CREDITS_EXHAUSTED_SIGNALS`-signaalien kanssa
   (`open-sse/services/accountFallback.ts`).
2. Rekisteröi halutessasi luokittelusääntöjä tiedostossa
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`), jotta oikea
   lukituksen laajuus voidaan valita (`connection` tilin laajuiselle kiintiölle,
   `model` mallikohtaisille virheille). Tämä vaihe vaikuttaa tuotannossa vain
   palveluntarjoajiin, joiden säännöt tarvitsevat koko virhetekstin (runkomerkinnät):
   lisää palveluntarjoajan tunniste `FULL_TEXT_RULE_PROVIDERS`-luetteloon samassa
   tiedostossa — muuten `checkFallbackError` välittää säännölle vain jäsennellyn
   `{code, type}`-virheen, eikä rungon tekstisääntö koskaan täsmää liikenteessä.
   Säännöt, jotka täsmäävät pelkästään `status`-/`headers`-arvojen perusteella
   (kuten Opencoden tai Minimaxin säännöt), eivät tarvitse tätä opt-in-asetusta.
   Jos sääntö ilmoittaa erikseen `scope: "connection"` ja tarkoituksena on todellinen
   koko yhteyden kattava jäähdytys sekä saman pyynnön yhdistelmän ohitus (eikä vain
   informatiivinen tunniste), lisää palveluntarjoajan tunniste erikseen
   `HONORS_RULE_LOCK_SCOPE_PROVIDERS`-luetteloon samassa tiedostossa — tämä ohjaa
   `isAgentrouterConnectionQuotaScope()`-tyyppisen käsittelyn käyttöä
   `markAccountUnavailable()`-funktiossa (`src/sse/services/auth.ts`) ja
   `applyComboTargetExhaustion()`-funktiossa
   (`open-sse/services/combo/targetExhaustion.ts`); ilman sitä `scope`
   kulkee edelleen `fallbackResult.ruleScope`-arvona, mutta mikään ei käytä sitä.
3. Lisää yksikkötestit, jotka vastaavat tiedostojen
   `tests/unit/upstream-status-restatement.test.ts` ja
   `tests/unit/agentrouter-error-rules.test.ts` testejä (mukaan lukien
   not-permanent- ja not-creditsExhausted-suojaukset sekä — jos palveluntarjoaja
   tarvitsee sallittujen palveluntarjoajien luetteloa — testi, joka varmistaa, että
   `resolveRuleMatchBody()` palauttaa koko tekstin vain kyseiselle palveluntarjoajalle).

Muutoksia tiedostoihin `chatCore.ts`, `classifyError` tai combo ei tarvita.

#### Ulosmenevä lukko (#10880)

`EGRESS_BUCKETED_LOCK_PROVIDERS` :n (avoin koodiperhe) palveluntarjoajia kohdellaan IP-säilötyinä ylävirtaan (avoimen koodin ilmainen taso on IP-säilötty, ei tiliryhmässä — katso #9611): status-429 -luokiteltu `quota_exhausted`** tai** `rate_limit_exceeded` jäähdyttää jokaisen sallittujen perheyhteyksien, joiden viimeinen tunnettu lähtö IP vastaa epäonnistuneen yhteyden, ennen kuin rotaatio voi yrittää niitä — välttää N-1 taattu-epäonnistunut ylävirran puhelut (sama muoto kuin #10460/#10525). `rate_limit_exceeded` on sisällytetty tarkoituksella: `markAccountUnavailable` polulla opencode-spesifiset säännöt eivät koskaan täsmää (ei headers/body ää anneta `checkFallbackError` lle, opencode ei `FULL_TEXT_RULE_PROVIDERS` ssä), joten 429, jonka rungossa on tilauskiintiöteksti ("kuukausikäyttöraja saavutettu") luokitellaan `quota_exhausted` ksi 1 cooldown-teksti, (1 `buildSubscriptionQuotaFallback` `accountFallback.ts`;) `status_429` -sääntö saavutetaan aina — ksi, kun taas kiintiötön 429 (tavallinen nopeusrajoitus) luokittelee `status_429` -säännön kautta `rate_limit_exceeded` ksi ja silti jäähdyttää IP perhettä. Sallittujen palveluntarjoajien IP-säilöity nopeusrajoitus on sama signaali kuin käytetty kiintiö. Rehelliset rajat:

- **Paras ponnistus** : lukko ratkaisee yhteyden viimeisen tunnetun `egress_ip` :n `proxy_logs` (24 tunnin ikkuna, synkroninen, ei välimuistia). Kylmä välimuisti (lähtö IP ei koskaan tutkittu) tai ei riviä → epäonnistunutta yhteyttä jäähdyttää edelleen haara (tallennettu kuten tänään), vain yhtäkään sisarusta ei ole lukittu.
- **Ei koskaan terminaalia** : cooldown on uusiutuva kiintiöikkuna (`testStatus: "unavailable"`); pysyvää tilaa ei koskaan johdeta IP-tason signaalista. `disableCooling` -yhteydet ohittavat haaran kokonaan.
- **Lukitse sallittujen luettelon tarkkuuden muutokset** : tämä on laajuuden muutos, ei vain sisarusten optimointi. opencode on `passthroughModels` toimittaja, joten ennen tätä haaraa 429 tuotti MALLIkohtaisen lukituksen; se tuottaa nyt yhteyden cooldown — mukaan lukien operaattorille, joka käyttää yhtä yhteyttä ilman sisaruksia ollenkaan. Tämä on tarkkuus, jonka opencode-sääntötaulukko jo ilmoittaa oikeaksi (`scope: "connection"`, `providerErrorRules.ts`), jota ei ole toistaiseksi kunnioitettu, koska opencode ei ole `HONORS_RULE_LOCK_SCOPE_PROVIDERS` ssä. Haara kirjoittaa viallisen yhteyden jäähtymisen + `backoffLevel` itse, peilaamalla yhteyslaajuista agenttireitittimen haaraa ja palauttaa — mallikohtaista lohkoa ja alla olevaa yleistä polkua ei koskaan saavuteta.
- **Combo mukana** : kuten agenttireitittimen haara, alue jättää tarkoituksella huomioimatta `persistUnavailableState`/`isCombo` alennuksen, jota yhdistelmäsoittaja koskee 429:ää. Mallikohtainen lukitus ei ole tämän laajuuden heikompi muoto, se on väärä yksikkö: se ei kerro mitään tyhjennetystä IP, joten yhdistelmäkierto jatkaisi yhden sisaruksen taattua epäonnistunutta puhelua.
- **Sisarusten turvallisuus** : sisarusta, joka on jo terminaalissa (banned/credits_exhausted) tai jo pidemmällä viilennyksellä, ei koskaan kirjoiteta päälle.
- **Ainutlaatuinen sallittujen lista** : `EGRESS_BUCKETED_LOCK_PROVIDERS` laajentaminen on selkeä omistajan päätös; ei yleistä johdotusta (kuvio #10334/#10419). Sisaruskysely sitoo saman sallitun luettelon sen sijaan, että se toistaisi sitä SQL literaalina, joten sen laajentaminen pysyy yhden rivin muutoksena.
- **Egress IP -kierto, molempiin suuntiin** : hakuikkuna (24h) on paljon leveämpi kuin poistumis-IP-välimuisti TTL (5 min), joten "viimeinen tunnettu IP" on historiaa, ei nykyistä tilaa. Jos yhteyden välityspalvelin pyörii ikkunan sisällä, lukko voi** neiti** aidosti jaettu IP (tallennettu IP on uusi, käyttämätön) — ja symmetrisesti se saattaa** viilentää sisarusta, joka on sittemmin kääntynyt pois** uupuneesta IP stä. Toinen tapaus maksaa sisarukselle yhden jäähdytysikkunan; molemmat ovat hyväksyttyjä parhaan ponnistelun rajoja historiaan perustuvassa haussa.
- **Maksaa** : kaksi rajattua `proxy_logs` -skannausta (ikkunasuodatettu `idx_pl_timestamp` kautta), vain 429 taajuudella. Ei uutta indeksiä (muutto 134 YAGNI). Mitattu todellisen liikenteen DB kopiosta, joka on kohtalaisen kokoinen; suuren suorituskyvyn ilmentymä sisältää suhteellisesti enemmän rivejä samassa ikkunassa.

---

## Muut joustavuusominaisuudet

- **22 reititysstrategiaa** (priority, painotettu, round-robin, kontekstivälitys, täytä ensin, p2c, satunnainen, vähiten käytetty, kustannusoptimoitu, reset-tietoinen, reset-window, expiry-first, headroom, kiintiöpainotettu, tiukka satunnainen, automaattinen, lkgp, kontekstioptimoitu, välimuisti optimoitu, fuusio) —, [AUTO-COMBO.md](../routing/AUTO-COMBO.md) )
- **Reset-tietoinen reititys** (v3.8.0) — priorisoi yhteydet kiintiön nollausajan mukaan.
- **Taustatilan heikkeneminen** — Responses API -pyyntö, joka kulkee Chat Completions -toiminnon kautta, menettää `background: true` ja päättyy synkronisesti lokissa olevalla varoituksella. Palveluntarjoajat, jotka käyttävät Responses API suoraan, eivät vielä tue sitä: katso [Vianmääritys](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Dynaaminen työkalurajan tunnistus** — luopuu palveluntarjoajista, kun työkalujen määrärajat täyttyvät.
- **Hätävaraus** — ohjaa `OMNIROUTE_EMERGENCY_FALLBACK`; operaattorit voivat ohittaa sen Ominaisuusliput -sivulta ilman uudelleenkäynnistystä. Yhdistelmäkohteet ja automaattiset anturit (hallintapaneelitilin testi, yhdistelmä live-testi, arvioinnit) eivät koskaan ota sitä vastaan, joten testi raportoi testatun tilin oman virheen.

---

## Kun OmniRoute itsessään on tavoittamaton

Palveluntarjoajan katkaisija, yhteyden jäähdytys ja mallin lukitus toimivat kaikki yhdyskäytävän sisällä. Jos asiakas ei saa yhteyttä yhdyskäytävään, se saa yhteysvirheen. OmniRoute ei voi siepata tätä epäonnistumista. Asiakas päättää yrittääkö uudelleen ja minkä viestin näyttää.

OmniRoute epäonnistuu nopeasti eikä toimita automaattisia asiakaspuolen varatoimituksia. Pyyntöjen lähettäminen suoraan palveluntarjoajalle yhdyskäytävän ollessa pois käytöstä ohittaisi budjetit, keskeiset käytännöt, suojakaiteet ja pyyntölokit ja laskuttaisi käyttäjän omaa palveluntarjoajatiliä ilman erillistä ilmoitusta. Jos haluat käyttää asiakasohjelmaa ilman OmniRoute, vaihda se nimenomaisesti:

- `omniroute config disconnect claude` (tai `codex`) osoittaa asiakkaan takaisin omalle palveluntarjoajalle. Se toimii yhdyskäytävän ollessa pysäytettynä: se muokkaa vain asiakkaan asetustiedostoa ja käyttää uudelleen `<DATA_DIR>/backups/<tool>/`:n varmuuskopioita.
- `omniroute config reconnect claude` (tai `codex`) osoittaa asiakkaan takaisin OmniRoute, jossa asetukset on tallennettu sen ollessa yhteydessä.

- `GET /api/health` tarkistaa elävyyden ilman todennusta.
- `GET /api/health/ping` tarkistaa valmiuden, mukaan lukien vastaako tietokanta.
- `GET /api/monitoring/health` antaa todennetuille soittajille syvemmän yleiskatsauksen terveydestä.
- `omniroute launch <tool>` tutkii `/api/monitoring/health` ennen asiakkaan käynnistämistä. Se voi käynnistää paikallisen yhdyskäytävän automaattisesti. Käytettäessä `--no-start`, tavoittamaton yhdyskäytävä johtaa `GatewayUnreachable` koodiin ja poistumiskoodiin `69`.

Voit katkaista asiakkaan yhteyden OmniRoute seuraamalla [Palauta asiakasasetukset](../guides/UNINSTALL.md#revert-client-configuration).

---

## Virheenkorjaus

- Painotettu combo vastaa `503 all_targets_cooling_down` (`Retry-After` asetettu, `diagnostics.excluded` listaa jokaisen kohteen tiloilla `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → allas on määritetty ja yhdistetty, jokainen kohde on vain vikasietoisuusajastimen sulkema pois; varoitus `[COMBO] Weighted selection: every target excluded before dispatch — …` nimee syyt ja jäljellä olevat sekunnit. Samasta kombosta tuleva `404 no_executable_targets` tarkoittaa, ettei vikasietoisuusajastin ollut osallisena (ei mitään ajettavaa, tai jokainen tili epäonnistui saatavuuskokeessa). Toteutettu tiedostossa `open-sse/services/combo/pinRecovery.ts` tiedoston `targetResolution.ts` keräämistä poissulkennoista.
- Kaikki palveluntarjoajan avaimet ohitettu → tarkista sekä katkaisijan tila ETTÄ kunkin yhteyden `rateLimitedUntil`/`testStatus`.
- Palveluntarjoaja pysyvästi pois suljettuna nollausikkunan jälkeen → koodi lukee raakaa `state`-arvoa `getStatus()`/`canExecute()`-kutsujen sijaan.
- Yksi avain epäonnistuu, muiden pitäisi toimia → epäile yhteyden jäähdyttelyä katkaisijan sijaan.
- Vain yksi malli epäonnistuu → epäile mallilukitusta yhteyden jäähdyttelyn sijaan.
- Tilan pitäisi palautua itsestään, mutta ei palaudu → tarkista tulevaisuudessa oleva aikaleima + vanhentuneen tilan päivittävä lukupolku. Pysyvät tilat vaativat manuaalisia muutoksia.

---

## Vahvistettu mallin saatavuus

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` on oletuksena pois päältä ja voidaan ottaa käyttöön ilman uudelleenkäynnistystä. Se koskee pysyviä, yhden näppäimen OpenAI -yhteyksiä ja yhteensopivia yhteyksiä, joissa on todennettavissa olevat ylävirran chat-täydennykset tai vastaukset-päätepiste. Eksplisiittisen HTTP 404:n on tunnistettava tarkka malli, joka lähetetään ylävirtaan. Kaksi riippumatonta pyyntöä 24 tunnin sisällä vahvistaa kyseisen yhteyden, version, päätepisteen ja mallin puuttumisen. Vahvistus vanhenee 30 päivää toisen havainnon jälkeen. Samalla alueella hyväksytty onnistunut vastaus tyhjentää sen, ja tunnistetietojen tai päätepisteiden muutokset antavat päivitetylle yhteydelle uuden version. Anturit voivat silti tarkistaa mallin, eivätkä niiden viat vaikuta vahvistukseen.

Reititys ohittaa vahvistetut kohteet ja voi silti valita toisen yhteyden tai yhdistelmäkohteen. Jos mikään kohde ei ole kelvollinen vahvistetun poissaolon vuoksi, suora chat palauttaa `404 model_not_found`. Vanheneminen ei koskaan toimita asiakasta kohti olevaa `Retry-After`. Katalogin näkyvyys ja tavalliset jäähdytykset hoidetaan erikseen.

<a id="runtime-state--agent-quick-reference"></a>

## Runtime state — agentin pikaopas

> Siirretty sanatarkasti `AGENTS.md` → "Resilience Runtime State" -tilasta (PR #12743), joten agenttiopas pysyy 40 000 kontekstibudjetin alapuolella. Se on tiivistetty, agenttiin päin oleva näkymä yllä olevista osioista; numeroidut kohdat pysyvät täydellisinä viitteinä.

OmniRoute on kolme toisiinsa liittyvää mutta erillistä tilapäisvikamekanismia. Pidä niiden laajuus erillään reitityskäyttäytymisen virheenkorjauksessa. Katso [3-kerroksinen kimmoisuuskaavio](../diagrams/exported/resilience-3layers.svg) (lähde: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) saadaksesi yhdellä silmäyksellä karttaa.

### Palveluntarjoajan katkaisija

**Laajuus** : koko palveluntarjoaja, esim. `glm`, `openai`, `anthropic`.

**Tarkoitus** : lopeta liikenteen lähettäminen palveluntarjoajalle, joka epäonnistuu toistuvasti upstream/service tasolla, jotta yksi epäterveellinen palveluntarjoaja ei hidasta jokaista pyyntöä.

**Toteutus** :

- Ydinluokka: `src/shared/utils/circuitBreaker.ts`
- Chat gate/execution johdotus: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Ajonaikainen tila API: `src/app/api/monitoring/health/route.ts`
- Jaetut kääreet: `open-sse/services/accountFallback.ts`
- Pysyvä tilataulukko: `domain_circuit_breakers`

**osavaltioissa** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: normaali liikenne on sallittua.
- `DEGRADED`: ennakkovaroituskaistan — virheet ylittivät huononemisrajan, mutta eivät vielä katkaisukynnystä; liikenne kulkee edelleen, kojelaudat näyttävät varoituksen. Kelvollinen yhteystesti tai hiljainen ikkuna ilman uutta vikaa palauttaa sen `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` ssä on ikkuna).
- `OPEN`: palveluntarjoaja on väliaikaisesti estetty; soittajat saavat palveluntarjoajan piirin avoimen vastauksen tai yhdistelmäreititys hyppää toiseen kohteeseen.
- `HALF_OPEN`: nollauksen aikakatkaisu on kulunut; salli tutkintapyyntö. Onnistuminen sulkee katkaisijan, epäonnistuminen avaa sen uudelleen.

**Oletukset** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, kulutetaan `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` n kautta `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` in `src/sse/handlers/chatHelpers.ts`). Koko palveluntarjoajan katkaisija toimii `circuitBreakerThreshold` / `circuitBreakerReset` llä:

| Profiili  | hajoaa klo | aukeaa (`circuitBreakerThreshold`) | nollaa (`circuitBreakerReset`) |
| --------- | ---------: | ---------------------------------: | -----------------------------: |
| OAuth     |        `5` |                                `8` |                          `60s` |
| API avain |        `7` |                               `12` |                          `30s` |

`local` profiili (`2` errors / `15s`) on myös `PROVIDER_PROFILES` ssä, mutta sitä ei ole kytketty katkaisijaan: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) hyväksyy vain `oauth` tai `apikey`:n ja `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) palauttaa toisen näistä kahdesta (rekisteröimättömät palveluntarjoajat saavat `apikey`:n).

`PROVIDER_PROFILES` määrittelee myös `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) ja `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, joissa paikalliset arvot ovat inerttejä samasta syystä kuin edellä: nämä tehostavat** maailmanlaajuisen palveluntarjoajan jäähtymisen ikkunaportti** (`PROVIDER_COOLDOWN_ENABLED`, oletuksena pois päältä) — palveluntarjoajan tason merkintä `open-sse/services/providerCooldownTracker.ts` :ssä lasketaan vain jäähdytykseksi `providerFailureWindowMs` sisällä tapahtuneiden `providerFailureThreshold` vikojen jälkeen ja jäähtyy sitten `providerCooldownMs` ssä. Ne ovat NOT live-katkaisijan kynnykset — eivät viritä niitä odottaen katkaisijan käyttäytymistä. Jokainen oletusarvo on ohitettavissa `OMNIROUTE_PROVIDER_BREAKER_*` ja `OMNIROUTE_CIRCUIT_BREAKER_*` env-muuttujilla; ajonaikaisen tarkkuuden viitetaulukko elää `docs/architecture/RESILIENCE_GUIDE.md` ssa.

Vain palveluntarjoajan tason vikatilojen tulee laukaista palveluntarjoajan katkaisija:

```ts
(408, 500, 502, 503, 504);
```

Älä laukea koko palveluntarjoajan katkaisijaa normaaleissa account/key/model virheissä, kuten useimmissa `401`, `403` tai `429` tapauksissa. Ne kuuluvat yleensä yhteyden jäähdytykseen tai mallin lukitukseen. Yleisen API-avaimen tarjoajan `403` pitäisi olla palautettavissa, ellei sitä ole luokiteltu terminaalin provider/account virheeksi.

Katkaisija käyttää laiskaa palautusta, ei taustaajastinta. Kun `OPEN` vanhenee, lukemat, kuten `getStatus()`, `canExecute()` ja `getRetryAfterMs()` päivittävät tilan muotoon `HALF_OPEN`, joten kojelaudat ja yhdistelmäehdokkaiden rakentajat eivät sulje pois vanhentuneita palveluntarjoajia ikuisesti.

### Yhteyden jäähdytys

**Laajuus** : yksi palveluntarjoaja connection/account/key.

**Tarkoitus** : ohita tilapäisesti yksi huono key/account ja salli muiden saman palveluntarjoajan yhteyksien jatkaa pyyntöjen käsittelyä.

**Toteutus** :

- Write/update polku: `src/sse/services/auth.ts::markAccountUnavailable()`
- Tili selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Jäähdytyslaskenta: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Asetukset: `src/lib/resilience/settings.ts`

Tärkeät kentät palveluntarjoajan yhteyksissä:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Tilin valinnan aikana yhteys ohitetaan, kun:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Jäähdytykset ovat myös laiskoja: kun `rateLimitedUntil` on menneisyydessä, yhteys tulee jälleen kelvolliseksi. Onnistuneen käytön yhteydessä `clearAccountError()` tyhjentää `testStatus`, `rateLimitedUntil`, virhekentät ja `backoffLevel`.

Oletusyhteyden jäähtymiskäyttäytyminen:

- OAuth perusjäähdytys: `5s`.
- API-avaimen perusjäähdytys: `3s`.
- API-avain `429` suosii ylävirran uudelleenyritysvihjeitä (`Retry-After`, reset headers tai jäsennettävä nollausteksti), kun niitä on saatavilla.
- Toistuvissa korjattavissa olevissa virheissä käytetään eksponentiaalista perääntymistä:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Ukkosta estävä laumasuoja estää saman liitännän samanaikaiset viat pidentämästä toistuvasti jäähdytysaikaa tai lisäämästä `backoffLevel` kaksinkertaisesti.

Päätetilat eivät ole jäähdytyksiä. `banned`, `expired` (josta tulee terminaali vasta N rajatun uudelleenyrityksen jälkeen `EXPIRED_RETRY_MAX` kautta) ja `credits_exhausted` on tarkoitus pysyä poissa käytöstä, kunnes credentials/settings muuttuu tai operaattori nollaa ne. Älä kirjoita päätetilojen päälle ohimenevällä jäähdytystilalla.

### Mallin lukitus

**Laajuus** : palveluntarjoajan + -yhteys + malli.

**Tarkoitus** : vältä koko yhteyden poistamista käytöstä, kun vain yksi malli ei ole käytettävissä tai sille on rajoitettu kiintiö.

Esimerkkejä:

- Mallikohtaisten kiintiöiden tarjoajat palauttavat `429`.
- Paikalliset toimittajat palauttavat `404` yhdestä puuttuvasta mallista.
- Palveluntarjoajakohtaiset mode/model -lupavirheet, kuten valitut Grok tilat.

Mallin lukitus toimii `open-sse/services/accountFallback.ts` ja antaa saman yhteyden edelleen palvella muita malleja.

### Virheenkorjausopas

- Jos kaikki palveluntarjoajan avaimet ohitetaan, tarkista sekä palveluntarjoajan katkaisijan tila että kunkin yhteyden `rateLimitedUntil`/`testStatus`.
- Jos palveluntarjoaja näyttää pysyvästi poissuljetulta nollausikkunan jälkeen, tarkista, lukeeko koodi raakaa `state` `getStatus()`/`canExecute()` n sijaan.
- Jos yksi palveluntarjoajan avain epäonnistuu, mutta muiden pitäisi toimia, suosittele yhteyden jäähdyttämistä palveluntarjoajan katkaisijan sijaan.
- Jos vain yksi malli epäonnistuu, mieluummin mallin lukitus kuin yhteyden jäähdytys.
- Jos tilan pitäisi palautua itsestään, sillä pitäisi olla tuleva timestamp/reset aikakatkaisu ja lukupolku, joka päivittää vanhentuneen tilan. Pysyvät tilat edellyttävät manuaalisia tunnistetietojen tai asetusten muutoksia.

---

## TLS-sormenjälkitys ja stealth

Tarjoajakohtainen stealth (JA3/JA4, CCH, obfuskointi) on dokumentoitu erikseen — katso `docs/security/STEALTH_GUIDE.md` (git; ei käännetä kansioon `/docs`).

---

## Vikasietoisuuden testaus (vaihe 8 · lohko C)

Vikasietoisuuslogiikan yksikkötestien lisäksi kolme testiä rasittavat ajonaikaista ympäristöä todellisissa stressi-/vikaolosuhteissa (kaikki integration-/nightly-testejä — mikään niistä ei estä PR:ien yhdistämistä):

| Testi       | Mitä                                                                                                                                                                                                                                   | Ajo                                    |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| Chaos       | Vale-upstream-solmu aiheuttaa todellista viivettä/reset/timeout/503-virheitä; varmistaa, että katkaisija (circuit breaker) avautuu ja palautuu sekä että `checkFallbackError` luokittelee 503-virheen palautettavaksi varatoiminnoksi. | `RUN_CHAOS_INT=1 npm run test:chaos`   |
| Heap-growth | ~500 streamia `createSSEStream`-kutsua kohden `--expose-gc`-lipun alla; epäonnistuu, jos keko kasvaa yli asetetun rajan (OOM-suojaus #3069).                                                                                           | `npm run test:heap`                    |
| k6 soak     | Jatkuva kuormitus kohdetta `/api/monitoring/health` vastaan; p95-/virhekynnykset.                                                                                                                                                      | `k6 run tests/load/k6-soak.js` (yöajo) |

Orkestroinnista vastaa `.github/workflows/nightly-resilience.yml` (cron + dispatch). Oletusarvoisessa `test:integration`-ajossa chaos- ja heap-testit ohittavat itsensä (ilman `RUN_CHAOS_INT`-muuttujaa tai `--expose-gc`-lippua).

---

## Katso myös

- [Arkkitehtuuriopas](./ARCHITECTURE.md) — Järjestelmän arkkitehtuuri ja sisäinen toiminta
- [Käyttöopas](../guides/USER_GUIDE.md) — Tarjoajat, yhdistelmät, CLI-integraatio
- [Auto-Combo-moottori](../routing/AUTO-COMBO.md) — 16 tekijän pisteytys, tilapaketit
