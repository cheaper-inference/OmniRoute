# RTK Compression (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

Kompresia RTK je komprimačný mechanizmus OmniRoute, ktorý zohľadňuje príkazy a je určený pre výstup terminálu a nástrojov. Je
navrhnutý pre relácie kódovacích agentov, v ktorých väčšina nárastu kontextu pochádza z protokolov testov, výstupu zostavenia,
nadbytočného výstupu správcov balíkov, prepisov shellu, výstupu Dockeru, výstupu gitu a trasovaní zásobníka.

RTK môže fungovať priamo s `defaultMode: "rtk"` alebo ako prvý krok vo viacvrstvovom reťazci, zvyčajne:

```txt
rtk -> caveman
```

Toto poradie najprv komprimuje zahltený strojový výstup a potom umožňuje Cavemanu zhustiť zostávajúci text.

Pôvodný RTK uvádza úsporu `60-90%` pri výstupe príkazov. Ukážková relácia v jeho README sa zmenší z
`~118,000` štandardných tokenov na `~23,900` tokenov RTK, čo predstavuje úsporu `79.7%` (`~80%`). OmniRoute používa
tento pôvodný priemer na výpočet kombinovanej úspory s kompresiou vstupu Caveman:

```txt
Priemer RTK:    úspora 80%
Vstup Caveman: úspora 46%
Kombinované:   1 - (1 - 0.80) * (1 - 0.46) = úspora 89.2%
Rozsah:        1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## Čo komprimuje

Zabudovaný katalóg momentálne obsahuje 56 filtrov v týchto kategóriách:

| Kategória | Príklady                                                      |
| --------- | ------------------------------------------------------------- |
| `git`     | `git status`, `git branch`, `git diff`, `git log`             |
| `test`    | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, Cargo testy    |
| `build`   | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx |
| `package` | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler |
| `shell`   | `ls`, `find`, `grep`, všeobecné shellové logy                 |
| `docker`  | `docker ps`, Docker logy                                      |
| `infra`   | Terraform, OpenTofu, `systemctl status`                       |
| `generic` | JSON výstup, stack traces, všeobecný záložný výstup           |

Detektor v `open-sse/services/compression/engines/rtk/commandDetector.ts` klasifikuje výstup
pred výberom filtra. Filtre sa môžu zhodovať aj podľa vzoru príkazu alebo regulárneho výrazu
výstupu, keď trieda príkazu nestačí.

## Rozlíšenie filtrov

RTK načítava filtre v tomto poradí:

1. Projektové filtre z `.rtk/filters.toml` a `.rtk/filters.json`, iba ak sú dôveryhodné.
2. Globálne filtre z `DATA_DIR/rtk/filters.toml` a `DATA_DIR/rtk/filters.json`.
3. Vstavané filtre z `open-sse/services/compression/engines/rtk/filters/`.

V rámci rovnakého rozsahu majú filtre schémy RTK TOML v1 prednosť pred filtrami OmniRoute JSON. Výrazy TOML
`match_command` sa kontrolujú pred porovnávaním typu príkazu, aby importovaný filter špecifický pre príkaz
mohol v danom rozsahu prepísať všeobecnejší filter. Rozsah projektu má stále prednosť pred globálnym
rozsahom bez ohľadu na formát súboru.

Projektové filtre zámerne podliehajú kontrole dôveryhodnosti, pretože filtre s regulárnymi výrazmi môžu zmeniť spôsob,
akým sa výstup nástrojov zobrazuje agentom. Súbor projektových filtrov sa akceptuje, keď platí jedna z týchto podmienok:

- `rtkConfig.trustProjectFilters` je `true`.
- Je nastavené `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1`.
- `.rtk/trust.json` obsahuje zodpovedajúci hash SHA-256 súboru projektových filtrov.

Príklad súboru dôveryhodnosti:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

Hash hodnoty sú oddelené: `filtersSha256` označuje `.rtk/filters.json` ako dôveryhodný, zatiaľ čo `filtersTomlSha256`
označuje `.rtk/filters.toml` ako dôveryhodný. Úprava ktoréhokoľvek súboru zneplatní iba jeho vlastnú položku dôveryhodnosti. Globálne súbory
inštaluje správca a používajú existujúce správanie dôveryhodnosti globálnych filtrov.

Vlastné filtre môžu byť jedným objektom filtra alebo poľom objektov filtrov. Neplatné vlastné filtre sa
preskočia a nahlásia diagnostikou `/api/context/rtk/filters`. Neplatné vstavané filtre okamžite spôsobia zlyhanie.

## Kompatibilita so schémou RTK TOML v1

OmniRoute dokáže analyzovať, overovať, testovať a inštalovať deklaratívne súbory filtrov používajúce schému RTK TOML v1.
Podporované polia sú `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty` a vložené testy `[[tests.<filter>]]`.
Neznáme polia, neplatné alebo nebezpečné regulárne výrazy, súbežné pravidlá odstránenia/zachovania, súbory väčšie ako
1 MiB a odkazy na neznáme filtre sú odmietnuté. Súbor, ktorého vložené testy zlyhajú, možno
overiť na účely kontroly, ale nemožno ho nainštalovať ani načítať. Zlyhania pri načítaní vlastných súborov zostávajú
v režime fail-open: neplatný súbor sa preskočí a zostávajúce filtre naďalej fungujú.

OmniRoute prijíma výstup nástroja až po tom, ako ho klient zachytil, takže `filter_stderr = true`
nemôže zmeniť zachytávanie procesu. Pole je akceptované bez vykonania operácie a overenie vráti upozornenie.
Táto funkcia je zámerne opísaná ako **kompatibilita so schémou RTK TOML v1**, nie ako úplná kompatibilita
so spustiteľným súborom RTK, shellovými hookmi, implementáciami príkazov v jazyku Rust ani s jeho štruktúrou úložiska dôveryhodnosti.

Pokročilé zobrazenie RTK na ovládacom paneli prijíma vložený alebo nahraný obsah TOML. Overenie je iba na čítanie.
Inštalácia atomicky zapíše `DATA_DIR/rtk/filters.toml` s obmedzujúcimi oprávneniami a obnoví
aktívny katalóg filtrov bez reštartu. Nahradenie existujúceho súboru vyžaduje explicitné potvrdenie `overwrite`
a najprv vytvorí `DATA_DIR/rtk/filters.toml.bak`.

## DSL filtrov

Filtre používajú schému JSON opísanú v dokumente [Formát pravidiel kompresie](./COMPRESSION_RULES_FORMAT.md).
Za behu sa tieto fázy aplikujú v uvedenom poradí:

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> odstránenie/zahrnutie riadkov
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

Dôležité polia:

| Pole                         | Účel                                                               |
| ---------------------------- | ------------------------------------------------------------------ |
| `rules.stripAnsi`            | Odstrániť pred porovnávaním terminálové farebné/riadiace sekvencie |
| `rules.filterStderr`         | Normalizovať pred porovnávaním/filtrovaním bežné predpony stderr   |
| `rules.replace`              | Použiť zoradené náhrady pomocou regulárnych výrazov                |
| `rules.matchOutput`          | Vrátiť kompaktné zhrnutie, keď výstup zodpovedá známej podmienke   |
| `rules.matchOutput[].unless` | Preskočiť skratku, keď je prítomný vzor chyby/zlyhania             |
| `rules.dropPatterns`         | Odstrániť rušivé riadky                                            |
| `rules.includePatterns`      | Uprednostniť riadky vyžadujúce pozornosť                           |
| `rules.collapsePatterns`     | Zbaliť opakované zodpovedajúce riadky                              |
| `rules.deduplicate`          | Voliteľné pre každý filter: zbaliť po sebe idúce duplicitné riadky |
| `rules.truncateLineAt`       | Skrátenie jednotlivých riadkov bezpečné pre Unicode                |
| `rules.onEmpty`              | Náhradná správa, ak sa odfiltrujú všetky riadky                    |
| `tests[]`                    | Vložené vzorky používané overovacou bránou                         |

Očakáva sa, že vstavané filtre budú obsahovať vložené vzorky `tests[]`. Vlastné filtre by ich mali obsahovať
tiež, najmä ak sa zdieľajú medzi projektmi.

## Deduplikácia riadkov (dve vrstvy)

RTK zlučuje duplicitné riadky v dvoch nezávislých vrstvách:

1. **`deduplicate` pre jednotlivé filtre (voliteľné, predvolene `false`).** Filter môže nastaviť `rules.deduplicate: true`,
   čím zlúči po sebe idúce duplicitné riadky _v rámci výstupu zodpovedajúceho danému filtru_, a to pred skrátením.
   Tento proces prebieha v súbore `lineFilter.ts`. Pre staršie filtre sa automaticky aktivuje, keď filter definuje
   `collapsePatterns`. Schéma: `deduplicate: z.boolean().default(false)` v súbore
   `open-sse/services/compression/engines/rtk/filterSchema.ts`.
2. **`deduplicateThreshold` na úrovni celého enginu (predvolene `3`).** Po vykonaní všetkých filtrov engine zlúči
   každú sekvenciu `>= deduplicateThreshold` identických po sebe idúcich riadkov v celom výsledku
   (`deduplicateRepeatedLines`, použité v súbore `engines/rtk/index.ts`). Pri normalizácii je hodnota obmedzená na
   rozsah 2–100.

Spracovanie pre jednotlivé filtre prebieha ako prvé (vnútri filtra) a spracovanie na úrovni celého enginu ako posledné (nad spojeným
výstupom), takže obe vrstvy sa kombinujú bez dvojitého započítania.

## Zoskupovanie riadkov (`enableGrouping`)

Keď má `rtkConfig.enableGrouping` hodnotu `true` (predvolene `false`), RTK nad výsledkom po deduplikácii vykoná dodatočný krok `groupSimilarLines`,
ktorý zlučuje sekvencie po sebe idúcich riadkov, ktoré sú _takmer ekvivalentné_ (nie bajtovo identické).
`rtkConfig.groupingThreshold` (predvolene `3`) určuje minimálnu dĺžku sekvencie, pri ktorej sa aktivuje
zoskupovanie. Ide o štrukturálny náprotivok k `deduplicateThreshold`: deduplikácia spracúva presné opakovania,
kým zoskupovanie spracúva „rovnakú štruktúru s malými rozdielmi“. Oba príznaky sú súčasťou JSON `rtkConfig`
uloženého v tabuľke `key_value` (pozri vyššie uvedenú časť Konfigurácia), takže nastavenie zostane zachované aj po reštartoch.

## Štrukturálne vykresľovacie nástroje (prihlásenie)

Výsledok nástroja možno zhrnúť podľa jeho formátu namiesto toho, aby bol orezaný filtrami. Toto je predvolene vypnuté a potrebuje všetky: príznak funkcie `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` (pozri [príznaky funkcie](../reference/FEATURE_FLAGS.md) ), `rtkConfig.enableRenderers: true`, `rtkConfig.applyToToolResults: true` a požiadavku, ktorej politika kompresie umožňuje RTK (požiadavka `safe` sa nikdy nespustí RTK, takže nikdy nedosiahne túto cestu). Keď je ktorýkoľvek z nich vypnutý, výstup je bajtovo identický so starým potrubím. Príznak je načítaný raz za požiadavku na vstupnom bode kompresie a putuje s požiadavkou do pamäťového kľúča a ku komprimačnému pracovníkovi; nedá sa nastaviť z `stepConfig`.

Prvý formát je zjednotený `git diff` (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`). Zachováva každú hlavičku súboru, významné metadáta (vytvorené, odstránené, premenované, skopírované súbory a súbory so zmeneným režimom), každú hlavičku časti a každý zmenený riadok, pridá počet `# +N -M` na súbor vypočítaný z celého vstupu a zahodí ID blob a nezmenený kontext. Dispečerské životy v `engines/rtk/renderers/structural.ts`:

- Beží na pôvodnom výstupe pred akýmkoľvek filtrovaním, odstránením alebo skrátením. Prijatý súhrn ide priamo do účtovníctva tokenov a uchovávania nespracovaných výstupov.
- Formát pochádza z korelovaného príkazu shellu (`git diff` / `git show`), ak existuje, inak z podpisu rozdielu na prvom riadku. Nástroje bez shellu, pomocný text a bloky kódu sem nie sú nikdy smerované, s jednou výnimkou: natívny nástroj `Grep` (pozri „Vyhľadávanie zhôd“ nižšie), vybraný podľa názvu nástroja; v tele odpovedí je len oprávnený `local_shell_call_output`. Anthropic `tool_result` bloky označené `is_error: true` alebo nesúce `cache_control` sa vrátia nedotknuté, ako predtým.
- Vráti sa rozpoznaný rozdiel, ktorý nemožno verne zhrnúť** nezmenené** : kombinované (zlúčené) rozdiely, značky konfliktov, binárne sekcie (`Binary files … differ`, `GIT binary patch`), kusy, ktorých deklarované počty riadkov sa nezhodujú, výstup rozdielov medzi slovami (`--word-diff`, `--color-words` alebo kus bez zmeneného riadku), skrátené sekcie alebo text na konci. To isté platí, keď súhrn presiahne `maxLinesPerResult` / `maxCharsPerResult` (po zmene intenzity `effectiveMaxLines`, ktorá nikdy neklesne pod jeden riadok, takže `maxLinesPerResult` `0` je tu jednoriadkový rozpočet; na starej ceste skráti akýkoľvek výstup dlhší ako jeden riadok, ale zachová celú hlavu a koniec) alebo nie je menší v tokenoch.
- Strop analýzy: vstup cez 512 KiB, 8 192 riadkov alebo 16 KiB (UTF-8 bajtov) na jednom riadku preskočí syntaktický analyzátor a použije starý RTK; pravidlo `rtk:structural:over-budget` sa zaznamená, aby sa dal zmerať výskyt.
- Projekt alebo globálny filter, ktorý sa zhoduje s príkazom, akýkoľvek explicitne povolený filter alebo zhodný filter, ktorý je explicitne zakázaný, zachováva starú cestu. Zoznam povolených `rtkConfig.renderers` sa zhoduje s názvom formátu (`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`, `aws`, názov bežca pre výstup testu a formáty zoznamu nižšie).

