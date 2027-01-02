# Authorization Guide (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Fonte della verità:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute dispone di una pipeline di autorizzazione in grado di riconoscere il percorso che controlla ogni richiesta API. La classificazione è** deterministico** E** fail-chiuso** — tutto ciò che non può essere classificato finisce come `MANAGEMENT` e richiede un token di sessione o di livello gestionale. Questa pagina spiega il modello per gli ingegneri che gestiscono percorsi o progettano nuovi endpoint.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> Fonte: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Due modalità di autenticazione

### 1. Chiave API (portatore)

Utilizzato per il client OpenAI/Anthropic/Gemini-compatible APIs e alcune rotte di gestione quando la chiave ha l'ambito `manage`.

```
Authorization: Bearer <api-key>
```

Convalidato da `isValidApiKey()` / `extractApiKey()` in `src/sse/services/auth.ts` e riesportato tramite `src/shared/utils/apiAuth.ts`. Il validatore accetta anche le variabili `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env come chiavi passthrough persistenti (problema #1350).

### 2. Sessione dashboard (cookie auth_token )

Per le pagine del dashboard e le operazioni di amministrazione.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

Un cookie è una sessione solo quando la JWT verifica** E** trasporta `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Ogni consumatore del cookie (dashboard route guard (`isDashboardSessionAuthenticated()`), aggiornamento della pipeline di autenticazione, WebSocket handshake, live server, `/api/settings/require-login`, `/api/auth/status`) passa attraverso quell'helper. Esistono altri JWTs firmati con `JWT_SECRET` — il passthrough Cursor CLI conia token `iss "omniroute" / aud "cursor-cli"` per i detentori delle chiavi — e non sono mai sessioni (#13298).

Verificato da `isDashboardSessionAuthenticated()` in `src/shared/utils/apiAuth.ts`. La pipeline aggiorna automaticamente JWT quando mancano meno di 7 giorni alla fine della sua durata di 30 giorni.

Una sessione può anche terminare prima della scadenza dei 30 giorni, perché ogni minter passa attraverso `mintDashboardSessionToken` (un tempo di emissione `iat` e un id `jti`) e il verificatore controlla due impostazioni: `sessionsValidAfter`, impostata da una modifica della password in modo che ogni sessione emessa prima interrompa la verifica (il browser che ha modificato la password riceve un nuovo cookie) e `revokedDashboardSessions`, a cui `POST /api/auth/logout` aggiunge `jti` della sessione disconnessa. Le sessioni coniate da una versione precedente non hanno alcuna pretesa e rimangono valide fino al primo cambio di password. Se non è possibile leggere le impostazioni, la sessione non è attendibile.

Alcuni percorsi di gestione accettano** O** modalità: cookie OR `Bearer <key>` quando la chiave API ha l'ambito `manage` (o `admin`). Questo è ciò che abilita il flusso di lavoro "configurabile tramite chiamate API " aggiunto nella v3.8.

#### Porta di accesso OIDC opzionale (#6973)

L'accesso amministratore del dashboard supporta anche un** opt-in** Il flusso OIDC (OpenID Connect) insieme alla password di accesso predefinita — password login non viene mai rimosso, ma solo integrato:

- Disabilitato a meno che `settings.oidcEnabled === true`** E** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` sono tutti configurati (Impostazioni → Auth). `GET /api/auth/oidc/login` restituisce `400` altrimenti.
- `GET /api/auth/oidc/login` scopre `authorization_endpoint` dallo `/.well-known/openid-configuration` dell'emittente (ricade in `<issuer>/authorize`), crea il reindirizzamento URI dalla richiesta in entrata (`x-forwarded-proto` -aware) e reindirizza allo IdP con uno `state` casuale memorizzato in un cookie `httpOnly` `oidc_state`.
- `GET /api/auth/oidc/callback` convalida `state`, scambia il codice di autorizzazione e verifica la firma del token ID tramite JWKS dell'emittente (`jose` di `createRemoteJWKSet`, memorizzato nella cache per JWKS URI) con controlli `issuer`/`audience`. L'ammissione alla dashboard richiede un elenco `oidcAllowedSubjects` non vuoto, una policy `oidcAdmissionClaim` o entrambi. L'elenco degli oggetti corrisponde `sub` o `email` solo quando `email_verified === true`. La policy di attestazione facoltativa accetta un percorso di attestazione di token ID separato da punti (ad esempio, `realm_access.roles`) e una matrice di valori accettati; l'attestazione risolta deve essere una matrice di stringhe contenente almeno un valore accettato. Se entrambi i criteri sono configurati, entrambi devono passare. Le richieste Missing/malformed vengono chiuse con esito negativo e senza nessuna delle due politiche la richiamata rifiuta l'accesso (`not_configured`). Le configurazioni esistenti relative ai soli soggetti continuano invariate.
- Keycloak normalmente mappa i ruoli del reame in token di accesso, non necessariamente token ID. Per richiedere il ruolo realm `admin`, configurare un mappatore di protocolli per questo client che includa `realm_access.roles` al suo interno** gettone ID** , quindi imposta `oidcAdmissionClaim` su `{ "path": "realm_access.roles", "values": ["admin"] }`. Controllare l'effettiva richiesta del token ID per questo client prima di abilitare l'ammissione solo per ruolo; l'applicazione non legge i ruoli dei token di accesso. Il rifiuto del token lato IdP può integrare ma non sostituire questo controllo lato applicazione.
- In caso di successo, conia gli stessi `auth_token` JWT di 30 giorni per i problemi di accesso della password (`src/app/api/auth/login/route.ts`), oltre a un'attestazione `oidc: true` che indica come è stata aperta la sessione. Il resto della pipeline della sessione del dashboard (aggiornamento automatico, flag dei cookie) è invariato — OIDC sostituisce solo il modo in cui il cookie viene coniato, non ciò che garantisce. Per impostazione predefinita, le modifiche a IdP roles/groups non invalidano le sessioni OmniRoute esistenti; il logout, la rotazione della password o la scadenza della sessione ne regolano comunque la durata. Vedi [riconvalida della sessione OIDC](#oidc-session-revalidation) per cambiarlo.
- Ogni impostazione `oidc*` (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) è in `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings` risponde `400 PASSWORD_REQUIRED` a meno che il corpo non porti la password di gestione come `currentPassword` (`401 PASSWORD_MISMATCH` quando è sbagliata). `oidcDisablePasswordLogin` rifiuta la password _login_ (`POST /api/auth/login`) ma mantiene l'hash della password memorizzato e la nuova autenticazione controlla comunque `currentPassword` rispetto ad esso.
- Anche `corsOrigins` e `bruteForceProtection` sono in `SECURITY_IMPACTING_SETTINGS_KEYS` : l'allentamento indebolisce le difese dell'accesso, quindi accettano la stessa riautenticazione `currentPassword` (la scheda Sicurezza lo richiede) e l'importazione JSON li elimina.
- Ogni chiave della politica di sicurezza — le voci `SECURITY_IMPACTING_SETTINGS_KEYS`, ogni chiave `oidc*` e lo stato della sessione del dashboard — sono** solo operatore** su `PATCH /api/settings`: una chiave API con ambito di gestione o un token di accesso `oma_` viene rifiutata con `403` anche quando invia lo `currentPassword` corretto e il rifiuto viene controllato come `settings.update_failed` con `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` in `src/lib/api/operatorCredential.ts`). Le impostazioni ordinarie (tema, preferenze di visualizzazione) rimangono scrivibili per una chiave `manage` o un token di accesso `admin`. Ogni mutazione di `/api/settings` stesso (e di `/api/settings/require-login`) necessita anche dell'ambito del token di accesso `admin` (`ADMIN_MUTATION_EXACT_PATHS` in `src/server/authz/accessScopes.ts`, corrispondenza del percorso esatto); `GET` rimane `read` e gli altri percorsi secondari `/api/settings/*` (proxy, impostazioni predefinite combo, alias modello, compressione, eliminazioni...) mantengono l'ambito `write` dedotto dal metodo, ad eccezione di un proxy che ottiene un nuovo indirizzo e mantiene le credenziali salvate (`src/lib/api/savedCredentialAddress.ts`), che necessita `admin`.
- `POST /api/settings/import-json` salta la riautenticazione, quindi elimina ogni chiave in `IMPORT_STRIPPED_SETTINGS_KEYS` (stesso file) prima di scrivere: la password e `currentPassword`, ogni voce `SECURITY_IMPACTING_SETTINGS_KEYS` e lo stato della sessione del dashboard (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). L'importazione di un backup precedente pertanto non può ripristinare una sessione già terminata a seguito di una modifica della password o di una disconnessione.

#### OIDC riconvalida della sessione

`oidcSessionRevalidationMinutes` (default `0` = off, al massimo `1440`) fa sì che OmniRoute chieda nuovamente al provider di identità se una sessione del dashboard OIDC può continuare. `15` è un inizio ragionevole. Impostalo con `PATCH /api/settings`. Ha bisogno `STORAGE_ENCRYPTION_KEY`; senza uno la richiesta fallisce con `OIDC_REVALIDATION_ENCRYPTION_REQUIRED`. Le sessioni di password e passkey e i token OIDC su `/v1/*` non sono interessati.

**Come funziona.** Al momento dell'accesso il token di aggiornamento viene archiviato sul server, crittografato, nel record di quella sessione. Non viene mai inserito in un cookie, in un log o in una risposta API. Una volta trascorso l'intervallo, la richiesta successiva da parte di una persona che utilizza la dashboard attiva una chiamata `grant_type=refresh_token` standard (`src/lib/auth/oidcSessionRevalidation.ts`). Le richieste parallele condividono una chiamata e un token di aggiornamento ruotato viene salvato prima che la sessione continui.

| Risposta del fornitore                                                                          | Risultato                                                                                                                                                                                   |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Successo, con un token ID per gli stessi `iss` e `sub` che supera le regole di ammissione       | La sessione continua                                                                                                                                                                        |
| Successo senza gettone ID                                                                       | La sessione continua se la lista consentita corrente corrisponde ancora all'oggetto o all'e-mail verificata salvata al momento dell'accesso;** i ruoli non vengono controllati nuovamente** |
| Un token ID non valido, un altro utente o un utente che non supera più l'ammissione             | La sessione termina                                                                                                                                                                         |
| `invalid_grant`                                                                                 | La sessione termina                                                                                                                                                                         |
| Timeout, errore di rete, 5xx o un altro errore come `invalid_client` (un segreto client errato) | Riprovato ogni minuto; la sessione termina dopo altri 10 minuti                                                                                                                             |

Una sessione terminata viene rifiutata ovunque il cookie venga accettato e viene controllata come `auth.oidc.session_ended` con `reason` e `sessionFingerprint`. Quando una modifica delle impostazioni termina più sessioni contemporaneamente, una riga porta il loro `count` invece dell'impronta digitale.

**Ritardo di revoca.** Un utente rimosso dal provider può continuare a utilizzare la dashboard fino al controllo successivo, quindi fino all'intervallo. Se il provider non è raggiungibile o se la scheda esegue solo il polling, il limite è l'intervallo più 10 minuti. Si applica comunque la normale durata della sessione: questa modalità può terminare solo una sessione prima.

**Limiti ed effetti collaterali:**

- **Token di aggiornamento richiesto.** Se il provider non restituisce nessuno, l'accesso non riesce con `oidc_error=no_refresh_token` invece di aprire una sessione che non può essere controllata. Alcuni provider necessitano `offline_access` in `oidcScopes`. Tale token potrebbe sopravvivere alla sessione SSO del provider, quindi disconnettersi da lì potrebbe non terminare la sessione OmniRoute. Imposta `oidcSessionRevalidationMinutes` più breve della durata del token di aggiornamento del provider; altrimenti ogni controllo incontra un token scaduto e termina la sessione.
- **I ruoli necessitano di un token ID aggiornato.** OpenID Connect consente a un provider di ometterlo. Quindi la fine della concessione viene ancora controllata e la lista consentita subject/verified-email corrente viene applicata all'oggetto e l'e-mail verificata viene salvata all'accesso, ma un ruolo rimosso non viene notato. Un token ID aggiornato privo della richiesta o dell'e-mail verificata letta dalla regola di ammissione non lo supera e la sessione termina.
- **Schede inattive.** Un aggiornamento può contare come attività presso il fornitore. Solo l'apertura di una pagina o di una richiesta entro un minuto dall'input del puntatore o della tastiera ne attiva uno. La dashboard segnala l'input con il cookie `omniroute_active` di breve durata, che non concede nulla. Una scheda lasciata aperta continua il polling, ma viene rifiutata dopo l'intervallo più 10 minuti. Quando la persona ritorna, viene effettuato il controllo e, se viene superato, la sessione continua. Dopo un controllo fallito tale scadenza è definitiva.
- **Attivazione della modalità** termina le sessioni OIDC esistenti, perché non hanno alcun token di aggiornamento memorizzato. Le sessioni aperte da una versione senza questa funzionalità non hanno il contrassegno `oidc` e non possono essere distinte dalle sessioni con password: durano fino alla disconnessione, alla modifica della password o alla scadenza. Finché si mantiene in uso, il rinnovo scorrevole della sessione ne sposta in avanti la scadenza, a meno che `DASHBOARD_SESSION_MAX_AGE_HOURS` non stabilisca un limite assoluto più breve. Modificare la password di gestione per terminarli immediatamente. L'attivazione della modalità viene rifiutata mentre l'accesso tramite password è disabilitato, perché le sessioni OIDC esistenti terminano e l'accesso successivo dipenderebbe dalla restituzione di un token di aggiornamento da parte del provider.
- **Disattivazione della modalità** elimina tutti i token di aggiornamento memorizzati. Anche la disconnessione, la modifica della password e la fine di una sessione li eliminano. Un record scaduto viene rimosso alla successiva scrittura della sessione o pulizia pianificata (ogni 6 ore), a seconda di quale evento si verifica per primo.
- **Modifica `oidcIssuer` o `oidcClientId`** termina le sessioni interessate al controllo successivo. Il token non viene mai inviato al nuovo provider.
- **Modifica della password di gestione** da una sessione OIDC disconnette anche quel browser. È necessario accedere nuovamente tramite il provider.
- **La disconnessione è locale.** Elimina il token memorizzato ma non lo revoca presso il provider.
- **Backup.** Un backup completo del database contiene i token crittografati, come altre credenziali archiviate. La parte JSON di un'esportazione no.

#### Accesso a due fattori TOTP opzionale (#16619)

Iscritto da Impostazioni → Sicurezza; spento finché l'operatore non lo accende (`src/server/auth/dashboardMfa.ts`).

- **Cosa copre:** password login (`POST /api/auth/login`, che quindi necessita `POST /api/auth/mfa/verify`) e `omniroute connect` (`POST /api/cli/connect`, che rifiuta uno scambio di sola password e accetta il codice come `totp`).
- **Cosa non copre:** L'accesso OIDC / SSO (`/api/auth/oidc/callback`) non richiede OmniRoute TOTP. Si basa sul secondo fattore del provider di identità, quindi applica MFA in IdP se OIDC è abilitato.
- **Recupero** (dispositivo smarrito, nessun codice di ripristino rimasto o un fattore che non può più essere verificato, ad esempio dopo la modifica `STORAGE_ENCRYPTION_KEY` ):
  1. Riavvia il server con `OMNIROUTE_DISABLE_MFA=true`.
  2. Sull'host stesso (peer loopback e loopback `Host`, come `http://localhost:20128`), accedi con la password. Il secondo fattore viene saltato solo per quell'origine; ogni altra origine necessita ancora del codice.
  3. In Impostazioni → Sicurezza → Disabilita, inserisci la password e lascia il codice vuoto. `POST /api/auth/mfa/disable` accetta un corpo senza `code` solo mentre la variabile è impostata e la richiesta proviene dall'host; richiede ancora la sessione del dashboard e la password corrente e viene controllato come `auth.mfa.disabled` con `secondFactor: "recovery_switch"`.
  4. Annulla l'impostazione `OMNIROUTE_DISABLE_MFA`, riavvia e iscriviti di nuovo se necessario.

## Classi di percorso

`src/server/authz/types.ts` definisce tre classi; qualsiasi percorso che non può essere classificato deterministicamente ricade su `MANAGEMENT`.

| Classe       | Descrizione                                                                                                                                                | Autenticazione richiesta                                                                  |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `PUBLIC`     | Percorsi esplicitamente sicuri — login, logout, stato, integrità, bootstrap di onboarding.                                                                 | Nessuno                                                                                   |
| `CLIENT_API` | Endpoint di gestione del modello — `/api/v1/*`, `/api/v1beta/*`, più alias `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Chiave di trasporto quando è abilitato il flag della funzione `REQUIRE_API_KEY` effettiva |
| `MANAGEMENT` | Pagine della dashboard, impostazioni, provider, chiavi, endpoint di amministrazione e diagnostica.                                                         | Sessione dashboard OR Bearer con ambito `manage`                                          |

Alcune azioni `MANAGEMENT` lo sono** solo operatore** : una chiave `manage` non è sufficiente. L'esportazione delle credenziali archiviate (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), il ripristino di un backup sui dati live (`POST /api/db-backups/import` incluso `dryRun=true`, `POST /api/db-backups` ripristino tramite id, `POST /api/settings/import-json`), la distruzione dei punti di ripristino (`DELETE /api/db-backups` cleanup e `PATCH /api/db-backups` perché la conservazione persiste guida l'eliminazione automatica dopo ogni backup) richiedono una sessione del dashboard, l'oggetto CLI locale o l'accesso disabilitato. L'emissione di un token di sincronizzazione (`POST /api/sync/tokens`) e il conio di un token di accesso `admin` CLI (`POST /api/cli/tokens`) richiedono una sessione del dashboard o l'oggetto CLI locale in ogni modalità di accesso. Le chiavi API di qualsiasi ambito e i token di accesso `oma_` non sono credenziali dell'operatore: ottengono `403` ogni volta che ne viene richiesto uno. L'assegno risiede in `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). Anche la modifica delle impostazioni di accesso è consentita solo all'operatore: `POST /api/settings/require-login` (imposta la password di gestione / attiva/disattiva `requireLogin`) accetta solo quelle credenziali una volta che esiste una password — la finestra di bootstrap di prima esecuzione (ancora nessuna password) è invariata — e una sessione del dashboard deve inviare `currentPassword` per sostituire la password o disattivare l'accesso (`403` quando manca o è errata, controllata come `settings.update_failed`). Lo CLI locale e un'istanza con login disabilitato mantengono il percorso di ripristino e possono impostare una password senza di esso, poiché entrambi sono vincolati all'host che possiede la directory dei dati.

Una nuova password termina le sessioni del dashboard e i token di sincronizzazione emessi prima. Il ripristino di un backup precedente riporta la password, le sessioni e i token di sincronizzazione come erano quando è stato effettuato.

## Conduttura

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

Le intestazioni interne attendibili (definite in `src/server/authz/headers.ts`) lo sono** spogliato dalle richieste in arrivo** prima della classificazione i client — non possono precompilare `x-omniroute-auth-*` per impersonare un soggetto.

### Contratti politici

Ogni classe di percorso ha una politica in `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) — restituisce sempre `allow({ kind: "anonymous", id: "anonymous" })`.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — estrae Bearer, convalida tramite `validateApiKey()`. Diventa anonimo solo quando il flag della funzione `REQUIRE_API_KEY` effettiva è disabilitato. Il flag effettivo viene risolto tramite `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`) in modo che i flag delle funzionalità del dashboard e le variabili di ambiente governino `/api/v1/*`, `/api/v1beta/*` e gli alias in modo coerente; i guasti del risolutore falliscono la chiusura. Consente richieste di sessione del dashboard sulle rotte API del client (incluso `/api/v1/models`, utilizzato dal catalogo dei modelli del dashboard). Quando Entra ID SSO è abilitato, un Bearer che è strutturalmente un token Entra (tre segmenti base64url, `RS*` alg, `kid`) viene gestito dal ramo SSO** Prima** `validateApiKey()` e il suo verdetto è definitivo — non cade mai nel percorso della chiave API o nel ramo degradato in anonimo, quindi un'interruzione del provider di identità non può diventare accesso aperto. Le chiavi statiche API non sono interessate. Vedi [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — accetta la sessione del dashboard, le richieste di sincronizzazione del modello interno (abbinate a `/api/providers/[name]/(sync-models|models)`) o salta completamente se `isAuthRequired()` restituisce false. Restituisce 403 (`AUTH_001`) quando un token Portatore è presente ma non valido, 401 altrimenti. Applica anche i livelli di protezione del percorso (LOCAL_ONLY / ALWAYS_PROTECTED) prima di qualsiasi ramo di autenticazione — vedere [Livelli di protezione del percorso](../security/ROUTE_GUARD_TIERS.md). È possibile accedere ai percorsi LOCAL_ONLY in `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (oggi: `/api/mcp/`) da non-loopback quando la chiave Bearer trasporta l'ambito `manage`/`admin` o l'ambito `mcp:connect` ristretto (`hasMcpConnectOrManageScope`), o con una sessione dashboard autenticata; tutti gli altri percorsi LOCAL_ONLY rimangono di loopback rigoroso indipendentemente dall'ambito.

Una policy di successo restituisce `AuthSubject` con `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`. I gestori downstream possono leggerlo tramite `assertAuth(request, "CLIENT_API")` in `src/server/authz/assertAuth.ts` invece di rieseguire la logica di autenticazione.

## Elenco percorsi pubblici

`src/shared/constants/publicApiRoutes.ts` è la lista consentita esplicita:

L'elenco è suddiviso per** forma** , e la suddivisione è portante (GHSA-74g9-q8f6-793h): un prefisso viene abbinato a `startsWith()`, quindi corrisponde anche a ogni percorso adiacente che condivide i suoi caratteri iniziali. `/api/usage/om-usage` come prefisso contrassegnato `/api/usage/om-usage<anything>` PUBLIC e Next lo risolve in `/api/usage/[connectionId]` — un gestore senza autenticazione propria.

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

I percorsi di sola lettura sono pubblici** soltanto** per metodi sicuri. Nota: `classifyRoute()` esclude `/api/v1/*` e `/api/v1beta/*` dal fall-through PUBLIC — quelli sono sempre `CLIENT_API` quindi si applica ancora la politica della chiave al portatore.

## Aggiunta di una nuova route

### Modello 1 — Endpoint API client pubblico (autenticazione Bearer)

Le route sotto `/api/v1/` e `/api/v1beta/` vengono classificate automaticamente come `CLIENT_API`. Il middleware applica il controllo Bearer; gli handler delle route non devono ripeterlo, ma possono leggere il soggetto se utile.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... logica dell'handler
}
```

### Modello 2 — Endpoint di gestione (sessione oppure Bearer + manage)

Usa `requireManagementAuth()` da `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... logica dell'handler
}
```

`requireManagementAuth()` restituisce `null` in caso di successo oppure una `Response` di errore JSON:

- 401 `AUTH_001` "Autenticazione richiesta" — nessuna credenziale presente
- 403 — Bearer non valido **oppure** Bearer presente ma la chiave non dispone dello scope `manage` / `admin`

`hasManageScope(scopes)` restituisce true per `"manage"` o `"admin"`.

### Modello 3 — Aggiunta all'allowlist pubblica

Scegli l'insieme in base alla forma, non alla comodità. Una singola route va inserita in `PUBLIC_API_ROUTES_EXACT` (oppure in `PUBLIC_READONLY_CORS_API_ROUTES` se supporta solo GET); solo un sottoalbero effettivo va inserito in `PUBLIC_API_ROUTE_PREFIXES` e **deve terminare con `/`**. Inserire una singola route nell'elenco dei prefissi rende pubblici anche tutti i percorsi adiacenti che ne condividono i caratteri iniziali, inclusi i percorsi correlati con segmenti dinamici aggiunti in seguito (GHSA-74g9-q8f6-793h). Aggiorna gli unit test in `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` e `tests/unit/authz/classify.test.ts`.

## Ambiti

Tre spazi dei nomi. Ogni pedina legge solo le proprie stringhe. Il lato a fianco, incluso il motivo per cui `manage` fallisce `scopeMatches` per `read:compression` e perché un token di accesso `read` non può `PATCH /api/keys/{id}`, è [Three scope namespaces](../frameworks/MCP-SERVER.md#three-scope-namespaces).

Le chiavi API trasportano un array `scopes` (memorizzato come JSON in `api_keys.scopes`, vedere `src/lib/db/apiKeys.ts`).

### Ambito gestionale

- `manage` / `admin` — `hasManageScope`. Accesso portatore alle rotte di gestione API.
- `mcp:connect`, `self:usage`, `self:account-quota` e `policy:bypass-provider-quota` sono ambiti di corrispondenza esatta additivi. Si siedono fuori `MANAGEMENT_API_KEY_SCOPES`. `mcp:connect` apre solo il carve-out `/api/mcp/` non-loopback.

### ambiti dello strumento MCP

Catalogo e regole di corrispondenza (stringa identica o ambito concesso che termina con `*`): [ambiti dello strumento MCP](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` in `src/shared/constants/mcpScopes.ts` è il sottoinsieme digitato originale, non il catalogo completo. L'applicazione viene eseguita in `open-sse/mcp-server/scopeEnforcement.ts` dopo che `resolveCallerScopeContext()` ha risolto gli ambiti da MCP auth info, request metadata o `OMNIROUTE_MCP_SCOPES`. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` lo attiva globalmente (default `false`), ma viene sempre applicato per un chiamante HTTP/SSE la cui chiave API non ha `manage`/`admin` (vedere `shouldForceScopeEnforcement()` in `open-sse/mcp-server/scopeEnforcement.ts`), indipendentemente dal flag.

### Ambiti del token di accesso

`read` / `write` / `admin` sui token `oma_live_…`, classificati in base a `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`). Questo rango si applica solo alla credenziale del token di accesso. Vedere [Autenticazione di gestione](../guides/MANAGEMENT-AUTH.md).

## Attiva/disattiva autenticazione richiesta

`isAuthRequired()` in `src/shared/utils/apiAuth.ts` decide se** Qualunque** l'autenticazione viene applicata per una richiesta:

- `settings.requireLogin === false` → auth è disabilitato a livello globale, ad eccezione del livello sempre protetto (vedi [Livelli Route Guard](../security/ROUTE_GUARD_TIERS.md) ) e delle chiamate che distribuiscono una credenziale accettata, che richiedono le stesse credenziali dell'accesso attivo: emissione di token di sincronizzazione, conio di token di accesso CLI in qualsiasi ambito e creazione di una chiave API con l'ambito `manage`/`admin`, concessione di tale ambito a una chiave o rigenerazione o rivelazione di tale chiave (`requireCredentialForManagementScopedKey()` in `src/lib/api/requireManagementAuth.ts`). Le chiavi di sola inferenza rimangono aperte. Anche la scrittura di un flag di funzionalità protetta (`REQUIRE_API_KEY`, gli altri flag di sicurezza e i flag SSRF / TLS / ambito MCP / sandbox elencati in [Flag di funzionalità](../reference/FEATURE_FLAGS.md#rest-api) ) e il salvataggio delle impostazioni di mascheramento PII (`PUT /api/settings/pii`) continuano a richiedere una credenziale.
- Nessuna password configurata** E** no `INITIAL_PASSWORD` env var → la modalità bootstrap consente la procedura guidata di onboarding e le richieste di loopback, ma le richieste di rete esposte necessitano comunque di credenziali. Eccezione: la scrittura di un flag di funzionalità protetta e il salvataggio delle impostazioni di mascheramento PII (`PUT /api/settings/pii`) richiedono una credenziale anche dal loopback, quindi il loopback da solo non è sufficiente in questo caso.
- Qualsiasi errore DB → non riesce a chiudersi (sicuro per impostazione predefinita).

L'imposizione della chiave API del client utilizza `isRequireApiKeyEnabled()` in `src/shared/utils/featureFlags.ts`, non una lettura `process.env.REQUIRE_API_KEY` diretta. Questo è importante per le istanze distribuite: l'attivazione `REQUIRE_API_KEY` nel dashboard → Feature Flags memorizza un override DB e influisce immediatamente su `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` e altri controlli di autenticazione dell'API client che condividono questo helper. Se l'archivio flag di funzionalità non può essere letto, il client API auth non viene chiuso e richiede una chiave.

## Modifica incompatibile — v3.8.0

Gli endpoint `/api/v1/agents/tasks/*` e `/api/resilience/model-cooldowns` **ora richiedono l'autenticazione di gestione** (commit `588a0333`). I client che in precedenza inviavano una normale chiave API senza l'ambito `manage` ricevono `403`. Migrazione: assegnare alla chiave l'ambito `manage` nella dashboard delle chiavi API oppure utilizzare una sessione autenticata della dashboard.

## Modifica del comportamento — v3.8.2

`/api/mcp/*` (il server MCP remoto) è ancora LOCAL_ONLY per impostazione predefinita, ma ora accetta richieste non di loopback quando l'header `Authorization: Bearer <api-key>` contiene l'ambito `manage`. L'eccezione viene abilitata esplicitamente per ogni percorso tramite `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` in `src/server/authz/routeGuard.ts`; il prefisso LOCAL_ONLY correlato `/api/cli-tools/runtime/*` intenzionalmente NON può essere escluso dalla restrizione, poiché può avviare sottoprocessi arbitrari. Le richieste anonime a `/api/mcp/*` provenienti da indirizzi non di loopback continuano a restituire `403 LOCAL_ONLY`: l'impostazione predefinita per qualsiasi nuovo percorso LOCAL_ONLY rimane rigorosamente limitata al loopback. Vedere [Livelli della protezione delle route](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## Test

- Test unitari: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- Allowlist pubblica: `tests/unit/public-api-routes.test.ts`.
- Esecuzione mirata: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## Debug

La pipeline contrassegna sempre le risposte con:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

Per le richieste autenticate, le intestazioni delle richieste upstream (lato gestore) includono anche:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Usa `assertAuth(req, expectedClass)` all'interno dei gestori — genera `AuthzAssertionError` con il codice `AUTHZ_NOT_INITIALIZED` se il middleware è stato bypassato (utile per individuare le regressioni di configurazione nei test).

## Vedi Anche

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — indicatore di autenticazione per endpoint
- [COMPLIANCE.md](../security/COMPLIANCE.md) — registro di audit per eventi di autenticazione
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — tre namespace di scope e catalogo di scope-strumento MCP
- Fonte: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
