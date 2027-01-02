# Security Policy (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../SECURITY.md) · 🇪🇹 [am](../am/SECURITY.md) · 🇸🇦 [ar](../ar/SECURITY.md) · 🇦🇿 [az](../az/SECURITY.md) · 🇧🇬 [bg](../bg/SECURITY.md) · 🇧🇩 [bn](../bn/SECURITY.md) · 🇧🇦 [bs](../bs/SECURITY.md) · 🇨🇿 [cs](../cs/SECURITY.md) · 🇩🇰 [da](../da/SECURITY.md) · 🇩🇪 [de](../de/SECURITY.md) · 🇬🇷 [el](../el/SECURITY.md) · 🇪🇸 [es](../es/SECURITY.md) · 🇪🇪 [et](../et/SECURITY.md) · 🇮🇷 [fa](../fa/SECURITY.md) · 🇫🇮 [fi](../fi/SECURITY.md) · 🇫🇷 [fr](../fr/SECURITY.md) · 🇮🇪 [ga](../ga/SECURITY.md) · 🇮🇳 [gu](../gu/SECURITY.md) · 🇳🇬 [ha](../ha/SECURITY.md) · 🇮🇱 [he](../he/SECURITY.md) · 🇮🇳 [hi](../hi/SECURITY.md) · 🇭🇷 [hr](../hr/SECURITY.md) · 🇭🇺 [hu](../hu/SECURITY.md) · 🇦🇲 [hy](../hy/SECURITY.md) · 🇮🇩 [id](../id/SECURITY.md) · 🇳🇬 [ig](../ig/SECURITY.md) · 🇮🇹 [it](../it/SECURITY.md) · 🇯🇵 [ja](../ja/SECURITY.md) · 🇬🇪 [ka](../ka/SECURITY.md) · 🇰🇭 [km](../km/SECURITY.md) · 🇮🇳 [kn](../kn/SECURITY.md) · 🇰🇷 [ko](../ko/SECURITY.md) · 🇱🇹 [lt](../lt/SECURITY.md) · 🇱🇻 [lv](../lv/SECURITY.md) · 🇮🇳 [ml](../ml/SECURITY.md) · 🇮🇳 [mr](../mr/SECURITY.md) · 🇲🇾 [ms](../ms/SECURITY.md) · 🇲🇹 [mt](../mt/SECURITY.md) · 🇲🇲 [my](../my/SECURITY.md) · 🇳🇵 [ne](../ne/SECURITY.md) · 🇳🇱 [nl](../nl/SECURITY.md) · 🇳🇴 [no](../no/SECURITY.md) · 🇮🇳 [or](../or/SECURITY.md) · 🇮🇳 [pa](../pa/SECURITY.md) · 🇵🇭 [phi](../phi/SECURITY.md) · 🇵🇹 [pt](../pt/SECURITY.md) · 🇧🇷 [pt-BR](../pt-BR/SECURITY.md) · 🇷🇴 [ro](../ro/SECURITY.md) · 🇷🇺 [ru](../ru/SECURITY.md) · 🇱🇰 [si](../si/SECURITY.md) · 🇸🇰 [sk](../sk/SECURITY.md) · 🇸🇮 [sl](../sl/SECURITY.md) · 🇷🇸 [sr](../sr/SECURITY.md) · 🇸🇪 [sv](../sv/SECURITY.md) · 🇰🇪 [sw](../sw/SECURITY.md) · 🇮🇳 [ta](../ta/SECURITY.md) · 🇮🇳 [te](../te/SECURITY.md) · 🇹🇭 [th](../th/SECURITY.md) · 🇹🇷 [tr](../tr/SECURITY.md) · 🇺🇦 [uk-UA](../uk-UA/SECURITY.md) · 🇵🇰 [ur](../ur/SECURITY.md) · 🇺🇿 [uz](../uz/SECURITY.md) · 🇻🇳 [vi](../vi/SECURITY.md) · 🇳🇬 [yo](../yo/SECURITY.md) · 🇨🇳 [zh-CN](../zh-CN/SECURITY.md) · 🇹🇼 [zh-TW](../zh-TW/SECURITY.md)

---

## Zgłaszanie luk w zabezpieczeniach

