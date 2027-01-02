# Resilience Guide (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute ima tri različne, a povezane mehanizme odpornosti. Vsak ima drugačen obseg in namen. Pri odpravljanju napak pri usmerjanju jih hranite ločeno.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Vir: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Env-vs-dashboard prednost za preklope odpornosti.** Preklopi odpornosti na izbiro, posejani iz okolja — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — zagotavljajo samo _privzeto_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Logična vrednost je vztrajala v `resilienceSettings` (nadzorna plošča →** Nastavitve → Odpornost** / `PATCH /api/resilience`, shranjeno v `key_value`) zmaga nad vrednostjo env: normalizacija (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) ohrani shranjeno logično vrednost, kadar koli ta obstaja. Nastavitev takšne env var na `true` pri uvedbi, kjer je nadzorna plošča že shranjena `false` torej ne spremeni ničesar — preklopni gumb** Nastavitve → Resilience** (ali namesto tega počistite shranjeno polje).

## 1. Odklopnik ponudnika

**Področje uporabe:** celotnega ponudnika (npr. `glm`, `openai`, `anthropic`).

**Namen:** prenehajte pošiljati promet ponudniku, ki vedno znova odpove na ravni upstream/service.

**Izvedba:**

- Osnovni razred: `src/shared/utils/circuitBreaker.ts`
- Ožičenje: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Stanje API: `GET /api/monitoring/health`
- Ponastavi API: `POST /api/resilience/reset`
- Ovitki: `open-sse/services/accountFallback.ts`
- tabela DB : `domain_circuit_breakers`

**Države:**

- `CLOSED` — običajni promet dovoljen
- `DEGRADED` — promet še vedno dovoljen, vendar se sledi povišanim napakam ponudnika; se vrne na `CLOSED` ob zadostnih uspehih, ob veljavnem preizkusu povezave ali po najdaljšem zadrževanju `OPEN` za zadnjo vrsto napake (njegova vrednost `cooldownByKind`, drugače `resetTimeout`, × `maxBackoffMultiplier`, vsaj eno ohlajanje) brez nove napake
- ponudnik `OPEN` — začasno blokiran; kombinirano usmerjanje ga preskoči
- `HALF_OPEN` — ponastavi časovna omejitev je potekla; dovoljena zahteva sonde

**Nastavljive privzete vrednosti (`open-sse/config/constants.ts`, izpostavljene v nadzorni plošči → nastavitve → odpornost ):**

| Razred    | Degradirano pri | Odpre se ob  | Ponastavi časovno omejitev |
| --------- | --------------- | ------------ | -------------------------- |
| OAuth     | 5 neuspehov     | 8 napak      | 60. leta                   |
| API-ključ | 7 neuspehov     | 12 neuspehov | 30-ih let                  |

`degradationThreshold` nadzoruje, kdaj ponudnik vnese `DEGRADED`; `failureThreshold` nadzoruje, kdaj se odpre in je preskočen. `PROVIDER_PROFILES.local` (2 napaki / 15 s) je definiran v `open-sse/config/constants.ts` but** še ni priključen** : `getProviderCategory()` vrne samo `oauth` ali `apikey`, zato lokalni ponudniki uporabljajo OAuth ali profil ključa API.

**Kode potovanja:** samo statusi na ravni ponudnika `[408, 500, 502, 503, 504]`. Izvedite NOT trip za napake na ravni računa (večina 401/403/429 — pripada ohlajanju ali zaklepu).

**Leno okrevanje:** ko `OPEN` poteče, `getStatus()`, `canExecute()`, `getRetryAfterMs()` osvežijo v `HALF_OPEN`. Enako se glasi (in naslednja napaka) razpad zastarelega `DEGRADED` nazaj v `CLOSED`. Časovnik v ozadju ni potreben.

---

### Opt-in Global Provider Cooldown (window gate)

četrti,** privolitev** sloj (`PROVIDER_COOLDOWN_ENABLED`, privzeto** izklopljeno** ) hrani pomnilnik navzkrižnih zahtev neuspešnih ponudnikov v `open-sse/services/providerCooldownTracker.ts`, ki ga pregleda kombinirana ciljna ločljivost, tako da zaporedne kombinirane zahteve ustavijo ponovno spremljanje ponudnika, ki je pravkar odpovedal. Vnosi na ravni ponudnika upoštevajo okenska vrata `PROVIDER_PROFILES` :

| Profil    | potovanja po (`providerFailureThreshold`) | znotraj (`providerFailureWindowMs`) | ohladi za (`providerCooldownMs`) |
| --------- | ----------------------------------------: | ----------------------------------: | -------------------------------: |
| OAuth     |                                      `10` |                             `15min` |                           `5min` |
| ključ API |                                      `15` |                             `30min` |                          `10min` |

Ponudnik je pod pragom** ne** upoštevano hlajenje; uspeh počisti okno. Vnosi na ravni povezave (`provider:connectionId`) namesto tega ohranjajo eksponentni odmik `minRetryCooldownMs → maxRetryCooldownMs`. Preglasi: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Varovalo za regresijo: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Ohlajanje povezave

**Področje uporabe:** en sam ponudnik connection/account/key.

**Namen:** preskoči en slab ključ, medtem ko druge povezave za istega ponudnika še naprej delujejo.

**Izvedba:**

- Označi nedosegljivo: `src/sse/services/auth.ts::markAccountUnavailable()`
- Izbira: `getProviderCredentials*` v isti datoteki
- Izračun ohlajanja: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Nastavitve: `src/lib/resilience/settings.ts`

**Polja na povezavo:**

- `rateLimitedUntil` — časovni žig do izteka ohladitve
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — eksponentni števec odmika

**Privzeti časi ohlajanja:**

- osnova OAuth : 5s
- Osnova ključev API: 3s
- API-ključ 429: daje prednost besedilu za ponastavitev `Retry-After` /reset headers/parseable
- Odstop: `baseCooldownMs * 2 ** failureIndex`

**Zakasnitev ponovnega poskusa posameznega ponudnika.** Stran s podrobnostmi o ponudniku ima a** Zakasnitev ponovnega poskusa** izberite (Samodejno, 15s do 1h). Shranjuje `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600 prek `PATCH /api/resilience`). Ko napaka omejitve hitrosti ne vsebuje namiga za ponovni poskus navzgor, ta vrednost nadomesti pomanjšani odmik za ponudnika in ponastavi `backoffLevel` na 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Prednost za napako, omejeno s hitrostjo, najprej najvišja: namig za ponovni poskus navzgor, nato `providerSpecificData.rotationOverrides.rateLimitResetSeconds` na povezavo, nato zakasnitev ponovnega poskusa na ponudnika, nato env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, nato pomanjšani odmik. Samodejno odstrani polje. Vpliva le na razlog za omejitev hitrosti, nikoli na končna stanja.

**Notranja zgornja meja `Retry-After` na ponudnika.** Izbirni `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (celo število, 1–2592000, `PATCH /api/resilience`, privzeto prazno) omejuje notranje čakanje NEW, ki prihaja iz glave `Retry-After` navzgor: ohlajanje connection/model v `checkFallbackError()`, notranje čakanje, ki ga preberejo pretočne in nepretočne poti napak (`internalRetryAfterMs`), premor ključa in ohlajanje rotacije Codex. Razdeli se v efektivni profil kot `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Pravila:

- Omejena so samo čakanja, ustvarjena po tem, ko je nastavitev shranjena; že shranjena ohlajanja potečejo ob prvotnem času.
- Z nastavljeno zgornjo mejo se `Retry-After` bere strogo: pozitivne cele sekunde ali prihodnji datum HTTP. `60junk`, `-1`, `0`, `1.5` in potekli datumi se zavržejo, veljaven `X-RateLimit-Reset` pa še vedno velja s prvotnim trajanjem (nikoli ni omejen).
- Eksplicitna ohlajanja pravil, dnevne (TPD), tedenske poti in kvote seje, namigi body/`RetryInfo` in ponovna navedba sintetičnega prehoda ohranjajo svoje roke.
- `Retry-After`, poslan nazaj odjemalcem, ni omejen s to nastavitvijo, z vrednostjo ali brez nje, tako pri pretočnih kot nepretočnih napakah: ostane tako, kot je bil poslan navzgor, podvržen je samo `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Ponudnik brez vrednosti natančno ohranja prejšnje vedenje. Zastavice funkcije ni.

**Varovalo proti grmenju črede:** preprečuje sočasne napake zaradi prekomernega podaljšanja ohlajanja ali dvojnega povečanja `backoffLevel`.

**Omejitev sočasnosti 429 se ne povzpne po lestvici odmika.** `429` katerega telo poroča o omejitvi sočasnosti ("preveč sočasnih zahtev", "omejitev sočasnosti", "omejitev vzporednih zahtev", GLM `并发数过高`), pomeni, da je račun zdrav, vendar zaseden. `checkFallbackError()` vrne razlog `concurrency_limited`: preklopite na naslednjo povezavo zdaj, ohladite to za fiksen `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) ali namig za ponovni poskus navzgor, ohranite `backoffLevel` nespremenjen in nastavite `skipProviderBreaker`. Eksplicitno telo kvote še vedno zmaga, tako da telo, ki se prav tako ujema z vzorcem kvote, ostane razsodba kvote. Zaznavanje: `looksLikeConcurrencyLimit()` in `src/shared/utils/classify429.ts`; razsodba: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (razbijalčev `FailureKind`) je nespremenjen in še vedno bere `rate_limit` za ta telesa.

**Stojnice za pretočne vsebine ne ohladijo računa.** Ko nadzornik zastoja vsebine (`open-sse/utils/streamHandler.ts`) obupa nad tokom, ki pravočasno ni poslal izhoda modela, `markAccountUnavailable()` zabeleži napako na povezavi, vendar ne nastavi ohlajanja: zastoj pripada tej zahtevi, najpogosteje gre za dolg obrazložitveni obrat brez izhoda. Operaterji se lahko znova odločijo z `resilienceSettings.streamStallCooldown.enabled` (privzeto `false`).

**Signal zakasnitve privolitve za izbiro računa `p2c`.** Vsak poslani poskus zabeleži svoj čas do prvega bajta in izid na povezavo (in na model + povezave) v tekočem oknu v pomnilniku: zadnjih 20 vzorcev v 15 minutah (`open-sse/services/connectionLatencyTracker.ts`, posneto iz `safeLogEvents()` v `src/sse/handlers/chatHelpers.ts`). Ko je `resilienceSettings.p2cLatency.weight` nad `0` (razpon 0-20, privzeti `0` = izklopljen), `compareP2CConnections()` v `src/sse/services/auth.ts` vsakemu kandidatu v paru doda do `weight` točk. Polovica tega izvira iz zakasnitve kot razmerja do hitrejšega kandidata (dvakrat počasnejši zahteva celotno polovico) in polovica iz stopnje napake. Izraz velja le, če imata oba kandidata vsaj 3 vzorce, tako da novi računi niso kaznovani, njegova zgornja meja pa ostane pod kaznimi za blokirane kvote in izčrpane kvote. To pravilo pomeni, da počasen račun vedno znova zmaguje proti tistemu, ki še ni bil preizkušen, tako da nepreizkušeni nikoli ne dobi svojih prvih vzorcev. `p2cLatency.oneSidedFloorMs` (razpon 0–600000, privzeto `0` = izklopljeno) se odloči za enostransko primerjavo: ko ima samo en kandidat 3 vzorce, prevzame kazen zakasnitve, če je njegov povprečni TTFB nad tlemi, merjeno glede na tla (dvakratna tla zajame celotno polovico), plus polovico stopnje napak. Nesojeni kandidat ni nikoli kaznovan. Ne dodaja nobenega lastnega vezja: neuspešne račune še vedno obravnavajo sloji za ohlajanje, zaklepanje in odklopnik. Nastavite ga z `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` ali `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }`, da dodate enostranska tla.

**Okvirji sklepanja znova zaženejo proračun za zastoj vsebine.** Razmišljajoči model lahko razmišlja nekaj minut, preden je njegov prvi viden žeton: Claude pretaka `thinking_delta` okvirje, katerih besedilo razmišljanja je morda prazno, Responses API pa pretaka eno postavko razmišljanja za drugo. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) prepozna te okvirje in pes čuvaj znova zažene proračun za vsakega posebej, namesto da prekliče vrsto. Še vedno niso izhod modela, tako da je zavoj, ki se konča samo z razmišljanjem, še vedno sporočen kot prazen, zavoj, ki preneha z razmišljanjem in pošilja samo srčne utripe, pa še vedno izklopi psa čuvaja.

Binarni okvirji `reasoningContentEvent` Kiro z nepraznim podpisom ohranijo to dejavnost razmišljanja prek izvajalca kot prazno delto `reasoning_content`. Podpis ni posredovan. Metapodatki, nepopolni okvirji in prazni podpisi ne povzročijo ponovnega zagona vsebinskega proračuna; še vedno velja časovna omejitev neodvisnega aktivnega toka in preklic odjemalca (`open-sse/executors/kiro/reasoning.ts`).

**Stanja terminala (ohlajanja NOT ):**

- `banned` — nastavljen z zaznavanjem banned-keyword/account-ban (glejte [BAN_DETECTION](../security/BAN_DETECTION.md) ). Zavrnitve navzgor na zahtevo (`request_rejected`, npr. Anthropic OAuth 403 "Zahteva ni dovoljena") je nikoli ne nastavijo: štejejo se na povezavo in model in ta model odstranijo iz rotacije z naraščajočim ohlajanjem, omejenim na `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h), ali ohladijo povezavo, ko model ni znan — `open-sse/services/requestRejectedStreak.ts`
- `expired` (prehodi na terminal po omejenih ponovnih poskusih — `EXPIRED_RETRY_MAX = 3` z eksponentnim odmikom — tako da se prehodne napake OAuth lahko samozdravijo, preden je račun trajno deaktiviran)
- `credits_exhausted`

