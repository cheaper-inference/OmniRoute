# Authorization Guide (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Bron van waarheid:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute heeft een routebewuste autorisatiepijplijn die elk API verzoek afhandelt. Classificatie is** deterministisch** En** mislukt gesloten** — alles dat niet kan worden geclassificeerd, eindigt als `MANAGEMENT` en vereist een token van sessie- of managementkwaliteit. Op deze pagina wordt het model uitgelegd voor ingenieurs die routes onderhouden of nieuwe eindpunten ontwerpen.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> Bron: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Twee verificatiemodi

### 1. API sleutel (drager)

Wordt gebruikt voor de OpenAI/Anthropic/Gemini-compatible client APIs en een paar beheerroutes wanneer de sleutel het `manage` bereik heeft.

```
Authorization: Bearer <api-key>
```

Gevalideerd door `isValidApiKey()` / `extractApiKey()` in `src/sse/services/auth.ts` en opnieuw geëxporteerd via `src/shared/utils/apiAuth.ts`. De validator accepteert ook de `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars als persistente passthrough-sleutels (probleem #1350).

### 2. Dashboardsessie (auth_token cookie)

Voor dashboardpagina's en beheerdersactiviteiten.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

Een cookie is pas een sessie als de JWT dit verifieert** En** draagt `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Elke consument van de cookie (dashboard route guard (`isDashboardSessionAuthenticated()`), authz pipeline refresh, WebSocket handshake, live server, `/api/settings/require-login`, `/api/auth/status`) gaat door die helper. Andere JWTs ondertekend met `JWT_SECRET` bestaan — de Cursor CLI passthrough pepermuntjes `iss "omniroute" / aud "cursor-cli"` tokens voor sleutelhouders — en zijn nooit sessies (#13298).

Geverifieerd door `isDashboardSessionAuthenticated()` in `src/shared/utils/apiAuth.ts`. De pijplijn vernieuwt de JWT automatisch wanneer deze minder dan zeven dagen over heeft in de levensduur van 30 dagen.

Een sessie kan ook eindigen voordat de 30 dagen voorbij zijn, omdat elke minter `mintDashboardSessionToken` doorloopt (een uitgiftetijd `iat` en een id `jti`) en de verifier twee instellingen controleert: `sessionsValidAfter`, ingesteld door een wachtwoordwijziging, zodat elke sessie die wordt uitgegeven voordat deze stopt met verifiëren (de browser die het wachtwoord heeft gewijzigd, een nieuwe cookie krijgt), en `revokedDashboardSessions`, waaraan `POST /api/auth/logout` de `jti` van de afgemelde sessie toevoegt. Sessies die door een oudere release zijn aangemaakt, hebben geen enkele claim en blijven geldig tot de eerste wachtwoordwijziging. Als de instellingen niet kunnen worden gelezen, wordt de sessie niet vertrouwd.

Sommige managementroutes accepteren dit** of** modus: cookie OR `Bearer <key>` wanneer de API sleutel het bereik `manage` (of `admin`) heeft. Dit is wat de workflow "configureerbaar via API-aanroepen" mogelijk maakt die is toegevoegd in v3.8.

#### Optionele OIDC inlogpoort (#6973)

De dashboardbeheerderaanmelding ondersteunt ook een** aanmelden** OIDC (OpenID Connect) stroom naast het standaard wachtwoord login — wachtwoord login wordt nooit verwijderd, alleen aangevuld:

- Uitgeschakeld tenzij `settings.oidcEnabled === true`** En** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` zijn allemaal geconfigureerd (Instellingen → Auth). `GET /api/auth/oidc/login` retourneert anders `400`.
- `GET /api/auth/oidc/login` ontdekt de `authorization_endpoint` van de `/.well-known/openid-configuration` van de uitgever (valt terug naar `<issuer>/authorize`), bouwt de omleiding URI op van het inkomende verzoek (`x-forwarded-proto` -aware), en verwijst door naar de IdP met een willekeurige `state` opgeslagen in een `httpOnly` `oidc_state` cookie.
- `GET /api/auth/oidc/callback` valideert `state`, wisselt de autorisatiecode uit en verifieert de handtekening van het ID token via de JWKS van de uitgever (`jose`'s `createRemoteJWKSet`, in de cache opgeslagen per JWKS URI) met `issuer`/`audience`-controles. Voor toegang tot het dashboard is een niet-lege `oidcAllowedSubjects` lijst, een `oidcAdmissionClaim` beleid of beide vereist. De onderwerpenlijst komt alleen overeen met `sub` of `email` als `email_verified === true`. Het optionele claimbeleid gebruikt een door punten gescheiden ID-token-claimpad (bijvoorbeeld `realm_access.roles`) en een array met geaccepteerde waarden; de opgeloste claim moet een array van tekenreeksen zijn die ten minste één geaccepteerde waarde bevatten. Als beide beleidsregels zijn geconfigureerd, moeten beide worden goedgekeurd. Missing/malformed-claims mislukken, en zonder een van beide beleid weigert de callback login (`not_configured`). Bestaande configuraties voor alleen onderwerpen blijven ongewijzigd.
- Keycloak wijst realm-rollen normaal gesproken toe aan toegangstokens, niet noodzakelijkerwijs ID tokens. Om de realm-rol `admin` te vereisen, configureert u een protocoltoewijzer voor deze client die `realm_access.roles` in zijn bestand bevat**ID-token** en stel vervolgens `oidcAdmissionClaim` in op `{ "path": "realm_access.roles", "values": ["admin"] }`. Controleer de daadwerkelijke ID-tokenclaim voor deze client voordat u alleen-roltoegang inschakelt; de toepassing leest geen toegangstokenrollen. Tokenweigering aan de IdP-zijde kan deze controle aan de toepassingszijde aanvullen, maar vervangt deze niet.
- Bij succes worden dezelfde 30 dagen `auth_token` JWT de wachtwoordaanmeldingsproblemen (`src/app/api/auth/login/route.ts`) weergegeven, plus een `oidc: true` claim die aangeeft hoe de sessie werd geopend. De rest van de dashboardsessiepijplijn (automatisch vernieuwen, cookievlaggen) is ongewijzigd — OIDC vervangt alleen hoe de cookie wordt aangemaakt, niet wat deze toekent. Standaard maken wijzigingen aan IdP roles/groups bestaande OmniRoute sessies niet ongeldig; uitloggen, wachtwoordrotatie of het verlopen van een sessie bepalen nog steeds hun levensduur. Zie [OIDC-sessiehervalidatie](#oidc-session-revalidation) om dat te veranderen.
- Elke `oidc*` instelling (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) bevindt zich in `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings` antwoordt `400 PASSWORD_REQUIRED` tenzij de instantie het beheerwachtwoord als `currentPassword` draagt (`401 PASSWORD_MISMATCH` als het verkeerd is). `oidcDisablePasswordLogin` weigert wachtwoord _login_ (`POST /api/auth/login`) maar behoudt de opgeslagen wachtwoord-hash, en opnieuw verifiëren controleert `currentPassword` er nog steeds op.
- `corsOrigins` en `bruteForceProtection` zitten ook in `SECURITY_IMPACTING_SETTINGS_KEYS` : het losmaken van beide verzwakt de inlogverdedigingen, dus nemen ze dezelfde `currentPassword`-herauthenticatie (het tabblad Beveiliging vraagt erom) en de JSON import verwijdert ze.
- Elke beveiligingsbeleidssleutel — de `SECURITY_IMPACTING_SETTINGS_KEYS`-vermeldingen, elke `oidc*` sleutel en de dashboardsessiestatus — is** alleen voor de operator** op `PATCH /api/settings`: een API-sleutel met beheerbereik of een `oma_` toegangstoken wordt geweigerd met `403` zelfs wanneer deze de juiste `currentPassword` verzendt, en de weigering wordt gecontroleerd als `settings.update_failed` met `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` in `src/lib/api/operatorCredential.ts`). Gewone instellingen (thema, weergavevoorkeuren) blijven beschrijfbaar voor een `manage` sleutel of een `admin` toegangstoken. Elke mutatie van `/api/settings` zelf (en van `/api/settings/require-login`) heeft ook de `admin` access-token scope nodig (`ADMIN_MUTATION_EXACT_PATHS` in `src/server/authz/accessScopes.ts`, exact-path match); `GET` blijft `read` en de andere `/api/settings/*`-subroutes (proxy's, combo-standaardwaarden, modelaliassen, compressie, opschoningen...) behouden de door de methode afgeleide `write` scope, behalve een proxy die een nieuw adres krijgt en zijn opgeslagen referentie (`src/lib/api/savedCredentialAddress.ts`), die `admin` nodig heeft.
- `POST /api/settings/import-json` slaat die herauthenticatie over, dus laat het elke sleutel in `IMPORT_STRIPPED_SETTINGS_KEYS` (hetzelfde bestand) vallen voordat het wordt geschreven: het wachtwoord en `currentPassword`, elke `SECURITY_IMPACTING_SETTINGS_KEYS` invoer en de dashboardsessiestatus (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). Het importeren van een oudere back-up kan daarom een sessie waarin een wachtwoordwijziging of een afmelding al is beëindigd, niet nieuw leven inblazen.

#### OIDC-sessierevalidatie

`oidcSessionRevalidationMinutes` (standaard `0` = uit, hooguit `1440`) zorgt ervoor dat OmniRoute de identiteitsprovider opnieuw vraagt of een OIDC-dashboardsessie mag doorgaan. `15` is een redelijk begin. Stel het in met `PATCH /api/settings`. Het heeft `STORAGE_ENCRYPTION_KEY` nodig; zonder één mislukt het verzoek met `OIDC_REVALIDATION_ENCRYPTION_REQUIRED`. Wachtwoord- en wachtwoordsessies en OIDC tokens op `/v1/*` worden niet beïnvloed.

**Hoe het werkt.** Bij het inloggen wordt het vernieuwingstoken gecodeerd op de server opgeslagen in het record van die sessie. Het wordt nooit in een cookie, log of API-antwoord geplaatst. Zodra het interval is verstreken, activeert het volgende verzoek van een persoon die het dashboard gebruikt een standaard `grant_type=refresh_token`-oproep (`src/lib/auth/oidcSessionRevalidation.ts`). Parallelle verzoeken delen één oproep en er wordt een geroteerd vernieuwingstoken opgeslagen voordat de sessie wordt voortgezet.

| Antwoord van de aanbieder                                                                         | Resultaat                                                                                                                                                                                               |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Succes, met een ID token voor dezelfde `iss` en `sub` die aan de toelatingsregels voldoet         | De sessie gaat door                                                                                                                                                                                     |
| Succes zonder een ID token                                                                        | De sessie gaat door als de huidige toelatingslijst nog steeds overeenkomt met het onderwerp of de geverifieerde e-mail die is opgeslagen bij het inloggen;** rollen worden niet opnieuw gecontroleerd** |
| Een ongeldig ID token, een andere gebruiker of een gebruiker die niet meer slaagt voor de toegang | De sessie eindigt                                                                                                                                                                                       |
| `invalid_grant`                                                                                   | De sessie eindigt                                                                                                                                                                                       |
| Time-out, netwerkfout, 5xx of een andere fout zoals `invalid_client` (een verkeerd clientgeheim)  | Elke minuut opnieuw geprobeerd; de sessie eindigt na nog eens 10 minuten                                                                                                                                |

Een beëindigde sessie wordt overal geweigerd waar de cookie wordt geaccepteerd en wordt gecontroleerd als `auth.oidc.session_ended` met een `reason` en `sessionFingerprint`. Wanneer een wijziging in de instellingen meerdere sessies tegelijk beëindigt, bevat één rij hun `count` in plaats van een vingerafdruk.

**Vertraging bij intrekking.** Een bij de aanbieder verwijderde gebruiker kan het dashboard blijven gebruiken tot de volgende controle, dus tot aan de interval. Als de provider niet bereikbaar is, of als het tabblad alleen maar aan het pollen is, is de limiet het interval plus 10 minuten. De normale sessieduur geldt nog steeds: deze modus kan een sessie alleen eerder beëindigen.

**Grenzen en bijwerkingen:**

- **Vernieuwingstoken vereist.** Als de provider geen retourneert, mislukt het inloggen met `oidc_error=no_refresh_token` in plaats van een sessie te openen die niet kan worden gecontroleerd. Sommige providers hebben `offline_access` nodig in `oidcScopes`. Zo'n token kan de SSO sessie van de provider overleven, dus het uitloggen daar beëindigt mogelijk de OmniRoute sessie niet. Stel `oidcSessionRevalidationMinutes` korter in dan de levensduur van het vernieuwingstoken van de provider; anders ontmoet elke cheque een verlopen token en beëindigt de sessie.
- **Rollen hebben een vernieuwd ID token nodig.** OpenID Connect laat een provider het weglaten. Vervolgens wordt het einde van de subsidie nog steeds gecontroleerd en wordt de huidige subject/verified-email toelatingslijst toegepast op het onderwerp en de geverifieerde e-mail die is opgeslagen bij het inloggen, maar een verwijderde rol wordt niet opgemerkt. Een vernieuwd ID token dat de claim of het geverifieerde e-mailadres mist dat in uw toelatingsregel staat, slaagt er niet in en de sessie eindigt.
- **Inactieve tabbladen.** Een vernieuwing kan tellen als activiteit bij de provider. Alleen het openen van een pagina, of een verzoek binnen een minuut na invoer van de aanwijzer of toetsenbord, activeert er een. Het dashboard signaleert invoer met de kortstondige `omniroute_active` cookie, die niets oplevert. Een open gelaten tabblad blijft pollen, maar wordt na het interval plus 10 minuten geweigerd. Wanneer de persoon terugkeert, wordt de controle uitgevoerd en gaat de sessie verder als deze slaagt. Na een mislukte controle is die deadline definitief.
- **De modus inschakelen** beëindigt bestaande OIDC-sessies, omdat ze geen opgeslagen vernieuwingstoken hebben. Sessies die worden geopend door een release zonder deze functie hebben geen `oidc` markering en kunnen niet los worden gezien van wachtwoordsessies: ze duren tot uitloggen, een wachtwoordwijziging of het verlopen ervan. Terwijl er één in gebruik blijft, schuift de verlenging van de glijdende sessie de vervaldatum naar voren, tenzij `DASHBOARD_SESSION_MAX_AGE_HOURS` een kortere absolute limiet instelt. Wijzig het beheerwachtwoord om ze in één keer te beëindigen. Het inschakelen van de modus wordt geweigerd terwijl inloggen met een wachtwoord is uitgeschakeld, omdat de bestaande OIDC sessies eindigen en de volgende aanmelding afhankelijk is van het retourneren van een vernieuwingstoken door de provider.
- **De modus uitschakelen** verwijdert alle opgeslagen vernieuwingstokens. Uitloggen, een wachtwoordwijziging en het einde van een sessie verwijderen ze ook. Een verlopen record wordt verwijderd bij de volgende schrijfsessie of geplande opschoning (elke 6 uur), afhankelijk van wat zich het eerst voordoet.
- **`oidcIssuer` of `oidcClientId` wijzigen** beëindigt de betreffende sessies bij de volgende controle. Het token wordt nooit naar de nieuwe provider verzonden.
- **Het beheerwachtwoord wijzigen** van een OIDC sessie geeft aan dat de browser ook uitvalt. Het moet opnieuw inloggen via de provider.
- **Uitloggen is lokaal.** Het verwijdert het opgeslagen token, maar trekt het niet in bij de provider.
- **Back-ups.** Een volledige databaseback-up bevat de gecodeerde tokens, net als andere opgeslagen inloggegevens. Het JSON gedeelte van een export niet.

#### Optioneel TOTP twee-factor login (#16619)

Ingeschreven via Instellingen → Beveiliging; uitgeschakeld totdat de operator het inschakelt (`src/server/auth/dashboardMfa.ts`).

- **Wat het omvat:** wachtwoord login (`POST /api/auth/login`, dat dan `POST /api/auth/mfa/verify` nodig heeft ) en `omniroute connect` (`POST /api/cli/connect`, dat een uitwisseling van alleen wachtwoorden weigert en de code als `totp` aanneemt).
- **Wat er niet onder valt:** OIDC / SSO sign-in (`/api/auth/oidc/callback`) vraagt niet om de OmniRoute TOTP. Het is afhankelijk van de tweede factor van de identiteitsprovider, dus dwing MFA af in de IdP als OIDC is ingeschakeld.
- **Herstel** (apparaat verloren, geen herstelcodes meer, of een factor die niet meer kan worden geverifieerd, bijvoorbeeld nadat `STORAGE_ENCRYPTION_KEY` is gewijzigd):
  1. Start de server opnieuw op met `OMNIROUTE_DISABLE_MFA=true`.
  2. Op de host zelf (loopback peer en loopback `Host`, zoals `http://localhost:20128`), logt u in met het wachtwoord. Alleen voor die herkomst wordt de tweede factor overgeslagen; elke andere oorsprong heeft nog steeds de code nodig.
  3. Voer in Instellingen → Beveiliging → Uitschakelen het wachtwoord in en laat de code blanco. `POST /api/auth/mfa/disable` accepteert alleen een body zonder `code` als de variabele is ingesteld en het verzoek van de host komt; het vereist nog steeds de dashboardsessie en het huidige wachtwoord, en wordt gecontroleerd als `auth.mfa.disabled` met `secondFactor: "recovery_switch"`.
  4. Schakel `OMNIROUTE_DISABLE_MFA` uit, start opnieuw op en schrijf u indien nodig opnieuw in.

## Routeklassen

`src/server/authz/types.ts` definieert drie klassen; elke route die niet deterministisch kan worden geclassificeerd, valt terug op `MANAGEMENT`.

| Klas         | Beschrijving                                                                                                                                           | Verificatie vereist                                                                |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| `PUBLIC`     | Expliciet veilige routes — inloggen, uitloggen, status, gezondheid, onboarding bootstrap.                                                              | Geen                                                                               |
| `CLIENT_API` | Model-serving eindpunten — `/api/v1/*`, `/api/v1beta/*`, plus aliassen `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Bearer-sleutel wanneer de effectieve `REQUIRE_API_KEY` functievlag is ingeschakeld |
| `MANAGEMENT` | Dashboardpagina's, instellingen, providers, sleutels, beheerders- en diagnostische eindpunten.                                                         | Dashboardsessie OR Bearer met `manage`-scope                                       |

Een paar `MANAGEMENT` acties wel** alleen voor de operator** : een `manage` sleutel is niet genoeg. Voor het exporteren van opgeslagen inloggegevens (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), het herstellen van een back-up over de live gegevens (`POST /api/db-backups/import` inclusief `dryRun=true`, `POST /api/db-backups` restore by id, `POST /api/settings/import-json`), het vernietigen van herstelpunten (`DELETE /api/db-backups` cleanup en `PATCH /api/db-backups` omdat de retentie ervan het automatische snoeien na elke back-up aanstuurt) is een dashboardsessie vereist, het lokale CLI onderwerp of inloggen uitgeschakeld. Voor het uitgeven van een synchronisatietoken (`POST /api/sync/tokens`) en het aanmaken van een `admin` CLI toegangstoken (`POST /api/cli/tokens`) is in elke inlogmodus een dashboardsessie of het lokale CLI onderwerp vereist. API sleutels van elk bereik en `oma_` toegangstokens zijn geen inloggegevens van de operator: ze krijgen `403` wanneer er een nodig is. De cheque bevindt zich in `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). Het wijzigen van de inloginstellingen kan ook alleen door de operator: `POST /api/settings/require-login` (stel het beheerwachtwoord in / schakel `requireLogin` in) accepteert alleen die inloggegevens zodra er een wachtwoord bestaat — het bootstrap-venster voor de eerste keer uitvoeren (nog geen wachtwoord) is ongewijzigd — en een dashboardsessie moet `currentPassword` verzenden om het wachtwoord te vervangen of om het inloggen uit te schakelen (`403` als het ontbreekt of verkeerd is, gecontroleerd als `settings.update_failed`). De lokale CLI en een instantie waarbij inloggen is uitgeschakeld behouden het herstelpad en kunnen zonder dit pad een wachtwoord instellen, aangezien beide gebonden zijn aan de host die eigenaar is van de gegevensmap.

Een nieuw wachtwoord beëindigt de dashboardsessies en de synchronisatietokens die daarvoor zijn uitgegeven. Als u een oudere back-up herstelt, worden het wachtwoord, de sessies en de synchronisatietokens hersteld zoals ze waren toen deze werd gemaakt.

## Pijpleiding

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

Vertrouwde interne headers (gedefinieerd in `src/server/authz/headers.ts`) zijn dat wel** ontdaan van inkomende verzoeken** vóór classificatie kunnen — clients `x-omniroute-auth-*` niet vooraf invullen om een onderwerp na te bootsen.

### Beleidscontracten

Elke routeklasse heeft een beleid in `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) — retourneert altijd `allow({ kind: "anonymous", id: "anonymous" })`.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — extraheert Bearer, valideert via `validateApiKey()`. Valt alleen door naar anoniem wanneer de effectieve `REQUIRE_API_KEY` functievlag is uitgeschakeld. De effectieve vlag wordt opgelost via `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`), zodat Dashboard Feature Flags en omgevingsvariabelen `/api/v1/*`, `/api/v1beta/*` en aliassen consistent beheren; fouten in de oplosser worden niet gesloten. Staat dashboardsessieverzoeken toe op client API routes (inclusief `/api/v1/models`, gebruikt door de dashboardmodelcatalogus). Wanneer Entra ID SSO is ingeschakeld, wordt een Bearer die structureel een Entra-token is (drie base64url-segmenten, `RS*` alg, `kid`) afgehandeld door de SSO vertakking** voor** `validateApiKey()` en zijn oordeel is definitief. — valt nooit door naar het API-sleutelpad of de degrade-naar-anonieme vertakking, dus een storing van de identiteitsprovider kan geen open toegang worden. Statische API sleutels worden niet beïnvloed. Zie [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — accepteert dashboardsessies, interne modelsynchronisatieverzoeken (gematcht met `/api/providers/[name]/(sync-models|models)`), of slaat deze volledig over als `isAuthRequired()` false retourneert. Retourneert 403 (`AUTH_001`) wanneer een Bearer-token aanwezig is maar ongeldig, anders 401. Dwingt ook de route-guard-niveaus (LOCAL_ONLY / ALWAYS_PROTECTED) af vóór elke auth-vertakking — zie [Route Guard-niveaus](../security/ROUTE_GUARD_TIERS.md). LOCAL_ONLY paden in `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (vandaag: `/api/mcp/`) zijn toegankelijk vanuit niet-loopback wanneer de Bearer-sleutel de `manage`/`admin` scope of de smalle `mcp:connect` scope (`hasMcpConnectOrManageScope`) draagt, of met een geverifieerde dashboardsessie; alle andere LOCAL_ONLY paden blijven strikte loopback, ongeacht de reikwijdte.

Een succesvol beleid retourneert `AuthSubject` met `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`. Stroomafwaartse handlers kunnen het lezen via `assertAuth(request, "CLIENT_API")` in `src/server/authz/assertAuth.ts` in plaats van de auth-logica opnieuw uit te voeren.

## Lijst met openbare routes

`src/shared/constants/publicApiRoutes.ts` is de expliciete toelatingslijst:

De lijst is opgesplitst per** vorm** , en de splitsing is dragend (GHSA-74g9-q8f6-793h): een voorvoegsel wordt gekoppeld aan `startsWith()`, dus het komt ook overeen met elk aangrenzend pad dat de hoofdletters deelt. `/api/usage/om-usage` als voorvoegsel gemarkeerd `/api/usage/om-usage<anything>` PUBLIC, en Next lost dat op in `/api/usage/[connectionId]` — een handler zonder eigen authenticatie.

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

Alleen-lezen routes zijn openbaar** alleen** voor veilige methoden. Opmerking: `classifyRoute()` sluit `/api/v1/*` en `/api/v1beta/*` uit van de PUBLIC fall-through — Deze zijn altijd `CLIENT_API` dus het Bearer-key-beleid is nog steeds van toepassing.

## Een nieuwe route toevoegen

### Patroon 1 — Openbaar client-API-eindpunt (Bearer-authenticatie)

Routes onder `/api/v1/` en `/api/v1beta/` worden automatisch geclassificeerd als `CLIENT_API`. De middleware dwingt de Bearer-controle af; routehandlers hoeven deze niet opnieuw uit te voeren, maar kunnen het subject uitlezen als dat nuttig is.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... handlerlogica
}
```

### Patroon 2 — Beheereindpunt (sessie of Bearer + manage)

Gebruik `requireManagementAuth()` uit `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... handlerlogica
}
```

`requireManagementAuth()` retourneert `null` bij succes of een JSON-fout-`Response`:

- 401 `AUTH_001` "Authenticatie vereist" — er zijn helemaal geen referenties aanwezig
- 403 — ongeldige Bearer **of** Bearer aanwezig, maar de sleutel mist het bereik `manage` / `admin`

`hasManageScope(scopes)` retourneert true voor `"manage"` of `"admin"`.

### Patroon 3 — Toevoegen aan de openbare toelatingslijst

Kies de verzameling op basis van de vorm, niet op basis van gemak. Eén route hoort in `PUBLIC_API_ROUTES_EXACT` (of in `PUBLIC_READONLY_CORS_API_ROUTES` als deze alleen GET ondersteunt); alleen een echte substructuur hoort in `PUBLIC_API_ROUTE_PREFIXES`, en deze **moet eindigen op `/`**. Door één route in de prefixlijst te plaatsen, worden ook alle aangrenzende paden met dezelfde begintekens openbaar gemaakt — inclusief later toegevoegde siblings met dynamische segmenten (GHSA-74g9-q8f6-793h). Werk de unit-tests bij in `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` en `tests/unit/authz/classify.test.ts`.

## Bereik

Drie naamruimten. Elke checker leest alleen zijn eigen strings. De side-by-side, inclusief waarom `manage` `scopeMatches` mislukt voor `read:compression` en waarom een `read` toegangstoken niet `PATCH /api/keys/{id}` kan zijn, is [Three scope namespaces](../frameworks/MCP-SERVER.md#three-scope-namespaces).

API sleutels bevatten een `scopes` array (opgeslagen als JSON in `api_keys.scopes`, zie `src/lib/db/apiKeys.ts`).

### Beheersbereik

- `manage` / `admin` — `hasManageScope`. Dragertoegang tot beheer- API -routes.
- `mcp:connect`, `self:usage`, `self:account-quota` en `policy:bypass-provider-quota` zijn additieve scopes voor exacte overeenkomsten. Ze zitten buiten `MANAGEMENT_API_KEY_SCOPES`. `mcp:connect` opent alleen de `/api/mcp/` non-loopback carve-out.

### MCP gereedschapsscopes

Catalogus- en matchingregels (identieke tekenreeks, of een toegekend bereik dat eindigt op `*`): [MCP tool scopes](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` in `src/shared/constants/mcpScopes.ts` is de origineel getypte subset, niet die volledige catalogus. De handhaving wordt uitgevoerd in `open-sse/mcp-server/scopeEnforcement.ts` nadat `resolveCallerScopeContext()` bereiken van MCP auth info heeft opgelost, metagegevens heeft aangevraagd of `OMNIROUTE_MCP_SCOPES`. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` schakelt het globaal in (standaard `false`), maar het wordt altijd afgedwongen voor een HTTP/SSE beller wiens API sleutel `manage`/`admin` mist (zie `shouldForceScopeEnforcement()` in `open-sse/mcp-server/scopeEnforcement.ts`), ongeacht de vlag.

### Toegangstokenbereiken

`read` / `write` / `admin` op `oma_live_…` tokens, gerangschikt op `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`). Deze rang geldt alleen voor de toegangstokenreferentie. Zie [Beheerauthenticatie](../guides/MANAGEMENT-AUTH.md).

## Verificatie vereist schakelen

`isAuthRequired()` in `src/shared/utils/apiAuth.ts` beslist of** elk** auth wordt afgedwongen voor een verzoek:

- `settings.requireLogin === false` → auth is globaal uitgeschakeld, behalve voor de altijd beschermde laag (zie [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md) ) en de oproepen die een inloggegevens uitdelen die het accepteert, die dezelfde inloggegevens nodig hebben als bij inloggen: het uitgeven van synchronisatietokens, het aanmaken van CLI toegangstokens op elk bereik, en het maken van een API sleutel met de `manage`/`admin` -scope, het toekennen van die reikwijdte aan een sleutel, of het opnieuw genereren of onthullen van een dergelijke sleutel (`requireCredentialForManagementScopedKey()` in `src/lib/api/requireManagementAuth.ts`). Alleen-inferentietoetsen blijven open. Het schrijven van een beschermde functievlag (`REQUIRE_API_KEY`, de andere beveiligingsvlaggen en de SSRF / TLS / MCP-scope / sandbox-vlaggen vermeld in [Feature Flags](../reference/FEATURE_FLAGS.md#rest-api) ) en het opslaan van de PII maskeringsinstellingen (`PUT /api/settings/pii`) blijven ook een referentie nodig hebben.
- Geen wachtwoord geconfigureerd** En** no `INITIAL_PASSWORD` env var → bootstrap-modus staat de onboarding-wizard en loopback-verzoeken toe, maar voor blootgestelde netwerkverzoeken zijn nog steeds inloggegevens nodig. Uitzondering: voor het schrijven van een beschermde functievlag en het opslaan van de PII maskeringsinstellingen (`PUT /api/settings/pii`) is zelfs een referentie van loopback nodig, dus loopback op zichzelf is daar niet voldoende.
- Elke DB -fout → mislukt gesloten (standaard beveiligd).

Client API -sleutelafdwinging gebruikt `isRequireApiKeyEnabled()` in `src/shared/utils/featureFlags.ts`, niet een directe `process.env.REQUIRE_API_KEY` lezing. Dit is van belang voor geïmplementeerde instances: het in- en uitschakelen `REQUIRE_API_KEY` in Dashboard → Feature Flags slaat een DB -overschrijving op en heeft onmiddellijk invloed op `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` en andere client-API-authenticatiecontroles die deze helper delen. Als het functievlagarchief niet kan worden gelezen, mislukt de client API authenticatie en is er een sleutel vereist.

## Incompatibele wijziging — v3.8.0

De eindpunten `/api/v1/agents/tasks/*` en `/api/resilience/model-cooldowns` **vereisen nu beheerauthenticatie** (commit `588a0333`). Clients die eerder een normale API-sleutel zonder de scope `manage` verzonden, ontvangen `403`. Migratie: wijs de scope `manage` toe aan de sleutel in het API Keys-dashboard of gebruik een aangemelde dashboardsessie.

## Gedragswijziging — v3.8.2

`/api/mcp/*` (de externe MCP-server) is standaard nog steeds LOCAL_ONLY, maar accepteert nu niet-loopbackrequests wanneer de header `Authorization: Bearer <api-key>` de scope `manage` bevat. De uitzondering wordt expliciet per pad beheerd via `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` in `src/server/authz/routeGuard.ts`; het verwante LOCAL_ONLY-prefix `/api/cli-tools/runtime/*` kan bewust NIET worden omzeild, omdat het willekeurige subprocessen kan starten. Anonieme requests naar `/api/mcp/*` die niet van loopback afkomstig zijn, blijven `403 LOCAL_ONLY` retourneren — de standaard voor elk nieuw LOCAL_ONLY-pad blijft strikt beperkt tot loopback. Zie [Route Guard-niveaus](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## Testen

- Unittests: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- Openbare toelatingslijst: `tests/unit/public-api-routes.test.ts`.
- Gericht uitvoeren: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## Foutopsporing

De pijplijn stempelt antwoorden altijd met:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

Voor geauthenticeerde verzoeken bevatten de upstream (handlerzijde) verzoekheaders ook:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Gebruik `assertAuth(req, expectedClass)` binnen handlers — het gooit `AuthzAssertionError` met code `AUTHZ_NOT_INITIALIZED` als de middleware werd omzeild (handig voor het opvangen van configuratieregressies in tests).

## Zie ook

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — auth marker per eindpunt
- [COMPLIANCE.md](../security/COMPLIANCE.md) — auditlog voor auth-gebeurtenissen
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — drie scope-namespaces en MCP tool-scope catalogus
- Bron: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
