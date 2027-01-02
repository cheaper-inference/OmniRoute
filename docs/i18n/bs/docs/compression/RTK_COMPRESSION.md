# RTK Compression (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

# RTK kompresija

RTK kompresija je OmniRoute-ov mehanizam za kompresiju koji prepoznaje komande za izlaz terminala i alata. Dizajniran je za sesije agenata za kodiranje gdje većina rasta konteksta dolazi od testnih logova, izlaza build-a, šuma menadžera paketa, transkripata shell-a, Docker izlaza, git izlaza i stack trace-ova.

RTK se može pokrenuti direktno sa `defaultMode: "rtk"` ili kao prvi korak u složenom cjevovodu (pipeline), obično:

```txt
rtk -> caveman
```

Taj redoslijed prvo komprimuje bučni mašinski izlaz, a zatim omogućava Caveman-u da kondenzuje preostali tekst.

Upstream RTK izvještava o `60-90%` uštede na izlazu komandi. Njegova README probna sesija ide od `~118,000` standardnih tokena do `~23,900` RTK tokena, što je `79.7%` uštede (`~80%`). OmniRoute koristi taj upstream prosjek za proračun složene uštede sa Caveman kompresijom ulaza:

```txt
RTK average:    80% saved
Caveman input: 46% saved
Stacked:       1 - (1 - 0.80) * (1 - 0.46) = 89.2% saved
Range:         1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## Šta komprimuje

Ugrađeni katalog trenutno dolazi sa 56 filtera raspoređenih u ove kategorije:

| Kategorija | Primjeri                                                      |
| ---------- | ------------------------------------------------------------- |
| `git`      | `git status`, `git branch`, `git diff`, `git log`             |
| `test`     | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, Cargo testovi  |
| `build`    | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx |
| `package`  | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler |
| `shell`    | `ls`, `find`, `grep`, generički shell logovi                  |
| `docker`   | `docker ps`, Docker logovi                                    |
| `infra`    | Terraform, OpenTofu, `systemctl status`                       |
| `generic`  | JSON izlaz, stack traceovi, generički rezervni izlaz          |

Detektor u `open-sse/services/compression/engines/rtk/commandDetector.ts` klasificira izlaz
prije odabira filtera. Filteri se također mogu podudarati po obrascu komande ili regexu izlaza
kada klasa komande nije dovoljna.

## Rezolucija filtera

RTK učitava filtere ovim redoslijedom:

1. Projektni filteri iz `.rtk/filters.toml` i `.rtk/filters.json`, samo kada su pouzdani.
2. Globalni filteri iz `DATA_DIR/rtk/filters.toml` i `DATA_DIR/rtk/filters.json`.
3. Ugrađeni filteri iz `open-sse/services/compression/engines/rtk/filters/`.

Unutar istog opsega, RTK TOML schema v1 filteri imaju prednost nad OmniRoute JSON filterima. TOML `match_command` izrazi se provjeravaju prije podudaranja tipa komande tako da uvezeni filter specifičan za komandu može nadjačati širi filter u tom opsegu. Projektni opseg i dalje ima prednost nad globalnim opsegom, bez obzira na format datoteke.

Projektni filteri su namjerno zaštićeni provjerom povjerenja jer regex filteri mogu promijeniti način na koji se izlaz alata prikazuje agentima. Datoteka projektnih filtera se prihvata kada je jedno od sljedećeg tačno:

- `rtkConfig.trustProjectFilters` je `true`.
- `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1` je postavljeno.
- `.rtk/trust.json` sadrži odgovarajući SHA-256 hash za datoteku projektnih filtera.

Primjer datoteke povjerenja:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

Hash-evi su odvojeni: `filtersSha256` vjeruje `.rtk/filters.json`, dok `filtersTomlSha256` vjeruje `.rtk/filters.toml`. Uređivanje bilo koje datoteke poništava samo njen vlastiti unos povjerenja. Globalne datoteke instalira administrator i koriste postojeće ponašanje povjerenja globalnih filtera.

Prilagođeni filteri mogu biti jedan objekt filtera ili niz objekata filtera. Neispravni prilagođeni filteri se preskaču i prijavljuju putem `/api/context/rtk/filters` dijagnostike. Neispravni ugrađeni filteri uzrokuju trenutni prekid (fail fast).

## RTK TOML schema v1 kompatibilnost

OmniRoute može parsirati, validirati, testirati i instalirati deklarativne datoteke filtera koristeći RTK TOML shemu v1.
Podržana polja su `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty`, i `[[tests.<filter>]]` inline testovi.
Nepoznata polja, nevažeći ili nesigurni regularni izrazi, istovremena pravila strip/keep, datoteke veće od 1 MiB i reference na nepoznate filtere se odbijaju. Datoteka čiji inline testovi ne uspiju može se validirati radi inspekcije, ali se ne može instalirati ili učitati. Neuspjesi učitavanja prilagođenih datoteka ostaju 'fail-open': nevažeća datoteka se preskače, a preostali filteri nastavljaju raditi.

OmniRoute prima izlaz alata nakon što ga je klijent već uhvatio, tako da `filter_stderr = true` ne može promijeniti hvatanje procesa. Polje se prihvaća kao no-op, a validacija vraća upozorenje.
Ovo je namjerno opisano kao **RTK TOML schema v1 compatibility**, a ne potpuna kompatibilnost sa RTK izvršnom datotekom, shell hookovima, implementacijama Rust naredbi ili njegovim rasporedom trust-store-a.

Napredni RTK prikaz kontrolne ploče prihvaća zalijepljeni ili učitani TOML. Validacija je samo za čitanje.
Instalacija zapisuje `DATA_DIR/rtk/filters.toml` atomski sa restriktivnim dozvolama i osvježava katalog filtera uživo bez ponovnog pokretanja. Zamjena postojeće datoteke zahtijeva eksplicitnu potvrdu `overwrite` i prvo kreira `DATA_DIR/rtk/filters.toml.bak`.

## Filter DSL

Filteri koriste JSON shemu opisanu u [Compression Rules Format](./COMPRESSION_RULES_FORMAT.md).
Runtime primjenjuje ove faze redom:

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> drop/include lines
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

Važna polja:

| Polje                        | Svrha                                                                 |
| ---------------------------- | --------------------------------------------------------------------- |
| `rules.stripAnsi`            | Ukloni terminalske boje/kontrolne sekvence prije podudaranja          |
| `rules.filterStderr`         | Normaliziraj uobičajene stderr prefikse prije podudaranja/filtriranja |
| `rules.replace`              | Primijeni uređene regex zamjene                                       |
| `rules.matchOutput`          | Vrati sažeti pregled kada izlaz odgovara poznatom uvjetu              |
| `rules.matchOutput[].unless` | Preskoči prečicu kada je prisutan uzorak greške/neuspjeha             |
| `rules.dropPatterns`         | Ukloni bučne linije                                                   |
| `rules.includePatterns`      | Preferiraj linije koje zahtijevaju akciju                             |
| `rules.collapsePatterns`     | Sažmi ponavljajuće podudarajuće linije                                |
| `rules.deduplicate`          | Opt-in po filteru: sažmi uzastopne duplikate linija                   |
| `rules.truncateLineAt`       | Unicode-sigurno skraćivanje po liniji                                 |
| `rules.onEmpty`              | Rezervna poruka ako su sve linije filtrirane                          |
| `tests[]`                    | Inline uzorci koje koristi verify gate                                |

Očekuje se da ugrađeni filteri uključuju inline `tests[]` uzorke. Prilagođeni filteri bi ih također trebali uključivati, posebno kada se dijele između projekata.

## Deduplikacija linija (dva sloja)

RTK sažima duple linije na dva nezavisna sloja:

1. **`deduplicate` po filteru (opcionalno, podrazumijevano `false`).** Filter može postaviti `rules.deduplicate: true`
   da sažme uzastopne duple linije _unutar izlaza koji odgovara tom filteru_, prije skraćivanja.
   Ovo se izvršava unutar `lineFilter.ts`. Za naslijeđene filtere, ovo je automatski omogućeno kada filter definiše
   `collapsePatterns`. Šema: `deduplicate: z.boolean().default(false)` u
   `open-sse/services/compression/engines/rtk/filterSchema.ts`.
2. **`deduplicateThreshold` na nivou engine-a (podrazumijevano `3`).** Nakon što se svi filteri izvrše, engine sažima
   bilo koji niz od `>= deduplicateThreshold` identičnih uzastopnih linija kroz cijeli rezultat
   (`deduplicateRepeatedLines`, primijenjeno u `engines/rtk/index.ts`). Vrijednost je ograničena na 2–100 pri
   normalizaciji.

Prolaz po filteru se izvršava prvi (unutar filtera), prolaz na nivou engine-a se izvršava posljednji (preko spojenog
izlaza), tako da se ovo dvoje kombinuje bez dvostrukog brojanja.

## Grupisanje linija (`enableGrouping`)

Kada je `rtkConfig.enableGrouping` postavljen na `true` (podrazumijevano `false`), RTK pokreće dodatni prolaz
`groupSimilarLines` preko rezultata nakon deduplikacije koji sažima nizove _skoro ekvivalentnih_ (ne bajt-identičnih)
uzastopnih linija. `rtkConfig.groupingThreshold` (podrazumijevano `3`) je minimalna dužina niza koja pokreće
grupisanje. Ovo je strukturni pandan za `deduplicateThreshold`: deduplikacija obrađuje tačna ponavljanja,
grupisanje obrađuje "isti oblik sa malim razlikama". Oba fleg-a su dio `rtkConfig` JSON-a koji se čuva u
`key_value` tabeli (pogledajte Konfiguraciju iznad), tako da postavka preživljava ponovna pokretanja.

## Strukturni rendereri (uključite se)

Rezultat alata se može sumirati po svom formatu umjesto da ga isječe filteri. Ovo je podrazumevano isključeno i potrebno je sve od: zastavica funkcije `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` (pogledajte [Oznake funkcija](../reference/FEATURE_FLAGS.md) ), `rtkConfig.enableRenderers: true`, `rtkConfig.applyToToolResults: true` i zahtev čija politika kompresije dozvoljava RTK (zahtev `safe` nikada ne pokreće RTK, tako da nikada ne doseže ovu putanju). Kada je bilo koji od njih isključen, izlaz je identičan bajtu kao i naslijeđeni cjevovod. Zastavica se čita jednom po zahtjevu na ulaznoj tački kompresije i putuje sa zahtjevom do ključa za memorisanje i do radnika kompresije; ne može se postaviti iz `stepConfig`.

Prvi format je unificirani `git diff` (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`). Zadržava svako zaglavlje datoteke, značajne metapodatke (kreirane, izbrisane, preimenovane, kopirane i promijenjene datoteke), svako zaglavlje i svaki promijenjeni red, dodaje `# +N -M` broj po datoteci izračunat iz cijelog ulaza i ispušta ID-ove blobova i nepromijenjeni kontekst. Otprema živi u `engines/rtk/renderers/structural.ts`:

- Radi na originalnom izlazu, prije bilo kakvog filtera, dedup-a ili skraćivanja. Prihvaćeni sažetak ide direktno na računovodstvo tokena i zadržavanje sirovog izlaza.
- Format dolazi iz korelirane naredbe ljuske (`git diff` / `git show`) kada postoji, inače iz diff potpisa u prvom redu. Alati koji nisu u ljusci, pomoćni tekst i blokovi koda se nikada ne rutiraju ovdje, s jednim izuzetkom: izvorni alat `Grep` (pogledajte "Pretraži podudaranja" ispod), odabran prema imenu alata; u tijelu odgovora je samo prihvatljiv `local_shell_call_output`. Anthropic `tool_result` blokovi označeni `is_error: true` ili noseći `cache_control` se vraćaju netaknuti, kao i prije.
- Prepoznati diff koji se ne može vjerno sažeti se vraća** nepromijenjen** : kombinovane (spajanje) razlike, markeri sukoba, binarne sekcije (`Binary files … differ`, `GIT binary patch`), hunkovi čiji se deklarisani broj redova ne poklapa, izlaz reči diff (`--word-diff`, `--color-words` ili deo bez promenjene linije), skraćeni delovi ili završni tekst. Isto se primjenjuje kada sažetak premašuje `maxLinesPerResult` / `maxCharsPerResult` (nakon skaliranja intenziteta `effectiveMaxLines`, koji nikada ne ide ispod jedne linije, tako da je `maxLinesPerResult` od `0` ovdje budžet u jednoj liniji; na naslijeđenoj putanji seče svaki izlaz duži od jednog reda, ali zadržava punu glavu i rep) ili nije manji u tokenima.
- Granica analize: unos preko 512 KiB, 8,192 reda ili 16 KiB (UTF-8 bajtova) u jednoj liniji preskače parser i koristi naslijeđeni RTK; pravilo `rtk:structural:over-budget` se snima tako da se incidencija može izmjeriti.
- Projektni ili globalni filter koji odgovara naredbi, bilo kojem eksplicitno omogućenom filteru ili podudarnom filteru koji je eksplicitno onemogućen, zadržava naslijeđenu stazu. Lista dozvoljenih `rtkConfig.renderers` se podudara sa imenom formata (`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`, `aws`, ime pokretača za testni izlaz i formati liste ispod).

