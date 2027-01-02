# RTK Compression (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

Stiskanje RTK je OmniRouteov mehanizem za stiskanje izhoda terminala in orodij, ki upošteva ukaze. Zasnovan je za seje kodirnih agentov, pri katerih večina rasti konteksta izvira iz dnevnikov testov, izhoda gradenj, šuma upravljalnikov paketov, prepisov lupine, izhoda Dockerja, izhoda gita in sledi sklada.

RTK se lahko izvaja neposredno z `defaultMode: "rtk"` ali kot prvi korak v sestavljenem cevovodu, običajno:

```txt
rtk -> caveman
```

Ta vrstni red najprej stisne šumni strojni izhod, nato pa omogoči Cavemanu, da zgosti preostalo besedilo.

Izvorni RTK poroča o `60-90%` prihranku pri izhodu ukazov. Vzorčna seja v njegovem README se zmanjša s
`~118,000` standardnih žetonov na `~23,900` žetonov RTK, kar pomeni `79.7%` prihranka (`~80%`). OmniRoute uporablja
to izvorno povprečje za izračun sestavljenega prihranka s Cavemanovim stiskanjem vhoda:

```txt
Povprečje RTK:  80% prihranka
Vhod Caveman:   46% prihranka
Sestavljeno:    1 - (1 - 0.80) * (1 - 0.46) = 89.2% prihranka
Razpon:         1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## Kaj stisne

Vgrajeni katalog trenutno vsebuje 56 filtrov v naslednjih kategorijah:

| Kategorija | Primeri                                                            |
| ---------- | ------------------------------------------------------------------ |
| `git`      | `git status`, `git branch`, `git diff`, `git log`                  |
| `test`     | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, Cargo testi         |
| `build`    | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx      |
| `package`  | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler      |
| `shell`    | `ls`, `find`, `grep`, splošni dnevniki lupine                      |
| `docker`   | `docker ps`, dnevniki Docker                                       |
| `infra`    | Terraform, OpenTofu, `systemctl status`                            |
| `generic`  | izhod JSON, sledi skladov (stack traces), splošni nadomestni izhod |

Detektor v `open-sse/services/compression/engines/rtk/commandDetector.ts` razvrsti izhod
pred izbiro filtra. Filtri se lahko ujemajo tudi po vzorcu ukaza ali regularnem izrazu izhoda,
ko razred ukaza ni dovolj.

## Razreševanje filtrov

RTK nalaga filtre v tem vrstnem redu:

1. Projektni filtri iz `.rtk/filters.toml` in `.rtk/filters.json`, vendar samo, če so zaupanja vredni.
2. Globalni filtri iz `DATA_DIR/rtk/filters.toml` in `DATA_DIR/rtk/filters.json`.
3. Vgrajeni filtri iz `open-sse/services/compression/engines/rtk/filters/`.

Znotraj istega obsega imajo filtri sheme RTK TOML v1 prednost pred filtri OmniRoute JSON. Izrazi TOML
`match_command` se preverijo pred ujemanjem vrste ukaza, tako da lahko uvoženi filter za določen ukaz
preglasi splošnejši filter v tem obsegu. Projektni obseg ima še vedno prednost pred globalnim
obsegom ne glede na obliko datoteke.

Projektni filtri so namenoma omejeni z zahtevo po zaupanju, ker lahko filtri z regularnimi izrazi spremenijo način prikaza izhoda orodij
agentom. Datoteka s projektnimi filtri je sprejeta, kadar velja eden od teh pogojev:

- `rtkConfig.trustProjectFilters` je `true`.
- Nastavljen je `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1`.
- `.rtk/trust.json` vsebuje ustrezno zgoščeno vrednost SHA-256 za datoteko s projektnimi filtri.

Primer datoteke zaupanja:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

Zgoščene vrednosti so ločene: `filtersSha256` označuje `.rtk/filters.json` kot zaupanja vredno, medtem ko `filtersTomlSha256`
označuje `.rtk/filters.toml` kot zaupanja vredno. Urejanje katere koli datoteke razveljavi samo njen vnos zaupanja. Globalne datoteke
namesti skrbnik in uporabljajo obstoječe vedenje zaupanja za globalne filtre.

Filtri po meri so lahko en objekt filtra ali polje objektov filtrov. Neveljavni filtri po meri so
preskočeni in navedeni v diagnostiki `/api/context/rtk/filters`. Neveljavni vgrajeni filtri povzročijo takojšnjo napako.

## Združljivost s shemo RTK TOML v1

OmniRoute lahko razčleni, preveri, preizkusi in namesti deklarativne datoteke filtrov, ki uporabljajo shemo RTK TOML v1.
Podprta polja so `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty` in vdelani preizkusi `[[tests.<filter>]]`.
Neznana polja, neveljavni ali nevarni regularni izrazi, sočasna pravila za odstranjevanje in ohranjanje, datoteke, večje od
1 MiB, ter sklici na neznane filtre so zavrnjeni. Datoteko, katere vdelani preizkusi niso uspešni, je mogoče
preveriti za namen pregleda, vendar je ni mogoče namestiti ali naložiti. Napake pri nalaganju datotek po meri še naprej
omogočajo nemoteno delovanje: neveljavna datoteka je preskočena, preostali filtri pa še naprej delujejo.

OmniRoute prejme izhod orodja, potem ko ga je odjemalec že zajel, zato `filter_stderr = true`
ne more spremeniti zajemanja procesa. Polje je sprejeto brez učinka, preverjanje pa vrne opozorilo.
To je namenoma opisano kot **združljivost s shemo RTK TOML v1** in ne kot popolna združljivost
z izvršljivo datoteko RTK, lupinskimi kavlji, implementacijami ukazov v jeziku Rust ali njegovo strukturo shrambe zaupanja.

Napredni pogled RTK na nadzorni plošči sprejema prilepljene ali naložene datoteke TOML. Preverjanje je samo za branje.
Namestitev atomsko zapiše `DATA_DIR/rtk/filters.toml` z omejevalnimi dovoljenji in osveži
aktivni katalog filtrov brez ponovnega zagona. Zamenjava obstoječe datoteke zahteva izrecno potrditev `overwrite`
in najprej ustvari `DATA_DIR/rtk/filters.toml.bak`.

## DSL filtrov

Filtri uporabljajo shemo JSON, opisano v dokumentu [Oblika pravil stiskanja](./COMPRESSION_RULES_FORMAT.md).
Izvajalno okolje uporabi te faze v navedenem vrstnem redu:

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> odstrani/vključi vrstice
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

Pomembna polja:

| Polje                        | Namen                                                           |
| ---------------------------- | --------------------------------------------------------------- |
| `rules.stripAnsi`            | Pred ujemanjem odstrani terminalna barvna/nadzorna zaporedja    |
| `rules.filterStderr`         | Pred ujemanjem/filtriranjem normalizira pogoste predpone stderr |
| `rules.replace`              | Uporabi urejene zamenjave z regularnimi izrazi                  |
| `rules.matchOutput`          | Vrne strnjen povzetek, ko se izhod ujema z znanim pogojem       |
| `rules.matchOutput[].unless` | Preskoči bližnjico, ko je prisoten vzorec napake/neuspeha       |
| `rules.dropPatterns`         | Odstrani moteče vrstice                                         |
| `rules.includePatterns`      | Daje prednost vrsticam, na podlagi katerih je mogoče ukrepati   |
| `rules.collapsePatterns`     | Strne ponavljajoče se ujemajoče vrstice                         |
| `rules.deduplicate`          | Izbirno za posamezen filter: strne zaporedne podvojene vrstice  |
| `rules.truncateLineAt`       | Varno krajšanje posamezne vrstice glede na Unicode              |
| `rules.onEmpty`              | Nadomestno sporočilo, če so vse vrstice izločene                |
| `tests[]`                    | Vdelani vzorci, ki jih uporablja preverjevalni prehod           |

Vgrajeni filtri naj bi vključevali vdelane vzorce `tests[]`. Vključujejo naj jih tudi filtri po meri,
zlasti kadar so v skupni rabi med projekti.

## Odstranjevanje podvojenih vrstic (dve plasti)

RTK združuje podvojene vrstice na dveh neodvisnih plasteh:

1. **`deduplicate` na ravni filtra (izbirno, privzeto `false`).** Filter lahko nastavi `rules.deduplicate: true`,
   da pred krajšanjem združi zaporedne podvojene vrstice _znotraj ujemajočega se izhoda tega filtra_.
   To se izvaja znotraj `lineFilter.ts`. Za podedovane filtre se samodejno omogoči, ko filter definira
   `collapsePatterns`. Shema: `deduplicate: z.boolean().default(false)` v
   `open-sse/services/compression/engines/rtk/filterSchema.ts`.
2. **`deduplicateThreshold` na ravni celotnega pogona (privzeto `3`).** Ko se izvedejo vsi filtri, pogon združi
   vsako zaporedje `>= deduplicateThreshold` enakih zaporednih vrstic v celotnem rezultatu
   (`deduplicateRepeatedLines`, uporabljeno v `engines/rtk/index.ts`). Pri normalizaciji je vrednost omejena
   na 2–100.

Prehod na ravni filtra se izvede prvi (znotraj filtra), prehod na ravni celotnega pogona pa zadnji (nad združenim
izhodom), zato se oba dopolnjujeta brez dvojnega štetja.

## Združevanje vrstic (`enableGrouping`)

Ko je `rtkConfig.enableGrouping` nastavljen na `true` (privzeto `false`), RTK nad rezultatom po odstranitvi
podvojitev izvede dodaten prehod `groupSimilarLines`, ki združi zaporedja _skoraj enakovrednih_ (ne pa bajtno
identičnih) zaporednih vrstic. `rtkConfig.groupingThreshold` (privzeto `3`) je najmanjša dolžina zaporedja, ki
sproži združevanje. To je strukturna ustreznica nastavitve `deduplicateThreshold`: odstranjevanje podvojitev
obravnava natančne ponovitve, združevanje pa »enako obliko z majhnimi razlikami«. Obe zastavici sta del zapisa
JSON `rtkConfig`, shranjenega v tabeli `key_value` (glejte razdelek Konfiguracija zgoraj), zato se nastavitev
ohrani tudi po ponovnih zagonih.

## Structural Renderers (opt-in)

Rezultat orodja je mogoče povzeti po obliki, namesto da bi ga izrezali filtri. To je privzeto izklopljeno in potrebuje vse: zastavico funkcije `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` (glejte [Zastavice funkcij](../reference/FEATURE_FLAGS.md) ), `rtkConfig.enableRenderers: true`, `rtkConfig.applyToToolResults: true` in zahtevo, katere pravilnik stiskanja dovoljuje RTK (zahteva `safe` nikoli ne zažene RTK, zato nikoli ne doseže te poti). Ko je kateri koli od njih izklopljen, je izhod bajtno enak podedovanemu cevovodu. Zastavica se prebere enkrat na zahtevo na vstopni točki stiskanja in potuje z zahtevo do ključa za pomnjenje in do delavca stiskanja; ni ga mogoče nastaviti iz `stepConfig`.

Prvi format je poenoten `git diff` (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`). Hrani vsako glavo datoteke, pomembne metapodatke (ustvarjene, izbrisane, preimenovane, kopirane in spremenjene datoteke), vsako glavo delčka in vsako spremenjeno vrstico, doda štetje `# +N -M` na datoteko, izračunano iz celotnega vnosa, in izpusti ID-je blob-ov in nespremenjen kontekst. Dispatch živi v `engines/rtk/renderers/structural.ts`:

