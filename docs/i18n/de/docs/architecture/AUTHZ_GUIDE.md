# Authorization Guide (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Quelle der Wahrheit:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute verfügt über eine routenbewusste Autorisierungspipeline, die jede API Anfrage steuert. Klassifizierung ist** deterministisch** Und** Fail-Closed** — Alles, was nicht klassifiziert werden kann, endet als `MANAGEMENT` und erfordert ein Sitzungs- oder Management-Token. Auf dieser Seite wird das Modell für Ingenieure erläutert, die Routen verwalten oder neue Endpunkte entwerfen.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> Quelle: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Zwei Authentifizierungsmodi

### 1. API-Schlüssel (Inhaber)

Wird für den OpenAI/Anthropic/Gemini-compatible Client APIs und einige Verwaltungsrouten verwendet, wenn der Schlüssel den `manage`-Bereich hat.

```
Authorization: Bearer <api-key>
```

Von `isValidApiKey()` / `extractApiKey()` in `src/sse/services/auth.ts` validiert und über `src/shared/utils/apiAuth.ts` erneut exportiert. Der Validator akzeptiert auch die `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` Env-Variablen als dauerhafte Passthrough-Schlüssel (Problem #1350).

### 2. Dashboard-Sitzung (auth_token Cookie)

Für Dashboard-Seiten und Admin-Vorgänge.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

Ein Cookie ist nur dann eine Sitzung, wenn die JWT dies überprüft** Und** trägt `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Jeder Verbraucher des Cookies (Dashboard Route Guard (`isDashboardSessionAuthenticated()`), authz Pipeline Refresh, WebSocket Handshake, Live Server, `/api/settings/require-login`, `/api/auth/status`) durchläuft diesen Helfer. Andere mit `JWT_SECRET` signierte JWTs existieren — die Cursor CLI Passthrough prägen `iss "omniroute" / aud "cursor-cli"` Tokens für Schlüsselinhaber — und sind niemals Sitzungen (#13298).

Verifiziert durch `isDashboardSessionAuthenticated()` in `src/shared/utils/apiAuth.ts`. Die Pipeline aktualisiert den JWT automatisch, wenn in seiner 30-tägigen Lebensdauer weniger als 7 Tage übrig sind.

Eine Sitzung kann auch vor Ablauf der 30 Tage enden, da jeder Minter `mintDashboardSessionToken` durchläuft (eine Ausgabezeit `iat` und eine ID `jti`) und der Verifizierer zwei Einstellungen überprüft: `sessionsValidAfter`, der durch eine Passwortänderung festgelegt wird, sodass jede Sitzung ausgegeben wird, bevor die Überprüfung beendet wird (der Browser, der das Passwort geändert hat, erhält ein neues Cookie), und `revokedDashboardSessions`, zu dem `POST /api/auth/logout` den `jti` der abgemeldeten Sitzung hinzufügt. Sitzungen, die von einer älteren Version erstellt wurden, haben keinen Anspruch und bleiben bis zur ersten Passwortänderung gültig. Wenn die Einstellungen nicht gelesen werden können, ist die Sitzung nicht vertrauenswürdig.

Einige Verwaltungsrouten akzeptieren dies** entweder** Modus: Cookie OR `Bearer <key>` wenn der API Schlüssel den Gültigkeitsbereich `manage` (oder `admin`) hat. Dies ermöglicht den in Version 3.8 hinzugefügten Workflow „Konfigurierbar über API-Aufrufe“.

#### Optionales OIDC-Login-Gate (#6973)

Die Dashboard-Administratoranmeldung unterstützt auch eine** Opt-in** OIDC (OpenID Connect) fließt neben dem Standard-Passwort-Login ein. —-Passwort-Login wird niemals entfernt, sondern nur ergänzt:

- Deaktiviert, sofern `settings.oidcEnabled === true`** Und** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` sind alle konfiguriert (Einstellungen → Auth). Andernfalls gibt `GET /api/auth/oidc/login` `400` zurück.
- `GET /api/auth/oidc/login` erkennt den `authorization_endpoint` aus dem `/.well-known/openid-configuration` des Ausstellers (greift auf `<issuer>/authorize` zurück), erstellt den Umleitungs- URI aus der eingehenden Anfrage (`x-forwarded-proto` -aware) und leitet zum IdP mit einem zufälligen `state` weiter, der in einem `httpOnly` `oidc_state` Cookie gespeichert ist.
- `GET /api/auth/oidc/callback` validiert `state`, tauscht den Autorisierungscode aus und überprüft die Signatur des ID Tokens über den JWKS des Ausstellers (`jose`'s `createRemoteJWKSet`, zwischengespeichert pro JWKS URI) mit `issuer`/`audience`-Prüfungen. Für die Dashboard-Zulassung ist eine nicht leere `oidcAllowedSubjects` Liste, eine `oidcAdmissionClaim` Richtlinie oder beides erforderlich. Die Themenliste stimmt nur `sub` oder `email` überein, wenn `email_verified === true`. Die optionale Anspruchsrichtlinie verwendet einen durch Punkte getrennten ID-Token-Anspruchspfad (z. B. `realm_access.roles`) und ein Array akzeptierter Werte. Der aufgelöste Anspruch muss ein Array von Zeichenfolgen sein, die mindestens einen akzeptierten Wert enthalten. Wenn beide Richtlinien konfiguriert sind, müssen beide bestehen. Missing/malformed-Ansprüche werden nicht geschlossen, und ohne eine der beiden Richtlinien verweigert der Rückruf die Anmeldung (`not_configured`). Bestehende Nur-Subjekt-Konfigurationen bleiben unverändert bestehen.
- Keycloak ordnet Realm-Rollen normalerweise Zugriffstokens zu, nicht unbedingt ID Tokens. Um die Realm-Rolle `admin` zu erfordern, konfigurieren Sie einen Protokoll-Mapper für diesen Client, der `realm_access.roles` in seinen Client einschließt**ID-Token** , dann setze `oidcAdmissionClaim` auf `{ "path": "realm_access.roles", "values": ["admin"] }`. Überprüfen Sie den tatsächlichen ID-Token-Anspruch für diesen Client, bevor Sie die Nur-Rollen-Zulassung aktivieren. Die Anwendung liest keine Zugriffstoken-Rollen. Die IdP-seitige Token-Ablehnung kann diese anwendungsseitige Prüfung ergänzen, ersetzt sie jedoch nicht.
- Bei Erfolg prägt es die gleichen 30-Tage `auth_token` JWT-Passwort-Anmeldeprobleme (`src/app/api/auth/login/route.ts`) sowie einen `oidc: true` Anspruch, der angibt, wie die Sitzung geöffnet wurde. Der Rest der Dashboard-Sitzungspipeline (automatische Aktualisierung, Cookie-Flags) bleibt unverändert. — OIDC ersetzt nur die Art und Weise, wie das Cookie erstellt wird, nicht, was es gewährt. Standardmäßig machen Änderungen an IdP roles/groups bestehende OmniRoute-Sitzungen nicht ungültig. Abmeldung, Passwortrotation oder Sitzungsablauf bestimmen weiterhin ihre Lebensdauer. Um dies zu ändern, siehe [OIDC Sitzungserneuerung](#oidc-session-revalidation).
- Jede `oidc*` Einstellung (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) ist in `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings` antwortet `400 PASSWORD_REQUIRED` es sei denn, der Körper trägt das Verwaltungskennwort als `currentPassword` (`401 PASSWORD_MISMATCH` wenn es falsch ist). `oidcDisablePasswordLogin` lehnt das Passwort _login_ (`POST /api/auth/login`) ab, behält aber den gespeicherten Passwort-Hash und die erneute Authentifizierung vergleicht `currentPassword` weiterhin damit.
- `corsOrigins` und `bruteForceProtection` sind ebenfalls in `SECURITY_IMPACTING_SETTINGS_KEYS` enthalten: Eine Lockerung einer der beiden Methoden schwächt die Anmeldeabwehr, sodass sie die gleiche `currentPassword` Neuauthentifizierung durchführen (auf der Registerkarte „Sicherheit“ wird danach gefragt) und der JSON-Import sie verwirft.
- Jeder Sicherheitsrichtlinienschlüssel — die `SECURITY_IMPACTING_SETTINGS_KEYS` Einträge, jeder `oidc*` Schlüssel und der Dashboard-Sitzungsstatus — sind** Nur für den Betreiber** auf `PATCH /api/settings`: Ein API Schlüssel mit Verwaltungsbereich oder ein `oma_` Zugriffstoken wird mit `403` abgelehnt, selbst wenn das richtige `currentPassword` gesendet wird, und die Ablehnung wird als `settings.update_failed` mit `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` in `src/lib/api/operatorCredential.ts`) geprüft. Gewöhnliche Einstellungen (Design, Anzeigeeinstellungen) bleiben für einen `manage` Schlüssel oder ein `admin` Zugriffstoken beschreibbar. Jede Mutation von `/api/settings` selbst (und von `/api/settings/require-login`) benötigt auch den `admin`-Zugriffstoken-Bereich (`ADMIN_MUTATION_EXACT_PATHS` in `src/server/authz/accessScopes.ts`, exakte Pfadübereinstimmung); `GET` bleibt `read` und die anderen `/api/settings/*`-Unterrouten (Proxys, Combo-Standardeinstellungen, Modellaliase, Komprimierung, Bereinigungen …) behalten den von der Methode abgeleiteten `write`-Bereich, mit Ausnahme eines Proxys, der eine neue Adresse erhält und seine gespeicherten Anmeldeinformationen (`src/lib/api/savedCredentialAddress.ts`) behält, der `admin` benötigt.
- `POST /api/settings/import-json` überspringt diese erneute Authentifizierung und löscht daher vor dem Schreiben jeden Schlüssel in `IMPORT_STRIPPED_SETTINGS_KEYS` (dieselbe Datei): das Passwort und `currentPassword`, jeden `SECURITY_IMPACTING_SETTINGS_KEYS` Eintrag und den Dashboard-Sitzungsstatus (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). Das Importieren eines älteren Backups kann daher eine Sitzung nicht wiederbeleben, die durch eine Passwortänderung oder eine Abmeldung bereits beendet wurde.

#### Erneute Validierung OIDC Sitzung

`oidcSessionRevalidationMinutes` (standardmäßig `0` = aus, höchstens `1440`) veranlasst OmniRoute den Identitätsanbieter erneut zu fragen, ob eine OIDC-Dashboard-Sitzung fortgesetzt werden darf. `15` ist ein vernünftiger Anfang. Stellen Sie es mit `PATCH /api/settings` ein. Es braucht `STORAGE_ENCRYPTION_KEY`; Ohne eine schlägt die Anfrage mit `OIDC_REVALIDATION_ENCRYPTION_REQUIRED` fehl. Passwort- und Passkey-Sitzungen sowie OIDC-Tokens auf `/v1/*` sind nicht betroffen.

**Wie es funktioniert.** Bei der Anmeldung wird das Aktualisierungstoken verschlüsselt im Datensatz dieser Sitzung auf dem Server gespeichert. Es wird niemals in ein Cookie, ein Protokoll oder eine API-Antwort eingefügt. Sobald das Intervall abgelaufen ist, löst die nächste Anfrage einer Person, die das Dashboard verwendet, einen Standard `grant_type=refresh_token`-Aufruf (`src/lib/auth/oidcSessionRevalidation.ts`) aus. Parallele Anfragen teilen sich einen Aufruf und ein rotiertes Aktualisierungstoken wird gespeichert, bevor die Sitzung fortgesetzt wird.

| Antwort des Anbieters                                                                                                | Ergebnis                                                                                                                                                                                                                        |
| -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Erfolgreich, mit einem ID Token für dasselbe `iss` und `sub`, das die Zulassungsregeln erfüllt                       | Die Sitzung wird fortgesetzt                                                                                                                                                                                                    |
| Erfolg ohne ID-Token                                                                                                 | Die Sitzung wird fortgesetzt, wenn die aktuelle Zulassungsliste immer noch mit dem Betreff oder der bestätigten E-Mail-Adresse übereinstimmt, die bei der Anmeldung gespeichert wurde.** Rollen werden nicht erneut überprüft** |
| Ein ungültiges ID Token, ein anderer Benutzer oder ein Benutzer, der die Zulassung nicht mehr besteht                | Die Sitzung endet                                                                                                                                                                                                               |
| `invalid_grant`                                                                                                      | Die Sitzung endet                                                                                                                                                                                                               |
| Zeitüberschreitung, Netzwerkfehler, 5xx oder ein anderer Fehler wie `invalid_client` (ein falsches Client-Geheimnis) | Jede Minute erneut versucht; Die Sitzung endet nach weiteren 10 Minuten                                                                                                                                                         |

Eine beendete Sitzung wird überall dort abgelehnt, wo das Cookie akzeptiert wird, und wird als `auth.oidc.session_ended` mit `reason` und `sessionFingerprint` geprüft. Wenn eine Einstellungsänderung mehrere Sitzungen gleichzeitig beendet, trägt eine Zeile ihren `count` anstelle eines Fingerabdrucks.

**Widerrufsverzögerung.** Ein beim Provider entfernter Benutzer kann das Dashboard bis zur nächsten Prüfung, also bis zum Intervall weiter nutzen. Wenn der Anbieter nicht erreichbar ist oder die Registerkarte nur abfragt, beträgt die Grenze das Intervall plus 10 Minuten. Es gilt weiterhin die normale Sitzungsdauer: In diesem Modus kann eine Sitzung nur früher beendet werden.

**Grenzen und Nebenwirkungen:**

- **Aktualisierungstoken erforderlich.** Wenn der Anbieter keine zurückgibt, schlägt die Anmeldung mit `oidc_error=no_refresh_token` fehl, anstatt eine Sitzung zu öffnen, die nicht überprüft werden kann. Einige Anbieter benötigen `offline_access` in `oidcScopes`. Ein solches Token überdauert möglicherweise die eigene SSO Sitzung des Anbieters, sodass die OmniRoute-Sitzung möglicherweise nicht durch die Abmeldung dort beendet wird. Setzen Sie `oidcSessionRevalidationMinutes` auf einen kürzeren Wert als die Lebensdauer des Aktualisierungstokens des Anbieters. andernfalls trifft jede Prüfung auf ein abgelaufenes Token und beendet die Sitzung.
- **Rollen benötigen ein aktualisiertes ID Token.** OpenID Connect kann ein Anbieter darauf verzichten. Dann wird das Ende der Bewilligung noch geprüft und die aktuelle subject/verified-email Zulassungsliste auf den Betreff angewendet und die verifizierte E-Mail bei der Anmeldung gespeichert, eine entfernte Rolle wird jedoch nicht bemerkt. Ein aktualisiertes ID Token, dem der Anspruch oder die verifizierte E-Mail-Adresse fehlt, die Ihre Zulassungsregel vorsieht, besteht ihn nicht und die Sitzung endet.
- **Leerlauf-Tabs.** Eine Aktualisierung kann als Aktivität beim Anbieter gelten. Nur das Öffnen einer Seite oder eine Anfrage innerhalb einer Minute nach einer Zeiger- oder Tastatureingabe löst einen solchen Fehler aus. Das Dashboard signalisiert Eingaben mit dem kurzlebigen `omniroute_active` Cookie, das nichts gewährt. Wenn eine Registerkarte geöffnet bleibt, wird die Abfrage fortgesetzt, aber nach Ablauf des Intervalls plus 10 Minuten abgelehnt. Wenn die Person zurückkommt, wird die Prüfung durchgeführt und die Sitzung fortgesetzt, wenn sie erfolgreich ist. Nach einer fehlgeschlagenen Prüfung ist diese Frist endgültig.
- **Modus einschalten** Beendet bestehende OIDC-Sitzungen, da sie kein gespeichertes Aktualisierungstoken haben. Sitzungen, die von einer Version ohne diese Funktion geöffnet wurden, haben keine `oidc` Markierung und können nicht von Passwortsitzungen unterschieden werden: Sie dauern bis zur Abmeldung, einer Passwortänderung oder bis zum Ablauf. Während eine Sitzung weiterhin verwendet wird, verschiebt die gleitende Sitzungsverlängerung ihren Ablauf nach vorne, es sei denn, `DASHBOARD_SESSION_MAX_AGE_HOURS` legt ein kürzeres absolutes Limit fest. Ändern Sie das Verwaltungskennwort, um sie sofort zu beenden. Das Einschalten des Modus wird abgelehnt, während die Kennwortanmeldung deaktiviert ist, da die vorhandenen OIDC Sitzungen enden und die nächste Anmeldung davon abhängt, dass der Anbieter ein Aktualisierungstoken zurückgibt.
- **Ausschalten des Modus** löscht alle gespeicherten Aktualisierungstoken. Durch Abmelden, eine Passwortänderung und das Ende einer Sitzung werden diese ebenfalls gelöscht. Ein abgelaufener Datensatz wird beim nächsten Schreibvorgang oder bei der geplanten Bereinigung (alle 6 Stunden) entfernt, je nachdem, was zuerst eintritt.
- **Ändern `oidcIssuer` oder `oidcClientId`** beendet die betroffenen Sitzungen bei der nächsten Prüfung. Der Token wird nie an den neuen Anbieter gesendet.
- **Ändern des Verwaltungspassworts** Aus einer OIDC Sitzung meldet sich auch dieser Browser ab. Es muss sich erneut über den Anbieter anmelden.
- **Die Abmeldung erfolgt lokal.** Es löscht den gespeicherten Token, widerruft ihn jedoch nicht beim Anbieter.
- **Backups.** Eine vollständige Datenbanksicherung enthält die verschlüsselten Token sowie andere gespeicherte Anmeldeinformationen. Der JSON Teil eines Exports gilt nicht.

#### Optionale TOTP Zwei-Faktor-Anmeldung (#16619)

Registriert über Einstellungen → Sicherheit; ausgeschaltet, bis der Bediener es einschaltet (`src/server/auth/dashboardMfa.ts`).

- **Was es umfasst:** Passwort-Login (`POST /api/auth/login`, das dann `POST /api/auth/mfa/verify` benötigt) und `omniroute connect` (`POST /api/cli/connect`, das einen Nur-Passwort-Austausch ablehnt und den Code als `totp` annimmt).
- **Was nicht abgedeckt ist:** OIDC / SSO-Anmeldung (`/api/auth/oidc/callback`) wird nicht nach dem OmniRoute TOTP gefragt. Es basiert auf dem zweiten Faktor des Identitätsanbieters. Erzwingen Sie daher MFA im IdP, wenn OIDC aktiviert ist.
- **Erholung** (verlorenes Gerät, keine Wiederherstellungscodes mehr vorhanden oder ein Faktor, der nicht mehr überprüft werden kann, beispielsweise nachdem sich `STORAGE_ENCRYPTION_KEY` geändert hat):
  1. Starten Sie den Server mit `OMNIROUTE_DISABLE_MFA=true` neu.
  2. Melden Sie sich auf dem Host selbst (Loopback-Peer und Loopback- `Host`, z. B. `http://localhost:20128`) mit dem Kennwort an. Der zweite Faktor wird nur für diesen Ursprung übersprungen; Jeder andere Ursprung benötigt weiterhin den Code.
  3. Geben Sie in den Einstellungen → Sicherheit → Deaktivieren das Passwort ein und lassen Sie den Code leer. `POST /api/auth/mfa/disable` akzeptiert einen Body ohne `code` nur, solange die Variable gesetzt ist und die Anfrage vom Host kommt; Es erfordert weiterhin die Dashboard-Sitzung und das aktuelle Passwort und wird als `auth.mfa.disabled` mit `secondFactor: "recovery_switch"` geprüft.
  4. Deaktivieren Sie `OMNIROUTE_DISABLE_MFA`, starten Sie neu und registrieren Sie sich bei Bedarf erneut.

## Routenklassen

`src/server/authz/types.ts` definiert drei Klassen; Jede Route, die nicht deterministisch klassifiziert werden kann, fällt auf `MANAGEMENT` zurück.

| Klasse       | Beschreibung                                                                                                                                           | Authentifizierung erforderlich                                                    |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| `PUBLIC`     | Ausdrücklich sichere Routen —-Anmeldung, Abmeldung, Status, Gesundheit, Onboarding-Bootstrap.                                                          | Keiner                                                                            |
| `CLIENT_API` | Modellbedienende Endpunkte — `/api/v1/*`, `/api/v1beta/*`, plus Aliase `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Inhaberschlüssel, wenn das effektive `REQUIRE_API_KEY`-Feature-Flag aktiviert ist |
| `MANAGEMENT` | Dashboard-Seiten, Einstellungen, Anbieter, Schlüssel, Verwaltungs- und Diagnoseendpunkte.                                                              | Dashboard-Sitzung OR Träger mit `manage`-Bereich                                  |

Ein paar `MANAGEMENT`-Aktionen sind** Nur für den Betreiber** : Ein `manage`-Schlüssel reicht nicht aus. Das Exportieren gespeicherter Anmeldeinformationen (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), das Wiederherstellen einer Sicherung über die Live-Daten (`POST /api/db-backups/import` einschließlich `dryRun=true`, `POST /api/db-backups`-Wiederherstellung nach ID, `POST /api/settings/import-json`), das Zerstören von Wiederherstellungspunkten (`DELETE /api/db-backups`-Bereinigung und `PATCH /api/db-backups` da die Beibehaltung die automatische Bereinigung nach jeder Sicherung antreibt) erfordern eine Dashboard-Sitzung, den lokalen CLI-Betreff oder die Deaktivierung der Anmeldung. Für die Ausgabe eines Synchronisierungstokens (`POST /api/sync/tokens`) und das Prägen eines `admin` CLI Zugriffstokens (`POST /api/cli/tokens`) ist in jedem Anmeldemodus eine Dashboard-Sitzung oder der lokale CLI Betreff erforderlich. API Schlüssel jeglichen Gültigkeitsbereichs und `oma_` Zugriffstoken sind keine Bedieneranmeldeinformationen: Sie erhalten `403` wann immer eine erforderlich ist. Der Scheck befindet sich in `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). Das Ändern der Anmeldeeinstellungen ist ebenfalls nur für den Bediener möglich: `POST /api/settings/require-login` (Verwaltungskennwort festlegen / `requireLogin` umschalten) akzeptiert nur diese Anmeldeinformationen, sobald ein Kennwort vorhanden ist — das Bootstrap-Fenster für die erste Ausführung (noch kein Kennwort) bleibt unverändert. — und eine Dashboard-Sitzung müssen `currentPassword` senden, um das Kennwort zu ersetzen oder die Anmeldung zu deaktivieren (`403` wenn es fehlt oder falsch ist, wird als `settings.update_failed` geprüft). Der lokale CLI und eine Instanz mit deaktivierter Anmeldung behalten den Wiederherstellungspfad und können ohne diesen ein Kennwort festlegen, da beide an den Host gebunden sind, der das Datenverzeichnis besitzt.

Ein neues Passwort beendet die Dashboard-Sitzungen und die davor ausgegebenen Synchronisierungstoken. Durch die Wiederherstellung eines älteren Backups werden das Passwort, die Sitzungen und die Synchronisierungs-Tokens wiederhergestellt, so wie sie waren, als sie erstellt wurden.

## Pipeline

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

Vertrauenswürdige interne Header (definiert in `src/server/authz/headers.ts`) sind** von eingehenden Anfragen ausgeschlossen** Vor der Klassifizierung können — Clients `x-omniroute-auth-*` nicht vorab ausfüllen, um sich als Subjekt auszugeben.

### Policenverträge

Jede Routenklasse hat eine Richtlinie in `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) — gibt immer `allow({ kind: "anonymous", id: "anonymous" })` zurück.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — extrahiert Bearer und validiert über `validateApiKey()`. Fällt nur dann auf „Anonym“ durch, wenn das effektive `REQUIRE_API_KEY` Feature-Flag deaktiviert ist. Das effektive Flag wird durch `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) aufgelöst, sodass Dashboard-Feature-Flags und Umgebungsvariablen `/api/v1/*`, `/api/v1beta/*` und Aliase konsistent steuern. Resolver-Ausfälle schlagen fehl. Ermöglicht Dashboard-Sitzungsanfragen auf Client- API Routen (einschließlich `/api/v1/models`, das vom Dashboard-Modellkatalog verwendet wird). Wenn Entra ID SSO aktiviert ist, wird ein Bearer, der strukturell ein Entra-Token ist (drei base64url-Segmente, `RS*` alg, `kid`), vom SSO Zweig verarbeitet** vor** `validateApiKey()` und sein Urteil ist endgültig — es fällt niemals auf den API-Schlüsselpfad oder den Degrade-to-anonymous-Zweig durch, sodass ein Ausfall des Identitätsanbieters nicht zu offenem Zugriff werden kann. Statische API Schlüssel sind davon nicht betroffen. Siehe [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — akzeptiert Dashboard-Sitzungen, interne Modellsynchronisierungsanforderungen (abgeglichen mit `/api/providers/[name]/(sync-models|models)`) oder überspringt vollständig, wenn `isAuthRequired()` „false“ zurückgibt. Gibt 403 (`AUTH_001`) zurück, wenn ein Bearer-Token vorhanden, aber ungültig ist, andernfalls 401. Erzwingt außerdem die Route-Guard-Stufen (LOCAL_ONLY / ALWAYS_PROTECTED) vor jedem Authentifizierungszweig — siehe [Route Guard-Stufen](../security/ROUTE_GUARD_TIERS.md). LOCAL_ONLY Pfade in `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (heute: `/api/mcp/`) kann ohne Loopback zugegriffen werden, wenn der Bearer-Schlüssel den `manage`/`admin` -Bereich oder den engen `mcp:connect` Bereich (`hasMcpConnectOrManageScope`) trägt, oder mit einer authentifizierten Dashboard-Sitzung; Alle anderen LOCAL_ONLY -Pfade bleiben unabhängig vom Bereich strikt-Loopback.

Eine erfolgreiche Richtlinie gibt `AuthSubject` mit `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }` zurück. Downstream-Handler können es über `assertAuth(request, "CLIENT_API")` in `src/server/authz/assertAuth.ts` lesen, anstatt die Authentifizierungslogik erneut ausführen zu müssen.

## Liste öffentlicher Routen

`src/shared/constants/publicApiRoutes.ts` ist die explizite Allowlist:

Die Liste ist nach **Struktur** aufgeteilt, und diese Aufteilung ist sicherheitsrelevant (GHSA-74g9-q8f6-793h): Ein Präfix wird mit `startsWith()` abgeglichen und passt daher auch auf jeden angrenzenden Pfad, der dieselben führenden Zeichen enthält.  
`/api/usage/om-usage` als Präfix markierte `/api/usage/om-usage<anything>` als PUBLIC, und Next löst diesen Pfad zu `/api/usage/[connectionId]` auf — einem Handler ohne eigene Authentifizierung.

```ts
// Echte Teilbäume. Jeder Eintrag MUSS mit "/" enden (wird durch einen Unit-Test überprüft).
PUBLIC_API_ROUTE_PREFIXES = [
  "/api/auth/oidc/",
  "/api/v1/", // in classify als CLIENT_API behandelt, nicht als „öffentlich ohne Authentifizierung“
  "/api/oauth/",
  "/api/codex/connect/",
  "/api/telegram/",
  "/api/cursor-cli/",
];

