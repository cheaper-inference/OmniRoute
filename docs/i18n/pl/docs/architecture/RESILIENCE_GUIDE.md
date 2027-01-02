# Resilience Guide (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute ma trzy różne, ale powiązane mechanizmy odporności. Każde z nich ma inny zakres i cel. Trzymaj je oddzielnie podczas debugowania zachowania routingu.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> źródło: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Pierwszeństwo środowiska i pulpitu nawigacyjnego dla przełączników odporności.** Przełączniki odporności opt-in wysyłane ze środowiska — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — dostarczają tylko _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Wartość logiczna pozostała w `resilienceSettings` (Dashboard →** Ustawienia → Odporność** / `PATCH /api/resilience`, przechowywany w `key_value`) wygrywa z wartością env: normalizacja (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) utrzymuje przechowywaną wartość logiczną, gdy taka istnieje. Ustawienie takiego env var na `true` we wdrożeniu, w którym pulpit nawigacyjny został już zapisany, `false` dlatego nic nie zmienia — przełącz przełącznik** Ustawienia → Odporność** (lub wyczyść zapisane pole).

## 1. Wyłącznik automatyczny dostawcy

**Zakres:** cały dostawca (np. `glm`, `openai`, `anthropic`).

**Zamiar:** przestań wysyłać ruch do dostawcy, który wielokrotnie zawodzi na poziomie upstream/service.

**Realizacja:**

- Klasa podstawowa: `src/shared/utils/circuitBreaker.ts`
- Okablowanie: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Stan API: `GET /api/monitoring/health`
- Zresetuj API: `POST /api/resilience/reset`
- Owijki: `open-sse/services/accountFallback.ts`
- stół DB : `domain_circuit_breakers`

**Stany:**

- `CLOSED` — dozwolony normalny ruch
- ruch `DEGRADED` — jest nadal dozwolony, ale śledzone są zwiększone awarie dostawców; powraca do `CLOSED` po wystarczającej liczbie sukcesów, po prawidłowym teście połączenia lub po najdłuższym wstrzymaniu `OPEN` dla ostatniego rodzaju niepowodzenia (jego wartość `cooldownByKind`, w przeciwnym razie `resetTimeout`, × `maxBackoffMultiplier`, co najmniej jeden czas odnowienia) bez nowej awarii
- `OPEN` dostawca — tymczasowo zablokowany; Routing kombinowany pomija to
- `HALF_OPEN` — upłynął limit czasu resetowania; żądanie sondy dozwolone

**Konfigurowalne ustawienia domyślne (`open-sse/config/constants.ts`, widoczne w panelu kontrolnym → Ustawienia → Resilience):**

| Klasa     | Zdegradowany o godz | Otwarte o godz | Zresetuj limit czasu |
| --------- | ------------------- | -------------- | -------------------- |
| OAuth     | 5 niepowodzeń       | 8 niepowodzeń  | lata 60              |
| Klucz API | 7 niepowodzeń       | 12 niepowodzeń | lata 30              |

`degradationThreshold` kontroluje, kiedy dostawca wchodzi `DEGRADED`; `failureThreshold` kontroluje, kiedy się otwiera i jest pomijany. `PROVIDER_PROFILES.local` (2 awarie / 15 s) jest zdefiniowane w `open-sse/config/constants.ts` but** jeszcze nie podłączony** : `getProviderCategory()` zwraca tylko `oauth` lub `apikey`, więc lokalni dostawcy używają profilu OAuth lub klucza API.

**Kody podróży:** tylko statusy na poziomie dostawcy `[408, 500, 502, 503, 504]`. Wykonaj NOT trip w przypadku błędów na poziomie konta (większość 401/403/429 — dotyczy odnowienia lub blokady).

**Leniwe odzyskiwanie:** kiedy `OPEN` wygaśnie, `getStatus()`, `canExecute()`, `getRetryAfterMs()` odśwież stan do `HALF_OPEN`. Te same odczyty (i następna awaria) powodują rozkład nieaktualnego `DEGRADED` z powrotem do `CLOSED`. Nie potrzeba timera w tle.

---

### Wyraź zgodę na globalny czas odnowienia dostawcy (brama okienna)

czwarty,** wyrazić zgodę** warstwa (`PROVIDER_COOLDOWN_ENABLED`, domyślnie** wyłączony** ) przechowuje w `open-sse/services/providerCooldownTracker.ts` pamięć krzyżową żądań nieudanych dostawców, sprawdzaną przy rozstrzyganiu celu kombinacji, więc kolejne żądania kombinacji przestają ponownie odwiedzać dostawcę, który właśnie się nie powiódł. Wpisy na poziomie dostawcy honorują bramę okna `PROVIDER_PROFILES` :

| Profil    | wycieczki po (`providerFailureThreshold`) | wewnątrz (`providerFailureWindowMs`) | chłodzi dla (`providerCooldownMs`) |
| --------- | ----------------------------------------: | -----------------------------------: | ---------------------------------: |
| OAuth     |                                      `10` |                              `15min` |                             `5min` |
| klucz API |                                      `15` |                              `30min` |                            `10min` |

Poniżej progu znajduje się dostawca** nie** rozważane chłodzenie; sukces czyści okno. Zamiast tego wpisy na poziomie połączenia (`provider:connectionId`) utrzymują wykładnicze wycofywanie `minRetryCooldownMs → maxRetryCooldownMs`. Zastępuje: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Strażnik regresji: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Czas odnowienia połączenia

**Zakres:** pojedynczy dostawca connection/account/key.

**Zamiar:** pomiń jeden zły klucz, podczas gdy inne połączenia tego samego dostawcy będą nadal działać.

**Realizacja:**

- Znak niedostępny: `src/sse/services/auth.ts::markAccountUnavailable()`
- Wybór: `getProviderCredentials*` w tym samym pliku
- Obliczenie czasu odnowienia: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Ustawienia: `src/lib/resilience/settings.ts`

**Pola na połączenie:**

- `rateLimitedUntil` — znacznik czasu do upłynięcia czasu odnowienia
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — wykładniczy licznik backoffów

**Domyślne czasy odnowienia:**

- podstawa OAuth : 5s
- Baza kluczy API: 3s
- Klucz API 429: preferuje tekst resetowania `Retry-After` /reset headers/parseable
- Wycofanie: `baseCooldownMs * 2 ** failureIndex`

**Opóźnienie ponownej próby dla każdego dostawcy.** Na stronie szczegółów dostawcy znajduje się plik** Opóźnienie ponownej próby** wybierz (Auto, 15 s do 1 godz.). Oszczędza `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, do `PATCH /api/resilience`). Gdy błąd ograniczenia szybkości nie zawiera wskazówki dotyczącej ponownej próby w górę, ta wartość zastępuje skalowane wycofywanie dla dostawcy i resetuje `backoffLevel` do 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Pierwszeństwo błędu o ograniczonej szybkości, najpierw najwyższe: wskazówka dotycząca ponownej próby w górę strumienia, następnie `providerSpecificData.rotationOverrides.rateLimitResetSeconds` dla każdego połączenia, następnie opóźnienie ponownej próby dla każdego dostawcy, następnie env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, a następnie skalowane wycofywanie. Auto usuwa pole. Wpływa tylko na przyczynę ograniczenia szybkości, nigdy na stany końcowe.

**Wewnętrzny pułap `Retry-After` na dostawcę.** Opcjonalny `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (liczba całkowita, 1–2592000, `PATCH /api/resilience`, domyślnie pusta) ogranicza wewnętrzne oczekiwanie NEW, które pochodzi z nadrzędnego nagłówka `Retry-After` : czas odnowienia connection/model w `checkFallbackError()`, wewnętrzny czas oczekiwania odczytywany przez ścieżki błędów przesyłanych strumieniowo i niestrumieniowo (`internalRetryAfterMs`), pauza stanu klucza i czas odnowienia rotacji Codex. Rozkłada się to na efektywny profil jako `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Zasady:

- Ograniczone są tylko oczekiwania utworzone po zapisaniu ustawienia; zapisane już czasy odnowienia wygasają w pierwotnym czasie.
- Przy ustawieniu sufitu `Retry-After` jest odczytywane ściśle: całe sekundy dodatnie lub przyszła data HTTP. `60junk`, `-1`, `0`, `1.5` i daty wygaśnięcia są odrzucane, a prawidłowe `X-RateLimit-Reset` nadal obowiązuje z pierwotnym czasem trwania (nigdy nie jest ograniczone).
- Jasno określone czasy odnowienia reguł, ścieżki przydziałów dziennych (TPD), tygodniowych i sesyjnych, wskazówki dotyczące treści/`RetryInfo` i przekształcenie syntetycznej bramy zachowują własne terminy.
- `Retry-After` odsyłana do klientów nie jest ograniczona przez to ustawienie, z wartością lub bez, zarówno w przypadku błędów przesyłania strumieniowego, jak i innych: pozostaje taka, jak została wysłana z góry, z zastrzeżeniem tylko `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Dostawca bez wartości zachowuje dokładnie poprzednie zachowanie. Nie ma flagi funkcji.

**Straż stadna przeciw piorunom:** zapobiega jednoczesnym awariom spowodowanym nadmiernym wydłużeniem czasu odnowienia lub podwójnym zwiększeniem `backoffLevel`.

**Numery 429 z limitem współbieżności nie wspinają się po drabinie wycofywania.** `429` którego treść zgłasza limit współbieżności („zbyt wiele jednoczesnych żądań”, „limit współbieżności”, „limit żądań równoległych”, GLM `并发数过高`) oznacza, że konto jest w dobrym stanie, ale jest zajęte. `checkFallbackError()` zwraca powód `concurrency_limited`: przejście awaryjne do następnego połączenia, ochłodź to, aby uzyskać stałą `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) lub wskazówkę dotyczącą ponownej próby w górę, pozostaw `backoffLevel` bez zmian i ustaw `skipProviderBreaker`. Wyraźna treść kwot nadal wygrywa, zatem treść, która również pasuje do wzorca kwot, pozostaje werdyktem dotyczącym kwot. Wykrywanie: `looksLikeConcurrencyLimit()` w `src/shared/utils/classify429.ts`; werdykt: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` ( `FailureKind` wyłącznika) pozostaje niezmieniony i nadal odczytuje `rate_limit` dla tych ciał.

**Stragany z treściami strumieniowymi nie chłodzą konta.** Kiedy moduł nadzorujący przeciągnięcie zawartości (`open-sse/utils/streamHandler.ts`) rezygnuje ze strumienia, który nie wysłał na czas żadnych danych wyjściowych modelu, `markAccountUnavailable()` rejestruje błąd połączenia, ale nie ustawia czasu oczekiwania: przeciągnięcie należy do tego żądania, najczęściej jest to długi obrót rozumowania bez jeszcze żadnych wyników. Operatorzy mogą ponownie włączyć się za pomocą `resilienceSettings.streamStallCooldown.enabled` (domyślnie `false`).

**Sygnał opóźnienia zgody na wybór konta `p2c`.** Każda wysłana próba rejestruje czas do pierwszego bajtu i wynik na połączenie (i na model połączenia + ) w przewijanym oknie w pamięci: ostatnie 20 próbek w ciągu 15 minut (`open-sse/services/connectionLatencyTracker.ts`, zapisane z `safeLogEvents()` w `src/sse/handlers/chatHelpers.ts`). Kiedy `resilienceSettings.p2cLatency.weight` jest powyżej `0` (zakres 0-20, domyślnie `0` = wyłączone), `compareP2CConnections()` w `src/sse/services/auth.ts` dodaje punkty `weight` każdemu kandydatowi z pary. Połowa tego wynika z opóźnienia jako stosunku do szybszego kandydata (dwa razy wolniejsza jest pełna połowa), a połowa z kroczącego współczynnika błędów. Termin ten ma zastosowanie tylko wtedy, gdy obaj kandydaci mają co najmniej 3 próbki, więc nowe konta nie są karane, a jego pułap pozostaje poniżej kar za zablokowanie i wyczerpanie kwoty. Zasada ta oznacza, że powolne konto wygrywa remisy z kontem, które nigdy nie zostało wypróbowane, więc konto niewypróbowane nigdy nie otrzyma pierwszych próbek. `p2cLatency.oneSidedFloorMs` (zakres 0-600000, domyślnie `0` = wyłączone) wybiera porównanie jednostronne: gdy tylko jeden kandydat ma 3 próbki, pobiera karę za opóźnienie, jeśli jego średnie TTFB znajduje się nad podłogą, mierzone w stosunku do podłogi (dwa razy podłoga zajmuje pełną połowę) plus połowa współczynnika błędów. Nieprzetestowany kandydat nigdy nie jest karany. Nie dodaje żadnego własnego obwodu: uszkodzone konta są nadal obsługiwane przez warstwy odnowienia, blokady i wyłącznika. Ustaw go za pomocą `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` lub `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }`, aby dodać jednostronną podłogę.

**Ramy rozumowania wznawiają budżet związany z przeciągnięciem treści.** Model rozumujący może myśleć przez kilka minut przed pierwszym widocznym znacznikiem: Claude przesyła strumieniowo ramki `thinking_delta`, których tekst myślący może być pusty, a Responses API przesyła strumieniowo jeden element rozumowania po drugim. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) rozpoznaje te ramki i watchdog ponownie uruchamia swój budżet na każdej z nich, zamiast anulować turę. Nadal nie są to dane wyjściowe modelu, więc tura kończąca się jedynie rozumowaniem jest nadal zgłaszana jako pusta, a tura, która zatrzymuje rozumowanie i wysyła tylko uderzenia serca, nadal uruchamia watchdog.

