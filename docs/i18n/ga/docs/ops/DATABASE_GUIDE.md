# Database Schema & Operations Guide (Gaeilge)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/DATABASE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/DATABASE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/DATABASE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/DATABASE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/DATABASE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/DATABASE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/DATABASE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/DATABASE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/DATABASE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/DATABASE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/DATABASE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/DATABASE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/DATABASE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/DATABASE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/DATABASE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/DATABASE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/DATABASE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/DATABASE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/DATABASE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/DATABASE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/DATABASE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/DATABASE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/DATABASE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/DATABASE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/DATABASE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/DATABASE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/DATABASE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/DATABASE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/DATABASE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/DATABASE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/DATABASE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/DATABASE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/DATABASE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/DATABASE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/DATABASE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/DATABASE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/DATABASE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/DATABASE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/DATABASE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/DATABASE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/DATABASE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/DATABASE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/DATABASE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/DATABASE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/DATABASE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/DATABASE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/DATABASE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/DATABASE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/DATABASE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/DATABASE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/DATABASE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/DATABASE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/DATABASE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/DATABASE_GUIDE.md)

---

> **TL;DR** : úsáideann OmniRoute**SQLite le WAL iriseoireacht** mar a stór príomhúil, le**AES-256-GCM** criptiú gan stad do réimsí íogaire. Clúdaíonn an treoir seo an scéimre, ascnaimh, backup/recovery, agus leabhair reatha oibriúcháin.

**Foinsí:**

- `src/lib/db/core.ts` — singleton + SCHEMA_SQL (buntáblaí)
- ascnaimh leagan `src/lib/db/migrationRunner.ts` —
- `src/lib/db/migrations/` — leagan comhaid SQL
- cúntóirí criptithe `src/lib/db/encryption.ts` —
- `src/lib/db/backup.ts` — cúltaca export/import
- diagnóisic sláinte `src/lib/db/healthCheck.ts` —

---

## Cén fáth SQLite?

Roghnaigh OmniRoute SQLite seachas PostgreSQL/MySQL ar roinnt cúiseanna:

| Fachtóir           | SQLite                                      | PostgreSQL                                       |
| ------------------ | ------------------------------------------- | ------------------------------------------------ |
| **Imscaradh**      | Leabaithe — gan freastalaí ar leith         | Socrú freastalaí de dhíth                        |
| **Criptiú**        | Ciseal feidhmchláir (AES-256-GCM)           | TDE ionsuite                                     |
| **Feidhmíocht**    | Níos tapa d'ualaí oibre beaga/meánmhéide    | Níos fearr do scríbhinní ollmhóra comhthráthacha |
| **Comhthráthacht** | Ceadaíonn mód WAL léamha comhthráthacha     | MVCC iomlán                                      |
| **Cúltaca**        | Cóip aonchomhaid                            | `pg_dump` nó seat den chóras comhad              |
| **Cás úsáide**     | Suiteáil in aghaidh an úsáideora, leabaithe | SaaS ilthionónta                                 |

I gcás imscaradh **aonúsáideora, aonáis** (príomhchás úsáide OmniRoute), tá SQLite níos simplí agus níos tapa.

### Dialannú WAL

Osclaíonn `core.ts` an bunachar sonraí i **mód WAL (Logáil Réamhscríofa)**:

```ts
// src/lib/db/core.ts
db.pragma("journal_mode = WAL");
db.pragma("busy_timeout = 2000");
db.pragma("synchronous = NORMAL");
db.pragma(`cache_size = -${DEFAULT_DATABASE_SETTINGS.optimization.cacheSize}`);
```

Ceadaíonn WAL **léamha comhthráthacha** le linn scríbhinní — rud atá tábhachtach don deais, a dhéanann iarratais agus iarrataí á dtaifeadadh.

Is é **65,536 KiB (64 MiB)** méid réamhshocraithe na taisce. Léirmhíníonn SQLite
`cache_size` diúltach mar neasteorainn uachtarach in KiB agus leithdháileann sé leathanaigh de réir mar is gá.
Glacann **Socruithe > Córas & Stóras > Méid na Taisce** le luachanna slánuimhreacha ó **1 go
1,000,000 KiB**; nuair a shábháiltear an socrú, cuirtear i bhfeidhm é ar an gceangal beo leis an mbunachar sonraí,
agus athchóiríonn OmniRoute an luach marthanach ag am tosaithe.

---

## Suíomh an Bhunachair Sonraí

Stóráiltear an comhad SQLite ag:

| OS      | Conair                                                   |
| ------- | -------------------------------------------------------- |
| Linux   | `~/.omniroute/storage.sqlite`                            |
| macOS   | `~/.omniroute/storage.sqlite`                            |
| Windows | `%USERPROFILE%\.omniroute\storage.sqlite`                |
| Docker  | `/app/data/storage.sqlite` (inchumraithe trí `DATA_DIR`) |

Comhaid ghaolmhara:

- `storage.sqlite-wal` — loga réamhscríofa
- `storage.sqlite-shm` — comhad cuimhne comhroinnte
- `call_logs/` — déantáin phálasta iarratais (má tá siad cumasaithe)

**Sáraigh an suíomh:**

```bash
DATA_DIR=/custom/path omniroute
```

---

## Ailtireacht Modúl Fearainn

Cónaíonn cód bunachar sonraí OmniRoute i modúil TypeScript barrleibhéil i `src/lib/db/`. Gach modúl fearainn:

- Is leis tábla sonrach amháin nó níos mó
- Onnmhairí feidhmeanna clóscríofa CRUD
- Ní bhaineann sé riamh le táblaí modúil eile
- Úsáideann sé `getDbInstance()` ó `core.ts` chun rochtain a fháil ar an DB

### Modúil DB Ardleibhéil

Anseo thíos tá sampláil de chroí-mhodúil; féach ar an eolaire `src/lib/db/` don liosta iomlán:

| Modúl                   | Táblaí                                                         | Freagracht                                                                             |
| ----------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `providers.ts`          | `provider_connections`                                         | OAuth/API eochair clárúcháin soláthraí agus dintiúir                                   |
| `models.ts`             | `key_value` (sonraí múnla)                                     | Sainmhínithe múnla, cumais, praghsáil                                                  |
| `combos.ts`             | `combos`                                                       | Cumraíochtaí ródú teaglama agus ordú                                                   |
| `apiKeys.ts`            | `api_keys`                                                     | API eochair saolré, scopes, cuóta rianaithe                                            |
| `settings.ts`           | `key_value`, `api_keys`, `combos`                              | Cumraíocht an chórais agus stór KV roinnte                                             |
| `backup.ts`             | —                                                              | Oibríochtaí cúltaca export/import                                                      |
| `proxies.ts`            | `proxy_registry`, `proxy_assignments`, `provider_connections`  | Cumraíochtaí seachfhreastalaí agus rialacha ródaithe                                   |
| `prompts.ts`            | `prompt_templates`                                             | Teimpléid leide ath-inúsáidte, leagan                                                  |
| `webhooks.ts`           | `webhooks`                                                     | Síntiúis agus logaí gréasán atá bunaithe ar imeachtaí                                  |
| `detailedLogs.ts`       | `request_detail_logs`                                          | Logáil iniúchta in aghaidh an iarratais (roghnach, líon ard)                           |
| `domainState.ts`        | `domain_*`                                                     | Buiséid fearainn, scoradáin chiorcaid, frithdhúnadh, slabhraí cúlaithe, stair chostais |
| `registeredKeys.ts`     | `registered_keys`, `account_key_limits`, `provider_key_limits` | Eochracha do API ar an liosta MCP/A2A                                                  |
| `quotaSnapshots.ts`     | `quota_snapshots`                                              | Úsáid chuóta stairiúil                                                                 |
| `modelComboMappings.ts` | `model_combo_mappings`                                         | Samhlacha léarscáil le réamhshocruithe teaglama                                        |
| `cliToolState.ts`       | `cli_tool_state`                                               | Staid mharthanach a bhaineann go sonrach le CLI                                        |
| `encryption.ts`         | —                                                              | Cúntóirí le haghaidh encrypting/decrypting réimsí                                      |
| `readCache.ts`          | —                                                              | Taisce cuimhneacháin le haghaidh comharchumainn atá trom inléite                       |
| `secrets.ts`            | `key_value` (iontrálacha criptithe)                            | Stóráil rúnda criptithe                                                                |
| `stateReset.ts`         | —                                                              | staid Wipe/reset DB le haghaidh tástála                                                |
| `contextHandoffs.ts`    | `context_handoffs`                                             | Comhthéacs seisiúin le haghaidh aistrithe gníomhaire                                   |
| `usage*.ts`             | `usage_history`, `call_logs`, `proxy_logs`                     | Rianú úsáide                                                                           |
| `compression*.ts`       | `compression_settings`, `compression_combos`                   | Cumraíocht comhbhrúite                                                                 |

