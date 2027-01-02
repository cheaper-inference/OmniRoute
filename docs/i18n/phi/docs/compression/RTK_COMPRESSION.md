# RTK Compression (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

Ang RTK compression ay ang command-aware compression engine ng OmniRoute para sa output ng terminal at tool. Dinisenyo ito para sa mga session ng coding-agent kung saan ang karamihan ng paglaki ng context ay nagmumula sa mga test log, build output, ingay ng package manager, shell transcript, Docker output, git output, at stack trace.

Maaaring direktang patakbuhin ang RTK gamit ang `defaultMode: "rtk"` o bilang unang hakbang sa isang stacked pipeline, karaniwan ay:

```txt
rtk -> caveman
```

Sa pagkakasunod-sunod na iyon, kino-compress muna ang maingay na machine output, pagkatapos ay hinahayaan ang Caveman na paikliin ang natitirang prose.

Iniulat ng upstream RTK ang `60-90%` na pagtitipid sa command output. Ang sample session sa README nito ay bumaba mula sa `~118,000` karaniwang token patungong `~23,900` RTK token, na katumbas ng `79.7%` na natipid (`~80%`). Ginagamit ng OmniRoute ang upstream average na iyon para sa pagkalkula ng stacked savings kasama ang Caveman input compression:

```txt
Average ng RTK:  80% ang natipid
Input ng Caveman: 46% ang natipid
Stacked:          1 - (1 - 0.80) * (1 - 0.46) = 89.2% ang natipid
Saklaw:           1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## Ano ang Kino-compress Nito

Ang built-in na catalog ay kasalukuyang may kasamang 56 na filter sa mga sumusunod na kategorya:

| Kategorya | Mga Halimbawa                                                    |
| --------- | ---------------------------------------------------------------- |
| `git`     | `git status`, `git branch`, `git diff`, `git log`                |
| `test`    | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, mga test ng Cargo |
| `build`   | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx    |
| `package` | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler    |
| `shell`   | `ls`, `find`, `grep`, mga generic na shell log                   |
| `docker`  | `docker ps`, mga Docker log                                      |
| `infra`   | Terraform, OpenTofu, `systemctl status`                          |
| `generic` | output na JSON, mga stack trace, generic na fallback ng output   |

Inuuri ng detector sa `open-sse/services/compression/engines/rtk/commandDetector.ts` ang output
bago ang pagpili ng filter. Maaari ring mag-match ang mga filter batay sa command pattern o
output regex kapag hindi sapat ang isang command class.

## Pagresolba ng Filter

Nilo-load ng RTK ang mga filter sa ganitong pagkakasunod-sunod:

1. Mga project filter mula sa `.rtk/filters.toml` at `.rtk/filters.json`, kapag pinagkakatiwalaan lamang.
2. Mga global filter mula sa `DATA_DIR/rtk/filters.toml` at `DATA_DIR/rtk/filters.json`.
3. Mga built-in na filter mula sa `open-sse/services/compression/engines/rtk/filters/`.

Sa loob ng parehong scope, mas inuuna ang mga RTK TOML schema v1 filter kaysa sa mga OmniRoute JSON filter. Sinusuri ang mga TOML `match_command` expression bago ang command-type matching upang ma-override ng isang na-import na command-specific filter ang mas malawak na filter sa scope na iyon. Mas inuuna pa rin ang project scope kaysa sa global scope, anuman ang format ng file.

Sadyang nililimitahan ng trust gate ang mga project filter dahil maaaring baguhin ng mga regex filter kung paano ipinapakita sa mga agent ang tool output. Tinatanggap ang isang project filter file kapag totoo ang isa sa mga sumusunod:

- Ang `rtkConfig.trustProjectFilters` ay `true`.
- Nakatakda ang `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1`.
- Naglalaman ang `.rtk/trust.json` ng tumutugmang SHA-256 hash para sa project filter file.

Halimbawa ng trust file:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

Magkahiwalay ang mga hash: pinagkakatiwalaan ng `filtersSha256` ang `.rtk/filters.json`, habang pinagkakatiwalaan ng `filtersTomlSha256` ang `.rtk/filters.toml`. Ang pag-edit sa alinmang file ay nagpapawalang-bisa lamang sa sarili nitong trust entry. Ini-install ng administrator ang mga global file at ginagamit ng mga ito ang kasalukuyang trust behavior para sa global filter.

Ang mga custom filter ay maaaring isang filter object o isang array ng mga filter object. Nilalaktawan ang mga invalid na custom filter at iniuulat ng mga diagnostic ng `/api/context/rtk/filters`. Agad na nagdudulot ng pagkabigo ang mga invalid na built-in na filter.

## Pagiging tugma sa RTK TOML schema v1

Maaaring i-parse, i-validate, i-test, at i-install ng OmniRoute ang mga deklaratibong filter file gamit ang RTK TOML schema v1.
Ang mga sinusuportahang field ay `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty`, at mga inline test na `[[tests.<filter>]]`.
Tinatanggihan ang mga hindi kilalang field, mga hindi wasto o hindi ligtas na regular expression, sabay na mga panuntunan sa strip/keep, mga file na higit sa
1 MiB, at mga reference sa hindi kilalang filter. Maaaring i-validate para sa pagsusuri ang isang file na bumagsak ang mga inline test,
ngunit hindi ito maaaring i-install o i-load. Nananatiling
fail-open ang mga pagkabigo sa pag-load ng custom na file: nilalaktawan ang hindi wastong file at patuloy na gumagana ang mga natitirang filter.

Natatanggap ng OmniRoute ang output ng tool pagkatapos na itong makuha ng client, kaya hindi mababago ng `filter_stderr = true`
ang pagkuha sa proseso. Tinatanggap ang field bilang isang no-op at nagbabalik ng babala ang validation.
Sadyang inilalarawan ito bilang **pagiging tugma sa RTK TOML schema v1**, hindi ganap na pagiging tugma
sa RTK executable, mga shell hook, mga implementasyon ng command sa Rust, o sa layout ng trust store nito.

Tumatanggap ang advanced na RTK view ng dashboard ng ini-paste o in-upload na TOML. Read-only ang validation.
Isinusulat ng installation ang `DATA_DIR/rtk/filters.toml` nang atomiko gamit ang mahihigpit na pahintulot at nire-refresh
ang live na katalogo ng filter nang hindi nagre-restart. Ang pagpapalit sa isang kasalukuyang file ay nangangailangan ng tahasang kumpirmasyon sa `overwrite`
at gumagawa muna ng `DATA_DIR/rtk/filters.toml.bak`.

## Filter DSL

Ginagamit ng mga filter ang JSON schema na inilalarawan sa [Format ng Mga Panuntunan sa Compression](./COMPRESSION_RULES_FORMAT.md).
Inilalapat ng runtime ang mga yugtong ito ayon sa pagkakasunod-sunod:

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> drop/include lines
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

Mahahalagang field:

| Field                        | Layunin                                                                        |
| ---------------------------- | ------------------------------------------------------------------------------ |
| `rules.stripAnsi`            | Alisin ang mga sequence ng kulay/control ng terminal bago ang pagtutugma       |
| `rules.filterStderr`         | I-normalize ang mga karaniwang prefix ng stderr bago ang pagtutugma/pag-filter |
| `rules.replace`              | Ilapat ang mga nakaayos na regex replacement                                   |
| `rules.matchOutput`          | Magbalik ng maikling buod kapag tumugma ang output sa isang kilalang kondisyon |
| `rules.matchOutput[].unless` | Laktawan ang shortcut kapag may pattern ng error/pagkabigo                     |
| `rules.dropPatterns`         | Alisin ang mga linyang hindi mahalaga                                          |
| `rules.includePatterns`      | Bigyang-priyoridad ang mga linyang maaaring aksyunan                           |
| `rules.collapsePatterns`     | Pagsamahin ang mga paulit-ulit na tumutugmang linya                            |
| `rules.deduplicate`          | Per-filter na opt-in: pagsamahin ang magkakasunod na magkaparehong linya       |
| `rules.truncateLineAt`       | Unicode-safe na pagpapaikli sa bawat linya                                     |
| `rules.onEmpty`              | Fallback na mensahe kung na-filter ang lahat ng linya                          |
| `tests[]`                    | Mga inline sample na ginagamit ng verify gate                                  |

Inaasahang may kasamang mga inline sample na `tests[]` ang mga built-in na filter. Dapat ding isama
ng mga custom na filter ang mga ito, lalo na kapag ibinabahagi ang mga ito sa iba't ibang proyekto.

## Pag-aalis ng mga Dobleng Linya (dalawang layer)

Pinagsasama ng RTK ang mga dobleng linya sa dalawang magkahiwalay na layer:

1. **Bawat-filter na `deduplicate` (opsyonal, default na `false`).** Maaaring itakda ng isang filter ang `rules.deduplicate: true`
   upang pagsamahin ang magkakasunod na dobleng linya _sa loob ng tumugmang output ng filter na iyon_, bago ang pagputol.
   Tumatakbo ito sa loob ng `lineFilter.ts`. Para sa mga legacy filter, awtomatiko itong pinapagana kapag tumutukoy ang filter ng
   `collapsePatterns`. Schema: `deduplicate: z.boolean().default(false)` sa
   `open-sse/services/compression/engines/rtk/filterSchema.ts`.
2. **Pambuong-engine na `deduplicateThreshold` (default na `3`).** Pagkatapos tumakbo ang lahat ng filter, pinagsasama ng engine
   ang anumang sunod-sunod na `>= deduplicateThreshold` magkakaparehong linya sa buong resulta
   (`deduplicateRepeatedLines`, inilalapat sa `engines/rtk/index.ts`). Nililimitahan ang value sa 2–100
   sa panahon ng normalisasyon.

Unang tumatakbo ang bawat-filter na pass (sa loob ng filter), at huling tumatakbo ang pambuong-engine na pass (sa pinagsamang
output), kaya nagtutulungan ang dalawa nang walang dobleng pagbilang.

## Pagpapangkat ng mga Linya (`enableGrouping`)

Kapag `true` ang `rtkConfig.enableGrouping` (default na `false`), nagpapatakbo ang RTK ng karagdagang `groupSimilarLines`
pass sa resultang naproseso na ng pag-aalis ng mga doble, na pinagsasama ang magkakasunod na linya na _halos magkatumbas_ (hindi magkapareho sa bawat byte).
Ang `rtkConfig.groupingThreshold` (default na `3`) ang minimum na haba ng sunod-sunod na mga linya na magti-trigger
sa pagpapangkat. Ito ang estruktural na katapat ng `deduplicateThreshold`: pinangangasiwaan ng pag-aalis ng mga doble ang eksaktong pag-uulit,
samantalang pinangangasiwaan ng pagpapangkat ang "parehong anyo na may maliliit na pagkakaiba". Ang dalawang flag ay parehong bahagi ng `rtkConfig` JSON
na nakaimbak sa `key_value` table (tingnan ang Configuration sa itaas), kaya nananatili ang setting pagkatapos ng mga pag-restart.

## Mga Structural Renderer (opt-in)

Ang resulta ng tool ay maaaring ibuod ayon sa format nito sa halip na i-cut ng mga filter. Ito ay naka-off bilang default at kailangan ng lahat ng: ang feature na flag `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` (tingnan [ang Feature Flag](../reference/FEATURE_FLAGS.md) ), `rtkConfig.enableRenderers: true`, `rtkConfig.applyToToolResults: true` at isang kahilingan na ang patakaran sa compression ay nagbibigay-daan RTK (isang `safe` request ay hindi kailanman tatakbo RTK, kaya hindi ito umabot sa path na ito). Kapag naka-off ang alinman sa mga ito, ang output ay byte-pareho sa legacy pipeline. Ang bandila ay binabasa nang isang beses bawat kahilingan sa compression entry point at naglalakbay kasama ang kahilingan sa memoization key at sa compression worker; hindi ito maaaring itakda mula sa `stepConfig`.

Ang unang format ay isang pinag-isang `git diff` (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`). Pinapanatili nito ang bawat header ng file, makabuluhang metadata (nagawa, tinanggal, pinalitan ng pangalan, kinopya at binago ang mode na mga file), bawat hunk header at bawat binagong linya, nagdaragdag ng `# +N -M` count bawat file na nakalkula mula sa buong input, at bumababa ng mga blob id at hindi nabagong konteksto. Nakatira ang dispatch sa `engines/rtk/renderers/structural.ts`:

