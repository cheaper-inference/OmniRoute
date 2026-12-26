# Compression Engines (සිංහල)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_ENGINES.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_ENGINES.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_ENGINES.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_ENGINES.md)

---

OmniRoute සම්පීඩනය engine contracts වටා ගොඩනගා ඇත. ප්රකාරයකට එක් engine එකක් සෘජුවම
(`caveman` හෝ `rtk`) හෝ engine කිහිපයක් අනුපිළිවෙළින් ක්රියාත්මක කරන නිර්ණායක stacked pipeline එකක් ධාවනය කළ හැක.

## මාතයන්

| මාදිලිය      | එන්ජින් මාර්ගය                                                                        | අපේක්ෂිත ආදානය                               |
| ------------ | ------------------------------------------------------------------------------------- | -------------------------------------------- |
| `off`        | කිසිවක් නැත                                                                           | නිශ්චිත විමසුම් සංරක්ෂණය                     |
| `lite`       | Caveman lite helpers                                                                  | අඩු අවදානම් සෑම විටම පිරිසිදු කිරීම          |
| `standard`   | Caveman                                                                               | ස්වභාවික භාෂා විමසුම් ඝනීභවනය                |
| `aggressive` | Caveman + history/tool summarizers                                                    | දිගු කතාබස් සැසි                             |
| `ultra`      | Caveman + pruning helpers                                                             | සන්දර්භ-සීමා ප්රතිසාධනය                      |
| `rtk`        | RTK                                                                                   | Terminal, shell, build, test, and git output |
| `omniglyph`  | OmniGlyph                                                                             | දේශීය සැපයුම්කරු වයරය මත රූපයක් ලෙස සන්දර්භය |
| `stacked`    | Pipeline. The request default is `session-dedup -> lite`. `rtk -> caveman` is opt-in. | මිශ්ර මෙවලම් ලොග් සහ ගද්ය, උපරිම ඉතිරිකිරීම් |

### OmniGlyph සම්පීඩන පැතිකඩ

`omniglyph` එන්ජිම (package `omniglyph`, 1.4.0+) නම් කරන ලද අර්ථකථන පැතිකඩක් පිළිගනී, එය
සම්පීඩන සැකසුම් වල `omniglyph.profile` හරහා ගෝලීයව හෝ
stacked pipeline හි පියවර වින්යාසය හරහා පියවරෙන් පියවර සකසා ඇත:

| පැතිකඩ        | සීමාව                                                                                                |
| ------------- | ---------------------------------------------------------------------------------------------------- |
| `aggressive`  | පෙරනිමි. ප්රකාශිත කුවිතාන්සි මනින ලද ප්රතිපත්තිය — රූප පද්ධතිය, මෙවලම් ලේඛන සහ ඝන ඉතිහාසය            |
| `balanced`    | සජීවී තත්ත්වය ස්වදේශීයව තබා ගනී, අවසාන හැරීම් 8 ආරක්ෂා කරයි, පැරණි සංවෘත ඉතිහාසය කඩා දමයි            |
| `coding-safe` | අධිකාරිය, මෙවලම් යෝජනා ක්රම සහ සජීවී මෙවලම් ප්රතිදානය ස්වදේශීයව තබා ගනී, අවසාන හැරීම් 12 ආරක්ෂා කරයි |
| `passthrough` | පරිවර්තනයකින් තොරව මාර්ගගත කරයි; එන්ජිම මඟ හරිනු ලැබේ                                                |

පැතිකඩක් යනු **සිවිලිමක් මිස බිම් මට්ටමක් නොවේ**: පැකේජයේ `mergeCompressionProfileOptions`
අමතන්නෙකුට පැතිකඩ වසා දැමූ අලාභදායක මංතීරුවක් නැවත විවෘත කිරීමට ඉඩ නොදේ, එබැවින් පියවරෙන් පියවර
`preserveSystemPrompt: false` මඟින් `coding-safe` යටතේ පද්ධති සම්පීඩනය නැවත සක්රිය කළ නොහැක.

මෙම කේත පදනම මත මනිනු ලැබේ: `coding-safe` සහ `balanced` මඟින් `minCompressChars` එහි
උපරිමයට ඔසවා පද්ධතිය, මෙවලම් යෝජනා ක්රම සහ මෙවලම් ප්රතිඵල ස්වදේශීයව තබා ගනී, එබැවින්
ඉතිහාසය තවමත් රැස් කර නොමැති සැසියක් `below_min_chars` හි නතර වන අතර එන්ජිම කිසිවක්
පරිවර්තනය නොකරයි. පෙරනිමිය ආරක්ෂිතම පැතිකඩට වඩා `aggressive` වීමට හේතුව එයයි.

පැකේජය එහි පරිසර වින්යාසයෙන් තමන්ගේම ආකෘති විෂය පථය සහ පැතිකඩ විසඳයි.
OmniRoute කිසි විටෙකත් තීරණය භාර නොදේ: ඇඩැප්ටරය ආකෘති දොරටුව පැකේජයේ වඩාත්ම සීමාකාරී
විෂය පථයට අමුණයි, එබැවින් සත්කාරක පරිසර සැකසුම් මඟින් OmniRoute හි මනින ලද කුවිතාන්සි
පසුකර අවසර ලැයිස්තුව පටු කළ හැකි මිස කිසි විටෙකත් පුළුල් කළ නොහැක.

## එන්ජින් රෙජිස්ට්රි

රෙජිස්ට්රි `open-sse/services/compression/engines/registry.ts` හි ජීවත් වේ. එන්ජින් හවුල් ගිවිසුමක් හෙළි කරයි:

- `id`: `caveman` හෝ `rtk` වැනි ස්ථායී එන්ජින් id
- `apply(text, config)`: ගොඩගැසූ නල මාර්ග භාවිතා කරන උරුම ක්‍රියාත්මක කිරීමේ මාර්ගය
- `compress(input, config)`: ප්‍රාථමික ක්‍රියාත්මක කිරීමේ මාර්ගය + සංඛ්‍යාලේඛන පෙළ ආපසු ලබා දෙයි
- `getConfigSchema()`: වලංගු වින්‍යාසයේ JSON-Schema වැනි හැඩය ලබා දෙයි
- `validateConfig(config)`: `{ valid, errors[] }` ආපසු ලබා දෙයි

ලියාපදිංචිය `registerCompressionEngine(engine)` (හෝ උසස් අවස්ථා සඳහා `registerEngine` ) භාවිතා කරයි, එය පිළිගැනීමට පෙර `assertValidEngine()` සහ `validateConfig(defaultConfig)` අමතයි. ධාවන වේලාවේදී එන්ජිමක් ඉවත් කිරීමට `unregisterCompressionEngine(id)` භාවිතා කරන්න.

`strategySelector.ts` සම්පීඩනය ක්‍රියාත්මක වීමට පෙර ගොඩනඟන ලද එන්ජින් ලියාපදිංචි කරයි. මෙය පෙරදසුන, ධාවන කාල සම්පීඩනය, ගොඩගැසූ මාදිලිය, පරීක්ෂණ සහ අනාගත එන්ජින් එකම ක්‍රියාත්මක කිරීමේ මාර්ගය භාවිතා කිරීමට ඉඩ දෙයි.

### MCP විස්තර සම්පීඩනය (අදාළ)

වෙනම රෙජිස්ට්‍රියක් රෙජිස්ට්‍රි මට්ටමේ — හි MCP මෙවලම් විස්තර පාරදත්ත සම්පීඩනය කරයි `open-sse/mcp-server/descriptionCompressor.ts` සහ [MCP-SERVER.md](../frameworks/MCP-SERVER.md) බලන්න. එය Caveman නීති නැවත භාවිතා කරන නමුත් මෙවලම් පාරදත්ත මත ක්‍රියා කරයි, ගෙවීම් ඉල්ලීම් නොකරයි.

### අතිරේක බිල්ට් එන්ජින්

