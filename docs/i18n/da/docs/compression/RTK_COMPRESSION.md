# RTK Compression (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

RTK-komprimering er OmniRoutes kommandobevidste komprimeringsmotor til terminal- og værktøjsoutput. Den er
udviklet til coding agent-sessioner, hvor størstedelen af kontekstvæksten kommer fra testlogfiler, build-output,
støj fra pakkehåndteringsværktøjer, shell-transskriptioner, Docker-output, git-output og stack traces.

RTK kan køre direkte med `defaultMode: "rtk"` eller som det første trin i en sammensat pipeline, typisk:

```txt
rtk -> caveman
```

Denne rækkefølge komprimerer først støjende maskinoutput og lader derefter Caveman kondensere den resterende prosa.

Det oprindelige RTK-projekt rapporterer besparelser på `60-90%` for kommandooutput. Eksempelsessionen i dets README går fra
`~118,000` standardtokens til `~23,900` RTK-tokens, hvilket svarer til en besparelse på `79.7%` (`~80%`). OmniRoute bruger
dette oprindelige gennemsnit til beregningen af den samlede besparelse med Caveman-inputkomprimering:

```txt
RTK-gennemsnit:  80% besparelse
Caveman-input:   46% besparelse
Samlet:          1 - (1 - 0.80) * (1 - 0.46) = 89.2% besparelse
Interval:        1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## Hvad Den Komprimerer

Det indbyggede katalog leveres i øjeblikket med 56 filtre fordelt på disse kategorier:

| Kategori  | Eksempler                                                     |
| --------- | ------------------------------------------------------------- |
| `git`     | `git status`, `git branch`, `git diff`, `git log`             |
| `test`    | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, Cargo tests    |
| `build`   | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx |
| `package` | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler |
| `shell`   | `ls`, `find`, `grep`, generiske shell-logs                    |
| `docker`  | `docker ps`, Docker logs                                      |
| `infra`   | Terraform, OpenTofu, `systemctl status`                       |
| `generic` | JSON-output, stack traces, generisk output-fallback           |

Detektoren i `open-sse/services/compression/engines/rtk/commandDetector.ts` klassificerer output,
før filteret vælges. Filtre kan også matche på kommandomønster eller output-regex, når en
kommandoklasse ikke er tilstrækkelig.

## Filterbestemmelse

RTK indlæser filtre i denne rækkefølge:

1. Projektfiltre fra `.rtk/filters.toml` og `.rtk/filters.json`, men kun når de er betroede.
2. Globale filtre fra `DATA_DIR/rtk/filters.toml` og `DATA_DIR/rtk/filters.json`.
3. Indbyggede filtre fra `open-sse/services/compression/engines/rtk/filters/`.

Inden for det samme anvendelsesområde har RTK TOML schema v1-filtre forrang frem for OmniRoute JSON-filtre. TOML-
`match_command`-udtryk kontrolleres før matchning efter kommandotype, så et importeret kommandospecifikt
filter kan tilsidesætte et bredere filter inden for det pågældende anvendelsesområde. Projektets anvendelsesområde har stadig forrang frem for det globale
anvendelsesområde, uanset filformat.

Projektfiltre er bevidst underlagt tillidskontrol, fordi filtre med regulære udtryk kan ændre, hvordan værktøjsoutput
vises for agenter. En projektfilterfil accepteres, når én af disse betingelser er opfyldt:

- `rtkConfig.trustProjectFilters` er `true`.
- `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1` er angivet.
- `.rtk/trust.json` indeholder den matchende SHA-256-hash for projektfilterfilen.

Eksempel på en tillidsfil:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

Hashene er separate: `filtersSha256` godkender `.rtk/filters.json`, mens `filtersTomlSha256`
godkender `.rtk/filters.toml`. Redigering af en af filerne ugyldiggør kun dens egen tillidspost. Globale filer
installeres af administratoren og bruger den eksisterende tillidsadfærd for globale filtre.

Brugerdefinerede filtre kan være ét filterobjekt eller et array af filterobjekter. Ugyldige brugerdefinerede filtre
springes over og rapporteres af diagnosticeringen i `/api/context/rtk/filters`. Ugyldige indbyggede filtre stopper straks med en fejl.

## Kompatibilitet med RTK TOML-skema v1

OmniRoute kan parse, validere, teste og installere deklarative filterfiler ved hjælp af RTK TOML-skema v1.
De understøttede felter er `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty` og indlejrede tests i `[[tests.<filter>]]`.
Ukendte felter, ugyldige eller usikre regulære udtryk, samtidige strip-/bevaringsregler, filer på over
1 MiB og referencer til ukendte filtre afvises. En fil, hvis indlejrede tests mislykkes, kan
valideres med henblik på inspektion, men kan ikke installeres eller indlæses. Indlæsningsfejl for
brugerdefinerede filer forbliver fail-open: Den ugyldige fil springes over, og de resterende filtre
fortsætter med at fungere.

OmniRoute modtager værktøjsoutput, efter at klienten allerede har registreret det, så `filter_stderr = true`
kan ikke ændre procesregistreringen. Feltet accepteres som en no-op, og valideringen returnerer en advarsel.
Dette beskrives bevidst som **kompatibilitet med RTK TOML-skema v1**, ikke fuld kompatibilitet
med den eksekverbare RTK-fil, shell-hooks, Rust-kommandoimplementeringer eller dets trust-store-layout.

Dashboardets avancerede RTK-visning accepterer indsat eller uploadet TOML. Valideringen er skrivebeskyttet.
Installationen skriver `DATA_DIR/rtk/filters.toml` atomisk med restriktive tilladelser og opdaterer
det aktive filterkatalog uden en genstart. Erstatning af en eksisterende fil kræver en udtrykkelig
`overwrite`-bekræftelse og opretter først `DATA_DIR/rtk/filters.toml.bak`.

## Filter-DSL

Filtre bruger JSON-skemaet, der er beskrevet i [Format for komprimeringsregler](./COMPRESSION_RULES_FORMAT.md).
Kørselssystemet anvender disse trin i rækkefølge:

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> fjern/medtag linjer
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

Vigtige felter:

| Felt                         | Formål                                                             |
| ---------------------------- | ------------------------------------------------------------------ |
| `rules.stripAnsi`            | Fjern terminalens farve-/kontrolsekvenser før matchning            |
| `rules.filterStderr`         | Normaliser almindelige stderr-præfikser før matchning/filtrering   |
| `rules.replace`              | Anvend ordnede erstatninger med regulære udtryk                    |
| `rules.matchOutput`          | Returner et kompakt resumé, når output matcher en kendt betingelse |
| `rules.matchOutput[].unless` | Spring genvejen over, når et fejl-/svigtmønster er til stede       |
| `rules.dropPatterns`         | Fjern støjende linjer                                              |
| `rules.includePatterns`      | Prioriter handlingsanvisende linjer                                |
| `rules.collapsePatterns`     | Slå gentagne matchende linjer sammen                               |
| `rules.deduplicate`          | Tilvalg pr. filter: Slå fortløbende identiske linjer sammen        |
| `rules.truncateLineAt`       | Unicode-sikker afkortning pr. linje                                |
| `rules.onEmpty`              | Reservemeddelelse, hvis alle linjer filtreres fra                  |
| `tests[]`                    | Indlejrede eksempler, der bruges af verifikationskontrollen        |

Indbyggede filtre forventes at indeholde indlejrede `tests[]`-eksempler. Brugerdefinerede filtre bør også
indeholde dem, især når de deles på tværs af projekter.

## Linjededuplikering (to lag)

RTK slår duplikerede linjer sammen i to uafhængige lag:

1. **Pr. filter: `deduplicate` (tilvalg, standardværdi `false`).** Et filter kan angive `rules.deduplicate: true`
   for at slå fortløbende duplikerede linjer sammen _i det output, som det pågældende filter matcher_, før afkortning.
   Dette udføres i `lineFilter.ts`. For ældre filtre aktiveres det automatisk, når filteret definerer
   `collapsePatterns`. Skema: `deduplicate: z.boolean().default(false)` i
   `open-sse/services/compression/engines/rtk/filterSchema.ts`.
2. **På tværs af motoren: `deduplicateThreshold` (standardværdi `3`).** Når alle filtre er kørt, slår motoren
   enhver sekvens af `>= deduplicateThreshold` identiske, fortløbende linjer sammen på tværs af hele resultatet
   (`deduplicateRepeatedLines`, anvendt i `engines/rtk/index.ts`). Værdien begrænses til 2–100 ved
   normalisering.

Kørslen pr. filter udføres først (inde i filteret), og kørslen på tværs af motoren udføres sidst (på det sammenføjede
output), så de to fungerer sammen uden dobbelttælling.

## Linjegruppering (`enableGrouping`)

Når `rtkConfig.enableGrouping` er `true` (standardværdi `false`), udfører RTK en ekstra `groupSimilarLines`-
kørsel på resultatet efter deduplikering, som slår sekvenser af _næsten ens_ (ikke byte-identiske)
fortløbende linjer sammen. `rtkConfig.groupingThreshold` (standardværdi `3`) er den mindste sekvenslængde, der udløser
gruppering. Dette er den strukturelle pendant til `deduplicateThreshold`: deduplikering håndterer eksakte gentagelser,
mens gruppering håndterer "samme form med små forskelle". Begge flag er en del af den `rtkConfig`-JSON,
der gemmes i tabellen `key_value` (se Konfiguration ovenfor), så indstillingen bevares efter genstarter.

## Strukturelle renderere (opt-in)

Et værktøjsresultat kan opsummeres efter dets format i stedet for at skære af filtrene. Dette er deaktiveret som standard og har brug for alle: featureflaget `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` (se [Featureflag](../reference/FEATURE_FLAGS.md) ), `rtkConfig.enableRenderers: true`, `rtkConfig.applyToToolResults: true` og en anmodning, hvis komprimeringspolitik tillader RTK (en `safe`-anmodning kører aldrig RTK, så den når aldrig denne sti). Når nogen af dem er slået fra, er outputtet byte-identisk med den gamle pipeline. Flaget læses én gang pr. anmodning ved komprimeringsindgangspunktet og rejser med anmodningen til huskenøglen og til komprimeringsarbejderen; det kan ikke indstilles fra `stepConfig`.

Det første format er en samlet `git diff` (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`). Det gemmer hver filoverskrift, væsentlige metadata (oprettede, slettede, omdøbte, kopierede og tilstandsændrede filer), hver hunk-header og hver ændrede linje, tilføjer et `# +N -M` antal pr. fil beregnet ud fra hele input, og dropper blob-id'er og uændret kontekst. Afsendelse bor i `engines/rtk/renderers/structural.ts`:

- Det kører på det originale output, før ethvert filter, dedup eller trunkering. En accepteret oversigt går direkte til token-regnskab og fastholdelse af rå-output.
- Formatet kommer fra den korrelerede shell-kommando (`git diff` / `git show`), når der er en, ellers fra en diff-signatur på den første linje. Ikke-shell-værktøjer, assistenttekst og kodeblokke dirigeres aldrig hertil, med én undtagelse: det oprindelige `Grep` værktøj (se "Søg efter match" nedenfor), valgt efter værktøjsnavn; i en svartekst er kun en kvalificeret `local_shell_call_output`. Anthropic `tool_result` blokke mærket `is_error: true` eller med `cache_control` returneres urørt, som før.
- En anerkendt diff, der ikke kan opsummeres troværdigt, returneres** uændret** : kombinerede (flette) diffs, konfliktmarkører, binære sektioner (`Binary files … differ`, `GIT binary patch`), hunks, hvis deklarerede linjeantal ikke stemmer overens, ord-diff-output (`--word-diff`, `--color-words`, eller en hunk uden ændret linje), trunkerede sektioner eller efterfølgende tekst. Det samme gælder, når opsummeringen overstiger `maxLinesPerResult` / `maxCharsPerResult` (efter intensitetsskaleringen af `effectiveMaxLines`, som aldrig går under én linje, så en `maxLinesPerResult` af `0` er et én-linjes budget her; på den gamle sti skærer det ethvert output længere end én linje, men beholder hele hovedet og halen) eller er ikke mindre i tokens.
- Analyseloft: input over 512 KiB, 8.192 linjer eller 16 KiB (UTF-8 bytes) på én linje springer parseren over og bruger den gamle RTK; reglen `rtk:structural:over-budget` registreres, så forekomsten kan måles.
- Et projekt eller et globalt filter, der matcher kommandoen, et hvilket som helst eksplicit aktiveret filter, eller det matchede filter, der eksplicit er deaktiveret, beholder den gamle sti. `rtkConfig.renderers`-tilladelseslisten matches mod formatnavnet (`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`, `aws`, et runner-navn til testoutput og listeformaterne nedenfor).

