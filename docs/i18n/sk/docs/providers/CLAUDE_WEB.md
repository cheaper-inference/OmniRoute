# Providers — Claude Web (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` odosiela žiadosti o rozhovor vo formáte OpenAI prostredníctvom overenej relácie prehliadača `claude.ai`. Vykonávateľ normalizuje dodaný súbor cookie, vyrieši jednu overenú organizáciu, pripraví stav konverzácie, vyberie priamy prenos alebo prenos cez prehliadač a striktne preloží odozvu SSE upstream. Orchestrácia je v `open-sse/executors/claude-web.ts:320`.

> **Ste novým poskytovateľom webových súborov cookie?**
>
> Prečítajte si**`docs/getting-started/WEB-COOKIE-GUIDE.md`** pre všeobecný proces nastavenia, pokyny na overenie, obmedzenia a riešenie problémov predtým, ako budete postupovať podľa tohto sprievodcu špecifického pre poskytovateľa.

### Katalóg modelov

Register poskytovateľa odhaľuje presne tieto štyri statické modely IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Model ID                 | Zobrazovaný názov       |
| ------------------------ | ----------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (web) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (web)  |
| `claude-sonnet-5`        | Claude Sonnet 5 (web)   |
| `claude-3-opus-20240229` | Claude Opus 3 (web)     |

Akýkoľvek iný model ID je odmietnutý s 400 predtým, ako sa čokoľvek odošle do `claude.ai`.

> **Vyradený model:** `claude-sonnet-4-6` už nie je ponúkaný bezplatným výberom claude.ai (bol uvedený ako odchádzajúci pri zachytení 2026-12-07 a odstránený do 2026-12-15), takže nie je v registri. Požiadavky pripnuté na `cw/claude-sonnet-4-6` teraz vracajú 400; namiesto toho použite uvedený model (`claude-haiku-5-5` je predvolená hodnota).

Pre tohto poskytovateľa nie je implementované zisťovanie dynamického modelu. Vyššie uvedený zoznam je katalóg runtime.

> [!WARNING]
> **Claude Web je spôsob, ako môžu používatelia claude.ai zadarmo dosiahnuť Claude, nie spôsob pre platených používateľov.** Platený účet, ktorý ho používa, bude veľmi pravdepodobne natrvalo zakázaný z dôvodu porušenia zmluvných podmienok. Z tohto dôvodu zoznam modelov tohto poskytovateľa obsahuje iba modely, ktoré môže používať bezplatný účet, plus Opus 3, ktorý kód Claude neponúka.** Plateným používateľom sa veľmi dôrazne odporúča použiť namiesto toho kód Claude alebo Anthropic API** , pokiaľ nepotrebujú Opus 3.

### Poverovacie listiny a uznesenie organizácie

Zadajte buď úplnú hlavičku súboru cookie `claude.ai`, alebo holú hodnotu relácie. Holé hodnoty sú normalizované na `sessionKey`; ostatné cookies sú zachované, ak sú dodané. Exekútor prijme súbor cookie prostredníctvom `cookie` alebo `apiKey` a načíta voliteľné hodnoty `deviceId` a `orgId` z údajov pripojenia (`open-sse/executors/claude-web.ts:72`).

Ak `orgId` chýba, spúšťač zavolá `GET https://claude.ai/api/organizations` a použije prvú organizáciu vrátenú overenou webovou reláciou Claude (`open-sse/executors/claude-web.ts:141`). Zlyhá, keď sa nevráti žiadna platná organizácia, hlási odmietnutú autorizáciu relácie ako 401 a rozlišuje výzvu Cloudflare od zlyhania autentifikácie.

### Konverzačné operácie

Voliteľný objekt `claude_web` najvyššej úrovne je prísny. Neznáme polia sú odmietnuté. Jeho akceptované polia sú definované v `open-sse/executors/claude-web/session.ts:50`:

| Pole                  | Význam                                                        |
| --------------------- | ------------------------------------------------------------- |
| `operation`           | `completion` štandardne; použite `retry` na opätovné otočenie |
| `conversation_id`     | Explicitné UUID pre existujúcu konverzáciu                    |
| `parent_message_uuid` | Explicitné UUID pre správu rodičovského asistenta             |
| `timezone`            | Platný názov časového pásma IANA                              |
| `locale`              | Štrukturálne platné miestne nastavenie                        |
| `tool_states`         | Voliteľné pole stavu nástroja účtu, obmedzené na 128 záznamov |

Pripravené požiadavky používajú jeden z dvoch upstream koncových bodov (`open-sse/executors/claude-web.ts:203`):

- Nová alebo nadväzujúca odbočka vedie k `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Opakovať príspevky do `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Nový ťah zahŕňa `create_conversation_params`. Sledovanie uložené vo vyrovnávacej pamäti alebo explicitne prepojené sledovanie zahŕňa `parent_message_uuid` a vynecháva `create_conversation_params`. Opätovný pokus vyžaduje konverzáciu aj stav rodičovskej správy a neodošle žiadnu výzvu (`open-sse/executors/claude-web/session.ts:254`). Nové konverzácie otvoria overené UI na `/new`; vo vyrovnávacej pamäti alebo explicitne prepojené následné kroky otvoria presnú stránku konverzácie (`open-sse/executors/claude-web/session.ts:324`).

Stav konverzácie je vyrovnávacia pamäť v pamäti kľúčovaná rozsahom účtu SHA-256 a kanonickým prepisom volajúceho. Platnosť záznamov vyprší po 30 minútach a vyrovnávacia pamäť je obmedzená na 5 000 záznamov (`open-sse/executors/claude-web/session.ts:12`). Stav je potvrdený až potom, čo striktný analyzátor prúdu spozoruje `message_stop`; proces sa reštartuje, zahoďte ho. Pri zmeškaní vyrovnávacej pamäte sa požiadavka na viacero správ serializuje do jednej výzvy na obnovenie namiesto tichého vypustenia predchádzajúcich správ.

Miestne nastavenie a časové pásmo používajú túto prioritu: žiadosť o hodnotu `claude_web`, hodnotu pripojenia, hodnotu doby spustenia, potom `en-US` pre miestne nastavenie alebo `UTC` pre časové pásmo (`open-sse/executors/claude-web/session.ts:218`).

### Nástroje a požiadavky na užitočné zaťaženie

Priame požiadavky transformujú iba štrukturálne platné nástroje funkcie OpenAI dodané volajúcim. Neexistuje žiadny vytvorený statický predvolený zoznam nástrojov (`open-sse/executors/claude-web/payload.ts:102`).

