# RTK Compression (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

RTK-compressie is OmniRoute's opdrachtbewuste compressie-engine voor terminal- en tooluitvoer. Deze is ontworpen voor sessies met programmeeragents, waarin de meeste contextgroei afkomstig is van testlogboeken, build-uitvoer, ruis van pakketbeheerders, shelltranscripten, Docker-uitvoer, git-uitvoer en stacktraces.

RTK kan rechtstreeks worden uitgevoerd met `defaultMode: "rtk"` of als eerste stap in een gestapelde pipeline, doorgaans:

```txt
rtk -> caveman
```

Deze volgorde comprimeert eerst ruisrijke machine-uitvoer en laat Caveman vervolgens de resterende tekst comprimeren.

Upstream RTK rapporteert een besparing van `60-90%` op opdrachtuitvoer. De voorbeeldsessie in de README gaat van `~118,000` standaardtokens naar `~23,900` RTK-tokens, wat een besparing van `79.7%` (`~80%`) oplevert. OmniRoute gebruikt dat upstreamgemiddelde voor de berekening van de gestapelde besparing met Caveman-invoercompressie:

```txt
RTK-gemiddelde: 80% bespaard
Caveman-invoer: 46% bespaard
Gestapeld:      1 - (1 - 0.80) * (1 - 0.46) = 89.2% bespaard
Bereik:         1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## Wat Het Comprimeert

De ingebouwde catalogus bevat momenteel 56 filters verdeeld over deze categorieën:

| Categorie | Voorbeelden                                                   |
| --------- | ------------------------------------------------------------- |
| `git`     | `git status`, `git branch`, `git diff`, `git log`             |
| `test`    | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, Cargo-tests    |
| `build`   | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx |
| `package` | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler |
| `shell`   | `ls`, `find`, `grep`, generieke shell-logs                    |
| `docker`  | `docker ps`, Docker-logs                                      |
| `infra`   | Terraform, OpenTofu, `systemctl status`                       |
| `generic` | JSON-output, stacktraces, generieke output-fallback           |

De detector in `open-sse/services/compression/engines/rtk/commandDetector.ts` classificeert de output
vóór de filterselectie. Filters kunnen ook matchen op commandopatroon of output-regex wanneer een
commandoklasse niet voldoende is.

## Filterresolutie

RTK laadt filters in deze volgorde:

1. Projectfilters uit `.rtk/filters.toml` en `.rtk/filters.json`, alleen wanneer ze worden vertrouwd.
2. Globale filters uit `DATA_DIR/rtk/filters.toml` en `DATA_DIR/rtk/filters.json`.
3. Ingebouwde filters uit `open-sse/services/compression/engines/rtk/filters/`.

Binnen hetzelfde bereik hebben RTK TOML-schema-v1-filters voorrang op OmniRoute JSON-filters. TOML-`match_command`-expressies worden vóór overeenkomsten op opdrachttype gecontroleerd, zodat een geïmporteerd opdrachtspecifiek filter een breder filter binnen dat bereik kan overschrijven. Het projectbereik heeft nog steeds voorrang op het globale bereik, ongeacht de bestandsindeling.

Projectfilters zijn bewust onderworpen aan een vertrouwenscontrole, omdat regex-filters kunnen wijzigen hoe tooluitvoer aan agents wordt getoond. Een projectfilterbestand wordt geaccepteerd wanneer aan een van deze voorwaarden wordt voldaan:

- `rtkConfig.trustProjectFilters` is `true`.
- `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1` is ingesteld.
- `.rtk/trust.json` bevat de overeenkomende SHA-256-hash voor het projectfilterbestand.

Voorbeeld van een vertrouwensbestand:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

De hashes zijn afzonderlijk: `filtersSha256` vertrouwt `.rtk/filters.json`, terwijl `filtersTomlSha256` `.rtk/filters.toml` vertrouwt. Als een van beide bestanden wordt bewerkt, wordt alleen de bijbehorende vertrouwensvermelding ongeldig. Globale bestanden worden door de beheerder geïnstalleerd en maken gebruik van het bestaande vertrouwensgedrag voor globale filters.

Aangepaste filters kunnen bestaan uit één filterobject of een array met filterobjecten. Ongeldige aangepaste filters worden overgeslagen en gemeld via diagnostische gegevens van `/api/context/rtk/filters`. Ongeldige ingebouwde filters leiden onmiddellijk tot een fout.

## Compatibiliteit met RTK TOML-schema v1

OmniRoute kan declaratieve filterbestanden die gebruikmaken van RTK TOML-schema v1 parseren, valideren, testen en installeren.
De ondersteunde velden zijn `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty` en `[[tests.<filter>]]`-inlinetests.
Onbekende velden, ongeldige of onveilige reguliere expressies, gelijktijdige regels voor verwijderen/behouden, bestanden groter dan
1 MiB en verwijzingen naar onbekende filters worden geweigerd. Een bestand waarvan de inlinetests mislukken, kan ter inspectie worden
gevalideerd, maar kan niet worden geïnstalleerd of geladen. Fouten bij het laden van aangepaste bestanden blijven
fail-open: het ongeldige bestand wordt overgeslagen en de overige filters blijven werken.

OmniRoute ontvangt tooluitvoer nadat de client deze al heeft vastgelegd. Daarom kan `filter_stderr = true`
de procesvastlegging niet wijzigen. Het veld wordt geaccepteerd als een no-op en de validatie retourneert een waarschuwing.
Dit wordt bewust omschreven als **compatibiliteit met RTK TOML-schema v1**, niet als volledige compatibiliteit
met het uitvoerbare RTK-bestand, shell-hooks, Rust-opdrachtimplementaties of de indeling van de trust-store.

De geavanceerde RTK-weergave van het dashboard accepteert geplakte of geüploade TOML. Validatie is alleen-lezen.
Bij installatie wordt `DATA_DIR/rtk/filters.toml` atomair en met beperkende machtigingen geschreven, waarna
de actieve filtercatalogus zonder herstart wordt vernieuwd. Voor het vervangen van een bestaand bestand is expliciete
`overwrite`-bevestiging vereist en wordt eerst `DATA_DIR/rtk/filters.toml.bak` aangemaakt.

## Filter-DSL

Filters gebruiken het JSON-schema dat wordt beschreven in [Indeling van compressieregels](./COMPRESSION_RULES_FORMAT.md).
De runtime past deze fasen in de volgende volgorde toe:

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> regels verwijderen/opnemen
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

Belangrijke velden:

| Veld                         | Doel                                                                                         |
| ---------------------------- | -------------------------------------------------------------------------------------------- |
| `rules.stripAnsi`            | Terminalkleur-/besturingsreeksen vóór het matchen verwijderen                                |
| `rules.filterStderr`         | Veelvoorkomende stderr-voorvoegsels vóór matchen/filteren normaliseren                       |
| `rules.replace`              | Geordende regexvervangingen toepassen                                                        |
| `rules.matchOutput`          | Een compacte samenvatting retourneren wanneer uitvoer overeenkomt met een bekende voorwaarde |
| `rules.matchOutput[].unless` | De verkorte afhandeling overslaan wanneer een fout-/mislukkingspatroon aanwezig is           |
| `rules.dropPatterns`         | Ruis veroorzakende regels verwijderen                                                        |
| `rules.includePatterns`      | Bruikbare regels verkiezen                                                                   |
| `rules.collapsePatterns`     | Herhaalde overeenkomende regels samenvouwen                                                  |
| `rules.deduplicate`          | Opt-in per filter: opeenvolgende dubbele regels samenvouwen                                  |
| `rules.truncateLineAt`       | Unicode-veilige afkapping per regel                                                          |
| `rules.onEmpty`              | Terugvalbericht als alle regels zijn weggefilterd                                            |
| `tests[]`                    | Inlinevoorbeelden die door de verificatiepoort worden gebruikt                               |

Van ingebouwde filters wordt verwacht dat ze inline `tests[]`-voorbeelden bevatten. Aangepaste filters zouden
deze ook moeten bevatten, vooral wanneer ze tussen projecten worden gedeeld.

## Regeldeduplicatie (twee lagen)

RTK voegt dubbele regels op twee onafhankelijke lagen samen:

1. **`deduplicate` per filter (opt-in, standaard `false`).** Een filter kan `rules.deduplicate: true`
   instellen om opeenvolgende dubbele regels _binnen de overeenkomende uitvoer van dat filter_ samen te voegen, vóór het afkappen.
   Dit wordt uitgevoerd in `lineFilter.ts`. Voor verouderde filters wordt dit automatisch ingeschakeld wanneer het filter
   `collapsePatterns` definieert. Schema: `deduplicate: z.boolean().default(false)` in
   `open-sse/services/compression/engines/rtk/filterSchema.ts`.
2. **Enginebrede `deduplicateThreshold` (standaard `3`).** Nadat alle filters zijn uitgevoerd, voegt de engine
   elke reeks van `>= deduplicateThreshold` identieke opeenvolgende regels in het volledige resultaat samen
   (`deduplicateRepeatedLines`, toegepast in `engines/rtk/index.ts`). Bij normalisatie wordt de waarde begrensd op 2–100.

De verwerking per filter wordt eerst uitgevoerd (binnen het filter) en de enginebrede verwerking als laatste (op de samengevoegde
uitvoer), zodat beide zonder dubbeltelling kunnen worden gecombineerd.

## Regels groeperen (`enableGrouping`)

Wanneer `rtkConfig.enableGrouping` `true` is (standaard `false`), voert RTK een aanvullende `groupSimilarLines`-bewerking
uit op het resultaat na deduplicatie, waarmee reeksen _bijna-equivalente_ (niet byte-identieke)
opeenvolgende regels worden samengevoegd. `rtkConfig.groupingThreshold` (standaard `3`) is de minimale reekslengte waarbij
groepering wordt geactiveerd. Dit is de structurele tegenhanger van `deduplicateThreshold`: deduplicatie verwerkt exacte herhalingen,
terwijl groepering „dezelfde vorm met kleine verschillen” verwerkt. Beide vlaggen maken deel uit van de `rtkConfig`-JSON
die in de tabel `key_value` wordt opgeslagen (zie Configuratie hierboven), zodat de instelling behouden blijft na herstarts.

## Structurele renderers (opt-in)

Een toolresultaat kan worden samengevat op basis van het formaat in plaats van te worden geknipt door de filters. Dit staat standaard uit en heeft alles nodig: de feature flag `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` (zie [Feature Flags](../reference/FEATURE_FLAGS.md) ), `rtkConfig.enableRenderers: true`, `rtkConfig.applyToToolResults: true` en een verzoek waarvan het compressiebeleid RTK toestaat (een `safe` request voert nooit RTK uit, dus het bereikt nooit dit pad). Als een van deze is uitgeschakeld, is de uitvoer byte-identiek aan de bestaande pijplijn. De vlag wordt één keer per verzoek gelezen op het compressie-ingangspunt en gaat met het verzoek mee naar de memoisatiesleutel en naar de compressiewerker; het kan niet worden ingesteld vanuit `stepConfig`.

Het eerste formaat is een verenigde `git diff` (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`). Het bewaart elke bestandskop, belangrijke metagegevens (aangemaakte, verwijderde, hernoemde, gekopieerde en in modus gewijzigde bestanden), elke hunk-header en elke gewijzigde regel, voegt een `# +N -M` telling toe per bestand berekend op basis van de hele invoer, en verwijdert blob-ID's en ongewijzigde context. Verzending woont in `engines/rtk/renderers/structural.ts`:

- Het draait op de originele uitvoer, vóór enige filter, ontdubbeling of afkapping. Een geaccepteerde samenvatting gaat rechtstreeks naar token-accounting en het bewaren van onbewerkte output.
- Het formaat komt van het gecorreleerde shell-commando (`git diff` / `git show`) als dat er is, anders van een diff-handtekening op de eerste regel. Niet-shell-tools, assistent-tekst- en codeblokken worden hier nooit naartoe gerouteerd, met één uitzondering: de native `Grep` tool (zie "Zoekovereenkomsten" hieronder), geselecteerd op toolnaam; in een Responses-body is alleen een in aanmerking komende `local_shell_call_output`. Anthropic `tool_result` blokken gemarkeerd met `is_error: true` of met `cache_control` worden onaangeroerd geretourneerd, zoals voorheen.
- Een herkend verschil dat niet getrouw kan worden samengevat, wordt geretourneerd** onveranderd** : gecombineerde (samenvoeg) diffs, conflictmarkeringen, binaire secties (`Binary files … differ`, `GIT binary patch`), hunks waarvan de gedeclareerde regelaantallen niet overeenkomen, word-diff-uitvoer (`--word-diff`, `--color-words` of een hunk zonder gewijzigde regels), afgekapte secties of volgtekst. Hetzelfde is van toepassing wanneer de samenvatting `maxLinesPerResult` / `maxCharsPerResult` overschrijdt (na de intensiteitsschaling van `effectiveMaxLines`, die nooit onder één regel gaat, dus een `maxLinesPerResult` van `0` is hier een budget van één regel; op het oude pad wordt elke output langer dan één regel afgesneden, maar de volledige kop en staart behouden) of niet kleiner is in tokens.
- Analyseplafond: invoer van meer dan 512 KiB, 8.192 regels of 16 KiB (UTF-8 bytes) op één regel slaat de parser over en gebruikt de oudere RTK; de regel `rtk:structural:over-budget` wordt vastgelegd zodat de incidentie kan worden gemeten.
- Een project- of globaal filter dat overeenkomt met de opdracht, een expliciet ingeschakeld filter of een overeenkomend filter dat expliciet is uitgeschakeld, behoudt het oude pad. De `rtkConfig.renderers` toelatingslijst wordt vergeleken met de indelingsnaam (`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`, `aws`, een runnernaam voor testuitvoer en de onderstaande lijstindelingen).

