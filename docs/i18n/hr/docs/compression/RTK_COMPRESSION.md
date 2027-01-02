# RTK Compression (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

RTK kompresija OmniRouteov je mehanizam za kompresiju izlaza terminala i alata koji prepoznaje naredbe. Namijenjen je sesijama agenata za programiranje, u kojima većina rasta konteksta proizlazi iz zapisnika testova, izlaza izgradnje, suvišnog izlaza upravitelja paketima, transkripata ljuske, Dockerova izlaza, git izlaza i tragova stoga.

RTK se može pokretati izravno uz `defaultMode: "rtk"` ili kao prvi korak u ulančanom cjevovodu, obično:

```txt
rtk -> caveman
```

Tim se redoslijedom najprije komprimira bučan strojni izlaz, nakon čega Caveman sažima preostali tekst.

Izvorni RTK navodi uštedu od `60-90%` za izlaz naredbi. Primjer sesije iz njegova README-a smanjuje se s
`~118,000` standardnih tokena na `~23,900` RTK tokena, što predstavlja uštedu od `79.7%` (`~80%`). OmniRoute koristi taj izvorni prosjek za izračun ulančane uštede s Caveman kompresijom ulaza:

```txt
RTK prosjek:    80% uštede
Caveman ulaz:   46% uštede
Ulančano:       1 - (1 - 0.80) * (1 - 0.46) = 89.2% uštede
Raspon:         1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## Što komprimira

Ugrađeni katalog trenutno dolazi s 56 filtera raspoređenih u ove kategorije:

| Kategorija | Primjeri                                                      |
| ---------- | ------------------------------------------------------------- |
| `git`      | `git status`, `git branch`, `git diff`, `git log`             |
| `test`     | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, Cargo testovi  |
| `build`    | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx |
| `package`  | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler |
| `shell`    | `ls`, `find`, `grep`, generički zapisnici ljuske              |
| `docker`   | `docker ps`, Docker zapisnici                                 |
| `infra`    | Terraform, OpenTofu, `systemctl status`                       |
| `generic`  | JSON izlaz, stack traceovi, generički pričuvni izlaz          |

Detektor u `open-sse/services/compression/engines/rtk/commandDetector.ts` klasificira izlaz
prije odabira filtera. Filteri se također mogu podudarati prema uzorku naredbe ili regularnom
izrazu izlaza kada klasa naredbe nije dovoljna.

## Razrješavanje filtara

RTK učitava filtre sljedećim redoslijedom:

1. Projektni filtri iz `.rtk/filters.toml` i `.rtk/filters.json`, samo kada su pouzdani.
2. Globalni filtri iz `DATA_DIR/rtk/filters.toml` i `DATA_DIR/rtk/filters.json`.
3. Ugrađeni filtri iz `open-sse/services/compression/engines/rtk/filters/`.

Unutar istog opsega filtri TOML sheme v1 za RTK imaju prednost pred OmniRoute JSON filtrima. TOML
izrazi `match_command` provjeravaju se prije podudaranja prema vrsti naredbe kako bi uvezeni filtar specifičan za naredbu mogao nadjačati širi filtar u tom opsegu. Projektni opseg i dalje ima prednost pred globalnim opsegom, neovisno o formatu datoteke.

Projektni filtri namjerno zahtijevaju potvrdu pouzdanosti jer filtri s regularnim izrazima mogu promijeniti način na koji se izlaz alata prikazuje agentima. Datoteka projektnog filtra prihvaća se kada vrijedi jedan od sljedećih uvjeta:

- `rtkConfig.trustProjectFilters` je `true`.
- Postavljen je `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1`.
- `.rtk/trust.json` sadrži odgovarajući SHA-256 sažetak datoteke projektnog filtra.

Primjer datoteke pouzdanosti:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

Sažeci su odvojeni: `filtersSha256` označava `.rtk/filters.json` kao pouzdan, dok `filtersTomlSha256`
označava `.rtk/filters.toml` kao pouzdan. Uređivanje bilo koje datoteke poništava samo njezin vlastiti unos pouzdanosti. Globalne datoteke instalira administrator i one upotrebljavaju postojeće ponašanje pouzdanosti globalnih filtara.

Prilagođeni filtri mogu biti jedan objekt filtra ili polje objekata filtara. Nevažeći prilagođeni filtri preskaču se i prijavljuju u dijagnostici `/api/context/rtk/filters`. Nevažeći ugrađeni filtri odmah uzrokuju prekid.

## Kompatibilnost s RTK TOML shemom v1

OmniRoute može raščlaniti, validirati, testirati i instalirati deklarativne datoteke filtara koje koriste RTK TOML shemu v1.
Podržana su polja `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty` i umetnuti testovi `[[tests.<filter>]]`.
Nepoznata polja, neispravni ili nesigurni regularni izrazi, istodobna pravila uklanjanja/zadržavanja, datoteke veće od
1 MiB i reference na nepoznate filtre odbacuju se. Datoteka čiji umetnuti testovi ne uspiju može se
validirati radi pregleda, ali se ne može instalirati ni učitati. Neuspjesi učitavanja prilagođenih datoteka i dalje
se obrađuju u načinu fail-open: neispravna datoteka preskače se, a preostali filtri nastavljaju raditi.

OmniRoute prima izlaz alata nakon što ga je klijent već zabilježio, pa `filter_stderr = true`
ne može promijeniti način bilježenja procesa. Polje se prihvaća bez učinka, a validacija vraća upozorenje.
To je namjerno opisano kao **kompatibilnost s RTK TOML shemom v1**, a ne kao potpuna kompatibilnost
s izvršnom datotekom RTK, shell hookovima, implementacijama naredbi u Rustu ili njegovom strukturom spremišta pouzdanih stavki.

Napredni RTK prikaz nadzorne ploče prihvaća zalijepljeni ili preneseni TOML. Validacija je samo za čitanje.
Instalacija atomski zapisuje `DATA_DIR/rtk/filters.toml` s restriktivnim dopuštenjima i osvježava
aktivni katalog filtara bez ponovnog pokretanja. Zamjena postojeće datoteke zahtijeva izričitu potvrdu `overwrite`
i najprije stvara `DATA_DIR/rtk/filters.toml.bak`.

## DSL filtara

Filtri koriste JSON shemu opisanu u dokumentu [Format pravila kompresije](./COMPRESSION_RULES_FORMAT.md).
Izvršno okruženje primjenjuje ove faze navedenim redoslijedom:

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> odbacivanje/uključivanje redaka
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

Važna polja:

| Polje                        | Svrha                                                                |
| ---------------------------- | -------------------------------------------------------------------- |
| `rules.stripAnsi`            | Uklanja terminalne sekvence boja/kontrola prije podudaranja          |
| `rules.filterStderr`         | Normalizira uobičajene stderr prefikse prije podudaranja/filtriranja |
| `rules.replace`              | Primjenjuje uređene zamjene regularnim izrazima                      |
| `rules.matchOutput`          | Vraća sažeti prikaz kada izlaz odgovara poznatom uvjetu              |
| `rules.matchOutput[].unless` | Preskače prečac kada postoji uzorak pogreške/neuspjeha               |
| `rules.dropPatterns`         | Uklanja suvišne retke                                                |
| `rules.includePatterns`      | Daje prednost primjenjivim retcima                                   |
| `rules.collapsePatterns`     | Sažima ponovljene podudarne retke                                    |
| `rules.deduplicate`          | Uključivanje po filtru: sažima uzastopne duplicirane retke           |
| `rules.truncateLineAt`       | Skraćivanje svakog retka uz očuvanje Unicodea                        |
| `rules.onEmpty`              | Rezervna poruka ako su svi retci filtrirani                          |
| `tests[]`                    | Umetnuti primjeri koje koristi provjera                              |

Očekuje se da ugrađeni filtri uključuju umetnute primjere `tests[]`. Prilagođeni filtri također bi ih trebali
uključivati, osobito kada se dijele između projekata.

## Deduplikacija redaka (dva sloja)

RTK sažima duplicirane retke na dva neovisna sloja:

1. **`deduplicate` po filtru (izborno, zadano `false`).** Filtar može postaviti `rules.deduplicate: true`
   kako bi sažeo uzastopne duplicirane retke _unutar rezultata koji je taj filtar pronašao_, prije skraćivanja.
   To se izvršava unutar `lineFilter.ts`. Za naslijeđene filtre automatski se omogućuje kada filtar definira
   `collapsePatterns`. Shema: `deduplicate: z.boolean().default(false)` u
   `open-sse/services/compression/engines/rtk/filterSchema.ts`.
2. **`deduplicateThreshold` na razini cijelog mehanizma (zadano `3`).** Nakon izvršavanja svih filtara mehanizam sažima
   svaki niz od `>= deduplicateThreshold` identičnih uzastopnih redaka u cijelom rezultatu
   (`deduplicateRepeatedLines`, primijenjeno u `engines/rtk/index.ts`). Vrijednost se tijekom
   normalizacije ograničava na 2–100.

Prolaz po pojedinom filtru izvršava se prvi (unutar filtra), a prolaz na razini cijelog mehanizma izvršava se posljednji (nad spojenim
rezultatom), pa se ta dva prolaza kombiniraju bez dvostrukog brojanja.

## Grupiranje redaka (`enableGrouping`)

Kada je `rtkConfig.enableGrouping` postavljen na `true` (zadano `false`), RTK izvršava dodatni prolaz `groupSimilarLines`
nad rezultatom nakon deduplikacije, koji sažima nizove _gotovo jednakih_ (ne nužno identičnih na razini bajtova)
uzastopnih redaka. `rtkConfig.groupingThreshold` (zadano `3`) predstavlja najmanju duljinu niza koja pokreće
grupiranje. To je strukturni pandan opciji `deduplicateThreshold`: deduplikacija obrađuje točna ponavljanja,
dok grupiranje obrađuje „isti oblik s malim razlikama”. Obje su zastavice dio JSON objekta `rtkConfig`
koji se pohranjuje u tablici `key_value` (pogledajte odjeljak Konfiguracija iznad), pa postavka ostaje sačuvana i nakon ponovnog pokretanja.

## Structural Renderers (opt-in)

Rezultat alata može se sažeti prema njegovom formatu umjesto rezati pomoću filtara. Ovo je prema zadanim postavkama isključeno i treba sve od: zastavice značajki `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` (pogledajte [Oznake značajki](../reference/FEATURE_FLAGS.md) ), `rtkConfig.enableRenderers: true`, `rtkConfig.applyToToolResults: true` i zahtjeva čija politika kompresije dopušta RTK (zahtjev `safe` nikada ne pokreće RTK, tako da nikada ne doseže ovu stazu). Kad je bilo koji od njih isključen, izlaz je bajt-identičan naslijeđenom cjevovodu. Zastavica se čita jednom po zahtjevu na ulaznoj točki kompresije i putuje sa zahtjevom do ključa za memoizaciju i do radnika kompresije; ne može se postaviti iz `stepConfig`.

Prvi format je unificirani `git diff` (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`). Čuva svako zaglavlje datoteke, značajne metapodatke (stvorene, obrisane, preimenovane, kopirane i datoteke promijenjene u načinu rada), svako zaglavlje dijela i svaki promijenjeni redak, dodaje `# +N -M` broj po datoteci izračunat iz cijelog ulaza i ispušta ID-ove blobova i nepromijenjeni kontekst. Dispatch živi u `engines/rtk/renderers/structural.ts`:

- Pokreće se na izvornom izlazu, prije bilo kakvog filtra, dedupiranja ili skraćivanja. Prihvaćeni sažetak ide ravno na računovodstvo tokena i zadržavanje sirovog izlaza.
- Format dolazi iz korelirane naredbe ljuske (`git diff` / `git show`) ako postoji, inače iz diff potpisa u prvom retku. Alati koji nisu u ljusci, pomoćni tekst i blokovi koda nikada se ne usmjeravaju ovdje, uz jednu iznimku: izvorni `Grep` alat (pogledajte "Traži podudaranja" u nastavku), odabran prema nazivu alata; u tijelu odgovora samo je prihvatljiv `local_shell_call_output`. Anthropic `tool_result` blokovi označeni `is_error: true` ili noseći `cache_control` vraćaju se nedirnuti, kao i prije.
- Vraća se prepoznata razlika koja se ne može vjerno sažeti** nepromijenjeno** : kombinirane (spojne) razlike, markeri sukoba, binarni odjeljci (`Binary files … differ`, `GIT binary patch`), dijelovi čiji se deklarirani brojevi redaka ne podudaraju, izlaz razlike riječi (`--word-diff`, `--color-words` ili dio bez promijenjenog retka), skraćeni dijelovi ili tekst na kraju. Isto vrijedi kada sažetak premašuje `maxLinesPerResult` / `maxCharsPerResult` (nakon skaliranja intenziteta od `effectiveMaxLines`, koji nikada ne ide ispod jedne linije, tako da je `maxLinesPerResult` od `0` proračun od jednog retka ovdje; na naslijeđenom putu reže svaki izlaz duži od jednog retka, ali zadržava punu glavu i rep) ili nije manji u tokenima.
- Gornja granica analize: unos preko 512 KiB, 8,192 redaka ili 16 KiB (UTF-8 bajtova) u jednom retku preskače parser i koristi naslijeđeni RTK; pravilo `rtk:structural:over-budget` se bilježi tako da se učestalost može mjeriti.
- Projekt ili globalni filtar koji odgovara naredbi, bilo kojem izričito omogućenom filtru ili podudarni filtar koji je izričito onemogućen zadržava naslijeđenu stazu. Popis dopuštenih `rtkConfig.renderers` uspoređuje se s nazivom formata (`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`, `aws`, naziv pokretača za izlaz testa i formati popisa u nastavku).

