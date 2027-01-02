# Resilience Guide (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute ima tri različita, ali povezana mehanizma otpornosti. Svaka ima drugačiji obim i svrhu. Držite ih odvojeno kada otklanjate greške u ponašanju rutiranja.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Izvor: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Env-vs-dashboard prioritet za prekidače otpornosti.** Opt-in otpornost prebacuje iz okruženja — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — isporučuje samo _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Boolean je ostao u `resilienceSettings` (Nadzorna ploča →** Postavke → Otpornost** / `PATCH /api/resilience`, pohranjen u `key_value`) pobjeđuje vrijednost env: normalizacija (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) zadržava pohranjeni boolean kad god postoji. Postavljanje takvog env var na `true` na implementaciji gdje je kontrolna ploča već spremljena `false` stoga ništa ne mijenja — okrenite prekidač u** Postavke → Otpornost** (ili obrišite pohranjeno polje).

## 1. Provajderski prekidač

**Opseg:** cijeli provajder (npr. `glm`, `openai`, `anthropic`).

**svrha:** zaustavite slanje saobraćaja do provajdera koji stalno kvari na upstream/service nivou.

**Implementacija:**

- Osnovna klasa: `src/shared/utils/circuitBreaker.ts`
- Ožičenje: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Status API: `GET /api/monitoring/health`
- Resetiraj API: `POST /api/resilience/reset`
- Omoti: `open-sse/services/accountFallback.ts`
- DB tabela: `domain_circuit_breakers`

**države:**

- `CLOSED` — normalan saobraćaj dozvoljen
- `DEGRADED` — saobraćaj je i dalje dozvoljen, ali se prate povećani kvarovi provajdera; vraća se na `CLOSED` nakon dovoljno uspjeha, na važećem testu veze ili nakon najdužeg zadržavanja `OPEN` za posljednju vrstu greške (njegova `cooldownByKind` vrijednost, inače `resetTimeout`, × `maxBackoffMultiplier`, barem jedno hlađenje) bez novog neuspjeha
- `OPEN` — provajder privremeno blokiran; kombinovano rutiranje to preskače
- `HALF_OPEN` — vremensko ograničenje resetovanja je proteklo; zahtjev za sondom dozvoljen

**Zadane postavke koje se mogu konfigurirati (`open-sse/config/constants.ts`, izložene na kontrolnoj tabli → Postavke → otpornosti):**

| Klasa     | Degradirano na | Otvara se u | Poništi vremensko ograničenje |
| --------- | -------------- | ----------- | ----------------------------- |
| OAuth     | 5 neuspjeha    | 8 kvarova   | 60s                           |
| API ključ | 7 kvarova      | 12 kvarova  | 30s                           |

`degradationThreshold` kontroliše kada provajder uđe u `DEGRADED`; `failureThreshold` kontroliše kada se otvori i preskoči. `PROVIDER_PROFILES.local` (2 kvara / 15s) je definiran u `open-sse/config/constants.ts` ali** još nije ožičen** : `getProviderCategory()` vraća samo `oauth` ili `apikey`, tako da lokalni provajderi koriste profil OAuth ili API ključa.

**Šifre putovanja:** samo statusi na nivou provajdera `[408, 500, 502, 503, 504]`. Uradite NOT trip za greške na nivou naloga (većina 401/403/429 — onih koji pripadaju hlađenju ili zaključavanju).

**Lijeni oporavak:** kada `OPEN` istekne, `getStatus()`, `canExecute()`, `getRetryAfterMs()` osvježavaju stanje u `HALF_OPEN`. Isto glasi (i sljedeći neuspjeh) raspada zastarjeli `DEGRADED` natrag u `CLOSED`. Nije potreban tajmer u pozadini.

---

### Opt-in globalno hlađenje dobavljača (prozorska kapija)

četvrti,** opt-in** sloj (`PROVIDER_COOLDOWN_ENABLED`, zadano** off** ) čuva memoriju unakrsnih zahtjeva neuspjelih provajdera u `open-sse/services/providerCooldownTracker.ts`, koju konsultuje rezolucija kombiniranog cilja, tako da uzastopni kombinirani zahtjevi prestanu ponovno pratiti provajdera koji upravo nije uspio. Unosi na nivou provajdera poštuju `PROVIDER_PROFILES` vrata prozora:

| Profil  | putovanja nakon (`providerFailureThreshold`) | unutra (`providerFailureWindowMs`) | hladi za (`providerCooldownMs`) |
| ------- | -------------------------------------------: | ---------------------------------: | ------------------------------: |
| OAuth   |                                         `10` |                            `15min` |                          `5min` |
| API key |                                         `15` |                            `30min` |                         `10min` |

Ispod praga je provajder** ne** razmatra hlađenje; uspjeh otvara prozor. Umjesto toga, unosi na razini veze (`provider:connectionId`) zadržavaju eksponencijalni `minRetryCooldownMs → maxRetryCooldownMs` backoff. Poništava: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Zaštitnik regresije: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Hlađenje veze

**Opseg:** jedan provajder connection/account/key.

**svrha:** preskočite jedan loš ključ dok druge veze za istog provajdera nastavljaju da služe.

**Implementacija:**

- Označi nedostupno: `src/sse/services/auth.ts::markAccountUnavailable()`
- Izbor: `getProviderCredentials*` u istoj datoteci
- Izračun hlađenja: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Postavke: `src/lib/resilience/settings.ts`

**Polja po vezi:**

- `rateLimitedUntil` — vremenska oznaka do isteka hlađenja
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — eksponencijalni brojač povrata

**Zadano vrijeme hlađenja:**

- OAuth baza: 5s
- Baza API ključeva: 3s
- API-ključ 429: preferira upstream `Retry-After` /reset headers/parseable tekst resetovanja
- Backoff: `baseCooldownMs * 2 ** failureIndex`

**Kašnjenje ponovnog pokušaja po dobavljaču.** Stranica sa detaljima o dobavljaču ima a** Kašnjenje ponovnog pokušaja** izaberite (Auto, 15s do 1h). To štedi `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, kroz `PATCH /api/resilience`). Kada greška ograničenja brzine ne nosi nagoveštaj ponovnog pokušaja uzvodno, ta vrijednost zamjenjuje smanjeno povlačenje za dobavljača i resetuje `backoffLevel` na 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Prioritet za grešku ograničenu stopom, prva najviša: upstream nagoveštaj ponovnog pokušaja, zatim po-vezi `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, zatim kašnjenje ponovnog pokušaja po dobavljaču, zatim env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, zatim skalirani backoff. Automatski uklanja polje. Utječe samo na razlog ograničenja brzine, nikada na terminalna stanja.

**Unutrašnji `Retry-After` plafon po provajderu.** Opcioni `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (cijeli broj, 1–2592000, `PATCH /api/resilience`, prazan po defaultu) ograničava NEW interno čekanje koje dolazi iz uzvodnog `Retry-After` zaglavlja: connection/model hlađenje u `checkFallbackError()`, interno čekanje koje čitaju putanje greške strujanja i nestriminga (`internalRetryAfterMs`), pauziranje stanja ključa i Codex hlađenje. Pretvara se u efektivni profil kao `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). pravila:

- Ograničena su samo čekanja stvorena nakon što je postavka sačuvana; već pohranjena vremena hlađenja ističu u prvobitno vrijeme.
- Sa plafonskim setom, `Retry-After` se čita striktno: pozitivne cijele sekunde ili budući HTTP datum. `60junk`, `-1`, `0`, `1.5` i datumi isteka se odbacuju, a važeći `X-RateLimit-Reset` se tada još uvijek primjenjuje sa svojim originalnim trajanjem (nikad nije ograničen).
- Eksplicitna vremena hlađenja pravila, dnevne (TPD), sedmične i sesije kvote putanje, body/`RetryInfo` nagoveštaji i sintetički pristupnik zadržavaju svoje rokove.
- `Retry-After` poslana nazad klijentima nije ograničena ovom postavkom, sa ili bez vrijednosti, u greškama u strujanju i nestrimingu: ostaje kao što ga je upstream poslao, podložan samo `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Provajder bez vrijednosti tačno zadržava prethodno ponašanje. Ne postoji obeležje.

**Zaštita stada protiv grmljavine:** sprječava istovremene kvarove od prekomjernog produženja hlađenja ili dvostrukog povećanja `backoffLevel`.

**429 s ograničenjem konkurentnosti se ne penju na ljestvici povlačenja.** `429` čije tijelo prijavljuje ograničenje istovremenosti ("previše istovremenih zahtjeva", "ograničenje istovremenosti", "ograničenje paralelnog zahtjeva", GLM `并发数过高`) znači da je račun zdrav, ali zauzet. `checkFallbackError()` vraća razlog `concurrency_limited`: odmah prijeđite na sljedeću vezu, ohladite ovu za fiksni `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) ili upstream savjet za ponovni pokušaj, ostavite `backoffLevel` nepromijenjenim i postavite `skipProviderBreaker`. Eksplicitno tijelo kvote i dalje pobjeđuje, tako da tijelo koje također odgovara uzorku kvote ostaje presuda kvote. Detekcija: `looksLikeConcurrencyLimit()` u `src/shared/utils/classify429.ts`; presuda: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` ( `FailureKind` prekidača) je nepromijenjen i još uvijek čita `rate_limit` za ova tijela.

**Zastoji sa sadržajem streama ne hlade račun.** Kada čuvar zastoja sadržaja (`open-sse/utils/streamHandler.ts`) odustane od streama koji nije poslao nikakav izlaz modela na vrijeme, `markAccountUnavailable()` bilježi grešku na vezi, ali ne postavlja hlađenje: zastoj pripada tom zahtjevu, najčešće dugotrajno razmišljanje bez izlaza. Operateri se mogu ponovo uključiti sa `resilienceSettings.streamStallCooldown.enabled` (podrazumevano `false`).

**Signal kašnjenja za izbor `p2c` naloga.** Svaki poslani pokušaj bilježi svoje vrijeme do prvog bajta i ishod po konekciji (i po modelu + veze) u stalnom prozoru u memoriji: posljednjih 20 uzoraka unutar 15 minuta (`open-sse/services/connectionLatencyTracker.ts`, snimljeno iz `safeLogEvents()` u `src/sse/handlers/chatHelpers.ts`). Kada je `resilienceSettings.p2cLatency.weight` iznad `0` (opseg 0-20, zadani `0` = isključen), `compareP2CConnections()` u `src/sse/services/auth.ts` dodaje do `weight` poena svakom kandidatu u paru. Polovina toga dolazi od kašnjenja kao omjera prema bržem kandidatu (dva puta sporiji zauzima punu polovinu), a polovina od stope grešaka. Termin se primjenjuje samo kada oba kandidata imaju najmanje 3 uzorka, tako da se novi računi ne kažnjavaju, a njegova gornja granica ostaje ispod kazni za blokirane i iscrpljene kvote. To pravilo znači da spor račun nastavlja pobjeđivati protiv onog koji nikada nije isproban, tako da neisprobani nikada ne dobije prve uzorke. `p2cLatency.oneSidedFloorMs` (opseg 0-600000, zadani `0` = isključen) se odlučuje za jednostrano poređenje: kada samo jedan kandidat ima 3 uzorka, uzima kaznu kašnjenja ako je njegov prosječni TTFB iznad poda, mjereno u odnosu na pod (dva puta pod zauzima punu polovinu), plus polovinu stope greške. Nesuđeni kandidat nikada nije kažnjen. Ne dodaje vlastito kolo: neispravnim računima i dalje upravljaju slojevi hlađenja, zaključavanja i prekida. Postavite ga sa `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` ili `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` da dodate jednostrani pod.

**Okviri za obrazloženje ponovo pokreću budžet za zastoj sadržaja.** Model rasuđivanja može razmišljati nekoliko minuta prije svog prvog vidljivog tokena: Claude struji `thinking_delta` okvire čiji misaoni tekst može biti prazan, a Responses API struji jednu stavku razmišljanja za drugom. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) prepoznaje ove okvire, a čuvar ponovo pokreće svoj budžet za svaki od njih umjesto da otkaže skretanje. Oni još uvijek nisu izlazni model, tako da se zaokret koji se završava samo rasuđivanjem i dalje prijavljuje kao prazan, a okret koji zaustavlja razmišljanje i šalje samo otkucaje srca i dalje pokreće psa čuvara.

Kiro-ovi binarni `reasoningContentEvent` okviri sa nepraznim potpisom čuvaju ovu aktivnost zaključivanja kroz izvršilac kao praznu `reasoning_content` deltu. Potpis se ne prosljeđuje. Metapodaci, nepotpuni okviri i prazni potpisi ne pokreću ponovo budžet sadržaja; nezavisno vremensko ograničenje aktivnog toka i otkazivanje klijenta i dalje se primenjuju (`open-sse/executors/kiro/reasoning.ts`).

**Terminalna stanja (NOT cooldowns):**

- `banned` — postavljen detekcijom banned-keyword / account-ban (pogledajte [BAN_DETECTION](../security/BAN_DETECTION.md) ). Upstream odbijanja po zahtjevu (`request_rejected`, npr. Anthropic OAuth 403 "Zahtjev nije dozvoljen") nikada ga ne postavljaju: oni se broje po vezi i modelu i povlače taj model iz rotacije s rastućim hlađenjem ograničenim na `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h), ili hlade vezu kada nije poznat model — `open-sse/services/requestRejectedStreak.ts`
- `expired` (prijelazi na terminal nakon ograničenih pokušaja — `EXPIRED_RETRY_MAX = 3` s eksponencijalnim povlačenjem — tako da se prolazne OAuth greške mogu samoiscijeliti prije nego što se račun trajno deaktivira)
- `credits_exhausted`

