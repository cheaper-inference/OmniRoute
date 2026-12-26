# Log export (Türkçe)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/LOG-EXPORT.md) · 🇪🇹 [am](../../../am/docs/frameworks/LOG-EXPORT.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/LOG-EXPORT.md) · 🇦🇿 [az](../../../az/docs/frameworks/LOG-EXPORT.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/LOG-EXPORT.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/LOG-EXPORT.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/LOG-EXPORT.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/LOG-EXPORT.md) · 🇩🇰 [da](../../../da/docs/frameworks/LOG-EXPORT.md) · 🇩🇪 [de](../../../de/docs/frameworks/LOG-EXPORT.md) · 🇬🇷 [el](../../../el/docs/frameworks/LOG-EXPORT.md) · 🇪🇸 [es](../../../es/docs/frameworks/LOG-EXPORT.md) · 🇪🇪 [et](../../../et/docs/frameworks/LOG-EXPORT.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/LOG-EXPORT.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/LOG-EXPORT.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/LOG-EXPORT.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/LOG-EXPORT.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/LOG-EXPORT.md) · 🇮🇱 [he](../../../he/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/LOG-EXPORT.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/LOG-EXPORT.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/LOG-EXPORT.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/LOG-EXPORT.md) · 🇮🇩 [id](../../../id/docs/frameworks/LOG-EXPORT.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/LOG-EXPORT.md) · 🇮🇹 [it](../../../it/docs/frameworks/LOG-EXPORT.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/LOG-EXPORT.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/LOG-EXPORT.md) · 🇰🇭 [km](../../../km/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/LOG-EXPORT.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/LOG-EXPORT.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/LOG-EXPORT.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/LOG-EXPORT.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/LOG-EXPORT.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/LOG-EXPORT.md) · 🇲🇲 [my](../../../my/docs/frameworks/LOG-EXPORT.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/LOG-EXPORT.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/LOG-EXPORT.md) · 🇳🇴 [no](../../../no/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [or](../../../or/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/LOG-EXPORT.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/LOG-EXPORT.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/LOG-EXPORT.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/LOG-EXPORT.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/LOG-EXPORT.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/LOG-EXPORT.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/LOG-EXPORT.md) · 🇱🇰 [si](../../../si/docs/frameworks/LOG-EXPORT.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/LOG-EXPORT.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/LOG-EXPORT.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/LOG-EXPORT.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/LOG-EXPORT.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [te](../../../te/docs/frameworks/LOG-EXPORT.md) · 🇹🇭 [th](../../../th/docs/frameworks/LOG-EXPORT.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/LOG-EXPORT.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/LOG-EXPORT.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/LOG-EXPORT.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/LOG-EXPORT.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/LOG-EXPORT.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/LOG-EXPORT.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/LOG-EXPORT.md)

---

OmniRoute çağrı günlüklerinin harici bir analiz deposuna sürekli, artımlı olarak dışa aktarılması.

Günlükler panosu sekmesi, istek geçmişini SQLite'ta (`call_logs`) tutar; bu geçmiş,
rotasyon ve saklama süresiyle sınırlıdır. Günlük dışa aktarma, aynı kayıt kümesini bir zamanlamaya göre dışarı göndererek yerel
veritabanından daha uzun süre saklanmasını ve diğer verilerle birleştirilmesini sağlar. İlk hedef BigQuery'dir;
işlem hattı bir kayıt defteri yapısındadır, dolayısıyla yeni hedefler mevcut yapıya eklenebilir.

---

## 1. Nasıl çalışır?

```
server (decrypt + validate config, reconcile cursor)
  → start IPC → isolated exportChild OS process
    → read-only storage.sqlite → shared call-log query/mapping
      → async artifact hydration → destination prepare()/send()
        → batch IPC → server persists cursor → ack IPC
          → next batch; done IPC → server records success
```

- **Takvim** — bir `JobRegistry` cron işi, `log_export`, varsayılan olarak `0 * * * *` (saatlik, UTC) olarak ayarlanır. `src/lib/initCloudSync.ts` kayıtlı; `OMNIROUTE_LOG_EXPORT_CRON` ile geçersiz kılınabilir. Her tik her şeyi boşaltır** etkinleştirilmiş** hedef sırasıyla.
- **Cursor** — SQLite örtülü `call_logs.rowid`, `log_export_destinations.cursor_row_id` hedef başına kalıcı oldu. `timestamp` kasıtlı olarak imleç değildir: arayanlar kendi değerlerini sağlayabilirler, böylece daha sonra başlayan daha hızlı bir istekten sonra yavaş bir istek yazılabilir ve bir zaman damgası imleci onu atlar.
- **harmanlama** istek başına — `batch_size` satırları (varsayılan 500), çalıştırma başına `max_rows_per_run` satırları (varsayılan 10000) böylece büyük bir biriktirme listesi, bir tanesini engellemek yerine birkaç onay işareti üzerinden akar.
- **Teslimat** — imleç yalnızca `send()` çözümlendikten sonra ilerler. Başarısız bir grup, imleci olduğu yerde bırakır, böylece aynı satırlar bir sonraki çalıştırmada yeniden denenir. Garanti, en az bir kez artı hedef tarafında tekilleştirmedir, tam olarak bir kez doğru değildir: BigQuery kendi tekilleştirme penceresi içinde en iyi çaba esasına göre onurlandırdığı çağrı günlüğü kimliğine göre her satırı anahtarlar.
- **Örtüşme koruması** — cron tik ve `POST .../run` birlikte ateş edebilir. Halihazırda boşalan bir hedef, iki kez boşaltmak yerine atlanır (çalışma sonucunda `skipped: true` ), dolayısıyla eşzamanlı bir çalıştırma, bir toplu işi yeniden gönderemez veya imleci geriye doğru yazamaz.
- **Kurtarmayı temizle** — `cursor_row_id` `MAX(rowid)` üzerine çıkarsa (tüm masa temizlendi ve satırlar yeniden başlatıldı), koşucu kalıcı olarak kör olmak yerine 0'a geri sarılır.

### İzole koşucu ve sınırlar