### Teorainneacha Modúl

Príomh-riail ailtireachta:** ní bhíonn rochtain dhíreach ag modúil ar tháblaí a chéile** . Chun oibriú le sonraí modúil eile, iompórtáil an fheidhm ón modúl sin.

```ts
// ❌ WRONG: direct SQL from another module
db.prepare("SELECT * FROM provider_connections").all();

// ✅ RIGHT: use the providers module function
import { listProviders } from "@/lib/db/providers";
const providers = await listProviders();
```

Cuirtear an riail seo i bhfeidhm trí athbhreithniú cód — níl aon seiceáil statach ann, ach cuirtear sáruithe in iúl.

---

## Scéimre Bunúsacha

sainmhíníonn `core.ts` na buntáblaí i `SCHEMA_SQL` agus cruthaíonn sé iad nuair a osclaíonn sé an bunachar sonraí, sula ritheann na himscrúduithe. Mar sin déantar taifead ar imirce `001_initial_schema.sql` mar a cuireadh i bhfeidhm cheana é.

### Táblaí Croí

| Tábla                      | Cuspóir                                           | Colúin eochair                                                          |
| -------------------------- | ------------------------------------------------- | ----------------------------------------------------------------------- |
| `provider_connections`     | Dintiúir an tsoláthraí (criptithe)                | `id`, `provider`, `auth_type`, `api_key`, `is_active`                   |
| `provider_nodes`           | Faisnéis faoi ródú nód an tsoláthraí              | `id`, `type`, `name`, `base_url`, `created_at`                          |
| `key_value`                | KV siopa ginearálta                               | `namespace`, `key`, `value`                                             |
| `combos`                   | Sainmhínithe teaglama ródú                        | `id`, `name`, `data`, `sort_order`                                      |
| `api_keys`                 | Eochracha API le haghaidh an gheata               | `id`, `name`, `key`, `machine_id`, `allowed_models`                     |
| `db_meta`                  | meiteashonraí bunachar sonraí                     | `key`, `value`                                                          |
| `usage_history`            | Iarr taifid úsáide                                | `id`, `provider`, `model`, `tokens_input`, `tokens_output`, `timestamp` |
| `call_logs`                | Iarr ualaí pá agus freagraí                       | `id`, `timestamp`, `status`, `model`, `provider`, `latency_ms`          |
| `proxy_logs`               | Logchomhaid iarratais seachfhreastalaí            | `id`, `timestamp`, `proxy_type`, `status`, `provider`                   |
| `domain_fallback_chains`   | Slabhraí múnla-go-soláthraí                       | `model`, `chain`                                                        |
| `domain_budgets`           | Buiséid caiteachais in aghaidh an fhearainn       | `api_key_id`, `daily_limit_usd`, `warning_threshold`, `reset_interval`  |
| `domain_budget_reset_logs` | Stair athshocraithe buiséid                       | `id`, `api_key_id`, `reset_interval`, `previous_spend`, `reset_at`      |
| `domain_cost_history`      | Rianú costas in aghaidh an fhearainn              | `id`, `api_key_id`, `cost`, `timestamp`                                 |
| `domain_lockout_state`     | Staid teorann ráta fearainn                       | `identifier`, `attempts`, `locked_until`                                |
| `domain_circuit_breakers`  | Staid scoradáin chiorcaid in aghaidh an fhearainn | `name`, `state`, `failure_count`, `last_failure_time`                   |
| `semantic_cache`           | taisce freagra LLM                                | `id`, `signature`, `model`, `prompt_hash`, `response`                   |
| `quota_snapshots`          | Grianghraif cuóta stairiúla                       | `id`, `provider`, `connection_id`, `window_key`, `remaining_percentage` |
| `key_templates`            | Teimpléid API eochair                             | `id`, `name`, `revision`, `schema_version`, `policy`                    |

### Táblaí Breise (curtha leis ag aistrithe níos déanaí)

Cuireann ascnaimh ina dhiaidh sin táblaí ar nós:

- `cli_tool_state` (imirce 011) stát uirlis — CLI
- Táblaí `mcp_*` — iniúchadh freastalaí MCP
- táblaí `a2a_*` — stát tasc A2A
- táblaí `usage_*` rianú úsáide —
- Táblaí `plugin_*` córas breiseán —
- `skill_executions` — scil fhorghníomhú stair
- táblaí `memory_*` córas cuimhne —
- táblaí `compression_*` córas comhbhrú —
- táblaí `webhook_*` — loga seachadta webook
- táblaí `acp_*` — Prótacal Cliant Gníomhaire
- táblaí `oneproxy_*` — 1proxy margadh
- ceangail raon feidhme seachfhreastalaí `proxy_assignments` —
- meiteashonraí artifacts logáil glao `detailed_call_artifacts` —
- iniúchadh foláirimh cuóta `quota_alert_history` —
- `command_code_auth_sessions` — Cód Ordú seisiúin OAuth

Tá liosta iomlán na dtáblaí i `src/lib/db/migrations/`.

---

## Imirce

úsáideann OmniRoute** ascnaimh leagan, mífhoighneach** i `src/lib/db/migrations/`. Is comhad SQL amháin é gach ascnamh. Tá dhá fhormáid ainmniúcháin taobh le chéile; is é an réimír uimhriúil an leagan a thaifeadtar in `_omniroute_migrations`.

### Ainmniú Imirce

