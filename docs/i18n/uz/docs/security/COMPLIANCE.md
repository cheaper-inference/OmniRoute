# Compliance & Audit (Oʻzbekcha)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Haqiqat manbai:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute ma'muriy harakatlarni, autentifikatsiya hodisalarini, provayder hisob ma'lumotlarining hayot aylanishidagi o'zgarishlarni va SQLite tomonidan qo'llab-quvvatlangan audit jadvallariga MCP vositasi chaqiruvlarini qayd qiladi. Bu sahifada nimalar roʻyxatga olinishi, u qayerda yashashi, qancha vaqt saqlanishi, API tugmachalari qanday oʻchirib qoʻyilishi va maʼlumotlarni qanday soʻrash mumkinligi haqida maʼlumotlar berilgan.

Amalga oshirish `src/lib/compliance/index.ts` (T-43 — "Muvofiqlik nazorati") va `src/lib/compliance/providerAudit.ts` da yashaydi. Audit yozuvlari hech qachon tashlanmaydi: har qanday nosozlikda qo'ng'iroq jimgina yutib yuboriladi, shuning uchun audit jurnali asosiy so'rovlar oqimini buzmaydi.

## Nima qayd qilinadi

### Ma'muriy audit hodisalari (`audit_log`)

`logAuditEvent({ action, actor, target, details, ... })` ga har bir qo'ng'iroq bitta qator hosil qiladi. Harakatlar satrlari `domain.verb` (yoki `domain.verb.outcome`) naqshiga amal qiladi. Tasdiqlangan daraxt ichidagi harakat turlariga quyidagilar kiradi:

| Harakat                              | Manba                                                               |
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

