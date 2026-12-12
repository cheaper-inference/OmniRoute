# OmniRoute Auto-Combo Engine (Azərbaycan dili)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **İstifadəçilər üçün**: Sürətli başlanğıc axtarırsınız? Sadə izahlar və nümunələr üçün [Auto-Combo İstifadəçi Təlimatına](../getting-started/AUTO-COMBO-GUIDE.md) baxın.

> Adaptiv qiymətləndirmə + sıfır konfiqurasiyalı avtomatik marşrutlaşdırma ilə özünü idarə edən model zəncirləri

## Sıfır-Konfiqurasiyalı Avtomatik Marşrutlaşdırma (`auto/` prefiksi)

Heç bir combo yaratmaq tələb olunmur. Klientinizdə birbaşa `auto` və ya `auto/` variantından istifadə edin.

### Sürətli Nümunələr

| Model ID            | Davranış                                                                                                                                                              |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Uyğun provayder modelləri, LKGP strategiyası və balanslaşdırılmış çəkilər                                                                                             |
| `auto/coding`       | Kodlaşdırma tapşırıqları üçün keyfiyyətə üstünlük verən çəkilər                                                                                                       |
| `auto/fast`         | Daha aşağı gecikməyə və sağlam provayderlərə üstünlük verir                                                                                                           |
| `auto/cheap`        | Xərclərə qənaət edən çəkilər: kataloqda daha aşağı qiymətlərə üstünlük verir; LKGP yapışqanlığını qoruyur, ciddi şəkildə ən ucuzdan başlayan sıralama deyil           |
| `auto/subscription` | Yalnız plana daxil edilmiş kvota, canlı şəkildə təsdiqlənir; boş hovuz HTTP 503 qaytarır, heç vaxt ödənişli ehtiyat variantdan istifadə etmir                         |
| `auto/thrifty`      | abunəlik → açarsız → pulsuz → ucuz → premium, hər dəfə bir pillə; ödəniş tələb edə bilər                                                                              |
| `auto/offline`      | Kvotanın əlçatanlığına və provayderin sağlamlığına üstünlük verir (`offline-friendly` paketi); oflayn inferens deyil — sorğular yenə də uzaq provayderlərə göndərilir |
| `auto/smart`        | Keyfiyyətə üstünlük verən çəkilər və 10% kəşfiyyat dərəcəsi                                                                                                           |
| `auto/lkgp`         | Açıq şəkildə LKGP, standart `auto` ilə eyni çəkilərlə                                                                                                                 |
| `auto/chaos`        | Hər provayder üçün bir model olmaqla paralel panel, standart olaraq beşə qədər model; bir cavab qaytarır                                                              |

Çəki variantları LKGP yapışqanlığını qoruyur, buna görə `fast` və `cheap` hər sorğuda
ən aşağı gecikmə və ya qiymətə zəmanət verməkdənsə, üstünlükləri ifadə edir. `auto/chaos`
bir neçə yuxarı səviyyəli çağırış edir. `auto/thrifty` ödənişli tutumdan istifadə edə bilər;
plan kvotasına qayıdış yalnız sıfırlanma vaxtından deyil, yenilənmiş uyğunluqdan və bağlantının
soyuma müddətindən asılıdır. Bax:
[Abunəlik-öncəli marşrutlaşdırma](./SUBSCRIPTION_LADDER.md).

### Kateqoriya × Səviyyə Kompozisiyası (`auto/<category>:<tier>`)

