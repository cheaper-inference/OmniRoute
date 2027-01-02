# Compliance & Audit (বাংলা)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **সত্যের উত্স:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute প্রশাসনিক ক্রিয়াকলাপ, প্রমাণীকরণ ইভেন্ট, প্রদানকারীর শংসাপত্রের জীবনচক্র পরিবর্তন, এবং SQLite-সমর্থিত অডিট টেবিলে MCP টুল আহ্বান রেকর্ড করে। এই পৃষ্ঠাটি কভার করে কী লগ করা হয়, কোথায় থাকে, কতক্ষণ ধরে রাখা হয়, কীভাবে API কীগুলি অপ্ট আউট করতে পারে এবং কীভাবে ডেটা জিজ্ঞাসা করতে হয়।

বাস্তবায়ন `src/lib/compliance/index.ts` (T-43 — "কমপ্লায়েন্স কন্ট্রোলস") এবং `src/lib/compliance/providerAudit.ts` এ থাকে। অডিট লিখেছে নেভার থ্রো: কোনো ব্যর্থতায় কলটি নিঃশব্দে গ্রাস করা হয় তাই অডিট লগিং মূল অনুরোধের প্রবাহকে ভাঙতে পারে না।

## কি লগ পায়

### প্রশাসনিক অডিট ইভেন্ট (`audit_log`)

`logAuditEvent({ action, actor, target, details, ... })` তে প্রতিটি কল একটি সারি তৈরি করে। অ্যাকশন স্ট্রিংগুলি একটি `domain.verb` (বা `domain.verb.outcome`) প্যাটার্ন অনুসরণ করে। নিশ্চিত করা ইন-ট্রি অ্যাকশনের ধরন অন্তর্ভুক্ত:

| অ্যাকশন                               | উৎস                                                                 |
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

