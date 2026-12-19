# Webhooks (Oʻzbekcha)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Haqiqat manbai:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute platforma voqealarida HTTP veb-huklarini yoqishi mumkin. Ulardan Slack, PagerDuty, Datadog, ichki ogohlantirish xizmatlari yoki har qanday HTTP qabul qiluvchisi bilan integratsiya qilish uchun foydalaning.

Dispetcher har bir yetkazib berishni HMAC-SHA256 bilan imzolaydi, vaqtinchalik nosozliklarga qayta urinib ko‘radi, har bir veb-huk uchun yetkazib berish holatini kuzatib boradi va muvaffaqiyatsizlikka uchragan so‘nggi nuqtalarni avtomatik ravishda o‘chiradi.

## Qo'llab-quvvatlanadigan voqealar

`WebhookEvent` turi (`src/lib/webhooks/eventDescriptions.ts`) qo'llab-quvvatlanadigan hodisalarni belgilaydi:

| Tadbir                    | Qachon yonadi                                                                                                            |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `request.completed`       | Proksi-so'rov muvaffaqiyatli yakunlandi                                                                                  |
| `request.failed`          | Proksi-so'rov barcha retries/fallback dan keyin bajarilmaydi                                                             |
| `quota.exceeded`          | API kaliti budget/quota chegarasini kesib o'tadi                                                                         |
| `proxy.set_aside`         | Proksi-pul aʼzosi qayta-qayta rad etilgandan soʻng ajratiladi (faqat oʻtish)                                             |
| `proxy.pool.exhausted`    | Proksi-server doirasining har bir a'zosi ajratilgan                                                                      |
| `provider.reset_redeemed` | Avtomatik qoʻllash orqali bank oʻrnatilgan asl holatini tiklash krediti yoki Claude haftalik sessiyasi asliga qaytarildi |
| `provider.exhausted`      | Provayderning har bir hisobi sovib bormoqda (har bir provayder uchun har 10 daqiqada kamida bir marta)                   |
| `connection.auth_failed`  | Bitta hisob autentifikatsiya qilinmadi yoki qayta autentifikatsiya qilinishi kerak (aniq obuna talab qilinadi)           |
| `token.refresh_failed`    | Provayder ulanishi uchun OAuth tokeni yangilanmadi (aniq obuna talab qilinadi)                                           |
| `test.ping`               | Sinovning oxirgi nuqtasi tomonidan ishlatiladigan sintetik hodisa                                                        |

Obunalar standart tadbirlar uchun `"*"` qabul qiladi. OAuth yangilash ogohlantirishlarini olish uchun, shu jumladan `"*"` bilan obuna bo'lganda, `"token.refresh_failed"` aniq qo'shing. Yangilash ogohlantirishlari provayder, ulanish ID va belgilangan `refresh_failed` tasnifiga ega. Hisob ma'lumotlari va yuqoridagi xato tafsilotlari bundan mustasno.

> Eslatma: dispetcher API simli, lekin `test.ping` bo'lmagan ba'zi hodisalar uchun ishlab chiqarish qo'ng'iroqlari saytlari hali ham qo'nmoqda. Sizning relizingizdagi dispetcherni qaysi yo'llar hozirda chaqirishini ko'rish uchun `grep dispatchEvent` tekshiring.

### `connection.auth_failed`

Autentifikatsiya qilinmagan provayder pulining bitta hisobini (ulanish) nomlaydi, shuning uchun yo'riqnoma boshqa hisoblardagi mijozlarga xizmat ko'rsatishda davom etayotganda operator bekor qilingan login haqida bilib oladi. Ikki manba uni yuboradi:

- `stage: "request"`: jonli so‘rov ushbu hisob uchun 401/403 auth hukmini oldi va router davom etdi. Har 10 daqiqada bir hisob uchun ko'pi bilan bir marta. Tokeni oʻz vaqtida yangilangan va qayta urinishi muvaffaqiyatli boʻlgan soʻrov hech narsa yubormaydi.
- `needsReauth: true`: hisob holati `expired` ga ko‘chirildi (rad etilgan yangilash tokeni, etishmayotgan yangilash tokeni, bekor qilingan login). Har bir epizodda bir marta yuborilgan, hech qachon hisobdan chiqarilmagan; `stage` jonli so'rov hisobni to'xtatganda `"request"` bo'ladi va fonni yangilash va sog'lig'ini tekshirish uchun `"refresh"`. Nafaqaga chiqqan provayder haqida xabar berilmagan.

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

