# REASONING_REPLAY (Azərbaycan dili)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/REASONING_REPLAY.md) · 🇪🇹 [am](../../../am/docs/routing/REASONING_REPLAY.md) · 🇸🇦 [ar](../../../ar/docs/routing/REASONING_REPLAY.md) · 🇧🇬 [bg](../../../bg/docs/routing/REASONING_REPLAY.md) · 🇧🇩 [bn](../../../bn/docs/routing/REASONING_REPLAY.md) · 🇧🇦 [bs](../../../bs/docs/routing/REASONING_REPLAY.md) · 🇨🇿 [cs](../../../cs/docs/routing/REASONING_REPLAY.md) · 🇩🇰 [da](../../../da/docs/routing/REASONING_REPLAY.md) · 🇩🇪 [de](../../../de/docs/routing/REASONING_REPLAY.md) · 🇬🇷 [el](../../../el/docs/routing/REASONING_REPLAY.md) · 🇪🇸 [es](../../../es/docs/routing/REASONING_REPLAY.md) · 🇪🇪 [et](../../../et/docs/routing/REASONING_REPLAY.md) · 🇮🇷 [fa](../../../fa/docs/routing/REASONING_REPLAY.md) · 🇫🇮 [fi](../../../fi/docs/routing/REASONING_REPLAY.md) · 🇫🇷 [fr](../../../fr/docs/routing/REASONING_REPLAY.md) · 🇮🇪 [ga](../../../ga/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [gu](../../../gu/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ha](../../../ha/docs/routing/REASONING_REPLAY.md) · 🇮🇱 [he](../../../he/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [hi](../../../hi/docs/routing/REASONING_REPLAY.md) · 🇭🇷 [hr](../../../hr/docs/routing/REASONING_REPLAY.md) · 🇭🇺 [hu](../../../hu/docs/routing/REASONING_REPLAY.md) · 🇦🇲 [hy](../../../hy/docs/routing/REASONING_REPLAY.md) · 🇮🇩 [id](../../../id/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ig](../../../ig/docs/routing/REASONING_REPLAY.md) · 🇮🇹 [it](../../../it/docs/routing/REASONING_REPLAY.md) · 🇯🇵 [ja](../../../ja/docs/routing/REASONING_REPLAY.md) · 🇬🇪 [ka](../../../ka/docs/routing/REASONING_REPLAY.md) · 🇰🇭 [km](../../../km/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [kn](../../../kn/docs/routing/REASONING_REPLAY.md) · 🇰🇷 [ko](../../../ko/docs/routing/REASONING_REPLAY.md) · 🇱🇹 [lt](../../../lt/docs/routing/REASONING_REPLAY.md) · 🇱🇻 [lv](../../../lv/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ml](../../../ml/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [mr](../../../mr/docs/routing/REASONING_REPLAY.md) · 🇲🇾 [ms](../../../ms/docs/routing/REASONING_REPLAY.md) · 🇲🇹 [mt](../../../mt/docs/routing/REASONING_REPLAY.md) · 🇲🇲 [my](../../../my/docs/routing/REASONING_REPLAY.md) · 🇳🇵 [ne](../../../ne/docs/routing/REASONING_REPLAY.md) · 🇳🇱 [nl](../../../nl/docs/routing/REASONING_REPLAY.md) · 🇳🇴 [no](../../../no/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [or](../../../or/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [pa](../../../pa/docs/routing/REASONING_REPLAY.md) · 🇵🇭 [phi](../../../phi/docs/routing/REASONING_REPLAY.md) · 🇵🇱 [pl](../../../pl/docs/routing/REASONING_REPLAY.md) · 🇵🇹 [pt](../../../pt/docs/routing/REASONING_REPLAY.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/REASONING_REPLAY.md) · 🇷🇴 [ro](../../../ro/docs/routing/REASONING_REPLAY.md) · 🇷🇺 [ru](../../../ru/docs/routing/REASONING_REPLAY.md) · 🇱🇰 [si](../../../si/docs/routing/REASONING_REPLAY.md) · 🇸🇰 [sk](../../../sk/docs/routing/REASONING_REPLAY.md) · 🇸🇮 [sl](../../../sl/docs/routing/REASONING_REPLAY.md) · 🇷🇸 [sr](../../../sr/docs/routing/REASONING_REPLAY.md) · 🇸🇪 [sv](../../../sv/docs/routing/REASONING_REPLAY.md) · 🇰🇪 [sw](../../../sw/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ta](../../../ta/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [te](../../../te/docs/routing/REASONING_REPLAY.md) · 🇹🇭 [th](../../../th/docs/routing/REASONING_REPLAY.md) · 🇹🇷 [tr](../../../tr/docs/routing/REASONING_REPLAY.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/REASONING_REPLAY.md) · 🇵🇰 [ur](../../../ur/docs/routing/REASONING_REPLAY.md) · 🇺🇿 [uz](../../../uz/docs/routing/REASONING_REPLAY.md) · 🇻🇳 [vi](../../../vi/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [yo](../../../yo/docs/routing/REASONING_REPLAY.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/REASONING_REPLAY.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/REASONING_REPLAY.md)

