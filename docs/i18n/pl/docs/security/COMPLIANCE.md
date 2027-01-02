# Compliance & Audit (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Źródło prawdy:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute rejestruje działania administracyjne, zdarzenia uwierzytelniania, zmiany cyklu życia poświadczeń dostawcy i wywołania narzędzi MCP w tabelach audytu wspieranych przez SQLite. Na tej stronie opisano, co jest rejestrowane, gdzie się znajduje, jak długo jest przechowywane, w jaki sposób klucze API mogą zrezygnować i jak sprawdzać dane.

Implementacja znajduje się w `src/lib/compliance/index.ts` (T-43 — „Kontrola zgodności”) i `src/lib/compliance/providerAudit.ts`. Zapisy audytu nigdy nie są zgłaszane: w przypadku jakiegokolwiek niepowodzenia połączenie jest cicho przechwytywane, więc rejestrowanie audytu nie może przerwać głównego przepływu żądań.

## Co jest rejestrowane

### Zdarzenia audytu administracyjnego (`audit_log`)

Każde wywołanie `logAuditEvent({ action, actor, target, details, ... })` generuje jeden wiersz. Ciągi akcji są zgodne ze wzorcem `domain.verb` (lub `domain.verb.outcome`). Potwierdzone typy działań w drzewie obejmują:

| Działanie                            | Źródło                                                              |
| ------------------------------------ | ------------------------------------------------------------------- |
| `auth.login.success`                 | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.failed`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.locked`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.error`                   | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.misconfigured`           | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.setup_required`          | `src/app/api/auth/login/route.ts`                                   |
| `auth.logout.success`                | `src/app/api/auth/logout/route.ts`                                  |
| `auth.oidc.session_ended`            | `src/lib/auth/oidcSessionRevalidation.ts`, `src/lib/db/settings.ts` |
| `provider.credentials.created`       | `src/app/api/providers/route.ts`                                    |
| `provider.credentials.updated`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.revoked`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.batch_revoked` | `src/app/api/providers/route.ts`                                    |
| `sync.token.created`                 | `src/app/api/sync/tokens/route.ts`                                  |
| `sync.token.revoked`                 | `src/app/api/sync/tokens/[id]/route.ts`                             |
| `compliance.cleanup`                 | `src/lib/compliance/index.ts`                                       |
| `api_key.auth.touch`                 | `src/server/authz/policies/clientApi.ts`                            |

Każdy wpis zawiera `action`, `actor` (domyślnie `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` i `timestamp`. Wrażliwe klucze (`apiKey`, `accessToken`, `refreshToken`, `password`, wszystko pasujące `*token`/`*secret`/`*apikey` itp.) są rekurencyjnie redagowane do `"[redacted]"` przed zapisaniem wiersza.

wiersze `api_key.auth.touch` rejestrują pomyślne metadane klucza API i odczyty wykrywania (GET/HEAD), które nigdy nie docierają do dziennika żądań: który klucz, kiedy i znormalizowana ścieżka zostały połączone i ograniczone do 1000 wierszy. Klucze z `noLog` i klucz środowiska są pomijane. Adres IP i agent użytkownika wywołującego są dodawane tylko wtedy, gdy flaga funkcji `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` jest włączona (domyślnie wyłączona).

### wywołania narzędzia MCP (`mcp_tool_audit`)

Każde wywołanie narzędzia MCP zapisuje wiersz w `open-sse/mcp-server/audit.ts`. Schemat (z `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Kolumna          | Notatki                                               |
| ---------------- | ----------------------------------------------------- |
| `id`             | autoinkrementacja                                     |
| `tool_name`      | identyfikator narzędzia MCP                           |
| `input_hash`     | sha256 danych wejściowych (nie przechowywano ładunku) |
| `output_summary` | krótkie, okrojone streszczenie                        |
| `duration_ms`    | czas na ścianę                                        |
| `api_key_id`     | rozmówca (zerowalny)                                  |
| `success`        | `1` / `0`                                             |
| `error_code`     | kod błędu terminala w przypadku awarii                |
| `created_at`     | znacznik czasu ISO                                    |

### Dzienniki żądań / użytkowania

Są to dane telemetryczne operacyjne (nie ściśle audyt administracyjny), ale mają ten sam potok przechowywania:

- `usage_history` — Zestawienie użycia na żądanie
- `call_logs` — pełny dziennik żądań (z zastrzeżeniem ograniczenia wierszy, patrz poniżej)
- `proxy_logs` — dziennik ruchu proxy (z zastrzeżeniem ograniczenia wierszy)
- `request_detail_logs` — starszy szczegółowy dziennik żądań (nadal oczyszczony, jeśli jest obecny)

## Schemat przechowywania

