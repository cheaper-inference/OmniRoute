# Release Checklist (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Alur rilis yang disederhanakan yang memanfaatkan keterampilan Kode Claude untuk otomatisasi.
>
> **Jaga agar queue/branch tetap hijau di antara rilis:** lihat [RELEASE_GREEN.md](./RELEASE_GREEN.md) ( keluarga `/green-prs` + `npm run check:release-green` + `/babysit` + nightly). Menjalankan ini secara berkala — dan khususnya** sebelum** daftar periksa ini — membuat rilis PR mulai berwarna hijau.

## Ringkasan

```bash
# 1. Naikkan versi + buat CHANGELOG (skill)
/version-bump-cc patch    # atau minor/major

# 2. Jalankan gerbang kualitas secara lokal
npm run check              # lint + pengujian
npm run test:coverage      # gerbang cakupan penuh (60/60/60/60)

# 3. Build & uji cepat
npm run build
npm run test:e2e           # opsional tetapi disarankan

# 4. Buat rilis (skill)
/generate-release-cc

# 5. Deploy (skill)
/deploy-vps-both-cc        # atau akamai-cc / local-cc

# 6. Ambil bukti rilis (skill)
/capture-release-evidences-cc
```

## npm Trusted Publishing (default sejak v3.8.51) — dipentaskan berdasarkan permintaan, langsung sebagai fallback

`npm-publish.yml` menerbitkan melalui** npm Penerbitan Tepercaya (OIDC)** secara default: tugas `stage-npm` (dihosting di Github) menukar id-token GitHub dengan kredensial npm yang berumur pendek untuk proses tersebut — tidak ada token npm yang berumur panjang di rahasia repositori, tidak ada perintah 2FA, asal terlampir. Itu adalah sanksi bypass npm karena token yang melewati 2FA sudah dihentikan; itu memulihkan aliran otomatis sepenuhnya yang dimiliki proyek hingga v3.8.48 sambil menjaga jaminan WS1.3 (token yang bocor tidak dapat dipublikasikan sendiri — tidak ada token).

**Penyiapan satu kali (pemilik):** npmjs.com paket → `omniroute` → Pengaturan → _Penerbit Tepercaya_ → GitHub: pemilik `diegosouzapw`, repo `OmniRoute`, alur kerja `npm-publish.yml` (lingkungan: tidak ada). Sampai hal itu terjadi, langkah otomatis gagal dengan `ENEEDAUTH`: pengiriman ulang dengan `publish_mode=staged` (di bawah) atau `direct`.

**Wajib sebelum setiap tag:** kirim `npm-publish.yml` dengan `dry_run=true` pada komit terakhir. Ia membangun, mengemas, mem-boot dan menginstal tarball seperti yang dilakukan penerbitan, tanpa penerbitan; ringkasan proses mencatat SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **Hijau** berarti `publish` dan setiap bagian `validate-npm-install` berhasil dan pekerjaan penerbitan dilewati.
- **Merah** berarti tanpa tag: perbaiki cabang rilis dan latih head baru.
- Ulangi lagi ketika file yang dikirim berubah sejak latihan, atau ketika sudah lebih dari 24 jam: `npm install` menyelesaikan rentang ketergantungan pada hari dijalankan.
- Tag tersebut menggunakan komit `main`. Jalankan `git fetch origin main`. Jika `git diff --name-only <rehearsed commit> origin/main` mencantumkan file yang dikirimkan, latih juga `main` (`--ref main`).

### Penerbitan bertahap (atas permintaan — `publish_mode=staged`)

Alur kerja npm-publish tidak lagi dipublikasikan secara langsung: ia mem-boot tarball yang dikemas (`check:pack-boot`) dan kemudian menjalankan `npm stage publish` — byte yang tepat diparkir di registri,** tidak dapat diinstal** sampai pemiliknya menyetujuinya. Gerbang 2FA manusia dipindahkan ke AFTER buktinya, bukan sebelumnya.

**Alur pemilik setelah alur kerja menjadi ramah lingkungan:**

1. `npm stage list omniroute` — temukan id tahap (juga dicetak dalam ringkasan alur kerja).
2. Verifikasi byte yang dipentaskan (disarankan): `npm stage download <id>`, lalu instal tarball yang diunduh ke awalan temp dan boot (`npm run check:pack-boot` mengotomatiskan paket yang sama → install → boot vonis di CI).
3. `npm stage approve <id>` — perintah 2FA IS publikasi. `npm stage reject <id>` membuang.
4. Jaring pasca-publikasi: pemverifikasi pasca-publikasi (WS1.4 dari paket v3.8.49) menginstal versi yang diterbitkan dari registri publik dalam wadah yang bersih dan mem-boot-nya.

**Penggantian darurat:** `workflow_dispatch` dengan `publish_mode=direct` memulihkan `npm publish` langsung yang lama (gunakan hanya jika pementasan itu sendiri berperilaku buruk; catat alasannya).

**Pengerasan satu kali (pemilik, npmjs.com):** konfigurasikan Penerbit Tepercaya untuk `omniroute` dalam mode hanya tahap sehingga token berumur panjang yang bocor tidak dapat `npm publish` langsung dari mana pun — CI hanya dapat melakukan tahap; hanya rilis 2FA pemilik.