---

> **Həqiqətin mənbəyi:** `src/lib/db/reasoningCache.ts`, `open-sse/services/reasoningCache.ts`

OmniRoute düşünmə rejimi modelləri tərəfindən istehsal edilən köməkçi `reasoning_content` çəkir və yuxarı provayder tələb etdikdə, onu çoxdövrəli sorğularda şəffaf şəkildə təkrarlayır. Bu, müştərinin söhbət tarixçəsində əvvəlki növbənin əsaslandırmasını əldən verdiyi zaman ciddi provayderlərin qaldırdığı HTTP 400 səhvlərini aradan qaldırır.

## Bu Niyə Mövcuddur

Bir neçə düşünmə rejimi təminatçıları təqib növbəsini rədd edirlər** əvvəlki köməkçi mesajına orijinal `reasoning_content` daxildir** . Upstream aşağıdakı kimi mesajlarla 400 qaytarır:

```
Param Incorrect: The reasoning_content in the thinking mode must be passed back to the API.
```

Lakin tipik müştərilər (Cursor, Cline, Roo Code, OpenAI SDK) `reasoning_content` təkrar oynatdıqları tarixdən silirlər. OmniRoute onu server tərəfindəki keşdən bərpa edir ki, yuxarı axının gördüyü sorğu ardıcıl olsun. #1628-ci buraxılış hibrid memory/SQLite əzmkarlığını təqdim etdi, beləliklə keş prosesin yenidən başlaması zamanı sağ qalsın.

## Memarlıq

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

Çəkmə `open-sse/handlers/chatCore.ts` -da baş verir (iki sayt, iki `cacheReasoningFromAssistantMessage` zəng saytında). Təkrarlama `open-sse/translator/index.ts` də sxem məcburiyyətindən sonra, lakin göndərilmədən əvvəl baş verir.

Alət-zəng qeydləri `buildToolCallCacheKey()` altında saxlanılır, sorğunun əhatə dairəsi, provayder və model və alət çağırışı id-si, buna görə də başqa API açarı, sessiya və ya hədəf tərəfindən istifadə edilən eyni id girişi seçmir və ya üzərinə yazmır. Əhatə dairəsi `buildReasoningCacheScope()` dən gəlir: API açar identifikatoru, üstəgəl sorğuda bir seans açarı. Buna görə də `tool_call_id` sütunu və tablosunda həmin qeydlər üçün bu həzm göstərilir. Çəkmə və təkrar oynatma hər ikisi tələb olunan provider/model identifikasiyasından istifadə edir, həyat dövrü ləqəbləri və ya səy-variant normallaşdırma yuxarı axını modeli dəyişdirməzdən əvvəl, hər iki tərəf eyni girişi açar və təsdiqləyir.

Sadə (alət tələb etməyən) köməkçi növbələri fərqli şəkildə açar: `buildAssistantMessageCacheKey()` sessiyanın əhatə dairəsini, provayderi və modeli, üstəgəl bu növbəyə qədər normallaşdırılmış OpenAI formatlı transkripti həzm edir, çünki `tools` mövcud olduqdan sonra DeepSeek _every_ əvvəlki növbənin əsaslandırılmasını tələb edir. Responses-API hədəfləri üçün (məsələn, `opencode-go/deepseek-v4-flash`, `/responses`-yə yönləndirilmiş) yuxarı orqan `messages` deyil, `input` daşıyır, ona görə də `translateRequest()` (`open-sse/translator/index.ts`) geri çağırış seçimi vasitəsilə həzm etdiyi pivot transkriptini bildirir və tutma saytları həmin transkripti həzm edir. Cavabları təkrar oxutma keçidi hər mənbə formatı üçün OpenAI pivotu üzərində işləyir, ona görə də Anthropic Mesaj müştəriləri (Claude → OpenAI → Cavabları) da təkrar oxunur.

