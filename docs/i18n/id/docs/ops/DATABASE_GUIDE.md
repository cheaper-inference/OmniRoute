# Database Schema & Operations Guide (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/DATABASE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/DATABASE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/DATABASE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/DATABASE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/DATABASE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/DATABASE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/DATABASE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/DATABASE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/DATABASE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/DATABASE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/DATABASE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/DATABASE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/DATABASE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/DATABASE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/DATABASE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/DATABASE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/DATABASE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/DATABASE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/DATABASE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/DATABASE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/DATABASE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/DATABASE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/DATABASE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/DATABASE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/DATABASE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/DATABASE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/DATABASE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/DATABASE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/DATABASE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/DATABASE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/DATABASE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/DATABASE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/DATABASE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/DATABASE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/DATABASE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/DATABASE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/DATABASE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/DATABASE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/DATABASE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/DATABASE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/DATABASE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/DATABASE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/DATABASE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/DATABASE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/DATABASE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/DATABASE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/DATABASE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/DATABASE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/DATABASE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/DATABASE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/DATABASE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/DATABASE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/DATABASE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/DATABASE_GUIDE.md)

---

> **TL;DR** : OmniRoute menggunakan**SQLite dengan penjurnalan WAL** sebagai toko utamanya, dengan**AES-256-GCM** enkripsi saat istirahat untuk bidang sensitif. Panduan ini mencakup skema, migrasi, backup/recovery, dan runbook operasional.

**Sumber:**

- `src/lib/db/core.ts` — singleton + SCHEMA_SQL (tabel dasar)
- migrasi berversi `src/lib/db/migrationRunner.ts` —
- `src/lib/db/migrations/` — berversi file SQL
- pembantu enkripsi `src/lib/db/encryption.ts` —
- `src/lib/db/backup.ts` — cadangan export/import
- `src/lib/db/healthCheck.ts` — diagnostik kesehatan

---

## Mengapa SQLite?

OmniRoute memilih SQLite dibandingkan PostgreSQL/MySQL karena beberapa alasan:

| Faktor               | SQLite                                       | PostgreSQL                                         |
| -------------------- | -------------------------------------------- | -------------------------------------------------- |
| **Penerapan**        | Tertanam — tidak memerlukan server terpisah  | Memerlukan penyiapan server                        |
| **Enkripsi**         | Lapisan aplikasi (AES-256-GCM)               | TDE bawaan                                         |
| **Performa**         | Lebih cepat untuk beban kerja kecil/menengah | Lebih baik untuk penulisan serentak berskala besar |
| **Konkurensi**       | Mode WAL memungkinkan pembacaan serentak     | MVCC penuh                                         |
| **Pencadangan**      | Penyalinan satu file                         | `pg_dump` atau snapshot sistem file                |
| **Kasus penggunaan** | Instalasi per pengguna, tertanam             | SaaS multi-tenant                                  |

Untuk penerapan **pengguna tunggal, instans tunggal** (kasus penggunaan utama OmniRoute), SQLite lebih sederhana dan lebih cepat.

### Penjurnalan WAL

`core.ts` membuka basis data dengan **mode WAL (Write-Ahead Logging)**:

```ts
// src/lib/db/core.ts
db.pragma("journal_mode = WAL");
db.pragma("busy_timeout = 2000");
db.pragma("synchronous = NORMAL");
db.pragma(`cache_size = -${DEFAULT_DATABASE_SETTINGS.optimization.cacheSize}`);
```

WAL memungkinkan **pembacaan serentak** selama proses penulisan — hal ini penting untuk dasbor, yang menjalankan kueri ketika permintaan sedang dicatat.

Ukuran cache default adalah **65.536 KiB (64 MiB)**. SQLite menafsirkan nilai negatif
`cache_size` sebagai perkiraan batas atas dalam KiB dan mengalokasikan halaman sesuai kebutuhan.
**Pengaturan > Sistem & Penyimpanan > Ukuran Cache** menerima nilai bilangan bulat dari **1 hingga
1.000.000 KiB**; menyimpan pengaturan akan menerapkannya ke koneksi basis data aktif,
dan OmniRoute memulihkan nilai yang tersimpan saat dimulai.

---

## Lokasi Basis Data

File SQLite disimpan di:

| OS      | Jalur                                                               |
| ------- | ------------------------------------------------------------------- |
| Linux   | `~/.omniroute/storage.sqlite`                                       |
| macOS   | `~/.omniroute/storage.sqlite`                                       |
| Windows | `%USERPROFILE%\.omniroute\storage.sqlite`                           |
| Docker  | `/app/data/storage.sqlite` (dapat dikonfigurasi melalui `DATA_DIR`) |

File pendamping:

- `storage.sqlite-wal` — log write-ahead
- `storage.sqlite-shm` — file memori bersama
- `call_logs/` — artefak payload permintaan (jika diaktifkan)

**Ganti lokasi:**

```bash
DATA_DIR=/custom/path omniroute
```

---

## Arsitektur Modul Domain

Kode database OmniRoute berada di modul TypeScript tingkat atas di `src/lib/db/`. Setiap modul domain:

- Memiliki satu atau lebih tabel tertentu
- Mengekspor fungsi CRUD yang diketik
- Jangan pernah menyentuh tabel modul lain
- Menggunakan `getDbInstance()` dari `core.ts` untuk mengakses DB

### Modul DB Tingkat Atas

Di bawah ini adalah contoh modul inti; lihat direktori `src/lib/db/` untuk daftar lengkap:

| Modul                   | Tabel                                                          | Tanggung jawab                                                               |
| ----------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `providers.ts`          | `provider_connections`                                         | pendaftaran dan kredensial penyedia kunci OAuth/API                          |
| `models.ts`             | `key_value` (data model)                                       | Definisi model, kemampuan, harga                                             |
| `combos.ts`             | `combos`                                                       | Konfigurasi dan pemesanan perutean kombo                                     |
| `apiKeys.ts`            | `api_keys`                                                     | siklus hidup kunci API, cakupan, pelacakan kuota                             |
| `settings.ts`           | `key_value`, `api_keys`, `combos`                              | Konfigurasi sistem dan penyimpanan KV bersama                                |
| `backup.ts`             | —                                                              | Operasi export/import cadangan                                               |
| `proxies.ts`            | `proxy_registry`, `proxy_assignments`, `provider_connections`  | Konfigurasi proxy dan aturan perutean                                        |
| `prompts.ts`            | `prompt_templates`                                             | Templat prompt yang dapat digunakan kembali, pembuatan versi                 |
| `webhooks.ts`           | `webhooks`                                                     | Langganan dan log webhook berbasis peristiwa                                 |
| `detailedLogs.ts`       | `request_detail_logs`                                          | Pencatatan audit per permintaan (opsional, volume tinggi)                    |
| `domainState.ts`        | `domain_*`                                                     | Anggaran domain, pemutus sirkuit, penguncian, rantai cadangan, riwayat biaya |
| `registeredKeys.ts`     | `registered_keys`, `account_key_limits`, `provider_key_limits` | Kunci API yang masuk daftar putih untuk MCP/A2A                              |
| `quotaSnapshots.ts`     | `quota_snapshots`                                              | Penggunaan kuota historis                                                    |
| `modelComboMappings.ts` | `model_combo_mappings`                                         | Petakan model ke kombinasi default                                           |
| `cliToolState.ts`       | `cli_tool_state`                                               | Status persisten khusus CLI                                                  |
| `encryption.ts`         | —                                                              | Pembantu untuk bidang encrypting/decrypting                                  |
| `readCache.ts`          | —                                                              | Cache dalam memori untuk operasi yang banyak membaca                         |
| `secrets.ts`            | `key_value` (entri terenkripsi)                                | Penyimpanan rahasia terenkripsi                                              |
| `stateReset.ts`         | —                                                              | status Wipe/reset DB untuk pengujian                                         |
| `contextHandoffs.ts`    | `context_handoffs`                                             | Konteks sesi untuk serah terima agen                                         |
| `usage*.ts`             | `usage_history`, `call_logs`, `proxy_logs`                     | Pelacakan penggunaan                                                         |
| `compression*.ts`       | `compression_settings`, `compression_combos`                   | Konfigurasi kompresi                                                         |