- Gumagana ito sa orihinal na output, bago ang anumang filter, dedup o truncation. Ang isang tinatanggap na buod ay dumiretso sa token accounting at raw-output retention.
- Ang format ay mula sa correlated shell command (`git diff` / `git show`) kapag mayroon, kung hindi ay mula sa isang diff signature sa unang linya. Ang mga non-shell na tool, text ng katulong at mga bloke ng code ay hindi kailanman iruruta rito, na may isang pagbubukod: ang katutubong `Grep` tool (tingnan ang "Mga tugma sa paghahanap" sa ibaba), na pinili ayon sa pangalan ng tool; sa isang katawan ng Mga Tugon ang isang karapat-dapat na `local_shell_call_output` lamang ay. Ang mga bloke Anthropic `tool_result` na may markang `is_error: true` o may dalang `cache_control` ay ibinalik na hindi nagalaw, tulad ng dati.
- Ibinabalik ang isang kinikilalang pagkakaiba na hindi maibubuod nang tapat** hindi nagbabago** : pinagsamang (merge) diffs, conflict marker, binary na seksyon (`Binary files … differ`, `GIT binary patch`), hunks na ang mga ipinahayag na bilang ng linya ay hindi tumutugma, word-diff output (`--word-diff`, `--color-words`, o isang hunk na walang binagong linya), pinutol na mga seksyon o trailing text. Ang parehong naaangkop kapag ang buod ay lumampas sa `maxLinesPerResult` / `maxCharsPerResult` (pagkatapos ng intensity scaling ng `effectiveMaxLines`, na hindi kailanman bababa sa isang linya, kaya ang `maxLinesPerResult` ng `0` ay isang linyang badyet dito; sa legacy path ay pinuputol nito ang anumang output na mas mahaba kaysa sa isang linya ngunit pinapanatili ang buong ulo at buntot) o hindi mas maliit sa mga token.
- Pagsusuri ng kisame: ang pag-input ng higit sa 512 KiB, 8,192 na linya o 16 KiB (UTF-8 bytes) sa isang linya ay nilalaktawan ang parser at ginagamit ang legacy RTK; ang panuntunang `rtk:structural:over-budget` ay naitala upang ang saklaw ay masusukat.
- Ang isang proyekto o pandaigdigang filter na tumutugma sa command, anumang tahasang pinaganang filter, o ang katugmang filter na tahasang hindi pinagana ang nagpapanatili sa legacy na landas. Ang `rtkConfig.renderers` allowlist ay itinugma laban sa pangalan ng format (`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`, `aws`, isang pangalan ng runner para sa output ng pagsubok, at ang mga format ng listahan sa ibaba).

