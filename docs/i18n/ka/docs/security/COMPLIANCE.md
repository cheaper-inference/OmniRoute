# Compliance & Audit (ქართული)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **სიმართლის წყარო:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute ჩაწერს ადმინისტრაციულ ქმედებებს, ავთენტიფიკაციის მოვლენებს, პროვაიდერის რწმუნებათა სიგელების სასიცოცხლო ციკლის ცვლილებებს და MCP ხელსაწყოების გამოძახებებს SQLite-ის მხარდაჭერით აუდიტის ცხრილებში. ეს გვერდი მოიცავს იმას, თუ რა ხდება ჟურნალში, სად ცხოვრობს, რამდენ ხანს ინახება, როგორ შეუძლიათ API კლავიშებს უარი თქვან და როგორ მოითხოვონ მონაცემები.

იმპლემენტაცია მოქმედებს `src/lib/compliance/index.ts` ში (T-43 — "შესაბამისობის კონტროლი") და `src/lib/compliance/providerAudit.ts`. აუდიტი წერს არასოდეს გადააგდოთ: ნებისმიერი წარუმატებლობის შემთხვევაში ზარი ჩუმად იყლაპება, ამიტომ აუდიტის ჟურნალი ვერ არღვევს მოთხოვნის ძირითად ნაკადს.

## რა ხდება შესული

### ადმინისტრაციული აუდიტის ღონისძიებები (`audit_log`)

ყოველი ზარი `logAuditEvent({ action, actor, target, details, ... })` ზე წარმოქმნის ერთ რიგს. სამოქმედო სტრიქონები მიჰყვება `domain.verb` (ან `domain.verb.outcome`) შაბლონს. ხეში მოქმედების დადასტურებული ტიპები მოიცავს:

| მოქმედება                            | წყარო                                                               |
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