Ti vztrajajo, dokler se poverilnice ne spremenijo ali jih operater ponastavi. Ne prepišite stanj terminala s prehodnim stanjem ohlajanja.

**Leno okrevanje:** ko `rateLimitedUntil` mine, postane povezava spet primerna. Ob uspešni uporabi `clearAccountError()` počisti vsa polja z napakami.

### Izključitev hlajenja na povezavo (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` ohranja povezavo usmerljivo skozi vsako prehodno napako. Napaka je še vedno zabeležena (`lastError`, `errorCode`), vendar:

- vztrajno hlajenje se nikoli ne zadrži: `buildMergedConnectionUpdate()` v `src/lib/db/providers.ts` spusti prihodnji `rateLimitedUntil`, prehodni `testStatus` (`unavailable` / `rate_limited`) in `backoffLevel` skozi `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), ne glede na pisca, ki jih je ustvaril; `setConnectionRateLimitUntil()` je brez operacije;
- omogočanje zastavice počisti tisto, kar je že obstajalo, in `clearCoolingForOptedOutConnections()` pobriše takšne vrstice ob zagonu;
- zaklepanja modela (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), ohlajanja Codex podrejenega (codex/spark), prekinjevalnika tokokroga v obsegu povezave, kombiniranega sledilnika ohlajanja na povezavo, bloka semaforja računa in premora upravitelja omejitev hitrosti navzgor, vse bere `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2s predpomnilnika).

Stanja terminala (`banned`, `expired`, `credits_exhausted`, `deactivated`) še vedno onemogočajo povezavo, prav tako tudi varovalo porabe Claude "blokiraj dodatno uporabo" (`lastErrorSource: "extra_usage"`), kar je politika operaterja in ne hlajenje. Mehanizmi ponudnika (odklopnik ponudnika, okno za ohlajanje ponudnika) niso prizadeti.

### Claude zid uporabe OAuth : ponastavitev omejitve seje z nižjo prioriteto +

**Področje uporabe:** ena Claude naročniška (OAuth) povezava. Obe lastnosti sta** privolitev na povezavo** (Razdelek za urejanje povezave → Claude → `lowPriorityMode` / `autoLimitReset` v `providerSpecificData`, oba sta privzeto izklopljena) in zrcalite ukaza Claude Code `/low-priority` in `/limit-reset` (pogodba za povezavo, zajeta iz Claude Code 2.1.263).

**Izvedba:**

- Razvrstitev odziva + avtomata stanja: `open-sse/services/claudeLowPriority.ts`
- Ponastavi odjemalca status/claim : `open-sse/services/claudeLimitReset.ts`
- Kavelj izvajalca (vstavljanje glave + ponovni poskus istega računa): `open-sse/executors/base.ts::execute()`
- Vztrajnost izbire: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Sprožilec:** 5-urni zid uporabe — a `429` katerega glave nosijo `anthropic-ratelimit-unified-status: rejected` in, ko je račun primeren, `anthropic-ratelimit-unified-slow-offer: treatment`. Nič ni poslano pred prvo steno 429; rafal 429 brez enotnih glav gre skozi običajno pot ohlajanja.

**Nižji prednostni pas** (`lowPriorityMode`):

- Na zidu 429 izvršitelj sprejme ponudbo in takoj poskusi ponovno** enako** račun pri `anthropic-usage-limit: slow`; pas ostane aktiven do napovedanega `anthropic-ratelimit-unified-reset` (+ 60s grace) in vsaka zahteva v tem oknu nosi glavo. Prestreženi 429 nikoli ne doseže `handleChatCore`, zato je povezava** ne** dal v čas hlajenja in se ne zavrti stran.
- `anthropic-ratelimit-unified-slow-status` na kasnejše odgovore: `active` / `not_needed` obdrži vozni pas; `slot_busy` (429) ali `529` počakajte na strežnikov `anthropic-ratelimit-unified-slow-retry-after` (privzeto 20 s, vpenjanje 5–600 s, ± 30 % tresenje) in poskusite znova, omejeno z `anthropic-ratelimit-unified-slow-max-wait` (privzeto 20 min, vpenjanje 1 min–6 h) — mimo tega, da se pas konča in 10-minutno ohlajanje blokira ponovni sprejem. Čakanje je dodatno omejeno s tistim, kar je ostalo od lastne časovne omejitve za začetek navzgor v toku (`resolveFetchStartTimeout`, privzeto 10 min) minus 5 s rezerve: brez te omejitve bi 20-minutno privzeto največje čakanje preživelo zahtevo in spanje bi bilo prekinjeno sredi čakanja, pri čemer bi se pojavil `TimeoutError` namesto elegantnega ohlajanja `max_wait` in +.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, prevračanje okna 5h ali `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (ki se konča kot `extra_usage` pri katerem koli statusu, ker plačani presežek zdaj pokriva steno) konča stezo; odziv nato teče na običajno pot ohlajanja. `budget_exhausted` se zapomni do napovedane ponastavitve proračuna (≤ 8 dni).
- Preverjanje stene se izvaja po izvajalčevih lastnih 400 ponovnih poskusih znotraj poskusa (urejanje konteksta, sponke thinking/effort, samodejno učenje parametrov), tako da je stena 429, ki se prikaže samo pri enem od teh ponovnih poskusov, še vedno prestrežena, namesto da bi dosegla pot ohlajanja.
- Stanje je v pomnilniku na povezavo (ponovni zagon stane en dodatni zid 429 za ponovno sprejetje).

**Ponastavitev omejitve seje** (`autoLimitReset`, poskusil pred voznim pasom, ko sta oba vključena):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` blok; ko `arm: "reset"` in `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` z `{ "program": "juniper_tide" }` (organizacija UUID iz `providerSpecificData.organizationUUID`, nadomestni zagonski sistem).
- `result: reset|not_limited` → zahteva se ponovno poskusi s polno hitrostjo (brez počasne glave). `already_used` / `not_offered` memoise `next_available_at` (privzeto en teden); kakršna koli napaka se umakne 15 minut. Ponastavitev je enkrat na teden in še vedno šteje k tedenski omejitvi.

Regresijska varovala: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Samodejna uporaba bančnih ponastavitev

**Področje uporabe:** Codex in Claude naročniške (OAuth) povezave.** Prijavite se** : nastavitev `bankedResetAutoApply` je privzeto izklopljena in v načinu `dry-run` (Nastavitve → AI → Auto-apply banked resets).

**Namen:** sami porabijo bančne ponastavitve, ko račun naleti na zid uporabe, namesto da čakajo, da operater pritisne »Unovči« na strani z omejitvami ponudnika.

| Vrsta kredita (`creditTypes`) | Kaj je odkupljeno                                    | Kjer teče                                                          |
| ----------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------ |
| `codexCredits`                | Codex ponastavi kredite                              | delo v ozadju, vsakih 60 s                                         |
| `claudeCredits`               | bančna nepovratna sredstva Claude (krediti `GRANT` ) | delo v ozadju, vsakih 60 s                                         |
| `claudeSessionReset`          | ponastavitev tedenske omejitve seje Claude (zgoraj)  | pot zahteve, prek istega pravilnika kot preklop za posamezni račun |

**Izvedba:**

- Čista odločitev (eno pravilo za obe poti): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Opravilo v ozadju: `src/lib/services/bankedResetAutoApply.ts` (začeto v `src/instrumentation-node.ts`)
- vrata poti zahteve Claude : `src/lib/usage/claudeSessionResetPolicy.ts`, registrirana prek `setClaudeLimitResetPolicy()` v `open-sse/services/claudeLimitReset.ts`
- Zgodovina, zgornje meje in webhook: `src/lib/usage/bankedResetAudit.ts`
- Zgodovina API: `GET /api/settings/banked-reset-auto/history?limit=50` (avtor upravljanja)

**Vrstni red sklepa** (prvo neuspešno pravilo je zabeleženi razlog):

1. Funkcija izklopljena, vrsta kredita izklopljena ali račun izven obsega (`accountScope` `all` / `selected` plus zemljevid `connections` za posamezni račun).
2. Zunaj izbirnega urnika UTC (`startHourUtc` > `endHourUtc` prečka polnoč).
3. Omejitve v zadnjih 24 urah: `maxPerAccountPerDay` (1), `maxPerDay` (3) in `minSpacingMinutes` (30) med katerima koli dvema odkupoma.
4. Sprožilec: zaprto okno `session` ali `weekly` (brano iz `getQuotaWindowStatus().reachedThreshold`, ne `isAccountQuotaExhausted()`, ki poroča samo o računu z vsakim porabljenim oknom) ali kredit, ki poteče znotraj `expiringCreditHours` (24) na računu, ki je porabil vsaj `expiringCreditMinUsedPercent` (50).
5. Zaščita naravne ponastavitve: preskoči, ko se zazidano 5-urno okno ponastavi znotraj `sessionResetGuardMinutes` (90) ali zazidano tedensko okno znotraj `weeklyResetGuardHours` (12).
6. Tedenska spodnja meja: preskočite 5-urno ponastavitev, ko je preostala tedenska vrednost pod `weeklyFloorPercent` (10).
7. način `last-resort` : preskoči, medtem ko ima drug račun istega ponudnika v obsegu vsaj še `poolHeadroomPercent` (10) v obeh oknih. Sprožilci poteka kredita to obidejo.
8. `dry-run` zabeleži vrstico in ne unovči ničesar; `last-resort` in `eager` odkup.

Manjkajoči podatki o kvoti nikoli ne odklenejo unovčitve: neznani čas ponastavitve ali tedenski preskoki uporabe.

**ponastavitev seje Claude :** ko je funkcija izklopljena ali `claudeSessionReset` izklopljena, preklop `autoLimitReset` za posamezen račun odloča točno tako kot prej. Ko sta oba vklopljena, funkcija nadomešča preklope za posamezne račune: račun v obsegu lahko zahteva samo, če pravilnik to dovoljuje, v načinu `dry-run` pa zahtevek ni vložen.

**Varnost:** opravilo unovči največ en kredit na kljukico, odloči se pred uvrstitvijo kreditov (preskočeni račun ni nikoli naveden), uporablja ključe za idempotenco `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` in izklopi račun za 1 uro po neuspešnem kotiranju ali unovčenju. Vsaka odločitev o unovčenju, neuspehu in brezplačni uporabi se zapiše v `audit_log` (`action: "bankedReset.redeem"`, brez žetonov ali kreditnih ID-jev); zgornje meje se štejejo iz teh vrstic, tako da preživijo ponovne zagone. Uspešni odkupi sprožijo tudi spletni kavelj `provider.reset_redeemed`.

