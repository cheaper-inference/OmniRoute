# Resilience Guide (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute má tři odlišné, ale související mechanismy odolnosti. Každá má jiný rozsah a účel. Při ladění směrovacího chování je uchovávejte odděleně.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Zdroj: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Přepíná přednost Env-vs-dashboard pro odolnost.** Volitelná odolnost přepíná nasazená z prostředí — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — poskytuje pouze _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Boolean přetrvával v `resilienceSettings` (Dashboard →** Nastavení → Resilience** / `PATCH /api/resilience`, uložený v `key_value`) vítězí nad hodnotou env: normalizace (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) udržuje uloženou booleovskou hodnotu, kdykoli existuje. Nastavení takové env var na `true` v nasazení, kde je řídicí panel již uložen `false` proto nic nemění — přepněte přepínač** Nastavení → Resilience** (nebo vymažte uložené pole).

## 1. Jistič poskytovatele

**Rozsah:** celého poskytovatele (např. `glm`, `openai`, `anthropic`).

**Účel:** zastavit odesílání provozu poskytovateli, který opakovaně selhává na úrovni upstream/service.

**Implementace:**

- Základní třída: `src/shared/utils/circuitBreaker.ts`
- Elektroinstalace: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Stav API: `GET /api/monitoring/health`
- Resetovat API: `POST /api/resilience/reset`
- Obaly: `open-sse/services/accountFallback.ts`
- tabulka DB : `domain_circuit_breakers`

**státy:**

- `CLOSED` — normální provoz povolen
- provoz `DEGRADED` — je stále povolen, ale jsou sledována zvýšená selhání poskytovatele; vrátí se k `CLOSED` při dostatečném počtu úspěchů, při platném testu připojení nebo po nejdelším držení `OPEN` pro poslední druh selhání (jeho hodnota `cooldownByKind`, jinak `resetTimeout`, × `maxBackoffMultiplier`, alespoň jedno cooldown) bez nového selhání
- poskytovatel `OPEN` — dočasně zablokován; kombinované směrování to přeskočí
- `HALF_OPEN` — reset timeout uplynul; žádost o sondu povolena

**Konfigurovatelné výchozí hodnoty (`open-sse/config/constants.ts`, zobrazeno v nastavení řídicího panelu → → odolnost):**

| Třída    | Degradováno na | Otevírá v  | Resetovat časový limit |
| -------- | -------------- | ---------- | ---------------------- |
| OAuth    | 5 selhání      | 8 selhání  | 60. léta               |
| API klíč | 7 selhání      | 12 selhání | 30. léta               |

`degradationThreshold` řídí, kdy poskytovatel zadá `DEGRADED`; `failureThreshold` řídí, kdy se otevře a je přeskočeno. `PROVIDER_PROFILES.local` (2 selhání / 15 s) je definováno v `open-sse/config/constants.ts` but** ještě není zapojeno** : `getProviderCategory()` vrací pouze `oauth` nebo `apikey`, takže místní poskytovatelé používají profil OAuth nebo API-key.

**Cestovní kódy:** pouze stavy na úrovni poskytovatele `[408, 500, 502, 503, 504]`. Udělejte NOT trip pro chyby na úrovni účtu (většina 401/403/429 — patří do cooldownu nebo lockoutu).

**Líné zotavení:** když `OPEN` vyprší, `getStatus()`, `canExecute()`, `getRetryAfterMs()` obnoví stav na `HALF_OPEN`. Stejné čtení (a další selhání) rozloží zastaralý `DEGRADED` zpět na `CLOSED`. Není potřeba žádný časovač na pozadí.

---

### Přihlaste se do globálního Cooldown poskytovatele (window gate)

čtvrtý,** přihlásit se** vrstva (`PROVIDER_COOLDOWN_ENABLED`, výchozí** vypnuto** ) uchovává paměť křížových požadavků selhávajících poskytovatelů v `open-sse/services/providerCooldownTracker.ts`, konzultována s kombinovaným cílovým rozlišením, takže po sobě jdoucí kombinované požadavky přestanou znovu procházet poskytovatelem, který právě selhal. Záznamy na úrovni poskytovatele respektují bránu okna `PROVIDER_PROFILES` :

| Profil   | cesty po (`providerFailureThreshold`) | uvnitř (`providerFailureWindowMs`) | chladí pro (`providerCooldownMs`) |
| -------- | ------------------------------------: | ---------------------------------: | --------------------------------: |
| OAuth    |                                  `10` |                            `15min` |                            `5min` |
| API klíč |                                  `15` |                            `30min` |                           `10min` |

Pod prahovou hodnotou je poskytovatel** ne** považováno za chlazení; úspěch otevře okno. Záznamy na úrovni připojení (`provider:connectionId`) místo toho zachovávají exponenciální `minRetryCooldownMs → maxRetryCooldownMs` backoff. Přepíše: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Regresní stráž: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Ochlazování připojení

**Rozsah:** jediný poskytovatel connection/account/key.

**Účel:** přeskočte jeden špatný klíč, zatímco ostatní připojení pro stejného poskytovatele budou nadále sloužit.

**Implementace:**

- Označit jako nedostupné: `src/sse/services/auth.ts::markAccountUnavailable()`
- Výběr: `getProviderCredentials*` ve stejném souboru
- Cooldown calc: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Nastavení: `src/lib/resilience/settings.ts`

**Pole na připojení:**

- `rateLimitedUntil` — časové razítko, dokud nevyprší cooldown
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — exponenciální počítadlo backoff

**Výchozí cooldowny:**

- základna OAuth : 5s
- Základní API klíč: 3s
- Klíč API 429: preferuje text resetování `Retry-After` /reset headers/parseable proudu
- Ústup: `baseCooldownMs * 2 ** failureIndex`

**Zpoždění opakování podle poskytovatele.** Stránka s podrobnostmi o poskytovateli má a** Zpoždění opakování** vyberte (Auto, 15s až 1h). Ušetří `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, až `PATCH /api/resilience`). Když chyba limitu rychlosti nenese žádnou nápovědu pro opakování proti proudu, tato hodnota nahradí škálované stažení pro poskytovatele a resetuje `backoffLevel` na 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Priorita pro chybu s omezenou rychlostí, nejprve nejvyšší: nápověda k opakování upstreamu, poté `providerSpecificData.rotationOverrides.rateLimitResetSeconds` pro každé připojení, poté zpoždění opakování podle poskytovatele, poté env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS` a poté škálované stažení. Auto odstraní pole. Ovlivňuje pouze důvod omezení rychlosti, nikoli koncové stavy.

**Interní strop `Retry-After` na poskytovatele.** Volitelné `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (celé číslo, 1–2592000, `PATCH /api/resilience`, ve výchozím nastavení prázdné) ohraničuje interní čekání NEW, které pochází z upstream hlavičky `Retry-After` : cooldown connection/model v `checkFallbackError()`, interní čekání načtené cestami chyb streamování a non-streaming (`internalRetryAfterMs`), pauza stavu klíče a cooldown Codex. Rozloží se na efektivní profil jako `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). pravidla:

- Pouze čekání vytvořená po uložení nastavení jsou omezena; již uložené cooldowny vyprší v původním čase.
- S nastaveným stropem se `Retry-After` čte striktně: kladné celé sekundy nebo budoucí datum HTTP. `60junk`, `-1`, `0`, `1.5` a data vypršení platnosti jsou vyřazena a platné `X-RateLimit-Reset` pak stále platí s původní dobou trvání (nikdy není omezeno).
- Explicitní cooldowny pravidel, denní (TPD), týdenní cesty a cesty kvóty relace, body/`RetryInfo` tipy a syntetická úprava brány si zachovávají své vlastní termíny.
- `Retry-After` odeslaná zpět klientům není omezena tímto nastavením, ať už s hodnotou nebo bez ní, u chyb streamování i bez streamování: zůstává tak, jak byla odeslaná upstreamem, podléhá pouze `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Poskytovatel bez hodnoty přesně zachovává předchozí chování. Neexistuje žádný příznak funkce.

**Strážce stáda proti hromu:** zabraňuje souběžným poruchám z příliš dlouhého ochlazení nebo dvojnásobného zvýšení `backoffLevel`.

**Souběžné limity 429 nešplhají po žebříčku backoff.** `429`, jehož tělo hlásí limit souběžnosti ("příliš mnoho souběžných požadavků", "limit souběžnosti", "limit paralelních požadavků", GLM `并发数过高`), znamená, že účet je v pořádku, ale zaneprázdněn. `checkFallbackError()` vrací důvod `concurrency_limited`: přepněte nyní na další připojení, ochlaďte toto na pevné `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) nebo nápovědu pro opakování proti proudu, ponechte `backoffLevel` nezměněné a nastavte `skipProviderBreaker`. Explicitní tělo kvóty stále vítězí, takže tělo, které také odpovídá vzoru kvóty, zůstává verdiktem kvóty. Detekce: `looksLikeConcurrencyLimit()` v `src/shared/utils/classify429.ts`; verdikt: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` ( `FailureKind` jističe) se nemění a pro tato těla stále čte `rate_limit`.

**Zastavení streamovaného obsahu účet neochlazuje.** Když se hlídací pes zablokování obsahu (`open-sse/utils/streamHandler.ts`) vzdá streamu, který včas neodeslal žádný modelový výstup, `markAccountUnavailable()` zaznamená chybu na připojení, ale nenastaví žádné cooldown: zablokování patří k tomuto požadavku, nejčastěji jde o dlouhé uvažování, zatím bez výstupu. Operátoři se mohou znovu přihlásit pomocí `resilienceSettings.streamStallCooldown.enabled` (výchozí `false`).

**Signál latence přihlášení pro výběr účtu `p2c`.** Každý odeslaný pokus zaznamená svůj čas do prvního bajtu a výsledek na připojení (a na model + připojení) v průběžném okně v paměti: posledních 20 vzorků do 15 minut (`open-sse/services/connectionLatencyTracker.ts`, zaznamenané z `safeLogEvents()` v `src/sse/handlers/chatHelpers.ts`). Když je `resilienceSettings.p2cLatency.weight` nad `0` (rozsah 0-20, výchozí `0` = vypnuto), `compareP2CConnections()` v `src/sse/services/auth.ts` přidá až `weight` bodů ke každému kandidátovi z dvojice. Polovina z toho pochází z latence jako poměr k rychlejšímu kandidátovi (dvakrát pomalejší trvá celou polovinu) a polovina z průběžné chybovosti. Termín platí pouze v případě, že oba kandidáti mají alespoň 3 vzorky, takže nové účty nejsou penalizovány a jeho strop zůstává pod sankcemi za blokování a vyčerpání kvót. Toto pravidlo znamená, že pomalý účet udržuje remízu proti účtu, který nikdy nebyl vyzkoušen, takže nevyzkoušený nikdy nedostane své první vzorky. `p2cLatency.oneSidedFloorMs` (rozsah 0-600000, výchozí `0` = vypnuto) volí jednostranné srovnání: když má pouze jeden kandidát 3 vzorky, dostane penalizaci za latenci, pokud je jeho průměrný TTFB nad podlahou, měřeno vůči podlaze (dvojnásobek minimální hodnoty zabere celou polovinu), plus jeho polovina chybovosti. Nevyzkoušený kandidát není nikdy penalizován. Nepřidává žádný vlastní okruh: neúspěšné účty jsou stále řešeny vrstvami cooldown, lockout a breaker. Nastavte ji pomocí `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` nebo `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` pro přidání jednostranné podlahy.

**Rámce uvažování restartují rozpočet na zastavení obsahu.** Model uvažování může myslet celé minuty před svým prvním viditelným tokenem: Claude streamuje snímky `thinking_delta`, jejichž text může být prázdný, a Responses API streamuje jednu položku uvažování za druhou. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) rozpozná tyto snímky a hlídací pes na každém z nich znovu spustí rozpočet, místo aby tah zrušil. Stále nejsou výstupem modelu, takže tah, který končí pouze uvažováním, je stále hlášen jako prázdný, a tah, který zastaví uvažování a vysílá pouze tlukot srdce, stále vypne hlídacího psa.

Binární rámce `reasoningContentEvent` Kiro s neprázdným podpisem zachovávají tuto uvažovací aktivitu prostřednictvím exekutoru jako prázdnou deltu `reasoning_content`. Podpis se nepředává. Metadata, neúplné snímky a prázdné podpisy nerestartují rozpočet obsahu; stále platí časový limit nezávislého aktivního streamu a zrušení klienta (`open-sse/executors/kiro/reasoning.ts`).

**Stavy terminálu (NOT cooldowny):**

- `banned` — nastaveno detekcí zakázaného klíčového slova / zákazu účtu (viz [BAN_DETECTION](../security/BAN_DETECTION.md) ). Odmítnutí na základě požadavku (`request_rejected`, např. Anthropic OAuth 403 "Požadavek není povoleno") nikdy nenastavujte: počítají se na připojení a model a vyřazují tento model z rotace s rostoucím cooldownem omezeným na `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h), nebo ochlazují připojení, když není znám žádný model — `open-sse/services/requestRejectedStreak.ts`
- `expired` (přechody na terminál po omezených opakováních — `EXPIRED_RETRY_MAX = 3` s exponenciálním stažením — takže přechodné chyby OAuth se mohou samy vyléčit, než bude účet trvale deaktivován)
- `credits_exhausted`

