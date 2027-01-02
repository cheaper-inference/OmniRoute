# RTK Compression (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

RTK tihendus on OmniRoute'i käsuteadlik tihendusmootor terminali- ja tööriistaväljundi jaoks. See on
mõeldud kodeerimisagentide seanssidele, kus konteksti kasv tuleneb peamiselt testilogidest, järguväljundist,
paketihaldurite mürast, shell'i transkriptidest, Dockeri väljundist, giti väljundist ja pinujälgedest.

RTK-d saab käitada otse seadistusega `defaultMode: "rtk"` või virnastatud konveieri esimese etapina, tavaliselt:

```txt
rtk -> caveman
```

See järjestus tihendab esmalt mürarikka masinväljundi ning võimaldab seejärel Cavemanil ülejäänud proosat kokku võtta.

RTK lähteprojekt teatab käsuväljundi `60-90%` säästust. Selle README näidisseanss väheneb
`~118,000` standardselt tokenilt `~23,900` RTK tokenile, mis tähendab `79.7%` säästu (`~80%`). OmniRoute kasutab
seda lähteprojekti keskmist Cavemani sisendtihendusega virnastatud säästu arvutamiseks:

```txt
RTK keskmine:      80% säästetud
Cavemani sisend:   46% säästetud
Virnastatud:       1 - (1 - 0.80) * (1 - 0.46) = 89.2% säästetud
Vahemik:           1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## Mida see tihendab

Sisseehitatud kataloog sisaldab praegu 56 filtrit järgmistes kategooriates:

| Kategooria | Näited                                                        |
| ---------- | ------------------------------------------------------------- |
| `git`      | `git status`, `git branch`, `git diff`, `git log`             |
| `test`     | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, Cargo testid   |
| `build`    | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx |
| `package`  | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler |
| `shell`    | `ls`, `find`, `grep`, üldised shelli logid                    |
| `docker`   | `docker ps`, Dockeri logid                                    |
| `infra`    | Terraform, OpenTofu, `systemctl status`                       |
| `generic`  | JSON-väljund, pinujäljed, üldine väljundi varufilter          |

Detektor failis `open-sse/services/compression/engines/rtk/commandDetector.ts` klassifitseerib
väljundi enne filtri valimist. Filtrid võivad sobida ka käsumustri või väljundi regulaaravaldise
alusel, kui käsuklassist ei piisa.

## Filtrite lahendamine

RTK laadib filtrid järgmises järjekorras:

1. Projekti filtrid failidest `.rtk/filters.toml` ja `.rtk/filters.json`, ainult siis, kui need on usaldatud.
2. Globaalsed filtrid failidest `DATA_DIR/rtk/filters.toml` ja `DATA_DIR/rtk/filters.json`.
3. Sisseehitatud filtrid kataloogist `open-sse/services/compression/engines/rtk/filters/`.

Samas skoobis on RTK TOML-i skeemi v1 filtritel eelis OmniRoute'i JSON-filtrite ees. TOML-i
`match_command` avaldisi kontrollitakse enne käsutüübi järgi sobitamist, et imporditud käsuspetsiifiline
filter saaks selles skoobis üldisema filtri alistada. Projekti skoop on failivormingust olenemata endiselt
globaalse skoobi ees prioriteetne.

Projektifiltrid vajavad tahtlikult usalduskinnitust, sest regulaaravaldisefiltrid võivad muuta seda, kuidas
tööriistaväljundit agentidele kuvatakse. Projekti filtrifail aktsepteeritakse, kui üks järgmistest tingimustest on täidetud:

- `rtkConfig.trustProjectFilters` on `true`.
- `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1` on määratud.
- `.rtk/trust.json` sisaldab projekti filtrifailile vastavat SHA-256 räsi.

Usaldusfaili näide:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

Räsid on eraldi: `filtersSha256` usaldab faili `.rtk/filters.json`, samas kui `filtersTomlSha256`
usaldab faili `.rtk/filters.toml`. Kummagi faili muutmine tühistab ainult selle enda usalduskirje. Globaalsed failid
paigaldab administraator ja need kasutavad olemasolevat globaalsete filtrite usalduskäitumist.

Kohandatud filtrid võivad olla üks filtriobjekt või filtriobjektide massiiv. Sobimatud kohandatud filtrid
jäetakse vahele ja neist teatatakse lõpp-punkti `/api/context/rtk/filters` diagnostikas. Sobimatud sisseehitatud filtrid põhjustavad kohese tõrke.

## RTK TOML-i skeemi v1 ühilduvus

OmniRoute suudab RTK TOML-i skeemi v1 kasutavaid deklaratiivseid filtrifaile parsida, valideerida, testida ja installida.
Toetatud väljad on `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty` ja `[[tests.<filter>]]` tekstisisesed testid.
Tundmatute väljade, vigaste või ebaturvaliste regulaaravaldiste, samaaegsete eemaldamis-/säilitamisreeglite, üle
1 MiB suuruste failide ja tundmatutele filtritele viitamise korral lükatakse fail tagasi. Faili, mille tekstisisesed testid ebaõnnestuvad, saab
kontrollimiseks valideerida, kuid seda ei saa installida ega laadida. Kohandatud failide laadimistõrked jäävad
avatud tõrkerežiimi: vigane fail jäetakse vahele ja ülejäänud filtrid jätkavad töötamist.

OmniRoute saab tööriista väljundi pärast seda, kui klient on selle juba hõivanud, seega ei saa `filter_stderr = true`
protsessi väljundi hõivamist muuta. Väli aktsepteeritakse toiminguta sättena ja valideerimine tagastab hoiatuse.
Seda kirjeldatakse teadlikult kui **RTK TOML-i skeemi v1 ühilduvust**, mitte täielikku ühilduvust
RTK täitmisfaili, shellihaakide, Rusti käsuteostuste ega selle usaldushoidla struktuuriga.

Töölaua täiustatud RTK-vaade aktsepteerib kleebitud või üles laaditud TOML-i. Valideerimine on kirjutuskaitstud.
Installimisel kirjutatakse `DATA_DIR/rtk/filters.toml` atomaarse toiminguna piiravate õigustega ja värskendatakse
aktiivset filtrikataloogi ilma taaskäivituseta. Olemasoleva faili asendamine nõuab sõnaselget `overwrite`
kinnitust ja loob esmalt faili `DATA_DIR/rtk/filters.toml.bak`.

## Filtri DSL

Filtrid kasutavad JSON-skeemi, mida kirjeldatakse dokumendis [Tihendusreeglite vorming](./COMPRESSION_RULES_FORMAT.md).
Käituskeskkond rakendab järgmisi etappe selles järjekorras:

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> ridade eemaldamine/kaasamine
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

Olulised väljad:

| Väli                         | Otstarve                                                                   |
| ---------------------------- | -------------------------------------------------------------------------- |
| `rules.stripAnsi`            | Eemaldab enne sobitamist terminali värvi-/juhtjärjendid                    |
| `rules.filterStderr`         | Normaliseerib enne sobitamist/filtreerimist levinud stderr-prefiksid       |
| `rules.replace`              | Rakendab järjestatud regulaaravaldise asendusi                             |
| `rules.matchOutput`          | Tagastab kompaktse kokkuvõtte, kui väljund vastab teadaolevale tingimusele |
| `rules.matchOutput[].unless` | Jätab otsetee vahele, kui esineb vea-/nurjumismuster                       |
| `rules.dropPatterns`         | Eemaldab mürarikkad read                                                   |
| `rules.includePatterns`      | Eelistab tegevust võimaldavaid ridu                                        |
| `rules.collapsePatterns`     | Koondab korduvad sobivad read                                              |
| `rules.deduplicate`          | Filtripõhine valik: koondab järjestikused duplikaatread                    |
| `rules.truncateLineAt`       | Unicode'i-kindel reahaaval kärpimine                                       |
| `rules.onEmpty`              | Varuteade, kui kõik read filtreeritakse välja                              |
| `tests[]`                    | Kontrollväravas kasutatavad tekstisisesed näidised                         |

Sisseehitatud filtrid peaksid sisaldama tekstisiseseid `tests[]` näidiseid. Ka kohandatud filtrid peaksid neid
sisaldama, eriti kui neid jagatakse projektide vahel.

## Rea deduplikatsioon (kaks kihti)

RTK ahendab dubleeritud read kahel sõltumatul kihil:

1. **Filtripõhine `deduplicate` (lubatud, vaikimisi `false`).** Filter võib seada `rules.deduplicate: true` ahendama järjestikuseid dubleerivaid ridu _selle filtri sobitatud väljundis_ enne kärpimist. See töötab `lineFilter.ts` sees. Pärandfiltrite puhul lubatakse see automaatselt, kui filter määratleb `collapsePatterns`. Skeem: `deduplicate: z.boolean().default(false)` in `open-sse/services/compression/engines/rtk/filterSchema.ts`.
2. **Kogu mootorit hõlmav `deduplicateThreshold` (vaikimisi `3`).** Pärast kõigi filtrite töötamist ahendab mootor kõik `>= deduplicateThreshold` identsed järjestikused jooned kogu tulemuses (`deduplicateRepeatedLines`, rakendatud `engines/rtk/index.ts`). Väärtus on normaliseerimisel 2–100.

Filtripõhine läbipääs jookseb esimesena (filtri sees), kogu mootorit hõlmav läbipääs viimasena (üle ühendatud väljundi), nii et need kaks koostatakse ilma topeltloendamiseta.

## Ridade rühmitamine (`enableGrouping`)

Kui `rtkConfig.enableGrouping` on `true` (vaikimisi `false`), teeb RTK dubleerimise eemaldamise järgsele
tulemusele täiendava `groupSimilarLines` läbimise, mis koondab _peaaegu samaväärsete_ (mitte baiditasemel identsete)
järjestikuste ridade jadad. `rtkConfig.groupingThreshold` (vaikimisi `3`) on minimaalne jada pikkus, mille korral
rühmitamine käivitub. See on parameetri `deduplicateThreshold` struktuurne vaste: dubleerimise eemaldamine käsitleb
täpseid kordusi, rühmitamine aga „sama kujuga, väikeste erinevustega” ridu. Mõlemad lipud kuuluvad `rtkConfig` JSON-i,
mis talletatakse tabelis `key_value` (vt ülal jaotist Konfiguratsioon), mistõttu säilib seadistus ka pärast taaskäivitamist.

## Struktuursed renderdajad (lubatud)

Tööriista tulemuse saab filtrite lõikamise asemel vormingu järgi kokku võtta. See on vaikimisi välja lülitatud ja vajab kõike: funktsioonilippu `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` (vt [Funktsioonilipud](../reference/FEATURE_FLAGS.md) ), `rtkConfig.enableRenderers: true`, `rtkConfig.applyToToolResults: true` ja päringut, mille tihenduspoliitika lubab RTK ( `safe` taotlus ei käita kunagi RTK, seega ei jõua see kunagi sellele teele). Kui ükskõik milline neist on välja lülitatud, on väljund baitidena identne pärandkonveieriga. Lippu loetakse üks kord päringu kohta tihendamise sisestuspunktis ja see liigub koos päringuga mäluvõtmele ja tihendustöötajale; seda ei saa seada `stepConfig`.

Esimene formaat on ühtne `git diff` (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`). See säilitab iga faili päise, olulised metaandmed (loodud, kustutatud, ümbernimetatud, kopeeritud ja muudetud režiimiga failid), iga osa päise ja iga muudetud rea, lisab kogu sisendi põhjal arvutatud `# +N -M` arvu faili kohta ning jätab ära blobi ID-d ja muutmata konteksti. Ärasaatmine elab `engines/rtk/renderers/structural.ts`:

- See töötab algses väljundis, enne mis tahes filtrit, dedup-i või kärpimist. Aktsepteeritud kokkuvõte läheb otse märgiarvestuse ja töötlemata väljundi säilitamise juurde.
- Vorming pärineb korreleeritud shellikäsklusest (`git diff` / `git show`), kui see on olemas, muul juhul diff-signatuurist esimesel real. Shelliväliseid tööriistu, abiteksti ja koodiplokke ei suunata siin kunagi, välja arvatud üks erand: native `Grep` tööriist (vt allpool "Otsi vasteid", mis on valitud tööriista nime järgi); Vastuste kehas on ainult sobiv `local_shell_call_output`. Anthropic `tool_result` plokid, millel on tähis `is_error: true` või mis kannavad `cache_control` tagastatakse puutumatuna, nagu varemgi.
- Tagatakse tuvastatud erinevus, mida ei saa tõepäraselt kokku võtta** muutmata** : kombineeritud (ühendatud) erinevused, konfliktimärgid, kahendlõigud (`Binary files … differ`, `GIT binary patch`), osad, mille deklareeritud ridade arv ei ühti, sõnaerinevuste väljund (`--word-diff`, `--color-words` või muudetud reaga känts), kärbitud lõigud või lõputekst. Sama kehtib ka siis, kui kokkuvõte ületab `maxLinesPerResult` / `maxCharsPerResult` (pärast `effectiveMaxLines` intensiivsuse skaleerimist, mis ei jää kunagi alla ühe rea, nii et `0` `maxLinesPerResult` on siin üherealine eelarve; pärandteel kärbib see mis tahes väljundit ühest reast pikemaks, kuid jätab kogu pea ja saba) või ei ole žetoonides väiksem.
- Analüüsi ülempiir: sisestus üle 512 KiB, 8192 rea või 16 KiB (UTF-8 baiti) ühel real jätab parseri vahele ja kasutab pärandvara RTK; reegel `rtk:structural:over-budget` registreeritakse, et esinemissagedust saaks mõõta.
- Projekt või globaalne filter, mis vastab käsule, mis tahes selgesõnaliselt lubatud filter või sobitatud filter on selgesõnaliselt keelatud, säilitab pärandtee. Lubatud `rtkConfig.renderers` loend on sobitatud vormingu nimega (`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`, `aws`, testväljundi käivitaja nimi ja allolevad loendivormingud).