Binarne ramki `reasoningContentEvent` Kiro z niepustą sygnaturą zachowują tę aktywność rozumowania poprzez executor jako pustą deltę `reasoning_content`. Podpis nie jest przekazywany. Metadane, niekompletne ramki i puste podpisy nie powodują ponownego uruchomienia budżetu treści; niezależny limit czasu aktywnego strumienia i anulowanie klienta nadal obowiązują (`open-sse/executors/kiro/reasoning.ts`).

**Stany terminala (czasy odnowienia NOT ):**

- `banned` — ustawione przez wykrycie zbanowanego słowa kluczowego/banu konta (zobacz [BAN_DETECTION](../security/BAN_DETECTION.md) ). Odmowy upstream na żądanie (`request_rejected`, np. Anthropic OAuth 403 „Żądanie niedozwolone”) nigdy tego nie ustawiają: są liczone na połączenie i model i wycofują ten model z rotacji z rosnącym czasem odnowienia ograniczonym do `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h) lub schładzają połączenie, gdy żaden model nie jest znany — `open-sse/services/requestRejectedStreak.ts`
- `expired` (przejście do terminala po ograniczonych ponownych próbach — `EXPIRED_RETRY_MAX = 3` z wykładniczym wycofywaniem — więc przejściowe błędy OAuth mogą się samonaprawiać, zanim konto zostanie trwale dezaktywowane)
- `credits_exhausted`

Trwają one do momentu zmiany poświadczeń lub ich zresetowania przez operatora. Nie zastępuj stanów końcowych przejściowym stanem ochłodzenia.

**Leniwe odzyskiwanie:** kiedy `rateLimitedUntil` minie, połączenie stanie się ponownie możliwe. Po pomyślnym użyciu `clearAccountError()` czyści wszystkie pola błędów.

### Rezygnacja z chłodzenia dla każdego połączenia (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` zapewnia routing połączenia w przypadku każdej przejściowej awarii. Błąd jest nadal rejestrowany (`lastError`, `errorCode`), ale:

- ciągłe chłodzenie nigdy się nie zatrzymuje: `buildMergedConnectionUpdate()` w `src/lib/db/providers.ts` usuwa przyszłe `rateLimitedUntil`, przejściowe `testStatus` (`unavailable` / `rate_limited`) i `backoffLevel` do `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), niezależnie od tego, który pisarz je wyprodukował; `setConnectionRateLimitUntil()` nie jest możliwe;
- włączenie flagi usuwa to, co zostało już utrwalone, a `clearCoolingForOptedOutConnections()` przegląda takie wiersze podczas uruchamiania;
- blokady modelu (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), czasy odnowienia Codex child (codex/spark), wyłącznik automatyczny o zasięgu połączenia, moduł śledzenia czasu odnowienia kombinacji na połączenie, blok semafora konta i wstrzymywanie menedżera limitów szybkości wszystkich odczytów `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2s cache).

Stany terminali (`banned`, `expired`, `credits_exhausted`, `deactivated`) nadal blokują połączenie, podobnie jak Claude „blokuj dodatkowe użycie” (`lastErrorSource: "extra_usage"`), co jest polityką operatora, a nie chłodzeniem. Mechanizmy obowiązujące dla całego dostawcy (wyłącznik dostawcy, okno przestoju dostawcy) pozostają niezmienione.

### Claude OAuth ściana użytkowania: resetowanie limitu sesji + linii o niższym priorytecie

**Zakres:** jedno połączenie w ramach subskrypcji Claude (OAuth). Obie funkcje są** wyrazić zgodę na każde połączenie** (Edytuj sekcję połączenia → Claude → `lowPriorityMode` `autoLimitReset` w `providerSpecificData`, oba domyślnie wyłączone) i lustrzane odbicie poleceń Claude Code i `/low-priority` `/limit-reset` (kontrakt przekazu przechwycony z Claude Code 2.1.263).

**Realizacja:**

- Klasyfikacja odpowiedzi maszyny stanowej + : `open-sse/services/claudeLowPriority.ts`
- Zresetuj klienta status/claim : `open-sse/services/claudeLimitReset.ts`
- Hak executora (wstrzyknięcie nagłówka + ponowienie próby na tym samym koncie): `open-sse/executors/base.ts::execute()`
- Trwałość zgody: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Spust:** ściana 5-godzinnego użytkowania — a `429` której nagłówki zawierają `anthropic-ratelimit-unified-status: rejected` i, jeśli konto się kwalifikuje, `anthropic-ratelimit-unified-slow-offer: treatment`. Nic nie jest wysyłane przed pierwszą ścianą 429; seria 429 bez zunifikowanych nagłówków przechodzi normalną ścieżkę odnowienia.

**Pas o niższym priorytecie** (`lowPriorityMode`):

- Na ścianie 429 wykonawca akceptuje ofertę i natychmiast ponawia próbę** To samo** konto w `anthropic-usage-limit: slow`; linia pozostaje aktywna aż do ogłoszenia `anthropic-ratelimit-unified-reset` (łaska + 60.), a każde żądanie w tym oknie zawiera nagłówek. Przechwycone 429 nigdy nie dociera do `handleChatCore`, więc połączenie jest takie** nie** podlega odnowieniu i nie jest odwracany.
- `anthropic-ratelimit-unified-slow-status` w przypadku późniejszych odpowiedzi: `active` / `not_needed` trzymaj pas; `slot_busy` (429) lub `529` czekaj `anthropic-ratelimit-unified-slow-retry-after` serwera (domyślnie 20 s, zacisk 5–600 s, ± 30% jitter) i spróbuj ponownie, ograniczony `anthropic-ratelimit-unified-slow-max-wait` (domyślnie 20 min, zacisk 1 min–6 h) — poza końcem linii i 10-minutowy odpoczynek blokuje ponowną akceptację. Czas oczekiwania jest dodatkowo ograniczony przez pozostałą część limitu czasu żądania w górę strumienia (`resolveFetchStartTimeout`, domyślnie 10 min) minus 5 s margines: bez tego ograniczenia domyślny 20-minutowy maksymalny czas oczekiwania przekroczyłby żądanie, a uśpienie zostałoby przerwane w połowie oczekiwania, wyświetlając `TimeoutError` zamiast eleganckiego ochłodzenia `max_wait` end +.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, rolowanie w ciągu 5 godzin lub `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (które kończy się jako `extra_usage` w dowolnym statusie, ponieważ płatna nadwyżka obejmuje teraz ścianę) zakończ pas; odpowiedź następnie płynie normalną ścieżką odnowienia. `budget_exhausted` jest pamiętany do czasu ogłoszonego resetu budżetu (≤ 8 dni).
- Sprawdzanie ściany odbywa się po 400 własnych próbach executora opartych na próbach (edycja kontekstu, zaciski thinking/effort, automatyczne uczenie się parametrów), więc ściana 429, która pojawia się tylko przy jednej z tych prób, jest nadal przechwytywana, zamiast dotrzeć do ścieżki odnowienia.
- Stan znajduje się w pamięci na każde połączenie (ponowne zaakceptowanie kosztuje jedną dodatkową ścianę 429).

**Reset limitu sesji** (`autoLimitReset`, próbowałem przed linią, gdy oba są włączone):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` blok; kiedy `arm: "reset"` i `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` z `{ "program": "juniper_tide" }` (organizacja UUID z `providerSpecificData.organizationUUID`, powrót do bootstrapu).
- `result: reset|not_limited` → żądanie jest ponawiane z pełną szybkością (bez powolnego nagłówka). `already_used` / `not_offered` memoise `next_available_at` (domyślnie jeden tydzień); każda awaria cofa się o 15 minut. Reset odbywa się raz w tygodniu i nadal wlicza się do limitu tygodniowego.

Strażnicy regresji: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Automatycznie stosuj resety bankowe

**Zakres:** Połączenia w ramach subskrypcji Codex i Claude (OAuth).** Zapisz się** : ustawienie `bankedResetAutoApply` jest domyślnie wyłączone i znajduje się w trybie `dry-run` (Ustawienia → AI → Automatyczne stosowanie resetów bankowych).

**Zamiar:** samodzielnie wydawaj resety bankowe, gdy konto osiągnie próg wykorzystania, zamiast czekać, aż operator naciśnie przycisk „Zrealizuj” na stronie Limity dostawcy.

| Rodzaj kredytu (`creditTypes`) | Co jest odkupione                                      | Gdzie biegnie                                                                                         |
| ------------------------------ | ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| `codexCredits`                 | Codex zresetować kredyty                               | praca w tle, co 60 s                                                                                  |
| `claudeCredits`                | Dotacje bankowe Claude (kredyty `GRANT` )              | praca w tle, co 60 s                                                                                  |
| `claudeSessionReset`           | resetowanie tygodniowego limitu sesji Claude (powyżej) | ścieżkę żądania, korzystając z tych samych zasad, co w przypadku przełączania dla poszczególnych kont |

**Realizacja:**

- Czysta decyzja (jedna reguła dla obu ścieżek): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Zadanie w tle: `src/lib/services/bankedResetAutoApply.ts` (rozpoczęte w `src/instrumentation-node.ts`)
- bramka ścieżki żądania Claude : `src/lib/usage/claudeSessionResetPolicy.ts`, zarejestrowana przez `setClaudeLimitResetPolicy()` w `open-sse/services/claudeLimitReset.ts`
- Historia, czapki i webhook: `src/lib/usage/bankedResetAudit.ts`
- Historia API: `GET /api/settings/banked-reset-auto/history?limit=50` (autoryzacja zarządzania)

**Kolejność decyzji** (pierwszą błędną zasadą jest odnotowany powód):

1. Funkcja wyłączona, rodzaj kredytu wyłączony lub konto poza zakresem (`accountScope` `all` / `selected` plus mapa `connections` dla poszczególnych kont).
2. Poza opcjonalnym harmonogramem UTC (`startHourUtc` > `endHourUtc` przekracza północ).
3. Limity w ciągu ostatnich 24 godzin: `maxPerAccountPerDay` (1), `maxPerDay` (3) i `minSpacingMinutes` (30) pomiędzy dowolnymi dwoma umorzeniami.
4. Wyzwalacz: zamurowane okno `session` lub `weekly` (odczytywane z `getQuotaWindowStatus().reachedThreshold`, a nie `isAccountQuotaExhausted()`, które raportuje tylko konto przy każdym wydanym oknie) lub kredyt wygasający w ciągu `expiringCreditHours` (24) na koncie, które wykorzystało co najmniej `expiringCreditMinUsedPercent` (50).
5. Strażnik naturalnego resetu: pomiń, gdy zamurowane 5-godzinne okno resetuje się w ciągu `sessionResetGuardMinutes` (90) lub zamurowane cotygodniowe okno w `weeklyResetGuardHours` (12).
6. Tygodniowy minimalny poziom: pomiń 5-godzinny reset, gdy tygodniowy pozostały poziom jest poniżej `weeklyFloorPercent` (10).
7. tryb `last-resort` : pomiń, podczas gdy na innym koncie objętym zakresem tego samego dostawcy pozostało co najmniej `poolHeadroomPercent` (10) w obu oknach. Wyzwalacze wygaśnięcia kredytu omijają to.
8. `dry-run` rejestruje awanturę i niczego nie odkupuje; `last-resort` i `eager` wykupić.

Brakujące dane dotyczące przydziału nigdy nie odblokowują wykorzystania: nieznany czas resetowania lub cotygodniowe pominięcia wykorzystania.

**reset sesji Claude :** przy wyłączonej tej funkcji lub wyłączonym `claudeSessionReset`, przełącznik `autoLimitReset` dla poszczególnych kont decyduje dokładnie tak samo jak poprzednio. Gdy oba są włączone, funkcja zastępuje przełączniki dotyczące poszczególnych kont: konto objęte zakresem może składać roszczenia tylko wtedy, gdy pozwalają na to zasady, a w trybie `dry-run` nie zgłasza się żadnych roszczeń.

**Bezpieczeństwo:** zadanie wykorzystuje maksymalnie jeden kredyt na tick, decyduje przed wystawieniem kredytów na aukcję (pominięte konto nigdy nie jest na liście), używa kluczy idempotencji `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` i wycofuje konto na 1 godzinę po nieudanej aukcji lub wykupieniu. Każda decyzja dotycząca wykupu, niepowodzenia i próby próbnej jest zapisywana w `audit_log` (`action: "bankedReset.redeem"`, bez tokenów i identyfikatorów kredytowych); czapki są liczone od tych wierszy, więc przetrwają ponowne uruchomienie. Pomyślne wykorzystanie powoduje również uruchomienie webhooka `provider.reset_redeemed`.

