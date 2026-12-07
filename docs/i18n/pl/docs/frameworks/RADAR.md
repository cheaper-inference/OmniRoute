# Radar Free-Model Catalog (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Źródło prawdy:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **Granica dowodów dotyczących usługi hostowanej:** opisane tutaj reguły po stronie serwera zostały zweryfikowane
> 2026-09-01 względem celowo prywatnego serwera Radar w dokładnej rewizji
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed`. Ta implementacja nie jest dystrybuowana w
> tym repozytorium OSS; dostępność usługi hostowanej pozostaje odrębnym stanem operacyjnym.

Radar jest **opcjonalnym dodatkiem**, który nakłada podpisany, świeżo opracowany katalog bezpłatnych modeli
na bazową wersję wydania (`FREE_MODEL_BUDGETS` w
`open-sse/config/freeModelCatalog.data.ts`). Istnieje, ponieważ sytuacja w warstwie bezpłatnej zmienia się
szybciej niż cykl wydań — dostawcy dodają, zmniejszają lub wycofują bezpłatne limity między
wydaniami, a bazowy katalog można odświeżać tylko wtedy, gdy zostaje wydana nowa wersja.

Katalog wydania jest dostępny bez dodawania gwiazdki w GitHubie. Radar odświeża limity i
status podczas odczytu oraz może dodawać nowo odkryte modele między wydaniami. Operatorzy
mogą lokalnie ukrywać i przywracać modele. Zobacz [Reguły scalania nakładki podczas odczytu](#read-time-overlay-merge-rules).

---

## Stan dostarczania

| Obszar            | Zachowanie klienta                                                                                                                                                                |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Podpisany katalog | `RADAR_ENABLED` udostępnia Radar. Włączenie funkcji rozpoczyna pobieranie po stronie serwera z weryfikacją Ed25519, lokalnym buforowaniem i nadpisaniami modeli w czasie odczytu. |
| Linki polecające  | Oddzielny podpisany kanał dostarcza stałe linki i kampanie według własnego harmonogramu odświeżania.                                                                              |
| Promocje          | Podpisany kanał dostarcza stronę Promocje. Karty wyświetlają kwotę, warunki, daty i stan weryfikacji.                                                                             |
| Intel             | Oddzielny podpisany kanał dostarcza rankingi, aktualność katalogu i zmiany w katalogu. Strona Radar zawiera link do Intel, gdy pamięć podręczna jest dostępna.                    |
| CLI               | Polecenia `omniroute radar status` i `omniroute radar sync` korzystają z lokalnego interfejsu API.                                                                                |

---

## Czytnik publicznych ogłoszeń

Ogólny czytnik ogłoszeń jest niezależny od flagi funkcji Radar. Pulpit Strona główna i przeglądarka
Changelog pobierają publiczny plik `news.json` repozytorium za pomocą zwykłego żądania `GET` do
`NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`). Nie wysyłają ustawienia Radar, monitu,
konfiguracji dostawcy, rekordu użycia ani lokalnego stanu odrzucenia.

Plik `news.json` korzysta z zamkniętego schematu v2 zaimplementowanego przez `parseNewsPayload()`:

- `schemaVersion: 2` i ograniczona kolekcja `items[]`;
- stabilne, unikalne wartości `id` ogłoszeń;
- jawne pola `active` i `publishedAt` w formacie ISO;
- wymagana treść w języku angielskim z opcjonalną treścią zlokalizowaną;
- opcjonalne łącza HTTPS niewymagające poświadczeń oraz ikona z listy dozwolonych;
- wybór najnowszego aktywnego ogłoszenia, awaryjne użycie języka angielskiego oraz lokalne odrzucenie
  według identyfikatora.

Parser tymczasowo akceptuje dawny pojedynczy kształt `{ active, title, message, ... }`, aby
starsze forki mogły przeprowadzić migrację bez uszkodzonego widoku Changelog. Nieprawidłowe kanały
są nieaktywne. Wpis dotyczący uruchomienia Radar jest dostarczany z wartością `active: false`;
zmiana jej na `true` jest oddzielnym działaniem wydawniczym po scaleniu i wdrożeniu i nie zmienia
`RADAR_ENABLED` ani niezależnej zgody na synchronizację kanału.

### Ważność i wygaśnięcie (v3, opcjonalne)

Przy włączonej fladze funkcji `ANNOUNCEMENT_SEVERITY_ENABLED` (domyślnie wyłączonej) czytnik
rozumie również reprezentację v3 tego samego kanału, publikowaną w pliku
`public/announcements/v3.json` (`NEWS_V3_JSON_URL` w `src/shared/utils/releaseNotes.ts`). Przy
wyłączonej fladze pulpit odczytuje wyłącznie `news.json`, dokładnie jak opisano powyżej, i nigdy
nie żąda pliku v3.

`parseSeverityNewsPayload()` sprawdza zamknięty schemat v3:

- `schemaVersion: 3`, te same pola elementów co w v2, a ponadto wymagana wartość `severity` równa
  `info`, `warning` lub `critical` oraz opcjonalne `expiresAt` (data i czas w formacie ISO, późniejsze
  niż `publishedAt`);
- wpis `critical` musi zawierać `expiresAt`; nie ma modalnego okna blokującego, wpis krytyczny jest
  wyróżnionym banerem, który można odrzucić;
- te same ograniczenia co w v2: unikalne identyfikatory, łącza HTTPS niewymagające poświadczeń,
  ikona z listy dozwolonych oraz wymagana treść w języku angielskim.

Zasady odczytu (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- żądanie v3 jest żądaniem `GET` niewymagającym poświadczeń, z limitem rozmiaru w bajtach (64 KiB)
  i limitem czasu (5 s);
- prawidłowy kanał v3 jest nadrzędny, także gdy jest pusty, więc wycofanie opublikowane w v3 nie
  powoduje ponownego wyświetlenia wpisu v2; niedostępny, zbyt duży lub nieprawidłowy plik v3
  powoduje powrót do `news.json`;
- v2 i dawny pojedynczy kształt zachowują swoje działanie i są odczytywane jako `info`;
- wpis jest widoczny, gdy `publishedAt <= now < expiresAt`; pulpit ponownie ocenia stan w chwili
  następnej publikacji lub wygaśnięcia (`nextNewsTransitionMs()`), dzięki czemu ogłoszenie
  ograniczone czasowo opuszcza otwartą stronę bez ponownego ładowania ani nowego żądania;
- Strona główna wyświetla jedno ogłoszenie, uporządkowane według ważności, a następnie daty, pomijając
  odrzucone identyfikatory (odrzucenie pozostaje przypisane do identyfikatora); karta wiadomości
  Changelog zachowuje kolejność chronologiczną i podaje ważność każdego wpisu.

Plik v3 musi zachowywać te same identyfikatory i stan aktywacji co `news.json` (wpisy Radar pozostają
`active: false`); wymusza to `tests/unit/news-feed-contract.test.ts`.

---

<a id="flag-radar_enabled-default-off"></a>

## Flaga: `RADAR_ENABLED` (ekrany włączone domyślnie; synchronizacja wymaga wyrażenia zgody)

Flaga funkcji `RADAR_ENABLED` domyślnie wyświetla ekrany Radar
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, kategoria `policies`,
`defaultValue: "true"`). Pobieranie danych wymaga odrębnej zgody.

**Gdy flaga jest jawnie wyłączona:**

- Odczyty i zapisy interfejsu API Radar zwracają `404` przed uwierzytelnieniem, w tym lokalne punkty końcowe stanu modelu.
- Strony katalogu Radar, kombinacji, ofert i Intel renderują `notFound()`.
  Przeprowadzana konfiguracja wyświetla komunikat o wyłączeniu flagi, gdy próbuje załadować dostawcę.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) zwraca niezmodyfikowaną bazę początkową —
  tę samą liczbę wpisów, te same wartości, a każdy wpis ma oznaczenie `origin: "baseline"` —
  i nigdy nie odczytuje pamięci podręcznej kanału danych.
- Każdy moduł synchronizacji zwraca `{ status: "disabled" }` przed nawiązaniem połączenia z usługą kanału danych.

---

## Synchronizacja danych to osobna opcja — zobowiązanie dotyczące prywatności

Zgoda na synchronizację jest przechowywana w `radar_settings.opt_in` (`src/lib/db/radar.ts`,
migracja `136_radar_cache_settings.sql`). `syncRadar()` sprawdza flagę i zgodę przed nawiązaniem kontaktu z usługą feedów:

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

Przed wyrażeniem zgody harmonogram pozostaje nieaktywny, katalog udostępnia bazową wersję wydania, a czytniki feedów nie udostępniają danych ani metadanych z pamięci podręcznej.

Gdy flaga i zgoda są włączone, synchronizacja po stronie serwera pobiera opublikowane feedy Radar przez HTTPS. Żądanie katalogu używa `x-omniroute-radar-schema: 2`. Operatorzy samodzielnie hostujący usługę mogą publikować osobno podpisany artefakt v1 dla klientów, które pomijają nagłówek schematu.

Usługa feedów widzi źródłowy adres IP. Jeśli autoryzujesz [odblokowanie gwiazdki](#star-unlock), OmniRoute wysyła token GitHub do Radar wyłącznie w celu zweryfikowania gwiazdki. Przy każdej synchronizacji katalogu, promocji, ofert lub Intel wysyła przechowywane poświadczenie, które zawiera identyfikator użytkownika GitHub i login. Żądania dotyczące stanu oraz poleceń polecających nie zawierają tego poświadczenia.

Synchronizacja Radar nigdy nie wysyła promptów, odpowiedzi, konwersacji, danych uwierzytelniających dostawców, ruchu modeli, czasu działania, opóźnień ani lokalnej konfiguracji dostawców. OmniRoute weryfikuje każdą odpowiedź feedu przed zapisaniem jej zawartości w pamięci podręcznej. Zobacz [model bezpieczeństwa](#security-model).

Harmonogram sprawdza katalog, starsze oferty i Intel mniej więcej raz dziennie. W przypadku tych feedów zgodna wersja może odnowić `fetchedAt` bez zastępowania zawartości pamięci podręcznej. Okna ważności poleceń polecających i promocji trwają sześć godzin. Polecenia polecające mogą być również odświeżane podczas odczytu. Wyłączenie synchronizacji usuwa podpisane pamięci podręczne feedów, poświadczenie gwiazdki i token GitHub. Lokalne zastąpienia modeli zostają zachowane.

---

## Zasady dostępu i bezpieczeństwa wyświetlane przed wyrażeniem zgody

Nieaktywna tablica wyświetla zasady dostępu do synchronizacji i prywatności przed
przyciskiem wyrażenia zgody. Zobacz [Odblokowanie gwiazdą](#star-unlock), aby poznać
zasady dostępu serwera kanału. Promocje z datą zakończenia wygasają w czasie
przekazanym w kanale.

---

## Aktywacja kompleksowa i konfiguracja z przewodnikiem

1. Otwórz `/dashboard/radar` i wybierz **Keep the catalog updated** albo zaakceptuj
   aktualizacje na żywo na stronie `/dashboard/free-tiers`. Obie czynności zapisują zgodę za pomocą
   `POST /api/radar/settings` i `{ optIn: true }`.
2. Poczekaj, aż strona zsynchronizuje katalog, albo wybierz **Sync now**, a następnie potwierdź wyświetlaną
   wersję i czas pobrania. Uwierzytelnione żądanie `GET /api/radar/status` pokazuje zgodę oraz stan pamięci podręcznej
   każdego źródła. `POST /api/radar/sync-all` może odświeżyć wszystkie źródła.
3. Otwórz `/dashboard/radar/setup?provider=<provider>` i postępuj zgodnie z przewodnikiem konfiguracji dostawcy. Zapisz połączenie za pomocą panelu dostawców, wróć do Radaru i wybierz **Test connection**.
4. Otwórz `/dashboard/radar/combos`, gdy aktywne będą połączenia ze zgodnymi dostawcami.
   Przejrzyj sugerowaną rodzinę i utwórz zestaw.
5. Odśwież Radar i stronę konfiguracji, aby potwierdzić, że zgoda, katalog w pamięci podręcznej oraz
   połączenie z dostawcą zostały zachowane.

## Prywatny link do panelu administracyjnego

`RADAR_ADMIN_URL` opcjonalnie dodaje **Radar Admin ↗** bezpośrednio po elemencie Radar widocznym
dla użytkownika w sekcji Koszty paska bocznego. Celowo nie ma wartości domyślnej: gdy zmienna jest
nieustawiona lub nieprawidłowa, statyczny pasek boczny, paleta poleceń oraz ekran dostosowywania paska
bocznego nie zawierają elementu administracyjnego ani prywatnego adresu URL.

Wartość jest rozwiązywana po stronie serwera i przekazywana za pośrednictwem odpowiedzi
`GET /api/settings` uwierzytelnionej przez system zarządzania wyłącznie do uwierzytelnionej sesji panelu
lub do zaufanego właściciela loopback podczas lokalnego uruchamiania bez logowania. Uwierzytelnianie
CLI, usług wewnętrznych oraz za pomocą klucza API z zakresem manage nie otrzymuje tej wartości. Przeglądarka
ponownie weryfikuje odpowiedź przed utworzeniem zewnętrznego linku, który otwiera się z `noopener noreferrer`.

Używaj adresu URL tunelu HTTPS/tailnetu niewymagającego poświadczeń. Zwykły HTTP jest akceptowany
wyłącznie dla przekierowania SSH na loopback, takiego jak `http://127.0.0.1:9351`; inne schematy,
osadzone poświadczenia, nieprawidłowe adresy URL oraz zdalne miejsca docelowe HTTP są odrzucane,
a nawigacja pozostaje nieaktywna.