Düğümde çalıştırılan her hedef, ayrı, kısa ömürlü bir OS alt süreci başlatır ( IPC ile değil, `worker_threads` ile `child_process` ). Gövde okumaları, yük JSON parsing/serialization, hedef `prepare()` ve hedef ağ I/O tümü sunucunun olay döngüsünde değil, orada çalışır. Yalnızca yapılandırma ve küçük ilerleme mesajları IPC geçer; dışa aktarılan kayıtlar hiçbir zaman sunucuya geri dönmez. Cron işi ve Run now rotası aynı genel sonucu ve örtüşme korumasını korur.

Çocuk, sunucunun çözümlenen `DATA_DIR/storage.sqlite` salt okunur olarak `node:sqlite` kullanarak `busy_timeout=5000` ve `query_only=ON` ile açar. Hiçbir DB singleton'unu içe aktarmaz ve hiçbir geçiş, yedekleme veya SQLite güncellemesi gerçekleştirmez. Missing/corrupt yapıt defter tutma (bozuk yapı UPDATE dahil) yalnızca kontrol paneli ayrıntı yolunda kalır. Her iki yol da saf bir ayrıntı çözümleyiciyi paylaşıyor; dışa aktarma, eşzamansız dosya sistemi okumalarını ve aynı yapıyı kullanır → eski satır içi → eski disk → yok çözümleme sırası. Bir çalıştırma, alt okuyucuyu açtığında maksimum ekleme satır kimliğinin anlık görüntüsünü alır; daha sonraki eklemeler bir sonraki çalıştırmayı bekler. Bu, uzun ömürlü bir SQLite işlemi değil, bir ekleme sınırıdır: WAL yazarları ve kontrol noktaları, ağ beklemeleri sırasında serbest kalır. Mevcut satırların Updates/deletions bu sınır tarafından dondurulmaz.

Kabul edilen her gruptan sonra çocuk bir onay bekler. Sunucu önce imleci `advanceLogExportCursor` ile tutar, ardından `ack` gönderir; bir sonraki parti ondan önce başlamıyor. Gönderim hatası, kilitlenme veya zaman aşımı kayıtları, söz konusu toplu işlemi ilerletmeden başarısız olur. Daha önce onaylanan gruplar bağlı kalır; en fazla bir onaylanmamış parti yeniden gönderilebilir. Başarı yalnızca `done` ve temiz bir çocuk çıkışından sonra kaydedilir. Başarısızlıklar çocuğu SIGTERM ile sonlandırır, 500 ms sonra SIGKILL yükselir ve çalıştırıcı işlemin kapanmasını bekler.

| Ortam değişkeni                               | Varsayılan | Amaç                            |
| --------------------------------------------- | ---------- | ------------------------------- |
| `OMNIROUTE_LOG_EXPORT_RUN_TIMEOUT_MS`         | 900000     | Hedef başına duvar saati sınırı |
| `OMNIROUTE_LOG_EXPORT_CHILD_MAX_OLD_SPACE_MB` | 1024       | MB alt V8 eski alan sınırı      |

Invalid/non-positive/non-integer değerleri varsayılanları kullanır. Yığın ayarı toplam RSS sınırı değildir; çok büyük gruplar yine de alt belleği tüketebilir ve çalıştırmayı güvenli bir şekilde başarısızlığa uğratabilir. 1024 MB varsayılanı, BigQuery'nin bayt parçalı JSON serileştirmesi de dahil olmak üzere, gövdelerin etkin olduğu 512 KiB yapıtlarından oluşan varsayılan 500 satırlık toplu iş için boşluk bırakır. 10.000 sıralı gövde grubunu güvenli hale getirmez. V8 yığın tükenmesi, eyleme geçirilebilir bir hatayı kaydeder: toplu iş boyutunu azaltın veya `OMNIROUTE_LOG_EXPORT_CHILD_MAX_OLD_SPACE_MB` artırın; imleç son onaylanan grupta kalır. Tarihi inline/disk bedenleri modern eser başlığı kapsamında değildir. Operatörler, özellikle hafızası sınırlı kapsayıcılar içinde olmak üzere RSS bütçesini ayrı olarak ayırmalıdır.

Çocuk yalnızca çözümlenen `DATA_DIR`, `NODE_ENV`, açık `TZ` (eski dosya adı yerel zaman çözünürlüğü), varsa `ELECTRON_RUN_AS_NODE` ve şu giden girişleri miras alır: `HTTP_PROXY`, `HTTPS_PROXY`, `ALL_PROXY`, `NO_PROXY` (ve bunların küçük harf biçimleri), `OMNIROUTE_LOCAL_PROVIDER_NODE_HOSTS`, `NODE_EXTRA_CA_CERTS`, `SSL_CERT_FILE`, `SSL_CERT_DIR`. Küresel bir Undici dağıtıcısı, `NO_PROXY` dahil olmak üzere sunucunun saf ortam proxy çözümlemesini ve yerel ana bilgisayar atlama kurallarını paylaşır; `proxyFetch.ts` veya DB/feature bayraklarını içe aktarmaz. Proxy kimlik bilgileri, iletilen çıktıdan ve kaydedilen hatalardan çıkarılır. Hedef kimlik bilgileri yalnızca tek bir başlangıç IPC mesajıyla seyahat eder; hiçbir zaman argv veya ortamda seyahat etmez; output/error iletme öneki eklenir ve sterilize edilir. Her cron çalıştırmasında Node'un SQLite uyarısının tekrarlanmasını önlemek için alt exec bağımsız değişkenlerinde yalnızca `ExperimentalWarning` devre dışı bırakılır; diğer uyarı türleri görünür durumda kalır.

Hedef modüller Next.js/server-only bağımlılıkları olmadan içe aktarılabilir olmalıdır. Mevcut BigQuery uygulaması zaten bu sözleşmeyi karşılıyor. Erişim belirteci önbellekleri yalnızca alt çalıştırma için geçerlidir, çalıştırmalar arasında geçerli değildir. Düğüm desteklenen çalışma zamanıdır (`package.json` motorları). En iyi çaba gerektiren, desteklenmeyen bir Bun uyumluluk yolu mevcuttur ( `src/lib/db/core.ts` / adaptörlerde `bun:sqlite` ve `Dockerfile.bun`), dolayısıyla dışa aktarımların bu yolun altında kalmaması gerekir. Bun altında, dışa aktarmalar önceki işlem içi yolu korur ve tek seferlik bir uyarı verir: alt heap/timeout yalıtımı kullanılamıyor. Olay döngüsü ve OOM izolasyonu için Node'u kullanın.