- Zažene se na izvirnem izhodu pred kakršnim koli filtrom, odstranitvijo kopij ali obrezovanjem. Sprejet povzetek gre naravnost v računovodstvo žetonov in zadrževanje surovega izhoda.
- Format izvira iz koreliranega ukaza lupine (`git diff` / `git show`), če obstaja, drugače pa iz podpisa diff v prvi vrstici. Orodja brez lupine, besedilo pomočnika in bloki kode niso nikoli preusmerjeni sem, z eno izjemo: izvorno orodje `Grep` (glejte »Iskanje ujemanj« spodaj), izbrano po imenu orodja; v telesu odgovorov je samo primeren `local_shell_call_output`. Anthropic `tool_result` bloki z oznako `is_error: true` ali z `cache_control` se vrnejo nedotaknjeni, kot prej.
- Vrnjena je prepoznana razlika, ki je ni mogoče zvesto povzeti** nespremenjeno** : kombinirane (spojne) razlike, označevalci konfliktov, binarni odseki (`Binary files … differ`, `GIT binary patch`), kosi, katerih deklarirano število vrstic se ne ujema, izhod razlike med besedami (`--word-diff`, `--color-words` ali kos brez spremenjene vrstice), okrnjeni odseki ali končno besedilo. Enako velja, kadar povzetek preseže `maxLinesPerResult` / `maxCharsPerResult` (po skaliranju intenzivnosti `effectiveMaxLines`, ki nikoli ne pade pod eno vrstico, tako da je `maxLinesPerResult` `0` tukaj proračun v eni vrstici; na podedovani poti odreže kateri koli izhod, daljši od ene vrstice, vendar ohrani celotno glavo in rep) ali ni manjši v žetonih.
- Zgornja meja analize: vnos več kot 512 KiB, 8.192 vrstic ali 16 KiB (UTF-8 bajtov) v eni vrstici preskoči razčlenjevalnik in uporabi podedovani RTK; pravilo `rtk:structural:over-budget` je zabeleženo, da je mogoče izmeriti incidenco.
- Projekt ali globalni filter, ki se ujema z ukazom, katerim koli izrecno omogočenim filtrom ali ujemajoči se filter, ki je izrecno onemogočen, ohranja podedovano pot. Seznam dovoljenih `rtkConfig.renderers` se ujema z imenom formata (`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`, `aws`, ime izvajalca za izhod testa in spodnji formati seznamov).