### Mga listahan ng file

Binubuod `engines/rtk/renderers/fileListing.ts` ang mga listahan ng direktoryo at file. Bawat pangalan at landas ay iniingatan; ang mga column lamang na walang dalang impormasyon ang ibinabagsak. Pahintulutan ang mga pangalan sa panaklong.

| Pinagmulan (`rtkConfig.renderers` name)                        | Kinikilala ng                                                                                                                                                          | Buod                                                                                                                                                                                                                                                                                                                                                                    |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ls -l` (`shell-ls`)                                           | kaugnay na utos na may maikling opsyon na cluster na naglalaman ng `l`                                                                                                 | `total` line, pagkatapos ay `mode size name` bawat entry (pinapanatili ng mga symlink `name -> target`). Ang mga bilang ng link at mga petsa ay bumaba; ang magkaparehong owner/group sa bawat linya ay nagiging isang `owner:group` na linya, kung hindi, mananatili ito sa bawat entry.                                                                               |
| `find` (`shell-find`)                                          | kaugnay na utos                                                                                                                                                        | Mga path na naka-grupo ayon sa direktoryo bilang `dir/ (N)` kasama ang mga N naka-indent na pangalan, sa pagkakasunud-sunod ng unang hitsura. Ang isang direktoryo na may mas kaunti sa 3 mga entry ay nagpapanatili ng mga buong landas nito.                                                                                                                          |
| `tree` (`shell-tree`)                                          | kaugnay na utos, o (walang utos) isang linya ng ugat, isang konektor sa linya 2 at isang footer na ang mga bilang ay tumutugma                                         | Dalawang puwang sa bawat antas sa halip na gumuhit ng mga character (Unicode, ASCII at non-breaking-space na mga layout), `/` pagkatapos ng isang direktoryo na may mga anak, footer na pinananatiling verbatim.                                                                                                                                                        |
| Native `Glob` at mga listahan ng direktoryo (`native-listing`) | pangalan ng tool `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` o `dir` (anumang kaso) | Isang path sa bawat linya, opsyonal sa likod ng isang `Found N files` header na ang bilang ay dapat tumugma. Nakapangkat bilang para sa `find`, ngunit ang isang run of path ay nagtatapos kapag ang direktoryo ay nagbago, dahil ang pagkakasunud-sunod ng isang resulta ng Glob ay makabuluhan. Ang `tool_result` / tool message envelope ay hindi kailanman ginalaw. |

Ibinalik ang isang listahan** hindi nagbabago** kapag ang anumang linya ay hindi inuri: isang diagnostic (`find: …: Permission denied`, `ls: cannot open …`), isang truncation note, search matches (`path:12:text`), isang maling `Found N` o tree footer count, halo-halong CRLF/LF endings (isang nag-iisang CR ay maaaring bahagi ng isang pangalan), o isang opsyon na nagbabago sa layout (`ls -i`/`-R`/`--full-time`, `find -exec` /`-printf`/`-print0`, `tree -f` `-F` `-ls` `-s` `-J`). Ang mga listahan CRLF ay binabasa at ibinubuod ng LF. `ls` na walang `-l`, isang pipe sa anumang bagay maliban `head`/`tail`/`sort`/`uniq`/`cat` at isang `find` o `ls` na resulta na walang kaugnay na command na manatili sa legacy na landas. Nang walang pag-save sa mga token, o higit sa RTK line at mga limitasyon ng character, ang orihinal ay pinananatili rin.

### Maghanap ng mga tugma (`rg`, `grep`, `ag`, native `Grep`)

`renderSearchMatches` (`renderers/searchMatches.ts`, format `shell-grep`) ay nagbubuod ng content-mode na output ng paghahanap, kung saan ang bawat linya ay `path:line:text` (`rg -n`, `grep -rn`). Bawat file, sa unang-nakikitang pagkakasunud-sunod, pinapanatili nito ang landas, ang kabuuang bilang ng mga tugma, ang unang limang tugma sa verbatim (kasama ang numero ng linya) at isang `(+N omitted)` na bilang; isang isang linyang `N matches in M files` header ang magbubukas ng buod. Ang command ay kinikilala mula sa correlated na shell call (`rg`, `grep`, `ag`) at ang output ay dapat ding buksan tulad ng isang listahan ng tugma, kung hindi ay tatakbo ang legacy path. Para sa `rg` at `grep` kailangan ding humingi ng mga numero ng linya ang command (`-n`, `--line-number`, `--vimgrep`; panalo ang huling `-n` / `-N` / `--no-line-number` ): kung wala ang mga ito, ang numeric na prefix ay nilalaman ng file, hindi isang lokasyon, kaya hindi nagbabago ang output.

Ang native `Grep` tool ay niruruta ng pangalan ng tool nito (case-insensitive) sa pamamagitan ng `NATIVE_TOOL_ROUTES` sa `structural.ts`, dahil RTK ay hindi kailanman nagpapatakbo ng mga shell filter sa mga non-shell na tool. Nilalaman-mode na output ay summarized sa parehong paraan; isang opsyonal `Found N matches` header at isang `[Showing results with pagination = …]` footer ay pinananatiling verbatim, kaya ang sobre ay nabubuhay. `files_with_matches`, count at "walang tugma" na mga output ay hindi bumubukas na parang listahan ng tugma at mananatili sa legacy na landas.

Pinapatunayan ng renderer ang buong listahan at tinatanggihan sa unang linya na hindi akma: isang linya ng konteksto (`path-12-text`) o `--` separator, isang `Binary file … matches` notice, isang I/O error gaya ng `rg: … No such file or directory`, isang blangkong linya, isang non-numeric na field na linya, o isang path na may hindi maliwanag na colon (isang Windows drive path). Ang isang listahan na nagsisimula sa wasto at nagtatapos sa isang hindi kilalang linya ay ibinabalik nang buo, hindi kailanman na may bahagyang bilang.

### Katayuan ng Git (`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, format `git-status`) ay tumatanggap lamang ng textual na v1 na hugis: isang opsyonal na linya `## branch`, pagkatapos ay `XY path` na mga entry. Pinapanatili nito ang verbatim na linya ng sangay at hinahati ang mga entry sa `staged`, `unstaged`, `unmerged`, `untracked` at `ignored`, bawat isa ay may kabuuan nito. Ang isang file na binago sa parehong axes (`MM`) ay lilitaw sa ilalim ng pareho, na may titik ng bawat axis; pinapanatili ng mga rename at kopya ang magkabilang panig (`R old.ts -> new.ts`). Nakalista nang buo ang mga staged, unstaged at unmerged na mga entry; Ang mga hindi sinusubaybayan at hindi pinansin na mga file ay pinagsama ayon sa direktoryo na may kabuuan at ang kanilang unang tatlong pangalan. Ang mga naka-quote na landas (mga pangalan na may mga puwang o espesyal na byte) ay nakalista bilang nakasulat, hindi kailanman muling pinagsama-sama.

