# REASONING_REPLAY (Malti)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/REASONING_REPLAY.md) · 🇪🇹 [am](../../../am/docs/routing/REASONING_REPLAY.md) · 🇸🇦 [ar](../../../ar/docs/routing/REASONING_REPLAY.md) · 🇦🇿 [az](../../../az/docs/routing/REASONING_REPLAY.md) · 🇧🇬 [bg](../../../bg/docs/routing/REASONING_REPLAY.md) · 🇧🇩 [bn](../../../bn/docs/routing/REASONING_REPLAY.md) · 🇧🇦 [bs](../../../bs/docs/routing/REASONING_REPLAY.md) · 🇨🇿 [cs](../../../cs/docs/routing/REASONING_REPLAY.md) · 🇩🇰 [da](../../../da/docs/routing/REASONING_REPLAY.md) · 🇩🇪 [de](../../../de/docs/routing/REASONING_REPLAY.md) · 🇬🇷 [el](../../../el/docs/routing/REASONING_REPLAY.md) · 🇪🇸 [es](../../../es/docs/routing/REASONING_REPLAY.md) · 🇪🇪 [et](../../../et/docs/routing/REASONING_REPLAY.md) · 🇮🇷 [fa](../../../fa/docs/routing/REASONING_REPLAY.md) · 🇫🇮 [fi](../../../fi/docs/routing/REASONING_REPLAY.md) · 🇫🇷 [fr](../../../fr/docs/routing/REASONING_REPLAY.md) · 🇮🇪 [ga](../../../ga/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [gu](../../../gu/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ha](../../../ha/docs/routing/REASONING_REPLAY.md) · 🇮🇱 [he](../../../he/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [hi](../../../hi/docs/routing/REASONING_REPLAY.md) · 🇭🇷 [hr](../../../hr/docs/routing/REASONING_REPLAY.md) · 🇭🇺 [hu](../../../hu/docs/routing/REASONING_REPLAY.md) · 🇦🇲 [hy](../../../hy/docs/routing/REASONING_REPLAY.md) · 🇮🇩 [id](../../../id/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ig](../../../ig/docs/routing/REASONING_REPLAY.md) · 🇮🇹 [it](../../../it/docs/routing/REASONING_REPLAY.md) · 🇯🇵 [ja](../../../ja/docs/routing/REASONING_REPLAY.md) · 🇬🇪 [ka](../../../ka/docs/routing/REASONING_REPLAY.md) · 🇰🇭 [km](../../../km/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [kn](../../../kn/docs/routing/REASONING_REPLAY.md) · 🇰🇷 [ko](../../../ko/docs/routing/REASONING_REPLAY.md) · 🇱🇹 [lt](../../../lt/docs/routing/REASONING_REPLAY.md) · 🇱🇻 [lv](../../../lv/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ml](../../../ml/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [mr](../../../mr/docs/routing/REASONING_REPLAY.md) · 🇲🇾 [ms](../../../ms/docs/routing/REASONING_REPLAY.md) · 🇲🇲 [my](../../../my/docs/routing/REASONING_REPLAY.md) · 🇳🇵 [ne](../../../ne/docs/routing/REASONING_REPLAY.md) · 🇳🇱 [nl](../../../nl/docs/routing/REASONING_REPLAY.md) · 🇳🇴 [no](../../../no/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [or](../../../or/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [pa](../../../pa/docs/routing/REASONING_REPLAY.md) · 🇵🇭 [phi](../../../phi/docs/routing/REASONING_REPLAY.md) · 🇵🇱 [pl](../../../pl/docs/routing/REASONING_REPLAY.md) · 🇵🇹 [pt](../../../pt/docs/routing/REASONING_REPLAY.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/REASONING_REPLAY.md) · 🇷🇴 [ro](../../../ro/docs/routing/REASONING_REPLAY.md) · 🇷🇺 [ru](../../../ru/docs/routing/REASONING_REPLAY.md) · 🇱🇰 [si](../../../si/docs/routing/REASONING_REPLAY.md) · 🇸🇰 [sk](../../../sk/docs/routing/REASONING_REPLAY.md) · 🇸🇮 [sl](../../../sl/docs/routing/REASONING_REPLAY.md) · 🇷🇸 [sr](../../../sr/docs/routing/REASONING_REPLAY.md) · 🇸🇪 [sv](../../../sv/docs/routing/REASONING_REPLAY.md) · 🇰🇪 [sw](../../../sw/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ta](../../../ta/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [te](../../../te/docs/routing/REASONING_REPLAY.md) · 🇹🇭 [th](../../../th/docs/routing/REASONING_REPLAY.md) · 🇹🇷 [tr](../../../tr/docs/routing/REASONING_REPLAY.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/REASONING_REPLAY.md) · 🇵🇰 [ur](../../../ur/docs/routing/REASONING_REPLAY.md) · 🇺🇿 [uz](../../../uz/docs/routing/REASONING_REPLAY.md) · 🇻🇳 [vi](../../../vi/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [yo](../../../yo/docs/routing/REASONING_REPLAY.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/REASONING_REPLAY.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/REASONING_REPLAY.md)

