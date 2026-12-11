# Resilience Guide (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute ima tri različita, ali povezana mehanizma otpornosti. Svaki ima drugačiji opseg i svrhu. Držite ih odvojeno kada otklanjate pogreške u ponašanju usmjeravanja.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Izvor: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

> **Env-vs-nadzorna ploča prednost za preklopnike otpornosti.** Opt-in otpornost prebacuje iz okruženja — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — samo isporučuju _zadane_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Booleov postojao u `resilienceSettings` (Nadzorna ploča →** Postavke → otpornost** / `PATCH /api/resilience`, pohranjeno u `key_value`) pobjeđuje vrijednost env: normalizacija (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) zadržava pohranjenu booleovu vrijednost kad god postoji. Postavljanje takve env var na `true` na implementaciji gdje je nadzorna ploča već spremljena `false` stoga ništa ne mijenja — uključite prekidač** Postavke → otpornosti** (ili obrišite pohranjeno polje).

## 1. Prekidač strujnog kruga dobavljača

**Opseg:** cijeli pružatelj (npr. `glm`, `openai`, `anthropic`).

**Svrha:** zaustavite slanje prometa pružatelju koji opetovano pada na razini upstream/service.

**Implementacija:**

- Osnovna klasa: `src/shared/utils/circuitBreaker.ts`
- Ožičenje: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Status API: `GET /api/monitoring/health`
- Resetiraj API: `POST /api/resilience/reset`
- Omotači: `open-sse/services/accountFallback.ts`
- DB stol: `domain_circuit_breakers`

**Države:**

- `CLOSED` — dopušten normalan promet
- `DEGRADED` — promet još uvijek dopušten, ali se prate povišeni kvarovi pružatelja; vraća se na `CLOSED` pri dovoljnom broju uspjeha, pri valjanom testu veze ili nakon najdužeg `OPEN` zadržavanja za posljednju vrstu greške (njegova `cooldownByKind` vrijednost, inače `resetTimeout`, × `maxBackoffMultiplier`, barem jedno hlađenje) bez novog kvara
- `OPEN` — pružatelj usluga privremeno blokiran; kombinirano usmjeravanje ga preskače
- `HALF_OPEN` — reset isteklo vrijeme čekanja; zahtjev sonde dopušten

**Zadane postavke koje se mogu konfigurirati (`open-sse/config/constants.ts`, izloženo u Dashboard → Settings → Resilience):**

| Klasa     | Degradirano na | Otvara se u  | Poništi vremensko ograničenje |
| --------- | -------------- | ------------ | ----------------------------- |
| OAuth     | 5 neuspjeha    | 8 neuspjeha  | 60-ih godina                  |
| API-ključ | 7 neuspjeha    | 12 neuspjeha | 30-te godine                  |

`degradationThreshold` kontrolira kada pružatelj unese `DEGRADED`; `failureThreshold` kontrolira kada se otvara i preskače. `PROVIDER_PROFILES.local` (2 kvara / 15s) definiran je u `open-sse/config/constants.ts` ali** još nije ožičen** : `getProviderCategory()` vraća samo `oauth` ili `apikey`, tako da lokalni pružatelji usluga koriste OAuth ili profil API-ključa.

**Šifre putovanja:** samo statusi na razini pružatelja usluga `[408, 500, 502, 503, 504]`. Izvršite NOT trip za pogreške na razini računa (većina 401/403/429 — pripada hlađenju ili zaključavanju).

**Lijeni oporavak:** kada `OPEN` istekne, `getStatus()`, `canExecute()`, `getRetryAfterMs()` osvježi stanje na `HALF_OPEN`. Isto glasi (i sljedeći neuspjeh) dekay ustajali `DEGRADED` natrag u `CLOSED`. Nije potreban pozadinski mjerač vremena.

---

### Opt-in Global Provider Cooldown (prozorska vrata)

četvrti,** uključiti se** sloj (`PROVIDER_COOLDOWN_ENABLED`, zadano** isključeno** ) čuva memoriju unakrsnih zahtjeva neuspjelih pružatelja u `open-sse/services/providerCooldownTracker.ts`, koju konzultira kombinirana ciljna rezolucija tako da uzastopni kombinirani zahtjevi zaustavljaju ponovno praćenje pružatelja koji je upravo zakazao. Unosi na razini pružatelja poštuju `PROVIDER_PROFILES` prozorska vrata:

| Profil    | putovanja nakon (`providerFailureThreshold`) | unutra (`providerFailureWindowMs`) | hladi za (`providerCooldownMs`) |
| --------- | -------------------------------------------: | ---------------------------------: | ------------------------------: |
| OAuth     |                                         `10` |                            `15min` |                          `5min` |
| ključ API |                                         `15` |                            `30min` |                         `10min` |

Davatelj je ispod praga** ne** smatra se hlađenjem; uspjeh briše prozor. Unosi na razini veze (`provider:connectionId`) umjesto toga zadržavaju eksponencijalni `minRetryCooldownMs → maxRetryCooldownMs` backoff. Nadjačava: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Stražar regresije: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Hlađenje veze

**Opseg:** jedan pružatelj connection/account/key.

**Svrha:** preskočite jedan loš ključ dok druge veze za istog pružatelja usluga nastavljaju posluživati.

**Implementacija:**

- Označi kao nedostupno: `src/sse/services/auth.ts::markAccountUnavailable()`
- Odabir: `getProviderCredentials*` u istoj datoteci
- Kalkulacija hlađenja: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Postavke: `src/lib/resilience/settings.ts`

**Polja po vezi:**

- `rateLimitedUntil` — vremenska oznaka do isteka hlađenja
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — exponential backoff brojač

**Zadana vremena hlađenja:**

- OAuth baza: 5s
- Baza API ključeva: 3s
- API-ključ 429: preferira uzvodni `Retry-After`/reset headers/parseable reset tekst
- Povlačenje: `baseCooldownMs * 2 ** failureIndex`

**Odgoda ponovnog pokušaja po pružatelju.** Stranica s pojedinostima o pružatelju usluga ima a** Odgoda ponovnog pokušaja** odaberite (Auto, 15s do 1h). Sprema `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, do `PATCH /api/resilience`). Kada pogreška ograničenja brzine ne sadrži savjet za ponovni pokušaj uzvodno, ta vrijednost zamjenjuje skalirani backoff za pružatelja i resetira `backoffLevel` na 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Prioritet za pogrešku ograničenu brzinom, prvo najviša: savjet za uzvodni ponovni pokušaj, zatim `providerSpecificData.rotationOverrides.rateLimitResetSeconds` po vezi, zatim odgoda ponovnog pokušaja po pružatelju, zatim env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, zatim skalirani backoff. Automatski uklanja polje. Utječe samo na razlog ograničenja brzine, a ne na terminalna stanja.

**Interna `Retry-After` gornja granica po davatelju usluga.** Neobavezni `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (cijeli broj, 1–2592000, `PATCH /api/resilience`, prazan prema zadanim postavkama) ograničava NEW interno čekanje koje dolazi iz uzvodnog `Retry-After` zaglavlja: connection/model hlađenje u `checkFallbackError()`, interno čekanje koje očitavaju staze pogreške strujanja i nestrujanja (`internalRetryAfterMs`), pauza ispravnosti ključa i hlađenje rotacije Codex. Razlaže se u efektivni profil kao `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Pravila:

- Ograničena su samo čekanja stvorena nakon spremanja postavke; već pohranjena hlađenja istječu u izvorno vrijeme.
- Uz postavljenu gornju granicu, `Retry-After` se čita striktno: pozitivne cijele sekunde ili budući HTTP datum. `60junk`, `-1`, `0`, `1.5` i istekli datumi se odbacuju, a važeći `X-RateLimit-Reset` tada se i dalje primjenjuje sa svojim izvornim trajanjem (nikad nije ograničen).
- Eksplicitna hlađenja pravila, dnevne (TPD), tjedne i sesijske kvote, savjeti za tijelo/`RetryInfo` i sintetičko preinačenje pristupnika zadržavaju vlastite rokove.
- `Retry-After` koji se šalje nazad klijentima nije ograničen ovom postavkom, sa ili bez vrijednosti, u pogreškama strujanja i ne-streaminga: ostaje onakav kakav je poslan uzvodno, podložan samo `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Davatelj bez vrijednosti točno zadržava prethodno ponašanje. Nema oznake značajke.

**Čuvar stada protiv grmljavine:** sprječava istodobne kvarove zbog prekomjernog produljenja vremena hlađenja ili dvostrukog povećanja `backoffLevel`.

**Ograničenje konkurentnosti 429 ne penju se na ljestvici odstupanja.** `429` čije tijelo prijavljuje ograničenje istovremenosti ("previše istodobnih zahtjeva", "ograničenje istovremenosti", "ograničenje paralelnog zahtjeva", GLM `并发数过高`) znači da je račun ispravan, ali zauzet. `checkFallbackError()` vraća razlog `concurrency_limited`: prijeđite na sljedeću vezu sada, ohladite ovu za fiksni `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) ili uzvodni savjet za ponovni pokušaj, ostavite `backoffLevel` nepromijenjenim i postavite `skipProviderBreaker`. Tijelo eksplicitne kvote i dalje pobjeđuje, tako da tijelo koje također odgovara uzorku kvote ostaje pravorijek kvote. Detekcija: `looksLikeConcurrencyLimit()` u `src/shared/utils/classify429.ts`; presuda: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` ( `FailureKind` razbijača) je nepromijenjen i još uvijek glasi `rate_limit` za ova tijela.

**Stream sadržaj staje ne hladi račun.** Kada pas čuvar zastoja sadržaja (`open-sse/utils/streamHandler.ts`) odustane od streama koji na vrijeme nije poslao izlaz modela, `markAccountUnavailable()` bilježi pogrešku na vezi, ali ne postavlja hlađenje: zastoj pripada tom zahtjevu, najčešće dugom potezu razmišljanja bez izlaza. Operateri se mogu ponovno uključiti sa `resilienceSettings.streamStallCooldown.enabled` (zadano `false`).

**Signal kašnjenja uključivanja za odabir `p2c` računa.** Svaki otpremljeni pokušaj bilježi svoje vrijeme do prvog bajta i ishod po vezi (i po + modelu veze) u pokretnom prozoru u memoriji: zadnjih 20 uzoraka unutar 15 minuta (`open-sse/services/connectionLatencyTracker.ts`, snimljeno iz `safeLogEvents()` u `src/sse/handlers/chatHelpers.ts`). Kada je `resilienceSettings.p2cLatency.weight` iznad `0` (raspon 0-20, zadani `0` = isključen), `compareP2CConnections()` u `src/sse/services/auth.ts` dodaje do `weight` bodova za svakog kandidata u paru. Polovica toga dolazi od latencije kao omjera prema bržem kandidatu (dvostruko sporiji uzima punu polovicu), a polovica od stope pogreške u pokretu. Pojam se primjenjuje samo kada oba kandidata imaju najmanje 3 uzorka, tako da novi računi nisu kažnjeni, a njegova gornja granica ostaje ispod kazni za blokirane i iscrpljene kvote. Ne dodaje nikakav vlastiti krug: neuspjelim računima i dalje upravljaju slojevi za hlađenje, zaključavanje i razbijanje. Postavite ga pomoću `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`.