### Batasan Modul

Aturan arsitektur inti:** modul tidak mengakses tabel satu sama lain secara langsung** . Untuk bekerja dengan data modul lain, impor fungsi dari modul tersebut.

```ts
// ❌ WRONG: direct SQL from another module
db.prepare("SELECT * FROM provider_connections").all();

// ✅ RIGHT: use the providers module function
import { listProviders } from "@/lib/db/providers";
const providers = await listProviders();
```

Aturan ini diberlakukan oleh tinjauan kode — tidak ada pemeriksaan statis, tetapi pelanggaran ditandai.

---

## Skema Dasar

`core.ts` mendefinisikan tabel dasar di `SCHEMA_SQL` dan membuatnya saat membuka database, sebelum migrasi dijalankan. Oleh karena itu, `001_initial_schema.sql` migrasi dicatat sebagai sudah diterapkan.

### Tabel Inti

| Meja                       | Tujuan                            | Kolom kunci                                                             |
| -------------------------- | --------------------------------- | ----------------------------------------------------------------------- |
| `provider_connections`     | Kredensial penyedia (dienkripsi)  | `id`, `provider`, `auth_type`, `api_key`, `is_active`                   |
| `provider_nodes`           | Info perutean node penyedia       | `id`, `type`, `name`, `base_url`, `created_at`                          |
| `key_value`                | Toko KV umum                      | `namespace`, `key`, `value`                                             |
| `combos`                   | Definisi kombo perutean           | `id`, `name`, `data`, `sort_order`                                      |
| `api_keys`                 | kunci API untuk gateway           | `id`, `name`, `key`, `machine_id`, `allowed_models`                     |
| `db_meta`                  | Metadata basis data               | `key`, `value`                                                          |
| `usage_history`            | Minta catatan penggunaan          | `id`, `provider`, `model`, `tokens_input`, `tokens_output`, `timestamp` |
| `call_logs`                | Minta muatan & tanggapan          | `id`, `timestamp`, `status`, `model`, `provider`, `latency_ms`          |
| `proxy_logs`               | Log permintaan proxy              | `id`, `timestamp`, `proxy_type`, `status`, `provider`                   |
| `domain_fallback_chains`   | Rantai model-ke-penyedia          | `model`, `chain`                                                        |
| `domain_budgets`           | Anggaran pembelanjaan per domain  | `api_key_id`, `daily_limit_usd`, `warning_threshold`, `reset_interval`  |
| `domain_budget_reset_logs` | Riwayat penyetelan ulang anggaran | `id`, `api_key_id`, `reset_interval`, `previous_spend`, `reset_at`      |
| `domain_cost_history`      | Pelacakan biaya per domain        | `id`, `api_key_id`, `cost`, `timestamp`                                 |
| `domain_lockout_state`     | Status batas kecepatan domain     | `identifier`, `attempts`, `locked_until`                                |
| `domain_circuit_breakers`  | Status pemutus sirkuit per domain | `name`, `state`, `failure_count`, `last_failure_time`                   |
| `semantic_cache`           | cache respons LLM                 | `id`, `signature`, `model`, `prompt_hash`, `response`                   |
| `quota_snapshots`          | Cuplikan kuota historis           | `id`, `provider`, `connection_id`, `window_key`, `remaining_percentage` |
| `key_templates`            | templat kunci API                 | `id`, `name`, `revision`, `schema_version`, `policy`                    |

### Tabel Tambahan (ditambahkan oleh migrasi selanjutnya)

Migrasi selanjutnya menambahkan tabel seperti:

- `cli_tool_state` (migrasi 011) status alat — CLI
- tabel `mcp_*` — audit server MCP
- `a2a_*` tabel status tugas — A2A
- tabel `usage_*` pelacakan penggunaan —
- tabel `plugin_*` sistem plugin —
- riwayat eksekusi keterampilan `skill_executions` —
- tabel `memory_*` sistem memori —
- tabel `compression_*` sistem kompresi —
- tabel `webhook_*` log pengiriman webhook —
- tabel `acp_*` — Agen Klien Protokol
- `oneproxy_*` tabel — 1proxy pasar
- pengikatan cakupan proxy `proxy_assignments` —
- `detailed_call_artifacts` — metadata artefak log panggilan
- audit peringatan kuota `quota_alert_history` —
- `command_code_auth_sessions` — Kode Perintah sesi OAuth

Daftar lengkap tabel ada di `src/lib/db/migrations/`.

---

## Migrasi

OmniRoute menggunakan** berversi, migrasi idempoten** di `src/lib/db/migrations/`. Setiap migrasi adalah satu file SQL. Dua format penamaan hidup berdampingan; versi yang direkam dalam `_omniroute_migrations` adalah awalan numerik.

### Penamaan Migrasi

| Format                                           | Contoh                               | Digunakan untuk                                                                                                                                                    |
| ------------------------------------------------ | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `NNN_description.sql` (tepatnya 3 digit)         | `241_seen_models.sql`                | Seri lama `001`–`241`. Dibekukan ketika format stempel waktu muncul (`240` dan `241` digabungkan tepat sebelum itu): tidak ada file baru yang mendapat nomor urut. |
| `YYYYMMDDHHMMSS_description.sql` (14 digit, UTC) | `20261113120000_add_usage_index.sql` | Setiap migrasi dibuat mulai tanggal 13-11-2026 dan seterusnya.                                                                                                     |

Mengapa berubah: dengan nomor urut, PRs paralel mengambil nomor berikutnya yang sama dan semua kecuali satu harus memberi nomor ulang sebelum digabungkan. Stempel waktu UTC memberikan setiap PR versinya sendiri.

Aturan untuk format stempel waktu (diberlakukan oleh `npm run check:migration-numbering`, dibagikan dengan generator di `scripts/check/lib/migrationNaming.mjs`):