| Formáid                                           | Sampla                               | A úsáidtear le haghaidh                                                                                                                                                                         |
| ------------------------------------------------- | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NNN_description.sql` (díreach 3 dhigit)          | `241_seen_models.sql`                | An sean sraith `001`–`241`. Reoite nuair a tháinig an fhormáid stampa ama i dtír ( rinneadh `240` agus `241` a chumasc díreach roimhe seo): ní fhaigheann aon chomhad nua uimhir sheicheamhach. |
| `YYYYMMDDHHMMSS_description.sql` (14 dhigit, UTC) | `20261113120000_add_usage_index.sql` | Gach imirce a cruthaíodh ó 2026-11-13 ar aghaidh.                                                                                                                                               |

Cén fáth a bhfuil an t-athrú: le huimhreacha seicheamhacha, roghnaigh comhthreomhar PRs an chéad uimhir eile agus bhí ar gach duine seachas ceann amháin a athuimhriú roimh chumasc. Tugann stampa ama UTC a leagan féin do gach PR.

Rialacha formáid an stampa ama (arna fhorfheidhmiú ag `npm run check:migration-numbering`, roinnte leis an ngineadóir in `scripts/check/lib/migrationNaming.mjs`):

- Is dáta agus am UTC fíor é an stampa ama, tráth nach luaithe ná `20261113000000` agus nach mó ná 10 nóiméad sa todhchaí.
- `snake_case` atá sa chás íochtair ag tosú le litir (`a-z`, `0-9`, `_` singil idir focail), 80 carachtar ar a mhéad.
- Is dúblach iad dhá chomhad leis an stampa ama céanna.
- Ní bhaineann an riail gan bhearna ach leis an tseansraith: ní mór go mbeadh gach uimhir ó `001` go `241` ann, ach amháin na bearnaí aitheanta `026`, `055` agus `121`. Má scriostar `241` (nó aon seanchomhad) ní theipeann ar an geata. Ní féidir `001` agus `241` a chur leis an liosta ceadaithe `KNOWN_GAPS` choíche. Ní chruthaíonn comhaid le stampa ama bearna riamh.
- Caithfidh gach iontráil in `src/lib/db/migrations/` a bheith ina chomhad rialta le hainm `.sql` litreacha beaga bailí. Teipeann ar eolaire, nasc simplí, comhad `.SQL` nó `.sql.bak`, comhad folaithe nó ainm le spás, toisc go ndéanfadh an reathaí é a scipeáil go ciúin nó go dtimpisteálfadh sé ag an tosaithe.

**Cuir ordú i bhfeidhm.** Déanann an rádala sórtáil de réir luach uimhriúil an réimír, ní trí théacs: na sean `001`– comhaid `241` ar dtús, ansin na comhaid le stampa ama in ord stampa ama, ansin aon chomhaid le spásanna ainm atá cláraithe le `OMNIROUTE_EXTRA_MIGRATIONS_DIRS` (leaganacha ar nós `ee-001`). Is éard is ascnamh ar feitheamh ann ná comhad ar bith nach bhfuil a leagan in `_omniroute_migrations`, mar sin tá feidhm ag ascnamh ó bhrainse níos sine a chumaisc tar éis ceann níos nuaí ar bhunachair shonraí atá ann cheana féin.

**Is é an stampa ama ná ordú cruthú, ní ordú cumaisc.** Má bhraitheann do imirce ar thábla nó colún cruthaithe ag imirce le a** níos nuaí** stampa ama (mar shampla, ceann ó PR eile a chumasc ar dtús), rithfidh bunachar sonraí úr do cheannsa ar dtús agus theipeann air. Cé go bhfuil do PR fós oscailte, athghin ainm an chomhaid le `npm run db:new-migration` ionas go bhfaighidh sé stampa ama níos nuaí, nó déan neamhspleách é. Baineann `npm run test:migrations:fresh` gach ascnamh chuig bunachar sonraí folamh agus glacann sé seo.

### Ní Scriostar nó Ní Athainmnítear Imirce Chomhcheangailte

Nuair a bhíonn comhad ascnaimh ar bhrainse eisithe nó `main`, tá sé ar siúl cheana féin ar bhunachair sonraí homalog agus forbróra, ar shuiteálacha VPS agus sa sioncronú Enterprise. As sin amach:

- **Ná scrios riamh é.** Chaillfeadh suiteálacha úra a scéimre fad is a choimeádann bunachair shonraí uasghrádaithe é.
- **Ná athainmnigh riamh é.** Ní bheadh an leagan in `_omniroute_migrations` ag teacht le comhad a thuilleadh, agus mar sin reáchtálfadh gach bunachar sonraí a chuir i bhfeidhm é arís é. Ansin déanann SQL neamh-impire sonraí a dhúbailt nó stopann sé an tosaithe.
- **Scéimre difriúil uait?** Cruthaigh ascnamh nua le `npm run db:new-migration`.

Níl an t-athainmniú sábháilte ach do chomhad nach bhfuil cumaiscthe fós, agus is é sin an cás a thagraíonn leideanna an gheata. Ní athraíonn clib scaoileadh rud ar bith anseo: foilsíonn gach brú chuig brainse `release/v*` an íomhá Docker `:next` agus ritheann sé ar homolog, suiteálann VPS agus an sioncronú Enterprise, agus mar sin tá ascnamh cumaisc ar siúl ar bhunachair shonraí iarbhír sula mbíonn aon chlib `vX.Y.Z` ann. Teipeann ar an geata gach bhaint de chomhad bonn, clib nó nach bhfuil.

- **Aistriú cumaiscthe ar ais.** Teipeann ar `git revert` a scriosann an comhad an geata. Coinnigh an comhad agus cealaigh a scéimre in ascnamh nua: `npm run db:new-migration -- <description>`, le `DROP TABLE IF EXISTS`, `DROP INDEX IF EXISTS` agus mar sin de. Críochnaíonn bunachair shonraí uasghrádaithe agus úra ansin leis an scéimre céanna.
- **Glactar leis an gceann a athainmniú: iontráil comhoiriúnachta agus ábhar comhionann.** Más gá comhad cumaisc a bhogadh (mar shampla, roinneann dhá chomhad chumasc stampa ama agus stopann an reathaí le himbhualadh leagain), athainmnigh an ceann is déanaí gan teagmháil a dhéanamh lena SQL agus cuir `{ fromVersion, fromName, toVersion, toName }` le `RENAMED_MIGRATION_COMPATIBILITY` i `src/lib/db/migrationRunner/constants.ts`. Bogtar a ró `_omniroute_migrations` ó bhunachair shonraí a chuir an seanleagan i bhfeidhm in ionad an comhad a rith arís. Tugann an geata foláireamh faoi athainmniú den sórt sin agus reáchtálann sé an tseiceáil comaitéireachta air i gcónaí, is cuma cén stampa ama nua: cuireann suiteálacha úra an comhad i bhfeidhm sa suíomh nua, ní dhéanann bunachair shonraí uasghrádaithe, mar sin roghnaigh stampa ama nua in aice leis an seancheann. Theipeann ar an geata an t-athainmniú má athraigh an t-ábhar (tá athrú scéimre fós ag dul in ascnamh nua), nó mura bhfuil spriocchomhad an iontrála ar an diosca.
- **Ná athainmnigh laistigh den stampa ama céanna riamh.** Teipeann an geata ar athainm a choinníonn an stampa ama agus nach n-athraíonn ach an tuairisc, bíodh iontráil nó gan iontráil ann. Le hiontráil arb ionann a `toVersion` agus a `fromVersion`, scriosann an rádala an t-sean tsraith `_omniroute_migrations` agus cuireann sé an comhad i bhfeidhm arís ar gach bunachar sonraí a bhí ar siúl cheana féin. Gan iontráil, ní rianaíonn an rádala ach an leagan: scipeann sé an comhad ar na bunachair shonraí sin (ní ritheann ábhar nua ann riamh) agus logálann sé earráid athuimhrithe ar gach tosaithe. Úsáid stampa ama eile chomh maith le hiontráil chomhoiriúnachta, nó coinnigh an t-ainm.
- **Seiceálann an geata nach ritheann an comhad athainmnithe arís.** I gcás gach athainmnithe clúdaithe, cuireann an geata an t-ainm comhaid nua ar aghaidh chuig an seic comaitéireachta le `--must-not-apply`. Cuireann an seic an bunachar uasghrádaithe leis an bhfíor-rádala, agus má chuireann an rádala an comhad sin i bhfeidhm arís (mar shampla, toisc go bhfuil leagan nó ainm mícheart ar an iontráil, nó toisc go léann parsálaí téacs an gheata `constants.ts` difriúil ó TypeScript), teipeann an geata le `migration renomeada rodaria de novo` agus iarrann sé ort leaganacha agus ainmneacha sean agus nua an iontrála a sheiceáil.

### Cad a Sheiceáil an Geata i gCoinne an Bhunáit

Nuair a iarrtar tarraingt agus ritheann scuaine chumasc, déanann `npm run check:migration-numbering` comparáid idir `src/lib/db/migrations/` ar diosca leis an eolaire céanna ar an mbunbhrainse. Is é an bonn, san ord seo: `--base-latest-tag`, `--base <ref>`, an t-athróg `MIGRATION_BASE_REF`, nó, nuair a bhíonn `GITHUB_EVENT_NAME` `pull_request`, `pull_request_target` nó `merge_group`, an chéad tuismitheoir den tiomantas cumaisc, `merge_group.base_sha` pálasta an imeachta, nó `git merge-base HEAD origin/$GITHUB_BASE_REF`. In iarratas tarraingt nó rith chumasc-scuaine gan aon bhonn inréitithe teipeann an geata. Lasmuigh de CI gan `--base` priontaíonn sé `comparação com a base: pulada (sem --base)` agus scipeann sé na rialacha seo.

cuireann `--base-latest-tag` i gcomparáid leis an gclib scaoilte is nuaí (`vX.Y.Z` in ord semver; ní áirítear clibeanna iarmhír amhail oícheanta) atá i stair `HEAD`, leis na rialacha céanna le `--base`. Ritheann Release-Green (`scripts/quality/validate-release-green.mjs`) an geata ar an mbealach seo, toisc nach bhfuil bonn iarratais tarraingthe ag ritheanna brú agus sceidealta agus is féidir le cumasc teacht i dtír gan rith úr CI. Gan aon chlib scaoileadh sa stair theipeann ar an geata; rith `git fetch --tags` (i CI, tugann `actions/checkout` le `fetch-depth: 0` na clibeanna).

| Athrú ar an iarratas tarraingt                                                                               | Toradh                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Athainmnítear comhad atá ar an mbonn, le hiontráil `RENAMED_MIGRATION_COMPATIBILITY`                         | **Rabhadh** má tá an t-ábhar comhionann, agus go ritheann an tseiceáil comaitéireachta is cuma cén stampa ama nua; theipeann air má athraíonn an suíomh nua an scéimre deiridh (cealaigh an t-athainmnigh, nó roghnaigh stampa ama nua eile nuair a bhíonn sé ag taisteal) nó dá gcuirfeadh an reathaí an comhad athainmnithe i bhfeidhm arís ar bhunachar sonraí uasghrádaithe.** Theipeann** má d'athraigh an t-ábhar. |
| Athainmnítear comhad atá ar an mbonn agus a stampa ama á choinneáil (ní athraíonn ach an cur síos)           | **Theipeann** , le hiontráil nó gan é: chuirfeadh an reathaí i bhfeidhm arís é (leis an iontráil) nó scipeáilfeadh sé é trí leagan (gan ceann amháin). Úsáid stampa ama eile chomh maith le hiontráil chomhoiriúnachta, nó coinnigh an t-ainm.                                                                                                                                                                           |
| Scriostar comhad atá ar an mbonn, nó athainmnítear é gan iontráil                                            | **Theipeann** , cibé an bhfuil nó nach bhfuil an comhad i gclib scaoileadh. Chun é a chealú, cuir an comhad ar ais le `git checkout <base> -- src/lib/db/migrations/<file>`; chun a scéimre a chur ar ais, cuir imirce nua leis `DROP ... IF EXISTS`.                                                                                                                                                                    |
| Tá ábhar difriúil ag comhad atá ar an mbonn                                                                  | **Rabhadh** (nótáil `::warning` i nGníomhartha GitHub ), agus ritheann an tseiceáil comaitéireachta. Teipeann air má athraíonn an t-eagar an scéimre deiridh, mar ní chuireann bunachair shonraí uasghrádaithe an comhad atheagraithe i bhfeidhm arís: cuir an t-athrú in ascnamh nua. Ní thugann ach eagarthóireacht neamhdhíobhálach (trácht, `IF NOT EXISTS`) ach rabhadh.                                            |
| Cuirtear comhad le stampa ama leis agus stampa ama nach bhfuil níos nuaí ná an ceann is nuaí ar an mbonn     | Ritheann an seic comaitéireachta, a gcuirtear síos air thíos.                                                                                                                                                                                                                                                                                                                                                            |
| Cuirtear comhad `NNN_` seanfhormáid leis agus uimhir faoi bhun an chomhaid seanfhormáide is nuaí ag an mbonn | **Theipeann** , fiú má tá `KNOWN_GAPS` curtha in eagar san iarratas tarraingt céanna: tá an sean-sraith reoite, cruthaigh an imirce le `npm run db:new-migration`. Glactar le comhaid seanfhormáide os cionn na cinn is nuaí den bhunáit (iarratas ar tharraingt `release/v*` go `main` ).                                                                                                                               |
| Tá ráitis `INSERT`, `UPDATE`, `DELETE` nó `REPLACE` i gcomhad as ord, curtha in eagar nó athainmnithe        | **Rabhadh** : ní dhéanann an tseiceáil comaitéireachta sonraí a chur i gcomparáid, mar sin athbhreithnigh cibé an athraíonn an t-ord ina gcuirtear bunachair shonraí uasghrádaithe agus úra i bhfeidhm an toradh.                                                                                                                                                                                                        |

Clúdaíonn rith amháin den tseiceáil comaitéireachta na comhaid as ord, na comhaid a cuireadh in eagar agus na comhaid athainmnithe le chéile.

Tógann an tseiceáil comaitéireachta (`scripts/check/migration-commutation.ts`) dhá bhunachar sonraí sealadacha leis an bhfíorchosán suiteála: an** uasghrádaithe** ceann amháin (tosaithe leis na bunaistrithe, ansin tosaithe arís ar an gcomhad céanna agus ascnaimh an iarratais tarraingte) agus a** úr** ceann amháin (tosaithe amháin agus ascnaimh an iarratais tarraingte). Déanann sé comparáid idir na scéimeanna a eascraíonn as: táblaí agus colúin (gan aird a thabhairt ar ord na gcolún), srianta UNIQUE / PRIMARY KEY agus FOREIGN KEY, téacs normalaithe `CREATE TABLE` gach tábla (a chlúdaíonn srianta CHECK, comhbhailiúcháin, colúin ghinte agus roghanna tábla), innéacsanna, truicear agus tuairimí. Ní dhéantar comparáid idir sonraí ró. Má mheaitseálann siad, prionnaíonn an geata go bhfuil an comhad as ord ach go n-imoibríonn sé, agus go n-imíonn sé. Má tá difríocht eatarthu, teipeann ar an geata leis an difríocht agus leid ar an gcás: i gcás comhad as-ordú, a athghiniúint a ainm le `npm run db:new-migration`, atá sábháilte toisc nach bhfuil an comhad a chumasc fós; le haghaidh bunchomhad curtha in eagar, cuir an bunábhar ar ais agus cuir an t-athrú ar imirce nua; i gcás comhad athainmnithe, cealaigh an t-athainm nó roghnaigh stampa ama nua eile nuair a bhíonn sé ag comaitéireacht, ná cuir an stampa ama céanna ar a dtugtar ainm eile riamh. Murar féidir leis an tseic féin a rith, teipeann ar an ngeata i CI agus ní thugann sé rabhadh ach go háitiúil. Le haghaidh bunchomhad curtha in eagar, tógtar an bunachar sonraí uasghrádaithe le bunábhar an chomhaid sin, agus scipeann an dara tosaithe é toisc go bhfuil a leagan taifeadta cheana féin. Le haghaidh comhad athainmnithe, tógtar an bunachar sonraí uasghrádaithe leis an gcomhad faoina sheanainm, agus bogann an dara tosaithe a sraith `_omniroute_migrations` tríd an iontráil comhoiriúnachta seachas é a rith arís; Gabhann an geata an t-ainm nua le `--must-not-apply`, mar sin ní theipeann ar an seic má chuireann an dara tosaithe é. Má theipeann ar imirce iarratas tarraingt a chur i bhfeidhm ar an gcosán uasghrádaithe, is é sin, tar éis gach imirce bonn (cibé an dteipeann air freisin ar shuiteáil úr nó nach ea), tuairiscíonn an geata `migration do PR não aplica` agus iarrann ort an SQL a shocrú i gcoinne scéimre reatha an bhoinn; má tá an comhad ag brath ar iarratas tarraingt eile a aistriú le stampa ama níos déanaí, athghin a ainm le `npm run db:new-migration`.

Chun an chomparáid chéanna a reáchtáil go háitiúil, cuir an bonn ar aghaidh go sainráite, mar shampla `npm run check:migration-numbering -- --base origin/<base-branch>`, nó `npm run check:migration-numbering -- --base-latest-tag` chun comparáid a dhéanamh leis an eisiúint is déanaí.

### Imirce Oscailte PR's `NNN` a thiontú

D'fhéadfadh go mbeadh comhad seicheamhach ar nós `242_add_widgets.sql` fós ag gabháil le hiarratas tarraingthe a osclaíodh roimh an lasc. Diúltaítear do sheanuimhreacha os cionn `241`, mar sin déan é a thiontú roimh chumasc:

1. **Athainmnigh an comhad leis an gineadóir, ag coinneáil an tuairisc.** Rith `npm run db:new-migration -- <same description>` chun an t-ainm nua a fháil, bog an SQL isteach ann, agus scrios an seanchomhad `NNN_`. Caithfidh an cur síos fanacht mar a chéile: tá an iontráil chomhoiriúnachta thíos ag teacht leis.
2. **Cuir iontráil comhoiriúnachta leis má rith bunachar sonraí leanúnach an tseanuimhir.** Má reáchtáil aon bhunachar sonraí a choinnítear (homolog, VPS, suiteáil an rannchuiditheora féin) tógáil an PR leis an gcomhad `NNN_`, cuir `{ fromVersion: "<NNN>", fromName: "<description>", toVersion: "<YYYYMMDDHHMMSS>", toName: "<description>" }` le `RENAMED_MIGRATION_COMPATIBILITY` i `src/lib/db/migrationRunner/constants.ts`. Tá sé seo** ag teastáil le haghaidh `237` go `241`** : seilbh na sliotán anois ar an canonical `237_usage_history_calculated_cost.sql`, `238_codex_connection_fences.sql`, `239_call_logs_pending_detail_index.sql`, `240_provider_node_custom_json_config.sql` agus `241_seen_models.sql`, agus gan an iontráil a leithéid de bhunachar sonraí skips an imirce canonical go deo agus ritheann an chomhshó amháin arís. Oibríonn sé freisin le haghaidh sliotán a fhanann folamh, mar `242`, nuair is stampa ama an ceann scríbe. Nuair a bhíonn amhras ort, cuir an iontráil leis. Nuair a chuireann tú san eagar é: nuair a choinníonn sliotán sprice iontrála fós sraith a bhogann iontráil eile ar shiúl (mar shampla `237` a bhfuil sraith PR aige agus an tsraith `usage_history_calculated_cost` níos sine ag fanacht le bogadh isteach i `237`), ligeann an rádala don iontráil sin fanacht go dtí go mbeidh an sliotán saor in aisce. Ní stopann ach fíorchoimhlint, mar shliotán a choinnítear as a chéile aon iontráil, nó dhá iontráil a mhalartaíonn sliotáin, an tosaithe le `Cannot reconcile ...`.
3. **Coinnigh an SQL idempotent** (`CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `INSERT OR IGNORE`) , toisc go bhféadfadh an t-aistriú tiontaithe teacht le chéile le bunachar sonraí ina bhfuil a scéimre ann cheana féin.
4. **Bog cásanna speisialta le heochrach leagan.** Má chuir an PR cás dá sheanuimhir in `isSchemaAlreadyApplied()` (`src/lib/db/migrationRunner.ts`) nó i `OPTIONAL_FTS5_MIGRATION_VERSIONS` (`src/lib/db/migrationRunner/constants.ts`), athraigh an eochair go dtí an stampa ama nua.

