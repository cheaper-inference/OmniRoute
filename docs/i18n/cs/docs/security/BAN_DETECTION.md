# Account-Ban / Banned-Keyword Detection (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute prohledává odezvy na chyby upstream pro signály, které označují poskytovatele** účet je trvale mrtvý** (pozastaveno / deaktivováno / zakázáno ToS) a po shodě přesune toto připojení do** stav terminálu `banned`** takže se již nevybírá pro požadavky. To je to, co** Nastavení → Resilience → Zakázaná klíčová slova** konfiguruje kartu nastavení ("Další klíčová slova, která spouštějí detekci trvalého zákazu účtu. Vždy platí vestavěná klíčová slova.").

Tato stránka dokumentuje vestavěný seznam, tok detekce, jeho rozsah, jak bezpečně přidávat vlastní klíčová slova a jak obnovit označené připojení. Samotný koncový stav je součástí modelu odolnosti — viz [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("Koncové stavy").

**Zdroj pravdy:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), plus `open-sse/services/errorClassifier.ts` pro třídu ověření bez terminálu (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) a pro větev 403, která ji spotřebovává.

## Vestavěná klíčová slova

Těchto 7 podřetězců platí vždy (nerozlišují se malá a velká písmena), bez ohledu na jakýkoli vlastní seznam:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Tento seznam se vyvíjí, jak poskytovatelé mění znění zákazu. Autoritativní kopie je `ACCOUNT_DEACTIVATED_SIGNALS` v `open-sse/services/accountFallback.ts`; považovat blok nahoře za snímek.

### Ne zákaz: výzvy k ověření, které může provést operátor

`verify your account to continue`** býval** v seznamu výše. Nejedná se o signál zákazu a nyní žije v `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, které se klasifikuje jako obnovitelné `PROJECT_ROUTE_ERROR` spíše než ukončení připojení.

Google Cloud Code / Antigravity jej vrátí jako `403 VALIDATION_REQUIRED`. To je** přechodné a pálí na zdravých, plně kvótovaných účtech** — měřeno při živém nasazení (2026-09-25, `proxy_logs`): jedno připojení Antigravity vrátilo 33 těchto 403 během 10 minut a zůstalo `active`, zatímco sourozenecké připojení, které drží 100 % své kvóty na všech 17 oknech, bylo trvale zakázáno** singl** jeden. Jediný rozdíl byl v tom, který pokus byl podán.

Na rozdílu záleží, protože shoda terminálu je `permanent: true` (1-roční cooldown, nikdy se automaticky neobnoví), zatímco operátor vymaže výzvu k ověření v prohlížeči. Zachování fráze v seznamu zákazů také způsobilo, že obnovitelná větev cloud-code 403 v `classifyProviderError` je pro toto znění nedostupná, protože `accountDeactivated` se vyhodnocuje jako první —, takže obnovení cesty projektu přidané pro Gemini Code Assist v [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) a [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) nemohlo nikdy spustit.

Tři sousedící,** samostatný** tabulky signálů _nejsou_ součástí detekce zakázaných klíčových slov:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota vyčerpaný (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → terminál `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** nekoncový** ; obnovení tokenu se může obnovit.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** nekoncový** ; operátor musí znovu ověřit účet proti proudu. Žije v `open-sse/services/errorClassifier.ts` (další dva žijí v `accountFallback.ts`). Viz část výše.

Poznámka: běžné přechodné fráze jako**`rate limit`** / `429` jsou zpracovány cestou rychlostního limitu / připojení-zchlazení a jsou** ne** zákazové signály.

## Detekční tok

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

