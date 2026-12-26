# RTK Compression (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

Az RTK-tömörítés az OmniRoute parancsérzékeny tömörítőmotorja terminál- és eszközkimenetekhez. Olyan kódolásiügynök-munkamenetekhez készült, amelyekben a kontextus növekedésének legnagyobb részét tesztnaplók, buildkimenetek, csomagkezelői zaj, shell-átiratok, Docker-kimenetek, git-kimenetek és veremkövetések okozzák.

Az RTK közvetlenül futtatható a `defaultMode: "rtk"` beállítással, vagy egy egymásra épülő feldolgozási folyamat első lépéseként, általában így:

```txt
rtk -> caveman
```

Ez a sorrend először a zajos gépi kimenetet tömöríti, majd lehetővé teszi, hogy a Caveman tömörítse a fennmaradó prózai szöveget.

Az upstream RTK `60-90%`-os megtakarításról számol be a parancskimeneteknél. A README mintamunkamenete
`~118,000` szabványos tokenről `~23,900` RTK-tokenre csökken, ami `79.7%`-os megtakarítás (`~80%`). Az OmniRoute
ezt az upstream átlagot használja a Caveman bemeneti tömörítésével kombinált megtakarítás kiszámításához:

```txt
RTK-átlag:       80% megtakarítás
Caveman-bemenet: 46% megtakarítás
Kombinált:       1 - (1 - 0.80) * (1 - 0.46) = 89.2% megtakarítás
Tartomány:       1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## Mit tömörít

A beépített katalógus jelenleg 56 szűrőt tartalmaz a következő kategóriákban:

| Kategória | Példák                                                               |
| --------- | -------------------------------------------------------------------- |
| `git`     | `git status`, `git branch`, `git diff`, `git log`                    |
| `test`    | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, Cargo tesztek         |
| `build`   | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx        |
| `package` | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler        |
| `shell`   | `ls`, `find`, `grep`, általános shell-naplók                         |
| `docker`  | `docker ps`, Docker-naplók                                           |
| `infra`   | Terraform, OpenTofu, `systemctl status`                              |
| `generic` | JSON-kimenet, veremnyomok (stack trace), általános kimeneti tartalék |

Az `open-sse/services/compression/engines/rtk/commandDetector.ts` fájlban található detektor a
szűrő kiválasztása előtt osztályozza a kimenetet. A szűrők parancsminta vagy kimeneti reguláris
kifejezés alapján is illeszkedhetnek, ha a parancsosztály önmagában nem elegendő.

## Szűrőfeloldás

Az RTK a következő sorrendben tölti be a szűrőket:

1. Projektszűrők a `.rtk/filters.toml` és `.rtk/filters.json` fájlokból, kizárólag megbízhatóként való megjelölés esetén.
2. Globális szűrők a `DATA_DIR/rtk/filters.toml` és `DATA_DIR/rtk/filters.json` fájlokból.
3. Beépített szűrők az `open-sse/services/compression/engines/rtk/filters/` könyvtárból.

Ugyanazon hatókörön belül az RTK TOML schema v1 szűrői elsőbbséget élveznek az OmniRoute JSON-szűrőivel szemben. A TOML
`match_command` kifejezéseinek ellenőrzése a parancstípus szerinti illesztés előtt történik, így egy importált, parancsspecifikus
szűrő felülírhat egy tágabb szűrőt az adott hatókörben. A projekthatókör a fájlformátumtól függetlenül továbbra is elsőbbséget
élvez a globális hatókörrel szemben.

A projektszűrők szándékosan bizalmi ellenőrzéshez kötöttek, mivel a reguláris kifejezéseket használó szűrők megváltoztathatják, hogyan jelenik meg az eszközkimenet
az ügynökök számára. A projektszűrő-fájl akkor kerül elfogadásra, ha a következők egyike teljesül:

- Az `rtkConfig.trustProjectFilters` értéke `true`.
- Az `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1` be van állítva.
- A `.rtk/trust.json` tartalmazza a projektszűrő-fájl megfelelő SHA-256-kivonatát.

Példa bizalmi fájlra:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

A kivonatok elkülönülnek: a `filtersSha256` a `.rtk/filters.json`, míg a `filtersTomlSha256`
a `.rtk/filters.toml` fájlt jelöli megbízhatóként. Bármelyik fájl szerkesztése csak a hozzá tartozó bizalmi bejegyzést érvényteleníti. A globális fájlokat
a rendszergazda telepíti, és ezek a globális szűrők meglévő bizalmi működését használják.

Az egyéni szűrők megadhatók egyetlen szűrőobjektumként vagy szűrőobjektumok tömbjeként. Az érvénytelen egyéni szűrőket
a rendszer kihagyja, és az `/api/context/rtk/filters` diagnosztikája jelenti őket. Az érvénytelen beépített szűrők azonnali hibát okoznak.

## RTK TOML-séma v1 kompatibilitás

Az OmniRoute képes az RTK TOML-séma v1 formátumát használó deklaratív szűrőfájlok elemzésére, ellenőrzésére, tesztelésére és telepítésére.
A támogatott mezők: `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty`, valamint a `[[tests.<filter>]]` beágyazott tesztek.
Az ismeretlen mezőket, az érvénytelen vagy nem biztonságos reguláris kifejezéseket, az egyidejű eltávolítási/megőrzési szabályokat, az 1 MiB-nál nagyobb fájlokat, valamint az ismeretlen szűrőkre mutató hivatkozásokat a rendszer elutasítja. Az a fájl, amelynek beágyazott tesztjei sikertelenek, vizsgálati célból ellenőrizhető, de nem telepíthető és nem tölthető be. Az egyéni fájlok betöltési hibái továbbra is nyitott hibakezelésűek: az érvénytelen fájlt a rendszer kihagyja, a többi szűrő pedig tovább működik.

Az OmniRoute az eszköz kimenetét azután kapja meg, hogy a kliens már rögzítette azt, ezért a `filter_stderr = true`
nem módosíthatja a folyamat kimenetének rögzítését. A mezőt a rendszer hatás nélküli műveletként elfogadja, az ellenőrzés pedig figyelmeztetést ad vissza.
Ezt szándékosan **RTK TOML-séma v1 kompatibilitásként** írjuk le, nem pedig az RTK futtatható állományával, a shell-hookokkal, a Rust-parancsimplementációkkal vagy a megbízhatósági tár elrendezésével való teljes kompatibilitásként.

Az irányítópult speciális RTK-nézete beillesztett vagy feltöltött TOML-t fogad el. Az ellenőrzés csak olvasási művelet.
A telepítés korlátozó jogosultságokkal, atomi módon írja ki a `DATA_DIR/rtk/filters.toml` fájlt, és újraindítás nélkül frissíti az aktív szűrőkatalógust. Egy meglévő fájl lecseréléséhez kifejezett `overwrite`
megerősítés szükséges, és a rendszer először létrehozza a `DATA_DIR/rtk/filters.toml.bak` fájlt.

## Szűrő DSL

A szűrők a [Tömörítési szabályok formátuma](./COMPRESSION_RULES_FORMAT.md) című dokumentumban ismertetett JSON-sémát használják.
A futtatókörnyezet a következő szakaszokat alkalmazza sorrendben:

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> sorok elvetése/bevétele
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

Fontos mezők:

| Mező                         | Rendeltetés                                                             |
| ---------------------------- | ----------------------------------------------------------------------- |
| `rules.stripAnsi`            | Terminálszín- és vezérlőszekvenciák eltávolítása az illesztés előtt     |
| `rules.filterStderr`         | Gyakori stderr-előtagok normalizálása az illesztés/szűrés előtt         |
| `rules.replace`              | Rendezett regex-helyettesítések alkalmazása                             |
| `rules.matchOutput`          | Tömör összegzés visszaadása, ha a kimenet ismert feltételre illeszkedik |
| `rules.matchOutput[].unless` | A rövidített feldolgozás kihagyása hiba-/meghiúsulási minta esetén      |
| `rules.dropPatterns`         | Zajos sorok eltávolítása                                                |
| `rules.includePatterns`      | Végrehajtható műveletet jelző sorok előnyben részesítése                |
| `rules.collapsePatterns`     | Ismétlődő, illeszkedő sorok összevonása                                 |
| `rules.deduplicate`          | Szűrőnként engedélyezhető: az egymást követő azonos sorok összevonása   |
| `rules.truncateLineAt`       | Unicode-biztos, soronkénti csonkolás                                    |
| `rules.onEmpty`              | Tartaléküzenet, ha minden sort kiszűrtek                                |
| `tests[]`                    | Az ellenőrzési kapu által használt beágyazott minták                    |

A beépített szűrőknek ajánlott beágyazott `tests[]` mintákat tartalmazniuk. Az egyéni szűrőknek is érdemes ilyeneket tartalmazniuk, különösen akkor, ha több projekt között vannak megosztva.

## Vonaldeduplikáció (két réteg)

RTK összecsukja az ismétlődő sorokat két független rétegben:

1. **Szűrőnkénti `deduplicate` (opt-in, alapértelmezett `false`).** A szűrő beállíthatja, hogy `rules.deduplicate: true` összecsukja az egymást követő ismétlődő sorokat _a szűrő illesztett kimenetén_ belül, a csonkítás előtt. Ez a `lineFilter.ts` n belül fut. A régebbi szűrők esetében ez automatikusan engedélyezve van, ha a szűrő meghatározza `collapsePatterns`. Séma: `deduplicate: z.boolean().default(false)` in `open-sse/services/compression/engines/rtk/filterSchema.ts`.
2. **Motorszintű `deduplicateThreshold` (alapértelmezett `3`).** Miután az összes szűrő lefutott, a motor összecsukja `>= deduplicateThreshold` azonos sorokat a teljes eredményben (`deduplicateRepeatedLines`, `engines/rtk/index.ts`-ben alkalmazva). Normalizáláskor az érték 2–100 között van.

A szűrőnkénti áthaladás fut először (a szűrőn belül), a motorszintű áthaladás fut utoljára (az egyesített kimenet felett), így a kettő kettős számlálás nélkül áll össze.

## Sorok csoportosítása (`enableGrouping`)

Ha az `rtkConfig.enableGrouping` értéke `true` (alapértelmezett értéke `false`), az RTK egy további `groupSimilarLines` menetet futtat a deduplikálás utáni eredményen, amely összevonja a _közel azonos_ (nem bájtról bájtra megegyező), egymást követő sorok sorozatait. Az `rtkConfig.groupingThreshold` (alapértelmezett értéke `3`) a csoportosítást kiváltó minimális sorozathossz. Ez a `deduplicateThreshold` strukturális megfelelője: a deduplikálás a pontos ismétlődéseket, a csoportosítás pedig az „azonos alakú, kis eltéréseket tartalmazó” sorokat kezeli. Mindkét jelző a `key_value` táblában tárolt `rtkConfig` JSON része (lásd fent a Konfiguráció című részt), így a beállítás az újraindítások után is megmarad.

## Strukturális megjelenítők (opt-in)

Az eszköz eredményét össze lehet foglalni a formátumával, nem pedig a szűrőkkel. Ez alapértelmezés szerint ki van kapcsolva, és mindenre szüksége van: a `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` szolgáltatásjelző (lásd: [Feature Flags](../reference/FEATURE_FLAGS.md) ), `rtkConfig.enableRenderers: true`, `rtkConfig.applyToToolResults: true` és egy olyan kérés, amelynek a tömörítési házirendje megengedi RTK (a `safe` kérés soha nem futja RTK, tehát soha nem éri el ezt az utat). Ha bármelyik ki van kapcsolva, a kimenet bájtban megegyezik az örökölt csővezetékkel. A zászló kérésenként egyszer kerül kiolvasásra a tömörítés belépési pontján, és a kéréssel együtt eljut a memorandum kulcshoz és a tömörítési dolgozóhoz; `stepConfig` ből nem állítható be.

Az első formátum egy egységes `git diff` (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`). Megtart minden fájlfejlécet, jelentős metaadatokat (létrehozott, törölt, átnevezett, másolt és módosult fájlokat), minden darab fejlécet és minden módosított sort, hozzáad egy fájlonkénti `# +N -M` számot a teljes bemenetből, és eldobja a blob-azonosítókat és a változatlan kontextust. A kiszállítás `engines/rtk/renderers/structural.ts` él:

- Az eredeti kimeneten fut, minden szűrő, dedup vagy csonkítás előtt. Az elfogadott összegzés egyenesen a token elszámoláshoz és a nyers kimenet megtartásához vezet.
- A formátum a korrelált shell parancsból (`git diff` / `git show`) származik, ha van ilyen, egyébként az első sorban lévő diff aláírásból. A nem shell-eszközök, segédszöveg- és kódblokkok itt soha nem kerülnek átirányításra, egy kivétellel: a natív `Grep` eszköz (lásd alább a „Keresési találatok”), amely az eszköz neve alapján van kiválasztva; a választörzsben csak egy alkalmas `local_shell_call_output`. Anthropic `tool_result` `is_error: true` jelzésű vagy `cache_control` hordozó blokkok érintetlenül kerülnek vissza, mint korábban.
- Olyan felismert különbséget ad vissza, amelyet nem lehet hűen összefoglalni** változatlan** : kombinált (összevont) különbségek, ütközésjelzők, bináris szakaszok (`Binary files … differ`, `GIT binary patch`), darabok, amelyeknek a deklarált sorszáma nem egyezik, szódiff kimenet (`--word-diff`, `--color-words` vagy egy darab, amelynek sora nem változott), csonka szakaszok vagy záró szöveg. Ugyanez vonatkozik arra az esetre is, ha az összegzés meghaladja `maxLinesPerResult` / `maxCharsPerResult` ( `effectiveMaxLines` intenzitás-skálázása után, amely soha nem megy egy sor alá, tehát a `0` `maxLinesPerResult` itt is egysoros költségvetés, pontosan úgy, mint az örökölt útvonalon), vagy nem kisebb tokenben.
- Elemzési plafon: 512 KiB, 8192 sor vagy 16 KiB (UTF-8 byte) bevitele egy sorban kihagyja az elemzőt, és a régi RTK használja; a `rtk:structural:over-budget` szabály rögzítve van, így az előfordulás mérhető.
- A parancsnak megfelelő projekt vagy globális szűrő, bármely kifejezetten engedélyezett szűrő, vagy az egyező szűrő kifejezetten le van tiltva, megtartja az örökölt elérési utat. A `rtkConfig.renderers` engedélyezési listát a formátumnévvel (`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`, `aws`, a tesztkimenet futtatói neve és az alábbi listaformátumok) egyeztetjük.

