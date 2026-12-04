# Authorization Guide (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Źródło prawdy:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute posiada potok autoryzacji uwzględniający trasy, który bramkuje każde żądanie API. Klasyfikacja jest** deterministyczny** I** zamknięte** — wszystko, czego nie można sklasyfikować, kończy jako `MANAGEMENT` i wymaga tokena sesji lub klasy zarządzającej. Na tej stronie objaśniono model dla inżynierów utrzymujących trasy lub projektujących nowe punkty końcowe.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> źródło: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Dwa tryby uwierzytelniania

### 1. Klucz API (Bearer)

Używany przez interfejsy klienta zgodne z OpenAI/Anthropic/Gemini oraz kilka tras zarządzania, gdy klucz ma zakres `manage`.

```
Authorization: Bearer <api-key>
```

Weryfikowany przez `isValidApiKey()` / `extractApiKey()` w `src/sse/services/auth.ts` i ponownie eksportowany przez `src/shared/utils/apiAuth.ts`. Walidator akceptuje również zmienne środowiskowe `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` jako trwałe klucze passthrough (issue #1350).

### 2. Sesja panelu (ciasteczko auth_token)

Dotyczy stron panelu i operacji administracyjnych.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

Ciasteczko jest sesją tylko wtedy, gdy JWT przejdzie weryfikację **i** zawiera `authenticated: true`
(`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Każdy
konsument ciasteczka (strażnik tras panelu (`isDashboardSessionAuthenticated()`), odświeżanie potoku autoryzacji, uzgadnianie WebSocket, serwer na żywo,
`/api/settings/require-login`, `/api/auth/status`) korzysta z tego pomocnika.
Istnieją również inne JWT podpisane za pomocą `JWT_SECRET` — przekazywanie przez interfejs wiersza poleceń Cursor tworzy tokeny z
`iss "omniroute" / aud "cursor-cli"` dla posiadaczy kluczy — i nigdy nie są one sesjami
(#13298).

Weryfikację przeprowadza `isDashboardSessionAuthenticated()` w `src/shared/utils/apiAuth.ts`. Potok automatycznie odświeża JWT, gdy do końca jego 30-dniowego okresu ważności pozostało mniej niż 7 dni.

Sesja może również zakończyć się przed upływem 30 dni, ponieważ każdy wystawca tokenu korzysta z `mintDashboardSessionToken` (znacznik czasu wydania `iat` i identyfikator `jti`), a weryfikator sprawdza dwa ustawienia: `sessionsValidAfter`, ustawiane po zmianie hasła, przez co każda sesja wystawiona wcześniej przestaje przechodzić weryfikację (przeglądarka, w której zmieniono hasło, otrzymuje nowe ciasteczko), oraz `revokedDashboardSessions`, do którego `POST /api/auth/logout` dodaje `jti` wylogowanej sesji. Sesje wystawione przez starszą wersję nie zawierają żadnego z tych roszczeń i pozostają ważne do pierwszej zmiany hasła. Jeśli nie można odczytać ustawień, sesja nie jest zaufana.

Niektóre trasy zarządzania akceptują **dowolny** tryb: ciasteczko LUB `Bearer <key>`, gdy klucz API ma zakres `manage` (lub `admin`). Umożliwia to przepływ pracy „konfigurowalne za pośrednictwem wywołań API”, dodany w wersji v3.8.

#### Opcjonalna bramka logowania OIDC (#6973)

Logowanie administratora do panelu obsługuje również **opcjonalny** przepływ OIDC (OpenID Connect)
obok domyślnego logowania za pomocą hasła — logowanie za pomocą hasła nigdy nie jest usuwane, a jedynie
uzupełniane:

- Wyłączone, chyba że `settings.oidcEnabled === true` **oraz** wszystkie ustawienia
  `oidcIssuer` / `oidcClientId` / `oidcClientSecret` są skonfigurowane (Ustawienia → Uwierzytelnianie).
  W przeciwnym razie `GET /api/auth/oidc/login` zwraca `400`.
- `GET /api/auth/oidc/login` pobiera `authorization_endpoint` z
  `/.well-known/openid-configuration` wystawcy (w razie niepowodzenia używa
  `<issuer>/authorize`), buduje URI przekierowania na podstawie przychodzącego żądania
  (z uwzględnieniem `x-forwarded-proto`) i przekierowuje do IdP z losowym parametrem `state`,
  zapisanym w pliku cookie `oidc_state` z flagą `httpOnly`.
- `GET /api/auth/oidc/callback` weryfikuje `state`, wymienia kod autoryzacyjny i weryfikuje
  podpis tokenu ID za pomocą JWKS wystawcy (`createRemoteJWKSet` z biblioteki `jose`,
  buforowany osobno dla każdego URI JWKS), wraz ze sprawdzeniem `issuer`/`audience`.
  Dostęp do panelu wymaga niepustej listy `oidcAllowedSubjects`, skonfigurowanej polityki
  `oidcAdmissionClaim` albo obu tych elementów. Lista podmiotów dopasowuje `sub` lub
  `email` tylko wtedy, gdy `email_verified === true`. Opcjonalna polityka claimu przyjmuje
  rozdzieloną kropkami ścieżkę do claimu tokenu ID (na przykład, `realm_access.roles`)
  oraz tablicę akceptowanych wartości; rozwiązany claim musi być tablicą ciągów znaków
  zawierającą co najmniej jedną akceptowaną wartość. Jeśli skonfigurowano obie polityki,
  obie muszą przejść pomyślnie. Brakujące lub nieprawidłowo sformatowane claime powodują
  odmowę dostępu, a bez żadnej z tych polityk callback odrzuca logowanie (`not_configured`).
  Istniejące konfiguracje oparte wyłącznie na podmiocie nadal działają bez zmian.
- Keycloak zwykle mapuje role realm do tokenów dostępu, a niekoniecznie do tokenów ID.
  Aby wymagać roli realm `admin`, skonfiguruj mapper protokołu dla tego klienta, który
  dołącza `realm_access.roles` do jego **tokenu ID**, a następnie ustaw
  `oidcAdmissionClaim` na `{ "path": "realm_access.roles", "values": ["admin"] }`.
  Przed włączeniem dostępu opartego wyłącznie na rolach sprawdź rzeczywisty claim tokenu ID
  dla tego klienta; aplikacja nie odczytuje ról z tokenu dostępu. Odmowa wydania tokenu po
  stronie IdP może stanowić dodatkowe zabezpieczenie, ale nie zastępuje tego sprawdzenia
  po stronie aplikacji.
- Po pomyślnym zakończeniu proces wystawia **dokładnie ten sam** 30-dniowy token JWT
  `auth_token`, który wystawia logowanie za pomocą hasła
  (`src/app/api/auth/login/route.ts`), więc pozostała część potoku sesji panelu
  (automatyczne odświeżanie, flagi cookie) pozostaje bez zmian — OIDC zastępuje tylko
  sposób wystawienia cookie, a nie zakres przyznawanych uprawnień. Zmiany ról/grup
  w IdP nie unieważniają istniejących sesji OmniRoute; o ich czasie trwania nadal decydują
  wylogowanie, zmiana hasła lub wygaśnięcie sesji.
- Każde ustawienie `oidc*` (`oidcEnabled`, `oidcDisablePasswordLogin`,
  `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`,
  `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`) znajduje się w
  `SECURITY_IMPACTING_SETTINGS_KEYS`
  (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings`
  odpowiada `400 PASSWORD_REQUIRED`, chyba że treść żądania zawiera hasło zarządzania
  jako `currentPassword` (`401 PASSWORD_MISMATCH`, gdy hasło jest nieprawidłowe).
  `oidcDisablePasswordLogin` odrzuca logowanie za pomocą hasła (`POST /api/auth/login`),
  ale zachowuje zapisany skrót hasła, a ponowna autoryzacja nadal sprawdza względem niego
  `currentPassword`.
- `corsOrigins` i `bruteForceProtection` również znajdują się w
  `SECURITY_IMPACTING_SETTINGS_KEYS`: poluzowanie któregokolwiek z nich osłabia
  zabezpieczenia logowania, dlatego wymagają tej samej ponownej autoryzacji za pomocą
  `currentPassword` (karta Security o nie pyta), a import JSON je usuwa.
- Każdy klucz zasad bezpieczeństwa — wpisy `SECURITY_IMPACTING_SETTINGS_KEYS`, każdy klucz
  `oidc*` oraz stan sesji panelu — jest dostępny **wyłącznie dla operatora** w `PATCH /api/settings`:
  klucz API z zakresem manage lub token dostępu `oma_` zostaje odrzucony z odpowiedzią
  `403`, nawet jeśli przesyła prawidłowe `currentPassword`, a odmowa jest rejestrowana
  jako `settings.update_failed` z `reason: OPERATOR_REQUIRED`
  (`requireOperatorCredential()` w `src/lib/api/operatorCredential.ts`).
  Zwykłe ustawienia (motyw, preferencje wyświetlania) nadal mogą być zapisywane za pomocą
  klucza `manage` lub tokenu dostępu `admin`. Każda modyfikacja samego `/api/settings`
  (oraz `/api/settings/require-login`) wymaga również zakresu tokenu dostępu `admin`
  (`ADMIN_MUTATION_EXACT_PATHS` w `src/server/authz/accessScopes.ts`, dopasowanie
  dokładnej ścieżki); `GET` nadal wymaga `read`, a pozostałe podtrasy `/api/settings/*`
  (proxy, wartości domyślne combo, aliasy modeli, kompresja, czyszczenie…) zachowują
  zakres `write` ustalany na podstawie metody.
- `POST /api/settings/import-json` pomija tę ponowną autoryzację, dlatego przed zapisem
  usuwa każdy klucz znajdujący się w `IMPORT_STRIPPED_SETTINGS_KEYS` (w tym samym pliku):
  hasło i `currentPassword`, każdy wpis `SECURITY_IMPACTING_SETTINGS_KEYS` oraz stan sesji
  panelu (`sessionsValidAfter`, `revokedDashboardSessions`).
  Import starszej kopii zapasowej nie może więc ponownie aktywować sesji, którą zakończyła
  zmiana hasła lub wylogowanie.

#### Opcjonalne logowanie dwuetapowe TOTP (#16619)

Konfigurowane w Ustawienia → Bezpieczeństwo; wyłączone do czasu włączenia przez operatora
(`src/server/auth/dashboardMfa.ts`).

- **Zakres:** logowanie za pomocą hasła (`POST /api/auth/login`, które następnie wymaga
  `POST /api/auth/mfa/verify`) oraz `omniroute connect` (`POST /api/cli/connect`,
  które odrzuca wymianę opartą wyłącznie na haśle i przyjmuje kod jako `totp`).
- **Poza zakresem:** logowanie OIDC / SSO (`/api/auth/oidc/callback`) nie pyta o kod OmniRoute TOTP. Opiera
  się na własnym drugim składniku dostawcy tożsamości, dlatego włącz wymuszanie MFA w IdP, jeśli OIDC jest włączone.
- **Odzyskiwanie** (utracone urządzenie, brak kodów odzyskiwania lub składnik, którego nie można już
  zweryfikować, na przykład po zmianie `STORAGE_ENCRYPTION_KEY`):
  1. Uruchom ponownie serwer z `OMNIROUTE_DISABLE_MFA=true`.
  2. Na samym hoście (z lokalnym adresem peera i lokalnym nagłówkiem `Host`, np.
     `http://localhost:20128`) zaloguj się za pomocą hasła. Drugi składnik jest pomijany tylko dla tego źródła; każde inne źródło nadal wymaga kodu.
  3. W Ustawienia → Bezpieczeństwo → Wyłącz wprowadź hasło i pozostaw kod
     pusty. `POST /api/auth/mfa/disable` akceptuje treść bez `code` tylko wtedy, gdy zmienna jest ustawiona, a żądanie pochodzi z hosta; nadal wymaga sesji panelu i bieżącego hasła, a zdarzenie jest rejestrowane jako `auth.mfa.disabled` z wartością `secondFactor: "recovery_switch"`.
  4. Usuń ustawienie `OMNIROUTE_DISABLE_MFA`, uruchom ponownie serwer i w razie potrzeby zarejestruj składnik ponownie.

## Klasy tras

`src/server/authz/types.ts` definiuje trzy klasy; każda trasa, której nie można sklasyfikować deterministycznie, wraca do `MANAGEMENT`.

| Klasa        | Opis                                                                                                                                                        | Wymagane uwierzytelnienie                                                     |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `PUBLIC`     | Wyraźnie bezpieczne trasy — logowanie, wylogowanie, status, stan zdrowia, ładowanie początkowe.                                                             | Nic                                                                           |
| `CLIENT_API` | Punkty końcowe obsługujące model — `/api/v1/*`, `/api/v1beta/*` oraz aliasy `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Klucz okaziciela, gdy włączona jest efektywna flaga funkcji `REQUIRE_API_KEY` |
| `MANAGEMENT` | Strony pulpitu nawigacyjnego, ustawienia, dostawcy, klucze, punkty końcowe administracyjne i diagnostyczne.                                                 | Sesja pulpitu nawigacyjnego OR Bearer z zakresem `manage`                     |

Kilka działań `MANAGEMENT` to** tylko dla operatora** : klucz `manage` nie wystarczy. Eksportowanie przechowywanych poświadczeń (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), przywracanie kopii zapasowej danych na żywo (`POST /api/db-backups/import` łącznie z `dryRun=true`, `POST /api/db-backups` przywracanie według id, `POST /api/settings/import-json`), niszczenie punktów przywracania ( czyszczenie `DELETE /api/db-backups` i `PATCH /api/db-backups`, ponieważ przechowywanie utrzymuje się, powoduje automatyczne czyszczenie po każdej kopii zapasowej) wymaga sesji pulpitu nawigacyjnego, lokalnego tematu CLI lub wyłączenia logowania. Wydawanie tokena synchronizacji (`POST /api/sync/tokens`) i wybijanie tokena dostępu CLI `admin` `POST /api/cli/tokens`) wymaga sesji dashboardu lub lokalnego podmiotu CLI w każdym trybie logowania. Klucze API o dowolnym zakresie i tokeny dostępu `oma_` nie są poświadczeniami operatora: otrzymują `403` gdy jest to wymagane. Czek żyje w `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). Zmiana ustawień logowania jest również dostępna tylko dla operatora: `POST /api/settings/require-login` (ustaw hasło zarządzania / przełącz `requireLogin`) akceptuje tylko te poświadczenia, gdy hasło istnieje — okno ładowania początkowego (jeszcze nie ma jeszcze hasła) pozostaje niezmienione — i sesja pulpitu nawigacyjnego musi wysłać `currentPassword` w celu zastąpienia hasła (`403` w przypadku jego braku lub nieprawidłowego, kontrolowane jako `settings.update_failed`). Lokalne CLI i instancja z wyłączonym logowaniem zachowują ścieżkę odzyskiwania i mogą ustawić hasło bez niej, ponieważ oba są powiązane z hostem będącym właścicielem katalogu danych.

## Rurociąg

```
Incoming request → src/proxy.ts
  → runAuthzPipeline() in src/server/authz/pipeline.ts
    1. Strip trusted internal headers (x-omniroute-auth-*, x-omniroute-route-class)
    2. Generate request id, classify route via classifyRoute()
    3. If pathname == "/" → redirect /dashboard
    4. If draining (graceful shutdown) and /api/* → 503
    5. If non-GET /api/* → checkBodySize() guard
    6. If OPTIONS → CORS preflight 204
    7. If options.enforce == false → pass-through with route-class headers
    8. Otherwise: POLICIES[routeClass].evaluate(ctx)
       - allow  → stamp x-omniroute-auth-{kind,id,label,scopes} → NextResponse.next()
       - reject → JSON error w/ correlation_id (dashboard pages → 302 /login)
```

Zaufane nagłówki wewnętrzne (zdefiniowane w `src/server/authz/headers.ts`) to** pozbawione przychodzących żądań** przed klasyfikacją klienci — nie mogą wstępnie wypełnić `x-omniroute-auth-*`, aby podszywać się pod podmiot.

### Umowy polisowe

Każda klasa trasy ma politykę w `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) — zawsze zwraca `allow({ kind: "anonymous", id: "anonymous" })`.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — wyodrębnia nośnik, sprawdza poprawność poprzez `validateApiKey()`. Przechodzi do anonimowego tylko wtedy, gdy efektywna flaga funkcji `REQUIRE_API_KEY` jest wyłączona. Efektywna flaga jest rozpoznawana poprzez `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`), więc flagi funkcji pulpitu nawigacyjnego i zmienne środowiskowe spójnie regulują `/api/v1/*`, `/api/v1beta/*` i aliasy; awarie programu rozpoznawania nazw nie są zamknięte. Zezwala na żądania sesji pulpitu nawigacyjnego na trasach API klienta (w tym `/api/v1/models`, używanego przez katalog modeli pulpitu nawigacyjnego). Kiedy Entra ID SSO jest włączona, nośnik będący strukturalnie tokenem Entra (trzy segmenty base64url, `RS*` alg, `kid`) jest obsługiwany przez gałąź SSO** zanim** `validateApiKey()` i jego werdykt jest ostateczny. — nigdy nie przechodzi do ścieżki klucza API ani gałęzi degradującej do anonimowej, więc awaria dostawcy tożsamości nie może stać się otwartym dostępem. Statyczne klucze API pozostają niezmienione. Zobacz [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — akceptuje sesję dashboardu, żądania synchronizacji modelu wewnętrznego (dopasowane do `/api/providers/[name]/(sync-models|models)`) lub całkowicie pomija, jeśli `isAuthRequired()` zwróci wartość false. Zwraca 403 (`AUTH_001`), gdy token okaziciela jest obecny, ale jest nieprawidłowy, w przeciwnym razie 401. Wymusza także poziomy strażników tras (LOCAL_ONLY / ALWAYS_PROTECTED) przed jakąkolwiek gałęzią autoryzacji — patrz [Poziomy strażników tras](../security/ROUTE_GUARD_TIERS.md). do ścieżek LOCAL_ONLY w `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (dziś: `/api/mcp/`) można uzyskać dostęp bez sprzężenia zwrotnego, gdy klucz nośnika zawiera zakres `manage`/`admin` lub wąski zakres `mcp:connect` (`hasMcpConnectOrManageScope`) lub z uwierzytelnioną sesją pulpitu nawigacyjnego; wszystkie inne ścieżki LOCAL_ONLY pozostają w trybie ścisłej pętli zwrotnej, niezależnie od zakresu.

Pomyślna polityka zwraca `AuthSubject` z `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`. Dalsze procedury obsługi mogą to odczytać poprzez `assertAuth(request, "CLIENT_API")` w `src/server/authz/assertAuth.ts` zamiast ponownie uruchamiać logikę uwierzytelniania.

## Lista tras publicznych

`src/shared/constants/publicApiRoutes.ts` jest wyraźną listą dozwolonych:

Lista jest podzielona według** kształt** , a podział jest nośny (GHSA-74g9-q8f6-793h): przedrostek jest dopasowywany do `startsWith()`, więc pasuje również do każdej sąsiedniej ścieżki, która ma wspólne znaki wiodące. `/api/usage/om-usage` jako przedrostek oznaczony `/api/usage/om-usage<anything>` PUBLIC, a Next rozwiązuje to na `/api/usage/[connectionId]` — moduł obsługi bez własnego uwierzytelnienia.

```ts
// Genuine subtrees. Every entry MUST end in "/" (asserted by a unit test).
PUBLIC_API_ROUTE_PREFIXES = [
  "/api/auth/oidc/",
  "/api/v1/", // treated as CLIENT_API in classify, not as "no-auth public"
  "/api/oauth/",
  "/api/codex/connect/",
  "/api/telegram/",
  "/api/cursor-cli/",
];

// Single routes, matched EXACTLY (with or without a trailing slash).
PUBLIC_API_ROUTES_EXACT = new Set([
  "/api/auth/login",
  "/api/auth/logout",
  "/api/auth/status",
  "/api/auth/mfa/verify", // login step 2 for opt-in TOTP; needs the MFA-pending cookie
  "/api/sync/bundle",
  "/api/cli/connect",
  "/api/usage/om-usage",
  "/api/skills/collect/chaos",
]);

// Read-only single routes that also take the CORS origin relaxation.
PUBLIC_READONLY_CORS_API_ROUTES = [
  "/api/health/ping",
  "/api/monitoring/health",
  "/api/settings/require-login",
];

// Read-only single route WITHOUT the CORS relaxation.
PUBLIC_READONLY_API_ROUTES_EXACT = new Set(["/api/health"]);

PUBLIC_READONLY_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
```

Trasy tylko do odczytu są publiczne** tylko** dla bezpiecznych metod. Uwaga: `classifyRoute()` wyklucza `/api/v1/*` i `/api/v1beta/*` z PUBLIC zastępczego — są to zawsze `CLIENT_API` więc nadal obowiązuje zasada klucza na okaziciela.

## Dodawanie nowej trasy

### Wzorzec 1 — Publiczny punkt końcowy klienta API (Bearer-auth)

Trasy w ramach `/api/v1/` i `/api/v1beta/` są automatycznie klasyfikowane `CLIENT_API`. Oprogramowanie pośredniczące wymusza sprawdzenie nośnika; osoby obsługujące trasy nie muszą tego powtarzać, ale mogą przeczytać temat, jeśli jest to przydatne.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... handler logic
}
```

### Wzorzec 2 Punkt końcowy zarządzania — (zarządzanie sesją lub nośnikiem + )

Użyj `requireManagementAuth()` z `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... handler logic
}
```

`requireManagementAuth()` zwraca `null` w przypadku powodzenia lub błędu JSON `Response`:

- 401 `AUTH_001` „Wymagane uwierzytelnienie” — brak jakichkolwiek poświadczeń
- 403 — nieprawidłowy okaziciel** Lub** Nośnik obecny, ale klucz nie ma zasięgu `manage` / `admin`

`hasManageScope(scopes)` zwraca wartość true dla `"manage"` lub `"admin"`.

### Wzór 3 — Dodanie do publicznej listy dozwolonych

Wybierz zestaw według kształtu, a nie wygody. Jedna trasa prowadzi w `PUBLIC_API_ROUTES_EXACT` (lub `PUBLIC_READONLY_CORS_API_ROUTES` tylko w przypadku GET); tylko prawdziwe poddrzewo trafia do `PUBLIC_API_ROUTE_PREFIXES` i to** musi kończyć się na `/`** . Umieszczenie pojedynczej trasy na liście prefiksów powoduje również publikację każdej sąsiedniej ścieżki, która ma wspólne znaki wiodące — w tym rodzeństwo segmentów dynamicznych dodane później (GHSA-74g9-q8f6-793h). Zaktualizuj testy jednostkowe w `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` i `tests/unit/authz/classify.test.ts`.

## Zakresy

Trzy przestrzenie nazw. Każdy moduł sprawdzający odczytuje tylko swoje własne ciągi znaków. Zestawienie obok siebie, w tym dlaczego `manage` zawodzi `scopeMatches` dla `read:compression` i dlaczego token dostępu `read` nie może `PATCH /api/keys/{id}`, to [Przestrzenie nazw o trzech zakresach](../frameworks/MCP-SERVER.md#three-scope-namespaces).

Klucze API zawierają tablicę `scopes` (przechowywaną jako JSON w `api_keys.scopes`, patrz `src/lib/db/apiKeys.ts`).

### Zakres zarządzania

- `manage` / `admin` — `hasManageScope`. Dostęp na okaziciela do zarządzania trasami API.
- `mcp:connect`, `self:usage`, `self:account-quota` i `policy:bypass-provider-quota` to zakresy addytywnego dopasowania dokładnego. Siedzą na zewnątrz `MANAGEMENT_API_KEY_SCOPES`. `mcp:connect` otwiera tylko wycięcie `/api/mcp/` bez pętli zwrotnej.

### zakresy narzędzi MCP

Katalog i reguły dopasowywania (identyczny ciąg znaków lub przyznany zakres kończący się na `*`): [zakresy narzędzi MCP](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` w `src/shared/constants/mcpScopes.ts` jest oryginalnym podzbiorem, a nie pełnym katalogiem. Egzekwowanie działa w `open-sse/mcp-server/scopeEnforcement.ts` po tym, jak `resolveCallerScopeContext()` rozpoznaje zakresy z informacji o autoryzacji MCP, metadanych żądania lub `OMNIROUTE_MCP_SCOPES`. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` włącza to globalnie (domyślnie `false`), ale jest to zawsze wymuszane dla wywołującego HTTP/SSE, którego klucz API nie ma `manage`/`admin` (patrz `shouldForceScopeEnforcement()` w `open-sse/mcp-server/scopeEnforcement.ts`), niezależnie od flagi.

### Zakresy tokenów dostępu

`read` / `write` / `admin` na tokenach `oma_live_…`, uszeregowane według `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`). Ta ranga dotyczy tylko poświadczeń tokenu dostępu. Zobacz [Uwierzytelnianie zarządzania](../guides/MANAGEMENT-AUTH.md).

## Wymagane uwierzytelnienie Przełącz

`isAuthRequired()` w `src/shared/utils/apiAuth.ts` decyduje, czy** każdy** uwierzytelnianie jest wymuszane w przypadku żądania:

- `settings.requireLogin === false` → auth jest globalnie wyłączone, z wyjątkiem zawsze chronionego poziomu (patrz [Poziomy strażników tras](../security/ROUTE_GUARD_TIERS.md) ) i wywołań przekazujących akceptowane przez niego poświadczenia, które wymagają tych samych poświadczeń, co przy logowaniu: wydawanie tokenów synchronizacji, tworzenie tokenów dostępu CLI w dowolnym zakresie i tworzenie klucza API z zakresem `manage`/`admin`, przydzielanie tego zakresu kluczowi lub regenerowanie lub ujawnianie takiego klucza (`requireCredentialForManagementScopedKey()` w `src/lib/api/requireManagementAuth.ts`). Klucze służące tylko do wnioskowania pozostają otwarte. Zapisanie flagi chronionej funkcji (`REQUIRE_API_KEY`, inne flagi bezpieczeństwa i flagi SSRF / TLS / MCP-scope / sandbox wymienione w [flagach funkcji](../reference/FEATURE_FLAGS.md#rest-api) ) i zapisanie ustawień maskowania PII (`PUT /api/settings/pii`) również nadal wymaga poświadczeń.
- Nie skonfigurowano hasła** I** tryb ładowania początkowego no `INITIAL_PASSWORD` env var → umożliwia korzystanie z kreatora dołączania i żądań pętli zwrotnej, ale ujawnione żądania sieciowe nadal wymagają poświadczeń. Wyjątek: napisanie flagi chronionej funkcji i zapisanie ustawień maskowania PII (`PUT /api/settings/pii`) wymaga poświadczeń nawet z pętli zwrotnej, więc sama pętla zwrotna nie wystarczy.
- Każdy błąd DB → nie zostaje zamknięty (domyślnie bezpieczne).

Egzekwowanie klucza API klienta używa `isRequireApiKeyEnabled()` w `src/shared/utils/featureFlags.ts`, a nie bezpośredniego odczytu `process.env.REQUIRE_API_KEY`. Ma to znaczenie dla wdrożonych instancji: przełączanie `REQUIRE_API_KEY` w Dashboardzie → Feature Flags przechowuje zastąpienie DB i natychmiast wpływa na `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` i inne kontrole autoryzacji klienta-API, które korzystają z tego pomocnika. Jeśli nie można odczytać magazynu flag funkcji, uwierzytelnianie klienta API kończy się niepowodzeniem i wymaga klucza.

## Breaking Change — v3.8.0

Endpointy `/api/v1/agents/tasks/*` oraz `/api/resilience/model-cooldowns` **wymagają teraz management auth** (commit `588a0333`). Klienci, którzy wcześniej wysyłali zwykły klucz API bez scope `manage`, otrzymują `403`. Migracja: nadaj kluczowi scope `manage` w dashboardzie API Keys albo użyj zalogowanej sesji dashboardu.

## Zmiana zachowania — v3.8.2

`/api/mcp/*` (zdalny serwer MCP) domyślnie nadal jest LOCAL_ONLY, ale teraz akceptuje żądania spoza loopback, gdy nagłówek `Authorization: Bearer <api-key>` niesie scope `manage`. Wyjątek jest jawnie bramkowany per-path przez `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` w `src/server/authz/routeGuard.ts`; siostrzany prefiks LOCAL_ONLY `/api/cli-tools/runtime/*` celowo NIE podlega bypassowi, bo może uruchamiać dowolne podprocesy. Anonimowe żądania do `/api/mcp/*` spoza loopback nadal zwracają `403 LOCAL_ONLY` — domyślnie każda nowa ścieżka LOCAL_ONLY pozostaje strict-loopback. Zob. [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## Testowanie

- Testy jednostkowe: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- Publiczna allowlista: `tests/unit/public-api-routes.test.ts`.
- Uruchomienie fokusowane: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## Debugowanie

Potok zawsze stempluje odpowiedzi za pomocą:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

W przypadku żądań uwierzytelnionych nagłówki żądań nadrzędnych (po stronie modułu obsługi) obejmują również:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Użyj `assertAuth(req, expectedClass)` wewnątrz procedur obsługi — wyrzuca ona `AuthzAssertionError` z kodem `AUTHZ_NOT_INITIALIZED` jeśli oprogramowanie pośredniczące zostało pominięte (pomocne przy wychwytywaniu regresji konfiguracji w testach).

## Zobacz również

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — znacznik autoryzacji dla każdego punktu końcowego
- [COMPLIANCE.md](../security/COMPLIANCE.md) — dziennik audytu dla zdarzeń autoryzacji
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — trzy przestrzenie nazw zakresów i katalog zakresów narzędzi MCP
- Źródło: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
