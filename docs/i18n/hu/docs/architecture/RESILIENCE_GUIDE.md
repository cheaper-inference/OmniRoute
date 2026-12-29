# Resilience Guide (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

Az OmniRoute három különálló, de egymással összefüggő reziliencia-mechanizmussal rendelkezik. Mindegyiknek eltérő hatóköre és célja van. Az útválasztási viselkedés hibakeresésekor tartsa őket külön.

![3 rétegű reziliencia-modell](../diagrams/exported/resilience-3layers.svg)

> Forrás: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

> **A környezeti változók és a vezérlőpult prioritása a reziliencia kapcsolóinál.** A környezetből inicializált, bekapcsolást igénylő
> reziliencia-kapcsolók — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`,
> `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`,
> `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` —
> csak az _alapértelmezést_ (`DEFAULT_RESILIENCE_SETTINGS`,
> `src/lib/resilience/settings.ts`) biztosítják. A
> `resilienceSettings` értékben mentett logikai érték (Vezérlőpult →
> **Beállítások → Reziliencia** / `PATCH /api/resilience`, a
> `key_value` értékben tárolva) elsőbbséget élvez a környezeti változó értékével
> szemben: a normalizálás (`toBoolean`,
> `src/lib/resilience/settings/normalize.ts`) megtartja a mentett logikai
> értéket, ha az létezik. Ezért ha egy ilyen környezeti változót `true` értékre
> állít egy olyan telepítésen, ahol a vezérlőpult már `false` értéket mentett,
> az nem változtat semmin — inkább kapcsolja át a kapcsolót a
> **Beállítások → Reziliencia** oldalon (vagy törölje a mentett mezőt).

## 1. Szolgáltató áramköri megszakító

**Hatály:** teljes szolgáltató (pl. `glm`, `openai`, `anthropic`).

**Cél:** ne küldjön forgalmat olyan szolgáltatónak, amely ismételten meghibásodik a upstream/service szinten.

**Végrehajtás:**

- Alaposztály: `src/shared/utils/circuitBreaker.ts`
- Bekötés: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- API állapot: `GET /api/monitoring/health`
- API visszaállítása: `POST /api/resilience/reset`
- Burkolatok: `open-sse/services/accountFallback.ts`
- DB táblázat: `domain_circuit_breakers`

**Államok:**

- `CLOSED` — normál forgalom engedélyezett
- `DEGRADED` — forgalom továbbra is engedélyezett, de a megnövekedett szolgáltatói hibákat nyomon követik; elegendő siker esetén, érvényes kapcsolódási teszt esetén vagy az utolsó hibatípus leghosszabb `OPEN` tartása után (annak `cooldownByKind` értéke, különben `resetTimeout`, × `maxBackoffMultiplier`, legalább egy lehűlés) új hiba nélkül tér vissza `CLOSED`
- `OPEN` — szolgáltató ideiglenesen blokkolva; a kombinált útválasztás kihagyja
- `HALF_OPEN` — reset timeout letelt; szonda kérése engedélyezett

**Konfigurálható alapértékek (`open-sse/config/constants.ts`, megjelenítve a Dashboard → Beállítások → Resilience menüpontjában):**

| Osztály   | Lefokozott at | Nyitás:   | Időkorlát visszaállítása |
| --------- | ------------- | --------- | ------------------------ |
| OAuth     | 5 kudarc      | 8 kudarc  | 60-as évek               |
| API-kulcs | 7 kudarc      | 12 kudarc | 30-as évek               |

`degradationThreshold` szabályozza, hogy a szolgáltató mikor lép be `DEGRADED`; `failureThreshold` vezérli, mikor nyílik meg és mikor kerül kihagyásra. `PROVIDER_PROFILES.local` (2 hiba / 15s) a `open-sse/config/constants.ts` but-ban van definiálva** még nincs bekötve** : `getProviderCategory()` csak `oauth` vagy `apikey` értéket ad vissza, így a helyi szolgáltatók a OAuth vagy API-kulcs profilt használják.

**Utazási kódok:** csak szolgáltatói szintű állapotok `[408, 500, 502, 503, 504]`. Fiókszintű hibák esetén végezzen NOT -kioldást (a legtöbb 401/403/429 — a cooldownhoz vagy a lockouthoz tartozik).

**Lusta felépülés:** amikor `OPEN` lejár, `getStatus()`, `canExecute()`, `getRetryAfterMs()` állapot frissítése `HALF_OPEN` értékre. Ugyanez a kiolvasás (és a következő hiba) egy elavult `DEGRADED` visszabont `CLOSED`-re. Nincs szükség háttéridőzítőre.

---

### Feliratkozás globális szolgáltatói lehűtés (ablakkapu)

Egy negyedik,** feliratkozás** réteg (`PROVIDER_COOLDOWN_ENABLED`, alapértelmezett** le** ) megőrzi a keresztkérések memóriáját a meghibásodott szolgáltatókról `open-sse/services/providerCooldownTracker.ts` ben, amelyet a kombinált célfeloldás kezel, így az egymást követő kombinált kérések leállítják az éppen meghibásodott szolgáltatók újraindulását. A szolgáltatói szintű bejegyzések tiszteletben tartják a `PROVIDER_PROFILES` ablakkaput:

| Profil    | utáni utazások (`providerFailureThreshold`) | belül (`providerFailureWindowMs`) | hűti a (`providerCooldownMs`) |
| --------- | ------------------------------------------: | --------------------------------: | ----------------------------: |
| OAuth     |                                        `10` |                           `15min` |                        `5min` |
| API kulcs |                                        `15` |                           `30min` |                       `10min` |

A küszöb alatt van a szolgáltató** nem** hűtésnek tekinthető; a siker kitisztítja az ablakot. A kapcsolatszintű bejegyzések (`provider:connectionId`) ehelyett megtartják az exponenciális `minRetryCooldownMs → maxRetryCooldownMs` visszalépést. Felülbírálások: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Regressziós őr: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Csatlakozás Lehűlés

**Hatály:** egyetlen szolgáltató connection/account/key.

**Cél:** kihagy egy rossz kulcsot, miközben ugyanannak a szolgáltatónak a többi kapcsolata továbbra is kiszolgál.

**Végrehajtás:**

- Megjelölés nem elérhető: `src/sse/services/auth.ts::markAccountUnavailable()`
- Kiválasztás: `getProviderCredentials*` ugyanabban a fájlban
- Lehűlési számítás: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Beállítások: `src/lib/resilience/settings.ts`

**Mezők csatlakozásonként:**

- `rateLimitedUntil` — időbélyeg a cooldown lejártáig
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — exponenciális backoff számláló

**Alapértelmezett lehűtések:**

- OAuth alap: 5s
- API-kulcs alap: 3s
- 429-es API-kulcs: az upstream `Retry-After`/reset headers/parseable reset szöveget részesíti előnyben
- Visszalépés: `baseCooldownMs * 2 ** failureIndex`

**Szolgáltatónkénti újrapróbálkozási késleltetés.** A szolgáltató részletes oldalán található a** Próbálja újra késleltetés** válasszon (Automatikus, 15 mp-től 1 óráig). Megmenti `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, `PATCH /api/resilience` n keresztül). Ha egy sebességkorlátozási hiba nem tartalmaz felfelé irányuló újrapróbálkozási utalást, ez az érték helyettesíti a szolgáltató skálázott visszalépését, és visszaállítja `backoffLevel` 0-ra (`open-sse/services/rotationConfig.ts::overrideFor`). A sebességkorlátozott hiba elsőbbsége, először a legmagasabb: upstream újrapróbálkozási tipp, majd kapcsolatonkénti `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, majd szolgáltatónkénti újrapróbálkozási késleltetés, majd env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, majd a skálázott visszalépés. Automatikusan eltávolítja a mezőt. Csak a sebességkorlát okát érinti, a végállapotokat soha.

**Belső `Retry-After` mennyezet szolgáltatónként.** Egy opcionális `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (egész szám, 1–2592000, `PATCH /api/resilience`, alapértelmezés szerint üres) határolja a NEW belső várakozást, amely az upstream `Retry-After` fejlécből származik: a connection/model cooldown `checkFallbackError()`-ben, a belső várakozás, amelyet a streamelési és a nem adatfolyam-hibaút olvas (`internalRetryAfterMs`), a forgatás és a cooldown Codex. Az effektív profilba `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`) formában oldódik fel. Szabályok:

- Csak a beállítás mentése után létrehozott várakozások vannak korlátozva; a már tárolt cooldownok az eredeti időpontjukban járnak le.
- A mennyezeti készletnél `Retry-After` szigorúan olvasható: pozitív egész másodperc vagy jövőbeli HTTP dátum. `60junk`, `-1`, `0`, `1.5` és a lejárt dátumok el lesznek vetve, és az érvényes `X-RateLimit-Reset` továbbra is az eredeti időtartammal marad érvényben (soha nincs korlátozva).
- Az explicit szabályhűtés, a napi (TPD), a heti és a munkamenet-kvóta útvonalak, a body/`RetryInfo` tippek és a szintetikus átjáró újrafogalmazás megtartják a saját határidőket.
- A klienseknek visszaküldött `Retry-After` értékét ez a beállítás nem korlátozza, akár értékkel, akár anélkül, streamelési és nem streamelési hibák esetén egyaránt: úgy marad, ahogyan az upstream küldte, csak `CLIENT_RETRY_AFTER_MAX_SECONDS` függvényében.
- Az értéktelen szolgáltató pontosan megtartja a korábbi viselkedést. Nincs funkciójelző.

**Mennydörgés elleni csordaőr:** megakadályozza az egyidejű hibákat a túlzott lehűlés vagy `backoffLevel` kétszeres növelése miatt.

**A párhuzamossági limit 429-esek nem másznak fel a visszalépési létrán.** Az a `429`, amelynek törzse egyidejűségi korlátot jelent ("túl sok egyidejű kérés", "egyidejűségi korlát", "párhuzamos kéréskorlát", GLM `并发数过高`), azt jelenti, hogy a fiók egészséges, de foglalt. `checkFallbackError()` visszaadja `concurrency_limited` okot: most váltson át a következő kapcsolatra, hűtse le ezt a fix `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) vagy az upstream újrapróbálkozási tipphez, ne változtassa meg `backoffLevel`, és állítsa be `skipProviderBreaker`. Az explicit kvótatörzs továbbra is nyer, így a kvótamintának is megfelelő törzs kvóta-ítélet marad. Észlelés: `looksLikeConcurrencyLimit()` in `src/shared/utils/classify429.ts`; ítélet: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (a megszakító `FailureKind`) változatlan, és továbbra is `rate_limit` olvas ezeknél a testeknél.

**Az adatfolyam-tartalom standjai nem hűtik le a fiókot.** Amikor a tartalomleállás-figyelő (`open-sse/utils/streamHandler.ts`) felad egy olyan adatfolyamot, amely időben nem küldött modellkimenetet, `markAccountUnavailable()` rögzíti a hibát a kapcsolaton, de nem állít be cooldownt: a leállás ehhez a kéréshez tartozik, leggyakrabban egy hosszú okoskodási kör, még kimenet nélkül. Az operátorok `resilienceSettings.streamStallCooldown.enabled` vel (alapértelmezett `false`) visszairatkozhatnak.

**Feliratkozási késleltetési jel `p2c` fiók kiválasztásához.** Minden egyes elküldött kísérlet rögzíti az első bájtig eltelt időt és az eredményt kapcsolatonként (és kapcsolatonként + modellenként) egy memórián belüli gördülő ablakban: az utolsó 20 mintát 15 percen belül (`open-sse/services/connectionLatencyTracker.ts`, `safeLogEvents()` ből rögzítve `src/sse/handlers/chatHelpers.ts`-ben). Ha `resilienceSettings.p2cLatency.weight` `0` felett van (0-20 tartomány, alapértelmezett `0` = ki), `compareP2CConnections()` `src/sse/services/auth.ts` -ban `weight` pontot ad a pár minden jelöltjéhez. Ennek a fele a késleltetésből a gyorsabb jelölthez viszonyított arányból származik (a kétszer olyan lassú, ami a teljes felét veszi igénybe), a fele pedig a gördülő hibaarányból származik. A kifejezés csak akkor érvényes, ha mindkét jelöltnek legalább 3 mintája van, így az új fiókok nem kapnak szankciót, és a felső határ a kvótazárolt és kvóta-kimerült büntetés alatt marad. Ez a szabály azt jelenti, hogy a lassú számla folyamatosan nyer döntetlent egy olyan ellen, amelyet még soha nem próbáltak ki, így a még nem próbált fiók soha nem kapja meg az első mintákat. `p2cLatency.oneSidedFloorMs` (tartomány 0-600000, alapértelmezett `0` = off) egyoldalú összehasonlítást választ: ha csak egy jelöltnek 3 mintája van, akkor késleltetési büntetést von maga után, ha átlagos TTFB értéke a padló felett van, a padlóhoz mérve (a padló kétszerese a teljes felét), plusz a hibaarány fele. A ki nem próbált jelöltet soha nem büntetik meg. Nem ad hozzá saját áramkört: a meghibásodott fiókokat továbbra is a cooldown, a lockout és a breaker réteg kezeli. Állítsa be `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` vagy `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` segítségével az egyoldali padló hozzáadásához.

**Az érvelési keretek újraindítják a tartalomleállási költségkeretet.** Egy érvelési modell percekig képes gondolkodni az első látható tokenje előtt: Claude olyan `thinking_delta` -kereteket sugároz, amelyek gondolkodó szövege üres lehet, a Válaszok API pedig egyik érvelési elemet a másik után streameli. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) felismeri ezeket a kereteket, és a watchdog újraindítja a költségvetését mindegyiknél a kör megszakítása helyett. Még mindig nem modellkimenet, így a csak érveléssel végződő fordulat továbbra is üresként jelenik meg, az érvelést leállító és csak szívveréseket küldő fordulat pedig továbbra is leállítja az őrzőkutyát.

Kiro bináris `reasoningContentEvent` keretei nem üres aláírással megőrzik ezt az érvelési tevékenységet a végrehajtón keresztül üres `reasoning_content` deltaként. Az aláírást nem továbbítják. A metaadatok, a hiányos keretek és az üres aláírások nem indítják újra a tartalmi költségvetést; a független aktív adatfolyam időtúllépése és az ügyfél törlése továbbra is érvényes (`open-sse/executors/kiro/reasoning.ts`).

**Végállapotok (NOT lehűlés):**

- `banned` — a tiltott kulcsszó / fióktiltás észlelése által beállított (lásd [BAN_DETECTION](../security/BAN_DETECTION.md) ). Az upstream kérésenkénti elutasítások (`request_rejected`, pl. Anthropic OAuth 403 "Kérés nem engedélyezett") soha nem állítják be: kapcsolatonként és modellenként számolják, és kivonják a modellt a forgásból `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 óra) növekvő lehűtésével, vagy lehűtik a kapcsolatot, ha nem ismert modell — `open-sse/services/requestRejectedStreak.ts`
- `expired` (áttérés a terminálra korlátos újrapróbálkozások után — `EXPIRED_RETRY_MAX = 3` exponenciális visszalépéssel — így a tranziens OAuth hibák öngyógyulhatnak, mielőtt a fiók véglegesen deaktiválásra kerül)
- `credits_exhausted`