`audit_log` jest tworzony leniwie przez `ensureAuditLogSchema()` przy pierwszym użyciu:

```sql
CREATE TABLE IF NOT EXISTS audit_log (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  timestamp     TEXT NOT NULL DEFAULT (datetime('now')),
  action        TEXT NOT NULL,
  actor         TEXT NOT NULL DEFAULT 'system',
  target        TEXT,
  details       TEXT,
  ip_address    TEXT,
  resource_type TEXT,
  status        TEXT,
  request_id    TEXT,
  metadata      TEXT
);
```

Indeksy są tworzone na `timestamp`, `action`, `actor`, `resource_type`,
`status` oraz `request_id`. Brakujące kolumny w legacy DB są dodawane przez
`ALTER TABLE` na żądanie.

## Przechowywanie i czyszczenie

Kontrole środowiska dotyczące przechowywania dzienników i limitów wierszy są następujące:

| Kop. zm                     | Domyślny | Dotyczy                                          |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | Listwa wykończeniowa do `call_logs`              |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | Listwa wykończeniowa do `proxy_logs`             |

Zarówno uruchamianie, jak i zaplanowane czyszczenie historii użytkowania używają `retention.usageHistory`, rozszerzanego w razie potrzeby, aby objąć aktywne okna limitów użytkowania. Jeśli przepustka startowa nie może odczytać tych zasad, pomija usuwanie historii użytkowania.

`cleanupExpiredLogs()` obsługuje przepustkę retencyjną. Jest ono zaplanowane po uruchomieniu serwera z `src/instrumentation-node.ts` bez oczekiwania, więc uruchomienie nie czeka na zwinięcie i usunięcie dużej, wygasłej zaległości `usage_history`. Przepustka działa w tle przez jeden dzień UTC na instrukcję i przynosi wyniki pomiędzy dniami (zestawianie i usuwanie każdego dnia nadal są wykonywane synchronicznie na SQLite), a zaplanowana przepustka przechowywania jest serializowana za nią, zamiast nakładać się. Każde uruchomienie rejestruje zdarzenie audytu `compliance.cleanup` z liczbą usuniętych tabel, a przebieg historii użycia rejestruje jedną linię postępu na każdy usunięty dzień. Przycinanie dziennika proxy jest wsadowe (`BATCH_SIZE = 5000`), aby uniknąć długich blokad zapisu. Wygasłe wiersze `call_logs` i wiersze przekraczające limit `call_logs` są usuwane po 500 na raz. Przepustka przechodzi do pętli zdarzeń po każdej z tych partii, więc żądania są obsługiwane pomiędzy nimi.

Ręczne czyszczenie historii żądań jest niezależne od przechowywania. Strona Dzienniki żądań wywołuje funkcję `POST /api/settings/purge-request-history`, która usuwa `call_logs`, starsze `request_detail_logs` i lokalne artefakty żądań w obszarze `${DATA_DIR}/call_logs/`.

Wartości domyślne są zdefiniowane w `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` Rezygnacja (na klucz API )

