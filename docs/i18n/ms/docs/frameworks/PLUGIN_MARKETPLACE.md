# Plugin Marketplace (Bahasa Melayu)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇹 [am](../../../am/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇦🇿 [az](../../../az/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇩🇰 [da](../../../da/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇩🇪 [de](../../../de/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇬🇷 [el](../../../el/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇸 [es](../../../es/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇪 [et](../../../et/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇱 [he](../../../he/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇩 [id](../../../id/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇹 [it](../../../it/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇭 [km](../../../km/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇲 [my](../../../my/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇴 [no](../../../no/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [or](../../../or/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇰 [si](../../../si/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [te](../../../te/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇭 [th](../../../th/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/PLUGIN_MARKETPLACE.md)

---

> **Sumber kebenaran:** `src/lib/plugins/` (`marketplace.ts`, `marketplaceIntegrity.ts`, `marketplaceArchive.ts`, `manager.ts`, `manifest.ts`, `scanner.ts`, `loader.ts`), `src/app/api/plugins/` dan `src/app/(dashboard)/dashboard/plugins/`

OmniRoute menghantar sistem pemalam gaya WordPress. Pemalam ialah direktori serba lengkap — setiap satu dengan manifes `plugin.json` dan fail masukan — yang menghubungkan ke saluran paip permintaan (`onRequest` / `onResponse` / `onError`) dan ke dalam peristiwa kitaran hayat (`onInstall` / `onActivate` / `onDeactivate` / `onUninstall`).