### Fájl listák

`engines/rtk/renderers/fileListing.ts` összefoglalja a könyvtár- és fájllistákat. Minden név és út megtartva; csak azok az oszlopok kerülnek ki, amelyek nem tartalmaznak elérési utat. Az engedélyezési listák nevei zárójelben.

| Forrás (`rtkConfig.renderers` név)              | által elismert                                                                                                                                                            | Összegzés                                                                                                                                                                                                                                                                                                                  |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ls -l` (`shell-ls`)                            | korrelált parancsot egy `l` tartalmazó rövid opciófürttel                                                                                                                 | `total` sor, majd `mode size name` bejegyzésenként (a szimbólumhivatkozások megtartják `name -> target`). A linkek száma és dátumai elvehetők; minden sorban azonos owner/group egy `owner:group` sor lesz, különben bejegyzésenként marad.                                                                                |
| `find` (`shell-find`)                           | korrelált parancs                                                                                                                                                         | Az elérési utak könyvtár szerint csoportosítva `dir/ (N)` plusz az N behúzott névvel, az első megjelenés sorrendjében. A 3-nál kevesebb bejegyzést tartalmazó könyvtár a teljes elérési utat megtartja.                                                                                                                    |
| `tree` (`shell-tree`)                           | korrelált parancs, vagy (nincs parancs) egy gyökérsor, egy összekötő a 2. sorban és egy lábléc, amelynek száma megegyezik                                                 | Szintenként két szóköz karakterek rajzolása helyett (Unicode, ASCII és szóköz nélküli elrendezések), `/` a gyermekeket tartalmazó könyvtár után, a lábléc szó szerint megmarad.                                                                                                                                            |
| Natív `Glob` és címtárlisták (`native-listing`) | az eszköz neve `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` vagy `dir` (bármilyen eset) | Soronként egy útvonal, opcionálisan egy `Found N files` fejléc mögött, amelynek a számnak meg kell egyeznie. Csoportosítva, mint `find` esetében, de az elérési utak futása véget ér, amikor a könyvtár megváltozik, mert a Glob eredmény sorrendje értelmes. A `tool_result` / tool üzenet borítékát soha nem érinti meg. |

A listing is returned **unchanged** when any line is not classified: a diagnostic (`find: …: Permission denied`, `ls: cannot open …`), a truncation note, search matches (`path:12:text`), a wrong `Found N` or tree footer count, mixed CRLF/LF endings (a lone CR may be part of a name), or an option that changes the layout (`ls -i`/`-R`/`--full-time`, `find -exec` /`-printf`/`-print0`/`-ls`, `tree -f`/`-F`/`-s`/`-J`). CRLF listings are read and summarised with LF. `ls` without `-l`, a pipe into anything but `head`/`tail`/`sort`/`uniq`/`cat` and a `find` or `ls` result with no correlated command stay on the legacy path. Without a saving in tokens, or above the RTK line and character limits, the original is kept as well.

### Találatok keresése (`rg`, `grep`, `ag`, natív `Grep`)

`renderSearchMatches` (`renderers/searchMatches.ts`, formátum `shell-grep`) összefoglalja a tartalom módú keresési kimenetet, ahol minden sor `path:line:text` (`rg -n`, `grep -rn`). Fájlonként az első megtekintés sorrendjében megtartja az elérési utat, a találatok teljes számát, az első öt egyezést szó szerint (a sorszámmal együtt) és a `(+N omitted)` számot; egy egysoros `N matches in M files` fejléc nyitja meg az összefoglalót. A parancsot a rendszer a korrelált shell-hívásból ismeri fel (`rg`, `grep`, `ag`), és a kimenetnek is meg kell nyílnia egyezési listának megfelelően, különben az örökölt elérési út fut. `rg` és `grep` esetén a parancsnak sorszámokat is kell kérnie (`-n`, `--line-number`, `--vimgrep`; `-n` / `-N` / `--no-line-number` közül az utolsó nyer): ezek nélkül a numerikus előtag fájltartalom, nem hely, így a kimenet változatlan formában jön vissza.

A natív `Grep` eszközt az eszköz neve (kis- és nagybetű nem érzékeny) irányítja `NATIVE_TOOL_ROUTES` keresztül `structural.ts`-ben, mivel RTK soha nem futtat shell-szűrőket nem shell-eszközökön. A tartalommódú kimenet összefoglalása ugyanúgy történik; egy opcionális `Found N matches` fejléc és egy `[Showing results with pagination = …]` lábléc szó szerint megmarad, így a boríték megmarad. `files_with_matches`, count és "nincs egyezés" kimenetek nem úgy nyílnak meg, mint egy találati lista, és az örökölt útvonalon maradnak.

A megjelenítő érvényesíti a teljes listát, és elutasítja az első olyan sort, amely nem fér bele: környezeti sor (`path-12-text`) vagy `--` elválasztó, `Binary file … matches` figyelmeztetés, I/O hiba, például `rg: … No such file or directory`, üres sor, nem numerikus sormező vagy kétértelmű kettőspontot tartalmazó útvonal ( Windows meghajtó útvonal). Az érvényesen kezdődő és ismeretlen sorral végződő listát ezért a rendszer teljes egészében adja vissza, soha nem részleges számmal.

### Git állapot (`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, formátum `git-status`) csak a szöveges v1 alakzatot fogadja el: egy opcionális `## branch` sort, majd `XY path` bejegyzéseket. Szó szerint megtartja az elágazást, és felosztja a bejegyzéseket `staged`, `unstaged`, `unmerged`, `untracked` és `ignored` részekre, mindegyiknek a teljes összegével. Mindkét tengelyen megváltozott fájl (`MM`) mindkettő alatt megjelenik, mindegyik tengely betűjelével; az átnevezések és a másolatok mindkét oldalt megtartják (`R old.ts -> new.ts`). A szakaszos, rendezetlen és össze nem vont bejegyzések teljes listája; a követetlen és figyelmen kívül hagyott fájlok könyvtár szerint vannak csoportosítva, összesen és az első három nevükkel. Az idézett elérési utak (szóközöket vagy speciális bájtokat tartalmazó nevek) írásban vannak felsorolva, soha nem csoportosítva.