Is sampla oibre é `tests/unit/db/codex-fence-migration-rename.test.ts` de thástáil le haghaidh imirce athainmnithe.

### Tacaíochtaí do Chraobhacha Roimh an Athrú

Ná roghnaigh comhad `YYYYMMDDHHMMSS_` ná silín ná tabhair thar n-ais chuig brainse a tháinig roimh an lasc (mar shampla brainse `release/v*` níos sine). Déanann an reathaí ansin ainmneacha comhaid a shórtáil mar théacs, mar sin rithfeadh comhad le stampa ama idir `201_` agus `202_` ar bhunachar sonraí úr, agus ní thuigeann an sean-gheata ansin réimírí 14 dhigit. Ar bhrainse den sórt sin, scríobh an t-athrú mar an chéad chomhad `NNN_` eile de chuid an bhrainse sin féin, idempotent, agus mar sin ní haon op é nuair a thagann an leagan le stampa ama níos déanaí.

### Conas a Ritheann Imirce

Ag am tosaithe, `migrationRunner.ts`:

1. Cruthaíonn tábla `_omniroute_migrations` mura bhfuil sé ann
2. Ceisteanna maidir le himirce atá curtha i bhfeidhm cheana féin
3. Cuirtear aon aistrithe nua i bhfeidhm in ord, gach ceann acu in idirbheart
4. Taifeadtar gach ascnamh feidhmeach le stampa ama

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