Caveman, RTK සහ LLMLingua-2 වලින් ඔබ්බට, රෙජිස්ට්‍රිය විසින් විශේෂිත පාඩු රහිත / ව්‍යුහාත්මක එන්ජින් කිහිපයක් නැව්ගත කරයි (එක් කරන ලද නල මාර්ග, ක්‍රීඩා පිටිය සහ පරීක්ෂණ මගින් භාවිතා කරනු ලැබේ):

| එන්ජිම             | හැඳුනුම්පත       | එය කරන්නේ කුමක්ද                                                                                                                                                                                       |
| ------------------ | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| CCR                | `ccr`            | Content-Compress-Retrieve (H4): විශාල එක ළඟ ඇති පෙළ කොටස් අන්තර්ගත-ලිපින යොමු කිරීම් සමඟ ප්‍රතිස්ථාපනය කරයි, එබැවින් repeated/large බ්ලොක් එක් වරක් යවා ඉන් පසුව යොමු කෙරේ.                            |
| ප්රධාන කාමරය       | `headroom`       | SmartCrusher (H3 + N5): සමජාතීය JSON-array payloads තීරු `[N rows]` ආකෘතියකට පාඩු රහිත වගු සංයුක්ත කිරීම.                                                                                              |
| අයනීකාරකය          | `ionizer`        | ඉතා විශාල සමජාතීය කුට්ටි සඳහාHead/middle/tail පේළි නියැදීම, ඉලිඩ් මැද CCR අන්තර්ගත-ආමන්ත්‍රණය කරන ලද යොමුවක් ලෙස ගබඩා කිරීම.                                                                           |
| සැසිය-ඩිඩප්        | `session-dedup`  | අන්තර්ගතය-ආමන්ත්‍රණය කරන ලද හරස්-හැරීම අඩුකිරීම (TokenMizer-inspired): එම සැසියේම පෙර හැරීම්වල දැනටමත් දැක ඇති elides පෙළ.                                                                             |
| කියවීමේ ජීවන චක්රය | `read-lifecycle` | ඇතුළත් වීම, පෙරනිමිය අක්‍රියයි. කියවීමේ මෙවලමක් හකුළයි-ප්‍රතිඵලය කෙටි අංකුරයකට එක් වරක් දැඩි ලෙස පසුව Read/Write එකම මාර්ගය ස්පර්ශ කරයි. අලාභ සහ අර්ථකථනය: එය කලින් හරවා යවා ඇති පණිවිඩයක් නැවත ලියයි. |

