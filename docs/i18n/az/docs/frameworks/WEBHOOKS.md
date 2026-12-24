# Webhooks (Azərbaycan dili)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Həqiqətin mənbəyi:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute platforma hadisələri üzərində HTTP webhooks işə sala bilər. Slack, PagerDuty, Datadog, daxili xəbərdarlıq xidmətləri və ya hər hansı HTTP qəbuledicisi ilə inteqrasiya etmək üçün onlardan istifadə edin.

Dispetçer hər bir çatdırılmanı HMAC-SHA256 ilə imzalayır, keçici nasazlıqlara yenidən cəhd edir, hər veb-qanda çatdırılma sağlamlığını izləyir və uğursuzluğa davam edən son nöqtələri avtomatik söndürür.

## Dəstəklənən Hadisələr

`WebhookEvent` növü (`src/lib/webhooks/eventDescriptions.ts`) dəstəklənən hadisələri müəyyən edir:

| Hadisə                    | Nə vaxt yanır                                                                                                     |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Proksiləşdirilmiş sorğu uğurla tamamlanır                                                                         |
| `request.failed`          | Proksiləşdirilmiş sorğu bütün retries/fallback sonra uğursuz olur                                                 |
| `quota.exceeded`          | API açarı budget/quota həddini keçir                                                                              |
| `proxy.set_aside`         | Proksi hovuz üzvü təkrar imtinalardan sonra kənara qoyulur (yalnız keçid)                                         |
| `proxy.pool.exhausted`    | Proksi hovuz dairəsinin hər bir üzvü bir kənara qoyulur                                                           |
| `provider.reset_redeemed` | Banklaşdırılmış sıfırlamaları avtomatik tətbiq edin, sıfırlanmış kredit və ya Claude həftəlik sessiya sıfırlaması |
| `provider.exhausted`      | Provayderin hər hesabı soyuyur (hər 10 dəqiqədə bir provayderə ən azı bir dəfə)                                   |
| `connection.auth_failed`  | Bir hesabın autentifikasiyası uğursuz oldu və ya yenidən autentifikasiya tələb olunur (açıq abunə tələb olunur)   |
| `token.refresh_failed`    | Provayder bağlantısı üçün OAuth nişanı yeniləməsi uğursuz oldu (açıq abunə tələb olunur)                          |
| `test.ping`               | Testin son nöqtəsi tərəfindən istifadə edilən sintetik hadisə                                                     |

Abunəliklər standart tədbirlər üçün `"*"` qəbul edir. `"*"` ilə abunə olan zaman da daxil olmaqla, OAuth yeniləmə xəbərdarlıqlarını almaq üçün açıq şəkildə `"token.refresh_failed"` əlavə edin. Yeniləmə siqnalları provayderi, əlaqə ID və sabit `refresh_failed` təsnifatını daşıyır. Etibarnamələr və yuxarı xəta təfərrüatları istisna edilir.

> Qeyd: dispetçer API simlidir, lakin bəzi qeyri-`test.ping` hadisələri üçün istehsal zəng saytları hələ də eniş edir. Hazırda buraxılışınızda dispetçeri hansı yolların işə saldığını görmək üçün `grep dispatchEvent` yoxlayın.

### `connection.auth_failed`

İdentifikasiyası uğursuz olan provayder hovuzunun bir hesabını (bağlantısını) adlandırır, beləliklə, marşrutlaşdırıcı digər hesablardan müştərilərə xidmət göstərməyə davam edərkən operator ləğv edilmiş giriş haqqında öyrənir. İki mənbə onu göndərir:

- `stage: "request"`: canlı sorğu bu hesab üçün 401/403 auth hökmü aldı və marşrutlaşdırıcı hərəkətə keçdi. Hər 10 dəqiqədən bir hesab başına ən çoxu bir dəfə. Tokeni vaxtında yenilənmiş və təkrar cəhdi uğurlu olan sorğu heç nə göndərmir.
- `needsReauth: true`: hesabın statusu `expired` -ə köçürüldü (rədd edilmiş yeniləmə nişanı, çatışmayan yeniləmə nişanı, ləğv edilmiş giriş). Epizod başına bir dəfə göndərilib, heç vaxt silinməyib; `stage` canlı sorğu hesabı park etdikdə `"request"` olur və fon yeniləmələri və sağlamlıq yoxlamaları üçün `"refresh"`. Təqaüdçü provayder barədə məlumat verilmir.

```json
{
  "provider": "codex",
  "connectionId": "conn-a",
  "account": "ali*******@*******com",
  "stage": "refresh",
  "status": null,
  "code": "refresh_token_reused",
  "needsReauth": true
}
```