Regresijska varovala: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Afiniteta seje (#7274)

**Področje uporabe:** ena odjemalska seja (glava `X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ), pripeta na eno povezavo, za** katerikoli** ponudnik.

**Namen:** imejte agenta z več obrati (Claude Code, aider, agenti po meri) na istem računu med zahtevami, kar zmanjša izgubo konteksta med računi in ponavljajoče se 429-je hladnega zagona pri ponudnikih s stanjem seje na račun.

**Izvedba:**

- ločljivost TTL : `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Novi zatiči: `fill-first`, `priority` in `cost-optimized` pripnejo novo sejo na prvi upravičeni račun v prednostnem vrstnem redu (preskočijo račune pri njihovi omejitvi sočasnosti), tako da nižje prioritete ostanejo samo za preklop. `expiry-first` z `expiryFirstOrder: "deadline"` ga pripne na račun, katerega kvota se najprej ponastavi. Druge strategije računa in `expiry-first` v privzetem vrstnem redu `rate` ga pripnejo na najmanj nedavno uporabljen račun (`startsNewSessionsOnLru()`).
- Ekstrakcija glave (generično, kateri koli ponudnik): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Trajna tabela žebljičkov: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Nastavitev: `sessionAffinityTtlMs` (globalni TTL v ms, `0` onemogoči) — `src/lib/db/settings.ts`. Preimenovano iz `codexSessionAffinityTtlMs` samo za Codex s selitvijo `124_generic_session_affinity_ttl.sql`, ki prenese vse predhodno konfigurirane Codex TTL kot novo privzeto.

Pred #7274 je `resolveSessionAffinityTtlMs()` trdo preklopil na `0` za vse ponudnike, razen `codex`, tako da nastavitev TTL (in glave seje) ni imela učinka nikjer drugje, čeprav sta bila mehanizem pripenjanja in ekstrakcija glave že neodvisna od ponudnika. Popravek je odstranil to zgodnjo vrnitev; TTL zdaj enotno velja za vsakega ponudnika, ko je enkrat globalno nastavljen nad `0`.

Tri glave afinitete seje niso nikoli posredovane navzgor. Izvajalci — zgradijo svoje lastne navzgornje glave iz nič, namesto da posredujejo glave odjemalcev, tako da to ostane samo ID notranje korelacije.

### Preklop po preklicani poverilnici (`revokedCredentialFailover`)

**Področje uporabe:** ena zahteva odjemalca (vsak cilj kombinirane zahteve si jo deli). Priglasitev; odsoten ali pa `any-account` ohrani privzeto samodejni preklop.

**Namen:** ko račun odgovori z razredom preklica 401 (`token_invalidated`, `token_revoked`, zavrnjen žeton osveževanja, deaktiviran račun), privzeti usmerjevalnik ponovno predvaja zahtevo na naslednjem računu. Za sedeže OAuth, ki si delijo en zgornji delovni prostor (na primer več sedežev ChatGPT Business/Team ), ki ponovi pogovor, ki se je začel na preklicanem sedežu, na sorodstvenem sedežu istega delovnega prostora. Operaterji, ki bi raje prikazali 401, lahko omejijo ali izklopijo to preklop.

- Nastavitev: `revokedCredentialFailover: { mode, providers }` — `mode` je `any-account` (privzeto), `other-workspace` (preskoči račune z enakim `providerSpecificData.workspaceId`, vrednost Codex pošlje kot `chatgpt-account-id`) ali `none` (ni drugega računa ponudnika; stranka dobi 401). `providers` preglasi `mode` na ID ponudnika. Shema: `src/shared/validation/settingsSchemas.ts`; ločljivost: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Uveljavljanje: `src/sse/handlers/chat/revokedCredentialFailover.ts` (klasifikator in varovalo v obsegu zahteve), povezano z `handleSingleModelChat` v `src/sse/handlers/chat.ts`. Na kombinirani cilj, ki ga stražar blokira, se odgovori lokalno z `revoked_credential_failover_blocked`, kodo v obsegu zahteve, tako da se račun, ki ga ni nikoli poklical, ne ohladi.
- Spremeni se samo samodejni preklop v zahtevi. Preklicani račun je še vedno označen z `markAccountUnavailable` in potjo osveževanja kot prej, poznejša zahteva pa je usmerjena normalno. Računi brez ID-ja delovnega prostora se nikoli ne obravnavajo kot skupni; uporabite `none` ko je to preveč permisivno.

Varovalo za regresijo: `tests/unit/revoked-credential-failover.test.ts`.

### Ekskluzivni zakupi povezav za upravljane seje

**Področje uporabe:** ena aktivna upravljana HTTP client/session ima v lasti eno ustrezno povezavo OmniRoute.

**Namen:** zagotoviti trajno ekskluzivno lastništvo povezave za stranke, ki potrebujejo trdo usmerjevalno ograjo med zahtevami. To se razlikuje od afinitete seje, ki je preferenca mehke kontinuitete: ekskluzivni najem ohranja stanje življenjskega cikla v SQLite, uveljavlja edinstvenost globalnega aktivnega lastnika in aktivne povezave ter zavrača zastarelo generacijo pred pošiljanjem ponudnika.

Funkcija je možnost privolitve na ključ API. Upravljani ključ mora imeti obseg `lease:exclusive` in izrecno neprazen seznam `allowedConnections`. Vsak odjemalec HTTP lahko uporablja končno točko življenjskega cikla; ni potrebno ime odjemalca, uporabniški agent, ponudnik, metoda OAuth ali model. Zakup ima v lasti povezavo, ne modela, zato sprememba modela ohrani zavezujočo povezavo, medtem ko povezava ostane običajno primerna. Pravila običajnega modela, kvote, zdravja, ohlajanja in seznama dovoljenih ostajajo veljavna in lahko isto generacijo prenesejo na drugo brezplačno ustrezno povezavo.

Življenjski cikel je `POST /api/v1/session-leases` z dejanji JSON `acquire`, `renew` in `release`. Upravljane zahteve za sklepanje predstavljajo neprozorno vrednost `X-OmniRoute-Lease-Owner` in natančen `X-OmniRoute-Lease-Generation`. Lastnik uporablja `vlo_` ki mu sledi 43 znakov base64url; shranjen je le njegov SHA-256 hash. Vsaka končna odpremna ograja povezuje tudi overjeni ključ API ID in aktivno povezavo ID. Glave nadzora zakupa so odstranjene iz dnevnikov, ohranjenih posnetkov zahtev in glav izvajalca navzgor.

Če ima običajno usmerjanje primerne upravljane kandidate, vendar je vsak prosti kandidat zaseden s tujim aktivnim zakupom, OmniRoute vrne HTTP `429`, kodo zakupljene zmogljivosti ni na voljo, stanje čakanja na zmogljivost in omejen `Retry-After` izpeljan iz najzgodnejšega ustreznega poteka. Običajna prazna primernost ni spor glede najema in ohranja obstoječo semantiko napake pri usmerjanju.

Povezani mehanizmi ostajajo ločeni:

- Zasedenost seje OAuth je procesna lokalna mehka distribucija za račune OAuth.
- Semaforji računa podeljujejo dovoljenja za sočasnost zahtev in se končajo, ko je zahteva dokončana.
- Ekskluzivni zakupi upravljanih sej so trajno lastništvo v življenjskem ciklu z generacijsko ograjo.

---

## 3. Zaklepanje modela

**Področje uporabe:** ponudnik + povezava + model trojček.

**Ključni obseg po statusu:** neuspešno stanje odloča, na katero tipko zaklepanje piše (`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — kvota ali signal upravičenosti — zaklepanje** kvotna družina** : za codex celoten obseg `codex` / `spark` (vsak `gpt-5*` model povezave), za druge ponudnike `getQuotaScopedModelForProvider()`.
- `404` zaklene goli model (`getModelLockKey()` zoži `not_found`).
- Vsi drugi statusi — `5xx` transport/server napake in OmniRoute lastno sintetizirano `502` iz validacije kakovosti — zaklene** natančen** samo provider/connection/model tuple. Slab tok na enem modelu ni dokaz o kvoti računa; pred tem pravilom je en prazen odgovor na `codex/gpt-5.6-luna` odstranil vsak model `gpt-5*` te povezave iz usmerjanja za 2–30 minut (stopnjenje), medtem ko je bila njegova kvota nedotaknjena.
- Klicateljeva eksplicitna možnost `scope` vedno zmaga (Antigravity preide `"exact"`).

**Namen:** izogibajte se onemogočanju celotne povezave, ko samo en model ni na voljo ali je omejen s kvoto.

**Primeri:**

- Ponudniki kvot na model, ki vrnejo 429
- Lokalni ponudniki vračajo 404 za en manjkajoči model
- Napake pri dovoljenju mode/model, specifične za ponudnika (npr. načini Grok )

**Izvedba:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Nadzorna plošča za ohlajanje modela (v3.8.0)

UI: Nastavitve → Ohladitve modela (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Navaja aktivne zaklepe z: ponudnikom, povezavo, modelom, razlogom, expiresAt. Operaterji lahko ročno znova omogočijo model s kartice.

**REST API:**

- `GET /api/resilience/model-cooldowns` — seznam aktivnih blokad
- `DELETE /api/resilience/model-cooldowns` — ročno ponovno omogoči. Telo: `{provider, connection, model}`. Avtor: upravljanje.

### Upravitelj ohlajanja

UI: Nadzor → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Ena stran za vsako povezavo, ki je izven usmerjanja zaradi prehodnega razloga, namesto odpiranja strani vsakega ponudnika. Navaja ohlajanja povezav, zaklepanja modela in stanja terminalov, jih počisti za posamezno povezavo, za izbiro ali za vse povezave ponudnika ter ureja najbolj nastavljena pravila za ohlajanje: `streamStallCooldown.enabled` in osnovno ohlajanje `connectionCooldown` OAuth / ključ API ter največje korake za odložitev (shranjeno prek `PATCH /api/resilience`). Stanja terminala (`banned`, `expired`, `credits_exhausted`) so navedena, vendar tukaj niso nikoli izbrisana.

The** Pravila ohlajanja napak** kartica na isti strani ureja pravila o napakah operaterja (`settings.providerErrorRules`) in privzete vrednosti za vse ponudnike (`settings.providerErrorDefaults`) prek `PATCH /api/settings` — glejte "Pravila, ki jih je prijavil operater" pod §7, kako se ujemajo. Trajanja so privzeta (brez izrecnega ohlajanja), 30 min, 1 h, 5 h, 24 h ali po meri od 1 do 43.200 minut (30 dni).

**REST API** (`src/lib/resilience/cooldownManager.ts`, avtorizacija: upravljanje):

- `GET /api/resilience/cooldowns[?provider=]` — povezave s statusom, preostalim časom ohlajanja, stopnjo izklopa, zadnjo vrsto napake in zaklepi modela (brez poverilnic)
- `POST /api/resilience/cooldowns` — telo `{connectionIds: string[]}` ali `{all: true, provider?}`; vrne `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Nastavitve zaklepanja UI + uspeh-razpad (v3.8.23)

Zaklepanje modela je prešlo iz vedno vklopljenega trdo kodiranega vedenja v popolnoma nastavljivo funkcijo za izbiro z lastno kartico z nastavitvami in samopopravljivo obnovitveno potjo.

**Kartica z nastavitvami:** Nastavitve → Model Lockout (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`). To je** razločen** iz zgornjega `ModelCooldownsCard` samo za branje (ki samo _navaja_ aktivne zaklepe) — nova kartica _konfigurira parametre_. Privzete vrednosti so v živo v `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`):

| Nastavitev              | Privzeto                         | Pomen                                                               |
| ----------------------- | -------------------------------- | ------------------------------------------------------------------- |
| `enabled`               | `false`                          | Zaklepanje modela — glavnim preklopom je** privzeto izklopljeno** . |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Stanja navzgor, ki se štejejo za napako v obsegu modela.            |
| `baseCooldownMs`        | `120_000` (120 s)                | Začetno trajanje zaklepanja za prvo napako.                         |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Omejitev stopnjevanega ohlajanja.                                   |
| `maxBackoffSteps`       | `10`                             | Največji koraki stopnjevanja eksponentnega odmika.                  |
| `useExponentialBackoff` | `true`                           | Ali ponavljajoče se napake eksponentno povečajo ohlajanje.          |

Nastavitve ostanejo v običajni shrambi nastavitev in se potrdijo prek sheme nastavitev odpornosti; kartica vpne `baseCooldownMs`/`maxCooldownMs` (z `maxCooldownMs ≥ baseCooldownMs`) in `maxBackoffSteps`.

**Okrevanje po upadu uspeha:** okrevanje je** ne** zgolj iztek časovnika. Zdrav odziv vodi nazaj v štetje napak modela, tako da se model, ki je obnovil sredinsko okno, ustavi stopnjevanje (in počisti), preden bi to storil njegov časovnik. Pri uspešni kombinirani tarči `open-sse/services/combo.ts` pokliče `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`), ki** polovice** shranjeni `failureCount` (`Math.floor(failureCount / 2)`); ko doseže `0` se vnos zaklepanja v celoti izbriše. Protipostavka `recordModelLockoutFailure()` poveča število (in stopnjuje ohlajanje) pri napakah v oknu stopnjevanja. Ta upad uspeha je poleg navadnega izteka časovnika — katera koli pot lahko znova omogoči model.

### Ohlajanje modela navzkrižnih tipk (izbirno, privzeto izklopljeno)

**Področje uporabe:** model + ponudnika v vsakem connection/key tega ponudnika.

**Namen:** preprečite, da bi se posamezen prehodni izpad v zgornjem toku pomnožil z velikostjo nabora ključev. Ko se več različnih ključev ponudnika odzove na isti model s prehodno napako strežnika, kroženje po preostalih ključih samo zažge vsak poskus pri isti napaki. Ko se varovalo sproži, za kratek čas ohladi model na ključih ALL, tako da usmerjanje takoj napreduje do sorodnega modela ali cilja; ostali modeli pri istem ponudniku ostanejo upravičeni.

**Izvedba:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), posneto iz `markAccountUnavailable()` v `src/sse/services/auth.ts`, pregledano z `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` v `open-sse/services/accountFallback.ts` in počiščeno z `clearModelLock()`, `decayModelFailureCount()` (zdrav odgovor) in `clearAllModelLockouts()`. `scanTransientModelLock()` in pomočnik za kombinirano ohlajanje razvrstita razlog `cross_key_model_cooldown` kot prehoden za kratka kombinirana čakanja na ponovni poskus.

**Invariante:**

- Izklopljeno, razen če `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (privzeto `false`).
- Potovanja samo po >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (privzeto `2`)** razločen** `connectionId` ne uspe istega `(provider, model)` s kvalifikacijskim statusom znotraj `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (privzeto `120000`).
- Če en ključ večkrat odpove, ga nikoli ne sproži; okno napake se ponastavi, ko se sproži ohlajanje.
- `429` se nikoli ne šteje, tudi če je navedena; Sprejete so samo prehodne kode 5xx (privzeto `502,503,504`).
- Trajanje ohlajanja je `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (privzeto `45000`); expiry je len in zastareli failures/entries so obrezani pri branju in pisanju, z omejenim zemljevidom, tako da stanje ne more uhajati iz pomnilnika.
- Izbirni filter ponudnika: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (kanonični ID-ji, ločeni z vejicami, izključitev = vseh ponudnikov).

Varovalo za regresijo: `tests/unit/cross-key-model-cooldown.test.ts`.

**Država:** potekajo blokade** v pomnilniku** (za vsak proces `Map` od `ModelLockoutEntry`, ki ga je zaklenil `provider:connectionId:model`, zaklepanje natančnega obsega z `provider:connectionId:exact:model`), niso vztrajali v DB — izgubljeni so ob ponovnem zagonu. _Nastavitve_ se ohranijo; aktivno _stanje_ zaklepanja je kratkotrajno.

---

## 4. Nadzor sočasnosti deleža kvote (v3.8.36)

Naročniški računi (GLM, MiniMax itd.) pogosto sprejmejo samo ~ 1–3 sočasne zahteve; prekoračitev tega sproži 429s in ohladitve. To je akutno pod** kvotni delež** (`qtSd/…`) kombinacije, kjer si več ključev API deli en zgornji račun. Trije sloji preprečujejo poplavo skupnega računa.

### Omejitev sočasnosti na povezavo (`max_concurrent`)

Vsaka povezava ponudnika lahko deklarira zgornjo mejo `max_concurrent` (`provider_connections.max_concurrent`, nastavljeno v načinu povezave / API / DB). Pustite prazno, če ni omejitev. To je edini gumb, ki poganja serializacijsko plast pod —, ki jo nastavite na dejansko sočasnost računa (npr. GLM ~ 1, MiniMax ~ 2).

V kombinaciji z urejeno strategijo je tarča, katere vse povezave so na vrhuncu, prepuščena, medtem ko lahko druga tarča ustreže zahtevi. Ko korak ne imenuje nobene povezave, ponudnikova strategija računa izbere med povezavami, ki še imajo režo. Če nihče ne more ali če ima kombinacija en sam cilj, korak, ki ne imenuje nobene povezave, čaka na režo. Korak, ki poimenuje svojo povezavo ali se strategija razširi v en cilj na povezavo, ne čaka, razen če ima njegov ponudnik lastno čakalno vrsto računa: ko je vsak korak na ta način preskočen, je odgovor `429 concurrency_limited`. Z `queueDepth` nad `0` na kombinaciji obe vrsti korakov čakata do `queueTimeoutMs` za režo, preden se kombinacija premakne naprej.

### Omejitve sočasnosti na model (`modelConcurrency`)

Povezava lahko dodatno deklarira natančne zgornje meje sočasnosti na model znotraj svojega zemljevida `rateLimitOverrides` :

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Nastavite ga v načinu povezave (** Omejitev stopnje preglasi → omejitve sočasnosti na model** , en `model=cap` na vrstico) ali prek `PATCH /api/providers/[id]` z isto obliko JSON. Ključna semantika:

- **Za celotno povezavo v primerjavi z modelom:** `maxConcurrent` ostaja skupna zgornja meja za celotno povezavo. Ko velja oboje, se oba vratca pridobita atomsko v istih sestavljenih vratih (`global → provider → account → model`); učinkovito vedenje je strožja veljavna meja.
- **Natančno ujemanje modela in ključa:** ključ je niz modela, ki se posreduje izvajalcu po razrešitvi usmerjanja — običajno goli ID modela navzgor (`glm-5`), ne vzdevek `provider/model` na strani odjemalca (`zai/glm-5` se ne ujema `glm-5`). Vrednosti so zgornje meje sočasnih zahtev pozitivnih celih števil.
- **Lokalno čakanje v čakalni vrsti, brez odkritja:** odvečne zahteve lokalno v čakalno vrsto z obstoječo semantiko queue/timeout (tipkane napake pri sprejemu `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` ). OmniRoute ne odkrije ali sklepa navzgornjo politiko — uveljavlja natančne zgornje meje, ki jih je konfiguriral operater. Nasičena vrata modela nikoli ne onemogočijo ponudnika in nikoli ne ustvarijo trajne blokade modela; obnašanje 429/cooldown/fallback navzgor ostaja povratna zapora napake.
- **Obseg na povezavo, na proces:** caps so na povezavo baze podatkov in se hranijo v pomnilniku, tako da dve povezavi, ki ponovno uporabljata isti ključ API navzgor, nista usklajeni med seboj.
- **Nekonfigurirano pomeni nespremenjeno:** izpustitev zemljevida (ali pustite polje nadzorne plošče prazno) ne doda vrat modela. Primer konfiguracije brez uveljavljanja univerzalne omejitve ponudnika:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Dnevna omejitev zahtev na povezavo (`rpd`)

`rateLimitOverrides.rpd` omejuje, koliko zahtevkov za klepet pošlje povezava na dan. Nastavite ga v načinu povezave (** Omejitev stopnje preglasi → RPD** ) ali prek API; `0` ali prazno polje pomeni brez zgornje meje:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Ponastavi:** `rolling` (privzeto) šteje zadnjih 24 ur; `fixed` začne nov dan pri `rpdResetTime` (UTC, privzeto `00:00`).
- **Okno:** `rpdWindowHours` (1–24, privzeto 24) skrajša obdobje, ki ga pokriva zgornja meja. Kotaljenje šteje toliko ur nazaj. Fixed šteje okna te dolžine od `rpdResetTime` in se začne vsak dan znova: `5` od `00:00` se ponastavi ob 05, 10, 15, 20 in 00 h.
- **Kaj šteje:** vsak poskus klepeta predan ponudniku, vključno z neuspelimi poskusi in preizkusi modela nadzorne plošče. Zahteva, ki jo lokalna čakalna vrsta zavrne, vrne svojo režo.
- **Na kapici:** povezava dobi `rate_limited_until` = svojo naslednjo ponastavitev in zahteva gre na drug račun ali kombinirani cilj. Če ne ostane nič, odjemalec prejme napako omejitve hitrosti. To je lokalna zavrnitev: brez okvare odklopnika, brez zaklepanja modela.
- **Menjava kapice** dvigne premor, ki ga je stari napisal, in obdrži štetje. Daljše ohlajanje, ki ga nastavi ponudnik, se nikoli ne skrajša ali odpravi.
- **Ponovni zagon:** štetja so shranjena v `key_value` (imenski prostor `rpdCounters`), zapisana v 15 sekundah in ob zaustavitvi.

### Serializacija zahteve za delež kvote

Ko pošiljanje deleža kvote cilja na povezavo, ki izjavi pozitivno `max_concurrent`, sočasne zahteve za to** račun** so serializirane prek semaforja na povezavo (ključ `qsconn:<connectionId>`): presežne zahteve** čakati v čakalni vrsti** namesto da bi poplavil račun. Je** neuspešno odprt** — nasičena čakalna vrsta ali časovna omejitev se nadaljuje brez reže, namesto da bi kadarkoli zavrnila zahtevo, ki jo je mogoče poslati. Vklopi** Nastavitve → Odpornost → Sočasnost deleža kvote na povezavo** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, privzeto vklopljeno). Brez pokrovčka `max_concurrent` je vedenje nespremenjeno.

> Usmerjevalna vrata s skupnim deležem kvote (`selectQuotaShareTarget`, DRR + P2C) so sama odprta ob napakah in samo _deprioritizira_ povezavo at-cap — s skupino enojne povezave, ki je ni mogoče težko omejiti, zato je ta semafor tisti, ki dejansko vsebuje poplavo.

### Kombinirani ponovni poskus z upoštevanjem ohlajanja

Za vsako kombinirano strategijo, razen krožnega dela, fuzije in cevovoda (ko je omogočeno), zahteva, ki bi kristalizirala 429 za prehodno ohlajanje SHORT počaka in ponovno odpošlje, namesto da vrne 429 — To zajema okna TPM/RPM razreda Gemini (~ 60-ih ponovni poskus) v kombinacijah z več modeli, npr. oba cilja 2-modela kombinacija dosega omejitev stopnje na model. Omejeno z `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) v** Nastavitve → Odpornost** ; `COMBO_COOLDOWN_WAIT_*` env vars nastavi privzete vrednosti, dokler ni tam shranjena vrednost. Nikoli ne čaka na razloge `quota_exhausted` (zaklenjeno do polnoči) ali auth/not-found. Če je `comboTimeoutMs` nastavljen, se čakanje, ki se ne more končati pred tem rokom, ne začne (#18998): kombinacija odgovori takoj s svojim odzivom terminala namesto z `COMBO_TIMEOUT` 504.

Tarča, ki ji je zmanjkalo zaklepa, medtem ko je počasnejša tarča še vedno zavračala, je že prosta, tako da kombinacija takoj začne dodatno rundo, namesto da bi čakala na počasnejšo. Dodatni krog se ne šteje za `maxAttempts`, vendar njegovi klici štejejo za `maxGlobalAttempts`. Če ne uspe, je naslednje čakanje na cilje, ki so bili ob začetku še zaklenjeni, in to čakanje šteje. Dodatnega kroga ni, če čakanje ni dovoljeno ali ko `comboTimeoutMs` pusti manj časa, kot je vzel zadnji krog.

Round-robin še vedno uporablja to čakanje na obračanje izvornega Codexa, pripetega na eno povezavo.

Kombinacija se lahko odjavi z `config.comboCooldownWaitEnabled: false`. Samo dobesedni `false` onemogoči ta skupna kombinirana čakanja (ohlajanje po odpremi in čakanja circuit-open/model-lock pred odpremo) in njihovo podaljšanje časovne omejitve proračuna čakanja-spodnjega praga. Manjka ali `true` ohranja globalni pravilnik; `true` ne more omogočiti globalno onemogočenega čakanja. Eksplicitni `targetTimeoutMs` še vedno zmaga. Ta zavrnitev ne spremeni ločenega čakanja pred odpošiljanjem native-Codex.

Ista vrata pokrivajo primer pred odpošiljanjem (#16319): ko je vsak cilj kombinacije preskočen pred kakršnim koli poskusom, ker je njegov model v kratki prehodni blokadi, pot brez poskusa čaka na zaklepanje pod istimi zgornjimi mejami in ponovno odpošlje, namesto da odgovori na `503 ALL_TARGETS_SKIPPED` brez namigov. Ko čakanje ni dovoljeno (zgornja meja, poskus ali proračun je izčrpan ali je funkcija izklopljena), se odziv terminala nadgradi na `429 rate_limit_error` ki prenaša `retry_after` / `reset_at` od najzgodnejšega poteka prehodnega zaklepanja; kvota, avtorizacija in zaklepanje ni najdeno ohranjajo 503 brez namigov.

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

## 5. Nadzor sprejema v čakalno vrsto zahtev (v3.8.49 · težava #6593)

**Področje**: lokalna čakalna vrsta za omejevanje hitrosti na ravni ponudnik+povezava (`open-sse/services/rateLimitManager.ts`,
ki temelji na knjižnici Bottleneck), ena plast pod zgoraj opisanimi tremi mehanizmi.

**`maxWaitMs` omejuje čakanje v vrsti; `executionMaxWaitMs` omejuje izvajanje.**
Obe vrednosti sta namenoma ločeni in nobena ne vpliva na drugo.

`resilienceSettings.requestQueue.maxWaitMs` je **proračun čakanja v vrsti**:
zajema čakanje na prosto mesto pri ponudniku in nato zadrževanje v stanju QUEUED, njegov časovnik pa se
izbriše v trenutku, ko naloga zapusti stanje QUEUED in se začne izvajati
(`rateLimitManager.ts`, `wrappedFn`). Zahteva, ki ga preseže, nikoli ne doseže
zgornjega toka. Privzeta vrednost je 30000 ms, ki jo zagotavlja `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS`
v `src/lib/resilience/settings.ts` in jo potrjuje
`tests/unit/ratelimit-admission-control-6593.test.ts`, tako da sprememba te vrednosti povzroči,
da ta test pokaže rdeče, namesto da bi ta odstavek tiho zastarel.

`resilienceSettings.requestQueue.executionMaxWaitMs` je tisto, kar Bottleneck
prejme kot `expiration` naloge, katere časovnik se zažene šele po odpremi. Je
rezervna zaščita za izvajalce brez lastne časovne omejitve zgornjega toka, in se
dvigne na izvajalčevo lastno časovno omejitev začetka pridobivanja (fetch), kadar je ta daljša,
tako da ne more prekiniti zdravega odziva v teku. Privzeto 600000 ms (10 min).

Usmerjanje proračuna vrste v `expiration` je bilo tisto, kar je nekoč ubijalo
neinkrementalne prehode sredi pošiljanja — ti legitimno delujejo minute pred prvimi bajti —
in je razlog, zakaj se potek izvajanja prikaže kot `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504), medtem ko proračun vrste nosi
kodo časovne omejitve vrste. Katero koli od obeh lahko preglasite prek `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (okolje) ali nadzorne plošče
(**Nastavitve → Odpornost**). Obe vrednosti sta pri normalizaciji prirezani na 1 ms–24 h.

**Prednostni vrstni red za obe:** okoljska spremenljivka zagotavlja le _privzeto vrednost_.
Vrednost, trajno shranjena v `resilienceSettings.requestQueue` (nadzorna plošča / popravek API,
shranjena v `key_value`), ima prednost pred njo, vrednost za posamezno povezavo
`rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` pa ima prednost pred to. Nastavitev
okoljske spremenljivke na namestitvi, ki že ima shranjeno vrednost, zato
ne spremeni ničesar — namesto tega počistite ali posodobite shranjeno nastavitev.

Zadrževanje v vrsti omejuje `maxWaitMs`; spodaj opisani `maxQueueDepth` omejuje, koliko
klicateljev je lahko hkrati v čakalni vrsti.

**Ponovni poskusi, določeni v telesu odgovora: tempiranje ali zaklep.** Telo odgovora 429 lahko
samo navede želeni čas čakanja
(Gemini `RetryInfo.retryDelay`, besedilo "retry after Ns"), ki ga
prebere `updateFromResponseBody`. Čakanje, ki se umešča v `maxWaitMs` povezave,
je tempiranje: omejevalnik za toliko časa izprazni svoj rezervoar, čakajoči klici
pa se odpremijo, ko se ta ponovno napolni. Čakanja, daljšega od `maxWaitMs`, vrsta
ne more prečakati — Gemini na izčrpano dnevno kvoto odgovori z
`retryDelay: "86399s"`. Posredovani `Retry-After` na ponovno sestavljenem odgovoru 429 (#16528)
že povzroči, da rezervni mehanizem zaklene model za to časovno okno, toda če bi omejevalnik
zaustavili še zaradi tega, bi to vseeno zavleklo vsak klic, ki ključ doseže prezgodaj
(na primer po ponastavitvi odpornosti), za celoten `maxWaitMs`. Ko tako čakanje prihaja iz tipiziranega Googlovega podatka `RetryInfo`
(izvora `google_rpc_retry_info`) in je omejevalnik ključa že vezan na
model (glej `getLimiterKey`), se 429 namesto tega spremeni v zaklep
modela na tej povezavi (`lockModelForLongBodyRetry` v
`open-sse/services/rateLimitManager/bodyRetryPause.ts`, omejeno na 24 h), omejevalnik pa
ostane nezaustavljen. Izbira računa ta zaklep preskoči prek
`isModelLocked()`, prav tako pa kombinirana kontrolna točka pred odpremo za cilje, pripete na
povezavo. Pri antigravity, katerega omejevalnik deluje na družino kvot, zaklep velja
za točno določen model, tako kot njegove druge kvotne ključavnice. Ime, ki ga je odjemalec
zahteval, je zaklenjeno tudi takrat, ko ga vzdevek razreši v tisti model, ker ti pregledi
uporabljajo zahtevano ime; zaklenjeno je točno (`lockExactModel`), tako da vzdevek, ki
prečka družino kvot antigravity ali obseg codex, nikoli ne zaklene svojega.
Namig v prostem besedilu, netipiziran `retryDelay` ali
omejevalnik, ki ga deli celotna povezava, ohranja zaustavitev. Ko se omejevalnik, ki ga je
pot 429 pravkar ponovno zgradila, vseeno zaustavi, se klicatelj, čigar preostali čas v vrsti poteče
pred koncem zaustavitve, takoj zavrne s kodo časovne omejitve vrste
(`checkLimiterPause`), namesto da bi ta čas izčakal; zabeleženi konec je
zasidran pred izgradnjo omejevalnika, tam, kjer Bottleneck zažene svojo uro osveževanja,
in vsaka poznejša sprememba rezervoarja ga pozabi. Pokrivata ga testa
`tests/unit/rate-limit-long-body-retry-lockout.test.ts` in
`tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — izbirna zgornja meja sprejema (novo).** `resilienceSettings.requestQueue.maxQueueDepth`
omejuje, koliko zahtev je lahko hkrati v čakalni vrsti (še ne odposlanih) za enega
ponudnika+povezavo. Ko vrsta že vsebuje `maxQueueDepth`
zahtev, se nova zahteva hitro zavrne s tipizirano napako
`code: "RATE_LIMIT_QUEUE_FULL"` **preden** sploh doseže `limiter.schedule()`
— zavrnitev je torej poceni in se zgodi pred kakršnim koli nadaljnjim delom
stiskanja pozivov / prevajanja za to zahtevo. Privzeta vrednost `0` =
onemogočeno, kar ohranja obstoječe vedenje neomejene vrste; dovoljen obseg 0–100000.
Preglasite jo lahko prek `RATE_LIMIT_MAX_QUEUE_DEPTH` (okolje) ali
`resilienceSettings.requestQueue.maxQueueDepth` (nadzorna plošča/popravek API).

Sam pregled sprejema je čista funkcija
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), zato
ga je mogoče enotsko testirati brez pravega omejevalnika Bottleneck.

> RFC, ki je odprl #6593, je predlagal tudi zastavico
> `bypassCompressionOnRateLimit`. Cevovod `open-sse/services/compression/`
> v tem repozitoriju je stiskanje poziva/konteksta na odhodni zahtevi LLM
> (`chatCore.ts`, okoli bloka
> `resolveCompressionSettings`/`selectCompressionStrategy`), ne stiskanje
> HTTP-odzivov na sintetiziranih telesih 429 — za dobesedno zastavico
> zaobitja ni ustrezne poti kode. Ta korak stiskanja poziva se trenutno
> izvaja tudi _pred_ `withRateLimit()` v cevovodu zahteve, zato je
> prerazporeditev, ki bi ta korak ob zavrnitvi zaradi polne vrste
> preskočila, ločena in večja sprememba od obsega te težave; namerno
> **ni** bila implementirana tukaj in ostaja kot nadaljnja naloga, če se
> izkaže, da je prihranek CPU vreden tveganja prerazporeditve.

### Varnostna mreža samodejnega omogočanja omejevanja hitrosti in zaščita povezav (`rateLimitProtection`)

**Varnostna mreža samodejnega omogočanja** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, privzeto `true`):
OmniRoute privzeto samodejno omogoči zaščito vrste omejevanja hitrosti za vse aktivne povezave ponudnikov z API-ključi (`getProviderCategory(provider) === "apikey"`). To zagotavlja, da se dohodne zahteve do na hitrost občutljivih API-ključev virov uvrščajo v vrsto in dušijo prek Bottleneck, namesto da bi izbruhnile v napake 429 pri virih. Varnostno mrežo je mogoče preglasiti z okoljsko spremenljivko `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` onemogoči, `true`/`1`/`on` vsili vklop), ki ima prednost pred shranjeno nastavitvijo nadzorne plošče (**Nastavitve → Odpornost** / `PATCH /api/resilience`).

