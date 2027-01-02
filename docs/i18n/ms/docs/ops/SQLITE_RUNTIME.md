# SQLite Runtime Resolution (Bahasa Melayu)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/SQLITE_RUNTIME.md) · 🇪🇹 [am](../../../am/docs/ops/SQLITE_RUNTIME.md) · 🇸🇦 [ar](../../../ar/docs/ops/SQLITE_RUNTIME.md) · 🇦🇿 [az](../../../az/docs/ops/SQLITE_RUNTIME.md) · 🇧🇬 [bg](../../../bg/docs/ops/SQLITE_RUNTIME.md) · 🇧🇩 [bn](../../../bn/docs/ops/SQLITE_RUNTIME.md) · 🇧🇦 [bs](../../../bs/docs/ops/SQLITE_RUNTIME.md) · 🇨🇿 [cs](../../../cs/docs/ops/SQLITE_RUNTIME.md) · 🇩🇰 [da](../../../da/docs/ops/SQLITE_RUNTIME.md) · 🇩🇪 [de](../../../de/docs/ops/SQLITE_RUNTIME.md) · 🇬🇷 [el](../../../el/docs/ops/SQLITE_RUNTIME.md) · 🇪🇸 [es](../../../es/docs/ops/SQLITE_RUNTIME.md) · 🇪🇪 [et](../../../et/docs/ops/SQLITE_RUNTIME.md) · 🇮🇷 [fa](../../../fa/docs/ops/SQLITE_RUNTIME.md) · 🇫🇮 [fi](../../../fi/docs/ops/SQLITE_RUNTIME.md) · 🇫🇷 [fr](../../../fr/docs/ops/SQLITE_RUNTIME.md) · 🇮🇪 [ga](../../../ga/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [gu](../../../gu/docs/ops/SQLITE_RUNTIME.md) · 🇳🇬 [ha](../../../ha/docs/ops/SQLITE_RUNTIME.md) · 🇮🇱 [he](../../../he/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [hi](../../../hi/docs/ops/SQLITE_RUNTIME.md) · 🇭🇷 [hr](../../../hr/docs/ops/SQLITE_RUNTIME.md) · 🇭🇺 [hu](../../../hu/docs/ops/SQLITE_RUNTIME.md) · 🇦🇲 [hy](../../../hy/docs/ops/SQLITE_RUNTIME.md) · 🇮🇩 [id](../../../id/docs/ops/SQLITE_RUNTIME.md) · 🇳🇬 [ig](../../../ig/docs/ops/SQLITE_RUNTIME.md) · 🇮🇹 [it](../../../it/docs/ops/SQLITE_RUNTIME.md) · 🇯🇵 [ja](../../../ja/docs/ops/SQLITE_RUNTIME.md) · 🇬🇪 [ka](../../../ka/docs/ops/SQLITE_RUNTIME.md) · 🇰🇭 [km](../../../km/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [kn](../../../kn/docs/ops/SQLITE_RUNTIME.md) · 🇰🇷 [ko](../../../ko/docs/ops/SQLITE_RUNTIME.md) · 🇱🇹 [lt](../../../lt/docs/ops/SQLITE_RUNTIME.md) · 🇱🇻 [lv](../../../lv/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [ml](../../../ml/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [mr](../../../mr/docs/ops/SQLITE_RUNTIME.md) · 🇲🇹 [mt](../../../mt/docs/ops/SQLITE_RUNTIME.md) · 🇲🇲 [my](../../../my/docs/ops/SQLITE_RUNTIME.md) · 🇳🇵 [ne](../../../ne/docs/ops/SQLITE_RUNTIME.md) · 🇳🇱 [nl](../../../nl/docs/ops/SQLITE_RUNTIME.md) · 🇳🇴 [no](../../../no/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [or](../../../or/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [pa](../../../pa/docs/ops/SQLITE_RUNTIME.md) · 🇵🇭 [phi](../../../phi/docs/ops/SQLITE_RUNTIME.md) · 🇵🇱 [pl](../../../pl/docs/ops/SQLITE_RUNTIME.md) · 🇵🇹 [pt](../../../pt/docs/ops/SQLITE_RUNTIME.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/SQLITE_RUNTIME.md) · 🇷🇴 [ro](../../../ro/docs/ops/SQLITE_RUNTIME.md) · 🇷🇺 [ru](../../../ru/docs/ops/SQLITE_RUNTIME.md) · 🇱🇰 [si](../../../si/docs/ops/SQLITE_RUNTIME.md) · 🇸🇰 [sk](../../../sk/docs/ops/SQLITE_RUNTIME.md) · 🇸🇮 [sl](../../../sl/docs/ops/SQLITE_RUNTIME.md) · 🇷🇸 [sr](../../../sr/docs/ops/SQLITE_RUNTIME.md) · 🇸🇪 [sv](../../../sv/docs/ops/SQLITE_RUNTIME.md) · 🇰🇪 [sw](../../../sw/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [ta](../../../ta/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [te](../../../te/docs/ops/SQLITE_RUNTIME.md) · 🇹🇭 [th](../../../th/docs/ops/SQLITE_RUNTIME.md) · 🇹🇷 [tr](../../../tr/docs/ops/SQLITE_RUNTIME.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/SQLITE_RUNTIME.md) · 🇵🇰 [ur](../../../ur/docs/ops/SQLITE_RUNTIME.md) · 🇺🇿 [uz](../../../uz/docs/ops/SQLITE_RUNTIME.md) · 🇻🇳 [vi](../../../vi/docs/ops/SQLITE_RUNTIME.md) · 🇳🇬 [yo](../../../yo/docs/ops/SQLITE_RUNTIME.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/SQLITE_RUNTIME.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/SQLITE_RUNTIME.md)

