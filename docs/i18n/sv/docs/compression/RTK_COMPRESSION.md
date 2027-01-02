# RTK Compression (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

RTK-komprimering är OmniRoutes kommandomedvetna komprimeringsmotor för terminal- och verktygsutdata. Den är
utformad för sessioner med kodningsagenter där den största delen av kontexttillväxten kommer från testloggar, byggutdata,
brus från pakethanterare, skalsessioner, Docker-utdata, git-utdata och stackspårningar.

RTK kan köras direkt med `defaultMode: "rtk"` eller som det första steget i en staplad pipeline, vanligtvis:

```txt
rtk -> caveman
```

Den ordningen komprimerar först brusig maskinutdata och låter sedan Caveman kondensera återstående prosa.

RTK:s uppströmsprojekt rapporterar besparingar på `60-90%` för kommandoutdata. Exempelsessionen i dess README går från
`~118,000` standardtoken till `~23,900` RTK-token, vilket innebär en besparing på `79.7%` (`~80%`). OmniRoute använder
det uppströmsgenomsnittet för beräkningen av staplade besparingar med Caveman-indatakomprimering:

```txt
RTK-genomsnitt: 80% besparing
Caveman-indata: 46% besparing
Staplat:        1 - (1 - 0.80) * (1 - 0.46) = 89.2% besparing
Intervall:      1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## Vad den komprimerar

Den inbyggda katalogen levereras för närvarande med 56 filter fördelade på dessa kategorier:

| Kategori  | Exempel                                                       |
| --------- | ------------------------------------------------------------- |
| `git`     | `git status`, `git branch`, `git diff`, `git log`             |
| `test`    | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, Cargo-tester   |
| `build`   | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx |
| `package` | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler |
| `shell`   | `ls`, `find`, `grep`, generiska skalloggar                    |
| `docker`  | `docker ps`, Docker-loggar                                    |
| `infra`   | Terraform, OpenTofu, `systemctl status`                       |
| `generic` | JSON-utdata, stackspårningar, generisk fallback för utdata    |

Detektorn i `open-sse/services/compression/engines/rtk/commandDetector.ts` klassificerar utdata
innan filtervalet. Filter kan även matcha på kommandomönster eller utdata-regex när en
kommandoklass inte räcker till.

## Filtermatchning

RTK läser in filter i följande ordning:

1. Projektfilter från `.rtk/filters.toml` och `.rtk/filters.json`, endast när de är betrodda.
2. Globala filter från `DATA_DIR/rtk/filters.toml` och `DATA_DIR/rtk/filters.json`.
3. Inbyggda filter från `open-sse/services/compression/engines/rtk/filters/`.

Inom samma omfång har RTK TOML schema v1-filter företräde framför OmniRoute JSON-filter. TOML-
`match_command`-uttryck kontrolleras före matchning av kommandotyp, så att ett importerat kommandospecifikt
filter kan åsidosätta ett bredare filter inom det omfånget. Projektomfånget har fortfarande företräde framför det globala
omfånget, oavsett filformat.

Projektfilter kräver avsiktligt förtroende eftersom regexfilter kan ändra hur verktygsutdata
visas för agenter. En projektfilterfil godtas när något av följande gäller:

- `rtkConfig.trustProjectFilters` är `true`.
- `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1` är inställd.
- `.rtk/trust.json` innehåller den matchande SHA-256-hashen för projektfilterfilen.

Exempel på förtroendefil:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

Hasharna är separata: `filtersSha256` betror `.rtk/filters.json`, medan `filtersTomlSha256`
betror `.rtk/filters.toml`. Om någon av filerna redigeras ogiltigförklaras endast dess egen förtroendepost. Globala filer
installeras av administratörer och använder det befintliga förtroendebeteendet för globala filter.

Anpassade filter kan vara ett filterobjekt eller en array med filterobjekt. Ogiltiga anpassade filter
hoppas över och rapporteras av diagnostiken i `/api/context/rtk/filters`. Ogiltiga inbyggda filter orsakar omedelbart fel.

## Kompatibilitet med RTK TOML-schema v1

OmniRoute kan tolka, validera, testa och installera deklarativa filterfiler som använder RTK TOML-schema v1.
De fält som stöds är `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty` och integrerade tester med `[[tests.<filter>]]`.
Okända fält, ogiltiga eller osäkra reguljära uttryck, samtidiga regler för borttagning och bevarande, filer över
1 MiB samt referenser till okända filter avvisas. En fil vars integrerade tester misslyckas kan
valideras för inspektion men kan inte installeras eller läsas in. Fel vid inläsning av anpassade filer
fortsätter att vara fail-open: den ogiltiga filen hoppas över och de återstående filtren fortsätter att fungera.

OmniRoute tar emot verktygsutdata efter att klienten redan har samlat in dem, så `filter_stderr = true`
kan inte påverka processens insamling. Fältet accepteras utan någon effekt och valideringen returnerar en varning.
Detta beskrivs avsiktligt som **kompatibilitet med RTK TOML-schema v1**, inte fullständig kompatibilitet
med den körbara RTK-filen, shell-hookar, Rust-kommandoimplementationer eller dess trust store-layout.

Instrumentpanelens avancerade RTK-vy accepterar inklistrad eller uppladdad TOML. Valideringen är skrivskyddad.
Installationen skriver atomärt till `DATA_DIR/rtk/filters.toml` med restriktiva behörigheter och uppdaterar
den aktiva filterkatalogen utan omstart. För att ersätta en befintlig fil krävs en uttrycklig bekräftelse med `overwrite`,
och `DATA_DIR/rtk/filters.toml.bak` skapas först.

## Filter-DSL

Filter använder JSON-schemat som beskrivs i [Format för komprimeringsregler](./COMPRESSION_RULES_FORMAT.md).
Vid körning tillämpas dessa steg i följande ordning:

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> drop/include lines
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

Viktiga fält:

| Fält                         | Syfte                                                                   |
| ---------------------------- | ----------------------------------------------------------------------- |
| `rules.stripAnsi`            | Ta bort terminalens färg-/kontrollsekvenser före matchning              |
| `rules.filterStderr`         | Normalisera vanliga stderr-prefix före matchning/filtrering             |
| `rules.replace`              | Tillämpa ordnade ersättningar med reguljära uttryck                     |
| `rules.matchOutput`          | Returnera en kompakt sammanfattning när utdata matchar ett känt villkor |
| `rules.matchOutput[].unless` | Hoppa över genvägen när ett fel-/misslyckandemönster förekommer         |
| `rules.dropPatterns`         | Ta bort brusiga rader                                                   |
| `rules.includePatterns`      | Prioritera åtgärdsbara rader                                            |
| `rules.collapsePatterns`     | Slå samman upprepade matchande rader                                    |
| `rules.deduplicate`          | Valfritt per filter: slå samman på varandra följande dubblettrader      |
| `rules.truncateLineAt`       | Unicode-säker trunkering per rad                                        |
| `rules.onEmpty`              | Reservmeddelande om alla rader filtreras bort                           |
| `tests[]`                    | Integrerade exempel som används av verifieringsspärren                  |

Inbyggda filter förväntas innehålla integrerade `tests[]`-exempel. Anpassade filter bör också innehålla
dem, särskilt när de delas mellan projekt.

## Raddubblettborttagning (två lager)

RTK slår samman dubblettrader i två oberoende lager:

1. **`deduplicate` per filter (valfritt, standardvärde `false`).** Ett filter kan ange `rules.deduplicate: true`
   för att slå samman identiska efterföljande rader _i filtrets matchade utdata_, före trunkering.
   Detta körs i `lineFilter.ts`. För äldre filter aktiveras det automatiskt när filtret definierar
   `collapsePatterns`. Schema: `deduplicate: z.boolean().default(false)` i
   `open-sse/services/compression/engines/rtk/filterSchema.ts`.
2. **Motoromfattande `deduplicateThreshold` (standardvärde `3`).** När alla filter har körts slår motorn samman
   alla sekvenser med `>= deduplicateThreshold` identiska efterföljande rader i hela resultatet
   (`deduplicateRepeatedLines`, tillämpas i `engines/rtk/index.ts`). Värdet begränsas till 2–100 vid
   normalisering.

Passet per filter körs först (inuti filtret), och det motoromfattande passet körs sist (på den sammanfogade
utdatan), så de kan kombineras utan dubbelräkning.

## Radgruppering (`enableGrouping`)

När `rtkConfig.enableGrouping` är `true` (standardvärde `false`) kör RTK ytterligare ett `groupSimilarLines`-pass
på resultatet efter dubblettborttagningen, vilket slår samman sekvenser av _nästan likvärdiga_ (inte byte-identiska)
efterföljande rader. `rtkConfig.groupingThreshold` (standardvärde `3`) är den minsta sekvenslängd som utlöser
gruppering. Detta är den strukturella motsvarigheten till `deduplicateThreshold`: dubblettborttagning hanterar exakta upprepningar,
medan gruppering hanterar ”samma form med små skillnader”. Båda flaggorna ingår i `rtkConfig`-JSON-data
som lagras beständigt i tabellen `key_value` (se Konfiguration ovan), så inställningen finns kvar efter omstarter.

## Strukturella renderare (opt-in)

Ett verktygsresultat kan sammanfattas med dess format istället för att skäras av filtren. Detta är avstängt som standard och behöver allt av: funktionsflaggan `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` (se [Feature Flags](../reference/FEATURE_FLAGS.md) ), `rtkConfig.enableRenderers: true`, `rtkConfig.applyToToolResults: true` och en begäran vars komprimeringspolicy tillåter RTK (en `safe`-begäran kör aldrig RTK, så den når aldrig denna sökväg). Med någon av dem avstängd är utdata byte-identisk med den äldre pipelinen. Flaggan läses en gång per begäran vid komprimeringsingångspunkten och färdas med begäran till memoiseringsnyckeln och till komprimeringsarbetaren; det kan inte ställas in från `stepConfig`.

Det första formatet är en enhetlig `git diff` (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`). Den behåller varje filhuvud, betydande metadata (skapade, raderade, döpta om, kopierade och modändrade filer), varje hunk-rubrik och varje ändrad rad, lägger till ett `# +N -M` antal per fil beräknat från hela inmatningen och släpper blob-ID och oförändrat sammanhang. Utskick bor i `engines/rtk/renderers/structural.ts`:

- Den körs på den ursprungliga utgången, före något filter, dedup eller trunkering. En accepterad sammanfattning går direkt till token-redovisning och bibehållande av rå-output.
- Formatet kommer från det korrelerade skalkommandot (`git diff` / `git show`) när det finns ett, annars från en diff-signatur på den första raden. Icke-skalverktyg, assistenttext och kodblock dirigeras aldrig hit, med ett undantag: det inbyggda `Grep` verktyget (se "Sök matchningar" nedan), valt efter verktygsnamn; i en svarskropp är endast en kvalificerad `local_shell_call_output`. Anthropic `tool_result` block märkta `is_error: true` eller med `cache_control` returneras orörda, som tidigare.
- En erkänd diff som inte kan sammanfattas troget returneras** oförändrad** : kombinerade (sammanfogade) diffar, konfliktmarkörer, binära sektioner (`Binary files … differ`, `GIT binary patch`), hunks vars deklarerade radantal inte stämmer överens, ord-diff-utdata (`--word-diff`, `--color-words`, eller en hunk utan ändrad rad), trunkerade avsnitt eller efterföljande text. Detsamma gäller när sammanfattningen överstiger `maxLinesPerResult` / `maxCharsPerResult` (efter intensitetsskalningen av `effectiveMaxLines`, som aldrig går under en linje, så en `maxLinesPerResult` av `0` är en enradsbudget här; på den äldre vägen klipper den all utdata längre än en rad men behåller hela huvudet och svansen) eller är inte mindre i tokens.
- Analystak: inmatning över 512 KiB, 8 192 rader eller 16 KiB (UTF-8 bytes) på en rad hoppar över analysen och använder den äldre RTK; regeln `rtk:structural:over-budget` registreras så att incidensen kan mätas.
- Ett projekt eller ett globalt filter som matchar kommandot, alla explicit aktiverade filter eller det matchade filtret som är explicit inaktiverat behåller den äldre sökvägen. Tillståndslistan `rtkConfig.renderers` matchas mot formatnamnet (`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`, `aws`, ett löparnamn för testutdata och listformaten nedan).

