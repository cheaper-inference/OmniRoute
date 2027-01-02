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

## npm Trusted Publishing (lalai sejak v3.8.51) — dipentaskan atas permintaan, terus sebagai sandaran

`npm-publish.yml` menerbitkan melalui** npm Penerbitan Dipercayai (OIDC)** secara lalai: kerja `stage-npm` (dihoskan oleh github) menukar token id GitHub untuk bukti kelayakan npm jangka pendek untuk larian tersebut — tiada token npm tahan lama dalam rahsia repositori, tiada gesaan 2FA, asal dilampirkan. Itulah sekatan npm pintasan sekarang bahawa token yang melangkau 2FA sedang dibersarakan; ia memulihkan aliran automatik sepenuhnya yang ada pada projek sehingga v3.8.48 sambil mengekalkan jaminan WS1.3 (token yang bocor tidak boleh menerbitkan sahaja — tiada token).

**Persediaan sekali (pemilik):** npmjs.com → pakej `omniroute` → Tetapan → _Trusted Publisher_ → GitHub: owner `diegosouzapw`, repo `OmniRoute`, workflow `npm-publish.yml` (persekitaran: tiada). Sehingga itu wujud, langkah automatik gagal dengan `ENEEDAUTH`: hantar semula dengan `publish_mode=staged` (di bawah) atau `direct`.

**Diperlukan sebelum setiap teg:** menghantar `npm-publish.yml` dengan `dry_run=true` pada komit terakhir. Ia membina, mengemas, but dan memasang tarball seperti yang dilakukan oleh penerbitan, tanpa penerbitan; ringkasan larian merekodkan SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **hijau** bermakna `publish` dan setiap kaki `validate-npm-install` berjaya dan kerja penerbitan telah dilangkau.
- **merah** bermakna tiada tag: betulkan cawangan pelepas dan latih kepala baharu.
- Latih tubi sekali lagi apabila fail yang dihantar berubah sejak raptai, atau apabila ia telah berusia lebih daripada 24 jam: `npm install` menyelesaikan julat pergantungan pada hari ia dijalankan.
- Teg diteruskan dengan komitmen `main`. Jalankan `git fetch origin main`. Jika `git diff --name-only <rehearsed commit> origin/main` menyenaraikan fail yang dihantar, latih `main` juga (`--ref main`).

### Penerbitan berperingkat (atas permintaan — `publish_mode=staged`)

Aliran kerja npm-publish tidak lagi menerbitkan secara langsung: ia but tarball yang dibungkus (`check:pack-boot`) dan kemudian menjalankan `npm stage publish` — bait tepat diletakkan pada registry,** tidak boleh dipasang** sehingga pemiliknya meluluskan. Gerbang 2FA manusia bergerak ke AFTER bukti, bukan sebelum itu.

**Aliran pemilik selepas aliran kerja menjadi hijau:**

1. `npm stage list omniroute` — cari id peringkat (juga dicetak dalam ringkasan aliran kerja).
2. Sahkan bait berperingkat (disyorkan): `npm stage download <id>`, kemudian pasang tarball yang dimuat turun ke dalam awalan temp dan butkannya (`npm run check:pack-boot` mengautomasikan pek yang sama → install → boot verdict dalam CI).
3. `npm stage approve <id>` — gesaan 2FA IS terbitkan. `npm stage reject <id>` buang.
4. Post-publish net: pengesah pasca-terbit (WS1.4 pelan v3.8.49) memasang versi yang diterbitkan daripada pendaftaran awam dalam bekas yang bersih dan butnya.

**Undur kecemasan:** `workflow_dispatch` dengan `publish_mode=direct` memulihkan `npm publish` segera legasi (gunakan hanya jika pementasan itu sendiri salah laku; rekod sebabnya).

**Pengerasan sekali (pemilik, npmjs.com):** konfigurasikan Penerbit Dipercayai untuk `omniroute` dalam mod peringkat sahaja supaya token tahan lama yang bocor tidak boleh `npm publish` terus dari mana-mana — CI hanya boleh mementaskan; hanya keluaran 2FA pemilik.