### Seznami datotek

`engines/rtk/renderers/fileListing.ts` povzema sezname imenikov in datotek. Vsako ime in pot se ohrani; izpuščeni so samo stolpci, ki ne vsebujejo informacij o poti. Imena seznama dovoljenih v oklepajih.

| Vir (ime `rtkConfig.renderers` )                      | Prepoznal                                                                                                                                                              | Povzetek                                                                                                                                                                                                                                                                   |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ls -l` (`shell-ls`)                                  | povezan ukaz s kratko gručo možnosti, ki vsebuje `l`                                                                                                                   | vrstica `total`, nato `mode size name` na vnos (simbolične povezave ohranijo `name -> target`). Število povezav in datumi so opuščeni; identičen owner/group v vsaki vrstici postane ena vrstica `owner:group`, sicer ostane na vnos.                                      |
| `find` (`shell-find`)                                 | korelirani ukaz                                                                                                                                                        | Poti, razvrščene po imeniku kot `dir/ (N)` in imena z zamiki N, po vrstnem redu prvega pojava. Imenik z manj kot 3 vnosi ohrani svoje celotne poti.                                                                                                                        |
| `tree` (`shell-tree`)                                 | povezan ukaz ali (brez ukaza) korenska vrstica, konektor v 2. vrstici in noga, katere število se ujema                                                                 | Dva presledka na raven namesto risanih znakov (postavitve Unicode, ASCII in neprekinjeni presledek), `/` za imenikom, ki ima podrejene elemente, noga je ohranjena dobesedno.                                                                                              |
| Izvorni `Glob` in seznami imenikov (`native-listing`) | ime orodja `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` ali `dir` (katera koli črka) | Ena pot na vrstico, po želji za glavo `Found N files`, katere število se mora ujemati. Združeno kot za `find`, vendar se niz poti konča, ko se imenik spremeni, ker je vrstni red rezultata Glob pomemben. Ovojnice sporočila `tool_result` / orodje se nikoli ne dotakne. |

Seznam je vrnjen** nespremenjeno** ko katera koli vrstica ni klasificirana: diagnostika (`find: …: Permission denied`, `ls: cannot open …`), opomba o obrezovanju, iskalna ujemanja (`path:12:text`), napačno število `Found N` ali drevesne noge, mešane končnice CRLF/LF (samoten CR je lahko del imena) ali možnost, ki spremeni postavitev (`ls -i`/`-R`/`--full-time`, `find -exec` /`-printf`/`-print0`/`-ls`, `tree -f`/`-F`/`-s`/`-J`). seznami CRLF so prebrani in povzeti z LF. `ls` brez `-l`, cev v vse razen `head`/`tail`/`sort`/`uniq`/`cat` in rezultat `find` ali `ls` brez koreliranega ukaza ostanejo na podedovani poti. Brez shranjevanja v žetonih ali nad omejitvami vrstic RTK in znakov se ohrani tudi izvirnik.

### Iskalna ujemanja (`rg`, `grep`, `ag`, domači `Grep`)

`renderSearchMatches` (`renderers/searchMatches.ts`, format `shell-grep`) povzema rezultat iskanja vsebinskega načina, kjer je vsaka vrstica `path:line:text` (`rg -n`, `grep -rn`). Za posamezno datoteko v vrstnem redu prvega ogleda hrani pot, skupno število ujemanj, prvih pet ujemanj dobesedno (vključno s številko vrstice) in štetje `(+N omitted)` ; enovrstična glava `N matches in M files` odpre povzetek. Ukaz je prepoznan iz koreliranega klica ukazne lupine (`rg`, `grep`, `ag`) in izhod se mora prav tako odpreti kot seznam ujemanja, sicer se zažene podedovana pot. Za `rg` in `grep` mora ukaz zahtevati tudi številke vrstic (`-n`, `--line-number`, `--vimgrep`; zadnji od `-n` / `-N` / `--no-line-number` zmaga): brez njih je številska predpona vsebina datoteke, ne lokacija, zato se izhod vrne nespremenjen.

Izvorno orodje `Grep` je usmerjeno z imenom orodja (neobčutljivo na velike in male črke) skozi `NATIVE_TOOL_ROUTES` v `structural.ts`, ker RTK nikoli ne izvaja lupinskih filtrov na orodjih brez lupine. Izhod vsebinskega načina je povzet na enak način; neobvezna glava `Found N matches` in noga `[Showing results with pagination = …]` sta ohranjeni dobesedno, tako da ovojnica preživi. izhodi `files_with_matches`, count in "no matches" se ne odprejo kot seznam ujemanja in ostanejo na podedovani poti.

Upodabljalnik potrdi celoten seznam in zavrne prvo vrstico, ki ne ustreza: kontekstna vrstica (`path-12-text`) ali ločilo `--`, obvestilo `Binary file … matches`, napaka I/O kot je `rg: … No such file or directory`, prazna vrstica, neštevilsko polje vrstice ali pot z dvoumnim dvopičjem (pot pogona Windows ). Seznam, ki se začne veljaven in konča z neznano vrstico, se torej vrne v celoti, nikoli z delnim štetjem.

### Status Git (`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, oblika `git-status`) sprejema samo besedilno obliko v1: neobvezno vrstico `## branch`, nato vnose `XY path`. Ohranja dobesedno vrstico veje in razdeli vnose na `staged`, `unstaged`, `unmerged`, `untracked` in `ignored`, vsakega s svojo skupno vrednostjo. Datoteka, spremenjena na obeh oseh (`MM`), se prikaže pod obema s črko vsake osi; preimenuje in kopira obe strani (`R old.ts -> new.ts`). Uprizorjeni, neuprizorjeni in nezdruženi vnosi so navedeni v celoti; nesledene in prezrte datoteke so razvrščene po imeniku s skupno vsoto in njihovimi prvimi tremi imeni. Poti v narekovajih (imena s presledki ali posebni bajti) so navedene kot zapisane, nikoli ponovno združene.

