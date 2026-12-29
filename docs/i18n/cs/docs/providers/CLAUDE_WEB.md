# Providers — Claude Web (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` odesílá požadavky na chat ve formátu OpenAI prostřednictvím ověřené relace prohlížeče `claude.ai`. Exekutor normalizuje dodaný soubor cookie, vyřeší jednu ověřenou organizaci, připraví stav konverzace, vybere přímý přenos nebo přenos pomocí prohlížeče a přísně přeloží odezvu SSE upstream. Orchestrace je ve `open-sse/executors/claude-web.ts:320`.

> **Jste u poskytovatelů webových souborů cookie noví?**
>
> Číst**`docs/getting-started/WEB-COOKIE-GUIDE.md`** pro obecný proces nastavení, pokyny pro ověřování, omezení a řešení problémů, než budete postupovat podle tohoto průvodce specifického pro poskytovatele.

### Katalog modelů

Registr poskytovatelů odhaluje přesně tyto čtyři statické modely IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Model ID                 | Zobrazovaný název       |
| ------------------------ | ----------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (web) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (web)  |
| `claude-sonnet-5`        | Claude Sonnet 5 (web)   |
| `claude-3-opus-20240229` | Claude Opus 3 (web)     |

Jakýkoli jiný model ID je odmítnut s 400, než je cokoli odesláno do `claude.ai`.

> **Vyřazený model:** `claude-sonnet-4-6` již nenabízí bezplatný výběr claude.ai (byl uveden jako odcházející v zachycení 2026-12-07 a odstraněn do 2026-12-15), takže není v registru. Požadavky připojené k `cw/claude-sonnet-4-6` nyní vracejí 400; místo toho použijte uvedený model (`claude-haiku-5-5` je výchozí).

Dynamické zjišťování modelu není pro tohoto poskytovatele implementováno. Výše uvedený seznam je katalog běhového prostředí.

> [!WARNING]
> **Claude Web je způsob, jak mohou uživatelé claude.ai zdarma dosáhnout Claude, nikoli způsob pro placené uživatele.** Placený účet, který jej používá, bude velmi pravděpodobně trvale zablokován z důvodu porušení podmínek služby. Z tohoto důvodu seznam modelů tohoto poskytovatele obsahuje pouze modely, které může bezplatný účet používat, plus Opus 3, který Claude Code nenabízí.** Placeným uživatelům důrazně doporučujeme, aby místo toho používali kód Claude nebo Anthropic API** , pokud nepotřebují Opus 3.

### Pověření a organizační řešení

Zadejte buď úplné záhlaví souboru cookie `claude.ai`, nebo holou hodnotu relace. Holé hodnoty jsou normalizovány na `sessionKey`; ostatní soubory cookie jsou zachovány, pokud jsou dodány. Exekutor přijímá cookie prostřednictvím `cookie` nebo `apiKey` a čte volitelné hodnoty `deviceId` a `orgId` z dat připojení (`open-sse/executors/claude-web.ts:72`).

Pokud `orgId` chybí, exekutor zavolá `GET https://claude.ai/api/organizations` a použije první organizaci vrácenou ověřenou webovou relací Claude (`open-sse/executors/claude-web.ts:141`). Selhání uzavření, když není vrácena žádná platná organizace, hlásí odmítnutou autorizaci relace jako 401 a rozlišuje výzvu Cloudflare od selhání autentizace.

### Konverzační operace

Volitelný objekt `claude_web` nejvyšší úrovně je přísný. Neznámá pole jsou odmítnuta. Jeho přijímaná pole jsou definována v `open-sse/executors/claude-web/session.ts:50`:

| Pole                  | Význam                                                                     |
| --------------------- | -------------------------------------------------------------------------- |
| `operation`           | `completion` ve výchozím nastavení; použijte `retry` pro opakování otočení |
| `conversation_id`     | Explicitní UUID pro existující konverzaci                                  |
| `parent_message_uuid` | Explicitní UUID pro zprávu rodičovského asistenta                          |
| `timezone`            | Platný název časového pásma IANA                                           |
| `locale`              | Strukturálně platné národní prostředí                                      |
| `tool_states`         | Volitelné pole stavu nástroje účtu, omezené na 128 záznamů                 |

Připravené požadavky používají jeden ze dvou upstream koncových bodů (`open-sse/executors/claude-web.ts:203`):

- Nová nebo následná odbočka zasílá `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Opakovat příspěvky do `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Nový tah zahrnuje `create_conversation_params`. Sledování uložené v mezipaměti nebo explicitně propojené sledování zahrnuje `parent_message_uuid` a vynechává `create_conversation_params`. Opakování vyžaduje konverzaci i stav rodičovské zprávy a neodesílá žádnou výzvu (`open-sse/executors/claude-web/session.ts:254`). Nové konverzace otevírají ověřené UI na `/new`; v mezipaměti nebo explicitně propojené následné akce otevírají přesnou stránku konverzace (`open-sse/executors/claude-web/session.ts:324`).

Stav konverzace je mezipaměť v paměti klíčovaná rozsahem účtu SHA-256 a kanonickým přepisem volajícího. Platnost záznamů vyprší po 30 minutách a mezipaměť je omezena na 5 000 záznamů (`open-sse/executors/claude-web/session.ts:12`). Stav je potvrzen až poté, co přísný analyzátor proudu dodrží `message_stop`; proces se restartuje, zahoďte jej. Při chybě mezipaměti je požadavek na více zpráv serializován do jedné výzvy k obnovení namísto tichého zahazování dřívějších zpráv.

Národní prostředí a časové pásmo používají tuto prioritu: požadavek na hodnotu `claude_web`, hodnotu připojení, hodnotu za běhu, poté `en-US` pro národní prostředí nebo `UTC` pro časové pásmo (`open-sse/executors/claude-web/session.ts:218`).

### Nástroje a požadavky na užitečné zatížení

Přímé požadavky transformují pouze strukturálně platné nástroje funkce OpenAI dodané volajícím. Neexistuje žádný vytvořený statický výchozí seznam nástrojů (`open-sse/executors/claude-web/payload.ts:102`).