**Buku permainan artifak pecah (tidak berubah):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` sebagai refleks lalai (minit, boleh diterbalikkan); `npm unpublish` hanya di dalam tetingkap 72h/no-dependents dan tidak pernah sebagai langkah pertama. Docker: jangan sekali-kali menulis semula teg versi — rollback sedang menunjuk semula `latest` ke good digest terakhir.

**Docker Hub `latest` (diperlukan pada setiap terbitan SemVer yang stabil):** aliran kerja `docker-publish` mesti menandakan** kedua-duanya** `X.Y.Z` dan, apabila `should-promote-latest.sh` bersetuju ini adalah SemVer stabil tertinggi, `:latest` dengan** penghadaman yang sama** . Selepas kerja: Hub `latest` digest sama dengan SemVer digest baharu dan `last_updated` digest. Jangan tinggalkan `:latest` pada binaan yang lebih lama manakala nota keluaran bercakap tentang pembetulan yang hanya wujud pada git. Karang permulaan pantas menggunakan `:latest`; GitOps harus terus menyemat `X.Y.Z`. Lihat [saluran keluaran Docker](../guides/DOCKER_GUIDE.md#release-channels) dan #10317.

**repositori organisasi Docker Hub (`cheaperinference/omniroute`):** Docker Hub tidak boleh mengalihkan repositori antara ruang nama, jadi `diegosouzapw/omniroute` menyimpan sejarah tarikannya dan setiap keluaran, dan tugas `mirror-org-dockerhub` `docker-publish` menyalin setiap versi yang dikeluarkan (dan `:latest` apabila dinaikkan pangkat) dari `ghcr.io/cheaper-inference/omniroute` ke repositori organisasi. Ia memerlukan rahsia `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` ; tanpa mereka kerja itu kekal hijau dengan amaran "Docker Hub org mirror skipped" dan pendaftaran lain diterbitkan secara normal. Untuk menerbitkan versi yang dikeluarkan di sana kemudian, jalankan** Tindakan → Cerminkan imej Docker ke Docker Hub org → Jalankan aliran kerja** dengan `version=X.Y.Z` (dan `promote_latest` untuk versi stabil tertinggi): ia menyalin imej sedia ada, tiada binaan semula. Gambaran keseluruhan Docker Hub repositori itu ditetapkan dengan tangan: API yang mengeditnya menolak Token Akses Organisasi. Tampalkan kandungan `deploy/dockerhub/README.md`, fail yang sama yang dihantar aliran kerja penerbitan ke `diegosouzapw/omniroute`.

Aliran kerja yang sama juga menyalin setiap keluaran ke pakej GHCR lama `ghcr.io/diegosouzapw/omniroute` sehingga 2027-06-30, jadi pemasangan yang masih disematkan padanya terus dikemas kini; indeksnya membawa perihalan "dipindahkan ke `ghcr.io/cheaper-inference/omniroute`". Ia memerlukan rahsia `GHCR_LEGACY_TOKEN` (token akses peribadi klasik `diegosouzapw` dengan `write:packages`); tanpa itu kerja melangkau dengan amaran "Cermin GHCR warisan dilangkau".

### Imej calon untuk keluaran beku

`docker-publish` melangkau menolak ke cawangan keluaran apabila ia berhenti menjadi cawangan lalai. Sebelum mengetag, jalankan secara manual** imej calon Docker** dengan `ref` ditetapkan ke cawangan pelepasan beku atau komit penuh SHA. Aliran kerja membina imej, log masuk ujian asap dan kekunci laluan, dan secara lalai mengekalkan imej sebagai artifak berjalan 3 hari tanpa menerbitkannya.

### imej Pasaran DigitalOcean

Setelah aliran kerja mencapai cawangan lalai, [aliran kerja imej Pasaran DigitalOcean](../../.github/workflows/digitalocean-marketplace.yml) boleh mengikuti kejayaan** Terbitkan ke Docker Hub** jalankan untuk tag yang stabil. Pembolehubah repositori `DO_MARKETPLACE_AUTO` lalai kepada penghantaran manual hanya apabila tidak ditetapkan atau `off`. Gunakan `build` untuk syot kilat dan ujian asap HTTPS atau `submit` untuk turut menghantar syot kilat yang diuji untuk semakan. Larian automatik melangkau versi dengan syot kilat sedia ada.

Hantar secara manual dengan versi keluaran untuk membina semula. Binaan `submit=false` lalai dan ujian asap; `submit=true` pun serahkan. Kedua-dua pencetus memerlukan ringkasan yang sepadan untuk teg keluaran dan `cheaperinference/omniroute:latest`. Lihat [kit imej](../../deploy/digitalocean/README.md) untuk bukti kelayakan dan pengesahan penyenaraian.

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

- [ ] Semua PRs yang disasarkan pada keluaran ini digabungkan kepada `release/vX.Y.0`
- [ ] Semua item Linear/issue terbuka untuk versi ini ditutup atau ditolak ke pencapaian seterusnya
- [ ] CI hijau di cawangan `release/vX.Y.0`
- [ ] Tiada penanda `TODO(release)` dalam kod: `grep -r "TODO(release)" src/ open-sse/`
- [ ] imej asas Docker `runtime-os` terkini (kini `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Versi & Changelog

