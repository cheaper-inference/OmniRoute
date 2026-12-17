# Account-Ban / Banned-Keyword Detection (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute kontroluje chybové odpovědi upstream poskytovatelů a hledá signály, které naznačují, že
**účet je trvale nefunkční** (pozastavený / deaktivovaný / zablokovaný kvůli porušení podmínek použití), a pokud
najde shodu, přesune toto připojení do **koncového stavu `banned`**, takže již
nebude vybíráno pro požadavky. Toto chování se konfiguruje na kartě nastavení
**Security → Banned Keywords** („Další klíčová slova, která spustí detekci trvalého
zablokování účtu. Vestavěná klíčová slova se použijí vždy.“).

Tato stránka dokumentuje vestavěný seznam, průběh detekce, její rozsah, bezpečný způsob přidávání
vlastních klíčových slov a postup obnovení označeného připojení. Samotný koncový
stav je součástí modelu odolnosti — viz
[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) („Koncové stavy“).

**Zdroj pravdy:** `open-sse/services/accountFallback.ts`
(`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`),
spolu s `open-sse/services/errorClassifier.ts` pro nekoncovou třídu vyžadující ověření
(`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) a pro
větev 403, která ji používá.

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
  → isAccountDeactivated(body): getMergedBannedSignals().some(sig => body.includes(sig))   [substring match]
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- Zápas je a** podřetězec nerozlišující malá a velká písmena** hledat v odpovědi** tělo** (`isAccountDeactivated`, `accountFallback.ts`).
- Trvalá terminace `banned` se spustí na těle zakázaného signálu v jakémkoli stavu HTTP** kromě 408, 429 a 5xx** (přechodný stav, který uvádí pouze zákazovou frázi, není zákazem), přes `markAccountUnavailable` → `checkFallbackError`. Tím užším**`deactivated`** návěští (`isActive=false` když připojení nemá žádné náhradní klíče API ) je zapsáno inline cestou `chatCore.ts`**HTTP 401/403** (klasifikováno přes `classifyProviderError` → `ACCOUNT_DEACTIVATED`). Všimněte si, že cesta `markAccountUnavailable()` zapisuje _jiný_ stav terminálu —**`expired`** — pro stejný signál `ACCOUNT_DEACTIVATED` (přes `resolveTerminalConnectionStatus`), takže stejný zákaz se může objevit jako `deactivated` nebo `expired` v závislosti na tom, která cesta zpracovala odpověď. (Starší komentář ke kódu říká „když tělo 401 obsahuje tyto řetězce“ — což podhodnocuje aktuální chování.)
- Připojení `banned` je vyloučeno z výběru všude tam, kde jsou filtrovány terminálové stavy (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Rozsah — kteří poskytovatelé jsou kontrolováni

**Všichni poskytovatelé.** Kontrola probíhá v obecném procesu zpracování chyb,
kterým prochází každý neúspěšný požadavek na upstream — **není** omezena pouze
na scrapery OAuth/předplatného. Výsledný terminální stav se vztahuje na
**připojení**, nikoli na poskytovatele.

Vestavěné _řetězce_ jsou však zaměřeny na poskytovatele předplatného/OAuth,
u kterých reálně hrozí zablokování (ChatGPT Web Codex, Claude Web, Codex, Muse
Spark, Antigravity). Poskytovatel s API klíčem spustí detektor pouze v případě,
že tělo jeho chyby doslova obsahuje jeden z těchto podřetězců.

`autoDisableBannedScope` (`all` | `subscription`, výchozí `all`) určuje, zda
shoda také přepne `isActive=false`. `subscription` znamená účty přihlašovaného
typu (placená předplatná a bezplatné účty včetně relací založených na webových
cookies). U předplacených API klíčů se stále zaznamená `testStatus=banned`, ale
zůstanou ve fondu směrování. Trvalým řešením je možnost přepsání nastavení pro
jednotlivé poskytovatele a účty; globální výčet je první iterací.

## Vlastní klíčová slova označující zablokování

Klíčová slova můžete přidávat nebo odebírat v části **Zabezpečení → Klíčová slova označující zablokování**
(ukládají se jako globální nastavení `customBannedSignals` prostřednictvím
`PATCH /api/settings`). Jsou **přidávána k** vestavěnému seznamu — nikdy jej
nenahrazují — a po uložení (i při spuštění) se načtou za běhu prostřednictvím
`setCustomBannedSignals()`. Každé klíčové slovo je omezeno na 200 znaků; počet
prvků v poli není omezen.

**⚠ Riziko falešně pozitivních výsledků — volte konkrétní fráze.** Detekce
používá prostou shodu podřetězce v celém těle odpovědi a shoda je **trvalá**
(roční prodleva, ruční obnovení). Příliš obecné klíčové slovo může zablokovat
zcela funkční připojení:

- **Nevhodné:** `quota`, `limit`, `error`, `denied` — objevují se v mnoha
  přechodných chybách.
- **Vhodné:** celé věty o zablokování, např. `your account has been suspended for`,
  `account permanently banned`, `violation of our terms`.

Upřednostněte nejdelší jednoznačnou frázi, kterou poskytovatel vrací při
skutečném zablokování. Pokud si nejste jisti, nejprve sledujte `lastError`
připojení a poté přidejte přesné znění.

## Obnovení označeného připojení

Terminální stavy `banned` / `deactivated` se **nikdy automaticky neobnoví**
(jsou vyloučeny z proaktivního cyklu obnovy — samostatně se obnovují pouze
prodlevy stavu `unavailable`). Operátor je musí explicitně vymazat:

1. **Znovu otestujte připojení** — akce **Test** na řídicím panelu
   (`POST /api/providers/{id}/test`); úspěšná sonda nastaví `testStatus` zpět
   na `active` a vymaže chybová pole.
2. **Znovu se přihlaste / upravte přihlašovací údaje** — u poskytovatelů OAuth
   znovu spusťte proces přihlášení / obnovení; trasy pro vytvoření/import
   poskytovatele nastaví `isActive = true`.
3. **Znovu povolte připojení** — pokud automatická deaktivace nastavila
   `isActive = false` (rozsah `all`, případně `subscription` pro připojení
   OAuth/cookie/session), po opravě účtu jej znovu zapněte.

Samostatné tlačítko „vymazat příznak zablokování“ neexistuje — obnovení probíhá
opětovným testem, přihlášením nebo povolením, v souladu s obecným pravidlem pro
terminální stavy v dokumentu
[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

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
