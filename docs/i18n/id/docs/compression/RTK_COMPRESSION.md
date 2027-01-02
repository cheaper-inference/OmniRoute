# RTK Compression (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

Kompresi RTK adalah mesin kompresi OmniRoute yang memahami perintah untuk output terminal dan alat. Mesin ini
dirancang untuk sesi agen pengodean, tempat sebagian besar pertumbuhan konteks berasal dari log pengujian, output build,
derau pengelola paket, transkrip shell, output Docker, output git, dan stack trace.

RTK dapat berjalan langsung dengan `defaultMode: "rtk"` atau sebagai langkah pertama dalam pipeline bertumpuk, biasanya:

```txt
rtk -> caveman
```

Urutan tersebut terlebih dahulu mengompresi output mesin yang penuh derau, lalu memungkinkan Caveman memadatkan prosa yang tersisa.

RTK upstream melaporkan penghematan output perintah sebesar `60-90%`. Contoh sesi dalam README-nya berubah dari
`~118,000` token standar menjadi `~23,900` token RTK, yang berarti penghematan sebesar `79.7%` (`~80%`). OmniRoute menggunakan
rata-rata upstream tersebut untuk menghitung penghematan bertumpuk dengan kompresi input Caveman:

```txt
Rata-rata RTK:  80% dihemat
Input Caveman: 46% dihemat
Bertumpuk:     1 - (1 - 0.80) * (1 - 0.46) = 89.2% dihemat
Rentang:       1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## Apa yang Dikompresi

Katalog bawaan saat ini menyediakan 56 filter dalam kategori berikut:

| Kategori  | Contoh                                                        |
| --------- | ------------------------------------------------------------- |
| `git`     | `git status`, `git branch`, `git diff`, `git log`             |
| `test`    | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, Cargo tests    |
| `build`   | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx |
| `package` | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler |
| `shell`   | `ls`, `find`, `grep`, log shell generik                       |
| `docker`  | `docker ps`, log Docker                                       |
| `infra`   | Terraform, OpenTofu, `systemctl status`                       |
| `generic` | Output JSON, stack trace, fallback output generik             |

Detektor di `open-sse/services/compression/engines/rtk/commandDetector.ts` mengklasifikasikan output
sebelum pemilihan filter. Filter juga dapat dicocokkan berdasarkan pola perintah atau regex output
ketika kelas perintah saja tidak cukup.

## Resolusi Filter

RTK memuat filter dalam urutan berikut:

1. Filter proyek dari `.rtk/filters.toml` dan `.rtk/filters.json`, hanya jika dipercaya.
2. Filter global dari `DATA_DIR/rtk/filters.toml` dan `DATA_DIR/rtk/filters.json`.
3. Filter bawaan dari `open-sse/services/compression/engines/rtk/filters/`.

Dalam cakupan yang sama, filter skema RTK TOML v1 lebih diprioritaskan daripada filter JSON OmniRoute. Ekspresi TOML
`match_command` diperiksa sebelum pencocokan jenis perintah agar filter khusus perintah yang diimpor dapat
menggantikan filter yang lebih luas dalam cakupan tersebut. Cakupan proyek tetap lebih diprioritaskan daripada cakupan global,
apa pun format filenya.

Filter proyek sengaja dibatasi berdasarkan kepercayaan karena filter regex dapat mengubah cara output alat
ditampilkan kepada agen. File filter proyek diterima jika salah satu kondisi berikut terpenuhi:

- `rtkConfig.trustProjectFilters` bernilai `true`.
- `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1` ditetapkan.
- `.rtk/trust.json` berisi hash SHA-256 yang cocok untuk file filter proyek.

Contoh file kepercayaan:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

Hash tersebut terpisah: `filtersSha256` memercayai `.rtk/filters.json`, sedangkan `filtersTomlSha256`
memercayai `.rtk/filters.toml`. Mengedit salah satu file hanya membatalkan entri kepercayaannya sendiri. File global
dipasang oleh administrator dan menggunakan perilaku kepercayaan filter global yang sudah ada.

Filter kustom dapat berupa satu objek filter atau array objek filter. Filter kustom yang tidak valid akan
dilewati dan dilaporkan oleh diagnostik `/api/context/rtk/filters`. Filter bawaan yang tidak valid langsung menyebabkan kegagalan.

## Kompatibilitas skema RTK TOML v1

OmniRoute dapat mengurai, memvalidasi, menguji, dan menginstal file filter deklaratif menggunakan skema RTK TOML v1.
Bidang yang didukung adalah `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty`, dan pengujian inline `[[tests.<filter>]]`.
Bidang yang tidak dikenal, ekspresi reguler yang tidak valid atau tidak aman, aturan strip/keep yang digunakan secara bersamaan, file berukuran lebih dari
1 MiB, dan referensi ke filter yang tidak dikenal akan ditolak. File dengan pengujian inline yang gagal dapat
divalidasi untuk diperiksa, tetapi tidak dapat diinstal atau dimuat. Kegagalan pemuatan file kustom tetap
bersifat fail-open: file yang tidak valid akan dilewati dan filter lainnya akan terus berfungsi.

OmniRoute menerima keluaran alat setelah klien selesai menangkapnya, sehingga `filter_stderr = true`
tidak dapat mengubah penangkapan proses. Bidang tersebut diterima sebagai no-op dan validasi menghasilkan peringatan.
Hal ini sengaja dideskripsikan sebagai **kompatibilitas skema RTK TOML v1**, bukan kompatibilitas penuh
dengan executable RTK, hook shell, implementasi perintah Rust, atau tata letak trust store-nya.

Tampilan RTK lanjutan pada dasbor menerima TOML yang ditempelkan atau diunggah. Validasi bersifat hanya-baca.
Instalasi menulis `DATA_DIR/rtk/filters.toml` secara atomik dengan izin yang ketat dan memperbarui
katalog filter aktif tanpa memulai ulang. Mengganti file yang sudah ada memerlukan konfirmasi `overwrite`
secara eksplisit dan terlebih dahulu membuat `DATA_DIR/rtk/filters.toml.bak`.

## DSL Filter

Filter menggunakan skema JSON yang dijelaskan dalam [Format Aturan Kompresi](./COMPRESSION_RULES_FORMAT.md).
Runtime menerapkan tahapan berikut secara berurutan:

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> buang/sertakan baris
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

Bidang penting:

| Bidang                       | Tujuan                                                                          |
| ---------------------------- | ------------------------------------------------------------------------------- |
| `rules.stripAnsi`            | Menghapus urutan warna/kontrol terminal sebelum pencocokan                      |
| `rules.filterStderr`         | Menormalisasi prefiks stderr yang umum sebelum pencocokan/penyaringan           |
| `rules.replace`              | Menerapkan penggantian regex secara berurutan                                   |
| `rules.matchOutput`          | Mengembalikan ringkasan ringkas saat keluaran cocok dengan kondisi yang dikenal |
| `rules.matchOutput[].unless` | Melewati pintasan saat terdapat pola kesalahan/kegagalan                        |
| `rules.dropPatterns`         | Menghapus baris yang mengganggu                                                 |
| `rules.includePatterns`      | Memprioritaskan baris yang dapat ditindaklanjuti                                |
| `rules.collapsePatterns`     | Menciutkan baris berulang yang cocok                                            |
| `rules.deduplicate`          | Keikutsertaan per filter: menciutkan baris duplikat yang berurutan              |
| `rules.truncateLineAt`       | Pemotongan per baris yang aman untuk Unicode                                    |
| `rules.onEmpty`              | Pesan cadangan jika semua baris tersaring                                       |
| `tests[]`                    | Sampel inline yang digunakan oleh gerbang verifikasi                            |

Filter bawaan diharapkan menyertakan sampel `tests[]` inline. Filter kustom juga sebaiknya
menyertakannya, terutama ketika filter tersebut digunakan bersama di berbagai proyek.

## Deduplikasi Baris (dua lapisan)

RTK menciutkan baris duplikat pada dua lapisan yang independen:

1. **`deduplicate` per filter (opsional, default `false`).** Sebuah filter dapat menetapkan `rules.deduplicate: true`
   untuk menciutkan baris duplikat berurutan _dalam output yang cocok dengan filter tersebut_, sebelum pemotongan.
   Proses ini dijalankan di dalam `lineFilter.ts`. Untuk filter lama, opsi ini diaktifkan secara otomatis ketika filter mendefinisikan
   `collapsePatterns`. Skema: `deduplicate: z.boolean().default(false)` dalam
   `open-sse/services/compression/engines/rtk/filterSchema.ts`.
2. **`deduplicateThreshold` di seluruh engine (default `3`).** Setelah semua filter dijalankan, engine menciutkan
   setiap rangkaian `>= deduplicateThreshold` baris berurutan yang identik di seluruh hasil
   (`deduplicateRepeatedLines`, diterapkan dalam `engines/rtk/index.ts`). Nilainya dibatasi antara 2–100 saat
   normalisasi.

Proses per filter dijalankan lebih dahulu (di dalam filter), sedangkan proses di seluruh engine dijalankan terakhir (pada output
yang telah digabungkan), sehingga keduanya dapat digunakan bersama tanpa penghitungan ganda.

## Pengelompokan Baris (`enableGrouping`)

Ketika `rtkConfig.enableGrouping` bernilai `true` (default `false`), RTK menjalankan proses tambahan `groupSimilarLines`
pada hasil pascadeduplikasi yang menciutkan rangkaian baris berurutan yang _hampir ekuivalen_ (tidak identik secara byte).
`rtkConfig.groupingThreshold` (default `3`) adalah panjang minimum rangkaian yang memicu
pengelompokan. Ini merupakan padanan struktural bagi `deduplicateThreshold`: deduplikasi menangani pengulangan persis,
sedangkan pengelompokan menangani "bentuk yang sama dengan sedikit perbedaan". Kedua opsi tersebut merupakan bagian dari JSON `rtkConfig`
yang disimpan dalam tabel `key_value` (lihat Konfigurasi di atas), sehingga pengaturannya tetap dipertahankan setelah proses dimulai ulang.

## Perender Struktural (ikut serta)

Hasil alat dapat diringkas berdasarkan formatnya, bukan dipotong oleh filter. Ini tidak aktif secara default dan memerlukan semua: tanda fitur `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` (lihat [Tanda Fitur](../reference/FEATURE_FLAGS.md) ), `rtkConfig.enableRenderers: true`, `rtkConfig.applyToToolResults: true` dan permintaan yang kebijakan kompresinya mengizinkan RTK (permintaan `safe` tidak pernah berjalan RTK, sehingga tidak pernah mencapai jalur ini). Jika salah satunya dinonaktifkan, outputnya akan identik dengan byte ke pipeline lama. Bendera dibaca satu kali per permintaan pada titik masuk kompresi dan dikirimkan bersama permintaan ke kunci memoisasi dan ke pekerja kompresi; itu tidak dapat diatur dari `stepConfig`.

Format pertama adalah `git diff` terpadu (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`). Itu menyimpan setiap header file, metadata signifikan (file yang dibuat, dihapus, diganti namanya, disalin, dan diubah mode), setiap header bongkahan dan setiap baris yang diubah, menambahkan jumlah `# +N -M` per file yang dihitung dari seluruh input, dan menghilangkan id blob dan konteks yang tidak berubah. Pengiriman tinggal di `engines/rtk/renderers/structural.ts`:

- Ini berjalan pada keluaran asli, sebelum filter, penghapusan, atau pemotongan apa pun. Ringkasan yang diterima langsung menuju akuntansi token dan retensi output mentah.
- Formatnya berasal dari perintah shell yang berkorelasi (`git diff` / `git show`) jika ada, jika tidak, dari tanda tangan berbeda pada baris pertama. Alat non-shell, teks asisten, dan blok kode tidak pernah dirutekan ke sini, dengan satu pengecualian: alat `Grep` asli (lihat "Pencarian kecocokan" di bawah), dipilih berdasarkan nama alat; di badan Respons hanya `local_shell_call_output` yang memenuhi syarat. Anthropic `tool_result` blok bertanda `is_error: true` atau membawa `cache_control` dikembalikan tanpa disentuh, seperti sebelumnya.
- Perbedaan yang diketahui dan tidak dapat diringkas dengan tepat akan dikembalikan** tidak berubah** : gabungan (gabungan) perbedaan, penanda konflik, bagian biner (`Binary files … differ`, `GIT binary patch`), bongkahan yang jumlah barisnya dinyatakan tidak cocok, keluaran perbedaan kata (`--word-diff`, `--color-words`, atau bongkahan tanpa baris yang diubah), bagian terpotong atau teks tambahan. Hal yang sama berlaku ketika ringkasan melebihi `maxLinesPerResult` / `maxCharsPerResult` (setelah penskalaan intensitas `effectiveMaxLines`, yang tidak pernah berada di bawah satu baris, jadi `maxLinesPerResult` dari `0` adalah anggaran satu baris di sini; pada jalur lama, ia memotong keluaran apa pun yang lebih panjang dari satu baris tetapi tetap mempertahankan kepala dan ekor penuh) atau tokennya tidak lebih kecil.
- Plafon analisis: masukan lebih dari 512 KiB, 8.192 baris atau 16 KiB (UTF-8 bytes) pada satu baris melewati parser dan menggunakan warisan RTK; aturan `rtk:structural:over-budget` dicatat sehingga kejadiannya dapat diukur.
- Filter proyek atau global yang cocok dengan perintah, filter apa pun yang diaktifkan secara eksplisit, atau filter yang cocok yang dinonaktifkan secara eksplisit akan mempertahankan jalur lama. Daftar `rtkConfig.renderers` yang diizinkan dicocokkan dengan nama format (`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`, `aws`, nama runner untuk keluaran pengujian, dan format daftar di bawah).