### Popisi datoteka

`engines/rtk/renderers/fileListing.ts` sažima popise direktorija i datoteka. Svako ime i put se čuvaju; ispuštaju se samo stupci koji ne nose informacije o putu. Imena popisa dopuštenih u zagradama.

| Izvor (`rtkConfig.renderers` naziv)                | Prepoznat po                                                                                                                                                            | Sažetak                                                                                                                                                                                                                                                                  |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ls -l` (`shell-ls`)                               | korelirana naredba s kratkim klasterom opcija koji sadrži `l`                                                                                                           | `total` linija, zatim `mode size name` po unosu (simbolične veze zadržavaju `name -> target`). Brojevi veza i datumi su izbačeni; identičan owner/group na svakom retku postaje jedan `owner:group` redak, inače ostaje po unosu.                                        |
| `find` (`shell-find`)                              | korelirana naredba                                                                                                                                                      | Staze grupirane po direktoriju kao `dir/ (N)` plus N uvučena imena, prema redoslijedu prvog pojavljivanja. Imenik s manje od 3 unosa zadržava svoje pune staze.                                                                                                          |
| `tree` (`shell-tree`)                              | korelirana naredba, ili (bez naredbe) glavni redak, konektor na retku 2 i podnožje čiji brojevi odgovaraju                                                              | Dva razmaka po razini umjesto znakova za crtanje (Unicode, ASCII i rasporedi bez razmaka), `/` nakon direktorija koji ima potomke, podnožje se čuva doslovno.                                                                                                            |
| Izvorni `Glob` i popisi imenika (`native-listing`) | naziv alata `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` ili `dir` (u svakom slučaju) | Jedna staza po retku, po izboru iza `Found N files` zaglavlja čiji broj mora odgovarati. Grupirano kao za `find`, ali niz staza završava kada se direktorij promijeni, jer je redoslijed Glob rezultata smislen. Omotnica poruke `tool_result` / alata nikad se ne dira. |

Popis je vraćen** nepromijenjeno** kada bilo koji redak nije klasificiran: dijagnostika (`find: …: Permission denied`, `ls: cannot open …`), bilješka o skraćivanju, podudaranja pretraživanja (`path:12:text`), pogrešan `Found N` ili broj podnožja stabla, miješani CRLF/LF završeci (samo CR može biti dio imena) ili opcija koja mijenja izgled (`ls -i`/`-R`/`--full-time`, `find -exec` /`-printf`/`-print0`/`-ls`, `tree -f`/`-F`/`-s`/`-J`). CRLF oglasi se čitaju i sažimaju sa LF. `ls` bez `-l`, kanal u bilo što osim `head`/`tail`/`sort`/`uniq`/`cat` i rezultat `find` ili `ls` bez korelirane naredbe ostaje na naslijeđenom putu. Bez spremanja u tokenima ili iznad RTK ograničenja redaka i znakova, original se također zadržava.

### Podudaranja pretraživanja (`rg`, `grep`, `ag`, izvorni `Grep`)

`renderSearchMatches` (`renderers/searchMatches.ts`, format `shell-grep`) sažima izlaz pretraživanja sadržaja, gdje je svaki redak `path:line:text` (`rg -n`, `grep -rn`). Po datoteci, u prvom viđenom redoslijedu, čuva putanju, ukupni broj podudaranja, prvih pet podudaranja doslovce (broj reda uključen) i `(+N omitted)` broj; zaglavlje `N matches in M files` u jednom retku otvara sažetak. Naredba se prepoznaje iz koreliranog poziva ljuske (`rg`, `grep`, `ag`) i izlaz se također mora otvoriti kao popis podudaranja, inače se pokreće naslijeđena staza. Za `rg` i `grep` naredba također mora tražiti brojeve redaka (`-n`, `--line-number`, `--vimgrep`; posljednji od `-n` / `-N` / `--no-line-number` pobjeđuje): bez njih je numerički prefiks sadržaj datoteke, a ne lokacija, tako da se izlaz vraća nepromijenjen.

Izvorni `Grep` alat usmjerava se svojim imenom alata (neosjetljivo na velika i mala slova) kroz `NATIVE_TOOL_ROUTES` u `structural.ts`, jer RTK nikada ne pokreće shell filtere na ne-shell alatima. Izlaz u načinu sadržaja sažima se na isti način; neobavezno `Found N matches` zaglavlje i `[Showing results with pagination = …]` podnožje čuvaju se doslovce, tako da omotnica preživi. `files_with_matches`, count i "no matches" izlazi ne otvaraju se kao popis podudaranja i ostaju na naslijeđenom putu.

Renderer provjerava cijeli popis i odbija prvi redak koji ne odgovara: redak konteksta (`path-12-text`) ili `--` separator, `Binary file … matches` obavijest, I/O pogreška kao što je `rg: … No such file or directory`, prazan redak, nenumeričko polje retka ili put s dvosmislenom dvotočkom (put Windows pogona). Popis koji počinje važećim i završava nepoznatim retkom stoga se vraća u cijelosti, nikad s djelomičnim brojem.

### Git status (`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, format `git-status`) prihvaća samo tekstualni v1 oblik: izborni `## branch` redak, zatim `XY path` unose. Održava liniju grananja doslovno i dijeli unose na `staged`, `unstaged`, `unmerged`, `untracked` i `ignored`, svaki sa svojim ukupnim iznosom. Datoteka promijenjena na obje osi (`MM`) pojavljuje se ispod obje, sa slovom svake osi; preimenuje i kopira zadržava obje strane (`R old.ts -> new.ts`). Postupni, nepostavljeni i nespojeni unosi navedeni su u cijelosti; nepraćene i zanemarene datoteke grupirane su po direktoriju s ukupnim brojem i prva tri imena. Citirane staze (imena s razmacima ili posebnim bajtovima) navedene su kao napisane, nikada se ne regrupiraju.