### Failide loendid

`engines/rtk/renderers/fileListing.ts` võtab kokku kataloogide ja failide loendid. Iga nime ja teed peetakse; välja jäetakse ainult veerud, mis ei kanna teeteavet. Lubatud nimed sulgudes.

| Allikas (`rtkConfig.renderers` nimi)                   | Tunnustatud poolt                                                                                                                                                    | Kokkuvõte                                                                                                                                                                                                                                                                     |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ls -l` (`shell-ls`)                                   | korreleeritud käsk lühikese suvandite klastriga, mis sisaldab `l`                                                                                                    | `total` rida, seejärel `mode size name` iga kirje kohta (sümbolid säilitavad `name -> target`). Linkide arv ja kuupäevad langevad; identne owner/group igal real muutub üheks `owner:group`-reaks, vastasel juhul jääb see iga kirje kohta.                                   |
| `find` (`shell-find`)                                  | korreleeritud käsk                                                                                                                                                   | Teed, mis on grupeeritud kataloogi alusel `dir/ (N)` pluss N taandega nime, esmakordse ilmumise järjekorras. Vähem kui 3 kirjega kataloog säilitab oma täielikud teed.                                                                                                        |
| `tree` (`shell-tree`)                                  | korreleeritud käsk või (käsku pole) juurrida, 2. real olev konnektor ja jalus, mille arvud ühtivad                                                                   | Kaks tühikut taseme kohta märkide joonistamise asemel (Unicode, ASCII ja tühikuteta paigutus), `/` pärast kataloogi, millel on lapsed, jalus säilib sõna-sõnalt.                                                                                                              |
| Algne `Glob` ja kataloogide loendid (`native-listing`) | tööriista nimi `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` või `dir` (igal juhul) | Üks tee rea kohta, soovi korral `Found N files` päise taga, mille arv peab ühtima. Rühmitatud nagu `find` puhul, kuid radade jooks lõpeb kataloogi muutumisel, kuna Glob-i tulemuse järjekord on tähendusrikas. `tool_result` / tööriista teate ümbrikut ei puudutata kunagi. |

Nimekiri tagastatakse** muutmata** kui mõni rida pole klassifitseeritud: diagnostika (`find: …: Permission denied`, `ls: cannot open …`), kärpimismärkus, otsinguvastused (`path:12:text`), vale `Found N` või puu jaluse arv, segatud CRLF/LF lõpud (üksik CR võib olla osa nimest) või paigutust muutev valik (`ls -i`/`-R`,`--full-time` `find -exec` /`-printf`/`-print0` `-ls`, `tree -f`/`-F`/`-s`/`-J`). CRLF-loendeid loetakse ja tehakse kokkuvõte LF. `ls` ilma `-l`, toru millessegi muusse kui `head`/`tail`/`sort`/`uniq`/`cat` ja `find` või `ls` tulemus ilma korrelatsioonikäskudeta jääb pärandteele. Ilma žetoonide säästmiseta või RTK rea ja tähemärgipiiranguteta jäetakse alles ka originaal.

### Otsi vasteid (`rg`, `grep`, `ag`, native `Grep`)

`renderSearchMatches` (`renderers/searchMatches.ts`, vorming `shell-grep`) võtab kokku sisurežiimi otsinguväljundi, kus iga rida on `path:line:text` (`rg -n`, `grep -rn`). Faili kohta, esmanägemise järjekorras, säilitab see tee, vastete koguarvu, esimesed viis vastet sõna-sõnalt (kaasa arvatud rea number) ja `(+N omitted)` arvu; üherealine `N matches in M files` päis avab kokkuvõtte. Käsk tuvastatakse korrelatsiooniga shellist (`rg`, `grep`, `ag`) ja väljund peab samuti avanema nagu vasteloend, vastasel juhul jookseb pärandtee. `rg` ja `grep` puhul peab käsk küsima ka reanumbreid (`-n`, `--line-number`, `--vimgrep`; `-n` / `-N` / `--no-line-number` võidab viimane): ilma nendeta on numbriline eesliide faili sisu, mitte asukoht, nii et väljund tuleb tagasi muutumatuna.

Algne `Grep` tööriist suunatakse selle tööriista nime järgi (tõstutundlik) läbi `NATIVE_TOOL_ROUTES` `structural.ts`, kuna RTK ei käivita kunagi kestafiltreid mitte-shell-tööriistadel. Sisurežiimi väljund võetakse kokku samal viisil; valikulist `Found N matches` päist ja `[Showing results with pagination = …]`-jalust säilitatakse sõna-sõnalt, nii et ümbrik jääb alles. `files_with_matches`, count ja "ei vasteid" väljundid ei avane nagu vastete loend ja jäävad pärandteele.

Renderdaja kinnitab kogu loendi ja keeldub esimesel real, mis ei sobi: kontekstirida (`path-12-text`) või `--` eraldaja, `Binary file … matches`-teade, I/O viga, näiteks `rg: … No such file or directory`, tühi rida, mittenumbriline reaväli või mitmetähendusliku kooloniga tee ( Windows-draivi tee). Kirje, mis algab kehtiva ja lõpeb tundmatu reaga, tagastatakse seetõttu täielikult, mitte kunagi osalise loendusega.

### Giti olek (`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, vorming `git-status`) aktsepteerib ainult tekstilist v1 kujundit: valikuline `## branch` rida, seejärel `XY path` kirjed. See hoiab harujoont sõna-sõnalt ja jagab kirjed `staged`, `unstaged`, `unmerged`, `untracked` ja `ignored`, millest igaühel on oma kogusumma. Mõlemal teljel muudetud fail (`MM`) kuvatakse mõlema all koos kummagi telje tähega; ümbernimetamine ja kopeerimine säilitab mõlemad pooled (`R old.ts -> new.ts`). Lavastatud, lavastatud ja ühendamata kirjed on loetletud täielikult; jälgimata ja ignoreeritud failid on rühmitatud kataloogide kaupa koos kogusumma ja nende kolme esimese nimega. Tsiteeritud teed (nimed koos tühikute või spetsiaalsete baitidega) loetletakse kirjutatud kujul, mitte kunagi ümber rühmitamata.