### Zoznamy súborov

`engines/rtk/renderers/fileListing.ts` sumarizuje zoznamy adresárov a súborov. Každé meno a cesta sú zachované; vypustia sa iba stĺpce, ktoré nenesú žiadne informácie o ceste. Názvy zoznamu povolených v zátvorkách.

| Zdroj (názov `rtkConfig.renderers` )                  | Rozpoznané podľa                                                                                                                                                             | Zhrnutie                                                                                                                                                                                                                                                                |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ls -l` (`shell-ls`)                                  | korelovaný príkaz s krátkym klastrom volieb obsahujúcim `l`                                                                                                                  | riadok `total`, potom `mode size name` na položku (symbolické odkazy zachovávajú `name -> target`). Počty odkazov a dátumy sa vypustia; identický owner/group na každom riadku sa stane jedným riadkom `owner:group`, inak zostane na záznam.                           |
| `find` (`shell-find`)                                 | korelovaný príkaz                                                                                                                                                            | Cesty zoskupené podľa adresára ako `dir/ (N)` plus N odsadené názvy v poradí prvého výskytu. Adresár s menej ako 3 položkami si zachováva svoje úplné cesty.                                                                                                            |
| `tree` (`shell-tree`)                                 | korelovaný príkaz alebo (bez príkazu) koreňový riadok, spojnica na riadku 2 a päta, ktorých počty sa zhodujú                                                                 | Dve medzery na úroveň namiesto kreslených znakov (Unicode, ASCII a nerozložiteľné rozloženie), `/` po adresári, ktorý má potomkov, päta je doslovne zachovaná.                                                                                                          |
| Natívne `Glob` a zoznamy adresárov (`native-listing`) | názov nástroja `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` alebo `dir` (v každom prípade) | Jedna cesta na riadok, voliteľne za hlavičkou `Found N files`, ktorej počet sa musí zhodovať. Zoskupené ako pre `find`, ale séria ciest končí, keď sa adresár zmení, pretože poradie výsledku Glob je zmysluplné. Obálky správy `tool_result` / tool sa nikdy nedotknú. |

Vráti sa výpis** nezmenené** keď niektorý riadok nie je klasifikovaný: diagnostická (`find: …: Permission denied`, `ls: cannot open …`), poznámka o skrátení, zhody vyhľadávania (`path:12:text`), nesprávny počet `Found N` alebo päty stromu, zmiešané konce CRLF/LF (samotné CR môže byť súčasťou názvu) alebo možnosť, ktorá mení rozloženie (`ls -i` `-J` `-R`/`--full-time`, `find -exec` /`-printf`/`-print0` `-ls`/ `tree -f`/`-F` `-s`). Výpisy CRLF sa čítajú a sumarizujú pomocou LF. `ls` bez `-l`, potrubie do čohokoľvek okrem `head`/`tail`/`sort`/`uniq`/`cat` a výsledok `find` alebo `ls` bez korelovaného príkazu zostáva na starej ceste. Bez uloženia tokenov alebo nad limity RTK a znakov sa zachová aj originál.

### Hľadať zhody (`rg`, `grep`, `ag`, natívne `Grep`)

`renderSearchMatches` (`renderers/searchMatches.ts`, formát `shell-grep`) sumarizuje výstup vyhľadávania v režime obsahu, kde každý riadok je `path:line:text` (`rg -n`, `grep -rn`). Pre každý súbor v poradí, v akom sa prvý zobrazí, uchováva cestu, celkový počet zhôd, prvých päť zhôd doslovne (vrátane čísla riadku) a počet `(+N omitted)` ; jednoriadková hlavička `N matches in M files` otvorí súhrn. Príkaz je rozpoznaný z korelovaného volania shellu (`rg`, `grep`, `ag`) a výstup sa musí tiež otvoriť ako zoznam zhody, inak sa spustí staršia cesta. Pre `rg` a `grep` musí príkaz požiadať aj o čísla riadkov (`-n`, `--line-number`, `--vimgrep`; posledný z `-n` / `-N` / `--no-line-number` vyhráva): bez nich je obsahom súboru číselná predpona, nie umiestnenie, takže výstup sa vráti nezmenený.

Natívny nástroj `Grep` je smerovaný podľa názvu nástroja (nerozlišujú sa malé a veľké písmená) cez `NATIVE_TOOL_ROUTES` v `structural.ts`, pretože RTK nikdy nespúšťa filtre shellu na nástrojoch bez shellu. Výstup v režime obsahu je zhrnutý rovnakým spôsobom; voliteľná hlavička `Found N matches` a päta `[Showing results with pagination = …]` sa uchovávajú doslovne, takže obálka prežije. Výstupy `files_with_matches`, count a "žiadne zhody" sa neotvárajú ako zoznam zhôd a zostávajú na starej ceste.

Vykresľovací modul overí celý zoznam a odmietne prvý riadok, ktorý sa nezmestí: kontextový riadok (`path-12-text`) alebo oddeľovač `--`, upozornenie `Binary file … matches`, chyba I/O ako napríklad `rg: … No such file or directory`, prázdny riadok, nenumerické riadkové pole alebo cesta s nejednoznačnou dvojbodkou (cesta jednotky Windows ). Výpis, ktorý začína platný a končí neznámym riadkom, sa preto vráti celý, nikdy nie s čiastočným počtom.

### Stav Git (`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, formát `git-status`) akceptuje iba textový tvar v1: voliteľný riadok `## branch`, potom položky `XY path`. Vedie doslovne vedľajšiu čiaru a rozdeľuje položky na `staged`, `unstaged`, `unmerged`, `untracked` a `ignored`, pričom každý má svoj súčet. Súbor zmenený na oboch osiach (`MM`) sa zobrazí pod oboma s písmenom každej osi; premenovanie a kópie ponechajú obe strany (`R old.ts -> new.ts`). Inscenované, neinscenované a nezlúčené položky sú uvedené v plnom znení; nesledované a ignorované súbory sú zoskupené podľa adresára s celkovým počtom a ich prvými tromi názvami. Cesty v úvodzovkách (mená s medzerami alebo špeciálnymi bajtami) sú uvedené ako zapísané, nikdy sa nepreskupujú.