প্রতিটি এন্ট্রি `action`, `actor` ( `"system"` তে ডিফল্ট), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` এবং `timestamp` ক্যাপচার করে। সংবেদনশীল কীগুলি (`apiKey`, `accessToken`, `refreshToken`, `password`, `*token`/`*secret`/`*apikey`, ইত্যাদির সাথে মিলে যায় এমন কিছু) সারি লেখার আগে পুনরাবৃত্তভাবে `"[redacted]"` এ সংশোধন করা হয়৷

`api_key.auth.touch` সারিগুলি সফল API-কী মেটাডেটা রেকর্ড করে এবং আবিষ্কারের পাঠ (GET/HEAD) যা কখনই অনুরোধ লগে পৌঁছায় না: কোন কী, কখন, এবং স্বাভাবিক পথ, একত্রিত এবং 1,000 সারিগুলিতে ক্যাপ করা হয়েছে৷ `noLog` এবং এনভায়রনমেন্ট কী সহ কীগুলি বাদ দেওয়া হয়েছে৷ কলারের IP ঠিকানা এবং ব্যবহারকারী-এজেন্ট শুধুমাত্র তখনই যোগ করা হয় যখন `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` বৈশিষ্ট্য পতাকা চালু থাকে (ডিফল্টরূপে বন্ধ)।

### MCP টুল কল (`mcp_tool_audit`)

প্রতিটি MCP টুল আহ্বান `open-sse/mcp-server/audit.ts` এর মাধ্যমে একটি সারি লেখে। স্কিমা ( `src/lib/db/migrations/002_mcp_a2a_tables.sql` থেকে):

| কলাম             | নোট                                   |
| ---------------- | ------------------------------------- |
| `id`             | স্বয়ংক্রিয় বৃদ্ধি                         |
| `tool_name`      | MCP টুল শনাক্তকারী                      |
| `input_hash`     | ইনপুটের sha256 (কোন পেলোড সংরক্ষিত নেই) |
| `output_summary` | সংক্ষিপ্ত, সংক্ষিপ্ত সারাংশ               |
| `duration_ms`    | প্রাচীর সময়                            |
| `api_key_id`     | কলার ( বাতিলযোগ্য)                     |
| `success`        | `1` / `0`                             |
| `error_code`     | ব্যর্থতার উপর টার্মিনাল ত্রুটি কোড         |
| `created_at`     | ISO টাইমস্ট্যাম্প                        |

### অনুরোধ / ব্যবহার লগ

এগুলি অপারেশনাল টেলিমেট্রি (কঠোরভাবে অ্যাডমিন অডিট নয়) কিন্তু একই ধারণ পাইপলাইন শেয়ার করে:

- `usage_history` — প্রতি-অনুরোধ ব্যবহারের রোল-আপ
- `call_logs` — সম্পূর্ণ প্রতি অনুরোধ লগ (সারি-ক্যাপ সাপেক্ষে, নীচে দেখুন)
- `proxy_logs` — প্রক্সি ট্রাফিক লগ (সারি-ক্যাপ সাপেক্ষে)
- `request_detail_logs` — উত্তরাধিকার বিশদ অনুরোধ লগ (যদি উপস্থিত থাকে তবে এখনও ছাঁটাই)

## স্টোরেজ স্কিমা

প্রথমবার ব্যবহারের সময় `ensureAuditLogSchema()` দ্বারা `audit_log` অলসভাবে তৈরি করা হয়:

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

`timestamp`, `action`, `actor`, `resource_type`, `status` এবং `request_id`-এর ওপর ইনডেক্স তৈরি করা হয়। পুরোনো DB-তে অনুপস্থিত কলামগুলো প্রয়োজন অনুযায়ী `ALTER TABLE`-এর মাধ্যমে যোগ করা হয়।

## ধারণ ও পরিচ্ছন্নতা

লগ ধারণ এবং সারি সীমার জন্য পরিবেশ নিয়ন্ত্রণগুলি হল:

| Env var                     | ডিফল্ট    | প্রযোজ্য                                           |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | `call_logs` এর জন্য রো-ক্যাপ ট্রিম                  |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | `proxy_logs` এর জন্য রো-ক্যাপ ট্রিম                 |

স্টার্টআপ এবং নির্ধারিত ব্যবহার-ইতিহাস ক্লিনআপ উভয়ই `retention.usageHistory` ব্যবহার করে, সক্রিয় ব্যবহার-সীমা উইন্ডোগুলিকে কভার করার জন্য প্রয়োজন অনুসারে প্রসারিত করা হয়। যদি স্টার্টআপ পাস সেই নীতিটি পড়তে না পারে তবে এটি ব্যবহার-ইতিহাস মুছে ফেলা এড়িয়ে যায়।

`cleanupExpiredLogs()` রিটেনশন পাস চালায়। এটি অপেক্ষা না করে `src/instrumentation-node.ts` থেকে সার্ভার স্টার্টআপের পরে নির্ধারিত হয়েছে, তাই স্টার্টআপ একটি বড় মেয়াদোত্তীর্ণ `usage_history` ব্যাকলগ রোল আপ এবং মুছে ফেলার জন্য অপেক্ষা করে না। পাসটি ব্যাকগ্রাউন্ডে প্রতি স্টেটমেন্টে এক UTC দিনে চলে এবং কয়েক দিনের মধ্যে ফল দেয় (প্রতিদিনের রোলআপ এবং ডিলিট এখনও SQLite এ সিঙ্ক্রোনাসভাবে চালানো হয়), এবং নির্ধারিত রিটেনশন পাস ওভারল্যাপিংয়ের পরিবর্তে এটির পিছনে সিরিয়ালাইজ করে। প্রতিটি রান প্রতি-টেবিল মুছে ফেলার গণনা সহ একটি `compliance.cleanup` অডিট ইভেন্ট লগ করে, এবং ব্যবহার-ইতিহাস পাস প্রতি মুছে ফেলা দিনে একটি অগ্রগতি লাইন লগ করে। দীর্ঘ লেখার লক এড়াতে প্রক্সি লগ ট্রিমিং ব্যাচ করা হয় (`BATCH_SIZE = 5000`)। মেয়াদোত্তীর্ণ `call_logs` সারি এবং `call_logs` ক্যাপের উপর সারি একবারে 500 মুছে ফেলা হয়। এই প্রতিটি ব্যাচের পরে পাসটি ইভেন্ট লুপে আসে, তাই এর মধ্যে অনুরোধগুলি পরিবেশন করা হয়।

ম্যানুয়াল অনুরোধ-ইতিহাস পরিষ্কার রাখা থেকে আলাদা। অনুরোধ লগ পৃষ্ঠাটি `POST /api/settings/purge-request-history` কল করে, যা `${DATA_DIR}/call_logs/` অধীনে `call_logs`, লিগ্যাসি `request_detail_logs` এবং স্থানীয় অনুরোধের শিল্পকর্মগুলিকে মুছে দেয়।

ডিফল্টগুলি `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`) এ সংজ্ঞায়িত করা হয়েছে।

## `noLog` অপ্ট-আউট (প্রতি API কী)

API কীগুলিকে পতাকাঙ্কিত করা যেতে পারে যাতে তাদের ডাউনস্ট্রিম কল ট্র্যাফিক লগ করা হয় না। পতাকাটি `api_keys` টেবিলে (`no_log INTEGER DEFAULT 0`) থাকে এবং হট-পাথ লুকআপের জন্য একটি ইন-মেমরি সেটে মিরর করা হয়।

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

সাহায্যকারী (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — ইন-মেমরি এন্ট্রি টগল করুন
- `isNoLog(apiKeyId)` — অনুরোধের পথে চেক করা হয়েছে; `api_keys.no_log` থেকে পড়া 30 সেকেন্ড ক্যাশে ফিরে আসে
- `NO_LOG_API_KEY_IDS` (env, কমা-বিচ্ছিন্ন) — বুট করার সময় ইন-মেমরি সেটে প্রিলোড করা হয়েছে; আপনি যখন কলামটি সরাসরি টগল করতে পারবেন না তখন দরকারী

প্রশাসনিক অডিট ইভেন্ট (লগইন, প্রদানকারী পরিবর্তন, MCP টুল কল, ইত্যাদি) হল** না** `noLog` — দ্বারা প্রভাবিত শুধুমাত্র প্রতি অনুরোধ ট্রাফিক লগিং অপ্ট আউট করা হয়েছে৷

### প্রতি-অনুরোধ অপ্ট-আউট (`x-omniroute-no-log`)

একটি ক্লায়েন্ট একটি ডেডিকেটেড কী তৈরি না করেই পেলোড স্থিরতা থেকে একটি একক অনুমান অনুরোধ বেছে নিতে পারে। অনুরোধে `x-omniroute-no-log: true` পাঠান (`1` এবং `yes` এছাড়াও গ্রহণ করা হয়, কেস-সংবেদনশীল)। এটি প্রতিটি চ্যাট-ফ্যামিলি রুটের ক্ষেত্রে প্রযোজ্য যা চ্যাট হ্যান্ডলারের মাধ্যমে চলে: চ্যাট সমাপ্তি, প্রতিক্রিয়া, বার্তা, সমাপ্তি এবং মিথুন-সামঞ্জস্যপূর্ণ পথ। কল-লগ সারিটি এখনও তার টাইমস্ট্যাম্প, মডেল, প্রদানকারী, স্থিতি, সময়কাল এবং টোকেন গণনা সহ লেখা আছে, তবে `request_body`, `response_body`, অনুরোধের সারাংশ এবং পাইপলাইন শিল্পকর্মগুলি বাদ দেওয়া হয়েছে৷

শিরোনামটি কী পতাকা সহ ORed : একটি নো-লগ কী হেডার নির্বিশেষে নো-লগ থাকে এবং শিরোনামটি নো-লগ কী-এর জন্য লগিং পুনরায় সক্ষম করতে পারে না। অনুরোধটি আপস্ট্রিম ফরোয়ার্ড করার আগে শিরোনামটি ছিনতাই করা হয়।

এই হেডার আছে** না** মেমরি নিষ্কাশন বা শব্দার্থিক ক্যাশে নিষ্ক্রিয় করুন। `x-omniroute-no-memory: true` এবং `x-omniroute-no-cache: true` এর সাথে পাঠান যখন অনুরোধটি সেই সাবসিস্টেমগুলিতেও বিষয়বস্তু বজায় রাখা উচিত নয়।

## REST API

| শেষবিন্দু                     | পদ্ধতি | বর্ণনা                                   | প্রমাণ        |
| --------------------------- | ----- | --------------------------------------- | ------------ |
| `/api/compliance/audit-log` | `GET` | ফিল্টার সহ প্যাজিনেটেড অ্যাডমিন অডিট এন্ট্রি | ব্যবস্থাপনা    |
| `/api/mcp/audit`            | `GET` | পেজিনেটেড MCP টুল অডিট এন্ট্রি             | (ওপেন-এসএসই) |
| `/api/mcp/audit/stats`      | `GET` | সমষ্টিগত MCP অডিট পরিসংখ্যান              | (ওপেন-এসএসই) |

কোন CSV এক্সপোর্ট এন্ডপয়েন্ট আজ পাঠানো হয় না ড্যাশবোর্ড থেকে — রপ্তানি বা সরাসরি SQLite ডাটাবেস জিজ্ঞাসা করুন।

### `/api/compliance/audit-log` জিজ্ঞাসা করা

সমর্থিত ক্যোয়ারী প্যারাম (সমস্ত ঐচ্ছিক, সমস্ত টেক্সট ফিল্টারের জন্য `LIKE %value%` ম্যাচিং ব্যবহার করে):

- `action`, `actor`, `target`, `resourceType` (বা `resource_type`), `status`, `requestId` (বা `request_id`)
- `from` / `since`, `to` / `until` — ISO টাইমস্ট্যাম্প, বা একা একটি তারিখ (`YYYY-MM-DD`)। শুধুমাত্র একটি তারিখ `from` / `since` এ মধ্যরাতে UTC এ শুরু হয় এবং পুরো দিনটি UTC এ, `to` / `until` এ অন্তর্ভুক্ত হয়
- `limit` (ডিফল্ট `50`, min `1`, সর্বোচ্চ `500`)
- `offset` (ডিফল্ট `0`, সর্বোচ্চ `10_000`)

প্রতিক্রিয়া একটি JSON অ্যারে. পেজিনেশন মেটাডেটা হেডারে ফেরত দেওয়া হয়: `x-total-count`, `x-page-limit`, `x-page-offset`।

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## ড্যাশবোর্ড

ড্যাশবোর্ডে অডিট ডেটা **`/dashboard/audit`**-এ উপলভ্য
(`src/app/(dashboard)/dashboard/audit/page.tsx`)। পেজটিতে দুটি ট্যাব রয়েছে:

- **কমপ্লায়েন্স** (`ComplianceTab.tsx`) — `/api/compliance/audit-log` থেকে
  অ্যাডমিন অডিট ইভেন্ট। ইভেন্টের ধরন, তীব্রতা (তথ্য / সতর্কতা
  / গুরুতর, যা অ্যাকশন + স্ট্যাটাস থেকে নির্ধারিত) এবং তারিখের পরিসর অনুযায়ী ফিল্টার করে। তীব্রতা
  অ্যাকশন/স্ট্যাটাস স্ট্রিং থেকে ক্লায়েন্ট-সাইডে গণনা করা হয়।
- **MCP** (`McpAuditTab.tsx`) — `/api/mcp/audit` থেকে MCP টুল অডিট, যেখানে
  টুলের নাম এবং সফলতা/ব্যর্থতা অনুযায়ী ফিল্টার রয়েছে।

উভয় ট্যাব যথাক্রমে `50` (কমপ্লায়েন্স) এবং `25` (MCP) পেজ সাইজ ব্যবহার করে পেজিনেশন করে।

## প্রোভাইডার ক্রেডেনশিয়াল সহায়ক

`src/lib/compliance/providerAudit.ts`-এ এমন শেপিং সহায়ক রয়েছে, যেগুলো
প্রোভাইডার-ম্যানেজমেন্ট রুটগুলো ক্রেডেনশিয়াল ইভেন্ট নির্গত করার সময় ব্যবহার করে:

- `summarizeProviderConnectionForAudit(connection)` — কানেকশন স্ন্যাপশটটি
  `details`-এ লেখার আগে `apiKey`,
  `accessToken`, `refreshToken`, `idToken` এবং
  `providerSpecificData.consoleApiKey` বাদ দেয়।
- `getProviderAuditTarget(connection)` — `target` ফিল্ডের জন্য একটি স্থিতিশীল
  `"<provider>:<name|id>"` স্ট্রিং তৈরি করে।
- `extractProviderWarnings(...payloads)` — প্রোভাইডার রেসপন্সে
  নীতি/নিরাপত্তা-সংক্রান্ত সতর্কতা (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) স্ক্যান করে এবং
  সর্বোচ্চ ৫টি হিট দেখায়, যার প্রতিটিকে ৪০০ অক্ষরে সীমিত করা হয়।

## সর্বোত্তম অনুশীলন

- PII (আইনি, চিকিৎসা-সংক্রান্ত ইত্যাদি) পরিচালনাকারী API কী-গুলোকে `noLog: true` দিয়ে চিহ্নিত করুন।
- আপনার রিটেনশন নীতি পূরণের জন্য `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS`
  সমন্বয় করুন। ৭ দিনের ডিফল্ট মানগুলো সংরক্ষণশীল।
- আপনার কমপ্লায়েন্স প্রোগ্রামের প্রয়োজনীয় সময়সূচি অনুযায়ী অডিট টেবিলটি
  প্ল্যাটফর্মের বাইরে এক্সপোর্ট করুন (`sqlite3 dump`) — কোনো বিল্ট-ইন আর্কাইভ ব্যবস্থা নেই।
- ব্রুট-ফোর্স শনাক্তকরণের জন্য `auth.login.failed` এবং `auth.login.locked`-এর সংখ্যা
  ট্র্যাক করুন।
- নতুন অ্যাডমিন এন্ডপয়েন্ট যোগ করার সময়, একটি স্থিতিশীল
  `domain.verb.outcome` অ্যাকশন স্ট্রিংসহ `logAuditEvent({ ... })` কল করুন এবং
  `getAuditRequestContext(request)`-এর মাধ্যমে রিকোয়েস্ট কনটেক্সট পাস করুন, যাতে IP ও `requestId`
  স্বয়ংক্রিয়ভাবে ধারণ করা হয়।

## আরও দেখুন

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — PII মাস্কিং, প্রম্পট ইনজেকশন
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP টুল ক্যাটালগ এবং স্কোপসমূহ
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — পরিবেশ ভেরিয়েবলের সম্পূর্ণ রেফারেন্স
- সোর্স: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
