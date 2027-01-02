# RTK Compression (Latviešu)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

RTK kompresija ir OmniRoute komandu izprotošs kompresijas dzinis termināļa un rīku izvadei. Tas ir
paredzēts programmēšanas aģentu sesijām, kurās lielāko daļu konteksta pieauguma rada testu žurnāli, būvējumu izvade,
pakotņu pārvaldnieku radītais troksnis, čaulas sesiju pieraksti, Docker izvade, git izvade un steka izsekojumi.

RTK var darboties tieši ar `defaultMode: "rtk"` vai kā pirmais solis secīgā konveijerā, parasti:

```txt
rtk -> caveman
```

Šāda secība vispirms saspiež trokšņaino mašīnu izvadi un pēc tam ļauj Caveman saīsināt atlikušo prozu.

Sākotnējais RTK ziņo par `60-90%` komandu izvades ietaupījumu. Tā README parauga sesijā
`~118,000` standarta marķieru tiek samazināti līdz `~23,900` RTK marķieriem, ietaupot `79.7%` (`~80%`). OmniRoute izmanto
šo sākotnējā projekta vidējo vērtību secīgās kompresijas ietaupījuma aprēķinā kopā ar Caveman ievades kompresiju:

```txt
RTK vidēji:       ietaupīti 80%
Caveman ievade:   ietaupīti 46%
Secīgi:           1 - (1 - 0.80) * (1 - 0.46) = ietaupīti 89.2%
Diapazons:        1 - (1 - 0.60..0.90) * (1 - 0.46) = ietaupīti 78.4-94.6%
```

## Ko Tas Saspiež

Iebūvētais katalogs pašlaik ietver 56 filtrus šādās kategorijās:

| Kategorija | Piemēri                                                           |
| ---------- | ----------------------------------------------------------------- |
| `git`      | `git status`, `git branch`, `git diff`, `git log`                 |
| `test`     | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, Cargo testi        |
| `build`    | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx     |
| `package`  | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler     |
| `shell`    | `ls`, `find`, `grep`, vispārīgi čaulas žurnāli                    |
| `docker`   | `docker ps`, Docker žurnāli                                       |
| `infra`    | Terraform, OpenTofu, `systemctl status`                           |
| `generic`  | JSON izvade, steka trasējumi, vispārīgs izvades rezerves variants |

Detektors failā `open-sse/services/compression/engines/rtk/commandDetector.ts` klasificē izvadi
pirms filtru izvēles. Filtri var tikt saskaņoti arī pēc komandas šablona vai izvades regulārās
izteiksmes, ja komandas klase vien nepietiek.

## Filtru noteikšana

RTK ielādē filtrus šādā secībā:

1. Projekta filtrus no `.rtk/filters.toml` un `.rtk/filters.json` — tikai tad, ja tie ir uzticami.
2. Globālos filtrus no `DATA_DIR/rtk/filters.toml` un `DATA_DIR/rtk/filters.json`.
3. Iebūvētos filtrus no `open-sse/services/compression/engines/rtk/filters/`.

Vienā un tajā pašā tvērumā RTK TOML shēmas v1 filtriem ir priekšroka pār OmniRoute JSON filtriem. TOML
`match_command` izteiksmes tiek pārbaudītas pirms atbilstības komandas tipam, lai importēts konkrētai komandai paredzēts
filtrs varētu pārrakstīt plašāku filtru šajā tvērumā. Projekta tvērumam joprojām ir priekšroka pār globālo
tvērumu neatkarīgi no faila formāta.

Projekta filtri apzināti ir pakļauti uzticamības pārbaudei, jo regulāro izteiksmju filtri var mainīt to, kā rīku izvade tiek
parādīta aģentiem. Projekta filtru fails tiek pieņemts, ja ir patiess kāds no šiem nosacījumiem:

- `rtkConfig.trustProjectFilters` ir `true`.
- Ir iestatīts `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1`.
- `.rtk/trust.json` satur projekta filtra failam atbilstošu SHA-256 jaucējvērtību.

Uzticamības faila piemērs:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

Jaucējvērtības ir atsevišķas: `filtersSha256` uzticas `.rtk/filters.json`, savukārt `filtersTomlSha256`
uzticas `.rtk/filters.toml`. Rediģējot kādu no failiem, tiek padarīts nederīgs tikai tā attiecīgais uzticamības ieraksts. Globālos failus
instalē administrators, un tie izmanto esošo globālo filtru uzticamības darbību.

Pielāgotie filtri var būt viens filtra objekts vai filtru objektu masīvs. Nederīgi pielāgotie filtri tiek
izlaisti un norādīti `/api/context/rtk/filters` diagnostikā. Nederīgu iebūvēto filtru gadījumā darbība nekavējoties tiek pārtraukta.

## Saderība ar RTK TOML shēmu v1

OmniRoute var parsēt, validēt, testēt un instalēt deklaratīvus filtru failus, izmantojot RTK TOML shēmu v1.
Atbalstītie lauki ir `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty` un `[[tests.<filter>]]` iekļautie testi.
Nezināmi lauki, nederīgas vai nedrošas regulārās izteiksmes, vienlaicīgi noņemšanas/saglabāšanas noteikumi, faili, kas lielāki par
1 MiB, un atsauces uz nezināmiem filtriem tiek noraidītas. Failu, kura iekļautie testi neizdodas, var
validēt pārbaudes nolūkā, taču to nevar instalēt vai ielādēt. Pielāgotu failu ielādes kļūmju gadījumā
tiek saglabāts kļūmju ignorēšanas režīms: nederīgais fails tiek izlaists, bet pārējie filtri turpina darboties.

OmniRoute saņem rīka izvadi pēc tam, kad klients to jau ir tvēris, tāpēc `filter_stderr = true`
nevar mainīt procesa izvades tveršanu. Lauks tiek pieņemts, bet neveic nekādas darbības, un validācija atgriež brīdinājumu.
Tas ir apzināti aprakstīts kā **saderība ar RTK TOML shēmu v1**, nevis pilnīga saderība
ar RTK izpildāmo failu, čaulas āķiem, Rust komandu implementācijām vai tā uzticamo vienumu krātuves struktūru.