### Fillister

`engines/rtk/renderers/fileListing.ts` opsummerer mappe- og fillister. Ethvert navn og sti bevares; kun kolonner, der ikke indeholder stioplysninger, slettes. Tilladelseslistenavne i parentes.

| Kilde (`rtkConfig.renderers` navn)                         | Anerkendt af                                                                                                                                                            | Oversigt                                                                                                                                                                                                                                                                        |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ls -l` (`shell-ls`)                                       | korreleret kommando med en kort indstillingsklynge indeholdende `l`                                                                                                     | `total` linje, derefter `mode size name` pr. indtastning (symlinks beholder `name -> target`). Linktællinger og datoer udgår; en identisk owner/group på hver linje bliver til en `owner:group` linje, ellers forbliver den pr. indtastning.                                    |
| `find` (`shell-find`)                                      | korreleret kommando                                                                                                                                                     | Stier grupperet efter bibliotek som `dir/ (N)` plus de N indrykkede navne i rækkefølge efter første optræden. En mappe med færre end 3 poster beholder sine fulde stier.                                                                                                        |
| `tree` (`shell-tree`)                                      | korreleret kommando eller (ingen kommando) en rodlinje, en forbindelse på linje 2 og en sidefod, hvis tæller matcher                                                    | To mellemrum pr. niveau i stedet for at tegne tegn (Unicode, ASCII og non-breaking space layouts), `/` efter en mappe, der har børn, sidefod bevaret ordret.                                                                                                                    |
| Native `Glob` og biblioteksfortegnelser (`native-listing`) | værktøjsnavn `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` eller `dir` (alle tilfælde) | En sti pr. linje, eventuelt bag en `Found N files` header, hvis antal skal matche. Grupperet som for `find`, men en kørsel af stier slutter, når mappen ændres, fordi rækkefølgen af et Glob-resultat er meningsfuld. `tool_result` / tool-meddelelseskonvolutten røres aldrig. |

En fortegnelse returneres** uændret** når en linje ikke er klassificeret: en diagnostisk (`find: …: Permission denied`, `ls: cannot open …`), en trunkeringsnote, søgeresultater (`path:12:text`), et forkert antal `Found N` eller træfødder, blandede CRLF/LF-endelser (en enlig CR kan være en del af et navn) eller en mulighed, der ændrer layoutet (`ls -i` `-J` `-R`/`--full-time`/ `find -exec` /`-printf`/`-print0`/`-ls`/ `tree -f`/`-F` `-s`. CRLF lister læses og opsummeres med LF. `ls` uden `-l`, et rør til alt andet end `head`/`tail`/`sort`/`uniq`/`cat` og et `find` eller `ls`-resultat uden korreleret kommando forbliver på den gamle sti. Uden en besparelse i tokens eller over RTK linjen og tegngrænserne, bevares originalen også.

### Søgeresultater (`rg`, `grep`, `ag`, native `Grep`)

`renderSearchMatches` (`renderers/searchMatches.ts`, format `shell-grep`) opsummerer søgeoutput i indholdstilstand, hvor hver linje er `path:line:text` (`rg -n`, `grep -rn`). Per fil, i første-set rækkefølge, gemmer den stien, det samlede antal matches, de første fem matches ordret (linjenummer inkluderet) og et `(+N omitted)` antal; en `N matches in M files` overskrift på én linje åbner oversigten. Kommandoen genkendes fra det korrelerede shell-kald (`rg`, `grep`, `ag`), og outputtet skal også åbne som en matchliste, ellers kører den gamle sti. For `rg` og `grep` skal kommandoen også bede om linjenumre (`-n`, `--line-number`, `--vimgrep`; den sidste af `-n` / `-N` / `--no-line-number` vinder): uden dem er et numerisk præfiks filindhold, ikke en placering, så outputtet kommer tilbage uændret.

Det oprindelige `Grep` værktøj dirigeres af dets værktøjsnavn (uafhængig af store og små bogstaver) gennem `NATIVE_TOOL_ROUTES` i `structural.ts`, fordi RTK aldrig kører shell-filtre på ikke-shell-værktøjer. Indholdstilstands output er opsummeret på samme måde; en valgfri `Found N matches` sidehoved og en `[Showing results with pagination = …]` footer bevares ordret, så konvolutten overlever. `files_with_matches`, count og "no matches"-output åbner ikke som en matchliste og forbliver på den gamle vej.

Gengiveren validerer hele listen og afviser på den første linje, der ikke passer: en kontekstlinje (`path-12-text`) eller `--` separator, en `Binary file … matches` meddelelse, en I/O fejl såsom `rg: … No such file or directory`, en tom linje, et ikke-numerisk linjefelt eller en sti med et tvetydigt kolon (en Windows drevsti). En liste, der starter gyldig og slutter med en ukendt linje, returneres derfor i sin helhed, aldrig med en delvis optælling.

### Git-status (`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, format `git-status`) accepterer kun den tekstuelle v1-form: en valgfri `## branch` linje, derefter `XY path` indgange. Den beholder grenlinjen ordret og opdeler indtastningerne i `staged`, `unstaged`, `unmerged`, `untracked` og `ignored`, hver med sin total. En fil ændret på begge akser (`MM`) vises under begge med bogstavet for hver akse; omdøb og kopier beholder begge sider (`R old.ts -> new.ts`). Iscenesatte, uiscenesatte og ikke-sammenflettede poster er listet fuldt ud; usporede og ignorerede filer er grupperet efter mappe med en total og deres første tre navne. Citerede stier (navne med mellemrum eller specielle bytes) er angivet som skrevet, aldrig omgrupperet.

