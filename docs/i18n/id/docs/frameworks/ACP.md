# ACP registry and registered CLI launchers (Bahasa Indonesia)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute memisahkan **penemuan CLI**, **Agent Client Protocol native**, dan
**adaptor stdio lama**. Menemukan biner yang terinstal tidak membuktikan
autentikasi, kompatibilitas model, atau kesiapannya untuk menangani prompt.

Dasbor menggunakan `GET /api/acp/agents` dan `POST /api/acp/agents` untuk inventaris
dan pendaftaran agen khusus. Ini adalah rute manajemen khusus lokal, bukan
API publik untuk menjalankan proses atau mengirimkan prompt. `AcpManager`
internal tidak secara otomatis menjadi fallback penyedia HTTP.

## Kontrak terdaftar

`config/cli-tools-manifest.json` adalah sumber kebenaran untuk biner peluncuran bawaan, argumen, dan mode backend. Registri memperoleh definisinya dari manifes tersebut. Deteksi di-cache selama 60 detik.

- `acp`: kontrak Gemini diluncurkan `gemini --acp`. Entri Antigravity CLI (`agy`) yang terpisah menyelidiki `agy --version` dan meluncurkan `agy acp`. Keduanya menggunakan ACP JSON-RPC yang dibatasi baris baru melalui TypeScript SDK.
- `stdio-adapter`: kontrak terdaftar lainnya mempertahankan adaptor input baris baru dan output stdout yang lama. Periode idle output selama dua detik mengakhiri responsnya. Adaptor ini bisa** bukan** sertifikasi dukungan ACP asli untuk CLIs tersebut.