### Fillistor

`engines/rtk/renderers/fileListing.ts` sammanfattar katalog- och fillistor. Varje namn och stig bevaras; endast kolumner som inte innehåller någon sökvägsinformation tas bort. Tillåtelselistans namn inom parentes.

| Källa (`rtkConfig.renderers`-namn)                 | Känns igen av                                                                                                                                                              | Sammanfattning                                                                                                                                                                                                                                                                           |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ls -l` (`shell-ls`)                               | korrelerat kommando med ett kort alternativkluster som innehåller `l`                                                                                                      | `total`-rad, sedan `mode size name` per post (symbollänkar behåller `name -> target`). Antal länkar och datum tas bort; en identisk owner/group på varje rad blir en `owner:group` rad, annars stannar den per post.                                                                     |
| `find` (`shell-find`)                              | korrelerat kommando                                                                                                                                                        | Sökvägar grupperade efter katalog som `dir/ (N)` plus de N indragna namnen, i ordning efter första uppträdandet. En katalog med färre än 3 poster behåller sina fullständiga sökvägar.                                                                                                   |
| `tree` (`shell-tree`)                              | korrelerat kommando, eller (inget kommando) en rotrad, en koppling på rad 2 och en sidfot vars antal matchar                                                               | Två blanksteg per nivå istället för att rita tecken (Unicode, ASCII och non-breaking-space layouter), `/` efter en katalog som har barn, sidfot hålls ordagrant.                                                                                                                         |
| Native `Glob` och kataloglistor (`native-listing`) | verktygsnamn `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` eller `dir` (vilket som helst) | En väg per rad, eventuellt bakom en `Found N files`-huvud vars antal måste matcha. Grupperad som för `find`, men en körning av sökvägar slutar när katalogen ändras, eftersom ordningen på ett Glob-resultat är meningsfullt. Meddelandekuvertet `tool_result` / verktyg vidrörs aldrig. |

En notering returneras** oförändrad** när någon rad inte är klassificerad: en diagnostik (`find: …: Permission denied`, `ls: cannot open …`), en trunkeringsnotering, sökmatchningar (`path:12:text`), ett felaktigt antal `Found N` eller trädsidfot, blandade CRLF/LF ändelser (en ensam CR kan vara en del av ett namn), eller ett alternativ som ändrar layouten (`ls -i` `-J` `-R`/`--full-time`, `find -exec` /`-printf`/`-print0`/`-ls`/ `tree -f`/`-F` `-s`. CRLF listor läses och sammanfattas med LF. `ls` utan `-l`, ett rör till allt annat än `head`/`tail`/`sort`/`uniq`/`cat` och ett `find` eller `ls`-resultat utan korrelerat kommando stannar på den gamla vägen. Utan en besparing i tokens, eller över RTK raden och teckengränserna, behålls originalet också.

### Sök matchningar (`rg`, `grep`, `ag`, native `Grep`)

`renderSearchMatches` (`renderers/searchMatches.ts`, format `shell-grep`) sammanfattar sökresultat i innehållsläge, där varje rad är `path:line:text` (`rg -n`, `grep -rn`). Per fil, i först-sedda ordning, behåller den sökvägen, det totala antalet matchningar, de första fem matchningarna ordagrant (radnummer ingår) och ett `(+N omitted)` antal; en enrads `N matches in M files` rubrik öppnar sammanfattningen. Kommandot känns igen från det korrelerade skalanropet (`rg`, `grep`, `ag`) och utgången måste också öppnas som en matchningslista, annars körs den äldre sökvägen. För `rg` och `grep` måste kommandot också fråga efter radnummer (`-n`, `--line-number`, `--vimgrep`; den sista av `-n` / `-N` / `--no-line-number` vinner): utan dem är ett numeriskt prefix filinnehåll, inte en plats, så utdata kommer tillbaka oförändrat.

Det inbyggda `Grep` verktyget dirigeras med sitt verktygsnamn (skiftlägeskänsligt) genom `NATIVE_TOOL_ROUTES` i `structural.ts`, eftersom RTK aldrig kör skalfilter på icke-skalverktyg. Utdata från innehållsläge sammanfattas på samma sätt; en valfri `Found N matches` huvud och en `[Showing results with pagination = …]` sidfot hålls ordagrant, så kuvertet överlever. `files_with_matches`, count och "inga matchningar"-utgångar öppnas inte som en matchningslista och stannar på den gamla vägen.

Renderaren validerar hela listan och avvisar på den första raden som inte passar: en kontextrad (`path-12-text`) eller `--` avgränsare, ett `Binary file … matches` meddelande, ett I/O fel som `rg: … No such file or directory`, en tom rad, ett icke-numeriskt linjefält eller en sökväg med ett tvetydigt kolon (en Windows-drivväg). En notering som börjar giltigt och slutar med en okänd rad returneras därför i sin helhet, aldrig med en delräkning.

### Git status (`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, format `git-status`) accepterar endast den textuella v1-formen: en valfri `## branch`-rad, sedan `XY path` poster. Den behåller grenlinjen ordagrant och delar upp posterna i `staged`, `unstaged`, `unmerged`, `untracked` och `ignored`, var och en med sin summa. En fil ändrad på båda axlarna (`MM`) visas under båda, med bokstaven för varje axel; byter namn och kopior behåller båda sidor (`R old.ts -> new.ts`). Poster i iscensatta, ostadgade och osammanfogade poster listas i sin helhet; ospårade och ignorerade filer grupperas efter katalog med totalt och deras tre första namn. Citerade sökvägar (namn med mellanslag eller speciella bytes) listas som skrivna, aldrig omgrupperade.

