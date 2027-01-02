# Compliance & Audit (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Zdroj pravdy:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute zaznamenáva administratívne akcie, autentifikačné udalosti, zmeny životného cyklu poverení poskytovateľa a vyvolania nástrojov MCP do tabuliek auditu podporovaných SQLite. Táto stránka obsahuje informácie o tom, čo sa zaznamenáva, kde sa nachádza, ako dlho sa uchováva, ako sa môžu kľúče API odhlásiť a ako vyhľadávať údaje.

Implementácia žije v `src/lib/compliance/index.ts` (T-43 — "Kontrola súladu") a `src/lib/compliance/providerAudit.ts`. Zápisy auditu nikdy nevyhadzujú: pri akomkoľvek zlyhaní sa hovor ticho prehltne, takže protokolovanie auditu nemôže prerušiť hlavný tok požiadaviek.

## Čo sa zaznamená

### Udalosti administratívneho auditu (`audit_log`)

Každé volanie do `logAuditEvent({ action, actor, target, details, ... })` vytvorí jeden riadok. Reťazce akcií sledujú vzor `domain.verb` (alebo `domain.verb.outcome`). Medzi potvrdené typy akcií v strome patria:

| Akcia                                | Zdroj                                                               |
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

Každý záznam zachytáva `action`, `actor` (predvolené je `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` a `timestamp`. Citlivé klávesy (`apiKey`, `accessToken`, `refreshToken`, `password`, čokoľvek zodpovedajúce `*token`/`*secret`/`*apikey`, atď.) sa pred zápisom riadku rekurzívne upravia na `"[redacted]"`.

Riadky `api_key.auth.touch` zaznamenávajú úspešné metadáta kľúča API a čítania zisťovania (GET/HEAD), ktoré sa nikdy nedostanú do protokolu požiadaviek: ktorý kľúč, kedy a normalizovaná cesta sa spojili a obmedzili na 1 000 riadkov. Klávesy so `noLog` a kľúčom prostredia sa preskočia. Adresa IP volajúceho a používateľský agent sa pridajú iba vtedy, keď je príznak funkcie `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` zapnutý (štandardne vypnutý).

### volania nástroja MCP (`mcp_tool_audit`)

Každé vyvolanie nástroja MCP zapíše riadok cez `open-sse/mcp-server/audit.ts`. Schéma (od `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Stĺpec           | Poznámky                                                 |
| ---------------- | -------------------------------------------------------- |
| `id`             | autoinkrementácia                                        |
| `tool_name`      | identifikátor nástroja MCP                               |
| `input_hash`     | sha256 vstupu (nie je uložené žiadne užitočné zaťaženie) |
| `output_summary` | krátke, skrátené zhrnutie                                |
| `duration_ms`    | nástenný čas                                             |
| `api_key_id`     | volajúci (s možnosťou nulovania)                         |
| `success`        | `1` / `0`                                                |
| `error_code`     | kód chyby terminálu pri zlyhaní                          |
| `created_at`     | časová pečiatka ISO                                      |

### Protokoly požiadaviek / používania

Toto sú prevádzkové telemetrie (nie striktne správcovský audit), ale zdieľajú rovnaký kanál uchovávania údajov:

- `usage_history` — zhrnutie použitia na žiadosť
- `call_logs` — úplný denník žiadostí (v závislosti od obmedzenia riadkov, pozri nižšie)
- denník návštevnosti servera proxy `proxy_logs` — (s výhradou obmedzenia riadkov)
- `request_detail_logs` — starší podrobný protokol žiadostí (ak je k dispozícii, stále je orezaný)

## Schéma úložiska

Tabuľka `audit_log` sa vytvára lenivo pomocou `ensureAuditLogSchema()` pri prvom použití:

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

Indexy sa vytvárajú pre `timestamp`, `action`, `actor`, `resource_type`,
`status` a `request_id`. Chýbajúce stĺpce v starších databázach sa podľa
potreby pridávajú pomocou `ALTER TABLE`.

## Uchovávanie a čistenie

Ovládacie prvky prostredia pre uchovávanie denníka a limity riadkov sú:

| Env var                     | Predvolené | Platí pre                                        |
| --------------------------- | ---------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`        | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`        | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`   | Trim pre `call_logs`                             |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`   | Trim pre `proxy_logs`                            |

Spustenie aj plánované vyčistenie histórie používania používajú `retention.usageHistory`, rozšírené podľa potreby tak, aby pokrývali aktívne okná s limitom používania. Ak povolenie pri spustení nedokáže prečítať toto pravidlo, preskočí vymazanie histórie používania.

`cleanupExpiredLogs()` spustí povolenie na uchovanie. Naplánuje sa po spustení servera zo `src/instrumentation-node.ts` bez čakania, takže spustenie nečaká na zhrnutie a odstránenie veľkého nevybaveného protokolu `usage_history` platnosť vypršala. Priechod beží na pozadí jeden UTC deň na príkaz a prináša medzi dňami (každý deň zhrnutie a vymazanie sa stále vykonáva synchrónne na SQLite) a naplánovaný prechod uchovávania sa serializuje za ním namiesto toho, aby sa prekrýval. Každé spustenie zaznamená udalosť auditu `compliance.cleanup` s počtom vymazaní podľa tabuľky a prechod histórie používania zaznamená jeden riadok priebehu za vymazaný deň. Orezávanie protokolu proxy je dávkové (`BATCH_SIZE = 5000`), aby sa predišlo dlhým zámkom zápisu. Riadky `call_logs` s uplynutou platnosťou a riadky nad limitom `call_logs` sa vymažú po 500 naraz. Priechod po každej z týchto dávok prechádza do slučky udalostí, takže požiadavky sa obsluhujú medzi nimi.

Manuálne čistenie histórie požiadaviek je oddelené od uchovávania. Stránka Protokoly požiadaviek volá `POST /api/settings/purge-request-history`, čím sa odstránia artefakty `call_logs`, staršie `request_detail_logs` a lokálne požiadavky pod `${DATA_DIR}/call_logs/`.

Predvolené hodnoty sú definované v `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` opt-out (na kľúč API )

kľúče API je možné označiť príznakom, aby sa ich prenos hovorov v smere toku nezaprotokoloval. Príznak žije v tabuľke `api_keys` (`no_log INTEGER DEFAULT 0`) a je zrkadlený do sady v pamäti pre vyhľadávanie hot-path.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Pomocníci (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — prepína záznam v pamäti
- `isNoLog(apiKeyId)` — kontrolované na ceste požiadavky; spadne späť na 30 s uložené čítanie zo `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, oddelené čiarkou) — predinštalované do sady v pamäti pri zavádzaní systému; užitočné, keď nemôžete prepínať stĺpec priamo

Udalosti administratívneho auditu (prihlásenie, zmeny poskytovateľa, volania nástroja MCP atď.) sú** nie** ovplyvnené `noLog` — je odhlásené iba protokolovanie prevádzky na základe požiadavky.

### Odhlásenie na základe žiadosti (`x-omniroute-no-log`)

Klient môže vyňať zo zachovania užitočného zaťaženia jednu požiadavku na odvodenie bez vytvorenia vyhradeného kľúča. Pošlite `x-omniroute-no-log: true` na žiadosť (`1` a `yes` sú tiež akceptované, nerozlišujú sa malé a veľké písmená). Vzťahuje sa na každú rodinnú trasu chatu, ktorá prechádza obslužným nástrojom chatu: Dokončenia chatu, Odpovede, Správy, Dokončenia a cesta kompatibilná s Gemini. Riadok protokolu hovorov je stále zapísaný s jeho časovou pečiatkou, modelom, poskytovateľom, stavom, trvaním a počtom tokenov, ale `request_body`, `response_body`, súhrny požiadaviek a artefakty potrubia sú vynechané.

Hlavička je ORed s príznakom kľúča: kľúč bez protokolu zostane bez protokolu bez ohľadu na hlavičku a hlavička nemôže znova povoliť protokolovanie pre kľúč bez protokolu. Pred odoslaním požiadavky proti prúdu sa hlavička odstráni.

Táto hlavička áno** nie** zakázať extrakciu pamäte alebo sémantickú vyrovnávaciu pamäť. Pošlite `x-omniroute-no-memory: true` a `x-omniroute-no-cache: true` vedľa neho, keď požiadavka nesmie pretrvať obsah ani v týchto podsystémoch.

## REST API

| Koncový bod                 | Metóda | Popis                                         | Auth       |
| --------------------------- | ------ | --------------------------------------------- | ---------- |
| `/api/compliance/audit-log` | `GET`  | Stránkované položky auditu správcu s filtrami | manažment  |
| `/api/mcp/audit`            | `GET`  | Stránkované položky auditu nástroja MCP       | (open-sse) |
| `/api/mcp/audit/stats`      | `GET`  | Súhrnné štatistiky auditu MCP                 | (open-sse) |

Dnes sa nedodáva žiadny koncový bod exportu CSV export — z ovládacieho panela ani sa priamo nedotýkajte databázy SQLite.

### Dopytujem sa `/api/compliance/audit-log`

Podporované parametre dopytu (všetky voliteľné, všetky používajú zhodu `LIKE %value%` pre textové filtre):

- `action`, `actor`, `target`, `resourceType` (alebo `resource_type`), `status`, `requestId` (alebo `request_id`)
- časové pečiatky `from` / `since`, `to` / `until` — ISO alebo samotný dátum (`YYYY-MM-DD`). Samotný dátum začína o polnoci UTC v `from` / `since` a zahŕňa celý deň v UTC, v `to` / `until`
- `limit` (predvolené `50`, min `1`, max `500`)
- `offset` (predvolené `0`, max `10_000`)

Odpoveďou je pole JSON. Metadáta stránkovania sa vrátia v hlavičkách: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Ovládací panel

Ovládací panel sprístupňuje údaje auditu na adrese **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Stránka obsahuje dve karty:

- **Súlad** (`ComplianceTab.tsx`) — udalosti auditu správcu z
  `/api/compliance/audit-log`. Filtrovanie podľa typu udalosti, závažnosti (informačná / varovanie
  / kritická, odvodená od akcie a stavu) a rozsahu dátumov. Závažnosť sa
  vypočítava na strane klienta z reťazcov akcie a stavu.
- **MCP** (`McpAuditTab.tsx`) — audit nástrojov MCP z `/api/mcp/audit` s
  filtrami podľa názvu nástroja a úspechu/neúspechu.

Obe karty používajú stránkovanie s veľkosťou stránky `50` (súlad) a `25` (MCP).

## Pomocné funkcie pre prihlasovacie údaje poskytovateľa

`src/lib/compliance/providerAudit.ts` poskytuje pomocné funkcie na formátovanie, ktoré používajú
trasy správy poskytovateľov pri generovaní udalostí prihlasovacích údajov:

- `summarizeProviderConnectionForAudit(connection)` — odstráni `apiKey`,
  `accessToken`, `refreshToken`, `idToken` a
  `providerSpecificData.consoleApiKey` pred zapísaním snímky pripojenia
  do `details`.
- `getProviderAuditTarget(connection)` — zostaví stabilný reťazec
  `"<provider>:<name|id>"` pre pole `target`.
- `extractProviderWarnings(...payloads)` — prehľadáva odpovede poskytovateľov a hľadá
  varovania týkajúce sa zásad/bezpečnosti (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) a
  poskytne najviac 5 nálezov, pričom každý skráti na 400 znakov.

## Osvedčené postupy

- Kľúče API spracúvajúce osobné identifikačné údaje (právne, zdravotné atď.) označte pomocou `noLog: true`.
- Nastavte `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` tak, aby zodpovedali vašim
  zásadám uchovávania. Predvolené hodnoty 7 dní sú konzervatívne.
- Exportujte tabuľku auditu mimo platformy (`sqlite3 dump`) v intervaloch,
  ktoré vyžaduje váš program súladu — vstavaná archivácia nie je k dispozícii.
- Sledujte počty `auth.login.failed` a `auth.login.locked` na detekciu
  útokov hrubou silou.
- Pri pridávaní nových koncových bodov správcu volajte `logAuditEvent({ ... })` so stabilným
  reťazcom akcie `domain.verb.outcome` a odovzdajte kontext požiadavky prostredníctvom
  `getAuditRequestContext(request)`, aby sa IP adresa a `requestId` zachytili
  automaticky.

## Pozri tiež

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — maskovanie PII, vkladanie škodlivých promptov
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — katalóg nástrojov MCP a rozsahy
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — úplný prehľad premenných prostredia
- Zdroj: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