A parancsnak ezt a formátumot kell kérnie (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); az ember által olvasható `git status` az örökség útján marad. `-z` kimenet (NUL elválasztva), porcelán v2, színkódok, ismeretlen állapotbetűk, átnevezés mindkét oldal nélkül, egy `##` sor az első vagy bármely kósza sor után: `-z` és a v2 csak a parancsból ismerhető fel, így soha nem érnek el egy csonkolószűrőt.

### Tesztfutó kimenet (Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) egy bizonyíthatóan sikeres próbaüzemet foglal össze. A formátum nevét a korrelált parancs adja (`vitest`, `jest`, `pytest`, `npx`, `pnpm exec`, `yarn`, `python -m` és `uv run` mögött is); egy csomagszkript, például `npm test` csak akkor irányít, ha maga a kimenet azonosítja a futót. Parancs nélkül semmi sem sejthető. A `rtkConfig.renderers` engedélyezési listák nevei `test-vitest`, `test-jest` és `test-pytest`, az elfogadott összegzés pedig `rtk-render:test-summary` címkével van ellátva .

- **Tartotta:** a futó saját végösszegei (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` és a végső `N passed, M skipped in Xs` sor), egy soros jegy mögött a kihagyott sorok számával. A fájlonkénti, tesztenkénti és folyamatponti sorok átadása kimarad.
- **Az osztályozás szigorú.** A kimenet ANSI kódok eltávolításával kerül beolvasásra (az összefoglaló nem tartalmaz egyet sem), és minden nem üres sornak olyannak kell lennie, amelyet a futó kinyomtat az áthaladó futáshoz. A futók számlálásának meg kell egyeznie egymással (a deklarált összegek megegyeznek az eredménnyel) és a haladási vonalakkal (pytest pontok és `PASSED` sorok a végső számokhoz képest, Vitest és Jest fájlonkénti sorok a fájl- és csomagszámokhoz képest), és jelen kell lennie a végső összegzésnek. `failed: 0` / `0 failed` elfogadott; nulla feletti hiba vagy hibaszám nem. `renderTestGreen` (`hasFailureSignal`) hibavédői átfutnak a megtartott vonalakon.
- **Minden mást egészben visszaküldenek** , amelyet nem adnak át az örökölt szűrőknek: hiba, pillanatkép diff vagy verem nyomkövetése, konzol vagy `stdout |` blokk, pytest figyelmeztetések, lefedettségi táblázatok, hiányzó vagy csonka összefoglaló, bőbeszédű Jest címsorok, xdist vagy watch-mode kimenet, terminál újrarajzolási kódjai (kurzormozgás, vegyes számláló formátum, nem adnak össze számlálót, vagy nem adnak össze számlálót.
- A fenti elemzési plafon feletti bevitel továbbra is az örökölt RTK használja (a plafon feletti tesztparancs rögzíti `rtk:structural:over-budget`).

**Ismételt naplók** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`, formátum neve `docker-logs`). A formátum csak a korrelált parancsból származik. A megjelenítő összecsukja a bájt-azonos, egymást követő és rutinszerű `>= 3` sorok sorozatát ( `TRACE`, `DEBUG`, `INFO`, `NOTICE` szintek, opcionális írási előtaggal és időbélyeggel) az első sorba, valamint `[N repetições omitidas]`-be, ahol `N` a kiesett sorok száma. A futtatásokat ugyanazzal a segédprogrammal számolja, amelyet a régi deduplikátor (`identicalRunLength`) használ, és amelynek kimenete változatlan. Minden más szó szerint és sorrendben másolásra kerül: diagnosztikai szintek (`WARN`, `ERROR`, `FATAL`, ...) még ismétlés esetén is, rutinsorok, amelyek megemlítenek egy hibás szót a megosztott súlyossági szótárból, vagy eredményt hordoznak (`started`, `finished`, `listening`, ...), folytatásos sorok, rekordok (rekordok) és üres keretek. folytatási sorok. Két, bármely más vonallal elválasztott sorozatot külön számolunk. Az a bemenet, amely már tartalmaz egy kihagyásjelző alakú sort, nem egyértelmű, és változatlan formában kerül visszaadásra, akárcsak minden olyan szöveg, amelynél nincs összecsukható futás.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) compacts one indented JSON document. It validates the whole text with `JSON.parse` and then removes only the whitespace between tokens (space, tab, CR, LF) with a linear string-aware scan, so the output is not a re-serialisation: key order, duplicate keys, number lexemes (`9007199254740993`, `1.50`, `1E+400`) and string escapes come out byte-for-byte as they went in, and whitespace inside strings is kept.