Príkaz musí požiadať o tento formát (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); ľudsky čitateľný `git status` zostáva na ceste dedičstva. výstup `-z` (oddelené NUL ), porcelán v2, farebné kódy, neznáme stavové písmená, premenovanie bez oboch strán, riadok `##` po prvom alebo ľubovoľnom stratenom riadku sa vrátia celé: `-z` a v2 sú rozpoznané iba z príkazu, takže nikdy nedosiahnu orezávací filter.

### Výstup testovacieho bežca (Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) sumarizuje test, ktorý preukázateľne prešiel. Formát je pomenovaný korelovaným príkazom (`vitest`, `jest`, `pytest`, tiež za `npx`, `pnpm exec`, `yarn`, `python -m` a `uv run`); skript balíka, ako napríklad `npm test` smeruje iba vtedy, keď samotný výstup identifikuje bežca. Bez príkazu sa nič neuhádne. Názvy zoznamu povolených `rtkConfig.renderers` sú `test-vitest`, `test-jest` a `test-pytest` a akceptované zhrnutie je označené `rtk-render:test-summary`.

- **Zachované:** vlastné súčty bežca (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` a posledný riadok `N passed, M skipped in Xs` ), za jednoriadkovou poznámkou s počtom vynechaných riadkov postupu. Prechádzanie na súbor, na test a čiary s priebehom sú vypustené.
- **Klasifikácia je prísna.** Výstup sa číta s odstránenými kódmi ANSI (súhrn neobsahuje žiadne) a každý riadok, ktorý nie je prázdny, musí byť riadok, ktorý bežec vytlačí pri prechode. Počty bežca musia súhlasiť navzájom (deklarované súčty sa rovnajú výsledkom) a s postupovými líniami (pytest bodky a `PASSED` riadky oproti konečným počtom, Vitest a Jest riadky na súbor oproti počtu súborov a balíkov) a musí byť prítomný konečný súhrn. `failed: 0` / `0 failed` je akceptovaný; počet zlyhaní alebo chýb nad nulou nie je. Ochranné zariadenia `renderTestGreen` (`hasFailureSignal`) prechádzajú cez vedenia, ktoré sú udržiavané.
- **Všetko ostatné sa vráti celé** , ktoré nie sú odovzdané starým filtrom: zlyhanie, sledovanie rozdielu alebo zásobníka, konzola alebo blok `stdout |`, varovania pytestu, tabuľky pokrytia, chýbajúce alebo skrátené zhrnutie, podrobné nadpisy Jest, výstup v režime xdist alebo watch, kódy prekreslenia terminálu (pohyb kurzora, riadok vymazania), zmiešaný formát bežca alebo počty, ktoré sa nesčítajú.
- Vstup cez strop analýzy vyššie stále používa starý RTK (testovací príkaz nad stropom zaznamenáva `rtk:structural:over-budget`).

**Opakované protokoly** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`, názov formátu `docker-logs`). Formát pochádza iba z korelovaného príkazu. Vykresľovací modul zbalí sériu riadkov `>= 3`, ktoré sú bajtovo identické, po sebe idúce a rutinné (úrovne `TRACE`, `DEBUG`, `INFO`, `NOTICE`, s voliteľnou predponou na zostavenie a časovou pečiatkou) do prvého riadka plus `[N repetições omitidas]`, kde `N` je počet vynechaných riadkov. Počíta spustenia s rovnakým pomocníkom, aký používa starý deduplikátor (`identicalRunLength`), ktorého výstup je nezmenený. Všetko ostatné sa skopíruje doslovne a v poradí: diagnostické úrovne (`WARN`, `ERROR`, `FATAL`, ...), aj keď sa opakujú, rutinné riadky, ktoré uvádzajú chybové slovo zo zdieľaného slovníka závažnosti alebo nesú výsledok (`started`, `finished`, `listening`, ...), pokračovacie riadky (zásobníky, užitočné zaťaženia, riadky rutinného záznamu, ktoré vlastnia prázdne riadky). Dva zhluky oddelené akoukoľvek inou čiarou sa počítajú oddelene. Vstup, ktorý už obsahuje čiaru v tvare značky vynechania, je nejednoznačný a vráti sa nezmenený, rovnako ako akýkoľvek text bez spustenia na zbalenie.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) zhutní jeden odsadený dokument JSON. Overí celý text pomocou `JSON.parse` a potom odstráni iba medzery medzi tokenmi (medzera, tabulátor, CR, LF) pomocou lineárneho skenovania so zreteľom na reťazce, takže výstup nie je opätovnou serializáciou: poradie kľúčov, duplicitné kľúče, číselné lexémy (`9007199254740993`, `1.50`, `1E+400`) a úniky reťazcov sú vo vnútri prázdne, bajtové medzery sú zachované.