**Buku pedoman artefak rusak (tidak berubah):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` sebagai refleks default (menit, dapat dibalik); `npm unpublish` hanya di dalam jendela 72h/no-dependents dan tidak pernah sebagai langkah pertama. Docker: jangan pernah menulis ulang tag versi — rollback mengarahkan ulang `latest` ke intisari terakhir yang baik.

**Docker Hub `latest` (diperlukan pada setiap penerbitan SemVer stabil):** alur kerja `docker-publish` harus diberi tag** keduanya** `X.Y.Z` dan, jika `should-promote-latest.sh` setuju, ini adalah SemVer stabil tertinggi, `:latest` dengan** intisari yang sama** . Setelah pekerjaan: Intisari `latest` hub sama dengan intisari SemVer baru dan `last_updated` dipindahkan. Jangan tinggalkan `:latest` di versi lama sementara catatan rilis membahas tentang perbaikan yang hanya ada di git. Mulai cepat penulisan gunakan `:latest`; GitOps harus terus menyematkan `X.Y.Z`. Lihat [saluran rilis Docker](../guides/DOCKER_GUIDE.md#release-channels) dan #10317.

**repositori organisasi Docker Hub (`cheaperinference/omniroute`):** Docker Hub tidak dapat memindahkan repositori antar namespace, jadi `diegosouzapw/omniroute` menyimpan riwayat penarikannya dan setiap rilis, dan tugas `mirror-org-dockerhub` dari `docker-publish` menyalin setiap versi yang dirilis (dan `:latest` saat dipromosikan) dari `ghcr.io/cheaper-inference/omniroute` ke repositori organisasi. Dibutuhkan rahasia `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` ; tanpa mereka, pekerjaan tetap hijau dengan peringatan "Docker Hub org mirror dilewati" dan pendaftar lainnya menerbitkan secara normal. Untuk menerbitkan versi rilis di sana nanti, jalankan** Tindakan → Cerminkan gambar Docker ke Docker Hub org → Jalankan alur kerja** dengan `version=X.Y.Z` (dan `promote_latest` untuk versi stabil tertinggi): ia menyalin gambar yang ada, tanpa membangun kembali. Ikhtisar Docker Hub repositori tersebut diatur secara manual: API yang mengeditnya menolak Token Akses Organisasi. Tempelkan konten `deploy/dockerhub/README.md`, file yang sama dengan alur kerja publikasikan yang dikirim ke `diegosouzapw/omniroute`.

Alur kerja yang sama juga menyalin setiap rilis ke paket GHCR lama `ghcr.io/diegosouzapw/omniroute` hingga 30-06-2027, sehingga instalasi yang masih disematkan padanya terus diperbarui; indeksnya membawa deskripsi "dipindahkan ke `ghcr.io/cheaper-inference/omniroute`". Itu memerlukan rahasia `GHCR_LEGACY_TOKEN` (token akses pribadi klasik `diegosouzapw` dengan `write:packages`); tanpanya pekerjaan itu akan dilewati dengan peringatan "Legacy GHCR mirror skipped".

### Gambar kandidat untuk rilis beku

`docker-publish` melewatkan dorongan ke cabang rilis setelah berhenti menjadi cabang default. Sebelum memberi tag, jalankan secara manual** gambar kandidat Docker** dengan `ref` disetel ke cabang rilis beku atau komit penuh SHA. Alur kerja membuat gambar, menguji login dan kunci sandi, dan secara default menyimpan gambar sebagai artefak yang dijalankan selama 3 hari tanpa memublikasikannya.

### gambar DigitalOcean Marketplace

Setelah alur kerja mencapai cabang default, [alur kerja gambar DigitalOcean Marketplace](../../.github/workflows/digitalocean-marketplace.yml) dapat mengikuti kesuksesan** Publikasikan ke Docker Hub** dijalankan untuk tag stabil. Variabel repositori `DO_MARKETPLACE_AUTO` defaultnya adalah pengiriman manual hanya jika tidak disetel atau `off`. Gunakan `build` untuk snapshot dan HTTPS smoke test atau `submit` untuk juga mengirim snapshot yang diuji untuk ditinjau. Otomatis menjalankan versi lewati dengan snapshot yang ada.

Kirim secara manual dengan versi rilis untuk dibangun kembali. Pembuatan dan pengujian asap `submit=false` default; `submit=true` juga mengirimkan. Kedua pemicu memerlukan intisari yang cocok untuk tag rilis dan `cheaperinference/omniroute:latest`. Lihat [kit gambar](../../deploy/digitalocean/README.md) untuk kredensial dan verifikasi daftar.

## Jalur Cepat Hotfix (label `hotfix`)

PR berlabel `hotfix` melewati matriks CI yang berat (E2E 9 shard, peningkatan batas coverage,
quality-gate, quality-extended) dan mempertahankan pemeriksaan cepat dengan sinyal tinggi: build,
shard unit, integrasi, vitest, lint/typecheck, docs-sync, `check:pack-artifact`,
serta pengujian awal boot untuk tarball (`check:pack-boot`). Target: berhasil dalam ≤15 menit, bukan ~33 menit.

**Kebijakan masuk — keempatnya wajib dipenuhi (dimodelkan berdasarkan jalur darurat Chromium/VS Code/Node):**

1. **Tingkat keparahan**: produksi rusak — artefak yang dipublikasikan mengalami crash saat boot /
   perbaikan keamanan / setiap pengguna rilis terdampak. "Penting" bukan berarti "rusak".
2. **Wewenang**: hanya pemilik repositori yang menerapkan label `hotfix`. Label tersebut ADALAH
   persetujuannya — jangan pernah menerapkannya sendiri pada PR kampanye.
3. **Bukti**: isi PR menautkan proses berat sebelumnya yang sepenuhnya berhasil (suite yang akan
   divalidasi ulang oleh job yang dilewati), ditambah pengujian milik perbaikan tersebut yang awalnya gagal lalu berhasil.
4. **Cakupan**: hanya cherry-pick — perbaikan minimal, tanpa refactor, tanpa perubahan tambahan yang menumpang.

Cakupan coverage/ratchet yang dilewati divalidasi ulang oleh proses penuh berikutnya pada
branch rilis (rilis hijau berkelanjutan) — jalur ini hanya melewati WAKTU TUNGGU, bukan validasi.
Diff khusus pengujian (semua file di bawah `tests/`, tidak ada yang di bawah `tests/e2e/`) melewati matriks
E2E secara otomatis, tanpa label apa pun.

## Daftar Periksa Terperinci

### Pra-rilis

- [ ] Semua PRs yang ditargetkan untuk rilis ini digabungkan ke `release/vX.Y.0`
- [ ] Semua item Linear/issue yang terbuka untuk versi ini ditutup atau didorong ke pencapaian berikutnya
- [ ] CI hijau di cabang `release/vX.Y.0`
- [ ] Tidak ada penanda `TODO(release)` dalam kode: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` gambar dasar terkini (saat ini `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Versi & Changelog

- [ ] Jalankan `/version-bump-cc <patch|minor|major>` (keterampilan Claude Code )
  - Benjolan `package.json`, `electron/package.json`
  - Meregenerasi `CHANGELOG.md` dari git yang dilakukan sejak tag terakhir
  - Memperbarui lencana README.md
- [ ] Tinjau CHANGELOG.md secara manual dan bersihkan pesan komit jika diperlukan
- [ ] Pastikan bagian semver terbaru di `CHANGELOG.md` sama dengan versi `package.json`
- [ ] Pertahankan `## [Unreleased]` sebagai bagian changelog pertama untuk pekerjaan selanjutnya
- [ ] Perbarui `docs/openapi.yaml` → `info.version` harus sama dengan versi `package.json`

### Kualitas Kode

- [ ] kesalahan `npm run lint` — 0 (peringatan sudah ada sebelumnya)
- [ ] `npm run typecheck:core` — bersih
- [ ] `npm run typecheck:noimplicit:core` — bersih (ketat)
- [ ] `npm run check:cycles:ratchet` — di dalam langit-langit `metrics.cycles` yang membeku ( `check:cycles` kosong keluar 1 pada siklus apa pun, #15281)
- [ ] `npm run check:any-budget:t11` — sesuai anggaran
- [ ] `npm run check:route-validation:t06` — bersih
- [ ] `npm run check:node-runtime` — didukung runtime floor met (`>=22.22.2 <23`, `>=24.0.0 <27`, per `SUPPORTED_NODE_RANGE` in `src/shared/utils/nodeRuntimeSupport.ts`; selaras dengan `package.json` `engines`)

### Pengujian

- [ ] lulus `npm run test:unit` —
- [ ] `npm run test:vitest` — pass (server MCP, autoCombo, cache)
- [ ] `npm run test:coverage` — gerbang 60/60/60/60 puas (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (jika perubahan sentuh DB / handler)
- [ ] `npm run test:combo:matrix` — pass (matriks strategi kombo: membuktikan semua 22 keputusan pemilihan strategi perutean publik secara deterministik; dijalankan ketika menyentuh perutean kombo, resolusi strategi, atau logika fallback)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (asap hulu nyata yang terjaga keamanannya; mengambil snapshot DB yang hanya dapat dibaca dari VPS `root@192.168.0.15`; mengenai penyedia nyata, memerlukan kredit; tidak pernah berjalan di CI; melewati dengan rapi tanpa gerbang)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 skenario HTTP melawan server `.15` langsung melalui Node biasa ESM; membutuhkan `ssh root@192.168.0.15`; creates/deletes hanya kombo `__live_test__*` ; mengenai penyedia nyata; tidak pernah berjalan di CI)
- [ ] `npm run test:e2e` — lulus ( perubahan UI )
- [ ] `npm run test:protocols:e2e` — lulus ( perubahan MCP/A2A )
- [ ] lulus `npm run test:ecosystem` —

### Kait (Husky divalidasi)

Husky hooks ada di `.husky/` dan dijalankan secara otomatis pada operasi git.

- **pra-komitmen:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pra-dorongan:** gerbang deterministik cepat — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (diaktifkan 13-06-2026). Sengaja mengecualikan `test:unit` (lambat; tercakup dalam tugas CI `test-unit` ).
  - Jalankan `npm run test:unit` secara manual sebelum mendorong cabang rilis.

Jika pengait gagal: perbaiki masalah mendasarnya, jangan lewati dengan `--no-verify`.

### Komitmen Konvensional

Semua komitmen terikat rilis harus mengikuti format `type(scope): subject`.

**Jenis yang valid:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Cakupan yang valid:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

Perubahan yang dapat menyebabkan gangguan: tambahkan `BREAKING CHANGE:` footer atau `!` setelah cakupan (misalnya `feat(api)!: drop /v0`).

### Dokumentasi

- [ ] `npm run check:docs-sync` pass (dijalankan otomatis dengan pra-komit)
- [ ] `npm run check:docs-all` lolos. `check:deprecated-versions` penasehatnya menandai versi yang secara eksplisit dikaitkan dengan OmniRoute (3.6.x dan sebelumnya) dan mengabaikan tanggal.
- [ ] `npm run check:env-doc-sync` keluar 0 kode — ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env kontrak masih utuh
- [ ] `npm run check:doc-links` keluar 0 — tidak ada referensi penurunan harga internal yang rusak setelah restrukturisasi
- [ ] `docs/architecture/ARCHITECTURE.md` ditinjau untuk penyimpangan storage/runtime
- [ ] `docs/guides/TROUBLESHOOTING.md` ditinjau untuk env var dan penyimpangan operasional
- [ ] Jika `.env.example` berubah: `docs/reference/ENVIRONMENT.md` diperbarui
- [ ] Jika fitur baru memiliki UI: `docs/guides/USER_GUIDE.md` menyebutkannya
- [ ] Jika fitur baru memiliki API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` diperbarui
- [ ] Jika fitur baru adalah modul: ada `docs/<MODULE>.md` khusus
- [ ] Jika melanggar perubahan: `docs/guides/TROUBLESHOOTING.md` memiliki catatan migrasi

### i18n

- [ ] `npm run i18n:check` keluar dari status terjemahan — (`.i18n-state.json`) yang sinkron dengan dokumen sumber (tidak ada sumber yang menyimpang dalam mode ketat; saran mode peringatan dapat diterima untuk perbaikan dokumen di menit-menit terakhir, tetapi harus 0 sebelum memberi tag)
- [ ] `npm run i18n:check-ui-coverage` keluar dari 0 — setiap lokasi UI pada atau di atas cakupan lantai 80%.
- [ ] `npm run i18n:sync-ui:dry` melaporkan 0 kunci yang hilang di 66 lokal target (setiap lokal kecuali sumber `en` )
- [ ] Jika dokumen sumber bahasa Inggris berubah, jalankan `npm run i18n:run` (memerlukan `OMNIROUTE_TRANSLATION_API_KEY` di `.env`) sebelum memberi tag
- [ ] Kontribusi terjemahan dapat ditunda ke rilis berikutnya jika masih kecil (track in CHANGELOG)

### Migrasi Basis Data

- [ ] Jika `src/lib/db/migrations/` memiliki file baru:
  - [ ] Setiap migrasi bersifat idempoten (`CREATE TABLE IF NOT EXISTS`, dll.)
  - [ ] Migrasi dibungkus dalam transaksi
  - [ ] Diberi nomor dengan benar (tidak ada spasi secara berurutan)
- [ ] Uji pada instalasi baru: hapus `~/.omniroute/omniroute.db` dan jalankan `npm run dev`
- [ ] Uji pada instalasi yang ada: buat cadangan DB, jalankan migrasi, verifikasi skema
- [ ] file WAL (`-wal`, `-shm`) ditangani dengan benar jika migrasi menulis ulang tabel

### Katalog Penyedia (divalidasi Zod)

- [ ] skema `src/shared/constants/providers.ts` Zod valid pada waktu muat
  - [ ] Semua penyedia memiliki bidang yang wajib diisi (`id`, `label`, `kind`, dll.)
  - [ ] `freeNote` disediakan untuk penyedia gratis baru
  - [ ] penyedia OAuth telah `oauthConfig` terdaftar di `src/lib/oauth/constants/oauth.ts`
- [ ] Jika penyedia baru ditambahkan: pelaksana yang sesuai di `open-sse/executors/`
- [ ] Jika format non-OpenAI: penerjemah dalam `open-sse/translator/`
- [ ] Model terdaftar di `open-sse/config/providerRegistry.ts`
- [ ] Tes unit di `tests/unit/` mencakup klasifikasi dan perutean penyedia

### Desktop (Electron)

Jika `electron/` berubah:

- [ ] `npm run electron:smoke:packaged` lolos
- [ ] Build diuji untuk setidaknya satu dari `:win`, `:mac`, `:linux`
- [ ] Sertifikat penandatanganan kode belum kedaluwarsa (jika penandatanganan)
- [ ] versi `electron/package.json` cocok dengan root `package.json`
- [ ] Pembaruan otomatis penunjuk saluran diperbarui jika dirilis ke `stable`

### Bangun Tata Letak

Repositori menggunakan tiga direktori keluaran berbeda — jangan pernah mencampuradukkannya:

| Direktori | Tujuan                                                            | Dilacak?              |
| --------- | ----------------------------------------------------------------- | --------------------- |
| `src/`    | Sumber aplikasi (TypeScript / TSX)                                | Ya                    |
| `.build/` | Bangun keluaran perantara — `next build` (`distDir`)              | Tidak (git diabaikan) |
| `dist/`   | Bundel npm — yang dapat dikirim dirakit oleh `assembleStandalone` | Tidak (git diabaikan) |

> **Catatan operator:** direktori gambar VPS jarak jauh tetap `/usr/lib/node_modules/omniroute/app/`. Hanya itu** dalam repo** keluaran build dipindahkan (`app/` → `dist/`). Keterampilan menyebarkan konten rsync `dist/` ke dalam `app/` dir — jarak jauh tidak diperlukan perubahan jalur VPS.

**Aliran build tunggal:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Lakukan NOT run `npm run build` diikuti dengan `npm run build:cli` terpisah untuk penerapan — gunakan `npm run build:release` yang melakukan pembangunan kembali + sentinel secara bersih dalam satu perintah.

### Validasi Artefak

- [ ] `npm run build:release` berhasil dan `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — no `app.__qa_backup`, `scripts/scratch`, `package-lock.json`, atau residu lokal lainnya
- [ ] `dist/server.js` ada setelah dibangun
- [ ] Asap runtime paket lokal opsional: `npm run dev:candidate -- validate` setelah `npm run dev:candidate -- build` mem-boot tarball yang dikemas pada `DATA_DIR` yang terisolasi dan memeriksa `/api/health` + `/v1/models` (lihat [Contribution Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Penandaan & Rilis

- [ ] Sebelum menggabungkan rilis PR: setiap kaki** validasi pemasangan Docker** berhasil di kepalanya. Menutup PR akan membatalkan proses yang masih dalam antrian atau sedang berlangsung
- [ ] Sebelum tag: latihan `npm-publish.yml` (`dry_run=true`) berwarna hijau untuk komit untuk menandai ( [detail](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] Pada rilis PR kepala, pekerjaan `Lint`, `Build` dan `Unit Tests` selesai sebagai `success`. `Gate / CI` juga lolos ketika dilewati
- [ ] Setelah penggabungan, jalankan `git fetch origin main` dan bandingkan file: `git diff --name-only <release PR head> origin/main`. Tidak ada keluaran berarti `main` memiliki file yang sama dengan PR. Sebelum tag, tunggu setiap pekerjaan `main` dijalankan, karena beberapa hanya dijalankan di sana, seperti `Ecosystem E2E` dan `Electron Package Smoke`. Pengecualiannya adalah `Unit Tests`, yang sudah meneruskan PR, dan pekerjaan yang memerlukannya: `Coverage`, `SonarQube`, `Gate / CI` dan `CI Dashboard`. Bacalah itu ketika proses berakhir. Pekerjaan berwarna merah menghentikan tag sampai seseorang membacanya. Keluaran apa pun berarti menunggu keseluruhan proses. Apa pun yang terjadi, latihan npm dan instalasi Docker di atas tetap diperlukan
- [ ] Jalankan `/generate-release-cc` (keterampilan Claude Code ):
  - Membuat tag `vX.Y.Z`
  - Mendorong tag dan cabang
  - Membuka Rilis GitHub dengan badan changelog
  - Melampirkan pemasang Electron (jika dibuat)

Statistik rilis berasal dari tag `CHANGELOG.md`, jadi periksa totalnya sebelum memberi tag. Suatu badan yang dibentuk sebelum rekonsiliasi terakhir dapat mempunyai pertimbangan lain. Render kedua file bersama-sama** setelah penandaan** , dan berhenti jika rendering gagal. Buku besar penuh dapat melebihi batas isi 125.000 karakter GitHub, jadi buku tersebut dimasukkan ke dalam lampiran dan isi menyimpan draf yang dikurasi dengan statistik yang diberi tag.

- [ ] Atau secara manual:

  ```bash
  tag=vX.Y.Z
  git tag -a "$tag" -m "Release $tag"
  git push origin "$tag"
  release_files="$(mktemp -d)"
  draft_body=path/to/release-draft.md
  node scripts/release/render-release-notes.mjs "$tag" "$release_files" "$draft_body" &&
    gh release create "$tag" "$release_files/CHANGELOG-$tag.md" \
      --verify-tag --notes-file "$release_files/release-body.md"
  ```

Argumen ketiga adalah draf Penurunan Harga yang dikurasi: peningkatan catatan, sorotan, dan kredit. Tanpanya, isi hanya memiliki statistik yang diberi tag dan penunjuk ke lampiran.

Gunakan direktori keluaran baru. Draf harus menyertakan satu bagian `Release by the numbers` dengan kedua baris kontributor. Jika ada label `Entries by type` yang berdekatan, maka harus diikuti dengan tabelnya. Perender mengganti tabel yang dihasilkan dengan versi yang diberi tag dan mempertahankan sorotan di sekitarnya; ia tidak pernah membaca log perubahan pohon kerja atau menghitung ulang total kontributor. Periksa isi dan aset yang dirender sebelum menerbitkan atau memperbarui Rilis GitHub. Jangan publikasikan draf sebelumnya.

### Menyebarkan

Terapkan keterampilan menggunakan aliran rsync ringan — no `npm pack`, no `npm i -g`:

- [ ] Gunakan keterampilan penyebaran yang sesuai dengan target:
  - `/deploy-vps-local-cc` — lokal VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — keduanya
- [ ] Sebelum menerapkan, konfirmasikan `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Build harus dijalankan di tempat `node_modules` nyata (checkout utama atau `npm ci`'d worktree — NOT a worktree yang disinkronkan)
- [ ] Contoh penerapan uji asap:
  - Buka `/dashboard/health` → periksa versi string yang cocok dengan rilis
  - Jalankan permintaan `/v1/chat/completions` terhadap penyedia yang dikenal
  - Verifikasi `/api/monitoring/health` mengembalikan pemutus sirkuit `CLOSED`
  - Konfirmasikan respons transportasi MCP (`/mcp` HTTP, `/mcp-sse` SSE)

### Pasca rilis

- [ ] Sebelum membuka PR yang membawa `main` kembali ke cabang rilis berikutnya, jalankan aturan katalog yang akan dihadapi PR. Jalankan di cabang PR sendiri (di cabang rilis ia mencetak `SKIP`), dengan `BASE_SHA` disetel ke ujung cabang rilis: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, lalu lagi dengan `--catalog=cli`. Buka PR yang siap ditinjau, bukan sebagai draf
- [ ] Jalankan `/capture-release-evidences-cc` (keterampilan Claude Code )
  - Menangkap WebP screenshots/recordings fitur baru
  - Terlampir pada catatan rilis/postingan blog
- [ ] Perbarui Diskusi GitHub / Discord dengan pengumuman rilis
- [ ] Buka tonggak sejarah untuk versi berikutnya
- [ ] Jika penting: sematkan diskusi atau posting di `news.json` untuk spanduk dalam aplikasi

### Gerbang peluncuran publik radar

Pengumuman Radar sengaja dilakukan dengan `active: false`. Aktivasi adalah perubahan terpisah setelah setiap item di bawah ini dibuktikan:

- [ ] Semua Radar PRs yang ditumpuk digabungkan dan ujung pelepas CI berwarna hijau
- [ ] Terapkan dan konfirmasikan bahwa layar Radar terlihat secara default dan sinkronisasi umpan tetap diam hingga ikut serta
- [ ] Asap `GET /planos`, `/termos`, `/privacidade`, dan `/reembolso` pada host Radar yang bernama
- [ ] Catat operator identity/contact/address dan tinjauan hukum yang disetujui pemilik di layanan swasta
- [ ] Latihan Stripe Checkout dan webhook yang ditandatangani hanya dalam mode uji coba
- [ ] Lakukan satu pengiriman email transaksional terenkripsi dengan sender/domain yang disetujui
- [ ] Buktikan pemulihan cadangan dan satu penelitian yang diawasi dan dibatasi anggaran
- [ ] Menyetujui kebijakan peninjauan BRL/PIX sebelum menerima bukti sumbangan
- [ ] Aktifkan Checkout publik hanya setelah gerbang sebelumnya, lalu aktifkan `news.json` ID baru
- [ ] Pastikan spanduk Beranda menggunakan salinan yang dilokalkan dan ID baru muncul kembali setelah ID lama ditutup

## Uji asap Embedded Services (v3.8.4+)

Sebelum merilis versi apa pun yang mencakup perubahan pada embedded services, verifikasi:

### Boot dengan DB baru (mendeteksi benturan migrasi — ditambahkan setelah hotfix v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — tunggu 10 detik hingga boot selesai
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` mengembalikan `"9router"` (BUKAN 404, BUKAN 500). Mengonfirmasi bahwa migrasi `071_services.sql` diterapkan + baris awal dimasukkan.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` mengembalikan 3 baris.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` mengembalikan 2 baris (memvalidasi bahwa `070_webhooks_kind_metadata.sql` diterapkan).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` berhasil — mencegah benturan pada masa mendatang.

### 9Router

- [ ] `POST /api/services/9router/install` mengembalikan 200 dengan `installedVersion` dalam waktu kurang dari 2 menit
- [ ] `POST /api/services/9router/start` mengembalikan 200 dan `state: "running"` dalam waktu kurang dari 30 detik
- [ ] `GET /api/services/9router/status` melaporkan `health: "healthy"`
- [ ] `POST /v1/chat/completions` dengan `"model": "9router/auto/..."` mengembalikan 200 (perutean menyeluruh melalui 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` merender UI native 9Router di dalam proksi (tanpa iframe langsung ke `127.0.0.1:port`)
- [ ] `POST /api/services/9router/rotate-key` mengembalikan `{ keyRotated: true }` dan layanan dimulai ulang dengan bersih
- [ ] `POST /api/services/9router/stop` mengembalikan 200 dan `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` mengembalikan aliran SSE dengan peristiwa `snapshot` yang berisi baris-baris terbaru
- [ ] Instalasi di lingkungan tanpa `npm` dalam PATH mengembalikan 500 dengan pesan kesalahan yang ramah (bukan stack trace)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` mengembalikan 200 dalam waktu kurang dari 2 menit
- [ ] `POST /api/services/cliproxy/start` mengembalikan 200 dan `state: "running"` dalam waktu kurang dari 30 detik
- [ ] `GET /api/services/cliproxy/status` melaporkan `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` mengembalikan 200 dan `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` mengembalikan aliran SSE

### Regresi keamanan

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` mengembalikan `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` mengembalikan `403 LOCAL_ONLY`
- [ ] Respons kesalahan dari `/api/services/*` tidak memuat `err.stack` atau path file absolut

## v3.8.0 pemeriksaan +

Sebelum mengirimkan rilis v3.8.x apa pun, verifikasi item tambahan berikut:

- [ ] `omniroute --tray` boot di macOS (systray2 diinstal ke `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` melakukan booting di Linux (membutuhkan DISPLAY; kesalahan anggun jika tidak disetel)
- [ ] `omniroute --tray` boot di Windows (PowerShell NotifyIcon, tanpa binari tambahan)
- [ ] `omniroute config tray enable` membuat entri autostart; nonaktifkan menghapusnya
- [ ] `npm install -g omniroute@<this-version>` menjalankan postinstall tanpa keluar yang fatal
- [ ] Jalur pembaruan mempertahankan deps opsional: `omniroute update --apply` dan pembaru otomatis menjalankan `npm install -g … --include=optional` sehingga `optionalDependencies` (better-sqlite3, keytar, dan tumpukan llmlingua SLM : `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) bertahan dalam pembaruan. Tingkat ultra `modelPath` SLM juga memerlukan model tinybert, diunduh otomatis ke `${DATA_DIR}/models/llmlingua` pada penggunaan pertama. Postinstall (`scripts/build/colocateOptionals.mjs`) kemudian menempatkan penutupan opsional SLM ke dalam `dist/node_modules` sehingga pekerja menyelesaikan instance SINGLE `@huggingface/transformers` ^4.3.2 — jejak mandiri hanya menggabungkan trafo, bukan opsional yang diimpor secara dinamis, jadi tanpa ini pekerja akan memuat llmlingua-2 ke trafo root dan tingkat SLM akan gagal terbuka secara diam-diam.
- [ ] `omniroute status` berfungsi tanpa `.env` (jalur token CLI, hanya loopback)
- [ ] `curl http://localhost:20128/api/shutdown` mengembalikan 401 (rute yang selalu dilindungi)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` mengembalikan 401 (penjaga loopback)
- [ ] SQLite runtime memutuskan menjadi `bundled` saat pertama kali dijalankan (bundel biner valid untuk platform)
- [ ] SQLite runtime kembali ke `runtime` ketika `node_modules/better-sqlite3` dihapus
- [ ] Filter MCP pintar memampatkan keluaran `playwright-mcp browser_snapshot` nyata (pengurangan ≥ 50%)
- [ ] Semua 10 file `skills/omniroute*/SKILL.md` dapat diambil secara publik melalui GitHub URL mentah
- [ ] Panduan orientasi menunjukkan langkah tur tingkat "Cara Kerja" pada penyiapan baru
- [ ] Widget cakupan tingkat dasbor beranda menunjukkan jumlah configured/active

---

## 3.9.0 LTS cut (dilatih di 3.8.58)

Setelah v3.8.59, versi berikutnya adalah 3.9.0, dan ujungnya menjadi dua cabang yang berumur panjang: `stable/v3` (baris v3 LTS, npm `latest`) dan `develop` (v4, diubah menjadi 4.0.0, npm `nightly`). Model branch/channel, port maju, dan label ada di [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; rencananya ada di [ROADMAP](../../ROADMAP.md) (Fase 3). Pemotongan dilakukan satu kali; 3.8.58 melatihnya dari ujung ke ujung pada garpu, dan 3.8.59 ditutup dengan [daftar periksa GO/NO-GO](./LTS_GO_NO_GO.md).

### Uji coba (hanya baca, aman kapan saja)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` tidak mengeksekusi apa pun: ia membaca git dan `gh` dan mencetak seluruh urutan — prasyarat (sumber terselesaikan, repositori sumber memiliki riwayat lengkap — klon dangkal tidak dapat mendorong `stable/v3`, pihak penerima menolak paket pada induk pertama yang dicangkokkan, jadi potong dari klon penuh atau `git fetch --unshallow origin` pertama — tag sebelumnya ada, `package.json` adalah versi target, masalah `release-freeze` terbuka, tidak ada masalah `Release branch not green` terbuka pada cabang rilis yang ada — cabang yang tidak ada laporan `?` tidak diketahui, tidak pernah hijau — omni-queue mendaratkan rilis PRs (G11: `config/merge-queue/config.json` valid, `bases` nya mengelola cabang rilis, `mode` `live`, labelnya ada), kumpulan aturan `release/*` masih memblokir penghapusan dan dorongan paksa, dan `stable/v3` dan `develop` belum ada), dua langkah cabang, yang memicu alur kerja tidak aktif dan kondisi `if:` menjadi benar (dan yang tetap terjaga keamanannya oleh variabel repositori atau disematkan ke repositori kanonik), dist-tag yang diharapkan (`latest` → 3.9.0, `next` dan `nightly` kosong) dan rollback. Keluar `0` = `RESULT: READY`, `1` = prasyarat pemblokiran gagal (`✗`), kesalahan penggunaan `2` =. `--advisory <id,...>` menurunkan versi cek menjadi peringatan (`!`) tanpa menyembunyikannya.

Jalankan proses kering pemotongan sebenarnya saat pembekuan rilis 3.9.0 masih terbuka — cabang dibuat setelah tag dan sebelum Fase 12c menghilangkan pembekuan.

### 3.8.58 latihan (hanya garpu)

```bash
# 1. Dry-run on the current tip with rehearsal parameters
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. Execute against a FORK remote (origin, or any remote whose URL is the canonical
#    repository, is refused; every step asks for confirmation on the terminal)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. Exercise the dormant workflows in the fork (workflow_dispatch where the dry-run
#    reports a canonical-repository pin), then roll back
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

Komitmen pengembangan dikembangkan dibuat dengan pipa git (tidak ada pohon kerja yang disentuh) dan menggabungkan lima file yang sama dengan komit siklus terbuka: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` dan `docs/openapi.yaml`. Bagian `[4.0.0]` CHANGELOG dan mirror i18nnya dibuka pada `develop` setelahnya, sebelum PR pertama. Skrip tidak pernah mengubah npm dist-tags — latih yang ada di paket awal.

### artefak pratinjau PR (buat sekali, promosikan byte yang sama)

`.github/workflows/preview-artifact.yml` membuat satu tarball produksi dari kepala PR dan memvalidasi build yang tepat tersebut (#8084 slice (a)). Hanya PRs repositori yang sama; tidak ada yang dipublikasikan.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Proses ini melakukan `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, mengemas tarball, menjalankan `npm run check:pack-boot` (rahasia palsu, direktori data sementara), mengemas ulang dan gagal kecuali intisarinya identik, lalu mencatat `artifact-identity.json` (head SHA, base SHA, lockfile hash, platform, arch, node ABI, bundler, build policy — `scripts/release/artifact-identity.mjs`) dan membuktikan tarball dalam pekerjaan terpisah. Mempromosikan pratinjau berarti memasang tarball itu: jangan pernah membangun kembali dari sumber.

### Pemotongan (3.9.0, setelah GO)

1. GO direkam dalam [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` mencetak `RESULT: READY`.
3. Buat cabang di `origin` dengan tangan dengan perintah yang dicetak secara kering — skrip menolak untuk mendorong ke `origin`. Untuk menggunakan kembali komit pengembangan yang telah ditinjau, jalankan latihan `--execute` pada tip 3.9.0 pada fork Anda terlebih dahulu; itu mencetak keduanya SHAs, dan komit yang sama dapat didorong:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Lindungi `stable/v3` dan `develop` (aturan antrian penggabungan + ) sebelum PR pertama mendarat.
5. Alur kerja yang tidak aktif diaktifkan berdasarkan keberadaan cabang: `forward-port.yml` (push to `stable/v3`), `validate-stable-pr.yml` (PRs to `stable/v3`) dan `nightly-v4-build.yml` (builds `develop`). Sebelum ditayangkan, setel rahasia repositori `secrets.FORWARD_PORT_TOKEN` (sehingga CI berjalan pada port maju PRs); penerbitan malam tetap tidak aktif hingga pemilik menyetel variabel repositori `vars.NIGHTLY_PUBLISH` ke `true` dan npm Trusted Publishing menerima `nightly-v4-build.yml`. Resolusi saluran adalah `scripts/release/dist-tag.mjs`, penyelesai yang sama yang digunakan `npm-publish.yml`.
6. Verifikasi saluran: `npm view omniroute dist-tags --json` menampilkan `latest` = 3.9.0 dan tidak ada `next` / `nightly` hingga v4 diterbitkan.
7. Kembalikan, jika diperlukan: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` dan `npm dist-tag add omniroute@3.8.59 latest`.

---

## Rollback

Jika rilis memiliki masalah kritis:

1. `gh release edit vX.Y.Z --prerelease` (menandainya sebagai bukan yang terbaru)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (hanya jika belum digunakan oleh pengguna)
3. Atau: lakukan hotfix pada `release/vX.Y.0` → rilis patch `vX.Y.(Z+1)`
4. Segera komunikasikan melalui GitHub Discussions dan Discord

## Aturan Ketat

- Jangan pernah melakukan commit langsung ke `main`
- Jangan pernah menggunakan `git push --force` ke cabang `main` atau `release/*`
- Jangan pernah melewati hook Husky (`--no-verify`)
- Jangan pernah melakukan commit terhadap rahasia, kredensial, atau file `.env`
- Cakupan harus tetap ≥60/60/60/60 (pernyataan/baris/fungsi/cabang)
- Selalu sertakan atau perbarui pengujian ketika mengubah kode produksi di `src/`, `open-sse/`, `electron/`, atau `bin/`

## Pemeriksaan Sinkronisasi Otomatis

Jalankan pemeriksaan sinkronisasi dokumentasi secara lokal sebelum membuka PR:

```bash
npm run check:docs-sync
```

CI juga menjalankan pemeriksaan ini di `.github/workflows/ci.yml` (pekerjaan lint).