`account` əlaqənin görünən adı və ya onun maskalanmış e-poçtudur. `code` qısa maşın kodudur (yuxarı xəta kodu və ya OmniRoute-nin xəta sinfi); pulsuz mətn silinir. Faydalı yük heç vaxt tokenləri, yeniləmə əlamətlərini və ya yuxarı axın cavab orqanlarını daşımır.

`token.refresh_failed` kimi, bu hadisə də `*` abunəsi ilə əhatə olunmur: webhook onu yalnız hadisə siyahısı `connection.auth_failed` adlandırdıqda qəbul edir.

## Memarlıq

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

İşçi Node.js serverindən başlayır və yenidən başladıqdan sonra gözlənilən çatdırılmalara davam edir. Hər növbəli çatdırılma bütün cəhdlərdə eyni `X-Webhook-Id` daşıyır. Qəbuledici sorğunu qəbul etdikdən sonra və SQLite qeyd etməzdən əvvəl yenidən başladın nəticə dublikata səbəb ola bilər. Qəbuledicilər təkmilləşdirmək üçün ID dən istifadə edə bilərlər.

## HMAC ilə imzalama

Webhook-un `secret` dəyəri olduqda OmniRoute JSON gövdəsini imzalayır və bunları göndərir:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Başlıq adları `X-Webhook-*` prefiksindən istifadə edir (`X-OmniRoute-*` deyil). İmza
> dəyəri `sha256=<hex>` formatındadır — tam prefiksi yoxlayın.

`createWebhook` secret olmadan çağırılarsa, DB modulu bir secret yaradır
(`whsec_<48 hex>`), buna görə də bütün webhook-lar standart olaraq imzalanır.

### Qəbuledici tərəfdə yoxlama

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Həmişə hər hansı JSON emalından əvvəl **xam** sorğu gövdəsini yoxlayın.

## Yenidən cəhd və uğursuzluq siyasəti

Növbəyə qoyulmuş çatdırılmalar aşağıdakı siyasətdən istifadə edir:

- Hər cəhd üçün 10 saniyə fasilə (`AbortController`).
- HTTP 2xx uğur sayılır.
- HTTP 4xx və bloklanmış istiqamətlər təkrar cəhd etmədən uğursuz olur. İstiqamətləndirmələr hər atlamada gedən URL mühafizəçisi tərəfindən yoxlanılır.
- HTTP 5xx və şəbəkə xətaları eksponensial geriləmə ilə yenidən yoxlanılır: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Dörd cəhddən sonra çatdırılma uğursuz kimi qeyd olunur.
- Hər bir çatdırılma `last_triggered_at`, `last_status` yeniləyir və `failure_count` sıfırlayır və ya artırır.
- `failure_count >= 10` ilə webhook avtomatik olaraq deaktiv edilir.

## Verilənlər bazası

Cədvəl `webhooks` (miqrasiya `011_webhooks.sql`):

| Sütun               | Növ     | Qeydlər                                       |
| ------------------- | ------- | --------------------------------------------- |
| `id`                | TEXT PK | UUID                                          |
| `url`               | TEXT    | Təyinat URL                                   |
| `events`            | TEXT    | JSON massivi; standart `["*"]`                |
| `secret`            | TEXT    | HMAC sirri (verilmədikdə avtomatik yaradılır) |
| `enabled`           | INT     | 0/1; default olaraq 1                         |
| `description`       | TEXT    | İsteğe bağlı insan etiketi                    |
| `created_at`        | TEXT    | `datetime('now')`                             |
| `last_triggered_at` | TEXT    | Hər çatdırılma cəhdində yenilənir             |
| `last_status`       | INT     | son cəhdin HTTP statusu (0 = şəbəkə)          |
| `failure_count`     | INT     | Uğurda 0-a, uğursuzluqda + 1-ə sıfırlanır     |

Çatdırılma tarixçəsi `webhooks` cərgəsindəki ümumi sayğaclara əlavə olaraq, çatdırılma yekun nəticəyə çatdıqda, xüsusi `webhook_deliveries` cədvəlində (miqrasiya `069_webhook_deliveries.sql`) saxlanılır. `webhook_delivery_queue` cədvəli gözlənilən yükləri, cəhdlərin saylarını və tamamlanana qədər təkrar cəhd cədvəllərini saxlayır. Növ metadata (Slack / Discord / Telegram / xüsusi faydalı yük transformatorları) `070_webhooks_kind_metadata.sql` tərəfindən əlavə edildi.

## REST API

Bütün son nöqtələr idarəetmə autentifikasiyası (`requireManagementAuth`) tələb edir.

