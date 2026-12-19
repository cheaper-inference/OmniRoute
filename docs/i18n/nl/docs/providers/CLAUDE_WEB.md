# Providers — Claude Web (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` verzendt chatverzoeken in OpenAI-formaat via een geverifieerde `claude.ai` browsersessie. De uitvoerder normaliseert de geleverde cookie, lost één geauthenticeerde organisatie op, bereidt de gespreksstatus voor, selecteert een direct of browsertransport en vertaalt het upstream SSE antwoord strikt. De orkestratie is in `open-sse/executors/claude-web.ts:320`.

> **Nieuw bij webcookieproviders?**
>
> Lezen**`docs/getting-started/WEB-COOKIE-GUIDE.md`** voor het algemene installatieproces, verificatierichtlijnen, beperkingen en probleemoplossing voordat u deze providerspecifieke handleiding volgt.

### Modelcatalogus

Het providerregister toont precies deze vier statische modellen IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Model ID                 | Weergavenaam            |
| ------------------------ | ----------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (web) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (web)  |
| `claude-sonnet-5`        | Claude Sonnet 5 (web)   |
| `claude-3-opus-20240229` | Claude Opus 3 (web)     |

Elk ander model ID wordt geweigerd met een 400 voordat er iets naar `claude.ai` wordt gestuurd.

> **Gepensioneerd model:** `claude-sonnet-4-6` wordt niet langer aangeboden door de gratis claude.ai-kiezer (in de opname van 07-12-2026 werd deze met pensioen vermeld en op 15-12-2026 verwijderd), dus staat deze niet in het register. Verzoeken die zijn vastgemaakt aan `cw/claude-sonnet-4-6` retourneren nu een 400; gebruik in plaats daarvan een vermeld model (`claude-haiku-5-5` is de standaard).

Dynamische modeldetectie is niet geïmplementeerd voor deze provider. De bovenstaande lijst is de runtimecatalogus.

> [!WARNING]
> **Claude Web is een manier voor gratis claude.ai-gebruikers om Claude te bereiken, niet een manier voor betaalde gebruikers.** Een betaald account dat hiervan gebruik maakt, wordt zeer waarschijnlijk permanent verbannen vanwege het schenden van de Servicevoorwaarden. Om die reden bevat de modellenlijst van deze aanbieder alleen de modellen die een gratis account kan gebruiken, plus Opus 3, die Claude Code niet aanbiedt.** Betaalde gebruikers wordt sterk aangeraden om in plaats daarvan Claude Code of de Anthropic API te gebruiken** , tenzij ze Opus 3 nodig hebben.

### Referenties en organisatieresolutie

Geef de volledige `claude.ai` Cookie-header of een kale sessiewaarde op. Kale waarden worden genormaliseerd naar `sessionKey`; andere cookies blijven bewaard, indien aanwezig. De uitvoerder accepteert de cookie via `cookie` of `apiKey` en leest optionele `deviceId` en `orgId` -waarden uit de verbindingsgegevens (`open-sse/executors/claude-web.ts:72`).

Als `orgId` afwezig is, roept de uitvoerder `GET https://claude.ai/api/organizations` aan en gebruikt de eerste organisatie die wordt geretourneerd door de geverifieerde Claude websessie (`open-sse/executors/claude-web.ts:141`). Het mislukt gesloten wanneer er geen geldige organisatie wordt geretourneerd, rapporteert geweigerde sessieautorisatie als 401 en onderscheidt een Cloudflare -uitdaging van een authenticatiefout.

### Gespreksoperaties

Het optionele `claude_web` object op het hoogste niveau is strikt. Onbekende velden worden afgewezen. De geaccepteerde velden zijn gedefinieerd in `open-sse/executors/claude-web/session.ts:50`:

| Veld                  | Betekenis                                                       |
| --------------------- | --------------------------------------------------------------- |
| `operation`           | standaard `completion` ; gebruik `retry` voor een nieuwe poging |
| `conversation_id`     | Expliciete UUID voor een bestaand gesprek                       |
| `parent_message_uuid` | Expliciete UUID voor het ouderassistentbericht                  |
| `timezone`            | Geldige IANA -tijdzonenaam                                      |
| `locale`              | Structureel geldige landinstelling                              |
| `tool_states`         | Optionele accounttoolstatusarray, beperkt tot 128 vermeldingen  |

Voorbereide aanvragen gebruiken een van de twee upstream-eindpunten (`open-sse/executors/claude-web.ts:203`):

- Een nieuwe of vervolgbeurt plaatst `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Een nieuwe poging post naar `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Een nieuwe beurt omvat `create_conversation_params`. Een in de cache opgeslagen of expliciet gekoppelde follow-up bevat `parent_message_uuid` en laat `create_conversation_params` weg. Opnieuw proberen vereist zowel de status van het gesprek als het bovenliggende bericht en verzendt geen prompt (`open-sse/executors/claude-web/session.ts:254`). Nieuwe gesprekken openen de geverifieerde UI op `/new`; In de cache opgeslagen of expliciet gekoppelde vervolgacties openen de exacte gesprekspagina (`open-sse/executors/claude-web/session.ts:324`).

De gespreksstatus is een cache in het geheugen die wordt gecodeerd door een SHA-256 accountbereik en het canonieke transcript van de beller. Inzendingen verlopen na 30 minuten en de cache is beperkt tot 5.000 inzendingen (`open-sse/executors/claude-web/session.ts:12`). State wordt pas vastgelegd nadat de strikte stream-parser `message_stop` in acht neemt; proces herstart, gooi het weg. Bij een cachemisser wordt een verzoek voor meerdere berichten geserialiseerd in één herstelprompt in plaats van eerdere berichten stilletjes te laten vallen.

Landinstelling en tijdzone gebruiken deze prioriteit: vraag `claude_web` waarde, verbindingswaarde, runtime-waarde aan, en vervolgens `en-US` voor landinstelling of `UTC` voor tijdzone (`open-sse/executors/claude-web/session.ts:218`).

### Tools en verzoekladingen

Directe verzoeken transformeren alleen structureel geldige OpenAI -functietools die door de aanroeper worden geleverd. Er is geen verzonnen statische standaardtoollijst (`open-sse/executors/claude-web/payload.ts:102`).