### Neamhláithreacht

Ní mór imirceacha** díomhaoin** ba cheart go mbeadh — á rith faoi dhó ina rogha neamhfhabhrach:

```sql
-- 004_proxy_registry.sql
CREATE TABLE IF NOT EXISTS proxy_registry (
  id TEXT PRIMARY KEY,
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  ...
);
```

Úsáid clásail `IF NOT EXISTS`, `IF EXISTS`, agus `OR IGNORE` / `OR REPLACE` go liobrálach.

### Imirce Nua a Chur Leis

1. **Cruthaigh an comhad leis an gineadóir** : `npm run db:new-migration -- <description>` (mar shampla `npm run db:new-migration -- add combo priority`). Scríobhann sé `src/lib/db/migrations/<YYYYMMDDHHMMSS>_<description>.sql` leis an am UTC reatha agus ceanntásc nóta tráchta, bogtar ar aghaidh soicind amháin má ghlactar leis an stampa ama sin, agus ní fhorscríobhtar comhad riamh. Ná roghnaigh uimhir de láimh.
2. **Bain úsáid DDL sábháilte** : `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `ALTER TABLE ... ADD COLUMN`
3. **Sonraí aislíonta go cúramach** : bain úsáid as `UPDATE ... WHERE ...` chun na sraitheanna atá ann cheana a láimhseáil
4. **Seiceáil ordú agus ainmniú** : `npm run test:migrations:fresh` (gach ascnamh ar bhunachar sonraí folamh) agus `npm run check:migration-numbering`. Ritheann an duán réamh-tiomantas husky `check:migration-numbering` leis féin nuair a dhéanann an tiomnú comhad a chéimniú faoi `src/lib/db/migrations/`, mar sin ní theipeann ar ainm a roghnaíodh de láimh nó a cruthaíodh go dona (mar shampla `242_x.sql`) an tiomantas go háitiúil leis an teachtaireacht chéanna priontaí CI. Seiceálann an duán ainmneacha, dúbailt agus an tsraith reoite `001`–`241` amháin; tá an chomparáid leis an mbonn PR (imscrúduithe bainte, athainmnithe nó as-ord) fós ar siúl i CI
5. **Tástáil ar chóip** : níor rith riamh ascnaimh neamhthástála ar tháirgeadh
6. **Teastaíonn aistriú freisin ó thábla a chruthaítear ó chód** : má chruthaíonn modúl freisin an tábla leisciúil (`CREATE TABLE IF NOT EXISTS`, coinnithe mar chonair féin-leigheas), ní mór d'imirce é a chruthú leis an DDL céanna . Seachas sin, críochnóidh suiteáil ghlan agus suiteáil uasghrádaithe le scéimeanna éagsúla, ag brath ar cé acu an raibh cosán an chóid sin ar siúl. Déanann `tests/unit/db/lazy-table-migration-guard.test.ts` scanadh `src/` agus `open-sse/` agus teipeann ar `CREATE` leisciúil gan imirce (#20557). Sampla: `src/lib/db/migrations/20261118120853_compression_run_telemetry.sql`.

Sampla:

```sql
-- 20261113120000_add_combo_priority.sql
ALTER TABLE combos ADD COLUMN priority INTEGER DEFAULT 100;
UPDATE combos SET priority = 100 WHERE priority IS NULL;
CREATE INDEX IF NOT EXISTS idx_combos_priority ON combos(priority);
```

> **Athruithe ar gcúl-neamh-chomhoiriúnach** (m.sh., titim colúin) fánach. tacaíonn OmniRoute le NOT íosghrádú — nuair a chuirtear imirce i bhfeidhm, tá an t-athrú scéimre buan. Pleanáil dá réir.

---

## Criptiú ag an gcuid eile

Criptítear réimsí íogaire (eochracha API, comharthaí OAuth, teaghráin naisc) ar fos le húsáid**AES-256-GCM** .

### Conas a Oibríonn sé

```ts
// src/lib/db/encryption.ts (simplified)
const key = deriveKeyFromPassphrase(passphrase, salt);
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
const authTag = cipher.getAuthTag();
return { encrypted, iv, authTag };
```

### Cá n-Úsáidtear é

- `provider_connections.api_key` — criptithe ag leibhéal an fheidhmchláir
- `provider_connections.access_token`, `refresh_token`, `id_token` — criptithe ag leibhéal an fheidhmchláir
- iontrálacha `key_value` le `namespace = "secrets"` — criptithe ag leibhéal an fheidhmchláir
- `proxy_registry.password` — criptithe ag leibhéal an fheidhmchláir
- `webhooks.secret` — criptithe ag leibhéal an fheidhmchláir (an eochair a bhfuil an síniú gréasán déanta léi)

Criptítear pasfhocail seachfhreastalaí agus rúin chuga gréasáin nuair a shábháiltear iad le `STORAGE_ENCRYPTION_KEY` set. Ní athscríobhtar sraitheanna a sábháladh sular socraíodh an eochair ag am tosaithe: fanann siad mar ghnáththéacs go dtí go ndéantar iad a chur in eagar agus a shábháil arís, agus leanann siad ag obair idir an dá linn. Chun seanra a chriptiú, oscail an seachfhreastalaí nó an cuaille gréasáin sa deais agus sábháil arís é.

### Eochair Chriptithe

Díorthaítear an eochair criptithe ó a** pasfhrása** (socraithe trí `STORAGE_ENCRYPTION_KEY` env var) agus a** salann** (stóráilte sa DB). Éilítear ar an dá cheann sonraí a dhíchriptiú.

```bash
# Generate a secure passphrase
openssl rand -hex 32