---

> **Sors tal-verità:** `src/lib/db/reasoningCache.ts`, `open-sse/services/reasoningCache.ts`

OmniRoute jaqbad l-assistent `reasoning_content` prodott minn mudelli tal-modalità ta' ħsieb u jerġa' jġibu b'mod trasparenti fuq talbiet b'ħafna dawriet meta l-fornitur upstream ikun jeħtieġha. Dan jelimina l-iżbalji HTTP 400 li l-fornituri stretti jqajmu meta l-istorja tal-konversazzjoni tal-klijent tkun nieqsa mir-raġunament tad-dawran ta 'qabel.

## Għaliex Dan Jeżisti

Diversi fornituri tal-modalità ta 'ħsieb jirrifjutaw dawran ta' segwitu sakemm il-** messagg ta' l-assistent ta' qabel jinkludi `reasoning_content` originali** . L-upstream jirritorna 400 b'messaġġi bħal:

```
Param Incorrect: The reasoning_content in the thinking mode must be passed back to the API.
```

Iżda l-klijenti tipiċi (Cursor, Cline, Roo Code, OpenAI SDK) istrixxu `reasoning_content` mill-istorja li jerġgħu jilagħbu. OmniRoute jirrestawraha minn cache fuq in-naħa tas-server sabiex it-talba li tara upstream tkun konsistenti. Il-Ħruġ #1628 introduċiet il-persistenza memory/SQLite ibrida sabiex il-cache jgħix il-proċess mill-ġdid.

## Arkitettura

```
Turn N (assistant generates):
  → response contains reasoning_content + tool_calls
  → if requiresReasoningReplay(provider, model): cacheReasoningFromAssistantMessage()
      writes (memory + DB), one entry per tool_call.id within the request scope
  → forward response to client (which may or may not retain reasoning)

Turn N+1 (client sends follow-up):
  → translator detects: requiresReasoningReplay(provider, model) === true
  → for each assistant message with tool_calls and no reasoning_content:
      lookupReasoning(buildToolCallCacheKey(scope, toolCalls[0].id, provider, model), provider, model) → memory → DB
      hit  → msg.reasoning_content = cached; recordReplay()
      miss → msg.reasoning_content = "" (legacy fallback for older DeepSeek)
  → upstream sees consistent history → no 400
```

