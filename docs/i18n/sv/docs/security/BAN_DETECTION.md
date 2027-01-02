# Account-Ban / Banned-Keyword Detection (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute skannar uppströms felsvar efter signaler som indikerar en leverantör** kontot är permanent dött** (avstängd / avaktiverad / ToS-banned) och, när den matchas, flyttar den anslutningen till en** terminal `banned` tillstånd** så det är inte längre valt för förfrågningar. Detta är vad** Inställningar → Resilience → Förbjudna sökord** inställningskortets konfigurationer ("Ytterligare nyckelord som utlöser identifiering av permanent kontoförbud. Inbyggda sökord gäller alltid.").

Den här sidan dokumenterar den inbyggda listan, upptäcktsflödet, dess omfattning, hur man lägger till anpassade nyckelord på ett säkert sätt och hur man återställer en flaggad anslutning. Själva terminaltillståndet är en del av resiliensmodellen — se [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("Terminaltillstånd").

**Sanningens källa:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), plus `open-sse/services/errorClassifier.ts` för den icke-terminala verifieringsklassen (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) och för 403-grenen som förbrukar den.

## Inbyggda sökord

Dessa 7 delsträngar gäller alltid (okänslig för skiftlägen), oavsett anpassad lista:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Den här listan utvecklas i takt med att leverantörer ändrar sin förbudsformulering. Den auktoritativa kopian är `ACCOUNT_DEACTIVATED_SIGNALS` i `open-sse/services/accountFallback.ts`; behandla blocket ovan som en ögonblicksbild.

### Inte ett förbud: verifieringsmeddelanden som kan åtgärdas av operatören

`verify your account to continue`** brukade vara** i listan ovan. Det är inte en förbudssignal och lever nu i `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, vilket klassificeras som återställningsbar `PROJECT_ROUTE_ERROR` snarare än att terminalera anslutningen.

Google Cloud Code/ Antigravity returnerar den som `403 VALIDATION_REQUIRED`. Det är det** övergående och bränder på friska, fullt kvoterade konton** — mätt på en live-distribution (2026-09-25, `proxy_logs`): en Antigravity anslutning returnerade 33 av dessa 403:or inom 10 minuter och stannade `active`, medan en syskonkoppling som innehöll 100 % av sin kvot på alla 17 fönster förbjöds permanent av en** enda** en. Den enda skillnaden var vilket försök som råkade avtjänas.

Skillnaden är viktig eftersom en terminalmatchning är `permanent: true` (1-års nedkylning, återställs aldrig automatiskt), medan operatören rensar en verifieringsuppmaning i en webbläsare. Att behålla frasen i förbudslistan gjorde också att den återställningsbara molnkoden 403-grenen i `classifyProviderError` inte kunde nås för den här formuleringen, eftersom `accountDeactivated` utvärderas först — så projekt-ruttåterställningen som lagts till för Gemini Code Assist i [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) och [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) kunde aldrig köras.

Tre intilliggande,** separat** signaltabeller är _inte_ en del av upptäckt av förbjudna sökord:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota utarmat (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → terminal `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** icke-terminal** ; en token-uppdatering kan återställas.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** icke-terminal** ; operatören måste återverifiera kontot uppströms. Bor i `open-sse/services/errorClassifier.ts` (de andra två bor i `accountFallback.ts`). Se avsnittet ovan.

Obs: vanliga övergående fraser som**`rate limit`** / `429` hanteras av hastighetsgräns / anslutning-nedkylningsväg och är** inte** förbudssignaler.

## Detektionsflöde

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