**Okviri za razmišljanje ponovno pokreću proračun za zaustavljanje sadržaja.** Model razmišljanja može razmišljati nekoliko minuta prije svog prvog vidljivog tokena: Claude struji `thinking_delta` okvire čiji tekst razmišljanja može biti prazan, a Odgovori API struju jednu stavku razmišljanja za drugom. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) prepoznaje te okvire, a nadzorni pas ponovno pokreće proračun na svakom od njih umjesto da otkaže red. Oni još uvijek nisu izlaz modela, tako da se red koji završava samo s obrazloženjem i dalje prijavljuje kao prazan, a red koji zaustavlja razmišljanje i šalje samo otkucaje srca i dalje aktivira psa čuvara.

Kiro-ovi binarni `reasoningContentEvent` okviri s nepraznim potpisom čuvaju ovu aktivnost razmišljanja kroz izvršitelja kao prazan `reasoning_content` delta. Potpis se ne prosljeđuje. Metapodaci, nepotpuni okviri i prazni potpisi ne pokreću ponovno proračun sadržaja; i dalje se primjenjuje neovisno vremensko ograničenje aktivnog toka i otkazivanje klijenta (`open-sse/executors/kiro/reasoning.ts`).

**Terminalna stanja (NOT hlađenja):**

- `banned` — postavljen detekcijom banned-keyword/account-ban (pogledajte [BAN_DETECTION](../security/BAN_DETECTION.md) ). Odbijanja uzlaznog zahtjeva po zahtjevu (`request_rejected`, npr. Anthropic OAuth 403 "Zahtjev nije dopušten") nikada ga ne postavljaju: računaju se po vezi i modelu i izbacuju taj model iz rotacije s rastućim hlađenjem ograničenim na `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h) ili hlade vezu kada nije poznat model — `open-sse/services/requestRejectedStreak.ts`
- `expired` (prijelazi na terminal nakon ograničenih ponovnih pokušaja — `EXPIRED_RETRY_MAX = 3` s eksponencijalnim odmakom — tako da se prolazne OAuth pogreške mogu same popraviti prije nego što se račun trajno deaktivira)
- `credits_exhausted`

One traju sve dok se vjerodajnice ne promijene ili dok ih operater ne poništi. Ne prebrišite stanja terminala s prolaznim stanjem hlađenja.

**Lijeni oporavak:** kada `rateLimitedUntil` prođe, veza ponovno postaje prihvatljiva. Nakon uspješne upotrebe, `clearAccountError()` briše sva polja s pogreškama.

### Claude OAuth usage wall: traka nižeg prioriteta + resetiranje ograničenja sesije

**Opseg:** jedna Claude pretplatnička (OAuth) veza. Obje karakteristike su** uključivanje po povezivanju** (Uređivanje veze → Claude odjeljak → `lowPriorityMode` / `autoLimitReset` u `providerSpecificData`, oba zadano isključena) i zrcaljenje Claude koda `/low-priority` i `/limit-reset` naredbi (žičani ugovor preuzet iz Claude koda 2.1.263).

**Implementacija:**

- Klasifikacija odgovora automata stanja + : `open-sse/services/claudeLowPriority.ts`
- Resetiraj status/claim klijent: `open-sse/services/claudeLimitReset.ts`
- Izvršitelj kuka (injekcija zaglavlja + ponovni pokušaj istog računa): `open-sse/executors/base.ts::execute()`
- Opt-in postojanost: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Okidač:** zid za 5-satno korištenje — a `429` čija zaglavlja nose `anthropic-ratelimit-unified-status: rejected` i, kada račun ispunjava uvjete, `anthropic-ratelimit-unified-slow-offer: treatment`. Ništa se ne šalje prije tog prvog zida 429; rafal 429 bez unificiranih zaglavlja prolazi normalan put hlađenja.

**Traka s nižim prioritetom** (`lowPriorityMode`):

- Na zidu 429 izvršitelj prihvaća ponudu i odmah ponovno pokušava** isti** račun kod `anthropic-usage-limit: slow`; staza ostaje aktivna do najavljenog `anthropic-ratelimit-unified-reset` (+ 60s grace) i svaki zahtjev u tom prozoru nosi zaglavlje. Presretnuti 429 nikada ne doseže `handleChatCore`, tako da je veza** ne** staviti na hlađenje i ne okreće se.
- `anthropic-ratelimit-unified-slow-status` na kasnijim odgovorima: `active` / `not_needed` zadrži traku; `slot_busy` (429) ili `529` pričekajte `anthropic-ratelimit-unified-slow-retry-after` poslužitelja (zadano 20 s, stezanje 5–600 s, ± 30% podrhtavanje) i pokušajte ponovno, ograničeno `anthropic-ratelimit-unified-slow-max-wait` (zadano 20 min, stezanje 1 min–6 h) — nakon što traka završi i 10-minutno hlađenje blokira ponovno prihvaćanje. Čekanje je dodatno ograničeno onim što je preostalo od vlastitog vremenskog ograničenja pokretanja uzvodnog zahtjeva (`resolveFetchStartTimeout`, 10 min prema zadanim postavkama) minus margina od 5 s: bez tog ograničenja zadano maksimalno čekanje od 20 minuta nadživjelo bi zahtjev i spavanje bi bilo prekinuto usred čekanja, pojavljujući se `TimeoutError` umjesto gracioznog `max_wait` end + hlađenja.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, 5h-window rollover, ili `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (koji završava kao `extra_usage` na bilo kojem statusu, budući da plaćeni višak sada pokriva zid) završava stazu; odgovor zatim teče na normalan put hlađenja. `budget_exhausted` se pamti do najavljenog resetiranja proračuna (≤ 8 dana).
- Provjera zida pokreće se nakon 400 ponovnih pokušaja izvršitelja (uređivanje konteksta, thinking/effort stezaljke, automatsko učenje parametara), tako da zid 429 koji se pojavljuje samo pri jednom od tih ponovnih pokušaja još uvijek je presretnut umjesto da dosegne stazu hlađenja.
- Stanje je u memoriji po vezi (ponovno pokretanje košta jedan dodatni zid 429 za ponovno prihvaćanje).

**Ponovno postavljanje ograničenja sesije** (`autoLimitReset`, pokušano prije trake kada su oba uključena):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` blok; kada `arm: "reset"` i `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` sa `{ "program": "juniper_tide" }` (organizacija UUID iz `providerSpecificData.organizationUUID`, bootstrap backback).
- `result: reset|not_limited` → zahtjev se ponovno pokušava punom brzinom (bez sporog zaglavlja). `already_used` / `not_offered` memoise `next_available_at` (zadano jedan tjedan); svaki kvar odstupi 15 minuta. Poništavanje je jednom tjedno i još uvijek se ubraja u tjedno ograničenje.

Čuvari regresije: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Automatska primjena bankovnih resetiranja

**Opseg:** Codex i Claude pretplatničke (OAuth) veze.** Uključite se** : postavka `bankedResetAutoApply` je prema zadanim postavkama isključena iu `dry-run` načinu rada (Postavke → AI → Auto-apply banked resets).

**Svrha:** sami troše bankovna resetiranja kada račun dođe do ograničenja upotrebe, umjesto da čekaju da operater pritisne "Iskoristi" na stranici Ograničenja pružatelja usluga.

| Vrsta kredita (`creditTypes`) | Što se otkupljuje                                      | Gdje teče                                                |
| ----------------------------- | ------------------------------------------------------ | -------------------------------------------------------- |
| `codexCredits`                | Codex poništi kredite                                  | pozadinski posao, svakih 60 s                            |
| `claudeCredits`               | Claude bankovni grantovi (`GRANT` krediti)             | pozadinski posao, svakih 60 s                            |
| `claudeSessionReset`          | Claude poništavanje tjednog ograničenja sesije (iznad) | put zahtjeva, kroz ista pravila kao i prekidač po računu |

**Implementacija:**

- Čista odluka (jedno pravilo postavljeno za oba puta): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Pozadinski posao: `src/lib/services/bankedResetAutoApply.ts` (započet u `src/instrumentation-node.ts`)
- Claude pristupna staza zahtjeva: `src/lib/usage/claudeSessionResetPolicy.ts`, registriran kroz `setClaudeLimitResetPolicy()` u `open-sse/services/claudeLimitReset.ts`
- Povijest, ograničenja i web-dojavnik: `src/lib/usage/bankedResetAudit.ts`
- Povijest API: `GET /api/settings/banked-reset-auto/history?limit=50` (autorizacija upravljanja)

**Redoslijed odluke** (prvo neuspješno pravilo je zabilježeni razlog):

1. Isključena značajka, isključena vrsta kredita ili račun izvan opsega (`accountScope` `all` / `selected` plus `connections` mapa po računu).
2. Izvan neobaveznog UTC rasporeda (`startHourUtc` > `endHourUtc` prelazi ponoć).
3. Ograničenja u posljednja 24 sata: `maxPerAccountPerDay` (1), `maxPerDay` (3) i `minSpacingMinutes` (30) između bilo koja dva otkupa.
4. Okidač: ograđeni `session` ili `weekly` prozor (čita se iz `getQuotaWindowStatus().reachedThreshold`, a ne `isAccountQuotaExhausted()`, koji prijavljuje samo račun sa svakim potrošenim prozorom) ili kredit koji ističe unutar `expiringCreditHours` (24) na računu koji je iskoristio najmanje `expiringCreditMinUsedPercent` (50).
5. Zaštita prirodnog resetiranja: preskočite kada se ograđeni 5-satni prozor poništi unutar `sessionResetGuardMinutes` (90), ili ograđeni tjedni prozor unutar `weeklyResetGuardHours` (12).
6. Tjedni donji prag: preskočite 5-satno resetiranje kada je preostali tjedni iznos ispod `weeklyFloorPercent` (10).
7. `last-resort` način rada: preskoči dok drugi račun u opsegu istog pružatelja ima najmanje `poolHeadroomPercent` (10) preostalih u oba prozora. Okidači isteka kredita to zaobilaze.
8. `dry-run` bilježi red i ništa ne otkupljuje; `last-resort` i `eager` otkupiti.

Podaci o kvoti koji nedostaju nikada ne otključavaju otkup: nepoznato vrijeme ponovnog postavljanja ili preskakanje tjedne upotrebe.

**resetiranje Claude sesije:** s isključenom značajkom ili isključenim `claudeSessionReset`, prekidač `autoLimitReset` po računu odlučuje točno kao prije. Kad su obje uključene, značajka zamjenjuje prekidače po računu: račun unutar opsega može potraživati samo kada to pravila dopuštaju, au `dry-run` načinu rada nema potraživanja.

**Sigurnost:** posao iskorištava najviše jedan kredit po kvačici, odlučuje prije ispisivanja kredita (preskočeni račun nikada nije naveden), koristi ključeve idempotencije `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` i povlači račun na 1 h nakon neuspjelog uvrštavanja na popis ili otkupa. Svaka odluka o otkupu, neuspjehu i neuspjehu zapisuje se u `audit_log` (`action: "bankedReset.redeem"`, bez tokena ili kreditnih ID-ova); kape se broje iz tih redaka, tako da prežive ponovno pokretanje. Uspješna otkupljivanja također aktiviraju `provider.reset_redeemed` webhook.

Čuvari regresije: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Afinitet sesije (#7274)

**Opseg:** jedna klijentska sesija (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` zaglavlje) prikvačena na jednu vezu, za** bilo koji** davatelj usluga.

**Svrha:** zadržite multi-turn agenta (Claude Code, aider, prilagođeni agenti) na istom računu za sve zahtjeve, smanjujući gubitak konteksta među računima i ponovljeni hladni start 429 kod pružatelja usluga sa stanjem sesije po računu.