- Stempel waktu adalah tanggal dan waktu UTC yang sebenarnya, tidak lebih awal dari `20261113000000` dan tidak lebih dari 10 menit ke depan.
- Deskripsinya berupa huruf kecil `snake_case` yang dimulai dengan huruf (`a-z`, `0-9`, `_` tunggal antar kata), maksimal 80 karakter.
- Dua file dengan stempel waktu yang sama adalah duplikat.
- Aturan tanpa celah hanya berlaku pada deret lama: setiap bilangan dari `001` hingga `241` harus ada, kecuali celah yang diketahui `026`, `055` dan `121`. Menghapus `241` (atau file lama apa pun) akan menggagalkan gerbang. `001` dan `241` tidak pernah dapat ditambahkan ke daftar `KNOWN_GAPS` yang diizinkan. File yang diberi stempel waktu tidak pernah membuat celah.
- Setiap entri di `src/lib/db/migrations/` harus berupa file biasa dengan nama `.sql` huruf kecil yang valid. Direktori, symlink, file `.SQL` atau `.sql.bak`, file tersembunyi atau nama dengan spasi gagal dalam gerbang, karena runner akan melewatkannya secara diam-diam atau crash saat boot.

**Terapkan pesanan.** Pelari mengurutkan berdasarkan nilai numerik dari awalan, bukan berdasarkan teks: file `001`–`241` yang lama terlebih dahulu, lalu file yang diberi stempel waktu dalam urutan stempel waktu, lalu direktori dengan spasi nama apa pun yang terdaftar `OMNIROUTE_EXTRA_MIGRATIONS_DIRS` (versi seperti `ee-001`). Migrasi yang tertunda adalah file apa pun yang versinya tidak ada di `_omniroute_migrations`, sehingga migrasi dari cabang lama yang digabungkan setelah cabang yang lebih baru masih berlaku pada database yang sudah ada.

**Stempel waktu adalah urutan pembuatan, bukan urutan penggabungan.** Jika migrasi Anda bergantung pada tabel atau kolom yang dibuat oleh migrasi dengan a** lebih baru** stempel waktu (misalnya, satu dari PR lain yang digabungkan terlebih dahulu), database baru akan menjalankan database Anda terlebih dahulu dan gagal. Saat PR Anda masih terbuka, buat ulang nama file dengan `npm run db:new-migration` sehingga mendapat stempel waktu yang lebih baru, atau jadikan independen. `npm run test:migrations:fresh` menerapkan setiap migrasi ke database kosong dan menangkapnya.

### Migrasi yang Digabung Tidak Pernah Dihapus atau Diganti Namanya

Setelah file migrasi berada di cabang rilis atau `main`, file tersebut sudah berjalan di database homolog dan pengembang, di instalasi VPS, dan di sinkronisasi Perusahaan. Sejak saat itu:

- **Jangan pernah menghapusnya.** Instalasi baru akan kehilangan skemanya sementara database yang ditingkatkan akan mempertahankannya.
- **Jangan pernah mengganti namanya.** Versi di `_omniroute_migrations` tidak lagi cocok dengan file, jadi setiap database yang sudah menerapkannya akan menjalankannya lagi. SQL non-idempoten kemudian menggandakan data atau menghentikan boot.
- **Butuh skema yang berbeda?** Buat migrasi baru dengan `npm run db:new-migration`.

Mengganti nama hanya aman untuk file yang belum digabungkan, yang merupakan petunjuk gerbang. Tag rilis tidak mengubah apa pun di sini: setiap dorongan ke cabang `release/v*` menerbitkan gambar Docker `:next` dan berjalan pada homolog, instalasi VPS, dan sinkronisasi Perusahaan, sehingga migrasi gabungan telah berjalan di database nyata sebelum tag `vX.Y.Z` ada. Gerbang gagal setiap penghapusan file dasar, diberi tag atau tidak.

- **Mengembalikan migrasi gabungan.** `git revert` yang menghapus file gagal melewati gerbang. Simpan file dan batalkan skemanya dalam migrasi baru: `npm run db:new-migration -- <description>`, dengan `DROP TABLE IF EXISTS`, `DROP INDEX IF EXISTS` dan seterusnya. Basis data yang ditingkatkan dan baru kemudian diakhiri dengan skema yang sama.
- **Yang menerima penggantian nama: entri kompatibilitas dan konten yang identik.** Jika file gabungan harus dipindahkan (misalnya, dua file gabungan berbagi stempel waktu dan pelari berhenti dengan tabrakan versi), ganti nama file berikutnya tanpa menyentuh SQL -nya dan tambahkan `{ fromVersion, fromName, toVersion, toName }` ke `RENAMED_MIGRATION_COMPATIBILITY` di `src/lib/db/migrationRunner/constants.ts`. Basis data yang menerapkan versi lama akan memindahkan baris `_omniroute_migrations` -nya alih-alih menjalankan file lagi. Gerbang memperingatkan tentang penggantian nama seperti itu dan selalu menjalankan pemeriksaan pergantian, apa pun stempel waktu yang baru: instalasi baru menerapkan file pada posisi barunya, basis data yang ditingkatkan tidak, jadi pilih stempel waktu baru di dekat yang lama. Gerbang gagal mengganti nama jika konten diubah (perubahan skema masih terjadi pada migrasi baru), atau jika file target entri tidak ada di disk.
- **Jangan pernah mengganti nama dalam stempel waktu yang sama.** Penggantian nama yang menyimpan stempel waktu dan hanya mengubah deskripsi akan gagal, dengan atau tanpa entri. Dengan entri yang `toVersion` sama dengan `fromVersion` nya, pelari menghapus baris `_omniroute_migrations` lama dan menerapkan kembali file tersebut pada setiap database yang sudah menjalankannya. Tanpa entri, runner hanya melacak versinya: ia melewatkan file di database tersebut (konten baru tidak pernah berjalan di sana) dan mencatat kesalahan penomoran ulang pada setiap boot. Gunakan stempel waktu lain ditambah entri kompatibilitas, atau pertahankan namanya.
- **Gerbang memeriksa bahwa file yang diubah namanya tidak berjalan lagi.** Untuk setiap penggantian nama yang tercakup, gerbang meneruskan nama file baru ke pemeriksaan pergantian dengan `--must-not-apply`. Pemeriksaan mem-boot database yang ditingkatkan dengan pelari sebenarnya, dan jika pelari menerapkan file itu lagi (misalnya, karena entri memiliki versi atau nama yang salah, atau karena pengurai teks gerbang membaca `constants.ts` berbeda dari TypeScript), gerbang gagal dengan `migration renomeada rodaria de novo` dan meminta Anda memeriksa versi dan nama entri yang lama dan baru.

### Apa yang Diperiksa Gerbang Terhadap Pangkalan

Saat permintaan tarik dan antrian penggabungan berjalan, `npm run check:migration-numbering` membandingkan `src/lib/db/migrations/` pada disk dengan direktori yang sama di cabang dasar. Basisnya adalah, dalam urutan ini: `--base-latest-tag`, `--base <ref>`, variabel `MIGRATION_BASE_REF`, atau, jika `GITHUB_EVENT_NAME` adalah `pull_request`, `pull_request_target` atau `merge_group`, induk pertama dari komit penggabungan, `merge_group.base_sha` dari muatan peristiwa, atau `git merge-base HEAD origin/$GITHUB_BASE_REF`. Dalam permintaan tarik atau antrian penggabungan yang dijalankan tanpa basis yang dapat diselesaikan, gerbang gagal. Di luar CI tanpa `--base` ia mencetak `comparação com a base: pulada (sem --base)` dan melewatkan aturan ini.

