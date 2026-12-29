# Providers — Claude Web (Türkçe)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` kimliği doğrulanmış bir `claude.ai` tarayıcı oturumu aracılığıyla OpenAI formatındaki sohbet isteklerini gönderir. Yürütücü, sağlanan çerezi normalleştirir, kimliği doğrulanmış bir kuruluşu çözer, konuşma durumunu hazırlar, doğrudan veya tarayıcı aktarımını seçer ve yukarı akışlı SSE yanıtını kesin olarak çevirir. Orkestrasyon `open-sse/executors/claude-web.ts:320`.

> **Web Çerezi sağlayıcılarında yeni misiniz?**
>
> Okumak**`docs/getting-started/WEB-COOKIE-GUIDE.md`** Bu sağlayıcıya özel kılavuzu izlemeden önce genel kurulum süreci, kimlik doğrulama kılavuzu, sınırlamalar ve sorun giderme için.

### Model kataloğu

Sağlayıcı kayıt defteri tam olarak bu dört statik modeli IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`) gösterir:

| Model ID                 | Ekran adı               |
| ------------------------ | ----------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (web) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (web)  |
| `claude-sonnet-5`        | Claude Sonnet 5 (web)   |
| `claude-3-opus-20240229` | Claude Opus 3 (web)     |

Diğer herhangi bir ID modeli, `claude.ai` herhangi bir şey gönderilmeden önce 400 ile reddedilir.

> **Emekli modeli:** `claude-sonnet-4-6` artık ücretsiz Claude.ai seçici tarafından sunulmamaktadır (2026-12-07 yakalamasında kullanımdan kaldırılıyor olarak listelenmiştir ve 2026-12-15'te kaldırılmıştır), dolayısıyla kayıt defterinde yer almamaktadır. `cw/claude-sonnet-4-6` sabitlenen istekler artık 400 değerini döndürüyor; bunun yerine listelenen bir modeli kullanın (`claude-haiku-5-5` varsayılandır).

Bu sağlayıcı için dinamik model keşfi uygulanmadı. Yukarıdaki liste çalışma zamanı kataloğudur.

> [!WARNING]
> **Claude Web, ücretli kullanıcılar için değil, ücretsiz Claude.ai kullanıcılarının Claude erişmesinin bir yoludur.** Bunu kullanan ücretli bir hesabın, Hizmet Koşullarını ihlal etmesi nedeniyle kalıcı olarak yasaklanması muhtemeldir. Bu nedenle bu sağlayıcının model listesi yalnızca ücretsiz bir hesabın kullanabileceği modelleri ve ayrıca Claude Code'un sunmadığı Opus 3'ü içerir.** Ücretli kullanıcıların bunun yerine Claude Code veya Anthropic API kullanmaları şiddetle tavsiye edilir.** Opus 3'e ihtiyaç duymadıkları sürece.

### Kimlik bilgileri ve kuruluş çözümü

Tam `claude.ai` Cookie başlığını veya çıplak bir oturum değerini sağlayın. Çıplak değerler `sessionKey` normalleştirilir; diğer çerezler sağlanırsa korunur. Yürütücü, çerezi `cookie` veya `apiKey` aracılığıyla kabul eder ve bağlantı verilerinden (`open-sse/executors/claude-web.ts:72`) isteğe bağlı `deviceId` ve `orgId` değerlerini okur.

`orgId` yoksa, yürütücü `GET https://claude.ai/api/organizations` çağırır ve kimliği doğrulanmış Claude Web oturumu (`open-sse/executors/claude-web.ts:141`) tarafından döndürülen ilk organizasyonu kullanır. Geçerli bir kuruluş döndürülmediğinde başarısız olur, reddedilen oturum yetkilendirmesini 401 olarak bildirir ve Cloudflare sorgulamasını kimlik doğrulama hatasından ayırır.

### Konuşma işlemleri

İsteğe bağlı üst düzey `claude_web` nesnesi katıdır. Bilinmeyen alanlar reddedilir. Kabul edilen alanlar `open-sse/executors/claude-web/session.ts:50` tanımlanmıştır:

