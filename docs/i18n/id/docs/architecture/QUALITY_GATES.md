# Quality Gates Reference (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Dokumen ini merupakan referensi otoritatif untuk semua gerbang kualitas CI di OmniRoute.
Dokumen ini menjelaskan setiap gerbang, hal yang divalidasi, job CI tempat gerbang tersebut dijalankan, apakah gerbang tersebut menggunakan
baseline ratchet atau kebijakan lulus/gagal, serta apakah gerbang tersebut memblokir build atau hanya bersifat saran.

Untuk ringkasan singkat dan kebijakan allowlist, lihat bagian "Gerbang Kualitas & Ratchet"
di `AGENTS.md`. Untuk penilaian kritis, klasifikasi kematangan, dan rencana replikasi
yang tidak bergantung pada alat untuk sistem yang sama, lihat
[Playbook Gerbang Kualitas](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Inventaris gate dan profil eksekusi

### Penerimaan kandidat

Workflow CI dan Quality Gates masing-masing menghasilkan hasil keputusan yang stabil: `Gate / CI` dan
`Gate / Quality`. Kebijakan penerimaan berversi mereka mencantumkan setiap job upstream sebagai wajib atau
advisori. Job wajib yang berlaku harus berhasil: hasil yang tidak ada, dibatalkan, dilewati, tertunda, dan
tidak dikenal tidak dapat menetapkan PASS. Klasifikasi khusus docs-only atau catalog-only yang valid dapat
membuat lane kode tidak berlaku; PR tanpa kode kemudian harus menjalankan job `test-doc-pinned` (kondisi
`pr-without-code`); PR draft bukan kandidat yang diterima. Label `hotfix` tidak membebaskan kewajiban bukti.

Kedua workflow mencakup PR ke branch main/release, push ke `main`, dispatch manual, dan event merge-group.
Push, dispatch, dan merge-group menjalankan seleksi penuh. Push ke `release/**` tidak memulainya
(2026-10-18): setiap perubahan sudah menjalankan matrix pada PR-nya dan kombinasi yang telah digabungkan
merupakan tugas Release-Green (`docs/ops/RUNNER_BOX.md` → lane Hosted).
Fork dan merge group menggunakan runner hosted untuk job yang seharusnya memilih runner self-hosted;
kapasitas hosted yang memadai harus diverifikasi sebelum peluncuran.

PR biasa menjalankan seleksi cepat. Lane `full-code` dari kebijakan penerimaan (artefak package, smoke
Electron, Bun SQLite, klien ekosistem dan protokol) hanya berjalan pada draft antrean Mergify atau pada
proses penuh:
`gh workflow run ci.yml --ref <branch>`. Suite integrasi (`test-integration`, dua shard) keluar dari
lane tersebut pada 2026-11-28 dan berjalan pada setiap PR kode yang siap: ketika hanya berjalan dalam batch
omni-queue, PR yang merusak pengujian integrasi akan berstatus hijau sendiri dan merah dalam batch.

Browser E2E (`test-e2e`, sembilan shard, kondisi `e2e-surface`) keluar dari lane tersebut pada 2026-11-29
karena alasan yang sama: #21442 mengubah modal dasbor, melewati E2E pada CI-nya sendiri dan gagal pada
sebuah spesifikasi dalam batch omni-queue. Proses penuh tetap menjalankannya untuk setiap diff dengan kode
yang bukan hanya pengujian. PR yang siap menjalankannya, dan `Gate / CI` mewajibkannya, ketika diff
menyentuh permukaan E2E; PR lainnya melewatinya. Permukaan tersebut adalah satu output classifier,
`e2eSurface` (`touchesE2eSurface()` dalam `scripts/quality/classify-pr-changes.mjs`), yang dibaca oleh
`if` job dan kondisi penerimaan. Classifier ini membaca perubahan PR di atas tip base: file-file dari
merge commit yang di-checkout oleh run, dibandingkan dengan parent pertamanya
(`scripts/quality/pr-merge-files.mjs`, diteruskan dengan `--e2e-surface-from`). Flag lainnya membaca
`base.sha..head.sha`, dan pada PR yang tertinggal dari base, diff tersebut juga mencantumkan, secara
terbalik, perubahan base sejak branch point (#21344, tertinggal 103 commit: 333 file dibandingkan dengan
8). Jika daftar merge commit tidak dapat dibaca, `e2eSurface` bernilai `true`. Permukaannya:

- antarmuka: domain perubahan `ui` (`src/app/(dashboard)/**` dan
  `src/shared/components/**`), bagian lain dari `src/app/**` tanpa `src/app/api/**` dan tanpa route handler
  (halaman di luar dasbor, layout, `globals.css`, halaman error), serta kit vendored
  `packages/ui-kit/**`, dalam setiap kasus tanpa pengujian dan dokumennya;
- entri yang dilalui setiap halaman: `src/proxy.ts` dan `src/server/authz/**` (pipeline authz menentukan
  akses ke setiap halaman, termasuk cara menuju `/login`), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (peningkatan `next`, `react`, atau `@playwright/test`
  mengubah aplikasi atau runner suite itu sendiri), `src/i18n/request.ts` dan
  `src/i18n/routeNamespaces.generated.json`, tanpa pengujian dan dokumennya;
- file milik suite itu sendiri: `tests/e2e/**` tanpa file `*.test.*` di dalamnya (`ecosystem`,
  `protocol-clients`, dan `system-failover` termasuk job lain; `testMatch` Playwright adalah
  `**/*.spec.ts`, sehingga yang diperhitungkan adalah spec dan modul di sebelahnya yang diimpor),
  `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json`, dan `scripts/dev/run-next-playwright.mjs` (server yang
  dijalankan Playwright).

Sengaja tidak disertakan, sehingga PR semacam itu tetap memenuhi spec E2E terlebih dahulu dalam batch
omni-queue:

- `package.json` saja: script-nya sering berubah dan tidak mengubah aplikasi (peningkatan dependency
  juga mengubah `package-lock.json`, yang diperhitungkan);
- `public/**`: file statis yang disajikan server apa adanya;
- `src/i18n/messages/**`: diff catalog-only bukan kode, sehingga build yang diperlukan job E2E tidak
  berjalan untuknya, dan gelombang terjemahan menjadi bagian dari rilis;
- shared hook dan store di luar path tersebut: tidak ada prefix path yang dapat membatasi keduanya tanpa
  graph impor;
- kode backend: `src/app/api/**` dan setiap Next route handler
  (`route.ts`, `.tsx`, `.js`, `.mjs`) di tempat lain di bawah `src/app/**`, seperti
  `src/app/a2a/route.ts` dan `src/app/healthz/route.ts`. Handler di bawah `src/app/(dashboard)/**`
  tetap termasuk dalam domain `ui`.

PR yang harus menjalankan sembilan shard sebelum `Gate / CI` karena kondisi ini, selain PR fitur pada
permukaan tersebut:

- PR rilis ke `main`, setelah keluar dari status draft: merge commit-nya membawa seluruh siklus;
- PR sinkronisasi balik (`main` ke `release/vX.Y.Z` berikutnya) yang merge-nya membawa file antarmuka
  atau salah satu entri di atas;
- PR robot dari `chore/derived-refresh` ketika mengubah `config/quality/e2e-timings.json`.

Setiap receipt JSON mengidentifikasi SHA yang di-checkout, workflow run, dan attempt.
CLI menolak ketidaksesuaian SHA checkout/event. Pengujian workflow mengikat keanggotaan kebijakan
pada daftar `needs` job hasil keputusan, sehingga lane baru atau yang dihapus tidak dapat menghilang
secara diam-diam. Receipt tersebut mencakup workflow-nya sendiri, bukan publikasi, deployment, atau
internal scanner advisori yang sudah ada. Mengaktifkan kedua nama pemeriksaan dalam aturan branch
merupakan perubahan administratif terpisah; menambahkan job ini tidak dengan sendirinya melindungi
sebuah branch.

### Antrean merge

> **2026-11-19: antrean merge Mergify dihentikan** (keputusan pemilik). `.mergify.yml` tidak
> lagi mendefinisikan antrean dan menolak perintah Mergify yang melakukan merge atau menulis ulang pull request.
> PR rilis di-merge secara manual berdasarkan ruleset repositori "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) hingga omni-queue berjalan dalam mode live, dan setelah itu
> melalui omni-queue ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). Penanganan workflow terhadap draft Mergify yang dijelaskan di bawah ini masih ada di `ci.yml` dan `quality.yml`, tetapi tidak ada draft Mergify yang dibuka lagi.

Label `queue` mengirim PR ke antrean Mergify (`.mergify.yml`). Mergify membuka PR draft pada
branch `mergify/merge-queue/`, CI menjalankan seluruh seleksi di sana, dan PR asli di-merge
ketika `Gate / CI`, `Gate / Quality`, serta `Merge integrity (changelog + generated skills)` berhasil.

Setelah dikeluarkan dari antrean, push tidak selalu memasukkan kembali PR ke antrean. Berikan komentar `@mergifyio queue` pada PR tersebut.

### Pengeditan judul/body PR dan perubahan target

`ci.yml`, `quality.yml`, dan `api-route-typecheck.yml` mendengarkan event `edited` dari
`pull_request`, yang dikirim GitHub untuk dua hal berbeda:

- **Perubahan base** (retarget, seperti pada setiap pembekuan rilis). Event tersebut membawa
  `changes.base`. Eksekusi memvalidasi head pada base barunya persis seperti `synchronize`, dalam
  grup konkurensi bersama, sehingga eksekusi lama pada base sebelumnya dibatalkan.
- **Pengeditan judul atau body** (`changes.title` atau `changes.body`, tanpa `changes.base`). Bot
  dapat membuat beberapa pengeditan per pull request: Mergify menulis ringkasan antreannya ke dalam
  draft, CodeRabbit menulis ringkasannya, dan aplikasi Blacksmith menulis footer-nya. Eksekusi
  tersebut menggunakan grup konkurensinya sendiri (`-metadata-edit-<run_id>`), sehingga tidak dapat
  membatalkan eksekusi sebenarnya pada head yang sama, dan setiap job dilewati, termasuk `Merge integrity`.
  Eksekusi tersebut berakhir dengan status `skipped`.

Event `edited` yang tidak menyebutkan perubahan apa pun akan menjalankan semuanya.

Job yang dilewati diberi nama berdasarkan ekspresi `name:` yang belum dievaluasi, sehingga setiap job
yang pemeriksaannya dibaca konsumen berdasarkan nama (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) memiliki nama ekspresi. Job yang dilewati dari eksekusi pengeditan
kemudian tidak pernah memperoleh nama yang diperlukan, dan pemeriksaan dari eksekusi sebenarnya tetap
menjadi yang terbaru dengan nama tersebut untuk aturan branch, Mergify, dan omni-queue. Pemeriksaan
yang dilewati dengan nama yang diperlukan akan dibaca sebagai berhasil oleh aturan branch dan sebagai
gagal oleh Mergify, yang mengeluarkan #18961 dari antrean pada satu kesempatan (2026-11-04).
omni-queue tidak mengizinkan eksekusi yang berakhir dengan status `skipped` menggantikan eksekusi sebenarnya
pada head tersebut ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Kontrak ini ditetapkan oleh `tests/unit/ci-mergify-candidate.test.mjs` dan
`tests/unit/merge-queue/workflows.test.mjs`.

### Bukti yang dipertahankan dalam reducer penerimaan

`scripts/quality/validate-release-acceptance.mjs` mereduksi plan dan manifest yang diberikan; skrip ini
tidak menetapkan bahwa plan tersebut mencakup seluruh pipeline rilis. Laporannya secara eksplisit
menetapkan `releaseAcceptance: false`, bahkan ketika plan tersebut berstatus `VERIFIED`. Workflow
`release-acceptance.yml` masih menggunakan fixture bayangan, bukan receipt build, package, boot, atau
promosi yang sebenarnya.

CLI memerlukan `--evidence-root` untuk memverifikasi bukti yang dipertahankan. File diselesaikan sebagai
`<evidence-root>/<artifact_id>/<member>` dan di-hash sebagai SHA-256. Record PASS tanpa bukti, file
yang hilang atau berubah, path yang tidak aman, atau symlink akan mencegah verifikasi. File yang hilang
tidak sama dengan log sukses yang kosong. Pemeriksaan SHA/run/attempt yang sudah ada tetap independen:
byte yang cocok tidak dapat menyelamatkan receipt yang kedaluwarsa. Integritas file bukan bukti
keaslian eksekusi atau promosi artifact.

### Inventaris pemindaian statis

Inventaris alias npm berversi dan keanggotaan pemindaian statis berada di
`config/quality/gate-manifest.json`. Jalankan `npm run check:gate-manifest` untuk memvalidasi nama
skrip dan perintah yang persis terhadap `package.json`; penambahan, penghapusan, dan perubahan perintah
akan menggagalkan baik hook lokal maupun job klasifikasi perubahan di CI. Alias bukan job workflow,
instance matrix, atau kasus pengujian: jumlah-jumlah ini tidak boleh disajikan sebagai hal yang dapat
saling dipertukarkan.

Gunakan `npm run quality:scan -- --list` atau `npm run quality:scan:fast -- --list`
untuk memeriksa alias yang dipilih tanpa menjalankannya. Runner memanggil entrypoint npm, sehingga
runtime-nya (termasuk Bun jika dikonfigurasi) tetap dipertahankan. Manifest mencatat alias di luar
profil tersebut sebagai alias yang dipanggil secara terpisah, dan perintah pemeliharaan dilarang dalam
profil pemindaian read-only.

Profil ini hanya mencakup pemindaian statis. Profil ini tidak mensertifikasi pengujian produk,
coverage, packaging, pemeriksaan eksternal, atau penerimaan rilis lengkap suatu kandidat. Penerimaan
workflow menggunakan `config/quality/admission-policy.json` yang ditautkan dan
`scripts/quality/admission-verdict.mjs`. Profil release-observer tetap terpisah; periksa pemeriksaan
dan receipt yang berlaku secara independen. Perintah statis observer lengkap dideklarasikan dalam
`config/quality/release-green-static-profile.json`, termasuk `audit:deps`, pemilihan mutation-test,
dan pemeriksaan terjemahan. Loader memvalidasi perintah npm terhadap package.json dan deklarasi
CI/Quality yang dimodelkan; loader menolak drift alih-alih mengeksekusi token shell sebagai argumen.
Output SKIP/INCOMPLETE dari scanner yang diwajibkan tidak dapat menetapkan PASS. Profil mencatat
pengecualian eksternalnya dan tidak menggantikan coverage yang di-host, matrix pengujian, bukti
package, atau deployment. Inventaris dalam prosa di bawah ini adalah referensi, bukan bukti bahwa
suatu gate benar-benar dijalankan.

Skrip berada di bawah `scripts/check/` (gate kebijakan) dan `scripts/quality/` (mesin ratchet).
Sumber kebenaran CI adalah `.github/workflows/ci.yml`.

### Jalur cepat PR rilis (`quality.yml`)

`.github/workflows/quality.yml` melengkapi CI pada PR dan push ke `main`/release,
dispatch, serta grup merge. PR menggunakan pemeriksaan cepat yang difilter berdasarkan path. Build duplikat yang
dinonaktifkan secara permanen telah dihapus; pemeriksaan build/package/boot yang sebenarnya tetap berada di CI.
Suite unit dan vitest hanya berjalan di CI (`Unit Tests (N/16)` dan `Vitest`).