- Matchen är en** skiftlägesokänslig delsträng** sök på svaret** kropp** (`isAccountDeactivated`, `accountFallback.ts`).
- A** inbyggt** nyckelord räknas endast med leverantörens egna ord. En HTML sida kommer från en proxy eller en CDN framför leverantören, så det är inte en dom. Ett nyckelord som felet bara upprepas mellan citattecken (`Unknown value: '...'`) är inte heller ett.** Beställnings** sökord har inget undantag.
- Den permanenta `banned` terminaliseringen avfyras på en förbjuden signalkropp vid valfri HTTP-status** förutom 408, 429 och 5xx** (en övergående status som bara citerar en förbudsfras är inte ett förbud), via `markAccountUnavailable` → `checkFallbackError`. Desto smalare**`deactivated`** etiketten skrivs av den inline `chatCore.ts` sökvägen på**HTTP 401/403** (klassificeras via `classifyProviderError` → `ACCOUNT_DEACTIVATED`) när anslutningen inte har några extra API nycklar och inställningen ovan stänger av den. Med inställningen av, eller utanför dess räckvidd, skriver den vägen `banned` och lämnar `isActive` som den är. Observera att `markAccountUnavailable()` sökvägen skriver en _different_ terminalstatus —**`expired`** — för samma `ACCOUNT_DEACTIVATED`-signal (via `resolveTerminalConnectionStatus`), så samma ban kan dyka upp som antingen `deactivated` eller `expired` beroende på vilken väg som hanterade svaret. (Den äldre kodkommentaren säger "när en 401-kropp innehåller dessa strängar" — som underskattar det nuvarande beteendet.)
- En `banned` anslutning utesluts från val överallt där terminalstatusar filtreras (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Scope — vilka leverantörer som skannas

**Alla leverantörer.** Kontrollen körs i den generiska felhanteringspipeline att varje misslyckad uppströmsbegäran flyter genom — det är** inte** gated till OAuth/subscription skrapor. Det resulterande terminaltillståndet är per** förbindelse** , inte per leverantör.

Som sagt, de inbyggda _strängarna_ är orienterade mot subscription/OAuth leverantörer med verklig banrisk (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). En API-nyckelleverantör kommer bara att utlösa detektorn om dess felkropp bokstavligen innehåller en av understrängarna.

`autoDisableBannedScope` (`all` | `subscription`, standard `all`) styr om en matchning också vänder `isActive=false`. `subscription` betyder platser i inloggningsstil (betalda prenumerationer och gratiskonton, inklusive webb-cookiesessioner). Den registrerar fortfarande `testStatus=banned` för förbetalda API-nycklar men lämnar dem i routingpoolen. Den hållbara designen är en åsidosättande per leverantör och per konto; den globala uppräkningen är det första snittet.

Med `autoDisableBannedAccounts` av (standard), eller utanför räckvidden, behåller ett nekat konto `isActive=true`. Den får fortfarande ingen trafik, eftersom `banned` statusen ensam utesluter den från urvalet, och det periodiska legitimationstestet hoppar över det: ett godkänt legitimationstest bevisar inte att uppströms hävde vägran. Bakgrundsjobben som anropar uppströms på egen hand (modellsynkronisering, modellhälsokontroll, kvotpingningar och väckningar, återställning av krediter, daglig incheckning) hoppar också över ett `banned` konto. En token-uppdatering, ett misslyckat anslutningstest eller en ny nedkylning ersätter inte `banned` statusen för ett konto som lämnades på.

## Anpassade förbjudna sökord

Lägg till eller ta bort sökord i** Inställningar → Resilience → Förbjudna sökord** (behölls som den globala `customBannedSignals` inställningen via `PATCH /api/settings`). Det är de** läggs till** den inbyggda listan — aldrig en ersättning för — och hot-reload vid spara (och vid start) via `setCustomBannedSignals()`. Varje nyckelord är begränsat till 200 tecken; det finns ingen gräns för arraylängd.

**⚠ Falsk-positiv risk — välj specifika fraser.** Detektion är en rå delsträngsmatchning på hela svarskroppen, och en matchning är det** permanent** (1-års nedkylning, manuell återställning). Ett brett sökord kan förbjuda en helt hälsosam anslutning:

- **Dålig:** `quota`, `limit`, `error`, `denied` — förekommer i många övergående fel.
- **Bra:** full ban meningar, t.ex. `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Föredrar den längsta entydiga frasen leverantören returnerar på ett riktigt förbud. Om du är osäker, titta först på anslutningens `lastError` och lägg sedan till den exakta formuleringen.

## Återställer en flaggad anslutning

Terminal `banned` / `deactivated` tillstånd** aldrig automatiskt återställa** (de är uteslutna från den proaktiva återställningsmarkeringen — endast `unavailable` nedkylningar återställs av sig själva). En operatör måste ta bort dem uttryckligen:

1. **Testa anslutningen igen** — instrumentpanelen** Testa** action (`POST /api/providers/{id}/test`); en framgångsrik sond återställer `testStatus` till `active` och rensar felfälten.
2. **Återautenticera/redigera autentiseringsuppgifter** — för OAuth leverantörer, logga in igen; för API-nyckelleverantörer, spara en ny nyckel. Leverantör create/import routes set `isActive = true`. Enbart en token-uppdatering rensar inte ett konto som lämnats på.
3. **Återaktivera anslutningen** — om automatisk inaktivering ställer in `isActive = false` (omfattning `all` eller `subscription` för en OAuth/cookie/session anslutning), slå på den igen efter att ha fixat kontot. Om kontot lämnades på, slå av och på det igen. I vilket fall som helst kan nästa periodiska autentiseringstest rensa statusen, förutom på Kimi Coding-konton, vars avvisningar inget anslutningstest rensas.

Det finns ingen separat "rensa förbudsflagga"-knapp — återställning testas om, autentiseras på nytt eller återaktiveras, vilket matchar den allmänna terminaltillståndsregeln i [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Isolering av kontrollanrop (test-all för modeller)

Ett **fel med ursprung i ett kontrollanrop** (test-all för modeller/
hälsokontrollanrop som körs inuti `runAsProbe`) tar aldrig bort en anslutning
från poolen (#9817): det **registreras för synlighet** (`last_error`,
`last_error_type`, `error_code`, `last_error_at`) men hoppar över **varje**
ändring av routningstillståndet — spärrtider, terminalstatus (`banned` /
`deactivated` / `credits_exhausted`), låsningar per modell, leverantörens
kretsbrytare, kvotcachen på fem minuter, uppdatering av OAuth-token och
automatisk inaktivering. Endast ett fel i den verkliga sökvägen för förfrågningar
leder till inaktivering. Det registrerade felet gör ett flaggat konto synligt på
kontrollpanelen samtidigt som det fortsätter att hantera trafik.

Den enda beslutspunkten är `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), som används av **varje** plats som skulle
kunna ändra routningstillståndet till följd av ett fel med ursprung i ett
kontrollanrop:

- `markAccountUnavailable` (`auth.ts`) — endast registrering (`lastError` med
  obearbetad text, `lastErrorType`, `errorCode`, `lastErrorAt`; avsiktligt
  **ingen** `backoffLevel`, eftersom det skulle utlösa automatisk nedtrappning
  vid val och radera posten)
- `maybeAutoDisableBannedAccount` — ingen automatisk inaktivering
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (endast
  registrering, inget terminalt `credits_exhausted`), GEO_BLOCKED (ingen
  uteslutning i 24 timmar), MODEL_NOT_FOUND (inget `lockModel`), redundansväxling
  genom kontorotation vid codex 429 (inget `markCodexScopeRateLimited`, inget
  beständigt `rate_limited_until`, ingen rensning av sessionsaffinitet),
  `persistCodexQuotaState` (ingen skrivning av kvottillstånd, ingen
  cacheinvalidering), `recordKeyHealthStatus` (rotatorn för nyckelhälsa
  påverkas inte)
- OAuth-uppdatering — både den proaktiva uppdateringen i exekverarens basklass
  (`base.ts` `execute()`, ingen rotation av uppdateringstoken förbrukas) och den
  reaktiva 401/403-sökvägen i `chatCore` (ingen `expired`-inaktivering)
- `chat.ts` — leverantörens kretsbrytare och kvotcachen på fem minuter
  (`markAccountExhaustedFrom429`) försämras aldrig

Det registrerade felet gör ett flaggat konto synligt på kontrollpanelen
samtidigt som det fortsätter att hantera trafik. Observera: kontrollposten lagrar
den **obearbetade** (oförkortade) feltexten, till skillnad från den verkliga
sökvägens trunkering med `slice(0,100)`.

Operatörer som använder test-all som ett underhållsverktyg kan återställa det
tidigare beteendet (kontrollanropet räknas som en verklig generering) på något av
följande sätt:

- inställningen `probeCanDisable` (`POST /api/settings` med
  `{"probeCanDisable": true}`, eller en direkt redigering av `key_value` i
  databasen), eller
- funktionsflaggan **`PROBE_CAN_DISABLE=true`** (åsidosättning via miljö eller
  databas; har företräde framför inställningen).

Felsäkerhet: om uppslagningen av flaggan eller inställningarna genererar ett
undantag förblir isoleringen PÅ.

## Källfiler

| Område                                           | Fil                                                                                                           |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| Signaltabeller + matchning                       | `open-sse/services/accountFallback.ts`                                                                        |
| Terminalisering / persistens                     | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Omfattning för automatisk inaktivering           | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Inbäddad klassificering                          | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Undantag från återställning av terminaltillstånd | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Inläsning av anpassade nyckelord vid körning     | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Inställningsgränssnitt                           | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