- Smerovanie: korelovaný príkaz musí byť `jq`, `cat <file>.json` alebo `aws` bez príznaku `--output` alebo `--output json` (akýkoľvek iný `--output` zostáva na starej ceste). Text musí začínať `{` alebo `[`. Hovor bez príkazu nie je nikdy smerovaný na JSON. Zoznam povolených `rtkConfig.renderers` sa zhoduje `json-output` pre `jq`/`cat` a `aws` pre `aws`, rovnaké názvy, aké používa starý detektor.
- Vráti sa už kompaktný JSON alebo dokument bez medzier na odstránenie** nezmenené** . Neexistuje režim vzorkovania alebo vynechania.
- Text, ktorý nie je presne jedným platným dokumentom (skrátený, koncová čiarka, niekoľko zreťazených dokumentov, koncové slová), sa vráti nezmenený.
- Zhutnený dokument, ktorý sa nezmestí `maxCharsPerResult` sa vráti nezmenený, ako pri akomkoľvek inom formáte.
- Vstup cez strop analýzy (512 KiB, 8 192 riadkov, 16 KiB na jednom riadku) ide do staršieho RTK bez volania syntaktického analyzátora (`rtk:structural:over-budget`).
- Keď je štrukturálna cesta zapnutá, volanie smerované na JSON už nedosiahne starý vykresľovací modul `structured-table` : pole objektov JSON je zhutnené s každým riadkom a stĺpcom alebo je ponechané nedotknuté, namiesto toho, aby sa rozdelilo na tabuľku. Vykresľovač tabuľky je nezmenený a stále slúži v každom inom prípade (vypnutie príznaku, zadanie prekročenia rozpočtu, iný príkaz).

## Odstraňovanie komentárov z kódu (`stripCodeComments` / `preserveDocstrings`)

Keď je zapnuté `rtkConfig.applyToCodeBlocks`, RTK môže odstraňovať aj komentáre z ohraničených blokov kódu:

- `stripCodeComments` (predvolene `false`) — voliteľné. Keď má hodnotu `true`, RTK odstráni komentáre z ohraničených blokov
  JavaScriptu a TypeScriptu. V minulosti sa tento príznak načítaval, ale nikdy sa nepoužil, preto predvolenou možnosťou zostáva
  „zachovať“, aby sa predišlo tichej zmene v produkčnom prostredí.
- `preserveDocstrings` (predvolene `true`) — pri odstraňovaní komentárov sa zachovajú blokové komentáre JSDoc/`/** … */`
  (obsahujú dokumentáciu API, ktorej hodnota prevyšuje počet bajtov, ktoré zaberá). Ak ich chcete odstrániť
  tiež, nastavte hodnotu `false`.

Odstraňovanie komentárov je implementované v súbore `open-sse/services/compression/engines/rtk/codeStripper.ts`. Používa
**parser TypeScriptu** (nie regulárny výraz), takže reťazcové, šablónové ani regexové literály sa nikdy omylom
nepovažujú za komentáre. Pri zistení JSX sa spracovanie úplne zruší (aby sa komentáre v kontajneroch výrazov JSX
nikdy nepoškodili). Odstraňovanie komentárov sa v súčasnosti vzťahuje **iba na JavaScript a TypeScript** — v ostatných
jazykoch zo súpravy `CodeLanguage` odstraňovača (Python, Rust, Go, Ruby, Java) sa zlučujú prázdne riadky a
biele znaky, ale komentáre sa neodstraňujú. Spracovanie odstráneného bloku je v poli `rulesApplied` označené značkou `rtk:code-strip`.