### File listings

`engines/rtk/renderers/fileListing.ts` sažima popis direktorija i datoteka. Svako ime i put se čuvaju; ispuštaju se samo kolone koje ne sadrže informacije o putanji. Dozvoljena lista imena u zagradama.

| Izvor (`rtkConfig.renderers` ime)                      | Prepoznato od strane                                                                                                                                                    | Rezime                                                                                                                                                                                                                                                                        |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ls -l` (`shell-ls`)                                   | korelirana naredba s kratkim klasterom opcija koji sadrži `l`                                                                                                           | `total` red, zatim `mode size name` po unosu (simbolske veze zadržavaju `name -> target`). Broj linkova i datumi su odbačeni; identičan owner/group na svakom redu postaje jedan `owner:group` red, inače ostaje po unosu.                                                    |
| `find` (`shell-find`)                                  | korelisana komanda                                                                                                                                                      | Staze grupirane po direktorijumu kao `dir/ (N)` plus N uvučena imena, po redoslijedu prvog pojavljivanja. Direktorij s manje od 3 unosa zadržava svoje pune putanje.                                                                                                          |
| `tree` (`shell-tree`)                                  | korelirana naredba, ili (bez naredbe) korijenska linija, konektor na liniji 2 i podnožje čiji se brojevi podudaraju                                                     | Dva razmaka po nivou umjesto znakova za crtanje (Unicode, ASCII i rasporedi bez razmaka), `/` nakon direktorija koji ima potomke, podnožje se čuva doslovno.                                                                                                                  |
| Izvorni `Glob` i popisi direktorija (`native-listing`) | naziv alata `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` ili `dir` (u svakom slučaju) | Jedna putanja po redu, opciono iza `Found N files` zaglavlja čiji se broj mora podudarati. Grupirano kao za `find`, ali niz staza se završava kada se direktorij promijeni, jer je redoslijed Glob rezultata smislen. Koverta poruke `tool_result` / alata se nikada ne dira. |

Lista je vraćena** nepromijenjen** kada nijedna linija nije klasifikovana: dijagnostički (`find: …: Permission denied`, `ls: cannot open …`), napomena o skraćenju, podudaranje pretraživanja (`path:12:text`), pogrešan `Found N` ili broj podnožja stabla, miješani CRLF/LF završeci (usamljeni CR može biti dio imena) ili opcija koja mijenja izgled (`ls -i` `-J` `-R`/`--full-time`/`-printf` `find -exec` `-print0`/`-ls` `tree -f`/`-F`/`-s`). CRLF oglasi se čitaju i sumiraju sa LF. `ls` bez `-l`, cijev u bilo što osim `head`/`tail`/`sort`/`uniq`/`cat` i `find` ili `ls` rezultat bez korelirane naredbe ostaje na naslijeđenom putu. Bez uštede u tokenima, ili iznad RTK linije i ograničenja znakova, original se također čuva.

### Traži podudaranja (`rg`, `grep`, `ag`, izvorni `Grep`)

`renderSearchMatches` (`renderers/searchMatches.ts`, format `shell-grep`) sažima izlaz pretraživanja u načinu sadržaja, gdje je svaki red `path:line:text` (`rg -n`, `grep -rn`). Po datoteci, redoslijedom koji se prvi put vidi, čuva putanju, ukupan broj podudaranja, prvih pet podudaranja doslovno (broj reda uključen) i `(+N omitted)` broj; `N matches in M files` zaglavlje u jednom redu otvara sažetak. Naredba se prepoznaje iz koreliranog poziva ljuske (`rg`, `grep`, `ag`) i izlaz se također mora otvoriti kao popis podudaranja, inače se pokreće naslijeđena staza. Za `rg` i `grep` naredba također mora tražiti brojeve redaka (`-n`, `--line-number`, `--vimgrep`; posljednji od `-n` / `-N` / `--no-line-number` pobjeđuje): bez njih numerički prefiks je sadržaj datoteke, a ne lokacija, tako da se izlaz vraća nepromijenjen.

Izvorni `Grep` alat se usmjerava prema nazivu alata (neosjetljivo na velika i mala slova) kroz `NATIVE_TOOL_ROUTES` u `structural.ts`, jer RTK nikada ne pokreće ljuske filtere na alatima koji nisu u ljusci. Izlaz u modu sadržaja je sažet na isti način; opciono `Found N matches` zaglavlje i `[Showing results with pagination = …]` podnožje se čuvaju doslovno, tako da koverta opstaje. `files_with_matches`, count i "no matches" izlazi se ne otvaraju kao lista podudaranja i ostaju na naslijeđenoj putanji.

Renderer provjerava valjanost cijelog popisa i odbacuje prvi red koji se ne uklapa: kontekstnu liniju (`path-12-text`) ili `--` separator, `Binary file … matches` obavijest, I/O grešku kao što je `rg: … No such file or directory`, prazan red, polje nenumeričke linije ili putanju sa dvosmislenom dvotočkom ( Windows putanja pogona). Listing koji počinje važećim i završava nepoznatim redom se stoga vraća u cijelosti, nikada s djelomičnim brojanjem.

### Git status (`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, format `git-status`) prihvata samo tekstualni v1 oblik: opcioni `## branch` red, zatim `XY path` unose. Zadržava liniju grananja doslovno i dijeli unose na `staged`, `unstaged`, `unmerged`, `untracked` i `ignored`, svaki sa svojim ukupnim brojem. Datoteka promijenjena na obje ose (`MM`) pojavljuje se ispod obje, sa slovom svake ose; preimenuje i kopije zadržavaju obje strane (`R old.ts -> new.ts`). Postepeni, nepostupni i neobjedinjeni unosi su navedeni u cijelosti; nepraćene i zanemarene datoteke grupisane su po direktorijumu sa ukupnim brojem i njihova prva tri imena. Staze u navodnicima (imena sa razmacima ili posebnim bajtovima) su navedene kao napisane, nikada se ne grupišu.

