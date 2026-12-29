# Resilience Guide (ქართული)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute აქვს სამი განსხვავებული, მაგრამ დაკავშირებული გამძლეობის მექანიზმი. თითოეულს აქვს განსხვავებული სფერო და მიზანი. შეინახეთ ისინი ცალკე მარშრუტიზაციის ქცევის გამართვისას.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> წყარო: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

> **Env-vs-dashboard უპირატესობა მდგრადობის გადართვისთვის.** არჩევის ელასტიურობა იცვლება გარემოდან დათესილი — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — მხოლოდ აწვდის _ ნაგულისხმევს (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). ლოგიკური მაჩვენებელი გაგრძელდა `resilienceSettings` ში (Dashboard →** პარამეტრები → Resilience** / `PATCH /api/resilience`, შენახული `key_value` ში) იგებს env მნიშვნელობას: ნორმალიზება (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) ინახავს შენახულ ლოგიკურ მნიშვნელობას, როდესაც ის არსებობს. ასეთი env var-ის `true` ზე დაყენება განლაგებისას, სადაც დაფა უკვე შენახულია `false` ამიტომ არაფერს ცვლის — გადაატრიალეთ გადართვა** პარამეტრები → გამძლეობა** (ან გაასუფთავეთ შენახული ველი).

## 1. პროვაიდერის ამომრთველი

**ფარგლები:** მთელი პროვაიდერი (მაგ., `glm`, `openai`, `anthropic`).

**მიზანი:** შეაჩერე ტრაფიკის გაგზავნა პროვაიდერთან, რომელიც განმეორებით წარუმატებელია upstream/service დონეზე.

**განხორციელება:**

- ძირითადი კლასი: `src/shared/utils/circuitBreaker.ts`
- გაყვანილობა: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- სტატუსი API: `GET /api/monitoring/health`
- გადატვირთეთ API: `POST /api/resilience/reset`
- შეფუთვები: `open-sse/services/accountFallback.ts`
- DB მაგიდა: `domain_circuit_breakers`

**შტატები:**

- `CLOSED` — ნორმალური მოძრაობა დაშვებულია
- `DEGRADED` — ტრაფიკი კვლავ ნებადართულია, მაგრამ ამაღლებული პროვაიდერის წარუმატებლობები თვალყურს ადევნებენ; უბრუნდება `CLOSED` ს საკმარისად წარმატებებზე, მოქმედი კავშირის ტესტზე, ან ბოლო უკმარისობის ტიპის ყველაზე გრძელი `OPEN` შეჩერების შემდეგ (მისი `cooldownByKind` მნიშვნელობა, სხვაგვარად `resetTimeout`, × `maxBackoffMultiplier`, მინიმუმ ერთი გაგრილება) ახალი შეფერხების გარეშე
- `OPEN` — პროვაიდერი დროებით დაბლოკილია; კომბინირებული მარშრუტიზაცია გამოტოვებს მას
- `HALF_OPEN` — გადატვირთვის დროის ლიმიტი გავიდა; გამოძიების მოთხოვნა დაშვებულია

**კონფიგურირებადი ნაგულისხმევი პარამეტრები (`open-sse/config/constants.ts`, ნაჩვენებია Dashboard → Settings → Resilience):**

| კლასი        | დეგრადირებული ზე | იხსნება          | გადატვირთვის ვადა |
| ------------ | ---------------- | ---------------- | ----------------- |
| OAuth        | 5 წარუმატებლობა  | 8 მარცხი         | 60-იანი წლები     |
| API-გასაღები | 7 წარუმატებლობა  | 12 წარუმატებლობა | 30-იანი წლები     |

`degradationThreshold` აკონტროლებს, როდესაც პროვაიდერი შედის `DEGRADED`; `failureThreshold` აკონტროლებს, როდესაც ის იხსნება და გამოტოვებს. `PROVIDER_PROFILES.local` (2 წარუმატებლობა / 15 წმ) განისაზღვრება `open-sse/config/constants.ts` but-ში** ჯერ არ არის გაყვანილი** : `getProviderCategory()` აბრუნებს მხოლოდ `oauth` ან `apikey`, ამიტომ ადგილობრივი პროვაიდერები იყენებენ OAuth ან API კლავიშის პროფილს.

**მოგზაურობის კოდები:** მხოლოდ პროვაიდერის დონის სტატუსები `[408, 500, 502, 503, 504]`. შეასრულეთ NOT მოგზაურობა ანგარიშის დონის შეცდომებისთვის ( 401/403/429 — ის უმეტესობა ეკუთვნის გაგრილებას ან დაბლოკვას).

**ზარმაცი აღდგენა:** როდესაც `OPEN` იწურება, `getStatus()`, `canExecute()`, `getRetryAfterMs()` განახლების მდგომარეობა `HALF_OPEN`. იგივე ნათქვამია (და შემდეგი წარუმატებლობა) დაშლის შემორჩენილი `DEGRADED` ისევ `CLOSED` ზე. არ არის საჭირო ფონური ტაიმერი.

---

### გლობალური პროვაიდერის გაგრილება (ფანჯრის კარიბჭე)

მეოთხე,** აირჩიე** ფენა (`PROVIDER_COOLDOWN_ENABLED`, ნაგულისხმევი** გამორთულია** ) ინახავს ჯვარედინი მოთხოვნის მეხსიერებას წარუმატებელი პროვაიდერების შესახებ `open-sse/services/providerCooldownTracker.ts` ში, რომელსაც კონსულტაცია უწევს კომბინირებული სამიზნე გარჩევადობით, ასე რომ, თანმიმდევრული კომბინირებული მოთხოვნები შეწყვეტს ხელახლა სიარულს პროვაიდერთან, რომელიც ახლახან ვერ მოხერხდა. პროვაიდერის დონის ჩანაწერები პატივს სცემს `PROVIDER_PROFILES` ფანჯრის კარიბჭეს:

| პროფილი      | მოგზაურობები შემდეგ (`providerFailureThreshold`) | შიგნით (`providerFailureWindowMs`) | აცივდება (`providerCooldownMs`) |
| ------------ | -----------------------------------------------: | ---------------------------------: | ------------------------------: |
| OAuth        |                                             `10` |                            `15min` |                          `5min` |
| API გასაღები |                                             `15` |                            `30min` |                         `10min` |

ზღურბლის ქვემოთ არის პროვაიდერი** არა** განიხილება გაგრილება; წარმატება ხსნის ფანჯარას. კავშირის დონის ჩანაწერები (`provider:connectionId`) ინარჩუნებს ექსპონენციალურ `minRetryCooldownMs → maxRetryCooldownMs` უკან. უგულებელყოფს: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. რეგრესიის მცველი: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. კავშირის გაგრილება

**ფარგლები:** ერთი პროვაიდერი connection/account/key.

**მიზანი:** გამოტოვეთ ერთი ცუდი გასაღები, სანამ იგივე პროვაიდერის სხვა კავშირები განაგრძობენ მომსახურებას.

**განხორციელება:**

- მარკა მიუწვდომელია: `src/sse/services/auth.ts::markAccountUnavailable()`
- შერჩევა: `getProviderCredentials*` იმავე ფაილში
- გაგრილების გამოთვლა: `open-sse/services/accountFallback.ts::checkFallbackError()`
- პარამეტრები: `src/lib/resilience/settings.ts`

**ველები თითო კავშირზე:**

- `rateLimitedUntil` — დროის ანაბეჭდი გაგრილების ვადის ამოწურვამდე
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — ექსპონენციალური უკან დახევის მრიცხველი

**ნაგულისხმევი გაგრილებები:**

- OAuth ბაზა: 5 წმ
- API გასაღების ბაზა: 3 წმ
- API-გასაღები 429: უპირატესობას ანიჭებს ზემოთ `Retry-After`/ reset headers/parseable გადატვირთვის ტექსტს
- უკანდახევა: `baseCooldownMs * 2 ** failureIndex`

**თითო პროვაიდერზე ხელახლა ცდის დაგვიანება.** პროვაიდერის დეტალების გვერდს აქვს ა** ხელახლა ცდა დაგვიანებით** აირჩიეთ (ავტომატური, 15 წამიდან 1 სთ-მდე). ის ინახავს `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, `PATCH /api/resilience` მეშვეობით). როდესაც სიჩქარის ლიმიტის შეცდომა არ შეიცავს მინიშნებას ზევით ცდის შესახებ, ეს მნიშვნელობა ცვლის პროვაიდერის მასშტაბურ უკან დახევას და აღადგენს `backoffLevel` 0-ზე (`open-sse/services/rotationConfig.ts::overrideFor`). სიჩქარით შეზღუდული შეცდომის პრიორიტეტი, ჯერ უმაღლესი: მინიშნება ხელახალი ცდის ზემოთ, შემდეგ თითო დაკავშირებაზე `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, შემდეგ თითო პროვაიდერზე ხელახალი ცდის დაყოვნება, შემდეგ env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, შემდეგ მასშტაბური უკან დაბრუნება. ავტომატური შლის ველს. ეს გავლენას ახდენს მხოლოდ განაკვეთის ლიმიტის მიზეზზე, არასოდეს ტერმინალურ მდგომარეობაზე.

**შიდა `Retry-After` ჭერი თითო პროვაიდერზე.** არასავალდებულო `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (მთელი რიცხვი, 1–2592000, `PATCH /api/resilience`, ნაგულისხმევად ცარიელი) ზღუდავს NEW შიდა ლოდინს, რომელიც მოდის ზემოთ დინებაში `Retry-After` სათაურიდან: connection/model გაგრილება `checkFallbackError()` ში, შიდა ლოდინი წაკითხული ნაკადის და არასტრიმინგის შეცდომის ბილიკებით (`internalRetryAfterMs`), გასაღები-ჯანმრთელობის გაციების პაუზა და Codex. ის გადაიჭრება ეფექტურ პროფილში, როგორც `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). წესები:

- მხოლოდ პარამეტრის შენახვის შემდეგ შექმნილი ლოდინი იფარება; უკვე შენახული გაგრილების ვადა იწურება თავდაპირველ დროს.
- ჭერის ნაკრებით, `Retry-After` მკაცრად იკითხება: დადებითი მთელი წამები ან მომავალი HTTP თარიღი. `60junk`, `-1`, `0`, `1.5` და ვადაგასული თარიღები უგულვებელყოფილია და მოქმედი `X-RateLimit-Reset` კვლავ მოქმედებს მისი თავდაპირველი ხანგრძლივობით (ის არასოდეს არის შეზღუდული).
- აშკარა წესების გაგრილება, ყოველდღიური (TPD), ყოველკვირეული და სესიის კვოტის ბილიკები, სხეულის/`RetryInfo` მინიშნებები და სინთეზური კარიბჭის ხელახალი ჩამოყალიბება ინარჩუნებს საკუთარ ვადებს.
- კლიენტებისთვის გაგზავნილი `Retry-After` არ არის შეზღუდული ამ პარამეტრით, მნიშვნელობით ან მის გარეშე, სტრიმინგში და არასტრიმინგ შეცდომებში ერთნაირად: ის რჩება როგორც ზემოთ გაგზავნილი, ექვემდებარება მხოლოდ `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- ღირებულების გარეშე პროვაიდერი ზუსტად ინახავს წინა ქცევას. არ არის ფუნქციის დროშა.

**ჭექა-ქუხილის საწინააღმდეგო ნახირის მცველი:** ხელს უშლის ერთდროულ წარუმატებლობას გაგრილების ზედმეტად გახანგრძლივებისგან ან `backoffLevel` ორმაგ გაზრდისგან.

**კონკურენტულობის ლიმიტი 429 არ ადის უკანა კიბეზე.** `429` რომლის სხეული იტყობინება კონკურენტულობის ლიმიტს („ძალიან ბევრი თანმხლები მოთხოვნა“, „კონკურენტობის ლიმიტი“, „პარალელური მოთხოვნის ლიმიტი“, GLM `并发数过高`) ნიშნავს, რომ ანგარიში ჯანმრთელია, მაგრამ დაკავებულია. `checkFallbackError()` აბრუნებს მიზეზს `concurrency_limited`: ვერ გადადით შემდეგ კავშირზე ახლა, გააცივეთ ეს ფიქსირებული `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) ან ზემოთ სცადეთ მინიშნება, შეინახეთ `backoffLevel` უცვლელად და დააყენეთ `skipProviderBreaker`. აშკარა კვოტის ორგანო მაინც იმარჯვებს, ამიტომ ორგანო, რომელიც ასევე ემთხვევა კვოტის ნიმუშს, რჩება კვოტის განაჩენად. გამოვლენა: `looksLikeConcurrencyLimit()` in `src/shared/utils/classify429.ts`; განაჩენი: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (ამტვრევის `FailureKind`) უცვლელია და კვლავ იკითხება `rate_limit` ამ სხეულებისთვის.

**სტრიმის კონტენტის სადგომები არ აციებენ ანგარიშს.** როდესაც content-stall watchdog (`open-sse/utils/streamHandler.ts`) უარს იტყვის ნაკადზე, რომელმაც დროულად არ გაგზავნა მოდელის გამომავალი, `markAccountUnavailable()` ჩაწერს შეცდომას კავშირის დროს, მაგრამ არ აყენებს გაგრილებას: გაჩერება ეკუთვნის ამ მოთხოვნას, ყველაზე ხშირად გრძელი მსჯელობის ბრუნვა, რომელსაც ჯერ არ აქვს გამომავალი. ოპერატორებს შეუძლიათ ხელახლა დანიშნონ `resilienceSettings.streamStallCooldown.enabled` (ნაგულისხმევი `false`).

**შეყოვნების სიგნალი `p2c` ანგარიშის შერჩევისთვის.** ყოველი გაგზავნილი მცდელობა იწერს თავის დრო-პირველ ბაიტამდე და შედეგს თითო შეერთებაზე (და თითო შეერთების + მოდელზე) მეხსიერების მოძრავ ფანჯარაში: ბოლო 20 ნიმუში 15 წუთში (`open-sse/services/connectionLatencyTracker.ts`, ჩაწერილი `safeLogEvents()` დან `src/sse/handlers/chatHelpers.ts` ში). როდესაც `resilienceSettings.p2cLatency.weight` არის `0` ზე მეტი (დიაპაზონი 0-20, ნაგულისხმევი `0` = გამორთულია), `compareP2CConnections()` `src/sse/services/auth.ts` ში უმატებს `weight` ქულას წყვილის თითოეულ კანდიდატს. ამის ნახევარი მოდის ლატენტურობაზე, როგორც თანაფარდობა უფრო სწრაფ კანდიდატთან (ორჯერ უფრო ნელი იღებს სრულ ნახევარს) და ნახევარი მოძრავი შეცდომის სიხშირიდან. ტერმინი ვრცელდება მხოლოდ მაშინ, როდესაც ორივე კანდიდატს აქვს მინიმუმ 3 ნიმუში, ამიტომ ახალი ანგარიშები არ ჯარიმდება და მისი ჭერი რჩება კვოტით დაბლოკილი და კვოტით ამოწურული ჯარიმების ქვემოთ. ეს წესი ნიშნავს, რომ ნელი ანგარიში აგრძელებს კავშირების მოგებას ერთის წინააღმდეგ, რომელიც არასოდეს გამოუცდია, ასე რომ, გამოუყენებელი არასოდეს იღებს თავის პირველ ნიმუშებს. `p2cLatency.oneSidedFloorMs` (დიაპაზონი 0-600000, ნაგულისხმევი `0` = გამორთულია) ირჩევს ცალმხრივ შედარებას: როდესაც მხოლოდ ერთ კანდიდატს აქვს 3 ნიმუში, ის იღებს შეყოვნების ჯარიმას, თუ მისი საშუალო TTFB არის იატაკის ზემოთ, გაზომილი იატაკთან (ორჯერ სართული იღებს სრულ ნახევარს), პლუს მისი შეცდომის მაჩვენებელი ნახევარი. დაუსაბუთებელი კანდიდატი არასოდეს ჯარიმდება. ის არ ამატებს თავისებურ წრეს: წარუმატებელი ანგარიშები კვლავ დამუშავებულია გაგრილების, ჩაკეტვისა და ამომრთველის ფენებით. დააყენეთ `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`, ან `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` ცალმხრივი იატაკის დასამატებლად.

**მსჯელობის ფრეიმები ხელახლა იწყებენ შიგთავსის ბიუჯეტს.** მსჯელობის მოდელს შეუძლია იფიქროს რამდენიმე წუთით ადრე მის პირველ ხილულ ჟეტონამდე: Claude ავრცელებს `thinking_delta` ჩარჩოებს, რომელთა აზროვნების ტექსტი შეიძლება ცარიელი იყოს, და Responses API ავრცელებს მსჯელობის ერთეულებს მეორის მიყოლებით. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) ამოიცნობს ამ ფრეიმებს და დამკვირვებელი გადატვირთავს თავის ბიუჯეტს თითოეულზე, ნაცვლად იმისა, რომ გააუქმოს ბრუნი. ისინი ჯერ კიდევ არ არიან მოდელის გამომავალი, ამიტომ შემობრუნება, რომელიც მთავრდება მხოლოდ მსჯელობით, კვლავ მოხსენებულია, როგორც ცარიელი, და ბრუნი, რომელიც წყვეტს მსჯელობას და მხოლოდ გულისცემას აგზავნის, მაინც არღვევს მცველს.

