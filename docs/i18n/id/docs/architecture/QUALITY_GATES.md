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

## Inventaris gerbang dan profil eksekusi

### Penerimaan kandidat

Alur kerja CI dan Quality Gates masing-masing mengeluarkan keputusan yang stabil: `Gate / CI` dan `Gate / Quality`. Kebijakan penerimaan berversi mereka menyebutkan setiap pekerjaan hulu sesuai kebutuhan atau saran. Pekerjaan wajib yang berlaku harus berhasil: hasil yang hilang, dibatalkan, dilewati, tertunda, dan tidak diketahui tidak dapat ditetapkan PASS. Klasifikasi hanya dokumen atau hanya katalog yang valid dapat membuat jalur kode tidak dapat diterapkan; a PR tanpa kode maka berutang pekerjaan `test-doc-pinned` (kondisi `pr-without-code`) sebagai gantinya; rancangan PR bukanlah kandidat yang diterima. Label `hotfix` tidak mengesampingkan bukti.

Kedua alur kerja mencakup PRs ke cabang main/release, mendorong ke `main`, pengiriman manual, dan acara penggabungan grup. Dorong, kirim, dan gabungkan grup, jalankan pilihan penuh. Dorongan ke `release/**` tidak memulainya (18-10-2026): setiap perubahan sudah menjalankan matriks pada PR-nya dan kombinasi gabungan adalah tugas Rilis-Hijau (`docs/ops/RUNNER_BOX.md` → Jalur yang dihosting). Garpu dan grup gabungan menggunakan pelari yang dihosting untuk pekerjaan yang sebaliknya memilih pelari yang dihosting sendiri; kapasitas host yang memadai harus diverifikasi sebelum peluncuran.

PR biasa menjalankan seleksi cepat. Jalur `full-code` dari kebijakan penerimaan (artefak paket, Electron smoke, Bun SQLite, klien ekosistem dan protokol) hanya dijalankan pada draf antrean Mergify atau dijalankan penuh: `gh workflow run ci.yml --ref <branch>`. Rangkaian integrasi (`test-integration`, dua pecahan) meninggalkan jalur tersebut pada 28-11-2026 dan berjalan pada setiap kode yang siap PR: meskipun hanya berjalan di kumpulan antrean omni, PR yang merusak pengujian integrasi berwarna hijau dengan sendirinya dan merah di kumpulan tersebut.

Browser E2E (`test-e2e`, sembilan pecahan, kondisi `e2e-surface`) meninggalkannya pada 29-11-2026 karena alasan yang sama: #21442 mengubah modal dasbor, melewatkan E2E pada CI nya sendiri dan gagal dalam spesifikasi dalam kumpulan antrean omni. Proses penuh masih menjalankannya untuk setiap perbedaan dengan kode yang bukan hanya pengujian. PR yang siap menjalankannya, dan `Gate / CI` memerlukannya, ketika diff menyentuh permukaan E2E ; PRs lainnya lewati saja. Permukaannya adalah salah satu keluaran pengklasifikasi, `e2eSurface` (`touchesE2eSurface()` di `scripts/quality/classify-pr-changes.mjs`), yang dibaca oleh `if` pekerjaan dan kondisi penerimaan. Bunyinya apa yang PR ubah di atas ujung dasar: file gabungan melakukan pemeriksaan proses, terhadap induk pertamanya (`scripts/quality/pr-merge-files.mjs`, diteruskan dengan `--e2e-surface-from`). Bendera lainnya berbunyi `base.sha..head.sha`, dan pada PR di belakang basisnya yang diff juga mencantumkan, terbalik, basis apa yang berubah sejak titik cabang (#21344, 103 dilakukan di belakang: 333 file melawan 8). Ketika daftar komit gabungan tidak dapat dibaca, `e2eSurface` adalah `true`. Permukaan:

- antarmuka: domain perubahan `ui` (`src/app/(dashboard)/**` dan `src/shared/components/**`), sisa `src/app/**` tanpa `src/app/api/**` dan tanpa penangan rute (halaman di luar dasbor, tata letak, `globals.css`, halaman kesalahan) dan kit yang disediakan `packages/ui-kit/**`, dalam setiap kasus tanpa pengujian dan dokumennya;
- entri yang dilewati setiap halaman: `src/proxy.ts` dan `src/server/authz/**` (pipa authz menentukan akses ke setiap halaman, termasuk cara `/login` ), `next.config.*`, `postcss.config.*`, `package-lock.json` (sejumlah `next`, `react` atau `@playwright/test` mengubah aplikasi atau pelari suite itu sendiri), `src/i18n/request.ts` dan `src/i18n/routeNamespaces.generated.json`, tanpa pengujian dan dokumennya;
- file suite itu sendiri: `tests/e2e/**` tanpa file `*.test.*` di sana (`ecosystem`, `protocol-clients` dan `system-failover` milik pekerjaan lain; Playwright's `testMatch` adalah `**/*.spec.ts`, jadi yang penting adalah spesifikasi dan modul di sampingnya yang mereka impor), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` dan `scripts/dev/run-next-playwright.mjs` (server Playwright dimulai).

Sengaja ditinggalkan, sehingga PR tersebut masih memenuhi spesifikasi E2E terlebih dahulu di kumpulan omni-queue:

- `package.json` saja: skripnya sering berubah dan tidak mengubah aplikasi (ketergantungan juga berubah `package-lock.json`, yang penting);
- `public/**`: file statis yang dilayani server sebagaimana adanya;
- `src/i18n/messages/**`: diff yang hanya ada di katalog bukanlah kode, jadi build yang dibutuhkan pekerjaan E2E tidak berjalan untuk itu, dan gelombang terjemahan menjadi milik rilis;
- kaitan dan penyimpanan bersama di luar jalur tersebut: tidak ada awalan jalur yang membatasinya tanpa grafik impor;
- kode backend: `src/app/api/**` dan setiap pengendali rute berikutnya (`route.ts`, `.tsx`, `.js`, `.mjs`) di tempat lain di bawah `src/app/**`, seperti `src/app/a2a/route.ts` dan `src/app/healthz/route.ts`. Penangan di bawah `src/app/(dashboard)/**` tetap berada di domain `ui`.

PRs yang berhutang sembilan pecahan sebelum `Gate / CI` karena kondisi ini, selain fitur PRs di permukaan:

- rilis PR ke `main`, setelah meninggalkan draft: komit gabungannya membawa seluruh siklus;
- sinkronisasi kembali PRs (`main` ke `release/vX.Y.Z` berikutnya) yang penggabungannya membawa file antarmuka atau salah satu entri di atas;
- robot PR dari `chore/derived-refresh` ketika berubah `config/quality/e2e-timings.json`.

Setiap tanda terima JSON mengidentifikasi SHA yang diperiksa, alur kerja yang dijalankan, dan upaya. CLI menolak ketidakcocokan checkout/event SHA. Tes alur kerja mengikat keanggotaan kebijakan ke daftar `needs` tugas putusan sehingga jalur baru atau jalur yang dihapus tidak bisa hilang secara diam-diam. Tanda terima mencakup alur kerjanya sendiri, bukan publikasi, penerapan, atau bagian internal pemindai penasihat yang ada. Mengaktifkan kedua nama cek dalam aturan cabang merupakan perubahan administratif yang terpisah; menambahkan pekerjaan ini tidak dengan sendirinya melindungi cabang.

### Gabungkan antrian

> **19-11-2026: antrean penggabungan Mergify dihentikan** (keputusan pemilik). `.mergify.yml` tidak lagi mendefinisikan antrian dan menolak perintah Mergify yang menggabungkan atau menulis ulang permintaan tarik. Rilis PRs digabungkan secara manual di bawah aturan repositori "Memerlukan gerbang hijau pada rilis aktif" (`Gate / CI` + `Gate / Quality`) hingga omni-queue berjalan dalam mode langsung, dan melalui omni-queue setelah itu ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). Penanganan alur kerja draft Mergify yang dijelaskan di bawah ini masih dalam `ci.yml` dan `quality.yml`, namun tidak ada lagi draft Mergify yang dibuka.

Label `queue` mengirimkan PR ke antrian Mergify (`.mergify.yml`). Mergify membuka draf PR di cabang `mergify/merge-queue/`, CI menjalankan pilihan penuh di sana, dan PR asli digabungkan ketika `Gate / CI`, `Gate / Quality` dan `Merge integrity (changelog + generated skills)` lolos.

Setelah dequeue, push tidak selalu mengantri ulang PR. Komentari `@mergifyio queue` di atasnya.

### PR title/body suntingan dan penargetan ulang

`ci.yml`, `quality.yml` dan `api-route-typecheck.yml` mendengarkan acara `pull_request` `edited`, yang GitHub kirimkan untuk dua hal berbeda:

- **Perubahan mendasar** (penargetan ulang, seperti pada setiap pembekuan rilis). Acara tersebut mengusung `changes.base`. Pengoperasian menggunakan grup konkurensi bersama, sehingga membatalkan proses basi di basis lama. Seperti `synchronize`, ia menguji gabungan uji GitHub dari PR, tetapi penargetan ulang tidak selalu membangun kembali penggabungan itu: pada saat rilis-pembekuan GitHub membuat yang lebih muda dari 12 jam, dan menjalankannya menguji basis lama lagi. `scripts/release/rehome-open-prs.mjs` menunggu selama 12 jam tersebut, dan `--recheck`-nya mencantumkan PRs yang CI terakhir kali dijalankan di pangkalan lama. Aturannya ada di `scripts/release/lib/test-merge.mjs`.
- **Pengeditan judul atau isi** (`changes.title` atau `changes.body`, tidak ada `changes.base`). Bot membuat beberapa per permintaan penarikan: Mergify menulis ringkasan antreannya ke dalam drafnya, CodeRabbit ringkasannya, aplikasi Blacksmith di footernya. Proses seperti itu membutuhkan grup konkurensinya sendiri (`-metadata-edit-<run_id>`), sehingga tidak dapat membatalkan proses sebenarnya pada head yang sama, dan setiap pekerjaan dilewati, termasuk `Merge integrity`. Prosesnya berakhir `skipped`.

Peristiwa `edited` yang tidak menyebutkan nama perubahan akan menjalankan semuanya.

Dua pemeriksaan yang membaca teks dijalankan lagi pada pengeditan judul atau isi, dalam alur kerja kecilnya sendiri, `pr-metadata-checks.yml` (periksa `PR metadata checks`): `check-ai-attribution.mjs` pada judul dan isi, dan `check-pr-evidence.mjs` pada isi. Ini melewatkan draf dan menutup permintaan penarikan. Tidak ada aturan cabang atau antrian yang memerlukannya, dan itu tidak mengubah keputusan `Gate / CI`: permintaan tarik yang berwarna merah di sana karena badannya masih perlu didorong setelah diedit.