Komanda mora tražiti ovaj format (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); ljudski čitljivi `git status` ostaje na stazi naslijeđa. `-z` izlaz (NUL odvojen), porculan v2, kodovi boja, nepoznata statusna slova, preimenovanje bez obje strane, `##` red nakon prve ili bilo koje zalutale linije se vraćaju u potpunosti: `-z` i v2 se prepoznaju samo iz naredbe tako da nikada ne dođu do filtera za skraćenje.

### Testni izlaz (Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) rezimira probni rad koji je dokazano prošao. Format se imenuje koreliranom komandom (`vitest`, `jest`, `pytest`, također iza `npx`, `pnpm exec`, `yarn`, `python -m` i `uv run`); skripta paketa kao što je `npm test` usmjerava samo kada sam izlaz identificira pokretača. Bez komande se ništa ne pogađa. Imena `rtkConfig.renderers` liste dopuštenja su `test-vitest`, `test-jest` i `test-pytest`, a prihvaćeni sažetak je označen `rtk-render:test-summary`.

- **Zadržano:** trkačevi vlastiti ukupni iznosi (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` i konačna `N passed, M skipped in Xs` linija), iza napomene u jednom redu s brojem izostavljenih linija napretka. Prolaske po datoteci, po testu i tačkice napretka se ispuštaju.
- **Klasifikacija je stroga.** Izlaz se čita sa uklonjenim ANSI kodovima (sažetak ne nosi nijedan), a svaki red koji nije prazan mora biti onaj koji trkač ispisuje za prolazno trčanje. Brojanja trkača moraju se slagati jedni s drugima (deklarirani ukupni iznosi jednaki su rezultatima) i sa linijama napretka (pytest tačke i `PASSED` linije u odnosu na konačni broj, Vitest i Jest linije po fajlu u odnosu na broj fajlova i paketa), a konačni sažetak mora biti prisutan. `failed: 0` / `0 failed` je prihvaćen; bilo koji neuspjeh ili broj grešaka iznad nule nije. Zaštita kvara `renderTestGreen` (`hasFailureSignal`) prelazi preko linija koje se čuvaju.
- **Sve ostalo se vraća cijelo** , koji se ne predaju naslijeđenim filterima: neuspjeh, diff snimka ili praćenje steka, konzola ili `stdout |` blok, pytest upozorenja, tabele pokrivenosti, sažetak koji nedostaje ili skraćeni, opširni Jest zaglavlja, xdist ili izlaz moda za gledanje, kodovi za ponovno iscrtavanje terminala (pokret kursora, linija za brisanje koji ne formatiraju, ne zbrajaju ili ne zbrajaju).
- Unos iznad gornje gornje granice analize i dalje koristi naslijeđeno RTK (testna komanda nad zapisima gornje granice `rtk:structural:over-budget`).

**Ponovljeni zapisi** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`, naziv formata `docker-logs`). Format dolazi samo iz korelirane naredbe. Renderer sažima niz `>= 3` linija koje su identične bajtovima, uzastopne i rutinske (nivoi `TRACE`, `DEBUG`, `INFO`, `NOTICE`, s opcijskim prefiksom za sastavljanje i vremenskom oznakom) u prvi red plus `[N repetições omitidas]`, gdje je `N` broj ispuštenih linija. Broji pokretanja sa istim pomoćnikom koji koristi naslijeđeni deduplikator (`identicalRunLength`), čiji je izlaz nepromijenjen. Sve ostalo se kopira doslovno i po redoslijedu: dijagnostički nivoi (`WARN`, `ERROR`, `FATAL`, ...) čak i kada se ponavljaju, rutinski redovi koji spominju riječ o grešci iz zajedničkog rječnika ozbiljnosti ili nose rezultat (`started`, `finished`, `listening`, ...), nastavne linije (stack, okviri, prazni redovi koji nastavljaju unose) linije. Dva rafala odvojena bilo kojom drugom linijom računaju se zasebno. Unos koji već sadrži liniju u obliku markera za izostavljanje je dvosmislen i vraća se nepromijenjen, kao i svaki tekst bez pokretanja za sažimanje.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) sažima jedan uvučeni JSON dokument. Potvrđuje cijeli tekst pomoću `JSON.parse`, a zatim uklanja samo razmak između tokena (razmak, tab, CR, LF) s linearnim skeniranjem s svjesnim stringova, tako da izlaz nije ponovna serijalizacija: redoslijed ključeva, dupli ključevi, lekseme brojeva (`9007199254740993`, `1.50`, `1E+400`) i oni izlaze u string po bijelom razmaku. konci se čuvaju.

