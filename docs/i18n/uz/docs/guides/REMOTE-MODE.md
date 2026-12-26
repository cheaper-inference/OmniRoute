# Remote Mode (Oʻzbekcha)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Noutbukingizda `omniroute` CLI ni ishga tushiring, OmniRoute esa boshqa joyda ( VPS, uy serveri, Tailnet-dagi boshqa mashina) ishlaydi. Siz bir marta `omniroute connect` bilan tizimga kirasiz va bundan buyon CLI buyruqlari o'sha masofaviy serverga — bir xil buyruqlar, bir xil chiqish, faqat masofadan boshqarish pultiga qarshi amalga oshiriladi. Ba'zilar faqat o'zlari ishlaydigan mashinada harakat qilishlari mumkin: [Mashinangizda qoladigan buyruqlar ga](#commands-that-stay-on-your-machine) qarang.

O'rnatish uchun ikkinchi vosita yo'q: masofaviy rejim oddiy `omniroute` CLI plus ko'lamli** kirish tokenlari** .

```bash
npm install -g omniroute                 # the normal CLI
omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Bu qanday ishlaydi

```
noutbukingiz                            masofaviy OmniRoute (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute CLI      │  POST /api/cli/connect  (parol → token)            │
│  context: vps      │ ───────────────►  │ qamrovli kirish tokenini       │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ yaratadi; har bir boshqaruv     │
│ konfiguratsiyalarni│ ◄───────────────  │ yoʻnalishi token qamroviga     │
│ MAHALLIY yozadi    │                   │ muvofiq tekshiriladi            │
└────────────────────┘                   └───────────────────────────────┘
```

- **Kontekstlar** har biri bittadan serverni saqlaydi (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` faol serverni almashtiradi; `default` mahalliy serverdir.
- **Kirish tokenlari** (`oma_live_…`) boshqaruv buyruqlariga ruxsat beradi. Ular
  inference API kalitlaridan (`sk-…`, `/v1/chat/completions` uchun ishlatiladi) farq qiladi.
- Tokenning faqat SHA-256 xeshi server tomonida saqlanadi. Ochiq matn
  **faqat bir marta**, yaratilish vaqtida koʻrsatiladi.

---

## Ulanmoqda

### Boshqaruv paroli bilan (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Parol oqimi mints an** admin** sukut bo'yicha token (siz parolni ushlab turasiz, shuning uchun siz allaqachon to'liq nazoratga egasiz). `--scope` bilan pastga qarash:

```bash
omniroute connect 192.168.0.15 --scope write
```

Variantlar: `--port <p>` (xostda hech kim bo'lmasa), `--name <ctx>` (kontekst nomi), `--scope read|write|admin`. To'liq URL avvalgidek hurmat qilinadi: `omniroute connect https://omni.example.com`.

Agar serverda asboblar panelida ikki faktorli autentifikatsiya yoqilgan bo'lsa (Settings → Security), parolning o'zi rad etiladi: keyin CLI autentifikatsiya dasturidan kodni (yoki tiklash kodini) so'raydi. Interaktiv bo'lmagan foydalanish uchun uni `--totp <code>` bilan oldinga o'tkazing.

Parol oqimi boshqaruv panelidagi kirish siyosatiga amal qiladi. Agar OIDC yagona tizimga kirish yoʻli boʻlsa yoki faqat kalit yordamida login yoqilgan boʻlsa, `omniroute connect` `403` bilan xuddi asboblar panelidagi parolga kirish kabi rad etiladi; faqat kalit rejimida u hali ham xostning o'zidan ishlaydi. Buning o'rniga oldindan yaratilgan tokendan foydalaning (keyingi bo'lim).

### Oldindan yaratilgan token bilan

Boshqaruv panelida (yoki `omniroute tokens create` bilan) miqyosli token yarating va uni — parol talab qilmasdan joylashtiring:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI uni `GET /api/cli/whoami` orqali tasdiqlaydi va uni faol kontekst sifatida saqlaydi.

---

## Qo'llash sohalari

Uch daraja, ierarxik (`admin ⊃ write ⊃ read`):

| Qo'llash doirasi | qila oladi                                                                               |
| ---------------- | ---------------------------------------------------------------------------------------- |
| `read`           | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`                |
| `write`          | o'qing**+** configure/apply — `setup-codex`, `config set`, kombinatsiyalar               |
| `admin`          | yozish**+** — `tokens` CRUD boshqaring, provayderlar, xizmatlar, siyosat, oauth qo‘shing |

Server HTTP usulidan (`GET` → o‘qish, mutatsiyalar → yozish) hamda sezgir yuzalar (`/api/cli/tokens`, `/api/providers` mutatsiyalari, `/api/oauth`, `/api/services`, …) uchun administrator ruxsatnomalari ro‘yxatidan har bir marshrut talab qiladigan qamrovni aniqlaydi. Miqdori yetarli boʻlmagan token aniq xabar bilan `403` oladi.

> Jarayonlarni keltirib chiqaradigan marshrutlar (`/api/services/*`, `/api/mcp/*`, …) qoladi** faqat orqaga qaytish uchun** — masofaviy token, qamrovidan qat'i nazar, ularga hech qachon erisha olmaydi.

---

## Mashinangizda qoladigan buyruqlar

Ushbu buyruqlar ma'lumotlar bazasida, fayllarda yoki ular ishlaydigan mashina jarayonlarida ishlaydi:

| Buyruq                                                                                                                                                   | Masofaviy server uchun foydalaning                                                 |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                      | `providers add <provider>` (`keys add` mos keladigan tugun uchun unga etib boradi) |
| `keys list`, `providers list`                                                                                                                            | `providers status`                                                                 |
| `keys remove`                                                                                                                                            | `providers remove <connection>`                                                    |
| `providers rotate`                                                                                                                                       | `providers edit <connection> --credential-stdin`                                   |
| `providers test`, `providers test-all`                                                                                                                   | `test <connection>`, `test --all-providers`                                        |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | Xuddi shu buyruq, o'sha mashinada                                                  |

Masofaviy serverni `--context` yoki `--base-url` bilan nomlaganingizda, ular to'xtaydi, hech narsani o'zgartirmaydi va o'rniga foydalanish uchun buyruqni chop etmaydi. U faqat faol kontekstdan yoki muhitdan kelganda, `keys add`, `keys list`, `keys remove` va `providers rotate` ham to'xtaydi; boshqalar sizning mashinangizda ishlaydi va shunday deyishadi.

`keys add`, `keys list`, `keys remove`, `providers rotate` va `combo` buyruqlari mashinangizning maʼlumotlar bazasiga faqat maqsad mashinangizning shaxsiy serveri boʻlsa va u server oʻchirilgan boʻlsa oʻtadi. Uchta `keys` buyrug'i serverda kerakli marshrutga ega bo'lmaganda ham buni amalga oshiradi. Mashinangizning o'z serveri `PORT` (standart `20128`), `DASHBOARD_PORT` yoki `API_PORT` dagi qayta tiklash manzilini bildiradi. Har qanday boshqa orqaga qaytish porti uzoq serverga tunnel bo'lishi mumkin, shuning uchun u bitta hisoblanadi. Mashinangizning o'z portlaridan biridagi tunnelni ajratib bo'lmaydi: ushbu buyruqlarni bajarishdan oldin uni yoping.

Agar kontekstni saqlaganingizdan so'ng `PORT` o'zgartirsangiz, `default` konteksti eski portni saqlab qoladi va uzoq server sifatida ham hisoblanadi. Yangi port bilan kontekstni saqlang va unga o'ting:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Antigravity’ni masofaviy o‘rnatmaga ulash

Antigravity Google’ning firstparty/nativeapp rozilik ekranidan foydalanadi. Google
avtorizatsiya kodini faqat **qayta yo‘naltiruvchi loopback manzil**
(`http://127.0.0.1:<port>/callback`) **kirishni tasdiqlayotgan brauzerdan
ochiq bo‘lganda** beradi. Masofaviy VPS o‘rnatmasida bu loopback sizning
kompyuteringizda emas, serverda joylashadi, shu sababli rozilik ekrani **abadiy
qotib qoladi va hech qachon kod bermaydi** — odatiy «callback URL manzilini
joylashtirish» muqobil usulida joylashtirish uchun hech narsa bo‘lmaydi. (Bu
Google tomonidagi cheklov: xuddi shunday qotib qolish holati faqat OmniRoute’da
emas, balki o‘rnatilgan Antigravity ish stoli mijozidan foydalanadigan har qanday
proksida yuz beradi.)

Boshqaruv paneli buni muammoga duch kelishingizdan oldin aniqlaydi: localhost
bo‘lmagan manzildan **Providers → Antigravity → Connect** sahifasini ochsangiz,
«callback URL manzilini nusxalash» haqidagi umumiy bildirishnoma quyidagi ikkita
yechim bilan almashtiriladi va ularning har birida host hamda portingiz oldindan
to‘ldirilgan bo‘ladi. (LAN manzili ham shunday hisoblanadi — ushbu callback nuqtayi
nazaridan `192.168.x.x` localhost emas.)

Antigravity’ni masofaviy OmniRoute’ga ulashning qo‘llab-quvvatlanadigan ikkita usuli
mavjud.

### A variant — mahalliy kirish yordamchisi (tavsiya etiladi)

OAuth jarayonini `127.0.0.1` ochiq bo‘lgan **o‘z kompyuteringizda** ishga tushiring.
Yordamchi Google bilan bevosita aloqa qiladi, shu sababli rozilik jarayoni boshqaruv
panelidagi versiya yakunlay olmaydigan joyda muvaffaqiyatli tugaydi.

**Agar allaqachon ulangan bo‘lsangiz** (`omniroute connect <host>`), hech narsani
nusxalashingiz shart emas — yordamchi hisob ma’lumotini o‘sha o‘rnatmaga o‘zi
yetkazadi:

```bash
# MAHALLIY kompyuteringizda (Node.js va brauzer kerak):
omniroute connect 192.168.0.15        # bir marta — administrator doirasidagi kontekst tokenini yaratadi
npx omniroute login antigravity
#   ↳ Google rozilik sahifasini ochadi, callback’ni mahalliy loopback portida qabul qiladi,
#     uni almashtiradi va hisob ma’lumotini faol kontekstga POST orqali yuboradi:
#
#   Antigravity http://192.168.0.15:20128 manzilida ulandi (ulanish abc123).
#   Hech narsani joylashtirish shart emas — bu terminalni yopishingiz mumkin.
```

Faol kontekst boshqa kompyuterga yo‘naltirilganida yuborish avtomatik ravishda
amalga oshadi. Uni istalgan yo‘nalishda `--push` / `--no-push` yordamida majburan
belgilang yoki `--context <name>` orqali muayyan kontekstni ko‘rsating.

**Agar kompyuteringiz VPS’ga ulana olmasa** (fayervol bilan to‘silgan, SSH yo‘q yoki
tarmoqdan uzilgan ish joyi), yordamchi baribir ishlaydi — unga faqat Google
_kerak_. `--no-push` parametridan foydalaning yoki yuborish muvaffaqiyatsiz
tugashiga yo‘l qo‘ying: u siz yakunlagan avtorizatsiyani bekor qilish o‘rniga blob’ni
chiqarishga qaytadi.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Keyin **masofaviy** boshqaruv panelida **Providers → Antigravity → Connect**
bo‘limiga o‘ting va `omniroute-cred-v1.…` blob’ini **Step 2** maydoniga joylashtiring
(u callback URL manzilini ham, hisob ma’lumotlari blob’ini ham qabul qiladi).
OmniRoute uni dekodlaydi, Cloud Code dastlabki sozlash jarayonini server tomonida
bajaradi va ulanishni saqlab qoladi.

> Blob yangilash tokenini o‘z ichiga oladi — unga parol kabi munosabatda bo‘ling.
> Yuborish usulida u kontekstingizning autentifikatsiyalangan ulanishi orqali bir
> marta yuboriladi; joylashtirish usulida esa boshqaruv panelingiz ulanishi orqali
> yuboriladi. Har ikki holatda ham u saqlash vaqtida shifrlanadi va muvaffaqiyatli
> yuborilganda terminalingizda hech qachon ko‘rsatilmaydi.

Bayroqlar: `--no-browser` (avtomatik ochish o‘rniga URL manzilini chiqarish),
`--port <n>` (loopback portini belgilash), `--timeout <ms>`, `--push` /
`--no-push` (avtomatik yetkazib berish sozlamasini bekor qilish),
`--context <name>` (muayyan kontekstni tanlash).

### B variant — SSH local-forward tunneli

Agar VPS’ga SSH orqali kirish huquqingiz bo‘lsa, loopback callback tunnel orqali
serverga qaytib yo‘naltirilishi uchun boshqaruv paneli portini uzating:

```bash
# MAHALLIY kompyuteringizda:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# keyin MAHALLIY brauzeringizda http://localhost:20128 manzilini oching va Antigravity’ni
# odatdagidek ulang — endi 127.0.0.1:20128/callback qayta yo‘naltirishi VPS’ga SSH orqali yetib boradi.
```

Boshqaruv paneliga `localhost:20128` orqali kirganingiz sababli Google rozilik
jarayoni yakunlanadi va callback xuddi shu tunnel orqali serverga yetkaziladi —
blob kerak emas. Ulanish faol holatda ko‘rsatilguncha tunnelni ochiq saqlang.

Quyidagi qat’iy loopback’li provayderlardan farqli ravishda, bu yerda **bitta port
uzatishning o‘zi yetarli**: Antigravity callback boshqaruv panelining o‘z portidan
o‘tadi, shuning uchun provayderga xos ikkinchi portni tunnel orqali uzatish shart
emas.

> To‘liq brauzersiz muqobil usul sifatida (yordamchisiz va tunnelsiz) **o‘zingizning**
> Google OAuth veb hisob ma’lumotlaringizni hamda ommaviy asosiy URL manzilini
> sozlashingiz mumkin; provayderning OAuth muhit o‘zgaruvchilariga qarang.
> Yuqoridagi ikki variant Google’da hech qanday qo‘shimcha sozlashni talab qilmaydi.

---

## Codex / Grok masofaviy o'rnatishda ulash (qat'iy orqaga qaytish provayderlari)

Codex, xAI (`xai-oauth`) va Grok CLI (`grok-cli`) registr a** belgilangan** o'zlarining yuqori oqim OAuth ilovasi bilan orqaga qaytish `redirect_uri`. OmniRoute uni o'zgartira olmaydi — provayder har doim brauzerni bir xil qattiq kodlangan manzilga yuboradi:

| Provayder   | Provayder qayta yo'naltiradigan sobit qayta qo'ng'iroq |
| ----------- | ------------------------------------------------------ |
| `codex`     | `http://localhost:1455/auth/callback`                  |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                      |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                      |

`localhost` degani** brauzerda ishlaydigan mashina** , OmniRoute ning PKCE qayta qo'ng'iroq serveri esa tinglaydi** serverlar** orqaga qaytish. Boshqaruv panelini `http://192.168.0.15:20128` kabi LAN manzilida oching va ikkalasi hech qachon uchrashmaydi: avtorizatsiya kodi shaxsiy noutbukingiz `localhost:1455` ga yetkaziladi, u erda hech narsa eshitmaydi va provayder xatolikka yo'l qo'ymasdan tizimga kira olmaydi.

Boshqaruv paneli buni qalqib chiquvchi oynani ochishdan oldin aniqlaydi va tizimga kirishni jimgina bajarmaslik o'rniga tunnel buyrug'ini ko'rsatadi (#8046).

### — oldinga tuzating** ikkalasi ham** portlar

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Ikkita forvard talab qilinadi va faqat bittasini yo'naltirish hali ham muvaffaqiyatsiz tugadi:

- **`20128`** (boshqaruv paneli porti) originalni true-localhost qiladi, bu esa OmniRoute PKCE qayta qo'ng'iroq qilish serverini umuman ishga tushirishga majbur qiladi — LAN kelib chiqishi hech qachon bu filialga etib bormaydi.
- **`1455`** (provayderning sobit qayta qo'ng'iroq porti) - brauzer qayta yuboriladigan joy; u serverning orqaga qaytishiga tunnel o'tishi kerak.

xAI yoki Grok CLI ni ulashda `1455` `56121`/`56122` ga almashtiring va `20128` haqiqiy boshqaruv paneli portiga almashtiring. Ulanish faol bo'lmaguncha tunnelni ochiq tuting.

> **SSH ruxsati yo'qmi?** Codex va Grok CLI ham — the yopishtirilgan tokenni qabul qiladi** API kalitini joylashtiring** /** Import auth.json** ulanish dialog oynasidagi yorliq. Bu yo'lda qayta qo'ng'iroq yo'q, shuning uchun u har qanday manbadan ishlaydi. Codex qo'shimcha ravishda ochiq kirish tokenini yoki `~/.codex/auth.json` sessiya blokini qabul qiladi. Shaffof Codex shaxsiy kirish tokeni (`at-...`) ichiga kiradi** Kirish belgisi** tab. Tokenni saqlashdan oldin hisob tekshiriladi. Token cheklangan umrga ega va hatto emitent amal qilish muddatini taklif qilmasa ham aylantirilishi kerak. Mahalliy ulanishni o'chirish yuqori oqim tokenini bekor qilmaydi. Buni https://chatgpt.com/admin/access-tokens. da bekor qiling Bu tasdiq emas, balki ishonchli shaxsiy joylashtirish uchun rasmiy hisob ma'lumotlari bilan mos keladi. Maxsus kirish token sahifasi hozirda Biznes va Korxona ish joylarini tavsiflaydi; umumiy Codex autentifikatsiya hujjatlari hali ham Enterprise-ni tavsiflaydi.

---

## Tokenlarni boshqarish

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ sirni FAQAT BIR MARTA chop etadi — hozir nusxalang
omniroute tokens list                 # maskalangan: identifikator, nom, doira, prefiks, holat, muddat
omniroute tokens revoke <id|prefix>   # darhol bekor qiladi
omniroute tokens scopes               # uchta doirani tushuntiradi
```

`tokens` buyruqlari **admin** hisob ma’lumotini talab qiladi. Tokenlarni boshqaruv panelida **Sozlamalar → Kirish tokenlari** bo‘limida ham boshqarishingiz mumkin (yaratish, bekor qilish, bir martalik nusxalash).

Token hech qachon yaratuvchisi egalagandan ko‘proq imtiyoz bilan chiqarilmaydi. `admin` tokenni faqat operator yaratishi mumkin: boshqaruv paneli seansi, serverning o‘zidagi mahalliy CLI yoki `omniroute connect` parol bilan. Mashina hisob ma’lumotlari (`admin` kirish tokeni yoki `manage`/`admin` doirali API kaliti) faqat `write` va `read` tokenlarini chiqarishi mumkin; ulardan `--scope admin` so‘ralsa, `403` qaytadi. Kirishni o‘chirish tokenlarni chiqarishni ochmaydi: istalgan doiradagi kirish tokeni doimo autentifikatsiyalangan marshrutlar qabul qiladigan hisob ma’lumotidir, shuning uchun anonim chaqiruv istalgan doirada `401` oladi.

---

## Masofaviy katalogdan kodlash CLI’sini sozlash

`omniroute configure` **faol serverning** jonli model katalogini o‘qiydi va **sizning** kompyuteringizda konfiguratsiya yozadi.

```bash
omniroute configure codex
#   Provayderlar: glm, kmc, ollamacloud, opencode-go, …
#   Provayder: glm
#   Model identifikatori: glm/glm-5.2
#   ✔ Yozildi: ~/.codex/glm52.config.toml
#   Foydalanish:  codex --profile glm52

# interaktiv bo‘lmagan rejim
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# tez-tez ishlatiladigan modelni interaktiv tanlovchining yuqorisida saqlang
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Tanlovchi mahalliy `model-preferences.json` faylida faqat model identifikatorlarini (hech qachon URL yoki hisob ma’lumotlarini emas) kontekst va CLI maqsadi bo‘yicha ajratilgan holda saqlaydi. Sevimlilar so‘nggi tanlovlardan oldin ko‘rsatiladi; tanlangan modelni o‘sha kontekst/maqsad ro‘yxatidan olib tashlash uchun `--unfavorite` dan foydalaning.

Yozilgan profil inference kalitiga muhit o‘zgaruvchisi (`OMNIROUTE_API_KEY`) orqali murojaat qiladi — maxfiy kalit hech qachon diskka yozilmaydi. Bir martalik asosiy Codex sozlamasi (`[model_providers.omniroute]` bloki) uchun qarang: [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### CLI’ni masofaviy server bilan ishga tushirish (konfiguratsiya yozilmaydi)

`omniroute run <target>` ham faol kontekstni hisobga oladi: masofaviy asosiy URL va kontekst hisob ma’lumoti faqat ishga tushirilgan jarayonga kiritiladi.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → masofaviy
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Aniq nima ishga tushirilishini oldindan ko‘ring (faqat muhit o‘zgaruvchisi NOMLARI, hech qachon qiymatlari):
omniroute run codex --dry-run --json
```

Maqsadlar: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (yagona manba: `bin/cli/cli-manifest.mjs`). Qwen va Gemini chiqishda o‘chiriladigan vaqtinchalik izolyatsiyalangan bosh katalog bilan ishlaydi, shuning uchun ishga tushirish shaxsiy vosita konfiguratsiyangizga hech qachon tegmaydi va unga oqib kirmaydi.

### CLI bo‘yicha sozlash buyruqlari

Har bir qo‘llab-quvvatlanadigan CLI masofaviy serverni taniydigan sozlash buyrug‘iga ega (barchasi faol kontekstga yoki `--remote <url> --api-key <key>` ga bo‘ysunadi):

| CLI         | Buyruq                     | Nimani yozadi                                                                                                                                                                                        |
| ----------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | `~/.codex/<name>.config.toml` profillari (har bir model uchun)                                                                                                                                       |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (har bir model uchun)                                                                                                                                      |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — barcha katalog modellari bilan `omniroute` openai-mos provayderi (`opencode -m omniroute/<model>` bilan ishga tushiring)                                        |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI rejimi) + joylashtirish uchun VS Code kengaytma sozlamalarini chop etadi (OpenAI-mos, Asosiy URL **`/v1` siz**)                                      |
| Kilo Code   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Code `kilocode.*` sozlamalari — OpenAI-mos, Asosiy URL **`/v1` bilan**                                                                                    |
| Continue    | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase` **`/v1` bilan**, kalit `${{ secrets.OMNIROUTE_API_KEY }}` orqali                                            |
| Cursor      | `omniroute setup-cursor`   | ilova ichidagi qadamlarni chop etadi (Sozlamalar → Modellar → OpenAI Base URL ni bekor qilish **`/v1` bilan** + kalit + model). Cursor konfiguratsiyasi shaffof bo‘lmagan SQLite — faqat chat paneli |
| Roo Code    | `omniroute setup-roo`      | Roo import JSON faylini yozadi (`~/.omniroute/roo-settings.json`), `roo-cline.autoImportSettingsPath` ni o‘rnatadi va UI qadamlarini chop etadi (OpenAI-mos, Asosiy URL **`/v1` bilan**)             |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat` provayderi, `base_url` **`/v1` bilan**, kalit `$OMNIROUTE_API_KEY` orqali                                                                             |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url` **`/v1` bilan**, kalitni Zed `$OMNIROUTE_API_KEY` dan o‘qiydi (hech qachon yozilmaydi)                      |
| Goose       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST` **`/v1` siz** + `GOOSE_MODEL`) + muhit retsepti                                                                               |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base` **`/v1` siz** + `model: openai/<id>`) + muhit retsepti (`aider --message --yes`)                                                                              |
| Qwen Code   | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` yozuvi + `~/.qwen/.env` da `OMNIROUTE_API_KEY`                                                                                                    |

```bash
# OpenCode (openai-mos provayder, barcha katalog modellari, masofaviy VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute setup-opencode --only glm,kimi        # faqat mos modellarni saqlaydi
opencode -m omniroute/glm/glm-5.2 "..."          # avval OMNIROUTE_API_KEY ni eksport qiling
```

> OpenCode’da boyroq **plagin** integratsiyasi ham bor: `omniroute setup opencode` (endi `--remote` orqali masofaviy serverni taniydi) `@omniroute/opencode-plugin` paketini o‘rnatadi.
>
> `setup-opencode` yengil, openai-mos muqobil variant hisoblanadi. API kaliti `{env:OMNIROUTE_API_KEY}` orqali havola qilinadi — hech qachon diskka yozilmaydi.
>
> OpenCode v2 da buning o‘rniga `@omniroute/opencode-plugin-v2` dan foydalaning: bir xil katalog, boshqacha yuklovchi shartnomasi. Integratsiya ulanganda kalitni OpenCode’ning o‘z hisob ma’lumotlari omboridan o‘qiydi, shuning uchun masofaviy shlyuzga `opencode.json` da umuman kalit kerak emas.

---

## Kontekstlarni boshqarish (serverlar o'rtasida almashish)

A** kontekst** saqlangan serverdir (baseUrl + hisob ma'lumotlari + doirasi). `omniroute connect` birini yaratadi va uni faol qiladi; shundan keyin buyruqlar uni nishonga oladi. `omniroute contexts` yordamida ularni boshqaring va almashtiring:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Serverlarni almashtirish** — buyruqlari [kompyuteringizda qoladiganlardan](#commands-that-stay-on-your-machine) tashqari, faol kontekstga amal qiladi:

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Kontekstni qo'lda qo'shing** ( `connect` o'rniga), tekshiring yoki nomini o'zgartiring:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Kontekstni olib tashlang** — tasdiqlash uchun takliflar; uni o'tkazib yuborish uchun `--yes` o'ting (aks holda xavfsiz ravishda rad etiladigan skriptlar / interaktiv bo'lmagan qobiqlar uchun talab qilinadi):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) o'chirilmaydi. Faol kontekstni olib tashlash `default` ga qaytadi. Maslahat: kontekstni olib tashlash faqat o'chirib tashlaydi** mahalliy** saqlangan hisob ma'lumotlari — kirishni o'chirish uchun serverdagi tokenni `omniroute tokens revoke <id>` bilan bekor qiladi.

**Eksport / import** kontekstlar (masalan, ularni mashinalar o'rtasida ko'chirish uchun). Eksportlar sukut boʻyicha hisob maʼlumotlarini, shu jumladan fayl zaxirasi tomonidan saqlangan hisob maʼlumotlarini oʻtkazib yuboradi. Portativ hisobga olish ma'lumotlariga ega zahira zarur bo'lganda `--include-secrets` aniq foydalaning:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` kalit zanjiri havolalarini eksport qilishdan oldin hal qiladi va agar havola qilingan hisob maʼlumotlarini oʻqib boʻlmasa, ishlamay qoladi. `--no-secrets` har doim ustunlik qiladi. Eksport fayllari `0600` rejimi bilan atomik tarzda yoziladi. Yashirin ma'lumotga ega bo'lgan eksportni maxfiy material sifatida ko'rib chiqing. Foydalanish mumkin bo'lgan OS kaliti bo'lmagan boshsiz tizimlarda CLI `0600` rejimi bilan `config.json` ga qaytadi va bir martalik ogohlantirishni chop etadi; standart eksport ushbu rejimda tahrirlangan holda qoladi.

---

## Tezkor boshidan oxirigacha tekshiruv

Masofaviy sozlamani boshidan tekshirish uchun nusxalab qoʻyish mumkin boʻlgan toʻliq jarayon — ulanish, muayyan
qamrovli token yaratish, buyruqni yoʻnaltirish, ortga qaytish va sozlamalarni olib tashlash.
`192.168.0.15` oʻrniga serveringiz hosti/IP manzilini (Tailscale, LAN yoki ommaviy
`https://…` URL) kiriting.

```bash
# 1. Ulanish (parol → admin tokeni, faol holatga keladigan kontekst sifatida saqlanadi)
omniroute connect 192.168.0.15                 # yoki: --key oma_live_xxxx  (parolsiz)
omniroute contexts current                     # masofaviy server + qamrovni koʻrsatadi

# 2. Undan foydalanish — endi boshqaruv buyruqlari masofaviy serverga nisbatan bajariladi
omniroute tokens create --name laptop --scope read   # qamrovi torroq token yaratish
omniroute tokens list                                 # masofaviy serverdan niqoblangan roʻyxat

# 3. Oldinga va ortga almashish
omniroute contexts use default                 # → mahalliy
omniroute contexts use 192-168-0-15            # → yana masofaviy (`contexts list`dagi nom)

# 4. Olib tashlash. ESLATMA: `contexts remove` faqat MAHALLIY hisob maʼlumotlarini oʻchiradi —
#    u serverdagi tokenni bekor QILMAYDI. Kirish imkoniyatini amalda bekor qilmoqchi boʻlsangiz,
#    avval uni server tomonida bekor qiling.
omniroute tokens revoke <id|prefix>            # serverdagi kirish imkoniyatini bekor qiladi
omniroute contexts remove 192-168-0-15 --yes   # mahalliy kontekstni olib tashlaydi (faol boʻlsa ham → defaultga qaytadi), soʻrov chiqarmaydi
```

> `--yes` parametri `contexts remove` buyrugʻini nointeraktiv qiladi (skriptlar/CI uchun talab qilinadi; usiz
> nointeraktiv qobiq qotib qolish oʻrniga xavfsiz tarzda rad etadi). **Faol** kontekst olib tashlansa,
> avtomatik ravishda `default` kontekstiga qaytiladi.

---

## Xavfsizlik bo‘yicha eslatmalar

- Tokenning ochiq matni bir marta ko‘rsatiladi; faqat SHA-256 xeshi saqlanadi (API kalitlari kabi).
- `omniroute connect` tizimga kirishda takroriy parol urinishlariga qarshi bloklash va audit jurnalini yuritish mexanizmlaridan foydalanadi.
- Uzatish uchun HTTPS yoki Tailnet’dan foydalanish tavsiya etiladi; faqat xost ko‘rsatilsa, LAN/Tailscale’da foydalanishni qulaylashtirish uchun birlamchi qiymat sifatida `http://` qo‘llanadi — TLS uchun to‘liq `https://…` URL manzilini kiriting.
- Afzal ko‘riladigan lokal kontekst fayli `~/.omniroute/config.json` (`chmod 600`) bo‘lib, u faqat `credentialRef` qiymatini o‘z ichiga oladi; tokenning o‘zi OT kalitlar omborida (`keytar`) saqlanadi va hech qachon jurnallarda chop etilmaydi. Ishlaydigan mahalliy kalitlar ombori mavjud bo‘lmagan interfeyssiz o‘rnatishlar aniq zaxira varianti sifatida o‘sha `0600` faylidan foydalanadi va bir marta ogohlantirish chiqaradi. Kalitlar ombori backend’i o‘rnatilgandan keyin `omniroute contexts migrate --yes` buyrug‘idan foydalaning.

---

## API endpointlari (maʼlumot uchun)

| Metod  | Yo‘nalish             | Autentifikatsiya           | Qamrov                                |
| ------ | --------------------- | -------------------------- | ------------------------------------- |
| POST   | `/api/cli/connect`    | parol; yoqilgan bo‘lsa 2FA | — (ommaviy, parol bilan himoyalangan) |
| GET    | `/api/cli/whoami`     | kirish tokeni              | o‘qish                                |
| GET    | `/api/cli/tokens`     | kirish tokeni              | administratorlik                      |
| POST   | `/api/cli/tokens`     | kirish tokeni              | administratorlik                      |
| DELETE | `/api/cli/tokens/:id` | kirish tokeni              | administratorlik                      |

To‘liq sxemalar uchun [openapi.yaml](../openapi.yaml) fayliga qarang.
