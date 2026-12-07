# Quality Gates Reference (Bahasa Melayu)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Dokumen ini ialah rujukan berwibawa untuk semua gerbang kualiti CI dalam OmniRoute.
Ia menerangkan setiap gerbang, perkara yang disahkan, tugas CI yang menjalankannya, sama ada ia menggunakan
garis dasar ratchet atau dasar lulus/gagal, dan sama ada ia menyekat binaan atau sekadar bersifat nasihat.

Untuk ringkasan pendek dan dasar senarai dibenarkan, lihat bahagian "Gerbang Kualiti & Ratchet"
dalam `AGENTS.md`. Untuk penilaian kritikal, pengelasan kematangan dan pelan replikasi
bebas alat bagi sistem yang sama, lihat
[Playbook Gerbang Kualiti](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Inventori gate dan profil pelaksanaan

### Kemasukan calon

Aliran kerja CI dan Quality Gates masing-masing menghasilkan keputusan yang stabil: `Gate / CI` dan
`Gate / Quality`. Dasar kemasukan berversi mereka menyenaraikan setiap tugas huluan sebagai wajib atau nasihat. Tugas wajib yang berkenaan mesti berjaya: keputusan yang tiada,
dibatalkan, dilangkau, tertangguh dan tidak diketahui tidak boleh menetapkan PASS. Pengelasan docs-only atau catalog-only yang sah boleh menjadikan lane kod tidak berkenaan;
PR tanpa kod kemudiannya perlu menjalankan tugas `test-doc-pinned` (syarat `pr-without-code`) sebagai ganti;
PR draf bukan calon yang diterima. Label `hotfix` tidak mengecualikan keperluan bukti.

Kedua-dua aliran kerja meliputi PR ke dalam cawangan main/release, push ke `main`, penghantaran manual
dan peristiwa merge-group. Push, dispatch dan merge-group menjalankan pemilihan penuh. Push ke `release/**`
tidak memulakannya (2026-10-18): setiap perubahan telah menjalankan matriks pada PRnya
dan gabungan yang telah digabungkan ialah tugas Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane).
Fork dan kumpulan gabungan menggunakan runner dihoskan untuk tugas yang sebaliknya memilih runner kendiri;
kapasiti dihoskan yang mencukupi mesti disahkan sebelum pelancaran.

PR biasa menjalankan pemilihan pantas. Lane `full-code` bagi dasar kemasukan
(artifak pakej, smoke Electron, Bun SQLite, klien ekosistem dan protokol) hanya berjalan pada draf baris gilir Mergify atau pada larian penuh:
`gh workflow run ci.yml --ref <branch>`. Suite integrasi (`test-integration`, dua
pecahan) meninggalkan lane tersebut pada 2026-11-28 dan berjalan pada setiap PR kod yang sedia: ketika ia hanya berjalan dalam kelompok omni-queue, PR yang memecahkan ujian integrasi menjadi hijau secara sendiri dan merah dalam kelompok.

E2E pelayar (`test-e2e`, sembilan pecahan, syarat `e2e-surface`) meninggalkannya pada 2026-11-29 atas
sebab yang sama: #21442 mengubah modal papan pemuka, melangkau E2E pada CI sendiri dan gagal dalam spesifikasi pada kelompok omni-queue. Larian penuh masih menjalankannya untuk setiap diff dengan kod yang bukan tests-only.
PR yang sedia menjalankannya, dan `Gate / CI` memerlukannya, apabila diff menyentuh permukaan E2E;
PR lain melangkauinya. Permukaan itu ialah satu output pengelas, `e2eSurface`
(`touchesE2eSurface()` dalam `scripts/quality/classify-pr-changes.mjs`), yang dibaca oleh kedua-dua syarat `if` tugas dan
syarat kemasukan. Ia membaca perkara yang diubah oleh PR di atas hujung asas: fail bagi commit gabungan yang diperiksa oleh larian, berbanding induk pertamanya
(`scripts/quality/pr-merge-files.mjs`, dihantar dengan `--e2e-surface-from`). Flag lain membaca
`base.sha..head.sha`, dan pada PR yang ketinggalan daripada asasnya diff itu turut menyenaraikan, secara terbalik, perkara yang diubah oleh asas sejak titik percabangan (#21344, 103 commit ketinggalan: 333 fail berbanding 8). Apabila senarai commit gabungan tidak dapat dibaca, `e2eSurface` ialah `true`. Permukaannya:

- antara muka: domain perubahan `ui` (`src/app/(dashboard)/**` dan
  `src/shared/components/**`), bahagian lain `src/app/**` tanpa `src/app/api/**` dan tanpa pengendali laluan (halaman di luar papan pemuka, susun atur, `globals.css`, halaman ralat) dan kit vendor `packages/ui-kit/**`, dalam setiap kes tanpa ujian dan dokumen masing-masing;
- entri yang dilalui oleh setiap halaman: `src/proxy.ts` dan `src/server/authz/**` (saluran paip authz menentukan akses kepada setiap halaman, termasuk laluan ke `/login`), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (penaiktarafan `next`, `react` atau `@playwright/test`
  mengubah aplikasi atau runner suite itu sendiri), `src/i18n/request.ts` dan
  `src/i18n/routeNamespaces.generated.json`, tanpa ujian dan dokumen masing-masing;
- fail suite itu sendiri: `tests/e2e/**` tanpa fail `*.test.*` di dalamnya (`ecosystem`,
  `protocol-clients` dan `system-failover` tergolong dalam tugas lain; `testMatch` Playwright ialah
  `**/*.spec.ts`, jadi yang dikira ialah spesifikasi dan modul di sebelahnya yang diimport olehnya),
  `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` dan `scripts/dev/run-next-playwright.mjs` (pelayan yang dimulakan oleh Playwright).

Ditinggalkan dengan sengaja, supaya PR sedemikian masih memenuhi spesifikasi E2E terlebih dahulu dalam kelompok omni-queue:

- `package.json` sahaja: skripnya kerap berubah dan tidak mengubah aplikasi (penaiktarafan kebergantungan
  turut mengubah `package-lock.json`, yang dikira);
- `public/**`: fail statik yang disediakan oleh pelayan seadanya;
- `src/i18n/messages/**`: diff catalog-only bukan kod, jadi binaan yang diperlukan oleh tugas E2E tidak dijalankan untuknya, dan gelombang terjemahan tergolong dalam keluaran;
- hook dan stor dikongsi di luar laluan tersebut: tiada awalan laluan yang mengehadkannya tanpa graf import;
- kod backend: `src/app/api/**` dan setiap pengendali laluan Next
  (`route.ts`, `.tsx`, `.js`, `.mjs`) di tempat lain di bawah `src/app/**`, seperti `src/app/a2a/route.ts`
  dan `src/app/healthz/route.ts`. Pengendali di bawah `src/app/(dashboard)/**` kekal dalam domain `ui`.

PR yang perlu menjalankan sembilan pecahan sebelum `Gate / CI` disebabkan syarat ini, selain PR ciri pada permukaan:

- PR keluaran ke `main`, sebaik sahaja keluar daripada draf: commit gabungannya membawa keseluruhan kitaran;
- PR penyegerakan semula (`main` ke `release/vX.Y.Z` seterusnya) yang gabungannya membawa fail antara muka atau salah satu entri di atas;
- PR robot daripada `chore/derived-refresh` apabila ia mengubah `config/quality/e2e-timings.json`.

Setiap resit JSON mengenal pasti SHA yang diperiksa, larian aliran kerja dan percubaan.
CLI menolak ketidakpadanan SHA checkout/peristiwa. Ujian aliran kerja mengikat keahlian dasar
kepada senarai `needs` tugas keputusan supaya lane baharu atau yang dibuang tidak boleh hilang secara senyap.
Resit tersebut meliputi aliran kerja masing-masing, bukan penerbitan, penggunaan atau bahagian dalaman
pengimbas nasihat yang sedia ada. Mengaktifkan kedua-dua nama semakan dalam peraturan cawangan ialah
perubahan pentadbiran yang berasingan; menambah tugas ini tidak dengan sendirinya melindungi cawangan.

### Baris gilir gabungan

> **2026-11-19: baris gilir gabungan Mergify telah dihentikan** (keputusan pemilik). `.mergify.yml` tidak
> lagi mentakrifkan baris gilir dan menolak arahan Mergify yang menggabungkan atau menulis semula pull request.
> PR keluaran digabungkan secara manual mengikut set peraturan repositori "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) sehingga omni-queue berjalan dalam mod langsung, dan melalui
> omni-queue selepas itu ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). Pengendalian aliran kerja terhadap draf Mergify
> yang diterangkan di bawah masih berada dalam `ci.yml` dan `quality.yml`, tetapi tiada draf Mergify dibuka lagi.

Label `queue` menghantar PR ke baris gilir Mergify (`.mergify.yml`). Mergify membuka PR draf pada
cawangan `mergify/merge-queue/`, CI menjalankan pemilihan penuh di situ, dan PR asal digabungkan
apabila `Gate / CI`, `Gate / Quality` dan `Merge integrity (changelog + generated skills)` lulus.

Selepas dikeluarkan daripada baris gilir, push tidak semestinya memasukkan semula PR ke baris gilir. Komen `@mergifyio queue` padanya.

### Suntingan tajuk/badan PR dan penetapan semula sasaran

`ci.yml`, `quality.yml` dan `api-route-typecheck.yml` mendengar peristiwa `pull_request` `edited`
yang GitHub hantar untuk dua perkara yang berbeza:

- **Perubahan base** (penetapan semula sasaran, seperti pada setiap pembekuan keluaran). Peristiwa itu membawa
  `changes.base`. Pelaksanaan mengesahkan head pada base baharunya sama seperti `synchronize`, dalam
  kumpulan konkurensi dikongsi, jadi ia membatalkan pelaksanaan lapuk pada base lama.
- **Suntingan tajuk atau badan** (`changes.title` atau `changes.body`, tanpa `changes.base`). Bot membuat
  beberapa suntingan bagi setiap pull request: Mergify menulis ringkasan baris gilirnya ke dalam drafnya,
  CodeRabbit menulis ringkasannya, dan aplikasi Blacksmith menulis pengaki. Pelaksanaan sedemikian mengambil
  kumpulan konkurensi tersendiri (`-metadata-edit-<run_id>`), jadi ia tidak dapat membatalkan pelaksanaan
  sebenar pada head yang sama, dan setiap kerja dilangkau, termasuk `Merge integrity`. Pelaksanaan itu berakhir
  dengan status `skipped`.

Peristiwa `edited` yang tidak menamakan sebarang perubahan akan menjalankan semuanya.

Kerja yang dilangkau dinamakan berdasarkan ekspresi `name:` yang belum dinilai, jadi setiap kerja yang
semakannya dibaca oleh pengguna hiliran berdasarkan nama (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) mempunyai nama ekspresi. Kerja yang dilangkau bagi pelaksanaan suntingan
kemudian tidak pernah mengambil nama yang diperlukan, dan semakan pelaksanaan sebenar kekal sebagai yang
terbaharu dengan nama tersebut untuk cawangan, Mergify dan omni-queue. Semakan yang dilangkau dengan nama
yang diperlukan akan dibaca sebagai lulus oleh peraturan cawangan dan sebagai gagal oleh Mergify, yang
menyebabkan #18961 dikeluarkan daripada baris gilir pada satu ketika (2026-11-04). omni-queue tidak
membenarkan pelaksanaan yang berakhir dengan `skipped` menggantikan pelaksanaan sebenar pada head tersebut
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)). Kontrak ini dipasak oleh
`tests/unit/ci-mergify-candidate.test.mjs` dan
`tests/unit/merge-queue/workflows.test.mjs`.

### Bukti yang dikekalkan dalam pengurang penerimaan

`scripts/quality/validate-release-acceptance.mjs` mengurangkan pelan yang dibekalkan dan manifesnya; ia
tidak menetapkan bahawa pelan itu meliputi keseluruhan saluran paip keluaran. Laporannya menetapkan
`releaseAcceptance: false` secara jelas, walaupun pelan itu `VERIFIED`. Aliran kerja `release-acceptance.yml`
masih menggunakan lekapan bayangan, bukannya resit binaan, pakej, but atau promosi sebenar.

CLI memerlukan `--evidence-root` untuk mengesahkan bukti yang dikekalkan. Fail diselesaikan sebagai
`<evidence-root>/<artifact_id>/<member>` dan dicincang sebagai SHA-256. Rekod PASS tanpa bukti, fail yang
hilang atau berubah, laluan tidak selamat atau pautan simbolik menghalang pengesahan. Fail yang hilang
tidak setara dengan log berjaya yang kosong. Pemeriksaan SHA/run/attempt sedia ada kekal bebas: bait yang
sepadan tidak dapat menyelamatkan resit yang lapuk. Integriti fail bukan bukti keaslian pelaksanaan atau
promosi artifak.

### Inventori imbasan statik

Inventori alias npm berversi dan keahlian imbasan statik berada dalam
`config/quality/gate-manifest.json`. Jalankan `npm run check:gate-manifest` untuk mengesahkan nama skrip
dan arahan tepat terhadap `package.json`; penambahan, pengalihan keluar dan perubahan arahan menyebabkan
cangkuk tempatan serta kerja pengelasan perubahan dalam CI gagal. Alias bukan kerja aliran kerja, tika matriks
atau kes ujian: bilangan ini tidak boleh dipersembahkan sebagai saling boleh tukar.

Gunakan `npm run quality:scan -- --list` atau `npm run quality:scan:fast -- --list`
untuk memeriksa alias yang dipilih tanpa melaksanakannya. Pelaksana memanggil titik masuk npm, jadi masa
jalanannya (termasuk Bun apabila dikonfigurasi) dikekalkan. Manifes merekodkan alias di luar profil tersebut
sebagai alias yang dipanggil secara berasingan, dan arahan penyelenggaraan dilarang dalam profil imbasan
baca sahaja.

Profil ini hanya meliputi imbasan statik. Profil ini tidak memperakui ujian produk, liputan, pemakejan,
semakan luaran atau penerimaan keluaran lengkap calon. Kemasukan aliran kerja menggunakan
`config/quality/admission-policy.json` yang dipautkan dan `scripts/quality/admission-verdict.mjs`. Profil
pemerhati keluaran kekal berasingan; periksa semakan dan resit yang berkenaan secara bebas. Arahan statik
pemerhati penuh diisytiharkan dalam `config/quality/release-green-static-profile.json`, termasuk
`audit:deps`, pemilihan ujian mutasi dan semakan terjemahan. Pemuat mengesahkan arahan npm terhadap
package.json serta pengisytiharan CI/Quality yang dimodelkan; ia menolak perubahan dan bukannya melaksanakan
token shell sebagai argumen. Output SKIP/INCOMPLETE pengimbas yang diperlukan tidak dapat menetapkan PASS.
Profil tersebut merekodkan pengecualian luarannya dan tidak menggantikan bukti liputan terhos, matriks ujian,
pakej atau penggunaan. Inventori berbentuk prosa di bawah ialah rujukan, bukan bukti bahawa sesuatu gate
sebenarnya telah dijalankan.

Skrip berada di bawah `scripts/check/` (gate dasar) dan `scripts/quality/` (enjin ratchet).
Sumber kebenaran CI ialah `.github/workflows/ci.yml`.

### Laluan pantas PR keluaran (`quality.yml`)

`.github/workflows/quality.yml` melengkapi CI pada PR main/release,
push ke `main`, dispatch dan kumpulan merge. PR menggunakan pemeriksaan pantas
yang ditapis mengikut laluan. Binaan pendua yang dinyahdayakan secara kekal telah
dialih keluar; pemeriksaan bina/pakej/boot sebenar kekal dalam CI.
Suite unit dan vitest hanya dijalankan dalam CI (`Unit Tests (N/16)` dan `Vitest`).