**Semantika `rateLimitProtection` za posamezno povezavo:**
Zaščita omejevanja hitrosti za posamezno povezavo se spremlja prek logičnega polja `rateLimitProtection` na povezavah ponudnikov (shranjenega kot `rate_limit_protection` v SQLite):

- **Izrecno vklopljeno (`rateLimitProtection === true`)**: zaščita omejevanja hitrosti je za to povezavo izrecno omogočena, ne glede na kategorijo ponudnika ali na to, ali je varnostna mreža samodejnega omogočanja vklopljena.
- **Izrecno izklopljeno (`rateLimitProtection === false`)**: onemogoči izrecno zaščito, vendar aktivne povezave z API-ključem **ne** izključi iz globalne varnostne mreže samodejnega omogočanja. V `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`) sta `false` in `undefined` enakovredni: le `rateLimitProtection === true` se obravnava kot izrecna preglasitev. Če je `rateLimitProtection` `false` (ali ni nastavljena), aktivna povezava z API-ključem še vedno ustreza pogoju samodejnega omogočanja in ostane zaščitena z omejevanjem hitrosti.
- **Ni možnosti izjeme za posamezno povezavo**: operater trenutno ne more izraziti »ta ena aktivna povezava z API-ključem mora delovati brez zaščite vrste omejevanja hitrosti«, obenem pa ohraniti samodejno omogočanje aktivno za ostale. Za popolno delovanje povezav z API-ključi brez vrst omejevanja hitrosti je treba varnostno mrežo izklopiti globalno (`RATE_LIMIT_AUTO_ENABLE=false` ali `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Podprte poti pisanja:**

- **`POST /api/rate-limits`**: podprta administrativna pot pisanja za preklop `rateLimitProtection` za povezavo (`{ connectionId: string, enabled: boolean }`). Klic z `enabled: true` vklopi izrecno zaščito; klic z `enabled: false` odstrani izrecno zaščito (čeprav aktivne povezave z API-ključi ostanejo pokrite pod globalno varnostno mrežo, če je samodejno omogočanje vklopljeno).
- **`PUT /api/providers/[id]`**: namenoma **ne** sprejema ali preklaplja `rateLimitProtection` (#11278). Posodabljanje metapodatkov povezave ponudnika prek `PUT /api/providers/[id]` nikoli ne spremeni shranjenega stanja zaščite omejevanja hitrosti.

---

## 6. Varuh pretoka počasnega toka (#9709)

Izbirna zaščita `resilienceSettings.streamRecovery.throughputWatchdog` zazna navzgornji tok, ki še vedno pošilja kose, vendar proizvaja izhod pomočnika pod konfigurirano hitrostjo uporabnega izhoda. Namerno se razlikuje od časovne omejitve nedejavnosti: srčni utripi in metapodatki ne ponastavijo nobenega časovnika in se ne štejejo kot napredek. Prav tako se razlikuje od roka zahtevnega poskusa (#9153), ki ostaja absolutna varnostna zgornja meja ne glede na kakovost izpisa.

Watchdog potrebuje obdobje ogrevanja, ki mu sledi celotno premikajoče se okno, preden se lahko prekine. Šteje delte besedila iz zaključkov klepeta in odzivov izhodnih dogodkov API (konzervativni bajtni posrednik UTF-8 ), ignorira dogodke samo za uporabo in prazne dogodke ter začasno prekine presojo, medtem ko potekajo dogodki klica orodja ali sklepanja. Privzeto je onemogočen in ga je mogoče omogočiti z `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (ta vrednost env samo zasede privzeti — shranjena logična vrednost `resilienceSettings.streamRecovery.throughputWatchdog.enabled` zmaga; glejte opombo o prednosti env-vs-dashboard na vrhu tega vodnika); okno, ogrevanje, najmanjša stopnja in najmanjši merljivi rezultat so omejeni s plastjo normalizacije nastavitev odpornosti.

Ko je omogočeno, se prekinitev nadzornega psa uporabi samo za aktivni poskus navzgor. Pred kakršnimi koli odjemalcem vidnimi bajti lahko obstoječa pot zgodnje obnovitve istega računa znova odpre poskus. Po potrditvi se tok nikoli ne predvaja na slepo; samo obstoječa pogodba o varnem srednjem toku lahko prišije pripono. Finalizacija ostaja enkratna, zato se obračunavanje uporabe in izdaja semaforja ne podvajata.

---

## 7. Ponovna navedba stanja navzgor (napačno navedene napake kvote)

**Področje uporabe:** en zgornji prehod, ki poroča o začasni izčrpanosti kvote z napačnim statusom HTTP.

**Namen:** popravi zavajajočo klasifikacijo statusa BEFORE, tako da uporabniki na nižji stopnji (nadomestni mehanizem, kombinirano združevanje, odziv, obrnjen k odjemalcem) vidijo resnično naravo napake, ki jo je mogoče ponovno poskusiti.

Nekateri prehodi signalizirajo izčrpanost kvote TEMPORARY s statusom HTTP, ki ga ni mogoče ponovno poskusiti. `agentrouter.org` vrne `403` (včasih `400`) s kitajskim telesom (`用户额度不足` / `额度不足`) namesto standardnega `429`. Odjemalci, kot je koda Claude obravnavajo `403` kot trajnega in prekinejo sejo, brez popravka pa bi ga nadomestni mehanizem razvrstil kot `AUTH_ERROR` namesto kot dogodek kvote.

**Izvedba:**

- Ujemanje registra + : `open-sse/config/upstreamStatusRestatement.ts` — seznam pravil za posameznega ponudnika (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), ujemanje prek `applyStatusRestatement()`.
- Klicno mesto: blok `providerFailure:` v `open-sse/handlers/chatCore.ts` (okoli vrstice 3654), takoj zatem, ko `parseUpstreamError()` razčleni navzgornji odziv z napako HTTP status (`!providerResponse.ok`), in preden se zažene kakršna koli klasifikacija, tako da vsak nadaljnji porabnik vidi popravljeno stanje. Napake, vdelane v tok `200` SSE sledijo ločeni, poznejši poti razčlenjevanja toka in so** ne** danes pokriva ta kavelj — znana omejitev, ki še ni potrebna za napačno stanje agentrouterja (ki se pojavi kot napaka HTTP status).
- Upravičenost do ponovnega poskusa: `429` je v `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`), zato prenovljena napaka nosi pravo okno za ponovni poskus, namesto da bi se prikazala kot mrtev `403`.
- Sintetični `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) je samo tisto, kar pove prenovljeni odgovor** stranka** ; ni samo interno cooldown/lockout trajanje povezave —, ki ga ločeno ureja kateri koli mehanizem, ki dejansko obravnava ponovno izraženo napako (stopnjajoči povratek ohlajanja povezave, §2, osnovni `3s` za ponudnike ključev API; ali zaklepanje modela, §3, za ponudnike kvote na model, kot je agentrouter). Usmerjevalnik lahko postane primeren za interni ponovni poskus prej kot okno 60-ih, ki ga oglašuje odjemalcu — namerno višino, ne napako.

Trajne napake (agentrouterjev `无权访问模型` — nima dostopa do tega modela) so NEVER preoblikovane: `excludeMarkers` vloži veto na pravilo, tudi ko je `textMarkers` zadet, tako da napaka ohrani svoje prvotno stanje in nič več ne poskuša znova. Pravilo za klasifikacijo ujemajočega se ponudnika (`agentrouter-model-access-denied` v `open-sse/config/providerErrorRules.ts`: `reason: "auth_error"`, `scope: "model"`, `6h` deklarirano osnovno ohlajanje) se posvetuje z `checkFallbackError` (`open-sse/services/accountFallback.ts`) _pred_ generično kategorijo apikey `FORBIDDEN` zgodnje vračanje, omejeno na `honorsRuleLockScope(provider)` (#10334 — trenutno izključno agentrouter prek seznama dovoljenih `HONORS_RULE_LOCK_SCOPE_PROVIDERS` v `providerErrorRules.ts`). Pravilo deklarirano 6-urno ohlajanje teče skozi kot `fallbackResult.baseCooldownMs`, vendar še vedno napaja že obstoječo pot zaklepanja na kvoto modela (`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`, nespremenjeno z #10334 razen vira ohlajanja): omejeno je na operaterjevo `mlSettings.maxCooldownMs` (privzeto `1_800_000ms` / 30 min), kot vsak drug model zaklepanja, in _trajni razlog za zaklepanje_ ostane že obstoječi trdo kodirani `"forbidden"`, ne `"auth_error"` — pravila, od konca do konca se spoštuje samo trajanje ohlajanja, ne pa niz razloga. Sama povezava ostane aktivna; sorodni modeli na isti povezavi niso prizadeti.

Napake preračunane kvote (`额度不足`) dosežejo pravilo ponudnika v produkciji (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope: "connection"`, ni deklariranega lastnega ohlajanja — velja privzeta pomanjšana rezerva sloja vztrajnosti). Od #10334, `scope` na `ProviderErrorRuleMatch` IS porabi od konca do konca, vendar** samo** za ponudnike na seznamu dovoljenih `HONORS_RULE_LOCK_SCOPE_PROVIDERS` (`providerErrorRules.ts` — danes samo `"agentrouter"`, dostopen prek `honorsRuleLockScope()`). Za vse druge ponudnike `scope` ostaja informativen, tako kot prej #10334. `checkFallbackError` prikaže obseg ujemajočega se pravila kot `fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()` (`src/sse/services/auth.ts`) je skupna zaščita, ki potrjuje, da je `ruleScope` resnično varen za spoštovanje kot signal za celotno povezavo, ki se sam obnavlja (obseg `"connection"`, razlog `quota_exhausted`, nikoli `permanent`, nikoli `creditsExhausted` — obramba pred prihodnjim pravilom, ki združuje obseg `"connection"` s trajnim stanjem računa). Dva potrošnika ga imenujeta:

- **Vztrajnost** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): namesto da bi padli v passthrough-provider** na model** zaklenjena veja (agentrouter je `passthroughModels: true` → `hasPerModelQuota()` vrne `true`), uporablja** začasno ohlajanje povezave** — `testStatus: "unavailable"` + `rateLimitedUntil`, nikoli stanje terminala (`credits_exhausted`/`banned`/`expired`) —, tako da se povezava sama obnovi, ko poteče ohlajanje, namesto da bi bila potrebna ročna ponastavitev poverilnice. Preskočeno za povezave z `disableCooling: true` (#2997): to onemogočanje prav tako preskoči zaklepanje posameznega modela, tako da povezava ostane usmerjevalna (glejte »Izključitev hlajenja na posamezno povezavo« spodaj).
- **Kombinirano usmerjanje z isto zahtevo** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): isto varovalo označuje povezavo v nabor `exhaustedConnections` v pomnilniku, s ključem `${provider}:${connectionId}`. To samo preskoči preostali cilj SAME-REQUEST, ki _sam že nosi točno ta `connectionId`_ na lastnem ciljnem objektu (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` pred iskanjem `exhaustedConnections` ) — navadna kombinacija seznama modelov, kjer sorodniški cilji nimajo lastnega pripetega `connectionId` in je eden razrešen samo na pošiljanje iz glave `X-OmniRoute-Selected-Connection-Id` odgovora, nikoli ne zadene tega ključa tekma. V tem običajnem primeru je resnična zaščita pred tem, da preostali del ponovno uporabi pravkar izčrpani račun, NOT ta nabor — to je zgornja plast vztrajnosti ( `rateLimitedUntil` povezave je zdaj v prihodnosti) v kombinaciji s tem istim varovalom, ki zavira `transientRateLimitedProviders` za napako (glejte »Dvostopenjska zasnova« in komentar kode na veji `isAgentrouterConnectionQuotaScope` v `targetExhaustion.ts`): ko ta nabor ostane neoznačen, je `combo.ts` `allowRateLimitedConnection` force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) se NOT vključi za ponudnikove preostale noge, tako da je `rateLimitedUntil` filter izbire poverilnic (`src/sse/services/auth.ts:1238`) upoštevan normalno in preostala noga bodisi izbere drugo, še vedno primerno povezavo agentrouter ali pa ne uspe brez razpoložljivih poverilnic — ne sili nazaj na povezavo, ki jo je ta veja pravkar ohladila.

### Dvostopenjska zasnova: ponovna navedba statusa, nato razvrstitev

Ponovna navedba statusa (`upstreamStatusRestatement.ts`) in pravila za razvrščanje ponudnikov (`open-sse/config/providerErrorRules.ts`, `providerRuleRegistry`) sta ločena registra, ki vpisujeta ID ponudnika in označevalce besedila, vendar se izvajata na različnih mestih in služita različnim namenom: ponovna navedba zgodaj prepiše status HTTP v `chatCore.ts`; klasifikacijska pravila izberejo nadomestni `reason` in zaklenejo `scope` (`model` / `provider` / `connection`) znotraj `checkFallbackError()` (`open-sse/services/accountFallback.ts`).

Klasifikacijska pravila vidijo samo celotno napako** besedilo** (potrebno za ujemanje z oznakami telesa, kot je `额度不足`) za ponudnike, navedene na seznamu dovoljenih `FULL_TEXT_RULE_PROVIDERS` v `providerErrorRules.ts` — trenutno samo `"agentrouter"`. Za vsakega drugega** vgrajeni katalog** ponudnik `checkFallbackError` preda `getProviderErrorRuleMatch` samo strukturirano napako (`{code, type}`), kar je dovolj za pravila header/status/code-based, vendar je slepo za oznake telesa besedila. Pomočnik `resolveRuleMatchBody()` izvede to izbiro: celotno besedilo napake za ponudnike na seznamu dovoljenih, sicer strukturirana napaka. Dodajanje a** vgrajena** ponudnik do `FULL_TEXT_RULE_PROVIDERS` je eksplicitna privolitev za vsakega ponudnika — obstaja tako, da privzeta pot za vsakega ponudnika, ki ni na seznamu, ostane nespremenjena bajt za bajtom.

`scope` pravila (`model` / `provider` / `connection`) je ločena možnost privolitve od `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` jo prikaže le kot `fallbackResult.ruleScope`, potrošniki na nižji stopnji pa jo spoštujejo le kot kar koli drugega kot informacijsko oznako za ponudnike na seznamu dovoljenih `HONORS_RULE_LOCK_SCOPE_PROVIDERS` v isti datoteki (zaporno prek `honorsRuleLockScope()` — danes samo `"agentrouter"`). Glejte zgoraj »Ponovljene napake kvote« za informacije o tem, kaj ujemanje `scope: "connection"` dejansko naredi, ko je ponudnik na tem seznamu dovoljenih.

**#11104 — pravila, ki jih deklarira operater, obidejo oba seznama dovoljenih.** Operater lahko deklarira pravilo za posameznega ponudnika med izvajanjem prek `settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`), ne da bi urejal to datoteko. Zagotavljanje pravila operaterja za seznami dovoljenih `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` —, namenjeno zaščiti** privzeto** vedenje vgrajenih kataloških pravil — bi povzročilo, da bi bil mehanizem nastavitev inerten za vse ponudnike, razen za tiste, ki so tam že navedeni, saj je deklaracija pravila že operaterjeva izrecna privolitev. `resolveRuleMatchBody()` in `honorsRuleLockScope()` oba najprej preverita `hasOperatorRuleForProvider()` : ponudnik s pravilom operaterja dobi neobdelano besedilo napake in upošteva svoj deklarirani `scope`, ne glede na to, ali se pojavi tudi na enem od seznamov dovoljenih.

**Pravila, ki jih določi operater** (`OperatorProviderErrorRule`): vsako pravilo ima izbirni `status` in izbirni `match` (navadni podniz besedila napake, ki ne razlikuje med velikimi in malimi črkami, nikoli RegExp, zato ne more povzročiti ReDoS) in mora nastaviti vsaj enega od obeh. Ko sta oba nastavljena, sta AND-ed; izpuščeno polje se ujema s čimer koli, tako da se `{match: "insufficient_quota"}` ujema s katerim koli statusom, ki nosi to kodo. Zmaga prvo ujemajoče se pravilo. `cooldownMs` sprejema do 30 dni; skupno največ 50 pravil.

**Vseprivzete nastavitve** (`settings.providerErrorDefaults`, opt-in, nastavljeno prek `setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}` z `cooldownMs` od 1 minute do 30 dni. Privzeta vrednost velja le, če se ne ujema nobeno pravilo operaterja ali pravilo vgrajenega kataloga in samo za napake 402, 403, 408, 429 in 5xx. Napake v obliki zahteve (400, 404, 409, 413, 422) in goli 401 ohranijo lastno obravnavo. Če ni eksplicitnega `reason`, razlog izvira iz statusa, enako kot `classifyError`. Razglasitev privzetega šteje kot pravilo operaterja za `hasOperatorRuleForProvider()`, zato je njegov `scope` (privzeti `"connection"`) upoštevan. Učinkovito ohlajanje privzete nastavitve je daljše od njenega `cooldownMs` in ponudnikovega lastnega namiga za ponovni poskus (`Retry-After`, `x-ratelimit-reset` ali namig za ponastavitev v telesu, isti namig, ki ga motor upošteva, ko je vklopljena nastavitev za ohlajanje povezave »uporabi namige za ponovni poskus navzgor«), tako da lahko privzetek raztegne kratek namig navzgor, vendar nikoli ne skrajša prave ponastavitve. Eksplicitno pravilo operaterja ohranja svoj natančen `cooldownMs`. Niti pravilo niti privzetek ne zaobide varoval za ohlajanje povezave v `markAccountUnavailable`: aktivno, daljše ohlajanje se nikoli ne skrajša in stanje terminala se nikoli ne prepiše. Vgrajeni detektorji besedila, ki se izvajajo prej v `checkFallbackError` (krediti porabljeni, dnevna kvota, račun deaktiviran), imajo še vedno prednost za lastne fraze.

**Znana vrzel — `providerRuleRegistry` se nikoli ne upošteva za HTTP 400.** `checkFallbackError`-jeva veja `BAD_REQUEST` razvrsti status 400 v celoti prek lastnih nizov vzorcev (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS` itd. v `accountFallback.ts`) in se vrne, preden je dosežena veja `configuredRule`/`getProviderErrorRuleMatch` nad njo. Vgrajeno pravilo kataloga (ali pravilo operaterja) z `status: 400` je sintaktično veljavno, vendar se ne bo nikoli sprožilo. Nobeno obstoječe pravilo danes ne cilja na 400, zato — ne vpliva na nič v produkciji, vendar se mora prihodnje pravilo 400 najprej dotakniti te veje, kar je večja sprememba kot dodajanje pravila (preklasificira 400 za vsakega ponudnika, ki se že zanaša na vedenje niza vzorcev) in je izven obsega za dodajanje pravil enega ponudnika.