Ukaz mora zahtevati ta format (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); človeku berljiv `git status` ostane na podedovani poti. izhod `-z` (ločeno NUL ), porcelan v2, barvne kode, neznane statusne črke, preimenovanje brez obeh strani, vrstica `##` za prvo ali katero koli stransko vrstico so vrnjeni v celoti: `-z` in v2 sta prepoznana samo iz ukaza, tako da nikoli ne dosežeta skrajšanega filtra.

### Izhod preskusnega programa (Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) povzema testno vožnjo, ki je dokazljivo uspela. Format je poimenovan s koreliranim ukazom (`vitest`, `jest`, `pytest`, tudi za `npx`, `pnpm exec`, `yarn`, `python -m` in `uv run`); paketni skript, kot je `npm test` usmerja le, ko izhod sam identificira izvajalca. Brez ukaza se nič ne ugiba. Imena seznama dovoljenih `rtkConfig.renderers` so `test-vitest`, `test-jest` in `test-pytest`, sprejeti povzetek pa je označen `rtk-render:test-summary`.

- **Ohranjeno:** tekačeve lastne skupne vrednosti (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` in zadnja vrstica `N passed, M skipped in Xs` ), za enovrstično opombo s številom izpuščenih vrstic napredka. Prenos vrstic na datoteko, na test in napredek s pikami je opuščen.
- **Klasifikacija je stroga.** Izhod se prebere z odstranjenimi kodami ANSI (povzetek jih ne vsebuje), vsaka neprazna vrstica pa mora biti tista, ki jo tekač natisne za mimogrede. Štetje tekmovalca se mora ujemati med seboj (deklarirane skupne vrednosti so enake izidom) in s črtami napredka (pike pytest in vrstice `PASSED` glede na končno število, vrstice Vitest in Jest na datoteko glede na število datotek in zbirk), prisoten pa mora biti tudi končni povzetek. `failed: 0` / `0 failed` je sprejet; morebitna neuspešna ali napaka nad ničlo ni. Zaščita pred okvarami `renderTestGreen` (`hasFailureSignal`) teče preko ohranjenih linij.
- **Vse ostalo se vrne v celoti** , ki ni predan podedovanim filtrom: napaka, razlika v posnetku ali sled sklada, blok konzole ali `stdout |`, opozorila pytest, tabele pokritosti, manjkajoči ali okrnjeni povzetek, podrobni naslovi Jest, izhod v načinu xdist ali v načinu opazovanja, kode za ponovno risanje terminala (premikanje kazalca, brisanje črte), mešani format tekača ali štetja, ki se ne ujemajo.
- Vnos prek zgornje meje analize še vedno uporablja podedovano RTK (testni ukaz nad zgornjo mejo beleži `rtk:structural:over-budget`).

**Ponavljajoči se dnevniki** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`, ime zapisa `docker-logs`). Oblika izhaja samo iz koreliranega ukaza. Upodabljalnik strne niz vrstic `>= 3`, ki so bajtno enake, zaporedne in rutinske (ravni `TRACE`, `DEBUG`, `INFO`, `NOTICE`, z neobvezno predpono za sestavljanje in časovnim žigom) v prvo vrstico plus `[N repetições omitidas]`, kjer je `N` število izpuščenih vrstic. Šteje zagone z istim pomočnikom, ki ga uporablja stari deduplikator (`identicalRunLength`), katerega rezultat je nespremenjen. Vse ostalo je kopirano dobesedno in po vrstnem redu: diagnostične ravni (`WARN`, `ERROR`, `FATAL`, ...), tudi če se ponavljajo, rutinske vrstice, ki omenjajo besedo napake iz besednjaka resnosti v skupni rabi ali nosijo rezultat (`started`, `finished`, `listening`, ...), nadaljevalne vrstice (okvirji sklada, obremenitve, prazne vrstice) in rutinski zapis, ki ima v lasti nadaljevalne vrstice. Dva izbruha, ločena s katero koli drugo črto, se štejeta ločeno. Vnos, ki že vsebuje vrstico v obliki oznake za izpust, je dvoumen in je vrnjen nespremenjen, tako kot vsako besedilo brez zagona za strnitev.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) stisne en zamaknjen dokument JSON. Preveri celotno besedilo z `JSON.parse` in nato odstrani le prazen prostor med žetoni (presledek, tabulator, CR, LF) z linearnim skeniranjem, ki upošteva nize, tako da izhod ni ponovna serializacija: vrstni red ključev, podvojeni ključi, številski leksemi (`9007199254740993`, `1.50`, `1E+400`) in ubežni nizi prihajajo bajt za bajtom, ko so vstopili, in presledki znotraj nizi se hranijo.