Kommandot måste fråga efter detta format (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); den mänskligt läsbara `git status` stannar på den gamla vägen. `-z`-utgång (NUL separerad), porslin v2, färgkoder, okända statusbokstäver, ett byte av namn utan båda sidor, en `##` rad efter den första eller valfri herrelösa rad returneras i sin helhet: `-z` och v2 känns igen från kommandot enbart så att de aldrig når ett trunkeringsfilter.

### Testa löparutgång (Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) sammanfattar en testkörning som bevisligen godkändes. Formatet namnges av det korrelerade kommandot (`vitest`, `jest`, `pytest`, även bakom `npx`, `pnpm exec`, `yarn`, `python -m` och `uv run`); ett paketskript som `npm test` dirigerar endast när själva utdata identifierar löparen. Utan ett kommando gissar man ingenting. `rtkConfig.renderers`-godkännandelistans namn är `test-vitest`, `test-jest` och `test-pytest`, och en godkänd sammanfattning är taggad `rtk-render:test-summary`.

- **Behöll:** löparens egna totaler (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` och den sista `N passed, M skipped in Xs`-raden), bakom en enradsnotis med antalet utelämnade framstegsrader. Godkända rader per fil, per test och framstegspunkter tas bort.
- **Klassificeringen är strikt.** Utdata läses med ANSI-koder borttagna (sammanfattningen innehåller inga), och varje icke-tom rad måste vara en som löparen skriver ut för en passerande körning. Löparens räkningar måste överensstämma med varandra (deklarerade totaler är lika med resultaten) och med framstegsraderna (pytest-punkter och `PASSED`-linjer mot de slutliga räkningarna, Vitest och Jest per-fil-rader mot fil- och sviten), och den slutliga sammanfattningen måste finnas. `failed: 0` / `0 failed` accepteras; alla misslyckade eller felräkningar över noll är det inte. Felskydden för `renderTestGreen` (`hasFailureSignal`) löper över de linjer som hålls.
- **Allt annat returneras helt** , lämnas inte till de äldre filtren: ett misslyckande, ögonblicksbilddiff eller stackspårning, ett konsol- eller `stdout |` block, pytest-varningar, täckningstabeller, en saknad eller trunkerad sammanfattning, verbose Jest-rubriker, xdist- eller watch-mode-utdata, terminalomritningskoder (markörrörelse, radera rad), en mixed counts runner-format, eller inte adderar.
- Indata över analystaket ovan använder fortfarande den äldre RTK (ett testkommando över takposterna `rtk:structural:over-budget`).

**Upprepade loggar** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`, formatnamn `docker-logs`). Formatet kommer endast från det korrelerade kommandot. Renderaren kollapsar en körning av `>= 3` rader som är byteidentiska, konsekutiva och rutinmässiga (nivåerna `TRACE`, `DEBUG`, `INFO`, `NOTICE`, med ett valfritt compose-prefix och tidsstämpel) till den första raden plus `[N repetições omitidas]`, där `N` är antalet rader som tappas. Den räknar körningar med samma hjälpare som den äldre dedupliceringsenheten använder (`identicalRunLength`), vars utdata är oförändrad. Allt annat kopieras ordagrant och i ordning: diagnostiska nivåer (`WARN`, `ERROR`, `FATAL`, ...) även när de upprepas, rutinrader som nämner ett misslyckandeord från den delade allvarlighetsordlistan eller bär ett resultat (`started`, `finished`, `listening`, ...), fortsättningslinjer (stackposter, rutinrader, egna rader) och fortsättningslinjer. Två skurar åtskilda av någon annan linje räknas separat. En inmatning som redan innehåller en linje formad som utelämnandemarkören är tvetydig och returneras oförändrad, liksom all text som inte kan komprimeras.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) komprimerar ett indraget JSON dokument. Den validerar hela texten med `JSON.parse` och tar sedan bort endast blanktecken mellan tokens (mellanslag, tab, CR, LF) med en linjär strängmedveten skanning, så utdata är inte en omserialisering: nyckelordning, dubbletter av nycklar, nummerlexemes (`9007199254740993`, `1.50`, `1E+400`) och kom sträng-bytee-in- och sträng ut-byte-in inre strängar hålls.

- Routing: det korrelerade kommandot måste vara `jq`, `cat <file>.json` eller `aws` utan `--output` flagga eller `--output json` (alla andra `--output` stannar på den äldre sökvägen). Texten måste börja med `{` eller `[`. Ett samtal utan kommando dirigeras aldrig till JSON. Tillståndslistan `rtkConfig.renderers` matchar `json-output` för `jq`/`cat` och `aws` för `aws`, samma namn som den äldre detektorn använder.
- Redan kompakt JSON, eller ett dokument utan blanksteg att ta bort, returneras** oförändrad** . Det finns inget provtagnings- eller utelämnandeläge.
- Text som inte är exakt ett giltigt dokument (trunkerat, avslutande kommatecken, flera sammanlänkade dokument, efterföljande ord) returneras oförändrat.
- Ett komprimerat dokument som inte passar `maxCharsPerResult` returneras oförändrat, som för alla andra format.
- Indata över analystaket (512 KiB, 8 192 rader, 16 KiB på en rad) går till den äldre RTK utan att parsern anropas (`rtk:structural:over-budget`).
- Med den strukturella sökvägen på når ett anrop som dirigeras till JSON inte längre den äldre `structured-table` renderaren: en JSON array av objekt komprimeras med varje rad och kolumn, eller hålls intakt, istället för att klippas till en tabell. Tabellrenderaren är oförändrad och betjänar fortfarande alla andra fall (flagga av, inmatning av överbudget, ett annat kommando).