Naredba mora tražiti ovaj format (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); čovjeku čitljiv `git status` ostaje na naslijeđenom putu. `-z` izlaz (NUL odvojen), porculanski v2, kodovi boja, nepoznata statusna slova, preimenovanje bez obje strane, `##` linija nakon prve ili bilo koje zalutale linije vraćaju se u cijelosti: `-z` i v2 prepoznaju se samo iz naredbe tako da nikada ne dospiju do skraćenog filtra.

### Izlaz programa za testiranje (Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) sažima testni rad koji je dokazano prošao. Format je imenovan koreliranom naredbom (`vitest`, `jest`, `pytest`, također iza `npx`, `pnpm exec`, `yarn`, `python -m` i `uv run`); skripta paketa kao što je `npm test` usmjerava samo kada sam izlaz identificira pokretača. Bez naredbe ništa se ne pogađa. Nazivi popisa dopuštenih `rtkConfig.renderers` su `test-vitest`, `test-jest` i `test-pytest`, a prihvaćeni sažetak označen je `rtk-render:test-summary`.

- **Zadržano:** vlastiti ukupni zbroj trkača (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` i konačna `N passed, M skipped in Xs` linija), iza bilješke u jednom retku s brojem izostavljenih linija napretka. Izbačeno je prosljeđivanje linija po datoteci, po testu i točki napretka.
- **Klasifikacija je stroga.** Izlaz se čita s uklonjenim ANSI kodovima (sažetak ih ne sadrži), a svaki redak koji nije prazan mora biti onaj koji trkač ispisuje za prolazno izvođenje. Brojevi trkača moraju se slagati međusobno (deklarirani ukupni iznosi jednaki su rezultatima) i s linijama napretka (pytest točke i `PASSED` linije u odnosu na konačne brojeve, Vitest i Jest linije po datoteci u odnosu na datoteke i pakete), a konačni sažetak mora biti prisutan. `failed: 0` / `0 failed` je prihvaćen; bilo koji neuspjeh ili broj pogrešaka iznad nule nije. Čuvari kvara `renderTestGreen` (`hasFailureSignal`) prolaze preko linija koje se čuvaju.
- **Sve ostalo se vraća cijelo** , nije predano naslijeđenim filtrima: greška, razlika u snimci ili praćenje hrpe, blok konzole ili `stdout |`, pytest upozorenja, tablice pokrivenosti, nedostajući ili skraćeni sažetak, opširni Jest naslovi, xdist ili izlaz u načinu promatranja, kodovi za ponovno iscrtavanje terminala (kretanje kursora, brisanje linije), mješoviti format pokretača ili brojevi koji se ne zbrajaju.
- Unos iznad gornje granice analize još uvijek koristi naslijeđeni RTK (testna naredba preko gornje granice bilježi `rtk:structural:over-budget`).

**Ponovljeni dnevnici** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`, naziv formata `docker-logs`). Format dolazi samo od korelirane naredbe. Renderer sažima niz `>= 3` redaka koji su bajt-identični, uzastopni i rutinski (razine `TRACE`, `DEBUG`, `INFO`, `NOTICE`, s opcijskim prefiksom sastavljanja i vremenskom oznakom) u prvi redak plus `[N repetições omitidas]`, gdje je `N` broj ispuštenih redaka. Broji pokretanja s istim pomagačem koji koristi naslijeđeni deduplikator (`identicalRunLength`), čiji je izlaz nepromijenjen. Sve ostalo se kopira doslovce i redom: dijagnostičke razine (`WARN`, `ERROR`, `FATAL`, ...) čak i kada se ponavljaju, redovi rutine koji spominju riječ o neuspjehu iz zajedničkog rječnika ozbiljnosti ili nose rezultat (`started`, `finished`, `listening`, ...), redovi nastavka (okviri snopa, nosivosti, prazni reci) i rutinski zapis koji posjeduje retke nastavka. Dva praska odvojena bilo kojom drugom linijom broje se zasebno. Unos koji već sadrži redak u obliku markera za izostavljanje je dvosmislen i vraća se nepromijenjen, kao i bilo koji tekst bez pokretanja za sažimanje.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) sažima jedan uvučeni JSON dokument. Provjerava valjanost cijelog teksta pomoću `JSON.parse`, a zatim uklanja samo razmak između tokena (razmak, tab, CR, LF) s linearnim skeniranjem svjesnim niza, tako da izlaz nije ponovna serijalizacija: redoslijed ključeva, dvostruki ključevi, brojčani leksemi (`9007199254740993`, `1.50`, `1E+400`) i izlazni nizovi izlaze bajt po bajt kako su ušli, a razmak unutra nizovi se čuvaju.