`account` - ulanishning ko'rsatilgan nomi yoki uning niqoblangan elektron pochtasi. `code` - qisqa mashina kodi (yuqoridagi xato kodi yoki OmniRoute ning xato klassi); bepul matn o'chiriladi. Foydali yuk hech qachon tokenlarni, yangilash tokenlarini yoki yuqori oqimdagi javob organlarini olib yurmaydi.

`token.refresh_failed` kabi, bu hodisa `*` obunasi bilan qamrab olinmaydi: veb-huk uni faqat voqealar ro'yxati `connection.auth_failed` deb ataganda qabul qiladi.

## Arxitektura

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Ishchi Node.js serveridan boshlanadi va qayta ishga tushirilgandan so'ng kutilayotgan etkazib berishni davom ettiradi. Navbatdagi har bir yetkazib berish barcha urinishlarda bir xil `X-Webhook-Id` olib boradi. Qabul qiluvchi so'rovni qabul qilgandan so'ng va SQLite qayd etishdan oldin qayta ishga tushirish natija dublikatga olib kelishi mumkin. Qabul qiluvchilar dublikat qilish uchun ID foydalanishlari mumkin.

## HMAC bilan imzolash

Vebhukda `secret` mavjud bo‘lsa, OmniRoute JSON tanasini imzolaydi va quyidagilarni yuboradi:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <hodisa>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, tana)>
```

> Sarlavha nomlari `X-Webhook-*` prefiksidan foydalanadi (`X-OmniRoute-*` emas). Imzo
> qiymati `sha256=<hex>` ko‘rinishida — to‘liq prefiksni tekshiring.

Agar `createWebhook` secretsiz chaqirilsa, DB moduli uni
(`whsec_<48 hex>`) generatsiya qiladi, shuning uchun barcha vebhuklar standart holatda imzolanadi.

### Qabul qiluvchi tomonda tekshirish

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Har doim JSON’ni tahlil qilishdan oldin so‘rovning **xom** tanasiga nisbatan tekshiring.

## Qayta urinish va muvaffaqiyatsizlik siyosati

Navbatdagi yetkazib berishlar quyidagi siyosatdan foydalanadi:

- Har bir urinish uchun 10 soniya taym-out (`AbortController`).
- HTTP 2xx muvaffaqiyat deb hisoblanadi.
- HTTP 4xx va bloklangan manzillar qayta urinmasdan muvaffaqiyatsiz tugadi. Qayta yo'naltirishlar har bir hopda chiquvchi URL qo'riqchisi tomonidan tekshiriladi.
- HTTP 5xx va tarmoq xatoliklari eksponensial orqaga qaytish bilan qayta uriniladi: `2^attempt * 1000 ms` (1s, 2s, 4s).
- To'rt marta urinishdan so'ng, etkazib berish muvaffaqiyatsiz deb hisoblanadi.
- Har bir yetkazib berish `last_triggered_at`, `last_status` yangilaydi va `failure_count` qayta o'rnatadi yoki oshiradi.
- `failure_count >= 10` bilan vebhuk avtomatik ravishda o'chiriladi.

## Ma'lumotlar bazasi

Jadval `webhooks` (migratsiya `011_webhooks.sql`):

| Ustun               | Turi    | Eslatmalar                                                             |
| ------------------- | ------- | ---------------------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                                   |
| `url`               | TEXT    | Manzil URL                                                             |
| `events`            | TEXT    | JSON massivi; standart `["*"]`                                         |
| `secret`            | TEXT    | HMAC siri (agar berilmasa, avtomatik ravishda yaratiladi)              |
| `enabled`           | INT     | 0/1; sukut bo'yicha 1                                                  |
| `description`       | TEXT    | Ixtiyoriy inson yorlig'i                                               |
| `created_at`        | TEXT    | `datetime('now')`                                                      |
| `last_triggered_at` | TEXT    | Har bir yetkazib berish urinishida yangilanadi                         |
| `last_status`       | INT     | oxirgi urinishning HTTP holati (0 = tarmoq)                            |
| `failure_count`     | INT     | Muvaffaqiyatli 0 ga, muvaffaqiyatsizlikka uchraganida + 1 ga tiklanadi |

Yetkazib berish tarixi `webhooks` qatoridagi jami hisoblagichlardan tashqari, yakuniy natijaga erishilganda maxsus `webhook_deliveries` jadvalida (migratsiya `069_webhook_deliveries.sql`) saqlanadi. `webhook_delivery_queue` jadvali kutilayotgan foydali yuklarni, urinishlar sonini va tugallanmaguncha qayta urinish jadvallarini saqlaydi. Kind metadata (Slack / Discord / Telegram / maxsus foydali yuk transformatorlari) `070_webhooks_kind_metadata.sql` tomonidan qo'shildi.

## REST API

Barcha so'nggi nuqtalar boshqaruv authini (`requireManagementAuth`) talab qiladi.

| Yakuniy nuqta                   | Usul   | Tavsif                                                |
| ------------------------------- | ------ | ----------------------------------------------------- |
| `/api/webhooks`                 | GET    | Veb-huklarni ro'yxatlash (maskalangan sirlar)         |
| `/api/webhooks`                 | POST   | Webhook yarating                                      |
| `/api/webhooks/[id]`            | GET    | Webhuk tafsilotlari (to'liq maxfiy)                   |
| `/api/webhooks/[id]`            | PUT    | Maydonlarni yangilash                                 |
| `/api/webhooks/[id]`            | DELETE | O'chirish                                             |
| `/api/webhooks/[id]/test`       | POST   | `test.ping` yoqish (qayta urinishlarsiz)              |
| `/api/webhooks/[id]/deliveries` | GET    | Bitta vebhuk uchun oxirgi yetkazib berish urinishlari |
| `/api/webhooks/validate-url`    | POST   | Parvoz oldidan URL tekshiruvi (SSRF guard)            |

`GET /api/webhooks` ro'yxat sahifalarida sizib chiqmaslik uchun `<first 10 chars>...` sirini maskalaydi. Sizga sir kerak bo'lganda `[id]` GET foydalaning.

### Webhook yarating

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

Agar `secret` o'tkazib yuborilsa, server `whsec_<hex>` sirini yaratadi va uni javobda qaytaradi.

### Sinov vebhuk

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

`{ delivered, status, error }` qaytaradi. Qayta urinishlar amalga oshirilmaydi — Qabul qiluvchining foydali yuk va imzoni qabul qilishini tezda tekshirish uchun foydalidir.

## Boshqaruv paneli

`/dashboard/webhooks` manzilidagi boshqaruv paneli sahifasi (`src/app/(dashboard)/dashboard/webhooks/page.tsx` fayliga qarang) quyidagilarni taqdim etadi:

- Hodisa tanlagichi yordamida webhooklarni yaratish/tahrirlash
- `enabled`, `failure_count` va `last_status` asosidagi holat indikatori (faol / nofaol / xatolik yuz bergan)
- Bir marta bosish orqali sinov yetkazib berishi
- Qoʻlda yoqish/oʻchirish tugmasi

## Foydali yuk namunalari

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
    "message": "OmniRoute’dan webhook sinov yetkazib berishi",
    "webhookId": "<uuid>"
  }
}
```

