# Remote Mode (Azərbaycan dili)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

OmniRoute özü başqa yerdə ( VPS, ev serveri, Tailnetinizdə başqa bir maşın) işlədiyi halda laptopunuzda `omniroute` CLI işə salın. Siz `omniroute connect` ilə bir dəfə daxil olursunuz və bundan sonra CLI əmrləri həmin uzaq serveri hədəfləyir — eyni əmrləri, eyni çıxışı yalnız pultla yerinə yetirir. Bəziləri yalnız işlədiyi maşında hərəkət edə bilər: [maşınınızda qalan əmrlərə](#commands-that-stay-on-your-machine) baxın.

Quraşdırmaq üçün ikinci alət yoxdur: uzaq rejim adi `omniroute` CLI plus əhatəlidir** giriş nişanları** .

```bash
npm install -g omniroute                 # the normal CLI
omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## İş prinsipi

```
noutbukunuz                              uzaq OmniRoute (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute CLI      │  POST /api/cli/connect  (parol → token)            │
│  kontekst: vps     │ ───────────────►  │ əhatə dairəli giriş tokeni     │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ hər idarəetmə marşrutu tokenin │
│ konfiqurasiyaları  │ ◄───────────────  │ əhatə dairəsinə görə yoxlanır │
│ LOKAL olaraq yazır │                   └───────────────────────────────┘
└────────────────────┘
```

- **Kontekstlər** hər biri bir server saxlayır (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` aktiv serveri dəyişir; `default` lokaldır.
- **Giriş tokenləri** (`oma_live_…`) idarəetmə əmrlərinə icazə verir. Onlar
  inferensiya API açarlarından (`sk-…`, `/v1/chat/completions` üçün istifadə olunur) fərqlənir.
- Tokenin yalnız SHA-256 heşi server tərəfində saxlanılır. Açıq mətn yalnız
  yaradılarkən **bir dəfə** göstərilir.

---

## Qoşulur

### İdarəetmə parolu ilə (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Parol axını mints an** admin** defolt olaraq token (şifrəni saxlayırsınız, ona görə də artıq tam nəzarətə sahibsiniz). `--scope` ilə aşağı baxış:

```bash
omniroute connect 192.168.0.15 --scope write
```

Seçimlər: `--port <p>` (ev sahibinin heç biri olmadıqda), `--name <ctx>` (kontekst adı), `--scope read|write|admin`. Tam URL olduğu kimi şərəfləndirilir: `omniroute connect https://omni.example.com`.

Serverdə iki faktorlu autentifikasiya aktiv olduqda (Settings → Security) yalnız paroldan imtina edilir: sonra CLI autentifikator proqramından (və ya bərpa kodu) kodu soruşur. Qeyri-interaktiv istifadə üçün onu `--totp <code>` ilə önə keçirin.

Parol axını idarə panelinin daxil olma siyasətinə uyğundur. OIDC yeganə giriş yolu olduqda və ya yalnız keçid açarı ilə giriş aktiv olduqda, `omniroute connect` `403` ilə idarə panelinə parol girişi kimi rədd edilir; yalnız keçid açarı rejimində hələ də hostun özündən işləyir. Əvəzində əvvəlcədən yaradılmış işarədən istifadə edin (növbəti bölmə).

### Əvvəlcədən yaradılmış işarə ilə

İdarə panelində əhatəli nişan yaradın (və ya `omniroute tokens create` ilə) və onu — parola ehtiyac olmadan yapışdırın:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI onu `GET /api/cli/whoami` vasitəsilə təsdiqləyir və aktiv kontekst kimi saxlayır.

---

## Əhatə dairələri

Üç səviyyə, iyerarxik (`admin ⊃ write ⊃ read`):

| Əhatə dairəsi | edə bilər                                                                               |
| ------------- | --------------------------------------------------------------------------------------- |
| `read`        | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`               |
| `write`       | oxumaq**+** configure/apply — `setup-codex`, `config set`, kombinlər                    |
| `admin`       | yaz**+** — `tokens` CRUD idarə edin, provayderlər, xidmətlər, siyasət, oauth əlavə edin |

Server HTTP metodundan (`GET` → oxumaq, mutasiyalar → yazma) və həssas səthlər üçün admin icazə siyahısından (`/api/cli/tokens`, `/api/providers` mutasiyaları, `/api/oauth`, `/api/services`, …) hər marşrutun tələb etdiyi əhatə dairəsini çıxarır. Qeyri-kafi əhatə dairəsi olan token aydın mesajla `403` alır.

> Prosesləri doğuran marşrutlar (`/api/services/*`, `/api/mcp/*`, …) qalır** yalnız geri dönmə** — əhatə dairəsindən asılı olmayaraq, uzaq bir işarə heç vaxt onlara çata bilməz.

---

## Maşınınızda qalan əmrlər

Bu əmrlər verilənlər bazası, faylları və ya işlədikləri maşının prosesləri üzərində işləyir:

| Əmr                                                                                                                                                      | Uzaq server üçün istifadə edin                                    |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                      | `providers add <provider>` (`keys add` uyğun node üçün ona çatır) |
| `keys list`, `providers list`                                                                                                                            | `providers status`                                                |
| `keys remove`                                                                                                                                            | `providers remove <connection>`                                   |
| `providers rotate`                                                                                                                                       | `providers edit <connection> --credential-stdin`                  |
| `providers test`, `providers test-all`                                                                                                                   | `test <connection>`, `test --all-providers`                       |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | həmin maşında eyni əmr                                            |

Uzaq serveri `--context` və ya `--base-url` ilə adlandırdığınız zaman, onlar dayanır, heç nə dəyişmir və əvəzinə istifadə etmək üçün əmri çap edir. Yalnız aktiv kontekstdən və ya mühitdən gələndə `keys add`, `keys list`, `keys remove` və `providers rotate` da dayanır; digərləri sizin maşında hərəkət edir və belə deyirlər.

`keys add`, `keys list`, `keys remove`, `providers rotate` və `combo` əmrləri yalnız hədəf maşınınızın öz serveri olduqda və həmin server söndürüldükdə maşınınızın verilənlər bazasına çevrilir. Üç `keys` əmri də bunu həmin serverin onlara lazım olan marşrutu olmayanda edir. Maşınınızın öz serveri `PORT` (standart `20128`), `DASHBOARD_PORT` və ya `API_PORT`-də geri dönmə ünvanı deməkdir. Hər hansı digər geri dönmə portu uzaq serverə tunel ola bilər, ona görə də o, bir kimi sayılır. Maşınınızın öz portlarından birindəki tuneli bir-birindən ayırmaq olmaz: bu əmrləri yerinə yetirməzdən əvvəl onu bağlayın.

Konteksti saxladıqdan sonra `PORT` dəyişsəniz, `default` konteksti köhnə portu saxlayır və uzaq server kimi də hesablanır. Konteksti yeni portla yadda saxlayın və ona keçin:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Uzaqdan quraşdırmada Antigravity-yə qoşulma

Antigravity Google-un firstparty/nativeapp razılıq ekranından istifadə edir. Google avtorizasiya kodunu yalnız **geridöngü yönləndirməsi**
(`http://127.0.0.1:<port>/callback`) **girişi təsdiqləyən brauzerdən əlçatan olduqda** təqdim edir. Uzaq VPS quraşdırmasında həmin geridöngü sizin kompüterinizdə deyil, serverdə yerləşir, buna görə də razılıq ekranı **həmişəlik ilişib qalır və heç vaxt kod yaratmır** — adi «geri çağırış URL-sini yapışdırın» ehtiyat variantında yapışdırılacaq heç nə olmur. (Bu, Google tərəfindəki məhdudiyyətdir: eyni ilişmə yalnız OmniRoute-da deyil, daxili Antigravity masaüstü klientindən istifadə edən istənilən proksidə baş verir.)

İdarəetmə paneli ilişib qalmazdan əvvəl bunu aşkarlayır: localhost olmayan ünvandan **Providers → Antigravity →
Connect** bölməsini açdıqda ümumi «geri çağırış URL-sini kopyalayın» bildirişi aşağıdakı iki həll yolu ilə əvəz olunur və hər birində hostunuzla portunuz əvvəlcədən doldurulur.
(LAN ünvanı da buna daxildir — bu geri çağırış baxımından `192.168.x.x` localhost deyil.)

Antigravity-ni uzaq OmniRoute-a qoşmağın dəstəklənən iki üsulu var.

### Variant A — lokal giriş köməkçisi (tövsiyə olunur)

OAuth-u `127.0.0.1` ünvanının əlçatan olduğu **öz kompüterinizdə** başladın. Köməkçi Google ilə birbaşa əlaqə saxlayır, buna görə də razılıq prosesi idarəetmə panelindəki versiyanın bacarmadığı yerdə tamamlanır.

**Artıq qoşulmusunuzsa** (`omniroute connect <host>`), kopyalanacaq heç nə yoxdur — köməkçi giriş məlumatını sizin üçün həmin quraşdırmaya ötürür:

```bash
# LOKAL kompüterinizdə (Node.js + brauzer tələb olunur):
omniroute connect 192.168.0.15        # bir dəfə — administrator əhatəli kontekst tokeni yaradır
npx omniroute login antigravity
#   ↳ Google razılıq ekranını açır, lokal geridöngü portunda geri çağırışı tutur,
#     onu mübadilə edir və giriş məlumatını aktiv kontekstə POST sorğusu ilə göndərir:
#
#   Antigravity http://192.168.0.15:20128 ünvanında qoşuldu (abc123 bağlantısı).
#   Yapışdırılacaq heç nə yoxdur — bu terminalı bağlaya bilərsiniz.
```

Aktiv kontekst başqa kompüterə yönəldikdə göndərmə avtomatik baş verir. Onu hər iki istiqamətdə `--push` / `--no-push` ilə məcburi təyin edin və ya `--context <name>` ilə konkret konteksti hədəfləyin.

**Kompüteriniz VPS-ə çata bilmirsə** (fayervol ilə bloklanıb, SSH yoxdur, iş masası şəbəkədən təcrid edilib), köməkçi yenə də işləyir — ona həqiqətən yalnız Google _lazımdır_. `--no-push` istifadə edin və ya sadəcə göndərmənin uğursuz olmasına icazə verin: köməkçi artıq tamamladığınız avtorizasiyanı silmək əvəzinə blob-u çap etməyə keçir.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Sonra **uzaq** idarəetmə panelində **Providers → Antigravity → Connect** bölməsinə keçin və `omniroute-cred-v1.…` blob-unu **Step 2** sahəsinə yapışdırın (bu sahə həm geri çağırış URL-sini, həm də giriş məlumatı blob-unu qəbul edir). OmniRoute onu dekodlaşdırır, Cloud Code ilkin quraşdırmasını server tərəfində icra edir və bağlantını qalıcı saxlayır.

> Blob yeniləmə tokeni ehtiva edir — onunla parol kimi davranın. Göndərmə üsulunda o, kontekstinizin autentifikasiya edilmiş bağlantısı üzərindən bir dəfə göndərilir; yapışdırma üsulunda isə idarəetmə paneli bağlantınız üzərindən ötürülür. Hər iki halda o, saxlanma zamanı şifrələnir və uğurlu göndərmə onu heç vaxt terminalınızda çap etmir.

Bayraqlar: `--no-browser` (avtomatik açmaq əvəzinə URL-ni çap edir), `--port <n>`
(geridöngü portunu sabitləyir), `--timeout <ms>`, `--push` / `--no-push` (avtomatik çatdırılmanı üstələyir), `--context <name>` (konkret konteksti hədəfləyir).

### Variant B — SSH lokal yönləndirmə tuneli

VPS-ə SSH girişiniz varsa, geridöngü geri çağırışının tunel vasitəsilə yenidən serverə yönəlməsi üçün idarəetmə panelinin portunu yönləndirin:

```bash
# LOKAL kompüterinizdə:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# sonra LOKAL brauzerinizdə http://localhost:20128 ünvanını açın və Antigravity-ni
# normal qaydada qoşun — 127.0.0.1:20128/callback yönləndirməsi indi SSH vasitəsilə VPS-ə çatır.
```

İdarəetmə panelinə `localhost:20128` kimi daxil olduğunuz üçün Google razılığı tamamlanır və geri çağırış eyni tunel vasitəsilə serverə çatdırılır — blob tələb olunmur. Bağlantı aktiv kimi görünənədək tuneli açıq saxlayın.

Aşağıdakı sabit geridöngülü provayderlərdən fərqli olaraq, burada **bir yönləndirmə kifayətdir**: Antigravity geri çağırışı idarəetmə panelinin öz portundan keçir, buna görə də tunellənəcək ikinci, provayderə məxsus porta ehtiyac yoxdur.

> Tamamilə başsız alternativ kimi (köməkçi və tunel olmadan) **öz** Google OAuth veb giriş məlumatlarınızı və açıq baza URL-sini konfiqurasiya edə bilərsiniz; provayderin OAuth mühit dəyişənlərinə baxın. Yuxarıdakı iki variant əlavə Google quraşdırması tələb etmir.

---

## Uzaqdan quraşdırmada Codex / Grok qoşulması (sabit geri dönmə təminatçıları)

Codex, xAI (`xai-oauth`) və Grok CLI (`grok-cli`) qeydiyyatdan a** sabit** yuxarı OAuth tətbiqi ilə geri dönmə `redirect_uri`. OmniRoute onu dəyişə bilməz — provayder həmişə brauzeri eyni sərt kodlu ünvana göndərir:

| Provayder   | Provayderin yönləndirdiyi sabit geri çağırış |
| ----------- | -------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`        |
| `xai-oauth` | `http://127.0.0.1:56121/callback`            |
| `grok-cli`  | `http://127.0.0.1:56122/callback`            |

orada `localhost` deməkdir** brauzerlə işləyən maşın** , OmniRoute-nin PKCE geri çağırış serveri isə dinləyir** serverin** geri dönmə. İdarə panelini `http://192.168.0.15:20128` kimi LAN ünvanında açın və ikisi heç vaxt görüşmür: avtorizasiya kodu heç bir şey dinləməyən öz laptopunuzun `localhost:1455` ə çatdırılır və provayder xəta ilə üzləşmədən daxil ola bilmir.

İdarə paneli bunu popup açılmazdan əvvəl aşkar edir və girişin səssizcə uğursuz olmasına imkan vermək əvəzinə tunel əmrini göstərir (#8046).

### — irəli düzəldin** hər ikisi** limanlar

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

İki forvard tələb olunur və yalnız birini yönləndirmə hələ də uğursuz olur:

- **`20128`** (iş paneli portu) mənşəyi true-localhost edir ki, bu da OmniRoute PKCE geri çağırış serverini işə salır — LAN mənşəyi heç vaxt həmin filiala çatmır.
- **`1455`** (provayderin sabit geri çağırış portu) brauzerin geri göndərildiyi yerdir; o, serverin geri döngəsinə keçməlidir.

xAI və ya Grok CLI qoşduqda `1455` `56121`/`56122` ilə, faktiki idarə paneli portunuz üçün isə `20128` -ni dəyişdirin. Bağlantı aktiv olaraq görünənə qədər tuneli açıq saxlayın.

> **SSH girişi yoxdur?** Codex və Grok CLI də yapışdırılmış işarəni qəbul edir — the** API düyməsini yapışdırın** /** Import auth.json** əlaqə dialoqunda nişan. Bu yolun geri çağırışı yoxdur, ona görə də istənilən mənbədən işləyir. Codex əlavə olaraq çılpaq giriş nişanını və ya `~/.codex/auth.json` sessiya blobunu qəbul edir. Qeyri-şəffaf Codex şəxsi giriş nişanı (`at-...`) daxil olur** Giriş nişanı** nişanı. Token saxlanmazdan əvvəl hesab yoxlanılır. Tokenin məhdud ömrü var və hətta emitent heç bir müddət təklif etməsə belə, çevrilməlidir. Yerli əlaqənin silinməsi yuxarı axın işarəsini ləğv etmir. Onu https://chatgpt.com/admin/access-tokens. -də ləğv et Bu, təsdiq deyil, etibarlı şəxsi yerləşdirmə üçün rəsmi etimadnaməsi ilə uyğunluqdur. Xüsusi giriş nişanı səhifəsi hazırda Biznes və Müəssisə iş sahələrini təsvir edir; ümumi Codex autentifikasiya sənədləri hələ də Enterprise-i təsvir edir.

---

## Tokenlərin idarə edilməsi

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ sirri YALNIZ BİR DƏFƏ çap edir — indi kopyalayın
omniroute tokens list                 # maskalanmış: identifikator, ad, əhatə, prefiks, status, müddət
omniroute tokens revoke <id|prefix>   # dərhal ləğv edir
omniroute tokens scopes               # üç əhatəni izah edir
```

`tokens` əmrləri **admin** etimadnaməsi tələb edir. Tokenləri idarəetmə panelində **Parametrlər → Giriş Tokenləri** bölməsindən də idarə edə bilərsiniz (yaratmaq, ləğv etmək, bir dəfəlik kopyalamaq).

Token heç vaxt yaradıcısının sahib olduğundan daha çox imtiyazla yaradıla bilməz. `admin` token yalnız operator tərəfindən yarada bilər: idarəetmə paneli sessiyası, serverin özündəki yerli CLI və ya `omniroute connect` parolla. Maşın etimadnamələri (`admin` giriş tokeni və ya `manage`/`admin` əhatəli API açarı) yalnız `write` və `read` tokenləri yarada bilər; onlardan `--scope admin` istəmək `403` qaytarır. Girişi söndürmək tokenlərin yaradılmasını açmır: istənilən əhatəli giriş tokeni həmişə autentifikasiyalı marşrutların qəbul etdiyi etimadnamədir, buna görə anonim çağırış istənilən əhatədə `401` alır.

---

## Uzaqdan katalogdan kodlaşdırma CLI-ni konfiqurasiya etmək

`omniroute configure` **aktiv serverin** canlı model kataloqunu oxuyur və **sizin** maşınınızda konfiqurasiya yazır.

```bash
omniroute configure codex
#   Provayderlər: glm, kmc, ollamacloud, opencode-go, …
#   Provayder: glm
#   Model identifikatoru: glm/glm-5.2
#   ✔ Yazıldı: ~/.codex/glm52.config.toml
#   İstifadə edin:  codex --profile glm52

# interaktiv olmayan
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# tez-tez istifadə olunan modeli interaktiv seçicinin yuxarısında saxlayın
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Seçici yerli `model-preferences.json` faylında yalnız model identifikatorlarını (heç vaxt URL-ləri və ya etimadnamələri deyil) kontekstə və CLI hədəfinə görə ayrılmış şəkildə saxlayır. Sevimlilər son seçimlərdən əvvəl göstərilir; seçilmiş modeli o kontekst/hədəf siyahısından çıxarmaq üçün `--unfavorite` istifadə edin.

Yazılmış profil çıxarış açarına mühit dəyişəni (`OMNIROUTE_API_KEY`) ilə istinad edir — gizli açar heç vaxt diskə yazılmır. Bir dəfəlik əsas Codex quraşdırması (`[model_providers.omniroute]` bloku) üçün bax: [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Uzaqda CLI-ni işə salmaq (konfiqurasiya yazılmır)

`omniroute run <target>` də aktiv konteksti nəzərə alır: uzaq baza URL-i və kontekst etimadnaməsi yalnız işə salınan prosesə daxil edilir.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → uzaq
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Dəqiq nəyin işə salınacağına baxın (yalnız mühit dəyişəni ADLARI, dəyərlər heç vaxt):
omniroute run codex --dry-run --json
```

Hədəflər: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (vahid mənbə: `bin/cli/cli-manifest.mjs`). Qwen və Gemini çıxışda silinən müvəqqəti təcrid olunmuş ev qovluğu ilə işləyir, beləliklə işə salma şəxsi alət konfiqurasiyanıza heç vaxt toxunmur və ya ona sızmır.

### CLI üzrə quraşdırma əmrləri

Hər dəstəklənən CLI-nin uzaq serveri tanıyan quraşdırma əmri var (hamısı aktiv kontekstə və ya `--remote <url> --api-key <key>` seçiminə riayət edir):

| CLI         | Əmr                        | Nəyi yazır                                                                                                                                                                                       |
| ----------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Codex       | `omniroute setup-codex`    | `~/.codex/<name>.config.toml` profilləri (modelə görə)                                                                                                                                           |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (modelə görə)                                                                                                                                          |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — bütün katalog modelləri ilə `omniroute` openai-uyğun provayderi (`opencode -m omniroute/<model>` ilə işə salın)                                             |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI rejimi) + yapışdırılacaq VS Code genişlənmə parametrlərini çap edir (OpenAI-uyğun, Baza URL **`/v1` olmadan**)                                   |
| Kilo Code   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Code `kilocode.*` parametrləri — OpenAI-uyğun, Baza URL **`/v1` ilə**                                                                                 |
| Continue    | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase` **`/v1` ilə**, açar `${{ secrets.OMNIROUTE_API_KEY }}` vasitəsilə                                       |
| Cursor      | `omniroute setup-cursor`   | tətbiq daxilindəki addımları çap edir (Parametrlər → Modellər → OpenAI Base URL-i ləğv et **`/v1` ilə** + açar + model). Cursor konfiqurasiyası şəffaf olmayan SQLite-dır — yalnız söhbət paneli |
| Roo Code    | `omniroute setup-roo`      | Roo idxal JSON-u yazır (`~/.omniroute/roo-settings.json`), `roo-cline.autoImportSettingsPath`-i təyin edir və UI addımlarını çap edir (OpenAI-uyğun, Baza URL **`/v1` ilə**)                     |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat` provayderi, `base_url` **`/v1` ilə**, açar `$OMNIROUTE_API_KEY` vasitəsilə                                                                        |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url` **`/v1` ilə**, açarı Zed `$OMNIROUTE_API_KEY`-dən oxuyur (heç vaxt yazılmır)                            |
| Goose       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST` **`/v1` olmadan** + `GOOSE_MODEL`) + mühit resepti                                                                        |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base` **`/v1` olmadan** + `model: openai/<id>`) + mühit resepti (`aider --message --yes`)                                                                       |
| Qwen Code   | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` girişi + `~/.qwen/.env`-də `OMNIROUTE_API_KEY`                                                                                                |

```bash
# OpenCode (openai-uyğun provayder, bütün katalog modelləri, uzaq VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute setup-opencode --only glm,kimi        # yalnız uyğun modelləri saxlayır
opencode -m omniroute/glm/glm-5.2 "..."          # əvvəlcə OMNIROUTE_API_KEY-i ixrac edin
```

> OpenCode-un daha zəngin **plagin** inteqrasiyası da var: `omniroute setup opencode` (indi `--remote` ilə uzaq serveri tanıyır) `@omniroute/opencode-plugin` paketini quraşdırır.
>
> `setup-opencode` yüngül, openai-uyğun alternativdir. API açarı `{env:OMNIROUTE_API_KEY}` ilə istinad olunur — heç vaxt diskə yazılmır.
>
> OpenCode v2-də bunun əvəzinə `@omniroute/opencode-plugin-v2` istifadə edin: eyni katalog, fərqli yükləyici müqaviləsi. İnteqrasiya qoşulduqda açarı OpenCode-un öz etimadnamə anbarından oxuyur, beləliklə uzaq şlüzə `opencode.json`-da heç bir açar lazım deyil.

---

## Kontekstləri idarə etmək (serverlər arasında keçid)

A** kontekst** saxlanılan serverdir (baseUrl + etimadnamə + əhatə dairəsi). `omniroute connect` birini yaradır və onu aktivləşdirir; bundan sonra əmrlər onu hədəf alır. `omniroute contexts` ilə idarə edin və onlar arasında keçid edin:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Serverləri dəyişdirin** — əmrləri [maşınınızda qalanlar](#commands-that-stay-on-your-machine) istisna olmaqla, aktiv konteksti izləyir:

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Konteksti əl ilə əlavə edin** ( `connect` əvəzinə), yoxlayın və ya adını dəyişin:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Konteksti silin** — təsdiq tələb edir; onu keçmək üçün `--yes` keçin (əks halda təhlükəsiz şəkildə azalan skriptlər/interaktiv olmayan qabıqlar üçün tələb olunur):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) silinə bilməz. Aktiv kontekstin silinməsi `default`-ə qayıdır. İpucu: konteksti silməklə, yalnız** yerli** saxlanılan etimadnamə — girişi həqiqətən öldürmək üçün `omniroute tokens revoke <id>` ilə serverdəki nişanı ləğv edin.

**İxrac / idxal** kontekstlər (məsələn, onları maşınlar arasında köçürmək üçün). İxraclar defolt olaraq etimadnamələri, o cümlədən fayl ehtiyatı tərəfindən saxlanılan etimadnaməsini buraxır. Portativ etimadnaməsini daşıyan ehtiyat nüsxəsinə ehtiyac olduqda `--include-secrets` açıq şəkildə istifadə edin:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` ixrac etməzdən əvvəl açar zəncirinin istinadlarını həll edir və hər hansı istinad edilmiş etimadnaməni oxumaq mümkün olmadıqda uğursuz olur. `--no-secrets` həmişə üstünlük təşkil edir. İxrac faylları `0600` rejimi ilə atomik şəkildə yazılır. Açıq-aşkar məxfi ixracatı məxfi material kimi qəbul edin. İstifadəyə yararlı OS açarlığı olmayan başsız sistemlərdə CLI `0600` rejimi ilə yenidən `config.json` vəziyyətinə düşür və birdəfəlik xəbərdarlıq çap edir; defolt ixrac bu rejimdə redaktə edilmiş olaraq qalır.

---

## Sürətli başdan-sona yoxlama

Uzaq quraşdırmanı sıfırdan yoxlamaq üçün kopyalayıb yapışdıra biləcəyiniz həyat dövrü — qoşulun,
məhdud əhatəli token yaradın, əmri yönləndirin, geri keçin və hər şeyi ləğv edin.
`192.168.0.15` ünvanını serverinizin host/IP ünvanı ilə (Tailscale, LAN və ya açıq
`https://…` URL) əvəz edin.

```bash
# 1. Qoşulun (parol → admin tokeni, aktivləşdirilən kontekst kimi saxlanılır)
omniroute connect 192.168.0.15                 # yaxud: --key oma_live_xxxx  (parolsuz)
omniroute contexts current                     # uzaq serveri + əhatə dairəsini göstərir

# 2. İstifadə edin — idarəetmə əmrləri artıq uzaq serverdə icra olunur
omniroute tokens create --name laptop --scope read   # daha məhdud token yaradır
omniroute tokens list                                 # uzaq serverdən maskalanmış siyahı

# 3. İrəli-geri keçid edin
omniroute contexts use default                 # → lokal
omniroute contexts use 192-168-0-15            # → yenidən uzaq (`contexts list` siyahısındakı ad)

# 4. Ləğv edin. QEYD: `contexts remove` yalnız LOKAL giriş məlumatını silir —
#    serverdəki tokeni ləğv ETMİR. Girişi həqiqətən ləğv etmək istəyirsinizsə,
#    əvvəlcə server tərəfində tokeni ləğv edin.
omniroute tokens revoke <id|prefix>            # serverdəki girişi ləğv edir
omniroute contexts remove 192-168-0-15 --yes   # lokal konteksti silir (aktiv olsa belə → default-a keçir), təsdiq tələb etmir
```

> `--yes`, `contexts remove` əmrini qeyri-interaktiv edir (skriptlərdə/CI-da tələb olunur;
> bu parametr olmadan qeyri-interaktiv qabıq ilişib qalmaq əvəzinə təhlükəsiz şəkildə imtina edir). **Aktiv**
> kontekst silindikdə avtomatik olaraq `default` kontekstinə keçilir.

---

## Təhlükəsizlik qeydləri

- Tokenin açıq mətni yalnız bir dəfə göstərilir; yalnız SHA-256 heşi saxlanılır (API açarlarında olduğu kimi).
- `omniroute connect` giriş üçün kobud güc hücumlarına qarşı bloklamadan və audit jurnalından təkrar istifadə edir.
- Daşıma üçün HTTPS və ya Tailnet-ə üstünlük verin; yalnız host göstərildikdə LAN/Tailscale rahatlığı üçün standart olaraq `http://` istifadə olunur — TLS üçün tam `https://…` URL-i ötürün.
- Üstünlük verilən lokal kontekst faylı yalnız `credentialRef` ehtiva edən `~/.omniroute/config.json` (`chmod 600`) faylıdır; tokenin özü əməliyyat sisteminin açarlar zəncirində (`keytar`) saxlanılır və heç vaxt jurnallarda çap edilmir. İşlək yerli açarlar zənciri olmayan başsız quraşdırmalar eyni `0600` faylından açıq şəkildə ehtiyat variant kimi istifadə edir və bir dəfə xəbərdarlıq göstərir. Açarlar zənciri backend-i quraşdırdıqdan sonra `omniroute contexts migrate --yes` istifadə edin.

---

## API son nöqtələri (arayış)

| Method | Route                 | Auth                  | Scope                        |
| ------ | --------------------- | --------------------- | ---------------------------- |
| POST   | `/api/cli/connect`    | parol; aktivdirsə 2FA | — (ictimai, parolla qorunur) |
| GET    | `/api/cli/whoami`     | giriş tokeni          | read                         |
| GET    | `/api/cli/tokens`     | giriş tokeni          | admin                        |
| POST   | `/api/cli/tokens`     | giriş tokeni          | admin                        |
| DELETE | `/api/cli/tokens/:id` | giriş tokeni          | admin                        |

Tam sxemlər üçün [openapi.yaml](../openapi.yaml) faylına baxın.