Kiro ს ორობითი `reasoningContentEvent` ჩარჩოები არა ცარიელი ხელმოწერით ინარჩუნებს ამ მსჯელობის აქტივობას შემსრულებლის მეშვეობით, როგორც ცარიელი `reasoning_content` დელტა. ხელმოწერა არ არის გადაგზავნილი. მეტამონაცემები, არასრული ჩარჩოები და ცარიელი ხელმოწერები არ განაახლებს შინაარსის ბიუჯეტს; აქტიური ნაკადის დამოუკიდებელი ვადა და კლიენტის გაუქმება კვლავ მოქმედებს (`open-sse/executors/kiro/reasoning.ts`).

**ტერმინალის მდგომარეობა (NOT გაგრილება):**

- `banned` — დაყენებულია აკრძალული საკვანძო სიტყვით / ანგარიშის აკრძალვის გამოვლენით (იხ. [BAN_DETECTION](../security/BAN_DETECTION.md) ). ზემოთ დინებაში თითო მოთხოვნაზე უარი (`request_rejected`, მაგ. Anthropic OAuth 403 "მოთხოვნა დაუშვებელია") არასოდეს დააყენოთ: ისინი ითვლებიან თითო კავშირისა და მოდელის მიხედვით და ამოიღეთ ეს მოდელი როტაციიდან მზარდი გაგრილებით `REQUEST_REJECTED_MAX_COOLDOWN_MS` ზე (1 სთ), ან გააცივეთ კავშირი, როდესაც მოდელი არ არის ცნობილი — `open-sse/services/requestRejectedStreak.ts`
- `expired` (გადასასვლელი ტერმინალზე შემოსაზღვრული განმეორებითი ცდების შემდეგ — `EXPIRED_RETRY_MAX = 3` ექსპონენციალური უკან დახევით — ასე რომ გარდამავალი OAuth შეცდომები შეიძლება თვითგანკურნდეს მანამ, სანამ ანგარიში სამუდამოდ გამორთულია)
- `credits_exhausted`

ისინი შენარჩუნებულია მანამ, სანამ სერთიფიკატები არ შეიცვლება ან ოპერატორი არ აღადგენს მათ. არ გადაწეროთ ტერმინალის მდგომარეობები გარდამავალი გაგრილების მდგომარეობით.

**ზარმაცი აღდგენა:** როდესაც `rateLimitedUntil` წარსულია, კავშირი ხელახლა გახდება დასაშვები. წარმატებული გამოყენებისას, `clearAccountError()` ასუფთავებს შეცდომის ყველა ველს.

### გაგრილების თითო კავშირზე უარის თქმა (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` ინარჩუნებს კავშირს მარშრუტად ყოველი გარდამავალი უკმარისობის დროს. შეცდომა კვლავ ჩაწერილია (`lastError`, `errorCode`), მაგრამ:

- მუდმივი გაგრილება არასოდეს ჩერდება: `buildMergedConnectionUpdate()` `src/lib/db/providers.ts` ში ასუსტებს მომავალ `rateLimitedUntil`, გარდამავალ `testStatus` (`unavailable` / `rate_limited`) და `backoffLevel` `stripTransientCoolingForOptOut()` ში (`src/lib/db/providers/coolingOptOut.ts`), რომელი მწერალიც არ უნდა შექმნას ისინი; `setConnectionRateLimitUntil()` არის no-op;
- დროშის ჩართვა ასუფთავებს იმას, რაც უკვე არსებობდა და `clearCoolingForOptedOutConnections()` ასუფთავებს ასეთ რიგებს გაშვებისას;
- მოდელის ჩაკეტვა (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Codex child (codex/spark) გაგრილება, კავშირის მასშტაბის ამომრთველი, კომბინირებული თითო კავშირის გაგრილების ტრეკერი, ანგარიშის სემაფორის ბლოკი და სიჩქარის ლიმიტის მენეჯერის ზედა დინების პაუზები, ყველა წაკითხული `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2წმ).

ტერმინალური მდგომარეობები (`banned`, `expired`, `credits_exhausted`, `deactivated`) კვლავ წყვეტს კავშირს და ასევე Claude "დაბლოკოს დამატებითი გამოყენება" ხარჯვის მცველს (`lastErrorSource: "extra_usage"`), რომელიც არის ოპერატორის პოლიტიკა და არა გაგრილება. პროვაიდერის მასშტაბის მექანიზმები (პროვაიდერის ამომრთველი, პროვაიდერის გაგრილების ფანჯარა) არ იმოქმედებს.

### Claude OAuth გამოყენების კედელი: ქვედა პრიორიტეტის ხაზი + სესიის ლიმიტის გადატვირთვა

**ფარგლები:** ერთი Claude გამოწერის (OAuth) კავშირი. ორივე თვისებაა** ჩართვა თითო კავშირზე** (დაასწორეთ კავშირი → Claude განყოფილება → `lowPriorityMode` / `autoLimitReset` `providerSpecificData` ში, ორივე ნაგულისხმევი გამორთულია) და სარკისებური Claude Code-ის `/low-priority` და `/limit-reset` ბრძანებები (სადენების კონტრაქტი აღებული Claude კოდიდან 2.1.263).

**განხორციელება:**

- სახელმწიფო მანქანა + რეაგირების კლასიფიკაცია: `open-sse/services/claudeLowPriority.ts`
- გადატვირთეთ status/claim კლიენტი: `open-sse/services/claudeLimitReset.ts`
- შემსრულებელი ჰუკი (ჰადერის ინექცია + იგივე ანგარიშის ხელახლა ცდა): `open-sse/executors/base.ts::execute()`
- არჩევის მდგრადობა: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**გამომწვევი:** 5-საათიანი გამოყენების კედელი — a `429`, რომლის სათაურები შეიცავს `anthropic-ratelimit-unified-status: rejected` და, როდესაც ანგარიში დაშვებულია, `anthropic-ratelimit-unified-slow-offer: treatment`. არაფერი იგზავნება იმ პირველ კედელზე 429; ადიდებული 429 ერთიანი სათაურების გარეშე გადის ნორმალური გაგრილების გზას.

**ქვედა პრიორიტეტის შესახვევი** (`lowPriorityMode`):

- 429 კედელზე შემსრულებელი იღებს შეთავაზებას და მაშინვე ხელახლა ცდის** იგივე** ანგარიში `anthropic-usage-limit: slow` სთან; ზოლი აქტიური რჩება გამოცხადებულ `anthropic-ratelimit-unified-reset` მდე (+ 60s grace) და ამ ფანჯარაში ყველა მოთხოვნა შეიცავს სათაურს. ჩაჭრილი 429 არასოდეს აღწევს `handleChatCore`, ამიტომ კავშირი არის** არა** ჩადეთ გაგრილებაში და არ არის მობრუნებული.
- `anthropic-ratelimit-unified-slow-status` მოგვიანებით პასუხებზე: `active` / `not_needed` შეინახეთ ხაზი; `slot_busy` (429) ან `529` დაელოდეთ სერვერის `anthropic-ratelimit-unified-slow-retry-after` (ნაგულისხმევი 20 წმ, clamp 5–600s, ± 30% jitter) და ხელახლა სცადეთ, შემოიფარგლება `anthropic-ratelimit-unified-slow-max-wait` ით (ნაგულისხმევი 20 წთ, clamp 1 წთ–6 სთ) — გასული ზოლის დასრულებამდე და 10-წთ. ლოდინი დამატებით შემოიფარგლება მოთხოვნის ზევით დაწყების დროით (`resolveFetchStartTimeout`, ნაგულისხმევად 10 წთ) გამოკლებული 5 წმ ზღვარი: 20 წუთიანი ნაგულისხმევი მაქსიმალური ლოდინის გარეშე მოთხოვნას გადააჭარბებს და ძილი შეწყვეტილი იქნება მოლოდინის შუა რიცხვებში, ასახავს `TimeoutError` ნაცვლად გრაციოზული `max_wait` + ნაცვლად.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, 5h-ფანჯრის გადაბრუნება, ან `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (რომელიც სრულდება როგორც `extra_usage` ნებისმიერ სტატუსზე, რადგან ფასიანი გადაჭარბება ახლა ფარავს კედელს) დაასრულეთ ზოლი; პასუხი შემდეგ მიედინება ნორმალური გაგრილების გზაზე. `budget_exhausted` ახსოვს ბიუჯეტის გამოცხადებულ გადატვირთვამდე (≤ 8 დღე).
- კედლის შემოწმება ტარდება შემსრულებლის 400 განმეორებითი შიდა მცდელობის შემდეგ (კონტექსტის რედაქტირება, thinking/effort clamps, პარამის ავტომატური სწავლება), ასე რომ, კედელი 429, რომელიც მხოლოდ ერთ-ერთ ამ განმეორებით ცდაზე დგას, კვლავ ჩაკეტილია გაგრილების გზაზე მიღწევის ნაცვლად.
- მდგომარეობა არის მეხსიერებაში თითო შეერთებაზე (გადატვირთვა ღირს ერთი დამატებითი კედელი 429 ხელახლა მიღება).

**სესიის ლიმიტის გადაყენება** (`autoLimitReset`, სცადა შესახვევამდე, როდესაც ორივე ჩართულია):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` ბლოკი; როდესაც `arm: "reset"` და `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` `{ "program": "juniper_tide" }` ით (ორგანიზაცია UUID `providerSpecificData.organizationUUID` დან, bootstrap fallback).
- `result: reset|not_limited` → მოთხოვნა განმეორდება სრული სიჩქარით (ნელი სათაურის გარეშე). `already_used` / `not_offered` memoise `next_available_at` (ნაგულისხმევი ერთი კვირა); ნებისმიერი წარუმატებლობა უკან იხევს 15 წუთში. გადატვირთვა ხდება კვირაში ერთხელ და მაინც ითვლის ყოველკვირეულ ლიმიტს.

რეგრესიის მცველები: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### საბანკო გადატვირთვის ავტომატური გამოყენება

**ფარგლები:** Codex და Claude სააბონენტო (OAuth) კავშირები.** ჩართვა** : `bankedResetAutoApply` პარამეტრი გამორთულია და ნაგულისხმევად არის `dry-run` რეჟიმში (პარამეტრები → AI → ბანკირებული გადატვირთვის ავტომატური გამოყენება).

**მიზანი:** დამოუკიდებლად ხარჯავენ საბანკო გადატვირთვებს, როდესაც ანგარიში ხვდება გამოყენების კედელს, ნაცვლად იმისა, რომ დაელოდოთ ოპერატორს დააჭიროს „გამოსყიდვას“ პროვაიდერის ლიმიტების გვერდზე.

| კრედიტის ტიპი (`creditTypes`) | რაც გამოისყიდა                                          | სადაც გადის                                                              |
| ----------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------ |
| `codexCredits`                | Codex გადატვირთვის კრედიტები                            | ფონური სამუშაო, ყოველ 60 წმ                                              |
| `claudeCredits`               | Claude საბანკო გრანტები (`GRANT` კრედიტები)             | ფონური სამუშაო, ყოველ 60 წმ                                              |
| `claudeSessionReset`          | Claude ყოველკვირეული სესიის ლიმიტის გადატვირთვა (ზემოთ) | მოთხოვნის გზა, იგივე პოლიტიკის მეშვეობით, როგორც თითო ანგარიშის გადართვა |

**განხორციელება:**

- სუფთა გადაწყვეტილება (ორივე გზისთვის დადგენილი ერთი წესი): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- ფონური სამუშაო: `src/lib/services/bankedResetAutoApply.ts` (დაიწყო `src/instrumentation-node.ts` ში)
- Claude მოთხოვნა-გზა კარიბჭე: `src/lib/usage/claudeSessionResetPolicy.ts`, რეგისტრირებულია `setClaudeLimitResetPolicy()` მეშვეობით `open-sse/services/claudeLimitReset.ts`
- ისტორია, კეპები და ვებჰუკი: `src/lib/usage/bankedResetAudit.ts`
- ისტორია API: `GET /api/settings/banked-reset-auto/history?limit=50` (მენეჯმენტის ავტორიზაცია)

**გადაწყვეტილების ბრძანება** (პირველი წარუმატებელი წესი არის ჩაწერილი მიზეზი):

1. ფუნქცია გამორთულია, კრედიტის ტიპი გამორთულია, ან ანგარიში საზღვრებს გარეთ (`accountScope` `all` / `selected` პლუს თითოეული ანგარიშის `connections` რუკა).
2. სურვილისამებრ UTC გრაფიკის გარეთ (`startHourUtc` > `endHourUtc` კვეთს შუაღამეს).
3. ბოლო 24 საათის განმავლობაში: `maxPerAccountPerDay` (1), `maxPerDay` (3) და `minSpacingMinutes` (30) ნებისმიერ ორ გამოსყიდვას შორის.
4. ტრიგერი: კედლიანი `session` ან `weekly` ფანჯარა (წაკითხული `getQuotaWindowStatus().reachedThreshold` დან და არა `isAccountQuotaExhausted()` დან, რომელიც ანგარიშს აწვდის მხოლოდ ყოველ დახარჯულ ფანჯარას), ან კრედიტი, რომელიც იწურება `expiringCreditHours` (24) ფარგლებში ანგარიშზე, რომელმაც გამოიყენა მინიმუმ `expiringCreditMinUsedPercent` (50).
5. ბუნებრივი გადატვირთვის დამცავი: გამოტოვეთ, როდესაც კედლით შემოფარგლული 5-საათიანი ფანჯარა გადაიტვირთება `sessionResetGuardMinutes` (90) ფარგლებში, ან კედლიანი ყოველკვირეული ფანჯარა `weeklyResetGuardHours` ფარგლებში (12).
6. ყოველკვირეული სართული: გამოტოვეთ 5-საათიანი გადატვირთვა, როდესაც კვირეული დანარჩენები `weeklyFloorPercent` (10) ქვემოთაა.
7. `last-resort` რეჟიმი: გამოტოვეთ, სანამ ერთი და იგივე პროვაიდერის სხვა ანგარიშს აქვს მინიმუმ `poolHeadroomPercent` (10) დარჩენილი ორივე ფანჯარაში. ვადაგასული საკრედიტო ტრიგერები ამას გვერდს უვლიან.
8. `dry-run` ჩაწერს რიგს და არ გამოისყიდის არაფერს; `last-resort` და `eager` გამოისყიდა.

გამოტოვებული კვოტის მონაცემები არასოდეს განბლოკავს გამოსყიდვას: გადატვირთვის უცნობი დრო ან ყოველკვირეული გამოყენება გამოტოვებს.

**Claude სესიის გადატვირთვა:** გამორთული ფუნქციით ან `claudeSessionReset` გამორთულით, თითო ანგარიშზე `autoLimitReset` გადართვა წყვეტს ზუსტად ისე, როგორც ადრე. ორივე ჩართულის შემთხვევაში, ფუნქცია ცვლის თითო ანგარიშზე გადართვას: სკოპში მყოფ ანგარიშს შეუძლია მოითხოვოს მხოლოდ მაშინ, როდესაც პოლიტიკა ამის საშუალებას იძლევა, ხოლო `dry-run` რეჟიმში არანაირი პრეტენზია არ არის წარდგენილი.

**უსაფრთხოება:** სამუშაო გამოისყიდის მაქსიმუმ ერთ კრედიტს თითო ნიშანზე, გადაწყვეტს კრედიტების ჩამოთვლამდე (გამოტოვებული ანგარიში არასოდეს არის ჩამოთვლილი), იყენებს უძლურობის კლავიშებს `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` და აბრუნებს ანგარიშს 1 საათის განმავლობაში წარუმატებელი ჩამონათვალის ან გამოსყიდვის შემდეგ. ყოველი გამოსყიდვის, წარუმატებლობისა და მშრალ პერსპექტივაში გადაწყვეტილება იწერება `audit_log` ში (`action: "bankedReset.redeem"`, ტოკენების ან საკრედიტო ID-ების გარეშე); ქუდები ითვლება ამ რიგებიდან, ასე რომ ისინი გადარჩებიან გადატვირთვას. წარმატებული გამოსყიდვები ასევე ამუშავებს `provider.reset_redeemed` webhook-ს.

რეგრესიის მცველები: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### სესიის მსგავსება (#7274)

**ფარგლები:** კლიენტის ერთი სესია (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` სათაური) მიმაგრებულია ერთ კავშირზე, ამისთვის** ნებისმიერი** პროვაიდერი.

**მიზანი:** შეინახეთ მრავალჯერადი აგენტი (Claude კოდი, დამხმარე, საბაჟო აგენტები) ერთსა და იმავე ანგარიშზე მოთხოვნებთან ერთად, შეამცირეთ ანგარიშთაშორისი კონტექსტის დაკარგვა და განმეორებითი ცივი დაწყების 429-ები პროვაიდერებზე თითო ანგარიშის სესიის მდგომარეობაში.

**განხორციელება:**