Ty přetrvávají, dokud se nezmění pověření nebo je operátor neobnoví. Nepřepisujte stavy svorek přechodným stavem ochlazení.

**Líné zotavení:** když `rateLimitedUntil` skončí, připojení se znovu stane způsobilým. Při úspěšném použití `clearAccountError()` vymaže všechna chybová pole.

### Odhlášení chlazení na připojení (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` udržuje spojení směrovatelné přes každé přechodné selhání. Chyba je stále zaznamenána (`lastError`, `errorCode`), ale:

- trvalé ochlazování nikdy nedrží: `buildMergedConnectionUpdate()` v `src/lib/db/providers.ts` klesne budoucí `rateLimitedUntil`, přechodné `testStatus` (`unavailable` / `rate_limited`) a `backoffLevel` přes `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), podle toho, který zapisovač je vytvořil; `setConnectionRateLimitUntil()` je neoperace;
- povolením příznaku se vymaže to, co již přetrvávalo, a `clearCoolingForOptedOutConnections()` takové řádky při spuštění vymaže;
- uzamčení modelu (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex child (codex/spark) cooldown, jistič v rozsahu připojení, kombinovaný sledovač ochlazení na připojení, blok semaforu účtu a upstream pauzy správce rychlostního limitu všechny čtené `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2s cache).

Terminálové stavy (`banned`, `expired`, `credits_exhausted`, `deactivated`) stále odpojují připojení, stejně jako Claude „blokovat extra využití“ hlídač výdajů (`lastErrorSource: "extra_usage"`), což je spíše politika operátora než chlazení. Mechanismy na úrovni poskytovatele (jistič poskytovatele, chladící okno poskytovatele) nejsou ovlivněny.

### Claude OAuth use wall: + relace limit relace s nižší prioritou

**Rozsah:** jedno připojení Claude předplatného (OAuth). Obě funkce jsou** přihlášení za připojení** (Upravit sekci připojení → Claude → `lowPriorityMode` / `autoLimitReset` v `providerSpecificData`, oba jsou standardně vypnuty) a zrcadlit příkazy Claude Code a `/low-priority` `/limit-reset` (smlouva drátu zachycená z Claude Code 2.1.263).

**Implementace:**

- Klasifikace odezvy stavového stroje + : `open-sse/services/claudeLowPriority.ts`
- Resetovat klienta status/claim : `open-sse/services/claudeLimitReset.ts`
- Hák exekutora (vložení záhlaví + opakování stejného účtu): `open-sse/executors/base.ts::execute()`
- Trvalost přihlášení: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Spoušť:** 5hodinová uživatelská zeď — a `429` jejíž záhlaví nesou `anthropic-ratelimit-unified-status: rejected`, a pokud je účet způsobilý, `anthropic-ratelimit-unified-slow-offer: treatment`. Před první stěnou 429 není nic odesláno; shluk 429 bez sjednocených hlaviček prochází normální cestou ochlazování.

**Pruh s nižší prioritou** (`lowPriorityMode`):

- Na zdi 429 exekutor nabídku přijme a okamžitě to zopakuje** stejný** účet se `anthropic-usage-limit: slow`; pruh zůstane aktivní, dokud nebude oznámeno `anthropic-ratelimit-unified-reset` (+ 60s milost) a každý požadavek v tomto okně nese záhlaví. Zachycená 429 nikdy nedosáhne `handleChatCore`, takže spojení je** ne** uvést do cooldownu a neotáčet se.
- `anthropic-ratelimit-unified-slow-status` on later responses: `active` / `not_needed` keep the lane; `slot_busy` (429) or a `529` wait the server's `anthropic-ratelimit-unified-slow-retry-after` (default 20s, clamp 5–600s, ±30% jitter) and retry, bounded by `anthropic-ratelimit-unified-slow-max-wait` (default 20 min, clamp 1 min–6 h) — past that the lane ends and a 10-minute cool-off blocks re-acceptance. The wait is additionally capped by what is left of the request's own upstream-start timeout (`resolveFetchStartTimeout`, 10 min by default) minus a 5 s margin: without that cap the 20-minute default max-wait would outlive the request and the sleep would be aborted mid-wait, surfacing a `TimeoutError` instead of the graceful `max_wait` end + cool-off.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, převrácení okna o 5h nebo `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (které to ukončí jako `extra_usage` v jakémkoli stavu, protože zaplacený přebytek nyní pokrývá zeď) ukončí jízdní pruh; odezva pak proudí do normální dráhy ochlazování. `budget_exhausted` je zapamatováno až do ohlášeného resetování rozpočtu (≤ 8 dní).
- Kontrola zdi probíhá po 400 vlastních pokusech provedených vykonavatelem (úpravy kontextu, svorky thinking/effort, automatické učení parametrů), takže zeď 429, která se vynoří pouze na jeden z těchto pokusů, je stále zachycena místo toho, aby dosáhla chladící cesty.
- Stav je v paměti na připojení (restart stojí jednu zeď navíc 429 za opětovné přijetí).

**Resetování limitu relace** (`autoLimitReset`, vyzkoušeno před jízdním pruhem, když jsou oba zapnuté):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` blok; když `arm: "reset"` a `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` s `{ "program": "juniper_tide" }` (organizace UUID z `providerSpecificData.organizationUUID`, bootstrap záložní).
- `result: reset|not_limited` → požadavek je opakován plnou rychlostí (žádná pomalá hlavička). `already_used` / `not_offered` memoise `next_available_at` (výchozí jeden týden); jakékoli selhání ustoupí 15 minut. Reset se provádí jednou týdně a stále se započítává do týdenního limitu.

Regresní stráže: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Automatická aplikace bankovaných resetů

**Rozsah:** připojení předplatného Codex a Claude (OAuth).** Přihlásit se** : nastavení `bankedResetAutoApply` je ve výchozím nastavení vypnuto a v režimu `dry-run` (Nastavení → AI → Automatická aplikace bankových resetů).

**Účel:** utrácet bankovní resety samy o sobě, když účet narazí na překážku používání, namísto čekání, až operátor stiskne „Uplatnit“ na stránce Limity poskytovatele.

| Typ kreditu (`creditTypes`) | Co je vykoupeno                             | Kde to běží                                                           |
| --------------------------- | ------------------------------------------- | --------------------------------------------------------------------- |
| `codexCredits`              | Codex resetovat kredity                     | práce na pozadí, každých 60 s                                         |
| `claudeCredits`             | Claude bankovní granty (`GRANT` kredity)    | práce na pozadí, každých 60 s                                         |
| `claudeSessionReset`        | Claude reset týdenního limitu relace (výše) | cestu požadavku, prostřednictvím stejných zásad jako přepínač na účet |

**Implementace:**

- Čisté rozhodnutí (jedno pravidlo nastavené pro obě cesty): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Úloha na pozadí: `src/lib/services/bankedResetAutoApply.ts` (zahájena v `src/instrumentation-node.ts`)
- Claude brána request-path: `src/lib/usage/claudeSessionResetPolicy.ts`, registrovaná prostřednictvím `setClaudeLimitResetPolicy()` v `open-sse/services/claudeLimitReset.ts`
- Historie, čepice a webhook: `src/lib/usage/bankedResetAudit.ts`
- Historie API: `GET /api/settings/banked-reset-auto/history?limit=50` (autorizace správy)

**Rozhodovací pořadí** (první chybné pravidlo je zaznamenaný důvod):

1. Funkce je vypnutá, typ kreditu vypnut nebo účet mimo rozsah (`accountScope` `all` / `selected` plus mapa `connections` pro jednotlivé účty).
2. Mimo volitelný plán UTC (`startHourUtc` > `endHourUtc` překročí půlnoc).
3. Limity za posledních 24 hodin: `maxPerAccountPerDay` (1), `maxPerDay` (3) a `minSpacingMinutes` (30) mezi libovolnými dvěma odkupy.
4. Spouštěč: zazděné okno `session` nebo `weekly` (čteno z `getQuotaWindowStatus().reachedThreshold`, nikoli `isAccountQuotaExhausted()`, které pouze hlásí účet s každým utraceným oknem) nebo kredit, který vyprší do `expiringCreditHours` (24) na účtu, který použil alespoň `expiringCreditMinUsedPercent` (50).
5. Ochrana přirozeného resetu: přeskočte, když se zazděné 5hodinové okno resetuje v rámci `sessionResetGuardMinutes` (90) nebo zazděné týdenní okno v rámci `weeklyResetGuardHours` (12).
6. Týdenní minimum: přeskočte 5hodinový reset, když je týdenní zbývající čas pod `weeklyFloorPercent` (10).
7. režim `last-resort` : přeskočte, dokud jinému účtu v rozsahu stejného poskytovatele zbývá v obou oknech alespoň `poolHeadroomPercent` (10). Spouštěče s vypršením kreditu toto obcházejí.
8. `dry-run` zaznamená řádek a nic neproplatí; `last-resort` a `eager` vykoupit.

Chybějící údaje o kvótě nikdy neodemknou uplatnění: neznámý čas resetování nebo týdenní využití přeskočí.

**Resetování relace Claude :** s vypnutou funkcí nebo vypnutým `claudeSessionReset` se přepínač `autoLimitReset` pro jednotlivé účty rozhoduje přesně jako dříve. Když jsou oba zapnuté, tato funkce nahrazuje přepínače pro jednotlivé účty: příslušný účet může nárokovat pouze tehdy, když to zásady povolují, a v režimu `dry-run` není nárokován žádný nárok.

**Bezpečnost:** zakázka uplatní maximálně jeden kredit na zaškrtnutí, rozhodne se před uvedením kreditů (přeskočený účet není nikdy uveden), používá klíče idempotence `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` a po neúspěšném zařazení nebo vyplacení účet na 1 hodinu odloží. Každé rozhodnutí o zpětném odkupu, selhání a suchém běhu je zapsáno do `audit_log` (`action: "bankedReset.redeem"`, žádné tokeny nebo kreditní ID); čepice se počítají z těchto řádků, takže přežijí restarty. Úspěšné odkupy také vystřelí webhook `provider.reset_redeemed`.