# Set in .env
STORAGE_ENCRYPTION_KEY=<your-key>
```

> **Criticiúil** : Má chailleann tú an eochair criptithe, ciallaíonn sé go gcailltear rochtain ar na sonraí criptithe go léir.** Cúltaca an eochair ar leithligh ón mbunachar sonraí** .

### Cad atá NOT Criptithe

Ar chúiseanna feidhmíochta, stóráiltear iad seo a leanas i ngnáth-théacs:

- Ainmneacha taispeána an tsoláthraí
- Sainmhínithe múnla (poiblí cheana féin)
- Rialacha ródú
- Taifid úsáide (gan PII)

---

## Forchoimeádais maidir le Criptiú (v3.8.16+)

Úsáideann OmniRoute **`migrateLegacyEncryptedString()`** chun dhá scéim chriptithe a láimhseáil go trédhearcach:

- **Oidhreachta** (roimh v3.5.0): "criptiú" bunaithe ar XOR (ní fíorchripteagrafaíocht é)
- **Reatha**: AES-256-GCM le IV ceart agus clib fíordheimhnithe

Aimsíonn an cúntóir imirce an fhormáid oidhreachta agus athchriptíonn sé í leis an scéim nua ar an gcéad léamh. Ciallaíonn sé seo gur féidir leat seanbhunachar sonraí a uasghrádú gan dintiúir a chailleadh.

---

## Taisce Léite

I gcás sonraí a léitear go minic (samhlacha, soláthraithe, socruithe), soláthraíonn `readCache.ts` **taisce sa chuimhne**:

```ts
// Taiscthe ag am tosaithe, neamhbhailíochtaithe nuair a scríobhtar
const providers = await getCachedProviders(); // Tapa, sa chuimhne
const fresh = await listProviders(); // Mall, téann chuig an mbunachar sonraí
```

| Aonán taiscthe         | Eochair thaisce | TTL                  |
| ---------------------- | --------------- | -------------------- |
| `models`               | `models:v1`     | Go dtí go scríobhtar |
| `provider_connections` | `providers:v1`  | Go dtí go scríobhtar |
| `settings`             | `settings:v1`   | Go dtí go scríobhtar |
| `combos`               | `combos:v1`     | Go dtí go scríobhtar |

Déantar an taisce a neamhbhailíochtú gach uair a scríobhtar sa tábla comhfhreagrach.

---

## Cúltaca agus Aisghabháil

### Cúltaca Láimhe

```bash
# Use the CLI to create a local backup
omniroute backup create --name pre-migration

# Or via the API
curl -X PUT http://localhost:20128/api/db-backups \
  -H "Authorization: Bearer $MANAGEMENT_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "pre-migration"}'
```

Áirítear sa chomhad cúltaca:

- Gach tábla DB (sraithe go JSON)
- Déantáin logála glaonna (base64-encoded, roghnach)
- Socruithe + secrets (criptithe)
- Cumraíocht breiseán

### Athchóirigh

```bash
# Via CLI
omniroute restore pre-migration

# Via API
curl -X POST http://localhost:20128/api/db-backups \
  -H "Cookie: auth_token=$DASHBOARD_SESSION" \
  -H "Content-Type: application/json" \
  -d '{"backupId": "db_2026-12-31T12-00-00-000Z_manual.sqlite"}'
```

> **Rabhadh** : Forscríobhann Restore an DB ar fad. Cuir stop le cliaint agus le próisis ar bith eile ag baint úsáide as an eolaire sonraí seo, lena n-áirítear cásanna cúltaca, sula dtosaíonn tú ar aischur nó ar allmhairiú cúltaca SQLite. Stoptar na próisis sin go dtí go mbeidh an oibríocht críochnaithe.

Filleann an t-athchóiriú ar líne (`POST /api/db-backups`) agus allmhairiú SQLite (`POST /api/db-backups/import`) HTTP 409 má aimsíonn siad nasc eile ag baint úsáide as an mbunachar sonraí dúchais SQLite i mód WAL (logáil scríobh roimh ré). Is seiceáil iarrachta is fearr é seo, ní glas eisiach trasna an athsholáthair comhad. Is féidir leis próiseas a chailleann a d'oscail an comhad ach nach bhfuil a chéad ráiteas SQL rith aige, nó próiseas a osclaíonn an comhad tar éis an tseiceáil dheiridh. Níl sé ar fáil do chomhaid neamh-WAL nó don tiománaí `sql.js`. Ní cruthúnas é athchóiriú nó iompórtáil rathúil gur cuireadh stop le próisis eile.

### Cúltaca Uathoibrithe

```bash
# Enable automated daily backups via CLI
omniroute backup auto enable --cron "0 2 * * *" --retention 7
```

Déantar an sceideal a fhorghníomhú ar thaobh an fhreastalaí le post cúlra a thiceálann gach 30 soicind (réamhshocraithe) agus a dhéanann meastóireacht ar an slonn cron in aghaidh am freastalaí áitiúil.

| Athróg                                      | Réamhshocrú | Cur síos                                                                                                                                                     |
| ------------------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `OMNIROUTE_BACKUP_SCHEDULE_JOB_INTERVAL_MS` | `30000`     | Cuir tic leis an eatramh in ms (min `5000`). Caithfidh sé a bheith níos giorra ná 60 s chun teacht i dtír go hiontaofa laistigh den nóiméad meaitseála cron. |

### SQLite Cúltaca Te

Le haghaidh cúltaca náid-aga neamhfhónaimh de DB beo:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".backup /backups/omniroute-hot.db"
```

