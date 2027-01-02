# Compliance & Audit (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇬🇷 [el](../../../el/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Totuuden lähde:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute tallentaa hallinnolliset toimet, todennustapahtumat, toimittajan valtuustietojen elinkaarimuutokset ja MCP -työkalukutsut SQLite-tuettuihin valvontataulukoihin. Tällä sivulla kerrotaan, mitä kirjataan, missä se asuu, kuinka kauan niitä säilytetään, kuinka API -avaimet voivat poistua käytöstä ja kuinka tiedoista voi kysellä.

Toteutus elää `src/lib/compliance/index.ts` (T-43 — "Compliance Controls") ja `src/lib/compliance/providerAudit.ts`. Tarkastuskirjoitus ei koskaan heittäydy: virheen sattuessa puhelu niellään äänettömästi, joten tarkastusloki ei voi katkaista pääpyyntövirtaa.

## Mitä kirjataan

### Hallinnolliset tarkastustapahtumat (`audit_log`)

Jokainen puhelu `logAuditEvent({ action, actor, target, details, ... })` tuottaa yhden rivin. Toimintomerkkijonot noudattavat `domain.verb` (tai `domain.verb.outcome`) -mallia. Vahvistettuja puun sisäisiä toimintotyyppejä ovat:

| Toiminta                             | Lähde                                                               |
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

