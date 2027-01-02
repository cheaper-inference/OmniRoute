# Release Checklist (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Usprawniony przepływ wersji, który wykorzystuje umiejętności Claude Code do automatyzacji.
>
> **Utrzymuj zielone queue/branch pomiędzy wydaniami:** zobacz [RELEASE_GREEN.md](./RELEASE_GREEN.md) (rodzina `/green-prs` + `npm run check:release-green` + `/babysit` + co noc). Uruchamianie tego okresowo —, a zwłaszcza** zanim** ta lista kontrolna — sprawia, że wydanie PR zaczyna się na zielono.

## TL;DR

```bash
# 1. Zwiększ wersję + wygeneruj CHANGELOG (umiejętność)
/version-bump-cc patch    # albo minor/major

# 2. Uruchom lokalnie bramkę jakości
npm run check              # lintowanie + testy
npm run test:coverage      # pełna bramka pokrycia (60/60/60/60)

# 3. Zbuduj i wykonaj testy dymne
npm run build
npm run test:e2e           # opcjonalne, ale zalecane

# 4. Wygeneruj wydanie (umiejętność)
/generate-release-cc

# 5. Wdróż (umiejętność)
/deploy-vps-both-cc        # albo akamai-cc / local-cc

# 6. Zbierz dowody wydania (umiejętność)
/capture-release-evidences-cc
```

## npm Trusted Publishing (domyślnie od wersji 3.8.51) — wystawiane na żądanie, bezpośrednio jako rezerwa

`npm-publish.yml` publikuje za pośrednictwem** npm Zaufane wydawnictwo (OIDC)** domyślnie: zadanie `stage-npm` (hostowane na Githubie) wymienia token id-tokena GitHub na krótkotrwałe dane uwierzytelniające npm dla tego uruchomienia. — nie ma długotrwałego tokena npm w tajemnicach repozytorium, nie ma monitu 2FA, pochodzenie jest dołączone. To jest obejście sankcji npm teraz, gdy tokeny pomijające 2FA są wycofywane; przywraca w pełni automatyczny przepływ, jaki posiadał projekt do wersji 3.8.48, zachowując jednocześnie gwarancję WS1.3 (wyciekły token nie może zostać opublikowany samodzielnie — nie ma tokena).

**Jednorazowa konfiguracja (właściciel):** npmjs.com → pakiet `omniroute` → Ustawienia → _Zaufany wydawca_ → GitHub: właściciel `diegosouzapw`, repo `OmniRoute`, przepływ pracy `npm-publish.yml` (środowisko: brak). Dopóki to nie nastąpi, automatyczny krok kończy się niepowodzeniem w przypadku `ENEEDAUTH`: ponowne wysłanie za pomocą `publish_mode=staged` (poniżej) lub `direct`.

**Wymagane przed każdym tagiem:** wyślij `npm-publish.yml` za pomocą `dry_run=true` przy ostatnim zatwierdzeniu. Buduje, pakuje, ładuje i instaluje archiwum tar w taki sam sposób, w jaki robi to publikowanie, bez publikowania; podsumowanie przebiegu rejestruje SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **Zielony** oznacza, że `publish` i każda część `validate-npm-install` zakończyła się sukcesem, a zadania publikowania zostały pominięte.
- **Czerwony** oznacza brak znacznika: napraw gałąź zwalniającą i przećwicz nową głowę.
- Wykonaj próbę ponownie, gdy dostarczony plik ulegnie zmianie od czasu próby lub jeśli ma więcej niż 24 godziny: `npm install` rozwiązuje zakresy zależności w dniu uruchomienia.
- Znacznik przechodzi do zatwierdzenia `main`. Uruchom `git fetch origin main`. Jeśli `git diff --name-only <rehearsed commit> origin/main` wyświetla plik, który jest dostarczany, przećwicz także `main` (`--ref main`).

### Publikacja etapowa (na życzenie — `publish_mode=staged`)

Przepływ pracy npm-publish nie publikuje już bezpośrednio: uruchamia spakowane archiwum tar (`check:pack-boot`), a następnie uruchamia `npm stage publish` — dokładnymi bajtami zaparkowanymi w rejestrze,** nie do zainstalowania** dopóki właściciel nie wyrazi na to zgody. Ludzka brama 2FA przesunęła się do AFTER, a nie przed nim.

**Przepływ właścicieli po tym, jak przepływ pracy stanie się ekologiczny:**

1. `npm stage list omniroute` — znajdź identyfikator etapu (również wydrukowany w podsumowaniu przepływu pracy).
2. Sprawdź bajty przestawione (zalecane): `npm stage download <id>`, następnie zainstaluj pobrany plik tar w prefiksie temp i uruchom go (`npm run check:pack-boot` automatyzuje ten sam pakiet → install → boot werdykt w CI).
3. `npm stage approve <id>` — monit 2FA IS publikacja. `npm stage reject <id>` odrzuca.
4. Sieć po opublikowaniu: weryfikator po opublikowaniu (WS1.4 planu v3.8.49) instaluje opublikowaną wersję z rejestru publicznego w czystym kontenerze i uruchamia ją.

**Awaryjny powrót:** `workflow_dispatch` z `publish_mode=direct` przywraca starsze, natychmiastowe `npm publish` (użyj tylko wtedy, gdy samo wykonanie inscenizacji działa nieprawidłowo; zapisz dlaczego).