### Bestandsvermeldingen

`engines/rtk/renderers/fileListing.ts` vat de directory- en bestandsvermeldingen samen. Elke naam en pad wordt bewaard; alleen kolommen die geen padinformatie bevatten, worden verwijderd. Namen op de toelatingslijst tussen haakjes.

| Bron (`rtkConfig.renderers` naam)                         | Erkend door                                                                                                                                                          | Samenvatting                                                                                                                                                                                                                                                                                                         |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ls -l` (`shell-ls`)                                      | gecorreleerd commando met een kort optiecluster dat `l` bevat                                                                                                        | `total` regel, dan `mode size name` per invoer (symlinks behouden `name -> target`). Het aantal links en datums vallen weg; een identieke owner/group op elke regel wordt één `owner:group` regel, anders blijft deze per invoer staan.                                                                              |
| `find` (`shell-find`)                                     | gecorreleerd commando                                                                                                                                                | Paden gegroepeerd per map als `dir/ (N)` plus de N ingesprongen namen, in volgorde van eerste verschijning. Een map met minder dan 3 vermeldingen behoudt de volledige paden.                                                                                                                                        |
| `tree` (`shell-tree`)                                     | gecorreleerd commando, of (geen commando) een hoofdregel, een connector op regel 2 en een voettekst waarvan de tellingen overeenkomen                                | Twee spaties per niveau in plaats van tekens te tekenen (Unicode-, ASCII en niet-afbrekende spaties), `/` na een directory met onderliggende elementen, voettekst woordelijk behouden.                                                                                                                               |
| Native `Glob` en directoryvermeldingen (`native-listing`) | gereedschapsnaam `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` of `dir` (elk geval) | Eén pad per regel, optioneel achter een `Found N files` header waarvan de telling moet overeenkomen. Gegroepeerd zoals voor `find`, maar een reeks paden eindigt wanneer de map verandert, omdat de volgorde van een Glob-resultaat betekenisvol is. De `tool_result` /tool-berichtenenvelop wordt nooit aangeraakt. |

Er wordt een vermelding geretourneerd** onveranderd** wanneer een regel niet is geclassificeerd: een diagnose (`find: …: Permission denied`, `ls: cannot open …`), een afknottingsnoot, zoekovereenkomsten (`path:12:text`), een verkeerd aantal `Found N` of boomvoetteksten, gemengde CRLF/LF uitgangen (een enkele CR kan deel uitmaken van een naam), of een optie die de lay-out verandert (`ls -i`/`-R`/`--full-time`, `find -exec` /`-printf`/`-print0`/`-ls`, `tree -f`/`-F`/`-s`/`-J`). CRLF-lijsten worden gelezen en samengevat met LF. `ls` zonder `-l`, een pijp naar alles behalve `head`/`tail`/`sort`/`uniq`/`cat` en een `find` of `ls`-resultaat zonder gecorreleerd commando blijven op het oude pad. Zonder een besparing in tokens, of boven de RTK regel- en tekenlimieten, blijft het origineel ook behouden.

### Zoekovereenkomsten (`rg`, `grep`, `ag`, native `Grep`)

`renderSearchMatches` (`renderers/searchMatches.ts`, format `shell-grep`) vat de zoekuitvoer in de inhoudsmodus samen, waarbij elke regel `path:line:text` (`rg -n`, `grep -rn`) is. Per bestand, in volgorde van het eerst gezien, houdt het het pad bij, het totale aantal overeenkomsten, de eerste vijf overeenkomsten woordelijk (inclusief regelnummer) en een `(+N omitted)` telling; een `N matches in M files` koptekst van één regel opent de samenvatting. De opdracht wordt herkend door de gecorreleerde shell-aanroep (`rg`, `grep`, `ag`) en de uitvoer moet ook worden geopend als een matchlijst, anders wordt het oude pad uitgevoerd. Voor `rg` en `grep` moet het commando ook om regelnummers vragen (`-n`, `--line-number`, `--vimgrep`; de laatste van `-n` / `-N` / `--no-line-number` wint): zonder hen is een numeriek voorvoegsel de bestandsinhoud, niet een locatie, dus de uitvoer komt onveranderd terug.

Het eigen `Grep` gereedschap wordt op basis van de gereedschapsnaam (hoofdlettergevoelig) door `NATIVE_TOOL_ROUTES` in `structural.ts` geleid, omdat RTK nooit shell-filters uitvoert op niet-shell-gereedschappen. De uitvoer in de inhoudsmodus wordt op dezelfde manier samengevat; een optionele `Found N matches` header en een `[Showing results with pagination = …]` footer worden woordelijk bewaard, zodat de envelop blijft bestaan. `files_with_matches`, count en "no matches" uitgangen worden niet geopend als een matchlijst en blijven op het oude pad.

De renderer valideert de hele lijst en weigert de eerste regel die niet past: een contextregel (`path-12-text`) of `--` scheidingsteken, een `Binary file … matches` melding, een I/O fout zoals `rg: … No such file or directory`, een lege regel, een niet-numeriek regelveld of een pad met een dubbelzinnige dubbele punt (een Windows-schijfpad). Een vermelding die geldig begint en eindigt met een onbekende regel, wordt daarom volledig geretourneerd, nooit met een gedeeltelijke telling.

### Git-status (`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, formaat `git-status`) accepteert alleen de tekstuele v1-vorm: een optionele `## branch` regel, daarna `XY path` invoer. Het houdt de aftakking woordelijk en splitst de vermeldingen op in `staged`, `unstaged`, `unmerged`, `untracked` en `ignored`, elk met zijn totaal. Onder beide assen verschijnt een bestand dat op beide assen is gewijzigd (`MM`), met de letter van elke as; hernoemen en kopiëren behouden beide zijden (`R old.ts -> new.ts`). Geënsceneerde, niet-geënsceneerde en niet-samengevoegde inzendingen worden volledig vermeld; niet-bijgehouden en genegeerde bestanden worden gegroepeerd per map met een totaal en hun eerste drie namen. Geciteerde paden (namen met spaties of speciale bytes) worden weergegeven als geschreven en nooit opnieuw gegroepeerd.