Käsk peab seda vormingut küsima (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); inimloetav `git status` jääb päranditeele. `-z` väljund (NUL eraldatud), portselanist v2, värvikoodid, tundmatud olekutähed, ümbernimetamine ilma mõlema küljeta, `##` rida pärast esimest või mõni hulkuv rida tagastatakse täielikult: `-z` ja v2 tuvastatakse ainult käsu põhjal, nii et need ei jõua kunagi kärbifiltrini.

### Testi jooksja väljund (Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) võtab kokku testi, mis tõestatavalt läbis. Vormingule annab nime korrelatsioonikäsk (`vitest`, `jest`, `pytest`, ka `npx`, `pnpm exec`, `yarn`, `python -m` ja `uv run` taga); paketi skript, näiteks `npm test` suunab ainult siis, kui väljund ise tuvastab jooksja. Ilma käsuta pole midagi arvata. `rtkConfig.renderers` lubatud loendi nimed on `test-vitest`, `test-jest` ja `test-pytest` ning aktsepteeritud kokkuvõte on märgistatud `rtk-render:test-summary`.

- **Säilitatud:** jooksja enda kogusummad (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` ja viimane `N passed, M skipped in Xs` rida), üherealise edenemisnoodi taga koos väljajäetud ridade arvuga. Faili-, testi- ja edenemispunktide read jäetakse välja.
- **Klassifikatsioon on range.** Väljundit loetakse ANSI-koodide eemaldamisega (kokkuvõte ei sisalda ühtegi) ja iga mittetühi rida peab olema üks, mille jooksja prindib mööduva jooksu jaoks. Jooksjate arvud peavad kokku leppima üksteisega (deklareeritud kogusummad võrduvad tulemustega) ja edenemisjoontega (pytesti punktid ja `PASSED` read lõpparvestuses, Vitest ja Jest failipõhised read faili ja komplekti loenduste suhtes) ning lõplik kokkuvõte peab olema olemas. `failed: 0` / `0 failed` on aktsepteeritud; nurjunud või nullist kõrgemad vigade arv ei ole. `renderTestGreen` (`hasFailureSignal`) rikkekaitsed jooksevad üle säilitatavate joonte.
- **Kõik muu tagastatakse tervena** , mida pole pärandfiltritele üle antud: tõrge, hetktõmmise erinevuse või virna jälg, konsool või `stdout |` plokk, pytesti hoiatused, katvuse tabelid, puuduv või kärbitud kokkuvõte, paljusõnalised Jest-pealkirjad, xdist või jälgimisrežiimi väljund, terminali ümberjoonistamise koodid (kursori liikumine, segatud loenduse vorming, rida, mis ei lisa ega liida).
- Ülaltoodud analüüsi ülemmäära ületav sisend kasutab endiselt pärandkäsku RTK (ülemmäära testkäsk salvestab `rtk:structural:over-budget`).

**Korduvad logid** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`, vormingu nimi `docker-logs`). Vorming pärineb ainult korrelatsioonikäsust. Renderdaja ahendab baitidentsete, järjestikuste ja rutiinsete `>= 3` ridade (tasemed `TRACE`, `DEBUG`, `INFO`, `NOTICE` koos valikulise koostamisprefiksi ja ajatempliga) esimesele reale pluss `[N repetições omitidas]`, kus `N` on langenud ridade arv. See loendab käike sama abistajaga, mida kasutab päranddedublikaator (`identicalRunLength`), mille väljund on muutumatu. Kõik muu kopeeritakse sõna-sõnalt ja järjekorras: diagnostilised tasemed (`WARN`, `ERROR`, `FATAL`, ...) isegi kordumisel rutiinsed read, mis mainivad jagatud raskusastme sõnavarast ebaõnnestunud sõna või kannavad tulemust (`started`, `finished`, `listening`, ...), jätkuread, kirjete pinu ja tühjad kirjed (paljukoormused) jätkujooned. Kahte muu joonega eraldatud katkestust arvestatakse eraldi. Sisend, mis juba sisaldab väljajätmise markeri kujuga rida, on mitmetähenduslik ja tagastatakse muutmata kujul, nagu ka iga tekst, mille ahendamist ei toimu.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) tihendab ühe taandega JSON dokumendi. See kinnitab kogu teksti käsuga `JSON.parse` ja seejärel eemaldab lineaarse stringiteadliku kontrolliga ainult märkide vahel oleva tühimiku (tühik, tabeldusmärk, CR, LF), nii et väljund ei ole uuesti serialiseerimine: võtmete järjestus, dubleerivad võtmed, numbrilekseemid (`9007199254740993`, `1.50`, need tulid sisse ja string- escape-by- `1E+400`) ja stringide sees jäetakse tühik.