- TTL გარჩევადობა: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- ახალი ქინძისთავები: `fill-first`, `priority` და `cost-optimized` ჩაამაგრეთ ახალი სესია პირველ დასაშვებ ანგარიშზე პრიორიტეტული თანმიმდევრობით (ანგარიშების გამოტოვება მათი კონკურენტულობის ზღვრით), ასე რომ, ქვედა პრიორიტეტები დარჩება მხოლოდ შეცდომით. ანგარიშის სხვა სტრატეგიები დაამაგრებს მას ყველაზე ნაკლებად გამოყენებულ ანგარიშზე (`startsNewSessionsOnLru()`).
- სათაურის მოპოვება (ზოგადი, ნებისმიერი პროვაიდერი): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- მუდმივი პინის ცხრილი: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- პარამეტრი: `sessionAffinityTtlMs` (გლობალური TTL ms-ში, `0` გამორთულია) — `src/lib/db/settings.ts`. გადაერქვა მხოლოდ Codex-დან `codexSessionAffinityTtlMs` მიგრაციით `124_generic_session_affinity_ttl.sql`, რომელიც ახორციელებს ნებისმიერ ადრე კონფიგურირებულ Codex TTL ახალ ნაგულისხმევად.

#7274 მდე, `resolveSessionAffinityTtlMs()` აწვდიდა `0` ყველა პროვაიდერისთვის `codex` გარდა, ამიტომ TTL პარამეტრს (და სესიის სათაურებს) სხვაგან არანაირი ეფექტი არ ჰქონდა, მიუხედავად იმისა, რომ დამაგრების მექანიზმი და სათაურის ამოღება უკვე იყო პროვაიდერის აგნოსტიკურობა. შესწორებამ ამოიღო ეს ადრეული დაბრუნება; TTL ახლა ერთნაირად ვრცელდება ყველა პროვაიდერზე, რომელიც გლობალურად დაყენებულია `0` ზე ზემოთ.

სამი სესიის კავშირის სათაური არასოდეს გადაგზავნილია ზემოთ — შემსრულებლები ქმნიან საკუთარ ზედა დინების სათაურებს ნულიდან, ვიდრე კლიენტის სათაურების გადაცემაში, ასე რომ, ეს რჩება მხოლოდ შიდა კორელაციის ID.

### გაუქმება რწმუნებათა სიგელის გაუქმების შემდეგ (`revokedCredentialFailover`)

**ფარგლები:** ერთი კლიენტის მოთხოვნა (კომბინირებული მოთხოვნის ყველა სამიზნე იზიარებს მას). ჩართვა; absent ან `any-account` ინარჩუნებს ნაგულისხმევი მარცხი.

**მიზანი:** როდესაც ანგარიში პასუხობს გაუქმების კლასის 401 (`token_invalidated`, `token_revoked`, უარყოფილი განახლების ჟეტონი, დეაქტივირებული ანგარიში), ნაგულისხმევი როუტერი იმეორებს მოთხოვნას შემდეგ ანგარიშზე. OAuth ადგილებისთვის, რომლებიც იზიარებენ ერთ ზედა დინების სამუშაო ადგილს (მაგალითად, რამდენიმე ChatGPT Business/Team ადგილი), რომელიც იმეორებს საუბარს, რომელიც დაიწყო გაუქმებულ სკამზე იმავე სამუშაო სივრცის და-ძმის ადგილს. ოპერატორებს, რომლებსაც ურჩევნიათ 401-ის ზედაპირი, შეუძლიათ შეზღუდონ ან გამორთონ ეს მარცხი.

- პარამეტრი: `revokedCredentialFailover: { mode, providers }` — `mode` არის `any-account` (ნაგულისხმევი), `other-workspace` (ანგარიშების გამოტოვება იგივე `providerSpecificData.workspaceId`, მნიშვნელობა Codex იგზავნება როგორც `chatgpt-account-id`) ან `none` (პროვაიდერის სხვა ანგარიში არ არის; კლიენტი იღებს 401-ს). `providers` უგულებელყოფს `mode` პროვაიდერის id-ზე. სქემა: `src/shared/validation/settingsSchemas.ts`; გარჩევადობა: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- აღსრულება: `src/sse/handlers/chat/revokedCredentialFailover.ts` (კლასიფიკატორი და მოთხოვნის ფარგლებიანი მცველი), ჩართული `handleSingleModelChat` ში `src/sse/handlers/chat.ts` ში. მცველი ბლოკების კომბინირებულ სამიზნეს ლოკალურად უპასუხებენ `revoked_credential_failover_blocked`, მოთხოვნის ფარგლების კოდით, ასე რომ, ანგარიში, რომელიც არასოდეს აკრიფეთ, არ გაცივდება.
- იცვლება მხოლოდ მოთხოვნის მარცხი. გაუქმებული ანგარიში კვლავ მონიშნულია `markAccountUnavailable` ით და განახლების ბილიკით, როგორც ადრე, ხოლო მოგვიანებით მოთხოვნა ნორმალურად გადის. ანგარიშები სამუშაო სივრცის ID-ის გარეშე არასოდეს განიხილება, როგორც გაზიარება; გამოიყენეთ `none` როდესაც ეს ძალიან მისაღებია.

რეგრესიის მცველი: `tests/unit/revoked-credential-failover.test.ts`.

### ექსკლუზიური მართული სესიის კავშირის იჯარა

**ფარგლები:** ერთი აქტიური მართული HTTP client/session ფლობს ერთ შესაბამის OmniRoute კავშირს.

**მიზანი:** უზრუნველყოს გრძელვადიანი ექსკლუზიური კავშირის მფლობელობა კლიენტებისთვის, რომლებსაც სჭირდებათ მყარი მარშრუტის ღობე მოთხოვნების მიხედვით. ეს განსხვავდება სესიის აფინურობისგან, რომელიც არის რბილი უწყვეტობის პრიორიტეტი: ექსკლუზიური იჯარა გრძელდება სიცოცხლის ციკლის მდგომარეობა SQLite ში, აძლიერებს გლობალური აქტიური მფლობელისა და აქტიური კავშირის უნიკალურობას და უარყოფს შემორჩენილ თაობას პროვაიდერის გაგზავნამდე.

ფუნქცია არის ჩართვა API კლავიშზე. მართულ გასაღებს უნდა ჰქონდეს `lease:exclusive` ფარგლები და აშკარა, არა ცარიელი `allowedConnections` სია. ნებისმიერ HTTP კლიენტს შეუძლია გამოიყენოს სასიცოცხლო ციკლის საბოლოო წერტილი; არ არის საჭირო კლიენტის სახელი, მომხმარებლის აგენტი, პროვაიდერი, OAuth მეთოდი ან მოდელი. იჯარა ფლობს კავშირს და არა მოდელს, ამიტომ მოდელის ცვლილება ინარჩუნებს სავალდებულოობას, სანამ კავშირი ჩვეულებრივად დაშვებული რჩება. ნორმალური მოდელის, კვოტის, ჯანმრთელობის, გაგრილების და დაშვებული სიის წესები რჩება ავტორიტეტული და შეიძლება იმავე თაობის სხვა უფასო დასაშვებ კავშირზე გადასვლა.

სიცოცხლის ციკლი არის `POST /api/v1/session-leases` JSON მოქმედებებით `acquire`, `renew` და `release`. მართული დასკვნის მოთხოვნა წარმოადგენს გაუმჭვირვალე `X-OmniRoute-Lease-Owner` მნიშვნელობას და ზუსტ `X-OmniRoute-Lease-Generation`. მფლობელი იყენებს `vlo_` რასაც მოჰყვება 43 base64url სიმბოლო; მხოლოდ მისი SHA-256 ჰაში ინახება. ყოველი საბოლოო დისპეტჩერიზაციის ღობე ასევე აკავშირებს დამოწმებულ API კლავიშს ID და აქტიურ კავშირს ID. იჯარის კონტროლის სათაურები ამოღებულია ჟურნალებიდან, შენახული მოთხოვნის სნეპშოტებიდან და ზედა დინების შემსრულებლის სათაურებიდან.

თუ ჩვეულებრივ მარშრუტიზაციას ჰყავს უფლებამოსილი მართული კანდიდატები, მაგრამ ყველა თავისუფალი კანდიდატი დაკავებულია უცხოური აქტიური იჯარით, OmniRoute აბრუნებს HTTP `429`, lease-capacity-unavailable კოდს, ლოდინის სიმძლავრის მდგომარეობას და შეზღუდულ `Retry-After`, რომელიც მიღებულია ყველაზე ადრეული შესაბამისი ვადის გასვლიდან. ჩვეულებრივი ცარიელი უფლებამოსილება არ არის იჯარის კამათი და ინარჩუნებს არსებულ მარშრუტიზაციის შეცდომის სემანტიკას.

დაკავშირებული მექანიზმები ცალკე რჩება:

- OAuth სესიის დაკავება არის პროცესის ლოკალური რბილი განაწილება OAuth ანგარიშებისთვის.
- ანგარიშის სემაფორები აძლევენ მოთხოვნის კონკურენტულ ნებართვებს და მთავრდება მოთხოვნის დასრულებისთანავე.
- ექსკლუზიური მართული სესიის იჯარა არის გრძელვადიანი სასიცოცხლო ციკლის საკუთრება თაობის ღობეით.

---

## 3. მოდელის დაბლოკვა

**მოქმედების არეალი:** პროვაიდერის + კავშირის + მოდელის სამეული.

**სტატუსის მიხედვით მოქმედების არეალი:** წარუმატებლობის სტატუსი განსაზღვრავს, რომელ გასაღებში ჩაიწერება დაბლოკვა
(`resolveLockoutScope()` `open-sse/services/accountFallback/exactModelLock.ts`-ში):

- `429` / `403` / `402` — კვოტის ან უფლებამოსილების სიგნალი — იბლოკება **კვოტის ოჯახი**:
  codex-ისთვის მთელი `codex` / `spark` არეალი (კავშირის ყველა `gpt-5*` მოდელი), სხვა პროვაიდერებისთვის კი `getQuotaScopedModelForProvider()`.
- `404` ბლოკავს უშუალოდ მოდელს (`getModelLockKey()` ავიწროებს `not_found`-ს).
- ნებისმიერი სხვა სტატუსი — `5xx` ტრანსპორტისა და სერვერის შეცდომები და OmniRoute-ის მიერ ხარისხის ვალიდაციის საფუძველზე სინთეზირებული `502` — ბლოკავს მხოლოდ პროვაიდერის/კავშირის/მოდელის **ზუსტ** სამეულს. ერთი მოდელის გაუმართავი ნაკადი არ არის მტკიცებულება ანგარიშის კვოტასთან დაკავშირებით; ამ წესის შემოღებამდე `codex/gpt-5.6-luna`-ზე ერთი ცარიელი პასუხი ამ კავშირის ყველა `gpt-5*` მოდელს 2–30 წუთით (ესკალაციით) ამოიღებდა მარშრუტიზაციიდან, მაშინ როცა მისი კვოტა უცვლელი რჩებოდა.
- გამომძახებლის მიერ პირდაპირ მითითებულ `scope` პარამეტრს ყოველთვის აქვს უპირატესობა (Antigravity გადასცემს `"exact"`-ს).

**მიზანი:** თავიდან იქნას აცილებული მთელი კავშირის გათიშვა, როდესაც მიუწვდომელია ან კვოტით შეზღუდულია მხოლოდ ერთი მოდელი.

**მაგალითები:**

- თითო მოდელზე ცალკე კვოტის მქონე პროვაიდერები, რომლებიც აბრუნებენ 429-ს
- ლოკალური პროვაიდერები, რომლებიც ერთი არარსებული მოდელისთვის აბრუნებენ 404-ს
- პროვაიდერისთვის სპეციფიკური რეჟიმის/მოდელის ნებართვის შეცდომები (მაგ., Grok-ის რეჟიმები)

**იმპლემენტაცია:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### მოდელების გაგრილების პანელი (v3.8.0)

UI: Settings → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

ჩამოთვლის აქტიურ დაბლოკვებს შემდეგი მონაცემებით: პროვაიდერი, კავშირი, მოდელი, მიზეზი, expiresAt. ოპერატორებს შეუძლიათ ბარათიდან მოდელის ხელახლა ხელმისაწვდომობის ხელით ჩართვა.

**REST API:**

- `GET /api/resilience/model-cooldowns` — აქტიური დაბლოკვების სია
- `DELETE /api/resilience/model-cooldowns` — ხელით ხელახლა ჩართვა. სხეული: `{provider, connection, model}`. ავტორიზაცია: management.

### გაგრილების მენეჯერი

UI: Monitoring → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

ერთი გვერდი თითოეული კავშირისთვის, რომელიც დროებითი მიზეზით ამოღებულია მარშრუტიზაციიდან, ნაცვლად იმისა, რომ თითოეული პროვაიდერის გვერდი ცალ-ცალკე გაიხსნას. ჩამოთვლის კავშირების გაგრილებებს, მოდელების დაბლოკვებსა და ტერმინალურ მდგომარეობებს; ასუფთავებს მათ თითოეული კავშირისთვის, შერჩეული კავშირებისთვის ან პროვაიდერის ყველა კავშირისთვის; ასევე არედაქტირებს ყველაზე ხშირად მორგებულ გაგრილების წესებს: `streamStallCooldown.enabled` და OAuth / API-გასაღების `connectionCooldown`-ის საბაზისო გაგრილებასა და მაქსიმალური backoff-ის საფეხურებს (ინახება `PATCH /api/resilience`-ის საშუალებით). ტერმინალური მდგომარეობები (`banned`, `expired`, `credits_exhausted`) ჩამოთვლილია, მაგრამ აქ არასოდეს იწმინდება.

იმავე გვერდზე არსებული **Error cooldown rules** ბარათი არედაქტირებს ოპერატორის შეცდომების წესებს (`settings.providerErrorRules`) და თითოეული პროვაიდერის საერთო დანიშნულების ნაგულისხმევ წესებს (`settings.providerErrorDefaults`) `PATCH /api/settings`-ის საშუალებით — მათი დამთხვევის წესებისთვის იხილეთ §7-ის „ოპერატორის მიერ გამოცხადებული წესები“. ხანგრძლივობები შეიძლება იყოს ნაგულისხმევი (გაგრილების ცალსახა მითითების გარეშე), 30 წუთი, 1 სთ, 5 სთ, 24 სთ ან მორგებული მნიშვნელობა 1-დან 43,200 წუთამდე (30 დღე).

**REST API** (`src/lib/resilience/cooldownManager.ts`, ავტორიზაცია: management):