Úsáideann sé seo cúltaca SQLite ar líne API — sábháilte le rith fad is atá OmniRoute ag rith.

---

## Tiúnadh Feidhmíochta

### Mód WAL

Tá WAL cumasaithe de réir réamhshocraithe. Le haghaidh ualaí oibre ardscríofa, smaoinigh ar:

```sql
PRAGMA wal_autocheckpoint = 1000;  -- Checkpoint every 1000 pages
```

Ní shocraíonn OmniRoute `journal_size_limit`. Bogann seicphointe frámaí WAL isteach sa phríomhchomhad, ach coinníonn an comhad WAL an méid leithdháilte is mó. Ní thugann an garda `OMNIROUTE_WAL_GUARD_MAX_MB` ach rabhadh agus ritheann `wal_checkpoint(RESTART)`, a scipeann sé fad is a bhíonn an comhad oscailte ag oibrí seiceála sláinte, `VACUUM` nó léite; ní caipín méid diosca é.

### Innéacsanna

Príomhinnéacsanna feidhmíochta (uathchruthaithe ag aistrithe):

- cuardaigh samhail `idx_models_provider` — ag soláthraí
- leathnú sprice teaglama `idx_combo_targets_combo_id` —
- anailísíocht úsáide `idx_usage_history_api_key_timestamp` —
- rianú cuóta `idx_quota_snapshots_api_key_window` —
- fiosrúcháin logáil glaonna `idx_call_logs_timestamp` —

Chun innéacs nua a chur leis, cruthaigh ascnamh:

```sql
-- 023_add_my_index.sql
CREATE INDEX IF NOT EXISTS idx_my_table_my_column ON my_table(my_column);
```

### Cuimhne-Mapáilte I/O

I gcás bunachair shonraí an-mhór (> 10GB), is féidir mapáil chuimhne a choigeartú trí SQLite pragma:

```sql
-- Set via SQLite pragma (adjust in core.ts or runtime)
PRAGMA mmap_size = 268435456;  -- 256MB
```

### Comhdhlúthú

Baineann cásanna fadtéarmacha OmniRoute leas as uaireanta `VACUUM`:

```bash
sqlite3 ~/.omniroute/storage.sqlite "VACUUM;"
```

Rith go míosúil le linn fuinneoga tráchta íseal. (Laghdaíonn modh WAL an gá, ach ní chuireann sé deireadh leis.)

Ritheann an freastalaí `VACUUM` féin freisin, ar sceideal an leathanaigh Stórála nó óna chnaipe (`src/lib/db/vacuumScheduler.ts`). Ritheann `VACUUM` iomlán i bpróiseas linbh, mar sin coinníonn iarratais agus `/healthz` ag obair, ach coinníonn SQLite an glas scríobh go dtí go gcríochnaíonn sé:** scríobhann theipeann idir an dá linn** , lena n-áirítear stair úsáide, logaí iarratais agus socruithe. Mar gheall air sin:

- Sábháiltear dintiúirí nuashonraithe, úsáid teorainn chomharthaí, caiteachas buiséid agus an fuarú síos nó an earráid dheireanach i gcuntas nuair a chríochnaíonn an `VACUUM`. Go dtí sin ní áirítear teorainn leis an úsáid sin, agus is féidir cuntas a dhiúltaigh iarratas amháin a thriail arís faoin gcéad cheann eile.
- Léann na teorainneacha per-eochair USD an stair úsáide. Aisghabhtar a scríobhann ar feadh thart ar 30 soicind agus ansin íslítear iad, mar sin ní áiríonn an úsáid is mó ó `VACUUM` níos faide ina dtreo.
- Ní shábháiltear an úsáid dheireanach a bhaintear as cuntas nó eochair API, bioráin cleamhnais an tseisiúin agus an tsamhail teaglama a úsáidtear i seisiún, agus mar sin is féidir le robin bhabhta an cuntas céanna a phiocadh arís.
- Tar éis `401` fanann iarratas suas le 30 soicind don `VACUUM` sula ndéanann sé iarracht an chéad chuntas eile.
- Teipeann ar iarratas a shealbhaíonn léas nasc eisiach, toisc nach féidir an léas a sheiceáil.
- coinnítear athnuachan OAuth ar ais le linn `VACUUM`, mar ní ghlacann roinnt soláthraithe le gach chomhartha athnuachana ach uair amháin agus ní fhéadfaí an ceann nua a shábháil. Ní féidir cuntas a dtéann a chomhartha rochtana in éag idir an dá linn a úsáid go dtí go gcríochnaíonn an `VACUUM`.
- Stoptar `VACUUM` tar éis 24 uair an chloig. Ansin caitheann SQLite an t-atógáil páirteach.
- Ar bhunachar sonraí de 128 MiB nó níos mó ní thosaíonn an sceideal `VACUUM` iomlán riamh. Logálann sé rabhadh agus fágtar an t-iarratas ar feitheamh. Tosaigh é ón leathanach Stórála i bhfuinneog chiúin, nó rith as líne é agus stop an freastalaí, rud nach gcaillfidh aon scríobhann. Iarrann an leathanach deimhniú ar dtús.
- Níl gá le `VACUUM` iomlán do bhunachar sonraí atá `auto_vacuum = INCREMENTAL` cheana féin , gan aon mhodh eile sábháilte ; athéilíonn an sceideal baisc teoranta de leathanaigh ar aon mhéid.
- Má shábhálann tú mód difriúil `auto_vacuum` ní athdhéantar an comhad. Déantar an t-athrú a thaifeadadh agus a chur i bhfeidhm faoin gcéad `VACUUM` iomlán eile; go dtí sin taispeánann an leathanach Stórála an modh a úsáideann an comhad fós. Chun bunachar sonraí mór a thiontú as líne:

  ```bash
  sqlite3 ~/.omniroute/storage.sqlite "PRAGMA auto_vacuum = INCREMENTAL; VACUUM;"
  ```

- Cuirtear méid leathanach nua i bhfeidhm ar shábháil amháin faoi bhun 128 MiB.

Ceadaigh spás diosca saor in aisce thart ar dhá oiread mhéid an bhunachair sonraí, le haghaidh cóip shealadach SQLite agus an WAL.

---

## Seiceáil Sláinte

Soláthraíonn `src/lib/db/healthCheck.ts`** Diagnóisic sláinte ag leibhéal DB** :

Teastaíonn fíordheimhniú ón dá bhriathar (`401` a mhalairt). diagnóisí `GET` amháin; Ritheann `POST` an tseiceáil céanna le `autoRepair` cumasaithe.

```bash
GET  /api/db/health   # diagnose
POST /api/db/health   # diagnose + repair
```

Is é an freagra an `DbHealthCheckResult` arna tháirgeadh ag `runDbHealthCheck()` (`src/lib/db/healthCheck.ts`):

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

| Réimse            | Brí                                                                                                                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `isHealthy`       | `true` nuair a bhíonn `issues` folamh. Ní chuireann `driver` isteach air riamh.                                                                                                 |
| `issues[].type`   | Ceann de na `integrity_check_failed`, `broken_reference`, `stale_snapshot`, `invalid_state`.                                                                                    |
| `repairedCount`   | Na sraitheanna deisithe le linn an rith seo; `0` i gcónaí nuair a bhíonn `autoRepair` bréagach.                                                                                 |
| `backupCreated`   | Cibé ar tógadh cúltaca roimh dheisiú.                                                                                                                                           |
| `checkedAt`       | ISO stampa ama roinnte ag an rith agus ag aon nóta deisiúcháin a scríobhann sé.                                                                                                 |
| `driver.name`     | Tiománaí SQLite ag freastal ar an mbunachar sonraí seiceáilte.                                                                                                                  |
| `driver.degraded` | `true` nuair nach mbíonn an comhad bunachar sonraí á thacú go buan ag scríobhann — an t-aiseolas `sql.js` WASM (marthanacht an chomhaid iomláin) nó bunachar sonraí i gcuimhne. |