Het commando moet om dit formaat vragen (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); de voor mensen leesbare `git status` blijft op het oude pad. `-z`-uitvoer (NUL gescheiden), porselein v2, kleurcodes, onbekende statusletters, een hernoeming zonder beide zijden, een `##`-regel na de eerste of een willekeurige regel worden volledig geretourneerd: `-z` en v2 worden alleen door het commando herkend, zodat ze nooit een afknottingsfilter bereiken.

### Testrunner-uitvoer (Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) vat een testrun samen die aantoonbaar is geslaagd. Het formaat wordt genoemd door het gecorreleerde commando (`vitest`, `jest`, `pytest`, ook achter `npx`, `pnpm exec`, `yarn`, `python -m` en `uv run`); een pakketscript zoals `npm test` routeert alleen wanneer de uitvoer zelf de runner identificeert. Zonder commando wordt niets geraden. De `rtkConfig.renderers`-namen op de toelatingslijst zijn `test-vitest`, `test-jest` en `test-pytest`, en een geaccepteerde samenvatting heeft de tag `rtk-render:test-summary`.

- **Bewaard:** de eigen totalen van de loper (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` en de laatste `N passed, M skipped in Xs` regel), achter een notitie van één regel met het aantal weggelaten voortgangsregels. Passende regels per bestand, per test en voortgangspunt worden geschrapt.
- **De classificatie is streng.** De uitvoer wordt gelezen zonder dat ANSI-codes zijn verwijderd (de samenvatting bevat er geen), en elke niet-lege regel moet er een zijn die de loper afdrukt voor een passerende run. De tellingen van de loper moeten overeenkomen met elkaar (de aangegeven totalen zijn gelijk aan de uitkomsten) en met de voortgangslijnen (pytest dots en `PASSED` lijnen tegen de eindtellingen, Vitest en Jest-regels per bestand tegen de dossier- en suitetellingen), en de definitieve samenvatting moet aanwezig zijn. `failed: 0` / `0 failed` wordt geaccepteerd; elke mislukte of fouttelling boven nul is dat niet. De faalwachten van `renderTestGreen` (`hasFailureSignal`) lopen over de lijnen die worden bijgehouden.
- **Al het overige wordt in zijn geheel geretourneerd** , niet doorgegeven aan de oudere filters: een storing, snapshot diff of stacktrace, een console- of `stdout |` blok, pytest-waarschuwingen, dekkingstabellen, een ontbrekende of ingekorte samenvatting, uitgebreide Jest-koppen, xdist- of watch-modus-uitvoer, terminal-hertekencodes (cursorbeweging, wislijn), een gemengd runner-formaat of tellingen die niet kloppen.
- Invoer via het bovenstaande analyseplafond gebruikt nog steeds de oude RTK (een testopdracht over de plafondrecords `rtk:structural:over-budget`).

**Herhaalde logboeken** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`, formaatnaam `docker-logs`). Het formaat is alleen afkomstig van de gecorreleerde opdracht. De renderer vouwt een reeks `>= 3` regels samen die byte-identiek, opeenvolgend en routinematig zijn (niveaus `TRACE`, `DEBUG`, `INFO`, `NOTICE`, met een optioneel opstelvoorvoegsel en tijdstempel) in de eerste regel plus `[N repetições omitidas]`, waarbij `N` het aantal verwijderde regels is. Het telt uitvoeringen met dezelfde helper die de oudere deduplicator gebruikt (`identicalRunLength`), waarvan de uitvoer ongewijzigd blijft. Al het andere wordt letterlijk en in de juiste volgorde gekopieerd: diagnostische niveaus (`WARN`, `ERROR`, `FATAL`, ...) zelfs als ze worden herhaald, routineregels die een foutwoord uit het gedeelde ernstvocabulaire vermelden of een resultaat bevatten (`started`, `finished`, `listening`, ...), vervolgregels (stapelframes, payloads, lege regels) en een routinerecord dat vervolgregels bezit. Twee bursts gescheiden door een andere lijn worden afzonderlijk geteld. Een invoer die al een regel bevat in de vorm van een weglatingsmarkering is dubbelzinnig en wordt onveranderd geretourneerd, net als elke tekst die niet kan worden samengevouwen.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) comprimeert één ingesprongen JSON document. Het valideert de hele tekst met `JSON.parse` en verwijdert vervolgens alleen de witruimte tussen tokens (spatie, tab, CR, LF) met een lineaire tekenreeksbewuste scan, zodat de uitvoer geen herserialisatie is: sleutelvolgorde, dubbele sleutels, nummerlexemen (`9007199254740993`, `1.50`, `1E+400`) en tekenreeksontsnappingen komen byte-voor-byte naar buiten terwijl ze binnenkomen, en witruimte binnen tekenreeksen blijft behouden.