---

## Model bezpieczeństwa

### Podpis Ed25519 na dokładnych bajtach

Ładunek kanału jest podpisany za pomocą Ed25519. `verifyFeedBytes()` (`src/lib/radar/verify.ts`) weryfikuje podpis nad plikiem** dokładne bajty odpowiedzi** otrzymany za pośrednictwem drutu — ładunek nigdy nie jest ponownie serializowany przed weryfikacją, więc ponowne kodowanie bajt po bajcie nie może po cichu unieważnić ani ominąć sprawdzania podpisu. Błąd weryfikacji (`invalid_signature`) przerywa synchronizację, zanim ładunek zostanie kiedykolwiek przeanalizowany lub zapisany w pamięci podręcznej.

### Przypięta rotacja klucza publicznego +

Weryfikujące klucze publiczne są przypięte w `src/lib/radar/pinnedKeys.ts` (`PINNED_FEED_PUBLIC_KEYS`). Klucz, który podpisuje się dzisiaj, jest pierwszy, a klucz rezerwowy offline jest już przypięty po nim, więc rotacja nie czeka na wydanie klienta. Kanał sprawdza, czy dowolny przypięty klucz akceptuje swój podpis. Podczas rotacji nowy klucz podpisywania przesuwa się na przód, a stary pozostaje, dopóki każdy kanał buforowany nie zostanie ponownie podpisany. `RADAR_FEED_PUBKEY` zastępuje całą tablicę, więc fork nie dziedziczy klucza rezerwowego.

### Zastąpienia env przyjazne dla wideł

