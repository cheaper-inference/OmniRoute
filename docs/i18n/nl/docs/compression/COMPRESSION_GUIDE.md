# 🗜️ Prompt Compression Guide — OmniRoute (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_GUIDE.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_GUIDE.md)

---

> De besparingen zijn afhankelijk van de engine en de in aanmerking komende inhoud in elk verzoek. Zie het [README compressieoverzicht](../../README.md#save-1595-tokens--automatically).

<a id="enable-and-verify-compression"></a>

## Schakel compressie in en verifieer deze

1. Open** Dashboard → Context →-instellingen** . Snelle compressie en de motor schakelt het schip uit. Schakel snelle compressie in en selecteer vervolgens de gewenste motoren. Selecteer bijvoorbeeld** Uitvoer van responstool** voor ondersteunde toolresultaten op de Responses API, of**RTK** voor luidruchtige opdrachtuitvoer.
2. Rekening** Effectieve pijplijn** voor wat een gewoon verzoek zal gebruiken. Standaard gebruiken gewone verzoeken het veilige plan totdat de operator zich aanmeldt. Schakel in** Sta verliesgevende compressie toe zonder clientheader** wanneer u geconfigureerde stappen met verlies wilt uitvoeren zonder elke client te wijzigen. U kunt dit beleid instellen voordat u compressie inschakelt. Wanneer stappen met verlies zijn toegestaan, kan Lite eerdere toolresultaten standaard afkappen tot 2.000 tekens. Om de afkapping van Lite uit te schakelen, opent u de Lite-pagina en schakelt u deze uit** Lange gereedschapsresultaten proactief afkappen** .
3. Stuur een aanvraag met passende inhoud en controleer** Dashboard → Analytics → Compressie** . Een korte melding of een gereedschapsresultaat dat de motor beschermt, bespaart mogelijk niets, zelfs niet als de motor draait.** Effectieve pijplijn** vertelt u welke motoren zijn geselecteerd; Analytics vertelt u wat ze hebben bespaard. Voor een HTTP verzoek identificeert de `X-OmniRoute-Compression` antwoordheader, indien aanwezig, de geselecteerde modus en bron.

**Upgraden vanaf 3.8.56:** Die release vereist een [client-override](#per-request-override) voor stappen met verlies, zelfs als de schakelaars zijn ingeschakeld. In 3.8.57 is de opt-in voor het dashboard standaard uitgeschakeld, dus bestaande installaties met compressie- en lossy-engines die al zijn geselecteerd, blijven het veilige plan gebruiken voor gewone verzoeken na het upgraden totdat een operator zich omdraait** Sta verliesgevende compressie toe zonder clientheader** op. Sites die de compressie uitgeschakeld laten, worden niet beïnvloed.

## Overzicht

OmniRoute past de geselecteerde promptcompressiepijplijn toe** voor** verzoeken stroomopwaarts verzenden.

```
Client Request
  → Master switch or API key disables compression? → Skip compression
  → Select a plan from request, key, route, profile, or default settings
  → Client opt-in required but missing? → Use the safe plan
  → Selected Compression Mode
    → Off: No compression
    → Lite: Safe whitespace/formatting cleanup (~15%)
    → Standard: Caveman-speak filler removal (~30%)
    → Aggressive: History aging + summarization (~50%)
    → Ultra: Heuristic pruning + code-block thinning (~75%)
    → RTK: Command-aware terminal/tool-output filtering (60-90% upstream range)
    → Stacked: Ordered multi-engine pipeline, usually RTK then Caveman (78-95% eligible range)
  → Compressed Request → Provider
```

---

## Compressiemodi

### Uit

Er wordt geen compressie toegepast. Alle berichten komen onveranderd door.

### Lite-modus (~ 15% besparing, < 1 ms latentie)

Lite voert de opmaak op en kan eerdere toolresultaten afkappen wanneer `compressToolResults` is ingeschakeld. Het veilige plan draait Lite met `compressToolResults: false` en behoudt letterlijk de unieke tooluitvoer.

| Techniek                 | Beschrijving                                                                                 |
| ------------------------ | -------------------------------------------------------------------------------------------- |
| `collapseWhitespace`     | Voeg opeenvolgende lege regels en volgspaties samen                                          |
| `dedupSystemPrompt`      | Verwijder dubbele systeemberichten                                                           |
| `compressToolResults`    | Kap eerdere toolresultaten af tot de Lite-limiet wanneer stappen met verlies zijn toegestaan |
| `removeRedundantContent` | Strip herhaalde instructies                                                                  |
| `replaceImageUrls`       | Verkort base64-beeldgegevens URIs                                                            |

**Beste voor:** Altijd actief gebruik, veiligheidskritische workflows.

### Standaardmodus (~ 30% besparing)

Geïnspireerd door [Caveman](https://github.com/JuliusBrussee/caveman) verwijdert — vulwoorden en uitgebreide frasering met behoud van de betekenis:

- Verwijdert vulwoorden ("alsjeblieft", "eigenlijk", "eigenlijk")
- Verkort uitgebreide zinnen ("om" → "te", "als gevolg van" → "omdat")
- Verwijdert beleefde kaders ("Ik vroeg me af of je kon...", "Zou het mogelijk zijn om...")
- Houdt twijfelachtige woorden ("waarschijnlijk", "ik denk dat") vast, omdat door ze te verwijderen een gok als een feit wordt vermeld
- 30 + regex-regels afgestemd op coderingsprompts

**Beste voor:** Dagelijkse codeerworkflows, kostenbewuste teams.

### Agressieve modus (~ 50% besparing)

Slim geschiedenisbeheer voor lange sessies:

- **Bericht veroudering** — oudere berichten worden geleidelijk gecomprimeerd
- **Compressie van gereedschapsresultaten** — lange gereedschapsuitgangen afgekapt of weggelaten (first/last lijnen, match-line filtering, JSON sleutelverdichting)
- **Structurele integriteitsbewakers** — zorgt ervoor dat `tool_use` + `tool_result` paren consistent blijven
- **Contextvensterbewustzijn** — respecteert tokenlimieten per model

**Beste voor:** Uitgebreide foutopsporingssessies, grote codebases.

### Ultra-modus (~ 75% besparing)

Maximale compressie voor token-kritieke scenario's:

- **Heuristisch snoeien** — score-gebaseerde token-snoei van proza
- **Structuurbehoud** — omheinde codeblokken, inline code, URLs en identifiers zijn letterlijk tombstoned en opnieuw gestikt, nooit gesnoeid
- **Optioneel SLM niveau** — een klein lokaal model kan het snoeien verfijnen indien geconfigureerd
- Onafhankelijk van de agressieve modus: er wordt geen berichtveroudering, compressie van toolresultaten of de fallback-samenvatting uitgevoerd (alleen een storing op de SLM-laag kan een fallback-pass via agressief leiden)

**Beste voor:** Wanneer u herhaaldelijk contextlimieten bereikt.

### RTK modus (60-90% stroomopwaarts bereik)

RTK modus is geoptimaliseerd voor uitgebreide tooluitvoer die verschijnt in codeeragentsessies:

- Detecteert command/output klassen zoals `git status`, `git diff`, `git log`, testrunners, TypeScript/Vite/Webpack builds, ESLint/Biome/Prettier, npm audit/installs, Docker logs, infra-uitvoer en generieke shell-uitvoer
- Past JSON-filterpakketten van `open-sse/services/compression/engines/rtk/filters/` toe
- Importeert RTK TOML schema v1-filters uit project- of globale `filters.toml` bestanden, met inline-testvalidatie en trust-gating voor projectbestanden
- Wordt geleverd met 56 ingebouwde filters met inline verificatiemonsters
- Verwijdert ANSI-besturingsreeksen, voortgangsbalken, herhaalde regels en niet-bruikbare ruis
- Behoudt fouten, fouten, waarschuwingen, gewijzigde bestanden, samenvattingen en de staart van lange uitvoer
- Ondersteunt trust-gated projectfilters, globale filters en optioneel geredigeerd herstel van onbewerkte uitvoer

**Beste voor:** Agentsessies met transcripties van shell, build, test, git, grep en bestandsuitvoer.

### Gestapelde modus (78-95% geschikt bereik)

In de gestapelde modus worden meerdere motoren achter elkaar uitgevoerd. De ingebouwde** Standaard besparingen** profiel begint met `session-dedup → lite`. Een voorbeeldstapel voor luidruchtige tooluitvoer en uitgebreid proza is:

```txt
RTK -> Caveman
```

Die volgorde houdt terminal/tool uitvoer eerst compact en past vervolgens semantische condensatie van Caveman toe op de resterende prompt in natuurlijke taal. Gestapelde pijplijnen kunnen globaal worden geconfigureerd of via compressiecombo's die zijn toegewezen aan routeringscombo's.

**Beste voor:** Gemengde context met grote toollogboeken plus menselijke instructies of assistent-samenvattingen.

---

## Stroomopwaartse spaarwiskunde

OmniRoute documenteert compressiebesparingen uit twee bronnen: benchmarks van upstream-projecten en OmniRoute's eigen motorsamenstelling.

| Bron       | Stroomopwaarts README nummer dat hier wordt gebruikt                                                                       |
| ---------- | -------------------------------------------------------------------------------------------------------------------------- |
| Holbewoner | `~75%` minder uitvoertokens, `65%` benchmark gemiddelde uitvoerbesparingen, `22-87%` bereik en `~46%`-invoercompressietool |
| RTK        | `60-90%` besparingen op commando-uitvoer; voorbeeldsessie `~118,000 -> ~23,900` tokens, of `79.7%` opgeslagen (`~80%`)     |

Voor overlappende tool/context payloads stapelt het voorbeeld van RTK en Caveman de motoren:

```txt
RTK -> Caveman
```

De gecombineerde besparingen zijn multiplicatief en niet additief:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

Dat `78-95%` nummer is van toepassing wanneer zowel RTK als Caveman dezelfde input/context payload kunnen verminderen. De uitvoermodus voor de reactie van Caveman is afzonderlijk: indien ingeschakeld, gebruik Caveman's eigen outputbesparingen (`65%` gemiddelde, `~75%`-kop, `22-87%`-bereik). De totale factuurbesparing is afhankelijk van uw prompt/output mix.

### Wat ‘in aanmerking komen’ eigenlijk betekent

Het bereik van 15-95% is reëel, maar geldt alleen voor** overbodig of uitgebreid** inhoud — herhaalde foutregels, een buildlogboek dat dezelfde waarschuwing spamt, een te grote `grep` /file-read dump. Dat doet het** niet** betekent dat elk verzoek zoveel bespaart.

Empirisch geverifieerd (`tests/unit/compression/stacked-compression-tool-result-savings.test.ts`): een `stacked` (RTK + Caveman) loopt tegen een `tool_result`-blok met antropische vorm met 300 geproduceerde identieke foutlijnen** 95,93% tokenbesparingen / 96,26% karakterbesparingen** — vierkant in het geadverteerde bereik. Maar dezelfde pijplijn die tegen normale, niet-redundante tooluitvoer (een schone `grep` matchlijst, een kort gelezen bestand, gewone gesprekstekst) correct produceert** bijna nul besparingen** , omdat er niets repetitiefs hoeft te worden verwijderd en `validateCompression()` (`validation.ts`) weigert een herschrijving te verzenden die codeblokken, URLs, koppen, versies of ALL-CAPS constante ID's zou verwijderen of wijzigen.

Dit is te verwachten, veilig gedrag, geen bug: een codeersessie die voornamelijk bestanden reads/greps, zal een bescheiden totale besparing opleveren, zelfs als de compressie volledig is ingeschakeld, terwijl een sessie die een falende lus of een spraakmakende linter tegenkomt, het volledige bereik van 78-95% op dat verkeer zal zien. Gebruik niet het lage totale besparingspercentage van een enkele sessie, omdat bewijscompressie verkeerd is geconfigureerd — Controleer eerst of de onderliggende tooluitvoer daadwerkelijk overbodig was.

---

## Visualisatie van tokenbesparingen

```
Zonder compressie: 47K tokens naar LLM verzonden
Met Lite:          40K tokens verzonden          (15% bespaard — veilig, altijd actief)
Met Standard:      33K tokens verzonden          (30% bespaard — regels voor holbewonerstaal)
Met Aggressive:    24K tokens verzonden          (50% bespaard — veroudering + samenvatting)
Met Ultra:         12K tokens verzonden          (75% bespaard — heuristisch snoeien)
Met RTK:           19K-5K tokens verzonden       (60-90% bespaard op opdracht-/tooluitvoer)
Met Stacked:       10K-2.5K tokens verzonden     (geschikt RTK+Caveman-bereik van 78-95%)
```

---

## Configuratie

### Dashboard

Open** Context** in het dashboard:

- **Holbewoner** —-modusselectie, taalpakketten, preview en algemene standaardinstellingen
- **RTK** — command-filter preview, RTK-veiligheidsinstellingen en filtercatalogus
- **Compressie combo's** — benoemde motorpijplijnen toegewezen aan routeringscombinaties
- **Instellingen** — hoofdschakelaar, motorselectie, opt-in voor compressie met verlies en automatische triggerdrempel

### Overschrijven per combinatie

In** Dashboard → Context → Compressiecombinaties** , wijs een compressiecombo toe aan een routeringscombo:

```txt
Combo: "free-tier-fallback"
  Compression Combo: "coding-agent-stack"
  Pipeline: RTK -> Caveman
  Targets:
    1. if/kimi-k2.7-code
    2. if/qwen3.8-max-preview
```

Hierdoor kunt u gestapelde compressie gebruiken op free/coding providers terwijl u de Lite-modus behoudt op betaalde abonnementen.

Deze toewijzing "Per-Combo Override" is een ander besturingselement dan de** routing-combo-compressiemodus** override (Default/Off/Lite/Standard/Aggressive/Ultra/Codex Reacties — het veldschema accepteert ook `rtk`, `stacked` en `omniglyph`) — die override kiest geen benoemde compressie-combo-pijplijn; het stelt alleen het `compressionMode` veld in dat door `resolveCompressionPlan` wordt geraadpleegd. Het kan worden ingesteld op de combokaart (`Dashboard → Combos`) of, sinds #6760, per routeringscombo in de lijst "Toewijzen aan routering" op `Dashboard → Context & Cache → Compression Combos`, direct naast het hierboven gedocumenteerde selectievakje voor pijplijntoewijzing. Beide oppervlakken blijven bestaan via hetzelfde `PUT /api/combos/{id}` eindpunt.

### Overschrijving per verzoek

Laat `x-omniroute-compression` weg om het geconfigureerde plan te gebruiken, waarbij stappen met verlies worden overgeslagen, tenzij de operator zich heeft aangemeld. Verzend de header om het plan voor een HTTP-verzoek te overschrijven, of op de Codex Responses WebSocket-handshake om de overschrijving in te stellen voor elke inschakeling van die verbinding. De globale en per-toets uit-schakelaars zijn nog steeds van toepassing; een header kan de compressie niet weer inschakelen. Een sleutel met een expliciete enginelijst beperkt de engine die de aanvraag kan gebruiken.

| Waarde        | Effect                                                                                                          |
| ------------- | --------------------------------------------------------------------------------------------------------------- |
| `off`         | Geen compressie voor dit verzoek.                                                                               |
| `default`     | Het van het paneel afgeleide standaardprofiel (negeert het actieve profiel). Verliezende motoren blijven uit.   |
| `safe`        | Gebruik het geconfigureerde plan zonder verliesgevende stappen.                                                 |
| `allow-lossy` | Bewaar het operatorplan van dit verzoek, inclusief samenvattingen, relevantiefilters en stijlherschrijvingen.   |
| `engine:<id>` | Een enkele engine indien ingeschakeld, bijvoorbeeld `engine:rtk`. Dit is de opt-in per verzoek voor die engine. |
| `<combo>`     | Een benoemde combo, eerst gematcht op naam (niet hoofdlettergevoelig) en vervolgens op id.                      |

`x-omniroute-compression: engine:codex-responses` selecteert bijvoorbeeld het ingeschakelde** Uitvoer van responstool** motor. `x-omniroute-compression: allow-lossy` behoudt het geconfigureerde plan. Namen in de kale modus, zoals `standard` zijn geen selectors tenzij een opgeslagen compressieprofiel die naam heeft. Niet-herkende waarden worden genegeerd, zodat de aanvraag het geconfigureerde beleid volgt.

Wanneer een verliesgevende standaard, automatische trigger of routeringsoverschrijving wordt gedowngraded, houdt OmniRoute de herkende verliesvrije stappen uit de geconfigureerde gestapelde pijplijn op orde. Het valt alleen terug op `session-dedup → lite` als er geen geconfigureerde verliesloze stap overleeft.

Het paneel Instellingen** Effectieve pijplijn** preview toont het plan voor gewone verzoeken en, indien geconfigureerd, een afzonderlijk plan voor verzoeken die voldoen aan de drempel voor automatisch activeren.

Het toegepaste plan wordt teruggekaatst in de `X-OmniRoute-Compression: <mode>; source=<source>`-antwoordheader, waarbij `<source>` een van de `request-header`, `api-key`, `routing-override`, `active-profile`, `auto-trigger`, `default` of `off` is.

### API

```bash
# Get compression settings
curl http://localhost:20128/api/settings/compression

# Enable compression and allow Responses Tool Output on ordinary requests
curl -X PUT http://localhost:20128/api/settings/compression \
  -H "Content-Type: application/json" \
  -d '{"enabled":true,"allowLossyByDefault":true,"engines":{"codex-responses":{"enabled":true}}}'

# Preview a specific RTK/stacked payload
curl -X POST http://localhost:20128/api/compression/preview \
  -H "Content-Type: application/json" \
  -d '{"mode":"rtk","messages":[{"role":"tool","content":"npm test output here"}]}'

# List RTK filter packs
curl http://localhost:20128/api/context/rtk/filters

# Test RTK directly with optional command metadata
curl -X POST http://localhost:20128/api/context/rtk/test \
  -H "Content-Type: application/json" \
  -d '{"command":"npm test","text":"FAIL tests/example.test.ts\nError: boom"}'
```

---

## Wat wordt beschermd

De compressie-engine **behoudt altijd:**

- ✅ Codeblokken (omheind en inline)
- ✅ URL's en bestandspaden
- ✅ JSON-structuren en gestructureerde gegevens
- ✅ Identificatoren en beschermde technische tokens
- ✅ Wiskundige uitdrukkingen
- ✅ Definities van tool-/functieaanroepen
- ✅ Systeemprompts (in lite-modus)

RTK-raw-outputherstel maskeert veelvoorkomende API-sleutels, bearer-tokens, Slack-tokens, AWS-toegangssleutels,
wachtwoorden, tokens en geheimen voordat er iets wordt opgeslagen.

---

## Compressiestatistieken

Elk gecomprimeerd verzoek bevat statistieken in de serverlogboeken:

```json
{
  "originalTokens": 47200,
  "compressedTokens": 40120,
  "savingsPercent": 15.0,
  "techniquesUsed": ["collapseWhitespace", "dedupSystemPrompt"],
  "mode": "lite",
  "engine": "caveman",
  "compressionComboId": "coding-agent-stack",
  "durationMs": 0.8,
  "rtkRawOutputPointers": []
}
```

---

## Faseroadmap

| Fase    | Modi                                                                                                                                                | Status         |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| Fase 1  | Uit, Lite                                                                                                                                           | ✅ Uitgebracht |
| Fase 2  | Standard, Aggressive, Ultra                                                                                                                         | ✅ Uitgebracht |
| Fase 3  | RTK, Stacked, Compression Combos                                                                                                                    | ✅ Uitgebracht |
| Fase 4  | Output Styles, SLM-tier Ultra, evaluatieframework                                                                                                   | ✅ Uitgebracht |
| Fase 4C | Adaptief contextbudget ("regelaar") — rekenengine + API (`contextBudget` op `PUT /api/settings/compression`) + dashboardbesturing voor modus/beleid | ✅ Uitgebracht |

---

## Dankwoord

De compressieregels van de Standard-modus zijn geïnspireerd op **[Caveman](https://github.com/JuliusBrussee/caveman)** van **[JuliusBrussee](https://github.com/JuliusBrussee)** (⭐ 51K+) — het virale project "why use many token when few token do trick". Caveman rapporteert `~75%` minder outputtokens, een gemiddelde outputbesparing van `65%` in benchmarks, een outputbereik van `22-87%` en een tool voor inputcompressie van `~46%`.

De RTK-modus is geïnspireerd op **[RTK - Rust Token Killer](https://github.com/rtk-ai/rtk)** van **[RTK AI](https://github.com/rtk-ai)** — het krachtige project voor compressie van opdrachtoutput voor terminal-, build-, test-, git- en tooloutputfiltering. RTK rapporteert een besparing van `60-90%`, waarbij de voorbeeldsessie in de README een besparing van `~80%` laat zien.

---

## Geavanceerde compressiesystemen

Naast de zeven hierboven beschreven modi (de bron accepteert ook `codex-responses` en `omniglyph` modi, die in deze handleiding niet worden behandeld), behandelen de secties hieronder functies die binnen of naast deze modi werken: Tool Result Compression en Progressive Aging zijn stappen 1 en 2 van de agressieve engine (Agressieve modus en een `aggressive` stap van een gestapelde pijplijn), de Stacked Pipeline is hoe de Stacked-modus werkt, Cache-Aware Compression downgradet `aggressive` en `ultra` naar `standard` voor caching providers terwijl compressie is ingeschakeld, en Caveman Output Mode en Output Styles zijn opt-in systeemprompt-instructies, standaard uitgeschakeld, die de uitvoer van het model vormgeven in plaats van het verzoek te comprimeren.

### Cachebewuste compressie

Sommige providers (zoals Anthropic met prompt caching) ondersteunen** snel cachen** , waarmee ze delen van de prompt in de cache kunnen opslaan om de kosten en latentie te verminderen. Wanneer caching is ingeschakeld, kan agressieve compressie daadwerkelijk plaatsvinden** pijn doen** prestaties omdat het de in de cache opgeslagen tokens verandert, waardoor de cache ongeldig wordt.

De `cachingAware.ts` module lost dit op door** cachingcontext detecteren** En** het aanpassen van de compressiestrategie** overeenkomstig.

#### Hoe het werkt

1. **Cachingcontext detecteren** — Scant de hoofdtekst van het verzoek op `cache_control`-markeringen
2. **Identificeer cachingproviders** — Controleert of de doelprovider caching ondersteunt
3. **Strategie aanpassen** — Downgradet `aggressive`/`ultra` naar `standard` voor cachingproviders
4. **Systeemprompt overslaan** — Systeemprompts worden meestal in de cache opgeslagen, dus comprimeer ze niet

De strategiehelper retourneert ook een `deterministicOnly` vlag, maar de planbouwer gebruikt alleen de strategie — niets stroomafwaarts leest vandaag de vlag.

#### Codevoorbeeld

```ts
import {
  detectCachingContext,
  getCacheAwareStrategy,
} from "@omniroute/open-sse/services/compression/cachingAware";

const body = {
  model: "anthropic/claude-sonnet-4.5",
  messages: [{ role: "user", content: "Hello" }],
  cache_control: { type: "ephemeral" }, // ← Cache marker
};

const ctx = detectCachingContext(body, { provider: "anthropic" });
// → { hasCacheControl: true, provider: "anthropic", targetFormat: null, isCachingProvider: true }

const strategy = getCacheAwareStrategy("aggressive", ctx);
// → { strategy: "standard", skipSystemPrompt: true, deterministicOnly: true }
```

#### Wanneer te gebruiken

Cachebewuste compressie is dat wel** altijd aan** — geen configuratie nodig. Het treedt in werking wanneer compressie is ingeschakeld en de doelprovider prompt caching ondersteunt (Anthropic, OpenAI, enz.); expliciete `cache_control` markeringen zijn niet vereist — alleen een cachingprovider activeert de downgrade, en markers alleen doen dat nooit (markeringsdetectie voedt cachetelemetrie, niet de strategiebeslissing).

OpenRouter geldt alleen als cachingprovider voor `anthropic/*` modellen: verzoeken behouden de `cache_control` breekpunten die de client heeft verzonden (maximaal 4) en de bewaker beschermt het voorvoegsel, terwijl elke andere OpenRouter familie (`openai/`, `google/`, `qwen/`, ...) gestript en onbewaakt blijft.

#### Stabiliteit van het voorvoegsel (rollende breekpunten)

Een provider matcht een in de cache opgeslagen voorvoegsel op inhoud, niet op basis van waar het breekpunt — zit, maar het breekpunt bepaalt welk voorvoegsel in de cache wordt opgeslagen** helemaal niet** . Wanneer een cliënt zijn breekpunt elke beurt verplaatst (Claude Code markeert het voorlaatste bericht), produceert een transformatie die zich anders gedraagt op een gemarkeerd blok een lichaam waarvan de eerste berichten veranderen naarmate de markering verdergaat. De provider matcht dan alleen tot aan het laatste breekpunt dat nog steeds overeenkomt met — meestal de systeemprompt —, en factureert alles daarna opnieuw.

Compressie moet daarom a blijven** pure functie van de inhoud** : `cache_control` is metadata die onaangeroerd wordt doorgevoerd, nooit een reden om een blok over te slaan. Deze regel is bindend voor de per-bericht-engines; `session-dedup` (inhoud is deze sessie al verzonden), `read-lifecycle` (pas nadat een latere read/write hetzelfde pad raakt) en progressieve veroudering (draaiafstand) zijn geen functies van het bericht alleen, daarom staan deze id's buiten de deterministische memo-witte lijst (`open-sse/services/compression/resultMemo.ts:59`). `open-sse/services/compression/engines/rtk/index.ts` comprimeert een gemarkeerde `tool_result` precies zoals een ongemarkeerde om deze reden (regressie: `tests/unit/compression/rtk-cache-control-preserve.test.ts`), en de live zone (`liveZone.ts`) dwingt dezelfde regel één niveau hoger af door een bevroren, byte-stabiel voorvoegsel opnieuw te gebruiken en alleen de markeringen van het huidige verzoek te overlappen.

### Progressief ouder worden

Bij lange gesprekken worden veel berichtenwisselingen verzameld, maar oudere gesprekken worden minder relevant. De `progressiveAging.ts` module** degradeert berichten op basis van de beurtafstand** (afstand gemeten vanaf het einde van het gesprek). Met de verzonden standaardwaarden (`verbatim: 2, light: 2, moderate: 3`):

- **Laatste 2 beurten (afstand ≤ 2)** : Letterlijk bewaard
- **Afstand 3** : Caveman-compressie (verwijdering van vulmiddel)
- **Afstand 4 +** : Assistent-berichten samengevat; gebruikersberichten teruggebracht tot de eerste regel, met een maximum van 120 tekens; andere rollen onaangeroerd. Systeemprompts, reeds verouderde berichten en het laatste gebruikersbericht worden altijd woordelijk weergegeven, ongeacht de afstand. Er wordt niets meteen weggelaten, en de `light` band is onbereikbaar met de standaardwaarden (`light` is gelijk aan `verbatim`).

#### Codevoorbeeld

```ts
import { applyAging } from "@omniroute/open-sse/services/compression/progressiveAging";

const messages = [
  { role: "system", content: "You are a helpful assistant" },
  { role: "user", content: "What is 2+2?" },
  { role: "assistant", content: "4" },
  // ... 50 more turns ...
];

const { messages: aged, saved } = applyAging(messages, {
  verbatim: 3, // last 3 turns: verbatim
  light: 8, // distance <= 8: lite compression
  moderate: 20, // distance <= 20: caveman compression
  fullSummary: 5, // required by the type, not read by the banding code
  // distance > 20: summarized (assistant) / first line kept (user)
});

// saved = number of tokens saved
```

#### Wanneer te gebruiken

Progressief ouder worden wel** altijd aan** voor `aggressive` modus — is dit stap 2 van `compressAggressive()`. Ultra-modus voert het niet uit. Het is vooral effectief voor:

- Langdurige codeersessies
- Meerdaagse gesprekken
- Agentische workflows met veel tooloproepen

### Holbewoner-uitvoermodus

Caveman-uitvoermodus voegt toe** systeempromptinstructies** die het model zelf om beknopte uitvoer vragen — het `lite`-niveau vraagt om beknopte antwoorden die volledige zinnen bevatten, `full` vraagt het om "kort te reageren als een slimme holbewoner", en `ultra` vraagt om telegrafische uitvoer; instructies vragen alleen maar, ze kunnen het niet garanderen. Verzoeken ontvangen ze via `applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`): `open-sse/handlers/chatCore.ts` lost eerst de selectie op met de back-compat shim (`resolveOutputStyleSelection()` in `open-sse/services/compression/outputStyles/backCompat.ts`), die, terwijl `outputStyles` leeg is, een ingeschakelde `cavemanOutputMode` toewijst aan de `terse-prose` uitvoerstijl op `cavemanOutputMode.intensity` (zie Back-compat hieronder); een niet-lege `outputStyles` selectie wordt gebruikt zoals hij is, en `cavemanOutputMode.enabled` en `intensity` hebben dan geen effect, terwijl de `autoClarity` schakelaar nog steeds van toepassing is. `outputMode.ts` bevat de instructieteksten (`CAVEMAN_INSTRUCTION_BY_LANGUAGE`), de content bypass en de plaatsingshulp die injection gebruikt; zijn eigen `applyCavemanOutputMode()` injector heeft geen productie-caller.

#### Hoe het werkt

Deze modus comprimeert de invoer niet. Het voegt een instructieblok toe aan de systeemprompt (zie Hoe injectie werkt hieronder), en elke invoercompressiemodus die voor het verzoek is geselecteerd, wordt daarna nog steeds uitgevoerd op de body die nu het blok draagt. Voorafgaand aan de gedeelde grenzenclausule waarmee elk niveau eindigt, luidt het Engelse `full` niveau:

> "Reageer bondig als een slimme holbewoner. Laat artikelen vallen (a/an/the), filler (just/really/basically/actually/simply), beleefdheden, hedging. Fragmenten OK. Korte synoniemen (groot, niet uitgebreid, oplossing niet implementeren). Houd alle technische inhoud, code, fouten, URLs, identifiers exact."

Dit werkt vooral goed voor:

- Codegeneratie (terseruitvoer = minder tokens)
- Snelle vraag-en-antwoordsessie (geen uitgebreide uitleg nodig)
- Batchverwerking (maximaliseer de doorvoer)

#### Wanneer te gebruiken

Caveman-uitvoermodus is** aanmelden** . Als compressie is ingeschakeld (`enabled: true`, de hoofdschakelaar op de pagina Compressie-instellingen), zet u deze aan met `cavemanOutputMode.enabled`; `intensity` kiest `lite`, `full` of `ultra`:

```json
{
  "enabled": true,
  "cavemanOutputMode": {
    "enabled": true,
    "intensity": "full"
  }
}
```

Een compressiecombo** Uitvoermodus** toggle (`outputMode`, level in `outputModeIntensity`) stelt dezelfde schakelaar in voor de verzoeken waarop combo van toepassing is, en de `omniroute_set_compression_engine` MCP tool schrijft dit via zijn booleaanse `outputMode` argument. Een niet-lege `outputStyles` selectie heeft voorrang op deze schakelaar. In het dashboard schakelt u de** Kort proza** output style injecteert hetzelfde blok (zie Output Styles hieronder).

### Uitvoerstijlen (catalogus)

Caveman-uitvoermodus hierboven is de** verouderd pad met één stijl** . Fase 4 generaliseerde het in een catalogus van samenstelbare uitvoerstijlen: `OUTPUT_STYLE_CATALOG` in `open-sse/services/compression/outputStyles/catalog.ts`. Elke stijl is een systeemprompt-instructie die het model zelf om goedkopere uitvoer vraagt; stijlen kunnen samen worden ingeschakeld en worden in catalogusvolgorde geïnjecteerd.

| Stijl                                    | `id`            | Wat het doet                                                                                                                                                                                                                                               | Instructie talen                              |
| ---------------------------------------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Kort proza                               | `terse-prose`   | Laat filler/articles/hedging vallen; houd de technische inhoud exact. Dezelfde tekst als de oude uitvoermodus van de holbewoner (waarnaar wordt verwezen, niet opnieuw getypt).                                                                            | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Minder code                              | `less-code`     | YAGNI ladder: kleinste werkverandering, geen ongevraagde abstracties.                                                                                                                                                                                      | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Paardenstaart (luie senior ontwikkelaar) | `ponytail`      | "De beste code is de code die nooit is geschreven": hergebruik > herschrijven, hoofdoorzaak > symptoom, kortste werkende diff.                                                                                                                             | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Ik heb ADHD (eerst actie)                | `i-have-adhd`   | Eerst actie (command/path/snippet vóór proza), genummerde begrensde stappen, ONE concrete volgende stap, geen preamble/recap/closers. Overgenomen van [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) (MIT).                                   | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Antislip UI filter                       | `antislop-ui`   | Elke visuele techniek moet een doeltest doorstaan (hiërarchie, identiteit, leesbaarheid); geen standaard gradients/glass/glow, afgedekt palet, geen sjabloonlay-outs. Beide antislop-stijlen voegen een no-dead-controls / no-fabricated-claims-grens toe. | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Antislop-kopie en menselijk filter       | `antislop-copy` | Specifieke kopie (geen em-streepje, generieke CTAs, buzzwords, chatbot-sluiters, verzonnen feiten) plus mensenregels: WCAG AA contrast, zichtbare focus, toetsenbordbereik, empty/loading/error-statussen, mobiele reflow.                                 | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Kort CJK (文言)                          | `terse-cjk`     | `full`/`ultra` antwoord in Klassiek Chinees (文言); `lite` vraagt alleen om korte antwoorden, zonder functiewoorden, beleefdheden of verfraaiing.                                                                                                          | zh (locale-gated, zie hieronder)              |

Elke stijl heeft drie intensiteitsniveaus — `lite`, `full`, `ultra` — en elk niveau eindigt met de gedeelde grenzenclausule (`SHARED_BOUNDARIES` in `outputMode.ts`), die codeblokken, bestandspaden, opdrachten, fouten en URLs exact houdt. De teksten `terse-prose` en `terse-cjk` niveau voegen identificatiegegevens toe aan die lijst.

`terse-cjk` is op twee plaatsen locale-gated naar `zh`. Op de pagina Compressie-instellingen wordt de rij alleen weergegeven als de UI-taal van het dashboard Chinees is (`zh-CN` of `zh-TW`), en `applyOutputStyles()` injecteert deze alleen als de opgeloste taal van het verzoek (zie Taalselectie hieronder) `zh` is. Het verbergen van de rij wist een opgeslagen `terse-cjk` selectie niet: de instellingen API accepteert elke stijl-ID, en het opslaan van andere stijlen op de pagina behoudt deze. Op verzoekstijd is de `applyOutputStyles()` taalcontrole de enige locale-poort.

#### Hoe injectie werkt

`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) lost de selectie op aan de hand van de catalogus (onbekende id's en niet-overeenkomende stijlen met locale worden verwijderd, nooit een fout; een selectie die naar geen stijl wordt omgezet, laat de hoofdtekst ongewijzigd, overgeslagen als `no_styles`), voegt de geselecteerde instructies samen in catalogusvolgorde, voegt de grensclausule toe** eenmaal** (plus de veiligheidsclausule, `SAFETY_BOUNDARIES` of de vertaling ervan, wanneer `less-code` of `ponytail` is geselecteerd), en start het blok met een enkele idempotentiemarkering (`[OmniRoute Output Styles]`), dus opnieuw toepassen is een no-op. Wanneer de opgeloste taal (zie Taalselectie hieronder) een vertaling heeft, wordt de gelokaliseerde instructie geïnjecteerd in plaats van het Engels.

De idempotentiecontrole wordt uitgevoerd voordat de inhoud wordt omzeild. Als de `[OmniRoute Output Styles]` markering al verschijnt in het `system`-veld op het hoogste niveau, een systeembericht met tekenreeksinhoud, of het veld Reacties `instructions` voor het overeenkomstige verzoekformaat, blijft de hoofdtekst ongewijzigd als `already_applied`. De** Automatische helderheidsbypass** toggle (`cavemanOutputMode.autoClarity`, standaard aan) controleert menselijke gebruikerstekst op veiligheid, onomkeerbare actie, verduidelijking of volgordegevoelige trefwoorden. Het slaat assistent-antwoorden en tooluitvoer over en gebruikt `<system-reminder>` segmenten in gebruikerstekst. De originele herinneringstekst bereikt nog steeds het model. Standaard beslist de nieuwste menselijke tekst bij elke beurt. Als `cavemanOutputMode.cacheStableDecision` is ingeschakeld (standaard uitgeschakeld; stel dit in via `PUT /api/settings/compression`), laat een verzoek waarvan het doel promptcaching ondersteunt of dat een cachemarkering draagt, de eerste menselijke prompt de keuze voor het gesprek bepalen. Latere tekstprompts behouden dan hetzelfde systeemvoorvoegsel en de bestaande veiligheidsgrenzen van de stijl. Als u Auto-Clarity uitschakelt, wordt de trefwoordcontrole overgeslagen. Verzoeken die de media verspreiden, slaan nog steeds stijlinjectie over om de multimodale basis te behouden.

Wanneer de rondweg een bocht met berichten doorlaat, gebruikt `placeSystemInstruction()` de eerste overeenkomende locatie:

1. Een leidend systeembericht met stringinhoud: het blok wordt achter de tekst toegevoegd.
2. Het `system` veld op het hoogste niveau: het blok wordt toegevoegd na de tekst van een string, of toegevoegd als een nieuw tekstblok aan een content-block-array.
3. Het eerste latere systeembericht met stringinhoud: het blok wordt achter de tekst toegevoegd.
4. Een cachebaar Claude Messages verzoek zonder systeemprompt, met `cacheStableDecision` ingeschakeld: het nieuwe `system` veld op het hoogste niveau houdt het blok in het voorvoegsel.
5. Een cachebaar Chat Completions-verzoek zonder systeemprompt, met `cacheStableDecision` ingeschakeld: een leidend systeembericht houdt het blok op dezelfde positie.
6. Voeg anders een volgsysteembericht toe. Claude translation handelt dit af volgens het systeem-turn-beleid van de route.

Voor een Responses-tekst controleert Auto-Clarity de `input` reeks of levert de menselijke gebruiker een `input` array in. Het blok wordt toegevoegd aan de `instructions` string, of wordt `instructions` als het lichaam `input` draagt en geen `instructions` string heeft. Een body zonder een string `instructions` veld, noch een string of array `input` blijft ongewijzigd en wordt overgeslagen als `no_messages`.

#### Hoe in te schakelen

In het dashboard:** Compressiecontext → Compressie-instellingen** (`/dashboard/context/settings`), Sectie Uitvoerstijlen: één rij per stijl met een on/off schakelaar en een niveaukiezer. Stijlen worden geïnjecteerd terwijl de compressie zelf is ingeschakeld (de hoofdschakelaar van de pagina, `enabled`). De** Automatische helderheidsbypass** schakelaar staat op** Holbewoner** pagina (`/dashboard/context/caveman`), in zijn** Uitvoermodus** kaart. Programmatisch blijft de compressieconfiguratie de selectie behouden als:

```json
{
  "outputStyles": [
    { "id": "i-have-adhd", "level": "full" },
    { "id": "less-code", "level": "lite" }
  ]
}
```

Back-compat: terwijl `outputStyles` leeg is, wordt de oude `cavemanOutputMode.enabled`-instelling toegewezen aan `terse-prose` op `cavemanOutputMode.intensity`. Het blok begint dan met de `[OmniRoute Output Styles]` markering, waar de oudere `applyCavemanOutputMode()` injector `[OmniRoute Caveman Output Mode]` schreef. Onder de markering komt de tekst overeen met de oude injectie in en, pt-BR, es, de, fr, it, ru, id en vi; in ja en zh staat er één extra spatie vóór de grenzenclausule. `terse-prose` vertaalt zich in pt-BR, es, de, fr, it, ru, zh, ja, id en vi, dus een verzoek waarvan de opgeloste taal `hu` is, krijgt de Engelse tekst waarin de oude injector zijn Hongaarse tekst gebruikte.

Taalselectie in uitvoerstijl (`resolveOutputStyleLanguage()` in `outputStyles/apply.ts`): met `languageConfig.enabled` ingeschakeld, bemonstert `autoDetect` menselijke gebruikerstekst uit `messages` of reacties `input` en voert de taaldetector van de Caveman-engine uit (`detectCompressionLanguage()`). Het leest de laatste tekstdragende gebruikersprompt, of de eerste op een cachebaar verzoek wanneer `cavemanOutputMode.cacheStableDecision` is ingeschakeld. De detector retourneert `zh` voor tekst met Han-tekens en zonder kana; anders retourneert het welke van `it`, `pt-BR`, `es`, `de`, `fr`, `ru`, `ja`, `hu` en `id` de meeste hintovereenkomsten heeft, en `en` wanneer geen enkele overeenkomt met — tekst die niet kan worden geclassificeerd, wordt Engels, nooit `defaultLanguage`, en `vi` wordt nooit gedetecteerd, hoewel de stijlen `vi`-tekst verzenden. Als het verzoek geen menselijke gebruikerstekst bevat, of als `autoDetect` is uitgeschakeld, is `defaultLanguage` van toepassing en vervolgens Engels. Als `languageConfig.enabled` is uitgeschakeld, is de taal — Engels, tenzij een compressiecombo van toepassing is op het verzoek (een combo die is toegewezen aan de routeringscombo van het verzoek, of de standaardcompressiecombo waar chatCore op terugvalt voor de ingebouwde gestapelde pijplijn): door een combo toe te passen wordt `languageConfig.enabled` ingeschakeld voor dat verzoek en wordt `defaultLanguage` ingesteld op basis van de taalpakketten van de combo (de opgeslagen waarde als het een van de combopakketten is, anders het eerste pakket van de combo, dat standaard `en` is), terwijl de opgeslagen waarde `autoDetect` (standaard ingeschakeld) is nog steeds van toepassing. De Caveman-invoerengine kiest de taal van het regelpakket verschillend — per tekstgedeelte en, met automatische detectie uitgeschakeld, op `enabledPacks`.

De stijl × taalmatrix wordt vastgezet door `tests/unit/compression/output-styles-i18n-matrix.test.ts`: elke catalogusstijl heeft een vermelding nodig in de `BASELINE_LANGUAGES` van de test; een stijl die niet locale-gated is, moet een pt-BR-vertaling leveren (de locale-gated `terse-cjk` is vrijgesteld van deze regel), tenzij deze wordt vermeld in `KNOWN_ENGLISH_ONLY`, die alleen stijlen kan bevatten zonder helemaal geen vertalingen — een vermelde stijl die enige vertaling heeft, slaagt niet voor de test; en een stijl faalt in de test wanneer deze een taal verliest die in `BASELINE_LANGUAGES`-invoer wordt vermeld. Zie [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md#adding-an-output-style) om een stijl toe te voegen.

### Compressie van gereedschapsresultaten

`compressToolResult()` in `open-sse/services/compression/toolResultCompressor.ts` comprimeert tool-resultaattekst met** 5 strategieën** . Het probeert ze in deze volgorde, en de eerste ingeschakelde strategie waarvan de controle overeenkomt met de inhoud bepaalt het resultaat:

1. **`fileContent`** : inhoud van 3 of meer regels waarin ten minste één regel, waarbij de voorafgaande inspringing wordt genegeerd, begint met `import`, `export`, `function`, `class`, `const`, `let`, `var` of `return` (het trefwoord plus een spatie), of met `if`, `for` of `while` gevolgd door `(` of een spatie gevolgd door `(`, behoudt de eerste 20 en laatste 5 regels, met het midden weggelaten gemarkeerd.
2. **`grepSearch`** : inhoud met ten minste één regel van de vorm `<path>:<digits>:`, waarbij de tekst vóór de eerste dubbele punt geen witruimte heeft, behoudt alleen die regels, maximaal 30, gevolgd door een telling van eventuele verdere overeenkomsten en de lijst met overeenkomende bestanden; elke andere regel valt weg. Eén zo'n regel is voldoende om de strategie te activeren, dus een logregel die begint met een tijdstempel zoals `12:30:45` telt ook.
3. **`shellOutput`** : uitvoer die een ANSI CSI reeks bevat (`ESC[` dan cijfers of puntkomma's en dan een letter, zoals in kleurcodes) of een `$` gevolgd door witruimte ergens in de tekst, verliest die reeksen (andere ontsnappingen, zoals `ESC[?25l` of een OSC-venstertitelreeks, blijven behouden) en behoudt de laatste 50 regels, met opeenvolgende herhaalde regels samengevouwen. Omdat deze controle vóór `json` en `errorMessage` wordt uitgevoerd, bereikt JSON of foutuitvoer die een dergelijke `$` bevat deze nooit terwijl `shellOutput` is ingeschakeld.
4. **`json`** : een JSON payload van meer dan 2.000 tekens die begint met `{` of `[` (na optionele witruimte) en wordt geparseerd: een array van meer dan 7 items behoudt de eerste 5 en laatste 2 items en het totale aantal, en een object behoudt de eerste 20 sleutels, waarbij elk genest object of elke arraywaarde wordt vervangen door een `{…N keys}` placeholder (voor een array is N de lengte ervan) en een `_remaining_<N>_keys` markering die de sleutels telt die voorbij de eerste 20 zijn gevallen. Scalaire waarden worden in hun geheel gekopieerd, dus een object van 20 sleutels of minder zonder geneste waarden wordt alleen opnieuw ingesprongen — een verkleind object tekens krijgt en ongewijzigd blijft.
5. **`errorMessage`** : uitvoer die, overal en in elke hoofdletter, `error:`, `error` bevat (het woord gevolgd door een spatie, zoals in `no error found`), `[error]`, `exception:`, `exception` gevolgd door een spatie, `[exception]` of `traceback` behoudt de eerste regel, de volgende 10 regels en de laatste 3, met een `… [N frames elided] …` markering in plaats van de regels ertussen. De markering verschijnt alleen als er meer dan 13 regels de eerste regel volgen, dus de foutuitvoer van 14 regels of minder wordt niet ingekort (bij 12 of 13 regels blijven de laatste 3 herhaalde regels al behouden).

Nadat een strategie overeenkomt, zelfs als er niets wordt bespaard, worden de latere strategieën niet geprobeerd. Wanneer de matchingstrategie geen geschatte tokens opslaat (lengte ÷ 4, afgerond naar boven) — bijvoorbeeld een codeachtig bestand van 25 regels of minder, of een JSON array van meer dan 2.000 tekens met 7 items of minder — behoudt de agressieve engine het oorspronkelijke toolresultaat: beide bellers (`compressAggressive()` en `compressAnthropicToolResultBlock()`) behouden het origineel wanneer `saved` 0 of lager is, terwijl `compressToolResult()` zelf nog steeds de uitvoer van die strategie retourneert. De tool-resultaatstap is niet het laatste woord: de fallback-samenvatting van de engine kan nog steeds een `tool` of `function` bericht inkorten dat langer is dan 8.192 tekens (`maxTokensPerMessage`, 2.048, maal 4).

#### Wanneer te gebruiken

Compressie van gereedschapsresultaten is stap 1 van de agressieve engine (`compressAggressive()` in `open-sse/services/compression/aggressive.ts`), dus deze draait in de agressieve modus en in een `aggressive` stap van een gestapelde pijplijn. Het comprimeert OpenAI-vormige `tool` en `function` berichten en de tekst binnen Anthropic `tool_result` blokken. Elke strategie heeft zijn eigen schakelaar onder `aggressive.toolStrategies`, die standaard allemaal aan staat. In het dashboard bevinden de schakelaars zich op de Caveman-pagina's** Geavanceerd** bekijken terwijl de compressie is ingeschakeld en de standaardmodus Agressief is.

### Gestapelde pijpleiding

De gestapelde modus wordt uitgevoerd** meerdere motoren achter elkaar** — meestal eerst RTK (60-90% besparing op gereedschapsuitvoer), daarna Caveman op de resterende tekst (~ 46% invoerbesparing). Samengesteld, dat is de** In aanmerking komend bereik van 78-95%** (zie Upstream Savings Math hierboven): `1 - (1 - 0.60..0.90) × (1 - 0.46)` gemiddeld ≈ 89%.

#### Hoe het werkt

```
Input (1000 tokens)
  → RTK (command-aware filter) → 200 tokens
    → Caveman (filler removal) → 108 tokens
  → Output (108 tokens, ~89% savings)
```

#### Wanneer te gebruiken

Gebruik de gestapelde modus voor:

- Gereedschapsintensieve workflows (agentische codering, onderzoek)
- Kostengevoelige batchverwerking
- Wanneer u maximale tokenbesparingen nodig heeft

Gestapelde pijplijnen worden geconfigureerd via de globale `stackedPipeline`-compressie-instelling, of via een benoemde compressiecombo die is toegewezen aan een routeringscombo (zie Per-Combo Override hierboven). — niet via een auto-combo `modePack` (dat veld weegt alleen de auto-combo-modelselectie opnieuw, en `stacked` is geen geldige pakketnaam).

---

## Overschrijvingen voor compressiecombo's

Je kunt de globale compressiemodus **per combo** overschrijven om het gedrag
voor verschillende gebruikssituaties nauwkeurig af te stemmen:

```json
{
  "id": "coding-combo",
  "strategy": "priority",
  "config": {
    "weights": { "taskFit": 0.5 },
    "modePack": "quality-first"
  },
  "compressionOverride": "aggressive"
}
```

Dit is nuttig voor:

- **Codeercombo's**: gebruik de modus `aggressive` voor lange sessies
- **Combo's voor snelle vragen en antwoorden**: gebruik de modus `lite` voor snelle antwoorden
- **Combo's met veel tools**: gebruik de modus `stacked` voor maximale besparingen
- **Productiecombo's**: laat de overschrijving uitgeschakeld voor cachingproviders — de altijd actieve
  cachebewuste aanpassing verlaagt `aggressive`/`ultra` automatisch naar `standard`
  (er is geen selecteerbare modus `cache-aware`)

---

## Zie ook

- [Omgevingsconfiguratie](../reference/ENVIRONMENT.md) — Omgevingsvariabelen voor compressie
- [Architectuurgids](../architecture/ARCHITECTURE.md) — Interne werking van de compressiepijplijn
- [Gebruikershandleiding](../guides/USER_GUIDE.md) — Aan de slag met compressie
- [RTK-compressie](./RTK_COMPRESSION.md) — RTK-filters, vertrouwensmodel, verificatiepoort en herstel van onbewerkte uitvoer
- [Compressie-engines](./COMPRESSION_ENGINES.md) — Caveman, RTK, stacked, API's, MCP en dashboard
- [Indeling van compressieregels](./COMPRESSION_RULES_FORMAT.md) — JSON-indeling voor regelpakketten
- [Taalpakketten voor compressie](./COMPRESSION_LANGUAGE_PACKS.md) — Taalspecifieke Caveman-regels