**Implementacija:**

- TTL rezolucija: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Nove pribadače: `fill-first`, `priority` i `cost-optimized` prikvačuju novu sesiju na prvi kvalificirani račun u redoslijedu prioriteta (preskačući račune na njihovom ograničenju istovremenosti), tako da niži prioriteti ostaju samo za nadogradnju. Ostale strategije računa prikvačuju ga na najmanje korišteni račun (`startsNewSessionsOnLru()`).
- Ekstrakcija zaglavlja (generički, bilo koji pružatelj): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Trajna pin tablica: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Setting: `sessionAffinityTtlMs` (global TTL in ms, `0` disables) — `src/lib/db/settings.ts`. Renamed from the Codex-only `codexSessionAffinityTtlMs` by migration `124_generic_session_affinity_ttl.sql`, which carries over any previously-configured Codex TTL as the new default.

Prije #7274, `resolveSessionAffinityTtlMs()` se teško prebacio na `0` za svakog pružatelja osim `codex`, tako da postavka TTL (i zaglavlja sesije) nije imala učinka nigdje drugdje iako su mehanizam za pričvršćivanje i ekstrakcija zaglavlja već bili neovisni o pružatelju. Popravak je uklonio taj rani povratak; TTL se sada jednoobrazno primjenjuje na svakog pružatelja jednom postavljen globalno iznad `0`.

Tri zaglavlja afiniteta sesije nikada se ne prosljeđuju uzvodno. — izvršitelji izgrađuju vlastita uzvodna zaglavlja od nule, umjesto da propuštaju klijentska zaglavlja, tako da ovo ostaje samo ID interne korelacije.

### Ekskluzivni zakup upravljane sesije

**Opseg:** jedan aktivni upravljani HTTP client/session posjeduje jednu prihvatljivu OmniRoute vezu.

**Svrha:** pružiti trajno ekskluzivno vlasništvo nad vezom za klijente koji trebaju čvrstu ogradu usmjeravanja između zahtjeva. Ovo se razlikuje od afiniteta sesije, što je preferencija mekog kontinuiteta: ekskluzivni najam zadržava stanje životnog ciklusa u SQLite, nameće jedinstvenost globalnog aktivnog vlasnika i aktivne veze i odbija staro generiranje prije slanja pružatelja.

Značajka je uključivanje po API ključu. Upravljani ključ mora imati `lease:exclusive` opseg i eksplicitnu nepraznu `allowedConnections` listu. Svaki HTTP klijent može koristiti krajnju točku životnog ciklusa; nije potrebno ime klijenta, korisnički agent, pružatelj, OAuth metoda ili model. Najam posjeduje vezu, a ne model, tako da promjena modela zadržava obvezujuću vezu dok veza obično ostaje prihvatljiva. Normalni model, kvota, zdravlje, hlađenje i pravila popisa dopuštenih ostaju mjerodavna i mogu prijeći istu generaciju na drugu besplatnu prihvatljivu vezu.

Životni ciklus je `POST /api/v1/session-leases` sa JSON akcijama `acquire`, `renew` i `release`. Upravljani zahtjevi za zaključivanje predstavljaju neprozirnu `X-OmniRoute-Lease-Owner` vrijednost i točan `X-OmniRoute-Lease-Generation`. Vlasnik koristi `vlo_` iza kojeg slijede 43 base64url znaka; pohranjuje se samo njegov SHA-256 hash. Svaka konačna otpremna ograda također povezuje autentificirani API ključ ID i aktivnu vezu ID. Zaglavlja kontrole zakupa uklanjaju se iz zapisa, zadržanih snimaka zahtjeva i uzvodnih zaglavlja izvršitelja.

Ako obično usmjeravanje ima prihvatljive upravljane kandidate, ali je svaki slobodni kandidat zauzet stranim aktivnim zakupom, OmniRoute vraća HTTP `429`, kod nedostupnog zakupa kapaciteta, stanje čekanja na kapacitet i ograničeni `Retry-After` izveden iz najranijeg relevantnog isteka. Uobičajena prazna podobnost nije spor oko najma i zadržava postojeću semantiku pogreške usmjeravanja.

Povezani mehanizmi ostaju odvojeni:

- Zauzetost OAuth sesije je procesna lokalna meka distribucija za OAuth račune.
- Semafori računa dodjeljuju dozvole za istovremenost zahtjeva i završavaju kada se zahtjev završi.
- Ekskluzivni zakupi upravljanih sesija su trajno vlasništvo u životnom ciklusu s generacijskom ogradom.

---

## 3. Zaključavanje modela

**Opseg:** trojka pružatelj + veza + model.

**Opseg ključa prema statusu:** status koji je uzrokovao pogrešku određuje ključ u koji se upisuje zaključavanje
(`resolveLockoutScope()` u `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — signal kvote ili prava — zaključava **obitelj kvote**:
  za codex cijeli opseg `codex` / `spark` (svaki model `gpt-5*` te veze), a za
  ostale pružatelje `getQuotaScopedModelForProvider()`.
- `404` zaključava osnovni model (`getModelLockKey()` sužava `not_found`).
- Bilo koji drugi status — transportni/poslužiteljski neuspjesi `5xx` i vlastiti
  sintetizirani OmniRouteov `502` iz provjere kvalitete — zaključava samo **točnu**
  n-torku pružatelja/veze/modela. Neispravan tok na jednom modelu nije dokaz o
  kvoti računa; prije ovog pravila jedan prazan odgovor na
  `codex/gpt-5.6-luna` uklonio bi svaki model `gpt-5*` te veze iz usmjeravanja
  na 2–30 min (uz eskalaciju), dok bi njezina kvota ostala netaknuta.
- Izričita opcija `scope` pozivatelja uvijek ima prednost (Antigravity prosljeđuje `"exact"`).

**Svrha:** izbjeći onemogućavanje cijele veze kada samo jedan model nije dostupan ili je ograničen kvotom.

**Primjeri:**

- Pružatelji s kvotom po modelu koji vraćaju 429
- Lokalni pružatelji koji vraćaju 404 za jedan model koji nedostaje
- Neuspjesi dopuštenja specifični za pružatelja i način/model (npr. načini rada Groka)

**Implementacija:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Nadzorna ploča hlađenja modela (v3.8.0)

Sučelje: Postavke → Hlađenja modela (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Prikazuje aktivna zaključavanja sa sljedećim podacima: pružatelj, veza, model, razlog, expiresAt. Operateri mogu ručno ponovno omogućiti model iz kartice.

**REST API:**

- `GET /api/resilience/model-cooldowns` — popis aktivnih zaključavanja
- `DELETE /api/resilience/model-cooldowns` — ručno ponovno omogućivanje. Tijelo: `{provider, connection, model}`. Autentikacija: upravljanje.

### Upravitelj hlađenja

Sučelje: Nadzor → Upravitelj hlađenja (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Jedna stranica za svaku vezu koja je iz usmjeravanja isključena zbog privremenog razloga, umjesto
otvaranja stranice svakog pružatelja. Prikazuje hlađenja veza, zaključavanja modela i završna
stanja, briše ih po vezi, za odabir ili za sve veze pružatelja te uređuje najčešće podešavana pravila
hlađenja: `streamStallCooldown.enabled` i osnovno hlađenje `connectionCooldown` te maksimalni broj
koraka povratnog odstupanja za OAuth / API ključ (spremaju se putem
`PATCH /api/resilience`). Završna stanja (`banned`, `expired`, `credits_exhausted`) prikazuju se,
ali se ovdje nikada ne brišu.

Kartica **Pravila hlađenja pogrešaka** na istoj stranici uređuje pravila pogrešaka operatera
(`settings.providerErrorRules`) i zadane vrijednosti za sve ostale slučajeve po pružatelju
(`settings.providerErrorDefaults`) putem `PATCH /api/settings` — pogledajte „Pravila koja je
proglasio operater” u odjeljku §7 za način njihova podudaranja. Trajanja su Zadano (bez izričitog
hlađenja), 30 min, 1 h, 5 h, 24 h ili prilagođeno od 1 do 43.200 minuta (30 dana).

**REST API** (`src/lib/resilience/cooldownManager.ts`, autentikacija: upravljanje):

- `GET /api/resilience/cooldowns[?provider=]` — veze sa statusom, preostalim hlađenjem,
  razinom povratnog odstupanja, posljednjom vrstom pogreške i zaključavanjima modela (bez vjerodajnica)
- `POST /api/resilience/cooldowns` — tijelo `{connectionIds: string[]}` ili
  `{all: true, provider?}`; vraća `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Sučelje postavki zaključavanja modela + oporavak smanjenjem nakon uspjeha (v3.8.23)

Zaključavanje modela prešlo je iz uvijek uključenog, tvrdo kodiranog ponašanja u potpuno konfigurabilnu,
opcijsku značajku s vlastitom karticom postavki i putem oporavka koji sam ispravlja stanje.

**Kartica postavki:** Postavke → Zaključavanje modela
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
Ovo je **različito** od gore navedene kartice samo za čitanje `ModelCooldownsCard` (koja samo
_popisuje_ aktivna zaključavanja) — nova kartica _konfigurira parametre_. Zadane vrijednosti nalaze se u
`DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`):

| Postavka                | Zadano                           | Značenje                                                                 |
| ----------------------- | -------------------------------- | ------------------------------------------------------------------------ |
| `enabled`               | `false`                          | Glavni prekidač — zaključavanje modela **zadano je isključeno**.         |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Statusi izvora koji se računaju kao neuspjeh opsega modela.              |
| `baseCooldownMs`        | `120_000` (120 s)                | Početno trajanje zaključavanja za prvi neuspjeh.                         |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Ograničenje eskaliranog hlađenja.                                        |
| `maxBackoffSteps`       | `10`                             | Maksimalan broj koraka eskalacije eksponencijalnog povratnog odstupanja. |
| `useExponentialBackoff` | `true`                           | Određuje povećavaju li ponovljeni neuspjesi hlađenje eksponencijalno.    |

Postavke se trajno spremaju putem uobičajene pohrane postavki i provjeravaju prema shemi postavki
otpornosti; kartica ograničava `baseCooldownMs`/`maxCooldownMs`
(s `maxCooldownMs ≥ baseCooldownMs`) i `maxBackoffSteps`.

**Oporavak smanjenjem nakon uspjeha:** oporavak se **ne** temelji samo na isteku vremena. Zdrav
odgovor smanjuje broj neuspjeha modela, tako da model koji se oporavio usred prozora prestane
eskalirati (i bude otključan) prije isteka svog mjerača. Na uspješnom ciljnom skupu,
`open-sse/services/combo.ts` poziva `decayModelFailureCount()`
(`open-sse/services/accountFallback.ts`), što **prepolovljuje** spremljeni
`failureCount` (`Math.floor(failureCount / 2)`); kada dosegne `0`, unos zaključavanja potpuno se briše. Suprotna
funkcija `recordModelLockoutFailure()` povećava broj (i eskalira hlađenje) za neuspjehe unutar
prozora eskalacije. Ovo smanjenje nakon uspjeha nadopunjuje običan istek mjerača —
bilo koji put može ponovno omogućiti model.

**Stanje:** blokade se drže **u memoriji** (karte `Map` po procesu s ključevima
`ModelLockoutEntry` u obliku `provider:connectionId:model`, a blokade za točan opseg u obliku
`provider:connectionId:exact:model`), ne pohranjuju se u
bazu podataka — gube se pri ponovnom pokretanju. _Postavke_ se pohranjuju; aktivno _stanje_ blokade je privremeno.

