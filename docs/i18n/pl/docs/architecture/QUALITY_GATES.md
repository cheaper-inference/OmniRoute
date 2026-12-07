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

## Inwentarz bramek i profile wykonywania

### Dopuszczanie kandydatów

Przepływy pracy CI i Quality Gates emitują każdy stabilny werdykt: `Gate / CI` oraz
`Gate / Quality`. Ich wersjonowana polityka dopuszczania wylicza każde zadanie nadrzędne
jako wymagane lub doradcze. Obowiązujące wymagane zadanie musi zakończyć się powodzeniem:
brakujące, anulowane, pominięte, oczekujące i nieznane wyniki nie mogą ustanowić PASS. Prawidłowa
klasyfikacja tylko dokumentacji lub tylko katalogu może sprawić, że tor kodu będzie nieobowiązujący;
PR bez kodu musi wtedy wykonać zadanie `test-doc-pinned` (warunek `pr-without-code`) zamiast niego;
wersja robocza PR nie jest zaakceptowanym kandydatem. Etykieta `hotfix` nie zwalnia z przedstawienia
dowodów.

Oba przepływy pracy obejmują PR-y do gałęzi main/release, wypchnięcia do `main`, ręczne uruchomienia
oraz zdarzenia merge-group. Wypchnięcie, dispatch i merge-group uruchamiają pełny wybór.
Wypchnięcia do `release/**` nie uruchamiają ich (2026-10-18): każda zmiana przeszła już macierz
na swoim PR, a połączenie jest zadaniem Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane).
Forki i grupy scalania korzystają z hostowanych runnerów dla zadań, które w innym przypadku wybrałyby
self-hosted runnery; przed wdrożeniem należy zweryfikować wystarczającą pojemność hostowanych runnerów.

Zwykły PR uruchamia szybki wybór. Tory `full-code` polityki dopuszczania (artefakt pakietu,
smoke Electron, Bun SQLite, klienci ekosystemu i protokołu) uruchamiają się tylko w wersji roboczej
kolejki Mergify albo podczas pełnego uruchomienia:
`gh workflow run ci.yml --ref <branch>`. Pakiet integracyjny (`test-integration`, dwa
fragmenty) opuścił te tory 2026-11-28 i uruchamia się przy każdym gotowym PR-ze z kodem: gdy
uruchamiał się tylko w partii omni-queue, PR, który psuł test integracyjny, był zielony samodzielnie,
a czerwony w partii.

Przeglądarkowe E2E (`test-e2e`, dziewięć fragmentów, warunek `e2e-surface`) opuściło je 2026-11-29 z
tego samego powodu: #21442 zmienił modal pulpitu, pomijał E2E we własnym CI i nie przechodził specyfikacji
w partii omni-queue. Pełne uruchomienie nadal uruchamia je dla każdej różnicy zawierającej kod, która
nie obejmuje wyłącznie testów. Gotowy PR uruchamia je, a `Gate / CI` wymaga ich, gdy różnica dotyka
powierzchni E2E; pozostałe PR-y je pomijają. Powierzchnia jest jednym wynikiem klasyfikatora,
`e2eSurface`
(`touchesE2eSurface()` w `scripts/quality/classify-pr-changes.mjs`), odczytywanym zarówno przez
`if` zadania, jak i warunek dopuszczenia. Odczytuje to, co PR zmienia względem końcówki bazowej: pliki
zatwierdzenia scalającego, które uruchomienie pobiera, względem jego pierwszego rodzica
(`scripts/quality/pr-merge-files.mjs`, przekazywane z `--e2e-surface-from`). Pozostałe flagi odczytują
`base.sha..head.sha`, a w PR-ze pozostającym za bazą ta różnica również wyświetla, w odwrotnej
kolejności, to, co baza zmieniła od punktu rozgałęzienia (#21344, 103 zatwierdzenia za bazą:
333 pliki względem 8). Gdy nie można odczytać listy zatwierdzenia scalającego, `e2eSurface` ma wartość
`true`. Powierzchnia obejmuje:

- interfejs: domenę zmian `ui` (`src/app/(dashboard)/**` i
  `src/shared/components/**`), pozostałą część `src/app/**` bez `src/app/api/**` i bez
  handlerów tras (strony poza pulpitem, układy, `globals.css`, strony błędów) oraz dostarczony
  kit `packages/ui-kit/**`, w każdym przypadku bez ich testów i dokumentów;
- wpisy, przez które przechodzi każda strona: `src/proxy.ts` i `src/server/authz/**` (potok
  authz decyduje o dostępie do każdej strony, włącznie ze ścieżką do `/login`), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (aktualizacja `next`, `react` lub `@playwright/test`
  zmienia aplikację albo własny runner pakietu), `src/i18n/request.ts` i
  `src/i18n/routeNamespaces.generated.json`, bez ich testów i dokumentów;
- własne pliki pakietu: `tests/e2e/**` bez plików `*.test.*` znajdujących się w tym katalogu
  (`ecosystem`, `protocol-clients` i `system-failover` należą do innych zadań; `testMatch`
  Playwrighta to `**/*.spec.ts`, więc liczą się specyfikacje oraz moduły obok nich, które importują),
  `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` i `scripts/dev/run-next-playwright.mjs` (serwer
  uruchamiany przez Playwrighta).

Celowo pominięte, aby taki PR nadal najpierw spełniał specyfikacje E2E w partii omni-queue:

- sam `package.json`: jego skrypty często się zmieniają i nie zmieniają aplikacji (aktualizacja
  zależności zmienia również `package-lock.json`, który się liczy);
- `public/**`: pliki statyczne serwowane przez serwer w niezmienionej postaci;
- `src/i18n/messages/**`: różnica dotycząca wyłącznie katalogu nie jest kodem, więc kompilacja
  wymagana przez zadanie E2E nie uruchamia się dla niej, a fala tłumaczeń należy do wydania;
- współdzielone hooki i magazyny poza tymi ścieżkami: bez grafu importów nie da się ich wyznaczyć
  za pomocą prefiksu ścieżki;
- kod backendu: `src/app/api/**` i każdy handler trasy Next
  (`route.ts`, `.tsx`, `.js`, `.mjs`) znajdujący się gdzie indziej pod `src/app/**`, na przykład
  `src/app/a2a/route.ts` i `src/app/healthz/route.ts`. Handler znajdujący się pod
  `src/app/(dashboard)/**` pozostaje w domenie `ui`.

PR-y, które od tej chwili muszą wykonać dziewięć fragmentów przed `Gate / CI`, oprócz PR-ów
funkcjonalnych na tej powierzchni:

- PR wydania do `main`, gdy tylko przestanie być wersją roboczą: jego zatwierdzenie scalające
  zawiera cały cykl;
- PR-y synchronizacyjne (`main` do następnego `release/vX.Y.Z`), których scalenie wnosi plik
  interfejsu lub jeden z powyższych wpisów;
- PR robota z `chore/derived-refresh`, gdy zmienia `config/quality/e2e-timings.json`.

Każde potwierdzenie JSON identyfikuje pobrany SHA, uruchomienie przepływu pracy i próbę.
CLI odrzuca niezgodność SHA pobrania ze zdarzeniem. Testy przepływu pracy wiążą członkostwo
w polityce z listą `needs` zadania werdyktu, dzięki czemu nowy lub usunięty tor nie może
zniknąć po cichu. Potwierdzenia obejmują własny przepływ pracy, a nie publikowanie, wdrażanie
ani wewnętrzne działanie istniejącego skanera doradczego. Aktywowanie obu nazw kontroli w regułach
gałęzi jest odrębną zmianą administracyjną; samo dodanie tych zadań nie chroni gałęzi.

### Kolejka scalania

> **2026-11-19: kolejka scalania Mergify została wycofana** (decyzja właściciela). `.mergify.yml` nie
> definiuje już kolejki i odrzuca polecenia Mergify, które scalają lub przepisują pull request.
> PR-y wydaniowe są scalane ręcznie zgodnie z zestawem reguł repozytorium „Require green gates on the active
> release” (`Gate / CI` + `Gate / Quality`) do czasu uruchomienia omni-queue w trybie na żywo, a następnie
> za pośrednictwem omni-queue ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). Obsługa szkiców Mergify w workflow,
> opisana poniżej, nadal znajduje się w `ci.yml` i `quality.yml`, ale żaden szkic Mergify nie jest już otwierany.

Etykieta `queue` wysyła PR do kolejki Mergify (`.mergify.yml`). Mergify otwiera szkic PR na
gałęzi `mergify/merge-queue/`, CI uruchamia tam pełny wybór, a oryginalny PR jest scalany,
gdy przejdą `Gate / CI`, `Gate / Quality` i `Merge integrity (changelog + generated skills)`.

Po usunięciu z kolejki wypchnięcie zmian nie zawsze ponownie umieszcza PR w kolejce. Dodaj do niego komentarz
`@mergifyio queue`.

### Edycje tytułu/treści PR i zmiany celu

`ci.yml`, `quality.yml` i `api-route-typecheck.yml` nasłuchują zdarzenia `pull_request` `edited`,
które GitHub wysyła z dwóch różnych powodów:

- **Zmiana bazy** (zmiana celu, jak przy każdym zamrożeniu wydania). Zdarzenie zawiera
  `changes.base`. Uruchomienie sprawdza head na nowej bazie dokładnie tak jak w przypadku `synchronize`,
  we współdzielonej grupie współbieżności, więc anuluje nieaktualne uruchomienie na starej bazie.
- **Edycja tytułu lub treści** (`changes.title` lub `changes.body`, bez `changes.base`). Boty wykonują
  kilka takich operacji dla każdego pull requestu: Mergify zapisuje podsumowanie kolejki w swoich szkicach,
  CodeRabbit swoje podsumowanie, a aplikacja Blacksmith swoją stopkę. Takie uruchomienie otrzymuje własną
  grupę współbieżności (`-metadata-edit-<run_id>`), więc nie może anulować rzeczywistego uruchomienia na
  tym samym headzie, a każde zadanie jest pomijane, w tym `Merge integrity`. Uruchomienie kończy się
  statusem `skipped`.

Zdarzenie `edited`, które nie wskazuje żadnej zmiany, uruchamia wszystko.

Pomijane zadanie otrzymuje nazwę określoną przez nieewaluowane wyrażenie `name:`, dlatego każde zadanie,
którego sprawdzenie jest odczytywane przez konsumenta według nazwy (`Gate / CI`, `Gate / Quality`,
`Merge integrity (changelog + generated skills)`, `API Route Typecheck`), ma nazwę wyrażenia. Pomijane
zadanie uruchomienia edycji nigdy nie przyjmuje wtedy wymaganej nazwy, a sprawdzenie rzeczywistego
uruchomienia pozostaje najnowszym sprawdzeniem o tej nazwie dla gałęzi, reguł gałęzi, Mergify i
omni-queue. Pominięte sprawdzenie z wymaganą nazwą byłoby odczytywane jako zakończone powodzeniem przez
reguły gałęzi i jako nieudane przez Mergify, co spowodowało usunięcie #18961 z kolejki w jednym przypadku
(2026-11-04). omni-queue nie pozwala, aby uruchomienie zakończone statusem `skipped` zastąpiło rzeczywiste
uruchomienia na tym headzie
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Kontrakt jest utrwalony w `tests/unit/ci-mergify-candidate.test.mjs` i
`tests/unit/merge-queue/workflows.test.mjs`.