`includeBodies` etkinleştirildiğinde, saatlik yük biriktirme listesi biriktirmek yerine `OMNIROUTE_LOG_EXPORT_CRON="*/5 * * * *"` gibi dakika düzeyinde bir ritmi tercih edin. Parti ve satır sınırları hâlâ her çalıştırmayı sınırlıyor. İşlem başlangıcı, çalıştırma başına hedef başına ödenir; bu, sunucu olay döngüsü izolasyonu için küçük bir başlangıç maliyeti sağlar, toplam CPU kullanımını azaltmaz.

### Yükler (istemler ve tamamlamalar)

Varsayılan olarak dışa aktarma yalnızca Günlüklerin özet alanlarını taşır.** liste** gösterir. Açılıyor** İstemleri ve yanıtları dışa aktar** (`includeBodies`) ayrıca Günlüklerin gönderdiklerini de gönderir** detay** her arama için bölme gösterilir:

| Alan                             | Ne tutar                                                          |
| -------------------------------- | ----------------------------------------------------------------- |
| `request_body` / `response_body` | Kontrol paneli bunları oluştururken çağrı verileri                |
| `pipeline_route_decision`        | Yönlendiricinin hangi hedefi ve modeli seçtiği                    |
| `pipeline_client_request`        | Ham istek tam olarak müşterinin gönderdiği şekilde                |
| `pipeline_openai_request`        | Dahili OpenAI şekline çevrildikten sonra                          |
| `pipeline_provider_request`      | Gerçekte yukarı yönde gönderildiği şekliyle, sağlayıcı lehçesinde |
| `pipeline_provider_response`     | Ham yukarı akış yanıtı                                            |
| `pipeline_client_response`       | Arayan kişiye ne geri verildi?                                    |
| `pipeline_error`                 | Başarısız bir çağrı için ardışık düzen düzeyinde hata ayrıntısı   |
| `bodies_truncated`               | Yukarıdaki herhangi bir alan `maxBodyBytes` çarptığında doğrudur  |

Bu hızlı içeriktir, dolayısıyla** varsayılan olarak kapalı** ve kasıtlı olarak varış noktasına göre bir seçim. Dışa aktarma ve `getCallLogById` ayrıntı çözümünü paylaştığından, gösterge panosunda gösterilenler gönderilir. Düzenleme, bir çağrı dışa aktarıldığında değil günlüğe kaydedildiğinde gerçekleşir:

- **Kimlik bilgileri:** `api_key`, `authorization` ve `password` gibi alanlar `[REDACTED]` olarak depolanır. Bilgi istemine yapıştırılan anahtar bir alan değil metindir, dolayısıyla yazıldığı gibi saklanır.
- **Kişisel veriler:** varsayılan olarak alındığı şekilde saklanır. `PII_RESPONSE_SANITIZATION` açıkken, `redact` (varsayılan mod) veya `block` modunda, seçilen türler** Kontrol Paneli → Ayarlar → Güvenlik → PII maskeleme** isteklerde ve yanıtlarda maskelenir. `PII_REDACTION_ENABLED` tek başına yeterli değildir: sağlayıcıya gönderilen isteği maskeler, istemcinin gönderdiği istek ve yanıtlar alındığı gibi saklanır. Bir bayrağın açılması halihazırda günlüğe kaydedilmiş aramaları değiştirmez.
- **Kayıt tutmayan anahtarlar:** `noLog` API anahtarıyla yapılan bir çağrı hiçbir yük depolamaz, dolayısıyla dışa aktarılacak hiçbir şey yoktur.

Yükler, dosya sistemi yapısından satır başına okunur, bu nedenle nemlendirme yalnızca onu isteyen hedefler için çalışır. Eksik veya bozuk bir yapıt, toplu işlemin başarısız olması ve imlecin zor durumda kalması yerine özetini boş verilerle dışarı aktarır.

`maxBodyBytes` (varsayılan 262144) her alanı kapatır. Daha uzun yükler** düşürülmek yerine kısaltıldı** — kırpılmış bir istem hala "ne soruldu" — yanıtını veriyor ve satır `bodies_truncated` ile işaretleniyor. Parça parça aktarılan deltalar dışa aktarılmaz; birleştirilmiş yanıt zaten `pipeline_provider_response` ve `pipeline_client_response`.

---

## 2. Dosyalar

| Bileşen                                 | Konum                                        |
| --------------------------------------- | -------------------------------------------- |
| Hedef sözleşmesi                        | `src/lib/logExport/types.ts`                 |
| Kayıt defteri                           | `src/lib/logExport/registry.ts`              |
| Gizli bilgi işleme                      | `src/lib/logExport/secrets.ts`               |
| Çalıştırıcı (üst süreç IPC)             | `src/lib/logExport/runner.ts`                |
| Süreç yaşam döngüsü                     | `src/lib/logExport/childRunner.ts`           |
| Alt süreç giriş noktası                 | `src/lib/logExport/exportChild.ts`           |
| Salt okunur açıcı                       | `src/lib/db/logExportReadOnly.ts`            |
| Paylaşılan sorgu/eşleme                 | `src/lib/usage/callLogExportQueries.ts`      |
| Ayrıntı çözümleyici                     | `src/lib/usage/callLogDetailResolver.ts`     |
| API izdüşümü                            | `src/lib/logExport/presenter.ts`             |
| BigQuery hedefi                         | `src/lib/logExport/destinations/bigquery.ts` |
| Google hizmet hesabı kimlik doğrulaması | `src/lib/logExport/googleServiceAccount.ts`  |
| Çağrı günlüğü kaynağı                   | `src/lib/usage/callLogExportSource.ts`       |
| Kalıcı depolama                         | `src/lib/db/logExportDestinations.ts`        |
| Cron görevi                             | `src/lib/jobs/logExportJob.ts`               |
| REST katmanı                            | `src/app/api/log-export/`                    |
| Kontrol paneli sayfası                  | `src/app/(dashboard)/dashboard/log-export/`  |

Şema: `src/lib/db/migrations/170_log_export_destinations.sql`.

---

## 3. REST API

Tüm rotalar yönetim kimlik doğrulaması gerektirir (`requireManagementAuth`). Gizli bilgiler asla döndürülmez:
saklanan bir gizli bilgi, doğrudan `__stored__` değeri olarak döner ve bir güncellemede bu değerin geri gönderilmesi
saklanan kimlik bilgisini korur.