Dapat hilingin ng command ang format na ito (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); ang `git status` na nababasa ng tao ay nananatili sa legacy path. `-z` output (NUL separated), porcelain v2, mga color code, hindi kilalang mga titik ng katayuan, isang palitan ng pangalan na walang magkabilang panig, isang linya `##` pagkatapos ng una o anumang ligaw na linya ay ibinalik nang buo: `-z` at v2 ay kinikilala mula sa command nang nag-iisa upang hindi sila maabot ang isang pinuputol na filter.

### Output ng test runner (Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) ay nagbubuod ng isang pagsubok na tumakbo na napatunayang pumasa. Ang format ay pinangalanan ng correlated command (`vitest`, `jest`, `pytest`, sa likod din `npx`, `pnpm exec`, `yarn`, `python -m` at `uv run`); isang script ng package tulad ng mga ruta lamang `npm test` kapag ang output mismo ay kinikilala ang runner. Kung walang utos ay walang nahuhulaan. Ang `rtkConfig.renderers` allowlist na mga pangalan ay `test-vitest`, `test-jest` at `test-pytest`, at ang isang tinatanggap na buod ay may tag na `rtk-render:test-summary`.

- **Iniingatan:** sariling mga kabuuan ng runner (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` at ang panghuling linya `N passed, M skipped in Xs` ), sa likod ng one-line note na may bilang ng mga tinanggal na linya ng pag-unlad. Ang pagpasa sa per-file, per-test at progress-dot lines ay ibinabagsak.
- **Ang pag-uuri ay mahigpit.** Ang output ay binabasa nang may mga ANSI code na inalis (ang buod ay walang dala), at bawat di-blangko na linya ay dapat na isa na ipi-print ng runner para sa isang passing run. Ang mga bilang ng mananakbo ay dapat sumang-ayon sa isa't isa (ipinahayag na mga kabuuan ay katumbas ng mga kinalabasan) at sa mga linya ng pag-usad (mga pytest na tuldok at mga linya `PASSED` laban sa mga huling bilang, Vitest at Jest per-file na mga linya laban sa mga bilang ng file at suite), at dapat na naroroon ang panghuling buod. `failed: 0` / `0 failed` ay tinatanggap; anumang nabigo o bilang ng error sa itaas ng zero ay hindi. Ang mga failure guard ng `renderTestGreen` (`hasFailureSignal`) ay tumatakbo sa mga linyang pinapanatili.
- **Anumang iba ay ibinabalik ng buo** , hindi ipinasa sa mga legacy na filter: isang pagkabigo, snapshot diff o stack trace, isang console o `stdout |` block, mga babala sa pytest, mga talahanayan ng saklaw, isang nawawala o pinutol na buod, mga verbose na Jest na heading, xdist o watch-mode na output, mga terminal redraw code (cursor movement, erase line), isang mixed runner format, o mga bilang na hindi nagdaragdag.
- Ginagamit pa rin ng input sa ibabaw ng analysis ceiling sa itaas ang legacy na RTK (isang test command sa mga talaan ng kisame `rtk:structural:over-budget`).

**Paulit-ulit na mga log** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`, format name `docker-logs`). Ang format ay nagmula lamang sa correlated na command. Kino-collapse ng renderer ang isang run ng mga `>= 3` na linya na byte-pareho, magkakasunod at routine (mga antas `TRACE`, `DEBUG`, `INFO`, `NOTICE`, na may opsyonal na compose prefix at timestamp) sa unang linya kasama ang `[N repetições omitidas]`, kung saan ang `N` ay ang bilang ng mga linyang nalaglag. It counts runs with the same helper na ginagamit ng legacy dedulicator (`identicalRunLength`), na ang output ay hindi nagbabago. Ang lahat ng iba pa ay kinopya sa verbatim at ayon sa pagkakasunud-sunod: mga diagnostic na antas (`WARN`, `ERROR`, `FATAL`, ...) kahit na paulit-ulit, nakagawiang mga linya na nagbabanggit ng isang salita ng kabiguan mula sa nakabahaging bokabularyo ng kalubhaan o nagdadala ng resulta (`started`, `finished`, `listening`, ...), mga linya ng pagpapatuloy (mga stack frame, mga payload, mga linya ng patuloy na talaan na nagmamay-ari) at isang tuluy-tuloy na linya ng talaan na pagmamay-ari) at isang patuloy na linya ng talaan. Dalawang pagsabog na pinaghihiwalay ng anumang iba pang linya ay binibilang nang hiwalay. Ang isang input na naglalaman na ng linyang hugis tulad ng omission marker ay malabo at ibinabalik nang hindi nagbabago, tulad ng anumang text na walang run to collapse.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) ay kumukuha ng isang naka-indent JSON na dokumento. Pinapatunayan nito ang buong text gamit ang `JSON.parse` at pagkatapos ay inaalis lamang ang whitespace sa pagitan ng mga token (space, tab, CR, LF) na may linear string-aware scan, kaya ang output ay hindi isang re-serialization: key order, duplicate keys, number lexemes (`9007199254740993`, `1.50`, `1E+400`) at string escapes ay lumalabas habang ang mga ito ay pumapasok sa loob, ang mga string ay lumalabas na byte-for-string.

