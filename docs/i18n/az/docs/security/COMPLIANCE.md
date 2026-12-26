# Compliance & Audit (Azərbaycan dili)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Həqiqətin mənbəyi:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute inzibati hərəkətləri, autentifikasiya hadisələrini, provayderin etimadnaməsinin həyat dövrü dəyişikliklərini və SQLite tərəfindən dəstəklənən audit cədvəllərinə MCP alət çağırışlarını qeyd edir. Bu səhifə nəyin daxil edildiyini, harada yaşadığını, nə qədər müddət saxlandığını, API düymələrinin necə imtina edə biləcəyini və məlumatların necə sorğulanacağını əhatə edir.

Tətbiq `src/lib/compliance/index.ts` (T-43 — "Uyğunluğa Nəzarət") və `src/lib/compliance/providerAudit.ts` də yaşayır. Audit yazır, heç vaxt atmayın: hər hansı bir uğursuzluqda zəng səssizcə udulur, beləliklə audit qeydi əsas sorğu axınını poza bilməz.

## Nə Daxil Olunur

### İnzibati audit hadisələri (`audit_log`)

`logAuditEvent({ action, actor, target, details, ... })` -ya hər zəng bir sıra yaradır. Fəaliyyət sətirləri `domain.verb` (və ya `domain.verb.outcome`) nümunəsini izləyir. Təsdiqlənmiş ağacdaxili fəaliyyət növlərinə aşağıdakılar daxildir:

| Fəaliyyət                            | Mənbə                                                               |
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

