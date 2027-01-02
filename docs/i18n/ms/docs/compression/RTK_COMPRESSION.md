# RTK Compression (Bahasa Melayu)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

Pemampatan RTK ialah enjin pemampatan OmniRoute yang menyedari perintah untuk output terminal dan alat. Ia
direka bentuk untuk sesi ejen pengekodan yang kebanyakan pertumbuhan konteksnya berpunca daripada log ujian, output binaan,
hingar pengurus pakej, transkrip shell, output Docker, output git dan jejak tindanan.

RTK boleh dijalankan secara langsung dengan `defaultMode: "rtk"` atau sebagai langkah pertama dalam saluran bertindan, biasanya:

```txt
rtk -> caveman
```

Susunan tersebut memampatkan output mesin yang bising terlebih dahulu, kemudian membolehkan Caveman memadatkan prosa yang tinggal.

RTK huluan melaporkan penjimatan output perintah sebanyak `60-90%`. Sesi contoh dalam README-nya berkurang daripada
`~118,000` token standard kepada `~23,900` token RTK, iaitu penjimatan sebanyak `79.7%` (`~80%`). OmniRoute menggunakan
purata huluan tersebut untuk pengiraan penjimatan bertindan dengan pemampatan input Caveman:

```txt
Purata RTK:     80% dijimatkan
Input Caveman: 46% dijimatkan
Bertindan:     1 - (1 - 0.80) * (1 - 0.46) = 89.2% dijimatkan
Julat:         1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## Apa Yang Dimampatkan

Katalog terbina dalam kini menyertakan 56 penapis merentasi kategori berikut:

| Kategori  | Contoh                                                               |
| --------- | -------------------------------------------------------------------- |
| `git`     | `git status`, `git branch`, `git diff`, `git log`                    |
| `test`    | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, ujian Cargo           |
| `build`   | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx        |
| `package` | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler        |
| `shell`   | `ls`, `find`, `grep`, log shell generik                              |
| `docker`  | `docker ps`, log Docker                                              |
| `infra`   | Terraform, OpenTofu, `systemctl status`                              |
| `generic` | Output JSON, surihan tindanan (stack trace), sandaran output generik |

Pengesan dalam `open-sse/services/compression/engines/rtk/commandDetector.ts` mengklasifikasikan output
sebelum pemilihan penapis. Penapis juga boleh dipadankan mengikut corak arahan atau regex output apabila
kelas arahan sahaja tidak mencukupi.

## Penyelesaian Penapis

RTK memuatkan penapis mengikut susunan ini:

1. Penapis projek daripada `.rtk/filters.toml` dan `.rtk/filters.json`, hanya apabila dipercayai.
2. Penapis global daripada `DATA_DIR/rtk/filters.toml` dan `DATA_DIR/rtk/filters.json`.
3. Penapis terbina dalam daripada `open-sse/services/compression/engines/rtk/filters/`.

Dalam skop yang sama, penapis skema TOML RTK v1 diberikan keutamaan berbanding penapis JSON OmniRoute. Ungkapan TOML
`match_command` disemak sebelum pemadanan jenis perintah supaya penapis khusus perintah yang diimport
boleh mengatasi penapis yang lebih luas dalam skop tersebut. Skop projek masih diberikan keutamaan berbanding skop global,
tanpa mengira format fail.

Penapis projek sengaja dikawal berdasarkan kepercayaan kerana penapis regex boleh mengubah cara output alat
dipaparkan kepada ejen. Fail penapis projek diterima apabila salah satu daripada syarat berikut dipenuhi:

- `rtkConfig.trustProjectFilters` ialah `true`.
- `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1` ditetapkan.
- `.rtk/trust.json` mengandungi cincangan SHA-256 yang sepadan untuk fail penapis projek.

Contoh fail kepercayaan:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

Cincangan tersebut adalah berasingan: `filtersSha256` mempercayai `.rtk/filters.json`, manakala `filtersTomlSha256`
mempercayai `.rtk/filters.toml`. Penyuntingan mana-mana fail hanya membatalkan entri kepercayaannya sendiri. Fail global
dipasang oleh pentadbir dan menggunakan tingkah laku kepercayaan penapis global yang sedia ada.

Penapis tersuai boleh terdiri daripada satu objek penapis atau tatasusunan objek penapis. Penapis tersuai yang tidak sah akan
dilangkau dan dilaporkan oleh diagnostik `/api/context/rtk/filters`. Penapis terbina dalam yang tidak sah menyebabkan kegagalan serta-merta.

## Keserasian skema RTK TOML v1

OmniRoute boleh menghuraikan, mengesahkan, menguji dan memasang fail penapis deklaratif menggunakan skema RTK TOML v1.
Medan yang disokong ialah `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty` dan ujian sebaris `[[tests.<filter>]]`.
Medan yang tidak diketahui, ungkapan nalar yang tidak sah atau tidak selamat, peraturan buang/simpan serentak, fail yang melebihi
1 MiB dan rujukan kepada penapis yang tidak diketahui akan ditolak. Fail yang gagal dalam ujian sebarisnya boleh
disahkan untuk pemeriksaan tetapi tidak boleh dipasang atau dimuatkan. Kegagalan memuatkan fail tersuai kekal
terbuka apabila gagal: fail yang tidak sah akan dilangkau dan penapis lain akan terus berfungsi.

OmniRoute menerima output alat selepas klien selesai menangkapnya, jadi `filter_stderr = true`
tidak boleh mengubah penangkapan proses. Medan ini diterima sebagai tanpa operasi dan pengesahan mengembalikan amaran.
Hal ini sengaja diterangkan sebagai **keserasian skema RTK TOML v1**, bukannya keserasian penuh
dengan boleh laku RTK, cangkuk shell, pelaksanaan perintah Rust atau susun atur stor amanahnya.

Paparan RTK lanjutan pada papan pemuka menerima TOML yang ditampal atau dimuat naik. Pengesahan adalah baca sahaja.
Pemasangan menulis `DATA_DIR/rtk/filters.toml` secara atomik dengan keizinan terhad dan menyegarkan
katalog penapis langsung tanpa perlu dimulakan semula. Menggantikan fail sedia ada memerlukan pengesahan `overwrite`
secara jelas dan menghasilkan `DATA_DIR/rtk/filters.toml.bak` terlebih dahulu.

## DSL Penapis

Penapis menggunakan skema JSON yang diterangkan dalam [Format Peraturan Pemampatan](./COMPRESSION_RULES_FORMAT.md).
Masa jalan menggunakan peringkat berikut mengikut turutan:

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> buang/sertakan baris
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

Medan penting:

| Medan                        | Tujuan                                                                        |
| ---------------------------- | ----------------------------------------------------------------------------- |
| `rules.stripAnsi`            | Mengalih keluar jujukan warna/kawalan terminal sebelum pemadanan              |
| `rules.filterStderr`         | Menormalkan awalan stderr lazim sebelum pemadanan/penapisan                   |
| `rules.replace`              | Menggunakan penggantian ungkapan nalar secara berurutan                       |
| `rules.matchOutput`          | Mengembalikan ringkasan padat apabila output sepadan dengan keadaan diketahui |
| `rules.matchOutput[].unless` | Melangkau pintasan apabila terdapat corak ralat/kegagalan                     |
| `rules.dropPatterns`         | Mengalih keluar baris yang mengganggu                                         |
| `rules.includePatterns`      | Mengutamakan baris yang boleh diambil tindakan                                |
| `rules.collapsePatterns`     | Meruntuhkan baris sepadan yang berulang                                       |
| `rules.deduplicate`          | Ikut serta bagi setiap penapis: meruntuhkan baris pendua berturut-turut       |
| `rules.truncateLineAt`       | Pemangkasan setiap baris yang selamat untuk Unicode                           |
| `rules.onEmpty`              | Mesej sandaran jika semua baris ditapis keluar                                |
| `tests[]`                    | Sampel sebaris yang digunakan oleh pintu pengesahan                           |

Penapis terbina dalam dijangka menyertakan sampel `tests[]` sebaris. Penapis tersuai juga sepatutnya
menyertakannya, terutamanya apabila dikongsi merentas projek.

## Penyahduplikasian Baris (dua lapisan)

RTK menggabungkan baris pendua pada dua lapisan bebas:

1. **`deduplicate` bagi setiap penapis (pilihan serta aktif, lalai `false`).** Penapis boleh menetapkan `rules.deduplicate: true`
   untuk menggabungkan baris pendua berturutan _dalam output sepadan penapis tersebut_, sebelum pemangkasan.
   Proses ini dijalankan dalam `lineFilter.ts`. Untuk penapis legasi, ia didayakan secara automatik apabila penapis mentakrifkan
   `collapsePatterns`. Skema: `deduplicate: z.boolean().default(false)` dalam
   `open-sse/services/compression/engines/rtk/filterSchema.ts`.
2. **`deduplicateThreshold` seluruh enjin (lalai `3`).** Selepas semua penapis dijalankan, enjin menggabungkan
   sebarang jujukan `>= deduplicateThreshold` baris berturutan yang serupa merentas keseluruhan hasil
   (`deduplicateRepeatedLines`, digunakan dalam `engines/rtk/index.ts`). Nilai ini dihadkan kepada 2–100 ketika
   penormalan.

Proses bagi setiap penapis dijalankan dahulu (dalam penapis), manakala proses seluruh enjin dijalankan terakhir (pada output
yang telah digabungkan), maka kedua-duanya berfungsi bersama tanpa pengiraan berganda.

## Pengumpulan Baris (`enableGrouping`)

Apabila `rtkConfig.enableGrouping` ialah `true` (lalai `false`), RTK menjalankan proses tambahan `groupSimilarLines`
pada hasil selepas penyahduplikasian yang menggabungkan jujukan baris berturutan yang _hampir setara_ (bukan serupa bait demi bait).
`rtkConfig.groupingThreshold` (lalai `3`) ialah panjang jujukan minimum yang mencetuskan
pengumpulan. Ini ialah padanan berstruktur kepada `deduplicateThreshold`: penyahduplikasian mengendalikan pengulangan tepat,
manakala pengumpulan mengendalikan "bentuk yang sama dengan sedikit perbezaan". Kedua-dua bendera merupakan sebahagian daripada JSON `rtkConfig`
yang disimpan dalam jadual `key_value` (lihat Konfigurasi di atas), maka tetapan tersebut kekal selepas dimulakan semula.

## Penyampai Struktur (ikut serta)

Hasil alat boleh diringkaskan mengikut formatnya dan bukannya dipotong oleh penapis. Ini dimatikan secara lalai dan memerlukan semua: bendera ciri `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` (lihat [Bendera Ciri](../reference/FEATURE_FLAGS.md) ), `rtkConfig.enableRenderers: true`, `rtkConfig.applyToToolResults: true` dan permintaan yang dasar pemampatannya membenarkan RTK (permintaan `safe` tidak pernah dijalankan RTK, jadi ia tidak pernah sampai ke laluan ini). Dengan mana-mana daripadanya dimatikan, output adalah sama bait dengan saluran paip warisan. Bendera dibaca sekali setiap permintaan di titik masuk mampatan dan bergerak dengan permintaan ke kunci hafalan dan kepada pekerja mampatan; ia tidak boleh ditetapkan daripada `stepConfig`.

Format pertama ialah `git diff` bersatu (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`). Ia menyimpan setiap pengepala fail, metadata penting (dicipta, dipadam, dinamakan semula, disalin dan fail ditukar mod), setiap pengepala sekerat dan setiap baris yang diubah, menambah kiraan `# +N -M` setiap fail yang dikira daripada keseluruhan input dan menjatuhkan id gumpalan dan konteks yang tidak berubah. Penghantaran tinggal di `engines/rtk/renderers/structural.ts`:

- Ia berjalan pada output asal, sebelum mana-mana penapis, deup atau pemotongan. Ringkasan yang diterima pergi terus ke perakaunan token dan pengekalan output mentah.
- Format datang daripada perintah shell berkorelasi (`git diff` / `git show`) apabila ada, sebaliknya daripada tandatangan berbeza pada baris pertama. Alat bukan cangkerang, teks pembantu dan blok kod tidak pernah dihalakan ke sini, dengan satu pengecualian: alat `Grep` asli (lihat "Padanan Carian" di bawah), dipilih mengikut nama alat; dalam badan Respons hanya `local_shell_call_output` yang layak ialah. blok Anthropic `tool_result` bertanda `is_error: true` atau membawa `cache_control` dikembalikan tanpa disentuh, seperti sebelumnya.
- Perbezaan yang diiktiraf yang tidak boleh diringkaskan dengan betul dikembalikan** tidak berubah** : gabungan (gabungan) perbezaan, penanda konflik, bahagian binari (`Binary files … differ`, `GIT binary patch`), bongkah yang diisytiharkan kiraan baris tidak sepadan, keluaran beza perkataan (`--word-diff`, `--color-words` atau bongkah tanpa baris yang diubah), bahagian terpotong atau teks mengekori. Perkara yang sama berlaku apabila ringkasan melebihi `maxLinesPerResult` / `maxCharsPerResult` (selepas skala keamatan `effectiveMaxLines`, yang tidak pernah turun di bawah satu baris, jadi `maxLinesPerResult` `0` ialah belanjawan satu baris di sini; pada laluan warisan ia memotong sebarang output lebih panjang daripada satu baris tetapi mengekalkan kepala dan ekor penuh) atau tidak lebih kecil dalam token.
- Siling analisis: input melebihi 512 KiB, 8,192 baris atau 16 KiB (UTF-8 bait) pada satu baris melangkau penghurai dan menggunakan RTK warisan ; peraturan `rtk:structural:over-budget` direkodkan supaya kejadian boleh diukur.
- Projek atau penapis global yang sepadan dengan arahan, mana-mana penapis yang didayakan secara eksplisit atau penapis yang dipadankan dilumpuhkan secara eksplisit mengekalkan laluan lama. Senarai dibenarkan `rtkConfig.renderers` dipadankan dengan nama format (`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`, `aws`, nama pelari untuk output ujian dan format penyenaraian di bawah).