- Pagruruta: ang correlated na command ay dapat na `jq`, `cat <file>.json`, o `aws` na walang `--output` flag o `--output json` (anumang iba pang `--output` ay mananatili sa legacy path). Ang teksto ay dapat magsimula sa `{` o `[`. Ang isang tawag na walang command ay hindi kailanman iruruta sa JSON. Ang `rtkConfig.renderers` allowlist ay tumutugma `json-output` para sa `jq`/`cat` at `aws` para sa `aws`, ang parehong mga pangalan na ginagamit ng legacy detector.
- Ibinalik na ang compact JSON, o isang dokumentong walang whitespace na aalisin** hindi nagbabago** . Walang sampling o omission mode.
- Ang text na hindi eksaktong isang wastong dokumento (pinutol, trailing comma, ilang pinagsama-samang dokumento, trailing na salita) ay ibinalik nang hindi nagbabago.
- Ang isang siksik na dokumento na hindi akma `maxCharsPerResult` ay ibinabalik nang hindi nagbabago, tulad ng para sa anumang iba pang format.
- Ang input sa ibabaw ng kisame ng pagsusuri (512 KiB, 8,192 linya, 16 KiB sa isang linya) ay mapupunta sa legacy RTK nang hindi tinatawag ang parser (`rtk:structural:over-budget`).
- Kapag naka-on ang structural path, ang isang tawag na iruruta sa JSON ay hindi na makakarating sa legacy `structured-table` renderer: ang isang JSON array ng mga bagay ay pinagsama-sama sa bawat row at column, o pinananatiling buo, sa halip na i-cut sa isang table. Ang tagapag-render ng talahanayan ay hindi nagbabago at nagsisilbi pa rin sa bawat iba pang kaso (i-flag off, over-budget na input, ibang command).

## Pag-aalis ng mga Komento sa Code (`stripCodeComments` / `preserveDocstrings`)

Kapag pinagana ang `rtkConfig.applyToCodeBlocks`, maaari ring mag-alis ang RTK ng mga komento mula sa mga fenced code block:

- `stripCodeComments` (default na `false`) — opsyonal. Kapag `true`, inaalis ng RTK ang mga komento mula sa mga fenced block ng JavaScript
  at TypeScript. Noong una, binabasa ang flag ngunit hindi kailanman inilalapat, kaya nananatili ang default
  na "preserve" upang maiwasan ang hindi napapansing pagbabago sa production.
- `preserveDocstrings` (default na `true`) — kapag nag-aalis ng mga komento, pinananatili ang mga JSDoc/`/** … */` block comment
  (naglalaman ang mga ito ng dokumentasyon ng API na mas mahalaga kaysa sa bytes na ginagamit nila). Itakda sa `false` upang alisin
  rin ang mga iyon.

Ipinatutupad ang pag-aalis ng komento sa `open-sse/services/compression/engines/rtk/codeStripper.ts`. Ginagamit nito
ang **TypeScript parser** (hindi regex) upang hindi kailanman mapagkamalang mga komento ang mga string, template, at regex literal,
at ganap itong humihinto kapag may natukoy na JSX (upang hindi kailanman masira ang mga komento sa expression container ng JSX).
Sa kasalukuyan, nalalapat lamang ang pag-aalis ng komento sa **JavaScript at TypeScript** — ang iba pang
wika sa `CodeLanguage` set ng stripper (Python, Rust, Go, Ruby, Java) ay may pag-aalis ng mga bakanteng linya at
pagbabawas ng whitespace ngunit walang pag-aalis ng komento. Ang pagtakbo sa naalisan ng nilalaman na block ay tinatag bilang `rtk:code-strip` sa
`rulesApplied`.

