# Database Schema & Operations Guide (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/DATABASE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/DATABASE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/DATABASE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/DATABASE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/DATABASE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/DATABASE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/DATABASE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/DATABASE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/DATABASE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/DATABASE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/DATABASE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/DATABASE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/DATABASE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/DATABASE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/DATABASE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/DATABASE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/DATABASE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/DATABASE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/DATABASE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/DATABASE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/DATABASE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/DATABASE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/DATABASE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/DATABASE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/DATABASE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/DATABASE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/DATABASE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/DATABASE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/DATABASE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/DATABASE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/DATABASE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/DATABASE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/DATABASE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/DATABASE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/DATABASE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/DATABASE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/DATABASE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/DATABASE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/DATABASE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/DATABASE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/DATABASE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/DATABASE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/DATABASE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/DATABASE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/DATABASE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/DATABASE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/DATABASE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/DATABASE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/DATABASE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/DATABASE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/DATABASE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/DATABASE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/DATABASE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/DATABASE_GUIDE.md)

---

> **TL;DR** : OmniRoute käyttää**SQLite WAL-päiväkirjauksella** sen päämyymälänä**AES-256-GCM** levossa oleva salaus herkille kentille. Tämä opas kattaa skeeman, siirrot, backup/recovery ja toiminnalliset runbookit.

**Lähteet:**

- `src/lib/db/core.ts` — singleton + SCHEMA_SQL (perustaulukot)
- `src/lib/db/migrationRunner.ts` —-versioidut siirrot
- `src/lib/db/migrations/` — versioidut SQL tiedostot
- `src/lib/db/encryption.ts` — salausapulaiset
- `src/lib/db/backup.ts` — varmuuskopio export/import
- `src/lib/db/healthCheck.ts` — terveysdiagnostiikka

---

## Miksi SQLite?

OmniRoute valitsi SQLiten PostgreSQL:n/MySQL:n sijaan useista syistä:

| Tekijä               | SQLite                                          | PostgreSQL                                                   |
| -------------------- | ----------------------------------------------- | ------------------------------------------------------------ |
| **Käyttöönotto**     | Upotettu — ei erillistä palvelinta              | Edellyttää palvelimen määritystä                             |
| **Salaus**           | Sovelluskerroksessa (AES-256-GCM)               | Sisäänrakennettu TDE                                         |
| **Suorituskyky**     | Nopeampi pienillä ja keskisuurilla työkuormilla | Parempi erittäin suurilla samanaikaisilla kirjoituskuormilla |
| **Samanaikaisuus**   | WAL-tila mahdollistaa samanaikaiset luvut       | Täysi MVCC                                                   |
| **Varmuuskopiointi** | Yhden tiedoston kopio                           | `pg_dump` tai tiedostojärjestelmän tilannevedos              |
| **Käyttötapaus**     | Käyttäjäkohtainen asennus, upotettu             | Monen vuokralaisen SaaS                                      |

**Yhden käyttäjän yhden instanssin** käyttöönotossa (OmniRouten ensisijainen käyttötapaus) SQLite on yksinkertaisempi ja nopeampi.

### WAL-lokikirjaus

`core.ts` avaa tietokannan **WAL (Write-Ahead Logging) -tilassa**:

```ts
// src/lib/db/core.ts
db.pragma("journal_mode = WAL");
db.pragma("busy_timeout = 2000");
db.pragma("synchronous = NORMAL");
db.pragma(`cache_size = -${DEFAULT_DATABASE_SETTINGS.optimization.cacheSize}`);
```

WAL mahdollistaa **samanaikaiset lukutoiminnot** kirjoitusten aikana — tämä on tärkeää hallintapaneelille, joka tekee kyselyitä samalla, kun pyyntöjä tallennetaan.

Välimuistin oletuskoko on **65 536 KiB (64 MiB)**. SQLite tulkitsee negatiivisen
`cache_size`-arvon likimääräiseksi ylärajaksi kibitavuina ja varaa sivuja tarpeen mukaan.
**Asetukset > Järjestelmä ja tallennustila > Välimuistin koko** hyväksyy kokonaislukuarvot väliltä **1–
1 000 000 KiB**; asetuksen tallentaminen ottaa sen käyttöön aktiivisessa tietokantayhteydessä,
ja OmniRoute palauttaa pysyvästi tallennetun arvon käynnistyksen yhteydessä.

---

## Tietokannan sijainti

SQLite-tiedosto tallennetaan seuraavaan sijaintiin:

| Käyttöjärjestelmä | Polku                                                               |
| ----------------- | ------------------------------------------------------------------- |
| Linux             | `~/.omniroute/storage.sqlite`                                       |
| macOS             | `~/.omniroute/storage.sqlite`                                       |
| Windows           | `%USERPROFILE%\.omniroute\storage.sqlite`                           |
| Docker            | `/app/data/storage.sqlite` (määritettävissä muuttujalla `DATA_DIR`) |

Liitännäistiedostot:

- `storage.sqlite-wal` — ennakkokirjausloki
- `storage.sqlite-shm` — jaetun muistin tiedosto
- `call_logs/` — pyyntöjen hyötykuorma-artefaktit (jos käytössä)

**Sijainnin ohittaminen:**

```bash
DATA_DIR=/custom/path omniroute
```

---

## Domain Module Architecture

OmniRoute tietokantakoodi asuu `src/lib/db/`:n huipputason TypeScript moduuleissa. Jokainen verkkotunnusmoduuli:

- Omistaa yhden tai useamman tietyn taulukon
- Vie kirjoitetut CRUD-funktiot
- Älä koskaan kosketa toisen moduulin pöytiä
- Käyttää `getDbInstance()` :ta `core.ts` päästäkseen DB

### Huipputason DB-moduulit

Alla on näyte ydinmoduuleista; katso täydellinen luettelo `src/lib/db/`-hakemistosta:

| Moduuli                 | Taulukot                                                       | Vastuullisuus                                                                |
| ----------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `providers.ts`          | `provider_connections`                                         | OAuth/API-avaintoimittajan rekisteröinti ja valtuustiedot                    |
| `models.ts`             | `key_value` (mallitiedot)                                      | Mallin määritelmät, ominaisuudet, hinnoittelu                                |
| `combos.ts`             | `combos`                                                       | Yhdistelmäreititysasetukset ja tilaus                                        |
| `apiKeys.ts`            | `api_keys`                                                     | API-avaimen elinkaari, kaukoputket, kiintiöiden seuranta                     |
| `settings.ts`           | `key_value`, `api_keys`, `combos`                              | Järjestelmän kokoonpano ja jaettu KV-kauppa                                  |
| `backup.ts`             | —                                                              | Varmuuskopioi export/import toiminnot                                        |
| `proxies.ts`            | `proxy_registry`, `proxy_assignments`, `provider_connections`  | Välityspalvelimen asetukset ja reitityssäännöt                               |
| `prompts.ts`            | `prompt_templates`                                             | Uudelleenkäytettävät kehotemallit, versiointi                                |
| `webhooks.ts`           | `webhooks`                                                     | Tapahtumapohjaiset webhook-tilaukset ja lokit                                |
| `detailedLogs.ts`       | `request_detail_logs`                                          | Pyyntökohtainen tarkastusloki (valinnainen, suuri määrä)                     |
| `domainState.ts`        | `domain_*`                                                     | Verkkotunnusbudjetit, katkaisijat, lukitukset, varaketjut, kustannushistoria |
| `registeredKeys.ts`     | `registered_keys`, `account_key_limits`, `provider_key_limits` | Sallittujen luetteloon lisätyt API-näppäimet MCP/A2A                         |
| `quotaSnapshots.ts`     | `quota_snapshots`                                              | Historiallinen kiintiön käyttö                                               |
| `modelComboMappings.ts` | `model_combo_mappings`                                         | Yhdistä mallit yhdistelmäoletusasetuksiin                                    |
| `cliToolState.ts`       | `cli_tool_state`                                               | CLI-spesifinen pysyvä tila                                                   |
| `encryption.ts`         | —                                                              | Apulaiset encrypting/decrypting kentille                                     |
| `readCache.ts`          | —                                                              | Muistissa oleva välimuisti raskaalle lukukäytölle                            |
| `secrets.ts`            | `key_value` (salatut merkinnät)                                | Salattu salainen tallennustila                                               |
| `stateReset.ts`         | —                                                              | Wipe/reset DB-tila testausta varten                                          |
| `contextHandoffs.ts`    | `context_handoffs`                                             | Istunnon konteksti agentin kanavanvaihdolle                                  |
| `usage*.ts`             | `usage_history`, `call_logs`, `proxy_logs`                     | Käytön seuranta                                                              |
| `compression*.ts`       | `compression_settings`, `compression_combos`                   | Pakkausasetukset                                                             |