Kommandoen skal bede om dette format (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); den menneskelæselige `git status` forbliver på den gamle vej. `-z` output (NUL adskilt), porcelæn v2, farvekoder, ukendte statusbogstaver, et omdøbning uden begge sider, en `##` linje efter den første eller en anden strejflinje returneres fuldt ud: `-z` og v2 genkendes fra kommandoen alene, så de aldrig når et trunkeringsfilter.

### Test runner output (Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) opsummerer en testkørsel, der beviseligt har bestået. Formatet er navngivet af den korrelerede kommando (`vitest`, `jest`, `pytest`, også bag `npx`, `pnpm exec`, `yarn`, `python -m` og `uv run`); et pakkescript, såsom `npm test` dirigerer kun, når selve outputtet identificerer løberen. Uden en kommando gættes intet. `rtkConfig.renderers`-tilladelseslistens navne er `test-vitest`, `test-jest` og `test-pytest`, og et accepteret resumé er mærket `rtk-render:test-summary`.

- **Beholdt:** løberens egne totaler (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` og den sidste `N passed, M skipped in Xs` linje), bag en en-linjes note med antallet af udeladte fremskridtslinjer. Beståelse pr. fil, pr. test og fremskridtspunktlinjer slettes.
- **Klassificeringen er streng.** Outputtet læses med ANSI-koder fjernet (resuméet indeholder ingen), og hver ikke-tom linje skal være en, som løberen udskriver for en bestået løbetur. Løberens tællinger skal stemme overens med hinanden (erklærede totaler er lig med resultaterne) og med fremskridtslinjerne (pytest-prikker og `PASSED` linjer mod de endelige optællinger, Vitest og Jest per-fil-linjer mod fil- og suiteoptællinger), og den endelige oversigt skal være til stede. `failed: 0` / `0 failed` accepteres; enhver fejl eller fejlantal over nul er det ikke. Fejlvagterne i `renderTestGreen` (`hasFailureSignal`) løber over de linjer, der holdes.
- **Alt andet returneres hel** , ikke afleveret til de ældre filtre: en fejl, snapshot-diff eller staksporing, en konsol- eller `stdout |` blok, pytest-advarsler, dækningstabeller, en manglende eller trunkeret oversigt, verbose Jest-overskrifter, xdist- eller watch-mode-output, terminal-gentegningskoder (markørbevægelse, slettelinje), en mixed-runner-format, eller tilføjer ikke optælling.
- Input over analyseloftet ovenfor bruger stadig den gamle RTK (en testkommando over loftsposterne `rtk:structural:over-budget`).

**Gentagne logs** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`, formatnavn `docker-logs`). Formatet kommer kun fra den korrelerede kommando. Gengiveren kollapser en kørsel af `>= 3` linjer, der er byte-identiske, konsekutive og rutineprægede (niveauer `TRACE`, `DEBUG`, `INFO`, `NOTICE`, med et valgfrit compose-præfiks og tidsstempel) i den første linje plus `[N repetições omitidas]`, hvor `N` er antallet af linjer, der er droppet. Det tæller kørsler med den samme hjælper, som den gamle deduplikator bruger (`identicalRunLength`), hvis output er uændret. Alt andet kopieres ordret og i rækkefølge: diagnostiske niveauer (`WARN`, `ERROR`, `FATAL`, ...) selv når de gentages, rutinelinjer, der nævner et fejlord fra det delte alvorlighedsordforråd eller bærer et resultat (`started`, `finished`, `listening`, ...), fortsættelseslinjer (stack-poster, rutiner, der egner sig) og fortsætter med tomme linjer. To bursts adskilt af en hvilken som helst anden linje tælles separat. Et input, der allerede indeholder en linje, der er formet som udeladelsesmarkøren, er tvetydig og returneres uændret, ligesom enhver tekst, der ikke skal skjules.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) komprimerer ét indrykket JSON dokument. Den validerer hele teksten med `JSON.parse` og fjerner derefter kun mellemrummet mellem tokens (mellemrum, tab, CR, LF) med en lineær streng-bevidst scanning, så outputtet er ikke en gen-serialisering: nøglerækkefølge, duplikatnøgler, tal lexemes (`9007199254740993`, `1.50`, `1E+400`) og kom string-byteescape- og string-byte-in indvendige strenge holdes.

