# Providers — Claude Web (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` skickar chattförfrågningar i OpenAI-format genom en autentiserad `claude.ai` webbläsarsession. Exekutorn normaliserar den tillhandahållna cookien, löser en autentiserad organisation, förbereder konversationsstatus, väljer en direkt- eller webbläsartransport och översätter strikt uppströms SSE svaret. Orkestreringen är i `open-sse/executors/claude-web.ts:320`.

> **Ny hos leverantörer av webbkakor?**
>
> Läsa**`docs/getting-started/WEB-COOKIE-GUIDE.md`** för den allmänna installationsprocessen, autentiseringsvägledning, begränsningar och felsökning innan du följer denna leverantörsspecifika guide.

### Modellkatalog

Leverantörsregistret avslöjar exakt dessa fyra statiska modeller IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Modell ID                | Visningsnamn             |
| ------------------------ | ------------------------ |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (webb) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (webb)  |
| `claude-sonnet-5`        | Claude Sonnet 5 (webb)   |
| `claude-3-opus-20240229` | Claude Opus 3 (webb)     |

Alla andra modeller ID vägras med en 400 innan något skickas till `claude.ai`.

> **Pensionerad modell:** `claude-sonnet-4-6` erbjuds inte längre av den fria claude.ai-väljaren (den var listad som att gå i pension i 2026-12-07 och togs bort senast 2026-12-15), så den finns inte i registret. Förfrågningar som är fästa till `cw/claude-sonnet-4-6` returnerar nu en 400; använd en listad modell istället (`claude-haiku-5-5` är standard).

Dynamisk modellupptäckt är inte implementerat för den här leverantören. Listan ovan är runtime-katalogen.

> [!WARNING]
> **Claude Web är ett sätt för gratis claude.ai-användare att nå Claude, inte ett sätt för betalda användare.** Ett betalkonto som använder det kommer med stor sannolikhet att bli permanent förbjudet för att ha brutit mot användarvillkoren. Av den anledningen innehåller denna leverantörs modelllista endast de modeller som ett gratiskonto kan använda, plus Opus 3, som Claude Code inte erbjuder.** Betalda användare rekommenderas starkt att använda Claude -koden eller Anthropic API istället** , om de inte behöver Opus 3.

### Meriter och organisationsupplösning

Ange antingen hela `claude.ai` Cookie-huvudet eller ett obegränsat sessionsvärde. Blotta värden är normaliserade till `sessionKey`; andra cookies bevaras om de tillhandahålls. Exekutorn accepterar cookien genom `cookie` eller `apiKey` och läser valfria `deviceId` och `orgId` -värden från anslutningsdata (`open-sse/executors/claude-web.ts:72`).

Om `orgId` saknas anropar exekutorn `GET https://claude.ai/api/organizations` och använder den första organisationen som returneras av den autentiserade Claude webbsessionen (`open-sse/executors/claude-web.ts:141`). Den stängs inte när ingen giltig organisation returneras, rapporterar avvisad sessionsauktorisering som 401 och skiljer en Cloudflare utmaning från ett autentiseringsfel.

### Konversationsoperationer

Det valfria `claude_web` objektet på toppnivå är strikt. Okända fält avvisas. Dess accepterade fält är definierade i `open-sse/executors/claude-web/session.ts:50`:

| Fält                  | Menande                                                         |
| --------------------- | --------------------------------------------------------------- |
| `operation`           | `completion` som standard; använd `retry` för ett nytt försök   |
| `conversation_id`     | Explicit UUID för en befintlig konversation                     |
| `parent_message_uuid` | Explicit UUID för meddelandet från föräldraassistenten          |
| `timezone`            | Giltigt IANA -tidszonnamn                                       |
| `locale`              | Strukturellt giltigt språk                                      |
| `tool_states`         | Valfri konto verktyg-tillstånd array, begränsad till 128 poster |

Förberedda förfrågningar använder en av två uppströmsslutpunkter (`open-sse/executors/claude-web.ts:203`):

- En ny eller uppföljande sväng skickar in till `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- A igen gör ett inlägg på `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

En ny tur inkluderar `create_conversation_params`. En cachad eller explicit länkad uppföljning inkluderar `parent_message_uuid` och utelämnar `create_conversation_params`. Försök igen kräver både konversation och föräldrameddelandestatus och skickar ingen prompt (`open-sse/executors/claude-web/session.ts:254`). Nya konversationer öppnar den autentiserade UI vid `/new`; cachade eller explicit länkade uppföljningar öppnar den exakta konversationssidan (`open-sse/executors/claude-web/session.ts:324`).

Konversationstillstånd är en cache i minnet som knappas in av ett SHA-256 kontoomfång och den kanoniska uppringarens transkription. Poster upphör efter 30 minuter och cachen är begränsad till 5 000 poster (`open-sse/executors/claude-web/session.ts:12`). Tillstånd begås först efter att den strikta strömtolkaren observerar `message_stop`; processen startar om kassera den. Vid en cachemiss serialiseras en begäran om flera meddelanden till en återställningsprompt istället för att tyst släppa tidigare meddelanden.

Språk och tidszon använder denna prioritet: begär `claude_web` värde, anslutningsvärde, körtidsvärde, sedan `en-US` för lokal eller `UTC` för tidszon (`open-sse/executors/claude-web/session.ts:218`).

### Verktyg och begära nyttolaster