Informācijas paneļa paplašinātais RTK skats pieņem ielīmētu vai augšupielādētu TOML. Validācija ir tikai lasāma.
Instalēšana atomāri ieraksta `DATA_DIR/rtk/filters.toml` ar ierobežojošām atļaujām un atsvaidzina
aktīvo filtru katalogu bez restartēšanas. Esoša faila aizstāšanai ir nepieciešams nepārprotams `overwrite`
apstiprinājums, un vispirms tiek izveidots `DATA_DIR/rtk/filters.toml.bak`.

## Filtru DSL

Filtri izmanto JSON shēmu, kas aprakstīta sadaļā [Saspiešanas noteikumu formāts](./COMPRESSION_RULES_FORMAT.md).
Izpildlaika vide lieto šos posmus norādītajā secībā:

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> rindu atmešana/iekļaušana
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

Svarīgi lauki:

| Lauks                        | Mērķis                                                                         |
| ---------------------------- | ------------------------------------------------------------------------------ |
| `rules.stripAnsi`            | Noņemt termināļa krāsu/vadības secības pirms atbilstību meklēšanas             |
| `rules.filterStderr`         | Normalizēt izplatītus stderr prefiksus pirms atbilstību meklēšanas/filtrēšanas |
| `rules.replace`              | Lietot secīgas regulāro izteiksmju aizstāšanas                                 |
| `rules.matchOutput`          | Atgriezt kompaktu kopsavilkumu, ja izvade atbilst zināmam nosacījumam          |
| `rules.matchOutput[].unless` | Izlaist saīsni, ja pastāv kļūdas/neveiksmes raksts                             |
| `rules.dropPatterns`         | Noņemt nevajadzīgi informatīvas rindas                                         |
| `rules.includePatterns`      | Dot priekšroku rindām, kurās norādītas veicamās darbības                       |
| `rules.collapsePatterns`     | Sakļaut atkārtotas atbilstošās rindas                                          |
| `rules.deduplicate`          | Iespējojams katram filtram: sakļaut secīgas dublējošās rindas                  |
| `rules.truncateLineAt`       | Unicode droša katras rindas saīsināšana                                        |
| `rules.onEmpty`              | Rezerves ziņojums, ja visas rindas tiek izfiltrētas                            |
| `tests[]`                    | Iekļauti paraugi, ko izmanto verifikācijas kontrole                            |

Iebūvētajos filtros ir jāiekļauj `tests[]` paraugi. Arī pielāgotajos filtros ir ieteicams tos
iekļaut, jo īpaši, ja filtri tiek koplietoti starp projektiem.

## Rindu dublikātu noņemšana (divi slāņi)

RTK apvieno dublētās rindas divos neatkarīgos slāņos:

1. **Katra filtra `deduplicate` (jāiespējo, noklusējums `false`).** Filtrs var iestatīt `rules.deduplicate: true`,
   lai pirms saīsināšanas apvienotu secīgas dublētas rindas _šī filtra atbilstošajā izvadē_.
   Tas tiek izpildīts failā `lineFilter.ts`. Mantotajiem filtriem tas tiek automātiski iespējots, ja filtrā ir definēts
   `collapsePatterns`. Shēma: `deduplicate: z.boolean().default(false)` failā
   `open-sse/services/compression/engines/rtk/filterSchema.ts`.
2. **Visa dzinēja `deduplicateThreshold` (noklusējums `3`).** Kad visi filtri ir izpildīti, dzinējs visā rezultātā apvieno
   jebkuru identisku secīgu rindu virkni, kuras garums ir `>= deduplicateThreshold`
   (`deduplicateRepeatedLines`, lietots failā `engines/rtk/index.ts`). Normalizācijas laikā vērtība tiek ierobežota
   diapazonā 2–100.

Katra filtra apstrāde tiek izpildīta vispirms (filtra iekšienē), bet visa dzinēja apstrāde — beigās (apvienotajai
izvadei), tāpēc abi slāņi darbojas kopā bez dubultas uzskaites.

## Rindu grupēšana (`enableGrouping`)

Ja `rtkConfig.enableGrouping` ir `true` (noklusējums `false`), RTK pēc dublikātu noņemšanas rezultātam papildus izpilda `groupSimilarLines`
apstrādi, kas apvieno secīgu _gandrīz līdzvērtīgu_ (nevis baitu līmenī identisku)
rindu virknes. `rtkConfig.groupingThreshold` (noklusējums `3`) ir minimālais virknes garums, kas aktivizē
grupēšanu. Tas ir `deduplicateThreshold` strukturālais ekvivalents: dublikātu noņemšana apstrādā precīzus atkārtojumus,
savukārt grupēšana apstrādā „vienādas formas rindas ar nelielām atšķirībām”. Abi karodziņi ir daļa no `rtkConfig` JSON,
kas tiek saglabāts tabulā `key_value` (skatiet iepriekš sadaļu Konfigurācija), tāpēc iestatījums saglabājas pēc restartēšanas.

## Strukturālie renderētāji (izvēlēties)

Rīka rezultātu var apkopot pēc tā formāta, nevis izgriezt ar filtriem. Tas pēc noklusējuma ir izslēgts, un tam ir nepieciešams viss: līdzekļa karodziņš `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` (skatiet [funkciju karodziņi](../reference/FEATURE_FLAGS.md) ), `rtkConfig.enableRenderers: true`, `rtkConfig.applyToToolResults: true` un pieprasījums, kura saspiešanas politika pieļauj RTK ( `safe` pieprasījums nekad neizpilda RTK, tāpēc tas nekad nesasniedz šo ceļu). Ja kāds no tiem ir izslēgts, izvade ir baitiem identiska mantotajam konveijeram. Karogs tiek nolasīts vienu reizi pieprasījumā saspiešanas ieejas punktā un kopā ar pieprasījumu tiek nosūtīts uz iegaumēšanas atslēgu un saspiešanas darbiniekam; to nevar iestatīt no `stepConfig`.

