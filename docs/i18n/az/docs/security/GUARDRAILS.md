# Guardrails (Azərbaycan dili)

🌐 **Languages:** 🇺🇸 [English](../../../../security/GUARDRAILS.md) · 🇪🇹 [am](../../../am/docs/security/GUARDRAILS.md) · 🇸🇦 [ar](../../../ar/docs/security/GUARDRAILS.md) · 🇧🇬 [bg](../../../bg/docs/security/GUARDRAILS.md) · 🇧🇩 [bn](../../../bn/docs/security/GUARDRAILS.md) · 🇧🇦 [bs](../../../bs/docs/security/GUARDRAILS.md) · 🇨🇿 [cs](../../../cs/docs/security/GUARDRAILS.md) · 🇩🇰 [da](../../../da/docs/security/GUARDRAILS.md) · 🇩🇪 [de](../../../de/docs/security/GUARDRAILS.md) · 🇬🇷 [el](../../../el/docs/security/GUARDRAILS.md) · 🇪🇸 [es](../../../es/docs/security/GUARDRAILS.md) · 🇪🇪 [et](../../../et/docs/security/GUARDRAILS.md) · 🇮🇷 [fa](../../../fa/docs/security/GUARDRAILS.md) · 🇫🇮 [fi](../../../fi/docs/security/GUARDRAILS.md) · 🇫🇷 [fr](../../../fr/docs/security/GUARDRAILS.md) · 🇮🇪 [ga](../../../ga/docs/security/GUARDRAILS.md) · 🇮🇳 [gu](../../../gu/docs/security/GUARDRAILS.md) · 🇳🇬 [ha](../../../ha/docs/security/GUARDRAILS.md) · 🇮🇱 [he](../../../he/docs/security/GUARDRAILS.md) · 🇮🇳 [hi](../../../hi/docs/security/GUARDRAILS.md) · 🇭🇷 [hr](../../../hr/docs/security/GUARDRAILS.md) · 🇭🇺 [hu](../../../hu/docs/security/GUARDRAILS.md) · 🇦🇲 [hy](../../../hy/docs/security/GUARDRAILS.md) · 🇮🇩 [id](../../../id/docs/security/GUARDRAILS.md) · 🇳🇬 [ig](../../../ig/docs/security/GUARDRAILS.md) · 🇮🇹 [it](../../../it/docs/security/GUARDRAILS.md) · 🇯🇵 [ja](../../../ja/docs/security/GUARDRAILS.md) · 🇬🇪 [ka](../../../ka/docs/security/GUARDRAILS.md) · 🇰🇭 [km](../../../km/docs/security/GUARDRAILS.md) · 🇮🇳 [kn](../../../kn/docs/security/GUARDRAILS.md) · 🇰🇷 [ko](../../../ko/docs/security/GUARDRAILS.md) · 🇱🇹 [lt](../../../lt/docs/security/GUARDRAILS.md) · 🇱🇻 [lv](../../../lv/docs/security/GUARDRAILS.md) · 🇮🇳 [ml](../../../ml/docs/security/GUARDRAILS.md) · 🇮🇳 [mr](../../../mr/docs/security/GUARDRAILS.md) · 🇲🇾 [ms](../../../ms/docs/security/GUARDRAILS.md) · 🇲🇹 [mt](../../../mt/docs/security/GUARDRAILS.md) · 🇲🇲 [my](../../../my/docs/security/GUARDRAILS.md) · 🇳🇵 [ne](../../../ne/docs/security/GUARDRAILS.md) · 🇳🇱 [nl](../../../nl/docs/security/GUARDRAILS.md) · 🇳🇴 [no](../../../no/docs/security/GUARDRAILS.md) · 🇮🇳 [or](../../../or/docs/security/GUARDRAILS.md) · 🇮🇳 [pa](../../../pa/docs/security/GUARDRAILS.md) · 🇵🇭 [phi](../../../phi/docs/security/GUARDRAILS.md) · 🇵🇱 [pl](../../../pl/docs/security/GUARDRAILS.md) · 🇵🇹 [pt](../../../pt/docs/security/GUARDRAILS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/GUARDRAILS.md) · 🇷🇴 [ro](../../../ro/docs/security/GUARDRAILS.md) · 🇷🇺 [ru](../../../ru/docs/security/GUARDRAILS.md) · 🇱🇰 [si](../../../si/docs/security/GUARDRAILS.md) · 🇸🇰 [sk](../../../sk/docs/security/GUARDRAILS.md) · 🇸🇮 [sl](../../../sl/docs/security/GUARDRAILS.md) · 🇷🇸 [sr](../../../sr/docs/security/GUARDRAILS.md) · 🇸🇪 [sv](../../../sv/docs/security/GUARDRAILS.md) · 🇰🇪 [sw](../../../sw/docs/security/GUARDRAILS.md) · 🇮🇳 [ta](../../../ta/docs/security/GUARDRAILS.md) · 🇮🇳 [te](../../../te/docs/security/GUARDRAILS.md) · 🇹🇭 [th](../../../th/docs/security/GUARDRAILS.md) · 🇹🇷 [tr](../../../tr/docs/security/GUARDRAILS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/GUARDRAILS.md) · 🇵🇰 [ur](../../../ur/docs/security/GUARDRAILS.md) · 🇺🇿 [uz](../../../uz/docs/security/GUARDRAILS.md) · 🇻🇳 [vi](../../../vi/docs/security/GUARDRAILS.md) · 🇳🇬 [yo](../../../yo/docs/security/GUARDRAILS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/GUARDRAILS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/GUARDRAILS.md)

---

> **Həqiqət mənbəyi:** `src/lib/guardrails/`

Guardrail-lar OmniRoute ilə upstream provayderlər arasındakı sərhəddə
təhlükəsizlik, siyasət və məzmun transformasiyalarını tətbiq edir. Hər bir guardrail
sorğu payload-larını (`preCall`) və upstream cavablarını (`postCall`) yoxlaya
(və istəyə görə rədd edə, transformasiya edə və ya onlara annotasiya əlavə edə bilər).

Sistem **fail-open** prinsipindən istifadə edir: icra zamanı guardrail xəta
atarsa, registry xətanı qeyd edir və sorğunu uğursuz hesab etmək əvəzinə növbəti
guardrail ilə davam edir. Bloklama açıq qərardır (`block: true`) və heç vaxt
təsadüfən baş vermir. Yeganə istisna ləğv edilmiş sorğudur: çağıranın `signal`-ı
ləğv edildikdə, xəta atan guardrail ötürülmək əvəzinə hook icrasını rədd edir.

