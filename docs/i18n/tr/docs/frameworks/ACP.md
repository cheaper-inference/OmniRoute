# ACP registry and registered CLI launchers (Türkçe)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute, **CLI keşfini**, **yerel Agent Client Protocol'ünü** ve
**eski stdio adaptörlerini** birbirinden ayırır. Yüklü bir ikili dosyanın bulunması;
kimlik doğrulamasının, model uyumluluğunun veya bir istemi işlemeye hazır olduğunun
kanıtı değildir.

Kontrol paneli, envanter ve özel ajan kaydı için `GET /api/acp/agents` ve
`POST /api/acp/agents` kullanır. Bunlar yalnızca yerel yönetim rotalarıdır;
süreç başlatmak veya istem göndermek için kullanılan genel bir API değildir.
Dahili `AcpManager`, otomatik olarak bir HTTP sağlayıcı yedeğine dönüşmez.

## Kayıtlı sözleşmeler

`config/cli-tools-manifest.json` yerleşik başlatma ikili dosyaları, bağımsız değişkenler ve arka uç modları için gerçeğin kaynağıdır. Kayıt defteri, tanımlarını bu bildirimden alır. Algılama 60 saniye boyunca önbelleğe alınır.

- `acp`: Gemini sözleşmesi `gemini --acp` başlatır. Ayrı Antigravity CLI girişi (`agy`), `agy --version` araştırır ve `agy acp` başlatır. Her ikisi de resmi TypeScript SDK aracılığıyla yeni satırla ayrılmış ACP JSON-RPC'yi kullanır.
- `stdio-adapter`: diğer kayıtlı sözleşmeler eski yeni satır girişi, stdout çıkış bağdaştırıcısını korur. İki saniyelik bir çıkış boşta kalma süresi, yanıtını sona erdirir. Bu bağdaştırıcı** Olumsuz** bu CLIs için yerel ACP desteğini onaylayın.

[Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) ve [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/) için resmi lansman belgelerine bakın. İstemci, başlatma, oturum oluşturma, bilgi istemi istekleri, bildirimler ve iptal için [resmi ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) kullanır.

Özel aracı tanımları, yönetici tarafından kontrol edilen başlatma sözleşmeleri olarak kalır. Bir ikili dosyanın ve bağımsız değişkenlerin kaydedilmesi, sunucu kullanıcısının yerel yürütme ayrıcalıklarının işlenmesine izin verir; kayıt bir korumalı alan değildir. Sürüm araştırmaları yalnızca kayıtlı yürütülebilir dosyayı ve tanınan sürüm işaretini kabul eder.

## Dahili başlatma API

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

`spawn(agentId, options)` kayıtlı tanımdaki yürütülebilir dosyayı ve bağımsız değişkenleri çözer ve başlatma seçenekleri olarak `cwd` ve `env` kabul eder. Güvenilir uygulama kodu, `httpMcpServers` ile ayrı bir üçüncü argümanı ve yerel bir oturum için bir araç güncelleme geri çağrısını iletebilir. Varsayılan hibe boş. Aracı, `session/new` herhangi bir sunucu tanımlayıcısını almadan önce HTTP MCP desteğini duyurmalıdır. Yönetici, izni başlangıçta yakalar ve oturum oluşturmak için aynı değerleri kullanır. Antigravity lansmanı böyle bir bağış için `--process-per-session` kullanıyor.

Alt çocuk, CLI başlatıcılarıyla aynı işletim sistemini, terminali, yerel ayarı ve sertifika izin verilenler listesini devralır. Server/provider sırları üst ortamdan kopyalanmaz. Seçilen CLI ihtiyaç duyduğu kimlik bilgileri açıkça iletilmeli veya CLI kendi yerel kimlik doğrulaması aracılığıyla sağlanmalıdır. Çocuk hala yerel kullanıcının dosya sistemi izinlerine sahiptir ve kendi yapılandırmasını okuyabilir.

## Yerel yaşam döngüsü ve sınırlar