### Dodajanje novega prehoda za napačno navajanje kvot

1. Registrirajte eno polje pravil v `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`). Naj bo `textMarkers` specifičen za ponudnika; nikoli ne uporabite generičnih angleških besednih zvez, ki so v nasprotju z `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Izbirno registrirajte klasifikacijska pravila v `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`), da izberete pravi obseg zaklepanja (`connection` za kvoto za celoten račun, `model` za napake na model). Ta korak začne veljati samo v produkciji za ponudnike, katerih pravila potrebujejo celotno besedilo napake (označevalci telesa): dodajte ID ponudnika v `FULL_TEXT_RULE_PROVIDERS` v isti datoteki — sicer `checkFallbackError` pravilom preda le strukturirano napako `{code, type}` in pravilo besedila telesa se ne bo nikoli ujemalo s prometom v živo. Pravila, ki se ujemajo izključno z `status`/`headers` (kot so Opencode ali Minimax), ne potrebujejo te izbire. Ločeno, če pravilo deklarira `scope: "connection"` in je namen dejansko ohlajanje celotne povezave in kombinirani preskok iste zahteve (ne le informativna oznaka), dodajte ID ponudnika v `HONORS_RULE_LOCK_SCOPE_PROVIDERS` v isti datoteki — to je tisto, kar zavira porabo `isAgentrouterConnectionQuotaScope()` -style v `markAccountUnavailable()` (`src/sse/services/auth.ts`) in `applyComboTargetExhaustion()` (`open-sse/services/combo/targetExhaustion.ts`); brez njega `scope` še vedno teče skozi `fallbackResult.ruleScope`, vendar nanj nič ne deluje.
3. Dodajte teste enote, ki zrcalijo `tests/unit/upstream-status-restatement.test.ts` in `tests/unit/agentrouter-error-rules.test.ts` (vključno z zaščitami not-permanent/not-creditsExhausted in —, če ponudnik potrebuje seznam dovoljenih — test, ki trdi, da `resolveRuleMatchBody()` vrne celotno besedilo samo za tega ponudnika).

Spremembe `chatCore.ts`, `classifyError` ali combo niso potrebne.

#### Izhodna ključavnica (#10880)

Ponudniki v `EGRESS_BUCKETED_LOCK_PROVIDERS` (družina odprtih kod) se obravnavajo kot IP-bucketed navzgor (stopnja brez odprte kode je IP-bucketed, ne pa account bucketed — glejte #9611): status-429 razvrščen `quota_exhausted`** oz** `rate_limit_exceeded` ohladi vsako družinsko povezavo na seznamu dovoljenih, katere zadnji znani izhod IP se ujema z okvarjeno povezavo, preden jih lahko rotacija preizkusi — pri čemer se izogne N-1 zajamčeno neuspešnim klicem navzgor (enaka oblika kot #10460/#10525). `rate_limit_exceeded` je vključen namenoma: na poti `markAccountUnavailable` se pravila, specifična za odprto kodo, nikoli ne ujemajo (nobena headers/body predana `checkFallbackError`, odprta koda ni v `FULL_TEXT_RULE_PROVIDERS`), zato je 429, katerega telo nosi besedilo naročniške kvote ("dosežena mesečna omejitev uporabe"), razvrščeno `quota_exhausted` z nadomestnim besedilom kvote (`buildSubscriptionQuotaFallback`, `accountFallback.ts`; 1h ohladitev), preden je pravilo `status_429` sploh doseženo — medtem ko se 429 brez kvotnega besedila (navadna omejitev hitrosti) razvrsti prek pravila `status_429` kot `rate_limit_exceeded` in še vedno ohladi družino IP. Za ponudnika, ki je na seznamu dovoljenih, je omejitev stopnje IP enak signal kot izčrpana kvota. Iskrene meje:

- **Po najboljših močeh** : zaklepanje razreši zadnji znani `egress_ip` povezave iz `proxy_logs` (24-urno okno, sinhrono, brez predpomnilnika). Hladni predpomnilnik (izhodni IP ni bil nikoli preizkušen) ali nobena vrstica → okvarjeno povezavo še vedno hladi veja (zabeleženo kot danes), samo noben sorodnik ni zaklenjen.
- **Nikoli terminal** : čas ohlajanja je obnovitveno kvotno okno (`testStatus: "unavailable"`); trajno stanje ni nikoli izpeljano iz signala na ravni IP. povezave `disableCooling` v celoti preskočijo vejo.
- **Zakleni spremembe razdrobljenosti za družino na seznamu dovoljenih** : to je sprememba obsega, ne le sorodstvena optimizacija. opencode je ponudnik `passthroughModels`, zato je pred to vejo 429 ustvaril zaklepanje na MODEL; zdaj ustvari ohlajanje povezave — vključno z operaterjem, ki izvaja eno samo povezavo brez sorodnika. To je razdrobljenost, ki jo tabela pravil odprte kode že razglaša za pravilno (`scope: "connection"`, `providerErrorRules.ts`), doslej še nikoli upoštevana, ker odprte kode ni v `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Veja sama zapiše ohlajanje neuspele povezave + `backoffLevel`, ki zrcali vejo agentrouter z obsegom povezave, in vrne — blok na model in spodnja generična pot nista nikoli dosežena.
- **Kombinacija vključena** : tako kot veja agentrouter obseg namenoma ignorira znižanje `persistUnavailableState`/`isCombo`, ki se kombiniranega klicatelja nanaša na 429. Zaklepanje na model ni šibkejša oblika tega obsega, je napačna enota: ne pove ničesar o izčrpanem IP, zato bi kombinirana rotacija sprožila en zajamčeno neuspešen klic na brata.
- **Varnost bratov in sester** : sorodnik, ki je že terminal (banned/credits_exhausted) ali je že v daljšem ohlajanju, ni nikoli prepisan.
- **Ekskluzivni seznam dovoljenih** : širitev `EGRESS_BUCKETED_LOCK_PROVIDERS` je izrecna odločitev lastnika; brez splošnega ožičenja (vzorec #10334/#10419). Sorodstvena poizvedba veže ta isti seznam dovoljenih, namesto da bi ga ponovila kot literal SQL, tako da razširitev ostane sprememba v eni vrstici.
- **Izhodna rotacija IP, obe smeri** : iskalno okno (24 ur) je veliko širše od predpomnilnika izhodnega IP TTL (5 min), zato je "zadnji znani IP" zgodovina, ne trenutno stanje. Če se proxy povezave vrti znotraj okna, se lahko zaklene** gospodična** resnično deljen IP (posneti IP je nov, neizčrpan) — in simetrično lahko** kul brat ali sestra, ki se je od takrat obrnil stran** od izčrpanega IP. Drugi primer stane tega brata eno okno za ohlajanje; oba sta sprejeti meji najboljšega napora pri iskanju na podlagi zgodovine.
- **Stroški** : dva omejena skeniranja `proxy_logs` (okensko filtrirano prek `idx_pl_timestamp`), samo pri frekvenci 429. Ni novega indeksa (migracija 134 YAGNI). Izmerjeno na kopiji DB zmerne velikosti v realnem prometu; primerek z visoko zmogljivostjo vsebuje sorazmerno več vrstic v istem oknu.

---

## Druge lastnosti odpornosti

- **22 strategij usmerjanja** (priority, weighted, round-robin, context-relay, fill-first, p2c, random, najmanj uporabljen, cost-optimized, reset-aware, reset-window, expiry-first, headroom, quota-weighted, strict-random, auto, lkgp, context-optimized, cache-optimized, fusion, pipeline, jev) — glej [AUTO-COMBO.md](../routing/AUTO-COMBO.md).
- **Usmerjanje s ponastavitvijo** (v3.8.0) — daje prednost povezavam glede na čas ponastavitve kvote.
- **Degradacija načina v ozadju** — zahteva Responses API, ki gre skozi zaključke klepeta, izgubi `background: true` in se dokonča sinhrono z opozorilom v dnevniku. Ponudniki, ki neposredno uporabljajo Responses API tega še ne podpirajo: glejte [Odpravljanje težav](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Dinamično zaznavanje omejitev orodja** — odstopi od ponudnikov, ko dosežejo omejitve števila orodij.
- **Povratna pomoč v sili** — ki ga nadzira `OMNIROUTE_EMERGENCY_FALLBACK`; operaterji ga lahko preglasijo na strani z zastavicami funkcij brez ponovnega zagona. Kombinirani cilji in samodejne sonde (preizkus računa na nadzorni plošči, kombinirani preizkus v živo, ocene) ga nikoli ne opravijo, zato test sporoči lastno napako preizkušenega računa.

---

## Ko je OmniRoute sama nedosegljiva

Odklopnik ponudnika, ohlajanje povezave in zaklepanje modela delujejo znotraj prehoda. Če odjemalec ne more doseči prehoda, prejme napako pri povezavi. OmniRoute ne more prestreči te napake. Odjemalec se odloči, ali bo poskusil znova in katero sporočilo bo prikazal.

OmniRoute hitro odpove in ne pošilja samodejne nadomestne rešitve na strani odjemalca. Pošiljanje zahtev neposredno ponudniku, medtem ko prehod ne deluje, bi preskočilo proračune, ključne pravilnike, zaščitne ograje in dnevnike zahtev ter brez predhodnega obvestila zaračunalo uporabnikov račun ponudnika. Če želite uporabiti odjemalca brez OmniRoute, ga izrecno preklopite:

- `omniroute config disconnect claude` (ali `codex`) usmeri odjemalca nazaj na njegovega ponudnika. Deluje, ko je prehod ustavljen: ureja samo konfiguracijsko datoteko odjemalca in ponovno uporabi varnostne kopije v `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (ali `codex`) usmeri odjemalca nazaj na OmniRoute z nastavitvami, shranjenimi, ko je bil povezan.

- `GET /api/health` preveri živost brez avtentikacije.
- `GET /api/health/ping` preveri pripravljenost, vključno s tem, ali se zbirka podatkov odziva.
- `GET /api/monitoring/health` omogoča preverjenim klicateljem globlji pregled zdravja.
- `omniroute launch <tool>` pred zagonom odjemalca preizkusi `/api/monitoring/health`. Samodejno lahko zažene lokalni prehod. Z `--no-start` nedosegljiv prehod povzroči `GatewayUnreachable` in izhodno kodo `69`.

Če želite prekiniti povezavo odjemalca z OmniRoute, sledite [Povrni konfiguracijo odjemalca](../guides/UNINSTALL.md#revert-client-configuration).

---

## Razhroščevanje

- Uteženi kombo odgovori s `503 all_targets_cooling_down` (nastavljen `Retry-After`, `diagnostics.excluded` navaja vsak cilj z `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → nabor je konfiguriran in povezan, vsak cilj je le izključen zaradi časovnika odpornosti; opozorilo `[COMBO] Weighted selection: every target excluded before dispatch — …` navede razloge in preostale sekunde. `404 no_executable_targets` iz istega komboja pomeni, da ni bil sodelujoč noben časovnik odpornosti (ni bilo ničesar za zagnati ali pa je vsak račun padel na preverjanju razpoložljivosti). Zgrajeno v `open-sse/services/combo/pinRecovery.ts` iz izključitev, zbranih v `targetResolution.ts`.
- Vsi ključi ponudnika so preskočeni → preverite tako stanje prekinjevalnika KOT TUDI `rateLimitedUntil`/`testStatus` vsake povezave.
- Ponudnik je trajno izključen po oknu ponastavitve → koda bere surovo `state` namesto `getStatus()`/`canExecute()`.
- En ključ odpove, drugi bi morali delovati → raje uporabite ohlajanje povezave namesto prekinjevalnika.
- Samo en model odpove → raje uporabite zaklep modela namesto ohlajanja povezave.
- Stanje bi se moralo samodejno obnoviti, vendar se ne → preverite časovni žig v prihodnosti in pot branja, ki osvežuje poteklo stanje. Trajni statusi zahtevajo ročne spremembe.

---

## Potrjena nedostopnost modela

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` je privzeto izklopljen in ga je mogoče omogočiti brez ponovnega zagona. Velja za obstojne povezave OpenAI z enim ključem in združljive povezave s preverljivo končno točko dokončanja klepeta navzgor ali odzivov. Eksplicitni HTTP 404 mora identificirati točen model, poslan navzgor. Dve neodvisni zahtevi v 24 urah potrdita odsotnost za to povezavo, revizijo, končno točko in model. Potrditev poteče 30 dni po drugem opazovanju. Uspešen odgovor, sprejet za isti obseg, ga počisti, spremembe poverilnic ali končne točke pa dajo posodobljeni povezavi novo revizijo. Sonde še vedno lahko preverijo model in njihove napake ne prispevajo k potrditvi.

Usmerjanje preskoči potrjene cilje in še vedno lahko izbere drugo povezavo ali kombinirani cilj. Če zaradi potrjene odsotnosti nobena tarča ni primerna, neposredni klepet vrne `404 model_not_found`. Iztek nikoli ne zagotovi `Retry-After` obrnjenega k odjemalcu. Vidnost kataloga in običajna ohlajanja se upravljajo ločeno.

<a id="runtime-state--agent-quick-reference"></a>

## Hitra referenca agenta za izvajanje —

> Dobesedno premaknjeno iz `AGENTS.md` → "Resilience Runtime State" (PR #12743), tako da vodnik za agente ostane pod kontekstnim proračunom 40k. To je zgoščen pogled zgornjih razdelkov, obrnjen proti agentu; oštevilčeni deli ostanejo popolna referenca.

OmniRoute ima tri povezane, a različne mehanizme začasne odpovedi. Pri odpravljanju napak v vedenju usmerjanja imejte njihov obseg ločen. Oglejte si [3-slojni diagram odpornosti](../diagrams/exported/resilience-3layers.svg) (vir: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) za zemljevid na prvi pogled.

### Odklopnik ponudnika

**Področje uporabe** : celoten ponudnik, npr. `glm`, `openai`, `anthropic`.

**Namen** : ustavite pošiljanje prometa ponudniku, ki vedno znova odpove na ravni upstream/service, tako da en nezdrav ponudnik ne upočasni vsake zahteve.

**Izvedba** :

- Osnovni razred: `src/shared/utils/circuitBreaker.ts`
- Ožičenje gate/execution za klepet: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Stanje izvajalnega časa API: `src/app/api/monitoring/health/route.ts`
- Ovoji v skupni rabi: `open-sse/services/accountFallback.ts`
- Stalna tabela stanj: `domain_circuit_breakers`

**države** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: običajni promet je dovoljen.
- `DEGRADED`: napake zgodnjega opozorilnega pasu — so presegle prag degradacije, vendar še ne praga prekinitve; promet še vedno poteka, na armaturnih ploščah je prikazano opozorilo. Veljaven preizkus povezave ali tiho okno brez nove napake ga vrne v `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` ima okno).
- `OPEN`: ponudnik je začasno blokiran; kličoči prejmejo odgovor ponudnika-odprto vezje ali kombinirano usmerjanje preskoči na drug cilj.
- `HALF_OPEN`: potekla je časovna omejitev ponastavitve; dovoli zahtevo za sondo. Uspeh zapre prekinitev, neuspeh jo znova odpre.

**Privzete nastavitve** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, porabljeno prek `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` v `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` v `src/sse/handlers/chatHelpers.ts`). Razbijalnik celotnega ponudnika deluje na `circuitBreakerThreshold` / `circuitBreakerReset`:

| Profil    | degradira pri | odpre se ob (`circuitBreakerThreshold`) | ponastavi (`circuitBreakerReset`) |
| --------- | ------------: | --------------------------------------: | --------------------------------: |
| OAuth     |           `5` |                                     `8` |                             `60s` |
| ključ API |           `7` |                                    `12` |                             `30s` |

Profil `local` (`2` failures / `15s`) obstaja tudi v `PROVIDER_PROFILES`, vendar ni povezan z odklopnikom: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) sprejema samo `oauth` ali `apikey`, `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) pa vrne enega od teh dveh (neregistrirani ponudniki dobijo `apikey`).

`PROVIDER_PROFILES` definira tudi `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) in `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, kjer so lokalne vrednosti inertne iz istega razloga kot zgoraj: te napajajo** okenska vrata opt-in globalnega ohlajanja ponudnika** (`PROVIDER_COOLDOWN_ENABLED`, privzeto izklopljeno) — vnos na ravni ponudnika v `open-sse/services/providerCooldownTracker.ts` šteje samo kot hlajenje po okvarah `providerFailureThreshold` znotraj `providerFailureWindowMs`, nato pa se ohladi za `providerCooldownMs`. So NOT mejne vrednosti prekinjevalnika v živo — jih ne nastavljajo v pričakovanju vedenja odklopnika. Vsako privzeto vrednost je mogoče preglasiti prek spremenljivk `OMNIROUTE_PROVIDER_BREAKER_*` in `OMNIROUTE_CIRCUIT_BREAKER_*` env; referenčna tabela, natančna med izvajanjem, živi v `docs/architecture/RESILIENCE_GUIDE.md`.

Samo statusi napak na ravni ponudnika bi morali sprožiti odklopnik ponudnika:

```ts
(408, 500, 502, 503, 504);
```

Ne sprožite odklopnika celotnega ponudnika za običajne napake account/key/model kot je večina primerov `401`, `403` ali `429`. Ti običajno pripadajo ohlajanju povezave ali zaklepu modela. Ponudnik generičnega API-ključa `403` bi moral biti obnovljiv, razen če je razvrščen kot terminalska napaka provider/account.

Razbijalnik uporablja leno obnovitev, ne časovnika v ozadju. Ko `OPEN` poteče, branja, kot so `getStatus()`, `canExecute()` in `getRetryAfterMs()` osvežijo stanje na `HALF_OPEN`, tako da nadzorne plošče in sestavljalci kandidatov za kombinacijo ne izključujejo za vedno potečenega ponudnika.

### Ohladitev povezave

**Področje uporabe** : en ponudnik connection/account/key.

**Namen** : začasno preskočite en slab key/account, hkrati pa dovolite drugim povezavam za istega ponudnika, da še naprej strežejo zahteve.

**Izvedba** :

- Write/update pot: `src/sse/services/auth.ts::markAccountUnavailable()`
- Račun selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Izračun ohladitve: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Nastavitve: `src/lib/resilience/settings.ts`

Pomembna polja na povezavah ponudnika:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Med izbiro računa se povezava preskoči, medtem ko:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Ohlajanja so tudi lena: ko je `rateLimitedUntil` v preteklosti, postane povezava spet primerna. Ob uspešni uporabi `clearAccountError()` počisti `testStatus`, `rateLimitedUntil`, polja napak in `backoffLevel`.

Privzeto vedenje ohlajanja povezave:

- osnovno ohlajanje OAuth : `5s`.
- Osnovno ohlajanje ključa API: `3s`.
- Ključ API `429` naj daje prednost namigom za ponovni poskus navzgor (`Retry-After`, ponastavitvene glave ali razčlenljivo ponastavitveno besedilo), če so na voljo.
- Ponavljajoče se popravljive okvare uporabljajo eksponentni odmik:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Zaščita proti grmenju preprečuje, da bi sočasne napake na isti povezavi večkrat podaljšale ohlajanje ali dvakrat povečale `backoffLevel`.

Končna stanja niso ohlajanja. `banned`, `expired` (ki postane terminal šele po N omejenih ponovnih poskusih prek `EXPIRED_RETRY_MAX`) in `credits_exhausted` naj bi ostali nedosegljivi, dokler se credentials/settings ne spremeni ali jih operater ponastavi. Ne prepišite stanj terminala s prehodnim stanjem ohlajanja.

### Zaklepanje modela

**Področje uporabe** : ponudnik + povezava + model.

**Namen** : izogibajte se onemogočanju celotne povezave, ko samo en model ni na voljo ali je za to povezavo omejen s kvoto.

Primeri:

- Ponudniki kvot na model, ki vračajo `429`.
- Lokalni ponudniki vračajo `404` za en manjkajoči model.
- Napake dovoljenj mode/model, specifične za ponudnika, kot so izbrani načini Grok.

Zaklepanje modela živi v `open-sse/services/accountFallback.ts` in omogoča, da ista povezava še naprej služi drugim modelom.

### Navodila za odpravljanje napak

- Če so vsi ključi za ponudnika preskočeni, preglejte stanje prekinitve ponudnika in `rateLimitedUntil`/`testStatus` vsake povezave.
- Če je ponudnik po oknu za ponastavitev videti trajno izključen, preverite, ali koda bere neobdelano `state` namesto uporabe `getStatus()`/`canExecute()`.
- Če en ključ ponudnika odpove, drugi pa bi morali delovati, raje ohlajanje povezave kot prekinitev ponudnika.
- Če odpove le en model, raje zaklepanje modela kot ohlajanje povezave.
- Če bi se moralo stanje samoobnoviti, bi moralo imeti prihodnjo časovno omejitev timestamp/reset in bralno pot, ki osveži potečeno stanje. Trajni statusi zahtevajo ročne spremembe poverilnic ali konfiguracije.

---

## Prstni odtisi TLS in prikrivanje

Prikrivanje, specifično za posameznega ponudnika (JA3/JA4, CCH, obfuskacija), je dokumentirano ločeno — glejte `docs/security/STEALTH_GUIDE.md` (git; ni preveden v `/docs`).

---

## Testiranje odpornosti (faza 8 · blok C)

Poleg enotskih testov logike odpornosti trije testi preizkušajo izvajalno okolje
v resničnih pogojih obremenitve/okvare (vsi integracijski/nočni — nobeden ne blokira PR-jev):

| Test        | Kaj                                                                                                                                                                                                                 | Zagon                                  |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| Chaos       | Lažno nadrejeno vozlišče (fake-upstream) vbrizga resnično zakasnitev/ponastavitev/iztek časovne omejitve/503; preveri, da se odklopnik odpre/obnovi in da `checkFallbackError` razvrsti 503 kot obnovljiv fallback. | `RUN_CHAOS_INT=1 npm run test:chaos`   |
| Heap-growth | ~500 tokov na `createSSEStream` pod `--expose-gc`; spodleti, če kopica naraste prek zgornje meje (zaščita OOM #3069).                                                                                               | `npm run test:heap`                    |
| k6 soak     | Dolgotrajna obremenitev proti `/api/monitoring/health`; pragi p95/napak.                                                                                                                                            | `k6 run tests/load/k6-soak.js` (nočno) |

Orkestrira jih `.github/workflows/nightly-resilience.yml` (cron + dispatch). V privzetem
`test:integration` se testa chaos in heap samodejno preskočita (brez `RUN_CHAOS_INT`/`--expose-gc`).

---

## Glejte tudi

- [Vodnik po arhitekturi](./ARCHITECTURE.md) — Sistemska arhitektura in notranje komponente
- [Uporabniški vodnik](../guides/USER_GUIDE.md) — Ponudniki, kombinacije, integracija CLI
- [Pogon Auto-Combo](../routing/AUTO-COMBO.md) — Ocenjevanje 16 dejavnikov, paketi načinov