### Zachowane dowody w reduktorze akceptacji

`scripts/quality/validate-release-acceptance.mjs` redukuje dostarczony plan i jego
manifesty; nie ustala, czy plan obejmuje kompletny potok wydania.
Jego raporty jawnie ustawiają `releaseAcceptance: false`, nawet gdy ten plan ma status
`VERIFIED`. Workflow `release-acceptance.yml` nadal korzysta z fikcyjnych danych testowych, a nie z
rzeczywistych potwierdzeń kompilacji, pakietowania, uruchomienia ani promocji.

CLI wymaga `--evidence-root` do weryfikacji zachowanych dowodów. Pliki są rozwiązywane jako
`<evidence-root>/<artifact_id>/<member>` i haszowane za pomocą SHA-256. Rekord PASS bez dowodu,
brakujący lub zmieniony plik, niebezpieczna ścieżka albo dowiązanie symboliczne uniemożliwiają
weryfikację. Brakujące pliki nie są równoważne pustym logom zakończonym powodzeniem. Istniejące
sprawdzenia SHA/run/attempt pozostają niezależne: zgodne bajty nie mogą unieważnić nieaktualnego
potwierdzenia. Integralność pliku nie jest dowodem autentyczności wykonania ani promocji artefaktu.

### Inwentarz skanowania statycznego

Wersjonowany inwentarz aliasów npm i członkostwo w skanowaniu statycznym znajdują się w
`config/quality/gate-manifest.json`. Uruchom `npm run check:gate-manifest`, aby zweryfikować nazwy
skryptów i dokładne polecenia względem `package.json`; dodania, usunięcia i zmiana poleceń powodują
niepowodzenie zarówno lokalnego hooka, jak i zadań klasyfikacji zmian w CI.
Alias nie jest zadaniem workflow, instancją macierzy ani przypadkiem testowym: tych liczników
nie wolno przedstawiać jako wymiennych.

Użyj `npm run quality:scan -- --list` lub `npm run quality:scan:fast -- --list`,
aby wyświetlić wybrane aliasy bez ich wykonywania. Runner wywołuje punkt wejścia npm, więc zachowane jest
jego środowisko uruchomieniowe (w tym Bun, jeśli został skonfigurowany).
Manifest rejestruje aliasy spoza tych profili jako wywoływane oddzielnie, a polecenia konserwacyjne
są zabronione w profilach skanowania tylko do odczytu.

Profile te obejmują wyłącznie skanowanie statyczne. Nie poświadczają testów produktu,
pokrycia, pakietowania, kontroli zewnętrznych ani pełnej akceptacji wydania kandydata.
Dopuszczenie workflow wykorzystuje powiązane `config/quality/admission-policy.json` i
`scripts/quality/admission-verdict.mjs`. Profile obserwatora wydania pozostają oddzielne;
ich właściwe sprawdzenia i potwierdzenia należy kontrolować niezależnie. Pełne statyczne polecenia
obserwatora są zadeklarowane w `config/quality/release-green-static-profile.json`, w tym
`audit:deps`, wybór testów mutacyjnych i kontrole tłumaczeń. Loader weryfikuje polecenia npm względem
package.json oraz modelowanych deklaracji CI/Quality; odrzuca rozbieżności zamiast wykonywać tokeny
powłoki jako argumenty. Wymagane dane wyjściowe skanera SKIP/INCOMPLETE nie mogą ustanowić PASS.
Profil rejestruje swoje wykluczenia zewnętrzne i nie zastępuje hostowanego pokrycia, macierzy testów,
dowodów pakietowania ani wdrożenia. Poniższy inwentarz opisowy jest punktem odniesienia, a nie dowodem,
że dana bramka rzeczywiście została uruchomiona.

Skrypty znajdują się w `scripts/check/` (bramki zasad) i `scripts/quality/` (silnik ratchet).
Źródłem prawdy dla CI jest `.github/workflows/ci.yml`.

### Szybka ścieżka PR-a wydaniowego (`quality.yml`)

`.github/workflows/quality.yml` uzupełnia CI dla PR-ów do main/release, wypchnięć do `main`,
uruchomień przez dispatch i grup scalania. PR-y używają szybkich kontroli filtrowanych według ścieżek.
Trwale wyłączona zduplikowana kompilacja została usunięta; rzeczywiste kontrole kompilacji/pakowania/uruchamiania pozostają w CI.
Zestaw testów jednostkowych i vitest uruchamiają się wyłącznie w CI (`Unit Tests (N/16)` i `Vitest`).

| Zadanie                                          | Zakres                                                                                                                                                     | Blokuje          |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `Docs Gates (fast-path)`                         | PR-y dotyczące dokumentacji/kodu; odwołania do dokumentacji API i docs-all                                                                                 | Tak              |
| `Fast Quality Gates`                             | PR-y dotyczące kodu; kontrole statyczne, których nie uruchamia zadanie w ci.yml, progi dla nowego kodu, próg TS7, zapomniane testy pokrewne (informacyjne) | Tak              |
| `Impacted unit tests (TIA shadow)`               | PR-y dotyczące kodu; testy jednostkowe, na które wpływa zmiana, jako dowód dla #8084 (poza `Gate / Quality`)                                               | Nie              |
| `Merge integrity (changelog + generated skills)` | PR-y inne niż robocze; changelog i synchronizacja wygenerowanych umiejętności                                                                              | Tak, w tym forki |

#### Raport zapomnianych testów pokrewnych

`npm run check:forgotten-sibling-tests` uruchamia się jako krok informacyjny zadania `Fast Quality Gates` i ponownie wykorzystuje
resolver importów używany przez mapę wpływu testów.
Dla każdego zmienionego modułu produkcyjnego raportuje deterministyczne
łańcuchy `changed module/symbol -> static consumer -> candidate sibling test`, gdy kandydujący
test nie występuje w różnicy pull requestu. Podsumowanie Markdown i wynik JSON są zachowywane jako
artefakt workflow `forgotten-sibling-tests` na potrzeby kalibracji przed wprowadzeniem blokowania.

Ponowne eksporty z plików zbiorczych i importy dynamiczne są wyłącznie diagnostyką rozwiązywania; nigdy nie tworzą
blokującego zgłoszenia. Przejrzane wyjątki znajdują się w
`config/quality/forgotten-sibling-allowlist.json`. Każdy wpis musi wskazywać konsumenta i kandydujący
test, zawierać konkretne uzasadnienie oraz odsyłać do zgłoszenia GitHub lub pull requestu. Nieprawidłowo sformatowane wpisy powodują niepowodzenie w bezpieczny sposób. Wyjątki nie mogą wyciszać usuniętego testu kandydującego ani różnicy, która dodaje `.skip`/`.todo`;
osłabianie asercji i inne sposoby maskowania pozostają obsługiwane przez niezależnie blokującą
bramkę `check:test-masking`.

### Zadanie: `lint`

Uruchamia się dla zmian kodu w dopuszczonych PR-ach do `main` lub `release/**`. W przypadku niepowodzenia blokuje scalanie.