- Marsruutimine: korrelatsioonikäsk peab olema `jq`, `cat <file>.json` või `aws` ilma `--output` lipu või `--output json` (muud `--output` jäävad pärandteele). Tekst peab algama tähega `{` või `[`. Kõne ilma käsuta ei suunata kunagi JSON-sse. Lubatud `rtkConfig.renderers` loend vastab `json-output` jaoks `jq`/`cat` ja `aws` jaoks `aws`, samu nimesid kasutab päranddetektor.
- Tagatakse juba kompaktne JSON ehk dokument, mille eemaldamiseks pole tühikuid** muutmata** . Puudub diskreetimis- ega väljajätmisrežiim.
- Tekst, mis ei ole täpselt üks kehtiv dokument (kärbitud, lõpukoma, mitu ühendatud dokumenti, lõpusõnad), tagastatakse muutmata kujul.
- Tihendatud dokument, mis ei mahu `maxCharsPerResult` tagastatakse muutmata kujul, nagu iga muu vormingu puhul.
- Sisend üle analüüsi ülemmäära (512 KiB, 8192 rida, 16 KiB ühel real) läheb pärandvarasse RTK ilma et parserit kutsutaks (`rtk:structural:over-budget`).
- Kui struktuuritee on sisse lülitatud, ei jõua JSON suunatud kõne enam pärand `structured-table` renderdajani: JSON objektide massiiv tihendatakse iga rea ja veeruga või jäetakse puutumata, selle asemel et tabelisse lõigata. Tabeli renderdaja on muutumatu ja teenindab endiselt kõiki teisi juhtumeid (lipp maha, eelarve ületamine, erinev käsk).

## Koodikommentaaride eemaldamine (`stripCodeComments` / `preserveDocstrings`)

Kui `rtkConfig.applyToCodeBlocks` on lubatud, saab RTK eemaldada kommentaare ka piiritletud koodiplokkidest:

- `stripCodeComments` (vaikimisi `false`) — valikuline. Kui väärtus on `true`, eemaldab RTK kommentaarid JavaScripti
  ja TypeScripti piiritletud plokkidest. Ajalooliselt loeti seda lippu, kuid seda ei rakendatud kunagi, mistõttu jääb
  vaikeväärtuseks „säilita”, et vältida vaikivat muudatust toodangukeskkonnas.
- `preserveDocstrings` (vaikimisi `true`) — kommentaaride eemaldamisel säilitatakse JSDoc-/`/** … */`-plokikommentaarid
  (need sisaldavad API dokumentatsiooni, mille väärtus ületab nende baitide kulu). Ka nende eemaldamiseks määrake
  väärtuseks `false`.

Kommentaaride eemaldamine on teostatud failis `open-sse/services/compression/engines/rtk/codeStripper.ts`. See kasutab
**TypeScripti parserit** (mitte regulaaravaldist), mistõttu ei peeta stringi-, malli- ega regulaaravaldise literaale
kunagi ekslikult kommentaarideks, ning JSX-i tuvastamisel katkestatakse toiming täielikult (nii ei rikuta kunagi JSX-i
avaldisekonteinerite kommentaare). Praegu rakendatakse kommentaaride eemaldamist **ainult JavaScriptile ja TypeScriptile** —
teiste eemaldaja `CodeLanguage` komplekti kuuluvate keelte (Python, Rust, Go, Ruby, Java) puhul eemaldatakse tühje ridu ja
koondatakse tühimärke, kuid kommentaare ei eemaldata. Töödeldud ploki käituskord märgistatakse väljal `rulesApplied`
väärtusega `rtk:code-strip`.