Türü bir gizli bilgi tanımlayan bir hedefi oluşturmak veya güncellemek **`STORAGE_ENCRYPTION_KEY`
gerektirir**. Bu anahtar olmadan `encrypt()` veriyi sessizce olduğu gibi geçirir; bu nedenle kimlik bilgisini
SQLite'a düz metin olarak yazmak yerine yazma işlemi 400 ile reddedilir (Telegram webhook'unun
uyguladığı korumanın aynısı).

| Yöntem   | Yol                                      | Amaç                                                                        |
| -------- | ---------------------------------------- | --------------------------------------------------------------------------- |
| `GET`    | `/api/log-export/types`                  | Hedef türleri + yapılandırma alanı listeleri                                |
| `GET`    | `/api/log-export/destinations`           | Hedefleri listele (gizli bilgiler gizlenmiş olarak)                         |
| `POST`   | `/api/log-export/destinations`           | Bir hedef oluştur                                                           |
| `GET`    | `/api/log-export/destinations/{id}`      | Tek bir hedefi oku                                                          |
| `PUT`    | `/api/log-export/destinations/{id}`      | Adı / etkinlik durumunu / yapılandırmayı / toplu işleme ayarlarını güncelle |
| `DELETE` | `/api/log-export/destinations/{id}`      | Sil                                                                         |
| `POST`   | `/api/log-export/destinations/{id}/test` | Kimlik bilgilerini sına, hiçbir şey yazma                                   |
| `POST`   | `/api/log-export/destinations/{id}/run`  | Bekleyenleri şimdi aktar, zamanlanmış çalıştırmayla aynı yolu kullan        |
| `GET`    | `/api/log-export/status`                 | Cron durumu, son çalıştırmalar, hedef başına bekleyen birikim               |

Kullanıcı arayüzünü genel amaçlı kılan, `GET /api/log-export/types` uç noktasıdır: kontrol paneli formu
döndürülen alan tanımlayıcılarından oluşturulur; böylece yeni bir hedef için kullanıcı arayüzünde değişiklik gerekmez.

---

## 4. BigQuery hedefi

Yapılandırma anahtarları (`type: "bigquery"`):

| Anahtar              | Notlar                                                                                                                          |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `projectId`          | Veri kümesini barındıran GCP projesi                                                                                            |
| `datasetId`          | `[A-Za-z0-9_]+`                                                                                                                 |
| `tableId`            | `[A-Za-z0-9_]+`                                                                                                                 |
| `location`           | Yalnızca veri kümesinin oluşturulması gerektiğinde kullanılır (varsayılan `EU`)                                                 |
| `serviceAccountJson` | Hizmet hesabı anahtarı. Gizli bilgi: beklemede şifrelenir, hiçbir zaman döndürülmez                                             |
| `autoCreate`         | Eksik veri kümesini/tabloyu oluşturur; null değer alabilen kullanım kanıtı sütunlarını koşullu olarak ekler (varsayılan `true`) |

Hizmet hesabının hedef tabloda `bigquery.tables.updateData` iznine ve `autoCreate` açıkken
`bigquery.datasets.create` / `bigquery.tables.create` izinlerine ihtiyacı vardır.
Mevcut bir tabloyu iki null değer alabilen kullanım kanıtı alanını eklemek üzere güncellemek de
`bigquery.tables.update` izni gerektirir. Eksik bir izin, imleci ilerletmeden dışa aktarma işleminin
başarısız olmasına neden olur.

Yapılandırılmış bir toplu işlem bir **imleç** birimidir, HTTP birimi değildir: `send()` bunu en fazla
500 satırlık insertAll çağrılarına böler; dolayısıyla büyük bir `batch_size`, BigQuery'nin 10 MB
istek sınırını aşamaz. Geçici durumlar (408/429/500/502/503/504), aynı insertIds yeniden kullanılarak
üstel geri çekilmeyle en fazla üç kez yeniden denenir; kimlik doğrulama ve şema hataları çalışmayı
tüketmek yerine ilk denemede hata verir.

Az önce oluşturulan bir tablo, akış uç noktası tarafından henüz görünür değildir ve birkaç saniye
boyunca 404 yanıtı verir. Bu 404 yeniden denenir, ancak **yalnızca bu çalıştırma tabloyu oluşturduysa** —
gerçekten eksik olan bir tablo hızlıca başarısız olur. Yakın zamanda silinen bir tablonun aynı ad altında
yeniden oluşturulmasının BigQuery'nin akış eklemelerini birkaç dakika boyunca reddetmesine neden
olduğunu unutmayın; bu, silip yeniden oluşturma işleminin bir özelliğidir. Bu nedenle bir tabloyu
silip yeniden eklemek yerine yeni bir tablo adı tercih edin.

**Kısmi bir hata, boş olmayan bir `insertErrors[]` ile HTTP 200 olarak gelir.** Bu, hata olarak ele
alınır ve hata fırlatılır; BigQuery'nin kabul etmediği satırların ötesinde imlecin ilerlemesini
durduran davranış budur; `tests/unit/log-export-bigquery.test.ts` bu davranışı sabitler.

Aktarım düz REST kullanır — kendinden imzalı bir RS256 assertion, `https://oauth2.googleapis.com/token`
adresinde bir erişim belirteciyle değiştirilir, ardından satırlar `tabledata.insertAll` adresine
gönderilir. Herhangi bir Google SDK'sı dahil edilmez. Erişim belirteçleri işlem içinde (hizmet hesabı,
kapsam) başına önbelleğe alınır.

Oluşturulan tablo, Logs sekmesindeki her alan için bir sütunun yanı sıra `exported_at` içerir ve çağrı
günlüklerinin gerçekte nasıl sorgulandığına göre düzenlenir:

- **`timestamp` üzerinde gün bölümlendirmesi**, böylece tarihle sınırlandırılmış bir sorgu yalnızca
  ilgili günleri tarar.
- **`api_key_name`, `provider`, `model`, `status` ile kümelenir** (bu sırayla); böylece çağrıyı
  kimin çalıştırdığına, nereye gönderildiğine veya başarısız olup olmadığına göre filtreleme, her
  bölüm içindeki blokları budar. BigQuery en fazla dört kümeleme sütununa izin verir ve sıra
  önemlidir: yalnızca `api_key_name` filtresi budama yapar, yalnızca `status` filtresi yapmaz.