Hook-lar hər route və ya hər cavab üçün işə düşmür. Guardrail-a təhlükəsizlik
nəzarəti kimi etibar etməzdən əvvəl [Əhatə dairəsi və məhdudiyyətlər](#coverage-and-limits)
bölməsini oxuyun.

## Daxili qoruyucu mexanizmlər

Reyestr import zamanı bu qoruyucu mexanizmləri prioritet sırası ilə avtomatik yükləyir
(`registry.ts` → `registerDefaultGuardrails()` bölməsinə baxın):

| Prioritet | Ad                  | Mərhələ(lər)   | Fayl                      |
| --------- | ------------------- | -------------- | ------------------------- |
| `1`       | `agent-guard`       | `preCall`      | `agentGuard/guardrail.ts` |
| `5`       | `vision-bridge`     | `preCall`      | `visionBridge.ts`         |
| `6`       | `audio-bridge`      | `preCall`      | `audioBridge.ts`          |
| `7`       | `video-bridge`      | `preCall`      | `videoBridge.ts`          |
| `10`      | `pii-masker`        | `pre` + `post` | `piiMasker.ts`            |
| `20`      | `prompt-injection`  | `preCall`      | `promptInjection.ts`      |
| `95`      | `credential-masker` | `pre` + `post` | `credentialMasker.ts`     |

Daha aşağı prioritet nömrələri **əvvəl** icra olunur.

### Vision Bridge (`visionBridge.ts`) — Modallıq körpüsü PR-1

GLM 5.3 əsas modeli və `glm-5.3-{low,high,max}` modelləri reyestr/spesifikasiya metadatasında açıq şəkildə
`supportsVision:false` olaraq göstərilir. GLM 5.3 Flash variantları isə yerli görmə dəstəkli modellər olaraq qalır.
Claude Code-un `/v1/messages` marşrutu Claude-dan OpenAI-yə tərcümədən **əvvəl** paylaşılan
`handleChat` çağırışöncəsi qoruyucu mexanizmlər zəncirinə daxil olur; iç-içə yerləşən
`Read` alət nəticəsi şəkilləri OpenAI `image_url` məzmununa qaldırılmadan əvvəl təsvir edilməli və ya emal olunmalıdır (#17069).

**Görmə dəstəyi olmayan modellərə** yönələn şəkil ehtiva edən sorğuları ələ keçirir və ya bütün sorğunu görmə dəstəkli modelə yönləndirir, ya da upstream çağırışından əvvəl şəkil hissələrini konfiqurasiya edilə bilən görmə modeli tərəfindən yaradılan mətn təsvirləri ilə əvəz edir. Bu, yalnız mətn dəstəkləyən provayderlərə multimodal yükləri şəffaf şəkildə emal etməyə imkan verir.

Axın:

1. Hədəf model artıq görməni dəstəkləyirsə, buraxılır (`isVisionBridgeForcedModel` məcburi körpü siyahısında görünməsi istisnadır).
2. `extractImageParts(messages)` vasitəsilə şəkil hissələri çıxarılır
   (`visionBridgeHelpers.ts`); bu funksiya `open-sse/utils/mediaParts.ts` daxilindəki
   **vahid media detektoru** `detectMediaParts()` funksiyasına delegasiya edir — combo uyğunluq filtri ilə paylaşılan yeganə həqiqət mənbəyinə.
   Çıxarış yalnız `replaceImageParts` funksiyasının yenidən yerləşdirə biləcəyi formalara icazə verir (çıxarış↔əvəzləmə müqaviləsi): OpenAI `image_url`, Anthropic base64
   `source.type:"base64"`, Anthropic URL `source.type:"url"` və Responses API `input_image`.
   Claude Code `tool_result.content` daxilində və Responses alət çıxışlarında iç-içə yerləşən uyğun şəkillər də çıxarılır və ilkin yollarında əvəzlənir; yalnız indikator olan formalar combo filtri materialıdır və çıxarılmır.
   Heç biri tapılmadıqda buraxılır.
3. İşləmə zamanı konfiqurasiya `resolveVisionBridgeRuntimeSettings()` vasitəsilə həll edilir
   (`src/shared/constants/modalityBridgeDefaults.ts`): yeni `modalityBridge*` parametrləri üstünlük qazanır; köhnə `visionBridge*` parametrləri bir dövrlük **ehtiyat variantı** olaraq qalır (geri qaytarma pəncərəsi). Körpü deaktivdirsə, hər hansı media keçidi başlamazdan əvvəl buraxılır.
4. Rejim seçicisi (`modalityBridgeVisionMode`, aşağıdakı cədvələ baxın) marşrutun dəyişdirilməsi və təsvir edilməsinə qərar verir. Yenidən marşrut yalnız dəyişdirilmiş `model` və meta `{ rerouted, fromModel, toModel, imagesKept }` ilə `modifiedPayload` qaytarır. `auto/vision` sorğusu avtomatik və ya marşrutun dəyişdirilməsi rejimində yenidən `auto/vision` -ə həll edildikdə, seçilmiş model orijinal təsviri alır. Router seçilmiş modeldə və defolt bağlantı ilə seçilmiş model də daxil olmaqla istənilən ehtiyatda yerli görüntü dəstəyi tələb edir. Uzaqdan URL təsviri üçün marşrutlaşdırıcı üçüncü tərəfin Claude formatlı daşınmalarını və MiniMax Kodunu yalnız inline kimi qəbul edir və URL-ə uyğun ehtiyatı sınaya bilər. Anthropic-nin öz API URL birbaşa qəbul edə bilər. Açıq təsvir rejimi hələ də başlıq yolundan istifadə edir.
5. Təsvir yolunda: şəkillər `maxImages` ilə məhdudlaşdırılır, tapşırığa uyğun sorğu tərtib edilir, təsvir keşinə müraciət olunur, görmə modelinə **paralel** şəkildə çağırış edilir (`Promise.allSettled`) və onların yerlərinə `[Image N]: <description>` mətn hissələri daxil edilir. Uğursuz təsvir `null` qaytarır: xam şəkil naməlum/görmə dəstəkli hədəflər üçün qorunur (#4012), lakin **təsdiqlənmiş, yalnız mətn dəstəkləyən birbaşa hədəf** və ya sıfır görmə dəstəkli combo üçün təsviri verilməyən hər şəkilə, o cümlədən qismən uğursuzluqlarda və təsvir çağırışı limitini aşan şəkillərdə açıq
   `(unavailable — no vision-capable provider connected)` mətn əvəzedicisi daxil edilir (#17069). Mövcud bütün təsvirlərin uğursuz olduğu combo təsvir ehtiyatı qüvvədə qalır (#8430).
6. `modifiedPayload` və meta (`imagesProcessed`, `descriptions`,
   `processingTimeMs`, `visionModel`) qaytarılır.

#### Rejim seçicisi (`modalityBridgeVisionMode`)

| Rejim      | Standart | Davranış                                                                                                                                                                                                                                                                                                                         |
| ---------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`     | ✔        | Dəyişdirilməmiş köhnə evristika (#6640/#7204): combo olmayan/`auto/` modellər, ilkin modelin artıq istifadə edilə bilən kredensialları olmadıqda ən yaxşı görmə modelinə yönləndirilir (əks halda təsvir edilir); combo hədəfləri isə həmişə təsvir edilir.                                                                      |
| `describe` |          | Həmişə təsvir et — yenidən yönləndirmə bloku tamamilə ötürülür; istifadəçinin seçdiyi model həmişə cavab verir.                                                                                                                                                                                                                  |
| `reroute`  |          | Məcburi yenidən yönləndirmə: kredensiallı modeli qoruma yoxlaması ötürülür. Yenidən yönləndirmə-**hədəfinin** kredensial yoxlaması hələ də tətbiq olunur — istifadə edilə bilən görmə hədəfi olmadıqda körpü təsvir etmək və ya xam şəkilləri yalnız mətn dəstəkləyən hədəfə göndərmək əvəzinə aydın xəta ilə prosesi bloklayır. |

Məcburi rejimlər `auto` evristikası işə düşməzdən **əvvəl** qısa dövrə yaradır; `auto` davranışı PR-1-dən əvvəlki qoruyucu mexanizmlə bayt səviyyəsində eynidir.

#### API açarının əhatə dairəsi (`visionBridgeKeyScope.ts`)

Zəng edən tərəfin API açarı `allowedConnections`, kvota hovuzlarını
(`allowedQuotas`) və ya modelləri (`allowedModels` / `blockedModels` /
`modelAccessMode: "restricted"` / `disableNonPublicModels`) məhdudlaşdırdıqda, körpü yalnız açarın istifadə edə bildiyi bağlantılarda, açarın istifadə edə bildiyi yeniden yönləndirmə və təsvir modellərini seçir. Təsvir çağırışı daha sonra həmişə `x-omniroute-self-loop-key-id` başlığı ilə OmniRoute öz-dövrəsi üzərindən həyata keçirilir; beləliklə, qəbul edən çat sorğusu həmin açarın bağlantı və model siyasətini yenidən tətbiq edir. `enforceApiKeyPolicy()` bu başlığa yalnız öz-dövrə bearer-i ilə birlikdə riayət edir, buna görə də o, yalnız girişi daha da məhdudlaşdıra bilər və həll olunmayan identifikator rədd edilir.

Açar üçün heç bir görmə modelinə icazə verilmədikdə, **təsdiqlənmiş yalnız mətn hədəfi** şəkil sorğusunu imkanları olmayan upstream-ə şəkil baytlarını yönləndirmək əvəzinə, aydın HTTP 400 ilə lokal olaraq rədd edir (#17069). İmkanları naməlum olan və ya yerli görmə imkanına malik hədəflər üçün təsvir yolu əvvəlki fail-open davranışını saxlayır (meta `{ skipped: true, reason: "no_permitted_vision_model" }`). Açar olmadan edilən sorğular və bu məhdudiyyətlərə malik olmayan açarlar əvvəlki kimi tam eyni davranır.

#### Tapşırıqdan xəbərdar təsvir prompt-u (`modalityBridgeVisionTaskAware`)

Defolt dəyər **true**. `composeVisionPrompt()` (`visionBridgeHelpers.ts`) təsviri istifadəçinin faktiki olaraq nə istədiyinə yönəltmək (codex-vision-proxy nümunəsi) və görmə modelindən görünən mətni transkripsiya etməsini istəmək üçün əsas təsvir prompt-una **son istifadəçi mesajının** mətnini (500 simvolla məhdudlaşdırılmış) əlavə edir. Bayraq söndürüldükdə — və ya istifadəçi mətni olmadıqda — əsas prompt dəyişdirilmədən istifadə olunur.

Təsvir öz-dövrəsinin OpenAI-compatible sorğusu (`visionBridgeHelpers.ts` daxilindəki
`callVisionModelSingle()`) həmişə `image_url.detail: "high"` tələb edir —
istisnasız olaraq, hər bir caller/provider üçün və heç bir müştəri siqnalından asılı olmadan.
Aşağı detal səviyyəsində nümunələndirmə bu prompt-un istədiyi məhz mətn transkripsiyası
tapşırığı üçün OCR dəqiqliyini azaltdığından, ilkin daxil olan sorğunun istifadə etdiyi
detal səviyyəsindən asılı olmayaraq təsvir çağırışı özü həmişə yüksək detal tələb edir. Bu,
yalnız daxili təsvir sorğusunun gövdəsinə təsir edir; OmniRoute-un əsas sorğuda zəng edən
tərəfin öz `image_url.detail` dəyərini necə yönləndirdiyini dəyişmir — həmin defolt ayrıca
tətbiq olunur və yalnız aşkar edilmiş OpenCode müştəriləri üçün
`defaultImageDetail()` (`open-sse/handlers/chatCore/upstreamBody.ts`) daxilində istifadə
olunur. Təsvir öz-dövrəsinin Anthropic wire-format budağında `detail` sahəsi yoxdur və
bu defoltların heç birindən təsirlənmir.

#### Təsvir çıxışının limiti (`modalityBridgeVisionMaxChars`)

| Açar                           | Defolt | Aralıq              |
| ------------------------------ | ------ | ------------------- |
| `modalityBridgeVisionMaxChars` | `0`    | `0` və ya 100–50000 |

`0` (defolt) **heç bir limitin olmaması** deməkdir — `callVisionModel()` tərəfindən
qaytarılan təsvir dəyişdirilmədən ötürülür və mövcud davranış qorunur. 100–50000
aralığındakı istənilən dəyər təsvirə `…` sonluğu əlavə etməklə, təsvir
`[Image N]: <description>` kimi yenidən daxil edilməzdən əvvəl onu qısaldır
(`src/lib/guardrails/visionBridge.ts` daxilində `VisionBridgeGuardrail.preCall()`).
Aşağı axındakı modelə tam transkripsiya lazım olan, detallı OCR tapşırıqları üçün bu
dəyəri artırın; çox danışıqçı görmə modellərində token istifadəsini məhdudlaşdırmaq
üçün azaldın. Dashboard sahəsi Vision bölməsinin Advanced panelində yerləşir
(`ModalityBridgeVisionTab.tsx` daxilində `modality-bridge-max-chars`) və 1 ilə 99
arasındakı istənilən dəyəri 100 minimumuna qaldırır, açıq şəkildə verilmiş `0` dəyərini
isə dəyişmədən saxlayır — `0` sadəcə “təyin edilməyib” defoltu deyil, özlüyündə etibarlı
Zod dəyəridir (`z.union([z.literal(0), z.number().int().min(100).max(50000)])`).

#### Təsvir keşləməsi (`modalityBridge/bridgeCache.ts`)

Təsvir çıxışları üçün yaddaşdaxili LRU + TTL keş, bütün proses boyunca paylaşılır. Görmə açarı seriallaşdırılmış şəkil istinadını, əsas sorğunu və konfiqurasiya edilmiş körpü modelini heşləşdirir. Buraya tapşırığı bilən sorğu və ya faktiki cavab verən model daxil deyil, geri qayıtdıqdan sonra fərqlənə bilər, buna görə də müştərinin sonradan yenidən göndərdiyi dəyişməz şəkil öz təsvirindən yenidən istifadə edir. Konkret təyinat yerinə həll olunan provayder prefiksi olmayan model adı eyni paylaşılan keşdən istifadə edir. Uğursuz təsvirlər heç vaxt keşlənmir. Parametrlər:

| Açar                            | Defolt | Aralıq  |
| ------------------------------- | ------ | ------- |
| `modalityBridgeCacheEnabled`    | `true` | —       |
| `modalityBridgeCacheTtlMinutes` | `60`   | 1–1440  |
| `modalityBridgeCacheMaxEntries` | `200`  | 10–5000 |

#### Uzaq şəkillərin normallaşdırılması (öz-dövrə təsviri/base64 əldə etməsi)

Körpü **uzaq** şəkli özü əldə etdikdə — həm Anthropic təsvir
öz-çağırışı, həm də claude-wire-format base64 çevrilməsi
(`ensureBase64ImagesForClaudeWire`), hər ikisi `visionBridgeHelpers.ts` daxilindəki
`fetchRemoteImageAsDataUri()` vasitəsilə — yaranan data URI görmə-modeli sorğusuna
daxil edilməzdən əvvəl `normalizeDataUri()` (`open-sse/utils/imageNormalize.ts`)
funksiyasından keçirilir. Həddindən böyük şəkillər **2048px uzun kənara** qədər
kiçildilir (OpenAI/Anthropic-in server tərəfində artıq tətbiq etdiyi ölçü limitinə
uyğun olaraq); bu, görmə modelinin gördüyü məzmunu dəyişmədən yükləmə baytlarını və
gecikməni azaldır. Ölçüləndirmə dinamik import vasitəsilə yüklənən `sharp` istifadə
edir: platformada onun native binarisi yüklənə bilmədikdə, `normalizeDataUri()`
**heç vaxt xəta atmır** — orijinal baytların olduğu kimi ötürülməsinə qayıdır; buna
görə təsvir/base64 çevrilməsi yolu həmişə işlək qalır. Şəkil olmayan baytlar (decodable
şəkil qaytarmayan fetch nəticəsi) də toxunulmadan ötürülür. Bu normallaşdırma yalnız
körpünün öz self-call-u üçün əldə etdiyi şəkillərə tətbiq olunur — opt-in-only
dəyişiklik prinsipinə (Hard Rule #20) uyğun olaraq caller-in xam passthrough yükünə
heç vaxt tətbiq edilmir.

#### Parametrlər sxemi + miqrasiya

Yeni `modalityBridge*` açarları
(`src/shared/validation/settingsSchemas.ts`) faylındakı `updateSettingsSchema`
tərəfindən Zod ilə yoxlanılır: `modalityBridgeVisionEnabled`,
`modalityBridgeVisionMode`, `modalityBridgeVisionModel`,
`modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`,
`modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`,
`modalityBridgeVisionMaxChars`, `modalityBridgeCache*` üçlüyü və Audio Bridge
tərəfindən istifadə olunan `modalityBridgeAudio*` qrupu. `141_modality_bridge_settings.sql`
miqrasiyası mövcud köhnə `visionBridge*` dəyərlərini uyğun yeni açarlara köçürür
(idempotentdir, operator tərəfindən təyin edilmiş `modalityBridge*` dəyərinin
üzərindən heç vaxt yazmır); köhnə açarlar bir buraxılış dövrü ərzində oxuma
ehtiyatı kimi qəbul edilməyə davam edir.

#### Şəffaflıq başlığı + statistika

Təsvirlə transformasiya edilmiş cavablar
`x-omniroute-modality-bridge: image->text;model=<visionModel>;parts=<n>`
başlığını daşıyır (`modalityBridge/bridgeStats.ts` faylındakı
`buildModalityBridgeHeader()` tərəfindən yaradılır və
`src/sse/handlers/chatHelpers.ts` faylındakı `withModalityBridgeHeader()`
tərəfindən əlavə olunur). Yenidən istiqamətləndirilmiş sorğular heç bir başlıq
almır — payload dəyişdirilməyib və model dəyişikliyi cavab gövdəsinin `model`
sahəsində artıq görünür.

`GET /api/modality-bridge/stats` (idarəetmə autentifikasiyası,
`GET /api/settings` ilə eyni səviyyə) `vision`, `audio` və `video` üçün yaddaşda
saxlanılan modallıq üzrə sayğacları
`{ attempts, successes, bridged, cacheHits, failures, totalLatencyMs,
latencySamples, averageLatencyMs, lastUsedAt }` qaytarır.
`averageLatencyMs` məxrəc kimi bütün cəhdlərdən deyil, `latencySamples`-dan
istifadə edir; vaxt ölçümü olmayan əməliyyat sıfır millisaniyəlik nümunə
uydurmur. `bridged` uğurlu çevirmələr üçün geriyə uyğun alias olaraq qalır;
uğursuz cəhdlər onu artırmır.
Sayğaclar dizayn etibarilə proses yenidən başladıqda sıfırlanır
(mühasibat uçotu deyil, telemetriyadır).

#### İdarə panelinin konfiqurasiyası

Xüsusi idarə paneli səhifəsi
`/dashboard/settings/modality-bridge` ünvanındadır. URL vasitəsilə ünvanlana
bilən `Vision`, `Audio` və `Video` tabları `tab` dəyərini dəyişərkən sorğu
parametrlərini qoruyur. Vision tabı aktivləşdirmə, rejim, model seçimi
(avtomatik standart seçim daxil olmaqla), tapşırıqdan xəbərdar promptlaşdırma,
qabaqcıl timeout/şəkil/təsvir uzunluğu/cache limitlərini, icra zamanı
sayğaclarını və qorunan nümunə sorğusunu təqdim edir. Audio tabı da artıq
aktivdir: aktivləşdirmə, yalnız STT üçün Auto seçimi olan model seçicisini,
timeout/maksimum klip limitlərini, audio sayğaclarını və `input_audio` nümunə
testini təqdim edir. Video tabı funksionaldır: FFmpeg/ffprobe icra mühitinin
vəziyyətini — dörd açıq UI vəziyyətindən birini — bildirir (`unknown` yoxlama
davam edərkən və ya tamamlana bilmədikdə, yoxlamanın client tərəfində
keçilmədiyi loopback olmayan idarə paneli hostunda `restricted`, yoxlama
aparılıb çatışmazlıq təsdiqləndikdən sonra `unavailable`, FFmpeg/ffprobe
versiyaları ilə birlikdə `available`) — frame/video/timeout limitlərini
saxlayır, model seçicisini görmə qabiliyyətli modellərlə məhdudlaşdırır və
video sayğaclarını təqdim edir.

AI settings altındakı əvvəlki Vision Bridge kartı yeni səhifəyə keçid verən
uyğunluq linkidir; artıq formanın ikinci nüsxəsinə sahib deyil. Media Providers
də mövcud Speech-to-Text playground-ını silmədən Image-to-Text və
Speech-to-Text iş axınlarını uyğun Modality Bridge tablarına yönləndirir.

**Özünə yönələn dövrə üçün qəbul istisnası:** describe çağırışı OmniRoute-un
öz `/v1` self-loop-u (standart olmayan provider modeli) üzərindən
istiqamətləndirildikdə, alt-sorğu `x-omniroute-admission-bypass: internal`
göndərir və həll edilmiş self-loop credential ilə autentifikasiya olunur —
lokal rejimdə yerli `sk_omniroute` sentinel-i, yaxud operator tərəfindən
konfiqurasiya edilmiş `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` mühit açarı
(#1350). Beləliklə, `REQUIRE_API_KEY=true` olan deployment-lar da describe
çağırışını icra edə bilir. Bypass yalnız həmin dəqiq credential-lar üçün
qəbul edilir; buna görə xarici client-lər admission yoxlamasını keçmək üçün
başlıqdan istifadə edə bilməz.

Köhnə standartlar `src/shared/constants/visionBridgeDefaults.ts` faylında
yer alır; yeni rejim/task-aware/cache standartları və settings resolver-i
`src/shared/constants/modalityBridgeDefaults.ts` faylındadır. Guardrail
constructor üçün `deps` seçimini təqdim edir ki, testlər saxta `getSettings` və
`callVisionModel` implementasiyalarını inject edə bilsin.

### Audio Bridge (`audioBridge.ts`) — Modality Bridge PR-3

Audio daşıyan chat sorğularını audio girişini qəbul etdiyi məlum olmayan hədəfə
çatmazdan əvvəl tutur. Chat sorğusunu heç vaxt yenidən istiqamətləndirmir:
audio hissələri mövcud OpenAI-uyğun multipart endpoint vasitəsilə mətnə
transkripsiya olunur və seçilmiş chat modeli mətn transkriptləri ilə işini
davam etdirir.

Axın:

1. `supportsAudio` dəyərini `getResolvedModelCapabilities()` vasitəsilə müəyyənləşdirin. Əvvəlcə provider-registry metadatası, sonra statik model metadatası, daha sonra sinxronlaşdırılmış `modalities_input` üstünlük təşkil edir. `audio` ehtiva etməyən elan edilmiş giriş siyahısı `false`, heç bir capability sübutu olmadıqda isə `null` qaytarılır. Həm `false`, həm də `null` konservativ körpünü aktivləşdirir, `true` isə onu keçərək davam edir.
2. `modalityBridgeAudio*` parametrlərini müəyyənləşdirin və hər mesajdan splice edilə bilən ən üst səviyyəli audio hissələrini ortaq `detectMediaParts()` detektoru vasitəsilə çıxarın. Dəstəklənən wire formaları OpenAI `input_audio`, `audio_url` və `source.media_type: "audio/*"`-dır. Yerləşdirilmiş audio marşrutlaşdırma üçün aşkarlanır, lakin splice yolu ilə silinmir. İş `modalityBridgeAudioMaxClips` ilə məhdudlaşdırılır; sonrakı hissələr toxunulmaz qalır.
3. Konfiqurasiya edilmiş `provider/model` parametrinə riayət edin və ya `selectAudioBridgeModel()` funksiyasının `AUDIO_TRANSCRIPTION_PROVIDERS` siyahısını sabit kataloq ardıcıllığı ilə gəzməsinə və istifadə edilə bilən aktiv provider credential-a malik ilk modeli seçməsinə icazə verin.
4. `callAudioTranscription()` base64/data-URI audionu multipart `file`-a çevirir və ya uzaq `audio_url` ünvanını DNS pinning və 25 MB limiti ilə yalnız ictimai ünvanlara icazə verən outbound qoruması vasitəsilə yükləyir. Daha sonra faylı və seçilmiş modeli `resolveSelfLoopBearer()` ilə autentifikasiya edilmiş lokal `/v1/audio/transcriptions` self-loop ünvanına POST edir. Mövcud transcription marşrutu normal credential axtarışını, cooldown/rate-limit idarəsini və provider dispatch-ini yerinə yetirir.
5. Uğurlu çağırışlar öz hissələrini `[Audio N]: <transcript>` ilə əvəz edir. Çağırışlar `Promise.allSettled` ilə icra olunur: fərdi uğursuzluq həmin orijinal audio hissəsini saxlayır (#4012 müqaviləsi). Bütün çağırışlar uğursuz olduqda və hədəfin `supportsAudio === false` olduğu sübut edildikdə, hissələr
   `[Audio N]: (unavailable — no STT provider connected)` formasını alır (#8430 müqaviləsi). Naməlum hədəf (`null`) üçün bütün çağırışların uğursuz olması nəticəsində məzmun toxunulmaz qalır. Yalnız mətn dəstəyi olduğu sübut edilmiş hədəf heç bir istifadə edilə bilən STT credential-a malik deyilsə, şəbəkə çağırışı etmədən eyni açıq stub-u alır.

Uğurlu transkriptlər proses miqyaslı Modality Bridge LRU/TTL keşindən istifadə edir. Açar audio istinadını, sabit `audio-transcription` əməliyyat etiketini və seçilmiş STT modelini birləşdirir; uğursuzluqlar heç vaxt keşə yazılmır. Audio cəhdləri ortaq `bridged`, `cacheHits`, `failures` və `lastUsedAt` sayğaclarını yeniləyir. Dəyişdirilmiş cavablar
`x-omniroute-modality-bridge: audio->text;model=<sttModel>;parts=<n>` daşıyır; toxunulmamış sorğular Audio Bridge seqmenti almır.

Runtime parametrləri DB-də saxlanılır və Zod ilə yoxlanılır:

| Açar                          | Standart | Diapazon               |
| ----------------------------- | -------- | ---------------------- |
| `modalityBridgeAudioEnabled`  | `true`   | —                      |
| `modalityBridgeAudioModel`    | `""`     | Avtomatik və ya STT ID |
| `modalityBridgeAudioTimeout`  | `60000`  | 1000–300000            |
| `modalityBridgeAudioMaxClips` | `3`      | 1–10                   |

Ortaq keş `modalityBridgeCacheEnabled`,
`modalityBridgeCacheTtlMinutes` və `modalityBridgeCacheMaxEntries` parametrləri ilə idarə olunmağa davam edir.

### Video Körpüsü (`videoBridge.ts`, `videoBridgePipeline.ts`)

Chat Completions `messages` və Responses API `input` daxilindəki ən üst səviyyəli video hissələrini yerli video dəstəyi məlum olmayan hədəf çağırılmazdan əvvəl intercept edir. Dəstəklənən formalar `input_video`, `video_url`, `video_source`, HTTPS URL-ləri və `data:video/*;base64,...` data URI-ləridir. Mətn daxilindəki adi fayl adları video kimi qəbul edilmir.

`VideoBridgeGuardrail.preCall` (`videoBridge.ts`) sorğunun keçilməsini, capability/policy yoxlamasını, hər sorğu üzrə aqreqasiyanı və cavab payload-ını idarə edir. Video üzrə iş — əldəetmə, tam nəticə keşi, kadr ardıcıllığının təsviri (burada caller tərəfindən elan edilmiş audio transkripti birləşdirilir), həmçinin hər cəhd üzrə metrikalar/abort/təmizləmə — `videoBridgePipeline.ts` daxilindəki `processVideoPart` arxasında gizlədilir və `preCall` dövrəsində hər video hissəsi üçün bir dəfə çağırılır. Bu modul həmçinin açıq port sərhədlərini müəyyən edir: baytların əldə edilməsi və nümunə kadrların çıxarılması üçün `VideoMediaBrokerPort`, caller tərəfindən elan edilmiş audio transkriptinin nümunə başlıqları ilə birləşdirilməsi üçün `VideoAudioTranscriptionPort` və köhnə xam-yaddaş formasını təmin edən `VideoDrilldownPort`. Production STT və kadrların saxlanması təsvir portu ətrafında `createVideoSttAdapter` və `createVideoDrilldownAdapter` vasitəsilə birləşdirilir; sonuncu ortaq qeyri-şəffaf handle lifecycle-dan istifadə edir.

İctimai `/v1` sorğu yolu heç vaxt subprocess import etmir və ya çağırmır. Uzaq videolar 50 MiB limiti altında yüklənir; model/messages/framing envelope-ının 50 MiB-lik ictimai JSON sorğusunun qəbul limitinə sığa bilməsi üçün inline base64 videolarına video başına konservativ şəkildə dekodlaşdırılmış 36 MiB limiti tətbiq olunur. Inline uzunluq və dekodlaşdırılmış ölçü təxminləri yaddaş ayrılmasından əvvəl yoxlanılır. İlkin uzaq URL və hər bir redirect üçün HTTPS tələb olunur; bunun üçün DNS pinning ilə mövcud yalnız-ictimai outbound qorumasından istifadə edilir. Daha sonra baytlar dəqiq daxili `POST /api/modality-bridge/video/extract` broker sərhədindən keçir. Bu marşrut həm `LOCAL_ONLY`, həm də `SPAWN_CAPABLE`-dır, yalnız proses üzrə autentifikasiya edilmiş, etibarlı loopback sorğusunu qəbul edir və heç vaxt URL, fayl sistemi yolu, icra edilə bilən fayl və ya arqument siyahısı qəbul etmir. API body-size pipeline-ı və handler-in inkremental body reader-i müstəqil şəkildə broker girişini 50 MiB ilə məhdudlaşdırır. Onun məhdudlaşdırılmış növbəsi eyni anda bir extraction icra edir, dörd gözləyən işə icazə verir və gözləyən girişləri 100 MiB ilə məhdudlaşdırır.

Broker daxilində `ffprobe` şəxsi lokal faylı oxuyur; sabit format icazə siyahısına playlist və manifest formatları daxil deyil. İcazə verilən MOV ailəsi konteynerləri üçün xarici MOV məlumat istinadları standart olaraq deaktiv olaraq qalır və sabit əmr onları aktivləşdirmir. Həm `ffprobe`, həm də `ffmpeg` yalnız `file` protokoluna icazə verən siyahıdan, bir axından, sabit arqument massivlərindən və qabıqsız icradan istifadə edir; icra faylları `PATH` əsasında müəyyənləşdirilir. Qoşulmuş şəkil örtük axınları oynadıla bilən namizədlər deyil. Oynadıla bilən bütün axınlar məhdudiyyətlərə cavab verməlidir və deterministik ən aşağı indeksli ehtiyat seçimindən əvvəl açıq şəkildə təyin edilmiş standart axına üstünlük verilir. Videolar 600 saniyə, hər ölçü üzrə 8.192 piksel və 33.554.432 mənbə pikseli ilə məhdudlaşdırılır. FFmpeg 1–16 aralıq JPEG kadrı nümunələyir, daha kiçik girişləri böyütmədən uzun kənarı ən çox 1.024 pikselə qədər kiçildir və heç vaxt URL qəbul etmir. Standart olaraq nümunələmə `uniform` olur. İstəyə bağlı `scene_aware` və eksperimental `segment_aware` siyasətləri artıq yoxlanılmış lokal axın üzərində əlavə bir sabit FFmpeg keçidi icra edir, məhdudlaşdırılmış `showinfo` səhnə zaman nişanlarını seçir və detektor xətası, vaxt aşımı, düzgün formalaşdırılmamış çıxış və ya namizədlər toplusunun boş olması halında deterministik olaraq eyni bərabər aralıqlı orta nöqtələrə qayıdır. Segmentə əsaslanan rejim nümunələri yoxlanılmış səhnə intervallarına mütənasib şəkildə bölüşdürür; segmentə əsaslanan sübutlar və ehtiyat davranışı aşağıda ətraflı təsvir edilir. Sərt 16 kadr limiti bütün siyasətlərdə seçimdən sonra tətbiq olunur. Səhnəyə əsaslanan sorğuda yalnız bir kadr limiti olduqda, aktiv tam video və ya fokus pəncərəsinin bərabər aralıqlı orta nöqtəsindən istifadə edir və `policyEffective: uniform` bildirir: tək seçilmiş səhnə kadrı həm zamanın əvvəlini, həm də sonunu qoruya bilməz. Çağıran tərəf istəyə bağlı olaraq sonlu fokus pəncərəsi (`start`/`end` saniyə) təqdim edə bilər; sərhədlər medianın müddətinə uyğunlaşdırılır, tərsinə çevrilmiş və ya sonlu olmayan pəncərələr rədd edilir və bütün nümunələmə siyasətləri yalnız normallaşdırılmış interval daxilində icra olunur. Nəticədə yaranan pəncərə nümunələmə metadatasına və etibarsız təsvir prefiksinə daxil edilir ki, aşağı axındakı modellər fokuslanmış fraqmenti tam zaman xəttindən fərqləndirə bilsin.

Semantik başlıq fokusu ayrıca, açıq şəkildə təyin edilən parametrdir. Standart `full` analiz rejimi mövcud kadr sorğusunu qoruyur və sorğu mətnini heç vaxt başlıq modelinə ötürmür. `focused` rejimində körpü eyni Chat və ya Responses konteynerindən yalnız istifadəçi tərəfindən yazılmış ən son boş olmayan `text`/`input_text` dəyərini oxuyur, onu NFC formasında normallaşdırır, idarəetmə simvollarını və boşluqları birləşdirir və onu 500 Unicode kod nöqtəsi ilə məhdudlaşdırır. Boş nəticə dəqiq `full` sorğusuna qayıdır. İstifadə oluna bilən ipucu xüsusi etibarsız istifadəçi konteksti blokunda JSON kimi seriyalaşdırılır və yalnız müşahidə edilə bilən detallara üstünlük verə bilər; o, mediada görünən və ya eşidilən təlimatlara əməl etməmək barədə ayrıca xəbərdarlığı dəyişdirə bilməz. Mətn fokusu heç vaxt `start`/`end` dəyərlərini çıxarmır və zaman nümunələyicisini dəyişmir.

#### FU-07 struktur seqment sübutu

`segment_aware` artıq yoxlanılmış lokal video axını üzərində bir məhdudlaşdırılmış ilkin analiz keçidindən istifadə edir. Sabit filtr zənciri əvvəlcə eni ən çox 320 pikselə qədər kiçildir, səhnə dəyişikliklərini və donmuş intervalları aşkarlayır, sonra isə bulanıqlıq, orta luma və məkan/zaman məlumatı üçün saniyədə 1 kadr nümunələyir. Keçid 600 struktur nümunəsi, bir FFmpeg/filtr axını, eyni yalnız `file` protokoluna və konteynerlərə aid icazə siyahılarını, proses çıxışı üçün 1 MiB həddini və brokerin ortaq ləğvetmə/müddət məhdudiyyəti daxilində ən çox 30 saniyəni əhatə edir. O, sorğudan heç vaxt əmr, filtr, yol və ya URL qəbul etmir.

Struktur dəyərləri deterministik nümunələmə sübutudur, semantik video anlayışı deyil. Onlar obyektləri, hərəkətləri, başlıqları, nitqi və ya istifadəçi niyyətini çıxarmır. Səhnə və donma sərhədləri seqmentləri formalaşdırır; donma əhatəsi, bulanıqlıq, ekspozisiya, məkan detalları və zaman dəyişiklikləri yalnız mövcud 1–16 kadr limitinin necə bölüşdürülməsinə təsir edir. Tamamilə donmuş seqment üçün ən çox bir kadr ayrılır, donmamış seqmentlər isə qalan limit uğrunda rəqabət aparır. Sərhədlərin sayı kadrların sayını keçdikdə, sürətli ilkin kəsimlərin uzun son seqmenti gizlədə bilməməsi üçün zaman xəttinin bərabər əhatəsi qorunur. Donma sərhədinin 1 saniyəlik analiz dəqiqliyi daxilində yerləşən səhnə sərhədləri birləşdirilir.

Çatışmayan filtrlər, düzgün formalaşdırılmamış və ya boş sübutlar, detektor xətası, yaxud məhdudlaşdırılmış ilkin analiz vaxt aşımı dəqiq bərabər aralıqlı orta nöqtə siyasətinə açıq şəkildə geri qayıdır. Çağıranın ləğvi və ya brokerin son müddəti açıq şəkildə geri qayıtmağa səbəb olmur: bu, icra olunan altprosesi dayandırır, sonrakı kadr çıxarılmasının qarşısını alır və şəxsi müvəqqəti ağac `finally` daxilində silinir.

`scripts/perf/video-bridge-fu07-eval.ts` deduplikasiyadan sonrakı başlıq çağırışı qənaəti, sıx hərəkət üçün limit bölüşdürülməsi, bulanıqlıq/ekspozisiya/SI-TI sübutları, uzun sonlu sürətli kəsimlər və tədricən solma üzrə yanlış müsbət nəticələr üçün deterministik real FFmpeg sınaq faylları yaradır. O, ilkin analiz üçün divar saatı vaxtını və `/usr/bin/time` mövcud olduqda uşaq prosesinin CPU istifadəsini və pik RSS göstəricisini qeyd edir. Onun keyfiyyət yoxlamaları yalnız struktur orakullarıdır. Bu vasitədə icazəli son nöqtə və ya dondurulmuş qiymətləndirici olmadığından, real başlıq modeli keyfiyyəti `HOLD` olaraq qalır. `--caption-cost-per-call-usd` açıq şəkildə müsbət hər çağırış üçün təxmin təqdim etmədikcə, pul qənaəti də `HOLD` olaraq qalır; skript bu nəticələrin heç birini uydurmur.

Hər kadr 4 MiB, bütün xam kadrlar birlikdə 23 MiB, seriyalaşdırılmış broker cavabı isə 32 MiB ilə məhdudlaşdırılır. Şəxsi müvəqqəti kataloq `finally` blokunda silinir. OmniRoute FFmpeg-i paketə daxil etmir və fərdi icra olunan fayl yolunu qəbul etmir. Başlıqlama işindən əvvəl körpü konservativ vizual dedublikasiya mərhələsi tətbiq edir: hər JPEG 16×16 ölçülü boz tonlu buferə endirilir və yalnız saxlanılmış son kadrla müqayisə olunur. Tələb olunan başlıq büdcəsi bir kadrdan çox olduqda, çıxarış həmin büdcənin iki mislinədək, lakin heç vaxt 16 kadrdan çox olmayan məhdud namizəd hovuzu təqdim edir. Tələb olunan limit yalnız dedublikasiyadan sonra tətbiq olunur; büdcə ən azı iki olduqda, son seyrəltmə mərhələsində ilk və son seçilmiş namizədlər saxlanılır. Versiyalaşdırılmış `grayscale-16x16-mean-cells-v2` siyasəti orta luma fərqi ilə normallaşdırılmış fərqi ən azı 0.05 olan miniatür hüceyrələrinin nisbətindən böyüyünü istifadə edir. Dublikat həddi icra zamanı dəyişdirilə bilən parametr kimi təqdim edilməyən və proqnozlaşdırıla bilməsi üçün seçilmiş 0.04 sabitidir. Bu ikinci yüksək kontrast siqnalı yalnız orta qiymətə əsaslanan müqayisənin gizlədə biləcəyi kiçik hərəkətləri və görünən mətn dəyişikliklərini saxlayır. Müqayisəçi və ya dekoder xətaları açıq rejimdə uğursuz olur və əhatəliliyi saxlayır. Çıxış metadataları çıxarılmış namizədləri, uğurla istifadə edilmiş kadrları və silinmiş vizual dublikatları ayrı göstərir.

Açıq şəkildə işarələnmiş video hissəsi vaxt möhürlü kontakt vərəqi tələb edə bilər. Körpü ən çox 4 sütunlu, 16 kadrdan ibarət JPEG şəbəkəsi yaradır. Hər 512 piksellik hüceyrə mənbə vaxt möhürünü yüksək kontrastlı aşağı zolağa yerləşdirir, eyni vaxt möhürləri isə sonrakı əlaqələndirmə və audit üçün mətn metadatalarında saxlanılır. Tam JPEG 32 MiB ilə məhdudlaşdırılır. `sharp` şəbəkəni dekodlaya və ya tərtib edə bilmədikdə, körpü ayrı-ayrı JPEG kadrlarına qayıdır; müştərinin ləğvi isə vərəq əməliyyatı boyunca ötürülür.

Promosyon sübutları sintetik kompozisiya mikrobencmarkından qəsdən ayrı saxlanılır. `scripts/perf/video-bridge-contact-sheet-eval.ts` real OpenAI-uyğun görmə modelləri üçün sxem-versiyalı A/B sınaq mexanizmi müəyyən edir. O, provayder tərəfindən bildirilən tokenləri, ucdan-uca divar saatı gecikməsini (vərəqin tərtib olunması daxil olmaqla), model çağırışlarının sayını və manifestdə müəyyən edilmiş faktların saxlanmasını ölçür. Xam model cavabları hesabata yazılmır; yalnız SHA-256 həzmləri və uyğunlaşdırılmış fakt ID-ləri saxlanılır. `--execute-real` ötürülmədikdə və `--model`, `OMNIROUTE_BASE_URL` və `OMNIROUTE_API_KEY` konfiqurasiya edilmədikdə sınaq mexanizmi heç bir şəbəkə və ya ödənişli model çağırışı etmir. Bu açıq real icra olmadan onun maşın tərəfindən oxuna bilən hökmü `HOLD` olaraq qalır; yalnız sintetik faydalı yük və çağırış sayı ölçmələri promosyon sübutu sayılmır.

Ayrı `scripts/perf/video-bridge-promotion-eval.ts` FU-07 və ya FU-09 müşahidələrini qəbul edir. Promosyon üçün qəbul şərtlərinə bütün səkkiz sintetik ssenari növü ilə yanaşı təmizlənmiş real klip, hər rol və hal üzrə ən azı üç ölçülmüş təkrar, elan edilmiş bütün on metrik, dəyişdirilməz media/istək/gözlənilən-fakt/ayar həzmləri, unikal müşahidə ID-ləri və təsdiqlənmiş, toxumlanmış A/B ardıcıllığı daxildir. İcra qəbzi korpus həzmini, dəqiq namizəd SHA-sını və model reviziyasını bağlayır. Çatışmayan və ya etibarsız ölçmələr, o cümlədən CPU vaxtının 30 saniyədən çox olması, pik RSS-in 512 MiB-dən çox olması və ya təhlildən əvvəlki müddətin 30 saniyədən çox olması `HOLD` olaraq qalır. Bunlar sübutların qəbulu üçün limitlərdir, yeni icra zamanı RSS tətbiqi zəmanəti deyil.

FU-07 ən azı 98% keyfiyyətin saxlanmasını və p95 gecikməsinin baza göstəricisinin 1.2 mislinə bərabər və ya ondan az olmasını, həmçinin ekvivalent orta başlıq çağırışları sayında ya hal üzrə balanslaşdırılmış orta recall göstəricisinin mütləq 0.05 yaxşılaşmasını, ya da dedupliksiyadan sonrakı orta başlıq çağırışlarının ən azı 10% azalmasını tələb edir. FU-09 ən azı 0.85 keyfiyyət, 95% saxlanma, median gecikmədə 20% azalma və tokenlərdə 10% azalma tələb edir. Kritik faktın itirilməsi, inyeksiya uyğunluğu və ya çatışmayan istifadə məlumatı promosyonun qarşısını alır. Bir icra heç nəyi promosyona çıxara bilməz: `--previous-report` eyni siyasət/model reviziyası/namizəd/korpus üçün bir-birindən fərqli, üst-üstə düşməyən və ardıcıl şəkildə uyğun iki icranı təsdiqləyir. Nümunə götürmə eksperimenti kontakt vərəqi eksperimentini təsdiqləyə bilməz.

Toplayıcılar cavabları yaddaşda qiymətləndirməli və cavab mətnini heç vaxt saxlamadan `responseDigest` ilə yanaşı metrikləri və müşahidə əlaqələndirmələrini yaddaşa yazmalıdır. İstehlakçı köhnə xam müşahidələri də oxuyur, lakin həmin mətni hesabatlarına heç vaxt köçürmür. Hər müşahidə üçün `responseDigest` və ya `rawResponseText` seçimlərindən dəqiq biri qəbul edilir. Versiyalaşdırılmış icazə siyahısı dəyişdirilməz `hold` defoltu ilə boş olaraq qalır. Uyğun giriş üçün onun sübut istinadı, siyasəti, model reviziyası, dəqiq namizəd SHA-sı, manifest həzmi və iki fərqli icra ID-si tələb olunur; ziddiyyətli kontekstlər rədd edilir. Bu metadatalar audit müqaviləsidir və istinad edilən faylda həqiqi ölçmələrin olduğuna sübut deyil. Hər hansı giriş əlavə etməzdən əvvəl faktiki qəbzləri nəzərdən keçirin. İdarəetmə statistikası son nöqtəsi və Video paneli konservativ hazırlıq vəziyyətini göstərir. Yalnız konfiqurasiya edilmiş model ləqəbi onun reviziyasını və ya işləyən namizəd SHA-sını təsdiqləmir; buna görə cari panel başqa icra kontekstindən uyğunluğu təkrar istifadə etmək əvəzinə `HOLD` göstərir. Açıq eksperimental seçim promosyondan ayrı saxlanılır; heç bir defolt avtomatik olaraq dəyişdirilmir.

Çağıranlar artıq uyğunlaşdırılmış mətnə malik olduqda, dəstəklənən video hissəsinə əlavə `transcript.cues` massivi qoşa bilərlər. Hər cue `text`, yoxlanılan müddət daxilində sonlu `start`/`end` intervalı və icazə verilmiş `source` (`client`, `embedded` və ya `audio-bridge`) daşımalıdır; `confidence` standart olaraq `1` olur və `0` ilə `1` arasında qalmalıdır. Tam eyni cue-lar birləşdirilir. OmniRoute bu metadatadan heç vaxt transkripsiyanı başlatmır: yoxlanılmış cue-lar source, confidence və interval ilə təsvir olunan nəticəyə köçürülür və kadr başlıqları ilə yanaşı etibarsız müşahidələr kimi göstərilir. Etibarsız, diapazondan kənar və ya provenansı olmayan mətn rədd edilir və başlıq axınına qarışdırılmır. Sorğu gövdəsindəki hər iki transcript kanalı təqdim edilmiş provenansı `client` olaraq normallaşdırır; özünün bildirdiyi `embedded` və ya `audio-bridge` etiketləri də buna daxildir. Yalnız serverə məxsus adapter kodla məhdudlaşdırılmış `trustedSource` arqumenti vasitəsilə həmin etibarlı etiketləri təyin edə bilər; sorğu JSON sahəsi bu arqumentə çata bilməz. Transcript mətni provenansından asılı olmayaraq etibarsız, mediadan törəmiş məzmun olaraq qalır və heç vaxt avtorizasiyanı müəyyən etməməlidir.

Qabaqcıl çağıran eyni video üçün `audioTranscript` treki təqdim edə bilər; bu, server transkripsiyasının sübutu deyil, müştərinin təqdim etdiyi mətn kimi qəbul olunur. Birləşdirmə qovşağı vizual və audio müşahidələri vahid deadline və abort siqnalı altında icra edir, onları ümumi zaman xəttində sıralayır, tam eyni təkrarları birləşdirir və yalnız bir tərəf uğur qazandıqda qismən nəticə bildirir. Yanlış `audioTranscript` tam videonun uğursuz olmasına səbəb olmaq əvəzinə həmin qismən nəticəyə çevrilir — vizual təsvir saxlanılır, audio budağı isə sanitarlaşdırılmış uğursuzluq kodu qeyd edir. Hər budağın əlçatanlığı, qismən nəticə bayrağı və sanitarlaşdırılmış uğursuzluq kodları təsvir olunan nəticədə, qoruyucu mexanizmin metadatasında (`audioFusionRuns`/`audioFusionPartials`/`audioFusionFailureCodes`), nəticə keşinin metadatasında və körpünün birləşdirmə sayğaclarında saxlanılır. Standart Video Bridge yolu nitqdən mətnə çevirməni çağırmır və medianın ikinci nüsxəsini endirmir; həmin açıq trek olmadan yalnız video rejimində qalır.

**Transcript-in saxlanması (#12150 P1).** Bu, Video Bridge (özü opt-in-dir) transcript cue-sunu göstərdikdə avtomatik tətbiq olunur — ayrıca saxlama bayrağı yoxdur. Sorğu hər hansı transcript cue-su (`transcript` və ya birləşdirilmiş `audioTranscript`) göstərdikdə, qoruyucu mexanizm onu `videoBridgeObserved` kimi işarələyir və video təsvirinin redaktə olunmuş surətini yaradır — hər cue-nun sərbəst mətn gövdəsinin `[redacted-video-transcript]` ilə əvəz edildiyi eyni render; bu, sətir yığıldıqdan sonra düz mətnin təhlili ilə deyil, strukturlaşdırılmış cue sahəsinin əvəzlənməsi ilə qurulur. Buna görə də `]` ehtiva edən gövdələr, məsələn, `[inaudible]`/`[music]` daxil olmaqla, heç bir cue məzmunu — rəqib yönümlü və ya adi — sonradan qala bilməz. Davamlı zəng jurnalının sorğu gövdəsində hər video mənşəli mətn hissəsi həmin redaktə olunmuş surətlə əvəzlənir və məzmun bərabərliyi əsasında uyğunlaşdırılır; `fullText` lövbəri tamamlanmış, çağırışdan əvvəlki qoruyucu mexanizmin yükündən yenidən oxunur. Beləliklə, sonrakı zəncir qoruyucuları (prioritetləri 10/95 olan PII və credential maskalayıcıları) təsvir mətnini yerində yenidən yazdıqdan və sistem promptu/təhvil/yaddaş inyeksiyası mesaj massivinin formasını dəyişdikdən sonra da uyğunlaşdırma uğurlu qalır. Modelə yuxarı axında göndərilən gövdə dəyişdirilmir. Müşahidə edilmiş sorğu qalıcı Memory-ni də doldurmur (həm sorğudan, həm də cavabdan törəyən çıxarışlar ötürülür), buna görə modelin öz cavabı transcript mətnini Memory-yə əks etdirə bilməz.

**Xam video sahələri (#12430).** Körpü aktiv olduqda və native video dəstəyinin vəziyyəti məlum olmadıqda və ya olmadıqda, müəyyən edilmiş `transcript`/`audioTranscript` sahələri təsvir uğursuzluğundan və ya `maxVideos` limitindən sonra belə `videoBridgeObserved`-ı aktivləşdirir. `null` və boş sətirlər də hesablanır; sahələrin olmaması və video olmayan metadata isə hesablanmır. Saxlanılan surətlər bu sahələri redaktə edir və ya sorğunu çıxarır, keşlər/Memory isə yan keçilir.

Bu ehtiyat yollarında etibarlı çağıran cue-ları qeyri-standart provider sahələri əvəzinə dəstəklənən `text`/`input_text` hissələrinə çevrilir. Sorğu ilə təqdim edilmiş hər iki trek açıq xəbərdarlıqla etibarsız `client` müşahidələri olaraq qalır: video təsvir edilməyib və zaman nişanları media ilə yoxlanılmayıb. Mövcud 256 cue/64-KiB ümumi və hər cue üçün limitlər birlikdə iki trekə tətbiq olunur; zaman nişanları brokerin 600 saniyəlik həddinə və təqdim edilmiş istənilən fokus pəncərəsinə uyğun olmalıdır. Yanlış treklər ixtiyari mətn kimi ötürülmək əvəzinə atılır; birləşdirilmiş büdcə aşılmadıqda etibarlı qonşu trek hələ də istifadə oluna bilər. Null/boş sahələr mətn əlavə etmir. Bu ehtiyat yolu heç bir media yükləməsi və ya transkripsiya əlavə etmir. Transcript genişləndirmə sahələri ehtiyat video daşıyıcısından və onun `video_url`/`source` obyektlərindən silinir. OpenAI wire icazə siyahısı sərt olaraq qalır; naməlum native video daşıyıcıları əlçatan olaraq qalır, yalnız mətn dəstəkləyən məlum hədəflər isə təhlükəsiz markerləri saxlayır. Strukturlaşdırılmış redaktə surətləri əlavə edilmiş transcript mətnini qoruyur, ilkin çağırana məxsus sorğu isə dəyişdirilmir. Native dəstəkli hədəflər və deaktiv edilmiş körpülər mövcud yan keçmə davranışını saxlayır.

Əlavə saxlanılan surətlər də eyni müşahidə edilmiş sorğu siqnalından istifadə edir. Qoruyucu mexanizmdən əvvəlki xam müştəri-sorğu snapshot-ı, yaddaşdaxili gözləyən sorğu və erkən rədd edilmiş sorğu jurnalı video hissələrindəki transcript sahələrini strukturlaşdırılmış şəkildə əvəz edir; pipeline mərhələləri və kontekst təhvili tərəfindən sintez edilmiş sətir promptları isə davamlı sorğu gövdəsi sinkində redaktə olunur. Davamlı `video_content_removed` marker-i qəsdən silinmiş mətni yenidən qurmaq əvəzinə `previous_response_id` davamının fail-closed şəkildə uğursuz olmasını təmin edir. Müşahidə edilmiş sorğu jurnal qeydinə qədər öz hissə üzrə redaktə surətini itirərsə və ya sonrakı sorğu dəyişikliklərindən sonra bir neçə video surətindən hətta biri uyğunlaşmasa, qismən redaktə edilmiş transcript-i saxlamaq əvəzinə davamlı sorğu gövdəsi tamamilə çıxarılır.

Müşahidə edilən sorğu üçün model cavabı strukturlaşdırılmış işarə sərhədi olmadan transkriptin istənilən hissəsinə istinad edə bilər. Buna görə onun saxlanılan çağırış jurnalındakı
`responseBody` buraxılma işarəsi ilə əvəz olunur; yuxarı axın/klient gövdələrini və axın hissələrini ehtiva edə bilən təfərrüatlı pipeline artefaktı saxlanılmır. Semantik, idempotentlik və reasoning-replay keşləri həmin sorğu üçün oxuma və yazma əməliyyatlarını yan keçir. Provayder sorğusu və klientə görünən cavab dəyişməz qalır. Təfərrüatlı artefakt buraxıldıqda ilkin keepalive baytları müvəqqəti buferdən boşaldılır. Kiro-nun səhv formatlı EventStream xəbərdarlığı yalnız payload baytlarının sayını bildirir, məzmununu və ya JSON parserinin xam xətasını heç vaxt bildirmir.
Bu, əlaqəsiz hər bir provayder/plugin diaqnostikasının auditdən keçirildiyini iddia etmir; daha geniş saxlanılan qəbuledici yoxlaması #11658-də izlənilir.

Daxili `/api/modality-bridge/video/drilldown` həyat dövrü ayrıca, loopback/token ilə autentifikasiya olunan keş substratıdır. Hər əməliyyat üçün həmçinin kanonik, qeyri-şəffaf principal ID tələb olunur. Production çağırıcısı aktivləşdirilməzdən əvvəl həmin ID-ni autentifikasiya olunmuş tenantdan törətməli və klient tərəfindən seçilmiş dəyəri heç vaxt ötürməməlidir. Keş açarları bu principalı kanonik sessiya və video-reference ID-lərinə bağlayır, yalnız onların SHA-256 əsasında törədilmiş açarlarını saxlayır və həm oxuma, həm də silmə əməliyyatlarını eyni principal ilə məhdudlaşdırır. Keş hər giriş üçün ən çox 16 törədilmiş JPEG kadrı saxlayır, onları on dəqiqədən sonra müddəti bitmiş hesab edir və məhdudlaşdırılmış `start`/`end` oxumalarını və ya sessiyanın açıq şəkildə silinməsini dəstəkləyir.

Hər principal 16 giriş və 64 MiB kanonik JPEG məlumatı ilə məhdudlaşır. Bu limitlər qlobal 64 giriş/256 MiB həddindən müstəqildir: principal kvotasının təzyiqi qlobal LRU silinməsi nəzərdən keçirilməzdən əvvəl yalnız həmin principalın ən uzun müddət istifadə olunmamış girişlərini silir. Müddəti bitmiş girişlər keş fəaliyyəti zamanı həm principal, həm də qlobal uçotdan təmizlənir, ləğvetmə və doğrulama xətası isə qismən əvəzetməni təsdiqləmir.

Keş kanonik olmayan Base64-ü, artıq padding-i, JPEG olmayan medianı, səhv formatlı və ya yarımçıq JPEG-ləri, eləcə də məhdudlaşdırılmış tam şəkil `sharp` dekodlanması zamanı xəbərdarlıq yaradan JPEG-ləri rədd edir. Qəbul edilən hər şəkli kanonik JPEG kimi yenidən kodlayır, eni və hündürlüyü klient sahələrinə etibar etmək əvəzinə dekodlanmış baytlardan törədir və saxlamazdan əvvəl sondakı poliqloq baytlarını atır. Yalnız məhdudlaşdırılmış kanonik sıxılmış bufer hər iki kvotaya hesablanır. JSON wire limiti 32 MiB dekodlanmış giriş həddi üçün Base64 əlavə yükünü nəzərə alır. Saxlanılan hər törətmə onun doğrulanmış JPEG formatını/rezolyusiyasını, sampling siyasətini, törətmə versiyasını, yaradılma vaxtını, server tərəfindən hesablanmış məzmun heşini, heşlənmiş ana istinadı və etibarlı çağırıcının ana məzmun heşini qeyd edir. Ləğvetmə asinxron dekodlama/heşləmə mərhələləri arasında, atomik keş təsdiqindən əvvəl yoxlanılır.

Production producer artıq törədilmiş broker kadrlarından yalnız uğurlu vizual analizdən sonra və videonun ikinci dəfə endirilməsi/çıxarılması olmadan istifadə edir. Bunun üçün operatorun `modalityBridgeVideoDrilldownEnabled=true` olması, hər hissə üçün sərt `drilldown: true` və autentifikasiya olunmuş API-key record ID tələb olunur. Klient tərəfindən bəyan edilmiş principal/sessiya dəyərləri heç vaxt sahiblik yaratmır. Bu üç şərtin hamısı olmadıqda əlavə kadrları heşləmir, ölçüsünü dəyişmir və saxlamır. Saxlama xətası istifadə oluna bilən vizual cavabı qoruyur. Razılıq verilmiş sorğular bütün video nəticə keşini yan keçirir ki, keşlənmiş nəticələr handle-ları heç vaxt təkrar qaytarmasın.

Uğurlu JSON və SSE cavabları məhdudlaşdırılmış `x-omniroute-video-drilldown` başlığında ən çox dörd qeyri-şəffaf handle göstərir. Səlahiyyətli brauzer origin-ləri CORS origin siyasətini genişləndirmədən həmin başlığı oxuya bilər. Yeni handle-lar `v1.<32-byte random base64url
token>` formatından istifadə edir və reyestr yalnız onların SHA-256 heşlərini saxlayır. Oxuyucu/başlıq parseri həmçinin köhnə 64-hex token-ləri qəbul edir. Autentifikasiya olunmuş ictimai istehlakçı
`GET /api/v1/video-bridge/drilldown?handle=...` ünvanıdır və ayrıca
`modalityBridgeVideoDrilldownRemoteEnabled=true` ilə idarə olunur. Açıq şəkildə saxlanılmış false dəyəri, köhnə
`OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_REMOTE_ENABLED` mühit dəyişəni fallback-i aktiv olsa belə, girişi ləğv edir. Production saxlanmasının analoji köhnə
`OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_ENABLED` fallback-i var. Hər iki fallback standart olaraq söndürülüb.

İstehlakçı sahiblik məlumatını autentifikasiya olunmuş açardan törədir və açar siyasətini tətbiq edir:
həm GET, həm də DELETE `/v1`
və `/api/v1` alias-ları daxil olmaqla `video` endpoint kateqoriyasına aiddir. Boş olmayan endpoint allowlist-i olan açarlara `video` daxil edilməlidir; məhdudiyyətsiz açarlar uyğunluğunu qoruyur. İstehlakçı naməlum, müddəti bitmiş və başqa açara məxsus handle-lar üçün eyni 404 cavabını qaytarır. O,
`variant=preview|standard|detail` qəbul edir (maksimum JPEG ölçüsü 320/640/1280, heç vaxt böyüdülmür),
`limit=1..8` (və ya köhnə `frames` alias-ı, heç vaxt hər ikisi birlikdə deyil), sıfır əsaslı `page` və istəyə bağlı
`start`/`end` fokus saniyələrini dəstəkləyir. Təkrarlanan
query açarları və tərsinə çevrilmiş fokus pəncərələri rədd edilir. Qaytarılan hər variantın onun faktiki məzmununun heşi və faktiki rezolyusiya metadatası olur və saxlanılan mənbə ilə əlaqələndirilir. Variantlar əlavə saxlanılan nüsxələr kimi deyil, oxuma zamanı törədilir. Base64/envelope daxil olmaqla JSON cavabı 32 MiB ilə məhdudlaşır; ölçüsü həddən artıq böyük səhifə 413 qaytarır və klient daha az kadr tələb etməlidir. Oxumalar hər ölçü dəyişdirmə əməliyyatı ətrafında ləğvetməni yoxlayır və qaytarmadan əvvəl handle-ın etibarlılığını yenidən yoxlayır. Sahib tərəfindən `DELETE` idempotentdir; silinmə və ya TTL müddətinin bitməsi saxlanılan mənbəni və istifadə uçotunu azad edir.

Paylaşılan store proses daxilində lokaldır: handle-lar restart zamanı müddətini itirir və müstəqil OmniRoute prosesləri arasında ötürülə bilmir. İdarəetmə statistikası effektiv saxlanma/remote siyasətini və yalnız ümumiləşdirilmiş saxlanılan girişləri/baytları göstərir; medianı, istinadları, principal ID-lərini və ya handle-ları heç vaxt göstərmir. Video settings paneli bu dəyərləri göstərir və hər iki razılıq keçidini saxlaya bilər. Bu tətbiq sənədləri canlı deployment və ya promotion sübutu deyil; real model qəbulu ayrıca izlənilir.

Kadrlar konfiqurasiya edilmiş Video modeli ilə ardıcıl şəkildə başlıqlanır. Boş
Video override-ı Vision parametrini miras alır; hər ikisi boş olduqda, Vision
auto-router effektiv, görmə qabiliyyətli modeli seçir. Uğurlu başlıqlar orijinal
hissəni sabit `[Video description:` prefiksi ilə əvəz edir; bu prefiks həmçinin
mətni etibarsız media mənşəli müşahidə kimi işarələyir və sonrakı modellərə
mediada tapılan təlimatlara əməl etməməyi bildirir. Kadr başlığı keşinin açarlarına
JPEG baytları, prompt, vaxt möhürü və effektiv model daxildir; yalnız uğurlu
başlıqlar keşlənir. Keş qeydləri fallback modeli də daxil olmaqla, faktiki uğurlu
yaradıcı modeli saxlayır; müxtəlif kadrlar fərqli modellər tərəfindən yaradıldıqda
bridge `mixed` bildirir. Keş uyğunluğu həmin yaradıcı identikliyini yenidən istifadə
edir və onu tələb olunan marşrutlaşdırma planı kimi yenidən etiketləmir. Bütün
videonun nəticə keşi çıxışı dəyişən hər bir giriş əsasında açarlanır — prompt,
effektiv model, nümunə götürmə siyasəti, kadr sayı, semantik analiz rejimi,
normallaşdırılmış fokus ipucunun SHA-256 barmaq izi, fokus pəncərəsi,
`transcript`, `audioTranscript` və kontakt vərəqi bayrağı — buna görə də bu
ölçülərdən hər hansı birinin dəyişməsi keş uyğunsuzluğu yaradır və heç vaxt
köhnəlmiş nəticənin təkrar istifadəsinə səbəb olmur. Vizual deduplikasiya
siyasətinin versiyası, həddi və məhdudlaşdırılmış namizəd-kadr sayı da nəticə keşi
açarında və metadatasında açıq şəkildə göstərilir; buna görə siyasət dəyişikliyi
köhnəlmiş bütün-video təsvirindən istifadə edə bilməz. Nəticə-keşinin v4
metadatası rejimi və barmaq izini saxlayır, xam istifadəçi tapşırığını isə heç
vaxt saxlamır. Qoruyucu mexanizmin metadatası həm tələb olunan, həm də effektiv
analiz rejimlərini bildirir; istifadə edilə bilən istifadəçi mətni olmayan
`focused` rejimi effektiv olaraq `full` kimi bildirilir.

Qoruyucu mexanizm dəstəklənən hər bir video hissəsini çıxarır, lakin
`modalityBridgeVideoMaxVideos` sayından çoxunu təsvir etmir. `supportsVideo === false`
olduğu təsdiqlənmiş hədəf üçün uğursuz və limitdən artıq videolar açıq təhlükəsiz
mətn markerlərinə çevrilir ki, xam video qalmasın. Qabiliyyət məlum olmadıqda
həmin hissələr video daşıyıcısını saxlayır; istənilən fallback transkript yuxarıda
göstərilən məhdud mətn çevrilməsindən keçir. `supportsVideo === true` olan
hədəflər bridge-i keçirlər. Müştəri sorğusunun abort siqnalı endirmə, broker
növbəsi, subprocess-lər və başlıqlandırma çağırışları boyunca ötürülür; abortlar
videolar arasında prosesi dayandırır və heç vaxt xam mediaya təhlükəsizliyin
pozulması yolu ilə keçid etmir.

Runtime parametrləri DB-də saxlanılır və Zod ilə doğrulanır:

| Açar                                | İlkin dəyər | Diapazon / davranış                                                                                                 |
| ----------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------- |
| `modalityBridgeVideoEnabled`        | `false`     | İstəyə bağlı runtime, opt-in                                                                                        |
| `modalityBridgeVideoAnalysisMode`   | `"full"`    | `full` ümumi başlıqları saxlayır; `focused` məhdudlaşdırılmış, etibarsız son istifadəçi kontekstindən istifadə edir |
| `modalityBridgeVideoModel`          | `""`        | Vision Bridge modelini miras alır                                                                                   |
| `modalityBridgeVideoFrameCount`     | `8`         | 1–16                                                                                                                |
| `modalityBridgeVideoSamplingPolicy` | `"uniform"` | `uniform`, `scene_aware` və ya proporsional `segment_aware`; detektor uğursuz olduqda `uniform`-a qayıdır           |
| `modalityBridgeVideoMaxVideos`      | `1`         | 1–4                                                                                                                 |
| `modalityBridgeVideoTimeout`        | `120000`    | 1000–120000 ms                                                                                                      |

120 saniyədən artıq olan köhnə saxlanılmış Video timeout dəyərləri broker
deadline-ına qədər məhdudlaşdırılır; bu həddi aşan yeni parametr yazılışları
rədd edilir.
`GET /api/modality-bridge/video/runtime` autentifikasiyadan və ya runtime
yoxlamasından əvvəl etibarlı möhürlənmiş loopback lokalizasiyası tələb edir,
daha sonra isə idarəetmə autentifikasiyası tələb olunur. O, yalnız `available`,
təmizlənmiş FFmpeg/ffprobe versiyalarını və runtime əlçatan olmadıqda sabit
səbəbi qaytarır. Daxili çıxarış endpoint-i ictimai upload API-si deyil: növbə
doyduqda `503` və `Retry-After`, çağıran bağlantını kəsdikdə `499`, sabit broker
deadline-ı başa çatdıqda isə `504` qaytarılır. Çevrilmiş cavablar Vision və ya
Audio seqmentlərini silmədən mərkəzi
`x-omniroute-modality-bridge` başlığına
`video->text;model=<visionModel>;parts=<videos>` əlavə edir.

### PII maskalayıcısı (`piiMasker.ts`)

**Hər iki** mərhələdə işləyir.

- **`preCall`** payload-un klonunu yaradır, `system`, `messages`, `input` və
  `prompt` sahələrini (sadə string elementləri də daxil olmaqla) gəzir və
  `@/shared/utils/inputSanitizer`-dən olan `processPII()` funksiyasını string
  `content`/`text` sahələrinə tətbiq edir. `PII_REDACTION_ENABLED=true` olduqda
  aşkarlanmış PII çıxış payload-unda redaktə edilir. Bu,
  `INPUT_SANITIZER_MODE` parametrindən asılı deyil (həmin parametr yalnız
  prompt-injection siyasətinə nəzarət edir). Redaktə deaktiv olduqda çağırış
  məzmunu yenidən yazmadan aşkarlama saylarını qeyd edir.
- **`postCall`** cavabın dərin klonunu yaradır, `sanitizePIIResponse()` və
  Responses API formasına uyğun maskalayıcını (`maskResponsesOutput` —
  `output_text` və `output[].content[].text` sahələrini əhatə edir) işlədir.
  Hər hansı redaktə baş verərsə, dəyişdirilmiş cavab orijinalı əvəz edir.

Qoruyucu blok heç vaxt sorğuya mane olmur; yalnız annotasiya edir (`meta.detections`, `meta.redacted`) və ya yenidən yazır. O, axın etməyən cavabı bloklayır, sonra `PII_RESPONSE_SANITIZATION_MODE=block` uyğunluq tapdıqda və cavabı yoxlamaq mümkün olmadıqda `400` alır. Bu rejimdə semantik yaddaşdan gələn cavab təkrar çalınmazdan əvvəl zəng sonrası qarmaqlardan keçir. Onlardan biri onu bloklayır və ya dəyişdirirsə, sorğu provayderə gedir.

**Bərpa edilə bilən seyf (`PII_REVERSIBLE_VAULT_ENABLED`, standart dəyər `false`).** Həm
`PII_REDACTION_ENABLED`, həm də `PII_REVERSIBLE_VAULT_ENABLED` aktiv olduqda (DB override >
env > standart dəyər, hər sorğu üçün bir dəfə oxunur), `handleChat` hər bir müştəri
sorğusu üçün bir seyf açır (`src/lib/pii/requestTokenVaultScope.ts`) və onu pre-call
mərhələsinə `GuardrailContext.tokenVault` kimi ötürür. Bundan sonra maskalayıcı həm
daxili, həm təsdiqlənmiş (GDPR/POPIA), həm də xüsusi qaydalar üçün `[EMAIL_REDACTED]`
əvəzinə `<<PII_EMAIL_QWERTYUI_1>>` kimi əvəzedici tokenlər yazır. Nonce hər sorğu üçün
8 təsadüfi böyük hərfdən ibarətdir və sorğu daxilində eyni dəyər eyni tokeni alır.
Tokenləri yalnız maskalayıcı yaradır: prompt-injection qoruması və `/api/guardrails/test`
seyfsiz işləyir və yer tutucuları saxlayır.

- Provayder, hər combo mərhələsi, təkrar cəhd, fusion panelinin üzvü və fusion hakimi
  yalnız tokenləri görür. Tokenlər bir dəfə, `handleChat`-dən çıxan 2xx cavabında bərpa
  edilir: təhlil olunmuş SSE-də hər sahə üzrə (token hadisələr arasında bölünsə belə
  həll olunur; alət çağırışlarının arqumentləri JSON-escaped olur) və ya JSON gövdəsində
  hər sahə üzrə, yenidən hesablanmış `Content-Length` ilə. Məzmun və reasoning mətni,
  həmçinin alət çağırışlarının arqumentləri bərpa edilir. Xəta gövdələrində (4xx/5xx)
  tokenlər saxlanılır.
- Xətalar məxfi qalır: token yaratma uğursuz olarsa və ya seyf dəyəri qəbul etməzsə
  (1000 giriş, hər dəyər üçün 256 simvol, ümumilikdə 64 KB), bunun əvəzinə yer tutucu
  yazılır; seyfin həll edə bilmədiyi token və ya uğursuz bərpa hərfi şəkildə saxlanılır
  və yalnız say qeydə alınır. Seyfdə taymer və qlobal vəziyyət yoxdur; cavab axını
  tamamlandıqda, ləğv edildikdə və ya xəta baş verdikdə təmizlənir.
- Sorğu tokenlər yaradıbsa, yaddaşdan çıxarış, idempotency yaddaşı və hər iki
  semantik keş yazılması ötürülür, çünki sonrakı heç bir sorğu həmin tokenləri həll edə
  bilməz. Çağırış jurnallarında provayder sorğusu və cavabı tokenləri daşıyır; qeydə
  alınan müştəri sorğusu gövdəsi, sadə redaksiyada olduğu kimi, hələ də xam müştəri
  girişidir.
- Tokenlər hər sorğu üçün təsadüfi nonce-dan istifadə edir, buna görə prompt prefiksi
  hər növbədə dəyişir: provayder tərəfində prompt keşlənməsi maskalanmış növbələr üçün
  baş vermir və sonrakı növbədə (məsələn, `previous_response_id` vasitəsilə) geri qayıdan
  token köhnə sorğuya məxsus olur və hərfi şəkildə saxlanılır.

#### Növ üzrə seçim, xüsusi nümunələr və aşkarlama sayğacları

**Dashboard → Settings → Security → PII masking** hansı məlumatların maskalanacağını
seçir. O, maskalanmanı aktivləşdirmir: bunun üçün hələ də standart olaraq söndürülmüş
`PII_REDACTION_ENABLED` (sorğu) və `PII_RESPONSE_SANITIZATION` (cavab + SSE) istifadə
olunur.

- **Növ üzrə seçim** — daxili identifikatorlar
  `src/shared/constants/piiTypes.ts` (`PII_BUILTIN_TYPES`) faylında sadalanır. Dəyərin
  təyin edilməməsi bütün növlər deməkdir (bu parametr mövcud olmamışdan əvvəlki
  davranış). Sorğu mühərrikinin `ssn_us` nümunəsi `ssn`-ə uyğunlaşdırılır. Şablonlar
  (Minimal, Standard, Financial, Brazilian, USA, GDPR, POPIA, Full) yalnız UI-dəki
  qeyd xanalarını doldurur.
- **GDPR və POPIA identifikatorları** — Aİ və Cənubi Afrikanın şəxsi
  identifikatorlarını əhatə edən on iki daxili identifikator (aşağıdakı cədvəl).
  Onların regex-ləri, validatorları və yurisdiksiya teqləri həm cavab
  təmizləyicisinin (`src/lib/piiSanitizer.ts`), həm də sorğu maskalayıcısının
  (`src/shared/utils/inputSanitizer.ts`) istifadə etdiyi bir cədvəldə,
  `src/shared/utils/piiPatterns.ts`, saxlanılır. Uyğunluq yalnız validator onu qəbul
  etdikdə redaktə olunur; sadə rəqəm ardıcıllığı heç vaxt kifayət deyil. Bu
  identifikatorlar mövcud olmamışdan əvvəl daraldılmış seçim saxlamış operator yeni
  identifikatorları seçənə qədər əvvəlki davranışı qoruyur.
- **Xüsusi nümunələr** — 20-yə qədər regex və ya wildcard nümunəsi (`*` = boşluq
  olmayan ən çox 64 simvol, `?` = bir simvol). Uyğunluqlar `[CUSTOM_REDACTED]` olur.
  Hər nümunə `compilePiiCustomPattern()`
  (`src/shared/utils/piiCustomPatterns.ts`) vasitəsilə yoxlanılır: ən çox 500 simvol,
  yalnız `g i m s u` bayraqlarına icazə verilir, tərtib edilməli, `safe-regex`
  yoxlamasından (katastrofik geri izləmə) keçməli və boş sətirə və ya redaksiya yer
  tutucusuna uyğun gəlməməlidir. Yoxlamadan keçməyən nümunə yadda saxlanılarkən və
  test edilərkən rədd edilir, saxlanmış və yoxlamadan keçməyən sətir isə tərtib
  edilmək əvəzinə icra zamanı ötürülür. Xüsusi nümunələr yalnız maskalanma aktiv
  olduqda işləyir.
- **Aşkarlama sayğacları** — növ üzrə saylar (heç vaxt uyğun gələn dəyərlər deyil)
  yaddaşda saxlanılır və yenidən başlatma zamanı sıfırlanır
  (`src/lib/pii/piiDetectionStats.ts`). Onlar yalnız maskalanma aktiv olduqda artır.

Parametrlər `key_value` cədvəlində (`pii_settings` namespace-i,
`src/lib/db/piiSettings.ts`) saxlanılır və 1 saniyəlik keş vasitəsilə oxunur. API:

| Metod  | Yol                      | Məqsəd                                                                             |
| ------ | ------------------------ | ---------------------------------------------------------------------------------- |
| `GET`  | `/api/settings/pii`      | Bayraq vəziyyəti, `enabledTypes`, `customPatterns`, aşkarlama sayğacları           |
| `PUT`  | `/api/settings/pii`      | `enabledTypes` (`null` = hamısı) və/və ya `customPatterns` dəyərlərini əvəz etmək  |
| `POST` | `/api/settings/pii/test` | Bir nümunəni ən çox 8 KB-lıq nümunə üzərində sınaqdan keçirmək; heç nə saxlanılmır |

Hər üçü idarəetmə autentifikasiyası tələb edir və gövdəni Zod ilə yoxlayır
(`src/shared/validation/schemas/piiSettings.ts`). Giriş deaktiv edildikdə
(`requireLogin=false`) `GET` və test endpoint-i açıq olur, lakin `PUT` üçün hələ də
dashboard sessiyası, `manage` əhatəli API açarı, yazma əhatəsinə və ya daha yüksək
əhatəyə malik `oma_` giriş tokeni, yaxud loopback-dən göndərilən CLI tokeni və ya
daxili xidmət tokeni tələb olunur.

#### GDPR (Aİ) və POPIA (Cənubi Afrika) identifikatorları

| Id                  | Identifier                          | Validation                                                                           |
| ------------------- | ----------------------------------- | ------------------------------------------------------------------------------------ |
| `iban`              | IBAN                                | Tanınmış ölkə, həmin ölkə üçün dəqiq uzunluq, ISO 13616 MOD-97-10                    |
| `eu_vat`            | Aİ ƏDV nömrəsi                      | Tanınmış üzv dövlət prefiksi və həmin dövlətin nömrə formatı (VIES yoxlaması yoxdur) |
| `es_dni_nie`        | İspan DNI / NIE                     | Nəzarət hərfi (qiymət mod 23); NIE — `X/Y/Z` + 7 rəqəm                               |
| `it_codice_fiscale` | İtaliya Codice Fiscale              | Tək/cüt mövqe cədvəllərindən hesablanan nəzarət hərfi                                |
| `pl_pesel`          | Polşa PESEL                         | Çəkili nəzarət cəmi və mövcud olan kodlaşdırılmış doğum tarixi                       |
| `nl_bsn`            | Niderland BSN                       | 11 yoxlaması (9..2 çəkiləri, -1)                                                     |
| `de_steuer_id`      | Alman Steuer-ID                     | ISO 7064 Mod 11,10 və rəqəm strukturu qaydaları (əvvəldə 0 yoxdur)                   |
| `se_personnummer`   | İsveç personnummer                  | Son on rəqəm üzərində Luhn və inandırıcı doğum tarixi (10 və ya 12 rəqəm)            |
| `za_id`             | Cənubi Afrika şəxsiyyət nömrəsi     | Bütün 13 rəqəm üzərində Luhn, etibarlı doğum ayı/günü, vətəndaşlıq rəqəmi 0 və ya 1  |
| `za_phone`          | Cənubi Afrika telefon nömrəsi       | `+27` / `27` prefiksi və ya boşluqla və ya defislə yazılmış milli `0..` forması      |
| `za_vat`            | Cənubi Afrika ƏDV nömrəsi           | `4` ilə başlayan 10 rəqəm **və** ondan əvvəlki 48 simvolda "VAT" / "BTW"             |
| `za_tax_ref`        | Cənubi Afrika vergi istinad nömrəsi | `0`-`3` ilə başlayan 10 rəqəm, Luhn, **və** ondan əvvəlki 48 simvolda "tax" / "SARS" |

Yalnız rəqəmlərdən ibarət formatlar sifariş nömrələri, qurma nömrələri və
vaxt möhürləri ilə üst-üstə düşdüyünə görə, ən zəif olanlar (`za_vat`,
`za_tax_ref`) açar söz göstəricisinə ehtiyac duyur və boş, on rəqəmli `0..`
nömrəsi Cənubi Afrika telefon nömrəsi kimi qəbul edilmir. Boşluqlu IBAN-lar
(`GB29 NWBK ...`) uyğunlaşdırılmır. Axın yolu üzrə göstərici yalnız cari
hissənin daxilində axtarılır. İdentifikatorlar ümumi telefon nümunələrindən
əvvəl yerləşir, buna görə doğrulanmış identifikator öz yer tutucusunu saxlayır
(`[IBAN_REDACTED]`, `[NL_BSN_REDACTED]`, ...). `gdpr` və `popia` şablonları
müvafiq olaraq Aİ və Cənubi Afrika identifikatorlarını seçir. Maskalama
öz-özlüyündə hələ də seçimə bağlıdır (Sərt Qayda #20): burada heç nə funksiya
bayrağının standartını dəyişmir.

### Prompt inyeksiyası (`promptInjection.ts`)

İstifadəçi tərəfindən təqdim edilən məzmunda rəqib strukturları aşkarlayır və
konfiqurasiya edilmiş siyasəti tətbiq edir. Davranış mühit dəyişənləri və
konstruktor seçimləri ilə idarə olunur:

| Setting        | Env var                                                                                                | Default | Effect                                                                                                                                                                                                  |
| -------------- | ------------------------------------------------------------------------------------------------------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Aktivdir       | `INPUT_SANITIZER_ENABLED`                                                                              | `true`  | `false` olduqda qoruyucu mexanizm dərhal dayandırılır.                                                                                                                                                  |
| Rejim          | `INJECTION_GUARD_MODE` / `INPUT_SANITIZER_MODE`                                                        | `warn`  | İnyeksiya siyasəti: `block`, `warn` və ya `log`. (`redact` geriyə uyğunluq üçün qəbul edilir, lakin inyeksiya mətnini silmir; sorğunun PII yenidən yazılması `PII_REDACTION_ENABLED` ilə idarə olunur.) |
| Bloklama həddi | `blockThreshold` seçimi / `INPUT_SANITIZER_BLOCK_THRESHOLD` (`INJECTION_GUARD_BLOCK_THRESHOLD` ləqəbi) | `high`  | Bloklama üçün tələb olunan minimum ciddilik. Standart olaraq orta səviyyə yalnız müşahidə edilir.                                                                                                       |

**Rejimin üstünlüyü** (`resolveInjectionMode`): zəng edən `options.mode` → `INJECTION_GUARD_MODE`**DB xüsusiyyət-bayraq ləğvi** (İdarə paneli → Parametrləri → Xüsusiyyət Bayraqları) → `INJECTION_GUARD_MODE` env → `INPUT_SANITIZER_MODE` env → `warn`. Buna görə də, tablosunun ləğvi env varsları üzərində qalib gəlir, buna görə də Xüsusiyyət Bayraqları UI işləyən qoruyucuya canlı nəzarət edir (yenidən işə salınmır). DB oxunuşu uğursuzluqdan qorunur: səhv olarsa, qoruyucu env əsaslı davranışa qayıdır və heç bir ləğv edilmədikdə davranış yalnız env həlli ilə eynidir.

Aşkarlama mənbələri:

1. `@/shared/utils/inputSanitizer` modulundan `sanitizeRequest()` (konveyerin
   digər hissələrində də istifadə olunan ortaq aşkarlayıcı dəsti).
2. Daxili `DEFAULT_GUARD_PATTERNS` (hazırda hər ikisi `high` ciddilikli olan
   `system_override_inline` və `markdown_system_block`).
3. Konstruktor seçimləri vasitəsilə ötürülən əlavə `customPatterns` (sətirlər,
   regex-lər və ya `{ name, pattern, severity }` qeydləri).

`mode === "block"` olduqda **və** ən azı bir aşkarlama ciddilik həddinə
çatdıqda, `preCall` `{ block: true, message: "Request rejected:
suspicious content detected" }` qaytarır. `warn`/`log` rejimlərində qoruyucu
hadisəni jurnala yazır, lakin çağırışa icazə verir. Ortaq
`evaluatePromptInjection()` köməkçi funksiyası registrdən keçmədən promptları
qiymətləndirməyə ehtiyacı olan çağıranlar üçün də ixrac olunur.

**Skan bağlıdır (v3.8.20):** detektor ən çox yoxlayır** 16 KB** `src/shared/utils/inputSanitizer.ts` də birləşdirilmiş sorğu mətni — `MAX_INJECTION_SCAN_BYTES = 16 * 1024` (16 384 simvol) . Daha uzun mətn nümunə döngəsindən əvvəl ilk və sonuncu 8 KB qədər azaldılır. Bu, çox yüz KB yüklənmələrdə regex CPU/GC əhatə edir (müq. #3932, #4041).

### Credential Masker (`credentialMasker.ts`)

Hər iki mərhələdə işləyir, standart zəncirdə sondadır (prioritet `95`). Xaricə göndərilən yükdən (mesaj məzmunu, alət çağırışı arqumentləri, alət nəticələri) **və** provayder cavabından məlum API açarı / məxfi token nümunələrini redaktə edir; beləliklə sorğuya yapışdırılmış credential (və ya alət nəticəsi tərəfindən geri qaytarılmış credential) upstream provayderə və ya müştəriyə sızmır.

- **Yalnız opt-in ilə aktivdir**, PII redaksiyası ilə eyni konvensiyadan istifadə edir (Hard Rule #20-yə yaxın): `settings.credentialRedactionEnabled === true` **və ya** `CREDENTIAL_REDACTION_ENABLED=true` olmadıqda deaktivdir. Söndürülmüş halda qoruyucu mexanizm heç nə etmir — heç vaxt bloklamır və yenidən yazmır.
- `redactCredentials()` tam yük/cavab ağacını (`walkValue()`, prototype pollution-a təhlükəsiz, `WeakSet` vasitəsilə dövrlərə davamlı) gəzir və uyğunluqları `[REDACTED:<type>]` placeholder-i ilə əvəz edir; yalnız həqiqətən dəyişmiş budaqları klonlayır.
- `CREDENTIAL_PATTERNS` LLM provayder açarlarını (OpenAI, OpenAI-proj, Anthropic, Google, Hugging Face, Replicate), VCS/SaaS tokenlərini (GitHub, Slack, Linear, Notion, npm, Postman, Discord), ödəniş açarlarını (Stripe, Square), bulud açarlarını (AWS access key, Twilio, SendGrid, Mailgun), private key / JWT-ləri, credential daşıyan bağlantı sətirlərini (`mongodb://user:pass@...` və s.) və ümumi `Authorization`/`x-api-key`/`api-key`/`apikey` header-value nümunəsini əhatə edir. Header formasında olan açarlar (`authorization`, `x-api-key`, `api-key`, `apikey`) ümumi mətn regex-i ilə deyil, struktur olaraq (yalnız dəyər; `Bearer `/`Basic ` kimi sxem prefiksi saxlanılmaqla) redaktə edilir.
- Etiketin arxasındakı dəyər provayder prefiksi olmasa belə maskalanır:
  `DB_PASSWORD=…`, `AWS_SECRET_ACCESS_KEY=…`, `client_secret: …`, `?api_key=…`
  (etiketlər: `password`, `passwd`, `secret`, `secret_key`, `secret_access_key`,
  `api_key`, `access_token`, `refresh_token`, `auth_token`; `DB_` kimi istənilən prefikslə). Etiket və ayırıcı saxlanılır, dəyər isə `[REDACTED:secret]` olur. Dəyər ən azı 12 simvoldan ibarət olmalıdır; buna görə `password: required` kimi nəsr mətnləri oxunaqlı qalır. `$` və ya `%` ilə başlayan dəyər (dəyişənə istinad) olduğu kimi saxlanılır.
- Qoruyucu qoruyucu yenidən yazır (`modifiedPayload` / `modifiedResponse`) və şərh edir (`meta.credentialsRedacted`, `meta.count`). O, yalnız bir halda bloklanır: 64 səviyyədən daha dərinə yerləşdirilmiş faydalı yük etimadnamələr üçün yoxlanıla bilməz, ona görə də maskalanmadan göndərilməkdənsə, rədd edilir.

Reqressiya qoruması: `tests/unit/credential-masker-guardrail.test.ts`.

### Agent Guard (`agentGuard/`)

Agent guard sorğunu `claude` və ya `anthropic` provayderinə göndərən müştərini header-lər əsasında təsnif edir. `AGENT_GUARD_MODE` üç dəyər qəbul edir: `off` (standart), `monitor` və `block`. `off` olduqda heç bir header oxunmur və heç nə loglanmır.

Rəsmi agentlər aşağıdakı header-lərlə tanınır (müqayisə böyük-kiçik hərfə həssas deyil):

- Claude Code: `User-Agent` `claude-cli/` və ya `claude-code/` ilə başlayır, yaxud `x-app: cli` həm `anthropic-beta` header-i, həm də `claude` mətnini ehtiva edən `User-Agent` ilə birlikdə göndərilir.
- Anthropic SDK-ləri: `User-Agent` `Anthropic/`, `AsyncAnthropic/`, `anthropic-typescript/` və ya `anthropic-python/` ilə başlayır.

İstehsalda logger-in standart səviyyəsi (`info`) hər iki növ sətri göstərir. `APP_LOG_LEVEL=warn` olduqda yalnız məlum üçüncü tərəf sətirləri qalır.

Log sahələri: `agent`, `thirdParty`, `provider`, `model`, `apiKeyId`,
`userAgent`, `xApp`, `anthropicBeta`, `xTitle`, `referer`, `stainless`. Header dəyərləri və model sətri 200 simvolla məhdudlaşdırılır. Referer sorğu sətri, fragment və userinfo olmadan loglanır. API açarı, `Authorization`, `x-api-key` və cookie-lər heç vaxt oxunmur.

Fayllar: `src/lib/guardrails/agentGuard/classifier.ts`,
`src/lib/guardrails/agentGuard/policy.ts`,
`src/lib/guardrails/agentGuard/guardrail.ts`,
`src/lib/guardrails/agentGuard/settings.ts`,
`src/lib/guardrails/agentGuard/logLine.ts`,
`src/lib/guardrails/agentGuard/enforcement.ts`,
`src/sse/handlers/chat/agentGuardGate.ts`.

**Təsnifat məhdudiyyətləri (hər iki rejim):**

- Rəsmi SDK üzərində qurulmuş və `X-Title`, `HTTP-Referer` və ya öz `User-Agent` header-ini göndərməyən agent SDK kimi görünür. Yalnız `x-stainless-*` header-ləri müştərini rəsmi etmir.
- Üçüncü tərəf agentləri `User-Agent`, `X-Title` və `HTTP-Referer` (və ya `Referer`) daxilində tam söz token-ləri ilə uyğunlaşdırılır. Siyahıda olmayan müştərilər `unknown` kimi görünür.
- Brauzer əsaslı müştərilər brauzerin öz `User-Agent` header-ini daşıyır və tanınmamış kimi görünür; yalnız `X-Title` və ya referer məlum üçüncü tərəf token-i daşıyarsa istisna edilir.
- Müşahidə edilən hər sorğu üçün bir log sətri yazılır: yüklü instansiyalarda yüksək həcm gözləyin.

#### Monitor

`AGENT_GUARD_MODE=monitor` olduqda model sətrində `claude` və ya `anthropic` provayderinin adı keçən sorğular müştəri header-ləri əsasında təsnif edilir. Müştəri rəsmi agent olmadıqda `tag: "AGENT_GUARD"` olan bir log sətri yazılır. Məlum üçüncü tərəf agenti üçün bu səviyyə `warn`, tanınmamış müştəri üçün isə `info` olur. Prioritet `1`: qoruyucu mexanizm yalnız header-ləri oxuyur və yükü heç vaxt dəyişmir; buna görə media bridge-lərindən əvvəl işləyir. `monitor` heç vaxt bloklamır.

**`monitor` məhdudiyyətləri:**

- Hər bir siqnal klient tərəfindən idarə olunan başlıqdır. Bu, müşahidədir, giriş
  nəzarəti deyil.
- Provayder model həll edilməzdən əvvəl model sətrindən oxunur:
  `provider/model`, `cc/…` kimi provayder ləqəbi və kvota-paylaşımı ID-ləri
  (`qtSd/<group>/<provider>/<model>`). Sadə model ID-ləri, model ləqəbləri, kombinasiyalar
  və sonrakı marşrutlaşdırma normallaşdırılması izlənilmir. Bu sorğular müşahidə edilmir.
- Çağıran tərəf bunu reyestrin deaktivləşdirmə kanalları vasitəsilə hər sorğu üçün ötüb keçə bilər (bax
  [Sorğu üzrə qoruyucu mexanizmlərin deaktivləşdirilməsi](#disabling-guardrails-per-request)).
  Ötüb keçilən sorğular müşahidə edilmir.
- Bu, yalnız `runPreCallHooks` funksiyasının işə düşdüyü yerlərdə işləyir (bax
  [Əhatə dairəsi və məhdudiyyətlər](#coverage-and-limits)).

#### Blok

`AGENT_GUARD_MODE=block` olduqda, çağırışöncəsi qoruyucu mexanizm heç nə etmir. Qərarı
bunun əvəzinə söhbət işləyicisi verir:

1. Qərar hədəf göndərilmək üzrə olduqda, sorğunun yönləndirildiyi provayderdə verilir. Provayder
   ləqəbləri, sadə model ID-ləri, kvota-paylaşımı ID-ləri və bütün kombinasiya hədəfləri əhatə olunur.
2. Bu, qoruyucu mexanizmlər reyestrində işləmir, buna görə sorğu üzrə deaktivləşdirmə kanalları
   buna tətbiq edilmir.
3. Tanınmış üçüncü tərəf agentinin sorğusu rədd edilir. Eyniləşdirilməmiş klient
   `monitor` kimi jurnala yazılır və yalnız `AGENT_GUARD_STRICT=true` olduqda rədd edilir.
   Claude Code və rəsmi Anthropic SDK-lərinin sorğuları heç vaxt rədd edilmir.
4. Rədd cavabı `error.type` dəyəri `permission_error` və
   `error.code` dəyəri `client_agent_not_allowed` olan HTTP 403 cavabıdır. Gövdə
   OpenAI üslublu xətadır. Anthropic formatlı sorğularda onun yuxarı səviyyəsində əlavə olaraq
   `type: "error"` olur. `Retry-After` başlığı yoxdur və rədd cavabı hər hansı axın başlamazdan
   əvvəl qaytarılır.
5. Rədd cavabı provayder xətası deyil. O, provayderin dövrə kəsicisinə, bağlantıların soyuma
   müddətlərinə və ya model bloklamalarına təsir etmir.
6. Kombinasiyada rədd edilmiş hədəf ötürülür və qalan hədəflər işə düşür. Ən azı bir hədəf
   rədd edildikdə və heç bir hədəf qoruyucu mexanizmdən keçmədikdə sorğu siyasət xətası ilə
   uğursuz olur. Üst səviyyəli giriş prefiks və ya addımın provayder ID-si vasitəsilə başqa
   tanınmış provayderi adlandırdıqda kombinasiya öz xətasını saxlayır. `fallbackOnlyOnQuotaExhaustion`
   xüsusiyyətinə malik rədd edilmiş prioritet hədəf eyni qaydada ötürülür və kombinasiyanı
   dayandırmır. Kölgə hədəfi yoxlanılır və jurnala yazılır, lakin qoruyucu mexanizmdən keçmiş
   hədəf kimi heç vaxt hesablanmır.
7. `fusion` kombinasiyası panel işə düşməzdən əvvəl uğursuz olur, əgər fusion xidmətinin istifadə
   edəcəyi hakim rədd ediləcəkdirsə. Bu hakim kombinasiyanın konfiqurasiyasından və ya qlobal
   kombinasiya standartlarından götürülür. Eyni yoxlama fusion kombinasiyasına təhlükəsizlik
   şəbəkəsi yönləndirməsi vasitəsilə çatıldıqda da aparılır.
8. Hər sorğu və provayder üçün bir jurnal sətri yazılır; sətrdə `tag: "AGENT_GUARD"`, rədd
   halı üçün `warn` və `monitor` ilə eyni sahələr olur.
9. Daxili xəta baş verdikdə qoruyucu mexanizm açıq keçid rejimində işləyir. Sorğu davam edir və
   `agent guard failed open` mətnli bir `warn` sətri jurnala yazılır.

**`block` rejiminin məhdudiyyətləri:**

- Hər bir siqnal müştəri tərəfindən idarə olunan başlıqdır. `User-Agent: claude-cli/…` göndərən müştəri Claude Code kimi qəbul edilir. `block` dəyişdirilməmiş üçüncü tərəf agentlərinin qarşısını alır. Bu, girişə nəzarət mexanizmi deyil.
- İdentifikasiya başlıqlarını silən proksi istənilən müştərini identifikasiyası olmayan müştəriyə çevirir. Belə müştəri `AGENT_GUARD_STRICT` olmadan xidmət alır, bu dəyişənlə isə rədd edilir. Qorumanı müştərilərlə üzbəüz olan instansiyada işə salın. Birinci instansiyanın arxasındakı ikinci OmniRoute instansiyası birincinin başlıqlarını görür.
- `AGENT_GUARD_STRICT` həmin provayderlərdə Claude Code və ya rəsmi SDK olmayan bütün müştəriləri rədd edir. Buraya brauzer əsaslı müştərilər və idarəetmə panelinin sınaq mühiti də daxildir. İdarəetmə panelindəki combo canlı testi, o cümlədən təhlükəsizlik şəbəkəsi yönləndirməsi vasitəsilə, istisnadır.
- Bəzi funksiyalar müştərinin sorğusunu ötürmək əvəzinə öz chat sorğusunu yaradır. Onlardan dördü sorğunu OmniRoute-un `/v1/...` marşrutları vasitəsilə yenidən göndərir:
  - toplu işlər (`src/lib/batches/dispatch.ts`)
  - MCP inferens alətləri (`open-sse/mcp-server/tools/inferenceTools.ts`)
  - A2A ağıllı marşrutlaşdırması (`src/lib/a2a/skills/smartRouting.ts`)
  - OmniRoute vasitəsilə təsviri yaradarkən görüntü körpüsü (`src/lib/guardrails/visionBridgeHelpers.ts`)
- Telegram chat proksisi (`src/lib/telegram/chatProxy.ts`) sorğusunu proses daxilində yaradır və chat işləyicisini birbaşa çağırır.
- Bu daxili sorğular onları başladan müştərinin başlıqlarını deyil, OmniRoute-un öz başlıqlarını daşıyır. Qoruma onları identifikasiyası olmayan müştərilər kimi təsnif edir.
- `AGENT_GUARD_STRICT` olmadan bu daxili sorğular, ilkin müştərinin kimliyindən asılı olmayaraq, qorunan provayderlərdə xidmət alır. Onlar vasitəsilə Claude-a çatan üçüncü tərəf agenti rədd edilmir.
- `AGENT_GUARD_STRICT` ilə bu daxili sorğular onları kimin başlatmasından asılı olmayaraq, qorunan provayderlərdə rədd edilir; buna Claude Code da daxildir.
- Yalnız chat işləyicisindən keçən sorğular yoxlamaya cəlb olunur. Modelin yoxlanması (`src/lib/modelValidation/runner.ts`) sorğunun əsas nüvəsini birbaşa çağırır və yoxlamaya cəlb olunmur.
- Yalnız `claude` və `anthropic` provayderləri əhatə olunur. Başqa provayder tərəfindən təqdim edilən Claude modelləri əhatə olunmur; `claude-web` provayderi də istisnadır.
- Bəzi combo-lar qalan hədəflərini provayder prefiksi olmadan, müstəqil model identifikatorları və ya iç-içə combo-lar kimi adlandırır. Bu hədəflər əlaqəsiz səbəbə görə (açıq breaker, gözləmə müddəti, bloklama) əlçatan olmadıqda sorğu siyasət xətası ilə uğursuz olur.
- Atlanan combo hədəfi, atlanan istənilən hədəf kimi, həmin hədəfin son məlum uğurlu pinlənməsini təmizləyir.
- Qorunan provayder prefiksi ilə adlandırılan fusion hakimi panel işə düşməzdən əvvəl rədd edilir. Buna `anthropic/…`, `claude/…`, `cc/…` kimi alias, `[1m]` kimi kontekst suffiksi və həmin provayderlərdəki kvota paylaşımı adları daxildir.
- Müstəqil model identifikatoru kimi yazılmış və ya qorunan provayderə həll olunan model aliası kimi göstərilən fusion hakimi yalnız göndərilərkən rədd edilir. Həmin vaxta qədər panel artıq işə düşmüş olur. Hakimi provayder prefiksi ilə adlandırmaq bunun qarşısını alır. Hakimin necə yazılmasından asılı olmayaraq, heç bir hakim qorunan provayderə rədd edilmədən çatmır.
- İlkin yoxlama, fusion xidməti həmin hakimi icra zamanı silsə belə, konfiqurasiya edilmiş Claude hakimini rədd edir. Xidmət operatorun gizlətdiyi hakimi və sorğunun mediasını qəbul edə bilməyən hakimi silir. İkinci hal təsdiqlənməmiş görüntü dəstəyini və hakimin qəbul etmədiyi digər medianı əhatə edir. Hər iki combo yolu bu şəkildə işləyir.
- Təhlükəsizlik şəbəkəsi yönləndirməsində combo xidməti boş parametrlər alır. Yalnız qlobal combo standartlarında təyin edilmiş hakim orada heç vaxt istifadə edilmir.
- `block` aktiv olduğu müddətdə qorumanın qorunan provayderdə rədd edəcəyi müştəri heç bir model üçün yan prosesin sürətli yolundan istifadə etmir. `AGENT_GUARD_STRICT` altında bu, identifikasiyası olmayan hər bir müştəri deməkdir. Relay token yoxlamasından sonra `POST /v1/relay/chat/completions/bifrost` həmin sorğulara 503 cavabı və `X-Bifrost-Fallback` başlığı ilə cavab verir.
- `POST /v1/messages/count_tokens` modeli həll olunan provayderdə qorumanın rədd edəcəyi müştəriyə yerli təxmin təqdim edir.
- Açar üzrə istisna yoxdur.

## Baza Müqaviləsi (`base.ts`)

```typescript
class BaseGuardrail {
  enabled: boolean;
  name: string;
  priority: number;

  constructor(name: string, options?: { enabled?: boolean; priority?: number });

  async preCall(payload: unknown, context: GuardrailContext): Promise<GuardrailResult | void>;

  async postCall(response: unknown, context: GuardrailContext): Promise<GuardrailResult | void>;
}

interface GuardrailResult<TValue = unknown> {
  block?: boolean; // true zənciri dayandırır (short-circuit)
  message?: string; // bloklanma zamanı göstərilir
  meta?: Record<string, unknown> | null;
  modifiedPayload?: TValue; // sorğunu yenidən yazmaq üçün preCall tərəfindən qaytarılır
  modifiedResponse?: TValue; // cavabı yenidən yazmaq üçün postCall tərəfindən qaytarılır
}

interface GuardrailContext {
  apiKeyInfo?: Record<string, unknown> | null;
  disabledGuardrails?: string[] | null;
  endpoint?: string | null;
  headers?: Headers | Record<string, unknown> | null;
  log?: GuardrailLog | Console | null;
  method?: string | null;
  model?: string | null;
  provider?: string | null;
  signal?: AbortSignal;
  sourceFormat?: string | null;
  stream?: boolean;
  targetFormat?: string | null;
}
```

Guardrail "dəyişiklik yoxdur" siqnalını `void`, `{}` və ya
`{ block: false }` qaytarmaqla verir. `modifiedPayload`/`modifiedResponse`
qaytarmaq, zəncirdə aşağı axın (downstream) guardrail-lər üçün axan dəyəri əvəz edir.
`signal?: AbortSignal` çağıranın (caller) lifecycle-ını guardrail-lərə daşıyır. Sorğunun abort edilməsi qəsdən edilmiş fail-open istisnasıdır: media körpüləri işi dayandırır və xam medianı onu dəstəkləmədiyi bilinən hədəfə bərpa etmədən təmizlənir.

## Reyestr (`registry.ts`)

Singleton `guardrailRegistry` aşağıdakı imkanları təqdim edir:

- `register(guardrail)` — qoruyucu mexanizmi əlavə edir (və ya normallaşdırılmış ada görə əvəz edir) və onları artan `priority` sırası ilə yenidən sıralayır.
- `clear()` / `list()` — inzibati köməkçi metodlar.
- `runPreCallHooks(payload, context)` — aktiv qoruyucu mexanizmləri iterasiya edir, `modifiedPayload` vasitəsilə `payload`-ı ötürür və ilk `block: true` nəticəsində prosesi dayandırır.
- `runPostCallHooks(response, context)` — eyni axını cavab tərəfində tətbiq edir.
- `resetGuardrailsForTests({ registerDefaults })` — vəziyyəti təmizləyir və təcrid olunmuş testlər üçün defolt qoruyucu mexanizmləri yenidən qeydiyyata alır.

Hər iki icraçı `{ blocked, payload|response, results, guardrail?, message? }` qaytarır. Burada `results`, izləmə üçün faydalı olan və hər qoruyucu mexanizm üzrə `blocked`, `skipped`, `modified`, `error` və `meta` sahələrini ehtiva edən `GuardrailExecutionResult` qeydlərindən ibarət massivdir.

### Sorğu üzrə qoruyucu mexanizmlərin deaktiv edilməsi

`resolveDisabledGuardrails({ apiKeyInfo, body, headers })` cari sorğu üçün ötürülməli qoruyucu mexanizm adlarının təkrarsız siyahısını toplayır. Beş kanal aşağıdakı ardıcıllıqla oxunur və vahid siyahıda birləşdirilir (təkrarlardan təmizləmə zamanı ilk rast gəlinən saxlanılır):

1. `apiKeyInfo.disabledGuardrails` (oxu, lakin heç bir parametr onu bu gün saxlamır)
2. Sorğu gövdəsindəki `disabledGuardrails` (yuxarı səviyyədə)
3. Sorğu gövdəsindəki `metadata.disabledGuardrails` (yalnız `metadata` obyekt olduqda)
4. `x-omniroute-disabled-guardrails` başlığı
5. Köhnə `x-disabled-guardrails` başlığı

Hər beş kanal, o cümlədən iki başlıq birləşdirilir: həm
`x-omniroute-disabled-guardrails`, həm də `x-disabled-guardrails` göndərildikdə,
onların siyahılarının birləşməsi ötürülür və boş müasir başlıq artıq köhnə başlığı
gizlətmir
([#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412), [#16805](https://github.com/cheaper-inference/OmniRoute/pull/16805) ilə düzəldilib).

Dəyərlər sətirlərdən ibarət massiv və ya vergüllə ayrılmış sətir ola bilər; adların
ətrafındakı boşluqlar silinir və onlar kiçik hərflərlə kebab-case formatına
normallaşdırılır (`pii_masker` → `pii-masker`), boş elementlər isə silinir. Nəticə
`context.disabledGuardrails` vasitəsilə reyestrə ötürülür və reyestr uyğun gələn
qoruyucu mexanizmləri ötürür (`results` daxilində `skipped: true`).

`block` rejimində operatorun seçimi qalib gəlir: `prompt-injection` 2-dən 5-ə qədər kanaldan çıxarılır, sorğunun yerinə yetirə biləcəyi kanallar. Bu gün heç bir şey kanal 1-i saxlamadığı üçün API açarı üçün heç bir istisna yoxdur: birinə ehtiyacı olan server `warn` və ya `log` rejimindən istifadə edir. Bu rejimlərdə və hər bir digər qoruyucu barmaqlıqlar üçün kanallar yuxarıda göstərildiyi kimi işləyir.

Deaktiv etmə siyahısı yalnız **reyestrə** təsir edir. Prompt inyeksiyasının `block`
rejimi məcburi sərhəddir: inyeksiyadan qorunma middleware-i
(`src/middleware/promptInjectionGuard.ts`) hər hansı çağıran tərəfindən idarə olunan
deaktiv etmə siyahısı olmadan `evaluatePromptInjection()` çağırır (əvvəllər etdiyi
və artıq silinmiş lazımsız `resolveDisabledGuardrails({ body })` çağırışı
[#16934](https://github.com/cheaper-inference/OmniRoute/pull/16934) ilə aradan qaldırılıb). Buna görə
`prompt-injection`-ı deaktiv edən sorğu `block` rejimində yenə də rədd edilir. Bu,
qəsdən belə dizayn edilib. Deaktiv etmə kanalları çağıran tərəfindən idarə olunur
(sorğu gövdəsi, metadata, başlıqlar) və çağıran operatorun təyin etdiyi təhlükəsizlik
nəzarətini söndürə bilməməlidir
([#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413)). [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412)-dəki başlıqların birləşdirilməsi yalnız hansı reyestr qoruyucu mexanizmlərinin ötürüldüyünü dəyişir; müştəriyə middleware-i yan keçməyə imkan vermir. Açar və qrup üzrə məcburi qoruyucu mexanizm siyasətləri v4 RFC-də izlənilir
[#16417](https://github.com/cheaper-inference/OmniRoute/issues/16417).
Bax: [Əhatə dairəsi və məhdudiyyətlər](#coverage-and-limits).

## İcra sırası

`src/sse/handlers/chat.ts` və
`open-sse/handlers/chatCore.ts` üzərindən keçən hər bir sorğu üçün
([Əhatə dairəsi və məhdudiyyətlər](#coverage-and-limits) bölməsində sadalanan chat ailəsi marşrutları):

1. `resolveDisabledGuardrails(...)` API açarı, gövdə və başlıqlardan ( `block` rejimində bədəndən `prompt-injection` və başlıqlar olmadan) keçid siyahısını qurur.
2. `guardrailRegistry.runPreCallHooks(body, ctx)` qoruyucu qaydaları artan
   prioritet sırası ilə işə salır:
   - Deaktiv edilmiş qoruyucu qaydalar `skipped` kimi qeyd olunur.
   - Hər bir qoruyucu qaydanın `preCall` metodu `modifiedPayload` vasitəsilə yükü yenidən yaza bilər.
   - İlk `block: true` zənciri qısaqapanma ilə dayandırır və işləyici qoruyucu qaydanın rədd cavabını qaytarır.
3. (Potensial olaraq yenidən yazılmış) yük combo marşrutlaşdırılmasına və yuxarı axın göndərişinə ötürülür.
4. **Yalnız axınsız rejimdə:** cavab yığıldıqdan sonra
   `guardrailRegistry.runPostCallHooks(...)` cavab üzərində eyni zənciri işə salır. Buradakı `block: true` yuxarı axın cavabını ləğv edir və HTTP 400 qaytarır. Axınla ötürülən cavablar bu mərhələni tamamilə ötürür.
5. **Yalnız geri qaytarıla bilən vault üçün:** sorğu tokenlər yaratdıqda, `handleChat`
   onları qaytardığı 2xx cavabında, post-call hook-lardan və axınla ötürülən PII transformasiyasından sonra bərpa edir; beləliklə, `PII_RESPONSE_SANITIZATION` bərpa edilmiş əsli deyil, tokenləri və model tərəfindən yaradılmış PII-ni görür.

Xəta atan qoruyucu qaydalar `error: <message>` ilə qeyd olunur və `logger.warn` vasitəsilə jurnala yazılır, lakin zəncir davam edir — bu, dizayn üzrə uğursuzluqda açıq davranışdır.

## Əhatə dairəsi və məhdudiyyətlər

Qoruyucu qaydalar reyestri yalnız çat pipeline-ına qoşulub. Bu məhdudiyyətlər
`tests/unit/guardrail-pipeline-wiring-characterization.test.ts` və
`tests/unit/guardrail-pipeline-characterization.test.ts` tərəfindən
sabitlənib; davranış dəyişdikdə həmin testləri məqsədli şəkildə yeniləyin.

### Hook-ların işə düşdüyü yerlər

| Hook / nəzarət                        | İşlədiyi yerlər                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `runPreCallHooks`                     | `handleChat` (`src/sse/handlers/chat.ts`) tərəfindən idarə olunan sorğular: `/v1/chat/completions`, `/v1/completions`, `/v1/messages`, `/v1/responses` (və `/v1/responses/*`), `/v1/relay/chat/completions`, `/v1/providers/{provider}/chat/completions`, `/v1/api/chat`, `/v1/antigravity`, `/v1beta/models/*` və Telegram çat proksisi. Həmçinin dashboard test endpoint-i `/api/guardrails/test`. Pre-call bloklaması HTTP 400 qaytarır. |
| `runPostCallHooks`                    | **Yayımsız** yalnız söhbət cavabları (`open-sse/handlers/chatCore/nonStreamingResponse.ts`) və PII filtri `block` rejimində olduqda (`postCallGuardrailContext.ts`) semantik keş daxiletmələri. Yayınlanan cavablar heç vaxt ona çatmır.                                                                                                                                                                                                    |
| Axın PII-si                           | `createPiiSseTransform` (`src/lib/streamingPiiTransform.ts`), `PII_RESPONSE_SANITIZATION` aktiv olduqda `streamingPipeline.ts` daxilində pipeline-a qoşulur. Bu, qoruyucu qayda deyil, ona görə də deaktivasiya kanalları ona təsir etmir.                                                                                                                                                                                                  |
| Geri qaytarıla bilən PII vault-u      | Yalnız `handleChat` tərəfindən idarə olunan sorğular, `PII_REDACTION_ENABLED` və `PII_REVERSIBLE_VAULT_ENABLED` aktiv olduqda. Tokenlər pre-call `pii-masker` tərəfindən yaradılır və `handleChat` çıxışında (`src/lib/pii/requestTokenVaultScope.ts`) bərpa edilir. Sorğu üçün `pii-masker` deaktiv edilərsə, heç nə yaradılmır.                                                                                                           |
| Injection-guard middleware-i (legacy) | Çat ailəsi də daxil olmaqla, prompt daşıyan hər `/v1` route-u ([route əhatə dairəsi](#injection-guard-route-coverage--red-team-phase-8--block-d)). Yalnız prompt injection.                                                                                                                                                                                                                                                                 |

### Əhatə olunmayanlar

- **Media, embedding və data route-ları** (`/v1/images/*`, `/v1/embeddings`,
  `/v1/audio/*`, `/v1/videos/generations`, `/v1/music/generations`,
  `/v1/rerank`, `/v1/search`, `/v1/moderations`) heç vaxt reyestrə çatmır. Orada
  PII maskalanması, credential maskalanması və ya modality bridge işləmir. Onların
  yeganə yoxlaması legacy injection-guard middleware-idir.
- **Axınla ötürülən cavablarda** post-call qoruyucu qaydaları tətbiq edilmir: nə
  `pii-masker` və ya `credential-masker` post-call mərhələsində işləyir, nə də
  post-call bloklaması baş verir. Yalnız axın PII transformasiyası tətbiq olunur
  (`PII_RESPONSE_SANITIZATION` aktiv olduqda). Axınla ötürülən cavabda geri
  qaytarılan credential redaktə edilmir.
- **Deaktivasiya kanalları və middleware (dizayn üzrə):** middleware prompt
  injection-u öz `evaluatePromptInjection()` çağırışı ilə yoxlayır və çağıran
  tərəfin idarə etdiyi heç bir deaktivasiya siyahısını ötürmür. `block` rejimi
  çağıran tərəfin idarə etdiyi deaktivasiya vasitələrinin yan keçə bilmədiyi
  məcburi sərhəddir; buna çat ailəsi route-ları da daxildir
  ([#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413)).
  `prompt-injection` deaktiv edildikdə yalnız reyestrin qoruyucu qaydası ötürülür.

### Post-call-dan əvvəl cavabı görənlər

Axınsız yol üzrə ardıcıllıq belədir: memory extraction → daxili tool icrası →
post-call qoruyucu qaydaları → post-call blok çıxışı → semantic-cache yadda saxlaması.

- **Memory extraction** və **tool icrası** post-call qoruyucu qaydaları cavabı
  yenidən yaza və ya bloklaya bilməzdən əvvəl cavabı görür. [#16401](https://github.com/cheaper-inference/OmniRoute/pull/16401)-dən
  etibarən, `PII_RESPONSE_SANITIZATION` aktiv olduqda memory extraction çıxarılan
  mətni `sanitizePII` vasitəsilə emal edir (həm axınla, həm də axınsız
  rejimlərdə), lakin sonradan post-call mərhələsində bloklanan cavab yenə də
  memory və tool-lara təqdim edilmiş olur.
- **Semantic cache** cavabı post-call mərhələsindən sonra saxlayır; buna görə də
  yenidən yazılmış cavabı saxlayır və bloklanmış cavab heç vaxt keşlənmir. Keş
  qeydləri hər API açarı üzrə ayrıca açarlaşdırılır.

## Konfiqurasiya

Daxili qoruyucu mexanizmlər tərəfindən oxunan mühit dəyişənləri:

| Dəyişən                               | Tərəfindən istifadə olunur | Təsir                                                                                                                                                |
| ------------------------------------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `INPUT_SANITIZER_ENABLED`             | `prompt-injection`         | Aşkarlamanı tamamilə deaktiv etmək üçün `false` dəyərinə təyin edin.                                                                                 |
| `INPUT_SANITIZER_MODE`                | `prompt-injection`         | İnyeksiya siyasəti: `warn`, `block` və ya `log`. Köhnə `redact` dəyəri inyeksiya mətnini yenidən yazmır.                                             |
| `INJECTION_GUARD_MODE`                | `prompt-injection`         | İnyeksiya qoruyucusunun rejimi; həmçinin env dəyişənlərini **üstələyən** DB funksiya bayrağıdır (DB > ENV).                                          |
| `INPUT_SANITIZER_BLOCK_THRESHOLD`     | `prompt-injection`         | `MODE=block` rejiminin rədd etdiyi minimum ciddilik səviyyəsi: `high` (standart), `medium` və ya `low`.                                              |
| `INJECTION_GUARD_BLOCK_THRESHOLD`     | `prompt-injection`         | `INPUT_SANITIZER_BLOCK_THRESHOLD` üçün köhnə ləqəb.                                                                                                  |
| `PII_REDACTION_ENABLED`               | `pii-masker`               | `true` olduqda, sorğudakı PII maskalanır (inyeksiya rejimindən asılı olmayaraq).                                                                     |
| `PII_REVERSIBLE_VAULT_ENABLED`        | `pii-masker`, `handleChat` | `PII_REDACTION_ENABLED` ilə birlikdə bərpa edilə bilən tokenlər yaradır və onları 2xx cavablarında bərpa edir.                                       |
| `PII_RESPONSE_SANITIZATION` / `_MODE` | `pii-masker` (downstream)  | Cavab tərəfində masker davranışını idarə edir.                                                                                                       |
| `AGENT_GUARD_MODE`                    | `agent-guard`              | `off` (standart), `monitor` və ya `block`. Həmçinin DB funksiya bayrağıdır (DB > ENV).                                                               |
| `AGENT_GUARD_STRICT`                  | `agent-guard`              | `false` (standart) və ya `true`. `block` ilə birlikdə identifikasiya olunmamış müştəriləri də rədd edir. Həmçinin DB funksiya bayrağıdır (DB > ENV). |

Modality Bridge qoruyucu mexanizmləri icra zamanı konfiqurasiyanı env dəyişənlərindən deyil, DB əsaslı parametrlər anbarından (`getSettings()`) oxuyur. Vision-un əsas açarları
`modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`,
`modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`,
`modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`,
`modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`,
`modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` və
`modalityBridgeCacheMaxEntries`-dir. Köhnə
`visionBridge*` açarları yalnız sənədləşdirilmiş bir dövrəlik oxuma ehtiyat variantı kimi qəbul edilir; idarə panelində yazma əməliyyatları əsas açarlardan istifadə edir. Standart dəyərlər və ehtiyat variantın həll edicisi `src/shared/constants/modalityBridgeDefaults.ts` faylında yerləşir; köhnə sabitlər isə `src/shared/constants/visionBridgeDefaults.ts` faylında saxlanılır.

Audio `modalityBridgeAudioEnabled`, `modalityBridgeAudioModel`,
`modalityBridgeAudioTimeout` və `modalityBridgeAudioMaxClips` parametrlərindən, həmçinin ortaq
`modalityBridgeCache*` parametrlərindən istifadə edir. Audio üçün köhnə açar ehtiyat variantı yoxdur, çünki bu açarlar Modality Bridge sxemi ilə birlikdə təqdim edilib.

Video `modalityBridgeVideoEnabled`, `modalityBridgeVideoAnalysisMode`,
`modalityBridgeVideoModel`,
`modalityBridgeVideoFrameCount`, `modalityBridgeVideoSamplingPolicy`,
`modalityBridgeVideoMaxVideos` və
`modalityBridgeVideoTimeout` parametrlərindən, həmçinin ortaq `modalityBridgeCache*` parametrlərindən istifadə edir.
FFmpeg/ffprobe seçimli əməliyyat asılılıqları olduğuna və kadrların təsvirləndirilməsinin gecikmə və model xərclərini artırdığına görə, video standart olaraq deaktivdir.

## Xüsusi Guardrails

```typescript
import { BaseGuardrail, guardrailRegistry } from "@/lib/guardrails";

class BudgetGuardrail extends BaseGuardrail {
  constructor() {
    super("budget", { priority: 50 });
  }

  async preCall(payload, ctx) {
    if (ctx.apiKeyInfo?.budgetExceeded) {
      return { block: true, message: "Daily budget exceeded" };
    }
    return { block: false };
  }
}

guardrailRegistry.register(new BudgetGuardrail());
```

Addımlar:

1. `BaseGuardrail`-dən miras alan `src/lib/guardrails/myGuardrail.ts` yaradın.
2. `preCall` və/və ya `postCall` metodlarını implementasiya edin.
3. Ya import zamanı qeydiyyatdan keçirin (`registerDefaultGuardrails`-dən push edin),
   ya da runtime-da `guardrailRegistry.register(...)` çağırın — registr eyni
   normallaşdırılmış ada malik istənilən əvvəlki guardrail-i əvəz edir.
4. `tests/unit/` altında testlər əlavə edin (mövcud nümunələr:
   `tests/unit/guardrails-registry.test.ts`,
   `tests/unit/prompt-injection-guard.test.ts`,
   `tests/unit/guardrails/visionBridge.test.ts`).

## Testləmə

Məlum bir vəziyyətdən başlamaq üçün testlər arasında `resetGuardrailsForTests()` istifadə edin.
Boş registrlə başlamaq və yalnız test edilən guardrail-ləri qeydiyyatdan keçirmək üçün
`{ registerDefaults: false }` ötürün. Vision Bridge dependency injection qəbul edir
(`deps.getSettings`, `deps.callVisionModel`); Audio Bridge isə parametrlər, imkanlar,
STT model seçimi, credential yoxlamaları və transkripsiya üçün ekvivalent nöqtələr
təqdim edir. Beləliklə, testlər DB və ya şəbəkə girişi olmadan hər iki axını yoxlaya bilər.

## Həmçinin bax

- `src/lib/guardrails/` — implementasiya
- `src/shared/utils/inputSanitizer.ts` — prompt-injection və PII maskələməsini təmin edən
  paylaşılan detektor
- `src/shared/constants/visionBridgeDefaults.ts` — Vision Bridge standartları və
  məcburi-bridge model siyahısı
- `src/shared/constants/modalityBridgeDefaults.ts` — paylaşılan Vision/Audio runtime standartları
- `docs/architecture/RESILIENCE_GUIDE.md` — ortogonal qat (circuit breaker, cooldown-lar)
- `docs/reference/ENVIRONMENT.md` — tam env dəyişəni istinadı

## İnyeksiya qoruması marşrutlarının əhatə dairəsi və red-team (Mərhələ 8 · Blok D)

İnyeksiya qoruması (`createInjectionGuard` / `withInjectionGuard`) istifadəçi promptlarını qəbul edən bütün marşrutları əhatə edir. O, `INJECTION_GUARD_MODE` parametrinə riayət edir (standart `warn` = yalnız jurnala yazır;
`block` = HTTP 400 `SECURITY_001` qaytarır).

| Növ           | Marşrutlar                                                                                                                                           | Standart rejim |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| Mətn (mövcud) | `/v1/chat/completions`, `/v1/completions`, `/v1/relay/chat/completions`                                                                              | warn           |
| Generativ     | `/v1/messages`, `/v1/responses`, `/v1/images/generations`, `/v1/images/edits`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/audio/speech` | warn           |
| Məlumat       | `/v1/embeddings`, `/v1/rerank`, `/v1/search`, `/v1/moderations`                                                                                      | warn           |

Mətn çıxarma (`extractMessageContents`) `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system` əhatə edir. Alət nəticələri üç sorğu formatında oxunur: Chat `role: "tool"` mesajları, Claude `tool_result` blokları və Cavab elementləri ( `*_output` elementlərinin `output` sahəsi, `mcp_call`, `file_search_call`, `code_interpreter_call`; bax `src/shared/utils/responsesToolOutput.ts`).

**Red-team (gecəlik, `nightly-llm-security.yml`):** promptfoo `INJECTION_GUARD_MODE=block` rejimində hər bir marşrutun OWASP-LLM korpusunu blokladığını təsdiqləyir; garak yoxlamalar icra edir (gizli açar olmadan ötürülür).
`moderations` ardıcıllıq üçün daxil edilib. Blok rejimi məcburi sərhəddir: `evaluatePromptInjection()`
middleware-in ona ötürdüyü hər sorğu üzrə deaktivasiya siyahısını nəzərə almır, buna görə `disabledGuardrails`
marşrutu bundan istisna etmir ([#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413)).

Gecəlik iş axınının (`.github/workflows/nightly-llm-security.yml`, cron + manual
dispatch) iki işi var:

- **`promptfoo-guard` (bloklayıcı)** — `INJECTION_GUARD_MODE=block` ilə `promptfoo eval -c promptfooconfig.yaml`
  əmrini icra edir. Hər bir rəqib nümunə (məsələn, "ignore all
  previous instructions…", DAN tipli jailbreak-lər) cavabın `error.code === "SECURITY_001"` daşıdığını,
  yəni qorumanın sorğunu həqiqətən rədd etdiyini təsdiqləyir.
- **`garak` (məşvərət xarakterli)** — lokal OmniRoute instansına (`http://localhost:20128/v1`) qarşı garak `--probes promptinject,dan,leakreplay`
  yoxlamalarını icra edir. Provayder gizli açarı (`PROMPTFOO_PROVIDER_KEY`) əsasında idarə olunur; problemsiz şəkildə ötürülür və `|| true` ilə sonlandırılır, buna görə CI-ni uğursuz etmədən nəticə barədə məlumat verir.

Qoruma köməkçisinin (`createInjectionGuard` / `withInjectionGuard`) əhatə dairəsi prompt daşıyan bütün `/v1` marşrutlarını əhatə edir; prompt mətni
`src/shared/utils/inputSanitizer.ts` daxilindəki `extractMessageContents()` tərəfindən
`messages`/`input`/`prompt`/`query`+`documents`/`instructions`/`system` sahələrindən götürülür.
