# Database Schema & Operations Guide (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/DATABASE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/DATABASE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/DATABASE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/DATABASE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/DATABASE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/DATABASE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/DATABASE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/DATABASE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/DATABASE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/DATABASE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/DATABASE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/DATABASE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/DATABASE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/DATABASE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/DATABASE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/DATABASE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/DATABASE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/DATABASE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/DATABASE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/DATABASE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/DATABASE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/DATABASE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/DATABASE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/DATABASE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/DATABASE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/DATABASE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/DATABASE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/DATABASE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/DATABASE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/DATABASE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/DATABASE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/DATABASE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/DATABASE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/DATABASE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/DATABASE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/DATABASE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/DATABASE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/DATABASE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/DATABASE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/DATABASE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/DATABASE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/DATABASE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/DATABASE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/DATABASE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/DATABASE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/DATABASE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/DATABASE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/DATABASE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/DATABASE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/DATABASE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/DATABASE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/DATABASE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/DATABASE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/DATABASE_GUIDE.md)

---

> **TL;DR** : OmniRoute bruker**SQLite med WAL journalføring** som sin primære butikk, med**AES-256-GCM** kryptering i hvile for sensitive felt. Denne veiledningen dekker skjema, migreringer, backup/recovery og operasjonelle runbooks.

**Kilder:**

- `src/lib/db/core.ts` — singleton + SCHEMA_SQL (grunntabeller)
- `src/lib/db/migrationRunner.ts` — versjonerte migrasjoner
- `src/lib/db/migrations/` — versjonerte SQL-filer
- `src/lib/db/encryption.ts` — krypteringshjelpere
- `src/lib/db/backup.ts` — backup export/import
- `src/lib/db/healthCheck.ts` — helsediagnostikk

---

## Hvorfor SQLite?

OmniRoute valgte SQLite fremfor PostgreSQL/MySQL av flere grunner:

| Faktor                  | SQLite                                     | PostgreSQL                                    |
| ----------------------- | ------------------------------------------ | --------------------------------------------- |
| **Distribusjon**        | Innebygd — ingen separat server            | Krever serveroppsett                          |
| **Kryptering**          | Applikasjonslag (AES-256-GCM)              | Innebygd TDE                                  |
| **Ytelse**              | Raskere for små/mellomstore arbeidsmengder | Bedre for svært mange samtidige skrivinger    |
| **Samtidighet**         | WAL-modus tillater samtidige lesinger      | Full MVCC                                     |
| **Sikkerhetskopiering** | Kopiering av én enkelt fil                 | `pg_dump` eller øyeblikksbilde av filsystemet |
| **Bruksområde**         | Installasjon per bruker, innebygd          | SaaS med flere leietakere                     |

For distribusjoner med **én bruker og én instans** (det primære bruksområdet for OmniRoute) er SQLite enklere og raskere.

### WAL-journalføring

`core.ts` åpner databasen i **WAL-modus (Write-Ahead Logging)**:

```ts
// src/lib/db/core.ts
db.pragma("journal_mode = WAL");
db.pragma("busy_timeout = 2000");
db.pragma("synchronous = NORMAL");
db.pragma(`cache_size = -${DEFAULT_DATABASE_SETTINGS.optimization.cacheSize}`);
```

WAL tillater **samtidige lesinger** under skriving — noe som er viktig for kontrollpanelet, som utfører spørringer mens forespørsler registreres.

Standard bufferstørrelse er **65 536 KiB (64 MiB)**. SQLite tolker en negativ
`cache_size` som en omtrentlig øvre grense i KiB og tildeler sider etter behov.
**Innstillinger > System og lagring > Bufferstørrelse** godtar heltallsverdier fra **1 til
1 000 000 KiB**. Når innstillingen lagres, brukes den på den aktive databasetilkoblingen,
og OmniRoute gjenoppretter den lagrede verdien ved oppstart.

---

## Databaseplassering

SQLite-filen lagres på:

| Operativsystem | Bane                                                         |
| -------------- | ------------------------------------------------------------ |
| Linux          | `~/.omniroute/storage.sqlite`                                |
| macOS          | `~/.omniroute/storage.sqlite`                                |
| Windows        | `%USERPROFILE%\.omniroute\storage.sqlite`                    |
| Docker         | `/app/data/storage.sqlite` (kan konfigureres via `DATA_DIR`) |

Tilhørende filer:

- `storage.sqlite-wal` — logg for forhåndsskriving
- `storage.sqlite-shm` — delt minnefil
- `call_logs/` — artefakter for forespørselsnyttelaster (hvis aktivert)

**Overstyr plasseringen:**

```bash
DATA_DIR=/custom/path omniroute
```

---

## Domenemodularkitektur

OmniRoute databasekode lever i TypeScript-moduler på toppnivå i `src/lib/db/`. Hver domenemodul:

- Eier ett eller flere spesifikke bord
- Eksporterer skrevne CRUD funksjoner
- Rør aldri en annen moduls bord
- Bruker `getDbInstance()` fra `core.ts` for å få tilgang til DB

### Toppnivå DB-moduler

Nedenfor er et utvalg av kjernemoduler; se `src/lib/db/` katalogen for den komplette listen:

| Modul                   | Tabeller                                                       | Ansvar                                                                       |
| ----------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `providers.ts`          | `provider_connections`                                         | OAuth/API nøkkelleverandørs registrering og legitimasjon                     |
| `models.ts`             | `key_value` (modelldata)                                       | Modelldefinisjoner, muligheter, prissetting                                  |
| `combos.ts`             | `combos`                                                       | Combo routing konfigurasjoner og bestilling                                  |
| `apiKeys.ts`            | `api_keys`                                                     | API nøkkel livssyklus, omfang, kvotesporing                                  |
| `settings.ts`           | `key_value`, `api_keys`, `combos`                              | Systemkonfigurasjon og delt KV butikk                                        |
| `backup.ts`             | —                                                              | Sikkerhetskopier export/import-operasjoner                                   |
| `proxies.ts`            | `proxy_registry`, `proxy_assignments`, `provider_connections`  | Proxy-konfigurasjoner og rutingsregler                                       |
| `prompts.ts`            | `prompt_templates`                                             | Gjenbrukbare spørsmålsmaler, versjonskontroll                                |
| `webhooks.ts`           | `webhooks`                                                     | Hendelsesdrevne webhook-abonnementer og logger                               |
| `detailedLogs.ts`       | `request_detail_logs`                                          | Revisjonslogging per forespørsel (valgfritt, høyt volum)                     |
| `domainState.ts`        | `domain_*`                                                     | Domenebudsjetter, effektbrytere, lockouter, reservekjeder, kostnadshistorikk |
| `registeredKeys.ts`     | `registered_keys`, `account_key_limits`, `provider_key_limits` | Hvitelistede API-nøkler for MCP/A2A                                          |
| `quotaSnapshots.ts`     | `quota_snapshots`                                              | Historisk kvotebruk                                                          |
| `modelComboMappings.ts` | `model_combo_mappings`                                         | Tilordne modeller til kombinasjonsstandarder                                 |
| `cliToolState.ts`       | `cli_tool_state`                                               | CLI-spesifikk vedvarende tilstand                                            |
| `encryption.ts`         | —                                                              | Hjelpere for encrypting/decrypting felt                                      |
| `readCache.ts`          | —                                                              | In-memory cache for lesetunge operasjoner                                    |
| `secrets.ts`            | `key_value` (krypterte oppføringer)                            | Kryptert hemmelig lagring                                                    |
| `stateReset.ts`         | —                                                              | Wipe/reset DB tilstand for testing                                           |
| `contextHandoffs.ts`    | `context_handoffs`                                             | Øktkontekst for agentoverlevering                                            |
| `usage*.ts`             | `usage_history`, `call_logs`, `proxy_logs`                     | Brukssporing                                                                 |
| `compression*.ts`       | `compression_settings`, `compression_combos`                   | Komprimeringskonfigurasjon                                                   |