## Saxlama — Hibrid Yaddaş + SQLite

İsti yol qəzanın bərpası və tablosunun görünməsi üçün SQLite cədvəli ilə dəstəklənən yaddaşdaxili `Map` (LRU-by-creation) istifadə edir.

| Qat    | İcra                                           | Məqsəd                                                    |
| ------ | ---------------------------------------------- | --------------------------------------------------------- |
| Yaddaş | `Map` in `open-sse/services/reasoningCache.ts` | Sürətli axtarışlar, ən qədimi 200-də çıxarılır            |
| DB     | `reasoning_cache` cədvəli (`src/lib/db/`)      | Yenidən başlatmalarda davam edir, statistikanı idarə edir |

Yazılar hər ikisinə gedir. Oxuyanlar əvvəlcə yaddaşla məsləhətləşir, sonra DB -ya qayıdır (DB hitləri yaddaşa qaytarılır). DB uğursuzluqları ölümcül deyil — yaddaşdaxili keş isti yola xidmət etməyə davam edir.

**Defoltlar:**

- TTL: `2h` (`TTL_MS = 2 * 60 * 60 * 1000`)
- Maksimum yaddaş qeydləri: `200` (`MAX_MEMORY_ENTRIES`)
- Evdən çıxarma: ən qədim `createdAt` əvvəlcə

## Verilənlər bazası sxemi

Miqrasiya: `src/lib/db/migrations/033_create_reasoning_cache.sql`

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

İndekslər: `expires_at`, `provider`, `model`, `created_at`. `expires_at` Unix epoch saniyələri kimi saxlanılır; SELECT təbəqəsi `EXPIRES_AT_EPOCH_SQL` vasitəsilə köhnə mətn dəyərlərini normallaşdırır.

## Provayder / Modelin aşkarlanması

`requiresReasoningReplay(provider, model)` `true` qaytardıqda təkrar oxutma aktiv edilir. Funksiya `open-sse/services/reasoningCache.ts`-də iki siyahı yoxlayır.

**Provayder IDs (dəqiq uyğunluq, böyük hərflərə həssas deyil):**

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

**Model regex nümunələri (hərf hərflərə həssas deyil):**

- `/deepseek-r1/i`
- `/deepseek-reasoner/i`
- `/deepseek-chat/i`
- `/deepseek[-/]?v4[-.]flash/i` və `/deepseek[-/]?v4[-.]pro/i` (V4 Flash / Pro, isteğe bağlı `-free` şəkilçisi)
- `/(deepseek|zen\/deepseek)-v4/i`
- `/kimi[-/]k\d/i`
- `/qwq/i`
- `/qwen.*think/i`
- `/glm.*think/i`
- `/^mimo[-.]?v\d/i`

Yeni ciddi provider/model əlavə etmək bu siyahılardan birinə əlavə etmək və təkrar inyeksiyanı təsdiq edən vahid testi yazmaq deməkdir. PR təsviri dəyişikliyə səbəb olan dəqiq yuxarı 400 sətrini göstərməlidir.

## REST API

Keş `src/app/api/cache/reasoning/route.ts` altında iki son nöqtəni ifşa edir. Hər ikisi idarəetmə identifikasiyası tələb edir (`isAuthenticated` from `@/shared/utils/apiAuth`).

| Metod  | Son nöqtə                                                 | Təsvir                                                        |
| ------ | --------------------------------------------------------- | ------------------------------------------------------------- |
| GET    | `/api/cache/reasoning`                                    | Statistikalar + səhifələnmiş girişlər                         |
| GET    | `/api/cache/reasoning?provider=deepseek&model=...&limit=` | Filtrlənmiş siyahı (`limit` `[1, 200]` ilə sıxışdırılıb)      |
| DELETE | `/api/cache/reasoning`                                    | Hər şeyi silin (yaddaş + DB) və hit/miss saylarını sıfırlayın |
| DELETE | `/api/cache/reasoning?provider=deepseek`                  | Yalnız bir provayder üçün girişləri silin                     |
| DELETE | `/api/cache/reasoning?toolCallId=call_abc`                | Tək girişi silin                                              |

**GET cavab forması:**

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

## Əməliyyat qeydləri