- Routing: den korrelerede kommando skal være `jq`, `cat <file>.json` eller `aws` uden `--output` flag eller `--output json` (enhver anden `--output` forbliver på den gamle sti). Teksten skal starte med `{` eller `[`. Et opkald uden kommando dirigeres aldrig til JSON. `rtkConfig.renderers`-tilladelseslisten matcher `json-output` for `jq`/`cat` og `aws` for `aws`, de samme navne som den gamle detektor bruger.
- Allerede kompakt JSON, eller et dokument uden mellemrum at fjerne, returneres** uændret** . Der er ingen prøveudtagnings- eller udeladelsestilstand.
- Tekst, der ikke ligefrem er ét gyldigt dokument (trunkeret, afsluttende komma, flere sammenkædede dokumenter, efterfølgende ord) returneres uændret.
- Et komprimeret dokument, der ikke passer til `maxCharsPerResult` returneres uændret, som for ethvert andet format.
- Input over analyseloftet (512 KiB, 8.192 linjer, 16 KiB på én linje) går til den gamle RTK uden at parseren kaldes (`rtk:structural:over-budget`).
- Med den strukturelle sti aktiveret, når et opkald, der er dirigeret til JSON ikke længere den gamle `structured-table` renderer: en JSON array af objekter komprimeres med hver række og kolonne, eller holdes intakt, i stedet for at blive skåret til en tabel. Tabelgengiveren er uændret og betjener stadig alle andre sager (flag off, over-budget input, en anden kommando).

## Fjernelse af kodekommentarer (`stripCodeComments` / `preserveDocstrings`)

Når `rtkConfig.applyToCodeBlocks` er aktiveret, kan RTK også fjerne kommentarer fra indhegnede kodeblokke:

- `stripCodeComments` (standardværdi `false`) — tilvalg. Når værdien er `true`, fjerner RTK kommentarer fra indhegnede
  JavaScript- og TypeScript-blokke. Flaget blev historisk set læst, men aldrig anvendt, så standardværdien forbliver
  "bevar" for at undgå en utilsigtet ændring i produktionen.
- `preserveDocstrings` (standardværdi `true`) — når kommentarer fjernes, bevares JSDoc-/`/** … */`-blokkommentarer
  (de indeholder API-dokumentation, som er mere værd end de bytes, de koster). Angiv `false` for også at fjerne
  dem.

Fjernelse af kommentarer er implementeret i `open-sse/services/compression/engines/rtk/codeStripper.ts`. Den bruger
**TypeScript-parseren** (ikke et regulært udtryk), så streng-, skabelon- og regex-literaler aldrig forveksles
med kommentarer, og den afbryder hele processen, når JSX registreres (så kommentarer i JSX-udtrykscontainere
aldrig beskadiges). Fjernelse af kommentarer gælder i øjeblikket **kun JavaScript og TypeScript** — andre
sprog i fjernerens `CodeLanguage`-sæt (Python, Rust, Go, Ruby, Java) får tomme linjer og
mellemrum slået sammen, men kommentarer fjernes ikke. Kørslen for den rensede blok mærkes `rtk:code-strip` i
`rulesApplied`.

