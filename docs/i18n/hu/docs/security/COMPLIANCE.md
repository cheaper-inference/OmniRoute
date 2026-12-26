# Compliance & Audit (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Az igazság forrása:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute rögzíti az adminisztratív műveleteket, a hitelesítési eseményeket, a szolgáltatói hitelesítő adatok életciklusának változásait és MCP -eszköz-hívásokat az SQLite-támogatott ellenőrzési táblákhoz. Ez az oldal bemutatja, hogy mi kerül naplózásra, hol él, mennyi ideig őrzik meg, hogyan tilthatják le API kulcsokat, és hogyan lehet lekérdezni az adatokat.

A megvalósítás `src/lib/compliance/index.ts` (T-43 — "Megfelelőségi vezérlők") és `src/lib/compliance/providerAudit.ts` ben él. Az ellenőrzési írások soha nem dobnak: hiba esetén a hívás csendben lenyelődik, így az auditnaplózás nem tudja megszakítani a fő kérésfolyamatot.

## Mi kerül naplózásra

### Adminisztratív ellenőrzési események (`audit_log`)

Minden `logAuditEvent({ action, actor, target, details, ... })` hívás egy sort eredményez. A műveleti karakterláncok `domain.verb` (vagy `domain.verb.outcome`) mintát követnek. A megerősített fán belüli művelettípusok a következők:

| Akció                                | Forrás                                                              |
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