- Routering: het gecorreleerde commando moet `jq`, `cat <file>.json` of `aws` zijn zonder `--output` vlag of `--output json` (elke andere `--output` blijft op het oude pad). De tekst moet beginnen met `{` of `[`. Een oproep zonder opdracht wordt nooit naar JSON gerouteerd. De `rtkConfig.renderers` toelatingslijst komt overeen met `json-output` voor `jq`/`cat` en `aws` voor `aws`, dezelfde namen die de oudere detector gebruikt.
- Reeds compacte JSON, of een document zonder witruimte om te verwijderen, wordt geretourneerd** onveranderd** . Er is geen bemonsterings- of weglatingsmodus.
- Tekst die niet precies één geldig document is (afgekapt, komma aan het einde, meerdere aaneengeschakelde documenten, woorden aan het einde) wordt ongewijzigd geretourneerd.
- Een gecomprimeerd document dat niet in `maxCharsPerResult` past, wordt ongewijzigd geretourneerd, net als bij elk ander formaat.
- Invoer boven het analyseplafond (512 KiB, 8.192 regels, 16 KiB op één regel) gaat naar de oude RTK zonder dat de parser wordt aangeroepen (`rtk:structural:over-budget`).
- Als het structurele pad is ingeschakeld, bereikt een oproep die naar JSON wordt gerouteerd niet langer de oudere `structured-table` renderer: een JSON array van objecten wordt gecomprimeerd met elke rij en kolom, of intact gehouden, in plaats van in een tabel te worden geknipt. De tabelrenderer is ongewijzigd en bedient nog steeds alle andere gevallen (vlag uit, invoer boven budget, een andere opdracht).

## Codecommentaar verwijderen (`stripCodeComments` / `preserveDocstrings`)

Wanneer `rtkConfig.applyToCodeBlocks` is ingeschakeld, kan RTK ook commentaar uit afgebakende codeblokken verwijderen:

- `stripCodeComments` (standaard `false`) — opt-in. Wanneer dit `true` is, verwijdert RTK commentaar uit afgebakende JavaScript-
  en TypeScript-blokken. Historisch gezien werd de vlag wel uitgelezen maar nooit toegepast, waardoor de standaardwaarde
  op „behouden” blijft staan om een ongemerkte productiewijziging te voorkomen.
- `preserveDocstrings` (standaard `true`) — bij het verwijderen van commentaar blijven JSDoc-/`/** … */`-blokcommentaren
  behouden (ze bevatten API-documentatie die meer waard is dan de bytes die ze kosten). Stel dit in op `false` om
  die ook te verwijderen.

Het verwijderen van commentaar is geïmplementeerd in `open-sse/services/compression/engines/rtk/codeStripper.ts`. Hiervoor wordt
de **TypeScript-parser** gebruikt (geen regex), zodat tekenreeks-, template- en regex-literalen nooit ten onrechte
als commentaar worden beschouwd. Bovendien wordt de verwerking volledig afgebroken wanneer JSX wordt gedetecteerd (zodat commentaar in JSX-expressiecontainers
nooit wordt beschadigd). Het verwijderen van commentaar is momenteel alleen van toepassing op **JavaScript en TypeScript** — andere
talen in de `CodeLanguage`-verzameling van de stripper (Python, Rust, Go, Ruby, Java) ondergaan wel samenvoeging van lege regels en
witruimte, maar geen commentaarverwijdering. De verwerking van het opgeschoonde blok wordt in
`rulesApplied` gelabeld als `rtk:code-strip`.