- Usmjeravanje: korelirana naredba mora biti `jq`, `cat <file>.json` ili `aws` bez oznake `--output` ili `--output json` (bilo koji drugi `--output` ostaje na naslijeđenom putu). Tekst mora započeti sa `{` ili `[`. Poziv bez naredbe nikad se ne usmjerava na JSON. Popis dopuštenih `rtkConfig.renderers` odgovara `json-output` za `jq`/`cat` i `aws` za `aws`, ista imena koja koristi naslijeđeni detektor.
- Vraća se već kompaktni JSON ili dokument bez razmaka za uklanjanje** nepromijenjeno** . Ne postoji način uzorkovanja ili izostavljanja.
- Tekst koji nije točno jedan važeći dokument (skraćen, zarez na kraju, nekoliko spojenih dokumenata, riječi na kraju) vraća se nepromijenjen.
- Sažeti dokument koji ne odgovara `maxCharsPerResult` vraća se nepromijenjen, kao i za svaki drugi format.
- Unos preko gornje granice analize (512 KiB, 8192 redaka, 16 KiB u jednom retku) ide u naslijeđeni RTK bez pozivanja parsera (`rtk:structural:over-budget`).
- S uključenim strukturnim putem, poziv usmjeren na JSON više ne dopire do naslijeđenog `structured-table` renderera: JSON niz objekata sabija se sa svakim redom i stupcem ili se zadržava netaknutim, umjesto da se izreže u tablicu. Renderer tablice je nepromijenjen i još uvijek služi svim drugim slučajevima (isključena zastavica, unos prekomjernog proračuna, druga naredba).

## Uklanjanje komentara iz koda (`stripCodeComments` / `preserveDocstrings`)

Kada je `rtkConfig.applyToCodeBlocks` omogućen, RTK također može uklanjati komentare iz ograđenih blokova koda:

- `stripCodeComments` (zadano `false`) — izborno. Kada je postavljeno na `true`, RTK uklanja komentare iz ograđenih blokova
  JavaScripta i TypeScripta. Zastavica se u prošlosti čitala, ali nikada nije bila primijenjena, pa zadana vrijednost ostaje
  „sačuvaj” kako bi se izbjegla neprimjetna promjena u produkciji.
- `preserveDocstrings` (zadano `true`) — pri uklanjanju komentara zadržavaju se JSDoc/`/** … */` blokovski komentari
  (sadrže API dokumentaciju koja vrijedi više od bajtova koje zauzima). Postavite na `false` kako biste uklonili
  i njih.

Uklanjanje komentara implementirano je u `open-sse/services/compression/engines/rtk/codeStripper.ts`. Upotrebljava
**TypeScript parser** (a ne regularni izraz), tako da se literali niza znakova, predloška i regularnog izraza nikada pogrešno ne protumače
kao komentari, a postupak se u potpunosti prekida kada se otkrije JSX (kako se komentari u spremnicima JSX izraza
nikada ne bi oštetili). Uklanjanje komentara trenutačno se primjenjuje **samo na JavaScript i TypeScript** — drugi
jezici u skupu `CodeLanguage` alata za uklanjanje (Python, Rust, Go, Ruby, Java) podržavaju sažimanje praznih redaka i
razmaka, ali ne i uklanjanje komentara. Obrada uklonjenog bloka označava se s `rtk:code-strip` u
`rulesApplied`.