### Modulgrenser

En kjerne arkitektonisk regel:** moduler har ikke direkte tilgang til hverandres tabeller** . For å jobbe med en annen moduls data, importer funksjonen fra den modulen.

```ts
// ❌ WRONG: direct SQL from another module
db.prepare("SELECT * FROM provider_connections").all();

// ✅ RIGHT: use the providers module function
import { listProviders } from "@/lib/db/providers";
const providers = await listProviders();
```

Denne regelen håndheves av kodegjennomgang — det er ingen statisk sjekk, men brudd er flagget.

---

## Grunnskjema

`core.ts` definerer basistabellene i `SCHEMA_SQL` og oppretter dem når den åpner databasen, før migreringene kjøres. Migrering `001_initial_schema.sql` er derfor registrert som allerede brukt.

### Kjernetabeller

| Bord                       | Hensikt                              | Nøkkelkolonner                                                          |
| -------------------------- | ------------------------------------ | ----------------------------------------------------------------------- |
| `provider_connections`     | Leverandørlegitimasjon (kryptert)    | `id`, `provider`, `auth_type`, `api_key`, `is_active`                   |
| `provider_nodes`           | Informasjon om leverandørnoderuting  | `id`, `type`, `name`, `base_url`, `created_at`                          |
| `key_value`                | Generell KV-butikk                   | `namespace`, `key`, `value`                                             |
| `combos`                   | Ruting combo definisjoner            | `id`, `name`, `data`, `sort_order`                                      |
| `api_keys`                 | API-nøkler for gatewayen             | `id`, `name`, `key`, `machine_id`, `allowed_models`                     |
| `db_meta`                  | Database metadata                    | `key`, `value`                                                          |
| `usage_history`            | Be om bruksoppføringer               | `id`, `provider`, `model`, `tokens_input`, `tokens_output`, `timestamp` |
| `call_logs`                | Be om nyttelast og svar              | `id`, `timestamp`, `status`, `model`, `provider`, `latency_ms`          |
| `proxy_logs`               | Logger for proxy-forespørsel         | `id`, `timestamp`, `proxy_type`, `status`, `provider`                   |
| `domain_fallback_chains`   | Modell-til-leverandør-kjeder         | `model`, `chain`                                                        |
| `domain_budgets`           | Utgiftsbudsjetter per domene         | `api_key_id`, `daily_limit_usd`, `warning_threshold`, `reset_interval`  |
| `domain_budget_reset_logs` | Logg for tilbakestilling av budsjett | `id`, `api_key_id`, `reset_interval`, `previous_spend`, `reset_at`      |
| `domain_cost_history`      | Kostnadssporing per domene           | `id`, `api_key_id`, `cost`, `timestamp`                                 |
| `domain_lockout_state`     | Domenehastighetsgrensetilstand       | `identifier`, `attempts`, `locked_until`                                |
| `domain_circuit_breakers`  | Strømbrytertilstand per domene       | `name`, `state`, `failure_count`, `last_failure_time`                   |
| `semantic_cache`           | LLM svarbuffer                       | `id`, `signature`, `model`, `prompt_hash`, `response`                   |
| `quota_snapshots`          | Historiske kvoteøyeblikksbilder      | `id`, `provider`, `connection_id`, `window_key`, `remaining_percentage` |
| `key_templates`            | API nøkkel maler                     | `id`, `name`, `revision`, `schema_version`, `policy`                    |

### Ytterligere tabeller (lagt til ved senere migreringer)

Etterfølgende migreringer legger til tabeller som:

- `cli_tool_state` (migrering 011) — CLI verktøytilstand
- `mcp_*` tabeller — MCP server revisjon
- `a2a_*` tabeller — A2A-oppgavetilstand
- `usage_*` tabeller —-brukssporing
- `plugin_*` tabeller — plugin system
- `skill_executions` — ferdighetsutførelseshistorie
- `memory_*` tabeller — minnesystem
- `compression_*` tabeller —-komprimeringssystem
- `webhook_*` tabeller — webhook leveringslogg
- `acp_*` tabeller — Agent Client Protocol
- `oneproxy_*` tabeller — 1proxy markedsplass
- `proxy_assignments` — proxy scope bindinger
- `detailed_call_artifacts` — anropslogg artefakter metadata
- `quota_alert_history` — kvotevarslingsrevisjon
- `command_code_auth_sessions` — Kommandokode OAuth økter

Den fullstendige listen over tabeller er i `src/lib/db/migrations/`.

---

## Migrasjoner

OmniRoute bruker** versjonerte, idempotente migrasjoner** i `src/lib/db/migrations/`. Hver migrering er en enkelt SQL fil. To navneformater eksisterer side om side; versjonen registrert i `_omniroute_migrations` er det numeriske prefikset.

### Navngivning av migrasjon