> **Paalala — hiwalay na engine ang GCF / tabular encoding.** **Hindi** naglalaman ang RTK ng "GCF"
> (Graph Compact Format) na tabular/columnar JSON encoder. Ang encoder na iyon — na pumalit sa mas lumang
> `omni-tabular` encoder — ay nasa **headroom** engine
> (`open-sse/services/compression/engines/headroom/`, kasama ang naka-vendor na codec sa ilalim ng
> `headroom/gcf/`). Wala itong kaugnayan sa pipeline ng RTK filter na nakadokumento rito.

## Configuration

Makukuha ang mga pandaigdigang setting sa pamamagitan ng `/api/settings/compression`. Makukuha rin ang mga setting na partikular sa RTK sa pamamagitan ng `/api/context/rtk/config`.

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

Gumagamit ang `enabledFilters` at `disabledFilters` ng mga filter id, halimbawa, `test-vitest` o `git-diff`.

Ang buong anyo ng `rtkConfig` ay tinutukoy ng `RtkConfig` / `DEFAULT_RTK_CONFIG` sa
`open-sse/services/compression/types.ts`. Ang buong object ay pinapanatili bilang iisang JSON value sa
SQLite `key_value` table sa ilalim ng `namespace = "compression"`, `key = "rtkConfig"`
(`src/lib/db/compression.ts`), at ginagawang pamantayan kapag binabasa ng `normalizeRtkConfig`. Kaya ang bawat field sa ibaba
— kabilang ang `enableGrouping`, `groupingThreshold`, `stripCodeComments`, at `preserveDocstrings` —
ay dumaraan sa parehong store at nananatili pagkatapos ng pag-restart.

| Key                    | Default | Layunin                                                                                                           |
| ---------------------- | ------- | ----------------------------------------------------------------------------------------------------------------- |
| `deduplicateThreshold` | `3`     | Para sa buong engine: pinakamababang magkakasunod na magkaparehong linya na isi-collapse (nililimitahan sa 2–100) |
| `enableGrouping`       | `false` | Opsyonal: i-collapse ang mga serye ng halos magkakatumbas na magkakasunod na linya                                |
| `groupingThreshold`    | `3`     | Pinakamababang serye ng magkakasunod na magkakatulad na linya na magti-trigger ng grouping                        |
| `stripCodeComments`    | `false` | Opsyonal: alisin ang mga comment mula sa mga fenced code block (kailangan ang `applyToCodeBlocks`)                |
| `preserveDocstrings`   | `true`  | Kapag nag-aalis ng mga comment, panatilihin ang mga JSDoc/`/** … */` block                                        |

## API

| Route                              | Method | Layunin                                                  |
| ---------------------------------- | ------ | -------------------------------------------------------- |
| `/api/context/rtk/config`          | GET    | Basahin ang RTK config                                   |
| `/api/context/rtk/config`          | PUT    | I-update ang RTK config                                  |
| `/api/context/rtk/filters`         | GET    | Ilista ang filter catalog at mga diagnostic sa pag-load  |
| `/api/context/rtk/import`          | POST   | I-validate o i-install ang mga RTK TOML schema v1 file   |
| `/api/context/rtk/test`            | POST   | I-preview ang RTK compression para sa isang text payload |
| `/api/context/rtk/raw-output/[id]` | GET    | Basahin ang pinanatili at na-redact na raw output        |
| `/api/compression/preview`         | POST   | I-preview ang anumang compression mode                   |

RTK test payload:

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Compression preview payload:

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

Nangangailangan ang mga management route ng dashboard management auth o ng katugmang API-key policy.

RTK TOML validation payload:

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

Gamitin ang `"action": "install"` upang i-install ang na-validate na file sa pandaigdigang saklaw. Idagdag lamang ang `"overwrite": true`
pagkatapos suriin at kumpirmahin ang pagpapalit sa isang umiiral na pandaigdigang file.

## Pagbawi ng Raw Output

Karaniwang compressed text lamang ang ibinabalik ng RTK. Para sa pag-debug, maaaring panatilihin ng `rawOutputRetention` ang na-redact na
raw output:

| Value      | Gawi                                                                      |
| ---------- | ------------------------------------------------------------------------- |
| `never`    | Huwag panatilihin ang raw output                                          |
| `failures` | Panatilihin lamang ang output na malamang na kabiguan                     |
| `always`   | Panatilihin ang bawat compressed RTK raw output, pagkatapos ng pag-redact |

Isinusulat ang mga pinanatiling file sa ilalim ng:

```txt
DATA_DIR/rtk/raw-output/
```

Nire-redact ang mga lihim bago i-persist, kabilang ang mga karaniwang bearer token, API key, Slack token,
AWS access key, at mga value na nasa anyong assignment na `token=...`, `secret=...`, `password=...`. Ang analytics
ay nag-iimbak lamang ng pointer id, laki, at hash metadata.

## Gate ng Pag-verify

Pinapatakbo ng nakatuong gate ng pag-verify ang mga built-in na inline filter test nang hindi gumagamit ng mga panlabas na command sa pamamagitan ng shell:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

Ang mas malawak na RTK gate ay:

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Patakbuhin ang malawak na compression gate bago ang release:

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## Pagpapalawak sa RTK

1. Magdagdag o mag-update ng filter JSON file.
2. Magsama ng kahit isang sample sa `tests[]` na nagpapatunay sa mahalagang gawi.
3. Magdagdag ng fixture sa ilalim ng `tests/unit/compression/fixtures/rtk/` para sa mga bagong pamilya ng command.
4. Magdagdag ng saklaw para sa pagtukoy ng command kapag nagpapakilala ng bagong klase ng output.
5. Patakbuhin ang gate ng pag-verify at ang mas malawak na RTK gate.
6. Kung lokal sa proyekto ang filter, i-commit ang `.rtk/filters.json` at i-refresh lamang ang `.rtk/trust.json` pagkatapos ng pagsusuri.

---

## Mga Antas ng Intensity (v3.8.16 +)