Har bir yozuv `action`, `actor` (standart `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` va `timestamp` ni yozib oladi. Sezgir kalitlar (`apiKey`, `accessToken`, `refreshToken`, `password`, `*token`/`*secret`/`*apikey` ga mos keladigan har qanday narsa va boshqalar) satr yozilgunga qadar `"[redacted]"` ga rekursiv redaktsiya qilinadi.

`api_key.auth.touch` qatorlari soʻrovlar jurnaliga hech qachon etib bormaydigan muvaffaqiyatli API-kalit meta-maʼlumotlarini va kashfiyot oʻqishlarini (GET/HEAD) qayd qiladi: qaysi kalit, qachon va normallashtirilgan yoʻl birlashtirilib, 1000 qatorga chegaralanadi. `noLog` va atrof-muhit kaliti bilan tugmalar o'tkazib yuboriladi. Qo'ng'iroq qiluvchining IP manzili va foydalanuvchi-agenti faqat `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` funksiyasi bayrog'i yoqilganda (sukut bo'yicha o'chirilgan) qo'shiladi.

### MCP asbob chaqiruvlari (`mcp_tool_audit`)

Har bir MCP vositasi chaqiruvi `open-sse/mcp-server/audit.ts` orqali qator yozadi. Sxema ( `src/lib/db/migrations/002_mcp_a2a_tables.sql` dan):

| Ustun            | Eslatmalar                                          |
| ---------------- | --------------------------------------------------- |
| `id`             | avtomatik oshirish                                  |
| `tool_name`      | MCP vositasi identifikatori                         |
| `input_hash`     | sha256 kirish (hech qanday foydali yuk saqlanmaydi) |
| `output_summary` | qisqa, qisqartirilgan xulosa                        |
| `duration_ms`    | devor vaqti                                         |
| `api_key_id`     | qo'ng'iroq qiluvchi (null mumkin)                   |
| `success`        | `1` / `0`                                           |
| `error_code`     | ishlamay qolganda terminal xato kodi                |
| `created_at`     | ISO vaqt tamg'asi                                   |

### So'rovlar / foydalanish jurnallari

Bular operativ telemetriya (qat'iy ma'mur auditi emas), lekin bir xil saqlash quvuriga ega:

- `usage_history` — har bir so'rov uchun foydalanish to'plami
- `call_logs` — toʻliq soʻrovlar jurnali (qator boshiga qarab, pastga qarang)
- `proxy_logs` — proksi-server trafik jurnali (qator chegarasiga qarab)
- `request_detail_logs` — legacy batafsil so‘rovlar jurnali (agar mavjud bo‘lsa, hali ham kesiladi)

## Saqlash sxemasi

`audit_log` birinchi marta ishlatilganda `ensureAuditLogSchema()` tomonidan kechiktirilgan tarzda yaratiladi:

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

Indekslar `timestamp`, `action`, `actor`, `resource_type`, `status` va
`request_id` ustunlarida yaratiladi. Eski maʼlumotlar bazalarida mavjud bo‘lmagan ustunlar zaruratga ko‘ra
`ALTER TABLE` orqali qo‘shiladi.

## Saqlash va tozalash

Ikkita alohida saqlash oynasi hurmatga sazovor:

| Env var                     | Standart | ga tegishli                                                       |
| --------------------------- | -------- | ----------------------------------------------------------------- |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                                     |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `usage_history`, `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | `call_logs` uchun qator qalpoqli bezak                            |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | `proxy_logs` uchun qator qalpoqli bezak                           |

`cleanupExpiredLogs()` saqlash o'tishini boshqaradi. U serverni `src/instrumentation-node.ts` dan ishga tushirgandan so‘ng kutilmasdan rejalashtiriladi, shuning uchun ishga tushirish muddati o‘tgan katta `usage_history` qoldiqlari yig‘ilib o‘chirilishini kutmaydi. O'tish har bir bayonot uchun bir UTC kun fonda ishlaydi va kunlar oralig'ida hosil bo'ladi (har kunlik yig'ish va o'chirish SQLite da sinxron ravishda bajariladi) va rejalashtirilgan saqlash taloni bir-biriga mos kelishi o'rniga uning ortida ketma-ketlashadi. Har bir ishga tushirish `compliance.cleanup` audit hodisasini har bir jadvalni oʻchirish hisobiga yozib qoʻyadi va foydalanish tarixi oʻtkazmasi oʻchirilgan kun uchun bitta progress qatorini qayd qiladi. Uzoq yozish blokirovkalarini oldini olish uchun proksi jurnalini kesish to'plamli (`BATCH_SIZE = 5000`). Muddati o'tgan `call_logs` qatorlari va `call_logs` qopqog'i ustidagi qatorlar bir vaqtning o'zida 500 ta o'chiriladi. O'tish ushbu to'plamlarning har biridan so'ng voqea tsikliga keladi, shuning uchun so'rovlar o'rtasida taqdim etiladi.

Qo'lda so'rovlar tarixini tozalash saqlashdan alohida. So'rov jurnallari sahifasi `${DATA_DIR}/call_logs/` ostidagi `call_logs`, eski `request_detail_logs` va mahalliy so'rov artefaktlarini o'chiradigan `POST /api/settings/purge-request-history` chaqiradi.

Standart qiymatlar `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`) da aniqlanadi.

## `noLog` O'chirish (har bir API kaliti uchun)

API tugmachalarini bayroqlash mumkin, shuning uchun ularning quyi oqimdagi qo'ng'iroqlar trafigini qayd etilmaydi. Bayroq `api_keys` jadvalida (`no_log INTEGER DEFAULT 0`) yashaydi va tezkor qidiruvlar uchun xotirada aks ettiriladi.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Yordamchilar (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — xotiradagi yozuvni almashtirish
- `isNoLog(apiKeyId)` — so'rov yo'lida tekshirildi; `api_keys.no_log` dan 30 s keshlangan o'qishga qaytadi
- `NO_LOG_API_KEY_IDS` (env, vergul bilan ajratilgan) yuklashda xotira to'plamiga oldindan yuklangan — ; ustunni to'g'ridan-to'g'ri almashtira olmaganingizda foydalidir

Ma'muriy audit hodisalari (login, provayder o'zgarishlari, MCP asbob qo'ng'iroqlari va boshqalar).** emas** `noLog` — ta'sirida faqat har bir so'rov bo'yicha trafik jurnali o'chiriladi.

### Har bir so'rov bo'yicha rad etish (`x-omniroute-no-log`)

Mijoz ajratilgan kalit yaratmasdan, foydali yuk doimiyligidan tashqari, bitta xulosa so'rovini tanlashi mumkin. So'rov bo'yicha `x-omniroute-no-log: true` yuboring (`1` va `yes` ham qabul qilinadi, katta-kichik harfdan farq qiladi). Bu chat boshqaruvchisi orqali o'tadigan har bir chat-oilaviy marshrutga taalluqlidir: Chatni yakunlash, javoblar, xabarlar, tugatishlar va Gemini-mos keladigan yo'l. Qo'ng'iroqlar jurnali qatori hali ham vaqt tamg'asi, modeli, provayderi, holati, davomiyligi va tokenlar soni bilan yoziladi, lekin `request_body`, `response_body`, so'rov xulosalari va quvur liniyasi artefaktlari o'tkazib yuborilgan.

Sarlavha kalit bayrog'i bilan ORed : logsiz kalit sarlavhadan qat'iy nazar jurnalsiz qoladi va sarlavha jurnalsiz kalit uchun jurnalni qayta faollashtira olmaydi. So'rov yuqoriga yo'naltirilgunga qadar sarlavha o'chiriladi.

Bu sarlavha shunday** emas** Xotirani chiqarish yoki semantik keshni o'chirib qo'ying. Agar so‘rov ushbu quyi tizimlarda ham davom etmasligi kerak bo‘lsa, uning yoniga `x-omniroute-no-memory: true` va `x-omniroute-no-cache: true` yuboring.

## REST API

| Endpoint                    | Metod | Tavsif                                                  | Autentifikatsiya |
| --------------------------- | ----- | ------------------------------------------------------- | ---------------- |
| `/api/compliance/audit-log` | `GET` | Filtrlangan, sahifalangan administrator audit yozuvlari | management       |
| `/api/mcp/audit`            | `GET` | Sahifalangan MCP vositasi audit yozuvlari               | (open-sse)       |
| `/api/mcp/audit/stats`      | `GET` | Umumlashtirilgan MCP audit statistikasi                 | (open-sse)       |

Hozirda CSV formatida eksport qilish endpointi taqdim etilmaydi — boshqaruv panelidan eksport qiling yoki
SQLite maʼlumotlar bazasiga toʻgʻridan-toʻgʻri soʻrov yuboring.

### `/api/compliance/audit-log` endpointiga soʻrov yuborish

Qoʻllab-quvvatlanadigan soʻrov parametrlari (barchasi ixtiyoriy, matn
filtrlarining barchasi `LIKE %value%` moslashtirishidan foydalanadi):

- `action`, `actor`, `target`, `resourceType` (yoki `resource_type`),
  `status`, `requestId` (yoki `request_id`)
- `from` / `since`, `to` / `until` — ISO vaqt belgilari
- `limit` (standart qiymat `50`, minimum `1`, maksimum `500`)
- `offset` (standart qiymat `0`, maksimum `10_000`)

Javob JSON massivi hisoblanadi. Sahifalash metamaʼlumotlari sarlavhalarda qaytariladi:
`x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Boshqaruv paneli

Boshqaruv panelida audit maʼlumotlari **`/dashboard/audit`** manzilida mavjud
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Sahifada ikkita ichki varaq mavjud:

- **Muvofiqlik** (`ComplianceTab.tsx`) — `/api/compliance/audit-log` dan
  administrator audit hodisalari. Hodisa turi, jiddiylik darajasi (axborot / ogohlantirish
  / jiddiy; amal + holatdan kelib chiqadi) va sana oraligʻi boʻyicha filtrlaydi. Jiddiylik
  darajasi amal/holat satrlari asosida mijoz tomonida hisoblanadi.
- **MCP** (`McpAuditTab.tsx`) — `/api/mcp/audit` dan MCP vositasi auditi,
  vosita nomi va muvaffaqiyat/muvaffaqiyatsizlik boʻyicha filtrlar bilan.

Ikkala ichki varaq ham sahifalaydi: sahifa oʻlchami muvofiqlik uchun `50`, MCP uchun esa `25`.

## Provayder hisob maʼlumotlari yordamchi funksiyalari

`src/lib/compliance/providerAudit.ts` provayderlarni boshqarish yoʻnalishlari
hisob maʼlumotlari hodisalarini chiqarishda foydalanadigan shakllantirish yordamchi funksiyalarini taqdim etadi:

- `summarizeProviderConnectionForAudit(connection)` — ulanish surati
  `details` maydoniga yozilishidan oldin `apiKey`, `accessToken`, `refreshToken`, `idToken` va
  `providerSpecificData.consoleApiKey` maydonlarini olib tashlaydi.
- `getProviderAuditTarget(connection)` — `target` maydoni uchun barqaror
  `"<provider>:<name|id>"` satrini tuzadi.
- `extractProviderWarnings(...payloads)` — provayder javoblaridan
  siyosat/xavfsizlik ogohlantirishlarini (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) qidiradi va
  koʻpi bilan 5 ta moslikni chiqaradi; har biri 400 belgigacha qisqartiriladi.

## Eng yaxshi amaliyotlar

- PII (huquqiy, tibbiy va hokazo maʼlumotlar) bilan ishlaydigan API kalitlarini `noLog: true` bilan belgilang.
- Saqlash siyosatingizga mos kelishi uchun `APP_LOG_RETENTION_DAYS` /
  `CALL_LOG_RETENTION_DAYS` qiymatlarini sozlang. Standart 7 kunlik qiymatlar konservativ hisoblanadi.
- Audit jadvalini platformadan tashqariga (`sqlite3 dump`) muvofiqlik
  dasturingiz talab qiladigan davriylikda eksport qiling — ichki arxivlash imkoniyati mavjud emas.
- Qoʻpol kuch usulidagi hujumlarni aniqlash uchun `auth.login.failed` va
  `auth.login.locked` sonlarini kuzatib boring.
- Yangi administrator endpointlarini qoʻshishda barqaror
  `domain.verb.outcome` amal satri bilan `logAuditEvent({ ... })` funksiyasini chaqiring va IP hamda
  `requestId` avtomatik ravishda yozib olinishi uchun soʻrov kontekstini
  `getAuditRequestContext(request)` orqali uzating.

## Shuningdek qarang

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — PII niqoblash, prompt inyeksiyasi
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP vositalari katalogi va qamrov doiralari
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — muhit o‘zgaruvchilarining to‘liq ma’lumotnomasi
- Manba: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
