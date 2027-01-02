# Account-Ban / Banned-Keyword Detection (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute scanner opstrøms fejlsvar for signaler, der angiver en udbyder** konto er permanent død** (suspenderet / deaktiveret / ToS-forbudt) og, når den matches, flytter den forbindelse til en** terminal `banned` tilstand** så det er ikke længere valgt til anmodninger. Dette er hvad** Indstillinger → Resilience → Forbudte søgeord** indstillingskortets konfigurationer ("Yderligere søgeord, der udløser registrering af permanent kontoforbud. Indbyggede søgeord gælder altid.").

Denne side dokumenterer den indbyggede liste, registreringsflowet, dets omfang, hvordan man tilføjer brugerdefinerede søgeord sikkert, og hvordan man genopretter en markeret forbindelse. Selve terminaltilstanden er en del af resiliensmodellen — se [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("Terminal states").

**Sandhedens kilde:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), plus `open-sse/services/errorClassifier.ts` for den ikke-terminale verifikationsklasse (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) og for den 403-gren, der forbruger den.

## Indbyggede søgeord

Disse 7 understrenge gælder altid (uafhængig af store og små bogstaver), uanset hvilken som helst tilpasset liste:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Denne liste udvikler sig, efterhånden som udbydere ændrer deres forbudstekst. Den autoritative kopi er `ACCOUNT_DEACTIVATED_SIGNALS` i `open-sse/services/accountFallback.ts`; behandle blokken ovenfor som et øjebliksbillede.

### Ikke et forbud: Bekræftelsesprompter, der kan handles af operatøren

`verify your account to continue`** plejede at være** på listen ovenfor. Det er ikke et forbudssignal og lever nu i `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, som klassificeres som genindvindelig `PROJECT_ROUTE_ERROR` i stedet for at terminalere forbindelsen.

Google Cloud Code/ Antigravity returnerer det som `403 VALIDATION_REQUIRED`. Det er det** forbigående og affyrer på sunde, fuldt kvoterede konti** — målt på en live-implementering (2026-09-25, `proxy_logs`): en Antigravity forbindelse returnerede 33 af disse 403'ere inden for 10 minutter og forblev `active`, mens en søskendeforbindelse, der havde 100 % af sin kvote på alle 17 vinduer, blev permanent forbudt af en** enkelt** en. Den eneste forskel var, hvilket forsøg der tilfældigvis blev serveret.

Forskellen er vigtig, fordi en terminalmatch er `permanent: true` (1-års nedkøling, gendannes aldrig automatisk), mens operatøren sletter en bekræftelsesprompt i en browser. At beholde sætningen på forbudslisten gjorde også den genskabelige cloud-kode 403-gren i `classifyProviderError` uopnåelig for denne formulering, fordi `accountDeactivated` evalueres først —, så projekt-rute-gendannelsen tilføjet for Gemini Code Assist i [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) og [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) kunne aldrig køre.

Tre tilstødende,** adskille** signaltabeller er _ikke_ en del af detektion af forbudte søgeord:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota udtømt (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → terminal `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** ikke-terminal** ; en token-opdatering kan genoprettes.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** ikke-terminal** ; operatøren skal genbekræfte kontoen opstrøms. Bor i `open-sse/services/errorClassifier.ts` (de to andre bor i `accountFallback.ts`). Se afsnittet ovenfor.

Bemærk: almindelige forbigående sætninger som**`rate limit`** / `429` håndteres af rate-limit / forbindelse-nedkølingsstien og er** ikke** forbudssignaler.