> **Märkus — GCF / tabelkodeering on eraldi mootor.** RTK **ei** sisalda „GCF-i”
> (Graph Compact Format) tabelipõhist/veerupõhist JSON-kodeerijat. See kodeerija — mis asendas vanema
> `omni-tabular` kodeerija — asub **headroom** mootoris
> (`open-sse/services/compression/engines/headroom/`, kaasatud koodek asub kataloogis
> `headroom/gcf/`). See ei ole seotud siin dokumenteeritud RTK filtrikonveieriga.

## Konfiguratsioon

Globaalsed sätted on saadaval `/api/settings/compression` kaudu. RTK-spetsiifilised sätted on samuti
saadaval `/api/context/rtk/config` kaudu.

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

`enabledFilters` ja `disabledFilters` kasutavad filtri ID-sid, näiteks `test-vitest` või `git-diff`.

Täielik `rtkConfig`-i struktuur on määratletud `RtkConfig` / `DEFAULT_RTK_CONFIG` kaudu failis
`open-sse/services/compression/types.ts`. Kogu objekt talletatakse ühe JSON-väärtusena
SQLite'i tabelis `key_value` atribuutidega `namespace = "compression"`, `key = "rtkConfig"`
(`src/lib/db/compression.ts`) ning normaliseeritakse lugemisel funktsiooniga `normalizeRtkConfig`. Seega
läbib iga alltoodud väli — sealhulgas `enableGrouping`, `groupingThreshold`, `stripCodeComments` ja `preserveDocstrings` —
sama talletusprotsessi ning säilib taaskäivitamisel.

| Võti                   | Vaikeväärtus | Otstarve                                                                                   |
| ---------------------- | ------------ | ------------------------------------------------------------------------------------------ |
| `deduplicateThreshold` | `3`          | Kogu mootori jaoks: ahendatavate järjestikuste identsete ridade miinimum (vahemikus 2–100) |
| `enableGrouping`       | `false`      | Valikuline: ahendab peaaegu samaväärsete järjestikuste ridade jadad                        |
| `groupingThreshold`    | `3`          | Rühmitamise käivitava järjestikuste sarnaste ridade jada miinimumpikkus                    |
| `stripCodeComments`    | `false`      | Valikuline: eemaldab piirdega koodiplokkidest kommentaarid (vajab `applyToCodeBlocks`-i)   |
| `preserveDocstrings`   | `true`       | Kommentaaride eemaldamisel säilitab JSDoc/`/** … */` plokid                                |

## API

| Marsruut                           | Meetod | Otstarve                                                  |
| ---------------------------------- | ------ | --------------------------------------------------------- |
| `/api/context/rtk/config`          | GET    | RTK konfiguratsiooni lugemine                             |
| `/api/context/rtk/config`          | PUT    | RTK konfiguratsiooni uuendamine                           |
| `/api/context/rtk/filters`         | GET    | Filtrikataloogi ja laadimisdiagnostika loetlemine         |
| `/api/context/rtk/import`          | POST   | RTK TOML skeemi v1 failide valideerimine või paigaldamine |
| `/api/context/rtk/test`            | POST   | RTK tihendamise eelvaade ühe tekstilaadungi jaoks         |
| `/api/context/rtk/raw-output/[id]` | GET    | Säilitatud redigeeritud toorväljundi lugemine             |
| `/api/compression/preview`         | POST   | Mis tahes tihendusrežiimi eelvaade                        |

RTK testlaadung:

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Tihendamise eelvaate laadung:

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

Haldusmarsruudid nõuavad juhtpaneeli haldusautentimist või vastavat API-võtme poliitikat.

RTK TOML-i valideerimislaadung:

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

Valideeritud faili globaalseks paigaldamiseks kasutage `"action": "install"`. Lisage `"overwrite": true` alles
pärast olemasoleva globaalse faili asendamise ülevaatamist ja kinnitamist.

## Töötlemata väljundi taastamine

RTK tagastab tavaliselt ainult tihendatud teksti. Silumiseks saab `rawOutputRetention` säilitada tundlikest andmetest puhastatud töötlemata väljundi:

| Väärtus    | Käitumine                                                             |
| ---------- | --------------------------------------------------------------------- |
| `never`    | Töötlemata väljundit ei säilitata                                     |
| `failures` | Säilitatakse ainult tõenäoliste tõrgete väljund                       |
| `always`   | Pärast puhastamist säilitatakse iga RTK tihendatud töötlemata väljund |

Säilitatud failid kirjutatakse järgmisse asukohta:

```txt
DATA_DIR/rtk/raw-output/
```

Enne salvestamist eemaldatakse saladused, sealhulgas levinud kandjaload, API-võtmed, Slacki load, AWS-i juurdepääsuvõtmed ning omistamisstiilis väärtused `token=...`, `secret=...` ja `password=...`. Analüütika talletab ainult viida ID, suuruse ja räsi metaandmed.

## Kontrollvärav

Sihitud kontrollvärav käivitab sisseehitatud reasiseste filtrite testid väliseid käske käivitamata:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

Laiem RTK kontrollvärav on:

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Käivitage enne väljalaset lai tihendamise kontrollvärav:

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## RTK laiendamine

1. Lisage või värskendage filtri JSON-faili.
2. Lisage vähemalt üks `tests[]` näidis, mis tõendab olulist käitumist.
3. Lisage uute käsuperekondade jaoks fikstuur kataloogi `tests/unit/compression/fixtures/rtk/`.
4. Uue väljundiklassi lisamisel lisage käsu tuvastamise testkate.
5. Käivitage kontrollvärav ja laiem RTK kontrollvärav.
6. Kui filter on projektikohalik, lisage `.rtk/filters.json` versioonihaldusse ja värskendage `.rtk/trust.json` alles pärast ülevaatust.

