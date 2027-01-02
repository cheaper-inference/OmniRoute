# Remote Mode (Türkçe)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

OmniRoute kendisi başka bir yerde çalışırken (bir VPS, bir ev sunucusu, Tailnet'inizdeki başka bir makine) `omniroute` CLI dizüstü bilgisayarınızda çalıştırın. `omniroute connect` ile bir kez oturum açarsınız ve bundan sonra CLI komutları uzak sunucuyu hedef alır — aynı komutlar, aynı çıktı, yalnızca uzaktan kumandaya karşı yürütülür. Birkaçı yalnızca üzerinde çalıştıkları makinede işlem yapabilir: bkz. [Makinenizde kalan komutlar](#commands-that-stay-on-your-machine).

Yüklenecek ikinci bir araç yoktur: uzak mod normal `omniroute` CLI plus kapsamıdır** erişim belirteçleri** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Nasıl çalışır?

```
dizüstü bilgisayarınız                   uzak OmniRoute (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute CLI      │  POST /api/cli/connect  (parola → token)           │
│  bağlam: vps       │ ───────────────►  │ kapsamlandırılmış erişim       │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ token'ı oluşturur; her yönetim │
│ yapılandırmaları   │ ◄───────────────  │ rotası token kapsamına göre    │
│ YERELDE yazar      │                   │ denetlenir                     │
└────────────────────┘                   └───────────────────────────────┘
```

- **Bağlamlar**, her biri bir sunucuyu saklar (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` etkin sunucuyu değiştirir; `default` yereldir.
- **Erişim token'ları** (`oma_live_…`) yönetim komutlarını yetkilendirir. Bunlar,
  çıkarım API anahtarlarından (`sk-…`, `/v1/chat/completions` için kullanılır) farklıdır.
- Bir token'ın yalnızca SHA-256 özeti sunucu tarafında saklanır. Düz metin değer
  oluşturma sırasında **bir kez** gösterilir.

---

## Bağlanıyor

### Yönetim şifresi ile (önyükleme)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Parola akışı bir** yönetici** token varsayılan olarak (şifre sizde olduğundan tam kontrole sahipsiniz). `--scope` ile aşağı kapsam:

```bash
omniroute connect 192.168.0.15 --scope write
```

Seçenekler: `--port <p>` (ana makinede hiçbiri bulunmadığında), `--name <ctx>` (bağlam adı), `--scope read|write|admin`. Tam bir URL olduğu gibi kabul edilir: `omniroute connect https://omni.example.com`.

Sunucuda kontrol panelinde iki faktörlü kimlik doğrulama etkinleştirildiğinde (Ayarlar → Güvenliği), yalnızca şifre reddedilir: CLI daha sonra kimlik doğrulayıcı uygulamasından kodu (veya bir kurtarma kodunu) ister. Etkileşimli olmayan kullanım için bunu `--totp <code>` ile önceden iletin.

Şifre akışı, kontrol panelinin oturum açma politikasını takip eder. OIDC tek oturum açma yolu olduğunda veya yalnızca parolayla oturum açma açık olduğunda, `omniroute connect` kontrol paneli parolasıyla oturum açmayla aynı şekilde `403` ile reddedilir; yalnızca geçiş anahtarı modunda hala ana bilgisayarın kendisinden çalışır. Bunun yerine önceden oluşturulmuş bir jeton kullanın (sonraki bölüm).

### Önceden oluşturulmuş bir jetonla

Kontrol panelinde (veya `omniroute tokens create` ile) kapsamlı bir belirteç oluşturun ve bunu şifreye gerek kalmadan — yapıştırın:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI bunu `GET /api/cli/whoami` aracılığıyla doğrular ve aktif bağlam olarak kaydeder.

---

## Kapsamlar

Üç düzey, hiyerarşik (`admin ⊃ write ⊃ read`):

| Kapsam  | Yapabilir                                                                             |
| ------- | ------------------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`             |
| `write` | Okumak**+** configure/apply — `setup-codex`, `config set`, kombinasyonlar             |
| `admin` | yazmak**+** — `tokens` CRUD yönetin, sağlayıcılar, hizmetler, politika, oauth ekleyin |

Sunucu, HTTP yönteminden (`GET` → okuma,→ yazma mutasyonları) artı hassas yüzeyler için bir yönetici izin verilenler listesinden (`/api/cli/tokens`, `/api/providers` ve `/api/provider-nodes` mutasyonları, `/api/oauth`, `/api/services`, …) her rotanın gerektirdiği kapsamı çıkarır. Bkz. [Yönetim Kimlik Doğrulaması](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). Kapsamı yetersiz olan bir token net bir mesajla `403` alır.

> Süreçleri (`/api/services/*`, `/api/mcp/*`, …) doğuran rotalar kalır** yalnızca geri döngü** — kapsamdan bağımsız olarak uzak bir belirteç onlara asla ulaşamaz.

---

## Makinenizde kalan komutlar

Bu komutlar, üzerinde çalıştıkları makinenin veritabanı, dosyaları veya süreçleri üzerinde çalışır:

| Emretmek                                                                                                                                                           | Uzak sunucu için şunu kullanın:                                          |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` uyumlu bir düğüm için ona ulaşır) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                       |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                          |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                         |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                              |
| `status`                                                                                                                                                           | `health`                                                                 |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | o makinede aynı komut                                                    |

Uzak bir sunucuyu `--context` veya `--base-url` ile adlandırdığınızda dururlar, hiçbir şeyi değiştirmezler ve bunun yerine kullanılacak komutu yazdırırlar. Yalnızca aktif bağlamdan veya ortamdan geldiğinde `keys add`, `keys list`, `keys remove` ve `providers rotate` de durur; diğerleri makinenize göre hareket eder ve bunu söyler.

`keys add`, `keys list`, `keys remove`, `providers rotate` ve `combo` komutları, yalnızca hedef makinenizin kendi sunucusu olduğunda ve o sunucu kapalı olduğunda makinenizin veritabanına döner. Üç `keys` komutu, sunucunun ihtiyaç duyduğu rotaya sahip olmadığı durumlarda da bunu yapar. Makinenizin kendi sunucusu `PORT` (varsayılan `20128`), `DASHBOARD_PORT` veya `API_PORT` üzerinde bir geridöngü adresi anlamına gelir. Diğer herhangi bir geridöngü bağlantı noktası uzak sunucuya giden bir tünel olabilir, dolayısıyla bir olarak sayılır. Makinenizin kendi bağlantı noktalarından birindeki tüneli birbirinden ayırmak mümkün değildir: bu komutları çalıştırmadan önce tüneli kapatın.

Bir bağlamı kaydettikten sonra `PORT` değiştirirseniz `default` bağlamı eski bağlantı noktasını korur ve uzak sunucu olarak da sayılır. Yeni bağlantı noktasıyla bir bağlam kaydedin ve ona geçin:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Uzak bir kurulumda Antigravity'yi bağlama

Antigravity, Google'ın birinci taraf/yerel uygulama izin ekranını kullanır. Google,
yetkilendirme kodunu yalnızca **geri döngü yönlendirmesine**
(`http://127.0.0.1:<port>/callback`) **oturum açmayı onaylayan tarayıcıdan
erişilebildiğinde** sağlar. Uzak bir VPS kurulumunda bu geri döngü sizin
makinenizde değil sunucuda bulunur; dolayısıyla izin ekranı **sonsuza kadar takılır
ve hiçbir zaman kod üretmez** — normal "geri çağırma URL'sini yapıştırın" yedeğinde
yapıştırılacak hiçbir şey olmaz. (Bu, Google taraflı bir kısıtlamadır: aynı takılma,
yalnızca OmniRoute'ta değil, paketlenmiş Antigravity masaüstü istemcisini kullanan
tüm proxy'lerde gerçekleşir.)

Pano, takılıp kalmanızdan önce bunu algılar: localhost dışındaki bir adresten
**Providers → Antigravity → Connect** seçeneğini açtığınızda genel "geri çağırma
URL'sini kopyalayın" bildiriminin yerine aşağıdaki iki çözüm gösterilir ve her
birinde ana makineniz ile bağlantı noktanız önceden doldurulmuş olur. (LAN adresleri
de buna dahildir — bu geri çağırma açısından `192.168.x.x`, localhost değildir.)

Antigravity'yi uzak bir OmniRoute'a bağlamanın desteklenen iki yolu vardır.

### Seçenek A — yerel oturum açma yardımcısı (önerilen)

OAuth işlemini, `127.0.0.1` adresine erişilebilen **kendi bilgisayarınızda**
çalıştırın. Yardımcı doğrudan Google ile iletişim kurduğundan izin işlemi, panodaki
sürümün tamamlayamadığı yerde tamamlanır.

**Zaten bağlıysanız** (`omniroute connect <host>`), kopyalamanız gereken hiçbir şey
yoktur — yardımcı, kimlik bilgisini sizin için ilgili kuruluma iletir:

```bash
# YEREL makinenizde (Node.js + bir tarayıcı gerektirir):
omniroute connect 192.168.0.15        # bir kez — yönetici kapsamlı bir bağlam belirteci üretir
npx omniroute login antigravity
#   ↳ Google izin ekranını açar, geri çağırmayı yerel bir geri döngü bağlantı noktasında yakalar,
#     takasını gerçekleştirir ve kimlik bilgisini etkin bağlama POST eder:
#
#   Antigravity, http://192.168.0.15:20128 üzerinde bağlandı (bağlantı abc123).
#   Yapıştırılacak hiçbir şey yok — bu terminali kapatabilirsiniz.
```

Etkin bağlam başka bir makineyi gösterdiğinde gönderim otomatik olarak gerçekleşir.
Her iki yöndeki davranışı `--push` / `--no-push` ile zorlayabilir veya
`--context <name>` ile belirli bir bağlamı hedefleyebilirsiniz.

**Makineniz VPS'ye erişemiyorsa** (güvenlik duvarı nedeniyle, SSH yoksa veya
çalışma masanız ağdan yalıtılmışsa) yardımcı yine de çalışır — yalnızca Google'a
_ihtiyaç duyar_. `--no-push` kullanın veya gönderimin başarısız olmasına izin verin:
daha önce tamamladığınız bir yetkilendirmeyi atmak yerine blob'u yazdırmaya geri
döner.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Ardından **uzak** panoda **Providers → Antigravity → Connect** bölümüne gidin ve
`omniroute-cred-v1.…` blob'unu **Step 2** alanına yapıştırın (geri çağırma URL'si
veya kimlik bilgisi blob'u kabul eder). OmniRoute bunun kodunu çözer, Cloud Code
ilk katılım işlemini sunucu tarafında çalıştırır ve bağlantıyı kalıcı olarak
kaydeder.

> Blob bir yenileme belirteci içerir — ona parola gibi davranın. Gönderim yolunda,
> bağlamınızın kimliği doğrulanmış bağlantısı üzerinden bir kez gönderilir;
> yapıştırma yolunda ise pano bağlantınız üzerinden gönderilir. Her iki durumda da
> depolama sırasında şifrelenir ve başarılı bir gönderimde terminalinize hiçbir
> zaman yazdırılmaz.

Bayraklar: `--no-browser` (otomatik olarak açmak yerine URL'yi yazdırır),
`--port <n>` (geri döngü bağlantı noktasını sabitler), `--timeout <ms>`,
`--push` / `--no-push` (otomatik iletimi geçersiz kılar), `--context <name>`
(belirli bir bağlamı hedefler).

### Seçenek B — SSH yerel yönlendirme tüneli

VPS'ye SSH erişiminiz varsa geri döngü geri çağırmasının tünel üzerinden tekrar
sunucuya ulaşması için pano bağlantı noktasını yönlendirin:

```bash
# YEREL makinenizde:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# ardından YEREL tarayıcınızda http://localhost:20128 adresini açın ve Antigravity'yi
# normal şekilde bağlayın — 127.0.0.1:20128/callback yönlendirmesi artık VPS'ye SSH üzerinden ulaşır.
```

Panoya `localhost:20128` üzerinden ulaştığınız için Google izin işlemi tamamlanır
ve geri çağırma aynı tünel üzerinden sunucuya iletilir — blob gerekmez. Bağlantı
etkin görünene kadar tüneli açık tutun.

Aşağıdaki sabit geri döngülü sağlayıcıların aksine burada **tek bir yönlendirme
yeterlidir**: Antigravity geri çağırması doğrudan pano bağlantı noktasını
kullandığından tünellenecek, sağlayıcıya özgü ikinci bir bağlantı noktası yoktur.

> Tamamen başsız bir alternatif olarak (yardımcı ve tünel olmadan) **kendi**
> Google OAuth web kimlik bilgilerinizi ve genel bir temel URL'yi
> yapılandırabilirsiniz; sağlayıcının OAuth ortam değişkenlerine bakın. Yukarıdaki
> iki seçenek için ek bir Google kurulumu gerekmez.

---

## Uzak kurulumda Codex / Grok bağlama (sabit geri döngü sağlayıcıları)

Codex, xAI (`xai-oauth`) ve Grok CLI (`grok-cli`) kaydı** sabit** yukarı akış OAuth uygulamasıyla geri döngü `redirect_uri`. OmniRoute bunu değiştiremez — sağlayıcı, tarayıcıyı her zaman aynı kodlanmış adrese geri gönderir:

| sağlayıcı   | Sağlayıcının yönlendirdiği geri arama düzeltildi |
| ----------- | ------------------------------------------------ |
| `codex`     | `http://localhost:1455/auth/callback`            |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                |

`localhost` anlamı var** tarayıcıyı çalıştıran makine** OmniRoute PKCE geri çağırma sunucusu ise** sunucunun** geri döngü. Kontrol panelini `http://192.168.0.15:20128` gibi bir LAN adresinde açın ve ikisi asla buluşmaz: Yetkilendirme kodu, hiçbir şeyin dinlemediği kendi dizüstü bilgisayarınızın `localhost:1455` iletilir ve sağlayıcı, herhangi bir hata ortaya çıkarmadan oturum açmayı başaramaz.

Kontrol paneli, açılır pencereyi açmadan önce bunu algılar ve oturum açma işleminin sessizce başarısız olmasına (#8046) izin vermek yerine tünel komutunu gösterir.

### — ileriye doğru düzeltin** ikisi birden** limanlar

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

İki iletme gereklidir ve yalnızca birinin iletilmesi hala başarısız olur:

- **`20128`** (gösterge paneli bağlantı noktası) kökeni gerçek-localhost yapar; bu, OmniRoute PKCE geri çağırma sunucusunu başlatmasını sağlayan şeydir — ve LAN kökeni asla o şubeye ulaşmaz.
- **`1455`** (sağlayıcının sabit geri arama bağlantı noktası) tarayıcının geri gönderildiği yerdir; sunucunun geri döngüsüne tünel açması gerekir.

xAI veya Grok CLI bağlarken `1455` `56121`/`56122` ile değiştirin ve gerçek kontrol paneli bağlantı noktanız için `20128` değiştirin. Bağlantı etkin olarak görünene kadar tüneli açık tutun.

> **SSH erişimi yok mu?** Codex ve Grok CLI ayrıca yapıştırılmış bir belirteci kabul eder —** API Anahtarını Yapıştır** /** auth.json içe aktar** bağlantı iletişim kutusundaki sekme. Bu yolun geridönüşümü yoktur, dolayısıyla herhangi bir kaynaktan çalışır. Codex ayrıca çıplak erişim belirtecini veya `~/.codex/auth.json` oturum blobunu kabul eder. Opak bir Codex kişisel erişim belirteci (`at-...`)** Erişim jetonu** sekmesi. Belirteç kaydedilmeden önce hesap kontrol edilir. Tokenın sınırlı bir ömrü vardır ve ihraççı son kullanma tarihi belirtmese bile döndürülmelidir. Yerel bağlantının silinmesi yukarı akış belirtecini iptal etmez. <https://chatgpt.com/admin/access-tokens> adresinde iptal edin. Bu, bir onay değil, güvenilir bir özel dağıtım için resmi bir kimlik bilgisi ile uyumluluktur. Özel erişim belirteci sayfası şu anda İşletme ve Kurumsal çalışma alanlarını açıklamaktadır; genel Codex kimlik doğrulama belgeleri hala Enterprise'ı tanımlamaktadır.

---

## Token yönetimi

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ gizli anahtarı YALNIZCA BİR KEZ yazdırır — şimdi kopyalayın
omniroute tokens list                 # maskeli: kimlik, ad, kapsam, önek, durum, süre
omniroute tokens revoke <id|prefix>   # hemen iptal eder
omniroute tokens scopes               # üç kapsamı açıklar
```

`tokens` komutları bir **admin** kimlik bilgisi gerektirir. Token'ları ayrıca kontrol panelinde **Ayarlar → Erişim Token'ları** altından da yönetebilirsiniz (oluşturma, iptal etme, bir kerelik kopyalama).

Bir token, oluşturanın sahip olduğundan daha fazla yetkiyle asla üretilemez. Bir `admin` token yalnızca operatör tarafından oluşturulabilir: kontrol paneli oturumu, sunucunun kendisindeki yerel CLI veya parolayla `omniroute connect`. Makine kimlik bilgileri (bir `admin` erişim token'ı veya `manage`/`admin` kapsamlı bir API anahtarı) yalnızca `write` ve `read` token'ları üretebilir; bunlardan `--scope admin` istemek `403` döndürür. Girişi devre dışı bırakmak üretimi açmaz: her kapsamdaki bir erişim token'ı, her zaman kimlik doğrulamalı rotaların kabul ettiği bir kimlik bilgisidir, bu yüzden anonim bir çağrı her kapsamda `401` alır.

---

## Uzak katalogdan kodlama CLI yapılandırma

`omniroute configure` şunu okuyor** aktif sunucu** canlı model kataloğu ve üzerine bir yapılandırma yazar** senin** makine.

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

Seçici, yerel `model-preferences.json` dosyasında bağlam ve CLI hedefine göre kapsam dahilinde yalnızca IDs modelini (hiçbir zaman URLs veya kimlik bilgilerini değil) tutar. Favoriler son seçimlerden önce gösterilir; Seçilen bir modeli bu context/target listesinden kaldırmak için `--unfavorite` kullanın.

Yazılı profil, çıkarım anahtarına env var (`OMNIROUTE_API_KEY`) — ile başvurur; sır hiçbir zaman diske yazılmaz. Tek seferlik temel Codex kurulumu ( `[model_providers.omniroute]` bloğu) için bkz. [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Uzaktan kumandaya karşı bir CLI başlatılıyor (yapılandırma yazılmamış)

`omniroute run <target>` ayrıca aktif bağlamı da onurlandırır: uzak taban URL ve bağlam kimlik bilgileri yalnızca oluşturulan sürece enjekte edilir.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Hedefler: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (tek kaynak: `bin/cli/cli-manifest.mjs`). Qwen ve Gemini çıkışta kaldırılan geçici olarak yalıtılmış bir yuvayla çalışır, böylece başlatma hiçbir zaman — dokunmaz veya kişisel araç yapılandırmanızın — sızmaz.

### CLI başına kurulum komutları

Desteklenen her CLI uzaktan algılamalı bir kurulum komutu vardır (tümü aktif bağlamı veya `--remote <url> --api-key <key>` onurlandırır). Erişim belirteci modeller için olmadığından, bir aracın bir API anahtarına ihtiyacı vardır. Aracın ayarlarında bir anahtarı kaydeden komutlar, mevcut olanlardan ilkini alır: `--api-key`, bağlamda kaydedilen API anahtarı, `OMNIROUTE_API_KEY`.

| CLI         | Emretmek                   | Ne yazıyor                                                                                                                                                                            |
| ----------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | `~/.codex/<name>.config.toml` profilleri (model başına)                                                                                                                               |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (model başına)                                                                                                                              |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` —, her katalog modeliyle `omniroute` openai uyumlu sağlayıcı ( `opencode -m omniroute/<model>` çalıştırın)                                         |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI modu) + yapıştırılacak VS Kodu uzantısı ayarlarını yazdırır (OpenAI uyumlu, Base URL** olmadan** `/v1`)                               |
| Kilo Kodu   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Kod `kilocode.*` ayarları — OpenAI uyumlu, Base URL** ile** `/v1`                                                                          |
| Devam etmek | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** ile** `/v1`, `${{ secrets.OMNIROUTE_API_KEY }}` aracılığıyla anahtar                       |
| Cursor      | `omniroute setup-cursor`   | uygulama içi adımları yazdırır (Ayarlar → Modeller → Geçersiz Kıl OpenAI Tabanı URL** ile** `/v1` + anahtarı + modeli). Cursor yapılandırması opaktır yalnızca SQLite — sohbet paneli |
| Roo Kodu    | `omniroute setup-roo`      | Roo içe aktarımını UI JSON (`~/.omniroute/roo-settings.json`) + kümelerini `roo-cline.autoImportSettingsPath` + adımlarını yazdırır (OpenAI uyumlu, Base URL** ile** `/v1`)           |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat` sağlayıcısı, `base_url`** ile** `/v1`, `$OMNIROUTE_API_KEY` aracılığıyla anahtar                                                       |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** ile** `/v1`, Zed tarafından `$OMNIROUTE_API_KEY` okunan anahtar (hiç yazılmaz)             |
| Kaz         | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** olmadan** `/v1` + `GOOSE_MODEL`) + env tarifi                                                                |
| yardımcı    | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** olmadan** `/v1` + `model: openai/<id>`) + env tarifi (`aider --message --yes`)                                                               |
| Qwen Kodu   | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` girişi + `OMNIROUTE_API_KEY`, `~/.qwen/.env`                                                                                       |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode da daha zengini var** eklenti** entegrasyon: `omniroute setup opencode` (artık `--remote` aracılığıyla uzaktan algılamalı) `@omniroute/opencode-plugin` yükler. `setup-opencode` hafif, openai uyumlu bir alternatiftir. API anahtarına hiçbir zaman diske yazılmayan `{env:OMNIROUTE_API_KEY}` — aracılığıyla başvurulur.
>
> OpenCode v2'de bunun yerine `@omniroute/opencode-plugin-v2` kullanın: aynı katalog, farklı yükleyici sözleşmesi. Entegrasyon bağlandığında OpenCode kendi kimlik bilgisi deposundaki anahtarı okur, dolayısıyla uzak bir ağ geçidinin `opencode.json` hiçbir anahtara ihtiyacı yoktur.

---

## Bağlamları yönetme (sunucular arasında geçiş yapma)

A** bağlam** kayıtlı bir sunucudur (baseUrl + kimlik bilgileri + kapsamı). `omniroute connect` bir tane yaratır ve onu aktif hale getirir; o andan itibaren komutlar onu hedef alır. `omniroute contexts` ile bunları yönetin ve aralarında geçiş yapın:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Sunucuları değiştir** — komutları, [makinenizde kalanlar](#commands-that-stay-on-your-machine) dışında aktif bağlamı takip eder:

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Bir komutun sunucusunu seçin** geçiş yapmadan. `--context` kayıtlı bir sunucuyu adlandırır, `--base-url` herhangi bir adresi alır ve `--api-key` gönderilecek anahtardır. Komuttan önce ve sonra çalışırlar:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- Sıra şu şekildedir: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, aktif bağlam. `launch`, `launch-codex`, `fcc-claude` ve `setup-*` komutları `OMNIROUTE_BASE_URL` okumaz. Aynı zamanda `--port` olan bir komutta `--base-url` ve `--context` onu kazanır.
- Bir bağlamın kimlik bilgisi yalnızca o bağlamın sunucusuna gider.
- Boş bir değer ve kaydedilmemiş bir içerik hatadır ve herhangi bir istek gönderilmez.
- Başka bir sunucuya bir değişiklik gönderen veya sizden bir değişikliği onaylamanızı isteyen bir komut, önce adresi stderr: `Server: https://staging.example.com:20128` yazdırır. `--quiet` onu gizler.
- Birkaç komut bu adlardan birini başka bir şey için kullanır. `nodes add` sonra `--base-url` düğümün adresidir; `cost` sonra `--api-key` yalnızca bu ada veya kimliğe sahip anahtarı gösterir. Komuttan önce her ikisi de hala sunucuyu ve anahtarı seçiyor.

**Manüel olarak bağlam ekleme** ( `connect` yerine), inceleyin veya yeniden adlandırın:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Bir bağlamı kaldırma** — onay ister; atlamak için `--yes` iletin (aksi takdirde güvenli bir şekilde reddedilen komut dosyaları/etkileşimli olmayan kabuklar için gereklidir):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) kaldırılamaz. Aktif bağlamın kaldırılması `default` geri döner. İpucu: Bir bağlamın kaldırılması yalnızca** yerel** kaydedilen kimlik bilgileri — erişimi gerçekten sonlandırmak için sunucudaki belirteci `omniroute tokens revoke <id>` ile iptal eder.

**İhracat / ithalat** bağlamlar (örneğin bunları makineler arasında taşımak için). Dışa aktarımlar, yedek dosya tarafından saklanan kimlik bilgileri de dahil olmak üzere kimlik bilgilerini varsayılan olarak atlar. Taşınabilir kimlik bilgisi taşıyan bir yedeğe ihtiyaç duyulduğunda `--include-secrets` açıkça kullanın:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` dışa aktarmadan önce anahtarlık referanslarını çözer ve referans verilen herhangi bir kimlik bilgisinin okunamaması durumunda başarısız olur. `--no-secrets` her zaman önceliklidir. Dışa aktarma dosyaları `0600` moduyla atomik olarak yazılır. Açıkça sır içeren bir ihracata gizli materyal muamelesi yapın. Kullanılabilir bir OS anahtarlığı olmayan başsız sistemlerde CLI, `0600` moduyla `config.json` geri döner ve bir kerelik bir uyarı yazdırır; bu modda varsayılan bir dışa aktarma düzeltilmiş olarak kalır.

---

## Hızlı uçtan uca kontrol

Uzak bir kurulumu sıfırdan doğrulamak için kopyalayıp yapıştırabileceğiniz bir yaşam döngüsü:
bağlanın, kapsamlı bir token oluşturun, bir komutu yönlendirin, geri dönün ve kurulumu kaldırın.
`192.168.0.15` değerini sunucunuzun ana makine adı/IP adresiyle (Tailscale, LAN veya herkese
açık bir `https://…` URL'si) değiştirin.

```bash
# 1. Bağlan (parola → admin token'ı; etkin hâle gelen bir bağlam olarak kaydedilir)
omniroute connect 192.168.0.15                 # veya: --key oma_live_xxxx  (parola yok)
omniroute contexts current                     # uzak sunucuyu ve kapsamı gösterir

# 2. Kullan — yönetim komutları artık uzak sunucuya karşı çalışır
omniroute tokens create --name laptop --scope read   # daha dar kapsamlı bir token oluştur
omniroute tokens list                                 # uzak sunucudan maskelenmiş liste

# 3. İleri ve geri geçiş yap
omniroute contexts use default                 # → yerel
omniroute contexts use 192-168-0-15            # → yeniden uzak (`contexts list` içindeki ad)

# 4. Kurulumu kaldır. NOT: `contexts remove` yalnızca YEREL kimlik bilgisini siler —
#    sunucudaki token'ı iptal ETMEZ. Erişimi gerçekten sonlandırmak istiyorsanız
#    önce sunucu tarafında iptal edin.
omniroute tokens revoke <id|prefix>            # sunucudaki erişimi sonlandırır
omniroute contexts remove 192-168-0-15 --yes   # yerel bağlamı siler (etkin olsa bile → default'a geri döner), onay istemez
```

> `--yes`, `contexts remove` komutunu etkileşimsiz hâle getirir (betiklerde/CI'da
> gereklidir; bu seçenek olmadan etkileşimsiz bir kabuk, takılı kalmak yerine güvenli
> biçimde reddeder). **Etkin** bağlam kaldırıldığında otomatik olarak `default`
> bağlamına geri dönülür.

---

## Güvenlik notları

- Token'ın düz metin hâli yalnızca bir kez gösterilir; sadece SHA-256 özeti kalıcı olarak saklanır (API anahtarlarıyla aynı şekilde).
- `omniroute connect`, oturum açma kaba kuvvet saldırılarına karşı kilitleme ve denetim günlüğü mekanizmalarını yeniden kullanır.
- Aktarım için tercihen HTTPS veya bir Tailnet kullanın; yalnızca ana makine belirtilirse LAN/Tailscale kolaylığı için varsayılan olarak `http://` kullanılır — TLS için tam bir `https://…` URL'si sağlayın.
- Tercih edilen yerel bağlam dosyası, yalnızca bir `credentialRef` içeren `~/.omniroute/config.json` (`chmod 600`) dosyasıdır; token'ın kendisi işletim sistemi anahtar zincirinde (`keytar`) saklanır ve günlüklere hiçbir zaman yazdırılmaz. Çalışan bir yerel anahtar zinciri bulunmayan başsız kurulumlar, açık bir geri dönüş mekanizması olarak aynı `0600` dosyasını kullanır ve bir kez uyarı verir. Bir anahtar zinciri arka ucu kurduktan sonra `omniroute contexts migrate --yes` komutunu kullanın.

---

## API uç noktaları (referans)

| Yöntem | Rota                  | Kimlik doğrulama   | Kapsam                     |
| ------ | --------------------- | ------------------ | -------------------------- |
| POST   | `/api/cli/connect`    | parola; açıksa 2FA | — (genel, parola korumalı) |
| GET    | `/api/cli/whoami`     | erişim belirteci   | okuma                      |
| GET    | `/api/cli/tokens`     | erişim belirteci   | yönetici                   |
| POST   | `/api/cli/tokens`     | erişim belirteci   | yönetici                   |
| DELETE | `/api/cli/tokens/:id` | erişim belirteci   | yönetici                   |

Tam şemalar için [openapi.yaml](../openapi.yaml) dosyasına bakın.