- Usmerjanje: korelirani ukaz mora biti `jq`, `cat <file>.json` ali `aws` brez zastavice `--output` ali `--output json` (vsak drug `--output` ostane na podedovani poti). Besedilo se mora začeti z `{` ali `[`. Klic brez ukaza ni nikoli preusmerjen na JSON. Seznam dovoljenih `rtkConfig.renderers` se ujema `json-output` za `jq`/`cat` in `aws` za `aws`, enaka imena, ki jih uporablja stari detektor.
- Vrne se že kompakten JSON ali dokument brez presledkov, ki bi jih bilo treba odstraniti** nespremenjeno** . Ni načina vzorčenja ali izpuščanja.
- Besedilo, ki ni točno en veljaven dokument (odrezano, končna vejica, več povezanih dokumentov, končne besede), se vrne nespremenjeno.
- Strnjen dokument, ki ne ustreza `maxCharsPerResult` se vrne nespremenjen, tako kot pri kateri koli drugi obliki.
- Vnos nad zgornjo mejo analize (512 KiB, 8192 vrstic, 16 KiB v eni vrstici) gre v stari RTK ne da bi bil priklican razčlenjevalnik (`rtk:structural:over-budget`).
- Ko je strukturna pot vklopljena, klic, usmerjen v JSON ne doseže več podedovanega upodabljalnika `structured-table` : matrika objektov JSON je stisnjena z vsako vrstico in stolpcem ali pa ostane nedotaknjena, namesto da bi bila izrezana v tabelo. Upodabljalnik tabel je nespremenjen in še vedno služi vsem drugim primerom (izključena zastavica, vnos prekomernega proračuna, drugačen ukaz).

## Odstranjevanje komentarjev iz kode (`stripCodeComments` / `preserveDocstrings`)

Ko je omogočen `rtkConfig.applyToCodeBlocks`, lahko RTK odstrani tudi komentarje iz ograjenih kodnih blokov:

- `stripCodeComments` (privzeto `false`) — izbirno. Ko je nastavljen na `true`, RTK odstrani komentarje iz
  ograjenih blokov JavaScript in TypeScript. V preteklosti se je zastavica prebrala, vendar nikoli uporabila,
  zato privzeta nastavitev ostaja »ohrani«, da bi se izognili tihi spremembi v produkciji.
- `preserveDocstrings` (privzeto `true`) — pri odstranjevanju komentarjev se ohranijo blokovni komentarji
  JSDoc/`/** … */` (vsebujejo dokumentacijo API-ja, ki je vredna več kot bajti, ki jih zaseda). Nastavite na
  `false`, da odstranite tudi te.

Odstranjevanje komentarjev je implementirano v `open-sse/services/compression/engines/rtk/codeStripper.ts`.
Uporablja **razčlenjevalnik TypeScript** (ne regularnega izraza), zato nizovnih, predložnih in regexnih
literalov nikoli ne zamenja za komentarje; če zazna JSX, pa postopek v celoti prekine (zato komentarji v
vsebnikih izrazov JSX niso nikoli poškodovani). Odstranjevanje komentarjev trenutno velja **samo za JavaScript
in TypeScript** — pri drugih jezikih iz nabora `CodeLanguage` odstranjevalnika (Python, Rust, Go, Ruby, Java)
se združujejo prazne vrstice in presledki, komentarji pa se ne odstranjujejo. Izvajanje nad očiščenim blokom
je v `rulesApplied` označeno z `rtk:code-strip`.