1. Kayıtlı ikili dosyayı oluşturun, ACP başlatın ve seçilen çalışma dizininde köklü bir oturum oluşturun. Başlatmanın on saniyelik bir sınırı vardır.
2. Bir istem gönderin ve yalnızca o oturum için metin bildirimleri toplayın. `sendPromptResult` yakalanan metni ve yerel istem RPC yanıtında bildirilen nedeni döndürür. `sendPrompt` her iki arka uç için de metin döndürür.
3. Tamamlanmamış başlatmalar da dahil olmak üzere tek bir son tarih kullanın; varsayılan süre 120 saniyedir. Aynı süreçteki eş zamanlı istemler reddedilir.
4. Yerel zaman aşımı durumunda `session/cancel` deneyin ve işlemi sonlandırın. Sınırlı 100 ms'lik bir pencere, bildirimin sonlandırılmadan önce temizlenmesini sağlar.
5. Başlatma başarısız olduğunda, bağlantı kapatıldığında, işlemden çıkıldığında veya arayan kişi işlemi sonlandırdığında aktarım durumunu kapatın ve oturumu kaldırın.

Araç izin istekleri reddedildi. Hiçbir dosya sistemi veya terminal istemci özelliği tanıtılmaz. Bu kısıtlamalar, alt ikili programın kendisini korumalı alana almaz veya CLI kendi yetkilendirme ayarlarını değiştirmez.

Hem yerel metin hem de eski stdout/stderr, en fazla 1 MiB karakteri korur ve en yeni çıktıyı bir kesme bildirimiyle korur. Bireysel bir yerel tel çerçeve, SDK ayrıştırmadan önce 2 MiB bayt ile sınırlıdır. Tamponlar istem başına sıfırlanır.

`kill(sessionId)` SIGTERM gönderir, ardından işlemden çıkılmamışsa beş saniye sonra SIGKILL. Eski bilgi istemi zaman aşımları dinleyicileri ve zamanlayıcıları serbest bırakır ancak oturumu başka bir istem için kullanılabilir durumda bırakır; arayanlar, işleri bittiğinde `kill()` veya `killAll()` sorumlu olmaya devam eder.

## Olaylar ve denetim

Yönetici, her biri `sessionId` içeren `stdout`, `stderr` ve `exit` yayınlar. `sessionError` arındırılmış bir aktarım hatası bildiriyor. Uyumluluk `error` olayı yalnızca bir aboneye sahip olduğunda yayınlanır; dolayısıyla eksik bir ikili program, işlenmeyen bir EventEmitter hatasına neden olamaz.

İsteğe bağlı araç güncelleme geri araması, kaynak oturumun geçerli dönüşü için `tool_call` ve `tool_call_update` bildirimlerini gözlemler. Her güncelleme ID araç çağrısını taşır ve sonuç veya hata verilerini içerebilir. Çalışan, araç çağrısını gerçekleştirir ve sonucunu doğrudan alır. Gözlemlenen tüm yüklere güvenilmeyen veriler olarak davranın.

- `getSession(sessionId)` yönetilen bir oturumu veya `undefined` döndürür.
- `getActiveSessions()` durdurulan veya durdurulan oturumları hariç tutar.
- `sendInput(sessionId, input)` yalnızca canlı eski bağdaştırıcı için kullanılabilir; yerel ACP JSON-RPC akışını korumak için ham girişi reddeder.
- `killAll()` bu örnek tarafından yönetilen her oturumu sonlandırır.

## Doğrulama sınırları

Belirlenimci sabit test verileri; yerel el sıkışmayı, metin çıktısını, reddedilen
izinleri, iptali, eşzamanlı istemleri, başarısız ilklendirmeyi, süreç çıkışını,
çıktı sınırlarını ve gizli bilgi yalıtımını kapsar. Mevcut eski
arabellek/dinleyici regresyonları da kapsanmaya devam eder. Bu testler, canlı
bir Gemini oturum açma işlemini veya başarılı sağlayıcı çıkarımını göstermez;
bunlar hedef ortamda ayrıca yetkilendirilmiş bir duman testi gerektirir.

## İlgili belgeler

- [Ajan protokolleri](./AGENT_PROTOCOLS_GUIDE.md)
- [CLI başlatma sözleşmeleri](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI araçları](../reference/CLI-TOOLS.md)
- [A2A sunucusu](./A2A-SERVER.md)
- [Bulut ajanları](./CLOUD_AGENT.md)