> **Napomena — GCF / tablična enkodiranja zaseban su mehanizam.** RTK **ne** sadrži „GCF”
> (Graph Compact Format) tablični/stupčani JSON koder. Taj koder — koji je zamijenio stariji
> `omni-tabular` koder — nalazi se u mehanizmu **headroom**
> (`open-sse/services/compression/engines/headroom/`, s uključenim kodekom u
> `headroom/gcf/`). Nije povezan s ovdje dokumentiranim RTK filtarskim slijedom.

## Konfiguracija

Globalne postavke dostupne su putem `/api/settings/compression`. Postavke specifične za RTK također su
dostupne putem `/api/context/rtk/config`.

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

`enabledFilters` i `disabledFilters` koriste identifikatore filtara, primjerice `test-vitest` ili `git-diff`.

Potpuna struktura `rtkConfig` definirana je pomoću `RtkConfig` / `DEFAULT_RTK_CONFIG` u
`open-sse/services/compression/types.ts`. Cijeli se objekt pohranjuje kao jedna JSON vrijednost u
SQLite tablici `key_value` pod `namespace = "compression"`, `key = "rtkConfig"`
(`src/lib/db/compression.ts`), a pri čitanju ga normalizira `normalizeRtkConfig`. Stoga se svako polje u nastavku
— uključujući `enableGrouping`, `groupingThreshold`, `stripCodeComments` i `preserveDocstrings` —
prenosi kroz isto spremište u oba smjera i ostaje sačuvano nakon ponovnog pokretanja.

| Ključ                  | Zadana vrijednost | Svrha                                                                                       |
| ---------------------- | ----------------- | ------------------------------------------------------------------------------------------- |
| `deduplicateThreshold` | `3`               | Na razini mehanizma: najmanji broj uzastopnih identičnih redaka za sažimanje (raspon 2–100) |
| `enableGrouping`       | `false`           | Neobavezno: sažimanje nizova gotovo jednakovrijednih uzastopnih redaka                      |
| `groupingThreshold`    | `3`               | Najmanji broj uzastopnih sličnih redaka koji pokreće grupiranje                             |
| `stripCodeComments`    | `false`           | Neobavezno: uklanjanje komentara iz ograđenih blokova koda (zahtijeva `applyToCodeBlocks`)  |
| `preserveDocstrings`   | `true`            | Pri uklanjanju komentara zadrži JSDoc/`/** … */` blokove                                    |

## API

| Ruta                               | Metoda | Svrha                                                          |
| ---------------------------------- | ------ | -------------------------------------------------------------- |
| `/api/context/rtk/config`          | GET    | Čitanje konfiguracije RTK-a                                    |
| `/api/context/rtk/config`          | PUT    | Ažuriranje konfiguracije RTK-a                                 |
| `/api/context/rtk/filters`         | GET    | Popis kataloga filtara i dijagnostike učitavanja               |
| `/api/context/rtk/import`          | POST   | Provjera valjanosti ili instalacija datoteka RTK TOML sheme v1 |
| `/api/context/rtk/test`            | POST   | Pretpregled RTK kompresije za jedan tekstualni sadržaj         |
| `/api/context/rtk/raw-output/[id]` | GET    | Čitanje zadržanog redigiranog neobrađenog izlaza               |
| `/api/compression/preview`         | POST   | Pretpregled bilo kojeg načina kompresije                       |

Sadržaj zahtjeva za testiranje RTK-a:

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Sadržaj zahtjeva za pretpregled kompresije:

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

Rute za upravljanje zahtijevaju ovlasti za upravljanje nadzornom pločom ili odgovarajuća pravila API ključa.

Sadržaj zahtjeva za provjeru valjanosti RTK TOML-a:

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

Upotrijebite `"action": "install"` za globalnu instalaciju provjerene datoteke. Dodajte `"overwrite": true` tek
nakon pregleda i potvrde zamjene postojeće globalne datoteke.

## Oporavak neobrađenog izlaza

RTK obično vraća samo komprimirani tekst. Za otklanjanje pogrešaka `rawOutputRetention` može zadržati redigirani
neobrađeni izlaz:

| Vrijednost | Ponašanje                                                        |
| ---------- | ---------------------------------------------------------------- |
| `never`    | Ne zadržavaj neobrađeni izlaz                                    |
| `failures` | Zadrži samo izlaz koji vjerojatno upućuje na neuspjeh            |
| `always`   | Zadrži svaki komprimirani neobrađeni izlaz RTK-a nakon redakcije |

Zadržane datoteke zapisuju se u:

```txt
DATA_DIR/rtk/raw-output/
```

Tajne se redigiraju prije pohrane, uključujući uobičajene nositeljske tokene, API ključeve, Slack tokene,
AWS pristupne ključeve i vrijednosti u obliku dodjele `token=...`, `secret=...`, `password=...`. Analitika
pohranjuje samo identifikator pokazivača, veličinu i metapodatke sažetka.

## Kontrolna provjera

Ciljana kontrolna provjera pokreće ugrađene umetnute testove filtara bez pozivanja vanjskih naredbi putem ljuske:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

Šira kontrolna provjera RTK-a glasi:

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Prije izdanja pokrenite široku kontrolnu provjeru kompresije:

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## Proširivanje RTK-a

1. Dodajte ili ažurirajte JSON datoteku filtra.
2. Uključite barem jedan uzorak `tests[]` koji dokazuje važno ponašanje.
3. Dodajte oglednu datoteku u `tests/unit/compression/fixtures/rtk/` za nove porodice naredbi.
4. Pri uvođenju nove klase izlaza dodajte pokrivenost otkrivanja naredbi.
5. Pokrenite ciljanu i širu kontrolnu provjeru RTK-a.
6. Ako je filtar lokalno vezan uz projekt, predajte `.rtk/filters.json` i osvježite `.rtk/trust.json` tek nakon pregleda.

