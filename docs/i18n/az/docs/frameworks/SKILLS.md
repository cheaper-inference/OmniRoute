# Skills Framework (Azərbaycan dili)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Həqiqətin mənbəyi:** `src/lib/skills/` və `src/app/api/skills/`

OmniRoute dil modellərinə (və operatorlara) fayl sistemi oxunuşlarından və HTTP sorğularından qum qutusunda kod icrasına və seçilmiş bazar bacarıqlarına qədər təkrar istifadə edilə bilən imkanları — təşkil etməyə imkan verən genişləndirilə bilən Bacarıqlar çərçivəsini ifşa edir.

Bacarıq versiyalı, sxemlə müəyyən edilmiş iş vahididir. OmniRoute, xaricdən gələn sorğulara alət tərifləri kimi bacarıqlar yeridə, modeldən geri gələn alət zənglərini ələ keçirə, uyğun işləyicini işə sala və serverə məxsus alətlər dövrəsinin aktiv olduğu axınsız sorğularda nəticəni modelə qaytara bilər ki, söhbət davam etsin (bax: [Yayım və Serverə məxsus Alət Döngəsi](#streaming-and-the-server-owned-tool-loop) ). Model heç vaxt tətbiqi — yalnız alət interfeysini görmür.

---

## Agent Skills vs Omni Skills

OmniRoute iki fərqli, lakin bir-birini tamamlayan bacarıq sisteminə malikdir:

| Ölçü              | **Omni Bacarıqları** (bu sənəd)                                         | **Agent Bacarıqları**                                                                          |
| :---------------- | :---------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------- |
| Məqsəd            | LLM alət injection + sandboxed icrası                                   | kəşf etmək və istehlak etmək üçün xarici agentlər üçün SKILL.md kataloqu                       |
| Həqiqətin mənbəyi | `src/lib/skills/` + bazarı                                              | `src/lib/agentSkills/` + `skills/` kataloqu                                                    |
| İş vaxtı rejimi   | Gedən sorğulara daxil edilir, alət çağırışı hadisələri üzrə icra edilir | Statik işarələmə kataloqu + REST/MCP/A2A kəşf son nöqtələri                                    |
| Kim istifadə edir | OmniRoute özü (kombo marşrutlaşdırma, daxil olan LLM zəngləri)          | Xarici agentlər, MCP müştəriləri, A2A orkestrləri                                              |
| saymaq            | Dəyişən (bazar əsaslı)                                                  | 45 kataloq girişi (23 API + 21 CLI + 1 konfiqurasiya)                                          |
| Format            | alət sxemi + işləyicisi ilə `SkillDefinition`                           | `SKILL.md` frontmatter + markdown bədən                                                        |
| Kəşf              | `/api/skills/*` REST + `omniroute_skills_*` MCP alətləri                | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP alətləri + A2A `list-capabilities` |

**Omni Bacarıqları** icra mühərrikidir — onlar LLM aləti işə saldıqda OmniRoute nə edə biləcəyini təyin edirlər.

**Agent Bacarıqları** onlar xarici agentlərə _necə istifadə olunacağını_ OmniRoute-nin REST API və CLI izah etdikləri sənədlər kataloqu —, strukturlaşdırılmış SKILL.md faylları ilə birbaşa agent sorğularına göndərilə bilər.

Agent Bacarıqları kataloqu, generator, MCP alətləri və A2A bacarığı üçün [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md) baxın.

---

## Konsepsiyalar

### Bacarıq mənbələri

Eyni reyestrdə üç bacarıq mənbəyi birlikdə mövcuddur:

1. **Daxili bacarıqlar** (`src/lib/skills/builtins.ts`) — OmniRoute ilə göndərilir . Ümumi halları əhatə edin:
   - `file_read`, `file_write` — `<DATA_DIR>/skills/workspaces/<hashed-key>/` altında hər API açarı üçün sandbox iş sahəsi
   - `http_request` — gedən HTTP `safeOutboundFetch` vasitəsilə `guard: "public-only"` ilə
   - `web_search` — əlavə edilə bilən axtarış provayderi keşləmə (`executeWebSearch`)
   - `eval_code` — Docker-sandboxed `node` və ya `python` icrası
   - `execute_command` — Docker-sandboxed shell əmri
2. **SkillsMP** ( OmniRoute Marketplace) — `https://skillsmp.com/api/v1/skills/search`-dən alındı. Parametrlərdə `skillsmpApiKey` tələb edir.
3. **SkillsSH** (`skills.sh` icma kataloqu) — `https://skills.sh/api/search`-dən götürüldü. Doğrulama tələb olunmur; SKILL.md məzmunu GitHub xammalından götürüldü.

Vahid "aktiv provayder" tablosunun hansı kataloqdan (`src/lib/skills/providerSettings.ts`) quraşdırılmasına nəzarət edir. Altına keçin** Parametrlər → Yaddaş və Bacarıqlar** . Defolt: `skillsmp`.

### Bacarıq şəxsiyyəti

Bacarıqlar yaddaşdaxili reyestrdə (`src/lib/skills/registry.ts`) `name@version` ilə qeyd olunur. Versiya semver (`^\d+\.\d+\.\d+$`) olmalıdır. `resolveVersion()` `^`, `~`, `>`, `>=`, `<`, `<=`, `==` və dəqiq uyğunluq məhdudiyyətlərini başa düşür.

### Bacarıq rejimi

Hər bir bacarığın yeridildiyi vaxta nəzarət edən iş vaxtı rejimi var:

| Rejim  | Davranış                                                                               |
| ------ | -------------------------------------------------------------------------------------- |
| `on`   | Həmişə alət tərifi kimi vurulur                                                        |
| `off`  | Heç vaxt inyeksiya edilmir, heç vaxt icra edilə bilməz                                 |
| `auto` | Daxil olan sorğuya qarşı bal; yalnız ≥ `AUTO_MIN_SCORE` bal olduqda vurulur (defolt 3) |

`auto` bazarda quraşdırılmış bacarıqlar üçün standartdır. `enabled=true` `mode` `mode="off"` birlikdə “qeydiyyatdan `enabled` `src/app/api/skills/[id]/route.ts` lakin qeyri-aktiv” deməkdir —

Bacarıqlar yalnız OmniRoute axın etməyən sorğulara yeridilir, ona görə də rejimdən asılı olmayaraq `"stream": true` ilə sorğu normal olaraq heç birini almır. [Yayım və Serverə məxsus Alət Loopuna](#streaming-and-the-server-owned-tool-loop) baxın.

### Vəziyyət (edamlar)

Bacarıqların icrası aşağıdakı statuslarla (`src/lib/skills/types.ts`) `skill_executions` cədvəlində izlənilir:

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Reyestr Keşi

`SkillRegistry` 60 saniyəlik TTL keş (`registry.ts:14`) olan təktondur. `loadFromDatabase()` idempotentdir və `pendingLoad` vasitəsilə paralel zəngləri dedupes edir. İstənilən yazma (`register`/`unregister`/`unregisterById`) önbelleği etibarsız edir. `getSkillVersions(name)` və `resolveVersion(name, constraint)` vasitəsilə versiyaları axtarın.

### Provayderdən xəbərdar olan inyeksiya

`src/lib/skills/injection.ts` -də `injectSkills()` qeydiyyatdan keçmiş bacarıqları provayder üçün xüsusi alət təriflərinə çevirən giriş nöqtəsidir:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Alətin adı `name@version` kimi kodlaşdırılıb ki, model onu geri çağırdıqda işləyici düzgün versiyanı seçə bilsin.

### AUTO Qiymətləndirmə

`mode="auto"` olduqda, hər bir namizəd bacarığı sorğu kontekstinə qarşı qiymətləndirilir (`scoreAutoSkill()` -də `injection.ts`):

| Siqnal                                                      | Xallar         |
| ----------------------------------------------------------- | -------------- |
| Bacarıq adı kontekstdə hərfi görünür                        | +6             |
| Hər bir ad işarəsi kontekst işarəsinə uyğun gəlir           | +2             |
| Hər bir teq alt sətri kontekstlə uyğun gəlir                | +3             |
| Hər bir təsvir nişanı kontekstlə uyğun gəlir                | +1             |
| Fon səbəbi ad işarəsinə uyğun gəlir                         | token üçün + 2 |
| Arxa fon səbəbi etiketə uyğun gəlir                         | token üçün + 2 |
| Teqlərdəki provayder işarəsi sorğu provayderinə uyğun gəlir | +2 / −2        |

`score >= AUTO_MIN_SCORE = 3` ilə ən yaxşı `AUTO_MAX_SKILLS = 5` bacarıqları tətbiq olunur. Əlaqələr `installCount` (az), sonra əlifba adı (`injection.ts:225-235`) ilə kəsilir.

### Alət Zənginin Tutulması

`handleToolCallExecution()` -də `src/lib/skills/interception.ts` yuxarı axın alət çağırış cavabını qaytardıqdan sonra söhbət idarəçisi tərəfindən işə salınır:

1. `extractToolCalls()` provayderə məxsus formaları oxuyur (OpenAI `tool_calls` / Cavablar `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Daxili alət ləqəbləri (məsələn `omniroute_web_search` → `web_search`) əvvəlcə həll edilir. Quraşdırılmış işləyicilər inline işləyir.
3. Başqa hər şey `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })` vasitəsilə gedir.
4. Nəticələr cavaba əlavə olunur: Çat Tamamlamalarında `tool_results` massivi, Cavablardakı `function_call_output` elementləri API və Anthropic Mesajlarında sadə köməkçi mətn blokları, çünki Anthropic yalnız istifadəçi mesajlarında `tool_result` bloklarını qəbul edir. İstisna `server_tool_use` + `web_search_tool_result` cütlüyünə çevrilən `omniroute_web_search` dir.

icra kontekstində `customSkillExecutionEnabled` yalnız daxili ələ keçirməyə icazə vermək üçün `false` olaraq təyin edilə bilər (istifadəçi tərəfindən müəyyən edilmiş işləyiciləri açıq şəkildə söndürən sorğu yolları tərəfindən istifadə olunur).

### Axın və Serverə məxsus Alət Döngəsi

Bacarıqlar və daxili yaddaş alətləri yalnız OmniRoute axınsız (`open-sse/handlers/chatCore/memorySkillsInjection.ts`) işlədiyi sorğulara daxil edilir. OmniRoute alət çağırışlarını yalnız yayımlanmayan yolda kəsir və axın müştərisi öz alətlərini özü işlədir, beləliklə, `"stream": true` ilə sorğu heç bir inyeksiya edilmiş alət əldə etmir və heç vaxt bəyan etmədiyi alətə verilmir. İstisna axın Cavabları API müştərisi və ya Cursor yönləndirilmiş Claude klientidir ki, `web_search` alətini OmniRoute öz ehtiyatı ilə əvəz etdiyini bəyan edir: OmniRoute axınsız sorğunu həyata keçirir və yekun cavabı SSE (`open-sse/handlers/chatCore.ts`) kimi təkrarlayır, ona görə də o, aşağıdakı yayımlanmayan qaydalara əməl edir. Bacarıqlara və ya yaddaşa ehtiyacı olan axın agenti `omniroute_skills_*` alətləri (bax: [MCP Tools](#mcp-tools) ) və `omniroute_memory_*` alətləri ilə əvəzinə onları MCP üzərindən çağıra bilər.

Streaming olmayan sorğuda, model inyeksiya edilmiş bacarığı çağırdıqdan sonra baş verənlər defolt olaraq deaktiv olan `SERVER_OWNED_TOOL_LOOP_ENABLED` funksiya bayrağından ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ) asılıdır:

- **Bayraq deaktivdir (defolt).** OmniRoute bacarığı işlədir və [Alət Zənginin Müdaxiləsində](#tool-call-interception) təsvir olunduğu kimi nəticəni cavaba əlavə edir, lakin o, modeli yenidən çağırmır, buna görə də model heç vaxt nəticəni görmür. Chat Completions-da cavab hələ də modelin alət çağırışı (`finish_reason: "tool_calls"`) ilə başa çatır və çıxışı `tool_results`-də daşıyır. Davam etmək üçün müştəri nəticəni özü geri göndərməlidir.
- **Bayraq.** Söhbət Tamamlamaları (`/v1/chat/completions`) və Anthropic Mesajları (`/v1/messages`) üçün OmniRoute bacarıq nəticələrini yenidən modelə göndərir və modelin növbəti cavabını (`src/lib/skills/serverOwnedToolLoop.ts`) qaytarır. 120 saniyəlik büdcə (`LOOP_BUDGET_MS`) daxilində ən çox 3 təqib zəngi (`MAX_FOLLOW_UPS`) edir. Döngü erkən dayanır və cavab model müştərinin elan etdiyi aləti də çağırdıqda, alət çıxışı öz ölçü limitinə çatdıqda və ya təqib sayı və ya vaxt büdcəsi bitdikdə indiyə qədər toplanmış bacarıq nəticələrini daşıyır.

Döngü yalnız bu iki APIs üçün işləyir. Bayraq nə desə (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`) heç vaxt axın sorğuları və ya Cavablar API (`/v1/responses`) üçün işləmir. Onun axın sorğularında icrası [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478) -də izlənilir.

---

## Docker Sandbox-u

Daxili olmayan kod yolları (`eval_code`, `execute_command`) Docker daxilində `SandboxRunner` (`src/lib/skills/sandbox.ts`) vasitəsilə işləyir. Hər konteyner aşağıdakı parametrlərlə başladılır:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (readOnly=true olduqda)
```

Standart dəyərlər (`SandboxRunner.DEFAULT_CONFIG`):

| Sahə             | Standart        | Qeydlər                                                   |
| ---------------- | --------------- | --------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | `--cpus` parametrinə ötürülməzdən əvvəl 1000-ə bölünür    |
| `memoryLimit`    | 256 MB          | Sərt limit                                                |
| `timeout`        | 30000 ms        | `SIGTERM` + `docker kill` vasitəsilə yumşaq dayandırma    |
| `networkEnabled` | `false`         | `--network none` parametrinə çevrilir                     |
| `readOnly`       | `true`          | Kök FS yalnız oxunandır; `/tmp` və `/workspace` tmpfs-dir |

`SandboxRunner.kill(id)` və `killAll()` dayandırma üçün əlçatandır; işləyən konteynerlər `runningContainers: Map<string, ChildProcess>` daxilində izlənir.

### Sandbox Mühit Dəyişənləri

`src/lib/skills/builtins.ts` daxilində `process.env` vasitəsilə konfiqurasiya edilir:

| Mühit dəyişəni                    | Standart         | Məqsəd                                                                                                       |
| --------------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------ |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | `file_read` və `file_write` üçün limit                                                                       |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | `http_request` cavab gövdəsi üçün limit                                                                      |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Çağırana qaytarılan stdout/stderr üçün limit                                                                 |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Sandbox-da işləyən əmrlər üçün standart vaxt limiti; maksimum 60 s                                           |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Xaricə çıxış üçün əsas keçid. Hər çağırış üzrə aktivləşdirməyə icazə vermək üçün `1` və ya `true` təyin edin |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (aşağıya baxın)  | Docker obrazlarının vergüllə ayrılmış icazə siyahısı                                                         |

Standart icazə verilən obrazlar: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. `SKILLS_ALLOWED_SANDBOX_IMAGES` vasitəsilə edilən bütün əlavələr standartlarla birləşdirilir; naməlum obrazlar `normalizeImage()` tərəfindən rədd edilir.

> Qeyd: ayrıca `SKILLS_EXECUTION_TIMEOUT_MS` mühit dəyişəni yoxdur. Sandbox-dan kənar emalçının vaxt limiti `SkillExecutor` daxilində (`executor.ts:13`) 30 s olaraq sərt şəkildə kodlaşdırılıb, lakin icra zamanı `skillExecutor.setTimeout(ms)` vasitəsilə dəyişdirilə bilər.

### İş Sahəsinin İzolyasiyası

`file_read` və `file_write` hər bir yolu `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/` ünvanındakı hər API açarı üçün ayrıca iş sahəsinə nəzərən həll edir. Yol keçidi (`..`) və qadağan edilmiş seqmentlər (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) diskdə hər hansı giriş-çıxış əməliyyatından əvvəl rədd edilir.

### HTTP Sərtləşdirilməsi

`http_request` (`builtins.ts:257`):

- Metodların icazə siyahısı: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Bloklanmış gedən sorğu başlıqları: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Yönləndirmələr deaktiv edilib (`allowRedirect: false`)
- `guard: "public-only"` ilə `safeOutboundFetch` üzərindən yönləndirilir (özəl/geri dönüş diapazonları bloklanır)
- Cavab `SKILLS_MAX_HTTP_RESPONSE_BYTES` həddində kəsilir; klient `truncated: true` görür

---

## Saxlama

Sxem iki miqrasiyada yerləşir:

- `src/lib/db/migrations/016_create_skills.sql` — `(api_key_id, name)` və `(skill_id, status, created_at)` üzrə indekslərlə əsas `skills` və `skill_executions` cədvəlləri.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — `skills` cədvəlinə `mode`, `source_provider`, `tags` (JSON), `install_count` əlavə edir.

`skill_executions.status` verilənlər bazası səviyyəsində məhdudlaşdırılır: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Bütün son nöqtələr `src/app/api/skills/` altında yaşayır. İdarəetmə son nöqtələri (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) tələb edir** idarəetmə auth** `requireManagementAuth()` vasitəsilə. marketplace/install axınları daha yüngül `isAuthenticated()` (sessiya və ya API düyməsi) istifadə edir.

| Son nöqtə | Metod | Məqsəd |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Qeydiyyatdan keçmiş bacarıqları sadalayın. `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, pagination dəstəkləyir |
| `/api/skills/[id]` | PUT | `enabled` və ya `mode` ni yeniləyin |
| `/api/skills/[id]` | DELETE | ID ilə qeydiyyatdan çıxın |
| `/api/skills/install` | POST | Fərdi bacarıq quraşdırın (işləyici kodu + sxemi) |
| `/api/skills/marketplace` | GET | SkillsMP kataloqunu axtarın ( `q` boş olduqda məşhur defoltları qaytarır) |
| `/api/skills/marketplace/install` | POST | SkillsMP bacarığı quraşdırın (aktiv provayder = `skillsmp` tələb olunur) |
| `/api/skills/skillssh` | GET | skills.sh kataloqunu axtarın (`?q=&limit=`, 100 ilə məhdudlaşır) |
| `/api/skills/skillssh/install` | POST | skills.sh bacarığı quraşdırın (aktiv provayder = `skillssh` tələb olunur) |
| `/api/skills/executions` | GET | Səhifələnmiş icra tarixçəsi (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Qeydiyyatdan keçmiş bacarıq ad-hoc icra edin |

`POST /api/skills/executions` son nöqtəsi `settings.skillsEnabled === false` (`executor.ts:42-45`) olduqda HTTP `503` `{ error: "Skills execution is disabled..." }` ilə qaytarır. Operatorlar əsas açarı çevirə bilər** Parametrlər → AI** .

### Misal: fərdi bacarıq quraşdırın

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

`handlerCode` sətri adır** işləyici adı axtarışı** — icra edilə bilən kod deyil. İcraçı onu `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`) vasitəsilə xəritələşdirir. Marketplace quraşdırmaları bunun əvəzinə `SKILL.md` mətnini bu sahədə saxlayır: model belə bir aləti çağırdıqda, OmniRoute həmin mətni alətin nəticəsi olaraq, 32.000 simvola qədər və kəsildiyi zaman bildirişlə qaytarır. İstənilən istifadəçi tərəfindən təmin edilən mənbə qiymətləndirilmir və bazardan heç bir kod icra edilmir.

---

## MCP Alətləri

Dörd MCP aləti bacarıqlar interfeysini (`open-sse/mcp-server/tools/skillTools.ts`) əhatə edir. MCP serveri işə salındıqda onlar avtomatik qeydiyyatdan keçirilir.

| Alət                          | Təsvir                                                                   |
| ----------------------------- | ------------------------------------------------------------------------ |
| `omniroute_skills_list`       | Bacarıqları siyahıya alır; əlavə filtrlər: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Bacarığı `skillId` vasitəsilə aktivləşdirir/deaktivləşdirir              |
| `omniroute_skills_execute`    | Bacarığı giriş verilənləri ilə icra edir                                 |
| `omniroute_skills_executions` | Son icra tarixçəsi (standart 50, maksimum 100)                           |

Nəqliyyat sazlanması və əhatə dairəsi təyinatları üçün [MCP-SERVER.md](./MCP-SERVER.md) sənədinə baxın.

---

## Yeni Daxili Bacarıq əlavə etmək

1. **İşləyicini müəyyənləşdirin** `src/lib/skills/builtins.ts`. İmza: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Sandbox kod yolu?** `sandboxRunner.run(image, command, env, sandboxConfig({...}))` zəng edin. İcazə siyahısına qarşı `normalizeImage()` istifadə edin.
3. **Fayl sistemi yolu?** Diskə toxunmazdan əvvəl həmişə `resolveWorkspacePath(input, context)` dan keçin.
4. **Şəbəkə zəngi?** `guard: "public-only"` ilə `safeOutboundFetch` istifadə edin; `sanitizeHeaders()` vasitəsilə başlıqları təmizləyin.
5. **Qeydiyyatdan keçin** `builtinSkills`-ya giriş əlavə etməklə.
6. **Quraşdırılmış alət ləqəblərini tel** (optional) `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) ilə yuxarı axın modeli fərqli ad verirsə.
7. **Testlər** `src/lib/skills/__tests__/` (Vitest) ilə.

---

## Yeni Xüsusi (Daxili Olmayan) Bacarığın Əlavə Edilməsi

1. Proses işə salınarkən işləyicini qeydiyyatdan keçirin:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Bacarığı `POST /api/skills/install` vasitəsilə əlavə edin (`handlerCode` sahəsi qeydiyyatdan keçirilmiş işləyicinin adı ilə uyğun olmalıdır).
3. `PUT /api/skills/[id]` vasitəsilə `mode` dəyərini `on` və ya `auto` olaraq dəyişin.

---

## Əməliyyat Məsləhətləri

- **Əsas keçid:** `settings.skillsEnabled = false` bütün icraları bloklayır və `/api/skills/executions` ünvanında HTTP `503` qaytarır. Reyestr yüklənməyə davam edir.
- **Çıxış trafikinə məhdudiyyət qoyun:** tamamilə şəbəkədən təcrid edilmiş izolyasiya üçün `SKILLS_SANDBOX_NETWORK_ENABLED` dəyişənini təyin etməyin (standart davranış). Hər çağırış üçün `networkEnabled: true` təyin edilsə belə, əsas icazə keçidi aktiv olmalıdır.
- **Müəyyən obrazlara icazə verin:** icazə siyahısını genişləndirmək üçün `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` təyin edin.
- **İcraları audit edin:** həm `/dashboard/skills/executions`, həm də `omniroute_skills_executions`, `skill_executions` məlumatlarını sorğulayır. Uğurlu icralara `durationMs`, uğursuz icralara isə `errorMessage` daxildir.
- **Keşin etibarsızlaşdırılması:** verilənlər bazasında əl ilə dəyişiklik etdikdən sonra `skillRegistry.invalidateCache()` çağırın; əks halda 60 saniyə gözləyin.
- **Anonim iş sahəsi:** `apiKeyId` boş olduqda bütün çağırışlar eyni `"anonymous"` iş sahəsinə heşlənir — paylaşımı nəzərə alan kod həmişə həqiqi açar ötürməlidir.

---

## İcra müddəti (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) a-dır** singleton** bu, hər bir bacarıq çağırışını idarə edir. Onun həyat dövrünü başa düşmək fasilələrin aradan qaldırılması, təkrar cəhdlər və icra vəziyyəti üçün vacibdir.

### 5 Mərhələli Həyat Dövrü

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

### Defolt Konfiqurasiya

| Parametr  | Defolt        | vasitəsilə konfiqurasiya edilə bilər |
| --------- | ------------- | ------------------------------------ |
| `timeout` | `30000` (30s) | `skillExecutor.setTimeout(ms)`       |

> **Əhəmiyyətli** : İcraçı `setTimeout()` çağıran singleton —, qlobal olaraq bütün sonrakı çağırışlara təsir edir. Bacarıq başına fasilələr hazırda dəstəklənmir; Əgər hər bir bacarıq üçün fərqli fasilələrə ehtiyacınız varsa, ayrı-ayrı proseslər təqdim edin və ya icraçı ilə əlaqə saxlayın.

### Status Dəyərləri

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

> **Qeyd** : `TIMEOUT` statusu enumda müəyyən edilir, lakin belədir** əslində DB yə yazılmayıb** cari icraçı icrası ilə — timeouts `"Skill execution timed out"` mesajı ilə `ERROR` kimi səthə çıxır. Status nömrəsi gələcək istifadə üçün qorunur.

### İcraların yoxlanılması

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

### Davranışı təkrar sınayın

İcraçı təkrar cəhd etmir. Onun `execute()` metodu tək cəhd edir. `maxRetries` hələ də bacarıq konfiqurasiyasının sahəsidir (`SkillConfigSchema` -də `src/lib/skills/schemas.ts`, default `3`), lakin icraçı onu oxumur.

Hələlik təkrar cəhdlər bacarıq işləyicisinin özündə həyata keçirilməlidir. Daxili bacarıqlar icraçıya qarşı qeydə alınır (məsələn, `registerBuiltinSkills(executor)`); Qeydiyyatdan keçən hansı idarəçi özünün təkrar cəhd dövrəsini bağlaya bilər:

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

## SkillMode Ətraflı

`SkillMode` enum-u (`src/lib/skills/types.ts`) bacarıqların **nə vaxt və necə** çağırıldığını idarə edir:

```ts
enum SkillMode {
  AUTO = "auto", // Bacarığın nə vaxt çağırılacağına LLM qərar verir
  MANUAL = "manual", // Yalnız istifadəçinin açıq sorğusu ilə çağırılır
  HYBRID = "hybrid", // AUTO qiymətləndirməsi + əl ilə əvəzləmə
}
```

> **Qeyd**: Kod bazası `SkillMode` (AUTO/MANUAL/HYBRID) müəyyən edir, lakin `Skill.mode` sahəsi fərqli formadan (`"on" | "off" | "auto"`) istifadə edir. Bunlar əlaqəlidir, lakin eyni deyil — `SkillMode` icraçı siyasəti, `Skill.mode` isə ayrı-ayrı bacarıqların aktivləşdirilməsi üçündür.

### Hər Rejimdən Nə Vaxt İstifadə Etməli

| Rejim    | LLM davranışı                                                                     | İstifadə ssenarisi                                              |
| -------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| `AUTO`   | LLM zəruri hesab etdikdə bacarığı çağıra bilər                                    | Ümumi təyinatlı bacarıqlar (faylların oxunması, HTTP sorğuları) |
| `MANUAL` | LLM bacarığı çağıra bilməz; onu yalnız açıq `executeSkill` API çağırışı işə salır | Həssas əməliyyatlar (verilənlər bazasına yazma, ödənişlər)      |
| `HYBRID` | LLM bacarığı təklif edə bilər; istifadəçi bunu təsdiqləməlidir                    | Yan təsirləri olan, lakin təhlükəli olmayan bacarıqlar          |

### AUTO Qiymətləndirməsi

`AUTO` rejimi aktiv olduqda, hər bir namizəd bacarıq sorğunun kontekstinə qarşı
`src/lib/skills/injection.ts` faylındakı `scoreAutoSkill()` tərəfindən qiymətləndirilir — bu,
toplanan tam ədəd xalları sistemidir (bacarıq adının uyğunluğu, ad/teq/təsvir tokenlərinin üst-üstə düşməsi,
fon səbəbi ipucları, provayder ipucu bonusu/cəriməsi). `score >= AUTO_MIN_SCORE = 3`
şərtini ödəyən ən yaxşı `AUTO_MAX_SKILLS = 5` bacarıq çağırıla bilən alətlər kimi
əlavə edilir; bərabərliklər əvvəlcə `installCount`, sonra isə ada görə həll olunur. Tam xal cədvəlinə
bu sənədin əvvəlindəki [**Alət Sxeminin Yaradılması → AUTO Qiymətləndirməsi**](#auto-scoring)
bölməsində baxın; `0.6` tipli onluq hədd və `registry.ts` daxilində qiymətləndirmə yoxdur.

---

## Daxili Bacarıqlar Kataloqu

OmniRoute seçilmiş daxili bacarıqlar dəsti ilə göndərilir (`src/lib/skills/builtins.ts`). Ən ümumi olanlar:

### Digər Daxili Kateqoriyalar

| Kateqoriya | Bacarıqlar                                   | Rejim  |
| ---------- | -------------------------------------------- | ------ |
| Fayl I/O   | `file_read`, `file_write`                    | AUTO   |
| HTTP       | `http_request`                               | AUTO   |
| Axtar      | `web_search`                                 | AUTO   |
| Code Exec  | `eval_code` (qum qutusu JavaScript/Python)   | HYBRID |
| Sistem     | `execute_command` (qum qutusunda CLI icrası) | MANUAL |

### Xüsusi Bacarıq əlavə etmək

Plugin sistemi vasitəsilə fərdi bacarıq əlavə etmək üçün [Plugin SDK & Skills Integration-a](./PLUGIN_SDK.md) baxın.

---

## Həmçinin baxın

- [MCP-SERVER.md](./MCP-SERVER.md) — MCP alətlərinin qeydiyyatı və nəqliyyat mexanizmləri
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A tapşırığının həyat dövrü və bacarıqların yönləndirilməsi
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — istifadəçi üçün giriş
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — sorğu emalı ardıcıllığı və komponent xəritəsi
- Mənbə: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Testlər: `src/lib/skills/__tests__/integration.test.ts`