Pirmais formāts ir vienots `git diff` (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`). Tas saglabā katru faila galveni, nozīmīgos metadatus (izveidotos, dzēstos, pārdēvētos, kopētos un režīmā mainītos failus), katru daļu galveni un katru mainīto rindiņu, pievieno `# +N -M` skaitu katram failam, kas aprēķināts no visas ievades, un atmet blob ID un nemainīto kontekstu. Nosūtīšanas dzīvo `engines/rtk/renderers/structural.ts`:

- Tas darbojas sākotnējā izvadē pirms jebkāda filtra, dedup vai saīsināšanas. Pieņemtais kopsavilkums attiecas tieši uz marķieru uzskaiti un neapstrādātas produkcijas saglabāšanu.
- Formāts nāk no korelētās čaulas komandas (`git diff` / `git show`), ja tāda ir, pretējā gadījumā no diff paraksta pirmajā rindā. Neapvalka rīki, palīgteksta un koda bloki šeit nekad netiek maršrutēti, ar vienu izņēmumu: vietējais `Grep` rīks (skatiet tālāk "Meklēšanas atbilstības"), kas atlasīts pēc rīka nosaukuma; Atbilžu pamattekstā ir tikai piemērots `local_shell_call_output`. Anthropic `tool_result` bloki ar atzīmi `is_error: true` vai ar `cache_control` tiek atgriezti neskarti, tāpat kā iepriekš.
- Tiek atgriezta atpazīta atšķirība, kuru nevar precīzi apkopot** nemainīgs** : kombinētās (apvienotās) atšķirības, konfliktu marķieri, bināras sadaļas (`Binary files … differ`, `GIT binary patch`), gabalos, kuru deklarēto rindu skaits nesakrīt, vārdu atšķirības izvade (`--word-diff`, `--color-words` vai gabals bez izmaiņām), saīsinātas sadaļas vai beigu teksts. Tas pats attiecas uz gadījumiem, kad kopsavilkums pārsniedz `maxLinesPerResult` / `maxCharsPerResult` (pēc `effectiveMaxLines` intensitātes mērogošanas, kas nekad nav zemāks par vienu rindiņu, tāpēc `0` `maxLinesPerResult` šeit ir vienas rindiņas budžets; mantotajā ceļā tas samazina jebkuru izvadi, kas ir garāka par vienu rindiņu, bet saglabā pilnu daļu) vai nav mazāks tokenos.
- Analīzes griesti: ievade vairāk nekā 512 KiB, 8192 rindiņas vai 16 KiB (UTF-8 baiti) vienā rindā izlaiž parsētāju un izmanto mantoto RTK; noteikums `rtk:structural:over-budget` ir reģistrēts, lai varētu izmērīt sastopamību.
- Projekts vai globālais filtrs, kas atbilst komandai, jebkurš skaidri iespējots filtrs vai atbilstošs filtrs ir skaidri atspējots, saglabā mantoto ceļu. `rtkConfig.renderers` atļaušanas saraksts tiek saskaņots ar formāta nosaukumu (`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`, `aws`, testa izvades palaidēja nosaukums un tālāk norādītie saraksta formāti).

### Failu saraksti

`engines/rtk/renderers/fileListing.ts` apkopo direktoriju un failu sarakstus. Katrs vārds un ceļš tiek saglabāts; tiek atmestas tikai kolonnas, kurās nav ceļa informācijas. Atļauto sarakstu vārdi iekavās.

| Avots (`rtkConfig.renderers` nosaukums)                    | Atpazina                                                                                                                                                                   | Kopsavilkums                                                                                                                                                                                                                                                        |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ls -l` (`shell-ls`)                                       | korelēta komanda ar īsu opciju kopu, kas satur `l`                                                                                                                         | `total` līnija, pēc tam `mode size name` katram ierakstam (simsaites saglabā `name -> target`). Saišu skaits un datumi tiek atmesti; identisks owner/group katrā rindā kļūst par vienu `owner:group` rindiņu, pretējā gadījumā tas paliek vienā ierakstā.           |
| `find` (`shell-find`)                                      | korelētā komanda                                                                                                                                                           | Ceļi, kas sagrupēti pēc direktorija kā `dir/ (N)` plus N atkāpes nosaukumi pirmajā parādīšanās secībā. Direktorija, kurā ir mazāk nekā 3 ieraksti, saglabā pilnus ceļus.                                                                                            |
| `tree` (`shell-tree`)                                      | korelēta komanda vai (bez komandas) saknes līnija, savienotājs 2. rindā un kājene, kuras skaits sakrīt                                                                     | Divas atstarpes katrā līmenī tā vietā, lai zīmētu rakstzīmes (Unikoda, ASCII un bezatstarpes izkārtojumi), `/` pēc direktorija, kurā ir bērni, kājene tiek saglabāta burtiski.                                                                                      |
| Vietējie `Glob` un direktoriju saraksti (`native-listing`) | rīka nosaukums `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` vai `dir` (jebkurā gadījumā) | Viens ceļš katrā rindā, pēc izvēles aiz `Found N files` galvenes, kuras skaitam ir jāsakrīt. Grupēts kā `find`, bet ceļu virkne beidzas, mainoties direktorijam, jo Glob rezultāta secībai ir nozīme. `tool_result` /rīka ziņojuma aploksne nekad netiek aizskarta. |

Tiek atgriezts saraksts** nemainīgs** ja neviena rindiņa nav klasificēta: diagnostika (`find: …: Permission denied`, `ls: cannot open …`), saīsināšanas piezīme, meklēšanas atbilstības (`path:12:text`), nepareizs `Found N` vai koka kājenes skaits, jauktas CRLF/LF galotnes (vientuļš CR var būt daļa no nosaukuma) vai opcija, kas maina izkārtojumu (`ls -i`/`-R`,`-J` `find -exec` /`--full-time`/`-printf` z `-ls`, `tree -f`/`-print0`/`-F`/`-s`). CRLF saraksti tiek lasīti un apkopoti ar LF. `ls` bez `-l`, ievade jebko, izņemot `head`/`tail`/`sort`/`uniq`/`cat`, un `find` vai `ls` rezultāts bez korelētas komandas paliek mantotajā ceļā. Bez žetonu ietaupījumiem vai virs RTK līnijas un rakstzīmju skaita ierobežojuma tiek saglabāts arī oriģināls.

### Meklēt atbilstības (`rg`, `grep`, `ag`, vietējā `Grep`)

`renderSearchMatches` (`renderers/searchMatches.ts`, formāts `shell-grep`) apkopo satura režīma meklēšanas izvadi, kur katra rinda ir `path:line:text` (`rg -n`, `grep -rn`). Katram failam pirmoreiz redzētā secībā tiek saglabāts ceļš, kopējais atbilstības skaits, pirmās piecas atbilstības burtiski (ieskaitot rindas numuru) un `(+N omitted)` skaits; vienas rindiņas `N matches in M files` galvene atver kopsavilkumu. Komanda tiek atpazīta no korelētā čaulas izsaukuma (`rg`, `grep`, `ag`), un arī izvadei ir jāatveras kā atbilstības sarakstam, pretējā gadījumā tiek palaists mantotais ceļš. `rg` un `grep` komandai ir jāprasa arī rindu numuri (`-n`, `--line-number`, `--vimgrep`; uzvar pēdējais no `-n` / `-N` / `--no-line-number` ): bez tiem ciparu prefikss ir faila saturs, nevis vieta, tāpēc izvade tiek atgriezta nemainīga.

Vietējais `Grep` rīks tiek maršrutēts pēc tā rīka nosaukuma (nejutīgs pret reģistru) caur `NATIVE_TOOL_ROUTES` `structural.ts`, jo RTK nekad nedarbina čaulas filtrus rīkos, kas nav čaulas rīki. Satura režīma izvade tiek apkopota tādā pašā veidā; izvēles `Found N matches` galvene un `[Showing results with pagination = …]` kājene tiek saglabāta burtiski, tāpēc aploksne saglabājas. `files_with_matches`, count un "nav atbilstības" izejas netiek atvērtas kā atbilstības saraksts un paliek mantotā ceļā.

Renderētājs apstiprina visu sarakstu un noraida pirmo rindu, kas neatbilst: konteksta rindiņa (`path-12-text`) vai `--` atdalītājs, `Binary file … matches` paziņojums, I/O kļūda, piemēram, `rg: … No such file or directory`, tukša rindiņa, neciparu rindas lauks vai ceļš ar neskaidru kolu ( Windows diska ceļš). Tādējādi saraksts, kas sākas derīgs un beidzas ar nezināmu rindiņu, tiek atgriezts pilnībā, nekad ar daļēju skaitu.

### Git statuss (`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, formāts `git-status`) pieņem tikai teksta v1 formu: neobligātu `## branch` rindiņu, pēc tam `XY path` ierakstus. Tas saglabā atzarojuma līniju burtiski un sadala ierakstus `staged`, `unstaged`, `unmerged`, `untracked` un `ignored`, katrs ar savu kopējo summu. Fails, kas mainīts uz abām asīm (`MM`), parādās zem abām ar katras ass burtu; pārdēvē un kopē saglabā abas puses (`R old.ts -> new.ts`). Iestudētie, neiestudētie un neapvienotie ieraksti ir uzskaitīti pilnībā; neizsekotie un ignorētie faili tiek grupēti pēc direktorija ar kopējo summu un to pirmajiem trīs nosaukumiem. Citētie ceļi (nosaukumi ar atstarpēm vai īpašiem baitiem) tiek uzskaitīti kā rakstīti, nekad netiek pārgrupēti.

