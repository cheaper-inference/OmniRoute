# SQLite Runtime Resolution (Kiswahili)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/SQLITE_RUNTIME.md) · 🇪🇹 [am](../../../am/docs/ops/SQLITE_RUNTIME.md) · 🇸🇦 [ar](../../../ar/docs/ops/SQLITE_RUNTIME.md) · 🇦🇿 [az](../../../az/docs/ops/SQLITE_RUNTIME.md) · 🇧🇬 [bg](../../../bg/docs/ops/SQLITE_RUNTIME.md) · 🇧🇩 [bn](../../../bn/docs/ops/SQLITE_RUNTIME.md) · 🇧🇦 [bs](../../../bs/docs/ops/SQLITE_RUNTIME.md) · 🇨🇿 [cs](../../../cs/docs/ops/SQLITE_RUNTIME.md) · 🇩🇰 [da](../../../da/docs/ops/SQLITE_RUNTIME.md) · 🇩🇪 [de](../../../de/docs/ops/SQLITE_RUNTIME.md) · 🇬🇷 [el](../../../el/docs/ops/SQLITE_RUNTIME.md) · 🇪🇸 [es](../../../es/docs/ops/SQLITE_RUNTIME.md) · 🇪🇪 [et](../../../et/docs/ops/SQLITE_RUNTIME.md) · 🇮🇷 [fa](../../../fa/docs/ops/SQLITE_RUNTIME.md) · 🇫🇮 [fi](../../../fi/docs/ops/SQLITE_RUNTIME.md) · 🇫🇷 [fr](../../../fr/docs/ops/SQLITE_RUNTIME.md) · 🇮🇪 [ga](../../../ga/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [gu](../../../gu/docs/ops/SQLITE_RUNTIME.md) · 🇳🇬 [ha](../../../ha/docs/ops/SQLITE_RUNTIME.md) · 🇮🇱 [he](../../../he/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [hi](../../../hi/docs/ops/SQLITE_RUNTIME.md) · 🇭🇷 [hr](../../../hr/docs/ops/SQLITE_RUNTIME.md) · 🇭🇺 [hu](../../../hu/docs/ops/SQLITE_RUNTIME.md) · 🇦🇲 [hy](../../../hy/docs/ops/SQLITE_RUNTIME.md) · 🇮🇩 [id](../../../id/docs/ops/SQLITE_RUNTIME.md) · 🇳🇬 [ig](../../../ig/docs/ops/SQLITE_RUNTIME.md) · 🇮🇹 [it](../../../it/docs/ops/SQLITE_RUNTIME.md) · 🇯🇵 [ja](../../../ja/docs/ops/SQLITE_RUNTIME.md) · 🇬🇪 [ka](../../../ka/docs/ops/SQLITE_RUNTIME.md) · 🇰🇭 [km](../../../km/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [kn](../../../kn/docs/ops/SQLITE_RUNTIME.md) · 🇰🇷 [ko](../../../ko/docs/ops/SQLITE_RUNTIME.md) · 🇱🇹 [lt](../../../lt/docs/ops/SQLITE_RUNTIME.md) · 🇱🇻 [lv](../../../lv/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [ml](../../../ml/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [mr](../../../mr/docs/ops/SQLITE_RUNTIME.md) · 🇲🇾 [ms](../../../ms/docs/ops/SQLITE_RUNTIME.md) · 🇲🇹 [mt](../../../mt/docs/ops/SQLITE_RUNTIME.md) · 🇲🇲 [my](../../../my/docs/ops/SQLITE_RUNTIME.md) · 🇳🇵 [ne](../../../ne/docs/ops/SQLITE_RUNTIME.md) · 🇳🇱 [nl](../../../nl/docs/ops/SQLITE_RUNTIME.md) · 🇳🇴 [no](../../../no/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [or](../../../or/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [pa](../../../pa/docs/ops/SQLITE_RUNTIME.md) · 🇵🇭 [phi](../../../phi/docs/ops/SQLITE_RUNTIME.md) · 🇵🇱 [pl](../../../pl/docs/ops/SQLITE_RUNTIME.md) · 🇵🇹 [pt](../../../pt/docs/ops/SQLITE_RUNTIME.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/SQLITE_RUNTIME.md) · 🇷🇴 [ro](../../../ro/docs/ops/SQLITE_RUNTIME.md) · 🇷🇺 [ru](../../../ru/docs/ops/SQLITE_RUNTIME.md) · 🇱🇰 [si](../../../si/docs/ops/SQLITE_RUNTIME.md) · 🇸🇰 [sk](../../../sk/docs/ops/SQLITE_RUNTIME.md) · 🇸🇮 [sl](../../../sl/docs/ops/SQLITE_RUNTIME.md) · 🇷🇸 [sr](../../../sr/docs/ops/SQLITE_RUNTIME.md) · 🇸🇪 [sv](../../../sv/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [ta](../../../ta/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [te](../../../te/docs/ops/SQLITE_RUNTIME.md) · 🇹🇭 [th](../../../th/docs/ops/SQLITE_RUNTIME.md) · 🇹🇷 [tr](../../../tr/docs/ops/SQLITE_RUNTIME.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/SQLITE_RUNTIME.md) · 🇵🇰 [ur](../../../ur/docs/ops/SQLITE_RUNTIME.md) · 🇺🇿 [uz](../../../uz/docs/ops/SQLITE_RUNTIME.md) · 🇻🇳 [vi](../../../vi/docs/ops/SQLITE_RUNTIME.md) · 🇳🇬 [yo](../../../yo/docs/ops/SQLITE_RUNTIME.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/SQLITE_RUNTIME.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/SQLITE_RUNTIME.md)