Oni traju sve dok se vjerodajnice ne promijene ili ih operater resetuje. Nemojte prepisivati terminalna stanja s prolaznim stanjem hlađenja.

**Lijeni oporavak:** kada `rateLimitedUntil` prođe, veza ponovo postaje prihvatljiva. Nakon uspješnog korištenja, `clearAccountError()` briše sva polja greške.

### Isključivanje hlađenja po konekciji (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` održava vezu usmjerivom kroz svaki prolazni kvar. Greška se i dalje bilježi (`lastError`, `errorCode`), ali:

- uporno hlađenje se nikada ne zadržava: `buildMergedConnectionUpdate()` u `src/lib/db/providers.ts` ispušta budući `rateLimitedUntil`, prolazni `testStatus` (`unavailable` / `rate_limited`) i `backoffLevel` kroz `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), koji god pisac ih je proizveo; `setConnectionRateLimitUntil()` je ne-op;
- omogućavanje zastavice briše ono što je već postojalo, a `clearCoolingForOptedOutConnections()` briše takve redove pri pokretanju;
- zaključavanja modela (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex dijete (codex/spark) hlađenja, prekidač za opseg veze, kombinovani uređaj za praćenje hlađenja po vezi, blok semafora računa i upstream menadžera za ograničenje brzine pauze sve čitanje `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2s).

Stanja terminala (`banned`, `expired`, `credits_exhausted`, `deactivated`) i dalje uklanjaju vezu, a tako i Claude "blokiraj dodatnu upotrebu" zaštitu potrošnje (`lastErrorSource: "extra_usage"`), što je politika operatera, a ne hlađenje. Mehanizmi širom provajdera (prekidač provajdera, prozor za hlađenje provajdera) su nepromenjeni.

### Claude OAuth zid upotrebe: traka nižeg prioriteta + resetiranje ograničenja sesije

**Opseg:** jedna Claude pretplata (OAuth) veza. Obje karakteristike su** opt-in po vezi** (Uredi vezu → Claude odeljak → `lowPriorityMode` / `autoLimitReset` u `providerSpecificData`, oba su podrazumevano isključena) i preslikavaju Claude Code `/low-priority` i `/limit-reset` komande (žični ugovor preuzet iz Claude Code 2.1.263).

**Implementacija:**

- Državni stroj + klasifikacija odgovora: `open-sse/services/claudeLowPriority.ts`
- Resetujte status/claim klijenta: `open-sse/services/claudeLimitReset.ts`
- Zakačivanje izvršitelja (injekcija zaglavlja + ponovni pokušaj istog računa): `open-sse/executors/base.ts::execute()`
- Opt-in postojanost: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**okidač:** zid upotrebe od 5 sati — a `429` čija zaglavlja nose `anthropic-ratelimit-unified-status: rejected` i, kada račun ispunjava uslove, `anthropic-ratelimit-unified-slow-offer: treatment`. Ništa se ne šalje prije tog prvog zida 429; burst 429 bez objedinjenih zaglavlja prolazi kroz normalnu putanju hlađenja.

**Traka nižeg prioriteta** (`lowPriorityMode`):

- Na zidu 429 izvršilac prihvata ponudu i odmah ponovo pokušava** isto** račun kod `anthropic-usage-limit: slow`; traka ostaje aktivna do najavljenog `anthropic-ratelimit-unified-reset` (+ 60s grace) i svaki zahtjev u tom prozoru nosi zaglavlje. Presretnuti 429 nikada ne doseže `handleChatCore`, tako da je veza** ne** stavlja na hlađenje i ne rotira se.
- `anthropic-ratelimit-unified-slow-status` na kasnijim odgovorima: `active` / `not_needed` zadrži traku; `slot_busy` (429) ili `529` sačekajte `anthropic-ratelimit-unified-slow-retry-after` servera (podrazumevano 20s, spajanje 5–600s, ± 30% podrhtavanje) i pokušajte ponovo, ograničeno `anthropic-ratelimit-unified-slow-max-wait` (podrazumevano 20 min, spajanje 1 min–6 h) — nakon što se traka završi i blok se ponovo ohladi. Čekanje je dodatno ograničeno onim što je preostalo od samog vremenskog ograničenja upstream-start zahtjeva (`resolveFetchStartTimeout`, 10 min po defaultu) minus margina od 5 s: bez tog ograničenja 20-minutni zadani max-wait bi nadživeo zahtjev i spavanje bi se prekinulo usred čekanja, pojavljujući `TimeoutError` umjesto `max_wait` cool-off kraja +-off.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, prevrtanje prozora od 5 sati, ili `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (što završava kao `extra_usage` u bilo kom statusu, pošto plaćeni višak sada pokriva zid) završava traku; odgovor zatim teče na normalnu putanju hlađenja. `budget_exhausted` se pamti do najavljenog resetovanja budžeta (≤ 8 dana).
- Provjera zida se pokreće nakon 400 vođenih pokušaja unutar pokušaja izvršitelja (uređivanje konteksta, thinking/effort stezanja, automatsko učenje parama), tako da se zid 429 koji se pojavljuje samo na jednom od tih pokušaja i dalje presreće umjesto da dođe do puta hlađenja.
- Stanje je u memoriji po vezi (ponovno pokretanje košta jedan dodatni zid 429 za ponovno prihvaćanje).

**Resetiranje ograničenja sesije** (`autoLimitReset`, probano prije trake kada su obje uključene):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` blok; kada `arm: "reset"` i `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` sa `{ "program": "juniper_tide" }` (organizacija UUID iz `providerSpecificData.organizationUUID`, backback za pokretanje).
- `result: reset|not_limited` → zahtjev se ponovo pokušava punom brzinom (bez sporog zaglavlja). `already_used` / `not_offered` memoise `next_available_at` (podrazumevano jedna sedmica); svaki kvar se povlači za 15 minuta. Resetiranje se vrši jednom sedmično i još uvijek se računa u sedmično ograničenje.

Regresijski čuvari: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Automatska primjena bankovnih reseta

**Opseg:** Codex i Claude pretplatničke (OAuth) veze.** Opt-in** : postavka `bankedResetAutoApply` je isključena i u `dry-run` modu je prema zadanim postavkama (Postavke → AI → Auto-apply banked reset).

**svrha:** trošite bankovne resetove sami kada račun naiđe na zid upotrebe, umjesto da čekate da operater pritisne "Otkupi" na stranici Ograničenja dobavljača.

| Vrsta kredita (`creditTypes`) | Šta se otkupljuje                                       | Gde ide                                                           |
| ----------------------------- | ------------------------------------------------------- | ----------------------------------------------------------------- |
| `codexCredits`                | Codex reset kredite                                     | pozadinski posao, svakih 60 s                                     |
| `claudeCredits`               | Claude bankovni grantovi (`GRANT` krediti)              | pozadinski posao, svakih 60 s                                     |
| `claudeSessionReset`          | Claude sedmično poništavanje ograničenja sesije (iznad) | putanju zahtjeva, kroz istu politiku kao i prebacivanje po računu |

**Implementacija:**

- Čista odluka (jedan skup pravila za oba puta): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Pozadinski posao: `src/lib/services/bankedResetAutoApply.ts` (započeto u `src/instrumentation-node.ts`)
- Claude vrata staze zahtjeva: `src/lib/usage/claudeSessionResetPolicy.ts`, registrirana preko `setClaudeLimitResetPolicy()` u `open-sse/services/claudeLimitReset.ts`
- Povijest, kape i webhook: `src/lib/usage/bankedResetAudit.ts`
- Historija API: `GET /api/settings/banked-reset-auto/history?limit=50` (autifikacija upravljanja)

**Odluka** (prvo neuspješno pravilo je zabilježeni razlog):

1. Isključena funkcija, isključena vrsta kredita ili račun izvan opsega (`accountScope` `all` / `selected` plus `connections` mapa po računu).
2. Izvan opcionog UTC rasporeda (`startHourUtc` > `endHourUtc` prelazi ponoć).
3. Ograničenja u posljednja 24 h: `maxPerAccountPerDay` (1), `maxPerDay` (3) i `minSpacingMinutes` (30) između bilo koja dva otkupa.
4. Okidač: ograđeni `session` ili `weekly` prozor (čitano iz `getQuotaWindowStatus().reachedThreshold`, ne `isAccountQuotaExhausted()`, koji samo prijavljuje račun sa svakim potrošenim prozorom), ili kredit koji ističe unutar `expiringCreditHours` (24) na računu koji je koristio najmanje `expiringCreditMinUsedPercent` (50).
5. Zaštita prirodnog resetovanja: preskočite kada se zazidani 5-satni prozor resetuje unutar `sessionResetGuardMinutes` (90), ili zazidani sedmični prozor unutar `weeklyResetGuardHours` (12).
6. Sedmični prag: preskočite 5-satno resetiranje kada je sedmični preostali iznos ispod `weeklyFloorPercent` (10).
7. `last-resort` način: preskočite dok drugi in-scope nalog istog provajdera ima najmanje `poolHeadroomPercent` (10) preostalo u oba prozora. Okidači kredita koji ističu ovo zaobilaze.
8. `dry-run` snima niz i ne otkupljuje ništa; `last-resort` i `eager` otkupiti.

Nedostajući podaci o kvoti nikada ne otključavaju otkup: nepoznato vrijeme poništavanja ili nedjeljno korištenje preskače.

**Claude sesija reset:** kada je funkcija isključena ili `claudeSessionReset` isključen, `autoLimitReset` prekidač po nalogu odlučuje tačno kao i ranije. Kada su oba uključena, funkcija zamjenjuje prekidače po nalogu: račun u okviru opsega može potraživati samo kada politika to dozvoljava, au `dry-run` modu nema potraživanja.

**sigurnost:** posao otkupljuje najviše jedan kredit po tiku, odlučuje prije nego što navede kredite (preskočeni račun nikada nije naveden), koristi ključeve idempotencije `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` i povlači račun na 1 h nakon neuspjele liste ili otkupa. Svaka odluka o otkupu, neuspjehu i suhoj vožnji se zapisuje u `audit_log` (`action: "bankedReset.redeem"`, bez tokena ili kreditnih ID-ova); kapa se broje od tih redova, tako da prežive ponovno pokretanje. Uspješno iskorištavanje također pokreće `provider.reset_redeemed` webhook.

