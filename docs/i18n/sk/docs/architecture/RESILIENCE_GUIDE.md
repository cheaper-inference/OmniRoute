# Resilience Guide (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute má tri odlišné, ale súvisiace mechanizmy odolnosti. Každá má iný rozsah a účel. Pri ladení smerovania ich držte oddelene.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Zdroj: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Prepínače prednosti Env-vs-dashboard pre odolnosť.** Voliteľná odolnosť prepína nasadená z prostredia — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — poskytuje iba _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Boolean pretrvával v `resilienceSettings` (Dashboard →** Nastavenia → Resilience** / `PATCH /api/resilience`, uložený v `key_value`) víťazí nad hodnotou env: normalizácia (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) udržiava uloženú boolovskú hodnotu vždy, keď existuje. Nastavenie takejto env var na `true` v nasadení, kde je už uložený dashboard `false` preto nič nezmení — prepnite prepínač** Nastavenia → Resilience** (alebo vymažte uložené pole).

## 1. Istič poskytovateľa

**Rozsah:** celého poskytovateľa (napr. `glm`, `openai`, `anthropic`).

**Účel:** zastaviť odosielanie prevádzky poskytovateľovi, ktorý opakovane zlyháva na úrovni upstream/service.

**Implementácia:**

- Základná trieda: `src/shared/utils/circuitBreaker.ts`
- Elektroinštalácia: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Stav API: `GET /api/monitoring/health`
- Resetovať API: `POST /api/resilience/reset`
- Obaly: `open-sse/services/accountFallback.ts`
- DB tabuľka: `domain_circuit_breakers`

**štáty:**

- `CLOSED` — povolená bežná premávka
- prevádzka `DEGRADED` — je stále povolená, ale sledujú sa zvýšené zlyhania poskytovateľa; vráti sa k `CLOSED` pri dostatočnom počte úspechov, pri platnom teste pripojenia alebo po najdlhšom podržaní `OPEN` pre posledný druh zlyhania (jeho hodnota `cooldownByKind`, inak `resetTimeout`, × `maxBackoffMultiplier`, aspoň jedno cooldown) bez nového zlyhania
- poskytovateľ `OPEN` — dočasne zablokovaný; kombinované smerovanie ho preskočí
- `HALF_OPEN` — uplynul časový limit resetovania; žiadosť o sondu povolená

**Konfigurovateľné predvolené hodnoty (`open-sse/config/constants.ts`, zobrazené v nastaveniach ovládacieho panela → → Odolnosť):**

| triedy   | Degradovaný pri | Otvára sa o | Resetovať časový limit |
| -------- | --------------- | ----------- | ---------------------- |
| OAuth    | 5 porúch        | 8 porúch    | 60. roky               |
| API kľúč | 7 porúch        | 12 porúch   | 30-te roky             |

`degradationThreshold` riadi, kedy poskytovateľ zadá `DEGRADED`; `failureThreshold` ovláda, keď sa otvorí a preskočí. `PROVIDER_PROFILES.local` (2 zlyhania / 15 s) je definované v `open-sse/config/constants.ts` ale** ešte nie je zapojené** : `getProviderCategory()` vracia iba `oauth` alebo `apikey`, takže lokálni poskytovatelia používajú profil kľúča OAuth alebo API.

**Cestovné kódy:** iba stavy na úrovni poskytovateľa `[408, 500, 502, 503, 504]`. Urobte NOT trip pre chyby na úrovni účtu (väčšina 401/403/429 — patrí do cooldownu alebo lockoutu).

**Lenivé zotavenie:** keď `OPEN` vyprší, `getStatus()`, `canExecute()`, `getRetryAfterMs()` obnoví stav na `HALF_OPEN`. Rovnaké čítanie (a ďalšie zlyhanie) rozpadne zastaraný `DEGRADED` späť na `CLOSED`. Nie je potrebný žiadny časovač na pozadí.

---

### Prihlásenie sa do globálneho Cooldown poskytovateľa (window gate)

štvrtý,** prihlásiť sa** vrstva (`PROVIDER_COOLDOWN_ENABLED`, predvolene** vypnuté** ) uchováva pamäť krížových požiadaviek o zlyhaných poskytovateľoch v `open-sse/services/providerCooldownTracker.ts`, konzultovanú s kombinovaným cieľovým rozlíšením, takže po sebe idúce kombinované požiadavky prestanú znova chodiť po poskytovateľovi, ktorý práve zlyhal. Položky na úrovni poskytovateľa rešpektujú bránu okna `PROVIDER_PROFILES` :

| Profil   | cesty po (`providerFailureThreshold`) | vnútri (`providerFailureWindowMs`) | chladí pre (`providerCooldownMs`) |
| -------- | ------------------------------------: | ---------------------------------: | --------------------------------: |
| OAuth    |                                  `10` |                            `15min` |                            `5min` |
| kľúč API |                                  `15` |                            `30min` |                           `10min` |

Poskytovateľ je pod prahovou hodnotou** nie** považované za chladenie; úspech otvára okno. Položky na úrovni pripojenia (`provider:connectionId`) namiesto toho ponechajú exponenciálne stiahnutie `minRetryCooldownMs → maxRetryCooldownMs`. Prepíše: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Regresná stráž: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Ochladenie pripojenia

**Rozsah:** jediný poskytovateľ connection/account/key.

**Účel:** preskočte jeden chybný kľúč, zatiaľ čo ostatné pripojenia pre toho istého poskytovateľa budú naďalej slúžiť.

**Implementácia:**

- Označiť nedostupné: `src/sse/services/auth.ts::markAccountUnavailable()`
- Výber: `getProviderCredentials*` v rovnakom súbore
- Cooldown calc: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Nastavenia: `src/lib/resilience/settings.ts`

**Polia na pripojenie:**

- `rateLimitedUntil` — časová pečiatka, kým nevyprší cooldown
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — počítadlo exponenciálneho odstúpenia

**Predvolené cooldowny:**

- základ OAuth : 5 s
- Základ API kľúča: 3 s
- API-key 429: preferuje upstream `Retry-After` /reset headers/parseable resetovací text
- Ústup: `baseCooldownMs * 2 ** failureIndex`

**Oneskorenie opakovania podľa poskytovateľa.** Stránka s podrobnosťami o poskytovateľovi má a** Opakovať oneskorenie** vyberte (Auto, 15 s až 1 h). Ušetrí `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, až `PATCH /api/resilience`). Keď chyba rýchlostného limitu nenesie žiadnu nápovedu k opakovanému pokusu smerom nahor, táto hodnota nahradí škálované stiahnutie pre poskytovateľa a nastaví `backoffLevel` na 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Priorita pre chybu s obmedzenou rýchlosťou, najskôr najvyššia: nápoveda k opakovanému pokusu smerom nahor, potom `providerSpecificData.rotationOverrides.rateLimitResetSeconds` pre každé pripojenie, potom oneskorenie opakovania podľa poskytovateľa, potom env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS` a potom škálované stiahnutie. Auto odstráni pole. Ovplyvňuje iba dôvod obmedzenia rýchlosti, nikdy nie koncové stavy.

**Interný strop `Retry-After` na poskytovateľa.** Voliteľné `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (celé číslo, 1–2592000, `PATCH /api/resilience`, predvolene prázdne) ohraničuje interné čakanie NEW, ktoré pochádza z upstream hlavičky `Retry-After` : chladenie connection/model v `checkFallbackError()`, interné čakanie načítané cestami chýb streamovania a nestreamingu (`internalRetryAfterMs`), pauza stavu kľúča a ochladzovanie Codex Rozloží sa na efektívny profil ako `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). pravidlá:

- Iba čakania vytvorené po uložení nastavenia sú obmedzené; už uložené cooldowny vypršia v pôvodnom čase.
- Pri nastavenom strope sa `Retry-After` číta striktne: kladné celé sekundy alebo budúci dátum HTTP. `60junk`, `-1`, `0`, `1.5` a dátumy vypršania platnosti sa zahodia a platný `X-RateLimit-Reset` potom stále platí s pôvodným trvaním (nikdy nie je obmedzený).
- Explicitné doladenia pravidiel, denné (TPD), týždenné a relačné kvótové cesty, body/`RetryInfo` tipy a syntetické preformulovanie brány si zachovávajú svoje vlastné termíny.
- `Retry-After` odoslaná späť klientom nie je obmedzená týmto nastavením, či už s hodnotou alebo bez nej, pri chybách streamovania aj nestreamingu: zostáva tak, ako bola odoslaná upstreamom, podlieha iba `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Poskytovateľ bez hodnoty presne zachováva predchádzajúce správanie. Neexistuje žiadny príznak funkcie.

**Strážca stáda proti hromom:** zabraňuje súbežným poruchám v dôsledku nadmerného ochladzovania alebo dvojitého zvýšenia `backoffLevel`.

**429-ky s limitom súbežnosti nestúpajú po rebríku.** `429` ktorého telo hlási limit súbežnosti ("príliš veľa súbežných požiadaviek", "limit súbežnosti", "limit paralelných požiadaviek", GLM `并发数过高`), znamená, že účet je v poriadku, ale je zaneprázdnený. `checkFallbackError()` vráti dôvod `concurrency_limited`: teraz prepnite na ďalšie pripojenie, schlaďte toto na pevné `CONCURRENCY_LIMIT_COOLDOWN_MS` (1 s) alebo nápovedu na opakovanie, ponechajte `backoffLevel` nezmenené a nastavte `skipProviderBreaker`. Explicitné telo kvóty stále vyhráva, takže telo, ktoré sa tiež zhoduje so vzorom kvóty, zostáva verdiktom kvóty. Detekcia: `looksLikeConcurrencyLimit()` v `src/shared/utils/classify429.ts`; verdikt: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` ( `FailureKind` ističa) sa nemení a pre tieto telá stále číta `rate_limit`.

**Zastavenie streamovaného obsahu neochladzuje účet.** Keď sa strážca zastavenia obsahu (`open-sse/utils/streamHandler.ts`) vzdá prúdu, ktorý včas neodoslal žiadny výstup modelu, `markAccountUnavailable()` zaznamená chybu pripojenia, ale nenastaví žiadne cooldown: zastavenie patrí k tejto požiadavke, najčastejšie ide o dlhé uvažovanie bez výstupu. Operátori sa môžu znova prihlásiť pomocou `resilienceSettings.streamStallCooldown.enabled` (predvolené `false`).

**Signál latencie aktivácie pre výber účtu `p2c`.** Každý odoslaný pokus zaznamenáva svoj čas do prvého bajtu a výsledok na pripojenie (a na model + pripojenia) v pohyblivom okne v pamäti: posledných 20 vzoriek do 15 minút (`open-sse/services/connectionLatencyTracker.ts`, zaznamenané z `safeLogEvents()` v `src/sse/handlers/chatHelpers.ts`). Keď je `resilienceSettings.p2cLatency.weight` nad `0` (rozsah 0-20, predvolené `0` = vypnuté), `compareP2CConnections()` v `src/sse/services/auth.ts` pripočítava až `weight` bodov ku každému kandidátovi z dvojice. Polovica z toho pochádza z latencie ako pomeru k rýchlejšiemu kandidátovi (dvakrát pomalšie trvá celá polovica) a polovica z miery chybovosti. Termín platí len vtedy, keď majú obaja kandidáti aspoň 3 vzorky, takže nové účty nie sú penalizované a jeho strop zostáva pod sankciami za zablokovanie a vyčerpanie kvóty. Toto pravidlo znamená, že pomalý účet vyhráva remízu proti účtu, ktorý nikdy nebol vyskúšaný, takže nevyskúšaný nikdy nedostane prvé vzorky. `p2cLatency.oneSidedFloorMs` (rozsah 0 – 600 000, predvolená hodnota `0` = vypnutá) volí jednostranné porovnanie: keď má iba jeden kandidát 3 vzorky, dostane penalizáciu za latenciu, ak je jeho priemerné TTFB nad úrovňou podlahy, merané oproti spodnej hranici (dvojnásobok minimálnej hodnoty zaberá celú polovicu), plus jej polovica chybovosti. Nevyskúšaný kandidát nie je nikdy potrestaný. Nepridáva žiadny vlastný okruh: zlyhávajúce účty sú stále riešené vrstvami cooldown, lockout a breaker. Nastavte ho pomocou `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` alebo `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }`, aby ste pridali jednostrannú podlahu.

**Rámce zdôvodňovania reštartujú rozpočet zastavenia obsahu.** Model uvažovania môže myslieť celé minúty pred prvým viditeľným tokenom: Claude streamuje rámce `thinking_delta`, ktorých text myslenia môže byť prázdny, a Responses API streamuje jednu položku uvažovania za druhou. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) rozpoznáva tieto snímky a strážny pes pri každom obnoví svoj rozpočet namiesto zrušenia kola. Stále nie sú výstupom modelu, takže zákruta, ktorá končí iba uvažovaním, je stále hlásená ako prázdna a zákruta, ktorá zastaví uvažovanie a vysiela iba tlkot srdca, stále vypne strážneho psa.