Lihat dokumentasi peluncuran resmi untuk [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) dan [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Klien menggunakan [ACP SDK resmi](https://github.com/agentclientprotocol/typescript-sdk) untuk inisialisasi, pembuatan sesi, permintaan cepat, pemberitahuan, dan pembatalan.

Definisi agen khusus tetap menjadi kontrak peluncuran yang dikontrol administrator. Mendaftarkan biner dan argumen memberikan hak eksekusi lokal pengguna server; pendaftaran bukanlah kotak pasir. Pemeriksaan versi hanya menerima tanda versi yang dapat dieksekusi dan dikenali.

## Peluncuran internal API

```typescript
import { acpManager } from "@/lib/acp";

const session = acpManager.spawn("gemini", {
  cwd: process.cwd(),
  // Pass only the provider variables deliberately assigned to this agent.
  env: {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  },
});

try {
  const response = await acpManager.sendPrompt(session.id, "Explain this project", 120_000);
  // Consume response in the calling application.
} finally {
  acpManager.kill(session.id);
}
```

`spawn(agentId, options)` menyelesaikan executable dan argumen dari definisi terdaftar dan menerima `cwd` dan `env` sebagai opsi peluncurannya. Kode aplikasi tepercaya dapat meneruskan argumen ketiga yang terpisah dengan `httpMcpServers` dan panggilan balik pembaruan alat untuk sesi asli. Hibah default kosong. Agen harus mengiklankan dukungan HTTP MCP sebelum menerima deskriptor server apa pun di `session/new`. Manajer mengambil hibah saat peluncuran dan menggunakan nilai yang sama untuk pembuatan sesi. Peluncuran Antigravity menggunakan `--process-per-session` untuk hibah semacam itu.

Anak tersebut mewarisi sistem operasi, terminal, lokal, dan daftar izin sertifikat yang sama dengan peluncur CLI. rahasia Server/provider tidak disalin dari lingkungan induk. Kredensial yang diperlukan oleh CLI yang dipilih harus diteruskan secara eksplisit atau diberikan melalui otentikasi lokal CLI itu sendiri. Anak tersebut masih memiliki izin sistem file pengguna lokal dan dapat membaca konfigurasinya sendiri.

## Siklus hidup dan batasan aslinya

1. Memunculkan biner terdaftar, inisialisasi ACP, dan membuat sesi yang di-root pada direktori kerja yang dipilih. Inisialisasi memiliki batas sepuluh detik.
2. Kirimkan perintah dan kumpulkan pemberitahuan teks untuk sesi itu saja. `sendPromptResult` mengembalikan teks yang diambil dan alasannya dilaporkan dalam respons RPC prompt asli. `sendPrompt` mengembalikan teks untuk salah satu backend.
3. Gunakan satu tenggat waktu yang cepat, termasuk inisialisasi yang belum selesai; defaultnya adalah 120 detik. Permintaan serentak dalam proses yang sama ditolak.
4. Pada batas waktu asli, coba `session/cancel` dan hentikan prosesnya. Jendela berbatas 100 ms memungkinkan notifikasi dihapus sebelum penghentian.
5. Tutup status transport dan hapus sesi ketika inisialisasi gagal, koneksi ditutup, proses keluar, atau pemanggil mematikannya.

Permintaan izin alat ditolak. Tidak ada sistem file atau kemampuan klien terminal yang diiklankan. Pembatasan ini tidak melakukan sandbox pada biner anak itu sendiri atau menggantikan pengaturan otorisasi CLI sendiri.

Teks asli dan stdout/stderr lama mempertahankan maksimal 1 MiB karakter, mempertahankan keluaran terbaru dengan pemberitahuan pemotongan. Bingkai kabel asli individual dibatasi hingga 2 MiB byte sebelum penguraian SDK. Buffer direset per prompt.

`kill(sessionId)` mengirimkan SIGTERM, lalu SIGKILL setelah lima detik jika proses belum keluar. Batas waktu perintah lama akan melepaskan pendengar dan pengatur waktu, namun tetap membiarkan sesi tersedia untuk perintah lain; penelepon tetap bertanggung jawab atas `kill()` atau `killAll()` setelah selesai.

## Acara dan inspeksi

Manajer mengeluarkan `stdout`, `stderr`, dan `exit`, masing-masing dengan `sessionId`. `sessionError` melaporkan kesalahan transportasi yang disanitasi. Peristiwa kompatibilitas `error` dikeluarkan hanya ketika ia memiliki pelanggan, sehingga biner yang hilang tidak dapat menyebabkan kesalahan EventEmitter yang tidak tertangani.

Callback pembaruan alat opsional mengamati notifikasi `tool_call` dan `tool_call_update` untuk giliran sesi asal saat ini. Setiap pembaruan membawa panggilan alat ID dan mungkin menyertakan data hasil atau kesalahan. Pekerja melakukan pemanggilan alat dan menerima hasilnya secara langsung. Perlakukan semua muatan yang diamati sebagai data yang tidak tepercaya.

- `getSession(sessionId)` mengembalikan sesi terkelola atau `undefined`.
- `getActiveSessions()` mengecualikan sesi yang dihentikan atau dihentikan.
- `sendInput(sessionId, input)` hanya tersedia untuk adaptor lama yang aktif; ACP asli menolak masukan mentah untuk melindungi aliran JSON-RPC-nya.
- `killAll()` mengakhiri setiap sesi yang dikelola oleh instance tersebut.

## Batas validasi

Fixture deterministik mencakup handshake native, output teks, izin yang ditolak,
pembatalan, prompt bersamaan, kegagalan inisialisasi, penghentian proses, batas
output, dan isolasi rahasia. Regresi buffer/listener lama yang sudah ada tetap
dicakup. Pengujian ini tidak membuktikan login Gemini langsung atau inferensi
penyedia yang berhasil; hal tersebut memerlukan smoke test yang diotorisasi
secara terpisah di environment target.

## Dokumentasi terkait

- [Protokol agen](./AGENT_PROTOCOLS_GUIDE.md)
- [Kontrak peluncuran CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [Alat CLI](../reference/CLI-TOOLS.md)
- [Server A2A](./A2A-SERVER.md)
- [Agen cloud](./CLOUD_AGENT.md)