## Borttagning av kodkommentarer (`stripCodeComments` / `preserveDocstrings`)

När `rtkConfig.applyToCodeBlocks` är aktiverat kan RTK även ta bort kommentarer från inhägnade kodblock:

- `stripCodeComments` (standardvärde `false`) — valfritt. När värdet är `true` tar RTK bort kommentarer från inhägnade
  JavaScript- och TypeScript-block. Historiskt lästes flaggan men tillämpades aldrig, så standardvärdet förblir
  ”bevara” för att undvika en tyst ändring i produktionsmiljön.
- `preserveDocstrings` (standardvärde `true`) — när kommentarer tas bort bevaras JSDoc-/`/** … */`-blockkommentarer
  (de innehåller API-dokumentation som är värd mer än de byte de kostar). Ange `false` för att även ta bort
  dessa.

Kommentarborttagningen är implementerad i `open-sse/services/compression/engines/rtk/codeStripper.ts`. Den använder
**TypeScript-parsern** (inte ett reguljärt uttryck), så att sträng-, mall- och regexliteraler aldrig felaktigt tolkas
som kommentarer, och den avbryter helt när JSX identifieras (så kommentarer i JSX-uttrycksbehållare
aldrig skadas). Kommentarborttagning tillämpas för närvarande **endast på JavaScript och TypeScript** — andra
språk i stripparens `CodeLanguage`-uppsättning (Python, Rust, Go, Ruby, Java) får tomma rader och
blanksteg komprimerade, men kommentarer tas inte bort. Körningen för det bearbetade blocket märks med `rtk:code-strip` i
`rulesApplied`.

> **Obs! — GCF/tabellkodning är en separat motor.** RTK innehåller **inte** den tabell-/kolumnbaserade JSON-kodaren ”GCF”
> (Graph Compact Format). Den kodaren — som ersatte en äldre
> `omni-tabular`-kodare — finns i **headroom**-motorn
> (`open-sse/services/compression/engines/headroom/`, med den medföljande kodeken under
> `headroom/gcf/`). Den är inte relaterad till RTK-filterpipelinen som dokumenteras här.

## Konfiguration

Globala inställningar är tillgängliga via `/api/settings/compression`. RTK-specifika inställningar är också
tillgängliga via `/api/context/rtk/config`.

```json
{
  "defaultMode": "stacked",
  "autoTriggerMode": "stacked",
  "autoTriggerTokens": 32000,
  "stackedPipeline": [
    { "engine": "rtk", "intensity": "standard" },
    { "engine": "caveman", "intensity": "full" }
  ],
  "rtkConfig": {
    "enabled": true,
    "intensity": "standard",
    "applyToToolResults": true,
    "applyToCodeBlocks": false,
    "applyToAssistantMessages": false,
    "enabledFilters": [],
    "disabledFilters": [],
    "maxLinesPerResult": 120,
    "maxCharsPerResult": 12000,
    "deduplicateThreshold": 3,
    "customFiltersEnabled": true,
    "trustProjectFilters": false,
    "rawOutputRetention": "never",
    "rawOutputMaxBytes": 1048576,
    "enableGrouping": false,
    "groupingThreshold": 3,
    "stripCodeComments": false,
    "preserveDocstrings": true
  }
}
```

`enabledFilters` och `disabledFilters` använder filter-ID:n, till exempel `test-vitest` eller `git-diff`.

Den fullständiga strukturen för `rtkConfig` definieras av `RtkConfig` / `DEFAULT_RTK_CONFIG` i
`open-sse/services/compression/types.ts`. Hela objektet lagras beständigt som ett enda JSON-värde i
SQLite-tabellen `key_value` under `namespace = "compression"`, `key = "rtkConfig"`
(`src/lib/db/compression.ts`) och normaliseras vid läsning av `normalizeRtkConfig`. Därför går varje fält nedan
— inklusive `enableGrouping`, `groupingThreshold`, `stripCodeComments` och `preserveDocstrings` —
en tur och retur genom samma lagring och finns kvar efter en omstart.

| Nyckel                 | Standardvärde | Syfte                                                                              |
| ---------------------- | ------------- | ---------------------------------------------------------------------------------- |
| `deduplicateThreshold` | `3`           | För hela motorn: minsta antal identiska rader i följd som komprimeras (2–100)      |
| `enableGrouping`       | `false`       | Valfritt: komprimera sekvenser av nästan likvärdiga rader i följd                  |
| `groupingThreshold`    | `3`           | Minsta antal liknande rader i följd som utlöser gruppering                         |
| `stripCodeComments`    | `false`       | Valfritt: ta bort kommentarer från inhägnade kodblock (kräver `applyToCodeBlocks`) |
| `preserveDocstrings`   | `true`        | Behåll JSDoc-/`/** … */`-block när kommentarer tas bort                            |

## API

| Rutt                               | Metod | Syfte                                                       |
| ---------------------------------- | ----- | ----------------------------------------------------------- |
| `/api/context/rtk/config`          | GET   | Läs RTK-konfiguration                                       |
| `/api/context/rtk/config`          | PUT   | Uppdatera RTK-konfiguration                                 |
| `/api/context/rtk/filters`         | GET   | Lista filterkatalog och laddningsdiagnostik                 |
| `/api/context/rtk/import`          | POST  | Validera eller installera RTK TOML-schemafiler av version 1 |
| `/api/context/rtk/test`            | POST  | Förhandsgranska RTK-komprimering för en textnyttolast       |
| `/api/context/rtk/raw-output/[id]` | GET   | Läs bevarad, redigerad råutdata                             |
| `/api/compression/preview`         | POST  | Förhandsgranska valfritt komprimeringsläge                  |

RTK-testnyttolast:

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Nyttolast för förhandsgranskning av komprimering:

```json
{
  "mode": "stacked",
  "messages": [
    {
      "role": "tool",
      "content": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed"
    }
  ],
  "config": {
    "rtkConfig": {
      "rawOutputRetention": "failures"
    }
  }
}
```