- Usmjeravanje: korelirana naredba mora biti `jq`, `cat <file>.json` ili `aws` bez `--output` zastavice ili `--output json` (bilo koji drugi `--output` ostaje na naslijeđenoj putanji). Tekst mora početi sa `{` ili `[`. Poziv bez naredbe nikada se ne usmjerava na JSON. Lista dozvoljenih `rtkConfig.renderers` odgovara `json-output` za `jq`/`cat` i `aws` za `aws`, ista imena koja koristi naslijeđeni detektor.
- Vraćen je već kompaktni JSON, ili dokument bez razmaka za uklanjanje** nepromijenjen** . Ne postoji način uzorkovanja ili izostavljanja.
- Tekst koji nije baš jedan važeći dokument (skraćeni, završni zarez, nekoliko spojenih dokumenata, riječi na kraju) vraća se nepromijenjen.
- Zbijeni dokument koji ne odgovara `maxCharsPerResult` vraća se nepromijenjen, kao i za bilo koji drugi format.
- Ulaz preko gornje granice analize (512 KiB, 8,192 reda, 16 KiB u jednoj liniji) ide u naslijeđeni RTK bez pozivanja parsera (`rtk:structural:over-budget`).
- Sa uključenom strukturnom putanjom, poziv koji je preusmjeren na JSON više ne stiže do naslijeđenog `structured-table` renderera: JSON niz objekata se sabija sa svakim redom i stupcem, ili ostaje netaknut, umjesto da bude isječen u tablicu. Renderer tabele je nepromenjen i još uvek služi svakom drugom slučaju (zastavica isključena, unos prekoračenja budžeta, druga komanda).

## Uklanjanje komentara iz koda (`stripCodeComments` / `preserveDocstrings`)

Kada je `rtkConfig.applyToCodeBlocks` omogućen, RTK takođe može ukloniti komentare iz ograđenih blokova koda:

- `stripCodeComments` (podrazumijevano `false`) — opcionalno. Kada je `true`, RTK uklanja komentare iz JavaScript
  i TypeScript ograđenih blokova. Fleg je istorijski bio čitan, ali nikada primijenjen, pa podrazumijevana vrijednost
  ostaje na "preserve" kako bi se izbjegla tiha promjena u produkciji.
- `preserveDocstrings` (podrazumijevano `true`) — prilikom uklanjanja komentara, JSDoc/`/** … */` blok komentari se
  zadržavaju (oni nose API dokumentaciju koja vrijedi više od bajtova koje zauzimaju). Postavite na `false` da biste
  uklonili i njih.

Uklanjanje komentara je implementirano u `open-sse/services/compression/engines/rtk/codeStripper.ts`. Koristi
**TypeScript parser** (ne regex) tako da se string, šablonski i regex literali nikada ne zamijene za komentare, i
potpuno prekida rad kada se detektuje JSX (tako da se komentari JSX kontejnera izraza nikada ne oštete). Uklanjanje
komentara se trenutno primjenjuje **samo na JavaScript i TypeScript** — ostali jezici u `CodeLanguage` skupu
stripera (Python, Rust, Go, Ruby, Java) imaju sažimanje praznih linija i razmaka, ali ne i uklanjanje komentara.
Izvršenje sažetog bloka je označeno sa `rtk:code-strip` u `rulesApplied`.

