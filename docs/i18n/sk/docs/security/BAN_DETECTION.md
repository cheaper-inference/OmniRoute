# Account-Ban / Banned-Keyword Detection (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute skenuje upstream chybové odpovede na signály, ktoré označujú poskytovateľa** účet je navždy mŕtvy** (pozastavené / deaktivované / zakázané ToS) a po zhode presunie toto pripojenie do** stav terminálu `banned`** takže sa už nevyberá pre požiadavky. Toto je to, čo** Nastavenia → Odolnosť → Zakázané kľúčové slová** konfiguruje kartu nastavení („Dodatočné kľúčové slová, ktoré spúšťajú detekciu trvalého zákazu účtu. Vždy sa použijú vstavané kľúčové slová.“).

Táto stránka dokumentuje vstavaný zoznam, tok detekcie, jeho rozsah, ako bezpečne pridať vlastné kľúčové slová a ako obnoviť označené pripojenie. Samotný terminálny stav je súčasťou modelu odolnosti — pozri [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) („Koncové stavy“).

**Zdroj pravdy:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), plus `open-sse/services/errorClassifier.ts` pre triedu overovania bez terminálu (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) a pre vetvu 403, ktorá ju spotrebúva.

## Vstavané kľúčové slová

Týchto 7 podreťazcov platí vždy (nerozlišujú sa malé a veľké písmená) bez ohľadu na akýkoľvek vlastný zoznam:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Tento zoznam sa vyvíja, keď poskytovatelia menia svoje znenie zákazu. Smerodajná kópia je `ACCOUNT_DEACTIVATED_SIGNALS` v `open-sse/services/accountFallback.ts`; považovať blok vyššie za snímku.

### Nie je to zákaz: výzvy na overenie, ktoré môže vykonať operátor

`verify your account to continue`** bývalo** v zozname vyššie. Nie je to signál zákazu a teraz žije v `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, ktoré sa klasifikuje ako obnoviteľné `PROJECT_ROUTE_ERROR` a nie ako ukončenie spojenia.

Google Cloud Code / Antigravity ho vráti ako `403 VALIDATION_REQUIRED`. je to tak** prechodné a páli na zdravých, plne kvótovaných účtoch** — merané pri živom nasadení (2026-09-25, `proxy_logs`): jedno pripojenie Antigravity vrátilo 33 z týchto 403 do 10 minút a zostalo `active`, zatiaľ čo súrodenecké pripojenie, ktoré má 100 % svojej kvóty na všetkých 17 oknách, bolo trvalo zakázané** slobodný** jeden. Jediný rozdiel bol v tom, ktorý pokus bol podaný.

Na rozdiele záleží, pretože terminálna zhoda je `permanent: true` (1-ročné chladenie, nikdy sa automaticky neobnoví), zatiaľ čo operátor vymaže výzvu na overenie v prehliadači. Ponechanie frázy v zozname zákazov tiež spôsobilo, že obnoviteľná vetva cloud-code 403 v `classifyProviderError` je pre toto znenie nedostupná, pretože `accountDeactivated` sa vyhodnotí ako prvé —, takže obnovenie trasy projektu pridané pre Gemini Code Assist v [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) a [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) sa nikdy nemohlo spustiť.

Tri susediace,** oddelené** tabuľky signálov _nie sú_ súčasťou detekcie zakázaných kľúčových slov:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota vyčerpaný (`insufficient_quota`, `credit_balance_too_low`, `payment required`, ...) → terminál `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** nekoncový** ; obnovenie tokenu sa môže obnoviť.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** nekoncový** ; prevádzkovateľ musí znova overiť účet proti prúdu. Žije v `open-sse/services/errorClassifier.ts` (ďalší dvaja žijú v `accountFallback.ts`). Pozrite si časť vyššie.

Poznámka: bežné prechodné frázy ako**`rate limit`** / `429` sú spracované cestou limitu rýchlosti / spojenia-chladenia a sú** nie** zákazové signály.

## Detekčný tok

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

