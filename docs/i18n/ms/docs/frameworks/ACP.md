# ACP registry and registered CLI launchers (Bahasa Melayu)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute memisahkan **penemuan CLI**, **Agent Client Protocol natif**, dan
**penyesuai stdio legasi**. Penemuan binari yang dipasang tidak membuktikan
pengesahan, keserasian model atau kesediaannya untuk mengendalikan gesaan.

Papan pemuka menggunakan `GET /api/acp/agents` dan `POST /api/acp/agents` untuk inventori
dan pendaftaran ejen tersuai. Ini ialah laluan pengurusan setempat sahaja, bukan
API awam untuk memulakan proses atau menghantar gesaan. `AcpManager` dalaman
tidak secara automatik menjadi sandaran penyedia HTTP.

## Kontrak berdaftar

`config/cli-tools-manifest.json` ialah sumber kebenaran untuk binari pelancaran terbina dalam, hujah dan mod hujung belakang. Pendaftaran memperoleh takrifannya daripada manifes itu. Pengesanan dicache selama 60 saat.

- `acp`: kontrak Gemini melancarkan `gemini --acp`. Entri Antigravity CLI (`agy`) berasingan menyiasat `agy --version` dan melancarkan `agy acp`. Kedua-duanya menggunakan ACP JSON-RPC yang dibatasi baris baharu melalui TypeScript SDK rasmi.
- `stdio-adapter`: kontrak berdaftar lain mengekalkan penyesuai input baris baharu, stdout-output legasi. Tempoh terbiar keluaran dua saat menamatkan responsnya. Penyesuai ini tidak** bukan** sahkan sokongan ACP asli untuk CLIs tersebut.