> **Napomena — GCF / tabelarno kodiranje je zaseban engine.** RTK **ne** sadrži "GCF"
> (Graph Compact Format) tabelarni/kolumnarni JSON enkoder. Taj enkoder — koji je zamijenio stariji
> `omni-tabular` enkoder — nalazi se u **headroom** engine-u
> (`open-sse/services/compression/engines/headroom/`, sa vendored kodekom pod
> `headroom/gcf/`). On nije povezan sa RTK filter cjevovodom dokumentovanim ovdje.

## Konfiguracija

Globalne postavke su dostupne putem `/api/settings/compression`. Postavke specifične za RTK su također dostupne putem `/api/context/rtk/config`.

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

`enabledFilters` i `disabledFilters` koriste ID-ove filtera, na primjer `test-vitest` ili `git-diff`.

Puni oblik `rtkConfig` je definiran pomoću `RtkConfig` / `DEFAULT_RTK_CONFIG` u `open-sse/services/compression/types.ts`. Cijeli objekt se pohranjuje kao jedna JSON vrijednost u SQLite tablici `key_value` pod `namespace = "compression"`, `key = "rtkConfig"` (`src/lib/db/compression.ts`), i normalizira se pri čitanju pomoću `normalizeRtkConfig`. Dakle, svako polje ispod — uključujući `enableGrouping`, `groupingThreshold`, `stripCodeComments` i `preserveDocstrings` — prolazi kroz istu pohranu i preživljava ponovno pokretanje.

| Ključ                  | Zadano  | Svrha                                                                                 |
| ---------------------- | ------- | ------------------------------------------------------------------------------------- |
| `deduplicateThreshold` | `3`     | Engine-wide: min. uzastopnih identičnih linija za sažimanje (ograničeno na 2–100)     |
| `enableGrouping`       | `false` | Opt-in: sažimanje nizova gotovo ekvivalentnih uzastopnih linija                       |
| `groupingThreshold`    | `3`     | Min. niz uzastopnih sličnih linija koji pokreće grupiranje                            |
| `stripCodeComments`    | `false` | Opt-in: uklanjanje komentara iz ograđenih blokova koda (potrebno `applyToCodeBlocks`) |
| `preserveDocstrings`   | `true`  | Prilikom uklanjanja komentara, zadrži JSDoc/`/** … */` blokove                        |

## API

| Ruta                               | Metoda | Svrha                                                           |
| ---------------------------------- | ------ | --------------------------------------------------------------- |
| `/api/context/rtk/config`          | GET    | Čitanje RTK konfiguracije                                       |
| `/api/context/rtk/config`          | PUT    | Ažuriranje RTK konfiguracije                                    |
| `/api/context/rtk/filters`         | GET    | Popis kataloga filtera i učitavanje dijagnostike                |
| `/api/context/rtk/import`          | POST   | Provjera valjanosti ili instalacija RTK TOML schema v1 datoteka |
| `/api/context/rtk/test`            | POST   | Pregled RTK kompresije za jedan tekstualni payload              |
| `/api/context/rtk/raw-output/[id]` | GET    | Čitanje zadržanog redigiranog sirovog izlaza                    |
| `/api/compression/preview`         | POST   | Pregled bilo kojeg načina kompresije                            |

RTK testni payload:

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Payload za pregled kompresije:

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

Rute za upravljanje zahtijevaju autentifikaciju upravljanja nadzornom pločom (dashboard) ili odgovarajuću politiku API ključa.

RTK TOML payload za provjeru valjanosti:

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

Koristite `"action": "install"` za globalnu instalaciju provjerene datoteke. Dodajte `"overwrite": true` samo nakon pregleda i potvrde zamjene postojeće globalne datoteke.

## Oporavak sirovog izlaza

RTK obično vraća samo komprimirani tekst. Za potrebe otklanjanja grešaka (debugging), `rawOutputRetention` može zadržati redigirani sirovi izlaz:

| Vrijednost | Ponašanje                                                     |
| ---------- | ------------------------------------------------------------- |
| `never`    | Ne zadržavaj sirovi izlaz                                     |
| `failures` | Zadrži samo izlaz koji vjerovatno ukazuje na grešku           |
| `always`   | Zadrži svaki komprimirani RTK sirovi izlaz, nakon redigiranja |

Zadržane datoteke se zapisuju pod:

```txt
DATA_DIR/rtk/raw-output/
```

Tajne se redigiraju prije pohrane, uključujući uobičajene bearer tokene, API ključeve, Slack tokene, AWS pristupne ključeve i vrijednosti u stilu dodjele `token=...`, `secret=...`, `password=...`. Analitika pohranjuje samo ID pokazivača, veličinu i metapodatke heša.

## Kapija za verifikaciju

Fokusirana kapija za verifikaciju pokreće ugrađene inline testove filtera bez pozivanja vanjskih naredbi:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

Šira RTK kapija je:

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Pokrenite široku kapiju kompresije prije izdanja:

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## Proširivanje RTK-a

1. Dodajte ili ažurirajte JSON datoteku filtera.
2. Uključite barem jedan `tests[]` uzorak koji dokazuje važno ponašanje.
3. Dodajte fixture pod `tests/unit/compression/fixtures/rtk/` za nove porodice naredbi.
4. Dodajte pokrivenost detekcije naredbi prilikom uvođenja nove klase izlaza.
5. Pokrenite kapije za verifikaciju i široku RTK kapiju.
6. Ako je filter lokalan za projekt, commitajte `.rtk/filters.json` i osvježite `.rtk/trust.json` tek nakon pregleda.

---

## Nivoi intenziteta (v3.8.16 +)