Regresijski čuvari: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Afinitet sesije (#7274)

**Opseg:** jedna klijentska sesija (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` zaglavlje) zakačena na jednu vezu, za** bilo koji** provajdera.

**svrha:** zadržati višestrukog agenta (Claude Code, aider, prilagođeni agenti) na istom nalogu za sve zahtjeve, smanjujući gubitak konteksta na više računa i ponovljene 429 hladnog pokretanja na provajderima sa stanjem sesije po računu.

**Implementacija:**

- TTL rezolucija: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Novi pinovi: `fill-first`, `priority` i `cost-optimized` zakaču novu sesiju na prvi kvalifikovani nalog u prioritetnom redoslijedu (preskačući račune na njihovom ograničenju istovremenosti), tako da niži prioriteti ostaju samo za nadilaženje greške. `expiry-first` sa `expiryFirstOrder: "deadline"` ga prikačuje na račun čija se kvota prva resetira. Ostale strategije naloga, i `expiry-first` u njegovom podrazumevanom `rate` redosledu, prikače ga na nalog koji je najmanje korišćen (`startsNewSessionsOnLru()`).
- Ekstrakcija zaglavlja (generičko, bilo koji provajder): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Trajna pin tablica: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Setting: `sessionAffinityTtlMs` (global TTL in ms, `0` disables) — `src/lib/db/settings.ts`. Renamed from the Codex-only `codexSessionAffinityTtlMs` by migration `124_generic_session_affinity_ttl.sql`, which carries over any previously-configured Codex TTL as the new default.

Prije #7274, `resolveSessionAffinityTtlMs()` je teško bailed na `0` za svakog provajdera osim `codex`, tako da TTL postavka (i zaglavlja sesije) nije imala efekta nigdje drugdje iako su mehanizam zakačenja i ekstrakcija zaglavlja već bili agnostički za provajdera. Popravka je uklonila taj rani povratak; TTL se sada ujednačeno primjenjuje na svakog provajdera jednom postavljenog globalno iznad `0`.

Tri zaglavlja afiniteta sesije nikada se ne prosleđuju uzvodno. — izvršioci grade svoja sopstvena uzvodna zaglavlja od nule, umesto da prolaze zaglavlja klijenta kroz njih, tako da ovo ostaje samo interni id korelacije.

### Failover nakon opoziva vjerodajnice (`revokedCredentialFailover`)

**Opseg:** jedan zahtjev klijenta (svaki cilj kombo zahtjeva ga dijeli). Opt-in; odsutan ili `any-account` zadržava podrazumevani prelazak na grešku.

**svrha:** kada nalog odgovori sa klasom opoziva 401 (`token_invalidated`, `token_revoked`, odbijeni token za osvežavanje, deaktivirani nalog), podrazumevani ruter ponovo reprodukuje zahtev na sledećem nalogu. Za OAuth sjedišta koja dijele jedan uzvodni radni prostor (na primjer nekoliko ChatGPT Business/Team sjedišta), koji ponavlja razgovor koji je započeo na opozvanom sjedištu na sjedištu brata i sestre istog radnog prostora. Operateri koji bi radije prikazali 401 mogu ograničiti ili isključiti to prebacivanje.

- Postavka: `revokedCredentialFailover: { mode, providers }` — `mode` je `any-account` (podrazumevano), `other-workspace` (preskoči naloge sa istim `providerSpecificData.workspaceId`, vrednost Codex šalje kao `chatgpt-account-id`) ili `none` (nema drugog naloga provajdera; klijent dobija 401). `providers` nadjačava `mode` po ID-u provajdera. Shema: `src/shared/validation/settingsSchemas.ts`; rezolucija: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Sprovođenje: `src/sse/handlers/chat/revokedCredentialFailover.ts` (klasifikator i zaštita s opsegom zahtjeva), spojena u `handleSingleModelChat` u `src/sse/handlers/chat.ts`. Na kombinovani cilj koji čuvar blokira odgovara se lokalno sa `revoked_credential_failover_blocked`, kodom sa opsegom zahteva, tako da nalog koji nikada nije birao nije hlađen.
- Mijenja se samo nadilaženje greške u zahtjevu. Povučeni račun je i dalje označen `markAccountUnavailable` i putanjom za osvježavanje kao i prije, a kasniji zahtjev se usmjerava normalno. Nalozi bez ID-a radnog prostora se nikada ne tretiraju kao da ga dijele; koristite `none` kada je to previše dopušteno.

Regresioni čuvar: `tests/unit/revoked-credential-failover.test.ts`.

### Ekskluzivni zakupi veza za upravljane sesije

**Opseg:** jedan aktivni upravljani HTTP client/session posjeduje jednu prihvatljivu OmniRoute vezu.

**svrha:** pružaju trajno ekskluzivno vlasništvo veze za klijente kojima je potrebna čvrsta ograda za usmjeravanje među zahtjevima. Ovo se razlikuje od afiniteta sesije, što je meka preferencija kontinuiteta: ekskluzivni zakup zadržava stanje životnog ciklusa u SQLite, nameće jedinstvenost globalnog aktivnog vlasnika i aktivne veze i odbija zastarelu generaciju pre slanja provajdera.

Funkcija je mogućnost uključivanja po API ključu. Upravljani ključ mora imati `lease:exclusive` opseg i eksplicitnu nepraznu `allowedConnections` listu. Svaki HTTP klijent može koristiti krajnju točku životnog ciklusa; nije potrebno ime klijenta, korisnički agent, provajder, OAuth metoda ili model. Zakup posjeduje vezu, a ne model, tako da promjena modela zadržava vezivanje dok veza ostaje uobičajeno prihvatljiva. Pravila normalnog modela, kvote, zdravlja, hlađenja i liste dozvoljenih ostaju mjerodavna i mogu prenijeti istu generaciju na drugu besplatnu kvalifikovanu vezu.

Životni ciklus je `POST /api/v1/session-leases` sa JSON akcijama `acquire`, `renew` i `release`. Zahtjevi upravljanog zaključivanja predstavljaju neprozirnu `X-OmniRoute-Lease-Owner` vrijednost i točan `X-OmniRoute-Lease-Generation`. Vlasnik koristi `vlo_` praćen 43 base64url karaktera; pohranjuje se samo njegov SHA-256 hash. Svaka konačna dispečerska ograda također povezuje autentificirani API ključ ID i aktivnu vezu ID. Zaglavlja kontrole zakupa su uklonjena iz dnevnika, zadržanih snimaka zahtjeva i zaglavlja izvršitelja uzvodno.

Ako uobičajeno usmjeravanje ima prihvatljive upravljane kandidate, ali je svaki slobodni kandidat zauzet stranim aktivnim zakupom, OmniRoute vraća HTTP `429`, kod zakupa-kapaciteta-nedostupan, stanje čekanja na kapacitet i ograničeni `Retry-After` izveden iz najranijeg relevantnog isteka. Uobičajena prazna podobnost nije rasprava o zakupu i zadržava postojeću semantiku greške rutiranja.

Povezani mehanizmi ostaju odvojeni:

- Zauzetost OAuth sesije je procesna lokalna meka distribucija za OAuth račune.
- Semafori računa daju dozvole za istovremenost zahtjeva i završavaju kada se zahtjev završi.
- Ekskluzivni zakupi upravljanih sesija su trajno vlasništvo tokom životnog ciklusa sa generacijskom ogradom.

---

## 3. Blokada modela

**Opseg:** trojka provajder + veza + model.

**Opseg ključa prema statusu:** status greške određuje u koji ključ blokada upisuje
`resolveLockoutScope()` u `open-sse/services/accountFallback/exactModelLock.ts`:

- `429` / `403` / `402` — signal kvote ili prava — zaključava **porodicu kvote**:
  za codex čitav opseg `codex` / `spark` (svaki `gpt-5*` model te
  veze), a za druge provajdere `getQuotaScopedModelForProvider()`.
- `404` zaključava osnovni model (`getModelLockKey()` sužava `not_found`).
- Bilo koji drugi status — `5xx` greške transporta/servera i OmniRoute-ov
  sintetizovani `502` iz validacije kvaliteta — zaključava samo **tačnu**
  kombinaciju provajdera/veze/modela. Neispravan tok za jedan model nije dokaz
  o kvoti naloga; prije ovog pravila jedan prazan odgovor na
  `codex/gpt-5.6-luna` uklanjao je svaki `gpt-5*` model te veze iz
  usmjeravanja na 2–30 min (uz eskalaciju), dok je njena kvota ostajala
  netaknuta.
- Eksplicitna opcija `scope` pozivaoca uvijek ima prednost (Antigravity prosljeđuje `"exact"`).

**Svrha:** izbjeći onemogućavanje čitave veze kada je nedostupan ili ograničen kvotom samo jedan model.

**Primjeri:**

- Provajderi s kvotom po modelu koji vraćaju 429
- Lokalni provajderi koji vraćaju 404 za jedan nedostajući model
- Neuspjesi dozvola specifični za provajdera/režim/model (npr. Grok režimi)

**Implementacija:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Kontrolna tabla vremena hlađenja modela (v3.8.0)

UI: Postavke → Vremena hlađenja modela (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Navodi aktivne blokade sa: provajderom, vezom, modelom, razlogom i expiresAt. Operateri mogu ručno ponovo omogućiti model iz kartice.

**REST API:**

- `GET /api/resilience/model-cooldowns` — navodi aktivne blokade
- `DELETE /api/resilience/model-cooldowns` — ručno ponovno omogućavanje. Tijelo: `{provider, connection, model}`. Autentifikacija: management.

### Upravljač vremenima hlađenja

UI: Nadgledanje → Upravljač vremenima hlađenja (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Jedna stranica za svaku vezu koja je izvan usmjeravanja zbog prolaznog razloga, umjesto
otvaranja stranice svakog provajdera. Navodi vremena hlađenja veza, blokade modela i terminalna
stanja, briše ih po vezi, za izabrane veze ili za sve veze provajdera,
te uređuje najčešće podešavana pravila vremena hlađenja: `streamStallCooldown.enabled` i osnovno
vrijeme hlađenja `connectionCooldown` za OAuth / API ključ, kao i maksimalni broj koraka
povratnog čekanja (čuva se putem `PATCH /api/resilience`). Terminalna stanja (`banned`, `expired`, `credits_exhausted`) su
navedena, ali se ovdje nikada ne brišu.

Kartica **Pravila vremena hlađenja za greške** na istoj stranici uređuje pravila grešaka operatera
(`settings.providerErrorRules`) i podrazumijevane rezervne vrijednosti po provajderu
(`settings.providerErrorDefaults`) putem `PATCH /api/settings` — pogledajte „Pravila koja je
proglasio operater“ u odjeljku §7 za način njihovog podudaranja. Trajanja su Podrazumijevano (bez izričitog vremena hlađenja), 30 min,
1 h, 5 h, 24 h ili prilagođeno od 1 do 43.200 minuta (30 dana).

**REST API** (`src/lib/resilience/cooldownManager.ts`, autentifikacija: management):

- `GET /api/resilience/cooldowns[?provider=]` — veze sa statusom, preostalim vremenom hlađenja,
  nivoom povratnog čekanja, posljednjim tipom greške i blokadama modela (bez akreditiva)
- `POST /api/resilience/cooldowns` — tijelo `{connectionIds: string[]}` ili
  `{all: true, provider?}`; vraća `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### UI postavki blokade i oporavak smanjenjem nakon uspjeha (v3.8.23)

Blokada modela prešla je iz uvijek uključenog, hardkodiranog ponašanja u potpuno podesivu,
opcijsku funkciju sa vlastitom karticom postavki i putem oporavka koji sam otklanja probleme.

**Kartica postavki:** Postavke → Blokada modela
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
Ovo se **razlikuje** od kartice samo za čitanje `ModelCooldownsCard` iznad (koja samo
_nabraja_ aktivne blokade) — nova kartica _podešava parametre_. Podrazumijevane vrijednosti
nalaze se u `DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`):

| Postavka                | Podrazumijevana vrijednost       | Značenje                                                                |
| ----------------------- | -------------------------------- | ----------------------------------------------------------------------- |
| `enabled`               | `false`                          | Glavni prekidač — blokada modela je **podrazumijevano isključena**.     |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Statusi uzvodnog sistema koji se računaju kao greška opsega modela.     |
| `baseCooldownMs`        | `120_000` (120 s)                | Početno trajanje blokade nakon prvog neuspjeha.                         |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Ograničenje eskaliranog vremena hlađenja.                               |
| `maxBackoffSteps`       | `10`                             | Maksimalan broj koraka eskalacije eksponencijalnog povratnog čekanja.   |
| `useExponentialBackoff` | `true`                           | Da li ponovljeni neuspjesi eksponencijalno povećavaju vrijeme hlađenja. |

Postavke se čuvaju putem uobičajenog skladišta postavki i provjeravaju prema šemi
postavki otpornosti; kartica ograničava `baseCooldownMs`/`maxCooldownMs`
(uz `maxCooldownMs ≥ baseCooldownMs`) i `maxBackoffSteps`.

**Oporavak smanjenjem nakon uspjeha:** oporavak se **ne** zasniva isključivo na isteku vremena. Zdrav
odgovor smanjuje broj neuspjeha modela, tako da model koji se oporavio
usred perioda prestaje eskalirati (i briše se) prije isteka svog tajmera. Nakon uspješne
kombinacijske mete, `open-sse/services/combo.ts` poziva `decayModelFailureCount()`
(`open-sse/services/accountFallback.ts`), što **prepolovljuje** sačuvani
`failureCount` (`Math.floor(failureCount / 2)`); kada dosegne `0`, unos blokade se u potpunosti
briše. Suprotna funkcija `recordModelLockoutFailure()`
povećava broj (i eskalira vrijeme hlađenja) nakon neuspjeha unutar prozora eskalacije. Ovo smanjenje nakon uspjeha predstavlja dodatak običnom isteku tajmera —
bilo koji od ta dva puta može ponovo omogućiti model.

### Cooldown modela Cross-Key (uključenje, isključeno prema zadanim postavkama)

**Opseg:** + model provajdera, na svakom connection/key tog provajdera.

**svrha:** zaustaviti množenje jednog prolaznog uzvodnog prekida sa veličinom grupe ključeva. Kada nekoliko različitih ključeva provajdera odgovori na isti model sa prolaznom greškom servera, rotiranje kroz preostale ključeve samo spaljuje svaki pokušaj istog neuspjeha. Jednom kada se čuvar otkači, hladi model na ALL ključevima na kratak period, tako da rutiranje odmah napreduje do srodnog modela ili cilja; ostali modeli kod istog provajdera ostaju kvalifikovani.

**Implementacija:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), snimljeno iz `markAccountUnavailable()` u `src/sse/services/auth.ts`, konsultirano od `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` u `open-sse/services/accountFallback.ts`, i očišćeno od `clearModelLock()`, `decayModelFailureCount()` (zdrav odgovor) i `clearAllModelLockouts()`. `scanTransientModelLock()` i kombo pomoćnik za hlađenje klasifikuju razlog `cross_key_model_cooldown` kao prolazan za kratka čekanja na ponovni pokušaj kombinacije.