| Alan                  | Anlam                                                                        |
| --------------------- | ---------------------------------------------------------------------------- |
| `operation`           | varsayılan olarak `completion` ; yeniden deneme dönüşü için `retry` kullanın |
| `conversation_id`     | Mevcut bir görüşme için açık UUID                                            |
| `parent_message_uuid` | Ebeveyn asistanı mesajı için açık UUID                                       |
| `timezone`            | Geçerli IANA saat dilimi adı                                                 |
| `locale`              | Yapısal olarak geçerli yerel ayar                                            |
| `tool_states`         | İsteğe bağlı hesap araç durumu dizisi, 128 girişle sınırlıdır                |

Hazırlanan istekler iki yukarı akış uç noktasından (`open-sse/executors/claude-web.ts:203`) birini kullanır:

- `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion` yeni veya takip eden bir dönüş gönderisi.
- `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion` yeniden deneme gönderisi gönderilir.

Yeni bir dönüş `create_conversation_params` içeriyor. Önbelleğe alınmış veya açıkça bağlantılı bir takip `parent_message_uuid` içerir ve `create_conversation_params` atlar. Yeniden deneme hem konuşmayı hem de ana mesaj durumunu gerektirir ve herhangi bir istem (`open-sse/executors/claude-web/session.ts:254`) göndermez. Yeni konuşmalar, kimliği doğrulanmış UI `/new` adresinde açar; önbelleğe alınmış veya açıkça bağlantılı takipler, tam konuşma sayfasını (`open-sse/executors/claude-web/session.ts:324`) açar.

Konuşma durumu, SHA-256 hesap kapsamı ve standart arayan transkripti tarafından anahtarlanan bir bellek içi önbellektir. Girişlerin süresi 30 dakika sonra dolar ve önbellek 5.000 girişle (`open-sse/executors/claude-web/session.ts:12`) sınırlıdır. Durum yalnızca katı akış ayrıştırıcısı `message_stop` gözlemledikten sonra işlenir; süreç yeniden başlatıldığında onu atın. Önbellek kaybı durumunda, önceki mesajları sessizce bırakmak yerine çoklu mesaj isteği tek bir kurtarma isteminde serileştirilir.

Yerel ayar ve saat dilimi bu önceliği kullanır: `claude_web` değeri, bağlantı değeri, çalışma zamanı değeri isteyin, ardından yerel ayar için `en-US` veya saat dilimi (`open-sse/executors/claude-web/session.ts:218`) için `UTC`.

### Araçlar ve istek yükleri

Doğrudan istekler yalnızca arayan tarafından sağlanan yapısal olarak geçerli OpenAI işlev araçlarını dönüştürür. Üretilmiş bir statik varsayılan araç listesi (`open-sse/executors/claude-web/payload.ts:102`) yoktur.