> **Poznámka — GCF/tabuľkové kódovanie je samostatný engine.** RTK **neobsahuje** tabuľkový/stĺpcový JSON enkóder „GCF“
> (Graph Compact Format). Tento enkóder — ktorý nahradil starší enkóder
> `omni-tabular` — sa nachádza v engine **headroom**
> (`open-sse/services/compression/engines/headroom/`, pričom pribalený kodek sa nachádza v
> `headroom/gcf/`). Nesúvisí s pipeline filtrov RTK zdokumentovanou v tejto časti.

## Konfigurácia

Globálne nastavenia sú dostupné prostredníctvom `/api/settings/compression`. Nastavenia špecifické pre RTK sú tiež
dostupné prostredníctvom `/api/context/rtk/config`.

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

`enabledFilters` a `disabledFilters` používajú identifikátory filtrov, napríklad `test-vitest` alebo `git-diff`.

Úplná štruktúra `rtkConfig` je definovaná pomocou `RtkConfig` / `DEFAULT_RTK_CONFIG` v
`open-sse/services/compression/types.ts`. Celý objekt sa uchováva ako jedna hodnota JSON v
tabuľke SQLite `key_value` pod `namespace = "compression"`, `key = "rtkConfig"`
(`src/lib/db/compression.ts`) a pri načítaní ho normalizuje `normalizeRtkConfig`. Každé pole uvedené nižšie
— vrátane `enableGrouping`, `groupingThreshold`, `stripCodeComments` a `preserveDocstrings` —
sa preto načíta a zapíše prostredníctvom rovnakého úložiska a zachová sa aj po reštarte.

| Kľúč                   | Predvolená hodnota | Účel                                                                                       |
| ---------------------- | ------------------ | ------------------------------------------------------------------------------------------ |
| `deduplicateThreshold` | `3`                | Pre celý engine: min. počet po sebe idúcich identických riadkov na zlúčenie (rozsah 2–100) |
| `enableGrouping`       | `false`            | Voliteľné: zlúčiť sekvencie takmer ekvivalentných po sebe idúcich riadkov                  |
| `groupingThreshold`    | `3`                | Min. počet po sebe idúcich podobných riadkov, ktorý spustí zoskupenie                      |
| `stripCodeComments`    | `false`            | Voliteľné: odstrániť komentáre z ohraničených blokov kódu (vyžaduje `applyToCodeBlocks`)   |
| `preserveDocstrings`   | `true`             | Pri odstraňovaní komentárov zachovať bloky JSDoc/`/** … */`                                |

## API

| Trasa                              | Metóda | Účel                                                  |
| ---------------------------------- | ------ | ----------------------------------------------------- |
| `/api/context/rtk/config`          | GET    | Načítať konfiguráciu RTK                              |
| `/api/context/rtk/config`          | PUT    | Aktualizovať konfiguráciu RTK                         |
| `/api/context/rtk/filters`         | GET    | Zobraziť katalóg filtrov a diagnostiku načítania      |
| `/api/context/rtk/import`          | POST   | Overiť alebo nainštalovať súbory schémy RTK TOML v1   |
| `/api/context/rtk/test`            | POST   | Zobraziť náhľad kompresie RTK pre jeden textový obsah |
| `/api/context/rtk/raw-output/[id]` | GET    | Načítať uchovaný redigovaný nespracovaný výstup       |
| `/api/compression/preview`         | POST   | Zobraziť náhľad ľubovoľného režimu kompresie          |

Obsah požiadavky na test RTK:

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Obsah požiadavky na náhľad kompresie:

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

Trasy správy vyžadujú overenie správy ovládacieho panela alebo zodpovedajúcu politiku kľúča API.

Obsah požiadavky na overenie RTK TOML:

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

Na globálnu inštaláciu overeného súboru použite `"action": "install"`. Parameter `"overwrite": true` pridajte až
po kontrole a potvrdení nahradenia existujúceho globálneho súboru.

## Obnovenie nespracovaného výstupu

RTK zvyčajne vracia iba komprimovaný text. Na ladenie môže `rawOutputRetention` uchovávať redigovaný
nespracovaný výstup:

| Hodnota    | Správanie                                                        |
| ---------- | ---------------------------------------------------------------- |
| `never`    | Neuchovávať nespracovaný výstup                                  |
| `failures` | Uchovávať iba výstup, ktorý pravdepodobne predstavuje zlyhanie   |
| `always`   | Uchovávať každý komprimovaný nespracovaný výstup RTK po redakcii |

Uchované súbory sa zapisujú do:

```txt
DATA_DIR/rtk/raw-output/
```

Tajné údaje sa pred uložením redigujú vrátane bežných bearer tokenov, API kľúčov, tokenov Slack,
prístupových kľúčov AWS a hodnôt v štýle priradenia `token=...`, `secret=...`, `password=...`. Analytika
ukladá iba identifikátor odkazu, veľkosť a metadáta hašu.

## Overte bránu

Zameraná verifikačná brána spúšťa vstavané testy inline filtrov bez toho, aby sa museli obracať na externé príkazy:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

Širšia brána RTK je:

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Pred uvoľnením spustite širokú kompresnú bránu:

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## Rozšírenie RTK

1. Pridajte alebo aktualizujte súbor JSON s filtrom.
2. Zahrňte aspoň jednu ukážku `tests[]`, ktorá preukazuje dôležité správanie.
3. Pre nové rodiny príkazov pridajte testovací vstup do `tests/unit/compression/fixtures/rtk/`.
4. Pri zavádzaní novej triedy výstupu pridajte pokrytie detekcie príkazov.
5. Spustite overovaciu aj širšiu bránu RTK.
6. Ak je filter lokálny pre projekt, odovzdajte `.rtk/filters.json` do repozitára a obnovte `.rtk/trust.json` až po kontrole.