- `GET /api/resilience/cooldowns[?provider=]` — კავშირები სტატუსით, გაგრილების დარჩენილი დროით, backoff-ის დონით, ბოლო შეცდომის ტიპითა და მოდელების დაბლოკვებით (საიდუმლო მონაცემების გარეშე)
- `POST /api/resilience/cooldowns` — სხეული `{connectionIds: string[]}` ან `{all: true, provider?}`; აბრუნებს `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### დაბლოკვის პარამეტრების UI + წარმატებით შემცირებაზე დაფუძნებული აღდგენა (v3.8.23)

მოდელის დაბლოკვა მუდმივად ჩართული, მყარად კოდირებული ქცევიდან სრულად კონფიგურირებად, ნებაყოფლობით ჩასართავ ფუნქციად იქცა, რომელსაც საკუთარი პარამეტრების ბარათი და თვითაღდგენის მექანიზმი აქვს.

**პარამეტრების ბარათი:** Settings → Model Lockout
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
ეს **განსხვავდება** ზემოთ მოცემული მხოლოდ წაკითხვადი `ModelCooldownsCard`-ისგან (რომელიც მხოლოდ აქტიურ დაბლოკვებს _ჩამოთვლის_) — ახალი ბარათი _აკონფიგურირებს პარამეტრებს_. ნაგულისხმევი მნიშვნელობები განთავსებულია `DEFAULT_MODEL_LOCKOUT_SETTINGS`-ში
(`src/lib/resilience/modelLockoutSettings.ts`):

| პარამეტრი               | ნაგულისხმევი მნიშვნელობა         | მნიშვნელობა                                                                            |
| ----------------------- | -------------------------------- | -------------------------------------------------------------------------------------- |
| `enabled`               | `false`                          | მთავარი ჩამრთველი — მოდელის დაბლოკვა **ნაგულისხმევად გამორთულია**.                     |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | ზემდგომი სისტემის სტატუსები, რომლებიც მოდელზე მიბმულ წარუმატებლობად ითვლება.           |
| `baseCooldownMs`        | `120_000` (120 s)                | პირველი წარუმატებლობისთვის დაბლოკვის საწყისი ხანგრძლივობა.                             |
| `maxCooldownMs`         | `1_800_000` (30 min)             | ესკალირებული გაგრილების ზედა ზღვარი.                                                   |
| `maxBackoffSteps`       | `10`                             | ექსპონენციური backoff-ის ესკალაციის მაქსიმალური რაოდენობა.                             |
| `useExponentialBackoff` | `true`                           | უნდა მოხდეს თუ არა განმეორებითი წარუმატებლობებისას გაგრილების ექსპონენციური ესკალაცია. |

პარამეტრები ინახება პარამეტრების ჩვეულებრივი საცავის საშუალებით და ვალიდირდება resilience-ის პარამეტრების სქემით; ბარათი ზღუდავს `baseCooldownMs`/`maxCooldownMs`-ს (`maxCooldownMs ≥ baseCooldownMs` პირობით) და `maxBackoffSteps`-ს.

**წარმატებით შემცირებაზე დაფუძნებული აღდგენა:** აღდგენა **მხოლოდ ტაიმერის ამოწურვას არ ეფუძნება**. ჯანსაღი პასუხი მოდელის წარუმატებლობების რაოდენობას ამცირებს, რათა შუალედში აღდგენილმა მოდელმა ესკალაცია შეწყვიტოს (და დაბლოკვა გააუქმოს) ტაიმერის ამოწურვამდე. წარმატებული კომბინაციის სამიზნის შემთხვევაში `open-sse/services/combo.ts` იძახებს `decayModelFailureCount()`-ს
(`open-sse/services/accountFallback.ts`), რომელიც შენახულ `failureCount`-ს **ანახევრებს** (`Math.floor(failureCount / 2)`); როდესაც ის `0`-ს მიაღწევს, დაბლოკვის ჩანაწერი მთლიანად იშლება. ამის საპირისპირო `recordModelLockoutFailure()` ზრდის რაოდენობას (და ესკალაციას უკეთებს გაგრილებას) ესკალაციის ფანჯარაში მომხდარი წარუმატებლობებისას. ეს წარმატებაზე დაფუძნებული შემცირება ემატება უბრალოდ ტაიმერის ამოწურვას — ორივე გზას შეუძლია მოდელის ხელახლა ჩართვა.

### კლავიშთა ჯვარედინი მოდელის გაგრილება (ჩართვა, ნაგულისხმევად გამორთვა)

**ფარგლები:** პროვაიდერის + მოდელი, ამ პროვაიდერის ყველა connection/key ში.

**მიზანი:** შეაჩერე ერთი გარდამავალი დინების გათიშვის გამრავლება გასაღების აუზის ზომაზე. როდესაც პროვაიდერის რამდენიმე განსხვავებული კლავიატურა პასუხობს იმავე მოდელს გარდამავალი სერვერის შეცდომით, დარჩენილი კლავიშების მეშვეობით როტაცია უბრალოდ წვავს ყველა მცდელობას იმავე წარუმატებლობის შესახებ. მას შემდეგ, რაც მცველი აჩერებს, ის აცივებს მოდელს ALL კლავიშებზე მოკლე პერიოდის განმავლობაში, ასე რომ მარშრუტიზაცია დაუყოვნებლივ მიდის და-ძმის მოდელზე ან სამიზნეზე; სხვა მოდელები იმავე პროვაიდერზე დარჩება უფლებამოსილი.

**განხორციელება:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), ჩაწერილი `markAccountUnavailable()` დან `src/sse/services/auth.ts` ში, კონსულტირებულია `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` `open-sse/services/accountFallback.ts` ში და გასუფთავებული `clearModelLock()`, `decayModelFailureCount()` (ჯანსაღი პასუხი) და `clearAllModelLockouts()` მიერ. `scanTransientModelLock()` და კომბინირებული გაგრილების დამხმარე კლასიფიცირებს `cross_key_model_cooldown` მიზეზს, როგორც გარდამავალს მოკლე კომბინირებული ხელახალი ცდის მოლოდინის დროს.

**უცვლელები:**

- გამორთულია, თუ `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (ნაგულისხმევი `false`).
- მოგზაურობები მხოლოდ >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` შემდეგ (ნაგულისხმევი `2`)** გამორჩეული** `connectionId` s ვერ იგივე `(provider, model)` კვალიფიკაციის სტატუსით `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` ში (ნაგულისხმევი `120000`).
- ერთი კლავიატურა, რომელიც განმეორებით იშლება, არასოდეს არღვევს მას; წარუმატებლობის ფანჯარა აღდგება, როდესაც გაგრილება გაქრება.
- `429` არასოდეს არის დათვლილი, თუნდაც ჩამოთვლილი; მიიღება მხოლოდ გარდამავალი 5xx კოდები (ნაგულისხმევი `502,503,504`).
- გაგრილების ხანგრძლივობაა `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (ნაგულისხმევი `45000`); ვადა არის ზარმაცი და შემორჩენილი failures/entries იჭრება წაკითხვაზე და წერაზე, შეზღუდული რუქით, რათა მდგომარეობამ მეხსიერების გაჟონვა ვერ შეძლოს.
- არასავალდებულო პროვაიდერის ფილტრი: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (მძიმით გამოყოფილი კანონიკური id, გაუქმებული = ყველა პროვაიდერი).

რეგრესიის მცველი: `tests/unit/cross-key-model-cooldown.test.ts`.

**მდგომარეობა:** დაბლოკვები ინახება **მეხსიერებაში** (თითოეული პროცესისთვის განკუთვნილ `Map`-ებში, `provider:connectionId:model`-ის მიხედვით დაჯგუფებული
`ModelLockoutEntry` ჩანაწერებით, ზუსტი ფარგლების დაბლოკვები კი
`provider:connectionId:exact:model`-ის მიხედვით), და არ ინახება
DB-ში — გადატვირთვისას ისინი იკარგება. _პარამეტრები_ შენარჩუნებულია; აქტიური დაბლოკვის _მდგომარეობა_ დროებითია.

---

## 4. Quota-Share-ის კონკურენტულობის კონტროლი (v3.8.36)

გამოწერის ანგარიშები (GLM, MiniMax და სხვ.) ხშირად იღებენ მხოლოდ ~1–3
ერთდროულ მოთხოვნას; ლიმიტის გადაჭარბება იწვევს 429-ებსა და cooldown-ებს. ეს
განსაკუთრებით მწვავედ ვლინდება **quota-share** (`qtSd/…`) კომბინაციებში, სადაც
რამდენიმე API key ერთ upstream ანგარიშს იზიარებს. სამი ფენა იცავს გაზიარებულ
ანგარიშს გადატვირთვისგან.

### თითოეულ კავშირზე კონკურენტულობის ლიმიტი (`max_concurrent`)

თითოეულ provider connection-ს შეუძლია განსაზღვროს `max_concurrent`-ის ზღვარი
(`provider_connections.max_concurrent`, რომელიც ივსება connection modal / API / DB-ში).
დატოვეთ ცარიელი, თუ ლიმიტი არ გსურთ. ეს არის ერთადერთი პარამეტრი, რომელიც ქვემოთ
აღწერილ სერიალიზაციის ფენას მართავს — დააყენეთ ის ანგარიშის რეალური
კონკურენტულობის შესაბამისად (მაგ., GLM ~1, MiniMax ~2).

### თითოეული მოდელის კონკურენტულობის ლიმიტები (`modelConcurrency`)

კავშირს დამატებით შეუძლია განსაზღვროს თითოეული მოდელისთვის ზუსტი
კონკურენტულობის ზღვარი `rateLimitOverrides` რუკაში:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

დააყენეთ ის connection modal-ში (**Rate limit overrides → Per-model
concurrency caps**, თითო `model=cap` სტრიქონზე) ან
`PATCH /api/providers/[id]`-ის მეშვეობით, იგივე JSON სტრუქტურით. ძირითადი
სემანტიკა:

- **კავშირზე მოქმედი და მოდელზე სპეციფიკური:** `maxConcurrent` კვლავ კავშირზე
  მოქმედ საერთო ზღვარს წარმოადგენს. როდესაც ორივე მოქმედებს, ორივე gate
  ატომურად იძენს ადგილს იმავე კომპოზიტურ gate-ში
  (`global → provider → account → model`); ეფექტური ქცევა განისაზღვრება
  შესაბამისი ლიმიტებიდან უფრო მკაცრით.
- **მოდელის key-ს ზუსტი დამთხვევა:** key არის მოდელის სტრიქონი, რომელიც
  executor-ს routing-ის გადაწყვეტის შემდეგ გადაეცემა — ჩვეულებრივ, upstream
  მოდელის მოკლე id (`glm-5`), და არა კლიენტის მხარეს არსებული
  `provider/model` alias (`zai/glm-5` არ ემთხვევა `glm-5`-ს). მნიშვნელობები
  წარმოადგენს ერთდროული მოთხოვნების დადებით-მთელ რიცხვებში გამოსახულ ზღვარს.
- **ლოკალური რიგში ჩაყენება, discovery-ის გარეშე:** ზედმეტი მოთხოვნები ლოკალურ
  რიგში თავსდება არსებული რიგისა და timeout-ის სემანტიკით (ტიპიზებული
  `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` admission errors). OmniRoute არ
  აღმოაჩენს და არ გამოიტანს upstream-ის პოლიტიკას — ის აღასრულებს ოპერატორის
  მიერ დაკონფიგურირებულ ზუსტ ზღვრებს. გაჯერებული model gate არასდროს თიშავს
  provider-ს და არასდროს ქმნის მოდელის მუდმივ დაბლოკვას; upstream-ის
  429/cooldown/fallback ქცევა კვლავ რჩება შეცდომის სარეზერვო მექანიზმად.
- **თითოეულ კავშირზე, თითოეულ პროცესში მოქმედი ფარგლები:** ლიმიტები მოქმედებს
  მონაცემთა ბაზის თითოეულ კავშირზე და ინახება მეხსიერებაში, ამიტომ ერთი და იმავე
  upstream API key-ის ხელახლა გამომყენებელი ორი კავშირი ერთმანეთთან
  კოორდინაციას არ ახდენს.
- **დაუკონფიგურებელი ნიშნავს უცვლელს:** რუკის გამოტოვება (ან dashboard-ის
  ველის ცარიელი დატოვება) მოდელის gate-ს არ ამატებს. კონფიგურაციის მაგალითი,
  რომელიც provider-ის უნივერსალურ ლიმიტს არ ადგენს:

```text
glm-5=1
glm-4.7=3
```

### Quota-share მოთხოვნების სერიალიზაცია

როდესაც quota-share dispatch მიზნად ისახავს კავშირს, რომელსაც დადებითი
`max_concurrent` აქვს მითითებული, ამ **ანგარიშზე** ერთდროული მოთხოვნები
სერიალიზდება თითოეულ კავშირზე მოქმედი semaphore-ის მეშვეობით
(key `qsconn:<connectionId>`): ზედმეტი მოთხოვნები **რიგში ელოდება**, ანგარიშის
გადატვირთვის ნაცვლად. ეს არის **fail-open** — გაჯერებული რიგი ან timeout
გაგრძელდება slot-ის გარეშე და არასდროს უარყოფს dispatchable მოთხოვნას. ჩართვა
ხდება **Settings → Resilience → Quota-share per-connection
concurrency**-ში (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, ნაგულისხმევად
ჩართულია). `max_concurrent` ლიმიტის გარეშე ქცევა უცვლელია.

> Quota-share routing gate (`selectQuotaShareTarget`, DRR + P2C) თავადაც
> fail-open-ია და მხოლოდ _deprioritizes_ at-cap კავშირს — ერთკავშირიან pool-ში
> მას მკაცრი ლიმიტის დაწესება არ შეუძლია, ამიტომ სწორედ ეს semaphore ზღუდავს
> გადატვირთვას.

### Combo cooldown-ზე დამოკიდებული retry