`test.ping`dan boshqa hodisalar uchun maydon tuzilmalari ularni chiqaradigan chaqiruv joylari tomonidan belgilanadi; `data` obyektini oldinga mos deb hisoblang (maydonlarni qoʻshing, ularning mavjud emasligiga tayanmang).

## Eng yaxshi amaliyotlar

- **Har bir yetkazib berishda imzoni tekshiring** — webhook URL manzilingizni topgan har qanday shaxsdan keladigan qalbakilashtirilgan POST soʻrovlarining oldini olish uchun uni ishlov berilmagan soʻrov tanasi bilan solishtiring.
- **~5 soniya ichida 2xx javobini qaytaring** — dispetcherda kutish vaqti 10 s dan keyin tugaydi. Sekin ishlaydigan qabul qiluvchilar qayta urinishlarni sarflaydi va `failure_count` qiymatini oshiradi.
- **Ishlov beruvchilarni idempotent qiling** — qayta urinishlar va kamida bir marta yetkazib berish semantikasi dublikatlar yuzaga kelishi mumkinligini anglatadi.
- **Faqat zarur hodisalarga obuna boʻling** — faqat amalda foydalanadigan hodisalaringizni roʻyxatga kiriting; `"*"` siz nazorat qilmaydigan qabul qiluvchilarda xarajatlarni oshiradi.
- **`failure_count`ni kuzatib boring** — ketma-ket 10 ta xatolikdan keyin endpointlar avtomatik ravishda oʻchiriladi; qabul qiluvchini tuzatgach, `enabled: true` bilan `PUT /api/webhooks/[id]`ni chaqirish orqali hisoblagichni tiklang.
- **Sirlarni muntazam yangilang** — yangi `secret`ni `PUT` orqali yuboring, yangi qiymatni qabul qiluvchiga joylashtiring va sinov endpointi orqali tasdiqlang.

## Shuningdek qarang

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — toʻliq boshqaruv API interfeysi
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — `request.failed` orqali koʻrsatiladigan provayder xatoliklari ortidagi avtomatik uzgich / sovish davri semantikasi
- Manba: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