---

OmniRoute huchagua kiendeshi chake cha SQLite wakati wa kuanza kupitia mnyororo wa hatua 5 wa chaguo mbadala:

1. **`better-sqlite3` iliyojumuishwa** (kupitia `dependencies` katika `package.json`)
   — ndiyo ya kasi zaidi, hutumia faili asili ya mfumo, na husakinishwa na `npm install` zana za uundaji zinapopatikana.

2. **`better-sqlite3` iliyosakinishwa wakati wa utekelezaji** (katika `~/.omniroute/runtime/`)
   — husakinishwa kwa kucheleweshwa wakati wa utekelezaji wa kwanza **AU** na `scripts/build/postinstall.mjs → scripts/postinstall.mjs`.
   Huthibitisha baiti bainifu za faili asili ya `.node` (ELF / Mach-O / PE) kabla ya kuipakia
   ili kujilinda dhidi ya faili zilizoharibika au za mfumo usio sahihi.

3. **`node:sqlite`** (maktaba ya kawaida ya Node ≥22.5) — haihitaji uundaji asili; hutumika wakati
   njia zote mbili za better-sqlite3 zinaposhindwa. Ina seti ndogo ya vipengele.

4. **`sql.js`** (WASM) — chaguo la mwisho. Hufanya kazi kila mahali lakini ni polepole zaidi
   na huandika data kwa vipindi badala ya kwa usawazishaji.

## Kwa nini kuna utata huu?

- **Windows EBUSY**: `npm install -g omniroute@latest` inaweza kushindwa ikiwa
  `better_sqlite3.node` ya toleo la awali imefungwa na mchakato unaoendelea. Usakinishaji
  wa wakati wa utekelezaji katika `~/.omniroute/runtime/` huepuka kache ya kimataifa ya npm.
- **Hakuna zana za uundaji**: Baadhi ya mazingira (Windows za mashirika zisizo na VS Build
  Tools, picha ndogo za Docker) hayawezi kukusanya `better-sqlite3`. Kisakinishaji cha wakati
  wa utekelezaji hupata faili iliyoundwa mapema kutoka sajili ya npm; viendeshi mbadala
  huhakikisha OmniRoute bado inaanza hata hilo likishindwa.
- **Mifumo isiyo na muunganisho wa nje**: Ikiwa sajili ya npm haipatikani, `node:sqlite`
  au `sql.js` huhakikisha utendaji wa msingi.

## Uthibitishaji wa baiti bainifu

Kabla ya kupakia faili ya `.node` iliyosakinishwa wakati wa utekelezaji, OmniRoute husoma baiti 8
za kwanza na kuzilinganisha na baiti bainifu zinazojulikana za majukwaa:

| Jukwaa                | Baiti (hex)   | Lebo        |
| --------------------- | ------------- | ----------- |
| Linux                 | `7F 45 4C 46` | `elf`       |
| macOS 64-bit BE       | `FE ED FA CF` | `macho`     |
| macOS 64-bit LE       | `CF FA ED FE` | `macho-le`  |
| macOS fat (universal) | `CA FE BA BE` | `macho-fat` |
| Windows               | `4D 5A` (MZ)  | `pe`        |

Baiti bainifu zisizolingana → faili hupuuzwa, na mchakato wa kutumia chaguo mbadala huendelea hadi hatua inayofuata.

## Inakagua kiendeshaji kinachofanya kazi

```typescript
import { getDriverInfo } from "@/lib/db/core";

const info = getDriverInfo();
// { source: "bundled" | "runtime" | "runtime-installed-now" | "node-sqlite" | "sql-js",
//   kind: "better-sqlite3" | "node-sqlite" | "sql-js" }
```

## Udhibiti wa mikono

```bash
# Ruka maandalizi ya awali baada ya usakinishaji (kwa usakinishaji wa haraka wa CI)
OMNIROUTE_SKIP_POSTINSTALL=1 npm install -g omniroute

# Lazimisha usakinishaji upya wa better-sqlite3 ya wakati wa utekelezaji
rm -rf ~/.omniroute/runtime
omniroute  # itasakinishwa upya wakati wa kuanza tena

# Kagua kiendeshi kinachotumika
omniroute config db-info  # (ikiwa amri ya CLI ipo)
```

