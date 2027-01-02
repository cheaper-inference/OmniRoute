# Compression Engines (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_ENGINES.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_ENGINES.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_ENGINES.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_ENGINES.md)

---

OmniRoute-komprimering bygger på motorkontrakt. Ett läge kan köra en motor direkt
(`caveman` eller `rtk`) eller en deterministisk staplad pipeline som kör flera motorer i ordningsföljd.

## Lägen

| Läge         | Motorväg                                                                                       | Avsedd input                                       |
| ------------ | ---------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `off`        | ingen                                                                                          | Exakt snabb bevarande                              |
| `lite`       | Caveman lite hjälpare                                                                          | Alltid-på-rengöring med låg risk                   |
| `standard`   | Grottman                                                                                       | Snabbkondensering på naturligt språk               |
| `aggressive` | Grottman + history/tool sammanfattningar                                                       | Långa chattsessioner                               |
| `ultra`      | Caveman + beskärningshjälpare                                                                  | Återställning av kontextgräns                      |
| `rtk`        | RTK                                                                                            | Terminal, shell, build, test och git output        |
| `omniglyph`  | OmniGlyph                                                                                      | Kontext-som-bild på den inbyggda leverantörskabeln |
| `stacked`    | Konfigurerad pipeline. Den seedade Standard Savings-profilen använder `session-dedup -> lite`. | Blandade verktygsloggar och prosa, max besparingar |

### OmniGlyph kompressionsprofiler

`omniglyph` motorn (paketet `omniglyph`, 1.4.0 +) accepterar en namngiven semantisk profil, inställd globalt genom `omniglyph.profile` i komprimeringsinställningarna eller per steg genom den staplade pipelinens stegkonfiguration:

| Profil        | Gräns                                                                                                |
| ------------- | ---------------------------------------------------------------------------------------------------- |
| `aggressive`  | Standard. Policyn för de publicerade kvittonen mätte —-bildsystem, verktygsdokument och tät historia |
| `balanced`    | Behåller live state native, skyddar de sista 8 varven, kollapsar äldre stängd historia               |
| `coding-safe` | Behåller auktoritet, verktygsscheman och live-verktygsutdata, skyddar de senaste 12 varven           |
| `passthrough` | Rutter utan omvandling; motorn hoppas över                                                           |

Profilen är en** tak, inte ett golv** : `mergeCompressionProfileOptions` i paketet vägrar att låta en anropare åsidosätta återöppna en förlustfil profilen stängd, så en `preserveSystemPrompt: false` per steg kan inte återaktivera systemkomprimering under `coding-safe`.

Mätt på denna kodbas: `coding-safe` och `balanced` höjer `minCompressChars` till sitt maximum och behåller system, verktygsscheman och verktygsresultat inbyggda, så en session som ännu inte har samlat på sig historik stannar vid `below_min_chars` och motorn transformerar ingenting. Det är därför som standard är `aggressive` snarare än den säkraste profilen.

Paketet löser sin egen modellomfattning och profil från sin miljökonfiguration. OmniRoute delegerar aldrig beslutet: adaptern stiftar modellporten till paketets mest restriktiva omfattning, så värdmiljöinställningar kan bara begränsa godkännandelistan, aldrig bredda den förbi OmniRoute uppmätta kvitton.

## Motorregistret

Registret bor i `open-sse/services/compression/engines/registry.ts`. Motorer visar ett delat kontrakt:

- `id`: stabilt motor-ID som `caveman` eller `rtk`
- `apply(text, config)`: äldre exekveringsväg som används av staplade pipelines
- `compress(input, config)`: primär exekveringsväg som returnerar text + statistik
- `getConfigSchema()`: returnerar den JSON-Schema-liknande formen för giltig konfiguration
- `validateConfig(config)`: returnerar `{ valid, errors[] }`

Registrering använder `registerCompressionEngine(engine)` (eller `registerEngine` för avancerade fall), som anropar `assertValidEngine()` och `validateConfig(defaultConfig)` innan den accepteras. Använd `unregisterCompressionEngine(id)` för att ta bort en motor under körning.

`strategySelector.ts` registrerar de inbyggda motorerna innan kompressionen körs. Detta låter förhandsgranskning, körtidskomprimering, staplat läge, tester och framtida motorer använda samma exekveringsväg.

### MCP beskrivningskomprimering (relaterad)

Ett separat register komprimerar MCP verktygsbeskrivningsmetadata på registernivå — se `open-sse/mcp-server/descriptionCompressor.ts` och [MCP-SERVER.md](../frameworks/MCP-SERVER.md). Den återanvänder Caveman-regler men arbetar på verktygsmetadata, inte begärda nyttolaster.

### Ytterligare inbyggda motorer

Utöver Caveman, RTK och LLMLingua-2 skickar registret flera specialiserade förlustfria/strukturella motorer (används av staplade pipelines, lekplatsen och tester):