---

## 4. Kontrola istovremenosti dijeljenja kvota (v3.8.36)

Pretplatnički računi (GLM, MiniMax, itd.) često prihvaćaju samo ~ 1–3 istodobna zahtjeva; prekoračenje toga pokreće 429s i hlađenje. Ovo je akutno pod** kvota-udio** (`qtSd/…`) kombinacije, gdje nekoliko API ključeva dijeli jedan uzvodni račun. Tri sloja štite zajednički račun od poplave.

### Ograničenje istovremenosti po povezivanju (`max_concurrent`)

Svaka veza pružatelja može deklarirati `max_concurrent` strop (`provider_connections.max_concurrent`, postavljeno u modalnoj vezi / API / DB). Ostavite prazno da nema ograničenja. Ovo je jedini gumb koji pokreće sloj serijalizacije ispod — postavite ga na stvarnu konkurentnost računa (npr. GLM ~ 1, MiniMax ~ 2).

### Ograničenja istovremenosti po modelu (`modelConcurrency`)

Veza može dodatno deklarirati točne gornje granice konkurentnosti po modelu unutar svoje `rateLimitOverrides` karte:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Postavite ga u način povezivanja (** Ograničenje brzine nadjačava → ograničenja istovremenosti po modelu** , jedan `model=cap` po retku) ili putem `PATCH /api/providers/[id]` s istim oblikom JSON. Ključna semantika:

- **Na razini veze u odnosu na model:** `maxConcurrent` ostaje zajednički strop za cijelu vezu. Kada se oba primjenjuju, oba se vrata dobivaju atomski u istim kompozitnim vratima (`global → provider → account → model`); učinkovito ponašanje je stroža primjenjiva granica.
- **Točno podudaranje modela i ključa:** ključ je niz modela koji se prosljeđuje izvršitelju nakon rješavanja usmjeravanja — obično goli uzvodni ID modela (`glm-5`), a ne `provider/model` alias na strani klijenta (`zai/glm-5` ne odgovara `glm-5`). Vrijednosti su plafoni istodobnih zahtjeva cijelog pozitivnog broja.
- **Lokalno čekanje u redu, bez otkrivanja:** višak zahtjeva u red čekanja lokalno s postojećom queue/timeout semantikom (utipkane `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` pogreške pristupa). OmniRoute ne otkriva niti zaključuje uzvodnu politiku — provodi točne gornje granice koje je operater konfigurirao. Zasićena vrata modela nikada ne onemogućuju pružatelja i nikada ne stvaraju trajno zaključavanje modela; uzvodno ponašanje 429/cooldown/fallback ostaje backstop pogreške.
- **Opseg po vezi, po procesu:** caps su po vezi baze podataka i drže se u memoriji, tako da dvije veze koje ponovno koriste isti uzvodni API ključ ne koordiniraju jedna s drugom.
- **Nekonfigurirano znači nepromijenjeno:** izostavljanje karte (ili ostavljanje polja nadzorne ploče praznim) ne dodaje vrata modela. Primjer konfiguracije bez navođenja ograničenja univerzalnog pružatelja:

```text
glm-5=1
glm-4.7=3
```

### Serijalizacija zahtjeva za dijeljenje kvota

Kada slanje dijeljenja kvote cilja na vezu koja deklarira pozitivan `max_concurrent`, istodobni zahtjevi prema toj** račun** se serijaliziraju kroz semafor po vezi (ključ `qsconn:<connectionId>`): višak zahtjeva** čekati u redu** umjesto poplave računa. jeste** fail-open** — zasićeni red čekanja ili vremensko ograničenje nastavlja se bez utora umjesto da ikada odbije zahtjev koji se može poslati. Uključi se** Postavke → Otpornost → Kvota-dijeljenje po povezivanju istovremenost** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, zadano uključeno). Bez `max_concurrent` capa ponašanje je nepromijenjeno.

> Vrata za usmjeravanje dijeljenja kvota (`selectQuotaShareTarget`, DRR + P2C) su sama po sebi otvorena i samo _oduzimaju prioritet_ at-cap vezi — sa skupom s jednom vezom koju ne može teško ograničiti, tako da je ovaj semafor ono što zapravo sadrži poplavu.

### Ponovni pokušaj kombiniranog hlađenja

Za svaku kombiniranu strategiju (kada je omogućena), zahtjev koji bi kristalizirao 429 za SHORT prolazno hlađenje čeka ga i ponovno šalje umjesto vraćanja 429 — ovo pokriva TPM/RPM prozore klase Gemini (~ 60s ponovni pokušaj nakon) na kombinacijama više modela, npr. oba cilja kombinacije 2 modela pogađaju stopu po modelu granica. Ograničeno sa `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) u** Postavke → Otpornost** . Nikada ne čeka na `quota_exhausted` (zaključano do ponoći) ili auth/not-found razloge. S postavljenim `comboTimeoutMs`, čekanje koje ne može završiti prije tog roka ne počinje (#18998): kombinacija odgovara odjednom svojim odgovorom terminala umjesto `COMBO_TIMEOUT` 504.

Kombinacija se može isključiti pomoću `config.comboCooldownWaitEnabled: false`. Samo doslovni `false` onemogućuje ta zajednička kombinirana čekanja (hlađenje nakon otpreme i circuit-open/model-lock čekanja prije otpreme) i njihovo produženje vremenskog ograničenja proračuna čekanja-donjeg praga. Nedostaje ili `true` čuva globalnu politiku; `true` ne može omogućiti globalno onemogućeno čekanje. Eksplicitni `targetTimeoutMs` ipak pobjeđuje. Ovo isključivanje ne mijenja zasebno čekanje prije slanja native-Codex turn-pin.

Ista vrata pokrivaju slučaj prije slanja (#16319): kada je svaki cilj kombinacije preskočen prije bilo kakvog pokušaja jer je njegov model u kratkom prolaznom zaključavanju, put nultog pokušaja čeka zaključavanje pod istim stropovima i ponovno šalje, umjesto da odgovori na `503 ALL_TARGETS_SKIPPED` bez nagovještaja. Kada nije dopušteno čekanje (strop, pokušaj ili proračun iscrpljen, ili je značajka isključena), odgovor terminala nadograđuje se na `429 rate_limit_error` noseći `retry_after` / `reset_at` od najranijeg isteka prijelaznog zaključavanja; kvota, auth i not-found zaključavanja čuvaju 503 bez savjeta.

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

**Opseg**: lokalni red ograničavanja brzine po pružatelju+vezi (`open-sse/services/rateLimitManager.ts`, potkrijepljen Bottleneckom), jedan sloj ispod tri gore navedena mehanizma.

**`maxWaitMs` ograničava čekanje u redu; `executionMaxWaitMs` ograničava izvršavanje.** Ta su dva namjerno odvojena i nijedan ne napaja drugi.

`resilienceSettings.requestQueue.maxWaitMs` je **proračun čekanja u redu**: pokriva čekanje na slobodno mjesto kod pružatelja i zatim stajanje u statusu QUEUED, a njegov se timer briše čim posao napusti QUEUED i počne se izvršavati (`rateLimitManager.ts`, `wrappedFn`). Zahtjev koji ga prekorači nikad ne stiže do upstreama. Zadano 30000ms, dolazi iz `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` u `src/lib/resilience/settings.ts` i učvršćeno je testom `tests/unit/ratelimit-admission-control-6593.test.ts`, pa će promjena te vrijednosti taj test učiniti crvenim umjesto da ovaj odlomak tiho zastari.

`resilienceSettings.requestQueue.executionMaxWaitMs` je ono što Bottleneck prima kao `expiration` posla, čiji timer počinje tek nakon otpreme. To je sigurnosna granica za izvršitelje bez vlastitog upstream timeouta, a podiže se na izvršiteljev vlastiti timeout pokretanja fetcha kada je taj duži, pa ne može prekinuti zdrav odgovor u tijeku. Zadano 600000ms (10 min).

Proslijeđivanje proračuna reda u `expiration` ono je što je nekada ubijalo neinkrementalne gatewaye usred prijenosa — oni legitimno rade minutama prije prvih bajtova — i zato se istek izlaže kao `code: "RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504), dok proračun reda nosi kod timeouta reda. Nadjačajte bilo koji putem `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) ili nadzorne ploče (**Postavke → Otpornost**). Obje se prilikom normalizacije ograničavaju na raspon 1ms–24h.

**Prioritet, za oba:** varijabla okruženja daje samo _zadanu vrijednost_. Vrijednost pohranjena u `resilienceSettings.requestQueue` (nadzorna ploča / API patch, spremljena u `key_value`) nadjačava je, a `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` po vezi nadjačava i to. Postavljanje varijable okruženja na implementaciji koja već ima pohranjenu vrijednost stoga ništa ne mijenja — umjesto toga očistite ili ažurirajte pohranjenu postavku.

Boravak u redu ograničen je s `maxWaitMs`; `maxQueueDepth` dolje ograničava koliko pozivatelja smije biti u redu istodobno.