Browserverzoeken vangen in plaats daarvan het geverifieerde UI verzoek op en behouden de accounttools, toolstatussen en gepersonaliseerde stijlen. Voorbereide conversatie-, model-, redeneer-, prompt- en bericht- UUID -velden overschrijven nog steeds het vastgelegde verzoek (`open-sse/executors/claude-web/browserTransport.ts:175`). Browsersjablonen worden bepaald door een hash van account, organisatie, cookie, landinstelling en tijdzone en verlopen na 30 minuten (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Wanneer een directe aanvraag geen aanroeptools heeft, kan deze de scoped-sjabloon hergebruiken; expliciete aanroeptools hebben voorrang (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Transportselectie

Het standaardpad is `sendClaudeWebDirect()`, dat `tlsFetchClaude()` aanroept met het geconfigureerde Chrome 146-profiel en de meegeleverde cookie (`open-sse/services/claudeTlsClient.ts:23`). Er wordt geen oplosser gestart en er wordt geen vervangend cookie aangemaakt.

Stel `WEB_COOKIE_USE_BROWSER` in op `1`, `true` of `on` om van de accountgerichte browseradapter het primaire transport te maken. Stel `OMNIROUTE_BROWSER_POOL` in op een van dezelfde waarden zodat een herkende Cloudflare 403-uitdaging kan terugvallen van direct transport naar de browseradapter (`open-sse/executors/claude-web.ts:195`). Andere HTTP fouten veroorzaken die terugval niet.

De browseradapter bewaart cookies binnen dezelfde gepoolde Playwright context, gebruikt de hierboven beschreven gehashte sleutel en verzendt de voltooiing vanuit die context (`open-sse/executors/claude-web/browserTransport.ts:444`). Het exporteert nooit een browser-opgelost cookie naar de directe TLS client. Nieuwe browserpogingen vereisen een niet-verlopen UI sjabloon die is gebonden aan dezelfde feitelijke Playwright context (`open-sse/executors/claude-web/browserTransport.ts:467`). Browserresponslezingen worden stapsgewijs uitgevoerd op de geverifieerde pagina, honoreren verzoekannulering en annuleren de upstream-tekst zodra deze de 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`) overschrijdt.

De uitvoerder retourneert een geredigeerde auditprojectie naar de gedeelde verzoeklogger: organisatie, gesprek en bericht UUIDs, prompttekst, tooldefinities, cookies en apparaat-ID's zijn uitgesloten (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Transportuitzonderingen retourneren ook een algemene verbindingsfout in plaats van het gegenereerde bericht.

### SSE gedrag

`createClaudeWebResponse()` verwerkt LF of CRLF framing en `data:` velden met meerdere regels. Het wijst tekstdelta's toe aan `content`, denkende delta's aan `reasoning_content` en bekende metagegevensgebeurtenissen aan de `claude_web` antwoordextensie. Elke metagegevensgebeurtenis wordt geprojecteerd via zijn eigen veldtoelatingslijst (`open-sse/executors/claude-web/stream.ts:37`). De metagegevens van het gesprek, het ouderbericht, het assistentbericht en de bewerking worden ook geretourneerd in `X-OmniRoute-Claude-Web-*` headers (`open-sse/executors/claude-web/stream.ts:364`).

De parser mislukt gesloten bij verkeerd ingedeelde JSON, upstream `error` gebeurtenissen, onbekende gebeurtenistypen, ongeldige volgorde, niet-overeenkomende inhoudblokken of EOF vóór `message_stop`. Streaminguitvoer zendt één finishchunk en één `[DONE]` uit; gebufferde uitvoer gebruikt dezelfde parser. De parser behandelt `message_stop` onmiddellijk als terminal, annuleert achterliggende upstream-gegevens en propageert downstream-annulering naar de upstream-lezer (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Niet-beëindigde SSE lijnen en geaccumuleerde gebeurtenissen zijn beperkt tot 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Bestanden

| Bestand                                                  | Doel                                  |
| -------------------------------------------------------- | ------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Statisch providermodelregister        |
| `open-sse/executors/claude-web.ts`                       | Orkestratie van de uitvoerder         |
| `open-sse/executors/claude-web/payload.ts`               | Payload- en gereedschapstransformatie |
| `open-sse/executors/claude-web/session.ts`               | Turn-status en transcriptcache        |
| `open-sse/executors/claude-web/transport.ts`             | Directe transportadapter              |
| `open-sse/executors/claude-web/browserTransport.ts`      | Accountgerichte browseradapter        |
| `open-sse/executors/claude-web/stream.ts`                | Strikte SSE -vertaling                |
| `open-sse/services/claudeTlsClient.ts`                   | Inheems TLS -transport                |
| `open-sse/services/browserPool.ts`                       | Gepoolde Playwright -contexten        |

### Testen

Voer de deterministische Claude websuite uit zonder echte inloggegevens:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

De toneelschrijverafhankelijke gevallen in `tests/unit/claude-web-auto-refresh.test.ts` worden expliciet overgeslagen. Deze repository definieert momenteel geen gelegitimeerd Claude Web live-test-script, dus deze overgeslagen cases zijn niet runtime-proof.

### Installatie

1. Start OmniRoute met `npm run dev` of een ingebouwde installatie.
2. Open Dashboard → Providers → Provider toevoegen.
3. Selecteer de categorie Webcookie en Claude Web.
4. Plak de volledige Cookie-header gekopieerd van een geverifieerd `claude.ai` verzoek.
