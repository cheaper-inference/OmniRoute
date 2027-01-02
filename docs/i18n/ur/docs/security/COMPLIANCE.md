# Compliance & Audit (اردو)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **سچائی کا ماخذ:** `src/lib/compliance/`، `src/app/api/compliance/`

OmniRoute انتظامی کارروائیوں، تصدیقی واقعات، فراہم کنندہ کی اسنادی لائف سائیکل تبدیلیاں، اور MCP ٹول کی درخواستوں کو SQLite کی حمایت یافتہ آڈٹ ٹیبلز پر ریکارڈ کرتا ہے۔ یہ صفحہ اس بات کا احاطہ کرتا ہے کہ کیا لاگ ان ہوتا ہے، یہ کہاں رہتا ہے، اسے کتنی دیر تک برقرار رکھا جاتا ہے، کس طرح API کیز آپٹ آؤٹ کرسکتی ہیں، اور ڈیٹا سے استفسار کرنے کا طریقہ۔

نفاذ `src/lib/compliance/index.ts` (T-43 — "تعمیل کنٹرولز") اور `src/lib/compliance/providerAudit.ts` میں رہتا ہے۔ آڈٹ لکھتا ہے کبھی نہ پھینکو: کسی بھی ناکامی پر کال خاموشی سے نگل جاتی ہے لہذا آڈٹ لاگنگ بنیادی درخواست کے بہاؤ کو نہیں توڑ سکتی۔

## کیا لاگ ہو جاتا ہے

### انتظامی آڈٹ کے واقعات (`audit_log`)

`logAuditEvent({ action, actor, target, details, ... })` کی ہر کال ایک قطار پیدا کرتی ہے۔ ایکشن سٹرنگز `domain.verb` (یا `domain.verb.outcome`) پیٹرن کی پیروی کرتے ہیں۔ درخت کے اندر کارروائی کی تصدیق شدہ اقسام میں شامل ہیں:

| ایکشن                                | ماخذ                                                                |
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

ہر اندراج `action`, `actor` ( `"system"` سے پہلے سے طے شدہ) , `target`, `details`/`metadata` (JSON) , `ip_address`, `resource_type`, `status`, `request_id`, اور `timestamp` کو حاصل کرتا ہے۔ حساس کلیدیں (`apiKey`, `accessToken`, `refreshToken`, `password`, `*token`/`*secret`/`*apikey` وغیرہ سے مماثل کوئی بھی چیز) قطار لکھے جانے سے پہلے بار بار `"[redacted]"` میں ترمیم کی جاتی ہے۔

`api_key.auth.touch` قطاریں کامیاب API-key میٹا ڈیٹا اور دریافت ریڈز (GET/HEAD) کو ریکارڈ کرتی ہیں جو کبھی بھی درخواست کے لاگ تک نہیں پہنچتی ہیں: کون سی کلید، کب، اور معمول کے راستے کو یکجا کیا گیا اور 1,000 قطاروں پر کیپ کیا گیا۔ `noLog` اور ماحول کی کلید والی کلیدوں کو چھوڑ دیا گیا ہے۔ کال کرنے والے کا IP پتہ اور صارف ایجنٹ صرف اس وقت شامل کیا جاتا ہے جب `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` فیچر فلیگ آن ہوتا ہے (بطور ڈیفالٹ آف)۔

### MCP ٹول کالز (`mcp_tool_audit`)

ہر MCP ٹول کی درخواست `open-sse/mcp-server/audit.ts` کے ذریعے ایک قطار لکھتی ہے۔ سکیما ( `src/lib/db/migrations/002_mcp_a2a_tables.sql` سے):

| کالم             | نوٹس                                     |
| ---------------- | ---------------------------------------- |
| `id`             | خود بخود اضافہ                           |
| `tool_name`      | MCP ٹول شناخت کنندہ                      |
| `input_hash`     | ان پٹ کا sha256 (کوئی پے لوڈ ذخیرہ نہیں) |
| `output_summary` | مختصر، کٹا ہوا خلاصہ                     |
| `duration_ms`    | دیوار کا وقت                             |
| `api_key_id`     | کالر (نقصان)                             |
| `success`        | `1` / `0`                                |
| `error_code`     | ناکامی پر ٹرمینل ایرر کوڈ                |
| `created_at`     | ISO ٹائم اسٹیمپ                          |

### درخواست / استعمال کے نوشتہ جات

یہ آپریشنل ٹیلی میٹری ہیں (سختی سے ایڈمن آڈٹ نہیں) لیکن ایک ہی برقرار رکھنے والی پائپ لائن کا اشتراک کرتے ہیں:

- `usage_history` — فی درخواست استعمال رول اپ
- `call_logs` — مکمل فی درخواست لاگ (رو ٹوپی کے تابع، نیچے دیکھیں)
- `proxy_logs` — پراکسی ٹریفک لاگ (رو ٹوپی کے تابع)
- `request_detail_logs` — میراثی تفصیلی درخواست لاگ (اگر موجود ہو تو پھر بھی کاٹ دی گئی)

## اسٹوریج اسکیما

پہلے استعمال پر `audit_log` کو `ensureAuditLogSchema()` کے ذریعے ضرورت کے مطابق بنایا جاتا ہے:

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

`timestamp`، `action`، `actor`، `resource_type`، `status`، اور `request_id` پر انڈیکس بنائے جاتے ہیں۔ پرانے DBs میں موجود نہ ہونے والے کالم ضرورت پڑنے پر `ALTER TABLE` کے ذریعے شامل کیے جاتے ہیں۔

## برقرار رکھنے اور صفائی

لاگ برقرار رکھنے اور قطار کی حدوں کے لیے ماحولیاتی کنٹرول یہ ہیں:

| Env var                     | طے شدہ   | پر لاگو ہوتا ہے۔                                 |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | `call_logs` کے لیے قطار کیپ ٹرم                  |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | `proxy_logs` کے لیے قطار کیپ ٹرم                 |

سٹارٹ اپ اور شیڈول یوز ہسٹری کلین اپ دونوں `retention.usageHistory` کا استعمال کرتے ہیں، فعال استعمال کی حد ونڈوز کا احاطہ کرنے کے لیے ضرورت کے مطابق بڑھایا جاتا ہے۔ اگر اسٹارٹ اپ پاس اس پالیسی کو نہیں پڑھ سکتا ہے، تو یہ استعمال کی تاریخ کو حذف کرنا چھوڑ دیتا ہے۔

`cleanupExpiredLogs()` ریٹینشن پاس چلاتا ہے۔ یہ بغیر انتظار کیے `src/instrumentation-node.ts` سے سرور کے آغاز کے بعد طے کیا گیا ہے، اس لیے سٹارٹ اپ ایک بڑی میعاد ختم ہونے والے `usage_history` بیک لاگ کے رول اپ اور حذف ہونے کا انتظار نہیں کرتا ہے۔ پاس بیک گراؤنڈ میں ایک UTC دن فی بیان چلتا ہے اور دنوں کے درمیان حاصل ہوتا ہے (ہر دن کا رول اپ اور ڈیلیٹ اب بھی SQLite پر مطابقت پذیر طور پر عمل میں آتا ہے)، اور طے شدہ برقراری پاس اوور لیپنگ کے بجائے اس کے پیچھے سیریلائز ہوتا ہے۔ ہر رن فی ٹیبل ڈیلیٹ کی گنتی کے ساتھ ایک `compliance.cleanup` آڈٹ ایونٹ کو لاگ کرتا ہے، اور استعمال کی تاریخ پاس ہر حذف شدہ دن ایک پروگریس لائن کو لاگ کرتا ہے۔ طویل تحریری تالے سے بچنے کے لیے پراکسی لاگ ٹرمنگ کو بیچ (`BATCH_SIZE = 5000`) کیا جاتا ہے۔ `call_logs` کیپ کے اوپر ختم شدہ `call_logs` قطاریں اور قطاریں ایک وقت میں 500 حذف کر دی جاتی ہیں۔ پاس ان بیچوں میں سے ہر ایک کے بعد ایونٹ لوپ کو حاصل کرتا ہے، لہذا درخواستیں درمیان میں پیش کی جاتی ہیں۔

دستی درخواست کی تاریخ کی صفائی برقرار رکھنے سے الگ ہے۔ Request Logs صفحہ `POST /api/settings/purge-request-history` کال کرتا ہے، جو `${DATA_DIR}/call_logs/` کے تحت `call_logs`، لیگیسی `request_detail_logs`، اور مقامی درخواست کے نمونے حذف کر دیتا ہے۔

ڈیفالٹس کی وضاحت `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`) میں کی گئی ہے۔

## `noLog` آپٹ آؤٹ (فی API کلید)

API کیز کو جھنڈا لگایا جا سکتا ہے تاکہ ان کی ڈاؤن اسٹریم کال ٹریفک لاگ ان نہ ہو۔ جھنڈا `api_keys` ٹیبل (`no_log INTEGER DEFAULT 0`) پر رہتا ہے اور اسے ہاٹ پاتھ تلاش کے لیے ان میموری سیٹ میں عکس بند کیا جاتا ہے۔

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