Pekerjaan yang dilewati diberi nama berdasarkan ekspresi `name:` yang tidak dievaluasi, sehingga setiap pekerjaan yang ceknya dibaca oleh konsumen berdasarkan namanya (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) memiliki nama ekspresi. Pekerjaan yang dilewati pada proses edit tidak pernah menggunakan nama yang diperlukan, dan pemeriksaan proses sebenarnya tetap menggunakan nama terbaru untuk aturan cabang, Mergify, dan omni-queue. Pemeriksaan yang dilewati dengan nama yang diperlukan akan dibaca sebagai diteruskan ke aturan cabang dan gagal untuk Digabung, yang menghapus antrean #18961 pada satu (04-11-2026). omni-queue tidak membiarkan proses yang menyimpulkan `skipped` menggantikan proses sebenarnya di head tersebut ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). Kontrak disematkan oleh `tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` dan `tests/unit/pr-metadata-checks-workflow.test.mjs`.

### Bukti yang disimpan di peredam penerimaan

`scripts/quality/validate-release-acceptance.mjs` mengurangi rencana yang disediakan dan manifesnya; hal ini tidak menetapkan bahwa rencana tersebut mencakup seluruh jalur pelepasan. Laporannya secara eksplisit menetapkan `releaseAcceptance: false`, meskipun rencananya adalah `VERIFIED`. Alur kerja `release-acceptance.yml` masih menggunakan perlengkapan bayangan, bukan tanda terima pembuatan, paket, boot, atau promosi yang sebenarnya.

CLI membutuhkan `--evidence-root` untuk memverifikasi bukti yang disimpan. File diselesaikan sebagai `<evidence-root>/<artifact_id>/<member>` dan di-hash sebagai SHA-256. Catatan PASS tanpa bukti, file yang hilang atau diubah, jalur yang tidak aman, atau symlink mencegah verifikasi. File yang hilang tidak sama dengan log sukses yang kosong. Pemeriksaan SHA/run/attempt yang ada tetap independen: byte yang cocok tidak dapat menyelamatkan tanda terima yang sudah basi. Integritas file bukan bukti keaslian eksekusi atau promosi artefak.

### Inventaris pemindaian statis

Inventaris npm-alias berversi dan keanggotaan pemindaian statis ada di `config/quality/gate-manifest.json`. Jalankan `npm run check:gate-manifest` untuk memvalidasi nama skrip dan perintah yang tepat terhadap `package.json`; penambahan, penghapusan, dan penyimpangan perintah menggagalkan pekerjaan kait lokal dan klasifikasi perubahan di CI. Alias bukanlah tugas alur kerja, contoh matriks, atau kasus uji: penghitungan ini tidak boleh disajikan sebagai sesuatu yang dapat dipertukarkan.

Gunakan `npm run quality:scan -- --list` atau `npm run quality:scan:fast -- --list` untuk memeriksa alias yang dipilih tanpa menjalankannya. Pelari memanggil titik masuk npm, sehingga waktu prosesnya (termasuk Bun jika dikonfigurasi) dipertahankan. Manifes mencatat alias di luar profil tersebut seperti yang dipanggil secara terpisah, dan perintah pemeliharaan dilarang dalam profil pemindaian hanya-baca.

Profil ini hanya mencakup pemindaian statis. Mereka tidak mensertifikasi pengujian produk, cakupan, pengemasan, pemeriksaan eksternal, atau penerimaan pelepasan penuh kandidat. Penerimaan alur kerja menggunakan `config/quality/admission-policy.json` dan `scripts/quality/admission-verdict.mjs` yang ditautkan. Profil pengamat rilis tetap terpisah; memeriksa cek dan kuitansi yang berlaku secara mandiri. Perintah statis pengamat lengkap dideklarasikan dalam `config/quality/release-green-static-profile.json`, termasuk `audit:deps`, pemilihan uji mutasi, dan pemeriksaan terjemahan. Loader memvalidasi perintah npm terhadap package.json dan deklarasi CI/Quality yang dimodelkan; itu menolak penyimpangan alih-alih mengeksekusi token shell sebagai argumen. Keluaran SKIP/INCOMPLETE pemindai yang diperlukan tidak dapat membuat PASS. Profil mencatat pengecualian eksternal dan tidak menggantikan cakupan yang dihosting, matriks pengujian, paket, atau bukti penerapan. Inventarisasi prosa di bawah ini adalah referensi, bukan bukti bahwa sebuah gerbang benar-benar berfungsi.

Skrip berada di bawah `scripts/check/` (gerbang kebijakan) dan `scripts/quality/` (mesin ratchet). Sumber kebenaran CI adalah `.github/workflows/ci.yml`.

### Lepaskan PR jalur cepat (`quality.yml`)

`.github/workflows/quality.yml` melengkapi CI pada main/release PRs, mendorong ke `main`, mengirim dan menggabungkan grup. PRs menggunakan pemeriksaan cepat yang difilter jalur. Duplikat build yang dinonaktifkan secara permanen telah dihapus; pemeriksaan build/package/boot yang sebenarnya tetap ada di CI. Unit suite dan vitest hanya dijalankan di CI (`Unit Tests (N/16)` dan `Vitest`).

| Pekerjaan                                        | Cakupan                                                                                                                                        | Pemblokiran        |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `Docs Gates (fast-path)`                         | Docs/code PRs; referensi dokumen API dan dokumen-semua                                                                                         | Ya                 |
| `Fast Quality Gates`                             | Kode PRs; pemeriksaan statis tidak ada pekerjaan ci.yml yang berjalan, ratchet kode baru, TS7 ratchet, tes saudara yang terlupakan (penasihat) | Ya                 |
| `Impacted unit tests (TIA shadow)`               | Kode PRs; unit menguji dampak perubahan, sebagai bukti #8084 (di luar `Gate / Quality`)                                                        | TIDAK              |
| `Merge integrity (changelog + generated skills)` | PRs non-draft ; changelog dan sinkronisasi keterampilan yang dihasilkan                                                                        | Ya, termasuk garpu |

#### Laporan tes saudara yang terlupakan

`npm run check:forgotten-sibling-tests` berjalan sebagai langkah penasehat `Fast Quality Gates` dan menggunakan kembali pemecah masalah impor di belakang peta uji dampak. Untuk setiap modul produksi yang diubah, modul ini melaporkan rantai `changed module/symbol -> static consumer -> candidate sibling test` deterministik ketika pengujian kandidat tidak ada dalam perbedaan permintaan tarik. Ringkasan penurunan harga dan hasil JSON dipertahankan sebagai artefak alur kerja `forgotten-sibling-tests` untuk kalibrasi sebelum peluncuran pemblokiran apa pun.

Ekspor ulang barel dan impor dinamis hanya merupakan diagnostik penyelesaian; mereka tidak pernah membuat temuan pemblokiran. Pengecualian yang ditinjau ada di `config/quality/forgotten-sibling-allowlist.json`. Setiap entri harus menyebutkan nama konsumen dan kandidat pengujian, memberikan alasan spesifik, dan menghubungkan masalah GitHub atau permintaan penarikan. Entri yang salah format gagal ditutup. Pengecualian tidak dapat menyembunyikan pengujian kandidat yang dihapus atau perbedaan yang menambahkan `.skip`/`.todo`; penegasan pelemahan dan penyembunyian lainnya tetap dimiliki oleh gerbang `check:test-masking` yang memblokir secara independen.

### Pekerjaan: `lint`

Berjalan untuk perubahan kode pada PRs yang diterima menjadi `main` atau `release/**`. Blok bergabung jika gagal.