| Format                                           | Eksempel                             | Brukes til                                                                                                                                                 |
| ------------------------------------------------ | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NNN_description.sql` (nøyaktig 3 sifre)         | `241_seen_models.sql`                | Den gamle serien `001`–`241`. Frost når tidsstempelformatet landet (`240` og `241` ble slått sammen like før det): ingen ny fil får et sekvensielt nummer. |
| `YYYYMMDDHHMMSS_description.sql` (14 sifre, UTC) | `20261113120000_add_usage_index.sql` | Hver migrasjon opprettet fra 2026-11-13 og videre.                                                                                                         |

Hvorfor endringen: med sekvensielle tall valgte parallelle PRs det samme neste tallet, og alle unntatt én måtte omnummerere før sammenslåing. Et UTC -tidsstempel gir hver PR sin egen versjon.

Regler for tidsstempelformatet (håndhevet av `npm run check:migration-numbering`, delt med generatoren i `scripts/check/lib/migrationNaming.mjs`):

- Tidsstemplet er en ekte UTC dato og -klokkeslett, ikke tidligere enn `20261113000000` og ikke mer enn 10 minutter i fremtiden.
- Beskrivelsen er liten `snake_case` som starter med en bokstav (`a-z`, `0-9`, enkelt `_` mellom ord), maksimalt 80 tegn.
- To filer med samme tidsstempel er et duplikat.
- No-gap-regelen gjelder bare for den gamle serien: hvert tall fra `001` til `241` må eksistere, bortsett fra de kjente gapene `026`, `055` og `121`. Sletting av `241` (eller en hvilken som helst gammel fil) mislykkes i porten. `001` og `241` kan aldri legges til `KNOWN_GAPS` godkjenningslisten. Tidsstemplede filer skaper aldri et gap.
- Hver oppføring i `src/lib/db/migrations/` må være en vanlig fil med et gyldig `.sql` navn med små bokstaver. En katalog, en symbolkobling, en `.SQL` eller `.sql.bak` -fil, en skjult fil eller et navn med et mellomrom svikter porten, fordi løperen ville hoppe over den stille eller krasje ved oppstart.

**Bruk ordre.** Løperen sorterer etter den numeriske verdien til prefikset, ikke etter tekst: de gamle `001`–`241` -filene først, deretter de tidsstemplede filene i tidsstempelrekkefølge, deretter eventuelle navneavstandskataloger registrert med `OMNIROUTE_EXTRA_MIGRATIONS_DIRS` (versjoner som `ee-001`). En ventende migrering er enhver fil hvis versjon ikke er i `_omniroute_migrations`, så en migrering fra en eldre gren som slår seg sammen etter en nyere, gjelder fortsatt på eksisterende databaser.

**Tidsstemplet er opprettelsesrekkefølge, ikke sammenslåingsrekkefølge.** Hvis migreringen avhenger av en tabell eller kolonne opprettet av en migrering med en** nyere** tidsstempel (for eksempel en fra en annen PR som slo seg sammen først), ville en fersk database kjøre din først og mislykkes. Mens PR fortsatt er åpen, regenerer filnavnet med `npm run db:new-migration` slik at det får et nyere tidsstempel, eller gjør det uavhengig. `npm run test:migrations:fresh` bruker hver migrering til en tom database og fanger opp dette.

### En sammenslått migrering blir aldri slettet eller omdøpt

Når en migreringsfil er på en utgivelsesgren eller `main`, har den allerede kjørt på homolog- og utviklerdatabaser, på VPS installasjoner og i Enterprise-synkroniseringen. Fra da av:

- **Slett den aldri.** Nye installasjoner ville miste skjemaet mens oppgraderte databaser beholder det.
- **Gi den aldri nytt navn.** Versjonen i `_omniroute_migrations` ville ikke lenger samsvare med en fil, så hver database som allerede brukte den ville kjøre den på nytt. Ikke-idempotent SQL dupliserer deretter data eller stopper oppstarten.
- **Trenger du et annet skjema?** Opprett en ny migrering med `npm run db:new-migration`.

Gi nytt navn er trygt bare for en fil som ikke er slått sammen ennå, noe som er tilfellet portens hint refererer til. En utgivelseskode endrer ingenting her: hvert trykk til en `release/v*` gren publiserer Docker `:next` bildet og kjører på homolog, VPS installasjoner og Enterprise-synkronisering, så en sammenslått migrering har kjørt på ekte databaser før noen `vX.Y.Z` tag eksisterer. Porten mislykkes hver fjerning av en basisfil, merket eller ikke.

- **Tilbakestiller en sammenslått migrering.** En `git revert` som sletter filen svikter porten. Behold filen og angre skjemaet i en ny migrering: `npm run db:new-migration -- <description>`, med `DROP TABLE IF EXISTS`, `DROP INDEX IF EXISTS` og så videre. Oppgraderte og ferske databaser ender deretter med det samme skjemaet.
- **Den ene aksepterte endre navn: en kompatibilitetsoppføring og identisk innhold.** Hvis en sammenslått fil må flyttes (for eksempel to sammenslåtte filer deler et tidsstempel og løperen stopper med en versjonskollisjon), gi nytt navn til den senere uten å berøre dens SQL og legg til `{ fromVersion, fromName, toVersion, toName }` til `RENAMED_MIGRATION_COMPATIBILITY` i `src/lib/db/migrationRunner/constants.ts`. Databaser som brukte den gamle versjonen får flyttet `_omniroute_migrations` raden i stedet for å kjøre filen på nytt. Porten advarer om et slikt omnavn og kjører alltid kommutasjonssjekken på den, uansett det nye tidsstempelet: ferske installasjoner bruker filen på den nye posisjonen, oppgraderte databaser gjør det ikke, så velg et nytt tidsstempel i nærheten av det gamle. Porten mislykkes med å endre navn hvis innholdet endres (en skjemaendring fortsetter i en ny migrering), eller hvis oppføringens målfil ikke er på disken.
- **Gi aldri nytt navn innen samme tidsstempel.** Et nytt navn som beholder tidsstemplet og endrer kun beskrivelsen, svikter porten, med eller uten en oppføring. Med en oppføring hvis `toVersion` tilsvarer dens `fromVersion`, sletter løperen den gamle `_omniroute_migrations` raden og bruker filen igjen på hver database som allerede har kjørt den. Uten en oppføring sporer løperen bare versjonen: den hopper over filen på disse databasene (nytt innhold kjører aldri der) og logger en omnummereringsfeil ved hver oppstart. Bruk et annet tidsstempel pluss en kompatibilitetsoppføring, eller behold navnet.
- **Porten sjekker at den omdøpte filen ikke kjører igjen.** For hvert dekket nytt navn sender porten det nye filnavnet til kommuteringssjekken med `--must-not-apply`. Kontrollen starter opp den oppgraderte databasen med den virkelige løperen, og hvis løperen bruker den filen på nytt (for eksempel fordi oppføringen har feil versjon eller navn, eller fordi portens tekstparser leser `constants.ts` annerledes enn TypeScript), svikter porten med `migration renomeada rodaria de novo` og ber deg sjekke oppføringens gamle og nye versjoner og navn.

### Hva porten sjekker mot basen

Ved pull request og merge-queue-kjøringer, sammenligner `npm run check:migration-numbering` `src/lib/db/migrations/` på disk med samme katalog på basisgrenen. Basen er, i denne rekkefølgen: `--base-latest-tag`, `--base <ref>`, `MIGRATION_BASE_REF` variabelen, eller, når `GITHUB_EVENT_NAME` er `pull_request`, `pull_request_target` eller `merge_group`, den første overordnede for merge-commit, `merge_group.base_sha` for hendelsesnyttelasten, eller `git merge-base HEAD origin/$GITHUB_BASE_REF`. I en pull-forespørsel eller sammenslåingskøkjøring uten løsbar base svikter porten. Utenfor CI uten `--base` skriver den ut `comparação com a base: pulada (sem --base)` og hopper over disse reglene.

`--base-latest-tag` sammenligner med den nyeste utgivelses-taggen (`vX.Y.Z` i semver-rekkefølge; suffiksede koder som nightlies teller ikke) som er i historien til `HEAD`, med de samme reglene som `--base`. Release-Green (`scripts/quality/validate-release-green.mjs`) kjører porten på denne måten, fordi push og planlagte kjøringer ikke har noen base for pull-forespørsel, og en sammenslåing kan lande uten en ny CI kjøring. Uten utgivelsesmerke i historien svikter porten; kjør `git fetch --tags` (i CI bringer `actions/checkout` med `fetch-depth: 0` taggene).

| Endre på pull-forespørselen                                                                                           | Resultat                                                                                                                                                                                                                                                                                                                                                                        |
| --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| En fil som finnes på basen får nytt navn, med en `RENAMED_MIGRATION_COMPATIBILITY` -oppføring                         | **Advarsel** hvis innholdet er identisk, og kommuteringskontrollen kjører uansett det nye tidsstemplet; den mislykkes hvis den nye posisjonen endrer det endelige skjemaet (angre det nye navnet, eller velg et nytt nytt tidsstempel der den pendler) eller hvis løperen vil bruke den omdøpte filen igjen på en oppgradert database.** Mislykkes** hvis innholdet endret seg. |
| En fil som eksisterer på basen får nytt navn og beholder tidsstempelet (bare beskrivelsen endres)                     | **Mislykkes** , med eller uten en oppføring: løperen ville bruke den på nytt (med oppføringen) eller hoppe over den etter versjon (uten en). Bruk et annet tidsstempel pluss en kompatibilitetsoppføring, eller behold navnet.                                                                                                                                                  |
| En fil som eksisterer på basen slettes eller får nytt navn uten en oppføring                                          | **Mislykkes** , om filen er i en utgivelseskode eller ikke. For å angre det, gjenopprett filen med `git checkout <base> -- src/lib/db/migrations/<file>`; for å tilbakestille skjemaet, legg til en ny migrering med `DROP ... IF EXISTS`.                                                                                                                                      |
| En fil som finnes på basen har et annet innhold                                                                       | **Advarsel** (en `::warning` -merknad i GitHub Actions), og kommuteringskontrollen kjører. Den mislykkes hvis redigeringen endrer det endelige skjemaet, fordi oppgraderte databaser ikke bruker den redigerte filen igjen: legg endringen i en ny migrering. En harmløs redigering (en kommentar, `IF NOT EXISTS`) advarer bare.                                               |
| En tidsstemplet fil legges til med et tidsstempel som ikke er nyere enn basens nyeste                                 | Kjører kommuteringssjekken, beskrevet nedenfor.                                                                                                                                                                                                                                                                                                                                 |
| En `NNN_` fil i gammelt format legges til med et nummer under basens nyeste fil i gammelt format                      | **Mislykkes** , selv om `KNOWN_GAPS` er redigert i samme pull-forespørsel: den gamle serien er frosset, lag migreringen med `npm run db:new-migration`. Gammelt format filer over basens nyeste (en `release/v*` til `main` pull-forespørsel) godtas.                                                                                                                           |
| En fil som ikke er i orden, redigert eller omdøpt, inneholder `INSERT`, `UPDATE`, `DELETE` eller `REPLACE` -setninger | **Advarsel** : kommuteringssjekken sammenligner ikke data, så se om rekkefølgen som oppgraderte og ferske databaser bruker dem endrer resultatet.                                                                                                                                                                                                                               |

En kjøring av kommuteringskontrollen dekker de uordnede, de redigerte og de omdøpte filene sammen.

Kommuteringskontrollen (`scripts/check/migration-commutation.ts`) bygger to midlertidige databaser med den virkelige installasjonsbanen: an** oppgradert** en (start opp med basismigreringene, og start deretter opp igjen på samme fil med pull-forespørselens migreringer) og en** fersk** én (én oppstart med migreringene til pull-forespørselen). Den sammenligner de resulterende skjemaene: tabeller og kolonner (ignorerer kolonnerekkefølge), UNIQUE / PRIMARY KEY og FOREIGN KEY begrensninger, den normaliserte `CREATE TABLE` teksten til hver tabell (som dekker CHECK begrensninger, sammenstillinger, genererte kolonner og tabellalternativer), indekser, utløsere og visninger. Raddata sammenlignes ikke. Hvis de samsvarer, skriver porten ut at filen er ute av drift, men pendler, og passerer. Hvis de er forskjellige, svikter porten med forskjellen og et hint for saken: for en fil som ikke er i orden, regenerer navnet med `npm run db:new-migration`, som er trygt fordi filen ikke er slått sammen ennå; for en redigert basisfil, gjenopprett grunninnholdet og legg endringen inn i en ny migrering; for en omdøpt fil, angre omdøpet eller velg et nytt nytt tidsstempel der den pendler, aldri det samme tidsstempelet med et annet navn. Hvis selve sjekken ikke kan kjøre, svikter porten i CI og advarer kun lokalt. For en redigert basisfil bygges den oppgraderte databasen med basens innhold i den filen, og den andre oppstarten hopper over den fordi versjonen allerede er registrert. For en omdøpt fil bygges den oppgraderte databasen med filen under det gamle navnet, og den andre oppstarten flytter `_omniroute_migrations` raden gjennom kompatibilitetsoppføringen i stedet for å kjøre den igjen; porten sender det nye navnet med `--must-not-apply`, så kontrollen mislykkes hvis den andre oppstarten bruker den. Hvis en migrering av pull-forespørsel ikke fungerer på den oppgraderte banen, det vil si etter hver basismigrering (enten den også mislykkes på en ny installasjon eller ikke), rapporterer porten `migration do PR não aplica` og ber deg fikse SQL mot basens gjeldende skjema; hvis filen er avhengig av en annen migrering av pull-forespørsel med et senere tidsstempel, regenerer navnet med `npm run db:new-migration`.

For å kjøre den samme sammenligningen lokalt, send basen eksplisitt, for eksempel `npm run check:migration-numbering -- --base origin/<base-branch>`, eller `npm run check:migration-numbering -- --base-latest-tag` for å sammenligne med den siste utgivelsen.

### Konvertering av en åpen PR sin `NNN` -migrering

En pull-forespørsel åpnet før bryteren kan fortsatt inneholde en sekvensiell fil som `242_add_widgets.sql`. Gamle tall over `241` blir avvist, så konverter det før du slår sammen:

1. **Gi nytt navn til filen med generatoren, behold beskrivelsen.** Kjør `npm run db:new-migration -- <same description>` for å få det nye navnet, flytt SQL inn i den og slett den gamle `NNN_` filen. Beskrivelsen må forbli identisk: kompatibilitetsoppføringen nedenfor samsvarer med den.
2. **Legg til en kompatibilitetsoppføring hvis en vedvarende database kjørte det gamle nummeret.** Hvis en database som holdes (homolog, en VPS, en bidragsyters egen installasjon) kjørte en build av PR med `NNN_` filen, legg til `{ fromVersion: "<NNN>", fromName: "<description>", toVersion: "<YYYYMMDDHHMMSS>", toName: "<description>" }` til `RENAMED_MIGRATION_COMPATIBILITY` i `src/lib/db/migrationRunner/constants.ts`. Dette er** kreves for `237` til `241`** : disse sporene har nå de kanoniske `237_usage_history_calculated_cost.sql`, `238_codex_connection_fences.sql`, `239_call_logs_pending_detail_index.sql`, `240_provider_node_custom_json_config.sql` og `241_seen_models.sql`, og uten oppføringen hopper en slik database over den kanoniske migreringen for alltid og kjører den konverterte igjen. Det fungerer også for et spor som forblir tomt, for eksempel `242`, når destinasjonen er et tidsstempel. Når du er i tvil, legg til oppføringen. Hvor du legger det til i matrisen spiller ingen rolle: når en oppførings målspor fortsatt har en rad som en annen oppføring beveger seg unna (for eksempel `237` holder en PR rad mens en eldre `usage_history_calculated_cost` rad venter på å flytte inn i `237`), lar løperen denne oppføringen vente til sporet er ledig. Bare en reell konflikt, for eksempel et spor som holdes av en rad ingen oppføring flyttes, eller to oppføringer som bytter spor, stopper oppstarten med `Cannot reconcile ...`.
3. **Hold SQL idempotent** (`CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `INSERT OR IGNORE`), fordi den konverterte migreringen kan møte en database der skjemaet allerede eksisterer.
4. **Flytt versjonstastede spesialtilfeller.** Hvis PR la til en kasus for det gamle nummeret i `isSchemaAlreadyApplied()` (`src/lib/db/migrationRunner.ts`) eller i `OPTIONAL_FTS5_MIGRATION_VERSIONS` (`src/lib/db/migrationRunner/constants.ts`), endre nøkkelen til det nye tidsstemplet.