Regresní stráže: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Afinita relace (#7274)

**Rozsah:** jedna klientská relace (záhlaví `X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ) připojená k jednomu připojení, pro** žádný** poskytovatel.

**Účel:** ponechat vícekolového agenta (Claude Code, pomocníka, vlastní agenty) na stejném účtu napříč požadavky, což snižuje ztráty kontextu mezi účty a opakované 429 429 u poskytovatelů se stavem relace na účet.

**Implementace:**

- rozlišení TTL : `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Nové piny: `fill-first`, `priority` a `cost-optimized` připnou novou relaci k prvnímu způsobilému účtu v pořadí priority (přeskočení účtů při jejich omezení souběžnosti), takže nižší priority zůstanou pouze při selhání. `expiry-first` s `expiryFirstOrder: "deadline"` jej připojí k účtu, jehož kvóta se resetuje jako první. Ostatní strategie účtu a `expiry-first` ve výchozím pořadí `rate` jej připnou k nejméně nedávno používanému účtu (`startsNewSessionsOnLru()`).
- Extrakce záhlaví (obecné, jakýkoli poskytovatel): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Přetrvávající pin tabulka: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Nastavení: `sessionAffinityTtlMs` (globální TTL v ms, `0` deaktivuje) — `src/lib/db/settings.ts`. Přejmenováno z Codex-only `codexSessionAffinityTtlMs` migrací `124_generic_session_affinity_ttl.sql`, která přenáší jakékoli dříve nakonfigurované Codex TTL jako nové výchozí nastavení.

Před #7274 bylo `resolveSessionAffinityTtlMs()` tvrdě zálohováno na `0` pro každého poskytovatele kromě `codex`, takže nastavení TTL (a hlavičky relací) nemělo žádný účinek nikde jinde, i když mechanismus připínání a extrakce hlaviček již byly bez ohledu na poskytovatele. Oprava odstranila předčasný návrat; TTL nyní platí jednotně pro každého poskytovatele, jakmile je globálně nastaven nad `0`.

Tyto tři hlavičky s afinitou k relaci nejsou nikdy předávány upstream — exekutorům, kteří vytvářejí své vlastní upstream hlavičky od nuly, místo aby procházeli klientskými hlavičkami, takže toto zůstává pouze interním korelačním id.

### převzetí služeb při selhání po odvolaném pověření (`revokedCredentialFailover`)

**Rozsah:** jeden požadavek klienta (každý cíl kombinovaného požadavku jej sdílí). Přihlásit se; chybí nebo `any-account` zachovává výchozí převzetí služeb při selhání.

**Účel:** když účet odpoví s třídou odvolání 401 (`token_invalidated`, `token_revoked`, odmítnutý obnovovací token, deaktivovaný účet), výchozí router přehraje požadavek na dalším účtu. U sedadel OAuth, která sdílejí jeden upstream pracovní prostor (například několik sedadel ChatGPT Business/Team ), se přehraje konverzace, která začala na odvolaném sedadle na sourozeneckém sedadle stejného pracovního prostoru. Operátoři, kteří by raději uvedli na povrch 401, mohou toto převzetí služeb při selhání omezit nebo vypnout.

- Nastavení: `revokedCredentialFailover: { mode, providers }` — `mode` je `any-account` (výchozí), `other-workspace` (přeskočit účty se stejným `providerSpecificData.workspaceId`, hodnota Codex odesílá jako `chatgpt-account-id`) nebo `none` (žádný jiný účet poskytovatele, klient dostane 401). `providers` přepíše `mode` na ID poskytovatele. Schéma: `src/shared/validation/settingsSchemas.ts`; rozlišení: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Vynucení: `src/sse/handlers/chat/revokedCredentialFailover.ts` (klasifikátor a ochrana v rozsahu požadavků), zapojeno do `handleSingleModelChat` v `src/sse/handlers/chat.ts`. Kombinovaný cíl, který strážce blokuje, je zodpovězen lokálně pomocí `revoked_credential_failover_blocked`, kódu s rozsahem požadavku, takže účet, který nikdy nevytočil, není ochlazen.
- Změní se pouze převzetí služeb při selhání v požadavku. Odvolaný účet je stále označen `markAccountUnavailable` a obnovovací cestou jako dříve a pozdější požadavek je směrován normálně. Účty bez ID pracovního prostoru nejsou nikdy považovány za sdílené; použijte `none` když je to příliš tolerantní.

Regresní stráž: `tests/unit/revoked-credential-failover.test.ts`.

### Exkluzivní zapůjčení připojení ke spravované relaci

**Rozsah:** jeden aktivní spravovaný HTTP client/session vlastní jedno způsobilé připojení OmniRoute.

**Účel:** poskytovat trvalé výhradní vlastnictví připojení pro klienty, kteří potřebují pevný směrovací plot napříč požadavky. To se liší od afinity relace, což je mírná preference kontinuity: exkluzivní pronájem přetrvává ve stavu životního cyklu v SQLite, vynucuje si globální jedinečnost aktivního vlastníka a aktivního připojení a odmítá zastaralé generování před odesláním poskytovatele.

Tato funkce je volitelná pomocí klíče API. Spravovaný klíč musí mít rozsah `lease:exclusive` a explicitní neprázdný seznam `allowedConnections`. Jakýkoli klient HTTP může používat koncový bod životního cyklu; není vyžadován žádný název klienta, uživatelský agent, poskytovatel, metoda OAuth ani model. Pronájem vlastní připojení, nikoli model, takže změna modelu zachovává vazbu, zatímco připojení zůstává běžně způsobilé. Pravidla normálního modelu, kvóty, zdraví, cooldownu a seznamu povolených zůstávají směrodatná a mohou převést stejnou generaci na jiné bezplatné způsobilé připojení.

Životní cyklus je `POST /api/v1/session-leases` s akcemi JSON `acquire`, `renew` a `release`. Spravované požadavky na odvození představují neprůhlednou hodnotu `X-OmniRoute-Lease-Owner` a přesnou `X-OmniRoute-Lease-Generation`. Vlastník používá `vlo_` následované 43 znaky base64url; je uložen pouze její hash SHA-256. Každý konečný expediční plot také váže ověřený klíč API ID a aktivní připojení ID. Hlavičky řízení zapůjčení jsou odstraněny z protokolů, uložených snímků požadavků a hlaviček prováděcího programu.

Pokud má běžné směrování způsobilé spravované kandidáty, ale každý volný kandidát je obsazený zahraničním aktivním pronájmem, OmniRoute vrátí HTTP `429`, kód pro pronájem-kapacita-nedostupný, stav čekání na kapacitu a ohraničený `Retry-After` odvozený od nejbližšího relevantního vypršení platnosti. Obyčejná prázdná způsobilost není sporem o pronájmu a zachovává si svou stávající sémantiku chyby směrování.

Související mechanismy zůstávají samostatné:

- Obsazenost relace OAuth je procesně lokální soft distribuce pro účty OAuth.
- Semafory účtů udělují povolení souběžnosti požadavků a končí, když je požadavek dokončen.
- Exkluzivní řízené relace pronájmu jsou trvalé vlastnictví životního cyklu s generačním plotem.

---

## 3. Blokace modelu

**Rozsah:** trojice poskytovatel + připojení + model.

**Rozsah podle stavového kódu:** stav, který selhání způsobil, určuje, do kterého klíče blokace zapíše
(`resolveLockoutScope()` v `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — signál kvóty nebo oprávnění — uzamkne **rodinu kvót**:
  u codexu celý rozsah `codex` / `spark` (každý model `gpt-5*` daného
  připojení), u ostatních poskytovatelů `getQuotaScopedModelForProvider()`.
- `404` uzamkne základní model (`getModelLockKey()` zužuje rozsah `not_found`).
- Jakýkoli jiný stav — přenosová nebo serverová selhání `5xx` a vlastní
  syntetizovaný stav `502` OmniRoute vytvořený při validaci kvality — uzamkne pouze
  **přesnou** n-tici poskytovatel/připojení/model. Chybný stream u jednoho modelu
  není důkazem o kvótě účtu; před tímto pravidlem odstranila jedna prázdná odpověď na
  `codex/gpt-5.6-luna` z routování na 2–30 minut (s eskalací) každý model `gpt-5*`
  daného připojení, zatímco jeho kvóta zůstala nedotčena.
- Explicitní volba `scope` volajícího má vždy přednost (Antigravity předává `"exact"`).

**Účel:** zabránit vyřazení celého připojení, když je nedostupný nebo omezený kvótou pouze jeden model.

**Příklady:**

- Poskytovatelé s kvótou pro jednotlivé modely vracející `429`
- Lokální poskytovatelé vracející `404` pro jeden chybějící model
- Selhání oprávnění specifická pro režim/model poskytovatele (např. režimy Grok)

**Implementace:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Panel ochlazení modelů (v3.8.0)

UI: Nastavení → Ochlazení modelů (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Zobrazuje aktivní blokace s údaji: poskytovatel, připojení, model, důvod, expiresAt. Operátoři mohou model z karty ručně znovu povolit.

**REST API:**

- `GET /api/resilience/model-cooldowns` — výpis aktivních blokací
- `DELETE /api/resilience/model-cooldowns` — ruční opětovné povolení. Tělo: `{provider, connection, model}`. Autorizace: management.

### Správce ochlazení

UI: Monitorování → Správce ochlazení (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Jedna stránka pro každé připojení, které je z dočasného důvodu vyřazeno z routování, namísto
otevírání stránky každého poskytovatele zvlášť. Zobrazuje ochlazení připojení, blokace modelů a koncové
stavy, umožňuje je vymazat pro jednotlivá připojení, vybranou skupinu nebo všechna připojení poskytovatele
a upravuje nejčastěji laděná pravidla ochlazení: `streamStallCooldown.enabled` a základní ochlazení
`connectionCooldown` pro OAuth / API klíč spolu s maximálním počtem kroků exponenciálního návratu (uloženo přes
`PATCH /api/resilience`). Koncové stavy (`banned`, `expired`, `credits_exhausted`) jsou
uvedeny, ale zde se nikdy nemažou.

Karta **Pravidla ochlazení při chybách** na stejné stránce upravuje pravidla chyb operátora
(`settings.providerErrorRules`) a výchozí pravidla typu catch-all pro jednotlivé poskytovatele
(`settings.providerErrorDefaults`) prostřednictvím `PATCH /api/settings` — způsob jejich
párování je popsán v části „Pravidla deklarovaná operátorem“ v §7. Délky trvání jsou Výchozí (bez explicitního ochlazení), 30 min,
1 h, 5 h, 24 h nebo vlastní hodnota od 1 do 43 200 minut (30 dní).

**REST API** (`src/lib/resilience/cooldownManager.ts`, autorizace: management):

- `GET /api/resilience/cooldowns[?provider=]` — připojení se stavem, zbývajícím ochlazením,
  úrovní návratu, posledním typem chyby a blokacemi modelů (bez přihlašovacích údajů)
- `POST /api/resilience/cooldowns` — tělo `{connectionIds: string[]}` nebo
  `{all: true, provider?}`; vrací `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### UI nastavení blokace modelu + obnova úspěšným útlumem (v3.8.23)

Blokace modelu se změnila z vždy aktivního chování pevně daného v kódu na plně konfigurovatelnou,
volitelnou funkci s vlastní kartou nastavení a mechanismem samoopravné obnovy.

**Karta nastavení:** Nastavení → Blokace modelu
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
Ta se liší od výše uvedené karty `ModelCooldownsCard` pouze pro čtení (která pouze
_vypisuje_ aktivní blokace) — nová karta _konfiguruje parametry_. Výchozí hodnoty jsou v
`DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`):

| Nastavení               | Výchozí hodnota                  | Význam                                                                   |
| ----------------------- | -------------------------------- | ------------------------------------------------------------------------ |
| `enabled`               | `false`                          | Hlavní přepínač — blokace modelu je **ve výchozím nastavení vypnutá**.   |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Stavové kódy upstreamu, které se počítají jako selhání v rozsahu modelu. |
| `baseCooldownMs`        | `120_000` (120 s)                | Počáteční délka blokace při prvním selhání.                              |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Limit eskalovaného ochlazení.                                            |
| `maxBackoffSteps`       | `10`                             | Maximální počet kroků exponenciální eskalace.                            |
| `useExponentialBackoff` | `true`                           | Určuje, zda opakovaná selhání exponenciálně prodlužují ochlazení.        |

Nastavení se ukládá prostřednictvím běžného úložiště nastavení a ověřuje pomocí
schématu nastavení odolnosti; karta omezuje hodnoty `baseCooldownMs`/`maxCooldownMs`
(s podmínkou `maxCooldownMs ≥ baseCooldownMs`) a `maxBackoffSteps`.

**Obnova úspěšným útlumem:** obnova není založena **pouze** na uplynutí časovače. Zdravá
odpověď sníží počet selhání modelu, takže model, který se zotavil uprostřed okna,
přestane eskalovat (a blokace se vymaže) ještě před vypršením časovače. Při úspěšném cíli kombinace
volá `open-sse/services/combo.ts` funkci `decayModelFailureCount()`
(`open-sse/services/accountFallback.ts`), která **zmenší na polovinu** uložený
`failureCount` (`Math.floor(failureCount / 2)`); jakmile dosáhne hodnoty `0`, položka blokace se zcela
smaže. Protějšek `recordModelLockoutFailure()` zvyšuje počet (a eskaluje ochlazení)
při selháních v rámci eskalačního okna. Tento útlum po úspěchu doplňuje prosté vypršení časovače —
oběma cestami lze model znovu povolit.

### Cross-Key Model Cooldown (přihlášení, ve výchozím nastavení vypnuto)

**Rozsah:** model + poskytovatele, napříč každým connection/key tohoto poskytovatele.

**Účel:** zabránit násobení jediného přechodného výpadku proti proudu dat velikostí fondu klíčů. Když několik různých klíčů poskytovatele odpovídá na stejný model přechodnou chybou serveru, otočení zbývajících klíčů pouze spálí každý pokus o stejné selhání. Jakmile strážník zasáhne, na krátkou dobu ochladí model na klávesách ALL, takže směrování okamžitě přejde na sourozenecký model nebo cíl; ostatní modely u stejného poskytovatele zůstávají způsobilé.

**Implementace:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), zaznamenané z `markAccountUnavailable()` v `src/sse/services/auth.ts`, konzultované pomocí `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` v `open-sse/services/accountFallback.ts` a vyčištěné pomocí `clearModelLock()`, `decayModelFailureCount()` (zdravá reakce) a `clearAllModelLockouts()`. `scanTransientModelLock()` a pomocník cooldown komba klasifikují důvod `cross_key_model_cooldown` jako přechodný pro krátké čekání na opakování komba.

**Invarianty:**

- Vypnuto, pokud není `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (výchozí `false`).
- Výlety pouze po >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (výchozí `2`)** odlišný** `connectionId` s selže se stejným `(provider, model)` s kvalifikačním stavem v rámci `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (výchozí `120000`).
- Jeden klíč opakovaně selhávající jej nikdy nevypne; okno poruchy se resetuje, když dojde k ochlazení.
- `429` se nikdy nepočítá, i když je uvedena; jsou akceptovány pouze přechodné kódy 5xx (výchozí `502,503,504`).
- Doba ochlazení je `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (výchozí `45000`); expirace je líná a zastaralé failures/entries jsou ořezávány při čtení a zápisu, s ohraničenou mapou, takže stav nemůže prosakovat paměť.
- Volitelný filtr poskytovatelů: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (kanonická ID oddělená čárkami, zrušte nastavení = všech poskytovatelů).

Regresní stráž: `tests/unit/cross-key-model-cooldown.test.ts`.

**Stav:** blokace jsou uchovávány **v paměti** (`Map`s pro každý proces obsahující
`ModelLockoutEntry`, jejichž klíčem je `provider:connectionId:model`, blokace s přesným rozsahem mají klíč
`provider:connectionId:exact:model`), nikoli trvale v
databázi — po restartu se ztratí. _Nastavení_ se ukládá trvale; aktivní _stav blokací_ je dočasný.

---

## 4. Kontrola souběžného sdílení kvót (v3.8.36)

Účty předplatného (GLM, MiniMax atd.) často přijímají pouze ~ 1–3 souběžné požadavky; překročení spouští 429s a cooldowny. To je akutní pod** kvótní podíl** (`qtSd/…`) komba, kde několik klíčů API sdílí jeden upstream účet. Tři vrstvy chrání sdílený účet před zaplavením.

### Omezení souběžnosti na připojení (`max_concurrent`)

Každé připojení poskytovatele může deklarovat strop `max_concurrent` (`provider_connections.max_concurrent`, nastavený v připojení modal / API / DB). Ponechejte prázdné bez omezení. Toto je jediný knoflík, který řídí vrstvu serializace pod — nastavte ji na skutečnou souběžnost účtu (např. GLM ~ 1, MiniMax ~ 2).

V kombinaci s uspořádanou strategií je cíl, jehož všechna připojení jsou na vrcholu, předán, zatímco jiný cíl může požadavek obsloužit. Když krok neuvádí žádné připojení, strategie účtu poskytovatele vybere mezi připojeními, která stále mají slot. Když žádný nemůže, nebo když má combo jediný cíl, čeká na slot krok, který nepojmenuje žádné spojení. Krok, který pojmenuje své připojení nebo který se strategie rozšíří na jeden cíl na připojení, nečeká, pokud jeho poskytovatel nemá vlastní frontu účtů: když je každý krok tímto způsobem přeskočen, odpověď je `429 concurrency_limited`. Se `queueDepth` nad `0` na kombu oba druhy kroku čekají až do `queueTimeoutMs` na slot, než se kombo posune dál.

### Omezení souběžnosti podle modelu (`modelConcurrency`)

Připojení může dodatečně deklarovat přesné stropy souběžnosti podle modelu uvnitř své mapy `rateLimitOverrides` :

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Nastavte jej v modálním připojení (** Sazbový limit přepíše → Omezení souběžnosti podle modelu** , jeden `model=cap` na řádek) nebo přes `PATCH /api/providers/[id]` se stejným tvarem JSON. Klíčová sémantika:

- **Pro celé připojení vs pro konkrétní model:** `maxConcurrent` zůstává sdílený strop pro celé připojení. Když platí obě, obě hradla se získají atomicky ve stejném složeném hradlu (`global → provider → account → model`); efektivní chování je přísnější použitelný limit.
- **Přesná shoda modelu a klíče:** klíčem je modelový řetězec předaný exekutoru po rozlišení směrování — normálně holé id modelu upstream (`glm-5`), nikoli alias `provider/model` na straně klienta (`zai/glm-5` neodpovídá `glm-5`). Hodnoty jsou limity kladných celých souběžných požadavků.
- **Místní fronta, žádné zjišťování:** přebytečné požadavky se řadí do fronty lokálně se stávající sémantikou queue/timeout (chyby přijetí typu `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` ). OmniRoute nezjišťuje ani neodvozuje upstream politiku — vynucuje přesné stropy nakonfigurované operátorem. Nasycená modelová brána nikdy nevyřadí poskytovatele a nikdy nevytvoří trvalé uzamčení modelu; chování 429/cooldown/fallback proti proudu zůstává pojistkou proti chybám.
- **Na připojení, rozsah na proces:** caps jsou na databázové připojení a jsou uloženy v paměti, takže dvě připojení znovu používající stejný upstream klíč API se vzájemně nekoordinují.
- **Nekonfigurováno znamená nezměněno:** vynechání mapy (nebo ponechání pole palubní desky prázdné) nepřidá žádnou modelovou bránu. Příklad konfigurace bez uplatnění limitu univerzálního poskytovatele:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Denní limit požadavků na připojení (`rpd`)

`rateLimitOverrides.rpd` omezuje počet žádostí o chat, které připojení za den odešle. Nastavte jej v modálním připojení (** Limit sazby přepíše → RPD** ) nebo prostřednictvím API; `0` nebo prázdné pole znamená bez omezení:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Resetovat:** `rolling` (výchozí) počítá posledních 24 hodin; `fixed` začíná nový den v `rpdResetTime` (UTC, výchozí `00:00`).
- **Okno:** `rpdWindowHours` (1–24, výchozí 24) zkracuje dobu, po kterou krytka pokrývá. Rolling počítá tolik hodin zpětně. Opraveno počítá okna této délky od `rpdResetTime` a začíná tam každý den: `5` od `00:00` se resetuje v 05, 10, 15, 20 a 00 h.
- **Co se počítá:** každý pokus o chat předaný poskytovateli, včetně těch neúspěšných a testů modelu řídicího panelu. Požadavek, který místní fronta odmítne, vrátí svůj slot zpět.
- **Na čepici:** připojení získá `rate_limited_until` = svůj další reset a požadavek přejde na jiný účet nebo kombinovaný cíl. Pokud žádná nezůstane, klient dostane chybu limitu sazby. Je to místní odmítnutí: žádné selhání jističe, žádné zablokování modelu.
- **Výměna čepice** zruší pauzu, kterou napsal starý, a ponechá počet. Delší cooldown nastavený poskytovatelem se nikdy nezkracuje ani nezvedá.
- **Restartovat:** počty se uchovávají v `key_value` (jmenný prostor `rpdCounters`), zapisují se do 15 sekund a při vypnutí.

### Serializace požadavku na sdílení kvót

Když odeslání sdílení kvóty cílí na připojení, které deklaruje kladné `max_concurrent`, souběžné požadavky na toto připojení** účet** jsou serializovány prostřednictvím semaforu pro jednotlivá připojení (klíč `qsconn:<connectionId>`): nadměrné požadavky** čekat ve frontě** místo zahlcení účtu. To je** fail-open** — nasycená fronta nebo časový limit pokračuje bez slotu, spíše než kdybyste odmítli odeslat požadavek. Zapnout** Nastavení → Odolnost → Souběžnost sdílení kvót na připojení** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, výchozí zapnuto). Bez omezení `max_concurrent` se chování nezmění.

> Směrovací brána pro sdílení kvót (`selectQuotaShareTarget`, DRR + P2C) je sama o sobě otevřená při selhání a pouze _deprioritizuje_ připojení typu at-cap — s fondem jediného připojení, který nelze pevně omezit, takže tento semafor je to, co ve skutečnosti obsahuje záplavu.

### Kombinovaný pokus zopakovat s ohledem na cooldown

Pro každou kombinovanou strategii kromě round-robin, fusion a pipeline (je-li povoleno) čeká požadavek, který by krystalizoval 429 pro přechodné zchlazení SHORT, a znovu odeslal místo vrácení 429 — což se vztahuje na okna TPM/RPM třídy Gemini (~ 60s retry-after) na kombech s více modely na model s limitem rychlosti 2, např. dosažení obou cílových komb na model s rychlostí 2. Ohraničeno `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) v** Nastavení → Odolnost** ; `COMBO_COOLDOWN_WAIT_*` env vars nastavují výchozí hodnoty, dokud se tam neuloží hodnota. Nikdy nečeká na důvody `quota_exhausted` (zamčeno do půlnoci) nebo auth/not-found. S nastaveným `comboTimeoutMs` se čekání, které nemůže skončit před tímto termínem, nezačne (#18998): kombo odpoví okamžitě svou terminálovou odpovědí namísto `COMBO_TIMEOUT` 504.

Cíl, jehož zámek došel, zatímco pomalejší cíl stále odmítal, je již volný, takže kombo spustí další kolo najednou, místo aby čekalo na pomalejší. Kolo navíc se nepočítá do `maxAttempts`, ale jeho volání se započítávají do `maxGlobalAttempts`. Pokud selže, další čekání se týká cílů, které byly při spuštění stále uzamčeny, a toto čekání se počítá. Neexistuje žádné kolo navíc, když není povoleno čekat, nebo když `comboTimeoutMs` zbývá méně času než poslední kolo.

Round-robin stále používá toto čekání na otočení nativního Codexu připojeného k jednomu připojení.

Kombinace se může odhlásit pomocí `config.comboCooldownWaitEnabled: false`. Pouze doslovné `false` deaktivuje tato sdílená kombinovaná čekání (poodeslání cooldown a pre-dispatch circuit-open/model-lock čekání) a jejich prodloužení limitu čekání-rozpočet-timeout. Chybějící nebo `true` zachovává globální politiku; `true` nemůže povolit globálně zakázané čekání. Explicitní `targetTimeoutMs` stále vyhrává. Toto odhlášení nemění samostatné čekání před odesláním s nativním kódem.

Stejná brána pokrývá případ před odesláním (#16319): když je každý cíl komba přeskočen předtím, než dojde k jakémukoli pokusu, protože jeho model se nachází v krátkém přechodném zablokování, cesta nulového pokusu čeká na uzamčení pod stejnými stropy a znovu se odešle, místo aby odpovídala na `503 ALL_TARGETS_SKIPPED` bez náznaku. Když není povoleno žádné čekání (vyčerpání stropu, pokusu nebo rozpočtu nebo funkce vypnuta), odezva terminálu se upgraduje na `429 rate_limit_error` nesoucí `retry_after` / `reset_at` od nejbližšího vypršení platnosti dočasného zámku; kvóta, autentizace a nenalezené zámky udržují 503 bez nápovědy.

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

## 5. Řízení přijímání do fronty požadavků (v3.8.49 · issue #6593)

**Rozsah**: lokální fronta omezení rychlosti pro kombinaci poskytovatel+připojení (`open-sse/services/rateLimitManager.ts`, postavená na Bottleneck), o jednu vrstvu níže než tři mechanismy popsané výše.

**`maxWaitMs` ohraničuje čekání ve frontě; `executionMaxWaitMs` ohraničuje vykonávání.**
Tyto dvě hodnoty jsou záměrně oddělené a žádná neslouží jako vstup pro druhou.

`resilienceSettings.requestQueue.maxWaitMs` je **rozpočet čekání ve frontě**: pokrývá čekání na slot poskytovatele a následné setrvání ve stavu QUEUED, a jeho časovač se zruší ve chvíli, kdy úloha opustí stav QUEUED a začne se vykonávat (`rateLimitManager.ts`, `wrappedFn`). Požadavek, který tento rozpočet překročí, se k upstreamu vůbec nedostane. Výchozí hodnota 30000ms, poskytovaná konstantou `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` v `src/lib/resilience/settings.ts` a ukotvená testem `tests/unit/ratelimit-admission-control-6593.test.ts`, takže její změna zbarví tento test červeně, místo aby tento odstavec tiše zůstal zastaralý.

`resilienceSettings.requestQueue.executionMaxWaitMs` je hodnota, kterou Bottleneck obdrží jako `expiration` úlohy a jejíž časovač se spustí až po odeslání k vykonání (dispatch). Slouží jako pojistka pro exekutory, které nemají vlastní upstreamový timeout, a pokud je vlastní fetch-start timeout exekutoru delší, je na něj navýšena, takže nemůže useknout zdravou, právě probíhající odpověď. Výchozí hodnota 600000ms (10 min).

Předávání rozpočtu fronty do `expiration` je to, co dříve zabíjelo neinkrementální brány uprostřed běhu — ty legitimně běží minuty, než dorazí první bajty — a proto se expiration zobrazuje jako `code: "RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504), zatímco rozpočet fronty nese kód timeoutu fronty. Obojí lze přepsat přes `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) nebo v dashboardu (**Nastavení → Odolnost**). Obě hodnoty jsou při normalizaci oříznuty na rozsah 1ms–24h.

**Priorita, pro obě:** proměnná prostředí poskytuje pouze _výchozí hodnotu_. Hodnota uložená v `resilienceSettings.requestQueue` (dashboard / API patch, uložená v `key_value`) má přednost před ní a hodnota `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` pro konkrétní připojení má přednost před touto. Nastavení proměnné prostředí na nasazení, které již má uloženou hodnotu, proto nic nezmění — místo toho uložené nastavení vymažte nebo aktualizujte.

Doba setrvání ve frontě je ohraničena pomocí `maxWaitMs`; `maxQueueDepth` níže ohraničuje, kolik volajících může být ve frontě současně.

**Opakování uvedená v těle odpovědi: tempování vs uzamčení.** Tělo odpovědi 429 může samo určit dobu čekání (Gemini `RetryInfo.retryDelay`, text "retry after Ns"), kterou čte `updateFromResponseBody`. Čekání, které se vejde do `maxWaitMs` daného připojení, je tempování (pacing): limiter na takovou dobu vyprázdní svou nádrž a zařazená volání se odešlou, až se znovu naplní. Čekání delší než `maxWaitMs` není něco, co by fronta dokázala vyčkat — Gemini na vyčerpanou denní kvótu odpovídá `retryDelay: "86399s"`. Předaná hlavička `Retry-After` na přestavěné odpovědi 429 (#16528) již způsobí, že fallback engine uzamkne model na toto okno, ale pozastavení limiteru by navíc stále zdrželo každé volání, které ke klíči dorazí předčasně (například po resetu nastavení odolnosti), po celou dobu `maxWaitMs`. Když takové čekání pochází z typovaného detailu Google `RetryInfo` (provenance `google_rpc_retry_info`) a limiter klíče je již vymezen na model (viz `getLimiterKey`), stává se z 429 místo toho uzamčení modelu na daném připojení (`lockModelForLongBodyRetry` v `open-sse/services/rateLimitManager/bodyRetryPause.ts`, omezené na 24h) a limiter zůstává nepozastavený. Výběr účtu přes toto uzamčení přeskakuje skrze `isModelLocked()` a stejně tak brána combo před odesláním u cílů připnutých k připojení. Na antigravity, jehož limiter je na rodinu kvót, je zámek na přesný model, stejně jako jeho ostatní kvótové zámky. Jméno, o které klient žádal, se uzamkne také, pokud ho alias přeložil na daný model, protože tyto kontroly používají požadované jméno; uzamkne se přesně (`lockExactModel`), takže alias, který překračuje rodinu kvót antigravity nebo rozsah codex, nikdy neuzamkne svůj vlastní. Pouhá textová nápověda, netypovaný `retryDelay` nebo limiter sdílený celým připojením ponechává pozastavení. Když se limiter, který cesta 429 právě přestavěla, skutečně pozastaví, volající, jehož zbývající čas ve frontě skončí dříve než pozastavení, je okamžitě odmítnut kódem timeoutu fronty (`checkLimiterPause`), místo aby tento čas vyčkal; zaznamenaný konec je ukotven před sestavením limiteru, tam, kde Bottleneck spouští své hodiny obnovy, a jakákoli pozdější změna nádrže na něj zapomene. Pokryto testy `tests/unit/rate-limit-long-body-retry-lockout.test.ts` a `tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — volitelný strop přijímání (nové).** `resilienceSettings.requestQueue.maxQueueDepth` ohraničuje, kolik požadavků může současně čekat ve frontě (ještě neodeslaných k vykonání) pro jednu kombinaci poskytovatel+připojení. Když fronta již obsahuje `maxQueueDepth` požadavků, je nový požadavek rychle odmítnut typovanou chybou `code: "RATE_LIMIT_QUEUE_FULL"` **ještě předtím**, než se vůbec dostane k `limiter.schedule()` — odmítnutí je tedy levné a nastane před jakoukoli následnou prací na kompresi promptu / překladu pro daný požadavek. Výchozí hodnota `0` = vypnuto, což zachovává dosavadní chování neomezené fronty; rozsah 0–100000. Přepsání přes `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) nebo `resilienceSettings.requestQueue.maxQueueDepth` (dashboard/API patch).

Samotná kontrola přijetí je čistá funkce
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), takže je jednotkově testovatelná bez skutečného Bottleneck limiteru.

> RFC, které otevřelo #6593, navrhovalo také příznak
> `bypassCompressionOnRateLimit`. Pipeline `open-sse/services/compression/`
> v tomto repozitáři představuje kompresi promptu/kontextu odchozího
> požadavku na LLM (`chatCore.ts`, kolem bloku
> `resolveCompressionSettings`/`selectCompressionStrategy`), nikoli HTTP
> kompresi odpovědí na syntetizovaných tělech 429 — pro doslovný příznak
> obejití neexistuje odpovídající cesta v kódu. Tento krok komprese promptu
> navíc aktuálně běží _před_ `withRateLimit()` v pipeline požadavku, takže
> přeskládání tak, aby se při odmítnutí kvůli plné frontě přeskočil, je
> samostatná, větší změna než rozsah tohoto issue; zde byla záměrně
> **neimplementována** a je ponechána jako následný krok, pokud zisk
> v podobě úspory CPU stojí za riziko přeskládání.

### Pojistka automatického zapnutí rate-limitu a ochrana připojení (`rateLimitProtection`)

**Pojistka automatického zapnutí** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, výchozí `true`):
Ve výchozím nastavení OmniRoute automaticky zapíná ochranu frontou rate-limitu pro všechna aktivní připojení poskytovatelů s API klíčem (`getProviderCategory(provider) === "apikey"`). To zajišťuje, že příchozí požadavky na upstream API klíče citlivé na omezování jsou řazeny do fronty a škrceny přes Bottleneck, místo aby nárazově narážely na upstream chyby 429. Pojistku lze přepsat proměnnou prostředí `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` vypíná, `true`/`1`/`on` vynutí zapnutí), která má přednost před trvale uloženým nastavením z dashboardu (**Nastavení → Odolnost** / `PATCH /api/resilience`).