---

## Razine intenziteta (v3.8.16 +)

RTK podržava** 3 razine intenziteta** koji trguju između** agresivnost kompresije** i** sigurnost** . Razina se postavlja preko `config.intensity` u konfiguraciji motora.

### 3 razine

| Razina              | Proračun linije (`maxLinesPerResult` x) | Glava/rep sačuvana | Žetonska štednja | Rizik      | Najbolje za                       |
| ------------------- | --------------------------------------- | ------------------ | ---------------- | ---------- | --------------------------------- |
| `minimal`           | x1.5 (180 redaka na zadanih 120)        | 24 / 24            | ~20-40%          | Vrlo nisko | Produkcija s kritičkim kontekstom |
| `standard` (zadano) | x1 (120 redaka)                         | 24 / 24            | ~50-70%          | Niska      | Dnevne sesije kodiranja           |
| `aggressive`        | x0,5 (60 redaka)                        | 16 / 16            | ~70-90%          | srednje    | Duge sesije, maksimalne uštede    |

Intenzitet samo skalira**line/char proračun** . To nije sigurnosni prekidač: svaki stupanj filtra radi na svakoj razini, tako da `minimal` i dalje ispušta linije koje odgovaraju `dropPatterns` filtra i dalje primjenjuje svoj `includePatterns`.

### Gdje se događa skraćivanje

Proračun se izračunava u `open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`), skalira na `maxLinesPerResult` / `maxCharsPerResult` na mjestu poziva (`index.ts:369-374`) i provodi ga `smartTruncate()` (`engines/rtk/smartTruncate.ts`):

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

Oba** glava** i** rep** svakog odjeljka sačuvani su; srednji sadržaj se ispušta kada krene skraćivanje. Linije ozbiljnosti i linije koje odgovaraju `preserve.*Patterns` filtra zadržavaju se izvan tih odsječaka, a `[rtk:truncated N lines]` marker se ponovno broji nakon prijelaza znakova, tako da broj u tekstu uvijek odgovara onome što nedostaje.

Kada je `maxLinesPerResult` `1` ili više, a procijenjeni proračun je premali za punu glavu i rep, konačna granica se smanjuje proporcionalno dok ne stanu, uključujući liniju markera. Linije ozbiljnosti i dalje su na vrhu, tako da izlaz s mnogima od njih može biti duži od proračuna. Ovaj korak retka uvijek napušta prvi i zadnji redak, tako da su njegov najmanji rezultat tri retka; ograničenje znakova još uvijek može smanjiti. `0` zadržava punu glavu i rep, a vlastiti `headLines` / `tailLines` filtera nikad se ne skuplja.

### Što ostaje naspram onoga što se reže

| Sadržaj                      | minimalan    | standard     | agresivan    |
| ---------------------------- | ------------ | ------------ | ------------ |
| Pogreške / tragovi snopa     | ✅ sačuvana  | ✅ sačuvana  | ✅ sačuvana  |
| Neuspjesi testova            | ✅ sačuvana  | ✅ sačuvana  | ✅ sačuvana  |
| Pogreške u izradi            | ✅ sačuvana  | ✅ sačuvana  | ✅ sačuvana  |
| Test je prošao (opširno)     | ✅ sačuvana  | 🟡 se srušio | 🟡 se srušio |
| Rutinski izlaz (info zapisi) | 🟡 se srušio | 🟡 se srušio | ❌ ispao     |
| Trake napretka               | 🟡 se srušio | ❌ ispao     | ❌ ispao     |
| Banner / ASCII art           | 🟡 se srušio | ❌ ispao     | ❌ ispao     |

### Garancije na stupnjeve linije

- **Linije ishoda opstaju.** Redak statusa izlaza (`exit code 0` / `exit code 1`), token statusa velikim slovima kao što su oni koje skripte ispisuju na provjeru prolaznosti i vlastiti `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]` markeri cjevovoda izuzeti su od `dropPatterns`, uvijek ih čuva `includePatterns` i nikada se ne sažimaju (`severityVocabulary.ts:isOutcomeLine`, pozvani od `lineFilter.ts`). Opširni redovi po testu (redak po testu koji završava na `ok` ili `PASS` redak koji imenuje testnu datoteku) i dalje se mogu ispustiti: tome služe popisi uključivanja jest/cargo.
- **Filter može brisati retke samo kada je njegova naredba potvrđena.** Odabir filtra također se vraća na vlastiti `match.patterns` filtra, a jedan pogodak sadržaja je pouzdanost `0.25`. Faze brisanja linije (`includePatterns` / `dropPatterns` / `collapsePatterns`) stoga zahtijevaju pouzdanost detektora `>= 0.5` ili vlastiti `commands` uzorak filtra koji odgovara otkrivenoj naredbi (`index.ts:258`, `filterLoader.ts:filterMatchesCommand`). Na slabijim dokazima filtar i dalje doprinosi svojim preserve/priority uzorcima, samo ne može ništa izbrisati.
- **Rezultati s više datoteka brišu se po datoteci.** Rezultat alata koji povezuje nekoliko datoteka (`--- path ---`, `=== path ===`, `<file path=...>`) podijeljen je u segmente i svaki od njih zadržava svoje vlastito zaglavlje plus isječak vlastitog sadržaja, svaki s vlastitim brojem pada (`smartTruncate.ts:splitFileSegments`). Manje od dva zaglavlja znači da nema podjele, tako da se čitanje jedne datoteke nikada ne preoblikuje.
- **Čitanje bez ljuske nije ograničeno na jedan pogodak detektora sadržaja.** Za alate u stilu `read`/`glob`/`grep` klasifikacija treba dva usklađena uzorka sadržaja prije nego što se primijeni generičko ograničenje line/char (`index.ts:isDocumentLikeRead`).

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

