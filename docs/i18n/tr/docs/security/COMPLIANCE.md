# Compliance & Audit (Türkçe)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Gerçeğin kaynağı:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute idari eylemleri, kimlik doğrulama olaylarını, sağlayıcı kimlik bilgileri yaşam döngüsü değişikliklerini ve MCP aracı çağrılarını SQLite destekli denetim tablolarına kaydeder. Bu sayfa, nelerin günlüğe kaydedildiğini, nerede yaşadığını, ne kadar süre saklandığını, API anahtarlarının nasıl devre dışı bırakılabileceğini ve verilerin nasıl sorgulanacağını kapsar.

Uygulama `src/lib/compliance/index.ts` (T-43 — "Uyumluluk Kontrolleri") ve `src/lib/compliance/providerAudit.ts` bulunmaktadır. Denetim yazmaları hiçbir zaman atılmaz: herhangi bir hata durumunda çağrı sessizce yutulur, böylece denetim günlüğü ana istek akışını kesemez.

## Neler Günlüğe Kaydedilir?

### İdari denetim etkinlikleri (`audit_log`)

`logAuditEvent({ action, actor, target, details, ... })` yapılan her çağrı bir satır üretir. Eylem dizeleri bir `domain.verb` (veya `domain.verb.outcome`) modelini takip eder. Onaylanmış ağaç içi eylem türleri şunları içerir:

| Aksiyon                              | Kaynak                                                              |
| ------------------------------------ | ------------------------------------------------------------------- |
| `auth.login.success`                 | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.failed`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.locked`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.error`                   | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.misconfigured`           | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.setup_required`          | `src/app/api/auth/login/route.ts`                                   |
| `auth.logout.success`                | `src/app/api/auth/logout/route.ts`                                  |
| `auth.oidc.session_ended`            | `src/lib/auth/oidcSessionRevalidation.ts`, `src/lib/db/settings.ts` |
| `provider.credentials.created`       | `src/app/api/providers/route.ts`                                    |
| `provider.credentials.updated`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.revoked`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.batch_revoked` | `src/app/api/providers/route.ts`                                    |
| `sync.token.created`                 | `src/app/api/sync/tokens/route.ts`                                  |
| `sync.token.revoked`                 | `src/app/api/sync/tokens/[id]/route.ts`                             |
| `compliance.cleanup`                 | `src/lib/compliance/index.ts`                                       |
| `api_key.auth.touch`                 | `src/server/authz/policies/clientApi.ts`                            |

Her giriş `action`, `actor` (varsayılan olarak `"system"` şeklindedir), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` ve `timestamp` yakalar. Hassas anahtarlar (`apiKey`, `accessToken`, `refreshToken`, `password`, `*token`/`*secret`/`*apikey` ile eşleşen herhangi bir şey, vb.), satır yazılmadan önce yinelemeli olarak `"[redacted]"` dönüştürülür.

`api_key.auth.touch` satırları, istek günlüğüne hiçbir zaman ulaşmayan başarılı API anahtarı meta verilerini ve keşif okumalarını (GET/HEAD) kaydeder: hangi anahtar, ne zaman ve normalleştirilmiş yol birleştirilir ve 1.000 satırla sınırlanır. `noLog` ve ortam anahtarı içeren anahtarlar atlanır. Arayanın IP adresi ve kullanıcı aracısı yalnızca `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` özellik bayrağı açıkken (varsayılan olarak kapalı) eklenir.

### MCP aracı çağrıları (`mcp_tool_audit`)