**CCR retrieve-protocol උපදෙස් (#8033):** ප්‍රථම වරට CCR ≥ 1 වාරණ ඉල්ලීමක් ප්‍රතිස්ථාපනය කරන විට, එන්ජිම තනි, idempotent `system` පණිවිඩයක් ( `[CCR protocol]` සෙන්ටිනල් සමඟ ප්‍රමුඛව) පෙරනිමිති → මෙවලම් කොන්ත්‍රාත්තුවේ සලකුණු කරන්නාට උගන්වයි: `[CCR retrieve hash=<24hex> chars=N]` මාකර් යන්නෙන් අදහස් කරන්නේ කුමක්ද, හෑෂ් වාචිකව පිටපත් කළ යුතු බව (සියලුම හේතු 24 hex හි — අක්ෂර 24 විය හැකිය "බ්ලොක් කර නැත" යන්න මග හැරේ), සහ `[dedup:ref sha=...]` මාකර් යන්නෙන් අදහස් කරන්නේ "ඉතිහාසය දෙස ආපසු හැරී බැලීම" මිස "මෙවලම අමතන්න" නොවේ. නෝට්ටුව එන්නත් කර ඇත** අමතන්නාගේ ප්‍රචාරණය කරන ලද `tools[]` එය සැබවින්ම `omniroute_ccr_retrieve` වෙත ළඟා විය හැකි බව ඔප්පු කළ විට පමණි** ( `open-sse/services/compression/engines/ccr/protocolInstruction.ts` හි`callerSupportsCcrRetrieve()` ) — එම මෙවලම නොමැති සරල OpenAI-අනුකූල ඇමතුම්කරුවෙකුට කිසිවිටෙක ළඟා විය නොහැකි දෙයක් ඇමතීමට උපදෙස් නොලැබේ. එන්නත් කිරීමට පෙර මුරකරු සඳහා පණිවිඩ ඉතිහාසය පරිලෝකනය කිරීමෙන් Idempotency බලාත්මක කරනු ලැබේ, එබැවින් බහු-හැරවුම් ඉල්ලීම් (පෙර පණිවිඩ නැවත ධාවනය කරන) වාරයකට වරක් සටහන ගොඩ නොගසයි.

### අදාළත්වය

`compressToolResults` පියවර සැකසුම පෙරනිමියෙන් අක්‍රියයි. මෙම අලාභ තෝරා ගැනීම, පෙළ-පමණක් OpenAI කතාබස් සහ Anthropic මෙවලම් ප්‍රතිඵල අවම වශයෙන් අකුරු 1,000ක අකුරු සමඟින් නවතම පරිශීලක හැරීමට එරෙහිව ලකුණු කරයි. එය ප්‍රතිඵල දෝෂ ලෙස සලකුණු කර ප්‍රභව කේතය මෙන් පෙනෙන ප්‍රතිදානය තබයි. හිස් රේඛා, මාර්ක්ඩවුන් ශීර්ෂයන්, පේළිගත කේතය, වැටක් සහිත කේත කුට්ටි සහ අංක සහිත රේඛා, මාර්ග, URLs, දෝෂ උපසර්ග, අට්ටි රාමු, හෝ `key=value` යුගල අක්ෂර අයවැයෙන් පිටත රඳවා ඇත.

## ගුහා මිනිසා

Caveman මාදිලිය සාමාන්‍ය ගද්‍යයේ අර්ථකථන ඝනීභවනය කෙරෙහි අවධානය යොමු කරයි:

- වැටක් සහිත කේත කුට්ටි, URLs, JSON, මාර්ග සහ ව්‍යුහගත දත්ත සංරක්ෂණය කරයි; වැටක් නොමැති බහු-රේඛා කේතය ආරක්ෂා වන්නේ එහි ප්‍රබල බහුතරයක් කේතය (`caveman.ts:241`) ලෙස පෙනෙන විට පමණි.
- ෆිලර්, හෙජින්, පුනරාවර්තන සන්දර්භය සහ වාචික සම්බන්ධක වාක්‍ය ඛණ්ඩය ඉවත් කරයි
- `open-sse/services/compression/rules/` හි භාෂා දැනුවත් ගොනු රීති ඇසුරුම් සඳහා සහය දක්වයි
- උරුමය `standard`, `aggressive`, සහ `ultra` මාතයන් හරහා පවතී

උපකරණ පුවරුව මතුපිට `Dashboard -> Context & Cache -> Caveman` වේ.

Caveman upstream `~75%` අඩු ප්‍රතිදාන ටෝකන, `22-87%` පරාසයක් සහිත මිණුම් සලකුණු වල `65%` සාමාන්‍ය ප්‍රතිදාන ඉතුරුම් සහ `~46%` ආදාන-සම්පීඩන මෙවලමක් වාර්තා කරයි. OmniRoute ගොඩගැසූ prompt/context ඉතුරුම් ලේඛනගත කිරීමේදී Caveman ආදාන පැත්තේ අංකය භාවිතා කරයි; Caveman ප්‍රතිදාන මාදිලිය වෙනම ප්‍රතිචාර-හැසිරීමේ අංගයක් ලෙස පවතී.

## RTK

RTK මාදිලිය විධාන සහ මෙවලම් ප්‍රතිදානය කෙරෙහි අවධානය යොමු කරයි:

- `git status`, `git branch`, `git diff`, Vitest/Jest/Pytest, Cargo/Go පරීක්ෂණ, TypeScript/Vite/Webpack builds, ESLint, npm audit/installs, Docker logs, shell `find`/`grep`, stack traces, සහ generic logs වැනි ප්‍රතිදාන පන්ති හඳුනා ගනී.
- `open-sse/services/compression/engines/rtk/filters/` වෙතින් බිල්ට් JSON ෆිල්ටර යොදයි (ගණනය සඳහා `ls open-sse/services/compression/engines/rtk/filters/*.json | wc -l` ධාවනය කරන්න)
- RTK-විලාසයේ ප්‍රකාශන නල මාර්ගයට සහය දක්වයි: ANSI ඉවත් කිරීම, ප්‍රතිස්ථාපනය කිරීම, තරඟ-ප්‍රතිදාන කෙටි-පරිපථය, strip/keep රේඛා, පේළියකට කපා හැරීම, head/tail/max-line කප්පාදුව සහ මත-හිස් වැටීම
- `.rtk/filters.json` හි විශ්වාසදායක ව්‍යාපෘති පෙරහන් සහ `DATA_DIR/rtk/filters.json` හි ගෝලීය පෙරහන් සඳහා සහය දක්වයි
- තීරු ANSI අනුක්‍රම, ප්‍රගති ශබ්දය, නැවත නැවත රේඛා, සහ ප්‍රයෝජනවත් නොවන බොයිලේරු තහඩුව
- ක්‍රියාකාරී අසාර්ථකවීම්, අනතුරු ඇඟවීම්, සාරාංශ, වෙනස් කළ ගොනු සහ වලිග සන්දර්භය ආරක්ෂා කරයි
- රේඛා අදියර හරහා ධාවන ප්‍රතිඵල රේඛා (`VET_OK`, `exit code 0`, `SUCCESS`, එහිම `[rtk:...]` සලකුණු) ආරක්ෂා කරයි: `error`/`fail` විලාස රෝග විනිශ්චය පමණක් පෙර ආරක්‍ෂා කර ඇත, එබැවින් එක් `warning:` රේඛාවකට ගැලපෙන ඇතුළත් ලැයිස්තුවක් ධාවනය සමත් වූ බවට ඇති එකම සාක්ෂිය මකා දැමීය
- පෙරහනක රේඛා-මැකීමේ අදියර ක්‍රියාත්මක කරයි (`includePatterns` / `dropPatterns` / `collapsePatterns`) විධානය තහවුරු කළ විට (අනාවරක විශ්වාසය `>= 0.5`, හෝ පෙරහනගේම විධාන රටාව ගැලපේ), මන්ද පෙරහන තේරීම ද අන්තර්ගත regexes වෙත ආපසු වැටෙන නිසා සහ `git-branch` අන්තර්ගත පහරක් විශ්වාසය `0.25`: `* bullet` පේළි දෙකට ගැළපෙන පරිදි `cat README.md` නැවත පැමිණේ
- ගොනුවකට ගොනු කිහිපයක් (`--- path ---`, `=== path ===`, `<file path=...>`) ඒකාබද්ධ කරන මෙවලම් ප්‍රතිඵලයක් elides , එම නිසා මැද ඇති ගොනු එක් සම්පූර්ණ-blob head/tail කැපුමක් පිටුපස අතුරුදහන් වීම වෙනුවට ඒවායේ ශීර්ෂකය සහ අන්තර්ගතය තබා ගනී.
- සත්‍යාපනය කළ කළමනාකරණ මාර්ග හරහා recovery/debugging සඳහා නැවත සකස් කරන ලද අමු ප්‍රතිදානය විකල්ප වශයෙන් රඳවා ගත හැක

උපකරණ පුවරුව මතුපිට `Dashboard -> Context & Cache -> RTK` වේ.

අභිරුචි පෙරහන් සඳහා මෙහෙයුම් විස්තර, විශ්වාසය, සත්‍යාපනය, සහ raw-output recovery සජීවීව [`RTK_COMPRESSION.md`](./RTK_COMPRESSION.md).

RTK upstream විධාන-ප්‍රතිදාන සම්පීඩනය සඳහා `60-90%` ඉතුරුම් වාර්තා කරයි. එහි README උදාහරණය `~118,000` ටෝකනවල සිට `~23,900`, හෝ `79.7%` සුරකින ලද මිනිත්තු 30 Claude කේත සැසියක් පෙන්වයි.

## LLMLingua-2 (අර්ථාර්ථ කප්පාදුව)

LLMLingua-2 මාදිලිය සිදු කරයි** අර්ථකථන සංකේත කප්පාදුව** කුඩා ONNX ටෝකන් වර්ගීකාරකයක් භාවිතා කරමින් ගද්‍ය මත, රීති මත පදනම් වූ Caveman සහ RTK එන්ජින් වලට අනුපූරකව:

- පද්ධති නොවන පණිවිඩවල පමණක් ගද්‍ය සම්පීඩනය කරයි; වැටක් සහිත කේත කුට්ටි සහ අනෙකුත් සංරක්ෂණය කරන ලද ඉදිකිරීම් කිසි විටෙකත් වෙනස් නොවේ
- සේවක ත්‍රෙඩ් එකක `@atjsh/llmlingua-2` පසුපෙළ (ONNX හරහා `@huggingface/transformers`) ධාවනය කරයි, එබැවින් ආදර්ශ අනුමානය කිසි විටෙකත් ඉල්ලීම් සිදුවීම් ලූපය අවහිර නොකරයි
- වේ** ගොඩගැසිය හැකි** (`stackPriority` 35): ගොඩගැසී ඇති නල මාර්ගයක එය ව්‍යුහාත්මක එන්ජින් (CCR, session-dedup, headroom, Caveman) පසුව ධාවනය වන නමුත් `ultra` පෙර, අර්ථකථන කප්පාදුව දැනටමත් ව්‍යුහාත්මකව සම්පීඩිත පෙළ — මත වඩාත් ඵලදායී වන බැවින් `rtk -> caveman -> llmlingua`
- **අසාර්ථක-ඕනෑම දෝෂයක් මත විවෘත වේ** (අතුරුදහන් විකල්ප ඩෙප්ස්, වර්කර් ස්පෝන්, ආදර්ශ පැටවීම, අනුමාන, හෝ කල් ඉකුත්වීම) → මුල් පිටපත නොවෙනස්ව ආපසු ලබා දෙනු ඇත, කිසි විටෙකත් දෝෂයක් නොවේ

එන්ජිම පිහිටීම: `open-sse/services/compression/engines/llmlingua/`. උපකරණ පුවරුව මතුපිට `Dashboard -> Context & Cache -> LLMLingua` වේ.

### ආකෘති

පෙරනිමි ආකෘතිය වේ**TinyBERT** (`atjsh/llmlingua-2-js-tinybert-meetingbank`, ~ 57 MB, වේගවත්). ඉහළ නිරවද්යතාවකි** BERT-පදනම** මාදිලිය (`Arcoldd/llmlingua4j-bert-base-onnx`, ~ 710 MB) එන්ජින් වින්‍යාසය `model` ක්ෂේත්‍රය හරහා ලබා ගත හැකිය. `@huggingface/transformers` පළමු ඇමතුමේදීම HuggingFace Hub වෙතින් `${DATA_DIR}/models/llmlingua` වෙත තෝරාගත් ආකෘතිය අලස ලෙස බාගත කරයි (`modelStore.ts`); `modelPath` වින්‍යාසය ප්‍රතික්‍ෂේප කිරීම වෙනුවට එය දේශීය පිටපතකට යොමු කරයි (නොබැඳි / වායු පරතරය සහිත ස්ථාපනයන්).

### විකල්ප පරායත්තතා සහ ඉල්ලුම මත ස්ථාපනය

කප්පාදු කළ හැකි LLMLingua ධාවන කාල peer stack වේ** විකල්ප** . පැකේජ දෙකක් `package.json` හි `optionalDependencies` ලෙස ප්‍රකාශ කර තබා ඇත** බාහිර** නිෂ්පාදන ගොඩනැගීමෙන් (`scripts/build/prepublish.ts` ඒවා බණ්ඩල් නොකරයි):

| පැකේජය               | අනුවාදය (පින්) | සටහන්                                                       |
| -------------------- | -------------- | ----------------------------------------------------------- |
| `@atjsh/llmlingua-2` | `2.0.5`        | ඇතුල්වීමේ පැකේජය; අනෙක් අය සම වයසේ මිතුරන් ලෙස ප්‍රකාශ කරයි |
| `js-tiktoken`        | `^1.0.20`      | ටෝකනයිසර්                                                   |

`@huggingface/transformers` `^4.2.0` හි සවි කර ඇත (දේශීය කාවැද්දීම් මාර්ගය සමඟ බෙදාගෙන ඇති අතර ස්වාධීන බණ්ඩලය තුළද සොයා ගනු ලැබේ); `@atjsh/llmlingua-2@2.0.5` එය `"^3.5.2 || ^4.0.0"` සමඟින් සමාන කරයි, එබැවින් Transformers.js v3 සහ v4 දෙකම සහය දක්වයි. 2.0.4 සිට, `@atjsh/llmlingua-2` තවදුරටත් `@tensorflow/tfjs` අවශ්‍ය නොවේ, එමඟින් SLM තොගයෙන් විශාලතම තනි දායකයා (TensorFlow.js) ඉවත් කරන ලදී. ඉහත පැකේජ දෙක පමණක් කප්පාදු කළ හැකි SLM සම වයසේ මිතුරන් වේ. සම්මත `npm install` (dev) මඟින් විකල්ප පරායත්තතා ඉවත් නොකළහොත් විකල්ප තොගය ස්වයංක්‍රීයව ස්ථාපනය කරයි.

**ඇයි ඉල්ලුම මත:** npm-ප්‍රකාශිත පැකේජය, ස්වාධීන බණ්ඩලය සහ Docker රූප නැව** තොරව** මෙම deps සිහින්ව සිටීමට. ඔවුන් නොමැති විට, සේවකයාගේ යැපුම් ද්වාරය ( `worker.ts` හි `@atjsh/llmlingua-2` විසදුම් පරීක්ෂණයක්) අසමත් වන අතර එන්ජිම** අසාර්ථක - නිහඬව විවෘත වේ** — LLMLingua තේරීම no-op එකක් බවට පත් වේ (පෙළ නොවෙනස්ව ආපසු එවන ලදී, කිසිදු දෝෂයක් ලොග් වී නොමැත). කප්පාදු කරන ලද පරිසරයක එය සක්රිය කිරීමට, විකල්ප තොගය ස්ථාපනය කරන්න:

```bash
# pin to the versions declared in package.json optionalDependencies
npm install @atjsh/llmlingua-2@2.0.5 js-tiktoken
```

`@tensorflow/tfjs` ඉවත් කිරීම (2.0.4 +) කලින් ප්‍රමුඛ වූ ~ 800 MB දායක — ඉවත් කරයි ඉතිරි අඩිපාර transformers.js + onnxruntime-node ධාවන කාල වේ, සහ TinyBERT ආකෘතිය (~ 57 MB හරහා බාගත කර නැත).

පරිසරය අනුව:

- **දේව් / `npm install`** ඔබ `--omit=optional` (හෝ `--no-optional`) සමත් වුවහොත් මිස — ස්වයංක්‍රීයව ස්ථාපනය වේ. ක්‍රියාමාර්ග අවශ්‍ය නැත.
- **ගෝලීය npm (`npm i -g omniroute`) / ස්වාධීන** — ස්ථාපනය කරන ලද පැකේජ නාමාවලිය තුළ ඉහත ස්ථාපන විධානය ක්‍රියාත්මක කරන්න, නැතහොත් විකල්ප deps ඉවත් නොකර නැවත ස්ථාපනය කරන්න.
- **Docker** — ව්‍යුත්පන්න රූප ස්තරයක් තුළ ස්ථාපන විධානය එක් කරන්න; ප්‍රකාශිත රූපය මෝස්තරයෙන් සිහින් ය.
- **VPS (PM2)** — යෙදුමේ `node_modules` වෙත ස්ථාපනය කරන්න, ඉන්පසු ක්‍රියාවලිය නැවත ආරම්භ කරන්න එවිට සේවකයා ගේට්ටුව නැවත පරීක්ෂා කරයි.
- **Next.js ස්වාධීන (`npm run build` → `.build/next/standalone/server.js`)** . විධානය දේශීය පරායත්තතා පරීක්ෂා කරයි, Next.js ගොඩනඟයි, ගොඩනැගීම සාර්ථක වූ පසු `scripts/build/colocate-standalone.mjs` ධාවනය කරයි. කොලොකේෂන් ස්ක්‍රිප්ට් සේවකයා esbuild සමඟ බණ්ඩල් කරන අතර එහි විකල්ප පරායත්තතා Next.js ට්‍රේස් එක මග හරින නිසා ස්වාධීන ගසට පිටපත් කරයි. Colocation idempotent වන අතර, එහි පරායත්තතා නොමැති විට එන්ජිම විවෘත වීම අසාර්ථක වේ.

**එය සක්‍රිය බව තහවුරු කරන්න:** තෝරා ගත් LLMLingua සමඟ, සැබෑ ගද්‍යය සැබවින්ම හැකිලෙනු ඇත (එන්ජිම අසාර්ථක-විවෘත වීම නවත්වයි), සහ පළමු ඉල්ලීම මඟින් මාදිලිය `${DATA_DIR}/models/llmlingua` වෙත බාගත කිරීම අවුලුවයි. ගේට්ටුව හිතාමතාම අනෙක් සම වයසේ මිතුරන් ESM-පමණක් `@atjsh/llmlingua-2` — පමණක් පරීක්ෂා කරන අතර — පවතින විට පවා `require.resolve` ඔවුන් මතට විසි කරයි, එබැවින් `import()` වේලාවේදී කිසියම් සම වයසේ මිතුරෙකු සැබෑ ලෙසම අතුරුදහන් වී ඇත්නම් සේවකයා තවමත් අසාර්ථක වේ.

## ස්තරගත නළ මාර්ග

ස්තරගත ප්රකාරය නළ මාර්ග පියවර අනුපිළිවෙළින් ධාවනය කරයි. පෙරනිමිය වන්නේ:

```txt
rtk -> caveman
```

විධාන ප්රතිදානය මානව හෝ සහායක ගද්ය සමඟ ඒකාබද්ධ කරන ප්රේරකයක් සහිත කේතකරණ නියෝජිත සැසි සඳහා මෙය භාවිත කරන්න. RTK පළමුව අනවශ්ය ඝෝෂාකාරී මෙවලම් ලොග් අඩු කරයි, ඉන්පසු Caveman ඉතිරි ස්වාභාවික භාෂාව සම්පීඩනය කරයි.

නළ මාර්ග පියවර සම්පීඩන සැකසුම් තුළ `stackedPipeline` මඟින් හෝ සම්පීඩන සංයෝජන හරහා වින්යාස කෙරේ.

එන්ජින් දෙකම එකම සුදුසු දත්ත කොටස අඩු කරන විට, ඉතිරිකිරීම් සංයුක්ත වේ:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## MCP ප්රවේශ්යතා වෘක්ෂ පෙරහන

MCP ප්රවේශ්යතා-වෘක්ෂ ස්මාර්ට් පෙරහන යනු ප්රේරක හෝ සන්දර්භය මත නොව MCP **මෙවලම් ප්රතිඵල** මත ධාවනය වන පශ්චාත්-ක්රියාත්මක සම්පීඩන ස්තරයකි. එය Playwright, computer-use, සහ browser-automation MCP සේවාදායක වැනි මෙවලම් මඟින් ආපසු ලබා දෙන විස්තරාත්මක ප්රවේශ්යතා-වෘක්ෂ සහ බ්රවුසර ස්නැප්ෂොට් දත්ත කොටස් ඉලක්ක කරයි.

### එය කරන දේ

1. **අනවශ්ය දත්ත ඉවත් කිරීම** — හිස් සාමාන්ය/පෙළ ඇතුළත් කිරීම් (`- generic:`, `- text: ""`) ඉවත් කරයි
2. **සහෝදර මූලද්රව්ය හකුළීම** — අඛණ්ඩ පේළි ≥ `collapseThreshold` (පෙරනිමිය 30) ව්යුහාත්මක පුනරාවර්තන වන විට, ඒවා පළමු `collapseKeepHead` (පෙරනිමිය 10) පේළි + සංඛ්යා සාරාංශයක් + අවසන් `collapseKeepTail` (පෙරනිමිය 5) පේළි බවට හකුළයි
3. **Ref සංරක්ෂණය** — Playwright/computer-use සඳහා අවශ්ය `[ref=eXX]` නැංගුරම් කිසිවිටෙක වෙනස් නොකෙරේ
4. **දෘඪ කප්පාදුව** — හකුළීමෙන් පසුවත් පෙළ `maxTextChars` (පෙරනිමිය 50,000) ඉක්මවන්නේ නම්, නියෝජිතයාට දිගටම වැඩ කළ හැකි වන පරිදි සංචාලන ඉඟියක් සමඟ එය කප්පාදු කරයි

### එන්ජිමේ පිහිටීම

```txt
open-sse/services/compression/engines/mcpAccessibility/
  index.ts            ← smartFilterText() පිවිසුම් ස්ථානය
  collapseRepeated.ts ← සහෝදර-හකුළීමේ ඇල්ගොරිතමය
  constants.ts        ← DEFAULT_MCP_ACCESSIBILITY_CONFIG
```

### වින්යාසය

ගෝලීය සැකසුම්වල `compression.mcpAccessibility` මඟින් පාලනය කෙරේ (සංක්රමණය 056). පෙරනිමි වින්යාසය:

```json
{
  "enabled": true,
  "maxTextChars": 50000,
  "collapseThreshold": 30,
  "collapseKeepHead": 10,
  "collapseKeepTail": 5,
  "minLengthToProcess": 2000
}
```

පෙරහන යොදනු ලබන්නේ `type` අගය `"text"` වන සහ දිග `minLengthToProcess` ඉක්මවන මෙවලම්-ප්රතිඵල දත්ත කොටස්වලට පමණි. එය ප්රේරක සම්පීඩනයට හෝ ඉල්ලීම් දත්ත කොටස්වලට බලපාන්නේ නැත.

### අපේක්ෂිත ඉතිරිකිරීම්

පිටුවේ සංකීර්ණත්වය අනුව, බ්රවුසර ස්නැප්ෂොට් මෙවලම් ප්රතිඵල මත 60–80% කි. හකුළීමේ ඇල්ගොරිතමය පේළි ගණන අනුව O(n) වන අතර නොසැලකිය හැකි ප්රමාදයක් එක් කරයි.

### මෙම පෙරහන සහ ඉහත සම්පීඩන එන්ජින් අතර වෙනස

| අංගය         | Caveman / RTK / Stacked   | MCP ප්රවේශ්යතා පෙරහන                   |
| ------------ | ------------------------- | -------------------------------------- |
| ඉලක්කය       | ඉල්ලීම් ප්රේරක / සන්දර්භය | MCP මෙවලම් ප්රතිඵල                     |
| ප්රේරකය      | සම්පීඩන ප්රකාර සැකසුම     | `compression.mcpAccessibility.enabled` |
| විෂය පථය     | සියලුම SSE පණිවිඩ         | මෙවලම් ප්රතිඵල පමණි                    |
| Ref නැංගුරම් | අදාළ නොවේ                 | කොන්දේසි විරහිතව සංරක්ෂණය කෙරේ         |

---

## සම්පීඩන සංයෝජන

සම්පීඩන සංයෝජන යනු මාර්ගගත කිරීමේ සංයෝජනවලට පැවරිය හැකි නම් කළ සම්පීඩන පැතිකඩ වේ:

- `compression_combos`: මාදිලිය, නළ මාර්ගය, RTK වින්යාසය, භාෂා වින්යාසය සහ පෙරනිමි සලකුණ ගබඩා කරයි
- `compression_combo_assignments`: සම්පීඩන සංයෝජනයක් මාර්ගගත කිරීමේ සංයෝජනයකට සිතියම්ගත කරයි
- ධාවනකාල අනුකලනය සාමාන්ය සංයෝජන අතික්රමණවලට පෙර පවරා ඇති සම්පීඩන සංයෝජනයක් විසඳයි
- විශ්ලේෂණවල `compression_combo_id` සහ `engine` ඇතුළත් වේ

උපකරණ පුවරුවේ ස්ථානය: `Dashboard -> Context & Cache -> Compression Combos`.

## පූර්ව අවශ්‍යතා / ක්‍රියාකරු මාර්ගෝපදේශය (CCR සහ සැසිය-ඩෙඩප්)

CCR (`ccr`) සහ `session-dedup` අකුරු ප්‍රතිස්ථාපනය කිරීම හෝ elide කිරීම සහ අත්හැරීම a** සලකුණ** පිටුපසින්. මෙම කොටස සේවාලාභියෙකු රැහැන්ගත කිරීම, සලකුණු දෙක කියවීම සහ ඉවත් කළ අන්තර්ගතය ලබා ගැනීම හෝ රෝග විනිශ්චය කිරීම සඳහා ක්‍රියාකරු යොමුවයි. එක් එක් එන්ජිමෙහි යාන්ත්රික ඉහත ආවරණය කර ඇත; මෙය "මම එය ධාවනය කරන්නේ කෙසේද" ස්ථරයයි.

### ප්‍රවාහන සහ අවසන් ස්ථාන

CCR මෙවලම් නිරාවරණය කරන MCP සේවාදායකයට ආකාර තුනකින් ළඟා විය හැකිය. පෙරනිමි පාදය URL `http://localhost:20128` (`OMNIROUTE_BASE_URL`):

| ප්රවාහන                                      | URL / විධානය                            | සටහන්                                                                                                                                      |
| -------------------------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| ප්‍රවාහ කළ හැකි HTTP (සේවාදායකයා, නිර්දේශිත) | `http://localhost:20128/api/mcp/stream` | අවසාන ලක්ෂ්‍යය වත්මන් MCP සේවාදායකයින් සමඟ කතා කරයි.                                                                                       |
| Legacy SSE singleton                         | `http://localhost:20128/api/mcp/sse`    | පැරණි තනි ප්රවාහනය. එය** වසා දමයි** ප්රවාහය කළ හැකි සැසි; `/api/mcp/stream` ට එරෙහිව `streamable-http` සේවාදායකයන් භාවිතා කරන්න, මෙය නොවේ. |
| stdio                                        | `omniroute --mcp`                       | ක්‍රියාවලියට හේතු වන IDE MCP වින්‍යාසය සඳහා. `--dev` ධජයක් නොමැත; `omniroute --mcp` යනු stdio පිවිසුම් ස්ථානයයි.                           |

### ගබඩා ස්ථර (නැවත ආරම්භ කිරීමේදී ඉතිරිව ඇති දේ)

CCR යනු a** ද්වි-ස්ථර** ගබඩාව, මතකයේ පමණක් නොවේ:

- **මතකයේ උණුසුම් ස්ථරය** — per-block cap 2 MiB, per-principal 16 MiB, global 64 MiB. 24 h TTL (උපරිම දින 7) වෙත පෙරනිමි ඇතුළත් කිරීම්. මතකයෙන් සම්පූර්ණ MCP ලබා ගැනීම 256 KiB ට සීමා කර ඇත; විශාල ඕනෑම දෙයක් තවමත් පරාසයක / grep මාතයන් හරහා ළඟා විය හැක.
- **කල් පවතින SQLite ස්ථරය** (`ccr_blocks`, `COMPRESSION_CCR_DURABLE_STORE`, පෙරනිමියෙන් සක්‍රියයි) — මතකයේ ඇති ස්ථරයට පිටුබලය දෙයි, එබැවින් බ්ලොක් එකක් LRU ඉවත් කිරීම, නැවත ආරම්භ කිරීම හෝ වෙනත් අවස්ථාවක ගොඩබෑමකින් බේරෙයි. පේළිය බ්ලොක් එකේ TTL තබා ගනී, එබැවින් එහි TTL පසු කර ඇති බ්ලොක් එකක් ස්ථර දෙකෙන් ඉවත් වී ඇත.

මුරකරුවන් තිදෙනෙක් කල් පවතින ස්ථරයට සීමා වූ — රඳවා තබා ගනී, බ්ලොක් මතකය පවතින්නේ:

1. අවහිරය අවසන්** 512 KB** (`MAX_DURABLE_BLOCK_BYTES`);
2. ධාවන කාලය වලාකුළු ධාවන කාලයකි (දේශීය තැටියක් නොමැත);
3. `COMPRESSION_CCR_DURABLE_STORE=false`.

එබැවින් "බ්ලොක් අතුරුදහන්" යනු බ්ලැන්කට් නැවත ආරම්භ කිරීමේ කතාවක් නොවේ: දේශීය, වලාකුළු නොවන ධාවන කාලයක sub-512 KB බ්ලොක් එකක් එහි කල්පවත්නා ලිවීම සාර්ථක වූවා නම්, එහි TTL අවසන් වන තෙක් කල් පවතින ස්ථරය හරහා නැවත ආරම්භ කිරීමෙන් බේරී ඇත. එම ලිවීම හොඳම උත්සාහයක් වන අතර ඉල්ලීම් මාර්ගයෙන් ඉවතට දිව යයි: කල් පවතින ලිවීම් 1,000ක් දැනටමත් ඉතිරිව තිබියදී එය අතහැර දමනු ලැබේ, SQLite ලිවීමේ දෝෂයක් ලොග් වී ඇත (`[ccr] durable persist failed`) සහ නැවත උත්සාහ නොකෙරෙන අතර, කල් දැමූ ලිවීම් ධාවනයට පෙර බිඳ වැටීමකින් එයද අහිමි වේ. එවැනි අවහිරයක් මතකය පමණක් පවතින අතර නැවත ආරම්භ කිරීමෙන් පසු අතුරුදහන් වේ. විචල්‍යය සඳහා [පරිසර යොමුව](../reference/ENVIRONMENT.md) බලන්න.

### සලකුණු දෙක

| මාර්කර්                               | අර්ථය                                                                                                                         | ආකෘතිය කළ යුතු දේ                                                                                                                                                                                         |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[CCR retrieve hash=<24hex> chars=N]` | විශාල බ්ලොක් එකක් අන්තර්ගත-ආමන්ත්‍රණය කර ගබඩා කර ඇත.                                                                          | සමඟ `omniroute_ccr_retrieve` අමතන්න** 24-හෙක්ස් හැෂ් වාචිකව පිටපත් කර ඇත** මුල් පිටපත නැවත ලබා ගැනීමට.                                                                                                    |
| `[dedup:ref sha=…]`                   | `session-dedup` elided පෙළ දැනටමත් එම සැසියේ පෙර හැරීමකදී යවා ඇත. මෙය අ** හිතාමතා ආපසු හැරී බැලීම** , පාඩුවක් හෝ දෝෂයක් නොවේ. | කරන්න** නැත** ඕනෑම මෙවලමක් අමතන්න සහ කරන්න** නැත** එය "ප්රතිසංස්කරණය" කිරීමට උත්සාහ කරන්න. පාඨයේ පළමු සිදුවීම කැනොනිකල් පිටපතයි; වත්මන් වාරය කිසි විටෙක නැවත ලියන්නේ නැත, එය පසුව හැරීමකදී අඩු කරනු ලැබේ. |

`[dedup:ref]` ආපසු බැලීම හිතාමතා ප්‍රොටෝකෝල තීරණයකි — පෙර යැවීම ප්‍රතිනිර්මාණය කිරීමක් නොමැත. එය "මෙම නිශ්චිත පෙළ දැනටමත් මෙම සැසියේදී කලින් වයර් මත තිබී ඇත" ලෙස සලකන්න.

### සේවාලාභී පූර්වාවශ්යතාවයන්

- **යතුර (stdio):** stdio ඇමතුම්කරුට ඉල්ලීම් සඳහා අනන්‍යතාවයක් නොමැත, එබැවින් එය `OMNIROUTE_API_KEY` සමඟ සත්‍යාපනය කරයි ( MCP සේවාදායකයේ `env`). එය නොමැතිව අමතන්නා නිර්නාමික වන අතර විදුහල්පතිවරයෙකු අවශ්‍ය මෙවලම් පිරිහීමට ලක් විය හැක.
- **`tools[]` is the injection precondition.** The CCR retrieve-protocol instruction (#8033) is injected **only** when the request's advertised `tools[]` proves the client can actually reach `omniroute_ccr_retrieve`. The match is a trailing-segment match bounded by a separator (`__`, `.`, `/`, `:`) — never a bare substring — so a namespaced name such as `mcp__gateway__omniroute_ccr_retrieve` still counts. An absent or non-matching `tools[]` means the instruction is _not_ injected, by design.
- **`codemode:false` (OpenCode සේවාදායකයින්).** OpenCode කේත ප්‍රකාරයට පෙරනිමි වේ, එය එහි ස්වදේශීය මෙවලම් පමණක් ආකෘතියට ප්‍රචාරණය කරයි** කරන්නේ නැහැ** දේශීය `tools[]` ලැයිස්තුවට MCP මෙවලම් දමන්න. MCP සේවාදායක ප්‍රවේශය මත `codemode: false` සකසන්න එවිට `omniroute_ccr_*` මෙවලම් ප්‍රචාරණය වේ. මෙය අ** සේවාදායකයා** සැකසීම, OmniRoute එකක් නොවේ. OpenCode මෙවලමක් නම් කරයි `<server>_<tool>`, එබැවින් `omniroute` නම් සේවාදායකයක් `omniroute_omniroute_ccr_retrieve` නිරාවරණය කරයි; `_` යනු ගැලපෙන බෙදුම්කරුවන්ගෙන් එකකි, එබැවින් ඉල්ලීමක් CCR සලකුණක් ගෙන යන විට එම නම යටතේ CCR උපදෙස් එන්නත් කරනු ලැබේ.
- **විදුහල්පතිවරු.** ගබඩා කිරීම සහ ලබා ගැනීම සත්‍යාපිත ප්‍රධානයකට ( API යතුරකට) හුදකලා වේ. යතුරක් දකින්නේ තමන්ගේම කුට්ටි පමණි.

### එක් මෙවලමක් සඳහා විෂය පථය

පටු පරාසයක HTTP/SSE අමතන්නන් සඳහා විෂය පථය බලාත්මක කිරීම සැමවිටම ක්‍රියාත්මක වේ. `omniroute_` CCR මෙවලම් සඳහා අවශ්‍ය වන්නේ:

| මෙවලම                    | විෂය පථය            |
| ------------------------ | ------------------- |
| `omniroute_ccr_store`    | `write:compression` |
| `omniroute_ccr_delete`   | `write:compression` |
| `omniroute_ccr_retrieve` | `read:compression`  |
| `omniroute_ccr_inspect`  | `read:compression`  |
| `omniroute_ccr_list`     | `read:compression`  |
| `omniroute_ccr_stats`    | `read:compression`  |

නැතිවූ විෂය පථයක් නැවත ලබා දෙයි**MCP මෙවලම් දෝෂ ප්රතිඵලය** (`isError: true`, HTTP 403 — නොවේ `403 LOCAL_ONLY` යනු වෙනම loopback route-guard auth වේ): `Error: Insufficient MCP scopes for <tool>. Missing: <scope>.` අවම දුරස්ථ යතුරක් `mcp:connect` ( `/api/mcp/` දේශීය-පමණක් කැටයම් කිරීමට අවසර දෙයි) සහ එයට අවශ්‍ය නිශ්චිත read/write විෂය පථය රඳවා ගත හැක.

### සේවාලාභී අනුකෘතිය

| සේවාදායකයා     | ප්රවාහන                                     | භාවිතා කිරීමට වින්‍යාසය                                                                                                                                                                                                                               | `tools[]` ප්‍රචාරණය කළාද? (→ CCR උපදෙස් එන්නත් කරන ලදී)                                                                                                                     |
| -------------- | ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude කේතය    | streamable-http                             | `claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream`                                                                                                                                                                     | ඔව් — MCP-හැකිය; එන්නත් කළා.                                                                                                                                                |
| Cursor / Cline | `stdio`** හෝ** `streamable-http`            | stdio: `omniroute --mcp` `env` හි `OMNIROUTE_API_KEY` සමඟ; හෝ `http://localhost:20128/api/mcp/stream` වෙත යොමු කෙරෙන දුරස්ථ MCP ප්‍රවේශයක් ( [සැකසුම් මාර්ගෝපදේශය → MCP සේවාදායක වින්‍යාසය](../guides/SETUP_GUIDE.md#mcp-client-configuration) බලන්න) | ඔව් — `omniroute_ccr_*` මෙවලම් ප්‍රචාරණය කරන්න.                                                                                                                             |
| OpenCode       | streamable-http                             | `opencode mcp add omniroute --url http://localhost:20128/api/mcp/stream`, plus `codemode: false`                                                                                                                                                      | `codemode: false` සමඟ පමණක් ප්‍රචාරණය කරන ලද මෙවලම්; පසුව එන්නත් කර, `omniroute_omniroute_ccr_retrieve` නම් කිරීම ( [සේවාදායක පූර්වාවශ්‍යතා](#client-prerequisites) බලන්න). |
| OpenAI-අනුකූල  | OpenAI-අනුකූල HTTP (කතාබස් සම්පූර්ණ කිරීම්) | OpenAI-අනුකූල අන්ත ලක්ෂ්‍යයට එරෙහිව සම්මත chat-completions client                                                                                                                                                                                     | **කවදාවත් නැහැ** — සාමාන්‍ය OpenAI-අනුකූල ඇමතුම්කරුවෙකුට මෙවලම ඇමතීමට කිසිවිටෙක නොකියන අතර උපදෙස් එන්නත් නොකෙරේ.                                                            |

### ලබා ගැනීමේ සීමාවන් සහ පිටුකරණය

MCP මෙවලම් පෙළ ප්‍රතිඵල `mcpAccessibility.maxTextChars` වටා කපා ඇත (පෙරනිමි `50000`). බ්ලොක් එකක `full` ලබා ගැනීමක් 256 KiB — ට සීමා කර ඇත** අසීමිත සම්පූර්ණ ලබා ගැනීමක් නොමැත** . බ්ලොක් එකක `chars=N` විශාල වන විට, සම්පූර්ණ දේ අදින්නේ වෙනුවට එය පිටුව කරන්න:

- මාපටැඟිල්ලේ රීතිය:**`chars > 40000` → `mode` භාවිතා කරයි** , කිසිවිටෙක හිස් පිරී නැත.
- `mode:"grep"` — regex `pattern` ගැලපෙන පේළි 1,000ක් දක්වා (`unique: true` drops repeats), ලාභම "මට අවශ්‍ය එක් පේළියක් සොයා ගන්න"
- `mode:"lines"` — 1-සුචිගත රේඛා පරාසයක්; `start` සහ `end` දෙකම අවශ්‍යයි.
- `mode:"head"` / `mode:"tail"` — first/last `n` රේඛා.
- `mode:"stats"` — රේඛාව, චරිතය සහ බයිට් ශරීරය නොමැතිව ගණන් කරයි.

මුළු දේම එකවර ඉල්ලනවාට වඩා පිටු තුළ දිගු අවහිරයක් ඇවිදීමට `start`/`end` සමඟ `mode:"lines"` භාවිතා කරන්න.

### මෙවලම් නම් කිරීම

ලබා ගැනීමේ මෙවලම දැනට `omniroute_ccr_retrieve` ලෙස නම් කර ඇත ( `omniroute_` උපසර්ගය යනු හරස්-සේවාදායක නාම ගැටීම් සඳහා දින නියම කරන ලද විසඳුමකි). පිරිසිදු සීමා සහිත-ප්‍රත්‍ය මෙවලම් නාමයක් සහ MCP JSON ප්‍රතිඵල සඳහා විසඳුමක් කප්පාදු කරන ලද මැද-තැටියේ උඩුගත කිරීම් පසු විපරම් ලෙස නිරීක්ෂණය කරනු ලැබේ; මෙම පිටුව වත්මන්, නැව්ගත කළ හැසිරීම පමණක් ලේඛනගත කරයි.

### සැසියේ ජීවන චක්රය

ප්‍රවාහ කළ හැකි-HTTP සැසි අක්‍රිය වන අතර සේවාදායකය ඒවා ලබා ගනී; නිෂ්ක්‍රීය කවුළුව `OMNIROUTE_MCP_SESSION_IDLE_MS` මගින් සකසා ඇත (පෙරනිමි මිනිත්තු 5; නමෙන් සඳහන් කර ඇත, දෘඪ කේත අගයක් නොවේ, එබැවින් මෙම පිටුව වෙනස් වන විට ප්ලාවිත නොවේ). idle-reaped සැසියක රෝග ලක්ෂණය වන්නේ `Unknown Mcp-Session-Id` — සමඟ HTTP 404 වේ, පිළියම වන්නේ සැසිය නැවත සම්බන්ධ කිරීම හෝ නැවත ආරම්භ කිරීමයි,** නැත** යතුරක් කරකවීමට, විෂය පථය වෙනස් කිරීමට හෝ මෙවලමක් නැවත නම් කිරීමට.

## API අතුරුමුහුණත

| මාර්ගය                                 | අරමුණ                                                      |
| -------------------------------------- | ---------------------------------------------------------- |
| `/api/settings/compression`            | ගෝලීය සම්පීඩන සැකසුම් (`mcpAccessibility` වින්යාසය ඇතුළුව) |
| `/api/compression/preview`             | ඕනෑම සම්පීඩන මාදිලියක් පෙරදසුන් කිරීම                      |
| `/api/compression/language-packs`      | ලබා ගත හැකි Caveman භාෂා ඇසුරුම් ලැයිස්තුගත කිරීම          |
| `/api/context/caveman/config`          | Caveman සැකසුම් අන්වර්ථය                                   |
| `/api/context/rtk/config`              | RTK පෙරනිමි සහ සැකසුම්                                     |
| `/api/context/rtk/filters`             | RTK පෙරහන් නාමාවලිය                                        |
| `/api/context/rtk/test`                | RTK පෙරදසුන්/පරීක්ෂණ අන්ත ලක්ෂ්යය                          |
| `/api/context/rtk/raw-output/[id]`     | සත්යාපිත, සංවේදී තොරතුරු ඉවත් කළ අමු ප්රතිදාන ප්රතිසාධනය   |
| `/api/context/combos`                  | සම්පීඩන සංයෝජන CRUD                                        |
| `/api/context/combos/[id]/assignments` | මාර්ගගත කිරීමේ සංයෝජන පැවරුම් CRUD                         |
| `/api/context/analytics`               | සම්පීඩන විශ්ලේෂණ අන්වර්ථය                                  |

කළමනාකරණ මාර්ග සඳහා කළමනාකරණ සත්යාපනය හෝ API-යතුරු ප්රතිපත්ති පරීක්ෂා අවශ්ය වේ.

## MCP මෙවලම්

සම්පීඩනය MCP මෙවලම් පහක් නිරාවරණය කරයි:

| මෙවලම                               | විෂය පථය            | අරමුණ                                  |
| ----------------------------------- | ------------------- | -------------------------------------- |
| `omniroute_compression_status`      | `read:compression`  | සැකසුම්, විශ්ලේෂණ සහ හැඹිලි සංඛ්යාලේඛන |
| `omniroute_compression_configure`   | `write:compression` | ගෝලීය සැකසුම් යාවත්කාලීන කිරීම         |
| `omniroute_set_compression_engine`  | `write:compression` | මාදිලිය සහ විකල්ප නළ මාර්ගය සැකසීම     |
| `omniroute_list_compression_combos` | `read:compression`  | සම්පීඩන සංයෝජන ලැයිස්තුගත කිරීම        |
| `omniroute_compression_combo_stats` | `read:compression`  | සංයෝජන/එන්ජින් විශ්ලේෂණ කියවීම         |

## විෂය පථය සහ බැහැර කිරීම්

**Embeddings කිසිවිටෙක සම්පීඩනය නොකෙරේ.** `open-sse/handlers/embeddings.ts` කිසිදු
සම්පීඩන එන්ජිමක් කිසිවිටෙක කැඳවන්නේ නැත — ඉල්ලීම්/ප්රතිචාර අන්තර්ගතයන් වෙනස් නොකරම
සෘජුවම ක්රියාත්මක කරන්නා වෙත යයි. මෙය දැනට ව්යුහාත්මක වේ (embeddings සහ chat
completions සඳහා වෙන් වූ handlers ඇත), ධාවනකාල පරීක්ෂාවක් නොවේ; එහෙත් එයින් අදහස්
වන්නේ #8034 හි දෛශික-විකෘතිකරණ ගැටලුවට embeddings මාර්ගයේ නිරාවරණ පෘෂ්ඨයක් නොමැති
බවයි.

**ආකෘතිය/අන්ත ලක්ෂ්යය අනුව බැහැර කිරීමේ පෙරහන (#8034).** chat completions සඳහා,
කිසිවිටෙක සම්පීඩනය නොකළ යුතු ආකෘති ids / `provider/model` ඉලක්ක ක්රියාකරුවෙකුට නම්
කළ හැකිය — අනාගතයේදී සම්පීඩනය embeddings-ආශ්රිත මාර්ගයකට වඩාත් සමීපව සම්බන්ධ
කළහොත් ප්රයෝජනවත් වන ආරක්ෂණ වැටක් මෙන්ම, ප්රේරකයේ නිශ්චිත බයිට්-මට්ටමේ අන්තර්ගතය
වැදගත් වන ඕනෑම ආකෘතියක් සඳහාද සාමාන්යයෙන් ප්රයෝජනවත් වේ (නිර්ණායක ඇගයීම්,
හැඹිලි-සංවේදී උපසර්ග ආදිය).

- සැකසුම් ක්ෂේත්රය: ගෝලීය සම්පීඩන වින්යාසය මත `exclusions?: string[]`
  (`GET`/`PUT /api/settings/compression`), පවතින `key_value` සම්පීඩන නාමාවකාශය
  (`src/lib/db/compression.ts`) හරහා ස්ථායීව ගබඩා කෙරේ — නව වගුවක් නැත.
- උපකරණ පුවරු ටැබය: **Dashboard → Compression → Exclusions**
  (`/dashboard/compression/exclusions`).
- රටා වාක්ය රීතිය: එකම ආදේශක ලකුණ `*` වේ. රටාවක ඇති අනෙකුත් සෑම regex
  පාරඅක්ෂරයක්ම ගැළපීමට පෙර escape කරනු ලැබේ; එබැවින් `gpt-5.6` ගැළපෙන්නේ එම
  අක්ෂර මාලාවට පමණක් වන අතර `gpt-5x6` සමඟ කිසිවිටෙක නොගැළපේ
  (ReDoS-ආරක්ෂිත, සීමා කළ, කැදලිගත ප්රමාණකාරක නොමැති). රටා, අකුරු විශාලත්වය
  නොසලකා, හිස් ආකෘති id සහ `provider/model` සංයුක්තය යන දෙකටම ගැළපේ —
  `gpt-5-6`, `openai/gpt-5-6`, සහ `openai/*` සියල්ල ක්රියා කරයි; `*` පමණක්
  භාවිත කළ විට සෑම ආකෘතියක්ම බැහැර කෙරේ.
- ගැළපීම: `open-sse/services/compression/exclusions.ts` තුළ
  `isCompressionExcluded()` / `normalizeCompressionExclusions()`. `chatCore.ts`,
  සම්පීඩන සැකසුම් විසඳූ වහාම, **කිසිදු එන්ජිමක් ධාවනය වීමට පෙර**, බැහැර කළ ඉලක්කය
  පරීක්ෂා කරයි; ගැළපීමක් ගෝලීයව සම්පීඩනය අක්රිය කර ඇති අවස්ථාවකට හරියටම සමානව
  සලකයි — ඉල්ලීම් අන්තර්ගතය බයිට්-අනුව සර්වසම බව සනාථ කළ හැකිය. විශ්ලේෂණ
  දෘශ්යතාව සඳහා මඟහැරීම `writeCompressionSkip(..., "excluded")` හරහා වාර්තා කෙරේ.
- පෙරනිමිය (හිස්/නොපවතින ලැයිස්තුව): #8034 ට පෙර හැසිරීමට සර්වසම වේ — කිසිවක්
  බැහැර නොකෙරේ.

## දන්නා සීමාවන්

- **LLMLingua-2 (SLM) සඳහා එකම ස්ථානයේ පිහිටුවන ලද විකල්ප පරායත්තතා අවශ්ය වේ.** Worker එක
  production build එකක ධාවනය වන්නේ `@atjsh/llmlingua-2` + එහි peer පරායත්තතා
  `dist/node_modules` තුළ එකම ස්ථානයේ පිහිටුවා ඇති විට පමණි (`scripts/build/colocateOptionals.mjs`, #4286 බලන්න). ඒවා නොමැතිව
  engine එක fail-open වේ (මුල් පෙළ ආපසු ලබා දෙයි). Worker resolution තවදුරටත්
  `import.meta.url` මත රඳා නොපවතී (එය standalone bundle එක තුළ අසාර්ථක වේ) — එය runtime
  cwd / `argv[1]` මත පදනම් වේ.
- **Caveman භාෂා ඇසුරුම් `de` / `fr` / `ja` අර්ධ වශයෙන් පමණක් සම්පූර්ණය.** ඒවා සමඟ `context` +
  `filler` + `structural` රීති ලබා දෙන නමුත් `dedup` / `ultra` ඇසුරුම් නොමැති බැවින්, එම භාෂා සඳහා `ultra` තීව්රතාව
  `full` ට වඩා ප්රබල නොවේ (ඒවා භාවිත කරන්නේ තමන්ගේම රීති පමණි — විදේශීය පෙළ විකෘති කළ හැකි
  ඉංග්රීසි `dedup`/`ultra` රීති වෙත නිහඬ fall-back වීමක් නොමැත).
  `en` / `es` / `id` / `pt-BR` සම්පූර්ණය. අර්ධ ඇසුරුම් සඳහා `dedup.json` + `ultra.json`
  දායකත්ව සාදරයෙන් පිළිගනු ලැබේ.
- **Stacked telemetry හි ලැයිස්තුගත වන්නේ සම්පීඩනය සිදු කළ engine පමණි.** Engine එක
  ධාවනය වූ නමුත් 0 % ඉතිරියක් ලබා දුන් stacked-pipeline පියවරක් `stats:null` ආපසු ලබා දෙන අතර, එම නිසා
  `engineBreakdown` තුළ නොපෙන්වයි — එය මඟ හැරුණු පියවරකින් වෙන්කර හඳුනාගත නොහැක. "ධාවනය විය, 0 %" සහ "මඟ හැරුණි"
  අතර වෙනස හඳුනාගැනීමට breakdown-model වෙනසක් අවශ්ය වන අතර එය කල් දමා ඇත.

## වලංගුකරණය

මෙම ප්‍රදේශය සඳහා නාභිගත කළ දොරටු වන්නේ:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-*.test.ts tests/unit/compression/pipeline-integration.test.ts tests/unit/compression/context-compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/*.test.ts tests/golden-set/*.test.ts tests/integration/compression-pipeline.test.ts tests/unit/api/compression/compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/mcpAccessibility*.test.ts
npm run typecheck:core
```