| Skrip (`npm run ...`)             | Memvalidasi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Pemblokiran                               |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `check:node-runtime`              | versi Node.js berada dalam kisaran yang didukung                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ya                                        |
| `check:cycles`                    | Impor melingkar di seluruh `src/` + `open-sse/` (berbasis AST, tsconfig `paths` diselesaikan). Bare keluar 1 setiap kali ada siklus (ditutup gagal sejak #15281) dan mencantumkan SCCs. `check:cycles:ratchet` (apa yang CI berjalan) memblokir ketika hitungan melebihi batas atas `metrics.cycles` di `quality-baseline.json` — saat ini 14, `direction: down`, sehingga hanya bisa jatuh (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ya (roda gigi)                            |
| `check:boundary`                  | kopling `open-sse → src` : impor file-ke-file unik dari mesin ke dalam aplikasi (`scripts/quality/measure-boundary.mjs`; daftar tepinya adalah simpanan remediasi v4 core/module-split ). Laporan penasihat = kosong (sama seperti `quality:boundary`). `check:boundary:ratchet` (apa yang CI jalankan, juga di loop ratchet gerbang cepat `quality.yml` ) diblokir ketika hitungan melebihi batas atas `metrics.boundaryOpenSseToSrc` di `quality-baseline.json` — yang diunggulkan pada 771 yang diukur, `direction: down`; `--update` hanya menurunkannya; basis-relatif pada PRs (`--base-ref`, lihat di bawah)                                                                                                                                                                                                                                                                                                                                                                                                         | Ya (roda gigi)                            |
| `check:route-validation:t06`      | skema Zod ada di semua rute (kebijakan Tingkat 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ya                                        |
| `check:any-budget:t11`            | jumlah `@ts-expect-error // any` tidak melebihi anggaran (catraca Tingkat 11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ya                                        |
| `check:provider-consistency`      | Setiap penyedia di `providers.ts` memiliki entri yang cocok di `providerRegistry.ts` (dan sebaliknya, dalam daftar yang diizinkan)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ya                                        |
| `check:model-lifecycle`           | Tiga tabel perutean yang dikelola secara manual tetap konsisten dengan snapshot siklus hidup yang dicentang (#11503): `FITNESS_TABLE` (`taskFitness.ts`) tidak memberi skor pada id yang dihentikan yang dapat dirutekan `REGISTRY` ; setiap target `BUILT_IN_ALIASES` ada di `REGISTRY` dan tidak ada dalam snapshot id yang dihentikan; setiap id pensiun yang masih di `REGISTRY` diteruskan atau dicantumkan di `allowedRetiredInCatalog`; dan tidak ada sumber atau target `DEFAULT_DEGRADATION_MAP` yang tampak dihentikan dalam snapshot itu. Hal ini tidak membuktikan bahwa model saat ini dilayani oleh live upstream. — offline dibandingkan dengan `config/quality/model-lifecycle.json`, disegarkan secara manual dengan `npm run quality:refresh-model-lifecycle` (jaringan; tidak dihubungkan ke CI). `allowedRetiredInCatalog` adalah ratchet yang terbakar: tambahkan entri hanya dengan masalah pelacakan.                                                                                                | Ya                                        |
| `check:fetch-targets`             | Setiap `fetch("/api/...")` di `src/` sisi klien menghasilkan `route.ts` nyata                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ya                                        |
| `check:deps`                      | Semua deps `npm install` -able di setiap `package.json` di repo ada di `dependency-allowlist.json`; paket baru yang tidak dipasangi pin atau slopsquat ditandai                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ya                                        |
| `audit:deps`                      | npm audit dari kelima lockfile independen (root, Electron, OpenCode plugins v1/v2 dan penyedia). Penasihat tinggi dan kritis memblokir permintaan penarikan yang mengubah `package.json` atau `package-lock.json` dari akar tersebut, dan setiap proses non-PR (Rilis-Hijau malam membuka basis-merah); permintaan tarik lainnya mendapat peringatan. Pengecualian yang telah ditinjau dan kedaluwarsa di `config/quality/dependency-audit-exceptions.json` (dibagikan dengan `check:vuln-ratchet`) dapat mencakup saran yang terdaftar dan tidak penting dari paket khusus pengembang; lihat "Pengecualian nasihat ketergantungan" di bawah. Audit yang hilang atau gagal adalah INCOMPLETE dan blokir. Hash dan laporan kunci per cakupan dipertahankan.                                                                                                                                                                                                                                                                  | Ya                                        |
| `check:lockfile`                  | Integritas setiap `package-lock.json` yang dilacak (root, Electron dan paket OpenCode ) registri — https, hash integritas, alamat yang cocok dengan nama paket, tidak ada host yang diganti                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ya                                        |
| `check:licenses`                  | daftar lisensi SPDX yang diizinkan untuk dependensi produksi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ya                                        |
| `check:tracked-artifacts`         | Tidak ada artefak build/simlink `node_modules` yang dikomit (juga berjalan di pra-komit husky; pra-push sengaja dibuat ringan — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ya                                        |
| `check:ai-attribution`            | Tidak ada cuplikan AI/bot `Co-Authored-By` atau footer generasi AI di PR commit, judul atau isi — Aturan Keras #16 (di loop gerbang cepat `quality.yml` untuk PR→ `release/**` — membaca payload peristiwa, no-op off PRs — dan langkah khusus PR di `ci.yml` lint untuk PR→ `main`; juga hook husky `commit-msg` ; rekan penulis manusia diperbolehkan; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ya (bila berlaku)                         |
| `check:vitest-exclusions`         | Setiap pengecualian Vitest menyebutkan masalah pelacakan dan muncul di `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ya                                        |
| `check:file-size`                 | File sumber (`.ts`/`.tsx` dalam `src/`, `open-sse/`, `electron/`, `bin/`) tetap berada dalam `cap` dan file uji (`*.test.ts(x)`) dalam `testCap`; file yang dibekukan di `file-size-baseline.json` (`frozen` / `testFrozen`) tidak boleh melebihi ukuran rekamannya                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ya                                        |
| `check:error-helper`              | Respons kesalahan di executors/handlers menggunakan `buildErrorBody()` / `sanitizeErrorMessage()` (Aturan Keras #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ya                                        |
| `check:migration-numbering`       | Nama file migrasi: seri `001`–`241` lama dibekukan dan file baru `YYYYMMDDHHMMSS_<description>.sql`. Terhadap basis PR, ia menolak migrasi yang dihapus, migrasi yang diganti namanya tanpa entri kompatibilitas, dan migrasi yang rusak atau diedit yang skema akhirnya tidak berubah. Juga berjalan di hook pra-komit husky ketika komit menampilkan file di bawah `src/lib/db/migrations/` (hanya nama, duplikat, dan seri yang dibekukan; perbandingan dengan basis tetap di CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ya                                        |
| `check:public-creds`              | Tidak ada OAuth `client_id`/`client_secret` atau kunci Web Firebase literal di luar `publicCreds.ts` (Aturan Keras #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Ya                                        |
| `check:db-rules`                  | Tidak ada SQL mentah di luar modul `src/lib/db/` ; tidak ada impor barel dari `localDb.ts` (Aturan Keras #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ya                                        |
| `check:known-symbols`             | Pelaksana penyedia, strategi perutean, dan penerjemah yang terdaftar di tabel pengiriman mereka cocok dengan file di disk — tidak ada simbol yatim piatu atau tidak dideklarasikan                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ya                                        |
| `check:route-guard-membership`    | Setiap rute yang memunculkan proses anak diklasifikasikan berdasarkan `isLocalOnlyPath()` (Aturan Keras #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Ya                                        |
| `check:test-discovery`            | Setiap file `*.test.ts` / `*.spec.ts` dalam repo dikumpulkan oleh setidaknya satu test runner (ratchet: daftar yatim piatu di `test-discovery-baseline.json` hanya dapat menyusut)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ya                                        |
| `check:test-tla-order`            | Tidak ada file `node:test` di bawah `tests/unit` yang mendaftarkan pengujian, mencapai `await` tingkat atas, lalu mendaftarkan lebih banyak (#18045; ratchet: `test-tla-order-allowlist.json` hanya dapat menyusut)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ya                                        |
| `check:agent-skills-sync`         | Artefak keterampilan agen yang dihasilkan cocok dengan katalog sumbernya (tidak ada penyimpangan). Mode rilis memeriksa setiap keterampilan; fitur PR (mode `pr` ) hanya memeriksa keterampilan yang teks yang dihasilkannya diedit — lihat [File yang dihasilkan dan garis dasar turunan](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ya (bila berlaku)                         |
| `check:provider-asset-provenance` | Penyedia logos/assets membawa entri asal yang tercatat                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ya                                        |
| `lint:json`                       | file konfigurasi JSON mengurai dan memenuhi aturan serat repo                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ya                                        |
| `typecheck:core`                  | kompilasi TypeScript tanpa kesalahan (hanya peringatan nasihat)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ya                                        |
| `typecheck:noimplicit:core`       | Ketat `noImplicitAny` — berwawasan ke depan; banyak situs panggilan yang sudah ada sebelumnya masih memerlukan anotasi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | **Penasihat** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` dicakup ke `src/app/(dashboard)/**` (#7033) daftar 27 file yang dikurasi — `typecheck:core` tidak menyertakan dasbor apa pun TSX, dan `next build` juga tidak pernah memeriksanya (`next.config.mjs` menyetel `ignoreBuildErrors: true`), jadi regresi pengidentifikasi yatim piatu di sana (#6625/#6909) tidak terlihat oleh CI. Perbedaan dengan garis dasar penghitungan per-file/per-TS-code yang dibekukan (`config/quality/dashboard-typecheck-baseline.json`, pola penerapan basi yang sama seperti `check:known-symbols`) — hanya kesalahan NEW di luar penghitungan dasar yang gagal dalam gerbang; turunkan dengan `--update` ketika kesalahan yang sudah ada telah diperbaiki.                                                                                                                                                                                                                                                                                                                             | Ya                                        |
| `check:build-typecheck`           | Pemeriksaan jenis produksi seluruh aplikasi atas `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), daftar 27 file `typecheck:core` yang diizinkan dan gerbang dasbor tidak tercakup. Berbeda dengan `config/quality/build-typecheck-baseline.json`; hitungan per (file, kode) yang baru atau yang ditingkatkan gagal, hitungan yang lebih rendah meminta Anda untuk melakukan ratchet. `--update` menolak ketika proses berisi pasangan baru atau yang dimunculkan kecuali `--force-regressions` diteruskan, dan menolak file yang baru dibungkam kecuali `--force-nocheck` dilewati, jadi memperluas garis dasar menjadi hijau dan memberikan keheningan permanen adalah dua tindakan disengaja yang terpisah. `--force` kosong ditolak. Juga memindai cakupan build untuk `@ts-nocheck` terhadap `config/quality/ts-nocheck-baseline.json`, karena file yang menggunakannya tidak melaporkan diagnostik sama sekali dan jika tidak, tidak akan terlihat oleh setiap gerbang. | Ya                                        |

#### Dua program pengetikan menjawab secara berbeda

`typecheck:core` dan `check:build-typecheck` mengkompilasi program yang berbeda dengan opsi yang berbeda, dan file yang sama dapat bersih di satu program dan penuh kesalahan di program lainnya.

`tsconfig.build.json` menyetel `"strict": false`, jadi `noImplicitAny` tidak aktif. Konfigurasi inti mengkompilasi daftar 27 file yang diizinkan dengan opsi yang lebih ketat dan mengikuti grafik impor setiap entri, sehingga file yang tidak pernah muncul dalam program build masih diperiksa di sana.

Konsekuensinya penting ketika menilai apakah suatu file diketik:** nol diagnostik di bawah `check:build-typecheck` tidak berarti nol** . Menghapus `@ts-nocheck` dari 26 file menunjukkan 23 di antaranya bersih dalam program build; enam belas di antaranya memunculkan sekitar 120 kesalahan implisit-apa pun dalam kesalahan ketat. Periksa keduanya sebelum memanggil file bersih.

### Pekerjaan: `quality-gate`

Berjalan setelah `lint` (membaca laporan ESLint tugas lint), secara paralel dengan pecahan unit dan `test-coverage`: tidak menunggu cakupan. Blok bergabung jika gagal.

| Naskah                       | Memvalidasi                                                                                                                                                                                   | Pemblokiran       |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `quality:collect`            | Memancarkan `quality-metrics.json` (ESLint warning/error dihitung dari laporan tugas lint, cakupan OpenAPI dan i18n UI ; tidak ada laporan cakupan dalam tugas ini)                           | Ya (hulu ratchet) |
| `quality:ratchet`            | Setiap metrik di `quality-baseline.json` kecuali `coverage.*` belum mengalami kemunduran (`--allow-missing --except coverage.`; ESLint warnings ≤ baseline)                                   | Ya                |
| `check:duplication`          | Duplikasi kode (jscpd@4) tidak melebihi garis dasar di `quality-baseline.json`                                                                                                                | Ya                |
| `check:complexity`           | Kompleksitas siklomatik tingkat file tidak melebihi batas (inti ESLint `complexity` + `max-lines-per-function`)                                                                               | Ya                |
| `check:cognitive-complexity` | Ratchet kompleksitas kognitif (`eslint-plugin-sonarjs`) — memisahkan ESLint pass; CI menjalankan keduanya digabungkan sebagai langkah `check:complexity-ratchets` tunggal                     | Ya                |
| `check:dead-code`            | Ekspor/file ratchet (knip) yang tidak digunakan tidak mengalami kemunduran vs baseline                                                                                                        | Ya                |
| `check:compression-budget`   | Anggaran tolok ukur kompresi — per mesin token-hemat tidak boleh mengalami kemunduran                                                                                                         | Ya                |
| `check:type-coverage`        | Ratchet yang diketik persen (`type-coverage`) tidak mengalami kemunduran; sebagian besar mencakup `typecheck:noimplicit:core`                                                                 | Ya                |
| `check:codeql-ratchet`       | Jumlah peringatan CodeQL terbuka tidak mengalami kemunduran (dibaca melalui `gh api`; lewati dengan anggun tanpa token) irama penyegaran — dan pemicu manual: lihat "CodeQL ratchet" di bawah | Ya                |
| `check:type-scale-ratchet`   | Skala jenis kit: ukuran di bawah 12 px dan `font-bold` di `src/` hanya turun (`typeScaleSubFloorSizes`, `typeScaleFontBold`); juga di hook pra-komit                                          | Ya                |

#### Ratchet cakupan berjalan di `test-coverage`

Metrik `coverage.*` dari `quality-baseline.json` tidak dinilai dalam `quality-gate`. Pekerjaan `test-coverage` ("Cakupan") menilainya sendiri, tepat setelah langkah yang membuat laporan gabungan (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` menyimpan metrik yang namanya dimulai dengan awalan, `--except <prefix>` menyimpan setiap metrik lainnya (`scripts/quality/lib/metric-filter.mjs`). Dengan `--only coverage.` kolektor membaca ringkasan liputan dan tidak ada yang lain: tidak ada ESLint walk dan tidak ada artefak lint, jadi `test-coverage` tidak bergantung pada `lint`.
- Pengoperasian `test-coverage` sangat ketat: tidak ada `--allow-missing`, sehingga metrik `coverage.*` dari garis dasar yang tidak dibawa oleh laporan akan gagal. Filter yang tidak memilih metrik dasar (salah ketik pada awalan) akan keluar dari 2 alih-alih meneruskan dengan metrik nol.
- Setiap metrik garis dasar dinilai berdasarkan salah satu dari dua pekerjaan; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` membaca garis dasar dan `ci.yml` dan gagal ketika kedua irisan tumpang tindih atau meninggalkan metrik.

Mengapa pemisahan: `quality-gate` biasanya menunggu `test-coverage` hanya untuk membaca ringkasan cakupan, yang menempatkan seluruh pekerjaan di akhir jalur kritis CI, dan `--allow-missing`-nya mengubah laporan cakupan yang tidak ada menjadi ratchet cakupan yang dilewati. Ratchet deterministik kini menjalankan apa pun yang terjadi pada pecahan unit atau pada tugas cakupan. Regresi cakupan menggagalkan pekerjaan `test-coverage` (centang "Cakupan"), bukan lagi "Quality Ratchet".

#### Cakupan unit: digabungkan per pecahan

Setiap pecahan `test-unit` melipat cakupan V8 mentahnya sendiri, dan `test-coverage` melipat 16 hasil ke dalam laporan yang memutuskan. Pada setiap acara (permintaan tarik, dorongan, kandidat antrian omni, `merge_group`, pengiriman):

- setiap pecahan menjalankan rangkaian dengan cakupan V8 mentah, menyegelnya (`prepare-v8-coverage.mjs pack`), melipat artefak yang tersegel menjadi satu agregat parsial (`prepare-v8-coverage.mjs merge-shard`, dengan izin, verifikasi, dan lipatan yang digunakan `prepare` ) dan mengunggahnya sebagai `coverage-partial-<attempt>-<shard>`. Parsial tersebut membawa manifes mentah yang disegel dari mana ia dilipat (`pack-manifest.json`, byte demi byte). Pecahan hijau tidak mengunggah apa pun; pecahan merah masih mengunggah file mentahnya sebagai `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` memilih produsen setiap shard dengan `select-v8-coverage.mjs <receipt> 16 partial` (upaya terbaru shard, berhasil, dengan langkah pengemasan, penggabungan, dan pengunggahan selesai: aturan yang diikuti artefak mentah, berdasarkan kebijakan penerimaannya sendiri `v8-shard-partial-provenance-v1`), mengunduh 16 bagian tersebut berdasarkan id artefak, melipatnya (`prepare-v8-coverage.mjs combine`) dan merender laporan c8 dengan ambang batas dan ratchet cakupan di atas.

Gagal ditutup. `combine` menghentikan pekerjaan sebelum c8 berjalan ketika sebagian hilang, merupakan upaya lain, dijalankan atau kandidat, diubah (hash yang dikemas atau mentah), merupakan artefak mentah dengan nama sebagian, bukan salah satu yang dipilih oleh tanda terima, digabungkan di bawah root checkout lain daripada yang lain, atau menyatakan input mentah, byte, atau sumber kandidat selain manifes tersegel yang dibawanya. `prepare` dan `merge-shard` menolak sebagian dengan nama artefak mentah, dan setiap pecahan yang diharapkan harus membawa cakupan yang diinstrumentasikan. Pemeriksaan terhadap manifes yang disegel bersifat deklaratif: ini membuktikan bahwa sebagian dan manifes yang dibawanya sesuai, bukan bahwa sebagian itu dilipat dari file mentah tersebut, sehingga sebagian dipalsukan dan disegel lagi dengan manifes yang cocok lolos, seperti artefak mentah palsu yang dilewati sebelumnya. `tests/unit/build/v8-shard-partials.test.mjs` dan `tests/unit/build/v8-partial-selection.test.mjs` menyematkan penolakan; `tests/unit/build/ci-coverage-per-shard.test.mjs` menyematkan alur kerja dan menjalankan langkah-langkahnya dari ujung ke ujung.

Diukur pada lintasan sebenarnya (46251359087 dan 46277472990): sebagian berbobot 25–29 MB sedangkan artefak mentah pecahan berbobot 2,6–2,8 GB. Sebuah pecahan berjalan 40–70 detik lebih lama: `merge-shard` membutuhkan waktu 55–90 detik dan unggahan mentah yang digantikannya membutuhkan waktu 15–26 detik. Pecahan paling lambat yang diukur dengan penggabungan di dalamnya membutuhkan waktu 27,8 menit, sekitar 7 menit di bawah batas `test-unit` 35 (pada setiap peristiwa). Langkah penggabungan memiliki dua batas atas, jadi penggabungan yang digantung menggagalkan langkah tersebut dan pecahan masih menyimpan file mentahnya: perintah berjalan di bawah `timeout --kill-after=30s 300` di dalam shell pekerjaan, dan `timeout-minutes` 6 menit dari langkah tersebut tetap sebagai penghalang agen pelari. Langit-langit agen saja tidak menyala ketika pecahan 3 kandidat b156 digantung (pekerjaan 142010779551, dibatalkan pada batas pekerjaan 30 menit kemudian). Tumpukannya adalah 2048 MB per isolat V8: thread utama dan hingga 4 thread verifikasi tetap berada di dalam 16 GB pelari, dengan 8192 MB masing-masing mengizinkan 40 GB. Waktunya kembali ke `test-coverage`: tidak lagi mengunduh artefak mentah (126–259 dtk; 211 MB sebagian, bukan 21,8 GB), tidak lagi mengosongkan disk pelari terlebih dahulu (52–147 dtk; pelari yang dihosting memiliki 87 GB kosong sebelum langkah tersebut dijalankan), dan tidak lagi menjalankan lipatan mentah, yang membuat Gabung + melaporkan gerbang + memerlukan waktu 711–764 dtk; `combine` membutuhkan waktu 26–29 detik.

**Satu perubahan angka.** Lipatan per pecahan sesuai dengan lipatan penuh setiap masukan mentah pada jumlah eksekusi di setiap offset setiap fungsi (87.079 fungsi dibandingkan pada proses tersebut, tidak ada yang memiliki jumlah berbeda), dan seterusnya pernyataan, baris, dan fungsi, yang identik. Itu tidak setuju tentang bagaimana rentang yang berdekatan disarangkan: pustaka gabungan menggabungkan rentang yang berdekatan dengan jumlah yang sama di setiap langkah, sehingga penyarangannya bergantung pada urutan pertemuan sampel, dan c8 menghitung satu cabang per rentang. Pada saat itu, lipatan per pecahan menghitung 1.360 lebih banyak cabang yang tertutup dan 1.359 lebih banyak cabang secara total: 84,86% menjadi 84,93% (+ 0,07 poin). Ini adalah perubahan metode yang terjadi satu kali, bukan gangguan: pengurutan ulang input yang sama dari lipatan penuh memindahkan jumlah cabangnya paling banyak 5 dalam 10.838 pada sampel 159 file mentah. Ratchet cakupan tidak bergerak karena itu: `coverage.branches` (baseline 65.08, arah ke atas) hanya gagal saat terjatuh, dan `--require-tighten` adalah penasehat sementara `_policy.requireTighten` adalah `false` (fase kecepatan). Garis dasar diukur ulang berdasarkan rilis, bukan berdasarkan perubahan ini.

**Bagaimana peralihan itu diputuskan.** Hingga peralihan, penggabungan per pecahan berjalan dalam bayangan pada permintaan penarikan, di samping lipatan penuh, dan `scripts/ci/compare-v8-coverage-shadow.mjs` membandingkan keduanya (artefak `coverage-shadow-compare`, disimpan selama 14 hari). `acceptable`-nya juga mengharuskan total cabang tetap berada dalam urutan kebisingan yang diukur (0,05% dari referensi), yang melebihi perbedaan bersarang di atas berdasarkan konstruksi, sehingga kriteria peralihannya adalah `equivalent`: input, skrip, fungsi dan peta sumber yang sama, jumlah yang sama di setiap offset, dan pernyataan, garis, dan fungsi identik. Lipatan penuh (`prepare`, yang `select-v8-coverage.mjs` masih berfungsi ketika tidak ada jenis yang disebutkan) dan perbandingannya tetap untuk penggunaan lokal: lipat artefak mentah tersegel yang sama ke dua arah dan bandingkan.

**Batas yang diketahui.** Sebagian tidak membawa bukti transformasi, sehingga `combine` tidak dapat memproyeksikan tata letak satu pecahan dari sumber ke sumber lainnya: ia menolak sebagian yang digabungkan di bawah akar checkout yang berbeda di depan (`partial-checkout-roots-differ`). Pelari yang dihosting memeriksa dalam satu jalur, sehingga pecahan di sana tidak pernah berbeda. Variabel repositori yang mengirimkan pecahan pengujian permintaan penarikan ke slot yang dihosting sendiri (dinonaktifkan sejak 28-10-2026) menjalankannya di jalur yang berbeda: diaktifkan, tugas Cakupan dari setiap permintaan penarikan tersebut gagal dengan penolakan tersebut hingga sebagian membawa bukti tersebut (`docs/ops/RUNNER_BOX.md`).

Satu kasus diketahui mengubah jumlah eksekusi: sampel tingkat fungsi (tanpa detail blok) yang membawa penghitungan. V8 melaporkan fungsi tanpa detail blok hanya ketika tidak pernah dijalankan, dan tidak ada satu pun dengan hitungan yang muncul di 171 ribu sampel fungsi nyata; penggabungan tambahan akan menjaga jumlah dua sampel pertama, sehingga hasilnya akan bergantung pada sampel mana yang bertemu terlebih dahulu.

### Pekerjaan: `quality-extended`

Pekerjaan campuran, tanpa `continue-on-error` tingkat pekerjaan : langkah yang melewati `--ratchet` menggagalkan pekerjaan pada regresi terukur vs `quality-baseline.json`. Hanya `check:circular-deps` dan langkah pemasangan pemindai yang bersifat penasehat (tingkat langkah `continue-on-error: true`). Pemindai eksternal dipasang melalui `gh release download`; `check:secrets` melompati sendiri (keluar 0) ketika gitleaks tidak ada, sementara `check:vuln-ratchet`, `check:workflows` dan `check:openapi-breaking` gagal ditutup ketika pengukurannya hilang.

| Naskah                   | Memvalidasi                                                                                                                                                                                                                    | Pemblokiran                                           |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------- |
| `check:circular-deps`    | Tidak ada ketergantungan melingkar (dpdm)                                                                                                                                                                                      | **Penasihat**                                         |
| `check:bundle-size`      | Ukuran bundel tidak melebihi batas; ukuran yang tidak terukur juga gagal                                                                                                                                                       | **Memblokir dengan --ratchet**                        |
| `check:secrets`          | Pemindaian rahasia (gitleaks) — dilewati jika biner tidak ada                                                                                                                                                                  | **Memblokir dengan --ratchet**                        |
| `check:vuln-ratchet`     | Kerentanan ketergantungan (osv-scanner) tidak mengalami kemunduran — `--ratchet` gagal sebagai INCOMPLETE (keluar 2) jika tidak diukur                                                                                         | **Memblokir dengan --ratchet**                        |
| `check:workflows`        | Serat alur kerja (actionlint + zizmor); pemindai missing/broken, laporan tidak valid, atau garis dasar ratchet yang hilang gagal karena INCOMPLETE. Temuan yang valid mengikuti kebijakan strict/advisory/ratchet yang dipilih | Diperlukan eksekusi; zizmor pemblokiran ratchet di CI |
| `check:openapi-breaking` | Kontrak API publik terhadap penerapan peristiwa yang disematkan (PR merge-base, push before, merge-group base; scheduled/manual checkout first parent); pengukuran yang diperlukan gagal ditutup                               | **Memblokir dengan --ratchet**                        |

#### Cakupan pemindaian rahasia dan riwayat Git

`check:secrets` memindai daftar direktori yang dibatasi (`SECRET_SCAN_DIRS`) ditambah, dalam direktori sementara, file yang dilacak di root repositori. Daftar ini mencakup `tests/` dan `docs/`. Direktori root sementara membuat `node_modules/` dan direktori lainnya tidak dapat berjalan, sehingga gerbang tetap berada dalam anggaran waktu pekerjaan. Uji regresi gagal bila salah satu lokasi ini dihilangkan dari pemindaian. Nilai palsu yang diketahui dalam perlengkapan pengujian dan contoh dokumentasi diizinkan satu per satu di `.gitleaks.toml`, masing-masing dengan alasannya; nilai baru masih dianggap sebagai temuan.

Sejarah Git selengkapnya adalah** bukan** dipindai sesuai jadwal. Pemindaian pohon kerja CI mencakup setiap lokasi yang dilacak di atas dan pemindaian `--staged` pra-komitmen mencakup setiap file bertahap yang dilakukan, namun tidak ada yang mengklaim cakupan historis. Perjalanan sejarah `gitleaks git` yang berulang akan memindai ulang setiap blob historis pada setiap proses, memerlukan garis dasar sendiri untuk perlengkapan pengujian yang jalurnya telah berubah sejak dilakukan, dan tumbuh tanpa batas seiring pertumbuhan sejarah; bahwa biaya berkelanjutan tidak diterima untuk gerbang ini. Jika diduga ada kebocoran dalam riwayat, jalankan `gitleaks git` secara lokal terhadap rentang yang terpengaruh dan putar kredensialnya.

### Pekerjaan: `docs-sync-strict`

Berjalan untuk dokumen atau perubahan kode dalam PRs yang diterima menjadi `main` atau `release/**`. Blok bergabung jika gagal. Pekerjaan `docs-gates` di `quality.yml` juga menjalankan `check:docs-all` untuk perubahan tersebut.

| Naskah                         | Memvalidasi                                                                                                                                                       | Pemblokiran                   |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `check:docs-all`               | Meta-gate yang menjalankan 6 sub-gate di bawah ini secara berurutan                                                                                               | Ya                            |
| ↳ `check:docs-sync`            | konsistensi versi CHANGELOG dan OpenAPI, mirror `llm.txt` yang ketat ketika PR mengedit root, dan pemeriksaan mirror penuh dalam mode rilis                       | Ya                            |
| ↳ `check:docs-counts`          | Hitungan dalam bentuk prosa (hitungan penyedia, hitungan migrasi, dll.). Dua mode: `pr` pada fitur PRs, `release` di tempat lain — lihat "Nilai turunan" di bawah | Ya                            |
| ↳ `check:env-doc-sync`         | Setiap env var di `.env.example` didokumentasikan dalam tabel dokumen, dan sebaliknya                                                                             | Ya                            |
| ↳ `check:deprecated-versions`  | Versi bendera secara eksplisit dikaitkan dengan OmniRoute (3.6.x dan sebelumnya). Abaikan tanggal.                                                                | Hanya dengan `--strict`       |
| ↳ `check:doc-links`            | Tautan penurunan harga internal di dokumen memutuskan ke file nyata (bentuk `[text]`/`(path)` )                                                                   | Ya                            |
| ↳ `check:fabricated-docs`      | Rute, env vars, perintah CLI, nama kait, dan jalur file yang dikutip dalam dokumen ada di basis kode. Gerbang keras melalui `--strict`; soft-fail tanpa bendera.  | Ya (melalui `--strict` di CI) |
| `check:cli-i18n`               | kunci CLI `t()` ada di `bin/cli/locales/en.json` (kedua mode); Paritas pt-BR / zh-CN / zh-TW dengan `en.json` hanya dalam mode rilis                              | Ya                            |
| `check:openapi-coverage`       | OpenAPI spec mencakup setidaknya sebagian besar rute nyata                                                                                                        | Ya                            |
| `check:openapi-security-tiers` | Anotasi tingkat keamanan di `openapi.yaml` konsisten dengan klasifikasi `routeGuard.ts`                                                                           | **Pemblokiran (satu arah)**   |
| `check:openapi-routes`         | Setiap jalur di `openapi.yaml` menghasilkan `route.ts` yang nyata (anti-halusinasi)                                                                               | Ya                            |
| `check:docs-symbols`           | Setiap referensi `/api/...` di `docs/**/*.md` menghasilkan `route.ts` yang nyata (anti-halusinasi)                                                                | Ya                            |
| `i18n translation drift`       | `docs/i18n/**` mirrors vs `.i18n-state.json` — penasehat di PRs (mirror disegarkan oleh gelombang terjemahan), ketat pada push dan nightly                        | **Penasihat** di PRs          |

#### Cermin terjemahan adalah file turunan (mode PR vs mode rilis)

Gelombang terjemahan (`docs/i18n-*` / `chore/i18n-*`, termasuk `i18n-mirror-refresh.yml` terjadwal) dan rilis penyegaran penulisan ulang mirror yang diterjemahkan dan `.i18n-state.json`. Fitur PRs yang mengubah root `llm.txt` juga melakukan salinan mekanisnya. Gerbang cermin menyelesaikan modenya melalui `scripts/check/lib/gateMode.mjs` dalam urutan ini, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, lalu acara Actions. Lokal berjalan secara default ke `release`.

- `check:docs-sync` menjalankan setiap pemeriksaan dalam mode rilis. mode PR memeriksa versi package.json/OpenAPI, judul root CHANGELOG, dan dokumen yang digantikan. Cabang kepala yang dideklarasikan sebagai penulis terjemahan di `config/quality/derived-paths/*.json` menjalankan kedua pemeriksaan cermin dengan ketat. PR yang mengedit `llm.txt` atau salinannya menjalankan pemeriksaan `llm.txt` yang ketat, dan PR yang mengedit cermin CHANGELOG yang diterjemahkan menjalankan pemeriksaan CHANGELOG yang ketat. Kedua pekerjaan dokumen menggunakan induk pertama dari komit gabungan Actions PR sebagai basis perbedaan. Ketika PR mengubah root `llm.txt`, jalankan `node scripts/i18n/sync-llm-mirrors.mjs` dan komit outputnya dengan perubahan root. Untuk PRs lainnya, pemeriksaan konsistensi mentolerir penyimpangan `llm.txt` yang diwariskan ketika setiap cermin ada, mempertahankan pemisah `---` dan membawa badan akar atau badan yang dimiliki sebagian besar cermin.
- `check:pr-derived-paths` mengizinkan salinan mekanis ini bersamaan dengan perubahan root `llm.txt` ketika salinan yang dikomit cocok dengan keluaran mesin fotokopi dari versi dasar, termasuk header lokalnya. Terjemahan lain mengikuti aturan keluarga turunan yang ada.
- Hook pra-komit menjalankan `check-docs-sync.mjs --mode=pr` karena proses lokal biasa default ke mode rilis, di mana cermin basi yang diwarisi dari basis akan memblokir setiap komit berikutnya hingga gelombang terjemahan berjalan. Aturan yang sama berlaku untuk gerbang mode-aware apa pun yang dijalankan oleh hook Husky, dengan hook melewati `--mode=pr` dan mode rilis dijalankan memberikan keputusan yang ketat.
- Tes unit konten cermin (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) mode rilis — menegaskan setiap lokal. mode PR hanya menegaskan mirror yang terkini dengan sumber bahasa Inggris menurut `.i18n-state.json` (hash seluruh file, atau hash bagian yang direkam dari bagian pin pengujian) dan melewatkan yang basi dengan suatu alasan. Pemeriksaan asal `target_hash` dijalankan untuk setiap lokal di kedua mode. Kesegaran adalah per `##` ditambah bagian spasi, unit `run-translation.mjs` hash; bagian yang panjang (inventaris gerbang file ini sekitar setengahnya) berarti setiap pengeditan di dalamnya akan membuat mirror tersebut basi, dan pernyataan mode PR-nya dilewati hingga gelombang berikutnya. Jangkar yang tidak lagi terdapat dalam sumber bahasa Inggris akan kembali ke perbandingan seluruh file.
- `i18n translation drift` — nasihat tentang PRs, ketat pada push, nightly dan pemotongan rilis, sehingga cermin basi tidak dapat dikirimkan dalam rilis.

`scripts/i18n/sync-llm-mirrors.mjs` (juga diekspor sebagai `syncLlmMirrors()`, dengan `--dry-run`) menulis ulang cermin `llm.txt` di PR yang mengubah sumbernya. Penyegaran rilis, gelombang terjemahan dan `i18n-mirror-refresh.yml` terjadwal juga menjalankannya. Penyegaran terjadwal mendeteksi penyimpangan yang diwariskan dengan proses kering dan menyinkronkan salinan sebelum `check:docs-all`.

Dua belas README SVGs di bawah `docs/diagrams/` dihasilkan (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` membuat ulang semuanya). Masing-masing memiliki pengujian unit perbandingan byte (`tests/unit/docs/readme-*-svg.test.ts`, pekerjaan `test-unit`) yang gagal ketika file yang dikomit sudah basi dalam mode rilis; dalam PR, `check:generated-artifacts` menilai sebuah SVG PR suntingan dan penyimpangan basis diserahkan ke penyegaran rilis (lihat [File yang dihasilkan dan garis dasar turunan](#generated-files-and-derived-baselines-written-at-release) ) — dan `check:docs-counts` membaca nomor kanonik dari node `<text>` — itulah sebabnya langkah penguraian membuat setiap string yang digariskan dalam file sebagai `<text>` tidak terlihat. Pemeriksaan SVG canonical-numbers membaca file yang terdaftar di `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, plus `public/images/tier-flow-dark.svg` dan `tier-flow-light.svg`; klaim gratis selamanya, entri katalog, kumpulan berulang, dan faktor penilaian juga dibaca `promise-pillars.svg`, `free-tier-budget.svg` dan `strategies-grid.svg`. Jumlah yang diambil oleh generator ini (total penyedia, alat MCP, strategi perutean, penyedia gratis selamanya,…) berasal dari cuplikan fakta `docs/reference/derived-facts.json` hingga `scripts/docs/readmeFacts.mjs`, bukan dari literal, jadi membuat ulang diagram di cabang mana pun akan mereproduksi file yang dikomit. `free-tier-budget.svg` mengambil baris-barisnya dari snapshot yang sama (`code.freeTierBudget`, ringkasan katalog dari catatan penyelidikan fakta), sehingga perubahan pada `FREE_MODEL_BUDGETS` mencapai kartu pada penyegaran berikutnya alih-alih mengubah CI menjadi merah.

### Nilai turunan: mode gerbang `pr` dan `release`

Fitur PR tidak pernah menulis nilai yang bergantung pada status basisnya: penyedia, migrasi, alat MCP dan jumlah strategi, angka README SVG, cuplikan fakta. Satu langkah menghitung ulang semuanya, `npm run release:refresh-derived`, dijalankan oleh rilis dan penyegaran turunan setiap malam PR. Jadi** di antara rilis, basisnya berada di belakang kode langsung berdasarkan desain** , dan gerbang atau pengujian yang membandingkan pohon dengan kode langsung akan berwarna merah di setiap PR setelah saudara kandung menambahkan penyedia. Oleh karena itu, gerbang yang menilai nilai turunan berjalan dalam salah satu dari dua mode, diselesaikan dengan `scripts/check/lib/gateMode.mjs` (kemenangan pertandingan pertama):

1. `--mode=pr|release` di baris perintah;
2. variabel lingkungan `OMNIROUTE_GATE_MODE` (`pr` atau `release`);
3. otomatis, dari acara GitHub Actions: `pull_request` yang kepalanya bukan `release/v*`, `merge_group`, atau dorongan ke `omni-queue/**` → `pr`; yang lainnya (push, jadwalkan, kirim, rilis PR `release/v* → main`, proses lokal apa pun) → `release`.

Apa yang `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) gagal di setiap mode:

| Mode      | Gagal                                                                                                                                                                                                                                                                                                                                                                                                                                             | Membutuhkan fakta langsung |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `release` | Setiap pemeriksaan, persamaan ketat terhadap fakta yang dikumpulkan dari pohon (perilaku yang selalu dimiliki gerbang): hitungan basi, versi, cakupan lantai, atau nomor SVG adalah penyimpangan STRICT                                                                                                                                                                                                                                           | Ya                         |
| `pr`      | Hanya perubahan yang dilakukan, berbeda dengan basis PR dengan ekstraktor klaim yang sama: (1) nilai terkelola yang tidak ada dalam basis untuk pemeriksaan dan file tersebut ("PR mengedit nomor terkelola — mengembalikan baris ke teks dasar"); (2) Klaim wajib yang dibawa pangkalan dan kepalanya hilang. Invarian konten yang tidak memerlukan fakta dijalankan seperti dalam mode rilis; pemeriksaan khusus rilis dicantumkan dan dilewati | TIDAK                      |

File instruksi agen dibawa** TIDAK** jumlah turunan sama sekali: `AGENTS.md`, `llm.txt` (dan salinan `docs/i18n/*/llm.txt`-nya), garpu bs `AGENTS.md`, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` dan setiap `skills/*/SKILL.md` menunjuk ke sumber (misalnya `ROUTING_STRATEGY_VALUES` di `src/shared/constants/routingStrategies.ts`) dan ke `npm run facts` sebagai gantinya. Invarian "Tidak ada jumlah turunan (file instruksi agen ...)" gagal dalam penghitungan di sana (penyedia, migrasi, alat dan cakupan MCP, strategi perutean, faktor penilaian, paket mode) di kedua mode, sehingga penyegaran rilis tidak perlu menulis ulang file instruksi.

Dalam mode `pr` cabang penulis dapat mengedit nilai yang dikelola: `chore/derived-*` (penyegaran malam hari PR), `release/v*`, dan gelombang terjemahan `docs/i18n-*` dan `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Kumpulan antrian (`merge_group`, Mergify draft, `omni-queue/**`) tidak dinilai lagi: mereka menjumlahkan PRs gerbang yang sudah dinilai satu per satu.

Kode keluar: `0` clean · `1` STRICT drift (atau soft drift dengan `--strict`) atau pelanggaran nilai terkelola · infrastruktur `2` — fakta kode tidak dapat dikumpulkan (probe tsx gagal atau habis waktunya; batas waktunya adalah `OMNIROUTE_FACTS_TIMEOUT_MS`, default 600000 ms) atau, dalam CI, basis diff PR tidak dapat diselesaikan. Jalan keluar 2 tidak pernah merupakan perbedaan dokumentasi: jalankan kembali pekerjaan atau perbaiki lingkungan.

Dimana setiap mode berjalan:

| Di mana                                                                                                              | Mode                                                                                                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fitur PR — `ci.yml` pekerjaan `docs-sync-strict`, langkah `quality.yml` "Akurasi dokumen"                            | `pr` (otomatis); pekerjaan melewati basis sebagai `BASE_SHA` dan diperiksa dengan `fetch-depth: 2`                                                                                                                            |
| `merge_group`, kandidat `omni-queue/**`, daftar gerbang lengkap kereta gabungan                                      | `pr`                                                                                                                                                                                                                          |
| Rilis PR (`release/v* → main`), dorongan, proses terjadwal dan manual                                                | `release`                                                                                                                                                                                                                     |
| Rilis-Hijau (`scripts/quality/validate-release-green.mjs`)                                                           | item HARD dijalankan dengan `OMNIROUTE_GATE_MODE=pr` ("apakah pangkalannya rusak?"); item DRIFT `derived-refresh` menjalankan `npm run release:refresh-derived -- --check` (tampilan ketat, tidak pernah membuka basis-merah) |
| Rilis (`/generate-release` fase 0a dan 1; pengkabelan keterampilan adalah perubahan terpisah yang disetujui pemilik) | `npm run release:refresh-derived` menulis file turunan; rilis PR memeriksa sendiri kemudian dijalankan dalam mode `release`                                                                                                   |
| `nightly-derived-refresh.yml` (harian, `release/vX.Y.Z` tertinggi, dilewati dalam pembekuan rilis)                   | `npm run release:refresh-derived -- --profile=nightly`; di diff itu membuat ONE PR terbuka dari `chore/derived-refresh`; tidak pernah menyatu                                                                                 |

Perintah di baliknya:

- `npm run facts` mencetak setiap angka turunan sebagai JSON (`scripts/release/facts.mjs`). `--key=code.mcpTools` mencetak satu nilai, `--snapshot` membaca snapshot yang dikomit alih-alih pohon langsung. Keluar 2 ketika fakta tidak dapat dikumpulkan.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) menghitung ulang file turunan dalam sekali jalan, dalam urutan ini (langkah id untuk `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot), `docker-pulls`, `numbers` (rencana penulisan ulang gerbang penghitungan diterapkan ke dokumen, kemudian dibawa ke cermin `docs/i18n/` mereka), `readme-diagrams`, `skills` (dihasilkan `SKILL.md`), `e2e-timings` (dilewati hingga pohon mengirimkan `syncE2eTimings`), `ui-keys` (kunci prunes `en.json` dijatuhkan dan, dengan `--rewritten-since=<ref>` — default `origin/main` — mengantri ulang nilai-nilai bahasa Inggris yang ditulis ulang sejak rilis terakhir; nilai-nilai diterjemahkan dalam proses yang sama oleh backend yang dikonfigurasi di lingkungan atau di `.env` (`OMNIROUTE_TRANSLATION_*`, hanya kunci-kunci itu yang dibaca) atau oleh mesin Google. Tanpa backend, ia tidak pernah menulis penanda `__MISSING__` : profil rilis gagal, nightly melewatkan kunci, dan `--allow-untranslated` menulisnya dengan sengaja), `llm-mirrors` dan `verify-generated` (setelah penulisan, `check:generated-artifacts` dan `check:agent-skills-sync` dalam mode rilis harus lulus; dilewati di `--check` dan ketika `--only` meninggalkannya; kegagalan adalah pintu keluar 2). Langkah `changelog` adalah ikut serta (`--with-changelog`, hanya profil rilis). `--profile=nightly` tidak pernah menyentuh klaim versi. Dengan `-- --check` ia tidak menulis apa pun dan keluar 1 ketika file apa pun akan berubah atau nilai yang dikelola memerlukan pengeditan manual (cantumkan keduanya); pintu keluar 2 pada kegagalan infrastruktur. `--json` mencetak hasilnya sebagai JSON. Langkah `docker-pulls` menjumlahkan jumlah penarikan `diegosouzapw/omniroute` dan `cheaperinference/omniroute` di Docker Hub dan menulis lencana yang diformat ke `docs/badges/docker-pulls.json`. Langkah ini dilewati di `--check`, dan penyegaran dilanjutkan dengan semua file lencana yang ada tetap utuh jika permintaan Docker Hub gagal.
- `docs/reference/derived-facts.json` adalah cuplikan fakta penyegaran terakhir yang digunakan. Hanya penyegaran yang menulisnya. Generator README SVG membacanya, dan pengujian unit waktu PR membandingkan dokumen yang dikomit dan file yang dihasilkan dengannya — tidak pernah dengan kode langsung. Perbandingan langsung tunggal rangkaian ini adalah "penyegaran rilis menutup siklus" di `tests/unit/check-docs-counts-sync.test.ts`: dengan fakta langsung, rencana penulisan ulang penyegaran yang diterapkan di memori tidak meninggalkan penyimpangan STRICT yang tidak dilaporkan, dan perencanaan ulang tidak mengubah apa pun.

Untuk mereproduksi secara lokal (pengaturan lokal defaultnya adalah `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Tanpa basis yang dapat diselesaikan (tidak ada `BASE_SHA`/`BASE_REF`, tidak ada `origin/release/v<version>` lokal) proses `pr` lokal mencetak peringatan dan melewatkan diff alih-alih gagal.

### Pekerjaan: `i18n-ui-coverage`

| Naskah                             | Memvalidasi                                                                                                                                                                                                  | Pemblokiran           |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------- |
| `check-ui-keys-coverage` (sebaris) | cakupan kunci UI i18n adalah ≥ 65%                                                                                                                                                                           | Ya (kedua mode)       |
| `check:ui-icu`                     | Setiap pesan dari setiap katalog UI dikompilasi dengan `IntlMessageFormat`                                                                                                                                   | Ya (kedua mode)       |
| `check-ui-value-drift` (sebaris)   | Bahasa Inggris yang ditulis ulang** nilai** tidak meninggalkan terjemahan basi                                                                                                                               | Ya (hanya mode rilis) |
| `check-new-key-coverage` (sebaris) | A** baru** Kunci bahasa Inggris diterjemahkan di setiap lokal — penanda `__MISSING__:` ditolak                                                                                                               | Ya (hanya mode rilis) |
| `check-key-completeness` (sebaris) | Setiap katalog UI (dan, dengan `--catalog=cli`, setiap katalog CLI ) membawa set kunci `en.json` nya; dalam mode `pr`, setiap katalog PR berubah terhadap dirinya sendiri di basis penggabungan              | Ya (kedua mode)       |
| `check-translation-ratio`          | Rasio terjemahan nyata per lokal (identik dengan bahasa Inggris / placeholder / daun yang hilang di luar daftar yang diizinkan) tidak boleh melebihi `config/quality/i18n-translation-baseline.json` + slack | Ya (hanya mode rilis) |

Membutuhkan `fetch-depth: 0` — gerbang penyimpangan nilai berbeda `en.json` dengan basis penggabungan.

**Dua mode (sejak 13-11-2026).** Sebuah fitur PR menambahkan atau menulis ulang kunci di `en.json` (dan `bin/cli/locales/en.json`) dan tidak menyentuh lokal lain; `check:pr-derived-paths` (pekerjaan `pr-test-policy`, keluarga `config/quality/derived-paths/translation.json`) gagal dalam fitur PR yang gagal. Lokal lainnya diselesaikan satu kali per rilis oleh `release:refresh-derived`, yang memanggil `syncUiKeys()` di `scripts/i18n/sync-ui-keys.mjs` (tambahkan kunci yang hilang, pangkas kunci yang hilang, tandai terjemahan bahasa Inggris yang ditulis ulang dengan `rewrittenSinceRef`, terjemahkan), atau dengan gelombang terjemahan. Gerbang membaca mode dari `scripts/check/lib/gateMode.mjs`: dalam mode `pr` (fitur PRs, `merge_group`, `omni-queue/**`) gerbang mode rilis di atas mencetak `SKIP reason=pr-mode` dan keluar 0; dalam mode `release` (rilis PR, mendorong ke `main`, `workflow_dispatch`, eksekusi lokal) mereka ketat seperti sebelumnya, dan pada rilis PR yang sadar akan perbedaan mendapatkan `BASE_REF=origin/main`, sehingga mereka menilai setiap kunci yang ditambahkan atau ditulis ulang oleh siklus. Pratinjau putusan fitur-PR secara lokal dengan `--mode=pr`.

PR yang masih mengubah katalog lokal dalam mode `pr` (gelombang terjemahan, penyegaran rilis, perbaikan hanya terjemahan) tidak dilewati: `check-key-completeness` menilai setiap katalog yang diubahnya terhadap katalog yang sama di basis penggabungan (`scripts/i18n/lib/touched-catalogs.mjs`) dan gagal pada kunci yang hilang dari katalog, kunci yang `en.json` tidak miliki, terjemahan nyata berubah menjadi penanda `__MISSING__:` atau ke dalam teks bahasa Inggris, atau nilai yang tidak lagi menginterpolasi placeholders/tags dari string bahasa Inggris yang tidak disentuh PR. Katalog baru di PR harus memuat seluruh set kunci `en.json`. Itu mencakup, untuk katalog yang disentuh PR, rasio dan gerbang paritas CLI yang akan dilihat.

Pengujian unit paritas lokal (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) mengikuti mode yang sama melalui `tests/_helpers/localeParityMode.ts`: dalam mode `pr` mereka melewatkan pernyataan paritas kunci dan membiarkan rilis menyegarkan paritas placeholder kunci yang bahasa Inggrisnya berubah sejak basis penggabungan (setiap kunci ketika checkout dangkal tugas pengujian unit tidak dapat membacanya). Penolong itu adalah** hanya** mode sanksi-lompatan bersyarat: `check:test-masking` menghitung `.skip(` dan `{ skip: true }` tetapi bukan `{ skip: "<reason>" }` yang dihitung yang dikembalikannya, jadi `tests/unit/locale-parity-mode.test.ts` menyematkan daftar tes yang diizinkan untuk menggunakannya — menambahkan satu adalah edit yang ditinjau ke daftar itu.

#### `check-ui-value-drift` — gerbang terjemahan basi

Menangkap regresi i18n yang secara struktural tidak dapat dilihat oleh gerbang lain: nilai bahasa Inggris ditulis ulang dan terjemahan yang berasal dari bahasa Inggris _sebelumnya_ tetap tertinggal, sehingga pengguna non-Inggris terus membaca salinan dengan kata-kata percaya diri, yang sekarang salah.

Ini dikirimkan secara nyata. `oauthModal.googleOAuthWarning` ditulis ulang ketika pembantu login Antigravity mendarat (#5203);** 39 dari 43 lokal** terus mengirim pesan teks kepada operator untuk "menyalin URL lengkap dan menempelkannya di bawah" — alur yang tidak dapat diselesaikan untuk penyedia itu. Itu luput dari perhatian sampai #8463 karena:

- `sync-ui-keys` hanya mengisi ulang kunci yang ada** absen** , tidak pernah seperti itu** basi** ;
- `check-ui-keys-coverage` menghitung kunci _presence_, jadi skor terjemahan basi sudah tercakup;
- `check-translation-drift` melacak cermin dokumentasi `docs/i18n/<locale>/**.md` — tidak pernah terbaca `src/i18n/messages/*.json`. Ini berjalan dalam pekerjaan `docs-sync-strict`: penasehat tentang PRs, ketat pada push dan setiap malam; gelombang terjemahan menyegarkan cermin, bukan fitur PR.

**Sadar akan perbedaan, tidak didukung oleh baseline.** Ini membandingkan `en.json` di basis penggabungan dengan pohon kerja; untuk setiap kunci yang nilai bahasa Inggrisnya berubah, lokal mana pun yang masih memiliki terjemahan yang belum tersentuh akan menjadi basi. Ini dengan sengaja** membekukan utang yang sudah ada sebelumnya** — a diff tidak dapat mengungkapkan dari bahasa Inggris kuno mana terjemahan lama itu berasal, jadi gerbang hanya menilai apa yang disentuh oleh perubahan saat ini. Alternatifnya (garis dasar hash per kunci) akan memakan biaya file yang dihasilkan ~ 600 KB, 3 × garis dasar terbesar yang ada, berputar pada setiap i18n PR.

Dua cara untuk memuaskannya:

1. memperbarui terjemahan yang terpengaruh, atau
2. atur ke `__MISSING__:<new english>` — runtime lalu sajikan bahasa Inggris yang dikoreksi (`src/i18n/request.ts::deepMergeFallback`, #7258) dan antrean kunci untuk terjemahan.

Jika stringnya** arti** berubah, lebih suka** mengganti nama kunci** : kunci baru tidak dapat mewarisi terjemahan lama. Itulah pola #8463 yang digunakan.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Keluar dari 0 dengan `SKIP reason=base-unresolved` ketika katalog dasar tidak dapat dibaca (klon dangkal tanpa referensi dasar), mencerminkan `check-openapi-breaking`. Hanya mode rilis: fitur PR menulis ulang bahasa Inggris dan berhenti di situ; penyegaran rilis menandai terjemahan yang ditinggalkannya (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, sama `findStaleTranslations`).

### Pekerjaan: `i18n`

Matriks validasi i18n lengkap (satu pekerjaan per lokal). Seluruh pekerjaan bersifat penasehat.

| Naskah                          | Memvalidasi                      | Pemblokiran                                                    |
| ------------------------------- | -------------------------------- | -------------------------------------------------------------- |
| `validate_translation.py quick` | Kelengkapan terjemahan per lokal | **Penasihat** (`continue-on-error: true` di seluruh pekerjaan) |

### Pekerjaan: `pr-test-policy`

Hanya berjalan pada permintaan tarik.

| Naskah                 | Memvalidasi                                                                                                                                     | Pemblokiran |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| `check:pr-test-policy` | PRs yang mengubah kode produksi di `src/`, `open-sse/`, `electron/`, atau `bin/` harus menyertakan atau memperbarui pengujian (Aturan Keras #8) | Ya          |
| `check:test-masking`   | File pengujian yang diubah tidak mengurangi jumlah pernyataan bersih atau menambahkan tautologi `assert.ok(true)`                               | Ya          |
| `check:pr-evidence`    | PR body mengutip bukti test/VPS untuk perubahan tersebut (mekanisasi Aturan Keras #18 dengan mengambil prosa PR — rapuh, lihat Backlog)         | Ya          |

### Pekerjaan: `test-vitest`

Berjalan setelah `build`. Blok bergabung jika gagal.

| Rangkaian        | Memvalidasi                                  | Pemblokiran                                                                                                                                         |
| ---------------- | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | server MCP, autoCombo, cache — vitest runner | Ya                                                                                                                                                  |
| `test:vitest:ui` | komponen UI menguji — vitest runner          | **Pemblokiran** — kegagalan yang sudah ada sebelumnya secara eksplisit dikecualikan dalam `vitest.config.ts`; kegagalan baru menggagalkan pekerjaan |

### Pekerjaan: `test-doc-pinned`

Berjalan berdasarkan permintaan tarik tanpa kode yang mengubah dokumen atau katalog pesan (`code != 'true'` dan `docs == 'true'` atau `i18n == 'true'`). Blok digabungkan jika gagal (kondisi penerimaan `pr-without-code`, yang mencerminkan `if` pekerjaan).

PR seperti itu melewatkan pekerjaan unit, Vitest dan integrasi, tetapi beberapa tes membaca dokumen atau katalog sebagai file (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). Hingga 28-11-2026, mereka hanya berjalan di kumpulan omni-antrian, di mana docs PR yang melanggar satu mengubah seluruh kumpulan menjadi merah.

| Naskah                                        | Melakukan                                                                                                                                     |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Mencantumkan file pengujian yang dilacak yang memberi nama dokumen atau katalog yang diubah, atau direktori yang memuatnya                    |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Jalankan daftar itu dengan perintah `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` dan `test:vitest:ui`, baca dari `package.json` |

File yang diubah dibaca dari komit penggabungan permintaan tarik, induk pertama terhadap penggabungan (`git diff --name-only --no-renames HEAD^1 HEAD`): apa yang PR ubah di atas ujung dasar, dengan kedua jalur penggantian nama. Pekerjaan tidak menyebutkan nama peristiwa SHA dan tidak mengambil apa pun, dan gagal jika checkout bukan gabungan dua orang tua.

Pengujian memberi nama file berdasarkan jalur literal, dengan impor (relatif, atau melalui alias `@/` dan `@omniroute/open-sse/` ), atau dengan templat dengan interpolasi, yang direktori statisnya dihitung ( nama `docs/i18n/${locale}/...` `docs/i18n`). Satu tingkat pembantu diikuti: modul non-tes di bawah `tests/` atau `scripts/` yang memberi nama pin file yang diubah setiap tes yang mengimpornya atau memberi nama jalurnya. Pilihannya salah saat menjalankan tes. File yang tidak dikumpulkan oleh rangkaian pekerjaan ini (spesifikasi e2e, pengujian sub-paket) dicantumkan dalam ringkasan pekerjaan dan tidak dijalankan.

Pilihan kosong mengakhiri pekerjaan sebelum instalasi apa pun. Dengan kode diff, pekerjaan dilewati: pekerjaan unit, Vitest, dan integrasi dijalankan setiap pengujian.

Apa yang masih tidak bisa dilihat oleh seleksi, sehingga masih berjalan hanya dalam batch:

- sebuah dokumen yang dicapai melalui dua atau lebih modul pembantu (penolong dari seorang pembantu);
- dokumen yang dibaca oleh skrip yang dihasilkan pengujian tanpa menyebutkan jalur skrip sebagai literal, atau oleh modul di bawah `src/` atau `open-sse/` yang diimpor oleh pengujian.

### Alur kerja malam (dijadwalkan, disarankan)

Ini berjalan pada jadwal cron (dan `workflow_dispatch`), tidak pernah pada PRs. Semuanya bersifat penasehat.

| Alur kerja             | Memvalidasi                                                                                                                                                                   | Pemblokiran   |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| `nightly-property`     | tes properti pemeriksaan cepat dengan seed acak + jumlah run yang tinggi                                                                                                      | **Penasihat** |
| `nightly-resilience`   | gerbang pertumbuhan tumpukan, injeksi kesalahan kekacauan, k6 load/soak                                                                                                       | **Penasihat** |
| `nightly-llm-security` | promptfoo injection guard (mode blok) probe + garak (dilewati tanpa rahasia penyedia)                                                                                         | **Penasihat** |
| `nightly-schemathesis` | kontrak OpenAPI fuzzing (skematesis) terhadap OmniRoute langsung menggunakan pelanggaran spesifikasi permukaan `docs/openapi.yaml` — / 500 yang tidak tertangani (Fase 8 B.4) | **Penasihat** |
| `nightly-mutation`     | Skor pengujian mutasi Stryker pada jalur unit cepat — yang bertahan dari mutan menunjukkan pernyataan yang lemah                                                              | **Penasihat** |
| `nightly-compat`       | Matriks kompatibilitas mesin node di seluruh rentang `engines.node` yang didukung                                                                                             | **Penasihat** |

Release-Green (`nightly-release-green.yml`) juga menjalankan `check:fresh-install-natives` dalam sapuan terjadwalnya, tidak pernah dalam keadaan mendesak. Ini menyelesaikan dependensi yang kami nyatakan seperti yang dilakukan `npm install -g omniroute`, tanpa lockfile atau `overrides` kami, dan tidak mengunduh paket apa pun. Paket asli yang menghasilkan beberapa versi adalah HARD. Hanya paket asli yang lebih baru dari `package-lock.json` yang terdaftar. Jika npm tidak terselesaikan, item tersebut dilaporkan sebagai DRIFT, `not measured`.

`tests/unit/build/package-rehearsal-contract.test.ts` menyimpan `ci.yml`, `preview-artifact.yml`, Release-Green dan `preflight-build.sh` pada paket yang dikirimkan `npm-publish.yml` : skrip yang sama yang mengubah kontennya, dalam urutan yang sama, dan opsi boot yang sama. `check:pack-boot` menghasilkan perintah CLI untuk paketnya sendiri dan kemudian memulihkan file yang dikomit.

Garis dasar kinerja (heap, TTFB, build time) dicatat, bukan dibatasi: lihat [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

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

`check:boundary:ratchet` menerapkan aturan yang sama pada nomor tunggalnya (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): pada peristiwa PR, baik gerbang cepat `quality.yml` maupun tugas lint `ci.yml` melewati basis PR SHA, penerapan dasar diukur dari ekspor `git archive`, dan PR hanya gagal jika jumlah tepi `open-sse → src` melebihi jumlah `metrics.boundaryOpenSseToSrc` dan jumlah dasar yang lebih besar. Penyimpangan dasar di atas langit-langit dilaporkan (`base drift herdado`) tetapi tidak pernah memberikan warna merah pada PR yang tidak bersalah; push → main mempertahankan batas tertinggi, dan basis yang tidak dapat diselesaikan SHA kembali ke sana dengan peringatan. Pada kegagalan relatif, gerbang mencantumkan hingga sepuluh tepi impor yang tidak ada di pangkalan sebagai `[boundary] new edge: <from> → <to>` sebelum putusan dan melaporkan berapa banyak tepi yang dihilangkan. Dalam Tindakan GitHub, setiap tepi yang terdaftar juga menghasilkan anotasi kesalahan, ditautkan ke file yang diimpor ketika jalurnya sesuai dengan batas tampilan 200 karakter dan tidak berisi penanda perintah alur kerja `##[` yang lama.

Kandidat omni-antrean (dorongan ke `omni-queue/**`, lihat [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) mendapat perlakuan yang sama seperti permintaan tarik: kedua alur kerja melewati basis kandidat (`needs.changes.outputs.candidateBase`) sebagai `--base-ref`, dan `check:ts7-diagnostics-ratchet` juga menentangnya. Untuk dua gerbang kode baru, basis perbandingannya adalah SHA itu sendiri, bukan induk pertama dari komit penggabungan teratas, sehingga setiap permintaan penarikan dari batch akan dinilai.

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

### gerbang paritas set kunci `check-key-completeness` —

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, pekerjaan `i18n-ui-coverage`). Membandingkan kumpulan kunci daun dari setiap `src/i18n/messages/<locale>.json` dengan `en.json` dan gagal pada setiap daun yang tidak ada atau tambahan, terlepas dari kapan kunci tersebut ditambahkan. `__MISSING__:` placeholder dihitung sebagai sekarang (kontennya adalah urusan gerbang rasio). Ini adalah pelengkap mutlak dari dua gerbang diff-based/percentage : `check-ui-keys-coverage` menerapkan 80 % lantai per lokal (43 kunci yang hilang dari ~ 13.000 masih terbaca 99,7 %) dan `check-new-key-coverage` hanya menilai kunci yang ditambahkan PR ke `en.json`. Batch lokal dihasilkan dari `en.json` pada hari cabangnya dipotong dan diterjemahkan selama berhari-hari sementara basis terus menambahkan kunci; kumpulan PR tidak menambahkan kunci itu sendiri, jadi kedua saudara kandung tetap diam ketika kumpulan 1 (#13044) melakukan kekurangan 43 kunci di sembilan lokasi dan kumpulan 2 (#13660) kekurangan 10 kunci dalam delapan (15-09-2026). Perbaiki warna merah dengan `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; daun `extra` berarti sumber menjatuhkannya — `sync-ui-keys` menjatuhkannya (`--prune-extra`, default). `--warn` melaporkan tanpa gagal. `--catalog=cli` menjalankan perbandingan yang sama pada `bin/cli/locales` (`npm run i18n:check-keys:cli`); kedua langkah tersebut ada di pekerjaan `i18n-ui-coverage`. Pemeriksaan absolut hanya pada mode rilis: fitur PR melihat `SKIP reason=pr-mode` dan perbaikan berjalan pada penyegaran rilis atau gelombang terjemahan, tidak pernah pada fitur PR; PR yang mengubah katalog lokal akan menilai masing-masing katalog berdasarkan basis penggabungan (lihat "Dua mode" di bawah pekerjaan `i18n-ui-coverage`).

### `check-new-key-coverage` — gerbang i18n kunci baru

Saudara dari `check-ui-value-drift`. Yang itu menangkap nilai bahasa Inggris** ditulis ulang** sementara terjemahannya tertinggal; yang ini menangkap kunci bahasa Inggris itu** ditambahkan** sementara beberapa daerah tidak pernah menerimanya.

`check-ui-keys-coverage` tidak dapat melihat kelas ini: ia menerapkan persentase minimum per lokal, dan sebelas kunci yang hilang dari ~ 13.000 meninggalkan cakupan pada 99,9%. Persentase per bahasa tidak dapat menyatakan "fitur ini dikirimkan tanpa diterjemahkan" — seluruh fitur dapat mendarat di lokal baru tanpa teks dan tidak pernah memindahkan nomornya.

Insiden yang dikodekannya: Fase 3 Kanvas Orkestrasi menerjemahkan sebelas kuncinya ke 42 lokasi yang ada pada saat itu. Beberapa jam kemudian kelompok berbahasa UE (#13044) membawa repo tersebut ke 51 lokal, dan sembilan pendatang baru (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) tidak pernah menerimanya. `deepMergeFallback` menggantikan kunci yang tidak ada dalam bahasa Inggris, jadi mode kegagalannya adalah UI yang tidak diterjemahkan, bukan UI — nyata, dan tidak bersuara berdasarkan konstruksi.

Seperti saudaranya** sadar akan perbedaan** , membandingkan bahasa Inggris di basis penggabungan dengan pohon yang berfungsi, sehingga kesenjangan yang sudah ada sebelumnya tetap beku dan gerbang tidak memerlukan migrasi untuk diaktifkan.

**Penanda `__MISSING__:<english>` tidak memuaskannya (sejak 17-09-2026).** Dulunya adalah penangguhan — yang terdokumentasi, runtime kembali ke bahasa Inggris yang benar — hingga delapan fitur PRs pada 16-09-2026 menambahkan 61 kunci dan mencap penanda ke semua 65 lokal alih-alih menerjemahkan: gerbang ini menerima semuanya, tidak ada yang memblokir PRs, dan gerbang rasio terjemahan nyata pemblokiran kemudian gagal pada tip rilis untuk semua orang (pt-BR 3.2 % > 2.5 % + 0,5). Sebuah penanda kini dinilai sebagai terjemahan yang tidak ada. Mode rilis hanya sejak 13-11-2026: fitur PR melihat `SKIP reason=pr-mode`, dan pada rilis PR (`BASE_REF=origin/main`) gerbang menilai setiap kunci yang ditambahkan siklus. Perbaiki warna merah pada penyegaran rilis atau gelombang terjemahan dengan `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, atau semua lokal secara paralel dengan `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, menolak untuk memulai tanpa `OMNIROUTE_TRANSLATION_*` env). Kunci yang harus tetap dalam bahasa Inggris (nama product/engine/flag yang disematkan) termasuk dalam `scripts/i18n/untranslatable-keys.json`, tidak pernah berada di belakang penanda. `vi` langsung melarang penanda (`tests/unit/i18n-vi-completeness.test.ts`).

### `check-vitest-exclusions` — gerbang tes parkir

File dalam daftar `exclude` `vitest.config.ts` adalah tes yang tidak berjalan, dan sepertinya mencakup siapa pun yang membaca pohon tersebut. Enam puluh dua file terakumulasi di belakang komentar `// #8618 — pre-existing failure; remove this exclusion when fixed`. Masalah #8618 ditutup pada 11-08-2026 sementara daftar yang dilacaknya bertambah dari 45 entri menjadi 62, masing-masing entri baru mewarisi komentar yang menunjuk pada masalah yang sudah mati. Ketika daftar itu akhirnya diukur file demi file (#13204),** 51 dari 62 lolos melawan pohon saat ini tanpa perubahan sumber** .

Gerbang memerlukan setiap pengecualian yang menyelesaikan file nyata untuk (a) memberi nama masalah pelacakan dan (b) muncul di `config/quality/vitest-exclusions.json` dengan status terukurnya, jadi menambahkan satu adalah perbedaan yang dapat ditinjau dalam file khusus daripada satu baris lagi dalam larik 60 entri. Ia sengaja tidak menjalankan kembali pengujian yang dikecualikan — yang memerlukan waktu ~ 10 menit dan termasuk dalam pekerjaan berkala; catatan inventaris kapan masing-masing terakhir diukur.