> **Opmerking — GCF / tabulaire codering is een afzonderlijke engine.** RTK bevat **niet** de tabulaire/kolomgebaseerde JSON-encoder „GCF”
> (Graph Compact Format). Die encoder — die een oudere
> `omni-tabular`-encoder heeft vervangen — bevindt zich in de **headroom**-engine
> (`open-sse/services/compression/engines/headroom/`, met de meegeleverde codec onder
> `headroom/gcf/`). Deze staat los van de hier gedocumenteerde RTK-filterpijplijn.

## Configuratie

Algemene instellingen zijn beschikbaar via `/api/settings/compression`. RTK-specifieke instellingen zijn ook
beschikbaar via `/api/context/rtk/config`.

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

`enabledFilters` en `disabledFilters` gebruiken filter-id's, bijvoorbeeld `test-vitest` of `git-diff`.

De volledige structuur van `rtkConfig` wordt gedefinieerd door `RtkConfig` / `DEFAULT_RTK_CONFIG` in
`open-sse/services/compression/types.ts`. Het volledige object wordt als één JSON-waarde opgeslagen in
de SQLite-tabel `key_value` onder `namespace = "compression"`, `key = "rtkConfig"`
(`src/lib/db/compression.ts`) en bij het lezen genormaliseerd door `normalizeRtkConfig`. Daardoor wordt elk onderstaand
veld — inclusief `enableGrouping`, `groupingThreshold`, `stripCodeComments` en `preserveDocstrings` —
via dezelfde opslag heen en terug verwerkt en blijft het na een herstart behouden.

| Sleutel                | Standaardwaarde | Doel                                                                                                       |
| ---------------------- | --------------- | ---------------------------------------------------------------------------------------------------------- |
| `deduplicateThreshold` | `3`             | Voor de hele engine: minimaal aantal opeenvolgende identieke regels om samen te vouwen (begrensd op 2–100) |
| `enableGrouping`       | `false`         | Opt-in: reeksen vrijwel gelijkwaardige opeenvolgende regels samenvoegen                                    |
| `groupingThreshold`    | `3`             | Minimale reeks opeenvolgende vergelijkbare regels waarbij groepering wordt geactiveerd                     |
| `stripCodeComments`    | `false`         | Opt-in: commentaar uit omheinde codeblokken verwijderen (vereist `applyToCodeBlocks`)                      |
| `preserveDocstrings`   | `true`          | Bij het verwijderen van commentaar JSDoc-/`/** … */`-blokken behouden                                      |

## API

| Route                              | Methode | Doel                                                   |
| ---------------------------------- | ------- | ------------------------------------------------------ |
| `/api/context/rtk/config`          | GET     | RTK-configuratie lezen                                 |
| `/api/context/rtk/config`          | PUT     | RTK-configuratie bijwerken                             |
| `/api/context/rtk/filters`         | GET     | Filtercatalogus en laaddiagnostiek weergeven           |
| `/api/context/rtk/import`          | POST    | RTK TOML-schema-v1-bestanden valideren of installeren  |
| `/api/context/rtk/test`            | POST    | Voorvertoning van RTK-compressie voor één tekstpayload |
| `/api/context/rtk/raw-output/[id]` | GET     | Bewaarde, geredigeerde ruwe uitvoer lezen              |
| `/api/compression/preview`         | POST    | Voorvertoning van elke compressiemodus                 |

RTK-testpayload:

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Payload voor compressievoorvertoning:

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

Beheerroutes vereisen beheerauthenticatie voor het dashboard of het overeenkomende API-sleutelbeleid.

Payload voor RTK TOML-validatie:

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

Gebruik `"action": "install"` om het gevalideerde bestand globaal te installeren. Voeg `"overwrite": true` alleen toe
nadat u de vervanging van een bestaand globaal bestand hebt gecontroleerd en bevestigd.

## Herstel van ruwe uitvoer

RTK retourneert normaal gesproken alleen gecomprimeerde tekst. Voor foutopsporing kan `rawOutputRetention` geredigeerde
ruwe uitvoer bewaren:

| Waarde     | Gedrag                                                      |
| ---------- | ----------------------------------------------------------- |
| `never`    | Ruwe uitvoer niet bewaren                                   |
| `failures` | Alleen uitvoer van waarschijnlijke fouten bewaren           |
| `always`   | Alle gecomprimeerde ruwe RTK-uitvoer bewaren, na redigering |

Bewaarde bestanden worden opgeslagen onder:

```txt
DATA_DIR/rtk/raw-output/
```

Geheimen worden vóór opslag geredigeerd, waaronder gangbare bearer-tokens, API-sleutels, Slack-tokens,
AWS-toegangssleutels en waarden in toewijzingsvorm zoals `token=...`, `secret=...` en `password=...`. Analyses
slaan alleen de verwijzings-id, grootte en hashmetadata op.

## Verificatiepoort

De gerichte verificatiepoort voert ingebouwde tests voor inlinefilters uit zonder externe opdrachten via een shell aan te roepen:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

De bredere RTK-poort is:

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Voer vóór een release de brede compressiepoort uit:

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## RTK uitbreiden

1. Voeg een JSON-filterbestand toe of werk er een bij.
2. Neem ten minste één `tests[]`-voorbeeld op dat het belangrijke gedrag aantoont.
3. Voeg voor nieuwe opdrachtfamilies een fixture toe onder `tests/unit/compression/fixtures/rtk/`.
4. Voeg dekking voor opdrachtdetectie toe wanneer je een nieuwe uitvoerklasse introduceert.
5. Voer de verificatiepoort en de brede RTK-poort uit.
6. Als het filter projectspecifiek is, commit dan `.rtk/filters.json` en vernieuw `.rtk/trust.json` pas na beoordeling.