Klucze API można oflagować, aby ruch połączeń przychodzących nie był rejestrowany. Flaga znajduje się w tabeli `api_keys` (`no_log INTEGER DEFAULT 0`) i jest odzwierciedlana w zestawie w pamięci do wyszukiwania gorących ścieżek.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Pomocnicy (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — przełącz wpis w pamięci
- `isNoLog(apiKeyId)` — zaznaczone na ścieżce żądania; powraca do 30-sekundowego odczytu z pamięci podręcznej z `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, oddzielone przecinkami) — wstępnie załadowane do pamięci ustawionej podczas rozruchu; przydatne, gdy nie można bezpośrednio przełączyć kolumny

Zdarzenia audytu administracyjnego (logowanie, zmiany dostawcy, wywołania narzędzia MCP itp.) to:** nie** wpływ ma `noLog` — wyłączono rejestrowanie ruchu tylko na żądanie.

### Rezygnacja na żądanie (`x-omniroute-no-log`)

Klient może zrezygnować z pojedynczego żądania wnioskowania z trwałości ładunku bez tworzenia dedykowanego klucza. Wyślij `x-omniroute-no-log: true` na żądanie (`1` i `yes` są również akceptowane, wielkość liter nie jest rozróżniana). Dotyczy to każdej trasy rodziny rozmów, która przebiega przez moduł obsługi czatu: zakończenia czatu, odpowiedzi, wiadomości, uzupełnienia i ścieżka zgodna z Gemini. Wiersz dziennika połączeń jest nadal zapisywany wraz ze sygnaturą czasową, modelem, dostawcą, statusem, czasem trwania i liczbą tokenów, ale `request_body`, `response_body`, podsumowania żądań i artefakty potoku są pomijane.

Nagłówek to ORed z flagą klucza: klucz bez dziennika pozostaje bez dziennika niezależnie od nagłówka, a nagłówek nie może ponownie włączyć rejestrowania dla klucza bez dziennika. Nagłówek jest usuwany przed przesłaniem żądania w górę.

Ten nagłówek tak** nie** wyłącz wyodrębnianie pamięci lub semantyczną pamięć podręczną. Wyślij wraz z nim `x-omniroute-no-memory: true` i `x-omniroute-no-cache: true` jeśli żądanie nie może również utrwalać treści w tych podsystemach.

## REST API

| Punkt końcowy               | Metoda | Opis                                                | Autoryt       |
| --------------------------- | ------ | --------------------------------------------------- | ------------- |
| `/api/compliance/audit-log` | `GET`  | Paginowane wpisy kontroli administratora z filtrami | kierownictwo  |
| `/api/mcp/audit`            | `GET`  | Paginowane wpisy audytu narzędzia MCP               | (otwarte-sse) |
| `/api/mcp/audit/stats`      | `GET`  | Zagregowane statystyki audytu MCP                   | (otwarte-sse) |

Dzisiaj nie jest wysyłany żaden punkt końcowy eksportu CSV Eksport — z panelu kontrolnego lub bezpośrednio do bazy danych SQLite.

### Zapytanie `/api/compliance/audit-log`

Obsługiwane parametry zapytań (wszystkie opcjonalne, wszystkie używają dopasowania `LIKE %value%` dla filtrów tekstowych):

- `action`, `actor`, `target`, `resourceType` (lub `resource_type`), `status`, `requestId` (lub `request_id`)
- `from` / `since`, `to` / `until` — ISO znaczniki czasu lub samą datę (`YYYY-MM-DD`). Sama randka zaczyna się o północy UTC w `from` / `since` i obejmuje cały dzień w UTC w `to` / `until`
- `limit` (domyślnie `50`, min `1`, max `500`)
- `offset` (domyślnie `0`, maks. `10_000`)

Odpowiedzią jest tablica JSON. Metadane paginacji zwracane są w nagłówkach: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Dashboard

Dashboard udostępnia dane audytu pod **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Strona ma dwie zakładki:

- **Compliance** (`ComplianceTab.tsx`) — administracyjne zdarzenia audytu z
  `/api/compliance/audit-log`. Filtry po typie zdarzenia, severity (info / warning
  / critical, wyprowadzone z action + status) oraz zakresie dat. Severity jest
  liczone po stronie klienta z ciągów action/status.
- **MCP** (`McpAuditTab.tsx`) — audyt narzędzi MCP z `/api/mcp/audit`, z
  filtrami po nazwie narzędzia oraz success/failure.

Obie zakładki paginują z rozmiarami strony `50` (compliance) i `25` (MCP).

## Helpery poświadczeń providerów

`src/lib/compliance/providerAudit.ts` dostarcza helpery kształtujące używane
przez trasy zarządzania providerami przy emisji zdarzeń poświadczeń:

- `summarizeProviderConnectionForAudit(connection)` — usuwa `apiKey`,
  `accessToken`, `refreshToken`, `idToken` oraz
  `providerSpecificData.consoleApiKey` zanim snapshot połączenia trafi do
  `details`.
- `getProviderAuditTarget(connection)` — składa stabilny ciąg
  `"<provider>:<name|id>"` dla pola `target`.
- `extractProviderWarnings(...payloads)` — skanuje odpowiedzi providerów pod kątem
  ostrzeżeń policy/safety (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) i
  zwraca do 5 trafień, każde obcięte do 400 znaków.

## Dobre praktyki

- Oznaczaj klucze API obsługujące PII (prawo, medycyna itd.) flagą `noLog: true`.
- Dostosuj `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` do swojej
  polityki retencji. Domyślne 7 dni są konserwatywne.
- Eksportuj tabelę audytu poza platformę (`sqlite3 dump`) w cyklu wymaganym
  przez twój program compliance — nie ma wbudowanej archiwizacji.
- Śledź liczby `auth.login.failed` i `auth.login.locked` pod kątem wykrywania
  brute-force.
- Przy dodawaniu nowych endpointów admin wywołuj `logAuditEvent({ ... })` ze
  stabilnym ciągiem akcji `domain.verb.outcome` i przekazuj kontekst żądania
  przez `getAuditRequestContext(request)`, żeby IP oraz `requestId` były
  przechwytywane automatycznie.

## Zobacz też

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — maskowanie PII, prompt injection
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — katalog narzędzi MCP i scopes
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — pełna referencja zmiennych env
- Źródło: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