### Penyenaraian fail

`engines/rtk/renderers/fileListing.ts` meringkaskan senarai direktori dan fail. Setiap nama dan laluan disimpan; hanya lajur yang tidak membawa maklumat laluan digugurkan. Benarkan senarai nama dalam kurungan.

| Sumber (nama `rtkConfig.renderers` )                      | Diiktiraf oleh                                                                                                                                                    | Ringkasan                                                                                                                                                                                                                                                                                               |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ls -l` (`shell-ls`)                                      | perintah berkorelasi dengan kelompok pilihan pendek yang mengandungi `l`                                                                                          | baris `total`, kemudian `mode size name` setiap entri (pautan sym kekal `name -> target`). Kiraan pautan dan tarikh digugurkan; owner/group yang sama pada setiap baris menjadi satu baris `owner:group`, jika tidak, ia kekal setiap entri.                                                            |
| `find` (`shell-find`)                                     | perintah berkorelasi                                                                                                                                              | Laluan dihimpunkan mengikut direktori sebagai `dir/ (N)` ditambah nama yang diinden N, mengikut susunan penampilan pertama. Direktori dengan kurang daripada 3 entri mengekalkan laluan penuhnya.                                                                                                       |
| `tree` (`shell-tree`)                                     | arahan berkorelasi, atau (tiada arahan) garis akar, penyambung pada baris 2 dan pengaki yang kiraannya sepadan                                                    | Dua ruang setiap tahap dan bukannya melukis aksara (Unicode, ASCII dan reka letak ruang tidak pecah), `/` selepas direktori yang mempunyai anak, pengaki dikekalkan secara verbatim.                                                                                                                    |
| `Glob` asli dan penyenaraian direktori (`native-listing`) | nama alat `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` atau `dir` (apa-apa kes) | Satu laluan setiap baris, secara pilihan di belakang pengepala `Found N files` yang kiraan mesti sepadan. Dikelompokkan seperti untuk `find`, tetapi larian laluan tamat apabila direktori berubah, kerana susunan hasil Glob adalah bermakna. Sampul surat `tool_result` / alat tidak pernah disentuh. |

Penyenaraian dikembalikan** tidak berubah** apabila mana-mana baris tidak dikelaskan: diagnostik (`find: …: Permission denied`, `ls: cannot open …`), nota pemangkasan, padanan carian (`path:12:text`), `Found N` atau kiraan pengaki pokok yang salah, pengakhiran CRLF/LF bercampur ( CR tunggal mungkin sebahagian daripada nama), atau pilihan yang mengubah reka letak (`ls -i` `-J` `-R`/`--full-time`, `find -exec` /`-printf`/`-print0`, `tree -f`/`-ls`/`-F` `-s`). penyenaraian CRLF dibaca dan diringkaskan dengan LF. `ls` tanpa `-l`, paip ke apa-apa kecuali `head`/`tail`/`sort`/`uniq`/`cat` dan hasil `find` atau `ls` tanpa arahan berkorelasi kekal di laluan warisan. Tanpa penjimatan dalam token, atau melebihi garis RTK dan had aksara, yang asal juga disimpan.

### Cari padanan (`rg`, `grep`, `ag`, `Grep` asli )

`renderSearchMatches` (`renderers/searchMatches.ts`, format `shell-grep`) meringkaskan output carian mod kandungan, dengan setiap baris ialah `path:line:text` (`rg -n`, `grep -rn`). Setiap fail, dalam susunan pertama dilihat, ia mengekalkan laluan, jumlah bilangan padanan, lima padanan pertama verbatim (termasuk nombor baris) dan kiraan `(+N omitted)` ; pengepala `N matches in M files` satu baris membuka ringkasan. Perintah itu diiktiraf daripada panggilan shell berkorelasi (`rg`, `grep`, `ag`) dan output juga mesti dibuka seperti penyenaraian padanan, jika tidak, laluan warisan berjalan. Untuk `rg` dan `grep` arahan juga perlu meminta nombor baris (`-n`, `--line-number`, `--vimgrep`; yang terakhir `-n` / `-N` / `--no-line-number` menang): tanpa mereka awalan berangka adalah kandungan fail, bukan lokasi, jadi output kembali tidak berubah.

Alat `Grep` asli dihalakan oleh nama alatnya (tidak peka huruf besar-kecil) melalui `NATIVE_TOOL_ROUTES` dalam `structural.ts`, kerana RTK tidak pernah menjalankan penapis shell pada alat bukan cangkerang. Output mod kandungan diringkaskan dengan cara yang sama; pengepala `Found N matches` pilihan dan pengaki `[Showing results with pagination = …]` disimpan secara verbatim, jadi sampul surat itu kekal. `files_with_matches`, count dan output "tiada padanan" tidak dibuka seperti penyenaraian padanan dan kekal di laluan lama.

Pemapar mengesahkan keseluruhan penyenaraian dan menolak pada baris pertama yang tidak sesuai: garis konteks (`path-12-text`) atau pemisah `--`, notis `Binary file … matches`, ralat I/O seperti `rg: … No such file or directory`, garis kosong, medan baris bukan angka atau laluan dengan titik bertindih samar-samar (laluan pemacu Windows ). Oleh itu, penyenaraian yang bermula sah dan berakhir dengan baris yang tidak diketahui dikembalikan sepenuhnya, tidak sekali-kali dengan kiraan separa.

### Status Git (`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, format `git-status`) hanya menerima bentuk v1 teks: baris `## branch` pilihan, kemudian entri `XY path`. Ia mengekalkan kata kerja baris cawangan dan membahagikan entri kepada `staged`, `unstaged`, `unmerged`, `untracked` dan `ignored`, setiap satu dengan jumlahnya. Fail yang ditukar pada kedua-dua paksi (`MM`) muncul di bawah kedua-duanya, dengan huruf setiap paksi; menamakan semula dan salinan kekalkan kedua-dua belah (`R old.ts -> new.ts`). Entri berperingkat, tidak berperingkat dan tidak bercantum disenaraikan sepenuhnya; fail yang tidak dikesan dan diabaikan dikumpulkan mengikut direktori dengan jumlah dan tiga nama pertamanya. Laluan yang dipetik (nama dengan ruang atau bait khas) disenaraikan sebagai bertulis, tidak pernah dikumpulkan semula.

