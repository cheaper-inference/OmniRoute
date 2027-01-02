# Account-Ban / Banned-Keyword Detection (Latviešu)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute skenē iepriekšējās kļūdu atbildes signālus, kas norāda uz pakalpojumu sniedzēju** konts ir neatgriezeniski miris** (apturēts / deaktivizēts / pakalpojumu sniegšanas aizliegums) un, ja tiek atrasta atbilstība, pārvieto šo savienojumu uz** termināļa `banned` stāvoklis** tāpēc tas vairs netiek atlasīts pieprasījumiem. Tas ir tas, ko** Iestatījumi → elastīgums → aizliegtie atslēgvārdi** iestatījumu karte konfigurē ("Papildu atslēgvārdi, kas izraisa pastāvīgu konta aizlieguma noteikšanu. Iebūvētie atslēgvārdi vienmēr ir spēkā.").

Šajā lapā ir dokumentēts iebūvētais saraksts, noteikšanas plūsma, tā darbības joma, kā droši pievienot pielāgotus atslēgvārdus un kā atgūt atzīmēto savienojumu. Pats terminālais stāvoklis ir daļa no elastīguma modeļa — sk. [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("Gala stāvokļi").

**Patiesības avots:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), plus `open-sse/services/errorClassifier.ts` neterminālajai verifikācijas klasei (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) un 403 filiālei, kas to patērē.

## Iebūvētie atslēgvārdi

Šīs 7 apakšvirknes vienmēr tiek lietotas (neatkarīgi no reģistrjutības) neatkarīgi no pielāgotā saraksta:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Šis saraksts attīstās, pakalpojumu sniedzējiem mainot aizlieguma formulējumu. Autoritatīvā kopija ir `ACCOUNT_DEACTIVATED_SIGNALS` in `open-sse/services/accountFallback.ts`; uzskatiet iepriekš minēto bloku kā momentuzņēmumu.

### Tas nav aizliegums: operatora ierosinātas verifikācijas uzvednes

`verify your account to continue`** kādreiz bija** augstāk esošajā sarakstā. Tas nav aizlieguma signāls, un tagad tas atrodas `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, kas tiek klasificēts kā atkopjams `PROJECT_ROUTE_ERROR` nevis savienojuma terminālēšana.

Google Cloud Code/ Antigravity atgriež to kā `403 VALIDATION_REQUIRED`. Tā ir** pārejošas un aizdegas veselos, pilnībā kvotētos kontos** — mērīts tiešā izvietošanā (2026-09-25, `proxy_logs`): viens Antigravity savienojums atgrieza 33 no šiem 403 10 minūšu laikā un palika `active`, savukārt brālis savienojums, kuram bija 100% no tā kvotas visos 17 logos, tika neatgriezeniski aizliegts.** vientuļš** viens. Vienīgā atšķirība bija tā, kurš mēģinājums gadījās tikt pasniegts.

Atšķirība ir svarīga, jo termināļa atbilstība ir `permanent: true` (1 gadu atdzišana, nekad netiek automātiski atjaunota), savukārt operators pārlūkprogrammā nodzēš verifikācijas uzvedni. Frāzes saglabāšana aizliegumu sarakstā arī padarīja atkopto mākoņa koda 403 atzaru `classifyProviderError` šajā formulējumā nesasniedzamu, jo `accountDeactivated` tiek novērtēts vispirms — tāpēc Gemini Code Assist pievienotā projekta maršruta atkopšana [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) un [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) nekad nevarēja palaist.

Trīs blakus,** atsevišķi** signālu tabulas _nav_ daļa no aizliegto atslēgvārdu noteikšanas:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota noplicināts (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → termināls `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** netermināls** ; marķiera atsvaidzināšana var atjaunoties.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** netermināls** ; operatoram ir atkārtoti jāverificē konts augšpusē. Dzīvo `open-sse/services/errorClassifier.ts` (pārējie divi dzīvo `accountFallback.ts`). Skatiet sadaļu iepriekš.

Piezīme: bieži sastopamas pārejošas frāzes, piemēram**`rate limit`** / `429` tiek apstrādāti, izmantojot ātruma ierobežojuma / savienojuma dzesēšanas ceļu, un tie ir** nē** aizlieguma signāli.