> **Opomba — GCF/tabularno kodiranje je ločen pogon.** RTK **ne** vsebuje tabularnega/stolpčnega kodirnika
> JSON »GCF« (Graph Compact Format). Ta kodirnik — ki je nadomestil starejši kodirnik `omni-tabular` — je v
> pogonu **headroom** (`open-sse/services/compression/engines/headroom/`, priloženi kodek pa je v
> `headroom/gcf/`). Ni povezan s cevovodom filtrov RTK, ki je dokumentiran tukaj.

## Konfiguracija

Globalne nastavitve so na voljo prek `/api/settings/compression`. Nastavitve, specifične za RTK, so prav tako
na voljo prek `/api/context/rtk/config`.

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

`enabledFilters` in `disabledFilters` uporabljata identifikatorje filtrov, na primer `test-vitest` ali `git-diff`.

Celotno strukturo `rtkConfig` določata `RtkConfig` / `DEFAULT_RTK_CONFIG` v
`open-sse/services/compression/types.ts`. Celoten objekt je shranjen kot ena sama vrednost JSON v
tabeli SQLite `key_value` pod `namespace = "compression"`, `key = "rtkConfig"`
(`src/lib/db/compression.ts`), ob branju pa ga normalizira `normalizeRtkConfig`. Tako se vsako spodnje
polje — vključno z `enableGrouping`, `groupingThreshold`, `stripCodeComments` in `preserveDocstrings` —
prenese skozi isto shrambo in ohrani po ponovnem zagonu.

| Ključ                  | Privzeto | Namen                                                                                    |
| ---------------------- | -------- | ---------------------------------------------------------------------------------------- |
| `deduplicateThreshold` | `3`      | Za celoten pogon: najmanjše število zaporednih enakih vrstic za strnitev (omejeno 2–100) |
| `enableGrouping`       | `false`  | Izbirno: strni nize skoraj enakovrednih zaporednih vrstic                                |
| `groupingThreshold`    | `3`      | Najmanjše število zaporednih podobnih vrstic, ki sproži združevanje                      |
| `stripCodeComments`    | `false`  | Izbirno: odstrani komentarje iz ograjenih blokov kode (zahteva `applyToCodeBlocks`)      |
| `preserveDocstrings`   | `true`   | Pri odstranjevanju komentarjev ohrani bloke JSDoc/`/** … */`                             |

## API

| Pot                                | Metoda | Namen                                            |
| ---------------------------------- | ------ | ------------------------------------------------ |
| `/api/context/rtk/config`          | GET    | Preberi konfiguracijo RTK                        |
| `/api/context/rtk/config`          | PUT    | Posodobi konfiguracijo RTK                       |
| `/api/context/rtk/filters`         | GET    | Prikaži katalog filtrov in diagnostiko nalaganja |
| `/api/context/rtk/import`          | POST   | Preveri ali namesti datoteke RTK TOML s shemo v1 |
| `/api/context/rtk/test`            | POST   | Predogled stiskanja RTK za eno besedilno vsebino |
| `/api/context/rtk/raw-output/[id]` | GET    | Preberi shranjen redigiran neobdelan izhod       |
| `/api/compression/preview`         | POST   | Predogled katerega koli načina stiskanja         |

Vsebina zahteve za preizkus RTK:

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Vsebina zahteve za predogled stiskanja:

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

Upravljavske poti zahtevajo upravljavsko preverjanje pristnosti nadzorne plošče ali ustrezno politiko ključa API.

Vsebina zahteve za preverjanje RTK TOML:

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

Za globalno namestitev preverjene datoteke uporabite `"action": "install"`. Dodajte `"overwrite": true` šele
po pregledu in potrditvi zamenjave obstoječe globalne datoteke.

## Obnovitev neobdelanega izhoda

RTK običajno vrne samo stisnjeno besedilo. Za odpravljanje napak lahko `rawOutputRetention` ohrani anonimiziran
neobdelani izhod:

| Vrednost   | Vedenje                                                    |
| ---------- | ---------------------------------------------------------- |
| `never`    | Ne ohrani neobdelanega izhoda                              |
| `failures` | Ohrani samo izhod, ki najverjetneje kaže na napako         |
| `always`   | Po anonimizaciji ohrani vsak stisnjen neobdelani izhod RTK |

Ohranjene datoteke se zapišejo v:

```txt
DATA_DIR/rtk/raw-output/
```

Skrivnosti se anonimizirajo pred trajnim shranjevanjem, vključno z običajnimi žetoni bearer, ključi API, žetoni Slack,
ključi za dostop AWS in vrednostmi v obliki prireditve `token=...`, `secret=...`, `password=...`. Analitika
shrani samo metapodatke o ID-ju kazalca, velikosti in zgoščeni vrednosti.

## Preverjevalna pregrada

Usmerjena preverjevalna pregrada izvaja vgrajene sprotne teste filtrov brez zaganjanja zunanjih ukazov prek lupine:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

Širša pregrada RTK je:

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Pred izdajo zaženite široko pregrado stiskanja:

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## Razširjanje RTK-ja

1. Dodajte ali posodobite datoteko JSON s filtri.
2. Vključite vsaj en primer `tests[]`, ki dokazuje pomembno vedenje.
3. Za nove družine ukazov dodajte testni primerek v `tests/unit/compression/fixtures/rtk/`.
4. Ob uvedbi novega razreda izhoda dodajte pokritost zaznavanja ukazov.
5. Zaženite preverjevalno in širšo pregrado RTK.
6. Če je filter lokalen za projekt, uveljavite `.rtk/filters.json` in osvežite `.rtk/trust.json` šele po pregledu.