// Einzelne Routen, die EXAKT abgeglichen werden (mit oder ohne abschließenden Schrägstrich).
PUBLIC_API_ROUTES_EXACT = new Set([
  "/api/auth/login",
  "/api/auth/logout",
  "/api/auth/status",
  "/api/auth/mfa/verify", // Anmeldeschritt 2 für optional aktiviertes TOTP; benötigt das MFA-pending-Cookie
  "/api/sync/bundle",
  "/api/cli/connect",
  "/api/usage/om-usage",
  "/api/skills/collect/chaos",
]);

// Einzelne schreibgeschützte Routen, für die ebenfalls die CORS-Ursprungslockerung gilt.
PUBLIC_READONLY_CORS_API_ROUTES = [
  "/api/health/ping",
  "/api/monitoring/health",
  "/api/settings/require-login",
];

// Einzelne schreibgeschützte Route OHNE CORS-Ursprungslockerung.
PUBLIC_READONLY_API_ROUTES_EXACT = new Set(["/api/health"]);

PUBLIC_READONLY_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
```

Schreibgeschützte Routen sind nur für sichere Methoden öffentlich. Hinweis: `classifyRoute()` schließt `/api/v1/*` und `/api/v1beta/*` vom PUBLIC-Fallback aus — diese sind immer `CLIENT_API`, sodass die Bearer-Key-Richtlinie weiterhin gilt.

## Hinzufügen einer neuen Route

### Muster 1 — Öffentlicher Client-API-Endpunkt (Bearer-Authentifizierung)

Routen unter `/api/v1/` und `/api/v1beta/` werden automatisch als `CLIENT_API` klassifiziert. Die Middleware erzwingt die Bearer-Prüfung; Routen-Handler müssen sie nicht erneut durchführen, können bei Bedarf jedoch das Subjekt auslesen.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... Handler-Logik
}
```

### Muster 2 — Verwaltungsendpunkt (Sitzung oder Bearer + manage)

Verwenden Sie `requireManagementAuth()` aus `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... Handler-Logik
}
```

`requireManagementAuth()` gibt bei Erfolg `null` zurück, andernfalls eine JSON-Fehler-`Response`:

- 401 `AUTH_001` „Authentifizierung erforderlich“ — keinerlei Anmeldedaten vorhanden
- 403 — ungültiger Bearer **oder** Bearer vorhanden, aber dem Schlüssel fehlt der Scope `manage` / `admin`

`hasManageScope(scopes)` gibt für `"manage"` oder `"admin"` true zurück.

### Muster 3 — Hinzufügen zur öffentlichen Positivliste

Wählen Sie die Menge anhand der Form aus, nicht nach Bequemlichkeit. Eine einzelne Route gehört in `PUBLIC_API_ROUTES_EXACT` (oder bei ausschließlich per GET aufrufbaren Routen in `PUBLIC_READONLY_CORS_API_ROUTES`); nur ein echter Unterbaum gehört in `PUBLIC_API_ROUTE_PREFIXES`, und er **muss mit `/` enden**. Wird eine einzelne Route in die Präfixliste aufgenommen, werden dadurch auch alle benachbarten Pfade veröffentlicht, die dieselben führenden Zeichen aufweisen — einschließlich später hinzugefügter Geschwister mit dynamischen Segmenten (GHSA-74g9-q8f6-793h). Aktualisieren Sie die Unit-Tests unter `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` und `tests/unit/authz/classify.test.ts`.

## Bereiche

Drei Namensräume. Jeder Prüfer liest nur seine eigenen Zeichenfolgen. Die Seite an Seite, einschließlich der Gründe, warum `manage` `scopeMatches` für `read:compression` fehlschlägt und warum ein `read` Zugriffstoken nicht `PATCH /api/keys/{id}` sein kann, ist [Drei Bereichs-Namespaces](../frameworks/MCP-SERVER.md#three-scope-namespaces).

API -Schlüssel tragen ein `scopes` Array (gespeichert als JSON in `api_keys.scopes`, siehe `src/lib/db/apiKeys.ts`).

### Verwaltungsumfang

- `manage` / `admin` — `hasManageScope`. Trägerzugriff auf Management- API -Routen.
- `mcp:connect`, `self:usage`, `self:account-quota` und `policy:bypass-provider-quota` sind additive Bereiche mit exakter Übereinstimmung. Sie sitzen draußen `MANAGEMENT_API_KEY_SCOPES`. `mcp:connect` öffnet nur den `/api/mcp/` -Nicht-Loopback-Carveout.

### MCP Tool-Umfänge

Katalog- und Übereinstimmungsregeln (identische Zeichenfolge oder ein gewährter Bereich, der auf `*` endet): [MCP Tool-Bereiche](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` in `src/shared/constants/mcpScopes.ts` ist die ursprünglich typisierte Teilmenge, nicht der vollständige Katalog. Die Durchsetzung wird in `open-sse/mcp-server/scopeEnforcement.ts` ausgeführt, nachdem `resolveCallerScopeContext()` Bereiche aus MCP -Authentifizierungsinformationen, Anforderungsmetadaten oder `OMNIROUTE_MCP_SCOPES` aufgelöst hat. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` aktiviert es global (Standard `false`), aber es wird immer für einen HTTP/SSE Aufrufer erzwungen, dessen API Schlüssel `manage`/`admin` fehlt (siehe `shouldForceScopeEnforcement()` in `open-sse/mcp-server/scopeEnforcement.ts`), unabhängig vom Flag.

### Zugriffstokenbereiche

`read` / `write` / `admin` auf `oma_live_…` Tokens, geordnet nach `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`). Dieser Rang gilt nur für die Zugangstoken-Anmeldeinformationen. Siehe [Verwaltungsauthentifizierung](../guides/MANAGEMENT-AUTH.md).

## Umschalter „Authentifizierung erforderlich“

`isAuthRequired()` in `src/shared/utils/apiAuth.ts` entscheidet, ob für eine Anfrage **irgendeine** Authentifizierung erzwungen wird:

- `settings.requireLogin === false` → Die Authentifizierung ist global deaktiviert, außer für die immer geschützte
  Stufe (siehe [Stufen des Routenschutzes](../security/ROUTE_GUARD_TIERS.md)) und für Aufrufe, die ein
  akzeptiertes Zugangsmittel ausgeben. Diese benötigen dasselbe Zugangsmittel wie bei aktivierter Anmeldung:
  das Ausstellen von Sync-Token, das Erstellen von CLI-Zugriffstoken mit beliebigem Geltungsbereich sowie das
  Erstellen eines API-Schlüssels mit dem Geltungsbereich `manage`/`admin`, das Gewähren dieses Geltungsbereichs
  für einen Schlüssel oder das Erneuern bzw. Anzeigen eines solchen Schlüssels
  (`requireCredentialForManagementScopedKey()` in `src/lib/api/requireManagementAuth.ts`).
  Schlüssel ohne Inferencing bleiben offen. Das Schreiben eines geschützten Feature-Flags
  (`REQUIRE_API_KEY`, der anderen Security-Flags sowie der in
  [Feature-Flags](../reference/FEATURE_FLAGS.md#rest-api) aufgeführten SSRF-/TLS-/MCP-Geltungsbereichs-/
  Sandbox-Flags) und das Speichern der PII-Maskierungseinstellungen
  (`PUT /api/settings/pii`) erfordern ebenfalls weiterhin ein Zugangsmittel.
- Kein Passwort konfiguriert **und** keine Umgebungsvariable `INITIAL_PASSWORD` → Der Bootstrap-Modus erlaubt den
  Onboarding-Assistenten und Loopback-Anfragen, für Anfragen aus dem exponierten Netzwerk sind jedoch weiterhin
  Zugangsmittel erforderlich. Ausnahme: Das Schreiben eines geschützten Feature-Flags und das Speichern der
  PII-Maskierungseinstellungen (`PUT /api/settings/pii`) erfordern auch bei Loopback ein Zugangsmittel.
  Loopback allein reicht dort daher nicht aus.
- Jeder Datenbankfehler → Die Anfrage wird standardmäßig sicher abgelehnt.

Die Erzwingung von Client-API-Schlüsseln verwendet `isRequireApiKeyEnabled()` in `src/shared/utils/featureFlags.ts`,
nicht einen direkten Lesezugriff auf `process.env.REQUIRE_API_KEY`. Dies ist für bereitgestellte Instanzen relevant:
Wenn `REQUIRE_API_KEY` unter Dashboard → Feature-Flags umgeschaltet wird, speichert die Datenbank eine Überschreibung,
die sich sofort auf `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` und andere
Authentifizierungsprüfungen der Client-API auswirkt, die diesen Helper gemeinsam verwenden. Wenn der Feature-Flag-Speicher
nicht gelesen werden kann, schlägt die Authentifizierung der Client-API sicher fehl und erfordert einen Schlüssel.

## Inkompatible Änderung — v3.8.0

Die Endpunkte `/api/v1/agents/tasks/*` und `/api/resilience/model-cooldowns` **erfordern jetzt eine Management-Authentifizierung** (Commit `588a0333`). Clients, die bisher einen normalen API-Schlüssel ohne den Scope `manage` gesendet haben, erhalten `403`. Migration: Weisen Sie dem Schlüssel entweder im API Keys Dashboard den Scope `manage` zu oder verwenden Sie eine angemeldete Dashboard-Sitzung.

## Verhaltensänderung — v3.8.2

`/api/mcp/*` (der Remote-MCP-Server) ist standardmäßig weiterhin LOCAL_ONLY, akzeptiert nun jedoch Nicht-Loopback-Anfragen, wenn der Header `Authorization: Bearer <api-key>` den Scope `manage` enthält. Die Ausnahme wird explizit pro Pfad über `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` in `src/server/authz/routeGuard.ts` gesteuert; das verwandte LOCAL_ONLY-Präfix `/api/cli-tools/runtime/*` kann absichtlich NICHT umgangen werden, da es beliebige Unterprozesse starten kann. Anonyme Anfragen aus Nicht-Loopback-Quellen an `/api/mcp/*` erhalten weiterhin `403 LOCAL_ONLY` — für jeden neuen LOCAL_ONLY-Pfad gilt standardmäßig weiterhin die strikte Beschränkung auf Loopback. Siehe [Route-Guard-Stufen](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## Tests

- Unit-Tests: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- Öffentliche Positivliste: `tests/unit/public-api-routes.test.ts`.
- Gezielt ausführen: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## Debuggen

Die Pipeline stempelt Antworten immer mit:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

Für authentifizierte Anfragen enthalten die Upstream-Anfrage-Header (Handlerseite) außerdem Folgendes:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Verwenden Sie `assertAuth(req, expectedClass)` innerhalb der Handler — Es löst `AuthzAssertionError` mit dem Code `AUTHZ_NOT_INITIALIZED` aus, wenn die Middleware umgangen wurde (hilfreich zum Erkennen von Konfigurationsregressionen in Tests).

## Siehe auch

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — Authentifizierungskennzeichnung pro Endpunkt
- [COMPLIANCE.md](../security/COMPLIANCE.md) — Auditprotokoll für Authentifizierungsereignisse
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — drei Scope-Namensräume und MCP-Tool-Scope-Katalog
- Quelle: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