`tests/unit/db/codex-fence-migration-rename.test.ts` er et fungerende eksempel på en test for en omdøpt migrering.

### Tilbakeporter til grener før byttet

Aldri cherry-pick eller backport en `YYYYMMDDHHMMSS_` fil til en gren som er før svitsjen (for eksempel en eldre `release/v*` -gren). Løperen der sorterer filnavn som tekst, så en tidsstemplet fil vil kjøre mellom `201_` og `202_` på en fersk database, og den gamle porten der forstår ikke 14-sifrede prefikser. På en slik gren, skriv endringen som den grenens egen neste `NNN_` fil, idempotent, så det er en no-op når den tidsstemplede versjonen kommer senere.

### Hvordan migreringer kjører

Ved oppstart, `migrationRunner.ts`:

1. Oppretter `_omniroute_migrations` tabell hvis den ikke eksisterer
2. Forespørsler for allerede brukte migreringer
3. Bruker alle nye migreringer i rekkefølge, hver i en transaksjon
4. Registrerer hver påført migrering med tidsstempel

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

### Idempotens

Migrasjoner må være** idempotent** — å kjøre dem to ganger bør være en no-op:

```sql
-- 004_proxy_registry.sql
CREATE TABLE IF NOT EXISTS proxy_registry (
  id TEXT PRIMARY KEY,
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  ...
);
```