---

## Úrovne intenzity (v3.8.16 +)

RTK podporuje** 3 stupne intenzity** medzi ktorými sa obchoduje** kompresná agresivita** a** bezpečnosť** . Úroveň sa nastavuje cez `config.intensity` v konfigurácii motora.

### 3 úrovne

| úroveň                  | Riadkový rozpočet (`maxLinesPerResult` x)        | Hlava / chvost zachovaná | Tokenové úspory | Riziko      | Najlepšie pre                  |
| ----------------------- | ------------------------------------------------ | ------------------------ | --------------- | ----------- | ------------------------------ |
| `minimal`               | x1,5 (180 riadkov pri predvolenom nastavení 120) | 24 / 24                  | ~20-40%         | Veľmi nízka | Výroba s kritickým kontextom   |
| `standard` (predvolené) | x1 (120 riadkov)                                 | 24 / 24                  | ~50-70%         | Nízka       | Denné kódovacie relácie        |
| `aggressive`            | x0,5 (60 riadkov)                                | 16 / 16                  | ~70-90%         | Stredná     | Dlhé sedenia, maximálne úspory |

Intenzita len škáluje** rozpočet line/char** . Nie je to bezpečnostný spínač: každý stupeň filtra beží na každej úrovni, takže `minimal` stále necháva riadky zodpovedajúce `dropPatterns` filtru a stále aplikuje svoje `includePatterns`.

### Kde sa deje skrátenie

Rozpočet je vypočítaný v `open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`), škálovaný na `maxLinesPerResult` / `maxCharsPerResult` na stránke hovoru (`index.ts:369-374`) a vynútený pomocou `smartTruncate()` (`engines/rtk/smartTruncate.ts`):

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

Obaja** hlavu** a** chvost** z každej sekcie sú zachované; stredný obsah sa vypustí, keď sa spustí skrátenie. Riadky závažnosti a riadky zodpovedajúce `preserve.*Patterns` filtra sa ponechajú mimo týchto rezov a značka `[rtk:truncated N lines]` sa prepočíta po prechode znaku, takže číslo v texte sa vždy zhoduje s tým, čo chýba.

Keď je `maxLinesPerResult` `1` alebo viac a zmenšený rozpočet je príliš malý na celú hlavu a chvost, konečná čiapočka sa zmenšuje v pomere, kým sa nezmestí, vrátane značky. Riadky závažnosti sú stále na vrchole, takže výstup s mnohými z nich môže byť dlhší ako rozpočet. Tento riadkový krok vždy opúšťa prvý a posledný riadok, takže jeho najmenším výsledkom sú tri riadky; limit počtu znakov sa môže ešte znížiť. `0` zachováva celú hlavu a chvost a vlastné `headLines` / `tailLines` filtra sa nikdy nezmršťujú.

### Čo zostane vs. Čo sa prereže

| Obsah                               | minimálne     | štandardné    | agresívny     |
| ----------------------------------- | ------------- | ------------- | ------------- |
| Chyby / stopy zásobníka             | ✅ zachovaná  | ✅ zachovaná  | ✅ zachovaná  |
| Zlyhania testov                     | ✅ zachovaná  | ✅ zachovaná  | ✅ zachovaná  |
| Chyby pri zostavovaní               | ✅ zachovaná  | ✅ zachovaná  | ✅ zachovaná  |
| Úspešný test (podrobne)             | ✅ zachovaná  | 🟡 sa zrútila | 🟡 sa zrútila |
| Rutinný výstup (informačné denníky) | 🟡 sa zrútila | 🟡 sa zrútila | ❌ klesla     |
| Ukazovatele pokroku                 | 🟡 sa zrútila | ❌ klesla     | ❌ klesla     |
| Banner / ASCII umenie               | 🟡 sa zrútila | ❌ klesla     | ❌ klesla     |

### Garancie stupňov linky

- **Výsledné línie prežijú.** Riadok stavu ukončenia (`exit code 0` / `exit code 1`), token stavu s veľkými písmenami, ako sú napríklad tie, ktoré sa tlačia skriptmi pri prechádzajúcej kontrole, a vlastné značky `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]` potrubia sú vyňaté zo `dropPatterns`, vždy sa uchovávajú v `includePatterns` a nikdy sa nezbalia (`severityVocabulary.ts:isOutcomeLine`, volané z `lineFilter.ts`). Podrobné riadky na test (riadok na test končiaci na `ok` alebo riadok `PASS` s názvom testovacieho súboru) je stále možné rozbaliť: na to slúžia zoznamy zahrnutia jest/cargo.
- **Filter môže odstrániť riadky iba vtedy, keď je potvrdený jeho príkaz.** Výber filtra sa tiež vráti k vlastnému filtru `match.patterns` a jedným prístupom k obsahu je spoľahlivosť `0.25`. Etapy mazania riadkov (`includePatterns` / `dropPatterns` / `collapsePatterns`) preto vyžadujú spoľahlivosť detektora `>= 0.5` alebo vlastný vzor `commands` filtra zodpovedajúci detekovanému príkazu (`index.ts:258`, `filterLoader.ts:filterMatchesCommand`). Na základe slabších dôkazov filter stále prispieva svojimi vzormi preserve/priority, len nemôže nič vymazať.
- **Výsledky s viacerými súbormi sú eliminované na súbor.** Výsledok nástroja, ktorý spája niekoľko súborov (`--- path ---`, `=== path ===`, `<file path=...>`), sa rozdelí na segmenty a každý z nich si ponechá svoju vlastnú hlavičku plus časť vlastného obsahu, pričom každý má svoj vlastný počet kvapiek (`smartTruncate.ts:splitFileSegments`). Menej ako dve hlavičky neznamenajú žiadne rozdelenie, takže čítanie jedného súboru sa nikdy nezmení.
- **Čítanie bez shellu nie je obmedzené na jeden prístup detektora obsahu.** Pre nástroje štýlu `read`/`glob`/`grep` potrebuje klasifikácia dva zarovnané vzory obsahu, kým sa použije generický strop line/char (`index.ts:isDocumentLikeRead`).

