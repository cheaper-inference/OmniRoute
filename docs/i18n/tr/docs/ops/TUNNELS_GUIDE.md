# Tunnels Guide (Türkçe)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Gerçeğin kaynağı:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute yerel sunucusunu (`http://localhost:20128`) üç tünel arka ucu aracılığıyla genel internete sunabilir. Bu şu durumlarda faydalıdır:

- Herkese açık olarak erişilebilen bir yönlendirme URL ihtiyaç duyan bulut sağlayıcılarından (Antigravity, Gemini, Cursor) gelen OAuth geri çağrıları.
- Yerel örneğinizi VM dağıtmadan ekip arkadaşlarınızla paylaşma.
- Mobil, uzaktan veya ağlar arası testler.

Her üç arka uç da süreç içinde yönetilir — OmniRoute starts/stops temel ikili dosya veya SDK kontrol panelinden veya REST API. Ters proxy veya sistem kurulumu gerekmez.

## Arka uçlara genel bakış

| Arka uç                     | Kalıcılık                                                    | Maliyet                        | Kurulum                                                  |
| --------------------------- | ------------------------------------------------------------ | ------------------------------ | -------------------------------------------------------- |
| **Cloudflare Quick Tunnel** | Geçici (URL her yeniden başlatmada değişir)                  | Ücretsiz                       | Yok — `cloudflared` otomatik olarak yüklenir             |
| **ngrok**                   | Ücretli plan veya sabit alan adı yapılandırıldığında kararlı | Ücretsiz katman + ücretli      | ngrok hesabı + authtoken gerektirir                      |
| **Tailscale Funnel**        | tailnet'iniz içindeki düğüm başına kararlı                   | Kişisel kullanım için ücretsiz | Tailscale kurulumu + oturum açma + Funnel ACL gerektirir |

Uygulamalar `src/lib/cloudflaredTunnel.ts`, `src/lib/ngrokTunnel.ts` ve
`src/lib/tailscaleTunnel.ts` dosyalarında bulunur. Üçü de `phase`, `running`,
`publicUrl`, `apiUrl`, `targetUrl` ve `lastError` alanlarını içeren ortak biçimli
bir `status` nesnesi döndürür; böylece kontrol paneli bunları aynı şekilde
görüntüleyebilir.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts`, `cloudflared`'ı bir alt süreç olarak çalıştırır.
Adlandırılmış tünel yapılandırması sağlanıp sağlanmadığına göre seçilen iki modu
destekler:

- **Hızlı tünel (varsayılan).** `cloudflared tunnel --url
http://localhost:<apiPort>` komutunu çalıştırır ve atanan
  `*.trycloudflare.com` URL'sini standart çıktıdan ayrıştırır. URL'ler geçicidir ve
  her yeniden başlatmada değişir.
- **Adlandırılmış tünel (isteğe bağlı).** `CLOUDFLARED_CONFIG`, yerel olarak
  yönetilen bir cloudflared `config.yml` dosyasını gösterdiğinde OmniRoute,
  `cloudflared tunnel --no-autoupdate
--config <path> run` komutunu çalıştırarak size **kararlı, adlandırılmış bir ana
  makine adı** sağlar. Yapılandırma; tünel UUID'sini, `credentials-file` ve
  `ingress` yönlendirmesini sağladığından `--url` aktarılmaz ve Zero Trust
  kontrol paneli belirteci gerekmez. `run`, kimlik bilgilerini yapılandırmadaki
  mutlak `credentials-file` yolundan okur — `cert.pem` gerekmez (bu yalnızca
  tünel yaşam döngüsü yönetimi için kullanılır).

Temel davranışlar:

- **Otomatik yükleme.** İlk kullanımda OmniRoute, en son `cloudflared` ikili
  dosyasını resmî GitHub sürümlerinden indirir (yönetilen kurulum
  `DATA_DIR/cloudflared/` altında bulunur). İndirilen varlığın SHA256 değeri,
  çalıştırılmadan önce sürüm bildirimiyle karşılaştırılarak doğrulanır.
- **Süreç denetimi.** Kontrol panelinin sayfa yenilemeleri arasında durumu
  sürdürebilmesi için cloudflared PID'si ve çözümlenen URL,
  `quick-tunnel-state.json` dosyasında kalıcı olarak saklanır.

### Adlandırılmış tünel kurulumu (kararlı ana makine adı)