### Moduulien rajat

Arkkitehtoninen perussääntö:** moduulit eivät pääse suoraan toistensa taulukoihin** . Jos haluat käsitellä toisen moduulin tietoja, tuo funktio kyseisestä moduulista.

```ts
// ❌ WRONG: direct SQL from another module
db.prepare("SELECT * FROM provider_connections").all();

// ✅ RIGHT: use the providers module function
import { listProviders } from "@/lib/db/providers";
const providers = await listProviders();
```

Tätä sääntöä valvoo koodin tarkistus — ei ole staattista tarkistusta, mutta rikkomukset merkitään.

---

## Peruskaavio

`core.ts` määrittelee perustaulukot `SCHEMA_SQL` :ssä ja luo ne, kun se avaa tietokannan ennen siirtojen suorittamista. Siirto `001_initial_schema.sql` kirjataan siksi jo sovelletuksi.

### Ydintaulukot

| Taulukko                   | Tarkoitus                                  | Avainsarakkeet                                                          |
| -------------------------- | ------------------------------------------ | ----------------------------------------------------------------------- |
| `provider_connections`     | Palveluntarjoajan tunnistetiedot (salattu) | `id`, `provider`, `auth_type`, `api_key`, `is_active`                   |
| `provider_nodes`           | Palveluntarjoajan solmun reititystiedot    | `id`, `type`, `name`, `base_url`, `created_at`                          |
| `key_value`                | Yleinen KV myymälä                         | `namespace`, `key`, `value`                                             |
| `combos`                   | Reitityksen yhdistelmämääritykset          | `id`, `name`, `data`, `sort_order`                                      |
| `api_keys`                 | API avaimet yhdyskäytävää varten           | `id`, `name`, `key`, `machine_id`, `allowed_models`                     |
| `db_meta`                  | Tietokannan metatiedot                     | `key`, `value`                                                          |
| `usage_history`            | Pyydä käyttötiedot                         | `id`, `provider`, `model`, `tokens_input`, `tokens_output`, `timestamp` |
| `call_logs`                | Pyydä kuormia ja vastauksia                | `id`, `timestamp`, `status`, `model`, `provider`, `latency_ms`          |
| `proxy_logs`               | Välityspalvelinpyyntölokit                 | `id`, `timestamp`, `proxy_type`, `status`, `provider`                   |
| `domain_fallback_chains`   | Mallista toimittajaan -ketjut              | `model`, `chain`                                                        |
| `domain_budgets`           | Verkkotunnuskohtaiset kulutusbudjetit      | `api_key_id`, `daily_limit_usd`, `warning_threshold`, `reset_interval`  |
| `domain_budget_reset_logs` | Budjetin nollaushistoria                   | `id`, `api_key_id`, `reset_interval`, `previous_spend`, `reset_at`      |
| `domain_cost_history`      | Verkkotunnuskohtainen kustannusseuranta    | `id`, `api_key_id`, `cost`, `timestamp`                                 |
| `domain_lockout_state`     | Verkkotunnuksen korkorajoituksen tila      | `identifier`, `attempts`, `locked_until`                                |
| `domain_circuit_breakers`  | Katkaisijan tila toimialueittain           | `name`, `state`, `failure_count`, `last_failure_time`                   |
| `semantic_cache`           | LLM vastausvälimuisti                      | `id`, `signature`, `model`, `prompt_hash`, `response`                   |
| `quota_snapshots`          | Historiallisia kiintiöiden tilannekuvia    | `id`, `provider`, `connection_id`, `window_key`, `remaining_percentage` |
| `key_templates`            | API-avainmallit                            | `id`, `name`, `revision`, `schema_version`, `policy`                    |

### Lisätaulukot (lisätty myöhemmissä siirroissa)

Myöhemmät siirrot lisäävät taulukoita, kuten:

- `cli_tool_state` (siirto 011) — CLI työkalun tila
- `mcp_*` taulukot — MCP palvelimen tarkastus
- `a2a_*` taulukot — A2A-tehtävän tila
- `usage_*` taulukot —-käytön seuranta
- `plugin_*` tables —-laajennusjärjestelmä
- `skill_executions` — taitojen suoritushistoria
- `memory_*` taulukot — muistijärjestelmä
- `compression_*`-taulukot —-pakkausjärjestelmä
- `webhook_*` tables — webhook toimitusloki
- `acp_*` tables — Agent Client Protocol
- `oneproxy_*` tables — 1proxy marketplace
- `proxy_assignments` — välityspalvelimen laajuuden sidokset
- `detailed_call_artifacts` — puhelulokin artefaktien metatiedot
- `quota_alert_history` — kiintiöhälytysten tarkastus
- `command_code_auth_sessions` — Komentokoodi OAuth istunnot

Täydellinen luettelo pöydistä on `src/lib/db/migrations/` kielellä.

---

## Muuttoliikkeet

OmniRoute käyttää** versioidut, idempotentit siirrot** `src/lib/db/migrations/` ssä. Jokainen siirto on yksi SQL tiedosto. Kaksi nimeämismuotoa on rinnakkain; `_omniroute_migrations` ssä tallennettu versio on numeerinen etuliite.

### Siirron nimeäminen