- Zápas je a** podreťazec bez rozlišovania malých a veľkých písmen** hľadať v odpovedi** telo** (`isAccountDeactivated`, `accountFallback.ts`).
- A** vstavaný** kľúčové slovo sa počíta iba vo vlastných slovách poskytovateľa. Stránka HTML pochádza zo servera proxy alebo CDN pred poskytovateľom, takže nejde o verdikt. Kľúčové slovo, ktoré sa chyba opakuje iba medzi úvodzovkami (`Unknown value: '...'`), tiež nie je jedno.** Vlastné** kľúčové slová nemajú žiadnu výnimku.
- Trvalá terminácia `banned` sa spustí na tele zakázaného signálu pri akomkoľvek stave HTTP** okrem 408, 429 a 5xx** (prechodný stav, ktorý uvádza iba zákazovú frázu, nie je zákazom), cez `markAccountUnavailable` → `checkFallbackError`. Tým užším**`deactivated`** štítok je napísaný vloženou cestou `chatCore.ts`**HTTP 401/403** (klasifikované cez `classifyProviderError` → `ACCOUNT_DEACTIVATED`), keď pripojenie nemá žiadne náhradné klávesy API a nastavenie vyššie ho vypne. Keď je nastavenie vypnuté alebo mimo jeho rozsahu, táto cesta zapíše `banned` a ponechá `isActive` tak, ako je. Všimnite si, že cesta `markAccountUnavailable()` zapisuje _iný_ stav terminálu —**`expired`** — pre rovnaký signál `ACCOUNT_DEACTIVATED` (cez `resolveTerminalConnectionStatus`), takže rovnaký zákaz sa môže objaviť ako `deactivated` alebo `expired` v závislosti od toho, ktorá cesta spracovala odpoveď. (Starší komentár kódu hovorí, že „keď telo 401 obsahuje tieto reťazce“ —, čo podhodnocuje aktuálne správanie.)
- Pripojenie `banned` je vylúčené z výberu všade, kde sú filtrované terminálové stavy (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Rozsah —, ktorí poskytovatelia sú kontrolovaní

**Všetci poskytovatelia.** Kontrola prebieha vo všeobecnom kanáli na spracovanie chýb, že každá neúspešná požiadavka proti prúdu prechádza cez —.** nie** gate to OAuth/subscription scrapers. Výsledný koncový stav je per** spojenie** , nie na poskytovateľa.

To znamená, že vstavané _strings_ sú orientované na poskytovateľov subscription/OAuth so skutočným rizikom zákazu (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). Poskytovateľ kľúča API spustí detektor iba vtedy, ak jeho chybové telo doslova obsahuje jeden z podreťazcov.

`autoDisableBannedScope` (`all` | `subscription`, predvolené `all`) riadi, či zhoda prevráti aj `isActive=false`. `subscription` znamená miesta v štýle prihlásenia (platené predplatné a bezplatné účty vrátane relácií webových súborov cookie). Stále zaznamenáva `testStatus=banned` pre predplatené kľúče API, ale ponecháva ich v smerovacej oblasti. Odolný dizajn je nahradený podľa jednotlivých poskytovateľov a účtov; globálny enum je prvým rezom.

Pri vypnutom `autoDisableBannedAccounts` (predvolené nastavenie) alebo mimo rozsahu si odmietnutý účet ponecháva `isActive=true`. Stále nezaznamenáva žiadnu návštevnosť, pretože samotný stav `banned` ho vylučuje z výberu a pravidelný test poverenia ho preskočí: úspešný test poverení nepreukáže, že nadradený podnik zrušil odmietnutie. Úlohy na pozadí, ktoré samy o sebe volajú upstream (synchronizácia modelu, kontrola stavu modelu, pingy a prebudenia kvóty, resetovanie kreditov, denné prihlásenie) tiež preskočia účet `banned`. Obnovenie tokenu, neúspešný test pripojenia alebo nový cooldown nenahradia stav `banned` účtu, ktorý zostal zapnutý.

## Vlastné zakázané kľúčové slová

Pridajte alebo odstráňte kľúčové slová v** Nastavenia → Odolnosť → Zakázané kľúčové slová** (pretrváva ako globálne nastavenie `customBannedSignals` cez `PATCH /api/settings`). sú** pridané do** vstavaný zoznam — nikdy nenahrádza — a pri ukladaní (a pri štarte) ho znova načítava cez `setCustomBannedSignals()`. Každé kľúčové slovo je obmedzené na 200 znakov; neexistuje žiadne obmedzenie dĺžky poľa.

**⚠ Falošne pozitívne riziko — vyberte konkrétne frázy.** Detekcia je hrubá zhoda podreťazca na celom tele odpovede a zhoda je** trvalé** (1-ročné ochladenie, manuálne obnovenie). Široké kľúčové slovo môže zakázať dokonale zdravé spojenie:

- **zlé:** `quota`, `limit`, `error`, `denied` — sa objavujú v mnohých prechodných chybách.
- **dobre:** úplné zákazové vety, napr. `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Uprednostnite najdlhšiu jednoznačnú frázu, ktorú poskytovateľ vráti pri skutočnom zákaze. Ak máte pochybnosti, sledujte najprv `lastError` spojenia a potom pridajte presné znenie.

## Obnovenie označeného pripojenia

Stavy terminálu `banned` / `deactivated`** nikdy automatické obnovenie** (sú vylúčení z proaktívneho obnovenia — iba `unavailable` cooldowny sa obnovia samé). Operátor ich musí explicitne vymazať:

1. **Znovu otestujte pripojenie** — prístrojovú dosku** Test** akcia (`POST /api/providers/{id}/test`); úspešná sonda resetuje `testStatus` na `active` a vymaže chybové polia.
2. **Znova overte/upravte poverenia** — pre poskytovateľov OAuth, prihláste sa znova; pre poskytovateľov kľúčov API uložte nový kľúč. create/import trasy poskytovateľa sú nastavené `isActive = true`. Samotné obnovenie tokenu nevymaže účet, ktorý zostal zapnutý.
3. **Znovu povoľte pripojenie** — ak automaticky deaktivujete nastavenie `isActive = false` (rozsah `all` alebo `subscription` pre pripojenie OAuth/cookie/session ), po oprave účtu ho znova zapnite. Ak účet zostal zapnutý, vypnite ho a znova zapnite. V každom prípade môže nasledujúci pravidelný test poverení vymazať stav, s výnimkou účtov Kimi Coding, ktorých odmietnutia nevymaže žiadny test pripojenia.

Neexistuje žiadne samostatné tlačidlo „vymazať príznak zákazu“ — obnova je re-test, re-auth, alebo re-povoliť, čo zodpovedá všeobecnému pravidlu terminálového stavu v [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Izolácia kontrol (test všetkých modelov)

**Zlyhanie pochádzajúce z kontroly** (test všetkých modelov / kontroly stavu
vykonané v rámci `runAsProbe`) nikdy neodstráni pripojenie z poolu (#9817): je
**zaznamenané na zabezpečenie viditeľnosti** (`last_error`, `last_error_type`,
`error_code`, `last_error_at`), ale preskočí **každú** zmenu smerovania — lehoty
ochladenia, koncový stav (`banned` / `deactivated` / `credits_exhausted`),
uzamknutia jednotlivých modelov, istič poskytovateľa, 5-minútovú vyrovnávaciu
pamäť kvóty, obnovenie tokenu OAuth aj automatické zakázanie. Deaktiváciu spôsobí
iba zlyhanie na ceste skutočnej požiadavky. Zaznamenaná chyba zviditeľní označený
účet na ovládacom paneli, pričom naďalej obsluhuje prevádzku.

Jediným rozhodovacím bodom je `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), ktorý používa **každé** miesto schopné
zmeniť stav smerovania na základe zlyhania pochádzajúceho z kontroly:

