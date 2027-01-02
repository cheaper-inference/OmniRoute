# Compliance & Audit (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Tiesos šaltinis:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute įrašo administracinius veiksmus, autentifikavimo įvykius, teikėjo kredencialų gyvavimo ciklo pakeitimus ir MCP įrankių iškvietimus į SQLite paremtas audito lenteles. Šiame puslapyje aprašoma, kas registruojama, kur ji gyvena, kiek laiko saugoma, kaip galima atsisakyti API raktų ir kaip pateikti duomenų užklausą.

Diegimas veikia `src/lib/compliance/index.ts` (T-43 — „Atitikties valdikliai“) ir `src/lib/compliance/providerAudit.ts`. Auditas rašo niekada: bet kokio gedimo atveju skambutis tyliai praryjamas, todėl audito registravimas negali nutraukti pagrindinio užklausų srauto.

## Kas registruojama

### Administracinio audito įvykiai (`audit_log`)

Kiekvienas skambutis į `logAuditEvent({ action, actor, target, details, ... })` sukuria vieną eilutę. Veiksmų eilutės seka `domain.verb` (arba `domain.verb.outcome`) šabloną. Patvirtinti veiksmų medyje tipai apima:

| Veiksmas                             | Šaltinis                                                            |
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

Kiekvienas įrašas fiksuoja `action`, `actor` (numatytasis nustatymas `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` ir `timestamp`. Jautrūs klavišai (`apiKey`, `accessToken`, `refreshToken`, `password`, viskas, kas atitinka `*token`/`*secret`/`*apikey` ir t. t.) prieš įrašant eilutę rekursyviai redukuojami į `"[redacted]"`.

`api_key.auth.touch` eilutės įrašo sėkmingus API rakto metaduomenis ir aptikimo nuskaitymus (GET/HEAD), kurie niekada nepasiekia užklausų žurnalo: kuris raktas, kada ir normalizuotas kelias, sujungti ir apriboti iki 1 000 eilučių. Klavišai su `noLog` ir aplinkos klavišu praleidžiami. Skambinančiojo IP adresas ir vartotojo agentas pridedami tik tada, kai įjungta `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` funkcijos vėliavėlė (pagal numatytuosius nustatymus išjungta).

### MCP įrankių skambučiai (`mcp_tool_audit`)

Kiekvienas MCP įrankio iškvietimas įrašo eilutę per `open-sse/mcp-server/audit.ts`. Schema (iš `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Stulpelis        | Pastabos                                     |
| ---------------- | -------------------------------------------- |
| `id`             | automatinis padidėjimas                      |
| `tool_name`      | MCP įrankio identifikatorius                 |
| `input_hash`     | sha256 įvesties (naudinga apkrova nesaugoma) |
| `output_summary` | trumpa, sutrumpinta santrauka                |
| `duration_ms`    | sienos laikas                                |
| `api_key_id`     | skambinantysis (nullinis)                    |
| `success`        | `1` / `0`                                    |
| `error_code`     | terminalo klaidos kodas gedimo atveju        |
| `created_at`     | ISO laiko žyma                               |

### Užklausų / naudojimo žurnalai

Tai yra operacinė telemetrija (ne griežtai administratoriaus auditas), bet turi tą patį saugojimo vamzdyną:

- `usage_history` — naudojimo apibendrinimas pagal užklausą
- `call_logs` — visas užklausos žurnalas (taikomas eilučių ribos, žr. toliau)
- `proxy_logs` — tarpinio serverio eismo žurnalas (taikomas eilučių ribos)
- `request_detail_logs` — legacy išsamus užklausų žurnalas (vis dar apkarpytas, jei yra)

## Saugyklos schema

`audit_log` pirmą kartą naudojant sukuriama atidėtai, pasitelkiant `ensureAuditLogSchema()`:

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

Indeksai sukuriami stulpeliams `timestamp`, `action`, `actor`, `resource_type`,
`status` ir `request_id`. Trūkstami senesnių DB stulpeliai prireikus pridedami
naudojant `ALTER TABLE`.

## Išlaikymas ir valymas

Žurnalų saugojimo ir eilučių apribojimų aplinkos valdikliai yra šie:

| Env var                     | Numatytoji | Taikoma                                          |
| --------------------------- | ---------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`        | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`        | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000`   | Eilučių dangtelių apdaila `call_logs`            |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000`   | Eilučių dangtelių apdaila `proxy_logs`           |

Paleidimas ir suplanuotas naudojimo istorijos išvalymas naudoja `retention.usageHistory`, kuris prireikus pratęsiamas, kad apimtų aktyvaus naudojimo apribojimo langus. Jei paleisties leidimas negali nuskaityti šios politikos, jis praleidžia naudojimo istorijos ištrynimą.

`cleanupExpiredLogs()` paleidžia išlaikymo leidimą. Jis suplanuotas po serverio paleidimo iš `src/instrumentation-node.ts` nelaukiant, todėl paleidimas nelaukia, kol bus surinktas ir ištrintas didelis pasibaigęs `usage_history` atsilikimas. Leidimas vykdomas fone vieną UTC dieną vienai ataskaitai ir duoda rezultatų tarp dienų (kiekvienos dienos apibendrinimas ir ištrynimas vis tiek vykdomas sinchroniškai SQLite), o suplanuotas saugojimo leidimas nuosekliai formuojamas už jo, o ne sutampa. Kiekvienas paleidimas registruoja `compliance.cleanup` audito įvykį su lentelės ištrynimo skaičiais, o naudojimo istorijos leidimas registruoja vieną eigos eilutę per ištrintą dieną. Tarpinio serverio žurnalo apkarpymas yra paketinis (`BATCH_SIZE = 5000`), kad būtų išvengta ilgų įrašymo užraktų. Pasibaigusių `call_logs` eilučių ir eilučių virš `call_logs` ribos ištrinama 500 eilučių vienu metu. Leidimas perduodamas įvykio ciklui po kiekvienos iš šių partijų, todėl užklausos pateikiamos tarp jų.

Rankinis užklausų istorijos išvalymas yra atskirtas nuo saugojimo. Užklausų žurnalų puslapis iškviečia `POST /api/settings/purge-request-history`, kuris ištrina `call_logs`, senus `request_detail_logs` ir vietinius užklausų artefaktus pagal `${DATA_DIR}/call_logs/`.

Numatytieji nustatymai apibrėžiami `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` atsisakymas (už API raktą)

API klavišai gali būti pažymėti, kad jų skambučių srautas nebūtų registruojamas. Vėliava yra ant `api_keys` lentelės (`no_log INTEGER DEFAULT 0`) ir yra atspindima atmintyje esančiame rinkinyje karštojo kelio paieškai.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Pagalbininkai (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — perjungti įrašą atmintyje
- `isNoLog(apiKeyId)` — patikrintas užklausos kelyje; grįžta į 30 s talpyklos nuskaitymą iš `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, kableliais atskirtas) — iš anksto įkeltas į atminties rinkinį paleidžiant; naudinga, kai negalite tiesiogiai perjungti stulpelio

Administracinio audito įvykiai (prisijungimas, teikėjo pasikeitimai, MCP įrankių iškvietimai ir kt.) yra** ne** paveiktas `noLog` — atsisakoma tik srauto registravimo pagal užklausą.

### Atsisakymas pagal užklausą (`x-omniroute-no-log`)

Klientas gali pasirinkti vieną išvados užklausą iš naudingosios apkrovos pastovumo nesukurdamas specialaus rakto. Siųsti `x-omniroute-no-log: true` pagal užklausą (`1` ir `yes` taip pat priimami, neskiriant didžiųjų ir mažųjų raidžių). Tai taikoma kiekvienam pokalbių šeimos maršrutui, kuris eina per pokalbių tvarkyklę: pokalbių užbaigimai, atsakymai, pranešimai, užbaigimai ir su Dvyniais suderinamas kelias. Skambučių žurnalo eilutė vis dar rašoma su laiko žyma, modeliu, teikėju, būsena, trukme ir prieigos raktų skaičiais, tačiau `request_body`, `response_body`, užklausų suvestinės ir konvejeriniai objektai yra praleisti.

Antraštė yra ORed su rakto vėliavėle: raktas be registravimo lieka neregistruotas, nepaisant antraštės, o antraštė negali iš naujo įjungti registravimo, kai raktas neprisijungia. Prieš persiunčiant užklausą, antraštė pašalinama.

Ši antraštė daro** ne** išjungti atminties ištraukimą arba semantinę talpyklą. Siųskite `x-omniroute-no-memory: true` ir `x-omniroute-no-cache: true` kartu su juo, kai užklausos turinys neturi išlikti ir tuose posistemiuose.

## REST API

| Galutinis taškas            | Metodas | Aprašymas                                               | Aut           |
| --------------------------- | ------- | ------------------------------------------------------- | ------------- |
| `/api/compliance/audit-log` | `GET`   | Sunumeruoti administratoriaus audito įrašai su filtrais | valdymas      |
| `/api/mcp/audit`            | `GET`   | Sunumeruoti MCP įrankių audito įrašai                   | (atviras-sse) |
| `/api/mcp/audit/stats`      | `GET`   | Suvestinė MCP audito statistika                         | (atviras-sse) |

Šiandien nesiunčiamas joks CSV eksporto galutinis taškas — eksportavimas iš prietaisų skydelio arba tiesiogiai pateikite užklausą SQLite duomenų bazėje.

### Klausimas `/api/compliance/audit-log`

Palaikomi užklausų parametrai (visi pasirenkami, visi naudoja `LIKE %value%` atitiktį teksto filtrams):

- `action`, `actor`, `target`, `resourceType` (arba `resource_type`), `status`, `requestId` (arba `request_id`)
- `from` / `since`, `to` / `until` — ISO laiko žymos arba tik data (`YYYY-MM-DD`). Vien tik data prasideda vidurnaktį UTC `from` / `since` ir apima visą dieną UTC, `to` / `until`
- `limit` (numatytasis `50`, min `1`, maks. `500`)
- `offset` (numatytasis `0`, maks. `10_000`)

Atsakymas yra JSON masyvas. Puslapių metaduomenys grąžinami antraštėse: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Valdymo skydelis

Valdymo skydelyje audito duomenys pasiekiami adresu **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Puslapyje yra du skirtukai:

- **Atitiktis** (`ComplianceTab.tsx`) — administratoriaus audito įvykiai iš
  `/api/compliance/audit-log`. Filtruojama pagal įvykio tipą, svarbos lygį (informacinis / įspėjimas
  / kritinis, nustatomas pagal veiksmą ir būseną) bei datų intervalą. Svarbos lygis
  kliento pusėje apskaičiuojamas pagal veiksmo ir būsenos eilutes.
- **MCP** (`McpAuditTab.tsx`) — MCP įrankių auditas iš `/api/mcp/audit`, su
  filtrais pagal įrankio pavadinimą ir sėkmę / nesėkmę.

Abiejuose skirtukuose naudojamas puslapiavimas, kurio puslapio dydis yra `50` (atitikties)
ir `25` (MCP).

## Teikėjo prisijungimo duomenų pagalbinės funkcijos

`src/lib/compliance/providerAudit.ts` pateikia duomenų formavimo pagalbines funkcijas, kurias naudoja
teikėjų valdymo maršrutai, kai registruoja prisijungimo duomenų įvykius:

- `summarizeProviderConnectionForAudit(connection)` — pašalina `apiKey`,
  `accessToken`, `refreshToken`, `idToken` ir
  `providerSpecificData.consoleApiKey` prieš įrašant ryšio momentinę kopiją į
  `details`.
- `getProviderAuditTarget(connection)` — suformuoja stabilią
  `"<provider>:<name|id>"` eilutę laukui `target`.
- `extractProviderWarnings(...payloads)` — teikėjo atsakymuose ieško
  politikos / saugos įspėjimų (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) ir
  pateikia iki 5 atitikmenų, kiekvieną sutrumpindama iki 400 simbolių.

## Geriausios praktikos

- API raktus, naudojamus asmens duomenims (teisiniams, medicininiams ir kt.) tvarkyti, pažymėkite `noLog: true`.
- Sureguliuokite `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS`, kad jie atitiktų jūsų
  saugojimo politiką. Numatytoji 7 dienų trukmė yra konservatyvi.
- Eksportuokite audito lentelę už platformos ribų (`sqlite3 dump`) tokiu dažnumu,
  kokio reikalauja jūsų atitikties programa — integruoto archyvavimo nėra.
- Stebėkite `auth.login.failed` ir `auth.login.locked` skaičius, kad aptiktumėte
  grubios jėgos atakas.
- Pridėdami naujus administratoriaus galinius taškus, iškvieskite `logAuditEvent({ ... })` su stabilia
  `domain.verb.outcome` veiksmo eilute ir perduokite užklausos kontekstą per
  `getAuditRequestContext(request)`, kad IP ir `requestId` būtų užfiksuoti
  automatiškai.

## Taip pat žr.

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — asmens identifikavimo informacijos (PII) maskavimas, raginimų injekcija
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP įrankių katalogas ir aprėptys
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — išsamus aplinkos kintamųjų žinynas
- Šaltinis: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
