# Quality Gates Reference (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Ten dokument stanowi wiążący materiał referencyjny dla wszystkich bramek jakości CI w OmniRoute.
Opisuje każdą bramkę, zakres jej weryfikacji, zadanie CI, w którym jest uruchamiana, to, czy
wykorzystuje bazową wartość mechanizmu zapadkowego, czy zasady zaliczenia/niezaliczenia, oraz to,
czy blokuje kompilację, czy ma charakter doradczy.

Krótkie podsumowanie i zasady listy dozwolonych wyjątków znajdują się w sekcji „Quality Gates & Ratchets”
w pliku `AGENTS.md`. Krytyczną ocenę, klasyfikację dojrzałości oraz niezależny od narzędzi
plan odtworzenia tego samego systemu zawiera
[Podręcznik bramek jakości](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Profile inwentaryzacji i wykonania bramy

### Przyjęcie kandydata

Przepływy pracy CI i Quality Gates wydają stabilny werdykt: `Gate / CI` i `Gate / Quality`. Ich wersjonowane zasady przyjmowania wyliczają każde stanowisko wyższego szczebla jako wymagane lub doradcze. Odpowiednie wymagane zadanie musi zakończyć się pomyślnie: brakujące, anulowane, pominięte, oczekujące i nieznane wyniki nie mogą ustalić PASS. Ważna klasyfikacja obejmująca tylko dokumenty lub tylko katalog może spowodować, że pas kodowy nie będzie miał zastosowania; PR bez kodu jest wówczas winny zamiast tego zadanie `test-doc-pinned` (warunek `pr-without-code`); projekt PR nie jest zaakceptowanym kandydatem. Etykieta `hotfix` nie zrzeka się dowodów.

Obydwa przepływy pracy obejmują PRs do gałęzi main/release, wypychanie do `main`, ręczne wysyłanie i zdarzenia łączenia grup. Wypychanie, wysyłanie i łączenie grup uruchamiają pełny wybór. Naciski na `release/**` nie uruchamiają ich (2026-10-18): każda zmiana uruchomiła już macierz na swoim PR, a połączona kombinacja jest zadaniem Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane). Forki i grupy scalone wykorzystują hostowane moduły uruchamiające do zadań, które w innym przypadku wybierałyby samodzielnie hostowane moduły uruchamiające; przed wdrożeniem należy sprawdzić wystarczającą pojemność hosta.

Zwykły PR uruchamia szybką selekcję. Ścieżki `full-code` polityki dostępu (artefakt pakietu, dym Electron, Bun SQLite, klienci ekosystemu i protokołu) działają tylko w wersji roboczej kolejki Mergify lub przy pełnym uruchomieniu: `gh workflow run ci.yml --ref <branch>`. Pakiet integracyjny (`test-integration`, dwa fragmenty) opuścił te ścieżki 28.11.2026 r. i działa na każdym gotowym kodzie PR: chociaż działał tylko w partii omni-queue, PR, który złamał test integracji, sam był zielony i czerwony w partii.

Przeglądarka E2E (`test-e2e`, dziewięć fragmentów, warunek `e2e-surface`) opuściła je 29.11.2026 z tego samego powodu: #21442 zmienił modal pulpitu nawigacyjnego, pominął E2E na własnym CI i nie przeszedł specyfikacji w partii omni-queue. Pełne uruchomienie nadal uruchamia go dla każdej różnicy z kodem, który nie jest przeznaczony tylko do testów. Uruchamia go gotowy PR i `Gate / CI` tego wymaga, gdy różnica dotyka powierzchni E2E ; inne PRs pomiń to. Powierzchnia jest jednym wyjściem klasyfikatora, `e2eSurface` (`touchesE2eSurface()` w `scripts/quality/classify-pr-changes.mjs`), odczytywanym zarówno przez `if` zadania, jak i warunek przyjęcia. Odczytuje, co zmienia PR na wierzchołku podstawy: pliki scalania zatwierdzają wykonanie sprawdzenia względem jego pierwszego rodzica (`scripts/quality/pr-merge-files.mjs`, przekazywane z `--e2e-surface-from`). Pozostałe flagi brzmią `base.sha..head.sha`, a na PR za bazą ta różnica również wypisuje, odwrócona, to, co baza zmieniła od punktu rozgałęzienia (#21344, 103 zatwierdzeń za: 333 plików wobec 8). Gdy nie można odczytać listy zatwierdzeń scalających, `e2eSurface` ma wartość `true`. Powierzchnia:

- interfejs: domena zmiany `ui` (`src/app/(dashboard)/**` i `src/shared/components/**`), reszta `src/app/**` bez `src/app/api/**` i bez procedur obsługi tras (strony poza dashboardem, układy, `globals.css`, strony błędów) oraz dostarczony zestaw `packages/ui-kit/**`, w każdym przypadku bez ich testów i dokumentów;
- wpisy, przez które przechodzi każda strona: `src/proxy.ts` i `src/server/authz/**` (potok authz decyduje o dostępie do każdej strony, łącznie z drogą do `/login` ), `next.config.*`, `postcss.config.*`, `package-lock.json` (uderzenie `next`, `react` lub `@playwright/test` zmienia aplikację lub własnego modułu uruchamiającego pakiet), `src/i18n/request.ts` i `src/i18n/routeNamespaces.generated.json`, bez ich testów i dokumentów;
- własne pliki pakietu: `tests/e2e/**` bez znajdujących się tam plików `*.test.*` (`ecosystem`, `protocol-clients` i `system-failover` należą do innych zadań; Playwright `testMatch` to `**/*.spec.ts`, więc liczy się specyfikacja i moduły obok nich, które importują), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` i `scripts/dev/run-next-playwright.mjs` (uruchamia się serwer Playwright ).

Celowo pominięto, więc taki PR nadal spełnia specyfikacje E2E jako pierwszy w partii omni-queue:

- sam `package.json` : jego skrypty zmieniają się często i nie zmieniają aplikacji (wzrost zależności zmienia również `package-lock.json`, co się liczy);
- `public/**`: pliki statyczne, które serwer obsługuje takimi, jakie są;
- `src/i18n/messages/**`: różnica dotycząca tylko katalogu nie jest kodem, więc kompilacja, której potrzebuje zadanie E2E nie działa dla niego, a fala tłumaczeń należy do wydania;
- współdzielone haki i sklepy poza tymi ścieżkami: żaden przedrostek ścieżki nie ogranicza ich bez wykresu importu;
- kod zaplecza: `src/app/api/**` i każdy moduł obsługi następnej trasy (`route.ts`, `.tsx`, `.js`, `.mjs`) gdzie indziej w `src/app/**`, na przykład `src/app/a2a/route.ts` i `src/app/healthz/route.ts`. Procedura obsługi w `src/app/(dashboard)/**` pozostaje w domenie `ui`.

PRs, które zawdzięczają dziewięć odłamków przed `Gate / CI` od tego warunku, poza tym posiadają PRs na powierzchni:

- wydanie PR do `main`, gdy opuści wersję roboczą: zatwierdzenie scalania wykonuje cały cykl;
- synchronizacja PRs (`main` do następnego `release/vX.Y.Z`), której połączenie powoduje plik interfejsu lub jeden z powyższych wpisów;
- robot PR z `chore/derived-refresh`, gdy zmienia `config/quality/e2e-timings.json`.

Każdy paragon JSON identyfikuje wyewidencjonowane SHA, przebieg przepływu pracy i próbę. CLI odrzuca niedopasowanie checkout/event SHA. Testy przepływu pracy wiążą członkostwo w zasadach z listą `needs` zadania werdyktowego, dzięki czemu nowy lub usunięty pas nie może po cichu zniknąć. Potwierdzenia obejmują własny przepływ pracy, a nie publikację, wdrożenie lub elementy wewnętrzne istniejącego skanera doradczego. Aktywacja obu nazw czeków w regułach oddziałów jest osobną zmianą administracyjną; dodanie tych zadań samo w sobie nie chroni gałęzi.

### Połącz kolejkę

> **19.11.2026: kolejka scalania Mergify została wycofana** (decyzja właściciela). `.mergify.yml` nie definiuje już kolejki i odrzuca polecenia Mergify, które łączą lub przepisują żądanie ściągnięcia. Wydania PRs są łączone ręcznie w ramach zestawu reguł repozytorium „Wymagaj zielonych bramek w aktywnym wydaniu” (`Gate / CI` + `Gate / Quality`) do momentu uruchomienia omni-queue w trybie na żywo, a następnie poprzez omni-queue ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). Opisana poniżej obsługa przepływu pracy wersji roboczych Mergify jest nadal dostępna w `ci.yml` i `quality.yml`, ale żadna wersja robocza Mergify nie jest już otwierana.

Etykieta `queue` wysyła PR do kolejki Mergify (`.mergify.yml`). Mergify otwiera wersję roboczą PR w gałęzi `mergify/merge-queue/`, CI uruchamia tam pełny wybór, a oryginalny PR łączy się, gdy przechodzą `Gate / CI`, `Gate / Quality` i `Merge integrity (changelog + generated skills)`.

Po usunięciu z kolejki push nie zawsze powoduje ponowne kolejkowanie PR. Skomentuj to `@mergifyio queue`.

### PR title/body edytuje i retargetuje

`ci.yml`, `quality.yml` i `api-route-typecheck.yml` nasłuchują zdarzenia `pull_request` `edited`, które GitHub wysyła w dwóch różnych celach:

- **Podstawowa zmiana** (retarget, jak przy każdym zamrożeniu wydania). Wydarzenie niesie ze sobą `changes.base`. Uruchomienie korzysta ze współużytkowanej grupy współbieżności, dlatego anuluje nieaktualne uruchomienie w starej bazie. Podobnie jak `synchronize`, testuje testowe połączenie GitHub przez PR, ale retarget nie zawsze odbudowuje to scalanie: przy zamrożeniu wydania GitHub utrzymuje jeden młodszy niż 12 godzin, a przebieg ponownie testuje starą bazę. `scripts/release/rehome-open-prs.mjs` czeka przez te 12 godzin, a jego `--recheck` wyświetla listę PRs którego CI ostatnio uruchomiło się w starej bazie. Reguła jest w `scripts/release/lib/test-merge.mjs`.
- **Edycja tytułu lub treści** (`changes.title` lub `changes.body`, bez `changes.base`). Boty wykonują kilka na żądanie ściągnięcia: Mergify zapisuje podsumowanie swojej kolejki w swoich wersjach roboczych, CodeRabbit swoim podsumowaniu, a aplikacja Blacksmith w stopce. Takie uruchomienie wymaga własnej grupy współbieżności (`-metadata-edit-<run_id>`), więc nie może anulować prawdziwego uruchomienia na tej samej głowicy i każde zadanie jest pomijane, łącznie `Merge integrity`. Bieg kończy się `skipped`.

Zdarzenie `edited`, które nie nazywa żadnej zmiany, uruchamia wszystko.

Dwie kontrole, które odczytują tekst, uruchamiają się ponownie w przypadku edycji tytułu lub treści, w ramach własnego małego przepływu pracy, `pr-metadata-checks.yml` (sprawdź `PR metadata checks`): `check-ai-attribution.mjs` na tytule i treści oraz `check-pr-evidence.mjs` na treści. Pomija wersje robocze i zamknięte żądania ściągnięcia. Żadna reguła rozgałęzienia ani kolejka tego nie wymaga i nie zmienia to werdyktu `Gate / CI`: żądanie ściągnięcia, które jest tam czerwone ze względu na swoją treść, nadal wymaga wypchnięcia po edycji.

Nazwa pominiętego zadania opiera się na jego nieocenionym wyrażeniu `name:`, więc każde zadanie, którego czek konsument czyta po nazwie (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) ma nazwę wyrażenia. Pominięte zadanie edycji nigdy nie przyjmuje wymaganej nazwy, a sprawdzenie prawdziwego przebiegu pozostaje najnowszą z tej nazwy dla reguł gałęzi, Mergify i omni-queue. Pominięte sprawdzenie z wymaganą nazwą zostanie odczytane jako przekazane do reguł gałęzi i jako nieudane podczas scalania, co spowodowało usunięcie #18961 na jednym (2026-11-04). omni-queue nie pozwala, aby przebieg zakończony `skipped` zastąpił rzeczywiste przebiegi na tej głowie ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). Kontrakt jest podpięty przez `tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` i `tests/unit/pr-metadata-checks-workflow.test.mjs`.

### Zachowany dowód w reduktorze akceptacji

`scripts/quality/validate-release-acceptance.mjs` redukuje dostarczony plan i jego manifesty; nie ustala, że plan obejmuje cały proces wydań. Jego raporty wyraźnie ustawiają `releaseAcceptance: false`, nawet jeśli tym planem jest `VERIFIED`. Przepływ pracy `release-acceptance.yml` nadal wykorzystuje urządzenia w tle, a nie prawdziwe potwierdzenia kompilacji, pakietów, rozruchu lub promocji.

CLI wymaga od `--evidence-root` weryfikacji zatrzymanych dowodów. Pliki są rozpoznawane jako `<evidence-root>/<artifact_id>/<member>` i haszowane jako SHA-256. Rekord PASS bez dowodów, brakujący lub zmieniony plik, niebezpieczna ścieżka lub dowiązanie symboliczne uniemożliwiają weryfikację. Brakujące pliki nie są równoznaczne z pustymi pomyślnymi dziennikami. Istniejące kontrole SHA/run/attempt pozostają niezależne: pasujące bajty nie mogą uratować nieaktualnego paragonu. Integralność pliku nie jest dowodem autentyczności wykonania ani promowania artefaktów.

### Inwentaryzacja skanowania statycznego

Wersjonowany inwentarz npm-alias i członkostwo w trybie static-scan są dostępne w `config/quality/gate-manifest.json`. Uruchom `npm run check:gate-manifest`, aby sprawdzić nazwy skryptów i dokładne polecenia względem `package.json`; dodawanie, usuwanie i dryf poleceń kończą się niepowodzeniem zarówno w przypadku lokalnego przechwytywania, jak i zadań klasyfikacji zmian w CI. Alias nie jest zadaniem przepływu pracy, instancją macierzy ani przypadkiem testowym: liczby te nie mogą być przedstawiane jako zamienne.

Użyj `npm run quality:scan -- --list` lub `npm run quality:scan:fast -- --list`, aby sprawdzić wybrane aliasy bez ich wykonywania. Moduł uruchamiający wywołuje punkt wejściowy npm, więc jego czas działania (w tym Bun jeśli jest skonfigurowany) zostaje zachowany. Manifest rejestruje aliasy poza tymi profilami, które są wywoływane oddzielnie, a polecenia konserwacji są zabronione w profilach skanowania tylko do odczytu.

Profile te obejmują tylko skanowanie statyczne. Nie potwierdzają testów produktów, zakresu, opakowania, kontroli zewnętrznych ani pełnej akceptacji kandydata na wydanie. Przyjmowanie przepływu pracy wykorzystuje połączone `config/quality/admission-policy.json` i `scripts/quality/admission-verdict.mjs`. Profile obserwatorów wydania pozostają odrębne; niezależnie sprawdzają obowiązujące czeki i pokwitowania. Komendy statyczne pełnego obserwatora są deklarowane w `config/quality/release-green-static-profile.json`, włączając w to `audit:deps`, wybór testu mutacji i kontrolę translacji. Program ładujący sprawdza poprawność poleceń npm względem deklaracji package.json i modelowanego CI/Quality ; odrzuca dryf zamiast wykonywać tokeny powłoki jako argumenty. Wymagane wyjście skanera SKIP/INCOMPLETE nie może ustanowić PASS. Profil rejestruje swoje zewnętrzne wykluczenia i nie zastępuje hostowanego zasięgu, macierzy testowych, pakietu ani dowodów wdrożenia. Poniższy spis prozy jest odniesieniem, a nie dowodem na to, że brama rzeczywiście działała.

Skrypty działają pod `scripts/check/` (bramy polityk) i `scripts/quality/` (silnik zapadkowy). Źródłem prawdy CI jest `.github/workflows/ci.yml`.

### Zwolnij szybką ścieżkę PR (`quality.yml`)

`.github/workflows/quality.yml` uzupełnia CI na main/release PRs, wypycha do `main`, wysyła i łączy grupy. PRs używa szybkich kontroli filtrowanych według ścieżki. Usunięto trwale wyłączoną zduplikowaną kompilację; prawdziwe czeki build/package/boot pozostają w CI. Zestaw jednostek i vitest działają tylko w CI (`Unit Tests (N/16)` i `Vitest`).

| Stanowisko                                       | Zakres                                                                                                                                               | Bloking                  |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API dokumenty referencyjne i dokumenty-wszystko                                                                                       | Tak                      |
| `Fast Quality Gates`                             | Kod PRs; kontrole statyczne, żadne zadania ci.yml nie są uruchamiane, grzechotki nowego kodu, grzechotki TS7, zapomniane testy rodzeństwa (doradcze) | Tak                      |
| `Impacted unit tests (TIA shadow)`               | Kod PRs; jednostka testuje wpływ zmian jako dowód dla #8084 (poza `Gate / Quality`)                                                                  | NIE                      |
| `Merge integrity (changelog + generated skills)` | Bez przeciągu PRs; dziennik zmian i wygenerowana synchronizacja umiejętności                                                                         | Tak, łącznie z widelcami |

#### Zapomniany raport z testów rodzeństwa

`npm run check:forgotten-sibling-tests` działa jako krok doradczy `Fast Quality Gates` i ponownie wykorzystuje moduł rozpoznawania importu za mapą wpływu testu. Dla każdego zmienionego modułu produkcyjnego raportuje deterministyczne łańcuchy `changed module/symbol -> static consumer -> candidate sibling test`, gdy w różnicowym żądaniu ściągnięcia nie ma testu kandydującego. Podsumowanie Markdown i wynik JSON są zachowywane jako artefakt przepływu pracy `forgotten-sibling-tests` do kalibracji przed jakimkolwiek wdrożeniem blokującym.

Reeksport beczek i import dynamiczny służą wyłącznie do diagnostyki rozdzielczości; nigdy nie powodują ustalenia blokującego. Recenzowane wyjątki żyją w `config/quality/forgotten-sibling-allowlist.json`. Każdy wpis musi zawierać nazwę testu konsumenta i kandydata, podać konkretne uzasadnienie i powiązać problem GitHub lub żądanie ściągnięcia. Źle sformułowane wpisy nie są zamykane. Wyjątki nie mogą pomijać usuniętego testu kandydata ani różnicy, która dodaje `.skip`/`.todo`; osłabienie asercji i inne maskowanie pozostają własnością niezależnie blokującej bramki `check:test-masking`.

### Praca: `lint`

Działa w celu zmiany kodu w dopuszczonym PRs na `main` lub `release/**`. Bloki łączą się w przypadku niepowodzenia.

| Skrypt (`npm run ...`)            | Sprawdza                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Bloking                                  |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `check:node-runtime`              | Wersja Node.js mieści się w obsługiwanym zakresie                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Tak                                      |
| `check:cycles`                    | Import cykliczny we wszystkich `src/` + `open-sse/` (oparty na AST, rozwiązany tsconfig `paths` ). Bare wychodzi z 1 za każdym razem, gdy istnieje jakikolwiek cykl (zamknięty w trybie awaryjnym od #15281) i wyświetla listę SCCs. `check:cycles:ratchet` (co działa CI ) blokuje się, gdy liczba przekracza pułap `metrics.cycles` w `quality-baseline.json` — obecnie 14, `direction: down`, więc może tylko spaść (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Tak (zapadkowy)                          |
| `check:boundary`                  | sprzęganie `open-sse → src` : unikalny import plików do plików z silnika do aplikacji (`scripts/quality/measure-boundary.mjs`; lista brzegowa to zaległości w zakresie napraw core/module-split w wersji 4). Bare raport doradczy = (taki sam jak `quality:boundary`). `check:boundary:ratchet` (co działa CI, także w pętli zapadkowej szybkich bramek `quality.yml` ) blokuje, gdy liczba przekracza pułap `metrics.boundaryOpenSseToSrc` w `quality-baseline.json` — wystawiona na zmierzonym 771, `direction: down`; `--update` tylko go obniża; względem podstawy na PRs (`--base-ref`, patrz poniżej)                                                                                                                                                                                                                                                                                                                                                                                                                            | Tak (zapadkowy)                          |
| `check:route-validation:t06`      | schematy Zod obecne na wszystkich trasach (polityka poziomu 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Tak                                      |
| `check:any-budget:t11`            | liczba `@ts-expect-error // any` nie przekracza budżetu (catraca poziomu 11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Tak                                      |
| `check:provider-consistency`      | Każdy dostawca w `providers.ts` ma pasujący wpis w `providerRegistry.ts` (i odwrotnie, na liście dozwolonych)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Tak                                      |
| `check:model-lifecycle`           | Trzy ręcznie utrzymywane tablice routingu pozostają spójne z migawką cyklu życia (#11503): `FITNESS_TABLE` (`taskFitness.ts`) nie otrzymuje wycofanego identyfikatora, który `REGISTRY` może trasować; każdy cel `BUILT_IN_ALIASES` jest obecny w `REGISTRY` i nie ma go w migawce wycofanego identyfikatora; każdy emerytowany identyfikator nadal w `REGISTRY` jest przekazywany lub wymieniony w `allowedRetiredInCatalog`; i żadne źródło ani cel `DEFAULT_DEGRADATION_MAP` nie wydaje się być wycofane w tej migawce. Nie dowodzi to, że model jest obecnie obsługiwany przez źródło na żywo. Offline — porównuje się z `config/quality/model-lifecycle.json`, odświeżanym ręcznie za pomocą `npm run quality:refresh-model-lifecycle` (sieć; nie podłączona do CI). `allowedRetiredInCatalog` to grzechotka wypalająca: dodaj wpis tylko z problemem śledzenia.                                                                                                                                                                  | Tak                                      |
| `check:fetch-targets`             | Każde `fetch("/api/...")` w `src/` po stronie klienta jest przekształcane w prawdziwe `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Tak                                      |
| `check:deps`                      | Wszystkie poziomy `npm install` -able w każdym `package.json` w repozytorium są w `dependency-allowlist.json`; nowe, nieprzypięte lub niechlujnie oznaczone pakiety                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Tak                                      |
| `audit:deps`                      | npm audyt wszystkich pięciu niezależnych plików blokujących (root, Electron, wtyczki OpenCode v1/v2 i dostawca). Wysokie i krytyczne porady blokują żądanie ściągnięcia, które zmienia `package.json` lub `package-lock.json` tych korzeni, oraz każde uruchomienie inne niż PR (conocne Release-Green otwiera bazowo-czerwone); inne żądania ściągnięcia otrzymują ostrzeżenie. Sprawdzone, wygasające wyjątki w `config/quality/dependency-audit-exceptions.json` (współdzielone z `check:vuln-ratchet`) mogą obejmować wymienione, niekrytyczne porady dotyczące pakietu przeznaczonego tylko dla deweloperów; zobacz „Wyjątki dotyczące zależności” poniżej. Brakujące lub zakończone niepowodzeniem audyty to INCOMPLETE i block. Skróty i raporty blokady poszczególnych zakresów są zachowywane.                                                                                                                                                                                                                                | Tak                                      |
| `check:lockfile`                  | Integralność każdego śledzonego `package-lock.json` (pakiety root, Electron i OpenCode ) rejestr — https, skróty integralności, adresy pasujące do nazwy pakietu, brak przesłonięć hosta                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Tak                                      |
| `check:licenses`                  | lista dozwolonych licencji SPDX dla zależności produkcyjnych                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Tak                                      |
| `check:tracked-artifacts`         | Brak artefaktów kompilacji/zatwierdzonych dowiązań symbolicznych `node_modules` (działa również w husky przed zatwierdzeniem; pre-push jest celowo lekki — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Tak                                      |
| `check:ai-attribution`            | Brak zwiastuna AI/bot `Co-Authored-By` lub stopki generowania AI w PR, tytule lub treści — Twarda reguła #16 (w pętli szybkich bramek `quality.yml` dla PR→ `release/**` — odczytuje ładunek zdarzenia, no-op off PRs — i krok tylko PR w `ci.yml` lint dla PR→ `main`; także hak husky `commit-msg` ; współautorzy ludzcy dozwoleni; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Tak (jeśli dotyczy)                      |
| `check:vitest-exclusions`         | Każde wykluczenie Vitest oznacza problem ze śledzeniem i pojawia się w `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Tak                                      |
| `check:file-size`                 | Pliki źródłowe (`.ts`/`.tsx` w `src/`, `open-sse/`, `electron/`, `bin/`) pozostają w `cap`, a pliki testowe (`*.test.ts(x)`) w `testCap`; pliki zamrożone w `file-size-baseline.json` (`frozen` / `testFrozen`) nie mogą przekraczać zapisanego rozmiaru                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Tak                                      |
| `check:error-helper`              | Odpowiedzi na błędy w executors/handlers używają `buildErrorBody()` / `sanitizeErrorMessage()` (twarda reguła #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Tak                                      |
| `check:migration-numbering`       | Nazwy plików migracji: stara seria `001`–`241` została zamrożona, a nowe pliki to `YYYYMMDDHHMMSS_<description>.sql`. W stosunku do bazy PR odrzuca migrację usuniętą, migrację o zmienionej nazwie bez wpisu dotyczącego kompatybilności oraz migrację niewłaściwą lub edytowaną, której ostateczny schemat nie dojeżdża. Działa również w haku husky przed zatwierdzeniem, gdy zatwierdzenie przygotowuje plik w `src/lib/db/migrations/` (tylko nazwy, duplikaty i zamrożone serie; porównanie z bazą pozostaje w CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Tak                                      |
| `check:public-creds`              | Brak dosłownych kluczy OAuth `client_id`/`client_secret` lub Firebase Web poza `publicCreds.ts` (twarda reguła #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Tak                                      |
| `check:db-rules`                  | Brak surowego SQL poza modułami `src/lib/db/` ; brak importu beczek z `localDb.ts` (Twarde zasady #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Tak                                      |
| `check:known-symbols`             | Wykonawcy dostawcy, strategie routingu i tłumacze zarejestrowani w ich tabelach wysyłkowych dopasowują pliki na dysku — bez osieroconych lub niezadeklarowanych symboli                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Tak                                      |
| `check:route-guard-membership`    | Każda trasa, która powoduje utworzenie procesu potomnego, jest klasyfikowana przez `isLocalOnlyPath()` (Twarde reguły #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Tak                                      |
| `check:test-discovery`            | Każdy plik `*.test.ts` / `*.spec.ts` w repozytorium jest zbierany przez co najmniej jednego uruchamiającego test (zapadka: lista sierot w `test-discovery-baseline.json` może się tylko zmniejszać)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Tak                                      |
| `check:test-tla-order`            | Żaden plik `node:test` w obszarze `tests/unit` nie rejestruje testu, trafia do najwyższego poziomu `await`, a następnie rejestruje więcej (#18045; ratchet: `test-tla-order-allowlist.json` może się tylko zmniejszać)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Tak                                      |
| `check:agent-skills-sync`         | Wygenerowane artefakty umiejętności agentów odpowiadają ich katalogowi źródłowemu (bez dryftu). Tryb zwolnienia sprawdza każdą umiejętność; funkcja PR (tryb `pr` ) sprawdza tylko te umiejętności, których wygenerowany tekst edytuje — zobacz [Wygenerowane pliki i wyprowadzone linie bazowe](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Tak (jeśli dotyczy)                      |
| `check:provider-asset-provenance` | Dostawca logos/assets posiada zarejestrowany wpis pochodzenia                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Tak                                      |
| `lint:json`                       | Pliki konfiguracyjne JSON analizują i spełniają reguły repo lint                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Tak                                      |
| `typecheck:core`                  | Kompilacja TypeScript bez błędów (tylko ostrzeżenia doradcze)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Tak                                      |
| `typecheck:noimplicit:core`       | Ścisłe `noImplicitAny` — wybiegające w przyszłość; wiele istniejących wcześniej witryn połączeń nadal wymaga adnotacji                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | **Doradczy** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` ograniczony do `src/app/(dashboard)/**` (#7033) — 27-plikowa lista dozwolonych `typecheck:core` nie zawiera żadnego panelu TSX, a `next build` nigdy jej nie sprawdza (`next.config.mjs` ustawia `ignoreBuildErrors: true`), więc regresje osieroconych identyfikatorów (#6625/#6909) były niewidoczne dla CI. Różnice względem zamrożonej linii bazowej per-file/per-TS-code (`config/quality/dashboard-typecheck-baseline.json`, ten sam wzorzec egzekwowania nieaktualnych co `check:known-symbols`) — Tylko błędy NEW wykraczające poza liczbę bazową nie spełniają bramki; zmniejszaj za pomocą `--update` gdy wcześniej istniejący błąd zostanie naprawiony.                                                                                                                                                                                                                                                                                                                                                               | Tak                                      |
| `check:build-typecheck`           | Kontrola typu produkcji całej aplikacji na `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), 27-plikowa lista dozwolonych powierzchni `typecheck:core` i brama pulpitu nawigacyjnego nie obejmują. Różni się od `config/quality/build-typecheck-baseline.json`; nowa lub zwiększona liczba na (plik, kod) kończy się niepowodzeniem, niższa liczba wymaga zapadnięcia. `--update` odmawia, gdy przebieg zawiera nową lub podniesioną parę, chyba że `--force-regressions` zostanie przekazane, i odrzuca nowo wyciszony plik, chyba że zostanie przekazany `--force-nocheck`, więc poszerzenie linii bazowej w celu uzyskania zielonego koloru i przyznanie trwałego wyciszenia to dwa odrębne, celowe działania. Goły `--force` jest odrzucany. Skanuje również zakres kompilacji pod kątem `@ts-nocheck` względem `config/quality/ts-nocheck-baseline.json`, ponieważ plik korzystający z niego nie zgłasza żadnej diagnostyki i w przeciwnym razie byłby niewidoczny dla każdej bramy. | Tak                                      |

#### Dwa programy sprawdzające typ odpowiadają inaczej

`typecheck:core` i `check:build-typecheck` kompilują różne programy w ramach różnych opcji, a ten sam plik może być czysty w jednym i pełen błędów w drugim.

`tsconfig.build.json` ustawia `"strict": false`, więc `noImplicitAny` jest wyłączone. Podstawowa konfiguracja kompiluje wyselekcjonowaną listę dozwolonych 27 plików z bardziej rygorystycznymi opcjami i podąża za wykresem importu każdego wpisu, więc pliki, które nigdy nie pojawiają się w programie kompilacji, są nadal tam sprawdzane.

Konsekwencja ma znaczenie przy ocenie, czy plik jest wpisany:** zerowa diagnostyka pod `check:build-typecheck` nie oznacza zera** . Usunięcie `@ts-nocheck` z 26 plików wykazało, że 23 z nich były czyste w programie budującym; szesnaście z nich ujawniło około 120 ukrytych błędów w ścisłym. Sprawdź oba przed wywołaniem czyszczenia pliku.

### Praca: `quality-gate`

Działa po `lint` (odczytuje raport ESLint zadania lint), równolegle z fragmentami jednostek i `test-coverage`: nie czeka na pokrycie. Bloki łączą się w przypadku niepowodzenia.

| Scenariusz                   | Sprawdza                                                                                                                                                                                | Bloking                |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| `quality:collect`            | Emituje `quality-metrics.json` (ESLint warning/error liczy się z raportu zadania lint, pokrycia OpenAPI i i18n UI ; w tym zadaniu nie ma raportu pokrycia)                              | Tak (przed grzechotką) |
| `quality:ratchet`            | Żadna metryka w `quality-baseline.json` z wyjątkiem `coverage.*` nie uległa regresji (`--allow-missing --except coverage.`; ostrzeżenia ESLint ≤ linia bazowa)                          | Tak                    |
| `check:duplication`          | Powielanie kodu (jscpd@4) nie przekracza poziomu bazowego w `quality-baseline.json`                                                                                                     | Tak                    |
| `check:complexity`           | Złożoność cyklomatyczna na poziomie pliku nie przekracza limitu (rdzeń ESLint `complexity` + `max-lines-per-function`)                                                                  | Tak                    |
| `check:cognitive-complexity` | Mechanizm zapadkowy złożoności poznawczej (`eslint-plugin-sonarjs`) — oddzielne przejście ESLint ; CI uruchamia oba połączone jako pojedynczy krok `check:complexity-ratchets`          | Tak                    |
| `check:dead-code`            | Niewykorzystany eksport/pliki zapadkowy (knip) nie cofa się w stosunku do wartości bazowej                                                                                              | Tak                    |
| `check:compression-budget`   | Budżet referencyjny kompresji — na silnik, dolny próg oszczędności tokenów nie może ulec regresowi                                                                                      | Tak                    |
| `check:type-coverage`        | Grzechotka procentowa (`type-coverage`) nie cofa się; w dużej mierze obejmuje `typecheck:noimplicit:core`                                                                               | Tak                    |
| `check:codeql-ratchet`       | Liczba alertów otwartego CodeQL nie zmniejsza się (odczyt przez `gh api`; płynne pomijanie bez tokena) Częstotliwość odświeżania — i wyzwalanie ręczne: patrz „zapadka CodeQL ” poniżej | Tak                    |
| `check:type-scale-ratchet`   | Skala typu zestawu: rozmiary poniżej 12 px i `font-bold` w `src/` spadają tylko (`typeScaleSubFloorSizes`, `typeScaleFontBold`); również w haku przed zatwierdzeniem                    | Tak                    |

#### Zapadka zasięgu działa w `test-coverage`

Metryki `coverage.*` `quality-baseline.json` nie są oceniane w `quality-gate`. Zadanie `test-coverage` („Zasięg”) ocenia je samo, zaraz po kroku tworzącym scalony raport (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` przechowuje metryki, których nazwa zaczyna się od przedrostka, `--except <prefix>` przechowuje każdą inną metrykę (`scripts/quality/lib/metric-filter.mjs`). Za pomocą `--only coverage.` kolektor czyta podsumowanie zasięgu i nic więcej: żadnego spaceru ESLint i żadnych artefaktów lint, więc `test-coverage` nie zależy od `lint`.
- Uruchomienie w `test-coverage` jest rygorystyczne: nie ma `--allow-missing`, więc metryka `coverage.*` linii bazowej, której nie zawiera raport, nie spełnia zadania. Filtr, który nie wybiera żadnej metryki bazowej (literówka w przedrostku), powoduje wyjście 2 zamiast przejść z metryką zerową.
- Każda metryka linii bazowej jest oceniana na podstawie dokładnie jednego z dwóch stanowisk pracy; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` odczytuje linię bazową i `ci.yml` i kończy się niepowodzeniem, gdy dwa plasterki nakładają się na siebie lub pozostawiają metrykę poza.

Dlaczego podział: `quality-gate` czekała, aż `test-coverage` tylko przeczyta podsumowanie zasięgu, co umieszczało całe zadanie na końcu ścieżki krytycznej CI, a jego `--allow-missing` zamieniło raport o braku zasięgu w wskaźnik pominięcia zasięgu. Deterministyczne mechanizmy zapadkowe uruchamiają teraz wszystko, co dzieje się z fragmentami jednostek lub zadaniem pokrycia. Regresja zasięgu kończy się niepowodzeniem zadania `test-coverage` (sprawdź „Pokrycie”), a nie „Jakość Ratchet”.

#### Zasięg jednostek: scalony na fragment

Każdy `test-unit` składa własne, surowe pokrycie V8, a `test-coverage` składa 16 wyników w raport, który decyduje. Przy każdym zdarzeniu (żądanie ściągnięcia, wypychanie, kandydat do omnikolejki, `merge_group`, wysyłka):

- każdy fragment obsługuje pakiet z surowym pokryciem V8, uszczelnia go (`prepare-v8-coverage.mjs pack`), składa zapieczętowany artefakt w jeden częściowy agregat (`prepare-v8-coverage.mjs merge-shard`, z przyjęciem, weryfikacją i złożeniem używanym `prepare` ) i przesyła go jako `coverage-partial-<attempt>-<shard>`. Część zawiera zapieczętowany surowy manifest, z którego został złożony (`pack-manifest.json`, bajt po bajcie). Zielony odłamek nie przesyła niczego innego; czerwony fragment nadal przesyła swoje surowe pliki jako `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` wybiera producenta każdego fragmentu za pomocą `select-v8-coverage.mjs <receipt> 16 partial` (ostatnia próba fragmentu, udana, z wykonanymi etapami pakowania, scalania i przesyłania: zasada, zgodnie z którą przestrzegały surowe artefakty, zgodnie z własną polityką odbioru `v8-shard-partial-provenance-v1`), pobiera te 16 części według identyfikatora artefaktu, składa je (`prepare-v8-coverage.mjs combine`) i renderuje raport c8 z powyższymi progami i zapadką pokrycia.

Nie udaje się zamknąć. `combine` zatrzymuje zadanie przed uruchomieniem c8, gdy brakuje części, pochodzi ona z innej próby, została uruchomiona lub jest kandydatem, została zmieniona (jego spakowany lub surowy skrót), jest surowym artefaktem pod nazwą części, nie jest tym, który wybrał paragon, została scalona z innym katalogiem głównym kasy niż pozostałe lub podaje surowe dane wejściowe, bajty lub potencjalne źródła inne niż zapieczętowany manifest, który zawiera. `prepare` i `merge-shard` odmawiają częściowego pod nazwą surowego artefaktu, a każdy oczekiwany fragment musi zapewniać pokrycie instrumentalne. Sprawdzenie zapieczętowanego manifestu ma charakter deklaratywny: dowodzi, że częściowy manifest i manifest, który zawiera, zgadzają się, a nie to, że częściowy został złożony z tych surowych akt, więc częściowy sfałszowany i ponownie zapieczętowany z pasującym manifestem przechodzi, tak jak sfałszowany surowy artefakt przeszedł wcześniej. `tests/unit/build/v8-shard-partials.test.mjs` i `tests/unit/build/v8-partial-selection.test.mjs` przypinają odmowy; `tests/unit/build/ci-coverage-per-shard.test.mjs` przypina przepływ pracy i wykonuje jego kroki od końca do końca.

Zmierzone na rzeczywistych przebiegach (46251359087 i 46277472990): część waży 25–29 MB podczas gdy surowy artefakt odłamka ważył 2,6–2,8 GB. Fragment działa o 40–70 s dłużej: `merge-shard` zajmuje 55–90 s, a surowe przesyłanie, które zastępuje, trwało 15–26 s. Najwolniejszy odłamek mierzony po połączeniu w środku zajął 27,8 minuty, około 7 poniżej limitu `test-unit` wynoszącego 35 (przy każdym zdarzeniu). Krok scalania ma dwa pułapy, więc zawieszone scalanie kończy się niepowodzeniem, a odłamek nadal zachowuje swoje nieprzetworzone pliki: polecenie jest uruchamiane pod `timeout --kill-after=30s 300` w powłoce zadania, a 6-minutowe `timeout-minutes` kroku pozostaje zabezpieczeniem agenta uruchamiającego. Sam sufit agenta nie zadziałał, gdy zawisł odłamek 3 kandydata b156 (zadanie 142010779551, anulowane po przekroczeniu limitu zadania 30 minut później). Jego sterta wynosi 2048 MB na izolat V8: główny wątek i do 4 wątków weryfikacyjnych pozostają w 16 GB biegacza, gdzie 8192 MB każdy pozwolił na 40 GB. Czas powraca w `test-coverage`: nie pobiera już surowych artefaktów (126–259 s; 211 MB częściowych zamiast 21,8 GB), nie zwalnia już najpierw dysku biegacza (52–147 s; hostowany biegacz miał 87 GB wolnych przed wykonaniem tego kroku) i nie wykonuje już surowego składania, co spowodowało, że bramka + raportu Merge + podjęła 711–764 s; `combine` trwało 26–29 s.

**Jedna zmiana w liczbach.** Zgięcie na fragment zgadza się z pełnym złożeniem każdego nieprzetworzonego sygnału wejściowego liczby wykonań przy każdym przesunięciu każdej funkcji (w tym przebiegu porównano 87 079 funkcji, żadna z inną liczbą) i tak dalej, instrukcje, linie i funkcje, które były identyczne. Nie zgadza się co do sposobu zagnieżdżenia sąsiednich zakresów: biblioteka scalania łączy sąsiednie zakresy o równej liczbie na każdym kroku, więc zagnieżdżanie zależy od kolejności spotykania się próbek, a c8 zlicza jedną gałąź na zakres. W tym przebiegu fałd na fragment wyniósł 1360 więcej pokrytych gałęzi i łącznie 1359 więcej gałęzi: 84,86% osiągnęło 84,93% (+ 0,07 punktu). Jest to jednorazowe przesunięcie metody, a nie szum: zmiana kolejności tych samych danych wejściowych pełnego złożenia przesunęła liczbę rozgałęzień najwyżej o 5 na 10 838 na próbce 159 nieprzetworzonych plików. Zapadka pokrycia nie porusza się z tego powodu: `coverage.branches` (linia bazowa 65.08, kierunek w górę) zawodzi tylko przy upadku, a `--require-tighten` ma charakter doradczy, podczas gdy `_policy.requireTighten` to `false` (faza prędkości). Poziom bazowy jest ponownie mierzony przez wydanie, a nie przez tę zmianę.

**Jak zdecydowano o zmianie.** Do momentu zmiany scalanie poszczególnych fragmentów przebiegało w cieniu w przypadku żądań ściągnięcia, obok pełnego złożenia, a `scripts/ci/compare-v8-coverage-shadow.mjs` porównał oba (artefakt `coverage-shadow-compare`, przechowywany 14 dni). Jego `acceptable` wymagało również, aby sumy rozgałęzień mieściły się w zmierzonym szumie porządku (0,05% wartości odniesienia), który powyższa różnica zagnieżdżenia przekracza ze względu na konstrukcję, więc kryterium przełącznika jest `equivalent`: te same wejścia, skrypty, funkcje i mapy źródłowe, ta sama liczba przy każdym przesunięciu oraz identyczne instrukcje, linie i funkcje. Pełne złożenie (`prepare`, które `select-v8-coverage.mjs` nadal służy, gdy nie jest wymieniony żaden rodzaj) i porównanie pozostają do użytku lokalnego: złóż te same zapieczętowane surowe artefakty w obie strony i porównaj.

**Znany limit.** Częściowy nie zawiera dowodów transformacji, więc `combine` nie może rzutować układu jednego fragmentu źródła na inny: odrzuca fragmenty scalone z przodu pod różnymi korzeniami kasy (`partial-checkout-roots-differ`). Hostowani biegacze sprawdzają jedną ścieżkę, więc fragmenty tam nigdy się nie różnią. Zmienna repozytorium, która wysyła fragmenty testowe żądania ściągnięcia do samoobsługowych gniazd (wyłączona od 28.10.2026 r.), uruchamia je różnymi ścieżkami: włączona, zadanie pokrycia każdego takiego żądania ściągnięcia kończy się niepowodzeniem z tą odmową, dopóki częściowe części nie przeniosą tego dowodu (`docs/ops/RUNNER_BOX.md`).

Wiadomo, że jeden przypadek zmienia liczbę wykonań: próbka na poziomie funkcji (bez szczegółów blokowych), która zawiera liczbę. V8 raportuje funkcje bez szczegółów blokowych tylko wtedy, gdy nigdy nie działały, a żadna z liczbą nie pojawiła się w 171 tysiącach rzeczywistych próbek funkcji; scalanie przyrostowe zachowa liczbę pierwszych dwóch takich próbek, więc wynik będzie zależał od tego, które próbki spotkają się jako pierwsze.

### Praca: `quality-extended`

Zadanie mieszane, bez `continue-on-error` na poziomie stanowiska: krok, który przechodzi `--ratchet` nie spełnia zadania według zmierzonej regresji w porównaniu z `quality-baseline.json`. Doradcze są tylko `check:circular-deps` i krok instalacji skanera (poziom kroku `continue-on-error: true`). Skanery zewnętrzne instaluje się poprzez `gh release download`; `check:secrets` samoprzeskakuje (wyjście 0), gdy nie ma gitleaks, podczas gdy `check:vuln-ratchet`, `check:workflows` i `check:openapi-breaking` nie zamykają się, gdy brakuje ich pomiaru.

| Scenariusz               | Sprawdza                                                                                                                                                                                                                                  | Bloking                                            |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `check:circular-deps`    | Brak zależności cyklicznych (dpdm)                                                                                                                                                                                                        | **Doradczy**                                       |
| `check:bundle-size`      | Rozmiar pakietu nie przekracza limitu; niemierzalny rozmiar też zawodzi                                                                                                                                                                   | **Blokowanie za pomocą --ratchet**                 |
| `check:secrets`          | Tajne skanowanie (gitleaks) — pomija, jeśli nie ma pliku binarnego                                                                                                                                                                        | **Blokowanie za pomocą --ratchet**                 |
| `check:vuln-ratchet`     | Luki w zabezpieczeniach zależności (skaner osv) nie cofają się — `--ratchet` kończy się niepowodzeniem, ponieważ INCOMPLETE (wyjście 2), jeśli nie zostało zmierzone                                                                      | **Blokowanie za pomocą --ratchet**                 |
| `check:workflows`        | Lint przepływu pracy (actionlint + zizmor); skanery missing/broken, nieprawidłowe raporty lub brakująca linia bazowa zapadki nie działają, ponieważ INCOMPLETE. Prawidłowe ustalenia są zgodne z wybraną polityką strict/advisory/ratchet | Wymagane wykonanie; Blokada grzechotki Zizmor w CI |
| `check:openapi-breaking` | Publiczny kontrakt API względem zatwierdzeń przypiętych zdarzeń (PR merge-base, push before, merge-group base; pierwszy rodzic kasy scheduled/manual ); wymagany pomiar nie powiódł się zamknięty                                         | **Blokowanie za pomocą --ratchet**                 |

#### Tajny zasięg skanowania i historia Git

`check:secrets` skanuje ograniczoną listę katalogów (`SECRET_SCAN_DIRS`) oraz, w katalogu tymczasowym, śledzone pliki w katalogu głównym repozytorium. Lista zawiera `tests/` i `docs/`. Tymczasowy katalog główny utrzymuje `node_modules/` i każdy inny katalog poza zasięgiem, więc brama pozostaje w budżecie czasowym zadania. Test regresji kończy się niepowodzeniem, jeśli jedna z tych lokalizacji zostanie usunięta ze skanowania. Znane fałszywe wartości w urządzeniach testowych i przykładach dokumentacji są pojedynczo umieszczane na liście dozwolonych w `.gitleaks.toml`, każda z podaniem przyczyny; nowa wartość nadal liczy się jako wynik.

Pełna historia Gita to** nie** skanowane zgodnie z harmonogramem. Skanowanie drzewa roboczego CI obejmuje każdą śledzoną lokalizację powyżej, a skanowanie `--staged` przed zatwierdzeniem obejmuje pliki etapowe każdego zatwierdzenia, ale żadne z nich nie obejmuje pokrycia historycznego. Powtarzający się spacer po historii `gitleaks git` przeskanowałby ponownie każdą historyczną plamkę przy każdym uruchomieniu, potrzebowałby własnej linii bazowej dla urządzeń testowych, których ścieżki zmieniły się od czasu ich zatwierdzenia i rośnie bez ograniczeń wraz z rozwojem historii; że w przypadku tej bramki nie zaakceptowano kosztów bieżących. Jeśli w historii podejrzewa się wyciek, uruchom lokalnie `gitleaks git` w zakresie, którego dotyczy problem, i zamień dane uwierzytelniające.

### Praca: `docs-sync-strict`

Działa w celu uzyskania dokumentów lub zmian w kodzie w dopuszczonym PRs do `main` lub `release/**`. Bloki łączą się w przypadku niepowodzenia. Zadanie `docs-gates` w `quality.yml` uruchamia również `check:docs-all` dla tych zmian.

| Scenariusz                     | Sprawdza                                                                                                                                                          | Bloking                            |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| `check:docs-all`               | Metabrama, która uruchamia sekwencyjnie 6 podbram poniżej                                                                                                         | Tak                                |
| ↳ `check:docs-sync`            | spójność wersji CHANGELOG i OpenAPI, ścisłe kopie lustrzane `llm.txt`, gdy PR edytuje katalog główny, oraz pełna kontrola lustrzana w trybie wydania              | Tak                                |
| ↳ `check:docs-counts`          | Liczy się proza (liczba dostawców, liczba migracji itp.). Dwa tryby: `pr` w funkcji PRs, `release` w innym miejscu — patrz „Wartości pochodne” poniżej            | Tak                                |
| ↳ `check:env-doc-sync`         | Każde env var w `.env.example` jest udokumentowane w tabeli dokumentów i odwrotnie                                                                                | Tak                                |
| ↳ `check:deprecated-versions`  | Flaguje wersje wyraźnie przypisane do OmniRoute (3.6.x i starsze). Ignoruje daty.                                                                                 | Tylko z `--strict`                 |
| ↳ `check:doc-links`            | Wewnętrzne linki do przecen w dokumentach prowadzą do prawdziwych plików (formularz `[text]`/`(path)` )                                                           | Tak                                |
| ↳ `check:fabricated-docs`      | Trasy, zmienne env, polecenia CLI, nazwy haków i ścieżki plików cytowane w dokumentach istnieją w bazie kodu. Twarda brama przez `--strict`; soft-fail bez flagi. | Tak (przez `--strict` w CI)        |
| `check:cli-i18n`               | CLI klucze `t()` istnieją w `bin/cli/locales/en.json` (oba tryby); pt-BR / zh-CN / zh-TW parzystość z `en.json` tylko w trybie zwolnienia                         | Tak                                |
| `check:openapi-coverage`       | Specyfikacja OpenAPI obejmuje przynajmniej część rzeczywistych tras                                                                                               | Tak                                |
| `check:openapi-security-tiers` | Adnotacje poziomu zabezpieczeń w `openapi.yaml` są zgodne z klasyfikacją `routeGuard.ts`                                                                          | **Blokowanie (w jednym kierunku)** |
| `check:openapi-routes`         | Każda ścieżka w `openapi.yaml` prowadzi do prawdziwego `route.ts` (antyhalucynacja)                                                                               | Tak                                |
| `check:docs-symbols`           | Każde odniesienie do `/api/...` w `docs/**/*.md` sprowadza się do prawdziwego `route.ts` (antyhalucynacja)                                                        | Tak                                |
| `i18n translation drift`       | `docs/i18n/**` Mirrors vs `.i18n-state.json` — Advisory na temat PRs (lustrza są odświeżane przez falę tłumaczeń), ścisłe w trybie push i co noc                  | **Doradczy** na PRs                |

#### Lustrzane tłumaczenia tłumaczeń są plikami pochodnymi (tryb PR vs tryb zwolnienia)

Fala tłumaczeń (`docs/i18n-*` / `chore/i18n-*`, w tym zaplanowane `i18n-mirror-refresh.yml`) i odświeżenie wydania przepisują przetłumaczone wersje lustrzane i `.i18n-state.json`. Funkcja PRs zmieniająca root `llm.txt` również zatwierdza jego mechaniczne kopie. Bramy lustrzane rozstrzygają swój tryb poprzez `scripts/check/lib/gateMode.mjs` w tej kolejności, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, a następnie zdarzenie Actions. Lokalne uruchamianie domyślnie to `release`.

- `check:docs-sync` uruchamia każde sprawdzenie w trybie zwolnienia. Tryb PR sprawdza wersje package.json/OpenAPI, główne nagłówki CHANGELOG i zastąpione dokumenty. Oddział główny zadeklarowany jako autor tłumaczeń w `config/quality/derived-paths/*.json` ściśle sprawdza obydwie wersje lustrzane. PR, który edytuje `llm.txt` lub jego kopie, uruchamia ścisłą kontrolę `llm.txt`, a PR, która edytuje przetłumaczone kopie lustrzane CHANGELOG przeprowadza ścisłą kontrolę CHANGELOG. Obydwa zadania dokumentów używają pierwszego elementu nadrzędnego zatwierdzenia scalania akcji PR jako podstawy różnicy. Kiedy PR zmienia root `llm.txt`, uruchom `node scripts/i18n/sync-llm-mirrors.mjs` i zatwierdź jego dane wyjściowe wraz ze zmianą root. W przypadku innych PRs kontrola spójności toleruje odziedziczony dryf `llm.txt`, gdy istnieje każde lustro, zachowuje separator `---` i przenosi albo treść główną, albo treść współdzieloną przez większość serwerów lustrzanych.
- `check:pr-derived-paths` zezwala na te kopie mechaniczne wraz ze zmianą root `llm.txt`, gdy zatwierdzone kopie odpowiadają wynikom kopiarki z wersji podstawowych, łącznie z ich nagłówkami ustawień regionalnych. Inne tłumaczenia są zgodne z istniejącymi regułami rodziny pochodnej.
- Przechwytywanie przed zatwierdzeniem uruchamia `check-docs-sync.mjs --mode=pr` ponieważ zwykłe uruchomienie lokalne domyślnie pracuje w trybie zwolnienia, w którym przestarzały serwer lustrzany odziedziczony z bazy blokuje każde kolejne zatwierdzenie do czasu uruchomienia fali tłumaczenia. Ta sama zasada dotyczy każdej bramki obsługującej tryb uruchamianej przez hak Husky, przy czym hak przechodzi przez `--mode=pr` i uruchamia się w trybie zwolnienia, co zapewnia ścisły werdykt.
- Testy jednostkowe zawartości lustrzanej (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) Tryb wydania — potwierdza każde ustawienie regionalne. Tryb PR potwierdza tylko te serwery lustrzane, które są aktualne w źródle angielskim zgodnie z `.i18n-state.json` (hasz całego pliku lub skrót nagranej sekcji sekcji, piny testowe) i pomija nieaktualne nie bez powodu. Sprawdzanie pochodzenia `target_hash` jest przeprowadzane dla każdej lokalizacji w obu trybach. Świeżość to `##` plus sekcja spacji, jednostka skrótu `run-translation.mjs` ; długa sekcja (inwentarz bramek tego pliku zajmuje około połowy) oznacza, że jakakolwiek edycja w nim zawarta powoduje, że te serwery lustrzane są przestarzałe, a ich twierdzenia w trybie PR przechodzą do następnej fali. Kotwica, której źródło angielskie już nie zawiera, opiera się na porównaniu całego pliku.
- `i18n translation drift` — porada dotycząca PRs, ścisła w przypadku push, co noc i w przypadku wydania, więc nieaktualne lustro nie może być dostarczane w wydaniu.

`scripts/i18n/sync-llm-mirrors.mjs` (również eksportowany jako `syncLlmMirrors()`, z `--dry-run`) przepisuje kopie lustrzane `llm.txt` w PR, które zmieniają ich źródło. Odświeżenie wydania, fala tłumaczeń i zaplanowane `i18n-mirror-refresh.yml` również to uruchamiają. Zaplanowane odświeżenie wykrywa odziedziczony dryf podczas pracy próbnej i synchronizuje kopie przed `check:docs-all`.

Generowanych jest dwanaście README SVGs pod `docs/diagrams/` (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` regeneruje je wszystkie). Każdy z nich ma test jednostkowy porównania bajtów (`tests/unit/docs/readme-*-svg.test.ts`, zadanie `test-unit`), który kończy się niepowodzeniem, gdy zatwierdzony plik jest nieaktualny w trybie zwolnienia; w PR, `check:generated-artifacts` ocenia SVG które PR edytuje, a dryf bazy pozostawia się do odświeżenia wydania (zobacz [Wygenerowane pliki i wyprowadzone linie bazowe](#generated-files-and-derived-baselines-written-at-release) ). — i `check:docs-counts` odczytują liczby kanoniczne ze swoich węzłów `<text>` — dlatego krok tworzenia konspektu sprawia, że każdy zarysowany ciąg znaków w pliku jest niewidoczny `<text>`. Kontrola liczb kanonicznych SVG odczytuje pliki wymienione w `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, plus `public/images/tier-flow-dark.svg` i `tier-flow-light.svg`; twierdzenia dotyczące bezpłatnego na zawsze, wpisu do katalogu, puli cyklicznej i czynników scoringowych również brzmią `promise-pillars.svg`, `free-tier-budget.svg` i `strategies-grid.svg`. Liczby, które generują te generatory (całkowita liczba dostawców, narzędzia MCP, strategie routingu, dostawcy free-forever,…) pochodzą z migawki faktów `docs/reference/derived-facts.json` do `scripts/docs/readmeFacts.mjs`, a nie z literałów, więc ponowne wygenerowanie diagramu w dowolnej gałęzi odtwarza zatwierdzony plik. `free-tier-budget.svg` rysuje swoje wiersze z tej samej migawki (`code.freeTierBudget`, podsumowanie katalogu, rekordy sondy faktów), więc zmiana w `FREE_MODEL_BUDGETS` dociera do karty przy następnym odświeżeniu, zamiast zmieniać kolor CI na czerwony.

### Wartości pochodne: tryby bramek `pr` i `release`

Funkcja PR nigdy nie zapisuje wartości zależnej od stanu jej bazy: dostawcy, migracji, liczników narzędzi MCP i strategii, liczb SVG README, migawki faktów. W jednym kroku przeliczane są wszystkie z nich, `npm run release:refresh-derived`, uruchamiane przez wydanie i przez nocne odświeżanie PR. Więc** pomiędzy wydaniami podstawa z założenia stoi za żywym kodem** , a bramka lub test porównujący drzewo z aktywnym kodem byłby czerwony na każdym PR po tym, jak rodzeństwo dodało dostawcę. Bramki oceniające wartości pochodne działają zatem w jednym z dwóch trybów rozstrzyganych przez `scripts/check/lib/gateMode.mjs` (wygrywa pierwszy mecz):

1. `--mode=pr|release` w wierszu poleceń;
2. zmienna środowiskowa `OMNIROUTE_GATE_MODE` (`pr` lub `release`);
3. automatycznie, ze zdarzenia GitHub Actions: `pull_request`, którego głową nie jest `release/v*`, `merge_group` lub push do `omni-queue/**` → `pr`; wszystko inne (wypychanie, harmonogram, wysyłka, wydanie PR `release/v* → main`, dowolne uruchomienie lokalne) → `release`.

Co `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) zawodzi w każdym trybie:

| Tryb      | Nie udaje się                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Potrzebuje żywych faktów |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `release` | Każde sprawdzenie, ścisła równość z faktami zebranymi z drzewa (zachowanie, jakie zawsze miała brama): nieaktualna liczba, wersja, poziom zasięgu lub numer SVG to dryf STRICT                                                                                                                                                                                                                                                                                  | Tak                      |
| `pr`      | Jedynie to, co spowodowała zmiana, różniło się od bazy PR z tymi samymi ekstraktorami roszczeń: (1) wartość zarządzana, która nie istniała w bazie dla tego czeku i pliku („PR edytował numer zarządzany — przywracał linię do tekstu podstawowego”); (2) wymagane roszczenie o przenoszenie podstawy i utratę głowy. Niezmienniki treści, które nie wymagają faktów, działają jak w trybie wydania; kontrole dotyczące tylko wydania są wymienione i pominięte | NIE                      |

Pliki instrukcji agenta zawierają** NIE** w ogóle pochodna liczba: `AGENTS.md`, `llm.txt` (i jego kopie `docs/i18n/*/llm.txt` ), fork bs `AGENTS.md`, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` i każde `skills/*/SKILL.md` wskazują na źródło (na przykład `ROUTING_STRATEGY_VALUES` w `src/shared/constants/routingStrategies.ts`) i zamiast tego na `npm run facts`. Niezmiennik „Brak pochodnych zliczeń (plik instrukcji agenta…)” nie zlicza w tym przypadku (dostawcy, migracje, narzędzia i zakresy MCP, strategie routingu, współczynniki punktacji, pakiety trybów) w obu trybach, więc odświeżanie wersji nigdy nie musi przepisywać pliku instrukcji.