Jokainen merkintä kaappaa `action`, `actor` (oletusarvo `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` ja `timestamp`. Herkät näppäimet (`apiKey`, `accessToken`, `refreshToken`, `password`, kaikki, jotka vastaavat `*token`/`*secret`/`*apikey` jne.) redusoidaan rekursiivisesti `"[redacted]"` :ksi ennen rivin kirjoittamista.

`api_key.auth.touch` rivit tallentavat onnistuneet API-avaimen metatiedot ja etsintälukemat (GET/HEAD), jotka eivät koskaan saavuta pyyntölokia: mikä avain, milloin ja normalisoitu polku, yhdistetty ja rajattu 1 000 riviin. Näppäimet `noLog` llä ja ympäristöavaimella ohitetaan. Soittajan IP-osoite ja käyttäjäagentti lisätään vain, kun `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED`-ominaisuuden lippu on päällä (oletusarvoisesti pois päältä).

### MCP työkalukutsut (`mcp_tool_audit`)

Jokainen MCP-työkalukutsu kirjoittaa rivin `open-sse/mcp-server/audit.ts` kautta. Kaavio ( `src/lib/db/migrations/002_mcp_a2a_tables.sql`:stä):

| Sarake           | Huomautuksia                                   |
| ---------------- | ---------------------------------------------- |
| `id`             | automaattinen lisäys                           |
| `tool_name`      | MCP työkalun tunniste                          |
| `input_hash`     | syötteen sha256 (ei tallennettua hyötykuormaa) |
| `output_summary` | lyhyt, katkaistu yhteenveto                    |
| `duration_ms`    | seinä aika                                     |
| `api_key_id`     | soittaja (nullable)                            |
| `success`        | `1` / `0`                                      |
| `error_code`     | päätteen virhekoodi epäonnistuessa             |
| `created_at`     | ISO aikaleima                                  |

### Pyyntö-/käyttölokit

Nämä ovat operatiivista telemetriaa (ei pelkästään järjestelmänvalvojan tarkastusta), mutta niillä on sama säilytysputki:

- `usage_history` — pyyntökohtainen käyttökeräys
- `call_logs` — täydellinen pyyntökohtainen loki (rivirajoitusten mukaan, katso alla)
- `proxy_logs` — välityspalvelimen liikenneloki (rivirajoituksen mukaan)
- `request_detail_logs` — legacy yksityiskohtainen pyyntöloki (vielä karsittu, jos sellainen on)

## Tallennusskeema

`audit_log` luodaan tarvittaessa laiskasti `ensureAuditLogSchema()`-funktion ensimmäisellä käyttökerralla:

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

Indeksit luodaan sarakkeille `timestamp`, `action`, `actor`, `resource_type`,
`status` ja `request_id`. Vanhoista tietokannoista puuttuvat sarakkeet lisätään
tarvittaessa `ALTER TABLE` -komennolla.

## Säilytys ja puhdistus

Lokin säilyttämisen ja rivirajojen ympäristöohjaimet ovat:

| Env var                     | Oletus   | Koskee                                           |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | Rivikorkki `call_logs`                           |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | Rivikorkki `proxy_logs`                          |

Käynnistys ja ajoitettu käyttöhistorian siivous käyttävät molemmat `retention.usageHistory`, jota laajennetaan tarvittaessa kattamaan aktiivisen käyttörajan ikkunat. Jos käynnistyspassi ei pysty lukemaan kyseistä käytäntöä, se ohittaa käyttöhistorian poistamisen.

`cleanupExpiredLogs()` suorittaa säilytyspassin. Se ajoitetaan palvelimen käynnistyksen jälkeen `src/instrumentation-node.ts` stä odottamatta, joten käynnistys ei odota suuren vanhentuneen `usage_history` ruuhkan keräämistä ja poistamista. Passi suoritetaan taustalla yhden UTC päivän per lauseke ja tuottaa päivien välillä (jokainen päivä kooste ja poisto suoritetaan silti synkronisesti SQLite ssä), ja ajoitettu säilytyspassi sarjoitetaan sen takana päällekkäisyyden sijaan. Jokainen ajo kirjaa lokiin `compliance.cleanup`-tarkastustapahtuman taulukkokohtaisilla poistomäärillä, ja käyttöhistorian passi kirjaa yhden edistymisrivin poistettua päivää kohden. Välityspalvelimen lokin leikkaus on jaksotettu (`BATCH_SIZE = 5000`) pitkien kirjoituslukkien välttämiseksi. Vanhentuneet `call_logs` rivit ja `call_logs` korkin ylittävät rivit poistetaan 500 kerrallaan. Passi antaa periksi tapahtumasilmukalle kunkin erän jälkeen, joten pyynnöt toimitetaan välillä.

Manuaalinen pyyntöhistorian puhdistaminen on erillään säilyttämisestä. Pyyntölokit-sivu kutsuu `POST /api/settings/purge-request-history`, joka poistaa `call_logs`, vanhan `request_detail_logs` ja paikalliset pyyntöartefaktit `${DATA_DIR}/call_logs/`.

Oletusarvot määritellään muodossa `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` Opt-Out (per API avain)

API -näppäimet voidaan merkitä, jotta niiden alavirran puheluliikennettä ei kirjata lokiin. Lippu asuu `api_keys` taulukossa (`no_log INTEGER DEFAULT 0`) ja on peilattu muistissa olevaan joukkoon hot-path-hakuja varten.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Auttajat (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — vaihtaa muistissa olevan merkinnän
- `isNoLog(apiKeyId)` — tarkistettu pyyntöpolulla; palaa 30 s välimuistiin `api_keys.no_log` stä
- `NO_LOG_API_KEY_IDS` (env, pilkuilla erotettu) — esiladattu muistiin käynnistyksen yhteydessä; hyödyllinen, kun et voi vaihtaa saraketta suoraan

Hallinnolliset tarkastustapahtumat (sisäänkirjautuminen, palveluntarjoajan muutokset, MCP työkalukutsut jne.) ovat** ei** `noLog` vaikuttaa — vain pyyntökohtainen liikenteen kirjaus on poistettu käytöstä.

### Pyyntökohtainen opt-out (`x-omniroute-no-log`)

Asiakas voi valita yksittäisen päättelypyynnön hyötykuorman pysyvyydestä luomatta omaa avainta. Lähetä pyynnöstä `x-omniroute-no-log: true` (myös `1` ja `yes` hyväksytään, kirjainkoolla ei ole merkitystä). Se koskee jokaista chat-perhereittiä, joka kulkee chat-käsittelijän läpi: keskustelun päättymiset, vastaukset, viestit, täydennykset ja Gemini-yhteensopiva polku. Puhelulokin riville kirjoitetaan edelleen sen aikaleima, malli, toimittaja, tila, kesto ja merkkien määrä, mutta `request_body`, `response_body`, pyyntöjen yhteenvedot ja liukuhihnan artefaktit jätetään pois.

Otsikko on ORed avainlipulla: no-log-avain pysyy ei-log-tilassa otsikosta riippumatta, eikä otsikko voi ottaa uudelleen käyttöön no-log-avaimen kirjaamista. Otsikko poistetaan ennen kuin pyyntö välitetään eteenpäin.

Tämä otsikko tekee** ei** poista Muistin purkaminen tai semanttinen välimuisti käytöstä. Lähetä `x-omniroute-no-memory: true` ja `x-omniroute-no-cache: true` sen rinnalla, kun pyyntö ei saa säilyttää sisältöä myöskään näissä alijärjestelmissä.

## REST API

| Päätepiste                  | Menetelmä | Kuvaus                                                          | Tod         |
| --------------------------- | --------- | --------------------------------------------------------------- | ----------- |
| `/api/compliance/audit-log` | `GET`     | Sivutetut järjestelmänvalvojan tarkastusmerkinnät suodattimilla | hallinta    |
| `/api/mcp/audit`            | `GET`     | Sivutetut MCP-työkalun tarkastusmerkinnät                       | (avoin-sse) |
| `/api/mcp/audit/stats`      | `GET`     | Kootut MCP-tarkastustilastot                                    | (avoin-sse) |

CSV-vientipäätepistettä ei toimiteta tänään. —-vienti kojelaudalta tai tee kysely suoraan SQLite tietokannasta.

### `/api/compliance/audit-log` kysellään

Tuetut kyselyparametrit (kaikki valinnaiset, kaikki käyttävät `LIKE %value%` hakua tekstisuodattimissa):

- `action`, `actor`, `target`, `resourceType` (tai `resource_type`), `status`, `requestId` (tai `request_id`)
- `from` / `since`, `to` / `until` — ISO aikaleimat tai pelkkä päivämäärä (`YYYY-MM-DD`). Pelkästään päivämäärä alkaa keskiyöllä UTC muodoissa `from` / `since` ja sisältää koko päivän UTC, `to` / `until`
- `limit` (oletus `50`, min `1`, max `500`)
- `offset` (oletus `0`, max `10_000`)

Vastaus on JSON taulukko. Sivutuksen metatiedot palautetaan otsikoissa: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Hallintapaneeli

Hallintapaneeli näyttää auditointitiedot osoitteessa **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Sivulla on kaksi välilehteä:

- **Vaatimustenmukaisuus** (`ComplianceTab.tsx`) — järjestelmänvalvojan auditointitapahtumat
  päätepisteestä `/api/compliance/audit-log`. Suodatus tapahtumatyypin, vakavuuden (info / warning
  / critical, johdettu toiminnosta ja tilasta) ja päivämäärävälin mukaan. Vakavuus
  lasketaan asiakaspuolella toiminto- ja tilamerkkijonoista.
- **MCP** (`McpAuditTab.tsx`) — MCP-työkalujen auditointitiedot päätepisteestä `/api/mcp/audit`;
  suodatus työkalun nimen ja onnistumisen/epäonnistumisen mukaan.

Molemmat välilehdet käyttävät sivutusta, jonka sivukoot ovat `50` (vaatimustenmukaisuus) ja `25` (MCP).

## Palveluntarjoajan tunnistetietojen apufunktiot

`src/lib/compliance/providerAudit.ts` sisältää tietojen muotoilun apufunktiot, joita
palveluntarjoajien hallintareitit käyttävät luodessaan tunnistetietotapahtumia:

- `summarizeProviderConnectionForAudit(connection)` — poistaa kentät `apiKey`,
  `accessToken`, `refreshToken`, `idToken` ja
  `providerSpecificData.consoleApiKey` ennen kuin yhteyden tilannevedos
  kirjoitetaan `details`-kenttään.
- `getProviderAuditTarget(connection)` — muodostaa vakaan
  `"<provider>:<name|id>"`-merkkijonon `target`-kenttää varten.
- `extractProviderWarnings(...payloads)` — etsii palveluntarjoajien vastauksista
  käytäntö- ja turvallisuusvaroituksia (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) ja
  palauttaa enintään 5 osumaa, joista kukin lyhennetään 400 merkkiin.

## Parhaat käytännöt

- Merkitse henkilötietoja (oikeudellisia, lääketieteellisiä jne.) käsittelevät API-avaimet asetuksella `noLog: true`.
- Säädä arvoja `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` säilytyskäytäntösi
  mukaisiksi. Seitsemän päivän oletusarvot ovat varovaisia.
- Vie auditointitaulu alustan ulkopuolelle (`sqlite3 dump`) vaatimustenmukaisuusohjelmasi
  edellyttämän aikataulun mukaisesti — sisäänrakennettua arkistointia ei ole.
- Seuraa tapahtumien `auth.login.failed` ja `auth.login.locked` määriä
  raakaa voimaa käyttävien hyökkäysten havaitsemiseksi.
- Kun lisäät uusia järjestelmänvalvojan päätepisteitä, kutsu funktiota `logAuditEvent({ ... })` käyttäen vakaata
  `domain.verb.outcome`-toimintomerkkijonoa ja välitä pyynnön konteksti funktion
  `getAuditRequestContext(request)` kautta, jotta IP-osoite ja `requestId` tallennetaan
  automaattisesti.

## Katso myös

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — henkilötietojen peittäminen, prompt-injektio
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — MCP-työkaluluettelo ja käyttöoikeusalueet
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — täydellinen ympäristömuuttujien viite
- Lähdekoodi: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