| Motor         | Id               | Vad den gör                                                                                                                                                                                                                     |
| ------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CCR           | `ccr`            | Content-Compress-Retrieve (H4): ersätter stora sammanhängande textblock med innehållsadresserade referenser, så repeated/large block skickas en gång och refereras därefter.                                                    |
| fri höjd      | `headroom`       | SmartCrusher (H3 + N5): förlustfri tabellkomprimering av homogena JSON-array-nyttolaster till en kolumnär `[N rows]` form.                                                                                                      |
| jonisator     | `ionizer`        | Head/middle/tail-radsampling för mycket stora homogena block, lagrar den eliderade mitten som en CCR-innehållsadresserad referens.                                                                                              |
| session-dedup | `session-dedup`  | Innehållsadresserad deduplicering av tvärsväng (TokenMizer-inspirerad): eliminerar text som redan setts i tidigare svängar av samma session.                                                                                    |
| läs-livscykel | `read-lifecycle` | Opt-in, standard av. Komprimerar ett läsverktygsresultat till en kort stubb en gång en strikt senare Read/Write rör samma väg. Förlustig och semantisk: den skriver om ett meddelande en tidigare sväng som redan har skickats. |

**CCR retrieve-protocol instruktion (#8033):** när komprimering lämnar en markör i en begäran, i ett meddelande eller inuti en Claude `tool_result`, lägger pipelinen till en enda, idempotent systemanteckning (som leder med `[CCR protocol]` sentinel). En Claude Messages kropp får det i slutet av `system`-fältet på översta nivån; andra kroppar får ett ledande `system` meddelande. Den första markören i en konversation ändrar därför starten på prompten och kostar en prompt-cache miss. Anteckningen lär den som ringer markörens → verktygskontrakt: vad en `[CCR retrieve hash=<24hex> chars=N]` markör betyder, att hashen måste kopieras ordagrant (alla 24 hexadecken — felkopierade hash är den sannolika orsaken till att "block not found" missar), och att en `[dedup:ref sha=...]` markör betyder "titta tillbaka i historien", inte "ringa verktyget". Sedeln är injicerad** endast när uppringarens annonserade `tools[]` bevisar att den faktiskt kan nå `omniroute_ccr_retrieve`** (`callerSupportsCcrRetrieve()` in `open-sse/services/compression/engines/ccr/protocolInstruction.ts`) — en vanlig OpenAI-kompatibel anropare utan det verktyget får aldrig en instruktion att anropa något den inte kan nå. Idempotens upprätthålls genom att skanna meddelandehistoriken för vaktposten innan injicering, så flervändningsförfrågningar (som spelar om tidigare meddelanden) staplar inte sedeln en gång per tur.

### Relevans

`compressToolResults`-stegsinställningen är avstängd som standard. Denna förlustiga opt-in ger resultat för OpenAI chatten och Anthropic-verktygen endast på minst 1 000 tecken mot den senaste användarvändningen med text. Det håller resultat markerade som fel och utdata som ser ut som källkod intakt. Tomma rader, Markdown-rubriker, inline-kod, inhägnade kodblock och rader med siffror, sökvägar, URLs, felprefix, stackramar eller `key=value` par behålls utanför teckenbudgeten.

## Grottman

Caveman-läget fokuserar på semantisk kondensering av normal prosa:

- bevarar inhägnade kodblock, URLs, JSON, banor och strukturerad data; oskyddad flerradskod skyddas endast när en stor majoritet av dess rader ser ut som kod (`caveman.ts:241`)
- tar bort fyllnadsmedel, artig inramning, upprepad kontext och verbosa bindande frasering
- behåller tvivelord ("förmodligen", "jag tror det") och lämnar orden direkt efter en negation i fred, förutom artiklar och förkortningar
- stöder språkmedvetna filregelpaket i `open-sse/services/compression/rules/`
- förblir tillgänglig genom de äldre lägena `standard`, `aggressive` och `ultra`

Instrumentbrädans yta är `Dashboard -> Context & Cache -> Caveman`.

Caveman upstream rapporterar `~75%` färre output tokens, `65%` genomsnittliga output besparingar i benchmarks med ett `22-87%` intervall och ett `~46%` input-compression tool. OmniRoute använder numret på ingångssidan på Caveman när de dokumenterar staplade prompt/context besparingar; Caveman-utgångsläget förblir en separat funktion för responsbeteende.

## RTK

RTK läget fokuserar på kommando och verktygsutgång:

- upptäcker utdataklasser som `git status`, `git branch`, `git diff`, Vitest/Jest/Pytest, Cargo/Go -tester, TypeScript/Vite/Webpack builds, ESLint, npm audit/installs, Docker logs, shell `find`/`grep`, stack traces och generiska loggar
- tillämpar de inbyggda JSON -filtren från `open-sse/services/compression/engines/rtk/filters/` (kör `ls open-sse/services/compression/engines/rtk/filters/*.json | wc -l` för räkningen)
- stöder den deklarativa pipeline i RTK-stil: ANSI -stripping, ersätt, match-output-kortslutning, strip/keep -linjer, per-line trunkering, head/tail/max-line -trunkering och on-empty fallback
- stöder trust-gated projektfilter i `.rtk/filters.json` och globala filter i `DATA_DIR/rtk/filters.json`
- strippar ANSI sekvenser, framstegsbrus, upprepade rader och ohjälpsam beskrivning
- bevarar handlingsbara misslyckanden, varningar, sammanfattningar, ändrade filer och svanskontext
- bevarar körresultatlinjer (`VET_OK`, `exit code 0`, `SUCCESS`, sina egna `[rtk:...]` markörer) genom linjestadierna: endast `error`/`fail` stil diagnostik skyddades tidigare, så en inkluderingslista som matchade en `warning:` rad raderade det enda beviset på att körningen gick igenom
- kör ett filters radraderingssteg (`includePatterns` / `dropPatterns` / `collapsePatterns`) endast när kommandot har bekräftats (detektorkonfidens `>= 0.5`, eller filtrets eget kommandomönster matchat), eftersom filterval också faller tillbaka till innehållsregex och en innehållsträff är konfidens `0.25`: `cat README.md` kom tillbaka när de två `* bullet` filtren som matchade `git-branch` raderna
- eliminerar ett verktygsresultat som sammanfogar flera filer per fil (`--- path ---`, `=== path ===`, `<file path=...>`), så filer i mitten behåller sin rubrik och innehåll istället för att försvinna bakom en hel-blob head/tail cut
- kan valfritt behålla redigerad råutgång för recovery/debugging genom autentiserade hanteringsvägar

Instrumentbrädans yta är `Dashboard -> Context & Cache -> RTK`.

Driftsinformation för anpassade filter, lita på, verifiera och återställning av råutdata live i [`RTK_COMPRESSION.md`](./RTK_COMPRESSION.md).

RTK uppströms rapporterar `60-90%` besparingar för kommando-utgångskomprimering. Dess README exempel visar en 30-minuters Claude Code-session som går från `~118,000` tokens till `~23,900`, eller `79.7%` sparad.

## LLMLingua-2 (semantisk beskärning)

LLMLingua-2-läget utförs** semantisk tokenbeskärning** på prosa med hjälp av en liten ONNX-tokenklassificerare, som kompletterar de regelbaserade Caveman- och RTK-motorerna:

- komprimerar endast prosa i icke-systemmeddelanden; inhägnade kodblock och andra bevarade konstruktioner ändras aldrig
- kör `@atjsh/llmlingua-2` backend (ONNX via `@huggingface/transformers`) i en arbetstråd, så modellinferens blockerar aldrig request-händelseloopen
- är** stapelbar** (`stackPriority` 35): i en staplad pipeline körs den efter de strukturella motorerna (CCR, session-dedup, headroom, Caveman) men före `ultra`, eftersom semantisk beskärning är mest effektiv på redan strukturellt komprimerad text — t.ex. `rtk -> caveman -> llmlingua`
- **misslyckas öppnas vid något fel** (saknar valfria deps, worker spawn, modellladdning, slutledning eller timeout) → originaltexten returneras oförändrad, aldrig ett fel

Motorns plats: `open-sse/services/compression/engines/llmlingua/`. Instrumentbrädans yta är `Dashboard -> Context & Cache -> LLMLingua`.

### Modeller

Standardmodellen är**TinyBERT** (`atjsh/llmlingua-2-js-tinybert-meetingbank`, ~ 57 MB, snabb). En högre noggrannhet** BERT-bas** modell (`Arcoldd/llmlingua4j-bert-base-onnx`, ~ 710 MB) är tillgänglig via motorkonfigurationsfältet `model`. `@huggingface/transformers` laddar ner den valda modellen lätt från HuggingFace hubben till `${DATA_DIR}/models/llmlingua` vid det första samtalet (`modelStore.ts`); en `modelPath`-konfigurationsöverstyrning pekar den mot en lokal kopia istället (offline/installationer med luftgap).

### Valfria beroenden och installation på begäran

LLMLingua runtime-stacken är** frivillig** . Tre paket deklareras som `optionalDependencies` i `package.json` och behålls** extern** av produktionsbygget (`scripts/build/prepublish.ts` paketerar dem inte):

| Paket                       | Version   | Anteckningar                                 |
| --------------------------- | --------- | -------------------------------------------- |
| `@atjsh/llmlingua-2`        | `3.0.0`   | Entrépaket; förklarar de andra som jämnåriga |
| `@huggingface/transformers` | `^4.3.2`  | Laddar och kör ONNX modellen                 |
| `js-tiktoken`               | `^1.0.20` | Tokenizer                                    |

`@huggingface/transformers` delas med den lokala inbäddningsvägen och spåras även in i det fristående paketet. `@atjsh/llmlingua-2@3.0.0` pekar på den med `^4.2.0`, så den stöder inte längre Transformers.js v3. Sedan 2.0.4 kräver `@atjsh/llmlingua-2` inte längre `@tensorflow/tfjs`, vilket tog bort den största enskilda bidragsgivaren (TensorFlow.js) från SLM stacken. En standard `npm install` (dev) installerar den valfria stacken automatiskt om inte valfria beroenden utelämnas.

**Var kommer de ifrån:** den publicerade Docker bilden innehåller dessa paket. npm-paketet tar inte med dem inuti: npm installerar dem bredvid OmniRoute, om inte valfria beroenden utelämnas. En fristående build kopierar dem från roten `node_modules` när de är installerade där.

När de är frånvarande, misslyckas arbetarens beroendeport (en `@atjsh/llmlingua-2` resolve-sond i `worker.ts`) och motorn** fail-öppnar tyst** — att välja LLMLingua blir en no-op (texten returneras oförändrad, inget fel loggas). För att aktivera den i en beskuren miljö, installera den valfria stacken:

```bash
# the versions declared in package.json optionalDependencies
npm install @atjsh/llmlingua-2@3.0.0 "@huggingface/transformers@^4.3.2" "js-tiktoken@^1.0.20"
```

`@tensorflow/tfjs` borttagningen (2.0.4 +) eliminerar den tidigare dominerande ~ 800 MB-bidragsgivaren — det återstående fotavtrycket är transformers.js + onnxruntime-nodens körtider, plus TinyBERT modellen (~ 57 MB) som laddades ner vid första användningen (inte via npm).

Per miljö:

- **Dev / `npm install`** — installeras automatiskt om du inte klarat `--omit=optional` (eller `--no-optional`). Ingen åtgärd behövs.
- **Global npm install / fristående** — kör installationskommandot ovan i den installerade paketkatalogen, eller installera om utan att utelämna valfria deps.
- **Docker** — den publicerade bilden innehåller paketen, så det finns inget att installera. Modellen laddas fortfarande ner från HuggingFace Hub vid första användningen, såvida inte `modelPath` pekar på en lokal kopia.
- **VPS (PM2)** — installera i appens `node_modules`, starta sedan om processen så att arbetaren undersöker porten igen.
- **Next.js fristående (`npm run build` → `.build/next/standalone/server.js`)** . Kommandot kontrollerar inbyggda beroenden, bygger Next.js och kör sedan `scripts/build/colocate-standalone.mjs` efter att bygget har lyckats. Samlokaliseringsskriptet paketerar arbetaren med esbuild och kopierar dess valfria beroenden till det fristående trädet eftersom Next.js spåret utelämnar dem. Colocation är idempotent och motorn misslyckas när dess beroenden saknas.

**Kontrollera att den är aktiv:** med LLMLingua valt, krymper verklig prosa faktiskt (motorn slutar att misslyckas), och den första begäran utlöser modellnedladdningen till `${DATA_DIR}/models/llmlingua`. Grinden sonderar avsiktligt endast `@atjsh/llmlingua-2` — de andra peers är ESM-endast och `require.resolve` kastar på dem även när de är närvarande — så arbetaren fortfarande misslyckas-öppnar om någon peer verkligen saknas vid `import()` tidpunkten.

## Staplade rörledningar

Staplat läge kör kvalificerade steg i pipelineordning. Den seedade** Standardbesparingar** profilen använder `session-dedup -> lite`. Förlustiga steg kräver antingen en [begäran åsidosättande eller instrumentpanelen opt-in](COMPRESSION_GUIDE.md#per-request-override). För bullriga stockar blandade med utförlig prosa är ett exempel på en stack:

```txt
rtk -> caveman
```

Använd detta för kodningsagentsessioner där en prompt kombinerar kommandoutmatning med mänsklig eller assistentprosa. RTK reducerar bullriga verktygsloggar först, sedan komprimerar Caveman återstående naturliga språk.

Pipeline-stegen konfigureras med `stackedPipeline` i kompressionsinställningar eller genom kompressionskombinationer.

När båda motorerna minskar samma kvalificerade nyttolast, blir besparingar:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## MCP-filter för tillgänglighetsträd

Det smarta MCP-filtret för tillgänglighetsträd är ett komprimeringslager efter körning som tillämpas på MCP-verktygens **verktygsresultat**, inte på prompter eller kontext. Det är inriktat på de utförliga nyttolaster för tillgänglighetsträd och webbläsarögonblicksbilder som returneras av verktyg som Playwright, computer-use och MCP-servrar för webbläsarautomatisering.

### Vad det gör

1. **Borttagning av brus** — tar bort tomma generiska poster och textposter (`- generic:`, `- text: ""`)
2. **Komprimering av syskonelement** — när ≥ `collapseThreshold` (standardvärde 30) efterföljande rader är strukturella upprepningar komprimeras de till de första `collapseKeepHead` (standardvärde 10) raderna + en sammanfattning av antalet + de sista `collapseKeepTail` (standardvärde 5) raderna
3. **Bevarande av referenser** — `[ref=eXX]`-ankare som krävs av Playwright/computer-use ändras aldrig
4. **Hård trunkering** — om texten efter komprimering fortfarande överskrider `maxTextChars` (standardvärde 50 000) trunkeras den med en navigeringsanvisning så att agenten kan fortsätta arbeta

### Motorns plats

```txt
open-sse/services/compression/engines/mcpAccessibility/
  index.ts            ← startpunkt för smartFilterText()
  collapseRepeated.ts ← algoritm för komprimering av syskonelement
  constants.ts        ← DEFAULT_MCP_ACCESSIBILITY_CONFIG
```

### Konfiguration

Styrs av `compression.mcpAccessibility` i de globala inställningarna (migrering 056). Standardkonfiguration:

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

Filtret tillämpas endast på nyttolaster med verktygsresultat vars `type` är `"text"` och vars längd överskrider `minLengthToProcess`. Det påverkar inte promptkomprimering eller nyttolaster i begäranden.

### Förväntade besparingar

60–80 % för verktygsresultat med webbläsarögonblicksbilder, beroende på sidans komplexitet. Komprimeringsalgoritmen har O(n)-komplexitet räknat i antal rader och tillför försumbar latens.

### Det här filtret jämfört med komprimeringsmotorerna ovan

| Aspekt         | Caveman / RTK / Stacked           | MCP-filter för tillgänglighet          |
| -------------- | --------------------------------- | -------------------------------------- |
| Mål            | Prompter/kontext i begäranden     | MCP-verktygsresultat                   |
| Utlösare       | Inställning för komprimeringsläge | `compression.mcpAccessibility.enabled` |
| Omfattning     | Alla SSE-meddelanden              | Endast verktygsresultat                |
| Referensankare | Ej tillämpligt                    | Bevaras ovillkorligen                  |

---

## Komprimeringskombinationer

Komprimeringskombinationer är namngivna komprimeringsprofiler som kan tilldelas routningskombinationer:

- `compression_combos`: lagrar läge, pipeline, RTK-konfiguration, språkkonfiguration och standardmarkör
- `compression_combo_assignments`: mappar en komprimeringskombination till en routningskombination
- körtidsintegrationen löser en tilldelad komprimeringskombination före generiska åsidosättningar av kombinationer
- analysdata inkluderar `compression_combo_id` och `engine`

Plats i kontrollpanelen: `Dashboard -> Context & Cache -> Compression Combos`.

## Förutsättningar / operatörsguide (CCR & session-dedup)

CCR (`ccr`) och `session-dedup` ersätter eller eliminerar text och lämnar a** markör** bakom. Det här avsnittet är operatörsreferens för att koppla upp en klient, läsa de två markörerna och hämta eller diagnostisera det avlägsnade innehållet. Mekanik för varje motor täcks ovan; detta är lagret "hur kör jag det".

### Transporter och slutpunkter

MCP servern som exponerar CCR verktygen kan nås på tre sätt. Standardbasen URL är `http://localhost:20128` (`OMNIROUTE_BASE_URL`):

| Transport                              | URL / kommando                          | Anteckningar                                                                                                                        |
| -------------------------------------- | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Streambar HTTP (klient, rekommenderas) | `http://localhost:20128/api/mcp/stream` | Den slutpunkt som nuvarande MCP klienter pratar med.                                                                                |
| Legacy SSE singleton                   | `http://localhost:20128/api/mcp/sse`    | Äldre singeltransport. Det** stänger** streambara sessioner; använd `streamable-http` klienter mot `/api/mcp/stream`, inte den här. |
| stdio                                  | `omniroute --mcp`                       | För IDE MCP config som skapar processen. Det finns ingen `--dev` flagga; `omniroute --mcp` är ingångspunkten för stdio.             |

### Lagringsnivåer (det som överlever en omstart)

CCR är en** två skikt** butik, inte bara i minnet:

- **Het minnesnivå** — per block cap 2 MiB, per-principal 16 MiB, global 64 MiB. Poster som standard är 24 h TTL (max 7 dagar). Full MCP -hämtning från minnet är begränsad till 256 KiB; allt större är fortfarande tillgängligt via avstånds-/grep-lägena.
- **Slitstark SQLite tier** (`ccr_blocks`, `COMPRESSION_CCR_DURABLE_STORE`, på som standard) — backar minnesnivån så att ett block överlever LRU vräkning, en omstart eller en återhämtning som landar på en annan instans. Raden behåller blockets TTL, så ett block förbi dess TTL är borta från båda nivåerna.

Tre skydd håller den hållbara nivån avgränsad — ett block förblir endast minne när:

1. blocket är över** 512 KB** (`MAX_DURABLE_BLOCK_BYTES`);
2. körtiden är en molntid (ingen lokal disk);
3. `COMPRESSION_CCR_DURABLE_STORE=false`.

Så "blocket försvann" är inte en generell omstartshistoria: ett sub-512 KB block på en lokal körtid utan moln överlever en omstart via den hållbara nivån tills dess TTL tar slut, förutsatt att dess hållbara skrivning lyckades. Den skrivningen är bästa möjliga ansträngning och körs utanför förfrågningsvägen: den släpps medan 1 000 varaktiga skrivningar redan väntar, ett SQLite skrivfel loggas (`[ccr] durable persist failed`) och görs inte om, och en krasch innan den uppskjutna skrivningen körs förlorar det också. Ett sådant block förblir endast i minnet och försvinner efter en omstart. Se [miljöreferens](../reference/ENVIRONMENT.md) för variabeln.

### De två markörerna

| Markör                                | Menande                                                                                                                                                     | Vad modellen ska göra                                                                                                                                                                                                         |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[CCR retrieve hash=<24hex> chars=N]` | Ett stort block lagrades innehållsadresserat.                                                                                                               | Ring `omniroute_ccr_retrieve` med** 24-hex hash kopierad ordagrant** för att få tillbaka originaltexten.                                                                                                                      |
| `[dedup:ref sha=…]`                   | `session-dedup` elided text som redan skickats i en tidigare tur av samma session. Detta är en** avsiktlig tillbakablick** , inte en förlust eller ett fel. | Do** inte** ring vilket verktyg som helst och gör** inte** försök att "rekonstruera" det. Den första förekomsten av texten är den kanoniska kopian; den aktuella svängen skrivs aldrig om, den deduperas vid en senare sväng. |

`[dedup:ref]` -tillbakablicken är ett avsiktligt protokollbeslut — det finns ingen pre-send-rekonstruktion. Behandla det som "exakt den här texten fanns redan på tråden tidigare under den här sessionen."

### Kundens förutsättningar

- **Nyckel (stdio):** en stdio-anropare har ingen identitet per begäran, så den autentiserar med `OMNIROUTE_API_KEY` (inställd i MCP -serverns `env`). Utan den är den som ringer anonym och verktyg som kräver en huvudman kan försämras.
- **`tools[]` är injektionsförutsättningen.** CCR -hämtningsprotokollinstruktionen (#8033) injiceras** endast** när begärans annonserade `tools[]` bevisar att klienten faktiskt kan nå `omniroute_ccr_retrieve`. Matchningen är en efterföljande segmentmatchning avgränsad av en separator (`__`, `.`, `/`, `:`) — aldrig en blottad delsträng — så ett namnavgränsat namn som `mcp__gateway__omniroute_ccr_retrieve` räknas fortfarande. En frånvarande eller icke-matchande `tools[]` betyder att instruktionen _inte_ injiceras, av design.
- **`codemode:false` (OpenCode klienter).** OpenCode har som standard kodläge, som endast annonserar sina ursprungliga verktyg till modellen och** inte** sätt MCP verktyg på den inbyggda `tools[]` listan. Ställ in `codemode: false` på MCP serverposten så att `omniroute_ccr_*` verktygen annonseras. Detta är en** klient** inställning, inte en OmniRoute. OpenCode namnger ett verktyg `<server>_<tool>`, så en server som heter `omniroute` exponerar `omniroute_omniroute_ccr_retrieve`; `_` är en av de matchade separatorerna, så CCR instruktionen injiceras under det namnet när en begäran bär en CCR markör.
- **Rektorer.** Lagring och hämtning är isolerade per autentiserad principal (per API nyckel). En nyckel ser bara sina egna block.

### Omfattningar per verktyg

Tillämpning av räckvidden är alltid på för HTTP/SSE -anropare med snäv omfattning. `omniroute_` CCR verktygen kräver:

| Verktyg                  | Omfattning          |
| ------------------------ | ------------------- |
| `omniroute_ccr_store`    | `write:compression` |
| `omniroute_ccr_delete`   | `write:compression` |
| `omniroute_ccr_retrieve` | `read:compression`  |
| `omniroute_ccr_inspect`  | `read:compression`  |
| `omniroute_ccr_list`     | `read:compression`  |
| `omniroute_ccr_stats`    | `read:compression`  |

En saknad scope returnerar en**MCP verktygsfel resultat** (`isError: true`, inte en HTTP 403 — `403 LOCAL_ONLY` är den separata loopback route-guard auth): `Error: Insufficient MCP scopes for <tool>. Missing: <scope>.` En minimal fjärrnyckel kan hålla `mcp:connect` (godkänner `/api/mcp/` lokal-endast utskärning) plus det specifika read/write scope den behöver.

### Klientmatris

| Klient            | Transport                                    | Konfiguration att använda                                                                                                                                                                                                                                  | `tools[]` annonseras? (→ CCR instruktion injicerad)                                                                                                                       |
| ----------------- | -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude kod        | streambar-http                               | `claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream`                                                                                                                                                                          | Ja — MCP-kompatibel; injiceras.                                                                                                                                           |
| Cursor / Cline    | `stdio`** eller** `streamable-http`          | stdio: `omniroute --mcp` med `OMNIROUTE_API_KEY` i `env`; eller en fjärransluten MCP -ingång som pekar på `http://localhost:20128/api/mcp/stream` (se [Installationsguide → MCP Client Configuration](../guides/SETUP_GUIDE.md#mcp-client-configuration) ) | Ja — annonsera `omniroute_ccr_*` verktygen.                                                                                                                               |
| OpenCode          | streambar-http                               | `opencode mcp add omniroute --url http://localhost:20128/api/mcp/stream` plus `codemode: false`                                                                                                                                                            | Verktyg som endast annonseras med `codemode: false`; injiceras sedan och namnger `omniroute_omniroute_ccr_retrieve` (se [Klientförutsättningar](#client-prerequisites) ). |
| OpenAI-kompatibel | OpenAI-kompatibel HTTP (chatkompletteringar) | standard chat-completions-klient mot den OpenAI-kompatibla slutpunkten                                                                                                                                                                                     | **Aldrig** — en vanlig OpenAI-kompatibel anropare blir aldrig tillsagd att ringa verktyget, och instruktionen injiceras inte.                                             |

### Hämtningsgränser & paginering

MCP -verktygets textresultat klipps runt `mcpAccessibility.maxTextChars` (standard `50000`). En `full` -hämtning av ett block är begränsad till 256 KiB —** det finns ingen obegränsad fullständig återhämtning** . När ett blocks `chars=N` är stort, bläddra det istället för att dra det hela:

- Tumregel:**`chars > 40000` → använd en `mode`** , aldrig en bar full.
- `mode:"grep"` — regex `pattern` matchade rad för rad, upp till 1 000 matchande rader (`unique: true` tappar upprepningar), billigast för "hitta den rad jag behöver."
- `mode:"lines"` — ett 1-indexerat linjeintervall; behöver både `start` och `end`.
- `mode:"head"` / `mode:"tail"` — first/last `n` linjer.
- `mode:"stats"` — rad, tecken och byte räknas utan kroppen.

Använd `mode:"lines"` med `start`/`end` för att gå ett långt block i sidor istället för att begära allt på en gång.

### Namngivning av verktyg

Hämtningsverktyget heter för närvarande `omniroute_ccr_retrieve` ( `omniroute_` prefixet är en daterad lösning för namnkollisioner över servrar). Ett renare bounded-suffix-verktygsnamn och en fix för MCP JSON resultat trunkerad mittsträng spåras som uppströmsuppföljningar; den här sidan dokumenterar endast det aktuella, skickade beteendet.

### Sessionens livscykel

Streamable-HTTP-sessioner tar slut och servern skördar dem; vilofönstret ställs in av `OMNIROUTE_MCP_SESSION_IDLE_MS` (standard 5 minuter; hänvisas till med namn, inte ett hårdkodat värde, så den här sidan glider inte när den ändras). Symptomet på en inaktiv session är en HTTP 404 med `Unknown Mcp-Session-Id` — botemedlet är att återansluta eller starta om sessionen,** inte** för att rotera en nyckel, ändra ett omfång eller byta namn på ett verktyg.

## API-yta

| Rutt                                   | Syfte                                                                            |
| -------------------------------------- | -------------------------------------------------------------------------------- |
| `/api/settings/compression`            | Globala komprimeringsinställningar (inkluderar `mcpAccessibility`-konfiguration) |
| `/api/compression/preview`             | Förhandsgranska valfritt komprimeringsläge                                       |
| `/api/compression/language-packs`      | Lista tillgängliga Caveman-språkpaket                                            |
| `/api/context/caveman/config`          | Alias för Caveman-inställningar                                                  |
| `/api/context/rtk/config`              | RTK-standardvärden och inställningar                                             |
| `/api/context/rtk/filters`             | RTK-filterkatalog                                                                |
| `/api/context/rtk/test`                | Slutpunkt för RTK-förhandsgranskning/test                                        |
| `/api/context/rtk/raw-output/[id]`     | Autentiserad återställning av maskerad råutdata                                  |
| `/api/context/combos`                  | CRUD för komprimeringskombinationer                                              |
| `/api/context/combos/[id]/assignments` | CRUD för tilldelningar av routningskombinationer                                 |
| `/api/context/analytics`               | Alias för komprimeringsanalys                                                    |

Hanteringsrutter kräver hanteringsautentisering eller policykontroller för API-nycklar.

## MCP-verktyg

Komprimering exponerar fem MCP-verktyg:

| Verktyg                             | Omfattning          | Syfte                                     |
| ----------------------------------- | ------------------- | ----------------------------------------- |
| `omniroute_compression_status`      | `read:compression`  | Inställningar, analysdata, cachestatistik |
| `omniroute_compression_configure`   | `write:compression` | Uppdatera globala inställningar           |
| `omniroute_set_compression_engine`  | `write:compression` | Ange läge och valfri pipeline             |
| `omniroute_list_compression_combos` | `read:compression`  | Lista komprimeringskombinationer          |
| `omniroute_compression_combo_stats` | `read:compression`  | Läs analysdata för kombinationer/motorer  |

## Omfattning och undantag

**Inbäddningar komprimeras aldrig.** `open-sse/handlers/embeddings.ts` anropar aldrig någon
komprimeringsmotor – innehållet i begäran/svaret skickas direkt till exekveraren utan ändringar.
Detta är strukturellt i dag (inbäddningar och chattkompletteringar har separata hanterare), inte en
körtidskontroll, men det innebär att risken för vektorförvrängning i #8034 inte har någon exponeringsyta
i inbäddningsflödet.

**Undantagsfilter per modell/slutpunkt (#8034).** För chattkompletteringar kan en operatör ange
modell-id:n/`provider/model`-mål som aldrig får komprimeras – en skyddsmekanism som är användbar om
komprimering senare kopplas närmare ett flöde intill inbäddningar, och generellt användbar
för alla modeller där en exakt byte-för-byte-prompt är viktig (deterministiska utvärderingar, cachekänsliga
prefix osv.).

- Inställningsfält: `exclusions?: string[]` i den globala komprimeringskonfigurationen
  (`GET`/`PUT /api/settings/compression`), beständigt lagrad via det befintliga `key_value`-namnområdet för komprimering
  (`src/lib/db/compression.ts`) – ingen ny tabell.
- Flik i kontrollpanelen: **Dashboard → Compression → Exclusions**
  (`/dashboard/compression/exclusions`).
- Mönstersyntax: `*` är det enda jokertecknet. Alla andra reguljära uttrycks metatecken i ett mönster
  escapes före matchning, så `gpt-5.6` matchar endast den bokstavliga strängen, aldrig `gpt-5x6`
  (ReDoS-säkert, begränsat, inga nästlade kvantifierare). Mönster matchas skiftlägesokänsligt mot
  både modell-id:t och den sammansatta strängen `provider/model` – `gpt-5-6`, `openai/gpt-5-6`
  och `openai/*` fungerar alla, och enbart `*` undantar varje modell.
- Matchning: `isCompressionExcluded()` / `normalizeCompressionExclusions()` i
  `open-sse/services/compression/exclusions.ts`. `chatCore.ts` kontrollerar det undantagna målet
  direkt efter att komprimeringsinställningarna har lösts, **innan någon motor körs**, och behandlar en matchning
  exakt som om komprimering vore globalt inaktiverad – innehållet i begäran är bevisligen
  byte-identiskt. Överhoppningen registreras via `writeCompressionSkip(..., "excluded")` för
  synlighet i analysdata.
- Standardvärde (tom/saknad lista): identiskt med beteendet före #8034 – ingenting undantas.

## Kända begränsningar

- **LLMLingua-2 (SLM) kräver samlokaliserade valfria beroenden.** Workern körs endast i en
  produktionsbuild när `@atjsh/llmlingua-2` + peer-beroenden är samlokaliserade i
  `dist/node_modules` (se `scripts/build/colocateOptionals.mjs`, #4286). Utan dem
  tillämpar motorn en fail-open-strategi (returnerar originaltexten). Worker-upplösningen är inte längre beroende av
  `import.meta.url` (det fungerar inte i det fristående paketet) — den förankras i körningens
  cwd / `argv[1]`.
- **Caveman-språkpaketen `de` / `fr` / `ja` är ofullständiga.** De innehåller regler för `context` +
  `filler` + `structural`, men inga paket för `dedup` / `ultra`, så intensiteten `ultra` är
  inte starkare än `full` för dessa språk (de använder endast sina egna regler — det finns ingen
  tyst återgång till de engelska reglerna för `dedup`/`ultra`, vilket skulle förvanska utländsk text).
  `en` / `es` / `id` / `pt-BR` är kompletta. Bidrag med `dedup.json` + `ultra.json`
  för de ofullständiga paketen välkomnas.
- **Stackad telemetri listar endast motorer som utförde komprimering.** Ett steg i en stackad pipeline vars
  motor kördes men gav 0 % besparing returnerar `stats:null` och visas därför inte i
  `engineBreakdown` — det går inte att skilja från ett steg som hoppades över. Att skilja
  ”kördes, 0 %” från ”hoppades över” skulle kräva en ändring av nedbrytningsmodellen och har skjutits upp.

## Godkännande

De fokuserade portarna för detta område är:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-*.test.ts tests/unit/compression/pipeline-integration.test.ts tests/unit/compression/context-compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/*.test.ts tests/golden-set/*.test.ts tests/integration/compression-pipeline.test.ts tests/unit/api/compression/compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/mcpAccessibility*.test.ts
npm run typecheck:core
```
