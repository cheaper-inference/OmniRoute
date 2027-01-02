# AgentBridge (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge adalah proksi OmniRoute(Man-in-the-Middle) dari MITM. Ini mencegat lalu lintas HTTPS dari agen IDE AI, mencatatnya di Traffic Inspector dan mengirimkan permintaan yang memiliki pemetaan model melalui mesin perutean OmniRoute. Pemetaan model berfungsi untuk Antigravity, GitHub Copilot, GHE Copilot, OpenAI Codex, Claude Code dan Open Code. Untuk Kiro, AgentBridge hanya mencegat `api.anthropic.com`, bukan host yang diterbitkan Kiro. Cursor dan Zed hanya penangkapan, dan Trae masih dalam penyelidikan. §4 memiliki detail untuk setiap agen.

**Lokasi dasbor:** `/dashboard/tools/agent-bridge`** Grup bilah sisi:** Alat (setelah Agen Cloud)** Lihat juga:** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — memantau semua lalu lintas yang dicegat secara real-time; `docs/security/MITM-TPROXY-DECRYPT.md` (git; tidak dikompilasi ke dalam `/docs`) — mode penangkapan dekripsi transparan Linux TPROXY yang didorong oleh rute `/api/tools/agent-bridge/tproxy`.

---

## §1 Ikhtisar

### Apa itu AgentBridge?

Ketika agen IDE (misal, GitHub Copilot, Cursor, Claude Code) membuat panggilan API, ia terhubung langsung ke penyedia AI hulu (OpenAI, Anthropic, dll.). AgentBridge memotong koneksi itu secara transparan di tingkat TLS — tanpa memerlukan perubahan konfigurasi agen apa pun. Permintaan yang modelnya memiliki pemetaan tersimpan masuk ke OmniRoute; permintaan lainnya berlanjut ke penyedia asli tanpa perubahan.

Ini berarti Anda dapat:

- **Rutekan ulang agen ke penyedia lain** (untuk agen yang mendukung pemetaan, lihat §4): Copilot meminta model OpenAI ? Kirimkan ke Anthropic Claude, Gemini, atau salah satu dari 590 penyedia OmniRoute.
- **Terapkan pemetaan model** : `gemini-3-flash` → `claude-sonnet-4.7`, tanpa mengganti agen.
- **Amati semua lalu lintas agen** : setiap permintaan yang disadap dipublikasikan ke [Inspektur Lalu Lintas](./TRAFFIC_INSPECTOR.md).
- **Terapkan ketahanan OmniRoute** : perutean kombo, pemutus sirkuit, fallback, dan pelacakan biaya juga berfungsi untuk permintaan yang dipetakan.

### Positioning vs. pasar

| Fitur                 | 9router | anti-api | llm-pencegat | **OmniRoute AgentBridge** |
| --------------------- | :-----: | :------: | :----------: | :-----------------------: |
| Antigravity           |    ✓    |    ✓     |      —       |             ✓             |
| GitHub Copilot        |    ✓    |    ✓     |      —       |             ✓             |
| Kiro (AWS)            |    ✓    |    ✓     |      —       |    Terbatas (lihat §4)    |
| OpenAI Codex          |    —    |    ✓     |      —       |             ✓             |
| Cursor IDE            |    ✓    |    ✓     |      —       |       Tangkap saja        |
| industri Zed          |    —    |    ✓     |      —       |       Tangkap saja        |
| Claude Code           |    —    |    —     |      ✓       |             ✓             |
| Buka Kode             |    —    |    —     |      ✓       |             ✓             |
| Trae                  |    —    |    —     |      —       |      🔍 Investigasi       |
| Dasbor UI             |    ✓    |    ✗     |      ✗       |             ✓             |
| Inspektur Lalu Lintas |    ✗    |    ✗     |      ✓       |             ✓             |
| perutean OmniRoute    |    ✗    |    ✗     |      ✗       |             ✓             |
| Pemetaan model UI     |    ✗    |    ✗     |      ✗       |             ✓             |
| Lewati daftar         |    ✗    |    ✗     |      ✓       |             ✓             |
| Sertifikat CA hulu    |    ✗    |    ✗     |      ✓       |             ✓             |

---

## §2 Arsitektur

### 2.1 Ikhtisar komponen

```
IDE Agent (VS Code / Cursor / etc.)
    │  HTTPS (port 443)
    ▼
/etc/hosts — 127.0.0.1 api.githubcopilot.com   ← DNS redirect
    │
    ▼
src/mitm/server.cjs  (port 443, CJS child process)
    │  resolves target by Host header SNI
    │  generates per-SNI TLS cert signed by AgentBridge CA
    ├── Bypass list match? → TCP passthrough (no decrypt)
    ├── Target match, no saved mapping? → original provider, unchanged
    ├── Target match and saved mapping? → fetch → OmniRoute router (port 20128)
    │       └── handler.intercept() — TypeScript
    │               ├── maskSecrets() on request body/headers
    │               ├── TrafficBuffer.push() — publishes to Traffic Inspector
    │               └── fetchRouter() → /v1/chat/completions
    └── No match? → TCP passthrough (no decrypt)
```

### 2.2 server MITM (`src/mitm/server.cjs`)

Server inti MITM berjalan sebagai proses anak Node.js CJS (untuk menghindari penulisan ulang basis kode CJS yang ada). Dia:

- Mendengarkan pada port 443 (membutuhkan hak istimewa atau `authbind`/`setcap`)
- Menerima terowongan CONNECT dari OS (melalui pengalihan `/etc/hosts` DNS )
- Menghasilkan sertifikat TLS per-SNI yang ditandatangani oleh AgentBridge CA (`DATA_DIR/mitm/ca.crt`)
- Menyelesaikan agen target dengan header Host melalui registri `targets/index.ts`
- Pengiriman ke lapisan pengendali TypeScript melalui HTTP ke `http://127.0.0.1:20128`

`TARGET_HOSTS` dimuat dari `DATA_DIR/mitm/targets.json` (ditulis oleh `targets/index.ts` saat boot), memungkinkan pembaruan dinamis tanpa memulai ulang server CJS.

> **Model Root-CA (#6684).** Deskripsi per-SNI-cert-signed-by-a-CA di atas adalah model root-CA yang ditambahkan di #6684 (`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`, menggunakan kembali kripto CA/leaf yang sudah terbukti untuk TPROXY di `src/mitm/tproxy/dynamicCert.ts`) — menggantikan daun statis tunggal yang ditandatangani sendiri (`src/mitm/cert/generate.ts`, masih dicakup hanya untuk host antigravitasi) yang ditunjukkan oleh pasangan `server.crt`/`server.key` kosong pada disk.** Perilaku migrasi** : instalasi baru (tanpa `server.crt`) sebelumnya mendapatkan model root-CA secara otomatis; instalasi yang sudah mempercayai daun statis lama terus menggunakannya sampai operator menetapkan `MITM_ROOT_CA_ENABLED=true` dan memulai ulang jembatan (`src/mitm/cert/migration.ts` adalah fungsi keputusan murni — MITM CA tepercaya yang dapat menandatangani daun untuk** setiap** host secara material lebih kuat daripada daun SAN tetap yang lama, sehingga saklar tidak pernah diam untuk instalasi yang sudah dipercaya). Sertifikat CA dipasang ke slot penyimpanan kepercayaan `omniroute-mitm.crt` yang sama dengan daun lama yang digunakan (`cert/install.ts::installCaCert`) — tidak diperlukan pembersihan kepercayaan ganda.

### 2.3 Basis pengendali (`src/mitm/handlers/base.ts`)

Semua penangan agen memperpanjang `MitmHandlerBase`:

```ts
export abstract class MitmHandlerBase {
  abstract readonly agentId: AgentId;

  abstract intercept(
    req: IncomingMessage,
    res: ServerResponse,
    body: Buffer,
    mappedModel: string
  ): Promise<void>;

  // Protected helpers: fetchRouter, pipeSSE, hookBufferStart, hookBufferUpdate
}
```

Setiap penangan memanggil `hookBufferStart()` sebelum melakukan proksi dan `hookBufferUpdate()` setelah selesai. Ini mendorong entri `InterceptedRequest` ke `globalTrafficBuffer` (lihat [Pemeriksa Lalu Lintas](./TRAFFIC_INSPECTOR.md) §4).

### 2.4 Registri target (`src/mitm/targets/`)

Setiap agen memiliki file target deklaratif:

```ts
// src/mitm/targets/copilot.ts
export const COPILOT_TARGET: MitmTarget = {
  id: "copilot",
  name: "GitHub Copilot",
  hosts: ["api.githubcopilot.com", "copilot-proxy.githubusercontent.com"],
  port: 443,
  endpointPatterns: ["/chat/completions", "/v1/chat/completions"],
  defaultModels: [{ id: "gpt-4o", name: "GPT-4o", alias: "gpt-4o" }],
  handler: () => import("../handlers/copilot"),
  riskNoticeKey: "providers.riskNotice.oauth",
};
```

Registri (`targets/index.ts`) mengekspor `ALL_TARGETS` dan mengeluarkan `DATA_DIR/mitm/targets.json` saat boot.

### 2.5 Daftar passthrough dan bypass (`src/mitm/passthrough.ts`)

**Lewati daftar** (diperiksa terlebih dahulu, dengan prioritas dibandingkan kecocokan target):

- Pola default: host perbankan, `.gov.`, penyedia OAuth/SSO (Okta, Auth0), dll.
- Pola pengguna: disimpan di tabel DB `agent_bridge_bypass`
- Host yang dilewati menerima terowongan TCP transparan — TLS is** tidak pernah didekripsi**

**Melewati default** (tidak ada target yang cocok dan tidak di bypass):

- Juga menerima terowongan TCP koneksi — tidak pernah terputus
- Mencegah AgentBridge mengganggu lalu lintas sistem umum HTTPS

Prioritas perutean:

```
bypass list → target match → passthrough
```

### 2.6 Sertifikat CA hulu (`src/mitm/upstreamTrust.ts`)

Untuk lingkungan jaringan perusahaan dengan CA khusus :

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

Jika disetel, konfigurasikan operator global `undici` dengan sertifikat CA tambahan, yang memungkinkan AgentBridge menjangkau penyedia hulu melalui proksi penghentian TLS perusahaan.

### 2.7 Penyembunyian rahasia (`src/mitm/maskSecrets.ts`)

Pemindai ruang bersih independen diterapkan untuk badan permintaan dan header kredensial** sebelum** mereka memasuki buffer Traffic Inspector atau log apa pun. Ia melakukan satu jalur linier:

- token awalan `sk-` / `ak-` / `pk-` (OpenAI/Anthropic-style)
- kredensial RFC 6750 `Authorization: Bearer <token>`, dengan prioritas seluruh token
- Token buram panjang umum (≥ 40 karakter), termasuk bentuk titik dan bantalan

`sanitizeHeaders()` huruf kecil mempertahankan nama, menggabungkan nilai array secara deterministik, menghapus daftar penolakan hop-by-hop/framing bersama (termasuk autentikasi proxy), menyunting sepenuhnya `cookie` dan `set-cookie`, dan mendelegasikan nilai kredensial ke pemindai.

---

## §3 Pengaturan

### 3.1 Start/stop server MITM

Gunakan Kartu Server AgentBridge di `/dashboard/tools/agent-bridge`:

| Tindakan               | Keterangan                                                                                                                                                                                                                                                                                                                                                                            |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mulai Server           | Memunculkan `src/mitm/server.cjs` pada port 443. Di bawah model root-CA ia membuat `ca.crt` pada permulaan pertama dan memercayai sertifikat aktif ketika kata sandi sudo tersedia                                                                                                                                                                                                    |
| Hentikan Server        | Menutup proses anak dengan anggun                                                                                                                                                                                                                                                                                                                                                     |
| Mulai ulang Server     | Hentikan + start (mengambil perubahan target dan sertifikat yang dibuat ulang)                                                                                                                                                                                                                                                                                                        |
| Sertifikat Kepercayaan | Menginstal sertifikat aktif ke penyimpanan kepercayaan OS : `DATA_DIR/mitm/ca.crt` pada model root-CA, `DATA_DIR/mitm/server.crt` pada instalasi daun lama                                                                                                                                                                                                                            |
| Unduh Sertifikat       | Mengunduh sertifikat aktif untuk instalasi manual (`omniroute-mitm-ca.crt` = `ca.crt`, atau `omniroute-mitm.crt` = `server.crt` pada instalasi daun lama)                                                                                                                                                                                                                             |
| Regenerasi Sertifikat  | Jangan pernah mengubah model sertifikat. Penginstalan daun lama: mencetak `server.crt`/`server.key` baru (restart server untuk menyajikannya). Model Root-CA: berputar `ca.crt`/`ca.key`, ditolak saat server berjalan; CA lama yang tepercaya tidak dipercaya terlebih dahulu (membutuhkan kata sandi sudo), atau rotasi dibatalkan. Klien harus mempercayai CA baru lagi setelahnya |

### 3.2 Percayai sertifikat tersebut

Sertifikat AgentBridge CA harus dipercaya oleh OS sebelum IDEs menerima koneksi MITM.

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (Gantungan Kunci):**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (sertifikat):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

Atau gunakan tombol "Trust Cert" di dasbor (jalankan perintah yang sesuai untuk OS Anda, dengan sudo prompt jika diperlukan).

#### IDEs berbasis elektron mengabaikan penyimpanan kepercayaan OS (`NODE_EXTRA_CA_CERTS`)

Beberapa IDEs — khususnya**Antigravity IDE** , dan aplikasi turunan kode Electron / VS lainnya — menggabungkan runtime Node.js mereka sendiri yang** tidak berkonsultasi dengan toko kepercayaan OS** untuk keluar `fetch` /HTTPS. Mempercayai CA pada level OS/NSS sudah cukup bagi penduduk asli IDE** bagian belakang** (misalnya server bahasa Go yang menggunakan bundel OS CA. Server di Antigravity 2.25.0 di macOS dilaporkan menolak CA yang dipercaya OS, lihat Batasan yang diketahui di §5), tetapi**Electron bagian depan** masih akan gagal TLS — itu muncul saat aplikasi sedang _logout_ atau menampilkan _"kesalahan koneksi"_ meskipun log MITM menunjukkan panggilan bootstrap backend yang mengembalikan `200`. Diperlukan dua langkah, dan keduanya penting:

1. Arahkan runtime ke CA secara eksplisit:

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **Luncurkan IDE dari shell itu.** Memulainya dari ikon desktop / Dock / menu Start tidak** bukan** mewarisi ekspor shell, dan `~/.config/environment.d/*.conf` hanya berlaku setelah login grafis baru. Keluar sepenuhnya dari kunci tunggal IDE first — Electron berarti peluncuran kedua hanya memfokuskan proses yang ada dan lingkungan baru diabaikan.

Langkah + NSS kepercayaan OS di atas tetap diperlukan (tumpukan jaringan Chromium yang digunakan oleh beberapa aliran autentikasi membaca penyimpanan NSS per pengguna, dan memiliki pin statisnya sendiri untuk `*.googleapis.com` yang ditimpa oleh CA yang dipercaya secara lokal). `NODE_EXTRA_CA_CERTS` mencakup jalur Node `fetch` di atasnya.

### 3.3 perutean DNS

Untuk setiap agen yang ingin Anda intersepsi, host API-nya harus menyelesaikan `127.0.0.1`. AgentBridge mengelola entri `/etc/hosts` secara otomatis saat Anda mengaktifkan DNS untuk agen di Wizard Penyiapan.

Contoh entri `/etc/hosts` untuk GitHub Copilot:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 Pemetaan model

Gunakan Tabel Pemetaan Model di setiap kartu agen untuk menentukan pemetaan target → sumber:

| Model sumber (agen asli) | Model sasaran (OmniRoute) |
| ------------------------ | ------------------------- |
| `gpt-4o`                 | `claude-sonnet-4.7`       |
| `*` (karakter pengganti) | `claude-haiku-4.7`        |

Wildcard `*` memetakan model apa pun yang tidak dikenal ke target yang ditentukan. Bertahan di tabel `agent_bridge_mappings`.

Proksi menerapkan pemetaan hanya pada jalur yang terdaftar di `src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`), dibandingkan dengan jalur keseluruhan. Antigravity adalah pengecualian: jalur apa pun yang berisi kecocokan `:generateContent` atau `:streamGenerateContent`. Permintaan lainnya akan diteruskan ke penyedia agen itu sendiri tanpa perubahan. Agen ditandai** Tangkap saja** di §4 tidak memiliki jalur seperti itu: permintaannya muncul di Traffic Inspector, namun pemetaan tidak berpengaruh pada permintaan tersebut.