RTK supports** 3 nivoa intenziteta** taj kompromis između** kompresijska agresivnost** i** sigurnost** . Nivo se postavlja preko `config.intensity` u konfiguraciji motora.

### 3 nivoa

| Nivo                | Budžet linije (`maxLinesPerResult` x) | Glava/rep se čuvaju | Ušteda tokena | Rizik       | Najbolje za                       |
| ------------------- | ------------------------------------- | ------------------- | ------------- | ----------- | --------------------------------- |
| `minimal`           | x1.5 (180 redova na zadanih 120)      | 24 / 24             | ~20-40%       | Veoma nisko | Produkcija s kritičnim kontekstom |
| `standard` (zadano) | x1 (120 redova)                       | 24 / 24             | ~50-70%       | Nisko       | Dnevne sesije kodiranja           |
| `aggressive`        | x0,5 (60 redova)                      | 16 / 16             | ~70-90%       | Srednje     | Duge sesije, maksimalne uštede    |

Intenzitet samo skalira**line/char budget** . To nije sigurnosni prekidač: svaka faza filtera radi na svakom nivou, tako da `minimal` i dalje ispušta linije koje filter `dropPatterns` odgovara i još uvijek primjenjuje svoj `includePatterns`.

### Gdje se događa skraćenje

Budžet se izračunava u `open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`), skalira se na `maxLinesPerResult` / `maxCharsPerResult` na mjestu poziva (`index.ts:369-374`) i provodi `smartTruncate()` (`engines/rtk/smartTruncate.ts`):

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

Oba** glava** i** rep** svakog odjeljka su sačuvani; srednji sadržaj se ispušta kada krene skraćivanje. Linije ozbiljnosti i linije koje odgovaraju `preserve.*Patterns` filtera se čuvaju izvan tih rezova, a `[rtk:truncated N lines]` marker se ponovo prebrojava nakon prolaska char, tako da broj u tekstu uvijek odgovara onome što nedostaje.

Kada je `maxLinesPerResult` `1` ili više, a skalirani budžet premali za punu glavu i rep, konačna kapa se smanjuje proporcionalno dok ne stanu, uključujući liniju markera. Linije ozbiljnosti su i dalje na vrhu, tako da rezultat sa mnogima od njih može biti duži od budžeta. Ovaj korak linije uvijek napušta prvi i posljednji red, tako da su njegov najmanji rezultat tri reda; ograničenje broja znakova se još može smanjiti. `0` zadržava punu glavu i rep, a vlastiti `headLines` / `tailLines` filtera se nikada ne smanjuju.

### Ono što ostaje naspram onoga što se smanjuje

| Sadržaj                                 | minimalno     | standard      | agresivan     |
| --------------------------------------- | ------------- | ------------- | ------------- |
| Greške / tragovi steka                  | ✅ očuvana    | ✅ očuvana    | ✅ očuvana    |
| Neuspjesi u testiranju                  | ✅ očuvana    | ✅ očuvana    | ✅ očuvana    |
| Greške u izgradnji                      | ✅ očuvana    | ✅ očuvana    | ✅ očuvana    |
| Test prolazi (opširno)                  | ✅ očuvana    | 🟡 kolabirala | 🟡 kolabirala |
| Rutinski izlaz (informacioni zapisnici) | 🟡 kolabirala | 🟡 kolabirala | ❌ dropped    |
| Trake napretka                          | 🟡 kolabirala | ❌ dropped    | ❌ dropped    |
| Baner / ASCII art                       | 🟡 kolabirala | ❌ dropped    | ❌ dropped    |

### Garancije na etape

- **Linije ishoda opstaju.** Linija izlaznog statusa (`exit code 0` / `exit code 1`), token statusa velikim slovima kao što su one koje skripte ispisuju na prolaznoj provjeri i vlastiti `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]` markeri cjevovoda su izuzeti od `dropPatterns`, uvijek ih čuva `includePatterns` i nikada se ne srušavaju (`severityVocabulary.ts:isOutcomeLine`, pozvani iz `lineFilter.ts`). Opširne linije po testu (red po testu koji se završava na `ok` ili `PASS` red koji imenuje test fajl) i dalje se mogu ispustiti: za to služe jest/cargo liste uključivanja.
- **Filter može izbrisati redove samo kada je njegova komanda potvrđena.** Odabir filtera se također vraća na vlastiti `match.patterns` filtera, a jedan pogodak sadržaja je povjerenje `0.25`. Faze brisanja linija (`includePatterns` / `dropPatterns` / `collapsePatterns`) stoga zahtijevaju pouzdanost detektora `>= 0.5` ili vlastiti `commands` obrazac filtera koji odgovara otkrivenoj komandi (`index.ts:258`, `filterLoader.ts:filterMatchesCommand`). Na slabijim dokazima filter i dalje doprinosi svojim preserve/priority obrascima, jednostavno ne može ništa izbrisati.
- **Rezultati za više datoteka se brišu po datoteci.** Rezultat alata koji spaja nekoliko datoteka (`--- path ---`, `=== path ===`, `<file path=...>`) je podijeljen na segmente i svaki od njih zadržava svoje zaglavlje plus dio vlastitog sadržaja, svaki sa svojim brojem ispuštanja (`smartTruncate.ts:splitFileSegments`). Manje od dva zaglavlja znači da nema podjele, tako da se čitanje jedne datoteke nikada ne preoblikuje.
- **Čitanje bez ljuske nije ograničeno na jedan pogodak detektora sadržaja.** Za alate stila `read`/`glob`/`grep` klasifikaciji su potrebna dva usklađena obrasca sadržaja prije nego što se primjenjuje generički line/char cap (`index.ts:isDocumentLikeRead`).