Dwie env vary pozwalają forkom i self-hosterom wskazywać klientowi jego własny kanał zamiast domyślnej usługi OmniRoute — Zobacz [Jak samodzielnie hostować kanał](#how-to-self-host-a-feed) poniżej:

| Var                 | Zamiar                                                                                                               |
| ------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | Zastępuje bazę danych URL (domyślnie `https://radar.omniroute.online`).                                              |
| `RADAR_FEED_PUBKEY` | Zastępuje przypięty klucz publiczny (base64-DER SPKI lub PEM), zastępując wbudowaną tablicę tym pojedynczym kluczem. |

### Wersja podłogowa

`syncRadar()` porównuje podpisany `version` pobranego katalogu z wersją z pamięci podręcznej. `compareVersions()` odczytuje `YYYY.MM.DD.n` jeden składnik numeryczny na raz. Wyższa wersja zastępuje pamięć podręczną. Starsza lub równa wersja zwraca `{ status: "stale" }`, a buforowany ładunek pozostaje. Dzięki temu przejęty lub źle skonfigurowany punkt końcowy źródła danych nie przywróci klienta do starszego ładunku. Równa wersja obsługiwana na tym samym poziomie nadal odnawia `fetchedAt`.

Dwa przypadki kompatybilności zastępują pamięć podręczną na podłodze lub pod nią:

- Katalog obsługiwany jako `community` zastępuje buforowany katalog `live`, nawet jeśli jego wersja jest starsza.
- Katalog schematu v2 zastępuje buforowany katalog schematu v1 tą samą wersją i obsługiwaną warstwą.

### Dwie daty i dlaczego obie są dotrzymywane

Kanał w pamięci podręcznej zawiera dwie różne daty, a mylenie ich polega na przechowywaniu obu:

| Pole          | Pochodzi z              | Odpowiedzi                                                 |
| ------------- | ----------------------- | ---------------------------------------------------------- |
| `generatedAt` | podpisany organ paszowy | ile lat** dane** Jest                                      |
| `fetchedAt`   | zegar tej instalacji    | kiedy ta instalacja ostatnio potwierdziła pamięć podręczną |

Kanał pobrany kilka minut temu może zawierać dane sprzed kilku tygodni, więc samo `fetchedAt` nie jest w stanie powiedzieć operatorowi, czy nakładka jest świeższa niż linia bazowa, na której się znajduje. Obydwa są zachowywane w `radar_feed_cache`, zwracane przez `getRadarCatalog().meta` i oddzielnie raportowane przez `GET /api/radar/status`. Wiersz zapisany w pamięci podręcznej, zanim istniała kolumna `generated_at` (migracja 163), odczytuje z powrotem, ponieważ `null` — nieznany pozostaje nieznany, zamiast pożyczać czas pobierania. `radar_referrals_cache` zachował własne `generated_at` od czasu migracji 142.

Powyższa wersja porównuje `version`, a nie żadną datę.

Na desce rozdzielczej widać `Last fetched`. Oferty i pamięci podręczne Intela przechowują tylko `fetchedAt`, więc ich wpisy w `GET /api/radar/status` pomijają `generatedAt`.

### Walidacja schematu

Pobrane bajty są analizowane i sprawdzane względem `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`, schemat Zod )** Po** weryfikacja podpisu. Niezgodność schematu zwraca `{ status: "invalid_schema" }`, a pamięć podręczna pozostaje nienaruszona. Ładunek w pamięci podręcznej jest ponownie sprawdzany defensywnie przy każdym odczycie (`getRadarCatalog()`). — uszkodzony lub ręcznie edytowany wiersz pamięci podręcznej wraca do wartości bazowej, zamiast być obsługiwany.

### Limit wielkości odpowiedzi (10 MB)

`syncRadar()` wymusza a** Twardy limit 10 MB** w treści odpowiedzi na kanał — podpisany kanał jest dokumentem JSON w skali KB, więc wszystko poza tym wskazuje na źle skonfigurowane lub wrogie `RADAR_FEED_URL` (lub śmieci obsługujące serwer nadrzędny), a nie legalny katalog. Egzekucja ma charakter dwupoziomowy:

1. Kontrola wstępna `Content-Length` całkowicie pomija czytanie treści, gdy nagłówek już deklaruje wartość przekraczającą limit.
2. Bieżąca kontrola sumy podczas czytania treści wymusza ograniczenie nawet wtedy, gdy `Content-Length` jest nieobecne lub zaniża rzeczywisty rozmiar — nagłówkowi nigdy nie ufa się samodzielnie. Łączenie zgromadzonych fragmentów pozwala zachować dokładnie te bajty potrzebne do późniejszego sprawdzenia podpisu Ed25519.

Przekroczenie limitu zwraca `{ status: "too_large" }` i pozostawia pamięć podręczną nietkniętą, zgodnie z tym samym nieniszczącym wzorcem, co każdy inny błąd synchronizacji (`invalid_signature`, `invalid_schema`, `stale`).

---

## Umowa hostingowa i paszowa