---

## Intensiivsuse tasemed (v3.8.16 +)

RTK toetab** 3 intensiivsuse taset** et kompromiss vahel** kompressiooni agressiivsus** ja** ohutus** . Tase määratakse mootori konfiguratsioonis `config.intensity` kaudu.

### 3 taset

| Tase                   | Rea eelarve (`maxLinesPerResult` x) | Pea/saba hoitud | Token kokkuhoid | Risk       | Parim jaoks                          |
| ---------------------- | ----------------------------------- | --------------- | --------------- | ---------- | ------------------------------------ |
| `minimal`              | x1.5 (180 rida vaikimisi 120)       | 24 / 24         | ~20-40%         | Väga madal | Kriitilise kontekstiga tootmine      |
| `standard` (vaikimisi) | x1 (120 rida)                       | 24 / 24         | ~50-70%         | Madal      | Igapäevased kodeerimisseansid        |
| `aggressive`           | x0,5 (60 rida)                      | 16 / 16         | ~70-90%         | Keskmine   | Pikad seansid, maksimaalne kokkuhoid |

Intensiivsus ainult skaleerib**line/char eelarve** . See ei ole ohutuslüliti: iga filtri aste töötab igal tasemel, nii et `minimal` langetab endiselt filtri `dropPatterns` vastega read ja rakendab endiselt oma `includePatterns`.

### Kus toimub kärpimine

Eelarve arvutatakse `open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`), skaleeritakse `maxLinesPerResult` / `maxCharsPerResult` kõnekohas (`index.ts:369-374`) ja jõustatakse `smartTruncate()` (`engines/rtk/smartTruncate.ts`):

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

Mõlemad** pea** ja** saba** iga osa on säilinud; keskmine sisu jäetakse välja, kui kärbitakse. Raskusjooned ja filtri `preserve.*Patterns` vastavad jooned jäävad nendest lõikudest väljapoole ning `[rtk:truncated N lines]` marker loetakse uuesti pärast tähemärgi läbimist, nii et tekstis olev arv vastab alati puuduvale.

Kui `maxLinesPerResult` on `1` või rohkem ja skaleeritud eelarve on täispea ja saba jaoks liiga väike, kahaneb lõplik kork mõlema proportsionaalselt, kuni need sobivad, kaasa arvatud marker. Raskusjooned on endiselt peal, nii et paljude nende väljund võib olla eelarvest pikem. See reasamm jätab alati esimese ja viimase rea, nii et selle väikseim tulemus on kolm rida; tähemärgipiirangut saab siiski veelgi vähendada. `0` hoiab täis pea ja saba ning filtri enda `headLines` / `tailLines` ei vähene kunagi.

### Mis jääb vs. Mis läheb ära

| Sisu                          | minimaalne      | standard        | agressiivne     |
| ----------------------------- | --------------- | --------------- | --------------- |
| Vead / virna jäljed           | ✅ säilinud     | ✅ säilinud     | ✅ säilinud     |
| Testi ebaõnnestumised         | ✅ säilinud     | ✅ säilinud     | ✅ säilinud     |
| Ehitusvead                    | ✅ säilinud     | ✅ säilinud     | ✅ säilinud     |
| Test läbib (sõnasõnaline)     | ✅ säilinud     | 🟡 kukkus kokku | 🟡 kukkus kokku |
| Rutiinne väljund (teabelogid) | 🟡 kukkus kokku | 🟡 kukkus kokku | ❌ langes       |
| Edenemisribad                 | 🟡 kukkus kokku | ❌ langes       | ❌ langes       |
| Bänner / ASCII kunst          | 🟡 kukkus kokku | ❌ langes       | ❌ langes       |

### Liini etappide garantiid

- **Tulemusjooned jäävad ellu.** Väljumisolekurida (`exit code 0` / `exit code 1`), suurtähtedega olekumärk (nt need, mille skriptid prindivad läbimise kontrollimisel) ja konveieri enda `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]` markerid on vabastatud `dropPatterns`, neid säilitab alati `includePatterns` ja neid ei ahendata kunagi `severityVocabulary.ts:isOutcomeLine`( `lineFilter.ts`). Täpsemad testipõhised read (testipõhine rida, mis lõpeb numbriga `ok`, või `PASS` rida, mis nimetab testfaili) on endiselt kukutatavad: selleks on jest/cargo kaasamise loendid.
- **Filter saab ridu kustutada ainult siis, kui selle käsk on kinnitatud.** Filtri valik langeb samuti tagasi filtri enda `match.patterns` ja üks sisu tabamus on usaldusväärsuse `0.25`. Rea kustutamise etapid (`includePatterns` / `dropPatterns` / `collapsePatterns`) nõuavad seetõttu detektori usaldusväärsust `>= 0.5` või filtri enda `commands` mustrit, mis vastab tuvastatud käsule (`index.ts:258`, `filterLoader.ts:filterMatchesCommand`). Nõrgemate tõendite korral lisab filter endiselt oma preserve/priority mustreid, see lihtsalt ei saa midagi kustutada.
- **Mitme faili tulemused kõrvaldatakse faili kohta.** Tööriista tulemus, mis ühendab mitu faili (`--- path ---`, `=== path ===`, `<file path=...>`), jagatakse segmentideks ja igaüks säilitab oma päise ja osa oma sisust, millest igaühel on oma languste arv (`smartTruncate.ts:splitFileSegments`). Vähem kui kaks päist tähendab poolitamist, nii et ühe faili lugemist ei kujundata kunagi ümber.
- **Mitte-shelli lugemist ei piirata ühe sisudetektori tabamuse korral.** Stiili `read`/`glob`/`grep` tööriistade puhul vajab klassifikatsioon kahte joondatud sisumustrit, enne kui rakendub üldine line/char ülempiir (`index.ts:isDocumentLikeRead`).