### Daftar file

`engines/rtk/renderers/fileListing.ts` merangkum daftar direktori dan file. Setiap nama dan jalan disimpan; hanya kolom yang tidak membawa informasi jalur yang dibuang. Daftar nama yang diizinkan dalam tanda kurung.

| Sumber (nama `rtkConfig.renderers` )                | Diakui oleh                                                                                                                                                  | Ringkasan                                                                                                                                                                                                                                                                               |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ls -l` (`shell-ls`)                                | perintah berkorelasi dengan cluster opsi pendek yang berisi `l`                                                                                              | baris `total`, lalu `mode size name` per entri (symlink tetap `name -> target`). Jumlah dan tanggal tautan dihilangkan; owner/group yang identik pada setiap baris menjadi satu baris `owner:group`, jika tidak maka akan tetap per entri.                                              |
| `find` (`shell-find`)                               | perintah yang berkorelasi                                                                                                                                    | Jalur dikelompokkan berdasarkan direktori sebagai `dir/ (N)` ditambah N nama yang menjorok ke dalam, sesuai urutan kemunculan pertama. Direktori dengan kurang dari 3 entri mempertahankan jalur lengkapnya.                                                                            |
| `tree` (`shell-tree`)                               | perintah berkorelasi, atau (tanpa perintah) baris root, konektor pada baris 2 dan footer yang jumlahnya cocok                                                | Dua spasi per level alih-alih menggambar karakter (Unicode, ASCII, dan tata letak tanpa spasi), `/` setelah direktori yang memiliki anak, footer disimpan kata demi kata.                                                                                                               |
| `Glob` asli dan daftar direktori (`native-listing`) | nama alat `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` atau `dir` (apapun) | Satu jalur per baris, opsional di belakang header `Found N files` yang jumlahnya harus cocok. Dikelompokkan seperti untuk `find`, tetapi rangkaian jalur berakhir ketika direktori berubah, karena urutan hasil Glob bermakna. Amplop pesan `tool_result` / alat tidak pernah disentuh. |

Daftar dikembalikan** tidak berubah** ketika ada baris yang tidak diklasifikasikan: diagnostik (`find: …: Permission denied`, `ls: cannot open …`), catatan pemotongan, pencarian yang cocok (`path:12:text`), jumlah `Found N` atau footer pohon yang salah, akhiran CRLF/LF yang tercampur (satu-satunya CR mungkin merupakan bagian dari sebuah nama), atau opsi yang mengubah tata letak (`ls -i`/`-R`/`--full-time`, `find -exec` /`-printf`/`-print0`/`-ls`, `tree -f`/`-F`/`-s`/`-J`). daftar CRLF dibaca dan diringkas dengan LF. `ls` tanpa `-l`, pipa menjadi apa pun kecuali `head`/`tail`/`sort`/`uniq`/`cat` dan hasil `find` atau `ls` tanpa perintah yang berkorelasi tetap berada di jalur lama. Tanpa menyimpan token, atau di atas batas baris dan karakter RTK, dokumen asli juga akan disimpan.

### Pencarian yang cocok (`rg`, `grep`, `ag`, `Grep` asli )

`renderSearchMatches` (`renderers/searchMatches.ts`, format `shell-grep`) merangkum keluaran pencarian mode konten, dengan setiap baris adalah `path:line:text` (`rg -n`, `grep -rn`). Per file, dalam urutan pertama kali dilihat, ia menyimpan jalur, jumlah total kecocokan, lima kecocokan pertama kata demi kata (termasuk nomor baris) dan jumlah `(+N omitted)` ; header `N matches in M files` satu baris membuka ringkasan. Perintah ini dikenali dari panggilan shell yang berkorelasi (`rg`, `grep`, `ag`) dan outputnya juga harus terbuka seperti daftar kecocokan, jika tidak, jalur lama akan berjalan. Untuk `rg` dan `grep` perintahnya juga harus menanyakan nomor baris (`-n`, `--line-number`, `--vimgrep`; yang terakhir dari `-n` / `-N` / `--no-line-number` menang): tanpanya, awalan numerik adalah konten file, bukan lokasi, sehingga output tidak berubah.

Alat `Grep` asli dirutekan berdasarkan nama alatnya (tidak peka huruf besar-kecil) melalui `NATIVE_TOOL_ROUTES` di `structural.ts`, karena RTK tidak pernah menjalankan filter shell pada alat non-shell. Output mode konten diringkas dengan cara yang sama; header `Found N matches` opsional dan footer `[Showing results with pagination = …]` disimpan kata demi kata, sehingga amplop tetap ada. `files_with_matches`, keluaran count dan "tidak ada kecocokan" tidak terbuka seperti daftar kecocokan dan tetap berada di jalur lama.

Penyaji memvalidasi seluruh daftar dan menolak baris pertama yang tidak sesuai: baris konteks (`path-12-text`) atau pemisah `--`, pemberitahuan `Binary file … matches`, kesalahan I/O seperti `rg: … No such file or directory`, baris kosong, bidang baris non-numerik, atau jalur dengan titik dua yang ambigu (jalur drive Windows ). Oleh karena itu, daftar yang dimulai dengan valid dan diakhiri dengan baris yang tidak diketahui akan dikembalikan secara penuh, tidak pernah dengan penghitungan sebagian.

### Status Git (`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, format `git-status`) hanya menerima bentuk tekstual v1: baris `## branch` opsional, lalu entri `XY path`. Itu menjaga garis cabang kata demi kata dan membagi entri menjadi `staged`, `unstaged`, `unmerged`, `untracked` dan `ignored`, masing-masing dengan totalnya. File yang diubah pada kedua sumbu (`MM`) muncul di bawah keduanya, dengan huruf pada setiap sumbu; mengganti nama dan menyalin pertahankan kedua sisi (`R old.ts -> new.ts`). Entri yang dipentaskan, tidak dipentaskan, dan tidak digabungkan dicantumkan secara lengkap; file yang tidak terlacak dan diabaikan dikelompokkan berdasarkan direktori dengan total dan tiga nama pertamanya. Jalur yang dikutip (nama dengan spasi atau byte khusus) dicantumkan sebagai tertulis, tidak pernah dikelompokkan kembali.