---

## Stopnje intenzivnosti (v3.8.16 +)

RTK podpira** 3 stopnje intenzivnosti** ki menjavajo med** agresivnost stiskanja** in** varnost** . Raven je nastavljena prek `config.intensity` v konfiguraciji motorja.

### 3 ravni

| Raven                 | Proračun vrstice (`maxLinesPerResult` x) | Glava/rep ohranjena | Žetonsko varčevanje | Tveganje   | Najboljše za                      |
| --------------------- | ---------------------------------------- | ------------------- | ------------------- | ---------- | --------------------------------- |
| `minimal`             | x1,5 (180 vrstic pri privzetih 120)      | 24 / 24             | ~20-40%             | Zelo nizko | Produkcija s kritičnim kontekstom |
| `standard` (privzeto) | x1 (120 vrstic)                          | 24 / 24             | ~50-70%             | Nizka      | Dnevne seje kodiranja             |
| `aggressive`          | x0,5 (60 vrstic)                         | 16 / 16             | ~70-90%             | Srednje    | Dolge seje, največji prihranki    |

Intenzivnost le stopnjuje**line/char proračun** . To ni varnostno stikalo: vsaka stopnja filtra deluje na vseh ravneh, zato `minimal` še vedno izpusti vrstice, ki se ujemajo z `dropPatterns` filtra, in še vedno uporablja svoj `includePatterns`.

### Kje pride do okrnitve

Proračun je izračunan v `open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`), prilagojen na `maxLinesPerResult` / `maxCharsPerResult` na klicnem mestu (`index.ts:369-374`) in uveljavljen z `smartTruncate()` (`engines/rtk/smartTruncate.ts`):

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

Oba** glavo** in** rep** vsakega odseka so ohranjeni; srednja vsebina je opuščena, ko se začne prirezovanje. Vrstice resnosti in vrstice, ki se ujemajo `preserve.*Patterns` filtra, ostanejo zunaj teh rezin, oznaka `[rtk:truncated N lines]` pa se ponovno prešteje po prehodu char, tako da se številka v besedilu vedno ujema s tem, kar manjka.

Ko je `maxLinesPerResult` `1` ali več in je prilagojeni proračun premajhen za celotno glavo in rep, se končna zgornja meja oba skrči sorazmerno, dokler se ne prilegata, vključno z označevalno črto. Vrstice resnosti so še vedno na vrhu, zato je izhod pri mnogih od njih lahko daljši od proračuna. Ta korak vrstice vedno zapusti prvo in zadnjo vrstico, zato so njegov najmanjši rezultat tri vrstice; omejitev znakov se lahko še zmanjša. `0` ohrani celotno glavo in rep, lastni `headLines` / `tailLines` filtra pa se nikoli ne skrčijo.

### Kaj ostane v primerjavi s tem, kar se odreže

| Vsebina                                 | minimalno    | standard     | agresiven    |
| --------------------------------------- | ------------ | ------------ | ------------ |
| Napake / sledi sklada                   | ✅ ohranjena | ✅ ohranjena | ✅ ohranjena |
| Neuspehi testov                         | ✅ ohranjena | ✅ ohranjena | ✅ ohranjena |
| Gradbene napake                         | ✅ ohranjena | ✅ ohranjena | ✅ ohranjena |
| Preizkus uspešno (besedno)              | ✅ ohranjena | 🟡 propadel  | 🟡 propadel  |
| Rutinski izhod (informacijski dnevniki) | 🟡 propadel  | 🟡 propadel  | ❌ je padla  |
| Vrstice napredka                        | 🟡 propadel  | ❌ je padla  | ❌ je padla  |
| Pasica / ASCII art                      | 🟡 propadel  | ❌ je padla  | ❌ je padla  |

### Garancije linijskih stopenj

- **Vrstice rezultatov preživijo.** Izhodna statusna vrstica (`exit code 0` / `exit code 1`), statusni žeton z velikimi črkami, kot so tisti, ki jih skripti natisnejo pri uspešnem preverjanju, in lastni označevalci `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]` cevovoda so izvzeti iz `dropPatterns`, vedno jih hrani `includePatterns` in se nikoli ne strnejo (`severityVocabulary.ts:isOutcomeLine`, klicano iz `lineFilter.ts`). Podrobne vrstice za preizkus (vrstica za preizkus, ki se konča z `ok`, ali vrstica `PASS`, ki poimenuje testno datoteko) je še vedno mogoče spustiti: temu so namenjeni vključujoči seznami jest/cargo.
- **Filter lahko izbriše vrstice le, ko je njegov ukaz potrjen.** Izbira filtra se prav tako vrne k lastnemu `match.patterns` filtra in en zadetek vsebine je zaupanje `0.25`. Stopnje brisanja vrstic (`includePatterns` / `dropPatterns` / `collapsePatterns`) zato zahtevajo zaupanje detektorja `>= 0.5` ali lasten vzorec `commands` filtra, ki se ujema z zaznanim ukazom (`index.ts:258`, `filterLoader.ts:filterMatchesCommand`). Pri šibkejših dokazih filter še vedno prispeva svoje vzorce preserve/priority, samo ne more ničesar izbrisati.
- **Rezultati več datotek so izločeni za vsako datoteko.** Rezultat orodja, ki združuje več datotek (`--- path ---`, `=== path ===`, `<file path=...>`), je razdeljen na segmente in vsak obdrži svojo glavo ter del lastne vsebine, vsak s svojim lastnim številom padcev (`smartTruncate.ts:splitFileSegments`). Manj kot dve glavi pomenita, da ni razdelitve, zato se branje ene datoteke nikoli ne preoblikuje.
- **Branje brez lupine ni omejeno na en zadetek detektorja vsebine.** Za orodja v slogu `read`/`glob`/`grep` klasifikacija potrebuje dva usklajena vzorca vsebine, preden se uporabi generična omejitev line/char (`index.ts:isDocumentLikeRead`).