Strażnicy regresji: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Powinowactwo sesji (#7274)

**Zakres:** jedna sesja klienta (nagłówek `X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ) przypięta do jednego połączenia, dla** każdy** dostawca.

**Zamiar:** utrzymuj agenta wieloobrotowego (Claude Code, pomocnik, agenci niestandardowi) na tym samym koncie w przypadku różnych żądań, redukując utratę kontekstu między kontami i powtarzające się błędy 429 zimnego startu u dostawców ze stanem sesji dla każdego konta.

**Realizacja:**

- rozdzielczość TTL : `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Nowe piny: `fill-first`, `priority` i `cost-optimized` przypinają nową sesję do pierwszego kwalifikującego się konta w kolejności priorytetów (pomijając konta z limitem współbieżności), więc niższe priorytety pozostają tylko w trybie przełączania awaryjnego. `expiry-first` za pomocą `expiryFirstOrder: "deadline"` przypina go do konta, którego limit zostanie zresetowany jako pierwszy. Pozostałe strategie kont i `expiry-first` w domyślnej kolejności `rate` przypinają je do ostatnio używanego konta (`startsNewSessionsOnLru()`).
- Ekstrakcja nagłówka (ogólna, dowolny dostawca): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Utrwalony stół z pinami: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Ustawienie: `sessionAffinityTtlMs` (globalne TTL w ms, `0` wyłączone) — `src/lib/db/settings.ts`. Zmieniono nazwę z `codexSessionAffinityTtlMs` dostępnego tylko w Kodeksie przez migrację `124_generic_session_affinity_ttl.sql`, która przenosi wszelkie wcześniej skonfigurowane Codex TTL jako nowe domyślne.

Przed #7274 `resolveSessionAffinityTtlMs()` na stałe przełączyło się na `0` dla każdego dostawcy z wyjątkiem `codex`, więc ustawienie TTL (i nagłówki sesji) nie miało żadnego wpływu nigdzie indziej, mimo że mechanizm przypinania i wyodrębnianie nagłówków były już niezależne od dostawcy. Poprawka usunęła ten wcześniejszy powrót; TTL ma teraz jednolite zastosowanie do każdego dostawcy po ustawieniu globalnym powyżej `0`.

Trzy nagłówki powinowactwa sesji nigdy nie są przekazywane dalej. Wykonawcy — budują od zera własne nagłówki nadrzędne, zamiast przekazywać przez nie nagłówki klientów, więc pozostaje to jedynie wewnętrznym identyfikatorem korelacji.

### Przełączanie awaryjne po unieważnieniu poświadczeń (`revokedCredentialFailover`)

**Zakres:** jedno żądanie klienta (udostępnia je każdy cel żądania kombi). Zapisz się; nieobecny lub `any-account` utrzymuje domyślne przełączanie awaryjne.

**Zamiar:** gdy konto odpowie z klasą odwołania 401 (`token_invalidated`, `token_revoked`, odrzucony token odświeżania, dezaktywowane konto), router domyślny odtwarza żądanie na następnym koncie. W przypadku stanowisk OAuth, które współdzielą jeden nadrzędny obszar roboczy (na przykład kilka stanowisk ChatGPT Business/Team ), odtwarza konwersację rozpoczętą na odwołanym stanowisku na stanowisku rodzeństwa tego samego obszaru roboczego. Operatorzy, którzy woleliby wydobyć 401, mogą ograniczyć lub wyłączyć to przełączanie awaryjne.

- Ustawienie: `revokedCredentialFailover: { mode, providers }` — `mode` to `any-account` (domyślnie), `other-workspace` (pomiń konta z tym samym `providerSpecificData.workspaceId`, wartość Codex wysyła jako `chatgpt-account-id`) lub `none` (żadne inne konto dostawcy; klient otrzymuje 401). `providers` zastępuje `mode` na identyfikator dostawcy. Schemat: `src/shared/validation/settingsSchemas.ts`; rozdzielczość: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Egzekwowanie: `src/sse/handlers/chat/revokedCredentialFailover.ts` (klasyfikator i ochrona o zasięgu żądań), podłączone do `handleSingleModelChat` w `src/sse/handlers/chat.ts`. Cel kombi, który blokuje strażnik, odpowiada lokalnie za pomocą `revoked_credential_failover_blocked`, kodu o zasięgu żądania, więc konto, którego nigdy nie wybierało, nie jest schładzane.
- Zmienia się tylko przełączenie awaryjne w żądaniu. Odwołane konto jest nadal oznaczone przez `markAccountUnavailable` i ścieżkę odświeżania jak poprzednio, a późniejsze żądanie jest kierowane normalnie. Konta bez identyfikatora obszaru roboczego nigdy nie są traktowane jako konta współdzielone; używaj `none` gdy jest to zbyt liberalne.

Strażnik regresji: `tests/unit/revoked-credential-failover.test.ts`.

### Ekskluzywne dzierżawy połączeń sesji zarządzanych

**Zakres:** jeden aktywny zarządzany HTTP client/session posiada jedno kwalifikujące się połączenie OmniRoute.

**Zamiar:** zapewniają trwałą, wyłączną własność połączenia klientom, którzy potrzebują twardego ogrodzenia routingu między żądaniami. Różni się to od powinowactwa sesji, które jest preferencją miękkiej ciągłości: dzierżawa na wyłączność utrzymuje stan cyklu życia w SQLite, wymusza globalną unikalność aktywnego właściciela i aktywnego połączenia oraz odrzuca nieaktualne generowanie przed wysłaniem dostawcy.

Ta funkcja polega na wyrażeniu zgody na klucz API. Klucz zarządzany musi mieć zakres `lease:exclusive` i jawną, niepustą listę `allowedConnections`. Każdy klient HTTP może korzystać z punktu końcowego cyklu życia; nie jest wymagana nazwa klienta, klient użytkownika, dostawca, metoda OAuth ani model. Dzierżawa jest właścicielem połączenia, a nie modelu, zatem zmiana modelu zachowuje ważność, podczas gdy połączenie pozostaje zwykle kwalifikowalne. Normalne reguły dotyczące modelu, przydziału, stanu zdrowia, czasu odnowienia i listy dozwolonych pozostają miarodajne i mogą spowodować przeniesienie tej samej generacji do innego kwalifikującego się bezpłatnego połączenia.

Cykl życia to `POST /api/v1/session-leases` z działaniami JSON `acquire`, `renew` i `release`. Zarządzane żądania wnioskowania przedstawiają nieprzezroczystą wartość `X-OmniRoute-Lease-Owner` i dokładną `X-OmniRoute-Lease-Generation`. Właściciel używa `vlo_` po którym następują 43 znaki base64url; przechowywany jest tylko skrót SHA-256. Każde końcowe zabezpieczenie wysyłki wiąże również uwierzytelniony klucz API ID i aktywne połączenie ID. Nagłówki kontroli dzierżawy są usuwane z dzienników, zachowywanych migawek żądań i nagłówków nadrzędnego modułu wykonującego.

Jeśli zwykły routing ma kwalifikujących się zarządzanych kandydatów, ale każdy wolny kandydat jest zajęty przez zagraniczną aktywną dzierżawę, OmniRoute zwraca HTTP `429`, kod niedostępności pojemności dzierżawy, stan oczekiwania na pojemność i ograniczony `Retry-After` uzyskany z najwcześniejszego odpowiedniego wygaśnięcia. Zwykłe puste uprawnienia nie stanowią rywalizacji o dzierżawę i zachowują istniejącą semantykę błędów routingu.

Powiązane mechanizmy pozostają oddzielne:

- zajętość sesji OAuth to lokalna, miękka dystrybucja procesowa dla kont OAuth.
- Semafory kont udzielają zezwoleń na współbieżność żądań i kończą się po zakończeniu żądania.
- Ekskluzywne dzierżawy sesji zarządzanych to trwała własność przez cały cykl życia z ogrodzeniem pokoleń.

---

## 3. Blokada modelu

**Zakres:** dostawca połączenia + model + potrójny.

**Kluczowy zakres według statusu:** status awarii decyduje, do którego klucza zapisuje się blokada (`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — sygnał przydziału lub uprawnienia — blokuje** rodzina kwotowa** : dla codexu cały zakres `codex` / `spark` (każdy model połączenia `gpt-5*` ), dla pozostałych dostawców `getQuotaScopedModelForProvider()`.
- `404` blokuje goły model (`getModelLockKey()` zawęża `not_found`).
- Wszelkie inne błędy statusu — `5xx` transport/server i własne zsyntetyzowane `502` OmniRoute podstawie sprawdzania jakości — blokują** dokładny** tylko krotka provider/connection/model. Zły strumień w jednym modelu nie jest dowodem na limit konta; przed tą regułą jedna pusta odpowiedź na `codex/gpt-5.6-luna` usuwała każdy model `gpt-5*` tego połączenia z routingu na 2–30 minut (eskalacja), podczas gdy jego limit pozostał nietknięty.
- Wyraźna opcja `scope` wywołującego zawsze wygrywa (Antigravity przechodzi `"exact"`).

**Zamiar:** unikaj wyłączania całego połączenia, gdy tylko jeden model jest niedostępny lub ma ograniczony limit.

**Przykłady:**

- Dostawcy kwot na model zwracają 429
- Lokalni dostawcy zwracają 404 w przypadku jednego brakującego modelu
- Błędy uprawnień mode/model specyficzne dla dostawcy (np. tryby Grok )

**Realizacja:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Panel czasu odnowienia modelu (wersja 3.8.0)

UI: Ustawienia → Czasy odnowienia modelu (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Wyświetla listę aktywnych blokad z: dostawcą, połączeniem, modelem, przyczyną, expiresAt. Operatorzy mogą ręcznie ponownie włączyć model z karty.

**REST API:**

- `GET /api/resilience/model-cooldowns` — lista aktywnych blokad
- `DELETE /api/resilience/model-cooldowns` — ręczne ponowne włączenie. Ciało: `{provider, connection, model}`. Autentyczność: zarządzanie.

### Menedżer czasu odnowienia

UI: Monitorowanie → Menedżer czasu odnowienia (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Jedna strona dla każdego połączenia, które z powodu przejściowego nie jest trasowane, zamiast otwierania strony każdego dostawcy. Wyświetla listę czasów odnowienia połączeń, blokad modeli i stanów terminali, czyści je dla każdego połączenia, dla wyboru lub dla wszystkich połączeń dostawcy i edytuje najczęściej dostrojone reguły odnowienia: `streamStallCooldown.enabled` i OAuth / API-key `connectionCooldown` bazowy czas odnowienia i maksymalne kroki wycofywania (zapisane przez `PATCH /api/resilience`). Stany terminali (`banned`, `expired`, `credits_exhausted`) są wymienione, ale nigdy nie są tutaj czyszczone.

The** Błędne zasady odnowienia** card na tej samej stronie edytuje reguły błędów operatora (`settings.providerErrorRules`) i domyślne ustawienia catch-all dla każdego dostawcy (`settings.providerErrorDefaults`) do `PATCH /api/settings` — Zobacz „Reguły zadeklarowane przez operatora” w §7, aby dowiedzieć się, jak są one zgodne. Czasy trwania są domyślne (bez wyraźnego czasu odnowienia), 30 minut, 1 godzina, 5 godzin, 24 godziny lub niestandardowe od 1 do 43 200 minut (30 dni).

**REST API** (`src/lib/resilience/cooldownManager.ts`, autoryzacja: zarządzanie):

- `GET /api/resilience/cooldowns[?provider=]` połączenia — ze statusem, pozostałym czasem odnowienia, poziomem wycofywania, typem ostatniego błędu i blokadami modelu (bez poświadczeń)
- `POST /api/resilience/cooldowns` — ciało `{connectionIds: string[]}` lub `{all: true, provider?}`; zwraca `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Ustawienia blokady UI + odzyskiwanie po sukcesie (v3.8.23)

Blokowanie modelu przeszło z zawsze włączonego, zakodowanego na stałe zachowania do w pełni konfigurowalnej funkcji, którą można wyrazić zgodę, z własną kartą ustawień i samonaprawiającą się ścieżką odzyskiwania.

**Karta ustawień:** Ustawienia → Blokada modelu (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`). To jest** odrębny** z powyższego `ModelCooldownsCard` tylko do odczytu (który tylko _listuje_ aktywne blokady) — nowa karta _konfiguruje parametry_. Domyślne wartości znajdują się w `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`):

| Ustawienie              | Domyślny                         | Oznaczający                                                                         |
| ----------------------- | -------------------------------- | ----------------------------------------------------------------------------------- |
| `enabled`               | `false`                          | Główny przełącznik blokady modelu — to** domyślnie wyłączone** .                    |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Stany nadrzędne, które liczą się jako awaria w zakresie modelu.                     |
| `baseCooldownMs`        | `120_000` (120 s)                | Początkowy czas trwania blokady w przypadku pierwszej awarii.                       |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Ogranicz eskalację czasu odnowienia.                                                |
| `maxBackoffSteps`       | `10`                             | Maksymalna liczba kroków eskalacji wycofywania wykładniczego.                       |
| `useExponentialBackoff` | `true`                           | Czy powtarzające się niepowodzenia powodują wykładniczą eskalację czasu odnowienia. |

Ustawienia są zachowywane w normalnym magazynie ustawień i sprawdzane za pomocą schematu ustawień odporności; zaciski kart `baseCooldownMs`/`maxCooldownMs` (z `maxCooldownMs ≥ baseCooldownMs`) i `maxBackoffSteps`.

**Odzyskiwanie sukcesu i rozpadu:** powrót do zdrowia jest** nie** wyłącznie wygaśnięcie timera. Prawidłowa reakcja powoduje cofnięcie odliczania błędów modelu, tak aby model, który został odzyskany w połowie okna, przestał się eskalować (i został wyczyszczony) przed upływem czasu. W przypadku udanej kombinacji `open-sse/services/combo.ts` wywołuje `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`), który** połówki** przechowywany `failureCount` (`Math.floor(failureCount / 2)`); kiedy osiągnie `0` wpis blokady zostanie całkowicie usunięty. Odpowiednik `recordModelLockoutFailure()` zwiększa liczbę (i zwiększa czas odnowienia) w przypadku niepowodzeń w oknie eskalacji. Ten spadek sukcesu jest dodatkiem do zwykłego wygaśnięcia timera — każda ścieżka może ponownie włączyć model.

### Czas odnowienia modelu Cross-Key (włączenie, domyślnie wyłączone)

**Zakres:** model + dostawcy w każdym connection/key tego dostawcy.

**Zamiar:** zapobiega mnożeniu pojedynczej przejściowej przerwy w dostawie przez rozmiar puli kluczy. Kiedy kilka różnych kluczy dostawcy odpowiada temu samemu modelowi z przejściowym błędem serwera, obracanie pozostałych kluczy po prostu spala każdą próbę z tym samym niepowodzeniem. Gdy strażnik się wyłączy, na krótki czas schładza model na klawiszach ALL, więc przekierowanie natychmiast przechodzi do rodzeństwa modelu lub celu; inne modele tego samego dostawcy nadal się kwalifikują.

**Realizacja:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), zapisane z `markAccountUnavailable()` w `src/sse/services/auth.ts`, konsultowane przez `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` w `open-sse/services/accountFallback.ts` i kasowane przez `clearModelLock()`, `decayModelFailureCount()` (zdrowa odpowiedź) i `clearAllModelLockouts()`. `scanTransientModelLock()` i pomocnik czasu odnowienia kombinacji klasyfikują przyczynę `cross_key_model_cooldown` jako przejściową w przypadku krótkich oczekiwań na ponowną próbę kombinacji.

**Niezmienniki:**

- Wyłączone, chyba że `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (domyślnie `false`).
- Wyłączenia tylko po >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (domyślnie `2`)** odrębny** `connectionId` s nie udaje się temu samemu `(provider, model)` ze statusem kwalifikacyjnym w ramach `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (domyślnie `120000`).
- Powtarzające się awarie jednego klawisza nigdy go nie powodują; okno awarii resetuje się po upływie czasu odnowienia.
- `429` nigdy nie jest liczone, nawet jeśli jest wymienione; akceptowane są tylko kody przejściowe 5xx (domyślnie `502,503,504`).
- Czas odnowienia wynosi `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (domyślnie `45000`); wygaśnięcie jest leniwe, a nieaktualne failures/entries są czyszczone podczas odczytu i zapisu, z ograniczoną mapą, więc stan nie może powodować wycieków pamięci.
- Opcjonalny filtr dostawców: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (idy kanoniczne oddzielone przecinkami, odznacz = wszystkich dostawców).

Strażnik regresji: `tests/unit/cross-key-model-cooldown.test.ts`.

**Państwo:** odbywają się blokady** w pamięci** (na proces `Map` s `ModelLockoutEntry` z kluczem `provider:connectionId:model`, blokady dokładnego zakresu przez `provider:connectionId:exact:model`), nie utrwalone w DB — są tracone przy ponownym uruchomieniu. _Ustawienia_ zostaną zachowane; aktywny stan blokady jest efemeryczny.

---

## 4. Kontrola współbieżności przydziału (wersja 3.8.36)

Konta subskrypcyjne (GLM, MiniMax itp.) często akceptują tylko ~ 1–3 jednoczesnych żądań; przekroczenie tego wyzwala 429 sekund i czasy odnowienia. To jest ostre pod** udział kwotowy** (`qtSd/…`) kombinacje, w których kilka kluczy API współdzieli jedno konto nadrzędne. Trzy warstwy chronią współdzielone konto przed zalaniem.

### Limit współbieżności na połączenie (`max_concurrent`)

Każde połączenie dostawcy może zadeklarować pułap `max_concurrent` (`provider_connections.max_concurrent`, ustawiony w połączeniu modal / API / DB). Pozostaw puste bez ograniczeń. Jest to pojedyncze pokrętło sterujące warstwą serializacji poniżej. — ustawia ją na rzeczywistą współbieżność konta (np. GLM ~ 1, MiniMax ~ 2).

W kombinacji z uporządkowaną strategią cel, którego wszystkie połączenia są wyczerpane, zostaje pominięty, podczas gdy inny cel może obsłużyć żądanie. Gdy w kroku nie ma połączenia, strategia konta dostawcy wybiera spośród połączeń, które nadal mają miejsce. Kiedy nikt nie może tego zrobić lub gdy kombinacja ma jeden cel, krok, który nie nazywa żadnego połączenia, czeka na miejsce. Krok, który nadaje nazwę swojemu połączeniu lub strategia rozszerza się na jeden cel na połączenie, nie czeka, chyba że jego dostawca ma własną kolejkę kont: gdy w ten sposób pomija się każdy krok, odpowiedzią jest `429 concurrency_limited`. Gdy `queueDepth` jest powyżej `0` w kombinacji, oba rodzaje kroków czekają aż do `queueTimeoutMs` na miejsce, zanim kombinacja przejdzie dalej.

### Limity współbieżności na model (`modelConcurrency`)

Połączenie może dodatkowo zadeklarować dokładne pułapy współbieżności dla każdego modelu w swojej mapie `rateLimitOverrides` :

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Ustaw go w trybie połączenia (** Limit szybkości zastępuje → Limity współbieżności dla poszczególnych modeli** , jedno `model=cap` na linię) lub przez `PATCH /api/providers/[id]` o tym samym kształcie JSON. Kluczowa semantyka:

- **Dla całego połączenia a dla konkretnego modelu:** `maxConcurrent` pozostaje wspólnym pułapem obejmującym całe połączenie. Gdy oba mają zastosowanie, obie bramki są pozyskiwane atomowo w tej samej bramce złożonej (`global → provider → account → model`); efektywne zachowanie to bardziej rygorystyczny obowiązujący limit.
- **Dokładne dopasowanie klucza modelu:** kluczem jest ciąg modelu przekazywany do modułu wykonującego po rozpoznaniu routingu. — zwykle jest to sam identyfikator modelu nadrzędnego (`glm-5`), a nie alias `provider/model` po stronie klienta (`zai/glm-5` nie pasuje `glm-5`). Wartości są dodatnimi liczbami całkowitymi, pułapami równoczesnych żądań.
- **Lokalne kolejkowanie, brak wykrywania:** nadmiar żądań kolejkuje lokalnie z istniejącą semantyką queue/timeout (wpisane błędy przyjęcia `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` ). OmniRoute nie wykrywa ani nie wnioskuje polityki nadrzędnej. — wymusza dokładnie takie pułapy, jakie skonfigurował operator. Nasycona bramka modelu nigdy nie wyłącza dostawcy i nigdy nie powoduje trwałej blokady modelu; Zachowanie 429/cooldown/fallback w górę strumienia pozostaje zabezpieczeniem przed błędem.
- **Na połączenie, zakres na proces:** caps są przypisane do połączenia z bazą danych i są przechowywane w pamięci, więc dwa połączenia ponownie wykorzystujące ten sam klucz nadrzędny API nie koordynują się ze sobą.
- **Nieskonfigurowane oznacza niezmienione:** pominięcie mapy (lub pozostawienie pustego pola panelu kontrolnego) nie dodaje bramy modelu. Przykładowa konfiguracja bez podawania uniwersalnego limitu dostawcy:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Dzienny limit żądań na połączenie (`rpd`)

`rateLimitOverrides.rpd` ogranicza liczbę żądań czatu wysyłanych dziennie przez połączenie. Ustaw go w trybie połączenia (** Limit szybkości zastępuje → RPD** ) lub poprzez API; `0` lub puste pole oznacza brak limitu:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Nastawić:** `rolling` (domyślnie) liczy ostatnie 24 godziny; `fixed` rozpoczyna nowy dzień o `rpdResetTime` (UTC, domyślnie `00:00`).
- **Okno:** `rpdWindowHours` (1–24, domyślnie 24) skraca okres objęty limitem. Rolling liczy tyle godzin wstecz. Naprawiono zliczanie okien o tej długości od `rpdResetTime` i rozpoczynanie tam każdego dnia: `5` od `00:00` resetuje się o 05, 10, 15, 20 i 00.
- **Co się liczy:** w tym każda próba czatu przekazana dostawcy, nieudane i testy modelu panelu kontrolnego. Żądanie odrzucone przez kolejkę lokalną przywraca jej miejsce.
- **Na czapce:** połączenie otrzymuje `rate_limited_until` = jego następny reset, a żądanie trafia do innego konta lub celu combo. Gdy nic nie zostanie, klient otrzymuje błąd ograniczenia szybkości. Jest to lokalna odmowa: brak awarii wyłącznika, brak blokady modelu.
- **Zmiana czapki** znosi pauzę, którą napisał stary i zatrzymuje liczenie. Dłuższy czas odnowienia ustawiony przez dostawcę nigdy nie jest skracany ani znoszony.
- **Uruchom ponownie:** liczniki są przechowywane w `key_value` (przestrzeń nazw `rpdCounters`), zapisywane w ciągu 15 sekund i po wyłączeniu.

### Serializacja żądania udziału przydziału

Gdy wysyłka przydziału jest skierowana do połączenia, które deklaruje dodatnią `max_concurrent`, jednoczesne żądania do tego** konto** są serializowane przez semafor połączenia (klucz `qsconn:<connectionId>`): nadmiar żądań** czekać w kolejce** zamiast zalewać konto. To jest** otwieranie awaryjne** — nasycona kolejka lub przekroczenie limitu czasu przebiega bez szczeliny, zamiast odrzucać możliwe do wysłania żądanie. Włącz** Ustawienia → Odporność → Współbieżność udziału przydziału na połączenie** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, domyślnie włączone). Bez czapki `max_concurrent` zachowanie pozostaje niezmienione.

> Bramka routingu z udziałem przydziału (`selectQuotaShareTarget`, DRR + P2C) sama jest otwarta w przypadku awarii i tylko _depriorytetyzuje_ połączenie at-cap — z pulą pojedynczych połączeń, której nie można ograniczyć na stałe, więc ten semafor jest tym, co faktycznie zawiera powódź.

### Ponowna próba kombinacji uwzględniająca czas odnowienia

Dla każdej strategii kombinacji z wyjątkiem działania okrężnego, fuzji i potoku (jeśli jest włączone), żądanie, które skrystalizowałoby 429 dla przejściowego czasu odnowienia SHORT, czeka i ponownie wysyła zamiast zwracać 429 — Dotyczy to okien TPM/RPM klasy Gemini (ponowna próba ~ 60) w kombinacjach wielu modeli, np. oba cele kombinacji 2-modelowej osiągają limit szybkości dla każdego modelu. Ograniczone przez `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) w** Ustawienia → Odporność** ; `COMBO_COOLDOWN_WAIT_*` env vars ustawia wartości domyślne do momentu zapisania tam wartości. Nigdy nie czeka na powody `quota_exhausted` (zablokowane do północy) lub auth/not-found. Po ustawieniu `comboTimeoutMs` oczekiwanie, które nie może zakończyć się przed upływem tego terminu, nie rozpoczyna się (#18998): kombinacja odpowiada natychmiast swoją odpowiedzią terminala zamiast `COMBO_TIMEOUT` 504.

Cel, którego blokada się skończyła, podczas gdy wolniejszy cel wciąż odmawiał, jest już wolny, więc kombinacja rozpoczyna dodatkową rundę od razu, zamiast czekać na wolniejszy cel. Dodatkowa runda nie liczy się do `maxAttempts`, ale jej wywołania liczą się do `maxGlobalAttempts`. Jeśli się nie powiedzie, następne oczekiwanie dotyczy celów, które były nadal zablokowane w chwili rozpoczęcia, i to oczekiwanie się liczy. Nie ma dodatkowej rundy, gdy nie jest dozwolone oczekiwanie lub gdy `comboTimeoutMs` pozostawia mniej czasu niż trwała ostatnia runda.

Metoda okrężna nadal korzysta z oczekiwania na zwrot w natywnym Kodeksie przypiętym do jednego połączenia.

Kombinacja może zrezygnować z `config.comboCooldownWaitEnabled: false`. Tylko dosłowne `false` wyłącza te współdzielone oczekiwania combo (czas odnowienia po wysłaniu i oczekiwanie circuit-open/model-lock przed wysyłką) oraz ich wydłużenie limitu czasu oczekiwania i minimalnego budżetu. Brak lub `true` zachowuje politykę globalną; `true` nie może włączyć globalnie wyłączonego oczekiwania. Wyraźny `targetTimeoutMs` nadal wygrywa. Ta rezygnacja nie zmienia oddzielnego czasu oczekiwania przed wysyłką, zgodnego z natywnym Kodeksem.

Ta sama bramka obejmuje przypadek przed wysyłką (#16319): kiedy każdy cel kombinacji jest pomijany przed podjęciem jakiejkolwiek próby, ponieważ jego model znajduje się w krótkiej, przejściowej blokadzie, ścieżka zerowej próby czeka na blokadę pod tymi samymi sufitami i ponownie wysyła, zamiast odpowiadać na bez podpowiedzi `503 ALL_TARGETS_SKIPPED`. Gdy nie jest dozwolone oczekiwanie (wyczerpany limit, próba lub budżet albo funkcja wyłączona), odpowiedź terminala jest aktualizowana do `429 rate_limit_error` przenoszącego `retry_after` / `reset_at` od najwcześniejszego wygaśnięcia blokady przejściowej; Blokady kwot, uwierzytelnień i nieznalezionych utrzymują kod 503 bez podpowiedzi.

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

## 5. Kontrola przyjmowania do kolejki żądań (v3.8.49 · zgłoszenie #6593)

**Zakres**: lokalna kolejka limitu szybkości dla pary dostawca+połączenie (`open-sse/services/rateLimitManager.ts`, oparta na Bottleneck), o jedną warstwę poniżej trzech mechanizmów opisanych wyżej.

**`maxWaitMs` ogranicza oczekiwanie w kolejce; `executionMaxWaitMs` ogranicza wykonanie.**
Te dwa parametry są celowo rozdzielne i żaden nie zasila drugiego.

`resilienceSettings.requestQueue.maxWaitMs` to **budżet oczekiwania w kolejce**: obejmuje oczekiwanie na slot u dostawcy, a następnie przebywanie w stanie QUEUED, a jego licznik jest zerowany w momencie, gdy zadanie opuszcza stan QUEUED i rozpoczyna wykonywanie (`rateLimitManager.ts`, `wrappedFn`). Żądanie, które go przekroczy, nigdy nie dociera do usługi nadrzędnej. Wartość domyślna 30000 ms, dostarczana przez `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` w `src/lib/resilience/settings.ts` i przypięta przez `tests/unit/ratelimit-admission-control-6593.test.ts`, więc jej zmiana powoduje, że ten test staje się czerwony, zamiast po cichu pozostawić ten akapit nieaktualnym.

`resilienceSettings.requestQueue.executionMaxWaitMs` to wartość, którą Bottleneck otrzymuje jako `expiration` zadania i której licznik startuje dopiero po wysłaniu zadania. Jest to zabezpieczenie awaryjne dla wykonawców bez własnego limitu czasu usługi nadrzędnej; wartość ta jest podnoszona do własnego limitu czasu rozpoczęcia pobierania wykonawcy, gdy ten jest dłuższy, więc nie może uciąć poprawnej, trwającej odpowiedzi. Wartość domyślna 600000 ms (10 min).

Przekazywanie budżetu kolejki do `expiration` było tym, co kiedyś zabijało bramy nieinkrementalne w połowie odpowiedzi — one zgodnie z założeniami działają całymi minutami przed otrzymaniem pierwszych bajtów — i dlatego wygaśnięcie jest zgłaszane jako `code: "RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504), podczas gdy budżet kolejki nosi kod przekroczenia czasu kolejki. Każdy z nich można nadpisać przez `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (zmienne środowiskowe) lub panel (**Ustawienia → Odporność**). Obie wartości są podczas normalizacji obcinane do zakresu 1 ms–24 h.

**Pierwszeństwo, dla obu:** zmienna środowiskowa dostarcza jedynie wartość _domyślną_. Wartość zapisana w `resilienceSettings.requestQueue` (panel / API patch, przechowywana w `key_value`) wygrywa z nią, a `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` dla konkretnego połączenia wygrywa z tamtą. Ustawienie zmiennej środowiskowej w wdrożeniu, które ma już zapisaną wartość, niczego więc nie zmienia — zamiast tego wyczyść lub zaktualizuj zapisane ustawienie.

Czas przebywania w kolejce ogranicza `maxWaitMs`; opisany niżej `maxQueueDepth` ogranicza, ilu wywołujących może jednocześnie oczekiwać w kolejce.

**Ponowienia określone w treści odpowiedzi: tempo a blokada.** Treść odpowiedzi 429 może sama wskazywać czas oczekiwania (Gemini `RetryInfo.retryDelay`, tekst "retry after Ns"), który odczytuje `updateFromResponseBody`. Oczekiwanie mieszczące się w `maxWaitMs` połączenia to tempo: limiter opróżnia swój zbiornik na ten czas, a oczekujące wywołania są wysyłane, gdy się on zapełni. Oczekiwania dłuższego niż `maxWaitMs` kolejka nie jest w stanie przeczekać — Gemini na wyczerpany dzienny limit odpowiada `retryDelay: "86399s"`. Przekazany nagłówek `Retry-After` na przebudowanej odpowiedzi 429 (#16528) już powoduje, że silnik awaryjny blokuje model na to okno, ale wstrzymywanie dla niego także limitera nadal zatrzymałoby na cały `maxWaitMs` każde wywołanie, które dotrze do klucza wcześniej (na przykład po resecie odporności). Gdy takie oczekiwanie pochodzi z typowanego szczegółu Google `RetryInfo` (pochodzenie `google_rpc_retry_info`), a limiter klucza jest już ograniczony do modelu (zob. `getLimiterKey`), odpowiedź 429 staje się zamiast tego blokadą modelu na tym połączeniu (`lockModelForLongBodyRetry` w `open-sse/services/rateLimitManager/bodyRetryPause.ts`, ograniczoną do 24 h), a limiter pozostaje niewstrzymany. Wybór konta pomija tę blokadę przez `isModelLocked()` — podobnie jak brama przed wysłaniem kombinacji dla celów przypiętych do połączenia. W antigravity, gdzie limiter jest przypisany do rodziny limitów, blokada dotyczy dokładnie danego modelu, podobnie jak pozostałe blokady limitów. Nazwa, o którą prosił klient, również zostaje zablokowana, gdy alias rozwiązał ją na ten model, ponieważ te sprawdzenia posługują się żądaną nazwą; jest ona blokowana dokładnie (`lockExactModel`), więc alias wykraczający poza rodzinę limitów antigravity lub zakres codex nigdy nie blokuje własnej. Wskazówka w formie zwykłego tekstu, nietypowany `retryDelay` lub limiter współdzielony przez całe połączenie zachowują pauzę. Gdy limiter, który ścieżka 429 właśnie przebudowała, zostaje wstrzymany, wywołujący, którego pozostały czas w kolejce kończy się przed końcem pauzy, jest odrzucany natychmiast z kodem przekroczenia czasu kolejki (`checkLimiterPause`), zamiast przeczekiwać ten czas; zapisany koniec jest zakotwiczony przed zbudowaniem limitera, tam gdzie Bottleneck uruchamia swój zegar odświeżania, a każda późniejsza zmiana zbiornika go zapomina. Pokryte testami `tests/unit/rate-limit-long-body-retry-lockout.test.ts` i `tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — opcjonalny limit przyjęć (nowość).** `resilienceSettings.requestQueue.maxQueueDepth` ogranicza, ile żądań może jednocześnie oczekiwać w kolejce (jeszcze niewysłanych) dla jednej pary dostawca+połączenie. Gdy kolejka zawiera już `maxQueueDepth` żądań, nowe żądanie jest szybko odrzucane z typowanym błędem `code: "RATE_LIMIT_QUEUE_FULL"`, **zanim** w ogóle dotrze do `limiter.schedule()` — więc odrzucenie jest tanie i następuje przed jakąkolwiek dalszą pracą nad kompresją promptu / tłumaczeniem dla tego żądania. Wartość domyślna `0` = wyłączone, co zachowuje dotychczasowe zachowanie nieograniczonej kolejki; zakres 0–100000. Nadpisanie przez `RATE_LIMIT_MAX_QUEUE_DEPTH` (zmienna środowiskowa) lub `resilienceSettings.requestQueue.maxQueueDepth` (panel/API patch).

Samo sprawdzenie przyjęcia jest funkcją czystą (`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), więc można je testować jednostkowo bez prawdziwego limitera Bottleneck.

> RFC, który doprowadził do otwarcia #6593, proponował również flagę
> `bypassCompressionOnRateLimit`. Potok `open-sse/services/compression/` w tym
> repozytorium to kompresja promptu/kontekstu w wychodzącym żądaniu LLM
> (`chatCore.ts`, w okolicy bloku `resolveCompressionSettings`/`selectCompressionStrategy`),
> a nie kompresja odpowiedzi HTTP syntetyzowanych treści 429 — nie istnieje
> pasująca ścieżka kodu dla dosłownej flagi obejścia. Ten krok kompresji promptu
> jest ponadto obecnie wykonywany _przed_ `withRateLimit()` w potoku żądania, więc
> zmiana kolejności w celu pominięcia go przy odrzuceniu z powodu pełnej kolejki
> to osobna, większa zmiana, wykraczająca poza zakres tego zgłoszenia; została
> celowo **nie** zaimplementowana tutaj i pozostawiona jako zadanie następcze na
> wypadek, gdyby oszczędność CPU była warta ryzyka związanego ze zmianą kolejności.

### Siatka bezpieczeństwa automatycznego włączania limitów szybkości i ochrona połączeń (`rateLimitProtection`)

**Siatka bezpieczeństwa automatycznego włączania** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, domyślnie `true`):
Domyślnie OmniRoute automatycznie włącza ochronę kolejki limitów szybkości dla wszystkich aktywnych połączeń dostawców typu klucz API (`getProviderCategory(provider) === "apikey"`). Dzięki temu przychodzące żądania kierowane do nadrzędnych kluczy API wrażliwych na limity są kolejkowane i dławione przez Bottleneck, zamiast masowo wywoływać nadrzędne błędy 429. Siatkę bezpieczeństwa można nadpisać zmienną środowiskową `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` wyłącza, `true`/`1`/`on` wymusza włączenie), która ma pierwszeństwo przed zapisanym ustawieniem panelu (**Ustawienia → Odporność** / `PATCH /api/resilience`).

**Semantyka pola `rateLimitProtection` dla poszczególnych połączeń:**
Ochrona limitów szybkości dla poszczególnych połączeń jest śledzona za pomocą pola logicznego `rateLimitProtection` w połączeniach dostawców (zapisywanego jako `rate_limit_protection` w SQLite):

- **Jawne włączenie (`rateLimitProtection === true`)**: Ochrona limitów szybkości jest jawnie włączona dla tego połączenia, niezależnie od kategorii dostawcy oraz od tego, czy siatka bezpieczeństwa automatycznego włączania jest aktywna.
- **Jawne wyłączenie (`rateLimitProtection === false`)**: Wyłącza jawną ochronę, ale **nie** wyłącza aktywnego połączenia typu klucz API spod globalnej siatki bezpieczeństwa automatycznego włączania. W `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`) wartości `false` i `undefined` są równoważne: tylko `rateLimitProtection === true` jest traktowane jako jawne nadpisanie. Jeśli `rateLimitProtection` ma wartość `false` (lub nie jest ustawione), aktywne połączenie typu klucz API nadal spełnia warunek automatycznego włączania i pozostaje objęte ochroną limitów szybkości.
- **Brak rezygnacji dla pojedynczego połączenia**: Operator nie może obecnie określić, że „to pojedyncze aktywne połączenie typu klucz API musi działać bez ochrony kolejki limitów szybkości", zachowując jednocześnie automatyczne włączanie dla pozostałych połączeń. Aby całkowicie uruchomić połączenia typu klucz API bez kolejek limitów szybkości, siatka bezpieczeństwa musi zostać wyłączona globalnie (`RATE_LIMIT_AUTO_ENABLE=false` lub `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Obsługiwane ścieżki zapisu:**

- **`POST /api/rate-limits`**: Obsługiwana administracyjna ścieżka zapisu do przełączania `rateLimitProtection` dla połączenia (`{ connectionId: string, enabled: boolean }`). Wywołanie z `enabled: true` włącza jawną ochronę; wywołanie z `enabled: false` usuwa jawną ochronę (choć aktywne połączenia typu klucz API pozostają objęte globalną siatką bezpieczeństwa, jeśli automatyczne włączanie jest aktywne).
- **`PUT /api/providers/[id]`**: Celowo **nie** akceptuje ani nie przełącza `rateLimitProtection` (#11278). Aktualizacja metadanych połączenia dostawcy za pomocą `PUT /api/providers/[id]` nigdy nie zmieni zapisanego stanu ochrony limitów szybkości.

---

## 6. Kontroler przepustowości wolnego strumienia (#9709)

Opcjonalny moduł `resilienceSettings.streamRecovery.throughputWatchdog` Guard wykrywa sygnał nadrzędny, który w dalszym ciągu wysyła fragmenty, ale generuje sygnał wyjściowy asystenta poniżej skonfigurowanej użytecznej szybkości wyjściowej. Celowo różni się od limitu czasu bezczynności: puls i metadane nie resetują żadnego licznika czasu i nie liczą się jako postęp. Różni się on także od terminu trudnej próby (#9153), który pozostaje absolutnym pułapem bezpieczeństwa niezależnie od jakości wydruku.

Watchdog wymaga okresu rozgrzewania, po którym następuje pełne okno przewijania, zanim będzie mógł przerwać. Zlicza różnice tekstowe ze zdarzeń wyjściowych zakończenia czatu i odpowiedzi API (konserwatywny serwer proxy bajtów UTF-8 ), ignoruje zdarzenia przeznaczone tylko do użycia i puste oraz wstrzymuje ocenę podczas wykonywania zdarzeń wywołania narzędzia lub wnioskowania. Jest domyślnie wyłączona i można ją włączyć za pomocą `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (ta wartość env inicjuje tylko domyślne — a zapisana wartość logiczna `resilienceSettings.streamRecovery.throughputWatchdog.enabled` wygrywa; zobacz uwagę dotyczącą pierwszeństwa env-vs-dashboard na górze tego przewodnika); okno, rozgrzewka, minimalna szybkość i minimalna mierzalna moc są ograniczone przez normalną warstwę normalizacji ustawień odporności.

Po włączeniu przerwanie watchdoga jest stosowane tylko do aktywnej próby przesyłania danych. Przed jakimikolwiek bajtami widocznymi dla klienta istniejąca ścieżka wczesnego odzyskiwania dla tego samego konta może ponownie otworzyć próbę. Po zatwierdzeniu strumień nigdy nie jest odtwarzany na ślepo; tylko istniejąca bezpieczna umowa kontynuacji strumienia środkowego może wszyć przyrostek. Finalizacja pozostaje jednorazowa, więc rozliczanie użycia i wydanie semafora nie są duplikowane.

---

## 7. Ponowne oświadczenie o statusie upstream (błędy w przydziałach)

**Zakres:** jedna bramka nadrzędna, która zgłasza tymczasowe wyczerpanie przydziału z nieprawidłowym statusem HTTP.

**Zamiar:** popraw mylącą klasyfikację statusu BEFORE, aby dalsi konsumenci (silnik rezerwowy, agregacja kombinacji, odpowiedź skierowana do klienta) zobaczyli prawdziwy charakter niepowodzenia, który można ponowić.

Niektóre bramy sygnalizują wyczerpanie przydziału TEMPORARY statusem HTTP, którego nie można powtórzyć. `agentrouter.org` zwraca `403` (czasami `400`) z chińską treścią (`用户额度不足` / `额度不足`) zamiast standardowego `429`. Klienci tacy jak Claude Code traktują `403` jako trwałe i przerywają sesję, a bez korekty silnik awaryjny zaklasyfikowałby je jako `AUTH_ERROR` zamiast zdarzenia quota.

**Realizacja:**

- Rejestr + matcher: `open-sse/config/upstreamStatusRestatement.ts` — lista reguł dla poszczególnych dostawców (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), dopasowywana przez `applyStatusRestatement()`.
- Strona wywołania: blok `providerFailure:` w `open-sse/handlers/chatCore.ts` (około linii 3654), zaraz po tym, jak `parseUpstreamError()` analizuje odpowiedź nadrzędną zawierającą błąd ze statusem HTTP (`!providerResponse.ok`) i przed uruchomieniem jakiejkolwiek klasyfikacji, więc każdy dalszy konsument widzi poprawiony status. Błędy osadzone w strumieniu `200` SSE podążają oddzielną ścieżką późniejszego analizowania strumienia i są** nie** omawiany dzisiaj przez ten hak — to znane ograniczenie, jeszcze nie potrzebne w przypadku błędnego statusu agentroutera (który pojawia się jako błąd statusu HTTP ).
- Możliwość ponowienia próby: `429` znajduje się w `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`), więc przekształcony błąd niesie ze sobą prawdziwe okno ponawiania próby, zamiast pojawiać się jako martwy `403`.
- Syntetyczne `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) jest tylko tym, co mówi przekształcona odpowiedź** klient** ; sam wewnętrzny czas trwania cooldown/lockout połączenia — nie jest regulowany oddzielnie przez jakikolwiek mechanizm faktycznie obsługujący przekształcony błąd (eskalacja wycofywania połączenia Cooldown, §2, podstawowe `3s` dla dostawców kluczy API lub Model Lockout, §3, dla dostawców przydziału na model, takich jak agentrouter). Router może kwalifikować się do wewnętrznej ponawiania prób wcześniej niż okno 60-te, które ogłasza klientowi — zapas mocy, a nie błąd.

Błędy trwałe ( `无权访问模型` agentroutera — brak dostępu do tego modelu) są przekształcane NEVER : `excludeMarkers` zawetuje regułę nawet wtedy, gdy `textMarkers` trafi, więc błąd zachowuje swój pierwotny status i nic nie próbuje go powtarzać w nieskończoność. Reguła klasyfikacji pasującego dostawcy (`agentrouter-model-access-denied` w `open-sse/config/providerErrorRules.ts`: `reason: "auth_error"`, `scope: "model"`, zadeklarowany przez `6h` podstawowy czas odnowienia) jest konsultowana przez `checkFallbackError` (`open-sse/services/accountFallback.ts`) _przed_ ogólną kategorią apikey `FORBIDDEN` wczesny powrót, bramkowany na `honorsRuleLockScope(provider)` (#10334 — obecnie wyłączny dla agentroutera poprzez listę dozwolonych `HONORS_RULE_LOCK_SCOPE_PROVIDERS` w `providerErrorRules.ts`). Zadeklarowany przez regułę 6-godzinny czas odnowienia przepływa jako `fallbackResult.baseCooldownMs`, ale nadal zasila istniejącą wcześniej ścieżkę blokady przydziału dla poszczególnych modeli (`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`, niezmienione przez #10334 z wyjątkiem źródła czasu odnowienia): jest ograniczone do `mlSettings.maxCooldownMs` operatora (domyślnie `1_800_000ms` / 30min), jak każdy inny model blokady, a _powód trwałej blokady_ pozostaje istniejącym wcześniej zakodowanym na stałe `"forbidden"`, a nie `"auth_error"` — reguły, honorowany jest tylko czas odnowienia, a nie ciąg znaków powodujący. Samo połączenie pozostaje aktywne; modele rodzeństwa na tym samym połączeniu pozostają nienaruszone.

Przekształcone błędy przydziału (`额度不足`) osiągają regułę dostawcy w środowisku produkcyjnym (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope: "connection"`, brak zadeklarowanego przestoju własnego — obowiązuje domyślne skalowane wycofywanie warstwy trwałości). Ponieważ #10334, `scope` na `ProviderErrorRuleMatch` IS zużywane od końca do końca, ale** tylko** dla dostawców znajdujących się na liście dozwolonych `HONORS_RULE_LOCK_SCOPE_PROVIDERS` (dziś `providerErrorRules.ts` — tylko `"agentrouter"`, bramkowane przez `honorsRuleLockScope()`). Dla każdego innego dostawcy `scope` pozostaje informacją, dokładnie tak jak wcześniej #10334. `checkFallbackError` wyświetla zakres dopasowanej reguły jako `fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()` (`src/sse/services/auth.ts`) to wspólna ochrona, która potwierdza, że `ruleScope` jest naprawdę bezpieczny do honorowania jako sygnał samonaprawiający się obejmujący całe połączenie (zakres `"connection"`, powód `quota_exhausted`, nigdy `permanent`, nigdy `creditsExhausted` — obrona przed przyszłym parowaniem reguł zakres `"connection"` ze stałym stanem konta). Dwóch konsumentów nazywa to:

- **Trwałość** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): zamiast wpadać w dostawcę przejścia** na model** gałąź blokady (agentrouter to `passthroughModels: true` → `hasPerModelQuota()` zwraca `true`), stosuje się a** tymczasowe opóźnienie połączenia** — `testStatus: "unavailable"` + `rateLimitedUntil`, nigdy status terminala (`credits_exhausted`/`banned`/`expired`) — więc połączenie zostanie automatycznie odzyskane po upłynięciu czasu odnowienia, zamiast wymagać ręcznego resetowania poświadczeń. Pomijane w przypadku połączeń z `disableCooling: true` (#2997): ta rezygnacja pomija również blokadę poszczególnych modeli, więc połączenie pozostaje trasowane (patrz „Rezygnacja z chłodzenia dla każdego połączenia” poniżej).
- **Routing kombinowany tego samego żądania** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): ten sam strażnik zaznacza połączenie z zestawem `exhaustedConnections` w pamięci, oznaczonym kluczem `${provider}:${connectionId}`. Pomija to tylko pozostały cel SAME-REQUEST, który _sam już przenosi dokładnie ten sam `connectionId`_ na swoim własnym obiekcie docelowym (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` przed wyszukiwaniem `exhaustedConnections` ) — zwykła kombinacja listy modeli, w której rodzeństwo celów nie ma własnego przypiętego `connectionId`, a jeden jest rozstrzygany tylko na żądanie z nagłówka `X-OmniRoute-Selected-Connection-Id` odpowiedzi, nigdy nie trafia w ten kluczowy mecz. W tym typowym przypadku prawdziwą ochroną przed ponownym wykorzystaniem właśnie wyczerpanego konta przez pozostałą nogę jest NOT ten zestaw — jest to warstwa trwałości powyżej ( `rateLimitedUntil` połączenia jest teraz w przyszłości) w połączeniu z tym samym zabezpieczeniem tłumiącym `transientRateLimitedProviders` w przypadku awarii (patrz „Projekt dwuetapowy” i komentarz do kodu gałęzi `isAgentrouterConnectionQuotaScope` w `targetExhaustion.ts`): przy tym zestawie pozostawionym nieoznaczonym, `combo.ts` `allowRateLimitedConnection` force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) czy NOT włącza się dla pozostałych nóg dostawcy, więc filtr `rateLimitedUntil` wyboru poświadczeń (`src/sse/services/auth.ts:1238`) jest honorowany normalnie, a pozostała część albo wybiera inne, wciąż kwalifikujące się połączenie agentrouter, albo kończy się niepowodzeniem bez dostępnych poświadczeń. — nie wymusza powrotu do połączenia, które właśnie ostygło.

### Projekt dwuetapowy: przekształcenie statusu, następnie klasyfikacja

Przekształcenie statusu (`upstreamStatusRestatement.ts`) i reguły klasyfikacji dostawców (`open-sse/config/providerErrorRules.ts`, `providerRuleRegistry`) to oddzielne rejestry, które uwzględniają identyfikator dostawcy i znaczniki tekstowe, ale działają w różnych miejscach i służą różnym celom: przekształcenie zapisuje na nowo status HTTP na początku `chatCore.ts`; reguły klasyfikacji wybierają rezerwowe `reason` i blokują `scope` (`model` / `provider` / `connection`) wewnątrz `checkFallbackError()` (`open-sse/services/accountFallback.ts`).

Reguły klasyfikacji widzą tylko pełny błąd** tekst** (potrzebne do dopasowania znaczników treści, takich jak `额度不足`) dla dostawców wymienionych na liście dozwolonych `FULL_TEXT_RULE_PROVIDERS` w `providerErrorRules.ts` — obecnie tylko `"agentrouter"`. Dla każdego innego** wbudowany katalog** dostawca, `checkFallbackError` przekazuje `getProviderErrorRuleMatch` tylko błąd strukturalny (`{code, type}`), który jest wystarczający dla reguł header/status/code-based, ale nie uwzględnia znaczników tekstu podstawowego. Pomocnik `resolveRuleMatchBody()` dokonuje tego wyboru: pełny tekst błędu dla dostawców z listy dozwolonych, w przeciwnym razie błąd strukturalny. Dodanie a** wbudowany** dostawca do `FULL_TEXT_RULE_PROVIDERS` jest wyraźną zgodą na dostawcę — Istnieje tak, że domyślna ścieżka dla każdego dostawcy spoza listy pozostaje niezmieniona bajt po bajcie.

`scope` reguły (`model` / `provider` / `connection`) jest oddzielną opcją opt-in od `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` wyświetla ją tylko jako `fallbackResult.ruleScope`, a dalsi konsumenci honorują ją tylko jako coś innego niż etykietę informacyjną, dla dostawców na liście dozwolonych `HONORS_RULE_LOCK_SCOPE_PROVIDERS` w tym samym pliku (bramka przez `honorsRuleLockScope()` — dzisiaj tylko `"agentrouter"`). Zobacz „Przekształcone błędy przydziału” powyżej, aby dowiedzieć się, co faktycznie robi dopasowanie `scope: "connection"` gdy dostawca znajduje się na tej liście dozwolonych.

**#11104 — Reguły zadeklarowane przez operatora omijają obie listy dozwolonych.** Operator może zadeklarować regułę dla każdego dostawcy w czasie wykonywania poprzez `settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) bez edytowania tego pliku. Bramkowanie reguły operatora za listami dozwolonych `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — mającymi na celu ochronę** domyślny** zachowanie wbudowanych reguł katalogowych — spowodowałoby, że mechanizm ustawień byłby obojętny dla każdego dostawcy z wyjątkiem tych już tam wymienionych, ponieważ zadeklarowanie reguły jest już wyraźną zgodą operatora. Zarówno `resolveRuleMatchBody()` jak i `honorsRuleLockScope()` najpierw sprawdzają `hasOperatorRuleForProvider()` : dostawca z regułą operatora otrzymuje surowy tekst błędu i zadeklarowany `scope` jest honorowany, niezależnie od tego, czy pojawia się on również na którejkolwiek liście dozwolonych.

**Zasady zadeklarowane przez operatora** (`OperatorProviderErrorRule`): każda reguła ma opcjonalny `status` i opcjonalny `match` (zwykły podciąg tekstu błędu, nie rozróżniający wielkości liter, nigdy RegExp, więc nie może spowodować ReDoS) i musi ustawić co najmniej jeden z dwóch. Gdy oba są ustawione, są one wykonywane metodą AND; pominięte pole pasuje do czegokolwiek, więc `{match: "insufficient_quota"}` pasuje do dowolnego statusu niosącego ten kod. Pierwsza pasująca reguła wygrywa. `cooldownMs` przyjmuje do 30 dni; łącznie maksymalnie 50 reguł.

**Domyślne ustawienia catch-all** (`settings.providerErrorDefaults`, opt-in, set poprzez `setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}` z `cooldownMs` od 1 minuty do 30 dni. Wartość domyślna ma zastosowanie tylko wtedy, gdy nie pasuje żadna reguła operatora ani żadna wbudowana reguła katalogu i tylko w przypadku błędów 402, 403, 408, 429 i 5xx. Błędy kształtu żądania (400, 404, 409, 413, 422) i same kody 401 zachowują własną obsługę. W przypadku braku wyraźnego `reason` przyczyna wynika ze statusu, w taki sam sposób, w jaki robi to `classifyError`. Deklarowanie wartości domyślnej liczy się jako reguła operatora dla `hasOperatorRuleForProvider()`, więc jego `scope` (domyślne `"connection"`) jest honorowane. Efektywny czas odnowienia ustawienia domyślnego to dłuższy czas `cooldownMs` i wskazówka dostawcy dotycząca ponownej próby (`Retry-After`, `x-ratelimit-reset` lub wskazówka dotycząca resetowania w treści, ta sama wskazówka, którą honoruje silnik, gdy włączone jest ustawienie czasu odnowienia połączenia „użyj wskazówek dotyczących ponownej próby w górę”), więc ustawienie domyślne może rozciągnąć krótką wskazówkę dotyczącą ponownego uruchomienia, ale nigdy nie skraca prawdziwego resetu. Jawna reguła operatora zachowuje dokładny `cooldownMs`. Ani reguła, ani ustawienie domyślne nie omijają zabezpieczeń czasu odnowienia połączenia w `markAccountUnavailable`: aktywny, dłuższy czas odnowienia nigdy nie jest skracany, a status terminala nigdy nie jest nadpisywany. Wbudowane detektory tekstu, które działały wcześniej w `checkFallbackError` (wyczerpane kredyty, dzienny limit, dezaktywowane konto) nadal mają pierwszeństwo dla własnych fraz.

**Znana luka — `providerRuleRegistry` nigdy nie jest konsultowana w przypadku HTTP 400.** Gałąź `checkFallbackError` `BAD_REQUEST` klasyfikuje status 400 całkowicie poprzez własne tablice wzorców (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS` itp. w `accountFallback.ts`) i powraca przed osiągnięciem gałęzi `configuredRule`/`getProviderErrorRuleMatch` powyżej. Wbudowana reguła katalogu (lub reguła operatora) z `status: 400` jest poprawna składniowo, ale nigdy nie zostanie uruchomiona. Żadna istniejąca reguła nie ma obecnie wartości docelowej 400, więc — nie ma wpływu na nic w produkcji, ale przyszła reguła 400 wymaga najpierw dotknięcia tej gałęzi, co jest większą zmianą niż dodanie reguły (przeklasyfikowuje 400 dla każdego dostawcy już opierającego się na zachowaniu tablicy wzorców) i nie mieści się w zakresie dodania reguły dla jednego dostawcy.

### Dodanie nowej bramy błędnie informującej o przydziałach

1. Zarejestruj jedną tablicę reguł w `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`). Zachowaj specyficznego dla dostawcy `textMarkers` ; nigdy nie używaj ponownie ogólnych angielskich zwrotów, które kolidują z `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Opcjonalnie zarejestruj reguły klasyfikacji w `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`), aby wybrać odpowiedni zakres blokady (`connection` dla limitu dla całego konta, `model` dla błędów poszczególnych modeli). Ten krok ma zastosowanie tylko w środowisku produkcyjnym dla dostawców, których reguły wymagają pełnego tekstu błędu (znaczniki treści): dodaj identyfikator dostawcy do `FULL_TEXT_RULE_PROVIDERS` w tym samym pliku — w przeciwnym razie `checkFallbackError` przekazuje regule tylko ustrukturyzowany błąd `{code, type}`, a reguła tekstu treści nigdy nie będzie pasować do bieżącego ruchu. Reguły pasujące wyłącznie do `status`/`headers` (takie jak Opencode lub Minimax) nie wymagają tej zgody. Oddzielnie, jeśli reguła deklaruje `scope: "connection"`, a intencją jest rzeczywisty czas odnowienia całego połączenia plus pominięcie kombinacji tego samego żądania (a nie tylko etykieta informacyjna), dodaj identyfikator dostawcy do `HONORS_RULE_LOCK_SCOPE_PROVIDERS` w tym samym pliku — to właśnie bramuje zużycie `isAgentrouterConnectionQuotaScope()` -style w `markAccountUnavailable()` (`src/sse/services/auth.ts`) i `applyComboTargetExhaustion()` (`open-sse/services/combo/targetExhaustion.ts`); bez niego `scope` nadal przepływa przez `fallbackResult.ruleScope`, ale nic na niego nie działa.
3. Dodaj testy jednostkowe odzwierciedlające `tests/unit/upstream-status-restatement.test.ts` i `tests/unit/agentrouter-error-rules.test.ts` (w tym nietrwałe / niekredytowe osłony wyczerpane i —, jeśli dostawca potrzebuje listy dozwolonych — test potwierdzający, `resolveRuleMatchBody()` zwraca pełny tekst tylko dla tego dostawcy).

Nie są potrzebne żadne zmiany w `chatCore.ts`, `classifyError` ani combo .

#### Zamek kubełkowy wyjściowy (#10880)

Dostawcy `EGRESS_BUCKETED_LOCK_PROVIDERS` (rodzina opencode) są traktowani jako #9611— : status-429 sklasyfikowany `quota_exhausted`** Lub** `rate_limit_exceeded` schładza każde połączenie z rodziny dozwolonych, którego ostatnie znane wyjście IP pasuje do nieudanych połączeń, zanim rotacja będzie mogła je wypróbować — unikając połączeń wychodzących N-1 z gwarantowaną nieudaną próbą (ten sam kształt co #10460/#10525). `rate_limit_exceeded` jest zawarte celowo: na ścieżce `markAccountUnavailable` reguły specyficzne dla opencode nigdy nie są zgodne (żadne headers/body nie jest przekazywane do `checkFallbackError`, opencode nie w `FULL_TEXT_RULE_PROVIDERS`), więc 429, którego treść zawiera tekst limitu subskrypcji („osiągnięto miesięczny limit wykorzystania”), jest klasyfikowany `quota_exhausted` przez rezerwowy tekst przydziału (`buildSubscriptionQuotaFallback`, `accountFallback.ts`; 1h cooldown) zanim reguła `status_429` zostanie kiedykolwiek osiągnięta — podczas gdy limit bez tekstu 429 (zwykłe ograniczenie szybkości) klasyfikuje za pomocą reguły `status_429` jako `rate_limit_exceeded` i nadal chłodzi rodzinę IP. Dla dostawcy znajdującego się na liście dozwolonych limit szybkości transmisji IP jest tym samym sygnałem, co wyczerpanie limitu. Uczciwe granice:

- **Najlepszy wysiłek** : blokada rozpoznaje ostatnie znane `egress_ip` połączenia z `proxy_logs` (okno 24-godzinne, synchroniczne, bez pamięci podręcznej). Zimna pamięć podręczna (wyjście IP nigdy nie sondowane) lub brak wiersza → uszkodzone połączenie jest nadal chłodzone przez gałąź (zarejestrowane jak dzisiaj), tylko żadne rodzeństwo nie jest zablokowane.
- **Nigdy terminal** : czas odnowienia to okno odnawiania limitu (`testStatus: "unavailable"`); stan trwały nigdy nie jest wyprowadzany z sygnału na poziomie IP. połączenia `disableCooling` całkowicie pomijają gałąź.
- **Zablokuj zmiany szczegółowości dla rodziny znajdującej się na liście dozwolonych** : jest to zmiana zakresu, a nie tylko optymalizacja rodzeństwa. opencode jest dostawcą `passthroughModels`, więc przed tą gałęzią 429 powodowało blokadę dla każdego MODELU; teraz generuje czas odnowienia połączenia —, w tym dla operatora uruchamiającego pojedyncze połączenie bez żadnego rodzeństwa. To jest szczegółowość, którą tabela reguł opencode już deklaruje jako poprawną (`scope: "connection"`, `providerErrorRules.ts`), nigdy dotąd nie honorowaną, ponieważ opencode nie jest w `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Gałąź sama zapisuje czas odnowienia uszkodzonego połączenia + `backoffLevel`, odzwierciedlając gałąź agentrouter o zasięgu połączenia i zwraca — blok dla poszczególnych modeli, a ogólna ścieżka poniżej nigdy nie została osiągnięta.
- **Kombinacja w zestawie** : podobnie jak gałąź agentrouter, zakres celowo ignoruje obniżenie wersji `persistUnavailableState`/`isCombo`, które wywołujący kombi ma zastosowanie do 429. Blokada według modelu nie jest słabszą formą tego zakresu, jest to zła jednostka: nie mówi nic o wyczerpaniu IP, więc rotacja kombinacji będzie powodowała wypalanie jednego gwarantowanego wywołania zakończonego niepowodzeniem na rodzeństwo.
- **Bezpieczeństwo rodzeństwa** : rodzeństwo już terminalne (banned/credits_exhausted) lub już mające dłuższy czas odnowienia nigdy nie jest nadpisywane.
- **Ekskluzywna lista dozwolonych** : poszerzenie `EGRESS_BUCKETED_LOCK_PROVIDERS` jest wyraźną decyzją właściciela; brak ogólnego okablowania (wzór #10334/#10419). Zapytanie rodzeństwa wiąże tę samą listę dozwolonych, zamiast powtarzać ją jako literał SQL, więc poszerzenie jej pozostaje zmianą o jedną linię.
- **Wyjście IP obrót, w obu kierunkach** : okno wyszukiwania (24h) jest znacznie szersze niż pamięć podręczna wychodzącego adresu IP TTL (5 minut), więc „ostatni znany IP” to historia, a nie stan bieżący. Jeśli serwer proxy połączenia został obrócony w oknie, blokada może** chybić** rzeczywiście współdzielony IP (zapisany IP jest nowym, niewyczerpanym) — i symetrycznie może** fajne rodzeństwo, które od tego czasu się odwróciło** z wyczerpanego IP. Drugi przypadek kosztuje to rodzeństwo jedno okno odnowienia; oba są akceptowanymi limitami najlepszego wysiłku w przypadku wyszukiwania opartego na historii.
- **Koszt** : dwa ograniczone skany `proxy_logs` (filtrowane przez okno przez `idx_pl_timestamp`), tylko przy częstotliwości 429. Brak nowego indeksu (migracja 134 YAGNI). Mierzone na egzemplarzu DB o umiarkowanym rozmiarze, poruszającym się w rzeczywistym ruchu; instancja o dużej przepustowości przechowuje proporcjonalnie więcej wierszy w tym samym oknie.

---

## Inne cechy odporności

- **22 strategie routingu** (priorytet, ważony, działanie okrężne, przekaźnik kontekstowy, pierwsze wypełnienie, p2c, losowy, najrzadziej używany, zoptymalizowany pod względem kosztów, uwzględniający resetowanie, okno resetowania, pierwszy wygaśnięcie, zapas, ważony przydziałami, ściśle losowy, auto, lkgp, zoptymalizowany kontekstowo, zoptymalizowany pod kątem pamięci podręcznej, fusion, potok, jev) — patrz [AUTO-COMBO.md](../routing/AUTO-COMBO.md).
- **Routing uwzględniający resetowanie** (v3.8.0) — nadaje priorytet połączeniom według czasu resetowania przydziału.
- **Degradacja trybu tła** — żądanie Responses API, które przechodzi przez ukończenie czatu, traci `background: true` i kończy się synchronicznie, z ostrzeżeniem w dzienniku. Dostawcy korzystający bezpośrednio Responses API jeszcze go nie obsługują: zobacz [Rozwiązywanie problemów](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Dynamiczne wykrywanie ograniczeń narzędzia** — wycofuje dostawców, gdy osiągnięto limity liczby narzędzi.
- **Awaryjny powrót** — kontrolowana przez `OMNIROUTE_EMERGENCY_FALLBACK`; operatorzy mogą go zastąpić na stronie Flagi funkcji bez ponownego uruchamiania. Cele kombinowane i sondy automatyczne (test konta w panelu kontrolnym, test kombinowany na żywo, oceny) nigdy tego nie uwzględniają, więc test zgłasza własny błąd testowanego konta.

---

## Kiedy sama OmniRoute jest nieosiągalna

Wyłącznik dostawcy, czas schładzania połączenia i blokada modelu działają wewnątrz bramy. Jeśli klient nie może połączyć się z bramą, pojawia się błąd połączenia. OmniRoute nie może przechwycić tej awarii. Klient decyduje, czy ponowić próbę i jaki komunikat wyświetlić.

OmniRoute szybko zawodzi i nie dostarcza automatycznego powrotu po stronie klienta. Wysyłanie żądań bezpośrednio do dostawcy, gdy brama jest wyłączona, powoduje pominięcie budżetów, kluczowych zasad, barier ochronnych i dzienników żądań, a także powoduje obciążenie własnego konta dostawcy użytkownika bez powiadomienia. Aby używać klienta bez OmniRoute, przełącz go jawnie:

- `omniroute config disconnect claude` (lub `codex`) kieruje klienta z powrotem do jego własnego dostawcy. Działa z zatrzymaną bramą: edytuje tylko plik konfiguracyjny klienta i ponownie wykorzystuje kopie zapasowe w `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (lub `codex`) kieruje klienta z powrotem do OmniRoute z ustawieniami zapisanymi podczas połączenia.

- `GET /api/health` sprawdza żywotność bez uwierzytelniania.
- `GET /api/health/ping` sprawdza gotowość, w tym czy baza danych odpowiada.
- `GET /api/monitoring/health` zapewnia uwierzytelnionym rozmówcom głębszy przegląd stanu zdrowia.
- `omniroute launch <tool>` sprawdza `/api/monitoring/health` przed uruchomieniem klienta. Może automatycznie uruchomić bramę lokalną. W przypadku `--no-start` nieosiągalna brama skutkuje `GatewayUnreachable` i kodem wyjścia `69`.

Aby odłączyć klienta od OmniRoute, wykonaj polecenie [Przywróć konfigurację klienta](../guides/UNINSTALL.md#revert-client-configuration).

---

## Debugowanie

- Combo ważone (weighted) odpowiada `503 all_targets_cooling_down` (nagłówek `Retry-After` ustawiony, `diagnostics.excluded` zawiera każdy cel z `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → pula jest skonfigurowana i połączona, każdy cel jest po prostu wykluczony przez licznik odporności; ostrzeżenie `[COMBO] Weighted selection: every target excluded before dispatch — …` podaje przyczyny i pozostałą liczbę sekund. Odpowiedź `404 no_executable_targets` z tego samego combo oznacza, że nie był zaangażowany żaden licznik odporności (nie ma nic do uruchomienia albo każde konto nie przeszło sondy dostępności). Zbudowane w `open-sse/services/combo/pinRecovery.ts` na podstawie wykluczeń zebranych w `targetResolution.ts`.
- Wszystkie klucze danego dostawcy są pomijane → sprawdź zarówno stan circuit breakera, ORAZ `rateLimitedUntil`/`testStatus` każdego połączenia.
- Dostawca trwale wykluczony po oknie resetu → kod odczytuje surowy `state` zamiast `getStatus()`/`canExecute()`.
- Jeden klucz zawodzi, inne powinny działać → wybierz wygaszanie połączenia (connection cooldown) zamiast circuit breakera.
- Zawodzi tylko jeden model → wybierz blokadę modelu (model lockout) zamiast wygaszania połączenia.
- Stan powinien odtwarzać się sam, ale tego nie robi → sprawdź, czy znacznik czasu nie jest z przyszłości, oraz ścieżkę odczytu, która odświeża wygasły stan. Stany trwałe wymagają ręcznej interwencji.

---

## Potwierdzona niedostępność modelu

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` jest domyślnie wyłączona i można ją włączyć bez ponownego uruchamiania. Dotyczy trwałych, jednoklawiszowych połączeń OpenAI i kompatybilnych połączeń z weryfikowalnymi zakończeniami czatu lub punktem końcowym odpowiedzi. Wyraźny HTTP 404 musi identyfikować dokładny model wysłany do źródła. Dwa niezależne żądania w ciągu 24 godzin potwierdzają brak tego połączenia, wersji, punktu końcowego i modelu. Potwierdzenie wygasa po 30 dniach od drugiej obserwacji. Pomyślna odpowiedź zaakceptowana dla tego samego zakresu czyści ją, a zmiany poświadczeń lub punktów końcowych nadają zaktualizowanemu połączeniu nową wersję. Sondy mogą nadal sprawdzać model, a ich awarie nie przyczyniają się do potwierdzenia.

Routing pomija potwierdzone cele i nadal może wybrać inne połączenie lub cel kombinowany. Jeśli żaden cel nie kwalifikuje się z powodu potwierdzonej nieobecności, czat bezpośredni zwraca `404 model_not_found`. Wygaśnięcie nigdy nie dostarcza `Retry-After` skierowanego do klienta. Widoczność katalogu i zwykłe czasy odnowienia są zarządzane oddzielnie.

<a id="runtime-state--agent-quick-reference"></a>

## Krótkie informacje o stanie środowiska wykonawczego agenta —

> Dosłownie przeniesiono z `AGENTS.md` → „Stan środowiska wykonawczego odporności” (PR #12743), więc przewodnik agenta pozostaje w budżecie kontekstowym wynoszącym 40 tys. Jest to skondensowany, skierowany do agenta widok powyższych sekcji; ponumerowane sekcje pozostają pełnymi odniesieniami.

OmniRoute ma trzy powiązane, ale różne mechanizmy tymczasowej awarii. Zachowaj ich zakres oddzielnie podczas debugowania zachowania routingu. Zobacz [3-warstwowy diagram odporności](../diagrams/exported/resilience-3layers.svg) (źródło: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ), aby zobaczyć mapę, którą można zobaczyć na pierwszy rzut oka.

### Wyłącznik automatyczny dostawcy

**Zakres** : cały dostawca, np. `glm`, `openai`, `anthropic`.

**Zamiar** : przestań wysyłać ruch do dostawcy, który wielokrotnie zawodzi na poziomie upstream/service, aby jeden niezdrowy dostawca nie spowalniał każdego żądania.

**Realizacja** :

- Klasa podstawowa: `src/shared/utils/circuitBreaker.ts`
- Czat okablowania gate/execution : `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Stan środowiska wykonawczego API: `src/app/api/monitoring/health/route.ts`
- Wspólne opakowania: `open-sse/services/accountFallback.ts`
- Tabela stanu trwałego: `domain_circuit_breakers`

**Stany** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: dozwolony jest normalny ruch.
- `DEGRADED`: awarie pasma wczesnego ostrzegania — przekroczyły próg degradacji, ale nie przekroczyły jeszcze progu przerwania; ruch nadal płynie, na deskach rozdzielczych pojawia się ostrzeżenie. Prawidłowy test połączenia lub ciche okno bez nowych awarii zwraca je do `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` ma okno).
- `OPEN`: dostawca jest tymczasowo zablokowany; osoby dzwoniące otrzymują odpowiedź z otwartym obwodem dostawcy lub routing kombinowany przeskakuje do innego celu.
- `HALF_OPEN`: upłynął limit czasu resetowania; zezwól na żądanie sondy. Sukces zamyka wyłącznik, porażka otwiera go ponownie.

**Domyślne** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, zużywane przez `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` w `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` w `src/sse/handlers/chatHelpers.ts`). Wyłącznik całego dostawcy działa na `circuitBreakerThreshold` / `circuitBreakerReset`:

| Profil    | degraduje się w | otwiera się o (`circuitBreakerThreshold`) | resetować (`circuitBreakerReset`) |
| --------- | --------------: | ----------------------------------------: | --------------------------------: |
| OAuth     |             `5` |                                       `8` |                             `60s` |
| klucz API |             `7` |                                      `12` |                             `30s` |

Profil `local` (awarie `2` / `15s`) również istnieje w `PROVIDER_PROFILES`, ale nie jest podłączony do wyłącznika: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) akceptuje tylko `oauth` lub `apikey`, a `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) zwraca jeden z tych dwóch (niezarejestrowani dostawcy dostają `apikey`).

`PROVIDER_PROFILES` definiuje również `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) i `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, gdzie wartości lokalne są obojętne z tego samego powodu co powyżej: zasilają one** Brama okna wyrażającego zgodę na globalny czas odnowienia dostawcy** (`PROVIDER_COOLDOWN_ENABLED`, domyślnie wyłączone) — wpis na poziomie dostawcy w `open-sse/services/providerCooldownTracker.ts` liczy się tylko jako chłodzenie po awariach `providerFailureThreshold` wewnątrz `providerFailureWindowMs`, a następnie chłodzi dla `providerCooldownMs`. Są NOT progi wyłącznika na żywo. — nie dostrajaj ich, oczekując zachowania wyłącznika. Każde ustawienie domyślne można zastąpić za pomocą `OMNIROUTE_PROVIDER_BREAKER_*` i `OMNIROUTE_CIRCUIT_BREAKER_*` env; tabela referencyjna dokładna w czasie wykonywania znajduje się w `docs/architecture/RESILIENCE_GUIDE.md`.

Tylko stany awarii na poziomie dostawcy powinny wyłączyć wyłącznik dostawcy:

```ts
(408, 500, 502, 503, 504);
```

Nie wyłączaj wyłącznika całego dostawcy w przypadku normalnych błędów account/key/model jak większość przypadków `401`, `403` lub `429`. Zwykle dotyczą one czasu odnowienia połączenia lub blokady modelu. Ogólny dostawca klucza API `403` powinien być możliwy do odzyskania, chyba że zostanie sklasyfikowany jako błąd terminala provider/account.

Wyłącznik wykorzystuje leniwe odzyskiwanie, a nie zegar działający w tle. Kiedy `OPEN` wygaśnie, odczyty takie jak `getStatus()`, `canExecute()` i `getRetryAfterMs()` odświeżają stan do `HALF_OPEN`, więc pulpity nawigacyjne i kreatory potencjalnych kombinacji nie wykluczają na zawsze wygasłego dostawcy.

### Czas odnowienia połączenia

**Zakres** : jeden dostawca connection/account/key.

**Zamiar** : tymczasowo pomiń jedno złe key/account, jednocześnie umożliwiając innym połączeniom tego samego dostawcy kontynuację obsługi żądań.

**Realizacja** :

- ścieżka Write/update : `src/sse/services/auth.ts::markAccountUnavailable()`
- Konto selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Obliczanie czasu odnowienia: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Ustawienia: `src/lib/resilience/settings.ts`

Ważne pola dotyczące połączeń dostawców:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Podczas wyboru konta połączenie jest pomijane, gdy:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Czasy odnowienia są również leniwe: gdy `rateLimitedUntil` jest w przeszłości, połączenie ponownie staje się możliwe. Po pomyślnym użyciu `clearAccountError()` czyści `testStatus`, `rateLimitedUntil`, pola błędów i `backoffLevel`.

Domyślne zachowanie w czasie oczekiwania na połączenie:

- Podstawowy czas odnowienia OAuth : `5s`.
- Czas odnowienia podstawowego klucza API: `3s`.
- Klucz API `429` powinien preferować wskazówki dotyczące ponownej próby w górę (`Retry-After`, resetowanie nagłówków lub możliwy do przeanalizowania tekst resetowania), jeśli są dostępne.
- Powtarzające się, możliwe do naprawienia awarie korzystają z wykładniczego wycofywania:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Ochrona przed piorunami zapobiega wielokrotnemu wydłużaniu czasu odnowienia lub podwójnemu zwiększaniu `backoffLevel` w przypadku jednoczesnych awarii tego samego połączenia.

Stany terminalne nie są okresami odnowienia. `banned`, `expired` (który staje się terminalem dopiero po N ograniczonych ponownych próbach przez `EXPIRED_RETRY_MAX`) i `credits_exhausted` mają pozostać niedostępne do czasu zmiany credentials/settings lub ich zresetowania przez operatora. Nie zastępuj stanów końcowych przejściowym stanem ochłodzenia.

### Blokada modelu

**Zakres** : dostawca połączenia + model +.

**Zamiar** : unikaj wyłączania całego połączenia, gdy tylko jeden model jest niedostępny lub ma ograniczone limity dla tego połączenia.

Przykłady:

- Dostawcy kwot na model zwracający `429`.
- Lokalni dostawcy zwracają `404` za jeden brakujący model.
- Błędy uprawnień mode/model specyficzne dla dostawcy, takie jak wybrane tryby Grok.

Blokada modelu żyje w `open-sse/services/accountFallback.ts` i pozwala temu samemu połączeniu nadal obsługiwać inne modele.

### Wskazówki dotyczące debugowania

- Jeśli wszystkie klucze dostawcy zostaną pominięte, sprawdź zarówno stan wyłącznika dostawcy, jak i `rateLimitedUntil`/`testStatus` każdego połączenia.
- Jeśli po oknie resetowania dostawca wydaje się trwale wykluczony, sprawdź, czy kod czyta surowe `state` zamiast używać `getStatus()`/`canExecute()`.
- Jeśli jeden klucz dostawcy zawiedzie, ale inne powinny działać, preferuj czas oczekiwania na połączenie zamiast przerywania dostawcy.
- Jeśli zawiedzie tylko jeden model, preferuj blokadę modelu zamiast czasu odnowienia połączenia.
- Jeśli stan powinien sam się odzyskać, powinien mieć przyszły limit czasu timestamp/reset i ścieżkę odczytu, która odświeża wygasły stan. Statusy stałe wymagają ręcznych zmian danych uwierzytelniających lub konfiguracji.

---

## Odciski TLS (fingerprinting) i tryb stealth

Ukrywanie specyficzne dla dostawcy (JA3/JA4, CCH, zaciemnianie) jest udokumentowane osobno — zobacz `docs/security/STEALTH_GUIDE.md` (git; nie jest kompilowane do `/docs`).

---

## Testy odporności (Faza 8 · Blok C)

Poza testami jednostkowymi logiki odporności, trzy testy sprawdzają środowisko uruchomieniowe w rzeczywistych warunkach obciążenia/awarii (wszystkie są integracyjne/nocne — żaden nie blokuje PR-ów):

| Test        | Co testuje                                                                                                                                                                                                        | Uruchomienie                           |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| Chaos       | Węzeł fałszywego upstreamu wstrzykuje rzeczywiste opóźnienia/resety/timeouty/503; sprawdza, czy circuit breaker otwiera się i odzyskuje oraz czy `checkFallbackError` klasyfikuje 503 jako odzyskiwalny fallback. | `RUN_CHAOS_INT=1 npm run test:chaos`   |
| Heap-growth | ~500 strumieni na `createSSEStream` pod `--expose-gc`; kończy się niepowodzeniem, jeśli sterta przekroczy dozwolony limit (strażnik OOM #3069).                                                                   | `npm run test:heap`                    |
| k6 soak     | Utrzymane obciążenie na `/api/monitoring/health`; progi p95/błędów.                                                                                                                                               | `k6 run tests/load/k6-soak.js` (nocny) |

Orkiestracja odbywa się przez `.github/workflows/nightly-resilience.yml` (cron + dispatch). W domyślnym `test:integration` testy chaos i heap pomijają się same (bez `RUN_CHAOS_INT`/`--expose-gc`).

---

## Zobacz także

- [Przewodnik po architekturze](./ARCHITECTURE.md) — Architektura systemu i mechanizmy wewnętrzne
- [Przewodnik użytkownika](../guides/USER_GUIDE.md) — Dostawcy, kombinacje, integracja z CLI
- [Silnik Auto-Combo](../routing/AUTO-COMBO.md) — Punktacja 16-czynnikowa, pakiety trybów