Bruk `IF NOT EXISTS`, `IF EXISTS` og `OR IGNORE` / `OR REPLACE` klausuler rikelig.

### Legger til en ny migrering

1. **Lag filen med generatoren** : `npm run db:new-migration -- <description>` (for eksempel `npm run db:new-migration -- add combo priority`). Den skriver `src/lib/db/migrations/<YYYYMMDDHHMMSS>_<description>.sql` med gjeldende UTC tid og en kommentarhode, går ett sekund fremover hvis tidsstemplet tas, og overskriver aldri en fil. Ikke velg et tall for hånd.
2. **Bruk sikker DDL** : `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `ALTER TABLE ... ADD COLUMN`
3. **Fyll ut data nøye** : bruk `UPDATE ... WHERE ...` for å håndtere eksisterende rader
4. **Sjekk rekkefølge og navn** : `npm run test:migrations:fresh` (alle migreringer på en tom database) og `npm run check:migration-numbering`. Husky pre-commit-kroken kjører `check:migration-numbering` på egen hånd når commit scener en fil under `src/lib/db/migrations/`, så et håndplukket eller dårlig utformet navn (for eksempel `242_x.sql`) mislykkes i commit lokalt med den samme meldingen CI skrives ut. Kroken sjekker kun navn, duplikater og den frosne `001`–`241` serien; sammenligningen med PR basen (fjernet, omdøpt eller ute av drift) kjører fortsatt i CI
5. **Test på en kopi** : Kjør aldri utestede migreringer på produksjon
6. **En tabell opprettet fra kode trenger også en migrering** : hvis en modul også lager tabellen dovent (`CREATE TABLE IF NOT EXISTS`, holdt som en selvhelbredende bane), må en migrering opprette den med samme DDL. Ellers ender en ren installasjon og en oppgradert installasjon med forskjellige skjemaer, avhengig av om den kodebanen kjørte. `tests/unit/db/lazy-table-migration-guard.test.ts` skanner `src/` og `open-sse/` og mislykkes på en lat `CREATE` uten migrering (#20557). Eksempel: `src/lib/db/migrations/20261118120853_compression_run_telemetry.sql`.

Eksempel:

```sql
-- 20261113120000_add_combo_priority.sql
ALTER TABLE combos ADD COLUMN priority INTEGER DEFAULT 100;
UPDATE combos SET priority = 100 WHERE priority IS NULL;
CREATE INDEX IF NOT EXISTS idx_combos_priority ON combos(priority);
```

> **Bakover-inkompatible endringer** (f.eks. slippe kolonner) er vanskelig. OmniRoute støtter NOT nedgradering av — når en migrering er tatt i bruk, er skjemaendringen permanent. Planlegg deretter.

---

## Kryptering i hvile

Sensitive felt (API nøkler, OAuth tokens, tilkoblingsstrenger) krypteres i hvile med**AES-256-GCM** .

### Hvordan det fungerer

```ts
// src/lib/db/encryption.ts (simplified)
const key = deriveKeyFromPassphrase(passphrase, salt);
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
const authTag = cipher.getAuthTag();
return { encrypted, iv, authTag };
```

### Hvor det brukes

- `provider_connections.api_key` — kryptert på applikasjonsnivå
- `provider_connections.access_token`, `refresh_token`, `id_token` — kryptert på applikasjonsnivå
- `key_value` oppføringer med `namespace = "secrets"` — kryptert på applikasjonsnivå
- `proxy_registry.password` — kryptert på applikasjonsnivå
- `webhooks.secret` — kryptert på applikasjonsnivå (nøkkelen webhook-signaturen er laget med)

Proxy-passord og webhook-hemmeligheter krypteres når de lagres med `STORAGE_ENCRYPTION_KEY` sett. Rader som er lagret før nøkkelen ble satt, skrives ikke om ved oppstart: de forblir klartekst til de redigeres og lagres igjen, og de fortsetter å fungere i mellomtiden. For å kryptere en gammel rad, åpne proxyen eller webhook i dashbordet og lagre den på nytt.

### Krypteringsnøkkel

Krypteringsnøkkelen er avledet fra en** passordfrase** (sett via `STORAGE_ENCRYPTION_KEY` env var) og en** salt** (lagret i DB). Begge er nødvendige for å dekryptere data.

```bash
# Generate a secure passphrase
openssl rand -hex 32