Binárne rámce `reasoningContentEvent` Kiro s neprázdnym podpisom zachovávajú túto uvažovaciu aktivitu prostredníctvom vykonávateľa ako prázdnu deltu `reasoning_content`. Podpis sa nepreposiela. Metadáta, neúplné rámce a prázdne podpisy nereštartujú obsahový rozpočet; stále platí časový limit nezávislého aktívneho prúdu a zrušenie klienta (`open-sse/executors/kiro/reasoning.ts`).

**Koncové stavy (chladenia NOT ):**

- `banned` — nastavená detekciou zakázaného kľúčového slova / zákazu účtu (pozri [BAN_DETECTION](../security/BAN_DETECTION.md) ). Odmietnutia na základe požiadavky (`request_rejected`, napr. Anthropic OAuth 403 „Požiadavka nie je povolená“) ju nikdy nenastavujú: počítajú sa na pripojenie a model a vyraďujú tento model z rotácie s rastúcim ochladením obmedzeným na `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h), alebo ochladzujú pripojenie, keď nie je známy žiadny model — `open-sse/services/requestRejectedStreak.ts`
- `expired` (prechody na terminál po obmedzených opakovaniach — `EXPIRED_RETRY_MAX = 3` s exponenciálnym stiahnutím — takže prechodné chyby OAuth sa môžu samy vyliečiť pred trvalou deaktiváciou účtu)
- `credits_exhausted`

Tieto pretrvávajú, kým sa nezmenia poverenia alebo kým ich operátor neresetuje. Neprepisujte stavy terminálov prechodným stavom ochladzovania.

**Lenivé zotavenie:** keď sa `rateLimitedUntil` pominie, pripojenie sa znova stane spôsobilým. Pri úspešnom použití `clearAccountError()` vymaže všetky chybové polia.

### Odhlásenie chladenia podľa pripojenia (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` udržiava spojenie smerovateľné počas každého prechodného zlyhania. Chyba sa stále zaznamenáva (`lastError`, `errorCode`), ale:

- pretrvávajúce ochladzovanie sa nikdy neudrží: `buildMergedConnectionUpdate()` v `src/lib/db/providers.ts` klesne budúce `rateLimitedUntil`, prechodné `testStatus` (`unavailable` / `rate_limited`) a `backoffLevel` cez `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), podľa toho, ktorý zapisovač ich vytvoril; `setConnectionRateLimitUntil()` je neoperácia;
- povolením príznaku sa vymaže to, čo už bolo zachované, a `clearCoolingForOptedOutConnections()` pri spustení zametie takéto riadky;
- uzamknutia modelu (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex podriadené (codex/spark) cooldowny, istič s rozsahom pripojenia, kombinovaný sledovač ochladzovania na pripojenie, blok semaforu účtu a upstream pauzy správcu rýchlostných limitov – všetky čítacie `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2s cache).

Stavy terminálu (`banned`, `expired`, `credits_exhausted`, `deactivated`) stále vypínajú pripojenie, a tak isto aj ochrana výdavkov Claude „blokovať dodatočné používanie“ (`lastErrorSource: "extra_usage"`), čo je skôr politika operátora ako chladenie. Mechanizmy na úrovni poskytovateľa (istič poskytovateľa, chladiace okno poskytovateľa) nie sú ovplyvnené.

### Claude OAuth use wall: resetovanie limitu relácie + s nižšou prioritou

**Rozsah:** jedno pripojenie predplatného Claude (OAuth). Obe funkcie sú** opt-in na pripojenie** (Upraviť sekciu spojenia → Claude → `lowPriorityMode` / `autoLimitReset` v `providerSpecificData`, obe sú predvolene vypnuté) a zrkadliť príkazy Claude Code a `/low-priority` `/limit-reset` (zmluva vedenia zachytená zo Claude Code 2.1.263).

**Implementácia:**

- Klasifikácia odozvy štátneho stroja + : `open-sse/services/claudeLowPriority.ts`
- Resetovať klienta status/claim : `open-sse/services/claudeLimitReset.ts`
- Hák vykonávateľa (vloženie hlavičky + zopakovanie rovnakého účtu): `open-sse/executors/base.ts::execute()`
- Trvalosť prihlásenia: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Spúšťač:** 5-hodinová zábrana používania — a `429` ktorej hlavičky nesú `anthropic-ratelimit-unified-status: rejected`, a ak je účet vhodný, `anthropic-ratelimit-unified-slow-offer: treatment`. Pred prvou stenou 429 sa nič neposiela; zhluk 429 bez zjednotených hlavičiek prechádza normálnou cestou ochladzovania.

**Pruh s nižšou prioritou** (`lowPriorityMode`):

- Na stene 429 vykonávateľ prijme ponuku a okamžite to zopakuje** rovnaký** účet so `anthropic-usage-limit: slow`; jazdný pruh zostane aktívny až do ohláseného `anthropic-ratelimit-unified-reset` (+ 60s milosť) a každá požiadavka v tomto okne nesie hlavičku. Zachytená 429 nikdy nedosiahne `handleChatCore`, takže spojenie je** nie** vloží do cooldownu a neotáča sa.
- `anthropic-ratelimit-unified-slow-status` na neskoršie odpovede: `active` / `not_needed` udržať jazdný pruh; `slot_busy` (429) alebo `529` počkajte `anthropic-ratelimit-unified-slow-retry-after` servera (predvolené 20 s, svorka 5–600 s, ± 30 % jitter) a skúste to znova, ohraničené `anthropic-ratelimit-unified-slow-max-wait` (predvolená 20 min, svorka 1 min – 6 h) —, kým sa dráha končí a 10-minútové chladiace bloky opätovného prijatia. Čakanie je navyše obmedzené tým, čo zostáva z vlastného upstream-start timeoutu požiadavky (`resolveFetchStartTimeout`, predvolene 10 min) mínus 5 s rezerva: bez tohto limitu by 20-minútové predvolené maximálne čakanie prežilo požiadavku a spánok by bol prerušený uprostred čakania, pričom namiesto elegantného `max_wait` off end + by sa objavil `TimeoutError`.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, prevrátenie okna o 5 hodín alebo `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (ktoré to ukončí ako `extra_usage` v akomkoľvek stave, keďže zaplatená nadváha teraz pokrýva stenu) ukončí jazdný pruh; odozva potom prúdi do normálnej dráhy ochladzovania. `budget_exhausted` sa zapamätá až do ohláseného resetovania rozpočtu (≤ 8 dní).
- Kontrola steny prebieha po vlastných 400 pokusoch vykonaných v rámci jednotlivých pokusov (úpravy kontextu, svorky thinking/effort, automatické učenie parametrov), takže stena 429, ktorá sa objaví iba pri jednom z týchto pokusov, je stále zachytená namiesto toho, aby dosiahla cestu ochladzovania.
- Stav je v pamäti na pripojenie (reštart stojí jednu stenu navyše 429 na opätovné prijatie).

**Resetovanie limitu relácie** (`autoLimitReset`, vyskúšané pred jazdným pruhom, keď sú obe zapnuté):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` blok; keď `arm: "reset"` a `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` s `{ "program": "juniper_tide" }` (organizácia UUID z `providerSpecificData.organizationUUID`, bootstrap záložný).
- `result: reset|not_limited` → požiadavka sa zopakuje plnou rýchlosťou (žiadna pomalá hlavička). `already_used` / `not_offered` memoise `next_available_at` (predvolené jeden týždeň); akékoľvek zlyhanie ustúpi o 15 minút. Reset sa vykonáva raz týždenne a stále sa počíta do týždenného limitu.

Regresné stráže: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Automatická aplikácia bankových resetov

**Rozsah:** pripojenia predplatného Codex a Claude (OAuth).** Prihlásiť sa** : nastavenie `bankedResetAutoApply` je predvolene vypnuté a v režime `dry-run` (Nastavenia → AI → Automatická aplikácia bankových resetov).

**Účel:** utrácať bankové resety samy o sebe, keď účet narazí na obmedzenie používania, namiesto toho, aby ste čakali, kým operátor stlačí tlačidlo „Uplatniť“ na stránke Limity poskytovateľa.

| Typ kreditu (`creditTypes`) | Čo je vykúpené                                  | Kde to beží                                                                         |
| --------------------------- | ----------------------------------------------- | ----------------------------------------------------------------------------------- |
| `codexCredits`              | Codex resetovať kredity                         | práca na pozadí, každých 60 s                                                       |
| `claudeCredits`             | Claude bankové granty (`GRANT` kredity)         | práca na pozadí, každých 60 s                                                       |
| `claudeSessionReset`        | Claude reset týždenného limitu relácie (vyššie) | cestu žiadosti prostredníctvom rovnakých pravidiel ako prepínač pre jednotlivé účty |

**Implementácia:**

- Čisté rozhodnutie (jedno pravidlo nastavené pre obe cesty): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Úloha na pozadí: `src/lib/services/bankedResetAutoApply.ts` (začatá v `src/instrumentation-node.ts`)
- Claude brána request-path: `src/lib/usage/claudeSessionResetPolicy.ts`, zaregistrovaná cez `setClaudeLimitResetPolicy()` v `open-sse/services/claudeLimitReset.ts`
- História, čiapky a webhook: `src/lib/usage/bankedResetAudit.ts`
- História API: `GET /api/settings/banked-reset-auto/history?limit=50` (autorizácia správy)

**Poradie rozhodovania** (prvé chybné pravidlo je zaznamenaný dôvod):

1. Funkcia je vypnutá, typ kreditu je vypnutý alebo účet je mimo rozsahu (`accountScope` `all` / `selected` plus mapa `connections` pre jednotlivé účty).
2. Mimo voliteľného plánu UTC (`startHourUtc` > `endHourUtc` prekročí polnoc).
3. Obmedzenia za posledných 24 hodín: `maxPerAccountPerDay` (1), `maxPerDay` (3) a `minSpacingMinutes` (30) medzi akýmikoľvek dvomi vyplateniami.
4. Spúšťač: zamurované okno `session` alebo `weekly` (prečítané z `getQuotaWindowStatus().reachedThreshold`, nie `isAccountQuotaExhausted()`, ktoré hlási účet iba s každým stráveným oknom) alebo kredit, ktorý vyprší do `expiringCreditHours` (24) na účte, ktorý použil aspoň `expiringCreditMinUsedPercent` (50).
5. Ochrana s prirodzeným resetom: preskočte, keď sa zamurované 5-hodinové okno resetuje v rámci `sessionResetGuardMinutes` (90), alebo zamurované týždenné okno v rámci `weeklyResetGuardHours` (12).
6. Týždenné minimum: preskočte 5-hodinový reset, keď je týždenný zostávajúci čas pod `weeklyFloorPercent` (10).
7. režim `last-resort` : preskočte, kým na inom účte v rozsahu od rovnakého poskytovateľa zostáva v oboch oknách aspoň `poolHeadroomPercent` (10). Spúšťače uplynutia platnosti kreditu to obchádzajú.
8. `dry-run` zaznamená rad a nič nevykúpi; `last-resort` a `eager` vykúpiť.

Chýbajúce údaje o kvóte nikdy neumožnia uplatnenie: preskočí neznámy čas resetovania alebo týždenné používanie.

**reset relácie Claude :** s vypnutou funkciou alebo vypnutou `claudeSessionReset` sa prepínač `autoLimitReset` pre jednotlivé účty rozhoduje presne ako predtým. Keď sú obe zapnuté, táto funkcia nahrádza prepínače pre jednotlivé účty: príslušný účet si môže nárokovať len vtedy, keď to pravidlá povoľujú, a v režime `dry-run` nevzniká žiadny nárok.

**Bezpečnosť:** úloha uplatní najviac jeden kredit na jeden tick, rozhodne sa pred uvedením kreditov (vynechaný účet sa nikdy neuvádza), používa kľúče idempotencie `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` a odloží účet na 1 hodinu po neúspešnom zaradení alebo preplatení. Každé rozhodnutie o spätnom odkúpení, neúspechu a suchom teste sa zapíše do `audit_log` (`action: "bankedReset.redeem"`, žiadne tokeny alebo kreditné ID); čiapky sa počítajú z týchto riadkov, takže prežijú reštarty. Úspešné odkúpenia tiež spúšťajú webhook `provider.reset_redeemed`.