## Atklāšanas plūsma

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

- Spēle ir a** reģistrjutīga apakšvirkne** meklējiet atbildi** ķermenis** (`isAccountDeactivated`, `accountFallback.ts`).
- A** iebūvēts** atslēgvārds tiek ņemts vērā tikai pakalpojumu sniedzēja vārdos. HTML lapa nāk no starpniekservera vai CDN nodrošinātāja priekšā, tāpēc tas nav spriedums. Atslēgvārds, kuru kļūda atkārtojas tikai starp pēdiņām (`Unknown value: '...'`), arī nav viens.** Pielāgots** atslēgvārdiem nav neviena izņēmuma.
- Pastāvīgā `banned` terminālis iedarbojas uz aizliegta signāla ķermeni jebkurā HTTP statusā** izņemot 408, 429 un 5xx** (pārejošs statuss, kurā tiek citēta tikai aizlieguma frāze, nav aizliegums), izmantojot `markAccountUnavailable` → `checkFallbackError`. Jo šaurāks**`deactivated`** etiķete ir rakstīta ar iekļauto `chatCore.ts` ceļu**HTTP 401/403** (klasificēts, izmantojot `classifyProviderError` → `ACCOUNT_DEACTIVATED`), ja savienojumam nav rezerves API taustiņu un iepriekšējais iestatījums to izslēdz. Ja iestatījums ir izslēgts vai ārpus tā darbības jomas, šis ceļš raksta `banned` un atstāj `isActive` tādu, kāds tas ir. Ņemiet vērā, ka `markAccountUnavailable()` ceļš raksta _atšķirīgu_ termināļa statusu —**`expired`** — vienam un tam pašam `ACCOUNT_DEACTIVATED` signālam (izmantojot `resolveTerminalConnectionStatus`), tāpēc tas pats aizliegums var tikt parādīts kā `deactivated` vai `expired` atkarībā no tā, kurš ceļš apstrādāja atbildi. (Vecākā koda komentārā ir teikts "ja 401 pamattekstā ir šīs virknes" —, kas parāda pašreizējo darbību par zemu.)
- `banned` savienojums tiek izslēgts no atlases visur, kur tiek filtrēti termināļa statusi (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Darbības joma —, kuri pakalpojumu sniedzēji tiek skenēti

**Visi pakalpojumu sniedzēji.** Pārbaude tiek veikta vispārējā kļūdu apstrādes konveijerā, ka katrs neveiksmīgs augšupējais pieprasījums plūst caur — tas ir** nē** slēgts uz OAuth/subscription skrāpjiem. Iegūtais gala stāvoklis ir per** savienojums** , nevis katram pakalpojumu sniedzējam.

Tomēr iebūvētās _strings_ ir orientētas uz subscription/OAuth pakalpojumu sniedzējiem ar reālu aizlieguma risku (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). API atslēgas nodrošinātājs izslēdz detektoru tikai tad, ja tā kļūdas pamattekstā burtiski ir ietverta viena no apakšvirknēm.

`autoDisableBannedScope` (`all` | `subscription`, noklusējuma `all`) nosaka, vai atbilstība arī apgriež `isActive=false`. `subscription` nozīmē pieteikšanās stila vietas (apmaksātus abonementus un bezmaksas kontus, tostarp tīmekļa sīkfailu sesijas). Tas joprojām ieraksta `testStatus=banned` priekšapmaksas API atslēgām, bet atstāj tās maršrutēšanas pūlā. Izturīgais dizains ir atkarīgs no pakalpojumu sniedzēja un konta; globālais enum ir pirmais samazinājums.

Ja `autoDisableBannedAccounts` ir izslēgts (noklusējums) vai ārpus darbības jomas, atteikts konts saglabā `isActive=true`. Tas joprojām nesaņem datplūsmu, jo `banned` statuss vien to izslēdz no atlases, un periodiskā akreditācijas datu veselības pārbaude to izlaiž: sekmīga akreditācijas datu pārbaude nepierāda, ka augšpus atteica atteikumu. Fona darbi, kas paši izsauc augšējo straumi (modeļa sinhronizācija, modeļa stāvokļa pārbaude, kvotu ping un aktivizēšana, kredītu atiestatīšana, ikdienas reģistrēšanās), arī izlaiž `banned` kontu. Marķiera atsvaidzināšana, neveiksmīga savienojuma pārbaude vai jauna atdzišana neaizstāj ieslēgtā konta `banned` statusu.

## Pielāgoti aizliegti atslēgvārdi

Pievienojiet vai noņemiet atslēgvārdus** Iestatījumi → Resilience → Aizliegti atslēgvārdi** (pastāvēja kā globālais `customBannedSignals` iestatījums, izmantojot `PATCH /api/settings`). Tie ir** pievienots** iebūvētais saraksts — nekad neaizstāj — un karsti atkārtoti ielādē, saglabājot (un startējot), izmantojot `setCustomBannedSignals()`. Katrs atslēgvārds ir ierobežots līdz 200 rakstzīmēm; nav masīva garuma ierobežojumu.

**⚠ Viltus pozitīvs risks — izvēlieties konkrētas frāzes.** Atklāšana ir neapstrādāta apakšvirknes atbilstība visā atbildes pamattekstā, un atbilstība ir** pastāvīgs** (1 gadu dzesēšana, manuāla atkopšana). Plašs atslēgvārds var aizliegt pilnīgi veselīgu savienojumu:

- **Slikti:** `quota`, `limit`, `error`, `denied` — parādās daudzās pārejošās kļūdās.
- **Labi:** pilni aizlieguma teikumi, piemēram `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Dodiet priekšroku garākajai nepārprotamai frāzei, ko pakalpojumu sniedzējs atgriež reāla aizlieguma gadījumā. Ja rodas šaubas, vispirms noskatieties savienojuma `lastError` un pēc tam pievienojiet precīzu formulējumu.

## Atjauno savienojumu ar karodziņu

Termināļa `banned` / `deactivated` stāvokļi** nekad neatjaunotos automātiski** (tie ir izslēgti no proaktīvās atkopšanas ķeksīša — tikai `unavailable` cooldowns atkopjas paši). Operatoram tie ir skaidri jānotīra:

1. **Atkārtoti pārbaudiet savienojumu** — informācijas paneli** Pārbaude** darbība (`POST /api/providers/{id}/test`); veiksmīga zonde atiestata `testStatus` uz `active` un notīra kļūdu laukus.
2. **Atkārtoti autentificējiet/rediģējiet akreditācijas datus** — OAuth pakalpojumu sniedzējiem, pierakstieties vēlreiz; API atslēgas nodrošinātājiem saglabājiet jaunu atslēgu. Pakalpojumu sniedzēja create/import maršruti ir iestatīti `isActive = true`. Ar pilnvaras atsvaidzināšanu vien netiek notīrīts konts, kas tika atstāts ieslēgts.
3. **Atkārtoti iespējojiet savienojumu** — ja automātiskā atspējošana ir iestatīta `isActive = false` (tvērums `all` vai `subscription` OAuth/cookie/session savienojumam), ieslēdziet to atpakaļ pēc konta labošanas. Ja konts tika atstāts ieslēgts, izslēdziet un atkal ieslēdziet to. Jebkurā gadījumā nākamā periodiskā akreditācijas datu pārbaude var notīrīt statusu, izņemot Kimi Coding kontus, kuru atteikumus nedzēš neviens savienojuma tests.

Nav atsevišķas pogas “Notīrīt aizlieguma karogu”. — atkopšana tiek atkārtoti pārbaudīta, atkārtoti autentificēta vai atkārtoti iespējota, kas atbilst vispārīgajam termināļa stāvokļa likumam [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Pārbaudes izolācija (modeļu visu vienumu testēšana)

**Pārbaudes izraisīta kļūme** (modeļu visu vienumu testēšanas / darbspējas pārbaudes nosūtījumi, kas izpildīti
`runAsProbe` iekšienē) nekad neizņem savienojumu no kopas (#9817): tā tiek
**reģistrēta pārskatāmībai** (`last_error`, `last_error_type`, `error_code`,
`last_error_at`), taču izlaiž **katru** maršrutēšanas izmaiņu — atdzišanas periodus, terminālo
statusu (`banned` / `deactivated` / `credits_exhausted`), katra modeļa bloķēšanu,
nodrošinātāja ķēdes pārtraucēju, 5 minūšu kvotu kešatmiņu, OAuth pilnvaras atsvaidzināšanu
un automātisko atspējošanu. Deaktivizēšanu izraisa tikai kļūme reāla pieprasījuma ceļā. Reģistrētā
kļūda padara atzīmēto kontu redzamu informācijas panelī, kamēr tas turpina
apkalpot datplūsmu.

Vienīgais lēmuma punkts ir `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), ko izmanto **katrā** vietā, kura varētu
mainīt maršrutēšanas stāvokli pārbaudes izraisītas kļūmes dēļ:

- `markAccountUnavailable` (`auth.ts`) — tikai reģistrēšana (`lastError` neapstrādātais teksts,
  `lastErrorType`, `errorCode`, `lastErrorAt`; apzināti **bez**
  `backoffLevel`, kas aktivizētu automātisko mazināšanu atlases laikā un dzēstu
  ierakstu)
- `maybeAutoDisableBannedAccount` — bez automātiskas atspējošanas
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (tikai reģistrēšana,
  bez terminālā `credits_exhausted`), GEO_BLOCKED (bez 24 stundu izslēgšanas),
  MODEL_NOT_FOUND (bez `lockModel`), Codex 429 kontu rotācijas kļūmjpārlēce
  (bez `markCodexScopeRateLimited`, bez saglabāta `rate_limited_until`, bez
  sesijas piesaistes notīrīšanas), `persistCodexQuotaState` (bez kvotas stāvokļa ierakstīšanas,
  bez kešatmiņas nederīguma iestatīšanas), `recordKeyHealthStatus` (atslēgu darbspējas rotators
  netiek skarts)
- OAuth atsvaidzināšana — gan proaktīvā atsvaidzināšana izpildītāja bāzē
  (`base.ts` `execute()`, netiek patērēta atsvaidzināšanas pilnvaras rotācija), gan
  reaktīvais 401/403 ceļš `chatCore` (bez `expired` deaktivizēšanas)