Perintah mesti meminta format ini (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); `git status` yang boleh dibaca manusia kekal di laluan warisan. keluaran `-z` (NUL dipisahkan), porselin v2, kod warna, huruf status tidak diketahui, nama semula tanpa kedua-dua belah pihak, baris `##` selepas baris pertama atau mana-mana garisan sesat dikembalikan sepenuhnya: `-z` dan v2 diiktiraf daripada arahan sahaja supaya mereka tidak pernah mencapai penapis pemotongan.

### Keluaran pelari ujian (Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) meringkaskan larian ujian yang terbukti lulus. Format dinamakan oleh perintah berkorelasi (`vitest`, `jest`, `pytest`, juga di belakang `npx`, `pnpm exec`, `yarn`, `python -m` dan `uv run`); skrip pakej seperti `npm test` hanya laluan apabila output itu sendiri mengenal pasti pelari. Tanpa arahan tiada apa yang dapat ditebak. Nama senarai dibenarkan `rtkConfig.renderers` ialah `test-vitest`, `test-jest` dan `test-pytest`, dan ringkasan yang diterima ditandakan `rtk-render:test-summary`.

- **disimpan:** jumlah pelari sendiri (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` dan garis `N passed, M skipped in Xs` akhir), di belakang nota satu baris dengan bilangan garis kemajuan yang diabaikan. Melepasi garisan setiap fail, setiap ujian dan titik kemajuan digugurkan.
- **Klasifikasi adalah ketat.** Output dibaca dengan kod ANSI dialih keluar (ringkasan tidak membawa apa-apa), dan setiap baris bukan kosong mestilah satu yang dicetak oleh pelari untuk larian lulus. Kiraan pelari mesti bersetuju antara satu sama lain (jumlah yang diisytiharkan sama dengan hasil) dan dengan garis kemajuan (titik pytest dan garis `PASSED` terhadap kiraan akhir, Vitest dan baris setiap fail Jest terhadap kiraan fail dan suite), dan ringkasan akhir mesti ada. `failed: 0` / `0 failed` diterima; mana-mana kiraan gagal atau ralat melebihi sifar adalah tidak. Pengawal kegagalan `renderTestGreen` (`hasFailureSignal`) berjalan di atas garisan yang disimpan.
- **Apa-apa lagi dikembalikan sepenuhnya** , tidak diserahkan kepada penapis legasi: kegagalan, syot kilat perbezaan atau surih tindanan, konsol atau blok `stdout |`, amaran pytest, jadual liputan, ringkasan yang tiada atau dipotong, tajuk Jest bertele-tele, xdist atau keluaran mod jam tangan, kod lukis semula terminal (pergerakan kursor, garisan padam), format pelari bercampur atau kiraan yang tidak menjumlahkan.
- Input ke atas siling analisis di atas masih menggunakan RTK warisan (perintah ujian ke atas rekod siling `rtk:structural:over-budget`).

**Log berulang** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`, nama format `docker-logs`). Format datang daripada arahan berkorelasi sahaja. Pemapar meruntuhkan larian baris `>= 3` yang serupa bait, berturut-turut dan rutin (tahap `TRACE`, `DEBUG`, `INFO`, `NOTICE`, dengan awalan karang dan cap masa pilihan) ke dalam baris pertama ditambah `[N repetições omitidas]`, dengan `N` ialah bilangan baris yang digugurkan. Ia dikira berjalan dengan pembantu yang sama yang digunakan penyahduplikator lama (`identicalRunLength`), yang outputnya tidak berubah. Semua yang lain disalin secara verbatim dan mengikut tertib: tahap diagnostik (`WARN`, `ERROR`, `FATAL`, ...) walaupun diulang, baris rutin yang menyebut perkataan kegagalan daripada perbendaharaan kata keterukan yang dikongsi atau membawa hasil (`started`, `finished`, `listening`, ...), garisan kesinambungan (bingkai tindanan, muatan, baris rekod kesinambungan yang dimiliki) dan garisan rutin kesinambungan. Dua letusan yang dipisahkan oleh mana-mana baris lain dikira secara berasingan. Input yang sudah mengandungi garis berbentuk seperti penanda peninggalan adalah samar-samar dan dikembalikan tidak berubah, seperti mana-mana teks tanpa larian untuk runtuh.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) memampatkan satu dokumen JSON yang diinden. Ia mengesahkan keseluruhan teks dengan `JSON.parse` dan kemudian mengalih keluar hanya ruang putih antara token (ruang, tab, CR, LF) dengan imbasan sedar rentetan linear, jadi outputnya bukan pensiri semula: susunan kekunci, kekunci pendua, leksem nombor (`9007199254740993`, `1.50`, `1E+400`) dan rentetan melarikan diri kerana ia masuk ke dalam bait, ke dalam rentetan.