Požadavky prohlížeče místo toho zachycují ověřený požadavek UI a uchovávají jeho nástroje účtu, stavy nástrojů a personalizované styly. Připravená konverzace, model, zdůvodnění, výzva a pole UUID zprávy stále přepisují zachycený požadavek (`open-sse/executors/claude-web/browserTransport.ts:175`). Šablony prohlížeče jsou vymezeny hashem účtu, organizace, souboru cookie, národního prostředí a časového pásma a jejich platnost vyprší po 30 minutách (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Když přímý požadavek nemá žádné nástroje pro volajícího, může znovu použít tuto šablonu s rozsahem; explicitní nástroje volajícího mají přednost (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Výběr dopravy

Výchozí cesta je `sendClaudeWebDirect()`, která volá `tlsFetchClaude()` s nakonfigurovaným profilem Chrome 146 a dodaným souborem cookie (`open-sse/services/claudeTlsClient.ts:23`). Nespouští řešič ani nevyrábí náhradní cookie.

Nastavte `WEB_COOKIE_USE_BROWSER` na `1`, `true` nebo `on`, aby se adaptér prohlížeče s rozsahem účtu stal primárním přenosem. Nastavte `OMNIROUTE_BROWSER_POOL` na jednu ze stejných hodnot, aby se rozpoznaná výzva Cloudflare 403 vrátila z přímého přenosu do adaptéru prohlížeče (`open-sse/executors/claude-web.ts:195`). Jiná selhání HTTP tento nouzový režim nespustí.

Adaptér prohlížeče uchovává soubory cookie ve stejném sdruženém kontextu Playwright, používá hashovaný klíč s rozsahem popsaný výše a odesílá dokončení z tohoto kontextu (`open-sse/executors/claude-web/browserTransport.ts:444`). Nikdy neexportuje soubor cookie vyřešený prohlížečem do přímého klienta TLS. Opakované pokusy prohlížeče vyžadují šablonu UI bez vypršení platnosti vázanou na stejný skutečný kontext Playwright (`open-sse/executors/claude-web/browserTransport.ts:467`). Čtení odezvy prohlížeče se na ověřené stránce spouští přírůstkově, zrušení požadavku na uznání a zrušení nadřazeného těla, jakmile překročí 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

Exekutor vrátí redigovanou auditní projekci do sdíleného záznamníku požadavků: organizace, konverzace a zpráva UUIDs, text výzvy, definice nástrojů, soubory cookie a identifikátory zařízení jsou vyloučeny (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Výjimky transportu také vrátí obecnou chybu připojení, nikoli vyvolanou zprávu.

### chování SSE

`createClaudeWebResponse()` zpracovává rámování LF nebo CRLF a víceřádková pole `data:`. Mapuje delty textu na `content`, delty myšlení na `reasoning_content` a známé události metadat na rozšíření odezvy `claude_web`. Každá událost metadat se promítá prostřednictvím vlastního seznamu povolených polí (`open-sse/executors/claude-web/stream.ts:37`). Metadata konverzace, rodičovské zprávy, zprávy asistenta a operace jsou také vráceny v záhlaví `X-OmniRoute-Claude-Web-*` (`open-sse/executors/claude-web/stream.ts:364`).

Uzavření analyzátoru se nezdaří kvůli chybně naformátovanému JSON, upstream `error` událostem, neznámým typům událostí, neplatnému řazení, neshodám bloků obsahu nebo EOF před `message_stop`. Výstup streamování vydává jeden dokončovací blok a jeden `[DONE]`; výstup s vyrovnávací pamětí používá stejný analyzátor. Analyzátor okamžitě zachází se `message_stop` jako s terminálem, ruší koncová upstream data a šíří downstream zrušení do upstream čtečky (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Neukončené řádky SSE a akumulované události jsou omezeny na 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Soubory

| Soubor                                                   | Účel                                      |
| -------------------------------------------------------- | ----------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Registr modelu statického poskytovatele   |
| `open-sse/executors/claude-web.ts`                       | Orchestrování exekutorů                   |
| `open-sse/executors/claude-web/payload.ts`               | Užitečné zatížení a transformace nástroje |
| `open-sse/executors/claude-web/session.ts`               | Vyrovnávací paměť stavu otočení a přepisu |
| `open-sse/executors/claude-web/transport.ts`             | Přímý transportní adaptér                 |
| `open-sse/executors/claude-web/browserTransport.ts`      | Adaptér prohlížeče v rozsahu účtu         |
| `open-sse/executors/claude-web/stream.ts`                | Přísný překlad SSE                        |
| `open-sse/services/claudeTlsClient.ts`                   | Nativní doprava TLS                       |
| `open-sse/services/browserPool.ts`                       | Sdružené kontexty Playwright              |

### Testování

Spusťte deterministickou webovou sadu Claude bez skutečných přihlašovacích údajů:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Případy závislé na autorovi v `tests/unit/claude-web-auto-refresh.test.ts` jsou explicitně přeskočeny. Toto úložiště aktuálně nedefinuje pověřený skript živého testování webu Claude, takže tyto přeskočené případy nejsou odolné proti běhu.

### Nastavení

1. Spusťte OmniRoute pomocí `npm run dev` nebo zabudované instalace.
2. Otevřít řídicí panel → Poskytovatelé → Přidat poskytovatele.
3. Vyberte kategorii Web Cookie a Claude Web.
4. Vložte úplné záhlaví cookie zkopírované z ověřeného požadavku `claude.ai`.