- Útválasztás: a korrelált parancsnak `jq`, `cat <file>.json` vagy `aws` kell lennie `--output` jelző vagy `--output json` nélkül (a többi `--output` az örökölt útvonalon marad). A szövegnek `{` vel vagy `[` kell kezdődnie. A parancs nélküli hívás soha nem kerül átirányításra JSON. A `rtkConfig.renderers` engedélyezési lista megegyezik `json-output` `jq`/`cat` hez és `aws` `aws` hoz, ugyanazokat a neveket, amelyeket az örökölt detektor is használ.
- A már kompakt JSON, vagy olyan dokumentum jelenik meg, amelyen nincs szóközök** változatlan** . Nincs mintavételi vagy kihagyási mód.
- Az olyan szöveg, amely nem pontosan egy érvényes dokumentum (csonka, vessző, több összefűzött dokumentum, záró szavak), változatlan formában jelenik meg.
- A `maxCharsPerResult` nem illeszkedő tömörített dokumentumot a rendszer változatlanul adja vissza, mint bármely más formátum esetében.
- Az elemzési plafonon (512 KiB, 8192 sor, 16 KiB egy sorban) bemenet a régi RTK megy anélkül, hogy az elemzőt meghívnák (`rtk:structural:over-budget`).
- Ha a szerkezeti elérési út be van kapcsolva, JSON ra irányított hívás már nem éri el a régi `structured-table` renderelőt: a JSON objektumok tömbjét minden sorral és oszloppal tömörítik, vagy érintetlenül hagyják, ahelyett, hogy táblázatba vágnák. A tábla renderer változatlan, és továbbra is minden más esetet kiszolgál (megjelölés kikapcsolva, költségvetést meghaladó bevitel, más parancs).

## Kódmegjegyzések eltávolítása (`stripCodeComments` / `preserveDocstrings`)

Ha az `rtkConfig.applyToCodeBlocks` engedélyezve van, az RTK a körülhatárolt kódblokkokból is eltávolíthatja a megjegyzéseket:

- `stripCodeComments` (alapértelmezett értéke `false`) — külön engedélyezendő. Ha az értéke `true`, az RTK eltávolítja a megjegyzéseket a JavaScript- és TypeScript-kódblokkokból. Korábban a jelző értékét beolvasták, de soha nem alkalmazták, ezért az alapértelmezett beállítás továbbra is a „megőrzés”, elkerülve ezzel egy észrevétlen éles környezeti változást.
- `preserveDocstrings` (alapértelmezett értéke `true`) — a megjegyzések eltávolításakor a JSDoc/`/** … */` blokkmegjegyzések megmaradnak (az általuk hordozott API-dokumentáció többet ér az általuk elfoglalt bájtoknál). Ezek eltávolításához állítsa `false` értékre.

A megjegyzések eltávolítása az `open-sse/services/compression/engines/rtk/codeStripper.ts` fájlban van megvalósítva. A **TypeScript-elemzőt** használja (nem reguláris kifejezést), így a karakterlánc-, sablon- és reguláriskifejezés-literálokat soha nem téveszti össze megjegyzésekkel, JSX észlelésekor pedig teljesen megszakítja a műveletet (így a JSX-kifejezéstárolók megjegyzései soha nem sérülnek). A megjegyzések eltávolítása jelenleg **csak JavaScriptre és TypeScriptre** vonatkozik — az eltávolító `CodeLanguage` halmazában szereplő más nyelveknél (Python, Rust, Go, Ruby, Java) az üres sorok és a térközök összevonása megtörténik, de a megjegyzések eltávolítása nem. Az eltávolítást végző kódblokkfuttatás az `rtk:code-strip` címkét kapja a `rulesApplied` mezőben.