Hanteringsrutter kräver hanteringsautentisering för kontrollpanelen eller motsvarande API-nyckelpolicy.

Nyttolast för RTK TOML-validering:

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

Använd `"action": "install"` för att installera den validerade filen globalt. Lägg endast till `"overwrite": true`
efter att ha granskat och bekräftat ersättningen av en befintlig global fil.

## Återställning av råutdata

RTK returnerar normalt endast komprimerad text. För felsökning kan `rawOutputRetention` behålla redigerad
råutdata:

| Värde      | Beteende                                                   |
| ---------- | ---------------------------------------------------------- |
| `never`    | Behåll inte råutdata                                       |
| `failures` | Behåll endast utdata som sannolikt indikerar ett fel       |
| `always`   | Behåll all komprimerad råutdata från RTK, efter redigering |

Bevarade filer skrivs under:

```txt
DATA_DIR/rtk/raw-output/
```

Hemligheter redigeras innan beständig lagring, inklusive vanliga bearer-token, API-nycklar, Slack-token,
AWS-åtkomstnycklar och värden i tilldelningsformatet `token=...`, `secret=...`, `password=...`. Analysdata
lagrar endast pekar-id, storlek och hashmetadata.

## Verifieringsgrind

Den fokuserade verifieringsgrinden kör inbyggda tester av inline-filter utan att anropa externa kommandon via skalet:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

Den bredare RTK-grinden är:

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Kör den breda komprimeringsgrinden före en release:

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## Utöka RTK

1. Lägg till eller uppdatera en JSON-fil för filter.
2. Inkludera minst ett exempel i `tests[]` som bevisar det viktiga beteendet.
3. Lägg till en fixtur under `tests/unit/compression/fixtures/rtk/` för nya kommandofamiljer.
4. Lägg till täckning för kommandodetektering när du introducerar en ny utdataklass.
5. Kör verifieringsgrinden och den breda RTK-grinden.
6. Om filtret är projektspecifikt ska `.rtk/filters.json` checkas in och `.rtk/trust.json` uppdateras först efter granskning.

---

## Intensitetsnivåer (v3.8.16 +)

RTK stödjer** 3 intensitetsnivåer** som avväger mellan** kompressions aggressivitet** och** säkerhet** . Nivån ställs in via `config.intensity` i motorkonfigurationen.

### De 3 nivåerna

| Nivå                  | Radbudget (`maxLinesPerResult` x) | Huvud/svans hålls | Token besparingar | Risk       | Bäst för                           |
| --------------------- | --------------------------------- | ----------------- | ----------------- | ---------- | ---------------------------------- |
| `minimal`             | x1.5 (180 rader vid standard 120) | 24 / 24           | ~20-40%           | Mycket låg | Produktion med kritiskt sammanhang |
| `standard` (standard) | x1 (120 rader)                    | 24 / 24           | ~50-70%           | Låg        | Dagliga kodningssessioner          |
| `aggressive`          | x0,5 (60 rader)                   | 16 / 16           | ~70-90%           | Medium     | Långa pass, max besparingar        |

Intensiteten skalar bara**line/char budget** . Det är inte en säkerhetsbrytare: varje filtersteg körs på varje nivå, så `minimal` tappar fortfarande raderna som ett filters `dropPatterns` matchar och tillämpar fortfarande dess `includePatterns`.

### Där trunkeringen sker

Budgeten beräknas i `open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`), skalas till `maxLinesPerResult` / `maxCharsPerResult` på anropsplatsen (`index.ts:369-374`), och upprätthålls av `smartTruncate()` (`engines/rtk/smartTruncate.ts`):

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

Både** huvud** och** svans** av varje sektion finns bevarade; mittinnehållet släpps när trunkeringen börjar. Allvarlighetslinjer och linjer som matchar ett filters `preserve.*Patterns` hålls utanför dessa skivor, och `[rtk:truncated N lines]` markören räknas om efter char-passet, så numret i texten matchar alltid det som saknas.

När `maxLinesPerResult` är `1` eller mer och den skalade budgeten är för liten för hela huvudet och svansen, krymper den slutliga locket båda i proportion tills de passar, markeringslinje inkluderad. Allvarlighetslinjer kommer fortfarande överst, så en produktion med många av dem kan vara längre än budgeten. Detta linjesteg lämnar alltid den första och sista raden, så dess minsta resultat är tre rader; teckenbegränsningen kan fortfarande skära ytterligare. `0` behåller hela huvudet och svansen, och ett filters egna `headLines` / `tailLines` krymps aldrig.

### Vad stannar vs vad som blir klippt

| Innehåll                 | minimal       | standard      | aggressiv     |
| ------------------------ | ------------- | ------------- | ------------- |
| Fel / stackspår          | ✅ bevarad    | ✅ bevarad    | ✅ bevarad    |
| Testfel                  | ✅ bevarad    | ✅ bevarad    | ✅ bevarad    |
| Bygg fel                 | ✅ bevarad    | ✅ bevarad    | ✅ bevarad    |
| Testgodkänt (verbose)    | ✅ bevarad    | 🟡 kollapsade | 🟡 kollapsade |
| Rutinutdata (infologgar) | 🟡 kollapsade | 🟡 kollapsade | ❌ tappade    |
| Framstegsindikatorer     | 🟡 kollapsade | ❌ tappade    | ❌ tappade    |
| Banner / ASCII art       | 🟡 kollapsade | ❌ tappade    | ❌ tappade    |

### Garanti för linjesteg