**Sémantika `rateLimitProtection` na úrovni připojení:**
Ochrana rate-limitu na úrovni jednotlivých připojení je sledována pomocí booleovského pole `rateLimitProtection` na připojeních poskytovatelů (trvale uloženého jako `rate_limit_protection` v SQLite):

- **Explicitně zapnuto (`rateLimitProtection === true`)**: Ochrana rate-limitu je pro toto připojení explicitně zapnutá, bez ohledu na kategorii poskytovatele nebo na to, zda je pojistka automatického zapnutí aktivní.
- **Explicitně vypnuto (`rateLimitProtection === false`)**: Vypíná explicitní ochranu, ale **nevyjímá** aktivní připojení s API klíčem z globální pojistky automatického zapnutí. V `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`) jsou `false` a `undefined` ekvivalentní: pouze `rateLimitProtection === true` je považováno za explicitní přepsání. Pokud je `rateLimitProtection` `false` (nebo nenastaveno), aktivní připojení s API klíčem stále odpovídá podmínce automatického zapnutí a zůstává chráněno rate-limitem.
- **Žádné vyjmutí na úrovni připojení**: Operátor aktuálně nemůže vyjádřit „toto jediné aktivní připojení s API klíčem musí běžet bez ochrany frontou rate-limitu“ a zároveň ponechat automatické zapnutí aktivní pro ostatní. Aby připojení s API klíčem běžela zcela bez front rate-limitu, musí být pojistka globálně vypnutá (`RATE_LIMIT_AUTO_ENABLE=false` nebo `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Podporované cesty zápisu:**

- **`POST /api/rate-limits`**: Podporovaná cesta pro správu a přepínání `rateLimitProtection` pro připojení (`{ connectionId: string, enabled: boolean }`). Volání s `enabled: true` explicitní ochranu zapíná; volání s `enabled: false` explicitní ochranu odebírá (přičemž aktivní připojení s API klíčem zůstávají pokryta globální pojistkou, pokud je automatické zapnutí aktivní).
- **`PUT /api/providers/[id]`**: Záměrně `rateLimitProtection` **nepřijímá** ani nepřepíná (#11278). Aktualizace metadat připojení poskytovatele přes `PUT /api/providers/[id]` nikdy nezmění trvale uložený stav ochrany rate-limitu.

---

## 6. Watchdog propustnosti pomalého toku (#9709)

Volitelný `resilienceSettings.streamRecovery.throughputWatchdog` guard detekuje upstream, který stále odesílá bloky, ale produkuje výstup asistenta pod nakonfigurovanou užitečnou výstupní rychlostí. Záměrně se liší od časového limitu nečinnosti: prezenční signály a metadata neresetují ani časovač a nepočítají se jako průběh. Liší se také od termínu tvrdého pokusu (#9153), který zůstává absolutním bezpečnostním stropem bez ohledu na kvalitu výstupu.

Watchdog vyžaduje zahřívací období, po kterém následuje kompletní rolovací okno, než se může zrušit. Počítá textové delty z výstupních událostí API Dokončení a odpovědi chatu (konzervativní bajtový proxy UTF-8 ), ignoruje události pouze pro použití a prázdné události a pozastavuje posuzování, když jsou v běhu události volání nástroje nebo uvažování. Ve výchozím nastavení je zakázáno a lze jej povolit pomocí `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (tato hodnota env pouze nasadí výchozí — a uložená logická hodnota `resilienceSettings.streamRecovery.throughputWatchdog.enabled` vyhraje; viz poznámka k prioritě env-vs-dashboard v horní části této příručky); okno, zahřívání, minimální rychlost a minimální měřitelný výstup jsou ohraničeny normální vrstvou normalizace nastavení odolnosti.

Je-li povoleno, přerušení hlídacího psa se použije pouze na aktivní pokus o upstream. Před všemi bajty viditelnými pro klienta může stávající cesta předčasného obnovení stejného účtu znovu otevřít pokus. Po potvrzení se stream nikdy nepřehraje naslepo; příponu může připojit pouze stávající bezpečná smlouva o pokračování ve středním proudu. Finalizace zůstává jednorázová, takže účtování využití a vydání semaforu nejsou duplikovány.

---

## 7. Opětovné stanovení stavu upstreamu (chybně uvedené chyby kvóty)

**Rozsah:** jedna upstreamová brána, která hlásí dočasné vyčerpání kvóty s nesprávným stavovým kódem HTTP.

**Účel:** opravit zavádějící stav PŘED klasifikací, aby následní příjemci (fallback engine, agregace kombinací, odpověď pro klienta) viděli skutečnou povahu chyby, kterou lze opakovat.

Některé brány signalizují DOČASNÉ vyčerpání kvóty stavem HTTP, který nelze opakovat. `agentrouter.org` vrací `403` (někdy `400`) s čínským tělem
(`用户额度不足` / `额度不足`) namísto standardního `429`. Klienti jako Claude
Code považují `403` za trvalou chybu a ukončí relaci; bez opravy by ji
fallback engine klasifikoval jako `AUTH_ERROR` namísto události kvóty.

**Implementace:**

- Registry + matcher: `open-sse/config/upstreamStatusRestatement.ts` — seznam pravidel pro poskytovatele (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), spárovaných pomocí `applyStatusRestatement()`.
- Místo volání: blok `providerFailure:` v `open-sse/handlers/chatCore.ts`
  (přibližně řádek 3654), bezprostředně poté, co `parseUpstreamError()` zpracuje
  upstreamovou odpověď s chybovým stavem HTTP (`!providerResponse.ok`), a před
  spuštěním jakékoli klasifikace, takže všichni následní příjemci uvidí opravený
  stav. Chyby vložené do streamu SSE `200` procházejí samostatnou, pozdější cestou
  zpracování streamu a dnes nejsou tímto hookem pokryty — jde o známé omezení,
  které zatím není pro chybný stav agentrouteru potřeba (u něj se chyba projeví
  jako chybový stav HTTP).
- Způsobilost k opakování: `429` je v `RETRY_AFTER_ELIGIBLE_STATUSES`
  (`open-sse/services/combo/unavailableRetryGate.ts`), takže opravená chyba
  nese skutečné okno pro opakování namísto toho, aby se projevila jako
  neaktivní `403`.
- Syntetická hodnota `60s` v `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`)
  je pouze údaj, který opravená odpověď sděluje **klientovi**; sama o sobě
  nepředstavuje interní dobu ochlazení/zablokování připojení — ta se řídí
  samostatně mechanismem, který opravenou chybu skutečně zpracuje
  (stupňované čekání Connection Cooldown, §2, se základní hodnotou `3s` pro
  poskytovatele s klíči API; nebo Model Lockout, §3, pro poskytovatele s kvótou
  na úrovni modelu, jako je agentrouter). Router může být interně způsobilý
  k opakování dříve než po uplynutí 60sekundového okna, které inzeruje klientovi —
  jde o záměrnou rezervu, nikoli o chybu.