- Penghalaan: perintah berkorelasi mestilah `jq`, `cat <file>.json` atau `aws` tanpa bendera `--output` atau `--output json` (mana-mana `--output` lain kekal pada laluan warisan). Teks mesti bermula dengan `{` atau `[`. Panggilan tanpa arahan tidak pernah dihalakan ke JSON. Senarai dibenarkan `rtkConfig.renderers` sepadan dengan `json-output` untuk `jq`/`cat` dan `aws` untuk `aws`, nama yang sama yang digunakan oleh pengesan warisan.
- Sudah padat JSON, atau dokumen tanpa ruang kosong untuk dialih keluar, dikembalikan** tidak berubah** . Tiada mod pensampelan atau peninggalan.
- Teks yang bukan satu dokumen yang sah (dipotong, koma mengekor, beberapa dokumen bercantum, perkataan mengekor) dikembalikan tidak berubah.
- Dokumen padat yang tidak sesuai dengan `maxCharsPerResult` dikembalikan tidak berubah, seperti mana-mana format lain.
- Input ke atas siling analisis (512 KiB, 8,192 baris, 16 KiB pada satu baris) pergi ke RTK warisan tanpa penghurai dipanggil (`rtk:structural:over-budget`).
- Dengan laluan struktur dihidupkan, panggilan yang dihalakan ke JSON tidak lagi mencapai pemapar `structured-table` lama: susunan JSON objek dipadatkan dengan setiap baris dan lajur, atau disimpan utuh, bukannya dipotong ke meja. Penyampai jadual tidak berubah dan masih menyediakan setiap kes lain (tanda mati, input belanjawan berlebihan, arahan berbeza).

## Pembuangan Komen Kod (`stripCodeComments` / `preserveDocstrings`)

Apabila `rtkConfig.applyToCodeBlocks` didayakan, RTK juga boleh membuang komen daripada blok kod berpagar:

- `stripCodeComments` (lalai `false`) — pilihan serta aktif. Apabila `true`, RTK membuang komen daripada blok berpagar JavaScript
  dan TypeScript. Pada masa lalu, bendera ini dibaca tetapi tidak pernah digunakan, maka nilai lalainya kekal
  sebagai "kekalkan" untuk mengelakkan perubahan produksi secara senyap.
- `preserveDocstrings` (lalai `true`) — apabila membuang komen, komen blok JSDoc/`/** … */`
  dikekalkan (komen tersebut mengandungi dokumentasi API yang lebih bernilai daripada bait yang digunakannya). Tetapkan kepada `false` untuk turut membuang
  komen tersebut.

Pembuangan komen dilaksanakan dalam `open-sse/services/compression/engines/rtk/codeStripper.ts`. Ia menggunakan
**penghurai TypeScript** (bukan regex), supaya literal rentetan, templat dan regex tidak sekali-kali disalah anggap
sebagai komen, dan proses dibatalkan sepenuhnya apabila JSX dikesan (supaya komen bekas ungkapan JSX
tidak sekali-kali dirosakkan). Pembuangan komen pada masa ini hanya digunakan untuk **JavaScript dan TypeScript** — bahasa lain
dalam set `CodeLanguage` milik pembuang tersebut (Python, Rust, Go, Ruby, Java) mempunyai penggabungan baris kosong dan
ruang putih tetapi tiada pembuangan komen. Proses blok yang dibuang ditandai `rtk:code-strip` dalam
`rulesApplied`.