Untuk Antigravity, pemetaan yang disimpan di sini lebih diutamakan daripada pemetaan yang disimpan di halaman Kode CLI atau sinkronisasi model untuk model yang sama, dan `*` disimpan di sini di atas pemetaan mana pun. Upaya penalaran yang diatur pada halaman Kode CLI masih berlaku, hingga pemetaan kartu Antigravity disimpan kembali.

> **Tip — temukan model asli agen IDs.** IDE dapat mengirimkan nama model yang berbeda dari label UI-nya dan dapat berubah antar versi utama. Misalnya**Antigravity 2** mengirimkan `gemini-3.1-pro-low`, `gemini-pro-agent`, dan `gemini-3.1-flash-lite` melalui kabel — bukan `gemini-2.5-pro` yang ditampilkan di dokumen lama. Kirim satu obrolan tanpa pemetaan yang cocok: MITM mencatat `model:` masuk yang tepat dan meneruskan permintaan tersebut. Petakan nilai literal tersebut, lalu permintaan berikutnya dicegat dan diarahkan ke target Anda.

### 3.5 Pemberitahuan risiko

AgentBridge mencegat kredensial (token OAuth, kunci API ) yang digunakan IDE untuk mengautentikasi dengan penyedia upstream. Ini adalah** ditutupi sebelum login** (lihat §2.7) tetapi terlihat oleh lapisan MITM OmniRoute. Aktivasi pertama setiap agen menunjukkan modal pemberitahuan risiko yang dapat diabaikan.