Perintah harus meminta format ini (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); `git status` yang dapat dibaca manusia tetap berada di jalur lama. keluaran `-z` (NUL dipisahkan), porselen v2, kode warna, huruf status tidak diketahui, penggantian nama tanpa kedua sisi, baris `##` setelah baris pertama atau baris nyasar dikembalikan secara penuh: `-z` dan v2 dikenali dari perintah saja sehingga tidak pernah mencapai filter pemotongan.

### Keluaran pelari uji (Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) merangkum uji coba yang terbukti lulus. Format ini diberi nama dengan perintah yang berkorelasi (`vitest`, `jest`, `pytest`, juga di belakang `npx`, `pnpm exec`, `yarn`, `python -m` dan `uv run`); skrip paket seperti `npm test` hanya merutekan ketika keluarannya sendiri mengidentifikasi pelari. Tanpa perintah, tidak ada yang bisa ditebak. Nama daftar `rtkConfig.renderers` yang diizinkan adalah `test-vitest`, `test-jest` dan `test-pytest`, dan ringkasan yang diterima diberi tag `rtk-render:test-summary`.

- **Disimpan:** total milik pelari (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` dan baris `N passed, M skipped in Xs` terakhir), di belakang catatan satu baris dengan jumlah garis kemajuan yang dihilangkan. Melewati baris per file, per tes, dan titik kemajuan dihilangkan.
- **Klasifikasi sangat ketat.** Outputnya dibaca dengan kode ANSI dihapus (ringkasannya tidak memuat apa pun), dan setiap baris yang tidak kosong harus menjadi baris yang dicetak oleh pelari untuk lari yang lewat. Penghitungan pelari harus sesuai satu sama lain (total dinyatakan sama dengan hasil) dan dengan garis kemajuan (titik pytest dan garis `PASSED` terhadap penghitungan akhir, baris Vitest dan Jest per file terhadap jumlah file dan suite), dan ringkasan akhir harus ada. `failed: 0` / `0 failed` diterima; jumlah kegagalan atau kesalahan apa pun di atas nol tidak. Penjaga kegagalan `renderTestGreen` (`hasFailureSignal`) melewati garis yang dipertahankan.
- **Sisanya dikembalikan utuh** , tidak diserahkan ke filter lama: kegagalan, perbedaan snapshot atau pelacakan tumpukan, blok konsol atau `stdout |`, peringatan pytest, tabel cakupan, ringkasan yang hilang atau terpotong, judul Jest yang panjang lebar, keluaran mode xdist atau jam tangan, kode gambar ulang terminal (gerakan kursor, garis hapus), format pelari campuran, atau jumlah yang tidak bertambah.
- Input pada plafon analisis di atas masih menggunakan warisan RTK (perintah pengujian pada catatan plafon `rtk:structural:over-budget`).

**Log berulang** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`, nama format `docker-logs`). Formatnya hanya berasal dari perintah yang berkorelasi. Penyaji menciutkan rangkaian baris `>= 3` yang identik dengan byte, berturut-turut, dan rutin (tingkat `TRACE`, `DEBUG`, `INFO`, `NOTICE`, dengan awalan penulisan opsional dan stempel waktu) ke dalam baris pertama ditambah `[N repetições omitidas]`, dengan `N` adalah jumlah baris yang dihilangkan. Ini dihitung berjalan dengan helper yang sama dengan yang digunakan oleh deduplicator lama (`identicalRunLength`), yang outputnya tidak berubah. Segala sesuatu yang lain disalin kata demi kata dan berurutan: tingkat diagnostik (`WARN`, `ERROR`, `FATAL`, ...) bahkan ketika diulang, baris rutin yang menyebutkan kata kegagalan dari kosakata tingkat keparahan bersama atau membawa hasil (`started`, `finished`, `listening`, ...), baris lanjutan (bingkai tumpukan, muatan, baris kosong) dan catatan rutin yang memiliki baris lanjutan. Dua semburan yang dipisahkan oleh garis lain dihitung secara terpisah. Input yang sudah berisi garis berbentuk seperti penanda kelalaian bersifat ambigu dan dikembalikan tanpa perubahan, seperti halnya teks apa pun yang tidak dijalankan untuk diciutkan.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) memadatkan satu dokumen JSON yang menjorok ke dalam. Ini memvalidasi seluruh teks dengan `JSON.parse` dan kemudian menghapus hanya spasi di antara token (spasi, tab, CR, LF) dengan pemindaian string-aware linier, sehingga outputnya bukan serialisasi ulang: urutan kunci, kunci duplikat, leksem angka (`9007199254740993`, `1.50`, `1E+400`) dan pelolosan string keluar byte demi byte saat masuk, dan spasi di dalam string disimpan.