- **Təmizləmə:** `cleanupReasoningCache()` vaxtı keçmiş yaddaş qeydlərini təmizləyir və `DELETE FROM reasoning_cache WHERE expires_at <= unixepoch('now')` işə salır. Səhiyyə işçiləri bunu vaxtaşırı çağırırlar.
- **Qəza bərpası:** Yenidən başladıqdan sonra yaddaş boşdur, lakin DB hələ də vaxtı bitməmiş qeydləri saxlayır. Verilmiş `tool_call_id` üçün ilk axtarış DB hitdir; sonrakı axtarışlar yaddaş hitləridir.
- **Təkmilləşdirmə qeydi:** provider/model ad sahəsi dəyişikliyinə qədər davam edən girişlər əvvəlki həzmdən istifadə edir və artıq uyğun gəlmir; onlar 2 saat TTL müddəti bitənə qədər SQLite də qalırlar və sonra təmizlənirlər.
- **Heç bir əsaslandırma, keş yoxdur:** `cacheReasoningFromAssistantMessage` köməkçi mesajda `reasoning_content` / `reasoning` sahəsi olmadıqda `0` qaytarır, ona görə də qeyri-düşüncə cavabları heç bir xərc tələb etmir.
- **Write is gated too:** both call sites in `chatCore.ts` (non-streaming and streaming) only call `cacheReasoningFromAssistantMessage()` when `requiresReasoningReplay(provider, model)` is `true` — the same predicate the read side checks. Installs that never touch a replay provider stop paying for the write, the index update, and the try/catch on every reasoning-bearing response.
- **Qeyri-ciddi provayderlər:** `requiresReasoningReplay` `false` və hədəf format OpenAI olduqda, tərcüməçi** zolaqlar** gedən mesajlardan hər hansı `reasoning_content` sahəsi — OpenAI Chat Completions onu qəbul etmir.

## Muse Opaque-Reasoning Sahibliyi

Muse (`muse-code`) zəng edənə bağlı qeyri-şəffaf əsaslandırmanı (`encrypted_content`) qaytarır. Onu fərqli hesab və ya xatırladılmış etimadnamə ilə təkrar oxutma yuxarıda uğursuz olur, buna görə də yerli OAuth sorğuları hər sorğu fırlanması əvəzinə sessiya səviyyəli sahiblikdən istifadə edir (`src/sse/services/museSessionOwnership.ts`, `src/sse/handlers/chat.ts` ilə tətbiq edilir). Açıq şəkildə seçilmiş API açarı əlaqələri və yalnız API açarı konfiqurasiyaları bu sahiblik rejimi olmadan mövcud marşrutlaşdırmalarını saxlayır.