W trybie `pr` gałęzie piszące mogą edytować zarządzane wartości: `chore/derived-*` (nocne odświeżanie PR), `release/v*` oraz fale translacyjne `docs/i18n-*` i `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Partie kolejki (`merge_group`, Mergify drafts , `omni-queue/**`) nie są ponownie oceniane: sumują PRs bramkę już ocenioną, jedną po drugiej.

Kody wyjścia: `0` clean · `1` STRICT dryf (lub miękki dryf z `--strict`) lub naruszenie wartości zarządzanej · `2` infrastruktura — nie można zebrać faktów o kodzie (awaria sondy tsx lub przekroczono limit czasu; limit czasu wynosi `OMNIROUTE_FACTS_TIMEOUT_MS`, domyślnie 600000 ms) lub w przypadku CI nie można rozwiązać bazy różnicowej PR. Wyjście 2 nigdy nie oznacza rozbieżności w dokumentacji: uruchom ponownie zadanie lub napraw środowisko.

Gdzie działa każdy tryb:

| Gdzie                                                                                                                 | Tryb                                                                                                                                                                                                                          |
| --------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Funkcja PR — `ci.yml` praca `docs-sync-strict`, krok `quality.yml` „Dokładność dokumentów”                            | `pr` (automatyczny); zadanie przekazuje bazę jako `BASE_SHA` i sprawdza za pomocą `fetch-depth: 2`                                                                                                                            |
| `merge_group`, kandydaci `omni-queue/**`, pełna lista bram pociągu łączącego                                          | `pr`                                                                                                                                                                                                                          |
| Zwolnij PR (`release/v* → main`), wypchnięcia, uruchomienia zaplanowane i ręczne                                      | `release`                                                                                                                                                                                                                     |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                          | elementy HARD działają z `OMNIROUTE_GATE_MODE=pr` („czy baza się zepsuła?”); element DRIFT `derived-refresh` uruchamia `npm run release:refresh-derived -- --check` (widok ścisły, nigdy nie otwiera podstawowego czerwonego) |
| Wydanie (fazy `/generate-release` 0a i 1; okablowanie umiejętności jest osobną zmianą zatwierdzoną przez właściciela) | `npm run release:refresh-derived` zapisuje pliki pochodne; Własne kontrole wydania PR działają następnie w trybie `release`                                                                                                   |
| `nightly-derived-refresh.yml` (codziennie, najwyższe `release/vX.Y.Z`, pomijane w przypadku zamrożenia wydania)       | `npm run release:refresh-derived -- --profile=nightly`; na różnicy utrzymuje ONE PR otwarte z `chore/derived-refresh`; nigdy nie łączy                                                                                        |

Polecenia, które za nim stoją:

- `npm run facts` wypisuje każdą liczbę pochodną jako JSON (`scripts/release/facts.mjs`). `--key=code.mcpTools` wypisuje jedną wartość, `--snapshot` czyta zatwierdzoną migawkę zamiast aktywnego drzewa. Wyjście 2, gdy nie można zebrać faktów.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) ponownie oblicza wyprowadzone pliki w jednym przebiegu, w następującej kolejności (identyfikatory kroków dla `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (migawka), `docker-pulls`, `numbers` (plan przepisywania bramki zliczającej zastosowany do dokumentów, a następnie przeniesiony do ich serwerów `docs/i18n/` ), `readme-diagrams`, `skills` (wygenerowany `SKILL.md`), `e2e-timings` (pominięty do momentu, gdy drzewo wyśle `syncE2eTimings`), `ui-keys` (przycina klucze `en.json` i przy domyślnym `--rewritten-since=<ref>` — `origin/main` — ponownie kolejkuje angielskie wartości przepisane od ostatniej wersji; wartości są tłumaczone w tym samym przebiegu przez backend skonfigurowany w środowisku lub w `.env` (`OMNIROUTE_TRANSLATION_*`, tylko te klucze są czytane) lub przez silnik Google. Bez backendu nigdy nie zapisuje znaczników `__MISSING__` : profil wydania kończy się niepowodzeniem, nightly pomija klucze, a `--allow-untranslated` je zapisuje celowo), `llm-mirrors` i `verify-generated` (po zapisie, `check:generated-artifacts` i `check:agent-skills-sync` w trybie zwolnienia muszą przejść; pominięte w `--check` i gdy `--only` je opuszcza; błąd to wyjście 2). Krok `changelog` polega na wyrażeniu zgody (`--with-changelog`, tylko profil wydania). `--profile=nightly` nigdy nie dotyka roszczeń do wersji. W przypadku `-- --check` nic nie zapisuje i wychodzi z 1, gdy jakikolwiek plik ulegnie zmianie lub zarządzana wartość wymaga ręcznej edycji (wyszczególnia oba); wyjście 2 w przypadku awarii infrastruktury. `--json` wypisuje wynik jako JSON. Krok `docker-pulls` sumuje liczbę pobrań `diegosouzapw/omniroute` i `cheaperinference/omniroute` na Docker Hub i zapisuje sformatowany identyfikator do `docs/badges/docker-pulls.json`. Krok ten jest pomijany w `--check`, a odświeżanie jest kontynuowane z nienaruszonym istniejącym plikiem identyfikatora, jeśli żądanie Docker Hub zakończy się niepowodzeniem.
- `docs/reference/derived-facts.json` to migawka faktów, której użyto podczas ostatniego odświeżenia. Tylko odświeżenie to zapisuje. Generatory README SVG czytają to, a testy jednostkowe czasu PR porównują zatwierdzone dokumenty i wygenerowane za ich pomocą pliki — Never z aktywnym kodem. Pojedyncze porównanie pakietu na żywo to „odświeżenie wydania zamyka cykl” w `tests/unit/check-docs-counts-sync.test.ts`: w przypadku faktów na żywo plan przepisywania odświeżenia zastosowany w pamięci nie pozostawia żadnego dryfu STRICT, którego nie raportuje, a ponowne planowanie niczego nie zmienia.

Aby odtworzyć lokalnie (domyślnie uruchomienie lokalne to `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Bez rozpoznawalnej bazy (bez `BASE_SHA`/`BASE_REF`, bez lokalnego `origin/release/v<version>`) lokalne uruchomienie `pr` wyświetla ostrzeżenie i pomija różnicę zamiast kończyć się niepowodzeniem.

### Praca: `i18n-ui-coverage`

| Scenariusz                           | Sprawdza                                                                                                                                                                                                              | Bloking                     |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `check-ui-keys-coverage` (wbudowane) | Zasięg klucza UI i18n wynosi 65% ≥                                                                                                                                                                                    | Tak (oba tryby)             |
| `check:ui-icu`                       | Każda wiadomość w każdym katalogu UI kompiluje się z `IntlMessageFormat`                                                                                                                                              | Tak (oba tryby)             |
| `check-ui-value-drift` (wbudowane)   | Przepisany angielski** wartość** nie pozostawia po sobie żadnego przestarzałego tłumaczenia                                                                                                                           | Tak (tylko tryb zwolnienia) |
| `check-new-key-coverage` (wbudowane) | A** nowy** Klucz angielski jest tłumaczony w każdej lokalizacji. —, znacznik `__MISSING__:` jest odrzucany                                                                                                            | Tak (tylko tryb zwolnienia) |
| `check-key-completeness` (wbudowane) | Każdy katalog UI (a w przypadku `--catalog=cli` każdy katalog CLI ) zawiera dokładnie zestaw kluczy swojego `en.json`; w trybie `pr` każdy katalog, który PR zmienił względem siebie w bazie scalania                 | Tak (oba tryby)             |
| `check-translation-ratio`            | Rzeczywisty współczynnik tłumaczeń na lokalizację (identyczne z angielskim / symbol zastępczy / brakujące liście poza listą dozwolonych) nie może przekraczać `config/quality/i18n-translation-baseline.json` + slack | Tak (tylko tryb zwolnienia) |

Potrzebuje `fetch-depth: 0` — bramka dryfu wartości różnicuje `en.json` w stosunku do podstawy scalania.

**Dwa tryby (od 2026-11-13).** Funkcja PR dodaje lub przepisuje klucze w `en.json` (i `bin/cli/locales/en.json`) i nie dotyczy żadnych innych ustawień regionalnych; `check:pr-derived-paths` (zadanie `pr-test-policy`, rodzina `config/quality/derived-paths/translation.json`) nie spełnia funkcji PR która to robi. Pozostałe ustawienia regionalne są uzupełniane raz na wydanie przez `release:refresh-derived`, które wywołuje `syncUiKeys()` w `scripts/i18n/sync-ui-keys.mjs` (dodaj brakujące klucze, usuń pominięte, zaznacz tłumaczenia przepisanego języka angielskiego za pomocą `rewrittenSinceRef`, przetłumacz) lub przez falę tłumaczeń. Bramki odczytują tryb z `scripts/check/lib/gateMode.mjs`: w trybie `pr` (cecha PRs, `merge_group`, `omni-queue/**`) bramki trybu zwolnienia powyżej drukują `SKIP reason=pr-mode` i wychodzą 0; w trybie `release` (wydanie PR, wypychanie do `main`, `workflow_dispatch`, uruchamianie lokalne) są rygorystyczne jak poprzednio, a w wydaniu PR osoby świadome różnic dostają `BASE_REF=origin/main`, więc oceniają każdy klucz dodany lub przepisany przez cykl. Przejrzyj werdykt dotyczący funkcji PR lokalnie za pomocą `--mode=pr`.

PR, która nadal zmienia katalogi regionalne w trybie `pr` (fala tłumaczenia, odświeżenie wydania, poprawka dotycząca tylko tłumaczenia) nie jest pomijana: `check-key-completeness` ocenia każdy zmieniony katalog względem tego samego katalogu w bazie scalania (`scripts/i18n/lib/touched-catalogs.mjs`) i kończy się niepowodzeniem w przypadku klucza utraconego katalogu, braku klucza `en.json`, prawdziwego tłumaczenia zamienionego na znacznik `__MISSING__:` lub na tekst angielski lub wartości, która nie interpoluje już placeholders/tags angielskiego ciągu, którego nie zrobiło PR dotknąć. Katalog nowy w PR musi zawierać cały zestaw kluczy `en.json`. Obejmuje to, w przypadku katalogów, których dotyka PR, to, co zobaczyłyby bramki współczynnika i parzystości CLI.

Testy jednostkowe parzystości ustawień regionalnych (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) działają w tych samych trybach poprzez `tests/_helpers/localeParityMode.ts`: w trybie `pr` pomijają potwierdzenia parzystości kluczy i pozostawiają wydaniu odświeżenie symbolu zastępczego parzystości kluczy, których angielski zmienił się od czasu połączenia bazowego (każdy klucz, gdy płytkie sprawdzenie zadania testu jednostkowego nie może go odczytać). Tym pomocnikiem jest** tylko** usankcjonowane pominięcie warunkowe trybu: `check:test-masking` zlicza `.skip(` i `{ skip: true }`, ale nie obliczone `{ skip: "<reason>" }` które zwraca, więc `tests/unit/locale-parity-mode.test.ts` przypina listę testów, które mogą z niego korzystać — dodanie jednego jest sprawdzoną edycją tej listy.

#### `check-ui-value-drift` — bramka do nieaktualnych tłumaczeń

Łapie tę regresję i18n, której inne bramki strukturalnie nie widzą: angielska wartość jest przepisana, a tłumaczenia wywodzące się z _poprzedniego_ angielskiego pozostają w tyle, więc użytkownicy nieanglojęzyczni nadal czytają pewnie sformułowaną, teraz błędną kopię.

To zostało wysłane naprawdę. `oauthModal.googleOAuthWarning` zostało przepisane po wylądowaniu pomocnika logowania Antigravity (#5203);** 39 z 43 lokalizacji** zachował tekst informujący operatorów, aby „skopiowali pełny URL i wkleili go poniżej” — przepływ, którego nie można ukończyć dla tego dostawcy. Pozostało to niezauważone aż do #8463 ponieważ:

- `sync-ui-keys` uzupełnia tylko klucze, które są** nieobecny** , nigdy takie, które są** nieświeży** ;
- `check-ui-keys-coverage` zlicza klucz _obecność_, więc nieaktualne tłumaczenie jest uznawane za uwzględnione;
- `check-translation-drift` śledzi dokumentację `docs/i18n/<locale>/**.md` odzwierciedlającą — nigdy nie czyta `src/i18n/messages/*.json`. Działa w zadaniu `docs-sync-strict`: doradztwo w zakresie PRs, ścisłe w trybie push i co noc; fala tłumaczeń odświeża lustra, a nie funkcja PR.

**Świadomość różnic, a nie wsparcie bazowe.** Porównuje `en.json` w bazie scalania z drzewem roboczym; dla każdego klucza, którego angielska wartość uległa zmianie, każde ustawienie regionalne, w którym nadal znajduje się nietknięte tłumaczenie, jest nieaktualne. To celowo** zamraża istniejące zadłużenie** — a diff nie może ujawnić, z jakiego staroangielskiego pochodzi dane tłumaczenie, więc bramka ocenia tylko to, czego dotyka bieżąca zmiana. Alternatywa (linia bazowa skrótu dla każdego klucza) kosztowałaby wygenerowany plik ~ 600 KB, 3 × największej istniejącej linii bazowej, zmieniającej się przy każdym i18n PR.

Zaspokoić to można na dwa sposoby:

1. zaktualizować tłumaczenia, których to dotyczy, lub
2. ustaw je na `__MISSING__:<new english>` — środowisko wykonawcze obsługuje następnie poprawiony język angielski (`src/i18n/request.ts::deepMergeFallback`, #7258) i kluczowe kolejki do tłumaczenia.

Jeśli ciąg znaków** oznaczający** zmienione, wolę** zmiana nazwy klucza** : nowy klucz nie może odziedziczyć nieaktualnego tłumaczenia. To jest wzór, którego użyto #8463.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Wychodzi 0 z `SKIP reason=base-unresolved` gdy nie można odczytać katalogu podstawowego (płytki klon bez podstawowego ref), kopiując `check-openapi-breaking`. Tylko tryb wydania: funkcja PR przepisuje język angielski i na tym się zatrzymuje; odświeżenie wydania oznacza pozostawione tłumaczenia (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, to samo `findStaleTranslations`).

### Praca: `i18n`

Pełna macierz walidacji i18n (jedno zadanie na lokalizację). Całość pracy ma charakter doradczy.

| Scenariusz                      | Sprawdza                                             | Bloking                                                |
| ------------------------------- | ---------------------------------------------------- | ------------------------------------------------------ |
| `validate_translation.py quick` | Kompletność tłumaczenia według ustawień regionalnych | **Doradczy** (`continue-on-error: true` na całą pracę) |

### Praca: `pr-test-policy`

Działa tylko na żądanie ściągnięcia.

| Scenariusz             | Sprawdza                                                                                                                               | Bloking |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `check:pr-test-policy` | PRs zmieniające kod produkcyjny w `src/`, `open-sse/`, `electron/` lub `bin/` muszą zawierać lub aktualizować testy (twarda reguła #8) | Tak     |
| `check:test-masking`   | Zmienione pliki testowe nie zmniejszają liczby asercji sieciowych ani nie dodają tautologii `assert.ok(true)`                          | Tak     |
| `check:pr-evidence`    | PR body cytuje dowody test/VPS na zmianę (mechanizuje twardą regułę #18 poprzez grepowanie PR prose — kruchy, zobacz Backlog)          | Tak     |

### Praca: `test-vitest`

Biegnie za `build`. Bloki łączą się w przypadku niepowodzenia.

| Apartament       | Sprawdza                                                | Bloking                                                                                                                             |
| ---------------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | serwer MCP, autoCombo, pamięć podręczna — vitest runner | Tak                                                                                                                                 |
| `test:vitest:ui` | testy komponentów UI — vitest runner                    | **Bloking** — istniejące wcześniej awarie są wyraźnie wykluczone w `vitest.config.ts`; nowe niepowodzenia nie spełniają swojej roli |

### Praca: `test-doc-pinned`

Działa na żądanie ściągnięcia bez kodu zmieniającego dokumenty lub katalogi wiadomości (`code != 'true'` i `docs == 'true'` lub `i18n == 'true'`). Bloki łączą się w przypadku niepowodzenia (warunek przyjęcia `pr-without-code`, który odzwierciedla `if` zadania).

Takie PR pomija zadania jednostki, Vitest i integracji, ale niektóre testy odczytują dokument lub katalog jako plik (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). Do 28.11.2026 działały tylko w partii omni-queue, gdzie dokumenty PR, które złamały jeden, zmieniły całą partię na czerwoną.

| Scenariusz                                    | Robi                                                                                                                                           |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Wyświetla listę śledzonych plików testowych, które zawierają nazwę zmienionego dokumentu lub katalogu albo katalogu, który go zawiera          |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Uruchamia tę listę za pomocą poleceń `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` i `test:vitest:ui`, odczytane z `package.json` |

Zmienione pliki są odczytywane z zatwierdzenia scalania żądania ściągnięcia, pierwszy rodzic względem scalania (`git diff --name-only --no-renames HEAD^1 HEAD`): co PR zmienia na górze końcówki bazowej, z obiema ścieżkami zmiany nazwy. Zadanie nie nazywa żadnego zdarzenia SHA i niczego nie pobiera, a także kończy się niepowodzeniem, jeśli pobranie nie jest połączeniem dwóch elementów nadrzędnych.

Test nazywa plik na podstawie literału ścieżki, importu (względnego lub poprzez aliasy `@/` i `@omniroute/open-sse/` ) lub szablonu z interpolacją, którego katalog statyczny się liczy ( nazwy `docs/i18n/${locale}/...` `docs/i18n`). Stosowany jest jeden poziom pomocników: moduł nietestowy w `tests/` lub `scripts/`, który nazywa zmieniony plik, przypina każdy test, który go importuje, lub podaje jego ścieżkę. Wybór jest błędny po stronie przeprowadzenia testu. Plik, którego nie zbiera żaden zestaw tego zadania (specyfikacja e2e, test podpakietu) jest wymieniony w podsumowaniu zadania i nie jest uruchamiany.

Pusty wybór kończy zadanie przed jakąkolwiek instalacją. Z kodem w pliku różnicowym zadanie jest pomijane: zadania jednostki, Vitest i integracji uruchamiają każdy test.

Czego wybór nadal nie widzi, więc nadal działa tylko wsadowo:

- dokument osiągany poprzez dwa lub więcej modułów pomocniczych (pomocnik pomocnika);
- dokument czytany przez skrypt, który test odradza się bez podawania ścieżki skryptu w formie dosłownej, lub przez moduł w `src/` lub `open-sse/`, który importuje test.

### Nocne przepływy pracy (zaplanowane, doradcze)

Działają one zgodnie z harmonogramem cron (i `workflow_dispatch`), nigdy na PRs. Wszystkie mają charakter doradczy.

| Przebieg pracy         | Sprawdza                                                                                                                                                                      | Bloking      |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| `nightly-property`     | szybkie sprawdzenie testów właściwości z dużą liczbą losowych nasion +                                                                                                        | **Doradczy** |
| `nightly-resilience`   | bramka wzrostu sterty, wstrzykiwanie błędów chaosu, k6 load/soak                                                                                                              | **Doradczy** |
| `nightly-llm-security` | zachęta do wstrzykiwania (tryb blokowy) sondy + garak (pomijane bez klucza tajnego dostawcy)                                                                                  | **Doradczy** |
| `nightly-schemathesis` | Fuzzowanie kontraktu OpenAPI (schemat) w porównaniu z żywym OmniRoute przy użyciu `docs/openapi.yaml` Naruszenia specyfikacji powierzchni — / nieobsługiwane 500 (faza 8 B.4) | **Doradczy** |
| `nightly-mutation`     | Wynik testu mutacji Strykera na szybkiej linii jednostkowej — który przeżył, jest słaby na powierzchni mutantów                                                               | **Doradczy** |
| `nightly-compat`       | Macierz kompatybilności silnika węzła w obsługiwanych zakresach `engines.node`                                                                                                | **Doradczy** |

Release-Green (`nightly-release-green.yml`) również uruchamia `check:fresh-install-natives` w swoich zaplanowanych cyklach, nigdy w trybie push. Rozwiązuje nasze zadeklarowane zależności w sposób, w jaki robi to `npm install -g omniroute`, bez naszego pliku blokującego lub `overrides` i nie pobiera żadnego pakietu. Pakiet natywny, który można rozwiązać w kilku wersjach, to HARD. Na liście znajduje się tylko pakiet natywny nowszy niż `package-lock.json`. Gdy npm nie zostanie rozwiązany, element jest zgłaszany jako DRIFT, `not measured`.

`tests/unit/build/package-rehearsal-contract.test.ts` przechowuje `ci.yml`, `preview-artifact.yml`, Release-Green i `preflight-build.sh` w pakiecie dostarczanym `npm-publish.yml` : te same skrypty, które zmieniają jego zawartość, w tej samej kolejności i te same opcje rozruchu. `check:pack-boot` generuje polecenia CLI dla własnego pakietu, a następnie przywraca zatwierdzone pliki.

Wartości bazowe wydajności (sterta, TTFB, czas kompilacji) są rejestrowane, a nie bramkowane: patrz [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Faza prędkości (2026-08-30 → v4.0 LTS): każda linia bazowa poluzowana o 20%

Decyzja właściciela (30.08.2026): do czasu modularyzacji w wersji 4.0 szybkość wysyłki ma większe znaczenie niż utrzymanie linii zadłużenia. Każdy** numeryczny** Linia bazowa zapadki została poluzowana o 20% w jednym kontrolowanym przebiegu, a faza jest zadeklarowana w `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Co się zmieniło                                                                                                                                                                                          | Gdzie                                                                                                  |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — niższa wartość oznacza lepsza × 1,2, wyższa wartość procentowa ÷ 1,2 (utrzymany poziom pokrycia 60, `eslintErrors` pozostaje 0, `eslintWarnings` 0 → 20% liczby zamrożonych tłumień) | `quality-baseline.json` (lista notatek `_relax_velocity_2026_08_30` co przed → po)                     |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                         | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, każdy limit linii `frozen[*]` / `testFrozen[*]` × 1.2                                                                                                                                  | `file-size-baseline.json`                                                                              |
| liczy się na plik / na kod TS × 1.2                                                                                                                                                                      | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                      | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` staje się doradcą, podczas gdy `_policy.requireTighten === false`                                                                                                                    | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| nocne przerwy `bank-ratchet-shrinks` (zmniejszyłoby to zmierzony skurcz i cofnęło zapas)                                                                                                                 | `.github/workflows/nightly-release-green.yml`                                                          |

Listy dozwolonych (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) to** nie** budżetów i nie zostały poruszone. bramki polityki Pass/fail (tajemnice, reguły SQL, kontrakt docs/env, parzystość i18n, testy jednostkowe) pozostają niezmienione. — czerwony test jest nadal czerwonym testem.

**Obróbka**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — jednorazowa relaksacja (`scripts/quality/relax-baselines.mjs`); odmawia uruchomienia dwa razy z tą samą notatką.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — mierzy każdą bramkę numeryczną w sposób, w jaki robi to CI i wypisuje pozostały zapas na bramkę (`scripts/quality/baseline-headroom.mjs`). Conocne zadanie `baseline-headroom` publikuje tabelę w podsumowaniu przebiegu przepływu pracy i przesyła swój raport JSON/Markdown jako `baseline-headroom-<run_id>`, przechowywany przez 90 dni. Wiersze ostrzegawcze i krytyczne identyfikują bramki w granicach 10% limitu lub już powyżej niego. Przejrzyj te raporty jako wczesne ostrzeżenie o wykorzystaniu budżetów; sprawdź notatki `_rebaseline_*` naruszającej bramy. Zadanie nie tworzy już ani nie aktualizuje stałego problemu; #12149 zachowuje wcześniejszą historię raportów.

**Tryb nowego kodu (Clean-as-You-Code) — od 2026-08-30, tylko szybka ścieżka PR**

Podczas zdarzeń `pull_request` `quality.yml` przekazuje `--base-ref <PR base SHA>` do `check:file-size`, `check:complexity-ratchets` i `check:dead-code`. Dla `check:complexity-ratchets` i `check:dead-code` bramka porównuje HEAD z bazą scalającą** ograniczone do plików, których dotknął PR** (`scripts/check/newCodeMode.mjs`: baza łączenia jest materializowana w jednorazowym `git worktree`, uruchamia się tam ESLint/knip, a na HEAD liczba plików jest różna):

- **bloking** — PR dodał naruszenia cyclomatic/cognitive lub martwy eksport w plikach, które zmienił (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` w logu);
- **doradczy** — suma globalna w porównaniu z zamrożoną wartością bazową. Dziedziczony dryf nigdy nie szkodzi niewinnemu PR; dryf jest ponownie zamrażany podczas uzgadniania zwolnienia i obserwowany przez zadanie dotyczące zapasu.

`check:file-size` używa bazowego ref na własnych warunkach (`scripts/check/check-file-size.mjs`, #8522): sprawdza każdy plik źródłowy i testowy w drzewie, odczytuje liczbę linii każdego z nich w bazie PR za pomocą `git show` i kończy się niepowodzeniem pliku tylko wtedy, gdy przekroczy większy z jego bazowego pułapu (`frozen` / `testFrozen` lub `cap` / `testCap` w przypadku pliku poza linią bazową) i jego podstawowego rozmiaru. Dlatego plik, który już dryfował w bazie, nigdy nie powoduje czerwonego niewinnego PR.

`check:boundary:ratchet` stosuje tę samą regułę do swojej pojedynczej liczby (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): w zdarzeniach PR zarówno szybkie bramki `quality.yml`, jak i zadanie `ci.yml` lint przekazują PR base SHA, zatwierdzenie bazowe jest mierzone na podstawie eksportu `git archive`, a PR kończy się niepowodzeniem tylko wtedy, gdy liczba krawędzi `open-sse → src` przekracza większą z `metrics.boundaryOpenSseToSrc` i liczbę w bazie. Zgłaszany jest dryft bazowy nad sufitem (`base drift herdado`), ale nigdy nie powoduje to czerwonego niewinnego PR; push → main utrzymuje absolutny pułap, a nierozwiązywalna baza SHA wraca do niego z ostrzeżeniem. W przypadku względnego niepowodzenia bramka wyświetla listę do dziesięciu krawędzi importu, których nie ma w bazie, jako `[boundary] new edge: <from> → <to>` przed werdyktem i zgłasza liczbę pominiętych. W akcjach GitHub każda wymieniona krawędź generuje również adnotację o błędzie, powiązaną z plikiem importującym, jeśli jej ścieżka mieści się w limicie wyświetlania 200 znaków i nie zawiera starszego znacznika poleceń przepływu pracy `##[`.

Kandydat z omnikolejką (wypychanie do `omni-queue/**`, zobacz [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) jest traktowany tak samo jak żądanie ściągnięcia: oba przepływy pracy przekazują bazę kandydatów (`needs.changes.outputs.candidateBase`) jako `--base-ref` i `check:ts7-diagnostics-ratchet` również działa przeciwko niej. W przypadku dwóch bramek nowego kodu podstawą porównania jest samo SHA, a nie pierwszy rodzic najwyższego zatwierdzenia scalania, więc oceniane jest każde żądanie ściągnięcia partii.

`workflow_dispatch` działa, zielone wydanie i zadanie nocnego zapasu nie mają podstawy PR i zachowują absolutne (globalne) porównanie. Zasięg, powielanie i pokrycie typów pozostają na razie globalne (ich narzędzia nie tworzą tanio różnic między plikami) kandydaci — do tego samego leczenia.

**Zamknięcie fazy na v4.0 (LTS = mocniej niż wcześniej, a nie „powrót do normalności”)**

1. Na czystej końcówce `release/v4.0.0` : `npm run quality:headroom --json` dla rekordu, następnie `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, — każdej bramki kontroli typu `--update` każda linia bazowa spada do zmierzonej wartości.
2. Usuń `_policy` z `quality-baseline.json` (przezbrojenie `--require-tighten` i nocne bankowanie), przywróć `THRESHOLD = 36` (lub wyższe) w `check-openapi-coverage.mjs`.
3. Zwiększ ponad miarę tam, gdzie modularyzacja się opłaciła: rozmiar pliku `cap` z powrotem do 1000 (lub 800), pokrycie minimalne + 5, martwy eksport 0 dla modułowych pakietów.

## Bazowy poziom zapadki (`quality-baseline.json`)

Mechanizm zapadkowy (`scripts/quality/check-quality-ratchet.mjs`) odczytuje plik `quality-baseline.json`
i porównuje go ze świeżo zebranym plikiem `quality-metrics.json`. Każda metryka, która pogorszy się
o więcej niż jej epsilon, powoduje niepowodzenie kompilacji. W `ci.yml` mechanizm jest uruchamiany dwukrotnie, na rozłącznych częściach
poziomu bazowego: `--only coverage.` w `test-coverage` oraz `--except coverage.` w `quality-gate` (zobacz
[Zapadka pokrycia jest uruchamiana w `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Aktualnie śledzone metryki:

| Metryka               | Kierunek | Znaczenie                                 |
| --------------------- | -------- | ----------------------------------------- |
| `eslintWarnings`      | `down`   | Liczba ostrzeżeń ESLint nie może wzrosnąć |
| `coverage.statements` | `up`     | Pokrycie instrukcji nie może spaść        |
| `coverage.lines`      | `up`     | Pokrycie wierszy nie może spaść           |
| `coverage.functions`  | `up`     | Pokrycie funkcji nie może spaść           |
| `coverage.branches`   | `up`     | Pokrycie gałęzi nie może spaść            |

Aby zaktualizować poziom bazowy po rzeczywistej poprawie:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Flaga `--update` zapisuje aktualnie zmierzone wartości w `quality-baseline.json`.
Utrwalanie poprawy należy do zadań wydaniowych/nocnych, a nie do PR-a funkcji: `--require-tighten`
(Faza 6A.5) powoduje niepowodzenie przy nieutrwalonej poprawie tylko w trybie wydania (push, harmonogram, PR wydania,
uruchomienia lokalne). W PR-ze funkcji (tryb bramki `pr`) poprawa jest wyświetlana informacyjnie,
a kontrola przechodzi pomyślnie; regresja powoduje niepowodzenie w obu trybach. W fazie szybkiego rozwoju jest to wszędzie jedynie zalecenie
(`_policy.requireTighten: false`). Zobacz
[Wygenerowane pliki i pochodne poziomy bazowe](#generated-files-and-derived-baselines-written-at-release).

### Zapadka CodeQL: częstotliwość odświeżania i ręczne wyzwalanie

**Zakres.** W pull requeście (`CODEQL_RATCHET_SCOPE: auto` w `ci.yml` → `quality-gate` oraz
`quality.yml` → `lint-guard`) bramka ocenia to, co wprowadza PR: otwarte alerty CodeQL z własnej analizy
PR-a (`refs/pull/N/head`, dla commita head), których numery alertów nie są otwarte w
gałęzi bazowej. Kontrola kończy się niepowodzeniem tylko wtedy, gdy PR wprowadza co najmniej jeden alert, a liczba bazowa powiększona o liczbę
wprowadzonych alertów przekracza `metrics.codeqlAlerts.value`. Kontrola czeka do
`CODEQL_RATCHET_WAIT_SECONDS` (900 w obu przepływach pracy; `--wait` ma przed nim pierwszeństwo), odpytując co 60 s,
na analizę commita head. Odpowiedź 5xx jest ponawiana raz. Jeśli analiza nie istnieje lub wystąpi inny błąd API, kontrola
przełącza się awaryjnie na opisany poniżej zakres wydania i informuje o tym w dzienniku. Gdy wartość bazowa już przekracza
limit, zakres PR-a wyświetla adnotację `::warning` („wydanie przekracza limit CodeQL: N > M”)
w kontroli PR-a, nie powodując jej niepowodzenia. Aby lokalnie odtworzyć werdykt dla PR-a, użyj
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Gdzie zakres wydania blokuje.** Zakres wydania porównuje liczbę otwartych alertów gałęzi domyślnej
z limitem. Blokuje tylko w przypadku pushy do `main`: `ci.yml` i `quality.yml` są uruchamiane przy pushu
tylko dla `main` i `omni-queue/**`, krok ma ustawienie `continue-on-error` dla kandydata omni-queue,
a Release-Green rejestruje go jako element DRIFT, który nigdy nie otwiera base-red. Zatem przed `main`
wydanie przekraczające limit niczego nie blokuje: dwa PR-y, z których każdy dodaje jeden alert do wartości bazowej wynoszącej 5, przechodzą pomyślnie,
a wydanie osiąga 7 bez czerwonej kontroli — pojawia się jedynie `::warning` w późniejszych PR-ach. Opcjonalne
`validate-release-green.mjs --codeql-hard` (domyślnie wyłączone; decyzję podejmuje właściciel) nadaje zmierzonej liczbie
przekraczającej limit status HARD, przez co otwierane jest zgłoszenie base-red wstrzymujące scalenia. Pominięty pomiar zachowuje status
DRIFT. Włączenie tej opcji w `nightly-release-green.yml` wymaga również `security-events: read` oraz
`GH_TOKEN` w kroku walidacji. Bez nich zapadka pomija kontrolę, a element zgłasza „nie
zmierzono”.

Zakres wydania odczytuje **stan repozytorium odświeżany zgodnie z harmonogramem — nie dla każdego PR-a.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` zgłasza
`state: configured`, `schedule: weekly`: jest to skan domyślnej konfiguracji GitHuba, a nie analiza
wykonywana przy każdym pushu. W konsekwencji po scaleniu PR-a, który NAPRAWIA alerty, zakres wydania nadal odczytuje
starą, wyższą liczbę do czasu uruchomienia następnego zaplanowanego skanu. Otwarte PR-y są oceniane w zakresie PR-a,
więc nieaktualna liczba wydania nie powoduje już czerwonego statusu ich kontroli.

**Ręczne odświeżanie**: `gh workflow run codeql.yml --ref release/vX.Y.Z` ponownie uruchamia
analizę i w ciągu kilku minut ponownie publikuje alerty. Najpierw przeczytaj `.github/workflows/codeql.yml`
— jego nagłówek wyjaśnia, że obsługuje **wyłącznie `workflow_dispatch`, ponieważ powoduje konflikt z
„domyślną konfiguracją” GitHuba** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Przywrócenie wyzwalaczy `push`/`pull_request`/
`schedule` wymaga najpierw **działania właściciela**: Settings → Code security →
CodeQL: Default → Advanced. Nie dodawaj wyzwalacza `schedule:` bez dokonania tego przełączenia — spowoduje to
jedynie nieudane uruchomienia.

**Zaostrz poziom bazowy po spadku liczby** — `node scripts/check/check-codeql-ratchet.mjs
--update` zapisuje nową zmierzoną liczbę w `quality-baseline.json` →
`metrics.codeqlAlerts.value`, dzięki czemu zapadka nie dopuści po cichu do regresji z powrotem
do starego limitu. Przykład (2026-09-02/03): PR #12502 naprawił 7 rzeczywistych alertów
(13 → 6 zmierzonych otwartych alertów); PR #12530 zaostrzył zamrożony poziom bazowy z 11 → 6, aby go dostosować; pozostałych
6 alertów odrzucono następnie z indywidualnym uzasadnieniem, zmniejszając ich liczbę do 0 otwartych.

**Odrzucanie alertów jest decyzją operatora (Twarda reguła #14)** — nigdy nie odrzucaj alertu CodeQL
bez zapisania technicznego uzasadnienia w komentarzu odrzucenia: `won't fix` w przypadku
wymagania protokołu zewnętrznego, `used in tests` w przypadku danych testowych, `false positive`
w przypadku mechanizmu oczyszczania danych, którego CodeQL nie potrafi wykryć (precedens: `docs/security/ERROR_SANITIZATION.md`).

---

## Zasady ponawiania testów (WS5.4, v3.8.49)

Ponawianie jest definiowane dla każdego runnera z osobna i nigdy nie jest globalne — globalne ponawianie zamienia rzeczywiste regresje
w niewidoczne błędy sporadyczne:

| Runner           | Zasady                                                                                                                                                                    | Dlaczego                                                                                                                                                       |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` tylko w CI, z `trace: on-first-retry`                                                                                                                        | Czasowanie przeglądarki/sieci jest rzeczywiście niedeterministyczne; każde ponowienie ze śladem zamienia błąd sporadyczny w możliwy do zdiagnozowania artefakt |
| Vitest           | Bez globalnego ponawiania. Test, o którym wiadomo, że sporadycznie zawodzi, otrzymuje jawne ponawianie dla danego testu (widoczne w diffie, podlegające przeglądowi w PR) | Lista kwarantanny pozostaje w repozytorium i nigdy nie jest nieprzejrzysta                                                                                     |
| node:test (unit) | Nigdy nie ponawiać                                                                                                                                                        | Sporadycznie zawodzący test jednostkowy jest błędem w teście — napraw go, zamiast uruchamiać ponownie                                                          |

Docelowe SLO po zebraniu telemetrii błędów sporadycznych (WS5.2/5.3): <1% błędów sporadycznych na test
(próg „napraw teraz”), ≥95% pomyślnych przejść na potok. Wartości referencyjne z branży —
skalibruj je względem naszych własnych pomiarów.

## Dryf limitów zapadkowych na poziomie wydania (WS5.5, v3.8.49)

Gdy limit zapadkowy (rozmiar pliku, złożoność, ostrzeżenia eslint) ulega regresji na CZYSTYM końcu
gałęzi wydania — tj. regresję spowodowała KOMBINACJA scaleń, a żaden pojedynczy PR nie odtwarza jej
na własnej gałęzi — za poprawkę odpowiada **release captain, jednorazowo, na gałęzi
wydania**: preferuj wydzielenie/refaktoryzację; ponownie ustaw wartość bazową tylko wraz z udokumentowanym
uzasadnieniem. Nigdy nie przenoś dryfu kombinacji na PR kontrybutora i nigdy
nie ustawiaj ponownie wartości bazowej dla każdego PR (ukrywa to rzeczywiste regresje). Najpierw rozstrzygnij przyczynę: odtwórz
błąd na czystym końcu gałęzi w roboczym worktree kontrolnym, zanim uznasz, że spowodował go Twój PR.

## Pliki generowane i bazowe wartości pochodne (zapisywane przy wydaniu)

Plan z 2026-11-13 („liczby i teksty pochodne rozwiązywane dopiero przy wydaniu”): PR funkcjonalny zmienia
**źródło** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, katalog umiejętności, katalog
bezpłatnego poziomu oraz nowy test e2e. Nie regeneruje plików obliczanych na podstawie tego źródła
ani nie zapisuje zmierzonej poprawy jako wartości bazowej. Pliki te są przepisywane raz przez
odświeżenie wydania (`release:refresh-derived`) albo przez nocny PR odświeżający. Wcześniej każdy
sąsiedni PR zawierał własną wygenerowaną kopię, która powodowała konflikt przy następnym scaleniu
(2026-11-13: 30 z 321 otwartych PR-ów przepisało `PROVIDER_REFERENCE.md`, a 26–28 przepisało
diagramy w README).

**Strażnik.** `check:pr-derived-paths` (zadanie `pr-test-policy`) kończy się niepowodzeniem dla PR-u funkcjonalnego, który modyfikuje
plik należący do rodziny określonej w `config/quality/derived-paths/`:

| Rodzina     | Pliki                                                                                                                                                                                                                                                                          | Przepisywane przez                                                                                                                                                                    |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; dwanaście wygenerowanych plików SVG README; `skills/*/references/**`; pliki `SKILL.md`, które nie mają niestandardowego bloku | `release:refresh-derived` (fakty, docker-pulls), `node scripts/release/reach-facts.mjs` (nocą), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                              | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                  |

Autorzy zmian (`release/v*`, `chore/derived-*` oraz `chore/bank-ratchet-*` dla wartości bazowych) są
wyłączeni z tej reguły; podobnie jak PR, który zmienia tylko jedną rodzinę wraz z jej elementami
towarzyszącymi (dla `generated`: skrypty generatorów, ich testy, dane wejściowe umiejętności agenta —
`src/shared/constants/agentSkills.ts`, ręcznie pisana dokumentacja `skills/**`,
`docs/openapi.yaml` — oraz `changelog.d/**`), np. zmianę układu sekcji hero wraz z wygenerowanym
plikiem SVG albo poprawkę umiejętności, której test odczytuje wygenerowane pliki `SKILL.md`. Plik
`SKILL.md` z ręcznie napisanym blokiem `<!-- skill:custom-start -->` nie należy do tej rodziny:
jego niestandardowy blok pozostaje edytowalny obok funkcjonalności.

Czyszczenie osieroconych plików również nie jest oceniane według rodzin: PR może usunąć
`docs/i18n/<locale>/<doc>`, gdy baza scalania zawierała ten odpowiednik, a `<doc>` już nie istnieje
w bieżącej wersji PR-u, oraz może edytować `.i18n-state.json` wyłącznie w celu usunięcia takich
dokumentów z `sources`. Strażnik wymienia te pliki pod `orphan-cleanup`. Usunięcie odpowiednika
dokumentu, który nadal istnieje, pozostaje naruszeniem: żaden inny potok nie śledzi tego stanu, a
odpowiedniki `llm.txt` i `CHANGELOG.md` mają własnych autorów zmian.

**Kontrole według trybu bramki** (`scripts/check/lib/gateMode.mjs`; pomocniczy
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                                                    | `pr` (feature PR, queue batch)                                                                                                                                                                                              |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | każda umiejętność musi być równa wynikowi generatora                                             | tylko te umiejętności, których wygenerowany tekst (poza blokiem niestandardowym) lub `references/` jest modyfikowany przez PR; w przeciwnym razie `SKIP reason=pr-mode`                                                     |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | każdy SVG musi być równy wynikowi generatora; każda specyfikacja musi mieć wpis dotyczący czasów | tylko artefakty modyfikowane przez PR; pozostałe `SKIP reason=pr-mode`; brak bazy różnic → każdy artefakt jest oceniany (bezpieczne zakończenie niepowodzeniem)                                                             |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | każdy SVG                                                                                        | tylko SVG modyfikowany przez PR, gdy można rozwiązać bazę; płytki checkout PR w `test-unit` nie ma bazy, więc test jest tam pomijany z `SKIP reason=base-unresolved`, a `check:generated-artifacts` odpowiada za porównanie |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | każda specyfikacja musi mieć wpis                                                                | ta sama reguła co w przypadku testów SVG (nowa specyfikacja jest uruchamiana z medianową wagą)                                                                                                                              |
| `check-quality-ratchet.mjs --require-tighten`                               | niezarchiwizowana poprawa kończy się niepowodzeniem (chyba że `_policy`)                         | poprawa jest zgłaszana, ale nigdy nie kończy się niepowodzeniem; regresja nadal kończy się niepowodzeniem                                                                                                                   |

Tryb wydania zachowuje werdykty, kody wyjścia i komunikaty, które te kontrole miały przed rozdzieleniem; dodawany jest najwyżej jeden wiersz z nazwą rozwiązane­go trybu (`[agent-skills-sync] mode=release (auto: local run)`). Testy są pomijane za pośrednictwem opcji `{ skip: releaseOnlyUnlessTouched(...) }` node:test, którą `check:test-masking` umieszcza w bloku wyłącznie raportowym (nie jest to ani `.skip(`, ani `{ skip: true }`, więc nie liczy się jako twarde pominięcie). `check:generated-artifacts` uruchamia się tam, gdzie można rozwiązać bazę: w zadaniu `lint` (`fetch-depth: 0`), bezpośrednio po `check:agent-skills-sync`. Lokalnie `npm run check:generated-artifacts -- --mode=pr` pokazuje, co ten etap ocenia w PR. Weryfikacja krzyżowa sumy dostawców w `check:docs-counts` („Provider reference total (doc vs live modules)”) jest częścią bramki zliczania i podlega własnym trybom tej bramki.

Celowo nie należą do żadnej rodziny: pliki zasad ustalane przez ludzi (`gate-manifest.json`, listy dozwolonych elementów, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) oraz wartości graniczne, które feature PR może musieć edytować razem z kodem (wpisy metryk w `quality-baseline.json`, wartości bazowe dla sprawdzania typów, rozmiaru plików i złożoności, `eslint-suppressions.json` — przycinane przez uruchomienie ESLint w pre-commit, gdy PR naprawia zamrożone naruszenie). `src/i18n/routeNamespaces.generated.json` również jest generowany, ale pozostaje w feature PR: aplikacja importuje go w czasie wykonywania, więc nie może czekać na odświeżenie.

## Utrwalanie obniżeń limitów zapadkowych — kierunek w dół (#8584)

Mechanizm zapadkowy jest automatyczny tylko w połowie — i to w niewłaściwej połowie. **Podniesienie** limitu to
ręczna edycja JSON, która zajmuje dziesięć sekund i jest najszybszym sposobem na odblokowanie PR z błędem.
**Obniżenie** limitu wymaga uruchomienia `--update` i zatwierdzenia wyniku przez kogoś — a do czasu
wdrożenia zadania `bank-ratchet-shrinks` żaden workflow tego nie wykonywał. Zmierzony skutek
(2026-07-25): 18 zamrożonych plików miało już nie więcej niż limit 800 wierszy dla nowych plików, przy czym najgorszy
przypadek wynosił 132× (`src/shared/validation/schemas.ts`, 19 wierszy z limitem 2 523); pułap
złożoności wzrósł z `1794 → 2169` w około 37 notatkach o ponownym ustawieniu wartości bazowej, przy dokładnie jednym
obniżeniu (−1); a zapis „zaostrz przez `--update` w następnym cyklu” pojawił się 31 razy i został
zrealizowany raz. Limit, który pozostaje po usunięciu kodu będącego jego przyczyną, po cichu zamienia każdy ukończony
podział kodu w przyzwolenie na jego rozrost dla kolejnej osoby edytującej dany plik.

`nightly-release-green.yml` → zadanie **`bank-ratchet-shrinks`** zamyka tę pętlę:

|              |                                                                                                                       |
| ------------ | --------------------------------------------------------------------------------------------------------------------- |
| Uruchamianie | `schedule` (3× dziennie) + `workflow_dispatch` — celowo **bez** `push`                                                |
| Pomiar       | najwyższa gałąź `release/vX.Y.Z`, z taką samą metodą rozstrzygania i ochroną przed wstrzyknięciem jak `release-green` |
| Zapis        | `check:file-size --update` i `check:complexity-ratchets --update` (oba z założenia mogą wyłącznie obniżać wartości)   |
| Weryfikacja  | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                              |
| Dostarczanie | jeden zawsze aktualny PR kierowany do gałęzi wydania — aktualizowany wymuszeniem, bez tworzenia spamu                 |

Utrwalanie odbywa się partiami, a nie przy każdym pushu, ponieważ nie ma wymagań dotyczących opóźnienia (obniżenie
utrwalone w ciągu 8 godzin jest wystarczające), natomiast uruchamianie po każdym scaleniu wielokrotnie przebudowywałoby gałąź PR
podczas serii scaleń i za każdym razem ponosiłoby koszt pełnego przebiegu ESLint. Wykrywanie nadal odbywa się
przy pushu (`release-green`); partiami wykonywane jest wyłącznie utrwalanie.

### Weryfikator bezpieczeństwa

Zadanie zapisuje zmiany w wartościach bazowych bez nadzoru, dlatego `verify-ratchet-bank.mjs` zapewnia
bezpieczeństwo tego procesu. Porównuje drzewo po wykonaniu `--update` z `HEAD` i **przerywa zadanie
przed utworzeniem jakiegokolwiek commita** — bez otwierania PR — chyba że każda zmiana jest jednym z poniższych przypadków:

- wartość liczbowa `frozen` / `testFrozen` została **obniżona** lub **usunięta**
- `complexity-baseline.json` → `count` została **obniżona**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` została **obniżona**

Wszystko inne powoduje błąd: podniesienie liczby, dodanie wpisu, zmiana `cap`/`testCap` lub
usunięcie/przepisanie notatki `_rebaseline_*` (notatki te stanowią ślad audytowy wyjaśniający, dlaczego każdy
pułap istnieje, i są przechowywane w tym samym obiekcie `frozen` co wpisy plików).
Bot, który mógłby podnieść limit, byłby zdecydowanie gorszy niż obecny stan. Zabezpieczenie przed regresją:
`tests/unit/verify-ratchet-bank.test.ts`.

Zadanie nigdy nie wykonuje pushu do `release/*` — PR scala człowiek, więc błędny pomiar
nie może zostać wdrożony bez przeglądu.

## Zasady dotyczące listy dozwolonych

Każda bramka, która nie może zawieść w przypadku istniejących wcześniej naruszeń, korzysta z zablokowanej listy dozwolonych (np. `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Polityka jest następująca:

**Napraw pierwotną przyczynę; korzystaj z listy dozwolonych tylko wtedy, gdy naruszenie już istniało i nie można go naprawić w tym samym PR.**

Podczas dodawania wpisu do listy dozwolonych:

1. Dołącz komentarz z uzasadnieniem.
2. Odwołaj się do problemu ze śledzeniem (np. `// #3498 — Phase 2 feature, not yet implemented`).
3. Usuń wpis w tym samym PR, który naprawia naruszenie — nieaktualny wpis, który nie powstrzymuje już aktywnego naruszenia, sam w sobie jest wadą (po wdrożeniu wymuszenie przedawnienia 6A.3 nie przejdzie przez bramkę dla osieroconego wpisu na liście dozwolonych).

Do** nie** dodaj wpisy do listy dozwolonych, aby testy przebiegały szybciej. Zielona brama z rosnącą listą dozwolonych to fałszywe poczucie jakości.

### Kiedy brama zawiedzie na twoim PR

1. **Przeczytaj uważnie wyjście bramki** — mówi dokładnie, który plik lub symbol naruszył regułę.
2. **Napraw naruszenie** — większość bramek to deterministyczne kontrole systemu plików, które przechodzą pomyślnie, gdy tylko kod jest poprawny.
3. **Jeśli naruszenie istniało wcześniej** (tzn. nie wprowadziłeś go, ale bramka go teraz zakrywa): dodaj wpis na liście dozwolonych z komentarzem uzasadniającym i problemem ze śledzeniem.
4. **Jeśli brama jest zapadkowa** (zasięg, ostrzeżenia ESLint, powielanie, złożoność): Twoja zmiana pogorszyła wskaźnik. Napraw podstawowy problem lub (rzadko) uruchom `npm run quality:ratchet -- --update` jeśli zmiana jest zamierzona, a degradacja metryki jest akceptowalna — ale udokumentuj przyczynę w opisie PR.
5. **Bramki doradcze** (`continue-on-error: true`) mają charakter informacyjny — nie blokują scalania, ale pojawiają się w podsumowaniu CI. Napraw je mimo to.

---

## Dodawanie nowej bramki

1. Utwórz `scripts/check/check-<name>.mjs` (lub `.ts`). Bramki zasad zwracają kod wyjścia 0/1.
   Bramki typu zapadkowego zapisują wskaźnik w `quality-metrics.json` za pośrednictwem `collect-metrics.mjs`.
2. Dodaj `"check:<name>": "node scripts/check/check-<name>.mjs"` do `package.json`.
3. Podłącz ją w `.github/workflows/ci.yml` w odpowiednim zadaniu
   (zasady → `lint` lub `docs-sync-strict`; zapadka → `quality-gate`).
4. Jeśli korzysta z listy dozwolonych elementów, zastosuj `reportStaleEntries()` z
   `scripts/check/lib/allowlist.mjs`, aby nieaktualne wpisy były wykrywane automatycznie.
5. Napisz test w `tests/unit/build/` obejmujący logikę wykrywania bramki.
6. Zaktualizuj ten dokument (dodaj wiersz do tabeli odpowiedniego zadania).

---

## Narzędzia dla agentów: LSP w pętli (opcjonalne)

Poza bramkami CI OmniRoute udostępnia **opcjonalny** szkielet `agent-lsp`
(plik `.mcp.json` na poziomie projektu, faza 7, zadanie 15). Utwórz `.mcp.json`,
aby udostępnić agentom programistycznym serwer języka TypeScript, dzięki czemu będą rozwiązywać symbole /
diagnostykę **przed** napisaniem kodu — jest to działające według zasady „najpierw kompilacja, potem deklaracja” uzupełnienie
`typecheck:core`, które eliminuje błędy „wymyślonych symboli” u źródła. Celowo
nie jest ładowany automatycznie (to Ty wybierasz i weryfikujesz most MCP↔LSP); nieprawidłowy wpis jedynie rejestruje
błąd połączenia i nigdy nie zakłóca sesji.

---

## Backlog racjonalizacji (przegląd ROI — Faza 9, Fala 3)

Ten wykaz uzgodniono z `ci.yml` dnia 2026-06-17 (poprzednia wersja nie uwzględniała
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). Przegląd ROI uzgodnionego zestawu
wskazał następujących kandydatów do racjonalizacji. **Scalanie to mechaniczne
zmiany CI; przełączanie/usuwanie to decyzje dotyczące zasad, zastrzeżone dla operatora.**
Nic z poniższych elementów nie zostało jeszcze zastosowane.

**Również nieudokumentowane powyżej** (informacyjne, o niskiej wartości sygnału): zadanie
`docs-lint` (markdownlint + Vale, całe zadanie `continue-on-error`) oraz niezależne przepływy pracy skanerów
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` znajduje się w
`quality-baseline.json`, ale nie jest podłączone do blokującego ratchetu w `ci.yml` — metryka jest
obecnie osierocona.

### Scalanie / deduplikacja (mechaniczne, niższe ryzyko)

Każdy kandydat zweryfikowano względem aktywnego stanu bramek dnia 2026-06-17 (zasada „ufaj, ale sprawdzaj”);
kilka „oczywistych” scaleń ukrywało zadłużenie i **nie jest czystym zamiennikiem**.

- **`check:docs-sync` uruchamia się dwukrotnie** — samodzielnie w zadaniu `lint`, a następnie ponownie wewnątrz `check:docs-all` (`docs-sync-strict`) i haka pre-commit husky. ✅ **GOTOWE** — usunięto samodzielne wywołanie w `lint`.
- **Skanowanie CVE** — ❌ **NIE jest czystym scaleniem.** `audit:deps` blokuje ostrzeżenia o wysokim i krytycznym poziomie (w przebiegach innych niż PR oraz w żądaniach pull request zmieniających manifest zależności) oraz niekompletne audyty we wszystkich pięciu plikach blokad. `check:vuln-ratchet` (osv) kończy się niepowodzeniem przy _regresji_ względem wersji bazowej zapisanej w repozytorium i odrzuca brakujące pomiary, gdy są wymagane. Zachowaj oba, aby utrzymać stały próg ważności npm, niezależne potwierdzenia audytu pakietów oraz sprawdzanie wersji bazowej OSV.

### Wyjątki dotyczące ostrzeżeń zależności

`config/quality/dependency-audit-exceptions.json` zawiera ostrzeżenia, które `audit:deps` i
`check:vuln-ratchet` pomijają, dopóki nie można wprowadzić poprawki (`scripts/lib/dependency-audit-exceptions.mjs`).
Wpis określa jeden pakiet poniżej jednej wersji, identyfikatory GHSA, których dotyczy, dozwolone pakiety nadrzędne deweloperskie,
które mogą go wymagać, wartość `expiresAt`, zgłoszenie śledzące oraz przyczynę. Wpis ma zastosowanie tylko wtedy, gdy:

- każda kopia pakietu poniżej wersji z poprawką w danym pliku blokad ma `dev: true` i jest wymagana wyłącznie przez
  wymienione pakiety nadrzędne deweloperskie (ścieżka produkcyjna powoduje niepowodzenie bramki);
- ostrzeżenie jest wymienione i nie ma poziomu krytycznego (nowe lub krytyczne ostrzeżenie nadal blokuje);
- nie wygasło, a najnowsze wydania w `retireWhenLatest` nadal nie zależą od głównej wersji zawierającej poprawkę.

Dodanie lub przedłużenie wpisu jest decyzją właściciela. Bieżący wpis: `tar` poniżej 8.0.0 (#21921).

- **Wykrywanie cykli** — ✅ **GOTOWE** (#15159 G-01/G-02). Stary tekst w tym miejscu określał `check:cycles` jako „zieloną, kuratorowaną” bramkę i uzasadniał pozostawienie jej jako blokującej, ponieważ `check:circular-deps` (dpdm) zgłaszało 91 cykli. Ta zieleń była **fałszywie pozytywna**: `check:cycles` skanowało 5 podkatalogów (450 plików), dopasowywało wyłącznie statyczne `import|export … from` i pomijało wszystkie specyfikatory `@/` oraz `@omniroute/open-sse/`, więc nie mogło wykryć cykli dynamic-import + alias, które dominowały w repozytorium. Naprawiono to: bramka przechodzi teraz po `src` + `open-sse` (5023 pliki), zbiera specyfikatory z AST TypeScript (zatem `import("…")` jest uwzględniane, a `typeof import("…")` w pozycji typu nie) i rozwiązuje `paths` tsconfig. Znajduje **14** cykli, a nie 0. Ponieważ 14 istniejących wcześniej cykli nie można naprawić w PR bramki, `check:cycles` jest teraz **ratchetem** (`--ratchet`, limit `metrics.cycles.value = 14` w `quality-baseline.json`, `direction: down`) — blokuje każdą _regresję_, a liczba może tylko maleć. CI uruchamia `npm run check:cycles:ratchet`. Redukcja zadłużenia odbywa się w ramach **A-01**. `check:circular-deps` (dpdm) pozostaje doradczą drugą opinią.
- **Złożoność** — ✅ **GOTOWE** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): jedno przejście ESLint, zliczanie według ruleId, dzięki czemu bazowe poziomy cyklomatyczne+max-lines oraz poznawcze pozostają niezależne; poszczególne `check:complexity` / `check:cognitive-complexity` pozostają dostępne lokalnie z `--update`.
- **Antyhalucynacje `/api`** — ✅ **GOTOWE** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): jeden spis FS `src/app/api`, openapi-routes + docs-symbols nadal raportują niezależnie; poszczególne kontrole pozostają dostępne przy uruchomieniach lokalnych.
- **`check:node-runtime` uruchamia się w 11 zadaniach** — ⚠️ **niski ROI.** Każde z nich korzysta z osobnego runnera, a kontrola trwa poniżej 1 s; łączna oszczędność wynosi około 10 s, kosztem utraty taniego zabezpieczenia dla poszczególnych zadań. Nie warto powodować tych zmian.
- **`typecheck:noimplicit:core` w lint CI** — ✅ **usunięto z zadania lint** (było doradcze `continue-on-error`); blokująca powierzchnia typów to `typecheck:core` + `check:type-coverage`. Skrypt lokalny zachowano.

### Przełącz / zdecyduj (zasady operatora)

- `check:openapi-security-tiers` (doradcze) — ❌ **NIE można go czysto przełączyć.** Kończy się kodem 0, ale ostrzega, że kilku trasom `traffic-inspector` w ramach `LOCAL_ONLY_API_PREFIXES` brakuje adnotacji `x-loopback-only: true`. Egzekwowanie tego wymaga najpierw dodania tych adnotacji do `openapi.yaml`.
- `typecheck:noimplicit:core` (doradcze) — w dużej mierze zastąpione przez blokujący ratchet `check:type-coverage`. Przełącz na ratchet albo usuń drugi, redundantny przebieg `tsc`.
- `test:vitest:ui` (obecnie **blokujące**) — istniejące wcześniej niepowodzenia są jawnie wykluczone w `vitest.config.ts` za pomocą komentarzy śledzących `// #8618`; nowe niepowodzenia powodują niepowodzenie zadania.
- `check:secrets` (gitleaks, blokujący ratchet zamrożony przy 3 udokumentowanych fałszywych alarmach) — dodaj te 3 do listy dozwolonych, aby osiągnąć 0, albo zdegraduj do kontroli doradczej. Pokrywa się z natywnym skanowaniem sekretów GitHub + `check:public-creds`.
- `check:pr-evidence` (blokujące, wyszukuje tekst opisu PR) — wysokie ryzyko fałszywych alarmów; usunięcie osłabia egzekwowanie Hard Rule #18, więc jest to rzeczywista decyzja dotycząca zasad.
- `semgrep` (niezależne doradcze) — pokrywa się z CodeQL w rodzinach OWASP; podłącz jego wersję bazową do ratchetu albo usuń.

## Powiązana dokumentacja

- Łańcuch dostaw (pochodzenie, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

### `check-key-completeness` — bramka parzystości zestawu kluczy

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, praca `i18n-ui-coverage`). Porównuje zestaw kluczy liści każdego `src/i18n/messages/<locale>.json` z `en.json` i kończy się niepowodzeniem w przypadku każdego nieobecnego lub dodatkowego liścia, niezależnie od tego, kiedy klucz został dodany. Elementy zastępcze `__MISSING__:` liczą się jako obecne (ich zawartość jest sprawą bramki proporcji). Jest to absolutne uzupełnienie dwóch bramek diff-based/percentage : `check-ui-keys-coverage` wymusza 80% podłogi na lokalizację (43 brakujące klucze z 13 000 ~ nadal czytane są w 99,7%), a `check-new-key-coverage` ocenia tylko klucze, które PR dodaje do `en.json`. Partia ustawień regionalnych jest generowana z `en.json` w dniu wycięcia gałęzi i jest tłumaczona przez kilka dni, podczas gdy baza dodaje klucze; partia PR sama nie dodaje żadnego klucza, więc oba rodzeństwo milczało, gdy partia 1 (#13044) zakończyła się brakiem 43 kluczy w dziewięciu lokalizacjach, a partia 2 (#13660) zabrakło 10 kluczy w ośmiu (15.09.2026). Napraw kolor czerwony za pomocą `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; liść `extra` oznacza, że źródło go upuściło. — `sync-ui-keys` je upuściło (`--prune-extra`, ustawienie domyślne). `--warn` raportuje bezbłędnie. `--catalog=cli` przeprowadza to samo porównanie z `bin/cli/locales` (`npm run i18n:check-keys:cli`); oba kroki znajdują się w zadaniu `i18n-ui-coverage`. Absolutna kontrola dotyczy tylko trybu wydania: funkcja PR widzi `SKIP reason=pr-mode` i poprawka jest uruchamiana podczas odświeżenia wydania lub fali tłumaczenia, nigdy w funkcji PR; PR, który zmienia katalogi regionalne, zamiast tego ocenia każdy z nich na podstawie podstawy scalania (patrz „Dwa tryby” w zadaniu `i18n-ui-coverage`).

### `check-new-key-coverage` — nowa bramka i18n

Rodzeństwo `check-ui-value-drift`. Ten przechwytuje angielską wartość** przepisany** podczas gdy jego tłumaczenia pozostały; ten łapie angielski klucz, który był** w dodatku** podczas gdy niektóre lokalizacje nigdy tego nie otrzymały.

`check-ui-keys-coverage` nie widzi tej klasy: wymusza procentowy poziom minimalny na lokalizację, a jedenaście nieobecnych kluczy z 13 000 ~ pozostawia pokrycie na poziomie 99,9%. Procent na język nie może wyrazić „ta funkcja została dostarczona w stanie nieprzetłumaczonym” — cała funkcja może wylądować w nowym miejscu bez tekstu i nigdy nie przesuwać liczby.

Incydent, który koduje: Faza 3 płótna orkiestracji przetłumaczyła jedenaście klawiszy na 42 lokalizacje, które istniały wówczas. Kilka godzin później partia w języku UE (#13044) przeniosła repo do 51 lokalizacji, a dziewięciu nowych użytkowników (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) nigdy ich nie otrzymało. `deepMergeFallback` zastępuje angielski nieobecnym kluczem, więc tryb awarii był nieprzetłumaczonym UI a nie pustym UI — real i cichym z założenia.

Podobnie jak jego rodzeństwo** świadomy różnic** , porównując język angielski w bazie scalania z działającym drzewem, dzięki czemu istniejące wcześniej luki pozostają zamrożone, a brama nie wymaga migracji do włączenia.

**Znacznik `__MISSING__:<english>` tego nie spełnia (od 2026-09-17).** Kiedyś było to udokumentowane odroczenie — środowisko wykonawcze wraca do poprawnego angielskiego — aż do momentu, gdy osiem funkcji PRs w dniu 16.09.2026 r. dodało 61 kluczy i wbiło znacznik we wszystkie 65 ustawień regionalnych zamiast tłumaczyć: ta bramka akceptowała każdego, nic nie blokowało PRs, a bramka blokująca współczynnik rzeczywistego tłumaczenia następnie zawiodła w wskazówce dotyczącej wydania dla wszystkich (pt-BR 3,2% > 2,5% + 0,5). Znacznik jest teraz oceniany jako brak tłumaczenia. Tryb zwolnienia tylko od 13.11.2026 r.: funkcja PR widzi `SKIP reason=pr-mode`, a po wydaniu PR (`BASE_REF=origin/main`) bramka ocenia każdy klawisz dodany przez cykl. Napraw czerwony błąd w odświeżeniu wydania lub falę tłumaczeń za pomocą `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` lub wszystkie ustawienia regionalne równolegle z `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, nie uruchamia się bez `OMNIROUTE_TRANSLATION_*` env). Klucz, który musi pozostać w języku angielskim (przypięta nazwa product/engine/flag ), należy do `scripts/i18n/untranslatable-keys.json`, nigdy za znacznikiem. `vi` całkowicie banuje znaczniki (`tests/unit/i18n-vi-completeness.test.ts`).

### `check-vitest-exclusions` — bramka testowa zaparkowana

Plik na liście `exclude` `vitest.config.ts` jest testem, który się nie uruchamia i wygląda na pokrycie dla każdego, kto czyta drzewo. Za komentarzem `// #8618 — pre-existing failure; remove this exclusion when fixed` zgromadziły się sześćdziesiąt dwa pliki. Problem #8618 został zamknięty 11.08.2026 r., natomiast śledzona przez niego lista wzrosła z 45 do 62 wpisów, a każdy nowy odziedziczył komentarz wskazujący na martwy problem. Kiedy lista została ostatecznie zmierzona plik po pliku (#13204),** 51 z 62 przeszło w stosunku do bieżącego drzewa bez zmiany źródła** .

Bramka wymaga, aby każde wykluczenie, które prowadzi do prawdziwego pliku, (a) nazwało problem ze śledzeniem i (b) pojawiło się w `config/quality/vitest-exclusions.json` ze zmierzonym statusem, więc dodanie jednego jest różnicą, którą można sprawdzić w dedykowanym pliku, a nie kolejną linią w tablicy 60 wpisów. Celowo nie uruchamia ponownie wykluczonych testów —, które kosztują ~ 10 minut i należą do zadania okresowego; zapisy inwentarza, kiedy każdy z nich był ostatnio mierzony.
