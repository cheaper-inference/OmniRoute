# Account-Ban / Banned-Keyword Detection (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute scant upstream foutreacties op signalen die wijzen op een provider** account is definitief dood** (opgeschort/gedeactiveerd/ToS-verboden) en, indien gematcht, verplaatst die verbinding naar een** terminale `banned` status** dus het wordt niet langer geselecteerd voor verzoeken. Dit is wat de** Instellingen → Veerkracht → Verboden trefwoorden** instellingenkaart configureert ("Extra trefwoorden die een permanente detectie van accountblokkering activeren. Ingebouwde trefwoorden zijn altijd van toepassing.").

Deze pagina documenteert de ingebouwde lijst, de detectiestroom, de reikwijdte ervan, hoe u aangepaste trefwoorden veilig kunt toevoegen en hoe u een gemarkeerde verbinding kunt herstellen. De terminale toestand zelf maakt deel uit van het veerkrachtmodel — zie [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("Terminal states").

**Bron van waarheid:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), plus `open-sse/services/errorClassifier.ts` voor de niet-terminale verificatieklasse (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) en voor de 403-vertakking die deze gebruikt.

## Ingebouwde trefwoorden

Deze 7 subtekenreeksen zijn altijd van toepassing (niet hoofdlettergevoelig), ongeacht een aangepaste lijst:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Deze lijst evolueert naarmate providers hun verbodsformulering wijzigen. De gezaghebbende kopie is `ACCOUNT_DEACTIVATED_SIGNALS` in `open-sse/services/accountFallback.ts`; behandel het bovenstaande blok als een momentopname.

### Geen verbod: door de operator bruikbare verificatieprompts

`verify your account to continue`** was vroeger** in de bovenstaande lijst. Het is geen verbodssignaal en bevindt zich nu in `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, dat wordt geclassificeerd als herstelbare `PROJECT_ROUTE_ERROR` in plaats van de verbinding te terminaliseren.

Google Cloud Code/ Antigravity retourneert het als `403 VALIDATION_REQUIRED`. Het is** voorbijgaand en brandt op gezonde, volledig gequoteerde rekeningen** — gemeten tijdens een live implementatie (25-09-2026, `proxy_logs`): één Antigravity -verbinding retourneerde 33 van deze 403's binnen 10 minuten en bleef `active`, terwijl een zusterverbinding met 100% van zijn quotum op alle 17 vensters permanent werd verboden door een** enkel** een. Het enige verschil was welke poging werd geserveerd.

Het onderscheid is van belang omdat een terminalmatch `permanent: true` is (afkoelperiode van 1 jaar, nooit automatisch herstel), terwijl de operator een verificatieprompt in een browser wist. Het behouden van de frase in de banlijst zorgde er ook voor dat de herstelbare cloud-code 403 branch in `classifyProviderError` onbereikbaar werd voor deze bewoording, omdat `accountDeactivated` eerst — wordt geëvalueerd, zodat het projectrouteherstel toegevoegd voor Gemini Code Assist in [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) en [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) nooit zou kunnen worden uitgevoerd.

Drie aangrenzende,** verschillend** signaaltabellen maken geen deel uit van de detectie van verboden trefwoorden:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota uitgeput (`insufficient_quota`, `credit_balance_too_low`, `payment required`, ...) → terminal `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** niet-terminaal** ; een tokenvernieuwing kan herstellen.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** niet-terminaal** ; de operator moet het account stroomopwaarts opnieuw verifiëren. Woont in `open-sse/services/errorClassifier.ts` (de andere twee wonen in `accountFallback.ts`). Zie het gedeelte hierboven.

Let op: veel voorkomende tijdelijke zinnen zoals**`rate limit`** / `429` worden afgehandeld door het pad voor snelheidslimiet / verbindingsafkoeling en zijn dat ook** niet** signalen verbieden.

## Detectiestroom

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