### Odabir pravog intenziteta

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

### Konfigurisanje intenziteta

**Per-combo** (u kombinovanoj konfiguraciji):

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

**Programski** :

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) je `CompressionEngine` i nema `updateConfig` metodu. Umjesto toga, ažurirajte konfiguraciju motora putem pomoćnika registra:

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### Provjera efekta

Koristite** Verify Gate** (pogledajte dolje) kako biste potvrdili da je vaš filter siguran na odabranom intenzitetu:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## Razvoj prilagođenih filtera (v3.8.16 +)

`engines/rtk/filters/` direktorij sadrži** 49 + ugrađeni filter JSON datoteka** . Možete dodati svoje da komprimirate izlaz iz prilagođenih alata koji nisu pokriveni zadanim vrijednostima.

### Shema filtera (Zod)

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

### Primjer: Python Traceback Filter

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

### Učitavanje prilagođenih filtera

Stavite datoteku na prepoznatu lokaciju:

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

Filteri se automatski učitavaju pri pokretanju preko `loadRtkFilters()` u `open-sse/services/compression/engines/rtk/filterLoader.ts`. Učitavač otkriva filtere iz:

- Ugrađeni katalog: `open-sse/services/compression/engines/rtk/filters/`
- Korisnički imenik: `~/.omniroute/rtk/filters/`
- Imenik projekta: `<project>/.rtk/filters/`

Da programski učitate filtere:

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### Validacija

Filteri se provjeravaju u odnosu na Zod shemu pri učitavanju. Filter sa lošom strukturom neće uspjeti učitati i zabilježiti grešku:

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

Da potvrdite sve instalirane filtere, pozovite `runRtkFilterTests()` koji se izvozi iz `open-sse/services/compression/engines/rtk/verify.ts`.

### Najbolje prakse

1. **Uvijek uključite `tests[]`** — oni dokazuju da vaš filter radi i sprečavaju regresije
2. **Koristite `matchOutput` za kratke spojeve** — ako samo jedan red govori priču, zamijenite cijeli blok
3. **Preferirajte `keep` nad `strip`** — eksplicitna pravila "uvijek sačuvaj" sigurnija su od "uvijek ukloni"
4. **Testirajte na sva 3 nivoa intenziteta** — `minimal` samo proširuje budžet linije, tako da je filter koji briše previše toga jednako vidljiv tamo; `aggressive` bi i dalje trebao čuvati greške
5. **Koristite polje `unless`** — guard kratki spojevi sa "ne okidati ako je X prisutan"

---

## Oporavak sirovog izlaza & Verify Gate

Kada RTK komprimira izlaz agresivno, možete** oporaviti originalni tekst** za otklanjanje grešaka, reviziju ili ponovnu reprodukciju.

### Kako radi oporavak sirovog izlaza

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

### Omogućavanje skladištenja sirovog izlaza

**Po zahtjevu** (u kombinovanoj konfiguraciji):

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

**Default** : `rawOutput.enabled: false` (štedi skladište).

### Troškovi skladištenja

| Po zahtjevu                  | 1MB cap      | 10MB cap      |
| ---------------------------- | ------------ | ------------- |
| Prosječni komprimirani izlaz | ~ 5KB        | ~ 5KB         |
| Neobrađeni izlaz pohranjen   | ~ 50-500KB   | ~ 500KB-5MB   |
| Sa 1000 requests/day         | 50-500MB/day | 500MB-5GB/day |

> **Preporuka** : Omogući samo sirovi izlaz za** sesije otklanjanja grešaka** ili** uzorkovana revizija** , nije uvijek uključeno.

### Povratak originala

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

`pointerId` se vraća u `CompressionStats.rtkRawOutputPointers[]` nakon kompresije. Pogledajte `open-sse/services/compression/engines/rtk/rawOutput.ts:102` za potpis funkcije.

### Verify Gate

The**RTK provjera filtera** (`open-sse/services/compression/engines/rtk/verify.ts`) potvrđuje sve filtere u odnosu na njihov `tests[]` i osigurava ispravno ponašanje na sva 3 nivoa intenziteta.

**`runRtkFilterTests()`** za pokretanje verifikacije:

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

**Šta potvrđuje** :

1. Svaki filter učitava i prolazi provjeru šeme
2. Svaki unos `tests[]` proizvodi očekivani izlaz
3. `minimal` intenzitet proširuje budžet linije (x1.5), ali i dalje primjenjuje svaku fazu filtera
4. `aggressive` intenzitet čuva greške, neuspjehe testova i tragove steka
5. Kompresovani izlaz nikada nije veći od originalnog ulaza

- Izvor: `open-sse/services/compression/engines/rtk/` (moduli motora plus `filters/`)

- **Prije spajanja promijenite filter** — uvijek osigurava da testovi prođu
- **Nakon nadogradnje RTK motora** — šema se možda promijenila
- **Periodično u monitoringu** — štiti od drifta u ispitnim uređajima
- **Prilikom dodavanja nove tool/command porodice** — dokazuje da novi filter radi

---

## Vidi također

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — Potpuni pregled kompresijskog cjevovoda
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — Registar motora i ugrađeni motori
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — Prilagođeni motori, jezički paketi, naslagani cjevovodi
- Izvor: `open-sse/services/compression/engines/rtk/` (moduli motora plus `filters/`)