Direkta förfrågningar transformerar endast strukturellt giltiga OpenAI -funktionsverktyg som tillhandahålls av den som ringer. Det finns ingen tillverkad statisk standardverktygslista (`open-sse/executors/claude-web/payload.ts:102`).

Webbläsarförfrågningar fångar istället den autentiserade UI förfrågan och behåller dess kontoverktyg, verktygstillstånd och personliga stilar. Förberedda konversations-, modell-, resonemangs-, prompt- och meddelande UUID -fält åsidosätter fortfarande den hämtade begäran (`open-sse/executors/claude-web/browserTransport.ts:175`). Webbläsarmallar omfattas av en hash av konto, organisation, cookie, språk och tidszon och löper ut efter 30 minuter (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). När en direkt förfrågan inte har några anropsverktyg kan den återanvända den omfångade mallen; explicita anropsverktyg har företräde (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Transportval

Standardsökvägen är `sendClaudeWebDirect()`, som anropar `tlsFetchClaude()` med den konfigurerade Chrome 146-profilen och den medföljande cookien (`open-sse/services/claudeTlsClient.ts:23`). Den startar inte en lösare eller tillverkar en ersättningscookie.

Ställ in `WEB_COOKIE_USE_BROWSER` till `1`, `true` eller `on` för att göra den kontoomfattade webbläsaradaptern till den primära transporten. Ställ in `OMNIROUTE_BROWSER_POOL` till ett av samma värden för att tillåta en igenkänd Cloudflare 403-utmaning att falla tillbaka från direkt transport till webbläsaradaptern (`open-sse/executors/claude-web.ts:195`). Andra HTTP fel utlöser inte denna reserv.

Webbläsaradaptern håller cookies i samma poolade Playwright kontext, använder den hashade nyckeln som beskrivs ovan och skickar kompletteringen från det sammanhanget (`open-sse/executors/claude-web/browserTransport.ts:444`). Den exporterar aldrig en webbläsarlöst cookie till den direkta TLS klienten. Webbläsarförsök kräver en UI mall som inte har löpt ut och är bunden till samma faktiska Playwright kontext (`open-sse/executors/claude-web/browserTransport.ts:467`). Läsningar av webbläsarsvar körs stegvis på den autentiserade sidan, godkänner annullering av begäran och avbryter uppströmstexten så snart den överstiger 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

Exekutorn returnerar en redigerad granskningsprojektion till den delade begärandeloggaren: organisation, konversation och meddelande UUIDs, prompttext, verktygsdefinitioner, cookies och enhetsidentifierare exkluderas (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Transportundantag returnerar också ett generiskt anslutningsfel snarare än det skickade meddelandet.

### SSE beteende

`createClaudeWebResponse()` hanterar LF eller CRLF inramning och multiline `data:` fält. Den mappar textdeltas till `content`, tänker deltas till `reasoning_content`, och kända metadatahändelser till `claude_web` svarstillägget. Varje metadatahändelse projiceras genom sin egen fälttillståndslista (`open-sse/executors/claude-web/stream.ts:37`). Konversations-, föräldrameddelande-, assistentmeddelande- och operationsmetadata returneras också i `X-OmniRoute-Claude-Web-*` -rubriker (`open-sse/executors/claude-web/stream.ts:364`).

Parsern misslyckas stängd på felaktigt format JSON, uppströms `error` -händelser, okända händelsetyper, ogiltig ordning, innehållsblockfelmatchningar eller EOF före `message_stop`. Strömmande utdata avger en finish chunk och en `[DONE]`; buffrad utdata använder samma parser. Parsern behandlar `message_stop` som terminal omedelbart, avbryter efterföljande uppströmsdata och sprider nedströmsavbrytning till uppströmsläsaren (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Oavslutade SSE linjer och ackumulerade händelser är begränsade till 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Filer

| Fil                                                      | Ändamål                                |
| -------------------------------------------------------- | -------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Statiskt leverantörsmodellregister     |
| `open-sse/executors/claude-web.ts`                       | Exekutororkestrering                   |
| `open-sse/executors/claude-web/payload.ts`               | Nyttolast och verktygsomvandling       |
| `open-sse/executors/claude-web/session.ts`               | Vänd tillstånd och transkriptionscache |
| `open-sse/executors/claude-web/transport.ts`             | Direkt transportadapter                |
| `open-sse/executors/claude-web/browserTransport.ts`      | Webbläsaradapter med kontoomfattning   |
| `open-sse/executors/claude-web/stream.ts`                | Strikt SSE -översättning               |
| `open-sse/services/claudeTlsClient.ts`                   | Infödd TLS -transport                  |
| `open-sse/services/browserPool.ts`                       | Poolade Playwright sammanhang          |

### Testning

Kör den deterministiska Claude Web Suite utan riktiga referenser:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

De dramatikerberoende fallen i `tests/unit/claude-web-auto-refresh.test.ts` är uttryckligen överhoppade. Det här förrådet definierar för närvarande inte ett autentiseringsskript för Claude Web live-test, så dessa överhoppade fall är inte körtidssäkra.

### Inställning

1. Starta OmniRoute med `npm run dev` eller en inbyggd installation.
2. Öppna Dashboard → Providers → Lägg till leverantör.
3. Välj kategorin Web Cookie och Claude Web.
4. Klistra in hela Cookie-huvudet som kopierats från en autentiserad `claude.ai` förfrågan.