- Perutean: perintah yang berkorelasi harus `jq`, `cat <file>.json`, atau `aws` tanpa tanda `--output` atau `--output json` ( `--output` lainnya tetap berada di jalur lama). Teks harus dimulai dengan `{` atau `[`. Panggilan tanpa perintah tidak pernah dialihkan ke JSON. Daftar `rtkConfig.renderers` yang diizinkan cocok dengan `json-output` untuk `jq`/`cat` dan `aws` untuk `aws`, nama yang sama yang digunakan oleh detektor lama.
- JSON yang sudah ringkas, atau dokumen tanpa spasi untuk dihapus, dikembalikan** tidak berubah** . Tidak ada mode pengambilan sampel atau penghilangan.
- Teks yang bukan merupakan satu dokumen yang valid (terpotong, di belakang koma, beberapa dokumen yang digabungkan, kata di belakang) dikembalikan tanpa perubahan.
- Dokumen yang dipadatkan dan tidak sesuai `maxCharsPerResult` dikembalikan tanpa perubahan, sama seperti format lainnya.
- Input di atas batas analisis (512 KiB, 8.192 baris, 16 KiB dalam satu baris) masuk ke RTK lama tanpa parser dipanggil (`rtk:structural:over-budget`).
- Dengan jalur struktural aktif, panggilan yang dialihkan ke JSON tidak lagi mencapai penyaji `structured-table` lama: array objek JSON dipadatkan dengan setiap baris dan kolom, atau tetap utuh, alih-alih dipotong menjadi tabel. Penyaji tabel tidak berubah dan masih melayani setiap kasus lainnya (tandai, masukan melebihi anggaran, perintah berbeda).

## Penghapusan Komentar Kode (`stripCodeComments` / `preserveDocstrings`)

Ketika `rtkConfig.applyToCodeBlocks` diaktifkan, RTK juga dapat menghapus komentar dari blok kode berpagar:

- `stripCodeComments` (default `false`) — opsional. Ketika bernilai `true`, RTK menghapus komentar dari blok berpagar JavaScript
  dan TypeScript. Secara historis, opsi ini dibaca tetapi tidak pernah diterapkan, sehingga default tetap
  "pertahankan" guna menghindari perubahan diam-diam pada lingkungan produksi.
- `preserveDocstrings` (default `true`) — ketika menghapus komentar, komentar blok JSDoc/`/** … */`
  tetap dipertahankan (komentar tersebut memuat dokumentasi API yang nilainya lebih besar daripada byte yang digunakannya). Tetapkan ke `false` untuk turut menghapus
  komentar tersebut.

Penghapusan komentar diimplementasikan dalam `open-sse/services/compression/engines/rtk/codeStripper.ts`. Implementasi ini menggunakan
**parser TypeScript** (bukan regex), sehingga literal string, templat, dan regex tidak pernah keliru dianggap
sebagai komentar, serta membatalkan seluruh proses ketika JSX terdeteksi (agar komentar dalam kontainer ekspresi JSX tidak pernah
rusak). Penghapusan komentar saat ini hanya berlaku untuk **JavaScript dan TypeScript** — bahasa lain
dalam kumpulan `CodeLanguage` milik penghapus (Python, Rust, Go, Ruby, Java) mengalami penciutan baris kosong dan
spasi kosong, tetapi tanpa penghapusan komentar. Proses pada blok yang telah dibersihkan diberi tag `rtk:code-strip` dalam
`rulesApplied`.