---

## Intensiteitsniveaus (v3.8.16 +)

RTK ondersteunt** 3 intensiteitsniveaus** die afweging tussen** compressie agressiviteit** En** veiligheid** . Het niveau wordt ingesteld via `config.intensity` in de engine-configuratie.

### De 3 niveaus

| Niveau                 | Lijnbudget (`maxLinesPerResult` x)  | Kop/staart behouden | Tokenbesparingen | Risico    | Beste voor                        |
| ---------------------- | ----------------------------------- | ------------------- | ---------------- | --------- | --------------------------------- |
| `minimal`              | x1,5 (180 regels bij standaard 120) | 24 / 24             | ~20-40%          | Zeer laag | Productie met kritische context   |
| `standard` (standaard) | x1 (120 regels)                     | 24 / 24             | ~50-70%          | Laag      | Dagelijkse codeersessies          |
| `aggressive`           | x0,5 (60 regels)                    | 16 / 16             | ~70-90%          | Medium    | Lange sessies, maximale besparing |

Intensiteit schaalt alleen de**line/char budget** . Het is geen veiligheidsschakelaar: elke filterfase loopt op elk niveau, dus `minimal` laat nog steeds de `dropPatterns` match van een filter vallen en past nog steeds de `includePatterns` toe.

### Waar de afkapping plaatsvindt

Het budget wordt berekend in `open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`), geschaald naar `maxLinesPerResult` / `maxCharsPerResult` op de call-site (`index.ts:369-374`), en afgedwongen door `smartTruncate()` (`engines/rtk/smartTruncate.ts`):

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

Zowel de** hoofd** En** staart** van elke sectie blijven behouden; de middelste inhoud wordt verwijderd wanneer de afkapping in werking treedt. Ernstlijnen en lijnen die overeenkomen met de `preserve.*Patterns` van een filter worden buiten die segmenten gehouden, en de `[rtk:truncated N lines]` markering wordt na het passeren van de char opnieuw geteld, zodat het getal in de tekst altijd overeenkomt met wat er ontbreekt.

Wanneer `maxLinesPerResult` `1` of meer is en het geschaalde budget te klein is voor de volledige kop en staart, krimpt de eindkap beide in verhouding tot ze passen, inclusief de markeringslijn. De ernstlijnen komen nog steeds bovenaan, dus een output met veel ervan kan langer zijn dan het budget. Deze lijnstap verlaat altijd de eerste en de laatste regel, dus het kleinste resultaat is drie regels; de tekenlimiet kan nog verder worden verlaagd. `0` behoudt de volledige kop en staart, en de eigen `headLines` / `tailLines` van een filter worden nooit gekrompen.

### Wat blijft versus wat er wordt afgesneden

| Inhoud                          | minimaal      | standaard     | agressief     |
| ------------------------------- | ------------- | ------------- | ------------- |
| Fouten / stacktraces            | ✅ behouden   | ✅ behouden   | ✅ behouden   |
| Testmislukkingen                | ✅ behouden   | ✅ behouden   | ✅ behouden   |
| Bouwfouten                      | ✅ behouden   | ✅ behouden   | ✅ behouden   |
| Testresultaten (uitgebreid)     | ✅ behouden   | 🟡 stortte in | 🟡 stortte in |
| Routine-uitvoer (infologboeken) | 🟡 stortte in | 🟡 stortte in | ❌ viel       |
| Voortgangsbalken                | 🟡 stortte in | ❌ viel       | ❌ viel       |
| Banner / ASCII kunst            | 🟡 stortte in | ❌ viel       | ❌ viel       |

### Garanties van de lijntrappen

- **Uitkomstlijnen blijven bestaan.** Een exit-statusregel (`exit code 0` / `exit code 1`), een statustoken in hoofdletters, zoals de scripts die worden afgedrukt bij een geslaagde cheque, en de eigen `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]`-markeringen van de pijplijn zijn vrijgesteld van `dropPatterns`, worden altijd bewaard door `includePatterns` en zijn nooit samengevouwen (`severityVocabulary.ts:isOutcomeLine`, aangeroepen vanuit `lineFilter.ts`). Uitgebreide per-test-regels (een per-test-regel die eindigt op `ok`, of een `PASS`-regel die een testbestand een naam geeft) kunnen nog steeds worden weggegooid: daar zijn de jest/cargo include-lijsten voor.
- **Een filter kan alleen regels verwijderen als zijn opdracht is bevestigd.** De filterselectie valt ook terug op de eigen `match.patterns` van het filter, en één inhoudshit is vertrouwen `0.25`. De regelverwijderingsfasen (`includePatterns` / `dropPatterns` / `collapsePatterns`) vereisen daarom detectorbetrouwbaarheid `>= 0.5` of het eigen `commands` patroon van het filter dat overeenkomt met het gedetecteerde commando (`index.ts:258`, `filterLoader.ts:filterMatchesCommand`). Op zwakker bewijsmateriaal draagt het filter nog steeds zijn preserve/priority patronen bij, maar het kan gewoon niets verwijderen.
- **Resultaten met meerdere bestanden worden per bestand weggelaten.** Een toolresultaat dat verschillende bestanden (`--- path ---`, `=== path ===`, `<file path=...>`) aaneenschakelt, wordt opgesplitst in segmenten en elk behoudt zijn eigen header plus een deel van zijn eigen inhoud, elk met zijn eigen drop-count (`smartTruncate.ts:splitFileSegments`). Minder dan twee headers betekent dat er geen splitsing plaatsvindt, zodat het lezen van één bestand nooit wordt gewijzigd.
- **Een niet-shell-lezing is niet beperkt tot één inhoudsdetectorhit.** Voor `read`/`glob`/`grep`-stijltools heeft een classificatie twee uitgelijnde inhoudspatronen nodig voordat de generieke line/char limiet van toepassing is (`index.ts:isDocumentLikeRead`).