Komandai ir jāprasa šis formāts (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); cilvēkiem lasāmais `git status` paliek uz mantojuma ceļa. `-z` izvade (NUL atdalīta), porcelāna v2, krāsu kodi, nezināmi statusa burti, pārdēvēšana bez abām pusēm, `##` rinda pēc pirmās vai jebkuras izkliedētas rindas tiek atgriezta pilnībā: `-z` un v2 tiek atpazīti tikai no komandas, tāpēc tie nekad nesasniedz saīsināšanas filtru.

### Testa skrējēja izvade (Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) apkopo testa braucienu, kas, iespējams, ir izturēts. Formātu nosauc korelētā komanda (`vitest`, `jest`, `pytest`, arī aiz `npx`, `pnpm exec`, `yarn`, `python -m` un `uv run`); pakotnes skripts, piemēram, `npm test`, maršrutē tikai tad, kad pati izvade identificē skrējēju. Bez komandas nekas nav uzminēts. `rtkConfig.renderers` atļaušanas saraksta nosaukumi ir `test-vitest`, `test-jest` un `test-pytest`, un pieņemtais kopsavilkums ir atzīmēts `rtk-render:test-summary`.

- **Uzglabāts:** paša skrējēja kopsummas (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` un pēdējā `N passed, M skipped in Xs` rinda), aiz vienas rindiņas piezīmes ar izlaisto rindu skaitu. Failu, testu un progresa punktu rindas tiek atmestas.
- **Klasifikācija ir stingra.** Izvade tiek nolasīta ar noņemtiem ANSI kodiem (kopsavilkumā nav neviena), un katrai rindai, kas nav tukša, ir jābūt rindiņai, kas tiek izdrukāta garām skrējienam. Skrējēju skaitījumiem ir jāsakrīt savā starpā (deklarētās kopsummas ir vienādas ar rezultātiem) un progresa līnijām (pytest punkti un `PASSED` līnijas pret galīgo skaitu, Vitest un Jest rindām pret failu un komplektu skaitu), un jābūt gala kopsavilkumam. `failed: 0` / `0 failed` ir pieņemts; neviena neveiksmīga vai kļūdu skaits, kas pārsniedz nulli, nav. `renderTestGreen` (`hasFailureSignal`) atteices aizsargi šķērso saglabātās līnijas.
- **Viss pārējais tiek atgriezts vesels** , kas nav nodots mantotajiem filtriem: kļūme, momentuzņēmuma diferenciācijas vai steka izsekošana, konsole vai `stdout |` bloks, pytest brīdinājumi, pārklājuma tabulas, trūkstošs vai saīsināts kopsavilkums, detalizēti Jest virsraksti, xdist vai skatīšanās režīma izvade, termināļa pārzīmēšanas kodi (kursora kustība, jaukta skaitīšanas forma, kas nepievieno vai nepievieno rindiņu).
- Ievade, kas pārsniedz iepriekš minētos analīzes griestus, joprojām izmanto mantoto RTK (pārbaudes komanda virs griestiem ieraksta `rtk:structural:over-budget`).

**Atkārtoti žurnāli** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`, formāta nosaukums `docker-logs`). Formāts nāk tikai no korelētās komandas. Renderētājs sakļauj `>= 3` rindiņas, kas ir baitiem identiskas, secīgas un rutīnas (līmeņi `TRACE`, `DEBUG`, `INFO`, `NOTICE` ar neobligātu rakstīšanas prefiksu un laikspiedolu), pirmajā rindā plus `[N repetições omitidas]`, kur `N` ir izmesto rindu skaits. Tas uzskaita darbības ar to pašu palīgu, ko izmanto mantotais dedublikators (`identicalRunLength`), kura izvade nemainās. Viss pārējais tiek kopēts burtiski un kārtībā: diagnostikas līmeņi (`WARN`, `ERROR`, `FATAL`, ...) pat atkārtojot, rutīnas rindas, kurās ir minēts kļūmes vārds no koplietojamā smaguma pakāpes vārdnīcas vai ir rezultāts (`started`, `finished`, `listening`, ...), turpinājuma rindas, ierakstu slodžu skursteņi un tukši kadri. turpinājuma līnijas. Divus sērijus, kas atdalīti ar jebkuru citu līniju, uzskaita atsevišķi. Ievade, kurā jau ir rindiņa, kas veidota kā izlaiduma marķieris, ir neskaidra un tiek atgriezta nemainīga, tāpat kā jebkurš teksts, kurā nav sakļauts.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) compacts one indented JSON document. It validates the whole text with `JSON.parse` and then removes only the whitespace between tokens (space, tab, CR, LF) with a linear string-aware scan, so the output is not a re-serialisation: key order, duplicate keys, number lexemes (`9007199254740993`, `1.50`, `1E+400`) and string escapes come out byte-for-byte as they went in, and whitespace inside strings is kept.