Ezek mindaddig megmaradnak, amíg a hitelesítési adatok meg nem változnak, vagy egy operátor vissza nem állítja őket. Ne írja felül a terminálállapotokat tranziens lehűlési állapottal.

**Lusta felépülés:** amikor `rateLimitedUntil` elmúlt, a kapcsolat ismét alkalmassá válik. Sikeres használat esetén `clearAccountError()` törli az összes hibamezőt.

### Csatlakozásonkénti hűtés letiltása (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` minden tranziens hiba esetén irányítható kapcsolatot tart fenn. A hiba továbbra is rögzítve van (`lastError`, `errorCode`), de:

- A tartós hűtés soha nem ragad meg: `buildMergedConnectionUpdate()` `src/lib/db/providers.ts` -ben egy jövőbeli `rateLimitedUntil`, egy tranziens `testStatus` (`unavailable` / `rate_limited`) és `backoffLevel` `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`) keresztül dob, attól függően, hogy melyik író hozta létre őket; `setConnectionRateLimitUntil()` egy nem művelet;
- a zászló engedélyezése törli azt, ami már megmaradt, és `clearCoolingForOptedOutConnections()` indításkor átsöpri az ilyen sorokat;
- modellzárak (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex gyermek (codex/spark) lehűtések, a kapcsolati hatókörű megszakító, a kombinált kapcsolatonkénti cooldown tracker, a fiók szemafor blokkja és a sebességkorlát kezelő felfelé irányuló szüneteltetései mind `isConnectionCoolingDisabled()`, ( 2 `src/lib/db/providers/rateLimit.ts` olvasási) olvasást.

A terminálállapotok (`banned`, `expired`, `credits_exhausted`, `deactivated`) továbbra is megszakítják a kapcsolatot, és a Claude "block extra usage" költésvédő (`lastErrorSource: "extra_usage"`) is, ami hűtés helyett operátori szabályzat. A szolgáltató egészére kiterjedő mechanizmusok (szolgáltatói megszakító, szolgáltatói lehűlési ablak) nincsenek hatással.

### Claude OAuth használati fal: alacsonyabb prioritású sáv + munkamenet-korlát visszaállítása

**Hatály:** egy Claude előfizetéses (OAuth) kapcsolat. Mindkét tulajdonság az** csatlakozásonkénti feliratkozás** (A kapcsolat → Claude szakaszának szerkesztése → `lowPriorityMode` / `autoLimitReset` in `providerSpecificData`, mindkettő alapértelmezés szerint ki van kapcsolva) és tükrözze Claude Code `/low-priority` és `/limit-reset` parancsait (a vezetékes szerződés Claude 2.1.263 kódból lett rögzítve).

**Végrehajtás:**

- Állapotgép + válaszbesorolás: `open-sse/services/claudeLowPriority.ts`
- status/claim kliens visszaállítása: `open-sse/services/claudeLimitReset.ts`
- Végrehajtó horog (fejléc-injektálás + ugyanazon fiók újrapróbálkozása): `open-sse/executors/base.ts::execute()`
- Jelentkezési tartósság: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Trigger:** az 5 órás használati fal — a `429`, amelynek fejlécében `anthropic-ratelimit-unified-status: rejected`, és ha a fiók jogosult, `anthropic-ratelimit-unified-slow-offer: treatment`. Semmit sem küldenek az első fal elé 429; az egységes fejlécek nélküli 429-es sorozat a normál lehűlési útvonalon megy keresztül.

**Alacsonyabb prioritású sáv** (`lowPriorityMode`):

- A 429-es falon a végrehajtó elfogadja az ajánlatot és azonnal újra próbálkozik** azonos** számla a `anthropic-usage-limit: slow`; a sáv a bejelentett `anthropic-ratelimit-unified-reset` (+ 60s grace) aktív marad, és ebben az ablakban minden kérés tartalmazza a fejlécet. Az elfogott 429 soha nem éri el `handleChatCore`, tehát a kapcsolat igen** nem** hűtőbe helyezzük, és nem forgatjuk el.
- `anthropic-ratelimit-unified-slow-status` a későbbi válaszoknál: `active` / `not_needed` tartsa a sávot; `slot_busy` (429) vagy `529` várja meg a szerver `anthropic-ratelimit-unified-slow-retry-after` (alapértelmezett 20 mp, rögzítés — s, ± 30% jitter), és próbálkozzon újra, `anthropic-ratelimit-unified-slow-max-wait` határa (alapértelmezett 20 perc, rögzítés 1 perc – 6 óra). A várakozást ráadásul korlátozza a kérés saját felfelé irányuló indítási időkorlátja (`resolveFetchStartTimeout`, alapértelmezés szerint 10 perc) mínusz 5 másodperces határértéke: e korlát nélkül a 20 perces alapértelmezett maximális várakozási idő túlélné a kérést, és az alvás a várakozás közepén megszakadna, és egy `TimeoutError` jelenik meg a `max_wait` end- + helyett.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, egy 5 órás ablakborítás vagy `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (ami minden állapot esetén `extra_usage` -ként végződik, mivel a fizetett túllépés most már a falat takarja) fejezze be a sávot; a válasz ezután a normál lehűlési útvonalra áramlik. `budget_exhausted` a bejelentett költségkeret-visszaállításig (≤ 8 nap) emlékszik rá.
- A falellenőrzés a végrehajtó saját, 400 vezérelt kísérleten belüli újrapróbálkozása után fut (kontextusszerkesztés, thinking/effort bilincsek, param auto-learn), így a 429-es falat, amely csak az egyik újrapróbálkozásra kerül felszínre, továbbra is elfogja, ahelyett, hogy elérné a lehűlési útvonalat.
- Az állapot kapcsolatonként a memóriában van (az újraindítás egy plusz falba 429 kerül az újrafogadásért).

**Munkamenet-korlát visszaállítása** (`autoLimitReset`, a sáv előtt próbáltam, amikor mindkettő bekapcsolt):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` blokk; amikor `arm: "reset"` és `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` `{ "program": "juniper_tide" }` -vel ( `providerSpecificData.organizationUUID` szervezet UUID, bootstrap tartalék).
- `result: reset|not_limited` → a kérést teljes sebességgel újrapróbálják (nincs lassú fejléc). `already_used` / `not_offered` memoise `next_available_at` (alapértelmezett egy hét); minden hiba 15 percet vesz igénybe. Az alaphelyzetbe állítás hetente egyszer történik, és még mindig beleszámít a heti limitbe.

Regressziós védők: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### A banki alaphelyzetbe állítások automatikus alkalmazása

**Hatály:** Codex és Claude előfizetéses (OAuth) kapcsolatok.** Feliratkozás** : a `bankedResetAutoApply` beállítás ki van kapcsolva, és alapértelmezés szerint `dry-run` módban van (beállítások → AI → banki alaphelyzetbe állítások automatikus alkalmazása).

**Cél:** a banki visszaállításokat önmagukban költik el, amikor egy számla használati falhoz ér, ahelyett, hogy megvárnák, amíg a kezelő megnyomja a „Beváltás” gombot a Szolgáltatói limitek oldalon.

| Hiteltípus (`creditTypes`) | Ami meg van váltva                                  | Ahol fut                                                                           |
| -------------------------- | --------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `codexCredits`             | Codex reset credits                                 | háttérmunka, 60 másodpercenként                                                    |
| `claudeCredits`            | Claude banki támogatások (`GRANT` kreditek)         | háttérmunka, 60 másodpercenként                                                    |
| `claudeSessionReset`       | Claude heti munkamenet-korlát visszaállítása (fent) | kérési útvonalat, ugyanazon a házirenden keresztül, mint a fiókonkénti kapcsolónál |

**Végrehajtás:**

- Tiszta döntés (egy szabálykészlet mindkét útra): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Háttérmunka: `src/lib/services/bankedResetAutoApply.ts` ( `src/instrumentation-node.ts`-ben kezdődött)
- Claude kérelem-útvonal kapu: `src/lib/usage/claudeSessionResetPolicy.ts`, `setClaudeLimitResetPolicy()` keresztül regisztrálva a `open-sse/services/claudeLimitReset.ts`
- Előzmények, sapkák és webhook: `src/lib/usage/bankedResetAudit.ts`
- Előzmények API: `GET /api/settings/banked-reset-auto/history?limit=50` (menedzsment hitelesítés)

**Határozati sorrend** (az első hibás szabály a rögzített ok):

1. Jellemzők kikapcsolása, hiteltípus kikapcsolása vagy számla hatókörén kívül (`accountScope` `all` / `selected` plusz a számlánkénti `connections` térkép).
2. Az opcionális UTC ütemezésen kívül (`startHourUtc` > `endHourUtc` átlépi az éjfélt).
3. Korlátok az elmúlt 24 órában: `maxPerAccountPerDay` (1), `maxPerDay` (3) és `minSpacingMinutes` (30) bármely két beváltás között.
4. Trigger: befalazott `session` vagy `weekly` ablak (olvasható `getQuotaWindowStatus().reachedThreshold`-ből, nem `isAccountQuotaExhausted()`, amely csak egy számlát jelent minden eltöltött ablakkal), vagy egy `expiringCreditHours` (24)-en belül lejáró jóváírás egy olyan számlán, amely legalább `expiringCreditMinUsedPercent` (50) használt.
5. Természetes visszaállítású védő: kihagyja, ha a falazott 5 órás ablak `sessionResetGuardMinutes` (90), vagy a falazott heti ablak `weeklyResetGuardHours` (12) belül áll vissza.
6. Heti alsó szint: hagyja ki az 5 órás visszaállítást, ha a heti hátralévő idő `weeklyFloorPercent` (10) alatt van.
7. `last-resort` mód: kihagyja, miközben ugyanazon szolgáltató egy másik hatókörébe tartozó fiókban legalább `poolHeadroomPercent` (10) maradt mindkét ablakban. A lejáró hitel kiváltója ezt megkerüli.
8. `dry-run` egy sort rögzít, és semmit sem vált be; `last-resort` és `eager` beváltani.

A hiányzó kvótaadatok soha nem nyitják meg a beváltást: az ismeretlen visszaállítási idő vagy a heti használat kimarad.

**Claude munkamenet visszaállítása:** Ha a funkció ki van kapcsolva, vagy `claudeSessionReset` ki van kapcsolva, a fiókonkénti `autoLimitReset` kapcsoló pontosan úgy dönt, mint korábban. Ha mindkettő be van kapcsolva, a funkció lecseréli a fiókonkénti kapcsolót: egy hatókörbe tartozó fiók csak akkor igényelhet követelést, ha a házirend lehetővé teszi, és `dry-run` módban nem történik követelés.

**Biztonság:** a munka legfeljebb egy kreditet vált be jelölőnégyzetenként, dönt a kreditek listázása előtt (az átugrott fiók soha nem szerepel a listán), használja `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` idempotencia kulcsokat, és a sikertelen listázás vagy beváltás után 1 órára visszatartja a számlát. Minden visszaváltás, kudarc és szárazonfutási döntés `audit_log` -be íródik (`action: "bankedReset.redeem"`, nincs token vagy hitelazonosító); a sapkákat ezekből a sorokból számolják, így túlélik az újraindítást. A sikeres visszaváltások a `provider.reset_redeemed` webhookot is aktiválják.

Regressziós védők: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Munkamenet-affinitás (#7274)

**Hatály:** egy kliens munkamenet (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` fejléc) rögzítve egy kapcsolathoz,** bármilyen** szolgáltató.

**Cél:** többfordulós ügynököt (Claude kód, segítő, egyéni ügynökök) tartson ugyanazon a fiókon a kérések között, csökkentve a fiókok közötti kontextusvesztést és az ismétlődő hidegindítási 429-eket a fiókonkénti munkamenet állapotú szolgáltatóknál.

**Végrehajtás:**

- TTL felbontás: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Új tűk: `fill-first`, `priority` és `cost-optimized` új munkamenetet rögzít az első jogosult fiókhoz prioritási sorrendben (a fiókok átugrása a párhuzamossági korlátnál), így az alacsonyabb prioritások csak feladatátvételre vonatkoznak. A többi fiókstratégia a legutóbb használt fiókhoz (`startsNewSessionsOnLru()`) rögzíti.
- Fejléc kinyerése (általános, bármilyen szolgáltató): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Megtartott tűs asztal: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Beállítás: `sessionAffinityTtlMs` (globális TTL ms-ben, `0` letilt) — `src/lib/db/settings.ts`. Átnevezték a csak Codex által használható `codexSessionAffinityTtlMs` ről `124_generic_session_affinity_ttl.sql` áttelepítéssel, amely minden korábban beállított Codex TTL átvesz új alapértelmezettként.

#7274 előtt `resolveSessionAffinityTtlMs()` `codex` kivételével minden szolgáltatónál `0` -hez kapcsolódott, így a TTL beállításnak (és a munkamenet fejléceinek) sehol máshol nem volt hatása, annak ellenére, hogy a rögzítési mechanizmus és a fejléc kivonása már szolgáltató-agnosztikus volt. A javítás eltávolította ezt a korai visszatérést; a TTL mostantól egységesen vonatkozik minden szolgáltatóra, miután globálisan `0` fölé van állítva.

A három munkamenet-affinitás fejlécet soha nem továbbítják az upstream — végrehajtóknak, ahelyett, hogy az ügyfélfejléceket továbbítanák, hanem a semmiből építik fel saját upstream fejléceiket, így ez csak belső korrelációs azonosító marad.

### Feladatátvétel visszavont hitelesítés után (`revokedCredentialFailover`)

**Hatály:** egy ügyfélkérelem (a kombinált kérés minden célpontja megosztja azt). Feliratkozás; az absent vagy `any-account` megtartja az alapértelmezett feladatátvételt.

**Cél:** Ha egy fiók 401-es visszavonási osztályú (`token_invalidated`, `token_revoked`, elutasított frissítési token, deaktivált fiók) válaszol, az alapértelmezett útválasztó újrajátssza a kérést a következő fiókban. OAuth ülések esetében, amelyek egy felsőbb munkaterületen osztoznak (például több ChatGPT Business/Team -ülésen), ez visszajátssza azt a beszélgetést, amely a visszavont ülésen kezdődött, ugyanazon munkaterület testvérülésén. Azok a kezelők, akik inkább a 401-et szeretnék előtérbe helyezni, korlátozhatják vagy kikapcsolhatják ezt a feladatátvételt.

- Beállítás: `revokedCredentialFailover: { mode, providers }` — `mode` értéke `any-account` (alapértelmezett), `other-workspace` (ugyanolyan `providerSpecificData.workspaceId` rendelkező fiókok átugrása, a Codex értéket `chatgpt-account-id` küldi el) vagy `none` (nincs más fiókja a szolgáltatónak, az ügyfél a 401-et kapja). `providers` felülírja `mode` szolgáltatói azonosítónként. Séma: `src/shared/validation/settingsSchemas.ts`; felbontás: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Végrehajtás: `src/sse/handlers/chat/revokedCredentialFailover.ts` (osztályozó és kérelem-hatókörű védelem), bekötve `handleSingleModelChat` be `src/sse/handlers/chat.ts` ben. Egy kombinált célpontra, amelyet az őr blokkol, helyileg `revoked_credential_failover_blocked` vel, egy kérelem-hatókörű kóddal válaszolnak, így a soha nem tárcsázott fiók nem hűl le.
- Csak a kérés közbeni feladatátvétel változik. A visszavont fiókot továbbra is `markAccountUnavailable` és a frissítési útvonal jelöli, mint korábban, és a későbbi kéréseket a rendszer a szokásos módon irányítja. A munkaterület-azonosítóval nem rendelkező fiókokat soha nem kezeljük megosztóként; használja `none` ha az túl megengedő.

Regressziós őr: `tests/unit/revoked-credential-failover.test.ts`.

### Exkluzív menedzselt munkamenet-kapcsolat bérleti szerződések

**Hatály:** egy aktív felügyelt HTTP client/session rendelkezik egy jogosult OmniRoute kapcsolattal.

**Cél:** tartós, kizárólagos kapcsolati tulajdonjogot biztosít azon ügyfelek számára, akiknek kemény útválasztási kerítésre van szükségük a kérések között. Ez eltér a munkamenet-affinitástól, amely egy lágy folytonossági preferencia: a kizárólagos bérlet életciklus-állapota megmarad SQLite ban, kikényszeríti a globális aktív tulajdonos és az aktív kapcsolat egyediségét, és elutasítja az elavult generálást a szolgáltató elküldése előtt.

A funkció a API kulcsonkénti engedélyezés. A felügyelt kulcsnak rendelkeznie kell a `lease:exclusive` hatókörrel és egy kifejezett, nem üres `allowedConnections` listával. Bármely HTTP ügyfél használhatja az életciklus-végpontot; nincs szükség kliensnévre, felhasználói ügynökre, szolgáltatóra, OAuth metódusra vagy modellre. A lízing egy kapcsolatot birtokol, nem egy modellt, így a modellmódosítás megtartja a kötést, miközben a kapcsolat általában jogosult marad. A normál modell-, kvóta-, állapot-, leállási és engedélyezési szabályok továbbra is mérvadóak maradnak, és ugyanazt a generációt átállíthatják egy másik ingyenes, jogosult kapcsolatra.

Az életciklus `POST /api/v1/session-leases` JSON műveletekkel `acquire`, `renew` és `release`. A felügyelt következtetési kérések az átlátszatlan `X-OmniRoute-Lease-Owner` értéket és a pontos `X-OmniRoute-Lease-Generation` mutatják be. A tulajdonos `vlo_` majd 43 base64url karaktert használ; csak SHA-256 hash-je van tárolva. Minden végső feladási kerítés köti a hitelesített API kulcsot ID és az aktív kapcsolatot ID. A bérleti vezérlőfejlécek eltávolításra kerülnek a naplókból, a megőrzött kérések pillanatképeiből és az upstream végrehajtó fejlécekből.

Ha a közönséges útválasztásnak vannak alkalmas felügyelt jelöltjei, de minden szabad jelöltet külföldi aktív bérlet foglal el, OmniRoute HTTP `429` értéket, a bérleti kapacitás elérhetetlen kódját, a kapacitásra váró állapotot és a legkorábbi releváns lejáratból származó korlátos `Retry-After` értéket adja vissza. A közönséges üres jogosultság nem bérleti vita, és megtartja a meglévő útválasztási hiba szemantikáját.

A kapcsolódó mechanizmusok továbbra is különállóak:

- OAuth munkamenet-foglaltság OAuth fiókok folyamat-helyi lágy elosztása.
- A fiókszemaforok adják a kérés-egyidejűségi engedélyeket, és a kérés befejezésekor véget érnek.
- Az exkluzív menedzselt munkamenet-bérletek tartós életciklus-tulajdont jelentenek egy generációs kerítéssel.

---

## 3. Modellzárás

**Hatály:** szolgáltató + kapcsolat + modell tripla.

**Kulcs hatóköre állapot szerint:** a hibaállapot dönti el, hogy a zárolás melyik kulcsra ír (`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — kvóta vagy jogosultsági jel — zárolja a** kvótacsalád** : Codex esetén a teljes `codex` / `spark` hatókör (a kapcsolat minden `gpt-5*` modellje), más szolgáltatóknál `getQuotaScopedModelForProvider()`.
- `404` zárolja a csupasz modellt (`getModelLockKey()` szűkíti `not_found`).
- Bármilyen egyéb állapot — `5xx` transport/server hiba és OmniRoute saját szintetizált `502` minőségellenőrzésből — zárolja a** pontos** csak provider/connection/model sor. A rossz adatfolyam az egyik modellen nem bizonyíték a fiók kvótájára; e szabály előtt egy üres válasz `codex/gpt-5.6-luna` n eltávolította a kapcsolat minden `gpt-5*` modelljét az útválasztásból 2-30 percre (eszkaláció), miközben a kvótája érintetlen volt.
- A hívó fél kifejezett `scope` opciója mindig nyer (Antigravity átmegy `"exact"`).

**Cél:** kerülje a teljes kapcsolat letiltását, ha csak egy modell nem érhető el vagy korlátozott a kvóta.

**Példák:**

- A modellenkénti kvótaszolgáltatók 429-et adnak vissza
- Helyi szolgáltatók 404-et küldenek vissza egy hiányzó modellért
- Szolgáltatóspecifikus mode/model -engedélyhibák (pl. Grok módok)

**Végrehajtás:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Model Cooldowns irányítópult (v3.8.0)

UI: Beállítások → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Felsorolja az aktív zárolásokat a következőkkel: szolgáltató, kapcsolat, modell, ok, expiresAt. A kezelők manuálisan újra engedélyezhetik a modellt a kártyáról.

**REST API:**

- `GET /api/resilience/model-cooldowns` — aktív zárolások listája
- `DELETE /api/resilience/model-cooldowns` — manuális újraengedélyezés. Test: `{provider, connection, model}`. Auth: menedzsment.

### Cooldown Manager

UI: → Cooldown Manager figyelése (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Egy oldal minden olyan kapcsolathoz, amely átmeneti ok miatt kiesik az útválasztásból, ahelyett, hogy minden szolgáltatói oldalt megnyitna. Felsorolja a csatlakozási leállásokat, a modelllezárásokat és a terminálállapotokat, törli azokat csatlakozásonként, egy kiválasztott vagy egy szolgáltató összes kapcsolatára vonatkozóan, és szerkeszti a leghangoltabb lehűlési szabályokat: `streamStallCooldown.enabled` és OAuth / API-key `connectionCooldown` alaphűtés és maximális visszalépési lépések ( `PATCH /api/resilience` keresztül mentve). A terminálállapotok (`banned`, `expired`, `credits_exhausted`) fel vannak sorolva, de soha nem törlődnek.

A** Hibahűtés szabályai** Az ugyanazon az oldalon lévő kártya szerkeszti az operátori hibaszabályokat (`settings.providerErrorRules`) és a szolgáltatónkénti összesítő alapértelmezéseket (`settings.providerErrorDefaults`) `PATCH /api/settings` -ig — lásd az „Üzemeltető által deklarált szabályok” szakaszt a 7. §-ban, hogy hogyan illeszkedjenek egymáshoz. Az időtartamok alapértelmezettek (nincs kifejezett lehűlés), 30 perc, 1 óra, 5 óra, 24 óra vagy egyéni 1-43 200 perc (30 nap).

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: menedzsment):

- `GET /api/resilience/cooldowns[?provider=]` — kapcsolatok állapottal, hátralévő lehűtéssel, visszalépési szinttel, utolsó hibatípussal és modellzárásokkal (hitelesítő adatok nélkül)
- `POST /api/resilience/cooldowns` — test `{connectionIds: string[]}` vagy `{all: true, provider?}`; `{cleared, unchanged, skippedTerminal, lockoutsCleared}` adja vissza

### Kizárási beállítások UI + siker-decay recovery (v3.8.23)

A modellzárás a mindig bekapcsolt kódolt viselkedésről egy teljesen konfigurálható, választható funkcióvá vált, saját beállítási kártyával és öngyógyító helyreállítási útvonallal.

**Beállítások kártya:** Beállítások → Model Lockout (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`). Ez van** különböző** a fenti írásvédett `ModelCooldownsCard` ből (ami csak _listáz_ aktív zárolásokat) — az új kártya _konfigurálja a paramétereket_. Az alapértelmezések `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`) élnek:

| Beállítás               | Alapértelmezett                  | Jelentése                                                                 |
| ----------------------- | -------------------------------- | ------------------------------------------------------------------------- |
| `enabled`               | `false`                          | Főkapcsoló — modell zárolása van** alapértelmezés szerint kikapcsolva** . |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Felfelé irányuló állapotok, amelyek modell-hatókörű hibának számítanak.   |
| `baseCooldownMs`        | `120_000` (120 s)                | A kezdeti zárolás időtartama az első hiba esetén.                         |
| `maxCooldownMs`         | `1_800_000` (30 perc)            | Fedezze fel a fokozódó lehűlést.                                          |
| `maxBackoffSteps`       | `10`                             | Max exponenciális visszalépés eszkalációs lépések.                        |
| `useExponentialBackoff` | `true`                           | Az ismétlődő hibák exponenciálisan fokozzák-e a lehűlést.                 |

A beállítások megmaradnak a normál beállítástárban, és érvényesítésük a rugalmassági beállítási sémán keresztül történik; a kártya rögzíti `baseCooldownMs`/`maxCooldownMs` ( `maxCooldownMs ≥ baseCooldownMs` vel) és `maxBackoffSteps`.

**Siker-romlás helyreállítása:** a gyógyulás az** nem** tisztán időzítő lejárta. Az egészséges válasz visszavezeti a modell hibaszámlálóját, így az ablak közepén helyreállított modell megállítja az eszkalációt (és törlődik), mielőtt az időzítő megtenné. Sikeres kombinált célpont esetén `open-sse/services/combo.ts` meghívja `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`), ami** fele** a tárolt `failureCount` (`Math.floor(failureCount / 2)`); amikor eléri `0` a zárolási bejegyzés teljesen törlődik. A megfelelő `recordModelLockoutFailure()` növeli a számot (és fokozza a lehűlést) az eszkalációs ablakon belüli hibák esetén. Ez a siker-csökkenés a sima időzítő lejárati — mellett, bármelyik útvonal újra engedélyezheti a modellt.

### Cross-Key Model Cooldown (feliratkozás, alapértelmezés szerint ki)

**Hatály:** szolgáltató + modellje, az adott szolgáltató minden connection/key jében.

**Cél:** megakadályozza, hogy egyetlen tranziens upstream kiesés megszorozzon a kulcskészlet méretével. Ha egy szolgáltató több különálló kulcsa válaszol ugyanarra a modellre tranziens szerverhibával, a fennmaradó kulcsok körbeforgatása minden kísérletet kiéget ugyanarra a hibára. Amint az őr kiold, rövid időre lehűti a modellt ALL billentyűkkel, így az útválasztás azonnal továbblép egy testvérmodellhez vagy célponthoz; ugyanazon szolgáltató más modelljei továbbra is jogosultak maradnak.

**Végrehajtás:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), `src/sse/services/auth.ts` ből rögzített `markAccountUnavailable()` -ben, `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` lekérdezte `open-sse/services/accountFallback.ts` ban, és `clearModelLock()`, `decayModelFailureCount()` (egészséges válasz) és `clearAllModelLockouts()` törölte. `scanTransientModelLock()` és a combo cooldown helper a `cross_key_model_cooldown` okát tranziensnek minősíti a rövid kombinált újrapróbálkozási várakozásokhoz.

**Invariánsok:**

- Ki, hacsak nem `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (alapértelmezett `false`).
- Utazások csak >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` után (alapértelmezett `2`)** különböző** `connectionId` nem ugyanazt a `(provider, model)` amely `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` belüli minősítő állapottal rendelkezik (alapértelmezett `120000`).
- Az egyik kulcs többszöri meghibásodása soha nem kapcsolja ki; a hibaablak visszaáll, amikor a lehűtés leáll.
- `429` soha nem számít bele, még akkor sem, ha szerepel; csak tranziens 5xx kódok fogadhatók el (alapértelmezett `502,503,504`).
- A lehűlés időtartama `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (alapértelmezett `45000`); Az expiry lusta, és az elavult failures/entries le vannak vágva olvasáskor és íráskor, korlátos térképpel, így az állapot nem tud kiszivárogtatni a memóriát.
- Opcionális szolgáltatói szűrő: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (vesszővel elválasztott kanonikus azonosítók, = minden szolgáltató kikapcsolása).

Regressziós őr: `tests/unit/cross-key-model-cooldown.test.ts`.

**Állami:** zárlatokat tartanak** a memóriában** (folyamatonkénti `Map` s `ModelLockoutEntry` kulcsot `provider:connectionId:model`, pontos hatókörű zárolásokat a `provider:connectionId:exact:model`), nem maradtak meg a DB — ben, újraindításkor elvesznek. A _beállítások_ megmaradnak; az aktív zárolási _állapot_ átmeneti.

---

## 4. Kvótamegosztási egyidejűség vezérlése (v3.8.36)

Az előfizetéses fiókok (GLM, MiniMax stb.) gyakran csak 1–3 ~ egyidejű kérést fogadnak el; ennek túllépése 429 másodpercet és lehűlést vált ki. Ez akut alatt** kvóta-részesedés** (`qtSd/…`) kombók, ahol több API kulcs osztozik egy upstream fiókon. Három réteg védi meg a megosztott fiókot az elárasztástól.

### Csatlakozásonkénti párhuzamosság korlát (`max_concurrent`)

Minden szolgáltatói kapcsolat deklarálhat egy `max_concurrent` plafont (`provider_connections.max_concurrent`, a modal / API / DB kapcsolatban beállítva ). Hagyja üresen korlátozás nélkül. Ez az egyetlen gomb, amely a — alatti szerializációs réteget hajtja, és beállítja azt a fiók valós egyidejűségére (pl. GLM ~ 1, MiniMax ~ 2).

### Modellenkénti párhuzamossági korlátok (`modelConcurrency`)

Egy kapcsolat emellett pontos modellenkénti párhuzamossági plafonokat is deklarálhat `rateLimitOverrides` térképén:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Állítsa be a csatlakozási módba (** A sebességkorlát felülírja → modellenkénti egyidejűség felső határát** , soronként egy `model=cap` ) vagy `PATCH /api/providers/[id]` keresztül azonos JSON alakzattal. Kulcsszemantika:

- **Csatlakozásszintű vs modellspecifikus:** `maxConcurrent` továbbra is a megosztott kapcsolatra kiterjedő mennyezet. Ha mindkettő érvényes, mindkét kapu atomi módon ugyanabban az összetett kapuban lesz megszerezve (`global → provider → account → model`); a hatékony magatartás a szigorúbb alkalmazható határ.
- **Pontos modell-kulcs egyezés:** a kulcs a végrehajtónak átadott modellkarakterlánc — útválasztási megoldás után, általában a csupasz upstream modellazonosító (`glm-5`), nem pedig egy kliensoldali `provider/model` alias (`zai/glm-5` nem egyezik `glm-5`). Az értékek pozitív egész számok egyidejű kérések felső határai.
- **Helyi sorban állás, nincs felfedezés:** felesleges kérések sora helyileg a meglévő queue/timeout szemantikával (beírt `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` belépési hibák). OmniRoute nem fedezi fel és nem következtet be upstream házirendet. — az operátor által beállított pontos plafonokat érvényesíti. A telített modellkapu soha nem tiltja le a szolgáltatót, és soha nem hoz létre állandó modellzárat; Az upstream 429/cooldown/fallback viselkedés továbbra is a hiba hátráltatója.
- **Kapcsolatonként, folyamatonkénti hatókör:** A caps adatbázis-kapcsolatonként értendő, és a memóriában van tárolva, így két, ugyanazt az upstream API kulcsot használó kapcsolat nem koordinálódik egymással.
- **A konfigurálatlan azt jelenti, hogy változatlan:** a térkép elhagyása (vagy az irányítópult mező üresen hagyása) nem ad modellkaput. Példa konfigurációra univerzális szolgáltatói korlátozás nélkül:

```text
glm-5=1
glm-4.7=3
```

### Kvótamegosztási kérelem sorozatosítása

Amikor egy kvótamegosztási küldés olyan kapcsolatot céloz meg, amely pozitív `max_concurrent` deklarál, párhuzamos kérések érkeznek ehhez** fiókot** kapcsolatonkénti szemaforon ( `qsconn:<connectionId>` billentyű) keresztül vannak sorba rendezve: felesleges kérések** várjon a sorban** ahelyett, hogy elárasztaná a fiókot. Ez az** hibamentes** — egy telített sor vagy időtúllépés rés nélkül folytatódik, ahelyett, hogy valaha is elutasítana egy elküldhető kérést. Váltás be** Beállítások → Rugalmasság → Kvótamegosztás kapcsolatonkénti párhuzamosság** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, alapértelmezetten be). `max_concurrent` cap nélkül a viselkedés változatlan.

> A kvóta-megosztási útválasztó kapu (`selectQuotaShareTarget`, DRR + P2C) maga is hibamentes, és csak egy —, egy-kapcsolati készlettel rendelkező at-cap-kapcsolatot _depriorizálja_, amelyet nem tud szigorúan korlátozni, tehát ez a szemafor az, ami valójában tartalmazza az özönt.

### Kombinált újrapróbálkozás

Minden kombóstratégia esetén (ha engedélyezve van) a SHORT tranziens lehűlési 429-et kikristályosító kérés kivárja, és a 429 — visszaadása helyett újraküldésre kerül, ez lefedi a Gemini-osztályú TPM/RPM ablakokat (~ 60s újrapróbálkozás után) többmodell kombókon, pl. 2-es fésűs kombókonkénti határértéke-model-modell. `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) által határolt** Beállítások → Resilience** . Soha nem vár `quota_exhausted` (éjfélig zárolva) vagy auth/not-found okokra. `comboTimeoutMs` beállításakor az a várakozás, amely nem fejeződik be a határidő előtt, nem kezdődik el (#18998): a kombó a `COMBO_TIMEOUT` 504 helyett azonnal a terminálválaszával válaszol.

A kombó leiratkozhat a `config.comboCooldownWaitEnabled: false`. Csak a szó szerinti `false` tiltja le ezeket a megosztott kombinált várakozásokat (a feladás utáni lehűlést és a feladás előtti circuit-open/model-lock várakozást) és a várakozási költségkeret időtúllépési szint kiterjesztését. A hiányzó vagy `true` megőrzi a globális szabályzatot; `true` nem engedélyezheti a globálisan letiltott várakozást. Az explicit `targetTimeoutMs` továbbra is nyer. Ez a leiratkozás nem változtatja meg a különálló, natív Codex gombos feladás előtti várakozást.

Ugyanez a kapu fedi a kiküldés előtti esetet (#16319): amikor egy kombó minden célpontját kihagyják, mielőtt bármilyen kísérletet hajtanának végre, mert a modellje rövid átmeneti zárolásban van, a nulla kísérleti út ugyanazon mennyezetek alatt várja a zárolást, és újraküldi, ahelyett, hogy egy célzás nélküli `503 ALL_TARGETS_SKIPPED` válaszolna. Ha nem engedélyezett a várakozás (a plafon, a kísérlet vagy a költségvetés kimerült, vagy a funkció ki van kapcsolva), a terminál válasza `retry_after` / `reset_at` hordozó `429 rate_limit_error` re frissül a legkorábbi tranziens zár lejáratától kezdve; A kvóta, hitelesítés és nem található zárolások megtartják a hint-mentes 503-at.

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

## 5. Kéréssor-befogadásvezérlés (v3.8.49 · issue #6593)

**Hatókör**: a helyi, szolgáltató+kapcsolat szintű rate-limit várakozási sor (`open-sse/services/rateLimitManager.ts`, Bottleneck-alapú), egy réteggel a fenti három mechanizmus alatt.

**A `maxWaitMs` a sorban várakozást korlátozza; az `executionMaxWaitMs` a végrehajtást.**
A kettő szándékosan különálló, és egyik sem táplálja a másikat.

A `resilienceSettings.requestQueue.maxWaitMs` a **sorban-várakozási keret**: magába foglalja a szolgáltatói helyre való várakozást, majd a QUEUED állapotban töltött időt, és az időzítője abban a pillanatban törlődik, amint a feladat elhagyja a QUEUED állapotot és megkezdi a végrehajtást (`rateLimitManager.ts`, `wrappedFn`). Az ezt túllépő kérés sosem jut el az upstreamhez. Alapértelmezés: 30000 ms, amelyet a `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` szolgáltat a `src/lib/resilience/settings.ts` fájlban, és amelyet a `tests/unit/ratelimit-admission-control-6593.test.ts` rögzít, így a módosítása pirosra váltja azt a tesztet, ahelyett hogy ezt a bekezdést csendben elavulttá hagyná.

A `resilienceSettings.requestQueue.executionMaxWaitMs` az, amit a Bottleneck a feladat `expiration` értékeként kap, és amelynek időzítője csak a kiküldés után indul. Védőhálóként szolgál az olyan végrehajtókhoz, amelyeknek nincs saját upstream-időtúllépésük, és ha a végrehajtó saját fetch-indítási időtúllépése hosszabb, akkor arra emelkedik, így nem vághatja el az egészséges, úton lévő választ. Alapértelmezés: 600000 ms (10 perc).

Az, hogy a sorkeret az `expiration`-be került, az volt, ami korábban menet közben megölte a nem inkrementális gatewayeket — ezek jogszerűen percekig futhatnak az első bájtok előtt —, és ezért jelenik meg egy expiration `code: "RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) kóddal, míg a sorkeret a sor-időtúllépési kódot hordozza. Bármelyik felülírható a `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (környezeti változó) vagy a dashboard (**Beállítások → Resilience**) segítségével. Normalizáláskor mindkettő 1 ms és 24 óra közé szorul.

**A precedencia mindkettőnél:** a környezeti változó csak az _alapértelmezett_ értéket adja. A `resilienceSettings.requestQueue`-ban tárolt érték (dashboard / API patch, a `key_value`-ban tárolva) felülírja azt, egy kapcsolatszintű `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` pedig azt is. Ezért egy olyan telepítésen, ahol már létezik tárolt érték, a környezeti változó beállítása semmit sem változtat — inkább törölje vagy frissítse a tárolt beállítást.

A sorban tartózkodást a `maxWaitMs` korlátozza; az alábbi `maxQueueDepth` azt, hogy egyszerre hány hívó állhat sorban.

**Törzsben megadott újrapróbálkozások: ütemezés kontra kizárás.** Egy 429-es törzs megnevezheti a saját várakozási idejét (Gemini `RetryInfo.retryDelay`, „retry after Ns" szöveg), amelyet az `updateFromResponseBody` olvas be. A kapcsolat `maxWaitMs` értékébe beleférő várakozás ütemezés: a limiter ennyi időre kiüríti a reservoirját, és a sorban álló hívások annak újratöltődésekor kerülnek kiküldésre. A `maxWaitMs`-nél hosszabb várakozást a sor nem tud kivárni — a Gemini kimerült napi kvótára `retryDelay: "86399s"` értékkel válaszol. Az újraépített 429-esen továbbított `Retry-After` (#16528) már arra készteti a fallback-motort, hogy erre az ablakra zárolja a modellt, ám ha a limitert is szüneteltetnénk miatta, az továbbra is feltartaná a teljes `maxWaitMs` időre minden olyan hívást, amely korán éri el a kulcsot (például egy resilience-visszaállítás után). Ha az ilyen várakozás típusos Google `RetryInfo`-részletből származik (a `google_rpc_retry_info` proveniencia), és a kulcs limitere már modellre szűkített (lásd `getLimiterKey`), a 429 ehelyett modellkizárássá válik azon a kapcsolaton (`lockModelForLongBodyRetry` az `open-sse/services/rateLimitManager/bodyRetryPause.ts` fájlban, 24 órában maximalizálva), a limiter pedig szüneteltetés nélkül marad. A fiókválasztás az `isModelLocked()` útján ennél a zárolásnál kihagyja a fiókot, és ugyanígy tesz a kapcsolathoz rögzített célok kombinált, kiküldés előtti kapuja is. Az antigravity esetében, ahol a limiter kvótacsaládonkénti, a zárolás a pontos modellre vonatkozik, akárcsak a többi kvótazárolás. A kliens által kért név is zárolódik, ha egy alias arra a modellre oldotta fel, mert ezek az ellenőrzések a kért nevet használják; a zárolás pontosan történik (`lockExactModel`), így egy antigravity-kvótacsaládot vagy codex-hatókört átlépő alias sosem zárolja a sajátját. Egy prózai utalás, egy típus nélküli `retryDelay` vagy egy egész kapcsolat által megosztott limiter megtartja a szünetet. Amikor a 429-es út által éppen újraépített limiter mégis szünetel, az a hívó, amelynek hátralévő sorideje a szünet előtt lejár, azonnal elutasításra kerül a sor-időtúllépési kóddal (`checkLimiterPause`), ahelyett hogy kivárná azt az időt; a rögzített végpont még a limiter felépítése előtt rögzül, ahol a Bottleneck elindítja a frissítési óráját, és a reservoir bármely későbbi módosítása elfelejti azt. Lefedi: `tests/unit/rate-limit-long-body-retry-lockout.test.ts` és `tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — opcionális befogadási korlát (új).** A `resilienceSettings.requestQueue.maxQueueDepth` azt korlátozza, hogy egy szolgáltató+kapcsolat esetén egyszerre hány kérés állhat sorban (még kiküldetlenül). Amikor a sor már `maxQueueDepth` kérést tart, az új kérés gyorselutasítást kap egy típusos `code: "RATE_LIMIT_QUEUE_FULL"` hibával, még **azelőtt**, hogy egyáltalán elérné a `limiter.schedule()`-t — így az elutasítás olcsó, és az adott kéréshez tartozó bármely későbbi prompt-tömörítési / fordítási munka előtt megtörténik. Alapértelmezés: `0` = letiltva, megőrizve a meglévő, korlátlan sor-viselkedést; korlát: 0–100000. Felülírható a `RATE_LIMIT_MAX_QUEUE_DEPTH` (környezeti változó) vagy a `resilienceSettings.requestQueue.maxQueueDepth` (dashboard/API patch) segítségével.

Maga a befogadási ellenőrzés tiszta függvény (`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), így valódi Bottleneck-limiter nélkül is egységtesztelhető.

> Az RFC, amely megnyitotta a #6593-at, egy `bypassCompressionOnRateLimit`
> jelzőt is javasolt. Ennek a tárhelynek az `open-sse/services/compression/`
> folyamata a kimenő LLM-kérés prompt-/kontextustömörítése (`chatCore.ts`,
> a `resolveCompressionSettings`/`selectCompressionStrategy` blokk körül),
> nem pedig HTTP-választömörítés a szintetizált 429-es válaszokon — nincs
> megfelelő kódútvonal egy szó szerinti bypass-jelzőhöz. Ez a prompttömörítési
> lépés jelenleg a `withRateLimit()` _előtt_ fut a kérési folyamatban, így
> annak átrendezése, hogy a sor betelte miatti elutasításkor kihagyjuk,
> külön, nagyobb változás, mint ezen issue hatóköre; szándékosan **nem**
> került itt implementálásra, és follow-up feladatként marad fenn, ha a
> CPU-megtakarítás megéri az átrendezés kockázatát.

### A rate-limit automatikus engedélyezésének biztonsági hálója és kapcsolatvédelem (`rateLimitProtection`)

**Automatikus engedélyezési biztonsági háló** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, alapértelmezett `true`):
Alapértelmezés szerint az OmniRoute automatikusan engedélyezi a rate-limit sorvédelmet az összes aktív API-kulcsos szolgáltatókapcsolathoz (`getProviderCategory(provider) === "apikey"`). Ez biztosítja, hogy a rate-érzékeny upstream API-kulcsok felé érkező kérések sorba álljanak, és a Bottleneck-en keresztül szabályozva fussanak, ahelyett, hogy upstream 429-es hibákba robbannának. A biztonsági háló felülírható a `RATE_LIMIT_AUTO_ENABLE` környezeti változóval (`false`/`0`/`off` kikapcsolja, `true`/`1`/`on` kényszeríti a bekapcsolást), amely elsőbbséget élvez a mentett dashboard-beállítással szemben (**Beállítások → Rugalmasság** / `PATCH /api/resilience`).

**A kapcsolatonkénti `rateLimitProtection` szemantikája:**
A kapcsolatonkénti rate-limit védelmet a szolgáltatókapcsolatok `rateLimitProtection` logikai mezője követi nyomon (SQLite-ban `rate_limit_protection` néven tárolva):

- **Explicit be (`rateLimitProtection === true`)**: A rate-limit védelem explicit módon engedélyezve van ehhez a kapcsolathoz, függetlenül a szolgáltató kategóriájától és attól, hogy az automatikus engedélyezési biztonsági háló be van-e kapcsolva.
- **Explicit ki (`rateLimitProtection === false`)**: Kikapcsolja az explicit védelmet, de **nem** mentesíti az aktív API-kulcsos kapcsolatot a globális automatikus engedélyezési biztonsági háló alól. A `reconcileEnabledConnections` függvényben (`open-sse/services/rateLimitManager.ts`) a `false` és az `undefined` egyenértékű: csak a `rateLimitProtection === true` számít explicit felülírásnak. Ha a `rateLimitProtection` értéke `false` (vagy nincs beállítva), egy aktív API-kulcsos kapcsolat továbbra is megfelel az automatikus engedélyezési feltételnek, és rate-limit védett marad.
- **Nincs kapcsolatonkénti kivétel**: Az operátor jelenleg nem tudja kifejezni, hogy „ez az egyetlen aktív API-kulcsos kapcsolat rate-limit sorvédelem nélkül fusson", miközben az automatikus engedélyezés a többi kapcsolatnál aktív marad. Ahhoz, hogy az API-kulcsos kapcsolatok teljesen rate-limit sorok nélkül fussanak, a biztonsági hálót globálisan ki kell kapcsolni (`RATE_LIMIT_AUTO_ENABLE=false` vagy `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Támogatott írási útvonalak:**

- **`POST /api/rate-limits`**: A támogatott felügyeleti írási útvonal a `rateLimitProtection` kapcsolásához egy kapcsolathoz (`{ connectionId: string, enabled: boolean }`). Ha ezt `enabled: true` értékkel hívjuk, bekapcsolja az explicit védelmet; ha `enabled: false` értékkel hívjuk, eltávolítja az explicit védelmet (bár az aktív API-kulcsos kapcsolatok továbbra is a globális biztonsági háló alá tartoznak, ha az automatikus engedélyezés be van kapcsolva).
- **`PUT /api/providers/[id]`**: Szándékosan **nem** fogadja el és nem is kapcsolja át a `rateLimitProtection` értékét (#11278). A szolgáltatókapcsolat metaadatainak `PUT /api/providers/[id]` útján történő frissítése soha nem változtatja meg a tárolt rate-limit védelmi állapotot.

---

## 6. Lassú adatfolyam teljesítményfigyelője (#9709)

Az opcionális `resilienceSettings.streamRecovery.throughputWatchdog` őrszem észleli azt a upstreamet, amely továbbra is küld részeket, de a konfigurált hasznos kimeneti sebességnél lassabban állít elő asszisztensi kimenetet. Szándékosan különbözik a tétlenségi időkorláttól: a szívverések és a metaadatok egyik időzítőt sem állítják vissza, és nem számítanak előrehaladásnak. Ugyancsak különbözik a kemény próbálkozási határidőtől (#9153), amely a kimenet minőségétől függetlenül abszolút biztonsági felső korlát marad.

Az őrszemnek egy bemelegítési időszakra, majd egy teljes gördülő időablakra van szüksége, mielőtt megszakíthatná a folyamatot. A Chat Completions és a Responses API kimeneti eseményeiből származó szövegváltozásokat számolja (konzervatív UTF-8 bájtalapú közelítésként), figyelmen kívül hagyja a csak használati adatokat tartalmazó és az üres eseményeket, továbbá felfüggeszti az értékelést, amíg eszközhívási vagy gondolkodási események vannak folyamatban. Alapértelmezés szerint le van tiltva, és a `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` beállítással engedélyezhető (ez a környezetiérték csak az alapértelmezést állítja be — a mentett `resilienceSettings.streamRecovery.throughputWatchdog.enabled` logikai érték élvez elsőbbséget; lásd az útmutató elején található, a környezeti változók és a vezérlőpult elsőbbségéről szóló megjegyzést); az ablakot, a bemelegítést, a minimális sebességet és a minimálisan mérhető kimenetet a normál resilience-beállítások normalizálási rétege korlátozza.

Engedélyezés esetén az őrszem általi megszakítás csak az aktív upstream-próbálkozásra vonatkozik. Mielőtt bármilyen, az ügyfél számára látható bájt megjelenne, a meglévő, azonos fiókon belüli korai helyreállítási útvonal újranyithatja a próbálkozást. A commit után az adatfolyamot a rendszer soha nem játssza le vakon újra; csak a meglévő biztonságos, adatfolyam közbeni folytatási szerződés képes egy utótagot hozzáfűzni. A véglegesítés továbbra is egyszer történik, így a használati adatok elszámolása és a szemafor felszabadítása nem duplikálódik.

---

## 7. Upstream Status Restatement (hibás kvótahibák)

**Hatály:** egy upstream átjáró, amely rossz HTTP állapottal jelzi a kvóta ideiglenes kimerülését.

**Cél:** javítsa ki a félrevezető állapot BEFORE besorolást, így a későbbi fogyasztók (tartalékmotor, kombinált aggregáció, az ügyfél felé forduló válasz) látják a hiba valódi újrapróbálható természetét.

Egyes átjárók TEMPORARY kvóta kimerülését jelzik, és HTTP állapot nem próbálható újra. `agentrouter.org` `403` (néha `400`) adja vissza kínai törzstel (`用户额度不足` / `额度不足`) a szokásos `429` helyett. Az olyan kliensek, mint Claude Code, `403` állandóként kezelik, és megszakítják a munkamenetet, és javítás nélkül a tartalék motor `AUTH_ERROR` minősíti kvótaesemény helyett.

**Végrehajtás:**

- Registry + matcher: `open-sse/config/upstreamStatusRestatement.ts` — szolgáltatónkénti szabályok listája (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), `applyStatusRestatement()` keresztül egyeztetve.
- Hívás helye: a `providerFailure:` blokk `open-sse/handlers/chatCore.ts` ben (a 3654-es vonal körül), közvetlenül azután, hogy `parseUpstreamError()` elemzi a felfelé irányuló választ HTTP állapot (`!providerResponse.ok`) hibával, és mielőtt bármilyen osztályozás lefutna, így minden downstream fogyasztó látja a javított állapotot. A `200` SSE adatfolyamba beágyazott hibák egy külön, későbbi adatfolyam-elemzési útvonalat követnek, és** nem** Ez a horog ma — egy ismert korlátozás, amely még nem szükséges az agentrouter hibás állapotához (ami HTTP állapot hibaként jelenik meg).
- Újrapróbálkozási jogosultság: `429` `RETRY_AFTER_ELIGIBLE_STATUSES` ben (`open-sse/services/combo/unavailableRetryGate.ts`) van, tehát az újra megjelölt hiba valódi újrapróbálkozási ablakot hordoz, ahelyett, hogy halott `403` jelenne meg.
- A szintetikus `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) csak az, amit az újra megfogalmazott válasz elmond a** ügyfél** ; nem magát a kapcsolat belső cooldown/lockout időtartamát — szabályozza külön az a mechanizmus, amely ténylegesen kezeli az újra kifejtett hibát (A Connection Cooldown fokozódó visszalépése, §2, alap `3s` API-kulcs-szolgáltatók esetén; vagy Model Lockout, §3, modellenkénti kvótaszolgáltatók, például agentrouter esetében). Az útválasztó hamarabb válhat alkalmassá a belső újrapróbálkozásra, mint a 60-as évek ablaka, amelyet az ügyfélnek hirdet — szándékos mozgástér, nem hiba.

Permanent errors (agentrouter's `无权访问模型` — no access to this model) are NEVER restated: `excludeMarkers` vetoes the rule even when `textMarkers` hit, so the error keeps its original status and nothing retries it forever. The matching provider classification rule (`agentrouter-model-access-denied` in `open-sse/config/providerErrorRules.ts`: `reason: "auth_error"`, `scope: "model"`, a `6h` declared base cooldown) is consulted by `checkFallbackError` (`open-sse/services/accountFallback.ts`) _before_ the generic apikey-category `FORBIDDEN` early-return, gated on `honorsRuleLockScope(provider)` (#10334 — currently agentrouter-exclusive via the `HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist in `providerErrorRules.ts`). The rule's declared 6h cooldown flows through as `fallbackResult.baseCooldownMs`, but it still feeds the pre-existing per-model-quota lockout path (`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`, unchanged by #10334 except for the cooldown source): it is clamped down to the operator's `mlSettings.maxCooldownMs` (default `1_800_000ms` / 30min), like every other model lockout, and the _persisted lockout reason_ stays the pre-existing hardcoded `"forbidden"`, not the rule's `"auth_error"` — only the cooldown duration is honored end-to-end, not the reason string. The connection itself stays active; sibling models on the same connection are unaffected.

Az újraállított kvótahibák (`额度不足`) elérik a szolgáltatói szabályt a termelésben (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope: "connection"`, nincs bejelentett saját — lehűlése, a perzisztencia réteg skálázott visszalépési alapértelmezése érvényes). Mivel #10334, `scope` a `ProviderErrorRuleMatch` IS -n végponttól végéig fogyasztott, de** csak** a `HONORS_RULE_LOCK_SCOPE_PROVIDERS` engedélyezési listában szereplő szolgáltatók számára (`providerErrorRules.ts` — ma csak `"agentrouter"`, `honorsRuleLockScope()` keresztül kapuzott). Minden más szolgáltatónál `scope` tájékoztató jellegű marad, pontosan úgy, mint #10334 előtt. `checkFallbackError` az illesztett szabály hatókörét `fallbackResult.ruleScope` jeleníti meg; `isAgentrouterConnectionQuotaScope()` (`src/sse/services/auth.ts`) a megosztott védelem, amely megerősíti, hogy a `ruleScope` valóban biztonságos-e az egész kapcsolatra kiterjedő, ön-helyreállító jelként (hatókör `"connection"`, ok `quota_exhausted`, soha `permanent`, soha `creditsExhausted` — védelem a jövőbeni szabálypárosítással szemben, a `"connection"` hatókör állandó fiókállapottal). Két fogyasztó így hívja:

- **Kitartás** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): ahelyett, hogy az áthárító-szolgáltatóba esne** modellenként** lockout ág (az Agentrouter `passthroughModels: true` → `hasPerModelQuota()` `true` ad vissza), alkalmaz egy** ideiglenes csatlakozási lehűlés** — `testStatus: "unavailable"` + `rateLimitedUntil`, soha nem terminálállapot (`credits_exhausted`/`banned`/`expired`) —, így a kapcsolat önmagától helyreáll, ha a lehűlés lejár, ahelyett, hogy kézi hitelesítési adatok visszaállítását igényelné. Kihagyva `disableCooling: true` (#2997) való kapcsolódásoknál: az opt-out a modellenkénti zárolást is kihagyja, így a kapcsolat továbbra is irányítható marad (lásd alább a „Csatlakozásonkénti hűtés letiltása” részt).
- **Azonos kérés kombinált útválasztás** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): ugyanaz a védő jelöli a kapcsolatot a memóriában lévő `exhaustedConnections` készletbe, kulcsos `${provider}:${connectionId}`. Ez csak egy megmaradt SAME-REQUEST célpontot hagy ki, amely _maga már pontosan ezt `connectionId` hordozza _ a saját célobjektumán (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` a `exhaustedConnections` keresés előtt) — egy egyszerű modell-lista kombináció, ahol a testvércélpontok nem hordozzák a rögzített `connectionId` `X-OmniRoute-Selected-Connection-Id` maguktól, és csak egy küldeményről van szó. hits that key match. Ebben a gyakori esetben az igazi védelem az éppen kimerült fiókot újrafelhasználó megmaradt láb ellen a NOT ez a készlet — ez a fent lévő perzisztencia réteg (a kapcsolat `rateLimitedUntil` most a jövőben van), kombinálva ugyanezzel a védelemmel, amely elnyomja a `transientRateLimitedProviders` a hiba miatt (lásd a „Kétlépcsős tervezés” és a kód megjegyzése a `isAgentrouterConnectionQuotaScope` ágon: uned in thatz, `targetExhaustion.ts`). `allowRateLimitedConnection` `combo.ts`(`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) NOT bekapcsolja a szolgáltató fennmaradó szakaszait, így a hitelesítési adatok kiválasztásának `rateLimitedUntil` szűrője (`src/sse/services/auth.ts:1238`) normálisan érvényesül, és a fennmaradó szakasz vagy egy másik, továbbra is használható agent-router kapcsolatot választ, vagy meghibásodik, — nincs visszamenőleg elérhető hitelesítő adat, nem kényszeríti le a kapcsolatot.

### Kétlépcsős tervezés: állapot újraállítás, majd osztályozás

Az állapot-újraállítás (`upstreamStatusRestatement.ts`) és a szolgáltató-besorolási szabályok (`open-sse/config/providerErrorRules.ts`, `providerRuleRegistry`) külön nyilvántartások, amelyek mind a szolgáltatói azonosítón, mind a szöveges jelölőkön kulcsolnak, de különböző helyeken futnak és különböző célokat szolgálnak: az újramondás újraírja a HTTP állapotát `chatCore.ts` korai szakaszában; Az osztályozási szabályok kiválasztják a tartalék `reason`, és zárolják `scope` (`model` / `provider` / `connection`) `checkFallbackError()` n belül (`open-sse/services/accountFallback.ts`).

Az osztályozási szabályok csak a teljes hibát látják** szöveg** (szükséges, hogy megfeleljen a törzsjelölőknek, mint például `额度不足`) a `FULL_TEXT_RULE_PROVIDERS` `providerErrorRules.ts` engedélyezési listáján szereplő szolgáltatók esetében a — jelenleg csak `"agentrouter"`. Minden másnak** beépített katalógus** szolgáltató, `checkFallbackError` csak a strukturált hibát (`{code, type}`) adja meg `getProviderErrorRuleMatch`, ami elég a header/status/code-based -szabályokhoz, de vak a szövegtörzs-jelölőkre. A `resolveRuleMatchBody()` segítő ezt a kiválasztást hajtja végre: teljes hibaszöveg az engedélyezési listán szereplő szolgáltatók számára, egyébként a strukturált hiba. Hozzáadása a** beépített** A szolgáltató `FULL_TEXT_RULE_PROVIDERS` -hoz egy explicit szolgáltatónkénti opt-in —, így létezik, így a listán nem szereplő összes szolgáltató alapértelmezett elérési útja bájtonként változatlan marad.

A szabály `scope` (`model` / `provider` / `connection`) `FULL_TEXT_RULE_PROVIDERS` től különálló választás: `checkFallbackError` csak `fallbackResult.ruleScope` ként jeleníti meg, a továbbfelhasználók pedig csak tájékoztató címkeként tartják számon, az ugyanabban a fájlban található `HONORS_RULE_LOCK_SCOPE_PROVIDERS` engedélyezési listán szereplő szolgáltatók számára ( `"agentrouter"` csak `honorsRuleLockScope()` — keresztül zárva). Tekintse meg a fenti „Újraállított kvótahibák” című részt, hogy mit csinál a `scope: "connection"` egyezés, ha egy szolgáltató szerepel az engedélyezési listán.

**#11104 — operátor által deklarált szabályok mindkét engedélyezési listát megkerülik.** Egy operátor deklarálhat egy szolgáltatónkénti szabályt futás közben `settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) segítségével a fájl szerkesztése nélkül. Egy operátori szabály kapuzása `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — engedélyezési listák mögé, amelyek célja a** alapértelmezett** A beépített katalógusszabályok viselkedése — inertté tenné a beállítási mechanizmust minden szolgáltatónál, kivéve az ott már felsoroltakat, mivel a szabály deklarálása már az üzemeltető kifejezett beleegyezése. `resolveRuleMatchBody()` és `honorsRuleLockScope()` is először ellenőrzi `hasOperatorRuleForProvider()` : az operátori szabállyal rendelkező szolgáltató megkapja a nyers hibaszöveget, és tiszteletben tartja a deklarált `scope`, függetlenül attól, hogy az valamelyik engedélyezési listán is megjelenik-e.

**Üzemeltető által deklarált szabályok** (`OperatorProviderErrorRule`): minden szabályhoz tartozik egy opcionális `status` és egy opcionális `match` (a hibaszöveg egyszerű, kis- és nagybetűket nem érzékeny részkarakterlánca, soha nem RegExp, tehát nem okozhat ReDoS), és a kettő közül legalább az egyiket be kell állítani. Ha mindkettő be van állítva, akkor AND-ed; a kihagyott mező bárminek megfelel, tehát `{match: "insufficient_quota"}` minden olyan állapotnak megfelel, amely ezt a kódot hordozza. Az első egyezési szabály nyer. `cooldownMs` legfeljebb 30 napot fogad el; összesen legfeljebb 50 szabály.

**Mindent átfogó alapértelmezett beállítások** (`settings.providerErrorDefaults`, opt-in, beállítva `setOperatorProviderErrorDefaults` keresztül): `{[provider]: {cooldownMs, scope?, reason?}}` `cooldownMs` -vel 1 perctől 30 napig. Az alapértelmezett érték csak akkor érvényes, ha nem egyezik sem operátori szabály, sem beépített katalógusszabály, és csak 402, 403, 408, 429 és 5xx hibák esetén. A kérés-alakhibák (400, 404, 409, 413, 422) és a csupasz 401-esek megtartják saját kezelésüket. Ha nincs kifejezett `reason`, az ok az állapotból származik, ugyanúgy, ahogy `classifyError` teszi. Az alapértelmezés deklarálása `hasOperatorRuleForProvider()` operátori szabályának számít, így `scope` (alapértelmezett `"connection"`) betartásra kerül. Az alapértelmezett effektív lehűtés `cooldownMs` és a szolgáltató saját újrapróbálkozási tippje közül a hosszabb (`Retry-After`, `x-ratelimit-reset` vagy visszaállítási tipp a testben, ugyanazt a tippet a motor tiszteletben tartja, ha be van kapcsolva a "felfelé irányuló újrapróbálkozási tippek használata") kapcsolat-hűtési beállítás, így az alapértelmezés meghosszabbíthatja a rövid felfelé irányuló visszaállítást, de soha nem zárja le a rövidítést. Az explicit operátorszabály megtartja a pontos `cooldownMs` értékét. Sem egy szabály, sem egy alapértelmezés nem kerüli meg a `markAccountUnavailable` csatlakozás-hűtési védőit: az aktív, hosszabb lehűlés soha nem rövidül le, és a terminál állapota soha nem kerül felülírásra. A `checkFallbackError` -ban korábban futó beépített szövegdetektorok (kimerültek a kreditek, napi kvóta, deaktiválva a fiók) továbbra is elsőbbséget élveznek a saját kifejezéseik számára.

**Az ismert rés — `providerRuleRegistry` soha nem veszik figyelembe HTTP 400 esetében.** `checkFallbackError` `BAD_REQUEST` ága a 400-as állapotot teljes egészében a saját mintatömbjein keresztül osztályozza (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS` stb. `accountFallback.ts` ban), és a felette lévő `configuredRule`/`getProviderErrorRuleMatch` ág elérése előtt tér vissza. A `status: 400` rendelkező beépített katalógusszabály (vagy operátorszabály) szintaktikailag érvényes, de soha nem indul el. Jelenleg egyetlen meglévő szabály sem célozza meg a 400-at, így — a termelésben semmi sem érinti, de egy jövőbeli 400-as szabályhoz először ezt az ágat kell érinteni, ami nagyobb változás, mint egy szabály hozzáadása (minden szolgáltatónál átsorolja a 400-at, amely már támaszkodik a mintatömb viselkedésére), és nem alkalmazható egyetlen szolgáltatóra vonatkozó szabály hozzáadása.

### Új, kvótahibás átjáró hozzáadása

1. Regisztráljon egy szabálytömböt `statusRestatementRegistry` ban (`open-sse/config/upstreamStatusRestatement.ts`). Maradjon `textMarkers` szolgáltatóspecifikus; soha ne használjon újra olyan általános angol kifejezéseket, amelyek ütköznek `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Opcionálisan regisztráljon besorolási szabályokat `open-sse/config/providerErrorRules.ts` ban (`providerRuleRegistry`), hogy kiválassza a megfelelő zárolási hatókört (`connection` a fiókszintű kvótához, `model` a modellhibákhoz). Ez a lépés csak azoknál a szolgáltatóknál lép életbe, akiknek a szabályaiban szükség van a teljes hibaszövegre (törzsjelölőkre): adja hozzá a szolgáltatói azonosítót a `FULL_TEXT_RULE_PROVIDERS` -hez ugyanabban a fájlban — különben `checkFallbackError` csak a strukturált `{code, type}` hibát adja át a szabálynak, és a törzsszöveg szabály soha nem fog megfelelni az élő forgalomnak. A tisztán `status`/`headers` szabályokhoz (mint például az Opencode vagy a Minimax) nincs szükség erre az engedélyezésre. Külön-külön, ha a szabály deklarálja `scope: "connection"`, és a szándék egy tényleges kapcsolatszintű lehűlés plusz ugyanazon kérés kombinált kihagyása (nem csak egy információs címke), adja hozzá a szolgáltató azonosítóját `HONORS_RULE_LOCK_SCOPE_PROVIDERS` ugyanabban a fájlban — ez az, ami `isAgentrouterConnectionQuotaScope()` -style fogyasztását `markAccountUnavailable()` ben (`src/sse/services/auth.ts`) és `applyComboTargetExhaustion()` `open-sse/services/combo/targetExhaustion.ts`); enélkül `scope` továbbra is átfolyik `fallbackResult.ruleScope`, de semmi nem hat rá.
3. Adjon hozzá egységteszteket, amelyek tükrözik `tests/unit/upstream-status-restatement.test.ts` és `tests/unit/agentrouter-error-rules.test.ts` (beleértve a non-permanent / not-creditsExhausted őröket, és —, ha a szolgáltatónak szüksége van az engedélyezési listára — egy teszt azt állítja, hogy `resolveRuleMatchBody()` csak az adott szolgáltatóra vonatkozó teljes szöveget adja vissza).

Nincs szükség `chatCore.ts`, `classifyError` vagy combo módosítására.

#### Kilépősarokkal zárható zár (#10880)

`EGRESS_BUCKETED_LOCK_PROVIDERS` (nyílt kódcsalád) szolgáltatóit a rendszer IP-csoportos upstream-ként kezeli (a nyílt kódú ingyenes szint IP-gyűjtőhelyes, nem fiókcsoportos —, lásd #9611): a status-429 minősített `quota_exhausted`** vagy**#10525 `rate_limit_exceeded` lehűt minden engedélyezési listán szereplő családi kapcsolatot #10460N-1 utolsó ismert kimenője IP megegyezik a hibás kapcsolatéval, mielőtt a forgatás kipróbálhatná —. `rate_limit_exceeded` szándékosan szerepel: a `markAccountUnavailable` útvonalon az opencode-specifikus szabályok soha nem egyeznek (nincs headers/body átadva `checkFallbackError`, nyílt kód nem `FULL_TEXT_RULE_PROVIDERS` ben), így egy 429-es, amelynek törzse tartalmazza az előfizetési kvóta szövegét ("elért a havi használati korlátot") a `quota_exhausted` osztályba kerül a cooldown, (1 quota-`buildSubscriptionQuotaFallback`) szerint. a `status_429` szabály mindig eléri —, míg a kvóta-szöveg nélküli 429 (sima sebességkorlátozás) a `status_429` szabályon keresztül `rate_limit_exceeded` nak minősíti `accountFallback.ts` és még mindig lehűti a IP családot. Az engedélyezési listán szereplő szolgáltatók számára az IP-csoportos díjkorlát ugyanaz, mint a kimerült kvóta. Őszinte határok:

- **A legjobb erőfeszítés** : a zár feloldja a kapcsolat utolsó ismert `egress_ip` `proxy_logs` ből (24 órás ablak, szinkron, nincs gyorsítótár). Hideg gyorsítótár (a kimenő IP soha nem vizsgált) vagy nincs sor → a meghibásodott kapcsolatot továbbra is hűti az ág (mint ma rögzítik), csak nincs zárolva testvér.
- **Soha ne terminál** : a cooldown egy megújító kvótaablak (`testStatus: "unavailable"`); állandó állapot soha nem származik IP-szintű jelből. `disableCooling` kapcsolatok teljesen kihagyják az ágat.
- **A részletességi módosítások zárolása az engedélyezett családhoz** : ez egy hatókör változás, nem csak testvéroptimalizálás. Az opencode egy `passthroughModels` szolgáltató, így ezen ág előtt egy 429-es modellenkénti zárolást produkált; most létrehoz egy kapcsolat cooldown — beleértve az egyetlen kapcsolatot futtató operátor számára is, ahol nincs testvér. Ez az a részletesség, amelyet az opencode szabálytáblázat már helyesnek nyilvánít (`scope: "connection"`, `providerErrorRules.ts`), amelyet eddig soha nem tartottak tiszteletben, mert az opencode nincs `HONORS_RULE_LOCK_SCOPE_PROVIDERS` ben. Az ág kiírja a meghibásodott kapcsolat cooldown + `backoffLevel` jét, tükrözve a kapcsolat-hatókörű agentrouter ágat, és — adja vissza a modellenkénti blokkot és az alábbi általános elérési utat.
- **Combo tartalmazza** : az agentrouter ághoz hasonlóan a hatókör szándékosan figyelmen kívül hagyja a `persistUnavailableState`/`isCombo` leminősítést, a kombinált hívó 429-re vonatkozik. A modellenkénti zárolás nem ennek a hatókörnek a gyengébb formája, ez a rossz egység: nem mond semmit a kimerült IP ről, így a kombinált rotáció egy garantáltan sikertelen testvérenkénti hívást égetne el.
- **Testvér biztonság** : a már terminálon lévő (banned/credits_exhausted) vagy már hosszabb cooldown alatt lévő testvér soha nem kerül felülírásra.
- **Exkluzív engedélyezési lista** : `EGRESS_BUCKETED_LOCK_PROVIDERS` bővítése kifejezett tulajdonosi döntés; nincs általános vezetékezés ( #10334/#10419 minta). A testvérlekérdezés ugyanazt az engedélyezési listát köti össze ahelyett, hogy SQL literálként ismételné meg, így a kiszélesítése egysoros változás marad.
- **Kilépési IP forgás, mindkét irányba** : a keresőablak (24 óra) sokkal szélesebb, mint a kilépési IP-gyorsítótár TTL (5 perc), tehát az "utolsó ismert IP" történelem, nem pedig a jelenlegi állapot. Ha egy kapcsolat proxyja elfordult az ablakon belül, a zár előfordulhat** hiányzik** egy valóban megosztott IP (a rögzített IP az új, ki nem használt) — és szimmetrikusan** lehűteni egy testvért, aki azóta elfordult** a kimerült IP től . A második eset a testvérnek egy lehűtési ablakba kerül; mindkettő elfogadott legjobb erőfeszítés korlátja a történelem alapú keresésnek.
- **Költség** : `proxy_logs` két korlátos letapogatása (ablakszűrő `idx_pl_timestamp` keresztül), csak 429-es frekvencián. Nincs új index (migráció 134 YAGNI). Mérsékelt méretű, valós forgalmú DB másolaton mérve; egy nagy áteresztőképességű példány arányosan több sort tartalmaz ugyanabban az ablakban.

---

## Egyéb rugalmassági jellemzők

- **22 útválasztási stratégia** (priority, weighted, round-robin, context-relay, fill-first, p2c, random, legkevésbé használt, költségoptimalizált, reset-aware, reset-window, expiry-first, headroom, kvótával súlyozott, szigorú véletlenszerű, automatikus, lkgp, kontextusra optimalizált, gyorsítótár-optimalizált, fúzió) — [AUTO-COMBO.md](../routing/AUTO-COMBO.md).
- **Reset-aware routing** (v3.8.0) — a kvóta-visszaállítási idő szerint priorizálja a kapcsolatokat.
- **A háttér mód romlása** — válaszok API `background: true` leromlott szinkronizálásra figyelmeztetéssel.
- **Dinamikus szerszámkorlát érzékelés** — meghátrál a szolgáltatóktól, ha elérik a szerszámszám határait.
- **Vészhelyzeti tartalék** — által vezérelt `OMNIROUTE_EMERGENCY_FALLBACK`; az operátorok újraindítás nélkül felülbírálhatják a Feature Flags oldalon. A kombinált célpontok és az automatizált szondák (a műszerfali fiókteszt, a kombinált élő teszt, értékelések) soha nem veszik igénybe, így a teszt a tesztelt fiók saját hibáját jelenti.

---

## Amikor maga OmniRoute elérhetetlen

A szolgáltató megszakítója, a kapcsolat lehűtése és a modellzár mind az átjárón belül fut. Ha a kliens nem tudja elérni az átjárót, kapcsolati hibát kap. OmniRoute nem tudja elhárítani ezt a kudarcot. Az ügyfél dönti el, hogy megpróbálja-e újra, és milyen üzenetet jelenít meg.

OmniRoute gyorsan meghibásodik, és nem szállít automatikus ügyféloldali tartalékot. Ha a kéréseket közvetlenül a szolgáltatónak küldi, miközben az átjáró le van tiltva, az átugorja a költségvetést, a kulcsfontosságú irányelveket, a korlátokat és a kérésnaplókat, és a felhasználó saját szolgáltatói fiókját számlázza ki előzetes értesítés nélkül. Ha OmniRoute nélküli klienst szeretne használni, akkor kifejezetten váltsa át:

- `omniroute config disconnect claude` (vagy `codex`) a klienst a saját szolgáltatójához irányítja vissza. Úgy működik, hogy az átjáró le van állítva: csak az ügyfél konfigurációs fájlját szerkeszti, és újra felhasználja a `<DATA_DIR>/backups/<tool>/` biztonsági másolatait.
- `omniroute config reconnect claude` (vagy `codex`) visszamutatja a klienst OmniRoute -re a csatlakozás közben mentett beállításokkal.

- `GET /api/health` hitelesítés nélkül ellenőrzi az életerőt.
- `GET /api/health/ping` ellenőrzi a készenlétet, beleértve azt is, hogy az adatbázis válaszol-e.
- `GET /api/monitoring/health` mélyebb egészségügyi áttekintést nyújt a hitelesített hívóknak.
- `omniroute launch <tool>` megvizsgálja `/api/monitoring/health` az ügyfél elindítása előtt. Automatikusan elindíthat egy helyi átjárót. `--no-start` esetén egy elérhetetlen átjáró `GatewayUnreachable` és `69` kilépési kódot eredményez.

Egy kliens OmniRoute kapcsolatának leválasztásához kövesse [az Ügyfélkonfiguráció visszaállítása részt](../guides/UNINSTALL.md#revert-client-configuration).

---

## Hibakeresés

- A weighted combo `503 all_targets_cooling_down` választ ad (`Retry-After` beállítva, a `diagnostics.excluded` minden célt felsorol `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable` értékkel) → a pool konfigurálva van és csatlakozik, minden cél csupán egy hibatűrési időzítő miatt van kizárva; a `[COMBO] Weighted selection: every target excluded before dispatch — …` figyelmeztetés megnevezi az okokat és a hátralévő másodperceket. Az ugyanettől a combotól érkező `404 no_executable_targets` azt jelenti, hogy nem járt közre hibatűrési időzítő (nincs mit futtatni, vagy minden fiók elbukott a rendelkezésreállási próbán). Az `open-sse/services/combo/pinRecovery.ts` fájlban készült, a `targetResolution.ts`-ben összegyűjtött kizárásokból.
- Egy szolgáltató összes kulcsa kimarad → ellenőrizze a megszakító állapotát ÉS az egyes kapcsolatok `rateLimitedUntil`/`testStatus` értékét is.
- A szolgáltató a visszaállítási ablak után is véglegesen ki van zárva → a kód nyers `state`-et olvas a `getStatus()`/`canExecute()` helyett.
- Egy kulcs hibázik, a többinek működnie kellene → kapcsolati cooldown-t feltételezzen megszakító helyett.
- Csak egy modell hibázik → modell-zárolást feltételezzen kapcsolati cooldown helyett.
- Az állapotnak magától helyre kellene állnia, de nem áll helyre → keressen jövőbeli időbélyeget + olyan olvasási útvonalat, amely frissíti a lejárt állapotot. A végleges státuszok kézi módosítást igényelnek.

---

## A modell nem elérhető

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` alapértelmezés szerint ki van kapcsolva, és újraindítás nélkül engedélyezhető. A megmaradt, egykulcsos OpenAI kapcsolatokra és a kompatibilis kapcsolatokra vonatkozik, amelyek ellenőrizhető upstream csevegési befejezési vagy válaszvégponttal rendelkeznek. Az explicit HTTP 404-nek pontosan azonosítania kell a felfelé irányuló felé küldött modellt. Két független kérés 24 órán belül megerősíti az adott kapcsolat, revízió, végpont és modell hiányát. A megerősítés 30 nappal a második megfigyelés után jár le. Az ugyanarra a hatókörre elfogadott sikeres válasz törli azt, és a hitelesítő adatok vagy a végpont módosításai új verziót adnak a frissített kapcsolatnak. A szondák továbbra is ellenőrizhetik a modellt, és hibáik nem járulnak hozzá a megerősítéshez.

Az útválasztás átugorja a megerősített célokat, és továbbra is választhat másik kapcsolatot vagy kombinált célpontot. Ha a megerősített távollét miatt egyetlen cél sem marad jogosult, a közvetlen csevegés `404 model_not_found` értéket adja vissza. A lejárat soha nem ad ügyféloldali `Retry-After`. A katalógus láthatóságát és a szokásos lehűléseket külön kezeljük.

<a id="runtime-state--agent-quick-reference"></a>

## Futásidejű állapot — ügynök gyorsreferencia

> Szó szerint átkerült `AGENTS.md` → „Resilience Runtime State” (PR #12743) állományból, így az ügynöki útmutató a 40 000 kontextusköltségvetés alatt marad. Ez a fenti szakaszok összesített, ügynökre néző képe; a számozott szakaszok továbbra is a teljes referencia.

OmniRoute három kapcsolódó, de különálló átmeneti meghibásodási mechanizmusa van. Tartsa külön a hatókörüket az útválasztási viselkedés hibakeresésekor. Tekintse meg a [3 rétegű rugalmassági diagramot](../diagrams/exported/resilience-3layers.svg) (forrás: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) egy áttekinthető térképért.

### Szolgáltató áramköri megszakító

**Hatály** : teljes szolgáltató, pl `glm`, `openai`, `anthropic`.

**Cél** : hagyja abba a forgalom küldését egy olyan szolgáltatónak, amely ismétlődően meghibásodik a upstream/service szinten, így egy egészségtelen szolgáltató nem lassít le minden kérést.

**Végrehajtás** :

- Alaposztály: `src/shared/utils/circuitBreaker.ts`
- Chat gate/execution vezetékek: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Futásidejű állapot API: `src/app/api/monitoring/health/route.ts`
- Megosztott burkolatok: `open-sse/services/accountFallback.ts`
- Megmaradt állapottábla: `domain_circuit_breakers`

**államok** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: normál forgalom megengedett.
- `DEGRADED`: a korai figyelmeztető sáv — meghibásodása átlépte a degradációs küszöböt, de még nem a megszakítási küszöböt; a forgalom továbbra is folyik, a műszerfalakon megjelenik a figyelmeztetés. Egy érvényes kapcsolatteszt vagy egy csendes ablak új hiba nélkül visszaadja `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` van az ablak).
- `OPEN`: a szolgáltató ideiglenesen le van tiltva; a hívók szolgáltatói áramkör nyitott választ kapnak, vagy a kombinált útválasztás egy másik célpontra ugrik.
- `HALF_OPEN`: a visszaállítási időtúllépés lejárt; lehetővé teszi a vizsgálati kérelmet. A siker bezárja a megszakítót, a kudarc újra kinyitja.

**Defaults** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, consumed via `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` in `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` in `src/sse/handlers/chatHelpers.ts`). The whole-provider breaker runs on `circuitBreakerThreshold` / `circuitBreakerReset`:

| Profil    | degradálódik at | nyit (`circuitBreakerThreshold`) | visszaállítás (`circuitBreakerReset`) |
| --------- | --------------: | -------------------------------: | ------------------------------------: |
| OAuth     |             `5` |                              `8` |                                 `60s` |
| API kulcs |             `7` |                             `12` |                                 `30s` |

A `local` profil (`2` errors / `15s`) is létezik `PROVIDER_PROFILES`-ben, de ez nincs bekötve a megszakítóba: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) csak `oauth` vagy `apikey` paramétereket fogadja el, `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) pedig e kettő közül az egyiket adja vissza (a nem regisztrált szolgáltatók `apikey` kapják).

`PROVIDER_PROFILES` definiálja `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) és `providerCooldownMs` (5/10/1 min) — OAuth/API key/local is, ahol a helyi értékek ugyanazon okból inertek, mint fent: ezek adják a teljesítményt a** ablakkapu a globális szolgáltatói lehűlésben** (`PROVIDER_COOLDOWN_ENABLED`, alapértelmezett kikapcsolva) — a szolgáltató szintű bejegyzés `open-sse/services/providerCooldownTracker.ts` -ben csak `providerFailureWindowMs` belüli `providerFailureThreshold` meghibásodások után számít hűtésnek, majd `providerCooldownMs` esetén hűt. Ezek NOT az élő megszakító küszöbértékei — nem hangolják őket, várva a megszakító viselkedését. Minden alapértelmezett érték felülírható a `OMNIROUTE_PROVIDER_BREAKER_*` és `OMNIROUTE_CIRCUIT_BREAKER_*` env vars segítségével; a futásidejű pontosságú referenciatábla `docs/architecture/RESILIENCE_GUIDE.md`-ban él.

Csak a szolgáltatói szintű hibaállapotok kapcsolhatják ki a szolgáltatói megszakítót:

```ts
(408, 500, 502, 503, 504);
```

Ne kapcsolja ki a teljes szolgáltató megszakítóját normál account/key/model hibák esetén, mint például a legtöbb `401`, `403` vagy `429` eset. Ezek általában a kapcsolat lehűléséhez vagy a modellzáráshoz tartoznak. Az általános API-kulcs-szolgáltató `403` helyreállíthatónak kell lennie, kivéve, ha terminális provider/account hibának minősül.

A megszakító lusta helyreállítást használ, nem háttéridőzítőt. Amikor `OPEN` lejár, az olyan olvasmányok, mint `getStatus()`, `canExecute()` és `getRetryAfterMs()`, az állapotot `HALF_OPEN`-re frissítik, így az irányítópultok és a kombinált építőjelöltek nem zárnak ki örökre egy lejárt szolgáltatót.

### Csatlakozás lehűlés

**Hatály** : egy szolgáltató connection/account/key.

**Cél** : ideiglenesen kihagy egy rossz key/account miközben lehetővé teszi, hogy ugyanazon szolgáltató más kapcsolatok továbbra is kiszolgálják a kéréseket.

**Végrehajtás** :

- Write/update elérési út: `src/sse/services/auth.ts::markAccountUnavailable()`
- Számla selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Lehűlési számítás: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Beállítások: `src/lib/resilience/settings.ts`

Fontos mezők a szolgáltatói kapcsolatoknál:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

A fiók kiválasztása során a kapcsolat kimarad, ha:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

A lehűlés is lusták: ha `rateLimitedUntil` a múltban van, a kapcsolat újra használhatóvá válik. Sikeres használat esetén `clearAccountError()` törli `testStatus`, `rateLimitedUntil`, hibamezőket és `backoffLevel` mezőket.

A kapcsolat alapértelmezett lehűtési viselkedése:

- OAuth alaphűtés: `5s`.
- API-kulcsos alaphűtés: `3s`.
- A `429` API-kulcsnak előnyben kell részesítenie az upstream újrapróbálkozási tippeket (`Retry-After`, reset headers vagy elemezhető visszaállítási szöveg), ha rendelkezésre állnak.
- Az ismétlődő helyreállítható hibák exponenciális visszalépést használnak:

```ts
baseCooldownMs * 2 ** failureIndex;
```

A mennydörgés elleni csordavédő megakadályozza, hogy ugyanazon a csatlakozáson fellépő egyidejű meghibásodások ismételten meghosszabbítsák a lehűlést vagy duplán növeljék `backoffLevel`.

A terminálállapotok nem lehűtések. `banned`, `expired` (amely csak N korlátos újrapróbálkozás után válik terminállá `EXPIRED_RETRY_MAX` keresztül), és `credits_exhausted` elérhetetlen marad mindaddig, amíg credentials/settings meg nem változik, vagy egy operátor vissza nem állítja őket. Ne írja felül a terminálállapotokat tranziens lehűlési állapottal.

### Modellzárás

**Hatály** : szolgáltató + kapcsolat + modell.

**Cél** : kerülje a teljes kapcsolat letiltását, ha csak egy modell nem érhető el, vagy az adott kapcsolathoz korlátozott a kvóta.

Példák:

- A modellenkénti kvótaszolgáltatók `429` adják vissza.
- Helyi szolgáltatók visszaküldik `404` egy hiányzó modellért.
- Szolgáltatóspecifikus mode/model -engedélyhibák, például kiválasztott Grok módok.

A modellzárolás `open-sse/services/accountFallback.ts` ban működik, és lehetővé teszi, hogy ugyanaz a kapcsolat továbbra is kiszolgáljon más modelleket.

### Hibakeresési útmutató

- Ha egy szolgáltató összes kulcsát kihagyja, ellenőrizze a szolgáltató megszakító állapotát és az egyes kapcsolatok `rateLimitedUntil`/`testStatus` értékét.
- Ha egy szolgáltató véglegesen kizártnak tűnik a visszaállítási ablak után, ellenőrizze, hogy a kód a nyers `state` olvassa-e `getStatus()`/`canExecute()` használata helyett.
- Ha az egyik szolgáltatói kulcs meghibásodik, de a többinek működnie kell, előnyben részesítse a kapcsolat lehűlését a szolgáltatói megszakító helyett.
- Ha csak egy modell hibásodik meg, előnyben részesítse a modellzárolást a csatlakozás lehűtésével szemben.
- Ha egy állapot helyreáll, akkor rendelkeznie kell egy jövőbeli timestamp/reset időtúllépéssel és egy olvasási útvonallal, amely frissíti a lejárt állapotot. Az állandó állapotokhoz manuálisan kell módosítani a hitelesítési adatokat vagy a konfigurációt.

---

## TLS-ujjlenyomat és stealth

A szolgáltatóspecifikus stealth-technikák (JA3/JA4, CCH, obfuszkáció) külön dokumentációban szerepelnek — lásd: `docs/security/STEALTH_GUIDE.md` (git; nem fordul bele a `/docs`-ba).

---

## Ellenállóképesség-tesztelés (8. fázis · C blokk)

Az ellenállóképességi logika egységtesztjein túl három teszt valós terhelési/hibahelyzetekben is megvizsgálja a futtatókörnyezetet (mindegyik integrációs/éjszakai teszt — egyik sem blokkolja a PR-eket):

| Teszt       | Leírás                                                                                                                                                                                                                                   | Futtatás                                  |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| Chaos       | Hamis upstream csomópont valós késleltetést/resetet/időtúllépést/503-as hibát injektál; ellenőrzi, hogy a circuit breaker kinyit és helyreáll, valamint hogy a `checkFallbackError` az 503-at helyreállítható fallback-ként osztályozza. | `RUN_CHAOS_INT=1 npm run test:chaos`      |
| Heap-growth | ~500 stream `createSSEStream`-enként `--expose-gc` alatt; hibát jelez, ha a heap a plafon fölé nő (OOM-védelem, #3069).                                                                                                                  | `npm run test:heap`                       |
| k6 soak     | Tartós terhelés a `/api/monitoring/health` végpont ellen; p95-/hibaküszöbök.                                                                                                                                                             | `k6 run tests/load/k6-soak.js` (éjszakai) |

Az orchestrációt a `.github/workflows/nightly-resilience.yml` végzi (cron + dispatch). Az alapértelmezett `test:integration` futtatásban a chaos és a heap teszt automatikusan kihagyja magát (`RUN_CHAOS_INT`/`--expose-gc` nélkül).

---

## Lásd még

- [Architektúra-útmutató](./ARCHITECTURE.md) — Rendszerarchitektúra és belső működés
- [Felhasználói útmutató](../guides/USER_GUIDE.md) — Szolgáltatók, kombók, CLI-integráció
- [Auto-Combo motor](../routing/AUTO-COMBO.md) — 16 faktoros pontozás, módcsomagok