| Job                                              | Skop                                                                                                                                         | Menyekat          |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `Docs Gates (fast-path)`                         | PR dokumen/kod; rujukan docs API dan docs-all                                                                                                | Ya                |
| `Fast Quality Gates`                             | PR kod; pemeriksaan statik yang tidak dijalankan oleh job ci.yml, ratchet kod baharu, ratchet TS7, ujian adik-beradik yang terlupa (nasihat) | Ya                |
| `Impacted unit tests (TIA shadow)`               | PR kod; ujian unit yang terjejas oleh perubahan, sebagai bukti untuk #8084 (di luar `Gate / Quality`)                                        | Tidak             |
| `Merge integrity (changelog + generated skills)` | PR bukan draf; penyegerakan changelog dan kemahiran yang dijana                                                                              | Ya, termasuk fork |

#### Laporan ujian adik-beradik yang terlupa

`npm run check:forgotten-sibling-tests` dijalankan sebagai langkah nasihat dalam `Fast Quality Gates` dan menggunakan semula
penyelesai import di sebalik peta impak ujian.
Bagi setiap modul produksi yang berubah, ia melaporkan rantai deterministik
`changed module/symbol -> static consumer -> candidate sibling test` apabila ujian calon
tiada dalam diff pull request. Ringkasan Markdown dan hasil JSON disimpan sebagai
artifak aliran kerja `forgotten-sibling-tests` untuk penentukuran sebelum sebarang pelancaran yang menyekat.

Eksport semula barrel dan import dinamik hanyalah diagnostik penyelesaian; kedua-duanya tidak pernah menghasilkan
dapatan yang menyekat. Pengecualian yang telah disemak berada dalam
`config/quality/forgotten-sibling-allowlist.json`. Setiap entri mesti menamakan consumer dan ujian calon,
memberikan rasional khusus, serta memautkan isu atau pull request GitHub. Entri yang tidak sah menyebabkan proses gagal secara tertutup. Pengecualian tidak boleh menyekat ujian calon yang dipadamkan atau diff yang menambah `.skip`/`.todo`;
pelemahan assertion dan penyamaran lain kekal di bawah tanggungjawab gate
`check:test-masking` yang menyekat secara bebas.

### Job: `lint`

Dijalankan untuk perubahan kod dalam PR yang diterima ke `main` atau `release/**`. Menyekat merge jika gagal.