| Job                                              | Cakupan                                                                                                                                         | Memblokir         |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `Docs Gates (fast-path)`                         | PR docs/code; referensi docs API dan docs-all                                                                                                   | Ya                |
| `Fast Quality Gates`                             | PR code; pemeriksaan statis yang tidak dijalankan oleh job ci.yml, ratchet kode baru, ratchet TS7, pengujian saudara yang terlupakan (advisory) | Ya                |
| `Impacted unit tests (TIA shadow)`               | PR code; pengujian unit yang terdampak perubahan, sebagai bukti untuk #8084 (di luar `Gate / Quality`)                                          | Tidak             |
| `Merge integrity (changelog + generated skills)` | PR non-draft; sinkronisasi changelog dan skill yang dihasilkan                                                                                  | Ya, termasuk fork |

#### Laporan pengujian saudara yang terlupakan

`npm run check:forgotten-sibling-tests` berjalan sebagai langkah advisory dari `Fast Quality Gates` dan menggunakan kembali
resolver impor yang berada di balik peta dampak pengujian.
Untuk setiap modul produksi yang diubah, perintah ini melaporkan rantai deterministik
`changed module/symbol -> static consumer -> candidate sibling test` ketika pengujian
kandidat tidak ada dalam diff pull request. Ringkasan Markdown dan hasil JSON disimpan sebagai
artefak workflow `forgotten-sibling-tests` untuk kalibrasi sebelum penerapan yang memblokir.

Re-export barrel dan impor dinamis hanya merupakan diagnostik resolusi; keduanya tidak pernah membuat
temuan yang memblokir. Pengecualian yang telah ditinjau berada di
`config/quality/forgotten-sibling-allowlist.json`. Setiap entri harus menyebutkan consumer dan pengujian kandidat,
memberikan alasan yang spesifik, serta menautkan issue atau pull request GitHub. Entri yang tidak valid gagal secara tertutup. Pengecualian tidak dapat menekan pengujian kandidat yang dihapus atau diff yang menambahkan `.skip`/`.todo`;
pelemahan assertion dan penyamaran lainnya tetap ditangani oleh gate
`check:test-masking` yang memblokir secara independen.

### Job: `lint`

Berjalan untuk perubahan kode dalam PR yang memenuhi syarat ke `main` atau `release/**`. Memblokir merge jika gagal.