---

OmniRoute menentukan pemacu SQLite semasa permulaan melalui rantaian sandaran 5 langkah:

1. **`better-sqlite3` terbina dalam** (melalui `dependencies` dalam `package.json`)
   — paling pantas, binari natif, dipasang oleh `npm install` apabila alat binaan tersedia.

2. **`better-sqlite3` yang dipasang semasa jalanan** (dalam `~/.omniroute/runtime/`)
   — dipasang secara malas pada kali pertama dijalankan **ATAU** oleh `scripts/build/postinstall.mjs → scripts/postinstall.mjs`.
   Mengesahkan bait magik `.node` natif (ELF / Mach-O / PE) sebelum pemuatan
   untuk melindungi daripada binari yang rosak atau untuk platform yang salah.

3. **`node:sqlite`** (pustaka standard Node ≥22.5) — tidak memerlukan binaan natif; digunakan apabila
   kedua-dua laluan better-sqlite3 gagal. Set ciri terhad.

4. **`sql.js`** (WASM) — sandaran terakhir. Berfungsi di semua tempat tetapi lebih perlahan
   dan menulis data secara berkala dan bukannya secara segerak.

## Mengapa begitu rumit?

- **EBUSY Windows**: `npm install -g omniroute@latest` boleh gagal jika
  `better_sqlite3.node` daripada versi sebelumnya dikunci oleh proses yang sedang berjalan. Pemasangan
  semasa jalanan dalam `~/.omniroute/runtime/` memintas cache npm global.
- **Tiada alat binaan**: Sesetengah persekitaran (Windows korporat tanpa VS Build
  Tools, imej Docker minimum) tidak boleh mengkompil `better-sqlite3`. Pemasang semasa
  jalanan mendapatkan binari prabina daripada registri npm; pemacu sandaran
  memastikan OmniRoute masih boleh dimulakan walaupun proses tersebut gagal.
- **Sistem terpencil daripada rangkaian**: Jika registri npm tidak dapat dicapai, `node:sqlite`
  atau `sql.js` menjamin kefungsian asas.

## Pengesahan bait magik

Sebelum memuatkan fail `.node` yang dipasang semasa jalanan, OmniRoute membaca 8
bait pertama dan memadankannya dengan bait magik platform yang diketahui:

| Platform              | Bait (heks)   | Label       |
| --------------------- | ------------- | ----------- |
| Linux                 | `7F 45 4C 46` | `elf`       |
| macOS 64-bit BE       | `FE ED FA CF` | `macho`     |
| macOS 64-bit LE       | `CF FA ED FE` | `macho-le`  |
| macOS fat (universal) | `CA FE BA BE` | `macho-fat` |
| Windows               | `4D 5A` (MZ)  | `pe`        |

Bait magik yang tidak sepadan → fail diabaikan, proses sandaran diteruskan ke langkah seterusnya.

## Memeriksa pemacu aktif

```typescript
import { getDriverInfo } from "@/lib/db/core";

const info = getDriverInfo();
// { source: "bundled" | "runtime" | "runtime-installed-now" | "node-sqlite" | "sql-js",
//   kind: "better-sqlite3" | "node-sqlite" | "sql-js" }
```

## Kawalan manual