- Maršrutēšana: korelētajai komandai ir jābūt `jq`, `cat <file>.json` vai `aws` bez `--output` karoga vai `--output json` (jebkura cita `--output` paliek mantotajā ceļā). Tekstam jāsākas ar `{` vai `[`. Zvans bez komandas nekad netiek novirzīts uz JSON. `rtkConfig.renderers` atļaušanas saraksts atbilst `json-output` `jq`/`cat` un `aws` `aws`, tos pašus nosaukumus izmanto mantotais detektors.
- Tiek atgriezts jau kompaktais JSON jeb dokuments bez atstarpes, ko noņemt** nemainīgs** . Nav izlases vai izlaiduma režīma.
- Teksts, kas nav tieši viens derīgs dokuments (saīsināts, beigu komats, vairāki sasaistīti dokumenti, beigu vārdi), tiek atgriezts nemainīts.
- Sablīvēts dokuments, kas neatbilst `maxCharsPerResult` tiek atgriezts nemainīts, tāpat kā jebkurš cits formāts.
- Ievade pāri analīzes griestiem (512 KiB, 8192 rindiņas, 16 KiB vienā rindā) tiek pārsūtīta uz mantoto RTK neizsaucot parsētāju (`rtk:structural:over-budget`).
- Ja strukturālais ceļš ir ieslēgts, uz JSON novirzīts izsaukums vairs nesasniedz mantoto `structured-table` renderētāju: JSON objektu masīvs tiek saspiests ar katru rindu un kolonnu vai tiek saglabāts neskarts, nevis tiek izgriezts tabulā. Tabulas renderētājs nav mainīts un joprojām tiek izmantots visos citos gadījumos (izslēgts karodziņš, ievadīts pārāk liels budžets, cita komanda).

## Koda komentāru noņemšana (`stripCodeComments` / `preserveDocstrings`)

Ja ir iespējots `rtkConfig.applyToCodeBlocks`, RTK var arī noņemt komentārus no norobežotajiem koda blokiem:

- `stripCodeComments` (noklusējums `false`) — jāiespējo. Ja iestatīts uz `true`, RTK noņem komentārus no JavaScript
  un TypeScript norobežotajiem blokiem. Vēsturiski karodziņš tika nolasīts, bet nekad netika lietots, tāpēc noklusējuma vērtība paliek
  „saglabāt”, lai izvairītos no nepamanītām izmaiņām produkcijas vidē.
- `preserveDocstrings` (noklusējums `true`) — noņemot komentārus, JSDoc/`/** … */` bloka komentāri tiek
  saglabāti (tajos ir API dokumentācija, kuras vērtība pārsniedz tās aizņemto baitu izmaksas). Iestatiet uz `false`, lai noņemtu
  arī tos.

Komentāru noņemšana ir implementēta failā `open-sse/services/compression/engines/rtk/codeStripper.ts`. Tā izmanto
**TypeScript parsētāju** (nevis regulāro izteiksmi), tāpēc virkņu, veidņu un regulāro izteiksmju literāļi nekad netiek kļūdaini
uzskatīti par komentāriem, un, konstatējot JSX, apstrāde tiek pilnībā pārtraukta (lai nekad nesabojātu JSX izteiksmju konteineru komentārus).
Komentāru noņemšana pašlaik attiecas **tikai uz JavaScript un TypeScript** — citām
noņēmēja `CodeLanguage` kopas valodām (Python, Rust, Go, Ruby, Java) tiek apvienotas tukšās rindas un
atstarpes, bet komentāri netiek noņemti. Noņemtā bloka izpilde laukā
`rulesApplied` tiek atzīmēta ar `rtk:code-strip`.

