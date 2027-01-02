# Authorization Guide (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Sandhedens kilde:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute har en rutebevidst autorisationspipeline, der porterer hver API anmodning. Klassificering er** deterministisk** og** fejl-lukket** — alt, der ikke kan klassificeres, ender som `MANAGEMENT` og kræver et sessions- eller management-grade token. Denne side forklarer modellen for ingeniører, der vedligeholder ruter eller designer nye endepunkter.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> Kilde: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## To Auth Modes

### 1. API nøgle (bærer)

Bruges til OpenAI/Anthropic/Gemini-compatible klienten APIs og nogle få administrationsruter, når nøglen har `manage` omfanget.

```
Authorization: Bearer <api-key>
```

Valideret af `isValidApiKey()` / `extractApiKey()` i `src/sse/services/auth.ts` og reeksporteret gennem `src/shared/utils/apiAuth.ts`. Validatoren accepterer også `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars som vedvarende passthrough-nøgler (problem #1350).

### 2. Dashboard-session (auth_token cookie)

Til dashboard-sider og admin-handlinger.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

En cookie er kun en session, når JWT bekræfter** og** bærer `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Hver forbruger af cookien (dashboard route guard (`isDashboardSessionAuthenticated()`), authz pipeline refresh, WebSocket handshake, live server, `/api/settings/require-login`, `/api/auth/status`) går gennem denne hjælper. Andre JWTs signeret med `JWT_SECRET` eksisterer — Cursor CLI passthrough mints `iss "omniroute" / aud "cursor-cli"` tokens for nøgleholdere — og er aldrig sessioner (#13298).

Verificeret af `isDashboardSessionAuthenticated()` i `src/shared/utils/apiAuth.ts`. Pipelinen genopfrisker automatisk JWT, når den har færre end 7 dage tilbage i sin 30-dages levetid.

En session kan også afsluttes, før dens 30 dage er gået, fordi hver minter går gennem `mintDashboardSessionToken` (en udgivelsestid `iat` og en id `jti`), og verifikatoren kontrollerer to indstillinger: `sessionsValidAfter`, indstillet af en adgangskodeændring, så hver session, der udstedes, før den stopper med at bekræfte (browseren, der ændrede adgangskoden, får en ny cookie), og `revokedDashboardSessions`, som `POST /api/auth/logout`-sessionen `jti` til. Sessioner, der er præget af en ældre udgivelse, har ingen krav og forbliver gyldige, indtil den første adgangskodeændring. Hvis indstillingerne ikke kan læses, er sessionen ikke tillid.

Nogle ledelsesruter accepterer** enten** tilstand: cookie OR `Bearer <key>` når API tasten har `manage` (eller `admin`) omfanget. Det er det, der aktiverer arbejdsgangen "konfigurerbar via API-opkald" tilføjet i v3.8.

#### Valgfri OIDC login gate (#6973)

Dashboard admin login understøtter også en** opt-in** OIDC (OpenID Connect) flow sammen med standard password login — password login fjernes aldrig, kun suppleret:

- Deaktiveret, medmindre `settings.oidcEnabled === true`** og** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` er alle konfigureret (Settings → Auth). `GET /api/auth/oidc/login` returnerer `400` ellers.
- `GET /api/auth/oidc/login` opdager `authorization_endpoint` fra udstederens `/.well-known/openid-configuration` (falder tilbage til `<issuer>/authorize`), bygger omdirigeringen URI fra den indkommende anmodning (`x-forwarded-proto` -aware), og omdirigerer til IdP med en tilfældig `state` gemt i en `httpOnly` `oidc_state` cookie.
- `GET /api/auth/oidc/callback` validerer `state`, udveksler autorisationskoden og verificerer ID tokenets signatur via udstederens JWKS (`jose`'s `createRemoteJWKSet`, cachelagret pr. JWKS URI) med `issuer`/`audience` checks. Adgang til dashboard kræver en ikke-tom `oidcAllowedSubjects` liste, en `oidcAdmissionClaim`-politik eller begge dele. Emnelisten matcher kun `sub` eller `email` når `email_verified === true`. Den valgfrie kravpolitik tager en punktsepareret ID-token-kravsti (for eksempel `realm_access.roles`) og en række accepterede værdier; det løste krav skal være en række strenge, der indeholder mindst én accepteret værdi. Hvis begge politikker er konfigureret, skal begge bestå. Missing/malformed kravene fejler lukket, og uden nogen af politikkerne nægter tilbagekaldet login (`not_configured`). Eksisterende emnekonfigurationer fortsætter uændret.
- Keycloak kortlægger normalt realm-roller til adgangstokens, ikke nødvendigvis ID-tokens. For at kræve realm-rollen `admin` skal du konfigurere en protokolmapper for denne klient, der inkluderer `realm_access.roles` i sin**ID token** , og indstil derefter `oidcAdmissionClaim` til `{ "path": "realm_access.roles", "values": ["admin"] }`. Tjek det faktiske ID-tokenkrav for denne klient, før du aktiverer kun rolle-adgang; applikationen læser ikke adgangstoken-roller. IdP-side token-afslag kan supplere, men erstatter ikke dette applikationsside-tjek.
- Ved succes giver det den samme 30-dages `auth_token` JWT problemer med adgangskodelogin (`src/app/api/auth/login/route.ts`), plus en `oidc: true` påstand, der markerer, hvordan sessionen blev åbnet. Resten af dashboard-sessionspipelinen (automatisk opdatering, cookie-flag) er uændret — OIDC erstatter kun, hvordan cookien bliver præget, ikke hvad den giver. Som standard ugyldiggør ændringer af IdP roles/groups ikke eksisterende OmniRoute sessioner; logout, adgangskoderotation eller sessionsudløb styrer stadig deres levetid. Se [OIDC session genvalidering](#oidc-session-revalidation) for at ændre det.
- Hver `oidc*` indstilling (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) er i `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings` svarer `400 PASSWORD_REQUIRED` medmindre kroppen bærer administrationsadgangskoden som `currentPassword` (`401 PASSWORD_MISMATCH` når den er forkert). `oidcDisablePasswordLogin` nægter adgangskode _login_ (`POST /api/auth/login`), men beholder den gemte adgangskode hash, og re-auth tjekker stadig `currentPassword` mod det.
- `corsOrigins` og `bruteForceProtection` er også i `SECURITY_IMPACTING_SETTINGS_KEYS` : Løsning enten svækker login-forsvaret, så de tager den samme `currentPassword`-gengodkendelse (fanen Sikkerhed beder om det), og JSON importen dropper dem.
- Hver sikkerhedspolitiknøgle — `SECURITY_IMPACTING_SETTINGS_KEYS` posterne, hver `oidc*` nøgle og dashboardsessionstilstanden — er** kun operatør** på `PATCH /api/settings`: en API-nøgle med styringsområde eller et `oma_` adgangstoken afvises med `403` selv når det sender den rigtige `currentPassword`, og afslaget revideres som `settings.update_failed` med `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` i `src/lib/api/operatorCredential.ts`). Almindelige indstillinger (tema, visningspræferencer) forbliver skrivbare for en `manage` nøgle eller et `admin`-adgangstoken. Enhver mutation af `/api/settings` selv (og af `/api/settings/require-login`) har også brug for `admin`-adgangstoken-omfanget (`ADMIN_MUTATION_EXACT_PATHS` i `src/server/authz/accessScopes.ts`, nøjagtig-sti-match); `GET` forbliver `read`, og de andre `/api/settings/*`-underruter (proxies, combo-standarder, modelaliaser, komprimering, udrensninger...) beholder det metodeudledte `write`-omfang, bortset fra en proxy, der får en ny adresse og beholder sin gemte legitimationsoplysninger (`src/lib/api/savedCredentialAddress.ts`), som har brug for `admin`.
- `POST /api/settings/import-json` springer den gengodkendelse over, så den slipper hver tast i `IMPORT_STRIPPED_SETTINGS_KEYS` (samme fil) før skrivning: adgangskoden og `currentPassword`, hver `SECURITY_IMPACTING_SETTINGS_KEYS` indgang og dashboard-sessionstilstanden (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). Import af en ældre backup kan derfor ikke genoplive en session, hvor en adgangskodeændring eller en log-out allerede er afsluttet.

#### OIDC session genvalidering

`oidcSessionRevalidationMinutes` (standard `0` = off, højst `1440`) får OmniRoute til at spørge identitetsudbyderen igen, om en OIDC dashboard-session må fortsætte. `15` er en fornuftig start. Indstil den med `PATCH /api/settings`. Den har brug for `STORAGE_ENCRYPTION_KEY`; uden en anmodning mislykkes med `OIDC_REVALIDATION_ENCRYPTION_REQUIRED`. Adgangskode- og adgangsnøglesessioner og OIDC tokens på `/v1/*` påvirkes ikke.

**Hvordan det virker.** Ved login gemmes opdateringstokenet på serveren, krypteret, i registreringen af den pågældende session. Det bliver aldrig lagt i en cookie, en log eller et API-svar. Når intervallet er gået, udløser den næste anmodning fra en person, der bruger dashboardet, et standard `grant_type=refresh_token`-opkald (`src/lib/auth/oidcSessionRevalidation.ts`). Parallelle anmodninger deler et opkald, og et roteret opdateringstoken gemmes, før sessionen fortsætter.

| Udbyder svar                                                                                         | Resultat                                                                                                                                                              |
| ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Succes, med et ID token for den samme `iss` og `sub`, der overholder adgangsreglerne                 | Sessionen fortsætter                                                                                                                                                  |
| Succes uden et ID token                                                                              | Sessionen fortsætter, hvis den aktuelle tilladelsesliste stadig matcher emnet eller den bekræftede e-mail, der blev gemt ved login;** roller kontrolleres ikke igen** |
| Et ugyldigt ID token, en anden bruger eller en bruger, der ikke længere består adgangen              | Sessionen slutter                                                                                                                                                     |
| `invalid_grant`                                                                                      | Sessionen slutter                                                                                                                                                     |
| Timeout, netværksfejl, 5xx eller en anden fejl såsom `invalid_client` (en forkert klienthemmelighed) | Forsøgte igen hvert minut; sessionen slutter efter 10 minutter mere                                                                                                   |

En afsluttet session afvises overalt, hvor cookien accepteres, og revideres som `auth.oidc.session_ended` med `reason` og `sessionFingerprint`. Når en indstillingsændring afslutter flere sessioner på én gang, bærer en række deres `count` i stedet for et fingeraftryk.

**Tilbagekaldelsesforsinkelse.** En bruger, der er fjernet hos udbyderen, kan fortsætte med at bruge dashboardet indtil næste kontrol, så i op til intervallet. Hvis udbyderen ikke kan nås, eller fanen kun poller, er grænsen intervallet plus 10 minutter. Den normale sessions levetid gælder stadig: denne tilstand kan kun afslutte en session tidligere.

**Grænser og bivirkninger:**

- **Opdater token påkrævet.** Hvis udbyderen ikke returnerer nogen, mislykkes login med `oidc_error=no_refresh_token` i stedet for at åbne en session, der ikke kan kontrolleres. Nogle udbydere har brug for `offline_access` i `oidcScopes`. Et sådant token kan overleve udbyderens egen SSO session, så det at logge ud der afslutter muligvis ikke OmniRoute sessionen. Indstil `oidcSessionRevalidationMinutes` kortere end levetiden for udbyderens opdateringstoken; ellers møder hver check et udløbet token og afslutter sessionen.
- **Roller har brug for et opdateret ID token.** OpenID Connect lader en udbyder udelade det. Så er slutningen af bevillingen stadig kontrolleret, og den aktuelle subject/verified-email tilladelsesliste påføres emnet og bekræftet e-mail gemt ved login, men en fjernet rolle bemærkes ikke. Et opdateret ID token, der mangler kravet eller den bekræftede e-mail, som din adgangsregel læser, passerer ikke den, og sessionen slutter.
- **Inaktive faner.** En opdatering kan tælle som aktivitet hos udbyderen. Kun åbning af en side eller en anmodning inden for et minut efter markør- eller tastaturindtastning udløser en. Dashboardet signalerer input med den kortvarige `omniroute_active` cookie, som ikke giver noget. En fane, der står åben, fortsætter med at stemme, men afvises efter intervallet plus 10 minutter. Når personen vender tilbage, foretages kontrollen derefter, og sessionen fortsætter, hvis den passerer. Efter en mislykket kontrol er fristen endelig.
- **Tænd for tilstanden** afslutter eksisterende OIDC-sessioner, fordi de ikke har noget gemt opdateringstoken. Sessioner, der åbnes af en udgivelse uden denne funktion, har intet `oidc` mærke og kan ikke skelnes fra adgangskodesessioner: de varer indtil log-out, en adgangskodeændring eller udløb. Mens en forbliver i brug, flytter den glidende sessionsfornyelse sin udløb fremad, medmindre `DASHBOARD_SESSION_MAX_AGE_HOURS` sætter en kortere absolut grænse. Skift administrationsadgangskoden for at afslutte dem med det samme. Aktivering af tilstanden afvises, mens adgangskodelogon er deaktiveret, fordi de eksisterende OIDC sessioner slutter, og det næste login vil afhænge af, at udbyderen returnerer et opdateringstoken.
- **Deaktivering af tilstanden** sletter alle gemte opdateringstokens. Log ud, en adgangskodeændring og slutningen af en session sletter dem også. En udløbet registrering fjernes ved næste sessionsskrivning eller planlagte oprydning (hver 6. time), alt efter hvad der kommer først.
- **Ændring af `oidcIssuer` eller `oidcClientId`** afslutter de berørte sessioner ved deres næste kontrol. Tokenet sendes aldrig til den nye udbyder.
- **Ændring af administrationsadgangskoden** fra en OIDC session logger den browser også ud. Den skal logge ind via udbyderen igen.
- **Afmelding er lokal.** Det sletter det gemte token, men tilbagekalder det ikke hos udbyderen.
- **Sikkerhedskopier.** En fuld database backup indeholder de krypterede tokens, ligesom andre gemte legitimationsoplysninger. JSON delen af en eksport gør det ikke.

#### Valgfri TOTP to-faktor login (#16619)

Tilmeldt fra Indstillinger → Security; slukket, indtil operatøren tænder (`src/server/auth/dashboardMfa.ts`).

- **Hvad det dækker:** password login (`POST /api/auth/login`, som så har brug for `POST /api/auth/mfa/verify`) og `omniroute connect` (`POST /api/cli/connect`, som nægter en adgangskode-kun udveksling og tager koden som `totp`).
- **Hvad det ikke dækker:** OIDC / SSO-logon (`/api/auth/oidc/callback`) beder ikke om OmniRoute TOTP. Den er afhængig af identitetsudbyderens egen anden faktor, så håndhæv MFA i IdP, hvis OIDC er aktiveret.
- **Genopretning** (tabt enhed, ingen gendannelseskoder tilbage eller en faktor, der ikke længere kan verificeres, for eksempel efter `STORAGE_ENCRYPTION_KEY` ændret):
  1. Genstart serveren med `OMNIROUTE_DISABLE_MFA=true`.
  2. På selve værten (loopback peer og loopback `Host`, såsom `http://localhost:20128`), skal du logge ind med adgangskoden. Den anden faktor springes kun over for denne oprindelse; hver anden oprindelse har stadig brug for koden.
  3. I Indstillinger → Security → Deaktiver skal du indtaste adgangskoden og lade koden være tom. `POST /api/auth/mfa/disable` accepterer kun en body uden `code`, mens variablen er indstillet, og anmodningen kommer fra værten; det kræver stadig dashboard-sessionen og den aktuelle adgangskode og revideres som `auth.mfa.disabled` med `secondFactor: "recovery_switch"`.
  4. Fjern `OMNIROUTE_DISABLE_MFA`, genstart, og tilmeld dig igen, hvis det er nødvendigt.

## Ruteklasser

`src/server/authz/types.ts` definerer tre klasser; enhver rute, der ikke kan klassificeres deterministisk, falder tilbage til `MANAGEMENT`.

| klasse       | Beskrivelse                                                                                                                                               | Godkendelse påkrævet                                                       |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `PUBLIC`     | Eksplicit sikre ruter — login, logout, status, sundhed, onboarding bootstrap.                                                                             | Ingen                                                                      |
| `CLIENT_API` | Model-serverende endepunkter — `/api/v1/*`, `/api/v1beta/*`, plus aliaser `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Bærernøgle, når det effektive `REQUIRE_API_KEY` funktionsflag er aktiveret |
| `MANAGEMENT` | Dashboard-sider, indstillinger, udbydere, nøgler, admin- og diagnoseslutpunkter.                                                                          | Dashboard session OR Bearer med `manage` scope                             |

Et par `MANAGEMENT`-handlinger er** kun operatør** : en `manage` nøgle er ikke nok. Eksport af lagrede legitimationsoplysninger (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), gendannelse af en sikkerhedskopi over live-dataene (`POST /api/db-backups/import` inklusive `dryRun=true`, `POST /api/db-backups` restore by id, `POST /api/settings/import-json`), ødelæggelse af gendannelsespunkter (`DELETE /api/db-backups` oprydning og `PATCH /api/db-backups` fordi tilbageholdelsen, det fortsætter, driver den automatiske beskæring efter hver sikkerhedskopiering af det lokale CLI-panel, den lokale zdq-session, der kan afbrydes) Udstedelse af et synkroniseringstoken (`POST /api/sync/tokens`) og prægning af et `admin` CLI adgangstoken (`POST /api/cli/tokens`) kræver en dashboardsession eller det lokale CLI-emne i hver login-tilstand. API nøgler af ethvert omfang og `oma_` adgangstokens er ikke operatørlegitimationsoplysninger: de får `403` når som helst en er påkrævet. Checken lever i `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). Ændring af login-indstillingerne er også kun for operatøren: `POST /api/settings/require-login` (indstil administrationsadgangskoden / til/fra `requireLogin`) accepterer kun disse legitimationsoplysninger, når en adgangskode eksisterer — det første-run bootstrap-vindue (ingen adgangskode endnu) er uændret —, og en dashboard-session skal sende `currentPassword` for at erstatte adgangskoden eller for at slå login fra (`403` når den mangler som `settings.update_failed`, audit eller audit). Den lokale CLI og en instans med login deaktiveret beholder gendannelsesstien og kan angive en adgangskode uden den, da begge er bundet til værten, der ejer databiblioteket.

En ny adgangskode afslutter dashboard-sessionerne og de synkroniseringstokens, der er udstedt før den. Gendannelse af en ældre sikkerhedskopi bringer adgangskoden, sessionerne og synkroniseringstokens tilbage, som de var, da den blev lavet.

## Rørledning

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

Pålidelige interne overskrifter (defineret i `src/server/authz/headers.ts`) er** fjernet fra indgående anmodninger** før klassificering kan — klienter ikke på forhånd udfylde `x-omniroute-auth-*` for at efterligne et emne.

### Forsikringskontrakter

Hver ruteklasse har en politik i `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) — returnerer altid `allow({ kind: "anonymous", id: "anonymous" })`.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — udtrækker bærer, validerer via `validateApiKey()`. Falder kun igennem til anonym, når det effektive `REQUIRE_API_KEY` funktionsflag er deaktiveret. Det effektive flag løses gennem `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`), så Dashboard-funktionsflag og miljøvariabler styrer `/api/v1/*`, `/api/v1beta/*` og aliaser konsekvent; resolver fejl fejl lukket. Tillader anmodninger om dashboard-session på klient- API ruter (inklusive `/api/v1/models`, brugt af dashboard-modelkataloget). Når Entra ID SSO er aktiveret, håndteres en bærer, der strukturelt er en Entra-token (tre base64url-segmenter, `RS*` alg, `kid`) af SSO -grenen** før** `validateApiKey()` og dens dom er endelig — Statiske API nøgler er upåvirkede. Se [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — accepterer dashboard-session, interne modelsynkroniseringsanmodninger (matchet mod `/api/providers/[name]/(sync-models|models)`) eller springer helt over, hvis `isAuthRequired()` returnerer falsk. Returnerer 403 (`AUTH_001`), når et bærer-token er til stede, men ugyldigt, ellers 401. Håndhæver også rutebeskyttelsesniveauerne (LOCAL_ONLY / ALWAYS_PROTECTED) før enhver godkendelsesgren — se [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md). LOCAL_ONLY -stier i `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (i dag: `/api/mcp/`) kan tilgås fra non-loopback, når bærer-tasten bærer `manage`/`admin` -omfanget eller det smalle `mcp:connect` omfang (`hasMcpConnectOrManageScope`), eller med en autentificeret dashboard-session; alle andre LOCAL_ONLY stier forbliver strict-loopback uanset omfang.

En vellykket politik returnerer `AuthSubject` med `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`. Downstream-handlere kan læse det via `assertAuth(request, "CLIENT_API")` i `src/server/authz/assertAuth.ts` i stedet for at køre godkendelseslogik igen.

## Liste over offentlige ruter

`src/shared/constants/publicApiRoutes.ts` er den eksplicitte tilladelsesliste:

Listen er opdelt efter** form** , og opdelingen er bærende (GHSA-74g9-q8f6-793h): et præfiks matches med `startsWith()`, så det matcher også hver tilstødende sti, der deler sine ledende tegn. `/api/usage/om-usage` som et præfiks markeret `/api/usage/om-usage<anything>` PUBLIC, og Next løser det til `/api/usage/[connectionId]` — en handler uden egen godkendelse.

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

Læsebeskyttede ruter er offentlige** kun** for sikre metoder. Bemærk: `classifyRoute()` udelukker `/api/v1/*` og `/api/v1beta/*` fra PUBLIC-fald-through — de er altid `CLIENT_API` så bærernøgle-politikken gælder stadig.

## Tilføjelse af en ny rute

### Mønster 1 — Offentligt klient-API-slutpunkt (Bearer-godkendelse)

Ruter under `/api/v1/` og `/api/v1beta/` klassificeres automatisk som `CLIENT_API`. Middlewaren håndhæver Bearer-kontrollen; rutehandlerne behøver ikke at gentage den, men kan læse subjektet, hvis det er nyttigt.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... handlerlogik
}
```

### Mønster 2 — Administrationsslutpunkt (session eller Bearer + administrér)

Brug `requireManagementAuth()` fra `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... handlerlogik
}
```

`requireManagementAuth()` returnerer `null` ved succes eller en JSON-fejl-`Response`:

- 401 `AUTH_001` "Godkendelse påkrævet" — ingen legitimationsoplysninger overhovedet
- 403 — ugyldig Bearer **eller** Bearer findes, men nøglen mangler omfanget `manage` / `admin`

`hasManageScope(scopes)` returnerer sand for `"manage"` eller `"admin"`.

### Mønster 3 — Tilføjelse til den offentlige tilladelsesliste

Vælg sættet efter form, ikke efter bekvemmelighed. En enkelt rute placeres i `PUBLIC_API_ROUTES_EXACT` (eller `PUBLIC_READONLY_CORS_API_ROUTES`, hvis den kun understøtter GET); kun et reelt undertræ placeres i `PUBLIC_API_ROUTE_PREFIXES`, og det **skal slutte med `/`**. Hvis en enkelt rute placeres på præfikslisten, offentliggøres også alle tilstødende stier, der deler dens indledende tegn — herunder søskenderuter med dynamiske segmenter, som tilføjes senere (GHSA-74g9-q8f6-793h). Opdater enhedstestene i `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` og `tests/unit/authz/classify.test.ts`.

## Omfang

Tre navnerum. Hver brik læser kun sine egne strenge. Side-om-side, herunder hvorfor `manage` fejler `scopeMatches` for `read:compression`, og hvorfor et `read` adgangstoken ikke kan `PATCH /api/keys/{id}`, er [Three scope namespaces](../frameworks/MCP-SERVER.md#three-scope-namespaces).

API nøgler bærer et `scopes` array (lagret som JSON i `api_keys.scopes`, se `src/lib/db/apiKeys.ts`).

### Ledelsens omfang

- `manage` / `admin` — `hasManageScope`. Bæreradgang til styrings- API ruter.
- `mcp:connect`, `self:usage`, `self:account-quota` og `policy:bypass-provider-quota` er additive eksakt-match-omfang. De sidder udenfor `MANAGEMENT_API_KEY_SCOPES`. `mcp:connect` åbner kun `/api/mcp/` non-loopback carve-out.

### MCP værktøj scopes

Katalog og matchningsregler (identisk streng eller et givet omfang, der slutter på `*`): [MCP tool scopes](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` i `src/shared/constants/mcpScopes.ts` er den originale indtastede delmængde, ikke det fulde katalog. Håndhævelse kører i `open-sse/mcp-server/scopeEnforcement.ts` efter `resolveCallerScopeContext()` løser omfang fra MCP auth info, request metadata eller `OMNIROUTE_MCP_SCOPES`. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` slår det til globalt (standard `false`), men det håndhæves altid for en HTTP/SSE kalder, hvis API nøgle mangler `manage`/`admin` (se `shouldForceScopeEnforcement()` i `open-sse/mcp-server/scopeEnforcement.ts`), uanset flaget.

### Adgangstoken-omfang

`read` / `write` / `admin` på `oma_live_…` tokens, rangeret efter `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`). Denne rangering gælder kun for legitimationsoplysningerne for adgangstoken. Se [Administrationsgodkendelse](../guides/MANAGEMENT-AUTH.md).

## Godkendelse påkrævet til/fra

`isAuthRequired()` i `src/shared/utils/apiAuth.ts` afgør om** enhver** auth håndhæves for en anmodning:

- `settings.requireLogin === false` → auth er globalt deaktiveret, bortset fra det altid beskyttede niveau (se [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md) ) og de opkald, der uddeler en legitimationsoplysninger, som den accepterer, som har brug for samme legitimationsoplysninger som med login på: udstedelse af synkroniseringstokens, prægning af CLI adgangstokens i ethvert omfang og oprettelse af en API nøgle med en `admin` -nøgle med `manage`-nøglen, nøgle, eller genskabelse eller afsløring af en sådan nøgle (`requireCredentialForManagementScopedKey()` in `src/lib/api/requireManagementAuth.ts`). Nøgler, der kun kan konkludere, forbliver åbne. At skrive et beskyttet funktionsflag (`REQUIRE_API_KEY`, de andre sikkerhedsflag og SSRF / TLS /MCP-scope/sandbox-flag anført i [Feature Flags](../reference/FEATURE_FLAGS.md#rest-api) ) og gemme PII maskeringsindstillingerne (`PUT /api/settings/pii`) kræver også stadig en legitimationsoplysninger.
- Ingen adgangskode konfigureret** og** no `INITIAL_PASSWORD` env var → bootstrap-tilstand tillader onboarding-guiden og loopback-anmodninger, men blotlagte netværksanmodninger kræver stadig legitimationsoplysninger. Undtagelse: at skrive et beskyttet funktionsflag og gemme PII maskeringsindstillingerne (`PUT /api/settings/pii`) kræver en legitimation selv fra loopback, så loopback i sig selv er ikke nok der.
- Enhver DB fejl → mislykkes lukket (sikker som standard).

Client API -nøglehåndhævelse bruger `isRequireApiKeyEnabled()` i `src/shared/utils/featureFlags.ts`, ikke en direkte `process.env.REQUIRE_API_KEY` læsning. Dette har betydning for implementerede forekomster: Skift af `REQUIRE_API_KEY` i Dashboard → Feature Flags gemmer en DB tilsidesættelse og påvirker øjeblikkeligt `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` og andre klient-API-godkendelsestjek, der deler denne hjælper. Hvis funktionsflaglageret ikke kan læses, lukkes ikke klientens API godkendelse og kræver en nøgle.

## Inkompatibel ændring — v3.8.0

Slutpunkterne `/api/v1/agents/tasks/*` og `/api/resilience/model-cooldowns` **kræver nu administrationsgodkendelse** (commit `588a0333`). Klienter, der tidligere sendte en normal API-nøgle uden adgangsområdet `manage`, modtager `403`. Migrering: Tildel enten nøglen adgangsområdet `manage` i API Keys-dashboardet, eller brug en dashboard-session, hvor der er logget ind.

## Adfærdsændring — v3.8.2

`/api/mcp/*` (den eksterne MCP-server) er stadig LOCAL_ONLY som standard, men accepterer nu anmodninger, der ikke er loopback-anmodninger, når headeren `Authorization: Bearer <api-key>` indeholder adgangsområdet `manage`. Undtagelsen styres eksplicit pr. sti via `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` i `src/server/authz/routeGuard.ts`; det relaterede LOCAL_ONLY-præfiks `/api/cli-tools/runtime/*` kan bevidst IKKE omgås, fordi det kan starte vilkårlige underprocesser. Anonyme anmodninger til `/api/mcp/*`, der ikke er loopback-anmodninger, returnerer fortsat `403 LOCAL_ONLY` — standarden for enhver ny LOCAL_ONLY-sti er fortsat udelukkende at tillade loopback. Se [Niveauer for rutebeskyttelse](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## Test

- Enhedstest: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- Offentlig tilladelsesliste: `tests/unit/public-api-routes.test.ts`.
- Kør fokuseret: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## Fejlretning

Rørledningen stempler altid svar med:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

For godkendte anmodninger inkluderer opstrøms (handler-side) anmodningsheadere også:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Brug `assertAuth(req, expectedClass)` inde i handlere — det kaster `AuthzAssertionError` med kode `AUTHZ_NOT_INITIALIZED`, hvis middlewaren blev omgået (nyttigt til at fange konfigurationsregression i test).

## Se også

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — godkendelsesmarkør pr. slutpunkt
- [COMPLIANCE.md](../security/COMPLIANCE.md) — revisionslog for godkendelseshændelser
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — tre scope-navnerum og MCP-værktøjernes scope-katalog
- Kilde: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
