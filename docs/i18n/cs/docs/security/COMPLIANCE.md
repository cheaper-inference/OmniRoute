# Compliance & Audit (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Zdroj pravdy:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute zaznamenává administrativní akce, události ověřování, změny životního cyklu pověření poskytovatele a vyvolání nástroje MCP do auditních tabulek podporovaných SQLite. Tato stránka popisuje, co se zaznamenává, kde to žije, jak dlouho je uchováváno, jak lze API klíče odhlásit a jak se dotazovat na data.

Implementace žije v `src/lib/compliance/index.ts` (T-43 — "Kontrola dodržování předpisů") a `src/lib/compliance/providerAudit.ts`. Audit zápisy nikdy nevyhazují: při jakémkoli selhání je hovor tiše spolknut, takže protokolování auditu nemůže přerušit hlavní tok požadavků.

## Co se zaznamenává

### Události administrativního auditu (`audit_log`)

Každé volání `logAuditEvent({ action, actor, target, details, ... })` vytvoří jeden řádek. Řetězce akcí sledují vzor `domain.verb` (nebo `domain.verb.outcome`). Mezi potvrzené typy akcí ve stromu patří:

| Akce                                 | Zdroj                                                               |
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

Každý záznam zachycuje `action`, `actor` (výchozí `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` a `timestamp`. Citlivé klíče (`apiKey`, `accessToken`, `refreshToken`, `password`, cokoli odpovídající `*token`/`*secret`/`*apikey` atd.) jsou rekurzivně redukovány na `"[redacted]"` před zapsáním řádku.

Řádky `api_key.auth.touch` zaznamenávají úspěšná metadata klíče API a čtení zjišťování (GET/HEAD), která se nikdy nedostanou do protokolu požadavků: který klíč, kdy a normalizovaná cesta se spojily a omezily na 1 000 řádků. Klíče se `noLog` a klíč prostředí jsou přeskočeny. Adresa IP volajícího a uživatelský agent jsou přidány pouze tehdy, když je příznak funkce `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` zapnutý (ve výchozím nastavení vypnuto).

### volání nástroje MCP (`mcp_tool_audit`)

Každé vyvolání nástroje MCP zapíše řádek přes `open-sse/mcp-server/audit.ts`. Schéma (od `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Sloupec          | Poznámky                                             |
| ---------------- | ---------------------------------------------------- |
| `id`             | autoinkrementace                                     |
| `tool_name`      | identifikátor nástroje MCP                           |
| `input_hash`     | sha256 vstupu (není uloženo žádné užitečné zatížení) |
| `output_summary` | krátké, zkrácené shrnutí                             |
| `duration_ms`    | čas zdi                                              |
| `api_key_id`     | volající (s možností null)                           |
| `success`        | `1` / `0`                                            |
| `error_code`     | kód chyby terminálu při selhání                      |
| `created_at`     | časové razítko ISO                                   |

### Protokoly požadavků / použití

Jedná se o provozní telemetrii (nikoli striktně administrátorský audit), ale sdílejí stejný kanál uchovávání:

- `usage_history` — souhrn využití na žádost
- `call_logs` — úplný protokol pro jednotlivé požadavky (v závislosti na omezení řádků, viz níže)
- protokol provozu proxy `proxy_logs` — (v závislosti na omezení řádků)
- `request_detail_logs` — starší podrobný protokol požadavků (stále ořezaný, pokud existuje)

## Schéma úložiště

Tabulka `audit_log` je při prvním použití vytvořena funkcí `ensureAuditLogSchema()`:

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

Indexy jsou vytvořeny pro sloupce `timestamp`, `action`, `actor`, `resource_type`,
`status` a `request_id`. Chybějící sloupce ve starších databázích jsou podle
potřeby přidány pomocí příkazu `ALTER TABLE`.

## Uchovávání a čištění

Ovládací prvky prostředí pro uchovávání protokolu a limity řádků jsou:

| Env var                     | Výchozí  | Platí pro                                        |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | Trim pro `call_logs`                             |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | Trim pro `proxy_logs`                            |

Spuštění a plánované čištění historie použití používají `retention.usageHistory`, rozšířené podle potřeby tak, aby pokryly okna s aktivním limitem využití. Pokud spouštěcí průchod nemůže přečíst tuto zásadu, přeskočí odstranění historie použití.

`cleanupExpiredLogs()` spustí povolení pro uchování. Naplánuje se po spuštění serveru ze `src/instrumentation-node.ts` bez čekání, takže spuštění nečeká na shrnutí a odstranění velkého nevyřízeného `usage_history` jehož platnost vypršela. Průchod běží na pozadí jeden UTC den na příkaz a vede mezi dny (každý den se souhrn a odstranění stále provádějí synchronně na SQLite) a naplánovaný průchod uchovávání se serializuje za ním, místo aby se překrýval. Každé spuštění zaznamenává událost auditu `compliance.cleanup` s počty odstranění podle tabulky a průchod historie použití zaznamenává jeden řádek průběhu za odstraněný den. Ořezávání protokolu proxy je dávkové (`BATCH_SIZE = 5000`), aby se zabránilo dlouhému blokování zápisu. Řádky `call_logs`, jejichž platnost vypršela, a řádky nad limitem `call_logs` jsou odstraněny po 500 najednou. Průchod po každé z těchto dávek přejde do smyčky událostí, takže požadavky jsou obsluhovány mezi nimi.

Ruční čištění historie požadavků je oddělené od uchovávání. Stránka Protokoly požadavků volá `POST /api/settings/purge-request-history`, která odstraní `call_logs`, starší `request_detail_logs` a místní artefakty požadavků pod `${DATA_DIR}/call_logs/`.

Výchozí hodnoty jsou definovány v `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` Opt-Out (za klíč API )

Klíče API lze označit příznakem, aby se jejich provoz příchozích hovorů nezaprotokoloval. Příznak žije v tabulce `api_keys` (`no_log INTEGER DEFAULT 0`) a je zrcadlen do sady v paměti pro vyhledávání hot-path.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Pomocníci (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — přepíná záznam v paměti
- `isNoLog(apiKeyId)` — zkontrolováno na cestě požadavku; spadne zpět na 30 s uložené čtení z `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, oddělené čárkami) — předinstalované do sady v paměti při spouštění; užitečné, když nemůžete přímo přepínat sloupec

Události administrativního auditu (přihlášení, změny poskytovatele, volání nástroje MCP atd.) jsou** ne** ovlivněno `noLog` — je odhlášeno pouze protokolování provozu na základě požadavku.

### Odhlášení na základě žádosti (`x-omniroute-no-log`)

Klient může odhlásit jeden požadavek na odvození z perzistence užitečného zatížení bez vytvoření vyhrazeného klíče. Pošlete `x-omniroute-no-log: true` na žádost (`1` a `yes` jsou také přijímány, nerozlišují se malá a velká písmena). Platí pro každou rodinnou trasu chatu, která prochází obslužným programem chatu: Dokončení chatu, Odpovědi, Zprávy, Dokončení a cesta kompatibilní s Gemini. Řádek protokolu volání je stále zapsán s jeho časovým razítkem, modelem, poskytovatelem, stavem, trváním a počty tokenů, ale `request_body`, `response_body`, souhrny požadavků a artefakty kanálu jsou vynechány.

Hlavička je ORed s příznakem klíče: klíč bez protokolu zůstane bez protokolu bez ohledu na hlavičku a hlavička nemůže znovu povolit protokolování pro klíč bez protokolu. Záhlaví je odstraněno před předáním požadavku proti proudu.

Tato hlavička ano** ne** zakázat extrakci paměti nebo sémantickou mezipaměť. Pošlete `x-omniroute-no-memory: true` a `x-omniroute-no-cache: true` vedle něj, když požadavek nesmí přetrvávat ani v těchto subsystémech.

## REST API

| Koncový bod                 | Metoda | Popis                                                  | Auth       |
| --------------------------- | ------ | ------------------------------------------------------ | ---------- |
| `/api/compliance/audit-log` | `GET`  | Stránkované položky administrátorského auditu s filtry | řízení     |
| `/api/mcp/audit`            | `GET`  | Stránkované položky auditu nástroje MCP                | (open-sse) |
| `/api/mcp/audit/stats`      | `GET`  | Souhrnné statistiky auditu MCP                         | (open-sse) |

Dnes se nedodává žádný koncový bod exportu CSV export — z řídicího panelu nebo dotaz přímo na databázi SQLite.

### Dotaz `/api/compliance/audit-log`

Podporované parametry dotazu (vše volitelné, všechny používají pro textové filtry shodu `LIKE %value%` ):

- `action`, `actor`, `target`, `resourceType` (nebo `resource_type`), `status`, `requestId` (nebo `request_id`)
- `from` / `since`, `to` / `until` — ISO časová razítka nebo samotné datum (`YYYY-MM-DD`). Samotné datum začíná o půlnoci UTC v `from` / `since` a zahrnuje celý den, v UTC, v `to` / `until`
- `limit` (výchozí `50`, min `1`, max `500`)
- `offset` (výchozí `0`, max `10_000`)

Odpovědí je pole JSON. Metadata stránkování jsou vrácena v záhlaví: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Řídicí panel

Řídicí panel zpřístupňuje data auditu na adrese **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Stránka obsahuje dvě karty:

- **Soulad s předpisy** (`ComplianceTab.tsx`) — události auditu správy z
  `/api/compliance/audit-log`. Filtrování podle typu události, závažnosti (informační / varování
  / kritická, odvozená z akce a stavu) a rozsahu dat. Závažnost se
  vypočítává na straně klienta z řetězců akce a stavu.
- **MCP** (`McpAuditTab.tsx`) — audit nástrojů MCP z `/api/mcp/audit` s
  filtry podle názvu nástroje a úspěchu či selhání.

Obě karty používají stránkování s velikostí stránky `50` (soulad s předpisy) a `25` (MCP).

## Pomocné funkce pro přihlašovací údaje poskytovatelů

`src/lib/compliance/providerAudit.ts` poskytuje pomocné funkce pro formátování dat, které používají
trasy pro správu poskytovatelů při zaznamenávání událostí přihlašovacích údajů:

- `summarizeProviderConnectionForAudit(connection)` — odstraní `apiKey`,
  `accessToken`, `refreshToken`, `idToken` a
  `providerSpecificData.consoleApiKey` před zapsáním snímku připojení do
  `details`.
- `getProviderAuditTarget(connection)` — sestaví stabilní řetězec
  `"<provider>:<name|id>"` pro pole `target`.
- `extractProviderWarnings(...payloads)` — prohledává odpovědi poskytovatelů a hledá
  varování týkající se zásad či bezpečnosti (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) a
  vrátí až 5 nálezů, každý zkrácený na 400 znaků.

## Doporučené postupy

- Označte API klíče zpracovávající osobní údaje (právní, zdravotní apod.) pomocí `noLog: true`.
- Upravte `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` tak, aby odpovídaly vašim
  zásadám uchovávání dat. Výchozí hodnota 7 dnů je konzervativní.
- Exportujte tabulku auditu mimo platformu (`sqlite3 dump`) v intervalu,
  který vyžaduje váš program souladu s předpisy — vestavěná archivace neexistuje.
- Sledujte počty `auth.login.failed` a `auth.login.locked` za účelem detekce
  útoků hrubou silou.
- Při přidávání nových koncových bodů správy volejte `logAuditEvent({ ... })` se stabilním
  řetězcem akce `domain.verb.outcome` a předejte kontext požadavku pomocí
  `getAuditRequestContext(request)`, aby se IP adresa a `requestId` zachytily
  automaticky.

## Viz také

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — maskování PII, prompt injection
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — katalog nástrojů MCP a rozsahy oprávnění
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — úplný přehled proměnných prostředí
- Zdroj: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