> **Nota — pengekodan GCF / jadual ialah enjin yang berasingan.** RTK **tidak** mengandungi pengekod JSON jadual/berkolum
> "GCF" (Graph Compact Format). Pengekod tersebut — yang menggantikan pengekod lama
> `omni-tabular` — berada dalam enjin **headroom**
> (`open-sse/services/compression/engines/headroom/`, dengan codec vendor di bawah
> `headroom/gcf/`). Ia tidak berkaitan dengan talian paip penapis RTK yang didokumentasikan di sini.

## Konfigurasi

Tetapan global tersedia melalui `/api/settings/compression`. Tetapan khusus RTK juga
tersedia melalui `/api/context/rtk/config`.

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

`enabledFilters` dan `disabledFilters` menggunakan ID penapis, contohnya `test-vitest` atau `git-diff`.

Struktur penuh `rtkConfig` ditakrifkan oleh `RtkConfig` / `DEFAULT_RTK_CONFIG` dalam
`open-sse/services/compression/types.ts`. Keseluruhan objek disimpan sebagai satu nilai JSON dalam
jadual SQLite `key_value` di bawah `namespace = "compression"`, `key = "rtkConfig"`
(`src/lib/db/compression.ts`), dan dinormalkan semasa dibaca oleh `normalizeRtkConfig`. Oleh itu, setiap medan di bawah
— termasuk `enableGrouping`, `groupingThreshold`, `stripCodeComments`, dan `preserveDocstrings` —
melalui proses pergi balik dalam stor yang sama dan kekal tersedia selepas dimulakan semula.

| Kunci                  | Lalai   | Tujuan                                                                                                 |
| ---------------------- | ------- | ------------------------------------------------------------------------------------------------------ |
| `deduplicateThreshold` | `3`     | Seluruh enjin: bilangan minimum baris serupa berturut-turut untuk diringkaskan (dihadkan kepada 2–100) |
| `enableGrouping`       | `false` | Pilihan ikut serta: ringkaskan rentetan baris berturut-turut yang hampir setara                        |
| `groupingThreshold`    | `3`     | Rentetan minimum baris serupa berturut-turut yang mencetuskan pengelompokan                            |
| `stripCodeComments`    | `false` | Pilihan ikut serta: alih keluar komen daripada blok kod berpagar (memerlukan `applyToCodeBlocks`)      |
| `preserveDocstrings`   | `true`  | Semasa membuang komen, kekalkan blok JSDoc/`/** … */`                                                  |

## API

| Laluan                             | Kaedah | Tujuan                                             |
| ---------------------------------- | ------ | -------------------------------------------------- |
| `/api/context/rtk/config`          | GET    | Baca konfigurasi RTK                               |
| `/api/context/rtk/config`          | PUT    | Kemas kini konfigurasi RTK                         |
| `/api/context/rtk/filters`         | GET    | Senaraikan katalog penapis dan diagnostik pemuatan |
| `/api/context/rtk/import`          | POST   | Sahkan atau pasang fail skema RTK TOML v1          |
| `/api/context/rtk/test`            | POST   | Pratonton pemampatan RTK untuk satu muatan teks    |
| `/api/context/rtk/raw-output/[id]` | GET    | Baca output mentah tersunting yang disimpan        |
| `/api/compression/preview`         | POST   | Pratonton sebarang mod pemampatan                  |

Muatan ujian RTK:

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Muatan pratonton pemampatan:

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

Laluan pengurusan memerlukan pengesahan pengurusan papan pemuka atau dasar kunci API yang sepadan.

Muatan pengesahan RTK TOML:

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

Gunakan `"action": "install"` untuk memasang fail yang telah disahkan secara global. Tambahkan `"overwrite": true` hanya
selepas menyemak dan mengesahkan penggantian fail global yang sedia ada.

## Pemulihan Output Mentah

RTK biasanya hanya mengembalikan teks yang dimampatkan. Untuk penyahpepijatan, `rawOutputRetention` boleh mengekalkan output mentah yang telah disunting:

| Nilai      | Tingkah laku                                                          |
| ---------- | --------------------------------------------------------------------- |
| `never`    | Jangan kekalkan output mentah                                         |
| `failures` | Kekalkan hanya output yang berkemungkinan menunjukkan kegagalan       |
| `always`   | Kekalkan setiap output mentah RTK yang dimampatkan, selepas suntingan |

Fail yang dikekalkan ditulis di bawah:

```txt
DATA_DIR/rtk/raw-output/
```

Rahsia disunting sebelum penyimpanan, termasuk token pembawa lazim, kunci API, token Slack,
kunci akses AWS dan nilai berbentuk penetapan `token=...`, `secret=...`, `password=...`. Analitis
hanya menyimpan ID penuding, saiz dan metadata cincangan.

## Get Pengesahan

Get pengesahan berfokus menjalankan ujian penapis sebaris terbina dalam tanpa menggunakan perintah luaran melalui shell:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

Get RTK yang lebih luas ialah:

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Jalankan get pemampatan luas sebelum keluaran:

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## Memperluas RTK

1. Tambah atau kemas kini fail JSON penapis.
2. Sertakan sekurang-kurangnya satu sampel `tests[]` yang membuktikan tingkah laku penting.
3. Tambah lekapan di bawah `tests/unit/compression/fixtures/rtk/` untuk keluarga perintah baharu.
4. Tambah liputan pengesanan perintah apabila memperkenalkan kelas output baharu.
5. Jalankan get pengesahan dan get RTK yang lebih luas.
6. Jika penapis adalah setempat untuk projek, komit `.rtk/filters.json` dan segarkan semula `.rtk/trust.json` hanya selepas semakan.

---