- **Utfallslinjer överlever.** En exit-statusrad (`exit code 0` / `exit code 1`), en versaler statustoken som de skript som skrivs ut på en godkänd check, och pipelinens egna `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]`-markörer är undantagna från `dropPatterns`, hålls alltid av `includePatterns`, och kollapsade aldrig (`severityVocabulary.ts:isOutcomeLine`, anropade från `lineFilter.ts`). Omfattande per-test-rader (en per-test-rad som slutar på `ok`, eller en `PASS`-rad som namnger en testfil) är fortfarande släppbara: det är vad jest/cargo include-listorna är till för.
- **Ett filter kan bara ta bort rader när dess kommando har bekräftats.** Filterval faller också tillbaka till filtrets egen `match.patterns`, och en innehållsträff är confidence `0.25`. Radraderingsstegen (`includePatterns` / `dropPatterns` / `collapsePatterns`) kräver därför detektorkonfidens `>= 0.5` eller filtrets eget `commands` mönster som matchar det detekterade kommandot (`index.ts:258`, `filterLoader.ts:filterMatchesCommand`). På svagare bevis bidrar filtret fortfarande med sina preserve/priority mönster, det kan bara inte ta bort någonting.
- **Resultaten för flera filer raderas per fil.** Ett verktygsresultat som sammanfogar flera filer (`--- path ---`, `=== path ===`, `<file path=...>`) delas upp i segment och var och en behåller sin egen rubrik plus en del av sitt eget innehåll, var och en med sitt eget droppantal (`smartTruncate.ts:splitFileSegments`). Färre än två rubriker betyder ingen uppdelning, så en läsning av en fil omformas aldrig.
- **En icke-skalläsning är inte begränsad till en innehållsdetektorträff.** För verktyg i stilen `read`/`glob`/`grep` behöver en klassificering två anpassade innehållsmönster innan det generiska line/char taket tillämpas (`index.ts:isDocumentLikeRead`).

### Att välja rätt intensitet

```
                  Is losing context catastrophic?
                  │
      ┌───────────┼───────────┐
      │           │           │
    YES          NO          NOT SURE
      │           │           │
      ▼           │           │
   minimal        │           │
      │           │           │
      │           ▼           ▼
      │      How critical    Try `standard` first
      │      is throughput?  (works for 80% of
      │           │          cases)
      │      ┌────┴────┐
      │      │         │
      │     LOW       HIGH
      │      │         │
      │      ▼         ▼
      │   standard   aggressive
      │      │         │
      └──────┴─────────┘
```

### Konfigurera intensitet

**Per-kombo** (i kombinationskonfiguration):

```json
{
  "combo": "my-coding-combo",
  "routing": {/* ... */},
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive"
  }
}
```

**Programmässigt** :

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) är en `CompressionEngine` och har ingen `updateConfig` metod. Uppdatera en motors konfiguration via registerhjälpen istället:

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### Verifiera effekten

Använd** Verifiera Gate** (se nedan) för att bekräfta att ditt filter är säkert vid den valda intensiteten:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## Anpassad filterutveckling (v3.8.16 +)

`engines/rtk/filters/` katalogen innehåller** 49 + inbyggda filter JSON filer** . Du kan lägga till din egen för att komprimera utdata från anpassade verktyg som inte omfattas av standardinställningarna.

### Filterschema (Zod)

```ts
{
  "id": "string",                      // Required. Filter identifier (kebab-case, e.g., "python-traceback")
  "label": "string",                   // Required. Human-readable filter name
  "description": "string",             // Optional (default: ""). Short description of what filter does
  "category": "git|test|build|shell|docker|package|infra|cloud|generic",
  "priority": number,                  // Optional (0-100, default: 50). Execution order (higher = first)
  "match": {
    "commands": ["string"],            // Command names to match (e.g., "python", "pytest")
    "patterns": ["string"],            // Regex patterns to match output
    "outputTypes": ["string"]          // Detected output classes (e.g., "test-failure")
  },
  "rules": {
    "stripAnsi": boolean,              // Optional (default: false). Strip ANSI color codes
    "replace": [                       // Find-and-replace rules (default: [])
      { "pattern": "regex", "replacement": "..." }
    ],
    "matchOutput": [                   // Short-circuit on pattern match (default: [])
      {
        "pattern": "regex",
        "message": "short summary",
        "unless": "regex"              // Skip if this pattern matches
      }
    ],
    "includePatterns": ["string"],     // Lines to keep (regex patterns, default: [])
    "dropPatterns": ["string"],        // Lines to drop (regex patterns, default: [])
    "collapsePatterns": ["string"],    // Lines to collapse to single occurrence (default: [])
    "deduplicate": boolean,            // Optional (default: false). Remove duplicate lines
    "truncateLineAt": number,          // Optional (default: 0). Truncate lines to max chars
    "maxLines": number,                // Optional (default: 0). Hard cap on total lines
    "headLines": number,               // Optional (default: 20). Keep first N lines of matched output
    "tailLines": number,               // Optional (default: 20). Keep last N lines of matched output
    "onEmpty": "string",               // Optional (default: ""). Fallback message if all lines filtered
    "filterStderr": boolean            // Optional (default: false). Also filter stderr output
  },
  "preserve": {
    "errorPatterns": ["string"],       // Patterns that must always be preserved (default: [])
    "summaryPatterns": ["string"]      // Patterns for final summary line (default: [])
  },
  "tests": [                           // Inline tests for verification (default: [])
    {
      "name": "string",               // Required. Test name
      "input": "sample output",        // Required. Sample input text
      "expected": "expected output",   // Required. Expected compressed output
      "command": "optional command"    // Optional. Command context
    }
  ]
}
```

### Exempel: Python Traceback Filter