Trvalé chyby (`无权访问模型` u agentrouteru — k tomuto modelu nemáte přístup)
se NIKDY znovu nestanovují: `excludeMarkers` pravidlo zamítne i v případě, že
se shodují `textMarkers`, takže chyba si zachová původní stav a nic ji nebude
opakovat donekonečna. Odpovídající klasifikační pravidlo poskytovatele
(`agentrouter-model-access-denied` v `open-sse/config/providerErrorRules.ts`:
`reason: "auth_error"`, `scope: "model"`, deklarovaná základní doba ochlazení
`6h`) je kontrolováno funkcí `checkFallbackError`
(`open-sse/services/accountFallback.ts`) _před_ obecným předčasným návratem
kategorie apikey `FORBIDDEN`, podmíněným funkcí
`honorsRuleLockScope(provider)` (#10334 — v současnosti výhradně pro
agentrouter prostřednictvím seznamu povolených poskytovatelů
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` v `providerErrorRules.ts`). Deklarovaná
doba ochlazení 6h tohoto pravidla se přenese do `fallbackResult.baseCooldownMs`,
stále však vede přes existující cestu blokování podle kvóty modelu
(`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`, kterou #10334
nezměnil s výjimkou zdroje doby ochlazení): hodnota se omezí na
`mlSettings.maxCooldownMs` operátora (výchozí `1_800_000ms` / 30min), stejně
jako u každého jiného blokování modelu, a _trvalý důvod blokování_ zůstává
stávající napevno zadanou hodnotou `"forbidden"`, nikoli hodnotou `"auth_error"`
z pravidla — od začátku do konce se uplatňuje pouze doba ochlazení, nikoli
řetězec důvodu. Samotné připojení zůstává aktivní; sourozenecké modely na
stejném připojení nejsou ovlivněny.

Opravené chyby kvóty (`额度不足`) se v produkci dostanou k pravidlu poskytovatele
(`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"`, bez vlastní deklarované doby ochlazení — použije se výchozí
škálované čekání persistentní vrstvy). Od #10334 se `scope` v
`ProviderErrorRuleMatch` spotřebovává od začátku do konce, ale **pouze** u
poskytovatelů v seznamu povolených
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` (`providerErrorRules.ts` — dnes pouze
`"agentrouter"`, podmíněno funkcí `honorsRuleLockScope()`). U všech ostatních
poskytovatelů zůstává `scope` pouze informativní, přesně jako před #10334.
`checkFallbackError` zpřístupňuje rozsah odpovídajícího pravidla jako
`fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) je sdílená kontrola, která potvrzuje, že
`ruleScope` je skutečně bezpečné použít jako signál platný pro celé připojení
a umožňující automatické zotavení (rozsah `"connection"`, důvod
`quota_exhausted`, nikdy `permanent`, nikdy `creditsExhausted` — ochrana před
budoucím spojením rozsahu `"connection"` s trvalým stavem účtu). Volají ji
dva příjemci:

- **Perzistence** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): místo toho, abychom spadli do passthrough-provider** na model** lockout větev (agentrouter je `passthroughModels: true` → `hasPerModelQuota()` vrací `true`), aplikuje** dočasné ochlazení připojení** — `testStatus: "unavailable"` + `rateLimitedUntil`, nikdy stav terminálu (`credits_exhausted`/`banned`/`expired`) —, takže připojení se samo obnoví, jakmile vyprší ochlazení, místo toho, aby bylo vyžadováno ruční resetování přihlašovacích údajů. Vynecháno pro připojení s `disableCooling: true` (#2997): toto odhlášení také vynechá uzamčení pro každý model, takže připojení zůstane směrovatelné (viz „Odhlášení chlazení na připojení“ níže).
- **Kombinované směrování stejného požadavku** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): stejný ochranný prvek označuje připojení k sadě `exhaustedConnections` v paměti s klíčem `${provider}:${connectionId}`. Tím se pouze přeskočí zbývající cíl SAME-REQUEST, který _samotný již nese toto přesné `connectionId`_ na svém vlastním cílovém objektu (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` před vyhledáním `exhaustedConnections` ) — prosté kombo seznamu modelů, kde sourozenecké cíle nenesou žádné vlastní připnuté `connectionId` a nikdy se nevyřeší pouze ta správná odeslaná klíčová odpověď `X-OmniRoute-Selected-Connection-Id`. V tomto běžném případě je skutečná ochrana proti zbývající části znovu používající právě vyčerpaný účet NOT tato sada — je to perzistentní vrstva výše ( `rateLimitedUntil` připojení je nyní v budoucnosti) v kombinaci se stejným ochranným krytem potlačujícím `transientRateLimitedProviders` pro selhání (viz "Dvoufázový design" a komentář ke kódu pro větev `isAgentrouterConnectionQuotaScope` v `targetExhaustion.ts`): s tímto nastavením `combo.ts` `allowRateLimitedConnection` force ,`open-sse/services/combo.ts:1005-1013`) spustí NOT pro zbývající větve poskytovatele, takže filtr `rateLimitedUntil` výběru pověření (`src/sse/services/auth.ts:1238`) je normálně dodržován a zbývající větev buď vybere jiné, stále vhodné připojení agentrouteru, nebo selže `:2734-2738` když nejsou k dispozici pověření — nevytlačí se zpět na připojení, která právě vychladla.

### Dvoustupňový návrh: nové vyjádření stavu a následná klasifikace

Nové vyjádření stavu (`upstreamStatusRestatement.ts`) a pravidla klasifikace
poskytovatele (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) jsou samostatné registry, které obě používají jako klíč
id poskytovatele a textové značky, ale spouštějí se na různých místech a slouží
k různým účelům: nové vyjádření stavu včas přepisuje stav HTTP v
`chatCore.ts`; pravidla klasifikace vybírají záložní `reason` a uzamykají
`scope` (`model` / `provider` / `connection`) uvnitř `checkFallbackError()`
(`open-sse/services/accountFallback.ts`).

Pravidla klasifikace vidí úplný **text** chyby (nutný pro porovnávání značek
v těle, jako je `额度不足`) pouze u poskytovatelů uvedených na seznamu
`FULL_TEXT_RULE_PROVIDERS` v `providerErrorRules.ts` — aktuálně pouze
`"agentrouter"`. U každého jiného poskytovatele z **vestavěného katalogu**
předá `checkFallbackError` funkci `getProviderErrorRuleMatch` pouze
strukturovanou chybu (`{code, type}`), což stačí pro pravidla založená na
hlavičkách/stavu/kódu, ale neumožňuje pracovat se značkami v textu těla.
Pomocná funkce `resolveRuleMatchBody()` provádí tento výběr: úplný text chyby
pro poskytovatele na seznamu, jinak strukturovanou chybu. Přidání
**vestavěného** poskytovatele do `FULL_TEXT_RULE_PROVIDERS` je explicitní
opt-in pro daného poskytovatele — existuje proto, aby výchozí cesta pro
každého poskytovatele, který na seznamu není, zůstala bajt po bajtu nezměněná.

`scope` pravidla (`model` / `provider` / `connection`) je samostatný opt-in
nezávislý na `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` jej pouze
zpřístupní jako `fallbackResult.ruleScope` a následní příjemci jej respektují
jako něco jiného než informativní štítek pouze u poskytovatelů na seznamu
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` ve stejném souboru (řízení přes
`honorsRuleLockScope()` — dnes pouze `"agentrouter"`). Informace o tom, co
shoda `scope: "connection"` skutečně provede, jakmile je poskytovatel na tomto
seznamu, najdete výše v části „Nově vyjádřené chyby kvóty“.

**#11104 — pravidla deklarovaná operátorem obcházejí oba seznamy.** Operátor
může za běhu deklarovat pravidlo pro konkrétního poskytovatele prostřednictvím
`settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`), aniž
by upravoval tento soubor. Řízení pravidla operátora pomocí
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — seznamů
určených k ochraně **výchozího** chování pravidel vestavěného katalogu — by
učinilo mechanismus nastavení neúčinným pro každého poskytovatele kromě těch,
kteří jsou v nich již uvedeni, protože deklarace pravidla je již explicitním
opt-in operátora. `resolveRuleMatchBody()` i `honorsRuleLockScope()` nejprve
kontrolují `hasOperatorRuleForProvider()`: poskytovatel s pravidlem operátora
získá nezpracovaný text chyby a jeho deklarovaný `scope` je respektován bez
ohledu na to, zda se zároveň nachází v některém ze seznamů.

**Pravidla deklarovaná operátorem** (`OperatorProviderErrorRule`): každé pravidlo
má volitelný `status` a volitelný `match` (prostý řetězec bez rozlišení velikosti
písmen v textu chyby, nikdy RegExp, takže nemůže způsobit ReDoS) a musí nastavit
alespoň jeden z nich. Pokud jsou nastaveny oba, použije se mezi nimi AND;
vynechané pole odpovídá čemukoli, takže `{match: "insufficient_quota"}` odpovídá
jakémukoli stavu, který tento kód obsahuje. Vyhraje první odpovídající pravidlo.
`cooldownMs` přijímá hodnotu až 30 dnů; celkem je povoleno nejvýše 50 pravidel.