> **Catatan — GCF / enkode tabular merupakan engine terpisah.** RTK **tidak** memuat enkoder JSON tabular/kolumnar "GCF"
> (Graph Compact Format). Enkoder tersebut — yang menggantikan enkoder `omni-tabular` lama — berada dalam engine **headroom**
> (`open-sse/services/compression/engines/headroom/`, dengan codec yang disertakan sebagai vendor berada di bawah
> `headroom/gcf/`). Enkoder tersebut tidak berkaitan dengan alur filter RTK yang didokumentasikan di sini.

## Konfigurasi

Pengaturan global tersedia melalui `/api/settings/compression`. Pengaturan khusus RTK juga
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

`enabledFilters` dan `disabledFilters` menggunakan id filter, misalnya `test-vitest` atau `git-diff`.

Struktur lengkap `rtkConfig` ditentukan oleh `RtkConfig` / `DEFAULT_RTK_CONFIG` di
`open-sse/services/compression/types.ts`. Seluruh objek disimpan sebagai satu nilai JSON dalam
tabel SQLite `key_value` pada `namespace = "compression"`, `key = "rtkConfig"`
(`src/lib/db/compression.ts`), dan dinormalisasi saat dibaca oleh `normalizeRtkConfig`. Jadi, setiap bidang di bawah ini
— termasuk `enableGrouping`, `groupingThreshold`, `stripCodeComments`, dan `preserveDocstrings` —
dipertahankan melalui penyimpanan yang sama dan tetap tersedia setelah dimulai ulang.

| Kunci                  | Bawaan  | Tujuan                                                                                 |
| ---------------------- | ------- | -------------------------------------------------------------------------------------- |
| `deduplicateThreshold` | `3`     | Seluruh mesin: jumlah minimum baris identik berurutan untuk diringkas (dibatasi 2–100) |
| `enableGrouping`       | `false` | Opsional: ringkas rentetan baris berurutan yang hampir setara                          |
| `groupingThreshold`    | `3`     | Jumlah minimum rentetan baris serupa berurutan yang memicu pengelompokan               |
| `stripCodeComments`    | `false` | Opsional: hapus komentar dari blok kode berpagar (memerlukan `applyToCodeBlocks`)      |
| `preserveDocstrings`   | `true`  | Saat menghapus komentar, pertahankan blok JSDoc/`/** … */`                             |

## API

| Rute                               | Metode | Tujuan                                            |
| ---------------------------------- | ------ | ------------------------------------------------- |
| `/api/context/rtk/config`          | GET    | Baca konfigurasi RTK                              |
| `/api/context/rtk/config`          | PUT    | Perbarui konfigurasi RTK                          |
| `/api/context/rtk/filters`         | GET    | Cantumkan katalog filter dan diagnostik pemuatan  |
| `/api/context/rtk/import`          | POST   | Validasi atau instal file skema TOML RTK v1       |
| `/api/context/rtk/test`            | POST   | Pratinjau kompresi RTK untuk satu muatan teks     |
| `/api/context/rtk/raw-output/[id]` | GET    | Baca keluaran mentah tersensor yang dipertahankan |
| `/api/compression/preview`         | POST   | Pratinjau mode kompresi apa pun                   |

Muatan pengujian RTK:

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Muatan pratinjau kompresi:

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

Rute pengelolaan memerlukan autentikasi pengelolaan dasbor atau kebijakan kunci API yang sesuai.

Muatan validasi TOML RTK:

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

Gunakan `"action": "install"` untuk menginstal file yang telah divalidasi secara global. Tambahkan `"overwrite": true` hanya
setelah meninjau dan mengonfirmasi penggantian file global yang sudah ada.

## Pemulihan Output Mentah

RTK biasanya hanya mengembalikan teks terkompresi. Untuk debugging, `rawOutputRetention` dapat mempertahankan
output mentah yang telah disunting:

| Nilai      | Perilaku                                                            |
| ---------- | ------------------------------------------------------------------- |
| `never`    | Jangan pertahankan output mentah                                    |
| `failures` | Pertahankan hanya output yang kemungkinan merupakan kegagalan       |
| `always`   | Pertahankan setiap output mentah RTK terkompresi, setelah disunting |

File yang dipertahankan ditulis di bawah:

```txt
DATA_DIR/rtk/raw-output/
```

Rahasia disunting sebelum disimpan, termasuk bearer token umum, kunci API, token Slack,
kunci akses AWS, dan nilai bergaya penetapan `token=...`, `secret=...`, `password=...`. Analitik
hanya menyimpan metadata ID penunjuk, ukuran, dan hash.

## Gerbang Verifikasi

Gerbang verifikasi terfokus menjalankan pengujian filter inline bawaan tanpa memanggil perintah eksternal melalui shell:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

Gerbang RTK yang lebih luas adalah:

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Jalankan gerbang kompresi luas sebelum rilis:

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## Memperluas RTK

1. Tambahkan atau perbarui file JSON filter.
2. Sertakan setidaknya satu sampel `tests[]` yang membuktikan perilaku penting.
3. Tambahkan fixture di bawah `tests/unit/compression/fixtures/rtk/` untuk kelompok perintah baru.
4. Tambahkan cakupan deteksi perintah saat memperkenalkan kelas output baru.
5. Jalankan gerbang verifikasi dan gerbang RTK luas.
6. Jika filter bersifat lokal untuk proyek, commit `.rtk/filters.json` dan perbarui `.rtk/trust.json` hanya setelah peninjauan.

---

## Tingkat Intensitas (v3.8.16 +)