> **Piezīme — GCF/tabulārā kodēšana ir atsevišķs dzinējs.** RTK **neietver** „GCF”
> (Graph Compact Format) tabulāro/kolonnu JSON kodētāju. Šis kodētājs, kas aizstāja vecāku
> `omni-tabular` kodētāju, atrodas **headroom** dzinējā
> (`open-sse/services/compression/engines/headroom/`, bet komplektācijā iekļautais kodeks atrodas
> `headroom/gcf/`). Tas nav saistīts ar šeit dokumentēto RTK filtru konveijeru.

## Konfigurācija

Globālie iestatījumi ir pieejami, izmantojot `/api/settings/compression`. RTK specifiskie iestatījumi ir pieejami arī, izmantojot `/api/context/rtk/config`.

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

`enabledFilters` un `disabledFilters` izmanto filtru identifikatorus, piemēram, `test-vitest` vai `git-diff`.

Pilno `rtkConfig` struktūru definē `RtkConfig` / `DEFAULT_RTK_CONFIG` failā
`open-sse/services/compression/types.ts`. Viss objekts tiek saglabāts kā viena JSON vērtība SQLite tabulā `key_value` ar
`namespace = "compression"`, `key = "rtkConfig"`
(`src/lib/db/compression.ts`) un lasīšanas laikā normalizēts ar `normalizeRtkConfig`. Tādēļ katrs tālāk norādītais lauks
— tostarp `enableGrouping`, `groupingThreshold`, `stripCodeComments` un `preserveDocstrings` —
tiek saglabāts tajā pašā krātuvē un saglabājas pēc restartēšanas.

| Atslēga                | Noklusējums | Nolūks                                                                                    |
| ---------------------- | ----------- | ----------------------------------------------------------------------------------------- |
| `deduplicateThreshold` | `3`         | Visam dzinim: minimālais secīgo identisko rindu skaits sakļaušanai (diapazonā 2–100)      |
| `enableGrouping`       | `false`     | Pēc izvēles: sakļaut gandrīz līdzvērtīgu secīgu rindu virknes                             |
| `groupingThreshold`    | `3`         | Minimālais secīgu līdzīgu rindu skaits, kas aktivizē grupēšanu                            |
| `stripCodeComments`    | `false`     | Pēc izvēles: nožogotajos koda blokos noņemt komentārus (nepieciešams `applyToCodeBlocks`) |
| `preserveDocstrings`   | `true`      | Noņemot komentārus, saglabāt JSDoc/`/** … */` blokus                                      |

## API

| Maršruts                           | Metode | Nolūks                                            |
| ---------------------------------- | ------ | ------------------------------------------------- |
| `/api/context/rtk/config`          | GET    | Nolasīt RTK konfigurāciju                         |
| `/api/context/rtk/config`          | PUT    | Atjaunināt RTK konfigurāciju                      |
| `/api/context/rtk/filters`         | GET    | Uzskaitīt filtru katalogu un ielādes diagnostiku  |
| `/api/context/rtk/import`          | POST   | Validēt vai instalēt RTK TOML shēmas v1 failus    |
| `/api/context/rtk/test`            | POST   | Priekšskatīt RTK saspiešanu vienai teksta slodzei |
| `/api/context/rtk/raw-output/[id]` | GET    | Nolasīt saglabāto rediģēto neapstrādāto izvadi    |
| `/api/compression/preview`         | POST   | Priekšskatīt jebkuru saspiešanas režīmu           |

RTK testa slodze:

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Saspiešanas priekšskatījuma slodze:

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

Pārvaldības maršrutiem ir nepieciešama informācijas paneļa pārvaldības autentifikācija vai atbilstoša API atslēgas politika.

RTK TOML validācijas slodze:

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

Izmantojiet `"action": "install"`, lai instalētu validēto failu globāli. Pievienojiet `"overwrite": true` tikai
pēc esošā globālā faila aizstāšanas pārskatīšanas un apstiprināšanas.

## Neapstrādātās izvades atkopšana

RTK parasti atgriež tikai saspiestu tekstu. Atkļūdošanas nolūkos `rawOutputRetention` var saglabāt rediģētu neapstrādāto izvadi:

| Vērtība    | Darbība                                                          |
| ---------- | ---------------------------------------------------------------- |
| `never`    | Nesaglabāt neapstrādāto izvadi                                   |
| `failures` | Saglabāt tikai izvadi, kas, visticamāk, saistīta ar kļūmēm       |
| `always`   | Saglabāt katru saspiesto RTK neapstrādāto izvadi pēc rediģēšanas |

Saglabātie faili tiek ierakstīti šeit:

```txt
DATA_DIR/rtk/raw-output/
```

Pirms saglabāšanas noslēpumi tiek rediģēti, tostarp izplatīti nesēja pilnvarmarķieri, API atslēgas, Slack pilnvarmarķieri, AWS piekļuves atslēgas un piešķīruma formāta `token=...`, `secret=...`, `password=...` vērtības. Analītikā tiek glabāts tikai norādes identifikators, izmērs un jaucējvērtības metadati.

## Verifikācijas vārteja

Fokusētā verifikācijas vārteja izpilda iebūvētos iekļautos filtru testus, neizsaucot ārējas komandas čaulā:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

Plašākā RTK vārteja ir:

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Pirms laidiena izpildiet plašo saspiešanas vārteju:

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## RTK paplašināšana

1. Pievienojiet vai atjauniniet filtra JSON failu.
2. Iekļaujiet vismaz vienu `tests[]` paraugu, kas apliecina būtisko darbību.
3. Jaunām komandu saimēm pievienojiet armatūru mapē `tests/unit/compression/fixtures/rtk/`.
4. Ieviešot jaunu izvades klasi, pievienojiet komandu noteikšanas pārklājumu.
5. Izpildiet verifikācijas un plašo RTK vārteju.
6. Ja filtrs ir lokāls projektam, komitējiet `.rtk/filters.json` un atsvaidziniet `.rtk/trust.json` tikai pēc pārskatīšanas.

---

## Intensitātes līmeņi (v3.8.16 +)