| Skrip (`npm run ...`)             | Mengesahkan                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Menyekat                                |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `check:node-runtime`              | Versi Node.js berada dalam julat yang disokong                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Ya                                      |
| `check:cycles`                    | Import bulat merentas semua `src/` + `open-sse/` (berasaskan AST, `paths` tsconfig diselesaikan). Keluar dengan kod 1 secara lalai apabila terdapat sebarang kitaran (gagal secara tertutup sejak #15281) dan menyenaraikan SCC. `check:cycles:ratchet` (yang dijalankan oleh CI) menyekat apabila bilangan melebihi siling `metrics.cycles` dalam `quality-baseline.json` — kini 14, `direction: down`, jadi ia hanya boleh menurun (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ya (ratchet)                            |
| `check:boundary`                  | Gandingan `open-sse → src`: import unik dari fail ke fail daripada enjin ke dalam aplikasi (`scripts/quality/measure-boundary.mjs`; senarai edge ialah tunggakan pemulihan pemisahan teras/modul v4). Secara lalai = laporan nasihat (sama seperti `quality:boundary`). `check:boundary:ratchet` (yang dijalankan oleh CI, juga dalam gelung ratchet fast-gates `quality.yml`) menyekat apabila bilangan melebihi siling `metrics.boundaryOpenSseToSrc` dalam `quality-baseline.json` — ditetapkan pada 771 yang diukur, `direction: down`; `--update` hanya menurunkannya; relatif kepada base pada PR (`--base-ref`, lihat di bawah)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ya (ratchet)                            |
| `check:route-validation:t06`      | Skema Zod tersedia pada semua route (dasar Tier 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ya                                      |
| `check:any-budget:t11`            | Kiraan `@ts-expect-error // any` tidak melebihi bajet (catraca Tahap 11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ya                                      |
| `check:provider-consistency`      | Setiap penyedia dalam `providers.ts` mempunyai entri sepadan dalam `providerRegistry.ts` (dan sebaliknya, dalam senarai dibenarkan)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ya                                      |
| `check:model-lifecycle`           | Ketiga-tiga jadual penghalaan yang diselenggara secara manual kekal konsisten dengan syot kilat kitar hayat yang disimpan dalam repositori (#11503): `FITNESS_TABLE` (`taskFitness.ts`) tidak memberikan skor kepada id yang telah dihentikan yang boleh dihalakan oleh `REGISTRY`; setiap sasaran `BUILT_IN_ALIASES` wujud dalam `REGISTRY` dan tiada dalam syot kilat id yang telah dihentikan; setiap id yang telah dihentikan tetapi masih dalam `REGISTRY` dimajukan atau disenaraikan dalam `allowedRetiredInCatalog`; dan tiada sumber atau sasaran `DEFAULT_DEGRADATION_MAP` muncul sebagai telah dihentikan dalam syot kilat tersebut. Ini tidak membuktikan bahawa model sedang disediakan oleh huluan aktif. Luar talian — membuat perbandingan dengan `config/quality/model-lifecycle.json`, yang disegar semula secara manual menggunakan `npm run quality:refresh-model-lifecycle` (rangkaian; tidak disambungkan ke CI). `allowedRetiredInCatalog` ialah mekanisme pengurangan berperingkat: tambah entri hanya bersama isu penjejakan.                                                                                                                | Ya                                      |
| `check:fetch-targets`             | Setiap `fetch("/api/...")` dalam `src/` sisi klien diselesaikan kepada `route.ts` sebenar                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ya                                      |
| `check:deps`                      | Semua kebergantungan yang boleh dipasang dengan `npm install` merentas setiap `package.json` dalam repositori terdapat dalam `dependency-allowlist.json`; pakej baharu yang tidak dipinkan atau dipalsukan ditandai                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ya                                      |
| `audit:deps`                      | Audit npm terhadap kesemua lima fail kunci bebas (root, Electron, pemalam OpenCode v1/v2 dan penyedia). Nasihat berisiko tinggi dan kritikal menyekat permintaan tarik yang mengubah `package.json` atau `package-lock.json` bagi root tersebut, serta setiap pelaksanaan bukan PR (Release-Green malam membuka base-red); permintaan tarik lain menerima amaran. Pengecualian yang disemak dan mempunyai tempoh luput dalam `config/quality/dependency-audit-exceptions.json` (dikongsi dengan `check:vuln-ratchet`) boleh meliputi nasihat yang disenaraikan dan tidak kritikal bagi pakej dev sahaja; lihat "Pengecualian nasihat kebergantungan" di bawah. Audit yang hilang atau gagal adalah TIDAK LENGKAP dan menyekat. Hash kunci mengikut skop dan laporan disimpan.                                                                                                                                                                                                                                                                                                                                                                                         | Ya                                      |
| `check:lockfile`                  | Integriti `package-lock.json` — pendaftaran https, cincangan integriti, tiada penggantian hos                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ya                                      |
| `check:licenses`                  | Senarai benarkan lesen SPDX untuk kebergantungan pengeluaran                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ya                                      |
| `check:tracked-artifacts`         | Tiada artifak binaan / pautan simbolik `node_modules` yang dikomit (turut dijalankan dalam husky pre-commit; pre-push sengaja ringan — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Ya                                      |
| `check:ai-attribution`            | Tiada footer `Co-Authored-By` AI/bot atau footer penjanaan AI dalam komit PR, tajuk atau isi — Peraturan Keras #16 (dalam gelung fast-gates `quality.yml` untuk PR→`release/**` — membaca payload peristiwa, tiada operasi di luar PR — dan langkah khusus PR dalam lint `ci.yml` untuk PR→`main`; turut dalam hook `commit-msg` husky; pengarang bersama manusia dibenarkan; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `check:vitest-exclusions`         | Setiap pengecualian Vitest menamakan isu penjejakan dan muncul dalam `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Ya                                      |
| `check:file-size`                 | Fail sumber (`.ts`/`.tsx` dalam `src/`, `open-sse/`, `electron/`, `bin/`) kekal dalam had `cap` dan fail ujian (`*.test.ts(x)`) dalam `testCap`; fail yang dibekukan dalam `file-size-baseline.json` (`frozen` / `testFrozen`) tidak boleh melebihi saiz yang direkodkan                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ya                                      |
| `check:error-helper`              | Respons ralat dalam executor/pengendali menggunakan `buildErrorBody()` / `sanitizeErrorMessage()` (Peraturan Keras #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Ya                                      |
| `check:migration-numbering`       | Nama fail migrasi: siri lama `001`–`241` dibekukan dan fail baharu ialah `YYYYMMDDHHMMSS_<description>.sql`. Berbanding asas PR, ia menolak migrasi yang dibuang, migrasi yang dinamakan semula tanpa entri keserasian, serta migrasi yang tidak mengikut susunan atau telah diedit sehingga skema akhirnya tidak komutatif. Turut dijalankan dalam cangkuk pra-komit husky apabila komit mementaskan fail di bawah `src/lib/db/migrations/` (hanya nama, pendua dan siri yang dibekukan; perbandingan dengan asas kekal dalam CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `check:public-creds`              | Tiada `client_id`/`client_secret` OAuth literal atau kunci Web Firebase di luar `publicCreds.ts` (Peraturan Keras #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ya                                      |
| `check:db-rules`                  | Tiada SQL mentah di luar modul `src/lib/db/`; tiada import barrel daripada `localDb.ts` (Peraturan Keras #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ya                                      |
| `check:known-symbols`             | Executor penyedia, strategi penghalaan dan penterjemah yang didaftarkan dalam jadual penghantaran sepadan dengan fail pada cakera — tiada simbol yatim atau tidak diisytiharkan                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Ya                                      |
| `check:route-guard-membership`    | Setiap laluan yang mencipta proses anak diklasifikasikan oleh `isLocalOnlyPath()` (Peraturan Keras #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ya                                      |
| `check:test-discovery`            | Setiap fail `*.test.ts` / `*.spec.ts` dalam repositori dikumpulkan oleh sekurang-kurangnya satu pelaksana ujian (ratchet: senarai yatim dalam `test-discovery-baseline.json` hanya boleh mengecil)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ya                                      |
| `check:test-tla-order`            | Tiada fail `node:test` di bawah `tests/unit` yang mendaftarkan ujian, mencapai `await` peringkat teratas, kemudian mendaftarkan ujian lain (#18045; ratchet: `test-tla-order-allowlist.json` hanya boleh mengecil)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Ya                                      |
| `check:agent-skills-sync`         | Artifak agent-skills yang dijana sepadan dengan katalog sumbernya (tiada hanyutan). Mod keluaran menyemak setiap kemahiran; PR ciri (`pr` mode) hanya menyemak kemahiran yang teks janaanannya diedit — lihat [Fail janaan dan garis dasar terbitan](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `check:provider-asset-provenance` | Logo/aset pembekal mempunyai entri sumber asal yang direkodkan                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `lint:json`                       | Fail konfigurasi JSON dihuraikan dan mematuhi peraturan lint repositori                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `typecheck:core`                  | Penyusunan TypeScript tanpa ralat (amaran nasihat sahaja)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ya                                      |
| `typecheck:noimplicit:core`       | `noImplicitAny` yang ketat — berorientasikan masa hadapan; banyak tapak panggilan sedia ada masih memerlukan anotasi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | **Nasihat** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` dikhususkan kepada `src/app/(dashboard)/**` (#7033) — senarai benarkan 27 fail terpilih bagi `typecheck:core` tidak merangkumi mana-mana TSX papan pemuka, dan `next build` juga tidak pernah menjalankan pemeriksaan jenis terhadapnya (`next.config.mjs` menetapkan `ignoreBuildErrors: true`), maka regresi pengecam terasing di situ (#6625/#6909) tidak kelihatan oleh CI. Membandingkan perbezaan dengan garis dasar kiraan setiap fail/kod TS yang dibekukan (`config/quality/dashboard-typecheck-baseline.json`, corak penguatkuasaan basi yang sama seperti `check:known-symbols`) — hanya ralat BAHARU yang melebihi kiraan dalam garis dasar akan menggagalkan get; kurangkan secara berperingkat dengan `--update` apabila ralat sedia ada telah dibetulkan.                                                                                                                                                                                                                                                                                                                                                                                        | Ya                                      |
| `check:build-typecheck`           | Pemeriksaan jenis pengeluaran seluruh aplikasi terhadap `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), yang tidak diliputi oleh permukaan senarai benarkan 27 fail `typecheck:core` dan get papan pemuka. Membandingkan perbezaan dengan `config/quality/build-typecheck-baseline.json`; kiraan baharu atau yang meningkat bagi setiap pasangan (fail, kod) akan menggagalkan get, manakala kiraan yang lebih rendah meminta anda mengurangkan secara berperingkat. `--update` menolak pelaksanaan apabila terdapat pasangan baharu atau yang meningkat, melainkan `--force-regressions` diberikan, dan menolak fail yang baru disenyapkan melainkan `--force-nocheck` diberikan, supaya meluaskan garis dasar untuk mendapatkan keputusan berjaya dan memberikan penyenyapan kekal merupakan dua tindakan yang disengajakan dan berasingan. `--force` tanpa pilihan lain ditolak. Turut mengimbas skop binaan untuk `@ts-nocheck` berdasarkan `config/quality/ts-nocheck-baseline.json`, kerana fail yang menggunakannya tidak melaporkan diagnosis langsung dan sebaliknya tidak akan kelihatan oleh mana-mana get. | Ya                                      |

#### Dua program typecheck memberikan jawapan yang berbeza

`typecheck:core` dan `check:build-typecheck` menyusun program yang berbeza di bawah
pilihan yang berbeza, dan fail yang sama boleh bersih dalam satu program tetapi
penuh dengan ralat dalam program yang lain.

`tsconfig.build.json` menetapkan `"strict": false`, maka `noImplicitAny` dimatikan. Konfigurasi
teras menyusun senarai benarkan 27 fail terpilih dengan pilihan yang lebih ketat dan
mengikuti graf import setiap entri, jadi fail yang tidak pernah muncul dalam program
binaan masih diperiksa di situ.

Kesannya penting apabila menilai sama ada sesebuah fail ditaip: **diagnosis sifar
di bawah `check:build-typecheck` tidak bermaksud sifar**. Menanggalkan
`@ts-nocheck` daripada 26 fail menunjukkan 23 daripadanya bersih dalam program
binaan; enam belas daripada fail tersebut pula memunculkan kira-kira 120 ralat
implicit-any dalam program yang ketat. Periksa kedua-duanya sebelum menganggap
sesebuah fail bersih.

### Kerja: `quality-gate`

Berjalan selepas `lint` (ia membaca laporan ESLint kerja lint), secara selari dengan pecahan
unit dan `test-coverage`: ia tidak menunggu liputan. Menghalang gabungan apabila gagal.

| Skrip                        | Mengesahkan                                                                                                                                                                           | Menyekat          |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `quality:collect`            | Menghasilkan `quality-metrics.json` (kiraan amaran/ralat ESLint daripada laporan tugas lint, liputan UI OpenAPI dan i18n; tiada laporan liputan dalam tugas ini)                      | Ya (hulu ratchet) |
| `quality:ratchet`            | Setiap metrik dalam `quality-baseline.json` kecuali `coverage.*` tidak merosot (`--allow-missing --except coverage.`; amaran ESLint ≤ garis dasar)                                    | Ya                |
| `check:duplication`          | Penduaan kod (jscpd@4) tidak melebihi garis dasar dalam `quality-baseline.json`                                                                                                       | Ya                |
| `check:complexity`           | Kerumitan siklomatik pada peringkat fail tidak melebihi had (`complexity` teras ESLint + `max-lines-per-function`)                                                                    | Ya                |
| `check:cognitive-complexity` | Ratchet kerumitan kognitif (`eslint-plugin-sonarjs`) — laluan ESLint berasingan; CI menjalankan kedua-duanya yang digabungkan sebagai langkah tunggal `check:complexity-ratchets`     | Ya                |
| `check:dead-code`            | Ratchet eksport / fail yang tidak digunakan (knip) tidak merosot berbanding garis dasar                                                                                               | Ya                |
| `check:compression-budget`   | Bajet penanda aras pemampatan — lantai penjimatan token bagi setiap enjin tidak boleh merosot                                                                                         | Ya                |
| `check:type-coverage`        | Ratchet peratusan ditaip (`type-coverage`) tidak merosot; sebahagian besarnya merangkumi `typecheck:noimplicit:core`                                                                  | Ya                |
| `check:codeql-ratchet`       | Bilangan amaran CodeQL terbuka tidak merosot (dibaca melalui `gh api`; dilangkau dengan baik tanpa token) — kekerapan penyegaran dan pencetus manual: lihat "Ratchet CodeQL" di bawah | Ya                |
| `check:type-scale-ratchet`   | Skala jenis Kit: saiz di bawah 12 px dan `font-bold` dalam `src/` sahaja hanya boleh berkurang (`typeScaleSubFloorSizes`, `typeScaleFontBold`); turut dalam cangkuk prakomit          | Ya                |

#### Ratchet liputan dijalankan dalam `test-coverage`

Metrik `coverage.*` dalam `quality-baseline.json` tidak dinilai dalam `quality-gate`. Tugas
`test-coverage` ("Liputan") menilainya sendiri, tepat selepas langkah yang membina laporan gabungan
(`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` mengekalkan metrik yang namanya bermula dengan awalan tersebut, manakala `--except <prefix>`
  mengekalkan setiap metrik lain (`scripts/quality/lib/metric-filter.mjs`). Dengan `--only coverage.`
  pengumpul membaca ringkasan liputan sahaja: tiada lint ESLint dan tiada artifak lint, jadi `test-coverage` tidak bergantung pada `lint`.
- Pelaksanaan dalam `test-coverage` adalah ketat: ia tidak mempunyai `--allow-missing`, jadi metrik
  `coverage.*` daripada garis dasar yang tidak dibawa oleh laporan akan menyebabkan tugas gagal. Penapis yang
  tidak memilih sebarang metrik garis dasar (kesilapan ejaan pada awalan) keluar dengan kod 2 dan bukannya lulus dengan sifar metrik.
- Setiap metrik garis dasar dinilai oleh tepat satu daripada dua tugas;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` membaca garis dasar dan `ci.yml` lalu
  gagal apabila kedua-dua pecahan bertindih atau meninggalkan sesuatu metrik.

Sebab pemisahan: `quality-gate` sebelum ini menunggu `test-coverage` hanya untuk membaca ringkasan
liputan, yang meletakkan keseluruhan tugas pada penghujung laluan kritikal CI, manakala `--allow-missing`
menukar laporan liputan yang tiada menjadi ratchet liputan yang dilangkau. Ratchet deterministik kini
dijalankan tanpa mengira perkara yang berlaku pada shard unit atau tugas liputan. Kemerosotan liputan
menyebabkan tugas `test-coverage` gagal (semakan "Liputan"), bukannya "Ratchet Kualiti".

#### Liputan unit: digabungkan bagi setiap shard

Setiap shard `test-unit` menggabungkan liputan V8 mentahnya sendiri, dan `test-coverage` menggabungkan
16 hasil tersebut ke dalam laporan yang membuat keputusan. Pada setiap peristiwa (permintaan tarik, push, calon
omni-queue, `merge_group`, penghantaran):

- setiap shard menjalankan suite dengan liputan V8 mentah, memuktamadkannya (`prepare-v8-coverage.mjs pack`),
  menggabungkan artifak yang dimuktamadkan ke dalam satu agregat separa (`prepare-v8-coverage.mjs merge-shard`,
  dengan kemasukan, pengesahan dan lipatan yang digunakan oleh `prepare`) dan memuat naiknya sebagai
  `coverage-partial-<attempt>-<shard>`. Separa tersebut membawa manifes mentah yang dimuktamadkan yang menjadi
  sumber lipatannya (`pack-manifest.json`, bait demi bait). Shard yang berjaya tidak memuat naik apa-apa lagi;
  shard yang gagal masih memuat naik fail mentahnya sebagai `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` memilih penghasil bagi setiap shard menggunakan `select-v8-coverage.mjs <receipt> 16
partial` (percubaan terkini bagi shard tersebut, berjaya, dengan langkah pembungkusan, penggabungan dan muat naik
  selesai: peraturan yang diikuti oleh artifak mentah, di bawah dasar resitnya sendiri
  `v8-shard-partial-provenance-v1`), memuat turun 16 separa tersebut mengikut ID artifak, menggabungkannya
  (`prepare-v8-coverage.mjs combine`) dan menghasilkan laporan c8 dengan ambang serta ratchet liputan di atas.

Ia gagal secara tertutup. `combine` menghentikan tugas sebelum c8 berjalan apabila partial tiada, berasal daripada percubaan, larian atau calon lain, telah diubah (hash terpek atau mentahnya), ialah artifak mentah di bawah nama partial, bukan partial yang dipilih oleh resit, digabungkan di bawah akar checkout yang berbeza daripada yang lain, atau menyatakan input mentah, bait atau sumber calon selain manifes termeterai yang dibawanya. `prepare` dan `merge-shard` menolak partial di bawah nama artifak mentah, dan setiap shard yang dijangka mesti membawa liputan berinstrumentasi. Semakan terhadap manifes termeterai adalah bersifat deklaratif: ia membuktikan bahawa partial dan manifes yang dibawanya sepadan, bukan bahawa partial itu dibentuk daripada fail mentah tersebut, jadi partial yang dipalsukan dan dimeterai semula dengan manifes yang sepadan akan lulus, sama seperti artifak mentah yang dipalsukan sebelum ini. `tests/unit/build/v8-shard-partials.test.mjs` dan
`tests/unit/build/v8-partial-selection.test.mjs` menetapkan penolakan;
`tests/unit/build/ci-coverage-per-shard.test.mjs` menetapkan aliran kerja dan menjalankan langkah-langkahnya dari hujung ke hujung.

Diukur pada larian sebenar (46251359087 dan 46277472990): partial berukuran 25–29 MB, manakala artifak mentah shard itu berukuran 2.6–2.8 GB. Satu shard berjalan 40–70 saat lebih lama: `merge-shard` mengambil masa 55–90 saat dan muat naik mentah yang digantikannya mengambil masa 15–26 saat. Shard paling perlahan yang diukur dengan penggabungan di dalamnya mengambil masa 27.8 minit, kira-kira 7 minit di bawah had `test-unit` selama 35 minit (pada setiap peristiwa). Langkah penggabungan mempunyai dua had, jadi penggabungan yang tergantung akan menggagalkan langkah tersebut dan shard masih mengekalkan fail mentahnya: arahan itu berjalan di bawah `timeout --kill-after=30s 300` dalam shell tugas, manakala `timeout-minutes` selama 6 minit pada langkah itu kekal sebagai sandaran ejen pelari. Had ejen sahaja tidak tercapai apabila shard 3 calon b156 tergantung (tugas 142010779551, dibatalkan pada had tugas 30 minit kemudian). Heapnya ialah 2048 MB bagi setiap isolate V8: thread utama dan sehingga 4 thread pengesahan kekal dalam pelari 16 GB, sedangkan 8192 MB setiap satu membenarkan 40 GB. Masa itu dikembalikan dalam `test-coverage`: ia tidak lagi memuat turun artifak mentah (126–259 saat; 211 MB partial berbanding 21.8 GB), tidak lagi mengosongkan cakera pelari terlebih dahulu (52–147 saat; pelari terhos mempunyai 87 GB ruang kosong sebelum langkah itu dijalankan), dan tidak lagi menjalankan penggabungan mentah, yang menyebabkan Merge + report + gate mengambil masa 711–764 saat; `combine` mengambil masa 26–29 saat.

**Satu perubahan pada angka.** Penggabungan setiap shard sepadan dengan penggabungan penuh bagi setiap input mentah dari segi kiraan pelaksanaan pada setiap offset bagi setiap fungsi (87,079 fungsi dibandingkan dalam larian itu, tiada satu pun dengan kiraan berbeza), dan begitu juga bagi pernyataan, baris dan fungsi, yang semuanya sama. Ia tidak sepadan dari segi cara julat bersebelahan disarang: pustaka penggabungan mencantumkan julat bersebelahan yang mempunyai kiraan sama pada setiap langkah, jadi penyarangannya bergantung pada susunan sampel bertemu, dan c8 mengira satu cabang bagi setiap julat. Dalam larian itu, penggabungan setiap shard mengira 1,360 lebih cabang yang diliputi dan 1,359 lebih cabang keseluruhannya: 84.86% menjadi 84.93% (+0.07 mata). Ini ialah perubahan kaedah sekali sahaja, bukan hingar: menyusun semula input yang sama bagi penggabungan penuh mengubah kiraan cabangnya paling banyak sebanyak 5 daripada 10,838 dalam sampel 159 fail mentah. Ratchet liputan tidak berubah kerananya: `coverage.branches` (garis dasar 65.08, arah ke atas) hanya gagal apabila berlaku penurunan, dan `--require-tighten` bersifat nasihat manakala `_policy.requireTighten` ialah `false` (fasa halaju). Garis dasar diukur semula oleh keluaran, tidak pernah oleh perubahan ini.

**Cara pertukaran diputuskan.** Sehingga pertukaran itu, penggabungan setiap shard dijalankan secara bayangan pada permintaan tarik, bersebelahan dengan penggabungan penuh, dan `scripts/ci/compare-v8-coverage-shadow.mjs` membandingkan kedua-duanya (artifak `coverage-shadow-compare`, disimpan selama 14 hari). Medan `acceptable` turut memerlukan jumlah cabang kekal dalam had hingar susunan yang diukur (0.05% daripada rujukan), yang dilampaui oleh perbezaan penyekangan di atas secara binaan, maka kriteria pertukaran ialah `equivalent`: input, skrip, fungsi dan peta sumber yang sama, kiraan yang sama pada setiap offset, serta pernyataan, baris dan fungsi yang sama. Penggabungan penuh
(`prepare`, yang masih disediakan oleh `select-v8-coverage.mjs` apabila tiada jenis dinamakan) dan perbandingan itu kekal untuk kegunaan setempat: gabungkan artifak mentah termeterai yang sama dalam kedua-dua cara dan bandingkan.

**Had yang diketahui.** Partial tidak membawa bukti transformasi, jadi `combine` tidak dapat memetakan susun atur satu shard bagi sesuatu sumber kepada shard yang lain: ia menolak dari awal partial yang digabungkan di bawah akar checkout yang berbeza (`partial-checkout-roots-differ`). Pelari terhos membuat checkout di bawah satu laluan, jadi shard di sana tidak pernah berbeza. Pemboleh ubah repositori yang menghantar shard ujian bagi permintaan tarik ke slot terhos sendiri (dimatikan sejak 2026-10-28) menjalankannya di bawah laluan yang berbeza: apabila dihidupkan, tugas Coverage bagi setiap permintaan tarik sedemikian gagal dengan penolakan itu sehingga partial membawa bukti tersebut (`docs/ops/RUNNER_BOX.md`).

Satu kes diketahui mengubah kiraan pelaksanaan: sampel peringkat fungsi (tiada perincian blok) yang membawa kiraan. V8 hanya melaporkan fungsi tanpa perincian blok apabila fungsi itu tidak pernah dijalankan, dan tiada sampel dengan kiraan muncul dalam 171 ribu sampel fungsi sebenar; penggabungan berperingkat akan mengekalkan kiraan daripada dua sampel pertama sedemikian, jadi hasilnya bergantung pada sampel yang bertemu terlebih dahulu.

### Tugas: `quality-extended`

Tugas bercampur, tanpa `continue-on-error` pada peringkat tugas: langkah yang menghantar `--ratchet` akan menggagalkan tugas apabila berlaku regresi yang diukur berbanding `quality-baseline.json`. Hanya `check:circular-deps` dan langkah pemasangan pengimbas bersifat nasihat (`continue-on-error: true` pada peringkat langkah). Pengimbas luaran dipasang melalui `gh release download`; `check:secrets` melangkau dirinya sendiri (keluar dengan 0) apabila gitleaks tiada, manakala `check:vuln-ratchet`, `check:workflows` dan `check:openapi-breaking` gagal secara tertutup apabila ukuran mereka tiada.

| Skrip                    | Mengesahkan                                                                                                                                                                                                                                  | Menyekat                                                 |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `check:circular-deps`    | Tiada kebergantungan bulat (dpdm)                                                                                                                                                                                                            | **Nasihat**                                              |
| `check:bundle-size`      | Saiz bundle tidak melebihi had; saiz yang tidak dapat diukur juga menyebabkan kegagalan                                                                                                                                                      | **Menyekat dengan --ratchet**                            |
| `check:secrets`          | Pengimbasan rahsia (gitleaks) — dilangkau jika binari tiada                                                                                                                                                                                  | **Menyekat dengan --ratchet**                            |
| `check:vuln-ratchet`     | Kerentanan kebergantungan (osv-scanner) tidak mengalami regresi — `--ratchet` menyebabkan kegagalan sebagai TIDAK LENGKAP (kod keluar 2) jika tidak diukur                                                                                   | **Menyekat dengan --ratchet**                            |
| `check:workflows`        | Lint aliran kerja (actionlint + zizmor); pengimbas yang tiada/rosak, laporan tidak sah atau garis dasar ratchet yang tiada menyebabkan kegagalan sebagai TIDAK LENGKAP. Penemuan yang sah mengikut dasar strict/nasihat/ratchet yang dipilih | Pelaksanaan diperlukan; ratchet zizmor menyekat dalam CI |
| `check:openapi-breaking` | Kontrak API awam berbanding commit acara yang dipinkan (merge-base PR, push sebelum ini, asas merge-group; checkout berjadual/manual bagi induk pertama); pengukuran yang diperlukan gagal secara tertutup                                   | **Menyekat dengan --ratchet**                            |

### Kerja: `docs-sync-strict`

Berjalan untuk perubahan dokumen atau kod dalam PR yang diterima ke `main` atau `release/**`. Menyekat penggabungan apabila gagal.  
Kerja `docs-gates` dalam `quality.yml` turut menjalankan `check:docs-all` untuk perubahan tersebut.

| Skrip                          | Mengesahkan                                                                                                                                                                                                   | Menyekat                         |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| `check:docs-all`               | Meta-gerbang yang menjalankan 6 sub-gerbang di bawah secara berurutan                                                                                                                                         | Ya                               |
| ↳ `check:docs-sync`            | Konsistensi versi CHANGELOG dan OpenAPI, cermin `llm.txt` yang ketat apabila PR mengubah akar, dan semakan cermin penuh dalam mod keluaran                                                                    | Ya                               |
| ↳ `check:docs-counts`          | Bilangan dalam prosa (bilangan penyedia, bilangan migrasi, dll.). Dua mod: `pr` pada PR ciri, `release` di tempat lain — lihat "Nilai terbitan" di bawah                                                      | Ya                               |
| ↳ `check:env-doc-sync`         | Setiap pemboleh ubah persekitaran dalam `.env.example` didokumenkan dalam jadual dokumen, dan begitu juga sebaliknya                                                                                          | Ya                               |
| ↳ `check:deprecated-versions`  | Menandakan versi yang dinyatakan secara jelas sebagai milik OmniRoute (3.6.x dan lebih awal). Mengabaikan tarikh.                                                                                             | Hanya dengan `--strict`          |
| ↳ `check:doc-links`            | Pautan markdown dalaman dalam dokumen menghala ke fail sebenar (bentuk `[text]`/`(path)`)                                                                                                                     | Ya                               |
| ↳ `check:fabricated-docs`      | Laluan, pemboleh ubah persekitaran, arahan CLI, nama hook dan laluan fail yang dirujuk dalam dokumen wujud dalam pangkalan kod. Gerbang keras melalui `--strict`; gagal secara lembut tanpa bendera tersebut. | Ya (melalui `--strict` dalam CI) |
| `check:cli-i18n`               | Kunci `t()` CLI wujud dalam `bin/cli/locales/en.json` (kedua-dua mod); kesetaraan pt-BR / zh-CN / zh-TW dengan `en.json` hanya dalam mod keluaran                                                             | Ya                               |
| `check:openapi-coverage`       | Spesifikasi OpenAPI merangkumi sekurang-kurangnya lantai yang diratchet bagi laluan sebenar                                                                                                                   | Ya                               |
| `check:openapi-security-tiers` | Anotasi peringkat keselamatan dalam `openapi.yaml` konsisten dengan pengelasan `routeGuard.ts`                                                                                                                | **Nasihat**                      |
| `check:openapi-routes`         | Setiap laluan dalam `openapi.yaml` menghala ke `route.ts` sebenar (anti-halusinasi)                                                                                                                           | Ya                               |
| `check:docs-symbols`           | Setiap rujukan `/api/...` dalam `docs/**/*.md` menghala ke `route.ts` sebenar (anti-halusinasi)                                                                                                               | Ya                               |
| `i18n translation drift`       | Cermin `docs/i18n/**` berbanding `.i18n-state.json` — nasihat pada PR (cermin disegarkan oleh gelombang terjemahan), ketat pada push dan setiap malam                                                         | **Nasihat** pada PR              |

#### Cermin terjemahan ialah fail terbitan (mod PR berbanding mod keluaran)

Gelombang terjemahan (`docs/i18n-*` / `chore/i18n-*`, termasuk
`i18n-mirror-refresh.yml` yang dijadualkan) dan muat semula keluaran menulis semula cermin
terjemahan serta `.i18n-state.json`.
PR ciri yang mengubah `llm.txt` akar juga melakukan commit salinan mekanikalnya. Gerbang cermin
menentukan modnya melalui `scripts/check/lib/gateMode.mjs` mengikut susunan ini: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, kemudian peristiwa Actions. Pelaksanaan tempatan lalai kepada `release`.

- `check:docs-sync` menjalankan setiap pemeriksaan dalam mod release. Mod PR memeriksa versi package.json/OpenAPI, tajuk CHANGELOG akar dan dokumen yang telah digantikan. Cawangan kepala yang diisytiharkan sebagai penulis terjemahan dalam `config/quality/derived-paths/*.json` menjalankan kedua-dua pemeriksaan cermin secara ketat. PR yang mengedit `llm.txt` atau salinannya menjalankan pemeriksaan `llm.txt` yang ketat, manakala PR yang mengedit cermin CHANGELOG terjemahan menjalankan pemeriksaan CHANGELOG yang ketat. Kedua-dua kerja dokumentasi menggunakan induk pertama bagi commit cantuman PR Actions sebagai asas perbezaan. Apabila PR mengubah `llm.txt` akar, jalankan
  `node scripts/i18n/sync-llm-mirrors.mjs` dan lakukan commit pada outputnya bersama perubahan akar. Bagi PR lain, pemeriksaan konsistensi membenarkan perbezaan `llm.txt` yang diwarisi apabila setiap cermin wujud,
  mengekalkan pemisah `---` dan membawa sama ada badan akar atau badan yang dikongsi oleh kebanyakan cermin.
- `check:pr-derived-paths` membenarkan salinan mekanikal ini bersama perubahan `llm.txt` akar apabila salinan yang telah di-commit sepadan dengan output penyalin daripada versi asas, termasuk pengepala lokasinya. Terjemahan lain mengikut peraturan keluarga terbitan sedia ada.
- Cangkuk pra-commit menjalankan `check-docs-sync.mjs --mode=pr` kerana pelaksanaan tempatan biasa lalai kepada
  mod release, yang menyebabkan cermin lapuk yang diwarisi daripada asas menghalang setiap commit berikutnya
  sehingga gelombang terjemahan dijalankan. Peraturan yang sama terpakai pada mana-mana gerbang yang peka mod dan dijalankan oleh cangkuk Husky, dengan cangkuk menghantar `--mode=pr` dan pelaksanaan mod release memberikan keputusan yang ketat.
- Ujian unit kandungan cermin (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — mod release menegaskan setiap lokasi. Mod PR hanya menegaskan cermin yang
  semasa dengan sumber bahasa Inggeris menurut `.i18n-state.json` (hash seluruh fail, atau hash bahagian yang
  direkodkan bagi bahagian yang dipasang oleh ujian) dan melangkau yang lapuk dengan sebab. Pemeriksaan provenance
  `target_hash` dijalankan untuk setiap lokasi dalam kedua-dua mod. Kesegaran adalah mengikut setiap bahagian `## `,
  unit `run-translation.mjs` membuat hash; bahagian yang panjang (inventori gerbang fail ini merangkumi kira-kira separuh daripadanya) bermakna sebarang suntingan padanya menjadikan cermin tersebut lapuk, dan penegasan mod PRnya dilangkau sehingga gelombang seterusnya. Sauh yang tidak lagi terkandung dalam sumber bahasa Inggeris kembali kepada perbandingan seluruh fail.
- `i18n translation drift` — bersifat nasihat pada PR, ketat pada push, setiap malam dan pemotongan keluaran, supaya cermin lapuk tidak boleh dihantar dalam keluaran.

`scripts/i18n/sync-llm-mirrors.mjs` (juga dieksport sebagai `syncLlmMirrors()`, dengan `--dry-run`)
menulis semula cermin `llm.txt` dalam PR yang mengubah sumbernya. Muat semula keluaran, gelombang
terjemahan dan `i18n-mirror-refresh.yml` yang dijadualkan turut menjalankannya. Muat semula berjadual
mengesan perbezaan yang diwarisi dengan pelaksanaan kering dan menyegerakkan salinan sebelum `check:docs-all`.

Dua belas SVG README di bawah `docs/diagrams/` dijana (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` menjana semula kesemuanya). Setiap satu mempunyai ujian unit perbandingan bait
(`tests/unit/docs/readme-*-svg.test.ts`, kerja `test-unit`) yang gagal apabila fail yang di-commit sudah lapuk dalam
mod release; dalam PR, `check:generated-artifacts` menilai SVG yang diedit oleh PR dan perbezaan asas diserahkan kepada
muat semula keluaran (lihat [Fail terjana dan garis dasar terbitan yang ditulis pada keluaran](#generated-files-and-derived-baselines-written-at-release)) — dan `check:docs-counts` membaca nombor kanonikal daripada nod `<text>` mereka — sebab itulah langkah penggarisan mengekalkan setiap rentetan yang digariskan dalam fail sebagai `<text>` tidak kelihatan. Pemeriksaan nombor kanonikal SVG membaca fail yang disenaraikan dalam
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, serta `public/images/tier-flow-dark.svg` dan `tier-flow-light.svg`;
tuntutan free-forever, catalog-entry, recurring-pool dan scoring-factors turut membaca
`promise-pillars.svg`, `free-tier-budget.svg` dan `strategies-grid.svg`. Kiraan yang
dilukis oleh penjana ini (jumlah penyedia, alat MCP, strategi penghalaan, penyedia free-forever, …) datang
daripada petikan fakta `docs/reference/derived-facts.json` melalui `scripts/docs/readmeFacts.mjs`,
bukan daripada literal, maka menjana semula rajah pada mana-mana cawangan menghasilkan semula fail yang
di-commit. `free-tier-budget.svg` melukis barisnya daripada petikan yang sama
(`code.freeTierBudget`, ringkasan katalog yang direkodkan oleh probe fakta), jadi perubahan kepada
`FREE_MODEL_BUDGETS` sampai ke kad pada muat semula seterusnya dan bukannya menjadikan CI merah.

### Nilai terbitan: mod gerbang `pr` dan `release`

PR ciri tidak pernah menulis nilai yang bergantung pada keadaan asas: kiraan penyedia, migrasi,
alat MCP dan strategi, nombor SVG README, serta petikan fakta. Satu langkah mengira semula kesemuanya,
`npm run release:refresh-derived`, dijalankan oleh keluaran dan PR muat semula terbitan setiap malam.
Jadi **antara keluaran, asas sememangnya ketinggalan berbanding kod langsung**, dan gerbang atau ujian
yang membandingkan pepohon dengan kod langsung akan menjadi merah pada setiap PR selepas adik-beradik
menambah penyedia. Oleh itu, gerbang yang menilai nilai terbitan berjalan dalam salah satu daripada dua mod,
yang ditentukan oleh `scripts/check/lib/gateMode.mjs` (padanan pertama menang):

1. `--mode=pr|release` pada baris perintah;
2. pemboleh ubah persekitaran `OMNIROUTE_GATE_MODE` (`pr` atau `release`);
3. secara automatik, daripada peristiwa GitHub Actions: `pull_request` yang head-nya bukan `release/v*`,
   `merge_group`, atau push ke `omni-queue/**` → `pr`; segala yang lain (push, jadual,
   dispatch, PR keluaran `release/v* → main`, sebarang pelaksanaan tempatan) → `release`.

Perkara yang menyebabkan `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) gagal dalam setiap mod:

| Mod       | Gagal                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Memerlukan fakta langsung |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `release` | Setiap pemeriksaan, dengan kesamaan ketat terhadap fakta yang dikumpulkan daripada pepohon (tingkah laku yang sentiasa digunakan oleh gate): kiraan, versi, had minimum liputan atau nombor SVG yang lapuk ialah hanyutan STRICT                                                                                                                                                                                                                                        | Ya                        |
| `pr`      | Hanya perkara yang diubah, dibandingkan dengan asas PR menggunakan pengekstrak tuntutan yang sama: (1) nilai terurus yang tidak wujud dalam asas untuk pemeriksaan dan fail tersebut ("PR mengedit nombor terurus — pulihkan baris kepada teks asas"); (2) tuntutan wajib yang dibawa oleh asas tetapi hilang daripada head. Invarian kandungan yang tidak memerlukan fakta dijalankan seperti dalam mod release; pemeriksaan khusus release disenaraikan dan dilangkau | Tidak                     |

Fail arahan ejen tidak mengandungi sebarang kiraan terbitan: `AGENTS.md`, `llm.txt` (serta
salinan `docs/i18n/*/llm.txt`), fork bs `AGENTS.md`,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md` dan setiap `skills/*/SKILL.md` merujuk kepada sumber (contohnya
`ROUTING_STRATEGY_VALUES` dalam `src/shared/constants/routingStrategies.ts`) dan kepada
`npm run facts` sebagai gantinya. Invarian "Tiada kiraan terbitan (fail arahan ejen …)" menyebabkan kegagalan bagi satu kiraan
di situ (penyedia, migrasi, alat dan skop MCP, strategi penghalaan, faktor pemarkahan, pek mod)
dalam kedua-dua mod, jadi penyegaran release tidak perlu menulis semula fail arahan.

Dalam mod `pr`, cabang penulis boleh mengedit nilai terurus: `chore/derived-*` (PR penyegaran
waktu malam), `release/v*`, dan gelombang terjemahan `docs/i18n-*` serta `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Kelompok baris gilir (`merge_group`, draf Mergify,
`omni-queue/**`) tidak dinilai sekali lagi: kelompok tersebut menjumlahkan PR yang telah dinilai
oleh gate satu demi satu.

Kod keluar: `0` bersih · `1` hanyutan STRICT (atau hanyutan lembut dengan `--strict`) atau pelanggaran nilai terurus · `2` infrastruktur — fakta kod tidak dapat dikumpulkan (probe tsx gagal atau tamat masa; had masa ialah `OMNIROUTE_FACTS_TIMEOUT_MS`, lalai 600000 ms) atau, dalam CI, asas perbezaan PR tidak dapat diselesaikan. Kod keluar 2 tidak pernah merupakan perbezaan dokumentasi: jalankan semula tugas atau betulkan persekitaran.

Tempat setiap mod dijalankan:

| Di mana                                                                                                          | Mod                                                                                                                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PR ciri — tugas `ci.yml` `docs-sync-strict`, langkah `quality.yml` "Docs accuracy"                               | `pr` (automatik); tugas tersebut menghantar asas sebagai `BASE_SHA` dan membuat checkout dengan `fetch-depth: 2`                                                                                                                       |
| Kandidat `merge_group`, `omni-queue/**`, senarai penuh gate merge train                                          | `pr`                                                                                                                                                                                                                                   |
| PR keluaran (`release/v* → main`), push, pelaksanaan berjadual dan manual                                        | `release`                                                                                                                                                                                                                              |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                     | Item HARD dijalankan dengan `OMNIROUTE_GATE_MODE=pr` ("adakah asas yang menyebabkan kerosakan?"); item DRIFT `derived-refresh` menjalankan `npm run release:refresh-derived -- --check` (paparan ketat, tidak pernah membuka base-red) |
| Release (fasa 0a dan 1 `/generate-release`; pendawaian skill ialah perubahan berasingan yang diluluskan pemilik) | `npm run release:refresh-derived` menulis fail terbitan; semakan PR keluaran itu sendiri kemudiannya dijalankan dalam mod `release`                                                                                                    |
| `nightly-derived-refresh.yml` (harian, `release/vX.Y.Z` tertinggi, dilangkau semasa `release-freeze`)            | `npm run release:refresh-derived -- --profile=nightly`; jika terdapat perbezaan, ia mengekalkan SATU PR yang terbuka daripada `chore/derived-refresh`; tidak pernah digabungkan                                                        |

Perintah yang mendasarinya:

- `npm run facts` mencetak setiap nombor terbitan sebagai JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` mencetak satu nilai, manakala `--snapshot` membaca snapshot yang telah dilakukan berbanding pepohon langsung. Keluar dengan kod 2 apabila fakta tidak dapat dikumpulkan.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) mengira semula
  fail terbitan dalam satu laluan, mengikut susunan ini (ID langkah untuk `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot), `docker-pulls`, `numbers`
  (pelan penulisan semula gate kiraan digunakan pada dokumentasi, kemudian dibawa ke cerminan
  `docs/i18n/`), `readme-diagrams`, `skills` (`SKILL.md` yang dijana), `e2e-timings` (dilangkau sehingga pepohon
  menghantar `syncE2eTimings`), `ui-keys` (menggugurkan kunci yang dibuang oleh `en.json` dan, dengan
  `--rewritten-since=<ref>` — lalai `origin/main` — meletakkan semula nilai bahasa Inggeris yang ditulis semula sejak keluaran
  terakhir; nilai tersebut diterjemahkan dalam pelaksanaan yang sama oleh backend yang dikonfigurasi dalam
  persekitaran atau dalam `.env` (`OMNIROUTE_TRANSLATION_*`, hanya kunci tersebut dibaca) atau oleh enjin
  Google. Tanpa backend, ia tidak akan pernah menulis penanda `__MISSING__`: profil keluaran
  gagal, proses nightly melangkau kunci tersebut, dan `--allow-untranslated` menulisnya dengan sengaja), `llm-mirrors` dan `verify-generated` (selepas penulisan, `check:generated-artifacts`
  dan `check:agent-skills-sync` dalam mod keluaran mesti berjaya; dilangkau dalam `--check` dan apabila `--only`
  tidak menyertakannya; kegagalan ialah keluar dengan kod 2). Langkah
  `changelog` adalah pilihan (`--with-changelog`, profil keluaran sahaja). `--profile=nightly`
  tidak pernah menyentuh tuntutan versi. Dengan `-- --check` ia tidak menulis apa-apa dan keluar dengan kod 1 apabila mana-mana fail
  akan berubah atau nilai terurus memerlukan suntingan manual (menyenaraikan kedua-duanya); keluar dengan kod 2 bagi
  kegagalan infrastruktur. `--json` mencetak hasil sebagai JSON. Langkah `docker-pulls` menjumlahkan
  bilangan pull `diegosouzapw/omniroute` dan `cheaperinference/omniroute` di Docker Hub dan menulis
  lencana yang diformatkan ke `docs/badges/docker-pulls.json`. Langkah tersebut dilangkau dalam `--check`, dan
  proses penyegaran diteruskan dengan fail lencana sedia ada yang tidak berubah jika permintaan Docker Hub gagal.
- `docs/reference/derived-facts.json` ialah snapshot fakta yang digunakan oleh penyegaran terakhir. Hanya
  proses penyegaran yang menulisnya. Penjana SVG README membacanya, dan ujian unit masa-PR membandingkan
  dokumentasi yang dilakukan serta fail yang dijana dengannya — tidak pernah dengan kod langsung. Satu-satunya perbandingan langsung dalam suite ialah "penyegaran keluaran menutup kitaran" dalam
  `tests/unit/check-docs-counts-sync.test.ts`: dengan fakta langsung, pelan penulisan semula penyegaran yang
  digunakan dalam memori tidak meninggalkan drift STRICT yang tidak dilaporkannya, dan perancangan semula tidak mengubah apa-apa.

Untuk menghasilkan semula secara setempat (pelaksanaan setempat lalai kepada `release`):

```bash
npm run check:docs-counts                                       # keluaran: ketat, fakta langsung
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # perkara yang dinilai bagi PR ciri
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # perkara yang akan ditulis semula oleh keluaran
```

Tanpa asas yang boleh diselesaikan (tiada `BASE_SHA`/`BASE_REF`, tiada `origin/release/v<version>` setempat), pelaksanaan
`pr` setempat mencetak amaran dan melangkau perbezaan itu, bukannya gagal.

### Tugas: `i18n-ui-coverage`

| Skrip                             | Mengesahkan                                                                                                                                                                                                           | Menyekat                 |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `check-ui-keys-coverage` (inline) | Liputan kunci i18n UI ialah ≥ 65%                                                                                                                                                                                     | Ya (kedua-dua mod)       |
| `check:ui-icu`                    | Setiap mesej bagi setiap katalog UI dikompil dengan `IntlMessageFormat`                                                                                                                                               | Ya (kedua-dua mod)       |
| `check-ui-value-drift` (inline)   | **nilai** Bahasa Inggeris yang ditulis semula tidak meninggalkan terjemahan lapuk                                                                                                                                     | Ya (mod keluaran sahaja) |
| `check-new-key-coverage` (inline) | Kunci Bahasa Inggeris **baharu** diterjemahkan dalam setiap lokal — penanda `__MISSING__:` ditolak                                                                                                                    | Ya (mod keluaran sahaja) |
| `check-key-completeness` (inline) | Setiap katalog UI (dan, dengan `--catalog=cli`, setiap katalog CLI) membawa set kunci yang tepat seperti `en.json`; dalam mod `pr`, setiap katalog yang diubah PR dibandingkan dengan dirinya sendiri pada merge base | Ya (kedua-dua mod)       |
| `check-translation-ratio`         | Nisbah terjemahan sebenar bagi setiap lokal (sama dengan Bahasa Inggeris / ruang letak / yang hilang di luar senarai benarkan) tidak boleh melebihi `config/quality/i18n-translation-baseline.json` + kelonggaran     | Ya (mod keluaran sahaja) |

Memerlukan `fetch-depth: 0` — get nilai membezakan `en.json` dengan merge base.

**Dua mod (sejak 2026-11-13).** PR ciri menambah atau menulis semula kunci dalam `en.json` (dan
`bin/cli/locales/en.json`) serta tidak menyentuh lokal lain; `check:pr-derived-paths` (tugas
`pr-test-policy`, keluarga `config/quality/derived-paths/translation.json`) menggagalkan PR ciri yang
berbuat demikian. Lokal lain dilengkapkan sekali bagi setiap keluaran oleh `release:refresh-derived`, yang memanggil
`syncUiKeys()` dalam `scripts/i18n/sync-ui-keys.mjs` (menambah kunci yang hilang, menggugurkan kunci yang dipadamkan, menandakan
terjemahan bagi Bahasa Inggeris yang ditulis semula dengan `rewrittenSinceRef`, dan menterjemahkannya), atau melalui gelombang terjemahan.
Get membaca mod daripada `scripts/check/lib/gateMode.mjs`: dalam mod `pr` (PR ciri,
`merge_group`, `omni-queue/**`) get mod keluaran di atas mencetak `SKIP reason=pr-mode` dan keluar
dengan kod 0; dalam mod `release` (PR keluaran, push ke `main`, `workflow_dispatch`, pelaksanaan tempatan) get tersebut
kekal ketat seperti sebelumnya, dan pada PR keluaran, get yang peka terhadap perbezaan menerima
`BASE_REF=origin/main`, supaya ia menilai setiap kunci yang ditambah atau ditulis semula dalam kitaran tersebut. Pratonton keputusan PR ciri secara tempatan dengan
`--mode=pr`.

PR yang masih mengubah katalog lokal dalam mod `pr` (gelombang terjemahan, penyegaran keluaran, pembaikan terjemahan sahaja) tidak dilangkau: `check-key-completeness` menilai setiap katalog yang diubah
berbanding katalog yang sama pada merge base (`scripts/i18n/lib/touched-catalogs.mjs`) dan gagal jika terdapat kunci yang hilang daripada katalog, kunci yang tiada dalam `en.json`, terjemahan sebenar yang bertukar menjadi penanda `__MISSING__:`
atau menjadi teks Bahasa Inggeris, atau nilai yang tidak lagi menginterpolasi ruang letak/tag bagi rentetan Bahasa Inggeris yang tidak disentuh oleh PR.
Katalog yang baharu dalam PR mesti membawa keseluruhan set kunci `en.json`.
Ini meliputi, bagi katalog yang disentuh oleh PR, perkara yang akan dilihat oleh get nisbah dan kesejajaran CLI.

Ujian unit kesejajaran lokal (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) mengikut mod yang sama melalui `tests/_helpers/localeParityMode.ts`: dalam
mod `pr`, ujian tersebut melangkau penegasan kesejajaran kunci dan menyerahkan kepada penyegaran keluaran untuk memastikan kesejajaran ruang letak
bagi kunci yang Bahasa Inggerisnya berubah sejak merge base (setiap kunci apabila checkout cetek tugas ujian unit tidak dapat membacanya).
Pembantu itu ialah satu-satunya langkau bersyarat mod yang dibenarkan:
`check:test-masking` mengira `.skip(` dan `{ skip: true }`
tetapi bukan `{ skip: "<reason>" }` terkomputasi yang dikembalikannya,
jadi `tests/unit/locale-parity-mode.test.ts` menetapkan senarai
ujian yang dibenarkan untuk menggunakannya — menambah satu ialah suntingan yang perlu disemak pada senarai tersebut.

#### `check-ui-value-drift` — get terjemahan lapuk

Mengesan regresi i18n yang tidak dapat dilihat oleh get struktur lain: nilai Bahasa Inggeris
ditulis semula dan terjemahan yang diterbitkan daripada Bahasa Inggeris _sebelumnya_ kekal lapuk, menyebabkan
pengguna bukan Bahasa Inggeris terus membaca salinan yang kelihatan meyakinkan tetapi kini salah.

Ciri ini benar-benar telah dihantar. `oauthModal.googleOAuthWarning` ditulis semula apabila pembantu
log masuk Antigravity diperkenalkan (#5203); **39 daripada 43 lokal** mengekalkan teks yang memberitahu operator untuk "copy the
full URL and paste it below" — aliran yang tidak dapat diselesaikan bagi pembekal tersebut. Ia
tidak disedari sehingga #8463 kerana:

- `sync-ui-keys` hanya mengisi semula kunci yang **tiada**, tidak pernah kunci yang **lapuk**;
- `check-ui-keys-coverage` mengira _kehadiran_ kunci, jadi terjemahan lapuk dikira sebagai diliputi;
- `check-translation-drift` menjejaki cerminan dokumentasi `docs/i18n/<locale>/**.md` —
  ia tidak pernah membaca `src/i18n/messages/*.json`. Ia berjalan dalam tugas `docs-sync-strict`: berbentuk nasihat pada PR,
  ketat pada push dan setiap malam; gelombang terjemahan menyegarkan cerminan tersebut, bukan PR ciri.

**Sed arif perbezaan, bukan berasaskan garis dasar.** Ia membandingkan `en.json` pada asas gabungan dengan
pokok kerja; bagi setiap kunci yang nilai bahasa Inggerisnya berubah, mana-mana lokal yang masih memegang
terjemahan yang tidak disentuh adalah lapuk. Ini sengaja **membekukan hutang sedia ada** — perbezaan tidak dapat mendedahkan
daripada bahasa Inggeris lama yang mana sesuatu terjemahan lama berasal, jadi gerbang hanya menilai perkara yang disentuh oleh
perubahan semasa. Alternatifnya (garis dasar cincangan bagi setiap kunci) akan memerlukan fail terjana berukuran kira-kira
600 KB, 3× lebih besar daripada garis dasar sedia ada terbesar, dan berubah pada setiap PR i18n.

Dua cara untuk memenuhinya:

1. kemas kini terjemahan yang terjejas, atau
2. tetapkan terjemahan tersebut kepada `__MISSING__:<new english>` — masa jalan kemudiannya akan menyajikan bahasa Inggeris
   yang telah dibetulkan
   (`src/i18n/request.ts::deepMergeFallback`, #7258) dan kunci itu dimasukkan ke dalam barisan terjemahan.

Jika **maksud** rentetan berubah, utamakan **menamakan semula kunci**: kunci baharu tidak boleh mewarisi terjemahan yang lapuk.
Itulah corak yang digunakan oleh #8463.

```bash
npm run i18n:check-value-drift          # ketat (yang dijalankan oleh CI)
npm run i18n:check-value-drift:warn     # laporan sahaja
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Berakhir dengan kod 0 dan `SKIP reason=base-unresolved` apabila katalog asas tidak dapat dibaca (klon cetek
tanpa ref asas), selaras dengan `check-openapi-breaking`. Mod keluaran sahaja: PR ciri
menulis semula bahasa Inggeris dan berhenti di situ; penyegaran keluaran menandakan terjemahan yang ditinggalkannya
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, `findStaleTranslations` yang sama).

### Tugas: `i18n`

Matriks pengesahan i18n penuh (satu tugas bagi setiap lokal). Keseluruhan tugas bersifat nasihat.

| Skrip                           | Mengesahkan                              | Menyekat                                                       |
| ------------------------------- | ---------------------------------------- | -------------------------------------------------------------- |
| `validate_translation.py quick` | Kelengkapan terjemahan bagi setiap lokal | **Nasihat** (`continue-on-error: true` pada keseluruhan tugas) |

### Tugas: `pr-test-policy`

Dijalankan hanya pada permintaan tarik.

| Skrip                  | Mengesahkan                                                                                                                                       | Menyekat |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `check:pr-test-policy` | PR yang mengubah kod produksi dalam `src/`, `open-sse/`, `electron/`, atau `bin/` mesti menyertakan atau mengemas kini ujian (Peraturan Tegas #8) | Ya       |
| `check:test-masking`   | Fail ujian yang berubah tidak mengurangkan bilangan assert bersih atau menambah tautologi `assert.ok(true)`                                       | Ya       |
| `check:pr-evidence`    | Isi PR memetik bukti ujian/VPS untuk perubahan tersebut (melaksanakan Peraturan Tegas #18 dengan mencari dalam prosa PR — rapuh, lihat Backlog)   | Ya       |

### Tugas: `test-vitest`

Dijalankan selepas `build`. Menyekat gabungan jika gagal.

| Suite            | Mengesahkan                                                 | Menyekat                                                                                                                        |
| ---------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | Pelayan MCP (110 alat), autoCombo, cache — pelaksana vitest | Ya                                                                                                                              |
| `test:vitest:ui` | Ujian komponen UI — pelaksana vitest                        | **Menyekat** — kegagalan sedia ada dikecualikan secara jelas dalam `vitest.config.ts`; kegagalan baharu menyebabkan tugas gagal |

### Tugas: `test-doc-pinned`

Dijalankan pada permintaan tarik tanpa kod yang mengubah dokumen atau katalog mesej
(`code != 'true'` dan `docs == 'true'` atau `i18n == 'true'`). Menyekat gabungan jika gagal
(syarat kemasukan `pr-without-code`, yang mencerminkan `if` tugas tersebut).

PR sedemikian melangkau tugas unit, Vitest dan integrasi, tetapi sesetengah ujian membaca dokumen atau
katalog sebagai fail (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Sehingga 2026-11-28, ujian tersebut hanya dijalankan dalam kelompok omni-queue, tempat
PR dokumentasi yang memecahkan salah satu daripadanya menyebabkan keseluruhan kelompok ditandakan merah.

| Skrip                                         | Fungsi                                                                                                                                                          |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Menyenaraikan fail ujian yang dijejaki yang menamakan dokumen atau katalog yang berubah, atau direktori yang mengandunginya                                     |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Menjalankan senarai tersebut dengan arahan `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` dan `test:vitest:ui`, yang dibaca daripada `package.json` |

Fail yang berubah dibaca daripada komit gabungan permintaan tarik, iaitu induk pertama berbanding
gabungan (`git diff --name-only --no-renames HEAD^1 HEAD`): perkara yang diubah oleh PR di atas hujung
asas, dengan kedua-dua laluan bagi penamaan semula. Tugas ini tidak menamakan SHA peristiwa dan tidak mengambil apa-apa,
serta gagal jika checkout bukan gabungan dua induk.

Ujian menamakan fail melalui literal laluan, melalui import (relatif, atau melalui alias `@/` dan
`@omniroute/open-sse/`), atau melalui templat dengan interpolasi, yang direktori statiknya dikira (`docs/i18n/${locale}/...` menamakan
`docs/i18n`). Satu tahap pembantu diikuti: modul bukan ujian di bawah `tests/` atau `scripts/` yang
menamakan fail yang berubah memautkan setiap ujian yang mengimportnya atau menamakan laluannya. Pemilihan dibuat dengan
keutamaan untuk menjalankan ujian. Fail yang tidak dikumpulkan oleh mana-mana suite tugas ini (spesifikasi e2e, atau
ujian subpakej) disenaraikan dalam ringkasan tugas dan tidak dijalankan.

Pemilihan kosong menamatkan kerja sebelum sebarang pemasangan. Jika terdapat kod dalam perbezaan, kerja itu dilangkau: kerja unit, Vitest dan integrasi menjalankan setiap ujian.

Perkara yang masih tidak dapat dilihat oleh pemilihan tersebut, dan oleh itu masih hanya dijalankan dalam kumpulan:

- dokumen yang dicapai melalui dua atau lebih modul pembantu (pembantu kepada pembantu);
- dokumen yang dibaca oleh skrip yang dihasilkan oleh ujian tanpa menamakan laluan skrip sebagai literal, atau oleh modul di bawah `src/` atau `open-sse/` yang diimport oleh ujian.

### Aliran kerja setiap malam (dijadualkan, sebagai makluman)

Ini dijalankan mengikut jadual cron (dan `workflow_dispatch`), tidak pernah pada PR. Kesemuanya hanya sebagai makluman.

| Aliran kerja           | Mengesahkan                                                                                                                                                                         | Menyekat     |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| `nightly-property`     | ujian sifat fast-check dengan seed rawak + bilangan larian yang tinggi                                                                                                              | **Makluman** |
| `nightly-resilience`   | gerbang pertumbuhan heap, suntikan kerosakan chaos, beban/soak k6                                                                                                                   | **Makluman** |
| `nightly-llm-security` | pengawal suntikan promptfoo (mod sekat) + probe garak (dilangkau tanpa rahsia penyedia)                                                                                             | **Makluman** |
| `nightly-schemathesis` | fuzzing kontrak OpenAPI (schemathesis) terhadap OmniRoute langsung menggunakan `docs/openapi.yaml` — mendedahkan pelanggaran spesifikasi / 500 yang tidak dikendalikan (Fasa 8 B.4) | **Makluman** |
| `nightly-mutation`     | skor ujian mutasi Stryker merentasi lorong unit pantas — mutan yang terselamat mendedahkan assert yang lemah                                                                        | **Makluman** |
| `nightly-compat`       | matriks keserasian enjin Node merentasi julat `engines.node` yang disokong                                                                                                          | **Makluman** |

Garis dasar prestasi (heap, TTFB, masa binaan) direkodkan, bukan dikawal sebagai gerbang: lihat [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Fasa halaju (2026-08-30 → v4.0 LTS): setiap garis dasar dilonggarkan sebanyak 20%

Keputusan pemilik (2026-08-30): sehingga modularisasi v4.0, kelajuan penghantaran lebih penting daripada menahan garis hutang. Setiap** angka** garis dasar ratchet telah dilonggarkan sebanyak 20% dalam satu pas boleh diaudit, dan fasa diisytiharkan dalam `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Apa yang berubah                                                                                                                                                                                                           | di mana                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — kiraan lebih rendah-adalah-lebih baik × 1.2, peratusan lebih tinggi-lebih baik ÷ 1.2 (tingkat liputan 60 dikekalkan, `eslintErrors` kekal 0, `eslintWarnings` 0 → 20% daripada kiraan penindasan beku) | `quality-baseline.json` ( nota `_relax_velocity_2026_08_30` menyenaraikan setiap sebelum → selepas)    |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                           | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, setiap `frozen[*]` / `testFrozen[*]` line cap × 1.2                                                                                                                                                      | `file-size-baseline.json`                                                                              |
| per-file / per-TS-code mengira × 1.2                                                                                                                                                                                       | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                                        | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` menjadi penasihat manakala `_policy.requireTighten === false`                                                                                                                                          | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| `bank-ratchet-shrinks` setiap malam berhenti seketika (ia akan membelokkan pengecutan yang diukur dan membuka ruang kepala)                                                                                                | `.github/workflows/nightly-release-green.yml`                                                          |

Senarai dibenarkan (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) ialah** bukan** belanjawan dan tidak disentuh. Gerbang dasar Pass/fail (rahsia, peraturan SQL, kontrak docs/env, pariti i18n, ujian unit) tidak berubah — ujian merah masih ujian merah.

**Perkakas**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — kelonggaran satu pukulan (`scripts/quality/relax-baselines.mjs`); enggan berlari dua kali dengan not yang sama.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — mengukur setiap get berangka seperti yang dilakukan CI dan mencetak ruang kepala yang tinggal bagi setiap get (`scripts/quality/baseline-headroom.mjs`). Kerja `baseline-headroom` setiap malam menerbitkan jadual dalam ringkasan larian aliran kerja dan memuat naik laporan JSON/Markdown sebagai `baseline-headroom-<run_id>`, disimpan selama 90 hari. Baris amaran dan kritikal mengenal pasti gerbang dalam lingkungan 10% daripada hadnya atau sudah melebihinya. Semak laporan ini sebagai amaran awal untuk belanjawan yang digunakan; periksa nota `_rebaseline_*` pintu gerbang yang bersalah. Tugas itu tidak lagi mencipta atau mengemas kini isu kekal; #12149 mengekalkan sejarah laporan terdahulu.

**Mod kod baharu (Kod-Bersih-Anda-Anda) — sejak 30-08-2026, laluan pantas PR sahaja**

Pada acara `pull_request` `quality.yml` melepasi `--base-ref <PR base SHA>` kepada `check:file-size`, `check:complexity-ratchets` dan `check:dead-code`. Untuk `check:complexity-ratchets` dan `check:dead-code` gerbang membandingkan HEAD dengan asas gabungan** terhad kepada fail yang disentuh oleh PR** (`scripts/check/newCodeMode.mjs`: merge-base diwujudkan dalam lontaran `git worktree`, ESLint/knip run di sana dan pada HEAD, kiraan per-file dibezakan):

- **menyekat** — PR menambah pelanggaran cyclomatic/cognitive atau eksport mati dalam fail yang diubahnya (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` dalam log);
- **nasihat** — jumlah global berbanding garis dasar beku. Hanyutan yang diwarisi tidak pernah menyebabkan PR yang tidak bersalah; hanyut dibekukan semula pada penyelarasan pelepasan dan diperhatikan oleh kerja ruang kepala.

`check:file-size` menggunakan rujukan asas mengikut istilahnya sendiri (`scripts/check/check-file-size.mjs`, #8522): ia menyemak setiap sumber dan fail ujian dalam pepohon, membaca kiraan baris setiap satu di pangkalan PR dengan `git show`, dan gagal fail hanya apabila ia melepasi siling garis dasar yang lebih besar (`frozen` / `testFrozen`, atau `cap` / `testCap` untuk fail di luar garis dasar) dan saiz fail di luar garis dasar) Oleh itu, fail yang telah hanyut di pangkalan tidak pernah merah pada PR yang tidak bersalah.

`check:boundary:ratchet` menggunakan peraturan yang sama kepada nombor tunggalnya (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): pada peristiwa PR kedua-dua `quality.yml` fast-gate dan `ci.yml` lint job melepasi PR base SHA, komit asas diukur daripada eksport `git archive`, dan PR gagal hanya apabila kiraan tepi `open-sse → src` melebihi `metrics.boundaryOpenSseToSrc` yang lebih besar dan kiraan pada asas. Hanyutan asas di atas siling dilaporkan (`base drift herdado`) tetapi tidak pernah menyebabkan PR yang tidak bersalah; tolak → utama mengekalkan siling mutlak, dan asas SHA yang tidak boleh diselesaikan jatuh semula kepadanya dengan amaran. Pada kegagalan relatif, get menyenaraikan sehingga sepuluh tepi import yang tiada dari pangkalan sebagai `[boundary] new edge: <from> → <to>` sebelum keputusan dan melaporkan bilangan yang ditinggalkan. Dalam Tindakan GitHub, setiap tepi tersenarai turut menghasilkan anotasi ralat, dipautkan kepada fail pengimportan apabila laluannya muat dalam had paparan 200 aksara dan tidak mengandungi penanda arahan aliran kerja `##[` warisan.

Calon omni-queue (tekan ke `omni-queue/**`, lihat [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) mendapat layanan yang sama seperti permintaan tarik: kedua-dua aliran kerja melepasi pangkalan calon (`needs.changes.outputs.candidateBase`) sebagai `--base-ref` dan `check:ts7-diagnostics-ratchet` juga menentangnya. Untuk dua gerbang kod baharu, asas perbandingan ialah SHA itu sendiri, bukan induk pertama komit gabungan teratas, jadi setiap permintaan tarik kumpulan dinilai.

`workflow_dispatch` berjalan, sapu hijau keluaran dan kerja ruang kepala setiap malam tidak mempunyai asas PR dan mengekalkan perbandingan mutlak (global). Liputan, pertindihan dan liputan jenis kekal global buat masa ini (alat mereka tidak menghasilkan perbezaan setiap fail dengan murah) calon — untuk layanan yang sama.

**Menutup fasa pada v4.0 (LTS = lebih ketat daripada sebelumnya, bukan "kembali kepada normal")**

1. Pada petua `release/v4.0.0` tulen: `npm run quality:headroom --json` untuk rekod, kemudian `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, setiap `--update` — get typecheck setiap garis dasar turun kepada nilai yang diukur.
2. Padamkan `_policy` daripada `quality-baseline.json` (senjata semula `--require-tighten` dan perbankan malam), pulihkan `THRESHOLD = 36` (atau lebih tinggi) dalam `check-openapi-coverage.mjs`.
3. Ketatkan sehingga terukur apabila modularisasi membuahkan hasil: `cap` saiz fail kembali kepada 1000 (atau 800), tingkat liputan + 5, eksport mati 0 untuk pakej termodular.

## Garis Dasar Ratchet (`quality-baseline.json`)

Enjin ratchet (`scripts/quality/check-quality-ratchet.mjs`) membaca `quality-baseline.json`
dan membandingkannya dengan `quality-metrics.json` yang baru dikumpulkan. Sebarang metrik yang merosot
melebihi epsilon akan menyebabkan binaan gagal. Dalam `ci.yml`, enjin berjalan dua kali pada hirisan
garis dasar yang tidak bertindih: `--only coverage.` dalam `test-coverage` dan `--except coverage.` dalam
`quality-gate` (lihat
[Ratchet liputan berjalan dalam `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Metrik yang dijejaki pada masa ini:

| Metrik                | Arah   | Maksud                                       |
| --------------------- | ------ | -------------------------------------------- |
| `eslintWarnings`      | `down` | Bilangan amaran ESLint tidak boleh bertambah |
| `coverage.statements` | `up`   | Liputan pernyataan tidak boleh menurun       |
| `coverage.lines`      | `up`   | Liputan baris tidak boleh menurun            |
| `coverage.functions`  | `up`   | Liputan fungsi tidak boleh menurun           |
| `coverage.branches`   | `up`   | Liputan cabang tidak boleh menurun           |

Untuk mengemas kini garis dasar selepas peningkatan sebenar:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Bendera `--update` menulis nilai yang diukur semasa ke dalam `quality-baseline.json`.
Merekodkan peningkatan ialah kerja keluaran/malam, bukan kerja PR ciri: `--require-tighten`
(Fasa 6A.5) menggagalkan peningkatan yang belum direkodkan hanya dalam mod keluaran (push, jadual, PR keluaran,
dan pelaksanaan setempat). Dalam PR ciri (mod get laluan `pr`), ia mencetak peningkatan sebagai maklumat dan
berjaya; kemerosotan gagal dalam kedua-dua mod. Semasa fasa halaju, ia bersifat nasihat di semua tempat
(`_policy.requireTighten: false`). Lihat
[Fail terjana dan garis dasar terbitan yang ditulis pada keluaran](#generated-files-and-derived-baselines-written-at-release).

### Ratchet CodeQL: kekerapan penyegaran dan pencetus manual

**Skop.** Dalam permintaan tarik (`CODEQL_RATCHET_SCOPE: auto` dalam `ci.yml` → `quality-gate` dan
`quality.yml` → `lint-guard`), get laluan menilai perkara yang diperkenalkan oleh PR: amaran CodeQL terbuka
daripada analisis PR itu sendiri (`refs/pull/N/head`, pada komit kepala) yang nombor amarannya tidak terbuka pada
cabang asas. Ia hanya gagal apabila PR memperkenalkan sekurang-kurangnya satu amaran dan kiraan asas ditambah
amaran yang diperkenalkan melepasi `metrics.codeqlAlerts.value`. Ia menunggu sehingga
`CODEQL_RATCHET_WAIT_SECONDS` (900 dalam kedua-dua aliran kerja; `--wait` mengatasi nilai ini), dengan tinjauan
setiap 60 saat, untuk analisis kepala. Ralat 5xx dicuba semula sekali. Jika tiada analisis atau berlaku ralat API
lain, ia kembali kepada skop keluaran di bawah dan menyatakan perkara itu dalam log. Apabila asas sudah melebihi
siling, skop PR mencetak anotasi `::warning` ("release over the CodeQL ceiling: N > M")
pada pemeriksaan PR tanpa menggagalkan PR. Ulangi keputusan PR secara setempat dengan
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Tempat skop keluaran menyekat.** Skop keluaran mengira amaran terbuka bagi cabang lalai terhadap siling.
Ia hanya menyekat push ke `main`: `ci.yml` dan `quality.yml` hanya berjalan pada push
untuk `main` dan `omni-queue/**`, langkah tersebut ialah `continue-on-error` pada calon omni-queue,
dan Release-Green merekodkannya sebagai item DRIFT, yang tidak pernah membuka base-red. Oleh itu sebelum `main`,
keluaran yang melebihi siling tidak menyekat apa-apa: dua PR yang masing-masing menambah satu amaran pada asas
bernilai 5 kedua-duanya berjaya, dan keluaran mencapai 7 tanpa pemeriksaan merah, hanya `::warning` pada PR
berikutnya. `validate-release-green.mjs --codeql-hard` pilihan ikut serta (dimatikan secara lalai; bergantung
pada keputusan pemilik) menjadikan kiraan terukur yang melebihi siling sebagai HARD, lalu membuka isu base-red
yang menahan penggabungan. Pengukuran yang dilangkau kekal sebagai DRIFT. Menghidupkannya dalam
`nightly-release-green.yml` juga memerlukan `security-events: read` dan `GH_TOKEN` pada langkah pengesahan.
Tanpa kedua-duanya, ratchet akan melangkau dan item tersebut melaporkan "not measured".

Skop keluaran membaca **keadaan repositori, yang disegarkan mengikut jadual — bukan bagi setiap PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` melaporkan
`state: configured`, `schedule: weekly`: imbasan default-setup GitHub, bukan analisis bagi setiap push.
Kesannya: selepas PR yang MEMBAIKI amaran digabungkan, skop keluaran terus membaca kiraan lama yang lebih tinggi
sehingga imbasan berjadual seterusnya berjalan. PR terbuka dinilai dalam skop PR, jadi kiraan keluaran lapuk
tidak lagi menjadikannya merah.

**Penyegaran manual**: `gh workflow run codeql.yml --ref release/vX.Y.Z` menjalankan semula
analisis dan menerbitkan semula amaran dalam beberapa minit. Baca `.github/workflows/codeql.yml`
terlebih dahulu — pengepalanya menerangkan bahawa ia hanya `workflow_dispatch` **kerana bercanggah dengan
"persediaan lalai" GitHub** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Memulihkan pencetus `push`/`pull_request`/
`schedule` memerlukan **tindakan pemilik terlebih dahulu**: Settings → Code security →
CodeQL: Default → Advanced. Jangan tambah pencetus `schedule:` tanpa pertukaran itu — ia
hanya akan menghasilkan pelaksanaan yang gagal.

**Ketatkan garis dasar selepas kiraan menurun** — `node scripts/check/check-codeql-ratchet.mjs
--update` menulis kiraan terukur baharu ke dalam `quality-baseline.json` →
`metrics.codeqlAlerts.value`, supaya ratchet tidak membenarkan kemerosotan kembali
ke siling lama secara senyap. Contoh kerja (2026-09-02/03): PR #12502 membetulkan 7 amaran sebenar
(13 → 6 terbuka terukur); PR #12530 mengetatkan garis dasar beku 11 → 6 agar sepadan; baki 6 amaran
kemudiannya ditolak dengan justifikasi setiap amaran sehingga 0 terbuka.

**Penolakan ialah keputusan operator (Peraturan Keras #14)** — jangan sesekali menolak amaran CodeQL
tanpa merekodkan justifikasi teknikal dalam komen penolakan: `won't fix` untuk keperluan protokol huluan,
`used in tests` untuk lekapan ujian, `false positive` untuk sanitizer yang tidak dapat dilihat oleh CodeQL
(rujukan terdahulu: `docs/security/ERROR_SANITIZATION.md`).

---

## Dasar Percubaan Semula Ujian (WS5.4, v3.8.49)

Percubaan semula adalah mengikut pelari, bukan percubaan semula menyeluruh secara global — percubaan semula menyeluruh menukarkan regresi sebenar
kepada kegagalan rawak yang tidak kelihatan:

| Pelari           | Dasar                                                                                                                                                          | Sebab                                                                                                                                                         |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` dalam CI sahaja, dengan `trace: on-first-retry`                                                                                                   | Pemasaan pelayar/rangkaian sememangnya tidak tentu; sebarang percubaan semula dengan surihan menukarkan kegagalan rawak kepada artifak yang boleh didiagnosis |
| Vitest           | TIADA percubaan semula global. Ujian yang terbukti tidak stabil mendapat percubaan semula eksplisit bagi setiap ujian (kelihatan dalam diff, disemak dalam PR) | Mengekalkan senarai kuarantin dalam repo, tidak pernah samar                                                                                                  |
| node:test (unit) | TIADA percubaan semula, selama-lamanya                                                                                                                         | Ujian unit yang tidak stabil ialah pepijat dalam ujian — baikinya, jangan jalankan semula secara rawak                                                        |

SLO sasaran apabila telemetri kegagalan rawak tersedia (WS5.2/5.3): kadar kegagalan rawak <1% bagi setiap ujian
(ambang "baiki sekarang"), kadar lulus ≥95% bagi setiap saluran paip. Nilai rujukan industri —
kalibrasikan semula berdasarkan pengukuran kita sendiri.

## Hanyutan Ratchet Peringkat Keluaran (WS5.5, v3.8.49)

Apabila ratchet (saiz fail, kerumitan, amaran eslint) mengalami regresi pada hujung keluaran TULEN
— iaitu GABUNGAN merge menyebabkannya merosot, dan tiada satu pun PR yang menghasilkan semula
regresi itu pada cabangnya sendiri — pembaikan tersebut menjadi tanggungjawab **kapten keluaran, sekali sahaja, pada
cabang keluaran**: utamakan pengekstrakan/pemfaktoran semula; tetapkan semula garis dasar hanya dengan entri
justifikasi yang didokumenkan. Jangan sesekali memindahkan hanyutan gabungan kepada PR penyumbang, dan jangan sesekali
menetapkan semula garis dasar bagi setiap PR (itu menyembunyikan regresi sebenar). Bezakan dahulu: hasilkan semula
status merah terhadap hujung tulen dalam worktree siasatan sebelum menganggap PR anda menyebabkannya.

## Fail terjana dan garis dasar terbitan (ditulis semasa keluaran)

Pelan 2026-11-13 ("nombor dan teks terbitan hanya diselesaikan semasa keluaran"): PR ciri mengubah
**sumber** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, katalog kemahiran, katalog
peringkat percuma, serta spesifikasi e2e baharu. Ia tidak menjana semula fail yang dikira daripada
sumber tersebut dan tidak memasukkan peningkatan yang diukur ke dalam garis dasar. Fail-fail itu ditulis
semula sekali, oleh penyegaran keluaran (`release:refresh-derived`) atau oleh PR penyegaran setiap
malam. Sebelum ini, setiap PR saudara membawa salinan yang dijana semula sendiri dan bercanggah
dengan gabungan seterusnya (2026-11-13: 30 daripada 321 PR terbuka menulis semula
`PROVIDER_REFERENCE.md`, manakala 26–28 menulis semula rajah README).

**Pengawal.** `check:pr-derived-paths` (tugas `pr-test-policy`) gagal untuk PR ciri yang menyentuh
fail dalam keluarga yang terdapat dalam `config/quality/derived-paths/`:

| Keluarga    | Fail                                                                                                                                                                                                                                                 | Ditulis semula oleh                                                                                                                                                                           |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; dua belas SVG README yang dijana; `skills/*/references/**`; fail `SKILL.md` yang tiada blok tersuai | `release:refresh-derived` (fakta, docker-pulls), `node scripts/release/reach-facts.mjs` (setiap malam), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                    | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                          |

Penulis (`release/v*`, `chore/derived-*`, dan `chore/bank-ratchet-*` untuk garis dasar) dikecualikan;
begitu juga PR yang hanya mengubah satu keluarga bersama pengiringnya (untuk `generated`: skrip
penjana, ujiannya, input kemahiran ejen — `src/shared/constants/agentSkills.ts`, dokumentasi
`skills/**` yang ditulis tangan, `docs/openapi.yaml` — dan `changelog.d/**`), contohnya perubahan
susun atur wira bersama SVG yang dijana semula, atau pembaikan kemahiran yang ujiannya membaca fail
`SKILL.md` yang dijana semula. `SKILL.md` dengan blok
`<!-- skill:custom-start -->` yang ditulis tangan bukan sebahagian daripada keluarga tersebut: blok
tersuasainya kekal boleh diedit bersebelahan dengan ciri.

Pembersihan yatim juga tidak dinilai mengikut keluarga: PR boleh memadam
`docs/i18n/<locale>/<doc>` apabila merge base mempunyai cermin tersebut dan `<doc>` tidak lagi wujud
dalam head PR, serta boleh mengedit `.i18n-state.json` hanya untuk menggugurkan dokumen tersebut
daripada `sources`. Pengawal menyenaraikan fail-fail itu di bawah `orphan-cleanup`. Memadam cermin
dokumen yang masih wujud kekal sebagai pelanggaran: tiada saluran lain menjejaki keadaan tersebut,
dan cermin `llm.txt` serta `CHANGELOG.md` mempunyai penulisnya sendiri.

**Semakan, mengikut mod get laluan** (`scripts/check/lib/gateMode.mjs`; pembantu
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                                             | `pr` (feature PR, queue batch)                                                                                                                                                                                                                     |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | setiap skill mesti sama dengan output penjana                                             | hanya skill yang teks dijananya (di luar blok tersuai) atau `references/` disunting oleh PR; selain itu `SKIP reason=pr-mode`                                                                                                                      |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | setiap SVG mesti sama dengan penjananya; setiap spesifikasi mesti mempunyai entri timings | hanya artifak yang disunting oleh PR; selebihnya `SKIP reason=pr-mode`; tiada asas diff → setiap artifak dinilai (gagal secara tertutup)                                                                                                           |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | setiap SVG                                                                                | hanya SVG yang disunting oleh PR, apabila asas dapat diselesaikan; `test-unit`'s shallow PR checkout tiada asas, jadi ujian itu melangkau dengan `SKIP reason=base-unresolved` dan `check:generated-artifacts` mengendalikan perbandingan tersebut |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | setiap spesifikasi mesti mempunyai entri                                                  | peraturan yang sama seperti ujian SVG (spesifikasi baharu dijalankan dengan pemberat median)                                                                                                                                                       |
| `check-quality-ratchet.mjs --require-tighten`                               | peningkatan yang belum dibankkan gagal (kecuali `_policy`)                                | peningkatan dilaporkan, tidak pernah menyebabkan kegagalan; regresi masih gagal                                                                                                                                                                    |

Mod release mengekalkan keputusan, kod keluar dan mesej yang digunakan oleh pemeriksaan ini sebelum pemisahan tersebut; paling banyak satu baris ditambah, yang menamakan mod yang telah diselesaikan (`[agent-skills-sync] mode=release (auto: local run)`).
Ujian dilangkau melalui pilihan `{ skip: releaseOnlyUnlessTouched(...) }` milik node:test, yang disenaraikan oleh `check:test-masking` dalam blok laporan sahaja (ia bukan `.skip(` mahupun `{ skip: true }`, jadi ia tidak dikira sebagai langkauan keras). `check:generated-artifacts` dijalankan apabila asas dapat diselesaikan: tugas `lint` (`fetch-depth: 0`), sejurus selepas `check:agent-skills-sync`. Secara setempat,
`npm run check:generated-artifacts -- --mode=pr` menunjukkan perkara yang dinilai oleh langkah tersebut pada PR. Semakan silang jumlah penyedia bagi `check:docs-counts` ("Provider reference total (doc vs live modules)") ialah sebahagian daripada get kiraan dan mengikut mod get tersebut sendiri.

Tidak termasuk dalam mana-mana keluarga, dengan sengaja: fail dasar yang diputuskan oleh manusia (`gate-manifest.json`, senarai benarkan,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) serta had yang mungkin perlu disunting oleh PR ciri bersama kod (`quality-baseline.json` entri metrik, garis dasar typecheck/saiz fail/kerumitan, `eslint-suppressions.json` — dipangkas oleh pelaksanaan ESLint prakomit apabila PR membetulkan pelanggaran yang dibekukan). `src/i18n/routeNamespaces.generated.json` juga dijana tetapi kekal dalam PR ciri: aplikasi mengimportnya pada masa jalan, jadi ia tidak boleh menunggu penyegaran.

## Menyimpan Pengecilan Ratchet — arah menurun (#8584)

Ratchet hanya separuh automatik, dan separuh itu ialah bahagian yang salah. **Menaikkan** had ialah
suntingan JSON manual yang mengambil masa sepuluh saat dan merupakan cara terpantas untuk membuka sekatan PR merah.
**Menurunkan** had memerlukan seseorang menjalankan `--update` dan melakukan commit pada hasilnya — dan sehingga
job `bank-ratchet-shrinks` tersedia, tiada workflow yang menjalankannya. Akibat yang diukur
(2026-07-25): 18 fail beku sudah berada pada atau di bawah had 800 baris bagi fail baharu, dengan yang terburuk
pada 132× (`src/shared/validation/schemas.ts`, 19 baris dengan had 2,523); siling
kerumitan bergerak `1794 → 2169` merentasi ~37 nota penetapan semula garis dasar dengan tepat satu
penurunan (−1); dan "ketatkan melalui `--update` dalam kitaran seterusnya" ditulis 31 kali dan dipatuhi
sekali. Had yang bertahan lebih lama daripada kod yang melayakkannya secara senyap menukar setiap
penguraian yang selesai menjadi kelonggaran pertumbuhan bagi sesiapa yang menyunting fail itu seterusnya.

`nightly-release-green.yml` → job **`bank-ratchet-shrinks`** melengkapkan kitaran tersebut:

|               |                                                                                                                                 |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Berjalan pada | `schedule` (3×/hari) + `workflow_dispatch` — sengaja **bukan** `push`                                                           |
| Mengukur      | `release/vX.Y.Z` tertinggi, dengan resolusi + pelindung suntikan yang sama seperti `release-green`                              |
| Menulis       | `check:file-size --update` dan `check:complexity-ratchets --update` (kedua-duanya hanya boleh mengecil berdasarkan reka bentuk) |
| Mengesahkan   | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                                        |
| Menghantar    | satu PR yang sentiasa terkini terhadap cabang keluaran — dikemas kini secara paksa, tidak sesekali menghasilkan spam            |

Penyimpanan dilakukan secara kelompok dan bukannya bagi setiap push kerana ia tiada keperluan kependaman (pengecilan
yang disimpan dalam masa 8 jam boleh diterima), manakala pelaksanaan bagi setiap merge akan membina semula cabang PR berulang kali
semasa kempen merge dan menanggung kos imbasan penuh ESLint setiap kali. Pengesanan kekal dilakukan semasa
push (`release-green`); hanya penyimpanan dilakukan secara kelompok.

### Pengesah keselamatan

Job tersebut menulis pada garis dasar tanpa pengawasan, jadi `verify-ratchet-bank.mjs` memastikan
tindakan itu boleh diterima. Ia membandingkan perbezaan pepohon selepas `--update` dengan `HEAD` dan **menghentikan job
sebelum sebarang commit wujud** — tanpa membuka PR — melainkan setiap perubahan ialah salah satu daripada:

- entri angka `frozen` / `testFrozen` yang **diturunkan** atau **dialih keluar**
- `complexity-baseline.json` → `count` **diturunkan**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **diturunkan**

Apa-apa selainnya akan gagal: menaikkan angka, menambahkan entri, mengubah `cap`/`testCap`, atau
memadam/menulis semula nota `_rebaseline_*` (nota tersebut ialah jejak audit yang menerangkan sebab setiap
siling wujud dan disimpan dalam objek `frozen` yang sama dengan entri fail).
Bot yang boleh menaikkan had akan menjadi jauh lebih buruk berbanding keadaan semasa. Pelindung
regresi: `tests/unit/verify-ratchet-bank.test.ts`.

Job tersebut tidak sesekali melakukan push ke `release/*` — manusia menggabungkan PR, jadi ukuran yang buruk
tidak boleh dimasukkan tanpa semakan.

## Dasar Senarai Benar

Setiap pintu yang tidak boleh gagal pada pelanggaran yang sedia ada menggunakan senarai dibenarkan beku (cth, `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Dasarnya ialah:

**Betulkan punca utama; gunakan senarai dibenarkan hanya apabila pelanggaran sudah sedia ada dan tidak boleh diperbaiki dalam PR yang sama .**

Apabila menambahkan entri pada senarai yang dibenarkan:

1. Sertakan ulasan dengan justifikasi.
2. Rujuk isu penjejakan (cth, `// #3498 — Phase 2 feature, not yet implemented`).
3. Alih keluar masukan dalam PR yang sama yang membetulkan pelanggaran — entri lapuk yang tidak lagi menyekat pelanggaran aktif itu sendiri adalah kecacatan (6A.3 penguatkuasaan lapuk akan menggagalkan pintu masuk ke dalam senarai dibenarkan yatim piatu setelah dilaksanakan).

buat** bukan** tambahkan penyertaan senarai dibenarkan untuk membuat ujian lulus lebih cepat. Pintu hijau dengan senarai dibenarkan yang semakin meningkat adalah rasa kualiti yang salah.

### Apabila pintu gerbang gagal pada PR anda

1. **Baca keluaran gerbang dengan teliti** — ia memberitahu anda dengan tepat fail atau simbol yang melanggar peraturan.
2. **Betulkan pelanggaran** — kebanyakan gerbang adalah semakan sistem fail deterministik yang lulus sebaik sahaja kod itu betul.
3. **Jika pelanggaran itu sudah sedia ada** (iaitu, anda tidak memperkenalkannya tetapi pintu gerbang kini meliputinya): tambahkan entri senarai dibenarkan dengan ulasan justifikasi dan isu penjejakan.
4. **Jika pintu pagar adalah ratchet** (liputan, amaran ESLint, pertindihan, kerumitan): perubahan anda memburukkan metrik. Betulkan isu asas, atau (jarang) jalankan `npm run quality:ratchet -- --update` jika perubahan itu disengajakan dan kemerosotan metrik boleh diterima — tetapi dokumen sebabnya dalam perihalan PR.
5. **Gerbang penasihat** (`continue-on-error: true`) ialah — bermaklumat mereka tidak menyekat cantuman tetapi muncul dalam ringkasan CI. Betulkan mereka juga.

---

## Menambahkan Gerbang Baharu

1. Cipta `scripts/check/check-<name>.mjs` (atau `.ts`). Gerbang dasar keluar dengan kod 0/1.
   Gerbang berasaskan mekanisme sehala mengeluarkan metrik kepada `quality-metrics.json` melalui `collect-metrics.mjs`.
2. Tambahkan `"check:<name>": "node scripts/check/check-<name>.mjs"` pada `package.json`.
3. Sambungkannya dalam `.github/workflows/ci.yml` di bawah tugas yang sesuai
   (dasar → `lint` atau `docs-sync-strict`; mekanisme sehala → `quality-gate`).
4. Jika gerbang itu mempunyai senarai benar, gunakan `reportStaleEntries()` daripada
   `scripts/check/lib/allowlist.mjs` supaya entri lapuk dikesan secara automatik.
5. Tulis ujian dalam `tests/unit/build/` yang merangkumi logik pengesanan gerbang tersebut.
6. Kemas kini dokumen ini (tambahkan baris pada jadual tugas yang berkaitan).

---

## Peralatan ejen: LSP-dalam-gelung (pilihan)

Selain gerbang CI, OmniRoute menyediakan perancah `agent-lsp` **pilihan**
(`.mcp.json` peringkat projek, Fasa 7 Tugasan 15). Cipta `.mcp.json`
untuk mendedahkan pelayan bahasa TypeScript kepada ejen pengekodan, supaya mereka menyelesaikan simbol /
diagnostik **sebelum** menulis kod — pendamping kompilasi-sebelum-mendakwa kepada
`typecheck:core` yang mengurangkan ralat "simbol rekaan" pada puncanya. Ia sengaja
tidak dimuatkan secara automatik (anda memilih dan mengesahkan jambatan MCP↔LSP); entri yang rosak hanya merekodkan
ralat sambungan dan tidak pernah merosakkan sesi.

---

## Backlog Rasionalisasi (semakan ROI — Fasa 9 Gelombang 3)

Inventori ini diselaraskan dengan `ci.yml` pada 2026-06-17 (versi terdahulu tidak menyertakan
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). Semakan ROI terhadap set yang telah diselaraskan
mengenal pasti calon rasionalisasi berikut. **Gabungan tersebut ialah perubahan CI mekanikal; pembalikan/guguran ialah keputusan dasar yang dikhaskan untuk pengendali.** Tiada apa-apa di bawah yang telah diterapkan setakat ini.

**Turut tidak didokumenkan di atas** (nasihat, isyarat rendah): tugas `docs-lint`
(markdownlint + Vale, keseluruhan tugas `continue-on-error`) dan aliran kerja pengimbas kendiri
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` berada dalam
`quality-baseline.json` tetapi tidak disambungkan kepada ratchet penyekat dalam `ci.yml` — metrik tersebut kini terasing.

### Gabungan / penyahduplikatan (mekanikal, risiko lebih rendah)

Setiap calon telah disahkan terhadap keadaan gate langsung pada 2026-06-17 (percaya tetapi sahkan);
beberapa gabungan yang "jelas" ternyata menyembunyikan hutang dan **bukan pengganti terus yang bersih**.

- **`check:docs-sync` berjalan dua kali** — secara kendiri dalam tugas `lint` dan sekali lagi di dalam `check:docs-all` (`docs-sync-strict`) serta hook prakomit husky. ✅ **SELESAI** — seruan `lint` kendiri telah dibuang.
- **Pengimbasan CVE** — ❌ **BUKAN gabungan yang bersih.** `audit:deps` menyekat nasihat berkeparahan tinggi dan kritikal (pada run bukan PR dan pada pull request yang mengubah manifes kebergantungan) serta audit yang tidak lengkap merentasi kelima-lima fail kunci. `check:vuln-ratchet` (osv) gagal apabila terdapat _regresi_ berbanding garis dasar yang disimpan dalam repositori dan menolak ukuran yang hilang apabila diperlukan. Kekalkan kedua-duanya untuk mengekalkan ambang keparahan npm yang tetap, resit audit pakej yang bebas, dan semakan garis dasar OSV.

### Pengecualian nasihat kebergantungan

`config/quality/dependency-audit-exceptions.json` menyimpan nasihat yang diketepikan oleh `audit:deps` dan
`check:vuln-ratchet` sementara pembaikan belum boleh diterapkan (`scripts/lib/dependency-audit-exceptions.mjs`).
Satu entri menamakan satu pakej di bawah satu versi, id GHSA yang diliputinya, induk dev yang dibenarkan
untuk memerlukannya, satu `expiresAt`, isu penjejakan dan sebabnya. Satu entri hanya terpakai apabila:

- setiap salinan pakej di bawah pembaikan dalam fail kunci itu ialah `dev: true` dan hanya diperlukan oleh
  induk dev yang disenaraikan (laluan produksi menyebabkan gate gagal);
- nasihat tersebut disenaraikan dan bukan kritikal (nasihat baharu atau kritikal masih menyekat);
- ia belum tamat tempoh, dan keluaran terkini dalam `retireWhenLatest` masih belum bergantung pada
  major yang telah diperbaiki.

Menambah atau melanjutkan satu entri ialah keputusan pemilik. Entri semasa: `tar` di bawah 8.0.0 (#21921).

- **Pengesanan kitaran** — ✅ **SELESAI** (#15159 G-01/G-02). Teks lama di sini memanggil `check:cycles` sebagai gate "hijau dan terkurasi" serta mewajarkan untuk mengekalkannya sebagai penyekat kerana `check:circular-deps` (dpdm) melaporkan 91 kitaran. Warna hijau itu ialah **hijau palsu**: `check:cycles` mengimbas 5 subdirektori (450 fail), hanya memadankan `import|export … from` statik, dan menggugurkan setiap penentu `@/` dan `@omniroute/open-sse/`, jadi ia tidak dapat melihat kitaran import dinamik + alias yang mendominasi repositori. Telah diperbaiki: gate kini melintasi `src` + `open-sse` (5023 fail), mengumpulkan penentu daripada AST TypeScript (jadi `import("…")` dikira dan `typeof import("…")` pada kedudukan jenis tidak dikira), serta menyelesaikan `paths` tsconfig. Ia menemui **14** kitaran, bukan 0. Oleh sebab 14 kitaran sedia ada tidak boleh diperbaiki dalam PR gate, `check:cycles` kini ialah **ratchet** (`--ratchet`, siling `metrics.cycles.value = 14` dalam `quality-baseline.json`, `direction: down`) — ia menyekat sebarang _regresi_ dan bilangannya hanya boleh berkurang. CI menjalankan `npm run check:cycles:ratchet`. Pengurangan tunggakan dilaksanakan bersama **A-01**. `check:circular-deps` (dpdm) kekal sebagai nasihat pendapat kedua yang lebih luas.
- **Kerumitan** — ✅ **SELESAI** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): satu lint ESLint, pengiraan mengikut ruleId supaya garis dasar cyclomatic+max-lines dan kognitif kekal bebas; `check:complexity` / `check:cognitive-complexity` individu kekal untuk `--update` setempat.
- **Anti-halusinasi `/api`** — ✅ **SELESAI** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): satu inventori FS bagi `src/app/api`, openapi-routes + docs-symbols masih melaporkan secara berasingan; komponen individu kekal untuk run setempat.
- **`check:node-runtime` berjalan dalam 11 tugas** — ⚠️ **ROI rendah.** Setiap satu ialah runner berasingan dan semakan tersebut mengambil masa <1s; jumlah penjimatan ~10s, berbanding kehilangan pengawal murah bagi setiap tugas. Tidak berbaloi dengan kesibukan tersebut.
- **`typecheck:noimplicit:core` pada lint CI** — ✅ **dibuang daripada tugas lint** (sebelum ini bersifat nasihat `continue-on-error`); permukaan jenis yang menyekat ialah `typecheck:core` + `check:type-coverage`. Skrip setempat dikekalkan.

### Balikkan / tentukan (dasar pengendali)

- `check:openapi-security-tiers` (nasihat) — ❌ **Tidak boleh dibalikkan dengan bersih.** Ia keluar dengan kod 0 tetapi memberi amaran bahawa beberapa laluan `traffic-inspector` di bawah `LOCAL_ONLY_API_PREFIXES` tidak mempunyai anotasi `x-loopback-only: true`. Penguatkuasaan memerlukan anotasi tersebut ditambah pada `openapi.yaml` terlebih dahulu.
- `typecheck:noimplicit:core` (nasihat) — sebahagian besarnya telah digantikan oleh ratchet `check:type-coverage` yang menyekat. Balikkan kepada ratchet atau gugurkan laluan `tsc` kedua yang berlebihan.
- `test:vitest:ui` (kini **menyekat**) — kegagalan sedia ada dikecualikan secara jelas dalam `vitest.config.ts` dengan komen penjejakan `// #8618`; kegagalan baharu akan menggagalkan tugas.
- `check:secrets` (gitleaks, ratchet penyekat dibekukan pada 3 positif palsu yang didokumenkan) — benarkan 3 tersebut untuk mencapai 0, atau turunkan kepada nasihat. Bertindih dengan pengimbasan rahsia natif GitHub + `check:public-creds`.
- `check:pr-evidence` (menyekat, mencari teks isi PR) — risiko positif palsu tinggi; menggugurkannya melemahkan penguatkuasaan Peraturan Keras #18, jadi ini benar-benar memerlukan keputusan dasar.
- `semgrep` (nasihat kendiri) — bertindih dengan CodeQL untuk keluarga OWASP; sambungkan garis dasarnya kepada ratchet atau gugurkan.

## Dokumentasi Berkaitan

- Rantaian bekalan (provenance, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### get pariti set kunci `check-key-completeness` —

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, kerja `i18n-ui-coverage`). Membandingkan set kunci daun bagi setiap `src/i18n/messages/<locale>.json` dengan `en.json` dan gagal pada mana-mana daun yang tidak hadir atau tambahan, tidak kira bila kunci itu ditambahkan. ruang letak `__MISSING__:` dikira sebagai hadir (kandungannya ialah perniagaan get nisbah). Ia merupakan pelengkap mutlak dua gerbang diff-based/percentage : `check-ui-keys-coverage` menguatkuasakan 80 % tingkat setiap tempat (43 kunci tidak hadir daripada ~ 13,000 masih dibaca 99.7 %) dan `check-new-key-coverage` hanya menilai kunci yang ditambahkan PR pada `en.json`. Kumpulan setempat dijana daripada `en.json` hari cawangannya dipotong dan menterjemah selama beberapa hari sementara pangkalan terus menambah kunci; kumpulan PR tidak menambah kunci itu sendiri, jadi kedua-dua adik-beradik terus senyap apabila kumpulan 1 (#13044) mendarat 43 kekunci pendek dalam sembilan tempat dan kumpulan 2 (#13660) 10 kekunci pendek dalam lapan (2026-09-15). Betulkan merah dengan `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; daun `extra` bermakna sumber menjatuhkannya — `sync-ui-keys` menjatuhkannya (`--prune-extra`, lalai). `--warn` melaporkan tanpa gagal. `--catalog=cli` menjalankan perbandingan yang sama ke atas `bin/cli/locales` (`npm run i18n:check-keys:cli`); kedua-dua langkah hidup dalam pekerjaan `i18n-ui-coverage`. Semakan mutlak ialah mod keluaran sahaja: ciri PR melihat `SKIP reason=pr-mode` dan pembetulan berjalan dalam muat semula keluaran atau gelombang terjemahan, tidak sekali-kali dalam ciri PR; PR yang menukar katalog setempat mempunyai setiap daripadanya dinilai berdasarkan asas gabungan (lihat "Dua mod" di bawah kerja `i18n-ui-coverage`).

#### gerbang i18n kunci baru `check-new-key-coverage` —

Adik beradik `check-ui-value-drift`. Yang itu menangkap nilai bahasa Inggeris** ditulis semula** manakala terjemahannya ditinggalkan; yang ini menangkap kunci bahasa Inggeris itu** tambah** manakala sesetengah tempatan tidak pernah menerimanya.

`check-ui-keys-coverage` tidak dapat melihat kelas ini: ia menguatkuasakan peratusan tingkat setiap tempat, dan sebelas kunci tidak hadir daripada ~ 13,000 meninggalkan liputan pada 99.9%. Peratusan setiap bahasa tidak boleh menyatakan "ciri ini dihantar tanpa diterjemahkan" — keseluruhan ciri boleh mendarat di tempat baharu tanpa teks dan tidak sekali-kali mengalihkan nombor itu.

Kejadian yang dikodkan: Fasa 3 Kanvas Orkestrasi menterjemahkan sebelas kuncinya merentasi 42 tempat yang wujud pada masa itu. Beberapa jam kemudian kumpulan bahasa EU (#13044) membawa repo ke 51 tempat dan sembilan pendatang baharu (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) tidak pernah menerimanya. `deepMergeFallback` menggantikan bahasa Inggeris dengan kunci yang tidak hadir, jadi mod kegagalan tidak diterjemahkan UI dan bukannya UI — nyata kosong dan senyap melalui pembinaan.

Seperti adik beradiknya** sedar berbeza** , membandingkan bahasa Inggeris di pangkalan gabungan dengan pokok berfungsi, jadi jurang yang sedia ada kekal beku dan pintu tidak memerlukan penghijrahan untuk dihidupkan.

**Penanda `__MISSING__:<english>` tidak memenuhinya (sejak 2026-09-17).** Ia dahulunya merupakan penangguhan yang didokumenkan — masa jalan jatuh kembali untuk membetulkan — bahasa Inggeris sehingga lapan ciri PRs pada 16-09-2026 menambahkan 61 kekunci dan menyetem penanda ke dalam semua 65 tempat dan bukannya menterjemah: get ini menerima setiap satu, tiada apa-apa yang menyekat PRs, dan penyekatan setiap bahagian pada bahagian nisbah 3 BR gagal. > 2.5 % + 0.5). Penanda kini dinilai sebagai terjemahan yang tidak hadir. Mod keluaran hanya sejak 2026-11-13: ciri PR melihat `SKIP reason=pr-mode`, dan pada keluaran PR (`BASE_REF=origin/main`) gerbang menilai setiap kunci yang ditambahkan kitaran. Betulkan merah dalam penyegaran keluaran atau gelombang terjemahan dengan `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, atau semua tempat selari dengan `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, enggan bermula tanpa `OMNIROUTE_TRANSLATION_*` env). Kunci yang mesti kekal dalam bahasa Inggeris (nama product/engine/flag yang disematkan) berada dalam `scripts/i18n/untranslatable-keys.json`, tidak pernah di belakang penanda. `vi` mengharamkan penanda secara langsung (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — parking-test gate

Fail dalam senarai `exclude` `vitest.config.ts` ialah ujian yang tidak berjalan dan ia kelihatan seperti liputan kepada sesiapa sahaja yang membaca pokok itu. Enam puluh dua fail terkumpul di belakang komen `// #8618 — pre-existing failure; remove this exclusion when fixed`. Isu #8618 telah ditutup pada 2026-08-11 manakala senarai yang dijejakinya meningkat daripada 45 entri kepada 62, setiap satu entri baharu mewarisi ulasan yang menunjukkan isu mati. Apabila senarai akhirnya diukur fail demi fail (#13204),** 51 daripada 62 melepasi pokok semasa tanpa perubahan sumber** .

Gerbang memerlukan setiap pengecualian yang diselesaikan kepada fail sebenar untuk (a) menamakan isu penjejakan dan (b) muncul dalam `config/quality/vitest-exclusions.json` dengan status yang diukur, jadi menambah satu adalah perbezaan yang boleh disemak dalam fail khusus dan bukannya satu baris lagi dalam tatasusunan 60 entri. Ia sengaja tidak menjalankan semula ujian — yang dikecualikan yang berharga ~ 10 minit dan tergolong dalam kerja berkala; rekod inventori apabila setiap satunya diukur.