### Konfiguriranje intenziteta

**Po kombinaciji** (u kombiniranoj konfiguraciji):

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

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) je `CompressionEngine` i nema `updateConfig` metodu. Umjesto toga ažurirajte konfiguraciju motora putem pomoćnika registra:

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### Provjera učinka

Koristite** Provjerite vrata** (vidi dolje) kako biste potvrdili da je vaš filtar siguran pri odabranom intenzitetu:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## Razvoj prilagođenog filtera (v3.8.16 +)

Imenik `engines/rtk/filters/` sadrži** 49 + ugrađeni filtar JSON datoteke** . Možete dodati vlastite kako biste komprimirali izlaz iz prilagođenih alata koji nisu pokriveni zadanim postavkama.

### Shema filtra (Zod)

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

Postavite datoteku na prepoznato mjesto:

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

Filtri se učitavaju automatski pri pokretanju putem `loadRtkFilters()` u `open-sse/services/compression/engines/rtk/filterLoader.ts`. Učitavač otkriva filtre iz:

- Ugrađeni katalog: `open-sse/services/compression/engines/rtk/filters/`
- Korisnički imenik: `~/.omniroute/rtk/filters/`
- Imenik projekata: `<project>/.rtk/filters/`

Za programsko učitavanje filtara:

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### Validacija

Filtri se provjeravaju prema Zod shemi pri učitavanju. Filtar s lošom strukturom neće uspjeti učitati i zabilježiti pogrešku:

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

Za potvrdu svih instaliranih filtara, pozovite `runRtkFilterTests()` koji se izvozi iz `open-sse/services/compression/engines/rtk/verify.ts`.

### Najbolji primjeri iz prakse

1. **Uvijek uključite `tests[]`** — dokazuju da vaš filter radi i sprječavaju regresije
2. **Koristite `matchOutput` za kratke spojeve** — ako jedan redak priča priču, zamijeni cijeli blok
3. **`keep` nad `strip`** — eksplicitna pravila "uvijek sačuvaj" sigurnija su od pravila "uvijek ukloni"
4. **Testirajte na sve 3 razine intenziteta** — `minimal` samo proširuje linijski proračun, pa je filter koji previše briše jednako vidljiv i tamo; `aggressive` bi i dalje trebao čuvati pogreške
5. **Koristite polje `unless`** — zaštita kratkih spojeva s "ne aktiviraj ako je X prisutan"

---

## Oporavak sirovog izlaza i vrata za provjeru

Kada RTK agresivno sažima izlaz, možete** vratiti izvorni tekst** za otklanjanje pogrešaka, reviziju ili ponavljanje.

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

### Omogućivanje pohrane sirovog izlaza

**Po zahtjevu** (u kombiniranoj konfiguraciji):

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

**Zadano** : `rawOutput.enabled: false` (štedi pohranu).

### Trošak skladištenja

| Po zahtjevu                  | Kapica od 1 MB | Kapacitet od 10 MB |
| ---------------------------- | -------------- | ------------------ |
| Prosječni komprimirani izlaz | ~ 5KB          | ~ 5KB              |
| Neobrađeni izlaz pohranjen   | ~ 50-500KB     | ~ 500KB-5MB        |
| Sa 1000 requests/day         | 50-500MB/day   | 500MB-5GB/day      |

> **Preporuka** : Omogući samo neobrađeni izlaz za** sesije otklanjanja pogrešaka** ili** uzorkovana revizija** , nije uvijek uključeno.

### Oporavak izvornika

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

`pointerId` se vraća u `CompressionStats.rtkRawOutputPointers[]` nakon kompresije. Pogledajte `open-sse/services/compression/engines/rtk/rawOutput.ts:102` za potpis funkcije.

### Verify Gate

The**RTK provjera filtra** (`open-sse/services/compression/engines/rtk/verify.ts`) provjerava sve filtre u odnosu na njihov `tests[]` i osigurava ispravno ponašanje na sve 3 razine intenziteta.

**Nazovi `runRtkFilterTests()`** za pokretanje provjere:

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

**Ono što potvrđuje** :

1. Svaki filtar učitava i prolazi provjeru valjanosti sheme
2. Svaki `tests[]` unos daje očekivani izlaz
3. `minimal` intenzitet proširuje proračun linije (x1,5), ali i dalje primjenjuje svaki stupanj filtra
4. `aggressive` intenzitet čuva pogreške, neuspjele testove i tragove hrpe
5. Komprimirani izlaz nikada nije veći od originalnog ulaza

- Izvor: `open-sse/services/compression/engines/rtk/` (moduli motora plus `filters/`)

- **Prije spajanja promijenite filter** — uvijek osigurava prolaz testova
- **Nakon nadogradnje RTK motora** — shema se možda promijenila
- **Povremeno u praćenju** — štiti od pomicanja u ispitnim uređajima
- **Prilikom dodavanja nove tool/command obitelji** — dokazuje da novi filter radi

---

## Vidi također

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — Pregled cjevovoda pune kompresije
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — Registar motora i ugrađeni motori
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — Prilagođeni motori, jezični paketi, naslagani cjevovodi
- Izvor: `open-sse/services/compression/engines/rtk/` (moduli motora plus `filters/`)