RTK atbalsta** 3 intensitātes līmeņi** ka kompromiss starp** kompresijas agresivitāte** un** drošību** . Līmenis tiek iestatīts, izmantojot `config.intensity` dzinēja konfigurācijā.

### 3 līmeņi

| Līmenis                  | Rindas budžets (`maxLinesPerResult` x)  | Saglabāta galva/aste | Žetonu ietaupījumi | Risks     | Vislabākais priekš                   |
| ------------------------ | --------------------------------------- | -------------------- | ------------------ | --------- | ------------------------------------ |
| `minimal`                | x1.5 (180 rindiņas pēc noklusējuma 120) | 24 / 24              | ~20-40%            | Ļoti zems | Ražošana ar kritisku kontekstu       |
| `standard` (noklusējums) | x1 (120 rindiņas)                       | 24 / 24              | ~50-70%            | Zems      | Ikdienas kodēšanas sesijas           |
| `aggressive`             | x0,5 (60 rindiņas)                      | 16 / 16              | ~70-90%            | Vidēja    | Ilgas sesijas, maksimāls ietaupījums |

Intensitāte tikai mērogos**line/char budžets** . Tas nav drošības slēdzis: katrs filtra posms darbojas visos līmeņos, tāpēc `minimal` joprojām nolaiž rindas, kas atbilst filtra `dropPatterns`, un joprojām piemēro savu `includePatterns`.

### Kur notiek saīsināšana

Budžets tiek aprēķināts `open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`), mērogots uz `maxLinesPerResult` / `maxCharsPerResult` zvana vietā (`index.ts:369-374`), un to izpilda `smartTruncate()` (`engines/rtk/smartTruncate.ts`):

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

Gan** galvu** un** asti** tiek saglabātas katras sadaļas; vidējais saturs tiek atmests, kad sākas saīsināšana. Smaguma līnijas un rindas, kas atbilst filtra `preserve.*Patterns` tiek turētas ārpus šīm daļām, un `[rtk:truncated N lines]` marķieris tiek pārskaitīts pēc rakstzīmes pārlaides, tāpēc tekstā esošais skaitlis vienmēr atbilst tam, kas trūkst.

Ja `maxLinesPerResult` ir `1` vai vairāk un mērogotais budžets ir pārāk mazs pilnai galvai un astei, gala vāciņš saraujas proporcionāli, līdz tie atbilst, ieskaitot marķiera līniju. Smaguma līnijas joprojām parādās augšpusē, tāpēc ar daudzām no tām izvade var būt garāka par budžetu. Šis rindas solis vienmēr atstāj pirmo un pēdējo rindiņu, tāpēc tā mazākais rezultāts ir trīs rindiņas; rakstzīmju skaita ierobežojumu joprojām var samazināt. `0` saglabā pilnu galvu un asti, un paša filtra `headLines` / `tailLines` nekad netiek samazināts.

### Kas paliek pret to, kas tiek samazināts

| Saturs                                 | minimāls       | standarta      | agresīvs       |
| -------------------------------------- | -------------- | -------------- | -------------- |
| Kļūdas / kaudzes pēdas                 | ✅ saglabājies | ✅ saglabājies | ✅ saglabājies |
| Pārbaudes neveiksmes                   | ✅ saglabājies | ✅ saglabājies | ✅ saglabājies |
| Veidošanas kļūdas                      | ✅ saglabājies | ✅ saglabājies | ✅ saglabājies |
| Nokārtotas pārbaudes (detalizēti)      | ✅ saglabājies | 🟡 sabruka     | 🟡 sabruka     |
| Regulāra izvade (informācijas žurnāli) | 🟡 sabruka     | 🟡 sabruka     | ❌ nokrita     |
| Progresa joslas                        | 🟡 sabruka     | ❌ nokrita     | ❌ nokrita     |
| Reklāmkarogs / ASCII art               | 🟡 sabruka     | ❌ nokrita     | ❌ nokrita     |

### Līnijas posmu garantijas

- **Iznākuma līnijas izdzīvo.** Izejas statusa rindiņa (`exit code 0` / `exit code 1`), statusa marķieris ar lielajiem burtiem, piemēram, tie, kurus skripti drukā, izturot pārbaudi, un konveijera `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]` marķieri ir atbrīvoti no `dropPatterns`, vienmēr patur `includePatterns`, un tie nekad netiek sakļauti,`severityVocabulary.ts:isOutcomeLine`( `lineFilter.ts`). Detalizētas katras pārbaudes rindas (pārbaudes rindiņa, kas beidzas ar `ok` vai `PASS` rinda, kas nosauc testa failu) joprojām ir nolaižamas: tieši tam ir paredzēti jest/cargo iekļaušanas saraksti.
- **Filtrs var dzēst rindas tikai tad, kad tā komanda ir apstiprināta.** Filtra atlase attiecas arī uz paša filtra `match.patterns`, un viens satura trāpījums ir uzticamība `0.25`. Tāpēc līniju dzēšanas posmiem (`includePatterns` / `dropPatterns` / `collapsePatterns`) ir nepieciešama detektora ticamība `>= 0.5` vai paša filtra `commands` modelis, kas atbilst atklātajai komandai (`index.ts:258`, `filterLoader.ts:filterMatchesCommand`). Ja pierādījumi ir vājāki, filtrs joprojām nodrošina savus preserve/priority modeļus, tas vienkārši nevar neko izdzēst.
- **Vairāku failu rezultāti tiek izslēgti katram failam.** Rīka rezultāts, kas savieno vairākus failus (`--- path ---`, `=== path ===`, `<file path=...>`), tiek sadalīts segmentos, un katrs saglabā savu galveni un sava satura daļu, katram no kuriem ir savs kritumu skaits (`smartTruncate.ts:splitFileSegments`). Mazāk nekā divas galvenes nozīmē, ka nav sadalīta, tāpēc viena faila lasīšana nekad netiek pārveidota.
- **Lasījums, kas nav čaulas, netiek ierobežots vienam satura detektora trāpījumam.** Stila `read`/`glob`/`grep` rīkiem klasifikācijai ir nepieciešami divi saskaņoti satura modeļi, pirms tiek lietots vispārīgais line/char ierobežojums (`index.ts:isDocumentLikeRead`).