| Muoto                                              | Esimerkki                            | Käytetään                                                                                                                                                       |
| -------------------------------------------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NNN_description.sql` (täsmälleen 3 numeroa)       | `241_seen_models.sql`                | Vanha sarja `001`–`241`. Jäädytetty, kun aikaleimamuoto laskeutui (`240` ja `241` yhdistettiin juuri ennen sitä): mikään uusi tiedosto ei saa järjestysnumeroa. |
| `YYYYMMDDHHMMSS_description.sql` (14 numeroa, UTC) | `20261113120000_add_usage_index.sql` | Jokainen siirto, joka on luotu 2026-11-13 alkaen.                                                                                                               |

Miksi muutos: peräkkäisillä numeroilla rinnakkainen PRs valitsi saman seuraavan numeron ja kaikki paitsi yksi piti numeroida uudelleen ennen yhdistämistä. UTC -aikaleima antaa jokaiselle PR lle oman versionsa.

Aikaleimamuodon säännöt (suorittaa `npm run check:migration-numbering`, jaettu generaattorin kanssa `scripts/check/lib/migrationNaming.mjs`:ssä):

- Aikaleima on todellinen UTC päivämäärä ja -aika, aikaisintaan `20261113000000` ja enintään 10 minuuttia tulevaisuudessa.
- Kuvaus on pieni `snake_case` joka alkaa kirjaimella (`a-z`, `0-9`, yksi `_` sanojen välissä), enintään 80 merkkiä.
- Kaksi tiedostoa, joilla on sama aikaleima, ovat kaksoiskappaleita.
- No-gap-sääntö koskee vain vanhoja sarjoja: jokaisen luvun välillä `001` - `241` on oltava olemassa, paitsi tunnetut aukot `026`, `055` ja `121`. `241` (tai minkä tahansa vanhan tiedoston) poistaminen epäonnistuu portissa. `001` ja `241` ta ei voi koskaan lisätä `KNOWN_GAPS` sallittujen luetteloon. Aikaleimatut tiedostot eivät koskaan luo aukkoa.
- Jokaisen `src/lib/db/migrations/` merkinnän on oltava tavallinen tiedosto, jolla on kelvollinen pienillä kirjaimilla kirjoitettu `.sql` nimi. Hakemisto, symlink, `.SQL` tai `.sql.bak` -tiedosto, piilotettu tiedosto tai nimi, jossa on välilyönti, rikkoo portin, koska juoksija ohittaa sen hiljaa tai kaatuu käynnistyksen yhteydessä.

**Ota tilaus käyttöön.** Runner lajittelee etuliitteen numeerisen arvon mukaan, ei tekstin mukaan: ensin vanhat `001`–`241` -tiedostot, sitten aikaleimatut tiedostot aikaleimajärjestyksessä, sitten kaikki `OMNIROUTE_EXTRA_MIGRATIONS_DIRS` llä rekisteröidyt nimiavaroidut hakemistot (versiot kuten `ee-001`). Odottava siirto on mikä tahansa tiedosto, jonka versio ei ole `_omniroute_migrations`-muodossa, joten siirto vanhemmasta haarasta, joka sulautuu uudemman jälkeen, koskee edelleen olemassa olevia tietokantoja.

**Aikaleima on luomisjärjestys, ei yhdistämisjärjestys.** Jos siirtosi riippuu taulukosta tai sarakkeesta, joka on luotu siirrolla a** uudempi** aikaleima (esimerkiksi toisesta PR, joka yhdistettiin ensin), uusi tietokanta ajaisi sinun ensin ja epäonnistuu. Kun PR on vielä auki, luo tiedostonimi uudelleen `npm run db:new-migration` llä, jotta se saa uudemman aikaleiman, tai tee siitä itsenäinen. `npm run test:migrations:fresh` käyttää jokaista siirtoa tyhjään tietokantaan ja ottaa tämän kiinni.

### Yhdistettyä siirtoa ei koskaan poisteta tai nimetä uudelleen

Kun siirtotiedosto on julkaisuhaarassa tai `main` ssa, se on jo ajettu homologi- ja kehittäjätietokannassa, VPS asennuksissa ja Enterprise-synkronointissa. Siitä eteenpäin:

- **Älä koskaan poista sitä.** Tuoreet asennukset menettäisivät mallinsa, kun taas päivitetyt tietokannat säilyttävät sen.
- **Älä koskaan nimeä sitä uudelleen.** `_omniroute_migrations` :n versio ei enää vastaisi tiedostoa, joten jokainen tietokanta, joka on jo käyttänyt sitä, ajaisi sen uudelleen. Ei-idempotentti SQL kopioi sitten tiedot tai pysäyttää käynnistyksen.
- **Tarvitsetko erilaisen kaavan?** Luo uusi siirto `npm run db:new-migration` avulla.

Uudelleennimeäminen on turvallista vain tiedostolle, jota ei ole vielä yhdistetty, mihin portin vihjeet viittaavat. Julkaisutunniste ei muuta tässä mitään: jokainen `release/v*` haaran työntö julkaisee Docker `:next` -kuvan ja toimii homologilla, VPS asennuksilla ja Enterprise-synkronoinnissa, joten yhdistetty siirto on suoritettu oikeissa tietokannoista ennen `vX.Y.Z` tunnisteen olemassaoloa. Portti epäonnistuu jokaisessa perustiedoston poistamisessa, olipa se merkitty tai ei.

- **Yhdistetyn siirron palauttaminen.** Tiedoston poistava `git revert` rikkoo portin. Säilytä tiedosto ja kumoa sen skeema uudessa siirrossa: `npm run db:new-migration -- <description>`, `DROP TABLE IF EXISTS`, `DROP INDEX IF EXISTS` ja niin edelleen. Päivitetyt ja tuoreet tietokannat päättyvät sitten samaan skeemaan.
- **Yksi hyväksytty uudelleennimi: yhteensopivuusmerkintä ja identtinen sisältö.** Jos yhdistetyn tiedoston on siirrettävä (esimerkiksi kahdella yhdistetyllä tiedostolla on yhteinen aikaleima ja juoksija pysähtyy versiotörmäyksessä), nimeä myöhempi tiedosto uudelleen koskematta sen SQL ja lisää `{ fromVersion, fromName, toVersion, toName }` `RENAMED_MIGRATION_COMPATIBILITY` :hen `src/lib/db/migrationRunner/constants.ts`. Vanhaa versiota käyttävien tietokantojen `_omniroute_migrations` rivi siirretään sen sijaan, että tiedosto suoritettaisiin uudelleen. Portti varoittaa tällaisesta nimeämisestä ja suorittaa sille aina kommutoinnin tarkistuksen, oli uusi aikaleima mikä tahansa: tuoreet asennukset käyttävät tiedostoa uudessa paikassa, päivitetyt tietokannat eivät, joten valitse uusi aikaleima läheltä vanhaa. Portti epäonnistuu uudelleennimeämisessä, jos sisältö muuttuu (skeeman muutos tapahtuu edelleen uudessa siirrossa) tai jos merkinnän kohdetiedosto ei ole levyllä.
- **Älä koskaan nimeä uudelleen saman aikaleiman sisällä.** Uudelleennimi, joka säilyttää aikaleiman ja muuttaa vain kuvauksen, epäonnistuu portissa, merkinnällä tai ilman. Kun merkintä, jonka `toVersion` on yhtä kuin sen `fromVersion`, juoksija poistaa vanhan `_omniroute_migrations` rivin ja käyttää tiedostoa uudelleen jokaisessa tietokannassa, jossa se on jo suoritettu. Ilman merkintää juoksija seuraa vain versiota: se ohittaa tiedoston kyseisissä tietokannoissa (uusi sisältö ei koskaan toimi siellä) ja kirjaa uudelleen numerointivirheen jokaisessa käynnistyksessä. Käytä toista aikaleimaa ja yhteensopivuusmerkintää tai säilytä nimi.
- **Portti tarkistaa, ettei uudelleennimettyä tiedostoa suoriteta uudelleen.** Jokaisen katetun uudelleennimeämisen kohdalla portti välittää uuden tiedostonimen kommutointitarkistukseen `--must-not-apply`-toiminnolla. Tarkistus käynnistää päivitetyn tietokannan oikealla juoksijalla, ja jos juoksija käyttää kyseistä tiedostoa uudelleen (esimerkiksi koska merkinnällä on väärä versio tai nimi tai koska portin tekstin jäsentäjä lukee `constants.ts` eri tavalla kuin TypeScript), portti epäonnistuu `migration renomeada rodaria de novo` kanssa ja pyytää sinua tarkistamaan merkinnän vanhat ja uudet versiot ja nimet.

### Mitä portti vastustaa tukikohtaa

Kun vetopyyntö ja yhdistämisjono suoritetaan, `npm run check:migration-numbering` vertaa levyllä olevaa `src/lib/db/migrations/` samaan perushaaran hakemistoon. Kanta on tässä järjestyksessä: `--base-latest-tag`, `--base <ref>`, `MIGRATION_BASE_REF` muuttuja tai, kun `GITHUB_EVENT_NAME` on `pull_request`, `pull_request_target` tai `merge_group`, yhdistämistoimituksen ensimmäinen vanhempi, tapahtuman hyötykuorman `merge_group.base_sha` tai `git merge-base HEAD origin/$GITHUB_BASE_REF`. Vetopyynnössä tai yhdistämisjonossa, jossa ei ole selvitettävää kantaa, portti epäonnistuu. CI ulkopuolella ilman `--base` se tulostaa `comparação com a base: pulada (sem --base)` ja ohittaa nämä säännöt.

`--base-latest-tag` vertaa uusimpaan julkaisutunnisteeseen (`vX.Y.Z` semver-järjestyksessä; jälkiliitteitä, kuten yöpaitaa, ei lasketa), joka on `HEAD`:n historiassa, samoilla säännöillä kuin `--base`. Release-Green (`scripts/quality/validate-release-green.mjs`) suorittaa portin tällä tavalla, koska push- ja ajoitetuilla ajoilla ei ole vetopyyntöpohjaa ja yhdistäminen voi laskeutua ilman uutta CI ajoa. Ilman julkaisutunnistetta historiassa portti epäonnistuu; suorita `git fetch --tags` (in CI, `actions/checkout` ja `fetch-depth: 0` tuo tunnisteet).

| Muutos vetopyyntöön                                                                                                            | Tulos                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kantaessa oleva tiedosto nimetään uudelleen `RENAMED_MIGRATION_COMPATIBILITY` -merkinnällä                                     | **Varoitus** jos sisältö on identtinen ja kommutaatiotarkistus suoritetaan uudesta aikaleimasta riippumatta; se epäonnistuu, jos uusi sijainti muuttaa lopullista skeemaa (kumoa uudelleennimeäminen tai valitse toinen uusi aikaleima, jossa se liikkuu) tai jos juoksija käyttäisi uudelleennimettyä tiedostoa uudelleen päivitetyssä tietokannassa.** Epäonnistui** jos sisältö muuttuu. |
| Pohjalla oleva tiedosto nimetään uudelleen siten, että sen aikaleima säilyy (vain kuvaus muuttuu)                              | **Epäonnistui** , merkinnällä tai ilman: juoksija käyttäisi sitä uudelleen (merkinnän kanssa) tai ohitti sen version mukaan (ilman yhtä). Käytä toista aikaleimaa ja yhteensopivuusmerkintää tai säilytä nimi.                                                                                                                                                                              |
| Kantaessa oleva tiedosto poistetaan tai nimetään uudelleen ilman merkintää                                                     | **Epäonnistui** , onko tiedosto julkaisutunnisteessa vai ei. Kumoa se palauttamalla tiedosto komennolla `git checkout <base> -- src/lib/db/migrations/<file>`; Jos haluat palauttaa sen skeeman, lisää uusi siirto komennolla `DROP ... IF EXISTS`.                                                                                                                                         |
| Pohjassa olevalla tiedostolla on erilainen sisältö                                                                             | **Varoitus** ( `::warning` -merkintä GitHub toiminnoissa), ja kommutaatiotarkistus suoritetaan. Se epäonnistuu, jos muokkaus muuttaa lopullista skeemaa, koska päivitetyt tietokannat eivät käytä muokattua tiedostoa uudelleen: aseta muutos uuteen siirtoon. Vaaraton muokkaus (kommentti, `IF NOT EXISTS`) vain varoittaa.                                                               |
| Aikaleimattu tiedosto lisätään aikaleimalla, joka ei ole uudempi kuin tukiaseman uusin                                         | Suorittaa kommutaatiotarkistuksen, joka kuvataan alla.                                                                                                                                                                                                                                                                                                                                      |
| Vanhan muotoinen `NNN_` tiedosto lisätään numerolla tukiaseman uusimman vanhan muodon tiedoston alle                           | **Epäonnistui** , vaikka `KNOWN_GAPS` muokattaisiin samassa vetopyynnössä: vanha sarja on jäädytetty, luo siirto komennolla `npm run db:new-migration`. Vanhan muotoiset tiedostot, jotka ylittävät tukiaseman uusimman tiedoston ( `release/v*` - `main` -vetopyyntö) hyväksytään.                                                                                                         |
| Epäjärjestyksessä oleva, muokattu tai uudelleen nimetty tiedosto sisältää `INSERT`, `UPDATE`, `DELETE` tai `REPLACE` -lauseita | **Varoitus** : kommutaatiotarkistus ei vertaa tietoja, joten tarkista, muuttaako päivitettyjen ja uusien tietokantojen järjestys tulosta.                                                                                                                                                                                                                                                   |

Yksi kommutaatiotarkistuksen ajo kattaa epäkunnossa olevat, muokatut ja uudelleennimetyt tiedostot yhdessä.

Kommutaatiotarkistus (`scripts/check/migration-commutation.ts`) rakentaa kaksi väliaikaista tietokantaa, joissa on todellinen asennuspolku: an** päivitetty** yksi (käynnistetään perussiirtojen avulla, sitten käynnistetään uudelleen samasta tiedostosta, jossa on vetopyynnön siirrot) ja** tuoretta** yksi (yksi käynnistys vetopyynnön siirroilla). Se vertaa tuloksena saatuja skeemoja: taulukoita ja sarakkeita (ohitamatta sarakejärjestystä), UNIQUE / PRIMARY KEY ja FOREIGN KEY -rajoituksia, kunkin taulukon normalisoitua `CREATE TABLE` tekstiä (joka kattaa CHECK rajoitukset, lajittelut, luodut sarakkeet ja taulukkovaihtoehdot), indeksit, triggerit ja näkymät. Rivitietoja ei verrata. Jos ne täsmäävät, portti tulostaa, että tiedosto on epäkunnossa, mutta kulkee ja kulkee. Jos ne eroavat, portti epäonnistuu eron ja vihjeen kanssa: jos tiedosto on epäjärjestyksessä, luo sen nimi uudelleen komennolla `npm run db:new-migration`, mikä on turvallista, koska tiedostoa ei ole vielä yhdistetty; palauta muokatun perustiedoston perussisältö ja aseta muutos uuteen siirtoon; Jos tiedosto on nimetty uudelleen, kumoa uudelleennimeäminen tai valitse toinen uusi aikaleima, jossa se liikkuu, älä koskaan käytä samaa aikaleimaa toisella nimellä. Jos itse tarkistusta ei voida suorittaa, portti epäonnistuu CI ssä ja varoittaa vain paikallisesti. Muokatun perustiedoston päivitetty tietokanta on rakennettu kyseisen tiedoston perussisällön perusteella, ja toinen käynnistys ohittaa sen, koska sen versio on jo tallennettu. Uudelleen nimetylle tiedostolle päivitetty tietokanta rakennetaan vanhalla nimellä, ja toinen käynnistys siirtää sen `_omniroute_migrations` rivin yhteensopivuusmerkinnän läpi sen sijaan, että se suoritettaisiin uudelleen. portti välittää uuden nimen `--must-not-apply`, joten tarkistus epäonnistuu, jos toinen käynnistys käyttää sitä. Jos vetopyynnön siirto epäonnistuu päivitetyssä polussa, eli jokaisen perussiirron jälkeen (riippumatta siitä, epäonnistuuko se myös uudessa asennuksessa), portti ilmoittaa `migration do PR não aplica` ja pyytää sinua korjaamaan SQL tukiaseman nykyiseen skeemaan; jos tiedosto on riippuvainen toisesta vetopyynnön siirrosta, jossa on myöhempi aikaleima, luo sen nimi uudelleen komennolla `npm run db:new-migration`.

Jos haluat suorittaa saman vertailun paikallisesti, anna kanta suoraan, esimerkiksi `npm run check:migration-numbering -- --base origin/<base-branch>` tai `npm run check:migration-numbering -- --base-latest-tag` verrataksesi uusimpaan versioon.

### Avoimen PR:n `NNN` migroinnin muuntaminen

Ennen kytkintä avattu vetopyyntö voi silti sisältää peräkkäisen tiedoston, kuten `242_add_widgets.sql`. Vanhat luvut `241` yläpuolella hylätään, joten muunna ne ennen yhdistämistä:

1. **Nimeä tiedosto uudelleen generaattorilla ja säilytä kuvaus.** Suorita `npm run db:new-migration -- <same description>` saadaksesi uuden nimen, siirrä SQL siihen ja poista vanha `NNN_` tiedosto. Kuvauksen tulee pysyä samana: alla oleva yhteensopivuusmerkintä vastaa sitä.
2. **Lisää yhteensopivuusmerkintä, jos pysyvä tietokanta suoritti vanhan numeron.** Jos jokin säilytettävä tietokanta (homologi, VPS, avustajan oma asennus) suoritti PR n koontiversion `NNN_` tiedoston kanssa, lisää `{ fromVersion: "<NNN>", fromName: "<description>", toVersion: "<YYYYMMDDHHMMSS>", toName: "<description>" }` `RENAMED_MIGRATION_COMPATIBILITY` :n `src/lib/db/migrationRunner/constants.ts` hen. Tämä on** vaaditaan `237` :stä `241`** : nämä paikat sisältävät nyt kanoniset `237_usage_history_calculated_cost.sql`, `238_codex_connection_fences.sql`, `239_call_logs_pending_detail_index.sql`, `240_provider_node_custom_json_config.sql` ja `241_seen_models.sql`, ja ilman merkintää tällainen tietokanta ohittaa kanonisen siirron ikuisesti ja suorittaa muunnetun uudelleen. Se toimii myös tyhjänä jäävässä paikassa, kuten `242`, kun kohde on aikaleima. Jos olet epävarma, lisää merkintä. Mihin lisäät sen taulukkoon, sillä ei ole väliä: kun merkinnän kohdepaikassa on edelleen rivi, josta toinen merkintä siirtyy pois (esimerkiksi `237` pitää PR riviä, kun vanhempi `usage_history_calculated_cost` rivi odottaa siirtymistä `237`:iin), juoksija antaa kyseisen merkinnän odottaa, kunnes paikka vapautuu. Vain todellinen ristiriita, kuten korttipaikka, jossa rivi ei liiku, tai kaksi paikkaa, jotka vaihtavat paikkaa, pysäyttää käynnistyksen `Cannot reconcile ...`-merkillä.
3. **Pidä SQL idempotenttina** (`CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `INSERT OR IGNORE`), koska muunnettu siirto saattaa kohdata tietokannan, jossa sen skeema on jo olemassa.
4. **Siirrä versioavaimella varustettuja erikoistapauksia.** Jos PR lisäsi vanhalle numerolleen kirjainkoon `isSchemaAlreadyApplied()` (`src/lib/db/migrationRunner.ts`) tai `OPTIONAL_FTS5_MIGRATION_VERSIONS` (`src/lib/db/migrationRunner/constants.ts`), vaihda avain uuteen aikaleimaan.