```bash
# Langkau pemanasan pascapemasangan (untuk pemasangan CI yang pantas)
OMNIROUTE_SKIP_POSTINSTALL=1 npm install -g omniroute

# Pasang semula better-sqlite3 semasa jalanan secara paksa
rm -rf ~/.omniroute/runtime
omniroute  # akan dipasang semula pada permulaan seterusnya

# Semak pemacu yang sedang aktif
omniroute config db-info  # (jika perintah CLI wujud)
```

## Mendiagnosis kesesakan segerak

Dengan `better-sqlite3`, tetapkan `OMNIROUTE_SQLITE_SLOW_MS=200` sebelum permulaan untuk
mendayakan pemasaan penyesuai segerak. Secara lalai, ia dilumpuhkan. Operasi lengkap yang mengambil
masa sekurang-kurangnya sebanyak itu dalam milisaat akan mengeluarkan amaran `[SQLITE-SLOW]`, paling
banyak sekali setiap sepuluh saat bagi setiap penyesuai. Amaran tersebut hanya mengandungi pemacu, kelas operasi
(`prepare`, `get`, `all`, `run`, `exec`, `pragma`, transaksi atau penyelenggaraan), dan
tempoh berlalu dalam milisaat: tiada SQL, pengikatan, baris, laluan atau teks pengecualian.

Ini ialah bantuan diagnostik, bukannya tamat masa atau pengoptimuman pertanyaan. Ia tidak boleh melaporkan
operasi yang tidak pernah kembali, membezakan kerja CPU daripada penantian cakera, mengenal pasti
SQL yang tepat atau memerhatikan operasi yang dilakukan melalui pemegang pemacu mentah.
Tempoh sandaran tak segerak sengaja dikecualikan; pemacu SQLite lain tidak
diinstrumentasikan oleh pilihan ini. Melumpuhkan pemboleh ubah tersebut memulihkan penyesuai asal
tanpa pembalut pemasaan. Tiada perubahan pada skema pangkalan data atau konfigurasi yang disimpan.

Amaran sela `/healthz` melaporkan puncak gelung peristiwa sejak sampel sebelumnya,
bukannya purata sepanjang hayat. Hubungkaitkan cap masanya dengan amaran operasi perlahan
dan metrik hos/storan sebelum mengaitkan kesesakan dengan kegagalan SQLite atau cakera.

## Rujukan

Pelaksanaan:

- `bin/cli/runtime/magicBytes.mjs` — pembantu pengesahan bait magik binari
- `bin/cli/runtime/sqliteRuntime.mjs` — penentu semasa jalanan 5 langkah + pemasang malas
- `bin/cli/runtime/index.mjs` — pengatur permulaan (`warmUpRuntimes()`)
- `scripts/postinstall.mjs` — cangkuk pascapemasangan npm (pemanasan tidak membawa maut)
- `src/lib/db/core.ts` — eksport `ensureDbInitialized()` / `getDriverInfo()`

## Topologi penulis tunggal (HA tidak disokong)

Rantai sandaran pemandu di atas masih berjalan masuk** satu proses** . SQLite OmniRoute lalai ialah a** penulis tunggal** :

- Jangan lampirkan dua replika OmniRoute pada fail `storage.sqlite` yang sama.
- Pada pemasangan baharu dan selepas naik taraf, proses pertama yang membuka pangkalan data mencipta atau memindahkannya. Sebarang proses OmniRoute lain pada mesin yang sama yang membukanya sementara itu, contohnya editor yang menjalankan `omniroute --mcp`, mencatat bahawa ia sedang menunggu dan diteruskan apabila yang pertama tamat. Jika proses pertama mati, proses seterusnya mengambil alih sekaligus. Jika ia masih hidup tetapi tidak selesai dalam masa 10 minit, proses menunggu berhenti dengan ralat. Penantian menggunakan fail kosong di sebelah pangkalan data, `storage.sqlite.migration-lock`. Biarkan fail itu di tempatnya.
- Mulakan semula kontena, Buat semula penggunaan, OOM kill atau HEALTHCHECK restart jatuh setiap sesi SSE dalam penerbangan. Tiada aliran sesi pada laluan saham.
- Keaktifan orkestra yang menganggap `/healthz` perlahan sebagai mati akan membunuh satu-satunya replika. Lebih suka TCP liveness + HTTP `/healthz` kesediaan. Lihat [ketersediaan Docker Panduan —](../guides/DOCKER_GUIDE.md#availability-default-sqlite-is-single-replica) dan [pengesyoran siasatan Kubernetes](./MONITORING_GUIDE.md#kubernetes-probe-recommendations).