## Detektionsflow

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body):
      a custom keyword anywhere in the body   [substring match]
      or a built-in keyword outside quotes, in a body that is not an HTML page
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- Kampen er en** store og små bogstaver understreng** søg på svaret** legeme** (`isAccountDeactivated`, `accountFallback.ts`).
- EN** indbygget** søgeord tæller kun med udbyderens egne ord. En HTML-side kommer fra en proxy eller en CDN foran udbyderen, så det er ikke en dom. Et nøgleord, som fejlen kun gentager mellem anførselstegn (`Unknown value: '...'`), er heller ikke et.** Skik** søgeord har ingen undtagelse.
- Den permanente `banned`-terminalisering skyder på et forbudt-signallegeme ved enhver HTTP status** undtagen 408, 429 og 5xx** (en forbigående status, der kun citerer en forbudssætning, er ikke et forbud), via `markAccountUnavailable` → `checkFallbackError`. Jo smallere**`deactivated`** etiket er skrevet af den inline `chatCore.ts`-sti på**HTTP 401/403** (klassificeret via `classifyProviderError` → `ACCOUNT_DEACTIVATED`), når forbindelsen ikke har nogen ekstra API nøgler, og indstillingen ovenfor slår den fra. Med indstillingen off, eller uden for dens omfang, skriver den sti `banned` og efterlader `isActive` som den er. Bemærk `markAccountUnavailable()`-stien skriver en _different_ terminalstatus —**`expired`** — for det samme `ACCOUNT_DEACTIVATED`-signal (via `resolveTerminalConnectionStatus`), så det samme ban kan dukke op som enten `deactivated` eller `expired` afhængigt af hvilken sti der håndterede svaret. (Den ældre kodekommentar siger "når en 401 body indeholder disse strenge" —, der underdriver den aktuelle adfærd.)
- En `banned`-forbindelse er udelukket fra valg overalt, hvor terminalstatusser filtreres (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Scope — hvilke udbydere der scannes

**Alle udbydere.** Kontrollen kører i den generiske fejlhåndteringspipeline, at hver mislykket opstrømsanmodning løber gennem — det er** ikke** gated til OAuth/subscription skrabere. Den resulterende terminaltilstand er pr** forbindelse** , ikke pr. udbyder.

Når det er sagt, er de indbyggede _strenge_ orienteret mod subscription/OAuth-udbydere med reel banrisiko (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). En API-nøgleudbyder vil kun udløse detektoren, hvis dens fejltekst bogstaveligt talt indeholder en af understrengene.

`autoDisableBannedScope` (`all` | `subscription`, standard `all`) kontrollerer, om en kamp også vender `isActive=false`. `subscription` betyder pladser i login-stil (betalte abonnementer og gratis konti, inklusive web-cookiesessioner). Den registrerer stadig `testStatus=banned` for forudbetalte API nøgler, men efterlader dem i routingpuljen. Det holdbare design er en tilsidesættelse pr. udbyder og pr. konto; den globale enum er det første snit.

Med `autoDisableBannedAccounts` slået fra (standardindstillingen) eller uden for omfanget, beholder en afvist konto `isActive=true`. Den får stadig ingen trafik, fordi `banned` status alene udelukker den fra udvælgelse, og den periodiske legitimations-sundhedstest springer den over: en bestået legitimationstest beviser ikke, at upstream ophævede afslaget. De baggrundsjob, der kalder upstream på egen hånd (modelsynkronisering, modelsundhedstjek, kvotepings og wakeups, nulstil kreditter, daglig check-in) springer også en `banned` konto over. En token-opdatering, en mislykket forbindelsestest eller en ny nedkøling erstatter ikke `banned` statussen for en konto, der blev efterladt på.

## Tilpassede forbudte søgeord

Tilføj eller fjern søgeord i** Indstillinger → Resilience → Forbudte søgeord** (vedvarende som den globale `customBannedSignals` indstilling via `PATCH /api/settings`). Det er de** tilføjet** den indbyggede liste — aldrig en erstatning — og hot-reload ved lagring (og ved opstart) via `setCustomBannedSignals()`. Hvert nøgleord er begrænset til 200 tegn; der er ingen array-længdegrænse.

**⚠ Falsk-positiv risiko — vælg specifikke sætninger.** Detektion er et råt understrengmatch på hele responslegemet, og et match er det** permanent** (1-års nedkøling, manuel gendannelse). Et bredt søgeord kan forbyde en perfekt sund forbindelse:

- **Dårligt:** `quota`, `limit`, `error`, `denied` — forekommer i mange forbigående fejl.
- **God:** fuldforbudssætninger, fx `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Foretrækker den længste entydige sætning udbyderen returnerer på et reelt forbud. Når du er i tvivl, skal du først se forbindelsens `lastError` og derefter tilføje den nøjagtige ordlyd.

## Gendannelse af en markeret forbindelse

Terminal `banned` / `deactivated` tilstande** gendan aldrig automatisk** (de er udelukket fra det proaktive gendannelsesmærke — kun `unavailable` afkøling genoprettes af sig selv). En operatør skal rydde dem eksplicit:

1. **Test forbindelsen igen** — instrumentbrættet** Prøve** handling (`POST /api/providers/{id}/test`); en vellykket probe nulstiller `testStatus` til `active` og rydder fejlfelterne.
2. **Genautentificer / rediger legitimationsoplysninger** — for OAuth udbydere, log ind igen; for API-nøgleudbydere, gem en ny nøgle. Udbyder create/import ruter sæt `isActive = true`. En token-opdatering alene rydder ikke en konto, der blev efterladt.
3. **Genaktiver forbindelsen** — hvis auto-deaktiver sæt `isActive = false` (omfang `all` eller `subscription` for en OAuth/cookie/session forbindelse), skal du slå det til igen efter at have rettet kontoen. Hvis kontoen blev slået til, skal du slå den fra og til igen. Uanset hvad kan den næste periodiske legitimationstest rydde status, undtagen på Kimi Coding-konti, hvis afvisninger ingen forbindelsestest rydder.

Der er ingen separat "ryd forbudsflag"-knap — gendannelse testes igen, godkendes igen eller genaktiveres, hvilket matcher den generelle regel for terminaltilstand i [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Isolering af kontrolkørsler (test af alle modeller)

En **fejl, der stammer fra en kontrolkørsel** (test af alle modeller /
sundhedstjek-dispatches udført i `runAsProbe`), fjerner aldrig en forbindelse fra
puljen (#9817): Den **registreres af hensyn til synlighed** (`last_error`,
`last_error_type`, `error_code`, `last_error_at`), men springer **alle**
routingændringer over — nedkølingsperioder, terminalstatus (`banned` /
`deactivated` / `credits_exhausted`), modelbaserede spærringer,
udbyderens kredsløbsafbryder, 5-minutters kvotecache, opdatering af OAuth-token
og automatisk deaktivering. Kun en fejl fra den reelle anmodningssti deaktiverer.
Den registrerede fejl gør en markeret konto synlig i dashboardet, mens den fortsat
betjener trafik.

Det centrale beslutningspunkt er `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), som konsulteres af **alle** steder, der kan
ændre routingtilstanden som følge af en fejl fra en kontrolkørsel:

- `markAccountUnavailable` (`auth.ts`) — kun registrering (`lastError` med rå
  tekst, `lastErrorType`, `errorCode`, `lastErrorAt`; bevidst **ingen**
  `backoffLevel`, da det ville udløse automatisk nedtrapning på
  udvælgelsestidspunktet og slette registreringen)
- `maybeAutoDisableBannedAccount` — ingen automatisk deaktivering
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (kun
  registrering, ingen terminal `credits_exhausted`), GEO_BLOCKED (ingen
  udelukkelse i 24 timer), MODEL_NOT_FOUND (ingen `lockModel`), Codex'
  kontorotations-failover ved 429 (ingen `markCodexScopeRateLimited`, ingen
  permanent lagret `rate_limited_until`, ingen rydning af sessionstilknytning),
  `persistCodexQuotaState` (ingen skrivning af kvotetilstand, ingen
  cacheinvalidering), `recordKeyHealthStatus` (nøglesundhedsrotatoren forbliver
  uberørt)
- OAuth-opdatering — både den proaktive opdatering i executor-basen
  (`base.ts` `execute()`, ingen rotation af opdateringstoken forbruges) og den
  reaktive 401/403-sti i `chatCore` (ingen `expired`-deaktivering)
- `chat.ts` — udbyderens kredsløbsafbryder og 5-minutters kvotecachen
  (`markAccountExhaustedFrom429`) forringes aldrig

Den registrerede fejl gør en markeret konto synlig i dashboardet, mens den
fortsat betjener trafik. Bemærk: Kontrolregistreringen gemmer den **rå**
(uforkortede) fejltekst i modsætning til den reelle stis afkortning med
`slice(0,100)`.

Operatører, der bruger test af alle modeller som vedligeholdelsesværktøj, kan
gendanne den historiske adfærd (kontrolkørslen tæller som en reel generering) på
en af følgende måder:

- indstillingen `probeCanDisable` (`POST /api/settings` med
  `{"probeCanDisable": true}` eller en direkte redigering af `key_value` i
  databasen), eller
- funktionsflaget **`PROBE_CAN_DISABLE=true`** (miljø- eller
  databasetilsidesættelse; har forrang for indstillingen).

Fejlsikkerhed: Hvis opslaget af flaget eller indstillingerne udløser en fejl,
forbliver isoleringen slået TIL.

## Kildefiler

| Område                                               | Fil                                                                                                           |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Signaltabeller + matchning                           | `open-sse/services/accountFallback.ts`                                                                        |
| Terminalisering / persistens                         | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Omfang for automatisk deaktivering                   | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Indlejret klassificering                             | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Udelukkelse fra gendannelse af terminaltilstand      | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Indlæsning af brugerdefinerede nøgleord under kørsel | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Brugerflade til indstillinger                        | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