### 3.6 Perawatan & Diagnostik

Dasbor memperlihatkan a** Pemeliharaan & Diagnostik** kartu (`AgentBridgeMaintenanceCard`, dalam `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`) yang menampilkan rute operasional MITM yang sebelumnya tidak memiliki UI. Subjudulnya: _"Uji sendiri jalur pengambilan, batalkan status sistem yang tersisa, dan pindahkan pengaturan Anda antar mesin."_ Pembantu klien kartu tinggal di `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| Tombol                 | Rute                                   | Apa fungsinya                                                                                                                                                                                                       |
| ---------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Diagnosis**          | `GET /api/tools/agent-bridge/diagnose` | Menjalankan uji mandiri alur pengambilan dan menampilkan laporan per pemeriksaan ( petunjuk remediasi ✓/✗ + ).                                                                                                      |
| **Memperbaiki**        | `POST /api/tools/agent-bridge/repair`  | Membatalkan status sistem MITM yatim piatu (entri spoof DNS, root CA, proksi sistem) yang ditinggalkan oleh kerusakan atau SIGKILL. — idempoten melaporkan "Tidak ada yang perlu diperbaiki" ketika keadaan bersih. |
| **Hapus CA**           | `DELETE /api/tools/agent-bridge/cert`  | Membatalkan kepercayaan dan menghapus MITM root CA dari penyimpanan kepercayaan OS (eksplisit, idempoten). Hanya ditampilkan ketika CA saat ini dipercaya; membutuhkan inline "Hapus CA?" konfirmasi.               |
| **Ekspor konfigurasi** | `GET /api/tools/agent-bridge/config`   | Mengunduh konfigurasi portabel JSON (lihat §3.7).                                                                                                                                                                   |
| **Impor konfigurasi**  | `POST /api/tools/agent-bridge/config`  | Mengunggah konfigurasi JSON yang diekspor sebelumnya (lihat §3.7).                                                                                                                                                  |

Setiap kartu agen juga memiliki kartunya masing-masing** Kembalikan default** tombol (`POST /api/tools/agent-bridge/agents/{id}/reset`) — pembatalan sekali klik per agen yang menghapus spoof hanya pada host agen tersebut, menghapus pemetaan model yang tersimpan, dan menyetel ulang status `dns_enabled`/`setup_completed`, sehingga IDE kembali berkomunikasi dengan upstream sebenarnya setelah dimulai ulang sepenuhnya. Memang benar** bukan** sentuh server MITM bersama atau root CA (agen lain mungkin masih bergantung padanya) — yang tetap dapat dijangkau melalui Kartu Server dan** Hapus CA** tindakan di atas. Pada Windows upaya terbaiknya juga berjalan `ipconfig /flushdns`, karena Klien Windows DNS menyimpan entri file host dalam cache dan sebaliknya tidak akan menghapus spoof yang baru saja dihapus.

**Pemeriksaan diagnostik** (`summarizeDiagnostics()` di `src/mitm/inspector/diagnostics.ts`). Rute menjalankan penyelidikan yang efektif untuk masing-masing dan memasukkan boolean ke dalam peringkasan murni; satu keputusan `healthy` ditambah petunjuk per kegagalan dikembalikan:

| Periksa nama       | Apa yang diverifikasinya                               | Petunjuk tentang kegagalan                                                                                                                          |
| ------------------ | ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `server-running`   | Proses server MITM aktif                               | "Server MITM tidak berjalan. Mulai dari tab AgentBridge."                                                                                           |
| `server-reachable` | Server MITM menerima koneksi pada portnya (probe TCP ) | "Server MITM tidak menerima koneksi pada portnya. Periksa apakah port tersebut gratis dan Anda memiliki hak istimewa untuk mengikatnya."            |
| `cert-exists`      | Sertifikat MITM telah dibuat pada disk                 | "Belum ada sertifikat MITM yang dibuat. Buat satu dari tab AgentBridge."                                                                            |
| `cert-trusted`     | MITM root CA ada di toko kepercayaan OS                | " MITM root CA tidak dipercaya oleh penyimpanan OS, jadi intersepsi TLS akan gagal. Percayai sertifikat dari tab AgentBridge."                      |
| `dns-configured`   | Nama host target dipalsukan di `/etc/hosts`            | "Nama host target tidak dipalsukan /etc/hosts, sehingga lalu lintas tidak pernah mencapai proksi. Aktifkan DNS untuk agen yang ingin Anda tangkap." |

**Spanduk negara yatim piatu:** ketika laman mendeteksi status yang tertinggal karena kerusakan (DNS spoof / CA / proksi sistem), kartu menampilkan spanduk kuning — _"Sesi sebelumnya meninggalkan status sistem (DNS spoof, CA, atau proksi sistem). Jalankan Perbaikan untuk membersihkannya."_ — dan sorot** Memperbaiki** tombol. `Repair` adalah analog lapisan aplikasi dari flag `--cleanup` ProxyBridge(didelegasikan ke `repairMitm()` di `src/mitm/manager.ts`).

> Akar MITM CA tetap terpasang di stop/start untuk menghindari perintah sudo berulang (perilaku yang sama seperti mitmproxy/Charles), jadi menghapusnya adalah tindakan yang eksplisit** Hapus CA** tindakan daripada sesuatu yang terjadi secara otomatis saat berhenti.

### 3.7 Konfigurasi portabel import/export

AgentBridge dapat membuat serial** dapat disesuaikan oleh operator** nyatakan ke dalam blob JSON berversi sehingga pengaturan dapat direplikasi di seluruh mesin. Serializernya adalah `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`), divalidasi oleh `AgentBridgeConfigSchema`.

Ekspor mencakup tepat tiga bagian (default bawaan sengaja**NOT** diekspor, jadi pengimpor tidak pernah menduplikasi atau melawannya):

| Bidang           | Sumber                                                       | Catatan                                                                        |
| ---------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `bypassPatterns` | pola bypass yang ditentukan pengguna (`agent_bridge_bypass`) | pola bank/gov/okta default dikecualikan                                        |
| `customHosts`    | Host khusus Pemeriksa Lalu Lintas (`inspector_custom_hosts`) | masing-masing: `{ host, kind: "llm"\|"app"\|"custom", label? }`                |
| `agentMappings`  | pemetaan model per agen (`agent_bridge_mappings`)            | `{ [agentId]: [{ source, target }] }` untuk setiap agen yang memiliki pemetaan |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**Impor perilaku** (`POST /api/tools/agent-bridge/config`): pola bypass dan pemetaan per agen** ganti grosir** ; host khusus ditambahkan** secara idempoten** (`INSERT OR IGNORE`). File yang memetakan model yang sama lebih dari sekali untuk satu agen ditolak `400`, dan tidak ada yang disimpan. Responsnya melaporkan berapa banyak dari masing-masing yang diterapkan:

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

Apa**NOT** dalam konfigurasi: status berjalan server, jalur sertifikat, status DNS per agen, jalur CA upstream, dan pengaturan TPROXY — itu adalah status host/runtime, bukan preferensi portabel.

---

## §4 Referensi per agen

| #   | Agen               | Status           | Tuan rumah dicegat                                                 | Pemetaan model berlaku untuk                                                       | Jenis autentikasi |
| --- | ------------------ | ---------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------- | ----------------- |
| 1   | **Antigravity**    | ✅ Didukung      | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                       | Firebase OAuth    |
| 2   | **Kiro (AWS)**     | Terbatas (1)     | `api.anthropic.com`                                                | `/v1/messages`                                                                     | AWS SigV4         |
| 3   | **GitHub Copilot** | ✅ Didukung      | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                                  | GitHub OAuth      |
| 4   | **OpenAI Codex**   | ✅ Didukung (2)  | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`              | kunci OpenAI      |
| 5   | **Cursor IDE**     | Tangkap saja (3) | `api2.cursor.sh`                                                   | —                                                                                  | Cursor OAuth      |
| 6   | **industri Zed**   | Tangkap saja (4) | `api.zed.dev`                                                      | —                                                                                  | Zed OAuth         |
| 7   | **Claude Code**    | ✅ Didukung (1)  | `api.anthropic.com` (ikut serta)                                   | `/v1/messages`                                                                     | kunci Anthropic   |
| 8   | **Buka Kode**      | ✅ Didukung      | `opencode.ai`                                                      | `/chat/completions`, `/responses`, `/messages` di bawah `/zen/v1` dan `/zen/go/v1` | kunci API         |
| 9   | **Trae**           | 🔍 Investigasi   | TBD — lihat §8                                                     | —                                                                                  | TBD               |
| 10  | **GHE Copilot**    | ✅ Didukung (5)  | host koneksi GHE Copilot Anda                                      | jalur yang sama dengan GitHub Copilot                                              | GitHub OAuth      |