`--base-latest-tag` membandingkan dengan tag rilis terbaru (`vX.Y.Z` dalam urutan semver; tag bersufiks seperti nightlies tidak dihitung) yang ada dalam sejarah `HEAD`, dengan aturan yang sama seperti `--base`. Release-Green (`scripts/quality/validate-release-green.mjs`) menjalankan gerbang dengan cara ini, karena proses push dan terjadwal tidak memiliki basis permintaan tarik dan penggabungan dapat dilakukan tanpa proses CI baru. Tanpa tag rilis dalam riwayat, gerbang gagal; jalankan `git fetch --tags` (dalam CI, `actions/checkout` dengan `fetch-depth: 0` membawa tag).

| Ubah pada permintaan tarik                                                                                             | Hasil                                                                                                                                                                                                                                                                                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| File yang ada di pangkalan diganti namanya, dengan entri `RENAMED_MIGRATION_COMPATIBILITY`                             | **Peringatan** jika kontennya identik, dan pemeriksaan pergantian berjalan apa pun stempel waktu yang baru; gagal jika posisi baru mengubah skema akhir (membatalkan penggantian nama, atau memilih stempel waktu baru lainnya di mana ia berpindah) atau jika pelari akan menerapkan kembali file yang diubah namanya pada database yang ditingkatkan.** Gagal** jika isinya berubah. |
| File yang ada di pangkalan diganti namanya dengan tetap mempertahankan stempel waktunya (hanya deskripsi yang berubah) | **Gagal** , dengan atau tanpa entri: pelari akan menerapkannya lagi (dengan entri) atau melewatinya berdasarkan versi (tanpa entri). Gunakan stempel waktu lain ditambah entri kompatibilitas, atau pertahankan namanya.                                                                                                                                                               |
| File yang ada di pangkalan dihapus, atau diganti namanya tanpa entri                                                   | **Gagal** , apakah file tersebut ada dalam tag rilis atau tidak. Untuk membatalkannya, pulihkan file dengan `git checkout <base> -- src/lib/db/migrations/<file>`; untuk mengembalikan skemanya, tambahkan migrasi baru dengan `DROP ... IF EXISTS`.                                                                                                                                   |
| File yang ada di pangkalan memiliki konten yang berbeda                                                                | **Peringatan** (anotasi `::warning` di Tindakan GitHub ), dan pemeriksaan pergantian berjalan. Gagal jika pengeditan mengubah skema akhir, karena database yang ditingkatkan tidak menerapkan lagi file yang diedit: masukkan perubahan ke dalam migrasi baru. Pengeditan yang tidak berbahaya (komentar, `IF NOT EXISTS`) hanya memperingatkan.                                       |
| File yang diberi stempel waktu ditambahkan dengan stempel waktu yang tidak lebih baru dari yang terbaru dari basis     | Menjalankan pemeriksaan pergantian, dijelaskan di bawah.                                                                                                                                                                                                                                                                                                                               |
| File `NNN_` format lama ditambahkan dengan nomor di bawah file format lama terbaru basis                               | **Gagal** , meskipun `KNOWN_GAPS` diedit dalam permintaan tarik yang sama: seri lama dibekukan, buat migrasi dengan `npm run db:new-migration`. File format lama di atas yang terbaru dari basis (permintaan tarik `release/v*` ke `main` ) diterima.                                                                                                                                  |
| File yang rusak, diedit atau diganti namanya berisi pernyataan `INSERT`, `UPDATE`, `DELETE` atau `REPLACE`             | **Peringatan** : pemeriksaan pergantian tidak membandingkan data, jadi tinjau apakah urutan penerapan database yang ditingkatkan dan baru akan mengubah hasilnya.                                                                                                                                                                                                                      |

Satu kali pemeriksaan pergantian mencakup file yang rusak, file yang diedit, dan file yang diganti namanya secara bersamaan.

Pemeriksaan pergantian (`scripts/check/migration-commutation.ts`) membangun dua database sementara dengan jalur instalasi sebenarnya: an** ditingkatkan** satu (boot dengan migrasi dasar, lalu boot lagi pada file yang sama dengan migrasi permintaan tarik) dan a** segar** satu (satu boot dengan migrasi permintaan tarik). Ini membandingkan skema yang dihasilkan: tabel dan kolom (mengabaikan urutan kolom), batasan UNIQUE / PRIMARY KEY dan FOREIGN KEY, teks `CREATE TABLE` yang dinormalisasi dari setiap tabel (yang mencakup batasan CHECK, susunan, kolom yang dihasilkan dan opsi tabel), indeks, pemicu dan tampilan. Data baris tidak dibandingkan. Jika cocok, gerbang akan mencetak bahwa file tersebut rusak tetapi bolak-balik, dan lolos. Jika berbeda, gerbang gagal dengan perbedaan dan petunjuk untuk kasus ini: untuk file yang rusak, buat ulang namanya dengan `npm run db:new-migration`, yang aman karena file belum digabungkan; untuk file dasar yang diedit, pulihkan konten dasar dan masukkan perubahan ke dalam migrasi baru; untuk file yang diganti namanya, batalkan penggantian nama atau pilih stempel waktu baru lainnya yang akan diubah, jangan pernah stempel waktu yang sama dengan nama lain. Jika pemeriksaan itu sendiri tidak dapat dijalankan, gerbang gagal di CI dan hanya memperingatkan secara lokal. Untuk file dasar yang diedit, database yang ditingkatkan dibuat dengan konten dasar file tersebut, dan boot kedua melewatkannya karena versinya sudah direkam. Untuk file yang diganti namanya, database yang ditingkatkan dibuat dengan file tersebut dengan nama lamanya, dan boot kedua memindahkan baris `_omniroute_migrations` melalui entri kompatibilitas alih-alih menjalankannya lagi; gerbang melewati nama baru dengan `--must-not-apply`, jadi pemeriksaan gagal jika boot kedua menerapkannya. Jika migrasi permintaan tarik gagal diterapkan pada jalur yang ditingkatkan, yaitu, setelah setiap migrasi basis (baik gagal pada instalasi baru atau tidak), gerbang melaporkan `migration do PR não aplica` dan meminta Anda untuk memperbaiki SQL terhadap skema basis saat ini; jika file bergantung pada migrasi permintaan tarik lainnya dengan stempel waktu yang lebih baru, buat ulang namanya dengan `npm run db:new-migration`.

Untuk menjalankan perbandingan yang sama secara lokal, teruskan basis secara eksplisit, misalnya `npm run check:migration-numbering -- --base origin/<base-branch>`, atau `npm run check:migration-numbering -- --base-latest-tag` untuk membandingkan dengan rilis terbaru.

### Mengonversi Migrasi `NNN` Open PR

