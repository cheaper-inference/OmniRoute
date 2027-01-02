# Compression Engines (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_ENGINES.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_ENGINES.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_ENGINES.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_ENGINES.md)

---

OmniRoute-compressie is opgebouwd rond enginecontracten. Een modus kan één engine rechtstreeks uitvoeren
(`caveman` of `rtk`) of een deterministische gestapelde pipeline die meerdere engines op volgorde uitvoert.

## Modi

| Modus        | Motorpad                                                                                                   | Bedoelde invoer                                       |
| ------------ | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `off`        | geen                                                                                                       | Exacte snelle conservering                            |
| `lite`       | Holbewoner lite helpers                                                                                    | Always-on opschoning met laag risico                  |
| `standard`   | Holbewoner                                                                                                 | Snelle condensatie in natuurlijke taal                |
| `aggressive` | Caveman + history/tool samenvattingen                                                                      | Lange chatsessies                                     |
| `ultra`      | Caveman + snoeihulpjes                                                                                     | Herstel met contextlimiet                             |
| `rtk`        | RTK                                                                                                        | Terminal-, shell-, build-, test- en git-uitvoer       |
| `omniglyph`  | OmniGlyph                                                                                                  | Context-als-afbeelding op de native provider-draad    |
| `stacked`    | Geconfigureerde pijplijn. Het geplaatste Standaard Spaarprofiel maakt gebruik van `session-dedup -> lite`. | Gemengde toollogboeken en proza, maximale besparingen |

### OmniGlyph-compressieprofielen

De `omniglyph` engine (pakket `omniglyph`, 1.4.0 +) accepteert een benoemd semantisch profiel, globaal ingesteld via `omniglyph.profile` in de compressie-instellingen of per stap door de stapconfiguratie van de gestapelde pijplijn:

| Profiel       | Grens                                                                                                                                    |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `aggressive`  | Standaard. Het beleid dat in de gepubliceerde kwitanties werd gemeten, was —-afbeeldingssysteem, tooldocumentatie en dichte geschiedenis |
| `balanced`    | Houdt de live-status inheems, beschermt de laatste 8 beurten en laat de oudere gesloten geschiedenis instorten                           |
| `coding-safe` | Houdt autoriteit, toolschema's en live tool-uitvoer native, beschermt de laatste 12 beurten                                              |
| `passthrough` | Routes zonder transformatie; de motor wordt overgeslagen                                                                                 |

Het profiel is een** plafond, geen vloer** : `mergeCompressionProfileOptions` in het pakket weigert een beller te laten overschrijven, heropent een verliesgevende rijstrook en het profiel is gesloten, dus een `preserveSystemPrompt: false` per stap kan de systeemcompressie onder `coding-safe` niet opnieuw inschakelen.

Gemeten op deze codebase: `coding-safe` en `balanced` verhogen `minCompressChars` naar het maximum en houden systeem, toolschema's en toolresultaten native, dus een sessie die nog geen geschiedenis heeft verzameld, stopt bij `below_min_chars` en de engine transformeert niets. Daarom is de standaard `aggressive` in plaats van het veiligste profiel.

Het pakket lost zijn eigen modelbereik en profiel op vanuit zijn omgevingsconfiguratie. OmniRoute delegeert de beslissing nooit: de adapter pint de modelpoort op het meest restrictieve bereik van het pakket, zodat de instellingen van de hostomgeving de toelatingslijst alleen kunnen verkleinen en nooit verder kunnen uitbreiden dan de gemeten ontvangsten van OmniRoute.

## Motorregister

Het register bevindt zich in `open-sse/services/compression/engines/registry.ts`. Motoren leggen een gedeeld contract bloot:

- `id`: stabiele engine-ID zoals `caveman` of `rtk`
- `apply(text, config)`: verouderd uitvoeringspad dat wordt gebruikt door gestapelde pijplijnen
- `compress(input, config)`: primair uitvoeringspad dat tekst + statistieken retourneert
- `getConfigSchema()`: retourneert de JSON-Schema-achtige vorm van een geldige configuratie
- `validateConfig(config)`: retourneert `{ valid, errors[] }`

Registratie maakt gebruik van `registerCompressionEngine(engine)` (of `registerEngine` voor geavanceerde gevallen), die `assertValidEngine()` en `validateConfig(defaultConfig)` aanroept voordat deze wordt geaccepteerd. Gebruik `unregisterCompressionEngine(id)` om een engine tijdens runtime te verwijderen.

`strategySelector.ts` registreert de ingebouwde motoren voordat de compressie wordt uitgevoerd. Hierdoor kunnen previews, runtime-compressie, gestapelde modus, tests en toekomstige zoekmachines hetzelfde uitvoeringspad gebruiken.

### MCP beschrijving compressie (gerelateerd)

Een afzonderlijk register comprimeert de metagegevens MCP-toolbeschrijving op registerniveau — zie `open-sse/mcp-server/descriptionCompressor.ts` en [MCP-SERVER.md](../frameworks/MCP-SERVER.md). Het hergebruikt de Caveman-regels, maar werkt op basis van tool-metagegevens en niet op verzoek-payloads.

### Extra ingebouwde motoren

Naast Caveman, RTK en LLMLingua-2 verzendt het register verschillende gespecialiseerde verliesvrije / structurele motoren (gebruikt door gestapelde pijpleidingen, de speeltuin en tests):