- [ ] Jalankan `/version-bump-cc <patch|minor|major>` (kemahiran Claude Code )
  - Benjolan `package.json`, `electron/package.json`
  - Menjana semula `CHANGELOG.md` daripada git commit sejak teg terakhir
  - Mengemas kini lencana README.md
- [ ] Semak CHANGELOG.md secara manual dan bersihkan mesej komit jika perlu
- [ ] Pastikan bahagian semver terkini dalam `CHANGELOG.md` sama dengan versi `package.json`
- [ ] Kekalkan `## [Unreleased]` sebagai bahagian log perubahan pertama untuk kerja akan datang
- [ ] Kemas kini `docs/openapi.yaml` → `info.version` mesti sama dengan versi `package.json`

### Kualiti Kod

- [ ] `npm run lint` — 0 ralat (amaran sudah sedia ada)
- [ ] `npm run typecheck:core` — bersih
- [ ] `npm run typecheck:noimplicit:core` — bersih (ketat)
- [ ] `npm run check:cycles:ratchet` — dalam siling `metrics.cycles` beku ( `check:cycles` kosong keluar 1 pada mana-mana kitaran, #15281)
- [ ] `npm run check:any-budget:t11` — mengikut bajet
- [ ] `npm run check:route-validation:t06` — bersih
- [ ] `npm run check:node-runtime` — menyokong lantai masa jalan bertemu (`>=22.22.2 <23`, `>=24.0.0 <27`, setiap `SUPPORTED_NODE_RANGE` dalam `src/shared/utils/nodeRuntimeSupport.ts`; sejajar dengan `package.json` `engines`)

### Menguji

- [ ] `npm run test:unit` — lulus
- [ ] `npm run test:vitest` — pass ( pelayan MCP, autoCombo, cache)
- [ ] `npm run test:coverage` — gate 60/60/60/60 berpuas hati (statements/lines/functions/branches)
- [ ] pas `npm run test:integration` — (jika perubahan sentuh DB / pengendali)
- [ ] `npm run test:combo:matrix` — pass (matriks strategi kombo: membuktikan kesemua 22 keputusan pemilihan strategi penghalaan awam secara deterministik; jalankan apabila menyentuh penghalaan kombo, resolusi strategi atau logik sandaran)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (asap huluan sebenar berpagar; sumber petikan DB baca sahaja daripada VPS `root@192.168.0.15`; memukul penyedia sebenar, kos kredit; tidak pernah berjalan dalam CI; langkau dengan bersih tanpa pintu pagar)
- [ ] `npm run test:combo:live:vps` —**optional/manual** ( asap langsung Phase-3 VPS : 7 senario HTTP terhadap pelayan `.15` langsung melalui Node ESM biasa ; memerlukan `ssh root@192.168.0.15`; creates/deletes sahaja `__live_test__*` combo; memukul penyedia sebenar; tidak pernah berjalan dalam CI)
- [ ] pas `npm run test:e2e` — (UI berubah)
- [ ] pas `npm run test:protocols:e2e` — (MCP/A2A berubah)
- [ ] `npm run test:ecosystem` — lulus

### Cangkuk (Husky disahkan)

Cangkuk Husky hidup dalam `.husky/` dan berjalan secara automatik pada operasi git.

- **pra-komit:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pra-tolak:** gerbang penentu cepat — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (diaktifkan 2026-06-13). Dengan sengaja mengecualikan `test:unit` (lambat; dilindungi oleh kerja CI `test-unit` ).
  - Jalankan `npm run test:unit` secara manual sebelum menolak cawangan pelepas.

Jika cangkuk gagal: betulkan isu asas, jangan memintas dengan `--no-verify`.

### Komitmen Konvensional

Semua komitmen terikat keluaran mesti mengikut format `type(scope): subject`.

**Jenis yang sah:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Skop yang sah:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker` `authz` `ci`, `mcp`, `a2a`, `memory`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `domain` `skills` `translator`

Perubahan pecah: tambah pengaki `BREAKING CHANGE:` atau `!` selepas skop (cth `feat(api)!: drop /v0`).

### Dokumentasi

- [ ] `npm run check:docs-sync` pas (dijalankan secara automatik oleh pra-komit)
- [ ] `npm run check:docs-all` berlalu. `check:deprecated-versions` penasihatnya membenderakan versi secara jelas dikaitkan dengan OmniRoute (3.6.x dan lebih awal) dan mengabaikan tarikh.
- [ ] `npm run check:env-doc-sync` keluar 0 kod — ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env kontrak masih utuh
- [ ] `npm run check:doc-links` keluar 0 — tiada rujukan penurunan harga dalaman yang rosak selepas penstrukturan semula
- [ ] `docs/architecture/ARCHITECTURE.md` menyemak untuk storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` disemak untuk env var dan drift operasi
- [ ] Jika `.env.example` berubah: `docs/reference/ENVIRONMENT.md` dikemas kini
- [ ] Jika ciri baharu mempunyai UI: `docs/guides/USER_GUIDE.md` menyebutnya
- [ ] Jika ciri baharu mempunyai API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` dikemas kini
- [ ] Jika ciri baharu ialah modul: `docs/<MODULE>.md` khusus wujud
- [ ] Jika melanggar perubahan: `docs/guides/TROUBLESHOOTING.md` mempunyai nota penghijrahan

### i18n

- [ ] `npm run i18n:check` keluar dari 0 keadaan terjemahan — (`.i18n-state.json`) selari dengan dokumen sumber (tiada sumber hanyut dalam mod ketat; nasihat mod amaran boleh diterima untuk sentuhan dokumen saat akhir, tetapi hendaklah 0 sebelum mengeteg)
- [ ] `npm run i18n:check-ui-coverage` keluar 0 — setiap tempat UI pada atau di atas tingkat liputan 80%.
- [ ] `npm run i18n:sync-ui:dry` melaporkan 0 kunci yang hilang merentas semua 66 tempat sasaran (setiap tempat kecuali sumber `en` )
- [ ] Jika dokumen Inggeris sumber berubah, jalankan `npm run i18n:run` (memerlukan `OMNIROUTE_TRANSLATION_API_KEY` dalam `.env`) sebelum mengetag
- [ ] Sumbangan terjemahan boleh ditunda ke keluaran seterusnya jika kecil (jejak dalam CHANGELOG)

### Migrasi Pangkalan Data

- [ ] Jika `src/lib/db/migrations/` mempunyai fail baharu:
  - [ ] Setiap penghijrahan adalah idempoten (`CREATE TABLE IF NOT EXISTS`, dsb.)
  - [ ] Penghijrahan yang dibungkus dalam transaksi
  - [ ] Nombor dengan betul (tiada jurang dalam urutan)
- [ ] Uji pada pemasangan baharu: padam `~/.omniroute/omniroute.db` dan jalankan `npm run dev`
- [ ] Uji pada pemasangan sedia ada: sandaran DB, jalankan migrasi, sahkan skema
- [ ] fail WAL (`-wal`, `-shm`) dikendalikan dengan betul jika migrasi menulis semula jadual

### Katalog Pembekal (Zod-disahkan)

- [ ] Skema `src/shared/constants/providers.ts` Zod sah pada masa muat
  - [ ] Semua pembekal mempunyai medan yang diperlukan (`id`, `label`, `kind`, dll.)
  - [ ] `freeNote` disediakan untuk pembekal percuma baharu
  - [ ] pembekal OAuth mempunyai `oauthConfig` berdaftar di `src/lib/oauth/constants/oauth.ts`
- [ ] Jika pembekal baharu ditambah: pelaksana yang sepadan dalam `open-sse/executors/`
- [ ] Jika format bukan OpenAI: penterjemah dalam `open-sse/translator/`
- [ ] Model yang didaftarkan di `open-sse/config/providerRegistry.ts`
- [ ] Ujian unit dalam klasifikasi dan penghalaan pembekal meliputi `tests/unit/`

### Desktop (Electron)

Jika `electron/` berubah:

- [ ] `npm run electron:smoke:packaged` berlalu
- [ ] Binaan diuji untuk sekurang-kurangnya satu `:win`, `:mac`, `:linux`
- [ ] Sijil menandatangani kod tidak tamat tempoh (jika menandatangani)
- [ ] versi `electron/package.json` sepadan dengan akar `package.json`
- [ ] Autokemas kini penuding saluran dikemas kini jika dikeluarkan kepada `stable`

### Bina Reka Letak

Repositori menggunakan tiga direktori output yang berbeza — tidak pernah mencampurkannya:

| Direktori | Tujuan                                                              | Dijejaki?         |
| --------- | ------------------------------------------------------------------- | ----------------- |
| `src/`    | Sumber aplikasi (TypeScript / TSX)                                  | ya                |
| `.build/` | Bina perantaraan — `next build` output (`distDir`)                  | Tidak (diabaikan) |
| `dist/`   | — bundle npm boleh dihantar yang dipasang oleh `assembleStandalone` | Tidak (diabaikan) |

> **Nota operator:** direktori imej VPS jauh kekal `/usr/lib/node_modules/omniroute/app/`. Hanya yang** dalam repo** bina output dialihkan (`app/` → `dist/`). Kemahiran menggunakan rsync `dist/` kandungan ke dalam `app/` dir — jauh tiada perubahan laluan VPS diperlukan.

**Aliran binaan tunggal:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Lakukan NOT jalankan `npm run build` diikuti dengan `npm run build:cli` yang berasingan untuk menggunakan — menggunakan `npm run build:release` yang melakukan pembinaan semula + sentinel yang bersih dalam satu arahan.

### Pengesahan Artifak

- [ ] `npm run build:release` berjaya dan `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` clean — no `app.__qa_backup`, `scripts/scratch`, `package-lock.json`, atau sisa tempatan yang lain
- [ ] `dist/server.js` wujud selepas dibina
- [ ] Asap masa jalan berpakej tempatan pilihan: `npm run dev:candidate -- validate` selepas `npm run dev:candidate -- build` but tarball yang dibungkus pada `DATA_DIR` terpencil dan semak `/api/health` + `/v1/models` (lihat [Laluan Emas Sumbangan](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Penandaan & Pelepasan

- [ ] Sebelum menggabungkan pelepasan PR: setiap kaki** pengesahan pemasangan Docker** berjaya di atas kepalanya. Menutup PR membatalkan larian yang masih beratur atau sedang dijalankan
- [ ] Sebelum tag: latihan `npm-publish.yml` (`dry_run=true`) berwarna hijau untuk komitmen untuk menandakan ( [butiran](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] Pada keluaran kepala PR, kerja `Lint`, `Build` dan `Unit Tests` selesai sebagai `success`. `Gate / CI` juga lulus apabila mereka dilangkau
- [ ] Selepas gabungan, jalankan `git fetch origin main` dan bandingkan fail: `git diff --name-only <release PR head> origin/main`. Tiada output bermakna `main` mempunyai fail yang sama seperti PR. Sebelum tag, tunggu setiap kerja `main` run, kerana ada yang berjalan di sana sahaja, seperti `Ecosystem E2E` dan `Electron Package Smoke`. Pengecualian adalah `Unit Tests`, yang telah diluluskan pada PR, dan pekerjaan yang memerlukannya: `Coverage`, `SonarQube`, `Gate / CI` dan `CI Dashboard`. Baca mereka apabila larian tamat. Kerja merah menghentikan teg sehingga seseorang membacanya. Sebarang output bermakna menunggu untuk keseluruhan larian. Sama ada cara, latihan npm dan pemasangan Docker di atas kekal diperlukan
- [ ] Jalankan `/generate-release-cc` (kemahiran Claude Code ):
  - Mencipta tag `vX.Y.Z`
  - Menolak tag dan cawangan
  - Membuka Keluaran GitHub dengan badan changelog
  - Memasang pemasang Electron (jika dibina)

Statistik keluaran datang daripada teg `CHANGELOG.md`, jadi semak jumlahnya sebelum mengeteg. Badan yang digubal sebelum perdamaian terakhir boleh mempunyai kiraan lain. Render kedua-dua fail bersama-sama** selepas tag** , dan berhenti jika rendering gagal. Lejar penuh boleh melebihi had badan 125,000 aksara GitHub, jadi ia dimasukkan ke dalam lampiran dan badan menyimpan draf yang dipilih susun dengan statistik yang ditandakan.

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

Argumen ketiga ialah draf Markdown dipilih susun: nota naik taraf, sorotan dan kredit. Tanpa itu, badan hanya mempunyai statistik yang ditag dan penunjuk kepada lampiran.

Gunakan direktori keluaran baharu. Draf mesti termasuk satu bahagian `Release by the numbers` dengan kedua-dua baris penyumbang. Jika label `Entries by type` bersebelahan terdapat, ia mesti diikuti dengan jadualnya. Penyampai menggantikan jadual yang dijana dengan versi yang ditag dan mengekalkan sorotan sekeliling; ia tidak pernah membaca log perubahan pokok kerja atau mengira semula jumlah penyumbang. Periksa badan dan aset yang diberikan sebelum menerbitkan atau mengemas kini Keluaran GitHub. Jangan siarkan draf terdahulu.

### Sebarkan

Gunakan kemahiran menggunakan aliran rsync ringan — no `npm pack`, no `npm i -g`:

- [ ] Gunakan kemahiran penggunaan yang sepadan dengan sasaran:
  - `/deploy-vps-local-cc` — VPS tempatan (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — kedua-duanya
- [ ] Sebelum digunakan, sahkan `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Binaan mesti dijalankan di mana `node_modules` adalah sebenar (pembayaran utama atau `npm ci`'d worktree — NOT a symlinked worktree)
- [ ] Contoh penggunaan ujian asap:
  - Buka `/dashboard/health` → semak versi keluaran padanan rentetan
  - Jalankan permintaan `/v1/chat/completions` terhadap pembekal yang dikenali
  - Sahkan `/api/monitoring/health` mengembalikan pemutus litar `CLOSED`
  - Sahkan MCP transports bertindak balas (`/mcp` HTTP, `/mcp-sse` SSE)

### Selepas keluaran

- [ ] Sebelum membuka PR yang membawa `main` kembali ke cawangan keluaran seterusnya, jalankan peraturan katalog yang akan dihadapi oleh PR. Jalankannya pada cawangan PR sendiri (pada cawangan keluaran ia mencetak `SKIP`), dengan `BASE_SHA` ditetapkan ke hujung cawangan keluaran: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, kemudian sekali lagi dengan `--catalog=cli`. Buka PR sedia untuk semakan, bukan sebagai draf
- [ ] Jalankan `/capture-release-evidences-cc` (kemahiran Claude Code )
  - Menangkap WebP screenshots/recordings ciri baharu
  - Dilampirkan pada nota keluaran / catatan blog
- [ ] Kemas kini GitHub Perbincangan / Discord dengan pengumuman keluaran
- [ ] Buka pencapaian untuk versi seterusnya
- [ ] Jika kritikal: sematkan perbincangan atau siarkan dalam `news.json` untuk sepanduk dalam apl

### Radar pintu pelancaran awam

Pengumuman Radar sengaja dilakukan dengan `active: false`. Pengaktifan adalah perubahan berasingan selepas setiap item di bawah terbukti:

- [ ] Semua PRs Radar bertindan digabungkan dan CI hujung pelepas berwarna hijau
- [ ] Gunakan dan sahkan bahawa skrin Radar boleh dilihat secara lalai dan penyegerakan suapan kekal melahu sehingga ikut serta
- [ ] Asap `GET /planos`, `/termos`, `/privacidade` dan `/reembolso` pada hos Radar yang dinamakan
- [ ] Rekod pengendali identity/contact/address dan semakan undang-undang yang diluluskan pemilik dalam perkhidmatan persendirian
- [ ] Latihan Stripe Checkout dan webhook yang ditandatangani dalam mod ujian sahaja
- [ ] Lakukan satu penghantaran e-mel transaksi yang disulitkan dengan sender/domain yang diluluskan
- [ ] Buktikan pemulihan sandaran dan satu penyelidikan yang diselia dan dihadkan bajet
- [ ] Luluskan dasar semakan BRL/PIX sebelum menerima bukti derma
- [ ] Dayakan Daftar Keluar awam hanya selepas gerbang sebelumnya, kemudian aktifkan `news.json` ID baharu
- [ ] Sahkan sepanduk Laman Utama menggunakan salinan setempat dan ID baharu muncul semula selepas ID yang lebih lama diketepikan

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

## v3.8.0 cek +

Sebelum menghantar sebarang keluaran v3.8.x, sahkan item tambahan ini:

- [ ] `omniroute --tray` but pada macOS (systray2 dipasang ke `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` but pada Linux (memerlukan DISPLAY; ralat anggun jika tidak ditetapkan)
- [ ] `omniroute --tray` but pada Windows (PowerShell NotifyIcon, tiada perduaan tambahan)
- [ ] `omniroute config tray enable` mencipta entri autostart; disable membuangnya
- [ ] `npm install -g omniroute@<this-version>` menjalankan pasca pemasangan tanpa keluar maut
- [ ] Laluan kemas kini mengekalkan deps pilihan: `omniroute update --apply` dan pengemas kini automatik dijalankan `npm install -g … --include=optional` supaya `optionalDependencies` (better-sqlite3, keytar dan timbunan SLM llmlingua: `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) bertahan dalam kemas kini. Peringkat ultra `modelPath` SLM juga memerlukan model tinybert, dimuat turun secara automatik ke `${DATA_DIR}/models/llmlingua` pada penggunaan pertama. Pascapasang (`scripts/build/colocateOptionals.mjs`) kemudian menempatkan bersama penutupan pilihan SLM ke dalam `dist/node_modules` supaya pekerja menyelesaikan SINGLE `@huggingface/transformers` ^4.3.2 contoh — surih kendiri hanya menggabungkan pengubah, bukan pilihan yang diimport secara dinamik, jadi tanpa ini pekerja akan memuatkan llmlingua-2 terhadap pengubah akar dan secara SLM gagal.
- [ ] `omniroute status` berfungsi tanpa `.env` ( laluan token CLI, gelung balik sahaja)
- [ ] `curl http://localhost:20128/api/shutdown` mengembalikan 401 (laluan yang sentiasa dilindungi)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` mengembalikan 401 (pengawal gelung belakang)
- [ ] masa jalanan SQLite memutuskan kepada `bundled` pada larian pertama (perduaan digabungkan sah untuk platform)
- [ ] masa jalan SQLite kembali ke `runtime` apabila `node_modules/better-sqlite3` dipadamkan
- [ ] Penapis MCP pintar memampatkan output `playwright-mcp browser_snapshot` sebenar ( pengurangan ≥ 50%)
- [ ] Kesemua 10 fail `skills/omniroute*/SKILL.md` boleh diambil secara terbuka melalui GitHub URL mentah
- [ ] Wizard onboarding menunjukkan langkah lawatan peringkat "Cara Ia Berfungsi" pada persediaan baharu
- [ ] Widget liputan peringkat papan pemuka rumah menunjukkan kiraan configured/active

---

## Potongan 3.9.0 LTS (dilatih dalam 3.8.58)

Selepas v3.8.59 versi seterusnya ialah 3.9.0, dan hujungnya menjadi dua cabang yang tahan lama: `stable/v3` (baris LTS v3, npm `latest`) dan `develop` (v4, terjumpa ke 4.0.0, npm `nightly`). Model branch/channel, port hadapan dan label adalah dalam [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; rancangan itu dalam [ROADMAP](../../ROADMAP.md) (Fasa 3). Potongan berjalan sekali; 3.8.58 berlatih hujung ke hujung pada garpu, dan 3.8.59 ditutup dengan [senarai semak GO/NO-GO](./LTS_GO_NO_GO.md).

### Larian kering (baca sahaja, selamat pada bila-bila masa)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` executes nothing: it reads git and `gh` and prints the whole sequence — preconditions (source resolves, the source repository has full history — a shallow clone cannot push `stable/v3`, the receiving side rejects the pack at the first grafted parent, so cut from a full clone or `git fetch --unshallow origin` first — previous tag exists, `package.json` is the target version, a `release-freeze` issue is open, no open `Release branch not green` issue on an existing release branch — a branch that does not exist reports `?` unknown, never green — omni-queue lands the release PRs (G11: `config/merge-queue/config.json` valid, its `bases` manage the release branch, `mode` `live`, its label exists), the `release/*` ruleset still blocks deletion and force-push, and `stable/v3` and `develop` do not exist yet), the two branch steps, which dormant-workflow triggers and `if:` conditions turn true (and which stay gated by a repository variable or pinned to the canonical repository), the expected dist-tags (`latest` → 3.9.0, `next` and `nightly` empty) and the rollback. Exit `0` = `RESULT: READY`, `1` = a blocking precondition failed (`✗`), `2` = usage error. `--advisory <id,...>` downgrades a check to a warning (`!`) without hiding it.

Jalankan larian kering potongan sebenar sementara pembekuan keluaran 3.9.0 masih terbuka — cawangan dicipta selepas tag dan sebelum Fasa 12c mengangkat pembekuan.

### 3.8.58 raptai (garpu sahaja)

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

Komit pembangunan bump dibina dengan paip git (tiada pokok berfungsi disentuh) dan menabrak lima fail yang sama seperti komit buka kitaran: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` dan `docs/openapi.yaml`. Bahagian `[4.0.0]` CHANGELOG dan cermin i18nnya dibuka pada `develop` selepas itu, sebelum PR pertama . Skrip tidak pernah mengubah npm dist-tags — rehearse mereka pada pakej scratch.

### artifak pratonton PR (bina sekali, promosikan bait yang sama)

`.github/workflows/preview-artifact.yml` membina satu tarball pengeluaran daripada kepala PR dan mengesahkan binaan tepat itu ( kepingan #8084 (a)). PRs repositori sama sahaja; tiada apa yang diterbitkan.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Larian melakukan `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, mengemas tarball, menjalankan `npm run check:pack-boot` (rahsia palsu, dir data fana), mengemas semula dan gagal melainkan jika digest adalah sama, kemudian merekodkan `artifact-identity.json` (kepala SHA, SHA asas , cincangan fail kunci ) , dasar ABI, simpul `scripts/release/artifact-identity.mjs` dan binaan — tarball dalam kerja berasingan. Mempromosikan pratonton bermakna memasang tarball itu: jangan sekali-kali membina semula daripada sumber.

### Potongan (3.9.0, selepas GO)

1. GO direkodkan dalam [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` mencetak `RESULT: READY`.
3. Cipta cawangan pada `origin` dengan tangan dengan arahan cetakan kering — skrip enggan menolak ke `origin`. Untuk menggunakan semula komit pembangunan yang disemak, jalankan latihan `--execute` pada petua 3.9.0 terhadap garpu anda dahulu; ia mencetak kedua-dua SHAs, dan komit yang sama boleh ditolak:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Lindungi `stable/v3` dan `develop` (rulesets + merge queue) sebelum PR pertama mendarat.
5. Aliran kerja tidak aktif dihidupkan mengikut kewujudan cawangan: `forward-port.yml` (tekan ke `stable/v3`), `validate-stable-pr.yml` (PRs ke `stable/v3`) dan `nightly-v4-build.yml` (membina `develop`). Sebelum siaran langsung, tetapkan rahsia repositori `secrets.FORWARD_PORT_TOKEN` (jadi CI berjalan pada port hadapan PRs); penerbitan setiap malam dihentikan sehingga pemilik menetapkan pembolehubah repositori `vars.NIGHTLY_PUBLISH` kepada `true` dan npm Trusted Publishing menerima `nightly-v4-build.yml`. Peleraian saluran ialah `scripts/release/dist-tag.mjs`, penyelesai yang sama digunakan `npm-publish.yml`.
6. Sahkan saluran: `npm view omniroute dist-tags --json` menunjukkan `latest` = 3.9.0 dan tiada `next` / `nightly` sehingga v4 diterbitkan.
7. Balik semula, jika perlu: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` dan `npm dist-tag add omniroute@3.8.59 latest`.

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