- Zápas je a** podřetězec nerozlišující malá a velká písmena** hledat v odpovědi** tělo** (`isAccountDeactivated`, `accountFallback.ts`).
- A** vestavěný** klíčové slovo se počítá pouze ve vlastních slovech poskytovatele. Stránka HTML pochází z proxy nebo CDN před poskytovatelem, takže to není verdikt. Klíčové slovo, které se chyba opakuje pouze mezi uvozovkami (`Unknown value: '...'`), také není jedno.** Zvyk** klíčová slova nemají žádnou výjimku.
- Trvalá `banned` terminace se spustí na těle zakázaného signálu v jakémkoli stavu HTTP** kromě 408, 429 a 5xx** (přechodný stav, který uvádí pouze zákazovou frázi, není zákazem), přes `markAccountUnavailable` → `checkFallbackError`. Tím užším**`deactivated`** štítek je zapsán inline `chatCore.ts` cestou**HTTP 401/403** (klasifikováno přes `classifyProviderError` → `ACCOUNT_DEACTIVATED`), když připojení nemá žádné náhradní klávesy API a výše uvedené nastavení jej vypne. S nastavením vypnutým nebo mimo jeho rozsah tato cesta zapíše `banned` a ponechá `isActive` tak, jak je. Všimněte si, že cesta `markAccountUnavailable()` zapisuje _jiný_ stav terminálu —**`expired`** — pro stejný signál `ACCOUNT_DEACTIVATED` (přes `resolveTerminalConnectionStatus`), takže stejný ban se může objevit jako `deactivated` nebo `expired` v závislosti na tom, která cesta zpracovala odpověď. (Starší komentář ke kódu říká „když tělo 401 obsahuje tyto řetězce“ —, což podhodnocuje aktuální chování.)
- Připojení `banned` je vyloučeno z výběru všude tam, kde jsou filtrovány terminálové stavy (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Rozsah —, kteří poskytovatelé jsou skenováni

**Všichni poskytovatelé.** Kontrola probíhá v obecném kanálu zpracování chyb, že každý neúspěšný požadavek proti proudu prochází přes —.** ne** brána do OAuth/subscription škrabky. Výsledný koncový stav je per** spojení** , nikoli na poskytovatele.

To znamená, že vestavěné _strings_ jsou orientovány na poskytovatele subscription/OAuth se skutečným rizikem zákazu (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). Poskytovatel klíče API spustí detektor pouze tehdy, pokud jeho chybové tělo doslova obsahuje jeden z podřetězců.

`autoDisableBannedScope` (`all` | `subscription`, výchozí `all`) řídí, zda shoda také otočí `isActive=false`. `subscription` znamená místa ve stylu přihlášení (placená předplatná a bezplatné účty, včetně relací webových souborů cookie). Stále zaznamenává `testStatus=banned` pro předplacené klíče API, ale ponechává je ve směrovacím fondu. Odolný design je přepsán u jednotlivých poskytovatelů a účtů; globální výčet je prvním řezem.

Při vypnutém `autoDisableBannedAccounts` (výchozí nastavení) nebo mimo rozsah si odmítnutý účet ponechává `isActive=true`. Stále nezaznamenává žádný provoz, protože samotný stav `banned` jej vylučuje z výběru a periodický test stavu pověření jej přeskočí: úspěšný test pověření neprokáže, že nadřazený subjekt odmítnutí zrušil. Úlohy na pozadí, které samy o sobě volají upstream (synchronizace modelu, kontrola stavu modelu, pingy a probuzení kvót, resetování kreditů, denní přihlášení) také přeskakují účet `banned`. Obnovení tokenu, neúspěšný test připojení nebo nový cooldown nenahradí stav `banned` účtu, který byl ponechán zapnutý.

## Vlastní zakázaná klíčová slova

Přidejte nebo odeberte klíčová slova** Nastavení → Odolnost → Zakázaná klíčová slova** (přetrvávalo jako globální nastavení `customBannedSignals` přes `PATCH /api/settings`). jsou** přidáno k** vestavěný seznam — nikdy nenahradí — a znovu načte při uložení (a při spuštění) přes `setCustomBannedSignals()`. Každé klíčové slovo je omezeno na 200 znaků; neexistuje žádné omezení délky pole.

**⚠ Falešně pozitivní riziko — zvolte konkrétní fráze.** Detekce je hrubá shoda podřetězců na celém těle odpovědi a shoda je** trvalý** (1-rok cooldown, manuální obnova). Široké klíčové slovo může zakázat dokonale zdravé spojení:

- **Špatný:** `quota`, `limit`, `error`, `denied` — se objevují v mnoha přechodných chybách.
- **Dobrý:** úplné zákazové věty, např. `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Preferujte nejdelší jednoznačnou frázi, kterou poskytovatel vrátí při skutečném banu. Pokud si nejste jisti, sledujte nejprve `lastError` připojení a poté přidejte přesné znění.

## Obnovení označeného připojení

Stavy terminálu `banned` / `deactivated`** nikdy automatické obnovení** (jsou vyloučeni z proaktivního obnovení — pouze cooldowny `unavailable` se obnovují samy). Operátor je musí explicitně vymazat:

1. **Znovu otestujte připojení** — palubní deska** Test** akce (`POST /api/providers/{id}/test`); úspěšná sonda resetuje `testStatus` na `active` a vymaže chybová pole.
2. **Znovu ověřte / upravte přihlašovací údaje** — pro poskytovatele OAuth, přihlaste se znovu; pro poskytovatele klíčů API uložte nový klíč. Poskytovatel create/import routes set `isActive = true`. Samotné obnovení tokenu nevymaže účet, který zůstal zapnutý.
3. **Znovu povolte připojení** — pokud automaticky deaktivujete nastavení `isActive = false` (rozsah `all` nebo `subscription` pro připojení OAuth/cookie/session ), po opravě účtu jej znovu zapněte. Pokud byl účet ponechán zapnutý, vypněte jej a znovu zapněte. V každém případě může příští periodický test pověření vymazat stav, s výjimkou účtů Kimi Coding, jejichž odmítnutí žádný test připojení nevymaže.

Neexistuje žádné samostatné tlačítko „vymazat příznak zákazu“ — recovery je re-test, re-auth, nebo re-enable, odpovídající obecnému pravidlu terminálového stavu v [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Izolace sond (test všech modelů)

**Selhání pocházející ze sondy** (test všech modelů / kontroly stavu spuštěné
uvnitř `runAsProbe`) nikdy neodebere připojení z fondu (#9817): je
**zaznamenáno kvůli viditelnosti** (`last_error`, `last_error_type`, `error_code`,
`last_error_at`), ale přeskočí **všechny** změny směrování — prodlevy,
terminální stav (`banned` / `deactivated` / `credits_exhausted`), blokování
jednotlivých modelů, jistič poskytovatele, pětiminutovou mezipaměť kvóty,
obnovení tokenu OAuth a automatickou deaktivaci. K deaktivaci vede pouze selhání
na skutečné cestě požadavku. Zaznamenaná chyba zajišťuje, že označený účet je
viditelný na řídicím panelu, zatímco nadále obsluhuje provoz.

Jediným rozhodovacím bodem je `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), který využívá **každé** místo, jež by mohlo
na základě selhání pocházejícího ze sondy změnit stav směrování:

- `markAccountUnavailable` (`auth.ts`) — pouze záznam (`lastError` jako nezměněný
  text, `lastErrorType`, `errorCode`, `lastErrorAt`; záměrně **bez**
  `backoffLevel`, který by při výběru spustil automatický pokles a záznam
  vymazal)
- `maybeAutoDisableBannedAccount` — bez automatické deaktivace
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (pouze záznam,
  bez terminálního stavu `credits_exhausted`), GEO_BLOCKED (bez 24hodinového
  vyloučení), MODEL_NOT_FOUND (bez `lockModel`), převzetí při selhání rotace
  účtů Codex po chybě 429 (bez `markCodexScopeRateLimited`, bez uloženého
  `rate_limited_until`, bez vymazání afinity relace), `persistCodexQuotaState`
  (bez zápisu stavu kvóty a bez zneplatnění mezipaměti),
  `recordKeyHealthStatus` (rotátor stavu klíčů zůstává nedotčen)
- Obnovení OAuth — jak proaktivní obnovení v základně exekutoru
  (`base.ts` `execute()`, bez spotřebování rotace obnovovacího tokenu), tak
  reaktivní cesta 401/403 v `chatCore` (bez deaktivace `expired`)
- `chat.ts` — jistič poskytovatele ani pětiminutová mezipaměť kvóty
  (`markAccountExhaustedFrom429`) se nikdy nezhorší

Zaznamenaná chyba zajišťuje, že označený účet je viditelný na řídicím panelu,
zatímco nadále obsluhuje provoz. Poznámka: záznam sondy ukládá **nezměněný**
(nezkrácený) text chyby, na rozdíl od zkrácení pomocí `slice(0,100)` na skutečné
cestě.

Operátoři, kteří používají test všech modelů jako nástroj údržby, mohou obnovit
historické chování (sonda se počítá jako skutečné generování) jedním z těchto
způsobů:

- nastavením `probeCanDisable` (`POST /api/settings` s
  `{"probeCanDisable": true}` nebo přímou úpravou `key_value` v DB), nebo
- příznakem funkce **`PROBE_CAN_DISABLE=true`** (proměnná prostředí nebo přepsání
  v DB; má přednost před nastavením).

Bezpečné chování při selhání: pokud načtení příznaku nebo nastavení vyvolá
výjimku, izolace zůstane ZAPNUTÁ.

## Zdrojové soubory

| Oblast                                    | Soubor                                                                                                        |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Tabulky signálů + shoda                   | `open-sse/services/accountFallback.ts`                                                                        |
| Ukončení / perzistence                    | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Rozsah automatického zakázání             | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Klasifikace přímo v kódu                  | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Vyloučení obnovy koncového stavu          | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Načítání vlastních klíčových slov za běhu | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Uživatelské rozhraní nastavení            | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