Kolom pemetaan diperiksa dengan mengirimkan setiap jalur melalui proxy dengan server palsu, bukan dengan aplikasi milik agen.

1. Kiro dan Claude Code berbagi `api.anthropic.com`. Permintaan yang `User-Agent` dimulai dengan `claude-cli/` atau `claude-code/` adalah milik Claude Code; permintaan lain apa pun ke host itu adalah milik Kiro. Meskipun kartu Claude Code tidak memiliki pemetaan dengan target, Claude Code menggunakan pemetaan kartu Kiro, jadi menghentikannya untuk Claude Code memerlukan penyelesaian kedua kartu. [dokumentasi firewall](https://kiro.dev/docs/privacy-and-security/firewalls/) Kiro sendiri tidak mencantumkan `api.anthropic.com`; itu mencantumkan `runtime.<region>.kiro.dev` dan `q.<region>.amazonaws.com`, yang AgentBridge tidak mencegat.
2. permintaan HTTP saja. Codex mencoba WebSocket terlebih dahulu; proxy menolaknya dengan `426`, dan Codex kemudian menggunakan HTTP untuk sesi tersebut (baca di sumber Codex 0.180.0). Badan zstd yang mengembang melebihi 16 MiB tidak dipetakan.
3. Cursor IDE berbicara dengan `api2.cursor.sh` melalui Connect/gRPC protobuf, yang tidak dibaca oleh proxy.
4. Penyedia Zed milik OmniRoute memanggil `cloud.zed.dev`, yang tidak disadap oleh AgentBridge.
5. **Mulai DNS** tidak menambahkan host ini ke `/etc/hosts`, karena agen tidak memiliki host tetap. Tambahkan entri Anda sendiri.

### Langkah-langkah wizard pengaturan (per agen)

Setiap kartu agen memiliki panduan pengaturan 3 langkah:

1. **Verifikasi prasyarat** — Server berjalan? Sertifikat tepercaya? IDE diinstal (terdeteksi otomatis)?
2. **Aktifkan DNS** — Menambahkan entri `/etc/hosts` (membutuhkan sudo). Menunjukkan dengan tepat baris mana yang akan ditambahkan.
3. **Model peta** — Tabel pemetaan model opsional. Wildcard diterima.

### Deteksi agen

Untuk agen 1–8, AgentBridge mencoba mendeteksi instalasi IDE secara otomatis:

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

Deteksi menggunakan jalur khusus OS dan pemeriksaan biner (misalnya, `code --list-extensions | grep github.copilot` untuk Copilot, `~/.config/antigravity/` untuk Antigravity).

---

## §5 Keamanan

### Aturan Keras diterapkan

| Aturan                            | Aplikasi                                                                                                    |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| **#12** `sanitizeErrorMessage`    | Semua kesalahan penangan dibersihkan sebelum respons atau entri buffer                                      |
| **#13** Melewati shell            | pengeditan `/etc/hosts` menggunakan opsi `env` — tanpa interpolasi string pada jalur                        |
| **#15 + #17** `isLocalOnlyPath()` | `/api/tools/agent-bridge/` adalah LOCAL_ONLY + SPAWN_CAPABLE — loopback yang diterapkan sebelum autentikasi |

### Lewati daftar untuk host sensitif

Daftar bypass memastikan bahwa lembaga keuangan, penyedia OAuth/SSO, dan host sensitif lainnya berada** tidak pernah didekripsi** . Lalu lintas TLS mereka melewati terowongan TCP transparan — OmniRoute tidak pernah melihat teks biasa.

Pola bypass default meliputi:

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` (Layanan sistem Apple)

Pola bypass yang ditambahkan pengguna disimpan dalam tabel `agent_bridge_bypass` dan diutamakan dari semuanya.

### Penyamaran rahasia

`maskSecrets()` dari `src/mitm/maskSecrets.ts` diterapkan:

- Pada setiap badan permintaan sebelum `TrafficBuffer.push()`
- Di setiap header sebelum login atau menyiarkan

Pola: token awalan `sk-`/`ak-`/`pk-`, token `Bearer`, dan token generik ≥ 40 karakter.

### Sertifikat CA hulu

Ketika `AGENTBRIDGE_UPSTREAM_CA_CERT` diatur, file dibaca saat startup. Jika jalur ada tetapi file tidak dapat dibaca, AgentBridge mencatat kesalahan yang jelas dan menolak untuk memulai (mencegah kegagalan TLS diam-diam di lingkungan perusahaan).

### Keterbatasan yang diketahui

- **Port 443 memerlukan hak istimewa** : Pada Linux, AgentBridge membutuhkan `setcap 'cap_net_bind_service=+ep'` pada biner Node, atau dijalankan melalui `authbind`. Setup Wizard menampilkan instruksi khusus OS.
- **IDE restart diperlukan** : Setelah pengalihan DNS, IDE harus dimulai ulang agar resolusi host baru dapat diterapkan.
- **Token OAuth yang dikodekan secara keras** : Beberapa agen (Kiro, Antigravity) menyimpan token penyegaran OAuth secara lokal. Ini transparan untuk AgentBridge — ia melihat token Pembawa di setiap permintaan, yang disamarkan sebelum masuk.
- **Electron frontend membutuhkan `NODE_EXTRA_CA_CERTS`** : IDEs yang frontendnya berjalan pada runtime Node/Electron yang dibundel mengabaikan penyimpanan kepercayaan OS/NSS dan harus diluncurkan dari shell dengan set `NODE_EXTRA_CA_CERTS` (lihat §3.2). Gejala ketika hilang: backend IDE mengautentikasi (MITM menunjukkan `200` s) tetapi UI tetap logout.
- **Antigravity 2.25.0 di macOS: server bahasa tidak menerima jembatan CA** : dalam laporan tentang Antigravity 2.25.0 (#18016), Go `language_server` gagal dengan `x509: certificate signed by unknown authority` sementara `security verify-cert` dan `curl` menerima sertifikat jembatan pada mesin yang sama. Biner membawa daftar root Google yang tertanam dan tidak memiliki tanda untuk root khusus. Stringnya memberi nama bidang `ca_cert_path`, tetapi tidak ditemukan apa pun yang menyetelnya. Tidak ada cara yang didukung untuk membuat build tersebut menerima jembatan CA yang diketahui, sehingga AgentBridge tidak dapat mencegatnya. Versi Antigravity lain dan platform lain tidak diperiksa.
- **Pemetaan tidak dapat menargetkan penyedia yang dijangkau OmniRoute di host agen itu sendiri** : misalnya Codex dipetakan ke model `codex/` (`chatgpt.com`), ketika OmniRoute berjalan di mesin yang DNS dialihkan. Permintaan OmniRoute sendiri kemudian kembali ke proxy. Itu gagal pada sertifikat. Jika OmniRoute dimulai dengan `NODE_EXTRA_CA_CERTS` menunjuk ke jembatan CA, permintaan akan diteruskan, atau berulang tanpa akhir ketika model yang OmniRoute minta dipetakan juga. Memetakan ke penyedia di host lain.
- **Beberapa instalasi dari IDE yang sama bersifat independen** : instalasi sistem (misalnya `/usr/share/antigravity/antigravity`) dan instalasi "Penuh" lokal pengguna (misalnya `~/AntigravityIDE_Full/antigravity-ide`) adalah proses terpisah dengan runtime masing-masing — masing-masing harus diluncurkan kembali dengan CA yang disuntikkan. Identifikasi mana yang berjalan dengan jalur binernya sebelum diluncurkan kembali.
- **Identitas diatur oleh perintah sistem agen, bukan model yang dirutekan** : ketika Anda memetakan ulang model agen ke penyedia lain, balasannya masih mengklaim identitas asli agen tersebut (misalnya Antigravity menjawab "Saya didukung oleh Gemini") karena IDE memasukkannya ke dalam prompt sistem. Konfirmasikan backend sebenarnya di `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`), bukan dengan menanyakan siapa modelnya.

---

## §6 Pemecahan masalah

### Konflik Port 443

Jika proses lain sudah mendengarkan pada port 443 (server web, VPN, dll.):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

Atau pindahkan layanan lain ke port lain. AgentBridge sendiri tidak dapat bergerak: pengalihan DNS mengirimkan host agen ke `127.0.0.1` tetapi tetap mempertahankan port tujuan, sehingga proxy harus mendengarkan di 443. OmniRoute selalu memulainya di sana, dan `MITM_LOCAL_PORT` tidak mengubahnya.

### Sertifikat tidak dipercaya

Jika IDE menunjukkan kesalahan TLS setelah memulai AgentBridge:

1. Verifikasikan sertifikat telah diinstal: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) atau `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. Beberapa aplikasi mempertahankan penyimpanan kepercayaannya sendiri (Firefox, Chrome di Linux). Jalankan "Trust Cert" lagi dan periksa toko NSS/Firefox-specific cert.
3. Mulai ulang IDE setelah memercayai sesi — dalam penerbangan TLS menggunakan status kepercayaan lama.

### IDE logout / "kesalahan koneksi" meskipun CA tepercaya

Gejala: setelah mengalihkan DNS dan mempercayai CA, IDE berbasis Elektron (misalnya Antigravity) terbuka** keluar** atau menunjukkan kesalahan authentication/connection, namun log MITM menunjukkan panggilan bootstrap (`loadCodeAssist`, `fetchAvailableModels`, …) yang mengembalikan `200`.

Penyebab: IDE's** runtime Node/Electron yang dibundel mengabaikan penyimpanan kepercayaan OS** . Backend asli (server bahasa Go) memercayai OS CA dan mengautentikasinya, namun frontend Electron tidak — sehingga UI meyakininya sedang offline.

Jika log server bahasa (`~/Library/Logs/Antigravity/language_server.log` di macOS) menunjukkan `x509: certificate signed by unknown authority`, backend itu sendiri menolak CA dan perbaikan di bawah tidak berlaku. Lihat Batasan yang diketahui di §5.

Perbaiki (kedua langkah): ekspor `NODE_EXTRA_CA_CERTS=<ca.crt>`** dan luncurkan kembali IDE dari shell itu** , bukan dari ikon desktop. Keluar sepenuhnya dari kunci tunggal IDE first — Electron berarti peluncuran kedua hanya memfokuskan proses yang ada dan lingkungan baru diabaikan. Lihat §3.2. Ini mencerminkan laporan upstream terbuka di mana agen mandiri bekerja melalui MITM tetapi varian IDE gagal dalam pengaturan yang sama.

### DNS tidak disebarkan

Periksa apakah `/etc/hosts` telah diperbarui:

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

Siram cache DNS :

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDE tidak terdeteksi

Deteksi otomatis menggunakan jalur instalasi umum. Jika deteksi gagal tetapi IDE diinstal:

- Periksa apakah biner IDE berada di lokasi non-standar
- Wizard Penyiapan masih berfungsi, kegagalan deteksi — berarti lencana tidak akan menampilkan jalur pemasangan

### Kesalahan penangan (pengambilan upstream gagal)

Jika AgentBridge mencegat tetapi semua permintaan gagal:

1. Verifikasi setidaknya satu penyedia terhubung di `/dashboard/providers`
2. Periksa log server OmniRoute : `APP_LOG_LEVEL=debug` di `.env`
3. Verifikasi titik `OMNIROUTE_BASE_URL` ke titik akhir router yang benar (default: `http://127.0.0.1:20128`)

---

## §7 referensi API

Semua rute adalah `LOCAL_ONLY` (khusus loopback, diberlakukan sebelum autentikasi) dan `SPAWN_CAPABLE`. Lihat `src/server/authz/routeGuard.ts`.

Jalur dasar: `/api/tools/agent-bridge/`

| Metode              | Jalur                                          | Keterangan                                                                                                                     |
| ------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| GET                 | `/api/tools/agent-bridge/state`                | Status server global + per agen detection/status                                                                               |
| GET                 | `/api/tools/agent-bridge/agents`               | Daftar agen terdaftar (id, nama, host, kelayakan, negara bagian)                                                               |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | Status satu agen (target config + deteksi + status tersimpan)                                                                  |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | Perbarui `setup_completed` untuk agen                                                                                          |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | Jalankan pemeriksaan deteksi untuk agen (`installed`, `version?`, `path?`)                                                     |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS untuk agen (`{enabled: boolean}`)                                                                           |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Pemetaan model untuk agen                                                                                                      |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Ganti pemetaan model                                                                                                           |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | Pulihkan default: batalkan spoof DNS agen ini, hapus pemetaannya, setel ulang statusnya (lihat §3.6)                           |
| POST                | `/api/tools/agent-bridge/server`               | server Start/stop/restart (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                              |
| GET                 | `/api/tools/agent-bridge/cert`                 | Status sertifikat (`exists`, `trusted`, `path`)                                                                                |
| POST                | `/api/tools/agent-bridge/cert`                 | Percayai (instal) MITM root CA                                                                                                 |
| DELETE              | `/api/tools/agent-bridge/cert`                 | Batalkan kepercayaan (hapus) akar MITM CA — idempoten (lihat §3.6)                                                             |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | Buat ulang sertifikat aktif tanpa mengubah model sertifikat (lembar lama, atau rotasi root-CA — lihat §3.1)                    |
| GET                 | `/api/tools/agent-bridge/cert/download`        | Streaming sertifikat PEM aktif untuk diunduh (`ca.crt` pada model root-CA, `server.crt` pada instalasi legacy-leaf)            |
| GET                 | `/api/tools/agent-bridge/bypass`               | Daftar pola bypass (`default` + `user`)                                                                                        |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | Ganti pola bypass yang ditentukan pengguna secara grosir; server membacanya saat dimulai                                       |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | Hapus satu pola bypass yang ditentukan pengguna                                                                                |
| GET                 | `/api/tools/agent-bridge/diagnose`             | Uji mandiri capture-pipeline (lihat §3.6)                                                                                      |
| POST                | `/api/tools/agent-bridge/repair`               | Membatalkan status sistem MITM yatim piatu (lihat §3.6)                                                                        |
| GET                 | `/api/tools/agent-bridge/config`               | Ekspor konfigurasi portabel JSON (lihat §3.7)                                                                                  |
| POST                | `/api/tools/agent-bridge/config`               | Impor konfigurasi portabel JSON (lihat §3.7)                                                                                   |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | Dapatkan jalur CA hulu yang dikonfigurasi                                                                                      |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | Validasi + bertahan jalur CA hulu                                                                                              |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | Hanya validasi (dry-run) jalur CA hulu — tidak bertahan                                                                        |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY mode penangkapan dekripsi transparan — lihat `docs/security/MITM-TPROXY-DECRYPT.md` (git; tidak dikompilasi ke `/docs`) |

Skema OpenAPI lengkap: `docs/openapi.yaml` → tag `AgentBridge`.

---

## §8 Peta Jalan

### Investigasi lalu

Trae adalah asisten pengkodean AI yang relatif baru. Sebelum menerapkan penangan:

1. Identifikasi binary/extension di pasar Kode VS / JetBrains atau sebagai aplikasi mandiri
2. Tangkap lalu lintas dengan mitmproxy untuk menemukan host API dan bentuk titik akhir
3. Tentukan mekanisme otentikasi
4. Menilai go/no-go berdasarkan kemampuan TOS dan API untuk ditemukan

Hingga penyelidikan selesai, kartu Trae di dasbor menunjukkan lencana "Investigasi" dengan tautan "Laporkan kelayakan". Rintisan handler di `src/mitm/handlers/trae.ts` menimbulkan kesalahan `Not yet implemented` terstruktur.

### Agen backlog (MITM diperlukan — tidak ada dukungan URL basis khusus)

Alat berikut tidak mendukung URLs basis khusus dalam versinya saat ini, menjadikan MITM satu-satunya jalur intersepsi. Penilaian kelayakan masih tertunda:

- **Windsurf** (Codeium/Cognition)
- **Amp** (Sumber Grafik)
- **Amazon Q / Kiro CLI** (AWS Batuan Dasar — terpisah dari Kiro IDE)
- **Rekan kerja** (Anthropic desktop)

Catatan: GitHub Copilot CLI ≥ v1.0.19 mendukung `COPILOT_PROVIDER_BASE_URL` — gunakan konfigurasi langsung alih-alih MITM untuk alat itu.