- `chat.ts` — nodrošinātāja ķēdes pārtraucējs un 5 minūšu kvotu kešatmiņa
  (`markAccountExhaustedFrom429`) nekad netiek pasliktināti

Reģistrētā kļūda padara atzīmēto kontu redzamu informācijas panelī,
kamēr tas turpina apkalpot datplūsmu. Piezīme: pārbaudes ierakstā tiek glabāts **neapstrādāts**
(nesaīsināts) kļūdas teksts atšķirībā no reālā ceļa `slice(0,100)` saīsinājuma.

Operatori, kuri izmanto visu vienumu testēšanu kā uzturēšanas rīku, var atjaunot vēsturisko
darbību (pārbaude tiek uzskatīta par reālu ģenerēšanu), izmantojot kādu no tālāk norādītajām iespējām:

- iestatījums `probeCanDisable` (`POST /api/settings` ar
  `{"probeCanDisable": true}` vai tieša `key_value` datubāzes rediģēšana), vai
- funkcionalitātes karodziņš **`PROBE_CAN_DISABLE=true`** (vides mainīgais vai datubāzes pārrakstījums; tam ir prioritāte pār
  iestatījumu).

Kļūmdrošība: ja karodziņa vai iestatījumu uzmeklēšana izraisa kļūdu, izolācija paliek IESLĒGTA.

## Avota faili

| Aspekts                                  | Fails                                                                                                         |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Signālu tabulas + atbilstības noteikšana | `open-sse/services/accountFallback.ts`                                                                        |
| Terminālizēšana / saglabāšana            | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Automātiskās atspējošanas tvērums        | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Iekļautā klasifikācija                   | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Termināļa stāvokļa atkopšanas izņēmums   | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Pielāgoto atslēgvārdu ielāde izpildlaikā | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Iestatījumu lietotāja saskarne           | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