## Tahap Intensiti (v3.8.16 +)

RTK menyokong** 3 tahap keamatan** yang trade off antara** keagresifan mampatan** dan** keselamatan** . Tahap ditetapkan melalui `config.intensity` dalam konfigurasi enjin.

### 3 Tahap

| Tahap              | Belanjawan talian (`maxLinesPerResult` x) | Kepala / ekor disimpan | Simpanan token | risiko        | Terbaik untuk                       |
| ------------------ | ----------------------------------------- | ---------------------- | -------------- | ------------- | ----------------------------------- |
| `minimal`          | x1.5 (180 baris pada lalai 120)           | 24 / 24                | ~20-40%        | Sangat rendah | Pengeluaran dengan konteks kritikal |
| `standard` (lalai) | x1 (120 baris)                            | 24 / 24                | ~50-70%        | rendah        | Sesi pengekodan harian              |
| `aggressive`       | x0.5 (60 baris)                           | 16 / 16                | ~70-90%        | Sederhana     | Sesi panjang, penjimatan maksimum   |

Intensiti hanya skala** bajet line/char** . Ia bukan suis keselamatan: setiap peringkat penapis berjalan pada setiap peringkat, jadi `minimal` masih menjatuhkan baris padanan `dropPatterns` penapis dan masih menggunakan `includePatterns`.

### Di mana Pemangkasan Berlaku

Belanjawan dikira dalam `open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`), diskalakan ke `maxLinesPerResult` / `maxCharsPerResult` di tapak panggilan (`index.ts:369-374`), dan dikuatkuasakan oleh `smartTruncate()` (`engines/rtk/smartTruncate.ts`):

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

Kedua-dua** kepala** dan** ekor** setiap bahagian dipelihara; kandungan tengah digugurkan apabila pemangkasan bermula. Garis keterukan dan baris yang sepadan dengan `preserve.*Patterns` penapis disimpan di luar kepingan tersebut dan penanda `[rtk:truncated N lines]` dikira semula selepas pas char, jadi nombor dalam teks sentiasa sepadan dengan apa yang tiada.

Apabila `maxLinesPerResult` ialah `1` atau lebih dan belanjawan berskala terlalu kecil untuk kepala dan ekor penuh, penutup akhir mengecut kedua-duanya mengikut perkadaran sehingga muat, disertakan garis penanda. Garis keterukan masih berada di atas, jadi output dengan kebanyakannya boleh lebih panjang daripada belanjawan. Langkah baris ini sentiasa meninggalkan baris pertama dan terakhir, jadi hasil terkecilnya ialah tiga baris; had aksara masih boleh dipotong lagi. `0` menyimpan kepala dan ekor penuh, dan `headLines` / `tailLines` penapis sendiri tidak pernah mengecil.

### Apa yang Kekal berbanding Apa yang Dapat Dipotong

| kandungan                   | minima        | standard      | agresif       |
| --------------------------- | ------------- | ------------- | ------------- |
| Ralat / jejak tindanan      | ✅ dipelihara | ✅ dipelihara | ✅ dipelihara |
| Kegagalan ujian             | ✅ dipelihara | ✅ dipelihara | ✅ dipelihara |
| Ralat binaan                | ✅ dipelihara | ✅ dipelihara | ✅ dipelihara |
| Lulus ujian (verbose)       | ✅ dipelihara | 🟡 rebah      | 🟡 rebah      |
| Output rutin (log maklumat) | 🟡 rebah      | 🟡 rebah      | ❌ jatuh      |
| Bar kemajuan                | 🟡 rebah      | ❌ jatuh      | ❌ jatuh      |
| Sepanduk / seni ASCII       | 🟡 rebah      | ❌ jatuh      | ❌ jatuh      |

### Jaminan peringkat talian

- **Garis hasil bertahan.** Garis status keluar (`exit code 0` / `exit code 1`), token status huruf besar seperti skrip yang dicetak pada cek yang berlalu, dan penanda `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]` saluran paip sendiri dikecualikan daripada `dropPatterns`, sentiasa disimpan oleh `includePatterns` dan tidak pernah runtuh (`severityVocabulary.ts:isOutcomeLine`, dipanggil dari `lineFilter.ts`). Baris per-test verbose (baris per-test yang berakhir dengan `ok`, atau baris `PASS` yang menamakan fail ujian) masih boleh digugurkan: untuk itulah senarai jest/cargo include.
- **Penapis hanya boleh memadamkan baris apabila arahannya disahkan.** Pemilihan penapis juga kembali kepada `match.patterns` penapis itu sendiri, dan satu kandungan yang dipukul ialah keyakinan `0.25`. Oleh itu, peringkat pemadaman baris (`includePatterns` / `dropPatterns` / `collapsePatterns`) memerlukan keyakinan pengesan `>= 0.5` atau corak `commands` penapis sendiri yang sepadan dengan arahan yang dikesan (`index.ts:258`, `filterLoader.ts:filterMatchesCommand`). Pada bukti yang lebih lemah penapis masih menyumbang corak preserve/priority, ia tidak boleh memadamkan apa-apa.
- **Keputusan berbilang fail dihapuskan setiap fail.** Hasil alat yang menggabungkan beberapa fail (`--- path ---`, `=== path ===`, `<file path=...>`) dibahagikan kepada segmen dan setiap satu menyimpan pengepalanya sendiri serta sepotong kandungannya sendiri, masing-masing dengan kiraan jatuhnya sendiri (`smartTruncate.ts:splitFileSegments`). Kurang daripada dua pengepala bermakna tiada perpecahan, jadi bacaan satu fail tidak akan dibentuk semula.
- **Bacaan bukan cangkerang tidak dihadkan pada satu pukulan pengesan kandungan.** Untuk alat gaya `read`/`glob`/`grep` klasifikasi memerlukan dua corak kandungan sejajar sebelum topi line/char generik digunakan (`index.ts:isDocumentLikeRead`).