**Jednorazowe hartowanie (właściciel, npmjs.com):** skonfiguruj Zaufanego wydawcę dla `omniroute` w trybie tylko etapowym, tak aby wyciekający, długotrwały token nie mógł `npm publish` bezpośrednio z dowolnego miejsca, w którym — CI może tylko działać; tylko wydania 2FA właściciela.

**Podręcznik z uszkodzonymi artefaktami (bez zmian):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` jako odruch domyślny (minuty, odwracalne); `npm unpublish` tylko w oknie 72h/no-dependents i nigdy jako pierwszy ruch. Docker: nigdy nie przepisuj znacznika wersji. Wycofanie zmian — powoduje przekierowanie `latest` do ostatniego dobrego skrótu.

**Docker Hub `latest` (wymagane przy każdej stabilnej publikacji SemVer ):** przepływ pracy `docker-publish` musi zostać oznaczony** Zarówno** `X.Y.Z` i, gdy `should-promote-latest.sh` się zgadza, jest to najwyższa stabilna SemVer, `:latest` z** to samo podsumowanie** . Po zadaniu: Hub `latest` Digest jest równy nowemu podsumowaniu SemVer i przeniesieniu `last_updated`. Nie zostawiaj `:latest` w starszej kompilacji, podczas gdy informacje o wydaniu mówią o poprawkach, które istnieją tylko w git. Tworzenie przewodników Szybki Start użyj `:latest`; GitOps powinien nadal przypinać `X.Y.Z`. Zobacz [kanały wydania Docker](../guides/DOCKER_GUIDE.md#release-channels) i #10317.

**Repozytorium organizacji Docker Hub (`cheaperinference/omniroute`):** Docker Hub nie może przenosić repozytorium pomiędzy przestrzeniami nazw, więc `diegosouzapw/omniroute` przechowuje swoją historię ściągania i każde wydanie, a zadanie `mirror-org-dockerhub` `docker-publish` kopiuje każdą wydaną wersję (i `:latest` gdy jest promowana) z `ghcr.io/cheaper-inference/omniroute` do repozytorium organizacji. Potrzebuje sekretów `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` ; bez nich zadanie pozostaje zielone z ostrzeżeniem „Docker Hub org Mirror pominięto”, a inne rejestry są publikowane normalnie. Aby później opublikować tam wydaną wersję, uruchom** Akcje → Odbicie lustrzane obrazu Docker do przepływu pracy Docker Hub org → Uruchom** z `version=X.Y.Z` (i `promote_latest` dla najwyższej stabilnej wersji): kopiuje istniejące obrazy, bez przebudowy. Przegląd centrum Docker tego repozytorium jest ustawiany ręcznie: API, który go edytuje, odrzuca tokeny dostępu organizacji. Wklej zawartość `deploy/dockerhub/README.md`, tego samego pliku, który przepływ pracy publikowania wysyła do `diegosouzapw/omniroute`.

Ten sam przepływ pracy kopiuje również każdą wersję do starszego pakietu GHCR `ghcr.io/diegosouzapw/omniroute` do 30.06.2027 r., więc instalacje nadal do niego przypięte są aktualizowane; jego indeks zawiera opis „przeniesiony do `ghcr.io/cheaper-inference/omniroute`”. Potrzebuje sekretu `GHCR_LEGACY_TOKEN` (klasyczny osobisty token dostępu `diegosouzapw` z `write:packages`); bez tego zadanie zostanie pominięte i wyświetli się ostrzeżenie „Pominięto starszą wersję lustrzaną GHCR ”.

### Obraz kandydata do zamrożonego wydania

`docker-publish` pomija wypychanie do gałęzi wydania, gdy przestaje ona być gałęzią domyślną. Przed oznaczeniem uruchom ręcznie** obraz kandydata Docker** z `ref` ustawionym na gałąź zamrożonego wydania lub pełnym zatwierdzeniem SHA. Przepływ pracy tworzy obraz, testuje login i hasła oraz domyślnie przechowuje obraz jako artefakt uruchamiany przez 3 dni bez jego publikowania.

### Obraz DigitalOcean Marketplace

Gdy przepływ pracy dotrze do gałęzi domyślnej, [przepływ pracy obrazu DigitalOcean Marketplace](../../.github/workflows/digitalocean-marketplace.yml) może zakończyć się sukcesem** Opublikuj w Docker Hub** uruchom, aby uzyskać stabilny tag. Zmienna repozytorium `DO_MARKETPLACE_AUTO` domyślnie wysyła ręcznie tylko wtedy, gdy jest nieustawiona lub `off`. Użyj `build` do wykonania migawki i testu dymu HTTPS lub `submit`, aby wysłać również testowaną migawkę do przeglądu. Automatyczne uruchamianie pomija wersje z istniejącą migawką.

Ręcznie wyślij wersję do odbudowania. Domyślne kompilacje `submit=false` i testy dymne; `submit=true` również się zgłasza. Obydwa wyzwalacze wymagają pasujących skrótów dla tagu wydania i `cheaperinference/omniroute:latest`. Zobacz [zestaw obrazów](../../deploy/digitalocean/README.md), aby uzyskać dane uwierzytelniające i zweryfikować wpis.

## Szybka ścieżka poprawek awaryjnych (etykieta `hotfix`)

PR z etykietą `hotfix` pomija rozbudowaną macierz CI (9-częściowe E2E, mechanizm zapadkowy pokrycia,
quality-gate, quality-extended) i zachowuje szybkie mechanizmy kontrolne o wysokiej wartości diagnostycznej: kompilację,
części testów jednostkowych, testy integracyjne, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
oraz test uruchomienia z archiwum tar (`check:pack-boot`). Cel: zielony status w ≤15 min zamiast ~33 min.

**Zasady dostępu — wymagane są wszystkie cztery warunki (wzorowane na awaryjnych ścieżkach Chromium/VS Code/Node):**

1. **Waga problemu**: środowisko produkcyjne nie działa — opublikowany artefakt ulega awarii podczas uruchamiania /
   poprawka bezpieczeństwa / problem dotyczy każdego użytkownika wydania. „Ważne” nie oznacza „niedziałające”.
2. **Uprawnienia**: tylko właściciel repozytorium nadaje etykietę `hotfix`. Etykieta JEST
   zatwierdzeniem — nigdy nie należy nadawać jej samodzielnie w PR kampanii.
3. **Dowody**: opis PR zawiera odnośnik do poprzedniego, w pełni zielonego uruchomienia rozbudowanego zestawu testów (zestawu, który
   pomijane zadania ponownie by zweryfikowały) oraz do testu samej poprawki, który najpierw kończył się niepowodzeniem, a następnie powodzeniem.
4. **Zakres**: wyłącznie cherry-pick — minimalna poprawka, bez refaktoryzacji ani dodatkowych zmian.

Pomijany zakres pokrycia/mechanizmu zapadkowego jest ponownie weryfikowany przez następne pełne uruchomienie na
gałęzi wydania (ciągły zielony status wydania) — ścieżka pomija OCZEKIWANIE, nigdy walidację.
Zmiany obejmujące wyłącznie testy (wszystkie pliki w `tests/`, żadne w `tests/e2e/`) automatycznie pomijają macierz
E2E, bez żadnej etykiety.

## Szczegółowa lista kontrolna

### Wersja przedpremierowa

- [ ] Wszystkie PRs przeznaczone dla tej wersji są scalone z `release/vX.Y.0`
- [ ] Wszystkie otwarte elementy Linear/issue dla tej wersji są zamknięte lub przesunięte do następnego kamienia milowego
- [ ] CI green na gałęzi `release/vX.Y.0`
- [ ] Brak znaczników `TODO(release)` w kodzie: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` obraz podstawowy aktualny (obecnie `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Wersja i dziennik zmian

- [ ] Uruchom `/version-bump-cc <patch|minor|major>` (umiejętność Claude Code )
  - Uderza `package.json`, `electron/package.json`
  - Regeneruje `CHANGELOG.md` z zatwierdzeń git od ostatniego tagu
  - Aktualizuje odznaki README.md
- [ ] Ręcznie przejrzyj CHANGELOG.md i w razie potrzeby wyczyść komunikaty zatwierdzeń
- [ ] Upewnij się, że najnowsza sekcja semver w `CHANGELOG.md` jest równa wersji `package.json`
- [ ] Zachowaj `## [Unreleased]` jako pierwszą sekcję dziennika zmian dla nadchodzących prac
- [ ] Aktualizacja `docs/openapi.yaml` → `info.version` musi być równa wersji `package.json`

### Jakość kodu

- [ ] `npm run lint` — 0 błędów (ostrzeżenia już istnieją)
- [ ] `npm run typecheck:core` — czyste
- [ ] `npm run typecheck:noimplicit:core` — czysty (ścisły)
- [ ] `npm run check:cycles:ratchet` — w zamrożonym suficie `metrics.cycles` (gołe `check:cycles` wychodzi 1 w dowolnym cyklu, #15281)
- [ ] `npm run check:any-budget:t11` — w ramach budżetu
- [ ] `npm run check:route-validation:t06` — czyste
- [ ] `npm run check:node-runtime` — obsługiwany poziom środowiska wykonawczego met (`>=22.22.2 <23`, `>=24.0.0 <27`, per `SUPPORTED_NODE_RANGE` w `src/shared/utils/nodeRuntimeSupport.ts`; wyrównane z `package.json` `engines`)

### Testowanie

- [ ] `npm run test:unit` — przepustka
- [ ] `npm run test:vitest` — pass (serwer MCP, autoCombo, pamięć podręczna)
- [ ] `npm run test:coverage` — brama 60/60/60/60 usatysfakcjonowana (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (jeśli zmiany dotyczą DB / handlerów)
- [ ] `npm run test:combo:matrix` — pass (macierz strategii kombinowanej: w sposób deterministyczny potwierdza decyzje dotyczące wyboru wszystkich 22 strategii routingu publicznego; uruchamiane po dotknięciu routingu kombinowanego, rozwiązania strategii lub logiki awaryjnej)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (bramkowany dym z prawdziwego źródła; pobiera migawkę DB tylko do odczytu z VPS `root@192.168.0.15`; uderza w prawdziwych dostawców, kosztuje kredyty; nigdy nie działa w CI; przeskakuje czysto bez bramy)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 scenariuszy HTTP przeciwko żywemu serwerowi `.15` przez zwykły węzeł ESM; wymaga `ssh root@192.168.0.15`; creates/deletes tylko kombinacje `__live_test__*` ; uderza prawdziwych dostawców; nigdy nie działa w CI)
- [ ] `npm run test:e2e` — pass (zmiany UI )
- [ ] `npm run test:protocols:e2e` — pass (zmiany MCP/A2A )
- [ ] `npm run test:ecosystem` — przepustka

### Haczyki (zatwierdzone przez Husky)

Haki Husky żyją w `.husky/` i działają automatycznie podczas operacji git.

- **wstępne zatwierdzenie:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **przed naciśnięciem:** szybkie bramki deterministyczne — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (aktywacja 2026-06-13). Celowo wyklucza `test:unit` (powolny; objęty zadaniem CI `test-unit` ).
  - Uruchom `npm run test:unit` ręcznie przed wypchnięciem gałęzi wydania.

Jeśli hak zawiedzie: napraw podstawowy problem, nie omijaj `--no-verify`.

### Konwencjonalne zatwierdzenia

Wszystkie zatwierdzenia związane z wydaniem muszą być zgodne z formatem `type(scope): subject`.

**Prawidłowe typy:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Prawidłowe zakresy:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

Najważniejsze zmiany: dodaj stopkę `BREAKING CHANGE:` lub `!` po zakresie (np. `feat(api)!: drop /v0`).

### Dokumentacja

- [ ] `npm run check:docs-sync` przechodzi (automatycznie uruchamiane przed zatwierdzeniem)
- [ ] `npm run check:docs-all` przechodzi. Jego doradczy `check:deprecated-versions` oznacza wersje wyraźnie przypisane do OmniRoute (3.6.x i starsze) i ignoruje daty.
- [ ] `npm run check:env-doc-sync` wychodzi 0 — kod ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env kontrakt jest nienaruszony
- [ ] `npm run check:doc-links` wychodzi 0 — brak zepsutych wewnętrznych odniesień do przecen po restrukturyzacji
- [ ] `docs/architecture/ARCHITECTURE.md` sprawdzone pod kątem storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` sprawdzono pod kątem env var i dryftu operacyjnego
- [ ] Jeśli `.env.example` się zmieniło: `docs/reference/ENVIRONMENT.md` zaktualizowano
- [ ] Jeśli nowa funkcja ma UI: `docs/guides/USER_GUIDE.md` o tym wspomina
- [ ] Jeśli nowa funkcja ma API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` zaktualizowana
- [ ] Jeśli nową funkcją jest moduł: istnieje dedykowane `docs/<MODULE>.md`
- [ ] W przypadku zmiany zmiany: `docs/guides/TROUBLESHOOTING.md` ma notatkę o migracji

### 18n

- [ ] `npm run i18n:check` wychodzi ze stanu tłumaczenia — (`.i18n-state.json`) zsynchronizowanego z dokumentami źródłowymi (brak dryfujących źródeł w trybie ścisłym; zalecenie trybu ostrzegania jest dopuszczalne w przypadku poprawek dokumentów w ostatniej chwili, ale powinno wynosić 0 przed tagowaniem)
- [ ] `npm run i18n:check-ui-coverage` wychodzi z 0 — w każdej lokalizacji UI na poziomie lub powyżej poziomu pokrycia 80%.
- [ ] `npm run i18n:sync-ui:dry` zgłasza 0 brakujących kluczy we wszystkich 66 docelowych lokalizacjach (każde ustawienia regionalne z wyjątkiem źródła `en` )
- [ ] Jeśli dokumenty źródłowe w języku angielskim uległy zmianie, uruchom `npm run i18n:run` (wymaga `OMNIROUTE_TRANSLATION_API_KEY` w `.env`) przed oznaczeniem
- [ ] Wkład w tłumaczenia może zostać przełożony na następne wydanie, jeśli jest niewielki (utwór w CHANGELOG)

### Migracje baz danych

- [ ] Jeśli `src/lib/db/migrations/` ma nowe pliki:
  - [ ] Każda migracja jest idempotentna (`CREATE TABLE IF NOT EXISTS` itp.)
  - [ ] Migracje opakowane w transakcje
  - [ ] Numerowane poprawnie (bez przerw w kolejności)
- [ ] Przetestuj na świeżej instalacji: usuń `~/.omniroute/omniroute.db` i uruchom `npm run dev`
- [ ] Przetestuj istniejącą instalację: wykonaj kopię zapasową DB, uruchom migrację, sprawdź schemat
- [ ] pliki WAL (`-wal`, `-shm`) są obsługiwane poprawnie, jeśli migracja powoduje przepisanie tabel

### Katalog dostawców (zatwierdzony przez ZOD)

- [ ] `src/shared/constants/providers.ts` schemat Zod ważny w czasie ładowania
  - [ ] Wszyscy dostawcy mają wymagane pola (`id`, `label`, `kind` itp.)
  - [ ] `freeNote` udostępniona nowym bezpłatnym dostawcom
  - [ ] Dostawcy OAuth zarejestrowali `oauthConfig` w `src/lib/oauth/constants/oauth.ts`
- [ ] Jeśli dodano nowego dostawcę: odpowiedni executor w `open-sse/executors/`
- [ ] Jeśli format inny niż OpenAI: tłumacz w `open-sse/translator/`
- [ ] Modelki zarejestrowane w `open-sse/config/providerRegistry.ts`
- [ ] Testy jednostkowe w `tests/unit/` obejmują klasyfikację i routing dostawców

### Pulpit (Electron)

Jeśli `electron/` uległo zmianie:

- [ ] `npm run electron:smoke:packaged` przechodzi
- [ ] Kompilacje testowane dla co najmniej jednego z `:win`, `:mac`, `:linux`
- [ ] Certyfikaty podpisywania kodu nie wygasły (w przypadku podpisywania)
- [ ] Wersja `electron/package.json` odpowiada rootowi `package.json`
- [ ] Wskaźnik kanału automatycznej aktualizacji zaktualizowany w przypadku wydania do `stable`

### Zbuduj układ

Repozytorium wykorzystuje trzy różne katalogi wyjściowe — nigdy nie mieszaj:

| Informator | Zamiar                                                                  | Śledzone?        |
| ---------- | ----------------------------------------------------------------------- | ---------------- |
| `src/`     | Źródło aplikacji (TypeScript / TSX)                                     | Tak              |
| `.build/`  | Zbuduj produkty pośrednie — `next build` wyjście (`distDir`)            | Nie (gitignored) |
| `dist/`    | Możliwość wysyłki pakietu npm — zmontowanego przez `assembleStandalone` | Nie (gitignored) |

> **Uwaga operatora:** zdalny katalog obrazu VPS pozostaje `/usr/lib/node_modules/omniroute/app/`. Tylko** w repozytorium** Przeniesiono dane wyjściowe kompilacji (`app/` → `dist/`). Wdrożenie umiejętności rsync zawartość `dist/` do zdalnego katalogu `app/` — nie wymaga zmian ścieżki VPS.

**Przepływ pojedynczej kompilacji:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Wykonaj NOT uruchom `npm run build` a następnie oddzielny `npm run build:cli`, aby wdrożyć — użyj `npm run build:release`, który wykonuje czystą przebudowę + wartownika w jednym poleceniu.

### Walidacja artefaktów

- [ ] `npm run build:release` się powiedzie i `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — no `app.__qa_backup`, `scripts/scratch`, `package-lock.json` lub inne lokalne pozostałości
- [ ] `dist/server.js` istnieje po kompilacji
- [ ] Opcjonalne lokalne dymienie środowiska uruchomieniowego: `npm run dev:candidate -- validate` po tym, `npm run dev:candidate -- build` uruchamia spakowane archiwum tar na izolowanym `DATA_DIR` i sprawdza `/api/health` + `/v1/models` (patrz [Wkład Złota Ścieżka](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Tagowanie i zwalnianie

- [ ] Przed połączeniem wydania PR: każda noga** Walidacja instalacji Docker** udało się na głowie. Zamknięcie PR anuluje przebiegi, które nadal znajdują się w kolejce lub są w toku
- [ ] Przed tagiem: próba `npm-publish.yml` (`dry_run=true`) jest zielona dla zatwierdzenia tagu ( [szczegóły](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] W wydaniu PR zadania `Lint`, `Build` i `Unit Tests` zakończyły się jako `success`. `Gate / CI` również przechodzi, gdy zostały pominięte
- [ ] Po połączeniu uruchom `git fetch origin main` i porównaj pliki: `git diff --name-only <release PR head> origin/main`. Brak danych wyjściowych oznacza, że `main` ma te same pliki co PR. Przed tagiem poczekaj na uruchomienie każdego zadania `main`, ponieważ niektóre działają tylko tam, jak na przykład `Ecosystem E2E` i `Electron Package Smoke`. Wyjątkami są `Unit Tests`, które zostało już przekazane PR, oraz zadania, które ich potrzebują: `Coverage`, `SonarQube`, `Gate / CI` i `CI Dashboard`. Przeczytaj je po zakończeniu biegu. Czerwone zadanie zatrzymuje znacznik, dopóki ktoś go nie przeczyta. Każde wyjście oznacza oczekiwanie na cały przebieg. Tak czy inaczej, próba npm i powyższe instalacje Docker pozostają wymagane
- [ ] Uruchom `/generate-release-cc` (umiejętność Claude Code ):
  - Tworzy tag `vX.Y.Z`
  - Popycha znacznik i gałąź
  - Otwiera wydanie GitHub z treścią dziennika zmian
  - Dołącza instalatory Electron (jeśli są wbudowane)

Statystyki wydań pochodzą z `CHANGELOG.md` tagu, więc sprawdź ich sumę przed tagowaniem. Organ powołany przed ostatnim uzgodnieniem może mieć inne założenia. Renderuj oba pliki razem** po tagowaniu** i zatrzymaj, jeśli renderowanie nie powiedzie się. Pełna księga może przekroczyć limit treści GitHub wynoszący 125 000 znaków, dlatego trafia do załącznika, a treść zachowuje wyselekcjonowaną wersję roboczą z otagowanymi statystykami.

- [ ] Lub ręcznie:

  ```bash
  tag=vX.Y.Z
  git tag -a "$tag" -m "Release $tag"
  git push origin "$tag"
  release_files="$(mktemp -d)"
  draft_body=path/to/release-draft.md
  node scripts/release/render-release-notes.mjs "$tag" "$release_files" "$draft_body" &&
    gh release create "$tag" "$release_files/CHANGELOG-$tag.md" \
      --verify-tag --notes-file "$release_files/release-body.md"
  ```

Trzecim argumentem jest wyselekcjonowana wersja robocza Markdown: notatki o aktualizacjach, najważniejsze informacje i napisy końcowe. Bez tego treść posiada jedynie otagowane statystyki i wskaźnik do załącznika.

Użyj nowego katalogu wyjściowego. Wersja robocza musi zawierać jedną sekcję `Release by the numbers` z obydwoma wierszami autorów. Jeśli występuje sąsiadująca z nią etykieta `Entries by type`, po niej musi następować tabela. Moduł renderujący zastępuje wygenerowane tabele wersją ze znacznikami i zachowuje otaczające je podświetlenia; nigdy nie czyta dziennika zmian drzewa roboczego ani nie oblicza ponownie sumy autorów. Sprawdź wyrenderowaną treść i zasób przed opublikowaniem lub aktualizacją wydania GitHub. Nie publikuj wcześniejszej wersji roboczej.

### Wdrożyć

Wdróż umiejętności, używając lekkiego przepływu rsync — no `npm pack`, no `npm i -g`:

- [ ] Użyj umiejętności wdrażania odpowiadającej celowi:
  - `/deploy-vps-local-cc` — lokalny VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — oba
- [ ] Przed wdrożeniem potwierdź `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Kompilacja musi działać tam, gdzie `node_modules` jest prawdziwa (główna kasa lub `npm ci`'d worktree — NOT drzewo robocze z dowiązaniem symbolicznym)
- [ ] Wdrożona instancja testu dymu:
  - Otwórz `/dashboard/health` → sprawdź ciąg znaków wersji zgodny z wersją
  - Uruchom żądanie `/v1/chat/completions` wobec znanego dostawcy
  - Sprawdź, `/api/monitoring/health` zwraca wyłączniki automatyczne `CLOSED`
  - Potwierdź odpowiedź transportów MCP (`/mcp` HTTP, `/mcp-sse` SSE)

### Po wydaniu

- [ ] Przed otwarciem PR, które przenosi `main` z powrotem do gałęzi następnego wydania, uruchom regułę katalogu, z którą będzie musiał się zmierzyć PR. Uruchom go na własnej gałęzi PR(w gałęzi release wypisuje `SKIP`), z `BASE_SHA` ustawionym na końcu gałęzi release: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, a następnie ponownie z `--catalog=cli`. Otwórz PR gotowy do recenzji, a nie jako wersja robocza
- [ ] Uruchom `/capture-release-evidences-cc` (umiejętność Claude Code )
  - Przechwytuje WebP screenshots/recordings nowych funkcji
  - Załączany do informacji o wersji/poście na blogu
- [ ] Zaktualizuj dyskusje GitHub / Discord z ogłoszeniem o wydaniu
- [ ] Otwórz kamień milowy dla następnej wersji
- [ ] Jeśli jest to krytyczne: przypnij dyskusję lub opublikuj post w `news.json`, aby wyświetlić baner w aplikacji

### Radarowa bramka do publicznego uruchamiania

Ogłoszenie Radaru zostało celowo przesłane za pomocą `active: false`. Aktywacja jest osobną zmianą po udokumentowaniu każdego poniższego elementu:

- [ ] Wszystkie ułożone w stos Radar PRs są łączone, a końcówka zwalniająca CI jest zielona
- [ ] Wdróż i potwierdź, że ekrany radaru są domyślnie widoczne, a synchronizacja kanałów pozostaje bezczynna do czasu wyrażenia zgody
- [ ] Zapal `GET /planos`, `/termos`, `/privacidade` i `/reembolso` na nazwanym hoście Radar
- [ ] Operator nagrań identity/contact/address i zatwierdzona przez właściciela opinia prawna w usłudze prywatnej
- [ ] Ćwicz Stripe Checkout i podpisany webhook tylko w trybie testowym
- [ ] Wykonaj jedną zaszyfrowaną dostawę e-maili transakcyjnych za pomocą zatwierdzonego sender/domain
- [ ] Udowodnij, że przywracanie kopii zapasowych i jeden nadzorowany przebieg badań przy ograniczonym budżecie
- [ ] Zatwierdź zasady przeglądu BRL/PIX przed przyjęciem dowodów darowizny
- [ ] Włącz publiczną kasę dopiero po poprzednich bramkach, następnie aktywuj nową `news.json` ID
- [ ] Sprawdź, czy baner główny korzysta ze zlokalizowanej kopii, a nowy ID pojawia się ponownie po odrzuceniu starszego ID

## Testy dymne usług wbudowanych (v3.8.4+)

Przed wydaniem dowolnej wersji zawierającej zmiany w usługach wbudowanych sprawdź:

### Uruchamianie ze świeżą bazą danych (wykrywa kolizje migracji — dodano po poprawce v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — odczekaj 10 s na uruchomienie
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` zwraca `"9router"` (NIE 404 ani 500). Potwierdza zastosowanie migracji `071_services.sql` i dodanie rekordu.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` zwraca 3 wiersze.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` zwraca 2 wiersze (potwierdza zastosowanie migracji `070_webhooks_kind_metadata.sql`).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` przechodzi pomyślnie — zabezpiecza przed przyszłymi kolizjami.

### 9Router

- [ ] `POST /api/services/9router/install` zwraca 200 z `installedVersion` w czasie poniżej 2 min
- [ ] `POST /api/services/9router/start` zwraca 200 i `state: "running"` w czasie poniżej 30 s
- [ ] `GET /api/services/9router/status` zgłasza `health: "healthy"`
- [ ] `POST /v1/chat/completions` z `"model": "9router/auto/..."` zwraca 200 (kompleksowy test routingu przez 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` renderuje natywny interfejs 9Router wewnątrz proxy (bez bezpośredniego iframe `127.0.0.1:port`)
- [ ] `POST /api/services/9router/rotate-key` zwraca `{ keyRotated: true }`, a usługa uruchamia się ponownie bez błędów
- [ ] `POST /api/services/9router/stop` zwraca 200 i `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` zwraca strumień SSE ze zdarzeniem `snapshot` zawierającym ostatnie wiersze
- [ ] Instalacja w środowisku bez `npm` w PATH zwraca 500 z przyjaznym komunikatem o błędzie (bez śladu stosu)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` zwraca 200 w czasie poniżej 2 min
- [ ] `POST /api/services/cliproxy/start` zwraca 200 i `state: "running"` w czasie poniżej 30 s
- [ ] `GET /api/services/cliproxy/status` zgłasza `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` zwraca 200 i `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` zwraca strumień SSE

### Regresja zabezpieczeń

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` zwraca `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` zwraca `403 LOCAL_ONLY`
- [ ] Odpowiedzi z błędami z `/api/services/*` nie zawierają `err.stack` ani bezwzględnych ścieżek plików

## Sprawdzanie + w wersji 3.8.0

Przed wysyłką jakiejkolwiek wersji v3.8.x sprawdź następujące dodatkowe elementy:

- [ ] `omniroute --tray` uruchamia się na macOS (systray2 zainstalowany w `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` uruchamia się na Linux (wymaga DISPLAY; wdzięczny błąd, jeśli nie jest ustawiony)
- [ ] buty `omniroute --tray` na Windows (PowerShell NotifyIcon, bez dodatkowych plików binarnych)
- [ ] `omniroute config tray enable` tworzy wpis autostartu; wyłączenie powoduje jego usunięcie
- [ ] `npm install -g omniroute@<this-version>` działa po instalacji bez fatalnego wyjścia
- [ ] Ścieżka aktualizacji zachowuje opcjonalne deps: `omniroute update --apply` i automatyczny aktualizator uruchamia `npm install -g … --include=optional` więc `optionalDependencies` (better-sqlite3, keytar i stos llmlingua SLM : `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) przetrwają aktualizację. Poziom ultra `modelPath` SLM wymaga również modelu tinybert, automatycznie pobieranego do `${DATA_DIR}/models/llmlingua` przy pierwszym użyciu. Postinstall (`scripts/build/colocateOptionals.mjs`) następnie umieszcza opcjonalne zamknięcie SLM w `dist/node_modules`, więc pracownik rozwiązuje instancję SINGLE `@huggingface/transformers` ^4.3.2 — samodzielne śledzenie pakietuje tylko transformatory, a nie dynamicznie importowane opcje, więc bez tego pracownik ładowałby llmlingua-2 przeciwko transformatorom root, a warstwa SLM po cichu przestałaby się otwierać.
- [ ] `omniroute status` działa bez `.env` (ścieżka tokena CLI, tylko pętla zwrotna)
- [ ] `curl http://localhost:20128/api/shutdown` zwraca 401 (trasa zawsze chroniona)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` zwraca 401 (ochrona pętli zwrotnej)
- [ ] Środowisko wykonawcze SQLite przy pierwszym uruchomieniu zamienia się w `bundled` (w pakiecie plik binarny ważny dla platformy)
- [ ] Po usunięciu `node_modules/better-sqlite3` środowisko wykonawcze SQLite wraca do `runtime`
- [ ] Inteligentny filtr MCP kompresuje rzeczywiste wyjście `playwright-mcp browser_snapshot` (redukcja ≥ 50%)
- [ ] Wszystkie 10 plików `skills/omniroute*/SKILL.md` można pobrać publicznie poprzez surowy GitHub URL
- [ ] Kreator wprowadzenia pokazuje etap przewodnika po poziomie „Jak to działa” po nowej konfiguracji
- [ ] Widget zasięgu poziomu panelu głównego pokazuje liczbę configured/active

---

## 3.9.0 cięcie LTS (przećwiczone w 3.8.58)

Po v3.8.59 następną wersją jest 3.9.0, a jej końcówką stają się dwie długowieczne gałęzie: `stable/v3` (linia LTS v3, npm `latest`) i `develop` (v4, podniesiona do 4.0.0, npm `nightly`). Model branch/channel, port przesyłania i etykiety znajdują się w [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; plan jest w [ROADMAP](../../ROADMAP.md) (faza 3). Cięcie przebiega raz; 3.8.58 ćwiczy wszystko na widelcu, a 3.8.59 kończy się [listą kontrolną GO/NO-GO](./LTS_GO_NO_GO.md).

### Praca próbna (tylko do odczytu, bezpieczna w każdej chwili)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` nic nie wykonuje: czyta git i `gh` i wypisuje całą sekwencję warunków wstępnych — (źródło rozwiązane, repozytorium źródłowe ma pełną historię — płytki klon nie może wypchnąć `stable/v3`, strona odbierająca odrzuca pakiet u pierwszego przeszczepionego rodzica, więc wycięto z pełnego klonu lub `git fetch --unshallow origin` pierwszy — istnieje poprzedni tag, `package.json` jest wersją docelową, problem `release-freeze` jest otwarty, nie ma otwartego problemu `Release branch not green` w istniejącej wersji gałąź — gałąź, która nie istnieje, raporty `?` nieznane, nigdy zielona — omni-queue ląduje na wydaniu PRs (G11: `config/merge-queue/config.json` valid, jego `bases` zarządza gałęzią wydania, `mode` `live`, jego etykieta istnieje), zestaw reguł `release/*` nadal blokuje usuwanie i wymuszanie wypychania, a `stable/v3` i `develop` jeszcze nie istnieją), dwa kroki rozgałęzienia, które wyzwalają uśpiony przepływ pracy i warunki `if:` stają się prawdziwe (i które pozostają bramkowane przez zmienną repozytorium lub przypięte do repozytorium kanonicznego), oczekiwane znaczniki dist (`latest` → 3.9.0, `next` i `nightly` puste) i wycofanie. Wyjdź `0` = `RESULT: READY`, `1` = warunek wstępny blokowania nie powiódł się (`✗`), `2` = błąd użycia. `--advisory <id,...>` zmienia kontrolę na ostrzeżenie (`!`) bez ukrywania tego.

Przeprowadź próbę próbną prawdziwego cięcia, gdy zamrożenie wersji 3.9.0 jest nadal otwarte. — gałęzie zostaną utworzone po znaczniku i zanim faza 12c zniesie zamrożenie.

### 3.8.58 próba (tylko widelec)

```bash
# 1. Dry-run on the current tip with rehearsal parameters
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. Execute against a FORK remote (origin, or any remote whose URL is the canonical
#    repository, is refused; every step asks for confirmation on the terminal)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. Exercise the dormant workflows in the fork (workflow_dispatch where the dry-run
#    reports a canonical-repository pin), then roll back
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

Zatwierdzenie podbicia programistycznego jest zbudowane za pomocą git hydraulice (nie jest zmieniane żadne działające drzewo) i uderza w te same pięć plików, co zatwierdzenie z otwarciem cyklu: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` i `docs/openapi.yaml`. Sekcja `[4.0.0]` CHANGELOG i jej lustra i18n są otwierane na `develop` później, przed pierwszym PR. Skrypt nigdy się nie zmienia npm dist-tags — ćwicz te na pakiecie Scratch.

### Artefakt podglądu PR (kompiluj raz, promuj te same bajty)

`.github/workflows/preview-artifact.yml` buduje jedno produkcyjne archiwum tar z głowicy PR i sprawdza poprawność tej dokładnej kompilacji (plasterek #8084 (a)). Tylko PRs w tym samym repozytorium; nic nie jest publikowane.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Uruchomienie wykonuje `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, pakuje archiwum tar, uruchamia `npm run check:pack-boot` (fałszywe sekrety, katalog danych efemerycznych), przepakowuje i kończy się niepowodzeniem, chyba że skrót jest identyczny, następnie rejestruje `artifact-identity.json` (head SHA, base SHA, hash pliku blokady, platforma, arch, węzeł ABI, pakieter, zasady kompilacji — `scripts/release/artifact-identity.mjs`) i potwierdza plik tar w formacie osobna praca. Promowanie podglądu oznacza instalację tego archiwum tar: nigdy nie kompiluj ze źródła.

### Cięcie (3.9.0, po GO)

1. GO zapisane w [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` drukuje `RESULT: READY`.
3. Utwórz gałęzie na `origin` ręcznie za pomocą poleceń, które drukuje na sucho — którego skrypt nie chce przekazać do `origin`. Aby ponownie użyć sprawdzonego zatwierdzenia programistycznego, najpierw przeprowadź próbę `--execute` na końcówce 3.9.0 na swoim forku; wypisuje oba SHAs i można wypchnąć te same zatwierdzenia:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Chroń `stable/v3` i `develop` (kolejka scalania zestawów reguł + ), zanim wyląduje pierwszy PR.
5. Uśpione przepływy pracy włączają się w zależności od istnienia gałęzi: `forward-port.yml` (push to `stable/v3`), `validate-stable-pr.yml` (PRs to `stable/v3`) i `nightly-v4-build.yml` (kompiluje `develop`). Przed uruchomieniem ustaw sekret repozytorium `secrets.FORWARD_PORT_TOKEN` (aby CI działało na porcie forwardowym PRs); publikowanie nocne pozostaje wyłączone, dopóki właściciel nie ustawi zmiennej repozytorium `vars.NIGHTLY_PUBLISH` na `true`, a npm Trusted Publishing nie zaakceptuje `nightly-v4-build.yml`. Rozdzielczość kanału to `scripts/release/dist-tag.mjs`, tego samego resolwera, którego używa `npm-publish.yml`.
6. Sprawdź kanały: `npm view omniroute dist-tags --json` pokazuje `latest` = 3.9.0 i brak `next` / `nightly` do czasu opublikowania wersji 4.
7. Wycofaj, jeśli to konieczne: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` i `npm dist-tag add omniroute@3.8.59 latest`.

---

## Wycofanie wydania

Jeśli wydanie zawiera krytyczny problem:

1. `gh release edit vX.Y.Z --prerelease` (oznacza wydanie jako niebędące najnowszym)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (tylko jeśli użytkownicy jeszcze go nie wdrożyli)
3. Lub: poprawka krytyczna na `release/vX.Y.0` → wydanie poprawkowe `vX.Y.(Z+1)`
4. Natychmiast poinformuj o tym w GitHub Discussions i na Discordzie

## Bezwzględne zasady

- Nigdy nie zatwierdzaj zmian bezpośrednio w `main`
- Nigdy nie używaj `git push --force` dla gałęzi `main` ani `release/*`
- Nigdy nie pomijaj hooków Husky (`--no-verify`)
- Nigdy nie zatwierdzaj sekretów, danych uwierzytelniających ani plików `.env`
- Pokrycie testami musi pozostać na poziomie ≥60/60/60/60 (instrukcje/wiersze/funkcje/gałęzie)
- Zawsze dodawaj lub aktualizuj testy podczas zmiany kodu produkcyjnego w `src/`, `open-sse/`, `electron/` lub `bin/`

## Automatyczne sprawdzanie synchronizacji

Przed otwarciem PR uruchom lokalnie mechanizm sprawdzający synchronizację dokumentacji:

```bash
npm run check:docs-sync
```

CI również uruchamia tę kontrolę w `.github/workflows/ci.yml` (zadanie lintowania).