Minden bejegyzés rögzíti `action`, `actor` (alapértelmezett `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` és `timestamp` fájlokat. Az érzékeny kulcsok (`apiKey`, `accessToken`, `refreshToken`, `password`, bármi, ami egyezik `*token`/`*secret`/`*apikey` stb.) a sor kiírása előtt rekurzív módon `"[redacted]"` re változnak.

`api_key.auth.touch` sorok sikeres API-kulcs metaadatokat és felfedezési olvasásokat (GET/HEAD) rögzítenek, amelyek soha nem érik el a kérésnaplót: melyik kulcs, mikor és a normalizált elérési út, egyesítve és 1000 sorra korlátozva. `noLog` és a környezetkulcsot tartalmazó billentyűk kimaradnak. A hívó fél IP címe és felhasználói ügynöke csak akkor kerül hozzáadásra, ha a `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` funkciójelző be van kapcsolva (alapértelmezés szerint ki van kapcsolva).

### MCP eszközhívások (`mcp_tool_audit`)

Minden MCP eszközhívás egy sort ír `open-sse/mcp-server/audit.ts` keresztül. Séma ( `src/lib/db/migrations/002_mcp_a2a_tables.sql` ből):

| Oszlop           | Megjegyzések                                 |
| ---------------- | -------------------------------------------- |
| `id`             | autoinkrementum                              |
| `tool_name`      | MCP szerszámazonosító                        |
| `input_hash`     | sha256 bemenet (nincs tárolva hasznos teher) |
| `output_summary` | rövid, csonka összefoglaló                   |
| `duration_ms`    | fali idő                                     |
| `api_key_id`     | hívó (nullable)                              |
| `success`        | `1` / `0`                                    |
| `error_code`     | terminál hibakód hiba esetén                 |
| `created_at`     | ISO időbélyeg                                |

### Kérelem/használati naplók

Ezek operatív telemetriai adatok (nem szigorúan adminisztrátori audit), de ugyanazt a megőrzési folyamatot osztják meg:

- `usage_history` — kérésenkénti használati összesítés
- `call_logs` — teljes kérésenkénti napló (a sorkorláttól függően, lásd lent)
- `proxy_logs` — proxy forgalmi napló (a sorkorláttól függően)
- `request_detail_logs` — legacy részletes kérésnapló (még mindig levágva, ha van)

## Tárolási séma

Az `audit_log` táblát az `ensureAuditLogSchema()` az első használatkor, késleltetetten hozza létre:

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

Indexek jönnek létre a `timestamp`, `action`, `actor`, `resource_type`,
`status` és `request_id` oszlopokon. A régebbi adatbázisokból hiányzó oszlopokat
szükség esetén az `ALTER TABLE` használatával adja hozzá a rendszer.

## Megőrzés és tisztítás

Két különálló megőrzési időszak van érvényben:

| Környezeti változó          | Alapértelmezés | Erre vonatkozik                                                   |
| --------------------------- | -------------- | ----------------------------------------------------------------- |
| `APP_LOG_RETENTION_DAYS`    | `7`            | `audit_log`, `mcp_tool_audit`                                     |
| `CALL_LOG_RETENTION_DAYS`   | `7`            | `usage_history`, `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`       | Sorlimiten alapuló ritkítás a `call_logs` táblánál                |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`       | Sorlimiten alapuló ritkítás a `proxy_logs` táblánál               |

`cleanupExpiredLogs()` futtatja a megtartási pass-ot. A kiszolgáló `src/instrumentation-node.ts` ről történő indítása után van ütemezve, várakozás nélkül, így az indítás nem várja meg a nagy lejárt `usage_history` hátralék összegyûjtését és törlését. A pass a háttérben fut egy UTC napon kivonatonként, és napok között hoz eredményt (minden nap összesítése és törlése továbbra is szinkronban fut le SQLite-n), és az ütemezett megőrzési út sorosodik mögötte az átfedés helyett. Minden egyes futtatás naplóz egy `compliance.cleanup` audit eseményt a táblánkénti törlési számokkal, a használati előzmények átadása pedig törölt naponként egy folyamatsort naplóz. A proxynapló-vágás kötegelt (`BATCH_SIZE = 5000`) történik a hosszú írási zárolások elkerülése érdekében. A lejárt `call_logs` sorok és a `call_logs` sapka feletti sorok egyszerre 500 törlődnek. A pass minden egyes köteg után átadja az eseményhurkot, így a kérelmek kiszolgálása közben történik.

A kéréstörténet kézi tisztítása elkülönül a megőrzési folyamattól. A
Kérésnaplók oldal a `POST /api/settings/purge-request-history` végpontot hívja
meg, amely törli a `call_logs` táblát, a régi `request_detail_logs` táblát,
valamint a `${DATA_DIR}/call_logs/` alatt található helyi kérési
melléktermékeket.

Az alapértelmezések a `src/lib/logEnv.ts` fájlban vannak meghatározva
(`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` Opt-Out ( API kulcsonként)

API billentyűk megjelölhetők, így a lefelé irányuló hívásforgalmuk nem kerül naplózásra. A zászló a `api_keys` táblán (`no_log INTEGER DEFAULT 0`) él, és egy memóriakészletben tükröződik a hot-path keresésekhez.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Segítők (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — átkapcsolja a memóriabejegyzést
- `isNoLog(apiKeyId)` — ellenőrizve a kérési útvonalon; visszaesik egy 30 másodperces gyorsítótárazott olvasásra `api_keys.no_log` ből
- `NO_LOG_API_KEY_IDS` (env, vesszővel elválasztva) — előre betöltve a rendszerindításkor a memóriakészletbe; hasznos, ha nem tudja közvetlenül váltani az oszlop között

Az adminisztratív audit események (bejelentkezés, szolgáltatóváltások, MCP eszközhívások stb.) azok** nem** `noLog` által érintett — csak kérésenkénti forgalomnaplózás ki van kapcsolva.

### Kérésenkénti leiratkozás (`x-omniroute-no-log`)

A kliens egyetlen következtetési kérelmet választhat ki a hasznos terhelés megmaradásából anélkül, hogy dedikált kulcsot hozna létre. Küldje el `x-omniroute-no-log: true` a kérésre (`1` és `yes` is elfogadott, nem különbözik a kis- és nagybetűktől). Minden chat-családi útvonalra vonatkozik, amely a chatkezelőn keresztül fut: Csevegés befejezések, Válaszok, Üzenetek, Befejezések és a Gemini-kompatibilis útvonal. A hívásnapló sora továbbra is az időbélyeggel, a modellel, a szolgáltatóval, az állapottal, az időtartammal és a jogkivonatszámmal van írva, de `request_body`, `response_body`, a kérésösszegzések és a folyamat melléktermékei kimaradnak.

A fejléc ORed a kulcs jelzővel: a no-log kulcs a fejléctől függetlenül nem naplózás marad, és a fejléc nem engedélyezheti újra a naplózást a no-log kulcshoz. A fejléc törlődik, mielőtt a kérést felfelé továbbítanák.

Ez a fejléc igen** nem** tiltsa le a memória kibontását vagy a szemantikai gyorsítótárat. `x-omniroute-no-memory: true` és `x-omniroute-no-cache: true` elküldése mellé, ha a kérésnek nem szabad megmaradnia a tartalom ezekben az alrendszerekben sem.

## REST API

| Végpont                     | Metódus | Leírás                                               | Hitelesítés |
| --------------------------- | ------- | ---------------------------------------------------- | ----------- |
| `/api/compliance/audit-log` | `GET`   | Lapozható adminisztrátori auditbejegyzések szűrőkkel | management  |
| `/api/mcp/audit`            | `GET`   | Lapozható MCP-eszköz-auditbejegyzések                | (open-sse)  |
| `/api/mcp/audit/stats`      | `GET`   | Összesített MCP-auditstatisztikák                    | (open-sse)  |

Jelenleg nem áll rendelkezésre CSV-exportálási végpont — exportáljon az irányítópultról, vagy kérdezze le
közvetlenül az SQLite-adatbázist.

### A `/api/compliance/audit-log` lekérdezése

Támogatott lekérdezési paraméterek (mind opcionális; a szöveges szűrők mind
`LIKE %value%` szerinti egyezést használnak):

- `action`, `actor`, `target`, `resourceType` (vagy `resource_type`),
  `status`, `requestId` (vagy `request_id`)
- `from` / `since`, `to` / `until` — ISO-időbélyegek
- `limit` (alapértelmezett: `50`, minimum: `1`, maximum: `500`)
- `offset` (alapértelmezett: `0`, maximum: `10_000`)

A válasz egy JSON-tömb. A lapozási metaadatokat a fejlécek tartalmazzák:
`x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Irányítópult

Az auditadatok az irányítópulton a **`/dashboard/audit`** oldalon érhetők el
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Az oldal két lapot tartalmaz:

- **Megfelelőség** (`ComplianceTab.tsx`) — adminisztrátori auditesemények a
  `/api/compliance/audit-log` végpontról. Szűrés eseménytípus, súlyosság (információ / figyelmeztetés
  / kritikus, az action + status alapján származtatva) és dátumtartomány szerint. A súlyosságot
  a kliensoldal számítja ki az action/status karakterláncokból.
- **MCP** (`McpAuditTab.tsx`) — MCP-eszközaudit a `/api/mcp/audit` végpontról,
  eszköznév és sikeres/sikertelen állapot szerinti szűrőkkel.

Mindkét lap lapozást használ; az oldalméret `50` (megfelelőség), illetve `25` (MCP).

## Szolgáltatói hitelesítőadat-segédfüggvények

A `src/lib/compliance/providerAudit.ts` olyan adatátalakító segédfüggvényeket biztosít, amelyeket a
szolgáltatókezelési útvonalak használnak hitelesítőadat-események kibocsátásakor:

- `summarizeProviderConnectionForAudit(connection)` — eltávolítja az `apiKey`,
  `accessToken`, `refreshToken`, `idToken` és
  `providerSpecificData.consoleApiKey` mezőket, mielőtt a kapcsolat pillanatképe
  bekerülne a `details` mezőbe.
- `getProviderAuditTarget(connection)` — stabil
  `"<provider>:<name|id>"` karakterláncot állít össze a `target` mező számára.
- `extractProviderWarnings(...payloads)` — átvizsgálja a szolgáltatói válaszokat
  szabályzati/biztonsági figyelmeztetések (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) után, és
  legfeljebb 5 találatot ad vissza, mindegyiket 400 karakterre csonkolva.

## Bevált gyakorlatok

- A személyazonosításra alkalmas adatokat (jogi, egészségügyi stb.) kezelő API-kulcsokat jelölje meg `noLog: true` értékkel.
- Állítsa be az `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` értékét a
  megőrzési szabályzatnak megfelelően. Az alapértelmezett 7 nap konzervatív beállítás.
- Exportálja az audittáblát a platformon kívülre (`sqlite3 dump`) a megfelelőségi
  program által előírt gyakorisággal — beépített archiválás nem áll rendelkezésre.
- Kövesse nyomon az `auth.login.failed` és `auth.login.locked` események számát a nyers erővel végrehajtott
  támadások észleléséhez.
- Új adminisztrátori végpontok hozzáadásakor hívja meg a `logAuditEvent({ ... })` függvényt egy stabil
  `domain.verb.outcome` műveleti karakterlánccal, és adja át a kérés kontextusát a
  `getAuditRequestContext(request)` segítségével, hogy az IP-cím és a `requestId`
  automatikusan rögzítésre kerüljön.

## Lásd még

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — személyazonosításra alkalmas adatok maszkolása, promptinjektálás
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP-eszközkatalógus és hatókörök
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — környezeti változók teljes körű referenciája
- Forrás: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