- Hər növbədə sabit seans ID təmin edin: `x-omniroute-session-id`, `x-omniroute-session`, `x-session-id`, və ya `x-codex-session-id`; alternativ olaraq bədəndə `prompt_cache_key`, `session_id`, `conversation_id` və ya `metadata.session_id` istifadə edin (bu üstünlük sırasında). İki və ya daha çox yerli OAuth hesabı aktiv olduqda çatışmayan və ya boş IDs 400 qaytarır; tək bir OAuth hesabı ilə fırlanma üçün heç bir şey yoxdur, buna görə də belə bir sorğu bağlanmamış marşrutlaşdırma saxlayır. Əhatə dairəsinə zəng edənin OmniRoute API açarı ID daxildir.
- API açarı qoşulma siyasəti ilə icazə verilən, ID bağlantısı ilə sifariş edilən aktiv yerli OAuth hesabları üzrə yeni müstəqil sessiyalar. Raund-robin, terminal statusu (`banned`, `expired`, `credits_exhausted`) olan və ya tələb olunan model üçün model kilidli olan əlaqənin soyudulma müddətində hesabları ötür; Muse upstream uğursuzluqları digər provayderlər kimi soyutma müddətini və pozucu vəziyyətini qeyd edir. Açıqca məcburi əlaqə yeni sessiya üçün dövriyyədən yan keçir, lakin mövcud sahibi ləğv edə bilməz.
- Sahib uğurlu cavab verənə qədər, sahibi əlçatan olmayan sessiya sağlam hesaba yenidən iddia edilir. İlk uğurlu cavabdan sonra sessiya 30 gün boş qalana qədər həmin sahibə bağlanmış qalır (`MUSE_SESSION_IDLE_TTL_MS`).
- Hər bir davam və alət-nəticə növbəsi sessiya sahibinə bağlanır: əlaqə, hesab identifikasiyası və etimadnamənin yenilənməsi cəhdləri daxil olmaqla, yuxarı axını cəhdlərindən əvvəl yenidən yoxlanılır. Cavablar çağırış IDs/item istinadları və Çat Tamamlamaları aləti-zəngi IDs həmin sessiya və nəsil üçün qeydə alınmış olmalıdır.
- `muse_session_ownership` ad məkanında (`src/lib/db/museSessionOwnership.ts`)SQLite `key_value` qeydləri sahibliyi və fırlanma kursorunu yenidən işə salmaqda davam edir. Hər bir iddia və təqdim edilmiş cavab sessiyanın fəaliyyət möhürünü təzələyir; `MUSE_SESSION_IDLE_TTL_MS` -dən daha uzun boş sessiya kəsilir (sahibi pin, təqdim edilmiş bayraq və qeydə alınmış opaque/reference heşləri), ən çoxu hər 10 dəqiqədə bir dəfə və məhdud qruplarla, ona görə də onun tarixinin sonrakı təkrarı naməlum sahib kimi bağlana bilmir. Qeydlər sirr və ya söhbət tarixçəsini deyil, əlaqə IDs və hesab şəxsiyyətinin heşlərini, etimadnamələri, qeyri-şəffaf məzmunu və davam istinadlarını ehtiva edir. Müştərilər tam tarixlərini və qeyri-şəffaf əsaslandırmalarını saxlamalı və göndərməlidirlər.
- Naməlum və ya xarici qeyri-şəffaf mülahizə, itkin sahib, əlçatmaz sahib hesabı və ya qeydə alınmış tarixçəsi olan nəsil dəyişikliyi açıq 4xx/503 — heç vaxt səssiz hesablar arası uğursuzluqla bağlanır və heç vaxt əsaslandırmadan imtina edir.
- Xatırlatılmış eyni hesab açarı yalnız sessiya təkrar oynatılan tarixçə qeydə alınmadıqda qəbul edilir; qeydə alınmış seanslar təzə başlayana qədər qapalı qalır.
- Boş yuxarı cavab cavabı (`upstream_empty_response` / `empty_response`, zəng edənə heç nə verilmir) eyni sahibdə ən çox iki dəfə, 0,5 s, sonra 1,5 s (`MUSE_EMPTY_RESPONSE_RETRY_DELAYS_MS`) sonra təkrar sınanır. Bütün cəhdlər boşdursa, orijinal 502 soyuducu və ya kəsici işarəsi olmadan qaytarılır, beləliklə, ləpələnmiş cavab heç vaxt sahibini kilidləmir.
- Bütün `muse-code` sorğuları axın yazıları da daxil olmaqla semantik keş oxunuşlarını və yazılarını yan keçir, buna görə də keşlənmiş qeyri-şəffaf çıxış başqa sessiya sahibini əldə edə bilməz.

Reqressiya qoruyucuları: `tests/unit/muse-session-ownership.test.ts`, `tests/unit/muse-session-ownership-retention.test.ts`, `tests/unit/muse-empty-response-retry.test.ts`, və `tests/unit/chatcore-semantic-cache.test.ts`.

## Növbəti Hədəfdə Kəsilmiş axının davam etdirilməsi (daxil olun)

Combo, çıxış istehsal edən kimi bir axın hədəfini həyata keçirir, beləliklə, sonradan gələn kəsmə uğursuzluq kimi müştəriyə çatmaq üçün istifadə olunur. Daxil olan kombinlər üçün kombo özü cavabı növbəti hədəfində davam etdirə bilər. Bu, yuxarıdakı əsaslandırma keşindən (heç vaxt ona yazmır) və `open-sse/services/streamRecovery.ts`-da eyni hədəf bərpasından ayrıdır.