`tests/unit/db/codex-fence-migration-rename.test.ts` on toimiva esimerkki uudelleennimetyn siirron testistä.

### Takaisin sivukonttoriin ennen vaihtoa

Älä koskaan poimi tai siirrä `YYYYMMDDHHMMSS_` tiedostoa haaraan, joka on ennen vaihtoa (esimerkiksi vanhempi `release/v*` haara). Siellä juoksija lajittelee tiedostojen nimet tekstiksi, joten aikaleimattu tiedosto juoksisi `201_` ja `202_` välillä tuoreessa tietokannassa, eikä vanha portti ymmärrä 14-numeroisia etuliitteitä. Kirjoita tällaiseen haaraan muutos tämän haaran omaksi seuraavaksi `NNN_` -tiedostoksi idempotent, joten se on no-op, kun aikaleimattu versio saapuu myöhemmin.

### Kuinka muuttoliikkeet kulkevat

Käynnistettäessä `migrationRunner.ts`:

1. Luo `_omniroute_migrations` taulukon, jos sitä ei ole olemassa
2. Kyselyt jo tehdyistä siirroista
3. Ottaa kaikki uudet siirrot käyttöön järjestyksessä, kukin tapahtumassa
4. Tallentaa jokaisen sovelletun siirron aikaleimalla