Žiadosti prehliadača namiesto toho zachytávajú overenú požiadavku UI a uchovávajú si nástroje účtu, stavy nástrojov a prispôsobené štýly. Pripravená konverzácia, model, zdôvodnenie, výzva a polia UUID správy stále prepisujú zachytenú požiadavku (`open-sse/executors/claude-web/browserTransport.ts:175`). Šablóny prehliadača sú ohraničené hodnotou hash účtu, organizácie, súboru cookie, miestneho nastavenia a časového pásma a ich platnosť vyprší po 30 minútach (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Keď priama požiadavka nemá žiadne nástroje volajúceho, môže znova použiť túto šablónu s rozsahom; explicitné nástroje volajúceho majú prednosť (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Výber dopravy

Predvolená cesta je `sendClaudeWebDirect()`, ktorá volá `tlsFetchClaude()` s nakonfigurovaným profilom Chrome 146 a dodaným súborom cookie (`open-sse/services/claudeTlsClient.ts:23`). Nespúšťa riešiteľ ani nevyrába náhradný súbor cookie.

Nastavte `WEB_COOKIE_USE_BROWSER` na `1`, `true` alebo `on`, aby sa adaptér prehliadača s rozsahom účtu stal primárnym prenosom. Nastavte `OMNIROUTE_BROWSER_POOL` na jednu z rovnakých hodnôt, aby sa rozpoznaná výzva Cloudflare 403 vrátila späť z priameho prenosu do adaptéra prehliadača (`open-sse/executors/claude-web.ts:195`). Iné zlyhania HTTP nespúšťajú túto núdzovú situáciu.

Adaptér prehliadača uchováva súbory cookie v rovnakom združenom kontexte Playwright, používa hašovaný kľúč s rozsahom opísaný vyššie a odošle dokončenie z tohto kontextu (`open-sse/executors/claude-web/browserTransport.ts:444`). Nikdy neexportuje súbor cookie vyriešený prehliadačom do priameho klienta TLS. Opakované pokusy prehliadača vyžadujú šablónu UI bez expirácie viazanú na rovnaký skutočný kontext Playwright (`open-sse/executors/claude-web/browserTransport.ts:467`). Čítania odozvy prehliadača sa na overenej stránke spúšťajú prírastkovo, zrušujú zrušenie požiadavky a zrušujú upstream telo, akonáhle presiahne 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

Vykonávateľ vráti zredigovanú projekciu auditu do zdieľaného záznamníka požiadaviek: organizácia, konverzácia a správa UUIDs, text výzvy, definície nástrojov, cookies a identifikátory zariadení sú vylúčené (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Výnimky transportu tiež vracajú všeobecnú chybu pripojenia, nie vyvolanú správu.

### správanie SSE

`createClaudeWebResponse()` spracováva rámovanie LF alebo CRLF a viacriadkové polia `data:`. Mapuje delty textu na `content`, delty myslenia na `reasoning_content` a známe udalosti metadát na rozšírenie odpovede `claude_web`. Každá udalosť metadát sa premieta prostredníctvom vlastného zoznamu povolených polí (`open-sse/executors/claude-web/stream.ts:37`). Metadáta konverzácie, rodičovskej správy, správy asistenta a operácie sa tiež vrátia v hlavičkách `X-OmniRoute-Claude-Web-*` (`open-sse/executors/claude-web/stream.ts:364`).

Syntaktický analyzátor zlyhá pri zatvorení JSON, upstream `error` udalostí, neznámych typov udalostí, neplatného poradia, nesúladu bloku obsahu alebo EOF pred `message_stop`. Streamingový výstup vydáva jeden finish chunk a jeden `[DONE]`; výstup s vyrovnávacou pamäťou používa rovnaký syntaktický analyzátor. Syntaktický analyzátor okamžite považuje `message_stop` za terminál, ruší koncové upstream dáta a šíri zrušenie smerom k upstream čítačke (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Neukončené línie SSE a akumulované udalosti sú obmedzené na 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Súbory

| Súbor                                                    | Účel                                        |
| -------------------------------------------------------- | ------------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Register modelu statického poskytovateľa    |
| `open-sse/executors/claude-web.ts`                       | Orchester exekútora                         |
| `open-sse/executors/claude-web/payload.ts`               | Užitočné zaťaženie a transformácia nástroja |
| `open-sse/executors/claude-web/session.ts`               | Vyrovnávacia pamäť stavu otočenia a prepisu |
| `open-sse/executors/claude-web/transport.ts`             | Priamy transportný adaptér                  |
| `open-sse/executors/claude-web/browserTransport.ts`      | Adaptér prehliadača v rozsahu účtu          |
| `open-sse/executors/claude-web/stream.ts`                | Prísny preklad SSE                          |
| `open-sse/services/claudeTlsClient.ts`                   | Natívna doprava TLS                         |
| `open-sse/services/browserPool.ts`                       | Združené kontexty Playwright                |

### Testovanie

Spustite deterministický webový balík Claude bez skutočných poverení:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Prípady závislé od autora v `tests/unit/claude-web-auto-refresh.test.ts` sú výslovne preskočené. Toto úložisko v súčasnosti nedefinuje poverený skript živého testovania webu Claude, takže tieto preskočené prípady nie sú odolné voči behu.

### Nastavenie

1. Spustite OmniRoute pomocou `npm run dev` alebo vstavanej inštalácie.
2. Open Dashboard → Providers → Add Provider.
3. Vyberte kategóriu Web Cookie a Claude Web.
4. Prilepte úplnú hlavičku súboru cookie skopírovanú z overenej požiadavky `claude.ai`.