Bunun yerine tarayıcı istekleri, kimliği doğrulanmış UI isteğini yakalar ve hesap araçlarını, araç durumlarını ve kişiselleştirilmiş stillerini korur. Hazırlanan konuşma, model, akıl yürütme, bilgi istemi ve mesaj UUID alanları yine de yakalanan isteği (`open-sse/executors/claude-web/browserTransport.ts:175`) geçersiz kılar. Tarayıcı şablonlarının kapsamı hesap, organizasyon, çerez, yerel ayar ve saat dilimi karmasına göre belirlenir ve 30 dakika sonra sona erer (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Doğrudan isteğin arayan aracı olmadığında, bu kapsamlı şablonu yeniden kullanabilir; açık arayan araçları önceliklidir (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Taşıma seçimi

Varsayılan yol, yapılandırılmış Chrome 146 profili ve sağlanan çerez (`open-sse/services/claudeTlsClient.ts:23`) ile `tlsFetchClaude()` çağıran `sendClaudeWebDirect()`. Bir çözücü başlatmaz veya yedek bir çerez üretmez.

Hesap kapsamlı tarayıcı bağdaştırıcısını birincil aktarım yapmak için `WEB_COOKIE_USE_BROWSER` `1`, `true` veya `on` olarak ayarlayın. Tanınan bir Cloudflare 403 mücadelesinin doğrudan aktarımdan tarayıcı bağdaştırıcısına (`open-sse/executors/claude-web.ts:195`) geri çekilmesine izin vermek için `OMNIROUTE_BROWSER_POOL` aynı değerlerden birine ayarlayın. Diğer HTTP hataları bu geri dönüşü tetiklemez.

Tarayıcı bağdaştırıcısı, çerezleri aynı havuzlanmış Playwright bağlamı içinde tutar, yukarıda açıklanan kapsamlı karma anahtarı kullanır ve tamamlamayı bu bağlamdan (`open-sse/executors/claude-web/browserTransport.ts:444`) gönderir. Hiçbir zaman tarayıcı tarafından çözülen bir çerezi doğrudan TLS istemcisine aktarmaz. Tarayıcının yeniden denemeleri, aynı gerçek Playwright bağlamına (`open-sse/executors/claude-web/browserTransport.ts:467`) bağlı, süresi dolmamış bir UI şablonu gerektirir. Tarayıcı yanıtı okumaları, kimliği doğrulanmış sayfada artımlı olarak çalıştırılır, isteğin iptali kabul edilir ve 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`) aşar aşmaz yukarı akış gövdesi iptal edilir.

Yürütücü, düzeltilmiş bir denetim projeksiyonunu paylaşılan istek kaydediciye döndürür: organizasyon, konuşma ve mesaj UUIDs, bilgi istemi metni, araç tanımları, çerezler ve cihaz tanımlayıcıları hariç tutulur (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Aktarım istisnaları ayrıca atılan mesaj yerine genel bir bağlantı hatası döndürür.

### SSE davranışı

`createClaudeWebResponse()` LF veya CRLF çerçevelemeyi ve çok satırlı `data:` alanlarını yönetir. Metin deltalarını `content`, düşünme deltalarını `reasoning_content` ve bilinen meta veri olaylarını `claude_web` yanıt uzantısına eşler. Her meta veri etkinliği, kendi izin verilenler listesi (`open-sse/executors/claude-web/stream.ts:37`) aracılığıyla yansıtılır. Konuşma, ebeveyn mesajı, asistan mesajı ve işlem meta verileri de `X-OmniRoute-Claude-Web-*` başlıklarında (`open-sse/executors/claude-web/stream.ts:364`) döndürülür.

Ayrıştırıcı, hatalı biçimlendirilmiş JSON, yukarı akış `error` olayları, bilinmeyen olay türleri, geçersiz sıralama, içerik bloğu uyumsuzlukları veya `message_stop` önceki EOF durumlarında kapatılamaz. Akış çıktısı bir bitiş öbeği ve bir `[DONE]` yayar; arabelleğe alınmış çıktı aynı ayrıştırıcıyı kullanır. Ayrıştırıcı `message_stop` hemen terminal olarak ele alır, izleyen yukarı akış verilerini iptal eder ve aşağı akış iptalini yukarı akış okuyucusuna (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`) yayar. Sonlandırılmamış SSE satırları ve birikmiş olaylar 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`) ile sınırlıdır.

### Dosyalar

| Dosya                                                    | Amaç                                    |
| -------------------------------------------------------- | --------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Statik sağlayıcı modeli kaydı           |
| `open-sse/executors/claude-web.ts`                       | Yürütücü orkestrasyonu                  |
| `open-sse/executors/claude-web/payload.ts`               | Yük ve takım dönüşümü                   |
| `open-sse/executors/claude-web/session.ts`               | Durum ve transkript önbelleğini çevirin |
| `open-sse/executors/claude-web/transport.ts`             | Doğrudan taşıma adaptörü                |
| `open-sse/executors/claude-web/browserTransport.ts`      | Hesap kapsamlı tarayıcı bağdaştırıcısı  |
| `open-sse/executors/claude-web/stream.ts`                | Kesin SSE çevirisi                      |
| `open-sse/services/claudeTlsClient.ts`                   | Yerli TLS taşımacılığı                  |
| `open-sse/services/browserPool.ts`                       | Havuza alınmış Playwright bağlamları    |

### Test

Deterministik Claude Web paketini gerçek kimlik bilgileri olmadan çalıştırın:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

`tests/unit/claude-web-auto-refresh.test.ts` Oyun Yazarına bağlı durumlar açıkça atlanmıştır. Bu depo şu anda kimlik bilgilerine sahip bir Claude Web canlı test komut dosyasını tanımlamadığından, atlanan bu vakalar çalışma zamanı kanıtı değildir.

### Kurmak

1. OmniRoute `npm run dev` veya yerleşik bir kurulumla başlatın.
2. Kontrol Paneli → Sağlayıcılarını açın → Sağlayıcı Ekle'yi açın.
3. Web Çerezi kategorisini ve Claude Web'i seçin.
4. Kimliği doğrulanmış bir `claude.ai` isteğinden kopyalanan Çerez başlığının tamamını yapıştırın.