| Motor            | Identiteitskaart | Wat het doet                                                                                                                                                                                                                          |
| ---------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CCR              | `ccr`            | Content-Compress-Retrieve (H4): vervangt grote aaneengesloten tekstblokken door inhoudsgerichte referenties, zodat repeated/large blokken één keer worden verzonden en daarna worden verwezen.                                        |
| hoofdruimte      | `headroom`       | SmartCrusher (H3 + N5): verliesloze tabellarische compactie van homogene JSON-array-payloads in een kolomvormige `[N rows]` vorm.                                                                                                     |
| ionisator        | `ionizer`        | Head/middle/tail-rijbemonstering voor zeer grote homogene blokken, waarbij het weggelaten midden wordt opgeslagen als een CCR-inhoudsgerichte referentie.                                                                             |
| sessie-dedup     | `session-dedup`  | Op inhoud geadresseerde cross-turn deduplicatie (op TokenMizer geïnspireerd): verwijdert tekst die al in eerdere beurten van dezelfde sessie te zien was.                                                                             |
| leeslevenscyclus | `read-lifecycle` | Opt-in, standaard uitgeschakeld. Vouwt het resultaat van een Read-tool samen tot een korte stomp zodra een strikt latere Read/Write hetzelfde pad raakt. Lossy en semantisch: het herschrijft een bericht dat al eerder is verzonden. |