> **Bemærk — GCF/tabellarisk kodning er en separat motor.** RTK indeholder **ikke** den tabellariske/kolonnebaserede
> JSON-koder "GCF" (Graph Compact Format). Denne koder — som erstattede en ældre
> `omni-tabular`-koder — findes i **headroom**-motoren
> (`open-sse/services/compression/engines/headroom/`, med det medfølgende kodebibliotek under
> `headroom/gcf/`). Den er ikke relateret til RTK-filterpipelinen, der dokumenteres her.

## Konfiguration

Globale indstillinger er tilgængelige via `/api/settings/compression`. RTK-specifikke indstillinger er også
tilgængelige via `/api/context/rtk/config`.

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

`enabledFilters` og `disabledFilters` bruger filter-id'er, f.eks. `test-vitest` eller `git-diff`.

Den fulde `rtkConfig`-struktur er defineret af `RtkConfig` / `DEFAULT_RTK_CONFIG` i
`open-sse/services/compression/types.ts`. Hele objektet gemmes som én enkelt JSON-værdi i
SQLite-tabellen `key_value` under `namespace = "compression"`, `key = "rtkConfig"`
(`src/lib/db/compression.ts`) og normaliseres ved læsning af `normalizeRtkConfig`. Derfor gennemgår hvert felt nedenfor
— herunder `enableGrouping`, `groupingThreshold`, `stripCodeComments` og `preserveDocstrings` —
den samme lagring og bevares efter en genstart.

| Nøgle                  | Standardværdi | Formål                                                                                              |
| ---------------------- | ------------- | --------------------------------------------------------------------------------------------------- |
| `deduplicateThreshold` | `3`           | For hele motoren: mindste antal identiske linjer i træk, der skal slås sammen (begrænset til 2–100) |
| `enableGrouping`       | `false`       | Tilvalg: slå sekvenser af næsten ens linjer i træk sammen                                           |
| `groupingThreshold`    | `3`           | Mindste antal lignende linjer i træk, der udløser gruppering                                        |
| `stripCodeComments`    | `false`       | Tilvalg: fjern kommentarer fra indhegnede kodeblokke (kræver `applyToCodeBlocks`)                   |
| `preserveDocstrings`   | `true`        | Behold JSDoc-/`/** … */`-blokke, når kommentarer fjernes                                            |

## API

| Rute                               | Metode | Formål                                             |
| ---------------------------------- | ------ | -------------------------------------------------- |
| `/api/context/rtk/config`          | GET    | Læs RTK-konfiguration                              |
| `/api/context/rtk/config`          | PUT    | Opdater RTK-konfiguration                          |
| `/api/context/rtk/filters`         | GET    | Vis filterkatalog og indlæsningsdiagnostik         |
| `/api/context/rtk/import`          | POST   | Valider eller installer RTK TOML-skema-v1-filer    |
| `/api/context/rtk/test`            | POST   | Forhåndsvis RTK-komprimering for én tekstnyttelast |
| `/api/context/rtk/raw-output/[id]` | GET    | Læs bevaret, redigeret råoutput                    |
| `/api/compression/preview`         | POST   | Forhåndsvis enhver komprimeringstilstand           |

RTK-testnyttelast:

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Nyttelast til forhåndsvisning af komprimering:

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

Administrationsruter kræver administrationsgodkendelse til dashboardet eller den tilsvarende API-nøglepolitik.

Nyttelast til RTK TOML-validering:

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

Brug `"action": "install"` til at installere den validerede fil globalt. Tilføj kun `"overwrite": true`
efter at have gennemgået og bekræftet erstatningen af en eksisterende global fil.

## Gendannelse af råoutput

RTK returnerer normalt kun komprimeret tekst. Til fejlfinding kan `rawOutputRetention` bevare redigeret
råoutput:

| Værdi      | Adfærd                                                    |
| ---------- | --------------------------------------------------------- |
| `never`    | Bevar ikke råoutput                                       |
| `failures` | Bevar kun output, der sandsynligvis repræsenterer en fejl |
| `always`   | Bevar alt komprimeret RTK-råoutput efter redigering       |

Bevarede filer skrives under:

```txt
DATA_DIR/rtk/raw-output/
```

Hemmeligheder redigeres før lagring, herunder almindelige bearer-tokens, API-nøgler, Slack-tokens,
AWS-adgangsnøgler og tildelingsværdier som `token=...`, `secret=...`, `password=...`. Analysefunktionen
gemmer kun reference-id, størrelse og hashmetadata.

## Verificeringsport

Den fokuserede verificeringsport kører indbyggede inline-filtertests uden at kalde eksterne kommandoer via shellen:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

Den bredere RTK-port er:

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Kør den brede komprimeringsport før udgivelse:

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## Udvidelse af RTK

1. Tilføj eller opdater en filter-JSON-fil.
2. Medtag mindst ét `tests[]`-eksempel, der dokumenterer den vigtige adfærd.
3. Tilføj en fixture under `tests/unit/compression/fixtures/rtk/` for nye kommandofamilier.
4. Tilføj dækning af kommandodetektion, når du introducerer en ny outputklasse.
5. Kør verificeringsporten og den brede RTK-port.
6. Hvis filteret er projektlokalt, skal du committe `.rtk/filters.json` og først opdatere `.rtk/trust.json` efter gennemgang.