### Memilih Intensiti yang Tepat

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

### Mengkonfigurasi Intensiti

**Per-combo** (dalam konfigurasi kombo):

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

**Secara pemrograman** :

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) ialah `CompressionEngine` dan tidak mempunyai kaedah `updateConfig`. Kemas kini konfigurasi enjin melalui pembantu pendaftaran sebaliknya:

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### Mengesahkan Kesan

Gunakan** Sahkan Pintu** (lihat di bawah) untuk mengesahkan penapis anda selamat pada intensiti pilihan anda:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## Pembangunan Penapis Tersuai (v3.8.16 +)

Direktori `engines/rtk/filters/` mengandungi** 49 + penapis terbina dalam fail JSON** . Anda boleh menambah sendiri untuk memampatkan output daripada alatan tersuai yang tidak dilindungi oleh lalai.

### Skema Penapis (Zod)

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

### Contoh: Penapis Traceback Python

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

### Memuatkan Penapis Tersuai

Letakkan fail di lokasi yang dikenali:

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

Penapis dimuatkan secara automatik pada permulaan melalui `loadRtkFilters()` dalam `open-sse/services/compression/engines/rtk/filterLoader.ts`. Pemuat menemui penapis daripada:

- Katalog terbina dalam: `open-sse/services/compression/engines/rtk/filters/`
- Direktori pengguna: `~/.omniroute/rtk/filters/`
- Direktori projek: `<project>/.rtk/filters/`

Untuk memuatkan penapis secara pemrograman:

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### Pengesahan

Penapis disahkan terhadap skema Zod semasa dimuatkan. Penapis dengan struktur yang buruk akan gagal memuatkan dan log ralat:

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

Untuk mengesahkan semua penapis yang dipasang, hubungi `runRtkFilterTests()` yang dieksport daripada `open-sse/services/compression/engines/rtk/verify.ts`.

### Amalan Terbaik

1. **Sentiasa sertakan `tests[]`** — mereka membuktikan penapis anda berfungsi dan menghalang regresi
2. **Gunakan `matchOutput` untuk litar pintas** — jika satu baris bercerita, gantikan keseluruhan blok
3. **Lebih suka `keep` daripada `strip`** peraturan "sentiasa pelihara" eksplisit — adalah lebih selamat daripada "sentiasa alih keluar"
4. **Uji pada semua 3 tahap keamatan** — `minimal` hanya meluaskan belanjawan talian, jadi penapis yang memadam terlalu banyak sama-sama kelihatan di sana; `aggressive` masih harus mengekalkan ralat
5. **Gunakan medan `unless`** litar pintas pengawal — dengan "jangan cetuskan jika X ada"

---

## Pemulihan Output Mentah & Sahkan Gerbang

Apabila RTK memampatkan output secara agresif, anda boleh** memulihkan teks asal** untuk penyahpepijatan, audit atau main semula.

### Cara Pemulihan Output Mentah Berfungsi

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

### Mendayakan Storan Output Mentah

**Per-permintaan** (dalam konfigurasi kombo):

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

**Lalai** : `rawOutput.enabled: false` (menjimatkan storan).

### Kos Penyimpanan

| Per-permintaan            | Had 1MB      | Had 10MB      |
| ------------------------- | ------------ | ------------- |
| Purata keluaran termampat | ~ 5KB        | ~ 5KB         |
| Keluaran mentah disimpan  | ~ 50-500KB   | ~ 500KB-5MB   |
| Dengan 1000 requests/day  | 50-500MB/day | 500MB-5GB/day |

> **Syor** : Hanya dayakan output mentah untuk** sesi penyahpepijatan** atau** pengauditan sampel** , bukan sentiasa hidup.

### Memulihkan Yang Asal

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

`pointerId` dikembalikan dalam `CompressionStats.rtkRawOutputPointers[]` selepas pemampatan. Lihat `open-sse/services/compression/engines/rtk/rawOutput.ts:102` untuk tandatangan fungsi.

### Gerbang Pengesahan

The** Pengesahan Penapis RTK** (`open-sse/services/compression/engines/rtk/verify.ts`) mengesahkan semua penapis terhadap `tests[]` mereka dan memastikan tingkah laku adalah betul pada semua 3 tahap keamatan.

**Panggil `runRtkFilterTests()`** untuk menjalankan pengesahan:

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

**Apa yang ia sahkan** :

1. Setiap penapis memuatkan dan melepasi pengesahan skema
2. Setiap kemasukan `tests[]` menghasilkan output yang dijangkakan
3. keamatan `minimal` meluaskan belanjawan talian (x1.5) tetapi masih menggunakan setiap peringkat penapis
4. keamatan `aggressive` mengekalkan ralat, kegagalan ujian dan surih tindanan
5. Output termampat tidak pernah lebih besar daripada input asal

- Sumber: `open-sse/services/compression/engines/rtk/` (modul enjin tambah `filters/`)

- **Sebelum menggabungkan pertukaran penapis** — sentiasa memastikan ujian lulus
- **Selepas menaik taraf enjin RTK** Skema — mungkin telah berubah
- **Secara berkala dalam pemantauan** — melindungi daripada hanyut dalam lekapan ujian
- **Apabila menambah keluarga tool/command baru** — membuktikan penapis baharu berfungsi

---

## Lihat Juga

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — Gambaran keseluruhan saluran paip mampatan penuh
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — Pendaftaran enjin dan enjin terbina dalam
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — Enjin tersuai, pek bahasa, saluran paip bertindan
- Sumber: `open-sse/services/compression/engines/rtk/` (modul enjin tambah `filters/`)
