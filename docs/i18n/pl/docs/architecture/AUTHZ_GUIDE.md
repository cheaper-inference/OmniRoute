# Authorization Guide (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Źródło prawdy:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute posiada potok autoryzacji uwzględniający trasy, który bramkuje każde żądanie API. Klasyfikacja jest** deterministyczny** I** zamknięte** — wszystko, czego nie można sklasyfikować, kończy jako `MANAGEMENT` i wymaga tokena sesji lub klasy zarządzającej. Na tej stronie objaśniono model dla inżynierów utrzymujących trasy lub projektujących nowe punkty końcowe.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> źródło: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Dwa tryby uwierzytelniania

### 1. Klucz API (na okaziciela)

Używane dla klienta OpenAI/Anthropic/Gemini-compatible APIs i kilku tras zarządzania, gdy klucz ma zakres `manage`.

```
Authorization: Bearer <api-key>
```

Zatwierdzone przez `isValidApiKey()` / `extractApiKey()` w `src/sse/services/auth.ts` i ponownie wyeksportowane przez `src/shared/utils/apiAuth.ts`. Walidator akceptuje również `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars jako trwałe klucze przekazujące (problem #1350).

### 2. Sesja panelu kontrolnego (plik cookie auth_token )

Do stron pulpitu nawigacyjnego i operacji administracyjnych.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

Plik cookie jest sesją tylko wtedy, gdy JWT dokonuje weryfikacji** I** niesie `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Każdy konsument pliku cookie (strażnik trasy na pulpicie nawigacyjnym (`isDashboardSessionAuthenticated()`), odświeżanie potoku authz, uzgadnianie WebSocket, serwer na żywo, `/api/settings/require-login`, `/api/auth/status`) przechodzi przez tego pomocnika. Inne JWTs podpisane za pomocą `JWT_SECRET` istnieją — Cursor CLI passthrough mennice `iss "omniroute" / aud "cursor-cli"` tokeny dla posiadaczy kluczy — i nigdy nie są sesjami (#13298).

Zweryfikowane przez `isDashboardSessionAuthenticated()` w `src/shared/utils/apiAuth.ts`. Potok automatycznie odświeża JWT gdy w jego 30-dniowym okresie życia pozostało mniej niż 7 dni.

Sesja może również zakończyć się przed upływem 30 dni, ponieważ każdy Minter przechodzi przez `mintDashboardSessionToken` (czas wydania `iat` i identyfikator `jti`), a weryfikator sprawdza dwa ustawienia: `sessionsValidAfter`, ustawione przez zmianę hasła, tak aby każda sesja wystartowała przed zakończeniem weryfikacji (przeglądarka, która zmieniła hasło, otrzymuje nowe ciasteczko) oraz `revokedDashboardSessions`, do którego `POST /api/auth/logout` dodaje `jti` wylogowanej sesji. Sesje utworzone w starszej wersji nie są objęte żadnymi roszczeniami i pozostają ważne aż do pierwszej zmiany hasła. Jeśli nie można odczytać ustawień, sesja nie jest zaufana.

Niektóre trasy zarządzania akceptują** albo** tryb: cookie OR `Bearer <key>` gdy klucz API ma zakres `manage` (lub `admin`). To właśnie umożliwia przepływ pracy „konfigurowalny poprzez wywołania API ” dodany w wersji 3.8.

#### Opcjonalna bramka logowania OIDC (#6973)

Logowanie administratora pulpitu nawigacyjnego obsługuje również** wyrazić zgodę** OIDC (OpenID Connect) przepływ obok domyślnego hasła login — hasło login nigdy nie jest usuwane, a jedynie uzupełniane:

- Wyłączone, chyba że `settings.oidcEnabled === true`** I** wszystkie `oidcIssuer` / `oidcClientId` / `oidcClientSecret` są skonfigurowane (Ustawienia → Auth). w przeciwnym razie `GET /api/auth/oidc/login` zwraca `400`.
- `GET /api/auth/oidc/login` odkrywa `authorization_endpoint` z `/.well-known/openid-configuration` emitenta (wraca do `<issuer>/authorize`), buduje przekierowanie URI z przychodzącego żądania (`x-forwarded-proto` -aware) i przekierowuje do IdP z losowym `state` przechowywanym w pliku cookie `httpOnly` `oidc_state`.
- `GET /api/auth/oidc/callback` sprawdza poprawność `state`, wymienia kod autoryzacyjny i weryfikuje podpis tokena ID poprzez JWKS wydawcy (`jose`'s `createRemoteJWKSet`, buforowane na JWKS URI) za pomocą kontroli `issuer`/`audience`. Wstęp do panelu kontrolnego wymaga niepustej listy `oidcAllowedSubjects`, polityki `oidcAdmissionClaim` lub obu. Lista tematów pasuje `sub` lub `email` tylko wtedy, gdy `email_verified === true`. Opcjonalne zasady roszczeń przyjmują oddzieloną kropkami ścieżkę żądania tokenu identyfikatora (na przykład `realm_access.roles`) i tablicę akceptowanych wartości; rozwiązane roszczenie musi być tablicą ciągów znaków zawierającą co najmniej jedną akceptowaną wartość. Jeśli skonfigurowane są obie zasady, obie muszą przejść pomyślnie. roszczenia Missing/malformed nie zostają zamknięte i bez żadnej z zasad wywołanie zwrotne odmawia logowania (`not_configured`). Istniejące konfiguracje wyłącznie podmiotowe pozostają niezmienione.
- Keycloak zwykle odwzorowuje role domeny na tokeny dostępu, niekoniecznie tokeny ID. Aby wymagać roli dziedziny `admin`, skonfiguruj dla tego klienta narzędzie odwzorowujące protokół, które zawiera w swoim `realm_access.roles`** token ID** , a następnie ustaw `oidcAdmissionClaim` na `{ "path": "realm_access.roles", "values": ["admin"] }`. Sprawdź rzeczywiste żądanie tokenu identyfikacyjnego dla tego klienta przed włączeniem dostępu tylko do roli; aplikacja nie odczytuje ról tokenów dostępu. Odmowa tokenu po stronie dostawcy tożsamości może uzupełniać tę kontrolę po stronie aplikacji, ale jej nie zastępuje.
- W przypadku powodzenia generuje te same 30-dniowe problemy `auth_token` JWT związane z logowaniem do hasła (`src/app/api/auth/login/route.ts`) oraz oświadczenie `oidc: true`, które oznacza sposób otwarcia sesji. Pozostała część potoku sesji panelu kontrolnego (automatyczne odświeżanie, flagi plików cookie) pozostaje niezmieniona. — OIDC zastępuje jedynie sposób wybicia pliku cookie, a nie to, co zapewnia. Domyślnie zmiany w IdP roles/groups nie unieważniają istniejących sesji OmniRoute ; wylogowanie, zmiana hasła lub wygaśnięcie sesji nadal regulują ich czas życia. Zobacz [ponowną walidację sesji OIDC](#oidc-session-revalidation), aby to zmienić.
- Każde ustawienie `oidc*` (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) jest w `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings` odpowiada `400 PASSWORD_REQUIRED` chyba że ciało przenosi hasło zarządzania jako `currentPassword` (`401 PASSWORD_MISMATCH` gdy jest błędne). `oidcDisablePasswordLogin` odrzuca hasło _login_ (`POST /api/auth/login`), ale zachowuje przechowywany skrót hasła, a ponowne uwierzytelnienie nadal sprawdza `currentPassword` pod kątem niego.
- `corsOrigins` i `bruteForceProtection` są również w `SECURITY_IMPACTING_SETTINGS_KEYS` : rozluźnienie osłabia obronę logowania, więc pobierają to samo ponowne uwierzytelnienie `currentPassword` (karta Bezpieczeństwo prosi o to), a import JSON je usuwa.
- Każdy klucz polityki bezpieczeństwa — wpisy `SECURITY_IMPACTING_SETTINGS_KEYS`, każdy klucz `oidc*` i stan sesji pulpitu nawigacyjnego — to** tylko dla operatora** na `PATCH /api/settings`: klucz API o zakresie zarządzania lub token dostępu `oma_` jest odrzucany przez `403` nawet jeśli wysyła właściwe `currentPassword`, a odmowa jest kontrolowana jako `settings.update_failed` za pomocą `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` w `src/lib/api/operatorCredential.ts`). Zwykłe ustawienia (motyw, preferencje wyświetlania) można zapisać za pomocą klucza `manage` lub tokena dostępu `admin`. Każda mutacja samego `/api/settings` (i `/api/settings/require-login`) potrzebuje także zakresu tokena dostępu `admin` (`ADMIN_MUTATION_EXACT_PATHS` w `src/server/authz/accessScopes.ts`, dopasowanie dokładnej ścieżki); `GET` pozostaje `read`, a inne podtrasy `/api/settings/*` (proxy, domyślne kombinacje, aliasy modeli, kompresja, usuwanie…) zachowują zakres `write` wywnioskowany z metody, z wyjątkiem proxy, które otrzymuje nowy adres i zachowuje zapisane poświadczenia (`src/lib/api/savedCredentialAddress.ts`), które potrzebuje `admin`.
- `POST /api/settings/import-json` pomija to ponowne uwierzytelnienie, więc przed zapisaniem upuszcza każdy klucz w `IMPORT_STRIPPED_SETTINGS_KEYS` (ten sam plik): hasło i `currentPassword`, każdy wpis `SECURITY_IMPACTING_SETTINGS_KEYS` i stan sesji panelu kontrolnego (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). Dlatego importowanie starszej kopii zapasowej nie może przywrócić sesji, której zmiana hasła lub wylogowanie już się zakończyły.

#### Ponowna weryfikacja sesji OIDC

`oidcSessionRevalidationMinutes` (domyślnie `0` = wyłączone, co najwyżej `1440`) powoduje, że OmniRoute ponownie pyta dostawcę tożsamości, czy sesja panelu OIDC może być kontynuowana. `15` to rozsądny początek. Ustaw to za pomocą `PATCH /api/settings`. Potrzebuje `STORAGE_ENCRYPTION_KEY`; bez jednego żądanie kończy się niepowodzeniem z `OIDC_REVALIDATION_ENCRYPTION_REQUIRED`. Nie ma to wpływu na sesje haseł i kluczy oraz tokeny OIDC w `/v1/*`.

**Jak to działa.** Podczas logowania token odświeżania jest przechowywany na serwerze w postaci zaszyfrowanej, w zapisie tej sesji. Nigdy nie jest umieszczany w pliku cookie, dzienniku ani odpowiedzi API. Po upływie tego czasu kolejne żądanie od osoby korzystającej z panelu uruchamia standardowe wywołanie `grant_type=refresh_token` (`src/lib/auth/oidcSessionRevalidation.ts`). Żądania równoległe współdzielą jedno wywołanie, a przed kontynuacją sesji zapisywany jest obrócony token odświeżania.

| Odpowiedź dostawcy                                                                                                       | Wynik                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sukces, z tokenem ID dla tego samego `iss` i `sub`, który spełnia zasady wstępu                                          | Sesja trwa                                                                                                                                                                              |
| Sukces bez tokena ID                                                                                                     | Sesja jest kontynuowana, jeśli bieżąca lista dozwolonych nadal odpowiada tematowi lub zweryfikowanemu adresowi e-mail zapisanemu podczas logowania;** role nie są ponownie sprawdzane** |
| Nieprawidłowy token ID, inny użytkownik lub użytkownik, który nie przeszedł już wstępu                                   | Sesja się kończy                                                                                                                                                                        |
| `invalid_grant`                                                                                                          | Sesja się kończy                                                                                                                                                                        |
| Przekroczenie limitu czasu, błąd sieci, 5xx lub inny błąd, taki jak `invalid_client` (nieprawidłowy klucz tajny klienta) | Ponawiane co minutę; sesja kończy się po kolejnych 10 minutach                                                                                                                          |

Zakończona sesja jest odrzucana wszędzie tam, gdzie akceptowany jest plik cookie i jest kontrolowana jako `auth.oidc.session_ended` z `reason` i `sessionFingerprint`. Kiedy zmiana ustawień kończy kilka sesji na raz, w jednym wierszu zamiast odcisku palca znajduje się ich `count`.

**Opóźnienie w odwołaniu.** Użytkownik usunięty u dostawcy może dalej korzystać z dashboardu do czasu kolejnej kontroli, a więc maksymalnie przez okres. Jeśli z dostawcą nie można się skontaktować lub karta tylko odpytuje, limitem jest interwał plus 10 minut. Nadal obowiązuje normalny czas trwania sesji: w tym trybie sesję można zakończyć jedynie wcześniej.

**Ograniczenia i skutki uboczne:**

- **Wymagane odświeżenie tokena.** Jeśli dostawca nie zwróci żadnego, logowanie nie powiedzie się za pomocą `oidc_error=no_refresh_token` zamiast otwierać sesję, której nie można sprawdzić. Niektórzy dostawcy potrzebują `offline_access` w `oidcScopes`. Taki token może przetrwać sesję SSO dostawcy, zatem wylogowanie się w nim może nie zakończyć sesji OmniRoute. Ustaw `oidcSessionRevalidationMinutes` krótszy niż czas życia tokena odświeżania dostawcy; w przeciwnym razie każdy czek spełnia wygasły token i kończy sesję.
- **Role wymagają odświeżonego tokena ID.** OpenID Connect pozwala dostawcy na pominięcie tego. Następnie sprawdzany jest koniec dotacji i aktualna lista dozwolonych subject/verified-email jest stosowana do tematu i zweryfikowanego adresu e-mail zapisanego przy logowaniu, ale usunięta rola nie jest zauważana. Odświeżony token ID, któremu brakuje roszczenia lub zweryfikowanego adresu e-mail, który czyta Twoja reguła wstępu, nie przechodzi go, a sesja kończy się.
- **Bezczynne zakładki.** Odświeżenie może być liczone jako aktywność u dostawcy. Wywołuje je tylko otwarcie strony lub żądanie w ciągu minuty od wprowadzenia wskaźnika lub klawiatury. Pulpit nawigacyjny sygnalizuje wprowadzenie danych za pomocą krótkotrwałego pliku cookie `omniroute_active`, który nic nie daje. Karta pozostawiona otwarta kontynuuje odpytywanie, ale jest odrzucana po upływie interwału plus 10 minut. Kiedy dana osoba wróci, następuje sprawdzenie i sesja jest kontynuowana, jeśli zakończy się pomyślnie. Po nieudanej kontroli termin ten jest ostateczny.
- **Włączanie trybu** kończy istniejące sesje OIDC, ponieważ nie mają zapisanego tokena odświeżania. Sesje otwarte w wersji bez tej funkcji nie mają znaku `oidc` i nie można ich odróżnić od sesji haseł: trwają do wylogowania, zmiany hasła lub wygaśnięcia. Podczas gdy jedna jest używana, przedłużenie sesji przesuwanej przesuwa jej wygaśnięcie do przodu, chyba że `DASHBOARD_SESSION_MAX_AGE_HOURS` ustawi krótszy limit bezwzględny. Zmień hasło zarządzania, aby je natychmiast zakończyć. Włączenie trybu jest odrzucane, gdy logowanie za pomocą hasła jest wyłączone, ponieważ istniejące sesje OIDC kończą się, a następne logowanie będzie zależeć od zwrócenia przez dostawcę tokena odświeżania.
- **Wyłączanie trybu** usuwa wszystkie zapisane tokeny odświeżania. Wylogowanie, zmiana hasła i koniec sesji również je usuwają. Wygasły rekord jest usuwany podczas zapisu następnej sesji lub zaplanowanego czyszczenia (co 6 godzin), w zależności od tego, co nastąpi wcześniej.
- **Zmiana `oidcIssuer` lub `oidcClientId`** kończy sesje, których to dotyczy, podczas następnej kontroli. Token nigdy nie jest wysyłany do nowego dostawcy.
- **Zmiana hasła zarządzającego** z sesji OIDC również wylogowuje tę przeglądarkę. Musi ponownie zalogować się przez dostawcę.
- **Wylogowanie jest lokalne.** Usuwa zapisany token, ale nie unieważnia go u dostawcy.
- **Kopie zapasowe.** Pełna kopia zapasowa bazy danych zawiera zaszyfrowane tokeny, podobnie jak inne przechowywane dane uwierzytelniające. Część JSON eksportu nie.

#### Opcjonalne logowanie dwuskładnikowe TOTP (#16619)

Zarejestrowano w Ustawieniach → Bezpieczeństwo; wyłączony, dopóki operator go nie włączy (`src/server/auth/dashboardMfa.ts`).

- **Co obejmuje:** hasło login (`POST /api/auth/login`, które następnie potrzebuje `POST /api/auth/mfa/verify`) i `omniroute connect` (`POST /api/cli/connect`, które odmawia wymiany samego hasła i przyjmuje kod jako `totp`).
- **Czego nie obejmuje:** Logowanie OIDC / SSO (`/api/auth/oidc/callback`) nie wymaga OmniRoute TOTP. Opiera się na drugim czynniku dostawcy tożsamości, więc wymuszaj MFA w IdP jeśli OIDC jest włączone.
- **Powrót do zdrowia** (zagubione urządzenie, brak kodów odzyskiwania lub czynnik, którego nie można już zweryfikować, na przykład po zmianie `STORAGE_ENCRYPTION_KEY` ):
  1. Zrestartuj serwer za pomocą `OMNIROUTE_DISABLE_MFA=true`.
  2. Na samym hoście (peer pętli zwrotnej i pętla zwrotna `Host`, np. `http://localhost:20128`) zaloguj się przy użyciu hasła. Drugi czynnik jest pomijany tylko dla tego pochodzenia; każde inne pochodzenie nadal potrzebuje kodu.
  3. W Ustawieniach → Bezpieczeństwo → Wyłącz wprowadź hasło i pozostaw kod pusty. `POST /api/auth/mfa/disable` akceptuje treść bez `code` tylko wtedy, gdy zmienna jest ustawiona i żądanie pochodzi od hosta; nadal wymaga sesji pulpitu nawigacyjnego i bieżącego hasła i jest kontrolowany jako `auth.mfa.disabled` za pomocą `secondFactor: "recovery_switch"`.
  4. Usuń ustawienie `OMNIROUTE_DISABLE_MFA`, uruchom ponownie i zarejestruj się ponownie, jeśli zajdzie taka potrzeba.

## Klasy tras

`src/server/authz/types.ts` definiuje trzy klasy; każda trasa, której nie można sklasyfikować deterministycznie, wraca do `MANAGEMENT`.

| Klasa        | Opis                                                                                                                                                        | Wymagane uwierzytelnienie                                                     |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `PUBLIC`     | Wyraźnie bezpieczne trasy — logowanie, wylogowanie, status, stan zdrowia, ładowanie początkowe.                                                             | Nic                                                                           |
| `CLIENT_API` | Punkty końcowe obsługujące model — `/api/v1/*`, `/api/v1beta/*` oraz aliasy `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Klucz okaziciela, gdy włączona jest efektywna flaga funkcji `REQUIRE_API_KEY` |
| `MANAGEMENT` | Strony pulpitu nawigacyjnego, ustawienia, dostawcy, klucze, punkty końcowe administracyjne i diagnostyczne.                                                 | Sesja pulpitu nawigacyjnego OR Bearer z zakresem `manage`                     |

Kilka działań `MANAGEMENT` to** tylko dla operatora** : klucz `manage` nie wystarczy. Eksportowanie przechowywanych poświadczeń (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), przywracanie kopii zapasowej danych na żywo (`POST /api/db-backups/import` łącznie z `dryRun=true`, `POST /api/db-backups` przywracanie według id, `POST /api/settings/import-json`), niszczenie punktów przywracania ( czyszczenie `DELETE /api/db-backups` i `PATCH /api/db-backups`, ponieważ przechowywanie utrzymuje się, powoduje automatyczne czyszczenie po każdej kopii zapasowej) wymaga sesji pulpitu nawigacyjnego, lokalnego tematu CLI lub wyłączenia logowania. Wydawanie tokena synchronizacji (`POST /api/sync/tokens`) i wybijanie tokena dostępu CLI `admin` `POST /api/cli/tokens`) wymaga sesji dashboardu lub lokalnego podmiotu CLI w każdym trybie logowania. Klucze API o dowolnym zakresie i tokeny dostępu `oma_` nie są poświadczeniami operatora: otrzymują `403` gdy jest to wymagane. Czek żyje w `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). Zmiana ustawień logowania również jest dostępna tylko dla operatora: `POST /api/settings/require-login` (ustaw hasło zarządzania / przełącz `requireLogin`) akceptuje tylko te poświadczenia, gdy hasło istnieje. — okno ładowania początkowego (jeszcze nie ma jeszcze hasła) pozostaje niezmienione —, a sesja pulpitu nawigacyjnego musi wysłać `currentPassword`, aby zastąpić hasło lub wyłączyć logowanie (`403` gdy go brakuje lub jest nieprawidłowe, kontrolowane jako `settings.update_failed`). Lokalne CLI i instancja z wyłączonym logowaniem zachowują ścieżkę odzyskiwania i mogą ustawić hasło bez niej, ponieważ oba są powiązane z hostem będącym właścicielem katalogu danych.

Nowe hasło kończy sesje dashboardu i wydane przed nim tokeny synchronizacji. Przywracanie starszej kopii zapasowej powoduje przywrócenie hasła, sesji i tokenów synchronizacji w stanie, w jakim były w momencie jej utworzenia.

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
- **`clientApiPolicy`** (`policies/clientApi.ts`) — wyodrębnia nośnik, sprawdza poprawność poprzez `validateApiKey()`. Przechodzi do anonimowego tylko wtedy, gdy efektywna flaga funkcji `REQUIRE_API_KEY` jest wyłączona. Efektywna flaga jest rozpoznawana poprzez `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`), więc flagi funkcji pulpitu nawigacyjnego i zmienne środowiskowe spójnie regulują `/api/v1/*`, `/api/v1beta/*` i aliasy; awarie programu rozpoznawania nazw nie są zamknięte. Zezwala na żądania sesji pulpitu nawigacyjnego na trasach API klienta (w tym `/api/v1/models`, używanego przez katalog modeli pulpitu nawigacyjnego). Kiedy Entra ID SSO jest włączona, nośnik będący strukturalnie tokenem Entra (trzy segmenty base64url, `RS*` alg, `kid`) jest obsługiwany przez gałąź SSO** zanim** `validateApiKey()` i jego werdykt jest ostateczny. — nigdy nie przechodzi do ścieżki klucza API ani gałęzi degradującej do anonimowej, więc awaria dostawcy tożsamości nie może stać się otwartym dostępem. Nie ma to wpływu na statyczne klucze API. Zobacz [Entra ID SSO](../security/ENTRA_SSO.md).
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

Trasy tylko do odczytu są publiczne** tylko** dla bezpiecznych metod. Uwaga: `classifyRoute()` wyklucza `/api/v1/*` i `/api/v1beta/*` z PUBLIC zastępczego — są to zawsze `CLIENT_API` więc nadal obowiązuje polityka klucza na okaziciela.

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