ყველა combo სტრატეგიისთვის (როდესაც ჩართულია), მოთხოვნა, რომელიც SHORT
transient cooldown-ის გამო 429-ს გამოიწვევდა, ელოდება cooldown-ის გასვლას და
ხელახლა იგზავნება, 429-ის დაბრუნების ნაცვლად — ეს მოიცავს Gemini კლასის TPM/RPM
ფანჯრებს (~60s retry-after) მრავალმოდელურ combo-ებში, მაგალითად, როდესაც
2-მოდელიანი combo-ს ორივე target თითოეულ მოდელზე rate limit-ს აწყდება.
ქცევას ზღუდავს `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`,
`budgetMs`) **Settings → Resilience**-ში. ის არასდროს ელოდება
`quota_exhausted`-ს (რომელიც შუაღამემდე დაბლოკილია) ან auth/not-found მიზეზებს.
`comboTimeoutMs`-ის მითითებისას, თუ ლოდინი ამ deadline-მდე ვერ დასრულდება,
ის არ დაიწყება (#18998): combo დაუყოვნებლივ უპასუხებს თავისი terminal
response-ით `COMBO_TIMEOUT` 504-ის ნაცვლად.

Combo-ს შეუძლია უარი თქვას ამ ქცევაზე `config.comboCooldownWaitEnabled: false`-ის
მეშვეობით. მხოლოდ პირდაპირი `false` თიშავს ამ გაზიარებულ combo wait-ებს
(post-dispatch cooldown და pre-dispatch circuit-open/model-lock wait-ებს) და
მათი wait-budget timeout-floor გაფართოებას. გამოტოვებული მნიშვნელობა ან `true`
ინარჩუნებს გლობალურ პოლიტიკას; `true` ვერ ჩართავს გლობალურად გათიშულ ლოდინს.
განსაზღვრული `targetTimeoutMs` კვლავ პრიორიტეტულია. ეს opt-out არ ცვლის ცალკე
native-Codex turn-pin pre-dispatch wait-ს.

იგივე gate ფარავს pre-dispatch შემთხვევასაც (#16319): როდესაც combo-ს ყველა
target გამოტოვებულია მცდელობის დაწყებამდე, რადგან მათი მოდელი მოკლე
transient lockout-ში იმყოფება, ნულოვანი მცდელობის გზა ელოდება lock-ის გასვლას
იმავე ზღვრების ფარგლებში და ხელახლა აგზავნის მოთხოვნას, ნაცვლად იმისა, რომ
მინიშნების გარეშე `503 ALL_TARGETS_SKIPPED` დააბრუნოს. როდესაც ლოდინი
დაშვებული არ არის (ზღვარი, მცდელობების რაოდენობა ან budget ამოწურულია, ან
ფუნქცია გამორთულია), terminal response გადაკეთდება
`429 rate_limit_error`-ად და მასში ჩაიწერება `retry_after` / `reset_at`,
რომლებიც აღებულია ყველაზე ადრე ამოწურვადი transient lock-ის დროიდან. quota,
auth და not-found lock-ები კვლავ ტოვებს მინიშნების გარეშე 503-ს.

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

## 5. მოთხოვნების რიგში დაშვების კონტროლი (v3.8.49 · საკითხი #6593)

**მოქმედების არეალი**: ლოკალური, თითოეული პროვაიდერისა და კავშირის მიხედვით განსაზღვრული სიხშირის შეზღუდვის რიგი (`open-sse/services/rateLimitManager.ts`,
რომელსაც საფუძვლად Bottleneck უდევს), ზემოთ აღწერილ სამ მექანიზმზე ერთი დონით ქვემოთ.

**`maxWaitMs` ზღუდავს რიგში ლოდინს; `executionMaxWaitMs` ზღუდავს შესრულებას.**
ეს ორი განზრახ არის განცალკევებული და არცერთი არ ახდენს გავლენას მეორეზე.

`resilienceSettings.requestQueue.maxWaitMs` არის **რიგში ლოდინის ბიუჯეტი**: ის
მოიცავს პროვაიდერის სლოტის მოლოდინს და შემდეგ QUEUED მდგომარეობაში ყოფნას, ხოლო
მისი ტაიმერი უქმდება იმავე წამს, როდესაც დავალება ტოვებს QUEUED მდგომარეობას და
შესრულებას იწყებს (`rateLimitManager.ts`, `wrappedFn`). მოთხოვნა, რომელიც ამ
ზღვარს გადააჭარბებს, ზედა დონის სერვისამდე ვერასოდეს მიაღწევს. ნაგულისხმევი
მნიშვნელობაა 30000ms, რომელსაც `src/lib/resilience/settings.ts`-ში
`DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` აწვდის და
`tests/unit/ratelimit-admission-control-6593.test.ts` აფიქსირებს, ამიტომ მისი
შეცვლა ამ ტესტს გააწითლებს და ეს აბზაცი შეუმჩნევლად მოძველებული არ დარჩება.

`resilienceSettings.requestQueue.executionMaxWaitMs` არის მნიშვნელობა, რომელსაც
Bottleneck დავალების `expiration` პარამეტრად იღებს და რომლის ტაიმერიც მხოლოდ
გაგზავნის შემდეგ იწყება. ის დამცავი ზღვარია იმ შემსრულებლებისთვის, რომლებსაც
ზედა დონის სერვისისთვის საკუთარი ტაიმაუტი არ აქვთ, და იზრდება შემსრულებლის
საკუთარ fetch-ის დაწყების ტაიმაუტამდე, როდესაც ეს უკანასკნელი უფრო ხანგრძლივია,
ამიტომ ვერ შეწყვეტს გამართულ, უკვე მიმდინარე პასუხს. ნაგულისხმევი მნიშვნელობაა
600000ms (10 წთ).

რიგის ბიუჯეტის `expiration`-ისთვის გადაცემა ადრე არაინკრემენტულ გეითვეებს
შესრულების შუაში წყვეტდა — მათ პირველი ბაიტების გამოგზავნამდე კანონიერად
შეიძლება რამდენიმე წუთი დასჭირდეთ — და სწორედ ამიტომ გამოჩნდება ვადის ამოწურვა,
როგორც `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504), ხოლო რიგის ბიუჯეტი რიგის ტაიმაუტის
კოდს ატარებს. ორივე შეგიძლიათ ჩაანაცვლოთ `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS`-ის (გარემოს ცვლადები) ან მართვის პანელის
(**პარამეტრები → მდგრადობა**) მეშვეობით. ნორმალიზებისას ორივე იზღუდება
1ms–24h დიაპაზონით.

**პრიორიტეტი ორივესთვის:** გარემოს ცვლადი მხოლოდ _ნაგულისხმევ_ მნიშვნელობას
აწვდის. `resilienceSettings.requestQueue`-ში შენახული მნიშვნელობა (მართვის
პანელი / API-ის ნაწილობრივი განახლება, შენახული `key_value`-ში) მასზე
უპირატესია, ხოლო კონკრეტული კავშირის
`rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` მნიშვნელობა ორივეზე
უპირატესია. შესაბამისად, გარემოს ცვლადის დაყენება იმ განთავსებაში, სადაც
შენახული მნიშვნელობა უკვე არსებობს, არაფერს შეცვლის — ამის ნაცვლად გაასუფთავეთ
ან განაახლეთ შენახული პარამეტრი.

რიგში ყოფნის ხანგრძლივობას `maxWaitMs` ზღუდავს; ქვემოთ აღწერილი
`maxQueueDepth` კი ზღუდავს, რამდენი გამომძახებელი შეიძლება ერთდროულად იდგეს
რიგში.

**პასუხის სხეულში მითითებული ხელახალი ცდები: ტემპის მართვა და დაბლოკვა.** 429
პასუხის სხეულს შეუძლია თავად მიუთითოს ლოდინის დრო (Gemini
`RetryInfo.retryDelay`, ტექსტი "retry after Ns"), რომელსაც
`updateFromResponseBody` კითხულობს. ლოდინი, რომელიც კავშირის `maxWaitMs`
ზღვარში ეტევა, ტემპის მართვაა: ლიმიტერი ამ დროის განმავლობაში თავის რეზერვუარს
აცარიელებს, ხოლო რიგში მდგომი გამოძახებები რეზერვუარის შევსებისას იგზავნება.
`maxWaitMs`-ზე ხანგრძლივი ლოდინის რიგში გატარება შეუძლებელია — ამოწურული
დღიური კვოტის შემთხვევაში Gemini პასუხობს `retryDelay: "86399s"` მნიშვნელობით.
ხელახლა აგებულ 429 პასუხში (#16528) გადაცემული `Retry-After` უკვე აიძულებს
სარეზერვო მექანიზმს, ამ დროის განმავლობაში მოდელი დაბლოკოს, თუმცა ლიმიტერის
ამავე ხანგრძლივობით შეჩერება მაინც გამოიწვევდა იმას, რომ ნებისმიერი გამოძახება,
რომელიც გასაღებს ნაადრევად მიაღწევს (მაგალითად, მდგრადობის მდგომარეობის
განულების შემდეგ), მთელი `maxWaitMs` პერიოდის განმავლობაში შეფერხდება. როდესაც
ასეთი ლოდინი ტიპიზებული Google `RetryInfo` დეტალიდან მოდის
(`google_rpc_retry_info` წარმოშობით) და გასაღების ლიმიტერი უკვე მოდელის დონეზეა
შემოსაზღვრული (იხილეთ `getLimiterKey`), ამის ნაცვლად 429 ამ კავშირზე მოდელის
დაბლოკვად გარდაიქმნება (`lockModelForLongBodyRetry` ფაილში
`open-sse/services/rateLimitManager/bodyRetryPause.ts`, მაქსიმუმ 24h), ხოლო
ლიმიტერი შეჩერებული არ რჩება. ანგარიშის შერჩევა ამ დაბლოკვას
`isModelLocked()`-ის მეშვეობით გამოტოვებს; იმავე მოქმედებას ასრულებს
კომბინაციის გაგზავნამდელი შემოწმებაც კავშირზე მიმაგრებული სამიზნეებისთვის.
antigravity-ზე, რომლის ლიმიტერიც თითოეული კვოტის ოჯახისთვის ცალკეა, დაბლოკვა
ზუსტ მოდელზე ვრცელდება, ისევე როგორც მისი სხვა კვოტის დაბლოკვები. თუ ალიასმა
კლიენტის მიერ მოთხოვნილი სახელი ამ მოდელზე გარდაქმნა, მოთხოვნილი სახელიც
იბლოკება, რადგან ეს შემოწმებები მოთხოვნილ სახელს იყენებს; ის ზუსტად იბლოკება
(`lockExactModel`), ამიტომ ალიასი, რომელიც antigravity-ის კვოტის ოჯახის ან
codex-ის მოქმედების არეალის საზღვარს კვეთს, საკუთარ თავს არასოდეს ბლოკავს.
ტექსტური მინიშნება, არატიპიზებული `retryDelay` ან მთელი კავშირისთვის
გაზიარებული ლიმიტერი შეჩერებას ინარჩუნებს. როდესაც ლიმიტერი, რომელიც 429-ის
დამუშავების გზამ ახლახან ხელახლა ააგო, მართლაც შეჩერდება, გამომძახებელი,
რომელსაც რიგში დარჩენილი დრო შეჩერების დასრულებამდე ამოეწურება, ლოდინის ნაცვლად
დაუყოვნებლივ უარყოფილი იქნება რიგის ტაიმაუტის კოდით (`checkLimiterPause`);
ჩაწერილი დასრულების დრო ფიქსირდება ლიმიტერის აგებამდე, იმ წერტილში, სადაც
Bottleneck განახლების საათს იწყებს, ხოლო რეზერვუარის ნებისმიერი შემდგომი
ცვლილება მას აუქმებს. ეს დაფარულია
`tests/unit/rate-limit-long-body-retry-lockout.test.ts` და
`tests/unit/rate-limit-body-retry-pause.test.ts` ტესტებით.

**`maxQueueDepth` — დაშვების არჩევითი ზღვარი (ახალი).** `resilienceSettings.requestQueue.maxQueueDepth`
ზღუდავს, რამდენი მოთხოვნა შეიძლება ერთდროულად იდგეს რიგში (ჯერ არ იყოს
გაგზავნილი) ერთი პროვაიდერისა და კავშირისთვის. როდესაც რიგში უკვე
`maxQueueDepth` მოთხოვნაა, ახალი მოთხოვნა სწრაფად უარყოფილი იქნება ტიპიზებული
`code: "RATE_LIMIT_QUEUE_FULL"` შეცდომით **მანამდე**, სანამ ის
`limiter.schedule()`-მდე მიაღწევს — ამიტომ უარყოფა მცირე რესურსს მოითხოვს და
ხდება ამ მოთხოვნისთვის განკუთვნილ ნებისმიერ ქვედა დონის პრომპტის შეკუმშვის /
თარგმნის სამუშაომდე. ნაგულისხმევი `0` = გამორთულია, რაც ინარჩუნებს რიგის
შეუზღუდავი სიგრძის არსებულ ქცევას; დიაპაზონია 0–100000. ჩაანაცვლეთ
`RATE_LIMIT_MAX_QUEUE_DEPTH`-ის (გარემოს ცვლადი) ან
`resilienceSettings.requestQueue.maxQueueDepth`-ის (მართვის პანელი/API-ის
ნაწილობრივი განახლება) მეშვეობით.

დაშვების შემოწმება თავად სუფთა ფუნქციაა
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), ამიტომ
მისი ერთეულოვანი ტესტირება რეალური Bottleneck ლიმიტერის გარეშეა შესაძლებელი.

> RFC-მ, რომელმაც #6593 გახსნა, ასევე შესთავაზა `bypassCompressionOnRateLimit`
> ფლაგი. ამ რეპოზიტორიის `open-sse/services/compression/` პაიპლაინი არის
> prompt-ის/კონტექსტის შეკუმშვა გამავალ LLM მოთხოვნაზე (`chatCore.ts`,
> `resolveCompressionSettings`/`selectCompressionStrategy` ბლოკის მიდამოში),
> და არა HTTP პასუხის შეკუმშვა სინთეზირებულ 429 სხეულებზე — პირდაპირი
> შემოვლის ფლაგისთვის შესაბამისი კოდის ბილიკი არ არსებობს. ეს prompt-შეკუმშვის
> ეტაპი ამჟამად მოთხოვნის პაიპლაინში `withRateLimit()`-ზე _ადრე_ სრულდება,
> ამიტომ მისი ისე გადალაგება, რომ რიგის სისავსის გამო უარყოფაზე გამოიტოვოს,
> ამ issue-ის მოცულობას სცილდება და ცალკე, უფრო დიდი ცვლილებაა; იგი აქ
> განზრახ **არ** განხორციელდა და დარჩენილია სამომავლო ამოცანად — იმ
> შემთხვევისთვის, თუ CPU-ის დაზოგვით მიღებული სარგებელი გადალაგების
> რისკს ღირს.

### ლიმიტების ავტომატური ჩართვის უსაფრთხოების ბადე და კავშირის დაცვა (`rateLimitProtection`)

**ავტომატური ჩართვის უსაფრთხოების ბადე** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, ნაგულისხმევი `true`):
ნაგულისხმევად OmniRoute ავტომატურად რთავს ლიმიტების რიგის დაცვას ყველა აქტიური API-გასაღების პროვაიდერის კავშირისთვის (`getProviderCategory(provider) === "apikey"`). ეს უზრუნველყოფს, რომ ლიმიტების მიმართ მგრძნობიარე ამომავალი API გასაღებების მიმართული შემავალი მოთხოვნები რიგში ჩადგეს და Bottleneck-ის საშუალებით დაითრიოს, ვიდრე ამომავალი 429 შეცდომების ფეტქება გამოიწვიოს. უსაფრთხოების ბადის გადაფარვა შესაძლებელია `RATE_LIMIT_AUTO_ENABLE` გარემოს ცვლადით (`false`/`0`/`off` თიშავს, `true`/`1`/`on` იძულებით რთავს), რომელსაც უპირატესობა აქვს დეშბორდში შენახული პარამეტრის მიმართ (**პარამეტრები → მდგრადობა** / `PATCH /api/resilience`).

**თითო კავშირის `rateLimitProtection`-ის სემანტიკა:**
თითო კავშირის ლიმიტების დაცვა რეგისტრირდება პროვაიდერის კავშირებზე არსებული `rateLimitProtection` ლოგიკური ველით (SQLite-ში ინახება როგორც `rate_limit_protection`):

- **განსაზღვრულად ჩართული (`rateLimitProtection === true`)**: ლიმიტების დაცვა ამ კავშირისთვის განსაზღვრულად ჩართულია, მიუხედავად პროვაიდერის კატეგორიისა და იმისა, ჩართულია თუ არა ავტომატური ჩართვის უსაფრთხოების ბადე.
- **განსაზღვრულად გამორთული (`rateLimitProtection === false`)**: თიშავს განსაზღვრულ დაცვას, მაგრამ **არ** გამორიცხავს აქტიურ API-გასაღების კავშირს გლობალური ავტომატური ჩართვის უსაფრთხოების ბადიდან. `reconcileEnabledConnections`-ში (`open-sse/services/rateLimitManager.ts`) `false` და `undefined` ეკვივალენტურია: განსაზღვრულ გადაფარვად მხოლოდ `rateLimitProtection === true` ითვლება. თუ `rateLimitProtection` არის `false` (ან არ არის დაყენებული), აქტიური API-გასაღების კავშირი მაინც აკმაყოფილებს ავტომატური ჩართვის პირობას და რჩება ლიმიტებით დაცული.
- **თითო კავშირიდან გამორიცხვა შეუძლებელია**: ოპერატორს ამჟამად არ შეუძლია გამოხატოს „ეს კონკრეტული აქტიური API-გასაღების კავშირი უნდა მუშაობდეს ლიმიტების რიგის დაცვის გარეშე" ისე, რომ დანარჩენებისთვის ავტომატური ჩართვა აქტიური დარჩეს. API-გასაღების კავშირების ლიმიტების რიგების საერთოდ გარეშე გასაშვებად უსაფრთხოების ბადე გლობალურად უნდა გამოირთვეს (`RATE_LIMIT_AUTO_ENABLE=false` ან `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**მხარდაჭერილი ჩაწერის ბილიკები:**

- **`POST /api/rate-limits`**: მხარდაჭერილი სამართავი ჩაწერის ბილიკი კავშირისთვის `rateLimitProtection`-ის გადასართავად (`{ connectionId: string, enabled: boolean }`). მისი გამოძახება `enabled: true`-ით რთავს განსაზღვრულ დაცვას; `enabled: false`-ით გამოძახება ხსნის განსაზღვრულ დაცვას (თუმცა აქტიური API-გასაღების კავშირები მაინც რჩება გლობალური უსაფრთხოების ბადის ქვეშ, თუ ავტომატური ჩართვა ჩართულია).
- **`PUT /api/providers/[id]`**: განზრახ **არ** იღებს და არ ცვლის `rateLimitProtection`-ს (#11278). პროვაიდერის კავშირის მეტამონაცემების განახლება `PUT /api/providers/[id]`-ით არასდროს შეცვლის ლიმიტების დაცვის შენახულ მდგომარეობას.

---

## 6. ნელი ნაკადის გამტარუნარიანობის დამკვირვებელი (#9709)

არასავალდებულო `resilienceSettings.streamRecovery.throughputWatchdog` მცველი აღმოაჩენს ზემოთ ნაკადს, რომელიც კვლავ აგზავნის ნაწილებს, მაგრამ აწარმოებს ასისტენტის გამომავალს კონფიგურირებული სასარგებლო გამომავალი სიჩქარის ქვემოთ. ის განზრახ განსხვავდება უმოქმედო დროის ამოწურვისგან: გულისცემა და მეტამონაცემების გადატვირთვა არც ტაიმერის და არც პროგრესად ითვლება. ის ასევე განსხვავდება მძიმე მცდელობის ვადისგან (#9153), რომელიც რჩება უსაფრთხოების აბსოლუტურ ჭერად, გამომავალი ხარისხის მიუხედავად.

მცველს ესაჭიროება გახურების პერიოდი, რასაც მოჰყვება სრული მოძრავი ფანჯარა, სანამ ის შეწყვეტს. ის ითვლის ტექსტის დელტას ჩეთის დასრულებებიდან და პასუხობს API გამომავალი მოვლენების (კონსერვატიული UTF-8 ბაიტის პროქსი), უგულებელყოფს მხოლოდ გამოყენების და ცარიელ მოვლენებს და აჩერებს განსჯას, სანამ ხელსაწყოების ზარის ან მსჯელობის მოვლენებს ფრენის პროცესშია. ის ნაგულისხმევად გამორთულია და შეიძლება ჩართოთ `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` ით (ეს env მნიშვნელობა ასახავს მხოლოდ ნაგულისხმევს — და შენახული `resilienceSettings.streamRecovery.throughputWatchdog.enabled` boolean იგებს; იხილეთ env-vs-dashboard უპირატესობის შენიშვნა ამ სახელმძღვანელოს ზედა ნაწილში); ფანჯარა, დათბობა, მინიმალური სიჩქარე და მინიმალური გაზომვადი გამომავალი შემოიფარგლება ნორმალური ელასტიურობის პარამეტრების ნორმალიზების ფენით.

როდესაც ჩართულია, დამკვირვებლის შეწყვეტა გამოიყენება მხოლოდ აქტიურ ზემოთ ნაკადზე. კლიენტისთვის ხილულ ბაიტებამდე, არსებული იგივე ანგარიშის ადრეული აღდგენის გზამ შეიძლება ხელახლა გახსნას მცდელობა. ჩადენის შემდეგ, ნაკადი არასოდეს არ ხდება ბრმად გადათამაშება; მხოლოდ არსებულ უსაფრთხო შუა ნაკადის გაგრძელების კონტრაქტს შეუძლია სუფიქსის შეკერვა. ფინალიზაცია რჩება ერთჯერადი, ამიტომ გამოყენების აღრიცხვა და სემაფორის გამოშვება არ არის დუბლირებული.

---

## 7. Upstream სტატუსის ხელახლა მინიჭება (არასწორად მითითებული quota შეცდომები)

**ფარგლები:** ერთი upstream gateway, რომელიც დროებითი quota-ს ამოწურვას არასწორი HTTP სტატუსით ატყობინებს.

**მიზანი:** შეცდომაში შემყვანი სტატუსის შესწორება კლასიფიკაციამდე, რათა downstream მომხმარებლებმა (fallback engine-მა, combo aggregation-მა, კლიენტისთვის განკუთვნილმა პასუხმა) შეცდომის რეალური, ხელახლა ცდისთვის დასაშვები ბუნება დაინახონ.

ზოგი gateway TEMPORARY quota-ს ამოწურვას არახელახლა-ცდადი HTTP
სტატუსით აფიქსირებს. `agentrouter.org` აბრუნებს `403`-ს (ზოგჯერ `400`-ს) ჩინური ტექსტით
(`用户额度不足` / `额度不足`), სტანდარტული `429`-ის ნაცვლად. Claude
Code-ის მსგავსი კლიენტები `403`-ს მუდმივ შეცდომად აღიქვამენ და სესიას წყვეტენ, ხოლო შესწორების
გარეშე fallback engine მას `AUTH_ERROR`-ად დააკლასიფიცირებდა, quota-ს
მოვლენის ნაცვლად.

**განხორციელება:**

- რეესტრის + შესატყვისი: `open-sse/config/upstreamStatusRestatement.ts` — წესების თითო პროვაიდერის სია (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), რომელიც შეესაბამება `applyStatusRestatement()` მეშვეობით.
- გამოძახების ადგილი: `open-sse/handlers/chatCore.ts`-ის
  `providerFailure:` ბლოკი (დაახლოებით 3654-ე ხაზთან), უშუალოდ მას შემდეგ, რაც
  `parseUpstreamError()` upstream პასუხს აანალიზებს შეცდომის HTTP სტატუსით
  (`!providerResponse.ok`), და ნებისმიერი კლასიფიკაციის დაწყებამდე, რათა ყველა downstream მომხმარებელმა
  შესწორებული სტატუსი დაინახოს. `200` SSE stream-ში ჩასმული შეცდომები გადის
  ცალკე, მოგვიანებით stream-parsing გზაზე და დღეს ამ hook-ის **ფარგლებში არ შედის** —
  ეს ცნობილი შეზღუდვაა, რომელიც ჯერ არ არის საჭირო agentrouter-ის არასწორი სტატუსისთვის
  (რომელიც შეცდომის HTTP სტატუსის სახით ჩნდება).
- ხელახლა ცდის დასაშვებობა: `429` შედის `RETRY_AFTER_ELIGIBLE_STATUSES`-ში
  (`open-sse/services/combo/unavailableRetryGate.ts`), ამიტომ ხელახლა მინიჭებული
  შეცდომა რეალურ retry window-ს ატარებს და არა dead `403`-ად წარმოჩენას.
- სინთეზური `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`)
  მხოლოდ იმას განსაზღვრავს, რასაც ხელახლა მინიჭებული პასუხი **კლიენტს** ეუბნება;
  ის თავისთავად არ წარმოადგენს კავშირის შიდა cooldown/lockout ხანგრძლივობას —
  ამას ცალკე მართავს ის მექანიზმი, რომელიც რეალურად ამუშავებს ხელახლა მინიჭებულ შეცდომას
  (Connection Cooldown-ის მზარდი backoff, §2, API-key provider-ებისთვის საბაზისო
  `3s`; ან Model Lockout, §3, თითოეულ model-ზე quota-ს მქონე provider-ებისთვის,
  როგორიცაა agentrouter). Router-ს შეუძლია შიდა retry-ისთვის მზად გახდეს
  კლიენტისთვის ნაჩვენებ 60-წამიან ფანჯარაზე ადრე — ეს განზრახ დატოვებული მარაგია
  და არა შეცდომა.

მუდმივი შეცდომები (`agentrouter`-ის `无权访问模型` — ამ model-ზე წვდომა არ არსებობს)
არასოდეს მიენიჭება ხელახლა სხვა სტატუსი: `excludeMarkers` აუქმებს წესს მაშინაც კი,
როდესაც `textMarkers` დაემთხვა, ამიტომ შეცდომა ინარჩუნებს თავდაპირველ სტატუსს და მას
სამუდამოდ ხელახლა არ ცდიან. შესაბამის provider classification წესს
(`agentrouter-model-access-denied` `open-sse/config/providerErrorRules.ts`-ში:
`reason: "auth_error"`, `scope: "model"`, გამოცხადებული `6h`-იანი საბაზისო cooldown)
ამოწმებს `checkFallbackError` (`open-sse/services/accountFallback.ts`)
მანამდე, სანამ generic apikey-category `FORBIDDEN` ადრეულად დააბრუნებს,
`honorsRuleLockScope(provider)`-ზე დამოკიდებულებით (#10334 — ამჟამად მხოლოდ agentrouter-ისთვის
`providerErrorRules.ts`-ში არსებული `HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist-ის
მეშვეობით). წესის მიერ გამოცხადებული 6-საათიანი cooldown გადადის
`fallbackResult.baseCooldownMs`-ში, თუმცა ის კვლავ მიეწოდება არსებულ
per-model-quota lockout გზას (`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`, რომელიც #10334-ით არ შეცვლილა, გარდა cooldown-ის
წყაროსი): ის იზღუდება ოპერატორის `mlSettings.maxCooldownMs`-ით
(ნაგულისხმევი `1_800_000ms` / 30 წუთი), როგორც ყველა სხვა model lockout,
ხოლო _შენახული lockout reason_ კვლავ რჩება წინასწარ მყარად განსაზღვრულ
`"forbidden"`-ად და არა წესის `"auth_error"`-ად — სრულად გამოიყენება მხოლოდ
cooldown-ის ხანგრძლივობა და არა reason string. თვითონ კავშირი აქტიური რჩება;
იმავე კავშირზე არსებული sibling model-ები გავლენას არ განიცდიან.

ხელახლა მინიჭებული quota შეცდომები (`额度不足`) production-ში provider rule-მდე აღწევს
(`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"`, საკუთარი გამოცხადებული cooldown არ აქვს — persistence layer-ის
მასშტაბირებული backoff-ის ნაგულისხმევი მნიშვნელობა გამოიყენება). #10334-ის შემდეგ
`ProviderErrorRuleMatch`-ში `scope` სრულად გამოიყენება, თუმცა **მხოლოდ** იმ provider-ებისთვის,
რომლებიც `HONORS_RULE_LOCK_SCOPE_PROVIDERS` allowlist-ში შედიან
(`providerErrorRules.ts` — დღეს მხოლოდ `"agentrouter"`, `honorsRuleLockScope()`-ის
მეშვეობით). ყველა სხვა provider-ისთვის `scope` კვლავ საინფორმაციო ხასიათისაა,
ზუსტად ისე, როგორც #10334-მდე იყო.
`checkFallbackError` შესაბამისი წესის scope-ს ავრცელებს `fallbackResult.ruleScope`-ის
სახით; `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) არის საერთო დამცავი შემოწმება, რომელიც ადასტურებს,
რომ `ruleScope` ნამდვილად უსაფრთხოა კავშირის მასშტაბით, თვითაღდგენად სიგნალად
გამოსაყენებლად (scope `"connection"`, reason `quota_exhausted`, არასოდეს
`permanent`, არასოდეს `creditsExhausted` — დაცვა მომავალი წესისგან, რომელიც scope-ს
`"connection"`-ს მუდმივ account state-ს დაუკავშირებდა). მას ორი მომხმარებელი იძახებს:

- **გამძლეობა** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): იმის მაგივრად, რომ ჩავარდნილიყო პროვაიდერში** თითო მოდელი** დაბლოკვის ფილიალი (აგენტროუტერი არის `passthroughModels: true` → `hasPerModelQuota()` აბრუნებს `true`), ის იყენებს** კავშირის დროებითი გაგრილება** — `testStatus: "unavailable"` + `rateLimitedUntil`, არასოდეს არის ტერმინალის სტატუსი (`credits_exhausted`/`banned`/`expired`) — ასე რომ, კავშირი თვითაღდგენის შემდეგ აღდგება გაცივების დასრულების შემდეგ, ნაცვლად იმისა, რომ მოითხოვოს ხელით სერთიფიკატის გადატვირთვა. გამოტოვებულია `disableCooling: true` სთან კავშირებისთვის (#2997): ეს გამორთვა ასევე გამოტოვებს თითო მოდელის დაბლოკვას, ასე რომ, კავშირი რჩება მარშრუტად (იხ. „თითო კავშირის გაგრილების არჩევა“ ქვემოთ).
- **იგივე მოთხოვნის კომბინირებული მარშრუტიზაცია** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): იგივე მცველი აღნიშნავს კავშირს მეხსიერების `exhaustedConnections` კომპლექტში, კლავიშზე `${provider}:${connectionId}`. ეს გამოტოვებს მხოლოდ დარჩენილ SAME-REQUEST სამიზნეს, რომელიც _ თავად უკვე ატარებს ზუსტად `connectionId`_ საკუთარ სამიზნე ობიექტზე (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` `exhaustedConnections` ძიებამდე) — ჩვეულებრივი მოდელის სიის კომბინაციით, სადაც და-ძმა სამიზნეებს არ გააჩნიათ საკუთარი ჩამაგრებული `connectionId` და ერთი არ არის გადაწყვეტილი მხოლოდ თითო თავდასხმის, `X-OmniRoute-Selected-Connection-Id` პასუხიდან. ამ ჩვეულ შემთხვევისთვის რეალური დაცვა დარჩენილი ფეხისგან, რომელიც ახლახან ამოწურული ანგარიშის ხელახლა გამოიყენებს არის NOT ეს ნაკრები — ეს არის მდგრადობის ფენა ზემოთ (კავშირის `rateLimitedUntil` ახლა მომავალშია) კომბინირებული იმავე მცველთან, რომელიც თრგუნავს `transientRateLimitedProviders` წარუმატებლობისთვის (იხ. „ორსაფეხურიანი დიზაინი“ და კოდის კომენტარი `isAgentrouterConnectionQuotaScope` მარცხნივ `targetExhaustion.ts` ზე zq მარცხნივ. `combo.ts` `allowRateLimitedConnection` -allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) NOT შემოდის პროვაიდერის დარჩენილი ფეხებისთვის, ასე რომ, რწმუნებათა სიგელების შერჩევის `rateLimitedUntil` ფილტრი (`src/sse/services/auth.ts:1238`) ჩვეულებრივ დაცულია და დარჩენილი ფეხი ან ირჩევს განსხვავებულ, ჯერ კიდევ დაშვებულ აგენტურ კავშირს, ან ვერ ახერხებს რწმუნებათა სიგელების არარსებობის გარეშე, უბრალოდ აიძულებს მის განშტოებას —.

### ორსაფეხურიანი დიზაინი: სტატუსის ხელახალი აღწერა, შემდეგ კლასიფიკაცია

სტატუსის ხელახალი აღწერა (`upstreamStatusRestatement.ts`) და პროვაიდერის
კლასიფიკაციის წესები (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) ცალკე რეესტრებშია და ორივე პროვაიდერის იდენტიფიკატორსა და ტექსტურ მარკერებზეა მიბმული, თუმცა ისინი სხვადასხვა ადგილას სრულდება და სხვადასხვა მიზანს ემსახურება: ხელახალი აღწერა HTTP სტატუსს ადრეულ ეტაპზე ცვლის `chatCore.ts`-ში;
კლასიფიკაციის წესები კი ირჩევს სარეზერვო `reason`-ს და დაბლოკვის
`scope`-ს (`model` / `provider` / `connection`) `checkFallbackError()`-ში
(`open-sse/services/accountFallback.ts`).

კლასიფიკაციის წესები სრულ შეცდომის **ტექსტს** ხედავს (რაც საჭიროა ისეთი სხეულის მარკერების შესატყვისად, როგორიცაა `额度不足`) მხოლოდ `providerErrorRules.ts`-ში
`FULL_TEXT_RULE_PROVIDERS` დაშვებულ სიაში მითითებული პროვაიდერებისთვის — ამჟამად მხოლოდ `"agentrouter"`. ყველა სხვა **ჩაშენებული კატალოგის** პროვაიდერისთვის `checkFallbackError` `getProviderErrorRuleMatch`-ს გადასცემს მხოლოდ სტრუქტურირებულ შეცდომას (`{code, type}`), რაც საკმარისია ჰედერზე/სტატუსზე/კოდზე დაფუძნებული წესებისთვის, მაგრამ სხეულის ტექსტურ მარკერებს ვერ ხედავს.
დამხმარე `resolveRuleMatchBody()` ასრულებს ამ არჩევანს: სრული შეცდომის ტექსტი დაშვებულ სიაში მყოფი პროვაიდერებისთვის, ხოლო სტრუქტურირებული შეცდომა — სხვა შემთხვევებში. **ჩაშენებული** პროვაიდერის `FULL_TEXT_RULE_PROVIDERS`-ში დამატება არის კონკრეტული პროვაიდერისთვის გააზრებული ჩართვა — ეს საჭიროა იმისთვის, რომ სიაში არმყოფი ყველა პროვაიდერის ნაგულისხმევი გზა ბაიტ-ბაიტზე უცვლელი დარჩეს.

წესის `scope` (`model` / `provider` / `connection`) `FULL_TEXT_RULE_PROVIDERS`-ისგან დამოუკიდებელი ჩართვის მექანიზმია: `checkFallbackError` მას მხოლოდ `fallbackResult.ruleScope`-ის სახით გამოაჩენს, ხოლო ქვედა დონის მომხმარებლები მას ინფორმაციული იარლიყის გარდა სხვა დანიშნულებით მხოლოდ იმ პროვაიდერებისთვის იყენებენ, რომლებიც იმავე ფაილში `HONORS_RULE_LOCK_SCOPE_PROVIDERS` დაშვებულ სიაშია (შეზღუდვა ხორციელდება `honorsRuleLockScope()`-ის მეშვეობით — დღეს მხოლოდ `"agentrouter"`). იხილეთ ზემოთ „კვოტასთან დაკავშირებული ხელახლა აღწერილი შეცდომები“, რათა გაიგოთ, რას აკეთებს `scope: "connection"` შესატყვისი მას შემდეგ, რაც პროვაიდერი ამ სიაში მოხვდება.

**#11104 — ოპერატორის მიერ გამოცხადებული წესები ორივე დაშვებულ სიას გვერდს უვლის.** ოპერატორს შეუძლია გაშვების დროს გამოაცხადოს თითო პროვაიდერზე მოქმედი წესი `settings.providerErrorRules`-ის მეშვეობით
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`)
ამ ფაილის შეცვლის გარეშე. ოპერატორის წესის `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS`-ზე მიბმა — სიებზე, რომლებიც ჩაშენებული კატალოგის ნაგულისხმევი წესების დასაცავად არის განკუთვნილი — პარამეტრების მექანიზმს ყველა პროვაიდერისთვის, გარდა უკვე ჩამოთვლილი პროვაიდერებისა, უმოქმედოს გახდიდა, რადგან წესის გამოცხადება უკვე წარმოადგენს ოპერატორის მკაფიო ჩართვას. `resolveRuleMatchBody()` და `honorsRuleLockScope()` ორივე პირველ რიგში ამოწმებს `hasOperatorRuleForProvider()`-ს: ოპერატორის წესის მქონე პროვაიდერი იღებს ნედლ შეცდომის ტექსტს და მის მიერ გამოცხადებული `scope` გამოიყენება იმის მიუხედავად, არის თუ არა ის რომელიმე დაშვებულ სიაში.

**ოპერატორის მიერ გამოცხადებული წესები** (`OperatorProviderErrorRule`): თითოეულ წესს აქვს არასავალდებულო `status` და არასავალდებულო `match` (შეცდომის ტექსტში ჩვეულებრივი, რეგისტრისადმი მიუმართავი ქვესტრიქონი, არასოდეს RegExp, ამიტომ ReDoS-ს ვერ გამოიწვევს) და ამ ორიდან მინიმუმ ერთის მითითება სავალდებულოა. როდესაც ორივე მითითებულია, ისინი AND-ით ერთიანდება; გამოტოვებული ველი ნებისმიერ მნიშვნელობას ეთანხმება, ამიტომ `{match: "insufficient_quota"}` ემთხვევა ნებისმიერ სტატუსს, რომელიც ამ კოდს შეიცავს. პირველი შესატყვისი წესი იმარჯვებს. `cooldownMs` იღებს მაქსიმუმ 30 დღეს; სულ დასაშვებია არაუმეტეს 50 წესისა.

**ყველა შემთხვევისთვის მოქმედი ნაგულისხმევი მნიშვნელობები** (`settings.providerErrorDefaults`, ჩასართავი, დაყენებული `setOperatorProviderErrorDefaults`-ის მეშვეობით): `{[provider]: {cooldownMs, scope?, reason?}}`, სადაც `cooldownMs` არის 1 წუთიდან 30 დღემდე. ნაგულისხმევი მნიშვნელობა გამოიყენება მხოლოდ მაშინ, როდესაც არც ოპერატორის წესი და არც ჩაშენებული კატალოგის წესი არ დაემთხვა, და მხოლოდ 402, 403, 408, 429 და 5xx შეცდომებისთვის. მოთხოვნის სტრუქტურის შეცდომები (400, 404, 409, 413, 422) და ცალკე აღებული 401-ები საკუთარ დამუშავებას ინარჩუნებს. თუ `reason` ცალსახად არ არის მითითებული, მიზეზი სტატუსიდან მოდის, ისევე როგორც ამას `classifyError` აკეთებს. ნაგულისხმევი მნიშვნელობის გამოცხადება `hasOperatorRuleForProvider()`-ისთვის ოპერატორის წესად ითვლება, ამიტომ მისი `scope` (ნაგულისხმევად `"connection"`) გათვალისწინებულია. ნაგულისხმევი მნიშვნელობის ეფექტური cooldown არის მისი `cooldownMs`-ისა და პროვაიდერის საკუთარი retry მინიშნების (`Retry-After`, `x-ratelimit-reset` ან body-ში მოცემული reset მინიშნება — იგივე მინიშნება, რომელსაც engine ითვალისწინებს, როდესაც connection-cooldown-ის პარამეტრი "use upstream retry hints" ჩართულია) უფრო ხანგრძლივი მნიშვნელობა, ამიტომ ნაგულისხმევ მნიშვნელობას შეუძლია მოკლე upstream მინიშნების გახანგრძლივება, მაგრამ ის რეალურ reset-ს ვერასდროს შეამცირებს. ცალსახად მითითებული ოპერატორის წესი ინარჩუნებს თავის ზუსტ `cooldownMs`-ს. არცერთი წესი და არცერთი ნაგულისხმევი მნიშვნელობა არ უვლის გვერდს `markAccountUnavailable`-ში connection-cooldown-ის დამცავ პირობებს: მოქმედი, უფრო ხანგრძლივი cooldown არასდროს მცირდება და terminal status არასდროს გადაიწერება. `checkFallbackError`-ში უფრო ადრე გაშვებული ჩაშენებული ტექსტის დეტექტორები (credits exhausted, daily quota, account deactivated) კვლავ პრიორიტეტულია მათთვის განკუთვნილი ფრაზებისთვის.

**ცნობილი ხარვეზი — `providerRuleRegistry` HTTP 400-ისთვის არასდროს მოწმდება.**
`checkFallbackError`-ის `BAD_REQUEST` განშტოება 400 სტატუსს მთლიანად კლასიფიცირებს საკუთარი pattern-მასივების მეშვეობით (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS` და სხვები `accountFallback.ts`-ში) და ბრუნდება მანამდე, სანამ მის ზემოთ მდებარე `configuredRule`/`getProviderErrorRuleMatch` განშტოებას მიაღწევს. ჩაშენებული კატალოგის წესი (ან ოპერატორის წესი) `status: 400`-ით სინტაქსურად ვალიდურია, მაგრამ არასდროს ამოქმედდება. დღეს არცერთი არსებული წესი არ ეხება 400-ს, ამიტომ production-ში არაფერს ცვლის — თუმცა მომავალ 400 წესს ჯერ ამ განშტოების შეცვლა დასჭირდება, რაც წესის დამატებაზე უფრო დიდი ცვლილებაა (ის ყველა პროვაიდერისთვის ხელახლა დააკლასიფიცირებს 400-ს, რომლებიც უკვე pattern-მასივების ქცევას ეყრდნობიან) და ერთი პროვაიდერის წესის დამატების ფარგლებს სცდება.

### ახალი quota-misstating gateway-ის დამატება

1. `statusRestatementRegistry`-ში დაარეგისტრირეთ ერთი წესების მასივი
   (`open-sse/config/upstreamStatusRestatement.ts`). `textMarkers` შეინარჩუნეთ პროვაიდერისთვის სპეციფიკური; არასდროს გამოიყენოთ ხელახლა ზოგადი ინგლისური ფრაზები, რომლებიც `CREDITS_EXHAUSTED_SIGNALS`-თან (`open-sse/services/accountFallback.ts`) კონფლიქტში შედის.
2. სურვილისამებრ დაარეგისტრირეთ კლასიფიკაციის წესები
   `open-sse/config/providerErrorRules.ts`-ში (`providerRuleRegistry`), რათა აირჩიოთ დაბლოკვის სწორი scope (`connection` account-wide quota-სთვის, `model` თითო მოდელზე მოქმედი შეცდომებისთვის). ეს ნაბიჯი production-ში ძალაში შედის მხოლოდ იმ პროვაიდერებისთვის, რომელთა წესებსაც სრული error text სჭირდებათ (body markers): დაამატეთ პროვაიდერის id `FULL_TEXT_RULE_PROVIDERS`-ში იმავე ფაილში — წინააღმდეგ შემთხვევაში `checkFallbackError` წესს მხოლოდ სტრუქტურირებულ `{code, type}` შეცდომას გადასცემს და body-text წესი live traffic-ზე ვერასდროს დაემთხვევა. წესებს, რომლებიც მხოლოდ `status`/`headers`-ზე ემთხვევა (როგორებიცაა Opencode-ის ან Minimax-ის წესები), ეს opt-in არ სჭირდება. ცალკე, თუ წესი აცხადებს `scope: "connection"`-ს და მიზანი არის რეალური connection-wide cooldown პლუს იმავე მოთხოვნის combo skip (და არა მხოლოდ საინფორმაციო იარლიყი), დაამატეთ პროვაიდერის id `HONORS_RULE_LOCK_SCOPE_PROVIDERS`-ში იმავე ფაილში — სწორედ ეს აკონტროლებს `isAgentrouterConnectionQuotaScope()`-ის მსგავს მოხმარებას `markAccountUnavailable()`-ში (`src/sse/services/auth.ts`) და `applyComboTargetExhaustion()`-ში
   (`open-sse/services/combo/targetExhaustion.ts`); ამის გარეშე `scope` კვლავ გაივლის `fallbackResult.ruleScope`-ის გავლით, მაგრამ მასზე არაფერი იმოქმედებს.
3. დაამატეთ unit ტესტები `tests/unit/upstream-status-restatement.test.ts`-ისა
   და `tests/unit/agentrouter-error-rules.test.ts`-ის მიხედვით (მათ შორის
   not-permanent / not-creditsExhausted დამცავი შემოწმებები და — თუ პროვაიდერს allowlist სჭირდება — ტესტი, რომელიც ამტკიცებს, რომ `resolveRuleMatchBody()` სრულ ტექსტს მხოლოდ იმ პროვაიდერისთვის აბრუნებს).

`chatCore.ts`-ში, `classifyError`-ში ან combo-ში ცვლილებები საჭირო არ არის.

#### გამომავალი საკეტი (#10880)

პროვაიდერები `EGRESS_BUCKETED_LOCK_PROVIDERS` ში (ღია კოდის ოჯახი) განიხილება, როგორც IP- bucketed upstream (opencode უფასო ფენა არის IP- bucketed, არა ანგარიში bucketed — იხილეთ #9611): status-429 კლასიფიცირებული `quota_exhausted`** ან** `rate_limit_exceeded` აგრილებს ყველა დაშვებულ ოჯახურ კავშირს, რომლის ბოლო ცნობილი გამოსვლა IP ემთხვევა წარუმატებელ კავშირს, მანამ სანამ როტაცია შეძლებს მათ ცდას — თავიდან აიცილებს N-1 გარანტირებული წარუმატებელი ზარების ზემოთ (იგივე ფორმა, როგორც #10460/#10525). `rate_limit_exceeded` შეგნებულად არის ჩართული: `markAccountUnavailable` გზაზე ღია კოდის სპეციფიკური წესები არასოდეს ემთხვევა ( headers/body არ არის გადაცემული `checkFallbackError` ზე, ღია კოდი არა `FULL_TEXT_RULE_PROVIDERS` ში), ამიტომ 429, რომლის ტექსტი ატარებს გამოწერის კვოტის ტექსტს ("გამოყენების ყოველთვიური ლიმიტი მიღწეულია") კლასიფიცირებულია `quota_exhausted` კვოტით-ტექსტის მიხედვით `accountFallback.ts` მდე (`buildSubscriptionQuotaFallback`) `status_429` წესი ოდესმე მიღწეულია —, ხოლო კვოტა-ტექსტის გარეშე 429 (მარტივი განაკვეთის შეზღუდვა) კლასიფიცირდება `status_429` წესით, როგორც `rate_limit_exceeded` და მაინც აგრილებს IP ოჯახს. დაშვებულ სიაში შემავალი პროვაიდერისთვის IP-ში შეყვანილი სიჩქარის ლიმიტი არის იგივე სიგნალი, როგორც ამოწურული კვოტა. გულწრფელი საზღვრები:

- **საუკეთესო ძალისხმევა** : საკეტი წყვეტს კავშირის ბოლო ცნობილ `egress_ip` ს `proxy_logs` დან (24 საათის ფანჯარა, სინქრონული, ქეშის გარეშე). ცივი ქეში (გამოსვლა IP არასოდეს გამოკვლეულია) ან მწკრივი არ არის → წარუმატებელი კავშირი კვლავ გაცივებულია ფილიალით (ჩაწერილია როგორც დღეს), მხოლოდ და-ძმა არ არის ჩაკეტილი.
- **არასოდეს ტერმინალი** : გაგრილება არის განახლებული კვოტის ფანჯარა (`testStatus: "unavailable"`); მუდმივი მდგომარეობა არასდროს არ არის მიღებული IP დონის სიგნალიდან. `disableCooling` კავშირები მთლიანად გამოტოვებს ფილიალს.
- **საკეტის მარცვლიანობა იცვლება ნებადართული ოჯახისთვის** : ეს არის მასშტაბის ცვლილება და არა მხოლოდ და-ძმის ოპტიმიზაცია. opencode არის `passthroughModels` პროვაიდერი, ამიტომ ამ ფილიალამდე 429 აწარმოებდა თითო MODEL ლოკაუტს; ის ახლა აწარმოებს კავშირის გაგრილების — მათ შორის ოპერატორისთვის, რომელიც აწარმოებს ერთ კავშირს და-ძმის გარეშე. ეს არის გრანულარულობა, რომელსაც opencode წესების ცხრილი უკვე აცხადებს სწორად (`scope: "connection"`, `providerErrorRules.ts`), აქამდე არასოდეს არ არის დაცული, რადგან opencode არ არის `HONORS_RULE_LOCK_SCOPE_PROVIDERS` ში. ფილიალი წერს წარუმატებელი კავშირის გაგრილებას + `backoffLevel` თავად, ასახავს კავშირის ფარგლებს აგენტოუტერის ფილიალს და აბრუნებს — თითო მოდელის ბლოკს და ქვემოთ მოცემულ ზოგად გზას არასოდეს მიუღწევია.
- **კომბინირებული შედის** : აგენტროუტერის ფილიალის მსგავსად, სკოპი განზრახ უგულებელყოფს `persistUnavailableState`/`isCombo` ის დაქვეითებას, კომბინირებული აბონენტი ვრცელდება 429-ზე. თითო მოდელის დაბლოკვა არ არის ამ სფეროს სუსტი ფორმა, ის არასწორი ერთეულია: ის არაფერს ამბობს ამოწურულ IP ზე, ასე რომ, კომბინირებული როტაციის შენარჩუნება გარანტირებულია.
- **და-ძმის უსაფრთხოება** : და-ძმა უკვე ტერმინალში (banned/credits_exhausted) ან უკვე უფრო ხანგრძლივ გაგრილებაშია, არასოდეს გადაიწერება.
- **ექსკლუზიური ნებადართული სია** : `EGRESS_BUCKETED_LOCK_PROVIDERS` გაფართოება მესაკუთრის აშკარა გადაწყვეტილებაა; არ არის ზოგადი გაყვანილობა (ნიმუში #10334/#10419). და-ძმის მოთხოვნა აკავშირებს იმავე დაშვებულ სიას, ვიდრე გაიმეორებს მას, როგორც SQL ლიტერალს, ამიტომ მისი გაფართოება რჩება ერთი ხაზის ცვლილებად.
- **გასვლა IP როტაცია, ორივე მიმართულებით** : საძიებო ფანჯარა (24 სთ) გაცილებით ფართოა, ვიდრე egress-IP ქეში TTL (5 წთ), ამიტომ "ბოლო ცნობილი IP" ისტორიაა და არა მიმდინარე მდგომარეობა. თუ კავშირის პროქსი შემოტრიალდა ფანჯარაში, დაბლოკვა შეიძლება** მის** ჭეშმარიტად გაზიარებული IP (ჩაწერილი IP არის ახალი, ამოუწურავი) — და სიმეტრიულად შეიძლება** მაგარი ძმა, რომელიც მას შემდეგ მოტრიალდა** ამოწურული IP დან. მეორე შემთხვევა ჯდება, რომ ძმას ერთი გაგრილების ფანჯარა; ორივე მიღებულია ისტორიაზე დაფუძნებული ძიების საუკეთესო ძალისხმევის ლიმიტები.
- **ღირებულება** : `proxy_logs` ს ორი შემოსაზღვრული სკანირება (ფანჯარა გაფილტრული `idx_pl_timestamp` საშუალებით), მხოლოდ 429 სიხშირეზე. ახალი ინდექსი არ არის (მიგრაცია 134 YAGNI). იზომება ზომიერი ზომის რეალური ტრაფიკის DB ასლზე; მაღალი გამტარუნარიანობის ინსტანცია შეიცავს პროპორციულად მეტ რიგს იმავე ფანჯარაში.

---

## გამძლეობის სხვა ფუნქციები

- **22 მარშრუტიზაციის სტრატეგია** (priority, weighted, round-robin, context-relay, fill-first, p2c, random, least-used, cost-optimized, reset-aware, reset-window, expiry-first, headroom, quota-weighted, strict-random, auto, lkgp, context-optimized, cache-optimized, fusion, pipeline, jev) — იხილეთ [AUTO-COMBO.md](../routing/AUTO-COMBO.md).
- **Reset-aware მარშრუტიზაცია** (v3.8.0) — კავშირებს პრიორიტეტს ანიჭებს კვოტის განულების დროის მიხედვით.
- **ფონურ რეჟიმზე დაქვეითება** — Responses API-ის `background: true` გაფრთხილებით სინქრონულ რეჟიმზე გადადის.
- **ინსტრუმენტების დინამიკური ლიმიტის აღმოჩენა** — ინსტრუმენტების რაოდენობის ლიმიტის მიღწევისას პროვაიდერებზე მოთხოვნების სიხშირეს ამცირებს.
- **გადაუდებელი სარეზერვო** — აკონტროლებს `OMNIROUTE_EMERGENCY_FALLBACK`; ოპერატორებს შეუძლიათ მისი გადატვირთვა Feature Flags გვერდიდან გადატვირთვის გარეშე. კომბინირებული სამიზნეები და ავტომატიზირებული ზონდები (დაფის ანგარიშის ტესტი, კომბინირებული ცოცხალი ტესტი, შეფასებები) არასოდეს მიიღება, ასე რომ, ტესტი აცნობებს შემოწმებული ანგარიშის საკუთარ შეცდომას.

---

## როცა თავად OmniRoute მიუწვდომელია

პროვაიდერის ამომრთველი, კავშირის გაგრილება და მოდელის ჩაკეტვა ყველა გადის კარიბჭის შიგნით. თუ კლიენტი ვერ აღწევს კარიბჭეს, ის იღებს კავშირის შეცდომას. OmniRoute არ შეუძლია ამ წარუმატებლობის ჩაჭრა. კლიენტი წყვეტს ხელახლა სცადოს თუ არა და რა შეტყობინება აჩვენოს.

OmniRoute სწრაფად იშლება და კლიენტის მხრიდან ავტომატური სარეზერვო დაბრუნება არ ხდება. მოთხოვნის პირდაპირ პროვაიდერთან გაგზავნა, სანამ კარიბჭე არ არის, გამოტოვებს ბიუჯეტებს, საკვანძო დებულებებს, დამცავ რელსებს და მოთხოვნის ჟურნალებს და გადაიხდის მომხმარებლის საკუთარი პროვაიდერის ანგარიშს შეტყობინების გარეშე. იმისათვის, რომ გამოიყენოთ კლიენტი OmniRoute გარეშე, შეცვალეთ იგი პირდაპირ:

- `omniroute config disconnect claude` (ან `codex`) მიუთითებს კლიენტს უკან საკუთარ პროვაიდერთან. ის მუშაობს შეჩერებული კარიბჭით: ის არედაქტირებს მხოლოდ კლიენტის კონფიგურაციის ფაილს და ხელახლა იყენებს სარეზერვო ასლებს `<DATA_DIR>/backups/<tool>/` ში.
- `omniroute config reconnect claude` (ან `codex`) მიუთითებს კლიენტს უკან OmniRoute ზე, როდესაც ის დაკავშირებული იყო შენახული პარამეტრებით.

- `GET /api/health` ამოწმებს სიცოცხლისუნარიანობას ავთენტიფიკაციის გარეშე.
- `GET /api/health/ping` ამოწმებს მზადყოფნას, მათ შორის, პასუხობს თუ არა მონაცემთა ბაზა.
- `GET /api/monitoring/health` ავთენტიფიცირებულ აბონენტებს ჯანმრთელობის მდგომარეობის უფრო ღრმა მიმოხილვას აძლევს.
- `omniroute launch <tool>` ამოწმებს `/api/monitoring/health` კლიენტის დაწყებამდე. მას შეუძლია ავტომატურად დაიწყოს ადგილობრივი კარიბჭე. `--no-start` ით მიუწვდომელი კარიბჭე იწვევს `GatewayUnreachable` და გასვლის კოდს `69`.

კლიენტის OmniRoute დან გათიშვის მიზნით, მიჰყევით [კლიენტის კონფიგურაციის დაბრუნებას](../guides/UNINSTALL.md#revert-client-configuration).

---

## გამართვა

- შეწონილი კომბინაცია აბრუნებს `503 all_targets_cooling_down`-ს (`Retry-After` დაყენებულია, `diagnostics.excluded` კი ჩამოთვლის ყველა სამიზნეს `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable` სტატუსით) → პული კონფიგურირებული და დაკავშირებულია, უბრალოდ ყველა სამიზნე მდგრადობის ტაიმერის გამოა გამორიცხული; გაფრთხილება `[COMBO] Weighted selection: every target excluded before dispatch — …` მიუთითებს მიზეზებსა და დარჩენილ წამებს. იმავე კომბინაციიდან მიღებული `404 no_executable_targets` ნიშნავს, რომ მდგრადობის ტაიმერი არ ყოფილა ჩართული (გასაშვები არაფერია, ან ყველა ანგარიშმა ხელმისაწვდომობის შემოწმება ვერ გაიარა). აგებულია `open-sse/services/combo/pinRecovery.ts`-ში, `targetResolution.ts`-ში შეგროვებული გამორიცხვების საფუძველზე.
- პროვაიდერის ყველა გასაღები გამოტოვებულია → შეამოწმეთ როგორც circuit breaker-ის მდგომარეობა, ისე თითოეული კავშირის `rateLimitedUntil`/`testStatus`.
- პროვაიდერი განულების ფანჯრის შემდეგ სამუდამოდ გამორიცხულია → კოდი `getStatus()`/`canExecute()`-ის ნაცვლად პირდაპირ `state`-ს კითხულობს.
- ერთი გასაღები ვერ მუშაობს, დანარჩენებმა კი უნდა იმუშაონ → circuit breaker-ის ნაცვლად უპირატესობა მიანიჭეთ კავშირის გაგრილების პერიოდს.
- მხოლოდ ერთი მოდელი ვერ მუშაობს → კავშირის გაგრილების პერიოდის ნაცვლად უპირატესობა მიანიჭეთ მოდელის ბლოკირებას.
- მდგომარეობა ავტომატურად უნდა აღდგეს, მაგრამ არ აღდგა → შეამოწმეთ მომავლის დროის ნიშნული და წაკითხვის გზა, რომელიც ვადაგასულ მდგომარეობას აახლებს. მუდმივი სტატუსები ხელით ცვლილებას საჭიროებს.

---

## მოდელის მიუწვდომლობა დადასტურებულია

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` ნაგულისხმევად გამორთულია და მისი ჩართვა შესაძლებელია გადატვირთვის გარეშე. ის ეხება მუდმივ, ერთ ღილაკზე OpenAI კავშირებს და თავსებადი კავშირებს შემოწმებადი ჩეთის დასრულებების ან პასუხების საბოლოო წერტილით. გამოკვეთილმა HTTP 404-მა უნდა განსაზღვროს ზუსტი მოდელი, რომელიც გაგზავნილია ზემოთ. ორი დამოუკიდებელი მოთხოვნა 24 საათის განმავლობაში ადასტურებს ამ კავშირის, გადახედვის, საბოლოო წერტილისა და მოდელის არარსებობას. დადასტურება იწურება მეორე დაკვირვებიდან 30 დღის შემდეგ. იმავე მასშტაბისთვის მიღებული წარმატებული პასუხი ასუფთავებს მას და ავტორიზაციის ან საბოლოო წერტილის ცვლილებები განახლებულ კავშირს ახალ გადახედვას აძლევს. ზონდებს ჯერ კიდევ შეუძლიათ მოდელის შემოწმება და მათი წარუმატებლობა არ უწყობს ხელს დადასტურებას.

მარშრუტიზაცია გამოტოვებს დადასტურებულ სამიზნეებს და მაინც შეუძლია სხვა კავშირის ან კომბინირებული სამიზნის არჩევა. თუ დადასტურებული არყოფნის გამო არცერთი სამიზნე არ რჩება უფლებამოსილი, პირდაპირი ჩატი აბრუნებს `404 model_not_found`. ვადა არასოდეს აწვდის კლიენტის წინაშე `Retry-After`. კატალოგის ხილვადობა და ჩვეულებრივი გაგრილება ცალკე იმართება.

<a id="runtime-state--agent-quick-reference"></a>

## Runtime State — აგენტის სწრაფი მითითება

> გადატანილია სიტყვასიტყვით `AGENTS.md` → „Resilience Runtime State“-დან (PR #12743), ასე რომ აგენტის სახელმძღვანელო დარჩეს 40 ათასი კონტექსტური ბიუჯეტის ქვეშ. ეს არის შედედებული, აგენტისკენ მიმართული სექციების ზემოთ; დანომრილი სექციები რჩება სრულ მითითებად.

OmniRoute აქვს სამი დაკავშირებული, მაგრამ განსხვავებული დროებითი უკმარისობის მექანიზმი. შეინახეთ მათი ფარგლები ცალკე მარშრუტიზაციის ქცევის გამართვისას. იხილეთ [3-ფენიანი გამძლეობის დიაგრამა](../diagrams/exported/resilience-3layers.svg) (წყარო: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) ერთი შეხედვით რუქისთვის.

### პროვაიდერის ამომრთველი

**ფარგლები** : მთელი პროვაიდერი, მაგ. `glm`, `openai`, `anthropic`.

**მიზანი** : შეწყვიტეთ ტრაფიკის გაგზავნა პროვაიდერთან, რომელიც განმეორებით წარუმატებელია upstream/service დონეზე, ამიტომ ერთი არაჯანსაღი პროვაიდერი არ ანელებს ყველა მოთხოვნას.

**განხორციელება** :

- ძირითადი კლასი: `src/shared/utils/circuitBreaker.ts`
- ჩატის gate/execution გაყვანილობა: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- გაშვების სტატუსი API: `src/app/api/monitoring/health/route.ts`
- საერთო შეფუთვები: `open-sse/services/accountFallback.ts`
- მდგრადი მდგომარეობის ცხრილი: `domain_circuit_breakers`

**შტატები** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: ნორმალური მოძრაობა დასაშვებია.
- `DEGRADED`: ადრეული გაფრთხილების ზოლმა — წარუმატებლობამ გადალახა დეგრადაციის ზღურბლი, მაგრამ ჯერ არ არის ამომრთველი ზღვარი; მოძრაობა კვლავ მიედინება, დაფები აჩვენებს გაფრთხილებას. მოქმედი კავშირის ტესტი ან მშვიდი ფანჯარა ახალი შეფერხების გარეშე აბრუნებს მას `CLOSED` ზე (`docs/architecture/RESILIENCE_GUIDE.md` აქვს ფანჯარა).
- `OPEN`: პროვაიდერი დროებით დაბლოკილია; აბონენტები იღებენ პროვაიდერის ღია პასუხს ან კომბინირებული მარშრუტიზაციის გამოტოვებას სხვა სამიზნეზე.
- `HALF_OPEN`: გადატვირთვის დრო გავიდა; დაუშვით გამოძიების მოთხოვნა. წარმატება ხურავს ამომრთველს, წარუმატებლობა ისევ ხსნის მას.

**ნაგულისხმევი** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, მოხმარებული via `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` in `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` in `src/sse/handlers/chatHelpers.ts`). მთლიანი პროვაიდერის ამომრთველი მუშაობს `circuitBreakerThreshold` / `circuitBreakerReset` ზე:

| პროფილი      | ქვეითდება ზე | იხსნება (`circuitBreakerThreshold`) | გადატვირთვა (`circuitBreakerReset`) |
| ------------ | -----------: | ----------------------------------: | ----------------------------------: |
| OAuth        |          `5` |                                 `8` |                               `60s` |
| API გასაღები |          `7` |                                `12` |                               `30s` |

`local` პროფილი (`2` წარუმატებლობა / `15s`) ასევე არსებობს `PROVIDER_PROFILES` ში, მაგრამ ის არ არის ჩართული ამომრთველში: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) იღებს მხოლოდ `oauth` ან `apikey` და `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) აბრუნებს ამ ორიდან ერთს (არარეგისტრირებული პროვაიდერები იღებენ `apikey`).

`PROVIDER_PROFILES` ასევე განსაზღვრავს `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) და `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, სადაც ლოკალური მნიშვნელობები ინერტულია იმავე მიზეზით, როგორც ზემოთ: ეს აძლიერებს** გლობალური პროვაიდერის გაგრილების ფანჯრის კარიბჭე** (`PROVIDER_COOLDOWN_ENABLED`, ნაგულისხმევი გამორთულია) — პროვაიდერის დონის ჩანაწერი `open-sse/services/providerCooldownTracker.ts` ში მხოლოდ გაგრილებად ითვლება `providerFailureThreshold` ჩავარდნის შემდეგ `providerFailureWindowMs` ში და შემდეგ გაცივდება `providerCooldownMs` სთვის. ისინი არიან NOT ცოცხალი ამომრთველის ზღურბლები — არ აწყობენ მათ ამომრთველის ქცევის მოლოდინში. ყველა ნაგულისხმევი გადალახვა შესაძლებელია `OMNIROUTE_PROVIDER_BREAKER_*` და `OMNIROUTE_CIRCUIT_BREAKER_*` env vars-ის მეშვეობით; გაშვების დროის ზუსტი მითითების ცხრილი ცხოვრობს `docs/architecture/RESILIENCE_GUIDE.md` ში.

მხოლოდ პროვაიდერის დონის წარუმატებლობის სტატუსებმა უნდა გამორთოთ პროვაიდერის ამომრთველი:

```ts
(408, 500, 502, 503, 504);
```

არ გამორთოთ მთლიანი პროვაიდერის ამომრთველი ჩვეულებრივი account/key/model შეცდომებისთვის, როგორიცაა `401`, `403` ან `429` შემთხვევები. ისინი, როგორც წესი, მიეკუთვნება კავშირის გაგრილებას ან მოდელის ჩაკეტვას. ზოგადი API გასაღების პროვაიდერი `403` უნდა იყოს აღდგენილი, თუ ის არ არის კლასიფიცირებული, როგორც ტერმინალის provider/account შეცდომა.

ამომრთველი იყენებს ზარმაცი აღდგენას და არა ფონის ტაიმერს. როდესაც `OPEN` იწურება, წაკითხვები, როგორიცაა `getStatus()`, `canExecute()` და `getRetryAfterMs()` განაახლებს შტატს `HALF_OPEN`, ასე რომ, დაფები და კომბინირებული კანდიდატების შემქმნელები სამუდამოდ არ გამორიცხავენ ვადაგასული პროვაიდერს.

### კავშირის გაგრილება

**ფარგლები** : ერთი პროვაიდერი connection/account/key.

**მიზანი** : დროებით გამოტოვეთ ერთი ცუდი key/account ხოლო იმავე პროვაიდერს ნებას რთავთ სხვა კავშირებს, გააგრძელონ მოთხოვნების მომსახურება.

**განხორციელება** :

- Write/update გზა: `src/sse/services/auth.ts::markAccountUnavailable()`
- ანგარიში selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- გაგრილების გაანგარიშება: `open-sse/services/accountFallback.ts::checkFallbackError()`
- პარამეტრები: `src/lib/resilience/settings.ts`

პროვაიდერის კავშირების მნიშვნელოვანი ველები:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

ანგარიშის არჩევისას კავშირი გამოტოვებულია, ხოლო:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Cooldowns ასევე ზარმაცი: როდესაც `rateLimitedUntil` წარსულშია, კავშირი ხელახლა ხდება უფლებამოსილი. წარმატებული გამოყენებისას `clearAccountError()` ასუფთავებს `testStatus`, `rateLimitedUntil`, შეცდომის ველებს და `backoffLevel`.

ნაგულისხმევი კავშირის გაგრილების ქცევა:

- OAuth ბაზის გაგრილება: `5s`.
- API კლავიშის ბაზის გაგრილება: `3s`.
- API-გასაღები `429` უპირატესობას ანიჭებს ხელახლა ცდის მინიშნებებს (`Retry-After`, სათაურების გადაყენება ან გაანალიზებადი გადატვირთვის ტექსტი), როცა ეს ხელმისაწვდომია.
- განმეორებითი აღდგენის წარუმატებლობა იყენებს ექსპონენციალურ უკან დახევას:

```ts
baseCooldownMs * 2 ** failureIndex;
```

ჭექა-ქუხილის საწინააღმდეგო ნახირის დამცავი ხელს უშლის ერთსა და იმავე კავშირზე ერთდროულ წარუმატებლობებს გაგრილების განმეორებით გახანგრძლივებისგან ან `backoffLevel` ორმაგ ზრდაში.

ტერმინალური მდგომარეობები არ არის გაგრილება. `banned`, `expired` (რომელიც ხდება ტერმინალი მხოლოდ N შემოსაზღვრული განმეორებითი ცდების შემდეგ `EXPIRED_RETRY_MAX`) და `credits_exhausted` მიზნად ისახავს დარჩეს მიუწვდომელი, სანამ credentials/settings არ შეიცვლება ან ოპერატორი არ გადააყენებს მათ. არ გადაწეროთ ტერმინალის მდგომარეობები გარდამავალი გაგრილების მდგომარეობით.

### მოდელის დაბლოკვა

**ფარგლები** : პროვაიდერი + კავშირი + მოდელი.

**მიზანი** : მოერიდეთ მთლიანი კავშირის გამორთვას, როდესაც მხოლოდ ერთი მოდელი მიუწვდომელია ან კვოტით შეზღუდულია ამ კავშირისთვის.

მაგალითები:

- თითო მოდელის კვოტის პროვაიდერები აბრუნებენ `429`.
- ადგილობრივი პროვაიდერები აბრუნებენ `404` ერთი დაკარგული მოდელისთვის.
- პროვაიდერის სპეციფიკური mode/model ნებართვის წარუმატებლობა, როგორიცაა შერჩეული Grok რეჟიმები.

მოდელის დაბლოკვა ცხოვრობს `open-sse/services/accountFallback.ts` ში და საშუალებას აძლევს იმავე კავშირს გააგრძელოს სხვა მოდელების მომსახურება.

### გამართვის სახელმძღვანელო

- თუ პროვაიდერის ყველა გასაღები გამოტოვებულია, შეამოწმეთ როგორც პროვაიდერის ამომრთველის მდგომარეობა, ასევე თითოეული კავშირის `rateLimitedUntil`/`testStatus`.
- თუ გადატვირთვის ფანჯრის შემდეგ პროვაიდერი მუდმივად გამორიცხულია, შეამოწმეთ, კითხულობს თუ არა კოდი დაუმუშავებელ `state` ნაცვლად `getStatus()`/`canExecute()` გამოყენებისა.
- თუ ერთი პროვაიდერის გასაღები ვერ მუშაობს, მაგრამ სხვებმა უნდა იმუშაონ, უპირატესობა მიანიჭეთ კავშირის გაგრილებას პროვაიდერის ამომრთველზე.
- თუ მხოლოდ ერთი მოდელი ვერ ხერხდება, უპირატესობა მიანიჭეთ მოდელის დაბლოკვას, ვიდრე კავშირის გაგრილებას.
- თუ მდგომარეობა უნდა აღდგეს, მას უნდა ჰქონდეს მომავალი timestamp/reset დროის ამოწურვა და წაკითხვის გზა, რომელიც განაახლებს ვადაგასულ მდგომარეობას. მუდმივი სტატუსები მოითხოვს ხელით რწმუნებათა სიგელების ან კონფიგურაციის შეცვლას.

---

## TLS-ის ანაბეჭდები და ფარულობა

პროვაიდერზე სპეციფიკური ფარულობა (JA3/JA4, CCH, ობფუსკაცია) ცალკეა დოკუმენტირებული — იხილეთ `docs/security/STEALTH_GUIDE.md` (git; `/docs`-ში არ კომპილირდება).

---

## მდგრადობის ტესტირება (ფაზა 8 · ბლოკი C)

მდგრადობის ლოგიკის ერთეული ტესტების გარდა, სამი ტესტი ამოწმებს runtime-ს რეალური დატვირთვისა და უარსათქმელობის პირობებში (ყველა ინტეგრაციული/ღამის — არც ერთი არ ბლოკავს PR-ებს):

| ტესტი       | რას აკეთებს                                                                                                                                                                             | გაშვება                                |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| Chaos       | ყალბი upstream კვანძი რეალურ დაგვიანებას/reset-ს/timeout-ს/503-ს შეაქვს; ამოწმებს, რომ circuit breaker იღება/აღდგება და `checkFallbackError` 503-ს აღსადგენ fallback-ად აკლასიფიცირებს. | `RUN_CHAOS_INT=1 npm run test:chaos`   |
| Heap-growth | ~500 ნაკადი თითო `createSSEStream`-ზე `--expose-gc`-ით; ვარდება, თუ heap ზღვარს გასცდება (OOM-დაცვა #3069).                                                                             | `npm run test:heap`                    |
| k6 soak     | ხანგრძლივი დატვირთვა `/api/monitoring/health`-ზე; p95/შეცდომების ზღვარები.                                                                                                              | `k6 run tests/load/k6-soak.js` (ღამის) |

ორკესტრირებულია `.github/workflows/nightly-resilience.yml`-ით (cron + dispatch). ნაგულისხმევ `test:integration`-ში chaos და heap თავისით გამოიტოვება (`RUN_CHAOS_INT`/`--expose-gc`-ის გარეშე).

---

## ასევე იხილეთ

- [არქიტექტურის გზამკვლევი](./ARCHITECTURE.md) — სისტემის არქიტექტურა და შინაგანი მოწყობილობა
- [მომხმარებლის გზამკვლევი](../guides/USER_GUIDE.md) — პროვაიდერები, კომბოები, CLI-ინტეგრაცია
- [Auto-Combo-ძრავა](../routing/AUTO-COMBO.md) — 16-ფაქტორიანი შეფასება, რეჟიმების პაკეტები