## Kutambua kusimama kwa shughuli za usawazishaji

Ukitumia `better-sqlite3`, weka `OMNIROUTE_SQLITE_SLOW_MS=200` kabla ya kuanza ili
kuwasha upimaji wa muda wa adapta ya usawazishaji. Kwa chaguo-msingi, kipengele hiki kimezimwa. Operesheni iliyokamilika inayochukua
angalau idadi hiyo ya milisekunde hutoa onyo la `[SQLITE-SLOW]`, si zaidi ya mara moja kwa
kila sekunde kumi kwa kila adapta. Onyo huwa na kiendeshi, aina ya operesheni
(`prepare`, `get`, `all`, `run`, `exec`, `pragma`, muamala au matengenezo), na
milisekunde zilizopita pekee: halijumuishi SQL, vifungo vya thamani, safu, njia au maandishi ya hitilafu.

Hiki ni kifaa cha uchunguzi, si kikomo cha muda au uboreshaji wa hoja. Hakiwezi kuripoti
operesheni ambayo hairudi kamwe, kutofautisha kazi ya CPU na kusubiri diski, kutambua
SQL halisi, au kufuatilia operesheni zinazotekelezwa kupitia kishikio ghafi cha kiendeshi.
Muda wa uhifadhi nakala usio wa usawazishaji umeondolewa kimakusudi; viendeshi vingine vya SQLite
havifuatiliwi na kipengele hiki cha hiari. Kuzima kigezo hiki hurejesha adapta ya awali
bila vifungashio vya kupima muda. Hakuna mabadiliko yanayofanywa kwenye muundo wa hifadhidata au usanidi uliohifadhiwa.

Onyo la ucheleweshaji la `/healthz` huripoti kilele cha ucheleweshaji wa kitanzi cha matukio tangu sampuli iliyotangulia,
si wastani wa muda wote. Linganisha mihuri yake ya muda na maonyo ya operesheni polepole
pamoja na vipimo vya seva/hifadhi kabla ya kuhusisha kusimama na SQLite au hitilafu ya diski.

## Marejeleo

Utekelezaji:

- `bin/cli/runtime/magicBytes.mjs` — visaidizi vya kuthibitisha baiti bainifu za faili
- `bin/cli/runtime/sqliteRuntime.mjs` — kichaguzi cha wakati wa utekelezaji cha hatua 5 + kisakinishaji cha kucheleweshwa
- `bin/cli/runtime/index.mjs` — kiratibu cha kuanza (`warmUpRuntimes()`)
- `scripts/postinstall.mjs` — ndoano ya npm ya baada ya usakinishaji (maandalizi ya awali yasiyosababisha hitilafu kuu)
- `src/lib/db/core.ts` — vipengele vinavyohamishwa vya `ensureDbInitialized()` / `getDriverInfo()`

## Topolojia ya mwandishi mmoja (HA haitumiki)

Mlolongo wa kurudi nyuma wa dereva hapo juu bado unaingia** mchakato mmoja** . SQLite OmniRoute chaguomsingi ni a** mwandishi mmoja** :

- Usiambatishe nakala mbili OmniRoute kwenye faili moja `storage.sqlite`.
- Kwenye usakinishaji mpya na baada ya kusasisha, mchakato wa kwanza unaofungua hifadhidata huunda au kuihamisha. Mchakato mwingine wowote OmniRoute kwenye mashine ile ile inayoifungua wakati huo huo, kwa mfano mhariri anayeendesha `omniroute --mcp`, huweka kumbukumbu kwamba inasubiri na inaendelea wakati ya kwanza inaisha. Ikiwa mchakato wa kwanza unakufa, inayofuata inachukua mara moja. Ikiwa iko hai lakini haimaliziki kwa dakika 10, mchakato wa kungojea utaacha na hitilafu. Kusubiri hutumia faili tupu karibu na hifadhidata, `storage.sqlite.migration-lock`. Acha faili hiyo mahali pake.
- Kuanzisha tena kontena, Kuunda upya kusambaza, OOM kill, au HEALTHCHECK kuwasha upya hushuka kila kipindi cha SSE ndani ya ndege. Hakuna mtiririko wa kikao kwenye njia ya hisa.
- Ujanja wa waimbaji ambao hushughulikia `/healthz` polepole kama mfu utaua nakala pekee. Pendelea utayari wa TCP + HTTP `/healthz`. Tazama [upatikanaji wa Mwongozo — Docker](../guides/DOCKER_GUIDE.md#availability-default-sqlite-is-single-replica) na [mapendekezo ya uchunguzi wa Kubernetes](./MONITORING_GUIDE.md#kubernetes-probe-recommendations).