**Invarijante:**

- Isključeno osim ako `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (zadano `false`).
- Putovanja samo nakon >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (zadano `2`)** različita** `connectionId` s ne uspijeva isti `(provider, model)` sa kvalifikujućim statusom unutar `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (podrazumevano `120000`).
- Jedan ključ koji više puta pokvari nikada ga ne aktivira; prozor kvara se resetuje kada dođe do prekida hlađenja.
- `429` se nikada ne računa, čak i ako je na listi; prihvataju se samo prolazni 5xx kodovi (podrazumevano `502,503,504`).
- Trajanje hlađenja je `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (podrazumevano `45000`); expiry je lijen i zastarjeli failures/entries se smanjuju pri čitanju i pisanju, s ograničenom mapom tako da stanje ne može propuštati memoriju.
- Opcioni filter provajdera: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (kanonski ID-ovi razdvojeni zarezima, poništiti = sve dobavljače).

Regresioni čuvar: `tests/unit/cross-key-model-cooldown.test.ts`.

**Stanje:** blokade se čuvaju **u memoriji** (mape `Map` po procesu
`ModelLockoutEntry`, indeksirane prema `provider:connectionId:model`, dok su blokade s
tačnim opsegom indeksirane prema `provider:connectionId:exact:model`), a ne u
bazi podataka — gube se pri ponovnom pokretanju. _Postavke_ se čuvaju; aktivno
_Stanje blokade_ je prolazno.

---

## 4. Quota-Share Concurrency Control (v3.8.36)

Nalozi za pretplatu (GLM, MiniMax, itd.) često prihvataju samo ~ 1–3 istovremena zahteva; prekoračenje toga pokreće 429s i hlađenje. Ovo je akutno pod** kvota-udio** (`qtSd/…`) kombinacije, gdje nekoliko API ključeva dijeli jedan upstream račun. Tri sloja štite zajednički račun od poplave.

### Ograničenje konkurentnosti po vezi (`max_concurrent`)

Svaka veza provajdera može deklarisati `max_concurrent` plafon (`provider_connections.max_concurrent`, postavljen u modalnoj vezi / API / DB). Ostavite ga praznim bez ograničenja. Ovo je jedno dugme koje pokreće sloj serijalizacije ispod — ga postavlja na stvarnu konkurentnost naloga (npr. GLM ~ 1, MiniMax ~ 2).

U kombinaciji sa naređenom strategijom, cilj čije su sve veze na svom vrhu se prebacuje dok drugi cilj može poslužiti zahtjevu. Kada korak ne imenuje vezu, strategija naloga provajdera bira između veza koje još uvek imaju slot. Kada niko ne može, ili kada kombinacija ima jedan cilj, korak koji ne imenuje vezu čeka utor. Korak koji imenuje svoju vezu, ili da se strategija proširuje na jedan cilj po vezi, ne čeka osim ako njegov provajder nema svoj vlastiti red čekanja naloga: kada se svaki korak preskoči na ovaj način, odgovor je `429 concurrency_limited`. Sa `queueDepth` iznad `0` u kombinaciji, obje vrste koraka čekaju do `queueTimeoutMs` za utor prije nego što se kombinacija nastavi.

### Ograničenja istodobnosti po modelu (`modelConcurrency`)

Veza može dodatno deklarirati tačne gornje granice konkurentnosti po modelu unutar svoje `rateLimitOverrides` mape:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Postavite u modalnu vezu (** Ograničenje brzine nadjačava → ograničenja istodobnosti po modelu** , jedan `model=cap` po redu) ili preko `PATCH /api/providers/[id]` sa istim JSON oblikom. Ključna semantika:

- **Širom konekcije nasuprot specifičnom modelu:** `maxConcurrent` ostaje zajednički plafon za cijelu vezu. Kada se primjenjuju oba, oba gejta se dobijaju atomski u istoj kompozitnoj kapiji (`global → provider → account → model`); efektivno ponašanje je stroža primjenjiva granica.
- **Tačno podudaranje modela i ključa:** ključ je niz modela koji se prosljeđuje izvršiocu nakon rezolucije rutiranja — obično je goli uzvodni id modela (`glm-5`), a ne `provider/model` alias na strani klijenta (`zai/glm-5` ne odgovara `glm-5`). Vrijednosti su pozitivni cijeli broj istovremenih zahtjeva.
- **Lokalno čekanje u redu, bez otkrivanja:** suvišni zahtjevi u redu čekaju lokalno sa postojećom queue/timeout semantikom (ukucane greške pri prijemu `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` ). OmniRoute ne otkriva niti zaključuje politiku upstream — primjenjuje točne gornje granice koje je konfigurirao operater. Zasićena kapija modela nikada ne onemogućava dobavljača i nikada ne stvara trajno zaključavanje modela; upstream 429/cooldown/fallback ponašanje ostaje backstop greške.
- **Po konekciji, opseg po procesu:** caps su po vezi sa bazom podataka i drže se u memoriji, tako da dvije veze koje ponovno koriste isti uzvodni API ključ ne koordiniraju jedna s drugom.
- **Nekonfigurirano znači nepromijenjeno:** izostavljanje karte (ili ostavljanje polja kontrolne table prazno) ne dodaje vrata modela. Primjer konfiguracije bez potvrđivanja ograničenja univerzalnog dobavljača:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Ograničenje dnevnog zahtjeva po konekciji (`rpd`)

`rateLimitOverrides.rpd` ograničava koliko zahtjeva za chat konekcija šalje dnevno. Postavite u modalnu vezu (** Ograničenje brzine poništava → RPD** ) ili kroz API; `0` ili prazno polje znači da nema ograničenja:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Poništi:** `rolling` (podrazumevano) broji poslednja 24 sata; `fixed` počinje novi dan u `rpdResetTime` (UTC, default `00:00`).
- **prozor:** `rpdWindowHours` (1–24, zadano 24) skraćuje period koji pokriva kapa. Rolling broji toliko sati unazad. Prozori fiksnog brojanja te dužine od `rpdResetTime` i počinju tamo svaki dan: `5` od `00:00` se resetuje u 05, 10, 15, 20 i 00 h.
- **šta se računa:** svaki pokušaj ćaskanja predat provajderu, neuspjeli i testovi modela kontrolne ploče su uključeni. Zahtjev koji lokalni red odbije vraća svoj slot.
- **na kapu:** veza dobija `rate_limited_until` = svoj sljedeći reset, a zahtjev ide na drugi račun ili kombinirani cilj. Ako ništa ne ostane, klijent dobija grešku ograničenja brzine. To je lokalno odbijanje: nema kvara prekidača, nema blokade modela.
- **Mijenjam kapu** podiže pauzu koju je stari napisao i nastavlja brojati. Duže hlađenje koje je postavio provajder nikada se ne skraćuje ili podiže.
- **Ponovno pokretanje:** Brojevi se čuvaju u `key_value` (imenski prostor `rpdCounters`), zapisuju se u roku od 15 sekundi i nakon isključivanja.

### Serijalizacija zahtjeva za dijeljenjem kvote

Kada otpremanje dijeljenja kvote cilja vezu koja deklarira pozitivan `max_concurrent`, istovremeni zahtjevi za to** račun** se serijaliziraju kroz semafor po konekciji (ključ `qsconn:<connectionId>`): višak zahtjeva** čekati u redu** umjesto da poplavi račun. Jeste** fail-open** — zasićeni red čekanja ili vremensko ograničenje se nastavlja bez slota umjesto da ikada odbije zahtjev koji se može otpremiti. Uključi** Postavke → Otpornost → Konkurentnost dijeljenja kvote po konekciji** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, podrazumevano uključeno). Bez `max_concurrent` capa ponašanje je nepromijenjeno.

> Gate za usmjeravanje kvote dijeljenja (`selectQuotaShareTarget`, DRR + P2C) je sam po sebi otvoren za neuspjeh i samo _depriorizira_ at-cap vezu — sa spremištem jedne veze koje ne može čvrsto ograničiti, tako da je ovaj semafor ono što zapravo sadrži poplavu.

### Kombinovani pokušaj ponovnog hlađenja svjestan hlađenja

Za svaku kombinovanu strategiju osim round-robin, fuzije i cevovoda (kada je omogućeno), zahtjev koji bi kristalizirao 429 za SHORT prolazno hlađenje čeka ga i ponovo šalje umjesto vraćanja 429 — ovo pokriva prozore TPM/RPM klase Gemini (~ 60-ih ponovnih pokušaja-modeleg com na multibo-modeleg com). Kombinacija od 2 modela dostiže ograničenje stope po modelu. Ograničeno `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) u** Postavke → Otpornost** ; `COMBO_COOLDOWN_WAIT_*` env vars postavlja zadane vrijednosti dok se vrijednost ne spremi tamo. Nikada ne čeka na `quota_exhausted` (zaključan do ponoći) ili auth/not-found razloge. Sa `comboTimeoutMs` postavljenim, čekanje koje se ne može završiti prije tog roka ne počinje (#18998): kombinacija odmah odgovara svojim terminalnim odgovorom umjesto `COMBO_TIMEOUT` 504.

Meta čije je zaključavanje ponestalo dok je sporija meta još uvijek odbijala je već slobodna, tako da kombinacija odmah započinje dodatni krug umjesto da čeka sporiju. Dodatni krug se ne računa u `maxAttempts`, ali se njegovi pozivi računaju u `maxGlobalAttempts`. Ako ne uspije, sljedeće čekanje je za ciljeve koji su još uvijek bili zaključani kada je započeo, i to čekanje se računa. Nema dodatnog kruga kada nije dozvoljeno čekanje, ili kada `comboTimeoutMs` ostavi manje vremena nego što je bilo potrebno za posljednju rundu.

Round-robin i dalje koristi ovo čekanje za okret native-Codexa zakačen na jednu vezu.

Kombinacija se može isključiti sa `config.comboCooldownWaitEnabled: false`. Samo doslovni `false` onemogućuje ova dijeljena kombinirana čekanja (hlađenje nakon otpreme i circuit-open/model-lock čekanja prije otpreme) i njihovo produženje praga vremena čekanja-budžeta. Nedostaje ili `true` čuva globalnu politiku; `true` ne može omogućiti globalno onemogućeno čekanje. Eksplicitni `targetTimeoutMs` i dalje pobjeđuje. Ovo odbijanje ne mijenja odvojeno čekanje prije otpreme native-Codex-a.

Ista kapija pokriva slučaj prije otpreme (#16319): kada se svaka meta kombinacije preskoči prije nego što se napravi bilo kakav pokušaj jer se njen model nalazi u kratkom prolaznom zaključavanju, putanja bez pokušaja čeka zaključavanje ispod istih stropova i ponovno se šalje, umjesto da odgovori na `503 ALL_TARGETS_SKIPPED` bez nagoveštaja. Kada nije dozvoljeno čekanje (plafon, pokušaj ili budžet je iscrpljen, ili je funkcija isključena), odgovor terminala se nadogradi na `429 rate_limit_error` koji nosi `retry_after` / `reset_at` od najranijeg isteka prolaznog zaključavanja; quota, auth i not-found brave zadržavaju 503 bez nagoveštaja.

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

## 5. Kontrola prijema u red zahtjeva (v3.8.49 · issue #6593)

**Opseg**: lokalni red ograničenja brzine po provideru+konekciji (`open-sse/services/rateLimitManager.ts`,
zasnovan na Bottlenecku), jedan sloj ispod gornja tri mehanizma.

**`maxWaitMs` ograničava čekanje u redu; `executionMaxWaitMs` ograničava izvršavanje.**
Ovo dvoje je namjerno odvojeno, i ni jedno ne utječe na drugo.

`resilienceSettings.requestQueue.maxWaitMs` je **budžet čekanja u redu**: pokriva
čekanje na slot providera, a zatim boravak u stanju QUEUED, a njegov tajmer se
poništava u trenutku kada posao napusti QUEUED i počne se izvršavati
(`rateLimitManager.ts`, `wrappedFn`). Zahtjev koji ga prekorači nikad ne stiže do
upstreama. Zadana vrijednost je 30000ms, zadana putem `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS`
u `src/lib/resilience/settings.ts` i fiksirana putem
`tests/unit/ratelimit-admission-control-6593.test.ts`, tako da promjena te vrijednosti
čini taj test crvenim umjesto da ovaj paragraf tiho zastari.

`resilienceSettings.requestQueue.executionMaxWaitMs` je ono što Bottleneck
prima kao `expiration` posla, čiji tajmer počinje tek nakon slanja na izvršavanje. To je
sigurnosna granica za izvršioce bez vlastitog upstream timeouta, i podiže se
na vlastiti fetch-start timeout izvršioca kada je on duži, tako da ne može
prekinuti zdrav odgovor u toku. Zadana vrijednost je 600000ms (10 min).

Upuštanje budžeta reda u `expiration` je ono što je nekada ubijalo ne-inkrementalne
gatewaye usred obrade — oni legitimno rade minutama prije prvih bajtova —
i zato se expiration prikazuje kao `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504), dok budžet reda nosi
kod timeouta reda. Poništite bilo koji putem `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) ili nadzorne ploče
(**Settings → Resilience**). Oba se pri normalizaciji ograničavaju na raspon 1ms–24h.

**Prioritet, za oba:** env varijabla daje samo _zadani_. Vrijednost
sačuvana u `resilienceSettings.requestQueue` (nadzorna ploča / API patch, pohranjena
u `key_value`) ima prednost nad njom, a vrijednost po konekciji
`rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` ima prednost nad tom. Postavljanje
env varijable na deploymentu koji već ima sačuvanu vrijednost stoga
ne mijenja ništa — umjesto toga očistite ili ažurirajte sačuvanu postavku.

Boravak u redu ograničen je sa `maxWaitMs`; `maxQueueDepth` ispod ograničava koliko
pozivalaca smije biti u redu istovremeno.

**Ponovni pokušaji navedeni u tijelu odgovora: tempiranje naspram blokade.** Tijelo odgovora 429 može
navesti vlastito čekanje (Gemini `RetryInfo.retryDelay`, tekst "retry after Ns"), što
`updateFromResponseBody` čita. Čekanje koje stane u `maxWaitMs` konekcije
je tempiranje: limiter prazni svoj rezervoar toliko dugo, a pozivi u redu se
šalju na izvršavanje kada se ponovno napuni. Čekanje duže od `maxWaitMs` nije nešto što
red može iščekati — Gemini odgovara na iscrpljenu dnevnu kvotu sa
`retryDelay: "86399s"`. Proslijeđeni `Retry-After` na obnovljenom 429 (#16528)
već tjera fallback mehanizam da zaključa model za taj period, ali pauziranje
limitera i zbog njega i dalje bi blokiralo svaki poziv koji stigne do ključa rano
(nakon resetovanja otpornosti, na primjer) za cijeli `maxWaitMs`. Kada takvo čekanje dolazi iz tipiziranog Google `RetryInfo`
detalja (`google_rpc_retry_info` porijeklo) i limiter ključa je
već ograničen na model (vidi `getLimiterKey`), 429 postaje blokada
modela na toj konekciji (`lockModelForLongBodyRetry` u
`open-sse/services/rateLimitManager/bodyRetryPause.ts`, ograničeno na 24h), a
limiter ostaje nepauziran. Izbor naloga preskače tu blokadu putem
`isModelLocked()`, a isto radi i pre-dispatch kapija kombinacije za ciljeve pričvršćene na
konekciju. Na antigravityju, čiji je limiter po porodici kvota, blokada je
na tačnom modelu, kao i njegove ostale blokade kvota. Ime koje je klijent zatražio
također se zaključava kada ga je alias razriješio na taj model, jer te provjere koriste
zatraženo ime; zaključava se tačno (`lockExactModel`), tako da alias koji
prelazi granicu porodice kvota antigravityja ili opseg codexa nikada ne zaključava svoj vlastiti.
Prozna naznaka, netipizirani `retryDelay`, ili
limiter dijeljen cijelom konekcijom zadržavaju pauzu. Kada limiter koji je put 429 upravo obnovio
stvarno pauzira, pozivalac čije preostalo vrijeme u redu istječe
prije pauze se odmah odbija kodom timeouta reda
(`checkLimiterPause`), umjesto da to vrijeme iščekuje; zabilježeni kraj je
usklađen prije nego što se limiter izgradi, tamo gdje Bottleneck pokreće svoj sat osvježavanja,
i svaka kasnija promjena rezervoara ga zaboravlja. Pokriveno sa
`tests/unit/rate-limit-long-body-retry-lockout.test.ts` i
`tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — opcionalno ograničenje prijema (novo).** `resilienceSettings.requestQueue.maxQueueDepth`
ograničava koliko zahtjeva smije stajati u redu (još nisu poslani na izvršavanje) za jednu
kombinaciju provider+konekcija istovremeno. Kada red već sadrži `maxQueueDepth`
zahtjeva, novi zahtjev se brzo odbija tipiziranom greškom
`code: "RATE_LIMIT_QUEUE_FULL"` **prije** nego što uopće stigne do `limiter.schedule()`
— tako da je odbijanje jeftino i dešava se prije bilo kakvog downstream
rada kompresije prompta / prevođenja za taj zahtjev. Zadano `0` =
onemogućeno, čime se čuva postojeće ponašanje neograničenog reda; ograničeno na 0–100000.
Poništite putem `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) ili
`resilienceSettings.requestQueue.maxQueueDepth` (nadzorna ploča/API patch).

Sama provjera prijema je čista funkcija
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), tako da
se može jedinično testirati bez stvarnog Bottleneck limitera.