### Výber správnej intenzity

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

### Konfigurácia intenzity

**Per-combo** (v kombinovanej konfigurácii):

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

**Programovo** :

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) je `CompressionEngine` a nemá metódu `updateConfig`. Namiesto toho aktualizujte konfiguráciu motora pomocou pomocníka registra:

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### Overenie efektu

Použite** Overte bránu** (pozri nižšie), aby ste potvrdili, že váš filter je bezpečný pri zvolenej intenzite:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## Vývoj vlastného filtra (v3.8.16 +)

Adresár `engines/rtk/filters/` obsahuje** 49 + vstavaný filter JSON súborov** . Môžete pridať svoj vlastný na kompresiu výstupu z vlastných nástrojov, na ktoré sa nevzťahujú predvolené hodnoty.

### Schéma filtra (Zod)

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

### Príklad: Python Traceback Filter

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

### Načítavajú sa vlastné filtre

Umiestnite súbor na rozpoznané miesto:

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

Filtre sa načítajú automaticky pri spustení cez `loadRtkFilters()` v `open-sse/services/compression/engines/rtk/filterLoader.ts`. Načítač zistí filtre z:

- Vstavaný katalóg: `open-sse/services/compression/engines/rtk/filters/`
- Používateľský adresár: `~/.omniroute/rtk/filters/`
- Adresár projektu: `<project>/.rtk/filters/`

Programové načítanie filtrov:

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### Validácia

Filtre sú pri načítaní overené podľa schémy Zod. Filtru so zlou štruktúrou sa nepodarí načítať a zaznamenať chybu:

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

Na overenie všetkých nainštalovaných filtrov zavolajte `runRtkFilterTests()`, ktorý sa exportuje z `open-sse/services/compression/engines/rtk/verify.ts`.

### osvedčené postupy

1. **Vždy zahrňte `tests[]`** — dokazujú, že váš filter funguje a zabraňujú regresii
2. **Na skraty použite `matchOutput`** — ak príbeh rozpráva jeden riadok, nahraďte celý blok
3. **Uprednostnite `keep` pred `strip`** — explicitné pravidlá „vždy zachovať“ sú bezpečnejšie ako „vždy odstrániť“
4. **Testujte na všetkých 3 úrovniach intenzity** — `minimal` iba rozširuje riadkový rozpočet, takže filter, ktorý príliš veľa vymaže, je tam rovnako viditeľný; `aggressive` by mal stále zachovať chyby
5. **Použite pole `unless`** — ochranné skraty s "nespúšťať, ak je prítomný X"

---

## Obnova surového výstupu a overenie brány

Keď RTK agresívne komprimuje výstup, môžete** obnoviť pôvodný text** na ladenie, audit alebo prehrávanie.

### Ako funguje obnova surového výstupu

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

### Povolenie úložiska surového výstupu

**Na žiadosť** (v kombinovanej konfigurácii):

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

**Predvolené** : `rawOutput.enabled: false` (šetrí úložisko).

### Náklady na skladovanie

| Na žiadosť                    | 1 MB limit    | 10 MB limit     |
| ----------------------------- | ------------- | --------------- |
| Priemerný komprimovaný výstup | ~ 5 kB        | ~ 5 kB          |
| Surový výstup je uložený      | ~ 50 – 500 kB | ~ 500 kB – 5 MB |
| S 1000 requests/day           | 50-500MB/day  | 500MB-5GB/day   |

> **Odporúčanie** : Povoliť iba nespracovaný výstup pre** ladiace relácie** alebo** auditovanie vzorky** , nie vždy zapnuté.

### Obnovenie originálu

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

`pointerId` sa po kompresii vráti v `CompressionStats.rtkRawOutputPointers[]`. Pozri `open-sse/services/compression/engines/rtk/rawOutput.ts:102` pre podpis funkcie.

### Overovacia brána

The** Overenie filtra RTK** (`open-sse/services/compression/engines/rtk/verify.ts`) overí všetky filtre podľa ich `tests[]` a zaistí, že správanie bude správne na všetkých 3 úrovniach intenzity.

**Zavolajte `runRtkFilterTests()`** spustiť overenie:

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

**Čo potvrdzuje** :

1. Každý filter sa načíta a prejde overením schémy
2. Každý vstup `tests[]` vytvára očakávaný výstup
3. Intenzita `minimal` rozširuje riadkový rozpočet (x1,5), ale stále sa používa každá fáza filtra
4. Intenzita `aggressive` zachováva chyby, zlyhania testov a trasovanie zásobníka
5. Komprimovaný výstup nie je nikdy väčší ako pôvodný vstup

- Zdroj: `open-sse/services/compression/engines/rtk/` (moduly motora plus `filters/`)

- **Pred zlúčením výmena filtra** — vždy zabezpečte, aby testy prešli
- **Po aktualizácii motora RTK** schéma — sa mohla zmeniť
- **Pravidelne v monitorovaní** — chráni pred driftom v testovacích prípravkoch
- **Pri pridávaní novej rodiny tool/command** — dokazuje, že nový filter funguje

---

## Pozri tiež

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — Kompletný prehľad kompresného potrubia
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — Register motorov a vstavané motory
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — Vlastné motory, jazykové balíčky, skladané potrubia
- Zdroj: `open-sse/services/compression/engines/rtk/` (moduly motora plus `filters/`)
