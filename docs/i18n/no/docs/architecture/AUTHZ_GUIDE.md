# Authorization Guide (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Kilde til sannhet:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute har en rutebevisst autorisasjonspipeline som porterer hver API forespørsel. Klassifisering er** deterministisk** og** feil-lukket** — alt som ikke kan klassifiseres ender opp som `MANAGEMENT` og krever en økt eller ledelsesgrad. Denne siden forklarer modellen for ingeniører som vedlikeholder ruter eller designer nye endepunkter.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> Kilde: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## To Auth-moduser

### 1. API nøkkel (bærer)

Brukes for OpenAI/Anthropic/Gemini-compatible klienten APIs og noen få administrasjonsruter når nøkkelen har `manage` omfanget.

```
Authorization: Bearer <api-key>
```

Validert av `isValidApiKey()` / `extractApiKey()` i `src/sse/services/auth.ts` og re-eksportert gjennom `src/shared/utils/apiAuth.ts`. Validatoren godtar også `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars som vedvarende passthrough-nøkler (utgave #1350).

### 2. Dashboard-økt (auth_token-informasjonskapsel)

For dashbordsider og admin operasjoner.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

En informasjonskapsel er en økt bare når JWT bekrefter** og** bærer `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Hver forbruker av informasjonskapselen (rutevakt på instrumentpanelet (`isDashboardSessionAuthenticated()`), authz pipeline refresh, WebSocket-håndtrykk, live server, `/api/settings/require-login`, `/api/auth/status`) går gjennom den hjelperen. Andre JWTs signert med `JWT_SECRET` eksisterer — Cursor CLI passthrough mints `iss "omniroute" / aud "cursor-cli"` tokens for nøkkelholdere — og er aldri økter (#13298).

Verifisert av `isDashboardSessionAuthenticated()` i `src/shared/utils/apiAuth.ts`. Rørledningen oppdaterer JWT automatisk når den har færre enn 7 dager igjen i løpet av sin 30-dagers levetid.

En økt kan også avsluttes før de 30 dagene er ute, fordi hver minter går gjennom `mintDashboardSessionToken` (en utstedelsestid `iat` og en id `jti`) og verifikatoren sjekker to innstillinger: `sessionsValidAfter`, satt av en passordendring slik at hver økt som utstedes før den slutter å verifisere (nettleseren som endret passordet får en ny informasjonskapsel), og `revokedDashboardSessions`, som `POST /api/auth/logout` legger til `jti`-økten til. Økter laget av en eldre versjon har ingen av kravene og forblir gyldige til den første passordendringen. Hvis innstillingene ikke kan leses, er økten ikke klarert.

Noen forvaltningsruter aksepterer** heller** modus: informasjonskapsel OR `Bearer <key>` når API tasten har `manage` (eller `admin`) omfang. Dette er det som muliggjør arbeidsflyten "konfigurerbar via API-anrop" lagt til i v3.8.

#### Valgfri OIDC påloggingsport (#6973)

Dashboard-administratorinnloggingen støtter også en** melde deg på** OIDC (OpenID Connect) flyt sammen med standard passordpålogging — passordpålogging blir aldri fjernet, bare supplert:

- Deaktivert med mindre `settings.oidcEnabled === true`** og** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` er alle konfigurert (Settings → Auth). `GET /api/auth/oidc/login` returnerer `400` ellers.
- `GET /api/auth/oidc/login` oppdager `authorization_endpoint` fra utstederens `/.well-known/openid-configuration` (faller tilbake til `<issuer>/authorize`), bygger omdirigeringen URI fra den innkommende forespørselen (`x-forwarded-proto` -aware), og omdirigerer til IdP med en tilfeldig `state` lagret i en `httpOnly` `oidc_state`-informasjonskapsel.
- `GET /api/auth/oidc/callback` validerer `state`, utveksler autorisasjonskoden og verifiserer ID tokenets signatur via utstederens JWKS (`jose`'s `createRemoteJWKSet`, cached per JWKS URI) med `issuer`/`audience` sjekker. Dashboard-tilgang krever en ikke-tom `oidcAllowedSubjects` liste, en `oidcAdmissionClaim` policy eller begge deler. Emnelisten samsvarer bare med `sub` eller `email` når `email_verified === true`. Den valgfrie kravpolicyen tar en punktseparert ID-token-kravsti (for eksempel `realm_access.roles`) og en rekke aksepterte verdier; det løste kravet må være en rekke strenger som inneholder minst én akseptert verdi. Hvis begge policyene er konfigurert, må begge bestå. Missing/malformed-kravene mislykkes lukket, og uten noen av retningslinjene nekter tilbakeringingen pålogging (`not_configured`). Eksisterende konfigurasjoner kun for emne fortsetter uendret.
- Keycloak kartlegger normalt rike roller til tilgangstokener, ikke nødvendigvis ID tokens. For å kreve realm-rollen `admin`, konfigurer en protokolltilordning for denne klienten som inkluderer `realm_access.roles` i sin**ID token** , og sett deretter `oidcAdmissionClaim` til `{ "path": "realm_access.roles", "values": ["admin"] }`. Kontroller det faktiske ID-tokenkravet for denne klienten før du aktiverer kun rolletilgang; applikasjonen leser ikke tilgangstoken-roller. Token-avslag på IdP-siden kan supplere, men erstatter ikke denne sjekk på applikasjonssiden.
- Ved suksess gir den samme 30-dagers `auth_token` JWT passordpåloggingsproblemene (`src/app/api/auth/login/route.ts`), pluss et `oidc: true` krav som markerer hvordan økten ble åpnet. Resten av dashbordøktens pipeline (automatisk oppdatering, informasjonskapselflagg) er uendret — OIDC erstatter bare hvordan informasjonskapselen blir preget, ikke det den gir. Som standard ugyldiggjør ikke endringer i IdP roles/groups eksisterende OmniRoute økter; utlogging, passordrotasjon eller øktens utløp styrer fortsatt levetiden deres. Se [OIDC økt revalidering](#oidc-session-revalidation) for å endre det.
- Hver `oidc*` innstilling (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) er i `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings` svarer `400 PASSWORD_REQUIRED` med mindre kroppen bærer administrasjonspassordet som `currentPassword` (`401 PASSWORD_MISMATCH` når det er feil). `oidcDisablePasswordLogin` nekter passord _login_ (`POST /api/auth/login`), men beholder det lagrede passordet hash, og re-auth sjekker fortsatt `currentPassword` mot det.
- `corsOrigins` og `bruteForceProtection` er også i `SECURITY_IMPACTING_SETTINGS_KEYS` : å løsne enten svekker påloggingsforsvaret, så de tar den samme `currentPassword` re-authoriseringen (Sikkerhet-fanen ber om det) og JSON importen dropper dem.
- Hver sikkerhetspolicynøkkel — `SECURITY_IMPACTING_SETTINGS_KEYS`-oppføringene, hver `oidc*` nøkkel og dashbord-sesjonstilstanden — er** kun for operatør** på `PATCH /api/settings`: en API-nøkkel med administreringsomfang eller et `oma_`-tilgangstoken nektes med `403` selv når den sender riktig `currentPassword`, og avslaget revideres som `settings.update_failed` med `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` i `src/lib/api/operatorCredential.ts`). Vanlige innstillinger (tema, visningspreferanser) forblir skrivbare for en `manage` nøkkel eller en `admin`-tilgangstoken. Hver mutasjon av selve `/api/settings` (og av `/api/settings/require-login`) trenger også `admin`-tilgangstoken-omfanget (`ADMIN_MUTATION_EXACT_PATHS` i `src/server/authz/accessScopes.ts`, nøyaktig-bane-match); `GET` forblir `read`, og de andre `/api/settings/*`-underrutene (proxies, combo-standarder, modellaliaser, komprimering, purges ...) beholder det metodeutledede `write` omfanget, bortsett fra en proxy som får en ny adresse og beholder sin lagrede legitimasjon (`src/lib/api/savedCredentialAddress.ts`), som trenger `admin`.
- `POST /api/settings/import-json` hopper over den re-authoriseringen, så den slipper hver tast i `IMPORT_STRIPPED_SETTINGS_KEYS` (samme fil) før du skriver: passordet og `currentPassword`, hver `SECURITY_IMPACTING_SETTINGS_KEYS` oppføring og dashbord-sesjonstilstanden (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). Import av en eldre sikkerhetskopi kan derfor ikke gjenopplive en økt der en passordendring eller en utlogging allerede er avsluttet.

#### OIDC økt revalidering

`oidcSessionRevalidationMinutes` (standard `0` = av, høyst `1440`) får OmniRoute til å spørre identitetsleverandøren igjen om en OIDC-dashbordøkt kan fortsette. `15` er en fornuftig start. Sett den med `PATCH /api/settings`. Den trenger `STORAGE_ENCRYPTION_KEY`; uten en forespørsel mislykkes med `OIDC_REVALIDATION_ENCRYPTION_REQUIRED`. Passord- og passordøkter og OIDC tokens på `/v1/*` påvirkes ikke.

**Hvordan det fungerer.** Ved pålogging lagres oppdateringstokenet på serveren, kryptert, i posten for den økten. Det legges aldri i en informasjonskapsel, en logg eller et API-svar. Når intervallet har gått, utløser neste forespørsel fra en person som bruker dashbordet et standard `grant_type=refresh_token`-anrop (`src/lib/auth/oidcSessionRevalidation.ts`). Parallelle forespørsler deler én samtale, og et rotert oppdateringstoken lagres før økten fortsetter.

| Leverandørens svar                                                                                   | Resultat                                                                                                                                                       |
| ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Suksess, med et ID token for samme `iss` og `sub` som passerer opptaksreglene                        | Økten fortsetter                                                                                                                                               |
| Suksess uten et ID token                                                                             | Økten fortsetter hvis gjeldende godkjenningsliste fortsatt samsvarer med emnet eller bekreftet e-post lagret ved pålogging;** roller kontrolleres ikke igjen** |
| Et ugyldig ID token, en annen bruker eller en bruker som ikke lenger består adgangen                 | Økten avsluttes                                                                                                                                                |
| `invalid_grant`                                                                                      | Økten avsluttes                                                                                                                                                |
| Tidsavbrudd, nettverksfeil, 5xx eller en annen feil som `invalid_client` (en feil klienthemmelighet) | Prøvde på nytt hvert minutt; økten avsluttes etter 10 minutter til                                                                                             |

En avsluttet økt blir avvist overalt hvor informasjonskapselen godtas, og blir revidert som `auth.oidc.session_ended` med `reason` og `sessionFingerprint`. Når en endring av innstillingene avslutter flere økter samtidig, har en rad deres `count` i stedet for et fingeravtrykk.

**Tilbakekallingsforsinkelse.** En bruker som er fjernet hos leverandøren kan fortsette å bruke dashbordet til neste kontroll, så i opptil intervallet. Hvis leverandøren ikke kan nås, eller fanen kun er polling, er grensen intervallet pluss 10 minutter. Den normale øktens levetid gjelder fortsatt: denne modusen kan bare avslutte en økt tidligere.

**Begrensninger og bivirkninger:**

- **Oppdater token kreves.** Hvis leverandøren ikke returnerer noen, mislykkes påloggingen med `oidc_error=no_refresh_token` i stedet for å åpne en økt som ikke kan kontrolleres. Noen leverandører trenger `offline_access` i `oidcScopes`. Et slikt token kan overleve leverandørens egen SSO økt, så avlogging der vil kanskje ikke avslutte OmniRoute økten. Sett `oidcSessionRevalidationMinutes` kortere enn levetiden til leverandørens oppdateringstoken; ellers møter hver sjekk et utløpt token og avslutter økten.
- **Roller trenger et oppdatert ID token.** OpenID Connect lar en leverandør utelate det. Da er slutten av bevilgningen fortsatt sjekket og gjeldende subject/verified-email godkjenningsliste blir brukt på emnet og bekreftet e-post lagret ved pålogging, men en fjernet rolle blir ikke lagt merke til. Et oppdatert ID token som mangler kravet eller bekreftet e-post som opptaksregelen din leser, passerer ikke den, og økten avsluttes.
- **Inaktive faner.** En oppdatering kan telle som aktivitet hos leverandøren. Bare åpning av en side, eller en forespørsel innen et minutt etter peker- eller tastaturinndata, utløser en. Dashbordet signaliserer input med den kortvarige `omniroute_active` informasjonskapselen, som ikke gir noe. En fane som står åpen fortsetter å stemme, men blir avvist etter intervallet pluss 10 minutter. Når personen kommer tilbake, foretas kontrollen da og økten fortsetter hvis den passerer. Etter en mislykket sjekk er fristen endelig.
- **Slå på modusen** avslutter eksisterende OIDC-økter, fordi de ikke har noe lagret oppdateringstoken. Økter åpnet av en utgivelse uten denne funksjonen har ikke noe `oidc` merke og kan ikke skilles fra passordøkter: de varer til utlogging, endring av passord eller utløp. Mens en holdes i bruk, flytter fornyelsen av glidende økter utløpet fremover, med mindre `DASHBOARD_SESSION_MAX_AGE_HOURS` setter en kortere absolutt grense. Endre administrasjonspassordet for å avslutte dem med en gang. Å slå på modusen nektes mens passordpålogging er deaktivert, fordi de eksisterende OIDC øktene avsluttes og neste pålogging vil avhenge av at leverandøren returnerer et oppdateringstoken.
- **Slå av modusen** sletter alle lagrede oppdateringstokener. Logg ut, endring av passord og slutten av en økt sletter dem også. En utløpt post fjernes ved neste øktskriving eller planlagt opprydding (hver 6. time), avhengig av hva som kommer først.
- **Endre `oidcIssuer` eller `oidcClientId`** avslutter de berørte øktene ved neste kontroll. Tokenet sendes aldri til den nye leverandøren.
- **Endre administrasjonspassordet** fra en OIDC-økt logger den nettleseren ut også. Den må logge på via leverandøren på nytt.
- **Avmelding er lokal.** Den sletter det lagrede tokenet, men trekker det ikke tilbake hos leverandøren.
- **Sikkerhetskopier.** En fullstendig sikkerhetskopi av databasen inneholder de krypterte tokens, som andre lagrede legitimasjoner. JSON delen av en eksport gjør det ikke.

#### Valgfri TOTP tofaktorpålogging (#16619)

Registrert fra Settings → Security; av til operatøren slår den på (`src/server/auth/dashboardMfa.ts`).

- **Hva den dekker:** passordpålogging (`POST /api/auth/login`, som da trenger `POST /api/auth/mfa/verify`) og `omniroute connect` (`POST /api/cli/connect`, som nekter en passordutveksling og tar koden som `totp`).
- **Hva den ikke dekker:** OIDC / SSO-pålogging (`/api/auth/oidc/callback`) ber ikke om OmniRoute TOTP. Den er avhengig av identitetsleverandørens egen andre faktor, så håndhev MFA i IdP hvis OIDC er aktivert.
- **Bedring** (tapt enhet, ingen gjenopprettingskoder igjen, eller en faktor som ikke lenger kan verifiseres, for eksempel etter at `STORAGE_ENCRYPTION_KEY` er endret):
  1. Start serveren på nytt med `OMNIROUTE_DISABLE_MFA=true`.
  2. På selve verten (loopback peer og loopback `Host`, for eksempel `http://localhost:20128`), logg på med passordet. Den andre faktoren hoppes bare over for den opprinnelsen; hver annen opprinnelse trenger fortsatt koden.
  3. I Innstillinger → Security → Disable, skriv inn passordet og la koden stå tom. `POST /api/auth/mfa/disable` aksepterer en body uten `code` bare mens variabelen er satt og forespørselen kommer fra verten; den krever fortsatt dashbordøkten og gjeldende passord, og blir revidert som `auth.mfa.disabled` med `secondFactor: "recovery_switch"`.
  4. Deaktiver `OMNIROUTE_DISABLE_MFA`, start på nytt og registrer deg på nytt om nødvendig.

## Ruteklasser

`src/server/authz/types.ts` definerer tre klasser; enhver rute som ikke kan klassifiseres deterministisk faller tilbake til `MANAGEMENT`.

| Klasse       | Beskrivelse                                                                                                                                                | Godkjenning kreves                                                           |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `PUBLIC`     | Eksplisitt sikre ruter — pålogging, utlogging, status, helse, onboarding bootstrap.                                                                        | Ingen                                                                        |
| `CLIENT_API` | Modellserverende endepunkter — `/api/v1/*`, `/api/v1beta/*`, pluss aliaser `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Bærernøkkel når det effektive `REQUIRE_API_KEY` funksjonsflagget er aktivert |
| `MANAGEMENT` | Dashboard-sider, innstillinger, leverandører, nøkler, admin- og diagnostikkendepunkter.                                                                    | Dashboard session OR Bearer med `manage` scope                               |

Noen få `MANAGEMENT`-handlinger er** kun for operatør** : en `manage` nøkkel er ikke nok. Eksportering av lagret legitimasjon (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), gjenoppretting av en sikkerhetskopi over live-dataene (`POST /api/db-backups/import` inkludert `dryRun=true`, `POST /api/db-backups` restore by id, `POST /api/settings/import-json`), ødeleggelse av gjenopprettingspunkter (`DELETE /api/db-backups` opprydding og `PATCH /api/db-backups` fordi oppbevaringen den vedvarer driver den automatiske beskjæringen etter hver sikkerhetskopi av emnet for zdq-panelet, loggbar CLI-innholdssøkt, logg-in). Utstedelse av et synkroniseringstoken (`POST /api/sync/tokens`) og preging av et `admin` CLI-tilgangstoken (`POST /api/cli/tokens`) krever en dashbordøkt eller det lokale CLI emnet i hver påloggingsmodus. API nøkler av ethvert omfang og `oma_`-tilgangstokener er ikke operatørlegitimasjon: de får `403` når en er nødvendig. Sjekken lever i `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). Endring av påloggingsinnstillingene er også kun for operatøren: `POST /api/settings/require-login` (angi administrasjonspassordet / veksle `requireLogin`) godtar kun disse legitimasjonene når et passord eksisterer — det første oppstartsvinduet (ingen passord ennå) er uendret — og en dashbordøkt må sende `currentPassword` for å erstatte passordet eller for å slå av pålogging (`403`, feil når det mangler eller `settings.update_failed`). Den lokale CLI og en forekomst med pålogging deaktivert beholder gjenopprettingsbanen og kan sette et passord uten den, siden begge er bundet til verten som eier datakatalogen.

Et nytt passord avslutter dashbordøktene og synkroniseringstokenene som er utstedt før det. Gjenoppretting av en eldre sikkerhetskopi bringer tilbake passordet, øktene og synkroniseringstokenene slik de var da det ble laget.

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

Klarerte interne overskrifter (definert i `src/server/authz/headers.ts`) er** fjernet fra innkommende forespørsler** før klassifisering kan — klienter ikke forhåndsutfylle `x-omniroute-auth-*` for å etterligne et emne.

### Forsikringskontrakter

Hver ruteklasse har en policy i `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) — returnerer alltid `allow({ kind: "anonymous", id: "anonymous" })`.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — trekker ut bærer, validerer via `validateApiKey()`. Faller gjennom til anonym bare når det effektive `REQUIRE_API_KEY` funksjonsflagget er deaktivert. Det effektive flagget løses gjennom `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) så Dashboard-funksjonsflagg og miljøvariabler styrer `/api/v1/*`, `/api/v1beta/*` og aliaser konsekvent; løser feil feil lukket. Tillater dashboard-øktforespørsler på klientens API ruter (inkludert `/api/v1/models`, brukt av dashbordmodellkatalogen). Når Entra ID SSO er aktivert, håndteres en bærer som strukturelt er en Entra-token (tre base64url-segmenter, `RS*` alg, `kid`) av SSO -grenen** før** `validateApiKey()` og dens dom er endelig — den faller aldri gjennom til API-nøkkelbanen eller grenen degradere-til-anonym, så et brudd på identitetsleverandøren kan ikke bli åpen tilgang. Statiske API nøkler påvirkes ikke. Se [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — aksepterer dashbordøkter, interne modellsynkroniseringsforespørsler (matchet mot `/api/providers/[name]/(sync-models|models)`), eller hopper over helt hvis `isAuthRequired()` returnerer falsk. Returnerer 403 (`AUTH_001`) når et bærertoken er tilstede, men ugyldig, ellers 401. Håndhever også rutevaktnivåene (LOCAL_ONLY / ALWAYS_PROTECTED) før en hvilken som helst autentiseringsgren — se [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md). LOCAL_ONLY -baner i `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (i dag: `/api/mcp/`) kan nås fra ikke-loopback når bærer-tasten har `manage`/`admin` omfanget eller det smale `mcp:connect` omfanget (`hasMcpConnectOrManageScope`), eller med en autentisert dashbord-økt; alle andre LOCAL_ONLY baner forblir strenge tilbakeløp uavhengig av omfang.

En vellykket policy returnerer `AuthSubject` med `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`. Nedstrømsbehandlere kan lese den via `assertAuth(request, "CLIENT_API")` i `src/server/authz/assertAuth.ts` i stedet for å kjøre autentiseringslogikk på nytt.

## Liste over offentlige ruter

`src/shared/constants/publicApiRoutes.ts` er den eksplisitte tillatelseslisten:

Listen er delt etter** form** , og delingen er bærende (GHSA-74g9-q8f6-793h): et prefiks matches med `startsWith()`, så det samsvarer også med hver tilstøtende bane som deler sine ledende tegn. `/api/usage/om-usage` som et prefiks merket `/api/usage/om-usage<anything>` PUBLIC, og Next løser det for å `/api/usage/[connectionId]` — en behandler uten egen auth.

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

Ruter med lesetilgang er offentlige** bare** for sikre metoder. Merk: `classifyRoute()` ekskluderer `/api/v1/*` og `/api/v1beta/*` fra PUBLIC fall-through — disse er alltid `CLIENT_API` så bærernøkkelen gjelder fortsatt.

## Legge til en ny rute

### Mønster 1 — Offentlig klient-API-endepunkt (Bearer-autentisering)

Ruter under `/api/v1/` og `/api/v1beta/` klassifiseres automatisk som `CLIENT_API`. Mellomvaren håndhever Bearer-kontrollen. Rutehåndtererne trenger ikke å gjenta den, men kan lese subjektet dersom det er nyttig.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... håndteringslogikk
}
```

### Mønster 2 — Administrasjonsendepunkt (økt eller Bearer + administrasjon)

Bruk `requireManagementAuth()` fra `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... håndteringslogikk
}
```

`requireManagementAuth()` returnerer `null` ved suksess eller en JSON-feil som `Response`:

- 401 `AUTH_001` "Autentisering kreves" — ingen påloggingsopplysninger
- 403 — ugyldig Bearer **eller** Bearer finnes, men nøkkelen mangler omfanget `manage` / `admin`

`hasManageScope(scopes)` returnerer true for `"manage"` eller `"admin"`.

### Mønster 3 — Legge til i den offentlige tillatelseslisten

Velg mengde etter form, ikke bekvemmelighet. Én rute skal legges i `PUBLIC_API_ROUTES_EXACT` (eller `PUBLIC_READONLY_CORS_API_ROUTES` dersom den bare støtter GET). Bare et reelt undertre skal legges i `PUBLIC_API_ROUTE_PREFIXES`, og det **må slutte med `/`**. Hvis en enkeltstående rute legges i prefikslisten, blir også alle tilstøtende stier som deler de innledende tegnene, offentlige — inkludert søskenruter med dynamiske segmenter som legges til senere (GHSA-74g9-q8f6-793h). Oppdater enhetstestene i `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` og `tests/unit/authz/classify.test.ts`.

## Omfang

Tre navneområder. Hver brikke leser bare sine egne strenger. Side-ved-side, inkludert hvorfor `manage` mislykkes `scopeMatches` for `read:compression` og hvorfor et `read` tilgangstoken ikke kan `PATCH /api/keys/{id}`, er [Three scope namespaces](../frameworks/MCP-SERVER.md#three-scope-namespaces).

API nøkler har en `scopes` matrise (lagret som JSON i `api_keys.scopes`, se `src/lib/db/apiKeys.ts`).

### Ledelsesomfang

- `manage` / `admin` — `hasManageScope`. Bærertilgang til administrasjons- API ruter.
- `mcp:connect`, `self:usage`, `self:account-quota` og `policy:bypass-provider-quota` er additive eksakt-match-omfang. De sitter utenfor `MANAGEMENT_API_KEY_SCOPES`. `mcp:connect` åpner kun `/api/mcp/` non-loopback carve-out.

### MCP verktøyskoper

Katalog og samsvarsregler (identisk streng, eller et gitt omfang som slutter på `*`): [MCP tool scopes](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` i `src/shared/constants/mcpScopes.ts` er det originale undersettet, ikke den fullstendige katalogen. Håndhevelse kjører i `open-sse/mcp-server/scopeEnforcement.ts` etter at `resolveCallerScopeContext()` løser omfang fra MCP auth info, request metadata eller `OMNIROUTE_MCP_SCOPES`. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` slår den på globalt (standard `false`), men den blir alltid håndhevet for en HTTP/SSE oppringer hvis API nøkkel mangler `manage`/`admin` (se `shouldForceScopeEnforcement()` i `open-sse/mcp-server/scopeEnforcement.ts`), uavhengig av flagget.

### Omfang med tilgangstoken

`read` / `write` / `admin` på `oma_live_…` tokens, rangert etter `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`). Denne rangeringen gjelder kun for tilgangstoken-legitimasjonen. Se [Administrasjonsautentisering](../guides/MANAGEMENT-AUTH.md).

## Auth Required Switch

`isAuthRequired()` i `src/shared/utils/apiAuth.ts` avgjør om** noen** auth håndheves for en forespørsel:

- `settings.requireLogin === false` → auth er globalt deaktivert, bortsett fra det alltid beskyttede nivået (se [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md) ) og anropene som deler ut en legitimasjon den aksepterer, som trenger samme legitimasjon som med pålogging: utstede synkroniseringstokener, prege CLI tilgangstokener uansett omfang, og opprette en API nøkkel med a `manage`-nøkkelen,`admin` -tasten, nøkkel, eller regenerering eller avsløring av en slik nøkkel (`requireCredentialForManagementScopedKey()` in `src/lib/api/requireManagementAuth.ts`). Nøkler som kun kan følges, forblir åpne. Å skrive et beskyttet funksjonsflagg (`REQUIRE_API_KEY`, de andre sikkerhetsflaggene og SSRF / TLS / MCP-scope / sandbox-flaggene oppført i [Feature Flags](../reference/FEATURE_FLAGS.md#rest-api) ) og lagre PII maskeringsinnstillingene (`PUT /api/settings/pii`) trenger også en legitimasjon.
- Ingen passord konfigurert** og** no `INITIAL_PASSWORD` env var → bootstrap-modus tillater onboarding-veiviseren og loopback-forespørsler, men eksponerte nettverksforespørsler trenger fortsatt legitimasjon. Unntak: å skrive et beskyttet funksjonsflagg og lagre PII maskeringsinnstillingene (`PUT /api/settings/pii`) trenger en legitimasjon selv fra loopback, så loopback i seg selv er ikke nok der.
- Enhver DB -feil → fails closed (sikker som standard).

Client API key enforcement bruker `isRequireApiKeyEnabled()` i `src/shared/utils/featureFlags.ts`, ikke en direkte `process.env.REQUIRE_API_KEY` lesing. Dette er viktig for utplasserte forekomster: veksling `REQUIRE_API_KEY` i Dashboard → Feature Flags lagrer en DB overstyring og påvirker umiddelbart `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` og andre klient-API-autentiseringssjekker som deler denne hjelperen. Hvis funksjonsflagglageret ikke kan leses, mislykkes klient- API authoriseringen og krever en nøkkel.

## Inkompatibel endring — v3.8.0

Endepunktene `/api/v1/agents/tasks/*` og `/api/resilience/model-cooldowns` **krever nå administrasjonsautentisering** (commit `588a0333`). Klienter som tidligere sendte en vanlig API-nøkkel uten tilgangsområdet `manage`, mottar `403`. Migrering: Gi enten nøkkelen tilgangsområdet `manage` i API Keys-kontrollpanelet, eller bruk en innlogget kontrollpaneløkt.

## Atferdsendring — v3.8.2

`/api/mcp/*` (den eksterne MCP-serveren) er fortsatt LOCAL_ONLY som standard, men godtar nå forespørsler som ikke kommer fra tilbakekoblingsgrensesnittet, når `Authorization: Bearer <api-key>`-headeren har tilgangsområdet `manage`. Unntaket aktiveres eksplisitt per bane via `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` i `src/server/authz/routeGuard.ts`; det beslektede LOCAL_ONLY-prefikset `/api/cli-tools/runtime/*` kan med hensikt IKKE omgås fordi det kan starte vilkårlige underprosesser. Anonyme forespørsler til `/api/mcp/*` som ikke kommer fra tilbakekoblingsgrensesnittet, returnerer fortsatt `403 LOCAL_ONLY` — standarden for alle nye LOCAL_ONLY-baner er fortsatt streng tilbakekobling. Se [Nivåer for rutebeskyttelse](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## Testing

- Enhetstester: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- Offentlig tillatelsesliste: `tests/unit/public-api-routes.test.ts`.
- Kjør målrettet: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## Feilsøking

Rørledningen stempler alltid svar med:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

For autentiserte forespørsler inkluderer oppstrøms (handler-side) forespørselshodene også:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Bruk `assertAuth(req, expectedClass)` inne i behandlere — det kaster `AuthzAssertionError` med kode `AUTHZ_NOT_INITIALIZED` hvis mellomvaren ble forbigått (nyttig for å fange opp konfigurasjonsregresjoner i tester).

## Se også

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — autentiseringsmarkør per endepunkt
- [COMPLIANCE.md](../security/COMPLIANCE.md) — revisjonslogg for autentiseringshendelser
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — tre omfang-navneområder og MCP verktøy-omfangskatalog
- Kilde: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
