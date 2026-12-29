# Monitoring & Costs — Navigation Structure (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/MONITORING_SECTIONS.md) · 🇪🇹 [am](../../../am/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇿 [az](../../../az/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇰 [da](../../../da/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇪 [de](../../../de/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇷 [el](../../../el/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇸 [es](../../../es/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇪 [et](../../../et/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇱 [he](../../../he/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇹 [it](../../../it/docs/architecture/MONITORING_SECTIONS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇭 [km](../../../km/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇲 [my](../../../my/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇴 [no](../../../no/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [or](../../../or/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇰 [si](../../../si/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [te](../../../te/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇭 [th](../../../th/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/MONITORING_SECTIONS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/MONITORING_SECTIONS.md)

---

> Diimplementasikan di Grup B (rencana 16). Lihat `src/shared/constants/sidebarVisibility.ts`.

---

## Navigasi Tingkat Tinggi

Bilah sisi dasbor (setelah Grup B) memiliki bagian tingkat teratas berikut secara berurutan:

```
Beranda
Penyedia
Kombinasi
Kunci API
Pengaturan
Analitik
Biaya          ← BARU (Grup B, rencana 16)
Pemantauan     ← DITATA ULANG (Grup B, rencana 16)
...
```

---

## Bagian biaya (baru, level 1)

Awalan jalur: `/dashboard/costs/`

| Barang              | URL                                  | Keterangan                                         |
| ------------------- | ------------------------------------ | -------------------------------------------------- |
| Ringkasan           | `/dashboard/costs`                   | Dasbor biaya gabungan (dipindahkan dari Analytics) |
| Harga               | `/dashboard/costs/pricing`           | Tabel harga per model                              |
| Anggaran            | `/dashboard/costs/budget`            | Peringatan + ambang batas anggaran                 |
| Pembagian Kuota     | `/dashboard/costs/quota-share`       | Berbagi Kuota mengumpulkan penggunaan +            |
| Konfigurasi Rencana | `/dashboard/costs/quota-share/plans` | Penggantian paket per penyedia                     |

**Alasan** : Penetapan Harga, Anggaran, dan Pembagian Kuota sebelumnya berada di bawah `Monitoring > Costs Parameters`. Memindahkannya ke bagian tingkat atas khusus membuatnya dapat ditemukan tanpa menavigasi melalui alat observasi.

---

## Bagian Pemantauan (ditata ulang)

Bagian Pemantauan sekarang memiliki **Aktivitas di bagian atas**, diikuti oleh **3 subgrup**:

```
Pemantauan
├── Aktivitas             ← Umpan linimasa (item tingkat teratas)
├── Grup Log
│   ├── Log (semua)
│   ├── Log Proksi
│   └── Log Konsol
├── Grup Audit
│   ├── Log Audit
│   ├── Audit MCP
│   └── Audit A2A
└── Grup Sistem
    ├── Kesehatan
    └── Runtime
```

### Perubahan dari struktur lama

| Sebelum                                                                               | Sesudah                                          |
| ------------------------------------------------------------------------------------- | ------------------------------------------------ |
| Aktivitas = tab di dalam Log yang merender Log Audit                                  | Aktivitas = umpan khusus (`/dashboard/activity`) |
| Grup Parameter Biaya di Pemantauan                                                    | Dipindahkan ke bagian Biaya                      |
| Daftar datar: Log, Aktivitas (log), Audit, Kesehatan, Runtime, Harga, Anggaran, Kuota | Terstruktur menjadi 3 grup + bagian Biaya khusus |

---

## Aktivitas vs Log Audit

Keduanya sekarang berbeda:

| Dimensi               | Aktivitas (`/dashboard/activity`)                                                        | Log Audit (`/dashboard/audit`)                      |
| --------------------- | ---------------------------------------------------------------------------------------- | --------------------------------------------------- |
| **Tujuan**            | Umpan peristiwa yang dilihat pengguna ("apa yang terjadi baru-baru ini")                 | Log kepatuhan/keamanan                              |
| **Sumber data**       | `GET /api/compliance/audit-log?level=high`                                               | `GET /api/compliance/audit-log?level=all`           |
| **Format**            | Garis waktu, dikelompokkan berdasarkan hari, kata kerja yang dapat dibaca manusia ikon + | Tabel dengan halaman padat, 50/page                 |
| **Filter**            | Kategori jenis acara                                                                     | Tindakan, tingkat keparahan, aktor, rentang tanggal |
| **Ekspor**            | Tidak tersedia                                                                           | ekspor JSON                                         |
| **Filter aktor**      | Tidak berlaku                                                                            | Dapat difilter menurut aktor                        |
| **Acara ditampilkan** | Hanya tindakan tingkat tinggi (daftar yang diizinkan)                                    | Semua peristiwa audit                               |

### Daftar Tindakan Tingkat Tinggi yang diizinkan

Didefinisikan dalam `src/lib/audit/highLevelActions.ts`. Mengontrol acara mana yang muncul di umpan Aktivitas. Daftar yang diizinkan meliputi:

- Kredensial penyedia dibuat, diterapkan, diperbarui, dicabut, diimpor atau diekspor, dan diblokir upaya SSRF
- kunci API dibuat, dibuat ulang, dihapus, dilarang, tidak diblokir, diaktifkan atau dinonaktifkan, dan perubahan cakupan
- Kombo yang hilang atau masih menggunakan model yang keluar dari katalog penyedia, ditemukan oleh sinkronisasi model. Membuat, mengedit, dan menghapus kombo tidak mencatat peristiwa apa pun
- Masuk dengan kata sandi, sebagian besar upaya gagal, dan keluar. Peristiwa `auth.passkey.*`, `auth.mfa.*` dan `cli.connect.*` hanya ada di Log Audit
- Pembaruan pengaturan, termasuk yang gagal
- webhook create/update/delete
- Kumpulan kuota, rencanakan dan simpan perubahan (tindakan `quota.*`, Grup B)
- Token sinkronisasi dibuat atau dicabut, dan mengungkapkan kunci layanan API

Peristiwa yang tidak ada dalam daftar ini hanya muncul di Log Audit.

### Menambahkan tindakan tingkat tinggi baru

Edit `src/lib/audit/highLevelActions.ts` dan tambahkan string tindakan ke `HIGH_LEVEL_ACTIONS`. Ini memerlukan PR (daftarnya berupa kode, bukan dapat dikonfigurasi DB). Ikon yang sesuai dapat ditambahkan ke `src/lib/audit/activityIcons.ts`.

---

## Pengalihan: `/dashboard/logs/activity`

Jalur lama `/dashboard/logs/activity` dialihkan secara permanen (HTTP 308) ke
`/dashboard/activity` melalui `permanentRedirect()` di
`src/app/(dashboard)/dashboard/logs/activity/page.tsx`.

ID bilah sisi lama `logs-activity` dipertahankan di `HIDEABLE_SIDEBAR_ITEM_IDS`
(tetapi dihapus dari `SIDEBAR_DEFINITIONS`) agar tidak merusak preset pengguna yang
mereferensikan ID lama.

---

## i18n

Namespace yang ditambahkan oleh Grup B:

| Kunci namespace         | Cakupan                                                              |
| ----------------------- | -------------------------------------------------------------------- |
| `sidebar.costsSection`  | Label bagian Biaya                                                   |
| `sidebar.activity`      | Item Aktivitas pada bilah sisi                                       |
| `sidebar.logsGroup`     | Label subgrup Log                                                    |
| `sidebar.systemGroup`   | Label subgrup Sistem                                                 |
| `sidebar.costsOverview` | Item ringkasan Biaya                                                 |
| `activity.*`            | Semua string halaman Aktivitas (judul, verba, filter, status kosong) |

Lokal sumber utama: `pt-BR` dan `en`. Ke-40 lokal lainnya menggunakan bahasa
Inggris sebagai fallback melalui mekanisme fallback `next-intl` (dikonfigurasi di `src/i18n/config.ts`).