თითოეული ჩანაწერი იჭერს `action`, `actor` (ნაგულისხმევი `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` და `timestamp`. სენსიტიური კლავიშები (`apiKey`, `accessToken`, `refreshToken`, `password`, ყველაფერი, რომელიც შეესაბამება `*token`/`*secret`/`*apikey` და ა.შ.) რეკურსიულად რედაქტირდება `"[redacted]"` ზე, სანამ მწკრივი ჩაიწერება.

`api_key.auth.touch` სტრიქონები ჩაწერენ წარმატებულ API-გასაღების მეტამონაცემებს და აღმოჩენის წაკითხულებს (GET/HEAD), რომლებიც არასოდეს მიაღწევენ მოთხოვნის ჟურნალს: რომელი კლავიში, როდის და ნორმალიზებული გზა გაერთიანდა და დახურულია 1000 მწკრივზე. კლავიშები `noLog` და გარემოს ღილაკით გამოტოვებულია. აბონენტის IP მისამართი და მომხმარებლის აგენტი ემატება მხოლოდ მაშინ, როდესაც `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` ფუნქციის დროშა ჩართულია (ნაგულისხმევად გამორთულია).

### MCP ინსტრუმენტის ზარები (`mcp_tool_audit`)

ყოველი MCP ინსტრუმენტის გამოძახება წერს მწკრივს `open-sse/mcp-server/audit.ts` ში. სქემა ( `src/lib/db/migrations/002_mcp_a2a_tables.sql` დან):

| სვეტი            | შენიშვნები                                              |
| ---------------- | ------------------------------------------------------- |
| `id`             | ავტოინკრემენტი                                          |
| `tool_name`      | MCP ინსტრუმენტის იდენტიფიკატორი                         |
| `input_hash`     | შეყვანის sha256 (სასარგებლო დატვირთვა არ არის შენახული) |
| `output_summary` | მოკლე, შეკვეცილი რეზიუმე                                |
| `duration_ms`    | კედლის დრო                                              |
| `api_key_id`     | აბონენტი (გაუქმებადი)                                   |
| `success`        | `1` / `0`                                               |
| `error_code`     | ტერმინალის შეცდომის კოდი წარუმატებლობისას               |
| `created_at`     | ISO დროის შტამპი                                        |

### მოთხოვნის/გამოყენების ჟურნალი

ეს არის ოპერაციული ტელემეტრია (არ არის მკაცრად ადმინისტრაციული აუდიტი), მაგრამ იზიარებს იგივე შეკავების მილსადენს:

- `usage_history` — თითო მოთხოვნის გამოყენების შეკრება
- `call_logs` — სრული თითო მოთხოვნის ჟურნალი (ექვემდებარება მწკრივის ქუდი, იხილეთ ქვემოთ)
- `proxy_logs` — პროქსის ტრაფიკის ჟურნალი (ექვემდებარება მწკრივის ქუდი)
- `request_detail_logs` — მოძველებული მოთხოვნის დეტალური ჟურნალი (ასეთის არსებობის შემთხვევაში ჯერ კიდევ მოჭრილი)

## შენახვის სქემა

`audit_log` იქმნება გადავადებულად, პირველი გამოყენებისას `ensureAuditLogSchema()`-ის მიერ:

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

ინდექსები იქმნება `timestamp`, `action`, `actor`, `resource_type`,
`status` და `request_id` სვეტებისთვის. ძველ მონაცემთა ბაზებში არარსებული სვეტები
საჭიროებისამებრ ემატება `ALTER TABLE`-ის მეშვეობით.

## შეკავება და გასუფთავება

ჟურნალის შენახვისა და მწკრივის ლიმიტების გარემოს კონტროლი არის:

| Env var                     | ნაგულისხმევი | ეხება                                            |
| --------------------------- | ------------ | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`          | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`          | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`     | მწკრივი ქუდის მორთვა `call_logs` სთვის           |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`     | მწკრივი ქუდის მორთვა `proxy_logs` სთვის          |

გაშვება და გამოყენების ისტორიის დაგეგმილი გასუფთავება ორივე იყენებს `retention.usageHistory`, საჭიროებისამებრ გაფართოვდა აქტიური გამოყენების ლიმიტის ფანჯრების დასაფარად. თუ გაშვების საშვი ვერ წაიკითხავს ამ პოლიტიკას, ის გამოტოვებს გამოყენების ისტორიის წაშლას.

`cleanupExpiredLogs()` აწარმოებს შეკავების პასს. ის დაგეგმილია სერვერის გაშვების შემდეგ `src/instrumentation-node.ts` დან მოლოდინის გარეშე, ასე რომ, გაშვება არ ელოდება დიდი ვადაგასული `usage_history` ბექლოგის შეკრებას და წაშლას. საშვი გადის ფონზე თითო განცხადებაში ერთი UTC დღე და იძლევა დღეებს შორის (ყოველი დღის შეკრება და წაშლა კვლავ სინქრონულად შესრულდება SQLite ზე) და დაგეგმილი შენახვის საშვი სერიულირდება მის უკან გადაფარვის ნაცვლად. ყოველი გაშვება აღრიცხავს `compliance.cleanup` აუდიტის მოვლენას თითო ცხრილის წაშლის ნომრით, ხოლო გამოყენების ისტორიის საშვი აღრიცხავს ერთი პროგრესის ხაზს წაშლილ დღეში. მარიონეტული ჟურნალის მორთვა არის ჯგუფური (`BATCH_SIZE = 5000`) ხანგრძლივი ჩაწერის დაბლოკვის თავიდან ასაცილებლად. ვადაგასული `call_logs` სტრიქონები და `call_logs` თავსახურის ზემოთ მწკრივები იშლება 500-ჯერ. საშვი გადაეცემა ღონისძიების ციკლს ყოველი ამ პარტიების შემდეგ, ასე რომ, მოთხოვნები ემსახურება მათ შორის.

მოთხოვნის ისტორიის ხელით გასუფთავება განცალკევებულია შენახვისგან. მოთხოვნის ჟურნალის გვერდი უწოდებს `POST /api/settings/purge-request-history`, რომელიც შლის `call_logs`, ძველ `request_detail_logs` და ადგილობრივი მოთხოვნის არტეფაქტებს `${DATA_DIR}/call_logs/` ში.

ნაგულისხმევი განსაზღვრულია `src/lib/logEnv.ts` ში (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` უარის თქმა (თითო API გასაღები)

API გასაღებები შეიძლება დროშით იყოს მონიშნული, რათა მათი ქვემო ზარის ტრაფიკი არ იყოს აღრიცხული. დროშა ცხოვრობს `api_keys` მაგიდაზე (`no_log INTEGER DEFAULT 0`) და აისახება მეხსიერების კომპლექტში ცხელი ბილიკის საძიებლად.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

დამხმარეები (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — გადართეთ მეხსიერებაში ჩანაწერი
- `isNoLog(apiKeyId)` — შემოწმებულია მოთხოვნის გზაზე; ბრუნდება `api_keys.no_log` დან 30 წამის ქეშირებულ წაკითხვამდე
- `NO_LOG_API_KEY_IDS` (env, მძიმეებით გამოყოფილი) — წინასწარ ჩატვირთული მეხსიერებაში ჩატვირთვისას; სასარგებლოა, როდესაც თქვენ არ შეგიძლიათ სვეტის პირდაპირ გადართვა

ადმინისტრაციული აუდიტის მოვლენები (შესვლა, პროვაიდერის ცვლილებები, MCP ინსტრუმენტის ზარები და ა.შ.) არის** არა** გავლენას ახდენს `noLog` — მხოლოდ თითო მოთხოვნაზე ტრაფიკის შესვლა გამორიცხულია.

### თითო მოთხოვნაზე უარის თქმა (`x-omniroute-no-log`)

კლიენტს შეუძლია ამოირჩიოს ერთი დასკვნის მოთხოვნა გადატვირთვის მდგრადობიდან გამოყოფილი გასაღების შექმნის გარეშე. გაგზავნეთ `x-omniroute-no-log: true` მოთხოვნით (`1` და `yes` ასევე მიიღება, რეგისტრირებული არ არის). ის ეხება ჩეთის ოჯახის ყველა მარშრუტს, რომელიც გადის ჩეთის დამმუშავებლის მეშვეობით: ჩეთის დასრულებები, პასუხები, შეტყობინებები, დასრულებები და Gemini-თან თავსებადი გზა. ზარის ჟურნალის მწკრივი კვლავ იწერება თავისი დროის შტამპით, მოდელით, პროვაიდერით, სტატუსით, ხანგრძლივობით და ტოკენების დათვლით, მაგრამ `request_body`, `response_body`, მოთხოვნის შეჯამებები და მილსადენის არტეფაქტები გამოტოვებულია.

სათაური არის ORed გასაღების დროშით: no-log კლავიში რჩება no-log სათაურის მიუხედავად, და სათაურს არ შეუძლია ხელახლა ჩართოს ჩაწერა no-log გასაღებისთვის. სათაური ამოღებულია მოთხოვნის გადამისამართებამდე.

ეს სათაური აკეთებს** არა** გამორთეთ მეხსიერების ამოღება ან სემანტიკური ქეში. გაგზავნეთ `x-omniroute-no-memory: true` და `x-omniroute-no-cache: true` მასთან ერთად, როდესაც მოთხოვნა არ უნდა შენარჩუნდეს კონტენტი ამ ქვესისტემებშიც.

## REST API

| ბოლო წერტილი                | მეთოდი | აღწერა                                                    | ავტორიზაცია |
| --------------------------- | ------ | --------------------------------------------------------- | ----------- |
| `/api/compliance/audit-log` | `GET`  | პაგინირებული ადმინისტრატორის აუდიტის ჩანაწერები ფილტრებით | მენეჯმენტი  |
| `/api/mcp/audit`            | `GET`  | პაგინირებული MCP ინსტრუმენტის აუდიტის ჩანაწერები          | (ღია-სე)    |
| `/api/mcp/audit/stats`      | `GET`  | გაერთიანებული MCP აუდიტის სტატისტიკა                      | (ღია-სე)    |

არცერთი CSV ექსპორტის საბოლოო წერტილი არ იგზავნება დღეს — ექსპორტი საინფორმაციო დაფიდან ან პირდაპირ გამოიკითხეთ SQLite მონაცემთა ბაზა.

### შეკითხვა `/api/compliance/audit-log`

მხარდაჭერილი შეკითხვის პარამეტრები (ყველა სურვილისამებრ, ყველა იყენებს `LIKE %value%` შესაბამისობას ტექსტის ფილტრებისთვის):

- `action`, `actor`, `target`, `resourceType` (ან `resource_type`), `status`, `requestId` (ან `request_id`)
- `from` / `since`, `to` / `until` — ISO დროის ანაბეჭდები, ან მარტო თარიღი (`YYYY-MM-DD`). მარტო თარიღი იწყება შუაღამისას UTC ში `from` / `since` ში და მოიცავს მთელ დღეს, UTC ში, `to` / `until` ში
- `limit` (ნაგულისხმევი `50`, min `1`, max `500`)
- `offset` (ნაგულისხმევი `0`, max `10_000`)

პასუხი არის JSON მასივი. პაგინაციის მეტამონაცემები ბრუნდება სათაურებში: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## მართვის პანელი

მართვის პანელში აუდიტის მონაცემები ხელმისაწვდომია მისამართზე **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). გვერდს ორი ჩანართი აქვს:

- **შესაბამისობა** (`ComplianceTab.tsx`) — ადმინისტრატორის აუდიტის მოვლენები
  `/api/compliance/audit-log`-იდან. ფილტრაცია მოვლენის ტიპის, სიმძიმის (ინფორმაციული / გაფრთხილება
  / კრიტიკული, მიღებული მოქმედებიდან + სტატუსიდან) და თარიღის დიაპაზონის მიხედვით. სიმძიმე
  კლიენტის მხარეს გამოითვლება მოქმედებისა და სტატუსის სტრიქონებიდან.
- **MCP** (`McpAuditTab.tsx`) — MCP ხელსაწყოების აუდიტი `/api/mcp/audit`-იდან,
  ხელსაწყოს სახელისა და წარმატების/წარუმატებლობის მიხედვით ფილტრებით.

ორივე ჩანართი იყენებს გვერდებად დაყოფას გვერდის ზომებით `50` (შესაბამისობა) და `25` (MCP).

## პროვაიდერის ავტორიზაციის მონაცემების დამხმარე ფუნქციები

`src/lib/compliance/providerAudit.ts` შეიცავს ფორმირების დამხმარე ფუნქციებს, რომლებსაც
პროვაიდერის მართვის მარშრუტები იყენებენ ავტორიზაციის მონაცემების მოვლენების შექმნისას:

- `summarizeProviderConnectionForAudit(connection)` — კავშირის ანაბეჭდის
  `details`-ში ჩაწერამდე შლის `apiKey`-ს, `accessToken`-ს, `refreshToken`-ს, `idToken`-სა და
  `providerSpecificData.consoleApiKey`-ს.
- `getProviderAuditTarget(connection)` — `target` ველისთვის ადგენს სტაბილურ
  `"<provider>:<name|id>"` სტრიქონს.
- `extractProviderWarnings(...payloads)` — პროვაიდერის პასუხებში ეძებს
  პოლიტიკის/უსაფრთხოების გაფრთხილებებს (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) და
  ზედაპირზე გამოაქვს მაქსიმუმ 5 დამთხვევა, თითოეული 400 სიმბოლომდე შემოკლებული.

## საუკეთესო პრაქტიკები

- PII-ს (იურიდიული, სამედიცინო და სხვ.) დამუშავების მქონე API გასაღებები მონიშნეთ `noLog: true`-ით.
- თქვენი შენახვის პოლიტიკის დასაკმაყოფილებლად მოარგეთ `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS`.
  ნაგულისხმევი 7-დღიანი პერიოდი კონსერვატიულია.
- აუდიტის ცხრილი პლატფორმის გარეთ გაიტანეთ (`sqlite3 dump`) იმ სიხშირით,
  რომელსაც თქვენი შესაბამისობის პროგრამა მოითხოვს — ჩაშენებული არქივირება არ არსებობს.
- უხეში ძალის მეთოდით შეტევების აღმოსაჩენად თვალყური ადევნეთ `auth.login.failed`-ისა და
  `auth.login.locked`-ის რაოდენობებს.
- ადმინისტრატორის ახალი საბოლოო წერტილების დამატებისას გამოიძახეთ `logAuditEvent({ ... })` სტაბილური
  `domain.verb.outcome` მოქმედების სტრიქონით და მოთხოვნის კონტექსტი გადასცით
  `getAuditRequestContext(request)`-ის მეშვეობით, რათა IP და `requestId`
  ავტომატურად დაფიქსირდეს.

## ასევე იხილეთ

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — პერსონალური საიდენტიფიკაციო ინფორმაციის (PII) შენიღბვა, პრომპტ-ინექცია
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP ინსტრუმენტების კატალოგი და მოქმედების სფეროები
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — გარემოს ცვლადების სრული ცნობარი
- წყარო: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