**Ponovni pokušaji navedeni u tijelu: tempiranje naspram blokade.** Tijelo odgovora 429 može samo navesti vlastito čekanje (Gemini `RetryInfo.retryDelay`, tekst "retry after Ns"), koje čita `updateFromResponseBody`. Čekanje koje stane u `maxWaitMs` veze jest tempiranje: limiter na to vrijeme isprazni svoj spremnik, a pozivi u redu otpreme se kad se on ponovno napuni. Čekanje duže od `maxWaitMs` nije nešto što red može izdržati — Gemini na iscrpljenu dnevnu kvotu odgovara s `retryDelay: "86399s"`. Proslijeđeni `Retry-After` na ponovno izgrađenom odgovoru 429 (#16528) već tjera fallback mehanizam da zaključa model za taj vremenski prozor, ali pauziranje limitera i zbog njega i dalje bi zaustavljalo svaki poziv koji ključ dosegne prerano (nakon resetiranja otpornosti, na primjer) za cijeli `maxWaitMs`. Kada takvo čekanje dolazi iz tipiziranog Googleovog detalja `RetryInfo` (podrijetlo `google_rpc_retry_info`) i limiter ključa već je sužen na model (vidi `getLimiterKey`), 429 umjesto toga postaje blokada modela na toj vezi (`lockModelForLongBodyRetry` u `open-sse/services/rateLimitManager/bodyRetryPause.ts`, ograničena na 24h), a limiter ostaje nepauziran. Odabir računa preskače na temelju te blokade putem `isModelLocked()`, kao što to čini i provjera kombinacije prije otpreme za ciljeve pripete na vezu. Na antigravityju, čiji je limiter po obitelji kvota, blokada je na točnom modelu, kao i njegove druge blokade kvota. Ime koje je klijent zatražio također se zaključava kada ga je alias razriješio na taj model, jer te provjere koriste zatraženo ime; zaključano je točno (`lockExactModel`), pa alias koji prelazi obitelj kvota antigravityja ili opseg codexa nikada ne zaključava vlastito ime. Prozni nagovještaj, netipizirani `retryDelay` ili limiter koji dijeli cijela veza zadržavaju pauzu. Kada limiter koji je put 429 upravo ponovno izgradio ipak pauzira, pozivatelj čije preostalo vrijeme u redu završava prije kraja pauze odmah se odbija kodom timeouta reda (`checkLimiterPause`), umjesto da to vrijeme odčekuje; zabilježeni kraj usidren je prije nego što se limiter izgradi, gdje Bottleneck pokreće svoj sat osvježavanja, i svaka kasnija promjena spremnika ga zaboravlja. Pokriveno s `tests/unit/rate-limit-long-body-retry-lockout.test.ts` i `tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — opcionalno ograničenje prijema (novo).** `resilienceSettings.requestQueue.maxQueueDepth` ograničava koliko zahtjeva smije istodobno stajati u redu (još nisu otpremljeni) za jednog pružatelja+vezu. Kada red već sadrži `maxQueueDepth` zahtjeva, novi se zahtjev brzo odbija s tipiziranom pogreškom `code: "RATE_LIMIT_QUEUE_FULL"` **prije** nego što uopće dosegne `limiter.schedule()` — pa je odbijanje jeftino i događa se prije svakog naknadnog rada na sažimanju upita / prijevodu za taj zahtjev. Zadano `0` = onemogućeno, čime se čuva postojeće ponašanje neograničenog reda; ograničeno na 0–100000. Nadjačajte putem `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) ili `resilienceSettings.requestQueue.maxQueueDepth` (nadzorna ploča/API patch).

Sama provjera prijema čista je funkcija (`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), pa se može jedinično testirati bez stvarnog Bottleneck limitera.

> RFC koji je otvorio #6593 također je predložio zastavicu `bypassCompressionOnRateLimit`.
> Lanac obrade `open-sse/services/compression/` u ovom repozitoriju jest
> sažimanje upita/konteksta na odlaznom LLM zahtjevu (`chatCore.ts`,
> oko bloka `resolveCompressionSettings`/`selectCompressionStrategy`),
> a ne HTTP sažimanje odgovora na sintetiziranim tijelima 429 — ne postoji
> odgovarajuća putanja koda za doslovnu zastavicu zaobilaženja. Taj korak
> sažimanja upita trenutno se također izvršava _prije_ `withRateLimit()` u
> lancu obrade zahtjeva, pa je preuređivanje radi njegovog preskakanja pri
> odbijanju zbog punog reda odvojena, veća promjena od opsega ovog problema;
> namjerno **nije** implementirana ovdje i ostavljena je kao naknadni zadatak
> ako dobitak u uštedi CPU-a vrijedi rizika preuređivanja.

### Sigurnosna mreža automatskog omogućavanja ograničenja brzine i zaštita veze (`rateLimitProtection`)

**Sigurnosna mreža automatskog omogućavanja** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, zadano `true`):
Prema zadanim postavkama, OmniRoute automatski omogućuje zaštitu reda ograničenja brzine za sve aktivne veze pružatelja s API ključem (`getProviderCategory(provider) === "apikey"`). To osigurava da dolazni zahtjevi prema upstream API ključevima osjetljivima na ograničenje brzine budu stavljeni u red i prigušeni kroz Bottleneck, umjesto da nalete na upstream pogreške 429. Sigurnosna mreža može se nadjačati putem varijable okruženja `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` onemogućuje, `true`/`1`/`on` prisilno uključuje), koja ima prednost nad trajno pohranjenom postavkom nadzorne ploče (**Postavke → Otpornost** / `PATCH /api/resilience`).

**Semantika `rateLimitProtection` po vezi:**
Zaštita ograničenja brzine po vezi prati se putem booleovskog polja `rateLimitProtection` na vezama pružatelja (trajno pohranjenog kao `rate_limit_protection` u SQLite):

- **Eksplicitno uključeno (`rateLimitProtection === true`)**: Zaštita ograničenja brzine izričito je omogućena za ovu vezu, bez obzira na kategoriju pružatelja ili je li sigurnosna mreža automatskog omogućavanja uključena.
- **Eksplicitno isključeno (`rateLimitProtection === false`)**: Onemogućuje eksplicitnu zaštitu, ali **ne** isključuje aktivnu vezu s API ključem iz globalne sigurnosne mreže automatskog omogućavanja. U `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`), `false` i `undefined` ekvivalentni su: samo se `rateLimitProtection === true` tretira kao eksplicitno nadjačavanje. Ako je `rateLimitProtection` `false` (ili nije postavljeno), aktivna veza s API ključem i dalje zadovoljava uvjet automatskog omogućavanja i ostaje zaštićena ograničenjem brzine.
- **Nema isključivanja po vezi**: Operator trenutno ne može izraziti "ova pojedina aktivna veza s API ključem mora raditi bez zaštite reda ograničenja brzine" uz zadržavanje aktivnog automatskog omogućavanja za ostale. Za potpuno izvođenje veza s API ključem bez redova ograničenja brzine, sigurnosna mreža mora se globalno isključiti (`RATE_LIMIT_AUTO_ENABLE=false` ili `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Podržane putanje pisanja:**

- **`POST /api/rate-limits`**: Podržana upravljačka putanja pisanja za prebacivanje `rateLimitProtection` za vezu (`{ connectionId: string, enabled: boolean }`). Poziv s `enabled: true` uključuje eksplicitnu zaštitu; poziv s `enabled: false` uklanja eksplicitnu zaštitu (iako aktivne veze s API ključem ostaju pokrivene globalnom sigurnosnom mrežom ako je automatsko omogućavanje uključeno).
- **`PUT /api/providers/[id]`**: Namjerno **ne** prihvaća niti mijenja `rateLimitProtection` (#11278). Ažuriranje metapodataka veze pružatelja putem `PUT /api/providers/[id]` nikada neće promijeniti trajno pohranjeno stanje zaštite ograničenja brzine.

---

## 6. Nadzor propusnosti sporog toka (#9709)

Dodatni `resilienceSettings.streamRecovery.throughputWatchdog` guard detektira uzvodni prijenos koji još uvijek šalje dijelove, ali proizvodi izlaz pomoćnika ispod konfigurirane brzine korisnog izlaza. Namjerno se razlikuje od vremenskog ograničenja mirovanja: otkucaji srca i metapodaci ne poništavaju nijedan tajmer i ne računaju se kao napredak. Također se razlikuje od roka teškog pokušaja (#9153), koji ostaje apsolutna sigurnosna gornja granica bez obzira na kvalitetu ispisa.

Watchdog zahtijeva razdoblje zagrijavanja nakon kojeg slijedi potpuni pokretni prozor prije nego što može prekinuti. Broji tekstualne delte iz dovršetaka razgovora i odgovora API izlaznih događaja (konzervativni UTF-8 bajt proxy), zanemaruje događaje samo za upotrebu i prazne događaje i obustavlja prosudbu dok su događaji pozivanja alata ili razmišljanja u tijeku. Onemogućen je prema zadanim postavkama i može se omogućiti pomoću `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (ta env vrijednost postavlja samo zadani — a spremljeni `resilienceSettings.streamRecovery.throughputWatchdog.enabled` boolean pobjeđuje; pogledajte bilješku o prednosti env-vs-dashboard na vrhu ovog vodiča); prozor, zagrijavanje, minimalna brzina i minimalni mjerljivi učinak ograničeni su normalnim slojem normalizacije postavki otpornosti.

Kada je omogućeno, prekid nadzornog psa primjenjuje se samo na aktivni uzvodni pokušaj. Prije bilo kakvih bajtova vidljivih klijentu, postojeći put ranog oporavka istog računa može ponovno otvoriti pokušaj. Nakon predaje, stream se nikad ne reproducira slijepo; samo postojeći sigurni srednji ugovor o nastavku može spojiti sufiks. Finalizacija ostaje jednostruka, tako da se obračun korištenja i izdavanje semafora ne dupliciraju.

---

## 7. Ponovno postavljanje statusa uzvodnog sustava (pogrešno navedene kvotne pogreške)

**Opseg:** jedan uzvodni pristupnik koji privremenu iscrpljenost kvote prijavljuje pogrešnim HTTP statusom.

**Svrha:** ispraviti obmanjujući status PRIJE klasifikacije kako bi nizvodni potrošači (mehanizam za prebacivanje, agregacija combo i odgovor usmjeren klijentu) vidjeli stvarnu prirodu pogreške koja se može ponovno pokušati.

Neki pristupnici iscrpljenost PRIVREMENE kvote označavaju HTTP statusom koji se ne može ponovno pokušati. `agentrouter.org` vraća `403` (ponekad `400`) s kineskim tijelom (`用户额度不足` / `额度不足`) umjesto standardnog `429`. Klijenti poput Claude
Codea tretiraju `403` kao trajnu pogrešku i prekidaju sesiju, a bez ispravka
bi je mehanizam za prebacivanje klasificirao kao `AUTH_ERROR`, a ne kao događaj
povezan s kvotom.

**Implementacija:**

- Registar + podudaranje: `open-sse/config/upstreamStatusRestatement.ts` — popis pravila po pružatelju (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), koji se podudara putem `applyStatusRestatement()`.
- Mjesto poziva: blok `providerFailure:` u `open-sse/handlers/chatCore.ts`
  (oko retka 3654), odmah nakon što `parseUpstreamError()` raščlani uzvodni
  odgovor s HTTP statusom pogreške (`!providerResponse.ok`) i prije pokretanja
  bilo kakve klasifikacije, tako da svaki nizvodni potrošač vidi ispravljeni
  status. Pogreške ugrađene u SSE tok `200` slijede zaseban, kasniji put
  raščlambe toka i danas **nisu** obuhvaćene ovom kukicom — to je poznato
  ograničenje koje još nije potrebno za pogrešni status agentroutera (koji se
  pojavljuje kao HTTP status pogreške).
- Prikladnost za ponovni pokušaj: `429` se nalazi u
  `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`), pa ponovno postavljena pogreška prenosi stvarni prozor za ponovni pokušaj umjesto da se prikaže kao neaktivni `403`.
- Sintetički `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`)
  samo je ono što ponovno postavljeni odgovor priopćava **klijentu**; on sam
  po sebi nije trajanje internog hlađenja/blokade veze — njime zasebno upravlja
  mehanizam koji stvarno obrađuje ponovno postavljenu pogrešku (eskalirajuće
  povratno čekanje Connection Cooldowna, §2, s osnovnih `3s` za pružatelje API
  ključeva; ili Model Lockout, §3, za pružatelje kvota po modelu poput
  agentroutera). Usmjerivač može interno postati podoban za ponovni pokušaj
  prije isteka prozora od 60 s koji oglašava klijentu — to je namjerni prostor,
  a ne programska pogreška.

Trajne pogreške (`无权访问模型` — nema pristupa ovom modelu) agentroutera
NIKADA se ponovno ne postavljaju: `excludeMarkers` poništava pravilo čak i kada
se `textMarkers` podudare, pa pogreška zadržava izvorni status i ništa je
zauvijek ne pokušava ponovno. Odgovarajuće pravilo klasifikacije pružatelja
(`agentrouter-model-access-denied` u `open-sse/config/providerErrorRules.ts`:
`reason: "auth_error"`, `scope: "model"`, deklarirano osnovno hlađenje `6h`)
provjerava `checkFallbackError` (`open-sse/services/accountFallback.ts`)
_prije_ ranog generičkog povratka za kategoriju apikey `FORBIDDEN`, uz uvjet
`honorsRuleLockScope(provider)` (#10334 — trenutačno ekskluzivno za agentrouter
putem popisa dopuštenih pružatelja `HONORS_RULE_LOCK_SCOPE_PROVIDERS` u
`providerErrorRules.ts`). Deklarirano hlađenje pravila prosljeđuje se kao
`fallbackResult.baseCooldownMs`, ali se i dalje koristi postojeći put blokade
po modelu kvote (`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`, koji se u #10334 nije promijenio osim izvora
trajanja hlađenja): ograničava se na vrijednost `mlSettings.maxCooldownMs`
operatora (zadano `1_800_000ms` / 30 min), kao i svaka druga blokada modela, a
_postojeći razlog blokade_ ostaje prethodno hardkodirani `"forbidden"`, a ne
`"auth_error"` iz pravila — u cijelosti se uvažava samo trajanje hlađenja, ne i
niz razloga. Sama veza ostaje aktivna; susjedni modeli na istoj vezi nisu
pogođeni.

Ponovno postavljene pogreške kvote (`额度不足`) u produkciji dolaze do pravila
pružatelja (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`,
`scope: "connection"`, bez vlastitog deklariranog hlađenja — primjenjuje se
zadano skalirano povratno čekanje sloja trajne pohrane). Od #10334, `scope` u
`ProviderErrorRuleMatch` koristi se od početka do kraja, ali **samo** za
pružatelje na popisu dopuštenih `HONORS_RULE_LOCK_SCOPE_PROVIDERS`
(`providerErrorRules.ts` — danas samo `"agentrouter"`, uz provjeru putem
`honorsRuleLockScope()`). Za sve ostale pružatelje `scope` ostaje samo
informativan, točno kao i prije #10334.
`checkFallbackError` izloženi opseg podudarenog pravila postavlja u
`fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) zajednička je zaštita koja potvrđuje da je
`ruleScope` doista sigurno uvažiti kao signal na razini veze koji se sam
oporavlja (opseg `"connection"`, razlog `quota_exhausted`, nikad
`permanent`, nikad `creditsExhausted` — zaštita od budućeg uparivanja opsega
`"connection"` s trajnim stanjem računa). Pozivaju ga dva potrošača:

- **Trajnost** (`markAccountUnavailable()`, `src/sse/services/auth.ts`):
  umjesto prelaska u granu blokiranja **po modelu** pružatelja za prosljeđivanje
  (agentrouter ima `passthroughModels: true` → `hasPerModelQuota()`
  vraća `true`), primjenjuje **privremeno hlađenje veze** —
  `testStatus: "unavailable"` + `rateLimitedUntil`, nikad završni status
  (`credits_exhausted`/`banned`/`expired`) — tako da se veza sama oporavi
  nakon isteka hlađenja, umjesto da zahtijeva ručno ponovno postavljanje
  vjerodajnica.
  Preskače se za veze s `disableCooling: true` (#2997): ta se opcija
  odricanja umjesto toga prebacuje na blokiranje po modelu (dokumentirani
  kompromis — pogledajte komentar koda iznad grane).
- **Usmjeravanje kombinacije unutar istog zahtjeva** (`applyComboTargetExhaustion()`,
  `open-sse/services/combo/targetExhaustion.ts`): ista zaštita označava
  vezu u skupu `exhaustedConnections` u memoriji, s ključem
  `${provider}:${connectionId}`. Time se preskače samo preostali cilj ISTOG
  ZAHTJEVA koji _sam već sadrži taj točan `connectionId`_ u vlastitom objektu
  cilja (`getExhaustedTargetSkipReason()`,
  `open-sse/services/combo/comboPredicates.ts`, `if (provider &&
connectionId)` prije dohvaćanja iz `exhaustedConnections`) — obična
  kombinacija s popisom modela, u kojoj susjedni ciljevi nemaju vlastiti
  pripadajući `connectionId`, a jedan se razrješava po slanju iz zaglavlja
  `X-OmniRoute-Selected-Connection-Id` odgovora, nikad ne dolazi do tog
  podudaranja ključeva. U tom uobičajenom slučaju stvarna zaštita od toga da
  preostala etapa ponovno upotrijebi upravo iscrpljeni račun NIJE ovaj Set —
  to je prethodno opisana trajna pohrana (veze `rateLimitedUntil` sada je u
  budućnosti), u kombinaciji s time da ova ista zaštita zaustavlja dodavanje
  pružatelja u `transientRateLimitedProviders` za taj neuspjeh (pogledajte
  „Dizajn u dvije faze” i komentar koda uz granu
  `isAgentrouterConnectionQuotaScope` u `targetExhaustion.ts`): budući da taj
  Set ostaje neoznačen, `allowRateLimitedConnection` prisilno dopuštanje iz
  `combo.ts` (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) NE
  aktivira se za preostale etape pružatelja, pa se filtar
  `rateLimitedUntil` pri odabiru vjerodajnica (`src/sse/services/auth.ts:1238`)
  normalno primjenjuje, a preostala etapa ili odabire drugu, još uvijek
  prihvatljivu agentrouter vezu ili ne uspijeva jer nema dostupnih
  vjerodajnica — ne vraća se prisilno na vezu koja je upravo stavljena na
  hlađenje ovom granom.

### Dizajn u dvije faze: ponovno navođenje statusa, zatim klasifikacija

Ponovno navođenje statusa (`upstreamStatusRestatement.ts`) i pravila
klasifikacije pružatelja (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) zasebni su registri koji se oba temelje na
identifikatoru pružatelja i tekstualnim oznakama, ali izvršavaju se na
različitim mjestima i služe različitim svrhama: ponovno navođenje rano
prepisuje HTTP status u `chatCore.ts`; pravila klasifikacije odabiru
rezervni `reason` i zaključavaju `scope`
(`model` / `provider` / `connection`) unutar `checkFallbackError()`
(`open-sse/services/accountFallback.ts`).

Pravila klasifikacije vide samo puni **tekst** pogreške (potreban za
podudaranje s oznakama u tijelu poput `额度不足`) za pružatelje navedene na
popisu dopuštenih `FULL_TEXT_RULE_PROVIDERS` u `providerErrorRules.ts` —
trenutačno samo `"agentrouter"`. Za svakog drugog pružatelja iz **ugrađenog
kataloga**, `checkFallbackError` prosljeđuje funkciji
`getProviderErrorRuleMatch` samo strukturiranu pogrešku (`{code, type}`),
što je dovoljno za pravila temeljena na zaglavlju/statusu/kodu, ali ne vidi
oznake u tekstu tijela. Pomoćna funkcija `resolveRuleMatchBody()` provodi
taj odabir: puni tekst pogreške za pružatelje na popisu dopuštenih, a
strukturiranu pogrešku u suprotnom. Dodavanje **ugrađenog** pružatelja u
`FULL_TEXT_RULE_PROVIDERS` izričita je opcija uključivanja po pružatelju —
ona postoji kako bi zadani put za svakog pružatelja koji nije na popisu
ostao potpuno nepromijenjen na razini bajtova.

`scope` pravila (`model` / `provider` / `connection`) zasebna je opcija
uključivanja u odnosu na `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError`
izlaže ga samo kao `fallbackResult.ruleScope`, a potrošači nizvodno
uvažavaju ga kao bilo što više od informativne oznake samo za pružatelje
na popisu dopuštenih `HONORS_RULE_LOCK_SCOPE_PROVIDERS` u istoj datoteci
(uz provjeru putem `honorsRuleLockScope()` — danas samo `"agentrouter"`).
Pogledajte „Ponovno navedene pogreške kvote” iznad za objašnjenje što
podudaranje `scope: "connection"` zapravo radi nakon što je pružatelj
dodan na taj popis dopuštenih.

**#11104 — pravila koja je deklarirao operator zaobilaze oba popisa dopuštenih.** Operator može tijekom izvođenja deklarirati pravilo po pružatelju putem `settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`)
bez uređivanja ove datoteke. Uvjetovanje operatorskog pravila popisima
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — popisima
namijenjenima zaštiti **zadanog** ponašanja pravila ugrađenog kataloga —
učinilo bi mehanizam postavki neaktivnim za svakog pružatelja osim onih
koji su već navedeni na tim popisima, budući da je deklariranje pravila
već izričita opcija uključivanja operatora. `resolveRuleMatchBody()` i
`honorsRuleLockScope()` najprije provjeravaju
`hasOperatorRuleForProvider()`: pružatelj s operatorskim pravilom dobiva
neobrađeni tekst pogreške i uvažava njegov deklarirani `scope`, neovisno
o tome pojavljuje li se i na jednom od tih popisa dopuštenih.

**Pravila koja je deklarirao operator** (`OperatorProviderErrorRule`):
svako pravilo ima neobavezni `status` i neobavezni `match` (običan podniz
teksta pogreške koji ne razlikuje velika i mala slova, nikad RegExp, pa ne
može uzrokovati ReDoS), a mora postaviti barem jedno od ta dva polja. Kada
su postavljena oba, povezana su operatorom AND; izostavljeno polje podudara
se sa svime, pa `{match: "insufficient_quota"}` odgovara svakom statusu
koji sadrži taj kod. Pobjeđuje prvo podudarno pravilo.
`cooldownMs` prihvaća najviše 30 dana; ukupno je dopušteno najviše 50
pravila.

**Zadane vrijednosti za sve slučajeve** (`settings.providerErrorDefaults`, uključivanje po želji, postavlja se putem
`setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}`
s `cooldownMs` od 1 minute do 30 dana. Zadana se vrijednost primjenjuje samo kada se nije podudaralo nijedno operatorsko pravilo ni ugrađeno pravilo kataloga, i samo na pogreške 402, 403, 408, 429 i 5xx. Pogreške oblika zahtjeva (400, 404, 409, 413, 422) i samostalne pogreške 401 zadržavaju vlastitu obradu. Bez eksplicitnog `reason`, razlog dolazi iz statusa, na isti način kao što to radi `classifyError`. Deklariranje zadane vrijednosti računa se kao operatorsko pravilo za `hasOperatorRuleForProvider()`, pa se njezin `scope` (zadano `"connection"`) poštuje. Učinkovito trajanje hlađenja zadane vrijednosti dulje je od njezina `cooldownMs` i vlastite upute pružatelja za ponovni pokušaj (`Retry-After`, `x-ratelimit-reset` ili uputa za resetiranje u tijelu, ista ona koju engine poštuje kada je uključena postavka za hlađenje veze „koristi uzvodne upute za ponovni pokušaj”), tako da zadana vrijednost može produljiti kratku uzvodnu uputu, ali nikada ne može skratiti stvarno resetiranje. Eksplicitno operatorsko pravilo zadržava svoj točan `cooldownMs`. Ni pravilo ni zadana vrijednost ne zaobilaze zaštite hlađenja veze u `markAccountUnavailable`: aktivno, dulje hlađenje nikada se ne skraćuje, a terminalni status nikada se ne prepisuje. Ugrađeni detektori teksta koji se ranije pokreću u `checkFallbackError` (potrošeni krediti, dnevna kvota, deaktiviran račun) i dalje imaju prednost za vlastite izraze.

**Poznati nedostatak — `providerRuleRegistry` nikada se ne provjerava za HTTP 400.**
Grana `BAD_REQUEST` u `checkFallbackError` u potpunosti klasificira status 400 putem vlastitih polja uzoraka (`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS` itd. u `accountFallback.ts`) i vraća se prije nego što se dosegne grana `configuredRule`/`getProviderErrorRuleMatch` iznad nje.
Ugrađeno pravilo kataloga (ili operatorsko pravilo) sa `status: 400` sintaktički je valjano, ali se nikada neće aktivirati. Nijedno postojeće pravilo danas ne cilja 400, pa to ne utječe ni na što u produkciji — ali buduće pravilo za 400 prvo zahtijeva izmjenu ove grane, što je veća promjena od dodavanja pravila (ponovno klasificira 400 za svakog pružatelja koji se već oslanja na ponašanje polja uzoraka) i izvan je opsega dodavanja pravila za jednog pružatelja.

### Dodavanje novog pristupnika koji pogrešno navodi kvotu

1. Registrirajte jedno polje pravila u `statusRestatementRegistry`
   (`open-sse/config/upstreamStatusRestatement.ts`). Neka `textMarkers`
   budu specifični za pružatelja; nikada nemojte ponovno upotrebljavati generičke engleske izraze koji se preklapaju sa
   `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Po želji registrirajte pravila klasifikacije u
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) kako biste odabrali odgovarajući opseg zaključavanja (`connection` za kvotu na razini računa, `model` za pogreške po modelu). Ovaj korak u produkciji ima učinka samo za pružatelje čija pravila trebaju puni tekst pogreške (oznake u tijelu): dodajte identifikator pružatelja u `FULL_TEXT_RULE_PROVIDERS` u istoj datoteci — u suprotnom `checkFallbackError` pravilu uvijek prosljeđuje samo strukturiranu pogrešku `{code, type}`, pa se pravilo koje provjerava tekst tijela nikada neće podudarati sa stvarnim prometom.
   Pravila koja se podudaraju isključivo prema `status`/`headers` (poput onih za Opencode ili Minimax) ne trebaju ovo uključivanje. Odvojeno od toga, ako pravilo deklarira `scope: "connection"` i namjera je stvarno hlađenje na razini veze uz preskakanje kombinacije za isti zahtjev (a ne samo informativna oznaka), dodajte identifikator pružatelja u `HONORS_RULE_LOCK_SCOPE_PROVIDERS` u istoj datoteci — to upravlja potrošnjom u stilu `isAgentrouterConnectionQuotaScope()` u `markAccountUnavailable()`
   (`src/sse/services/auth.ts`) i
   `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`); bez toga `scope`
   i dalje prolazi kroz `fallbackResult.ruleScope`, ali ništa ne djeluje na temelju njega.