1. cloudflared CLI ile yerel olarak yönetilen bir tünel oluşturun (tek seferlik):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Ana makine adınızı OmniRoute'un yerel API bağlantı noktasına (varsayılan 20128) yönlendiren bir `~/.cloudflared/config.yml` dosyası yazın:

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. OmniRoute'u yapılandırmaya yönlendirin ve tüneli (yeniden) başlatın:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # isteğe bağlı — OmniRoute'un bildirdiği ana makine adını geçersiz kılar; aksi
   # takdirde yapılandırmanın ilk ingress kuralından okunur:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Tüneli, hızlı tünelle aynı şekilde etkinleştirin (aşağıdaki REST / kontrol
   paneli / CLI). Adlandırılmış tünel, ayrıştırılacak herkese açık bir URL
   üretmediğinden hazır olma durumu cloudflared'ın kayıtlı uç bağlantısından
   algılanır ve `publicUrl`/`apiUrl`, `CLOUDFLARED_HOSTNAME` (veya
   yapılandırmanın ilk ingress ana makine adı) üzerinden bildirilir.

### REST üzerinden etkinleştirme / devre dışı bırakma

Uç nokta, ayrı `start`/`stop` yolları yerine `{action: "enable" | "disable"}`
gövdesini kullanır. Yönetim kimlik doğrulaması (yönetici oturumu veya yönetici
API anahtarı) gereklidir.

```bash
# Etkinleştir
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Durum
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Devre dışı bırak
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Alternatif olarak kontrol panelinden: **Ayarlar → Tüneller → Cloudflare**.

### İsteğe bağlı ortam değişkenleri

| Değişken                                             | Amaç                                                                                                                                                                                        |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | İkili dosya yolunu geçersiz kılar. Ayarlanmış ve geçerliyse OmniRoute, indirmek yerine bunu kullanır.                                                                                       |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Aktarım protokolü (varsayılan `http2`; ayrıca `quic`, `auto`).                                                                                                                              |
| `CLOUDFLARED_CONFIG`                                 | Yerel olarak yönetilen cloudflared `config.yml` dosyasının yolu. Ayarlandığında OmniRoute, hızlı tünel yerine **adlandırılmış/kalıcı** bir tünel (`tunnel --config <path> run`) çalıştırır. |
| `CLOUDFLARED_HOSTNAME`                               | Adlandırılmış tünelin bildirilen genel ana bilgisayar adını geçersiz kılar (ör. `ai.example.com`). Ayarlanmadığında yapılandırmadaki ilk `ingress` ana bilgisayar adından okunur.           |

## 2. ngrok

`src/lib/ngrokTunnel.ts` şunu kullanır:**`@ngrok/ngrok` SDK** (süreçte, CLI alt işlemi yok). Yerel modül, ilk çalıştırmada yavaş bir şekilde içe aktarılır, böylece önceden oluşturulmuş ikili dosyalara sahip olmayan platformlar, önyükleme sırasında uygulamayı bozmaz.

### Önkoşullar

1. <https://ngrok.com> kaydolun.
2. Authtoken'ınızı ngrok kontrol panelinden kopyalayın.
3. Bunu şu yollarla sağlayın:
   - `.env`: `NGROK_AUTHTOKEN=<token>` veya
   - Kontrol paneli:** Ayarlar → Tüneller → ngrok** , veya
   - REST gövdesi (tek seferlik): `{"action":"enable","authToken":"<token>"}`, yalnızca bu makineden veya yerel ağından kabul edilir (geri döngü veya özel LAN, asla ters proxy aracılığıyla). Uzak bir kontrol paneli, sunucunun `NGROK_AUTHTOKEN` ile tüneli etkinleştirir.

Her ikisi de yapılandırılmamışsa durum `phase: "needs_auth"` değerini döndürür.

### REST aracılığıyla etkinleştirme / devre dışı bırakma

```bash
# Enable (uses NGROK_AUTHTOKEN from env)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Enable with inline token (this machine or its LAN only; a remote caller gets 403)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable","authToken":"2abc..."}'

# Status
curl http://localhost:20128/api/tunnels/ngrok \
  -H "Cookie: auth_token=..."

# Disable
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Yanıt, atanan `publicUrl` (örn. `https://abcd-1234.ngrok-free.app`) içerir. Özel etki alanları, bölgeler ve politika kuralları ngrok kontrol panelinde yapılandırılmalıdır — OmniRoute kendisi yalnızca yerel hedef URL SDK iletir.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` yerel API portunu açığa çıkarmak için `tailscale` CLI sistemini düzenler.** Huni** (Tailscale hizmet için genel internet çıkışı). Tüm yaşam döngüsünü destekler: yükleme, oturum açma, daemon başlatma, etkinleştirme, devre dışı bırakma.

Uygulama `tailscale funnel --bg <port>` (arka plan modu) çağırır. Genel URL `https://<machine>.<tailnet>.ts.net/` şeklindedir.

### Önkoşullar

1. Tailscale yükleyin (veya OmniRoute yapmasına izin verin — aşağıdaki `install` uç noktasına bakın).
2. Oturum açın (`tailscale login` veya OmniRoute `login` uç noktası aracılığıyla).
3. Tailscale yönetici konsolunda kuyruk ağınız için Huniyi etkinleştirin:
   <https://login.tailscale.com/admin/settings/features>.