> RFC koji je otvorio #6593 također je predložio zastavicu `bypassCompressionOnRateLimit`. Pipeline `open-sse/services/compression/` u ovom repozitoriju predstavlja kompresiju prompta/konteksta na odlaznom LLM zahtjevu (`chatCore.ts`, oko bloka `resolveCompressionSettings`/`selectCompressionStrategy`), a ne HTTP kompresiju odgovora na sintetizirana 429 tijela — ne postoji odgovarajuća putanja koda za doslovnu zastavicu zaobilaženja. Taj korak kompresije prompta također se trenutno izvršava _prije_ `withRateLimit()` u pipeline-u zahtjeva, pa je preuređivanje radi preskakanja tog koraka pri odbijanju zbog popunjenog reda zasebna, veća izmjena od opsega ovog issue-a; namjerno **nije** implementirana ovdje i ostavljena je kao naknadni zadatak ako ušteda CPU-a opravdava rizik preuređivanja.

### Sigurnosna mreža automatskog uključivanja rate-limita i zaštita konekcija (`rateLimitProtection`)

**Sigurnosna mreža automatskog uključivanja** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, zadano `true`):
Po zadanome, OmniRoute automatski uključuje zaštitu reda čekanja za rate-limit za sve aktivne konekcije API-key provajdera (`getProviderCategory(provider) === "apikey"`). To osigurava da dolazni zahtjevi prema osjetljivim upstream API ključevima budu stavljeni u red čekanja i prigušeni kroz Bottleneck, umjesto da u naletima izazovu upstream 429 greške. Sigurnosna mreža može se nadjačati putem varijable okruženja `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` je isključuje, `true`/`1`/`on` je prisilno uključuje), što ima prednost nad trajno sačuvanom postavkom na nadzornoj ploči (**Postavke → Otpornost** / `PATCH /api/resilience`).

**Semantika polja `rateLimitProtection` po konekciji:**
Zaštita od rate-limita po konekciji prati se putem boolean polja `rateLimitProtection` na konekcijama provajdera (trajno pohranjenog kao `rate_limit_protection` u SQLite):

- **Eksplicitno uključeno (`rateLimitProtection === true`)**: Zaštita od rate-limita je eksplicitno omogućena za ovu konekciju, bez obzira na kategoriju provajdera ili je li sigurnosna mreža automatskog uključivanja uključena.
- **Eksplicitno isključeno (`rateLimitProtection === false`)**: Isključuje eksplicitnu zaštitu, ali **ne** izuzima aktivnu API-key konekciju iz globalne sigurnosne mreže automatskog uključivanja. U `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`), `false` i `undefined` su ekvivalentni: samo se `rateLimitProtection === true` tretira kao eksplicitno nadjačavanje. Ako je `rateLimitProtection` `false` (ili nije postavljeno), aktivna API-key konekcija i dalje zadovoljava uvjet automatskog uključivanja i ostaje zaštićena od rate-limita.
- **Nema isključivanja po konekciji**: Operator trenutno ne može izraziti "ova jedna aktivna API-key konekcija mora raditi bez zaštite reda čekanja za rate-limit" dok automatsko uključivanje ostaje aktivno za ostale. Da bi API-key konekcije radile potpuno bez redova čekanja za rate-limit, sigurnosna mreža se mora isključiti globalno (`RATE_LIMIT_AUTO_ENABLE=false` ili `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Podržane putanje za pisanje:**

- **`POST /api/rate-limits`**: Podržana administratorska putanja za pisanje kojom se mijenja `rateLimitProtection` za konekciju (`{ connectionId: string, enabled: boolean }`). Poziv s `enabled: true` uključuje eksplicitnu zaštitu; poziv s `enabled: false` uklanja eksplicitnu zaštitu (iako aktivne API-key konekcije ostaju pokrivene globalnom sigurnosnom mrežom ako je automatsko uključivanje uključeno).
- **`PUT /api/providers/[id]`**: Namjerno **ne** prihvata niti mijenja `rateLimitProtection` (#11278). Ažuriranje metapodataka konekcije provajdera putem `PUT /api/providers/[id]` nikada neće promijeniti trajno pohranjeno stanje zaštite od rate-limita.

---

## 6. Nadzor protoka sporog toka (#9709)

Opcioni `resilienceSettings.streamRecovery.throughputWatchdog` guard detektuje uzvodno koji još uvijek šalje komade, ali proizvodi pomoćni izlaz ispod konfigurirane stope korisnog izlaza. Namjerno se razlikuje od vremenskog ograničenja mirovanja: otkucaji srca i metapodaci ne resetuju ni tajmer i ne računaju se kao napredak. Takođe se razlikuje od roka za težak pokušaj (#9153), koji ostaje apsolutni sigurnosni plafon bez obzira na kvalitet izlaza.

Watchdog-u je potreban period zagrijavanja nakon kojeg slijedi potpuni pokretni prozor prije nego što može prekinuti. On broji delte teksta iz dovršetka ćaskanja i odgovora API izlaznih događaja (konzervativni UTF-8 bajt proxy), zanemaruje događaje samo za upotrebu i prazne događaje i suspenduje prosuđivanje dok su događaji pozivanja alata ili rasuđivanja u toku. Po defaultu je onemogućen i može se omogućiti pomoću `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (ta env vrijednost postavlja samo zadani — a sačuvani `resilienceSettings.streamRecovery.throughputWatchdog.enabled` boolean pobjeđuje; pogledajte napomenu o prioritetu env-vs-dashboard na vrhu ovog vodiča); prozor, zagrijavanje, minimalna brzina i minimalni mjerljivi izlaz su ograničeni normalnim slojem normalizacije postavki otpornosti.

Kada je omogućeno, prekid nadzora se primjenjuje samo na aktivni pokušaj upstream. Prije bilo kojeg klijenta vidljivog bajta, postojeća staza ranog oporavka istog računa može ponovo otvoriti pokušaj. Nakon urezivanja, stream se nikada ne reproducira slijepo; samo postojeći siguran ugovor o nastavku srednjeg toka može spojiti sufiks. Finalizacija ostaje jednokratna, tako da se obračun upotrebe i izdavanje semafora ne dupliraju.

---

## 7. Ponovno postavljanje statusa upstreama (pogrešno navedene greške kvote)

**Opseg:** jedan upstream gateway koji prijavljuje privremenu iscrpljenost kvote s pogrešnim HTTP statusom.

**Svrha:** ispraviti obmanjujući status PRIJE klasifikacije, kako bi downstream potrošači (fallback engine, combo agregacija, odgovor klijentu) vidjeli stvarnu mogućnost ponovnog pokušaja greške.

Neki gatewayi signaliziraju PRIVREMENU iscrpljenost kvote HTTP statusom koji ne
dozvoljava ponovni pokušaj. `agentrouter.org` vraća `403` (ponekad `400`) s
kineskim tijelom (`用户额度不足` / `额度不足`) umjesto standardnog `429`. Klijenti
kao što je Claude Code tretiraju `403` kao trajnu grešku i prekidaju sesiju, a
bez ispravke bi ga fallback engine klasifikovao kao `AUTH_ERROR` umjesto kao
događaj kvote.

**Implementacija:**

- Registry + matcher: `open-sse/config/upstreamStatusRestatement.ts` — lista pravila po dobavljaču (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), koja se podudara preko `applyStatusRestatement()`.
- Mjesto poziva: blok `providerFailure:` u `open-sse/handlers/chatCore.ts`
  (oko linije 3654), odmah nakon što `parseUpstreamError()` obradi upstream
  odgovor s HTTP statusom greške (`!providerResponse.ok`) i prije pokretanja
  bilo kakve klasifikacije, tako da svaki downstream potrošač vidi ispravljeni
  status. Greške ugrađene unutar `200` SSE streama slijede zaseban, kasniji put
  parsiranja streama i danas **nisu** obuhvaćene ovom tačkom proširenja — to je
  poznato ograničenje, koje za sada nije potrebno za pogrešan status kod
  agentroutera (koji se pojavljuje kao HTTP status greške).
- Mogućnost ponovnog pokušaja: `429` se nalazi u
  `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`),
  pa ponovno postavljena greška nosi stvarni prozor za ponovni pokušaj umjesto
  da se pojavi kao neaktivni `403`.