> **Megjegyzés — a GCF / táblázatos kódolás külön motor.** Az RTK **nem** tartalmazza a „GCF”
> (Graph Compact Format) táblázatos/oszlopalapú JSON-kódolót. Ez a kódoló — amely egy régebbi
> `omni-tabular` kódolót váltott fel — a **headroom** motorban található
> (`open-sse/services/compression/engines/headroom/`, a beágyazott kodekkel a
> `headroom/gcf/` alatt). Nem kapcsolódik az itt dokumentált RTK-szűrőfolyamathoz.

## Konfiguráció

A globális beállítások a `/api/settings/compression` végponton keresztül érhetők el. Az RTK-specifikus beállítások szintén
elérhetők az `/api/context/rtk/config` végponton keresztül.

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

Az `enabledFilters` és a `disabledFilters` szűrőazonosítókat használ, például `test-vitest` vagy `git-diff`.

Az `rtkConfig` teljes szerkezetét az `RtkConfig` / `DEFAULT_RTK_CONFIG` határozza meg az
`open-sse/services/compression/types.ts` fájlban. A teljes objektum egyetlen JSON-értékként marad meg
az SQLite `key_value` táblájában a `namespace = "compression"`, `key = "rtkConfig"`
értékek alatt (`src/lib/db/compression.ts`), és beolvasáskor a `normalizeRtkConfig` normalizálja. Így az alábbi
összes mező — beleértve az `enableGrouping`, `groupingThreshold`, `stripCodeComments` és `preserveDocstrings` mezőket —
ugyanazon tárolón keresztül járja meg az oda-vissza utat, és újraindítás után is megmarad.

| Kulcs                  | Alapértelmezés | Rendeltetés                                                                                          |
| ---------------------- | -------------- | ---------------------------------------------------------------------------------------------------- |
| `deduplicateThreshold` | `3`            | Teljes motorra érvényes: az összevonandó egymást követő azonos sorok minimális száma (2–100 között)  |
| `enableGrouping`       | `false`        | Opcionális: a közel azonos, egymást követő sorok sorozatainak összevonása                            |
| `groupingThreshold`    | `3`            | A csoportosítást kiváltó, egymást követő hasonló sorok minimális száma                               |
| `stripCodeComments`    | `false`        | Opcionális: megjegyzések eltávolítása az elkerített kódblokkokból (az `applyToCodeBlocks` szükséges) |
| `preserveDocstrings`   | `true`         | Megjegyzések eltávolításakor a JSDoc-/`/** … */`-blokkok megőrzése                                   |

## API

| Útvonal                            | Metódus | Rendeltetés                                            |
| ---------------------------------- | ------- | ------------------------------------------------------ |
| `/api/context/rtk/config`          | GET     | Az RTK-konfiguráció beolvasása                         |
| `/api/context/rtk/config`          | PUT     | Az RTK-konfiguráció frissítése                         |
| `/api/context/rtk/filters`         | GET     | A szűrőkatalógus és a betöltési diagnosztika listázása |
| `/api/context/rtk/import`          | POST    | RTK TOML v1 sémafájlok ellenőrzése vagy telepítése     |
| `/api/context/rtk/test`            | POST    | Az RTK-tömörítés előnézete egy szöveges adatcsomaghoz  |
| `/api/context/rtk/raw-output/[id]` | GET     | A megőrzött, kitakart nyers kimenet beolvasása         |
| `/api/compression/preview`         | POST    | Bármely tömörítési mód előnézete                       |

RTK tesztadatcsomag:

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Tömörítési előnézet adatcsomagja:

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

A felügyeleti útvonalakhoz az irányítópult felügyeleti hitelesítése vagy a megfelelő API-kulcs-szabályzat szükséges.

RTK TOML-ellenőrzési adatcsomag:

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

Az ellenőrzött fájl globális telepítéséhez használja az `"action": "install"` értéket. Az `"overwrite": true` beállítást csak
egy meglévő globális fájl lecserélésének áttekintése és megerősítése után adja hozzá.

## Nyers kimenet helyreállítása

Az RTK általában csak tömörített szöveget ad vissza. Hibakereséshez a `rawOutputRetention` megőrizheti a kitakart
nyers kimenetet:

| Érték      | Viselkedés                                                    |
| ---------- | ------------------------------------------------------------- |
| `never`    | Nem őrzi meg a nyers kimenetet                                |
| `failures` | Csak a valószínűsíthetően hibás kimenetet őrzi meg            |
| `always`   | Minden tömörített RTK-nyerskimenetet megőriz a kitakarás után |

A megőrzött fájlok ide kerülnek:

```txt
DATA_DIR/rtk/raw-output/
```

A bizalmas adatok a tartós tárolás előtt kitakarásra kerülnek, beleértve a gyakori bearer tokeneket, API-kulcsokat, Slack-tokeneket,
AWS-hozzáférési kulcsokat, valamint az értékadás jellegű `token=...`, `secret=...`, `password=...` értékeket. Az analitika
csak a mutató azonosítóját, a méretet és a hash metaadatait tárolja.

## Ellenőrzési kapu

A célzott ellenőrzési kapu a beépített inline szűrőteszteket külső parancsok meghívása nélkül futtatja:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

A szélesebb körű RTK-kapu:

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Kiadás előtt futtasd a széles körű tömörítési kaput:

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## Az RTK kibővítése

1. Adj hozzá vagy frissíts egy szűrőket tartalmazó JSON-fájlt.
2. Adj meg legalább egy olyan `tests[]` mintát, amely igazolja a fontos működést.
3. Új parancscsaládokhoz adj hozzá egy tesztadatot a `tests/unit/compression/fixtures/rtk/` alatt.
4. Új kimeneti osztály bevezetésekor egészítsd ki a parancsészlelés lefedettségét.
5. Futtasd az ellenőrzési és a szélesebb körű RTK-kapukat.
6. Ha a szűrő projektlokális, véglegesítsd a `.rtk/filters.json` fájlt, és csak felülvizsgálat után frissítsd a `.rtk/trust.json` fájlt.