- De wedstrijd is A** hoofdletterongevoelige subtekenreeks** zoek op het antwoord** lichaam** (`isAccountDeactivated`, `accountFallback.ts`).
- A** ingebouwd** trefwoord telt alleen mee in de eigen woorden van de aanbieder. Een HTML pagina komt van een proxy of een CDN voor de provider, het is dus geen oordeel. Een trefwoord dat de fout alleen tussen aanhalingstekens herhaalt (`Unknown value: '...'`) is er ook niet één.** Aangepast** trefwoorden hebben geen uitzondering.
- De permanente `banned` terminalisatie vuurt op een verboden signaalorgaan bij elke HTTP status** behalve 408, 429 en 5xx** (een tijdelijke status die alleen een verbodszin citeert is geen verbod), via `markAccountUnavailable` → `checkFallbackError`. Hoe smaller**`deactivated`** label wordt geschreven door het inline `chatCore.ts` pad op**HTTP 401 / 403** (geclassificeerd via `classifyProviderError` → `ACCOUNT_DEACTIVATED`) wanneer de verbinding geen reserve API sleutels heeft en de bovenstaande instelling deze uitschakelt. Als de start is gestart, of buiten het bereik valt, schrijft dat pad `banned` en laat `isActive` zoals het is. Merk op dat het `markAccountUnavailable()`-pad een _different_ terminalstatus — schrijft**`expired`** — voor hetzelfde `ACCOUNT_DEACTIVATED`-signaal (via `resolveTerminalConnectionStatus`), dus dezelfde ban kan verschijnen als `deactivated` of `expired` afhankelijk van welk pad het antwoord afhandelde. (Het oudere codecommentaar zegt "wanneer een 401-body deze strings bevat", —, wat het huidige gedrag onderschat.)
- Een `banned`-verbinding wordt uitgesloten van selectie overal waar terminalstatussen worden gefilterd (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Scope — welke aanbieders worden gescand

**Alle aanbieders.** De controle wordt uitgevoerd in de algemene pijplijn voor foutafhandeling, zodat elk mislukt upstream-verzoek via — stroomt** niet** afgesloten voor OAuth/subscription schrapers. De resulterende eindstatus is per** verbinding** , niet per aanbieder.

Dat gezegd hebbende, zijn de ingebouwde _strings_ gericht op subscription/OAuth providers met een reëel verbodsrisico (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). Een API-sleutelprovider zal de detector alleen activeren als de fouttekst letterlijk een van de substrings bevat.

`autoDisableBannedScope` (`all` | `subscription`, standaard `all`) bepaalt of een match ook `isActive=false` omdraait. `subscription` betekent zitplaatsen in login-stijl (betaalde abonnementen en gratis accounts, inclusief webcookiesessies). Het registreert nog steeds `testStatus=banned` voor prepaid API sleutels, maar laat deze in de routeringspool staan. Het duurzame ontwerp kan per provider en per account worden overschreven; de mondiale enum is de eerste snede.

Als `autoDisableBannedAccounts` is uitgeschakeld (de standaardinstelling), of buiten het bereik valt, behoudt een geweigerd account `isActive=true`. Het krijgt nog steeds geen verkeer, omdat alleen al de `banned` status het uitsluit van selectie, en de periodieke diploma-gezondheidstest het overslaat: een geslaagde diplomatest bewijst niet dat de stroomopwaarts de weigering heeft opgeheven. De achtergrondtaken die zelf de upstream aanroepen (modelsynchronisatie, modelgezondheidscontrole, quota-pings en wake-ups, tegoeden opnieuw instellen, dagelijks inchecken) slaan ook een `banned` account over. Een tokenvernieuwing, een mislukte verbindingstest of een nieuwe cooldown vervangt niet de `banned` status van een account dat ingeschakeld bleef.

## Aangepaste verboden trefwoorden

Zoekwoorden toevoegen of verwijderen** Instellingen → Veerkracht → Verboden trefwoorden** (bleef bestaan als de globale `customBannedSignals` instelling via `PATCH /api/settings`). Dat zijn ze** toegevoegd aan** de ingebouwde lijst — nooit een vervangende — en hot-reload bij het opslaan (en bij het opstarten) via `setCustomBannedSignals()`. Elk trefwoord mag maximaal 200 tekens bevatten; er is geen limiet voor de arraylengte.

**⚠ Vals-positief risico — kies specifieke zinnen.** Detectie is een onbewerkte subtekenreeksovereenkomst voor de hele antwoordtekst, en dat is ook zo** permanent** (1 jaar cooldown, handmatig herstel). Een breed zoekwoord kan een volkomen gezonde verbinding verbieden:

- **Slecht:** `quota`, `limit`, `error`, `denied` — verschijnen in veel tijdelijke fouten.
- **Goed:** volledige verbodszinnen, bijvoorbeeld `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Geef de voorkeur aan de langste ondubbelzinnige zin die de aanbieder retourneert bij een echt verbod. Bekijk bij twijfel eerst de `lastError` van de verbinding en voeg vervolgens de exacte bewoording toe.

## Een gemarkeerde verbinding herstellen

Terminal `banned` / `deactivated`-statussen** nooit automatisch herstellen** (ze zijn uitgesloten van het proactieve herstelvinkje. — herstelt alleen `unavailable` cooldowns vanzelf). Een operator moet ze expliciet wissen:

1. **Test de verbinding opnieuw** — het dashboard** Test** actie (`POST /api/providers/{id}/test`); een succesvolle probe reset `testStatus` naar `active` en wist de foutvelden.
2. **Opnieuw authenticeren/bewerken van de inloggegevens** — voor OAuth providers, opnieuw inloggen; voor API-sleutelproviders: sla een nieuwe sleutel op. Provider create/import routes stellen `isActive = true`. Alleen een tokenvernieuwing wist een account dat nog actief was niet.
3. **Schakel de verbinding opnieuw in** — als set `isActive = false` automatisch wordt uitgeschakeld (scope `all` of `subscription` voor een OAuth/cookie/session verbinding), schakel het dan weer in nadat het account is hersteld. Als het account ingeschakeld bleef, schakelt u het uit en weer in. Hoe dan ook kan de volgende periodieke inlogtest de status wissen, behalve op Kimi Coding-accounts, waarvan de weigeringen niet door een verbindingstest worden gewist.

Er is geen aparte "clear ban flag"-knop. — herstel is opnieuw testen, opnieuw verifiëren of opnieuw inschakelen, wat overeenkomt met de algemene terminalstatusregel in [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Isolatie van controles (test-all voor modellen)

Een **fout die afkomstig is van een controle** (test-all voor modellen / statuscontroledispatches die
binnen `runAsProbe` worden uitgevoerd) verwijdert nooit een verbinding uit de pool (#9817): de fout wordt
**vastgelegd voor zichtbaarheid** (`last_error`, `last_error_type`, `error_code`,
`last_error_at`), maar **elke** routeringswijziging wordt overgeslagen — afkoelperiodes, terminale
status (`banned` / `deactivated` / `credits_exhausted`), blokkeringen per model,
de circuitonderbreker van de provider, de quota-cache van 5 minuten, het vernieuwen van OAuth-tokens
en automatisch uitschakelen. Alleen een fout in een echt verzoekpad deactiveert de verbinding. De vastgelegde
fout zorgt ervoor dat een gemarkeerd account zichtbaar is op het dashboard terwijl het
verkeer blijft verwerken.

Het centrale beslispunt is `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), dat wordt geraadpleegd door **elke** locatie die
de routeringsstatus zou kunnen wijzigen vanwege een fout die afkomstig is van een controle:

- `markAccountUnavailable` (`auth.ts`) — alleen vastleggen (`lastError` met onbewerkte tekst,
  `lastErrorType`, `errorCode`, `lastErrorAt`; bewust **geen**
  `backoffLevel`, omdat dit het automatisch vervallen tijdens de selectie zou activeren en de
  registratie zou wissen)
- `maybeAutoDisableBannedAccount` — niet automatisch uitschakelen
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (alleen vastleggen,
  geen terminale status `credits_exhausted`), GEO_BLOCKED (geen uitsluiting van 24 uur),
  MODEL_NOT_FOUND (geen `lockModel`), de codex 429-failover voor accountrotatie
  (geen `markCodexScopeRateLimited`, geen opgeslagen `rate_limited_until`, geen
  wissen van sessieaffiniteit), `persistCodexQuotaState` (geen schrijfactie voor quotastatus,
  geen cache-invalidatie), `recordKeyHealthStatus` (rotator voor sleutelstatus
  blijft onaangetast)
- OAuth-vernieuwing — zowel de proactieve vernieuwing in de executorbasis
  (`base.ts` `execute()`, geen vernieuwingstokenrotatie verbruikt) als het
  reactieve 401/403-pad in `chatCore` (geen `expired`-deactivatie)
- `chat.ts` — de circuitonderbreker van de provider en de quota-cache van 5 minuten
  (`markAccountExhaustedFrom429`) worden nooit verslechterd

De vastgelegde fout zorgt ervoor dat een gemarkeerd account zichtbaar is op het dashboard
terwijl het verkeer blijft verwerken. Let op: de controleregistratie slaat de **onbewerkte**
(niet-ingekorte) fouttekst op, in tegenstelling tot de inkorting via `slice(0,100)` in het echte pad.

Beheerders die test-all als onderhoudshulpmiddel gebruiken, kunnen het historische
gedrag herstellen (een controle telt als een echte generatie) via een van de volgende opties:

- de instelling `probeCanDisable` (`POST /api/settings` met
  `{"probeCanDisable": true}`, of een rechtstreekse bewerking van `key_value` in de database), of
- featureflag **`PROBE_CAN_DISABLE=true`** (omgeving of databaseoverschrijving; heeft voorrang op de
  instelling).

Fail-safe: als het opzoeken van de vlag of instellingen een fout veroorzaakt, blijft isolatie INGESCHAKELD.

## Bronbestanden

| Onderwerp                                      | Bestand                                                                                                       |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Signaaltabellen + overeenkomst                 | `open-sse/services/accountFallback.ts`                                                                        |
| Definitief maken / persistentie                | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Bereik van automatisch uitschakelen            | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Inlineclassificatie                            | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Uitsluiting van herstel van definitieve status | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Runtime laden van aangepaste trefwoorden       | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Instellingen-UI                                | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