RTK mendukung** 3 tingkat intensitas** pertukaran itu di antara keduanya** agresivitas kompresi** Dan** keamanan** . Level diatur melalui `config.intensity` di konfigurasi mesin.

### 3 Tingkat

| Tingkat             | Anggaran lini (`maxLinesPerResult` x) | Kepala/ekor dipelihara | Penghematan token | Mempertaruhkan | Terbaik untuk                      |
| ------------------- | ------------------------------------- | ---------------------- | ----------------- | -------------- | ---------------------------------- |
| `minimal`           | x1.5 (180 baris pada default 120)     | 24 / 24                | ~20-40%           | Sangat rendah  | Produksi dengan konteks kritis     |
| `standard` (bawaan) | x1 (120 baris)                        | 24 / 24                | ~50-70%           | Rendah         | Sesi pengkodean harian             |
| `aggressive`        | x0.5 (60 baris)                       | 16 / 16                | ~70-90%           | Sedang         | Sesi panjang, penghematan maksimal |

Intensitas hanya menskalakan** anggaran line/char** . Ini bukan saklar pengaman: setiap tahap filter berjalan di setiap level, jadi `minimal` masih menghilangkan garis yang cocok dengan `dropPatterns` filter dan masih menerapkan `includePatterns` nya.

### Dimana Pemotongan Terjadi

Anggaran dihitung dalam `open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`), diskalakan ke `maxLinesPerResult` / `maxCharsPerResult` di situs panggilan (`index.ts:369-374`), dan diberlakukan oleh `smartTruncate()` (`engines/rtk/smartTruncate.ts`):

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

Keduanya** kepala** Dan** ekor** dari setiap bagian dipertahankan; konten tengah dihilangkan ketika pemotongan dimulai. Garis keparahan dan garis yang cocok dengan `preserve.*Patterns` filter disimpan di luar irisan tersebut, dan penanda `[rtk:truncated N lines]` dihitung ulang setelah char dilewati, sehingga nomor dalam teks selalu cocok dengan apa yang hilang.

Jika `maxLinesPerResult` adalah `1` atau lebih dan anggaran yang diskalakan terlalu kecil untuk keseluruhan kepala dan ekor, batas akhir menyusutkan keduanya secara proporsional hingga pas, termasuk garis penanda. Garis tingkat keparahan masih berada di urutan teratas, sehingga keluaran dengan banyak garis tersebut bisa lebih panjang dari anggaran. Langkah garis ini selalu meninggalkan baris pertama dan terakhir, sehingga hasil terkecilnya adalah tiga baris; batas karakter masih bisa dipotong lebih jauh. `0` mempertahankan kepala dan ekor penuh, dan `headLines` / `tailLines` milik filter tidak pernah menyusut.

### Apa yang Tetap vs. Apa yang Dipotong

| Isi                        | minimal      | standar      | agresif      |
| -------------------------- | ------------ | ------------ | ------------ |
| Kesalahan / jejak tumpukan | ✅ diawetkan | ✅ diawetkan | ✅ diawetkan |
| Kegagalan pengujian        | ✅ diawetkan | ✅ diawetkan | ✅ diawetkan |
| Membangun kesalahan        | ✅ diawetkan | ✅ diawetkan | ✅ diawetkan |
| Lulus ujian (verbose)      | ✅ diawetkan | 🟡 runtuh    | 🟡 runtuh    |
| Keluaran rutin (log info)  | 🟡 runtuh    | 🟡 runtuh    | ❌ terjatuh  |
| Bilah kemajuan             | 🟡 runtuh    | ❌ terjatuh  | ❌ terjatuh  |
| Spanduk / seni ASCII       | 🟡 runtuh    | ❌ terjatuh  | ❌ terjatuh  |

### Jaminan tahapan garis

- **Garis hasil bertahan.** Baris status keluar (`exit code 0` / `exit code 1`), token status huruf besar seperti skrip yang dicetak pada pemeriksaan yang lewat, dan penanda pipa `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]` dikecualikan dari `dropPatterns`, selalu disimpan oleh `includePatterns`, dan tidak pernah diciutkan (`severityVocabulary.ts:isOutcomeLine`, dipanggil dari `lineFilter.ts`). Baris per-tes yang bertele-tele (baris per-tes yang diakhiri dengan `ok`, atau baris `PASS` yang memberi nama file tes) masih dapat dihapus: itulah gunanya daftar penyertaan jest/cargo.
- **Filter hanya dapat menghapus baris ketika perintahnya dikonfirmasi.** Pemilihan filter juga kembali ke `match.patterns` filter itu sendiri, dan salah satu konten yang berhasil adalah keyakinan `0.25`. Oleh karena itu, tahapan penghapusan garis (`includePatterns` / `dropPatterns` / `collapsePatterns`) memerlukan keyakinan detektor `>= 0.5` atau pola `commands` milik filter yang cocok dengan perintah yang terdeteksi (`index.ts:258`, `filterLoader.ts:filterMatchesCommand`). Pada bukti yang lebih lemah, filter masih menyumbangkan pola preserve/priority, namun tidak dapat menghapus apa pun.
- **Hasil multi-file dihilangkan per file.** Hasil alat yang menggabungkan beberapa file (`--- path ---`, `=== path ===`, `<file path=...>`) dibagi menjadi beberapa segmen dan masing-masing menyimpan headernya sendiri ditambah sepotong kontennya sendiri, masing-masing dengan jumlah dropnya sendiri (`smartTruncate.ts:splitFileSegments`). Kurang dari dua header berarti tidak ada pemisahan, jadi pembacaan satu file tidak pernah diubah bentuknya.
- **Pembacaan non-shell tidak dibatasi pada satu hit detektor konten.** Untuk alat gaya `read`/`glob`/`grep`, klasifikasi memerlukan dua pola konten yang selaras sebelum batas line/char umum diterapkan (`index.ts:isDocumentLikeRead`).