| Skrypt (`npm run ...`)            | Weryfikuje                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Blokujący                                |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `check:node-runtime`              | Wersja Node.js mieści się w obsługiwanym zakresie                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Tak                                      |
| `check:cycles`                    | Cykliczne importy w całym `src/` + `open-sse/` (oparte na AST, ścieżki `paths` z tsconfig zostały rozwiązane). Tryb podstawowy kończy działanie kodem 1 zawsze, gdy istnieje dowolny cykl (fail-closed od #15281), i wyświetla SCC. `check:cycles:ratchet` (uruchamiany przez CI) blokuje działanie, gdy liczba przekracza limit `metrics.cycles` w `quality-baseline.json` — obecnie 14, `direction: down`, więc może tylko maleć (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Tak (ratchet)                            |
| `check:boundary`                  | Powiązanie `open-sse → src`: unikalne importy plik-do-pliku z silnika do aplikacji (`scripts/quality/measure-boundary.mjs`; lista krawędzi stanowi zaległości naprawcze v4 core/module-split). Tryb podstawowy = raport doradczy (taki sam jak `quality:boundary`). `check:boundary:ratchet` (uruchamiany przez CI, również w pętli ratchet szybkich bramek `quality.yml`) blokuje działanie, gdy liczba przekracza limit `metrics.boundaryOpenSseToSrc` w `quality-baseline.json` — ustalony początkowo na zmierzonej wartości 771, `direction: down`; `--update` tylko go obniża; względny względem bazy w PR-ach (`--base-ref`, zobacz poniżej)                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Tak (ratchet)                            |
| `check:route-validation:t06`      | Schematy Zod są obecne na wszystkich trasach (polityka poziomu 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Tak                                      |
| `check:any-budget:t11`            | Liczba `@ts-expect-error // any` nie przekracza budżetu (catraca poziomu 11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Tak                                      |
| `check:provider-consistency`      | Każdy dostawca w pliku `providers.ts` ma odpowiadający mu wpis w pliku `providerRegistry.ts` (i odwrotnie, w ramach listy dozwolonych)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Tak                                      |
| `check:model-lifecycle`           | Trzy ręcznie utrzymywane tabele routingu pozostają spójne z zapisanym w repozytorium zrzutem cyklu życia (#11503): `FITNESS_TABLE` (`taskFitness.ts`) nie przyznaje punktów żadnemu wycofanemu identyfikatorowi, który może być obsłużony przez `REGISTRY`; każdy cel `BUILT_IN_ALIASES` jest obecny w `REGISTRY` i nie występuje w zrzucie wycofanych identyfikatorów; każdy wycofany identyfikator nadal znajdujący się w `REGISTRY` jest przekierowywany lub wymieniony w `allowedRetiredInCatalog`; żadne źródło ani cel `DEFAULT_DEGRADATION_MAP` nie jest oznaczony jako wycofany w tym zrzucie. Nie dowodzi to, że model jest obecnie obsługiwany przez działający upstream. Działa offline — porównuje dane z `config/quality/model-lifecycle.json`, odświeżanym ręcznie za pomocą `npm run quality:refresh-model-lifecycle` (wymaga sieci; nie jest podłączone do CI). `allowedRetiredInCatalog` jest mechanizmem stopniowego usuwania zaległości: dodaj wpis tylko wraz ze zgłoszeniem śledzącym.                                                                                           | Tak                                      |
| `check:fetch-targets`             | Każde wywołanie `fetch("/api/...")` w klienckim `src/` wskazuje rzeczywisty plik `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Tak                                      |
| `check:deps`                      | Wszystkie zależności możliwe do zainstalowania za pomocą `npm install` we wszystkich plikach `package.json` w repozytorium znajdują się w `dependency-allowlist.json`; nowe nieprzypięte pakiety lub pakiety podszywające się pod inne są oznaczane                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Tak                                      |
| `audit:deps`                      | Audyt npm wszystkich pięciu niezależnych plików blokad (główny, Electron, wtyczki OpenCode v1/v2 oraz dostawca). Ostrzeżenia o wysokim i krytycznym poziomie blokują pull request, który zmienia plik `package.json` lub `package-lock.json` któregokolwiek z tych katalogów głównych, a także każde uruchomienie inne niż PR (nocne wydanie Release-Green otwiera bazową gałąź z czerwonym statusem); pozostałe pull requesty otrzymują ostrzeżenie. Zweryfikowane wyjątki z terminem wygaśnięcia w `config/quality/dependency-audit-exceptions.json` (współdzielone z `check:vuln-ratchet`) mogą obejmować wymienione, niekrytyczne ostrzeżenia dotyczące pakietu używanego wyłącznie w fazie programistycznej; zobacz sekcję „Wyjątki dotyczące ostrzeżeń zależności” poniżej. Brak audytu lub nieudany audyt ma status NIEKOMPLETNY i blokuje proces. Skróty blokad i raporty dla poszczególnych zakresów są przechowywane.                                                                                                                                                                       | Tak                                      |
| `check:lockfile`                  | Integralność `package-lock.json` — rejestr https, skróty integralności, brak nadpisań hosta                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Tak                                      |
| `check:licenses`                  | Lista dozwolonych licencji SPDX dla zależności produkcyjnych                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Tak                                      |
| `check:tracked-artifacts`         | Brak artefaktów kompilacji / zatwierdzonych dowiązań symbolicznych `node_modules` (uruchamiane również w husky pre-commit; pre-push jest celowo uproszczony — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Tak                                      |
| `check:ai-attribution`            | Brak stopki `Co-Authored-By` AI/bota ani stopki informującej o wygenerowaniu przez AI w commitach PR, tytule lub treści — Twarda zasada #16 (w pętli fast-gates `quality.yml` dla PR→`release/**` — odczytuje ładunek zdarzenia, poza PR wykonuje no-op — oraz jako krok przeznaczony wyłącznie dla PR w lint `ci.yml` dla PR→`main`; także w hooku husky `commit-msg`; dozwoleni współautorzy będący ludźmi; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `check:vitest-exclusions`         | Każde wykluczenie Vitest zawiera nazwę zadania śledzącego i występuje w `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Tak                                      |
| `check:file-size`                 | Pliki źródłowe (`.ts`/`.tsx` w `src/`, `open-sse/`, `electron/`, `bin/`) pozostają w ramach `cap`, a pliki testowe (`*.test.ts(x)`) w ramach `testCap`; pliki zamrożone w `file-size-baseline.json` (`frozen` / `testFrozen`) nie mogą przekroczyć zarejestrowanego rozmiaru                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Tak                                      |
| `check:error-helper`              | Odpowiedzi błędów w executorach/handlerach używają `buildErrorBody()` / `sanitizeErrorMessage()` (Twarda reguła #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Tak                                      |
| `check:migration-numbering`       | Nazwy plików migracji: stara seria `001`–`241` jest zamrożona, a nowe pliki mają format `YYYYMMDDHHMMSS_<description>.sql`. W porównaniu z bazą PR odrzucana jest usunięta migracja, przemianowana migracja bez wpisu zapewniającego zgodność oraz migracja pozostająca poza kolejnością lub zmodyfikowana w sposób, którego końcowy schemat nie jest przemienny. Sprawdzanie jest również uruchamiane w hooku husky pre-commit, gdy commit obejmuje plik znajdujący się w `src/lib/db/migrations/` (tylko nazwy, duplikaty i zamrożona seria; porównanie z bazą pozostaje w CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `check:public-creds`              | Brak literałów OAuth `client_id`/`client_secret` oraz kluczy internetowych Firebase poza `publicCreds.ts` (Twarda reguła #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Tak                                      |
| `check:db-rules`                  | Brak surowego SQL poza modułami `src/lib/db/`; brak importów typu barrel z `localDb.ts` (Twarde reguły #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Tak                                      |
| `check:known-symbols`             | Executory dostawców, strategie routingu i translatory zarejestrowane w tabelach dyspozycji odpowiadają plikom na dysku — brak osieroconych lub niezadeklarowanych symboli                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Tak                                      |
| `check:route-guard-membership`    | Każda trasa uruchamiająca proces potomny jest klasyfikowana przez `isLocalOnlyPath()` (Twarde reguły #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Tak                                      |
| `check:test-discovery`            | Każdy plik `*.test.ts` / `*.spec.ts` w repozytorium jest zbierany przez co najmniej jeden test runner (mechanizm ratchet: lista osieroconych plików w `test-discovery-baseline.json` może się tylko skracać)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Tak                                      |
| `check:test-tla-order`            | Żaden plik `node:test` w `tests/unit` nie rejestruje testu, nie napotyka instrukcji `await` na najwyższym poziomie, a następnie nie rejestruje kolejnych testów (#18045; mechanizm ratchet: `test-tla-order-allowlist.json` może się tylko skracać)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Tak                                      |
| `check:agent-skills-sync`         | Wygenerowane artefakty agent-skills odpowiadają katalogowi źródłowemu (brak rozbieżności). Tryb wydania sprawdza wszystkie umiejętności; pull request funkcji (tryb `pr`) sprawdza tylko te umiejętności, których wygenerowany tekst jest modyfikowany — zobacz [Wygenerowane pliki i pochodne wartości bazowe](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `check:provider-asset-provenance` | Logotypy/zasoby dostawców mają zarejestrowaną informację o pochodzeniu                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `lint:json`                       | Pliki konfiguracyjne JSON są poprawnie parsowane i spełniają reguły lintowania repozytorium                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `typecheck:core`                  | Kompilacja TypeScript bez błędów (wyłącznie ostrzeżenia informacyjne)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Tak                                      |
| `typecheck:noimplicit:core`       | Ścisłe `noImplicitAny` — ukierunkowane na przyszłość; wiele istniejących wywołań nadal wymaga adnotacji                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | **Doradcze** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` ograniczone do `src/app/(dashboard)/**` (#7033) — wyselekcjonowana lista dozwolonych 27 plików `typecheck:core` nie zawiera żadnych plików dashboardu TSX, a `next build` również nigdy ich nie sprawdza typów (`next.config.mjs` ustawia `ignoreBuildErrors: true`), więc regresje związane z osieroconymi identyfikatorami (#6625/#6909) pozostawały niewidoczne dla CI. Wykonuje porównanie z zamrożoną bazą liczników dla każdego pliku i kodu TS (`config/quality/dashboard-typecheck-baseline.json`, ten sam wzorzec nieaktualnego wymuszania co w `check:known-symbols`) — tylko NOWE błędy ponad ustaloną liczbę powodują niepowodzenie kontroli; zmniejszaj liczbę za pomocą `--update`, gdy istniejący błąd zostanie naprawiony.                                                                                                                                                                                                                                                                                                                                                      | Tak                                      |
| `check:build-typecheck`           | Sprawdzanie typów całej aplikacji produkcyjnej w `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), którego nie obejmują powierzchnia 27 plików z listy dozwolonych `typecheck:core` ani kontrola dashboardu. Wykonuje porównanie z `config/quality/build-typecheck-baseline.json`; nowa lub zwiększona liczba dla pary (plik, kod) powoduje niepowodzenie, a mniejsza liczba prosi o jej zmniejszenie. `--update` odmawia działania, gdy przebieg zawiera nową lub zwiększoną parę, chyba że przekazano `--force-regressions`, i odmawia działania dla nowo wyciszonego pliku, chyba że przekazano `--force-nocheck`, dzięki czemu rozszerzenie bazy w celu uzyskania zielonego wyniku i przyznanie trwałego wyciszenia są dwoma oddzielnymi, świadomymi działaniami. Samo `--force` jest odrzucane. Skanuje również zakres kompilacji pod kątem `@ts-nocheck` względem `config/quality/ts-nocheck-baseline.json`, ponieważ plik korzystający z tej dyrektywy nie zgłasza żadnych diagnostyk i w przeciwnym razie byłby niewidoczny dla każdej kontroli. | Tak                                      |

#### Dwa programy sprawdzania typów udzielają różnych odpowiedzi

`typecheck:core` i `check:build-typecheck` kompilują różne programy przy użyciu różnych
opcji, a ten sam plik może być czysty w jednym i pełen błędów w drugim.

`tsconfig.build.json` ustawia `"strict": false`, więc `noImplicitAny` jest wyłączone. Konfiguracja
core kompiluje wyselekcjonowaną listę dozwolonych 27 plików przy użyciu bardziej rygorystycznych
opcji i podąża za grafem importów każdego wpisu, dlatego pliki, które nigdy nie pojawiają się
w programie kompilacji, są tam nadal sprawdzane.

Ma to znaczenie przy ocenie, czy plik jest typowany: **zero diagnostyk
w ramach `check:build-typecheck` nie oznacza zera**. Usunięcie `@ts-nocheck` z 26
plików wykazało, że 23 z nich są czyste w programie kompilacji; w przypadku szesnastu
z nich w bardziej rygorystycznym programie ujawniło się około 120 błędów implicit-any.
Sprawdź oba programy, zanim uznasz plik za czysty.

### Zadanie: `quality-gate`

Uruchamia się po `lint` (odczytuje raport ESLint zadania lint), równolegle z podzadaniami testów jednostkowych i
`test-coverage`: nie czeka na pokrycie. Blokuje scalanie w przypadku niepowodzenia.

| Skrypt                       | Weryfikuje                                                                                                                                                                                                        | Blokuje                 |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `quality:collect`            | Generuje `quality-metrics.json` (liczby ostrzeżeń/błędów ESLint z raportu zadania lint, pokrycie OpenAPI i interfejsu i18n; w tym zadaniu brak raportu pokrycia)                                                  | Tak (w górę od ratchet) |
| `quality:ratchet`            | Żaden wskaźnik w `quality-baseline.json`, z wyjątkiem `coverage.*`, nie uległ regresji (`--allow-missing --except coverage.`; liczba ostrzeżeń ESLint ≤ wartość bazowa)                                           | Tak                     |
| `check:duplication`          | Duplikacja kodu (jscpd@4) nie przekracza wartości bazowej w `quality-baseline.json`                                                                                                                               | Tak                     |
| `check:complexity`           | Złożoność cyklomatyczna na poziomie pliku nie przekracza limitu (podstawowe reguły ESLint `complexity` + `max-lines-per-function`)                                                                                | Tak                     |
| `check:cognitive-complexity` | Ratchet złożoności kognitywnej (`eslint-plugin-sonarjs`) — osobne przejście ESLint; CI uruchamia oba połączone jako pojedynczy krok `check:complexity-ratchets`                                                   | Tak                     |
| `check:dead-code`            | Ratchet nieużywanych eksportów/plików (knip) nie uległ regresji względem wartości bazowej                                                                                                                         | Tak                     |
| `check:compression-budget`   | Budżet testu kompresji — wartości minimalne oszczędności tokenów dla poszczególnych silników nie mogą ulec regresji                                                                                               | Tak                     |
| `check:type-coverage`        | Ratchet odsetka kodu z typami (`type-coverage`) nie uległ regresji; w dużej mierze zastępuje `typecheck:noimplicit:core`                                                                                          | Tak                     |
| `check:codeql-ratchet`       | Liczba otwartych alertów CodeQL nie uległa regresji (odczyt przez `gh api`; bez tokenu następuje kontrolowane pominięcie) — częstotliwość odświeżania i ręczne wyzwalanie: zobacz sekcję „Ratchet CodeQL” poniżej | Tak                     |
| `check:type-scale-ratchet`   | Skala typów Kit: rozmiary poniżej 12 px i `font-bold` wyłącznie w `src/` mogą tylko maleć (`typeScaleSubFloorSizes`, `typeScaleFontBold`); również w hooku pre-commit                                             | Tak                     |

#### Ratchet pokrycia jest uruchamiany w `test-coverage`

Wskaźniki `coverage.*` z `quality-baseline.json` nie są oceniane w `quality-gate`. Zadanie
`test-coverage` („Pokrycie”) ocenia je samodzielnie, bezpośrednio po kroku budującym połączony
raport (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` zachowuje wskaźniki, których nazwa zaczyna się od danego prefiksu, a `--except <prefix>`
  zachowuje wszystkie pozostałe wskaźniki (`scripts/quality/lib/metric-filter.mjs`). Przy `--only coverage.`
  kolektor odczytuje podsumowanie pokrycia i nic więcej: bez przechodzenia po ESLint i bez artefaktu lint, więc
  `test-coverage` nie zależy od `lint`.
- Uruchomienie w `test-coverage` jest ścisłe: nie używa `--allow-missing`, więc wskaźnik `coverage.*` z
  wartości bazowej, którego nie zawiera raport, powoduje niepowodzenie zadania. Filtr, który nie wybiera żadnego
  wskaźnika bazowego (literówka w prefiksie), kończy działanie kodem 2 zamiast przejść z zerową liczbą wskaźników.
- Każdy wskaźnik wartości bazowej jest oceniany dokładnie przez jedno z dwóch zadań;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` odczytuje wartość bazową i `ci.yml` oraz
  kończy się niepowodzeniem, gdy oba wycinki nakładają się na siebie lub pomijają któryś wskaźnik.

Dlaczego zastosowano podział: wcześniej `quality-gate` czekało na `test-coverage` tylko po to, aby odczytać
podsumowanie pokrycia, co umieszczało całe zadanie na końcu krytycznej ścieżki CI, a jego `--allow-missing`
zmieniało brak raportu pokrycia w pominięcie ratchetu pokrycia. Deterministyczne ratchety są teraz uruchamiane
niezależnie od tego, co wydarzy się w shardach testów jednostkowych lub w zadaniu pokrycia. Regresja pokrycia
powoduje niepowodzenie zadania `test-coverage` (sprawdzenie „Pokrycie”), a nie „Ratchet jakości”.

#### Pokrycie testów jednostkowych: połączone dla każdego sharda

Każdy shard `test-unit` scala własne surowe pokrycie V8, a `test-coverage` scala 16
wyników w raport, na podstawie którego podejmowana jest decyzja. Przy każdym zdarzeniu (pull request,
push, kandydat omni-queue, `merge_group`, dispatch):

- każdy shard uruchamia zestaw z surowym pokryciem V8, zamyka je (`prepare-v8-coverage.mjs pack`),
  scala zamknięty artefakt w jeden częściowy agregat (`prepare-v8-coverage.mjs merge-shard`,
  z użyciem uwierzytelniania, weryfikacji i scalania stosowanych przez `prepare`) i przesyła go jako
  `coverage-partial-<attempt>-<shard>`. Częściowy artefakt zawiera manifest surowych danych, z którego
  został scalony (`pack-manifest.json`, bajt w bajt). Pomyślny shard nie przesyła niczego więcej; shard,
  w którym wystąpił błąd, nadal przesyła swoje surowe pliki jako `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` wybiera producenta każdego sharda za pomocą `select-v8-coverage.mjs <receipt> 16
partial` (najnowsza, pomyślna próba sharda, z wykonanymi krokami pakowania, scalania i przesyłania:
  reguła, której przestrzegały surowe artefakty, zgodnie z własną polityką potwierdzeń
  `v8-shard-partial-provenance-v1`), pobiera 16 częściowych artefaktów według identyfikatora artefaktu,
  scala je (`prepare-v8-coverage.mjs combine`) i generuje raport c8 z progami oraz opisanym powyżej ratchetem pokrycia.

Kończy się niepowodzeniem w sposób bezpieczny. `combine` zatrzymuje zadanie przed uruchomieniem c8, gdy brakuje pliku częściowego, pochodzi on z innej próby, uruchomienia lub kandydata, został zmieniony (jego skrót spakowanej lub surowej postaci), jest surowym artefaktem pod nazwą pliku częściowego, nie jest jednym z wybranych przez pokwitowanie, został scalony pod innym katalogiem głównym checkoutu niż pozostałe albo deklaruje surowe dane wejściowe, bajty lub źródła kandydata inne niż zapieczętowany manifest, który zawiera. `prepare` i `merge-shard` odmawiają użycia pliku częściowego pod nazwą surowego artefaktu, a każdy oczekiwany fragment musi dostarczyć oprzyrządowane dane pokrycia. Sprawdzenie względem zapieczętowanego manifestu ma charakter deklaratywny: dowodzi, że plik częściowy i zawarty w nim manifest są zgodne, ale nie tego, że plik częściowy został utworzony z tych surowych plików, więc plik częściowy sfałszowany i ponownie zapieczętowany za pomocą pasującego manifestu przechodzi kontrolę, tak jak wcześniej przechodził sfałszowany surowy artefakt. `tests/unit/build/v8-shard-partials.test.mjs` i
`tests/unit/build/v8-partial-selection.test.mjs` ustalają odmowy;
`tests/unit/build/ci-coverage-per-shard.test.mjs` ustala przepływ pracy i uruchamia jego kroki od początku do końca.

Zmierzono to na rzeczywistych uruchomieniach (46251359087 i 46277472990): plik częściowy ma rozmiar 25–29 MB, podczas gdy surowy artefakt fragmentu miał 2,6–2,8 GB. Uruchomienie fragmentu trwa o 40–70 s dłużej: `merge-shard` zajmuje 55–90 s, a zastępowane przez niego przesłanie surowych danych trwało 15–26 s. Najwolniejszy fragment zmierzony ze scalaniem w środku trwał 27,8 minuty, czyli około 7 minut mniej niż limit `test-unit` wynoszący 35 minut (dla każdego zdarzenia). Krok scalania ma dwa limity, więc zawieszone scalanie kończy się niepowodzeniem kroku, a fragment nadal zachowuje swoje surowe pliki: polecenie działa pod kontrolą `timeout --kill-after=30s 300` wewnątrz powłoki zadania, a 6-minutowe `timeout-minutes` kroku pozostaje zabezpieczeniem po stronie agenta wykonawczego. Sam limit agenta nie zadziałał, gdy zawiesił się fragment 3 kandydata b156 (zadanie 142010779551, anulowane po upływie limitu zadania 30 minut później). Jego sterta ma 2048 MB na izolację V8: wątek główny i do 4 wątków weryfikacji mieszczą się w 16 GB wykonawcy, podczas gdy przy 8192 MB na każdy potrzebne byłoby 40 GB. Czas wraca w `test-coverage`: nie pobiera już surowych artefaktów (126–259 s; 211 MB plików częściowych zamiast 21,8 GB), nie zwalnia już wcześniej miejsca na dysku wykonawcy (52–147 s; hostowany wykonawca miał przed uruchomieniem tego kroku 87 GB wolnego miejsca) i nie wykonuje już scalania surowych danych, przez które Merge + report + gate zajmowały 711–764 s; `combine` zajęło 26–29 s.

**Jedna zmiana w liczbach.** Scalanie na poziomie fragmentu zgadza się z pełnym scaleniem każdego surowego wejścia pod względem liczby wykonań przy każdym przesunięciu każdej funkcji (w tym uruchomieniu porównano 87 079 funkcji i żadna nie miała innej liczby), a także pod względem instrukcji, wierszy i funkcji, które były identyczne. Nie zgadza się natomiast co do sposobu zagnieżdżania sąsiednich zakresów: biblioteka scalająca łączy na każdym kroku sąsiednie zakresy o tej samej liczbie, więc zagnieżdżenie zależy od kolejności, w której próbki się spotykają, a c8 liczy jedną gałąź na zakres. W tym uruchomieniu scalanie na poziomie fragmentu policzyło o 1360 więcej pokrytych gałęzi i o 1359 więcej gałęzi łącznie: 84,86% zmieniło się w 84,93% (+0,07 punktu). Jest to jednorazowa zmiana metody, a nie szum: zmiana kolejności tych samych wejść pełnego scalania zmieniła liczbę gałęzi najwyżej o 5 na 10 838 w próbie 159 surowych plików. Mechanizm kontroli pokrycia nie zmienia się z tego powodu: `coverage.branches` (wartość bazowa 65,08, kierunek wzrostowy) kończy się niepowodzeniem tylko przy spadku, a `--require-tighten` ma charakter doradczy, gdy `_policy.requireTighten` ma wartość `false` (faza prędkości). Wartość bazowa jest ponownie mierzona przez wydanie, nigdy przez tę zmianę.

**Jak zdecydowano o przełączeniu.** Do czasu przełączenia scalanie na poziomie fragmentu działało w trybie cienia dla żądań ściągnięcia, obok pełnego scalania, a `scripts/ci/compare-v8-coverage-shadow.mjs` porównywał oba wyniki (artefakt `coverage-shadow-compare`, przechowywany przez 14 dni). Jego warunek `acceptable` wymagał również, aby sumy gałęzi mieściły się w zmierzonym szumie kolejności (0,05% wartości referencyjnej), który różnica w zagnieżdżeniu opisana powyżej z definicji przekracza, dlatego kryterium przełączenia stanowi `equivalent`: te same dane wejściowe, skrypty, funkcje i mapy źródeł, ta sama liczba przy każdym przesunięciu oraz identyczne instrukcje, wiersze i funkcje. Pełne scalanie
(`prepare`, które `select-v8-coverage.mjs` nadal obsługuje, gdy nie podano rodzaju) i porównanie pozostają dostępne lokalnie: scalają te same zapieczętowane surowe artefakty na oba sposoby i porównują wyniki.

**Znane ograniczenie.** Plik częściowy nie zawiera informacji o transformacji, więc `combine` nie może odwzorować układu jednego fragmentu źródła na układ innego: z wyprzedzeniem odrzuca pliki częściowe scalone pod różnymi katalogami głównymi checkoutu (`partial-checkout-roots-differ`). Hostowani wykonawcy wykonują checkout pod jedną ścieżką, więc fragmenty uruchamiane tam nigdy się nie różnią. Zmienna repozytorium, która kieruje fragmenty testów żądania ściągnięcia do gniazd własnego wykonawcy (wyłączona od 2026-10-28), uruchamia je pod różnymi ścieżkami: po włączeniu zadanie Coverage każdego takiego żądania ściągnięcia kończy się niepowodzeniem z powodu tej odmowy, dopóki pliki częściowe nie będą zawierać tych informacji (`docs/ops/RUNNER_BOX.md`).

Znany jest jeden przypadek zmieniający liczbę wykonań: próbka na poziomie funkcji (bez szczegółów bloków), która zawiera liczbę. V8 zgłasza funkcje bez szczegółów bloków tylko wtedy, gdy nigdy nie zostały uruchomione, a w 171 tysiącach rzeczywistych próbek funkcji nie pojawiła się żadna z liczbą; scalanie przyrostowe zachowałoby liczbę z pierwszych dwóch takich próbek, więc wynik zależałby od tego, które próbki spotkają się jako pierwsze.

### Zadanie: `quality-extended`

Zadanie mieszane, bez `continue-on-error` na poziomie zadania: krok przekazujący `--ratchet` kończy zadanie niepowodzeniem w przypadku zmierzonego regresu względem `quality-baseline.json`. Tylko `check:circular-deps` i krok instalacji skanera mają charakter doradczy (`continue-on-error: true` na poziomie kroku). Zewnętrzne skanery są instalowane za pomocą `gh release download`; `check:secrets` samodzielnie się pomija (kod wyjścia 0), gdy brakuje gitleaks, natomiast `check:vuln-ratchet`, `check:workflows` i `check:openapi-breaking` kończą się niepowodzeniem w sposób bezpieczny, gdy brakuje ich pomiaru.

| Skrypt                   | Weryfikuje                                                                                                                                                                                                                                                    | Blokowanie                                               |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `check:circular-deps`    | Brak zależności cyklicznych (dpdm)                                                                                                                                                                                                                            | **Doradcze**                                             |
| `check:bundle-size`      | Rozmiar bundla nie przekracza limitu; niemierzalny rozmiar również powoduje niepowodzenie                                                                                                                                                                     | **Blokujące z --ratchet**                                |
| `check:secrets`          | Skanowanie sekretów (gitleaks) — pomija skanowanie, jeśli plik binarny jest nieobecny                                                                                                                                                                         | **Blokujące z --ratchet**                                |
| `check:vuln-ratchet`     | Podatności zależności (osv-scanner) nie ulegają pogorszeniu — `--ratchet` kończy działanie statusem INCOMPLETE (kod wyjścia 2), jeśli nie wykonano pomiaru                                                                                                    | **Blokujące z --ratchet**                                |
| `check:workflows`        | Lintowanie workflow (actionlint + zizmor); brakujące/uszkodzone skanery, nieprawidłowe raporty lub brakująca bazowa wersja ratchet powodują status INCOMPLETE. Prawidłowe wykrycia są zgodne z wybraną polityką strict/advisory/ratchet                       | Wymagane wykonanie; blokowanie ratchet przez zizmor w CI |
| `check:openapi-breaking` | Publiczny kontrakt API względem przypiętych commitów zdarzeń (merge-base PR, poprzedni commit przy pushu, baza merge-group; w przypadku zaplanowanego/ręcznego checkoutu pierwszy rodzic); wymagany pomiar kończy się niepowodzeniem przy zamkniętej polityce | **Blokujące z --ratchet**                                |

### Zadanie: `docs-sync-strict`

Uruchamia się dla zmian w dokumentacji lub kodzie w dopuszczonych PR-ach do `main` lub `release/**`. W przypadku niepowodzenia blokuje scalenie.
Zadanie `docs-gates` w `quality.yml` również uruchamia `check:docs-all` dla tych zmian.

| Skrypt                         | Weryfikuje                                                                                                                                                                                      | Blokowanie                  |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `check:docs-all`               | Metabrama uruchamiająca kolejno 6 poniższych bramek                                                                                                                                             | Tak                         |
| ↳ `check:docs-sync`            | Spójność wersji CHANGELOG i OpenAPI, ścisłe lustra `llm.txt`, gdy PR modyfikuje katalog główny, oraz pełne kontrole luster w trybie wydania                                                     | Tak                         |
| ↳ `check:docs-counts`          | Liczby w tekście (liczba dostawców, liczba migracji itp.). Dwa tryby: `pr` w PR-ach funkcjonalnych, `release` w pozostałych przypadkach — zobacz „Wartości pochodne” poniżej                    | Tak                         |
| ↳ `check:env-doc-sync`         | Każda zmienna środowiskowa w `.env.example` jest opisana w tabeli dokumentacji i odwrotnie                                                                                                      | Tak                         |
| ↳ `check:deprecated-versions`  | Wykrywa wersje jawnie przypisane do OmniRoute (3.6.x i wcześniejsze). Ignoruje daty.                                                                                                            | Tylko z `--strict`          |
| ↳ `check:doc-links`            | Wewnętrzne linki markdown w dokumentacji wskazują rzeczywiste pliki (`[text]`/`(path)`)                                                                                                         | Tak                         |
| ↳ `check:fabricated-docs`      | Trasy, zmienne środowiskowe, polecenia CLI, nazwy hooków i ścieżki plików przywołane w dokumentacji istnieją w bazie kodu. Twarda bramka przez `--strict`; bez flagi niepowodzenie nie blokuje. | Tak (przez `--strict` w CI) |
| `check:cli-i18n`               | Klucze `t()` CLI istnieją w `bin/cli/locales/en.json` (w obu trybach); zgodność pt-BR / zh-CN / zh-TW z `en.json` tylko w trybie wydania                                                        | Tak                         |
| `check:openapi-coverage`       | Specyfikacja OpenAPI obejmuje co najmniej ustalony przez ratchet minimalny poziom rzeczywistych tras                                                                                            | Tak                         |
| `check:openapi-security-tiers` | Adnotacje poziomów bezpieczeństwa w `openapi.yaml` są zgodne z klasyfikacjami `routeGuard.ts`                                                                                                   | **Doradcze**                |
| `check:openapi-routes`         | Każda ścieżka w `openapi.yaml` wskazuje rzeczywisty plik `route.ts` (ochrona przed halucynacjami)                                                                                               | Tak                         |
| `check:docs-symbols`           | Każde odwołanie `/api/...` w `docs/**/*.md` wskazuje rzeczywisty plik `route.ts` (ochrona przed halucynacjami)                                                                                  | Tak                         |
| `i18n translation drift`       | Lustra `docs/i18n/**` względem `.i18n-state.json` — doradcze w PR-ach (lustra są odświeżane przez falę tłumaczeń), ścisłe przy pushu i co noc                                                   | **Doradcze** w PR-ach       |

#### Lustra tłumaczeń są plikami pochodnymi (tryb PR vs tryb wydania)

Fala tłumaczeniowa (`docs/i18n-*` / `chore/i18n-*`, w tym zaplanowany
`i18n-mirror-refresh.yml`) oraz odświeżanie wydania przepisują przetłumaczone mirrory i `.i18n-state.json`.
PR-y funkcjonalne, które zmieniają główny `llm.txt`, zatwierdzają również jego mechaniczne kopie. Bramki mirrorów
ustalają tryb za pośrednictwem `scripts/check/lib/gateMode.mjs` w następującej kolejności: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, a następnie zdarzenie Actions. Uruchomienia lokalne domyślnie używają trybu `release`.

- `check:docs-sync` uruchamia każdą kontrolę w trybie release. Tryb PR sprawdza wersje package.json/OpenAPI,
  nagłówki głównego CHANGELOG-a oraz zastąpioną dokumentację. Gałąź head zadeklarowana jako autor tłumaczeń w `config/quality/derived-paths/*.json` uruchamia obie kontrole mirrorów w trybie ścisłym. PR, który edytuje
  `llm.txt` lub jego kopie, uruchamia ścisłą kontrolę `llm.txt`, a PR, który edytuje przetłumaczone mirrory CHANGELOG-a, uruchamia ścisłą kontrolę CHANGELOG-a. Oba zadania dokumentacyjne używają pierwszego rodzica commit
  merge PR-a w Actions jako podstawy różnic. Gdy PR zmienia główny `llm.txt`, uruchom
  `node scripts/i18n/sync-llm-mirrors.mjs` i zatwierdź jego wynik razem ze zmianą główną. W przypadku pozostałych
  PR-ów kontrola spójności toleruje odziedziczone rozbieżności `llm.txt`, jeśli istnieje każdy mirror,
  zachowuje separator `---` i zawiera albo treść główną, albo treść współdzieloną przez większość mirrorów.
- `check:pr-derived-paths` zezwala na te mechaniczne kopie wraz ze zmianą głównego `llm.txt`, gdy zatwierdzone kopie odpowiadają wynikowi kopiowania z wersji bazowych, w tym ich nagłówkom lokalizacji. Pozostałe tłumaczenia podlegają istniejącym regułom rodzin pochodnych.
- Hak pre-commit uruchamia `check-docs-sync.mjs --mode=pr`, ponieważ zwykłe uruchomienie lokalne domyślnie używa trybu
  release, w którym nieaktualny mirror odziedziczony z bazy zablokowałby każdy kolejny commit
  do czasu uruchomienia fali tłumaczeniowej. Ta sama reguła dotyczy każdej bramki uwzględniającej tryb, uruchamianej przez hak Husky, przy czym hak przekazuje `--mode=pr`, a uruchomienia w trybie release zapewniają ścisły werdykt.
- Testy jednostkowe zawartości mirrorów (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — tryb release sprawdza każdą lokalizację. Tryb PR sprawdza tylko mirrory, które są
  aktualne względem źródła angielskiego zgodnie z `.i18n-state.json` (hash całego pliku albo zarejestrowany hash sekcji sekcji przypiętej przez test) i pomija nieaktualne z podaniem przyczyny. Kontrole pochodzenia
  `target_hash` są uruchamiane dla każdej lokalizacji w obu trybach. Aktualność jest określana dla każdej sekcji `## `,
  jednostka `run-translation.mjs` oblicza hashe; długa sekcja (inwentarz bramek tego pliku stanowi około połowę jego zawartości) oznacza, że każda edycja w niej pozostawia te mirrory nieaktualne, a ich asercje w trybie PR są pomijane do następnej fali. Kotwica, której nie zawiera już źródło angielskie, powoduje przejście do porównania całego pliku.
- `i18n translation drift` — informacyjne w PR-ach, ścisłe przy wypchnięciu, w zadaniach nocnych
  i podczas odcięcia wydania, aby nieaktualny mirror nie trafił do wydania.

`scripts/i18n/sync-llm-mirrors.mjs` (eksportowany również jako `syncLlmMirrors()`, z `--dry-run`)
przepisuje mirrory `llm.txt` w PR-ze, który zmienia ich źródło. Odświeżanie wydania, fala tłumaczeniowa oraz zaplanowany
`i18n-mirror-refresh.yml` również go uruchamiają. Zaplanowane odświeżanie wykrywa odziedziczone rozbieżności za pomocą suchego uruchomienia i synchronizuje kopie przed `check:docs-all`.

Dwanaście plików README SVG w `docs/diagrams/` jest generowanych (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` regeneruje je wszystkie). Każdy ma test jednostkowy porównujący bajty
(`tests/unit/docs/readme-*-svg.test.ts`, zadanie `test-unit`), który kończy się niepowodzeniem, gdy zatwierdzony plik jest nieaktualny w trybie release; w PR-ze `check:generated-artifacts` ocenia SVG edytowany przez PR, a rozbieżność bazy jest pozostawiana odświeżaniu wydania (zob. [Generated files and derived baselines](#generated-files-and-derived-baselines-written-at-release)) — natomiast `check:docs-counts` odczytuje kanoniczne liczby z ich węzłów `<text>` — dlatego krok tworzenia obrysów pozostawia każdy obrysowany ciąg znaków w pliku jako niewidoczny `<text>`. Kontrola kanonicznych liczb SVG odczytuje pliki wymienione w
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, a także `public/images/tier-flow-dark.svg` i `tier-flow-light.svg`;
twierdzenia dotyczące bezpłatności na zawsze, wpisu katalogowego, cyklicznej puli i czynników punktacji również odczytują
`promise-pillars.svg`, `free-tier-budget.svg` i `strategies-grid.svg`. Liczby rysowane przez te
generatory (łączna liczba dostawców, narzędzi MCP, strategii routingu, dostawców bezpłatnych na zawsze, …) pochodzą
ze zrzutu faktów `docs/reference/derived-facts.json` za pośrednictwem `scripts/docs/readmeFacts.mjs`,
a nie z literałów, więc regeneracja diagramu w dowolnej gałęzi odtwarza zatwierdzony plik.
`free-tier-budget.svg` rysuje wiersze z tego samego zrzutu (`code.freeTierBudget`, podsumowanie katalogu
zarejestrowane przez sondę faktów), więc zmiana `FREE_MODEL_BUDGETS` trafia do karty przy następnym odświeżeniu, zamiast powodować czerwony CI.

### Wartości pochodne: tryby bramek `pr` i `release`

PR funkcjonalny nigdy nie zapisuje wartości zależnej od stanu swojej bazy: liczby dostawców, migracji,
narzędzi MCP i strategii, liczb w README SVG ani zrzutu faktów. Jeden krok przelicza wszystkie
te wartości: `npm run release:refresh-derived`, uruchamiany przez wydanie oraz przez nocny
PR odświeżający wartości pochodne. Zatem **między wydaniami baza celowo pozostaje opóźniona względem aktywnego kodu**,
a bramka lub test porównujący drzewo z aktywnym kodem kończyłby się niepowodzeniem przy każdym PR-ze po
dodaniu dostawcy przez równoległy PR. Bramki oceniające wartości pochodne działają więc w jednym z dwóch trybów,
ustalanych przez `scripts/check/lib/gateMode.mjs` (wygrywa pierwsze dopasowanie):

1. `--mode=pr|release` w wierszu poleceń;
2. zmienna środowiskowa `OMNIROUTE_GATE_MODE` (`pr` lub `release`);
3. automatycznie, na podstawie zdarzenia GitHub Actions: `pull_request`, którego gałąź head nie jest `release/v*`, `merge_group` lub wypchnięcie zmian do `omni-queue/**` → `pr`; wszystko inne (push, schedule, dispatch, PR wydania `release/v* → main`, dowolne uruchomienie lokalne) → `release`.

Co powoduje niepowodzenie `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) w każdym trybie:

| Tryb      | Powoduje niepowodzenie                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Wymaga aktualnych danych |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `release` | Każde sprawdzenie, z wymuszeniem ścisłej równości względem danych zebranych z drzewa (zachowanie, które bramka zawsze miała): nieaktualna liczba, wersja, próg pokrycia lub liczba SVG to ŚCISŁA rozbieżność                                                                                                                                                                                                                                                                  | Tak                      |
| `pr`      | Tylko to, co zmieniła dana zmiana, porównane z bazą PR za pomocą tych samych ekstraktorów deklaracji: (1) zarządzana wartość, która nie istniała w bazie dla danego sprawdzenia i pliku („PR zmienił zarządzaną liczbę — przywróć wiersz do tekstu z bazy”); (2) wymagana deklaracja obecna w bazie, której brakuje w head. Niezmienne zawartości niewymagające danych są sprawdzane tak jak w trybie release; sprawdzenia dostępne tylko w release są wyświetlane i pomijane | Nie                      |

Pliki z instrukcjami dla agentów nie zawierają żadnych wyliczonych liczników: `AGENTS.md`, `llm.txt` (oraz jego kopie `docs/i18n/*/llm.txt`), fork `AGENTS.md` dla bs, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` i każdy plik `skills/*/SKILL.md` wskazują źródło (na przykład `ROUTING_STRATEGY_VALUES` w `src/shared/constants/routingStrategies.ts`) oraz `npm run facts`. Niezmiennik „Brak wyliczonych liczników (plik z instrukcjami agenta …)” powoduje niepowodzenie po wykryciu licznika (dostawców, migracji, narzędzi MCP i zakresów, strategii routingu, czynników oceny, pakietów trybów) w obu trybach, dzięki czemu odświeżanie dla release nigdy nie musi przepisywać pliku z instrukcjami.

W trybie `pr` gałęzie autorów mogą edytować zarządzane wartości: `chore/derived-*` (nocny PR odświeżający), `release/v*` oraz fale tłumaczeń `docs/i18n-*` i `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Partie kolejki (`merge_group`, szkice Mergify, `omni-queue/**`) nie są oceniane ponownie: sumują PR-y, które bramka oceniła już pojedynczo.

Kody wyjścia: `0` — brak problemów · `1` — ŚCISŁA rozbieżność (lub miękka rozbieżność z `--strict`) albo naruszenie dotyczące zarządzanej wartości · `2` — infrastruktura — nie udało się zebrać danych z kodu (sonda tsx nie powiodła się lub przekroczyła limit czasu; limit czasu jest określany przez `OMNIROUTE_FACTS_TIMEOUT_MS`, domyślnie 600000 ms) albo w CI nie udało się rozwiązać bazy różnic PR. Kod wyjścia 2 nigdy nie oznacza rozbieżności w dokumentacji: uruchom zadanie ponownie lub napraw środowisko.

Gdzie uruchamiany jest każdy tryb:

| Gdzie                                                                                                                 | Tryb                                                                                                                                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PR funkcji — `ci.yml` job `docs-sync-strict`, krok „Docs accuracy” w `quality.yml`                                    | `pr` (automatyczny); job przekazuje bazę jako `BASE_SHA` i wykonuje checkout z `fetch-depth: 2`                                                                                                                        |
| `merge_group`, kandydaci `omni-queue/**`, pełna lista bramek pociągu scalającego                                      | `pr`                                                                                                                                                                                                                   |
| PR wydania (`release/v* → main`), push, uruchomienia zaplanowane i ręczne                                             | `release`                                                                                                                                                                                                              |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                          | Elementy HARD działają z `OMNIROUTE_GATE_MODE=pr` („czy baza spowodowała problem?”); element DRIFT `derived-refresh` uruchamia `npm run release:refresh-derived -- --check` (widok ścisły, nigdy nie otwiera base-red) |
| Release (`/generate-release`, fazy 0a i 1; powiązanie umiejętności jest osobną zmianą zatwierdzoną przez właściciela) | `npm run release:refresh-derived` zapisuje pliki pochodne; własne kontrole PR wydania uruchamiają się następnie w trybie `release`                                                                                     |
| `nightly-derived-refresh.yml` (codziennie, najwyższa wersja `release/vX.Y.Z`, pomijane podczas zamrożenia wydań)      | `npm run release:refresh-derived -- --profile=nightly`; przy różnicy utrzymuje JEDEN otwarty PR z `chore/derived-refresh`; nigdy nie scala                                                                             |

Powiązane z tym polecenia:

- `npm run facts` wypisuje każdą pochodną wartość jako JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` wypisuje jedną wartość, `--snapshot` odczytuje zatwierdzony migawkowy zapis zamiast
  aktywnego drzewa. Kod wyjścia 2, gdy nie można zebrać faktów.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) przelicza pliki pochodne
  w jednym przebiegu, w następującej kolejności (identyfikatory kroków dla `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (migawka), `docker-pulls`, `numbers`
  (plan przepisania bramki liczników zastosowany do dokumentacji, a następnie przeniesiony do jej
  lustrzanych kopii w `docs/i18n/`), `readme-diagrams`, `skills` (wygenerowany `SKILL.md`),
  `e2e-timings` (pomijany, dopóki drzewo nie będzie zawierać `syncE2eTimings`), `ui-keys` (usuwa klucze
  usunięte z `en.json` oraz, wraz z `--rewritten-since=<ref>` — domyślnie `origin/main` — ponownie
  kolejkuje angielskie wartości przepisane od ostatniego wydania; wartości są tłumaczone w tym samym
  przebiegu przez backend skonfigurowany w środowisku lub w `.env` (`OMNIROUTE_TRANSLATION_*`, odczytywane są
  tylko te klucze), albo przez silnik Google. Bez backendu nigdy nie zapisuje znaczników `__MISSING__`:
  profil wydania kończy się niepowodzeniem, uruchomienie nocne pomija klucze, a
  `--allow-untranslated` zapisuje je celowo), `llm-mirrors` i `verify-generated` (po zapisie
  `check:generated-artifacts` oraz `check:agent-skills-sync` w trybie wydania muszą przejść pomyślnie;
  pomijane w `--check` oraz wtedy, gdy `--only` je wyklucza; niepowodzenie ma kod wyjścia 2). Krok
  `changelog` jest opcjonalny (`--with-changelog`, wyłącznie profil wydania). `--profile=nightly`
  nigdy nie modyfikuje deklaracji wersji. Z `-- --check` nic nie zapisuje i kończy się kodem 1, gdy
  dowolny plik miałby się zmienić lub zarządzana wartość wymaga ręcznej edycji (wypisując oba przypadki);
  kod wyjścia 2 oznacza błąd infrastruktury. `--json` wypisuje wynik jako JSON. Krok `docker-pulls`
  sumuje liczbę pobrań `diegosouzapw/omniroute` i `cheaperinference/omniroute` z Docker Hub i zapisuje
  sformatowaną plakietkę w `docs/badges/docker-pulls.json`. Krok jest pomijany w `--check`, a
  odświeżanie jest kontynuowane z zachowaniem istniejącego pliku plakietki, jeśli żądanie do Docker Hub
  zakończy się niepowodzeniem.
- `docs/reference/derived-facts.json` to migawka faktów użytych przez ostatnie odświeżenie. Zapisuje ją
  wyłącznie proces odświeżania. Generatory SVG README odczytują ten plik, a testy jednostkowe uruchamiane
  w PR porównują z nim zatwierdzoną dokumentację i wygenerowane pliki — nigdy z aktywnym kodem. Jedno
  porównanie z aktywnym kodem w całym zestawie testów to „odświeżenie wydania zamyka cykl” w
  `tests/unit/check-docs-counts-sync.test.ts`: przy aktywnych faktach plan przepisania odświeżenia
  zastosowany w pamięci nie pozostawia żadnego niezgłoszonego ścisłego rozbieżnego stanu, a ponowne
  zaplanowanie niczego nie zmienia.

Aby odtworzyć lokalnie (lokalne uruchomienie domyślnie używa trybu `release`):

```bash
npm run check:docs-counts                                       # release: ścisłe, aktywne fakty
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # według tego oceniany jest PR funkcji
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # co wydanie przepisałoby
```

Bez możliwej do rozwiązania bazy (brak `BASE_SHA`/`BASE_REF`, brak lokalnego `origin/release/v<version>`) lokalne
uruchomienie `pr` wyświetla ostrzeżenie i pomija różnicę zamiast kończyć się niepowodzeniem.

### Job: `i18n-ui-coverage`

| Skrypt                            | Weryfikuje                                                                                                                                                                                                                | Blokowanie               |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `check-ui-keys-coverage` (inline) | Pokrycie kluczy UI i18n wynosi ≥ 65%                                                                                                                                                                                      | Tak (oba tryby)          |
| `check:ui-icu`                    | Każdy komunikat każdego katalogu UI kompiluje się za pomocą `IntlMessageFormat`                                                                                                                                           | Tak (oba tryby)          |
| `check-ui-value-drift` (inline)   | Przepisana angielska **wartość** nie pozostawia nieaktualnego tłumaczenia                                                                                                                                                 | Tak (tylko tryb wydania) |
| `check-new-key-coverage` (inline) | **Nowy** angielski klucz jest przetłumaczony w każdym locale — marker `__MISSING__:` zostaje odrzucony                                                                                                                    | Tak (tylko tryb wydania) |
| `check-key-completeness` (inline) | Każdy katalog UI (oraz, z `--catalog=cli`, każdy katalog CLI) zawiera dokładnie zestaw kluczy z jego `en.json`; w trybie `pr` każdy katalog zmieniony przez PR jest porównywany z samym sobą w punkcie bazowym scalania   | Tak (oba tryby)          |
| `check-translation-ratio`         | Współczynnik rzeczywistych tłumaczeń na locale (identyczne z angielskim / placeholder / brakujące elementy poza listą wyjątków) nie może przekraczać wartości `config/quality/i18n-translation-baseline.json` + marginesu | Tak (tylko tryb wydania) |

Wymaga `fetch-depth: 0` — bramka wykrywająca rozbieżności wartości porównuje `en.json` z punktem bazowym scalania.

**Dwa tryby (od 2026-11-13).** PR funkcji dodaje lub przepisuje klucze w `en.json` (oraz
`bin/cli/locales/en.json`) i nie zmienia żadnego innego locale; `check:pr-derived-paths` (zadanie
`pr-test-policy`, rodzina `config/quality/derived-paths/translation.json`) odrzuca PR funkcji, który
to robi. Pozostałe locale są uzupełniane raz na wydanie przez `release:refresh-derived`, które wywołuje
`syncUiKeys()` w `scripts/i18n/sync-ui-keys.mjs` (dodaje brakujące klucze, usuwa usunięte, oznacza
tłumaczenia przepisanych angielskich wartości jako `rewrittenSinceRef`, tłumaczy), lub przez falę
tłumaczeń. Bramy odczytują tryb z `scripts/check/lib/gateMode.mjs`: w trybie `pr` (PR-y funkcji,
`merge_group`, `omni-queue/**`) bramy trybu wydania wymienione powyżej wypisują `SKIP reason=pr-mode`
i kończą działanie kodem 0; w trybie `release` (PR wydania, wypchnięcia do `main`,
`workflow_dispatch`, uruchomienia lokalne) działają restrykcyjnie jak wcześniej, a w PR wydania
bramy uwzględniające różnice otrzymują `BASE_REF=origin/main`, dzięki czemu oceniają każdy klucz
dodany lub przepisany w tym cyklu. Wynik PR funkcji można lokalnie sprawdzić za pomocą
`--mode=pr`.

PR, który nadal zmienia katalogi locale w trybie `pr` (fala tłumaczeń, odświeżenie wydania,
poprawka dotycząca wyłącznie tłumaczenia), nie jest pomijany: `check-key-completeness` ocenia każdy
zmieniony katalog względem tego samego katalogu w punkcie bazowym scalania
(`scripts/i18n/lib/touched-catalogs.mjs`) i kończy się niepowodzeniem, gdy katalog utracił klucz,
gdy brakuje klucza w `en.json`, gdy rzeczywiste tłumaczenie zmieniło się w marker `__MISSING__:`
lub w tekst angielski, albo gdy wartość nie interpoluje już placeholderów/znaczników angielskiego
ciągu, którego PR nie zmienił. Katalog nowy w PR musi zawierać cały zestaw kluczy z `en.json`.
Obejmuje to, dla katalogów zmienianych przez PR, to, co zobaczyłyby bramy współczynnika tłumaczeń
i zgodności z CLI.

Testy jednostkowe zgodności locale (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) stosują te same tryby za pośrednictwem `tests/_helpers/localeParityMode.ts`: w
trybie `pr` pomijają asercje zgodności kluczy, a zapewnienie zgodności placeholderów kluczy, których
angielski tekst zmienił się od punktu bazowego scalania, pozostawiają odświeżeniu wydania (każdy klucz,
gdy płytki checkout zadania testów jednostkowych nie może go odczytać). Ten helper jest **jedynym**
dozwolonym pominięciem zależnym od trybu:
`check:test-masking` zlicza `.skip(` i `{ skip: true }`, ale nie obliczane
`{ skip: "<reason>" }`, które zwraca, więc `tests/unit/locale-parity-mode.test.ts` blokuje listę
testów, które mogą go używać — dodanie kolejnego jest zmianą na tej liście wymagającą przeglądu.

#### `check-ui-value-drift` — bramka wykrywająca nieaktualne tłumaczenia

Wykrywa jedną regresję i18n, której pozostałe bramy nie są w stanie zauważyć strukturalnie: angielska wartość
zostaje przepisana, a tłumaczenia wyprowadzone z _poprzedniego_ angielskiego tekstu pozostają bez zmian,
więc użytkownicy nieanglojęzyczni nadal czytają sformułowany z przekonaniem, ale obecnie błędny tekst.

Ta funkcja została wdrożona. `oauthModal.googleOAuthWarning` przepisano po wprowadzeniu pomocnika
logowania Antigravity (#5203); **39 z 43 locale** zachowało tekst informujący operatorów, aby „skopiowali
pełny URL i wkleili go poniżej” — przepływ, którego nie można ukończyć dla tego dostawcy. Pozostało to
niezauważone aż do #8463, ponieważ:

- `sync-ui-keys` uzupełnia tylko klucze, których **brakuje**, nigdy tych, które są **nieaktualne**;
- `check-ui-keys-coverage` zlicza _obecność_ kluczy, więc nieaktualne tłumaczenie jest uznawane za objęte pokryciem;
- `check-translation-drift` śledzi lustrzane kopie dokumentacji `docs/i18n/<locale>/**.md` —
  nigdy nie odczytuje `src/i18n/messages/*.json`. Działa w zadaniu `docs-sync-strict`: jako doradcza w PR-ach,
  restrykcyjnie przy wypchnięciu i nocą; fala tłumaczeń odświeża kopie lustrzane, a nie PR funkcji.

**Świadome różnic, a nie oparte na bazowej wersji.** Porównuje `en.json` w punkcie bazowym scalania z
drzewem roboczym; dla każdego klucza, którego angielska wartość uległa zmianie, każda lokalizacja nadal
zawierająca niezmienione tłumaczenie jest nieaktualna. Celowo **zamraża istniejący dług** — różnica
nie może ujawnić, z jakiego starego angielskiego tekstu pochodzi wieloletnie tłumaczenie, dlatego bramka
ocenia tylko to, czego dotyczy bieżąca zmiana. Alternatywa (bazowy hash dla każdego klucza) kosztowałaby
wygenerowany plik o rozmiarze około 600 KB, czyli 3× większy niż największa istniejąca baza, i powodowałaby
zmiany przy każdym PR dotyczącym i18n.

Można spełnić ten warunek na dwa sposoby:

1. zaktualizować tłumaczenia, których dotyczy zmiana, lub
2. ustawić je na `__MISSING__:<new english>` — środowisko uruchomieniowe poda wówczas poprawiony tekst angielski
   (`src/i18n/request.ts::deepMergeFallback`, #7258), a klucz zostanie dodany do kolejki tłumaczeń.

Jeśli zmieniło się **znaczenie** tekstu, preferuj **zmianę nazwy klucza**: nowy klucz nie może odziedziczyć
nieaktualnego tłumaczenia. Taki wzorzec zastosowano w #8463.

```bash
npm run i18n:check-value-drift          # ścisły (uruchamiany przez CI)
npm run i18n:check-value-drift:warn     # tylko raport
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Kończy się kodem 0 z `SKIP reason=base-unresolved`, gdy nie można odczytać katalogu bazowego (płytki
klon bez referencji bazowej), tak samo jak `check-openapi-breaking`. Tylko tryb wydania: PR funkcji
przepisuje angielski tekst i na tym kończy; odświeżenie wydania oznacza pozostawione przez niego tłumaczenia
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, z użyciem tego samego `findStaleTranslations`).

### Zadanie: `i18n`

Pełna macierz walidacji i18n (jedno zadanie na lokalizację). Całe zadanie ma charakter doradczy.

| Skrypt                          | Sprawdza                                | Blokowanie                                                  |
| ------------------------------- | --------------------------------------- | ----------------------------------------------------------- |
| `validate_translation.py quick` | Kompletność tłumaczenia dla lokalizacji | **Doradcze** (`continue-on-error: true` dla całego zadania) |

### Zadanie: `pr-test-policy`

Uruchamiane tylko dla pull requestów.

| Skrypt                 | Sprawdza                                                                                                                                                                      | Blokowanie |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `check:pr-test-policy` | PR-y zmieniające kod produkcyjny w `src/`, `open-sse/`, `electron/` lub `bin/` muszą zawierać testy albo je aktualizować (Hard Rule #8)                                       | Tak        |
| `check:test-masking`   | Zmienione pliki testów nie zmniejszają łącznej liczby asercji ani nie dodają tautologii `assert.ok(true)`                                                                     | Tak        |
| `check:pr-evidence`    | Treść PR zawiera informacje o testach/dowodach VPS dotyczących zmiany (mechanizuje Hard Rule #18 przez wyszukiwanie w treści PR — rozwiązanie podatne na błędy, zob. Backlog) | Tak        |

### Zadanie: `test-vitest`

Uruchamiane po `build`. Niepowodzenie blokuje scalanie.

| Pakiet testów    | Sprawdza                                                               | Blokowanie                                                                                                                                     |
| ---------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | Serwer MCP (110 narzędzi), autoCombo, pamięć podręczna — runner vitest | Tak                                                                                                                                            |
| `test:vitest:ui` | Testy komponentów UI — runner vitest                                   | **Blokujące** — istniejące wcześniej niepowodzenia są jawnie wykluczone w `vitest.config.ts`; nowe niepowodzenia kończą zadanie niepowodzeniem |

### Zadanie: `test-doc-pinned`

Uruchamiane dla pull requestu bez kodu zmieniającego dokumenty lub katalogi komunikatów
(`code != 'true'` i `docs == 'true'` lub `i18n == 'true'`). Niepowodzenie blokuje scalanie
(warunek dopuszczenia `pr-without-code`, który odzwierciedla warunek `if` zadania).

Taki PR pomija zadania jednostkowe, Vitest i integracyjne, ale niektóre testy odczytują dokument lub
katalog jako plik (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Do 2026-11-28 uruchamiano je tylko w partii omni-queue, gdzie PR dokumentacji
psujący jeden z nich oznaczał niepowodzenie całej partii.

| Skrypt                                        | Działanie                                                                                                                                          |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Wyświetla śledzone pliki testów, w których wymieniono zmieniony dokument lub katalog, albo katalog, który go zawiera                               |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Uruchamia tę listę za pomocą poleceń z `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` i `test:vitest:ui`, odczytanych z `package.json` |

Zmienione pliki są odczytywane z commita scalającego pull requestu: pierwszy rodzic w porównaniu ze scaleniem
(`git diff --name-only --no-renames HEAD^1 HEAD`): to, co PR zmienia na bazie punktu bazowego, z uwzględnieniem
obu ścieżek zmiany nazwy. Zadanie nie korzysta z SHA zdarzenia ani niczego nie pobiera i kończy się
niepowodzeniem, jeśli checkout nie jest scaleniem z dwoma rodzicami.

Test wskazuje plik za pomocą literału ścieżki, importu (względnego lub przez aliasy `@/` i
`@omniroute/open-sse/`) albo szablonu z interpolacją, którego statyczna część katalogu jest uwzględniana
(`docs/i18n/${locale}/...` wskazuje `docs/i18n`). Śledzony jest jeden poziom pomocników: moduł niebędący testem
w `tests/` lub `scripts/`, który wskazuje zmieniony plik, przypina każdy test importujący go lub wskazujący
jego ścieżkę. Selekcja opowiada się po stronie uruchamiania testu. Plik, którego nie zbiera żaden pakiet tego
zadania (specyfikacja e2e, test podpakietu), jest wyszczególniany w podsumowaniu zadania i nie jest uruchamiany.

Pusty wybór kończy zadanie przed rozpoczęciem jakiejkolwiek instalacji. Gdy w różnicy znajduje się kod, zadanie pomija: zadania jednostkowe, Vitest i integracyjne uruchamiają każdy test.

Wybór nadal nie potrafi wykryć następujących elementów, dlatego nadal są uruchamiane wyłącznie w ramach partii:

- dokumentu osiągniętego za pośrednictwem co najmniej dwóch modułów pomocniczych (pomocnika pomocnika);
- dokumentu odczytanego przez skrypt uruchamiany przez test bez podania ścieżki do skryptu jako literału lub przez moduł w `src/` albo `open-sse/`, który test importuje.

### Nocne przepływy pracy (zaplanowane, doradcze)

Są uruchamiane zgodnie z harmonogramem cron (oraz przez `workflow_dispatch`), nigdy dla żądań PR. Wszystkie mają charakter doradczy.

| Workflow               | Weryfikuje                                                                                                                                                                     | Blokowanie   |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------ |
| `nightly-property`     | testy właściwości fast-check z losowym ziarnem + dużą liczbą uruchomień                                                                                                        | **Doradcze** |
| `nightly-resilience`   | bramkę wzrostu sterty, wstrzykiwanie awarii chaosu, obciążenie i testy soak w k6                                                                                               | **Doradcze** |
| `nightly-llm-security` | ochronę przed wstrzykiwaniem promptów promptfoo (tryb blokowania) + sondy garak (pomijane bez sekretu dostawcy)                                                                | **Doradcze** |
| `nightly-schemathesis` | fuzzing kontraktu OpenAPI (schemathesis) względem działającego OmniRoute z użyciem `docs/openapi.yaml` — wykrywa naruszenia specyfikacji / nieobsłużone błędy 500 (Faza 8 B.4) | **Doradcze** |
| `nightly-mutation`     | wynik testów mutacyjnych Stryker w szybkiej ścieżce testów jednostkowych — przetrwałe mutanty ujawniają słabe asercje                                                          | **Doradcze** |
| `nightly-compat`       | macierz zgodności silnika Node w obsługiwanych zakresach `engines.node`                                                                                                        | **Doradcze** |

Wartości bazowe wydajności (sterta, TTFB, czas kompilacji) są rejestrowane, a nie używane jako bramka: zobacz [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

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

Listy dozwolonych (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) to** nie** budżetów i nie zostały poruszone. Pass/fail policy gates (secrets, SQL rules, docs/env contract, i18n parity, unit tests) are unchanged — a red test is still a red test.

**Obróbka**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — jednorazowa relaksacja (`scripts/quality/relax-baselines.mjs`); odmawia uruchomienia dwa razy z tą samą notatką.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — measures every numeric gate the way CI does and prints the remaining headroom per gate (`scripts/quality/baseline-headroom.mjs`). The nightly `baseline-headroom` job publishes the table in the workflow run summary and uploads its JSON/Markdown report as `baseline-headroom-<run_id>`, retained for 90 days. Warning and critical rows identify gates within 10% of their cap or already over it. Review these reports as the early warning for budgets being consumed; sprawdź notatki `_rebaseline_*` naruszającej bramy. The job no longer creates or updates a permanent issue; #12149 zachowuje wcześniejszą historię raportów.

**Tryb nowego kodu (Clean-as-You-Code) — od 2026-08-30, tylko szybka ścieżka PR**

On `pull_request` events `quality.yml` passes `--base-ref <PR base SHA>` to `check:file-size`, `check:complexity-ratchets` and `check:dead-code`. For `check:complexity-ratchets` and `check:dead-code` the gate compares HEAD with the merge-base** ograniczone do plików, których dotknął PR** (`scripts/check/newCodeMode.mjs`: the merge-base is materialized in a throwaway `git worktree`, ESLint/knip run there and on HEAD, the per-file counts are diffed):

- **bloking** — PR dodał naruszenia cyclomatic/cognitive lub martwy eksport w plikach, które zmienił (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` w logu);
- **doradczy** — suma globalna w porównaniu z zamrożoną wartością bazową. Dziedziczony dryf nigdy nie szkodzi niewinnemu PR; the drift is re-frozen at release reconciliation and watched by the headroom job.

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

#### `check-key-completeness` — bramka parzystości zestawu kluczy

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, praca `i18n-ui-coverage`). Porównuje zestaw kluczy liści każdego `src/i18n/messages/<locale>.json` z `en.json` i kończy się niepowodzeniem w przypadku każdego nieobecnego lub dodatkowego liścia, niezależnie od tego, kiedy klucz został dodany. Elementy zastępcze `__MISSING__:` liczą się jako obecne (ich zawartość jest sprawą bramki proporcji). Jest to absolutne uzupełnienie dwóch bramek diff-based/percentage : `check-ui-keys-coverage` wymusza 80% podłogi na lokalizację (43 brakujące klucze z 13 000 ~ nadal czytane są w 99,7%), a `check-new-key-coverage` ocenia tylko klucze, które PR dodaje do `en.json`. Partia ustawień regionalnych jest generowana z `en.json` w dniu wycięcia gałęzi i jest tłumaczona przez kilka dni, podczas gdy baza dodaje klucze; partia PR sama nie dodaje żadnego klucza, więc oba rodzeństwo milczało, gdy partia 1 (#13044) zakończyła się brakiem 43 kluczy w dziewięciu lokalizacjach, a partia 2 (#13660) zabrakło 10 kluczy w ośmiu (15.09.2026). Napraw kolor czerwony za pomocą `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; liść `extra` oznacza, że źródło go upuściło. — `sync-ui-keys` go upuściło (`--prune-extra`, ustawienie domyślne). `--warn` raportuje bezbłędnie. `--catalog=cli` przeprowadza to samo porównanie z `bin/cli/locales` (`npm run i18n:check-keys:cli`); oba kroki znajdują się w zadaniu `i18n-ui-coverage`. Absolutna kontrola dotyczy tylko trybu wydania: funkcja PR widzi `SKIP reason=pr-mode` i poprawka jest uruchamiana podczas odświeżenia wydania lub fali tłumaczenia, nigdy w funkcji PR; PR, który zmienia katalogi regionalne, zamiast tego ocenia każdy z nich na podstawie podstawy scalania (patrz „Dwa tryby” w zadaniu `i18n-ui-coverage`).

#### `check-new-key-coverage` — nowa bramka i18n

Rodzeństwo `check-ui-value-drift`. Ten przechwytuje angielską wartość** przepisany** podczas gdy jego tłumaczenia pozostały; ten łapie angielski klucz, który był** w dodatku** podczas gdy niektóre lokalizacje nigdy tego nie otrzymały.

`check-ui-keys-coverage` nie widzi tej klasy: wymusza procentowy poziom minimalny na lokalizację, a jedenaście nieobecnych kluczy z 13 000 ~ pozostawia pokrycie na poziomie 99,9%. Procent na język nie może wyrazić „ta funkcja została dostarczona w stanie nieprzetłumaczonym” — cała funkcja może wylądować w nowym miejscu bez tekstu i nigdy nie przesuwać liczby.

Incydent, który koduje: Faza 3 płótna orkiestracji przetłumaczyła jedenaście klawiszy na 42 lokalizacje, które istniały wówczas. Kilka godzin później partia w języku UE (#13044) przeniosła repozytorium do 51 lokalizacji, a dziewięciu nowych użytkowników (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) nigdy ich nie otrzymało. `deepMergeFallback` zastępuje angielski nieobecnym kluczem, więc tryb awarii był nieprzetłumaczonym UI a nie pustym UI — real i cichym z założenia.

Podobnie jak jego rodzeństwo** świadomy różnic** , porównując język angielski w bazie scalania z działającym drzewem, dzięki czemu istniejące wcześniej luki pozostają zamrożone, a brama nie wymaga migracji do włączenia.

**Znacznik `__MISSING__:<english>` tego nie spełnia (od 2026-09-17).** Kiedyś było to udokumentowane odroczenie — środowisko wykonawcze wraca do poprawnego angielskiego — aż do momentu, gdy osiem funkcji PRs w dniu 16.09.2026 r. dodało 61 kluczy i wbiło znacznik we wszystkie 65 ustawień regionalnych zamiast tłumaczyć: ta bramka akceptowała każdego, nic nie blokowało PRs, a bramka blokująca współczynnik rzeczywistego tłumaczenia następnie zawiodła w wskazówce dotyczącej wydania dla wszystkich (pt-BR 3,2% > 2,5% + 0,5). Znacznik jest teraz oceniany jako brak tłumaczenia. Tryb zwolnienia tylko od 13.11.2026 r.: funkcja PR widzi `SKIP reason=pr-mode`, a po wydaniu PR (`BASE_REF=origin/main`) bramka ocenia każdy klawisz dodany przez cykl. Napraw czerwony błąd w odświeżeniu wydania lub falę tłumaczeń za pomocą `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` lub wszystkie ustawienia regionalne równolegle z `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, nie uruchamia się bez `OMNIROUTE_TRANSLATION_*` env). Klucz, który musi pozostać w języku angielskim (przypięta nazwa product/engine/flag ), należy do `scripts/i18n/untranslatable-keys.json`, nigdy za znacznikiem. `vi` całkowicie banuje znaczniki (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — bramka testowa zaparkowana

Plik na liście `exclude` `vitest.config.ts` jest testem, który się nie uruchamia i wygląda na pokrycie dla każdego, kto czyta drzewo. Za komentarzem `// #8618 — pre-existing failure; remove this exclusion when fixed` zgromadziły się sześćdziesiąt dwa pliki. Problem #8618 został zamknięty 11.08.2026 r., natomiast śledzona przez niego lista wzrosła z 45 do 62 wpisów, a każdy nowy odziedziczył komentarz wskazujący na martwy problem. Kiedy lista została ostatecznie zmierzona plik po pliku (#13204),** 51 z 62 przeszło w stosunku do bieżącego drzewa bez zmiany źródła** .

Bramka wymaga, aby każde wykluczenie, które prowadzi do prawdziwego pliku, (a) nazwało problem ze śledzeniem i (b) pojawiło się w `config/quality/vitest-exclusions.json` ze zmierzonym statusem, więc dodanie jednego jest różnicą, którą można sprawdzić w dedykowanym pliku, a nie kolejną linią w tablicy 60 wpisów. Celowo nie uruchamia ponownie wykluczonych testów —, które kosztują ~ 10 minut i należą do zadania okresowego; zapisy inwentarza, kiedy każdy z nich był ostatnio mierzony.
