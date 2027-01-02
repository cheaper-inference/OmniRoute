# Remote Mode (Bahasa Melayu)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Jalankan `omniroute` CLI pada komputer riba anda manakala OmniRoute sendiri berjalan di tempat lain (a VPS, pelayan rumah, mesin lain pada Tailnet anda). Anda log masuk sekali dengan `omniroute connect`, dan sejak itu perintah CLI menyasarkan pelayan jauh — arahan yang sama, output yang sama, hanya dilaksanakan terhadap alat kawalan jauh. Beberapa hanya boleh bertindak pada mesin yang mereka jalankan: lihat [Perintah yang kekal pada mesin anda](#commands-that-stay-on-your-machine).

Tiada alat kedua untuk dipasang: mod jauh ialah `omniroute` CLI plus skop biasa** token akses** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Cara ia berfungsi

```
komputer riba anda                       OmniRoute jauh (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ CLI omniroute      │  POST /api/cli/connect  (kata laluan → token)     │
│  konteks: vps      │ ───────────────►  │ menghasilkan token akses      │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ setiap laluan pengurusan, skop │
│ menulis konfigurasi│ ◄───────────────  │ diperiksa mengikut skop token │
│ SECARA SETEMPAT    │                   └───────────────────────────────┘
└────────────────────┘
```