suportado RTK** 3 antas ng intensity** na trade off sa pagitan** pagiging agresibo ng compression** at** kaligtasan** . Ang antas ay itinakda sa pamamagitan ng `config.intensity` sa config ng engine.

### Ang 3 Antas

| Antas                | Badyet sa linya (`maxLinesPerResult` x) | Nakatago ang ulo/buntot | Pagtitipid ng token | Panganib   | Pinakamahusay para sa                   |
| -------------------- | --------------------------------------- | ----------------------- | ------------------- | ---------- | --------------------------------------- |
| `minimal`            | x1.5 (180 linya sa default na 120)      | 24 / 24                 | ~20-40%             | Napakababa | Produksyon na may kritikal na konteksto |
| `standard` (default) | x1 (120 linya)                          | 24 / 24                 | ~50-70%             | Mababa     | Pang-araw-araw na coding session        |
| `aggressive`         | x0.5 (60 linya)                         | 16 / 16                 | ~70-90%             | Katamtaman | Mahabang session, max savings           |

Intensity lamang ang kaliskis ang**line/char na badyet** . Hindi ito switch sa kaligtasan: tumatakbo ang bawat yugto ng filter sa bawat antas, kaya ibinababa pa rin `minimal` ang mga linya na tugma ng `dropPatterns` ng isang filter at inilalapat pa rin ang `includePatterns` nito.

### Kung saan Nangyayari ang Pagputol

Kinuwenta ang badyet sa `open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`), naka-scale sa `maxLinesPerResult` / `maxCharsPerResult` sa site ng tawag (`index.ts:369-374`), at ipinapatupad ng `smartTruncate()` (`engines/rtk/smartTruncate.ts`):

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

Parehong ang** ulo** at** buntot** ng bawat seksyon ay napanatili; ang gitnang nilalaman ay ibinabagsak kapag pumapasok ang truncation. Ang mga linya at linya ng kalubhaan na tumutugma sa `preserve.*Patterns` ng isang filter ay pinananatili sa labas ng mga hiwa na iyon, at ang `[rtk:truncated N lines]` marker ay binibilang pagkatapos ng char pass, kaya ang numero sa text ay palaging tumutugma sa kung ano ang nawawala.

Kapag `maxLinesPerResult` ay `1` o higit pa at ang naka-scale na badyet ay masyadong maliit para sa buong ulo at buntot, ang panghuling takip ay lumiliit sa parehong proporsyon hanggang sa magkasya ang mga ito, kasama ang marker line. Nangunguna pa rin ang mga linya ng kalubhaan, kaya ang isang output na may marami sa mga ito ay maaaring mas mahaba kaysa sa badyet. Ang line step na ito ay laging umaalis sa una at huling linya, kaya ang pinakamaliit na resulta nito ay tatlong linya; ang limitasyon ng karakter ay maaari pa ring mabawasan. Pinapanatili `0` ang buong ulo at buntot, at ang sariling `headLines` / `tailLines` ng filter ay hindi kailanman lumiit.

### What Stays vs. What Gets Cut

| Nilalaman                                   | minimal       | pamantayan    | agresibo      |
| ------------------------------------------- | ------------- | ------------- | ------------- |
| Mga error / stack na bakas                  | napreserba ✅ | napreserba ✅ | napreserba ✅ |
| Mga pagkabigo sa pagsubok                   | napreserba ✅ | napreserba ✅ | napreserba ✅ |
| Bumuo ng mga error                          | napreserba ✅ | napreserba ✅ | napreserba ✅ |
| Mga pumasa sa pagsusulit (verbose)          | napreserba ✅ | bumagsak 🟡   | bumagsak 🟡   |
| Nakagawiang output (mga log ng impormasyon) | bumagsak 🟡   | bumagsak 🟡   | bumaba ❌     |
| Mga progress bar                            | bumagsak 🟡   | bumaba ❌     | bumaba ❌     |
| Banner / ASCII art                          | bumagsak 🟡   | bumaba ❌     | bumaba ❌     |

### Mga garantiya ng mga yugto ng linya

- **Ang mga linya ng kinalabasan ay nabubuhay.** Isang exit-status line (`exit code 0` / `exit code 1`), isang uppercase na status token gaya ng mga script na naka-print sa isang dumaan na tseke, at ang sariling `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]` marker ng pipeline ay hindi kasama sa `dropPatterns`, palaging pinapanatili ng `includePatterns`, at hindi kailanman na-collapse (`severityVocabulary.ts:isOutcomeLine`, tinatawag mula sa `lineFilter.ts`). Ang mga verbose per-test na linya (isang per-test line na nagtatapos sa `ok`, o isang `PASS` line na nagpapangalan sa isang test file) ay nahuhulog pa rin: para sa jest/cargo isama ang mga listahan.
- **Ang isang filter ay maaari lamang magtanggal ng mga linya kapag ang utos nito ay nakumpirma.** Ang pagpili ng filter ay bumabalik din sa sariling `match.patterns` ng filter, at ang isang hit ng nilalaman ay ang confidence `0.25`. Ang mga yugto ng pagtanggal ng linya (`includePatterns` / `dropPatterns` / `collapsePatterns`) samakatuwid ay nangangailangan ng kumpiyansa ng detector `>= 0.5` o ang sariling `commands` pattern ng filter na tumutugma sa natukoy na command (`index.ts:258`, `filterLoader.ts:filterMatchesCommand`). Sa mas mahinang katibayan, ang filter ay nag-aambag pa rin ng mga pattern preserve/priority nito, hindi nito matatanggal ang anuman.
- **Ang mga resulta ng maraming file ay tinanggal sa bawat file.** Ang resulta ng tool na nagsasama-sama ng ilang file (`--- path ---`, `=== path ===`, `<file path=...>`) ay nahahati sa mga segment at bawat isa ay nagpapanatili ng sarili nitong header at isang slice ng sarili nitong content, bawat isa ay may sariling drop count (`smartTruncate.ts:splitFileSegments`). Ang mas kaunti sa dalawang header ay nangangahulugang walang hati, kaya ang isang solong-file na nabasa ay hindi kailanman muling hinuhubog.
- **Ang isang non-shell read ay hindi nililimitahan sa isang content-detector hit.** Para sa `read`/`glob`/`grep` style tool, kailangan ng klasipikasyon ng dalawang nakahanay na pattern ng content bago malapat ang generic na cap line/char (`index.ts:isDocumentLikeRead`).