```ts
// src/lib/db/migrationRunner.ts (simplified)
export async function runMigrations(db: SqliteDatabase, migrationsDir: string) {
  const applied = getAppliedMigrations(db);
  const available = readMigrationFiles(migrationsDir);

  for (const migration of available) {
    if (applied.includes(migration.id)) continue;
    db.transaction(() => {
      db.exec(migration.sql);
      recordAppliedMigration(db, migration.id);
    })();
  }
}
```

### Idempotenssi

Muuttoliikkeet täytyy olla** idempotentti** — suorittamisen kahdesti pitäisi olla no-op:

```sql
-- 004_proxy_registry.sql
CREATE TABLE IF NOT EXISTS proxy_registry (
  id TEXT PRIMARY KEY,
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  ...
);
```

Käytä lauseita `IF NOT EXISTS`, `IF EXISTS` ja `OR IGNORE` / `OR REPLACE` runsaasti.

### Uuden siirron lisääminen

1. **Luo tiedosto generaattorilla** : `npm run db:new-migration -- <description>` (esimerkiksi `npm run db:new-migration -- add combo priority`). Se kirjoittaa `src/lib/db/migrations/<YYYYMMDDHHMMSS>_<description>.sql` nykyisellä UTC -ajalla ja kommentin otsikolla, siirtyy sekunnin eteenpäin, jos aikaleima otetaan, eikä koskaan korvaa tiedostoa. Älä valitse numeroa käsin.
2. **Käytä turvallista DDL** : `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `ALTER TABLE ... ADD COLUMN`
3. **Täytä tiedot huolellisesti** : käytä `UPDATE ... WHERE ...` olemassa olevien rivien käsittelyyn
4. **Tarkista järjestys ja nimeäminen** : `npm run test:migrations:fresh` (kaikki siirrot tyhjässä tietokannassa) ja `npm run check:migration-numbering`. Huskyn pre-commit hook suorittaa `check:migration-numbering` yksinään, kun toimitus vaihettaa tiedoston `src/lib/db/migrations/` alle, joten käsin valittu tai huonosti muotoiltu nimi (esimerkiksi `242_x.sql`) epäonnistuu paikallisessa vahvistuksessa samalla viestillä, jonka CI tulostaa. Koukku tarkistaa nimet, kaksoiskappaleet ja vain jäädytetyt `001`–`241` sarjat; vertailu PR -pohjaan (poistetut, uudelleennimetyt tai epäjärjestyksessä siirrot) toimii edelleen CI ssä
5. **Testaa kopiota** : älä koskaan suorita testaamattomia siirtoja tuotannossa
6. **Myös koodista luotu taulukko tarvitsee siirron** : jos moduuli myös luo taulukon laiskasti (`CREATE TABLE IF NOT EXISTS`, pidetään itsekorjauspoluna), siirron on luotava se samalla DDL llä. Muuten puhdas asennus ja päivitetty asennus päätyvät erilaisiin skeemoihin riippuen siitä, suoritettiinko kyseinen koodipolku. `tests/unit/db/lazy-table-migration-guard.test.ts` skannaa `src/` ja `open-sse/` ja epäonnistuu laiskalla `CREATE` llä ilman siirtoa (#20557). Esimerkki: `src/lib/db/migrations/20261118120853_compression_run_telemetry.sql`.

Esimerkki:

```sql
-- 20261113120000_add_combo_priority.sql
ALTER TABLE combos ADD COLUMN priority INTEGER DEFAULT 100;
UPDATE combos SET priority = 100 WHERE priority IS NULL;
CREATE INDEX IF NOT EXISTS idx_combos_priority ON combos(priority);
```

> **Taaksepäin yhteensopimattomat muutokset** (esim. sarakkeiden pudottaminen) ovat hankalia. OmniRoute tukeeko NOT — alentamista, kun siirto on otettu käyttöön, skeeman muutos on pysyvä. Suunnittele sen mukaan.

---

## Salaus lepotilassa

Arkaluonteiset kentät (API -avaimet, OAuth tunnukset, yhteysmerkkijonot) salataan levossa käyttämällä**AES-256-GCM** .

### Miten se toimii

```ts
// src/lib/db/encryption.ts (simplified)
const key = deriveKeyFromPassphrase(passphrase, salt);
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
const authTag = cipher.getAuthTag();
return { encrypted, iv, authTag };
```

### Missä sitä käytetään

- `provider_connections.api_key` — salattu sovellustasolla
- `provider_connections.access_token`, `refresh_token`, `id_token` — salattu sovellustasolla
- `key_value` -merkinnät, joissa `namespace = "secrets"` — on salattu sovellustasolla
- `proxy_registry.password` — salattu sovellustasolla
- `webhooks.secret` — salattu sovellustasolla (avain, jolla webhook-allekirjoitus tehdään)

Välityspalvelimen salasanat ja webhook-salaisuudet salataan, kun ne tallennetaan `STORAGE_ENCRYPTION_KEY` asetuksella. Ennen avaimen asettamista tallennettuja rivejä ei kirjoiteta uudelleen käynnistyksen yhteydessä: ne pysyvät selkoteksteinä, kunnes niitä muokataan ja tallennetaan uudelleen, ja ne jatkavat toimintaansa sillä välin. Jos haluat salata vanhan rivin, avaa välityspalvelin tai webhook hallintapaneelissa ja tallenna se uudelleen.

### Salausavain

Salausavain on johdettu a** tunnuslause** (asetettu kautta `STORAGE_ENCRYPTION_KEY` env var) ja a** suolaa** (tallennettu DB). Molempia vaaditaan tietojen salauksen purkamiseen.

```bash
# Generate a secure passphrase
openssl rand -hex 32