Hər bir giriş `action`, `actor` (defolt olaraq `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` və `timestamp` çəkir. Həssas düymələr (`apiKey`, `accessToken`, `refreshToken`, `password`, `*token`/`*secret`/`*apikey` ilə uyğun gələn hər şey və s.) sətir yazılmamışdan əvvəl rekursiv olaraq `"[redacted]"` -a redaktə edilir.

`api_key.auth.touch` sətirləri sorğu jurnalına heç vaxt çatmayan uğurlu API açar metadatasını və kəşf oxunuşlarını (GET/HEAD) qeyd edir: hansı açar, nə vaxt və normallaşdırılmış yol, birləşir və 1000 cərgədə bağlanır. `noLog` və mühit açarı olan düymələr atlanır. Zəng edənin IP ünvanı və istifadəçi agenti yalnız `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` funksiyasının bayrağı aktiv olduqda əlavə edilir (defolt olaraq sönülüdür).

### MCP alət zəngləri (`mcp_tool_audit`)

Hər MCP alətinin çağırışı `open-sse/mcp-server/audit.ts` vasitəsilə bir sıra yazır. Sxem ( `src/lib/db/migrations/002_mcp_a2a_tables.sql` dən):

| Sütun            | Qeydlər                                       |
| ---------------- | --------------------------------------------- |
| `id`             | avtomatik artım                               |
| `tool_name`      | MCP alət identifikatoru                       |
| `input_hash`     | sha256 girişi (saxlanılan faydalı yük yoxdur) |
| `output_summary` | qısa, kəsilmiş xülasə                         |
| `duration_ms`    | divar vaxtı                                   |
| `api_key_id`     | zəng edən (null edilə bilən)                  |
| `success`        | `1` / `0`                                     |
| `error_code`     | uğursuzluqda terminal səhv kodu               |
| `created_at`     | ISO vaxt damgası                              |

### Sorğu / istifadə qeydləri

Bunlar operativ telemetriyadır (ciddi olaraq idarəetmə auditi deyil), lakin eyni saxlama boru kəmərini paylaşır:

- `usage_history` — hər sorğu üçün istifadə yığımı
- `call_logs` — tam hər sorğu jurnalı (sətir başlığına uyğundur, aşağıya baxın)
- `proxy_logs` — proksi trafik jurnalı (sətir başlığına uyğun olaraq)
- `request_detail_logs` — mirası təfərrüatlı sorğu jurnalı (əgər varsa, hələ də kəsilib)

## Saxlama Sxemi

`audit_log` ilk istifadə zamanı `ensureAuditLogSchema()` tərəfindən təxirə salınmış şəkildə yaradılır:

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

İndekslər `timestamp`, `action`, `actor`, `resource_type`, `status` və `request_id` sütunları üzrə yaradılır. Köhnə verilənlər bazalarında çatışmayan sütunlar tələb olunduqda `ALTER TABLE` vasitəsilə əlavə edilir.

## Saxlama və Təmizləmə

İki ayrı saxlama pəncərəsi təqdir olunur:

| Env var                     | Defolt   | üçün tətbiq edilir                                                |
| --------------------------- | -------- | ----------------------------------------------------------------- |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                                     |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `usage_history`, `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | `call_logs` üçün cərgə qapağı kəsimi                              |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | `proxy_logs` üçün cərgə qapağı kəsimi                             |

`cleanupExpiredLogs()` saxlama keçidini idarə edir. O, gözlənilmədən `src/instrumentation-node.ts` dən server işə salındıqdan sonra planlaşdırılıb, ona görə də başlanğıc böyük bir vaxtı keçmiş `usage_history` ehtiyatının yığılmasını və silinməsini gözləmir. Keçid hər bəyanat üçün bir UTC gün arxa fonda işləyir və günlər arasında gəlir verir (hər günün yığımı və silinməsi hələ də SQLite də sinxron şəkildə yerinə yetirilir) və planlaşdırılmış saxlama keçidi üst-üstə düşmək əvəzinə onun arxasında seriallaşdırılır. Hər bir qaçış cədvəl üzrə silmə sayları ilə `compliance.cleanup` audit hadisəsini qeyd edir və istifadə tarixçəsi keçidi silinmiş gündə bir irəliləyiş xəttini qeyd edir. Uzun yazma kilidlərinin qarşısını almaq üçün proksi jurnalının kəsilməsi qruplaşdırılıb (`BATCH_SIZE = 5000`). Vaxtı keçmiş `call_logs` sətirləri və `call_logs` qapağının üstündəki sıralar bir dəfəyə 500 silinir. Keçid bu partiyaların hər birindən sonra hadisə dövrəsinə gəlir, beləliklə sorğular arasında xidmət göstərilir.

Manual sorğu tarixçəsinin təmizlənməsi saxlanmadan ayrıdır. Sorğu Qeydləri səhifəsi `call_logs`, köhnə `request_detail_logs` və `${DATA_DIR}/call_logs/` altında yerli sorğu artefaktlarını silən `POST /api/settings/purge-request-history` çağırır .

Defoltlar `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`) ilə müəyyən edilir.

## `noLog` Opt-Out ( API açarı üçün)

API düymələri işarələnə bilər ki, onların aşağı axınındakı zəng trafiki qeyd olunmur. Bayraq `api_keys` cədvəlində (`no_log INTEGER DEFAULT 0`) yaşayır və qaynar yol axtarışları üçün yaddaşdaxili dəstdə əks olunur.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Köməkçilər (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — yaddaşdaxili girişi dəyişdirin
- `isNoLog(apiKeyId)` — sorğu yolunda yoxlanılır; `api_keys.no_log` dən 30 s keşlənmiş oxuya geri düşür
- `NO_LOG_API_KEY_IDS` (env, vergüllə ayrılmış) — açılışda yaddaşdaxili dəstinə əvvəlcədən yüklənmişdir; sütunu birbaşa dəyişdirə bilmədiyiniz zaman faydalıdır

İnzibati audit hadisələri (giriş, provayder dəyişiklikləri, MCP alət zəngləri və s.) var** yox** `noLog` — -dən təsirlənənlər yalnız hər sorğu üzrə trafik qeydindən çıxarılır.

### Hər sorğudan imtina (`x-omniroute-no-log`)

Müştəri xüsusi açar yaratmadan faydalı yükün davamlılığından bir nəticə çıxarma sorğusunu seçə bilər. Sorğu üzrə `x-omniroute-no-log: true` göndərin (`1` və `yes` də qəbul edilir, hərf-həssas deyil). Bu, söhbət idarəçisindən keçən hər bir söhbət ailəsi marşrutuna aiddir: Çat Tamamlamaları, Cavablar, Mesajlar, Tamamlamalar və Əkizlərə uyğun gələn yol. Zəng qeydləri cərgəsi hələ də vaxt damğası, modeli, provayderi, statusu, müddəti və işarə sayıları ilə yazılır, lakin `request_body`, `response_body`, sorğu xülasələri və boru kəməri artefaktları buraxılıb.

Başlıq açar bayrağı ilə ORed : başlıqdan asılı olmayaraq qeydsiz açar qeydsiz qalır və başlıq qeydsiz açar üçün girişi yenidən aktivləşdirə bilməz. Sorğu yuxarıya yönləndirilməmişdən əvvəl başlıq silinir.

Bu başlıq edir** yox** Yaddaş çıxarılmasını və ya semantik keşi söndürün. Sorğu həmin alt sistemlərdə də məzmunu saxlamamalı olduqda, onun yanında `x-omniroute-no-memory: true` və `x-omniroute-no-cache: true` göndərin.

## REST API

| Son nöqtə                   | Metod | Təsvir                                           | Avtorizasiya |
| --------------------------- | ----- | ------------------------------------------------ | ------------ |
| `/api/compliance/audit-log` | `GET` | Filtrlərlə səhifələnmiş inzibatçı audit qeydləri | idarəetmə    |
| `/api/mcp/audit`            | `GET` | Səhifələnmiş MCP aləti audit qeydləri            | (open-sse)   |
| `/api/mcp/audit/stats`      | `GET` | Ümumiləşdirilmiş MCP audit statistikası          | (open-sse)   |

Hazırda CSV ixracı üçün son nöqtə təqdim edilmir — idarəetmə panelindən ixrac edin və ya
birbaşa SQLite verilənlər bazasına sorğu göndərin.

### `/api/compliance/audit-log` sorğusu

Dəstəklənən sorğu parametrləri (hamısı istəyə bağlıdır, mətn filtrlərinin hamısı
`LIKE %value%` uyğunlaşdırmasından istifadə edir):

- `action`, `actor`, `target`, `resourceType` (və ya `resource_type`),
  `status`, `requestId` (və ya `request_id`)
- `from` / `since`, `to` / `until` — ISO zaman nişanları
- `limit` (standart `50`, minimum `1`, maksimum `500`)
- `offset` (standart `0`, maksimum `10_000`)

Cavab JSON massividir. Səhifələmə metadatası başlıqlarda qaytarılır:
`x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## İdarəetmə paneli

İdarəetmə paneli audit məlumatlarını **`/dashboard/audit`** ünvanında təqdim edir
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Səhifədə iki tab var:

- **Uyğunluq** (`ComplianceTab.tsx`) — `/api/compliance/audit-log` mənbəyindən
  inzibatçı audit hadisələri. Hadisə növünə, ciddilik səviyyəsinə (məlumat / xəbərdarlıq
  / kritik, əməl + status əsasında müəyyən edilir) və tarix aralığına görə filtrləyir. Ciddilik səviyyəsi
  müştəri tərəfində əməl/status sətirlərindən hesablanır.
- **MCP** (`McpAuditTab.tsx`) — `/api/mcp/audit` mənbəyindən MCP aləti auditi;
  alət adına və uğurlu/uğursuz olmasına görə filtrlərlə.

Hər iki tab müvafiq olaraq `50` (uyğunluq) və `25` (MCP) səhifə ölçüləri ilə səhifələnir.

## Provayder etimadnaməsi üçün köməkçi funksiyalar

`src/lib/compliance/providerAudit.ts` provayder idarəetmə marşrutlarının
etimadnamə hadisələri yaratdığı zaman istifadə etdiyi formalaşdırma köməkçilərini təqdim edir:

- `summarizeProviderConnectionForAudit(connection)` — bağlantı şəklinin
  `details` sahəsinə yazılmasından əvvəl `apiKey`, `accessToken`, `refreshToken`, `idToken` və
  `providerSpecificData.consoleApiKey` məlumatlarını çıxarır.
- `getProviderAuditTarget(connection)` — `target` sahəsi üçün stabil
  `"<provider>:<name|id>"` sətri yaradır.
- `extractProviderWarnings(...payloads)` — provayder cavablarında
  siyasət/təhlükəsizlik xəbərdarlıqlarını (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) axtarır və
  hər biri 400 simvoladək qısaldılmış maksimum 5 uyğunluğu təqdim edir.

## Ən yaxşı təcrübələr

- Şəxsi identifikasiya məlumatlarını (hüquqi, tibbi və s.) emal edən API açarlarını `noLog: true` ilə işarələyin.
- Saxlama siyasətinizə uyğun olması üçün `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS`
  dəyərlərini tənzimləyin. Standart 7 günlük müddət konservativdir.
- Uyğunluq proqramınızın tələb etdiyi tezlikdə audit cədvəlini platformadan kənara
  (`sqlite3 dump`) ixrac edin — daxili arxivləşdirmə mövcud deyil.
- Kobud güc hücumlarını aşkar etmək üçün `auth.login.failed` və `auth.login.locked`
  saylarını izləyin.
- Yeni inzibatçı son nöqtələri əlavə edərkən stabil `domain.verb.outcome`
  əməl sətri ilə `logAuditEvent({ ... })` funksiyasını çağırın və IP ilə `requestId`
  dəyərlərinin avtomatik qeydə alınması üçün sorğu kontekstini
  `getAuditRequestContext(request)` vasitəsilə ötürün.

## Həmçinin baxın

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — PII maskalanması, prompt inyeksiyası
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP alət kataloqu və əhatə dairələri
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — mühit dəyişənləri üzrə tam arayış
- Mənbə: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