Regresné stráže: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Afinita k relácii (#7274)

**Rozsah:** jedna relácia klienta ( hlavička `X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ) pripojená k jednému pripojeniu, napr** akékoľvek** poskytovateľa.

**Účel:** ponechajte viacotáčkového agenta (Claude Code, pomocníka, vlastných agentov) na rovnakom účte naprieč požiadavkami, čím sa zníži strata kontextu medzi účtami a opakované 429-ky pri studenom štarte u poskytovateľov so stavom relácie podľa účtu.

**Implementácia:**

- rozlíšenie TTL : `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Nové piny: `fill-first`, `priority` a `cost-optimized` pripnú novú reláciu k prvému vhodnému účtu v poradí podľa priority (preskočenie účtov pri ich limite súbežnosti), takže nižšie priority zostanú iba pri zlyhaní. `expiry-first` s `expiryFirstOrder: "deadline"` ho pripojí k účtu, ktorého kvóta sa resetuje ako prvá. Ostatné stratégie účtu a `expiry-first` vo svojom predvolenom poradí `rate` ho pripnú k účtu, ktorý bol naposledy použitý (`startsNewSessionsOnLru()`).
- Extrakcia hlavičky (všeobecná, akýkoľvek poskytovateľ): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Pretrvávajúca tabuľka pinov: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Nastavenie: `sessionAffinityTtlMs` (globálne TTL v ms, `0` deaktivuje) — `src/lib/db/settings.ts`. Premenovaný z Codex-only `codexSessionAffinityTtlMs` migráciou `124_generic_session_affinity_ttl.sql`, ktorá prenáša všetky predtým nakonfigurované Codex TTL ako nové predvolené.

Pred #7274 bolo `resolveSessionAffinityTtlMs()` tvrdo zaplatené na `0` pre každého poskytovateľa okrem `codex`, takže nastavenie TTL (a hlavičky relácií) nemalo žiadny účinok nikde inde, aj keď mechanizmus pripínania a extrakcia hlavičiek už boli agnostické od poskytovateľa. Oprava odstránila tento skorý návrat; TTL sa teraz jednotne vzťahuje na každého poskytovateľa, ktorý bol nastavený globálne nad `0`.

Tri hlavičky s afinitou k relácii sa nikdy neposielajú smerom nahor. Spúšťači — vytvárajú svoje vlastné hlavičky pred smerovaním od začiatku, namiesto toho, aby cez nich prešli hlavičky klienta, takže toto zostáva iba ID vnútornej korelácie.

### Failover po odvolanom poverení (`revokedCredentialFailover`)

**Rozsah:** jedna požiadavka klienta (zdieľa ju každý cieľ kombinovanej požiadavky). Prihlásiť sa; chýba alebo `any-account` zachováva predvolené núdzové prepnutie.

**Účel:** keď účet odpovie s triedou odvolania 401 (`token_invalidated`, `token_revoked`, odmietnutý obnovovací token, deaktivovaný účet), predvolený smerovač prehrá požiadavku na ďalšom účte. V prípade sedadiel OAuth, ktoré zdieľajú jeden predchádzajúci pracovný priestor (napríklad niekoľko miest ChatGPT Business/Team ), sa prehrá konverzácia, ktorá sa začala na odvolanom sedadle na sedadle súrodenca toho istého pracovného priestoru. Operátori, ktorí by radšej uviedli na povrch 401, môžu obmedziť alebo vypnúť toto zlyhanie.

- Nastavenie: `revokedCredentialFailover: { mode, providers }` — `mode` je `any-account` (predvolené), `other-workspace` (preskočenie účtov s rovnakým `providerSpecificData.workspaceId`, hodnotu Codex odošle ako `chatgpt-account-id`) alebo `none` (žiadny iný účet poskytovateľa, klient dostane 401). `providers` prepíše `mode` na ID poskytovateľa. Schéma: `src/shared/validation/settingsSchemas.ts`; rozlíšenie: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Presadzovanie: `src/sse/handlers/chat/revokedCredentialFailover.ts` (klasifikátor a ochrana s rozsahom požiadaviek), zapojené do `handleSingleModelChat` v `src/sse/handlers/chat.ts`. Kombinovaný cieľ, ktorý strážca blokuje, je zodpovedaný lokálne pomocou `revoked_credential_failover_blocked`, kódu s rozsahom požiadavky, takže účet, ktorý nikdy nevytočil, nie je ochladený.
- Zmení sa iba núdzové prepnutie v požiadavke. Odvolaný účet je stále označený `markAccountUnavailable` a obnovovacou cestou ako predtým a neskoršia požiadavka je smerovaná normálne. Účty bez ID pracovného priestoru sa nikdy nepovažujú za zdieľané. použite `none` keď je to príliš tolerantné.

Regresná stráž: `tests/unit/revoked-credential-failover.test.ts`.

### Exkluzívne prenájmy pripojenia spravovanej relácie

**Rozsah:** jedno aktívne spravované HTTP client/session vlastní jedno vhodné pripojenie OmniRoute.

**Účel:** poskytovať trvalé výhradné vlastníctvo pripojenia pre klientov, ktorí potrebujú pevné smerovanie naprieč požiadavkami. To sa líši od afinity relácie, čo je preferencia mäkkej kontinuity: exkluzívny prenájom pretrváva v stave životného cyklu v SQLite, presadzuje jedinečnosť globálneho aktívneho vlastníka a aktívneho pripojenia a odmieta zastaranú generáciu pred odoslaním poskytovateľa.

Funkciu je možné aktivovať pomocou kľúča API. Spravovaný kľúč musí mať rozsah `lease:exclusive` a explicitný neprázdny zoznam `allowedConnections`. Akýkoľvek klient HTTP môže použiť koncový bod životného cyklu; nevyžaduje sa žiadne meno klienta, používateľský agent, poskytovateľ, metóda OAuth ani model. Prenájom vlastní pripojenie, nie model, takže zmena modelu si zachováva záväznosť, zatiaľ čo pripojenie zostáva bežne oprávnené. Normálny model, kvóta, zdravie, cooldown a pravidlá zoznamu povolených zostávajú smerodajné a môžu prejsť z rovnakej generácie na iné bezplatné vhodné pripojenie.

Životný cyklus je `POST /api/v1/session-leases` s akciami JSON `acquire`, `renew` a `release`. Riadené požiadavky na odvodenie predstavujú nepriehľadnú hodnotu `X-OmniRoute-Lease-Owner` a presné `X-OmniRoute-Lease-Generation`. Vlastník používa `vlo_` za ktorým nasleduje 43 znakov base64url; je uložený iba jeho hash SHA-256. Každé konečné odoslanie tiež viaže overený kľúč API ID a aktívne pripojenie ID. Hlavičky riadenia prenájmu sa odstránia z protokolov, zo snímok uchovávaných požiadaviek a z hlavičiek spúšťača v smere prúdu.

Ak má bežné smerovanie vhodných spravovaných kandidátov, ale každý voľný kandidát je obsadený zahraničným aktívnym prenájmom, OmniRoute vráti HTTP `429`, kód nedostupnej kapacity prenájmu, stav čakania na kapacitu a ohraničený `Retry-After` odvodený od najskoršieho relevantného uplynutia platnosti. Bežná prázdna spôsobilosť nie je sporom o prenájme a zachováva si svoju existujúcu sémantiku chyby smerovania.

Súvisiace mechanizmy zostávajú oddelené:

- obsadenosť relácie OAuth je procesná lokálna mäkká distribúcia pre účty OAuth.
- Semafory účtov udeľujú povolenia súbežného spracovania žiadostí a končia, keď sa žiadosť dokončí.
- Exkluzívne lízingy riadených relácií predstavujú trvalé vlastníctvo počas životného cyklu s generačným plotom.

---

## 3. Uzamknutie modelu

**Rozsah:** poskytovateľ + pripojenie + model trojitý.

**Kľúčový rozsah podľa stavu:** zlyhávajúci stav rozhoduje o tom, na ktorý kľúč sa uzamknutie zapíše (`resolveLockoutScope()` v `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — signál kvóty alebo oprávnenia — lock the** kvótová rodina** : pre kódex celý rozsah `codex` / `spark` (každý `gpt-5*` model pripojenia), pre ostatných poskytovateľov `getQuotaScopedModelForProvider()`.
- `404` uzamkne holý model (`getModelLockKey()` zúži `not_found`).
- Akýkoľvek iný stav zlyhania — `5xx` transport/server a vlastný syntetizovaný `502` OmniRoute overenia kvality — uzamkne** presné** iba provider/connection/model tuple. Zlý stream na jednom modeli nie je dôkazom kvóty účtu; pred týmto pravidlom jedna prázdna odpoveď na `codex/gpt-5.6-luna` odstránila každý model `gpt-5*` tohto pripojenia zo smerovania na 2 až 30 minút (eskaluje), pričom jeho kvóta bola nedotknutá.
- Explicitná možnosť `scope` volajúceho vždy vyhráva (Antigravity prejde `"exact"`).

**Účel:** vyhnite sa deaktivácii celého pripojenia, keď je nedostupný iba jeden model alebo je limitovaný kvótami.

**Príklady:**

- Poskytovatelia kvót pre model vracajú 429
- Miestni poskytovatelia vracajú 404 pre jeden chýbajúci model
- Zlyhania povolení mode/model špecifické pre poskytovateľa (napr. režimy Grok )

**Implementácia:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Model Cooldowns Dashboard (v3.8.0)

UI: Nastavenia → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Vypíše aktívne blokovania s: poskytovateľ, pripojenie, model, dôvod, expiresAt. Operátori môžu ručne znova povoliť model z karty.

**REST API:**

- `GET /api/resilience/model-cooldowns` — zoznam aktívnych blokovaní
- znovu povoliť manuálne `DELETE /api/resilience/model-cooldowns` —. Telo: `{provider, connection, model}`. Auth: vedenie.

### Cooldown Manager

UI: Monitorovanie → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Jedna stránka pre každé pripojenie, ktoré je z prechodného dôvodu mimo smerovanie, namiesto otvárania každej stránky poskytovateľa. Zobrazuje zoznam ochladení pripojení, blokovania modelov a stavy terminálov, vymaže ich pre jednotlivé pripojenia, pre výber alebo pre všetky pripojenia poskytovateľa a upravuje najvyladenejšie pravidlá ochladzovania: `streamStallCooldown.enabled` a základné ochladenie OAuth / kľúč API `connectionCooldown` a maximálne kroky stiahnutia (uložené prostredníctvom `PATCH /api/resilience`). Koncové stavy (`banned`, `expired`, `credits_exhausted`) sú tu uvedené, ale nikdy neboli vymazané.

The** Chyba pravidiel cooldown** karta na tej istej stránke upravuje pravidlá pre chyby operátora (`settings.providerErrorRules`) a predvolené nastavenia pre všetkých poskytovateľov (`settings.providerErrorDefaults`) až `PATCH /api/settings` — ako sa zhodujú, nájdete v časti „Pravidlá deklarované operátorom“ v § 7. Trvanie je predvolené (bez explicitného ochladenia), 30 minút, 1 h, 5 h, 24 h alebo vlastné 1 až 43 200 minút (30 dní).

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: manažment):

- `GET /api/resilience/cooldowns[?provider=]` — pripojenia so stavom, zostávajúcim chladením, úrovňou stiahnutia, posledným typom chyby a zablokovaním modelu (žiadne poverenia)
- `POST /api/resilience/cooldowns` — telo `{connectionIds: string[]}` alebo `{all: true, provider?}`; vráti `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Nastavenia uzamknutia UI + obnovenie úspešného rozpadu (v3.8.23)

Uzamknutie modelu prešlo od vždy zapnutého pevne zakódovaného správania k plne konfigurovateľnej, voliteľnej funkcii s vlastnou kartou nastavení a samoupraviteľnou cestou obnovy.

**Karta nastavení:** Nastavenia → Uzamknutie modelu (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`). Toto je** zreteľný** z vyššie uvedeného `ModelCooldownsCard` určeného len na čítanie (ktorý iba _uvádza_ aktívne blokovania) — nová karta _konfiguruje parametre_. Predvolené hodnoty v `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`):

| Nastavenie              | Predvolené                       | Význam                                                              |
| ----------------------- | -------------------------------- | ------------------------------------------------------------------- |
| `enabled`               | `false`                          | Uzamknutie modelu Master Toggle — je** predvolene vypnuté** .       |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Stavy proti prúdu, ktoré sa počítajú ako zlyhanie v rozsahu modelu. |
| `baseCooldownMs`        | `120_000` (120 s)                | Trvanie počiatočného blokovania pri prvom zlyhaní.                  |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Uzáver eskalovaného cooldownu.                                      |
| `maxBackoffSteps`       | `10`                             | Maximálny počet krokov eskalácie exponenciálneho stiahnutia.        |
| `useExponentialBackoff` | `true`                           | Či opakované zlyhania exponenciálne eskalujú cooldown.              |

Nastavenia pretrvávajú cez normálne uloženie nastavení a overujú sa pomocou schémy nastavení odolnosti; svorky karty `baseCooldownMs`/`maxCooldownMs` (so `maxCooldownMs ≥ baseCooldownMs`) a `maxBackoffSteps`.

**Úspech-úpadok zotavenie:** zotavenie je** nie** iba uplynutie platnosti časovača. Zdravá odozva vedie odpočítavanie zlyhania modelu späť, takže model, ktorý sa obnovil v strede okna, prestane eskalovať (a vymaže sa) skôr, ako by to urobil jeho časovač. Pri úspešnom kombinovanom cieli `open-sse/services/combo.ts` zavolá `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`), ktorý** polovice** uložené `failureCount` (`Math.floor(failureCount / 2)`); keď dosiahne `0` záznam uzamknutia sa úplne vymaže. Protistrana `recordModelLockoutFailure()` zvyšuje počet (a eskaluje cooldown) pri zlyhaniach v rámci eskalačného okna. Tento pokles úspechu je navyše k jednoduchému vypršaniu časovača — ktorákoľvek cesta môže znova povoliť model.

### Cross-Key Model Cooldown (prihlásenie, predvolene vypnuté)

**Rozsah:** model poskytovateľa + v rámci každého connection/key daného poskytovateľa.

**Účel:** zabrániť vynásobeniu jediného prechodného výpadku proti prúdu veľkosťou kľúčovej oblasti. Keď niekoľko rôznych kľúčov poskytovateľa odpovedá na rovnaký model prechodnou chybou servera, otáčanie cez zostávajúce kľúče spáli každý pokus o rovnaké zlyhanie. Akonáhle sa strážca spustí, na krátky čas ochladí model na klávesoch ALL, takže smerovanie okamžite prejde na súrodenecký model alebo cieľ; ostatné modely u toho istého poskytovateľa zostávajú oprávnené.

**Implementácia:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), zaznamenané z `markAccountUnavailable()` v `src/sse/services/auth.ts`, konzultované pomocou `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` v `open-sse/services/accountFallback.ts` a vymazané pomocou `clearModelLock()`, `decayModelFailureCount()` (zdravá odpoveď) a `clearAllModelLockouts()`. `scanTransientModelLock()` a pomocník cooldown komba klasifikujú dôvod `cross_key_model_cooldown` ako prechodný pre krátke čakania na opakovanie komba.

**Invarianty:**

- Vypnuté, pokiaľ `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (predvolené `false`).
- Cesty len po >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (predvolené `2`)** zreteľný** `connectionId` s zlyhá pri rovnakom `(provider, model)` s kvalifikačným stavom v rámci `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (predvolené `120000`).
- Jeden kľúč, ktorý opakovane zlyhá, ho nikdy nespustí; poruchové okno sa resetuje, keď sa spustí ochladzovanie.
- `429` sa nikdy nepočíta, aj keď je uvedená; akceptované sú iba prechodné kódy 5xx (predvolené `502,503,504`).
- Trvanie cooldownu je `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (predvolené `45000`); expirácia je lenivá a zastarané failures/entries sú orezané pri čítaní a zápise, s ohraničenou mapou, takže stav nemôže presakovať pamäť.
- Voliteľný filter poskytovateľa: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (kanonické ID oddelené čiarkou, zrušte nastavenie = všetkých poskytovateľov).

Regresná stráž: `tests/unit/cross-key-model-cooldown.test.ts`.

**štát:** sa konajú výluky** v pamäti** (per-process `Map` of `ModelLockoutEntry` keyed by `provider:connectionId:model`, presné-scope locks by `provider:connectionId:exact:model`), not persisted to DB — stratené pri reštarte. _nastavenia_ sú zachované; aktívny _stav_ blokovania je efemérny.

---

## 4. Kontrola súbežného zdieľania kvót (v3.8.36)

Účty predplatiteľov (GLM, MiniMax atď.) často akceptujú iba ~ 1–3 súbežné požiadavky; prekročenie spúšťa 429s a cooldowny. Toto je akútne pod** kvóty** (`qtSd/…`) kombá, kde niekoľko kľúčov API zdieľa jeden upstream účet. Tri vrstvy chránia zdieľaný účet pred zaplavením.

### Obmedzenie súbežnosti na pripojenie (`max_concurrent`)

Každé pripojenie poskytovateľa môže deklarovať strop `max_concurrent` (`provider_connections.max_concurrent`, nastavený v pripojení modal / API / DB). Nechajte ho prázdne bez obmedzenia. Toto je jediný gombík, ktorý riadi vrstvu serializácie pod — nastavte ju na skutočnú súbežnosť účtu (napr. GLM ~ 1, MiniMax ~ 2).

V kombinácii s usporiadanou stratégiou sa cieľ, ktorého všetky pripojenia sú na hranici svojich možností, prejde, zatiaľ čo iný cieľ môže vybaviť požiadavku. Ak v kroku nie je uvedené žiadne pripojenie, stratégia účtu poskytovateľa si vyberie spomedzi pripojení, ktoré stále majú slot. Keď nikto nemôže, alebo keď má combo jeden cieľ, krok, ktorý nepomenuje žiadne spojenie, čaká na slot. Krok, ktorý pomenuje svoje pripojenie alebo ktorý sa stratégia rozšíri na jeden cieľ na pripojenie, nečaká, pokiaľ jeho poskytovateľ nemá svoj vlastný rad účtov: keď sa takto preskočí každý krok, odpoveď je `429 concurrency_limited`. Pri `queueDepth` nad `0` na kombe oba druhy krokov čakajú až do `queueTimeoutMs` na slot, kým sa kombo posunie ďalej.

### Obmedzenia súbežnosti podľa modelu (`modelConcurrency`)

Spojenie môže dodatočne deklarovať presné stropy súbežnosti podľa modelu vo svojej mape `rateLimitOverrides` :

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Nastavte ho v režime pripojenia (** Limit sadzby prepíše → Obmedzenia súbežnosti podľa modelu** , jeden `model=cap` na riadok) alebo cez `PATCH /api/providers/[id]` s rovnakým tvarom JSON. Kľúčová sémantika:

- **Pre celé pripojenie vs pre konkrétny model:** `maxConcurrent` zostáva spoločný strop pre celé pripojenie. Keď sa použijú obe, obe brány sa získajú atómovo v rovnakom zloženom hradle (`global → provider → account → model`); efektívne správanie je prísnejšia uplatniteľná hranica.
- **Presná zhoda modelu a kľúča:** kľúčom je modelový reťazec odovzdaný exekútorovi po vyriešení smerovania — normálne holé id modelu upstream (`glm-5`), nie alias `provider/model` na strane klienta (`zai/glm-5` sa nezhoduje `glm-5`). Hodnoty sú limity kladných celých súbežných požiadaviek.
- **Miestne radenie, žiadne zistenie:** nadmerné požiadavky sa zaraďujú do frontu lokálne s existujúcou sémantikou queue/timeout (chyby prijatia typu `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` ). OmniRoute nezisťuje ani neodvodzuje upstream politiku — presadzuje presné stropy nakonfigurované operátorom. Nasýtená brána modelu nikdy nevyradí poskytovateľa a nikdy nevytvorí trvalé uzamknutie modelu; správanie 429/cooldown/fallback proti prúdu zostáva blokovaním chyby.
- **Na pripojenie, rozsah na proces:** caps sú na databázové pripojenie a sú uložené v pamäti, takže dve pripojenia používajúce rovnaký upstream kľúč API sa navzájom nekoordinujú.
- **Nekonfigurované znamená nezmenené:** vynechanie mapy (alebo ponechanie poľa na palubnej doske prázdne) nepridá žiadnu modelovú bránu. Príklad konfigurácie bez uplatnenia akéhokoľvek limitu univerzálneho poskytovateľa:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Denný limit žiadostí na pripojenie (`rpd`)

`rateLimitOverrides.rpd` obmedzuje počet žiadostí o čet odoslaných pripojením za deň. Nastavte ho v režime pripojenia (** Limit sadzby prepíše → RPD** ) alebo cez API; `0` alebo prázdne pole znamená bez obmedzenia:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Resetovať:** `rolling` (predvolené) počíta posledných 24 hodín; `fixed` začína nový deň o `rpdResetTime` (UTC, predvolené `00:00`).
- **okno:** `rpdWindowHours` (1–24, predvolená hodnota 24) skracuje obdobie, na ktoré sa čiapočka vzťahuje. Rolovanie počíta toľko hodín dozadu. Fixed počíta okná tejto dĺžky od `rpdResetTime` a začína tam každý deň: `5` od `00:00` sa resetuje o 05, 10, 15, 20 a 00 h.
- **Čo sa počíta:** každý pokus o chat odovzdaný poskytovateľovi vrátane neúspešných a testov modelu palubnej dosky. Požiadavka, ktorú lokálny front odmietne, vráti svoj slot späť.
- **Na čiapke:** pripojenie dostane `rate_limited_until` = svoj ďalší reset a požiadavka prejde na iný účet alebo kombinovaný cieľ. Ak nezostane žiadna, klient dostane chybu limitu sadzby. Je to miestne odmietnutie: žiadne zlyhanie ističa, žiadne uzamknutie modelu.
- **Výmena čiapky** zdvihne pauzu, ktorú napísal starý, a ponechá počet. Dlhší cooldown nastavený poskytovateľom sa nikdy neskráti ani nezruší.
- **Reštartovať:** počty sa uchovávajú v `key_value` (namespace `rpdCounters`), zapisujú sa do 15 sekúnd a pri vypnutí.

### Serializácia žiadostí o zdieľanie kvót

Keď sa odoslanie zdieľania kvóty zameriava na pripojenie, ktoré deklaruje kladné `max_concurrent`, súbežné požiadavky na toto pripojenie** účtu** sú serializované prostredníctvom semaforu pre jednotlivé pripojenia (kľúč `qsconn:<connectionId>`): nadmerné požiadavky** čakať v rade** namiesto zaplavenia účtu. je to tak** zlyhanie otvorené** — nasýtený front alebo časový limit pokračuje bez slotu, namiesto toho, aby sa odmietla odoslaná požiadavka. Zapnúť** Nastavenia → Odolnosť → Súbežnosť zdieľania kvót na pripojenie** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, predvolene zapnuté). Bez obmedzenia `max_concurrent` je správanie nezmenené.

> Smerovacia brána na zdieľanie kvót (`selectQuotaShareTarget`, DRR + P2C) je sama o sebe otvorená zlyhaním a iba _deprioritizuje_ pripojenie typu at-cap — s fondom s jedným pripojením, ktorý nemôže pevne obmedziť, takže tento semafor je to, čo v skutočnosti obsahuje záplavu.

### Kombinovaný pokus o chladenie

Pri každej kombinovanej stratégii okrem round-robin, fusion a pipeline (ak je povolená) čaká požiadavka, ktorá by vykryštalizovala 429 pre prechodné chladenie SHORT, a znova sa odošle namiesto vrátenia 429 — čo sa vzťahuje na okná TPM/RPM triedy Gemini (~ 60s retry-after) na kombá s viacerými modelmi na model s limitom 2, napr. ohraničené `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) v** Nastavenia → Odolnosť** ; `COMBO_COOLDOWN_WAIT_*` env vars nastavuje predvolené hodnoty, kým sa tam neuloží hodnota. Nikdy nečaká na dôvody `quota_exhausted` (uzamknuté do polnoci) alebo auth/not-found. S nastaveným `comboTimeoutMs` sa čakanie, ktoré nemôže skončiť pred týmto termínom, nezačne (#18998): kombo odpovie naraz svojou terminálovou odpoveďou namiesto `COMBO_TIMEOUT` 504.

Cieľ, ktorému došiel zámok, zatiaľ čo pomalší cieľ stále odmietal, je už voľný, takže kombo začne ďalšie kolo naraz namiesto čakania na pomalšie. Dodatočné kolo sa nepočíta do `maxAttempts`, ale jeho volanie sa počíta do `maxGlobalAttempts`. Ak zlyhá, ďalšie čakanie sa týka cieľov, ktoré boli pri spustení stále uzamknuté, a toto čakanie sa počíta. Neexistuje žiadne ďalšie kolo, keď nie je povolené žiadne čakanie, alebo keď `comboTimeoutMs` necháva menej času ako posledné kolo.

Round-robin stále používa toto čakanie na otočenie natívneho kódexu pripnuté k jednému pripojeniu.

Kombinácia sa môže odhlásiť pomocou `config.comboCooldownWaitEnabled: false`. Iba doslovné `false` zakáže tieto zdieľané kombinované čakania (chladenie po odoslaní a čakanie circuit-open/model-lock pred odoslaním) a ich predĺženie časového limitu čakania a rozpočtu. Chýbajúce alebo `true` zachováva globálnu politiku; `true` nemôže povoliť globálne zakázané čakanie. Explicitné `targetTimeoutMs` stále vyhráva. Toto odhlásenie nemení samostatné čakanie pred odoslaním otočného kolíka natívneho kódu.

Rovnaká brána pokrýva prípad pred odoslaním (#16319): keď je každý cieľ komba preskočený pred vykonaním akéhokoľvek pokusu, pretože jeho model je v krátkom prechodnom zablokovaní, cesta nulového pokusu čaká na uzamknutie pod rovnakými stropmi a znova sa odošle namiesto odpovede na `503 ALL_TARGETS_SKIPPED` bez náznaku. Keď nie je povolené žiadne čakanie (strop, pokus alebo rozpočet vyčerpaný, alebo funkcia vypnutá), odpoveď terminálu sa upgraduje na `429 rate_limit_error` nesúci `retry_after` / `reset_at` od najskoršieho vypršania prechodného zámku; kvóta, auth a not-found zámky udržujú bez náznaku 503.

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

## 5. Riadenie prijímania do fronty požiadaviek (v3.8.49 · issue #6593)

**Rozsah**: lokálna rate-limit fronta pre dvojicu poskytovateľ+spojenie (`open-sse/services/rateLimitManager.ts`, podporená knižnicou Bottleneck), o jednu vrstvu pod tromi mechanizmami uvedenými vyššie.

**`maxWaitMs` ohraničuje čakanie vo fronte; `executionMaxWaitMs` ohraničuje vykonávanie.**
Tieto dve hodnoty sú zámerne oddelené a žiadna z nich nezasahuje do druhej.

`resilienceSettings.requestQueue.maxWaitMs` je **rozpočet na čakanie vo fronte**: pokrýva čakanie na slot poskytovateľa a následné čakanie v stave QUEUED, pričom jeho časovač sa zruší v okamihu, keď úloha opustí stav QUEUED a začne sa vykonávať (`rateLimitManager.ts`, `wrappedFn`). Požiadavka, ktorá ho prekročí, sa k upstreamu nikdy nedostane. Predvolená hodnota je 30000 ms, poskytuje ju `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` v `src/lib/resilience/settings.ts` a ukotvuje ju test `tests/unit/ratelimit-admission-control-6593.test.ts`, takže zmena tejto hodnoty spôsobí, že daný test zčervená, namiesto toho, aby tento odsek potichu zastarel.

`resilienceSettings.requestQueue.executionMaxWaitMs` je to, čo Bottleneck dostane ako `expiration` úlohy, ktorej časovač sa spustí až po odoslaní na vykonanie (dispatch). Slúži ako poistka pre executory bez vlastného upstream timeoutu, a ak je vlastný timeout executora na spustenie fetchu dlhší, zvýši sa naň — takže nemôže prerušiť zdravú, práve prebiehajúcu odpoveď. Predvolená hodnota je 600000 ms (10 min).

Vkladanie rozpočtu fronty do `expiration` je to, čo kedysi zabíjalo neinkrementálne brány uprostred prenosu — bežia totiž legitímne celé minúty pred prvými bajtmi — a práve preto sa expirácia prezentuje ako `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504), zatiaľ čo rozpočet fronty nesie kód timeoutu fronty. Obidve hodnoty možno prepísať cez `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (premenné prostredia) alebo cez dashboard (**Settings → Resilience**). Pri normalizácii sa obe obmedzia na rozsah 1 ms – 24 h.

**Priorita (pre obe):** premenná prostredia určuje iba _predvolenú hodnotu_. Hodnota perzistentne uložená v `resilienceSettings.requestQueue` (dashboard / API patch, uložená v `key_value`) má pred ňou prednosť a hodnoty `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` pre konkrétne spojenie majú prednosť ešte pred ňou. Nastavenie premennej prostredia na nasadení, ktoré už má perzistentne uloženú hodnotu, preto nezmení nič — namiesto toho uložené nastavenie vymažte alebo aktualizujte.

Pobyt vo fronte ohraničuje `maxWaitMs`; nižšie uvedený `maxQueueDepth` ohraničuje, koľko volajúcich môže byť vo fronte súčasne.

**Opakované pokusy udané v tele odpovede: riadenie tempa vs. uzamknutie (lockout).** Telo odpovede 429 môže uvádzať vlastnú dobu čakania (Gemini `RetryInfo.retryDelay`, text „retry after Ns“), ktorú načítava `updateFromResponseBody`. Čakanie, ktoré sa zmestí do `maxWaitMs` daného spojenia, je riadenie tempa: limiter na túto dobu vyprázdni svoj zásobník a zaradené volania sa odošlú, keď sa znova doplní. Čakanie dlhšie než `maxWaitMs` nie je niečo, čo by fronta dokázala presedieť — Gemini na vyčerpanú dennú kvótu odpovedá hodnotou `retryDelay: "86399s"`. Prenesená hlavička `Retry-After` na znovuzostavenej odpovedi 429 (#16528) už spôsobuje, že fallback engine uzamkne model na dané okno, ale pozastavenie limitera by napriek tomu zdržalo každé volanie, ktoré sa ku kľúču dostane predčasne (napríklad po resete resilience), na celú dobu `maxWaitMs`. Keď takéto čakanie pochádza z typovaného detailu Google `RetryInfo` (pôvod `google_rpc_retry_info`) a limiter kľúča je už zameraný na model (pozri `getLimiterKey`), stáva sa z odpovede 429 namiesto toho uzamknutie modelu na danom spojení (`lockModelForLongBodyRetry` v `open-sse/services/rateLimitManager/bodyRetryPause.ts`, obmedzené na 24 h) a limiter zostáva nepozastavený. Výber účtu tento zámok preskakuje prostredníctvom `isModelLocked()` a rovnako aj brána combo pred odoslaním pre ciele pripnuté na dané spojenie. Na antigravity, kde je limiter vymedzený na rodinu kvót, je zámok na presnom modeli, rovnako ako jeho ostatné kvótové zámky. Uzamkne sa aj názov, o ktorý klient požiadal, keď ho alias preložil na daný model, pretože tieto kontroly používajú požadovaný názov; uzamyká sa presne (`lockExactModel`), takže alias, ktorý presahuje rodinu kvót antigravity alebo rozsah codex, nikdy neuzamkne svoj vlastný. Nápoveda vo forme prózy, netypovaný `retryDelay` alebo limiter zdieľaný celým spojením zachovávajú pozastavenie. Keď sa limiter, ktorý vetva 429 práve znovu zostavila, skutočne pozastaví, volajúci, ktorého zostávajúci čas vo fronte skončí skôr než pozastavenie, sa okamžite odmietne s kódom timeoutu fronty (`checkLimiterPause`), namiesto toho, aby tento čas vyčkal; zaznamenaný koniec je ukotvený ešte pred zostavením limitera, kde Bottleneck spúšťa svoj časovač obnovy, a akákoľvek neskoršia zmena zásobníka naň zabudne. Pokryté testmi `tests/unit/rate-limit-long-body-retry-lockout.test.ts` a `tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — voliteľný strop prijímania (opt-in, novinka).** `resilienceSettings.requestQueue.maxQueueDepth`
ohraničuje, koľko požiadaviek môže súčasne čakať vo fronte (ešte neodpreposlaných) pre jednu dvojicu poskytovateľ+spojenie. Keď fronta už obsahuje `maxQueueDepth` požiadaviek, nová požiadavka sa rýchlo odmietne s typovanou chybou `code: "RATE_LIMIT_QUEUE_FULL"` ešte **predtým**, než sa vôbec dostane k `limiter.schedule()` — odmietnutie je teda lacné a nastáva pred akoukoľvek ďalšou prácou na kompresii promptu či preklade pre danú požiadavku. Predvolená hodnota `0` = vypnuté, čím sa zachováva doterajšie správanie s neobmedzenou frontou; povolený rozsah 0–100000. Prepísať ju možno cez `RATE_LIMIT_MAX_QUEUE_DEPTH` (premenná prostredia) alebo `resilienceSettings.requestQueue.maxQueueDepth` (dashboard/API patch).

Samotná kontrola prijímania je čistá funkcia
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), takže ju možno jednotkovo testovať bez skutočného limitera Bottleneck.

> RFC, ktoré otvorilo #6593, tiež navrhovalo flag `bypassCompressionOnRateLimit`.
> Pipeline `open-sse/services/compression/` v tomto repozitári je kompresia
> promptu/kontextu na odchádzajúcej LLM požiadavke (`chatCore.ts`, okolo bloku
> `resolveCompressionSettings`/`selectCompressionStrategy`), nie HTTP kompresia
> odpovedí na syntetizované telá 429 — neexistuje zodpovedajúca cesta kódu pre
> doslovný bypass flag. Tento krok kompresie promptu sa navyše momentálne spúšťa
> _pred_ `withRateLimit()` v pipeline požiadavky, takže preusporiadanie tak, aby
> sa preskočil pri zamietnutí z dôvodu plnej fronty, je samostatná a väčšia
> zmena, než je rozsah tohto issue; zámerne **nebola** implementovaná tu a je
> ponechaná ako následná úloha, ak zisk z úspory CPU stojí za riziko
> preusporiadania.

### Bezpečnostná sieť automatického zapnutia rate-limitu a ochrana pripojení (`rateLimitProtection`)

**Bezpečnostná sieť automatického zapnutia** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, predvolene `true`):
Predvolene OmniRoute automaticky zapína ochranu fronty rate-limitu pre všetky aktívne pripojenia poskytovateľov s API kľúčom (`getProviderCategory(provider) === "apikey"`). To zaisťuje, že prichádzajúce požiadavky na voči preťaženiu citlivé upstream API kľúče sú zaradené do fronty a obmedzované cez Bottleneck, namiesto toho, aby narazne vyvolávali upstream chyby 429. Bezpečnostnú sieť možno prepísať cez environmentálnu premennú `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` ju vypína, `true`/`1`/`on` vynucuje zapnutie), ktorá má prednosť pred uloženým nastavením dashboardu (**Nastavenia → Odolnosť** / `PATCH /api/resilience`).