### Memilih Intensitas yang Tepat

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

### Mengonfigurasi Intensitas

**Per-kombinasi** (dalam konfigurasi kombo):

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

**Secara terprogram** :

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) adalah `CompressionEngine` dan tidak memiliki metode `updateConfig`. Perbarui konfigurasi mesin melalui pembantu registri:

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### Memverifikasi Efeknya

Gunakan** Verifikasi Gerbang** (lihat di bawah) untuk memastikan filter Anda aman pada intensitas yang Anda pilih:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## Pengembangan Filter Kustom (v3.8.16 +)

Direktori `engines/rtk/filters/` berisi** 49 file JSON filter bawaan +** . Anda dapat menambahkan keluaran Anda sendiri untuk mengompres dari alat khusus yang tidak tercakup dalam default.

### Skema Filter (Zod)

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

### Contoh: Filter Pelacakan Balik Python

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

### Memuat Filter Khusus

Tempatkan file di lokasi yang dikenali:

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

Filter dimuat secara otomatis saat startup melalui `loadRtkFilters()` di `open-sse/services/compression/engines/rtk/filterLoader.ts`. Loader menemukan filter dari:

- Katalog bawaan: `open-sse/services/compression/engines/rtk/filters/`
- Direktori pengguna: `~/.omniroute/rtk/filters/`
- Direktori proyek: `<project>/.rtk/filters/`

Untuk memuat filter secara terprogram:

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### Validasi

Filter divalidasi terhadap skema Zod saat dimuat. Filter dengan struktur yang buruk akan gagal memuat dan mencatat kesalahan:

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

Untuk memvalidasi semua filter yang terpasang, panggil `runRtkFilterTests()` yang diekspor dari `open-sse/services/compression/engines/rtk/verify.ts`.

### Praktik Terbaik

1. **Selalu sertakan `tests[]`** — mereka membuktikan filter Anda berfungsi dan mencegah regresi
2. **Gunakan `matchOutput` untuk hubungan arus pendek** — jika satu baris menceritakan kisahnya, ganti seluruh blok
3. **Lebih suka `keep` daripada `strip`** — aturan eksplisit "selalu pertahankan" lebih aman daripada "selalu hapus"
4. **Uji di ketiga tingkat intensitas** — `minimal` hanya memperlebar anggaran lini, sehingga filter yang menghapus terlalu banyak juga terlihat di sana; `aggressive` masih harus menyimpan kesalahan
5. **Gunakan bidang `unless`** — menjaga arus pendek dengan "jangan picu jika ada X"

---

## Pemulihan Output Mentah & Gerbang Verifikasi

Ketika RTK mengompresi keluaran secara agresif, Anda bisa** memulihkan teks aslinya** untuk debugging, audit, atau memutar ulang.

### Cara Kerja Pemulihan Output Mentah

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

### Mengaktifkan Penyimpanan Output Mentah

**Per permintaan** (dalam konfigurasi kombo):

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

**Bawaan** : `rawOutput.enabled: false` (menghemat penyimpanan).

### Biaya Penyimpanan

| Per permintaan               | batas 1MB    | Batas 10MB    |
| ---------------------------- | ------------ | ------------- |
| Output terkompresi rata-rata | ~ 5KB        | ~ 5KB         |
| Keluaran mentah disimpan     | ~ 50-500KB   | ~ 500KB-5MB   |
| Dengan 1000 requests/day     | 50-500MB/day | 500MB-5GB/day |

> **Rekomendasi** : Hanya mengaktifkan keluaran mentah untuk** sesi debugging** atau** sampel audit** , tidak selalu aktif.

### Memulihkan yang Asli

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

`pointerId` dikembalikan dalam `CompressionStats.rtkRawOutputPointers[]` setelah kompresi. Lihat `open-sse/services/compression/engines/rtk/rawOutput.ts:102` untuk tanda tangan fungsi.

### Gerbang Verifikasi

Itu** Verifikasi Filter RTK** (`open-sse/services/compression/engines/rtk/verify.ts`) memvalidasi semua filter terhadap `tests[]` dan memastikan perilaku benar di ketiga tingkat intensitas.

**Hubungi `runRtkFilterTests()`** untuk menjalankan verifikasi:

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

**Apa yang divalidasinya** :

1. Setiap filter memuat dan melewati validasi skema
2. Setiap entri `tests[]` menghasilkan output yang diharapkan
3. intensitas `minimal` memperlebar anggaran lini (x1.5) namun tetap menerapkan setiap tahap filter
4. intensitas `aggressive` menjaga kesalahan, kegagalan pengujian, dan jejak tumpukan
5. Output terkompresi tidak pernah lebih besar dari input asli

- Sumber: `open-sse/services/compression/engines/rtk/` (modul mesin plus `filters/`)

- **Sebelum menggabungkan perubahan filter** — selalu memastikan tes lulus
- **Setelah mengupgrade mesin RTK** skema — mungkin telah berubah
- **Secara berkala dalam pemantauan** — melindungi terhadap penyimpangan pada perlengkapan pengujian
- **Saat menambahkan keluarga tool/command baru** — membuktikan filter baru berfungsi

---

## Lihat Juga

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — Ikhtisar pipa kompresi lengkap
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — Registri mesin dan mesin bawaan
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — Mesin khusus, paket bahasa, saluran pipa bertumpuk
- Sumber: `open-sse/services/compression/engines/rtk/` (modul mesin plus `filters/`)