Linux ve macOS arka plan programının (`tailscaled`) kontrol edilmesi için `sudo` ihtiyacı vardır. POST uç noktaları, çağrı süresince OmniRoute MITM parola önbelleğine (`getCachedPassword` / `setCachedPassword`) iletilen isteğe bağlı bir `sudoPassword` alanını kabul eder. Windows `C:\Program Files\Tailscale\tailscale.exe` adresindeki varsayılan hizmet kurulumunu kullanır.

### Etkinleştirme ve Durdurma neleri değiştirir?

OmniRoute Tailscale bir girişi yönetir: 443 numaralı bağlantı noktasındaki `/`, kendi API bağlantı noktasını işaret eder.

**Olanak vermek** bu girişi açar. 443 numaralı bağlantı noktası zaten başka bir Tailscale girişi tarafından kullanıldığında veya mevcut girişler okunamadığında `409` nedeni ile birlikte yanıt verir ve hiçbir şeyi değiştirmez.

**Durmak** bu girişi kapatır, ardından onaylamak için girişleri tekrar okur. Bu onaylanamıyorsa `500` yanıtını verir, tünel etkin olarak işaretlenmiş olarak kalır ve durumu `tailscale funnel status` ile kontrol edebilirsiniz. Cevabın iki alanı daha var:

| Alan     | Değer            | Anlam                                                                                  |
| -------- | ---------------- | -------------------------------------------------------------------------------------- |
| `funnel` | `closed`         | Huni kapalı                                                                            |
| `funnel` | `closed_port`    | Huni kapalı ve Huni artık 443 numaralı bağlantı noktasının tamamı için kapalı          |
| `funnel` | `open_elsewhere` | OmniRoute girişi kapalı, ancak bir diğeri 443 numaralı bağlantı noktasını açık tutuyor |
| `daemon` | `stopped`        | OmniRoute `tailscaled` başlamıştı ve bitti                                             |
| `daemon` | `not_ours`       | OmniRoute `tailscaled` başlatmadı, dolayısıyla çalışmaya devam ediyor                  |
| `daemon` | `needs_password` | OmniRoute `tailscaled` başlattı ancak durdurmak için `sudoPassword` ihtiyacı var       |
| `daemon` | `unverified`     | OmniRoute `tailscaled` başlatıp bitirmediği kesin değil                                |
| `daemon` | `kept_in_use`    | OmniRoute `tailscaled` başlattı ancak onun aracılığıyla başka bir şey sunuluyor        |

Windows Tailscale tüm makinenin bir hizmetidir ve OmniRoute onu asla durdurmaz.

### REST uç noktaları

Tailscale diğer arka uçlardan daha zengin bir yüzeye sahiptir çünkü kurulum, oturum açma, arka plan programı ve tünel ayrı konulardır.

| Uç nokta                              | Yöntem | Amaç                                                                   |
| ------------------------------------- | ------ | ---------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | Toplu tünel durumu (`phase`, `tunnelUrl`, `apiUrl` vb.)                |
| `/api/tunnels/tailscale/check`        | `GET`  | Alt düzey kontrolü: kurulu mu? giriş yaptınız mı? daemon çalışıyor mu? |
| `/api/tunnels/tailscale/install`      | `POST` | Tailscale (SSE akışlı ilerleme olayları) yükleyin — Linux/macOS        |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `tailscaled` Linux/macOS başlatın                                      |
| `/api/tunnels/tailscale/login`        | `POST` | Giriş akışını başlatın; bir tarayıcıda açmak için `authUrl` döndürür   |
| `/api/tunnels/tailscale/enable`       | `POST` | API bağlantı noktası için Dönüşüm Hunisini başlatın                    |
| `/api/tunnels/tailscale/disable`      | `POST` | Huniyi Durdur                                                          |

Tüm Tailscale uç noktaları yönetim kimlik doğrulaması gerektirir (bkz. `routeUtils.ts :: requireTailscaleAuth`).

Örnek etkinleştirme:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Huni yönetici konsolunda etkinleştirilmemişse yanıt, `funnelNotEnabled: true` yanı sıra tarayıcıda açılacak bir `enableUrl` de içerir.

### İsteğe bağlı ortam değişkenleri

| Değişken        | Amaç                                  |
| --------------- | ------------------------------------- |
| `TAILSCALE_BIN` | `tailscale` ikili yolunu geçersiz kıl |

## Uç nokta özeti

| Uç nokta                              | Yöntem | Vücut                               | Yetki    |
| ------------------------------------- | ------ | ----------------------------------- | -------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | yönetmek |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | yönetmek |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | yönetmek |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | yönetmek |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | yönetmek |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | yönetmek |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | yönetmek |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | yönetmek |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | yönetmek |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | yönetmek |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | yönetmek |

