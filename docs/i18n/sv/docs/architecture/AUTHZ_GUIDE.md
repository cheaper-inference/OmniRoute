# Authorization Guide (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Sanningens källa:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute har en ruttmedveten auktoriseringspipeline som portar varje API förfrågan. Klassificering är** deterministisk** och** felstängd** — allt som inte kan klassificeras slutar som `MANAGEMENT` och kräver en session eller management-grade token. Den här sidan förklarar modellen för ingenjörer som underhåller rutter eller designar nya slutpunkter.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> Källa: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Två Auth-lägen

### 1. API Key (bärare)

Används för OpenAI/Anthropic/Gemini-compatible klienten APIs och några hanteringsvägar när nyckeln har `manage` omfattningen.

```
Authorization: Bearer <api-key>
```

Validerad av `isValidApiKey()` / `extractApiKey()` i `src/sse/services/auth.ts` och återexporterad genom `src/shared/utils/apiAuth.ts`. Validatorn accepterar också `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars som beständiga passthrough-nycklar (problem #1350).

### 2. Dashboardsession (auth_token cookie)

För instrumentpanelsidor och adminoperationer.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

En cookie är en session endast när JWT verifierar** och** bär `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Varje konsument av kakan (ruttskydd för instrumentpanelen (`isDashboardSessionAuthenticated()`), authz pipeline refresh, WebSocket handshake, live server, `/api/settings/require-login`, `/api/auth/status`) går igenom den hjälparen. Andra JWTs signerade med `JWT_SECRET` finns — Cursor CLI passthrough mints `iss "omniroute" / aud "cursor-cli"` tokens för nyckelinnehavare — och är aldrig sessioner (#13298).

Verifierad av `isDashboardSessionAuthenticated()` i `src/shared/utils/apiAuth.ts`. Pipelinen uppdaterar JWT automatiskt när den har färre än 7 dagar kvar under sin 30-dagars livstid.

En session kan också avslutas innan dess 30 dagar är slut, eftersom varje minter går igenom `mintDashboardSessionToken` (en utfärdandetid `iat` och en id `jti`) och verifieraren kontrollerar två inställningar: `sessionsValidAfter`, inställd av en lösenordsändring så att varje session som utfärdas innan den slutar verifiera (webbläsaren som ändrade lösenordet får en ny cookie), och `revokedDashboardSessions`, som `POST /api/auth/logout`-sessionen lägger till `jti`-sessionen till. Sessioner som präglats av en äldre version har inget anspråk och förblir giltiga tills den första lösenordsändringen. Om inställningarna inte kan läsas är sessionen inte betrodd.

Vissa förvaltningsvägar accepteras** antingen** läge: cookie OR `Bearer <key>` när API tangenten har `manage` (eller `admin`) omfattning. Detta är vad som möjliggör det "konfigurerbara via API-anrop"-arbetsflödet som lagts till i v3.8.

#### Valfri OIDC inloggningsport (#6973)

Admininloggningen på instrumentpanelen stöder också en** opt-in** OIDC (OpenID Connect) flöde tillsammans med standardlösenordsinloggningen — lösenordsinloggning tas aldrig bort, bara kompletteras:

- Inaktiverad om inte `settings.oidcEnabled === true`** och** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` är alla konfigurerade (Settings → Auth). `GET /api/auth/oidc/login` returnerar `400` annars.
- `GET /api/auth/oidc/login` upptäcker `authorization_endpoint` från utfärdarens `/.well-known/openid-configuration` (faller tillbaka till `<issuer>/authorize`), bygger omdirigeringen URI från den inkommande begäran (`x-forwarded-proto` -aware), och omdirigerar till IdP med en slumpmässig `state` lagrad i en `httpOnly` `oidc_state` cookie.
- `GET /api/auth/oidc/callback` validerar `state`, byter ut auktoriseringskoden och verifierar ID tokenets signatur via utfärdarens JWKS (`jose` `createRemoteJWKSet`, cachad per JWKS URI) med `issuer`/`audience` kontroller. Tillträde till instrumentpanelen kräver en icke-tom `oidcAllowedSubjects` lista, en `oidcAdmissionClaim`-policy eller båda. Ämneslistan matchar `sub` eller `email` endast när `email_verified === true`. Den valfria anspråkspolicyn tar en prickseparerad ID-token anspråksväg (till exempel `realm_access.roles`) och en uppsättning accepterade värden; det lösta anspråket måste vara en array av strängar som innehåller minst ett accepterat värde. Om båda principerna är konfigurerade måste båda godkännas. Missing/malformed-anspråken misslyckas stängda, och utan någon av policyerna vägrar återuppringningen inloggning (`not_configured`). Befintliga konfigurationer för endast ämne fortsätter oförändrade.
- Keycloak mappar normalt sfärens roller till åtkomsttokens, inte nödvändigtvis ID-tokens. För att kräva realm-rollen `admin`, konfigurera en protokollmappare för den här klienten som inkluderar `realm_access.roles` i sin**ID-token** , ställ sedan in `oidcAdmissionClaim` till `{ "path": "realm_access.roles", "values": ["admin"] }`. Kontrollera det faktiska ID-tokenanspråket för denna klient innan du aktiverar enbart rolltillträde; applikationen läser inte roller för åtkomsttoken. IdP-side-tokenvägran kan komplettera men ersätter inte denna kontroll på applikationssidan.
- Vid framgång får den samma 30-dagars `auth_token` JWT problem med lösenordsinloggning (`src/app/api/auth/login/route.ts`), plus ett `oidc: true` påstående som markerar hur sessionen öppnades. Resten av instrumentpanelens sessionspipeline (automatisk uppdatering, cookie-flaggor) är oförändrad — OIDC ersätter bara hur cookien präglas, inte vad den ger. Som standard ogiltigförklarar inte ändringar av IdP roles/groups befintliga OmniRoute sessioner; utloggning, lösenordsrotation eller sessionsutgång styr fortfarande deras livstid. Se [OIDC sessionsförlängning](#oidc-session-revalidation) för att ändra det.
- Varje `oidc*` inställning (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) är i `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings` svarar `400 PASSWORD_REQUIRED` om inte kroppen bär hanteringslösenordet som `currentPassword` (`401 PASSWORD_MISMATCH` när det är fel). `oidcDisablePasswordLogin` vägrar lösenord _login_ (`POST /api/auth/login`) men behåller det lagrade lösenordet hash, och re-auth kontrollerar fortfarande `currentPassword` mot det.
- `corsOrigins` och `bruteForceProtection` är också i `SECURITY_IMPACTING_SETTINGS_KEYS` : att lossa antingen försvagar inloggningsförsvaret, så de tar samma `currentPassword`-återautentisering (säkerhetsfliken frågar efter det) och JSON importen tar bort dem.
- Varje säkerhetspolicynyckel — `SECURITY_IMPACTING_SETTINGS_KEYS`-posterna, varje `oidc*` nyckel och instrumentpanelens sessionstillstånd — är** endast för operatör** på `PATCH /api/settings`: en API-nyckel eller en `oma_` åtkomsttoken avvisas med `403` även när den skickar rätt `currentPassword`, och vägran granskas som `settings.update_failed` med `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` i `src/lib/api/operatorCredential.ts`). Vanliga inställningar (tema, visningsinställningar) förblir skrivbara för en `manage` nyckel eller en `admin`-åtkomsttoken. Varje mutation av `/api/settings` själv (och av `/api/settings/require-login`) behöver också `admin` access-token scope (`ADMIN_MUTATION_EXACT_PATHS` i `src/server/authz/accessScopes.ts`, exakt-sökvägsmatchning); `GET` förblir `read`, och de andra `/api/settings/*`-undervägarna (proxies, combo-standarder, modellalias, komprimering, utrensningar...) behåller det metodavledda `write`-omfånget, förutom en proxy som får en ny adress och behåller sin sparade referens (`src/lib/api/savedCredentialAddress.ts`), som behöver `admin`.
- `POST /api/settings/import-json` hoppar över den omautenteringen, så den släpper varje tangent i `IMPORT_STRIPPED_SETTINGS_KEYS` (samma fil) innan du skriver: lösenordet och `currentPassword`, varje `SECURITY_IMPACTING_SETTINGS_KEYS` post och instrumentpanelens sessionstillstånd (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). Att importera en äldre säkerhetskopia kan därför inte återuppliva en session där en lösenordsändring eller en utloggning redan avslutats.

#### förlängning av OIDC sessionen

`oidcSessionRevalidationMinutes` (standard `0` = av, högst `1440`) får OmniRoute att fråga identitetsleverantören igen om en OIDC instrumentpanelsession får fortsätta. `15` är en rimlig början. Ställ in den med `PATCH /api/settings`. Den behöver `STORAGE_ENCRYPTION_KEY`; utan en begäran misslyckas med `OIDC_REVALIDATION_ENCRYPTION_REQUIRED`. Lösenords- och lösenordssessioner och OIDC tokens på `/v1/*` påverkas inte.

**Hur det fungerar.** Vid inloggning lagras uppdateringstoken på servern, krypterad, i posten för den sessionen. Det läggs aldrig i en cookie, en logg eller ett API-svar. När intervallet har passerat utlöser nästa begäran från en person som använder instrumentpanelen ett standard `grant_type=refresh_token`-anrop (`src/lib/auth/oidcSessionRevalidation.ts`). Parallella förfrågningar delar ett samtal, och en roterad uppdateringstoken sparas innan sessionen fortsätter.

| Leverantörens svar                                                                              | Resultat                                                                                                                                                                  |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framgång, med en ID token för samma `iss` och `sub` som klarar antagningsreglerna               | Sessionen fortsätter                                                                                                                                                      |
| Framgång utan en ID token                                                                       | Sessionen fortsätter om den aktuella godkännandelistan fortfarande matchar ämnet eller verifierad e-post som sparades vid inloggningen;** roller kontrolleras inte igen** |
| En ogiltig ID token, en annan användare eller en användare som inte längre godkänner tillträdet | Sessionen avslutas                                                                                                                                                        |
| `invalid_grant`                                                                                 | Sessionen avslutas                                                                                                                                                        |
| Timeout, nätverksfel, 5xx eller annat fel som `invalid_client` (en fel klienthemlighet)         | Försökte igen varje minut; sessionen avslutas efter ytterligare 10 minuter                                                                                                |

En avslutad session avvisas överallt där cookien accepteras och granskas som `auth.oidc.session_ended` med `reason` och `sessionFingerprint`. När en inställningsändring avslutar flera sessioner samtidigt, bär en rad deras `count` istället för ett fingeravtryck.

**Återkallelsefördröjning.** En användare som tas bort från leverantören kan fortsätta använda instrumentpanelen tills nästa kontroll, så upp till intervallet. Om leverantören inte kan nås, eller om fliken bara pollar, är gränsen intervallet plus 10 minuter. Den normala sessionens livslängd gäller fortfarande: detta läge kan bara avsluta en session tidigare.

**Begränsningar och biverkningar:**

- **Uppdatera token krävs.** Om leverantören inte returnerar någon, misslyckas inloggningen med `oidc_error=no_refresh_token` istället för att öppna en session som inte kan kontrolleras. Vissa leverantörer behöver `offline_access` i `oidcScopes`. En sådan token kan överleva leverantörens egen SSO session, så att logga ut där kanske inte avslutar OmniRoute sessionen. Ställ in `oidcSessionRevalidationMinutes` kortare än livslängden för leverantörens uppdateringstoken; annars möter varje check en utgången token och avslutar sessionen.
- **Roller behöver en uppdaterad ID token.** OpenID Connect låter en leverantör utelämna det. Sedan kontrolleras fortfarande slutet av anslaget och den aktuella subject/verified-email godkännandelistan appliceras på ämnet och verifierad e-post som sparas vid inloggning, men en borttagen roll märks inte. En uppdaterad ID token som saknar anspråket eller verifierad e-post som din antagningsregel läser klarar inte den, och sessionen avslutas.
- **Inaktiva flikar.** En uppdatering kan räknas som aktivitet hos leverantören. Bara att öppna en sida, eller en begäran inom en minut från pekaren eller tangentbordsinmatning, utlöser en. Instrumentpanelen signalerar inmatning med den kortlivade `omniroute_active` kakan, som inte ger någonting. En flik som lämnas öppen fortsätter omröstningen, men nekas efter intervallet plus 10 minuter. När personen kommer tillbaka görs kontrollen då och sessionen fortsätter om den går igenom. Efter en misslyckad kontroll är den deadline slutlig.
- **Slå på läget** avslutar befintliga OIDC sessioner eftersom de inte har någon lagrad uppdateringstoken. Sessioner som öppnas av en utgåva utan den här funktionen har inget `oidc`-märke och kan inte skiljas från lösenordssessioner: de varar tills du loggar ut, ändrar lösenordet eller löper ut. Medan en hålls i bruk, flyttar den glidande sessionsförnyelsen dess utgång framåt, såvida inte `DASHBOARD_SESSION_MAX_AGE_HOURS` sätter en kortare absolut gräns. Ändra hanteringslösenordet för att avsluta dem på en gång. Aktivering av läget nekas medan lösenordsinloggning är inaktiverad, eftersom de befintliga OIDC sessionerna avslutas och nästa inloggning beror på att leverantören returnerar en uppdateringstoken.
- **Stänger av läget** tar bort alla lagrade uppdateringstoken. Logga ut, byta lösenord och slutet av en session radera dem också. En utgången post tas bort vid nästa sessionsskrivning eller schemalagd rensning (var 6:e timme), beroende på vad som kommer först.
- **Ändra `oidcIssuer` eller `oidcClientId`** avslutar de berörda sessionerna vid nästa kontroll. Token skickas aldrig till den nya leverantören.
- **Ändra hanteringslösenordet** från en OIDC session loggar även den webbläsaren ut. Den måste logga in via leverantören igen.
- **Utloggning sker lokalt.** Den raderar den lagrade tokenen men återkallar den inte hos leverantören.
- **Säkerhetskopieringar.** En fullständig databassäkerhetskopiering innehåller de krypterade tokens, precis som andra lagrade referenser. JSON delen av en export gör det inte.

#### Valfri TOTP tvåfaktorsinloggning (#16619)

Registrerad från Inställningar → Säkerhet; av tills operatören slår på den (`src/server/auth/dashboardMfa.ts`).

- **Vad det omfattar:** lösenordsinloggning (`POST /api/auth/login`, som då behöver `POST /api/auth/mfa/verify`) och `omniroute connect` (`POST /api/cli/connect`, som vägrar byte av endast lösenord och tar koden som `totp`).
- **Vad den inte täcker:** OIDC / SSO-inloggning (`/api/auth/oidc/callback`) frågar inte efter OmniRoute TOTP. Den förlitar sig på identitetsleverantörens egen andra faktor, så tvinga fram MFA i IdP om OIDC är aktiverat.
- **Återhämtning** (förlorad enhet, inga återställningskoder kvar eller en faktor som inte längre kan verifieras, till exempel efter att `STORAGE_ENCRYPTION_KEY` ändrats):
  1. Starta om servern med `OMNIROUTE_DISABLE_MFA=true`.
  2. På själva värden (loopback peer och loopback `Host`, som `http://localhost:20128`), logga in med lösenordet. Den andra faktorn hoppas bara över för det ursprunget; alla andra ursprung behöver fortfarande koden.
  3. I Inställningar → Security → Disable, ange lösenordet och lämna koden tom. `POST /api/auth/mfa/disable` accepterar en body utan `code` endast medan variabeln är inställd och begäran kommer från värden; det kräver fortfarande instrumentpanelsessionen och det aktuella lösenordet och granskas som `auth.mfa.disabled` med `secondFactor: "recovery_switch"`.
  4. Avaktivera `OMNIROUTE_DISABLE_MFA`, starta om och registrera dig igen om det behövs.

## Ruttklasser

`src/server/authz/types.ts` definierar tre klasser; varje rutt som inte kan klassificeras deterministiskt faller tillbaka till `MANAGEMENT`.

| Klass        | Beskrivning                                                                                                                                             | Auth krävs                                                                    |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `PUBLIC`     | Explicit säkra rutter — inloggning, utloggning, status, hälsa, onboarding bootstrap.                                                                    | Ingen                                                                         |
| `CLIENT_API` | Modellbetjänande slutpunkter — `/api/v1/*`, `/api/v1beta/*`, plus alias `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Bärarnyckel när den effektiva `REQUIRE_API_KEY` funktionsflaggan är aktiverad |
| `MANAGEMENT` | Dashboard-sidor, inställningar, leverantörer, nycklar, admin och diagnostikslutpunkter.                                                                 | Dashboard session OR Bearer med `manage` scope                                |

Några `MANAGEMENT`-åtgärder är** endast för operatör** : en `manage` nyckel räcker inte. Att exportera lagrade referenser (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), återställa en säkerhetskopia över livedata (`POST /api/db-backups/import` inklusive `dryRun=true`, `POST /api/db-backups` restore by id, `POST /api/settings/import-json`), förstöra återställningspunkter (`DELETE /api/db-backups` cleanup och `PATCH /api/db-backups` eftersom lagringen den kvarstår driver den automatiska beskärningen efter varje säkerhetskopiering av ämnet för varje lokal CLI inloggning, en lokal zdq-inloggning). Att utfärda en synkroniseringstoken (`POST /api/sync/tokens`) och skapa en `admin` CLI-åtkomsttoken (`POST /api/cli/tokens`) kräver en instrumentpanelsession eller det lokala CLI ämnet i varje inloggningsläge. API nycklar oavsett omfattning och `oma_`-åtkomsttokens är inte operatörsuppgifter: de får `403` närhelst en sådan krävs. Checken lever i `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). Ändring av inloggningsinställningarna är också endast för operatören: `POST /api/settings/require-login` (ställ in hanteringslösenordet / växla `requireLogin`) accepterar endast dessa referenser när ett lösenord finns — det första startfönstret (inget lösenord ännu) är oförändrat — och en instrumentpanelssession måste skicka `currentPassword` för att ersätta lösenordet eller för att stänga av inloggningen (`403` granskning som saknas eller revision som `settings.update_failed`). Den lokala CLI och en instans med inloggning inaktiverad behåller återställningssökvägen och kan ställa in ett lösenord utan den, eftersom båda är bundna till värden som äger datakatalogen.

Ett nytt lösenord avslutar instrumentpanelsessionerna och synkroniseringstoken som utfärdats före det. Genom att återställa en äldre säkerhetskopia återställs lösenordet, sessionerna och synkroniseringstoken som de var när den gjordes.

## Rörledning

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

Pålitliga interna rubriker (definierade i `src/server/authz/headers.ts`) är** tas bort från inkommande förfrågningar** före klassificering kan — -klienter inte förfylla `x-omniroute-auth-*` för att imitera ett subjekt.

### Försäkringsavtal

Varje ruttklass har en policy i `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) — returnerar alltid `allow({ kind: "anonymous", id: "anonymous" })`.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — extraherar bärare, validerar via `validateApiKey()`. Går igenom till anonym endast när den effektiva `REQUIRE_API_KEY` funktionsflaggan är inaktiverad. Den effektiva flaggan löses genom `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) så Dashboard-funktionsflaggor och miljövariabler styr `/api/v1/*`, `/api/v1beta/*` och alias konsekvent; resolver misslyckanden stängs. Tillåter förfrågningar om instrumentpanelsessioner på klientens API rutter (inklusive `/api/v1/models`, som används av instrumentpanelens modellkatalog). När Entra ID SSO är aktiverat, hanteras en bärare som strukturellt är en Entra-token (tre base64url-segment, `RS*` alg, `kid`) av SSO -grenen** före** `validateApiKey()` och dess dom är slutgiltig — den faller aldrig igenom API-nyckelns sökväg eller grenen degradera till anonym, så ett avbrott i identitetsleverantören kan inte bli öppen åtkomst. Statiska API nycklar påverkas inte. Se [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — accepterar instrumentpanelsessioner, interna modellsynkroniseringsbegäranden (matchad mot `/api/providers/[name]/(sync-models|models)`), eller hoppar över helt om `isAuthRequired()` returnerar falskt. Returnerar 403 (`AUTH_001`) när en bärartoken är närvarande men ogiltig, 401 annars. Upprätthåller också ruttskyddsnivåerna (LOCAL_ONLY / ALWAYS_PROTECTED) före någon auktoritetsgren — se [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md). LOCAL_ONLY vägar i `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (idag: `/api/mcp/`) kan nås från icke-loopback när bärartangenten bär `manage`/`admin` omfånget eller det smala `mcp:connect` omfånget (`hasMcpConnectOrManageScope`), eller med en autentiserad instrumentpanelsession; alla andra LOCAL_ONLY vägar förblir strikt-loopback oavsett omfattning.

En framgångsrik policy returnerar `AuthSubject` med `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`. Nedströmshanterare kan läsa den via `assertAuth(request, "CLIENT_API")` i `src/server/authz/assertAuth.ts` istället för att köra autentiseringslogik igen.

## Lista över allmänna vägar

`src/shared/constants/publicApiRoutes.ts` är den explicita godkännandelistan:

Listan är uppdelad efter** form** , och uppdelningen är bärande (GHSA-74g9-q8f6-793h): ett prefix matchas med `startsWith()`, så det matchar också varje intilliggande sökväg som delar dess ledande tecken. `/api/usage/om-usage` som ett prefix markerat `/api/usage/om-usage<anything>` PUBLIC, och Next löser det för att `/api/usage/[connectionId]` — en hanterare utan egen auth.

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

Läsbara rutter är offentliga** endast** för säkra metoder. Obs: `classifyRoute()` utesluter `/api/v1/*` och `/api/v1beta/*` från PUBLIC-fall-through — de är alltid `CLIENT_API` så bärarnyckelpolicyn gäller fortfarande.

## Lägga till en ny route

### Mönster 1 — Publik klient-API-endpoint (Bearer-autentisering)

Routes under `/api/v1/` och `/api/v1beta/` klassificeras automatiskt som `CLIENT_API`. Middleware-komponenten genomdriver Bearer-kontrollen; route-hanterare behöver inte upprepa den, men kan läsa subjektet om det är användbart.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... hanterarlogik
}
```

### Mönster 2 — Administrationsendpoint (session eller Bearer + manage)

Använd `requireManagementAuth()` från `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... hanterarlogik
}
```

`requireManagementAuth()` returnerar `null` vid lyckat resultat eller ett JSON-fel som `Response`:

- 401 `AUTH_001` "Autentisering krävs" — inga autentiseringsuppgifter alls
- 403 — ogiltig Bearer **eller** Bearer finns, men nyckeln saknar omfånget `manage` / `admin`

`hasManageScope(scopes)` returnerar true för `"manage"` eller `"admin"`.

### Mönster 3 — Lägga till i den publika tillåtelselistan

Välj uppsättning efter form, inte efter bekvämlighet. En enskild route ska placeras i `PUBLIC_API_ROUTES_EXACT` (eller i `PUBLIC_READONLY_CORS_API_ROUTES` om den endast stöder GET); endast ett verkligt underträd ska placeras i `PUBLIC_API_ROUTE_PREFIXES`, och det **måste sluta med `/`**. Om en enskild route placeras i prefixlistan blir även alla intilliggande sökvägar som delar dess inledande tecken publika — inklusive syskon med dynamiska segment som läggs till senare (GHSA-74g9-q8f6-793h). Uppdatera enhetstesterna i `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` och `tests/unit/authz/classify.test.ts`.

## Omfattningar

Tre namnutrymmen. Varje pjäs läser bara sina egna strängar. Sida vid sida, inklusive varför `manage` misslyckas med `scopeMatches` för `read:compression` och varför en `read` åtkomsttoken inte kan `PATCH /api/keys/{id}`, är [Three scope namespaces](../frameworks/MCP-SERVER.md#three-scope-namespaces).

API -nycklar bär en `scopes` array (lagrade som JSON i `api_keys.scopes`, se `src/lib/db/apiKeys.ts`).

### Ledningens omfattning

- `manage` / `admin` — `hasManageScope`. Bäraråtkomst till management API rutter.
- `mcp:connect`, `self:usage`, `self:account-quota` och `policy:bypass-provider-quota` är additiv exakt matchningsomfång. De sitter utanför `MANAGEMENT_API_KEY_SCOPES`. `mcp:connect` öppnar endast `/api/mcp/` non-loopback carve-out.

### MCP verktygskopor

Katalog och matchningsregler (identisk sträng, eller ett beviljat omfång som slutar på `*`): [MCP tool scopes](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` i `src/shared/constants/mcpScopes.ts` är den ursprungliga underuppsättningen, inte den fullständiga katalogen. Tillämpning körs i `open-sse/mcp-server/scopeEnforcement.ts` efter att `resolveCallerScopeContext()` löser omfång från MCP auth info, begärande metadata eller `OMNIROUTE_MCP_SCOPES`. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` aktiverar det globalt (standard `false`), men det tillämpas alltid för en HTTP/SSE anropare vars API nyckel saknar `manage`/`admin` (se `shouldForceScopeEnforcement()` i `open-sse/mcp-server/scopeEnforcement.ts`), oavsett flagga.

### Omfattningar för åtkomsttoken

`read` / `write` / `admin` på `oma_live_…` tokens, rankade efter `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`). Denna ranking gäller endast för åtkomsttoken. Se [Hanteringsautentisering](../guides/MANAGEMENT-AUTH.md).

## Växla för autentisering krävs

`isAuthRequired()` i `src/shared/utils/apiAuth.ts` avgör om** några** auth verkställs för en begäran:

- `settings.requireLogin === false` → auth är globalt inaktiverad, förutom den alltid skyddade nivån (se [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md) ) och de anrop som delar ut en autentiseringsinformation som den accepterar, som behöver samma autentiseringsuppgifter som med inloggning: utfärda synkroniseringstokens, prägla CLI åtkomsttokens oavsett omfattning, och skapa en API nyckel med `manage`-nyckeln,`admin` scope, nyckel, eller regenerera eller avslöja en sådan nyckel (`requireCredentialForManagementScopedKey()` in `src/lib/api/requireManagementAuth.ts`). Endast slutledningsnycklar förblir öppna. Att skriva en skyddad funktionsflagga (`REQUIRE_API_KEY`, de andra säkerhetsflaggorna och SSRF / TLS /MCP-scope/sandbox-flaggorna listade i [Feature Flags](../reference/FEATURE_FLAGS.md#rest-api) ) och spara PII -maskeringsinställningarna (`PUT /api/settings/pii`) behöver också fortfarande en autentiseringsinformation.
- Inget lösenord har konfigurerats** och** no `INITIAL_PASSWORD` env var → bootstrap-läge tillåter onboarding-guiden och loopback-förfrågningar, men exponerade nätverksbegäranden behöver fortfarande autentiseringsuppgifter. Undantag: att skriva en skyddad funktionsflagga och spara PII maskeringsinställningarna (`PUT /api/settings/pii`) behöver en referens även från loopback, så loopback i sig räcker inte där.
- Alla DB fel → misslyckas stängs (säkert som standard).

Client API key enforcement använder `isRequireApiKeyEnabled()` i `src/shared/utils/featureFlags.ts`, inte en direkt `process.env.REQUIRE_API_KEY` läsning. Det här är viktigt för distribuerade instanser: växla `REQUIRE_API_KEY` i Dashboard → Feature Flags lagrar en DB överstyrning och påverkar omedelbart `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` och andra klient-API-autentiseringskontroller som delar denna hjälpare. Om funktionsflaggalagret inte kan läsas, stängs inte klientens API auth och kräver en nyckel.

## Bakåtinkompatibel ändring — v3.8.0

Slutpunkterna `/api/v1/agents/tasks/*` och `/api/resilience/model-cooldowns` **kräver nu hanteringsautentisering** (commit `588a0333`). Klienter som tidigare skickade en vanlig API-nyckel utan omfattningen `manage` får `403`. Migrering: tilldela antingen nyckeln omfattningen `manage` i instrumentpanelen för API-nycklar eller använd en inloggad instrumentspanelsession.

## Beteendeförändring — v3.8.2

`/api/mcp/*` (MCP-fjärrservern) är fortfarande LOCAL_ONLY som standard men accepterar nu begäranden som inte kommer från loopback när rubriken `Authorization: Bearer <api-key>` innehåller omfattningen `manage`. Undantaget styrs uttryckligen per sökväg via `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` i `src/server/authz/routeGuard.ts`; det närliggande LOCAL_ONLY-prefixet `/api/cli-tools/runtime/*` kan avsiktligt INTE kringgås eftersom det kan starta godtyckliga underprocesser. Anonyma begäranden till `/api/mcp/*` som inte kommer från loopback fortsätter att returnera `403 LOCAL_ONLY` — standarden för alla nya LOCAL_ONLY-sökvägar förblir strikt loopback. Se [Nivåer för route guard](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## Testning

- Enhetstester: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- Offentlig tillåtelselista: `tests/unit/public-api-routes.test.ts`.
- Kör fokuserat: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## Felsökning

Pipelinen stämplar alltid svar med:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

För autentiserade förfrågningar inkluderar uppströms (hanterare-sidan) förfrågningsrubriker också:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Använd `assertAuth(req, expectedClass)` inuti hanterare — den kastar `AuthzAssertionError` med koden `AUTHZ_NOT_INITIALIZED` om mellanvaran förbigicks (användbart för att fånga konfigurationsregressioner i tester).

## Se även

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — autentiseringsmarkör per slutpunkt
- [COMPLIANCE.md](../security/COMPLIANCE.md) — granskningslogg för autentiseringshändelser
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — tre omfångsnamnrymder och MCP verktygsomfångskatalog
- Källa: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