- **Aktivləşdirin:** xüsusiyyət bayrağı `COMBO_STREAM_CHECKPOINT_ENABLED` (defolt** off** ) və kombinasiyada** sahibi** konfiqurasiya, `resumeStreamFromCheckpoint: true` plus boş olmayan `reasoningCheckpointProviders`. Parametrlər → Combo defoltları heç vaxt heç birini vermir.
- **Əhatə dairəsi:** düz mətn tarixçəsi (alətlər, alət nəticələri və ya media yoxdur), bağlı sessiya və ya bərkidilmiş model, ardıcıl göndərmə (hedcinq yoxdur, qorunan prioritet hədəf yoxdur) və provayderi siyahıya alınmış sonrakı hədəfi olan axın, tək seçimli Çat Tamamlama sorğusu. Başqa hər şey bugünkü davranışı saxlayır. Cavablar, Mesajlar və Gemini yerli axınları bərpa edilmir.
- **Yoxlama məntəqəsi:** axın axarkən, hər bir tam hadisə dəyişmədən ötürülür və onun mətni və sadə mülahizələri yaddaşda saxlanılır (ən çoxu** 64 KiB** , heç vaxt daxil edilməmişdir). İmzalanmış, şifrələnmiş və ya gizli əsaslandırma yoxlama məntəqəsinin natamam olduğunu göstərir və natamam yoxlama nöqtəsi heç vaxt ötürülmür.
- **Kəsmə:** şlüzün `stream_error` çərçivəsi, nəqliyyat xətası və ya terminal olmadan bitən gövdə. Kombo bərpanın işlədiyini bilənə qədər bu uğursuzluq saxlanılır. Alət çağırışı, imtina, bir neçə seçim, qanuni terminal, müştərinin ayrılması və ya kombinin tanımadığı hər hansı çərçivə iddianı bitirir: axın toxunulmaz davam edir.
- **Əvəzedici:** kombonun normal qapılarının qəbul etdiyi növbəti sadalanan hədəfə bir göndəriş, paylaşılan cəhd büdcəsinin bir yuvasından istifadə etməklə və heç bir kombinasiya, ailə və ya nəqliyyat təkrar cəhdi olmadan. O, çatdırılan mətni və əsaslandırmanı aparıcı sistem mesajında (etimadnamə formalı sətirlər düzəldilmiş) sitat gətirilən etibarsız məlumat kimi qəbul edir və dəqiq** lövbər** : çatdırılan mətnin son 64 kod nöqtəsi. Heç bir mətn çatdırılmasaydı, əvəz sadəcə əsaslandırmadan cavab verir.
- **Dikiş:** əvvəlcə bütün əvəz oxunur (ən çox** 64 KiB** və** 30 s** kəsikdən) və məlum terminala (`stop` və ya `length`), alət çağırışına və tək seçimə malik olmalıdır. Mətn çatdırıldıqda, onun ilk simvolları lövbərə tam bərabər olmalıdır (Unicode və ya boşluq normallaşması yoxdur); əks-səda bir dəfə silinir. Müştəri daha sonra yalnız oxuduğu axının eyniliyində (`id`, `model`, `created`) lövbərdən sonra sözləri, bir terminal yığınını, birini göndərdiyi təqdirdə əvəzedicinin istifadə treylerini və tək `[DONE]` alır. Əvəz olunan şəxsin öz əsaslandırması irəli sürülmür.
- **İşləmədikdə:** sadalanan hədəf yoxdur, çatışmayan lövbər, uğursuz və ya böyük ölçülü dəyişdirmə və ya natamam yoxlama məntəqəsi. Müştəri artıq malik olduğu prefiksi saxlayır və orijinal, artıq təmizlənmiş nasazlığı alır.
- **Üstünlük:** əgər eyni məqsədli bərpa artıq kəsimi həll edibsə, kombin heç bir kəsik görmür və heç nə etmir. Kəsmə üçün kombin davam edə bilər, kombonun bərpası eyni hədəfli orta axın davamından (`STREAM_RECOVERY_MIDSTREAM_ENABLED`) üstünlük təşkil edir: kombo göndərişi yuxarı axın sorğusundan əvvəl silinmiş daxili gövdə sahəsi ilə qeyd edir və yuxarı axın işləyicisi bu davamı atlayır (hər hansı çıxışa təsir etməmişdən əvvəl təkrar cəhd).
- **Mühasibat uçotu:** hər bir real cəhd, o cümlədən müştəri üçün heç bir nəticə verməyən əvəzetmə, adi tək model yolu ilə göndərilir və birləşmiş sorğu kimi qeydə alınır.

Reqressiya qoruyucusu: `tests/unit/combo-stream-checkpoint.test.ts`.

## Həmçinin baxın

- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — elektrik açarları, soyuducular, model kilidləri
- [TROUBLESHOOTING.md](../guides/TROUBLESHOOTING.md) — yuxarı axın 400-lərin diaqnostikası
- Mənbə: `src/lib/db/reasoningCache.ts`, `open-sse/services/reasoningCache.ts`, `open-sse/translator/index.ts`
- Miqrasiya: `src/lib/db/migrations/033_create_reasoning_cache.sql`
- API marşrutu: `src/app/api/cache/reasoning/route.ts`
- Orijinal buraxılış: #1628