### Izbira prave intenzivnosti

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

### Konfiguracija intenzivnosti

**Za kombinacijo** (v kombinirani konfiguraciji):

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

**Programsko** :

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) je `CompressionEngine` in nima metode `updateConfig`. Namesto tega posodobite konfiguracijo motorja prek pomočnika registra:

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### Preverjanje učinka

Uporabite** Preveri vrata** (glejte spodaj), da potrdite, da je vaš filter varen pri izbrani intenzivnosti:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## Razvoj filtra po meri (v3.8.16 +)

Imenik `engines/rtk/filters/` vsebuje** 49 datotek z vgrajenim filtrom JSON +** . Dodate lahko svoje, da stisnete izhod iz orodij po meri, ki jih privzete vrednosti ne pokrivajo.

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

### Primer: Python Traceback Filter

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

### Nalaganje filtrov po meri

Postavite datoteko na prepoznano mesto:

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

Filtri se samodejno naložijo ob zagonu prek `loadRtkFilters()` v `open-sse/services/compression/engines/rtk/filterLoader.ts`. Nalagalnik odkrije filtre iz:

- Vgrajen katalog: `open-sse/services/compression/engines/rtk/filters/`
- Uporabniški imenik: `~/.omniroute/rtk/filters/`
- Imenik projektov: `<project>/.rtk/filters/`

Za programsko nalaganje filtrov:

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### Validacija

Filtri so ob nalaganju preverjeni glede na shemo Zod. Filter s slabo strukturo se ne bo uspel naložiti in bo zabeležil napako:

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

Za potrditev vseh nameščenih filtrov pokličite `runRtkFilterTests()`, ki je izvožen iz `open-sse/services/compression/engines/rtk/verify.ts`.

### Najboljše prakse

1. **Vedno vključite `tests[]`** — dokazujejo, da vaš filter deluje, in preprečujejo regresije
2. **Uporabite `matchOutput` za kratke stike** — če ena sama vrstica pripoveduje zgodbo, zamenjajte celoten blok
3. **Raje `keep` kot `strip`** — izrecna pravila "vedno ohrani" so varnejša od "vedno odstrani"
4. **Preizkusite vse 3 stopnje intenzivnosti** — `minimal` samo razširi proračun vrstice, tako da je filter, ki izbriše preveč, tam enako viden; `aggressive` bi moral še vedno ohranjati napake
5. **Uporabite polje `unless`** — varuje kratke stike z "ne sproži, če je prisoten X"

---

## Obnovitev surovega izhoda in vrata za preverjanje

Ko RTK agresivno stisne izhod, lahko** obnovi izvirno besedilo** za odpravljanje napak, revizijo ali ponovno predvajanje.

### Kako deluje obnovitev surovega izpisa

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

### Omogočanje shrambe neobdelanega izhoda

**Na zahtevo** (v kombinirani konfiguraciji):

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

**Privzeto** : `rawOutput.enabled: false` (prihrani prostor za shranjevanje).

### Stroški skladiščenja

| Na zahtevo                   | 1MB pokrovček | 10 MB kapa    |
| ---------------------------- | ------------- | ------------- |
| Povprečni stisnjeni izhod    | ~ 5KB         | ~ 5KB         |
| Neobdelani izhod je shranjen | ~ 50-500KB    | ~ 500KB-5MB   |
| S 1000 requests/day          | 50-500MB/day  | 500MB-5GB/day |

> **Priporočilo** : Omogoči samo neobdelane izpise za** seje za odpravljanje napak** oz** vzorčno revidiranje** , ni vedno vklopljen.

### Obnovitev izvirnika

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

`pointerId` se po stiskanju vrne v `CompressionStats.rtkRawOutputPointers[]`. Glej `open-sse/services/compression/engines/rtk/rawOutput.ts:102` za podpis funkcije.

### Vrata za preverjanje

The** Preverjanje filtra RTK** (`open-sse/services/compression/engines/rtk/verify.ts`) preveri vse filtre glede na njihov `tests[]` in zagotovi, da je vedenje pravilno na vseh 3 stopnjah intenzivnosti.

**Pokliči `runRtkFilterTests()`** za izvedbo preverjanja:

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

**Kaj potrjuje** :

1. Vsak filter naloži in opravi preverjanje sheme
2. Vsak vnos `tests[]` ustvari pričakovan rezultat
3. Intenzivnost `minimal` razširi proračun vrstice (x1,5), vendar še vedno uporablja vsako stopnjo filtra
4. `aggressive` intensity ohranja napake, neuspele preizkuse in sledi skladov
5. Stisnjen izhod ni nikoli večji od izvirnega vhoda

- Vir: `open-sse/services/compression/engines/rtk/` (moduli motorja plus `filters/`)

- **Pred združitvijo spremenite filter** — vedno zagotovi uspešnost testov
- **Po nadgradnji motorja RTK** shema — se je morda spremenila
- **Občasno v nadzoru** — ščiti pred zanašanjem v preskusnih napravah
- **Pri dodajanju nove družine tool/command** — dokazuje, da novi filter deluje

---

## Glej tudi

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — Celoten pregled cevovoda za stiskanje
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — Register motorjev in vgrajeni motorji
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — Motorji po meri, jezikovni paketi, zloženi cevovodi
- Vir: `open-sse/services/compression/engines/rtk/` (moduli motorja plus `filters/`)
