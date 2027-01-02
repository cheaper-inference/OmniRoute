# Compliance & Audit (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Vir resnice:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute beleži skrbniška dejanja, dogodke preverjanja pristnosti, spremembe življenjskega cikla poverilnic ponudnika in klice orodja MCP v revizijske tabele, podprte s SQLite. Ta stran pokriva, kaj se beleži, kje živi, kako dolgo se hrani, kako se lahko ključi API odjavi in kako poizvedovati po podatkih.

Izvedba živi v `src/lib/compliance/index.ts` (T-43 — "Kontrole skladnosti") in `src/lib/compliance/providerAudit.ts`. Revizijski zapisi se nikoli ne vržejo: ob vsaki napaki se klic tiho pogoltne, tako da revizijsko beleženje ne more prekiniti glavnega toka zahteve.

## Kaj se beleži

### Upravni revizijski dogodki (`audit_log`)

Vsak klic `logAuditEvent({ action, actor, target, details, ... })` ustvari eno vrstico. Nizi dejanj sledijo vzorcu `domain.verb` (ali `domain.verb.outcome`). Potrjene vrste dejanj v drevesu vključujejo:

| Akcija                               | Vir                                                                 |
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

Vsak vnos zajame `action`, `actor` (privzeto `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` in `timestamp`. Občutljivi ključi (`apiKey`, `accessToken`, `refreshToken`, `password`, vse, kar se ujema `*token`/`*secret`/`*apikey` itd.) so rekurzivno redigirani v `"[redacted]"` preden je vrstica zapisana.

Vrstice `api_key.auth.touch` beležijo uspešne metapodatke ključa API in branja odkritja (GET/HEAD), ki nikoli ne dosežejo dnevnika zahtev: kateri ključ, kdaj in normalizirana pot, združena in omejena na 1000 vrstic. Ključi z `noLog` in ključ okolja so preskočeni. Klicateljev naslov IP in uporabniški agent sta dodana samo, ko je zastavica funkcije `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` vklopljena (privzeto izklopljena).

### klici orodja MCP (`mcp_tool_audit`)

Vsak priklic orodja MCP zapiše vrstico skozi `open-sse/mcp-server/audit.ts`. Shema (iz `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Stolpec          | Opombe                                 |
| ---------------- | -------------------------------------- |
| `id`             | samoinkrement                          |
| `tool_name`      | identifikator orodja MCP               |
| `input_hash`     | sha256 vnosa (brez shranjenega tovora) |
| `output_summary` | kratek, okrnjen povzetek               |
| `duration_ms`    | stenski čas                            |
| `api_key_id`     | klicatelj (nullable)                   |
| `success`        | `1` / `0`                              |
| `error_code`     | koda napake terminala ob okvari        |
| `created_at`     | časovni ISO                            |

### Dnevniki zahtev/uporabe

To je operativna telemetrija (ni strogo skrbniška revizija), vendar ima isti sistem zadrževanja:

- `usage_history` — zbiranje uporabe na zahtevo
- `call_logs` — celoten dnevnik na zahtevo (odvisno od omejitve vrstic, glejte spodaj)
- dnevnik prometa proxy `proxy_logs` — (odvisno od omejitve vrstic)
- podedovan dnevnik zahtev `request_detail_logs` — (še vedno odrezan, če je prisoten)

## Shema shranjevanja

Tabela `audit_log` se ob prvi uporabi ustvari po potrebi s funkcijo `ensureAuditLogSchema()`:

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

Indeksi se ustvarijo za stolpce `timestamp`, `action`, `actor`, `resource_type`,
`status` in `request_id`. Manjkajoči stolpci v starejših podatkovnih zbirkah se
po potrebi dodajo z ukazom `ALTER TABLE`.

## Zadrževanje in čiščenje

Kontrolniki okolja za hrambo dnevnika in omejitve vrstic so:

| Env var                     | Privzeto | Velja za                                         |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | Obroba vrstnega pokrova za `call_logs`           |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | Obroba vrstnega pokrova za `proxy_logs`          |

Zagon in načrtovano čiščenje zgodovine uporabe uporabljata `retention.usageHistory`, ki je po potrebi razširjen za pokrivanje aktivnih oken omejitev uporabe. Če zagonsko geslo ne more prebrati tega pravilnika, preskoči brisanje zgodovine uporabe.

`cleanupExpiredLogs()` izvaja zadrževalni prehod. Načrtovan je po zagonu strežnika iz `src/instrumentation-node.ts` brez čakanja, tako da zagon ne čaka, da se velik potekel zaostanek `usage_history` zbere in izbriše. Prepustnica teče v ozadju en dan UTC na stavek in daje rezultate med dnevi (združevanje in brisanje vsakega dne se še vedno izvajata sinhrono na SQLite), načrtovani prehod za hrambo pa se serializira za njim, namesto da bi se prekrival. Vsak zagon zabeleži revizijski dogodek `compliance.cleanup` s štetjem izbrisa na tabelo, prehod zgodovine uporabe pa zabeleži eno vrstico napredka na izbrisani dan. Obrezovanje dnevnika posrednika je paketno (`BATCH_SIZE = 5000`), da se izognemo dolgim zaklepanjem pisanja. Potekle vrstice `call_logs` in vrstice nad `call_logs` cap se izbrišejo 500 naenkrat. Prepustnica se po vsakem od teh sklopov preda zanki dogodkov, tako da se zahteve strežejo vmes.

Ročno čiščenje zgodovine zahtev je ločeno od hrambe. Stran z dnevniki zahtev pokliče `POST /api/settings/purge-request-history`, ki izbriše `call_logs`, stari `request_detail_logs` in artefakte lokalnih zahtev pod `${DATA_DIR}/call_logs/`.

Privzete vrednosti so določene v `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` Opt-Out (na ključ API )

ključe API je mogoče označiti z zastavico, tako da se njihov nadaljnji klicni promet ne beleži. Zastavica živi v tabeli `api_keys` (`no_log INTEGER DEFAULT 0`) in se zrcali v nabor v pomnilniku za iskanje po vročih poteh.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Pomočniki (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — preklop vnosa v pomnilniku
- `isNoLog(apiKeyId)` — preverjeno na poti zahteve; pade nazaj na 30 s predpomnjeno branje iz `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, ločeno z vejicami) — vnaprej naložen v nabor v pomnilniku ob zagonu; uporabno, ko ne morete neposredno preklopiti stolpca

Administrativni revizijski dogodki (prijava, spremembe ponudnika, klici orodja MCP itd.) so** ne** vpliva `noLog` — samo beleženje prometa na zahtevo je onemogočeno.

### Zavrnitev na zahtevo (`x-omniroute-no-log`)

Odjemalec lahko izloči eno samo zahtevo za sklepanje iz obstojnosti koristne obremenitve, ne da bi ustvaril namenski ključ. Na zahtevo pošljite `x-omniroute-no-log: true` (sprejeta sta tudi `1` in `yes`, ne razlikujeta med velikimi in malimi črkami). Velja za vsako družinsko pot klepeta, ki teče skozi upravljalnik klepeta: zaključki klepeta, odgovori, sporočila, zaključki in pot, združljiva z Gemini. Vrstica dnevnika klicev je še vedno zapisana s časovnim žigom, modelom, ponudnikom, statusom, trajanjem in številom žetonov, vendar so `request_body`, `response_body`, povzetki zahtev in artefakti cevovoda izpuščeni.

Glava je ORed z zastavico ključa: ključ brez dnevnika ostane brez dnevnika ne glede na glavo in glava ne more znova omogočiti beleženja za ključ brez dnevnika. Glava se odstrani, preden se zahteva posreduje navzgor.

Ta glava je** ne** onemogočite ekstrakcijo pomnilnika ali semantični predpomnilnik. Zraven pošljite `x-omniroute-no-memory: true` in `x-omniroute-no-cache: true`, ko tudi zahteva ne sme obdržati vsebine v teh podsistemih.

## REST API

| Končna točka                | Metoda | Opis                                           | Auth         |
| --------------------------- | ------ | ---------------------------------------------- | ------------ |
| `/api/compliance/audit-log` | `GET`  | Paginirani skrbniški revizijski vnosi s filtri | upravljanje  |
| `/api/mcp/audit`            | `GET`  | Ostranjeni revizijski vnosi orodja MCP         | (odprto-sse) |
| `/api/mcp/audit/stats`      | `GET`  | Zbirna revizijska statistika MCP               | (odprto-sse) |

Danes ni poslana nobena izvozna končna točka CSV Izvoz — z nadzorne plošče ali neposredno poizvedovanje v bazi podatkov SQLite.

### Poizvedovanje `/api/compliance/audit-log`

Podprti parametri poizvedbe (vsi neobvezni, vsi uporabljajo ujemanje `LIKE %value%` za besedilne filtre):

- `action`, `actor`, `target`, `resourceType` (ali `resource_type`), `status`, `requestId` (ali `request_id`)
- časovni žigi `from` / `since`, `to` / `until` — ISO ali samo datum (`YYYY-MM-DD`). Samo datum se začne ob polnoči UTC v `from` / `since` in vključuje ta cel dan v UTC, v `to` / `until`
- `limit` (privzeto `50`, min. `1`, maks. `500`)
- `offset` (privzeto `0`, največ `10_000`)

Odgovor je polje JSON. Metapodatki o paginaciji so vrnjeni v glavah: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Nadzorna plošča

Nadzorna plošča prikazuje revizijske podatke na naslovu **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Stran ima dva zavihka:

- **Skladnost** (`ComplianceTab.tsx`) — skrbniški revizijski dogodki iz
  `/api/compliance/audit-log`. Filtriranje po vrsti dogodka, resnosti (informativno / opozorilo
  / kritično, izpeljano iz dejanja in stanja) ter časovnem obdobju. Resnost se
  izračuna na strani odjemalca iz nizov dejanja in stanja.
- **MCP** (`McpAuditTab.tsx`) — revizija orodij MCP iz `/api/mcp/audit` s
  filtri po imenu orodja in uspehu/neuspehu.

Oba zavihka uporabljata ostranjevanje z velikostjo strani `50` (skladnost) oziroma `25` (MCP).

## Pomožne funkcije za poverilnice ponudnikov

`src/lib/compliance/providerAudit.ts` zagotavlja pomožne funkcije za oblikovanje podatkov, ki jih
upravljavske poti ponudnikov uporabljajo pri oddajanju dogodkov poverilnic:

- `summarizeProviderConnectionForAudit(connection)` — odstrani `apiKey`,
  `accessToken`, `refreshToken`, `idToken` in
  `providerSpecificData.consoleApiKey`, preden se posnetek povezave zapiše v
  `details`.
- `getProviderAuditTarget(connection)` — sestavi stabilen niz
  `"<provider>:<name|id>"` za polje `target`.
- `extractProviderWarnings(...payloads)` — pregleda odgovore ponudnikov in poišče
  opozorila glede pravilnikov/varnosti (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) ter
  izpostavi največ 5 zadetkov, pri čemer je vsak skrajšan na 400 znakov.

## Najboljše prakse

- Ključe API, ki obdelujejo osebno določljive podatke (pravne, zdravstvene itd.), označite z `noLog: true`.
- Nastavite `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` skladno s svojo
  politiko hrambe. Privzeto 7-dnevno obdobje je konservativno.
- Revizijsko tabelo izvozite zunaj platforme (`sqlite3 dump`) tako pogosto,
  kot zahteva vaš program skladnosti — vgrajeno arhiviranje ne obstaja.
- Spremljajte število dogodkov `auth.login.failed` in `auth.login.locked` za
  odkrivanje napadov z grobo silo.
- Pri dodajanju novih skrbniških končnih točk pokličite `logAuditEvent({ ... })` s stabilnim
  nizom dejanja `domain.verb.outcome` ter posredujte kontekst zahteve prek
  `getAuditRequestContext(request)`, da se naslov IP in `requestId` zajameta
  samodejno.

## Glejte tudi

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — maskiranje osebno določljivih podatkov (PII), vrivanje pozivov
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — katalog orodij MCP in obsegi
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — celoten pregled spremenljivk okolja
- Izvorna koda: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
