# Compliance & Audit (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Izvor istine:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute bilježi administrativne radnje, događaje provjere autentičnosti, promjene životnog ciklusa vjerodajnica pružatelja usluga i pozive MCP alata u revizijske tablice podržane SQLiteom. Ova stranica pokriva što se bilježi, gdje živi, koliko se dugo zadržava, kako API ključevi mogu isključiti i kako postaviti upit za podatke.

Implementacija postoji u `src/lib/compliance/index.ts` (T-43 — "Kontrole usklađenosti") i `src/lib/compliance/providerAudit.ts`. Zapisi revizije nikada se ne bacaju: pri bilo kakvom kvaru poziv se tiho proguta tako da bilježenje revizije ne može prekinuti glavni tok zahtjeva.

## Što se bilježi

### Događaji administrativne revizije (`audit_log`)

Svaki poziv `logAuditEvent({ action, actor, target, details, ... })` proizvodi jedan red. Nizovi radnji slijede `domain.verb` (ili `domain.verb.outcome`) obrazac. Potvrđene vrste radnji u stablu uključuju:

| Akcijski                             | Izvor                                                               |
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

Svaki unos hvata `action`, `actor` (zadano je `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` i `timestamp`. Osjetljivi ključevi (`apiKey`, `accessToken`, `refreshToken`, `password`, sve što odgovara `*token`/`*secret`/`*apikey` itd.) se rekurzivno redigiraju u `"[redacted]"` prije nego što se red upiše.

`api_key.auth.touch` retci bilježe uspješne metapodatke API ključa i čitanja otkrivanja (GET/HEAD) koja nikada ne dospiju u zapisnik zahtjeva: koji ključ, kada i normalizirani put, objedinjeni i ograničeni na 1000 redaka. Ključevi sa `noLog` i ključ okruženja su preskočeni. Pozivateljeva IP adresa i korisnički agent dodaju se samo kada je zastavica značajke `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` uključena (isključeno prema zadanim postavkama).

### pozivi MCP alata (`mcp_tool_audit`)

Svako pozivanje MCP alata piše red kroz `open-sse/mcp-server/audit.ts`. Shema (iz `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Stupac           | Bilješke                                 |
| ---------------- | ---------------------------------------- |
| `id`             | autoinkrement                            |
| `tool_name`      | MCP identifikator alata                  |
| `input_hash`     | sha256 unosa (bez pohranjenog nosivosti) |
| `output_summary` | kratak, skraćeni sažetak                 |
| `duration_ms`    | zidno vrijeme                            |
| `api_key_id`     | pozivatelj (nullable)                    |
| `success`        | `1` / `0`                                |
| `error_code`     | šifra pogreške terminala pri kvaru       |
| `created_at`     | ISO vremenska oznaka                     |

### Dnevnici zahtjeva / korištenja

Ovo je operativna telemetrija (nije striktno administrativna revizija), ali dijeli isti cjevovod za zadržavanje:

- `usage_history` — roll-up korištenja po zahtjevu
- `call_logs` — puni zapisnik po zahtjevu (podložno ograničenju redaka, pogledajte dolje)
- `proxy_logs` — zapisnik prometa proxyja (podložno ograničenju reda)
- `request_detail_logs` — naslijeđeni detaljni zapisnik zahtjeva (još uvijek smanjen ako postoji)

## Shema pohrane

`audit_log` se stvara odgođeno funkcijom `ensureAuditLogSchema()` pri prvoj upotrebi:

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

Indeksi se stvaraju za `timestamp`, `action`, `actor`, `resource_type`,
`status` i `request_id`. Stupci koji nedostaju u starijim bazama podataka dodaju se prema
potrebi putem naredbe `ALTER TABLE`.

## Zadržavanje i čišćenje

Kontrole okruženja za zadržavanje dnevnika i ograničenja redaka su:

| Env var                     | Zadano   | Odnosi se na                                     |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | Obrub za `call_logs`                             |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | Obrub za `proxy_logs`                            |

I pokretanje i planirano čišćenje povijesti korištenja koriste `retention.usageHistory`, proširen prema potrebi za pokrivanje aktivnih prozora ograničenja upotrebe. Ako prolaz za pokretanje ne može pročitati to pravilo, preskače brisanje povijesti korištenja.

`cleanupExpiredLogs()` pokreće prolaz za zadržavanje. Zakazuje se nakon pokretanja poslužitelja iz `src/instrumentation-node.ts` bez čekanja, tako da pokretanje ne čeka da se veliki istekli `usage_history` zaostatak skupi i izbriše. Prolaz radi u pozadini jedan UTC dan po naredbi i donosi između dana (zbrajanje i brisanje svakog dana i dalje se izvode sinkrono na SQLite), a planirani prolaz zadržavanja serijalizira se iza njega umjesto da se preklapa. Svako pokretanje bilježi `compliance.cleanup` revizijski događaj s brojem brisanja po tablici, a prolaz povijesti korištenja bilježi jednu liniju napretka po izbrisanom danu. Skraćivanje zapisnika proxyja je grupno (`BATCH_SIZE = 5000`) kako bi se izbjegla duga zaključavanja pisanja. Istekli `call_logs` retci i retci iznad `call_logs` capa brišu se 500 odjednom. Prolaz se predaje petlji događaja nakon svake od ovih serija, tako da se zahtjevi poslužuju između.

Ručno čišćenje povijesti zahtjeva odvojeno je od zadržavanja. Stranica Zapisi zahtjeva poziva `POST /api/settings/purge-request-history`, koji briše `call_logs`, naslijeđeni `request_detail_logs` i lokalne artefakte zahtjeva pod `${DATA_DIR}/call_logs/`.

Zadane vrijednosti definirane su u `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` isključivanje (po API ključu)

API ključevi mogu biti označeni tako da se njihov nizvodni promet poziva ne bilježi. Oznaka živi na `api_keys` tablici (`no_log INTEGER DEFAULT 0`) i zrcali se u skupu u memoriji za traženje vruće staze.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Pomoćnici (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — prebacivanje unosa u memoriju
- `isNoLog(apiKeyId)` — provjeren na putu zahtjeva; vraća se na 30 s predmemorirano čitanje iz `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, odvojen zarezom) — unaprijed učitan u skup u memoriji pri dizanju; korisno kada ne možete izravno prebacivati stupac

Administrativni revizijski događaji (prijava, promjene pružatelja usluga, pozivi MCP alata itd.) su** ne** pod utjecajem `noLog` — isključeno je samo bilježenje prometa po zahtjevu.

### Isključivanje po zahtjevu (`x-omniroute-no-log`)

Klijent može isključiti jedan zahtjev za zaključivanje iz postojanosti korisnog opterećenja bez stvaranja namjenskog ključa. Pošaljite `x-omniroute-no-log: true` na zahtjev (`1` i `yes` su također prihvaćeni, bez obzira na velika i mala slova). Primjenjuje se na svaku obiteljsku rutu chata koja prolazi kroz rukovatelja chatom: dovršeci razgovora, odgovori, poruke, dovršeci i put kompatibilan s Gemini. Redak zapisnika poziva i dalje je zapisan sa svojom vremenskom oznakom, modelom, pružateljem, statusom, trajanjem i brojem tokena, ali `request_body`, `response_body`, sažeci zahtjeva i artefakti cjevovoda su izostavljeni.

Zaglavlje je ORed s oznakom ključa: ključ bez dnevnika ostaje bez dnevnika bez obzira na zaglavlje, a zaglavlje ne može ponovno omogućiti bilježenje za ključ bez dnevnika. Zaglavlje se uklanja prije nego što se zahtjev proslijedi uzvodno.

Ovo zaglavlje radi** ne** onemogućite izdvajanje memorije ili semantičku predmemoriju. Pošaljite `x-omniroute-no-memory: true` i `x-omniroute-no-cache: true` uz njega kada zahtjev ne smije postojati sadržaj ni u tim podsustavima.

## REST API

| Krajnja točka               | metoda | Opis                                                  | Auth           |
| --------------------------- | ------ | ----------------------------------------------------- | -------------- |
| `/api/compliance/audit-log` | `GET`  | Paginirani unosi administratorske revizije s filtrima | upravljanje    |
| `/api/mcp/audit`            | `GET`  | Paginirani unosi revizije alata MCP                   | (otvoreno-sse) |
| `/api/mcp/audit/stats`      | `GET`  | Skupna MCP revizijska statistika                      | (otvoreno-sse) |

Danas se ne isporučuje CSV izvozna krajnja točka — izvoz s nadzorne ploče ili izravni upit u bazi podataka SQLite.

### Upit `/api/compliance/audit-log`

Podržani parametri upita (svi izborni, svi koriste `LIKE %value%` podudaranje za tekstualne filtre):

- `action`, `actor`, `target`, `resourceType` (ili `resource_type`), `status`, `requestId` (ili `request_id`)
- `from` / `since`, `to` / `until` — ISO vremenske oznake ili samo datum (`YYYY-MM-DD`). Sam datum počinje u ponoć UTC u `from` / `since` i uključuje taj cijeli dan, u UTC, u `to` / `until`
- `limit` (zadano `50`, min `1`, maks. `500`)
- `offset` (zadano `0`, max `10_000`)

Odgovor je JSON niz. Metapodaci o paginaciji vraćaju se u zaglavljima: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Nadzorna ploča

Nadzorna ploča prikazuje revizijske podatke na **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Stranica ima dvije kartice:

- **Usklađenost** (`ComplianceTab.tsx`) — administratorski revizijski događaji iz
  `/api/compliance/audit-log`. Filtriranje prema vrsti događaja, ozbiljnosti (informativno / upozorenje
  / kritično, izvedeno iz radnje i statusa) i rasponu datuma. Ozbiljnost se
  izračunava na klijentskoj strani iz nizova radnje/statusa.
- **MCP** (`McpAuditTab.tsx`) — revizija MCP alata iz `/api/mcp/audit`, s
  filtrima prema nazivu alata i uspjehu/neuspjehu.

Obje kartice koriste paginaciju s veličinama stranica od `50` (usklađenost) i `25` (MCP).

## Pomoćne funkcije za vjerodajnice pružatelja usluga

`src/lib/compliance/providerAudit.ts` pruža pomoćne funkcije za oblikovanje podataka koje koriste
rute za upravljanje pružateljima usluga pri generiranju događaja povezanih s vjerodajnicama:

- `summarizeProviderConnectionForAudit(connection)` — uklanja `apiKey`,
  `accessToken`, `refreshToken`, `idToken` i
  `providerSpecificData.consoleApiKey` prije nego što se snimka veze
  zapiše u `details`.
- `getProviderAuditTarget(connection)` — sastavlja stabilan niz
  `"<provider>:<name|id>"` za polje `target`.
- `extractProviderWarnings(...payloads)` — pretražuje odgovore pružatelja usluga radi
  upozorenja o pravilima/sigurnosti (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) i
  izdvaja do 5 pogodaka, pri čemu se svaki skraćuje na 400 znakova.

## Najbolje prakse

- Označite API ključeve koji obrađuju osobne podatke (pravne, medicinske itd.) s `noLog: true`.
- Prilagodite `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` svojoj
  politici zadržavanja. Zadane vrijednosti od 7 dana konzervativne su.
- Izvozite revizijsku tablicu izvan platforme (`sqlite3 dump`) učestalošću
  koju zahtijeva vaš program usklađenosti — ugrađeno arhiviranje ne postoji.
- Pratite broj događaja `auth.login.failed` i `auth.login.locked` radi otkrivanja
  napada grubom silom.
- Pri dodavanju novih administratorskih krajnjih točaka pozovite `logAuditEvent({ ... })` sa stabilnim
  nizom radnje `domain.verb.outcome` i proslijedite kontekst zahtjeva putem
  `getAuditRequestContext(request)` kako bi se IP adresa i `requestId` automatski
  zabilježili.

## Vidi također

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — maskiranje osobnih podataka, ubrizgavanje upita
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — katalog MCP alata i opsezi
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — potpuni pregled varijabli okruženja
- Izvor: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