**CCR ophaalprotocolinstructie (#8033):** wanneer compressie een markering achterlaat in een verzoek, in een bericht of in een Claude `tool_result`, voegt de pijplijn een enkele, idempotente systeemnotitie toe (leidend met de `[CCR protocol]` schildwacht). Een Claude Messages lichaam krijgt het aan het einde van het `system`-veld op het hoogste niveau; andere instanties krijgen een leidend `system` bericht. De eerste markering in een gesprek verandert daarom het begin van de prompt en kost één prompt-cache-misser. De notitie leert de beller het marker → toolcontract: wat een `[CCR retrieve hash=<24hex> chars=N]` marker betekent, dat de hash woordelijk moet worden gekopieerd (alle 24 hexadecimale tekens — verkeerd gekopieerde hashes zijn de waarschijnlijke oorzaak van "blok niet gevonden" -missers), en dat een `[dedup:ref sha=...]` marker betekent "kijk terug in de geschiedenis", niet "roep de tool". Het briefje wordt geïnjecteerd** alleen wanneer de door de beller geadverteerde `tools[]` bewijst dat hij `omniroute_ccr_retrieve` daadwerkelijk kan bereiken** (`callerSupportsCcrRetrieve()` in `open-sse/services/compression/engines/ccr/protocolInstruction.ts`) — een gewone OpenAI-compatibele beller zonder dat hulpmiddel ontvangt nooit een instructie om iets aan te roepen dat het niet kan bereiken. Idempotentie wordt afgedwongen door de berichtgeschiedenis van de schildwacht te scannen voordat deze wordt geïnjecteerd, zodat verzoeken voor meerdere beurten (die eerdere berichten herhalen) het briefje niet één keer per beurt stapelen.

### Relevantie

De `compressToolResults`-stapinstelling is standaard uitgeschakeld. Deze lossy opt-in scoort alleen-tekst- OpenAI chat en Anthropic toolresultaten van minimaal 1.000 tekens ten opzichte van de laatste gebruikersbeurt met tekst. Het houdt de resultaten gemarkeerd als fouten en de uitvoer die op de broncode lijkt intact. Lege regels, Markdown-koppen, inlinecode, omheinde codeblokken en regels met getallen, paden, URLs, foutvoorvoegsels, stapelframes of `key=value`-paren worden behouden buiten het tekenbudget.

## Holbewoner

Caveman-modus richt zich op semantische condensatie van normaal proza:

- bewaart omheinde codeblokken, URLs, JSON, paden en gestructureerde gegevens; niet-afgeschermde meerregelige code wordt alleen beschermd als een grote meerderheid van de regels op code lijkt (`caveman.ts:241`)
- verwijdert opvulling, beleefde frasering, herhaalde context en uitgebreide verbindende frasering
- houdt twijfelachtige woorden ("waarschijnlijk", "ik denk dat") en laat de woorden direct na een ontkenning alleen staan, behalve lidwoorden en afkortingen
- ondersteunt taalbewuste bestandsregelpakketten in `open-sse/services/compression/rules/`
- blijft beschikbaar via de oude `standard`, `aggressive` en `ultra` modi

Het dashboardoppervlak is `Dashboard -> Context & Cache -> Caveman`.

Caveman upstream rapporteert `~75%` minder outputtokens, `65%` gemiddelde outputbesparingen in benchmarks met een `22-87%` bereik en een `~46%` input-compressietool. OmniRoute gebruikt het invoernummer van Caveman bij het documenteren van gestapelde prompt/context besparingen; De Caveman-uitvoermodus blijft een aparte reactie-gedragsfunctie.

## RTK

RTK modus richt zich op opdracht- en gereedschapsuitvoer:

- detecteert uitvoerklassen zoals `git status`, `git branch`, `git diff`, Vitest/Jest/Pytest, Cargo/Go tests, TypeScript/Vite/Webpack builds, ESLint, npm audit/installs, Docker logs, shell `find`/`grep`, stacktraces en generieke logs
- past de ingebouwde JSON -filters van `open-sse/services/compression/engines/rtk/filters/` toe (voer `ls open-sse/services/compression/engines/rtk/filters/*.json | wc -l` uit voor de telling)
- ondersteunt de declaratieve pijplijn in RTK-stijl: ANSI strippen, vervangen, match-output kortsluiting, strip/keep lijnen, afkapping per regel, head/tail/max-line afkapping en on-lege fallback
- ondersteunt trust-gated projectfilters in `.rtk/filters.json` en globale filters in `DATA_DIR/rtk/filters.json`
- strips ANSI reeksen, voortgangsruis, herhaalde regels en nutteloze standaardtekst
- bewaart bruikbare fouten, waarschuwingen, samenvattingen, gewijzigde bestanden en staartcontext
- behoudt run-uitkomstlijnen (`VET_OK`, `exit code 0`, `SUCCESS`, zijn eigen `[rtk:...]` markeringen) via de lijnfasen: voorheen waren alleen `error`/`fail` -stijldiagnostiek beschermd, dus een include-lijst die overeenkwam met één `warning:` regel verwijderde het enige bewijs dat de run geslaagd was
- voert de lijnverwijderingsfasen van een filter (`includePatterns` / `dropPatterns` / `collapsePatterns`) alleen uit wanneer de opdracht wordt bevestigd (detectorvertrouwen `>= 0.5`, of het eigen opdrachtpatroon van het filter komt overeen), omdat de filterselectie ook terugvalt op inhoudsregexes en één inhoudshit is vertrouwen `0.25`: `cat README.md` kwam terug als de twee `* bullet` regels die overeenkwamen met het `git-branch` filter
- elimineert een toolresultaat dat meerdere bestanden per bestand samenvoegt (`--- path ---`, `=== path ===`, `<file path=...>`), zodat bestanden in het midden hun koptekst en inhoud behouden in plaats van te verdwijnen achter één head/tail snede met een hele blob
- kan optioneel geredigeerde onbewerkte uitvoer voor recovery/debugging behouden via geverifieerde beheerroutes

Het dashboardoppervlak is `Dashboard -> Context & Cache -> RTK`.

Operationele details voor aangepaste filters, vertrouwen, verificatie en herstel van onbewerkte uitvoer zijn live in [`RTK_COMPRESSION.md`](./RTK_COMPRESSION.md).

RTK upstream rapporteert `60-90%` besparingen voor compressie van opdrachtuitvoer. Het README voorbeeld toont een Claude codesessie van 30 minuten, gaande van `~118,000` tokens naar `~23,900`, of `79.7%` opgeslagen.

## LLMLingua-2 (semantisch snoeien)

LLMLingua-2 modus wordt uitgevoerd** semantische token-snoei** over proza met behulp van een kleine ONNX tokenclassificator, als aanvulling op de op regels gebaseerde Caveman- en RTK engines:

- comprimeert proza alleen in niet-systeemberichten; omheinde codeblokken en andere bewaarde constructies worden nooit gewijzigd
- voert de `@atjsh/llmlingua-2` backend uit (ONNX via `@huggingface/transformers`) in een werkthread, zodat modelinferentie nooit de verzoekgebeurtenislus blokkeert
- is** stapelbaar** (`stackPriority` 35): in een gestapelde pijplijn loopt het na de structurele motoren (CCR, session-dedup, headroom, Caveman) maar vóór `ultra`, omdat semantisch snoeien het meest effectief is op reeds structureel gecomprimeerde tekst — bijv. `rtk -> caveman -> llmlingua`
- **fail-open bij elke fout** (ontbrekende optionele deps, worker spawn, model laden, gevolgtrekking of time-out) → de originele tekst wordt ongewijzigd geretourneerd, nooit een fout

Motorlocatie: `open-sse/services/compression/engines/llmlingua/`. Het dashboardoppervlak is `Dashboard -> Context & Cache -> LLMLingua`.

### Modellen

Het standaardmodel is**TinyBERT** (`atjsh/llmlingua-2-js-tinybert-meetingbank`, ~ 57 MB, snel). Een hogere nauwkeurigheid** BERT-basis** model (`Arcoldd/llmlingua4j-bert-base-onnx`, ~ 710 MB) is beschikbaar via het veld engine config `model`. `@huggingface/transformers` downloadt het geselecteerde model lui van de HuggingFace Hub naar `${DATA_DIR}/models/llmlingua` bij de eerste oproep (`modelStore.ts`); een `modelPath`-configuratieoverschrijving verwijst het in plaats daarvan naar een lokale kopie (offline / air-gapped installaties).

### Optionele afhankelijkheden en installatie op aanvraag

De LLMLingua runtime-stack is** optioneel** . Drie pakketten worden in `package.json` gedeclareerd als `optionalDependencies` en bewaard** extern** door de productiebuild (`scripts/build/prepublish.ts` bundelt ze niet):

| Pakket                      | Versie    | Opmerkingen                                       |
| --------------------------- | --------- | ------------------------------------------------- |
| `@atjsh/llmlingua-2`        | `3.0.0`   | Toegangspakket; verklaart de anderen als gelijken |
| `@huggingface/transformers` | `^4.3.2`  | Laadt en voert het ONNX model uit                 |
| `js-tiktoken`               | `^1.0.20` | Tokenizer                                         |

`@huggingface/transformers` wordt gedeeld met het lokale inbeddingspad en wordt ook getraceerd naar de zelfstandige bundel. `@atjsh/llmlingua-2@3.0.0` peert erop met `^4.2.0`, dus het ondersteunt niet langer Transformers.js v3. Sinds 2.0.4 heeft `@atjsh/llmlingua-2` niet langer `@tensorflow/tfjs` nodig, waardoor de grootste bijdrager (TensorFlow.js) uit de SLM stack is verwijderd. Een standaard `npm install` (dev) installeert de optionele stapel automatisch, tenzij optionele afhankelijkheden worden weggelaten.

**Waar ze vandaan komen:** de gepubliceerde Docker afbeelding bevat deze pakketten. Het npm-pakket bevat ze niet: npm installeert ze naast OmniRoute, tenzij optionele afhankelijkheden worden weggelaten. Een standalone build kopieert ze vanaf de root `node_modules` wanneer ze daar worden geïnstalleerd.

Als ze afwezig zijn, faalt de afhankelijkheidspoort van de werknemer (een `@atjsh/llmlingua-2` oplossingssonde in `worker.ts`) en de motor** gaat geruisloos open** — selecteren LLMLingua wordt een no-op (tekst wordt ongewijzigd geretourneerd, geen fout geregistreerd). Om het in een gesnoeide omgeving te activeren, installeert u de optionele stapel:

```bash
# the versions declared in package.json optionalDependencies
npm install @atjsh/llmlingua-2@3.0.0 "@huggingface/transformers@^4.3.2" "js-tiktoken@^1.0.20"
```

De `@tensorflow/tfjs` verwijdering (2.0.4 +) elimineert de voorheen dominante ~ 800 MB bijdrager — De resterende footprint is de transformers.js + onnxruntime-node runtimes, plus het TinyBERT model (~ 57 MB) gedownload bij het eerste gebruik (niet via npm).

Per omgeving:

- **Ontwikkelaar / `npm install`** — automatisch geïnstalleerd, tenzij je `--omit=optional` (of `--no-optional`) hebt doorgegeven. Geen actie nodig.
- **Mondiale npm install / standalone** — voer de install-opdracht hierboven uit in de geïnstalleerde pakketmap, of installeer opnieuw zonder optionele deps.
- **Docker** — de gepubliceerde afbeelding bevat de pakketten, dus er hoeft niets te worden geïnstalleerd. Het model wordt bij het eerste gebruik nog steeds gedownload van de HuggingFace Hub, tenzij `modelPath` naar een lokale kopie verwijst.
- **VPS (PM2)** — installeert u in `node_modules` van de app en start u het proces opnieuw zodat de medewerker de poort opnieuw onderzoekt.
- **Next.js standalone (`npm run build` → `.build/next/standalone/server.js`)** . De opdracht controleert de eigen afhankelijkheden, bouwt Next.js en voert vervolgens `scripts/build/colocate-standalone.mjs` uit nadat de build is gelukt. Het colocatiescript bundelt de worker met esbuild en kopieert de optionele afhankelijkheden ervan naar de standalone boom, omdat de Next.js trace deze weglaat. Colocatie is idempotent en de engine valt uit als de afhankelijkheden ontbreken.

**Controleer of het actief is:** als LLMLingua is geselecteerd, wordt het echte proza feitelijk kleiner (de engine stopt met het fail-openen), en het eerste verzoek activeert het downloaden van het model naar `${DATA_DIR}/models/llmlingua`. De poort onderzoekt opzettelijk alleen `@atjsh/llmlingua-2` — de andere peers zijn alleen ESM en `require.resolve` gooit erop, zelfs als — aanwezig is, zodat de werker nog steeds faalt als een peer echt ontbreekt op `import()` tijd.

## Gestapelde pijpleidingen

In de gestapelde modus worden in aanmerking komende stappen in pijplijnvolgorde uitgevoerd. De gezaaide** Standaard besparingen** profiel gebruikt `session-dedup -> lite`. Voor stappen met verlies is een [verzoekoverschrijving of de aanmelding op het dashboard](COMPRESSION_GUIDE.md#per-request-override) vereist. Voor luidruchtige logs gemengd met uitgebreid proza is een voorbeeldstapel:

```txt
rtk -> caveman
```

Gebruik dit voor coderingsagentsessies waarbij een prompt opdrachtuitvoer combineert met menselijk of assistent-proza. RTK reduceert eerst luidruchtige toollogs, daarna comprimeert Caveman de resterende natuurlijke taal.

Pijplijnstappen worden geconfigureerd met `stackedPipeline` in compressie-instellingen of via compressiecombo's.

Wanneer beide motoren hetzelfde in aanmerking komende laadvermogen verminderen, worden de volgende besparingen gerealiseerd:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## Filter voor MCP-toegankelijkheidsbomen

Het slimme filter voor MCP-toegankelijkheidsbomen is een compressielaag na uitvoering die wordt toegepast op **toolresultaten** van MCP, niet op prompts of context. Het is gericht op de uitgebreide payloads van toegankelijkheidsbomen en browsersnapshots die worden geretourneerd door tools zoals Playwright, computer-use en MCP-servers voor browserautomatisering.

### Wat het doet

1. **Ruis verwijderen** — verwijdert lege generieke/tekstitems (`- generic:`, `- text: ""`)
2. **Opeenvolgende items samenvouwen** — wanneer ≥ `collapseThreshold` (standaard 30) opeenvolgende regels structurele herhalingen zijn, worden deze samengevouwen tot de eerste `collapseKeepHead` (standaard 10) regels + een samenvatting van het aantal + de laatste `collapseKeepTail` (standaard 5) regels
3. **Referenties behouden** — `[ref=eXX]`-ankers die vereist zijn voor Playwright/computer-use worden nooit gewijzigd
4. **Harde afkapping** — als de tekst na het samenvouwen nog steeds langer is dan `maxTextChars` (standaard 50.000), wordt deze afgekapt met een navigatiehint, zodat de agent verder kan werken

### Locatie van de engine

```txt
open-sse/services/compression/engines/mcpAccessibility/
  index.ts            ← toegangspunt smartFilterText()
  collapseRepeated.ts ← algoritme voor het samenvouwen van opeenvolgende items
  constants.ts        ← DEFAULT_MCP_ACCESSIBILITY_CONFIG
```

### Configuratie

Wordt beheerd via `compression.mcpAccessibility` in de algemene instellingen (migratie 056). Standaardconfiguratie:

```json
{
  "enabled": true,
  "maxTextChars": 50000,
  "collapseThreshold": 30,
  "collapseKeepHead": 10,
  "collapseKeepTail": 5,
  "minLengthToProcess": 2000
}
```

Het filter wordt alleen toegepast op payloads van toolresultaten waarvan `type` gelijk is aan `"text"` en waarvan de lengte groter is dan `minLengthToProcess`. Het heeft geen invloed op promptcompressie of verzoekpayloads.

### Verwachte besparingen

60–80% op toolresultaten van browsersnapshots, afhankelijk van de complexiteit van de pagina. Het algoritme voor samenvouwen heeft een complexiteit van O(n) ten opzichte van het aantal regels en voegt verwaarloosbare latentie toe.

### Dit filter versus de bovenstaande compressie-engines

| Aspect           | Caveman / RTK / gestapeld  | MCP-toegankelijkheidsfilter            |
| ---------------- | -------------------------- | -------------------------------------- |
| Doel             | Verzoekprompts / context   | MCP-toolresultaten                     |
| Trigger          | Instelling compressiemodus | `compression.mcpAccessibility.enabled` |
| Bereik           | Alle SSE-berichten         | Alleen toolresultaten                  |
| Referentieankers | N.v.t.                     | Worden onvoorwaardelijk behouden       |

---

## Compressiecombinaties

Compressiecombinaties zijn benoemde compressieprofielen die aan routeringscombinaties kunnen worden toegewezen:

- `compression_combos`: slaat modus, pijplijn, RTK-configuratie, taalconfiguratie en standaardmarkering op
- `compression_combo_assignments`: koppelt een compressiecombinatie aan een routeringscombinatie
- de runtime-integratie zoekt eerst een toegewezen compressiecombinatie op, vóór generieke combinatie-overschrijvingen
- analyses bevatten `compression_combo_id` en `engine`

Dashboardlocatie: `Dashboard -> Context & Cache -> Compression Combos`.

## Vereisten / operatorhandleiding (CCR & sessie-dedup)

CCR (`ccr`) en `session-dedup` vervangen of verwijderen tekst en laten a achter** markering** achter. Dit gedeelte is de referentie voor de operator voor het aansluiten van een client, het lezen van de twee markeringen en het ophalen of diagnosticeren van de weggelaten inhoud. De mechanica van elke motor wordt hierboven besproken; dit is de laag "hoe voer ik het uit".

### Transporten en eindpunten

De MCP server waarop de CCR tools beschikbaar zijn, kan op drie manieren worden bereikt. De standaardbasis URL is `http://localhost:20128` (`OMNIROUTE_BASE_URL`):

| Vervoer                              | URL / commando                          | Opmerkingen                                                                                                                     |
| ------------------------------------ | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Streambare HTTP (client, aanbevolen) | `http://localhost:20128/api/mcp/stream` | Het eindpunt waarmee huidige MCP clients praten.                                                                                |
| Legacy SSE singleton                 | `http://localhost:20128/api/mcp/sse`    | Ouder singletonvervoer. Het** sluit** streambare sessies; gebruik `streamable-http` clients tegen `/api/mcp/stream`, niet deze. |
| stdio                                | `omniroute --mcp`                       | Voor IDE MCP configuratie die het proces voortbrengt. Er is geen `--dev` vlag; `omniroute --mcp` is het stdio-ingangspunt.      |

### Opslaglagen (wat een herstart overleeft)

CCR is een** tweeledig** opslaan, niet alleen in het geheugen:

- **Hot in-memory-laag** — per blok cap 2 MiB, per hoofdsom 16 MiB, globaal 64 MiB. Inzendingen hebben standaard een periode van 24 TTL (maximaal 7 dagen). Het volledige ophalen MCP uit het geheugen is beperkt tot 256 KiB; alles wat groter is, is nog steeds bereikbaar via de ranged / grep-modi.
- **Duurzame SQLite -laag** (`ccr_blocks`, `COMPRESSION_CCR_DURABLE_STORE`, standaard aan) — ondersteunt de laag in het geheugen, zodat een blok LRU uitzetting, een herstart of een herstellanding op een andere instantie overleeft. De rij behoudt de TTL van het blok, dus een blok voorbij zijn TTL is van beide niveaus verdwenen.

Drie bewakers houden de duurzame laag begrensd — een blok blijft alleen geheugen wanneer:

1. het blok is voorbij** 512 KB** (`MAX_DURABLE_BLOCK_BYTES`);
2. de runtime is een cloudruntime (geen lokale schijf);
3. `COMPRESSION_CCR_DURABLE_STORE=false`.

Dus "het blok is verdwenen" is geen algemeen herstartverhaal: een sub-512 KB blok op een lokale, niet-cloud-runtime overleeft een herstart via de duurzame laag totdat de TTL opraakt, op voorwaarde dat het duurzame schrijven is gelukt. Dat schrijven is de beste inspanning en loopt buiten het verzoekpad: het wordt verwijderd terwijl er al 1.000 duurzame schrijfbewerkingen in behandeling zijn, een SQLite -schrijffout wordt geregistreerd (`[ccr] durable persist failed`) en niet opnieuw geprobeerd, en een crash voordat het uitgestelde schrijven wordt uitgevoerd, verliest deze ook. Zo'n blok blijft alleen geheugen en is na een herstart verdwenen. Zie [Omgevingsreferentie](../reference/ENVIRONMENT.md) voor de variabele.

### De twee markeringen

| Markering                             | Betekenis                                                                                                                                                          | Wat het model zou moeten doen                                                                                                                                                                                                                      |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[CCR retrieve hash=<24hex> chars=N]` | Een groot blok werd inhoudelijk geadresseerd opgeslagen.                                                                                                           | Bel `omniroute_ccr_retrieve` met de** 24-hexade hash letterlijk gekopieerd** om de originele tekst terug te krijgen.                                                                                                                               |
| `[dedup:ref sha=…]`                   | `session-dedup` heeft tekst weggelaten die al in een eerdere beurt van dezelfde sessie was verzonden. Dit is een** doelbewuste terugblik** , geen verlies of fout. | Doen** niet** bel een willekeurig hulpmiddel en doe het** niet** probeer het te ‘reconstrueren’. De eerste keer dat de tekst voorkomt is de canonieke kopie; de huidige beurt wordt nooit herschreven, maar wordt bij een latere beurt ontdubbeld. |

De `[dedup:ref]` -terugblik is een bewuste protocolbeslissing — Er is geen pre-send-reconstructie. Behandel het als "deze exacte tekst was al eerder in deze sessie aan de orde."

### Vereisten voor klanten

- **Toets (stdio):** een stdio-beller heeft geen identiteit per verzoek, dus authenticeert deze met `OMNIROUTE_API_KEY` (ingesteld in de `env` van de MCP server). Zonder dit is de beller anoniem en kunnen tools waarvoor een opdrachtgever nodig is, verslechteren.
- **`tools[]` is de injectievoorwaarde.** De CCR retrieve-protocol instructie (#8033) wordt geïnjecteerd** alleen** wanneer de geadverteerde `tools[]` van het verzoek bewijst dat de client daadwerkelijk `omniroute_ccr_retrieve` kan bereiken. De overeenkomst is een overeenkomst met een volgsegment, begrensd door een scheidingsteken (`__`, `.`, `/`, `:`) — nooit een kale subtekenreeks —, dus een naamruimtenaam zoals `mcp__gateway__omniroute_ccr_retrieve` telt nog steeds. Een afwezige of niet-overeenkomende `tools[]` betekent dat de instructie _niet_ is geïnjecteerd, door het ontwerp.
- **`codemode:false` (OpenCode clients).** OpenCode gebruikt standaard de Codemodus, die alleen de eigen tools aan het model adverteert en** niet** plaats MCP tools op de native `tools[]` lijst. Stel `codemode: false` in op de MCP serveringang zodat de `omniroute_ccr_*` tools worden geadverteerd. Dit is een** cliënt** instelling, niet een OmniRoute instelling. OpenCode noemt een tool `<server>_<tool>`, dus een server met de naam `omniroute` stelt `omniroute_omniroute_ccr_retrieve` bloot; `_` is een van de overeenkomende scheidingstekens, dus de CCR instructie wordt onder die naam geïnjecteerd wanneer een verzoek een CCR markering draagt.
- **opdrachtgevers.** Het opslaan en ophalen gebeurt geïsoleerd per geauthenticeerde opdrachtgever (per API sleutel). Een sleutel ziet alleen zijn eigen blokken.

### Scopes per gereedschap

Het afdwingen van het bereik is altijd ingeschakeld voor HTTP/SSE bellers met een beperkt bereik. De `omniroute_` CCR tools vereisen:

| Hulpmiddel               | Domein              |
| ------------------------ | ------------------- |
| `omniroute_ccr_store`    | `write:compression` |
| `omniroute_ccr_delete`   | `write:compression` |
| `omniroute_ccr_retrieve` | `read:compression`  |
| `omniroute_ccr_inspect`  | `read:compression`  |
| `omniroute_ccr_list`     | `read:compression`  |
| `omniroute_ccr_stats`    | `read:compression`  |

Een ontbrekend bereik retourneert een**MCP toolfoutresultaat** (`isError: true`, niet een HTTP 403 — de `403 LOCAL_ONLY` is de afzonderlijke loopback route-guard auth): `Error: Insufficient MCP scopes for <tool>. Missing: <scope>.` Een minimale externe sleutel kan `mcp:connect` bevatten (autoriseert de `/api/mcp/` alleen lokale carve-out) plus de specifieke read/write scope die het nodig heeft.

### Klantenmatrix

| Cliënt            | Vervoer                                     | Configuratie om te gebruiken                                                                                                                                                                                                                             | `tools[]` geadverteerd? (→ CCR instructie geïnjecteerd)                                                                                                                              |
| ----------------- | ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Claude -code      | streambaar-http                             | `claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream`                                                                                                                                                                        | Ja — MCP-compatibel; geïnjecteerd.                                                                                                                                                   |
| Cursor / Cline    | `stdio`** of** `streamable-http`            | stdio: `omniroute --mcp` met `OMNIROUTE_API_KEY` in `env`; of een externe MCP -invoer die naar `http://localhost:20128/api/mcp/stream` wijst (zie [Installatiehandleiding → MCP Clientconfiguratie](../guides/SETUP_GUIDE.md#mcp-client-configuration) ) | Ja — maakt reclame voor de `omniroute_ccr_*` tools.                                                                                                                                  |
| OpenCode          | streambaar-http                             | `opencode mcp add omniroute --url http://localhost:20128/api/mcp/stream`, plus `codemode: false`                                                                                                                                                         | Tools die alleen worden geadverteerd met `codemode: false`; vervolgens geïnjecteerd, met de naam `omniroute_omniroute_ccr_retrieve` (zie [Clientvereisten](#client-prerequisites) ). |
| OpenAI-compatibel | OpenAI-compatibele HTTP (chat-voltooiingen) | standaard chat-voltooiingsclient tegen het OpenAI-compatibele eindpunt                                                                                                                                                                                   | **Nooit** — een gewone OpenAI-compatibele beller krijgt nooit te horen dat hij de tool moet aanroepen, en de instructie wordt niet geïnjecteerd.                                     |

### Ophaallimieten en paginering

MCP tooltekstresultaten worden rond `mcpAccessibility.maxTextChars` geknipt (standaard `50000`). Het ophalen van een `full` blok is beperkt tot 256 KiB —** er is geen onbegrensd volledig ophalen** . Wanneer de `chars=N` van een blok groot is, kunt u deze pagina's maken in plaats van het hele ding te trekken:

- Vuistregel:**`chars > 40000` → gebruik een `mode`** , nooit een kaal vol.
- `mode:"grep"` — regex `pattern` komt regel voor regel overeen, tot 1.000 overeenkomende regels (`unique: true` laat herhalingen vallen), het goedkoopst voor "vind de enige regel die ik nodig heb."
- `mode:"lines"` — een 1-geïndexeerd lijnbereik; heeft zowel `start` als `end` nodig.
- `mode:"head"` / `mode:"tail"` — first/last `n` lijnen.
- `mode:"stats"` — lijn-, teken- en bytetellingen zonder de hoofdtekst.

Gebruik `mode:"lines"` met `start`/`end` om een lang blok in pagina's te doorlopen in plaats van het hele ding in één keer op te vragen.

### Naamgeving van gereedschap

De ophaaltool heet momenteel `omniroute_ccr_retrieve` (het voorvoegsel `omniroute_` is een verouderde oplossing voor botsingen tussen servernamen). Een schonere toolnaam met een begrensd achtervoegsel en een oplossing voor MCP JSON resultaten die midden in de tekenreeks worden afgekapt, worden bijgehouden als upstream-follow-ups; deze pagina documenteert alleen het huidige, verzonden gedrag.

### Sessielevenscyclus

Streamable-HTTP-sessies vallen uit en de server plukt ze; het inactieve venster wordt ingesteld door `OMNIROUTE_MCP_SESSION_IDLE_MS` (standaard 5 minuten; er wordt verwezen met de naam, geen hardgecodeerde waarde, dus deze pagina wijkt niet af als deze verandert). Het symptoom van een inactieve sessie is een HTTP 404 met `Unknown Mcp-Session-Id` — De remedie is om opnieuw verbinding te maken of de sessie opnieuw te starten,** niet** om een sleutel te draaien, een bereik te wijzigen of een gereedschap te hernoemen.

## API-oppervlak

| Route                                  | Doel                                                                         |
| -------------------------------------- | ---------------------------------------------------------------------------- |
| `/api/settings/compression`            | Algemene compressie-instellingen (inclusief `mcpAccessibility`-configuratie) |
| `/api/compression/preview`             | Voorvertoning van elke compressiemodus                                       |
| `/api/compression/language-packs`      | Beschikbare Caveman-taalpakketten weergeven                                  |
| `/api/context/caveman/config`          | Alias voor Caveman-instellingen                                              |
| `/api/context/rtk/config`              | RTK-standaardwaarden en -instellingen                                        |
| `/api/context/rtk/filters`             | RTK-filtercatalogus                                                          |
| `/api/context/rtk/test`                | RTK-eindpunt voor voorvertoning/tests                                        |
| `/api/context/rtk/raw-output/[id]`     | Geauthenticeerd herstel van geredigeerde onbewerkte uitvoer                  |
| `/api/context/combos`                  | CRUD voor compressiecombinaties                                              |
| `/api/context/combos/[id]/assignments` | CRUD voor toewijzingen aan routeringscombinaties                             |
| `/api/context/analytics`               | Alias voor compressieanalyses                                                |

Beheerroutes vereisen beheerauthenticatie of controles van het API-sleutelbeleid.

## MCP-tools

Compressie biedt vijf MCP-tools:

| Tool                                | Bereik              | Doel                                        |
| ----------------------------------- | ------------------- | ------------------------------------------- |
| `omniroute_compression_status`      | `read:compression`  | Instellingen, analyses en cachestatistieken |
| `omniroute_compression_configure`   | `write:compression` | Algemene instellingen bijwerken             |
| `omniroute_set_compression_engine`  | `write:compression` | Modus en optionele pijplijn instellen       |
| `omniroute_list_compression_combos` | `read:compression`  | Compressiecombinaties weergeven             |
| `omniroute_compression_combo_stats` | `read:compression`  | Combinatie-/engine-analyses lezen           |

## Bereik en uitsluitingen

**Embeddings worden nooit gecomprimeerd.** `open-sse/handlers/embeddings.ts` roept nooit een
compressie-engine aan — de aanvraag-/antwoordlichamen worden ongewijzigd rechtstreeks aan de executor
doorgegeven. Dit is momenteel structureel (embeddings en chatvoltooiingen hebben afzonderlijke handlers),
geen runtimecontrole, maar het betekent dat het risico op vectorvervorming in #8034 geen raakvlak
heeft in het embeddingspad.

**Uitsluitingsfilter per model/eindpunt (#8034).** Voor chatvoltooiingen kan een beheerder
model-id's / `provider/model`-doelen opgeven die nooit mogen worden gecomprimeerd — een beveiliging
die nuttig is als compressie later dichter bij een aan embeddings gerelateerd pad wordt geïntegreerd,
en in het algemeen nuttig is voor elk model waarbij de exacte byte-voor-byte-prompt belangrijk is
(deterministische evaluaties, cachegevoelige voorvoegsels, enz.).

- Instellingenveld: `exclusions?: string[]` in de algemene compressieconfiguratie
  (`GET`/`PUT /api/settings/compression`), opgeslagen via de bestaande `key_value`-compressienaamruimte
  (`src/lib/db/compression.ts`) — geen nieuwe tabel.
- Dashboardtabblad: **Dashboard → Compression → Exclusions**
  (`/dashboard/compression/exclusions`).
- Patroonsyntaxis: `*` is het enige jokerteken. Elk ander regex-metateken in een patroon wordt
  vóór het matchen geëscapet, zodat `gpt-5.6` alleen overeenkomt met de letterlijke tekenreeks en nooit
  met `gpt-5x6` (veilig tegen ReDoS, begrensd, geen geneste kwantoren). Patronen worden hoofdletterongevoelig
  vergeleken met zowel de kale model-id als de samengestelde waarde `provider/model` — `gpt-5-6`,
  `openai/gpt-5-6` en `openai/*` werken allemaal, en alleen `*` sluit elk model uit.
- Matching: `isCompressionExcluded()` / `normalizeCompressionExclusions()` in
  `open-sse/services/compression/exclusions.ts`. `chatCore.ts` controleert het uitgesloten doel
  direct nadat de compressie-instellingen zijn bepaald, **voordat een engine wordt uitgevoerd**,
  en behandelt een overeenkomst precies alsof compressie algemeen is uitgeschakeld — de aanvraagbody
  is aantoonbaar byte-identiek. Het overslaan wordt via `writeCompressionSkip(..., "excluded")`
  vastgelegd voor zichtbaarheid in analyses.
- Standaard (lege/afwezige lijst): identiek aan het gedrag vóór #8034 — niets wordt uitgesloten.

## Bekende beperkingen

- **LLMLingua-2 (SLM) vereist optionele afhankelijkheden op dezelfde locatie.** De worker wordt in een
  productiebuild alleen uitgevoerd wanneer `@atjsh/llmlingua-2` en peer-afhankelijkheden samen in
  `dist/node_modules` zijn geplaatst (zie `scripts/build/colocateOptionals.mjs`, #4286). Zonder deze afhankelijkheden
  schakelt de engine bij fouten terug naar de oorspronkelijke tekst. De resolutie van de worker is niet langer afhankelijk van
  `import.meta.url` (dit werkt niet in de zelfstandige bundel), maar is gebaseerd op de runtime-
  cwd / `argv[1]`.
- **De Caveman-taalpakketten `de` / `fr` / `ja` zijn onvolledig.** Ze bevatten regels voor `context` +
  `filler` + `structural`, maar geen `dedup`- / `ultra`-pakketten. Daardoor is de intensiteit `ultra`
  voor die talen niet sterker dan `full` (ze gebruiken uitsluitend hun eigen regels — er is geen
  stilzwijgende terugval op de Engelse `dedup`-/`ultra`-regels, die anderstalige tekst zouden verminken).
  `en` / `es` / `id` / `pt-BR` zijn volledig. Bijdragen met `dedup.json` + `ultra.json`
  voor de onvolledige pakketten zijn welkom.
- **Gestapelde telemetrie vermeldt alleen engines die compressie hebben toegepast.** Een stap in een gestapelde pipeline waarvan
  de engine wel is uitgevoerd maar 0% besparing opleverde, retourneert `stats:null` en wordt daarom niet weergegeven in
  `engineBreakdown` — niet te onderscheiden van een overgeslagen stap. Om onderscheid te maken tussen
  „uitgevoerd, 0%” en „overgeslagen” is een wijziging van het uitsplitsingsmodel nodig; dit is uitgesteld.

## Geldigmaking

De gerichte poorten voor dit gebied zijn:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-*.test.ts tests/unit/compression/pipeline-integration.test.ts tests/unit/compression/context-compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/*.test.ts tests/golden-set/*.test.ts tests/integration/compression-pipeline.test.ts tests/unit/api/compression/compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/mcpAccessibility*.test.ts
npm run typecheck:core
```