3. Dodajte jedinične testove po uzoru na
   `tests/unit/upstream-status-restatement.test.ts`
   i `tests/unit/agentrouter-error-rules.test.ts` (uključujući zaštite not-permanent / not-creditsExhausted i — ako pružatelj treba popis dopuštenih — test koji potvrđuje da `resolveRuleMatchBody()` vraća puni tekst samo za tog pružatelja).

Nisu potrebne nikakve izmjene u `chatCore.ts`, `classifyError` ili combo.

#### Zaključavanje grupirano prema izlaznom segmentu (#10880)

Pružatelji u `EGRESS_BUCKETED_LOCK_PROVIDERS` (obitelj opencode) tretiraju se kao uzvodni sustav grupiran prema IP adresi (besplatna razina opencodea grupirana je prema IP adresi, a ne prema računu — pogledajte #9611): status-429 klasificiran kao
`quota_exhausted` **ili** `rate_limit_exceeded` hladi svaku vezu iz obitelji na popisu dopuštenih čija posljednja poznata izlazna IP adresa odgovara IP adresi neuspjele veze, prije nego što ih rotacija može pokušati
— čime se izbjegavaju N-1 zajamčeno neuspješni pozivi prema uzvodnom sustavu (isti obrazac kao u #10460/#10525).
`rate_limit_exceeded` namjerno je uključen: na putanji `markAccountUnavailable` pravila specifična za opencode nikada se ne podudaraju (u `checkFallbackError` ne prosljeđuju se zaglavlja/tijelo, a opencode nije u `FULL_TEXT_RULE_PROVIDERS`), pa se 429 čije tijelo sadrži tekst o kvoti pretplate ("monthly usage limit
reached") klasificira kao `quota_exhausted` putem zamjenskog pravila za tekst kvote (`buildSubscriptionQuotaFallback`, `accountFallback.ts`; hlađenje od 1 sata) prije nego što se dosegne pravilo `status_429` — dok se 429 bez teksta kvote (obično ograničavanje brzine) putem pravila `status_429` klasificira kao `rate_limit_exceeded` i i dalje hladi IP obitelj. Za pružatelja na popisu dopuštenih, ograničavanje brzine grupirano prema IP adresi isti je signal kao i iscrpljena kvota. Poštena ograničenja:

- **Najbolji pokušaj**: zaključavanje razrješava posljednji poznati `egress_ip` veze iz tablice `proxy_logs` (prozor od 24 h, sinkrono, bez predmemorije). Hladna predmemorija (`egress_ip` nikad nije provjeren) ili nepostojanje retka → veza koja je uzrokovala neuspjeh i dalje se hladi granom (zapisuje se kao i danas), samo se nijedna srodna veza ne zaključava.
- **Nikad terminalno**: hlađenje je obnavljajući prozor kvote
  (`testStatus: "unavailable"`); trajno stanje nikad se ne izvodi iz signala na razini IP-a. Veze s `disableCooling` u potpunosti preskaču granu.
- **Granularnost zaključavanja mijenja se za obitelj na popisu dopuštenih**: ovo je promjena opsega, a ne samo optimizacija srodnih veza. opencode je pružatelj `passthroughModels`, pa je prije ove grane pogreška 429 uzrokovala zaključavanje po MODELU; sada uzrokuje hlađenje veze — uključujući operatora koji pokreće samo jednu vezu bez ijedne srodne veze. To je granularnost koju tablica pravila za opencode već proglašava ispravnom (`scope: "connection"`,
  `providerErrorRules.ts`), ali se dosad nikad nije poštovala jer opencode nije u `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Grana sama zapisuje hlađenje veze koja je uzrokovala neuspjeh i `backoffLevel`, oponašajući granu agentrouter koja vrijedi za opseg veze, te se vraća — blok po modelu i generički put ispod nikad se ne dosežu.
- **Combo uključen**: poput grane agentrouter, opseg namjerno zanemaruje snižavanje `persistUnavailableState`/`isCombo` koje pozivatelj combo primjenjuje na 429. Zaključavanje po modelu nije slabiji oblik ovog opsega, već je pogrešna jedinica: ne govori ništa o iscrpljenom IP-u, pa bi rotacija combo i dalje trošila jedan zajamčeno neuspješan poziv po srodnoj vezi.
- **Sigurnost srodnih veza**: srodna veza koja je već terminalna (banned/credits_exhausted) ili je već u duljem hlađenju nikad se ne prepisuje.
- **Ekskluzivni popis dopuštenih**: proširivanje `EGRESS_BUCKETED_LOCK_PROVIDERS` izričita je odluka vlasnika; nema generičkog povezivanja (obrazac #10334/#10419). Upit za srodne veze povezuje isti popis dopuštenih umjesto da ga ponavlja kao SQL literal, pa njegovo proširivanje ostaje promjena u jednom retku.
- **Rotacija izlaznog IP-a u oba smjera**: prozor pretraživanja (24 h) mnogo je širi od TTL-a predmemorije izlaznog IP-a (5 min), pa je "posljednji poznati IP" povijest, a ne trenutačno stanje. Ako se proxy veze rotirao unutar prozora, zaključavanje može **promašiti** uistinu zajednički IP (zabilježeni IP novi je i nije iscrpljen) — i simetrično može **ohladiti srodnu vezu koja je u međuvremenu promijenila IP** i više ne koristi iscrpljeni IP. Drugi slučaj tu srodnu vezu košta jednog prozora hlađenja; oba su prihvaćena ograničenja najboljeg pokušaja pretraživanja temeljenog na povijesti.
- **Trošak**: dva ograničena pretraživanja `proxy_logs` (prozor filtriran preko `idx_pl_timestamp`), samo pri učestalosti 429. Nema novog indeksa (migracija 134 YAGNI). Izmjereno na kopiji baze sa stvarnim prometom umjerene veličine; instanca s velikom propusnošću sadržava proporcionalno više redaka u istom prozoru.

## Ostale značajke otpornosti

- **22 strategije usmjeravanja** (prioritetni, ponderirani, kružni, kontekstni relej, prvo popuni, p2c, nasumični, najmanje korišten, troškovno optimiziran, reset-svjestan, reset-window, expiry-first, headroom, kvotno ponderiran, strogo nasumičan, automatski, lkgp, kontekstno optimiziran, cache-optimiziran, fuzija, cjevovod, jev) — vidi [AUTO-COMBO.md](../routing/AUTO-COMBO.md).
- **Usmjeravanje s ponovnim postavljanjem** (v3.8.0) — daje prioritet vezama prema vremenu resetiranja kvote.
- **Degradacija pozadinskog načina rada** — odgovori API `background: true` degradiran na sinkronizaciju s upozorenjem.
- **Dinamičko otkrivanje ograničenja alata** — odustaje od pružatelja usluga kada dođe do ograničenja broja alata.
- **Hitna pomoć** — kontrolira `OMNIROUTE_EMERGENCY_FALLBACK`; operateri ga mogu nadjačati sa stranice Oznake značajki bez ponovnog pokretanja.

---

## Kada je sama OmniRoute nedostupna

Prekidač strujnog kruga dobavljača, hlađenje veze i zaključavanje modela rade unutar pristupnika. Ako klijent ne može doći do pristupnika, javlja se pogreška veze. OmniRoute ne može presresti taj kvar. Klijent odlučuje hoće li pokušati ponovno i koju će poruku prikazati.

OmniRoute trenutno ne pruža zamjenu na strani klijenta i ne definira nikakvu politiku za to. Konfigurirajte bilo koju alternativnu rutu u klijentu ili ispred pristupnika.

- `GET /api/health` provjerava živost bez autentifikacije.
- `GET /api/health/ping` provjerava spremnost, uključujući i odgovara li baza podataka.
- `GET /api/monitoring/health` daje autentificiranim pozivateljima dublji zdravstveni pregled.
- `omniroute launch <tool>` ispituje `/api/monitoring/health` prije pokretanja klijenta. Automatski može pokrenuti lokalni pristupnik. Uz `--no-start`, nedostupni pristupnik rezultira `GatewayUnreachable` i izlaznim kodom `69`.

Za odspajanje klijenta sa OmniRoute slijedite opciju [Vrati konfiguraciju klijenta](../guides/UNINSTALL.md#revert-client-configuration).

---

## Otklanjanje pogrešaka

- Weighted combo odgovara s `503 all_targets_cooling_down` (`Retry-After` postavljen, `diagnostics.excluded` navodi svaki cilj s `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → pool je konfiguriran i povezan, svaki je cilj samo isključen timerom otpornosti; upozorenje `[COMBO] Weighted selection: every target excluded before dispatch — …` navodi razloge i preostale sekunde. `404 no_executable_targets` iz istog combo-a znači da nije bio uključen nijedan timer otpornosti (nema ništa za izvršiti ili je svaki račun pao na provjeri dostupnosti). Implementirano u `open-sse/services/combo/pinRecovery.ts` na temelju isključenja prikupljenih u `targetResolution.ts`.
- Svi ključevi za jednog davatelja preskočeni → provjerite i stanje prekidača I `rateLimitedUntil`/`testStatus` svake pojedine veze.
- Davatelj trajno isključen nakon prozora resetiranja → kod čita sirovo `state` umjesto `getStatus()`/`canExecute()`.
- Jedan ključ ne uspijeva, ostali bi trebali raditi → dajte prednost hlađenju veze nad prekidačem.
- Samo jedan model ne uspijeva → dajte prednost blokadi modela nad hlađenjem veze.
- Stanje bi se trebalo samo oporaviti, ali se ne oporavlja → provjerite postoji li vremenska oznaka u budućnosti + putanja čitanja koja osvježava isteklo stanje. Trajni statusi zahtijevaju ručne izmjene.

---

## Potvrđena nedostupnost modela

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` je isključen prema zadanim postavkama i može se omogućiti bez ponovnog pokretanja. Primjenjuje se na postojane OpenAI veze s jednim ključem i kompatibilne veze s provjerljivim uzvodnim završetkom chata ili krajnjom točkom odgovora. Eksplicitni HTTP 404 mora identificirati točan model koji se šalje uzvodno. Dva neovisna zahtjeva unutar 24 sata potvrđuju odsutnost za tu vezu, reviziju, krajnju točku i model. Potvrda ističe 30 dana nakon drugog promatranja. Uspješan odgovor prihvaćen za isti opseg ga briše, a promjene vjerodajnica ili krajnje točke daju ažuriranoj vezi novu reviziju. Sonde i dalje mogu provjeriti model, a njihovi kvarovi ne doprinose potvrdi.

Usmjeravanje preskače potvrđene ciljeve i još uvijek može odabrati drugu vezu ili kombinirani cilj. Ako nijedan cilj ne ispunjava uvjete zbog potvrđene odsutnosti, izravni chat vraća `404 model_not_found`. Istek nikad ne isporučuje `Retry-After` okrenut prema klijentu. Vidljivošću kataloga i uobičajenim hlađenjima upravlja se odvojeno.

## Brza referenca — agenta za stanje izvođenja

> Doslovno premješteno iz `AGENTS.md` → "Resilience Runtime State" (PR #12743) tako da vodič za agente ostaje ispod proračuna konteksta od 40 tisuća. To je sažeti prikaz gornjih odjeljaka okrenut agentu; numerirani odjeljci ostaju puna referenca.

OmniRoute ima tri povezana, ali različita mehanizma za privremeni kvar. Neka njihov opseg bude odvojen kada otklanjate pogreške u ponašanju usmjeravanja. Pogledajte [3-slojni dijagram otpornosti](../diagrams/exported/resilience-3layers.svg) (izvor: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) za mapu na prvi pogled.

### Prekidač strujnog kruga dobavljača

**Opseg** : cijeli pružatelj, npr. `glm`, `openai`, `anthropic`.

**Svrha** : prestanite slati promet pružatelju koji opetovano pada na razini upstream/service, tako da jedan nezdravi pružatelj ne usporava svaki zahtjev.

**Provedba** :

- Osnovna klasa: `src/shared/utils/circuitBreaker.ts`
- Chat gate/execution ožičenje: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Status izvođenja API: `src/app/api/monitoring/health/route.ts`
- Dijeljeni omoti: `open-sse/services/accountFallback.ts`
- Trajna tablica stanja: `domain_circuit_breakers`

**države** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: normalan promet je dopušten.
- `DEGRADED`: kvarovi pojasa ranog upozorenja — prešli su prag degradacije, ali još ne i prag prekida; promet i dalje teče, nadzorne ploče pokazuju upozorenje. Valjani test veze ili tihi prozor bez novih grešaka vraća ga u `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` ima prozor).
- `OPEN`: pružatelj je privremeno blokiran; pozivatelji dobivaju odgovor s otvorenim krugom pružatelja ili kombinirano usmjeravanje preskače na drugi cilj.
- `HALF_OPEN`: isteklo je vremensko ograničenje resetiranja; dopustiti zahtjev za ispitivanje. Uspjeh zatvara prekidač, neuspjeh ga ponovno otvara.

**Zadane postavke** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, konzumirano putem `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` u `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` u `src/sse/handlers/chatHelpers.ts`). Razbijač cijelog pružatelja radi na `circuitBreakerThreshold` / `circuitBreakerReset`:

| Profil    | degradira na | otvara se u (`circuitBreakerThreshold`) | resetirati (`circuitBreakerReset`) |
| --------- | -----------: | --------------------------------------: | ---------------------------------: |
| OAuth     |          `5` |                                     `8` |                              `60s` |
| ključ API |          `7` |                                    `12` |                              `30s` |

`local` profil (`2` failures / `15s`) također postoji u `PROVIDER_PROFILES`, ali nije spojen na prekidač: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) prihvaća samo `oauth` ili `apikey`, a `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) vraća jedan od ta dva (neregistrirani pružatelji usluga dobivaju `apikey`).

`PROVIDER_PROFILES` također definira `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) i `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, gdje su lokalne vrijednosti inertne iz istog razloga kao gore: one pokreću** prozor vrata opt-in globalnog hlađenja pružatelja** (`PROVIDER_COOLDOWN_ENABLED`, zadano isključeno) — unos na razini pružatelja usluga u `open-sse/services/providerCooldownTracker.ts` računa se samo kao hlađenje nakon kvarova `providerFailureThreshold` unutar `providerFailureWindowMs`, a zatim se hladi za `providerCooldownMs`. Oni su NOT pragovi prekidača uživo — ne podešavaju ih očekujući ponašanje prekidača. Svaka zadana vrijednost može se nadjačati kroz `OMNIROUTE_PROVIDER_BREAKER_*` i `OMNIROUTE_CIRCUIT_BREAKER_*` env vars; referentna tablica točna za vrijeme izvođenja živi u `docs/architecture/RESILIENCE_GUIDE.md`.

Samo statusi neuspjeha na razini pružatelja trebaju aktivirati prekidač pružatelja:

```ts
(408, 500, 502, 503, 504);
```

Ne isključujte prekidač cijelog pružatelja za normalne account/key/model pogreške kao u većini slučajeva `401`, `403` ili `429`. Oni obično pripadaju hlađenju veze ili zaključavanju modela. Generički pružatelj API ključa `403` trebao bi se moći oporaviti osim ako nije klasificiran kao provider/account pogreška terminala.

Razbijač koristi lijeni oporavak, a ne pozadinski mjerač vremena. Kada `OPEN` istekne, čitanja kao što su `getStatus()`, `canExecute()` i `getRetryAfterMs()` osvježavaju stanje na `HALF_OPEN`, tako da nadzorne ploče i sastavljači kandidata za kombinacije ne isključuju zauvijek istekle pružatelje.

### Hlađenje veze

**Opseg** : jedan pružatelj connection/account/key.

**Svrha** : privremeno preskočite jedan loš key/account dok dopuštate drugim vezama za istog pružatelja da nastave posluživati zahtjeve.

**Provedba** :

- Write/update put: `src/sse/services/auth.ts::markAccountUnavailable()`
- Račun selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Izračun hlađenja: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Postavke: `src/lib/resilience/settings.ts`

Važna polja na vezama pružatelja:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Tijekom odabira računa, veza se preskače dok:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Hlađenja su također lijena: kada je `rateLimitedUntil` u prošlosti, veza ponovno postaje prihvatljiva. Nakon uspješne upotrebe, `clearAccountError()` briše `testStatus`, `rateLimitedUntil`, polja grešaka i `backoffLevel`.

Zadano ponašanje hlađenja veze:

- OAuth osnovno hlađenje: `5s`.
- Osnovno hlađenje API-ključa: `3s`.
- API-ključ `429` trebao bi preferirati uzvodne savjete za ponovni pokušaj (`Retry-After`, zaglavlja za poništavanje ili tekst za poništavanje koji se može raščlaniti) kada su dostupni.
- Ponovljeni nadoknadivi kvarovi koriste eksponencijalno odstupanje:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Zaštita od grmljavine sprječava istodobne kvarove na istoj vezi zbog opetovanog produžavanja vremena hlađenja ili dvostrukog povećanja `backoffLevel`.

Terminalna stanja nisu hlađenja. `banned`, `expired` (koji postaje terminal tek nakon N ograničenih ponovnih pokušaja putem `EXPIRED_RETRY_MAX`) i `credits_exhausted` trebaju ostati nedostupni dok se credentials/settings ne promijeni ili ih operater ne poništi. Ne prebrišite stanja terminala s prolaznim stanjem hlađenja.

### Zaključavanje modela

**Opseg** : pružatelj + veza + model.

**Svrha** : izbjegavajte onemogućavanje cijele veze kada je samo jedan model nedostupan ili ograničen kvotom za tu vezu.

Primjeri:

- Pružatelji kvota po modelu vraćaju `429`.
- Lokalni pružatelji usluga vraćaju `404` za jedan model koji nedostaje.
- Neuspjesi mode/model dopuštenja specifični za pružatelja usluga kao što su odabrani Grok načini rada.

Zaključavanje modela postoji u `open-sse/services/accountFallback.ts` i dopušta da ista veza nastavi posluživati druge modele.

### Upute za otklanjanje pogrešaka

- Ako su svi ključevi za pružatelja preskočeni, provjerite stanje prekidača pružatelja i `rateLimitedUntil`/`testStatus` svake veze.
- Ako se pružatelj pojavi trajno isključen nakon prozora za resetiranje, provjerite čita li kod neobrađeni `state` umjesto upotrebe `getStatus()`/`canExecute()`.
- Ako jedan ključ pružatelja usluga ne uspije, ali drugi bi trebali raditi, dajte prednost hlađenju veze umjesto prekidača pružatelja usluga.
- Ako samo jedan model ne uspije, radije isključite model nego hlađenje veze.
- Ako bi se stanje trebalo samooporaviti, trebalo bi imati buduće vremensko ograničenje timestamp/reset i put čitanja koji osvježava isteklo stanje. Trajni statusi zahtijevaju ručne promjene vjerodajnica ili konfiguracije.

---

## TLS fingerprinting i prikrivanje (stealth)

Prikrivanje specifično za pojedinog pružatelja (JA3/JA4, CCH, obfuskacija) dokumentirano je zasebno — vidi `docs/security/STEALTH_GUIDE.md` (git; nije kompilirano u `/docs`).

---

## Testiranje otpornosti (Faza 8 · Blok C)

Osim jediničnih testova za logiku otpornosti, tri testa izlažu runtime stvarnim
uvjetima stresa/kvara (svi su integracijski/noćni — nijedan ne blokira PR-ove):

| Test        | Što                                                                                                                                                                                                                 | Pokretanje                             |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| Chaos       | Lažni upstream čvor ubrizgava stvarnu latenciju/reset/timeout/503; potvrđuje da se prekidač kruga (circuit breaker) otvara i oporavlja te da `checkFallbackError` klasificira 503 kao fallback pogodan za oporavak. | `RUN_CHAOS_INT=1 npm run test:chaos`   |
| Heap-growth | ~500 streamova po `createSSEStream` pod `--expose-gc`; pada ako heap naraste iznad gornje granice (OOM zaštita #3069).                                                                                              | `npm run test:heap`                    |
| k6 soak     | Kontinuirano opterećenje na `/api/monitoring/health`; pragovi za p95/pogreške.                                                                                                                                      | `k6 run tests/load/k6-soak.js` (noćno) |

Orkestrirano putem `.github/workflows/nightly-resilience.yml` (cron + ručno pokretanje). U
zadanom `test:integration`, chaos i heap testovi se sami preskaču (bez `RUN_CHAOS_INT`/`--expose-gc`).

---

## Vidi također

- [Vodič kroz arhitekturu](./ARCHITECTURE.md) — Arhitektura sustava i unutrašnje komponente
- [Korisnički vodič](../guides/USER_GUIDE.md) — Pružatelji, kombinacije, CLI integracija
- [Auto-Combo mehanizam](../routing/AUTO-COMBO.md) — Bodovanje po 16 faktora, paketi načina rada