- Sintetički `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) samo
  je ono što ponovno postavljeni odgovor saopštava **klijentu**; to samo po sebi
  nije interno trajanje hlađenja/blokiranja konekcije — njime zasebno upravlja
  mehanizam koji stvarno obrađuje ponovno postavljenu grešku (eskalirajući
  backoff Connection Cooldowna, §2, osnovnih `3s` za providere API ključeva; ili
  Model Lockout, §3, za providere kvote po modelu kao što je agentrouter).
  Router interno može postati spreman za ponovni pokušaj prije isteka prozora od
  60s koji oglašava klijentu — to je namjerno dodatno vrijeme, a ne greška.

Trajne greške (agentrouterov `无权访问模型` — nema pristupa ovom modelu) NIKADA
se ne postavljaju ponovo: `excludeMarkers` poništava pravilo čak i kada
`textMarkers` pronađu podudaranje, pa greška zadržava svoj izvorni status i
ništa je ne pokušava ponovo zauvijek. Pravilo klasifikacije odgovarajućeg
providera (`agentrouter-model-access-denied` u
`open-sse/config/providerErrorRules.ts`: `reason: "auth_error"`,
`scope: "model"`, deklarisano osnovno hlađenje od `6h`) provjerava
`checkFallbackError` (`open-sse/services/accountFallback.ts`)
_prije_ generičkog ranog povratka kategorije API ključa `FORBIDDEN`, uz uslov
`honorsRuleLockScope(provider)` (#10334 — trenutno isključivo agentrouter putem
dozvoljene liste `HONORS_RULE_LOCK_SCOPE_PROVIDERS` u
`providerErrorRules.ts`). Deklarisano hlađenje od 6h ovog pravila prosljeđuje se
kao `fallbackResult.baseCooldownMs`, ali se i dalje koristi postojeći put
blokiranja po modelu za kvotu po modelu (`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`, koji je u #10334 izmijenjen samo u pogledu izvora
trajanja hlađenja): ograničava se na vrijednost `mlSettings.maxCooldownMs`
operatera (podrazumijevano `1_800_000ms` / 30min), kao i svako drugo blokiranje
modela, a _sačuvani razlog blokiranja_ ostaje postojeći hardkodirani
`"forbidden"`, a ne `"auth_error"` iz pravila — od početka do kraja uvažava se
samo trajanje hlađenja, ne i string razloga. Sama konekcija ostaje aktivna;
sestrinski modeli na istoj konekciji nisu pogođeni.

Ponovno postavljene greške kvote (`额度不足`) u produkciji dolaze do pravila
providera (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`,
`scope: "connection"`, bez sopstvenog deklarisanog hlađenja — primjenjuje se
podrazumijevani skalirani backoff sloja za trajno čuvanje). Od #10334,
`scope` u `ProviderErrorRuleMatch` SE koristi od početka do kraja, ali **samo**
za providere na dozvoljenoj listi `HONORS_RULE_LOCK_SCOPE_PROVIDERS`
(`providerErrorRules.ts` — danas samo `"agentrouter"`, uz provjeru putem
`honorsRuleLockScope()`). Za svaki drugi provider `scope` ostaje informativan,
tačno kao i prije #10334. `checkFallbackError` izlaže opseg podudarnog pravila
kao `fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) je zajednička zaštita koja potvrđuje da je
`ruleScope` zaista sigurno uvažiti kao signal na nivou cijele konekcije koji se
sam oporavlja (opseg `"connection"`, razlog `quota_exhausted`, nikada
`permanent`, nikada `creditsExhausted` — zaštita od budućeg uparivanja opsega
`"connection"` s trajnim stanjem naloga). Pozivaju je dva potrošača:

- **Upornost** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): umjesto da pada u provajdera za prolaz** po modelu** lockout grana (agentrouter je `passthroughModels: true` → `hasPerModelQuota()` vraća `true`), primjenjuje** privremeno hlađenje veze** — `testStatus: "unavailable"` + `rateLimitedUntil`, nikada status terminala (`credits_exhausted`/`banned`/`expired`) — tako da se veza samooporavlja kada hlađenje istekne umjesto da zahtijeva ručno resetiranje akreditiva. Preskočeno za veze sa `disableCooling: true` (#2997): to isključivanje također preskače zaključavanje po modelu, tako da veza ostaje rutabilna (pogledajte "Otkazivanje hlađenja po vezi" ispod).
- **Kombinirano rutiranje istog zahtjeva** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): isti zaštitnik označava vezu sa in-memory `exhaustedConnections` skupom, s ključem `${provider}:${connectionId}`. This only skips a remaining SAME-REQUEST target that _itself already carries that exact `connectionId`_ on its own target object (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` before the `exhaustedConnections` lookup) — a plain model-list combo, where sibling targets carry no pinned `connectionId` of their own and one is only resolved per-dispatch from the response's `X-OmniRoute-Selected-Connection-Id` header, never hits that key match. Za taj uobičajeni slučaj, prava zaštita od preostale noge koja ponovo koristi upravo iscrpljeni račun je NOT ovaj Set — to je sloj postojanosti iznad ( `rateLimitedUntil` veze je sada u budućnosti) u kombinaciji sa ovim istim zaštitnikom koji potiskuje `transientRateLimitedProviders` za neuspjeh (pogledajte "Dvostepeni dizajn" i komentar koda na `isAgentrouterConnectionQuotaScope` granu s tim `combo.ts` un `targetExhaustion.ts`') `allowRateLimitedConnection` force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) pokreće NOT za preostale krake provajdera, tako da se `rateLimitedUntil` filter odabira vjerodajnica (`src/sse/services/auth.ts:1238`) normalno poštuje, a preostali dio ili bira drugu, još uvijek prihvatljivu vezu agenta za ruter ili ne uspijeva bez dostupnih vjerodajnica — samo ne hladi ovu granu.

### Dvorazinski dizajn: ponovno navođenje statusa, zatim klasifikacija

Ponovno navođenje statusa (`upstreamStatusRestatement.ts`) i pravila
klasifikacije providera (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) zasebni su registri koji se oba oslanjaju na
identifikator providera i tekstualne oznake, ali se izvršavaju na različitim
mjestima i služe različitim svrhama: ponovno navođenje rano prepisuje HTTP
status u `chatCore.ts`; pravila klasifikacije biraju rezervni `reason` i
zaključavaju `scope` (`model` / `provider` / `connection`) unutar
`checkFallbackError()` (`open-sse/services/accountFallback.ts`).

Pravila klasifikacije vide samo puni **tekst** greške (potreban za
podudaranje s oznakama u tijelu, kao što je `额度不足`) za providere navedene
na listi dopuštenih `FULL_TEXT_RULE_PROVIDERS` u `providerErrorRules.ts` —
trenutno samo `"agentrouter"`. Za svaki drugi **ugrađeni** provider iz kataloga,
`checkFallbackError` prosljeđuje `getProviderErrorRuleMatch` samo strukturiranu
grešku (`{code, type}`), što je dovoljno za pravila zasnovana na zaglavlju,
statusu ili kodu, ali ne vidi oznake u tekstu tijela. Pomoćnik
`resolveRuleMatchBody()` vrši ovaj odabir: puni tekst greške za providere na
listi dopuštenih, a strukturiranu grešku u suprotnom. Dodavanje **ugrađenog**
providera u `FULL_TEXT_RULE_PROVIDERS` izričito je uključivanje po provideru —
ono postoji kako bi podrazumijevana putanja za svaki provider koji nije na listi
ostala nepromijenjena bajt po bajt.