- **`partitionExpirationDays` aracılığıyla isteğe bağlı bölüm saklama** (`0` her şeyi korur);
  tablo oluşturulduğunda uygulanır.

Her iki ayar da oluşturma zamanında uygulanır. Mevcut bir tablo, hâlihazırda sahip olduğu düzeni
korur; bu nedenle bunları kullanmak istiyorsanız hedefi yeni bir tablo kimliğine yönlendirin.

`tests/unit/log-export-bigquery.test.ts`, eşleyicinin ve tablo şemasının uyum içinde kalmasını
doğrular; böylece yeni bir çağrı günlüğü sütunu dışa aktarılırken sessizce yok sayılamaz.

Toplu işlemler **hem** satır sayısına hem de serileştirilmiş baytlara göre bölümlere ayrılır. Yalnızca
satır sayısı, yükler dışa aktarıldığında yeterli değildir: istemler içeren 500 satır onlarca
megabayt olabilir ve insertAll 10 MB üzerindeki bir isteği reddeder. Bölümler, hangisi önce gelirse
500 satırda veya 9 MB'da kapanır.

---

## 5. OTLP/HTTP izleri hedefi

Yapılandırma `type: "otlp-http"` kullanır. Bu, kalıcı çağrı günlüklerinin planlanmış,
imleç destekli dışa aktarımıdır; `open-sse/services/routing/otel.ts` içindeki en iyi çabayı
esas alan canlı yönlendirme olayı havuzu değildir. Bu hedef, havuzun ortam değişkenlerini,
zamanlayıcılarını veya arabelleklerini okumaz ya da değiştirmez. Her ikisinin de
etkinleştirilmesi, birbirinden bağımsız iki tür span üretebilir; bu çağrı günlüğü span'lerini
ayırt etmek için `omniroute.log-export` enstrümantasyon kapsamını kullanın.

| Key                      | Default / purpose                                                                            |
| ------------------------ | -------------------------------------------------------------------------------------------- |
| `endpoint`               | Zorunlu tam HTTP(S) izleri URL'si; `/v1/traces` son eki eklenmez                             |
| `headers`                | İsteğe bağlı `Name: value` satırları veya dize değerlerinden oluşan JSON nesnesi; şifrelenir |
| `requestHeaderAllowlist` | Boş (devre dışı); span öznitelikleri olarak yakalanacak istemci üst bilgi adları/ön ekleri   |
| `serviceName`            | `omniroute`; kaynak `service.name`                                                           |
| `langfuseMapping`        | `false`; Langfuse oluşturma/oturum/kullanıcı özniteliklerini ekler                           |
| `identity`               | `pseudonymous`, `keyName` veya `none`                                                        |
| `paths`                  | `/v1/chat/completions`, `/v1/responses`, `/v1/messages`                                      |
| `timeoutMs`              | HTTP denemesi başına `30000`                                                                 |
| `environment`            | Ayarlanmadı; isteğe bağlı `langfuse.environment`                                             |

Genel pano bu alanları işler. `paths`, bir API dizisini veya yeni satırlarla/virgüllerle
ayrılmış tam yollar içeren bir metin alanını kabul eder. Embedding, yeniden sıralama ve
diğer yollar açıkça izin verilmedikçe atlanır. Atlanan satırlar yine de imleci ilerletir;
mevcut çalıştırıcının `exported`/`exportedTotal` sayaçları kabul edilen span'ler yerine,
filtrelenen satırlar da dâhil olmak üzere işlenen kaynak satırlarını sayar. Filtreleme,
IPC/imleç sözleşmesi değiştirilmeden alt işlemde yapılır.

URL doğrulaması, `src/shared/network/outboundUrlGuard.ts` içindeki veritabanı gerektirmeyen
`parseAndValidateNonMetadataUrl` yardımcı işlevini kullanır: `block-metadata` ilkesi.
Bu ilke, özel URL'lere izin verilmesi dışında webhook doğrulayıcıyla aynı koşulsuz
meta veri/protokol/gömülü kimlik bilgisi denetimlerine sahiptir; ancak genel bir özellik
bayrağı geçersiz kılması olmadan localhost/LAN hedeflerine kasıtlı olarak izin verir.
Bu sayede özel HTTP uç noktaları da dâhil olmak üzere kendi barındırdığınız Langfuse,
Phoenix, Tempo ve Collector uç noktalarını kullanabilirsiniz. Bulut meta verisi ana
makineleri her zaman engellenir. Yönlendirmeler takip edilmez; dolayısıyla bir collector,
kimlik bilgilerini farklı bir ana makineye yönlendiremez. Mevcut sözlüksel URL korumasında
olduğu gibi bu mekanizma DNS çözümlemesini sabitlemez; yalnızca operatör tarafından
denetlenen ana makineleri yapılandırın. Uç nokta güvenilir bir ağda değilse HTTPS'yi
tercih edin.

### Payload ve teslimat

OTLP/HTTP JSON (`ExportTraceServiceRequest`, `Content-Type: application/json`), izin verilen
her satır için tam istek yoluyla adlandırılmış bir CLIENT span taşır. Yol adlandırması,
span adında model veya kimlik verilerini barındırmadan Chat Completions, Responses ve
Messages'ı birbirinden ayırır. Kaynak öznitelikleri `service.name` ile paketin
`service.version` değerini içerir.

Normal sohbet denemesi günlüğü (`open-sse/handlers/chatCore/attemptLogging.ts`), tamamlanma
anında `duration = Date.now() - startTime` yazar ve zaman damgası sağlamaz;
`src/lib/usage/callLogs.ts` içindeki `saveCallLogOperation`, zaman damgasını varsayılan
olarak yazma (tamamlanma) zamanına ayarlar. Bu nedenle dışa aktarma, bitiş değerini satırın
zaman damgası olarak, başlangıç değerini ise bitiş − süre olarak belirler (milisaniye,
ondalık nanosaniyeye dönüştürülür). Çağıran tarafından sağlanan geçmiş zaman damgaları da
bitiş zamanı olarak korunur; satır başlatma/tamamlanma ayrımı yoktur. Null süre sıfıra
dönüştürülür. Geçersiz/eksik zaman damgaları, belirlenimci olmayan span'ler oluşturmak
yerine toplu işlemin başarısız olmasına neden olur. `ttftMs` null olabilir ve
`omniroute.ttft_ms` alanına eşlenir.