### Het kiezen van de juiste intensiteit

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

### Intensiteit configureren

**Per combo** (in combo-configuratie):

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

**Programmatisch** :

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) is een `CompressionEngine` en heeft geen `updateConfig` methode. Update in plaats daarvan de configuratie van een engine via de registerhelper:

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### Het effect verifiëren

Gebruik de** Controleer poort** (zie hieronder) om te bevestigen dat uw filter veilig is bij de door u gekozen intensiteit:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## Ontwikkeling van aangepaste filters (v3.8.16 +)

De `engines/rtk/filters/` map bevat** 49 + ingebouwde filter JSON bestanden** . U kunt uw eigen tools toevoegen om de uitvoer van aangepaste tools te comprimeren die niet onder de standaardinstellingen vallen.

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

### Voorbeeld: Python Traceback-filter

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

### Aangepaste filters laden

Plaats het bestand op een erkende locatie:

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

Filters worden automatisch geladen bij het opstarten via `loadRtkFilters()` in `open-sse/services/compression/engines/rtk/filterLoader.ts`. De lader ontdekt filters van:

- Ingebouwde catalogus: `open-sse/services/compression/engines/rtk/filters/`
- Gebruikersmap: `~/.omniroute/rtk/filters/`
- Projectdirectory: `<project>/.rtk/filters/`

Om filters programmatisch te laden:

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### Geldigmaking

Filters worden tijdens het laden gevalideerd op basis van het Zod schema. Een filter met een slechte structuur kan niet worden geladen en er wordt een fout geregistreerd:

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

Om alle geïnstalleerde filters te valideren, roept u `runRtkFilterTests()` aan, dat wordt geëxporteerd vanuit `open-sse/services/compression/engines/rtk/verify.ts`.

### Beste praktijken

1. **Voeg altijd `tests[]`** — ze bewijzen dat uw filter werkt en voorkomen regressies
2. **Gebruik `matchOutput` bij kortsluiting** — als een enkele regel het verhaal vertelt, vervang dan het hele blok
3. **Geef de voorkeur aan `keep` boven `strip`** — expliciete "altijd behouden"-regels zijn veiliger dan "altijd verwijderen"
4. **Test op alle 3 de intensiteitsniveaus** — `minimal` verbreedt alleen het lijnbudget, dus een filter dat te veel verwijdert, is daar ook zichtbaar; `aggressive` zou nog steeds fouten moeten behouden
5. **Gebruik het `unless` veld** — bewaakt kortsluitingen met "trigger niet als X aanwezig is"

---

## Herstel van onbewerkte uitvoer en poort verifiëren

Wanneer RTK de uitvoer agressief comprimeert, kan dat** de originele tekst herstellen** voor foutopsporing, audit of opnieuw afspelen.

### Hoe herstel van ruwe uitvoer werkt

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

### Opslag van onbewerkte uitvoer inschakelen

**Per aanvraag** (in combo-configuratie):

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

**Standaard** : `rawOutput.enabled: false` (bespaart opslagruimte).

### Opslagkosten

| Per aanvraag                      | 1MB cap      | Maximaal 10 MB |
| --------------------------------- | ------------ | -------------- |
| Gemiddelde gecomprimeerde uitvoer | ~ 5KB        | ~ 5KB          |
| Ruwe uitvoer opgeslagen           | ~ 50-500 KB  | ~ 500KB-5MB    |
| Met 1000 requests/day             | 50-500MB/day | 500MB-5GB/day  |

> **Aanbeveling** : Schakel alleen onbewerkte uitvoer in voor** foutopsporingssessies** of** steekproefsgewijs auditeren** , niet altijd aan.

### Het origineel terugvinden

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

De `pointerId` wordt na compressie geretourneerd in `CompressionStats.rtkRawOutputPointers[]`. Zie `open-sse/services/compression/engines/rtk/rawOutput.ts:102` voor de functiehandtekening.

### De verificatiepoort

De**RTK -filterverificatie** (`open-sse/services/compression/engines/rtk/verify.ts`) valideert alle filters op basis van hun `tests[]` en zorgt ervoor dat het gedrag correct is op alle drie de intensiteitsniveaus.

**`runRtkFilterTests()`** verificatie uitvoeren:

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

**Wat het valideert** :

1. Elk filter laadt en passeert schemavalidatie
2. Elke `tests[]` invoer levert de verwachte output op
3. `minimal` intensiteit vergroot het lijnbudget (x1,5), maar past nog steeds elke filterfase toe
4. `aggressive` intensiteit behoudt fouten, testfouten en stacktraces
5. Gecomprimeerde uitvoer is nooit groter dan de originele invoer

- Bron: `open-sse/services/compression/engines/rtk/` (motormodules plus `filters/`)

- **Voordat u een filterwissel samenvoegt** — zorgt er altijd voor dat de tests slagen
- **Na het upgraden RTK engine** — schema is mogelijk gewijzigd
- **Periodiek in monitoring** — beschermt tegen drift in testopstellingen
- **Bij het toevoegen van een nieuwe tool/command familie** — bewijst dat het nieuwe filter werkt

---

## Zie ook

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — Volledig overzicht van de compressiepijplijn
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — Motorregister en ingebouwde motoren
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — Aangepaste motoren, taalpakketten, gestapelde pijplijnen
- Bron: `open-sse/services/compression/engines/rtk/` (motormodules plus `filters/`)