`scope` pravila (`model` / `provider` / `connection`) zasebna je opcija
uključivanja u odnosu na `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` ga
izlaže samo kao `fallbackResult.ruleScope`, a nizvodni potrošači ga poštuju kao
bilo šta drugo osim informativne oznake samo za providere na listi
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` u istoj datoteci (kontrolisano putem
`honorsRuleLockScope()` — danas samo `"agentrouter"`). Pogledajte „Ponovno
navedene greške kvote“ iznad za objašnjenje šta podudaranje
`scope: "connection"` zapravo radi kada je provider na toj listi dopuštenih.

**#11104 — pravila koja je deklarisao operator zaobilaze obje liste dopuštenih.**
Operator može tokom rada deklarisati pravilo po provideru putem
`settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`)
bez uređivanja ove datoteke. Ograničavanje pravila operatora listama
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — listama čija je
svrha zaštita **podrazumijevanog** ponašanja pravila ugrađenog kataloga — učinilo
bi mehanizam postavki neaktivnim za svaki provider osim onih koji su već
navedeni, jer je deklarisanje pravila već izričito uključivanje od strane
operatora. `resolveRuleMatchBody()` i `honorsRuleLockScope()` najprije
provjeravaju `hasOperatorRuleForProvider()`: provider s pravilom operatora
dobija sirovi tekst greške i njegovo deklarisano `scope` se poštuje, bez obzira
na to pojavljuje li se i na jednoj od lista dopuštenih.

**Pravila koja je deklarisao operator** (`OperatorProviderErrorRule`): svako
pravilo ima opcionalni `status` i opcionalni `match` (običan podstring teksta
greške bez obzira na velika i mala slova, nikad RegExp, tako da ne može
uzrokovati ReDoS), a mora postaviti barem jedno od ta dva. Kada su oba
postavljena, primjenjuje se AND; izostavljeno polje podudara se sa bilo čim,
pa `{match: "insufficient_quota"}` odgovara svakom statusu koji sadrži taj kod.
Pobjeđuje prvo pravilo koje se podudara. `cooldownMs` prihvata najviše 30 dana;
ukupno je dozvoljeno najviše 50 pravila.

**Zadane podrazumijevane vrijednosti za sve slučajeve** (`settings.providerErrorDefaults`, opcionalno, postavlja se putem
`setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}`
sa `cooldownMs` od 1 minute do 30 dana. Podrazumijevana vrijednost primjenjuje se samo kada se nijedno operatorsko pravilo i nijedno pravilo ugrađenog kataloga ne podudara, i samo na greške 402, 403, 408, 429 i 5xx. Greške oblika zahtjeva (400, 404, 409, 413, 422) i samostalne greške 401 zadržavaju vlastitu obradu. Bez eksplicitnog `reason`, razlog se određuje prema statusu, na isti način kao što to radi `classifyError`. Deklarisanje podrazumijevane vrijednosti računa se kao operatorsko pravilo za `hasOperatorRuleForProvider()`, pa se njegov `scope` (podrazumijevano
`"connection"`) poštuje. Efektivni cooldown podrazumijevane vrijednosti je duži od njenog `cooldownMs` i vlastite upute pružaoca za ponovno pokušavanje (`Retry-After`,
`x-ratelimit-reset` ili uputa za reset u tijelu, ista uputa koju engine poštuje kada je postavka connection-cooldown „use upstream retry hints“ uključena),
tako da podrazumijevana vrijednost može produžiti kratku uzvodnu uputu, ali nikada ne može skratiti stvarni reset. Eksplicitno operatorsko pravilo zadržava svoj tačni `cooldownMs`. Ni pravilo ni podrazumijevana vrijednost ne zaobilaze zaštite connection-cooldowna u `markAccountUnavailable`: aktivni, duži cooldown se nikada ne skraćuje, a terminalni status se nikada ne prepisuje. Ugrađeni detektori teksta koji se ranije izvršavaju u `checkFallbackError` (iscrpljeni krediti, dnevna kvota, račun deaktiviran) i dalje imaju prednost za vlastite fraze.

**Poznata praznina — `providerRuleRegistry` se nikada ne provjerava za HTTP 400.**
Grana `BAD_REQUEST` u `checkFallbackError` klasifikuje status 400 isključivo putem vlastitih nizova obrazaca (`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS` itd. u `accountFallback.ts`) i vraća rezultat prije nego što se dođe do grane `configuredRule`/`getProviderErrorRuleMatch` iznad nje.
Ugrađeno pravilo kataloga (ili operatorsko pravilo) sa `status: 400` sintaksno je ispravno, ali se nikada neće aktivirati. Nijedno postojeće pravilo danas ne cilja 400, pa to ne utiče ni na šta u produkciji — ali buduće pravilo za 400 prvo zahtijeva izmjenu ove grane, što je veća promjena od dodavanja pravila (ona ponovo klasifikuje 400 za svakog pružaoca koji se već oslanja na ponašanje nizova obrazaca) i izvan je obuhvata dodavanja pravila za jednog pružaoca.

### Dodavanje novog gatewaya koji pogrešno navodi kvotu

1. Registrujte jedan niz pravila u
   `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`). Neka `textMarkers`
   budu specifični za pružaoca; nikada nemojte ponovo koristiti generičke engleske fraze koje se preklapaju sa
   `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Po želji registrujte pravila klasifikacije u
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) kako biste odabrali odgovarajući opseg zaključavanja
   (`connection` za kvotu na nivou računa, `model` za greške po modelu). Ovaj korak u produkciji djeluje samo na pružaoce čija pravila zahtijevaju puni tekst greške (markere u tijelu): dodajte identifikator pružaoca u `FULL_TEXT_RULE_PROVIDERS` u istoj datoteci — u suprotnom `checkFallbackError` pravilu prosljeđuje samo strukturiranu grešku
   `{code, type}`, pa se pravilo koje koristi tekst tijela nikada neće podudariti sa stvarnim saobraćajem.
   Pravila koja se podudaraju isključivo na osnovu `status`/`headers` (kao Opencodeova ili Minimaxova) ne zahtijevaju ovu opciju. Odvojeno od toga, ako pravilo navodi `scope: "connection"` i namjera je stvarni cooldown na nivou konekcije uz preskakanje kombinacije za isti zahtjev (a ne samo informativna oznaka), dodajte identifikator pružaoca u `HONORS_RULE_LOCK_SCOPE_PROVIDERS` u istoj datoteci — to određuje da li se koristi potrošnja u stilu `isAgentrouterConnectionQuotaScope()` u `markAccountUnavailable()` (`src/sse/services/auth.ts`) i
   `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`); bez toga `scope`
   i dalje prolazi kroz `fallbackResult.ruleScope`, ali ništa ne djeluje na osnovu njega.
3. Dodajte jedinične testove po uzoru na
   `tests/unit/upstream-status-restatement.test.ts`
   i `tests/unit/agentrouter-error-rules.test.ts` (uključujući zaštite not-permanent / not-creditsExhausted, i — ako pružaocu treba allowlista — test kojim se potvrđuje da `resolveRuleMatchBody()` vraća puni tekst samo za tog pružaoca).

Nisu potrebne izmjene u `chatCore.ts`, `classifyError` ili combo.

#### Brava sa izlazom (#10880)