# Set in .env
STORAGE_ENCRYPTION_KEY=<your-key>
```

> **Kriittinen** : Salausavaimen menettäminen tarkoittaa pääsyn menettämistä kaikkiin salattuihin tietoihin.** Varmuuskopioi avain erikseen tietokannasta** .

### Mikä on NOT -salattu

Suorituskykysyistä seuraavat tiedot tallennetaan tavallisena tekstinä:

- Palveluntarjoajan näyttönimet
- Mallin määritelmät (jo julkisia)
- Reitityssäännöt
- Käyttötiedot (ei PII)

---

## Salauksen huomioitavat seikat (v3.8.16+)

OmniRoute käsittelee kahta salausmenetelmää läpinäkyvästi **`migrateLegacyEncryptedString()`**-funktion avulla:

- **Vanha** (ennen versiota v3.5.0): XOR-pohjainen ”salaus” (ei oikeaa kryptografiaa)
- **Nykyinen**: AES-256-GCM asianmukaisella alustusvektorilla (IV) ja todennustunnisteella

Siirtoapufunktio tunnistaa vanhan muodon ja salaa tiedot uudelleen uudella menetelmällä ensimmäisellä lukukerralla. Näin vanhan tietokannan voi päivittää menettämättä tunnistetietoja.

---

## Lukuvälimuisti

Usein luettaville tiedoille (mallit, palveluntarjoajat, asetukset) `readCache.ts` tarjoaa **muistissa olevan välimuistin**:

```ts
// Tallennetaan välimuistiin käynnistyksen yhteydessä, mitätöidään kirjoitettaessa
const providers = await getCachedProviders(); // Nopea, muistissa
const fresh = await listProviders(); // Hidas, käyttää tietokantaa
```

| Välimuistiin tallennettu entiteetti | Välimuistiavain | TTL                |
| ----------------------------------- | --------------- | ------------------ |
| `models`                            | `models:v1`     | Kirjoitukseen asti |
| `provider_connections`              | `providers:v1`  | Kirjoitukseen asti |
| `settings`                          | `settings:v1`   | Kirjoitukseen asti |
| `combos`                            | `combos:v1`     | Kirjoitukseen asti |

Välimuisti mitätöidään aina, kun vastaavaan tauluun kirjoitetaan.

---

## Varmuuskopiointi ja palautus

### Manuaalinen varmuuskopiointi

```bash
# Use the CLI to create a local backup
omniroute backup create --name pre-migration

# Or via the API
curl -X PUT http://localhost:20128/api/db-backups \
  -H "Authorization: Bearer $MANAGEMENT_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "pre-migration"}'
```

Varmuuskopiotiedosto sisältää:

- Kaikki DB taulukot (sarjoitettu JSON:ksi)
- Puhelulokin artefaktit (base64-encoded, valinnainen)
- Asetukset + secrets (salattu)
- Plugin määritys

### Palauttaa

```bash
# Via CLI
omniroute restore pre-migration

# Via API
curl -X POST http://localhost:20128/api/db-backups \
  -H "Cookie: auth_token=$DASHBOARD_SESSION" \
  -H "Content-Type: application/json" \
  -d '{"backupId": "db_2026-12-31T12-00-00-000Z_manual.sqlite"}'
```

> **Varoitus** : Restore korvaa koko DB n. Pysäytä asiakkaat ja muut tätä tietohakemistoa käyttävät prosessit, mukaan lukien valmiustilan esiintymät, ennen kuin aloitat palautuksen tai SQLite varmuuskopion tuonnin. Pidä nämä prosessit pysäytettyinä, kunnes toiminto on valmis.

Online-palautus (`POST /api/db-backups`) ja SQLite-tuonti (`POST /api/db-backups/import`) palauttavat HTTP 409:n, jos ne havaitsevat toisen yhteyden käyttämällä natiivia SQLite tietokantaa WAL tilassa (kirjoitusloki). Tämä on paras tarkistus, ei yksinomainen lukko tiedoston korvaamiseen. Se voi ohittaa prosessin, joka on avannut tiedoston, mutta ei ole suorittanut ensimmäistä SQL-käskyään, tai prosessin, joka avaa tiedoston viimeisen tarkistuksen jälkeen. Se ei ole käytettävissä muille kuin WAL-tiedostoille tai `sql.js` ohjaimelle. Onnistunut palautus tai tuonti ei ole todiste muiden prosessien pysäyttämisestä.

### Automaattiset varmuuskopiot

```bash
# Enable automated daily backups via CLI
omniroute backup auto enable --cron "0 2 * * *" --retention 7
```

Aikataulun suorittaa palvelinpuolella taustatyö, joka rastittaa 30 sekunnin välein (oletus) ja arvioi cron-lausekkeen paikallista palvelinaikaa vasten.

| Muuttuva                                    | Oletus  | Kuvaus                                                                                                                  |
| ------------------------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_BACKUP_SCHEDULE_JOB_INTERVAL_MS` | `30000` | Tikkausväli ms (min `5000`). Sen on oltava alle 60 s, jotta se laskeutuu luotettavasti vastaavan cron-minuutin sisällä. |