مددگار (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — ان میموری اندراج کو ٹوگل کریں۔
- `isNoLog(apiKeyId)` — درخواست کے راستے پر چیک کیا گیا؛ `api_keys.no_log` سے پڑھے گئے 30 s کیشڈ پر واپس آتا ہے۔
- `NO_LOG_API_KEY_IDS` (env، کوما سے الگ کیا گیا) — بوٹ پر ان میموری سیٹ میں پہلے سے لوڈ ہو گیا؛ مفید ہے جب آپ کالم کو براہ راست ٹوگل نہیں کرسکتے ہیں۔

انتظامی آڈٹ کے واقعات (لاگ ان، فراہم کنندہ کی تبدیلیاں، MCP ٹول کالز، وغیرہ) ہیں** نہیں** `noLog` — سے متاثر صرف فی درخواست ٹریفک لاگنگ آپٹ آؤٹ ہے۔

### فی درخواست آپٹ آؤٹ (`x-omniroute-no-log`)

ایک کلائنٹ بغیر کسی وقف شدہ کلید کو بنائے بغیر پے لوڈ استقامت سے ایک ہی انفرنس کی درخواست کا انتخاب کرسکتا ہے۔ درخواست پر `x-omniroute-no-log: true` بھیجیں (`1` اور `yes` بھی قبول ہیں، کیس غیر حساس)۔ یہ چیٹ ہینڈلر کے ذریعے چلنے والے ہر چیٹ فیملی روٹ پر لاگو ہوتا ہے: چیٹ کی تکمیل، جوابات، پیغامات، تکمیلات اور جیمنی کے موافق راستہ۔ کال لاگ قطار اب بھی اس کے ٹائم اسٹیمپ، ماڈل، فراہم کنندہ، حیثیت، دورانیہ اور ٹوکن شمار کے ساتھ لکھی جاتی ہے، لیکن `request_body`، `response_body`، درخواست کے خلاصے اور پائپ لائن کے نمونے کو چھوڑ دیا گیا ہے۔

ہیڈر کلیدی پرچم کے ساتھ ORed ہے: ہیڈر سے قطع نظر بغیر لاگ کی کلید نو لاگ ہی رہتی ہے، اور ہیڈر بغیر لاگ کی کلید کے لیے لاگنگ کو دوبارہ فعال نہیں کر سکتا۔ درخواست کو اوپر کی طرف بھیجنے سے پہلے ہیڈر کو چھین لیا جاتا ہے۔

یہ ہیڈر کرتا ہے۔** نہیں** میموری نکالنے یا سیمنٹک کیشے کو غیر فعال کریں۔ اس کے ساتھ `x-omniroute-no-memory: true` اور `x-omniroute-no-cache: true` بھیجیں جب درخواست کو ان سب سسٹمز میں بھی مواد برقرار نہیں رہنا چاہئے۔

## REST API

| اختتامی نقطہ                | طریقہ | تفصیل                                      | تصنیف      |
| --------------------------- | ----- | ------------------------------------------ | ---------- |
| `/api/compliance/audit-log` | `GET` | فلٹرز کے ساتھ صفحہ بندی ایڈمن آڈٹ اندراجات | انتظام     |
| `/api/mcp/audit`            | `GET` | صفحہ بندی MCP ٹول آڈٹ اندراجات             | (اوپن sse) |
| `/api/mcp/audit/stats`      | `GET` | مجموعی MCP آڈٹ کے اعدادوشمار               | (اوپن sse) |

کوئی CSV ایکسپورٹ اینڈ پوائنٹ آج ڈیش بورڈ سے — ایکسپورٹ یا براہ راست SQLite ڈیٹا بیس سے استفسار نہیں کیا جاتا ہے۔

### `/api/compliance/audit-log` استفسار کرنا

تعاون یافتہ استفسار پیرامز (تمام اختیاری، سبھی ٹیکسٹ فلٹرز کے لیے `LIKE %value%` مماثلت کا استعمال کرتے ہیں):

- `action`, `actor`, `target`, `resourceType` (یا `resource_type`) , `status`, `requestId` (یا `request_id`)
- `from` / `since`، `to` / `until` — ISO ٹائم سٹیمپ، یا اکیلے تاریخ (`YYYY-MM-DD`)۔ اکیلے تاریخ `from` / `since` میں آدھی رات UTC شروع ہوتی ہے اور اس میں پورا دن شامل ہوتا ہے، UTC میں، `to` / `until` میں
- `limit` (پہلے سے طے شدہ `50`, min `1`, max `500`)
- `offset` (پہلے سے طے شدہ `0`، زیادہ سے زیادہ `10_000`)

جواب ایک JSON صف ہے۔ صفحہ بندی کا میٹا ڈیٹا ہیڈر میں واپس کیا جاتا ہے: `x-total-count`, `x-page-limit`, `x-page-offset`۔

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## ڈیش بورڈ

ڈیش بورڈ آڈٹ ڈیٹا **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`) پر فراہم کرتا ہے۔ اس صفحے میں دو ٹیب ہیں:

- **تعمیل** (`ComplianceTab.tsx`) — `/api/compliance/audit-log` سے ایڈمن آڈٹ واقعات۔
  ایونٹ کی قسم، شدت (معلوماتی / انتباہی / سنگین، جو action + status سے اخذ ہوتی ہے)،
  اور تاریخ کی حد کے لحاظ سے فلٹر کرتا ہے۔ شدت کا تعین کلائنٹ سائیڈ پر
  action/status اسٹرنگز سے کیا جاتا ہے۔
- **MCP** (`McpAuditTab.tsx`) — `/api/mcp/audit` سے MCP ٹول آڈٹ، جس میں
  ٹول کے نام اور کامیابی/ناکامی کے لحاظ سے فلٹرز موجود ہیں۔

دونوں ٹیب بالترتیب `50` (تعمیل) اور `25` (MCP) کے صفحہ سائز کے ساتھ صفحہ بندی کرتے ہیں۔

## فراہم کنندہ کی اسناد کے معاون فنکشنز

`src/lib/compliance/providerAudit.ts` ایسے ساخت سازی کے معاون فنکشنز فراہم کرتا ہے جنہیں
فراہم کنندہ کے انتظامی روٹس اسناد سے متعلق واقعات جاری کرتے وقت استعمال کرتے ہیں:

- `summarizeProviderConnectionForAudit(connection)` — کنکشن اسنیپ شاٹ کو
  `details` میں لکھے جانے سے پہلے `apiKey`، `accessToken`، `refreshToken`،
  `idToken`، اور `providerSpecificData.consoleApiKey` کو حذف کرتا ہے۔
- `getProviderAuditTarget(connection)` — `target` فیلڈ کے لیے ایک مستقل
  `"<provider>:<name|id>"` اسٹرنگ تشکیل دیتا ہے۔
- `extractProviderWarnings(...payloads)` — فراہم کنندہ کے جوابات میں
  پالیسی/حفاظتی انتباہات (`[sanitizer]`، `prompt injection detected`،
  `content has been filtered`، `safety filter`، `policy violation`) تلاش کرتا ہے اور
  زیادہ سے زیادہ 5 نتائج نمایاں کرتا ہے، جن میں سے ہر ایک کو 400 حروف تک محدود کیا جاتا ہے۔

## بہترین طریقۂ کار

- PII (قانونی، طبی وغیرہ) سنبھالنے والی API کلیدوں پر `noLog: true` کا نشان لگائیں۔
- اپنی برقرار رکھنے کی پالیسی کے مطابق `APP_LOG_RETENTION_DAYS` /
  `CALL_LOG_RETENTION_DAYS` کو ترتیب دیں۔ 7 دن کی ڈیفالٹ مدت محتاط رکھی گئی ہے۔
- اپنے تعمیلی پروگرام کی مطلوبہ مدت کے مطابق آڈٹ ٹیبل کو پلیٹ فارم سے باہر
  (`sqlite3 dump`) ایکسپورٹ کریں — کوئی پہلے سے موجود آرکائیونگ سہولت دستیاب نہیں ہے۔
- بروٹ فورس کی نشاندہی کے لیے `auth.login.failed` اور `auth.login.locked`
  کی تعداد پر نظر رکھیں۔
- نئے ایڈمن اینڈ پوائنٹس شامل کرتے وقت، ایک مستقل `domain.verb.outcome` ایکشن اسٹرنگ
  کے ساتھ `logAuditEvent({ ... })` کو کال کریں اور درخواست کا سیاق
  `getAuditRequestContext(request)` کے ذریعے پاس کریں، تاکہ IP اور `requestId`
  خودکار طور پر محفوظ ہو جائیں۔

## مزید دیکھیں

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — PII ماسکنگ، پرامپٹ انجیکشن
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP ٹول کیٹلاگ اور اسکوپس
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — ماحول کے متغیرات کا مکمل حوالہ
- ماخذ: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
