# Skills Framework (Oʻzbekcha)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Haqiqat manbai:** `src/lib/skills/` va `src/app/api/skills/`

OmniRoute kengaytirilgan Skills ramkasini ochib beradi, bu til modellariga (va operatorlarga) fayl tizimini o'qish va HTTP so'rovlaridan tortib, sinov muhitida kodni bajarish va tanlangan bozor ko'nikmalarigacha qayta foydalanish mumkin bo'lgan imkoniyatlarni — yaratish imkonini beradi.

Ko'nikma - bu sxema bo'yicha tuzilgan, versiyalashtirilgan ish birligi. OmniRoute chiquvchi soʻrovlarga vosita taʼriflari sifatida koʻnikmalarni kiritishi, modeldan qaytib kelayotgan asbob qoʻngʻiroqlarini ushlab turishi, mos keluvchi ishlov beruvchini ishga tushirishi va serverga tegishli asboblar tsikli yoqilgan oqimsiz soʻrovlarda suhbatni davom ettirishi uchun natijani modelga qaytarishi mumkin (qarang. [Streaming va Serverga tegishli asboblar tsikli](#streaming-and-the-server-owned-tool-loop) ). Model hech qachon amalga oshirishni ko'rmaydi — faqat vosita interfeysi.

---

## Agent Skills vs Omni Skills

OmniRoute ikkita alohida, ammo bir-birini to'ldiruvchi mahorat tizimiga ega:

| Hajmi            | **Omni Skills** (bu hujjat)                                                   | **Agent mahorati**                                                                    |
| :--------------- | :---------------------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| Maqsad           | LLM tool injection + sandboxed execution                                      | SKILL.md katalogi tashqi agentlarni kashf qilish va iste'mol qilish uchun             |
| Haqiqat manbai   | `src/lib/skills/` + bozori                                                    | `src/lib/agentSkills/` + `skills/` katalogi                                           |
| Ish vaqti rejimi | Chiqish so'rovlariga kiritilgan, asboblarni chaqirish hodisalarida bajarilgan | Statik markdown katalogi + REST/MCP/A2A Discovery endpoints                           |
| Kim foydalanadi  | OmniRoute o'zi (kombo marshrutlash, kiruvchi LLM qo'ng'iroqlari)              | Tashqi agentlar, MCP mijozlari, A2A orkestrlari                                       |
| Hisoblash        | O'zgaruvchan (bozorga asoslangan)                                             | 45 ta katalog yozuvi (23 API + 21 CLI + 1 konfiguratsiya)                             |
| Format           | `SkillDefinition` asboblar sxemasi + ishlov beruvchisi bilan                  | `SKILL.md` frontmatter + markdown tanasi                                              |
| Kashfiyot        | `/api/skills/*` REST + `omniroute_skills_*` MCP                               | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP + A2A `list-capabilities` |

**Omni Skills** — ijro mexanizmi bo'lib, ular LLM asbobni chaqirganda OmniRoute nima qila olishini aniqlaydi.

**Agent mahorati** — hujjatlar katalogi bo'lib, ular tashqi agentlarga _qanday foydalanishni_ OmniRoute ning REST API va CLI to'g'ridan-to'g'ri agent so'rovlariga yuborilishi mumkin bo'lgan tuzilgan SKILL.md fayllari bilan tushuntiradi.

Agent Skills katalogi, generator, MCP vositalari va A2A mahorati uchun [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md) qarang.

---

## Tushunchalar

### Malaka manbalari

Bitta reestrda uchta malaka manbasi mavjud:

1. **O'rnatilgan ko'nikmalar** (`src/lib/skills/builtins.ts`) — OmniRoute bilan jo'natiladi. Umumiy holatlarni qamrab oling:
   - `file_read`, `file_write` — boshiga API kaliti uchun `<DATA_DIR>/skills/workspaces/<hashed-key>/` ostidagi sinov muhiti ish maydoni
   - `http_request` — chiquvchi HTTP `safeOutboundFetch` orqali `guard: "public-only"` bilan
   - keshlash bilan `web_search` — ulanadigan qidiruv provayderi (`executeWebSearch`)
   - `eval_code` — Docker-sandboxed `node` yoki `python` ijrosi
   - `execute_command` — Docker-sandboxed qobiq buyrug'i
2. **SkillsMP** ( OmniRoute Marketplace) — `https://skillsmp.com/api/v1/skills/search` dan olingan. Sozlamalarda `skillsmpApiKey` talab qiladi.
3. **SkillsSH** (`skills.sh` hamjamiyat katalogi) — `https://skills.sh/api/search` dan olingan. Autentifikatsiya kerak emas; SKILL.md tarkibi GitHub xomashyosidan olingan.

Yagona "faol provayder" asboblar paneli qaysi katalogdan o'rnatilishini boshqaradi (`src/lib/skills/providerSettings.ts`). Uni pastga aylantiring** Sozlamalar → Xotira va ko'nikmalar** . Standart: `skillsmp`.

### Malaka identifikatori

Ko'nikmalar xotiradagi registrda (`src/lib/skills/registry.ts`) `name@version` tomonidan belgilanadi. Versiya semver (`^\d+\.\d+\.\d+$`) bo'lishi kerak. `resolveVersion()` `^`, `~`, `>`, `>=`, `<`, `<=`, `==` va aniq moslik cheklovlarini tushunadi.

### Malaka rejimi

Har bir mahoratning qachon kiritilishini boshqaradigan ish vaqti rejimi mavjud:

| Rejim  | Xulq-atvor                                                                                           |
| ------ | ---------------------------------------------------------------------------------------------------- |
| `on`   | Har doim vosita ta'rifi sifatida AOK qilinadi                                                        |
| `off`  | Hech qachon in'ektsiya qilinmagan, hech qachon bajarilmaydi                                          |
| `auto` | Kiruvchi so'rov bo'yicha ball; faqat ball ≥ `AUTO_MIN_SCORE` (standart 3) bo'lsa in'ektsiya qilinadi |

`auto` bozorda o'rnatilgan ko'nikmalar uchun standart hisoblanadi. `enabled=true` va `mode="off"` birgalikda "roʻyxatdan oʻtgan, lekin nofaol" degan maʼnoni anglatadi — `enabled` eski ustun orqali almashtirish ham `mode` toʻsqinlik qiladi, shuning uchun eski kod yoʻllari barqaror boʻlib qoladi (`src/app/api/skills/[id]/route.ts`).

Ko'nikmalar faqat OmniRoute oqimsiz ishlaydigan so'rovlarga kiritiladi, shuning uchun `"stream": true` so'rovi qanday rejimda bo'lishidan qat'i nazar, odatda hech kimni olmaydi. [Streaming va Serverga tegishli asboblar aylanishiga](#streaming-and-the-server-owned-tool-loop) qarang.

### Holati (ijro)

Ko'nikmalarning bajarilishi `skill_executions` jadvalida quyidagi statuslar (`src/lib/skills/types.ts`) bilan kuzatiladi:

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Ro'yxatga olish kitobi keshi

`SkillRegistry` bu 60 soniyali TTL keshiga (`registry.ts:14`) ega singleton. `loadFromDatabase()` idempotent va `pendingLoad` orqali bir vaqtda qo'ng'iroqlarni bekor qiladi. Har qanday yozish (`register`/`unregister`/`unregisterById`) keshni bekor qiladi. Versiyalarni `getSkillVersions(name)` va `resolveVersion(name, constraint)` orqali qidiring.

### Provayderdan xabardor inyeksiya

`src/lib/skills/injection.ts` -dagi `injectSkills()` - ro'yxatdan o'tgan ko'nikmalarni provayderga xos vosita ta'riflariga aylantiradigan kirish nuqtasi:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Asbob nomi `name@version` sifatida kodlangan, shuning uchun ishlov beruvchi model uni qayta chaqirganda to'g'ri versiyani tanlashi mumkin.

### AUTO reytingi

Qachon `mode="auto"`, har bir nomzod ko'nikmasi so'rov kontekstiga qarshi baholanadi (`scoreAutoSkill()` da `injection.ts`):

| Signal                                                        | Ballar                  |
| ------------------------------------------------------------- | ----------------------- |
| Malaka nomi kontekstda so'zma-so'z ko'rinadi                  | +6                      |
| Har bir nom belgisi kontekst belgisiga mos keladi             | +2                      |
| Har bir teg pastki satri kontekstga mos keladi                | +3                      |
| Har bir tavsif belgisi kontekstga mos keladi                  | +1                      |
| Fondagi sabab nom belgisiga mos keladi                        | har bir token uchun + 2 |
| Fon sababi tegga mos keladi                                   | har bir token uchun + 2 |
| Teglardagi provayder maslahati so'rov provayderiga mos keladi | +2 / −2                 |

`score >= AUTO_MIN_SCORE = 3` bilan eng yaxshi `AUTO_MAX_SKILLS = 5` ko'nikmalari kiritiladi. Bog'lanishlar `installCount` (kaza), so'ngra alifbo tartibi (`injection.ts:225-235`) bilan uziladi.

### Qo'ng'iroqni ushlab turish vositasi

`src/lib/skills/interception.ts` dagi `handleToolCallExecution()` yuqori oqim asbob chaqiruvchi javobni qaytargandan so'ng chat ishlovchisi tomonidan chaqiriladi:

1. `extractToolCalls()` provayderga xos shakllarni o'qiydi (OpenAI `tool_calls` / Responses `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Oʻrnatilgan asbob taxalluslari (masalan `omniroute_web_search` → `web_search`) avval hal qilinadi. O'rnatilgan ishlov beruvchilar inline ishlaydi.
3. Boshqa har qanday narsa `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })` orqali o'tadi.
4. Natijalar javobga qayta qo'shiladi: Chatni yakunlashdagi `tool_results` massivi, API javoblaridagi `function_call_output` elementlari va Anthropic xabarlaridagi oddiy yordamchi matn bloklari, chunki Anthropic `tool_result` bloklarini faqat foydalanuvchi xabarlarida qabul qiladi. Istisno `omniroute_web_search` bo'lib, u `server_tool_use` + `web_search_tool_result` juftiga aylanadi.

`customSkillExecutionEnabled` ijro kontekstida `false` ga o'rnatilishi mumkin, bu faqat o'rnatilgan ushlash imkonini beradi (foydalanuvchi tomonidan aniqlangan ishlov beruvchilarni aniq o'chirib qo'yadigan so'rov yo'llari tomonidan ishlatiladi).

### Streaming va serverga tegishli asboblar tsikli

Ko'nikmalar va o'rnatilgan xotira vositalari faqat OmniRoute oqimsiz (`open-sse/handlers/chatCore/memorySkillsInjection.ts`) ishlaydigan so'rovlarga kiritiladi. OmniRoute asbob qo'ng'iroqlarini faqat oqimsiz yo'lda tutadi va oqim mijozi o'z vositalarini o'zi ishga tushiradi, shuning uchun `"stream": true` bilan so'rov hech qanday AOK qilingan vositalarni olmaydi va hech qachon o'zi e'lon qilmagan vositaga berilmaydi. Istisno oqimli Responses API mijozi yoki Cursor ga yo‘naltirilgan Claude mijozi bo‘lib, u `web_search` vositasi OmniRoute o‘zining zaxirasi bilan almashtirilishini e’lon qiladi: OmniRoute oqimsiz so‘rovni ishga tushiradi va yakuniy javobni SSE (`open-sse/handlers/chatCore.ts`) sifatida takrorlaydi, shuning uchun u quyida striming bo‘lmagan qoidalarga amal qiladi. Ko'nikma yoki xotiraga muhtoj bo'lgan oqim agenti ularni `omniroute_skills_*` asboblari (qarang [MCP Tools](#mcp-tools) ) va `omniroute_memory_*` vositalari bilan MCP orqali chaqirishi mumkin.

Striming bo‘lmagan so‘rovda, model kiritilgan mahoratni chaqirgandan keyin nima sodir bo‘lishi sukut bo‘yicha o‘chirilgan `SERVER_OWNED_TOOL_LOOP_ENABLED` funksiyasi bayrog‘iga ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ) bog‘liq:

- **Bayroq o'chirilgan (standart).** OmniRoute mahoratni ishga tushiradi va natijani javobga qo'shadi, [Asbob qo'ng'iroqlarini ushlab turishda](#tool-call-interception) tasvirlangan, lekin u modelni qayta chaqirmaydi, shuning uchun model hech qachon natijani ko'rmaydi. Chatni yakunlashda javob hali ham modelning asbob chaqiruvi (`finish_reason: "tool_calls"`) bilan tugaydi va chiqishni `tool_results` da olib boradi. Davom etish uchun mijoz natijani o‘zi qaytarib yuborishi kerak.
- **Bayroq yoqilgan.** Chatni yakunlash (`/v1/chat/completions`) va Anthropic xabarlari (`/v1/messages`) uchun OmniRoute mahorat natijalarini modelga yuboradi va modelning keyingi javobini qaytaradi (`src/lib/skills/serverOwnedToolLoop.ts`). U 120 soniyalik byudjet (`LOOP_BUDGET_MS`) doirasida ko'pi bilan 3 ta keyingi qo'ng'iroqni (`MAX_FOLLOW_UPS`) amalga oshiradi. Loop erta to'xtaydi va javob hozirgacha to'plangan mahorat natijalarini olib boradi, model mijoz e'lon qilgan asbobni ham chaqirganda, asbob chiqishi o'z o'lchamiga yetganda yoki kuzatuv soni yoki vaqt byudjeti tugashi bilanoq.

Loop faqat shu ikki APIs uchun ishlaydi. U hech qachon oqim so'rovlari yoki API (`/v1/responses`) javoblari uchun ishlamaydi (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Uni oqim so'rovlarida ishga tushirish [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478) da kuzatiladi.

---

## Docker qumdoni

Ichki bo‘lmagan kod yo‘llari (`eval_code`, `execute_command`) Docker ichida `SandboxRunner` (`src/lib/skills/sandbox.ts`) orqali ishlaydi. Har bir konteyner quyidagi parametrlar bilan ishga tushiriladi:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (readOnly=true bo‘lganda)
```

Standart qiymatlar (`SandboxRunner.DEFAULT_CONFIG`):

| Maydon           | Standart        | Izohlar                                                               |
| ---------------- | --------------- | --------------------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | `--cpus` parametriga uzatishdan oldin 1000 ga bo‘linadi               |
| `memoryLimit`    | 256 MB          | Qat’iy cheklov                                                        |
| `timeout`        | 30000 ms        | `SIGTERM` + `docker kill` orqali yumshoq to‘xtatish                   |
| `networkEnabled` | `false`         | `--network none` ga aylanadi                                          |
| `readOnly`       | `true`          | Ildiz FS faqat o‘qish uchun; `/tmp` va `/workspace` tmpfs hisoblanadi |

O‘chirish uchun `SandboxRunner.kill(id)` va `killAll()` ochiq; ishlayotgan konteynerlar `runningContainers: Map<string, ChildProcess>` ichida kuzatiladi.

### Qumdon muhit o‘zgaruvchilari

`src/lib/skills/builtins.ts` ichida `process.env` orqali sozlanadi:

| Muhit o‘zgaruvchisi               | Standart         | Maqsad                                                                                                                            |
| --------------------------------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | `file_read` va `file_write` uchun cheklov                                                                                         |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | `http_request` javob tanasi uchun cheklov                                                                                         |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Chaqiruvchiga qaytariladigan stdout/stderr uchun cheklov                                                                          |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Qumdondagi buyruqlar uchun standart kutish vaqti; ko‘pi bilan 60 s                                                                |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Chiquvchi trafik uchun asosiy ruxsat. Har bir chaqiruvda alohida yoqishga ruxsat berish uchun `1` yoki `true` qiymatini o‘rnating |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (quyiga qarang)  | Vergul bilan ajratilgan ruxsat etilgan Docker tasvirlari ro‘yxati                                                                 |

Standart ruxsat etilgan tasvirlar: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. `SKILLS_ALLOWED_SANDBOX_IMAGES` orqali kiritilgan har qanday qo‘shimchalar standartlar bilan birlashtiriladi; noma’lum tasvirlar `normalizeImage()` tomonidan rad etiladi.

> Eslatma: alohida `SKILLS_EXECUTION_TIMEOUT_MS` muhit o‘zgaruvchisi mavjud emas. Qumdondan tashqari ishlov beruvchi uchun kutish vaqti `SkillExecutor` ichida 30 s qilib qat’iy belgilangan (`executor.ts:13`), ammo uni ishlash vaqtida `skillExecutor.setTimeout(ms)` orqali almashtirish mumkin.

### Ish maydonini izolyatsiyalash

`file_read` va `file_write` har bir yo‘lni `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/` manzilidagi har bir API kalitiga alohida ish maydoniga nisbatan aniqlaydi. Yo‘l bo‘ylab yuqoriga o‘tish (`..`) va taqiqlangan segmentlar (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) diskdagi har qanday kiritish-chiqarish amalidan oldin rad etiladi.

### HTTP himoyasini kuchaytirish

`http_request` (`builtins.ts:257`):

- Ruxsat etilgan metodlar ro‘yxati: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Bloklangan chiquvchi sarlavhalar: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Qayta yo‘naltirishlar o‘chirilgan (`allowRedirect: false`)
- `guard: "public-only"` bilan `safeOutboundFetch` orqali yo‘naltiriladi (xususiy/loopback diapazonlar bloklanadi)
- Javob `SKILLS_MAX_HTTP_RESPONSE_BYTES` da qisqartiriladi; mijoz `truncated: true` qiymatini ko‘radi

---

## Saqlash

Sxema ikkita migratsiyada joylashgan:

- `src/lib/db/migrations/016_create_skills.sql` — asosiy `skills` va `skill_executions` jadvallari, `(api_key_id, name)` va `(skill_id, status, created_at)` uchun indekslar bilan.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — `skills` jadvaliga `mode`, `source_provider`, `tags` (JSON), `install_count` maydonlarini qo‘shadi.

`skill_executions.status` ma’lumotlar bazasi darajasida cheklangan: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Barcha so'nggi nuqtalar `src/app/api/skills/` ostida yashaydi. Boshqaruv so'nggi nuqtalari (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) talab qiladi** boshqaruv muallifi** `requireManagementAuth()` orqali. marketplace/install oqimlari engilroq `isAuthenticated()` (sessiya yoki API tugmasi) dan foydalanadi.

| Yakuniy nuqta | Usul | Maqsad |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Ro'yxatga olingan ko'nikmalarni ro'yxatlash. `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, paginatsiyani qo'llab-quvvatlaydi |
| `/api/skills/[id]` | PUT | `enabled` yoki `mode` ni yangilang |
| `/api/skills/[id]` | DELETE | ID bo'yicha ro'yxatdan o'tish |
| `/api/skills/install` | POST | Maxsus mahoratni o'rnating (ishlovchi kodi + sxemasi) |
| `/api/skills/marketplace` | GET | SkillsMP katalogini qidiring ( `q` bo'sh bo'lganda mashhur standart qiymatlarni qaytaradi) |
| `/api/skills/marketplace/install` | POST | SkillsMP mahoratini o'rnating (faol provayder = `skillsmp` talab qilinadi) |
| `/api/skills/skillssh` | GET | skills.sh katalogini qidiring (`?q=&limit=`, 100 bilan chegaralangan) |
| `/api/skills/skillssh/install` | POST | skills.sh mahoratini o'rnating (faol provayder = `skillssh` talab qilinadi) |
| `/api/skills/executions` | GET | Sahiflangan ijro tarixi (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Ro'yxatdan o'tgan malakani vaqtincha bajaring |

`POST /api/skills/executions` so'nggi nuqtasi `settings.skillsEnabled === false` (`executor.ts:42-45`) bo'lganda HTTP `503` `{ error: "Skills execution is disabled..." }` bilan qaytaradi. Operatorlar asosiy kalitni o'zgartirishi mumkin** Sozlamalar → AI** .

### Misol: maxsus mahoratni o'rnating

```bash
curl -X POST http://localhost:20128/api/skills/install \
  -H "Authorization: Bearer $OMNIROUTE_MGMT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "reverse-text",
    "version": "1.0.0",
    "description": "Reverses a string",
    "schema": {
      "input":  { "type": "object", "properties": { "text": { "type": "string" } }, "required": ["text"] },
      "output": { "type": "object", "properties": { "reversed": { "type": "string" } } }
    },
    "handlerCode": "echo-handler",
    "apiKeyId": "your-api-key-id"
  }'
```

`handlerCode` qatori a** ishlov beruvchi nomini qidirish** — bajarilmaydigan kod. Ijrochi uni `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`) orqali xaritaga tushiradi. Marketplace o'rnatishlar o'rniga `SKILL.md` matnini shu maydonda saqlaydi: model bunday vositani chaqirganda, OmniRoute ushbu matnni asbob natijasi sifatida, 32 000 belgigacha va qachon kesilganligi haqida bildirishnoma bilan qaytaradi. O'zboshimchalik bilan foydalanuvchi tomonidan taqdim etilgan manba baholanmaydi va bozordan hech qanday kod bajarilmaydi.

---

## MCP vositalari

Toʻrtta MCP vositasi ko‘nikmalar interfeysini o‘rab turadi (`open-sse/mcp-server/tools/skillTools.ts`). Ular MCP serveri ishga tushganda avtomatik ravishda roʻyxatdan oʻtkaziladi.

| Vosita                        | Tavsif                                                                  |
| ----------------------------- | ----------------------------------------------------------------------- |
| `omniroute_skills_list`       | Koʻnikmalar roʻyxati, ixtiyoriy filtrlar: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Koʻnikmani `skillId` orqali yoqish/oʻchirish                            |
| `omniroute_skills_execute`    | Kirish yuklamasi bilan ko‘nikmani bajarish                              |
| `omniroute_skills_executions` | Soʻnggi bajarilishlar tarixi (standart 50 ta, maksimum 100 ta)          |

Transportni sozlash va qamrov tayinlovlari uchun [MCP-SERVER.md](./MCP-SERVER.md) fayliga qarang.

---

## Yangi o'rnatilgan mahoratni qo'shish

1. **Ishlovchini aniqlang** `src/lib/skills/builtins.ts` ichida. Imzo: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Sinovlangan kod yo'li?** `sandboxRunner.run(image, command, env, sandboxConfig({...}))` qo'ng'iroq qiling. Ruxsat berilgan ro'yxatga qarshi `normalizeImage()` dan foydalaning.
3. **Fayl tizimi yo'li?** Diskga tegmasdan oldin har doim `resolveWorkspacePath(input, context)` orqali o'ting.
4. **Tarmoq qo'ng'irog'i?** `safeOutboundFetch` `guard: "public-only"` bilan foydalaning; `sanitizeHeaders()` orqali sarlavhalarni tozalang.
5. **Roʻyxatdan oʻtish** `builtinSkills` ga kirishni qo'shish orqali.
6. **Simli o'rnatilgan asbob taxalluslari** (ixtiyoriy) `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) da, agar yuqori oqim modeli boshqa nom chiqarsa.
7. **Testlar** `src/lib/skills/__tests__/` (Vitest) da.

---

## Yangi maxsus (ichki bo‘lmagan) ko‘nikma qo‘shish

1. Jarayon ishga tushganda ishlov beruvchini ro‘yxatdan o‘tkazing:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Ko‘nikmani `POST /api/skills/install` orqali kiriting (`handlerCode` maydoni ro‘yxatdan o‘tkazilgan ishlov beruvchi nomiga mos kelishi kerak).
3. `PUT /api/skills/[id]` orqali `mode` ni `on` yoki `auto` ga o‘zgartiring.

---

## Operatsion maslahatlar

- **Asosiy kalit:** `settings.skillsEnabled = false` barcha bajarilishlarni bloklaydi va `/api/skills/executions` da HTTP `503` qaytaradi. Reyestr yuklanishda davom etadi.
- **Chiquvchi trafikni cheklang:** to‘liq tarmoqdan ajratilgan izolyatsiya uchun `SKILLS_SANDBOX_NETWORK_ENABLED` ni o‘rnatilmagan holda qoldiring (standart holat). Har bir chaqiruvdagi `networkEnabled: true` ham asosiy ruxsatni talab qiladi.
- **Muayyan tasvirlarga ruxsat bering:** ruxsat berilganlar ro‘yxatini kengaytirish uchun `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` ni o‘rnating.
- **Bajarilishlarni audit qiling:** `/dashboard/skills/executions` va `omniroute_skills_executions` ikkalasi ham `skill_executions` ga so‘rov yuboradi. Muvaffaqiyatli ishga tushirishlar `durationMs` ni, muvaffaqiyatsizlari esa `errorMessage` ni o‘z ichiga oladi.
- **Keshni bekor qilish:** ma’lumotlar bazasi qo‘lda tahrirlangandan keyin `skillRegistry.invalidateCache()` ni chaqiring; aks holda 60 s kuting.
- **Anonim ish maydoni:** `apiKeyId` bo‘sh bo‘lsa, barcha chaqiruvlar bir xil `"anonymous"` ish maydoniga xeshlanadi — ulashishni hisobga oluvchi kod har doim haqiqiy kalitni uzatishi kerak.

---

## Amal qilish muddati (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) a** singleton** bu har bir mahorat chaqiruvini boshqaradi. Uning hayot aylanishini tushunish nosozliklarni tuzatish, takroriy urinishlar va bajarilish holati uchun juda muhimdir.

### 5 bosqichli hayot aylanishi

```
   execute() called
        │
        ▼
  ┌─────────────┐
  │  PENDING    │  ← queued, not yet started (DB row created)
  └──────┬──────┘
         │ start handler
         ▼
  ┌─────────────┐
  │  RUNNING    │  ← handler invoked with timeout
  └──────┬──────┘
         │
    ┌────┴────┬──────────┬──────────┐
    │         │          │          │
    ▼         ▼          ▼          ▼
  SUCCESS   ERROR     TIMEOUT   (no other path — killed by parent)
    │         │          │
    └────┬────┴──────────┘
         │
         ▼
   DB row updated with status, output, durationMs
```

### Standart konfiguratsiya

| Sozlama   | Standart      | orqali sozlanishi mumkin       |
| --------- | ------------- | ------------------------------ |
| `timeout` | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **Muhim** : Ijrochi `setTimeout()` chaqiruvchi singleton — bo'lib, global miqyosdagi barcha keyingi chaqiruvlarga ta'sir qiladi. Hozirda har bir malaka uchun taym-autlar qo'llab-quvvatlanmaydi; Agar sizga ko'nikma uchun turli xil taym-autlar kerak bo'lsa, alohida jarayonlarni topshiring yoki ijrochini vilka qiling.

### Status qiymatlari

`src/lib/skills/types.ts` dan:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Eslatma** : `TIMEOUT` holati enumda belgilangan, ammo shunday** aslida DB ga yozilmagan** joriy ijrochi amalga oshirish tomonidan — vaqt tugashi `"Skill execution timed out"` xabari bilan `ERROR` sifatida yuzaga chiqadi. Holat raqami kelajakda foydalanish uchun ajratilgan.

### Ijrolarni tekshirish

```ts
import { skillExecutor } from "omniroute/skills/executor";

// Get a specific execution by ID
const exec = skillExecutor.getExecution("exec-uuid-123");
if (exec) {
  console.log(`${exec.skillName}: ${exec.status} in ${exec.durationMs}ms`);
}

// List recent executions for an API key
const recent = skillExecutor.listExecutions("api-key-id", 50, 0);
for (const e of recent) {
  console.log(`${e.skillName} → ${e.status} (${e.durationMs}ms)`);
}

// Count total executions
const total = skillExecutor.countExecutions("api-key-id");
```

### Qayta urinib ko‘ring

Ijrochi qayta urinmaydi. Uning `execute()` usuli bitta urinishni amalga oshiradi. `maxRetries` hali ham mahorat konfiguratsiyasi maydonidir (`SkillConfigSchema` da `src/lib/skills/schemas.ts`, standart `3`), lekin ijrochi uni o'qimaydi.

Hozircha takroriy urinishlar mahorat ishlovchisining o'zida amalga oshirilishi kerak. O'rnatilgan ko'nikmalar ijrochiga qarshi ro'yxatga olinadi (masalan, `registerBuiltinSkills(executor)`); Qaysi ishlov beruvchini ro'yxatdan o'tkazishingizdan qat'i nazar, o'zining qayta urinish tsiklini o'rashi mumkin:

```ts
// inside a skill handler
async function handler(input, ctx) {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchSomething(input);
    } catch (err) {
      lastError = err as Error;
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 1000 * attempt));
      }
    }
  }
  throw lastError;
}
```

---

## SkillMode batafsil

`SkillMode` enum’i (`src/lib/skills/types.ts`) ko‘nikmalar **qachon va qanday** chaqirilishini boshqaradi:

```ts
enum SkillMode {
  AUTO = "auto", // Ko‘nikmani qachon chaqirishni LLM hal qiladi
  MANUAL = "manual", // Faqat foydalanuvchining aniq so‘rovi bilan chaqiriladi
  HYBRID = "hybrid", // AUTO baholash + qo‘lda bekor qilish
}
```

> **Eslatma**: Kod bazasida `SkillMode` (AUTO/MANUAL/HYBRID) belgilangan, `Skill.mode` maydoni esa boshqa shakldan (`"on" | "off" | "auto"`) foydalanadi. Ular o‘zaro bog‘liq, ammo bir xil emas — `SkillMode` ijrochi siyosati uchun, `Skill.mode` esa har bir ko‘nikmani alohida yoqish uchun ishlatiladi.

### Har bir rejimdan qachon foydalanish kerak

| Rejim    | LLM xatti-harakati                                                                          | Qo‘llanish holati                                         |
| -------- | ------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| `AUTO`   | LLM zarur deb hisoblaganida ko‘nikmani chaqira oladi                                        | Umumiy maqsadli ko‘nikmalar (fayl o‘qish, HTTP so‘rovlar) |
| `MANUAL` | LLM ko‘nikmani chaqira olmaydi; uni faqat aniq `executeSkill` API chaqiruvi ishga tushiradi | Maxfiy amallar (ma’lumotlar bazasiga yozish, to‘lovlar)   |
| `HYBRID` | LLM ko‘nikmani taklif qilishi mumkin; foydalanuvchi tasdiqlashi kerak                       | Yon ta’sirlarga ega, ammo xavfli bo‘lmagan ko‘nikmalar    |

### AUTO baholash

`AUTO` rejimi faol bo‘lganda, har bir nomzod ko‘nikma so‘rov
kontekstiga nisbatan `src/lib/skills/injection.ts` faylidagi `scoreAutoSkill()` orqali baholanadi — bu qo‘shiluvchi,
butun sonli ball tizimi (ko‘nikma nomining mosligi, nom/teg/tavsif tokenlarining ustma-ust tushishi,
fon sababi ishoralari, provayder ishorasi bonusi/jarimasi). `score >= AUTO_MIN_SCORE = 3` bo‘lgan eng yuqori
`AUTO_MAX_SKILLS = 5` ta ko‘nikma chaqiriladigan vositalar sifatida kiritiladi,
tengliklar avval `installCount`, so‘ng nom bo‘yicha hal qilinadi. To‘liq ballar jadvalini ushbu
hujjatning avvalgi [**Vosita sxemasini yaratish → AUTO baholash**](#auto-scoring) bo‘limida
ko‘ring; `0.6` uslubidagi kasr chegarasi ham, `registry.ts` faylida baholash ham mavjud emas.

---

## O'rnatilgan malakalar katalogi

OmniRoute oʻrnatilgan oʻrnatilgan koʻnikmalar toʻplamiga (`src/lib/skills/builtins.ts`) ega. Eng keng tarqalganlari:

### Boshqa o'rnatilgan toifalar

| Turkum   | Ko'nikmalar                               | Rejim  |
| -------- | ----------------------------------------- | ------ |
| Fayl I/O | `file_read`, `file_write`                 | AUTO   |
| HTTP     | `http_request`                            | AUTO   |
| Qidiruv  | `web_search`                              | AUTO   |
| Kod Exec | `eval_code` (sandboxed JavaScript/Python) | HYBRID |
| Tizim    | `execute_command` (sandboxed CLI ijrosi)  | MANUAL |

### Maxsus mahorat qo'shish

Plagin tizimi orqali shaxsiy mahoratni qanday qo'shishni bilish uchun [Plugin SDK & Skills Integration-ga](./PLUGIN_SDK.md) qarang.

---

## Shuningdek qarang

- [MCP-SERVER.md](./MCP-SERVER.md) — MCP vositalarini roʻyxatdan oʻtkazish va transportlar
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A vazifasining hayot sikli va koʻnikmalarni yoʻnaltirish
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — foydalanuvchilar uchun kirish
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — soʻrovlarni qayta ishlash konveyeri va komponentlar xaritasi
- Manba: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Testlar: `src/lib/skills/__tests__/integration.test.ts`