Öznitelikler `gen_ai.operation.name="chat"`, sağlayıcı, istenen/yanıt modelini,
girdi/çıktı belirteçlerini, isteğe bağlı önbellek okuma/önbellek oluşturma/akıl yürütme
belirteçlerini, HTTP durumunu, combo'yu, önbellek kaynağını, oturum etiketini ve
korelasyon kimliğini içerir. Tamsayı OTLP değerleri ve zaman damgaları ondalık dizelerdir;
dizeler, boole değerleri ve kesirli sayılar kendi yerel OTLP değer varyantlarını kullanır.
Hata span'leri ERROR durumuna ve temizlenmiş bir durum iletisine sahiptir. Kanonik kayıtta
yukarı akış ana makine URL'si bulunmadığından, `server.address` model sunucusunu yanlış
biçimde collector olarak tanımlamaması için atlanır. Maliyet dışa aktarılmaz.

Yalnızca `includeBodies=true` içeriği yükler. `langfuseMapping=false` durumunda,
`gen_ai.input.messages` / `gen_ai.output.messages`, yeniden şekillendirilmiş bir
semconv mesaj dizisi yerine OmniRoute tarafından depolandığı hâliyle temizlenmiş
istek/yanıt gövdesi JSON'unu taşır (ayrıştırılabiliyorsa kanonikleştirilir).
Kırpılmış/JSON olmayan gövdeler ham metin olarak kalır. `langfuseMapping=true` durumunda
gövdeler yalnızca `langfuse.observation.input` / `langfuse.observation.output` olarak
yayımlanır; her gövdenin bir kez gönderilmesi için `gen_ai.*.messages` öznitelikleri
atlanır. Her iki kip de mevcut yükleme yolundan `maxBodyBytes` değerini devralır;
`omniroute.bodies_truncated=true` kırpılmayı belirtir.
Bu hedef tarafından ek işlem hattı anlık görüntüleri veya temizlenmemiş artifact okumaları
eklenmez; isteğe bağlı istek üst bilgisi yakalama, aşağıda açıklanan mevcut yüklenmiş
istemci anlık görüntüsünü kullanır. Gövdeleri dışa aktarırken saatlik birikmiş iş yükü
oluşturmak yerine `OMNIROUTE_LOG_EXPORT_CRON="*/5 * * * *"` gibi dakika düzeyinde bir
sıklık kullanın.

### İsteğe bağlı istemci istek üst bilgileri

Üst bilgi yakalama **varsayılan olarak kapalıdır**. Hedef yapılandırmasında
`requestHeaderAllowlist` ayarını yapın ve **İstemleri ve yanıtları dışa aktar**
seçeneğini etkinleştirin (hedef üzerinde `includeBodies: true`).
İzin listesi, bir API dizisini veya yeni satırlarla/virgüllerle ayrılmış adlar içeren
bir metin alanını kabul eder:

```json
{
  "requestHeaderAllowlist": ["User-Agent", "X-Project", "X-OmniRoute-Meta-*"]
}
```

Adlar, tek bir sonlandırıcı `*` boş olmayan bir header-name önekini seçmediği sürece
büyük/küçük harfe duyarsız ve tam olarak eşleşir. Tek başına `*`, gömülü joker karakterler
ve geçersiz HTTP header adları reddedilir. En fazla 64 seçici bulunabilir ve her birinin
adı/önek uzunluğu en fazla 256 ASCII bayt olabilir. Bu ayar, exporter'ın collector'a
kimlik doğrulaması yapmasını sağlayan `headers` ayarından ayrıdır.

Capture yalnızca kaydedilmiş ayrıntılı pipeline'ın `clientRawRequest` (veya eski
`clientRequest`) alanından doldurulan `pipeline_client_request` değerini okur. Provider
request header'larına hiçbir zaman geri dönmez. İstek kaydedilirken ayrıntılı pipeline
günlüğünün etkinleştirilmiş olması gerekir. `includeBodies` devre dışıysa veya client-snapshot
JSON'ı eksik, bozuk ya da kesilmişse hiçbir header özniteliği gönderilmez. `maxBodyBytes`
değerini artırmak, export zamanı snapshot'ın kesilmesini önleyebilir; ancak hiç kaydedilmemiş
ayrıntıyı geri getiremez. 1 MiB'den büyük veya 256'dan fazla header girdisi içeren snapshot
yok sayılır. Mevcut prompt/response export'u, header capture ile birlikte etkin kalır;
allowlist yalnızca header'lara yönelik bir hydration modu sağlamaz.

Seçilen değerler, tek bir string olsalar bile OTLP string dizileri olarak
`http.request.header.<full lowercase header name>` özniteliklerine dönüştürülür. Örneğin,
`X-OmniRoute-Meta-Team: example-team`, `http.request.header.x-omniroute-meta-team`
özniteliğine şu değerle dönüşür:
`{"arrayValue":{"values":[{"stringValue":"example-team"}]}}`.
Tam önek korunur: bunlar sıradan header'lardır; business-field ayrıştırması veya
`omniroute.metadata.*` / Langfuse metadata dönüşümü yapılmaz. `langfuseMapping`, header
anlamını değiştirmez. Seçilen tek değerli bir `User-Agent`, standart scalar
`user_agent.original` değerini de ayarlar. Tek bir değerin içindeki virgüller ayrıştırılmaz.
Büyük/küçük harf farklılıkları, kaydedilmiş giriş sırasına göre birleştirilir; geçersiz
herhangi bir varyant, söz konusu header'ın tamamının atlanmasına neden olur. Öznitelikler,
küçük harfli ada göre sıralanır.

Authorization, Proxy-Authorization, Cookie, Set-Cookie, API-key header'ları, auth/token/secret/password/credential
işaretleyicilerini içeren adlar ve dahili gateway kimlik bilgileri, seçilmiş veya depolamada
kısmen maskelenmiş olsalar bile her zaman dışlanır. Bilinen kimlik bilgisi kalıpları, paylaşılan
credential detector'ı yeniden kullanır; redaction işaretleri güvenli değerler olarak
dışa aktarılmaz. Yalnızca string'ler ve boş olmayan string dizileri kabul edilir; sayılar
ve nesneler dönüştürülmez. Geçersiz adlar, prototype anahtarları, yatay sekme dışındaki
kontrol karakterleri ve hatalı Unicode, batch'in başarısız olmasına veya içeriklerinin
hatalarda yansıtılmasına neden olmadan yok sayılır.