---

## Intenzitási szintek (v3.8.16 +)

RTK támogatja** 3 intenzitási fokozat** hogy a kompromisszum között** kompressziós agresszivitás** és** biztonság** . A szintet a motor konfigurációjában `config.intensity` vel lehet beállítani.

### A 3 szint

| Szint                        | Költségvetési sor (`maxLinesPerResult` x) | Feje/farka megtartva | Jelképes megtakarítás | Kockázat        | A legjobb                                   |
| ---------------------------- | ----------------------------------------- | -------------------- | --------------------- | --------------- | ------------------------------------------- |
| `minimal`                    | x1.5 (180 sor az alapértelmezett 120-nál) | 24 / 24              | ~20-40%               | Nagyon alacsony | Produkció kritikus kontextussal             |
| `standard` (alapértelmezett) | x1 (120 sor)                              | 24 / 24              | ~50-70%               | Alacsony        | Napi kódolási munkamenetek                  |
| `aggressive`                 | x0,5 (60 sor)                             | 16 / 16              | ~70-90%               | Közepes         | Hosszú munkamenetek, maximális megtakarítás |

Az intenzitás csak a**line/char költségvetés** . Ez nem egy biztonsági kapcsoló: minden szűrőfokozat minden szinten fut, így `minimal` továbbra is eldobja a szűrő `dropPatterns` egyezésének megfelelő sorokat, és továbbra is alkalmazza `includePatterns`.

### Ahol a csonkítás történik

A költségvetés kiszámítása `open-sse/services/compression/engines/rtk/index.ts:573` ban (`effectiveMaxLines`), `maxLinesPerResult` / `maxCharsPerResult` -re van méretezve a hívás helyén (`index.ts:369-374`), és `smartTruncate()` (`engines/rtk/smartTruncate.ts`) kényszeríti ki:

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

Mind a** fej** és** farok** az egyes szakaszokat megőrzik; a középső tartalom kiesik, amikor a csonkítás beindul. A súlyossági vonalak és a szűrő `preserve.*Patterns` -jának megfelelő vonalak ezeken a szeleteken kívül maradnak, és a `[rtk:truncated N lines]` jelölőt a char pass után újraszámolja, így a szövegben szereplő szám mindig megegyezik azzal, ami hiányzik.

### Ami marad, vs. ami kimarad

| Tartalom                           | minimális     | standard      | agresszív     |
| ---------------------------------- | ------------- | ------------- | ------------- |
| Hibák / veremnyomok                | ✅ megőrizve  | ✅ megőrizve  | ✅ megőrizve  |
| Vizsgálati hibák                   | ✅ megőrizve  | ✅ megőrizve  | ✅ megőrizve  |
| Építési hibák                      | ✅ megőrizve  | ✅ megőrizve  | ✅ megőrizve  |
| Sikeres teszt (bőbeszédű)          | ✅ megőrizve  | 🟡 összeesett | 🟡 összeesett |
| Rutin kimenet (információs naplók) | 🟡 összeesett | 🟡 összeesett | ❌ leesett    |
| Haladásjelző sávok                 | 🟡 összeesett | ❌ leesett    | ❌ leesett    |
| Banner / ASCII art                 | 🟡 összeesett | ❌ leesett    | ❌ leesett    |

### A vonal szakaszainak garanciái

- **Az eredményvonalak túlélik.** Egy kilépési állapotsor (`exit code 0` / `exit code 1`), egy nagybetűs állapotjogkivonat, például azok, amelyeket a szkriptek kinyomtatnak egy sikeres ellenőrzéskor, és a folyamat saját `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]` jelölői mentesülnek `dropPatterns` alól, mindig `includePatterns` tartja meg őket, és soha nem csukják össze `severityVocabulary.ts:isOutcomeLine`, `lineFilter.ts`. A bőbeszédű tesztenkénti sorok ( `ok`-ra végződő tesztenkénti sor vagy egy tesztfájlt elnevező `PASS` sor) továbbra is eldobhatók: erre valók a jest/cargo include listák.
- **A szűrő csak akkor tud sorokat törölni, ha a parancsot megerősítik.** A szűrő kiválasztása szintén a szűrő saját `match.patterns` értékére esik vissza, és az egyik tartalomtalálat a bizalom `0.25`. A vonaltörlési szakaszokhoz (`includePatterns` / `dropPatterns` / `collapsePatterns`) ezért `>= 0.5` detektor megbízhatóságra vagy a szűrő saját `commands` mintájára van szükség, amely megfelel az észlelt parancsnak (`index.ts:258`, `filterLoader.ts:filterMatchesCommand`). Gyengébb bizonyítékok esetén a szűrő továbbra is hozzájárul preserve/priority mintáihoz, egyszerűen nem tud semmit törölni.
- **A többfájlos eredményeket fájlonként kizárják.** A több fájlt (`--- path ---`, `=== path ===`, `<file path=...>`) összefűző eszközeredmény szegmensekre van felosztva, és mindegyik megtartja a saját fejlécet, valamint a saját tartalom egy szeletét, mindegyiknek saját drop count (`smartTruncate.ts:splitFileSegments`) van. Kettőnél kevesebb fejléc azt jelenti, hogy nincs felosztás, így az egyfájlos olvasás soha nem formálódik át.
- **A nem shell-olvasást egyetlen tartalomérzékelő találatnál sem korlátozzák.** `read`/`glob`/`grep` stílusú eszközök esetében az osztályozáshoz két egymáshoz igazított tartalommintára van szükség, mielőtt az általános line/char sapkát (`index.ts:isDocumentLikeRead`) alkalmazná.

