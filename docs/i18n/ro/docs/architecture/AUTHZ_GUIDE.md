# Authorization Guide (Română)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Sursa adevărului:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute are o conductă de autorizare care ține seama de rută care pornește fiecare cerere API. Clasificarea este** determinist** şi** fail-închis** — orice nu poate fi clasificat ajunge ca `MANAGEMENT` și necesită un token de sesiune sau de management. Această pagină explică modelul pentru inginerii care întrețin rute sau proiectează noi puncte finale.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> Sursa: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Două moduri de autentificare

### 1. cheie API (purtător)

Folosit pentru clientul OpenAI/Anthropic/Gemini-compatible APIs și câteva rute de gestionare când cheia are domeniul de aplicare `manage`.

```
Authorization: Bearer <api-key>
```

Validat de `isValidApiKey()` / `extractApiKey()` în `src/sse/services/auth.ts` și reexportat prin `src/shared/utils/apiAuth.ts`. Validatorul acceptă, de asemenea, `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars ca chei de trecere persistente (problema #1350).

### 2. Sesiune tablou de bord (cookie auth_token)

Pentru paginile tabloului de bord și operațiunile de administrare.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

Un cookie este o sesiune numai atunci când JWT se verifică** şi** poartă `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Fiecare consumator al cookie-ului (protejarea rutei tabloului de bord (`isDashboardSessionAuthenticated()`), reîmprospătarea conductei authz, WebSocket handshake, server live, `/api/settings/require-login`, `/api/auth/status`) trece prin acel ajutor. Alte JWTs semnate cu `JWT_SECRET` există — Cursor CLI passthrough mint jetoane `iss "omniroute" / aud "cursor-cli"` pentru deținătorii de chei — și nu sunt niciodată sesiuni (#13298).

Verificat de `isDashboardSessionAuthenticated()` în `src/shared/utils/apiAuth.ts`. Conducta reîmprospătează automat JWT atunci când mai au mai puțin de 7 zile în timpul de viață de 30 de zile.

O sesiune se poate încheia și înainte de expirarea celor 30 de zile, deoarece fiecare minter trece prin `mintDashboardSessionToken` (un timp de problemă `iat` și un id `jti`) iar verificatorul verifică două setări: `sessionsValidAfter`, setat printr-o schimbare a parolei, astfel încât fiecare sesiune emisă înainte de a înceta verificarea (browserul care a schimbat parola primește un cookie nou) și `revokedDashboardSessions`, la care sesiunile semnate `POST /api/auth/logout` -out adaugă `jti` out. Sesiunile create de o versiune mai veche nu au nicio revendicare și rămân valabile până la prima schimbare a parolei. Dacă setările nu pot fi citite, sesiunea nu este de încredere.

Unele rute de management acceptă** fie** modul: cookie OR `Bearer <key>` când cheia API are domeniul de aplicare `manage` (sau `admin`). Acesta este ceea ce permite fluxul de lucru „configurabil prin apeluri API ” adăugat în v3.8.

#### Poarta de conectare OIDC opțională (#6973)

Autentificarea administratorului tabloului de bord acceptă, de asemenea, un** înscriere** fluxul OIDC (OpenID Connect) împreună cu parola implicită de conectare autentificarea cu parola — nu este niciodată eliminată, ci doar completată:

- Dezactivat, cu excepția cazului în care `settings.oidcEnabled === true`** şi** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` sunt toate configurate (Setări → Auth). `GET /api/auth/oidc/login` returnează `400` altfel.
- `GET /api/auth/oidc/login` descoperă `authorization_endpoint` din `/.well-known/openid-configuration` al emitentului (se întoarce la `<issuer>/authorize`), construiește redirecționarea URI din cererea de intrare (`x-forwarded-proto` -aware) și redirecționează către IdP cu un `state` aleator stocat într-un cookie `httpOnly` `oidc_state`.
- `GET /api/auth/oidc/callback` validează `state`, schimbă codul de autorizare și verifică semnătura jetonului ID prin JWKS emitentului (`jose`'s `createRemoteJWKSet`, stocat în cache pe JWKS URI) cu verificări `issuer`/`audience`. Admiterea tabloului de bord necesită o listă `oidcAllowedSubjects` nevidă, o politică `oidcAdmissionClaim` sau ambele. Lista de subiecte se potrivește `sub` sau `email` numai când `email_verified === true`. Politica de revendicare opțională are o cale de revendicare separată de puncte ID-token (de exemplu, `realm_access.roles`) și o serie de valori acceptate; revendicarea rezolvată trebuie să fie o matrice de șiruri care să conțină cel puțin o valoare acceptată. Dacă ambele politici sunt configurate, ambele trebuie să treacă. Reclamațiile Missing/malformed nu s-au închis și, fără nicio politică, apelul înapoi refuză autentificarea (`not_configured`). Configurațiile existente numai pentru subiecte continuă neschimbate.
- Keycloak mapează în mod normal rolurile de tărâm în jetoane de acces, nu neapărat în jetoane ID. Pentru a solicita rolul de domeniu `admin`, configurați un mapator de protocol pentru acest client care include `realm_access.roles` în**ID token** , apoi setați `oidcAdmissionClaim` la `{ "path": "realm_access.roles", "values": ["admin"] }`. Verificați revendicarea efectivă a jetonului de identitate pentru acest client înainte de a activa admiterea numai pentru rol; aplicația nu citește rolurile de jeton de acces. Refuzul jetonului din partea IdP poate suplimenta, dar nu înlocuiește această verificare din partea aplicației.
- La succes, se bate aceleași `auth_token` JWT de 30 de zile problemele de conectare cu parola (`src/app/api/auth/login/route.ts`), plus o afirmație `oidc: true` care marchează modul în care a fost deschisă sesiunea. Restul canalului de sesiuni de tablou de bord (reîmprospătare automată, semnalizări cookie) este neschimbat — OIDC înlocuiește doar modul în care cookie-ul este creat, nu ceea ce acordă. În mod implicit, modificările aduse IdP roles/groups nu invalidează sesiunile OmniRoute existente; deconectarea, rotația parolei sau expirarea sesiunii le guvernează în continuare durata de viață. Consultați [revalidarea sesiunii OIDC](#oidc-session-revalidation) pentru a schimba asta.
- Fiecare setare `oidc*` (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) este în `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings` răspunde `400 PASSWORD_REQUIRED` cu excepția cazului în care organismul poartă parola de management `401 PASSWORD_MISMATCH` `currentPassword`. `oidcDisablePasswordLogin` refuză parola _login_ (`POST /api/auth/login`) dar păstrează hash-ul parolei stocate și re-auth verifică în continuare `currentPassword`.
- `corsOrigins` și `bruteForceProtection` sunt și ele în `SECURITY_IMPACTING_SETTINGS_KEYS` : slăbirea fie slăbește apărările de conectare, așa că iau aceeași re-auth `currentPassword` (fila Securitate o cere) și importul JSON le elimină.
- Fiecare cheie de politică de securitate — intrările `SECURITY_IMPACTING_SETTINGS_KEYS`, fiecare cheie `oidc*` și starea sesiunii de tablou de bord este —** numai pentru operator** pe `PATCH /api/settings`: o cheie API gestionată sau un jeton de acces `oma_` este refuzat cu `403` chiar și atunci când trimite `currentPassword` corect, iar refuzul este auditat ca `settings.update_failed` cu `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` în `src/lib/api/operatorCredential.ts`). Setările obișnuite (temă, preferințe de afișare) rămân scrise pentru o cheie `manage` sau un jeton de acces `admin`. Fiecare mutație a `/api/settings` în sine (și a `/api/settings/require-login`) are nevoie, de asemenea, de domeniul de aplicare al jetonului de acces `admin` (`ADMIN_MUTATION_EXACT_PATHS` în `src/server/authz/accessScopes.ts`, potrivire exact-path); `GET` rămâne `read`, iar celelalte subrute `/api/settings/*` (proxy-uri, valori implicite combo, aliasuri de model, compresie, purgări...) păstrează domeniul `write` dedus de metodă.
- `POST /api/settings/import-json` omite acea re-autentificare, așa că elimină fiecare cheie din `IMPORT_STRIPPED_SETTINGS_KEYS` (același fișier) înainte de a scrie: parola și `currentPassword`, fiecare intrare `SECURITY_IMPACTING_SETTINGS_KEYS` și starea sesiunii de tablou de bord (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). Prin urmare, importarea unei copii de rezervă mai veche nu poate revigora o sesiune pentru care o modificare a parolei sau o deconectare deja sa încheiat.

#### revalidarea sesiunii OIDC

`oidcSessionRevalidationMinutes` (implicit `0` = off, cel mult `1440`) face ca OmniRoute să întrebe din nou furnizorul de identitate dacă o sesiune de tablou de bord OIDC poate continua. `15` este un început rezonabil. Setați-l cu `PATCH /api/settings`. Are nevoie `STORAGE_ENCRYPTION_KEY`; fără una cererea eșuează cu `OIDC_REVALIDATION_ENCRYPTION_REQUIRED`. Sesiunile de parolă și cheie de acces și jetoanele OIDC pe `/v1/*` nu sunt afectate.

**Cum funcționează.** La conectare, jetonul de reîmprospătare este stocat pe server, criptat, în înregistrarea acelei sesiuni. Nu este niciodată pus într-un cookie, un jurnal sau un răspuns API. Odată ce intervalul a trecut, următoarea solicitare de la o persoană care utilizează tabloul de bord declanșează un apel `grant_type=refresh_token` standard (`src/lib/auth/oidcSessionRevalidation.ts`). Solicitările paralele partajează un apel, iar un simbol de reîmprospătare rotit este salvat înainte ca sesiunea să continue.

| Răspunsul furnizorului                                                                              | Rezultat                                                                                                                                                                        |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Succes, cu un jeton ID pentru același `iss` și `sub` care respectă regulile de admitere             | Sesiunea continuă                                                                                                                                                               |
| Succes fără un token ID                                                                             | Sesiunea continuă dacă lista actuală de permise se potrivește în continuare cu subiectul sau cu e-mailul verificat salvat la conectare;** rolurile nu sunt verificate din nou** |
| Un simbol ID nevalid, un alt utilizator sau un utilizator care nu mai trece de admitere             | Sesiunea se încheie                                                                                                                                                             |
| `invalid_grant`                                                                                     | Sesiunea se încheie                                                                                                                                                             |
| Timeout, eroare de rețea, 5xx sau altă eroare, cum ar fi `invalid_client` (un secret client greșit) | Reîncercat în fiecare minut; sesiunea se încheie după încă 10 minute                                                                                                            |

O sesiune încheiată este refuzată oriunde este acceptat cookie-ul și este auditată ca `auth.oidc.session_ended` cu `reason` și `sessionFingerprint`.

**Întârziere de revocare.** Un utilizator eliminat de la furnizor poate continua să folosească tabloul de bord până la următoarea verificare, deci până la interval. Dacă furnizorul nu poate fi contactat sau fila este doar sondaj, limita este intervalul plus 10 minute. Durata normală de viață a sesiunii încă se aplică: acest mod poate încheia o sesiune doar mai devreme.

**Limite și efecte secundare:**

- **Este necesar un jeton de reîmprospătare.** Dacă furnizorul nu returnează niciunul, conectarea nu reușește cu `oidc_error=no_refresh_token` în loc să deschidă o sesiune care nu poate fi verificată. Unii furnizori au nevoie `offline_access` în `oidcScopes`. Un astfel de token poate supraviețui sesiunii SSO a furnizorului, așa că deconectarea de acolo poate să nu încheie sesiunea OmniRoute. Setați `oidcSessionRevalidationMinutes` mai scurt decât durata de viață a jetonului de reîmprospătare al furnizorului; în caz contrar, fiecare verificare îndeplinește un token expirat și încheie sesiunea.
- **Rolurile au nevoie de un token ID reîmprospătat.** OpenID Connect permite furnizorului să o omite. Apoi, sfârșitul grantului este încă verificat și lista actuală de permise subject/verified-email este aplicată subiectului și e-mailul verificat salvat la conectare, dar un rol eliminat nu este observat. Un simbol ID reîmprospătat căruia îi lipsește revendicarea sau e-mailul verificat pe care îl citește regula ta de admitere nu îl trece și sesiunea se încheie.
- **File inactiv.** O reîmprospătare poate conta ca activitate la furnizor. Doar deschiderea unei pagini sau a unei cereri într-un minut de la introducerea indicatorului sau a tastaturii declanșează una. Tabloul de bord semnalează intrarea cu cookie-ul `omniroute_active` de scurtă durată, care nu acordă nimic. O filă lăsată deschisă continuă sondajul, dar este refuzată după interval plus 10 minute. Când persoana se întoarce, verificarea se face apoi și sesiunea continuă dacă trece. După o verificare nereușită, termenul limită este final.
- **Pornirea modului** încheie sesiunile OIDC existente, deoarece nu au un simbol de reîmprospătare stocat. Sesiunile deschise de o ediție fără această caracteristică nu au marcaj `oidc` și nu pot fi deosebite de sesiunile cu parole: acestea durează până la deconectare, schimbarea parolei sau expirarea. În timp ce unul este menținut în uz, reînnoirea sesiunii glisante își mută expirarea înainte, cu excepția cazului în care `DASHBOARD_SESSION_MAX_AGE_HOURS` stabilește o limită absolută mai scurtă. Schimbați parola de management pentru a le încheia imediat. Activarea modului este refuzată în timp ce conectarea cu parolă este dezactivată, deoarece sesiunile OIDC existente se termină, iar următoarea conectare va depinde de returnarea de către furnizor a unui simbol de reîmprospătare.
- **Dezactivarea modului** șterge toate jetoanele de reîmprospătare stocate. Deconectarea, schimbarea parolei și sfârșitul unei sesiuni le șterg și ele. O înregistrare expirată este eliminată la următoarea scriere a sesiunii sau la curățarea programată (la fiecare 6 ore), oricare dintre acestea survine primul.
- **Schimbarea `oidcIssuer` sau `oidcClientId`** încheie sesiunile afectate la următoarea lor verificare. Tokenul nu este niciodată trimis noului furnizor.
- **Schimbarea parolei de management** dintr-o sesiune OIDC se deconectează și acel browser. Trebuie să se conecteze din nou prin intermediul furnizorului.
- **Deconectarea este locală.** Acesta șterge simbolul stocat, dar nu îl revocă de la furnizor.
- **Backup-uri.** O copie de rezervă completă a bazei de date conține token-urile criptate, ca și alte acreditări stocate. Partea JSON a unui export nu.

#### Conectare opțională TOTP în doi factori (#16619)

Înscris din Setări → Securitate; oprit până când operatorul îl pornește (`src/server/auth/dashboardMfa.ts`).

- **Ce acoperă:** autentificare cu parolă (`POST /api/auth/login`, care apoi are nevoie `POST /api/auth/mfa/verify`) și `omniroute connect` (`POST /api/cli/connect`, care refuză un schimb doar de parolă și ia codul ca `totp`).
- **Ce nu acoperă:** Conectarea OIDC / SSO (`/api/auth/oidc/callback`) nu solicită OmniRoute TOTP. Se bazează pe al doilea factor al furnizorului de identitate, așa că aplicați MFA în IdP dacă OIDC este activat.
- **Recuperare** (dispozitiv pierdut, fără coduri de recuperare rămase sau un factor care nu mai poate fi verificat, de exemplu, după modificarea `STORAGE_ENCRYPTION_KEY` ):
  1. Reporniți serverul cu `OMNIROUTE_DISABLE_MFA=true`.
  2. Pe gazda în sine (loopback peer și loopback `Host`, cum ar fi `http://localhost:20128`), conectați-vă cu parola. Al doilea factor este omis numai pentru originea respectivă; orice altă origine mai are nevoie de cod.
  3. În Setări → Securitate → Dezactivare, introduceți parola și lăsați codul gol. `POST /api/auth/mfa/disable` acceptă un corp fără `code` numai în timp ce variabila este setată și cererea vine de la gazdă; necesită încă sesiunea tabloului de bord și parola curentă și este auditat ca `auth.mfa.disabled` cu `secondFactor: "recovery_switch"`.
  4. Dezactivați `OMNIROUTE_DISABLE_MFA`, reporniți și înscrieți-vă din nou dacă este necesar.

## Clasele de traseu

`src/server/authz/types.ts` definește trei clase; orice rută care nu poate fi clasificată determinist revine la `MANAGEMENT`.

| Clasă        | Descriere                                                                                                                                                           | Este necesară autorizarea                                                                 |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `PUBLIC`     | Rute sigure în mod explicit — autentificare, deconectare, stare, sănătate, bootstrap de îmbarcare.                                                                  | Nici unul                                                                                 |
| `CLIENT_API` | Puncte finale de difuzare a modelului — `/api/v1/*`, `/api/v1beta/*`, plus aliasuri `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Cheie purtător când este activat indicatorul efectiv al caracteristicii `REQUIRE_API_KEY` |
| `MANAGEMENT` | Pagini de tablou de bord, setări, furnizori, chei, puncte finale de administrare și diagnosticare.                                                                  | Sesiune de tablou de bord OR Bearer cu domeniul de aplicare `manage`                      |

Câteva acțiuni `MANAGEMENT` sunt** numai pentru operator** : o cheie `manage` nu este suficientă. Exportarea acreditărilor stocate (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), restaurarea unei copii de rezervă a datelor live (`POST /api/db-backups/import` inclusiv `dryRun=true`, `POST /api/db-backups` restore prin id, `POST /api/settings/import-json`), distrugerea punctelor de restaurare (`DELETE /api/db-backups` cleanup și `PATCH /api/db-backups` deoarece păstrarea persistă conduce la tăierea automată a datelor după fiecare sesiune de înregistrare a dashboard, subiectul CLI locală sau dashboard) dezactivat. Emiterea unui simbol de sincronizare (`POST /api/sync/tokens`) și baterea unui simbol de acces `admin` CLI `POST /api/cli/tokens`) necesită o sesiune de tablou de bord sau subiectul CLI local în fiecare mod de conectare. Cheile API de orice domeniu și jetoanele de acces `oma_` nu sunt acreditări ale operatorului: primesc `403` ori de câte ori este necesar. Cecul locuiește în `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). Modificarea setărilor de conectare este și numai pentru operator: `POST /api/settings/require-login` (setează parola de management / comută `requireLogin`) acceptă doar acele acreditări odată ce există o parolă — fereastra de bootstrap pentru prima rulare (încă nu există parolă) este neschimbată — și o sesiune de tablou de bord trebuie să trimită `currentPassword` pentru a înlocui parola (`403` când este greșită sau auditată `settings.update_failed`). CLI local și o instanță cu autentificarea dezactivată păstrează calea de recuperare și pot seta o parolă fără ea, deoarece ambele sunt legate de gazda care deține directorul de date.

## Conductă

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

Anteturile interne de încredere (definite în `src/server/authz/headers.ts`) sunt** eliminate de la cererile primite** înainte de clasificare, clienții — nu pot prepopula `x-omniroute-auth-*` pentru a uzurpa identitatea unui subiect.

### Contracte de poliță

Fiecare clasă de rută are o politică în `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) — returnează întotdeauna `allow({ kind: "anonymous", id: "anonymous" })`.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — extrage Bearer, validează prin `validateApiKey()`. Devine anonim numai atunci când indicatorul caracteristicii efective `REQUIRE_API_KEY` este dezactivat. Indicatorul efectiv este rezolvat prin `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`), astfel încât Indicatorii de caracteristică a tabloului de bord și variabilele de mediu guvernează în mod consecvent `/api/v1/*`, `/api/v1beta/*` și aliasurile; eșecurile rezolutorului eșuate închise. Permite solicitări de sesiuni de tablou de bord pe rutele client API (inclusiv `/api/v1/models`, utilizat de catalogul modelelor de tablou de bord). Când Entra ID SSO este activat, un purtător care este structural un token Entra (trei segmente base64url, `RS*` alg, `kid`) este gestionat de ramura SSO** înainte** `validateApiKey()` și verdictul său este final — nu ajunge niciodată la calea cheii API sau la ramura de degradare la anonimă, astfel încât o întrerupere a furnizorului de identitate nu poate deveni acces deschis. Cheile statice API nu sunt afectate. Vezi [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — acceptă sesiunile de tablou de bord, cererile interne de sincronizare a modelului (potrivite cu `/api/providers/[name]/(sync-models|models)`) sau omite complet dacă `isAuthRequired()` returnează false. Returnează 403 (`AUTH_001`) când este prezent un simbol Bearer, dar nu este valid, 401 în caz contrar. De asemenea, impune nivelurile de gardă rută (LOCAL_ONLY / ALWAYS_PROTECTED) înainte de orice ramură de autentificare — vezi [Nivelurile de gardă rută](../security/ROUTE_GUARD_TIERS.md). Căile LOCAL_ONLY în `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (azi: `/api/mcp/`) pot fi accesate din non-loopback atunci când tasta Bearer poartă domeniul `manage`/`admin` sau domeniul îngust `mcp:connect` (`hasMcpConnectOrManageScope`) sau cu o sesiune de tablou de bord autentificată; toate celelalte căi LOCAL_ONLY rămân strict-loopback, indiferent de domeniul de aplicare.

O politică de succes returnează `AuthSubject` cu `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`. Managerii din aval îl pot citi prin `assertAuth(request, "CLIENT_API")` în `src/server/authz/assertAuth.ts` în loc să ruleze din nou logica de autentificare.

## Lista rutelor publice

`src/shared/constants/publicApiRoutes.ts` este lista explicită de permise:

Lista este împărțită de** formă** , iar împărțirea este portantă (GHSA-74g9-q8f6-793h): un prefix se potrivește cu `startsWith()`, deci se potrivește, de asemenea, cu fiecare cale adiacentă care împarte caracterele sale principale. `/api/usage/om-usage` ca prefix marcat `/api/usage/om-usage<anything>` PUBLIC, iar Next rezolvă asta la `/api/usage/[connectionId]` — un handler fără autentificare proprie.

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

Rutele numai în citire sunt publice** numai** pentru metode sigure. Notă: `classifyRoute()` exclude `/api/v1/*` și `/api/v1beta/*` din PUBLIC fall-through — acestea sunt întotdeauna `CLIENT_API` astfel încât politica Bearer-key încă se aplică.

## Adăugarea unei rute noi

### Modelul 1 — Endpoint API public pentru clienți (autentificare Bearer)

Rutele de sub `/api/v1/` și `/api/v1beta/` sunt clasificate automat drept `CLIENT_API`. Middleware-ul aplică verificarea Bearer; handler-ele rutelor nu trebuie să o repete, dar pot citi subiectul dacă este util.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... logica handler-ului
}
```

### Modelul 2 — Endpoint de administrare (sesiune sau Bearer + manage)

Utilizați `requireManagementAuth()` din `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... logica handler-ului
}
```

`requireManagementAuth()` returnează `null` în caz de succes sau un `Response` de eroare JSON:

- 401 `AUTH_001` "Autentificare necesară" — nu există deloc credențiale
- 403 — Bearer nevalid **sau** Bearer prezent, dar cheia nu are domeniul de aplicare `manage` / `admin`

`hasManageScope(scopes)` returnează true pentru `"manage"` sau `"admin"`.

### Modelul 3 — Adăugarea în lista publică de permisiuni

Alegeți setul în funcție de formă, nu de comoditate. O rută individuală trebuie adăugată în `PUBLIC_API_ROUTES_EXACT` (sau în `PUBLIC_READONLY_CORS_API_ROUTES` dacă acceptă doar GET); numai un subarbore autentic trebuie adăugat în `PUBLIC_API_ROUTE_PREFIXES`, iar acesta **trebuie să se termine cu `/`**. Adăugarea unei rute individuale în lista de prefixe face publică și fiecare cale adiacentă care are aceleași caractere inițiale — inclusiv rutele înrudite cu segmente dinamice adăugate ulterior (GHSA-74g9-q8f6-793h). Actualizați testele unitare din `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` și `tests/unit/authz/classify.test.ts`.

## Domenii de aplicare

Trei spații de nume. Fiecare verificator citește doar propriile șiruri de caractere. Alăturat, inclusiv motivul pentru care `manage` eșuează `scopeMatches` pentru `read:compression` și de ce un jeton de acces `read` nu poate `PATCH /api/keys/{id}`, este [Three scope namespaces](../frameworks/MCP-SERVER.md#three-scope-namespaces).

Cheile API poartă o matrice `scopes` (stocat ca JSON în `api_keys.scopes`, vezi `src/lib/db/apiKeys.ts`).

### Domeniul de management

- `manage` / `admin` — `hasManageScope`. Accesul purtătorului la rutele de management API.
- `mcp:connect`, `self:usage`, `self:account-quota` și `policy:bypass-provider-quota` sunt domenii de potrivire exactă aditive. Ei stau afara `MANAGEMENT_API_KEY_SCOPES`. `mcp:connect` deschide numai `/api/mcp/` non-loopback carve-out.

### lunete de instrumente MCP

Catalog și reguli de potrivire (șir identic sau un domeniu de aplicare acordat care se termină în `*`): [MCP tool scopes](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` în `src/shared/constants/mcpScopes.ts` este subsetul original tipizat, nu acel catalog complet. Aplicarea se execută în `open-sse/mcp-server/scopeEnforcement.ts` după ce `resolveCallerScopeContext()` rezolvă domeniile din informațiile de autentificare MCP, metadatele de solicitare sau `OMNIROUTE_MCP_SCOPES`. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` îl activează la nivel global (implicit `false`), dar este întotdeauna aplicat pentru un apelant HTTP/SSE căruia îi lipsește cheia API `manage`/`admin` (vezi `shouldForceScopeEnforcement()` în `open-sse/mcp-server/scopeEnforcement.ts`), indiferent de steag.

### Domenii de aplicare a jetonului de acces

`read` / `write` / `admin` pe jetoane `oma_live_…`, clasate după `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`). Acest rang se aplică numai acreditării jetonului de acces. Consultați [Autentificare de management](../guides/MANAGEMENT-AUTH.md).

## Autentificare obligatorie Comutare

`isAuthRequired()` în `src/shared/utils/apiAuth.ts` decide dacă** orice** auth este aplicat pentru o cerere:

- Autentificarea `settings.requireLogin === false` → este dezactivată la nivel global, cu excepția nivelului întotdeauna protejat (consultați [Nivelurile Route Guard](../security/ROUTE_GUARD_TIERS.md) ) și a apelurilor care eliberează o acreditare pe care o acceptă, care au nevoie de aceeași autentificare ca și la autentificare: emiterea de jetoane de sincronizare, baterea jetoanelor de acces CLI la orice domeniu și crearea unei chei API / cu scopul `manage`, acordarea acelui scope `admin`. cheie, sau regenerarea sau dezvăluirea unei astfel de chei (`requireCredentialForManagementScopedKey()` în `src/lib/api/requireManagementAuth.ts`). Cheile numai pentru inferență rămân deschise. Scrierea unui semnalizator de caracteristică protejată (`REQUIRE_API_KEY`, celelalte steaguri de securitate și steaguri SSRF / TLS / MCP-scope / sandbox listate în [Indicatoare caracteristici](../reference/FEATURE_FLAGS.md#rest-api) ) și salvarea setărilor de mascare PII (`PUT /api/settings/pii`) continuă să aibă nevoie de acreditări.
- Nicio parolă configurată** şi** nu `INITIAL_PASSWORD` env var → modul bootstrap permite expertul de onboarding și solicitările de loopback, dar solicitările de rețea expuse au nevoie în continuare de acreditări. Excepție: scrierea unui semnalizator de caracteristică protejată și salvarea setărilor de mascare PII (`PUT /api/settings/pii`) au nevoie de o acreditare chiar și de la loopback, deci loopback-ul în sine nu este suficient acolo.
- Orice eroare DB → eșuează închisă (securizat implicit).

Aplicarea cheii API client folosește `isRequireApiKeyEnabled()` în `src/shared/utils/featureFlags.ts`, nu o citire `process.env.REQUIRE_API_KEY` directă. Acest lucru contează pentru instanțe implementate: comutarea `REQUIRE_API_KEY` în Dashboard → Feature Flags stochează o modificare DB și afectează imediat `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` și alte verificări de autentificare API client care partajează acest ajutor. Dacă magazinul de semnalizare a caracteristicilor nu poate fi citit, clientul API auth nu se închide și necesită o cheie.

## Modificare incompatibilă — v3.8.0

Endpointurile `/api/v1/agents/tasks/*` și `/api/resilience/model-cooldowns` **necesită acum autentificare pentru administrare** (commitul `588a0333`). Clienții care trimiteau anterior o cheie API obișnuită, fără domeniul de acces `manage`, primesc `403`. Migrare: fie acordați cheii domeniul de acces `manage` în panoul API Keys, fie utilizați o sesiune autentificată în panoul de control.

## Modificare de comportament — v3.8.2

`/api/mcp/*` (serverul MCP la distanță) este în continuare LOCAL_ONLY în mod implicit, dar acceptă acum cereri non-loopback atunci când antetul `Authorization: Bearer <api-key>` conține domeniul de acces `manage`. Excepția este activată explicit pentru fiecare cale prin `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` în `src/server/authz/routeGuard.ts`; prefixul LOCAL_ONLY înrudit `/api/cli-tools/runtime/*` nu poate fi eludat în mod intenționat, deoarece poate genera subprocese arbitrare. Cererile anonime către `/api/mcp/*` provenite din afara interfeței loopback continuă să returneze `403 LOCAL_ONLY` — comportamentul implicit pentru orice cale LOCAL_ONLY nouă rămâne restricționarea strictă la loopback. Consultați [Nivelurile mecanismului de protecție a rutelor](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## Testare

- Teste unitare: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- Lista de permisiuni publice: `tests/unit/public-api-routes.test.ts`.
- Rulare focalizată: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## Depanare

Conducta ștampilă întotdeauna răspunsurile cu:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

Pentru cererile autentificate, anteturile cererii din amonte (partea de gestionare) includ, de asemenea:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Utilizați `assertAuth(req, expectedClass)` în interiorul handler-urilor — acesta aruncă `AuthzAssertionError` cu codul `AUTHZ_NOT_INITIALIZED` dacă middleware-ul a fost ocolit (util pentru a prinde regresiile de configurare în teste).

## Vezi și

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — marcator de autentificare per punct final
- [COMPLIANCE.md](../security/COMPLIANCE.md) — jurnal de audit pentru evenimente de autentificare
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — trei spații de nume de scop și catalogul de scopuri de instrumente MCP
- Sursă: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