**Sémantika `rateLimitProtection` na úrovni pripojenia:**
Ochrana rate-limitu na úrovni pripojenia je sledovaná cez boolean pole `rateLimitProtection` na pripojeniach poskytovateľov (uložené ako `rate_limit_protection` v SQLite):

- **Explicitné zapnutie (`rateLimitProtection === true`)**: Ochrana rate-limitu je pre toto pripojenie explicitne zapnutá, bez ohľadu na kategóriu poskytovateľa alebo na to, či je zapnutá bezpečnostná sieť automatického zapnutia.
- **Explicitné vypnutie (`rateLimitProtection === false`)**: Vypína explicitnú ochranu, ale **nevyraďuje** aktívne pripojenie s API kľúčom z globálnej bezpečnostnej siete automatického zapnutia. V `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`) sú `false` a `undefined` ekvivalentné: iba `rateLimitProtection === true` sa považuje za explicitné prepísanie. Ak je `rateLimitProtection` `false` (alebo nenastavené), aktívne pripojenie s API kľúčom stále spĺňa podmienku automatického zapnutia a zostáva chránené rate-limitom.
- **Žiadne vylúčenie na úrovni pripojenia**: Operátor momentálne nemôže vyjadriť „toto jedno aktívne pripojenie s API kľúčom musí bežať bez ochrany fronty rate-limitu“ a zároveň ponechať automatické zapnutie aktívne pre ostatné pripojenia. Na úplné spustenie pripojení s API kľúčom bez front rate-limitu musí byť bezpečnostná sieť vypnutá globálne (`RATE_LIMIT_AUTO_ENABLE=false` alebo `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Podporované zapisovacie cesty:**

- **`POST /api/rate-limits`**: Podporovaná administratívna zapisovacia cesta na prepnutie `rateLimitProtection` pre pripojenie (`{ connectionId: string, enabled: boolean }`). Volanie s `enabled: true` zapína explicitnú ochranu; volanie s `enabled: false` odstraňuje explicitnú ochranu (hoci aktívne pripojenia s API kľúčom zostávajú pokryté globálnou bezpečnostnou sieťou, ak je automatické zapnutie zapnuté).
- **`PUT /api/providers/[id]`**: Zámerne **neprijíma** ani neprepína `rateLimitProtection` (#11278). Aktualizácia metadát pripojenia poskytovateľa cez `PUT /api/providers/[id]` nikdy nezmení uložený stav ochrany rate-limitu.

---

## 6. Sledovanie priepustnosti pomalého toku (#9709)

Voliteľná ochrana `resilienceSettings.streamRecovery.throughputWatchdog` deteguje upstream, ktorý stále posiela bloky, ale produkuje výstup asistenta pod nakonfigurovanou užitočnou výstupnou rýchlosťou. Zámerne sa líši od časového limitu nečinnosti: tlkot srdca a metadáta neresetujú ani časovač a nepočítajú sa ako pokrok. Odlišuje sa tiež od termínu tvrdého pokusu (#9153), ktorý zostáva absolútnym bezpečnostným stropom bez ohľadu na kvalitu výstupu.

Watchdog vyžaduje zahrievaciu periódu, po ktorej nasleduje kompletné rolovacie okno, než sa môže zrušiť. Počíta textové delty z výstupných udalostí API dokončenia chatu a odpovedí (konzervatívny bajtový proxy UTF-8 ), ignoruje udalosti len na použitie a prázdne udalosti a pozastaví posudzovanie, keď prebiehajú udalosti vyvolania nástroja alebo uvažovania. V predvolenom nastavení je vypnutá a dá sa povoliť pomocou `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (táto hodnota env nasadí iba predvolené — a uložená logická hodnota `resilienceSettings.streamRecovery.throughputWatchdog.enabled` vyhrá; pozri poznámku k priorite env-vs-dashboard v hornej časti tejto príručky); okno, zahrievanie, minimálna rýchlosť a minimálny merateľný výstup sú ohraničené normálnou vrstvou normalizácie nastavení odolnosti.

Keď je táto možnosť povolená, prerušenie sledovania sa použije iba na aktívny pokus o upstream. Pred akýmikoľvek bajtami viditeľnými pre klienta môže existujúca cesta skorého obnovenia rovnakého účtu znova otvoriť pokus. Po odovzdaní sa stream nikdy neprehrá naslepo; iba existujúca bezpečná zmluva o pokračovaní v strednom prúde môže pripojiť príponu. Finalizácia zostáva jednorazová, takže účtovanie používania a vydanie semaforu nie sú duplicitné.

---

## 7. Prehodnotenie stavu upstream (chybne uvedené chyby kvóty)

**Rozsah:** jedna upstream brána, ktorá hlási dočasné vyčerpanie kvóty s nesprávnym stavom HTTP.

**Účel:** opravte zavádzajúcu klasifikáciu stavu BEFORE, aby následní spotrebitelia (záložný motor, kombinovaná agregácia, odozva na strane klienta) videli skutočnú opakovateľnú povahu zlyhania.

Niektoré brány signalizujú vyčerpanie kvóty TEMPORARY s neopakovateľným stavom HTTP. `agentrouter.org` vráti `403` (niekedy `400`) s čínskym telom (`用户额度不足` / `额度不足`) namiesto štandardného `429`. Klienti ako Claude Code považujú `403` za trvalé a prerušia reláciu a bez opravy by ho záložný nástroj klasifikoval ako `AUTH_ERROR` namiesto udalosti kvóty.

**Implementácia:**

- Register + matcher: `open-sse/config/upstreamStatusRestatement.ts` — zoznam pravidiel podľa poskytovateľa (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), spárovaných cez `applyStatusRestatement()`.
- Miesto hovoru: blok `providerFailure:` v `open-sse/handlers/chatCore.ts` (okolo riadku 3654), hneď po `parseUpstreamError()` analyzuje odozvu proti smeru prúdu s chybovým stavom HTTP (`!providerResponse.ok`) a pred spustením akejkoľvek klasifikácie, takže každý následný spotrebiteľ vidí opravený stav. Chyby vložené do prúdu `200` SSE sledujú samostatnú, neskoršiu cestu analýzy prúdu a sú** nie** pokryté týmto hákom dnes — známe obmedzenie, ktoré ešte nie je potrebné pre nesprávny stav agentroutera (ktorý sa javí ako chybový stav HTTP ).
- Spôsobilosť opätovného pokusu: `429` je v `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`), takže prepracovaná chyba nesie skutočné okno na opakovanie namiesto toho, aby sa objavila ako mŕtva `403`.
- Syntetické `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) je len to, čo hovorí prepracovaná odpoveď** klienta** ; nie je to samo osebe interné trvanie cooldown/lockout — pripojenia, ktoré sa riadi samostatne podľa toho, ktorý mechanizmus skutočne spracuje opätovnú chybu (eskalujúce stiahnutie pripojenia, § 2, základná `3s` pre poskytovateľov kľúča API; alebo uzamknutie modelu, § 3, pre poskytovateľov kvót podľa modelu, ako je agentrouter). Smerovač sa môže stať spôsobilým na to, aby sa interne pokúsil zopakovať skôr, ako po uplynutí 60-teho obdobia, ktoré klientovi oznamuje — zámerná rezerva, nie chyba.

Trvalé chyby (agentrouter `无权访问模型` — nemá prístup k tomuto modelu) sú preformulované NEVER : `excludeMarkers` vetuje pravidlo, aj keď dôjde k zásahu `textMarkers`, takže chyba si zachová svoj pôvodný stav a nič sa o ňu večne nepokúsi. Pravidlo klasifikácie zodpovedajúceho poskytovateľa (`agentrouter-model-access-denied` v `open-sse/config/providerErrorRules.ts`: `reason: "auth_error"`, `scope: "model"`, `6h` deklarované základné ochladenie) konzultuje `checkFallbackError` (`open-sse/services/accountFallback.ts`) _pred_ generickou apikey-kategóriou `FORBIDDEN` skorým návratom, uzatvoreným na `honorsRuleLockScope(provider)` (#10334 — momentálne exkluzívny agentrouter v `HONORS_RULE_LOCK_SCOPE_PROVIDERS` ) `providerErrorRules.ts` Pravidlom deklarované 6h ochladenie preteká ako `fallbackResult.baseCooldownMs`, ale stále napája už existujúcu cestu blokovania kvóty pre model (`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`, nezmenené #10334 s výnimkou zdroja ochladzovania): je prichytené k `mlSettings.maxCooldownMs` operátora (predvolené `1_800_000ms` / 30 min), ako každý iný model blokovania uzamknuté natvrdo_existujúce uzamknutie dôvod-existujúce `"forbidden"`, nie pravidlo `"auth_error"` —, iba trvanie cooldownu sa rešpektuje end-to-end, nie reťazec dôvodov. Samotné pripojenie zostane aktívne; súrodenecké modely na rovnakom pripojení nie sú ovplyvnené.

Prepracované chyby kvóty (`额度不足`) dosahujú pravidlo poskytovateľa v produkcii (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope: "connection"`, žiadne deklarované ochladenie vlastného — použije sa predvolené nastavenie odstupňovania vrstvy perzistencie). Vzhľadom k tomu, #10334, `scope` na `ProviderErrorRuleMatch` IS spotrebované end-to-end, ale** iba** pre poskytovateľov v zozname povolených `HONORS_RULE_LOCK_SCOPE_PROVIDERS` (`providerErrorRules.ts` — dnes len `"agentrouter"`, s bránou cez `honorsRuleLockScope()`). Pre každého ďalšieho poskytovateľa zostáva `scope` informatívny, presne ako predtým #10334. `checkFallbackError` zobrazí rozsah zhodného pravidla ako `fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()` (`src/sse/services/auth.ts`) je zdieľaná stráž, ktorá potvrdzuje, že `ruleScope` je skutočne bezpečné rešpektovať ako signál pre celé spojenie, ktorý sa samoobnovuje (rozsah `"connection"`, dôvod `quota_exhausted`, nikdy `permanent`, nikdy `creditsExhausted` — obrana proti budúcemu pravidlu, ktoré spája rozsah `"connection"` s trvalým stavom účtu). Dvaja spotrebitelia to nazývajú:

- **Vytrvalosť** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): namiesto toho, aby ste spadli do passthrough-poskytovateľa** na model** blokovacia vetva (agentrouter je `passthroughModels: true` → `hasPerModelQuota()` vracia `true`), aplikuje** dočasné vychladnutie pripojenia** — `testStatus: "unavailable"` + `rateLimitedUntil`, nikdy nie stav terminálu (`credits_exhausted`/`banned`/`expired`) — takže spojenie sa po uplynutí ochladenia samo obnoví namiesto toho, aby bolo potrebné manuálne resetovať poverenia. Vynechané pre pripojenia s `disableCooling: true` (#2997): toto odhlásenie tiež preskočí uzamknutie pre každý model, takže pripojenie zostane smerovateľné (pozrite si časť „Odhlásenie chladenia na pripojenie“ nižšie).
- **Kombinované smerovanie s rovnakou požiadavkou** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): ten istý strážca označuje pripojenie do sady `exhaustedConnections` v pamäti s kľúčom `${provider}:${connectionId}`. Toto preskočí iba zostávajúci cieľ SAME-REQUEST, ktorý _samotný už nesie presne to `connectionId`_ na svojom vlastnom cieľovom objekte (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` pred vyhľadávaním `exhaustedConnections` ) — jednoduché kombo zoznamu modelov, kde súrodenecké ciele nenesú žiadne vlastné pripnuté `connectionId` a jeden sa nikdy nevyrieši iba na základe odoslania, zhoda hlavičky `X-OmniRoute-Selected-Connection-Id`. V tomto bežnom prípade je skutočná ochrana proti zostávajúcej vetve, ktorá opätovne používa práve vyčerpaný účet, NOT táto sada — je to trvalá vrstva vyššie ( `rateLimitedUntil` pripojenia je teraz v budúcnosti) kombinovaná s rovnakým krytom potláčajúcim `transientRateLimitedProviders` pri zlyhaní (pozri „Dvojstupňový dizajn“ a komentár kódu k vetve `isAgentrouterConnectionQuotaScope` v `targetExhaustion.ts`): s tým `combo.ts`-alslow `allowRateLimitedConnection` force ,`open-sse/services/combo.ts:1005-1013`) aktivuje NOT pre zostávajúce vetvy poskytovateľa, takže filter `rateLimitedUntil` ( `:2734-2738`) výberu poverení sa normálne rešpektuje a zostávajúca časť buď vyberie iné, stále vhodné pripojenie smerovača agenta, alebo zlyhá bez dostupných poverení — si nevynúti cestu späť k pripojeniu `src/sse/services/auth.ts:1238` ktorá práve vychladla.

### Dvojstupňový dizajn: prehodnotenie stavu, potom klasifikácia

Prepracovanie stavu (`upstreamStatusRestatement.ts`) a pravidlá klasifikácie poskytovateľa (`open-sse/config/providerErrorRules.ts`, `providerRuleRegistry`) sú samostatné registre, ktoré sú kľúčové pre ID poskytovateľa a textové značky, ale bežia na rôznych miestach a slúžia na rôzne účely: prepis prepisuje stav HTTP na začiatku `chatCore.ts`; pravidlá klasifikácie vyberú záložný `reason` a uzamknú `scope` (`model` / `provider` / `connection`) vnútri `checkFallbackError()` (`open-sse/services/accountFallback.ts`).

Klasifikačné pravidlá vidia iba úplnú chybu** text** (potrebné na zhodu so značkami tela ako `额度不足`) pre poskytovateľov uvedených v zozname povolených `FULL_TEXT_RULE_PROVIDERS` v `providerErrorRules.ts` — momentálne iba `"agentrouter"`. Pre každú druhú** vstavaný katalóg** poskytovateľ, `checkFallbackError` odovzdá `getProviderErrorRuleMatch` iba štruktúrovanú chybu (`{code, type}`), ktorá je dostatočná pre pravidlá header/status/code-based ale slepá k značkám tela. Pomocník `resolveRuleMatchBody()` vykoná tento výber: úplný text chyby pre poskytovateľov na zozname povolených, inak štruktúrovaná chyba. Pridanie a** vstavaný** provider to `FULL_TEXT_RULE_PROVIDERS` je výslovný súhlas každého poskytovateľa — existuje, takže predvolená cesta pre každého poskytovateľa, ktorý nie je na zozname, zostáva bajt po bajte nezmenená.

`scope` pravidla (`model` / `provider` / `connection`) je samostatné prihlásenie od `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` ho zobrazuje iba ako `fallbackResult.ruleScope` a následní spotrebitelia ho uznávajú iba ako čokoľvek iné ako informačné označenie, pre poskytovateľov v zozname povolených `HONORS_RULE_LOCK_SCOPE_PROVIDERS` v rovnakom súbore (uzavretý cez `honorsRuleLockScope()` — dnes iba `"agentrouter"`). Čo v skutočnosti robí zhoda `scope: "connection"`, keď je poskytovateľ na tomto zozname povolených, nájdete vyššie v časti „Chyby obnovenej kvóty“.

**Pravidlá deklarované operátorom #11104 — obchádzajú oba zoznamy povolených.** Operátor môže deklarovať pravidlo pre poskytovateľa za behu cez `settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) bez úpravy tohto súboru. Vrátenie pravidla operátora za zoznamy povolených `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — určené na ochranu** predvolená** správanie vstavaných katalógových pravidiel — by spôsobilo, že mechanizmus nastavení by bol inertný pre každého poskytovateľa okrem tých, ktorí sú tam už uvedení, pretože vyhlásenie pravidla je už výslovným súhlasom operátora. `resolveRuleMatchBody()` aj `honorsRuleLockScope()` najprv skontrolujú `hasOperatorRuleForProvider()` : poskytovateľ s pravidlom operátora dostane nespracovaný text chyby a dodrží svoje deklarované `scope` bez ohľadu na to, či sa objaví aj v niektorom zo zoznamov povolených.

**Pravidlá deklarované prevádzkovateľom** (`OperatorProviderErrorRule`): každé pravidlo má voliteľné `status` a voliteľné `match` (obyčajný podreťazec textu chyby bez ohľadu na malé a veľké písmená, nikdy nie RegExp, takže nemôže spôsobiť ReDoS) a musí nastaviť aspoň jedno z týchto dvoch. Keď sú obe nastavené, sú spojené AND; vynechané pole sa zhoduje s čímkoľvek, takže `{match: "insufficient_quota"}` zodpovedá akémukoľvek stavu, ktorý nesie daný kód. Vyhráva prvé zodpovedajúce pravidlo. `cooldownMs` akceptuje až 30 dní; spolu najviac 50 pravidiel.

**Predvolené nastavenie Catch-all** (`settings.providerErrorDefaults`, prihlásenie, nastavenie cez `setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}` s `cooldownMs` od 1 minúty do 30 dní. Predvolená hodnota sa použije len vtedy, keď sa nezhoduje žiadne pravidlo operátora ani žiadne vstavané pravidlo katalógu, a len pre chyby 402, 403, 408, 429 a 5xx. Chyby v tvare požiadavky (400, 404, 409, 413, 422) a holé 401 si ponechávajú svoje vlastné spracovanie. Bez explicitného `reason`, dôvod pochádza zo stavu, rovnako ako to robí `classifyError`. Deklarovanie predvoleného nastavenia sa počíta ako pravidlo operátora pre `hasOperatorRuleForProvider()`, takže jeho `scope` (predvolené `"connection"`) je dodržané. Efektívnym cooldownom predvoleného nastavenia je dlhšia z jeho `cooldownMs` a vlastná nápoveda poskytovateľa na opätovný pokus (`Retry-After`, `x-ratelimit-reset` alebo nápoveda na resetovanie v tele, rovnaká nápoveda, ktorú motor rešpektuje, keď je zapnuté nastavenie ochladzovania pripojenia „použiť upstream retry hints“), takže predvolené nastavenie môže predĺžiť krátku upstream nápovedu, ale nikdy neskráti skutočný reset. Explicitné pravidlo operátora zachováva presné `cooldownMs`. Ani pravidlo, ani predvolené nastavenie neobchádza ochrany pripojenia-cooldown v `markAccountUnavailable`: aktívne, dlhšie chladenie sa nikdy neskráti a stav terminálu sa nikdy neprepíše. Vstavané detektory textu, ktoré bežia skôr v `checkFallbackError` (vyčerpané kredity, denná kvóta, deaktivovaný účet), majú stále prednosť pre svoje vlastné frázy.

**Známa medzera — `providerRuleRegistry` sa pri 400 HTTP nikdy nekonzultuje.** Vetva `checkFallbackError` `BAD_REQUEST` klasifikuje stav 400 úplne prostredníctvom svojich vlastných polí vzorov (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS` atď. v `accountFallback.ts`) a vráti sa skôr, ako sa dosiahne vetva `configuredRule`/`getProviderErrorRuleMatch` nad ňou. Vstavané katalógové pravidlo (alebo pravidlo operátora) so `status: 400` je syntakticky platné, ale nikdy sa nespustí. Žiadne existujúce pravidlo sa dnes nezameriava na 400, takže — nie je ovplyvnené nič v produkcii, ale budúce pravidlo 400 si vyžaduje, aby sa táto vetva dotkla najskôr, čo je väčšia zmena ako pridanie pravidla (preklasifikuje 400 pre každého poskytovateľa, ktorý sa už spolieha na správanie poľa vzorov) a je mimo rozsahu pre pridanie pravidla od jedného poskytovateľa.