---

## Intensitetsniveauer (v3.8.16 +)

RTK understøtter** 3 intensitetsniveauer** der afvejes mellem** kompressions aggressivitet** og** sikkerhed** . Niveauet indstilles via `config.intensity` i motorkonfigurationen.

### De 3 niveauer

| Niveau                | Linjebudget (`maxLinesPerResult` x) | Hoved/hale holdes | Token besparelser | Risiko    | Bedst til                        |
| --------------------- | ----------------------------------- | ----------------- | ----------------- | --------- | -------------------------------- |
| `minimal`             | x1.5 (180 linjer ved standard 120)  | 24 / 24           | ~20-40%           | Meget lav | Produktion med kritisk kontekst  |
| `standard` (standard) | x1 (120 linjer)                     | 24 / 24           | ~50-70%           | Lav       | Daglige kodningssessioner        |
| `aggressive`          | x0,5 (60 linjer)                    | 16 / 16           | ~70-90%           | Medium    | Lange sessioner, max besparelser |

Intensiteten skalerer kun**line/char budget** . Det er ikke en sikkerhedsafbryder: hvert filtertrin kører på alle niveauer, så `minimal` dropper stadig linjerne for et filters `dropPatterns` match og anvender stadig dets `includePatterns`.

### Hvor trunkeringen sker

Budgettet beregnes i `open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`), skaleres til `maxLinesPerResult` / `maxCharsPerResult` på opkaldsstedet (`index.ts:369-374`) og håndhæves af `smartTruncate()` (`engines/rtk/smartTruncate.ts`):

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

Både** hoved** og** hale** af hvert afsnit er bevaret; midterste indhold droppes, når trunkeringen starter. Alvorlighedslinjer og linjer, der matcher et filters `preserve.*Patterns` holdes uden for disse skiver, og `[rtk:truncated N lines]` markøren genfortælles efter char-passet, så tallet i teksten altid matcher det, der mangler.

Når `maxLinesPerResult` er `1` eller mere, og det skalerede budget er for lille til hele hovedet og halen, krymper den endelige hætte begge dele i forhold, indtil de passer, markeringslinjen inkluderet. Sværhedsgradslinjer kommer stadig øverst, så et output med mange af dem kan være længere end budgettet. Dette linjetrin forlader altid den første og den sidste linje, så dets mindste resultat er tre linjer; tegngrænsen kan stadig skære yderligere. `0` beholder hele hovedet og halen, og et filters egne `headLines` / `tailLines` bliver aldrig krympet.

### Hvad bliver vs. Hvad bliver skåret

| Tilfreds                    | minimal       | standard      | aggressiv     |
| --------------------------- | ------------- | ------------- | ------------- |
| Fejl / stakspor             | ✅ bevaret    | ✅ bevaret    | ✅ bevaret    |
| Testfejl                    | ✅ bevaret    | ✅ bevaret    | ✅ bevaret    |
| Byg fejl                    | ✅ bevaret    | ✅ bevaret    | ✅ bevaret    |
| Prøvebeståelser (udtalt)    | ✅ bevaret    | 🟡 kollapsede | 🟡 kollapsede |
| Rutineoutput (infologfiler) | 🟡 kollapsede | 🟡 kollapsede | ❌ faldt      |
| Fremskridtsbjælker          | 🟡 kollapsede | ❌ faldt      | ❌ faldt      |
| Banner / ASCII art          | 🟡 kollapsede | ❌ faldt      | ❌ faldt      |

### Garanti for linjeetaperne

- **Udfaldslinjer overlever.** En exit-statuslinje (`exit code 0` / `exit code 1`), et statussymbol med store bogstaver, såsom de scripts, der udskrives på en bestået check, og pipelinens egne `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]`-markører er undtaget fra `dropPatterns`, holdes altid af `includePatterns` og kollapsede aldrig (`severityVocabulary.ts:isOutcomeLine`, kaldet fra `lineFilter.ts`). Udførlige per-test-linjer (en per-test-linje, der slutter på `ok`, eller en `PASS` linje, der navngiver en testfil) kan stadig slettes: det er hvad jest/cargo include-listerne er til.
- **Et filter kan kun slette linjer, når dets kommando er bekræftet.** Filtervalg falder også tilbage til filterets egen `match.patterns`, og et indholdshit er confidence `0.25`. Linjesletningstrinene (`includePatterns` / `dropPatterns` / `collapsePatterns`) kræver derfor detektorkonfidens `>= 0.5` eller filterets eget `commands` mønster, der matcher den detekterede kommando (`index.ts:258`, `filterLoader.ts:filterMatchesCommand`). Ved svagere beviser bidrager filteret stadig med sine preserve/priority mønstre, det kan bare ikke slette noget.
- **Resultater med flere filer slettes pr. fil.** Et værktøjsresultat, der sammenkæder flere filer (`--- path ---`, `=== path ===`, `<file path=...>`), opdeles i segmenter, og hver enkelt beholder sin egen header plus et udsnit af sit eget indhold, hver med sit eget drop-antal (`smartTruncate.ts:splitFileSegments`). Færre end to overskrifter betyder ingen opdeling, så en enkelt-fil læsning bliver aldrig omformet.
- **En ikke-shell-læsning er ikke begrænset til ét indholdsdetektorhit.** For `read`/`glob`/`grep`-stilværktøjer skal en klassifikation have to tilpassede indholdsmønstre, før det generiske line/char loft gælder (`index.ts:isDocumentLikeRead`).