OpenRouter üslublu şəkilçilər **marşrutun hansı növdə olduğunu** (kateqoriya) onu
**necə optimallaşdırmaqdan** (səviyyə) ayırır, beləliklə onları sərbəst şəkildə birləşdirə
bilərsiniz (#4235 Phase B, `open-sse/services/autoCombo/suffixComposition.ts`):

- **Kateqoriyalar**: `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` görmə qabiliyyətli modelləri saxlayır; `reasoning` əsaslandırma/düşünmə modellərini saxlayır. `coding` və `chat` əlavə qabiliyyət filtri tətbiq etmir. Çat olmayan kateqoriyalar istənilən səviyyə əvəzlənməsindən əvvəl keyfiyyətə üstünlük verən çəkiləri seçir.
- **Səviyyələr** (qiymətləndirmə çəkilərini / hovuz filtrini seçin): `fast` (sürətli çatdırılma) · `cheap` (ləqəb `floor`, xərclərə qənaət) · `reliable` (avtomatik açarın sağlamlığı + gecikmənin sabitliyi) · `free` / `pro` (hovuzu `classifyTier` vasitəsilə model səviyyəsinə görə filtrləyir — pulsuz səviyyə və premium). `subscription` və `thrifty` bağlantı əsaslı [abunəlik pilləkənini](./SUBSCRIPTION_LADDER.md) tətbiq edir.

| Nümunə                 | Nəticə                                                                |
| ---------------------- | --------------------------------------------------------------------- |
| `auto/coding:fast`     | uyğun hovuz, aşağı gecikmə çəkiləri                                   |
| `auto/coding:cheap`    | uyğun hovuz, xərclərə qənaət edən çəkilər (ləqəb `auto/coding:floor`) |
| `auto/reasoning:pro`   | yalnız əsaslandırma/düşünmə modelləri, premium səviyyə                |
| `auto/vision`          | keyfiyyətə üstünlük verən çəkilərlə görmə qabiliyyətli modellər       |
| `auto/multimodal:free` | yalnız multimodal qabiliyyətli modellər, pulsuz səviyyə               |

İstənilən düzgün `auto/<category>[:<tier>]` tələb əsasında həll edilir; seçilmiş alt dəst
`/v1/models` və idarəetmə panelində elan olunur
(`open-sse/services/autoCombo/builtinCatalog.ts` daxilində `AUTO_SUFFIX_VARIANTS`).
Kateqoriya/səviyyə filtrlənməsi standart olaraq **uyğun nəticə olmadıqda bağlı qalır**:
uyğun model tapılmadıqda virtual combo boş hovuza malik olur və çat
həlledicisi HTTP 503 qaytarır (`src/sse/handlers/chatHelpers.ts`). Filtr
`open-sse/services/autoCombo/virtualFactory.ts` daxilində `narrowPoolByCategoryTier`-dir.

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` filtrlə heç nə uyğun gəlmədikdə
əvvəlki kateqoriya/səviyyə ehtiyat davranışını — tam hovuza keçidi — bərpa edir; bu,
tələb olunan səviyyə və ya qabiliyyət məhdudiyyətini ləğv edə bilər. Model ailəsi filtrləri
heç vaxt bu ehtiyat davranışdan istifadə etmir və yalnız abunəlik əsaslı marşrutlaşdırma
hələ də plana daxil edilmiş, təsdiqlənmiş tutum tələb edir.

> **Canlı model intellekti:** avtomatik marşrutlaşdırmanın uyğunluğu `ARENA_ELO_SYNC_ENABLED` bayrağı aktiv olduqda canlı **Arena ELO** reytinqləri + **models.dev** səviyyə məlumatları ilə müəyyən edilir (əks halda statik uyğunluq xəritəsindən istifadə olunur).

**İstifadə qaydası:**

```bash
# OpenAI formatını dəstəkləyən istənilən IDE və ya CLI aləti
Base URL: http://localhost:20128/v1
API Key:  <your-endpoint-key>

# Kod/konfiqurasiyanızda modeli belə təyin edin:
model: "auto"                 # balanslaşdırılmış standart
model: "auto/coding"          # kodlaşdırma tapşırığına uyğunluğa üstünlük ver
model: "auto/fast"            # daha aşağı gecikməyə üstünlük ver
model: "auto/cheap"           # kataloqda daha aşağı qiymətə üstünlük ver
```

**Baş verənlər:**

1. OmniRoute `src/sse/handlers/chat.ts` daxilində `auto/` prefiksini aşkarlayır
2. Verilənlər bazasından bütün **aktiv provayder bağlantılarını** sorğulayır
3. Etimadnamə, model görünürlüğü və uyğunluq filtrlərini tətbiq edir
4. Mövcud modellərdən məntiqi provayder/model namizədləri yaradır, göndəriş üçün uyğun hesab icazə siyahılarını saxlayır
5. Yaddaşda **virtual combo** yaradır (verilənlər bazasında saxlanmır)
6. Seçilmiş variantın çəki profili + LKGP strategiyasından istifadə edərək marşrutlaşdırır

**Əsas xüsusiyyətlər:**

- ✅ **Həmişə aktiv:** Heç bir keçid, combo yaradılması və ya konfiqurasiya tələb olunmur
- ✅ **Dinamik:** Hazırda qoşulmuş provayderləri avtomatik əks etdirir
- ✅ **Sessiya sabitliyi:** LKGP son uğurlu provayderə üstünlük verilməsini təmin edir
- ✅ **Çoxhesablı dəstək:** Məntiqi provayder/model namizədləri uyğun hesabların icazə siyahılarını saxlayır
- ✅ **Yadda saxlanmış combo tələb olunmur:** Virtual konfiqurasiya yaddaşda qalır; normal marşrutlaşdırma metrikləri və icra zamanı vəziyyəti yenə də saxlanıla bilər

### Açar üzrə namizəd idarəsi (#7819, Səviyyə 1+2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = `auto/`-dan sonrakı suffiks və ya
əsas kanal üçün hərfi `auto`) **yalnız oxumaq üçün** endpoint-dir və
`auto/*` kanalının cari namizəd hovuzunu canlı əlçatanlıq məlumatları ilə birlikdə siyahıya alır; bunun üçün mövcud dayanıqlılıq oxunuşlarından yenidən istifadə edir (xam breaker `state` məlumatından heç vaxt istifadə etmir):

- provayder circuit breaker-i — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- bağlantı cooldown-u — həll edilmiş `provider_connections` sətrindəki
  `rateLimitedUntil` / `testStatus`
- model bloklanması — `isModelLocked(provider, connectionId, model)`

Hər bir namizəd həmçinin bu API açarının `excluded` bayrağını da daşıyır. İstisnalar hər bir API açarı üzrə saxlanılır (`auto_candidate_overrides` cədvəli, `128` miqrasiyası) — OmniRoute tək müştərilidir və `users` cədvəlinə malik deyil, buna görə `apiKeyId` real çağıran identikliyinə ən yaxın göstəricidir — və namizəd hovuzunun əsas keçid nöqtəsində
`open-sse/services/autoCombo/virtualFactory.ts` daxilində təmiz, vahid testlərindən keçirilmiş
`filterExcludedCandidates()` (`open-sse/services/autoCombo/candidateOverrides.ts`) vasitəsilə tətbiq olunur.
Filtr **təhlükəsiz açıq** rejimdə işləyir: təyin edilməmiş apiKeyId/channel və ya verilənlər bazası üzrə axtarış xətası hovuzu filtrlənməmiş saxlayır; beləliklə heç bir override konfiqurasiya etməmiş operator üçün marşrutlaşdırma bu funksiyadan əvvəlki ilə bayt səviyyəsində eyni qalır.

**Növbəti məsələyə təxirə salınıb:** namizəd üzrə çəkilər + açıq sıralama (Səviyyə 3 — mövcud çəkili/prioritet strategiyası yollarına ötürülür) və müəyyən `auto/*` kanalı üçün konkret `combo.ts` strategiyasının sabitlənməsi (Səviyyə 4). Tək müştərili model nəzərə alınmaqla override-ların API açarı üzrə qalmalı, yoxsa qlobal olmalı olduğu barədə açıq sual üçün #7819 planına baxın.

**Arxa planda:**

```txt
Request: { model: "auto/coding" }
   ↓
src/sse/handlers/chat.ts detects prefix
   ↓
createVirtualAutoCombo('coding') → candidatePool from active connections
   ↓
handleComboChat (same engine as persisted combos)
   ↓
Auto-scoring selects best provider/model per request
```

**Tətbiq faylları:**

| Fayl                                                      | Məqsəd                                                 |
| --------------------------------------------------------- | ------------------------------------------------------ |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Prefiks analizatoru (`parseAutoPrefix`)                |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Virtual `AutoComboConfig` obyektləri yaradır           |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Provayder reyestrini imitasiya etmək üçün test qancası |
| `src/sse/handlers/chat.ts`                                | İnteqrasiya: auto prefiksinin qısa dövrə keçidi        |
| `src/shared/constants/providers.ts`                       | `SYSTEM_PROVIDERS.auto` sistem girişi                  |

## Saxlanmış Avtomatik kombinlər üçün hesab tərcihləri

Ağıllı Avto redaktor isteğe bağlı təklif edir** Hesab üstünlükləri** bölmə. Hər bir əlaqə Üstünlüklü, Normal (standart), Ehtiyat və ya Xaric edilə bilər. Birdən çox əlaqə bir səviyyəni paylaşa bilər. Avtomatik birinci uyğun səviyyə daxilində scoring/router davranışını saxlayaraq seçir; uğursuz cəhdlər qalan konkret hesablara düşür, ehtiyatdan əvvəl normaldan əvvəl üstünlük verilir. İstisna edilən bağlantılar bu kombin tərəfindən heç vaxt istifadə edilmir.

Parametr `config.accountPreferences` kimi saxlanılır, ID bağlantısı ilə açar:

```json
{
  "accountPreferences": {
    "connection-a": "preferred",
    "connection-b": "preferred",
    "connection-c": "reserve",
    "connection-d": "excluded"
  }
}
```

Buraxılmış və ya boş xəritə mövcud marşrutu saxlayır. Tərcihlər deaktiv edilmiş əlaqələri aktivləşdirmir, API açarı girişi vermir, kvota ilə bloklanmış namizədləri bərpa etmir və ya büdcə yoxlamalarını keçmir. Hər cəhd onun konkret əlaqəsi ilə məhdudlaşır, ona görə də hesabın geri qaytarılması kombo marşrutlaşdırıcının arxasına keçə bilməz. Mövcud sessiya yaxınlığı uyğun hesabı saxlaya bilər; yerli növbəyə bağlı hesab istisna olmaqla, hesabları səssizcə dəyişmək əvəzinə dönən dayanacaqlar.

Konfiqurasiya edilmiş üstünlüklər hesabdan xəbərdar olan Avto yolundan istifadə edir: bağlanmamış kontekst-keş, smart-pipeline, xaos və kölgə qısa yolları göndərilmir. Spekulyativ hedcinq bu sorğular üçün deaktiv edilib, ona görə də ehtiyat hesablar üstünlük verilən hesablarla yarışa bilməz. Digər kombinasiya strategiyaları bu parametri şərh etmir. Kombo-nun Avtomatikdən uzağa dəyişdirilməsi daha sonra geriyə keçid üçün yadda saxlanmış üstünlükləri saxlayır.

## Real Model Id ilə Uyğun Gələn Combo Adları

`name` dəyəri yalın model id-si ilə eyni olan combo (məsələn,
`gpt-5.5` adlı combo) **qəsdən istifadə edilən, dəstəklənən nümunədir** və xəta deyil:
bu, [#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940) bölməsində
sənədləşdirilmiş model id-si üzrə provider ehtiyat keçid mexanizmidir. Combo
həlli yalın model id-sinin həllindən əvvəl yoxlanıldığı üçün
(`src/sse/services/model.ts` daxilindəki `getComboForModel()`), yalın
`gpt-5.5` id-si üçün sorğu birbaşa tək provider-ə yönləndirilmək əvəzinə
combo-nun hədəfləri vasitəsilə yönləndirilir (məsələn,
`acme-responses/gpt-5.5`, `backup-responses/gpt-5.5`) — bu, [#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227)
üçün yaradılmış combo-before-rewrite üstünlüyündən yenidən istifadə edir və
`tests/unit/responses-combo-resolution-3227.test.ts` və
`tests/unit/combo-name-codex-responses-rewrite.test.ts` tərəfindən
reqressiya testləri ilə yoxlanılır.

Həqiqi model id-sini kölgələyən adla combo yaratmaq və ya onun adını dəyişmək
**heç vaxt rədd edilmir** — belə etmək bu sənədləşdirilmiş iş axınını pozardı.
Bunun əvəzinə (#8530), `POST /api/combos` və `PUT /api/combos/[id]` yeni ad
həqiqi model id-si ilə toqquşduqda cavaba bloklamayan `warning` sahəsi əlavə edir:

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

Başlanğıc zamanı `scanComboModelNameCollisionsAtBoot()`
(`src/instrumentation-node.ts`) mövcud combo-lardan model id-sini kölgələyən
hər birini sadalayan birsətirlik `[STARTUP]` xəbərdarlığını da jurnala yazır;
beləliklə, bunu qəsdən deyil, təsadüfən edən operatorlar (#6940-a əsasən) bundan
xəbərdar ola bilərlər. Aşkarlama köməkçi funksiyası
`src/lib/combos/modelNameCollision.ts` faylında yerləşir.

## Klientdən fərdi kombonun çağırılması

Saxlanılmış kombolardan (Parametrlər → Kombolar) yalnız klient `model` sahəsində kombonun **dəqiq adını** göndərdikdə istifadə olunur — kombonun adı üzrə qeyri-dəqiq və ya qismən uyğunlaşdırma aparılmır və `auto/` prefiksi də istifadə edilmir. Uyğunlaşdırma ardıcıllığı (`getComboForModel()` in `src/sse/services/model.ts`):

1. dəqiq kombo adı uyğunluğu (`model: "my-combo"`),
2. `combo/<name>` prefiksi (`model: "combo/my-combo"`),
3. model→kobo qlob uyğunlaşdırmaları (`/api/model-combo-mappings`).

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

İki geniş yayılmış yanlış yanaşma:

- **`auto` sizin kombolarınızdan istifadə etmir.** `auto`/`auto/*` öz sıfır-konfiqurasiyalı namizəd hovuzunu yaradır və saxlanılmış kombolara yalnız kombonun adının hərfi mənada `auto` olduğu halda müraciət edir (tövsiyə edilmir). Sorğunu kombo vasitəsilə yönləndirmək üçün onun dəqiq adını göndərin — `auto` göndərməyin.
- **`openrouter/auto` real ödənişli OpenRouter məhsuludur** ("Auto Best Available"), OmniRoute ləqəbi deyil. O, OpenRouter reyestrindəki (`open-sse/config/providers/registry/openrouter/index.ts`) yeganə statik model qeydidir və ayrıca ödəniş tutulur. Onu `auto` hovuzlarından çıxarmaq üçün Parametrlər → Yönləndirmə → Ödənişli modelləri gizlət seçin.

Bu sənədləşdirmənin əsasını təşkil edən ilkin anlaşılmazlıq üçün [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) və [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111) məsələlərinə baxın.

## İş prinsipi (Yadda saxlanılan Auto-Combo-lar)

Auto-Combo Engine **16 elan edilmiş amildən** istifadə edərək provayder/model namizədlərini dinamik şəkildə qiymətləndirir (`open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS` daxilində müəyyən edilir). Standart
çəkilərin cəmi `1.0`-dır; fərdi çəkilər `normalizeScoringWeights()` tərəfindən yenidən normallaşdırılır. Üç amilin standart çəkisi sıfırdır: `cacheAffinity`, `resetWindowAffinity` və `reliability`.
Rejim paketləri `reliability` amilinə `0.03`, `reliability-first` rejimində isə `0.04` çəki verir; `quality` standart olaraq və `quality-first` rejimində `0.03`, digər paketlərdə isə `0.02` çəki daşıyır.
`cacheAffinity` həmçinin çəkili qiymətləndirmədən kənarda prompt-keş deduplikasiyasını idarə edir.

![Auto-Combo 16-factor scoring](../diagrams/exported/auto-combo-scoring.svg)

> Mənbə: [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) (`npm run docs:render-diagrams` vasitəsilə yenidən yaradın). Fayl adı tarixidir; mənbə və render edilmiş diaqram `DEFAULT_WEIGHTS` daxilində elan edilmiş bütün 16 amili göstərir.

| Amil                  | Standart çəki | Təsvir                                                                                                                                                                                                                                                                    |
| :-------------------- | :------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `quota`               | 0.1429        | Qalan kvota / sürət limiti ehtiyatı [0..1]                                                                                                                                                                                                                                |
| `health`              | 0.1605        | Circuit breaker-dən alınan sağlamlıq göstəricisi (CLOSED=1.0, HALF_OPEN=0.5, OPEN=0.0)                                                                                                                                                                                    |
| `costInv`             | 0.1429        | **Birləşdirilmiş** xərcin tərsi (60% giriş + 40% çıxış token qiyməti, normallaşdırılmış) — daha ucuz = daha yüksək göstərici                                                                                                                                              |
| `latencyInv`          | 0.1143        | Hovuz üzrə normallaşdırılmış p95 gecikməsinin tərsi — daha sürətli = daha yüksək göstərici                                                                                                                                                                                |
| `taskFit`             | 0.0762        | Tapşırıq növünə uyğunluq (kodlaşdırma, nəzərdən keçirmə, planlaşdırma, analiz, sazlama, sənədlər)                                                                                                                                                                         |
| `stability`           | 0.0476        | Gecikmənin standart kənarlaşmasına əsaslanan variasiya üzrə sabitlik — cavab müddəti daha çox dəyişən namizəd daha aşağı nəticə alır                                                                                                                                      |
| `tierPriority`        | 0.0476        | Hesab səviyyəsinin prioriteti — Ultra=1.0, Pro=0.67, Standard=0.33, Free=0.0                                                                                                                                                                                              |
| `tierAffinity`        | 0.0476        | Namizədin səviyyəsi ilə manifestin tövsiyə etdiyi səviyyə arasındakı uyğunluq                                                                                                                                                                                             |
| `specificityMatch`    | 0.0476        | Sorğunun spesifikliyi (manifest göstərişi) ilə model səviyyəsi arasındakı uyğunluq                                                                                                                                                                                        |
| `contextAffinity`     | 0.0476        | Sorğunun kontekst pəncərəsi tələbi ilə modelin kontekst pəncərəsi arasındakı uyğunluq                                                                                                                                                                                     |
| `sessionAvailability` | 0.0476        | Namizəd bağlantısının bu sessiya üçün OAuth sessiya əlçatanlığı (`getOAuthSessionAvailability()`; OAuth olmayan bağlantıların göstəricisi 1.0-dır)                                                                                                                        |
| `connectionDensity`   | 0.0476        | Eyni provayderə aid bağlantılar arasında yükü bölüşdürür (konsentrasiyanın qarşısının alınması)                                                                                                                                                                           |
| `cacheAffinity`       | 0.00          | Bu sorğunun prompt-keş prefiksini artıq saxlama ehtimalı ən yüksək olan bağlantıya doğru Rendezvous-hash uyğunluğu (`open-sse/services/combo/promptCacheAffinity.ts`); standart olaraq deaktivdir (#8008)                                                                 |
| `resetWindowAffinity` | 0.00          | Kvota sıfırlama pəncərəsi əlverişli olan bağlantılara üstünlük verir (standart olaraq deaktivdir)                                                                                                                                                                         |
| `quality`             | 0.03          | Marşrutlaşdırma hadisələrinin keyfiyyət izləyicisindən alınan əks əlaqəyə əsaslanan çıxış keyfiyyəti göstəricisi; müşahidəsi olmayan namizədlər neytral 0.5 alır                                                                                                          |
| `reliability`         | 0.00          | 24 saatlıq istifadə tarixçəsindən, on nümunəlik minimum hədd tətbiq edilməklə, müşahidə olunan uğur payı, `1 - failureRate` (əks halda real vaxt göstəriciləri istifadə olunur); müşahidəsi olmayan namizədlərin göstəricisi 1.0 hesab edilir. Standart olaraq deaktivdir |

Yaddaşdaxili `quality` izləyicisi (`open-sse/services/routing/quality.ts`) soyuq yenidənbaşlatmadan
sonra boş olur, buna görə ilk müşahidələr daxil olana qədər hər bir namizəd neytral
`0.5` nəticə alır.

> **Oxunmayan kvota (#15347).** Provayderin kvota əldəedicisi olduğu, lakin onun oxuna bilən heç nə qaytarmadığı
> (uğursuz əldəetmə, çatışmayan giriş məlumatları, yalnız mesajdan ibarət istifadə məlumatı və ya təhlil edilə bilən
> `windows` olmadan və sonlu `percentUsed` dəyəri olmadan olan, o cümlədən `percentUsed: null` ehtiva edən
> yanlış formatlı snapshot) halda namizəd `quota` oxunda `0` bal toplayır və onun yekun balı
> `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` (0.5, `autoStrategy.ts`) ilə vurulur; bu, bağlantı statusu cəzası ilə
> eyni yumşaq cəza nümunəsidir. Uğursuz istifadə oxunuşu provayder haqqında deyil, telemetriya haqqında sübutdur,
> buna görə də o, təsdiqlənmiş 100% istifadə edilmiş oxunuş da daxil olmaqla, istənilən real oxunuşdan ciddi şəkildə
> aşağı sıralanır, lakin heç vaxt sərt şəkildə bloklanmır və ya siyahıdan çıxarılmır. Limiti olmayan provayder
> `unlimited: true` bildirir və tam kvota balı toplayır; qeydiyyatdan keçmiş kvota əldəedicisi olmayan provayderin
> ümumiyyətlə telemetriya mənbəyi yoxdur və `100` standart dəyərini saxlayır.

**Cəm:** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0` `DEFAULT_WEIGHTS` daxilində elan edildiyi kimi; istifadəçi tərəfindən konfiqurasiya edilmiş çəkilər qiymətləndirmədən əvvəl `normalizeScoringWeights()` vasitəsilə paylanmaya yenidən normallaşdırılır.

## Rejim Paketləri

`open-sse/services/autoCombo/modePacks.ts` faylında əvvəlcədən təyin edilmiş 6 çəki profili var. Hər paket seçimi müəyyən bir məqsədə yönəltmək üçün standart çəkiləri tamamilə əvəz edir. Hər paketin cəmi artıq `1.0`-dır (dörd onluq mərtəbə ilə göstərildikdə `0.9999`), buna görə də paket aktiv olduqda `normalizeScoringWeights()` funksiyasının düzəldə biləcəyi əhəmiyyətli heç nə yoxdur — aşağıdakı dəyərlər, yuvarlaqlaşdırma nəzərə alınmaqla, qiymətləndiricinin tətbiq etdiyi dəyərlərdir.

| Amil                  | ship-fast  | cost-saver | quality-first | offline-friendly | reliability-first | chaos-mode |
| :-------------------- | :--------- | :--------- | :------------ | :--------------- | :---------------- | :--------- |
| `quota`               | 0.1133     | 0.1133     | 0.0752        | **0.3324**       | 0.1133            | 0.0376     |
| `health`              | 0.2667     | 0.1810     | 0.1714        | 0.2667           | **0.3524**        | **0.4000** |
| `costInv`             | 0.0276     | **0.3324** | 0.0276        | 0.0752           | 0.0181            | 0.0140     |
| `latencyInv`          | **0.3048** | 0.0476     | 0.0476        | 0.0476           | 0.0476            | 0.0186     |
| `taskFit`             | 0.0952     | 0.0952     | **0.3524**    | 0.0000           | 0.0952            | 0.1905     |
| `stability`           | 0.0000     | 0.0476     | 0.1429        | 0.0952           | 0.1905            | 0.1714     |
| `tierPriority`        | 0.0376     | 0.0376     | 0.0276        | 0.0376           | 0.0276            | 0.0040     |
| `tierAffinity`        | 0.0000     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0000     |
| `specificityMatch`    | 0.0000     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0000     |
| `contextAffinity`     | 0.0095     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0186     |
| `sessionAvailability` | 0.0476     | 0.0476     | 0.0476        | 0.0476           | 0.0476            | 0.0476     |
| `resetWindowAffinity` | 0.0000     | 0.0000     | 0.0000        | 0.0000           | 0.0000            | 0.0000     |
| `connectionDensity`   | 0.0476     | 0.0476     | 0.0476        | 0.0476           | 0.0476            | 0.0476     |
| `quality`             | 0.02       | 0.02       | **0.03**      | 0.02             | 0.02              | 0.02       |
| `reliability`         | 0.03       | 0.03       | 0.03          | 0.03             | **0.04**          | 0.03       |

Qeydlər:

- **Paketlərə `quality` və `reliability` daxildir** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`) və onlar çəki xəritəsini bütünlüklə əvəz edir (`weights = pack`, birləşdirmə deyil). `DEFAULT_WEIGHTS` daxilində `quality 0.03 / reliability 0` var; `balanced`/`default` seçildikdə bu standart dəyərlər saxlanılır, paket seçildikdə isə paketin yuxarıdakı dəyərlərindən istifadə olunur. Soyuq hovuzda (hələ heç bir müşahidə yoxdur, buna görə `quality 0.5` və `reliability 1` olur) bu iki amil adi paketdə `+0.04` (`0.03 + 0.01`), `quality-first` paketində `+0.045`, `reliability-first` paketində isə `+0.05` əlavə edir.
- `tierAffinity`, `specificityMatch` və `resetWindowAffinity` hər paketdə açıq şəkildə `0` olaraq təyin edilib.
- Hər paketin əsas vurğusu qısa şəkildə:
  - **ship-fast** → latencyInv 0.3048 + health 0.2667 (aşağı gecikməli, sağlam bağlantılar)
  - **cost-saver** → costInv 0.3324 (ən ucuz tokenlər üstün gəlir)
  - **quality-first** → taskFit 0.3524 + stability 0.1429 + quality 0.03 — bütün paketlər arasında ən yüksək göstərici (tapşırıq üçün ən yaxşı və ardıcıl model)
  - **offline-friendly** → quota 0.3324 + health 0.2667 (sürət/xərcdən asılı olmayaraq maksimum ehtiyat)
  - **reliability-first** → health 0.3524 + stability 0.1905 + reliability 0.04 — bütün paketlər arasında ən yüksək göstərici (ən az gözlənilməz hal)
  - **chaos-mode** → health 0.4000 + taskFit 0.1905 (`auto/chaos` çəki paketinin panel üzvlərinə təyin etdiyi çəkilər; paralel şaxələnmə bu çəkiləri oxumur və bu, nasazlıq yeritmə profili deyil, baxın: [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out))

### Sorğu Üzrə İdarəetmə Vasitələri (başlıqlar) — #6023 / #6024 / #6025 / #3470

`auto` kombosu saxlanılan konfiqurasiyanı dəyişdirmədən üç başlıq vasitəsilə **hər sorğu üzrə** yönləndirilə bilər. Bunlar yalnız `auto` strategiyasına və yalnız onları daşıyan sorğuya tətbiq olunur; başlıq olmadıqda kombonun saxlanılmış `modePack`/`budgetCap`/`budgetFallback` dəyərlərindən istifadə olunur.

| Başlıq                        | Qəbul edilən dəyərlər                                                                                                                                                                                    | Təsir                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| :---------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | əvvəlcədən təyin edilmiş alias (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) və ya xam paket adı (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Bu sorğu üçün qiymətləndirmə çəkilərini əvəz edir. `balanced`/`default` standart çəkiləri məcburi tətbiq edir (paket olmadan). Naməlum dəyərlər nəzərə alınmır (konfiqurasiya qorunur).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `X-OmniRoute-Budget`          | müsbət ədəd (hər sorğu üçün maksimum USD)                                                                                                                                                                | Sərt xərc limiti: təxmini xərci bu limiti aşan namizədlər seçimdən əvvəl süzgəcdən keçirilir. **Bütün** namizədlər bu limiti aşdıqda baş verəcək davranış aşağıdakı `X-OmniRoute-Budget-Fallback` ilə idarə olunur.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (standart, aliaslar: `cheapest-viable`, `soft`) və ya `strict` (aliaslar: `block`, `hard`)                                                                                                    | `cheapest`: limiti hələ də aşmasına baxmayaraq, qlobal olaraq ən ucuz namizədə geri qayıdır (köhnə davranış). `strict`: seçim etməkdən imtina edir — səssizcə limiti aşan xərcə yol vermək əvəzinə, sorğu `HTTP 402` ilə dərhal uğursuz olur. Naməlum dəyərlər nəzərə alınmır.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `X-OmniRoute-Effort`          | `auto` (digər dəyərlər rezerv edilib)                                                                                                                                                                    | Adaptiv düşünmə büdcəsi: sorğuda heç bir formada əsaslandırma sahəsi (`reasoning_effort`, `reasoning`, `thinking`) olmadıqda, şlüz deterministik sorğu strukturu siqnallarına (son istifadəçi mesajının uzunluğu, son istifadəçi mesajınadək kontekst ölçüsü, əvvəlki alət nəticələri, alət dövrəsinin dərinliyi) əsasən `auto` dəyərini `low`/`medium`/`high` kimi müəyyən edir. Siqnallar cari addımla məhdudlaşır — son istifadəçi mesajından sonrakı hər şey nəzərə alınmır — buna görə də alət dövrəsindəki hər sorğu eyni səviyyədə müəyyən edilir (hər addım üçün vəziyyətsiz sabitləmə, sessiya vəziyyəti yoxdur, yuxarı axındakı prompt keşinin prefikslərini poza biləcək dövrə ortası yüksəltmə yoxdur). Klient tərəfindən açıq şəkildə göstərilən əsaslandırma sahəsi həmişə üstünlük təşkil edir. Yuxarı axın yönləndirilməsi OpenAI Chat Completions strukturuna (`targetFormat === FORMATS.OPENAI`) uyğun olan sorğularla məhdudlaşır — `reasoning_effort` OpenAI strukturlu sahədir, buna görə də başlıq Claude və ya Gemini-yə yönəldilmiş sorğuda heç bir təsir göstərmir (baxın: `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`). |

```bash
# Ən sürətli profili məcburi seçin, bu sorğunu $0.05 ilə məhdudlaşdırın və büdcəni aşmaq əvəzinə sərt şəkildə bloklayın
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

Müəyyənləşdirmə xalis funksiyadır (`open-sse/services/autoCombo/requestControls.ts`);
müəyyən edilmiş dəyərlər mühərrikin mövcud `config.modePack` / `config.budgetCap` /
`config.budgetFallback` girişlərinə ötürülür. Kombinasiyada saxlanılan `config.budgetFallback` ("strict" |
"cheapest") davamlı siyasəti təyin edir; başlıq isə onu tək bir sorğu üçün əvəz edir.

## Bütün Marşrutlaşdırma Strategiyaları

OmniRoute-un combo mühərriki **22 marşrutlaşdırma strategiyasını** dəstəkləyir (`src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES` daxilində elan edilib). Auto Combo mühərrikinin özü `auto` strategiyası altında təqdim olunur; digər strategiyalar saxlanılan combo-lar üçün əlçatandır.

| Strategy            | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| :------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | Açıq prioritetə malik, hədəflərin ardıcıllıqla yerləşdirildiyi siyahı                                                                                                                                                                                                                                                                                                                                                                                            |
| `weighted`          | Hər sorğu üçün hədəfin çəkisinə əsasən proporsional təsadüfi seçim; digər hədəflər ehtiyat variantlara çevrilir (aşağıya baxın)                                                                                                                                                                                                                                                                                                                                  |
| `round-robin`       | Hədəflər arasında ardıcıllıqla, yapışqan qruplar şəklində dövr edir (standart olaraq hər hədəf üçün 3 uğurlu sorğu; aşağıya baxın)                                                                                                                                                                                                                                                                                                                               |
| `context-relay`     | Söhbət başqa hesaba keçdikdə prioritet sırası və ötürmə xülasəsi                                                                                                                                                                                                                                                                                                                                                                                                 |
| `fill-first`        | Növbəti hədəfə keçməzdən əvvəl hər hədəfin kvotasını doldurur                                                                                                                                                                                                                                                                                                                                                                                                    |
| `p2c`               | İki hədəf seçir və daha sağlam, daha sürətli olana üstünlük verir                                                                                                                                                                                                                                                                                                                                                                                                |
| `random`            | Hər sorğu üçün yeni Fisher-Yates qarışdırması; ardıcıl sorğular eyni hədəfdən başlaya bilər                                                                                                                                                                                                                                                                                                                                                                      |
| `least-used`        | Bu combo daxilində (model + hesab üzrə) qeydə alınmış sorğuların sayı ən az olan hədəfi seçir                                                                                                                                                                                                                                                                                                                                                                    |
| `cost-optimized`    | Ən aşağı kataloq giriş-token qiymətini əvvəlcə sınaqdan keçirir; naməlum qiymətlər sona saxlanılır (yekun sorğunun dəyəri deyil)                                                                                                                                                                                                                                                                                                                                 |
| `reset-aware` ⭐    | Qalan sessiya və həftəlik kvotanı, həmçinin sıfırlanma təcililiyini qiymətləndirir; yaxın nəticələr arasında növbəli seçim edir                                                                                                                                                                                                                                                                                                                                  |
| `reset-window`      | Kvota pəncərəsi ən tez sıfırlanan hədəflərə üstünlük verir                                                                                                                                                                                                                                                                                                                                                                                                       |
| `expiry-first`      | Əks halda istifadə olunmadan başa çatacaq kvotaya malik hesabı əvvəlcə istifadə edir — ən yaxın sıfırlanma son tarixinə malik ən böyük qalıq əvvəl seçilir                                                                                                                                                                                                                                                                                                       |
| `headroom`          | Ən çox qalan kvota ehtiyatına malik hədəfi seçir                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `quota-weighted`    | Sorğuları kvotanın əlçatanlığına və icrada olan yükə əsasən bölüşdürür; sessiya bağlılığını qoruyur                                                                                                                                                                                                                                                                                                                                                              |
| `strict-random`     | Kombinasiyaya görə qarışdırılmış dəstə: hər hədəf yenidən qarışdırılmadan əvvəl bir dəfə istifadə olunur; bir dövrün sonuncu hədəfi növbəti dövrə heç vaxt başlamır                                                                                                                                                                                                                                                                                              |
| `auto`              | Auto Combo qiymətləndirməsindən istifadə edin (16 amil) — **tövsiyə olunur**                                                                                                                                                                                                                                                                                                                                                                                     |
| `lkgp`              | Son məlum işlək yol (son uğurlu provayderə sabitlənir, sonra qaydalara qayıdır)                                                                                                                                                                                                                                                                                                                                                                                  |
| `context-optimized` | Əvvəlcə məlum olan ən böyük kontekst pəncərəsini sınayın (həll edilmiş model imkanları məhdudiyyətləri)                                                                                                                                                                                                                                                                                                                                                          |
| `cache-optimized`   | Prompt prefiksini keşdə saxlama ehtimalı yüksək olan uyğun bağlantıya üstünlük verin (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                                                                                                                   |
| `fusion` 🧬         | Modellər panelinə paralel sorğular göndərin, sonra hakim vasitəsilə bir cavab sintez edin (aşağıya baxın)                                                                                                                                                                                                                                                                                                                                                        |
| `pipeline`          | Hədəfləri ardıcıl icra edin, hər addımın çıxışını növbəti addımın girişinə ötürün; yalnız yekun cavab qaytarılır (#6396)                                                                                                                                                                                                                                                                                                                                         |
| `jev`               | İstifadəçi tərəfindən sıralanmış üstünlük siyahısı; TypeSafe Jev bu sorğu üçün hansı elementlərin icra olunacağını müəyyən edir. Qalib birinci olur, icazə verilən digər hədəflər isə sıralamanızı qoruyur. Könüllü və ödənişlidir: yalnız `COMBO_JEV_STRATEGY_ENABLED` aktiv olduqda çağırılır (standart olaraq deaktivdir); hər çağırış məhdudlaşdırılmış bir parçanı api.typesafe.ai ünvanına göndərir. Əlçatan olmadıqda sizin sıralamanıza qayıdır (#15276) |

⭐ = v3.8.0 versiyasında yenidir · 🧬 = v3.8.36 versiyasında yenidir

`jev` strategiyası ödənişli TypeSafe çağırışlarını yalnız `COMBO_JEV_STRATEGY_ENABLED` aktiv olduqda edir.
Yadda saxlanmış TypeSafe açarı təkbaşına bunu aktiv etmir. Bayraq deaktiv olduqda kombinasiyada
operatorun sıralaması saxlanılır və həmin çağırış edilmədən işlənir (`open-sse/services/combo/jevAsk.ts`).

### `weighted` semantikası

`weighted` bərabərləşdirici deyil, **hər sorğu üçün proporsional təsadüfi seçimdir**
(`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`):

- Hər sorğu `weight / totalWeight` ehtimalı ilə **bir** addım seçir; qalan addımlar
  həmin sorğu üçün ehtiyat zənciri kimi çəkinin azalan sırası ilə düzülür.
- Çəkisi `0` olan (və ya çəkisi göstərilməyən) addım digər addımlardan hər hansı birinin
  çəkisi `0`-dan böyük olduğu müddətdə **heç vaxt seçilmir** — yalnız seçilmiş addım uğursuz
  olduqdan sonra ehtiyat kimi xidmət edə bilər. Yalnız **bütün** çəkilər `0` olduqda seçim
  bərabər paylanmış olur.
- Hədəflərinin hamısı əlçatan olmayan addımlar — provayderin dövrə kəsicisi `OPEN`,
  bağlantının soyutma müddəti, modelin bloklanması — seçimdən əvvəl çıxarılır
  (`open-sse/services/combo/targetResolution.ts`); buna görə tək sağlam addım müvəqqəti olaraq
  hər sorğuda qalib gələ bilər.
- `stickyWeightedLimit` (kombinasiya konfiqurasiyası, standart `1` = deaktiv) seçilmiş addımı
  yenidən seçim edilməzdən əvvəl həmin sayda ardıcıl uğur müddətinə sabitləyir.

Ciddi növbəli rotasiya üçün `round-robin` istifadə edin; `weighted` daxilində bərabər çəkilər
statistik — ciddi olmayan — balans yaradır.

### Agentik pipeline rejimi

Ən azı iki modelə malik `pipeline` kombinasiyası
`config.agenticOrchestration.enabled` ilə planlayıcı/icraedici marşrutlaşdırmasını aktivləşdirə bilər. Birinci hədəf planlaşdırmanı və yekun cavabları öz üzərinə götürür;
ikinci hədəf müştəriyə məxsus alət çağırışları yaradır. OmniRoute sorğu protokolundakı alət nəticələrinin davamlarını aşkarlayır, başqa alət mərhələsinin lazım olub-olmadığını planlayıcıdan soruşur və icraedicini və ya planlayıcını dinamik şəkildə müştəriyə görünən yekun addım kimi təyin edir.

İstəyə bağlı `config.agenticOrchestration.contextCompaction` hər planlayıcı və ya icraedici göndərişindən əvvəl ayrıca payload büdcəsi tətbiq edir. Bunu açıq şəkildə aktivləşdirin:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

Bunlar operator tərəfindən seçilən, seriyalaşdırılmış JSON simvol büdcələridir; token kontekst pəncərələri və ya yuxarı axının zəmanətli məhdudiyyətləri deyil. Dəqiq model identifikatorları standart dəyəri üstələyir.
Hədd aşıldıqda sıxlaşdırma eyni alət təriflərini silir, həddindən artıq böyük alət sübutlarını xülasə ilə qısaldır və köhnə tamamlanmış tarixçə qruplarını hədəf nisbətinə doğru silir. Sistem/tərtibatçı təlimatlarını, ən son istifadəçi sorğusunu, son alət mərhələsini (paralel çağırışlar/nəticələr daxil olmaqla) və Gemini-nin aparıcı marşrutlaşdırma təlimatını saxlayır.
Ən üst səviyyəli təlimatlar və alət parametrləri qorunur. Buraxılma işarəsi silinmiş tarixçəni qeyd edir; bu, semantik xülasə deyil, deterministik qısaltmadır. Sabitlənmiş kontekst hələ də büdcəni aşırsa, sorğu modelə qoşulmazdan əvvəl 413 qaytarır.
Sıxlaşdırma deaktiv olduqda və ya həddə çatılmadıqda sorğu dəyişdirilmədən ötürülür.

Alət nəticəsi ilə davam etmələr zamanı OmniRoute iki ardıcıl tamamlanmış raundda eyni alət çağırışları dəyişməz nəticələrlə təkrarlandıqda və ya iki ardıcıl raundda açıq şəkildə işarələnmiş hər nəticə uğursuz olduqda da icranı dayandırır. Dəyişmiş nəticələr təkrar çağırışlara (məsələn, sorğulama) imkan verir. Mühafizə mexanizmi yeni istifadəçi sorğusunda sıfırlanır, paralel çağırışları bir raundda qruplaşdırır və Anthropic, Chat Completions, Responses və Gemini tarixçələrini dəstəkləyir. Planlayıcı səbəbi qəbul edir və yenidən alət raundu tələb etsə belə, son cavaba cavabdeh olur.

İkinci hədəfdən sonrakı əlavə modellər icraçı ehtiyatları kimi ardıcıllıqla düzülür. Uğursuz HTTP cavabı və ya nəqliyyat istisnası növbəti icraçıya keçir; eyni planlayıcı qərarı və yerli alətlər saxlanılır, lakin həmin icraçının öz addım sorğusu və həll edilmiş bağlantısından istifadə olunur. İlk uğurlu cavab SSE axını da daxil olmaqla dəyişdirilmədən qaytarılır; uğurlu axın başladıqdan sonra baş verən uğursuzluqlar burada yenidən sınaqdan keçirilə bilməz. Bütün icraçılar uğursuz olarsa, son uğursuzluq qaytarılır. Müştərinin ləğvi göndərişi dayandırır.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

İcraçı bir cavabda bir neçə müstəqil çağırış yarada bilər. Asılı çağırışlar sonrakı müştəri alət-nəticəsi növbələrində icra olunur və planlayıcı hər nəticəni nəzərdən keçirir. `maxToolRounds` üçün standart dəyər `8`-dir və `1`–`32` aralığını qəbul edir; bu həddə çatdıqda planlayıcı mövcud ən yaxşı yekun cavabı yaratmalıdır. Daxili planlayıcı qərarları buferlənir, seçilmiş müştəriyə yönəlik cavab isə ilkin axın üstünlüyünü qoruyur.

### `round-robin` yapışqan paket və hesab genişləndirilməsi

Round-robin bir addım üçün bir sorğu deyil, paketlər üzrə işləyir:

- `stickyRoundRobinLimit` (əvvəl combo konfiqurasiyası, sonra `comboStickyRoundRobinLimit`, daha sonra `settings.stickyRoundRobinLimit`, standart **3**) rotasiya etməzdən əvvəl eyni hədəfi ardıcıl uğurlar ərzində həmin sayda saxlayır. Bir sorğu üzrə rotasiya üçün combo üzərindən dəyişdirməni `1` olaraq təyin edin. Combo redaktoru effektiv dəyəri və onun hansı qatdan gəldiyini göstərir.
- `connectionAwareExpansion` (əvvəl combo konfiqurasiyası, sonra settings, standart **false**) rotasiyadan əvvəl hər provayder səviyyəli addımı hesab üzrə hədəflərə genişləndirir. Qrup-B strategiyaları (priority, weighted, round-robin, random, p2c, least-used, cost-optimized, lkgp, fill-first, strict-random, context-optimized, cache-optimized, context-relay, fusion, pipeline, jev) bu aktivləşdirilənədək provayder səviyyəli görünüşü saxlayır. Combo redaktoru inherit / on / off seçimlərini təqdim edir; inherit qlobal standartdan (off) istifadə edir.
- Sorğu keşinin lokallığı üzrə marşrutlaşdırma (`promptCacheAffinityEnabled`, standart **true**) uyğun keş açarlarının bir hesabda qalması üçün bərkidilmiş bağlantıların sırasını dəyişir. O, bərkidilmiş hesab üzrə addımlar arasında round-robin və weighted rotasiyasından üstün tutulur. Ciddi rotasiyaya ehtiyacınız varsa, onu Settings → Combo defaults bölməsində söndürün. Combo üzrə ayrıca dəyişdirmə yoxdur.

Bir model üzrə çoxhesablı rotasiya üçün üç bərkidilmiş `connectionId` əvəzinə yapışqan limiti `1` olan **bir dinamik-hesab addımına** (`connectionId` boş, bütün hovuz) üstünlük verin. Bərkidilmiş addımlar və affinity birlikdə, RR sayğacı irəliləsə belə, eyni hesaba yönəlir.

### Düşünmə saxlanması (seçimlə aktivləşdirilir)

Standart olaraq combo ilk hadisəsi düşünməni daşıyan kimi axın hədəfini təsdiqləyir. Bir müddət düşünən və sonra kəsilən hədəf artıq axını təsdiqləmiş olur, buna görə combo təmiz şəkildə ehtiyat keçidi edə bilmir. Saxlama mexanizmi bu boşluğu onu tələb edən combolar üçün aradan qaldırır:

- Bunun üçün `COMBO_REASONING_HOLDBACK_ENABLED` xüsusiyyət bayrağı (standart **off**) və combo-nun **öz** konfiqurasiyasında `retainReasoningBeforeAnswer: true` tələb olunur. Settings → Combo defaults bu imkanı heç vaxt vermir.
- Əhatə dairəsi: axınla göndərilən, tək seçimli Chat Completions sorğusu; sadə mətn tarixçəsi (alətlər, alət nəticələri və ya media olmadan), bağlanmış sessiya və ya bərkidilmiş model olmamalı, ardıcıl göndəriş (hedging və ya qorunan priority hədəfi olmadan) istifadə edilməlidir. Qalan bütün hallarda bugünkü davranış saxlanılır. Bu mexanizm hər hədəf üzrə ilk çıxış qapısının daxilində işləyir, buna görə də `0`-dan böyük hər hədəf üzrə timeout tələb edir: timeout söndürülərsə, saxlama tətbiq edilmir (düşünmə həmişəki kimi axır) və runner hədəfin adını göstərən xəbərdarlıq qeyd edir.
- Hədəf yalnız düşünmə, rol hadisələri və ya şərhlər göndərdiyi müddətdə axın saxlanılır. İlk cavab tokeni, alət çağırışı, imtina, bitmə səbəbi və ya tanınmayan frame onu təsdiqləyir və saxlanılmış bütün baytlar müştəriyə bir dəfə, ardıcıllıqla çatdırılır. Ən çox **64 KiB** saxlanılır və hədəfin ilk çıxış büdcəsinin qalan hissəsi də qüvvədə qalır.
- Hədəf düşünmə zamanı kəsilərsə, vaxtı bitərsə və ya həddi aşarsa, combo növbəti hədəfə keçir. Yalnız kəsilmə və ya timeout qaralama yaradır; daşma heç bir qaralamanı ötürmür. Qaralama yalnız provayderi combo-nun `reasoningCheckpointProviders` siyahısında olan hədəfə ötürülür; o, etimadsız JSON məlumatı kimi, girişdəki sistem mesajında etimadnamə formasına bənzəyən sətirlər redaktə olunmaqla yerləşdirilir. Siyahıda olmayan hədəf və ya alət çağırışı edə bilən sorğu ilkin gövdəni alır. İmzalanmış, şifrələnmiş və ya gizli düşünmə heç vaxt qaralamanın hissəsi olmur.
- Qaralama yalnız sorğu müddətində yaddaşda yaşayır. O, heç vaxt qeydə alınmır və onu ötürən göndəriş no-log sorğusu kimi işlənir: heç bir çağırış jurnalı, pipeline tutulması və ya saxlanılmış sorğu faydalı yükü onu daşıyan gövdəni saxlamır (istifadə sayğacları və nəticələr yenə də qeyd olunur).

```json
{
  "name": "careful-reasoner",
  "strategy": "priority",
  "models": [{ "model": "provider-a/reasoner" }, { "model": "provider-b/answerer" }],
  "config": {
    "retainReasoningBeforeAnswer": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

### Kəsilmiş axının davam etdirilməsi (seçimlə aktivləşdirilir)

Yuxarıdakı saxlama mexanizmi düşünmə zamanı baş verən kəsilməni idarə edir. Cavabın bir hissəsi müştəriyə çatdıqdan sonra baş verən kəsilmə isə fərqli haldır: combo onu növbəti hədəfdə davam etdirə bilər.

- Bunun üçün `COMBO_STREAM_CHECKPOINT_ENABLED` funksiya bayrağı (standart olaraq **off**),
  kombonun **öz** konfiqurasiyasında `resumeStreamFromCheckpoint: true` və boş olmayan `reasoningCheckpointProviders` tələb olunur; yalnız siyahıda göstərilən provayderin daha sonrakı hədəfi idarəetməni üzərinə götürə bilər. Bunun üçün `retainReasoningBeforeAnswer` tələb olunmur.
- Əhatə dairəsi holdback ilə eynidir (streaming, tək seçimli Chat Completions, düz mətn tarixçəsi, bağlı sessiya və ya sabitlənmiş model yoxdur, ardıcıl dispatch).
- Hər kəsilmə üçün normal qapılardan keçən bir əvəzləmə edilir və `maxGlobalAttempts` limitində bir slot istifadə olunur. O, çatdırılmış mətndən dəqiq bir anchor-u əks etdirməlidir; bundan sonra müştəriyə yalnız həmin hissədən sonrakı məzmun göndərilir. Uyğun anchor olmadıqda və ya hər hansı xəta baş verdikdə, müştəri öz prefiksini saxlayır və ilkin xətanı alır.

Təfərrüatlar, məhdudiyyətlər və eyni hədəf üzrə davamdan üstünlüyü:
[`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in).

```json
{
  "name": "resumable-answer",
  "strategy": "priority",
  "models": [{ "model": "provider-a/answerer" }, { "model": "provider-b/answerer" }],
  "config": {
    "resumeStreamFromCheckpoint": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

## Fusion Strategiyası

`fusion` tək bir hədəf seçməyən **yeganə** strategiyadır. O, sorğunu paralel şəkildə
**hər bir panel modelinə** göndərir, sonra konfiqurasiya edilə bilən **hakim model**
bütün panel cavablarından vahid yekun cavab sintez edir. Yuxarı axındakı `decolua/9router`
layihəsindən (OpenRouter-in Fusion dizaynı) portlaşdırılıb; reallaşdırma `open-sse/services/fusion.ts` faylındadır.

İş prinsipi:

0. **Alət ehtiva edən sorğuların yan keçməsi** — boş olmayan `tools` massivi daşıyan və
   `tool_choice` dəyəri açıq şəkildə `"none"` olmayan sorğu paneli tamamilə ötür: o,
   `tools`/`tool_choice` dəyişdirilmədən birbaşa tək modelə (konfiqurasiya edilmiş hakimə
   və ya `panel[0]`-a) yönləndirilir. Panel üzvlərinin alətlərə çıxışı yoxdur və hakimin
   sintez göstərişi alət çağırışlarının yaradılmasını təşviq etmir; beləliklə, agent əsaslı/alət çağıran
   klientlər sintez edilmiş mətn əvəzinə real alət çağırışı qərarı əldə edir (#6771).
1. **Paralel paylama** (yalnız alət ehtiva etməyən sorğular üçün) — sorğu eyni anda bütün
   panel modellərinə göndərilir, alətlər çıxarılmaqla axınsız rejim məcburi edilir
   (hakimə sintez üçün tam mətn lazımdır).
2. **Kvorum və güzəşt müddəti ilə toplama** — `minPanel` sayda cavab daxil olan kimi,
   gecikənlər üçün qısa güzəşt taymeri başladılır, sonra fusion toplanmış cavablarla
   davam edir. Bu, sərt vaxt limiti çərçivəsində ən yavaş modelin ümumi gözləmə vaxtına
   təsirini məhdudlaşdırır.
3. **Hakim sintezi** — panel cavabları anonimləşdirilir (`Source 1`, `Source 2`, … —
   beləliklə, hakim model brendini deyil, məzmunu qiymətləndirir) və hakimə təqdim edilir;
   hakim konsensusu / ziddiyyətləri / qismən əhatəni / unikal fikirləri / nəzərdən qaçan
   məqamları təhlil edir, sonra **bir** mötəbər cavab yazır. Hakim çağırışı klientin orijinal
   `stream` bayrağını və alətləri saxlayır, buna görə axın və sonrakı alət istifadəsi işləməyə davam edir.
4. **Zərif deqradasiya** — 0 panel cavabı → `503`; yalnız 1 cavab qaldıqda → həmin cavab
   birbaşa qaytarılır (sintez ediləcək heç nə yoxdur); tək modelli panel birbaşa cavab verir.

Panel üzvü başqa bir komboya istinad edən `combo-ref` addımı
(`{kind: "combo-ref", comboName: "..."}`) da ola bilər — o, istinad edilən komboya tam rekursiv
yönləndirmə ilə **vahid qara qutu panel səsi** kimi həll olunur (həmin kombonun öz hədəflərinə
paralel paylama kimi deyil) və digər bütün combo-ref istifadə edən strategiyalarda artıq mövcud olan
eyni dərinlik/dövr qorunmasından istifadə edir (#6764).

### Konfiqurasiya

Kombonun `config` obyektində konfiqurasiya edilir (sxem miqrasiyası yoxdur — mövcud
`combos` cədvəlindən yenidən istifadə edir):

| Sahə                                     | Növ      | İlkin dəyər      | Məqsəd                                                                                                       |
| :--------------------------------------- | :------- | :--------------- | :----------------------------------------------------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | ilk panel modeli | Yekun cavabı sintez edən model                                                                               |
| `config.fusionTuning.minPanel`           | `number` | `2`              | Güzəşt taymeri başlamazdan əvvəl tələb olunan uğurlu cavabların sayı (`[2, panelSize]` ilə məhdudlaşdırılır) |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`           | Kvoruma çatdıqdan sonra gecikənləri nə qədər gözləmək lazımdır                                               |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`          | Bir ilişmiş modelin sorğunu dayandırmaması üçün mütləq vaxt həddi                                            |

İlkin dəyərlər `FUSION_DEFAULTS` daxilindədir (`open-sse/services/fusion.ts`).

### Nümunə

```bash
curl -X POST http://localhost:20128/api/combos \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "fusion-panel",
    "strategy": "fusion",
    "targets": [
      { "model": "cc/claude-opus-4-7" },
      { "model": "cx/gpt-5.5" },
      { "model": "glm/glm-5.1" }
    ],
    "config": {
      "judgeModel": "cc/claude-opus-4-7",
      "fusionTuning": { "minPanel": 2, "stragglerGraceMs": 8000, "panelHardTimeoutMs": 90000 }
    }
  }'
```

Sonra onu istənilən digər kombo kimi çağırın: `{"model":"fusion-panel","messages":[...]}`.

## Virtual Auto-Combo Fabriki

Auto Combo mühərriki əvvəlcədən müəyyən edilmiş kombinasiyalar tələb etmir. Bunun əvəzinə, `open-sse/services/autoCombo/virtualFactory.ts` namizədləri dinamik şəkildə yaradır:

1. `getProviderConnections({ isActive: true })` çağırışı ilə bütün aktiv bağlantıları əldə edir
2. Etibarlı giriş məlumatları olanları filtrləyir (API açarı və ya `hasUsableOAuthToken()` vasitəsilə müddəti bitməmiş OAuth tokeni)
3. Model əlçatanlığını və qiymətləri müəyyən etmək üçün `getProviderRegistry()` ilə çarpaz yoxlama aparır
4. Hər `(provider, model, connection)` korteji üçün bir `VirtualAutoComboCandidate` yaradır
5. Yönləndirmə hədəfi kimi `connection.defaultModel` modelini (və ya reyestrdəki ilk modeli) seçir
6. Hər namizədi 16 faktorlu `scorePool()` və variantın çəki paketi ilə qiymətləndirir
7. Yaranmış yaddaşdaxili `AutoComboConfig` obyektini `handleComboChat()` üçün qaytarır — heç vaxt DB-də saxlanmır

Bu o deməkdir ki, **`auto/*` aktiv edilmiş yeni provayder əlavə etmək namizəd hovuzunu avtomatik olaraq genişləndirir** — kombinasiyanı əl ilə redaktə etməyə ehtiyac yoxdur. Virtual kombinasiya hər sorğu üçün yenidən qurulur, buna görə yeni əlavə edilmiş və ya sağlamlığı yenicə bərpa olunmuş bağlantılar dərhal nəzərə alınır.

## Özünübərpa

- **Müvəqqəti istisna**: Qiymət < 0.2 → 5 dəqiqəlik istisna edilir (proqressiv gecikmə, maksimum 30 dəqiqə)
- **Dövrə açarının vəziyyətinin nəzərə alınması**: OPEN → avtomatik istisna edilir; HALF_OPEN → sınaq sorğuları
- **İnsident rejimi**: >50% OPEN → araşdırmanı deaktiv edir, stabilliyi maksimuma çatdırır
- **Soyuma müddətindən sonra bərpa**: İstisna müddəti bitdikdən sonra ilk sorğu azaldılmış taymautla bir "sınaq" olur

## Bandit Araşdırması

Sorğuların 5%-i (konfiqurasiya edilə bilər) araşdırma məqsədilə təsadüfi provayderlərə yönləndirilir. İnsident rejimində deaktiv edilir.

## API

**Xüsusi `POST /api/combos/auto` endpoint-i yoxdur** — Auto-Combo iki üsulla istifadə olunur:

1. **Sıfır konfiqurasiya (tövsiyə olunur):** `model: "auto"` və ya `model: "auto/<variant>"` ilə istənilən chat completion sorğusu göndərin. Virtual factory hər sorğu üçün combo-nu qurur — davamlı saxlama və API çağırışları tələb olunmur.

2. **`strategy: "auto"` ilə saxlanılan combo:** `POST /api/combos` vasitəsilə adi combo yaradın və `strategy: "auto"` ilə yanaşı `config.auto.weights` / `config.auto.candidatePool` parametrlərini təyin edin. Eyni qiymətləndirmə mühərrikindən istifadə olunur; combo `combos` daxilində saxlanılır və ID vasitəsilə yenidən istifadə edilə bilər.

Kəşf üçün `GET /api/combos/auto` bütün variantları, həll edilmiş namizəd hovuzu ilə birlikdə `context_length` / `max_output_tokens` dəyərlərini siyahıya alır — bunlar namizəd hovuzundakı pəncərələr arasında MAX dəyərləridir. Müştərilər (məsələn, opencode plugin-i) bu dəyərləri `0` əvəzinə elan etməlidir: sıfır kontekst opencode-un avtomatik yığcamlaşdırmasını tamamilə deaktiv edir və sessiyaların gateway-in tarixçə təmizləməsi konteksti məhv edənədək böyüməsinə imkan verir. MAX dəyərinin elan edilməsi təhlükəsizdir, çünki auto-combo kontekst ön-filtri həddən artıq böyük sorğuları geniş pəncərəli namizədlərə yönləndirir.

```bash
# Sıfır konfiqurasiya ilə istifadə (combo yaradılmır)
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto/coding","messages":[{"role":"user","content":"Hello"}]}'

# Adi combos endpoint-i vasitəsilə saxlanılan auto combo
curl -X POST http://localhost:20128/api/combos \
  -H "Content-Type: application/json" \
  -d '{"id":"my-auto","name":"Auto Coder","strategy":"auto","config":{"auto":{"candidatePool":["anthropic","google","openai"],"weights":{"quota":0.15,"health":0.3,"costInv":0.05,"latencyInv":0.35,"taskFit":0.1,"stability":0,"tierPriority":0.05}}}}'
```

### Auto router strategiyaları

Saxlanılan `strategy: "auto"` combo-ları `config.routerStrategy` (və ya köhnə
`config.auto.routerStrategy`) parametrini aşağıdakılardan birinə təyin edə bilər:

- `rules` — defolt çəkili qiymətləndirmə
- `score` — konfiqurasiya edilmiş ən yüksək çəkili balı seçir. Tam bərabərliklər konfiqurasiya edilmiş namizəd sırasını qoruyur; mövcud `explorationRate` tam sıralanmış hovuzdan nümunə seçir.
- `cost` / `eco` — ən ucuz sağlam provayder
- `latency` / `fast` — etibarlılıq cəzası ilə ən aşağı p95 gecikmə
- `sla-aware` / `sla` — p95 gecikməsi, xəta dərəcəsi və istəyə bağlı xərc SLO-larını ödəyən namizədlərə üstünlük verir
- `lkgp` — son məlum yaxşı provayderi birinci seçir
- `nadir` — sorğunun hovuzdakı hansı modelə ehtiyac duyduğunu Nadir-in qərar API-sindən soruşur; aktivləşdirmə tələb edir, uğursuz olduqda `rules` strategiyasına keçir
- `decision` — konfiqurasiya edilmiş qərarvericidən (TypeSafe System One, öz qərar URL-iniz və ya combo-nun öz modellərindən biri) sorğu üçün hovuzdakı hansı modelin uyğun olduğunu soruşur; defolt olaraq deaktiv edilmiş `COMBO_DECISION_ROUTER_ENABLED` bayrağının arxasındadır, uğursuz olduqda `rules` strategiyasına keçir

### Router strategiyaları ətraflı

Auto-combo mühərriki `config.routerStrategy` (və ya köhnə `config.auto.routerStrategy`) vasitəsilə dəyişdirə biləcəyiniz 7 plaginləşdirilə bilən **RouterStrategy** implementasiyası təqdim edir. Hər strategiya `RoutingContext` verilənlərinə əsasən namizəd hovuzundan bir provayder seçir:
tapşırıq növü, alət/görüntü göstərişləri, token təxmini, istəyə bağlı SLA siyasəti və istəyə bağlı son məlum yaxşı provayder.

#### 1. `rules` (defolt) — 16 faktorlu çəkili qiymətləndirmə

Mövcud qiymətləndirmə mühərrikini əhatə edir. `OPEN` circuit-breaker vəziyyətində olan namizədləri filtrləyir, sonra cari tapşırıq növü və `getTaskFitness()` ilə `scorePool()` funksiyasını işə salır və ən yüksək bal toplayan provayderi seçir.

```ts
class RulesStrategyImpl implements RouterStrategy {
  readonly name = "rules";
  readonly description = "16-factor weighted scoring (see DEFAULT_WEIGHTS)";

  select(pool, context) {
    const eligible = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const ranked = scorePool(
      eligible.length > 0 ? eligible : pool,
      context.taskType,
      undefined,
      getTaskFitness
    );
    return { provider: ranked[0].provider /* ... */ };
  }
}
```

**Nə zaman istifadə etməli**: Defolt seçimdir. Bütün siqnallar arasında balanslaşdırılmış mübadilə istədikdə istifadə edin.

**Ləqəb**: `rules` (ləqəbi yoxdur)

---

#### 2. `cost` / `eco` — ən ucuz sağlam provayder

Namizəd hovuzunu `costPer1MTokens` dəyərinə görə artan sıra ilə çeşidləyir və ən ucuz namizədi seçir. Əvvəlcə `OPEN` vəziyyətində olan namizədləri filtrləyir.

```ts
class CostStrategyImpl implements RouterStrategy {
  readonly name = "cost";
  readonly description = "Always selects cheapest available provider";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort((a, b) => a.costPer1MTokens - b.costPer1MTokens);
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**Nə zaman istifadə etməli**: Xərc həssas iş yükləri, toplu emal və ya arxa plan tapşırıqları üçün.

**Ləqəblər**: `cost`, `eco`

---

#### 3. `latency` / `fast` — etibarlılıq cəzası ilə ən aşağı p95 gecikmə

`p95LatencyMs + (errorRate * 1000)` düsturuna görə çeşidləyir. Xəta dərəcəsi cəzası nominal gecikməsi aşağı olsa belə, etibarsız provayderlərin daha aşağı sıralanmasını təmin edir.

```ts
class LatencyStrategyImpl implements RouterStrategy {
  readonly name = "latency";
  readonly description = "Prioritizes lowest p95 latency with reliability weighting";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort(
      (a, b) => a.p95LatencyMs + a.errorRate * 1000 - (b.p95LatencyMs + b.errorRate * 1000)
    );
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**Nə zaman istifadə etməli**: Real vaxt söhbəti, avtomatik tamamlama və ya interaktiv kodlaşdırma köməkçiləri kimi gecikməyə həssas iş yükləri üçün.

**Ləqəblər**: `latency`, `fast`

---

#### 4. `sla-aware` / `sla` — gecikmə/xəta/xərc SLO uyğunluğu

Hər namizədi konfiqurasiya edilmiş SLO siyasətini nə dərəcədə ödədiyinə əsasən qiymətləndirir:

| Faktor         | Çəki | Formula                                                     |
| -------------- | ---- | ----------------------------------------------------------- |
| Gecikmə balı   | 35%  | `threshold / max(value, ε)`                                 |
| Xəta balı      | 35%  | `threshold / max(value, ε)`                                 |
| Sağlamlıq balı | 15%  | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN)           |
| Xərc balı      | 10%  | `threshold / max(value, ε)` və ya tərs normallaşdırılmış    |
| Sabitlik balı  | 5%   | gecikmənin standart kənarlaşmasının tərs normallaşdırılması |

`hardConstraints: true` olduqda namizədlər əvvəlcə **pozuntu balına**
(hər hansı SLO-nu nə qədər aşdıqlarına), sonra isə kompozit bala görə sıralanır. Əks halda yalnız
kompozit bal nəzərə alınır.

```ts
class SLAStrategyImpl implements RouterStrategy {
  readonly name = "sla-aware";
  readonly description =
    "Selects the provider most likely to satisfy latency, error-rate, and cost SLOs";