Il-qbid iseħħ `open-sse/handlers/chatCore.ts` (żewġ siti, fiż-żewġ siti ta' sejħa `cacheReasoningFromAssistantMessage` ). Replay jiġri `open-sse/translator/index.ts` wara schema coercion iżda qabel id-dispaċċ.

L-entrati tas-sejħa tal-għodda huma maħżuna taħt `buildToolCallCacheKey()`, diġest tal-ambitu tat-talba, il-fornitur u l-mudell, u l-id tas-sejħa tal-għodda, għalhekk l-istess id użata minn ċavetta, sessjoni, jew mira API oħra ma tagħżel jew tissostitwixxi l-entrata. L-ambitu ġej minn `buildReasoningCacheScope()`: iċ-ċavetta API id, flimkien maċ-ċavetta tas-sessjoni meta t-talba jkollha waħda. Il-kolonna `tool_call_id` u d-dashboard għalhekk juru dan id-diġest għal dawk l-entrati. Qbid u replay it-tnejn jużaw l-identità provider/model mitluba, qabel ma l-psewdonimi taċ-ċiklu tal-ħajja jew in-normalizzazzjoni tal-varjant tal-isforz ibiddlu l-mudell upstream, sabiex iż-żewġ naħat jimtlew u jivvalidaw l-istess dħul.

Id-dawriet sempliċi (mhux ta' sejħa ta' għodda) ta' l-assistenti huma mdaħħla b'mod differenti: `buildAssistantMessageCacheKey()` jiddiġerixxi l-ambitu tas-sessjoni, il-fornitur u l-mudell, flimkien mat-traskrizzjoni normalizzata tal-format OpenAI sa dik id-dawra, minħabba li DeepSeek jeħtieġ ir-raġunament ta' _kull_ dawran ta' qabel ladarba `tools` ikun preżenti. Għall-miri Responses-API (per eżempju `opencode-go/deepseek-v4-flash`, routed to `/responses`) il-korp upstream iġorr `input`, mhux `messages`, għalhekk `translateRequest()` (`open-sse/translator/index.ts`) jirrapporta t-traskrizzjoni tal-pern li diġerit permezz ta 'għażla ta' callback u s-siti tal-qbid jiddiġerixxu dik l-istess traskrizzjoni. Il-pass ta' replay ta' Responses jimxi fuq il-pern OpenAI għal kull format tas-sors, għalhekk il-klijenti ta' Anthropic Messages (Claude → OpenAI → Responses) jerġgħu jintwerew ukoll.

## Ħażna — Hybrid Memory + SQLite

Il-mogħdija sħuna tuża `Map` fil-memorja (LRU-by-creation) appoġġjata minn tabella SQLite għall-irkupru tal-ħabta u l-viżibilità tad-dashboard.

| Saff    | Implimentazzjoni                                 | Għan                                    |
| ------- | ------------------------------------------------ | --------------------------------------- |
| Memorja | `Map` fiz- `open-sse/services/reasoningCache.ts` | Tfittxijiet veloċi, tkeċċi l-eqdem 200  |
| DB      | tabella `reasoning_cache` (`src/lib/db/`)        | Jippersisti matul restart, drives stats |

Il-kitbiet imorru għat-tnejn. Qari ikkonsulta l-memorja l-ewwel, imbagħad taqa 'lura għal DB (hits DB huma promossi lura fil-memorja). DB fallimenti mhumiex fatali — il-cache fil-memorja tkompli sservi l-passaġġ sħun.

**Defaults:**

- TTL: `2h` (`TTL_MS = 2 * 60 * 60 * 1000`)
- Daħliet massimu tal-memorja: `200` (`MAX_MEMORY_ENTRIES`)
- Żgumbrament: l-eqdem `createdAt` l-ewwel

## Skema tad-Database

Migrazzjoni: `src/lib/db/migrations/033_create_reasoning_cache.sql`

```sql
CREATE TABLE IF NOT EXISTS reasoning_cache (
  tool_call_id   TEXT PRIMARY KEY,
  provider       TEXT NOT NULL,
  model          TEXT NOT NULL,
  reasoning      TEXT NOT NULL,
  char_count     INTEGER NOT NULL DEFAULT 0,
  created_at     TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at     INTEGER NOT NULL
);
```

Indiċijiet: `expires_at`, `provider`, `model`, `created_at`. `expires_at` huwa maħżun bħala sekondi epoch Unix; is-saff SELECT jinnormalizza l-valuri tat-test wirt permezz ta `EXPIRES_AT_EPOCH_SQL`.

## Fornitur / Sejbien tal-Mudell

Replay huwa attivat meta `requiresReasoningReplay(provider, model)` jirritorna `true`. Il-funzjoni tiċċekkja żewġ listi `open-sse/services/reasoningCache.ts`.

**Fornitur IDs (taqbil eżatt, insensittiv għall-każ):**

- `deepseek`
- `opencode-go`
- `siliconflow`
- `nebius`
- `deepinfra`
- `sambanova`
- `fireworks`
- `together`
- `kimi-coding`
- `kimi-coding-apikey`
- `xiaomi-mimo`

**Mudelli ta' regex tal-mudell (insensittiv għall-każ):**

- `/deepseek-r1/i`
- `/deepseek-reasoner/i`
- `/deepseek-chat/i`
- `/deepseek[-/]?v4[-.]flash/i` u `/deepseek[-/]?v4[-.]pro/i` (V4 Flash / Pro, suffiss `-free` mhux obbligatorju)
- `/(deepseek|zen\/deepseek)-v4/i`
- `/kimi[-/]k\d/i`
- `/qwq/i`
- `/qwen.*think/i`
- `/glm.*think/i`
- `/^mimo[-.]?v\d/i`

Iż-żieda ta’ provider/model stretta ġdida tfisser li tehmeż ma’ waħda minn dawn il-listi u tikteb unit test li jasserixxi replay injection. Id-deskrizzjoni PR għandha tikkwota s-sekwenza eżatta upstream 400 li mmotivat il-bidla.

## REST API

Il-cache jesponi żewġ endpoints taħt `src/app/api/cache/reasoning/route.ts`. It-tnejn jeħtieġu awtentikazzjoni tal-ġestjoni (`isAuthenticated` minn `@/shared/utils/apiAuth`).

| Metodu | Endpoint                                                  | Deskrizzjoni                                         |
| ------ | --------------------------------------------------------- | ---------------------------------------------------- |
| GET    | `/api/cache/reasoning`                                    | Stats + daħliet paginated                            |
| GET    | `/api/cache/reasoning?provider=deepseek&model=...&limit=` | Elenku ffiltrat (`limit` ikklampjat għal `[1, 200]`) |
| DELETE | `/api/cache/reasoning`                                    | Ċara kollox (memory + DB) u reset hit/miss counts    |
| DELETE | `/api/cache/reasoning?provider=deepseek`                  | Ċar entrati biss għal fornitur wieħed                |
| DELETE | `/api/cache/reasoning?toolCallId=call_abc`                | Ħassar entrata waħda                                 |

**forma ta' rispons GET :**

```json
{
  "stats": {
    "memoryEntries": 12,
    "dbEntries": 47,
    "totalEntries": 47,
    "totalChars": 138291,
    "hits": 84,
    "misses": 6,
    "replays": 81,
    "replayRate": "90.0%",
    "byProvider": { "deepseek": { "entries": 32, "chars": 98412 } },
    "byModel": { "deepseek-reasoner": { "entries": 32, "chars": 98412 } },
    "oldestEntry": "2026-05-13T10:00:00.000Z",
    "newestEntry": "2026-05-13T11:42:11.000Z"
  },
  "entries": [
    {
      "toolCallId": "call_abc",
      "provider": "deepseek",
      "model": "deepseek-reasoner",
      "reasoning": "...",
      "charCount": 3128,
      "createdAt": "...",
      "expiresAt": "..."
    }
  ]
}
```

## Noti Operattivi

- **Tindif:** `cleanupReasoningCache()` jnaddaf l-entrati tal-memorja skaduti u jmexxi `DELETE FROM reasoning_cache WHERE expires_at <= unixepoch('now')`. Il-ħaddiema tal-kontroll tas-saħħa jsejħu dan perjodikament.
- **Irkupru mill-ħabta:** Wara bidu mill-ġdid, il-memorja hija vojta iżda ż- DB għadu jżomm entrati mhux skaduti. L-ewwel tfittxija għal `tool_call_id` partikolari hija hit DB ; lookups sussegwenti huma hits memorja.
- **Nota ta' aġġornament:** l-entrati baqgħu jippersistu qabel il-bidla tal-ispazju tal-isem provider/model jużaw id-diġest preċedenti u m'għadhomx jaqblu; jibqgħu SQLite sakemm jiskadu s-2 h TTL tagħhom u mbagħad jitnaddfu.
- **L-ebda raġunament, l-ebda cache:** `cacheReasoningFromAssistantMessage` jirritorna `0` meta l-messaġġ tal-assistent ma jkollu l-ebda qasam `reasoning_content` / `reasoning`, għalhekk tweġibiet li ma jaħsbux ma jiswew xejn.
- **Write huwa gated ukoll:** iż-żewġ siti tas-sejħiet `chatCore.ts` (non-streaming u streaming) sejħa biss `cacheReasoningFromAssistantMessage()` meta `requiresReasoningReplay(provider, model)` huwa `true` — l-istess predicat il-read side checks. Installazzjonijiet li qatt ma jmissu fornitur ta 'replay jieqfu jħallsu għall-kitba, l-aġġornament tal-indiċi, u l- try/catch fuq kull rispons li jġorr ir-raġunament.
- **Fornituri mhux stretti:** Meta `requiresReasoningReplay` huwa `false` u l-format fil-mira huwa OpenAI, it-traduttur** strixxi** kwalunkwe qasam `reasoning_content` minn messaġġi ħerġin — OpenAI Chat Completions ma jaċċettahx.

## Muse Opak-Reasoning Sjieda

Muse (`muse-code`) jirritorna raġunament opak marbut ma’ min iċempel (`encrypted_content`). Ir-replaying tagħha taħt kont differenti jew kredenzjali reminted ifalli upstream, għalhekk it-talbiet indiġeni OAuth jużaw sjieda fil-livell tas-sessjoni minflok rotazzjoni għal kull talba (`src/sse/services/museSessionOwnership.ts`, infurzat `src/sse/handlers/chat.ts`). Konnessjonijiet API-key magħżula b'mod espliċitu u konfigurazzjonijiet API-key-only iżommu r-rotot eżistenti tagħhom mingħajr din il-modalità ta' sjieda.

- Supply a stable session ID on every turn: `x-omniroute-session-id`, `x-omniroute-session`, `x-session-id`, or `x-codex-session-id`; alternattivament uża `prompt_cache_key`, `session_id`, `conversation_id`, jew `metadata.session_id` fil-korp (f'dik l-ordni ta' preċedenza). Ritorn IDs nieqes jew vojt 400 meta żewġ kontijiet OAuth indiġeni jew aktar huma attivi; b'kont OAuth wieħed m'hemm xejn li jdur għalih, għalhekk talba bħal din iżżomm ir-rotot mhux ippinjat. L-ambitu jinkludi OmniRoute API-key ID ta' min iċempel.
- Sessjonijiet indipendenti friski round-robin fuq kontijiet OAuth indiġeni attivi permessi mill-politika tal-konnessjoni API-key, ordnati minn konnessjoni ID. Round-robin taqbeż il-kontijiet b'konnessjoni cooldown, bi status terminali (`banned`, `expired`, `credits_exhausted`), jew model-locked għall-mudell mitlub; Il-fallimenti upstream ta' Muse jirreġistraw it-tkessiħ u l-istat tal-interruttur bħal fornituri oħra. Konnessjoni sfurzata b'mod espliċitu tevita round-robin għal sessjoni ġdida iżda ma tistax tegħleb sid eżistenti.
- Sakemm is-sid iservi rispons b'suċċess, sessjoni li s-sid tagħha ma jkunx disponibbli terġa' tiġi mitluba fuq kont b'saħħtu. Wara l-ewwel tweġiba b’suċċess, is-sessjoni tibqa’ mqabbda ma’ dak is-sid sakemm tkun ilha inattiva għal 30 jum (`MUSE_SESSION_IDLE_TTL_MS`).
- Kull dawra ta' kontinwazzjoni u riżultat ta' għodda tibqa' marbuta mas-sid tas-sessjoni: konnessjoni, identità tal-kont, u ġenerazzjoni ta' kredenzjali ta' inferenza, ikkontrollati mill-ġdid qabel tentattivi upstream, inklużi tentattivi mill-ġdid ta' aġġornament tal-kredenzjali. Rispons call IDs/item references u Chat Completions tool-call IDs iridu jkunu ġew irreġistrati għal dik is-sessjoni u l-ġenerazzjoni.
- SQLite `key_value` records fl-ispazju tal-isem `muse_session_ownership` (`src/lib/db/museSessionOwnership.ts`) jippersistu s-sjieda u l-cursor ta 'rotazzjoni madwar jerġa' jibda. Kull talba u tweġiba notifikata jġedded it-timbru tal-attività tas-sessjoni; sessjoni idle itwal minn `MUSE_SESSION_IDLE_TTL_MS` hija maqtugħa (pin tas-sid, bandiera moqdija u hashes opaque/reference reġistrati), l-aktar darba kull 10 minuti u f'lottijiet ilimitati, għalhekk replay aktar tard tal-istorja tagħha tonqos magħluqa bħala sid mhux magħruf. Ir-rekords fihom IDs konnessjoni u hashes tal-identità tal-kont, kredenzjali, kontenut opak, u referenzi ta 'kontinwazzjoni, mhux sigrieti jew storja ta' konversazzjoni. Il-klijenti għandhom iżommu u jibagħtu l-istorja sħiħa u r-raġunament opak tagħhom.
- Unknown or foreign opaque reasoning, a missing owner, an unavailable owner account, or a generation change with recorded history fails closed with an explicit 4xx/503 — never silent cross-account failover and never dropped reasoning.
- Ċavetta ta 'l-istess kont reminted tiġi adottata biss meta s-sessjoni ma rreġistrat l-ebda storja replayable; sessjonijiet reġistrati jibqgħu ifallu magħluqa sakemm jibdew friski.
- Rispons upstream vojt (`upstream_empty_response` / `empty_response`, xejn emess lil min iċempel) jerġa' jiġi ppruvat l-aktar darbtejn fuq l-istess sid, wara 0.5 s imbagħad 1.5 s (`MUSE_EMPTY_RESPONSE_RETRY_DELAYS_MS`). Jekk it-tentattivi kollha huma vojta, l-oriġinal 502 jintbagħat lura mingħajr cooldown jew breaker immarkar, għalhekk tweġiba flaky qatt ma jillokkja s-sid.
- It-talbiet kollha `muse-code` ta' bypass semantic-cache jaqra u jikteb, inkluż streaming jikteb, sabiex l-output opak fil-cache ma jistax jakkwista sid ta 'sessjoni differenti.

Gwardji tar-rigressjoni: `tests/unit/muse-session-ownership.test.ts`, `tests/unit/muse-session-ownership-retention.test.ts`, `tests/unit/muse-empty-response-retry.test.ts`, u `tests/unit/chatcore-semantic-cache.test.ts`.

## It-tkomplija ta' Cut Stream fil-Mira Li jmiss (opt-in)

Combo jimpenja mira ta 'streaming malli tkun ipproduċiet output, għalhekk qatgħa li tiġi aktar tard użata biex tilħaq il-klijent bħala falliment. Għal combos li jagħżlu, il-combo innifsu jista 'jerġa' jibda t-tweġiba fil-mira li jmiss tiegħu. Dan huwa separat mill-cache tar-raġunament ta 'hawn fuq (qatt ma jikteb għaliha) u mill-irkupru tal-istess mira `open-sse/services/streamRecovery.ts`.

- **Ippermetti:** il-bandiera tal-karatteristika `COMBO_STREAM_CHECKPOINT_ENABLED` (default** mitfi** ) u, fil-combo's** stess** config, `resumeStreamFromCheckpoint: true` flimkien ma' `reasoningCheckpointProviders` mhux vojt . Settings → defaults Combo qatt ma jagħtu l-ebda waħda.
- **Skop:** Streaming, talba għal Tlestija ta' Chat b'għażla waħda bi storja b'test sempliċi (l-ebda għodda, riżultati ta' għodda jew midja), l-ebda sessjoni marbuta jew mudell ippinjat, dispaċċ sekwenzjali (l-ebda hedging, l-ebda mira ta' prijorità protetta), u mira aktar tard li l-fornitur tagħha huwa elenkat. Xi ħaġa oħra żżomm l-imġieba tal-lum. Risposti, Messaġġi u Gemini native streams ma jerġgħux jitkomplew.
- **Punt ta' kontroll:** waqt li n-nixxiegħa tgħaddi, kull avveniment komplut jintbagħat mhux mibdul u t-test u r-raġunament sempliċi tiegħu jinżammu fil-memorja (l-aktar** 64 KiB** , qatt ma illoggjat). Raġunar iffirmat, encrypted jew moħbi jimmarka l-punt ta’ kontroll mhux komplut u punt ta’ kontroll mhux komplut qatt ma jintbagħat.
- **Il-qatgħa:** il-qafas `stream_error` tal-gateway, żball tat-trasport, jew korp li jispiċċa mingħajr terminal. Dak in-nuqqas jinżamm lura sakemm il-combo ikun jaf jekk it-tkomplija ħadmitx. Sejħa ta 'għodda, rifjut, diversi għażliet, terminal leġittimu, skonnettjar tal-klijent jew kwalunkwe qafas li l-combo ma jirrikonoxxix jispiċċa t-talba: il-fluss ikompli mhux mimsus.
- **Is-sostituzzjoni:** dispaċċ wieħed, għall-mira elenkata li jmiss li l-gradi normali tal-combo jammettu, bl-użu ta 'slot wieħed tal-baġit ta' tentattiv kondiviż u l-ebda combo, familja jew retry tat-trasport. Jirċievi t-test ikkunsinnat u r-raġunament bħala dejta kwotata mhux fdata f'messaġġ ewlieni tas-sistema (kordi f'forma ta' kredenzjali miktuba) u eżatt** ankra** : l-aħħar 64 punt tal-kodiċi tat-test imwassal. Jekk ma kien ingħata l-ebda test, is-sostitut sempliċement iwieġeb mir-raġunament.
- **Il-ħjata:** is-sostituzzjoni kollha tinqara l-ewwel (l-iktar** 64 KiB** u** 30 s** mill-qatgħa) u għandu jkollu terminal magħruf (`stop` jew `length`), l-ebda sejħa ta 'għodda u għażla waħda. Meta t-test ikun ġie kkunsinnat, l-ewwel karattri tiegħu għandhom ikunu daqs l-ankra eżattament (l-ebda normalizzazzjoni Unicode jew whitespace); l-eku jitneħħa darba. Il-klijent imbagħad jirċievi biss il-kliem wara l-ankra, fl-identità (`id`, `model`, `created`) tal-fluss li kien diġà qed jaqra, biċċa terminal waħda, it-trejler tal-użu tas-sostituzzjoni jekk bagħat wieħed, u `[DONE]` wieħed. Ir-raġunament tas-sostitut stess ma jintbagħatx.
- **Meta ma taħdimx:** l-ebda mira elenkata, ankra nieqsa, sostituzzjoni falluta jew ta 'daqs kbir, jew punt ta' kontroll mhux komplut. Il-klijent iżomm il-prefiss li diġà għandu u jirċievi l-falliment oriġinali, diġà sanitizzat.
- **Preċedenza:** jekk l-irkupru ta 'l-istess mira diġà solviet il-qatgħa, il-combo ma jara l-ebda qtugħ u ma jagħmel xejn. Għal qtugħ il-combo jista 'jerġa' jibda, it-tkomplija tal-combo tieħu preċedenza fuq il-kontinwazzjoni tan-nofs tan-nixxiegħa bl-istess mira (`STREAM_RECOVERY_MIDSTREAM_ENABLED`): il-combo jimmarka d-dispaċċ b'qasam tal-ġisem intern li jiġi mqaxxar qabel it-talba upstream, u l-handler upstream jaqbeż dik il-kontinwazzjoni (prova mill-ġdid qabel ma kwalunkwe output ma jiġix affettwat).
- **Kontabilità:** kull tentattiv reali, inkluż sostituzzjoni li ma tagħti xejn għall-klijent, jintbagħat permezz tal-mogħdija normali ta 'mudell wieħed u rreġistrat bħala talba combo.

Gwardja tar-rigressjoni: `tests/unit/combo-stream-checkpoint.test.ts`.

## Ara wkoll

- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — circuit breakers, cooldowns, model lockouts
- [TROUBLESHOOTING.md](../guides/TROUBLESHOOTING.md) — dijanjosi upstream 400s
- Sors: `src/lib/db/reasoningCache.ts`, `open-sse/services/reasoningCache.ts`, `open-sse/translator/index.ts`
- Migrazzjoni: `src/lib/db/migrations/033_create_reasoning_cache.sql`
- API rotta: `src/app/api/cache/reasoning/route.ts`
- Ħarġa oriġinali: #1628