Permintaan tarik yang dibuka sebelum peralihan mungkin masih membawa file berurutan seperti `242_add_widgets.sql`. Angka lama di atas `241` ditolak, jadi konversikan sebelum menggabungkan:

1. **Ganti nama file dengan generator, pertahankan deskripsinya.** Jalankan `npm run db:new-migration -- <same description>` untuk mendapatkan nama baru, pindahkan SQL ke dalamnya, dan hapus file `NNN_` yang lama. Deskripsinya harus tetap sama: entri kompatibilitas di bawah cocok dengan deskripsi tersebut.
2. **Tambahkan entri kompatibilitas jika database persisten menjalankan nomor lama.** Jika ada database yang disimpan (homolog, a VPS, instalasi milik kontributor) menjalankan build PR dengan file `NNN_`, tambahkan `{ fromVersion: "<NNN>", fromName: "<description>", toVersion: "<YYYYMMDDHHMMSS>", toName: "<description>" }` ke `RENAMED_MIGRATION_COMPATIBILITY` di `src/lib/db/migrationRunner/constants.ts`. Ini** diperlukan untuk `237` ke `241`** : slot tersebut sekarang menampung kanonik `237_usage_history_calculated_cost.sql`, `238_codex_connection_fences.sql`, `239_call_logs_pending_detail_index.sql`, `240_provider_node_custom_json_config.sql` dan `241_seen_models.sql`, dan tanpa entri, database tersebut akan melewatkan migrasi kanonik selamanya dan menjalankan yang telah dikonversi lagi. Ini juga berfungsi untuk slot yang tetap kosong, seperti `242`, ketika tujuannya adalah stempel waktu. Jika ragu, tambahkan entri. Tempat Anda menambahkannya ke dalam larik tidak menjadi masalah: ketika slot target entri masih menyimpan baris yang dipindahkan entri lain (misalnya `237` menahan baris PR sementara baris `usage_history_calculated_cost` yang lebih lama menunggu untuk dipindahkan ke `237`), pelari membiarkan entri tersebut menunggu hingga slotnya kosong. Hanya konflik nyata, seperti slot yang dipegang oleh satu baris tanpa entri bergerak, atau dua entri yang bertukar slot, menghentikan booting dengan `Cannot reconcile ...`.
3. **Jaga agar SQL idempoten** (`CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `INSERT OR IGNORE`), karena migrasi yang dikonversi mungkin bertemu dengan database yang skemanya sudah ada.
4. **Pindahkan kasus khusus dengan kunci versi.** Jika PR menambahkan huruf besar/kecil untuk nomor lamanya di `isSchemaAlreadyApplied()` (`src/lib/db/migrationRunner.ts`) atau di `OPTIONAL_FTS5_MIGRATION_VERSIONS` (`src/lib/db/migrationRunner/constants.ts`), ubah kunci ke stempel waktu yang baru.

`tests/unit/db/codex-fence-migration-rename.test.ts` adalah contoh pengujian yang berfungsi untuk migrasi yang diganti namanya.

### Backport ke Cabang Sebelum Switch

Jangan pernah memilih atau mem-backport file `YYYYMMDDHHMMSS_` ke cabang yang sudah ada sebelum peralihan (misalnya cabang `release/v*` yang lebih lama). Pelari di sana mengurutkan nama file sebagai teks, sehingga file yang diberi stempel waktu akan dijalankan antara `201_` dan `202_` pada database baru, dan gerbang lama di sana tidak memahami awalan 14 digit. Pada cabang seperti itu, tulis perubahan sebagai file `NNN_` berikutnya milik cabang itu, idempoten, sehingga tidak boleh dilakukan ketika versi yang diberi stempel waktu tiba nanti.

### Bagaimana Migrasi Dijalankan

Saat memulai, `migrationRunner.ts`:

1. Membuat tabel `_omniroute_migrations` jika tidak ada
2. Kueri untuk migrasi yang sudah diterapkan
3. Menerapkan migrasi baru apa pun secara berurutan, masing-masing dalam suatu transaksi
4. Catat setiap migrasi yang diterapkan dengan stempel waktu

```ts
// src/lib/db/migrationRunner.ts (simplified)
export async function runMigrations(db: SqliteDatabase, migrationsDir: string) {
  const applied = getAppliedMigrations(db);
  const available = readMigrationFiles(migrationsDir);

  for (const migration of available) {
    if (applied.includes(migration.id)) continue;
    db.transaction(() => {
      db.exec(migration.sql);
      recordAppliedMigration(db, migration.id);
    })();
  }
}
```

### Idempotensi

Migrasi harus dilakukan** idempoten** — menjalankannya dua kali seharusnya tidak dilakukan:

```sql
-- 004_proxy_registry.sql
CREATE TABLE IF NOT EXISTS proxy_registry (
  id TEXT PRIMARY KEY,
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  ...
);
```

Gunakan klausa `IF NOT EXISTS`, `IF EXISTS`, dan `OR IGNORE` / `OR REPLACE` secara bebas.

### Menambahkan Migrasi Baru

1. **Buat file dengan generator** : `npm run db:new-migration -- <description>` (misalnya `npm run db:new-migration -- add combo priority`). Ia menulis `src/lib/db/migrations/<YYYYMMDDHHMMSS>_<description>.sql` dengan waktu UTC saat ini dan header komentar, bergerak maju satu detik jika stempel waktu tersebut digunakan, dan tidak pernah menimpa file. Jangan memilih nomor dengan tangan.
2. **Gunakan DDL yang aman** : `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `ALTER TABLE ... ADD COLUMN`
3. **Isi ulang data dengan hati-hati** : gunakan `UPDATE ... WHERE ...` untuk menangani baris yang ada
4. **Periksa pesanan dan penamaan** : `npm run test:migrations:fresh` (semua migrasi pada database kosong) dan `npm run check:migration-numbering`. Kait pra-komit husky berjalan `check:migration-numbering` dengan sendirinya ketika komit menampilkan file di bawah `src/lib/db/migrations/`, sehingga nama yang dipilih sendiri atau bentuknya buruk (misalnya `242_x.sql`) menggagalkan komit secara lokal dengan pesan yang sama yang dicetak CI. Pengait memeriksa nama, duplikat, dan seri `001`–`241` yang dibekukan saja; perbandingan dengan basis PR (migrasi yang dihapus, diganti namanya, atau rusak) masih berjalan di CI
5. **Uji pada salinan** : jangan pernah menjalankan migrasi yang belum teruji pada produksi
6. **Tabel yang dibuat dari kode juga memerlukan migrasi** : jika sebuah modul juga membuat tabel dengan malas (`CREATE TABLE IF NOT EXISTS`, disimpan sebagai jalur penyembuhan mandiri), migrasi harus membuatnya dengan DDL yang sama. Jika tidak, instalasi bersih dan instalasi yang ditingkatkan akan berakhir dengan skema yang berbeda, bergantung pada apakah jalur kode tersebut dijalankan. `tests/unit/db/lazy-table-migration-guard.test.ts` memindai `src/` dan `open-sse/` dan gagal pada `CREATE` yang malas tanpa migrasi (#20557). Contoh: `src/lib/db/migrations/20261118120853_compression_run_telemetry.sql`.

Contoh:

```sql
-- 20261113120000_add_combo_priority.sql
ALTER TABLE combos ADD COLUMN priority INTEGER DEFAULT 100;
UPDATE combos SET priority = 100 WHERE priority IS NULL;
CREATE INDEX IF NOT EXISTS idx_combos_priority ON combos(priority);
```

> **Perubahan yang tidak kompatibel ke belakang** (misalnya, menjatuhkan kolom) itu rumit. OmniRoute apakah NOT mendukung penurunan versi — setelah migrasi diterapkan, perubahan skema bersifat permanen. Rencanakan dengan tepat.

---

## Enkripsi Saat Istirahat

Bidang sensitif (kunci API, token OAuth, string koneksi) dienkripsi saat tidak aktif menggunakan**AES-256-GCM** .

### Cara Kerjanya

```ts
// src/lib/db/encryption.ts (simplified)
const key = deriveKeyFromPassphrase(passphrase, salt);
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
const authTag = cipher.getAuthTag();
return { encrypted, iv, authTag };
```

### Dimana Ini Digunakan

- `provider_connections.api_key` — dienkripsi pada tingkat aplikasi
- `provider_connections.access_token`, `refresh_token`, `id_token` — dienkripsi pada tingkat aplikasi
- entri `key_value` dengan `namespace = "secrets"` — dienkripsi pada tingkat aplikasi
- `proxy_registry.password` — dienkripsi pada tingkat aplikasi
- `webhooks.secret` — dienkripsi pada tingkat aplikasi (kunci yang digunakan untuk membuat tanda tangan webhook)

Kata sandi proxy dan rahasia webhook dienkripsi ketika disimpan dengan `STORAGE_ENCRYPTION_KEY` set. Baris yang disimpan sebelum kunci disetel tidak ditulis ulang saat startup: baris tersebut tetap berupa teks biasa sampai diedit dan disimpan lagi, dan sementara itu tetap berfungsi. Untuk mengenkripsi baris lama, buka proxy atau webhook di dasbor dan simpan lagi.

### Kunci Enkripsi

Kunci enkripsi berasal dari a** frasa sandi** (diatur melalui `STORAGE_ENCRYPTION_KEY` env var) dan a** garam** (disimpan di DB). Keduanya diperlukan untuk mendekripsi data.

```bash
# Generate a secure passphrase
openssl rand -hex 32

# Set in .env
STORAGE_ENCRYPTION_KEY=<your-key>
```

> **Kritis** : Kehilangan kunci enkripsi berarti kehilangan akses ke semua data terenkripsi.** Cadangkan kunci secara terpisah dari database** .

### Apa itu NOT Terenkripsi

Untuk alasan kinerja, berikut ini disimpan dalam teks biasa:

- Nama tampilan penyedia
- Definisi model (sudah bersifat publik)
- Aturan perutean
- Catatan penggunaan (tidak ada PII)

---

## Catatan Penting Enkripsi (v3.8.16+)

OmniRoute menggunakan **`migrateLegacyEncryptedString()`** untuk menangani dua skema enkripsi secara transparan:

- **Lama** (sebelum v3.5.0): "enkripsi" berbasis XOR (bukan kriptografi yang sebenarnya)
- **Saat ini**: AES-256-GCM dengan IV dan tag autentikasi yang tepat

Helper migrasi mendeteksi format lama dan mengenkripsi ulang menggunakan skema baru saat pertama kali dibaca. Artinya, Anda dapat memutakhirkan database lama tanpa kehilangan kredensial.

---

## Cache Baca

Untuk data yang sering dibaca (model, penyedia, pengaturan), `readCache.ts` menyediakan **cache dalam memori**:

```ts
// Di-cache saat startup, diinvalidasi saat penulisan
const providers = await getCachedProviders(); // Cepat, dalam memori
const fresh = await listProviders(); // Lambat, mengakses DB
```

| Entitas yang di-cache  | Kunci cache    | TTL                  |
| ---------------------- | -------------- | -------------------- |
| `models`               | `models:v1`    | Hingga ada penulisan |
| `provider_connections` | `providers:v1` | Hingga ada penulisan |
| `settings`             | `settings:v1`  | Hingga ada penulisan |
| `combos`               | `combos:v1`    | Hingga ada penulisan |

Cache diinvalidasi setiap kali terjadi penulisan ke tabel terkait.

---

## Pencadangan dan Pemulihan

### Pencadangan Manual

```bash
# Use the CLI to create a local backup
omniroute backup create --name pre-migration

# Or via the API
curl -X PUT http://localhost:20128/api/db-backups \
  -H "Authorization: Bearer $MANAGEMENT_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "pre-migration"}'
```

File cadangan meliputi:

- Semua tabel DB (diserialkan ke JSON)
- Artefak log panggilan (base64-encoded, opsional)
- Pengaturan rahasia + (terenkripsi)
- Konfigurasi plugin

### Memulihkan

```bash
# Via CLI
omniroute restore pre-migration

# Via API
curl -X POST http://localhost:20128/api/db-backups \
  -H "Cookie: auth_token=$DASHBOARD_SESSION" \
  -H "Content-Type: application/json" \
  -d '{"backupId": "db_2026-12-31T12-00-00-000Z_manual.sqlite"}'
```

> **Peringatan** : Restore menimpa seluruh DB. Hentikan klien dan proses lain apa pun yang menggunakan direktori data ini, termasuk instans siaga, sebelum memulai pemulihan atau impor cadangan SQLite. Biarkan proses tersebut dihentikan hingga operasi selesai.

Pemulihan online (`POST /api/db-backups`) dan SQLite import (`POST /api/db-backups/import`) mengembalikan HTTP 409 jika mereka mendeteksi koneksi lain menggunakan database SQLite asli dalam mode WAL (log tulis di depan). Ini adalah pemeriksaan upaya terbaik, bukan kunci eksklusif pada penggantian file. Ini bisa melewatkan proses yang telah membuka file tetapi belum menjalankan pernyataan SQL pertamanya, atau proses yang membuka file setelah pemeriksaan terakhir. Ini tidak tersedia untuk file non-WAL atau driver `sql.js`. Pemulihan atau impor yang berhasil bukan merupakan bukti bahwa proses lain telah dihentikan.

### Pencadangan Otomatis

```bash
# Enable automated daily backups via CLI
omniroute backup auto enable --cron "0 2 * * *" --retention 7
```

Jadwal dijalankan di sisi server dengan pekerjaan latar belakang yang dicentang setiap 30 detik (default) dan mengevaluasi ekspresi cron terhadap waktu server lokal.

| Variabel                                    | Bawaan  | Keterangan                                                                                                                             |
| ------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_BACKUP_SCHEDULE_JOB_INTERVAL_MS` | `30000` | Centang interval dalam ms (min `5000`). Harus lebih pendek dari 60 detik agar dapat mendarat dengan andal dalam menit cron yang cocok. |

### SQLite Cadangan Panas

Untuk pencadangan tanpa waktu henti pada DB langsung :

```bash
sqlite3 ~/.omniroute/storage.sqlite ".backup /backups/omniroute-hot.db"
```

Ini menggunakan cadangan online SQLite API — aman untuk dijalankan saat OmniRoute sedang berjalan.

---

## Penyetelan Kinerja

### Modus WAL

WAL diaktifkan secara default. Untuk beban kerja tulis tinggi, pertimbangkan:

```sql
PRAGMA wal_autocheckpoint = 1000;  -- Checkpoint every 1000 pages
```

OmniRoute tidak menyetel `journal_size_limit`. Sebuah pos pemeriksaan memindahkan frame WAL ke dalam file utama, tetapi file WAL mempertahankan ukuran alokasi terbesarnya. Penjaga `OMNIROUTE_WAL_GUARD_MAX_MB` hanya memperingatkan dan menjalankan `wal_checkpoint(RESTART)`, yang dilewatinya saat pekerja pemeriksaan kesehatan, `VACUUM`, atau baca sedang membuka file; ini bukan batasan ukuran disk.

### Indeks

Indeks utama untuk kinerja (dibuat secara otomatis oleh migrasi):

- pencarian model `idx_models_provider` — berdasarkan penyedia
- perluasan target kombo `idx_combo_targets_combo_id` —
- analisis penggunaan `idx_usage_history_api_key_timestamp` —
- pelacakan kuota `idx_quota_snapshots_api_key_window` —
- `idx_call_logs_timestamp` — kueri log panggilan

Untuk menambahkan indeks baru, buat migrasi:

```sql
-- 023_add_my_index.sql
CREATE INDEX IF NOT EXISTS idx_my_table_my_column ON my_table(my_column);
```

### I/O yang Dipetakan Memori

Untuk database yang sangat besar (> 10GB), pemetaan memori dapat disesuaikan melalui SQLite pragma:

```sql
-- Set via SQLite pragma (adjust in core.ts or runtime)
PRAGMA mmap_size = 268435456;  -- 256MB
```

### Pemadatan

Instans OmniRoute yang sudah berjalan lama mendapat manfaat dari `VACUUM`:

```bash
sqlite3 ~/.omniroute/storage.sqlite "VACUUM;"
```

Jalankan setiap bulan selama periode lalu lintas rendah. (Mode WAL mengurangi kebutuhan, namun tidak menghilangkannya.)

Server juga menjalankan `VACUUM` sendiri, pada jadwal halaman Penyimpanan atau dari tombolnya (`src/lib/db/vacuumScheduler.ts`). `VACUUM` penuh berjalan dalam proses anak, sehingga permintaan dan `/healthz` tetap bekerja, namun SQLite menahan kunci tulis hingga berakhir:** menulis gagal sementara itu** , termasuk riwayat penggunaan, log permintaan, dan pengaturan. Karena itu:

- Kredensial yang diperbarui, penggunaan batas token, pembelanjaan anggaran, dan cooldown atau kesalahan terakhir akun disimpan saat `VACUUM` berakhir. Hingga batas tersebut tidak dihitung, penggunaan tersebut, dan akun yang menolak satu permintaan dapat dicoba lagi pada permintaan berikutnya.
- Batas USD per kunci membaca riwayat penggunaan. Penulisannya dicoba ulang selama sekitar 30 detik dan kemudian dibatalkan, sehingga sebagian besar penggunaan dari `VACUUM` yang lebih panjang tidak pernah diperhitungkan.
- Penggunaan terakhir akun atau kunci API, pin afinitas sesi, dan model kombo yang digunakan dalam suatu sesi tidak disimpan, sehingga round-robin dapat memilih akun yang sama lagi.
- Setelah `401` permintaan menunggu hingga 30 detik untuk `VACUUM` sebelum mencoba akun berikutnya.
- Permintaan yang mengadakan sewa sambungan eksklusif gagal, karena sewa tidak dapat diperiksa.
- penyegaran OAuth ditahan selama `VACUUM`, karena beberapa penyedia hanya menerima setiap token penyegaran satu kali dan yang baru tidak dapat disimpan. Akun yang token aksesnya telah habis masa berlakunya tidak dapat digunakan hingga `VACUUM` berakhir.
- `VACUUM` dihentikan setelah 24 jam. SQLite kemudian membuang sebagian pembangunan kembali.
- Pada database 128 MiB atau lebih, jadwalnya tidak pernah dimulai secara penuh `VACUUM`. Ini mencatat peringatan dan membiarkan permintaan tertunda. Mulai dari halaman Penyimpanan di jendela yang tenang, atau jalankan secara offline dengan server berhenti, sehingga tidak ada penulisan yang hilang. Halaman tersebut meminta konfirmasi terlebih dahulu.
- Basis data yang sudah `auto_vacuum = INCREMENTAL`, tanpa mode lain yang disimpan, tidak memerlukan `VACUUM`; jadwal mengambil kembali kumpulan halaman yang dibatasi dalam ukuran berapa pun.
- Menyimpan mode `auto_vacuum` yang berbeda tidak akan membangun kembali file. Perubahan tersebut dicatat dan diterapkan pada `VACUUM` penuh berikutnya; sampai kemudian halaman Penyimpanan menunjukkan mode yang masih digunakan file. Untuk mengonversi database besar secara offline:

  ```bash
  sqlite3 ~/.omniroute/storage.sqlite "PRAGMA auto_vacuum = INCREMENTAL; VACUUM;"
  ```

- Ukuran halaman baru diterapkan pada penyimpanan hanya di bawah 128 MiB.

Berikan ruang disk kosong sekitar dua kali ukuran database, untuk salinan sementara SQLite dan WAL.

---

## Pemeriksaan Kesehatan

`src/lib/db/healthCheck.ts` menyediakan** Diagnostik kesehatan tingkat DB** :

Kedua kata kerja tersebut memerlukan otentikasi (`401` sebaliknya). `GET` hanya mendiagnosis; `POST` menjalankan pemeriksaan yang sama dengan `autoRepair` diaktifkan.

```bash
GET  /api/db/health   # diagnose
POST /api/db/health   # diagnose + repair
```

Responnya adalah `DbHealthCheckResult` yang dihasilkan oleh `runDbHealthCheck()` (`src/lib/db/healthCheck.ts`):

```json
{
  "isHealthy": false,
  "issues": [
    {
      "type": "broken_reference",
      "table": "domain_budgets",
      "description": "Domain budgets referenced API keys that no longer exist.",
      "count": 2
    }
  ],
  "repairedCount": 0,
  "backupCreated": false,
  "autoRepair": false,
  "checkedAt": "2026-08-18T09:00:00.000Z",
  "driver": { "name": "better-sqlite3", "degraded": false }
}
```

| Bidang            | Arti                                                                                                                                                        |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `isHealthy`       | `true` ketika `issues` kosong. `driver` tidak pernah mempengaruhinya.                                                                                       |
| `issues[].type`   | Salah satu dari `integrity_check_failed`, `broken_reference`, `stale_snapshot`, `invalid_state`.                                                            |
| `repairedCount`   | Baris diperbaiki selama proses ini; selalu `0` ketika `autoRepair` salah.                                                                                   |
| `backupCreated`   | Apakah cadangan telah diambil sebelum perbaikan.                                                                                                            |
| `checkedAt`       | stempel waktu ISO dibagikan oleh proses dan catatan perbaikan apa pun yang ditulisnya.                                                                      |
| `driver.name`     | driver SQLite melayani database yang diperiksa.                                                                                                             |
| `driver.degraded` | `true` ketika penulisan tidak didukung secara tahan lama oleh file database — fallback `sql.js` WASM (persistensi seluruh file) atau database dalam memori. |

Muatan yang sama dikembalikan oleh alat `omniroute_db_health_check` MCP.

Pemeriksaan juga dijalankan saat startup dan, secara default, setiap 6 jam. `OMNIROUTE_DB_HEALTHCHECK_INTERVAL_MS` mengubah interval; `0` mematikan pemeriksaan berkala. Kecuali saat startup pada database di bawah 128 MiB, ini berjalan dalam proses anak dan dihentikan setelah 30 menit. Basis data cadangan dan dalam memori `sql.js` tidak memiliki proses anak: di sana pemeriksaan memblokir server dan tidak memiliki batas waktu. Basis data `sql.js` dengan ukuran berapa pun diperiksa sebelum permintaan pertama, kecuali `DB_HEALTHCHECK_STARTUP_DEFERRED_ENABLED` aktif. Log menunjukkan awal, ukuran database, durasi, dan masalah apa pun yang ditemukan. Pemulihan cadangan ditolak saat pemeriksaan atau `VACUUM` sedang berjalan.

Jalankan `PRAGMA integrity_check` untuk mendeteksi kerusakan:

```bash
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA integrity_check;"
# Should print: ok
```

Jika ia mengembalikan apa pun selain `ok`,** segera berhenti menggunakan database** dan pulihkan dari cadangan.

---

## Pemulihan Bencana

### Skenario 1: File WAL Hilang

File `-wal` hilang tetapi `-shm` dan DB utama masih utuh:

```bash
# Recovers automatically on next open
omniroute
```

Jika SQLite tidak dapat pulih secara otomatis:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".recover" > recovered.sql
sqlite3 recovered.db < recovered.sql
mv recovered.db ~/.omniroute/storage.sqlite
```

### Skenario 2: File DB Utama Rusak

Ketika OmniRoute tidak dapat membaca `storage.sqlite`, ia akan mengganti nama file menjadi `storage.sqlite.probe-failed-<timestamp>`, berhenti membuka database, dan memberi nama file tersebut dalam kesalahan. Tidak ada yang dihapus, dan tidak ada database kosong yang menggantikannya.

Jika Anda memiliki cadangan yang dibuat dengan `omniroute backup create` atau `omniroute backup auto enable`, hentikan OmniRoute dan pulihkan:

```bash
omniroute restore --list
omniroute restore <backup-id>
```

Jika tidak, gunakan salah satu salinan otomatis yang disimpan server `db_backups/`. Kesalahan tersebut menyebutkan nama terbaru yang terbuka dan memiliki data. Dengan OmniRoute dihentikan:

```bash
cd ~/.omniroute
rm -f storage.sqlite storage.sqlite-wal storage.sqlite-shm
cp db_backups/<copy-named-in-the-error> storage.sqlite
```

Simpan file `storage.sqlite.probe-failed-*` sampai Anda memeriksa data Anda. Untuk memulai dengan database kosong, pindahkan file tersebut ke folder lain dan mulai OmniRoute.

`omniroute sync pull [outPath]` hanya mengunduh arsip `.tar.gz` lengkap dari server yang sedang berjalan (`GET /api/db-backups/exportAll`, diperlukan kredensial operator); itu tidak memulihkan apa pun.

### Skenario 3: Kunci Enkripsi Hilang

**Tidak ada pemulihan yang mungkin terjadi** tanpa kuncinya. Bidang terenkripsi tidak dapat dibaca. Tambahkan kembali semua penyedia secara manual dengan kredensial baru.

> **Mitigasi** : Selalu buat cadangan kunci enkripsi secara terpisah, idealnya di pengelola kata sandi atau KMS.

### Skenario 4: Disk Penuh

SQLite akan mengembalikan kesalahan `SQLITE_FULL`. Kosongkan ruang disk, lalu:

```bash
# Checkpoint WAL to free up space
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA wal_checkpoint(TRUNCATE);"
```

---

## Operasi Umum

### Periksa Tabel

```bash
sqlite3 ~/.omniroute/storage.sqlite "SELECT * FROM api_keys LIMIT 5;"
```

### Hitung Baris di Semua Tabel

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';
EOF
```

### Reset (Hapus) Semua Data

```bash
# Stop OmniRoute first
omniroute stop

# Delete the DB file, and any unreadable one kept as storage.sqlite.probe-failed-*
rm ~/.omniroute/storage.sqlite*

# Restart (will recreate empty DB)
omniroute
```

Untuk a** selektif** reset (pertahankan penyedia, hapus penggunaan):

```bash
DELETE FROM usage_history WHERE timestamp < datetime('now', '-30 day');
DELETE FROM call_logs WHERE timestamp < datetime('now', '-30 day');
DELETE FROM proxy_logs WHERE timestamp < datetime('now', '-30 day');
```

### Ekspor Tabel Tunggal

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
.mode csv
.output api_keys.csv
SELECT * FROM api_keys;
EOF
```

---

## Pemecahan Masalah

### "Database terkunci"

Proses lain sedang menahan kunci tulis. Anda dapat:

- Menunggu hingga proses lain selesai (periksa `lsof | grep storage.sqlite`)
- Menghentikan paksa proses lain
- Jika masalah berlanjut, mulai ulang OmniRoute

### "Batasan kunci asing gagal"

Modul domain melanggar integritas referensial. Periksa:

- Baris tanpa induk di tabel dependen
- Penghapusan berantai yang tidak diterapkan
- Migrasi terbaru yang mengubah kunci asing

Jalankan `PRAGMA foreign_key_check;` untuk menemukan pelanggaran.

### "Kehabisan memori"

I/O yang dipetakan ke memori milik SQLite melampaui batas OS. Kurangi melalui pragma SQLite:

```sql
PRAGMA mmap_size = 134217728;  -- 128MB, bukan 256MB
```

Atau nonaktifkan:

```sql
PRAGMA mmap_size = 0;
```

### "Migrasi gagal di tengah proses"

Migrasi berjalan dalam sebuah transaksi, jadi perubahan seharusnya telah dibatalkan. Jika tidak:

1. **Hentikan OmniRoute** (cegah percobaan lebih lanjut)
2. **Periksa status DB** dengan `sqlite3`
3. **Perbaiki secara manual** migrasi parsial tersebut
4. **Jalankan ulang** OmniRoute (migrasi akan dicoba kembali)

Untuk mencegah hal ini, selalu uji migrasi pada salinan terlebih dahulu.

---

## Lihat Juga

- tabel penggunaan [USAGE_QUOTA_GUIDE.md](../guides/USAGE_QUOTA_GUIDE.md) —
- [MONITORING_GUIDE.md](./MONITORING_GUIDE.md) — pemantauan kesehatan
- aliran rilis [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md) —
- Sumber: `src/lib/db/`