Her MCP aracı çağrısı, `open-sse/mcp-server/audit.ts` aracılığıyla bir satır yazar. Şema ( `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Kolon            | Notlar                             |
| ---------------- | ---------------------------------- |
| `id`             | otomatik artış                     |
| `tool_name`      | MCP araç tanımlayıcısı             |
| `input_hash`     | girişin sha256'sı (yük saklanmadı) |
| `output_summary` | kısa, kısaltılmış özet             |
| `duration_ms`    | duvar zamanı                       |
| `api_key_id`     | arayan (null yapılabilir)          |
| `success`        | `1` / `0`                          |
| `error_code`     | arıza durumunda terminal hata kodu |
| `created_at`     | ISO zaman damgası                  |

### İstek/kullanım günlükleri

Bunlar operasyonel telemetridir (kesinlikle yönetici denetimi değildir) ancak aynı saklama hattını paylaşırlar:

- `usage_history` — istek başına kullanım özeti
- `call_logs` — istek başına tam günlük (satır sınırına tabidir, aşağıya bakın)
- `proxy_logs` — proxy trafik günlüğü (satır sınırına tabi)
- `request_detail_logs` — eski ayrıntılı istek günlüğü (varsa hâlâ budanmıştır)

## Depolama Şeması

`audit_log`, ilk kullanımda `ensureAuditLogSchema()` tarafından gerektiğinde oluşturulur:

```sql
CREATE TABLE IF NOT EXISTS audit_log (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  timestamp     TEXT NOT NULL DEFAULT (datetime('now')),
  action        TEXT NOT NULL,
  actor         TEXT NOT NULL DEFAULT 'system',
  target        TEXT,
  details       TEXT,
  ip_address    TEXT,
  resource_type TEXT,
  status        TEXT,
  request_id    TEXT,
  metadata      TEXT
);
```

`timestamp`, `action`, `actor`, `resource_type`, `status` ve `request_id` üzerinde indeksler oluşturulur. Eski veritabanlarında eksik olan sütunlar, gerektiğinde `ALTER TABLE` aracılığıyla eklenir.

## Saklama ve Temizleme

Günlük saklama ve satır sınırlarına ilişkin ortam kontrolleri şunlardır:

| Ortam değişkeni             | Varsayılan | Şunlar için geçerlidir:                          |
| --------------------------- | ---------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`        | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`        | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`   | `call_logs` için sıra kapağı trimi               |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`   | `proxy_logs` için sıra kapağı trimi              |

Başlangıç ve zamanlanmış kullanım geçmişi temizleme işlemlerinin her ikisi de, etkin kullanım sınırı pencerelerini kapsayacak şekilde genişletilen `retention.usageHistory` kullanır. Başlangıç geçişi bu politikayı okuyamazsa kullanım geçmişinin silinmesini atlar.

`cleanupExpiredLogs()` saklama geçişini çalıştırır. `src/instrumentation-node.ts` sunucunun başlatılmasından sonra beklenmeden planlanır, bu nedenle başlangıç, süresi dolmuş büyük bir `usage_history` biriktirme günlüğünün toplanıp silinmesini beklemez. Geçiş, ifade başına bir UTC günü arka planda çalışır ve günler arasında sonuç verir (her günün toplama ve silme işlemleri hala SQLite üzerinde eşzamanlı olarak yürütülür) ve zamanlanmış saklama geçişi, çakışmak yerine arkasında serileştirilir. Her çalıştırma, tablo başına silme sayımlarıyla birlikte bir `compliance.cleanup` denetim olayını günlüğe kaydeder ve kullanım geçmişi geçişi, silinen gün başına bir ilerleme satırını günlüğe kaydeder. Uzun yazma kilitlerini önlemek için proxy günlüğü kırpma işlemi toplu olarak yapılır (`BATCH_SIZE = 5000`). Süresi dolmuş `call_logs` satırları ve `call_logs` sınırının üzerindeki satırlar bir seferde 500 adet silinir. Geçiş, bu grupların her birinden sonra olay döngüsüne geçer, böylece istekler arada sunulur.

Manuel istek geçmişi temizleme, saklamadan farklıdır. İstek Günlükleri sayfası `call_logs`, eski `request_detail_logs` ve `${DATA_DIR}/call_logs/` altındaki yerel istek yapıtlarını silen `POST /api/settings/purge-request-history` çağırır.

Varsayılanlar `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`) cinsinden tanımlanır.

## `noLog` Devre Dışı Kalma ( API anahtarı başına)

API anahtarları, aşağı yöndeki çağrı trafiğinin günlüğe kaydedilmemesi için işaretlenebilir. Bayrak, `api_keys` tablosunda (`no_log INTEGER DEFAULT 0`) bulunur ve hızlı yol aramaları için bir bellek içi kümeye yansıtılır.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Yardımcılar (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — bellek içi girişi değiştirir
- istek yolunda `isNoLog(apiKeyId)` — kontrol edildi; `api_keys.no_log` 30 saniyelik önbelleğe alınmış okumaya geri döner
- `NO_LOG_API_KEY_IDS` (env, virgülle ayrılmış) — önyükleme sırasında bellek içi sete önceden yüklenmiştir; sütunu doğrudan değiştiremediğinizde kullanışlıdır

İdari denetim etkinlikleri (oturum açma, sağlayıcı değişiklikleri, MCP aracı çağrıları vb.)** Olumsuz** `noLog` etkilenir — yalnızca istek başına trafik kaydı devre dışı bırakılır.

### İstek başına devre dışı bırakma (`x-omniroute-no-log`)

Bir müşteri, özel bir anahtar oluşturmadan tek bir çıkarım isteğini yük kalıcılığının dışında bırakabilir. İstek üzerine `x-omniroute-no-log: true` gönderin (`1` ve `yes` de kabul edilir, büyük/küçük harfe duyarlı değildir). Bu, sohbet işleyicisinden geçen tüm sohbet ailesi rotaları için geçerlidir: Sohbet Tamamlamaları, Yanıtlar, Mesajlar, Tamamlamalar ve Gemini uyumlu yol. Çağrı günlüğü satırı hala zaman damgası, modeli, sağlayıcısı, durumu, süresi ve belirteç sayılarıyla birlikte yazılıyor ancak `request_body`, `response_body`, istek özetleri ve ardışık düzen yapıları atlanıyor.

Başlık, anahtar işaretiyle birlikte ORed : günlük tutmayan bir anahtar, başlıktan bağımsız olarak günlük tutmaz olarak kalır ve başlık, günlüğe kaydetmeyen bir anahtar için günlüğe kaydetmeyi yeniden etkinleştiremez. İstek yukarı yönde iletilmeden önce başlık çıkarılır.

Bu başlık bunu yapar** Olumsuz** Bellek çıkartmayı veya anlamsal önbelleği devre dışı bırakın. İsteğin bu alt sistemlerdeki içeriği de sürdürmemesi gerektiğinde `x-omniroute-no-memory: true` ve `x-omniroute-no-cache: true` de yanında gönderin.

## REST API

| Uç nokta                    | Yöntem | Tanım                                                   | Yetki      |
| --------------------------- | ------ | ------------------------------------------------------- | ---------- |
| `/api/compliance/audit-log` | `GET`  | Filtrelerle sayfalandırılmış yönetici denetim girişleri | yönetmek   |
| `/api/mcp/audit`            | `GET`  | Sayfalandırılmış MCP aracı denetim girişleri            | (açık-sse) |
| `/api/mcp/audit/stats`      | `GET`  | Toplu MCP denetim istatistikleri                        | (açık-sse) |

Bugün hiçbir CSV dışa aktarma uç noktası gönderilmiyor — dışa aktarımı kontrol panelinden veya doğrudan SQLite veritabanını sorguluyor.

### `/api/compliance/audit-log` sorgulanıyor

Desteklenen sorgu parametreleri (tümü isteğe bağlıdır, tümü metin filtreleri için `LIKE %value%` eşleştirmesini kullanır):

- `action`, `actor`, `target`, `resourceType` (veya `resource_type`), `status`, `requestId` (veya `request_id`)
- `from` / `since`, `to` / `until` — ISO zaman damgaları veya tek başına tarih (`YYYY-MM-DD`). Tek başına bir tarih `from` / `since` cinsinden gece yarısı UTC başlar ve UTC cinsinden `to` / `until` cinsinden tüm günü içerir
- `limit` (varsayılan `50`, min `1`, maksimum `500`)
- `offset` (varsayılan `0`, maksimum `10_000`)

Yanıt bir JSON dizisidir. Sayfalandırma meta verileri başlıklarda döndürülür: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Kontrol Paneli

Kontrol paneli, denetim verilerini **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`) konumunda sunar. Sayfada iki sekme bulunur:

- **Uyumluluk** (`ComplianceTab.tsx`) — `/api/compliance/audit-log` kaynağından gelen yönetici denetim olayları. Olay türüne, önem derecesine (bilgi / uyarı / kritik; eylem + durumdan türetilir) ve tarih aralığına göre filtreleme yapar. Önem derecesi, eylem/durum dizelerinden istemci tarafında hesaplanır.
- **MCP** (`McpAuditTab.tsx`) — `/api/mcp/audit` kaynağından gelen MCP aracı denetimi; araç adına ve başarı/başarısızlık durumuna göre filtreleme içerir.

Her iki sekme de sırasıyla `50` (uyumluluk) ve `25` (MCP) sayfa boyutlarıyla sayfalandırılır.

## Sağlayıcı Kimlik Bilgisi Yardımcıları

`src/lib/compliance/providerAudit.ts`, sağlayıcı yönetimi rotalarının kimlik bilgisi olayları oluştururken kullandığı biçimlendirme yardımcılarını sağlar:

- `summarizeProviderConnectionForAudit(connection)` — bağlantı anlık görüntüsü `details` alanına yazılmadan önce `apiKey`, `accessToken`, `refreshToken`, `idToken` ve `providerSpecificData.consoleApiKey` alanlarını kaldırır.
- `getProviderAuditTarget(connection)` — `target` alanı için kararlı bir `"<provider>:<name|id>"` dizesi oluşturur.
- `extractProviderWarnings(...payloads)` — sağlayıcı yanıtlarını politika/güvenlik uyarıları (`[sanitizer]`, `prompt injection detected`, `content has been filtered`, `safety filter`, `policy violation`) için tarar ve her biri 400 karakterle sınırlandırılmış en fazla 5 eşleşmeyi sunar.

## En İyi Uygulamalar

- Kişisel olarak tanımlanabilir bilgileri (hukuki, tıbbi vb.) işleyen API anahtarlarını `noLog: true` ile işaretleyin.
- Saklama politikanızı karşılamak için `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` değerlerini ayarlayın. Varsayılan 7 günlük süreler ihtiyatlıdır.
- Uyumluluk programınızın gerektirdiği sıklıkta denetim tablosunu platform dışına (`sqlite3 dump`) aktarın — yerleşik arşivleme özelliği yoktur.
- Kaba kuvvet saldırılarını tespit etmek için `auth.login.failed` ve `auth.login.locked` sayılarını izleyin.
- Yeni yönetici uç noktaları eklerken kararlı bir `domain.verb.outcome` eylem dizesiyle `logAuditEvent({ ... })` çağrısını yapın ve IP ile `requestId` değerlerinin otomatik olarak yakalanması için istek bağlamını `getAuditRequestContext(request)` aracılığıyla iletin.

## Ayrıca Bakınız

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — PII maskeleme, istem enjeksiyonu
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP araç kataloğu ve kapsamları
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — tam ortam değişkeni referansı
- Kaynak: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