```json
{
  "id": "python-traceback",
  "label": "Python Traceback Filter",
  "description": "Compresses Python tracebacks to essential file/line locations and error type",
  "category": "test",
  "priority": 60,
  "match": {
    "commands": ["python", "python3", "pytest", "uv", "poetry"],
    "patterns": ["Traceback \\(most recent call last\\)", "Error", "Exception"],
    "outputTypes": ["error-traceback"]
  },
  "rules": {
    "stripAnsi": true,
    "includePatterns": [
      "Traceback \\(most recent call last\\)",
      "^\\s*File \".+\", line \\d+",
      "^\\s*[A-Z][a-zA-Z]+Error:",
      "^\\s*[A-Z][a-zA-Z]+Exception"
    ],
    "dropPatterns": ["site-packages/", "^\\s+[a-z_]+\\([^)]*\\)$"],
    "headLines": 5,
    "tailLines": 3,
    "maxLines": 25,
    "filterStderr": true
  },
  "preserve": {
    "errorPatterns": ["Error:", "Exception:", "Traceback"],
    "summaryPatterns": ["^[A-Z][a-zA-Z]+(?:Error|Exception):"]
  },
  "tests": [
    {
      "name": "preserves-error-type-and-location",
      "input": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n    do_thing()\n  File \"lib/utils.py\", line 17, in helper\n    return 1 / 0\nZeroDivisionError: division by zero",
      "expected": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n  File \"lib/utils.py\", line 17, in helper\nZeroDivisionError: division by zero",
      "command": "python app.py"
    }
  ]
}
```

### Laddar anpassade filter

Placera filen på en känd plats:

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

Filter laddas automatiskt vid uppstart via `loadRtkFilters()` i `open-sse/services/compression/engines/rtk/filterLoader.ts`. Laddaren upptäcker filter från:

- Inbyggd katalog: `open-sse/services/compression/engines/rtk/filters/`
- Användarkatalog: `~/.omniroute/rtk/filters/`
- Projektkatalog: `<project>/.rtk/filters/`

Så här laddar du filter programmatiskt:

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### Godkännande

Filter valideras mot Zod schemat vid laddning. Ett filter med dålig struktur kommer inte att kunna laddas och loggar ett fel:

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

För att validera alla installerade filter, ring `runRtkFilterTests()` som exporteras från `open-sse/services/compression/engines/rtk/verify.ts`.

### Bästa metoder

1. **Inkludera alltid `tests[]`** — de bevisar att ditt filter fungerar och förhindrar regressioner
2. **Använd `matchOutput` för kortslutningar** — om en enda rad berättar historien, byt ut hela blocket
3. **Föredrar `keep` framför `strip`** — explicita "bevara alltid"-regler är säkrare än "ta alltid bort"
4. **Testa på alla tre intensitetsnivåerna** — `minimal` breddar bara linjebudgeten, så ett filter som tar bort för mycket är lika synligt där; `aggressive` bör fortfarande bevara fel
5. **Använd `unless` fältet** — guard kortslutningar med "utlös inte om X är närvarande"

---

## Raw Output Recovery & Verify Gate

När RTK komprimerar utdata aggressivt kan du** återställa den ursprungliga texten** för felsökning, granskning eller uppspelning.

### Hur Raw Output Recovery fungerar

```
Original output (10K tokens)
        │
        ▼
RTK compress (with rawOutput.enabled=true)
        │
        ├─▶ Compressed output (2K tokens)  ──▶ to LLM
        │
        └─▶ Original output (10K tokens)   ──▶ stored in DB
                                                  (linked by request_id)
```

### Aktiverar lagring av rå utdata

**Per förfrågan** (i kombinationskonfiguration):

```json
{
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive",
    "rawOutput": {
      "enabled": true,
      "maxBytes": 1048576 // 1MB cap
    }
  }
}
```

**Standard** : `rawOutput.enabled: false` (sparar lagring).

### Förvaringskostnad

| Per förfrågan                      | 1 MB lock    | 10 MB lock    |
| ---------------------------------- | ------------ | ------------- |
| Genomsnittlig komprimerad uteffekt | ~ 5KB        | ~ 5KB         |
| Rå utdata lagrad                   | ~ 50-500KB   | ~ 500KB-5MB   |
| Med 1000 requests/day              | 50-500MB/day | 500MB-5GB/day |

> **Rekommendation** : Aktivera endast rå utdata för** felsökningssessioner** eller** provtagning** , inte alltid på.

### Återställa originalet

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

`pointerId` returneras i `CompressionStats.rtkRawOutputPointers[]` efter komprimering. Se `open-sse/services/compression/engines/rtk/rawOutput.ts:102` för funktionssignaturen.

### Verifieringsporten

De**RTK Filterverifiering** (`open-sse/services/compression/engines/rtk/verify.ts`) validerar alla filter mot deras `tests[]` och säkerställer att beteendet är korrekt på alla tre intensitetsnivåerna.

**Ring `runRtkFilterTests()`** för att köra verifiering:

```ts
import { runRtkFilterTests } from "open-sse/services/compression/engines/rtk/verify";

const result = runRtkFilterTests();
console.log(`Passed: ${result.outcomes.filter((o) => o.passed).length}`);
console.log(`Failed: ${result.outcomes.filter((o) => !o.passed).length}`);
if (!result.passed) {
  console.error("Filters failed verification");
  result.outcomes
    .filter((o) => !o.passed)
    .forEach((o) => {
      console.error(
        `  - ${o.filterId} / ${o.testName}: expected "${o.expected}", got "${o.actual}"`
      );
    });
}
```

**Vad det bekräftar** :

1. Varje filter laddar och klarar schemavalidering
2. Varje `tests[]` -post ger förväntad produktion
3. `minimal` intensiteten breddar linjebudgeten (x1,5) men tillämpar fortfarande varje filtersteg
4. `aggressive` intensitet bevarar fel, testfel och stackspår
5. Komprimerad utdata är aldrig större än originalinmatningen

- Källa: `open-sse/services/compression/engines/rtk/` (motormoduler plus `filters/`)

- **Innan du slår ihop ett filterbyte** — se alltid till att testerna blir godkända
- **Efter att ha uppgraderat RTK -motorn** — schemat kan ha ändrats
- **Periodvis i övervakning** — skyddar mot drift i testfixturer
- **När du lägger till en ny tool/command familj** — bevisar att det nya filtret fungerar

---

## Se även

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — Fullständig översikt över kompressionspipeline
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — Motorregister och inbyggda motorer
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — Anpassade motorer, språkpaket, staplade pipelines
- Källa: `open-sse/services/compression/engines/rtk/` (motormoduler plus `filters/`)