### Pridáva sa nová brána s chybným uvedením kvóty

1. Zaregistrujte jedno pole pravidiel v `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`). Ponechajte špecifické pre poskytovateľa `textMarkers` ; nikdy znovu nepoužívajte všeobecné anglické frázy, ktoré kolidujú so `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Voliteľne zaregistrujte pravidlá klasifikácie v `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`), aby ste vybrali správny rozsah uzamknutia (`connection` pre kvótu pre celý účet, `model` pre chyby podľa modelu). Tento krok sa prejaví v produkcii iba pre poskytovateľov, ktorých pravidlá vyžadujú úplný text chyby (značky tela): pridajte ID poskytovateľa do `FULL_TEXT_RULE_PROVIDERS` v rovnakom súbore — inak `checkFallbackError` vždy odovzdá pravidlu štruktúrovanú chybu `{code, type}` a pravidlo tela textu sa nikdy nezhoduje so živou prevádzkou. Pravidlá, ktoré sa zhodujú výlučne na `status`/`headers` (ako Opencode alebo Minimax), nepotrebujú toto prihlásenie. Samostatne, ak pravidlo deklaruje `scope: "connection"` a zámerom je skutočné ochladenie v rámci celého pripojenia plus preskočenie kombinácie rovnakej požiadavky (nie len informačné označenie), pridajte ID poskytovateľa do `HONORS_RULE_LOCK_SCOPE_PROVIDERS` v rovnakom súbore — toto je to, čo určuje spotrebu `isAgentrouterConnectionQuotaScope()` -style v `markAccountUnavailable()` (`src/sse/services/auth.ts`) a `applyComboTargetExhaustion()` (`open-sse/services/combo/targetExhaustion.ts`); bez neho `scope` stále preteká cez `fallbackResult.ruleScope`, ale nič naň nepôsobí.
3. Pridajte testy jednotiek, ktoré zrkadlia `tests/unit/upstream-status-restatement.test.ts` a `tests/unit/agentrouter-error-rules.test.ts` (vrátane ochrany, ktorá nie je stála / nevyčerpaná kreditná karta, a — ak poskytovateľ potrebuje zoznam povolených — test s tvrdením `resolveRuleMatchBody()` vráti úplný text len pre tohto poskytovateľa).

Nie sú potrebné žiadne zmeny v `chatCore.ts`, `classifyError` alebo combo.

#### Zámok na výstupe (#10880)

S poskytovateľmi v `EGRESS_BUCKETED_LOCK_PROVIDERS` (rodina opencode) sa zaobchádza ako s IP-bucketed upstream (bezplatná vrstva opencode je IP-bucketed, nie s bucketom účtu — pozri #9611): a status-429 klasifikovaný `quota_exhausted`** alebo** `rate_limit_exceeded` vychladí každé spojenie zo zoznamu povolených, ktorého posledný známy výstup IP sa zhoduje so zlyhávajúcim spojením, predtým, ako ich rotácia môže vyskúšať — aby sa vyhla N-1 zaručene neúspešným upstream volaniam (rovnaký tvar ako #10460/#10525). `rate_limit_exceeded` je zahrnuté zámerne: na ceste `markAccountUnavailable` sa pravidlá špecifické pre opencode nikdy nezhodujú (žiadne headers/body odovzdané `checkFallbackError`, opencode nie je v `FULL_TEXT_RULE_PROVIDERS`), takže 429 — ktorého telo nesie text kvóty predplatného („dosiahnutý mesačný limit používania“), je klasifikovaný `quota_exhausted` záložným textom kvóty (`buildSubscriptionQuotaFallback`, `accountFallback.ts`); kým sa nedosiahne 1h cool bez kvóty `status_429` (obmedzenie obyčajnej rýchlosti) klasifikuje prostredníctvom pravidla `status_429` ako `rate_limit_exceeded` a stále ochladzuje rodinu IP. Pre poskytovateľa na zozname povolených je limit rýchlosti viazaný na IP rovnakým signálom ako vyčerpaná kvóta. Úprimné limity:

- **Najlepšie úsilie** : zámok rieši poslednú známu `egress_ip` pripojenia zo `proxy_logs` (24h okno, synchrónne, bez vyrovnávacej pamäte). Cold cache (výstup IP nikdy nesondoval) alebo žiadny riadok → zlyhávajúce spojenie je stále chladené vetvou (zaznamenané ako dnes), iba žiadny súrodenec nie je uzamknutý.
- **Nikdy nie terminál** : cooldown je okno na obnovenie kvóty (`testStatus: "unavailable"`); trvalý stav nie je nikdy odvodený zo signálu na úrovni IP. `disableCooling` pripojenia úplne preskočia vetvu.
- **Uzamknite zmeny podrobnosti pre rodinu na zozname povolených** : ide o zmenu rozsahu, nielen o súrodeneckú optimalizáciu. opencode je poskytovateľ `passthroughModels`, takže pred touto vetvou 429 produkoval uzamknutie podľa modelu; teraz vytvára — cooldown pripojenia vrátane pre operátora, ktorý prevádzkuje jediné pripojenie bez súrodenca. To je granularita, ktorú tabuľka pravidiel opencode už deklaruje ako správnu (`scope: "connection"`, `providerErrorRules.ts`), ktorá sa doteraz nikdy nedodržiavala, pretože opencode nie je v `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Vetva sama zapíše chladenie + `backoffLevel` zlyhávajúceho pripojenia, pričom zrkadlí vetvu smerovača agenta v rozsahu pripojenia a vráti — blok pre model a všeobecná cesta nižšie sa nikdy nedosiahne.
- **Vrátane komba** : ako vetva agentrouter, rozsah zámerne ignoruje downgrade `persistUnavailableState`/`isCombo`, ktorý kombinovaný volajúci aplikuje na 429. Uzamknutie podľa modelu nie je slabšou formou tohto rozsahu, je to nesprávna jednotka: nehovorí nič o vyčerpanom IP, takže rotácia komba by neustále spaľovala jeden zaručene neúspešný hovor na každého súrodenca.
- **Bezpečnosť súrodencov** : súrodenec, ktorý je už terminálny (banned/credits_exhausted) alebo je už v dlhšom cooldowne, sa nikdy neprepíše.
- **Exkluzívny zoznam povolených** : rozšírenie `EGRESS_BUCKETED_LOCK_PROVIDERS` je výslovným rozhodnutím vlastníka; žiadne všeobecné zapojenie (vzor #10334/#10419). Súrodenecký dotaz viaže ten istý zoznam povolených namiesto toho, aby ho opakoval ako literál SQL, takže jeho rozšírenie zostáva jednoriadkovou zmenou.
- **Výstup IP rotácia, obidva smery** : vyhľadávacie okno (24h) je oveľa širšie ako vyrovnávacia pamäť výstupnej IP TTL (5 minút), takže „posledné známe IP“ je história, nie aktuálny stav. Ak sa proxy servera v rámci okna otáča, môže sa uzamknúť** slečna** skutočne zdieľaný IP (zaznamenaný IP je nový, nevyčerpaný) — a symetricky môže** ochladiť súrodenca, ktorý sa odvtedy otočil preč** z vyčerpaného IP. Druhý prípad stojí tohto súrodenca jedno chladiace okno; oba sú akceptované limity maximálneho úsilia pri vyhľadávaní založenom na histórii.
- **náklady** : dva ohraničené skeny `proxy_logs` (filtrované cez `idx_pl_timestamp`), len pri frekvencii 429. Žiadny nový index (migrácia 134 YAGNI). Merané na kópii DB s reálnou návštevnosťou strednej veľkosti; inštancia s vysokou priepustnosťou obsahuje proporcionálne viac riadkov v tom istom okne.

---

## Ďalšie funkcie odolnosti

- **22 stratégií smerovania** (priorita, vážené, cyklické, kontextové relé, najskôr vyplniť, p2c, náhodné, najmenej používané, optimalizované z [AUTO-COMBO.md](../routing/AUTO-COMBO.md) nákladov, s vedomím obnovenia, okno obnovenia, najskôr po uplynutí platnosti, rezerva, vážené kvótou, prísne náhodné, automatické, lkgp, optimalizované podľa kontextu, optimalizované z vyrovnávacej pamäte, fusion, z pipeline, —
- **Resetovať smerovanie** (v3.8.0) — uprednostňuje pripojenia podľa času resetovania kvóty.
- **Zhoršenie režimu na pozadí** — požiadavka Responses API, ktorá prejde cez Dokončenia rozhovoru, stratí `background: true` a dokončí sa synchrónne s upozornením v protokole. Poskytovatelia, ktorí priamo používajú Responses API ho zatiaľ nepodporujú: pozrite si [Riešenie problémov](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Dynamická detekcia limitu nástroja** — ustúpi od poskytovateľov, keď dosiahnu limity počtu nástrojov.
- **Núdzový núdzový režim** — ovládaný `OMNIROUTE_EMERGENCY_FALLBACK`; operátori ho môžu prepísať zo stránky Feature Flags bez reštartu. Kombinované ciele a automatizované sondy (test účtu na dashboarde, kombinovaný test naživo, hodnotenia) to nikdy nezvládnu, takže test hlási vlastnú chybu testovaného účtu.

---

## Keď je samotná OmniRoute nedosiahnuteľná

Istič poskytovateľa, ochladzovanie pripojenia a zablokovanie modelu – to všetko beží vo vnútri brány. Ak klient nemôže dosiahnuť bránu, dostane chybu pripojenia. OmniRoute nemôže zachytiť toto zlyhanie. Klient sa rozhodne, či to má skúsiť znova a akú správu zobrazí.

OmniRoute rýchlo zlyhá a neposiela žiadne automatické záložné riešenie na strane klienta. Odosielanie žiadostí priamo poskytovateľovi, keď je brána mimo prevádzky, by preskočilo rozpočty, kľúčové zásady, ochranné zábradlia a protokoly žiadostí a účtovalo by sa bez upozornenia na vlastný účet poskytovateľa. Ak chcete použiť klienta bez OmniRoute, prepnite ho explicitne:

- `omniroute config disconnect claude` (alebo `codex`) odkazuje klienta späť na jeho vlastného poskytovateľa. Funguje so zastavenou bránou: upravuje iba konfiguračný súbor klienta a opätovne používa zálohy v `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (alebo `codex`) nasmeruje klienta späť na OmniRoute s nastaveniami uloženými počas pripojenia.

- `GET /api/health` kontroluje živosť bez overenia.
- `GET /api/health/ping` kontroluje pripravenosť vrátane toho, či databáza reaguje.
- `GET /api/monitoring/health` poskytuje overeným volajúcim hlbší prehľad o zdraví.
- `omniroute launch <tool>` sonduje `/api/monitoring/health` pred spustením klienta. Môže automaticky spustiť lokálnu bránu. V prípade `--no-start`, nedostupná brána má za následok `GatewayUnreachable` a ukončovací kód `69`.

Ak chcete odpojiť klienta od OmniRoute, postupujte podľa [Revert client configuration](../guides/UNINSTALL.md#revert-client-configuration).

---

## Ladenie

- Vážené kombo odpovie `503 all_targets_cooling_down` (`Retry-After` je nastavené, `diagnostics.excluded` uvádza každý cieľ s `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → pool je nakonfigurovaný a pripojený, každý cieľ je len vylúčený časovačom odolnosti; varovanie `[COMBO] Weighted selection: every target excluded before dispatch — …` uvádza dôvody a zostávajúce sekundy. `404 no_executable_targets` z toho istého komba znamená, že nebol zasiahnutý žiadny časovač odolnosti (nie je čo spustiť, alebo každý účet zlyhal v sonde dostupnosti). Zostavené v `open-sse/services/combo/pinRecovery.ts` z vylúčení zozbieraných v `targetResolution.ts`.
- Všetky kľúče poskytovateľa preskočené → skontrolujte stav ističa AJ `rateLimitedUntil`/`testStatus` každého pripojenia.
- Poskytovateľ natrvalo vylúčený po okne resetu → kód číta surový `state` namiesto `getStatus()`/`canExecute()`.
- Jeden kľúč zlyhá, ostatné by mali fungovať → uprednostnite cooldown pripojenia pred ističom.
- Zlyhá len jeden model → uprednostnite model lockout pred cooldownom pripojenia.
- Stav by sa mal sám obnoviť, ale neobnoví → skontrolujte časovú pečiatku v budúcnosti + cestu čítania, ktorá obnovuje exspirovaný stav. Trvalé stavy vyžadujú manuálne zmeny.

---

## Potvrdená nedostupnosť modelu

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` je predvolene vypnuté a dá sa povoliť bez reštartu. Vzťahuje sa na trvalé pripojenia OpenAI s jedným kľúčom a kompatibilné pripojenia s overiteľným koncovým bodom dokončenia konverzácie alebo odpovedí. Explicitné HTTP 404 musí identifikovať presný model odoslaný do upstreamu. Dve nezávislé žiadosti do 24 hodín potvrdzujú neprítomnosť tohto pripojenia, revízie, koncového bodu a modelu. Platnosť potvrdenia vyprší 30 dní po druhom pozorovaní. Úspešná odpoveď prijatá pre rovnaký rozsah ju vymaže a zmeny poverení alebo koncového bodu poskytnú aktualizovanému pripojeniu novú revíziu. Sondy môžu stále kontrolovať model a ich zlyhania neprispievajú k potvrdeniu.

Smerovanie preskočí potvrdené ciele a stále môže vybrať iné pripojenie alebo kombinovaný cieľ. Ak žiadny cieľ nezostane vhodný z dôvodu potvrdenej neprítomnosti, priamy chat vráti `404 model_not_found`. Uplynutie nikdy neposkytuje klientsky orientovaný `Retry-After`. Viditeľnosť katalógu a bežné cooldowny sa spravujú oddelene.

<a id="runtime-state--agent-quick-reference"></a>

## Rýchla referencia agenta — stavu behu

> Doslovne presunuté zo `AGENTS.md` → "Resilience Runtime State" (PR #12743), takže sprievodca agentom zostáva pod kontextovým rozpočtom 40 000. Je to zhustený pohľad na vyššie uvedené časti z pohľadu agenta; očíslované časti zostávajú úplným odkazom.

OmniRoute má tri súvisiace, ale odlišné mechanizmy dočasného zlyhania. Pri ladení smerovania ponechajte ich rozsah oddelený. Pozrite si [3-vrstvový diagram odolnosti](../diagrams/exported/resilience-3layers.svg) (zdroj: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ), kde nájdete mapu na prvý pohľad.

### Istič poskytovateľa

**Rozsah** : celý poskytovateľ, napr. `glm`, `openai`, `anthropic`.

**Účel** : zastaviť odosielanie prevádzky poskytovateľovi, ktorý opakovane zlyháva na úrovni upstream/service, aby jeden nezdravý poskytovateľ nespomalil každú požiadavku.

**Implementácia** :

- Základná trieda: `src/shared/utils/circuitBreaker.ts`
- Zapojenie chat gate/execution : `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Stav spustenia API: `src/app/api/monitoring/health/route.ts`
- Zdieľané obaly: `open-sse/services/accountFallback.ts`
- Tabuľka pretrvávajúceho stavu: `domain_circuit_breakers`

**štátov** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: bežná premávka je povolená.
- `DEGRADED`: Zlyhania — v pásme včasného varovania prekročili prah degradácie, ale ešte nie prah prerušenia; premávka stále plynie, na prístrojových doskách sa zobrazuje výstraha. Platný test pripojenia alebo tiché okno bez nového zlyhania ho vráti na `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` má okno).
- `OPEN`: poskytovateľ je dočasne zablokovaný; volajúci dostanú odpoveď poskytovateľa-otvorený okruh alebo kombinované smerovanie preskočí na iný cieľ.
- `HALF_OPEN`: uplynul časový limit resetovania; povoliť žiadosť o sondu. Úspech zavrie istič, zlyhanie ho opäť otvorí.

**Predvolené** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, spotrebované cez `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` v `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` v `src/sse/handlers/chatHelpers.ts`). Prerušovač celého poskytovateľa beží na `circuitBreakerThreshold` / `circuitBreakerReset`:

| Profil   | degraduje pri | otvára sa o (`circuitBreakerThreshold`) | resetovať (`circuitBreakerReset`) |
| -------- | ------------: | --------------------------------------: | --------------------------------: |
| OAuth    |           `5` |                                     `8` |                             `60s` |
| kľúč API |           `7` |                                    `12` |                             `30s` |

Profil `local` (zlyhania `2` / `15s`) tiež existuje v `PROVIDER_PROFILES`, ale nie je zapojený do ističa: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) akceptuje iba `oauth` alebo `apikey` a `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) vráti jeden z týchto dvoch (neregistrovaní poskytovatelia dostanú `apikey`).

`PROVIDER_PROFILES` tiež definuje `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) a `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, kde miestne hodnoty sú inertné z rovnakého dôvodu ako vyššie: tieto napájajú** okenná brána otvoreného globálneho poskytovateľa Cooldown** (`PROVIDER_COOLDOWN_ENABLED`, predvolene vypnuté) — položka na úrovni poskytovateľa v `open-sse/services/providerCooldownTracker.ts` sa počíta len ako chladenie po zlyhaniach `providerFailureThreshold` vo vnútri `providerFailureWindowMs` a potom sa ochladzuje pre `providerCooldownMs`. Sú to NOT prahy živého ističa — ich nenaladia na očakávanie správania ističa. Každé predvolené nastavenie je prepísateľné cez vars env `OMNIROUTE_PROVIDER_BREAKER_*` a `OMNIROUTE_CIRCUIT_BREAKER_*` ; runtime-presná referenčná tabuľka žije v `docs/architecture/RESILIENCE_GUIDE.md`.

Len stavy zlyhania na úrovni poskytovateľa by mali vypnúť istič poskytovateľa:

```ts
(408, 500, 502, 503, 504);
```

Nevypínajte istič celého poskytovateľa pri bežných chybách account/key/model ako je väčšina prípadov `401`, `403` alebo `429`. Tie zvyčajne patria k vychladnutiu pripojenia alebo uzamknutiu modelu. Generický poskytovateľ kľúča API `403` by mal byť obnoviteľný, pokiaľ nie je klasifikovaný ako chyba terminálu provider/account.

Prerušovač používa lenivé obnovenie, nie časovač na pozadí. Keď platnosť `OPEN` vyprší, hodnoty ako `getStatus()`, `canExecute()` a `getRetryAfterMs()` obnovia stav na `HALF_OPEN`, takže informačné panely a zostavovatelia kombo kandidátov nevylučujú poskytovateľa, ktorého platnosť vypršala, navždy.

### Ochladenie pripojenia

**Rozsah** : jeden poskytovateľ connection/account/key.

**Účel** : dočasne preskočte jedno zlé key/account a zároveň povolíte ostatným pripojeniam pre toho istého poskytovateľa pokračovať v poskytovaní žiadostí.

**Implementácia** :

- cesta Write/update : `src/sse/services/auth.ts::markAccountUnavailable()`
- Účet selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Výpočet cooldownu: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Nastavenia: `src/lib/resilience/settings.ts`

Dôležité polia o pripojeniach poskytovateľa:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Počas výberu účtu sa pripojenie preskočí, keď:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Cooldowny sú tiež lenivé: keď je `rateLimitedUntil` v minulosti, pripojenie sa znova stáva spôsobilým. Pri úspešnom použití `clearAccountError()` vymaže `testStatus`, `rateLimitedUntil`, chybové polia a `backoffLevel`.

Predvolené správanie pri ochladzovaní pripojenia:

- základný cooldown OAuth : `5s`.
- Cooldown základne API kľúča: `3s`.
- Kľúč API `429` by mal uprednostňovať upstream rady na opakovanie (`Retry-After`, resetovať hlavičky alebo analyzovateľný resetovací text), ak sú k dispozícii.
- Opakované opraviteľné zlyhania používajú exponenciálne stiahnutie:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Ochrana pred hromovým stádom bráni súbežným poruchám na rovnakom pripojení opakovane predlžovať chladenie alebo dvojnásobné zvyšovanie `backoffLevel`.

Koncové stavy nie sú cooldowny. `banned`, `expired` (ktorý sa stane koncovým až po N opakovaných pokusoch cez `EXPIRED_RETRY_MAX`) a `credits_exhausted` majú zostať nedostupné, kým sa credentials/settings nezmení alebo kým ich operátor neresetuje. Neprepisujte stavy terminálu prechodným stavom ochladzovania.

### Uzamknutie modelu

**Rozsah** : model + +

**Účel** : vyhnite sa deaktivácii celého pripojenia, keď je pre toto pripojenie nedostupný iba jeden model alebo je preň kvóta obmedzená.

Príklady:

- Poskytovatelia kvót pre model vracajú `429`.
- Miestni poskytovatelia vracajú `404` pre jeden chýbajúci model.
- Zlyhania povolení mode/model špecifické pre poskytovateľa, ako sú napríklad vybrané režimy Grok.

Uzamknutie modelu žije v `open-sse/services/accountFallback.ts` a umožňuje rovnaké pripojenie naďalej obsluhovať ďalšie modely.

### Návod na ladenie

- Ak sa preskočia všetky kľúče pre poskytovateľa, skontrolujte stav prerušovača poskytovateľa a `rateLimitedUntil`/`testStatus` každého pripojenia.
- Ak sa po okne resetovania zobrazí poskytovateľ natrvalo vylúčený, skontrolujte, či kód nečíta nespracovaný `state` namiesto použitia `getStatus()`/`canExecute()`.
- Ak jeden kľúč poskytovateľa zlyhá, ale ostatné by mali fungovať, uprednostnite chladenie pripojenia pred prerušovačom poskytovateľa.
- Ak zlyhá iba jeden model, uprednostnite uzamknutie modelu pred vychladnutím pripojenia.
- Ak by sa stav mal sám obnoviť, mal by mať budúci časový limit timestamp/reset a cestu na čítanie, ktorá obnoví stav s vypršanou platnosťou. Trvalé stavy vyžadujú manuálne zmeny poverení alebo konfigurácie.

---

## TLS fingerprinting a stealth

Stealth špecifický pre jednotlivých poskytovateľov (JA3/JA4, CCH, obfuskácia) je dokumentovaný samostatne — pozri `docs/security/STEALTH_GUIDE.md` (git; nie je skompilovaný do `/docs`).

---

## Testovanie odolnosti (Fáza 8 · Blok C)

Okrem jednotkových testov logiky odolnosti tri testy preverujú runtime za reálnych
podmienok stresu/zlyhania (všetky sú integračné/nočné — žiadne neblokujú PR):

| Test        | Popis                                                                                                                                                                               | Spustenie                              |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| Chaos       | Falošný upstream uzol vnáša reálnu latenciu/resety/timeouty/503; overuje, že sa circuit breaker otvorí a zotaví a že `checkFallbackError` klasifikuje 503 ako obnoviteľný fallback. | `RUN_CHAOS_INT=1 npm run test:chaos`   |
| Heap-growth | ~500 streamov na `createSSEStream` pod `--expose-gc`; zlyhá, ak heap narastie nad stanovený strop (ochrana pred OOM #3069).                                                         | `npm run test:heap`                    |
| k6 soak     | Trvalé zaťaženie voči `/api/monitoring/health`; prahové hodnoty p95/chybovosti.                                                                                                     | `k6 run tests/load/k6-soak.js` (nočné) |

Orchestruje `.github/workflows/nightly-resilience.yml` (cron + dispatch). V predvolenom
`test:integration` sa chaos a heap testy samé preskočia (bez `RUN_CHAOS_INT`/`--expose-gc`).

---

## Pozri tiež

- [Príručka architektúry](./ARCHITECTURE.md) — Architektúra systému a vnútorné detaily
- [Používateľská príručka](../guides/USER_GUIDE.md) — Poskytovatelia, kombinácie, integrácia CLI
- [Motor Auto-Combo](../routing/AUTO-COMBO.md) — 16-faktorové skórovanie, balíky režimov