### A megfelelő intenzitás kiválasztása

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

### Az intenzitás beállítása

**Kombinált** (kombi konfigban):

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

**Programozottan** :

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) egy `CompressionEngine`, és nincs `updateConfig` metódusa. Ehelyett frissítse a motor konfigurációját a rendszerleíró adatbázison keresztül:

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### A hatás ellenőrzése

Használja a** Kapu ellenőrzése** (lásd alább), hogy megbizonyosodjon arról, hogy a szűrő biztonságos-e a választott intenzitáson:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## Egyéni szűrőfejlesztés (v3.8.16 +)

A `engines/rtk/filters/` könyvtár tartalmazza** 49 + beépített szűrő JSON fájl** . Hozzáadhat sajátot, hogy tömörítse a kimenetet olyan egyéni eszközökből, amelyekre nem vonatkoznak az alapértelmezett beállítások.

### Szűrőséma (Zod)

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

### Példa: Python Traceback Filter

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

### Egyéni szűrők betöltése

Helyezze a fájlt egy felismert helyre:

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

A szűrők indításkor automatikusan betöltődnek `open-sse/services/compression/engines/rtk/filterLoader.ts` ben lévő `loadRtkFilters()` n keresztül. A betöltő a következő szűrőket fedezi fel:

- Beépített katalógus: `open-sse/services/compression/engines/rtk/filters/`
- Felhasználói címtár: `~/.omniroute/rtk/filters/`
- Projektkönyvtár: `<project>/.rtk/filters/`

A szűrők programozott betöltése:

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### Érvényesítés

A szűrőket betöltéskor a Zod séma ellenőrzi. A rossz szerkezetű szűrő betöltése és hibanaplózása nem sikerül:

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

Az összes telepített szűrő érvényesítéséhez hívja `runRtkFilterTests()`, amely `open-sse/services/compression/engines/rtk/verify.ts` ből van exportálva.

### Legjobb gyakorlatok

1. **Mindig tartalmazza `tests[]`** — bizonyítják a szűrő működését és megakadályozzák a regressziót
2. **Használja `matchOutput` -t rövidzárlatokhoz** — ha egyetlen sor meséli el a történetet, cserélje ki az egész blokkot
3. **Inkább `keep` `strip` helyett** — explicit "mindig megőrizni" szabályai biztonságosabbak, mint a "mindig eltávolítani" szabályok
4. **Tesztelje mind a 3 intenzitási szinten** — `minimal` csak a sor költségvetését bővíti, így a túl sokat törlő szűrő ott is látható; `aggressive` továbbra is meg kell őriznie a hibákat
5. **Használja a `unless` mezőt** — őr rövidzárlatok a "ne triggerelje, ha X jelen van" felirattal

---

## Nyers kimenet helyreállítása és kapu ellenőrzése

Ha RTK agresszíven tömöríti a kimenetet, akkor megteheti** visszaállítani az eredeti szöveget** hibakereséshez, ellenőrzéshez vagy újrajátszáshoz.

### Hogyan működik a nyers kimenet helyreállítása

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

### Nyers kimeneti tárolás engedélyezése

**Kérésre** (kombi konfigban):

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

**Alapértelmezett** : `rawOutput.enabled: false` (tárhelyet takarít meg).

### Tárolási költség

| Kérésre                    | 1 MB kapacitás | 10 MB kapacitás |
| -------------------------- | -------------- | --------------- |
| Átlagos tömörített kimenet | ~ 5KB          | ~ 5KB           |
| Nyers kimenet tárolva      | ~ 50-500KB     | ~ 500KB-5MB     |
| 1000 requests/day          | 50-500MB/day   | 500MB-5GB/day   |

> **Ajánlás** : Csak a nyers kimenet engedélyezése** hibakereső munkamenetek** vagy** mintavételes ellenőrzés** , nem mindig bekapcsolva.

### Az eredeti visszaállítása

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

A `pointerId` `CompressionStats.rtkRawOutputPointers[]` -ben kerül visszaadásra tömörítés után. Lásd `open-sse/services/compression/engines/rtk/rawOutput.ts:102` a függvény aláírását.

### Az Ellenőrző kapu

A**RTK szűrő ellenőrzése** (`open-sse/services/compression/engines/rtk/verify.ts`) ellenőrzi az összes szűrőt `tests[]` vel szemben, és biztosítja a viselkedés helyességét mindhárom intenzitási szinten.

**Hívd `runRtkFilterTests()`** az ellenőrzés futtatásához:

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

**Amit érvényesít** :

1. Minden szűrő betöltődik, és átmegy a séma ellenőrzésén
2. Minden `tests[]` bejegyzés a várt kimenetet produkálja
3. `minimal` intenzitás növeli a sor költségvetését (x1,5), de továbbra is minden szűrőfokozatot alkalmaz
4. `aggressive` intensity megőrzi a hibákat, a teszthibákat és a veremnyomokat
5. A tömörített kimenet soha nem nagyobb, mint az eredeti bemenet

- Forrás: `open-sse/services/compression/engines/rtk/` (motormodulok plusz `filters/`)

- **Szűrőcsere összevonása előtt** — mindig biztosítja, hogy a tesztek sikeresek legyenek
- **RTK motor frissítése után** — séma megváltozhatott
- **Rendszeresen megfigyelés alatt** — véd a próbatestek elsodródásától
- **Új tool/command család hozzáadásakor** — bizonyítja, hogy az új szűrő működik

---

## Lásd még

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — Teljes tömörítési csővezeték áttekintése
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — Motor-nyilvántartás és beépített motorok
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — Egyedi motorok, nyelvi csomagok, halmozott csővezetékek
- Forrás: `open-sse/services/compression/engines/rtk/` (motormodulok plusz `filters/`)
