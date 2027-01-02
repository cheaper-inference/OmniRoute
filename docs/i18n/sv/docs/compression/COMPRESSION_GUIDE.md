# 🗜️ Prompt Compression Guide — OmniRoute (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_GUIDE.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_GUIDE.md)

---

> Besparingar beror på motorn och det kvalificerade innehållet i varje begäran. Se [README komprimeringsöversikten](../../README.md#save-1595-tokens--automatically).

<a id="enable-and-verify-compression"></a>

## Aktivera och verifiera komprimering

1. Öppna** Dashboard → Kontext → Inställningar** . Snabb kompression och motorn stängs av. Slå på snabbkompression och välj sedan de motorer du vill ha. Välj till exempel** Responses Tool Output** för verktygsresultat som stöds på Responses API, eller**RTK** för brusig kommandoutmatning.
2. Kontrollera** Effektiv pipeline** för vad en vanlig begäran kommer att använda. Som standard använder vanliga förfrågningar den säkra planen tills operatören väljer att delta. Slå på** Tillåt komprimering med förlust utan klienthuvud** när du vill att konfigurerade förluststeg ska köras utan att ändra varje klient. Du kan ställa in den här policyn innan du aktiverar komprimering. När förluststeg tillåts kan Lite som standard trunkera tidigare verktygsresultat till 2 000 tecken. För att inaktivera Lites trunkering, öppna Lite-sidan och stäng av** Trunkera proaktivt långa verktygsresultat** .
3. Skicka en förfrågan med lämpligt innehåll och kontrollera** Dashboard → Analytics →-komprimering** . En kort uppmaning eller ett verktygsresultat som motorn skyddar kanske inte sparar någonting även när motorn går.** Effektiv pipeline** talar om vilka motorer som är valda; analytics berättar vad de sparade. För en HTTP-begäran identifierar `X-OmniRoute-Compression`-svarshuvudet, när det finns, det valda läget och källan.

**Uppgradering från 3.8.56:** Den versionen kräver en [klientöverstyrning](#per-request-override) för steg med förlust även när deras switchar är på. I 3.8.57 är instrumentpanelens opt-in av som standard, så befintliga installationer med kompressions- och förlustmotorer som redan är valda fortsätter att använda den säkra planen för vanliga förfrågningar efter uppgradering tills en operatör vänder sig** Tillåt komprimering med förlust utan klienthuvud** på. Webbplatser som lämnar komprimering av är opåverkade.

## Översikt

OmniRoute tillämpar den valda promptkomprimeringspipelinen** före** skicka förfrågningar uppströms.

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

## Kompressionslägen

### Av

Ingen komprimering tillämpas. Alla meddelanden passerar oförändrade.

### Lite-läge (~ 15% besparing, < 1ms latens)

Lite gör formateringsrensning och kan trunkera tidigare verktygsresultat när `compressToolResults` är aktiverat. Den säkra planen kör Lite med `compressToolResults: false` och bevarar unika verktygsutdata ordagrant.

| Teknik                   | Beskrivning                                                                |
| ------------------------ | -------------------------------------------------------------------------- |
| `collapseWhitespace`     | Slå samman på varandra följande tomma rader och efterföljande mellanslag   |
| `dedupSystemPrompt`      | Ta bort dubbletter av systemmeddelanden                                    |
| `compressToolResults`    | Trunkera tidigare verktygsresultat till Lite-taket när förluststeg tillåts |
| `removeRedundantContent` | Avlägsna upprepade instruktioner                                           |
| `replaceImageUrls`       | Förkorta base64-bilddata URIs                                              |

**Bäst för:** Alltid på användning, säkerhetskritiska arbetsflöden.

### Standardläge (~ 30 % besparing)

Inspirerad av [Caveman](https://github.com/JuliusBrussee/caveman) tar — bort utfyllnadsord och utförliga fraser samtidigt som betydelsen bevaras:

- Tar bort utfyllnadsord ("snälla", "i princip", "faktiskt")
- Kondenserar verbosa fraser ("för att" → "till", "som ett resultat av" → "eftersom")
- Avlägsnar artig inramning ("Jag undrade om du kunde...", "Skulle det vara möjligt att...")
- Behåller tvivelord ("förmodligen", "jag tror det"), eftersom att klippa dem anger en gissning som ett faktum
- 30 + regex-regler inställda för kodningsuppmaningar

**Bäst för:** Dagliga arbetsflöden för kodning, kostnadsmedvetna team.

### Aggressivt läge (~ 50 % besparing)

Smart historikhantering för långa sessioner:

- **Meddelande Åldrande** — äldre meddelanden komprimeras successivt
- **Verktygsresultatkomprimering** — långa verktygsutgångar trunkerade eller eliderade (first/last linjer, matchlinjefiltrering, JSON nyckelkomprimering)
- **Strukturella integritetsskydd** — säkerställer att `tool_use` + `tool_result`-par förblir konsekventa
- **Kontextfönstermedvetenhet** — respekterar tokengränser per modell

**Bäst för:** Utökade felsökningssessioner, stora kodbaser.

### Ultra Mode (~ 75% besparing)

Maximal komprimering för token-kritiska scenarier:

- **Heuristisk beskärning** — poängbaserad symbolbeskärning av prosa
- **Strukturbevarande** — inhägnade kodblock, inline-kod, URLs och identifierare gravsätts och sys om ordagrant, aldrig beskärs
- **Valfri SLM nivå** — en liten lokal modell kan förfina prune när den är konfigurerad
- Oberoende av aggressivt läge: den kör inte meddelandeåldring, verktygsresultatkomprimering eller reservsammanfattningen (endast ett SLM-nivåfel kan dirigera en reservpassering genom aggressiv)

**Bäst för:** När du träffar kontextgränser upprepade gånger.

### RTK läge (60–90 % uppströmsintervall)

RTK läget är optimerat för utförliga verktygsutdata som visas i kodningsagentsessioner:

- Upptäcker command/output klasser som `git status`, `git diff`, `git log`, testrunners, TypeScript/Vite/Webpack builds, ESLint/Biome/Prettier, npm audit/installs, Docker-loggar, infrautgång och generisk skalutgång
- Använder JSON filterpaket från `open-sse/services/compression/engines/rtk/filters/`
- Importerar RTK TOML schema v1-filter från projekt- eller globala `filters.toml` filer, med inline-testvalidering och trust-gating för projektfiler
- Skickar 56 inbyggda filter med inline verifieringsprover
- Tar bort ANSI-kontrollsekvenser, förloppsindikatorer, upprepade rader och icke-handlingsbart brus
- Bevarar fel, fel, varningar, ändrade filer, sammanfattningar och svansen av långa utdata
- Stöder tillförlitliga projektfilter, globala filter och valfri återställning av redigerad råutgång

**Bäst för:** Agentsessioner med transkript av skal, build, test, git, grep och filutdata.

### Staplat läge (78–95 % kvalificerat intervall)

Stacked mode kör flera motorer i ordning. Den inbyggda** Standardbesparingar** profilen börjar med `session-dedup → lite`. Ett exempel på stack för bullriga verktygsutdata och utförlig prosa är:

```txt
RTK -> Caveman
```

Den ordningen håller terminal/tool utgången kompakt först, sedan tillämpar Caveman semantisk kondensation på den återstående prompten på naturligt språk. Staplade pipelines kan konfigureras globalt eller genom kompressionskombinationer som tilldelas routingkombinationer.

**Bäst för:** Blandat sammanhang med stora verktygsloggar plus mänskliga instruktioner eller assistentsammanfattningar.

---

## Uppströms sparmatematik

OmniRoute dokumenterar kompressionsbesparingar från två källor: uppströms projektriktmärken och OmniRoute egen motorsammansättning.

| Källa    | Uppströms README-nummer används här                                                                                             |
| -------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Grottman | `~75%` färre output tokens, `65%` benchmark genomsnittliga output besparingar, `22-87%` range och `~46%` input compression tool |
| RTK      | `60-90%` kommando-utgång besparingar; provsession `~118,000 -> ~23,900` tokens, eller `79.7%` sparade (`~80%`)                  |

För överlappande tool/context nyttolaster staplar exemplet RTK och Caveman motorerna:

```txt
RTK -> Caveman
```

De kombinerade besparingarna är multiplikativa, inte additiva:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

Det `78-95%` talet gäller när både RTK och Caveman kan minska samma input/context nyttolast. Caveman-svarsutgångsläget är separat: när det är aktiverat, använd Cavemans egna output-besparingar (`65%` medelvärde, `~75%` headline, `22-87%` intervall). Totala faktureringsbesparingar beror på din prompt/output mix.

### Vad "berättigad" egentligen betyder

Rubrikintervallet på 15-95 % är verkligt, men det gäller bara** överflödig eller utförlig** innehåll — upprepade felrader, en bygglogg som spammar samma varning, en överdimensionerad `grep` /file-read dump. Det gör det** inte** innebär att varje förfrågan sparar så mycket.

Verifierad empiriskt (`tests/unit/compression/stacked-compression-tool-result-savings.test.ts`): en `stacked` (RTK + Caveman) som körs mot ett `tool_result`-block i antropisk form som innehåller 300 identiska fellinjer producerade** 95,93 % symbolbesparing / 96,26 % teckenbesparing** — i det annonserade intervallet. Men samma pipelinekörning mot normal, icke-redundant verktygsutdata (en ren `grep` matchningslista, en kort fil läs, vanlig konversationstext) producerar korrekt** nästan noll besparingar** , eftersom det inte finns något repetitivt att ta bort och `validateCompression()` (`validation.ts`) vägrar skicka en omskrivning som skulle ta bort eller ändra kodblock, URLs, rubriker, versioner eller ALL-CAPS konstant identifierare.

Detta är förväntat, säkert beteende, inte en bugg: en kodningssession som mestadels reads/greps clean-filer kommer att se blygsamma totala besparingar även med komprimering helt aktiverad, medan en session som träffar en misslyckad loop eller en pratsam linter kommer att se hela intervallet 78-95% på den trafiken. Använd inte en enda sessions låga samlade besparingsprocent eftersom beviskomprimering är felkonfigurerad — kontrollera om den underliggande verktygsutgången faktiskt var redundant först.

---

## Visualisering av tokenbesparingar

```
Utan komprimering: 47K tokens skickade till LLM
Med Lite:          40K tokens skickade          (15% sparat — säkert, alltid aktivt)
Med Standard:      33K tokens skickade          (30% sparat — caveman-speak-regler)
Med Aggressive:    24K tokens skickade          (50% sparat — åldrande + sammanfattning)
Med Ultra:         12K tokens skickade          (75% sparat — heuristisk beskärning)
Med RTK:           19K-5K tokens skickade       (60-90% sparat på kommando-/verktygsutdata)
Med Stacked:       10K-2.5K tokens skickade     (78-95% berättigat intervall för RTK+Caveman)
```

---

## Konfiguration

### Instrumentbräda

Öppna** Sammanhang** i instrumentpanelen:

- **Grottman** —-lägesval, språkpaket, förhandsvisning och globala standardinställningar
- **RTK** — kommando-filter förhandsgranskning, RTK säkerhetsinställningar och filterkatalog
- **Kompressionskombinationer** — namngivna motorrörledningar tilldelade routingkombinationer
- **Inställningar** — huvudströmbrytare, motorval, förlust av kompressionsopt-in och tröskel för automatisk utlösning

### Per-Combo Override

I** Dashboard → Context → Compression Combos** , tilldela en kompressionskombination till en routingkombination:

```txt
Combo: "free-tier-fallback"
  Compression Combo: "coding-agent-stack"
  Pipeline: RTK -> Caveman
  Targets:
    1. if/kimi-k2.7-code
    2. if/qwen3.8-max-preview
```

Detta låter dig använda staplad komprimering på free/coding leverantörer samtidigt som du behåller lite-läge på betalprenumerationer.

Denna "Per-Combo Override"-tilldelning är en annan kontroll än** routing-combo komprimeringsläge** åsidosätt (Default/Off/Lite/Standard/Aggressive/Ultra/Codex Responses — fältets schema accepterar också `rtk`, `stacked` och `omniglyph`) — den åsidosättningen väljer inte en namngiven kompressionskombo-pipeline; den ställer bara in `compressionMode`-fältet som konsulteras av `resolveCompressionPlan`. Det kan ställas in antingen på kombinationskortet (`Dashboard → Combos`) eller, eftersom #6760, per routingkombination i listan "Tilldela till routing" på `Dashboard → Context & Cache → Compression Combos`, precis bredvid pipeline-tilldelningskryssrutan som dokumenterats ovan. Båda ytorna kvarstår genom samma `PUT /api/combos/{id}` slutpunkt.

### Åsidosättande per begäran

Uteslut `x-omniroute-compression` för att använda den konfigurerade planen, med förluster hoppade över om inte operatören har valt in. Skicka rubriken för att åsidosätta planen för en HTTP-förfrågan, eller på Codex Responses WebSocket-handskakningen för att ställa in åsidosättningen för varje sväng på den anslutningen. De globala och per nyckel av-brytarna gäller fortfarande; en rubrik kan inte aktivera komprimering igen. En nyckel med en explicit motorlista begränsar de motorer som begäran kan använda.

| Värde         | Effekt                                                                                                 |
| ------------- | ------------------------------------------------------------------------------------------------------ |
| `off`         | Ingen komprimering för denna begäran.                                                                  |
| `default`     | Den panelhärledda standardprofilen (ignorerar den aktiva profilen). Förlustiga motorer är avstängda.   |
| `safe`        | Använd den konfigurerade planen med borttagna förluststeg.                                             |
| `allow-lossy` | Behåll denna begärans operatörsplan, inklusive sammanfattningar, relevansfilter och stilomskrivningar. |
| `engine:<id>` | En enda motor när den är aktiverad, t.ex. `engine:rtk`. Detta är opt-in per begäran för den motorn.    |
| `<combo>`     | En namngiven kombination, matchad av namn (okänslig för skiftlägen) först, sedan med id.               |

Till exempel väljer `x-omniroute-compression: engine:codex-responses` den aktiverade** Responses Tool Output** motor. `x-omniroute-compression: allow-lossy` behåller den konfigurerade planen. Kallt lägesnamn som `standard` är inte väljare om inte en sparad komprimeringsprofil har det namnet. Okända värden ignoreras, så begäran följer den konfigurerade policyn.

När en förlustlös standard, autotrigger eller åsidosättning av routing nedgraderas, håller OmniRoute ordning på de erkända förlustfria stegen från den konfigurerade staplade pipelinen. Det faller tillbaka till `session-dedup → lite` endast när inget konfigurerat förlustfritt steg överlever.

Panelen Inställningar** Effektiv pipeline** förhandsgranskning visar planen för vanliga förfrågningar och, om den är konfigurerad, en separat plan för förfrågningar som uppfyller tröskelvärdet för automatisk utlösning.

Den tillämpade planen ekas tillbaka i `X-OmniRoute-Compression: <mode>; source=<source>`-svarshuvudet, där `<source>` är en av `request-header`, `api-key`, `routing-override`, `active-profile`, `auto-trigger`, `default` eller `off`.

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

## Vad som skyddas

Komprimeringsmotorn **bevarar alltid:**

- ✅ Kodblock (inhägnade och infogade)
- ✅ URL:er och filsökvägar
- ✅ JSON-strukturer och strukturerade data
- ✅ Identifierare och skyddade tekniska token
- ✅ Matematiska uttryck
- ✅ Definitioner av verktygs-/funktionsanrop
- ✅ Systempromptar (i lite-läge)

RTK:s återställning av råutdata maskerar vanliga API-nycklar, bearer-token, Slack-token, AWS-åtkomstnycklar,
lösenord, token och hemligheter innan något sparas.

---

## Komprimeringsstatistik

Varje komprimerad begäran inkluderar statistik i serverloggarna:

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

## Fasplan

| Fas    | Lägen                                                                                                                                                      | Status      |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| Fas 1  | Off, Lite                                                                                                                                                  | ✅ Lanserad |
| Fas 2  | Standard, Aggressive, Ultra                                                                                                                                | ✅ Lanserad |
| Fas 3  | RTK, Stacked, Compression Combos                                                                                                                           | ✅ Lanserad |
| Fas 4  | Output Styles, SLM-tier Ultra, eval harness                                                                                                                | ✅ Lanserad |
| Fas 4C | Adaptiv kontextbudget ("reglage") — beräkningsmotor + API (`contextBudget` på `PUT /api/settings/compression`) + läges-/policykontroller i kontrollpanelen | ✅ Lanserad |

---

## Erkännanden

Komprimeringsreglerna för Standard-läget är inspirerade av **[Caveman](https://github.com/JuliusBrussee/caveman)** av **[JuliusBrussee](https://github.com/JuliusBrussee)** (⭐ 51K+) — det virala projektet "why use many token when few token do trick". Caveman rapporterar `~75%` färre token i utdata, en genomsnittlig besparing på `65%` i benchmark-utdata, ett intervall på `22-87%` för utdata och ett verktyg för indatakomprimering på `~46%`.

RTK-läget är inspirerat av **[RTK - Rust Token Killer](https://github.com/rtk-ai/rtk)** av **[RTK AI](https://github.com/rtk-ai)** — högprestandaprojektet för komprimering av kommandoutdata för terminal-, bygg-, test-, git- och verktygsutdatafiltrering. RTK rapporterar besparingar på `60-90%`, där exempelsessionen i dess README visar en besparing på `~80%`.

---

## Avancerade kompressionssystem

Utöver de 7 lägena som beskrivs ovan (källan accepterar även `codex-responses` och `omniglyph`-lägen, som den här guiden inte täcker), täcker avsnitten nedan funktioner som fungerar i eller vid sidan av dessa lägen: Verktygsresultatkompression och progressiv åldrande är steg 1 och 2 i den aggressiva motorn (aggressivt läge och ett `aggressive` steg i en staplad pipeline), Stacked-A-nedåtkörningen, är Stacked-A-downware. `aggressive` och `ultra` till `standard` för cachning av leverantörer medan komprimering är på, och Caveman Output Mode och Output Styles är opt-in systemprompt-instruktioner, av som standard, som formar modellens utdata istället för att komprimera begäran.

### Cache-medveten komprimering

Vissa leverantörer (som Anthropic med snabb cachelagring) stöder** snabb cachning** , vilket låter dem cache delar av prompten för att minska kostnader och latens. När cachning är aktiverad kan aggressiv komprimering faktiskt** skada** prestanda eftersom det ändrar de cachade tokens, vilket ogiltigförklarar cachen.

`cachingAware.ts` modulen löser detta genom att** upptäcka cachingkontext** och** justering av kompressionsstrategin** följaktligen.

#### Hur det fungerar

1. **Upptäck cachingkontext** — Söker igenom förfrågningstexten efter `cache_control`-markörer
2. **Identifiera caching-leverantörer** — Kontrollerar om målleverantören stöder cachelagring
3. **Justera strategi** — Nedgraderar `aggressive`/`ultra` till `standard` för cache-leverantörer
4. **Hoppa över systemprompten** — Systemuppmaningar cachelagras vanligtvis, så komprimera dem inte

Strategihjälparen returnerar också en `deterministicOnly` flagga, men planbyggaren förbrukar bara strategin — ingenting nedströms läser flaggan idag.

#### Kodexempel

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

#### När ska användas

Cache-medveten komprimering är** alltid på** — behövs ingen konfiguration. Den startar när komprimering är på och målleverantören stöder snabb cachelagring (Anthropic, OpenAI, etc.); explicita `cache_control` markörer krävs inte — en caching-leverantör ensam utlöser nedgraderingen, och markörer ensamma gör det aldrig (markördetektering matar cache-telemetri, inte strategibeslutet).

OpenRouter räknas som en caching-leverantör endast för `anthropic/*`-modeller: förfrågningar behåller `cache_control` brytpunkterna som klienten skickade (högst fyra) och guarden skyddar prefixet, medan alla andra OpenRouter familjer (`openai/`, `google/`, `qwen/`, …) förblir avskalade och obevakade.

#### Prefixstabilitet (rullande brytpunkter)

En leverantör matchar ett cachat prefix efter innehåll, inte efter var brytpunkten sitter — men brytpunkten bestämmer vilket prefix som cachelagras** alls** . När en klient flyttar sin brytpunkt varje tur (Claude Code markerar det näst sista meddelandet), producerar en transformation som beter sig annorlunda på ett markerat block en kropp vars tidiga meddelanden ändras när markören avancerar. Leverantören matchar sedan endast upp till den sista brytpunkten som fortfarande matchar — vanligtvis uppmanar systemet — och återfakturerar allt efter det.

Kompression måste därför stanna a** innehållets rena funktion** : `cache_control` är metadata som förs igenom orörd, aldrig en anledning att hoppa över ett block. Den regeln binder motorerna per meddelande; `session-dedup` (innehåll som redan har skickats den här sessionen), `read-lifecycle` (först efter att en senare read/write berör samma väg) och progressivt åldrande (svängavstånd) är inte bara funktioner för meddelandet, vilket är anledningen till att dessa ID är utanför den deterministiska memo-vitlistan (`open-sse/services/compression/resultMemo.ts:59`). `open-sse/services/compression/engines/rtk/index.ts` komprimerar en markerad `tool_result` exakt som en omarkerad av denna anledning (regression: `tests/unit/compression/rtk-cache-control-preserve.test.ts`), och livezonen (`liveZone.ts`) tillämpar samma regel en nivå upp genom att återanvända ett fryst, byte-stabilt prefix och överlagra endast den aktuella begärans markörer.

### Progressivt åldrande

Långa samtal samlar på sig många meddelandevändningar, men äldre vändor blir mindre relevanta. `progressiveAging.ts` modulen** försämrar meddelanden med svängavstånd** (avstånd mätt från slutet av samtalet). Med de levererade standardinställningarna (`verbatim: 2, light: 2, moderate: 3`):

- **Sista 2 varven (avstånd ≤ 2)** : Förvaras ordagrant
- **Avstånd 3** : Caveman-kompression (borttagning av fyllmedel)
- **Avstånd 4 +** : Assistentmeddelanden sammanfattade; användarmeddelanden reducerade till sin första rad, begränsat till 120 tecken; andra roller orörda. Systemuppmaningar, redan åldrade meddelanden och det senaste användarmeddelandet hålls alltid ordagrant oavsett avstånd. Ingenting släpps direkt, och `light` bandet går inte att nå med de levererade standardvärdena (`light` är lika med `verbatim`).

#### Kodexempel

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

#### När ska användas

Progressivt åldrande är** alltid på** för `aggressive` läge — är det steg 2 i `compressAggressive()`. Ultra-läget kör det inte. Det är särskilt effektivt för:

- Långa kodningssessioner
- Flera dagars samtal
- Agentiska arbetsflöden med många verktygsanrop

### Caveman Output Mode

Caveman utgångsläge lägger till** systemprompt instruktioner** som frågar själva modellen om kortfattad utdata — `lite`-nivån ber om kortfattade svar som håller hela meningar, `full` ber den att "svara kortfattat som smart grottman", och `ultra` ber om telegrafisk utdata; instruktioner bara frågar, de kan inte garantera det. Förfrågningar tar emot dem via `applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`): `open-sse/handlers/chatCore.ts` löser först valet med back-compat shim (`resolveOutputStyleSelection()` in `open-sse/services/compression/outputStyles/backCompat.ts`), som, medan `outputStyles` är tom, mappar en aktiverad `cavemanOutputMode` till `terse-prose`-utgångsstilen vid `cavemanOutputMode.intensity` (se Back-compat nedan); ett icke-tomt `outputStyles`-val används som det är, och `cavemanOutputMode.enabled` och `intensity` har då ingen effekt, medan dess `autoClarity` växling fortfarande gäller. `outputMode.ts` innehåller instruktionstexterna (`CAVEMAN_INSTRUCTION_BY_LANGUAGE`), innehållsförbikopplingen och placeringshjälpen som injektionen använder; sin egen `applyCavemanOutputMode()` injektor har ingen produktionsanropare.

#### Hur det fungerar

Detta läge komprimerar inte ingången. Den lägger till ett instruktionsblock till systemprompten (se Hur injektion fungerar nedan), och alla inmatningskompressionslägen som valts för begäran körs fortfarande efteråt, på kroppen som nu bär blocket. Inför klausulen om delade gränser som varje nivå slutar med, lyder den engelska `full` nivån:

> "Svara kortfattat som smart grottman. Släpp artiklar (a/an/the), filler (just/really/basically/actually/simply), trevligheter, hedging. Fragment OK. Korta synonymer (stora inte omfattande, fixa inte implementera). Behåll all teknisk substans, kod, fel, URLs, identifierare exakta."

Detta fungerar särskilt bra för:

- Kodgenerering (terserutgång = färre tokens)
- Snabba frågor och svar (inget behov av utförliga förklaringar)
- Batchbearbetning (maximera genomströmningen)

#### När ska användas

Caveman utgångsläge är** opt-in** . Med komprimering på (`enabled: true`, huvudväxeln på sidan Kompressionsinställningar), slå på den med `cavemanOutputMode.enabled`; `intensity` väljer `lite`, `full` eller `ultra`:

```json
{
  "enabled": true,
  "cavemanOutputMode": {
    "enabled": true,
    "intensity": "full"
  }
}
```

En kompressionskombo** Utgångsläge** toggle (`outputMode`, nivå i `outputModeIntensity`) ställer in samma switch för de förfrågningar som combo gäller, och `omniroute_set_compression_engine` MCP verktyget skriver det genom sitt booleska `outputMode` argument. Ett icke-tomt `outputStyles`-val har företräde framför denna switch. Aktivera i instrumentpanelen** Terse prosa** output style injicerar samma block (se Output Styles nedan).

### Output Styles (katalog)

Caveman output läge ovan är** äldre väg i singelstil** . Fas 4 generaliserade det till en katalog med komponerbara utdatastilar: `OUTPUT_STYLE_CATALOG` i `open-sse/services/compression/outputStyles/catalog.ts`. Varje stil är en systeminstruktion som ber modellen själv om billigare produktion; stilar kan aktiveras tillsammans och injiceras i katalogordning.

| Stil                                | `id`            | Vad den gör                                                                                                                                                                                                                                                 | Instruktionsspråk                             |
| ----------------------------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Terse prosa                         | `terse-prose`   | Släpp filler/articles/hedging; hålla tekniskt innehåll exakt. Samma text som det gamla grottmansutmatningsläget (referens, inte omskrivet).                                                                                                                 | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Mindre kod                          | `less-code`     | YAGNI ladder: minsta arbetsförändring, inga oönskade abstraktioner.                                                                                                                                                                                         | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Hästsvans (lat senior utvecklare)   | `ponytail`      | "Den bästa koden är koden som aldrig skrivits": återanvänd > omskrivning, rotorsak > symptom, kortaste arbetsdiff.                                                                                                                                          | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Jag har ADHD (action-first)         | `i-have-adhd`   | Handling först (command/path/snippet före prosa), numrerade avgränsade steg, ONE konkret nästa steg, ingen preamble/recap/closers. Anpassad från [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) (MIT).                                         | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Antislop UI filter                  | `antislop-ui`   | Varje visuell teknik måste klara ett syftestest (hierarki, identitet, läsbarhet); ingen standard gradients/glass/glow, begränsad palett, inga malllayouter. Båda antislopstilarna lägger till en gräns för inga döda kontroller / inga tillverkade anspråk. | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Antisladdkopia och mänskligt filter | `antislop-copy` | Specifik kopia (ingen em dash, generisk CTAs, buzzwords, chatbot closers, påhittade fakta) plus folkregler: WCAG AA kontrast, synligt fokus, tangentbordsräckvidd, empty/loading/error-tillstånd, mobil reflow.                                             | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Terse CJK (文言)                    | `terse-cjk`     | `full`/`ultra` svar på klassisk kinesiska (文言); `lite` ber bara om korta svar utan funktionsord, trevligheter eller utsmyckning.                                                                                                                          | zh (lokal gated, se nedan)                    |

Varje stil levererar tre intensitetsnivåer — `lite`, `full`, `ultra` — och varje nivå slutar med delade gränser-satsen (`SHARED_BOUNDARIES` i `outputMode.ts`), som håller kodblock, filsökvägar, kommandon, fel och URLs exakta. `terse-prose` och `terse-cjk` nivåtexterna lägger till identifierare till den listan.

`terse-cjk` är locale-gated till `zh` på två ställen. Sidan Kompressionsinställningar visar dess rad endast när instrumentpanelens UI språk är kinesiska (`zh-CN` eller `zh-TW`), och `applyOutputStyles()` injicerar det endast när begärans lösta språk (se Språkval nedan) är `zh`. Att dölja raden rensar inte ett sparat `terse-cjk`-val: inställningarna API accepterar alla stil-id, och om du sparar andra stilar på sidan behålls det. Vid begäran är `applyOutputStyles()` språkkontrollen den enda lokalporten.

#### Hur injektion fungerar

`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) löser urvalet mot katalogen (okända id och språk som inte matchar stilar tas bort, aldrig ett fel; ett urval som löser sig till ingen stil lämnar brödtexten oförändrad, hoppas över som `no_styles`), sammanfogar de valda instruktionerna i katalogordning, lägger till gränssatssatsen** en gång** (plus säkerhetssatsen, `SAFETY_BOUNDARIES` eller dess översättning, när `less-code` eller `ponytail` är vald), och startar blocket med en enda idempotensmarkör (`[OmniRoute Output Styles]`), så att återansöka är en no-op. När det lösta språket (se Språkval nedan) har en översättning, injiceras den lokaliserade instruktionen istället för engelska.

Idempotenskontrollen körs innan innehållsförbikopplingen. Om `[OmniRoute Output Styles]` markören redan visas i `system` fältet på översta nivån, ett systemmeddelande med stränginnehåll eller fältet Responses `instructions` för motsvarande begäransformat, lämnas brödtexten oförändrad som `already_applied`. De** Auto-Clarity Bypass** toggle (`cavemanOutputMode.autoClarity`, på som standard) kontrollerar mänskliga användares text för säkerhet, oåterkalleliga åtgärd, förtydligande eller ordningskänsliga nyckelord. Den hoppar över assistentsvar, verktygsutdata och utnyttjar `<system-reminder>` segment i användartext. Den ursprungliga påminnelsetexten når fortfarande modellen. Som standard avgör den senaste mänskliga texten för varje tur. Med `cavemanOutputMode.cacheStableDecision` på (av som standard; ställ in den genom `PUT /api/settings/compression`), låter en begäran vars mål stöder promptcache eller som har en cachemarkör den första mänskliga prompten ställa in valet för konversationen. Senare textuppmaningar behåller sedan samma systemprefix och stilens befintliga säkerhetsgränser. Om du stänger av Auto-Clarity hoppar du över nyckelordskontrollen. Begäranden som bär media hoppar fortfarande över stilinjektion för att bevara multimodal jordning.

När förbikopplingen släpper igenom en sväng med meddelanden, använder `placeSystemInstruction()` den första matchande platsen:

1. Ett ledande systemmeddelande med stränginnehåll: blocket läggs till efter dess text.
2. `system`-fältet på översta nivån: blocket läggs till efter texten i en sträng, eller läggs till som ett nytt textblock i en innehållsblockmatris.
3. Det första senare systemmeddelandet med stränginnehåll: blocket läggs till efter dess text.
4. En cachebar Claude Messages begäran utan en systemprompt, med `cacheStableDecision` aktiverat: det nya `system` fältet på toppnivå behåller blocket i prefixet.
5. En cachebar chattavslutningsbegäran utan systemprompt, med `cacheStableDecision` aktiverat: ett ledande systemmeddelande håller blocket på samma position.
6. Lägg annars till ett avslutande systemmeddelande. Claude translation hanterar det enligt ruttens system-sväng-policy.

För en svarskropp kontrollerar Auto-Clarity `input` strängen eller så skickar den mänskliga användaren in en `input` array. Blocket läggs till `instructions` strängen, eller blir `instructions` om kroppen bär `input` och inte har någon `instructions` sträng. En kropp med varken ett sträng `instructions`-fält eller en sträng eller array `input` lämnas oförändrad och hoppas över som `no_messages`.

#### Hur man aktiverar

I instrumentpanelen:** Kompressionskontext → Kompressionsinställningar** (`/dashboard/context/settings`), avsnittet Utdatastilar: en rad per stil med en on/off-växling och en nivåväljare. Stilar injicerar medan själva komprimeringen är på (sidans huvudväxling, `enabled`). De** Auto-Clarity Bypass** växeln är på** Grottman** sida (`/dashboard/context/caveman`), i dess** Utgångsläge** kort. Programmatiskt fortsätter komprimeringskonfigurationen valet som:

```json
{
  "outputStyles": [
    { "id": "i-have-adhd", "level": "full" },
    { "id": "less-code", "level": "lite" }
  ]
}
```

Back-compat: medan `outputStyles` är tom, mappas den äldre `cavemanOutputMode.enabled`-inställningen till `terse-prose` vid `cavemanOutputMode.intensity`. Blocket börjar sedan med `[OmniRoute Output Styles]` markören, där den äldre `applyCavemanOutputMode()` injektorn skrev `[OmniRoute Caveman Output Mode]`. Under markören matchar texten den äldre injektionen i en, pt-BR, es, de, fr, it, ru, id och vi; i ja och zh har det ett extra mellanslag före gränssatssatsen. `terse-prose` översätts till pt-BR, es, de, fr, it, ru, zh, ja, id och vi, så en begäran vars lösta språk är `hu` får den engelska texten där den äldre injektorn använde sin ungerska.

Val av utdataspråk (`resolveOutputStyleLanguage()` i `outputStyles/apply.ts`): med `languageConfig.enabled` på, samplar `autoDetect` mänsklig användartext från `messages` eller Responses `input` och kör Caveman-motorns språkdetektor (`detectCompressionLanguage()`). Den läser den senaste textbärande användarprompten, eller den första på en cachebar begäran när `cavemanOutputMode.cacheStableDecision` är på. Detektorn returnerar `zh` för text med Han-tecken och ingen kana; annars returnerar den den av `it`, `pt-BR`, `es`, `de`, `fr`, `ru`, `ja`, `hu` och `id` som har flest ledtrådsmatchningar, och `en` när ingen matchar —-text den inte kan klassificera får engelska, aldrig `defaultLanguage`, och `vi` upptäcks aldrig även om stilarna skickas med `vi`. När begäran inte har någon mänsklig användartext, eller med `autoDetect` avstängd, gäller `defaultLanguage`, sedan engelska. Med `languageConfig.enabled` av, är språket engelska — såvida inte en kompressionskombination gäller för begäran (en kombination som är tilldelad förfrågans routingkombination, eller standardkompressionskombinationen chatCore faller tillbaka till för den inbyggda staplade pipelinen): applicering av en kombination aktiverar `languageConfig.enabled` för den begäran och ställer in paketet `defaultLanguage` 's språket från det ena värdet för det. combo's packs, annars kombons första pack, som är standard på `en`), medan den sparade `autoDetect` (på som standard) fortfarande gäller. Caveman-inmatningsmotorn väljer sitt regelpaketspråk olika — per textdel och, med autodetektering av, gated på `enabledPacks`.

Stilen × språkmatrisen är fäst av `tests/unit/compression/output-styles-i18n-matrix.test.ts`: varje katalogstil behöver en post i testets `BASELINE_LANGUAGES`; en stil som inte är lokalstyrd måste skicka en pt-BR-översättning (den lokalstyrda `terse-cjk` är undantagen från denna regel) såvida den inte är listad i `KNOWN_ENGLISH_ONLY`, som endast kan innehålla stilar utan översättning alls — en listad stil som har någon översättning misslyckas i testet; och en stil misslyckas i testet när den tappar ett språk som dess `BASELINE_LANGUAGES`-post listar. För att lägga till en stil, se [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md#adding-an-output-style).

### Verktygsresultatkomprimering

`compressToolResult()` i `open-sse/services/compression/toolResultCompressor.ts` komprimerar verktygsresultattext med** 5 strategier** . Den provar dem i denna ordning, och den första aktiverade strategin vars kontroll matchar innehållet avgör resultatet:

1. **`fileContent`**: content of 3 or more lines in which at least one line, ignoring leading indentation, starts with `import`, `export`, `function`, `class`, `const`, `let`, `var` or `return` (the keyword plus a space), or with `if`, `for` or `while` followed by `(` or a space followed by `(`, keeps its first 20 and last 5 lines, with the elided middle marked.
2. **`grepSearch`** : innehåll med minst en rad av formen `<path>:<digits>:`, där texten före det första kolonet inte har något blanksteg, behåller endast dessa rader, högst 30, följt av en räkning av eventuella ytterligare matchningar och listan över matchade filer; varannan rad tas bort. En sådan rad räcker för att utlösa strategin, så en loggrad som börjar med en tidsstämpel som `12:30:45` räknas också.
3. **`shellOutput`** : utdata som innehåller en ANSI CSI sekvens (`ESC[` sedan siffror eller semikolon sedan en bokstav, som i färgkoder) eller en `$` följt av blanksteg var som helst i texten förlorar dessa sekvenser (andra escapes, som `ESC[?25l` eller en OSC fönstertitelsekvens, behålls) och behåller sina senaste 50 rader upprepade, med konsekventa rader. Eftersom den här kontrollen körs före `json` och `errorMessage`, JSON eller felutgång som innehåller en sådan `$` dem aldrig medan `shellOutput` är på.
4. **`json`** : en JSON nyttolast över 2 000 tecken som börjar med `{` eller `[` (efter valfritt blanksteg) och analyserar sammanfattas: en array med mer än 7 objekt behåller sina första 5 och sista 2 objekt och dess totala antal, och ett objekt behåller sina första 20 nycklar, med varje kapslat objekt eller ett arrayvärde som ersätts av en `{…N keys}` platshållare och (för ett zq-värde) `_remaining_<N>_keys` markör som räknar nycklarna som fallit förbi de första 20. Skalära värden kopieras hela, så ett objekt med 20 nycklar eller färre utan några kapslade värden dras bara in igen — en minifierad får tecken och förblir oförändrad.
5. **`errorMessage`** : utdata som innehåller, var som helst och oavsett skiftläge, `error:`, `error` (ordet följt av ett mellanslag, som i `no error found`), `[error]`, `exception:`, `exception` följt av ett mellanslag, `[exception]` eller `traceback` behåller sin första rad, de nästa 10 raderna och de sista 3, med en `… [N frames elided] …` markör mellan dem. Markören visas endast när fler än 13 rader följer den första raden, så felutmatning på 14 rader eller färre förkortas inte (vid 12 eller 13 rader har de sista 3 upprepade raderna redan sparats).

Efter att en strategi matchar, även en som inte sparar något, prövas inte de senare strategierna. När matchningsstrategin inte sparar några uppskattade tokens (längd ÷ 4, avrundat uppåt) — till exempel en kodliknande fil på 25 rader eller färre, eller en JSON array över 2 000 tecken med 7 objekt eller färre — behåller den aggressiva `compressToolResult()` det ursprungliga verktygsresultatet: båda anroparna (`compressAggressive()` och `compressAnthropicToolResultBlock()` är stilla under `saved` ) returnerar den strategins resultat. Verktygsresultatsteget är inte sista ordet: motorns reservsammanfattning kan fortfarande förkorta ett `tool` eller `function` meddelande längre än 8 192 tecken (`maxTokensPerMessage`, 2 048, gånger 4).

#### När ska användas

Verktygsresultatkompression är steg 1 i den aggressiva motorn (`compressAggressive()` i `open-sse/services/compression/aggressive.ts`), så den körs i aggressivt läge och i ett `aggressive` steg i en staplad pipeline. Den komprimerar `tool` och `function` meddelanden i OpenAI-form och texten inuti Anthropic `tool_result` blocken. Varje strategi har sin egen switch under `aggressive.toolStrategies`, allt på som standard. I instrumentpanelen finns omkopplarna på Caveman-sidan** Avancerad** visa medan komprimering är på och standardläget är Aggressivt.

### Staplad rörledning

Det staplade läget körs** flera motorer i följd** — vanligtvis RTK först (60-90 % besparing på verktygsutmatning), sedan Caveman på den återstående texten (~ 46 % ingångsbesparing). Sammansatt, det är** 78–95 % kvalificerat intervall** (se Upstream Savings Math ovan): `1 - (1 - 0.60..0.90) × (1 - 0.46)` är i genomsnitt ≈ 89%.

#### Hur det fungerar

```
Input (1000 tokens)
  → RTK (command-aware filter) → 200 tokens
    → Caveman (filler removal) → 108 tokens
  → Output (108 tokens, ~89% savings)
```

#### När ska användas

Använd staplat läge för:

- Verktygstunga arbetsflöden (agentkodning, forskning)
- Kostnadskänslig batchbearbetning
- När du behöver maximala tokenbesparingar

Staplade pipelines konfigureras genom den globala `stackedPipeline` komprimeringsinställningen, eller genom en namngiven kompressionskombination som tilldelas en routingkombination (se Per-Combo Override ovan) — inte genom en auto-combo `modePack` (det fältet väger bara om auto-combo modellval, och `stacked` är inte ett giltigt paketnamn).

---

## Åsidosättningar för komprimering per kombination

Du kan åsidosätta det globala komprimeringsläget **per kombination** för att finjustera beteendet
för olika användningsfall:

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

Detta är användbart för:

- **Kodningskombinationer**: Använd läget `aggressive` för långa sessioner
- **Snabba fråge- och svarskombinationer**: Använd läget `lite` för snabba svar
- **Verktygsintensiva kombinationer**: Använd läget `stacked` för maximala besparingar
- **Produktionskombinationer**: lämna åsidosättningen avstängd för leverantörer med cachning — den ständigt aktiva
  cachemedvetna justeringen nedgraderar automatiskt `aggressive`/`ultra` till `standard`
  (det finns inget valbart `cache-aware`-läge)

---

## Se även

- [Miljökonfiguration](../reference/ENVIRONMENT.md) — Miljövariabler för komprimering
- [Arkitekturguide](../architecture/ARCHITECTURE.md) — Komprimeringspipelinens interna funktion
- [Användarguide](../guides/USER_GUIDE.md) — Kom igång med komprimering
- [RTK-komprimering](./RTK_COMPRESSION.md) — RTK-filter, tillitsmodell, verifieringsspärr och återställning av rådatautdata
- [Komprimeringsmotorer](./COMPRESSION_ENGINES.md) — Caveman, RTK, stacked, API:er, MCP och instrumentpanel
- [Format för komprimeringsregler](./COMPRESSION_RULES_FORMAT.md) — JSON-format för regelpaket
- [Språkpaket för komprimering](./COMPRESSION_LANGUAGE_PACKS.md) — Språkspecifika Caveman-regler