Provajderi u `EGRESS_BUCKETED_LOCK_PROVIDERS` (familija otvorenih kodova) se tretiraju kao upstream sa IP-om (slobodni nivo otvorenog koda je IP-backet, a ne račun-bucketed — vidi #9611): status-429 klasifikovan `quota_exhausted`** ili** `rate_limit_exceeded` hladi svaku dozvoljenu familijsku vezu čiji posljednji poznati izlazni IP odgovara neuspješnoj vezi, prije nego što ih rotacija može isprobati — izbjegavajući N-1 garantirano neuspjele upstream pozive (isti oblik kao #10460/#10525). `rate_limit_exceeded` je namjerno uključen: na `markAccountUnavailable` putanji specifična pravila za opencode se nikada ne podudaraju (nema headers/body predanog `checkFallbackError`, opencode nije u `FULL_TEXT_RULE_PROVIDERS`), tako da je 429 čije tijelo nosi tekst kvote pretplate ("dosegnuto mjesečno ograničenje upotrebe") klasificirano `quota_exhausted` prema kvoti-tekstu, prije nego što je pravilo za hlađenje (`buildSubscriptionQuotaFallback`) klasifikovano kao `status_429` ( `accountFallback.ts`); ikada dostigao — dok se 429 bez kvote teksta (obično ograničenje brzine) klasifikuje preko `status_429` pravila kao `rate_limit_exceeded` i još uvijek hladi IP porodicu. Za provajdera sa liste dozvoljenih, ograničenje stope sa IP-om je isti signal kao i iscrpljena kvota. Iskrene granice:

- **Najbolji napor** : zaključavanje rješava posljednji poznati `egress_ip` veze iz `proxy_logs` (24h prozor, sinhroni, bez keš memorije). Hladna keš memorija (izlazni IP nikada nije ispitan) ili nema reda → neuspješna veza se još uvijek hladi granom (snimljeno kao danas), samo nijedan brat i sestra nije zaključan.
- **Nikad terminalno** : hlađenje je prozor za obnavljanje kvote (`testStatus: "unavailable"`); trajno stanje se nikada ne izvodi iz signala na nivou IP. `disableCooling` veze u potpunosti preskaču granu.
- **Promjene granularnosti zaključavanja za porodicu na listi dozvoljenih** : ovo je promjena opsega, a ne samo bratska optimizacija. opencode je `passthroughModels` provajder, tako da je prije ove grane 429 proizveo zaključavanje po MODELU; sada proizvodi hlađenje veze — uključujući i za operatera koji pokreće jednu vezu bez brata i sestre. To je granularnost koju tabela pravila otvorenog koda već deklarira ispravnom (`scope: "connection"`, `providerErrorRules.ts`), koja do sada nije poštovana jer opencode nije u `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Grana sama zapisuje vrijeme hlađenja neuspjele veze + `backoffLevel`, odražavajući granu usmjerivača agenta s opsegom veze, i vraća — blok po modelu i generička staza ispod nikada nisu dostignuti.
- **Kombinacija uključena** : poput grane agentrouter, opseg namjerno zanemaruje `persistUnavailableState`/`isCombo` downgrade, a kombinirani pozivatelj primjenjuje na 429. Zaključavanje po modelu nije slabiji oblik ovog opsega, to je pogrešna jedinica: ne govori ništa o iscrpljenom IP, tako da bi combo rotacija nastavila sa spaljivanjem jednog poziva po siblingu.
- **Sigurnost braće i sestara** : brat ili sestra koji je već terminal (banned/credits_exhausted) ili je već u dužem hlađenju nikada se ne prepisuje.
- **Ekskluzivna lista dozvoljenih** : proširenje `EGRESS_BUCKETED_LOCK_PROVIDERS` je izričita odluka vlasnika; nema generičkog ožičenja (uzorak #10334/#10419). Srodni upit povezuje tu istu listu dopuštenja umjesto da je ponavlja kao SQL literal, tako da njegovo proširenje ostaje promjena u jednom redu.
- **Izlazna IP rotacija, oba smjera** : prozor za pretraživanje (24h) je daleko širi od izlazne IP keš memorije TTL (5 min), tako da je "zadnji poznati IP" istorija, a ne trenutno stanje. Ako se proxy veze rotirao unutar prozora, zaključavanje može** miss** istinski podijeljeni IP (snimljeni IP je novi, neiscrpljeni) — i simetrično može** cool brata i sestre koji se od tada rotirao** od iscrpljenog IP. Drugi slučaj košta tog brata i sestru jedan prozor za hlađenje; oba su prihvaćena ograničenja najboljeg napora pretraživanja zasnovanog na istoriji.
- **Troškovi** : dva ograničena skeniranja `proxy_logs` (prozorsko filtrirana preko `idx_pl_timestamp`), samo na 429 frekvenciji. Nema novog indeksa (migracija 134 YAGNI). Mjereno na DB kopiji stvarnog prometa umjerene veličine; instanca visoke propusnosti drži proporcionalno više redova u istom prozoru.

---

## Ostale karakteristike otpornosti

- **22 strategije rutiranja** (prioritet, ponderisan, round-robin, kontekstualni relej, prvo popunjavanje, p2c, nasumično, najmanje korišten, optimiziran za troškove, svjestan resetiranja, prozor za poništavanje, prvi istek, prostor za zaglavlje, ponderiran kvotom, strogo-nasumično, automatski, lkgp, optimiziran za kontekst, optimiziran za kontekst, seefusion-optimiziran, zip- [AUTO-COMBO.md](../routing/AUTO-COMBO.md) ) —
- **Reset-svjesno rutiranje** (v3.8.0) — daje prioritet vezama prema vremenu resetiranja kvote.
- **Degradacija pozadinskog načina rada** — Responses API zahtjev koji prolazi kroz Završetke ćaskanja gubi `background: true` i završava se sinhrono, s upozorenjem u dnevniku. Provajderi koji direktno koriste Responses API ga još ne podržavaju: pogledajte [Rješavanje problema](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Dinamička detekcija ograničenja alata** — povlači provajdere kada dostigne ograničenja broja alata.
- **Hitna pomoć** — kontrolira `OMNIROUTE_EMERGENCY_FALLBACK`; operatori ga mogu nadjačati sa stranice Feature Flags bez ponovnog pokretanja. Kombinovani ciljevi i automatizovane probe (test naloga na kontrolnoj tabli, kombinovani test uživo, procene) nikada to ne prihvataju, tako da test izveštava o sopstvenoj grešci testiranog naloga.

---

## Kada je sama OmniRoute nedostižna

Prekidač strujnog kola dobavljača, hlađenje veze i zaključavanje modela rade unutar gateway-a. Ako klijent ne može doći do gatewaya, dobija grešku veze. OmniRoute ne može presresti taj neuspjeh. Klijent odlučuje da li će pokušati ponovo i koju poruku će prikazati.

OmniRoute brzo kvari i ne isporučuje automatsku zamjenu na strani klijenta. Slanje zahtjeva direktno provajderu dok je gateway neaktivan preskočilo bi budžete, ključne politike, zaštitne ograde i dnevnike zahtjeva, i naplatilo bi račun vlastitog provajderskog računa korisnika bez prethodne najave. Da biste koristili klijenta bez OmniRoute, prebacite ga eksplicitno:

- `omniroute config disconnect claude` (ili `codex`) usmjerava klijenta nazad na svog vlastitog provajdera. Radi sa zaustavljenim gateway-om: uređuje samo konfiguracijsku datoteku klijenta i ponovo koristi rezervne kopije u `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (ili `codex`) upućuje klijenta nazad na OmniRoute sa postavkama sačuvanim dok je bio povezan.

- `GET /api/health` provjerava živost bez autentifikacije.
- `GET /api/health/ping` provjerava spremnost, uključujući da li baza podataka odgovara.
- `GET /api/monitoring/health` daje autentificiranim pozivaocima dublji pregled zdravlja.
- `omniroute launch <tool>` provjerava `/api/monitoring/health` prije pokretanja klijenta. Može automatski pokrenuti lokalni gateway. Sa `--no-start`, nedostupni gateway rezultira `GatewayUnreachable` i izlaznim kodom `69`.

Da odspojite klijenta sa OmniRoute, slijedite [Vrati konfiguraciju klijenta](../guides/UNINSTALL.md#revert-client-configuration).

---

## Otklanjanje grešaka

- Weighted combo odgovara sa `503 all_targets_cooling_down` (postavljen `Retry-After`, `diagnostics.excluded` navodi svaki cilj sa `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → pool je konfiguriran i povezan, svaki cilj je samo isključen tajmerom otpornosti; upozorenje `[COMBO] Weighted selection: every target excluded before dispatch — …` navodi razloge i preostale sekunde. `404 no_executable_targets` iz istog combo-a znači da nijedan tajmer otpornosti nije bio uključen (nema ničega za izvršavanje, ili svaki račun nije prošao provjeru dostupnosti). Izgrađeno u `open-sse/services/combo/pinRecovery.ts` na osnovu isključenja prikupljenih u `targetResolution.ts`.
- Svi ključevi providera preskočeni → provjerite i stanje circuit breakera I `rateLimitedUntil`/`testStatus` svake konekcije.
- Provider trajno isključen nakon prozora reseta → kod čita sirovi `state` umjesto `getStatus()`/`canExecute()`.
- Jedan ključ ne radi, ostali bi trebali raditi → dajte prednost cooldown-u konekcije ispred circuit breakera.
- Samo jedan model ne radi → dajte prednost model lockout-u ispred cooldown-a konekcije.
- Stanje bi se trebalo samo oporaviti, ali to ne čini → provjerite vremensku oznaku u budućnosti + putanju čitanja koja osvježava isteklo stanje. Trajni statusi zahtijevaju ručne izmjene.

---

## Potvrđena nedostupnost modela

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` je po defaultu isključen i može se omogućiti bez ponovnog pokretanja. Primjenjuje se na trajne OpenAI veze s jednim ključem i kompatibilne veze s provjerljivim uzvodnim dovršenjima razgovora ili krajnjom točkom odgovora. Eksplicitni HTTP 404 mora identificirati tačan model koji se šalje uzvodno. Dva nezavisna zahtjeva u roku od 24 sata potvrđuju odsustvo za tu vezu, reviziju, krajnju tačku i model. Potvrda ističe 30 dana nakon drugog zapažanja. Uspješan odgovor prihvaćen za isti opseg ga briše, a promjene vjerodajnica ili krajnje točke daju ažuriranoj vezi novu reviziju. Sonde još uvijek mogu provjeriti model, a njihovi kvarovi ne doprinose potvrdi.

Usmjeravanje preskače potvrđene ciljeve i još uvijek može odabrati drugu vezu ili kombinirani cilj. Ako nijedan cilj ne ispunjava uslove zbog potvrđenog odsustva, direktni chat vraća `404 model_not_found`. Istek nikada ne isporučuje `Retry-After` okrenut klijentu. Vidljivost kataloga i uobičajena vremena hlađenja se upravljaju odvojeno.

<a id="runtime-state--agent-quick-reference"></a>

## Brza referenca o stanju izvođenja — agenta

> Doslovno premješteno iz `AGENTS.md` → "Resilience Runtime State" (PR #12743) tako da vodič za agente ostaje ispod budžeta konteksta od 40k. To je sažeti, agentski pogled na gornje sekcije; numerisani delovi ostaju puna referenca.

OmniRoute ima tri povezana, ali različita mehanizma privremenog kvara. Neka njihov opseg bude odvojen kada otklanjate greške u ponašanju rutiranja. Pogledajte [3-slojni dijagram otpornosti](../diagrams/exported/resilience-3layers.svg) (izvor: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) za mapu na prvi pogled.

### Provajderski prekidač

**Obim** : cijeli provajder, npr. `glm`, `openai`, `anthropic`.

**Svrha** : zaustavite slanje saobraćaja do provajdera koji stalno kvari na upstream/service nivou, tako da jedan nezdrav provajder ne usporava svaki zahtjev.

**Implementacija** :

- Osnovna klasa: `src/shared/utils/circuitBreaker.ts`
- Chat gate/execution ožičenje: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Runtime status API: `src/app/api/monitoring/health/route.ts`
- Zajednički omoti: `open-sse/services/accountFallback.ts`
- Tabela postojanih stanja: `domain_circuit_breakers`

**države** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: normalan saobraćaj je dozvoljen.
- `DEGRADED`: kvarovi u opsegu ranog upozorenja — prešli su prag degradacije, ali još uvijek ne prelazni prag; saobraćaj i dalje teče, kontrolne table pokazuju upozorenje. Ispravan test veze ili tihi prozor bez novog kvara vraća ga na `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` ima prozor).
- `OPEN`: provajder je privremeno blokiran; pozivaoci dobijaju odgovor na otvaranje kola provajdera ili kombinovano rutiranje preskače na drugu metu.
- `HALF_OPEN`: isteklo je vremensko ograničenje za resetovanje; dozvolite zahtjev za sondom. Uspjeh zatvara prekidač, neuspjeh ga ponovo otvara.

**Defaults** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, konzumira se preko `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` u `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` u `src/sse/handlers/chatHelpers.ts`). Prekidač cijelog dobavljača radi na `circuitBreakerThreshold` / `circuitBreakerReset`:

| Profil  | degradira na | otvara se u (`circuitBreakerThreshold`) | resetiraj (`circuitBreakerReset`) |
| ------- | -----------: | --------------------------------------: | --------------------------------: |
| OAuth   |          `5` |                                     `8` |                             `60s` |
| API key |          `7` |                                    `12` |                             `30s` |

`local` profil (`2` fails / `15s`) takođe postoji u `PROVIDER_PROFILES`, ali nije povezan sa prekidačem: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) prihvata samo `oauth` ili `apikey`, a `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) vraća jedno od ta dva (neregistrovani provajderi dobijaju `apikey`).

`PROVIDER_PROFILES` također definira `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) i `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, gdje su lokalne vrijednosti inertne iz istog razloga kao gore: one pokreću** prozorska kapija opt-in globalnog hlađenja dobavljača** (`PROVIDER_COOLDOWN_ENABLED`, podrazumevano isključeno) — unos na nivou provajdera u `open-sse/services/providerCooldownTracker.ts` se računa samo kao hlađenje nakon `providerFailureThreshold` grešaka unutar `providerFailureWindowMs`, a zatim se hladi za `providerCooldownMs`. Oni su NOT pragovi prekidača uživo — ih ne podešavaju očekujući ponašanje prekidača. Svaka zadana vrijednost se može zaobići kroz `OMNIROUTE_PROVIDER_BREAKER_*` i `OMNIROUTE_CIRCUIT_BREAKER_*` env vars; referentna tablica koja je tačna za vrijeme izvođenja živi u `docs/architecture/RESILIENCE_GUIDE.md`.

Samo statusi kvara na nivou provajdera bi trebali isključiti prekidač provajdera:

```ts
(408, 500, 502, 503, 504);
```

Nemojte isključivati prekidač cijelog dobavljača za normalne account/key/model greške kao što je većina slučajeva `401`, `403` ili `429`. Oni obično pripadaju hlađenju veze ili zaključavanju modela. Generički dobavljač API ključeva `403` bi trebao biti nadoknadiv osim ako nije klasifikovan kao terminalna provider/account greška.

Prekidač koristi lijeni oporavak, a ne tajmer u pozadini. Kada `OPEN` istekne, čitanja kao što su `getStatus()`, `canExecute()` i `getRetryAfterMs()` osvježavaju stanje na `HALF_OPEN`, tako da kontrolne ploče i kombo graditelji kandidata ne isključuju zauvijek istekao provajder.

### Hlađenje veze

**Obim** : jedan provajder connection/account/key.

**Svrha** : privremeno preskočiti jednu lošu key/account dok dozvoljavate drugim konekcijama za istog provajdera da nastave posluživati zahtjeve.

**Implementacija** :

- Write/update put: `src/sse/services/auth.ts::markAccountUnavailable()`
- Račun selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Proračun hlađenja: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Postavke: `src/lib/resilience/settings.ts`

Važna polja vezana za provajderske veze:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Tokom odabira računa, veza se preskače dok:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Hlađenje je također lijeno: kada je `rateLimitedUntil` u prošlosti, veza ponovo postaje prihvatljiva. Nakon uspješnog korištenja, `clearAccountError()` briše `testStatus`, `rateLimitedUntil`, polja greške i `backoffLevel`.

Zadano ponašanje hlađenja veze:

- OAuth bazno hlađenje: `5s`.
- Hlađenje baze API-ključa: `3s`.
- API ključ `429` bi trebao preferirati upstream savjete za ponovni pokušaj (`Retry-After`, zaglavlja za poništavanje ili tekst koji se može raščlaniti) kada su dostupni.
- Ponovljeni kvarovi koji se mogu popraviti koriste eksponencijalno povlačenje:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Zaštita od grmljavine sprečava istovremene kvarove na istoj vezi od uzastopnog produženja hlađenja ili dvostrukog povećanja `backoffLevel`.

Terminalna stanja nisu hlađenje. `banned`, `expired` (koji postaje terminal tek nakon N ograničenih pokušaja preko `EXPIRED_RETRY_MAX`) i `credits_exhausted` su namijenjeni da ostanu nedostupni dok se credentials/settings ne promijeni ili ih operater resetuje. Nemojte prepisivati terminalna stanja s prolaznim stanjem hlađenja.

### Model Lockout

**Obim** : provajder + konekcija + model.

**Svrha** : izbjegavajte onemogućavanje cijele veze kada je samo jedan model nedostupan ili ograničen kvotom za tu vezu.

primjeri:

- Dobavljači kvota po modelu vraćaju `429`.
- Lokalni provajderi vraćaju `404` za jedan model koji nedostaje.
- Greške mode/model dozvola specifičnih za dobavljača, kao što su odabrani Grok načini.

Zaključavanje modela živi u `open-sse/services/accountFallback.ts` i omogućava da ista konekcija nastavi služiti drugim modelima.

### Smjernice za otklanjanje grešaka

- Ako su svi ključevi za provajdera preskočeni, provjerite stanje prekidača oba provajdera i `rateLimitedUntil`/`testStatus` svake veze.
- Ako se dobavljač pojavi trajno isključen nakon prozora za resetiranje, provjerite da li kod čita sirovi `state` umjesto da koristite `getStatus()`/`canExecute()`.
- Ako jedan ključ provajdera pokvari, ali drugi bi trebali raditi, radije hlađenje veze umjesto prekidača provajdera.
- Ako samo jedan model ne uspije, dajte prednost zaključavanju modela nego hlađenju veze.
- Ako bi se stanje trebalo samooporavljati, trebalo bi imati budući timestamp/reset timeout i putanju za čitanje koja osvježava stanje isteka. Trajni statusi zahtijevaju ručne promjene vjerodajnica ili konfiguracije.

---

## TLS otisci prstiju i prikrivanje (stealth)

Prikrivanje specifično za provajdera (JA3/JA4, CCH, obfuskacija) dokumentirano je zasebno — pogledajte `docs/security/STEALTH_GUIDE.md` (git; nije kompajlirano u `/docs`).

---

## Testiranje otpornosti (Faza 8 · Blok C)

Pored jediničnih testova za logiku otpornosti, tri testa izlažu runtime stvarnim
uslovima stresa/kvarova (svi su integracijski/noćni — nijedan ne blokira PR-ove):

| Test        | Šta                                                                                                                                                                                            | Pokretanje                             |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| Chaos       | Lažni upstream čvor ubacuje stvarno kašnjenje/reset/timeout/503; potvrđuje da se prekidač kruga otvara/oporavlja i da `checkFallbackError` klasificira 503 kao fallback koji se može sanirati. | `RUN_CHAOS_INT=1 npm run test:chaos`   |
| Rast heap-a | ~500 streamova po `createSSEStream` pod `--expose-gc`; pada ako heap poraste iznad granice (OOM zaštita #3069).                                                                                | `npm run test:heap`                    |
| k6 soak     | Trajno opterećenje na `/api/monitoring/health`; p95/pragovi grešaka.                                                                                                                           | `k6 run tests/load/k6-soak.js` (noćno) |

Orkestrirano putem `.github/workflows/nightly-resilience.yml` (cron + dispatch). U
zadanom `test:integration`, chaos i heap testovi se sami preskaču (bez `RUN_CHAOS_INT`/`--expose-gc`).

---

## Pogledajte također

- [Vodič kroz arhitekturu](./ARCHITECTURE.md) — Arhitektura sistema i unutrašnje komponente
- [Korisnički vodič](../guides/USER_GUIDE.md) — Provajderi, kombinacije, CLI integracija
- [Auto-Combo mehanizam](../routing/AUTO-COMBO.md) — Bodovanje po 16 faktora, paketi režima
