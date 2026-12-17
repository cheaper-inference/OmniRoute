# Release Checklist (Bahasa Melayu)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Aliran keluaran tersusun yang memanfaatkan kemahiran Claude Code untuk automasi.
>
> **Pastikan queue/branch hijau antara keluaran:** lihat [RELEASE_GREEN.md](./RELEASE_GREEN.md)
> (keluarga `/green-prs` + `npm run check:release-green` + `/babysit` + nightly). Menjalankannya secara berkala — dan khususnya **sebelum senarai semak ini** — memastikan PR keluaran bermula dalam keadaan hijau.

## Ringkasan

```bash
# 1. Naikkan versi + jana CHANGELOG (kemahiran)
/version-bump-cc patch    # atau minor/major

# 2. Jalankan gerbang kualiti secara setempat
npm run check              # lint + ujian
npm run test:coverage      # gerbang liputan penuh (60/60/60/60)

# 3. Bina & uji ringkas
npm run build
npm run test:e2e           # pilihan tetapi disyorkan

# 4. Jana keluaran (kemahiran)
/generate-release-cc

# 5. Laksanakan penggunaan (kemahiran)
/deploy-vps-both-cc        # atau akamai-cc / local-cc

# 6. Tangkap bukti keluaran (kemahiran)
/capture-release-evidences-cc
```

## Penerbitan Dipercayai npm (lalai sejak v3.8.51) — dipentaskan atas permintaan, terus sebagai sandaran

`npm-publish.yml` menerbitkan melalui **Penerbitan Dipercayai npm (OIDC)** secara lalai:
tugas `stage-npm` (dihoskan GitHub) menukar id-token GitHub dengan kelayakan npm
jangka pendek untuk pelaksanaan tersebut — tiada token npm jangka panjang dalam rahsia
repositori, tiada gesaan 2FA, dan provenance dilampirkan.
Inilah pintasan sekatan npm sekarang apabila token yang melangkau 2FA sedang dihentikan;
ia memulihkan aliran automatik sepenuhnya yang digunakan projek sehingga v3.8.48 sambil
mengekalkan jaminan WS1.3 (token yang bocor tidak boleh menerbitkan bersendirian — tiada token).

**Persediaan sekali sahaja (pemilik):** npmjs.com → pakej `omniroute` → Settings → _Trusted
Publisher_ → GitHub: pemilik `diegosouzapw`, repositori `OmniRoute`, aliran kerja
`npm-publish.yml` (environment: none). Sehingga persediaan itu wujud, langkah automatik gagal dengan `ENEEDAUTH`:
hantar semula dengan `publish_mode=staged` (di bawah) atau `direct`.

Hantar `npm-publish.yml` pada ref calon dengan `dry_run=true` untuk mengesahkan tarball dan matriks pemasangannya tanpa menerbitkan. Ringkasan pelaksanaan merekodkan SHA-256.

### Penerbitan berperingkat (atas permintaan — `publish_mode=staged`)

Aliran kerja npm-publish tidak lagi menerbitkan secara terus: ia memulakan tarball
yang dibungkus (`check:pack-boot`) dan kemudian menjalankan `npm stage publish` — bait
tepatnya diletakkan pada registri, **bukan boleh dipasang** sehingga pemilik meluluskannya.
Pintu 2FA manusia dialihkan ke SELEPAS pembuktian, bukan sebelumnya.

**Aliran pemilik selepas aliran kerja berjaya:**

1. `npm stage list omniroute` — cari id peringkat (ia juga dicetak dalam ringkasan aliran kerja).
2. Sahkan bait yang dipentaskan (disyorkan): `npm stage download <id>`, kemudian pasang
   tarball yang dimuat turun ke awalan sementara dan mulakannya (`npm run check:pack-boot` mengautomasikan
   keputusan pack→install→boot yang sama dalam CI).
3. `npm stage approve <id>` — gesaan 2FA ITULAH penerbitannya. `npm stage reject <id>` membuangnya.
4. Selepas penerbitan: pengesah selepas penerbitan (WS1.4 dalam pelan v3.8.49) memasang
   versi yang diterbitkan daripada registri awam dalam bekas bersih dan memulakannya.

**Sandaran kecemasan:** `workflow_dispatch` dengan `publish_mode=direct` memulihkan
`npm publish` serta-merta legasi (gunakan hanya jika pementasan itu sendiri bermasalah; catat sebabnya).

**Pengukuhan sekali sahaja (pemilik, npmjs.com):** konfigurasikan Trusted Publisher untuk
`omniroute` dalam mod stage-only supaya token jangka panjang yang bocor tidak boleh menjalankan `npm publish`
secara terus dari mana-mana — CI hanya boleh mementaskan; hanya 2FA pemilik yang membuat penerbitan.