Merkezi `/api/settings/tunnels` uç noktası yoktur — her arka uç bağımsızdır.

ngrok `POST` gövdedeki bir `authToken` yalnızca geri döngüden veya özel LAN kabul eder; uzak arayan kişi `403` alır ve sunucunun `NGROK_AUTHTOKEN` ile tüneli etkinleştirir.

## OAuth geri çağrısıyla ilgili hususlar

OmniRoute'u bir tünel üzerinden kullanıma açtığınızda pano ve OAuth akışları,
geri çağrı URL'lerini `localhost` yerine **genel** ana bilgisayar adına göre
oluşturmalıdır. Aksi takdirde OAuth sağlayıcısı kullanıcıyı sunucularının
erişemeyeceği bir URL'ye yönlendirir ve el sıkışma başarısız olur.

Pano düzenlemeleri ve ayarları kaydetme işlemleri, tünel ana bilgisayar adının
`NEXT_PUBLIC_BASE_URL` içinde sabitlenmesini gerektirmez. Kimliği doğrulanmış
pano, aynı kaynağa yönelik güvenli olmayan istekleri oturuma bağlı bir CSRF
belirteciyle gönderir; bu nedenle geçici Cloudflare Quick Tunnel ana
bilgisayarları, oturum açıldıktan sonra normal kullanıcı arayüzü yönetimi için
kullanılmaya devam edebilir.

Şunu ayarlayın:

```bash
NEXT_PUBLIC_BASE_URL=https://<tünel-ana-bilgisayarınız>
```

ve OAuth'u başlatmadan önce OmniRoute'u yeniden başlatın. Geçici Cloudflare
Quick Tunnel'larda URL her yeniden başlatmadan sonra değişir; bu nedenle üretim
ortamındaki OAuth kullanımı için ayrılmış alan adına sahip ngrok'u veya
Tailscale Funnel'ı tercih edin.

## Sistem durumu ve izleme

Pano, tünel durumunu **Ayarlar → Tüneller** altında gösterir:

- Etkin arka uçlar ve mevcut `phase` (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- Mevcut genel URL ve bundan türetilen API URL'si (`<publicUrl>/v1`).
- Tünelin yönlendirme yaptığı yerel hedef URL.
- Varsa son hata mesajı.

Program aracılığıyla izlemek için her arka uca ait `GET` uç noktalarını
düzenli olarak sorgulayın. Aynı anda birden fazla arka ucun çalıştırılmasına
izin verilir; OmniRoute her birini bağımsız olarak izler.

## Sorun giderme

### "cloudflared ikili dosyası bulunamadı"

OmniRoute ilk kullanımda otomatik yüklemeyi dener. Yükleme engellendiyse (kısıtlı ağ, GitHub erişimi yok), `cloudflared` şuradan manuel olarak indirin:
<https://github.com/cloudflare/cloudflared/releases> ve set
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: kimlik doğrulama belirteci gerekli"

`phase: "needs_auth"` kimlik doğrulama belirtecinin bulunmadığı anlamına gelir. `NGROK_AUTHTOKEN` `.env` ayarlayın, kontrol paneli aracılığıyla yapılandırın veya bu makineden veya yerel ağından `authToken` POST gövdesine iletin.

### "kuyruk ölçeği: huni etkin değil"

Etkinleştirme yanıtı `funnelNotEnabled: true` içerdiğinde, kuyruk ağınız için Huni devre dışı bırakılır. Döndürülen `enableUrl` (veya yönetici konsolu özellik sayfasını) açın ve Huni'yi açın.

### "443 numaralı bağlantı noktası zaten başka bir Tailscale girişi tarafından kullanılıyor"

443 numaralı bağlantı noktasını neyin kullandığını görmek için `tailscale serve status` çalıştırın. Bu girişi başka bir bağlantı noktasına taşıyın veya kapatın, ardından Dönüşüm Hunisini yeniden etkinleştirin.

### Tünel URL değişiklikleri OAuth kırıyor

ngrok ayrılmış bir alanla veya Tailscale Funnel ile kullanın (her ikisi de düğüm başına kararlıdır). Cloudflare Hızlı Tünellerin tasarımı geçicidir ve uzun ömürlü OAuth geri aramaları için önerilmez.

### Tailscale için Linux/macOS izin reddedildi

`tailscaled` root'a ihtiyacı var. İlgili POST uç noktasına `sudoPassword` sağlayın veya arka plan programını kendiniz çalıştırın (`sudo systemctl start tailscaled`).

## Ayrıca bkz.

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — çıkış trafiği için giden proxy (1proxy, SOCKS5, HTTP).
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — `NEXT_PUBLIC_BASE_URL` dahil ortam değişkenlerinin tam listesi.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — kararlı genel barındırma için tünellemeye alternatifler.
- Kaynak: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