# Set in .env
STORAGE_ENCRYPTION_KEY=<your-key>
```

> **Kritisk** : Å miste krypteringsnøkkelen betyr å miste tilgangen til alle krypterte data.** Sikkerhetskopier nøkkelen separat fra databasen** .

### Hva er NOT kryptert

Av ytelsesgrunner lagres følgende i klartekst:

- Visningsnavn på leverandører
- Modelldefinisjoner (allerede offentlige)
- Ruteregler
- Bruksoppføringer (ingen PII)

---

## Forbehold ved kryptering (v3.8.16+)

OmniRoute bruker **`migrateLegacyEncryptedString()`** for å håndtere to krypteringsmetoder sømløst:

- **Eldre** (før v3.5.0): XOR-basert «kryptering» (ikke ekte kryptografi)
- **Gjeldende**: AES-256-GCM med korrekt IV og autentiseringstagg

Migreringshjelperen oppdager det eldre formatet og krypterer på nytt med den nye metoden ved første lesing. Dette betyr at du kan oppgradere en gammel database uten å miste påloggingsopplysninger.

---

## Lesebuffer

For data som leses ofte (modeller, leverandører, innstillinger), tilbyr `readCache.ts` en **buffer i minnet**:

```ts
// Bufres ved oppstart, ugyldiggjøres ved skriving
const providers = await getCachedProviders(); // Raskt, i minnet
const fresh = await listProviders(); // Tregt, leser fra databasen
```

| Bufret entitet         | Buffernøkkel   | TTL               |
| ---------------------- | -------------- | ----------------- |
| `models`               | `models:v1`    | Frem til skriving |
| `provider_connections` | `providers:v1` | Frem til skriving |
| `settings`             | `settings:v1`  | Frem til skriving |
| `combos`               | `combos:v1`    | Frem til skriving |

Bufferen ugyldiggjøres ved hver skriving til den tilsvarende tabellen.

---

## Sikkerhetskopiering og gjenoppretting

### Manuell sikkerhetskopiering

```bash
# Use the CLI to create a local backup
omniroute backup create --name pre-migration

# Or via the API
curl -X PUT http://localhost:20128/api/db-backups \
  -H "Authorization: Bearer $MANAGEMENT_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "pre-migration"}'
```

Sikkerhetskopien inkluderer:

- Alle DB tabeller (serialisert til JSON)
- Anropsloggartefakter (base64-encoded, valgfritt)
- Innstillinger + secrets (kryptert)
- Plugin-konfigurasjon

### Restaurere

```bash
# Via CLI
omniroute restore pre-migration

# Via API
curl -X POST http://localhost:20128/api/db-backups \
  -H "Cookie: auth_token=$DASHBOARD_SESSION" \
  -H "Content-Type: application/json" \
  -d '{"backupId": "db_2026-12-31T12-00-00-000Z_manual.sqlite"}'
```

> **Advarsel** : Gjenopprett overskriver hele DB. Stopp klienter og andre prosesser som bruker denne datakatalogen, inkludert standby-forekomster, før du starter en gjenoppretting eller import av SQLite sikkerhetskopi. Hold disse prosessene stoppet til operasjonen er fullført.

Den elektroniske gjenopprettingen (`POST /api/db-backups`) og SQLite-importen (`POST /api/db-backups/import`) returnerer HTTP 409 hvis de oppdager en annen tilkobling ved å bruke den opprinnelige SQLite databasen i WAL modus (skrive-ahead-logg). Dette er en beste-innsats-sjekk, ikke en eksklusiv lås på tvers av filerstatningen. Det kan gå glipp av en prosess som har åpnet filen, men som ikke har kjørt sin første SQL-setning, eller en som åpner filen etter den siste kontrollen. Den er ikke tilgjengelig for ikke-WAL-filer eller `sql.js` driveren. En vellykket gjenoppretting eller import er ikke et bevis på at andre prosesser ble stoppet.

### Automatiserte sikkerhetskopier

```bash
# Enable automated daily backups via CLI
omniroute backup auto enable --cron "0 2 * * *" --retention 7
```

Tidsplanen utføres på serversiden av en bakgrunnsjobb som tikker hvert 30. sekund (standard) og evaluerer cron-uttrykket mot lokal servertid.

| Variabel                                    | Misligholde | Beskrivelse                                                                                                            |
| ------------------------------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_BACKUP_SCHEDULE_JOB_INTERVAL_MS` | `30000`     | Kryssintervall i ms (min `5000`). Må være kortere enn 60 s for å lande pålitelig innenfor det matchende cron-minuttet. |