### Pareizas intensitātes izvēle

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

### Intensitātes konfigurēšana

**Kombinācija** (kombinētā konfigurācijā):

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

**Programmatiski** :

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) ir `CompressionEngine`, un tai nav `updateConfig` metodes. Tā vietā atjauniniet dzinēja konfigurāciju, izmantojot reģistra palīgu:

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### Efekta pārbaude

Izmantojiet** Pārbaudiet vārtus** (skatiet tālāk), lai pārliecinātos, ka filtrs ir drošs jūsu izvēlētajā intensitātē:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## Pielāgota filtra izstrāde (v3.8.16 +)

`engines/rtk/filters/` direktorijā ir** 49 + iebūvētais filtrs JSON faili** . Varat pievienot savu, lai saspiestu izvadi no pielāgotajiem rīkiem, uz kuriem neattiecas noklusējuma iestatījumi.

### Filtra shēma (Zod)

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

### Piemērs: Python Traceback filtrs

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

### Notiek pielāgoto filtru ielāde

Novietojiet failu atpazītā vietā:

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

Filtri tiek ielādēti automātiski startēšanas laikā, izmantojot `loadRtkFilters()` `open-sse/services/compression/engines/rtk/filterLoader.ts`. Iekrāvējs atklāj filtrus no:

- Iebūvētais katalogs: `open-sse/services/compression/engines/rtk/filters/`
- Lietotāju direktorijs: `~/.omniroute/rtk/filters/`
- Projekta direktorijs: `<project>/.rtk/filters/`

Lai programmatiski ielādētu filtrus:

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### Validācija

Filtri tiek pārbaudīti atbilstoši Zod shēmai slodzes laikā. Filtram ar sliktu struktūru neizdosies ielādēt un reģistrēt kļūdu:

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

Lai apstiprinātu visus instalētos filtrus, izsauciet `runRtkFilterTests()`, kas tiek eksportēts no `open-sse/services/compression/engines/rtk/verify.ts`.

### Labākā prakse

1. **Vienmēr iekļaujiet `tests[]`** — viņi pierāda, ka filtrs darbojas un novērš regresijas
2. **Izmantojiet `matchOutput` īssavienojumiem** — ja stāstu stāsta viena rinda, nomainiet visu bloku
3. **Dodiet priekšroku `keep` nevis `strip`** — skaidri noteikumi "vienmēr saglabāt" ir drošāki nekā "vienmēr noņemt"
4. **Pārbaudiet visus 3 intensitātes līmeņus** — `minimal` tikai paplašina rindas budžetu, tāpēc filtrs, kas izdzēš pārāk daudz, tur ir tikpat redzams; `aggressive` joprojām ir jāsaglabā kļūdas
5. **Izmantojiet `unless` lauku** — aizsargs īssavienojumi ar "neiedarbināt, ja ir X"

---

## Neapstrādātas izvades atkopšana un pārbaudes vārti

Kad RTK agresīvi saspiež izvadi, varat** atgūt oriģinālo tekstu** atkļūdošanai, pārbaudei vai atkārtošanai.

### Kā darbojas neapstrādātas produkcijas atkopšana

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

### Raw Output Storage iespējošana

**Pēc pieprasījuma** (kombinētā konfigurācijā):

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

**Noklusējums** : `rawOutput.enabled: false` (taupa krātuvi).

### Uzglabāšanas izmaksas

| Pēc pieprasījuma                     | 1 MB vāciņš  | 10 MB vāciņš  |
| ------------------------------------ | ------------ | ------------- |
| Vidējā saspiestā izvade              | ~ 5KB        | ~ 5KB         |
| Neapstrādāta produkcija ir saglabāta | ~ 50-500KB   | ~ 500KB-5MB   |
| Ar 1000 requests/day                 | 50-500MB/day | 500MB-5GB/day |

> **Ieteikums** : iespējot tikai neapstrādātu izvadi** atkļūdošanas sesijas** vai** izlases veida audits** , ne vienmēr ieslēgts.

### Oriģināla atgūšana

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

`pointerId` tiek atgriezta `CompressionStats.rtkRawOutputPointers[]` pēc saspiešanas. Funkcijas parakstu skatiet `open-sse/services/compression/engines/rtk/rawOutput.ts:102`.

### Pārbaudes vārti

The**RTK filtra pārbaude** (`open-sse/services/compression/engines/rtk/verify.ts`) pārbauda visus filtrus pret to `tests[]` un nodrošina pareizu darbību visos 3 intensitātes līmeņos.

**Zvaniet uz `runRtkFilterTests()`** lai veiktu verifikāciju:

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

**Ko tas apstiprina** :

1. Katrs filtrs tiek ielādēts un iziet shēmas validāciju
2. Katrs `tests[]` ieraksts rada paredzamo rezultātu
3. `minimal` intensitāte paplašina līnijas budžetu (x1,5), taču joprojām piemēro katru filtra posmu
4. `aggressive` intensitāte saglabā kļūdas, pārbaudes kļūmes un steka pēdas
5. Saspiestā izvade nekad nav lielāka par sākotnējo ievadi

- Avots: `open-sse/services/compression/engines/rtk/` (dzinēja moduļi plus `filters/`)

- **Pirms apvienošanas nomainiet filtru** — vienmēr nodrošina, ka testi ir izturējuši
- **Pēc RTK dzinēja jaunināšanas** — shēma var būt mainījusies
- **Periodiski uzraudzībā** — aizsargā pret dreifēšanu testa ķermeņos
- **Pievienojot jaunu tool/command saimi** — pierāda, ka jaunais filtrs darbojas

---

## Skatīt arī

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — Pilns kompresijas cauruļvada pārskats
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — Dzinēju reģistrs un iebūvētie dzinēji
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — Pielāgoti dzinēji, valodu pakotnes, sakrauti cauruļvadi
- Avots: `open-sse/services/compression/engines/rtk/` (dzinēja moduļi plus `filters/`)