**Výchozí hodnoty pro všechny případy** (`settings.providerErrorDefaults`, volitelné, nastavované prostřednictvím
`setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}`
s `cooldownMs` od 1 minuty do 30 dnů. Výchozí hodnota se použije pouze tehdy, když
se neshodovalo žádné pravidlo operátora ani vestavěné pravidlo katalogu, a pouze pro chyby
402, 403, 408, 429 a 5xx. Chyby tvaru požadavku (400, 404, 409, 413, 422) a samotné
401 si zachovávají vlastní zpracování. Bez explicitního `reason` se důvod odvodí ze
stavu stejným způsobem jako v `classifyError`. Deklarování výchozí hodnoty se pro
`hasOperatorRuleForProvider()` započítává jako pravidlo operátora, takže jeho
`scope` (výchozí hodnota `"connection"`) je respektován. Efektivní cooldown výchozí
hodnoty je delší z jejího `cooldownMs` a vlastního doporučení poskytovatele pro opakování
(`Retry-After`, `x-ratelimit-reset` nebo indikace resetu v těle, tedy stejná indikace,
kterou engine respektuje, když je zapnuté nastavení connection-cooldown „používat
doporučení upstreamu pro opakování“), takže výchozí hodnota může prodloužit krátkou
indikaci upstreamu, ale nikdy nezkrátí skutečný reset. Explicitní pravidlo operátora
zachovává svůj přesný `cooldownMs`. Ani pravidlo, ani výchozí hodnota neobcházejí
ochranné mechanismy connection-cooldown v `markAccountUnavailable`: aktivní, delší
cooldown se nikdy nezkracuje a terminální stav se nikdy nepřepisuje. Vestavěné textové
detektory, které se spouštějí dříve v `checkFallbackError` (vyčerpání kreditů, denní
kvóta, deaktivovaný účet), mají pro své vlastní fráze stále přednost.

**Známá mezera — `providerRuleRegistry` se pro HTTP 400 nikdy nekontroluje.**
Větev `BAD_REQUEST` v `checkFallbackError` klasifikuje stav 400 výhradně
prostřednictvím vlastních polí vzorů (`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS` atd. v `accountFallback.ts`) a vrací se dříve, než
je dosaženo větve `configuredRule`/`getProviderErrorRuleMatch` výše.
Vestavěné pravidlo katalogu (nebo pravidlo operátora) s `status: 400` je
syntakticky platné, ale nikdy se nespustí. Žádné existující pravidlo dnes necílí
na 400, takže produkce tím není ovlivněna — budoucí pravidlo pro 400 však bude
nejprve vyžadovat úpravu této větve, což je větší změna než přidání pravidla
(překlasifikuje 400 u každého poskytovatele, který se již spoléhá na chování
založené na polích vzorů) a nespadá do rozsahu přidání pravidla pro jediného
poskytovatele.

### Přidání nové gateway zkreslující kvótu

1. Zaregistrujte jedno pole pravidel v `statusRestatementRegistry`
   (`open-sse/config/upstreamStatusRestatement.ts`). `textMarkers` udržujte
   specifické pro poskytovatele; nikdy znovu nepoužívejte obecné anglické fráze,
   které kolidují s `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Volitelně zaregistrujte klasifikační pravidla v
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) a zvolte
   správný rozsah uzamčení (`connection` pro kvótu platnou pro celý účet,
   `model` pro chyby konkrétního modelu). Tento krok se v produkci projeví pouze u
   poskytovatelů, jejichž pravidla potřebují úplný text chyby (značky v těle):
   přidejte id poskytovatele do `FULL_TEXT_RULE_PROVIDERS` ve stejném souboru —
   jinak `checkFallbackError` předá pravidlu pouze strukturovanou chybu
   `{code, type}` a pravidlo založené na textu těla se při živém provozu nikdy
   neshoduje. Pravidla, která se shodují pouze podle `status`/`headers`
   (například pravidla Opencode nebo Minimax), toto povolení nepotřebují.
   Samostatně platí, že pokud pravidlo deklaruje `scope: "connection"` a záměrem
   je skutečný cooldown platný pro celé připojení spolu s přeskočením kombinace
   v rámci stejného požadavku (nikoli pouze informativní štítek), přidejte id
   poskytovatele do `HONORS_RULE_LOCK_SCOPE_PROVIDERS` ve stejném souboru —
   tím se řídí použití ve stylu `isAgentrouterConnectionQuotaScope()` v
   `markAccountUnavailable()` (`src/sse/services/auth.ts`) a
   `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`); bez toho `scope`
   stále prochází přes `fallbackResult.ruleScope`, ale nic s ním nepracuje.
3. Přidejte jednotkové testy podle vzoru
   `tests/unit/upstream-status-restatement.test.ts`
   a `tests/unit/agentrouter-error-rules.test.ts` (včetně kontrol
   not-permanent / not-creditsExhausted a — pokud poskytovatel potřebuje
   allowlist — testu ověřujícího, že `resolveRuleMatchBody()` vrací úplný text
   pouze pro daného poskytovatele).

Nejsou potřeba žádné změny v `chatCore.ts`, `classifyError` ani combo.

#### Egress-bucket lock (#10880)

Poskytovatelé v `EGRESS_BUCKETED_LOCK_PROVIDERS` (rodina opencode) jsou považováni za upstream se segmentem IP (bezplatná vrstva opencode je segmentovaná podle IP, nikoli — spadající pod účet, viz #9611): klasifikace status-429 `quota_exhausted`** nebo** `rate_limit_exceeded` zchladí každé připojení ze seznamu povolených, jehož poslední známý výstup IP odpovídá chybujícímu připojení, než je může vyzkoušet rotace — aby se zabránilo N-1 zaručeně neúspěšným upstream voláním (stejný tvar jako #10460/#10525). `rate_limit_exceeded` je zahrnuto záměrně: na cestě `markAccountUnavailable` se pravidla specifická pro opencode nikdy neshodují (žádný headers/body předán `checkFallbackError`, opencode není v `FULL_TEXT_RULE_PROVIDERS`), takže 429, jehož tělo nese text kvóty předplatného ("dosaženo měsíčního limitu využití"), je klasifikováno `quota_exhausted` pomocí záložního textu kvóty (`buildSubscriptionQuotaFallback`, `accountFallback.ts`), dokud je vždy dosaženo `status_429` cool — bez kvóty 429 (prosté omezení rychlosti) klasifikuje prostřednictvím pravidla `status_429` jako `rate_limit_exceeded` a stále ochlazuje rodinu IP. Pro poskytovatele na seznamu povolených je limit rychlosti IP segmentu stejným signálem jako vyčerpaná kvóta. Poctivé limity:

- **Nejlepší úsilí** : zámek řeší poslední známou `egress_ip` připojení ze `proxy_logs` (24h okno, synchronní, bez mezipaměti). Cold cache (výstupní IP nikdy neprozkoumáno) nebo žádný řádek → selhání spojení je stále chlazeno větví (zaznamenáno jako dnes), pouze není uzamčen žádný sourozenec.
- **Nikdy terminál** : cooldown je okno pro obnovení kvóty (`testStatus: "unavailable"`); trvalý stav není nikdy odvozen ze signálu na úrovni IP. připojení `disableCooling` větev úplně přeskakují.
- **Uzamknout změny podrobnosti pro rodinu na seznamu povolených** : toto je změna rozsahu, nikoli pouze sourozenecká optimalizace. opencode je poskytovatel `passthroughModels`, takže před touto větví 429 produkoval uzamčení pro každý MODEL; nyní vytváří — cooldown připojení včetně pro operátora provozujícího jediné připojení bez sourozence. To je granularita, kterou tabulka pravidel opencode již deklaruje jako správnou (`scope: "connection"`, `providerErrorRules.ts`), dosud nikdy nedodržována, protože opencode není v `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Větev sama zapíše cooldown + `backoffLevel` selhání připojení, zrcadlí větev agentrouter s rozsahem připojení a vrátí — blok pro model a obecná cesta níže nejsou nikdy dosaženy.
- **V ceně kombo** : stejně jako větev agentrouter, rozsah záměrně ignoruje downgrade `persistUnavailableState`/`isCombo`, který combo caller aplikuje na 429. Uzamčení podle modelu není slabší formou tohoto rozsahu, je to špatná jednotka: neříká nic o vyčerpaném IP, takže rotace komba by neustále spalovala jedno zaručeně neúspěšné volání na sourozence.
- **Sourozenecká bezpečnost** : sourozenec, který je již terminálem (banned/credits_exhausted) nebo již v delším cooldownu, není nikdy přepsán.
- **Exkluzivní seznam povolených** : rozšíření `EGRESS_BUCKETED_LOCK_PROVIDERS` je výslovným rozhodnutím vlastníka; žádné obecné zapojení (vzor #10334/#10419). Sourozenecký dotaz váže stejný seznam povolených spíše než aby jej opakoval jako literál SQL, takže jeho rozšíření zůstane změnou jednoho řádku.
- **Rotace výstupu IP, oba směry** : vyhledávací okno (24h) je mnohem širší než mezipaměť výstupní IP mezipaměti TTL (5 min), takže "poslední známý IP" je historie, nikoli aktuální stav. Pokud se proxy připojení v okně otáčí, může dojít k zámku** miss** skutečně sdílený IP (zaznamenaný IP je nový, nevyčerpaný) — a symetricky může** cool sourozence, který se od té doby otočil pryč** z vyčerpaného IP. Druhý případ stojí tohoto sourozence jedno cooldown okno; oba jsou akceptovány limity nejlepšího úsilí při vyhledávání založeném na historii.
- **Náklady** : dva ohraničené skeny `proxy_logs` (filtrované oknem přes `idx_pl_timestamp`), pouze na frekvenci 429. Žádný nový index (migrace 134 YAGNI). Měřeno na kopii DB se skutečným provozem střední velikosti; instance s vysokou propustností obsahuje proporcionálně více řádků ve stejném okně.

---

## Další funkce odolnosti

- **22 směrovacích strategií** (priorita, vážený, round-robin, context-relay, fill-first, p2c, random, low-used, cost-optimalized, reset-aware, reset-window, expiry-first, headroom, kvóta- —, striktně náhodný, auto, lkgp, kontextově optimalizovaný, cache-optimalizovaný, fusion, z pipeline, [AUTO-COMBO.md](../routing/AUTO-COMBO.md)
- **Resetovat směrování** (v3.8.0) — upřednostňuje připojení podle času resetování kvóty.
- **Degradace režimu na pozadí** — požadavek Responses API, který prochází dokončením chatu, ztratí `background: true` a dokončí se synchronně s upozorněním v protokolu. Poskytovatelé, kteří přímo používají Responses API jej zatím nepodporují: viz [Odstraňování problémů](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Dynamická detekce limitu nástroje** — ustoupí od poskytovatelů, když narazí na limity počtu nástrojů.
- **Nouzové nouzové řešení** — ovládaná `OMNIROUTE_EMERGENCY_FALLBACK`; Operátoři jej mohou přepsat ze stránky Feature Flags bez restartu. Kombinované cíle a automatizované sondy (test účtu na dashboardu, kombinovaný živý test, hodnocení) to nikdy nevezmou, takže test hlásí vlastní chybu testovaného účtu.

---

## Když je samotná OmniRoute nedosažitelná

Uvnitř brány běží jistič poskytovatele, ochlazení připojení a uzamčení modelu. Pokud klient nemůže dosáhnout brány, obdrží chybu připojení. OmniRoute nemůže toto selhání zachytit. Klient se rozhodne, zda to zkusit znovu a jakou zprávu zobrazí.

OmniRoute rychle selže a nedodává žádnou automatickou zálohu na straně klienta. Odesílání požadavků přímo poskytovateli, když je brána mimo provoz, by přeskočily rozpočty, klíčové zásady, ochranné zábradlí a protokoly požadavků a bez upozornění by fakturovaly účet vlastního poskytovatele uživatele. Chcete-li použít klienta bez OmniRoute, přepněte jej explicitně:

- `omniroute config disconnect claude` (nebo `codex`) odkazuje klienta zpět na jeho vlastního poskytovatele. Funguje se zastavenou bránou: upravuje pouze konfigurační soubor klienta a znovu používá zálohy v `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (nebo `codex`) odkazuje klienta zpět na OmniRoute s nastavením uloženým během připojení.

- `GET /api/health` kontroluje živost bez ověření.
- `GET /api/health/ping` kontroluje připravenost, včetně toho, zda databáze odpovídá.
- `GET /api/monitoring/health` poskytuje ověřeným volajícím hlubší přehled o zdraví.
- `omniroute launch <tool>` sonduje `/api/monitoring/health` před spuštěním klienta. Může automaticky spustit místní bránu. Při `--no-start` nedosažitelná brána vede k `GatewayUnreachable` a ukončovacímu kódu `69`.

Chcete - li odpojit klienta od OmniRoute, postupujte podle [pokynů Obnovit konfiguraci klienta](../guides/UNINSTALL.md#revert-client-configuration).

---

## Ladění

- Vážené combo odpovídá `503 all_targets_cooling_down` (`Retry-After` nastaveno, `diagnostics.excluded` obsahuje všechny cíle s `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → pool je nakonfigurován a připojen, každý cíl je pouze vyloučen časovačem odolnosti; varování `[COMBO] Weighted selection: every target excluded before dispatch — …` uvádí důvody a zbývající sekundy. `404 no_executable_targets` ze stejného comba znamená, že žádný časovač odolnosti nehrál roli (nic ke spuštění, nebo každý účet neprošel testem dostupnosti). Vytvořeno v `open-sse/services/combo/pinRecovery.ts` z vyloučení shromážděných v `targetResolution.ts`.
- Všechny klíče poskytovatele přeskočeny → zkontrolujte jak stav circuit breakeru, TAK `rateLimitedUntil`/`testStatus` každého připojení.
- Poskytovatel trvale vyloučen po okně resetu → kód čte surový `state` místo `getStatus()`/`canExecute()`.
- Jeden klíč selhává, ostatní by měly fungovat → upřednostněte connection cooldown před circuit breakerem.
- Selhává pouze jeden model → upřednostněte model lockout před connection cooldown.
- Stav by se měl sám obnovit, ale neobnoví → zkontrolujte časové razítko v budoucnosti + cestu čtení, která obnovuje expirovaný stav. Trvalé stavy vyžadují ruční změny.

---

## Potvrzená nedostupnost modelu

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` je ve výchozím nastavení vypnuto a lze jej povolit bez restartu. Vztahuje se na trvalá připojení OpenAI s jedním klíčem a kompatibilní připojení s ověřitelným koncovým bodem dokončení chatu nebo odpovědí. Explicitní HTTP 404 musí identifikovat přesný model odeslaný do upstreamu. Dva nezávislé požadavky během 24 hodin potvrzují nepřítomnost tohoto připojení, revize, koncového bodu a modelu. Platnost potvrzení vyprší 30 dní po druhém pozorování. Úspěšná odpověď přijatá pro stejný rozsah ji vymaže a změny pověření nebo koncového bodu poskytnou aktualizovanému připojení novou revizi. Sondy mohou stále kontrolovat model a jejich selhání nepřispívají k potvrzení.

Směrování přeskočí potvrzené cíle a stále může vybrat jiné připojení nebo kombinovaný cíl. Pokud žádný cíl nezůstane způsobilý kvůli potvrzené nepřítomnosti, přímý chat vrátí `404 model_not_found`. Vypršení nikdy nedodá klientem orientovaný `Retry-After`. Viditelnost katalogu a běžné cooldowny jsou spravovány samostatně.

<a id="runtime-state--agent-quick-reference"></a>

## Rychlá reference agenta — za běhu

> Přesunuto doslovně ze `AGENTS.md` → "Resilience Runtime State" (PR #12743), takže průvodce pro agenty zůstává pod kontextovým rozpočtem 40 000. Je to zhuštěný pohled na výše uvedené sekce z pohledu agenta; číslované části zůstávají úplným odkazem.

OmniRoute má tři související, ale odlišné mechanismy dočasného selhání. Při ladění směrování udržujte jejich rozsah oddělený. Podívejte se na [3vrstvý diagram odolnosti](../diagrams/exported/resilience-3layers.svg) (zdroj: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ), kde najdete mapu na první pohled.

### Jistič poskytovatele

**Rozsah** : celý poskytovatel, např. `glm`, `openai`, `anthropic`.

**Účel** : zastavit odesílání provozu poskytovateli, který opakovaně selhává na úrovni upstream/service, aby jeden nezdravý poskytovatel nezpomalil každý požadavek.

**Implementace** :

- Základní třída: `src/shared/utils/circuitBreaker.ts`
- Chat gate/execution vedení: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Stav běhu API: `src/app/api/monitoring/health/route.ts`
- Sdílené obaly: `open-sse/services/accountFallback.ts`
- Tabulka trvalého stavu: `domain_circuit_breakers`

**států** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: normální provoz je povolen.
- `DEGRADED`: selhání pásma včasného varování — překročila práh degradace, ale ještě ne práh jističe; provoz stále plyne, na přístrojových deskách se zobrazuje varování. Platný test připojení nebo tiché okno bez nového selhání jej vrátí na `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` má okno).
- `OPEN`: poskytovatel je dočasně zablokován; volající obdrží odpověď poskytovatele-otevřený okruh nebo kombinované směrování přeskakuje na jiný cíl.
- `HALF_OPEN`: vypršel časový limit resetování; povolit žádost o sondu. Úspěch zavře jistič, neúspěch ho zase otevře.

**Výchozí** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, spotřebováno přes `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` v `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` v `src/sse/handlers/chatHelpers.ts`). Přerušovač celého poskytovatele běží na `circuitBreakerThreshold` / `circuitBreakerReset`:

| Profil   | degraduje při | otevírá v (`circuitBreakerThreshold`) | reset (`circuitBreakerReset`) |
| -------- | ------------: | ------------------------------------: | ----------------------------: |
| OAuth    |           `5` |                                   `8` |                         `60s` |
| API klíč |           `7` |                                  `12` |                         `30s` |

Profil `local` (selhání `2` / `15s`) také existuje v `PROVIDER_PROFILES`, ale není zapojen do jističe: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) přijímá pouze `oauth` nebo `apikey` a `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) vrací jeden z těchto dvou (neregistrovaní poskytovatelé dostávají `apikey`).

`PROVIDER_PROFILES` také definuje `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) a `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, kde místní hodnoty jsou inertní ze stejného důvodu jako výše: tyto napájejí** okenní brána otevřeného globálního poskytovatele Cooldown** (`PROVIDER_COOLDOWN_ENABLED`, výchozí vypnuto) — položka na úrovni poskytovatele v `open-sse/services/providerCooldownTracker.ts` se počítá pouze jako chlazení po selhání `providerFailureThreshold` uvnitř `providerFailureWindowMs` a poté se ochladí pro `providerCooldownMs`. Jsou to NOT prahy živého jističe — je nevylaďují tak, aby očekávali chování jističe. Každé výchozí nastavení je možné přepsat pomocí proměnných env `OMNIROUTE_PROVIDER_BREAKER_*` a `OMNIROUTE_CIRCUIT_BREAKER_*` ; referenční tabulka s přesností běhu žije v `docs/architecture/RESILIENCE_GUIDE.md`.

Pouze stavy selhání na úrovni poskytovatele by měly vypnout jistič poskytovatele:

```ts
(408, 500, 502, 503, 504);
```

Nevypínejte jistič celého poskytovatele při běžných chybách account/key/model, jako je většina případů `401`, `403` nebo `429`. Ty obvykle patří do cooldownu připojení nebo uzamčení modelu. Obecný poskytovatel klíče API `403` by měl být obnovitelný, pokud není klasifikován jako chyba terminálu provider/account.

Přerušovač používá líné zotavení, nikoli časovač na pozadí. Když vyprší platnost `OPEN`, čtení jako `getStatus()`, `canExecute()` a `getRetryAfterMs()` obnoví stav na `HALF_OPEN`, takže řídicí panely a sestavovatelé kandidátů na combo nevylučují poskytovatele, jehož platnost vypršela, navždy.

### Ochlazování připojení

**Rozsah** : jeden poskytovatel connection/account/key.

**Účel** : dočasně přeskočit jedno špatné key/account a zároveň umožnit dalším připojením pro stejného poskytovatele pokračovat v obsluhování požadavků.

**Implementace** :

- cesta Write/update : `src/sse/services/auth.ts::markAccountUnavailable()`
- Účet selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Výpočet cooldownu: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Nastavení: `src/lib/resilience/settings.ts`

Důležitá pole připojení poskytovatele:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Během výběru účtu je připojení přeskočeno, když:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Cooldowny jsou také líné: když je `rateLimitedUntil` v minulosti, připojení se znovu stává způsobilým. Při úspěšném použití `clearAccountError()` vymaže `testStatus`, `rateLimitedUntil`, chybová pole a `backoffLevel`.

Výchozí chování cooldownu připojení:

- OAuth základní cooldown: `5s`.
- Cooldown základního klíče API: `3s`.
- Klíč API `429` by měl upřednostňovat upstream tipy pro opakování (`Retry-After`, resetovat záhlaví nebo analyzovatelný resetovaný text), pokud jsou k dispozici.
- Opakovaná opravitelná selhání používají exponenciální úlevy:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Ochrana proti hromobití chrání před opakovaným prodloužením cooldownu nebo dvojnásobným zvýšením `backoffLevel` souběžným selháním na stejném připojení.

Terminálové stavy nejsou cooldowny. `banned`, `expired` (který se stane koncovým až po N omezených pokusech přes `EXPIRED_RETRY_MAX`) a `credits_exhausted` mají zůstat nedostupné, dokud se credentials/settings nezmění nebo je operátor neresetuje. Nepřepisujte stavy svorek přechodným stavem ochlazení.

### Uzamčení modelu

**Rozsah** : poskytovatel připojení + model +.

**Účel** : vyhněte se deaktivaci celého připojení, když je pro toto připojení nedostupný pouze jeden model nebo je omezen kvótou.

Příklady:

- Poskytovatelé kvót pro model vracející `429`.
- Místní poskytovatelé vracejí `404` pro jeden chybějící model.
- Selhání oprávnění mode/model specifické pro poskytovatele, jako jsou vybrané režimy Grok.

Uzamčení modelu žije v `open-sse/services/accountFallback.ts` a umožňuje, aby stejné připojení nadále obsluhovalo další modely.

### Návod k ladění

- Pokud jsou všechny klíče pro poskytovatele přeskočeny, zkontrolujte stav přerušení poskytovatele a `rateLimitedUntil`/`testStatus` každého připojení.
- Pokud se poskytovatel po resetovacím okně objeví trvale vyloučený, zkontrolujte, zda kód čte nezpracovaný `state` namísto použití `getStatus()`/`canExecute()`.
- Pokud jeden klíč poskytovatele selže, ale ostatní by měly fungovat, upřednostněte ochlazení připojení před přerušením poskytovatele.
- Pokud selže pouze jeden model, upřednostněte uzamčení modelu před ochlazením připojení.
- Pokud by se stav měl sám obnovit, měl by mít budoucí časový limit timestamp/reset a cestu pro čtení, která obnovuje stav s vypršením platnosti. Trvalé stavy vyžadují ruční změny pověření nebo konfigurace.

---

## TLS fingerprinting a utajení

Utajení specifické pro jednotlivé poskytovatele (JA3/JA4, CCH, obfuskace) je dokumentováno samostatně — viz `docs/security/STEALTH_GUIDE.md` (git; není kompilováno do `/docs`).

---

## Testování odolnosti (fáze 8 · blok C)

Nad rámec jednotkových testů logiky odolnosti existují tři testy, které zatěžují runtime za skutečných podmínek zátěže a selhání (všechny jsou integrační/noční — žádný neblokuje PR):

| Test        | Co ověřuje                                                                                                                                                                           | Spuštění                               |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------- |
| Chaos       | Uzel fake-upstream vkládá skutečnou latenci/resety/timeouty/503; ověřuje, že se circuit breaker otevře a zotaví a že `checkFallbackError` klasifikuje 503 jako obnovitelný fallback. | `RUN_CHAOS_INT=1 npm run test:chaos`   |
| Heap-growth | ~500 streamů na `createSSEStream` pod `--expose-gc`; selže, pokud halda překročí stanovený strop (strážce OOM #3069).                                                                | `npm run test:heap`                    |
| k6 soak     | Trvalá zátěž proti `/api/monitoring/health`; prahové hodnoty p95/chybovosti.                                                                                                         | `k6 run tests/load/k6-soak.js` (noční) |

Orchestrace probíhá přes `.github/workflows/nightly-resilience.yml` (cron + dispatch). Ve výchozím `test:integration` se chaos a heap sami přeskočí (bez `RUN_CHAOS_INT`/`--expose-gc`).

---

## Viz také

- [Průvodce architekturou](./ARCHITECTURE.md) — Architektura systému a vnitřní principy
- [Uživatelská příručka](../guides/USER_GUIDE.md) — Poskytovatelé, kombinace, integrace CLI
- [Auto-Combo Engine](../routing/AUTO-COMBO.md) — 16faktorové skórování, balíčky režimů