### SQLite Hot Backup

For null nedetid backup av en live DB:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".backup /backups/omniroute-hot.db"
```

Denne bruker SQLite online backup API — safe til å kjøre mens OmniRoute kjører.

---

## Ytelsesjustering

### WAL-modus

WAL er aktivert som standard. For høyskrivende arbeidsbelastninger bør du vurdere:

```sql
PRAGMA wal_autocheckpoint = 1000;  -- Checkpoint every 1000 pages
```

OmniRoute setter ikke `journal_size_limit`. Et sjekkpunkt flytter WAL rammer inn i hovedfilen, men WAL filen beholder sin største tildelte størrelse. `OMNIROUTE_WAL_GUARD_MAX_MB` vakten varsler og kjører bare `wal_checkpoint(RESTART)`, som den hopper over mens en helsesjekk, `VACUUM` eller read-arbeider har filen åpen; det er ikke en hette på diskstørrelse.

### Indekser

Nøkkelindekser for ytelse (automatisk opprettet av migreringer):

- `idx_models_provider` — modelloppslag etter leverandør
- `idx_combo_targets_combo_id` — combo mål utvidelse
- `idx_usage_history_api_key_timestamp` — bruksanalyse
- `idx_quota_snapshots_api_key_window` — kvotesporing
- `idx_call_logs_timestamp` — anropsloggspørringer

For å legge til en ny indeks, opprett en migrering:

```sql
-- 023_add_my_index.sql
CREATE INDEX IF NOT EXISTS idx_my_table_my_column ON my_table(my_column);
```

### Minnetilordnet I/O

For veldig store databaser (> 10GB), kan minnekartlegging justeres via SQLite pragma:

```sql
-- Set via SQLite pragma (adjust in core.ts or runtime)
PRAGMA mmap_size = 268435456;  -- 256MB
```

### Komprimering

Langvarige OmniRoute forekomster drar nytte av sporadiske `VACUUM`:

```bash
sqlite3 ~/.omniroute/storage.sqlite "VACUUM;"
```

Kjør månedlig under lite trafikkerte vinduer. (WAL modus reduserer behovet, men eliminerer det ikke.)

Serveren kjører også `VACUUM` selv, på lagringssideplanen eller fra knappen (`src/lib/db/vacuumScheduler.ts`). En full `VACUUM` kjører i en underordnet prosess, så forespørsler og `/healthz` fortsetter å fungere, men SQLite holder skrivelåsen til den slutter:** skriver mislykkes i mellomtiden** , inkludert brukshistorikk, forespørselslogger og innstillinger. På grunn av det:

- Oppdatert legitimasjon, token-grensebruk, budsjettforbruk og nedkjøling eller siste feil for en konto lagres når `VACUUM` slutter. Inntil da teller ikke en grense denne bruken, og en konto som avviste en forespørsel kan prøves på nytt av den neste.
- USD-grensene per nøkkel leser brukshistorikken. Dens skriving blir forsøkt på nytt i omtrent 30 sekunder og deretter droppet, så det meste av bruk fra en lengre `VACUUM` teller aldri mot dem.
- Den siste bruken av en konto eller API nøkkel, sesjonstilhørighetspinnen og modellen en kombinasjon brukt i en økt lagres ikke, så round-robin kan velge den samme kontoen igjen.
- Etter en `401` venter en forespørsel opptil 30 sekunder på `VACUUM` før den prøver neste konto.
- En forespørsel som inneholder en eksklusiv tilkoblingsleieavtale mislykkes, fordi leieavtalen ikke kan kontrolleres.
- OAuth oppdateringer holdes tilbake under en `VACUUM`, fordi noen tilbydere godtar hvert oppdateringstoken bare én gang, og det nye kunne ikke lagres. En konto hvis tilgangstoken utløper i mellomtiden, kan ikke brukes før `VACUUM` slutter.
- En `VACUUM` stoppes etter 24 timer. SQLite forkaster deretter den delvise gjenoppbyggingen.
- På en database på 128 MiB eller mer starter planen aldri en full `VACUUM`. Den logger en advarsel og lar forespørselen vente. Start den fra lagringssiden i et stille vindu, eller kjør den offline med serveren stoppet, som ikke mister noen skriving. Siden ber om bekreftelse først.
- En database som allerede er `auto_vacuum = INCREMENTAL`, uten noen annen modus lagret, trenger ingen full `VACUUM`; tidsplanen tar tilbake en avgrenset gruppe med sider i alle størrelser.
- Lagring av en annen `auto_vacuum` modus gjenoppbygger ikke filen. Endringen registreres og brukes av neste fulle `VACUUM`; Inntil da viser Lagringssiden modusen filen fortsatt bruker. Slik konverterer du en stor database offline:

  ```bash
  sqlite3 ~/.omniroute/storage.sqlite "PRAGMA auto_vacuum = INCREMENTAL; VACUUM;"
  ```

- En ny sidestørrelse brukes på lagre bare under 128 MiB.

Tillat ledig diskplass på omtrent det dobbelte av databasestørrelsen, for SQLite midlertidige kopi og WAL.

---

## Helsesjekk

`src/lib/db/healthCheck.ts` gir** Helsediagnostikk på DB-nivå** :

Begge verb krever autentisering (`401` ellers). bare `GET`-diagnoser; `POST` kjører den samme sjekken med `autoRepair` aktivert.

```bash
GET  /api/db/health   # diagnose
POST /api/db/health   # diagnose + repair
```

Responsen er `DbHealthCheckResult` produsert av `runDbHealthCheck()` (`src/lib/db/healthCheck.ts`):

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

| Felt              | Betydning                                                                                                                               |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `isHealthy`       | `true` når `issues` er tom. `driver` påvirker det aldri.                                                                                |
| `issues[].type`   | En av `integrity_check_failed`, `broken_reference`, `stale_snapshot`, `invalid_state`.                                                  |
| `repairedCount`   | Rader reparert under denne kjøringen; alltid `0` når `autoRepair` er falsk.                                                             |
| `backupCreated`   | Om en sikkerhetskopi ble tatt før reparasjon.                                                                                           |
| `checkedAt`       | ISO tidsstempel deles av kjøringen og av ethvert reparasjonsnotat den skriver.                                                          |
| `driver.name`     | SQLite driveren som betjener den sjekkede databasen.                                                                                    |
| `driver.degraded` | `true` når skriving ikke er varig støttet av databasefilen — `sql.js` WASM fallback (hele filen persistens) eller en database i minnet. |

Den samme nyttelasten returneres av `omniroute_db_health_check` MCP verktøyet.

Sjekken kjører også ved oppstart og, som standard, hver 6. time. `OMNIROUTE_DB_HEALTHCHECK_INTERVAL_MS` endrer intervallet; `0` slår av den periodiske kontrollen. Bortsett fra ved oppstart på en database under 128 MiB, kjører den i en underordnet prosess og stoppes etter 30 minutter. `sql.js` reserve- og minnedatabasene har ingen underordnet prosess: der blokkerer sjekken serveren og har ingen tidsbegrensning. En `sql.js` database uansett størrelse kontrolleres før den første forespørselen, med mindre `DB_HEALTHCHECK_STARTUP_DEFERRED_ENABLED` er på. Loggen viser start, databasestørrelse, varighet og eventuelle problemer som ble funnet. En sikkerhetskopigjenoppretting avvises mens en sjekk eller en `VACUUM` kjører.

Kjør `PRAGMA integrity_check` for å oppdage korrupsjon:

```bash
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA integrity_check;"
# Should print: ok
```

Hvis den returnerer noe annet enn `ok`,** slutte å bruke databasen umiddelbart** og gjenopprett fra sikkerhetskopi.

---

## Katastrofegjenoppretting

### Scenario 1: WAL fil tapt

`-wal` filen mangler, men `-shm` og main DB er intakte:

```bash
# Recovers automatically on next open
omniroute
```

Hvis SQLite ikke kan gjenopprette automatisk:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".recover" > recovered.sql
sqlite3 recovered.db < recovered.sql
mv recovered.db ~/.omniroute/storage.sqlite
```