### Pagpili ng Tamang Intensity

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

### Pag-configure ng Intensity

**Per-combo** (sa combo config):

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

**Programmatically** :

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) ay isang `CompressionEngine` at walang `updateConfig` na pamamaraan. Sa halip, i-update ang config ng engine sa pamamagitan ng registry helper:

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### Pagpapatunay sa Epekto

Gamitin ang** I-verify ang Gate** (tingnan sa ibaba) upang kumpirmahin na ligtas ang iyong filter sa iyong napiling intensity:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## Pag-develop ng Custom na Filter (v3.8.16 +)

Naglalaman ang direktoryo `engines/rtk/filters/`** 49 + built-in na filter JSON file** . Maaari kang magdagdag ng iyong sarili upang i-compress ang output mula sa mga custom na tool na hindi sakop ng mga default.

### Filter Schema (Zod)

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

### Halimbawa: Python Traceback Filter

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

### Naglo-load ng Mga Custom na Filter

Ilagay ang file sa isang kinikilalang lokasyon:

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

Awtomatikong nilo-load ang mga filter sa pagsisimula sa pamamagitan ng `loadRtkFilters()` sa `open-sse/services/compression/engines/rtk/filterLoader.ts`. Natuklasan ng loader ang mga filter mula sa:

- Built-in na catalog: `open-sse/services/compression/engines/rtk/filters/`
- Direktoryo ng gumagamit: `~/.omniroute/rtk/filters/`
- Direktoryo ng proyekto: `<project>/.rtk/filters/`

Upang i-load ang mga filter sa programmatically:

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### Pagpapatunay

Ang mga filter ay napatunayan laban sa Zod schema sa pag-load. Ang isang filter na may masamang istraktura ay mabibigo na mag-load at mag-log ng isang error:

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

Upang patunayan ang lahat ng naka-install na filter, tawagan `runRtkFilterTests()` na na-export mula sa `open-sse/services/compression/engines/rtk/verify.ts`.

### Pinakamahusay na Kasanayan

1. **Palaging isama ang `tests[]`** — pinatunayan nila na gumagana ang iyong filter at pinipigilan ang mga regression
2. **Gamitin `matchOutput` para sa mga short-circuit** — kung ang isang linya ay nagsasabi ng kuwento, palitan ang buong bloke
3. **Mas gusto `keep` kaysa `strip`** — tahasang "palaging ingatan" na mga panuntunan ay mas ligtas kaysa sa "palaging alisin"
4. **Subukan sa lahat ng 3 antas ng intensity** — `minimal` ay nagpapalawak lamang ng badyet sa linya, kaya ang isang filter na nagde-delete ng sobra ay pantay na makikita doon; Dapat pa ring panatilihin `aggressive` ang mga error
5. **Gamitin ang `unless` field** — guard short-circuits na may "huwag mag-trigger kung X ay naroroon"

---

## Raw Output Recovery at I-verify ang Gate

Kapag RTK ay nag-compress ng output nang agresibo, magagawa mo** bawiin ang orihinal na teksto** para sa pag-debug, pag-audit, o pag-replay.

### Paano Gumagana ang Raw Output Recovery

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

### Paganahin ang Raw Output Storage

**Bawat-kahilingan** (sa combo config):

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

**Default** : `rawOutput.enabled: false` (nagse-save ng imbakan).

### Gastos sa Pag-iimbak

| Bawat-kahilingan                   | 1MB cap      | 10MB cap      |
| ---------------------------------- | ------------ | ------------- |
| Average na naka-compress na output | ~ 5KB        | ~ 5KB         |
| Nakaimbak ang hilaw na output      | ~ 50-500KB   | ~ 500KB-5MB   |
| Sa 1000 requests/day               | 50-500MB/day | 500MB-5GB/day |

> **Rekomendasyon** : Paganahin lamang ang raw na output para sa** mga sesyon ng pag-debug** o** sample na pag-audit** , hindi palaging-on.

### Pagbawi sa Orihinal

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

Ang `pointerId` ay ibinalik sa `CompressionStats.rtkRawOutputPointers[]` pagkatapos ng compression. Tingnan ang `open-sse/services/compression/engines/rtk/rawOutput.ts:102` para sa function signature.

### Ang Verify Gate

Ang**RTK Pag-verify ng Filter** (`open-sse/services/compression/engines/rtk/verify.ts`) pinapatunayan ang lahat ng mga filter laban sa kanilang `tests[]` at tinitiyak na ang pag-uugali ay tama sa lahat ng 3 antas ng intensity.

**Tawagan mo `runRtkFilterTests()`** upang patakbuhin ang pag-verify:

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

**Kung ano ang pinapatunayan nito** :

1. Ang bawat filter ay naglo-load at pumasa sa pagpapatunay ng schema
2. Ang bawat `tests[]` entry ay gumagawa ng inaasahang output
3. Ang intensity `minimal` ay nagpapalawak sa badyet ng linya (x1.5) ngunit nalalapat pa rin sa bawat yugto ng filter
4. Ang intensity `aggressive` ay nagpapanatili ng mga error, pagkabigo sa pagsubok, at stack traces
5. Ang naka-compress na output ay hindi kailanman mas malaki kaysa sa orihinal na input

- Pinagmulan: `open-sse/services/compression/engines/rtk/` (mga module ng engine plus `filters/`)

- **Bago pagsamahin ang pagbabago ng filter** laging tinitiyak — na pumasa ang mga pagsusulit
- **Pagkatapos mag-upgrade RTK engine** Maaaring nagbago — schema
- **Pana-panahon sa pagsubaybay** pinoprotektahan ng — laban sa drift sa mga test fixture
- **Kapag nagdagdag ng bagong pamilya tool/command** pinatunayan — na gumagana ang bagong filter

---

## Tingnan din

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — Buong compression pipeline na pangkalahatang-ideya
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — Engine registry at mga built-in na engine
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — Mga custom na makina, language pack, stacked pipelines
- Pinagmulan: `open-sse/services/compression/engines/rtk/` (mga module ng engine plus `filters/`)