| Skrip (`npm run ...`)             | Memvalidasi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Memblokir                                |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `check:node-runtime`              | Versi Node.js berada dalam rentang yang didukung                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ya                                       |
| `check:cycles`                    | Impor melingkar di seluruh `src/` + `open-sse/` (berbasis AST, `paths` pada tsconfig diselesaikan). Mode biasa selalu keluar dengan status 1 setiap kali ada siklus (fail-closed sejak #15281) dan mencantumkan SCC. `check:cycles:ratchet` (yang dijalankan CI) memblokir ketika jumlahnya melebihi batas `metrics.cycles` dalam `quality-baseline.json` — saat ini 14, `direction: down`, sehingga hanya dapat berkurang (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ya (ratchet)                             |
| `check:boundary`                  | Coupling `open-sse → src`: impor unik antarkas dari engine ke aplikasi (`scripts/quality/measure-boundary.mjs`; daftar edge tersebut merupakan backlog remediasi v4 core/module-split). Mode biasa menghasilkan laporan advisory (sama seperti `quality:boundary`). `check:boundary:ratchet` (yang dijalankan CI, juga dalam loop ratchet fast-gates `quality.yml`) memblokir ketika jumlahnya melebihi batas `metrics.boundaryOpenSseToSrc` dalam `quality-baseline.json` — diinisialisasi pada nilai terukur 771, `direction: down`; `--update` hanya dapat menurunkannya; relatif terhadap base pada PR (`--base-ref`, lihat di bawah)                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ya (ratchet)                             |
| `check:route-validation:t06`      | Skema Zod tersedia pada semua rute (kebijakan Tier 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ya                                       |
| `check:any-budget:t11`            | Jumlah `@ts-expect-error // any` tidak melebihi anggaran (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ya                                       |
| `check:provider-consistency`      | Setiap provider di `providers.ts` memiliki entri yang cocok di `providerRegistry.ts` (dan sebaliknya, dalam daftar yang diizinkan)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ya                                       |
| `check:model-lifecycle`           | Ketiga tabel perutean yang dikelola secara manual tetap konsisten dengan snapshot siklus hidup yang telah di-commit (#11503): `FITNESS_TABLE` (`taskFitness.ts`) tidak memberi skor pada id yang sudah dihentikan yang dapat dirutekan oleh `REGISTRY`; setiap target `BUILT_IN_ALIASES` terdapat di `REGISTRY` dan tidak terdapat dalam snapshot id yang sudah dihentikan; setiap id yang sudah dihentikan tetapi masih berada di `REGISTRY` diteruskan atau dicantumkan di `allowedRetiredInCatalog`; dan tidak ada sumber atau target `DEFAULT_DEGRADATION_MAP` yang muncul sebagai sudah dihentikan dalam snapshot tersebut. Ini tidak membuktikan bahwa suatu model saat ini dilayani oleh upstream yang aktif. Offline — membandingkan dengan `config/quality/model-lifecycle.json`, yang diperbarui secara manual dengan `npm run quality:refresh-model-lifecycle` (memerlukan jaringan; tidak diintegrasikan ke CI). `allowedRetiredInCatalog` adalah ratchet pengurangan: tambahkan entri hanya jika disertai issue pelacakan.                                       | Ya                                       |
| `check:fetch-targets`             | Setiap `fetch("/api/...")` di sisi klien `src/` mengarah ke `route.ts` yang benar-benar ada                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ya                                       |
| `check:deps`                      | Semua dependensi yang dapat diinstal dengan `npm install` di setiap `package.json` dalam repositori tercantum di `dependency-allowlist.json`; paket baru yang tidak dipatok versinya atau merupakan slopsquatting ditandai                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ya                                       |
| `audit:deps`                      | Audit npm terhadap kelima lockfile independen (root, Electron, plugin OpenCode v1/v2, dan provider). Peringatan tingkat tinggi dan kritis memblokir pull request yang mengubah `package.json` atau `package-lock.json` dari root tersebut, serta setiap proses yang bukan PR (Release-Green yang berjalan setiap malam membuka base-red); pull request lainnya menerima peringatan. Pengecualian yang telah ditinjau dan memiliki masa berlaku di `config/quality/dependency-audit-exceptions.json` (digunakan bersama `check:vuln-ratchet`) dapat mencakup peringatan yang tercantum dan tidak kritis dari paket yang hanya digunakan untuk pengembangan; lihat "Pengecualian peringatan dependensi" di bawah. Audit yang hilang atau gagal berstatus INCOMPLETE dan memblokir. Hash lock per cakupan dan laporan dipertahankan.                                                                                                                                                                                                                                             | Ya                                       |
| `check:lockfile`                  | Integritas `package-lock.json` — registri https, hash integritas, tanpa penggantian host                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ya                                       |
| `check:licenses`                  | Daftar izin lisensi SPDX yang diizinkan untuk dependensi produksi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ya                                       |
| `check:tracked-artifacts`         | Tidak ada artefak build / symlink `node_modules` yang di-commit (juga dijalankan dalam pre-commit husky; pre-push sengaja dibuat ringan — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ya                                       |
| `check:ai-attribution`            | Tidak ada trailer `Co-Authored-By` dari AI/bot atau footer pembuatan AI dalam commit PR, judul, atau isi — Aturan Keras #16 (dalam loop fast-gates `quality.yml` untuk PR→`release/**` — membaca payload peristiwa, tidak melakukan apa pun di luar PR — dan langkah khusus PR dalam lint `ci.yml` untuk PR→`main`; juga hook `commit-msg` husky; rekan penulis manusia diperbolehkan; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `check:vitest-exclusions`         | Setiap pengecualian Vitest mencantumkan issue pelacakan dan muncul dalam `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ya                                       |
| `check:file-size`                 | File sumber (`.ts`/`.tsx` dalam `src/`, `open-sse/`, `electron/`, `bin/`) tetap dalam batas `cap` dan file pengujian (`*.test.ts(x)`) dalam batas `testCap`; file yang dibekukan dalam `file-size-baseline.json` (`frozen` / `testFrozen`) tidak boleh bertambah melebihi ukuran yang tercatat                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ya                                       |
| `check:error-helper`              | Respons error pada executor/handler menggunakan `buildErrorBody()` / `sanitizeErrorMessage()` (Aturan Keras #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ya                                       |
| `check:migration-numbering`       | Nama file migrasi: seri lama `001`–`241` dibekukan dan file baru menggunakan format `YYYYMMDDHHMMSS_<description>.sql`. Terhadap basis PR, pemeriksaan ini menolak migrasi yang dihapus, migrasi yang diubah namanya tanpa entri kompatibilitas, serta migrasi yang urutannya tidak sesuai atau diedit sehingga skema akhirnya tidak komutatif. Pemeriksaan ini juga dijalankan dalam hook pre-commit husky ketika commit men-stage file di bawah `src/lib/db/migrations/` (hanya nama, duplikat, dan seri yang dibekukan; perbandingan dengan basis tetap dilakukan di CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `check:public-creds`              | Tidak ada `client_id`/`client_secret` OAuth literal atau Web Key Firebase di luar `publicCreds.ts` (Aturan Keras #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ya                                       |
| `check:db-rules`                  | Tidak ada SQL mentah di luar modul `src/lib/db/`; tidak ada barrel import dari `localDb.ts` (Aturan Keras #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ya                                       |
| `check:known-symbols`             | Executor provider, strategi routing, dan translator yang terdaftar dalam tabel dispatch harus sesuai dengan file di disk — tidak ada simbol yatim atau yang tidak dideklarasikan                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ya                                       |
| `check:route-guard-membership`    | Setiap route yang menjalankan proses turunan diklasifikasikan oleh `isLocalOnlyPath()` (Aturan Keras #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ya                                       |
| `check:test-discovery`            | Setiap file `*.test.ts` / `*.spec.ts` di repositori dikumpulkan oleh setidaknya satu test runner (ratchet: daftar orphan di `test-discovery-baseline.json` hanya boleh berkurang)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ya                                       |
| `check:test-tla-order`            | Tidak ada file `node:test` di bawah `tests/unit` yang mendaftarkan test, mencapai `await` tingkat teratas, lalu mendaftarkan test lainnya (#18045; ratchet: `test-tla-order-allowlist.json` hanya boleh berkurang)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ya                                       |
| `check:agent-skills-sync`         | Artefak agent-skills yang dihasilkan cocok dengan katalog sumbernya (tidak ada perbedaan). Mode rilis memeriksa setiap skill; PR fitur (mode `pr`) hanya memeriksa skill yang teks hasil pembuatannya diedit — lihat [File yang dihasilkan dan baseline turunan](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `check:provider-asset-provenance` | Logo/aset provider memiliki entri provenance yang tercatat                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `lint:json`                       | File konfigurasi JSON dapat di-parse dan memenuhi aturan lint repositori                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `typecheck:core`                  | Kompilasi TypeScript tanpa error (hanya peringatan informatif)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ya                                       |
| `typecheck:noimplicit:core`       | `noImplicitAny` yang ketat — berorientasi ke masa depan; banyak call site yang sudah ada masih memerlukan anotasi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | **Advisory** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` yang dibatasi pada `src/app/(dashboard)/**` (#7033) — allowlist terkurasi yang terdiri dari 27 file milik `typecheck:core` tidak mencakup TSX dashboard apa pun, dan `next build` juga tidak pernah melakukan pemeriksaan tipe terhadapnya (`next.config.mjs` menetapkan `ignoreBuildErrors: true`), sehingga regresi pengenal yatim di sana (#6625/#6909) tidak terlihat oleh CI. Membandingkan diff dengan baseline jumlah per file/kode TS yang dibekukan (`config/quality/dashboard-typecheck-baseline.json`, menggunakan pola penegakan stale yang sama seperti `check:known-symbols`) — hanya error BARU yang melampaui jumlah dalam baseline yang menggagalkan gate; turunkan ambang dengan `--update` ketika error yang sudah ada diperbaiki.                                                                                                                                                                                                                                                                                                                   | Ya                                       |
| `check:build-typecheck`           | Pemeriksaan tipe produksi seluruh aplikasi terhadap `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), yang tidak dicakup oleh allowlist 27 file milik `typecheck:core` maupun gate dashboard. Membandingkan diff dengan `config/quality/build-typecheck-baseline.json`; jumlah per (file, kode) yang baru atau meningkat akan menggagalkan pemeriksaan, sedangkan jumlah yang menurun meminta Anda menurunkan baseline. `--update` menolak saat proses berjalan dengan pasangan baru atau meningkat, kecuali `--force-regressions` diberikan, dan menolak file yang baru dibungkam kecuali `--force-nocheck` diberikan, sehingga memperluas baseline agar berhasil dan memberikan pembungkaman permanen merupakan dua tindakan sengaja yang terpisah. `--force` tanpa argumen ditolak. Juga memindai cakupan build untuk `@ts-nocheck` terhadap `config/quality/ts-nocheck-baseline.json`, karena file yang menggunakannya tidak melaporkan diagnostik sama sekali dan jika tidak demikian akan tidak terlihat oleh setiap gate. | Ya                                       |

#### Dua program pemeriksaan tipe memberikan jawaban yang berbeda

`typecheck:core` dan `check:build-typecheck` mengompilasi program yang berbeda dengan opsi
yang berbeda, dan file yang sama dapat bersih di salah satunya serta penuh dengan error di
yang lain.

`tsconfig.build.json` menetapkan `"strict": false`, sehingga `noImplicitAny` nonaktif. Konfigurasi
core mengompilasi allowlist terkurasi yang terdiri dari 27 file dengan opsi yang lebih ketat dan
mengikuti graf impor setiap entri, sehingga file yang tidak pernah muncul dalam program build
tetap diperiksa di sana.

Konsekuensinya penting ketika menilai apakah suatu file sudah diketik: **nol diagnostik
di bawah `check:build-typecheck` tidak berarti nol**. Menghapus `@ts-nocheck` dari 26
file menunjukkan bahwa 23 di antaranya bersih dalam program build; enam belas di antaranya
memunculkan sekitar 120 error implicit-any dalam program yang ketat. Periksa keduanya
sebelum menyatakan suatu file bersih.

### Job: `quality-gate`

Berjalan setelah `lint` (membaca laporan ESLint dari job lint), secara paralel dengan shard unit dan
`test-coverage`: job ini tidak menunggu coverage. Memblokir merge jika gagal.

| Skrip                        | Memvalidasi                                                                                                                                                                                      | Memblokir              |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------- |
| `quality:collect`            | Menghasilkan `quality-metrics.json` (jumlah peringatan/error ESLint dari laporan tugas lint, cakupan UI OpenAPI dan i18n; tidak ada laporan cakupan dalam tugas ini)                             | Ya (hulu dari ratchet) |
| `quality:ratchet`            | Setiap metrik dalam `quality-baseline.json` kecuali `coverage.*` tidak mengalami regresi (`--allow-missing --except coverage.`; peringatan ESLint ≤ baseline)                                    | Ya                     |
| `check:duplication`          | Duplikasi kode (jscpd@4) tidak melebihi baseline dalam `quality-baseline.json`                                                                                                                   | Ya                     |
| `check:complexity`           | Kompleksitas siklomatik tingkat berkas tidak melebihi batas (ESLint inti `complexity` + `max-lines-per-function`)                                                                                | Ya                     |
| `check:cognitive-complexity` | Ratchet kompleksitas kognitif (`eslint-plugin-sonarjs`) — lint terpisah; CI menjalankan keduanya yang digabung sebagai satu langkah `check:complexity-ratchets`                                  | Ya                     |
| `check:dead-code`            | Ratchet ekspor / berkas yang tidak digunakan (knip) tidak mengalami regresi dibandingkan baseline                                                                                                | Ya                     |
| `check:compression-budget`   | Anggaran tolok ukur kompresi — batas bawah penghematan token per mesin tidak boleh mengalami regresi                                                                                             | Ya                     |
| `check:type-coverage`        | Ratchet persentase bertipe (`type-coverage`) tidak mengalami regresi; sebagian besar menggantikan `typecheck:noimplicit:core`                                                                    | Ya                     |
| `check:codeql-ratchet`       | Jumlah peringatan CodeQL yang terbuka tidak mengalami regresi (dibaca melalui `gh api`; melewati dengan aman tanpa token) — jadwal penyegaran dan pemicu manual: lihat "Ratchet CodeQL" di bawah | Ya                     |
| `check:type-scale-ratchet`   | Skala tipe Kit: ukuran di bawah 12 px dan `font-bold` hanya di `src/` berkurang (`typeScaleSubFloorSizes`, `typeScaleFontBold`); juga dalam hook pra-commit                                      | Ya                     |

#### Ratchet cakupan dijalankan dalam `test-coverage`

Metrik `coverage.*` dari `quality-baseline.json` tidak dinilai dalam `quality-gate`. Tugas
`test-coverage` ("Cakupan") menilainya sendiri, tepat setelah langkah yang membangun laporan gabungan
(`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` mempertahankan metrik yang namanya dimulai dengan prefix tersebut, `--except <prefix>`
  mempertahankan setiap metrik lainnya (`scripts/quality/lib/metric-filter.mjs`). Dengan `--only coverage.`
  kolektor membaca ringkasan cakupan dan tidak membaca hal lain: tidak ada penelusuran ESLint dan tidak ada
  artefak lint, sehingga `test-coverage` tidak bergantung pada `lint`.
- Eksekusi dalam `test-coverage` bersifat ketat: tidak memiliki `--allow-missing`, sehingga metrik
  `coverage.*` dari baseline yang tidak dibawa oleh laporan akan menggagalkan tugas. Filter yang tidak
  memilih metrik baseline apa pun (kesalahan ketik pada prefix) keluar dengan kode 2, bukan berhasil
  dengan nol metrik.
- Setiap metrik baseline dinilai tepat oleh salah satu dari dua tugas;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` membaca baseline dan `ci.yml` lalu
  gagal ketika kedua irisan saling tumpang tindih atau meninggalkan suatu metrik.

Alasan pemisahan: `quality-gate` sebelumnya menunggu `test-coverage` hanya untuk membaca ringkasan
cakupan, yang menempatkan seluruh tugas di akhir jalur kritis CI, dan `--allow-missing` mengubah laporan
cakupan yang tidak ada menjadi ratchet cakupan yang dilewati. Ratchet deterministik kini dijalankan
apa pun yang terjadi pada shard unit atau tugas cakupan. Regresi cakupan menggagalkan tugas
`test-coverage` (pemeriksaan "Cakupan"), bukan lagi "Ratchet Kualitas".

#### Cakupan unit: digabung per shard

Setiap shard `test-unit` melipat cakupan V8 mentahnya sendiri, dan `test-coverage` melipat 16
hasil tersebut ke dalam laporan penentu. Pada setiap peristiwa (pull request, push, kandidat
omni-queue, `merge_group`, dispatch):

- setiap shard menjalankan suite dengan cakupan V8 mentah, menyegelnya (`prepare-v8-coverage.mjs pack`),
  melipat artefak yang disegel menjadi satu agregat parsial (`prepare-v8-coverage.mjs merge-shard`,
  dengan admission, verifikasi, dan fold yang digunakan `prepare`) dan mengunggahnya sebagai
  `coverage-partial-<attempt>-<shard>`. Parsial tersebut membawa manifes mentah yang disegel
  sebagai sumber pelipatannya (`pack-manifest.json`, byte demi byte). Shard yang berhasil tidak
  mengunggah apa pun selain itu; shard yang gagal tetap mengunggah berkas mentahnya sebagai
  `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` memilih produsen setiap shard dengan `select-v8-coverage.mjs <receipt> 16
partial` (percobaan terbaru shard tersebut, berhasil, dengan langkah pengemasan, penggabungan,
  dan pengunggahannya selesai: aturan yang diikuti artefak mentah, berdasarkan kebijakan receipt-nya
  sendiri `v8-shard-partial-provenance-v1`), mengunduh 16 parsial tersebut berdasarkan ID artefak,
  melipatnya (`prepare-v8-coverage.mjs combine`) dan merender laporan c8 dengan ambang batas serta
  ratchet cakupan di atas.

Proses ini gagal secara tertutup. `combine` menghentikan job sebelum c8 berjalan ketika sebuah partial hilang, berasal dari attempt, run, atau kandidat lain, telah diubah (hash packed atau raw-nya), merupakan artefak raw dengan nama partial, bukan partial yang dipilih oleh receipt, digabungkan di bawah root checkout yang berbeda dari yang lain, atau menyatakan input raw, byte, atau sumber kandidat yang berbeda dari manifest tersegel yang dibawanya. `prepare` dan `merge-shard` menolak partial dengan nama artefak raw, dan setiap shard yang diharapkan harus membawa coverage terinstrumentasi. Pemeriksaan terhadap manifest tersegel bersifat deklaratif: pemeriksaan ini membuktikan bahwa partial dan manifest yang dibawanya sesuai, bukan bahwa partial tersebut dibuat dari file raw itu, sehingga partial yang dipalsukan lalu disegel ulang dengan manifest yang cocok akan lolos, sebagaimana artefak raw palsu sebelumnya juga lolos. `tests/unit/build/v8-shard-partials.test.mjs` dan
`tests/unit/build/v8-partial-selection.test.mjs` menetapkan penolakan tersebut;
`tests/unit/build/ci-coverage-per-shard.test.mjs` menetapkan workflow dan menjalankan langkah-langkahnya dari awal hingga akhir.

Diukur pada run nyata (46251359087 dan 46277472990): sebuah partial berukuran 25–29 MB, sedangkan artefak raw shard tersebut berukuran 2,6–2,8 GB. Sebuah shard berjalan 40–70 detik lebih lama: `merge-shard` memerlukan 55–90 detik, sedangkan unggahan raw yang digantikannya memerlukan 15–26 detik. Shard paling lambat yang diukur dengan merge di dalamnya memerlukan 27,8 menit, sekitar 7 menit di bawah batas `test-unit` sebesar 35 menit (pada setiap event). Langkah merge memiliki dua batas waktu, sehingga merge yang macet akan menggagalkan langkah tersebut dan shard tetap menyimpan file raw-nya: perintah berjalan di bawah `timeout --kill-after=30s 300` di dalam shell job, dan `timeout-minutes` selama 6 menit pada langkah tersebut tetap menjadi perlindungan cadangan dari agen runner. Batas waktu agen saja tidak terpicu ketika shard 3 dari kandidat b156 macet (job 142010779551, dibatalkan 30 menit kemudian saat batas job tercapai). Heap-nya sebesar 2048 MB per isolate V8: thread utama dan hingga 4 thread verifikasi tetap berada di dalam runner berkapasitas 16 GB, sedangkan 8192 MB untuk masing-masingnya memerlukan 40 GB. Waktu tersebut kembali diperoleh di `test-coverage`: proses ini tidak lagi mengunduh artefak raw (126–259 detik; 211 MB partial, bukan 21,8 GB), tidak lagi lebih dahulu mengosongkan disk runner (52–147 detik; runner hosted memiliki ruang kosong 87 GB sebelum langkah tersebut berjalan), dan tidak lagi menjalankan pelipatan raw, yang membuat Merge + report + gate memerlukan 711–764 detik; `combine` memerlukan 26–29 detik.

**Satu perubahan pada angka.** Pelipatan per-shard sesuai dengan pelipatan penuh dari setiap input raw dalam hal jumlah eksekusi pada setiap offset dari setiap fungsi (87.079 fungsi dibandingkan pada run tersebut, tidak ada yang memiliki jumlah berbeda), demikian pula pada statement, baris, dan fungsi, yang semuanya identik. Namun, pelipatan ini tidak sesuai dalam hal bagaimana rentang yang bersebelahan dinest: pustaka merge menggabungkan rentang bersebelahan dengan jumlah yang sama pada setiap langkah, sehingga nesting bergantung pada urutan sampel bertemu, dan c8 menghitung satu branch per rentang. Pada run tersebut, pelipatan per-shard menghitung 1.360 branch ter-cover lebih banyak dan total 1.359 branch lebih banyak: 84,86% menjadi 84,93% (+0,07 poin). Ini merupakan pergeseran metode satu kali, bukan noise: pengurutan ulang input yang sama pada pelipatan penuh mengubah jumlah branch paling banyak 5 dari 10.838 pada sampel yang terdiri dari 159 file raw. Ratchet coverage tidak berubah karenanya:
`coverage.branches` (baseline 65,08, arah naik) hanya gagal jika terjadi penurunan, dan `--require-tighten` bersifat advisory sementara `_policy.requireTighten` bernilai `false` (fase velocity). Baseline diukur ulang oleh release, tidak pernah oleh perubahan ini.

**Bagaimana pengalihan ini diputuskan.** Hingga pengalihan dilakukan, merge per-shard berjalan dalam mode shadow pada pull request, berdampingan dengan pelipatan penuh, dan `scripts/ci/compare-v8-coverage-shadow.mjs` membandingkan keduanya (artefak `coverage-shadow-compare`, disimpan selama 14 hari). Properti `acceptable` miliknya juga mengharuskan total branch tetap berada dalam batas noise urutan yang terukur (0,05% dari referensi), yang secara konstruksi dilampaui oleh perbedaan nesting di atas, sehingga kriteria pengalihan adalah `equivalent`: input, script, fungsi, dan source map yang sama, jumlah yang sama pada setiap offset, serta statement, baris, dan fungsi yang identik. Pelipatan penuh
(`prepare`, yang masih dilayani oleh `select-v8-coverage.mjs` ketika tidak ada kind yang disebutkan) dan perbandingan tetap tersedia untuk penggunaan lokal: lipat artefak raw tersegel yang sama dengan kedua cara lalu bandingkan.

**Batasan yang diketahui.** Partial tidak membawa bukti transformasi, sehingga `combine` tidak dapat memproyeksikan tata letak sebuah shard dari suatu source ke shard lain: proses ini langsung menolak partial yang digabungkan di bawah root checkout yang berbeda (`partial-checkout-roots-differ`) (`partial-checkout-roots-differ`). Runner hosted melakukan checkout di bawah satu path, sehingga shard di sana tidak pernah berbeda. Variabel repository yang mengirim shard test dari sebuah pull request ke slot self-hosted (nonaktif sejak 2026-10-28) menjalankannya di bawah path yang berbeda: jika diaktifkan, job Coverage dari setiap pull request tersebut akan gagal dengan penolakan itu sampai partial membawa bukti tersebut (`docs/ops/RUNNER_BOX.md`).

Satu kasus diketahui dapat mengubah jumlah eksekusi: sampel tingkat fungsi (tanpa detail blok) yang membawa sebuah jumlah. V8 hanya melaporkan fungsi tanpa detail blok ketika fungsi tersebut tidak pernah berjalan, dan tidak ada sampel dengan jumlah yang muncul dalam 171 ribu sampel fungsi nyata; merge inkremental akan mempertahankan jumlah dari dua sampel pertama tersebut, sehingga hasilnya akan bergantung pada sampel mana yang bertemu lebih dahulu.

### Job: `quality-extended`

Job campuran, tanpa `continue-on-error` tingkat job: langkah yang meneruskan `--ratchet` akan menggagalkan job jika terjadi regresi terukur dibandingkan `quality-baseline.json`. Hanya `check:circular-deps` dan langkah instalasi scanner yang bersifat advisory (`continue-on-error: true` pada tingkat langkah). Scanner eksternal diinstal melalui `gh release download`; `check:secrets` melewati dirinya sendiri (exit 0) ketika gitleaks tidak tersedia, sedangkan `check:vuln-ratchet`, `check:workflows`, dan `check:openapi-breaking` gagal secara tertutup ketika pengukurannya tidak tersedia.

| Script                   | Validates                                                                                                                                                                                                                                   | Blocking                                         |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `check:circular-deps`    | Tidak ada dependensi melingkar (dpdm)                                                                                                                                                                                                       | **Advisory**                                     |
| `check:bundle-size`      | Ukuran bundle tidak melebihi batas; ukuran yang tidak dapat diukur juga menyebabkan kegagalan                                                                                                                                               | **Blocking with --ratchet**                      |
| `check:secrets`          | Pemindaian secret (gitleaks) — dilewati jika biner tidak tersedia                                                                                                                                                                           | **Blocking with --ratchet**                      |
| `check:vuln-ratchet`     | Kerentanan dependensi (osv-scanner) tidak mengalami regresi — `--ratchet` gagal sebagai INCOMPLETE (keluar dengan kode 2) jika belum diukur                                                                                                 | **Blocking with --ratchet**                      |
| `check:workflows`        | Lint workflow (actionlint + zizmor); scanner yang hilang/rusak, laporan tidak valid, atau baseline ratchet yang hilang menyebabkan kegagalan sebagai INCOMPLETE. Temuan yang valid mengikuti kebijakan strict/advisory/ratchet yang dipilih | Wajib dijalankan; ratchet zizmor memblokir di CI |
| `check:openapi-breaking` | Kontrak API publik terhadap commit event yang dipatok (merge-base PR, sebelum push, base merge-group; checkout terjadwal/manual menggunakan parent pertama); pengukuran yang diperlukan gagal secara tertutup                               | **Blocking with --ratchet**                      |

### Job: `docs-sync-strict`

Berjalan untuk perubahan dokumentasi atau kode dalam PR yang diterima ke `main` atau `release/**`. Memblokir merge jika gagal.
Job `docs-gates` dalam `quality.yml` juga menjalankan `check:docs-all` untuk perubahan tersebut.

| Script                         | Validates                                                                                                                                                          | Blocking                      |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------- |
| `check:docs-all`               | Meta-gate yang menjalankan 6 sub-gate di bawah ini secara berurutan                                                                                                | Ya                            |
| ↳ `check:docs-sync`            | Konsistensi versi CHANGELOG dan OpenAPI, mirror `llm.txt` yang strict saat PR mengubah root, serta pemeriksaan mirror lengkap dalam mode release                   | Ya                            |
| ↳ `check:docs-counts`          | Jumlah dalam teks (jumlah provider, jumlah migrasi, dan sebagainya). Dua mode: `pr` pada PR fitur, `release` di tempat lain — lihat "Nilai turunan" di bawah       | Ya                            |
| ↳ `check:env-doc-sync`         | Setiap variabel env dalam `.env.example` didokumentasikan dalam tabel dokumentasi, dan sebaliknya                                                                  | Ya                            |
| ↳ `check:deprecated-versions`  | Menandai versi yang secara eksplisit dikaitkan dengan OmniRoute (3.6.x dan sebelumnya). Mengabaikan tanggal.                                                       | Hanya dengan `--strict`       |
| ↳ `check:doc-links`            | Link markdown internal dalam dokumentasi mengarah ke file nyata (format `[text]`/`(path)`)                                                                         | Ya                            |
| ↳ `check:fabricated-docs`      | Route, variabel env, perintah CLI, nama hook, dan path file yang disebut dalam dokumentasi ada di codebase. Gate ketat melalui `--strict`; gagal lunak tanpa flag. | Ya (melalui `--strict` di CI) |
| `check:cli-i18n`               | Key `t()` CLI ada dalam `bin/cli/locales/en.json` (kedua mode); kesetaraan pt-BR / zh-CN / zh-TW dengan `en.json` hanya dalam mode release                         | Ya                            |
| `check:openapi-coverage`       | Spesifikasi OpenAPI mencakup setidaknya batas minimum yang diratchet dari route nyata                                                                              | Ya                            |
| `check:openapi-security-tiers` | Anotasi tingkat keamanan dalam `openapi.yaml` konsisten dengan klasifikasi `routeGuard.ts`                                                                         | **Advisory**                  |
| `check:openapi-routes`         | Setiap path dalam `openapi.yaml` mengarah ke `route.ts` nyata (anti-halusinasi)                                                                                    | Ya                            |
| `check:docs-symbols`           | Setiap referensi `/api/...` dalam `docs/**/*.md` mengarah ke `route.ts` nyata (anti-halusinasi)                                                                    | Ya                            |
| `i18n translation drift`       | Mirror `docs/i18n/**` dibandingkan dengan `.i18n-state.json` — advisory pada PR (mirror diperbarui oleh gelombang penerjemahan), strict saat push dan nightly      | **Advisory** pada PR          |

#### Mirror terjemahan adalah file turunan (mode PR vs mode release)

Gelombang terjemahan (`docs/i18n-*` / `chore/i18n-*`, termasuk
`i18n-mirror-refresh.yml` yang dijadwalkan) dan penulisan ulang refresh rilis menulis ulang mirror
terjemahan dan `.i18n-state.json`.
PR fitur yang mengubah `llm.txt` root juga meng-commit salinan mekanisnya. Gate mirror
menentukan modenya melalui `scripts/check/lib/gateMode.mjs` dalam urutan berikut: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, lalu event Actions. Eksekusi lokal secara default menggunakan `release`.

- `check:docs-sync` menjalankan setiap pemeriksaan dalam mode release. Mode PR memeriksa versi
  package.json/OpenAPI, heading CHANGELOG root, dan dokumentasi yang telah digantikan. Branch head
  yang dideklarasikan sebagai penulis terjemahan dalam `config/quality/derived-paths/*.json`
  menjalankan kedua pemeriksaan mirror secara ketat. PR yang mengedit `llm.txt` atau salinannya
  menjalankan pemeriksaan `llm.txt` yang ketat, dan PR yang mengedit mirror CHANGELOG terjemahan
  menjalankan pemeriksaan CHANGELOG yang ketat. Kedua job dokumentasi menggunakan parent pertama
  dari merge commit PR Actions sebagai basis diff. Saat PR mengubah `llm.txt` root, jalankan
  `node scripts/i18n/sync-llm-mirrors.mjs` dan commit output-nya bersama perubahan root. Untuk PR
  lainnya, pemeriksaan konsistensi menoleransi drift `llm.txt` yang diwarisi jika setiap mirror ada,
  mempertahankan pemisah `---` dan memuat body root atau body yang dipakai bersama oleh sebagian
  besar mirror.
- `check:pr-derived-paths` mengizinkan salinan mekanis ini di samping perubahan `llm.txt` root jika
  salinan yang di-commit cocok dengan output copier dari versi basis, termasuk header locale-nya.
  Terjemahan lain mengikuti aturan derived-family yang sudah ada.
- Hook pre-commit menjalankan `check-docs-sync.mjs --mode=pr` karena eksekusi lokal biasa secara
  default menggunakan mode release, yang menyebabkan mirror basi yang diwarisi dari basis
  memblokir setiap commit berikutnya sampai gelombang terjemahan dijalankan. Aturan yang sama
  berlaku untuk gate sadar-mode apa pun yang dijalankan oleh hook Husky, dengan hook meneruskan
  `--mode=pr` dan eksekusi mode release memberikan hasil yang ketat.
- Unit test konten mirror (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — mode release menegaskan setiap locale. Mode PR hanya menegaskan mirror yang
  masih mutakhir dengan sumber bahasa Inggris menurut `.i18n-state.json` (hash seluruh file, atau
  hash bagian yang dicatat dari bagian yang dipatok oleh test) dan melewati mirror basi dengan
  alasan. Pemeriksaan provenance `target_hash` berjalan untuk setiap locale dalam kedua mode.
  Kesegaran berlaku per bagian `## `, unit `run-translation.mjs` menghitung hash; bagian yang
  panjang (inventaris gate file ini mencakup sekitar setengahnya) berarti pengeditan apa pun di
  dalamnya membuat mirror terkait menjadi basi, dan penegasan mode PR untuk mirror tersebut
  dilewati sampai gelombang berikutnya. Anchor yang tidak lagi terdapat dalam sumber bahasa Inggris
  kembali menggunakan perbandingan seluruh file.
- `i18n translation drift` — bersifat informatif pada PR, ketat pada push, nightly, dan pemotongan
  rilis, sehingga mirror basi tidak dapat dikirim dalam sebuah rilis.

`scripts/i18n/sync-llm-mirrors.mjs` (juga diekspor sebagai `syncLlmMirrors()`, dengan
`--dry-run`) menulis ulang mirror `llm.txt` dalam PR yang mengubah sumbernya. Refresh rilis,
gelombang terjemahan, dan `i18n-mirror-refresh.yml` yang dijadwalkan juga menjalankannya. Refresh
terjadwal mendeteksi drift yang diwarisi dengan dry run dan menyinkronkan salinan sebelum
`check:docs-all`.

Dua belas SVG README di bawah `docs/diagrams/` dibuat secara otomatis
(`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` membuat ulang semuanya).
Masing-masing memiliki unit test perbandingan byte
(`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) yang gagal jika file yang di-commit basi
dalam mode release; dalam PR, `check:generated-artifacts` menilai SVG yang diedit PR dan drift
basis diserahkan kepada refresh rilis (lihat [File yang dibuat dan baseline turunan yang ditulis saat rilis](#generated-files-and-derived-baselines-written-at-release)) — dan `check:docs-counts` membaca angka kanonis dari node `<text>`-nya — sehingga langkah outlining mempertahankan setiap string yang di-outline dalam file sebagai `<text>` tak terlihat. Pemeriksaan angka kanonis SVG membaca file yang tercantum dalam
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, serta `public/images/tier-flow-dark.svg` dan `tier-flow-light.svg`;
klaim free-forever, catalog-entry, recurring-pool, dan scoring-factors juga membaca
`promise-pillars.svg`, `free-tier-budget.svg`, dan `strategies-grid.svg`. Jumlah yang digambar
generator ini (total provider, tool MCP, strategi routing, provider free-forever, …) berasal dari
snapshot fakta `docs/reference/derived-facts.json` melalui `scripts/docs/readmeFacts.mjs`,
bukan dari literal, sehingga pembuatan ulang diagram di branch mana pun menghasilkan kembali file
yang di-commit. `free-tier-budget.svg` menggambar barisnya dari snapshot yang sama
(`code.freeTierBudget`, ringkasan katalog yang dicatat probe fakta), sehingga perubahan pada
`FREE_MODEL_BUDGETS` mencapai kartu tersebut pada refresh berikutnya, alih-alih membuat CI merah.

### Nilai turunan: mode gate `pr` dan `release`

PR fitur tidak pernah menulis nilai yang bergantung pada keadaan basis: jumlah provider, migrasi,
tool MCP, dan strategi, angka SVG README, serta snapshot fakta. Satu langkah menghitung ulang
semuanya, `npm run release:refresh-derived`, dijalankan oleh rilis dan oleh PR refresh turunan
nightly. Jadi **di antara rilis, basis memang tertinggal dari kode aktif secara sengaja**, dan gate
atau test yang membandingkan tree dengan kode aktif akan merah pada setiap PR setelah sibling
menambahkan provider. Karena itu, gate yang menilai nilai turunan berjalan dalam salah satu dari
dua mode, yang ditentukan oleh `scripts/check/lib/gateMode.mjs` (kecocokan pertama yang berlaku):

1. `--mode=pr|release` pada baris perintah;
2. variabel lingkungan `OMNIROUTE_GATE_MODE` (`pr` atau `release`);
3. secara otomatis, dari peristiwa GitHub Actions: `pull_request` yang head-nya bukan `release/v*`,
   `merge_group`, atau push ke `omni-queue/**` → `pr`; semua yang lainnya (push, schedule,
   dispatch, PR rilis `release/v* → main`, eksekusi lokal apa pun) → `release`.

Yang akan membuat `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) gagal dalam setiap mode:

| Mode      | Gagal                                                                                                                                                                                                                                                                                                                                                                                                                                             | Membutuhkan fakta langsung |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `release` | Setiap pemeriksaan, dengan kesetaraan ketat terhadap fakta yang dikumpulkan dari tree (perilaku yang selalu dimiliki gate): jumlah, versi, batas minimum cakupan, atau angka SVG yang kedaluwarsa merupakan penyimpangan STRICT                                                                                                                                                                                                                   | Ya                         |
| `pr`      | Hanya perubahan yang dilakukan, dibandingkan dengan basis PR menggunakan claim extractor yang sama: (1) nilai terkelola yang tidak ada di basis untuk pemeriksaan dan file tersebut ("PR mengedit angka terkelola — pulihkan baris ke teks basis"); (2) klaim wajib yang ada di basis tetapi hilang di head. Invarian konten yang tidak memerlukan fakta berjalan seperti dalam mode release; pemeriksaan khusus release dicantumkan dan dilewati | Tidak                      |

File instruksi agen sama sekali tidak memuat jumlah turunan: `AGENTS.md`, `llm.txt` (beserta
salinannya di `docs/i18n/*/llm.txt`), fork `AGENTS.md` bs,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md`, dan setiap `skills/*/SKILL.md` merujuk ke sumbernya (misalnya
`ROUTING_STRATEGY_VALUES` di `src/shared/constants/routingStrategies.ts`) dan ke
`npm run facts`. Invarian "No derived counts (agent-instruction file …)" akan gagal jika terdapat
jumlah di sana (provider, migrasi, alat dan cakupan MCP, strategi routing, faktor penilaian, paket
mode) dalam kedua mode, sehingga penyegaran release tidak perlu menulis ulang file instruksi.

Dalam mode `pr`, cabang penulis boleh mengedit nilai terkelola: `chore/derived-*` (PR penyegaran
malam), `release/v*`, serta gelombang terjemahan `docs/i18n-*` dan `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Batch antrean (`merge_group`, draf Mergify,
`omni-queue/**`) tidak dinilai lagi: batch tersebut menjumlahkan PR yang sudah dinilai gate satu
per satu.

Kode keluar: `0` bersih · `1` penyimpangan STRICT (atau penyimpangan lunak dengan `--strict`) atau
pelanggaran nilai terkelola · `2` infrastruktur — fakta kode tidak dapat dikumpulkan (probe tsx
gagal atau habis waktu; batas waktunya adalah `OMNIROUTE_FACTS_TIMEOUT_MS`, default 600000 ms) atau,
di CI, basis diff PR tidak dapat diselesaikan. Kode keluar 2 tidak pernah merupakan perbedaan
dokumentasi: jalankan ulang tugas atau perbaiki lingkungan.

Tempat setiap mode dijalankan:

| Di mana                                                                                                     | Mode                                                                                                                                                                                                                    |
| ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PR Fitur — tugas `ci.yml` `docs-sync-strict`, langkah "Akurasi docs" di `quality.yml`                       | `pr` (otomatis); tugas ini meneruskan base sebagai `BASE_SHA` dan melakukan checkout dengan `fetch-depth: 2`                                                                                                            |
| Kandidat `merge_group`, `omni-queue/**`, seluruh daftar gate merge train                                    | `pr`                                                                                                                                                                                                                    |
| PR Rilis (`release/v* → main`), push, proses terjadwal, dan proses manual                                   | `release`                                                                                                                                                                                                               |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                | Item HARD dijalankan dengan `OMNIROUTE_GATE_MODE=pr` ("apakah base yang rusak?"); item DRIFT `derived-refresh` menjalankan `npm run release:refresh-derived -- --check` (tampilan ketat, tidak pernah membuka base-red) |
| Rilis (`/generate-release` fase 0a dan 1; wiring skill merupakan perubahan terpisah yang disetujui pemilik) | `npm run release:refresh-derived` menulis file turunan; pemeriksaan milik PR rilis kemudian berjalan dalam mode `release`                                                                                               |
| `nightly-derived-refresh.yml` (setiap hari, `release/vX.Y.Z` tertinggi, dilewati selama release-freeze)     | `npm run release:refresh-derived -- --profile=nightly`; jika ada perbedaan, proses ini mempertahankan SATU PR terbuka dari `chore/derived-refresh`; tidak pernah melakukan merge                                        |

Perintah yang mendasarinya:

- `npm run facts` mencetak setiap angka turunan sebagai JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` mencetak satu nilai, `--snapshot` membaca snapshot yang di-commit, bukan tree live. Keluar dengan kode 2 jika fakta tidak dapat dikumpulkan.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) menghitung ulang file turunan dalam satu kali proses, dengan urutan berikut (ID langkah untuk `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot), `docker-pulls`, `numbers`
  (rencana penulisan ulang gate jumlah yang diterapkan ke docs, lalu diteruskan ke mirror `docs/i18n/`), `readme-diagrams`,
  `skills` (`SKILL.md` yang dihasilkan), `e2e-timings` (dilewati hingga tree menyediakan
  `syncE2eTimings`), `ui-keys` (menghapus key yang dihapus dari `en.json` dan, dengan
  `--rewritten-since=<ref>` — default `origin/main` — memasukkan kembali nilai bahasa Inggris yang ditulis ulang sejak rilis terakhir; nilai tersebut diterjemahkan dalam proses yang sama oleh backend yang dikonfigurasi di environment atau di `.env` (`OMNIROUTE_TRANSLATION_*`, hanya key tersebut yang dibaca) atau oleh engine Google. Tanpa backend, proses ini tidak pernah menulis penanda `__MISSING__`: profil rilis gagal, proses nightly melewati key tersebut, dan `--allow-untranslated` menulisnya dengan sengaja), `llm-mirrors` dan `verify-generated` (setelah penulisan, `check:generated-artifacts`
  dan `check:agent-skills-sync` dalam mode rilis harus berhasil; dilewati dalam `--check` dan ketika `--only`
  tidak menyertakannya; kegagalan menghasilkan kode keluar 2). Langkah
  `changelog` bersifat opt-in (`--with-changelog`, hanya profil rilis). `--profile=nightly`
  tidak pernah menyentuh klaim versi. Dengan `-- --check`, proses ini tidak menulis apa pun dan keluar dengan kode 1 jika ada file yang akan berubah atau nilai terkelola memerlukan pengeditan manual (keduanya dicantumkan); keluar dengan kode 2 jika terjadi kegagalan infrastruktur. `--json` mencetak hasil sebagai JSON. Langkah `docker-pulls` menjumlahkan jumlah pull dari `diegosouzapw/omniroute` dan `cheaperinference/omniroute` di Docker Hub dan menulis badge berformat ke `docs/badges/docker-pulls.json`. Langkah tersebut dilewati dalam `--check`, dan proses refresh tetap berlanjut dengan file badge yang ada jika permintaan ke Docker Hub gagal.
- `docs/reference/derived-facts.json` adalah snapshot fakta yang digunakan refresh terakhir. Hanya proses refresh yang menulisnya. Generator SVG README membacanya, dan pengujian unit pada waktu PR membandingkan docs yang di-commit serta file yang dihasilkan dengannya — tidak pernah dengan kode live. Satu-satunya perbandingan live dalam rangkaian pengujian adalah "refresh rilis menutup siklus" di
  `tests/unit/check-docs-counts-sync.test.ts`: dengan fakta live, rencana penulisan ulang refresh yang diterapkan dalam memori tidak menyisakan drift STRICT yang tidak dilaporkan, dan perencanaan ulang tidak mengubah apa pun.

Untuk mereproduksinya secara lokal (proses lokal secara default menggunakan `release`):

```bash
npm run check:docs-counts                                       # rilis: ketat, fakta live
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # apa yang menjadi penilaian PR fitur
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # apa yang akan ditulis ulang oleh rilis
```

Tanpa base yang dapat diselesaikan (tidak ada `BASE_SHA`/`BASE_REF`, dan tidak ada `origin/release/v<version>` lokal), proses lokal
`pr` mencetak peringatan dan melewati diff, bukan gagal.

### Tugas: `i18n-ui-coverage`

| Skrip                             | Memvalidasi                                                                                                                                                                                                                       | Memblokir            |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `check-ui-keys-coverage` (inline) | Cakupan kunci i18n UI ≥ 65%                                                                                                                                                                                                       | Ya (kedua mode)      |
| `check:ui-icu`                    | Setiap pesan dari setiap katalog UI berhasil dikompilasi dengan `IntlMessageFormat`                                                                                                                                               | Ya (kedua mode)      |
| `check-ui-value-drift` (inline)   | **Nilai** bahasa Inggris yang ditulis ulang tidak meninggalkan terjemahan lama                                                                                                                                                    | Ya (mode rilis saja) |
| `check-new-key-coverage` (inline) | Kunci bahasa Inggris **baru** diterjemahkan di setiap locale — penanda `__MISSING__:` ditolak                                                                                                                                     | Ya (mode rilis saja) |
| `check-key-completeness` (inline) | Setiap katalog UI (dan, dengan `--catalog=cli`, setiap katalog CLI) memiliki kumpulan kunci yang sama persis dengan `en.json`; dalam mode `pr`, setiap katalog yang diubah PR dibandingkan dengan dirinya sendiri pada merge base | Ya (kedua mode)      |
| `check-translation-ratio`         | Rasio terjemahan nyata per locale (identik dengan bahasa Inggris / placeholder / yang hilang di luar allowlist) tidak boleh melebihi `config/quality/i18n-translation-baseline.json` + kelonggaran                                | Ya (mode rilis saja) |

Memerlukan `fetch-depth: 0` — gate value-drift membandingkan `en.json` dengan merge base.

**Dua mode (sejak 2026-11-13).** PR fitur menambahkan atau menulis ulang kunci di `en.json` (dan
`bin/cli/locales/en.json`) serta tidak mengubah locale lain; `check:pr-derived-paths` (job
`pr-test-policy`, family `config/quality/derived-paths/translation.json`) gagal jika PR fitur
melakukannya. Locale lain diselesaikan sekali per rilis oleh `release:refresh-derived`, yang
memanggil `syncUiKeys()` di `scripts/i18n/sync-ui-keys.mjs` (menambahkan kunci yang hilang,
menghapus kunci yang dihapus, menandai terjemahan bahasa Inggris yang ditulis ulang dengan
`rewrittenSinceRef`, menerjemahkan), atau melalui gelombang penerjemahan. Gate membaca mode dari
`scripts/check/lib/gateMode.mjs`: dalam mode `pr` (PR fitur,
`merge_group`, `omni-queue/**`) gate mode rilis di atas mencetak `SKIP reason=pr-mode` dan keluar
dengan kode 0; dalam mode `release` (PR rilis, push ke `main`, `workflow_dispatch`, proses lokal)
gate tersebut tetap ketat seperti sebelumnya, dan pada PR rilis gate yang memperhatikan diff
mendapatkan `BASE_REF=origin/main`, sehingga menilai setiap kunci yang ditambahkan atau ditulis
ulang oleh siklus tersebut. Pratinjau hasil PR fitur secara lokal dengan
`--mode=pr`.

PR yang masih mengubah katalog locale dalam mode `pr` (gelombang penerjemahan, refresh rilis,
perbaikan khusus terjemahan) tidak dilewati: `check-key-completeness` menilai setiap katalog yang
diubah terhadap katalog yang sama pada merge base (`scripts/i18n/lib/touched-catalogs.mjs`) dan
gagal jika ada kunci yang hilang dari katalog, kunci yang tidak ada di `en.json`, terjemahan nyata
yang berubah menjadi penanda `__MISSING__:` atau menjadi teks bahasa Inggris, atau nilai yang tidak
lagi menginterpolasikan placeholder/tag dari string bahasa Inggris yang tidak diubah oleh PR.
Katalog baru dalam PR harus memiliki seluruh kumpulan kunci `en.json`. Ini mencakup, untuk
katalog yang diubah PR, hal-hal yang akan dilihat oleh gate rasio dan paritas CLI.

Pengujian unit paritas locale (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) mengikuti mode yang sama melalui `tests/_helpers/localeParityMode.ts`: dalam
mode `pr`, pengujian tersebut melewati assertion paritas kunci dan menyerahkan kepada refresh rilis
paritas placeholder untuk kunci yang bahasa Inggrisnya berubah sejak merge base (setiap kunci ketika
checkout dangkal job pengujian unit tidak dapat membacanya). Helper tersebut adalah satu-satunya
skip bersyarat mode yang disahkan:
`check:test-masking` menghitung `.skip(` dan `{ skip: true }` tetapi tidak menghitung
`{ skip: "<reason>" }` yang dikembalikannya, sehingga `tests/unit/locale-parity-mode.test.ts` menetapkan daftar
pengujian yang diizinkan untuk menggunakannya — penambahan satu pengujian merupakan perubahan yang
harus ditinjau pada daftar tersebut.

#### `check-ui-value-drift` — gate terjemahan lama

Menangkap satu regresi i18n yang secara struktural tidak dapat dilihat oleh gate lainnya: nilai bahasa
Inggris ditulis ulang dan terjemahan yang berasal dari bahasa Inggris _sebelumnya_ tetap tertinggal,
sehingga pengguna non-Inggris terus membaca teks yang terdengar meyakinkan tetapi kini keliru.

Fitur ini benar-benar telah dirilis. `oauthModal.googleOAuthWarning` ditulis ulang ketika helper
login Antigravity diperkenalkan (#5203); **39 dari 43 locale** tetap menampilkan teks yang memberi tahu
operator untuk "menyalin URL lengkap dan menempelkannya di bawah" — alur yang tidak dapat diselesaikan
untuk penyedia tersebut. Masalah ini tidak diketahui hingga #8463 karena:

- `sync-ui-keys` hanya mengisi kunci yang **tidak ada**, tidak pernah kunci yang **sudah lama**;
- `check-ui-keys-coverage` menghitung _keberadaan_ kunci, sehingga terjemahan lama tetap dianggap tercakup;
- `check-translation-drift` melacak cerminan dokumentasi `docs/i18n/<locale>/**.md` —
  skrip tersebut tidak pernah membaca `src/i18n/messages/*.json`. Skrip ini berjalan dalam job
  `docs-sync-strict`: bersifat informatif pada PR, ketat pada push dan proses nightly; gelombang
  penerjemahan menyegarkan cerminan tersebut, bukan PR fitur.

**Sadar-diff, bukan berbasis baseline.** Ini membandingkan `en.json` pada merge base dengan
working tree; untuk setiap kunci yang nilai bahasa Inggrisnya berubah, locale apa pun yang masih
memiliki terjemahan yang belum disentuh dianggap usang. Ini sengaja **membekukan utang yang sudah
ada sebelumnya** — diff tidak dapat mengungkap dari bahasa Inggris lama mana terjemahan yang telah
lama ada berasal, sehingga gate hanya menilai hal-hal yang disentuh oleh perubahan saat ini.
Alternatifnya (baseline hash per kunci) akan memerlukan file hasil generate sekitar 600 KB, 3×
baseline terbesar yang ada, dan berubah-ubah pada setiap PR i18n.

Dua cara untuk memenuhinya:

1. perbarui terjemahan yang terdampak, atau
2. tetapkan nilainya ke `__MISSING__:<new english>` — runtime kemudian menyajikan bahasa Inggris
   yang telah diperbaiki (`src/i18n/request.ts::deepMergeFallback`, #7258) dan kunci tersebut
   masuk antrean untuk diterjemahkan.

Jika **makna** string berubah, utamakan **mengganti nama kunci**: kunci baru tidak dapat mewarisi
terjemahan yang sudah usang. Itulah pola yang digunakan #8463.

```bash
npm run i18n:check-value-drift          # ketat (yang dijalankan CI)
npm run i18n:check-value-drift:warn     # hanya melaporkan
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Keluar dengan kode 0 dan `SKIP reason=base-unresolved` ketika katalog base tidak dapat dibaca
(clone dangkal tanpa base ref), sama seperti `check-openapi-breaking`. Hanya mode rilis: PR fitur
menulis ulang bahasa Inggris lalu berhenti; penyegaran rilis menandai terjemahan yang ditinggalkan
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, menggunakan
`findStaleTranslations` yang sama).

### Pekerjaan: `i18n`

Matriks validasi i18n lengkap (satu pekerjaan per locale). Seluruh pekerjaan bersifat informatif.

| Skrip                           | Memvalidasi                       | Memblokir                                                         |
| ------------------------------- | --------------------------------- | ----------------------------------------------------------------- |
| `validate_translation.py quick` | Kelengkapan terjemahan per locale | **Informatif** (`continue-on-error: true` pada seluruh pekerjaan) |

### Pekerjaan: `pr-test-policy`

Berjalan hanya pada pull request.

| Skrip                  | Memvalidasi                                                                                                                                             | Memblokir |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `check:pr-test-policy` | PR yang mengubah kode produksi di `src/`, `open-sse/`, `electron/`, atau `bin/` harus menyertakan atau memperbarui pengujian (Aturan Keras #8)          | Ya        |
| `check:test-masking`   | File pengujian yang diubah tidak mengurangi jumlah assert bersih atau menambahkan tautologi `assert.ok(true)`                                           | Ya        |
| `check:pr-evidence`    | Isi PR mencantumkan bukti pengujian/VPS untuk perubahan tersebut (menerapkan Aturan Keras #18 dengan mencari teks pada prosa PR — rapuh, lihat Backlog) | Ya        |

### Pekerjaan: `test-vitest`

Berjalan setelah `build`. Memblokir merge jika gagal.

| Suite            | Memvalidasi                                             | Memblokir                                                                                                                                          |
| ---------------- | ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | Server MCP (110 alat), autoCombo, cache — runner vitest | Ya                                                                                                                                                 |
| `test:vitest:ui` | Pengujian komponen UI — runner vitest                   | **Memblokir** — kegagalan yang sudah ada sebelumnya secara eksplisit dikecualikan dalam `vitest.config.ts`; kegagalan baru membuat pekerjaan gagal |

### Pekerjaan: `test-doc-pinned`

Berjalan pada pull request tanpa kode yang mengubah dokumen atau katalog pesan
(`code != 'true'` dan `docs == 'true'` atau `i18n == 'true'`). Memblokir merge jika gagal
(kondisi penerimaan `pr-without-code`, yang mencerminkan `if` pekerjaan tersebut).

PR semacam itu melewati pekerjaan unit, Vitest, dan integrasi, tetapi beberapa pengujian membaca
dokumen atau katalog sebagai file (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Hingga 2026-11-28, pengujian tersebut hanya berjalan dalam batch
omni-queue, sehingga PR dokumen yang merusak salah satunya membuat seluruh batch berstatus merah.

| Skrip                                         | Fungsinya                                                                                                                                                          |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `scripts/quality/select-doc-pinned-tests.mjs` | Mencantumkan file pengujian terlacak yang menyebut dokumen atau katalog yang diubah, atau direktori yang memuatnya                                                 |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Menjalankan daftar tersebut dengan perintah dari `test:unit:ci:shard`, `test:integration:ci`, `test:vitest`, dan `test:vitest:ui`, yang dibaca dari `package.json` |

File yang diubah dibaca dari merge commit pull request, parent pertama terhadap merge
(`git diff --name-only --no-renames HEAD^1 HEAD`): hal-hal yang diubah PR di atas tip base,
dengan kedua path untuk sebuah rename. Pekerjaan ini tidak memberi nama SHA event dan tidak
melakukan fetch apa pun, serta gagal jika checkout bukan merge dua-parent.

Sebuah pengujian menyebut file melalui literal path, melalui import (relatif, atau melalui alias
`@/` dan `@omniroute/open-sse/`), atau melalui template dengan interpolasi, yang direktori
statisnya dihitung (`docs/i18n/${locale}/...` menyebut `docs/i18n`). Satu tingkat helper diikuti:
modul non-pengujian di bawah `tests/` atau `scripts/` yang menyebut file yang diubah akan
mem-pin setiap pengujian yang mengimpornya atau menyebut path-nya. Seleksi ini memilih untuk
menjalankan pengujian bila ada keraguan. File yang tidak dikumpulkan oleh suite mana pun dalam
pekerjaan ini (spesifikasi e2e, pengujian subpaket) dicantumkan dalam ringkasan pekerjaan dan
tidak dijalankan.

Pilihan kosong mengakhiri pekerjaan sebelum instalasi apa pun. Dengan kode di diff, pekerjaan akan melewati: pekerjaan
unit, Vitest, dan integrasi menjalankan semua pengujian.

Hal-hal yang masih tidak dapat dilihat oleh pilihan tersebut, sehingga tetap hanya dijalankan dalam batch:

- dokumen yang dicapai melalui dua modul pembantu atau lebih (pembantu dari pembantu);
- dokumen yang dibaca oleh skrip yang dijalankan oleh pengujian tanpa menyebutkan jalur skrip tersebut sebagai literal,
  atau oleh modul di bawah `src/` atau `open-sse/` yang diimpor oleh pengujian.

### Alur kerja malam hari (terjadwal, bersifat advisori)

Ini dijalankan berdasarkan jadwal cron (dan `workflow_dispatch`), tidak pernah pada PR. Semuanya bersifat advisori.

| Alur kerja             | Memvalidasi                                                                                                                                                                    | Pemblokiran  |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------ |
| `nightly-property`     | pengujian properti fast-check dengan seed acak + jumlah eksekusi tinggi                                                                                                        | **Advisori** |
| `nightly-resilience`   | gate pertumbuhan heap, injeksi kesalahan chaos, pemuatan/soak k6                                                                                                               | **Advisori** |
| `nightly-llm-security` | guard injeksi promptfoo (mode blokir) + probe garak (dilewati tanpa secret penyedia)                                                                                           | **Advisori** |
| `nightly-schemathesis` | fuzzing kontrak OpenAPI (schemathesis) terhadap OmniRoute aktif menggunakan `docs/openapi.yaml` — menampilkan pelanggaran spesifikasi / 500 yang tidak ditangani (Tahap 8 B.4) | **Advisori** |
| `nightly-mutation`     | skor pengujian mutasi Stryker pada lane unit cepat — mutan yang bertahan menampilkan assert yang lemah                                                                         | **Advisori** |
| `nightly-compat`       | matriks kompatibilitas engine Node pada rentang `engines.node` yang didukung                                                                                                   | **Advisori** |

Baseline performa (heap, TTFB, waktu build) dicatat, bukan dijadikan gate: lihat [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Fase kecepatan (30-08-2026 → v4.0 LTS): setiap garis dasar dilonggarkan sebesar 20%

Keputusan pemilik (30-08-2026): hingga modularisasi v4.0, kecepatan pengiriman lebih penting daripada menahan batas utang. Setiap** numerik** garis dasar ratchet dilonggarkan sebesar 20% dalam satu lintasan yang dapat diaudit, dan fase tersebut dinyatakan dalam `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Apa yang berubah                                                                                                                                                                                                                                                | Di mana                                                                                                |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — jumlah yang lebih rendah adalah yang lebih baik × 1.2, persentase yang lebih tinggi adalah yang lebih baik ÷ 1.2 (cakupan minimum 60 dipertahankan, `eslintErrors` tetap 0, `eslintWarnings` 0 → 20% dari jumlah penindasan yang dibekukan) | `quality-baseline.json` (daftar catatan `_relax_velocity_2026_08_30` setiap sebelum → setelah)         |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                                                                | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, setiap batas baris `frozen[*]` / `testFrozen[*]` × 1.2                                                                                                                                                                                        | `file-size-baseline.json`                                                                              |
| per file / per kode TS dihitung × 1.2                                                                                                                                                                                                                           | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                                                                             | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` menjadi penasihat sementara `_policy.requireTighten === false`                                                                                                                                                                              | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| `bank-ratchet-shrinks` malam berhenti (itu akan mengurangi penyusutan yang diukur dan membatalkan ruang kepala)                                                                                                                                                 | `.github/workflows/nightly-release-green.yml`                                                          |

Daftar yang diizinkan (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) adalah** bukan** anggaran dan tidak tersentuh. gerbang kebijakan Pass/fail (rahasia, aturan SQL, kontrak docs/env, paritas i18n, pengujian unit) tidak berubah — pengujian merah masih merupakan pengujian merah.

**perkakas**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — relaksasi sekali pakai (`scripts/quality/relax-baselines.mjs`); menolak untuk berjalan dua kali dengan catatan yang sama.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — mengukur setiap gerbang numerik seperti yang dilakukan CI dan mencetak sisa ruang kepala per gerbang (`scripts/quality/baseline-headroom.mjs`). Pekerjaan `baseline-headroom` malam hari menerbitkan tabel dalam ringkasan eksekusi alur kerja dan mengunggah laporan JSON/Markdown sebagai `baseline-headroom-<run_id>`, yang disimpan selama 90 hari. Baris peringatan dan kritis mengidentifikasi gerbang dalam 10% dari batasnya atau sudah melewatinya. Tinjau laporan-laporan ini sebagai peringatan dini atas penggunaan anggaran; periksa catatan `_rebaseline_*` gerbang yang melanggar. Pekerjaan tersebut tidak lagi menimbulkan atau memperbarui masalah permanen; #12149 mempertahankan riwayat laporan sebelumnya.

**Mode kode baru (Clean-as-You-Code) — sejak 30-08-2026, PR jalur cepat saja**

Pada acara `pull_request` `quality.yml` meneruskan `--base-ref <PR base SHA>` ke `check:file-size`, `check:complexity-ratchets` dan `check:dead-code`. Untuk `check:complexity-ratchets` dan `check:dead-code` gerbang membandingkan HEAD dengan basis gabungan** terbatas pada file yang disentuh PR** (`scripts/check/newCodeMode.mjs`: basis gabungan diwujudkan dalam `git worktree` sekali pakai, ESLint/knip dijalankan di sana dan di HEAD, jumlah per file berbeda):

- **pemblokiran** — PR menambahkan pelanggaran cyclomatic/cognitive atau ekspor mati dalam file yang diubah (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` di log);
- **penasehat** — total global vs. baseline yang dibekukan. Penyimpangan yang diwarisi tidak pernah menghilangkan PR yang tidak bersalah; penyimpangan tersebut dibekukan kembali pada rekonsiliasi rilis dan diawasi oleh pekerjaan ruang kepala.

`check:file-size` menggunakan referensi dasar dengan ketentuannya sendiri (`scripts/check/check-file-size.mjs`, #8522): ia memeriksa setiap sumber dan file pengujian di pohon, membaca jumlah baris masing-masing di basis PR dengan `git show`, dan menggagalkan file hanya ketika file tersebut tumbuh melewati batas yang lebih besar dari batas dasar (`frozen` / `testFrozen`, atau `cap` / `testCap` untuk file di luar garis dasar) dan ukuran dasarnya. Oleh karena itu, file yang sudah melayang di pangkalan tidak pernah mengubah PR yang tidak bersalah.

`check:boundary:ratchet` menerapkan aturan yang sama pada nomor tunggalnya (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): pada peristiwa PR baik gerbang cepat `quality.yml` maupun tugas lint `ci.yml` melewati basis PR SHA, penerapan dasar diukur dari ekspor `git archive`, dan PR hanya gagal bila jumlah tepi `open-sse → src` melebihi jumlah `metrics.boundaryOpenSseToSrc` dan jumlah dasar yang lebih besar. Penyimpangan dasar di atas langit-langit dilaporkan (`base drift herdado`) tetapi tidak pernah memberikan warna merah pada PR yang tidak bersalah; push → main mempertahankan batas tertinggi, dan basis yang tidak dapat diselesaikan SHA kembali ke sana dengan peringatan. Pada kegagalan relatif, gerbang mencantumkan hingga sepuluh tepi impor yang tidak ada di pangkalan sebagai `[boundary] new edge: <from> → <to>` sebelum putusan dan melaporkan berapa banyak tepi yang dihilangkan. Dalam Tindakan GitHub, setiap tepi yang terdaftar juga menghasilkan anotasi kesalahan, ditautkan ke file yang diimpor ketika jalurnya sesuai dengan batas tampilan 200 karakter dan tidak berisi penanda perintah alur kerja `##[` yang lama.

Kandidat omni-antrean (dorongan ke `omni-queue/**`, lihat [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) mendapat perlakuan yang sama seperti permintaan tarik: kedua alur kerja meneruskan basis kandidat (`needs.changes.outputs.candidateBase`) sebagai `--base-ref`, dan `check:ts7-diagnostics-ratchet` juga menentangnya. Untuk dua gerbang kode baru, basis perbandingannya adalah SHA itu sendiri, bukan induk pertama dari komit gabungan teratas, sehingga setiap permintaan penarikan dari batch akan dinilai.

`workflow_dispatch` berjalan, sapuan hijau rilis dan pekerjaan ruang kepala malam tidak memiliki dasar PR dan mempertahankan perbandingan absolut (global). Cakupan, duplikasi, dan cakupan jenis tetap bersifat global untuk saat ini (alat mereka tidak menghasilkan perbedaan per file dengan harga murah) — kandidat untuk perlakuan yang sama.

**Menutup fase di v4.0 (LTS = lebih ketat dari sebelumnya, bukan "kembali normal")**

1. Pada tip `release/v4.0.0` murni: `npm run quality:headroom --json` sebagai catatan, lalu `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, setiap `--update` — gerbang typecheck setiap garis dasar turun ke nilai yang diukur.
2. Hapus `_policy` dari `quality-baseline.json` (persenjatai kembali `--require-tighten` dan nightly banking), pulihkan `THRESHOLD = 36` (atau lebih tinggi) di `check-openapi-coverage.mjs`.
3. Kencangkan melebihi ukuran ketika modularisasi membuahkan hasil: ukuran file `cap` kembali ke 1000 (atau 800), cakupan minimum + 5, ekspor mati 0 untuk paket termodulasi.

## Baseline Ratchet (`quality-baseline.json`)

Mesin ratchet (`scripts/quality/check-quality-ratchet.mjs`) membaca `quality-baseline.json`
dan membandingkannya dengan `quality-metrics.json` yang baru dikumpulkan. Metrik apa pun yang mengalami regresi
melampaui epsilon-nya akan menggagalkan build. Di `ci.yml`, mesin ini berjalan dua kali, pada irisan baseline yang
saling terpisah: `--only coverage.` di `test-coverage` dan `--except coverage.` di `quality-gate` (lihat
[Ratchet coverage berjalan di `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Metrik yang saat ini dilacak:

| Metrik                | Arah   | Makna                                          |
| --------------------- | ------ | ---------------------------------------------- |
| `eslintWarnings`      | `down` | Jumlah peringatan ESLint tidak boleh bertambah |
| `coverage.statements` | `up`   | Coverage statement tidak boleh turun           |
| `coverage.lines`      | `up`   | Coverage baris tidak boleh turun               |
| `coverage.functions`  | `up`   | Coverage fungsi tidak boleh turun              |
| `coverage.branches`   | `up`   | Coverage cabang tidak boleh turun              |

Untuk memperbarui baseline setelah ada peningkatan yang nyata:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Flag `--update` menulis nilai yang diukur saat ini ke dalam `quality-baseline.json`.
Membukukan peningkatan adalah pekerjaan rilis/nightly, bukan pekerjaan PR fitur: `--require-tighten`
(Fase 6A.5) hanya menggagalkan peningkatan yang belum dibukukan dalam mode rilis (push, schedule, PR rilis,
atau proses lokal). Dalam PR fitur (mode gate `pr`), flag ini menampilkan peningkatan sebagai informasi
dan tetap berhasil; regresi akan gagal dalam kedua mode tersebut. Selama fase velocity, flag ini bersifat
advisory di semua tempat (`_policy.requireTighten: false`). Lihat
[File yang dihasilkan dan baseline turunan](#generated-files-and-derived-baselines-written-at-release).

### Ratchet CodeQL: frekuensi penyegaran dan pemicu manual

**Cakupan.** Pada pull request (`CODEQL_RATCHET_SCOPE: auto` di `ci.yml` → `quality-gate` dan
`quality.yml` → `lint-guard`), gate menilai hal yang diperkenalkan oleh PR: alert CodeQL terbuka dari analisis
PR itu sendiri (`refs/pull/N/head`, pada commit head) yang nomor alert-nya tidak terbuka pada branch dasar.
Gate hanya gagal ketika PR memperkenalkan setidaknya satu alert dan jumlah dasar ditambah alert yang diperkenalkan
melewati `metrics.codeqlAlerts.value`. Gate menunggu hingga `CODEQL_RATCHET_WAIT_SECONDS` (900 di kedua workflow;
`--wait` mengungguli nilai tersebut), dengan polling setiap 60 detik, untuk analisis head. Kesalahan 5xx dicoba
kembali satu kali. Jika tidak ada analisis, atau terjadi kesalahan API lainnya, gate kembali ke cakupan rilis
di bawah ini dan menyatakannya di log. Ketika jumlah dasar sudah melewati batas, cakupan PR menampilkan anotasi
`::warning` ("release over the CodeQL ceiling: N > M") pada pemeriksaan PR tanpa menggagalkan PR. Reproduksi
hasil PR secara lokal dengan
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Tempat cakupan rilis memblokir.** Cakupan rilis menghitung alert terbuka pada branch default terhadap batas.
Cakupan ini hanya memblokir push ke `main`: `ci.yml` dan `quality.yml` hanya berjalan saat push ke `main` dan
`omni-queue/**`, langkah tersebut menggunakan `continue-on-error` pada kandidat omni-queue, dan Release-Green
mencatatnya sebagai item DRIFT, yang tidak pernah membuka base-red. Jadi sebelum `main`, rilis yang melewati batas
tidak memblokir apa pun: dua PR yang masing-masing menambahkan satu alert ke dasar berjumlah 5 sama-sama berhasil,
dan rilis mencapai 7 tanpa pemeriksaan merah, hanya anotasi `::warning` pada PR berikutnya. Opsi opt-in
`validate-release-green.mjs --codeql-hard` (secara default nonaktif; bergantung pada keputusan pemilik) membuat
jumlah terukur yang melewati batas menjadi HARD, sehingga membuka issue base-red yang menahan merge. Pengukuran
yang dilewati tetap menjadi DRIFT. Mengaktifkannya di `nightly-release-green.yml` juga memerlukan
`security-events: read` dan `GH_TOKEN` pada langkah validasi. Tanpa keduanya, ratchet dilewati dan item melaporkan
"tidak diukur".

Cakupan rilis membaca **keadaan repo, yang disegarkan berdasarkan jadwal — bukan per PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` melaporkan
`state: configured`, `schedule: weekly`: pemindaian default-setup GitHub, bukan analisis per push.
Konsekuensinya: setelah PR yang MEMPERBAIKI alert di-merge, cakupan rilis terus membaca jumlah lama yang lebih tinggi
hingga pemindaian terjadwal berikutnya berjalan. PR yang terbuka dinilai dalam cakupan PR, sehingga jumlah rilis
yang kedaluwarsa tidak lagi membuatnya berstatus merah.

**Penyegaran manual**: `gh workflow run codeql.yml --ref release/vX.Y.Z` menjalankan ulang
analisis dan memublikasikan ulang alert dalam hitungan menit. Baca `.github/workflows/codeql.yml`
terlebih dahulu — header-nya menjelaskan bahwa workflow tersebut hanya menggunakan `workflow_dispatch`
**karena berkonflik dengan "default setup" GitHub** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Memulihkan pemicu `push`/`pull_request`/
`schedule` memerlukan **tindakan pemilik terlebih dahulu**: Settings → Code security →
CodeQL: Default → Advanced. Jangan menambahkan pemicu `schedule:` tanpa pengalihan tersebut — pemicu itu
hanya akan menghasilkan proses yang gagal.

**Perketat baseline setelah jumlahnya turun** — `node scripts/check/check-codeql-ratchet.mjs
--update` menulis jumlah terukur baru ke dalam `quality-baseline.json` →
`metrics.codeqlAlerts.value`, sehingga ratchet tidak diam-diam mengizinkan regresi kembali
ke batas lama. Contoh yang sudah dikerjakan (2026-09-02/03): PR #12502 memperbaiki 7 alert nyata
(13 → 6 yang terukur dan terbuka); PR #12530 memperketat baseline beku dari 11 → 6 agar sesuai; 6 yang tersisa
kemudian ditutup dengan justifikasi per-alert hingga jumlah yang terbuka menjadi 0.

**Penutupan alert adalah keputusan operator (Aturan Keras #14)** — jangan pernah menutup alert CodeQL
tanpa mencatat justifikasi teknis dalam komentar penutupan: `won't fix` untuk persyaratan protokol upstream,
`used in tests` untuk fixture pengujian, `false positive` untuk sanitizer yang tidak dapat dilihat CodeQL
(contoh sebelumnya: `docs/security/ERROR_SANITIZATION.md`).

---

## Kebijakan Percobaan Ulang Pengujian (WS5.4, v3.8.49)

Percobaan ulang berlaku per runner, tidak pernah sebagai percobaan ulang global — percobaan ulang menyeluruh mengubah regresi nyata
menjadi flake yang tidak terlihat:

| Runner           | Kebijakan                                                                                                                                             | Alasan                                                                                                                                     |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Playwright (e2e) | `retries: 2` di CI saja, dengan `trace: on-first-retry`                                                                                               | Waktu browser/jaringan memang nondeterministik; percobaan ulang apa pun dengan trace mengubah flake menjadi artefak yang dapat didiagnosis |
| Vitest           | TANPA percobaan ulang global. Pengujian yang terbukti flake mendapat percobaan ulang eksplisit per pengujian (terlihat dalam diff, ditinjau dalam PR) | Menjaga daftar karantina di repositori, tidak pernah tersembunyi                                                                           |
| node:test (unit) | TANPA percobaan ulang, selamanya                                                                                                                      | Pengujian unit yang flake adalah bug dalam pengujian — perbaiki, jangan jalankan ulang secara acak                                         |

SLO target setelah telemetri flake tersedia (WS5.2/5.3): tingkat flake <1% per pengujian
(ambang "perbaiki sekarang"), tingkat kelulusan ≥95% per pipeline. Nilai referensi industri —
kalibrasikan ulang berdasarkan pengukuran kita sendiri.

## Penyimpangan Ratchet pada Tingkat Rilis (WS5.5, v3.8.49)

Ketika sebuah ratchet (ukuran file, kompleksitas, peringatan eslint) mengalami regresi pada tip rilis MURNI
— yaitu KOMBINASI merge menyebabkannya mengalami regresi, dan tidak ada satu PR pun yang dapat mereproduksi
regresi tersebut pada branch-nya sendiri — perbaikannya menjadi tanggung jawab **release captain, satu kali, pada
branch rilis**: utamakan ekstraksi/refaktor; lakukan rebaseline hanya dengan entri justifikasi yang
terdokumentasi. Jangan pernah membebankan penyimpangan kombinasi kepada PR kontributor, dan jangan pernah
melakukan rebaseline per PR (hal itu menyembunyikan regresi nyata). Bedakan penyebabnya terlebih dahulu: reproduksi
status merah terhadap tip murni dalam probe worktree sebelum menganggap PR Anda sebagai penyebabnya.

## File yang dibuat dan baseline turunan (ditulis saat rilis)

Rencana 2026-11-13 ("angka dan teks turunan hanya diselesaikan saat rilis"): sebuah PR fitur mengubah
**sumber** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, katalog skill, katalog free-tier, serta
spesifikasi e2e baru. PR tersebut tidak membuat ulang file yang dihitung dari sumber itu, dan tidak
memasukkan peningkatan terukur ke dalam baseline. File-file tersebut ditulis ulang sekali, oleh
refresh rilis (`release:refresh-derived`) atau oleh PR refresh malam. Sebelumnya, setiap PR saudara
membawa salinan hasil regenerasinya sendiri dan berkonflik dengan merge berikutnya (2026-11-13: 30 dari 321
PR terbuka menulis ulang `PROVIDER_REFERENCE.md`, 26–28 menulis ulang diagram README).

**Guard.** `check:pr-derived-paths` (job `pr-test-policy`) menggagalkan PR fitur yang menyentuh
file dari suatu keluarga di `config/quality/derived-paths/`:

| Keluarga    | File                                                                                                                                                                                                                                                         | Ditulis ulang oleh                                                                                                                                                                     |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; dua belas SVG README yang dibuat; `skills/*/references/**`; file `SKILL.md` yang tidak memiliki blok kustom | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (malam), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                            | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                   |

Writer (`release/v*`, `chore/derived-*`, dan `chore/bank-ratchet-*` untuk baseline) dikecualikan; demikian pula
PR yang hanya mengubah satu keluarga beserta pendampingnya (untuk `generated`: skrip generator, pengujiannya,
input agent-skill — `src/shared/constants/agentSkills.ts`, dokumentasi `skills/**` yang ditulis tangan,
`docs/openapi.yaml` — dan `changelog.d/**`), misalnya perubahan tata letak hero beserta SVG hasil regenerasinya,
atau perbaikan skill yang pengujiannya membaca file `SKILL.md` hasil regenerasi. `SKILL.md` dengan blok
`<!-- skill:custom-start -->` yang ditulis tangan tidak termasuk dalam keluarga tersebut: blok kustomnya tetap
dapat diedit di samping fitur.

Pembersihan orphan juga tidak dinilai berdasarkan keluarga: PR dapat menghapus
`docs/i18n/<locale>/<doc>` ketika merge base memiliki mirror tersebut dan `<doc>` sudah tidak ada di head PR,
serta dapat mengedit `.i18n-state.json` hanya untuk menghapus dokumen tersebut dari `sources`. Guard mencantumkan
file-file tersebut di bawah `orphan-cleanup`. Menghapus mirror dokumen yang masih ada tetap merupakan pelanggaran:
tidak ada pipeline lain yang melacak status tersebut, dan mirror `llm.txt` serta `CHANGELOG.md` memiliki writer
masing-masing.

**Pemeriksaan, berdasarkan mode gate** (`scripts/check/lib/gateMode.mjs`; helper
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                                              | `pr` (feature PR, queue batch)                                                                                                                                                                                                                            |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | setiap skill harus sama dengan output generator                                            | hanya skill yang teks hasil generate-nya (di luar blok khusus) atau `references/`-nya diedit oleh PR; selain itu `SKIP reason=pr-mode`                                                                                                                    |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | setiap SVG harus sama dengan generator-nya; setiap spesifikasi harus memiliki entri timing | hanya artefak yang diedit PR; sisanya `SKIP reason=pr-mode`; tanpa basis diff → setiap artefak dinilai (fail-closed)                                                                                                                                      |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | setiap SVG                                                                                 | hanya SVG yang diedit PR, saat basis berhasil di-resolve; checkout PR dangkal milik `test-unit` tidak memiliki basis, sehingga pengujian tersebut dilewati dengan `SKIP reason=base-unresolved` dan `check:generated-artifacts` menangani perbandingannya |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | setiap spesifikasi harus memiliki entri                                                    | aturan yang sama seperti pengujian SVG (spesifikasi baru berjalan dengan bobot median)                                                                                                                                                                    |
| `check-quality-ratchet.mjs --require-tighten`                               | peningkatan yang belum dibank gagal (kecuali `_policy`)                                    | peningkatan dilaporkan, tidak pernah menjadi kegagalan; regresi tetap gagal                                                                                                                                                                               |

Mode release mempertahankan hasil, kode keluar, dan pesan yang dimiliki pemeriksaan ini sebelum pemisahan; paling banyak
satu baris ditambahkan, yang menyebutkan mode yang telah di-resolve (`[agent-skills-sync] mode=release (auto: local run)`).
Pengujian dilewati melalui opsi `{ skip: releaseOnlyUnlessTouched(...) }` milik node:test, yang
dicantumkan `check:test-masking` dalam blok hanya-laporan (ini bukan `.skip(` maupun `{ skip: true }`, sehingga
tidak dihitung sebagai skip keras). `check:generated-artifacts` berjalan saat basis dapat di-resolve: job
`lint` (`fetch-depth: 0`), tepat setelah `check:agent-skills-sync`. Secara lokal,
`npm run check:generated-artifacts -- --mode=pr` menampilkan apa yang dinilai langkah tersebut pada PR. Pemeriksaan silang
total provider pada `check:docs-counts` ("Total referensi provider (doc vs modul live)") merupakan bagian dari
gate penghitungan dan mengikuti mode milik gate tersebut.

Sengaja tidak termasuk dalam suatu keluarga: file kebijakan yang ditentukan oleh manusia (`gate-manifest.json`, daftar yang diizinkan,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) dan batas maksimum yang
mungkin harus diedit bersama kode oleh feature PR (`quality-baseline.json` entri metrik, baseline
typecheck/ukuran file/kompleksitas, `eslint-suppressions.json` — dipangkas oleh proses ESLint
pre-commit ketika PR memperbaiki pelanggaran yang dibekukan). `src/i18n/routeNamespaces.generated.json` juga dibuat secara otomatis
tetapi tetap berada dalam feature PR: aplikasi mengimpornya saat runtime, sehingga tidak dapat menunggu penyegaran.

## Menyimpan Penurunan Ratchet — arah menurun (#8584)

Ratchet hanya setengah otomatis, dan bagian yang otomatis justru bagian yang salah. **Menaikkan** batas adalah
pengeditan JSON manual yang hanya memerlukan sepuluh detik dan merupakan cara tercepat untuk membuka blokir PR merah.
**Menurunkan** batas mengharuskan seseorang menjalankan `--update` dan melakukan commit atas hasilnya — dan sebelum
job `bank-ratchet-shrinks` tersedia, tidak ada workflow yang menjalankannya. Konsekuensi yang terukur
(2026-07-25): 18 file beku sudah berada pada atau di bawah batas 800 baris untuk file baru, dengan kondisi terburuk
sebesar 132× (`src/shared/validation/schemas.ts`, 19 baris dengan batas 2.523); ambang kompleksitas bergerak
`1794 → 2169` dalam ~37 catatan rebaseline dengan tepat satu penurunan (−1); dan "perketat melalui `--update` pada siklus berikutnya"
ditulis 31 kali dan dipatuhi satu kali. Batas yang bertahan lebih lama daripada kode yang menjadi dasar penetapannya secara diam-diam
mengubah setiap dekomposisi yang telah selesai menjadi jatah pertumbuhan bagi siapa pun yang mengedit file tersebut berikutnya.

`nightly-release-green.yml` → job **`bank-ratchet-shrinks`** menutup siklus tersebut:

|               |                                                                                                                     |
| ------------- | ------------------------------------------------------------------------------------------------------------------- |
| Berjalan pada | `schedule` (3×/hari) + `workflow_dispatch` — sengaja **bukan** `push`                                               |
| Mengukur      | `release/vX.Y.Z` tertinggi, dengan resolusi + pengaman injeksi yang sama seperti `release-green`                    |
| Menulis       | `check:file-size --update` dan `check:complexity-ratchets --update` (keduanya secara bawaan hanya dapat menurunkan) |
| Memverifikasi | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                            |
| Mengirim      | satu PR yang selalu mutakhir terhadap branch rilis — diperbarui secara paksa, tidak pernah menghasilkan spam        |

Penyimpanan dilakukan secara batch, bukan per push, karena tidak memiliki persyaratan latensi (penurunan yang
disimpan dalam waktu 8 jam tidak masalah), sedangkan eksekusi per merge akan membangun ulang branch PR berulang kali
selama kampanye merge dan menanggung biaya penelusuran ESLint penuh setiap kali. Deteksi tetap dilakukan saat
push (`release-green`); hanya penyimpanannya yang dilakukan secara batch.

### Verifikator keamanan

Job menulis ke baseline tanpa pengawasan, sehingga `verify-ratchet-bank.mjs` membuat hal tersebut
dapat diterima. Skrip ini membandingkan tree setelah `--update` dengan `HEAD` dan **membatalkan job
sebelum commit apa pun dibuat** — tanpa membuka PR — kecuali setiap perubahan merupakan salah satu dari:

- entri numerik `frozen` / `testFrozen` yang **diturunkan** atau **dihapus**
- `complexity-baseline.json` → `count` **diturunkan**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **diturunkan**

Perubahan lainnya akan gagal: menaikkan angka, menambahkan entri, mengubah `cap`/`testCap`, atau
menghapus/menulis ulang catatan `_rebaseline_*` (catatan tersebut merupakan jejak audit yang menjelaskan alasan setiap
ambang ditetapkan dan disimpan di dalam objek `frozen` yang sama dengan entri file).
Bot yang dapat menaikkan batas akan jauh lebih buruk daripada keadaan saat ini. Pengaman
regresi: `tests/unit/verify-ratchet-bank.test.ts`.

Job tersebut tidak pernah melakukan push ke `release/*` — manusia yang melakukan merge PR, sehingga pengukuran yang buruk
tidak dapat masuk tanpa peninjauan.

## Kebijakan Daftar yang Diizinkan

Setiap gerbang yang tidak dapat gagal pada pelanggaran yang sudah ada sebelumnya menggunakan daftar yang diizinkan (misalnya, `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Kebijakannya adalah:

**Perbaiki akar permasalahannya; gunakan daftar yang diizinkan hanya jika pelanggaran sudah ada sebelumnya dan tidak dapat diperbaiki di PR yang sama.**

Saat menambahkan entri ke daftar yang diizinkan:

1. Sertakan komentar dengan alasannya.
2. Referensikan masalah pelacakan (misalnya, `// #3498 — Phase 2 feature, not yet implemented`).
3. Hapus entri dalam PR yang sama yang memperbaiki pelanggaran — entri basi yang tidak lagi menekan pelanggaran aktif itu sendiri merupakan cacat (6A.3 penerapan basi akan menggagalkan gerbang pada entri daftar izin yatim piatu setelah diterapkan).

Melakukan** bukan** tambahkan entri daftar yang diizinkan untuk membuat tes lulus lebih cepat. Gerbang hijau dengan daftar izin yang terus bertambah menunjukkan kualitas yang salah.

### Ketika sebuah gerbang gagal di PR Anda

1. **Baca keluaran gerbang dengan cermat** — ini memberi tahu Anda file atau simbol mana yang melanggar aturan.
2. **Perbaiki pelanggarannya** — sebagian besar gerbang adalah pemeriksaan sistem file deterministik yang lolos segera setelah kodenya benar.
3. **Jika pelanggaran sudah ada sebelumnya** (yaitu, Anda tidak memperkenalkannya tetapi gerbang sekarang menutupinya): tambahkan entri daftar yang diizinkan dengan komentar pembenaran dan masalah pelacakan.
4. **Jika gerbangnya adalah ratchet** (cakupan, peringatan ESLint, duplikasi, kompleksitas): perubahan Anda memperburuk metrik. Perbaiki masalah mendasar, atau (jarang) jalankan `npm run quality:ratchet -- --update` jika perubahan disengaja dan degradasi metrik dapat diterima — tetapi dokumentasikan alasannya dalam deskripsi PR.
5. **Gerbang penasehat** (`continue-on-error: true`) adalah — informasional yang tidak memblokir penggabungan tetapi muncul di ringkasan CI. Perbaiki saja.

---

## Menambahkan Gate Baru

1. Buat `scripts/check/check-<name>.mjs` (atau `.ts`). Gate kebijakan keluar dengan kode 0/1.
   Gate bergaya ratchet mengeluarkan metrik ke `quality-metrics.json` melalui `collect-metrics.mjs`.
2. Tambahkan `"check:<name>": "node scripts/check/check-<name>.mjs"` ke `package.json`.
3. Hubungkan gate tersebut di `.github/workflows/ci.yml` pada job yang sesuai
   (kebijakan → `lint` atau `docs-sync-strict`; ratchet → `quality-gate`).
4. Jika gate memiliki allowlist, terapkan `reportStaleEntries()` dari
   `scripts/check/lib/allowlist.mjs` agar entri usang terdeteksi secara otomatis.
5. Tulis pengujian di `tests/unit/build/` yang mencakup logika deteksi gate.
6. Perbarui dokumen ini (tambahkan baris ke tabel job yang relevan).

---

## Peralatan agen: LSP-in-the-loop (opsional)

Selain gate CI, OmniRoute menyediakan scaffold `agent-lsp` yang **opsional**
(`.mcp.json` tingkat proyek, Fase 7 Tugas 15). Buat `.mcp.json`
untuk mengekspos server bahasa TypeScript kepada agen pengodean, sehingga agen menyelesaikan simbol /
diagnostik **sebelum** menulis kode — pendamping kompilasi-sebelum-klaim bagi
`typecheck:core` yang mengurangi kesalahan "simbol rekaan" dari sumbernya. Scaffold ini sengaja
tidak dimuat secara otomatis (Anda memilih dan memverifikasi jembatan MCP↔LSP); entri yang rusak hanya mencatat
kesalahan koneksi dan tidak pernah mengganggu sesi.

---

## Backlog Rasionalisasi (Tinjauan ROI — Fase 9 Gelombang 3)

Inventaris ini direkonsiliasi dengan `ci.yml` pada 2026-06-17 (versi sebelumnya tidak mencantumkan
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). Tinjauan ROI atas kumpulan yang telah direkonsiliasi
mengidentifikasi kandidat rasionalisasi berikut. **Penggabungan adalah perubahan CI mekanis; pembalikan/penghapusan adalah keputusan kebijakan yang diserahkan kepada operator.** Belum ada hal di bawah ini yang diterapkan.

**Juga belum didokumentasikan di atas** (advisori, sinyal rendah): job `docs-lint`
(markdownlint + Vale, seluruh job `continue-on-error`) dan workflow pemindai mandiri
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` ada di
`quality-baseline.json` tetapi tidak terhubung ke ratchet pemblokiran di `ci.yml` — metrik tersebut
saat ini tidak digunakan.

### Penggabungan / deduplikasi (mekanis, risiko lebih rendah)

Setiap kandidat divalidasi terhadap status gate aktif pada 2026-06-17 (percaya tetapi tetap verifikasi);
beberapa penggabungan yang tampak "jelas" ternyata menyembunyikan utang teknis dan **bukan** penggantian langsung yang bersih.

- **`check:docs-sync` berjalan dua kali** — secara mandiri di job `lint` dan lagi di dalam `check:docs-all` (`docs-sync-strict`) serta hook pre-commit husky. ✅ **SELESAI** — pemanggilan pada `lint` mandiri dihapus.
- **Pemindaian CVE** — ❌ **BUKAN penggabungan yang bersih.** `audit:deps` memblokir advisori berkeparahan tinggi dan kritis (pada proses yang bukan PR dan pada pull request yang mengubah manifes dependensi) serta audit yang tidak lengkap di kelima lockfile. `check:vuln-ratchet` (osv) gagal pada _regresi_ dibandingkan baseline yang disimpan di repositori dan menolak pengukuran yang hilang jika diwajibkan. Pertahankan keduanya untuk mempertahankan ambang keparahan npm yang tetap, tanda terima audit paket yang independen, dan pemeriksaan baseline OSV.

### Pengecualian advisori dependensi

`config/quality/dependency-audit-exceptions.json` menyimpan advisori yang dikesampingkan oleh `audit:deps` dan
`check:vuln-ratchet` selama perbaikan belum dapat diterapkan (`scripts/lib/dependency-audit-exceptions.mjs`).
Sebuah entri menyebut satu paket di bawah satu versi, ID GHSA yang dicakupnya, induk dev yang diizinkan
untuk memerlukannya, `expiresAt`, issue pelacakan, dan alasannya. Sebuah entri hanya berlaku selama:

- setiap salinan paket di bawah versi perbaikan dalam lockfile tersebut adalah `dev: true` dan hanya diperlukan oleh induk dev yang tercantum (jalur produksi menyebabkan gate gagal);
- advisori tercantum dan tidak kritis (advisori baru atau kritis tetap memblokir);
- entri belum kedaluwarsa, dan rilis terbaru dalam `retireWhenLatest` belum bergantung pada major yang telah diperbaiki.

Menambahkan atau memperpanjang entri adalah keputusan pemilik. Entri saat ini: `tar` di bawah 8.0.0 (#21921).

- **Deteksi siklus** — ✅ **SELESAI** (#15159 G-01/G-02). Teks lama di sini menyebut `check:cycles` sebagai gate "green, curated" dan membenarkan untuk mempertahankannya sebagai pemblokir karena `check:circular-deps` (dpdm) melaporkan 91 siklus. Status hijau tersebut adalah **status hijau palsu**: `check:cycles` memindai 5 subdirektori (450 file), hanya mencocokkan `import|export … from` statis, dan menghapus setiap penentu `@/` serta `@omniroute/open-sse/`, sehingga tidak dapat melihat siklus dynamic-import + alias yang mendominasi repositori. Telah diperbaiki: gate kini menelusuri `src` + `open-sse` (5023 file), mengumpulkan penentu dari AST TypeScript (sehingga `import("…")` dihitung dan `typeof import("…")` pada posisi tipe tidak dihitung), serta menyelesaikan `paths` tsconfig. Gate ini menemukan **14** siklus, bukan 0. Karena 14 siklus yang sudah ada sebelumnya tidak dapat diperbaiki dalam PR gate, `check:cycles` kini menjadi **ratchet** (`--ratchet`, batas `metrics.cycles.value = 14` di `quality-baseline.json`, `direction: down`) — gate memblokir setiap _regresi_ dan jumlahnya hanya boleh berkurang. CI menjalankan `npm run check:cycles:ratchet`. Pengurangan bertahap mengikuti **A-01**. `check:circular-deps` (dpdm) tetap bersifat advisori sebagai opini kedua yang lebih luas.
- **Kompleksitas** — ✅ **SELESAI** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): satu penelusuran ESLint, menghitung berdasarkan ruleId sehingga baseline cyclomatic+max-lines dan cognitive tetap independen; `check:complexity` / `check:cognitive-complexity` individual tetap tersedia untuk `--update` lokal.
- **Anti-halusinasi `/api`** — ✅ **SELESAI** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): satu inventaris FS untuk `src/app/api`, openapi-routes + docs-symbols tetap melaporkan secara independen; perintah individual tetap tersedia untuk proses lokal.
- **`check:node-runtime` berjalan di 11 job** — ⚠️ **ROI rendah.** Masing-masing menggunakan runner terpisah dan pemeriksaannya berdurasi <1 dtk; total penghematan ~10 dtk, dengan konsekuensi hilangnya guard murah per job. Tidak sepadan dengan perubahan yang ditimbulkan.
- **`typecheck:noimplicit:core` pada lint CI** — ✅ **dihapus dari job lint** (sebelumnya advisori `continue-on-error`); permukaan tipe yang memblokir adalah `typecheck:core` + `check:type-coverage`. Skrip lokal tetap dipertahankan.

### Pembalikan / keputusan (kebijakan operator)

- `check:openapi-security-tiers` (advisori) — ❌ **Tidak dapat dibalik secara bersih.** Perintah ini keluar dengan kode 0 tetapi memperingatkan bahwa beberapa rute `traffic-inspector` di bawah `LOCAL_ONLY_API_PREFIXES` tidak memiliki anotasi `x-loopback-only: true`. Penegakannya memerlukan penambahan anotasi tersebut terlebih dahulu ke `openapi.yaml`.
- `typecheck:noimplicit:core` (advisori) — sebagian besar sudah tercakup oleh ratchet `check:type-coverage` yang memblokir. Balikkan menjadi ratchet atau hapus proses `tsc` kedua yang redundan.
- `test:vitest:ui` (kini **memblokir**) — kegagalan yang sudah ada sebelumnya secara eksplisit dikecualikan di `vitest.config.ts` dengan komentar pelacakan `// #8618`; kegagalan baru membuat job gagal.
- `check:secrets` (gitleaks, ratchet pemblokir dibekukan pada 3 positif palsu yang terdokumentasi) — masukkan 3 tersebut ke allowlist agar mencapai 0, atau turunkan menjadi advisori. Tumpang tindih dengan secret-scanning native GitHub + `check:public-creds`.
- `check:pr-evidence` (memblokir, melakukan grep pada prosa isi PR) — risiko positif palsu tinggi; jika dihapus, penegakan Hard Rule #18 menjadi lebih lemah, sehingga ini benar-benar merupakan keputusan kebijakan.
- `semgrep` (advisori mandiri) — tumpang tindih dengan CodeQL untuk keluarga OWASP; hubungkan baseline-nya ke ratchet atau hapus.

## Dokumentasi Terkait

- Rantai pasokan (asal, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### gerbang paritas set kunci `check-key-completeness` —

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, pekerjaan `i18n-ui-coverage`). Membandingkan kumpulan kunci daun dari setiap `src/i18n/messages/<locale>.json` dengan `en.json` dan gagal pada setiap daun yang tidak ada atau tambahan, terlepas dari kapan kunci tersebut ditambahkan. `__MISSING__:` placeholder dihitung sebagai sekarang (kontennya adalah urusan gerbang rasio). Ini adalah pelengkap mutlak dari dua gerbang diff-based/percentage : `check-ui-keys-coverage` menerapkan 80 % lantai per lokal (43 kunci yang hilang dari ~ 13.000 masih terbaca 99,7 %) dan `check-new-key-coverage` hanya menilai kunci yang ditambahkan PR ke `en.json`. Batch lokal dihasilkan dari `en.json` pada hari cabangnya dipotong dan diterjemahkan selama berhari-hari sementara basis terus menambahkan kunci; kumpulan PR tidak menambahkan kunci itu sendiri, jadi kedua saudara kandung tetap diam ketika kumpulan 1 (#13044) melakukan kekurangan 43 kunci di sembilan lokasi dan kumpulan 2 (#13660) kekurangan 10 kunci dalam delapan (15-09-2026). Perbaiki warna merah dengan `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; daun `extra` berarti sumber menjatuhkannya — `sync-ui-keys` menjatuhkannya (`--prune-extra`, default). `--warn` melaporkan tanpa gagal. `--catalog=cli` menjalankan perbandingan yang sama pada `bin/cli/locales` (`npm run i18n:check-keys:cli`); kedua langkah tersebut ada di pekerjaan `i18n-ui-coverage`. Pemeriksaan absolut hanya pada mode rilis: fitur PR melihat `SKIP reason=pr-mode` dan perbaikan berjalan pada penyegaran rilis atau gelombang terjemahan, tidak pernah pada fitur PR; PR yang mengubah katalog lokal akan menilai masing-masing katalog berdasarkan basis penggabungan (lihat "Dua mode" di bawah pekerjaan `i18n-ui-coverage`).

#### `check-new-key-coverage` — gerbang i18n kunci baru

Saudara dari `check-ui-value-drift`. Yang itu menangkap nilai bahasa Inggris** ditulis ulang** sementara terjemahannya tertinggal; yang ini menangkap kunci bahasa Inggris itu** ditambahkan** sementara beberapa daerah tidak pernah menerimanya.

`check-ui-keys-coverage` tidak dapat melihat kelas ini: ia menerapkan persentase minimum per lokal, dan sebelas kunci yang hilang dari ~ 13.000 meninggalkan cakupan pada 99,9%. Persentase per bahasa tidak dapat menyatakan "fitur ini dikirimkan tanpa diterjemahkan" — seluruh fitur dapat mendarat di lokal baru tanpa teks dan tidak pernah memindahkan nomornya.

Insiden yang dikodekannya: Fase 3 Kanvas Orkestrasi menerjemahkan sebelas kuncinya ke 42 lokasi yang ada pada saat itu. Beberapa jam kemudian kelompok berbahasa UE (#13044) membawa repo tersebut ke 51 lokal, dan sembilan pendatang baru (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) tidak pernah menerimanya. `deepMergeFallback` menggantikan kunci yang tidak ada dalam bahasa Inggris, jadi mode kegagalannya adalah UI yang tidak diterjemahkan, bukan UI — nyata, dan tidak bersuara berdasarkan konstruksi.

Seperti saudaranya** sadar akan perbedaan** , membandingkan bahasa Inggris di basis penggabungan dengan pohon yang berfungsi, sehingga kesenjangan yang sudah ada sebelumnya tetap beku dan gerbang tidak memerlukan migrasi untuk diaktifkan.

**Penanda `__MISSING__:<english>` tidak memuaskannya (sejak 17-09-2026).** Dulunya adalah penangguhan — yang terdokumentasi, runtime kembali ke bahasa Inggris yang benar — hingga delapan fitur PRs pada 16-09-2026 menambahkan 61 kunci dan mencap penanda ke semua 65 lokal alih-alih menerjemahkan: gerbang ini menerima semuanya, tidak ada yang memblokir PRs, dan gerbang rasio terjemahan nyata pemblokiran kemudian gagal pada tip rilis untuk semua orang (pt-BR 3.2 % > 2.5 % + 0,5). Sebuah penanda kini dinilai sebagai terjemahan yang tidak ada. Mode rilis hanya sejak 13-11-2026: fitur PR melihat `SKIP reason=pr-mode`, dan pada rilis PR (`BASE_REF=origin/main`) gerbang menilai setiap kunci yang ditambahkan siklus. Perbaiki warna merah pada penyegaran rilis atau gelombang terjemahan dengan `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, atau semua lokal secara paralel dengan `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, menolak untuk memulai tanpa `OMNIROUTE_TRANSLATION_*` env). Kunci yang harus tetap dalam bahasa Inggris (nama product/engine/flag yang disematkan) termasuk dalam `scripts/i18n/untranslatable-keys.json`, tidak pernah berada di belakang penanda. `vi` langsung melarang penanda (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — gerbang tes parkir

File dalam daftar `exclude` `vitest.config.ts` adalah tes yang tidak berjalan, dan sepertinya mencakup siapa pun yang membaca pohon tersebut. Enam puluh dua file terakumulasi di belakang komentar `// #8618 — pre-existing failure; remove this exclusion when fixed`. Masalah #8618 ditutup pada 11-08-2026 sementara daftar yang dilacaknya bertambah dari 45 entri menjadi 62, masing-masing entri baru mewarisi komentar yang menunjuk pada masalah yang sudah mati. Ketika daftar itu akhirnya diukur file demi file (#13204),** 51 dari 62 lolos melawan pohon saat ini tanpa perubahan sumber** .

Gerbang memerlukan setiap pengecualian yang menyelesaikan file nyata untuk (a) memberi nama masalah pelacakan dan (b) muncul di `config/quality/vitest-exclusions.json` dengan status terukurnya, jadi menambahkan satu adalah perbedaan yang dapat ditinjau dalam file khusus daripada satu baris lagi dalam larik 60 entri. Ia sengaja tidak menjalankan kembali pengujian yang dikecualikan — yang memerlukan waktu ~ 10 menit dan termasuk dalam pekerjaan berkala; catatan inventaris kapan masing-masing terakhir diukur.