Lihat dokumentasi pelancaran rasmi untuk [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) dan [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Pelanggan menggunakan [ACP SDK rasmi](https://github.com/agentclientprotocol/typescript-sdk) untuk permulaan, penciptaan sesi, permintaan segera, pemberitahuan dan pembatalan.

Takrif ejen tersuai kekal sebagai kontrak pelancaran yang dikawal oleh pentadbir. Mendaftarkan geran binari dan argumen yang memproses keistimewaan pelaksanaan setempat pengguna pelayan; pendaftaran bukan kotak pasir. Probe versi hanya menerima laksana berdaftar dan bendera versi yang diiktiraf.

## Pelancaran dalaman API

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

`spawn(agentId, options)` menyelesaikan boleh laku dan hujah daripada definisi berdaftar dan menerima `cwd` dan `env` sebagai pilihan pelancarannya. Kod aplikasi yang dipercayai boleh menghantar hujah ketiga yang berasingan dengan `httpMcpServers` dan panggilan balik kemas kini alat untuk sesi asli. Geran lalai kosong. Ejen mesti mengiklankan sokongan HTTP MCP sebelum ia menerima sebarang deskriptor pelayan dalam `session/new`. Pengurus menangkap geran semasa pelancaran dan menggunakan nilai yang sama untuk penciptaan sesi. pelancaran Antigravity menggunakan `--process-per-session` untuk geran sedemikian.

Kanak-kanak itu mewarisi sistem pengendalian, terminal, tempat dan senarai dibenarkan sijil yang sama seperti pelancar CLI. Rahsia Server/provider tidak disalin daripada persekitaran induk. Bukti kelayakan yang diperlukan oleh CLI yang dipilih mesti diluluskan secara eksplisit atau dibekalkan melalui pengesahan tempatan CLI itu sendiri. Kanak-kanak itu masih mempunyai kebenaran sistem fail pengguna tempatan dan boleh membaca konfigurasinya sendiri.

## Kitaran hayat asli dan had

1. Telurkan binari berdaftar, mulakan ACP, dan buat sesi yang berakar pada direktori kerja yang dipilih. Permulaan mempunyai had sepuluh saat.
2. Serahkan gesaan dan kumpulkan pemberitahuan teks untuk sesi itu sahaja. `sendPromptResult` mengembalikan teks yang ditangkap dan sebab yang dilaporkan dalam respons RPC gesaan asli. `sendPrompt` mengembalikan teks untuk kedua-dua hujung belakang.
3. Gunakan satu tarikh akhir segera, termasuk sebarang permulaan yang belum selesai; lalai ialah 120 saat. Gesaan serentak dalam proses yang sama ditolak.
4. Pada tamat masa asli, cuba `session/cancel` dan tamatkan proses. Tetingkap berhad 100 ms membolehkan pemberitahuan disiram sebelum penamatan.
5. Tutup keadaan pengangkutan dan alih keluar sesi apabila pemulaan gagal, sambungan ditutup, proses keluar atau pemanggil mematikannya.

Permintaan kebenaran alat ditolak. Tiada sistem fail atau keupayaan klien terminal diiklankan. Sekatan ini tidak mengotak pasir binari kanak-kanak itu sendiri atau menggantikan tetapan kebenaran CLI sendiri.

Kedua-dua teks asli dan stdout/stderr warisan mengekalkan paling banyak 1 MiB aksara, mengekalkan output terbaharu dengan notis pemangkasan. Rangka wayar asli individu dihadkan kepada 2 MiB bait sebelum menghuraikan SDK. Penampan ditetapkan semula setiap gesaan.

`kill(sessionId)` menghantar SIGTERM, kemudian SIGKILL selepas lima saat jika proses belum keluar. Tamat masa gesaan warisan mengeluarkan pendengar dan pemasa tetapi biarkan sesi tersedia untuk gesaan lain; pemanggil tetap bertanggungjawab untuk `kill()` atau `killAll()` apabila selesai.

## Peristiwa dan pemeriksaan

Pengurus mengeluarkan `stdout`, `stderr` dan `exit`, setiap satu dengan `sessionId`. `sessionError` melaporkan ralat pengangkutan yang telah dibersihkan. Acara `error` keserasian dipancarkan hanya apabila ia mempunyai pelanggan, jadi binari yang hilang tidak boleh menyebabkan ralat EventEmitter yang tidak dikendalikan.

Panggilan balik kemas kini alat pilihan memerhatikan pemberitahuan `tool_call` dan `tool_call_update` untuk giliran semasa sesi permulaan. Setiap kemas kini membawa panggilan alat ID dan mungkin termasuk data hasil atau ralat. Pekerja melakukan panggilan alat dan menerima hasilnya secara langsung. Anggap semua muatan yang diperhatikan sebagai data yang tidak dipercayai.

- `getSession(sessionId)` mengembalikan sesi terurus atau `undefined`.
- `getActiveSessions()` tidak termasuk sesi yang dihentikan atau dihentikan.
- `sendInput(sessionId, input)` hanya tersedia untuk penyesuai warisan langsung; ACP asli menolak input mentah untuk melindungi aliran JSON-RPCnya.
- `killAll()` menamatkan setiap sesi yang diuruskan oleh kejadian itu.

## Sempadan pengesahan

Lekapan berketentuan meliputi jabat tangan natif, output teks, keizinan yang ditolak,
pembatalan, gesaan serentak, kegagalan pemulaan, proses keluar, had output dan
pengasingan rahsia. Regresi penimbal/pendengar legasi sedia ada kekal diliputi.
Ujian ini tidak menunjukkan log masuk Gemini secara langsung atau inferens penyedia
yang berjaya; perkara tersebut memerlukan ujian ringkas yang dibenarkan secara
berasingan dalam persekitaran sasaran.

## Dokumentasi berkaitan

- [Protokol ejen](./AGENT_PROTOCOLS_GUIDE.md)
- [Kontrak pelancaran CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [Alat CLI](../reference/CLI-TOOLS.md)
- [Pelayan A2A](./A2A-SERVER.md)
- [Ejen awan](./CLOUD_AGENT.md)