Her span en fazla 32 header, header başına 16 değer, değer başına 4096 UTF-8 baytı ve
yakalanan header adları ile değerleri genelinde toplam 16384 UTF-8 baytı yakalar. Boyutu
aşan/geçersiz header'lar kesilmeden, bütün olarak atlanır. Seçim, operatörün gizlilik
kararıdır: güvenli görünen adlar yine de kişisel veri içerebilir ve bu sınırlar/detector'lar
genel amaçlı bir PII temizleyicisi değildir.

### Teslimat sınırları

İstekler, envelope dahil olmak üzere 500 span ve 4 MiB UTF-8 JSON ile sınırlandırılır.
İzin verilen her span, bir cursor batch'inin ilk isteğinden önce boyut açısından kontrol
edilir. Sınırı aşan tek bir span, batch'in hiçbir kısmını göndermeden başarısız olur ve
`maxBodyBytes` değerinin düşürülmesi yönünde rehberlik sağlar; sessizce atılmaz. Preflight
yalnızca kayıt referanslarını ve bayt sayılarını tutar; her geçici span/JSON'ı siler.
Span'lar, batch'in ikinci bir serileştirilmiş kopyası bellekte tutulmadan, sınırlandırılmış
parçalar için yeniden oluşturulur. HTTP 408/429/5xx, ağ hataları ve zaman aşımı durumlarında
en fazla üç deneme yapılır ve 250/500 ms üstel geri çekilme uygulanır. `Retry-After`
saniyeleri veya HTTP tarihleri, gecikmeyi 5 saniyeye kadar uzatabilir. Diğer durumlar
hemen başarısız olur. OTLP 2xx kısmi reddi de kayıp bir span'ı onaylamak yerine hata
oluşturur; boş veya geçerli JSON onayları kabul edilir ve response-read sınırı 64 KiB'dir.

Hatalar yalnızca exporter'a ait gerçekleri içerir: HTTP durumu, yeniden deneme sınıfı,
deneme sayısı ve gönderilen span sayıları ya da sabit acknowledgement/network failure
ifadeleri. Collector response body'leri, partial-success sayıları ve response header'ları
hatalara, günlük kayıtlarına veya dashboard'a hiçbir zaman kopyalanmaz. Başarısız veya
kısmen kabul edilmiş bir batch onaylanmaz: destination bu durumla birlikte Failing
durumunu gösterir, cursor son onaylanan batch'te kalır ve sonraki çalıştırma aynı satırları
yeniden gönderir. Kalıcı durumlar, collector veya yapılandırma düzeltilene kadar başarısız
olmaya devam eder. Response ayrıntıları için collector'ın kendi günlüklerini kullanın.
Call-log hata özetleri kendi ayrı redaction işlemlerini korur.
`prepare()` hiçbir şey provision etmez; Test tam olarak `{"resourceSpans":[]}` gönderir ve
call-log span'ları yazmadan HTTP durumunu bildirir.

Trace id'leri ve span id'leri, `"omniroute.trace\\0" + callLogId` ve
`"omniroute.span\\0" + callLogId` üzerinde SHA-256 uygulanarak elde edilen ilk 32/16
hex basamağıdır. Yeniden gönderimler aynı id'leri taşır. Bu, deduplication garantisi
değildir: Langfuse v4 ingestion dahil bazı backend'ler aynı id'ye sahip span'ları
tekilleştirmez. Bir crash veya kısmi chunk hatası, en fazla onaylanmamış tek bir cursor
batch'ini yeniden gönderebilir; yalnızca son HTTP chunk'ı değil, söz konusu batch'in
tamamı yinelenebilir. Cursor batch boyutunu bu ödünleşimi göz önünde bulundurarak seçin.

### Langfuse örneği

Self-hosted bir Langfuse instance'ı için şu alanları yapılandırın:

```json
{
  "endpoint": "https://langfuse.example.com/api/public/otel/v1/traces",
  "headers": "Authorization: Basic <base64-of-public-key:secret-key>",
  "serviceName": "omniroute",
  "langfuseMapping": true,
  "identity": "pseudonymous",
  "environment": "production"
}
```

Authorization değerini yerel olarak, gerçek `public-key:secret-key` string'inin Base64
karşılığı şeklinde oluşturun (örneğin `Buffer.from(publicKey + ":" + secretKey).toString("base64")`
ile). Gerçek kimlik bilgilerini günlük kayıtlarına, ekran görüntülerine veya issue'lara
yapıştırmayın. Mapping otomatik olarak `x-langfuse-ingestion-version: 4` ayarlar;
Authorization yine `headers` içinde sağlanır. Hem header'lar hem de oluşturulan identity
salt, mevcut şifrelenmiş secret-field mekanizmasını ve API placeholder'larını kullanır;
`STORAGE_ENCRYPTION_KEY` gereklidir.

Eşleme; oluşturma türünü/modelini, JSON kullanım ayrıntılarını (girdi/çıktı/toplam ve kullanılabilir
önbellek anahtarları), JSON girdi/çıktı anlık görüntülerini, ERROR/DEFAULT düzeyini,
temizlenmiş durum mesajını, izleme adını, oturum kimliğini, isteğe bağlı ortamı ve
sağlayıcı, istenen model, yol, kombinasyon, önbellek kaynağı ve durum için filtrelenebilir
`langfuse.observation.metadata.<key>` alanını ekler. `langfuse.observation.completion_start_time`,
başlangıç zamanında ISO 8601 biçimindedir ve yalnızca TTFT biliniyorsa ve süre içinde kalıyorsa
TTFT eklenir. Maliyet öznitelikleri gönderilmez.

Kimlik modları `langfuse.user.id` için geçerlidir:

- `pseudonymous` (varsayılan): API anahtarının dahili kimliğinin, hedef başına rastgele oluşturulan 32 baytlık bir salt ile HMAC-SHA256 değeridir. Salt, oluşturma sırasında mevcut değilse oluşturulur, `identitySalt` olarak şifrelenir, hiçbir zaman döndürülmez ve düzenlemeler sırasında korunur. Ham anahtar kimlikleri hiçbir zaman span özniteliklerine eklenmez. Bir hedefin salt değerinin yeniden oluşturulması/değiştirilmesi kimlikleri değiştirir.
- `keyName`: yapılandırılmış API anahtarı adı; bu, operatör etiketini kasıtlı olarak görünür hâle getirir.
- `none`: kullanıcı kimliği yoktur. Mevcut olduğunda oturum etiketleri yine dışa aktarılır; bu modlar rastgele istem içeriğini veya operatör tarafından sağlanan oturum/korelasyon etiketlerini anonimleştirmez.

### Geri doldurma olmadan başlatma

Yalnızca oluşturma sırasında **Geçerli konumdan başlat (mevcut günlükleri atla)** seçeneğini etkinleştirin veya oluşturma API yükünün en üst düzeyinde
`startFromCurrentPosition: true` değerini iletin. Bu işlem, geçiş olmadan mevcut imleç yardımcılarını kullanarak
`cursor_row_id` değerini saklanan çağrı günlüğü satır kimliğinin geçerli maksimum değerine başlatır. Varsayılan değer false'tur (imleç 0 ve saklanan geçmişin geri doldurulması).
Bu, güncelleme zamanında imleç sıfırlama ayarı değildir.

Paylaşılan `ttftMs` eklemesi ayrıca BigQuery eşleyicisine ve yeni tablo şemasına null değer alabilen bir `ttft_ms` sütunu ekler:
şema testi, her kanonik kayıt alanı için bir sütun bulunmasını gerektirir. Mevcut tablolar değişmeden dışa aktarılmaya devam eder:
`prepare()`, tablo şemasını okur ve yalnızca bu sütun mevcut olmadığında `ttft_ms` alanını çıkarır. TTFT'yi
bir sonraki çalıştırmada almak için null değer alabilen INT64 sütununu ekleyin veya yeni bir tablo kullanın.
İsteğe bağlı TTFT sütunu bir şema güncellemesini tetiklemez. Kullanım kanıtı sütunları aşağıdaki koşullu,
isteğe bağlı uyumluluk akışını izler; diğer satır alanları katı şema denetimini korur.

---

## 6. Hedef ekleme

1. Bir `LogExportDestinationType` dışa aktaran `src/lib/logExport/destinations/<name>.ts` dosyası oluşturun:
   bir Zod `configSchema`, kullanıcı arayüzü için bir `fields` tanımlayıcı dizisi, `secretFields` ve
   `test()` / `prepare()` / `send(records)` döndüren bir `createClient(config)`.
2. Bunu `src/lib/logExport/registry.ts` içindeki `DESTINATIONS` dizisine ekleyin.
3. `tests/unit/` altında testler yazın.

Değişikliğin tamamı bu kadar: kalıcı depolama, cron işi, REST katmanı, gizli bilgilerin şifrelenmesi ve
kontrol paneli formunun tümü kayıt defterini okur.

Yeni bir hedef için iki kural:

- `send()`, kısmi bir başarısızlık durumunda **hata fırlatmalıdır**. Başarıyla tamamlanması, "bu satırlar hedefte mevcut"
  anlamına gelir ve imleç bu satırları kalıcı olarak geride bırakır.
- Kullanıcının sağladığı bir URL'yi kabul eden hedef, istek göndermeden önce bu URL'yi
  webhook'larla aynı şekilde `parseAndValidateWebhookUrl` (`src/shared/network/outboundUrlGuardPolicy.ts`) aracılığıyla
  doğrulamalıdır. BigQuery'nin buna ihtiyacı yoktur: kullandığı ana makineler sabittir.

---

## 7. Kullanımı

- **Kontrol paneli**: Entegrasyonlar → Günlük dışa aktarma. Bir hedef ekleyin, kimlik bilgilerini
  yazmadan kontrol etmek için **Test** çalıştırın, ardından etkinleştirin.
- **Birikmiş işler**: Her hedef kartı bekleyen satırları ve imleci gösterir; `GET
/api/log-export/status`, son 20 iş çalıştırmasının yanı sıra aynı değerleri döndürür.
- **Başarısız olan bir hedef diğerlerinin başarısız olmasına neden olmaz** — çalıştırma özeti,
  hedef başına durumu `last_status` / `last_error` alanlarında kaydeder ve iş çalıştırma geçmişi
  toplu durumu saklar.
- **Bir hedefi silmek, imlecini de siler.** Hedef yeniden eklendiğinde, en eski saklanan çağrı
  günlüğünden başlar ve hedefin zaten sahip olabileceği satırları yeniden gönderir. BigQuery'de
  satır başına `insertId` bunu yalnızca BigQuery'nin kendi yinelenen kayıtları kaldırma penceresi
  içinde önler; bu nedenle bir hedefi silmek yerine devre dışı bırakmayı tercih edin.

### Kullanım kanıtı şeması uyumluluğu

Yeni BigQuery tabloları, null değer alabilen `usage_evidence` (JSON içeren STRING) ve
`usage_estimated` (BOOL) alanlarını içerir. `autoCreate` etkinleştirildiğinde, mevcut bir tablo
yalnızca eksik olan bu null değer alabilen sütunları alabilir. Dışa aktarıcı, alan meta verileri
dâhil mevcut şemanın tamamını korur ve döndürülen etag'i kullanarak koşullu bir PATCH gönderir.
Eşzamanlı bir şema değişikliği, şemanın üzerine yazılması yerine dışa aktarmanın başarısız
olmasına neden olur; sonraki çalıştırmada tablo yeniden okunur.

`autoCreate` devre dışı bırakıldığında, kullanım kanıtı içeren kayıtları dışa aktarmadan önce bu
sütunları kendiniz ekleyin. Eksik şema/etag meta verileri veya başarısız bir güncelleme de kanıt
içeren eklemeleri engeller. Dışa aktarma imleci bu hata durumunda ilerlemez ve kanıt hiçbir zaman
sessizce atılmaz. Dışa aktarma engellenmiş durumdayken yerel günlük saklama kuralları yine
geçerlidir; bu nedenle saklanan kaynak satırlarının süresi dolmadan hatayı çözün.