Oficjalny host Radaru jest witryną statyczną. Publikuje podpisane pliki JSON i nie podejmuje decyzji o ich zawartości na żądanie. OmniRoute weryfikuje podpis Ed25519 na podstawie dokładnych bajtów odpowiedzi, zanim przeanalizuje lub buforuje kanał. Zobacz [Model zabezpieczeń](#security-model).

Host kanału odpowiada na te prośby. Wymagany jest jedynie katalog.

| Wniosek                     | Co czyta OmniRoute                                              |
| --------------------------- | --------------------------------------------------------------- |
| `GET /v1/catalog/latest`    | Podpisany katalog darmowych modeli.                             |
| `GET /v1/referrals/latest`  | Podpisany kanał linków polecających.                            |
| `GET /v1/promotions/latest` | Podpisany kanał promocyjny.                                     |
| `GET /v1/offers/latest`     | Podpisane dziedzictwo oferuje paszę.                            |
| `GET /v1/intel/latest`      | Podpisany kanał Intel.                                          |
| `GET /health`               | Status Star Gate w `starGate`. Ta odpowiedź nie jest podpisana. |

W umowie zastosowano trzy nagłówki.

| Chodnikowiec                 | Kierunek            | Umowa                                                                                         |
| ---------------------------- | ------------------- | --------------------------------------------------------------------------------------------- |
| `x-omniroute-feed-signature` | Odpowiedź           | Podpis Base64 Ed25519 dokładnych bajtów treści w każdym podpisanym kanale.                    |
| `x-omniroute-feed-tier`      | Odpowiedź           | Etykieta zgodności. Zobacz [Poziomy](#tiers-community-and-live).                              |
| `x-omniroute-radar-schema`   | Zapytanie o katalog | OmniRoute wysyła `2`. Oficjalny host udostępnia ten sam plik schematu v2 z nim lub bez niego. |

### Wersje i częstotliwość publikacji

Oficjalny wydawca wyprowadza katalog `version` z minuty publikacji UTC. Format to `YYYY.MM.DD.n`, gdzie `n` to 100 plus minuty, które upłynęły od północy UTC. Późniejsza minuta daje wyższą wersję, więc każda publikacja przechodzi [dolną granicę wersji,](#version-floor) nawet jeśli dane katalogowe nie uległy zmianie. Oficjalny gospodarz publikuje co najmniej raz dziennie.

Po wyrażeniu zgody OmniRoute co godzinę sprawdza wiek swoich pamięci podręcznych. Pobiera katalog, starsze oferty i informacje Intel ponownie po 24 godzinach. Polecenia i promocje mają sześciogodzinne okno.

### Dodatkowe pola katalogu

`totals.rowSum`, `totals.socialGatedTokensPerMonth` i `priceReference` są opcjonalnymi dodatkami do katalogu. Jeśli któryś z nich nie przejdzie weryfikacji, klient traktuje go jako nieobecny i nadal akceptuje kanał. `priceReference` to obiekt zawierający dwie liczby dodatnie, `yearlyUsd` i `lifetimeUsd` oraz datę `checkedAt` w formacie `YYYY-MM-DD`.

### Rzędy z bramkami

Oficjalny wydawca podaje wiersz katalogu zawierający listę `gates` i `budget.kind` `rate_only`, która nie wiąże się z miesięcznym przydziałem. Gdy znany jest limit bramkowany, wiersz zawiera go oddzielnie w `gatedTokensPerMonth`, z opcjonalnym `gatedPoolId`. OmniRoute używa tej wartości tylko wtedy, gdy wiersz ma bramkę inną niż `new-accounts-only`.

---

## Poziomy: `community` i `live`

Host statyczny publikuje jeden podpisany plik na każdy kanał. Każdy klient, który może pobrać kanał, otrzymuje tę samą treść. Warstwa jest etykietą zgodności. Host wysyła `community` z katalogiem i poleceniami oraz `live` z promocjami, starszymi ofertami i firmą Intel. Schemat katalogu nadal akceptuje obie wartości.

Gdy aktywna jest funkcja wymuszania gwiazdek, żądanie przesłania kanału gwiazdowego wymaga ważnej przepustki. Jeśli usługa odrzuci żądanie z powodu braku ważnego hasła, synchronizacja może zwrócić `star_required` i zachować istniejącą pamięć podręczną.

### Jak OmniRoute odczytuje obsługiwany poziom

Obsługiwana warstwa pochodzi z nagłówka odpowiedzi `x-omniroute-feed-tier`. Na oficjalnym hoście podpisana treść katalogu mówi `live`, a nagłówek mówi `community`. OmniRoute ufa nagłówkowi.

W przypadku katalogu i poleceń `parseServedTierHeader()` akceptuje `community` lub `live`. Jeżeli nagłówka brakuje lub jest on nieprawidłowy, czytnik katalogu używa pola `tier` podpisanej treści, a czytnik poleceń używa `community`. OmniRoute buforuje rozwiązaną wartość i wyświetla ją na pulpicie nawigacyjnym.

Promocje wymagają `live` w nagłówku i zwracają `wrong_tier` dla dowolnej innej wartości. Starsze oferty i Intel nie czytają nagłówka. Przechowują `live` po zaakceptowaniu podpisanego kanału.

---

## Odblokowanie gwiazdki

`GET /health` kanału informacyjnego zgłasza `starGate` z polami `mode` (`off` lub `enforce`) oraz `enforceAfter` (znacznik czasu lub `null`). Bramka jest obecnie wyłączona (`off`). Dostęp zmienia się dopiero, gdy serwer kanału ustawi `mode` na `enforce` i nadejdzie określony znacznik czasu `enforceAfter`. Gdy `enforceAfter` ma wartość `null`, egzekwowanie rozpoczyna się natychmiast.

Po rozpoczęciu egzekwowania aktualizacje katalogu na żywo, promocje, oferty i Intel wymagają oznaczenia gwiazdką [repozytorium OmniRoute w GitHubie](https://github.com/cheaper-inference/OmniRoute). Publiczne strony, sumy katalogu i metodologia, polecenia polecające oraz stan kanału są dostępne bez gwiazdki. Katalog wydań również pozostaje dostępny. Routing, `/v1/models` i `auto` korzystają z katalogu wydań.

### Autoryzacja i weryfikacja

1. Wybierz **Unlock with GitHub** na pulpicie Radar lub Free Tiers, gdy pojawi się karta odblokowania. W terminalu uruchom `omniroute radar star`.
2. Wprowadź wyświetlony kod na stronie [github.com/login/device](https://github.com/login/device) i autoryzuj urządzenie. Przepływ urządzenia GitHub nie żąda żadnych zakresów OAuth.
3. OmniRoute wysyła token do serwera kanału Radar. Radar sprawdza, czy repozytorium jest oznaczone gwiazdką, i zwraca podpisaną przepustkę. Pulpit ponawia próbę synchronizacji, gdy weryfikacja zakończy się powodzeniem, a synchronizacja jest włączona. Jeśli Radar nie może znaleźć gwiazdki, oznacz repozytorium gwiazdką i wybierz **Check again** albo użyj `--recheck`, aby ponownie wykorzystać zapisany token.

OmniRoute wywołuje `POST https://github.com/login/device/code`, aby zażądać kodu, oraz `POST https://github.com/login/oauth/access_token`, aby odpytywać o token. Radar wykonuje sprawdzenie gwiazdki repozytorium na swoim serwerze kanału. Podczas synchronizacji OmniRoute próbuje odnowić przepustkę, gdy zbliża się jej wygaśnięcie lub gdy kanał zgłosi, że wygasła.

### Przechowywanie i usuwanie

OmniRoute przechowuje przepustkę, token GitHub, login i termin wygaśnięcia przepustki w lokalnej tabeli SQLite `radar_settings`. Szyfruje przepustkę i token w spoczynku, gdy skonfigurowano `STORAGE_ENCRYPTION_KEY`. Bez tego klucza przechowuje je w postaci jawnego tekstu. Serwer kanału nie utrwala tokenu ani przepustki.

Aby usunąć autoryzację, uruchom `omniroute radar star --forget` albo wyślij uwierzytelnione żądanie `DELETE /api/radar/star` do pulpitu. Obie metody usuwają zapisaną przepustkę i token, a także login i termin wygaśnięcia przepustki. Wyłączenie synchronizacji Radar również je usuwa.

### Opcje CLI

| Opcja       | Działanie                                                    |
| ----------- | ------------------------------------------------------------ |
| `--status`  | Wyświetla bieżący stan odblokowania.                         |
| `--forget`  | Usuwa lokalną autoryzację.                                   |
| `--recheck` | Ponownie weryfikuje gwiazdkę przy użyciu zapisanego tokenu.  |
| `--json`    | Zapisuje wynik jako JSON. Monit urządzenia wysyła na stderr. |

W jednym wywołaniu użyj jednej z opcji `--status`, `--forget` lub `--recheck`. `--json` można łączyć z dowolną z nich.

### Lokalne trasy pulpitu

Te trasy wymagają uwierzytelnienia i włączonej flagi `RADAR_ENABLED`.

| Metoda   | Trasa                     | Działanie                                                   |
| -------- | ------------------------- | ----------------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Rozpoczyna autoryzację urządzenia i zwraca kod użytkownika. |
| `POST`   | `/api/radar/star/poll`    | Odpytuje o autoryzację i weryfikuje gwiazdkę.               |
| `POST`   | `/api/radar/star/recheck` | Weryfikuje gwiazdkę przy użyciu zapisanego tokenu.          |
| `DELETE` | `/api/radar/star`         | Usuwa zapisaną autoryzację.                                 |

---

## Reguły scalania nakładki w czasie odczytu

`applyFeed()` (`src/lib/radar/applyFeed.ts`) scala zapisany w pamięci podręcznej feed **na**
statyczną bazę w **czasie odczytu**, wewnątrz `getRadarCatalog()`. Tablica bazowa
(`FREE_MODEL_BUDGETS`) nigdy nie jest modyfikowana — przy każdym wywołaniu obliczana jest
od nowa tablica `MergedEntry[]`.

Cztery reguły, w kolejności pierwszeństwa:

1. **Feed nigdy nie nadpisuje lokalnego nadpisania.** Dla każdego pola: jeśli operator
   dostosował pole wpisu (mapa `localOverrides`, której kluczem jest `provider:modelId`),
   wartość tego konkretnego pola z feedu jest pomijana — wygrywa wartość operatora.
2. **`enabled: false` wyłącza wpis wraz z informacją o pochodzeniu.** Wpis feedu, który
   wyłącza wpis, ustawia w scalonym wyniku `enabled: false` oraz `disabledBy: "radar"`,
   aby interfejs użytkownika mógł wyjaśnić, _dlaczego_ wpis zmienił stan z dostępnego
   na wyłączony.
3. **Wpis dodany przez użytkownika, którego nie ma w feedzie, pozostaje bez zmian.** Wpisy,
   które istnieją wyłącznie w bazie (lub zostały dodane lokalnie) i nie mają odpowiadającego
   im wpisu w feedzie, są przekazywane bez zmian.
4. **Wpis oznaczony do usunięcia nigdy nie jest przywracany.** Jeśli operator jawnie usunął
   wpis (zbiór `tombstones`), ponowne dodanie przez feed tego `provider:modelId` w późniejszej
   wersji nie przywraca go.

Edytowalne pola i znaczniki usunięcia są przechowywane w
`radar_local_model_state` (migracja `153_radar_local_model_state.sql`). Publiczny adapter DB
(`src/lib/db/radar.ts`) konwertuje te wiersze na mapę `localOverrides` i zbiór `tombstones`
używane przez `applyFeed()`; produkcyjne `getRadarCatalog()` ładuje ten stan po pomyślnym
przejściu przez bramki flagi, pamięci podręcznej i schematu. Operator może edytować wyłącznie
`displayName` i `enabled`. Tożsamość dostawcy/modelu, pochodzenie feedu, limit, możliwości,
warunki korzystania i dane konfiguracji nie mogą być zapisywane za pośrednictwem tego
interfejsu.

Panel udostępnia cztery lokalne działania:

- **Edycja** zmienia lokalną nazwę wyświetlaną i stan włączenia.
- **Resetuj lokalne zmiany** usuwa oba edytowalne pola bez zmiany znacznika usunięcia.
- **Ukryj** tworzy znacznik usunięcia, więc późniejsze aktualizacje feedu nie mogą ponownie
  utworzyć tego wiersza.
- **Przywróć** usuwa znacznik usunięcia; niezależnie zapisane nadpisanie nadal obowiązuje.

Wpis feedu z `enabled: false` pozostaje wyjątkiem bezpieczeństwa: ma pierwszeństwo przed
nieaktualnym lokalnym `enabled: true`, utrzymuje wyłączenie scalonego wpisu i zapisuje
`disabledBy: "radar"`.

Publikacje katalogu używają `schemaVersion: 2`. `contextWindow` oraz każde z pól `tools`,
`vision` i `thinking` są niezależnie typu `number | null` / `boolean | null`: `null` oznacza
nieznaną wartość, natomiast `false` oznacza, że oficjalne źródło dostawcy potwierdzone przez
D16 jawnie wskazuje brak danej możliwości. Wewnętrzne flagi rejestru/model-spec OmniRoute
nigdy nie są bezpośrednio promowane do faktów feedu. Klient nadal akceptuje migawki v1;
ponieważ stary konstruktor używał `false` jako symbolu braku, wartość `false` w v1 jest
normalizowana do wartości nieznanej, natomiast `true` w v1 pozostaje faktem. Nieznane wersje
schematu kończą działanie bezpiecznie, a ostatnia prawidłowa pamięć podręczna pozostaje
dostępna. Każdy model v2 z niepustym `context`/możliwością musi zawierać pozbawione danych
uwierzytelniających adresy `metadataEvidenceUrls[]` HTTPS; w przeciwnym razie walidacja
schematu kończy się niepowodzeniem, a pamięć podręczna nie zostaje zastąpiona. Tabela
katalogu wyświetla wszystkie trzy stany jako `✓`, `✕` i `?`.

### Sugerowane zestawy i dostęp MCP

Potwierdzone wartości `familyId` zachowują się podczas nakładania w czasie odczytu i sterują
czystym modułem `buildRadarComboSuggestions()` (`src/lib/radar/comboSuggestions.ts`). Rodzina
jest sugerowana tylko wtedy, gdy co najmniej dwóch różnych dostawców ma aktywne połączenia
i udostępnia dokładny wyselekcjonowany identyfikator modelu. Wyłączone modele, nieaktywni
dostawcy, brakujące identyfikatory modeli, rodziny jednoelementowe oraz niejednoznaczne
dopasowania aliasów/prefiksów kończą działanie bezpiecznie. Sugestie używają istniejącej
strategii `priority`, szeregując je od największego powtarzalnego miesięcznego limitu;
interfejs tworzy je wyłącznie za pośrednictwem `POST /api/combos`.

Interfejs z przewodnikiem znajduje się pod adresem `/dashboard/radar/combos`. Odczytuje
wyłącznie lokalne endpointy `GET /api/radar/catalog` i `GET /api/combos/builder/options`.
Nigdy nie uruchamia synchronizacji Radar, nie odczytuje poświadczeń dostawców ani nie zapisuje
danych bezpośrednio w bazie zestawów.

Klienci MCP mogą odczytywać tę samą lokalną projekcję za pomocą
`omniroute_radar_catalog` (`read:radar`). Opcjonalne filtry `provider`, `familyId` i
`enabledOnly` są oceniane po jednym lokalnym odczycie `GET /api/radar/catalog`. Jego zamknięte
wyjście obejmuje metadane katalogu oraz dostawcę/model, nazwę wyświetlaną, `familyId`, limit,
możliwości, stan włączenia, pochodzenie i `disabledBy`; adresy URL konfiguracji, kroki,
połączenia, adresy e-mail, klucze i dane polecające nigdy nie są zwracane. To narzędzie jest
tylko do odczytu i nigdy nie wywołuje `/api/radar/sync`.
Gdy zapisany w pamięci podręcznej feed jest starszy niż zainstalowany katalog, `meta.olderThanRelease`
ma wartość `true`, a narzędzie zwraca modele z zainstalowanego katalogu z zastosowanymi
lokalnymi nadpisaniami i znacznikami usunięcia.

### Znaczniki pochodzenia

Każdy scalony wpis zawiera pole `origin`, które interfejs wyświetla jako plakietkę:

- `"baseline"` — bez zmian ze statycznego katalogu wydania.
- `"radar"` — co najmniej jedno pole zostało odświeżone przez feed.
- `"local"` — operator ma co najmniej jedno lokalne nadpisanie tego wpisu (lokalne
  nadpisania zawsze mają pierwszeństwo przed feedem zgodnie z regułą 1, niezależnie od
  tego, co zawiera feed).

---

## Lokalne powierzchnie — nigdy proxy kanału

Poniższe rodziny lokalnych tras Radar obsługują interfejs użytkownika w `src/app/api/radar/`:

| Route                                 | Method | Purpose                                                                                                                                         |
| ------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | Zwraca scalony katalog (`getRadarCatalog()`) z lokalnej pamięci podręcznej.                                                                     |
| `/api/radar/sync`                     | POST   | Wyzwala po stronie serwera `syncRadar()`; zwraca wynikowy status.                                                                               |
| `/api/radar/settings`                 | GET    | Zwraca `{ optIn }`.                                                                                                                             |
| `/api/radar/settings`                 | POST   | Ustawia zgodę na podstawie `{ optIn: boolean }`.                                                                                                |
| `/api/radar/referrals`                | GET    | Zwraca `{ fixed, campaigns, tier }` z lokalnej pamięci podręcznej — zobacz poniżej [Linki polecające](#referral-links-free-credits).            |
| `/api/radar/promotions`               | GET    | Zwraca `{ promotions, meta }` z lokalnej pamięci podręcznej promocji.                                                                           |
| `/api/radar/promotions/sync`          | POST   | Uruchamia po stronie serwera `syncRadarPromotions()`, gdy użytkownik wyraził zgodę.                                                             |
| `/api/radar/promotions/{id}/feedback` | POST   | Przesyła anonimowy głos `works` lub `ended`, gdy użytkownik wyraził zgodę na synchronizację Radar.                                              |
| `/api/radar/offers`                   | GET    | Zwraca aktywne wpisy ze starszej pamięci podręcznej ofert.                                                                                      |
| `/api/radar/offers/sync`              | POST   | Uruchamia po stronie serwera `syncRadarOffers()`, gdy użytkownik wyraził zgodę.                                                                 |
| `/api/radar/intel`                    | GET    | Zwraca zweryfikowane lokalne dane Intel oraz metadane pamięci podręcznej.                                                                       |
| `/api/radar/intel/sync`               | POST   | Wyzwala po stronie serwera `syncRadarIntel()`, gdy użytkownik wyraził zgodę.                                                                    |
| `/api/radar/status`                   | GET    | Zwraca tylko do odczytu lokalny stan ustawień/pamięci podręcznej katalogu, linków polecających, ofert i Intel, bez sekretów.                    |
| `/api/radar/sync-all`                 | POST   | Uruchamia po stronie serwera synchronizację katalogu, linków polecających, starszych ofert, promocji i Intel. Zwraca status dla każdego kanału. |
| `/api/radar/local-model-state`        | GET    | Wyświetla zapisane zastąpienia i znaczniki usunięcia dla elementów sterujących edycją/przywracaniem.                                            |
| `/api/radar/local-model-state`        | PATCH  | Ustawia lub usuwa zweryfikowane pola zastąpienia `displayName`/`enabled`.                                                                       |
| `/api/radar/local-model-state`        | PUT    | Tworzy lub usuwa znacznik usunięcia za pomocą `{ provider, modelId, tombstoned }`.                                                              |
| `/api/radar/local-model-state`        | DELETE | Usuwa edytowalne pola zastąpienia, zachowując ewentualny znacznik usunięcia.                                                                    |

Przeglądarka komunikuje się z lokalnym serwerem OmniRoute. Pobieranie kanałów odbywa się po stronie serwera w plikach
`src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` i
`intelSync.ts`.

Wszystkie punkty końcowe Radar zwracają `404`, gdy `RADAR_ENABLED` jest wyłączone (zobacz
[Flagę](#flag-radar_enabled-default-off) powyżej), a odpowiedzi błędów tras przechodzą przez
`buildErrorBody()`/`sanitizeErrorMessage()` zgodnie z obowiązującą w całym repozytorium zasadą
sanityzacji błędów
(`docs/security/ERROR_SANITIZATION.md`).

### Uwierzytelnianie

Wszystkie punkty końcowe Radar wymagają uwierzytelnienia za pomocą `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`) — pliku cookie sesji pulpitu lub klucza API z zakresem zarządzania; jest to ta sama bramka, która chroni pozostałą część `/api/settings/*`. Sprawdzenie flagi wyłączającej
`404` zawsze odbywa się **przed** sprawdzeniem uwierzytelnienia, dlatego instalacja z wyłączoną flagą `RADAR_ENABLED`
pozostaje identyczna bajtowo (bez monitu o uwierzytelnienie tylko po to, aby dowiedzieć się, że ta powierzchnia nie istnieje);
po włączeniu flagi nieuwierzytelnione żądanie otrzymuje `401` przed wykonaniem jakiegokolwiek odczytu lub zapisu w bazie danych.

`GET /api/free-tier/summary` udostępnia katalog bezpłatnego poziomu używany przez pulpit.
Bieżąca nakładka Radar jest dostępna dla każdego wywołującego. Katalog wydań służy jako
rezerwowe źródło, gdy bieżąca nakładka jest niedostępna.
Istniejące wartości sumaryczne i `perModel` uwzględniają `?excludeTosAvoid=1`. Wykorzystanie instancji
i pozostałe tokeny są dostępne wyłącznie po uwierzytelnieniu.

- `source` zawiera `kind` katalogu (`release` lub `radar`), `version`,
  `generatedAt` i `servedAt` w strefie UTC. W przypadku wydania `version` ma wartość
  `null`, a `generatedAt` to data opracowania katalogu wydania.
- `realTokens` zlicza kwalifikujące się cykliczne tokeny, przy czym każdy współdzielony limit
  jest liczony raz, z wyłączeniem wpisów ToS-`avoid`. `socialGatedTokens` podaje oddzielną
  sumę tokenów objętych bramkami społecznościowymi. Obie wartości korzystają z udostępnionego
  katalogu i stosują publiczne zasady nagłówka niezależnie od filtra zapytania.
- `rowSum` zawiera metodę `row-sum-v1`, `liveTokens`, `retiredTokens`,
  `totalTokens` i `retiredShare`. Dodaje cykliczne limity wiersz po wierszu, w tym
  kwalifikujące się wygasłe oferty. `rowSumSource` identyfikuje źródło danych lub obliczenie
  wydania. Brakująca lub nieobsługiwana metoda źródła danych powoduje użycie obliczenia
  wydania. Klienci powinni wyświetlać sumę wierszy obok `realTokens` tylko wtedy, gdy
  `rowSumSource` odpowiada `source.kind`.
- `priceReference` ma postać `{ yearlyUsd, lifetimeUsd, checkedAt }`, gdy udostępniany kanał
  danych Radar zawiera prawidłowe dane referencyjne. W przeciwnym razie ma wartość `null`.
  `checkedAt` używa formatu `YYYY-MM-DD`.
- Każdy wiersz `perModel` zawiera `inRelease`, wskazujące przynależność do dostarczonego katalogu
  bezpłatnych modeli, oraz `routable`, wskazujące przynależność dostawcy do lokalnego rejestru.
- `activePromotions` podaje `{ tokens, count, nextExpiry, asOf }` z lokalnej pamięci podręcznej
  promocji. Ma wartość `null`, gdy Radar jest wyłączony lub pamięć podręczna jest niedostępna.
  Zasady kwalifikacji wymieniono w sekcji [Promocje](#promotions).

### Jak przesłać informację o promocji

Skorzystaj z [formularza informacji o promocji Radar na GitHubie](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml),
aby poinformować nas o ofercie dostawcy. Podaj nazwę dostawcy, link do oferty w jego własnej
witrynie oraz informacje o tym, co obejmuje oferta. Jeśli dostawca nie ma strony oferty, podaj
link do jego strony głównej i wyjaśnij w szczegółach, gdzie zauważono tę ofertę.

Jeśli znasz datę zakończenia, dodaj ją, a także informację, gdzie zauważono ofertę, oraz osobny
link do źródła, jeśli go masz. Uzupełnij oba potwierdzenia. Pole wyboru dotyczące nagrody jest
opcjonalne. Pola linku polecającego i warunków programu poleceń są również opcjonalne i publiczne.

Każda informacja jest sprawdzana przez człowieka, zanim jakakolwiek oferta zostanie opublikowana.

### Zasady klubu ofert

1. Wpis jest informacją, a nie dowodem. Sprawdzamy każdą ofertę, zanim trafi na listę. Jeśli znajdziemy ją na własnej stronie dostawcy, otrzymuje plakietkę „Zweryfikowano” oraz datę sprawdzenia. Jeśli nie możemy jej tam znaleźć, nadal może trafić na listę z oznaczeniem, że nie została zweryfikowana.
2. Co się kwalifikuje: kredyty za rejestrację, cykliczne kredyty, promocje ograniczone czasowo, modele bezpłatne przez ograniczony czas, bonusy z oficjalnego programu poleceń dostawcy oraz oferty wynegocjowane przez nas samodzielnie.
3. Co nigdy się nie kwalifikuje: kody stron trzecich, współdzielone klucze, skrócone linki, linki spoza domeny dostawcy, sztuczki z używaniem wielu kont, luki w rozliczeniach, oferty typu „połącz swój portfel” oraz wszystko, co wymaga oprogramowania stron trzecich. Tylko prawdziwe oferty. Żadnych sztuczek.
4. Niektóre linki są linkami polecającymi. Większość należy do nas. Jeśli zasugerujesz ofertę, którą zaakceptujemy, i prześlesz wraz z nią własny link polecający, będziemy wyświetlać Twój link przy tej ofercie przez 7 dni, o ile warunki programu zezwalają na publiczne publikowanie. Następnie oferta wróci do naszego linku lub do oficjalnej strony. Każdy link polecający ma obok przycisku oznaczenie „Link polecający”, a obok niego znajduje się oficjalny link. Umieszczamy na liście tylko programy poleceń, których warunki zezwalają na publiczne publikowanie.
5. Promocje nie zmieniają naszych liczb bezpłatnych tokenów. Gdy promocja jest aktywna, pojawia się jako oznaczony dodatek do oficjalnej liczby i znika po zakończeniu promocji. Do tego dodatku wliczają się tylko promocje, które dostawca określa w tokenach. Kredyty wyrażone w dolarach pozostają wyrażone w dolarach.
6. Boty tylko wyszukują oferty. Każdą z nich zatwierdza człowiek, pojedynczo. Bot usuwa ofertę tylko wtedy, gdy wygasa lub gdy sprawdzona przez nas strona jest niedostępna dwa razy z rzędu.
7. Domyślnie nie przechowujemy imienia i nazwiska, pseudonimu ani treści osoby, która przesłała informację. Chcesz otrzymać nagrodę? Zaznacz pole w formularzu, dodaj swój link polecający albo zrób jedno i drugie. Pierwsza osoba, która prześle ofertę, która okaże się prawidłowa, otrzymuje nagrodę po opublikowaniu oferty. Przesłany przez Ciebie link polecający pozostaje przy ofercie przez 7 dni (zob. punkt 4), a wszystko, co program wypłaca za rejestracje dokonane za jego pośrednictwem, trafia do Ciebie. Oba pola dotyczące poleceń są publiczne, podobnie jak pozostała część zgłoszenia.
8. Każdy może oznaczyć ofertę jako „Działa” lub „Zakończona”. Liczniki pojawiają się na karcie i są zerowane za każdym razem, gdy ponownie sprawdzamy ofertę. Trzy lub więcej głosów „Zakończona”, przewyższających liczbę głosów „Działa”, przenosi ofertę na początek naszych kontroli i dodaje notatkę „Sprawdzamy”. Głosy nigdy nie usuwają oferty. Nie przechowujemy informacji o tym, kto głosował. Głos przechowuje wyłącznie nieczytelny identyfikator, a limit zapobiegający nadużyciom przechowuje nieczytelną postać adresu IP przez 10 minut.

## Promocje

Otwórz **Promocje** w Radarze, aby wyświetlić oferty z podpisanego feedu
`GET /v1/promotions/latest`. Strona pulpitu znajduje się pod adresem
`/dashboard/radar/offers`. Ukrywa wpisy po upływie ich czasu zakończenia
i wyświetla daty rozpoczęcia oraz zakończenia, jeśli feed je zawiera.

Każda karta zawiera warunki, w tym wymagania takie jak określona karta lub numer telefonu.
Oferty dostępne wyłącznie w narzędziu dostawcy mają oznaczenie **Tylko w narzędziu**.
Na kartach wyświetlany jest komunikat **Zweryfikowano na stronie dostawcy** lub
**Nie zweryfikowano**, zależnie od wartości `verified`.
Data weryfikacji pojawia się osobno po komunikacie **Sprawdzono na stronie dostawcy dnia** lub
**Sprawdzono ręcznie dnia**, zależnie od metody sprawdzenia.
Kwoty kredytów podane w dolarach są wyświetlane w dolarach.
Gdy karta zawiera link polecający, obok opcji **Zarejestruj się** pojawia się
**Link polecający**.
Obok znajduje się link **Oficjalna strona (bez polecenia)**.

Przeglądarka odczytuje `GET /api/radar/promotions`, aby załadować lokalną pamięć podręczną. Może zażądać
odświeżenia za pośrednictwem `POST /api/radar/promotions/sync`. `syncRadarPromotions()` pobiera feed
po wyrażeniu zgody i weryfikuje podpis przed przeanalizowaniem oraz zapisaniem danych w pamięci podręcznej.
Harmonogram godzinowy odświeża pamięć podręczną promocji, gdy ma ona co najmniej sześć godzin.
Identyczna wersja feedu aktualizuje czas pobrania. Nieudane odświeżenie pozostawia pamięć podręczną dostępną.

`GET /api/free-tier/summary` zlicza aktywne promocje osobno w `activePromotions`.
Oferta kwalifikuje się, jeśli już się rozpoczęła, ma przyszłą datę zakończenia, zapewnia tokeny API i nie ma
żadnych wymagań. Suma uwzględnia dzienne, miesięczne i jednorazowe ilości tokenów.
Dzienne ilości są przeliczane dla 30 dni. Dla każdego dostawcy suma uwzględnia największą kwalifikującą się ilość.
Oba statusy weryfikacji mogą spełniać warunki. Wartość cykliczna, `rowSum` i `socialGatedTokens` są obliczane
na podstawie katalogu bezpłatnych poziomów.

## Radar Intel, odznaka wspierającego i CLI

Intel jest podpisanym artefaktem dostępnym pod adresem `GET /v1/intel/latest`. Zamknięty schemat `RadarIntelFeedSchema` akceptuje
wyłącznie rankingi ELO należące do Radar, opracowane przez prywatnego kuratora na podstawie potwierdzonych porównań, oraz faktyczne
różnice wieku/liczby katalogów wynikające z podpisanych migawek katalogu. Metodologia jest ustalona na początkową
ocenę 1000 i K=32. Pusty ranking jest prawidłowy, gdy nie potwierdzono żadnego porównania; klient nigdy nie tworzy go samodzielnie.

`syncRadarIntel()` pobiera publiczny kanał po wyrażeniu zgody i weryfikuje dokładne bajty
odpowiedzi za pomocą Ed25519 przed walidacją schematu. Nowsza wersja zastępuje
lokalną migawkę, a wersja o tej samej wartości aktualizuje wyłącznie czas pobrania. Błąd nadrzędnego serwera
`404` zwraca `{ status: "unpublished" }` i czyści pamięć podręczną Intel. Inne błędy HTTP
zachowują pamięć podręczną. Główna strona Radar wyświetla link Intel, gdy lokalny status
wskazuje dostępną pamięć podręczną. Bezpośrednie otwarcie `/dashboard/radar/intel` wyświetla
pusty stan, gdy żadna migawka nie jest dostępna.

Odznaka `radar-supporter` wyróżnia wczesnych wspierających Radar. Istniejące przyznania
pozostają zapisane. Synchronizacja Radar nie przyznaje już tej odznaki.

CLI udostępnia `omniroute radar status` i `omniroute radar sync`. Oba polecenia komunikują się
z lokalnym API OmniRoute. `status` odczytuje `GET /api/radar/status`. `sync` wysyła jedno
`POST /api/radar/sync-all` i wyświetla wynik dla każdego kanału.

---

## Linki polecające (darmowe kredyty)

Radar synchronizuje linki polecające z niezależnego kanału `GET /v1/referrals/latest`
według własnego harmonogramu. Kanał jest otwarty bez oznaczenia gwiazdką GitHub.

```ts
// Treść odpowiedzi GET /v1/referrals/latest (podpisana Ed25519, ten sam przypięty klucz co
// kanał katalogu):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — deterministyczne: max(updatedAt) wśród linków polecających
                                  // więc dwa identyczne żądania generują dokładnie te same
                                  // podpisane bajty/podpis
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure rozszerza RadarReferral o opcjonalne pola ujawniania informacji.
```

Treść nie zawiera pola `tier`. Nagłówek odpowiedzi `x-omniroute-feed-tier` jest
źródłem informacji o obsługiwanym poziomie
(`referralsSync.ts::syncRadarReferrals`); brak nagłówka lub nierozpoznany nagłówek powoduje
zastosowanie wartości `"community"`, czyli założenia o najmniejszych uprawnieniach.
`RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) weryfikuje całą treść. Obie listy używają
`RadarReferralWithDisclosureSchema`, które rozszerza `RadarReferralSchema` o opcjonalne
pola `officialUrl`, `userBenefit`, `projectBenefit` i `termsUrl`. Parser ignoruje
nieprawidłowe opcjonalne pole i zachowuje resztę wpisu. Każdy link polecający musi używać
protokołu HTTPS.

Stare pole `referrals` osadzone w katalogu w `RadarFeedSchema` (`feedSchema.ts`) jest
zachowywane w celu zapewnienia wstecznej zgodności z już zapisanymi w pamięci podręcznej
kanałami katalogu, ale `getRadarReferrals()` już go nie odczytuje — zobacz sekcję
[Akcesor](#accessor) poniżej.

### Synchronizacja

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) to JEDYNY moduł, który
łączy się z siecią w celu obsługi linków polecających, dokładnie odwzorowując kontrakt
`syncRadar()`: flaga wyłączona → `disabled`; brak zgody na opt-in → `opt_out`; pobiera
`${RADAR_FEED_URL}/v1/referrals/latest`
(te same nadpisania forków `RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` co w przypadku katalogu),
weryfikuje podpis Ed25519 dla dokładnych bajtów odpowiedzi (`verifyFeedBytes`), sprawdza
zgodność z `RadarReferralsFeedSchema` i zapisuje dane w tabeli
`radar_referrals_cache` (migracja `142_radar_referrals_cache.sql`) — tabeli całkowicie
oddzielnej od `radar_feed_cache` katalogu. Limit odpowiedzi wynoszący 10 MB oraz ograniczenie
`generatedAt` odrzucają przychodzący kanał starszy od zapisanego w pamięci podręcznej,
chroniąc przed ponownym odtworzeniem starszego podpisanego artefaktu. Identyczny znacznik
czasu jest akceptowany: serwer celowo nadaje wariantom społecznościowym i aktywnym linków
polecających ten sam deterministyczny `generatedAt`, dzięki czemu podpisany ładunek i
obsługiwany poziom mogą się zmienić bez zmiany bazowego zestawu linków. Funkcja nigdy nie
zgłasza wyjątku — zawsze zwraca obiekt statusu; błędy nigdy nie zawierają śladu stosu
w `reason`.

Dwa wyzwalacze utrzymują pamięć podręczną linków polecających w stanie aktualności,
niezależnie od własnego 24-godzinnego cyklu katalogu:

- **Synchronizacja przy odczycie** — po wyrażeniu zgody na opt-in `GET /api/radar/referrals` wywołuje `syncRadarReferrals()`
  bezpośrednio, gdy pamięć podręczna nie istnieje lub ma co najmniej `REFERRALS_STALE_MS`
  (6 godzin, `shouldSyncReferralsOnRead()`), przed obsłużeniem odpowiedzi. Dzięki temu stałe
  linki są „zawsze aktualne” już przy następnym załadowaniu panelu, bez oczekiwania na
  działanie licznika czasu w tle.
- **Synchronizacja poboczna harmonogramu** — `radarSchedulerTick()` (`scheduler.ts`)
  niezależnie ocenia nieaktualność linków polecających w ramach tego samego godzinowego
  wywołania, które jest używane dla katalogu, i wywołuje `syncRadarReferrals()`, gdy jest to
  wymagane. Działa to niezależnie od tego, czy katalog miał być synchronizowany w danym
  wywołaniu, i nigdy nie wpływa na kształt `RadarTickResult` (jest to wyłącznie efekt uboczny
  wykonywany w trybie best-effort, którego błędy są ignorowane).

### Akcesor

`src/lib/radar/index.ts` eksportuje dwa akcesory tylko do odczytu. Zwracają puste wyniki,
gdy flaga jest wyłączona, synchronizacja nie ma zgody lub pamięć podręczna nie istnieje
albo jest nieprawidłowa.

- `getRadarReferrals()` odczytuje stałe linki i kampanie z `radar_referrals_cache`
  i weryfikuje je za pomocą `RadarReferralsFeedSchema`. `filterLiveCampaigns()` zachowuje
  kampanie bez daty zakończenia oraz te, których `validUntil` przypada w przyszłości.
  Kampania znika z odpowiedzi w chwili zakończenia.
- `getDefaultReferralFor(provider)` → link polecający `fixed` z `isDefault: true` dla
  danego dostawcy albo `null`. Funkcja sprawdza wyłącznie `fixed` — kampania nigdy nie jest
  używana jako „domyślny” link dostawcy.

Rzeczywista reguła określająca, „który link polecający jest domyślny dla dostawcy”,
znajduje się w `findDefaultReferral()` (`src/lib/radar/referrals.ts`), czyli w małej,
czystej funkcji **bez importu DB** — można ją bezpiecznie importować do komponentu
`"use client"`. `getRadarReferrals`/
`getDefaultReferralFor` (w `index.ts`) importują `@/lib/db/radar` i dlatego pozostają
dostępne wyłącznie po stronie serwera; panel dostawców importuje bezpośrednio
`referrals.ts`, a nie `index.ts` (zobacz poniżej), aby uniknąć dołączania
`better-sqlite3` do przeglądarki.

### `GET /api/radar/referrals`

Zachowuje dokładnie tę samą kolejność kontroli dostępu co każda inna trasa Radar:
`RADAR_ENABLED` wyłączone → `404` (sprawdzane jako pierwsze, identyczna
bajtowo bezwładność); brak uwierzytelnienia → `401`; w przeciwnym razie
uruchamia synchronizację przy odczycie (zobacz powyżej), gdy dane są nieaktualne,
a następnie zwraca `200` z `{ fixed, campaigns, tier }` — `tier` pochodzi bezpośrednio
z (ewentualnie właśnie odświeżonego) wiersza pamięci podręcznej i ma wyłącznie charakter
informacyjny. Nigdy nie przekazuje danych bezpośrednio z serwera kanału — własne źródło
trasy nie zawiera wywołania `fetch(`; połączenie sieciowe ma miejsce wyłącznie wewnątrz
`syncRadarReferrals()`, zgodnie z tą samą zasadą korzystania wyłącznie z lokalnej pamięci
podręcznej co w przypadku `/api/radar/catalog`.

### Interfejs panelu — karta „Darmowe kredyty” na `/dashboard/radar`

Wykorzystuje istniejącą stronę Radar (`src/app/(dashboard)/dashboard/radar/page.tsx`) jako
drugą kartę zamiast nowej trasy — oznacza to mniejszy zakres routingu/i18n dla funkcji,
która jest wariantem danych już pobieranych przez tę stronę. Po wyrażeniu zgody na opt-in
pasek kart oferuje **Katalog** (istniejąca tabela) i **Darmowe kredyty**:

- Karty, których `requiredAction` zaczyna się od `Referral link · Prefer no referral?`, pokazują
  **Link polecający** obok **Zarejestruj się**, a obok nich **Oficjalna strona (bez polecenia)**.
  Oficjalny link jest główną opcją, gdy `userBenefit` nie występuje lub ma wartość `null`. Regulamin
  programu ma własny link, jeśli jest dostępny.
- Karty, których akcja zaczyna się od `No referral ·`, pokazują tylko oficjalny link. Starsze
  karty pokazują dotychczasowe instrukcje oraz link **Odbierz środki**.
- Kampanie pokazują datę zakończenia, jeśli jest dostępna. Linki otwierają się w nowej karcie
  z użyciem `noopener noreferrer`.

### Nagłówek dostawcy

Nazwa dostawcy prowadzi do oficjalnej witryny. Gdy dostępny jest link polecający,
`ReferralDisclosure` pokazuje **Link polecający** obok **Zarejestruj się**. Oficjalna strona
jest główną opcją. Regulamin programu ma własny link, jeśli jest dostępny.

`ProviderDetailPageClient` odczytuje ustaloną listę z `GET /api/radar/referrals`.
Wpis Radar dostarcza linki nagłówka, gdy jego rodzaj to `fixo`, `isDefault` ma wartość true,
`referralDisclosureOf(requiredAction)` zwraca `"referral"`, a `officialUrl` jest dostępny.
Jego oficjalny URL i link polecający mają pierwszeństwo przed linkami z katalogu.

Jeśli żaden wpis Radar nie spełnia tych warunków, `resolveProviderHeaderLinks()` używa
katalogowych wartości `website` i opcjonalnego `referral`. Obejmuje to wyłączony Radar,
synchronizację bez zgody, pustą pamięć podręczną oraz dostawcę bez domyślnego linku polecającego.
Starsze linki sponsora używają URL-a z katalogu.

`ProviderSchema` sprawdza poprawność opcjonalnego pola `referral` w stałych dostawców:

- `url` to adres URL HTTPS linku polecającego.
- `userBenefitKey` to klucz w angielskich komunikatach interfejsu lub `null`.
- `termsUrl` to wymagany adres URL HTTPS regulaminu programu.

---

## Jak samodzielnie hostować kanał

Fork lub self-hoster, który chce mieć pełną kontrolę nad katalogiem, może publikować własny kanał bez dotykania kodu klienta. Może go obsłużyć dowolny host statyczny, który ustawia nagłówki odpowiedzi na ścieżkę.

1. Zbuduj katalog JSON, który spełnia `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) za pomocą `schemaVersion: 2`. Nadaj każdej nowej migawce wyższe `version` niż poprzednie. Zobacz [Wersja podłogowa](#version-floor).
2. Podpisz dokładne bajty pliku za pomocą pary kluczy Ed25519. Podaj plik w `GET /v1/catalog/latest` z podpisem base64 w nagłówku odpowiedzi `x-omniroute-feed-signature`. Opublikuj plik i jego podpis razem, ponieważ OmniRoute odrzuca treść, która nie pasuje do jego podpisu. Ustaw także `x-omniroute-feed-tier` na `community`. Bez tego nagłówka OmniRoute używa pola `tier` podpisanej treści. OmniRoute wysyła `x-omniroute-radar-schema: 2` z żądaniem katalogu, a host statyczny może je zignorować.
3. Ustaw `RADAR_FEED_URL` na nową bazę URL i `RADAR_FEED_PUBKEY` na pasujący klucz publiczny (base64-DER SPKI lub PEM). — zobacz [opis env var](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. Po włączeniu ekranów radarowych zarejestruj się za pośrednictwem `POST /api/radar/settings` (`{ optIn: true }`).

Żadne inne zmiany w kodzie nie są wymagane. — `verifyFeedBytes()` automatycznie przejmuje zastąpienie (`getFeedPublicKeys()` w `src/lib/radar/pinnedKeys.ts`), a porównywanie wersji, sprawdzanie poprawności schematu i zasady scalania mają zastosowanie identycznie do kanału hostowanego samodzielnie.

Linki polecające (patrz [Linki polecające (darmowe kredyty)](#referral-links-free-credits) powyżej) są oddzielnym, opcjonalnym artefaktem: fork, który obsługuje tylko `/v1/catalog/latest` nadal działa w pełni — `syncRadarReferrals()` ulega degradacji do `{ status: "error" }` na `404` z `/v1/referrals/latest`, a pamięć podręczna po prostu pozostaje pusta, więc `GET /api/radar/referrals` zwraca `{ fixed: [], campaigns: [], tier: null }` zamiast zawieść resztę strony. Aby również oferować linki polecające, podaj `GET /v1/referrals/latest` satysfakcjonujące `RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) i podpisz tę samą parę kluczy Ed25519, co kanał katalogu.

W promocjach używany jest opcjonalny artefakt `GET /v1/promotions/latest`. Podawaj kształt zaakceptowany przez `parseRadarPromotionsFeed()` w `src/lib/radar/promotionsSchema.ts`. Ustaw nagłówek odpowiedzi `x-omniroute-feed-tier` na `live` i podpisz dokładnie te bajty tym samym kluczem.

Intel jest opcjonalny w ten sam sposób. Self-hoster może obsługiwać `GET /v1/intel/latest` za pomocą `RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`) i podpisywać dokładne bajty wspólnym kluczem Ed25519. `404` z tego punktu końcowego czyści lokalną pamięć podręczną Intel.

---

## Powiązana dokumentacja

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — wzorzec odpowiedzi błędów stosowany przez trasy `/api/radar/*`.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting) — dokumentacja `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY`.