Tugann an uirlis `omniroute_db_health_check` MCP an pálasta céanna ar ais.

Ritheann an tseiceáil freisin ag am tosaithe agus, de réir réamhshocraithe, gach 6 huaire. athraíonn `OMNIROUTE_DB_HEALTHCHECK_INTERVAL_MS` an t-eatramh; Cuireann `0` an tseiceáil thréimhsiúil as. Ach amháin ag am tosaithe ar bhunachar sonraí faoi 128 MiB, ritheann sé i bpróiseas linbh agus stoptar é tar éis 30 nóiméad. Níl aon phróiseas leanaí ag na bunachair shonraí in-ais agus cuimhne `sql.js` : ansin déanann an tseiceáil an freastalaí a bhlocáil agus níl aon teorainn ama leis. Seiceáiltear bunachar sonraí `sql.js` ar aon mhéid roimh an gcéad iarratas, mura bhfuil `DB_HEALTHCHECK_STARTUP_DEFERRED_ENABLED` ar siúl. Taispeánann an logáil tús, méid an bhunachair shonraí, fad agus aon cheist a aimsíodh. Diúltaítear do chúltaca a athchóiriú agus seic nó `VACUUM` ar siúl.

Rith `PRAGMA integrity_check` chun éilliú a bhrath:

```bash
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA integrity_check;"
# Should print: ok
```

Má fhilleann sé rud ar bith seachas `ok`,** stop a úsáid láithreach bonn** agus a chur ar ais ó chúltaca.

---

## Aisghabháil Tubaiste

### Cás 1: WAL Comhad Caillte

Tá an comhad `-wal` in easnamh ach tá `-shm` agus príomh- DB slán:

```bash
# Recovers automatically on next open
omniroute
```

Murar féidir le SQLite a ghnóthú go huathoibríoch:

```bash
sqlite3 ~/.omniroute/storage.sqlite ".recover" > recovered.sql
sqlite3 recovered.db < recovered.sql
mv recovered.db ~/.omniroute/storage.sqlite
```

### Cás 2: DB truaillithe

Nuair nach féidir le OmniRoute `storage.sqlite` a léamh, athainmníonn sé an comhad go `storage.sqlite.probe-failed-<timestamp>`, stopann sé ag oscailt an bhunachair sonraí, agus ainmníonn sé an comhad sin san earráid. Ní scriostar aon rud, agus ní thógann aon bhunachar sonraí folamh a áit.

Má tá cúltaca déanta agat le `omniroute backup create` nó `omniroute backup auto enable`, stop OmniRoute agus cuir ar ais é:

```bash
omniroute restore --list
omniroute restore <backup-id>
```

Seachas sin, bain úsáid as ceann de na cóipeanna uathoibríocha a choimeádann an freastalaí in `db_backups/`. Ainmníonn an earráid an ceann is nuaí a osclaíonn agus a bhfuil sonraí ann. Le stad OmniRoute :

```bash
cd ~/.omniroute
rm -f storage.sqlite storage.sqlite-wal storage.sqlite-shm
cp db_backups/<copy-named-in-the-error> storage.sqlite
```

Coinnigh an comhad `storage.sqlite.probe-failed-*` go dtí go mbeidh do shonraí seiceáilte agat. Chun tús a chur le bunachar sonraí folamh ina ionad sin, bog an comhad sin go fillteán eile agus cuir tús le OmniRoute.

ní íoslódálann `omniroute sync pull [outPath]` ach cartlann iomlán `.tar.gz` ó fhreastalaí reatha (`GET /api/db-backups/exportAll`, tá creidiúint oibreora riachtanach); ní chuireann sé aon rud ar ais.

### Cás 3: Eochair Chriptiúcháin Caillte

**Níl aon aisghabháil indéanta** gan an eochair. Níl na réimsí criptithe inléite. Cuir na soláthraithe go léir leis de láimh le dintiúir nua.

> **Maolú** : Cúltaca an eochair criptithe ar leithligh i gcónaí, go hidéalach i mbainisteoir pasfhocail nó KMS.

### Cás 4: Diosca Iomlán

Tabharfaidh SQLite earráidí `SQLITE_FULL` ar ais. Spás diosca saor in aisce, mar sin:

```bash
# Checkpoint WAL to free up space
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA wal_checkpoint(TRUNCATE);"
```

---

## Oibríochtaí Coiteann

### Iniúchadh Tábla

```bash
sqlite3 ~/.omniroute/storage.sqlite "SELECT * FROM api_keys LIMIT 5;"
```

### Comhair Rónna i Gach Tábla

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';
EOF
```

### Athshocraigh (Wipe) Gach Sonraí

```bash
# Stop OmniRoute first
omniroute stop

# Delete the DB file, and any unreadable one kept as storage.sqlite.probe-failed-*
rm ~/.omniroute/storage.sqlite*

# Restart (will recreate empty DB)
omniroute
```

Le haghaidh a** roghnach** athshocrú (coimeád soláthraithe, bain úsáid as):

```bash
DELETE FROM usage_history WHERE timestamp < datetime('now', '-30 day');
DELETE FROM call_logs WHERE timestamp < datetime('now', '-30 day');
DELETE FROM proxy_logs WHERE timestamp < datetime('now', '-30 day');
```

### Easpórtáil Tábla Aonair

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
.mode csv
.output api_keys.csv
SELECT * FROM api_keys;
EOF
```

---

## Fabhtcheartú

### "Tá an bunachar sonraí glasáilte"

Tá glas scríofa á choinneáil ag próiseas eile. Déan ceann díobh seo:

- Fan go gcríochnóidh an próiseas eile (seiceáil `lsof | grep storage.sqlite`)
- Cuir deireadh leis an bpróiseas eile
- Má mhaireann an fhadhb, atosaigh OmniRoute

### "Theip ar shrian na heochrach coigríche"

Tá modúl fearainn ag sárú sláine thagartha. Seiceáil:

- Rónna dílleachtacha i dtáblaí spleácha
- Scriosanna cascáideacha nár forleathnaíodh
- Ascnamh le déanaí a d'athraigh eochair choigríche

Rith `PRAGMA foreign_key_check;` chun sáruithe a aimsiú.

### "Cuimhne ídithe"

Tá I/A cuimhne-mhapáilte SQLite ag dul thar theorainn an chórais oibriúcháin. Laghdaigh í trí pragma SQLite:

```sql
PRAGMA mmap_size = 134217728;  -- 128MB in ionad 256MB
```

Nó díchumasaigh í:

```sql
PRAGMA mmap_size = 0;
```

### "Theip ar an ascnamh leath bealaigh tríd"

Rith an t-ascnamh in idirbheart, mar sin ba cheart gur rolladh siar é. Murar rolladh:

1. **Stop OmniRoute** (cuir cosc ar iarrachtaí breise)
2. **Seiceáil staid an DB** le `sqlite3`
3. **Deisigh de láimh** an t-ascnamh páirteach
4. **Rith OmniRoute arís** (bainfear triail eile as an ascnamh)

Chun é seo a chosc, déan ascnaimh a thástáil ar chóip ar dtús i gcónaí.

---

## Féach Chomh maith leis sin

- táblaí úsáide [USAGE_QUOTA_GUIDE.md](../guides/USAGE_QUOTA_GUIDE.md) —
- monatóireacht a dhéanamh ar shláinte [MONITORING_GUIDE.md](./MONITORING_GUIDE.md) —
- [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md) sreabhadh scaoileadh —
- Foinse: `src/lib/db/`