  select(pool, context) {
    // ... hər bir namizədi siyasətə görə qiymətləndirir: { targetP95Ms, maxErrorRate, maxCostPer1MTokens, hardConstraints }
  }
}
```

**SLA sahələri** (combo konfiqurasiyasında təyin edilir):

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

**İstifadə zamanı**: Ciddi gecikmə, xəta dərəcəsi və ya xərc büdcələri olan istehsal iş yükləri.

**Ləqəblər**: `sla-aware`, `sla`

---

#### 5. `lkgp` — son məlum yaxşı provayderə üstünlük

Əvvəlcə **son məlum yaxşı provayderi** (təyin edilibsə) sınayır, sonra isə
`rules` strategiyasına keçir. Sessiya yapışqanlığı üçün faydalıdır — söhbətdə
sonrakı sorğuları eyni provayder emal edir.

```ts
class LKGPStrategyImpl implements RouterStrategy {
  readonly name = "lkgp";
  readonly description = "Tries last known good provider first, then falls back to rules";

  select(pool, context) {
    if (context.lkgpEnabled === false) {
      return getStrategy("rules").select(pool, context);
    }

    if (context.lastKnownGoodProvider) {
      const candidates = pool.filter(
        (c) => c.provider === context.lastKnownGoodProvider && c.circuitBreakerState !== "OPEN"
      );
      if (candidates.length > 0) {
        return { provider: candidates[0].provider /* ... */ };
      }
    }

    // rules strategiyasına keçid
    return getStrategy("rules").select(pool, context);
  }
}
```

**İstifadə zamanı**: Eyni provayderin sonrakı sorğuları emal etməsini istədiyiniz çoxgedişli
söhbətlərdə (məsələn, keşləmə, kontekstin davamlılığı və ya qiymət ardıcıllığı üçün).

**Ləqəb**: `lkgp` (ləqəbi yoxdur)

---

#### 6. `nadir` — Nadir vasitəsilə sorğuya uyğun model seçimi

Yuxarıdakı hər bir strategiya namizədləri öz telemetriyasına görə sıralayır; onların heç biri
sorğunu oxumur. `nadir` son istifadəçi növbəsini və hovuzun model identifikatorlarını
[Nadir](https://getnadir.com)-ın qərar API-sinə (`POST /v1/bucket`) göndərir və modeli
Nadir-in həmin menyudan seçdiyi modelə yönləndirir (`simple` → imkanları təmin edən ən ucuz
model, `complex` → ən qabaqcıl model). Həmin modeli təqdim edən bağlantı hələ də `rules`
tərəfindən seçilir, buna görə kvota, sağlamlıq və xərc hansı hesabın istifadə ediləcəyini
müəyyənləşdirməyə davam edir.

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "nadir",
    "nadir": {
      "apiKey": "ndr_...",
      "baseUrl": "https://api.getnadir.com",
      "timeoutMs": 2000
    }
  }
}
```

`OMNIROUTE_NADIR_API_KEY` və `OMNIROUTE_NADIR_BASE_URL` bu iki sətir üçün mühit dəyişəni
ehtiyat variantlarıdır. `baseUrl` yalnız öz hostinqinizdə yerləşdirilən Nadir üçün tələb olunur
(sondakı `/v1` qəbul edilir). Açar olmadan edilən çağırışlar IP üzrə tezlik məhdudiyyəti tətbiq
olunan Nadir-in anonim səviyyəsinə yönəlir. Açarla
([buradan yaradın](https://app.getnadir.com/dashboard/api-keys)) hər bir qərar Nadir
idarə panelinizdə qeyd olunur. Tam quraşdırma və yoxlama:
[getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

Sistemdən çıxan məlumatlar: son istifadəçi mesajının mətni (ilk 16k simvol), namizəd
modellərin identifikatorları və `source: "omniroute"` kanal teqi. Sistem sorğusu, tarixçə,
alətlər və ya başlıqlar göndərilmir.

Uğursuzluq davranışı fail-open-dur: vaxt aşımı (standart olaraq 2000 ms), 2xx olmayan cavab,
çatılmayan host, düzgün formatlaşdırılmamış cavab və ya hovuzdan kənar seçim `rules`
qərarına çevrilir və səbəb `NadirStrategy: fallback (…)` prefiksi ilə başlayır. Uğursuz
çağırışdan sonra strategiya 30 saniyə ərzində şəbəkəni keçib atır; beləliklə, kəsinti hər
sorğu üçün bir dəfə deyil, 30 saniyədə bir vaxt aşımına səbəb olur. Marşrutlaşdırma hadisələri
yalnız seçimi faktiki olaraq Nadir etdikdə `strategy: "nadir"` bildirir.

**İstifadə zamanı**: Model səviyyələrini əhatə edən hovuzda (kiçik, orta və ən qabaqcıl model)
müxtəlif çətinlikli trafik olduqda və həmişə ən qabaqcıl modeldən istifadə etmək azaltmaq
istədiyiniz xərc olduqda.

**Ləqəb**: `nadir` (ləqəbi yoxdur)

---

#### 7. `decision` — qoşula bilən qərarverici modeli seçir

`decision` hansı modelin sorğuya uyğun olduğunu **qərarvericidən** soruşur, sonra hovuzu həmin
modelə qədər daraldır və bağlantını seçməyi `rules`-a həvalə edir (kvota, sağlamlıq və xərc
hələ də hesabı seçir). Qərarverici combo-nun qərar blokunda təyin edilir — marşrutlaşdırma
parametrləri `config`-in yuxarı səviyyəsində olduqda `config.decision` (idarə panelinin
yazdığı forma) və ya `config.auto.routerStrategy` ilə yanaşı `config.auto.decision` daxilində:

| `decider`     | Kim cavab verir                                                                                                                 | Tələblər                                           |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`), standart model `jev-latest`                                  | `typesafe` bağlantısı və ya mühit açarı            |
| `http`        | `baseUrl` ünvanındakı öz decider-iniz: `wire: "systemone"` (`{baseUrl}/v1/systemone`) və ya `"openai-chat"` (çat tamamlamaları) | `baseUrl` + `model`; açar ixtiyaridir              |
| `combo-model` | proses daxilində fusion judge kimi çağırılan provayder modellərinizdən biri                                                     | `provider/model` formatında `model` (combo yoxdur) |

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "decision",
    "decision": {
      "decider": "http",
      "baseUrl": "https://decider.example.com",
      "wire": "openai-chat",
      "model": "qwen-small",
      "connectionId": "<stored connection id>",
      "timeoutMs": 2000,
      "minConfidence": 0.6,
      "descriptions": { "gpt-4o-mini": "Quick drafts and short answers" }
    }
  }
}
```

Sahələr (saxlanılarkən və yenidən sorğu zamanı ciddi sxemlə yoxlanılır):

- `decider` — `systemone`, `http` və ya `combo-model`.
- `model` — TypeSafe modeli, URL-nizdəki qərar modeli və ya combo-model çağırışının
  `provider/model` dəyəri (200 simvoldan çox olmamalıdır).
- `baseUrl` — yalnız `http` üçün: etimadnamələr, sorğu və ya fraqment olmadan, uzunluğu 500 simvola qədər olan
  `http(s)` URL-i. Bu OmniRoute-a (loopback + `PORT`) yönələn URL rədd edilir.
- `wire` — yalnız `http` üçün: `systemone` (standart) və ya `openai-chat`.
- `connectionId` — açarı istifadə olunan saxlanılmış bağlantı (yalnız çağıran API
  açarının icazə verilən bağlantıları daxilində). Bu olmadıqda, `systemone` `typesafe` bağlantısını oxuyur və
  hər bir şəbəkə decider-i `OMNIROUTE_DECISION_API_KEY` dəyərinə keçir. `apiKey` sahəsi yoxdur:
  combo daxilində açar heç vaxt saxlanılmır.
- `timeoutMs` — tam ədəd, 100–5000 aralığında, standart dəyər 2000.
- `minConfidence` — 0–1 aralığında; daha aşağı etimadlı cavab `rules` seçiminə keçir (etimad bildirməyən decider 0 hesab olunur).
- `descriptions` — 50-yə qədər qeyd (açar 300-ə qədər, mətn 1000 simvola qədər), model identifikatoru və ya
  `provider/model` üzrə indekslənir; təyin edilməmiş qeydlər üçün yaradılmış xərc-reytinq təsviri istifadə olunur.

**Bayraq.** `COMBO_DECISION_ROUTER_ENABLED` (standart dəyər `false`) bütün decider-ləri aktivləşdirir və ya deaktiv edir. Deaktiv olduğu müddətdə
`decision` combo-sı heç bir etimadnamə oxumur, çağırış etmir və `rules` ilə marşrutlaşdırır; jurnalda
`fallback (disabled)` yazılır. Yalnız saxlanılmış açar onu heç vaxt aktivləşdirmir. `decision` bloku olmayan combo-lara
ümumiyyətlə təsir edilmir.

**Qutudan kənara çıxanlar.** Yalnız son istifadəçi mesajının mətni (8000 simvola qədər;
çat/Claude `messages` və ya Responses `input`) və təsvirləri ilə model identifikatorlarının siyahısı göndərilir. Sistem göstərişi, Responses `instructions`, alətlər, tarixçə, başlıqlar və ya hesab məlumatları heç vaxt göndərilmir. Şəbəkə çağırışları provayderin xaricə çıxış qoruyucusundan keçir; yenidən cəhd, yönləndirmə yoxdur və cavab 64 KB ilə məhdudlaşdırılır. `combo-model` çağırışı axınsız, alətsiz, `temperature: 0` ilə və 256 token büdcəsi ilə həyata keçirilir; qərar çağırışı daxilində başladılan qərar rədd edilir.

**Xəta davranışı** fail-open prinsipinə əsaslanır: hər hansı xəta `rules` qərarı ilə nəticələnir və səbəb
`decision(<decider>): fallback (<reason>)` formasında göstərilir; burada `<reason>` aşağıdakılardan biri olur:
`disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`,
`invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion`,
`low_confidence`, `single_option` və ya `no_user_text`. Vaxt aşımı, HTTP xətası və ya şəbəkə xətasından sonra endpoint 30 saniyə ərzində ötürülür. Uğurlu seçim
`decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)` formasında göstərilir. Heç bir URL, açar, göstəriş və ya yuxarı axın gövdəsi jurnala düşmür.

Router strategiyası `decision` olduqda combo qurucusu bu sahələri göstərir; yaradılmış təsvirlər yer tutucular kimi istifadə olunur və saxlanılmamış parametrlərlə bir dəfə
`POST /api/combos/decision-preview` çağıran **Test decision** düyməsi təqdim edilir (eyni bayraq tətbiq olunur).

**Nə zaman istifadə etməli**: Nadir tərəfindən deyil, seçdiyiniz klassifikatorun hər sorğu üçün səviyyəni müəyyən etməsini istədiyiniz müxtəlif çətinlikli trafikdə.

**Alias**: `decision` (alias yoxdur)

---

### Fərdi router strategiyaları

İctimai API vasitəsilə öz `RouterStrategy` tətbiqinizi qeydiyyatdan keçirə bilərsiniz:

```ts
import {
  registerStrategy,
  type RouterStrategy,
} from "@omniroute/open-sse/services/autoCombo/routerStrategy";

class MyCustomStrategy implements RouterStrategy {
  readonly name = "my-custom";
  readonly description = "My custom routing strategy";

  select(pool, context) {
    // Burada marşrutlaşdırma məntiqinizi yazın
    return {
      provider: pool[0].provider,
      model: pool[0].model,
      strategy: this.name,
      reason: "MyCustomStrategy: ...",
      candidatesConsidered: pool.length,
      finalScore: 1.0,
    };
  }
}

registerStrategy("my-custom", new MyCustomStrategy());
```

Sonra ondan istifadə edin:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### Router strategiyasının seçilməsi üzrə təlimat

| İstifadə halı               | Strategiya  | Səbəb                                             |
| --------------------------- | ----------- | ------------------------------------------------- |
| Balanslaşdırılmış iş yükü   | `rules`     | Standart — bütün amilləri nəzərə alır             |
| Xərci minimuma endirmək     | `cost`      | Həmişə ən ucuzunu seçir                           |
| Gecikməni minimuma endirmək | `latency`   | Etibarlı provayderlər arasında ən sürətlini seçir |
| Ciddi SLO-lar               | `sla-aware` | p95/xəta/xərc hədlərinə görə filtrdən keçir       |
| Çoxdövrəli çat              | `lkgp`      | Sessiya sabitliyi                                 |
| Müxtəlif çətinlik           | `nadir`     | Sorğuya görə model səviyyəsini seçir              |
| Öz klassifikatorunuz        | `decision`  | Decider-iniz modeli seçir                         |

SLA-aware sahələri:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

## Tapşırığa uyğunluq

30-dan çox model 6 tapşırıq növü (`coding`, `review`, `planning`, `analysis`, `debugging`, `documentation`) üzrə qiymətləndirilib. Joker simvol nümunələrini dəstəkləyir (məsələn, `*-coder` → yüksək kodlaşdırma balı).

## Auto Variants Recap

`AutoVariant` in `autoPrefix.ts` **7 dəyər** (`coding`, `fast`, `cheap`, `offline`,
`smart`, `lkgp`, `chaos`) elan edir. `parseAutoPrefix()` tərəfindən
`variant: undefined` kimi emal olunan yalın `auto` və iki düz tier örtüyü
`auto/subscription` və `auto/thrifty` (`builtinCatalog.ts` daxilindəki
`FLAT_TIER_OVERLAY_IDS`) ilə birlikdə **10 düz model ID-si** mövcuddur:

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`,
`auto/chaos`, `auto/subscription`, `auto/thrifty`

Bunlardan əlavə, `auto/<category>[:<tier>]` kompozisiyaları, model ailəsi ID-ləri (məsələn,
`auto/claude-opus`) və `builtinCatalog.ts` daxilindəki `auto/best-*` / `auto/pro-*` ləqəbləri
də həll olunur.

## Səviyyələrin Auto-Combo-ya uyğunluğu

16 amilli qiymətləndirmə funksiyası (`open-sse/services/autoCombo/scoring.ts`) səviyyə
üzvlüyünü iki siqnal kimi nəzərə alır: `tierPriority` (0.0476) və `tierAffinity` (0.0476). Tam
`DEFAULT_WEIGHTS` dəsti üçün yuxarıdakı kanonik [qiymətləndirmə amilləri cədvəlinə](#how-it-works-persisted-auto-combos) baxın — hər paket üzrə əvəzləmələr (ship-fast/cost-saver/quality-first/
offline-friendly) "Hər paket üçün çəki profilləri" cədvəlində göstərilib.

Təkcə səviyyə **Tier 1**-in birinci olmasını təmin etmir — əgər **Tier 1** gecikməsi yüksəkdirsə və ya
xərc-keyfiyyət nisbəti optimal deyilsə, **Tier 2** üstün gəlir. Səviyyə sıralamasını məcburi etmək üçün
`priority` kombinasiya strategiyasından istifadə edin və provayderləri səviyyələrə görə düzün.

**Tier 1**-ə (abunəlik) güclü üstünlük vermək üçün `tierPriority` çəkisini artırın:

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

Səviyyə tərifləri və provayder təsnifatı üçün [`docs/guides/TIERS.md`](../guides/TIERS.md) sənədinə baxın.

## Testlər və əhatə

### Deterministik marşrutlaşdırma-qərarı matrisi (`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts` real combo pipeline vasitəsilə, mock edilmiş upstream ilə başdan-başa əhatə etdiyi ictimai strategiyaların marşrutlaşdırma **qərarını** sübut edir.

Əhatə dairəsinə daxildir:

- 22 ictimai `ROUTING_STRATEGY_VALUES` strategiyasından 18-i (ordered, weighted, cost, context,
  fusion, …); `quota-weighted`, `cache-optimized`, `pipeline` və `jev` matris tərəfindən yoxlanılmır və
  öz unit test-lərinə əsaslanır.
- `quota-share` (daxili) başdan-başa: real `selectQuotaShareTarget` seam-i
  (`registerQuotaFetcher` / `setLKGP` /
  `__setHeadroomSaturationFetcherForTests`) vasitəsilə DRR ədalətliliyi + saturation prioritetinin azaldılması.
- Bütün hədəf sayları üzrə `context-relay` universal-handoff əhatəsi.

Bu suite CI-də (`test:integration` job) `--test-concurrency=1` və
`--test-force-exit` seçimləri ilə işləyir; buna görə deterministikdir və canlı credential-lar tələb etmir.

### Nəzarətli canlı smoke testləri (CI-DƏ DEYİL — real provider-lər)

| Əmr                                    | Nə edir                                                                                                           |
| :------------------------------------- | :---------------------------------------------------------------------------------------------------------------- |
| `npm run test:combo:live`              | `RUN_COMBO_LIVE=1` ilə prosesdaxili real marşrutlaşdırmanı icra edir; canlı OmniRoute DB-nin snapshot-ını yaradır |
| `npm run test:combo:live:vps`          | Canlı OmniRoute serverinə HTTP çağırışları edir (`COMBO_LIVE_BASE_URL` təyin edin)                                |
| `npm run test:combo:live:vps:failover` | Eyni əməliyyatı qəsdən yaradılmış failover ssenariləri ilə həyata keçirir                                         |

Bu smoke testləri real wire yolunu (combo → provider → completion) yoxlayır. Onlar
canlı credential-lar və VPS girişi tələb etdiyinə görə qəsdən CI-dan çıxarılıb.

---

## Fayllar

| Fayl                                                      | Məqsəd                                                                                                                     |
| :-------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------- |
| `open-sse/services/autoCombo/scoring.ts`                  | 16 faktorlu qol funksiyası, `DEFAULT_WEIGHTS`, hovuz norması                                                               |
| `open-sse/services/autoCombo/taskFitness.ts`              | Model × tapşırığı fitness axtarışı                                                                                         |
| `open-sse/services/autoCombo/engine.ts`                   | Seçim məntiqi, quldur, büdcə qapağı                                                                                        |
| `open-sse/services/autoCombo/selfHealing.ts`              | İstisna, zondlar, insident rejimi                                                                                          |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 çəki profili (göndərmə sürəti, xərclərə qənaət, keyfiyyət birinci, oflayn dostluq, ilk növbədə etibarlılıq, xaos rejimi) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | `auto/` prefiksi parser + 6 variantları                                                                                    |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Canlı bağlantılardan yaddaşda `AutoComboConfig` qurur                                                                      |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Provayder reyestrini lağa qoymaq üçün test çəngəl                                                                          |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22 strategiya)                                                                                  |
| `src/sse/handlers/chat.ts`                                | İnteqrasiya: avtomatik prefiks qısaqapanma                                                                                 |