| Son nöqtə                       | Metod  | Təsvir                                         |
| ------------------------------- | ------ | ---------------------------------------------- |
| `/api/webhooks`                 | GET    | Webhook-ları siyahıya alır (sirlər maskalanır) |
| `/api/webhooks`                 | POST   | Webhook yaradır                                |
| `/api/webhooks/[id]`            | GET    | Webhook təfərrüatları (tam sirr)               |
| `/api/webhooks/[id]`            | PUT    | Sahələri yeniləyir                             |
| `/api/webhooks/[id]`            | DELETE | Silir                                          |
| `/api/webhooks/[id]/test`       | POST   | `test.ping` göndərir (təkrar cəhd yoxdur)      |
| `/api/webhooks/[id]/deliveries` | GET    | Bir webhook üçün son çatdırılma cəhdləri       |
| `/api/webhooks/validate-url`    | POST   | İlkin URL yoxlaması (SSRF qoruması)            |

`GET /api/webhooks` siyahı səhifələrində sızmanın qarşısını almaq üçün sirri
`<first 10 chars>...` şəklində maskalayır. Sirrə həqiqətən ehtiyacınız olduqda
`[id]` GET sorğusundan istifadə edin.

### Webhook yaratmaq

```bash
curl -X POST http://localhost:20128/api/webhooks \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://hooks.slack.com/services/...",
    "secret": "whsec_my_shared_secret",
    "events": ["quota.exceeded", "request.failed"],
    "description": "Slack alerts"
  }'
```

`secret` buraxılarsa, server `whsec_<hex>` sirri yaradır və onu cavabda qaytarır.

### Webhook-u sınaqdan keçirmək

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

`{ delivered, status, error }` qaytarır. Heç bir təkrar cəhd edilmir — qəbuledicinin
faydalı yükü və imzanı qəbul etdiyini sürətlə yoxlamaq üçün faydalıdır.

## İdarəetmə paneli

`/dashboard/webhooks` ünvanındakı idarəetmə paneli səhifəsi (bax:
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) aşağıdakı imkanları təqdim edir:

- Hadisə seçicisi ilə webhook-lar yaratmaq/redaktə etmək
- `enabled`, `failure_count` və `last_status` əsasında status göstəricisi (aktiv / qeyri-aktiv / xətalı)
- Bir kliklə sınaq çatdırılması
- Əl ilə aktivləşdirmə/deaktivləşdirmə keçidi

## Faydalı yük nümunələri

### request.completed

```json
{
  "event": "request.completed",
  "timestamp": "2026-05-13T20:30:00.123Z",
  "data": {
    "trace_id": "...",
    "api_key_id": "...",
    "provider": "openai",
    "model": "gpt-5",
    "status": 200,
    "tokens_in": 142,
    "tokens_out": 350,
    "cost_usd": 0.0042
  }
}
```

### test.ping

```json
{
  "event": "test.ping",
  "timestamp": "2026-05-13T20:32:00.000Z",
  "data": {
    "message": "OmniRoute-dan sınaq webhook çatdırılması",
    "webhookId": "<uuid>"
  }
}
```

`test.ping` olmayan hadisələr üçün sahə strukturları onları göndərən çağırış nöqtələri tərəfindən müəyyən edilir; `data` obyektini gələcək versiyalarla uyğun hesab edin (sahələr əlavə edin, onların olmamasına əsaslanmayın).

## Ən yaxşı təcrübələr

- **Hər çatdırılmada imzanı ilkin gövdə ilə yoxlayın** — bu, webhook URL-nizi təxmin edən hər kəsdən gələn saxta POST sorğularının qarşısını alır.
- **Təxminən 5 saniyə ərzində 2xx cavabı verin** — dispetçer 10 saniyədən sonra vaxt aşımına uğrayır. Yavaş qəbuledicilər təkrar cəhdləri sərf edəcək və `failure_count` dəyərini artıracaq.
- **Emal proqramlarını idempotent edin** — təkrar cəhdlər və ən azı bir dəfə çatdırılma semantikası dublikatların mümkün olması deməkdir.
- **Minimal abunə olun** — yalnız faktiki istifadə etdiyiniz hadisələri sadalayın; `"*"` nəzarət etmədiyiniz qəbuledicilərdə əlavə xərc yaradacaq.
- **`failure_count` dəyərini izləyin** — son nöqtələr ardıcıl 10 uğursuzluqdan sonra avtomatik deaktiv edilir; qəbuledicini düzəltdikdən sonra `enabled: true` ilə `PUT /api/webhooks/[id]` çağıraraq sıfırlayın.
- **Məxfi açarları vaxtaşırı dəyişdirin** — yeni `secret` dəyərini `PUT` ilə göndərin, yeni dəyəri qəbuledicidə yerləşdirin və sınaq son nöqtəsi vasitəsilə təsdiqləyin.

## Həmçinin baxın

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — idarəetmə API-sinin tam imkanları
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — `request.failed` vasitəsilə göstərilən provayder uğursuzluqlarının arxasındakı dövrə kəsicisi / gözləmə müddəti semantikası
- Mənbə: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