### SQLite Hot Backup

Suoran DB varmuuskopiointi ilman seisokkiaikaa:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".backup /backups/omniroute-hot.db"
```

Tämä käyttää SQLite online-varmuuskopiota API — safe ajaakseen OmniRoute ollessa käynnissä.

---

## Suorituskyvyn viritys

### WAL tila

WAL on oletuksena käytössä. Harkitse suuria kirjoitustöitä:

```sql
PRAGMA wal_autocheckpoint = 1000;  -- Checkpoint every 1000 pages
```

OmniRoute ei aseta `journal_size_limit`. Tarkistuspiste siirtää WAL-kehykset päätiedostoon, mutta WAL tiedosto säilyttää suurimman varatun koonsa. `OMNIROUTE_WAL_GUARD_MAX_MB`-suoja vain varoittaa ja suorittaa `wal_checkpoint(RESTART)`, jonka se ohittaa, kun terveystarkastus, `VACUUM` tai lukutyöntekijä on avannut tiedoston; se ei ole levyn kokoinen kansi.

### Indeksit

Suorituskyvyn keskeiset indeksit (automaattisesti luotu siirroilla):

- `idx_models_provider` — mallihakuja palveluntarjoajan mukaan
- `idx_combo_targets_combo_id` — combo kohdelaajennus
- `idx_usage_history_api_key_timestamp` — n käyttöanalytiikka
- `idx_quota_snapshots_api_key_window` —-kiintiön seuranta
- `idx_call_logs_timestamp` — puhelulokikyselyt

Lisää uusi hakemisto luomalla siirto:

```sql
-- 023_add_my_index.sql
CREATE INDEX IF NOT EXISTS idx_my_table_my_column ON my_table(my_column);
```

### Muistikartoitettu I/O

Erittäin suurille tietokannoille (> 10GB) muistikartoitusta voidaan säätää SQLite pragman kautta:

```sql
-- Set via SQLite pragma (adjust in core.ts or runtime)
PRAGMA mmap_size = 268435456;  -- 256MB
```

### Tiivistys

Pitkäaikaiset OmniRoute esiintymät hyötyvät satunnaisesta `VACUUM`:stä:

```bash
sqlite3 ~/.omniroute/storage.sqlite "VACUUM;"
```

Suorita kuukausittain vähäliikenteen ikkunoiden aikana. (WAL-tila vähentää tarvetta, mutta ei poista sitä.)

Palvelin käyttää myös `VACUUM` itse, tallennussivun aikataulussa tai sen painikkeesta (`src/lib/db/vacuumScheduler.ts`). Täysi `VACUUM` suoritetaan lapsiprosessissa, joten pyynnöt ja `/healthz` toimivat edelleen, mutta SQLite pitää kirjoituslukon, kunnes se päättyy:** kirjoitukset epäonnistuvat sillä välin** , mukaan lukien käyttöhistoria, pyyntölokit ja asetukset. Sen takia:

- Päivitetyt tunnistetiedot, tunnuksen rajan käyttö, budjettikulut ja tilin jäähtyminen tai viimeinen virhe tallennetaan, kun `VACUUM` päättyy. Siihen asti raja ei laske tätä käyttöä, ja tiliä, joka hylkäsi yhden pyynnön, voidaan yrittää uudelleen seuraavalla kerralla.
- Avainkohtaiset USD rajat lukevat käyttöhistorian. Sen kirjoitusta yritetään uudelleen noin 30 sekuntia ja sitten ne hylätään, joten suurin osa pidemmän `VACUUM` n käytöstä ei koskaan laske niitä.
- Tilin tai API avaimen viimeistä käyttökertaa, istunnon affiniteettinastaa ja istunnossa käytettyä yhdistelmämallia ei tallenneta, joten round-robin voi valita saman tilin uudelleen.
- `401` jälkeen pyyntö odottaa jopa 30 sekuntia `VACUUM` ennen kuin se yrittää seuraavaa tiliä.
- Pyyntö, jolla on yksinoikeussopimus, epäonnistuu, koska vuokrasopimusta ei voida tarkistaa.
- OAuth-päivityksiä viivästetään `VACUUM` aikana, koska jotkut palveluntarjoajat hyväksyvät jokaisen päivitystunnisteen vain kerran ja uutta ei voitu tallentaa. Tiliä, jonka käyttöoikeus vanhenee tällä välin, ei voi käyttää ennen kuin `VACUUM` päättyy.
- `VACUUM` pysähtyy 24 tunnin kuluttua. SQLite hylkää sitten osittaisen uudelleenmuodostuksen.
- Tietokannassa, jossa on 128 MiB tai enemmän, aikataulu ei koskaan aloita täyttä `VACUUM`. Se kirjaa varoituksen ja jättää pyynnön odottamaan. Käynnistä se Tallennus-sivulta hiljaisessa ikkunassa tai suorita se offline-tilassa palvelimen ollessa pysäytettynä, jolloin kirjoitus ei katoa. Sivu pyytää ensin vahvistusta.
- Tietokanta, joka on jo `auto_vacuum = INCREMENTAL`, johon ei ole tallennettu muuta tilaa, ei tarvitse täyttä `VACUUM`:tä; aikataulu ottaa takaisin rajoitetun erän sivuja missä tahansa koossa.
- Toisen `auto_vacuum`-tilan tallentaminen ei rakenna tiedostoa uudelleen. Muutos tallennetaan ja otetaan käyttöön seuraavalla täydellä `VACUUM` llä; siihen asti Tallennus-sivulla näkyy tila, jota tiedosto edelleen käyttää. Suuren tietokannan muuntaminen offline-tilaan:

  ```bash
  sqlite3 ~/.omniroute/storage.sqlite "PRAGMA auto_vacuum = INCREMENTAL; VACUUM;"
  ```

- Uusi sivukoko otetaan käyttöön tallentaessa vain alle 128 MiB.

Salli noin kaksi kertaa tietokannan koon vapaata levytilaa SQLite väliaikaiselle kopiolle ja WAL lle.

---

## Terveystarkastus

`src/lib/db/healthCheck.ts` tarjoaa** DB-tason terveysdiagnostiikka** :

Molemmat verbit vaativat todennuksen (`401` muuten). vain `GET`-diagnoosit; `POST` suorittaa saman tarkistuksen, kun `autoRepair` on käytössä.

```bash
GET  /api/db/health   # diagnose
POST /api/db/health   # diagnose + repair
```

Vastaus on `runDbHealthCheck()` :n (`src/lib/db/healthCheck.ts`) tuottama `DbHealthCheckResult` :

```json
{
  "isHealthy": false,
  "issues": [
    {
      "type": "broken_reference",
      "table": "domain_budgets",
      "description": "Domain budgets referenced API keys that no longer exist.",
      "count": 2
    }
  ],
  "repairedCount": 0,
  "backupCreated": false,
  "autoRepair": false,
  "checkedAt": "2026-08-18T09:00:00.000Z",
  "driver": { "name": "better-sqlite3", "degraded": false }
}
```

| Ala               | Merkitys                                                                                                                                      |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `isHealthy`       | `true`, kun `issues` on tyhjä. `driver` ei koskaan vaikuta siihen.                                                                            |
| `issues[].type`   | Yksi seuraavista: `integrity_check_failed`, `broken_reference`, `stale_snapshot`, `invalid_state`.                                            |
| `repairedCount`   | Rivit korjattu tämän ajon aikana; aina `0`, kun `autoRepair` on epätosi.                                                                      |
| `backupCreated`   | Onko varmuuskopio otettu ennen korjausta.                                                                                                     |
| `checkedAt`       | ISO aikaleima, jonka ajo ja sen kirjoittamat korjaushuomautukset jakavat.                                                                     |
| `driver.name`     | SQLite-ohjain, joka palvelee tarkistettua tietokantaa.                                                                                        |
| `driver.degraded` | `true`, kun tietokantatiedosto ei tue kirjoituksia pysyvästi — `sql.js` WASM-varaus (koko tiedoston pysyvyys) tai muistissa oleva tietokanta. |

`omniroute_db_health_check` MCP-työkalu palauttaa saman hyötykuorman.

Tarkistus suoritetaan myös käynnistyksen yhteydessä ja oletusarvoisesti 6 tunnin välein. `OMNIROUTE_DB_HEALTHCHECK_INTERVAL_MS` muuttaa väliä; `0` kytkee säännöllisen tarkistuksen pois päältä. Lukuun ottamatta käynnistystä tietokannassa, joka on alle 128 MiB, se toimii aliprosessina ja pysähtyy 30 minuutin kuluttua. `sql.js`-varatietokannassa ja muistissa olevilla tietokannoilla ei ole aliprosessia: siellä tarkistus estää palvelimen, eikä sillä ole aikarajoitusta. Minkä tahansa kokoinen `sql.js` tietokanta tarkistetaan ennen ensimmäistä pyyntöä, ellei `DB_HEALTHCHECK_STARTUP_DEFERRED_ENABLED` ole päällä. Loki näyttää alun, tietokannan koon, keston ja mahdolliset löydetyt ongelmat. Varmuuskopion palautus hylätään, kun tarkistus tai `VACUUM` on käynnissä.

Suorita `PRAGMA integrity_check` havaitaksesi korruptio:

```bash
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA integrity_check;"
# Should print: ok
```

Jos se palauttaa jotain muuta kuin `ok`,** lopeta tietokannan käyttö välittömästi** ja palauta varmuuskopiosta.

---

## Katastrofipalautus

### Skenaario 1: WAL tiedosto katosi

`-wal`-tiedosto puuttuu, mutta `-shm` ja main DB ovat ehjät:

```bash
# Recovers automatically on next open
omniroute
```

Jos SQLite ei voi palautua automaattisesti:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".recover" > recovered.sql
sqlite3 recovered.db < recovered.sql
mv recovered.db ~/.omniroute/storage.sqlite
```