- **Konteks** menyimpan satu pelayan setiap satu (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` menukar pelayan aktif; `default` ialah setempat.
- **Token akses** (`oma_live_…`) membenarkan perintah pengurusan. Token ini
  berbeza daripada kunci API inferens (`sk-…`, digunakan untuk `/v1/chat/completions`).
- Hanya cincangan SHA-256 token disimpan pada pelayan. Teks biasa ditunjukkan
  **sekali sahaja**, ketika penciptaan.

---

## Menyambung

### Dengan kata laluan pengurusan (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Aliran kata laluan memerlukan satu** admin** token secara lalai (anda memegang kata laluan, jadi anda sudah mempunyai kawalan penuh). Downskop dengan `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Pilihan: `--port <p>` (apabila hos tiada), `--name <ctx>` (nama konteks), `--scope read|write|admin`. URL penuh dihormati apa adanya: `omniroute connect https://omni.example.com`.

Apabila pelayan telah mendayakan pengesahan dua faktor papan pemuka (Tetapan → Security), kata laluan sahaja ditolak: CLI kemudian meminta kod daripada apl pengesah (atau kod pemulihan). Hantarkannya ke hadapan dengan `--totp <code>` untuk kegunaan bukan interaktif.

Aliran kata laluan mengikut dasar log masuk papan pemuka. Apabila OIDC ialah satu-satunya laluan log masuk, atau log masuk kunci laluan sahaja dihidupkan, `omniroute connect` ditolak dengan `403` dengan cara yang sama log masuk kata laluan papan pemuka; dalam mod kunci laluan sahaja ia masih berfungsi daripada hos itu sendiri. Sebaliknya, gunakan token pra-jana (bahagian seterusnya).

### Dengan token yang telah dijana sebelumnya

Hasilkan token berskop dalam papan pemuka (atau dengan `omniroute tokens create`) dan tampalkannya — tanpa kata laluan diperlukan:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI mengesahkannya melalui `GET /api/cli/whoami` dan menyimpannya sebagai konteks aktif.

---

## Skop

Tiga peringkat, hierarki (`admin ⊃ write ⊃ read`):

| Skop    | boleh buat                                                                     |
| ------- | ------------------------------------------------------------------------------ |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`      |
| `write` | membaca**+** configure/apply — `setup-codex`, `config set`, kombo              |
| `admin` | menulis**+** urus — `tokens` CRUD, tambah pembekal, perkhidmatan, dasar, oauth |

Pelayan menyimpulkan skop yang diperlukan oleh setiap laluan daripada kaedah HTTP (`GET` → baca, mutasi → tulis) serta senarai dibenarkan pentadbir untuk permukaan sensitif (`/api/cli/tokens`, `/api/providers` dan `/api/provider-nodes` mutasi, `/api/oauth`, `/api/services`, …). Lihat [Pengesahan Pengurusan](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). Token dengan skop yang tidak mencukupi mendapat `403` dengan mesej yang jelas.

> Laluan yang menghasilkan proses (`/api/services/*`, `/api/mcp/*`, …) kekal** gelung balik sahaja** — token jauh tidak boleh sampai kepada mereka, tanpa mengira skop.

---

## Perintah yang kekal pada mesin anda

Perintah ini berfungsi pada pangkalan data, fail atau proses mesin yang mereka jalankan:

| Perintah                                                                                                                                                           | Untuk pelayan jauh, gunakan                                               |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` mencapainya untuk nod yang serasi) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                        |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                           |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                          |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                               |
| `status`                                                                                                                                                           | `health`                                                                  |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | arahan yang sama, pada mesin itu                                          |

Apabila anda menamakan pelayan jauh dengan `--context` atau `--base-url`, mereka berhenti, tidak mengubah apa-apa dan mencetak arahan untuk digunakan sebaliknya. Apabila ia hanya datang dari konteks aktif atau dari persekitaran, `keys add`, `keys list`, `keys remove` dan `providers rotate` berhenti juga; yang lain bertindak pada mesin anda dan berkata demikian.

`keys add`, `keys list`, `keys remove`, `providers rotate` dan perintah `combo` beralih kepada pangkalan data mesin anda hanya apabila sasarannya ialah pelayan mesin anda sendiri dan pelayan itu dimatikan. Tiga arahan `keys` juga melakukannya apabila pelayan itu tidak mempunyai laluan yang mereka perlukan. Pelayan mesin anda sendiri bermaksud alamat gelung balik pada `PORT` ( lalai `20128`), `DASHBOARD_PORT` atau `API_PORT`. Mana-mana port loopback lain mungkin merupakan terowong ke pelayan jauh, jadi ia dikira sebagai satu. Terowong pada salah satu port mesin anda sendiri tidak boleh dipisahkan: tutupnya sebelum anda menjalankan arahan ini.

Jika anda menukar `PORT` selepas menyimpan konteks, konteks `default` menyimpan port lama dan dikira sebagai pelayan jauh juga. Simpan konteks dengan port baharu dan tukar kepadanya:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Menyambungkan Antigravity pada pemasangan jauh

Antigravity menggunakan skrin persetujuan firstparty/nativeapp Google. Google hanya
mengeluarkan kod pengesahan apabila **ubah hala loopback**
(`http://127.0.0.1:<port>/callback`) **boleh dicapai daripada pelayar yang
meluluskan log masuk**. Pada pemasangan VPS jauh, loopback tersebut berada pada
pelayan, bukan pada mesin anda, maka skrin persetujuan **tergantung selama-lamanya dan
tidak pernah mengeluarkan kod** — kaedah sandaran biasa "tampal URL panggil balik" tidak
mempunyai apa-apa untuk ditampal. (Ini ialah kekangan daripada pihak Google: keadaan
tergantung yang sama berlaku dalam mana-mana proksi yang menggunakan klien desktop
Antigravity terbina dalam, bukan OmniRoute sahaja.)

Papan pemuka mengesan perkara ini sebelum anda tersekat: membuka **Providers → Antigravity →
Connect** daripada alamat bukan localhost akan menggantikan notis umum "salin URL panggil balik"
dengan dua penyelesaian di bawah, masing-masing dengan hos dan port anda yang telah diisi.
(Alamat LAN turut dikira — `192.168.x.x` bukan localhost bagi tujuan panggil balik ini.)

Terdapat dua cara yang disokong untuk menyambungkan Antigravity kepada OmniRoute jauh.

### Pilihan A — pembantu log masuk setempat (disyorkan)

Jalankan OAuth pada **komputer anda sendiri**, tempat `127.0.0.1` boleh dicapai. Pembantu
berkomunikasi terus dengan Google, maka proses persetujuan dapat diselesaikan di tempat
versi papan pemuka tidak dapat melakukannya.

**Jika anda sudah tersambung** (`omniroute connect <host>`), tiada apa-apa yang perlu
disalin — pembantu akan menghantar bukti kelayakan kepada pemasangan tersebut untuk anda:

```bash
# Pada mesin SETEMPAT anda (memerlukan Node.js + pelayar):
omniroute connect 192.168.0.15        # sekali sahaja — menjana token konteks dengan skop pentadbir
npx omniroute login antigravity
#   ↳ membuka persetujuan Google, menangkap panggil balik pada port loopback setempat,
#     menukarnya, dan menghantar bukti kelayakan melalui POST kepada konteks aktif:
#
#   Antigravity disambungkan pada http://192.168.0.15:20128 (sambungan abc123).
#   Tiada apa-apa untuk ditampal — anda boleh menutup terminal ini.
```

Penghantaran berlaku secara automatik apabila konteks aktif menghala ke mesin lain.
Paksa tindakan tersebut dengan `--push` / `--no-push`, atau sasarkan konteks tertentu
dengan `--context <name>`.

**Jika mesin anda tidak dapat mencapai VPS** (disekat tembok api, tiada SSH, meja kerja
diasingkan daripada rangkaian), pembantu masih berfungsi — ia hanya benar-benar
_memerlukan_ Google. Gunakan `--no-push`, atau biarkan sahaja penghantaran gagal: ia akan
kembali kepada mencetak blob dan bukannya membuang pengesahan yang telah anda selesaikan.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Kemudian, dalam papan pemuka **jauh**: **Providers → Antigravity → Connect**, dan tampal
blob `omniroute-cred-v1.…` ke dalam medan **Step 2** (ia menerima sama ada URL panggil
balik atau blob bukti kelayakan). OmniRoute menyahkodnya, menjalankan proses permulaan
Cloud Code pada pelayan, dan menyimpan sambungan secara berterusan.

> Blob tersebut mengandungi token segar semula — perlakukannya seperti kata laluan. Melalui
> kaedah penghantaran, ia dihantar sekali melalui sambungan konteks anda yang disahkan;
> melalui kaedah tampal, ia dihantar melalui sambungan papan pemuka anda. Dalam kedua-dua
> keadaan, ia disimpan dalam bentuk tersulit, dan penghantaran yang berjaya tidak akan
> mencetaknya pada terminal anda.

Bendera: `--no-browser` (cetak URL dan bukannya membukanya secara automatik), `--port <n>`
(tetapkan port loopback), `--timeout <ms>`, `--push` / `--no-push` (atasi penghantaran
automatik), `--context <name>` (sasarkan konteks tertentu).

### Pilihan B — terowong pemajuan setempat SSH

Jika anda mempunyai akses SSH kepada VPS, majukan port papan pemuka supaya panggil balik
loopback dapat dihalakan kembali ke pelayan melalui terowong:

```bash
# Pada mesin SETEMPAT anda:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# kemudian buka http://localhost:20128 dalam pelayar SETEMPAT anda dan sambungkan Antigravity
# seperti biasa — ubah hala 127.0.0.1:20128/callback kini mencapai VPS melalui SSH.
```

Oleh sebab anda mencapai papan pemuka sebagai `localhost:20128`, persetujuan Google
dapat diselesaikan dan panggil balik dihantar kepada pelayan melalui terowong yang sama —
blob tidak diperlukan. Pastikan terowong kekal terbuka sehingga sambungan dipaparkan
sebagai aktif.

Tidak seperti penyedia loopback tetap di bawah, **satu pemajuan sudah mencukupi** di sini:
panggil balik Antigravity menggunakan port papan pemuka itu sendiri, maka tiada port kedua
khusus penyedia yang perlu diterowongkan.

> Alternatif tanpa paparan sepenuhnya (tanpa pembantu, tanpa terowong) adalah dengan
> mengkonfigurasi bukti kelayakan web Google OAuth **anda sendiri** + URL asas awam;
> lihat pemboleh ubah persekitaran OAuth penyedia tersebut. Dua pilihan di atas tidak
> memerlukan persediaan Google tambahan.

---

## Menyambung Codex / Grok pada pemasangan jauh (penyedia gelung balik tetap)

Codex, xAI (`xai-oauth`) dan Grok CLI (`grok-cli`) daftar a** tetap** loopback `redirect_uri` dengan apl OAuth huluan mereka. OmniRoute tidak boleh mengubahnya — pembekal sentiasa menghantar penyemak imbas kembali ke alamat berkod keras yang sama:

| Pembekal    | Membetulkan panggilan balik yang dihalakan oleh pembekal |
| ----------- | -------------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`                    |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                        |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                        |

`localhost` ada maksudnya** mesin yang menjalankan penyemak imbas** , sementara pelayan panggil balik PKCE OmniRoute mendengar pada** pelayan** gelung balik. Buka papan pemuka pada alamat LAN seperti `http://192.168.0.15:20128` dan kedua-duanya tidak pernah bertemu: kod kebenaran dihantar ke `localhost:1455` komputer riba anda sendiri, di mana tiada apa-apa yang mendengar dan pembekal gagal log masuk tanpa menimbulkan ralat.

Papan pemuka mengesan ini sebelum membuka pop timbul dan menunjukkan arahan terowong dan bukannya membiarkan log masuk gagal secara senyap (#8046).

### Betulkan — ke hadapan** kedua-duanya** pelabuhan

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Dua ke hadapan diperlukan, dan penghantaran hanya satu masih gagal:

- **`20128`** (port papan pemuka) menjadikan asal benar-localhost, yang menjadikan OmniRoute memulakan pelayan panggil balik PKCE sama sekali — asal LAN tidak pernah sampai ke cawangan itu.
- **`1455`** (port panggilan balik tetap pembekal) ialah tempat penyemak imbas dihantar semula; ia perlu terowong melalui gelung balik pelayan.

Tukar `1455` untuk `56121`/`56122` apabila menyambungkan xAI atau Grok CLI, dan `20128` untuk port papan pemuka sebenar anda. Pastikan terowong terbuka sehingga sambungan ditunjukkan sebagai aktif.

> **Tiada akses SSH ?** Codex dan Grok CLI juga menerima token yang ditampal — the** Tampal Kekunci API** /** Import auth.json** tab pada dialog sambung. Laluan itu tidak mempunyai panggilan balik gelung balik, jadi ia berfungsi dari mana-mana asal. Codex juga menerima token akses kosong atau gumpalan sesi `~/.codex/auth.json`. Token akses peribadi Codex legap (`at-...`) masuk ke dalam** Token akses** tab. Akaun disemak sebelum token disimpan. Token mempunyai jangka hayat yang terhad dan harus diputar, walaupun apabila pengeluar tidak menawarkan tamat tempoh. Memadam sambungan tempatan tidak membatalkan token huluan. Batalkan pada <https://chatgpt.com/admin/access-tokens>. Ini ialah keserasian dengan bukti kelayakan rasmi untuk penempatan peribadi yang dipercayai, bukan pengesahan. Halaman token akses khusus pada masa ini menerangkan ruang kerja Perniagaan dan Perusahaan; dokumen pengesahan Codex generik masih menerangkan Perusahaan.

---

## Menguruskan token

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ cetak rahsia SEKALI SAHAJA — salin sekarang
omniroute tokens list                 # ditutup: id, nama, skop, awalan, status, tarikh tamat
omniroute tokens revoke <id|prefix>   # batalkan serta-merta
omniroute tokens scopes               # terangkan tiga skop
```

Arahan `tokens` memerlukan kelayakan **admin**. Anda juga boleh menguruskan token dalam papan pemuka di bawah **Tetapan → Token Akses** (cipta, batalkan, salin sekali).

Token tidak sekali-kali boleh dicipta dengan keistimewaan yang lebih besar daripada yang dipegang oleh pencipta. Token `admin` hanya boleh dicipta oleh operator — sesi papan pemuka, CLI tempatan pada pelayan itu sendiri, atau `omniroute connect` dengan kata laluan. Kelayakan mesin (token akses `admin`, atau kunci API dengan skop `manage`/`admin`) hanya boleh mencipta token `write` dan `read`; jika meminta `--scope admin`, ia menerima `403`. Melumpuhkan log masuk tidak membuka penciptaan: token akses bagi mana-mana skop ialah kelayakan yang diterima oleh laluan yang sentiasa disahkan, jadi panggilan tanpa nama menerima `401` pada mana-mana skop.

---

## Mengkonfigurasi CLI pengekodan daripada katalog jauh

`omniroute configure` membaca** pelayan aktif** katalog model langsung dan menulis konfigurasi pada** awak** mesin.

```bash
omniroute configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ Wrote ~/.codex/glm52.config.toml
#   Use it:  codex --profile glm52

# non-interactive
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# keep a frequently used model at the top of the interactive picker
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Pemilih hanya menyimpan model IDs (tidak pernah URLs atau bukti kelayakan) dalam fail `model-preferences.json` setempat, diskop mengikut konteks dan sasaran CLI. Kegemaran ditunjukkan sebelum pilihan terkini; gunakan `--unfavorite` untuk mengalih keluar model yang dipilih daripada senarai context/target itu.

Profil bertulis merujuk kekunci inferens oleh env var (`OMNIROUTE_API_KEY`) — rahsia tidak pernah ditulis ke cakera. Untuk persediaan Codex asas sekali (blok `[model_providers.omniroute]` ), lihat [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Melancarkan CLI terhadap alat kawalan jauh (tiada konfigurasi ditulis)

`omniroute run <target>` juga menghormati konteks aktif: URL pangkalan jauh dan kelayakan konteks disuntik ke dalam proses yang dihasilkan sahaja.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Sasaran: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (sumber tunggal: `bin/cli/cli-manifest.mjs`). Qwen dan Gemini dijalankan dengan rumah terpencil sementara yang dialih keluar semasa keluar, jadi pelancaran tidak pernah menyentuh — atau bocor ke dalam — konfigurasi alat peribadi anda.

### Perintah persediaan per-CLI

Setiap CLI yang disokong mempunyai arahan persediaan sedar jauh (semua menghormati konteks aktif, atau `--remote <url> --api-key <key>`). Alat memerlukan kunci API, kerana token akses bukan untuk model. Perintah yang menyimpan kunci dalam tetapan alat mengambil yang pertama daripada ini yang wujud: `--api-key`, kekunci API disimpan dalam konteks, `OMNIROUTE_API_KEY`.

| CLI         | Perintah                   | Apa yang ditulisnya                                                                                                                                                                   |
| ----------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | profil `~/.codex/<name>.config.toml` (setiap model)                                                                                                                                   |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (setiap model)                                                                                                                              |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — pembekal yang serasi openai `omniroute` dengan setiap model katalog (jalankan `opencode -m omniroute/<model>`)                                   |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` ( mod CLI ) + mencetak tetapan sambungan Kod VS untuk ditampal (serasi OpenAI, Base URL** tanpa** `/v1`)                                   |
| Kod Kilo    | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Kod tetapan `kilocode.*` — OpenAI-compatible, Base URL** dengan** `/v1`                                                                    |
| teruskan    | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** dengan** `/v1`, kunci melalui `${{ secrets.OMNIROUTE_API_KEY }}`                           |
| Cursor      | `omniroute setup-cursor`   | mencetak langkah dalam apl (Tetapan → Models → Override OpenAI Base URL** dengan** `/v1` + model + kunci). konfigurasi Cursor ialah panel sembang SQLite — legap sahaja               |
| Kod Roo     | `omniroute setup-roo`      | menulis Roo import JSON (`~/.omniroute/roo-settings.json`) + set `roo-cline.autoImportSettingsPath` + mencetak langkah UI (Serasi OpenAI, Base URL** dengan** `/v1`)                  |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat`, `base_url`** dengan** `/v1`, kunci melalui `$OMNIROUTE_API_KEY`                                                                       |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** dengan** `/v1`, kunci dibaca oleh Zed daripada `$OMNIROUTE_API_KEY` (tidak pernah ditulis) |
| Angsa       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** tanpa** `/v1` + `GOOSE_MODEL`) + env recipe                                                                  |
| Penolong    | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** tanpa** `/v1` + `model: openai/<id>`) + env recipe (`aider --message --yes`)                                                                 |
| Kod Qwen    | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` masukan + `OMNIROUTE_API_KEY` dalam `~/.qwen/.env`                                                                                 |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode pun ada yang lebih kaya** pemalam** penyepaduan: `omniroute setup opencode` (kini sedar jauh melalui `--remote`) memasang `@omniroute/opencode-plugin`. `setup-opencode` ialah alternatif serasi openai yang ringan. Kunci API dirujuk melalui `{env:OMNIROUTE_API_KEY}` — tidak pernah ditulis ke cakera.
>
> Pada OpenCode v2, gunakan `@omniroute/opencode-plugin-v2` sebaliknya: katalog yang sama, kontrak pemuat berbeza. Ia membaca kunci dari stor bukti kelayakan OpenCode sendiri apabila penyepaduan disambungkan, jadi get laluan jauh tidak memerlukan kunci dalam `opencode.json` sama sekali.

---

## Menguruskan konteks (bertukar antara pelayan)

A** konteks** ialah pelayan yang disimpan (skop + kelayakan baseUrl + ). `omniroute connect` mencipta satu dan menjadikannya aktif; sejak itu arahan menyasarkannya. Urus dan tukar antara mereka dengan `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Tukar pelayan** perintah — mengikut konteks aktif, kecuali [yang kekal pada mesin anda](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Pilih pelayan satu arahan** tanpa bertukar. `--context` menamakan pelayan yang disimpan, `--base-url` mengambil sebarang alamat, dan `--api-key` ialah kunci untuk dihantar. Mereka bekerja sebelum dan selepas arahan:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- Urutannya ialah: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, konteks aktif. `launch`, `launch-codex`, `fcc-claude` dan perintah `setup-*` tidak membaca `OMNIROUTE_BASE_URL`. Dalam perintah yang juga mempunyai `--port`, `--base-url` dan `--context` menang atasnya.
- Kelayakan konteks hanya diberikan kepada pelayan konteks tersebut.
- Nilai kosong dan konteks yang tidak disimpan adalah ralat dan tiada permintaan dihantar.
- Perintah yang menghantar perubahan kepada pelayan lain, atau meminta anda mengesahkannya, mula-mula mencetak alamat pada stderr: `Server: https://staging.example.com:20128`. `--quiet` menyembunyikannya.
- Beberapa arahan menggunakan salah satu daripada nama ini untuk sesuatu yang lain. Selepas `nodes add`, `--base-url` ialah alamat nod; selepas `cost`, `--api-key` hanya menunjukkan kunci dengan nama atau id itu. Sebelum arahan, kedua-duanya masih memilih pelayan dan kunci.

**Tambahkan konteks secara manual** (bukan `connect`), periksa atau namakan semula:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Alih keluar konteks** — menggesa untuk pengesahan; lulus `--yes` untuk melangkaunya (diperlukan untuk skrip / cangkerang bukan interaktif, yang sebaliknya menolak dengan selamat):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) tidak boleh dialih keluar. Mengalih keluar konteks aktif akan kembali kepada `default`. Petua: mengalih keluar konteks hanya menggugurkan** tempatan** kelayakan yang disimpan — membatalkan token pada pelayan dengan `omniroute tokens revoke <id>` untuk benar-benar membunuh akses.

**Eksport / import** konteks (cth untuk mengalihkannya antara mesin). Eksport meninggalkan bukti kelayakan secara lalai, termasuk bukti kelayakan yang disimpan oleh sandaran fail. Gunakan `--include-secrets` secara eksplisit apabila sandaran galas kelayakan mudah alih diperlukan:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` menyelesaikan rujukan rantai kunci sebelum mengeksport dan gagal jika mana-mana bukti kelayakan yang dirujuk tidak boleh dibaca. `--no-secrets` sentiasa diutamakan. Fail eksport ditulis secara atom dengan mod `0600`. Anggap eksport rahsia yang jelas sebagai bahan rahsia. Pada sistem tanpa kepala tanpa rantai kunci OS yang boleh digunakan, CLI kembali kepada `config.json` dengan mod `0600` dan mencetak amaran sekali; eksport lalai kekal disunting dalam mod ini.

---

## Semakan menyeluruh ringkas

Kitaran hayat yang boleh disalin dan ditampal untuk mengesahkan persediaan jauh dari awal — sambungkan, jana
token berskop, halakan perintah, tukar kembali dan hapuskan persediaan. Gantikan
`192.168.0.15` dengan hos/IP pelayan anda (Tailscale, LAN atau URL
`https://…` awam).

```bash
# 1. Sambungkan (kata laluan → token pentadbir, disimpan sebagai konteks yang menjadi aktif)
omniroute connect 192.168.0.15                 # atau: --key oma_live_xxxx  (tanpa kata laluan)
omniroute contexts current                     # menunjukkan pelayan jauh + skop

# 2. Gunakannya — perintah pengurusan kini dijalankan terhadap pelayan jauh
omniroute tokens create --name laptop --scope read   # jana token dengan skop lebih terhad
omniroute tokens list                                 # senarai bertopeng, daripada pelayan jauh

# 3. Bertukar pergi dan balik
omniroute contexts use default                 # → setempat
omniroute contexts use 192-168-0-15            # → jauh semula (nama daripada `contexts list`)

# 4. Hapuskan persediaan. PERHATIAN: `contexts remove` hanya memadamkan kelayakan SETEMPAT —
#    ia TIDAK membatalkan token pada pelayan. Batalkan pada bahagian pelayan terlebih dahulu jika anda
#    benar-benar mahu menamatkan akses.
omniroute tokens revoke <id|prefix>            # menamatkan akses pada pelayan
omniroute contexts remove 192-168-0-15 --yes   # buang konteks setempat (walaupun aktif → kembali kepada default), tanpa gesaan
```

> `--yes` menjadikan `contexts remove` bukan interaktif (diperlukan dalam skrip/CI; tanpanya,
> shell bukan interaktif akan menolak dengan selamat dan bukannya tergantung). Mengalih keluar konteks
> **aktif** akan kembali kepada `default` secara automatik.

---

## Nota keselamatan

- Teks biasa token dipaparkan sekali sahaja; hanya cincangan SHA-256 disimpan secara berterusan (sama seperti kunci API).
- `omniroute connect` menggunakan semula sekatan percubaan log masuk secara paksaan + pengelogan audit.
- Utamakan HTTPS atau Tailnet untuk pengangkutan; hos tanpa protokol ditetapkan secara lalai kepada `http://`
  untuk kemudahan LAN/Tailscale — berikan URL `https://…` penuh untuk TLS.
- Fail konteks setempat yang diutamakan ialah `~/.omniroute/config.json` (`chmod 600`)
  yang hanya mengandungi `credentialRef`; token itu sendiri disimpan dalam rantai
  kunci OS (`keytar`) dan tidak pernah dicetak dalam log. Pemasangan tanpa paparan yang tidak mempunyai
  rantai kunci natif yang berfungsi menggunakan fail `0600` yang sama sebagai pilihan sandaran eksplisit dan
  mengeluarkan amaran sekali. Gunakan `omniroute contexts migrate --yes` selepas memasang
  bahagian belakang rantai kunci.

---

## Titik akhir API (rujukan)

| Kaedah | Laluan                | Pengesahan                       | Skop                             |
| ------ | --------------------- | -------------------------------- | -------------------------------- |
| POST   | `/api/cli/connect`    | kata laluan; 2FA jika dihidupkan | — (awam, dilindungi kata laluan) |
| GET    | `/api/cli/whoami`     | token akses                      | baca                             |
| GET    | `/api/cli/tokens`     | token akses                      | pentadbir                        |
| POST   | `/api/cli/tokens`     | token akses                      | pentadbir                        |
| DELETE | `/api/cli/tokens/:id` | token akses                      | pentadbir                        |

Lihat [openapi.yaml](../openapi.yaml) untuk skema penuh.