### Õige intensiivsuse valimine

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

### Intensiivsuse seadistamine

**Kombinatsiooni järgi** (kombokonfiguratsioonis):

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

**Programmiliselt** :

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) on `CompressionEngine` ja sellel puudub `updateConfig` meetod. Selle asemel värskendage mootori konfiguratsiooni registriabi kaudu.

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### Mõju kontrollimine

Kasutage** Kontrollige väravat** (vt allpool) veendumaks, et teie filter on teie valitud intensiivsusega ohutu:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## Kohandatud filtri arendus (v3.8.16 +)

`engines/rtk/filters/` kataloog sisaldab** 49 + sisseehitatud filtri JSON faili** . Saate lisada oma, et tihendada väljundit kohandatud tööriistadest, mida vaikeseaded ei hõlma.

### Filtriskeem (Zod)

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

### Näide: Pythoni jälitusfilter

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

### Kohandatud filtrite laadimine

Asetage fail tunnustatud asukohta:

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

Filtrid laaditakse käivitamisel automaatselt `loadRtkFilters()` kaudu `open-sse/services/compression/engines/rtk/filterLoader.ts`. Laadija avastab filtreid:

- Sisseehitatud kataloog: `open-sse/services/compression/engines/rtk/filters/`
- Kasutajate kataloog: `~/.omniroute/rtk/filters/`
- Projekti kataloog: `<project>/.rtk/filters/`

Filtrite programmiliseks laadimiseks tehke järgmist.

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### Valideerimine

Filtrid kontrollitakse laadimisel Zod skeemi alusel. Halva struktuuriga filtril ei õnnestu laadida ja viga logida:

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

Kõigi installitud filtrite kinnitamiseks helistage `runRtkFilterTests()`, mis eksporditakse `open-sse/services/compression/engines/rtk/verify.ts` st.

### Parimad tavad

1. **Kaasake alati `tests[]`** — nad tõestavad, et teie filter töötab ja hoiavad ära regressiooni
2. **Kasutage `matchOutput` lühiste korral** — kui üks rida jutustab loo, asenda terve plokk
3. **Eelista `keep` d `strip`** — selgesõnalised "alati säilitamise" reeglid on ohutumad kui "alati eemaldamise" reeglid
4. **Testige kõigil kolmel intensiivsuse tasemel** — `minimal` ainult laiendab rea eelarvet, nii et liiga palju kustutav filter on seal võrdselt nähtav; `aggressive` peaks siiski vead säilitama
5. **Kasutage `unless` välja** — valvuri lühised "ära käivita, kui X on olemas"

---

## Toorväljundi taastamine ja kontrolli värav

Kui RTK tihendab väljundit agressiivselt, saate seda teha** taastada algtekst** silumiseks, auditeerimiseks või taasesitamiseks.

### Kuidas töötlemata väljundi taastamine töötab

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

### Toorväljundsalvestuse lubamine

**Päringu alusel** (kombokonfiguratsioonis):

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

**Vaikimisi** : `rawOutput.enabled: false` (säästab salvestusruumi).

### Ladustamise maksumus

| Päringu alusel              | 1 MB ülempiir | 10 MB ülempiir |
| --------------------------- | ------------- | -------------- |
| Keskmine tihendatud väljund | ~ 5KB         | ~ 5KB          |
| Toorväljund salvestatud     | ~ 50-500KB    | ~ 500KB-5MB    |
| 1000 requests/day           | 50-500MB/day  | 500MB-5GB/day  |

> **Soovitus** : lubage ainult töötlemata väljund** silumiseansid** või** valimiga auditeerimine** , mitte alati sisse lülitatud.

### Originaali taastamine

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

`pointerId` tagastatakse pärast tihendamist `CompressionStats.rtkRawOutputPointers[]`. Funktsiooni allkirja leiate jaotisest `open-sse/services/compression/engines/rtk/rawOutput.ts:102`.

### Kontrolli värav

The**RTK filtri kontrollimine** (`open-sse/services/compression/engines/rtk/verify.ts`) kontrollib kõiki filtreid nende `tests[]` suhtes ja tagab, et käitumine on õige kõigil kolmel intensiivsuse tasemel.

**Helista `runRtkFilterTests()`** kinnitamise käivitamiseks:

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

**Mida see kinnitab** :

1. Iga filter laadib ja läbib skeemi valideerimise
2. Iga `tests[]` kirje annab oodatud väljundi
3. `minimal` intensiivsus laiendab rea eelarvet (x1,5), kuid rakendab siiski iga filtri etappi
4. `aggressive` intensiivsus säilitab vead, testi ebaõnnestumised ja virna jäljed
5. Tihendatud väljund ei ole kunagi suurem kui algne sisend

- Allikas: `open-sse/services/compression/engines/rtk/` (mootori moodulid pluss `filters/`)

- **Enne filtri ühendamist vahetage** — tagab alati testide läbimise
- **Pärast RTK mootori uuendamist** — skeem võib olla muutunud
- **Perioodiliselt seires** — kaitseb katseseadmetes triivimise eest
- **Uue tool/command perekonna lisamisel** — tõestab, et uus filter töötab

---

## Vaata ka

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — Täielik tihenduskonveieri ülevaade
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — Mootoriregister ja sisseehitatud mootorid
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — Kohandatud mootorid, keelepaketid, virnastatud torujuhtmed
- Allikas: `open-sse/services/compression/engines/rtk/` (mootori moodulid pluss `filters/`)