### Skenaario 2: Pää DB-tiedosto vioittunut

Kun OmniRoute ei voi lukea `storage.sqlite`, se nimeää tiedoston uudelleen muotoon `storage.sqlite.probe-failed-<timestamp>`, lopettaa tietokannan avaamisen ja nimeää tiedoston virheessä. Mitään ei poisteta, eikä tyhjä tietokanta korvaa sitä.

Jos sinulla on varmuuskopio `omniroute backup create` tai `omniroute backup auto enable` llä, pysäytä OmniRoute ja palauta se:

```bash
omniroute restore --list
omniroute restore <backup-id>
```

Muussa tapauksessa käytä jotain automaattisista kopioista, joita palvelin säilyttää `db_backups/`-tiedostossa. Virhe nimeää uusimman, joka avautuu ja jolla on tietoja. Kun OmniRoute on pysäytetty:

```bash
cd ~/.omniroute
rm -f storage.sqlite storage.sqlite-wal storage.sqlite-shm
cp db_backups/<copy-named-in-the-error> storage.sqlite
```

Säilytä `storage.sqlite.probe-failed-*` tiedosto, kunnes olet tarkistanut tietosi. Jos haluat aloittaa sen sijaan tyhjästä tietokannasta, siirrä tiedosto toiseen kansioon ja käynnistä OmniRoute.

`omniroute sync pull [outPath]` lataa vain täyden `.tar.gz`-arkiston käynnissä olevasta palvelimesta (`GET /api/db-backups/exportAll`, operaattorin tunnistetiedot vaaditaan); se ei palauta mitään.

### Skenaario 3: Salausavain kadonnut

**Palautuminen ei ole mahdollista** ilman avainta. Salattuja kenttiä ei voi lukea. Lisää kaikki palveluntarjoajat uudelleen manuaalisesti uusilla tunnistetiedoilla.

> **Lieventäminen** : Varmuuskopioi aina salausavain erikseen, mieluiten salasanan hallintaan tai KMS.

### Skenaario 4: Levy täynnä

SQLite palauttaa `SQLITE_FULL` virheet. Vapaa levytila, sitten:

```bash
# Checkpoint WAL to free up space
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA wal_checkpoint(TRUNCATE);"
```

---

## Yhteiset toiminnot

### Tarkista pöytä

```bash
sqlite3 ~/.omniroute/storage.sqlite "SELECT * FROM api_keys LIMIT 5;"
```

### Laske rivit kaikissa taulukoissa

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';
EOF
```

### Nollaa (pyyhi) kaikki tiedot

```bash
# Stop OmniRoute first
omniroute stop

# Delete the DB file, and any unreadable one kept as storage.sqlite.probe-failed-*
rm ~/.omniroute/storage.sqlite*

# Restart (will recreate empty DB)
omniroute
```

a** valikoiva** nollaa (säilytä palveluntarjoajat, pyyhi käyttö):

```bash
DELETE FROM usage_history WHERE timestamp < datetime('now', '-30 day');
DELETE FROM call_logs WHERE timestamp < datetime('now', '-30 day');
DELETE FROM proxy_logs WHERE timestamp < datetime('now', '-30 day');
```

### Vie yksittäinen taulukko

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
.mode csv
.output api_keys.csv
SELECT * FROM api_keys;
EOF
```

---

## Vianmääritys

### "Tietokanta on lukittu"

Toinen prosessi pitää kirjoituslukkoa. Voit joko:

- Odottaa toisen prosessin valmistumista (tarkista komennolla `lsof | grep storage.sqlite`)
- Lopettaa toisen prosessin
- Käynnistää OmniRouten uudelleen, jos ongelma jatkuu

### "Viiteavainrajoite epäonnistui"

Toimialuemoduuli rikkoo viite-eheyttä. Tarkista:

- Riippuvien taulujen orvot rivit
- Ketjutetut poistot, jotka eivät välittyneet
- Viimeaikainen migraatio, joka muutti viiteavainta

Etsi rikkomukset suorittamalla `PRAGMA foreign_key_check;`.

### "Muisti loppui"

SQLiten muistikartoitettu I/O ylittää käyttöjärjestelmän rajoituksen. Pienennä määrää SQLite-pragmalla:

```sql
PRAGMA mmap_size = 134217728;  -- 128MB 256MB:n sijaan
```

Tai poista käytöstä:

```sql
PRAGMA mmap_size = 0;
```

### "Migraatio epäonnistui kesken suorituksen"

Migraatio suoritettiin transaktiossa, joten sen olisi pitänyt palautua alkuperäiseen tilaan. Jos näin ei tapahtunut:

1. **Pysäytä OmniRoute** (estä uudet yritykset)
2. **Tarkista tietokannan tila** komennolla `sqlite3`
3. **Korjaa osittainen migraatio manuaalisesti**
4. **Käynnistä OmniRoute uudelleen** (migraatiota yritetään uudelleen)

Voit estää tämän testaamalla migraatiot aina ensin kopiolla.

---

## Katso myös

- [USAGE_QUOTA_GUIDE.md](../guides/USAGE_QUOTA_GUIDE.md) — n käyttötaulukot
- [MONITORING_GUIDE.md](./MONITORING_GUIDE.md) — terveydentilan seuranta
- [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md) — vapauttaa virtaus
- Lähde: `src/lib/db/`