- `markAccountUnavailable` (`auth.ts`) — iba zaznamenanie (neskrátený text
  `lastError`, `lastErrorType`, `errorCode`, `lastErrorAt`; zámerne **bez**
  `backoffLevel`, ktorý by spustil automatický úbytok pri výbere a záznam
  vymazal)
- `maybeAutoDisableBannedAccount` — žiadne automatické zakázanie
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (iba
  zaznamenanie, bez koncového stavu `credits_exhausted`), GEO_BLOCKED (bez
  vylúčenia na 24 hodín), MODEL_NOT_FOUND (bez `lockModel`), prepnutie účtu pri
  zlyhaní codex 429 (bez `markCodexScopeRateLimited`, bez uloženia
  `rate_limited_until`, bez vymazania afinity relácie), `persistCodexQuotaState`
  (bez zápisu stavu kvóty a bez zneplatnenia vyrovnávacej pamäte),
  `recordKeyHealthStatus` (rotátor stavu kľúčov zostáva nedotknutý)
- Obnovenie OAuth — proaktívne obnovenie v základnej triede executora
  (`base.ts` `execute()`, bez spotrebovania rotácie obnovovacieho tokenu) aj
  reaktívna cesta 401/403 v `chatCore` (bez deaktivácie `expired`)
- `chat.ts` — istič poskytovateľa ani 5-minútová vyrovnávacia pamäť kvóty
  (`markAccountExhaustedFrom429`) sa nikdy nezhoršia

Zaznamenaná chyba zviditeľní označený účet na ovládacom paneli, pričom naďalej
obsluhuje prevádzku. Poznámka: záznam kontroly ukladá **neskrátený** text chyby,
na rozdiel od skrátenia `slice(0,100)` na ceste skutočnej požiadavky.

Operátori, ktorí používajú test všetkých modelov ako nástroj údržby, môžu obnoviť
pôvodné správanie (kontrola sa počíta ako skutočné generovanie) jedným z týchto
spôsobov:

- nastavením `probeCanDisable` (`POST /api/settings` s
  `{"probeCanDisable": true}` alebo priamou úpravou databázovej položky
  `key_value`), alebo
- príznakom funkcie **`PROBE_CAN_DISABLE=true`** (prepísanie cez prostredie alebo
  databázu; má prednosť pred nastavením).

Bezpečné zlyhanie: ak načítanie príznaku alebo nastavení vyvolá výnimku, izolácia
zostane ZAPNUTÁ.

## Zdrojové súbory

| Oblasť                                     | Súbor                                                                                                         |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| Tabuľky signálov + zhoda                   | `open-sse/services/accountFallback.ts`                                                                        |
| Ukončenie / perzistencia                   | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Rozsah automatického deaktivovania         | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Klasifikácia priamo v kóde                 | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Vylúčenie obnovy koncového stavu           | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Načítanie vlastných kľúčových slov za behu | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Používateľské rozhranie nastavení          | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