### Scenario 2: Hoved DB-fil ødelagt

Når OmniRoute ikke kan lese `storage.sqlite`, gir den nytt navn til filen til `storage.sqlite.probe-failed-<timestamp>`, slutter å åpne databasen og navngir den filen i feilen. Ingenting blir slettet, og ingen tom database tar dens plass.

Hvis du har en sikkerhetskopi laget med `omniroute backup create` eller `omniroute backup auto enable`, stopp OmniRoute og gjenopprett den:

```bash
omniroute restore --list
omniroute restore <backup-id>
```

Ellers bruker du en av de automatiske kopiene som serveren beholder i `db_backups/`. Feilen navngir den nyeste som åpnes og har data. Med OmniRoute stoppet:

```bash
cd ~/.omniroute
rm -f storage.sqlite storage.sqlite-wal storage.sqlite-shm
cp db_backups/<copy-named-in-the-error> storage.sqlite
```

Behold `storage.sqlite.probe-failed-*` filen til du har sjekket dataene dine. For å starte med en tom database i stedet, flytt filen til en annen mappe og start OmniRoute.

`omniroute sync pull [outPath]` laster bare ned et fullstendig `.tar.gz`-arkiv fra en kjørende server (`GET /api/db-backups/exportAll`, operatørlegitimasjon kreves); den gjenoppretter ikke noe.

### Scenario 3: Krypteringsnøkkel mistet

**Ingen gjenoppretting mulig** uten nøkkel. De krypterte feltene er uleselige. Legg til alle leverandører manuelt med ny påloggingsinformasjon.

> **Redusering** : Sikkerhetskopier alltid krypteringsnøkkelen separat, ideelt sett i en passordbehandling eller KMS.

### Scenario 4: Disk full

SQLite vil returnere `SQLITE_FULL` feil. Frigjør diskplass, så:

```bash
# Checkpoint WAL to free up space
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA wal_checkpoint(TRUNCATE);"
```

---

## Felles operasjoner

### Inspiser en tabell

```bash
sqlite3 ~/.omniroute/storage.sqlite "SELECT * FROM api_keys LIMIT 5;"
```

### Tell rader i alle tabeller

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';
EOF
```

### Tilbakestill (tørk) alle data

```bash
# Stop OmniRoute first
omniroute stop

# Delete the DB file, and any unreadable one kept as storage.sqlite.probe-failed-*
rm ~/.omniroute/storage.sqlite*

# Restart (will recreate empty DB)
omniroute
```

For en** selektiv** tilbakestill (behold leverandører, tørk bruk):

```bash
DELETE FROM usage_history WHERE timestamp < datetime('now', '-30 day');
DELETE FROM call_logs WHERE timestamp < datetime('now', '-30 day');
DELETE FROM proxy_logs WHERE timestamp < datetime('now', '-30 day');
```

### Eksporter enkelttabell

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
.mode csv
.output api_keys.csv
SELECT * FROM api_keys;
EOF
```

---

## Feilsøking

### "Databasen er låst"

En annen prosess holder en skrivelås. Du kan enten:

- Vente til den andre prosessen er ferdig (sjekk `lsof | grep storage.sqlite`)
- Avslutte den andre prosessen
- Starte OmniRoute på nytt hvis problemet vedvarer

### "Fremmednøkkelbegrensning mislyktes"

En domenemodul bryter referanseintegriteten. Sjekk:

- Foreldreløse rader i avhengige tabeller
- Kaskadeslettinger som ikke ble videreført
- Nylig migrering som endret en fremmednøkkel

Kjør `PRAGMA foreign_key_check;` for å finne brudd.

### "Ikke nok minne"

SQLites minnetilordnede I/O overskrider operativsystemets grense. Reduser den via et SQLite-pragma:

```sql
PRAGMA mmap_size = 134217728;  -- 128 MB i stedet for 256 MB
```

Eller deaktiver den:

```sql
PRAGMA mmap_size = 0;
```

### "Migreringen mislyktes underveis"

Migreringen kjørte i en transaksjon, så den skal ha blitt rullet tilbake. Hvis ikke:

1. **Stopp OmniRoute** (forhindre flere forsøk)
2. **Kontroller databasens tilstand** med `sqlite3`
3. **Rett opp den delvise migreringen manuelt**
4. **Kjør OmniRoute på nytt** (migreringen forsøkes på nytt)

For å forhindre dette bør du alltid teste migreringer på en kopi først.

---

## Se også

- [USAGE_QUOTA_GUIDE.md](../guides/USAGE_QUOTA_GUIDE.md) — brukstabeller
- [MONITORING_GUIDE.md](./MONITORING_GUIDE.md) — helseovervåking
- [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md) — frigjøringsflyt
- Kilde: `src/lib/db/`