**Panduan artifak rosak (tidak berubah):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"`
sebagai tindak balas lalai (beberapa minit, boleh diterbalikkan); `npm unpublish` hanya dalam tempoh
72 jam/tanpa kebergantungan dan jangan sekali-kali sebagai langkah pertama. Docker: jangan
tulis semula tag versi — rollback ialah menunjuk semula `latest` kepada digest terakhir yang baik.

**Docker Hub `latest` (diperlukan pada setiap penerbitan SemVer stabil):** aliran kerja
`docker-publish` mesti menag **kedua-dua** `X.Y.Z` dan, apabila
`should-promote-latest.sh` bersetuju bahawa ini ialah SemVer stabil tertinggi, `:latest`
dengan **digest yang sama**. Selepas tugas selesai: digest Hub `latest` sama dengan digest
SemVer baharu dan `last_updated` berubah. Jangan biarkan `:latest` pada binaan lama
sedangkan nota keluaran membincangkan pembetulan yang hanya wujud pada git.
Quickstart Compose menggunakan `:latest`; GitOps hendaklah terus mematok `X.Y.Z`.
Lihat [saluran keluaran Docker](../guides/DOCKER_GUIDE.md#release-channels) dan #10317.

**Repositori organisasi Docker Hub (`cheaperinference/omniroute`):** Docker Hub tidak boleh
memindahkan repositori antara ruang nama, jadi `diegosouzapw/omniroute` mengekalkan sejarah
tarikannya dan setiap keluaran, manakala tugas `mirror-org-dockerhub` dalam `docker-publish` menyalin setiap
versi yang dikeluarkan (dan `:latest` apabila dipromosikan) daripada
`ghcr.io/cheaper-inference/omniroute` ke repositori organisasi. Ia memerlukan rahsia
`DOCKERHUB_ORG_USERNAME` /
`DOCKERHUB_ORG_TOKEN`; tanpa rahsia tersebut, tugas kekal berjaya dengan amaran "Docker Hub org
mirror skipped" dan registri lain diterbitkan seperti biasa. Untuk menerbitkan versi yang dikeluarkan di sana
kemudian, jalankan **Actions → Mirror Docker image to the Docker Hub org → Run
workflow** dengan `version=X.Y.Z` (dan `promote_latest` untuk versi stabil tertinggi): ia
menyalin imej sedia ada, tanpa binaan semula. Gambaran keseluruhan Docker Hub repositori itu ditetapkan secara manual:
API yang mengeditnya menolak Organization Access Tokens.

Aliran kerja yang sama turut menyalin setiap keluaran ke pakej GHCR legasi
`ghcr.io/diegosouzapw/omniroute` sehingga 2027-06-30, supaya pemasangan yang masih dipatok
kepadanya terus dikemas kini; indeksnya mengandungi perihalan "moved to
`ghcr.io/cheaper-inference/omniroute`". Ia memerlukan rahsia
`GHCR_LEGACY_TOKEN` (token akses peribadi klasik milik `diegosouzapw` dengan
`write:packages`); tanpa rahsia itu, tugas tersebut dilangkau dengan amaran "Legacy GHCR mirror skipped".

## Laluan Pantas Hotfix (label `hotfix`)

PR berlabel `hotfix` melangkau matriks CI yang berat (E2E 9 serpihan, peningkatan ambang liputan,
quality-gate, quality-extended) dan mengekalkan gerbang pantas dengan isyarat tinggi: binaan,
serpihan unit, integrasi, vitest, lint/semakan jenis, docs-sync, `check:pack-artifact`
dan ujian asap permulaan tarball (`check:pack-boot`). Sasaran: hijau dalam ≤15 minit berbanding ~33 minit.

**Dasar kemasukan — keempat-empatnya diperlukan (dimodelkan berdasarkan laluan kecemasan Chromium/VS Code/Node):**

1. **Keterukan**: pengeluaran rosak — artifak yang diterbitkan ranap semasa permulaan /
   pembaikan keselamatan / setiap pengguna keluaran terjejas. "Penting" bukan bermaksud "rosak".
2. **Kuasa**: hanya pemilik repositori menggunakan label `hotfix`. Label tersebut IALAH
   kelulusan — jangan sekali-kali gunakannya sendiri pada PR kempen.
3. **Bukti**: badan PR memautkan pelaksanaan berat terdahulu yang hijau sepenuhnya (suit yang
   akan disahkan semula oleh tugas yang dilangkau) serta ujian pembaikan itu sendiri yang pada mulanya gagal, kemudian lulus.
4. **Skop**: cherry-pick sahaja — pembaikan minimum, tanpa pemfaktoran semula, tanpa perubahan sampingan.

Permukaan liputan/peningkatan ambang yang dilangkau disahkan semula oleh pelaksanaan penuh seterusnya pada
cabang keluaran (hijau keluaran berterusan) — laluan ini melangkau PENUNGGUAN, bukan pengesahan.
Perbezaan ujian sahaja (semua fail di bawah `tests/`, tiada di bawah `tests/e2e/`) melangkau matriks E2E
secara automatik, tanpa sebarang label.

## Senarai Semak Terperinci

### Pra-keluaran

- [ ] Semua PR yang disasarkan untuk keluaran ini telah digabungkan ke `release/vX.Y.0`
- [ ] Semua item Linear/isu terbuka untuk versi ini telah ditutup atau ditunda ke pencapaian seterusnya
- [ ] CI berjaya pada cawangan `release/vX.Y.0`
- [ ] Tiada penanda `TODO(release)` dalam kod: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Imej asas Docker dikemas kini (kini `node:24.15.0-trixie-slim`)

### Versi & Log Perubahan

- [ ] Jalankan `/version-bump-cc <patch|minor|major>` (kemahiran Claude Code)
  - Mengemas kini `package.json`, `electron/package.json`
  - Menjana semula `CHANGELOG.md` daripada komit git sejak tag terakhir
  - Mengemas kini lencana README.md
- [ ] Semak `CHANGELOG.md` secara manual dan kemaskan mesej komit jika perlu
- [ ] Pastikan bahagian semver terkini dalam `CHANGELOG.md` sama dengan versi `package.json`
- [ ] Kekalkan `## [Unreleased]` sebagai bahagian log perubahan pertama untuk kerja yang akan datang
- [ ] Kemas kini `docs/openapi.yaml` → `info.version` mesti sama dengan versi `package.json`

### Kualiti Kod

- [ ] `npm run lint` — 0 ralat (amaran telah sedia ada)
- [ ] `npm run typecheck:core` — bersih
- [ ] `npm run typecheck:noimplicit:core` — bersih (ketat)
- [ ] `npm run check:cycles:ratchet` — dalam had atas `metrics.cycles` yang dibekukan ( `check:cycles` tanpa tambahan keluar dengan 1 untuk sebarang kitaran, #15281)
- [ ] `npm run check:any-budget:t11` — dalam had
- [ ] `npm run check:route-validation:t06` — bersih
- [ ] `npm run check:node-runtime` — tahap minimum runtime yang disokong dipenuhi (`>=22.22.2 <23`, `>=24.0.0 <27`, mengikut `SUPPORTED_NODE_RANGE` dalam `src/shared/utils/nodeRuntimeSupport.ts`; selaras dengan `package.json` `engines`)

### Pengujian

- [ ] `npm run test:unit` — lulus
- [ ] `npm run test:vitest` — lulus (pelayan MCP, autoCombo, cache)
- [ ] `npm run test:coverage` — gerbang 60/60/60/60 dipenuhi (penyataan/baris/fungsi/cabang)
- [ ] `npm run test:integration` — lulus (jika perubahan menyentuh DB / pengendali)
- [ ] `npm run test:combo:matrix` — lulus (matriks strategi combo: membuktikan keputusan pemilihan kesemua 22 strategi penghalaan awam secara deterministik; jalankan apabila menyentuh penghalaan combo, penyelesaian strategi atau logik fallback)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` — **pilihan/manual** (ujian asap upstream sebenar berpagar; mendapatkan snapshot DB baca sahaja daripada VPS `root@192.168.0.15`; mengakses penyedia sebenar, menggunakan kredit; tidak pernah dijalankan dalam CI; dilangkau dengan bersih tanpa get)
- [ ] `npm run test:combo:live:vps` — **pilihan/manual** (ujian asap langsung VPS Fasa-3: 7 senario HTTP terhadap pelayan `.15` langsung melalui Node ESM biasa; memerlukan `ssh root@192.168.0.15`; hanya mencipta/memadam combo `__live_test__*`; mengakses penyedia sebenar; tidak pernah dijalankan dalam CI)
- [ ] `npm run test:e2e` — lulus (perubahan UI)
- [ ] `npm run test:protocols:e2e` — lulus (perubahan MCP/A2A)
- [ ] `npm run test:ecosystem` — lulus

### Hook (Disahkan Husky)

Hook Husky berada dalam `.husky/` dan dijalankan secara automatik pada operasi git.

- **pre-commit:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pre-push:** gerbang pantas deterministik — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (diaktifkan pada 2026-06-13). Sengaja tidak menyertakan `test:unit` (perlahan; diliputi oleh tugas CI `test-unit`).
  - Jalankan `npm run test:unit` secara manual sebelum menolak cawangan keluaran.

Jika hook gagal: betulkan isu asas, jangan pintas dengan `--no-verify`.

### Conventional Commits

Semua komit yang terikat dengan keluaran mesti mematuhi format `type(scope): subject`.

**Jenis yang sah:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Skop yang sah:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

Perubahan pecah keserasian: tambahkan footer `BREAKING CHANGE:` atau `!` selepas skop (contohnya `feat(api)!: drop /v0`).

### Dokumentasi

- [ ] `npm run check:docs-sync` lulus (dijalankan secara automatik oleh pre-commit)
- [ ] `npm run check:docs-all` lulus. `check:deprecated-versions` nasihatannya menandakan versi yang secara jelas dikaitkan dengan OmniRoute (3.6.x dan lebih awal) serta mengabaikan tarikh.
- [ ] `npm run check:env-doc-sync` keluar dengan 0 — kontrak persekitaran code ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` adalah utuh
- [ ] `npm run check:doc-links` keluar dengan 0 — tiada rujukan markdown dalaman yang rosak selepas penstrukturan semula
- [ ] `docs/architecture/ARCHITECTURE.md` disemak untuk hanyutan storan/runtime
- [ ] `docs/guides/TROUBLESHOOTING.md` disemak untuk hanyutan pemboleh ubah persekitaran dan operasi
- [ ] Jika `.env.example` berubah: `docs/reference/ENVIRONMENT.md` dikemas kini
- [ ] Jika ciri baharu mempunyai UI: `docs/guides/USER_GUIDE.md` menyebutnya
- [ ] Jika ciri baharu mempunyai API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` dikemas kini
- [ ] Jika ciri baharu ialah modul: `docs/<MODULE>.md` khusus tersedia
- [ ] Jika perubahan memecahkan keserasian: `docs/guides/TROUBLESHOOTING.md` mempunyai nota migrasi

### i18n

- [ ] `npm run i18n:check` keluar dengan 0 — keadaan terjemahan (`.i18n-state.json`) selaras dengan dokumen sumber (tiada sumber yang hanyut dalam mod ketat; nasihat mod amaran boleh diterima untuk kemas kini dokumen pada saat akhir, tetapi hendaklah 0 sebelum penandaan)
- [ ] `npm run i18n:check-ui-coverage` keluar dengan 0 — setiap lokal UI mencapai atau melebihi had minimum liputan 80%
- [ ] `npm run i18n:sync-ui:dry` melaporkan 0 kunci yang hilang merentas kesemua 66 lokal sasaran (setiap lokal kecuali sumber `en`)
- [ ] Jika dokumen sumber bahasa Inggeris berubah, jalankan `npm run i18n:run` (memerlukan `OMNIROUTE_TRANSLATION_API_KEY` dalam `.env`) sebelum penandaan
- [ ] Sumbangan terjemahan boleh ditangguhkan ke keluaran seterusnya jika kecil (jejak dalam CHANGELOG)

### Migrasi Pangkalan Data

- [ ] Jika `src/lib/db/migrations/` mempunyai fail baharu:
  - [ ] Setiap migrasi adalah idempoten (`CREATE TABLE IF NOT EXISTS`, dsb.)
  - [ ] Migrasi dibungkus dalam transaksi
  - [ ] Dinomborkan dengan betul (tiada jurang dalam urutan)
- [ ] Uji pada pemasangan baharu: padam `~/.omniroute/omniroute.db` dan jalankan `npm run dev`
- [ ] Uji pada pemasangan sedia ada: sandarkan DB, jalankan migrasi, sahkan skema
- [ ] Fail WAL (`-wal`, `-shm`) dikendalikan dengan betul jika migrasi menulis semula jadual

### Katalog Penyedia (disahkan Zod)

- [ ] Skema Zod `src/shared/constants/providers.ts` sah semasa pemuatan
  - [ ] Semua penyedia mempunyai medan yang diperlukan (`id`, `label`, `kind`, dsb.)
  - [ ] `freeNote` disediakan untuk penyedia percuma baharu
  - [ ] Penyedia OAuth mempunyai `oauthConfig` yang didaftarkan dalam `src/lib/oauth/constants/oauth.ts`
- [ ] Jika penyedia baharu ditambah: pelaksana yang sepadan dalam `open-sse/executors/`
- [ ] Jika format bukan OpenAI: penterjemah dalam `open-sse/translator/`
- [ ] Model didaftarkan dalam `open-sse/config/providerRegistry.ts`
- [ ] Ujian unit dalam `tests/unit/` merangkumi pengelasan dan penghalaan penyedia

### Desktop (Electron)

Jika `electron/` diubah:

- [ ] `npm run electron:smoke:packaged` berjaya
- [ ] Binaan diuji untuk sekurang-kurangnya satu daripada `:win`, `:mac`, `:linux`
- [ ] Sijil penandatanganan kod belum tamat tempoh (jika menandatangani)
- [ ] Versi `electron/package.json` sepadan dengan `package.json` akar
- [ ] Penuding saluran kemas kini automatik dikemas kini jika membuat keluaran ke `stable`

### Susun Atur Binaan

Repositori menggunakan tiga direktori output yang berbeza — jangan sekali-kali mencampurkannya:

| Direktori | Tujuan                                                                | Dijejak?              |
| --------- | --------------------------------------------------------------------- | --------------------- |
| `src/`    | Sumber aplikasi (TypeScript / TSX)                                    | Ya                    |
| `.build/` | Perantara binaan — output `next build` (`distDir`)                    | Tidak (diabaikan git) |
| `dist/`   | Himpunan npm yang boleh dihantar — dipasang oleh `assembleStandalone` | Tidak (diabaikan git) |

> **Nota pengendali:** direktori imej VPS jauh kekal `/usr/lib/node_modules/omniroute/app/`.
> Hanya output binaan **dalam repositori** yang dipindahkan (`app/` → `dist/`). Kemahiran deploy
> melakukan rsync kandungan `dist/` ke dalam direktori `app/` jauh — tiada perubahan laluan VPS diperlukan.

**Aliran binaan tunggal:**

```
npm run build:release
  └─ rm -rf .build dist          (bersihkan)
  └─ next build → .build/next/   (perantara)
  └─ assembleStandalone          (menyalin standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (sentinel HEAD)
```

JANGAN jalankan `npm run build` diikuti `npm run build:cli` secara berasingan untuk deploy — gunakan `npm run build:release` yang melakukan binaan semula bersih + sentinel dalam satu arahan.

### Pengesahan Artifak

- [ ] `npm run build:release` berjaya dan `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` bersih — tiada `app.__qa_backup`, `scripts/scratch`, `package-lock.json`, atau sisa tempatan lain
- [ ] `dist/server.js` wujud selepas binaan
- [ ] Smoke runtime berpakej tempatan pilihan: `npm run dev:candidate -- validate` selepas `npm run dev:candidate -- build` memulakan tarball berpakej pada `DATA_DIR` terpencil dan menyemak `/api/health` + `/v1/models` (lihat [Laluan Emas Sumbangan](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop))

### Pengetagan & Keluaran

- [ ] Jalankan `/generate-release-cc` (kemahiran Claude Code):
  - Mencipta tag `vX.Y.Z`
  - Menolak tag dan cawangan
  - Membuka GitHub Release dengan isi changelog
  - Melampirkan pemasang Electron (jika dibina)
- [ ] Atau secara manual:
  ```bash
  git tag -a vX.Y.Z -m "Release vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z --notes-from-tag
  ```

### Deploy

Kemahiran deploy menggunakan aliran rsync ringan — tiada `npm pack`, tiada `npm i -g`:

- [ ] Gunakan kemahiran deploy yang sepadan dengan sasaran:
  - `/deploy-vps-local-cc` — VPS tempatan (192.168.0.15)
  - `/deploy-vps-akamai-cc` — VPS Akamai (69.164.221.35)
  - `/deploy-vps-both-cc` — kedua-duanya
- [ ] Sebelum deploy, sahkan `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Binaan mesti dijalankan di tempat `node_modules` ialah sebenar (checkout utama atau worktree yang menjalankan `npm ci` — BUKAN worktree bersimbolik)
- [ ] Uji asap tika kejadian yang telah dideploy:
  - Buka `/dashboard/health` → semak rentetan versi sepadan dengan keluaran
  - Jalankan permintaan `/v1/chat/completions` terhadap penyedia yang diketahui
  - Sahkan `/api/monitoring/health` mengembalikan pemutus litar `CLOSED`
  - Sahkan pengangkutan MCP memberikan respons (`/mcp` HTTP, `/mcp-sse` SSE)

### Selepas keluaran

- [ ] Jalankan `/capture-release-evidences-cc` (kemahiran Claude Code)
  - Menangkap tangkap layar/rakaman WebP ciri baharu
  - Melampirkannya pada nota keluaran / catatan blog
- [ ] Kemas kini GitHub Discussions / Discord dengan pengumuman keluaran
- [ ] Buka milestone untuk versi seterusnya
- [ ] Jika kritikal: sematkan perbincangan atau siarkan dalam `news.json` untuk sepanduk dalam aplikasi

### Gerbang pelancaran awam Radar

Pengumuman Radar sengaja dilakukan dengan `active: false`. Pengaktifan ialah perubahan berasingan selepas setiap item di bawah dibuktikan:

- [ ] Semua PR Radar bertindan telah digabungkan dan CI release-tip berwarna hijau
- [ ] Deploy dan sahkan bahawa skrin Radar kelihatan secara lalai dan penyegerakan suapan kekal tidak aktif sehingga ikut serta
- [ ] Uji asap `GET /planos`, `/termos`, `/privacidade`, dan `/reembolso` pada hos Radar yang dinamakan
- [ ] Rekod identiti/hubungan/alamat pengendali dan semakan undang-undang yang diluluskan pemilik dalam perkhidmatan peribadi
- [ ] Uji Stripe Checkout dan webhook yang ditandatangani dalam mod ujian sahaja
- [ ] Uji satu penghantaran e-mel transaksi yang disulitkan dengan penghantar/domain yang diluluskan
- [ ] Buktikan pemulihan sandaran dan satu larian penyelidikan diselia dengan had belanjawan
- [ ] Luluskan dasar semakan BRL/PIX sebelum menerima bukti derma
- [ ] Dayakan Checkout awam hanya selepas gerbang terdahulu dipenuhi, kemudian aktifkan ID `news.json` baharu
- [ ] Sahkan sepanduk Home menggunakan salinan setempat dan ID baharu muncul semula selepas ID lama ditolak

## Ujian asap Perkhidmatan Terbenam (v3.8.4+)

Sebelum menerbitkan sebarang keluaran yang merangkumi perubahan pada perkhidmatan terbenam, sahkan:

### But DB baharu (mengesan pertembungan migrasi — ditambahkan selepas pembaikan segera v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — tunggu 10 s untuk but
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` mengembalikan `"9router"` (BUKAN 404, BUKAN 500). Mengesahkan migrasi `071_services.sql` telah digunakan + baris telah disemai.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` mengembalikan 3 baris.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` mengembalikan 2 baris (mengesahkan `070_webhooks_kind_metadata.sql` telah digunakan).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` lulus — melindungi daripada pertembungan pada masa hadapan.

### 9Router

- [ ] `POST /api/services/9router/install` mengembalikan 200 dengan `installedVersion` dalam masa kurang daripada 2 min
- [ ] `POST /api/services/9router/start` mengembalikan 200 dan `state: "running"` dalam masa kurang daripada 30 s
- [ ] `GET /api/services/9router/status` melaporkan `health: "healthy"`
- [ ] `POST /v1/chat/completions` dengan `"model": "9router/auto/..."` mengembalikan 200 (penghalaan hujung ke hujung melalui 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` memaparkan UI asli 9Router di dalam proksi (tiada iframe `127.0.0.1:port` langsung)
- [ ] `POST /api/services/9router/rotate-key` mengembalikan `{ keyRotated: true }` dan perkhidmatan dimulakan semula dengan lancar
- [ ] `POST /api/services/9router/stop` mengembalikan 200 dan `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` mengembalikan strim SSE dengan peristiwa `snapshot` yang mengandungi baris terkini
- [ ] Pemasangan dalam persekitaran tanpa `npm` dalam PATH mengembalikan 500 dengan mesej ralat yang mesra (tanpa surihan tindanan)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` mengembalikan 200 dalam masa kurang daripada 2 min
- [ ] `POST /api/services/cliproxy/start` mengembalikan 200 dan `state: "running"` dalam masa kurang daripada 30 s
- [ ] `GET /api/services/cliproxy/status` melaporkan `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` mengembalikan 200 dan `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` mengembalikan strim SSE

### Regresi keselamatan

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` mengembalikan `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` mengembalikan `403 LOCAL_ONLY`
- [ ] Respons ralat daripada `/api/services/*` tidak mengandungi `err.stack` atau laluan fail mutlak

## Semakan v3.8.0+

Sebelum menerbitkan sebarang keluaran v3.8.x, sahkan perkara tambahan berikut:

- [ ] `omniroute --tray` berjaya dibut pada macOS (systray2 dipasang ke dalam `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` berjaya dibut pada Linux (memerlukan DISPLAY; ralat terkawal jika tidak ditetapkan)
- [ ] `omniroute --tray` berjaya dibut pada Windows (PowerShell NotifyIcon, tiada binari tambahan)
- [ ] `omniroute config tray enable` mencipta entri automula; nyahdayakan akan mengalih keluarnya
- [ ] `npm install -g omniroute@<this-version>` menjalankan postinstall tanpa keluar secara fatal
- [ ] Laluan kemas kini mengekalkan kebergantungan pilihan: `omniroute update --apply` dan pengemas kini automatik
      menjalankan `npm install -g … --include=optional` supaya `optionalDependencies` (better-sqlite3,
      keytar, tls-client, dan tindanan SLM llmlingua: `@atjsh/llmlingua-2@2.0.5`,
      `js-tiktoken`) kekal selepas kemas kini. Tahap SLM ultra `modelPath` juga memerlukan model
      tinybert, yang dimuat turun secara automatik ke `${DATA_DIR}/models/llmlingua` pada penggunaan pertama. Postinstall
      (`scripts/build/colocateOptionals.mjs`) kemudian menempatkan bersama penutupan pilihan SLM ke dalam
      `dist/node_modules` supaya worker menyelesaikan SATU tika `@huggingface/transformers` ^4.2.0
      — surihan kendiri hanya membungkus transformers, bukan pilihan yang diimport secara dinamik,
      jadi tanpanya worker akan memuatkan llmlingua-2 menggunakan transformers pada akar
      dan tahap SLM akan gagal secara senyap dalam keadaan terbuka.
- [ ] `omniroute status` berfungsi tanpa `.env` (laluan token CLI, gelung balik sahaja)
- [ ] `curl http://localhost:20128/api/shutdown` mengembalikan 401 (laluan yang sentiasa dilindungi)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` mengembalikan 401 (pengawal gelung balik)
- [ ] Masa jalan SQLite diselesaikan kepada `bundled` pada pelaksanaan pertama (binari terbundel sah untuk platform)
- [ ] Masa jalan SQLite beralih kepada `runtime` apabila `node_modules/better-sqlite3` dipadamkan
- [ ] Penapis MCP pintar memampatkan output sebenar `playwright-mcp browser_snapshot` (pengurangan ≥50%)
- [ ] Kesemua 10 fail `skills/omniroute*/SKILL.md` boleh diambil secara awam melalui URL mentah GitHub
- [ ] Bestari penyediaan awal menunjukkan langkah jelajah tahap "Cara Ia Berfungsi" pada persediaan baharu
- [ ] Widget liputan tahap papan pemuka utama menunjukkan bilangan yang dikonfigurasikan/aktif

---

## Potongan LTS 3.9.0 (dilatih semula dalam 3.8.58)

Selepas v3.8.59, versi seterusnya ialah 3.9.0, dan hujungnya menjadi dua cabang jangka panjang:
`stable/v3` (barisan LTS v3, npm `latest`) dan `develop` (v4, dinaik taraf kepada 4.0.0, npm
`nightly`). Model cabang/saluran, forward-port dan label terdapat dalam
[RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md); pelannya terdapat dalam [ROADMAP](../../ROADMAP.md) (Fasa 3). Potongan ini dijalankan sekali;
3.8.58 melatih semula keseluruhan proses pada fork, dan 3.8.59 ditutup dengan
[senarai semak GO/NO-GO](./LTS_GO_NO_GO.md).

### Dry-run (baca sahaja, selamat pada bila-bila masa)

```bash
npm run release:dry-run-lts-cut                       # potongan sebenar: 3.9.0 daripada HEAD, tag sebelumnya v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin commit sumber
```

`scripts/release/dry-run-lts-cut.mjs` tidak melaksanakan apa-apa: ia membaca git dan `gh` serta mencetak
keseluruhan urutan — prasyarat (sumber berjaya diselesaikan, repositori sumber mempunyai sejarah penuh —
klon cetek tidak boleh menolak ke `stable/v3`, pihak penerima menolak pack pada induk graft pertama,
jadi lakukan potongan daripada klon penuh atau jalankan `git fetch --unshallow origin` terlebih dahulu — tag sebelumnya
wujud, `package.json` ialah versi sasaran, isu `release-freeze` terbuka, tiada isu
`Release branch not green` yang terbuka
pada cabang keluaran yang sedia ada — cabang yang tidak wujud melaporkan `?` tidak diketahui, tidak pernah
hijau — omni-queue mendaratkan PR keluaran (G11: `config/merge-queue/config.json` sah, `bases`-nya mengurus cabang keluaran,
`mode` ialah `live`, labelnya wujud), ruleset `release/*` masih menghalang pemadaman dan
force-push, dan `stable/v3` serta `develop` belum wujud), dua langkah cabang,
pencetus dormant-workflow dan syarat `if:` yang menjadi benar (serta yang kekal disekat
oleh pemboleh ubah repositori atau dipin kepada repositori kanonik), dist-tag yang dijangka (`latest` → 3.9.0,
`next` dan `nightly` kosong) serta rollback. Keluar dengan `0` = `RESULT: READY`, `1` = prasyarat penyekat
gagal (`✗`), `2` = ralat penggunaan. `--advisory <id,...>` menurunkan tahap pemeriksaan kepada amaran (`!`)
tanpa menyembunyikannya.

Jalankan dry-run potongan sebenar ketika pembekuan keluaran 3.9.0 masih terbuka — cabang-cabang tersebut
dicipta selepas tag dan sebelum Fasa 12c menarik balik pembekuan.

### Latihan semula 3.8.58 (fork sahaja)

```bash
# 1. Dry-run pada hujung semasa dengan parameter latihan semula
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. Laksanakan terhadap remote FORK (origin, atau mana-mana remote yang URL-nya ialah
#    repositori kanonik, ditolak; setiap langkah meminta pengesahan dalam terminal)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. Uji workflow dorman dalam fork (workflow_dispatch apabila dry-run
#    melaporkan pin repositori kanonik), kemudian lakukan rollback
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

Commit naik taraf develop dibina dengan plumbing git (tiada working tree disentuh) dan menaik taraf
lima fail yang sama seperti commit pembukaan kitaran: `package.json`, `open-sse/package.json`,
`electron/package.json`, `package-lock.json` dan `docs/openapi.yaml`. Seksyen CHANGELOG
`[4.0.0]` dan cermin i18n-nya dibuka pada `develop` selepas itu, sebelum PR pertamanya.
Skrip ini tidak pernah mengubah dist-tag npm — latih semula perkara tersebut pada pakej scratch.

### Artifak pratonton PR (bina sekali, promosikan bait yang sama)

`.github/workflows/preview-artifact.yml` membina satu tarball pengeluaran daripada kepala PR dan
mengesahkan binaan tepat tersebut (hirisan #8084 (a)). PR repositori yang sama sahaja; tiada apa-apa diterbitkan.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # atau tambahkan label `preview-artifact`
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # pemasangan pratonton
```

Run tersebut menjalankan `npm ci`, `npm run build:release`, `npm run check:pack-artifact`, membungkus
tarball, menjalankan `npm run check:pack-boot` (rahsia palsu, direktori data sementara), membungkus semula dan
gagal melainkan digest adalah sama, kemudian merekodkan `artifact-identity.json` (SHA kepala, SHA asas,
hash lockfile, platform, seni bina, ABI node, bundler, dasar binaan —
`scripts/release/artifact-identity.mjs`) serta mengesahkan tarball dalam job berasingan. Mempromosikan pratonton bermaksud
memasang tarball tersebut: jangan sekali-kali bina semula daripada sumber.

### Potongan (3.9.0, selepas GO)

1. GO direkodkan dalam [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` mencetak `RESULT: READY`.
3. Cipta cabang pada `origin` secara manual menggunakan arahan yang dicetak oleh dry-run —
   skrip enggan menolak ke `origin`. Untuk menggunakan semula commit develop yang telah disemak, jalankan
   latihan semula `--execute` pada hujung 3.9.0 terhadap fork anda terlebih dahulu; ia mencetak kedua-dua SHA, dan
   commit yang sama boleh ditolak:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Lindungi `stable/v3` dan `develop` (set peraturan + baris gilir gabungan) sebelum PR pertama dibuat.
5. Aliran kerja yang tidak aktif diaktifkan berdasarkan kewujudan cawangan: `forward-port.yml` (push ke
   `stable/v3`), `validate-stable-pr.yml` (PR ke `stable/v3`) dan `nightly-v4-build.yml`
   (binaan `develop`). Sebelum pelancaran, tetapkan rahsia repositori `secrets.FORWARD_PORT_TOKEN` (supaya CI berjalan pada
   PR forward-port); penerbitan nightly kekal tidak aktif sehingga pemilik menetapkan
   pemboleh ubah repositori `vars.NIGHTLY_PUBLISH` kepada `true` dan npm Trusted Publishing menerima
   `nightly-v4-build.yml`. Penyelesaian saluran ialah `scripts/release/dist-tag.mjs`, penyelesai yang sama yang digunakan oleh
   `npm-publish.yml`.
6. Sahkan saluran: `npm view omniroute dist-tags --json` menunjukkan `latest` = 3.9.0 dan tiada
   `next` / `nightly` sehingga v4 diterbitkan.
7. Buat undur kembali jika perlu: `git push origin --delete refs/heads/stable/v3 refs/heads/develop`
   dan `npm dist-tag add omniroute@3.8.59 latest`.

---

## Pengembalian Semula

Jika keluaran mempunyai isu kritikal:

1. `gh release edit vX.Y.Z --prerelease` (menandakan keluaran sebagai bukan yang terkini)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (hanya jika belum digunakan oleh pengguna)
3. Atau: lakukan pembaikan segera pada `release/vX.Y.0` → keluaran tampalan `vX.Y.(Z+1)`
4. Maklumkan dengan segera dalam GitHub Discussions dan Discord

## Peraturan Tegas

- Jangan sekali-kali membuat commit terus ke `main`
- Jangan sekali-kali menggunakan `git push --force` ke `main` atau cabang `release/*`
- Jangan sekali-kali melangkau hook Husky (`--no-verify`)
- Jangan sekali-kali membuat commit yang mengandungi rahsia, kelayakan, atau fail `.env`
- Liputan mesti kekal ≥60/60/60/60 (pernyataan/baris/fungsi/cabang)
- Sentiasa sertakan atau kemas kini ujian apabila mengubah kod produksi dalam `src/`, `open-sse/`, `electron/`, atau `bin/`

## Semakan Penyegerakan Automatik

Jalankan pengawal penyegerakan dokumentasi secara setempat sebelum membuka PR:

```bash
npm run check:docs-sync
```

CI turut menjalankan semakan ini dalam `.github/workflows/ci.yml` (tugas lint).