### At vælge den rigtige intensitet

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

### Konfiguration af intensitet

**Per-kombo** (i combo config):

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

**Programmatisk** :

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) er en `CompressionEngine` og har ingen `updateConfig` metode. Opdater en motors konfiguration gennem registreringshjælperen i stedet:

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### Bekræftelse af effekten

Brug** Bekræft Gate** (se nedenfor) for at bekræfte, at dit filter er sikkert ved din valgte intensitet:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## Tilpasset filterudvikling (v3.8.16 +)

`engines/rtk/filters/` biblioteket indeholder** 49 + indbygget filter JSON filer** . Du kan tilføje din egen for at komprimere output fra brugerdefinerede værktøjer, der ikke er dækket af standardindstillingerne.

### Filterskema (Zod)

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

### Eksempel: Python Traceback Filter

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

### Indlæser brugerdefinerede filtre

Placer filen på et anerkendt sted:

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

Filtre indlæses automatisk ved opstart via `loadRtkFilters()` i `open-sse/services/compression/engines/rtk/filterLoader.ts`. Indlæseren opdager filtre fra:

- Indbygget katalog: `open-sse/services/compression/engines/rtk/filters/`
- Brugermappe: `~/.omniroute/rtk/filters/`
- Projektmappe: `<project>/.rtk/filters/`

Sådan indlæses filtre programmatisk:

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### Validering

Filtre valideres mod Zod skemaet ved indlæsning. Et filter med dårlig struktur vil ikke indlæse og logge en fejl:

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

For at validere alle installerede filtre, ring til `runRtkFilterTests()`, som er eksporteret fra `open-sse/services/compression/engines/rtk/verify.ts`.

### Bedste praksis

1. **Inkluder altid `tests[]`** — de beviser, at dit filter virker og forhindrer regression
2. **Brug `matchOutput` til kortslutninger** — hvis en enkelt linje fortæller historien, skal du erstatte hele blokken
3. **Foretrækker `keep` frem for `strip`** — eksplicitte "bevar altid"-regler er sikrere end "fjern altid"
4. **Test på alle 3 intensitetsniveauer** — `minimal` udvider kun linjebudgettet, så et filter, der sletter for meget, er lige så synligt der; `aggressive` bør stadig bevare fejl
5. **Brug `unless` feltet** — guard kortslutninger med "udløs ikke, hvis X er til stede"

---

## Raw Output Recovery & Verify Gate

Når RTK komprimerer output aggressivt, kan du** gendan den originale tekst** til fejlretning, revision eller genafspilning.

### Hvordan Raw Output Recovery fungerer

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

### Aktivering af rå udgangslagring

**Per anmodning** (i combo config):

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

**Misligholdelse** : `rawOutput.enabled: false` (sparer lagerplads).

### Lageromkostninger

| Per anmodning                    | 1 MB kap     | 10 MB kap     |
| -------------------------------- | ------------ | ------------- |
| Gennemsnitlig komprimeret output | ~ 5KB        | ~ 5KB         |
| Rå output gemt                   | ~ 50-500KB   | ~ 500KB-5MB   |
| Med 1000 requests/day            | 50-500MB/day | 500MB-5GB/day |

> **Henstilling** : Aktiver kun rå output for** fejlretningssessioner** eller** stikprøvekontrol** , ikke altid tændt.

### Gendannelse af originalen

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

`pointerId` returneres i `CompressionStats.rtkRawOutputPointers[]` efter komprimering. Se `open-sse/services/compression/engines/rtk/rawOutput.ts:102` for funktionssignaturen.

### Bekræft porten

De**RTK Filterbekræftelse** (`open-sse/services/compression/engines/rtk/verify.ts`) validerer alle filtre mod deres `tests[]` og sikrer, at opførsel er korrekt på alle 3 intensitetsniveauer.

**Ring `runRtkFilterTests()`** for at køre verifikation:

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

**Hvad det validerer** :

1. Hvert filter indlæser og passerer skemavalidering
2. Hver `tests[]` -indgang producerer forventet output
3. `minimal` intensitet udvider linjebudgettet (x1,5), men anvender stadig hvert filtertrin
4. `aggressive` intensitet bevarer fejl, testfejl og stakspor
5. Komprimeret output er aldrig større end original input

- Kilde: `open-sse/services/compression/engines/rtk/` (motormoduler plus `filters/`)

- **Før sammenlægning af et filterskift** — sørger altid for, at testene består
- **Efter opgradering af RTK motor** — -skemaet kan have ændret sig
- **Periodisk i overvågning** — beskytter mod drift i testarmaturer
- **Når du tilføjer en ny tool/command familie** — beviser, at det nye filter virker

---

## Se også

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — Fuld oversigt over kompressionspipeline
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — Motorregister og indbyggede motorer
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — Brugerdefinerede motorer, sprogpakker, stablede pipelines
- Kilde: `open-sse/services/compression/engines/rtk/` (motormoduler plus `filters/`)