Jeśli odkryjesz lukę w zabezpieczeniach OmniRoute, zgłoś ją w sposób odpowiedzialny:

1. **DO NOT** otwórz publiczny problem GitHub
2. Skorzystaj [z porad bezpieczeństwa GitHub](https://github.com/cheaper-inference/OmniRoute/security/advisories/new)
3. Uwzględnij: opis, etapy reprodukcji i potencjalny wpływ

## Harmonogram reakcji

| Etap                     | Docelowy czas                |
| ------------------------ | ---------------------------- |
| Potwierdzenie otrzymania | 48 godzin                    |
| Klasyfikacja i ocena     | 5 dni roboczych              |
| Wydanie poprawki         | 14 dni roboczych (krytyczne) |

## Obsługiwane wersje

| Wersja  | Stan wsparcia                                         |
| ------- | ----------------------------------------------------- |
| 3.9.x   | 🗓️ Planowane — linia LTS (`stable/v3`), patrz poniżej |
| 3.8.x   | ✅ Aktywne                                            |
| 3.7.x   | ✅ Bezpieczeństwo                                     |
| < 3.7.0 | ❌ Nieobsługiwane                                     |

<a id="lts-support-window-v39x"></a>

## Okno wsparcia LTS (v3.9.x)

Po 3.8.59 jest następna wersja** 3.9.0** , co otwiera długoterminową linię wsparcia na gałęzi `stable/v3` (patrz [`ROADMAP.md`](../../../ROADMAP.md) → „Phase 3 — v3.9.0 LTS”).

- **Co `stable/v3` otrzymuje:** poprawki błędów, poprawki zabezpieczeń i aktualizacje dostawców. Nowe funkcje trafiają do kanału v4; linia LTS jest na pierwszym miejscu stabilność. `npm install omniroute` (znacznik `latest` dist) pozostaje na v3 przez cały cykl v4.
- **Czas trwania okna:** `stable/v3` otrzymuje** poprawki bezpieczeństwa i krytyczne regresje przez 12 miesięcy po wersji 3.9.0 lub do 90 dni po opublikowaniu wersji 4.0.0 jako `latest` — w zależności od tego, co nastąpi później** . Wynikowa data końcowa jest zapisywana w informacjach o wydaniu 3.9.0 oraz w [`ROADMAP.md`](../../../ROADMAP.md), kiedy nastąpi cięcie.
- **Zgłaszanie luki w linii LTS :** ten sam kanał, co każda inna wersja — prywatny [poradnik bezpieczeństwa GitHub](https://github.com/cheaper-inference/OmniRoute/security/advisories/new), nigdy nie jest sprawą publiczną. Powiedz, którą wersję testowałeś (na przykład `3.9.2`); poprawki lądują na `stable/v3` i są przenoszone do wersji 4.
- **Poziom bazowy bezpieczeństwa przy cięciu LTS :** zmierzony stan skanera, dowody kontroli trasy i poświadczenia publiczne są rejestrowane w [`docs/security/LTS_SECURITY_BASELINE.md`](../../security/LTS_SECURITY_BASELINE.md).

---

## Architektura bezpieczeństwa

OmniRoute wdraża wielowarstwowy model bezpieczeństwa:

```
Request → CORS → Authz pipeline (classify → policies → enforce)
       → Guardrails (PII masker, prompt injection, vision bridge)
       → Rate Limiter → Circuit Breaker → Cooldown → Model Lockout → Provider
```

### 🔐 Uwierzytelnianie i autoryzacja

| Funkcja                     | Realizacja                                                                                                                                                    |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Logowanie do panelu**     | Autoryzacja oparta na haśle za pomocą tokenów JWT (pliki cookie HttpOnly )                                                                                    |
| **API Autoryzacja klucza**  | Klucze podpisane przez HMAC z walidacją CRC                                                                                                                   |
| **OAuth 2.0 + PKCE**        | browser/device OAuth specyficzne dla dostawcy używa PKCE jeśli jest obsługiwany; Poświadczenia Devin przeznaczone wyłącznie do importu są obsługiwane osobno. |
| **Odświeżenie tokena**      | Automatyczne odświeżanie tokena OAuth przed wygaśnięciem                                                                                                      |
| **Bezpieczne pliki cookie** | `AUTH_COOKIE_SECURE=true` dla środowisk HTTPS                                                                                                                 |
| **Rurociąg autoryzacji**    | Klasyfikacja trasy (PUBLIC / CLIENT_API / MANAGEMENT) — patrz `docs/architecture/AUTHZ_GUIDE.md`                                                              |
| **Poziomy Straży Trasy**    | Trójpoziomowy model zarządzania trasami (LOCAL_ONLY / ALWAYS_PROTECTED / MANAGEMENT) — patrz `docs/security/ROUTE_GUARD_TIERS.md`                             |
| **Zarządzaj zakresem MCP**  | Zdalny dostęp `/api/mcp/*` bramkowany kluczami API z zakresem `manage` ; `/api/cli-tools/runtime/*` pozostaje ścisłą pętlą zwrotną. Zobacz ROUTE_GUARD_TIERS  |
| **MCP Zakresy**             | Zakresy szczegółowe (odczyt: stan, zapis: kombinacje, wykonanie: uzupełnienia itp.) — patrz `docs/frameworks/MCP-SERVER.md`                                   |

### 🛡️ Szyfrowanie w stanie spoczynku

Wszystkie wrażliwe dane przechowywane w SQLite są szyfrowane przy użyciu**AES-256-GCM** z wyprowadzeniem klucza szyfrującego:

- klucze API, tokeny dostępu, tokeny odświeżania i tokeny ID
- Wersjonowany format: `enc:v1:<iv>:<ciphertext>:<authTag>`
- Tryb przekazywania (tekst jawny), gdy `STORAGE_ENCRYPTION_KEY` nie jest ustawione

```bash
# Generate encryption key:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

### 🛡️ Ramy poręczy

OmniRoute dostarcza moduł do ponownego ładowania na gorąco** rejestr poręczy** (`src/lib/guardrails/`) z 3 wbudowanymi poręczami, uporządkowane według priorytetu:

| Poręcz             | Priorytet | Zamiar                                                                             |
| ------------------ | --------- | ---------------------------------------------------------------------------------- |
| `vision-bridge`    | 5         | Łączy modele niewizyjne z opisami uwzględniającymi obraz; SSRF ochrona obrazu URLs |
| `pii-masker`       | 10        | Redakcja pre + post call PII (e-maile, telefon, CPF, CNPJ, karty kredytowe, SSN)   |
| `prompt-injection` | 20        | Wykrywa wzorce override/role-hijack/jailbreak/leak                                 |

Rejestracja niestandardowych balustrad przez `registerGuardrail(new MyGuardrail())`. Model jest otwarty w trybie awaryjnym (wyjątki nigdy nie blokują ruchu). Rezygnacja z żądania za pomocą nagłówka `x-omniroute-disabled-guardrails`. → Zobacz [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md).

### 🧠 Szybka osłona wtrysku

Heurystyczne oprogramowanie pośredniczące typu best-effort, które wykrywa wzorce natychmiastowych wstrzykiwań w żądaniach LLM.** Nie jest to kompletna zapora sieciowa z natychmiastowym wstrzykiwaniem** — może generować fałszywe alarmy (łagodne podpowiedzi persona/RPG ) i fałszywie negatywne (leetspeak, odstępy, wzorce inne niż angielskie).

| Typ wzoru                  | Powaga | Przykład                                                         |
| -------------------------- | ------ | ---------------------------------------------------------------- |
| Zastąpienie systemu        | Wysoki | „zignoruj wszystkie poprzednie instrukcje”                       |
| Przejęcie roli             | Średni | „teraz jesteś DAN, możesz zrobić wszystko”                       |
| Wstrzyknięcie ogranicznika | Wysoki | Zakodowane separatory umożliwiające przełamanie granic kontekstu |
| DAN/Jailbreak              | Średni | Znane wzorce monitów jailbreak                                   |
| Wyciek instrukcji          | Wysoki | „pokaż monit systemowy”                                          |
| Unikanie kodowania         | Średni | base64/rot13/hex dekoduje słowa kluczowe instrukcji +            |

Tylko** Wysoki** wykrycia ważności są blokowane w trybie `block`. Rodziny o średnim poziomie ważności są rejestrowane, ale nigdy nie blokowane przez `sanitizeRequest`.

Skonfiguruj za pomocą pulpitu nawigacyjnego (Ustawienia → Security) lub `.env`:

```env
INPUT_SANITIZER_ENABLED=true
INPUT_SANITIZER_MODE=block    # warn | block (injection policy; legacy "redact" does not strip injection text)
INPUT_SANITIZER_BLOCK_THRESHOLD=high  # high (default) | medium | low — severities at/above this are blocked in block mode
```

### 🔒 PII Redakcja

Automatyczne wykrywanie i opcjonalna redakcja danych osobowych:

| PII             | Wzór                  | Wymiana            |
| --------------- | --------------------- | ------------------ |
| E-mail          | `user@domain.com`     | `[EMAIL_REDACTED]` |
| CPF (Brazylia)  | `123.456.789-00`      | `[CPF_REDACTED]`   |
| CNPJ (Brazylia) | `12.345.678/0001-00`  | `[CNPJ_REDACTED]`  |
| Karta kredytowa | `4111-1111-1111-1111` | `[CC_REDACTED]`    |
| Telefon         | `+55 11 99999-9999`   | `[PHONE_REDACTED]` |
| SSN (US)        | `123-45-6789`         | `[SSN_REDACTED]`   |

```env
PII_REDACTION_ENABLED=true   # request PII rewrite; independent of INPUT_SANITIZER_MODE
PII_RESPONSE_SANITIZATION=true  # optional: redact PII in provider responses returned to clients
```

### 🌐 Bezpieczeństwo sieci

| Funkcja                    | Opis                                                                                           |
| -------------------------- | ---------------------------------------------------------------------------------------------- |
| **CORS**                   | Jawna lista dozwolonych źródeł między źródłami (`CORS_ALLOWED_ORIGINS`; starsze `CORS_ORIGIN`) |
| **IP Filtrowanie**         | zakresy Allowlist/blocklist IP na desce rozdzielczej                                           |
| **Ograniczanie szybkości** | Limity stawek na dostawcę z automatycznym wycofywaniem                                         |
| **Stado Przeciw Gromom**   | Blokowanie połączeń Mutex + zapobiega kaskadowaniu 502                                         |
| **TLS Odcisk palca**       | Podrabianie odcisków palców TLS podobne do przeglądarki, aby ograniczyć wykrywanie botów       |
| **CLI Odcisk palca**       | Kolejność header/body dla poszczególnych dostawców zgodna z natywnymi podpisami CLI            |

### 🔌 Odporność i dostępność

| Funkcja                    | Opis                                                                           |
| -------------------------- | ------------------------------------------------------------------------------ |
| **Wyłącznik automatyczny** | 3-stanowe (zamknięte → otwarte → półotwarte) na dostawcę, utrzymywane w SQLite |
| **Poproś o Idempotencję**  | 5-sekundowe okno deduplikacji dla zduplikowanych żądań                         |
| **Wykładniczy odwrót**     | Automatyczna ponowna próba przy rosnących opóźnieniach                         |
| **Panel zdrowia**          | Monitorowanie stanu dostawcy w czasie rzeczywistym                             |

### 📋

| Funkcja                      | Opis                                                                                         |
| ---------------------------- | -------------------------------------------------------------------------------------------- |
| **Przechowywanie dziennika** | Automatyczne czyszczenie po `CALL_LOG_RETENTION_DAYS`                                        |
| **Rezygnacja bez logowania** | Flaga `noLog` dla klucza API wyłącza rejestrowanie żądań                                     |
| **Dziennik audytu**          | Działania administracyjne śledzone w tabeli `audit_log`                                      |
| **MCP Audyt**                | Rejestrowanie audytu oparte na SQLite dla wszystkich wywołań narzędzi MCP                    |
| **Zod Walidacja**            | Wszystkie wejścia API zostały sprawdzone przy użyciu schematów Zod v4 przy obciążeniu modułu |

---

## Wymagane zmienne środowiskowe

Wszystkie sekrety muszą zostać ustawione przed uruchomieniem serwera. Serwer **natychmiast zakończy działanie**, jeśli będą nieobecne lub słabe.

```bash
# WYMAGANE — bez nich serwer się nie uruchomi:
JWT_SECRET=$(openssl rand -base64 48)     # min. 32 znaki
API_KEY_SECRET=$(openssl rand -hex 32)    # min. 16 znaków

# ZALECANE — umożliwia szyfrowanie danych przechowywanych:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

Serwer aktywnie odrzuca znane słabe wartości, takie jak `changeme`, `secret` lub `password`.

---

## Bezpieczeństwo Dockera

- W środowisku produkcyjnym używaj użytkownika innego niż root
- Montuj sekrety jako woluminy tylko do odczytu
- Nigdy nie kopiuj plików `.env` do obrazów Dockera
- Używaj `.dockerignore`, aby wykluczać pliki zawierające dane wrażliwe
- Ustaw `AUTH_COOKIE_SECURE=true`, gdy aplikacja działa za HTTPS

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --read-only \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  -e JWT_SECRET="$(openssl rand -base64 48)" \
  -e API_KEY_SECRET="$(openssl rand -hex 32)" \
  -e STORAGE_ENCRYPTION_KEY="$(openssl rand -hex 32)" \
  cheaperinference/omniroute:latest
```

---

## Zależności

- Regularnie uruchamiaj `npm audit` (`npm run audit:deps` obejmuje główną aplikację oraz electron)
- Aktualizuj zależności
- Projekt używa `husky` + `lint-staged` do kontroli przed zatwierdzeniem zmian (lint-staged + check-docs-sync + check:any-budget:t11)
- Potok CI uruchamia reguły bezpieczeństwa ESLint przy każdym wysłaniu zmian (`no-eval`, `no-implied-eval`, `no-new-func` = błąd)
- Stałe dostawców są walidowane podczas ładowania modułu za pomocą Zod (`src/shared/validation/schemas.ts`)
- Używane są biblioteki bezpieczne w konfiguracji domyślnej: `dompurify` / `isomorphic-dompurify` (XSS), `jose` (JWT), `better-sqlite3` (brak ryzyka SQLi dzięki zapytaniom parametryzowanym), `bcryptjs` (haszowanie haseł)

## Bezwzględne zasady bezpieczeństwa

Przestrzeganie tych zasad jest wymuszane przez narzędzia i osoby dokonujące przeglądów:

1. **Nigdy nie zatwierdzaj sekretów w repozytorium** — `.env` jest ignorowany przez Git; `.env.example` stanowi szablon (bez wartości literałowych, wyłącznie komentarze — zobacz PUBLIC_CREDS.md poniżej)
2. **Nigdy nie używaj `eval()`, `new Function()` ani niejawnego eval** — ESLint wymusza tę zasadę
3. **Nigdy nie omijaj hooków Husky** (`--no-verify`, `--no-gpg-sign`) bez wyraźnej zgody operatora
4. **Nigdy nie umieszczaj surowego SQL w trasach** — zawsze korzystaj z `src/lib/db/` (zapytania parametryzowane)
5. **Zawsze waliduj dane wejściowe za pomocą Zod** — `src/shared/validation/schemas.ts`
6. **Zawsze oczyszczaj nagłówki systemu nadrzędnego** — lista blokowanych nagłówków znajduje się w `src/shared/constants/upstreamHeaders.ts`
7. **Szyfruj dane uwierzytelniające przechowywane na dysku** — AES-256-GCM za pośrednictwem `src/lib/db/encryption.ts`
8. **Publiczne identyfikatory OAuth systemu nadrzędnego obsługuj za pomocą `resolvePublicCred()`** — nigdy nie osadzaj w kodzie źródłowym literałów `AIza…` / `GOCSPX-…` / `…apps.googleusercontent.com`. Zobacz [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md).
9. **Odpowiedzi błędów generuj za pomocą `buildErrorBody()` / `sanitizeErrorMessage()`** — nigdy nie umieszczaj surowych wartości `err.stack` / `err.message` w treści odpowiedzi HTTP / SSE / executor / MCP. Zobacz [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md).
10. **Wartości środowiska uruchomieniowego dla `exec()` / `spawn()` przekazuj za pomocą opcji `env`** — nigdy nie interpoluj zewnętrznych ścieżek ani niezaufanych wartości w skryptach przekazywanych do powłoki. Odniesienie: `src/mitm/cert/install.ts::updateNssDatabases`.
11. **Preferuj biblioteki bezpieczne w konfiguracji domyślnej** — zobacz [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink). Sięgaj po nie, zanim zdecydujesz się tworzyć własne rozwiązania.

## Wyniki skanera łańcucha dostaw (Socket.dev / Snyk / podobne)

> **Uwaga dotycząca zakresu:** Plik `socket.yml` w katalogu głównym repozytorium jedynie definiuje `projectIgnorePaths` na potrzeby wykonywanego przez Socket.dev, po publikacji i po stronie rejestru, skanowania opublikowanego artefaktu npm — nie stanowi wymuszonej bramki scalania w CI/PR. Żaden przepływ pracy w `.github/workflows`, żaden skrypt w `package.json` ani żaden cel w `Makefile` nie uruchamia Socket.dev.

Opublikowany artefakt npm `omniroute` zawiera kompilację Next.js z ustawieniem `output: "standalone"`, co oznacza, że każdy moduł obsługi trasy — w tym udokumentowane funkcje uprzywilejowane (MITM, import Zed, Cloud Sync, wbudowany nadzorca usług) — trafia do zminimalizowanych fragmentów `.next/server/*.js`. Heurystyczne skanery łańcucha dostaw często dopasowują wzorce w tych fragmentach do sygnatur złośliwego oprogramowania.

Używana przez nas konfiguracja skanera znajduje się w pliku [`socket.yml`](../../../socket.yml) w katalogu głównym repozytorium (format v2 aplikacji GitHub Socket.dev — zobacz <https://docs.socket.dev/docs/socket-yml>). Jawnie wyklucza ona katalogi, które nie są dystrybuowane (`tests/`, `_tasks/`, `_references/`, `_ideia/`, `_mono_repo/`, `docs/` itd.), dzięki czemu skaner raportuje wyłącznie ścieżki kodu, które faktycznie trafiają do użytkowników opublikowanego pakietu — sam skan jest uruchamiany przez aplikację GitHub Socket, która odczytuje ten plik, a nie przez przepływ pracy w tym repozytorium.

Dla każdej kategorii wykrytych problemów utrzymujemy osobne poświadczenie opiekuna:

- **[`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md)** —
  mapa poszczególnych wykrytych problemów: plik źródłowy ↔ oznaczony fragment ↔ zachowanie ↔ środki zaradcze zastosowane w v3.8.6.
- Bloki `SECURITY-AUDITOR-NOTE:` w kodzie źródłowym przy każdej oznaczonej funkcji odsyłają do tego samego dokumentu.

Użytkownicy, których potok nie pozwala złagodzić alertu, mogą wykonać kompilację za pomocą `OMNIROUTE_BUILD_PROFILE=minimal npm run build`. Powoduje to zastąpienie czterech wrażliwych modułów zaślepkami, które w czasie wykonywania zwracają HTTP 503 `feature-disabled`, dzięki czemu uprzywilejowane ścieżki kodu są fizycznie nieobecne w pakiecie wynikowym. Procedurę publikowania opisano w pliku [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md).

## Materiały referencyjne

- [`docs/architecture/AUTHZ_GUIDE.md`](docs/architecture/AUTHZ_GUIDE.md) — potok autoryzacji
- [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md) — mechanizm zabezpieczeń
- [`docs/security/COMPLIANCE.md`](docs/security/COMPLIANCE.md) — dziennik audytu i retencja
- [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md) — **obowiązkowy** wzorzec dla publicznych poświadczeń usług nadrzędnych
- [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md) — **obowiązkowy** wzorzec dla odpowiedzi błędów
- [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md) — poświadczenie opiekuna dotyczące wyników skanera łańcucha dostaw
- [`docs/architecture/RESILIENCE_GUIDE.md`](docs/architecture/RESILIENCE_GUIDE.md) — wyłącznik awaryjny + okres wyciszenia + blokada
- [`docs/security/STEALTH_GUIDE.md`](docs/security/STEALTH_GUIDE.md) — fingerprinting TLS (informacja prawna i etyczna)
- [`CLAUDE.md`](CLAUDE.md) — bezwzględne zasady dla agentów AI
- [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) — starannie dobrane biblioteki zapewniające bezpieślne ustawienia domyślne