The** Pasaran Plugin** ialah lapisan penemuan di atas sistem itu. Ia mendedahkan katalog yang boleh disemak imbas pemalam yang boleh dipasang. Secara lalai katalog ialah pendaftaran benih terbina dalam yang kecil; pengendali boleh menghalakannya pada URL pendaftaran jauh tersuai, dalam hal ini pengambilan itu dikeraskan oleh pengawal SSRF yang menyelesaikan DNS (lihat [Keselamatan](#security) ).

Setiap laluan pemalam adalah** gelung balik sahaja** (Tier 1 — `LOCAL_ONLY`): pemalam memuatkan dan melaksanakan kod dalam proses anak, jadi laluan tidak boleh dicapai dari asal bukan gelung tanpa mengira pengesahan. Lihat [`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md).

## Bagaimana Ia Sesuai dengan Together

```
Dashboard (/dashboard/plugins)
  ├─ "Installed" tab  → GET /api/plugins            (listPlugins)
  │                     POST /api/plugins/scan      (pluginManager.scan)
  │                     POST /api/plugins/{name}/activate|deactivate
  │                     DELETE /api/plugins/{name}   (uninstall)
  └─ "Marketplace" tab → GET /api/plugins/marketplace
                          → listMarketplacePlugins()
                            ├─ no custom URL → built-in SEED_REGISTRY
                            └─ custom URL → isSafeMarketplaceUrl() SSRF guard
                                          → safeOutboundFetch(guard:"public-only")
```

- **Lapisan pendaftaran** — `src/lib/plugins/marketplace.ts`: menyenaraikan / mencari katalog, kembali ke pendaftaran benih apabila berlaku sebarang kegagalan.
- **Lapisan kitaran hayat** — `src/lib/plugins/manager.ts` (`pluginManager` singleton): pasang, naik taraf, aktifkan, nyahaktifkan, nyahpasang, imbas, beban permulaan.
- **Lapisan nyata** — `src/lib/plugins/manifest.ts`: Zod skema + lalai untuk `plugin.json`.
- **Pengimbas** — `src/lib/plugins/scanner.ts`: menemui pemalam pada cakera di bawah direktori pemalam.
- **Pemuat** — `src/lib/plugins/loader.ts`: menghasilkan setiap pemalam dalam proses anak Node.js yang berasingan dan broker membuat panggilan melalui IPC. Kanak-kanak itu bukan kotak pasir (lihat "Pengasingan pelaksanaan plugin" di bawah).

## Katalog Pasaran

`listMarketplacePlugins()` (`src/lib/plugins/marketplace.ts`) mengembalikan senarai
objek `MarketplaceEntry`:

| Medan         | Jenis    | Catatan                                  |
| ------------- | -------- | ---------------------------------------- |
| `name`        | string   | Nama pemalam dalam kebab-case            |
| `version`     | string   | semver                                   |
| `description` | string   | Ringkasan pendek                         |
| `author`      | string   | Pengarang / organisasi                   |
| `license`     | string   | ID lesen gaya SPDX                       |
| `downloadUrl` | string   | URL muat turun sumber (mungkin kosong)   |
| `repository`  | string?  | URL repositori pilihan                   |
| `tags`        | string[] | Teg carian/penapis                       |
| `downloads`   | number   | Bilangan muat turun                      |
| `rating`      | number   | 0–5                                      |
| `verified`    | boolean  | Sama ada entri ditandai sebagai disahkan |
| `lastUpdated` | string   | Rentetan tarikh seakan ISO               |

Apabila tiada URL daftar tersuai dikonfigurasikan, katalog tersebut ialah
`SEED_REGISTRY` terbina dalam (kini `request-logger`, `rate-limiter`, `cost-tracker`, dan
`theme-manager`). Daftar benih sentiasa tersedia — jika daftar jauh yang dikonfigurasikan
tidak dapat dicapai, mengembalikan status bukan `200`, atau mengembalikan isi yang tidak
dikenali, `listMarketplacePlugins()` merekodkan amaran dan kembali menggunakan senarai benih.

> Nota: **katalog** pasaran (layar/cari) disambungkan dari hujung ke hujung, tetapi
> **pemasangan** satu klik daripada katalog masih belum dilaksanakan — butang
> "Pasang" pada entri pasaran dalam papan pemuka pada masa ini memaparkan notis
> "akan datang". Pemasangan pada masa ini dilakukan melalui aliran pemasangan laluan setempat
> (`POST /api/plugins`) dan penemuan pada cakera (`POST /api/plugins/scan`).

## REST API

Semua titik akhir memerlukan pengesahan pengurusan (`requireManagementAuth`)** dan** ialah — `/api/plugins` gelung balik sahaja dan `/api/plugins/` disenaraikan dalam `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`).

| Titik akhir                        | Kaedah | Penerangan                                                    |
| ---------------------------------- | ------ | ------------------------------------------------------------- |
| `/api/plugins`                     | GET    | Senaraikan pemalam yang dipasang (penapis `?status=` pilihan) |
| `/api/plugins`                     | POST   | Pasang pemalam daripada direktori sumber pemalam              |
| `/api/plugins/scan`                | POST   | Imbas direktori pemalam dan daftar pemalam baharu             |
| `/api/plugins/marketplace`         | GET    | Senaraikan entri katalog pasaran                              |
| `/api/plugins/marketplace/install` | POST   | Pasang pemalam pasaran mengikut nama ( versi + )              |
| `/api/plugins/[name]`              | GET    | Dapatkan butiran pemalam yang dipasang                        |
| `/api/plugins/[name]`              | DELETE | Nyahpasang pemalam                                            |
| `/api/plugins/[name]/activate`     | POST   | Aktifkan (muat cangkuk daftar + )                             |
| `/api/plugins/[name]/deactivate`   | POST   | Nyahaktifkan (api `onDeactivate`, nyahdaftar cangkuk)         |
| `/api/plugins/[name]/config`       | GET    | Dapatkan skema konfigurasi + konfigurasi pemalam              |
| `/api/plugins/[name]/config`       | PUT    | Kemas kini konfigurasi pemalam (disahkan terhadap skema)      |

Penapis `GET /api/plugins` `status` menerima salah satu daripada `installed` / `active` / `inactive` / `error`. Nilai tidak sah mengembalikan `400`.

### Senaraikan pemalam yang dipasang

```bash
curl http://localhost:20128/api/plugins \
  -H "Cookie: auth_token=..."
```

### Pasang dari laluan tempatan

```bash
curl -X POST http://localhost:20128/api/plugins \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "path": "/absolute/path/to/my-plugin" }'
```

`path` mestilah an** mutlak** laluan ke direktori** di dalam direktori sumber pemalam** : `plugin-sources` di sebelah akar pemalam, jadi `~/.omniroute/plugin-sources/` secara lalai, atau `<parent of OMNIROUTE_PLUGINS_DIR>/plugin-sources/` apabila pembolehubah itu ditetapkan (`getPluginSourcesDir()` dalam `src/lib/plugins/installSource.ts`). Salin atau klon pemalam di sana dahulu. Pemasangan ditolak dengan `400` apabila laluan mengandungi `..` atau bait nol, terletak di luar direktori itu, menyelesaikannya di luarnya melalui pautan sym, mengandungi pautan sym yang sasarannya berada di luarnya, atau apabila direktori itu tidak wujud. Direktori sumber mesti mengandungi `plugin.json` yang sah (atau menjadi induk kepada satu). Apabila berjaya, respons adalah `201` dengan baris pemalam yang dipasang.

Tidak seperti laluan pemalam yang lain, laluan ini memerlukan bukti kelayakan pengurusan (sesi papan pemuka atau kekunci API skop pengurusan) walaupun semasa log masuk dilumpuhkan (`requireLogin=false`): memasang kod bukanlah tindakan tanpa nama. Perkara yang sama berlaku untuk `POST /api/plugins/marketplace/install` (body `{ "name": "<plugin>" }`).

### Semak imbas pasaran

```bash
curl http://localhost:20128/api/plugins/marketplace \
  -H "Cookie: auth_token=..."
```

### Pemasangan yang ditandatangani (ikut serta)

Di belakang bendera ciri `PLUGIN_MARKETPLACE_INTEGRITY_ENABLED` (dimatikan secara lalai), `POST /api/plugins/marketplace/install` memasang hanya dari** indeks yang ditandatangani rasmi** . Dengan tanda dimatikan tiada apa-apa di bawah terpakai dan kontrak asal (termasuk URL pendaftaran tersuai ) tidak berubah.

```bash
curl -X POST http://localhost:20128/api/plugins/marketplace/install \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "name": "my-plugin", "version": "1.2.0" }'
```

`version` diperlukan dalam mod ini. Langkah-langkah, semuanya dalam `src/lib/plugins/`:

1. Ambil indeks dan tandatangannya yang terpisah (`marketplace.ts`, melalui `safeOutboundFetch` dengan `public-only` guard, tamat masa dan had saiz).
2. `verifyMarketplaceIndex()` (`marketplaceIntegrity.ts`) menyemak tandatangan Ed25519 di atas** bait tepat** diterima, dengan mana-mana kunci yang dipercayai pada masa ini, dan hanya kemudian menghuraikannya dengan skema Zod tertutup: HTTPS download URL, SHA-256 mandatori setiap pakej, nama unik versi + dan tetingkap `issuedAt` / `expiresAt` yang mesti mengandungi masa semasa.
3. Cari `name` + `version` tepat dalam indeks yang disahkan.
4. Muat turun pakej dan `verifyMarketplaceArchive()` membandingkan SHA-256 dengan ringkasan senarai indeks yang ditandatangani.
5. `extractMarketplaceArchive()` (`marketplaceArchive.ts`) membongkar bait yang sama ke dalam direktori pementasan peribadi. Ia menulis fail dan direktori biasa sahaja, dan menolak pautan, laluan mutlak atau `..`, garis miring ke belakang, bait NUL, laluan pendua, lebih daripada 2000 entri dan lebih daripada 50 MiB dibongkar. Arkib mesti memegang tepat satu `plugin.json`, pada akar atau satu direktori ke bawah, yang `name` dan `version` sama dengan entri yang ditandatangani.
6. Barulah `pluginManager.install()` dipanggil, dengan direktori yang diekstrak. Ini termasuk laluan naik taraf bagi pemalam yang telah dipasang.

Kegagalan dalam langkah pengesahan menimbulkan `MarketplaceIntegrityError` sebelum pengurus dicapai, jadi pemalam yang dipasang dan versi berdaftarnya kekal seperti sedia ada. Ralat yang dibangkitkan oleh `pluginManager.install()` mengikuti tingkah laku sedia ada pengurus dan boleh membiarkan pemalam itu didaftarkan. Respons untuk kegagalan pengesahan ialah mesej tetap ( kegagalan pengesahan `400`, `404` nama tidak diketahui versi +, indeks `502` atau pakej tidak dapat dicapai, `503` tidak dikonfigurasikan) dengan langkah gagal dalam `error.reason`; hos hulu, laluan dan jejak tindanan tidak pernah dikembalikan.** Kegagalan mod yang ditandatangani tidak sekali-kali mendayakan pemasangan yang tidak ditandatangani** : mod ini tidak membaca tetapan `pluginMarketplaceUrl` sama sekali.

#### Perkara yang disediakan oleh pemilik sebelum menghidupkan bendera

Sauh amanah ialah `OFFICIAL_MARKETPLACE_TRUST` dalam `src/lib/plugins/marketplaceIntegrity.ts`. Ia dihantar** kosong** :

- `keys`: kunci awam Ed25519 rasmi, base64 SPKI-DER atau PEM. Untuk putaran, tambahkan kekunci baharu dan berikan yang lama `notAfter` untuk tetingkap bertindih; kunci bersara dan cacat dilangkau. Hanya kunci awam yang terdapat dalam repositori.
- `indexUrl` dan `signatureUrl`: HTTPS URLs indeks JSON dan tandatangannya yang terpisah (base64 Ed25519 berbanding bait indeks yang tepat).

Walaupun mana-mana daripada ini kosong, mendayakan bendera menjadikan setiap pemasangan gagal dengan `503` ("tidak dikonfigurasikan"): bendera tidak boleh digunakan untuk memintas apa-apa.

#### Pendaftaran tersuai (langkah akan datang)

Pengesahan yang ditandatangani meliputi indeks rasmi sahaja. Pendaftaran tersuai yang ditandatangani dengan kunci pilihan pengendali ialah langkah yang berasingan, kemudian: ia akan menambah `MarketplaceTrustSource` kedua (indeks URL, tandatangan URL, kekunci) yang dipilih oleh medan eksplisit permintaan pemasangan. Titik sambungan didokumenkan dalam `marketplaceIntegrity.ts`; ia tidak dilaksanakan, dan tetapan `pluginMarketplaceUrl` tidak pernah dianggap sebagai sumber amanah.

### Kemas kini konfigurasi pemalam

```bash
curl -X PUT http://localhost:20128/api/plugins/my-plugin/config \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "config": { "level": "debug", "maxItems": 100 } }'
```

`PUT .../config` mengesahkan kandungan terhadap `configSchema` pemalam (diisytiharkan dalam manifes) dengan `validatePluginConfig()` daripada `src/lib/plugins/manifest.ts`: setiap kunci mesti diisytiharkan dalam skema, nilai mesti sepadan dengan jenis yang diisytiharkan, medan `number` menghormati `min`/`max`, dan medan `select` mesti sepadan dengan `enum` yang diisytiharkan. Sebarang pelanggaran mengembalikan `400` dan tiada apa yang disimpan. Pemalam yang mengisytiharkan tiada `configSchema` tidak mempunyai kunci boleh dikonfigurasikan, jadi permintaan itu ditolak dengan `400` ("Pemalam tidak mengisytiharkan sebarang kunci boleh dikonfigurasikan").

## Konfigurasi

### Direktori pemalam

Pemalam terletak di bawah direktori data OmniRoute:

```
~/.omniroute/plugins/<plugin-name>/
  ├─ plugin.json
  └─ index.js          # (atau apa-apa yang dirujuk oleh manifest.main)
```

`getDefaultPluginDir()` (`src/lib/plugins/scanner.ts`) menentukan direktori
tersebut dalam tiga langkah:

1. **`OMNIROUTE_PLUGINS_DIR`**, apabila ditetapkan — digunakan secara langsung, tanpa
   mengira nilai `HOME`. Ini ialah tetapan eksplisit untuk Docker/K8s, apabila pepohon
   pemalam dilekapkan secara ikatan pada laluan yang biasanya tidak berkaitan dengan
   direktori rumah bekas (#11827).
2. `<home>/.omniroute/plugins`, dengan `<home>` diperoleh daripada pemboleh ubah
   persekitaran `HOME` / `USERPROFILE`.
3. `/tmp/.omniroute/plugins`, apabila proses tidak mengeksport sebarang direktori
   rumah.

Direktori yang ditentukan dilog sekali semasa permulaan sebagai
`scanner.dir_resolved`, dengan menamakan input yang dipilih
(`OMNIROUTE_PLUGINS_DIR`, `home`, atau `no-home-fallback`) — supaya imej yang
secara senyap berakhir pada langkah 3 menyatakannya, dan bukannya sekadar
melaporkan senarai pemalam kosong. `POST /api/plugins/scan` menemui mana-mana
subdirektori di situ yang mengandungi `plugin.json` yang sah dan mendaftarkannya;
direktori yang sama ialah akar tempat `pluginManager.install()` menyalin pemalam,
maka penggantian mengalihkan penemuan dan pemasangan bersama-sama.

> **`OMNIROUTE_PLUGINS_DIR` bukan `OMNIROUTE_PLUGIN_PATH`.** Yang kedua hanya dibaca
> oleh pemuat pemalam perintah CLI (`bin/cli/plugins.mjs`) untuk mencari pakej npm
> `omniroute-cmd-*` yang menambahkan subperintah `omniroute` — ia tidak memberi kesan
> pada pengimbas masa jalan yang diterangkan di sini. Lihat
> [PLUGINS.md](./PLUGINS.md) untuk bahagian tersebut.

### URL pendaftaran pasaran tersuai

Sumber katalog pasaran dibaca daripada tetapan `pluginMarketplaceUrl`
(`src/lib/plugins/marketplace.ts` membaca `settings.pluginMarketplaceUrl`).
Apabila ditetapkan kepada URL `http(s)`, `listMarketplacePlugins()` mengambil
URL tersebut dan menerima sama ada tatasusunan JSON peringkat teratas yang
mengandungi entri atau objek dengan tatasusunan `plugins`; entri tanpa `name`
jenis rentetan ditapis keluar. Apabila tidak ditetapkan (atau apabila
pengambilan gagal melepasi perlindungan SSRF / mengembalikan respons yang tidak
sah), pendaftaran benih terbina dalam digunakan.

Tab "Marketplace" pada papan pemuka menyediakan medan untuk URL ini (dibaca
semula daripada `GET /api/settings`).

> Nota pelaksanaan: tindakan "Save" pada papan pemuka menghantar
> `pluginMarketplaceUrl` kepada `PATCH /api/settings`. Pada masa penulisan, kunci
> ini tidak diisytiharkan dalam `updateSettingsSchema`
> (`src/shared/validation/settingsSchemas.ts`), jadi sahkan pengekalan dalam
> keluaran anda sebelum bergantung padanya — laluan **baca** (`getSettings()` →
> `listMarketplacePlugins()`) menggunakan kunci tersebut setelah ia wujud dalam
> stor tetapan.

## Keselamatan

### Laluan tier — loopback sahaja

Pemalam melaksanakan kod dalam proses anak bertelur, jadi keseluruhan permukaan `/api/plugins` dikelaskan `LOCAL_ONLY` (Tier 1). Penguatkuasaan gelung balik berjalan tanpa syarat** sebelum ini** sebarang semakan pengesahan, jadi token pengurusan bocor yang sampai ke kotak melalui terowong masih tidak dapat memasang, mengaktifkan atau menyahpasang pemalam. Lihat [`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md) dan Peraturan Keras #15 / #17.

### Penjaga SSRF pendaftaran pasaran

URL pendaftaran tersuai ialah konfigurasi yang boleh dipengaruhi oleh penyerang, jadi sebelum mengambilnya `listMarketplacePlugins()` menjalankannya melalui dua lapisan:

1. **`isSafeMarketplaceUrl(url)`** (`src/lib/plugins/marketplace.ts`):
   - Menolak apa sahaja yang bukan `http:` / `https:`.
   - Menolak hos private/loopback/link-local/ULA literal (IPv4** dan** IPv6, termasuk IPv4-mapped) melalui `isPrivateHost` kanonik (`src/shared/network/outboundUrlGuard.ts`).
   - Menyelesaikan** kedua-duanya** `A` dan `AAAA` merekod dan menolak jika** mana-mana** alamat yang diselesaikan ialah — peribadi menutup pintasan IP peribadi → nama hos awam.
   - **Gagal ditutup** : kegagalan resolusi DNS menolak URL.
2. **`safeOutboundFetch(url, { guard: "public-only", timeoutMs: 5000 })`** (`src/shared/network/safeOutboundFetch.ts`): menggunakan semula pengawal URL awam sahaja pada masa pengambilan dan** menyekat ubah hala** (tiada → awam pangsi `30x` peribadi).

URL yang gagal dalam mana-mana lapisan tidak membatalkan permintaan — pasaran secara senyap kembali ke pendaftaran benih terbina dalam dan mencatatkan amaran.

> Pengawal ini dikeraskan dalam PR #3774 khusus untuk menyelesaikan A + AAAA dan menggunakan `isPrivateHost` kanonik dan bukannya cek IPv4-only.

### Pengasingan pelaksanaan pemalam

> **Pemalam tidak dikotak pasir secara lalai.** Kanak-kanak adalah proses Node.js biasa yang berjalan sebagai pengguna OmniRoute, tanpa konteks VM dan tiada bendera kebenaran Node.js, jadi kod pemalam boleh membaca dan menulis mana-mana fail yang pengguna boleh, menjalankan program dan mencapai rangkaian. `requires.permissions` hanya memutuskan pembolehubah persekitaran mana yang diterima oleh kanak-kanak; kebenaran lain tidak dikuatkuasakan. Bendera ciri `PLUGIN_PERMISSION_MODEL_ENABLED` ikut serta (dimatikan secara lalai) menjalankan setiap pemalam di bawah model kebenaran Node.js yang dibina daripada kebenaran tersebut, kecuali `network`, yang tidak boleh disekat oleh Node.js (lihat [`PLUGIN_SDK.md`](./PLUGIN_SDK.md#permission-system) ). Pasang hanya pemalam yang anda percayai. Sempadan proses di bawah mengandungi ranap dan hang; ia bukan sempadan keselamatan.

- **Pengasingan proses** — `loadPlugin()` (`src/lib/plugins/loader.ts`) menghasilkan setiap pemalam dalam proses anak Node.js yang berasingan dan berkomunikasi melalui IPC. Panggilan cangkuk mempunyai tamat masa dengan peningkatan `SIGTERM` → `SIGKILL`.
- **Senarai dibenarkan env** — kanak-kanak hanya menerima satu set pembolehubah persekitaran yang dibenarkan; set yang lebih luas hanya diberikan apabila manifes meminta kebenaran `env`.
- **Pasang pembendungan sumber** — `POST /api/plugins` hanya membaca daripada direktori sumber pemalam (lihat "Pasang daripada laluan setempat"): laluan itu dikanonikalkan dengan `realpath`, mesti kekal di dalam direktori itu dengan ketat dan pokok sumber yang membawa pautan sym yang terlepas daripadanya ditolak sebelum apa-apa disalin.
- **Pembendungan laluan** — install/upgrade/uninstall menegaskan bahawa direktori pemalam dan `manifest.main` menyelesaikannya** dalam** akar pemalam terurus sebelum sebarang salinan atau pemadaman rekursif (menjaga daripada laluan DB yang diganggu dan traversal `../` dalam `manifest.main`). Pengaktifan menyelesaikan pautan sym melalui `realpath` dan enggan memuatkan titik masuk yang terlepas daripada direktori pemalam.
- **Pin integriti pilihan** — manifes boleh mengisytiharkan medan `integrity` (`sha256-<base64>`, SRI format). Apabila ada, pemuat mengesahkan cincangan fail masukan pada masa muat dan enggan mengaktifkan apabila tidak sepadan. Ia adalah pengesanan gangguan ikut serta,** bukan** sempadan keselamatan: ia tidak mengehadkan perkara yang boleh dilakukan oleh pemalam yang dimuatkan.
- **Tiada bukti kelayakan pelanggan dalam cangkuk** — konteks yang dihantar kepada `onRequest`, `onResponse` dan `onError` mempunyai pengepala `authorization`, `x-api-key`, `proxy-authorization` dan `cookie` dialih keluar dan rekod kunci API tidak membawa nilai kunci (`redactPluginContext()` dalam `src/lib/plugins/hooks.ts`).

## Manifes (`plugin.json`)

Disahkan oleh `PluginManifestSchema` (`src/lib/plugins/manifest.ts`):

| Padang             | taip         | Nota                                                          |
| ------------------ | ------------ | ------------------------------------------------------------- |
| `name`             | rentetan     | Diperlukan; sarung kebab (`^[a-z0-9-]+$`), 1–100 aksara       |
| `version`          | rentetan     | Diperlukan; semver (`MAJOR.MINOR.PATCH`)                      |
| `description`      | rentetan?    | ≤ 500 aksara                                                  |
| `author`           | rentetan?    | ≤ 200 aksara                                                  |
| `license`          | rentetan?    | Lalai kepada `MIT`                                            |
| `main`             | rentetan?    | Fail kemasukan; lalai kepada `index.js`                       |
| `source`           | enum?        | `local` \| `marketplace` (lalai kepada `local`)               |
| `tags`             | rentetan []? | Tag carian                                                    |
| `requires`         | objek?       | `{ omniroute?, permissions[] }`                               |
| `hooks`            | objek?       | Booleans mengisytiharkan yang mengaitkan pemalam melaksanakan |
| `skills`           | objek[]?     | Takrif kemahiran pilihan                                      |
| `enabledByDefault` | boolean?     | Aktifkan automatik semasa pemasangan                          |
| `configSchema`     | objek?       | Peta medan konfigurasi (`string`/`number`/`boolean`/`select`) |
| `integrity`        | rentetan?    | Pin fail masukan `sha256-<base64>` pilihan                    |

Kebenaran diambil daripada enum `network` / `file-read` / `file-write` / `env` / `exec`. Hanya `env` mempunyai kesan masa jalan (senarai pembolehubah persekitaran yang lebih besar sedikit untuk kanak-kanak); yang lain adalah pengisytiharan dan tidak dikuatkuasakan.

## Aliran Kitar Hayat

```
pasang (POST /api/plugins, laluan)
  → imbas/sahkan manifes → salin ke pementasan → pastikan main berada dalam direktori
  → penamaan semula atomik ke ~/.omniroute/plugins/<name> → masukkan baris DB
  → jalankan onInstall → jika enabledByDefault: aktifkan

aktifkan (POST /api/plugins/{name}/activate)
  → semakan pembendungan realpath → loadPlugin() (hasilkan proses anak)
  → daftarkan cangkuk yang diisytiharkan → status = "active" → jalankan onActivate

nyahaktifkan (POST /api/plugins/{name}/deactivate)
  → jalankan onDeactivate (SEBELUM menyahdaftar) → nyahdaftarkan cangkuk
  → hentikan proses anak → status = "inactive"

nyahpasang (DELETE /api/plugins/{name})
  → nyahaktifkan jika aktif → jalankan onUninstall
  → pemadaman rekursif direktori pemalam dengan semakan pembendungan → padamkan baris DB
```

Menjalankan semula `install` terhadap direktori yang versi manifesnya **benar-benar
lebih baharu** daripada versi yang dipasang akan menaik taraf secara automatik (pemasangan semula bersih; konfigurasi ditetapkan semula
kepada nilai lalai). Versi yang sama atau lebih lama akan ditolak.

## Pangkalan Data

Jadual `plugins` (migrasi `076_create_plugins.sql`):

| Lajur           | Jenis   | Catatan                                                           |
| --------------- | ------- | ----------------------------------------------------------------- |
| `id`            | TEXT PK | UUID                                                              |
| `name`          | TEXT    | Unik                                                              |
| `version`       | TEXT    | semver; lalai `1.0.0`                                             |
| `description`   | TEXT    | Pilihan                                                           |
| `author`        | TEXT    | Pilihan                                                           |
| `license`       | TEXT    | Lalai `MIT`                                                       |
| `main`          | TEXT    | Fail masukan; lalai `index.js`                                    |
| `source`        | TEXT    | Lalai `local`                                                     |
| `tags`          | TEXT    | Tatasusunan JSON; lalai `[]`                                      |
| `status`        | TEXT    | `installed` \| `active` \| `inactive` \| `error`                  |
| `enabled`       | INT     | 0/1; lalai 0                                                      |
| `manifest`      | TEXT    | JSON manifes penuh                                                |
| `config`        | TEXT    | JSON; lalai `{}`                                                  |
| `config_schema` | TEXT    | JSON; lalai `{}`                                                  |
| `hooks`         | TEXT    | Tatasusunan JSON bagi nama cangkuk yang diisytiharkan; lalai `[]` |
| `permissions`   | TEXT    | Tatasusunan JSON; lalai `[]`                                      |
| `plugin_dir`    | TEXT    | Direktori pemasangan mutlak                                       |
| `error_message` | TEXT    | Ditetapkan apabila `status = "error"`                             |
| `installed_at`  | TEXT    | `datetime('now')`                                                 |
| `updated_at`    | TEXT    | `datetime('now')`                                                 |
| `activated_at`  | TEXT    | Ditetapkan semasa pengaktifan                                     |

Metrik/analitik pemalam dijejaki dalam jadual tambahan
(`090_plugin_metrics.sql`, `091_plugin_analytics.sql`).

## Papan pemuka

Halaman papan pemuka di `/dashboard/plugins` (`src/app/(dashboard)/dashboard/plugins/page.tsx`) menyediakan dua tab:

- **Dipasang** — menyenaraikan pemalam yang dipasang dengan cangkuk yang diisytiharkan, togol activate/deactivate, butang nyahpasang dan tindakan "Imbas untuk pemalam" (`POST /api/plugins/scan`).
- **Pasaran** — menunjukkan katalog dari `GET /api/plugins/marketplace` dengan medan untuk menetapkan URL pendaftaran tersuai.

Halaman sentiasa menunjukkan amaran bahawa pemalam berjalan dengan keistimewaan penuh proses OmniRoute.

Halaman konfigurasi per-plugin berada di `/dashboard/plugins/[name]/config` (`src/app/(dashboard)/dashboard/plugins/[name]/config/page.tsx`).

## Lihat Juga

- [`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md) —
  sebab `/api/plugins` hanya boleh diakses melalui gelung balik (Tahap 1)
- [`docs/frameworks/SKILLS.md`](./SKILLS.md) — rangka kerja kemahiran yang berkaitan
  (`src/lib/skills/`); pemalam boleh mengisytiharkan kemahiran dalam manifesnya
- [`docs/frameworks/WEBHOOKS.md`](./WEBHOOKS.md) — integrasi keluar berasaskan
  peristiwa
- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) —
  corak `buildErrorBody()` yang digunakan oleh setiap laluan pemalam untuk respons ralat
