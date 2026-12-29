# Compression Engines (Azərbaycan dili)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_ENGINES.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_ENGINES.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_ENGINES.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_ENGINES.md)

---

OmniRoute sıxışdırması mühərrik müqavilələri əsasında qurulub. Rejim birbaşa bir mühərriki
(`caveman` və ya `rtk`) və ya bir neçə mühərriki ardıcıllıqla icra edən deterministik yığılmış konveyeri işlədə bilər.

## Rejimlər

| Rejim        | Mühərrik yolu                                                                          | Nəzərdə tutulan giriş                            |
| ------------ | -------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `off`        | yoxdur                                                                                 | Sorğunun dəqiq qorunması                         |
| `lite`       | Caveman lite köməkçiləri                                                               | Aşağı riskli, daim aktiv təmizləmə               |
| `standard`   | Caveman                                                                                | Təbii dildəki sorğunun yığcamlaşdırılması        |
| `aggressive` | Caveman + tarix/alət xülasələşdiriciləri                                               | Uzun söhbət sessiyaları                          |
| `ultra`      | Caveman + ixtisar köməkçiləri                                                          | Kontekst limiti bərpası                          |
| `rtk`        | RTK                                                                                    | Terminal, qabıq, qurma, test və git çıxışı       |
| `omniglyph`  | OmniGlyph                                                                              | Doğma provayder xəttində təsvir kimi kontekst    |
| `stacked`    | Konveyer. Sorğunun standartı `session-dedup -> lite`-dır. `rtk -> caveman` seçimlidir. | Qarışıq alət jurnalları və mətn, maksimum qənaət |

### OmniGlyph sıxılma profilləri

`omniglyph` mühərriki (`omniglyph` paketi, 1.4.0+) adlı semantik profili qəbul edir; bu profil
sıxılma parametrlərində `omniglyph.profile` vasitəsilə qlobal olaraq və ya yığılmış
konveyerin addım konfiqurasiyası vasitəsilə hər addım üçün təyin edilir:

| Profil        | Sərhəd                                                                                                                   |
| ------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `aggressive`  | Standart. Dərc olunmuş ölçmə nəticələrinin əsaslandığı siyasət — sistem, alət sənədləri və sıx tarix təsvirlərə çevrilir |
| `balanced`    | Aktiv vəziyyəti doğma formada saxlayır, son 8 gedişi qoruyur, daha köhnə bağlanmış tarixçəni yığcamlaşdırır              |
| `coding-safe` | Səlahiyyətləri, alət sxemlərini və aktiv alət çıxışını doğma formada saxlayır, son 12 gedişi qoruyur                     |
| `passthrough` | Çevirmədən yönləndirir; mühərrik ötürülür                                                                                |

Profil **aşağı hədd deyil, yuxarı həddir**: paketdəki `mergeCompressionProfileOptions`
çağıranın profilin bağladığı itkili zolağı əvəzləməklə yenidən açmasına icazə vermir, buna görə
hər addım üzrə `preserveSystemPrompt: false` parametri `coding-safe` altında sistem
sıxılmasını yenidən aktivləşdirə bilməz.

Bu kod bazasında aparılan ölçmələrə görə: `coding-safe` və `balanced` `minCompressChars`
dəyərini maksimuma qaldırır və sistemi, alət sxemlərini və alət nəticələrini doğma formada
saxlayır; buna görə hələ tarixçə toplamamış sessiya `below_min_chars` mərhələsində dayanır və
mühərrik heç nəyi çevirmir. Məhz buna görə standart olaraq ən təhlükəsiz profil deyil,
`aggressive` istifadə olunur.

Paket öz model əhatə dairəsini və profilini mühit konfiqurasiyasından müəyyən edir.
OmniRoute qərarı heç vaxt həvalə etmir: adapter model keçidini paketin ən məhdudlaşdırıcı
əhatə dairəsinə sabitləyir, buna görə host mühitinin parametrləri icazə siyahısını yalnız
daralda bilər, onu heç vaxt OmniRoute-un ölçülmüş nəticələrindən kənara genişləndirə bilməz.

## Mühərrik reyestri

Reyestr `open-sse/services/compression/engines/registry.ts` yaşayır. Mühərriklər ortaq müqaviləni ifşa edir:

- `id`: `caveman` və ya `rtk` kimi sabit mühərrik id
- `apply(text, config)`: yığılmış boru kəmərləri tərəfindən istifadə edilən köhnə icra yolu
- `compress(input, config)`: mətn + statistikasını qaytaran əsas icra yolu
- `getConfigSchema()`: etibarlı konfiqurasiyanın JSON-Sxema kimi formasını qaytarır
- `validateConfig(config)`: `{ valid, errors[] }` qaytarır

Qeydiyyat qəbul etməzdən əvvəl `assertValidEngine()` və `validateConfig(defaultConfig)` çağıran `registerCompressionEngine(engine)` (və ya qabaqcıl hallar üçün `registerEngine` ) istifadə edir. Mühərriki iş vaxtında çıxarmaq üçün `unregisterCompressionEngine(id)` istifadə edin.

`strategySelector.ts` sıxılmadan əvvəl quraşdırılmış mühərrikləri qeyd edir. Bu, önizləmə, iş vaxtının sıxılması, yığılmış rejim, testlər və gələcək mühərriklərə eyni icra yolundan istifadə etməyə imkan verir.

### MCP təsviri sıxılma (əlaqəli)

Ayrı bir reyestr MCP alətinin təsviri metadatasını reyestr səviyyəsində — sıxışdırır, bax `open-sse/mcp-server/descriptionCompressor.ts` və [MCP-SERVER.md](../frameworks/MCP-SERVER.md). O, Caveman qaydalarını təkrar istifadə edir, lakin faydalı yükləri tələb etmir, alət metadatasında işləyir.

### Əlavə quraşdırılmış mühərriklər

Caveman, RTK və LLMLingua-2 dan başqa, reyestr bir neçə ixtisaslaşdırılmış itkisiz/struktur mühərrikləri (yığılmış boru kəmərləri, oyun meydançası və sınaqlar tərəfindən istifadə olunur) göndərir:

| Mühərrik        | İd               | Nə edir                                                                                                                                                                              |
| --------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| CCR             | `ccr`            | Content-Compress-Retrieve (H4): böyük bitişik mətn bloklarını məzmun ünvanlı istinadlarla əvəz edir, beləliklə, repeated/large blokları bir dəfə göndərilir və sonra istinad edilir. |
| baş boşluğu     | `headroom`       | SmartCrusher (H3 + N5): homojen JSON massivinin faydalı yüklərinin sütunlu `[N rows]` formasına itkisiz cədvəl şəklində sıxlaşdırılması.                                             |
| ionlaşdırıcı    | `ionizer`        | çox böyük homojen bloklar üçün Head/middle/tail sıra seçmə, CCR məzmun ünvanlı arayış kimi örtülmüş ortanı saxlayır.                                                                 |
| sessiya-deup    | `session-dedup`  | Məzmun ünvanlı çarpaz növbəli təkmilləşdirmə (TokenMizer-dən ilhamlanmış): eyni sessiyanın əvvəlki növbələrində artıq görünən mətni silir.                                           |
| oxu həyat dövrü | `read-lifecycle` | Daxil olun, defolt deaktiv. Daha sonra Read/Write eyni yola toxunduqda Oxu aləti-nəticəsini qısa stuba yığır. İtkili və semantik: daha əvvəl göndərilmiş bir mesajı yenidən yazır.   |

**CCR retrieve-protocol təlimatı (#8033):** CCR sorğuda ilk dəfə ≥ 1 blokunu əvəz etdikdə, mühərrik zəng edənə marker → alət müqaviləsini öyrədən tək, idempotent `system` mesajını ( `[CCR protocol]` sentinel ilə aparır) əvvəldən hazırlayır: `[CCR retrieve hash=<24hex> chars=N]` markeri nə deməkdir, heş sözbəsöz kopyalanmalıdır (bütün 24 hexlock simvolu səhv səbəb ola bilər" tapılmadı" səhvləri) və — markerinin `[dedup:ref sha=...]` alətə zəng etmək" deyil, "tarixə nəzər salmaq" mənasını verir. Qeyd enjekte edilir** yalnız zəng edənin elan etdiyi `tools[]` həqiqətən `omniroute_ccr_retrieve` çata biləcəyini sübut etdikdə** (`callerSupportsCcrRetrieve()` in `open-sse/services/compression/engines/ccr/protocolInstruction.ts`) — sadə OpenAI-a uyğun gələn zəng edən, bu aləti olmayan heç vaxt çata bilmədiyi bir şeyə zəng etmək üçün göstəriş almır. Idempotency inyeksiyadan əvvəl gözətçi üçün mesaj tarixçəsini skan etməklə tətbiq edilir, beləliklə, çoxdövrəli sorğular (əvvəlki mesajları təkrarlayan) qeydi hər növbəyə bir dəfə yığmaz.

### Uyğunluq

`compressToolResults` addım parametri defolt olaraq deaktivdir. Bu itkili seçim yalnız mətndən ibarət olan OpenAI söhbəti və Anthropic alətinin mətnlə ən son istifadəçi növbəsinə qarşı ən azı 1000 simvoldan ibarət nəticələrini qiymətləndirir. O, səhvlər kimi qeyd edilmiş nəticələri və mənbə kodu kimi görünən çıxışı saxlayır. Boş sətirlər, Markdown başlıqları, daxili kod, hasarlanmış kod blokları və nömrələr, yollar, URLs, xəta prefiksləri, yığın çərçivələri və ya `key=value` cütləri olan sətirlər simvol büdcəsindən kənarda saxlanılır.

## Mağara adamı

Caveman rejimi normal nəsrin semantik kondensasiyasına diqqət yetirir:

- hasarlanmış kod bloklarını, URLs, JSON, yolları və strukturlaşdırılmış məlumatları qoruyur; hasarsız çoxsətirli kod yalnız sətirlərinin böyük əksəriyyəti koda bənzədikdə qorunur (`caveman.ts:241`)
- doldurucu, hedcinq, təkrar kontekst və ətraflı birləşdirici ifadələri silir
- `open-sse/services/compression/rules/` da dildən xəbərdar olan fayl qaydaları paketlərini dəstəkləyir
- köhnə `standard`, `aggressive` və `ultra` rejimləri vasitəsilə əlçatan olaraq qalır

Tablosunun səthi `Dashboard -> Context & Cache -> Caveman`.

Caveman upstream `~75%` daha az çıxış tokeni, `22-87%` diapazonu olan etalonlarda `65%` orta çıxış qənaəti və `~46%` giriş-sıxılma aləti haqqında məlumat verir. OmniRoute yığılmış prompt/context qənaətlərini sənədləşdirərkən Caveman giriş tərəfindəki nömrədən istifadə edir; Caveman çıxış rejimi ayrıca cavab-davranış xüsusiyyəti olaraq qalır.

## RTK

RTK rejimi əmr və alət çıxışına diqqət yetirir:

- `git status`, `git branch`, `git diff`, Vitest/Jest/Pytest, Cargo/Go testləri, TypeScript/Vite/Webpack qurmaları, ESLint, npm audit/installs, Docker logs, shell `find`/`grep`, stack traces və generic logs kimi çıxış siniflərini aşkar edir
- `open-sse/services/compression/engines/rtk/filters/` -dən daxili JSON filtrlərini tətbiq edir (hesab üçün `ls open-sse/services/compression/engines/rtk/filters/*.json | wc -l` işə salın)
- RTK tipli deklarativ boru kəmərini dəstəkləyir: ANSI soyulması, dəyişdirilməsi, uyğun çıxış qısaqapanması, strip/keep xətləri, hər sətirdə kəsilmə, head/tail/max-line kəsilməsi və boş geri qaytarma
- `.rtk/filters.json` -da güvən qapalı layihə filtrlərini və `DATA_DIR/rtk/filters.json`-də qlobal filtrləri dəstəkləyir
- zolaqlar ANSI ardıcıllığı, irəliləyiş səs-küyü, təkrarlanan xətlər və faydasız qazan lövhəsi
- təsirli uğursuzluqları, xəbərdarlıqları, xülasələri, dəyişdirilmiş faylları və quyruq kontekstini qoruyur
- xətt mərhələləri vasitəsilə nəticə xətlərini (`VET_OK`, `exit code 0`, `SUCCESS`, öz `[rtk:...]` markerlərini) qoruyur: əvvəllər yalnız `error`/`fail` stil diaqnostikası qorunurdu, ona görə də bir `warning:` xəttinə uyğun gələn daxiletmə siyahısı qaçışın keçdiyini göstərən yeganə sübutu sildi.
- filtrin sətir silmə mərhələlərini (`includePatterns` / `dropPatterns` / `collapsePatterns`) yalnız əmr təsdiq edildikdə (detektorun etimadı `>= 0.5` və ya filtrin öz əmr nümunəsi uyğun gəlir) icra edir, çünki filtr seçimi də məzmun regexlərinə qayıdır və bir məzmun hiti `0.25` etimaddır: iki uyğun `git-branch` `* bullet` `cat README.md` geri qayıdırzqzq
- hər bir fayl üçün bir neçə faylı birləşdirən alət nəticəsini (`--- path ---`, `=== path ===`, `<file path=...>`) elides edir, beləliklə ortadakı fayllar bir bütöv head/tail kəsilməsinin arxasında yox olmaq əvəzinə başlıqlarını və məzmununu saxlayır
- isteğe bağlı olaraq təsdiqlənmiş idarəetmə marşrutları vasitəsilə recovery/debugging üçün redaktə edilmiş xam məhsulu saxlaya bilər

Tablosunun səthi `Dashboard -> Context & Cache -> RTK`.

Fərdi filtrlər üçün əməliyyat təfərrüatları, etibar, doğrulama və xammalın bərpası [`RTK_COMPRESSION.md`](./RTK_COMPRESSION.md) -da canlıdır.

RTK upstream, əmr-çıxış sıxışdırması üçün `60-90%` qənaətini bildirir. Onun README nümunəsi `~118,000` tokenlərindən `~23,900` və ya `79.7%` saxlanmasına gedən 30 dəqiqəlik Claude Kod sessiyasını göstərir.

## LLMLingua-2 (Semantik Budama)

LLMLingua-2 rejimi həyata keçirir** semantik işarə budaması** Qayda əsaslı Caveman və RTK mühərriklərini tamamlayan kiçik ONNX token klassifikatorundan istifadə edərək nəsrdə:

- yalnız sistem olmayan mesajlarda nəsri sıxışdırır; hasarlanmış kod blokları və digər qorunan konstruksiyalar heç vaxt dəyişdirilmir
- `@atjsh/llmlingua-2` backendini (ONNX via `@huggingface/transformers`) işçi ipdə işlədir, buna görə də model nəticəsi sorğu hadisəsi dövrəsini heç vaxt bloklamır.
- edir** yığıla bilən** (`stackPriority` 35): yığılmış boru kəmərində o, struktur mühərriklərdən (CCR, session-dedup, headroom, Caveman) sonra, lakin `ultra` əvvəl işləyir, çünki semantik budama artıq struktur olaraq sıxılmış mətn — məsələn, `rtk -> caveman -> llmlingua` üzərində ən effektivdir.
- **hər hansı bir səhvdə uğursuz açılır** (isteğe bağlı deps, işçi kürü, model yükü, nəticə və ya vaxt aşımı yoxdur) → orijinal mətn dəyişdirilmədən qaytarılır, heç vaxt xəta yoxdur

Mühərrik yeri: `open-sse/services/compression/engines/llmlingua/`. Tablosunun səthi `Dashboard -> Context & Cache -> LLMLingua`.

### Modellər

Standart modeldir**TinyBERT** (`atjsh/llmlingua-2-js-tinybert-meetingbank`, ~ 57 MB, sürətli). Daha yüksək dəqiqlik** BERT bazası** model (`Arcoldd/llmlingua4j-bert-base-onnx`, ~ 710 MB) mühərrik konfiqurasiyası `model` sahəsi vasitəsilə mövcuddur. `@huggingface/transformers` seçilmiş modeli tənbəlliklə HuggingFace Hub-dan ilk zəngdə `${DATA_DIR}/models/llmlingua` -a endirir (`modelStore.ts`); `modelPath` konfiqurasiyasının ləğvi onu yerli nüsxədə göstərir (oflayn / hava boşluqlu quraşdırmalar).

### Könüllü asılılıqlar və tələb üzrə quraşdırma

Prunable LLMLingua runtime peer stack edir** isteğe bağlıdır** . İki paket `package.json` -də `optionalDependencies` olaraq elan edilir və saxlanılır** xarici** istehsal quruluşuna görə (`scripts/build/prepublish.ts` onları birləşdirmir):

| Paket                | Versiya (pin) | Qeydlər                                          |
| -------------------- | ------------- | ------------------------------------------------ |
| `@atjsh/llmlingua-2` | `2.0.5`       | Giriş paketi; digərlərini həmyaşıdları elan edir |
| `js-tiktoken`        | `^1.0.20`     | Tokenizer                                        |

`@huggingface/transformers` `^4.2.0` -də bərkidilir (yerli daxiletmə yolu ilə paylaşılır və həmçinin müstəqil paketdə izlənilir); `@atjsh/llmlingua-2@2.0.5` `"^3.5.2 || ^4.0.0"` ilə həmyaşıddır, ona görə də həm Transformers.js v3, həm də v4 dəstəklənir. 2.0.4-dən bəri, `@atjsh/llmlingua-2` artıq `@tensorflow/tfjs` tələb etmir, bu da ən böyük tək iştirakçını (TensorFlow.js) SLM yığınından çıxardı. Yalnız yuxarıdakı iki paket prunable SLM həmyaşıdlarıdır. Standart `npm install` (dev) isteğe bağlı asılılıqlar buraxılmadığı təqdirdə isteğe bağlı yığını avtomatik quraşdırır.

**Niyə tələb üzrə:** npm tərəfindən nəşr olunan paket, müstəqil paket və Docker təsvir gəmisi** olmadan** bu deps incə qalmaq üçün. Onlar olmadıqda, işçinin asılılıq qapısı ( `worker.ts`-də `@atjsh/llmlingua-2` həll zondu) uğursuz olur və mühərrik** uğursuz-səssiz açılır** — seçilməsi LLMLingua qeyri-op olur (mətn dəyişdirilmədən qaytarılır, xəta qeydə alınmır). Onu budanmış mühitdə aktivləşdirmək üçün əlavə yığını quraşdırın:

```bash
# pin to the versions declared in package.json optionalDependencies
npm install @atjsh/llmlingua-2@2.0.5 js-tiktoken
```

`@tensorflow/tfjs` silinməsi (2.0.4 +) əvvəllər dominant olan ~ 800 MB töhfəçini — aradan qaldırır, qalan iz transformers.js + onnxruntime-node işləmə müddətləri, üstəgəl TinyBERT modeli (~ 57 MB) atpm vasitəsilə endirilməmişdir.

Ətraf mühitə görə:

- **Dev / `npm install`** `--omit=optional` (və ya `--no-optional`) keçmədiyiniz halda — avtomatik olaraq quraşdırılır. Fəaliyyətə ehtiyac yoxdur.
- **Qlobal npm (`npm i -g omniroute`) / müstəqil** — quraşdırılmış paket qovluğunda yuxarıdakı quraşdırma əmrini işlədin və ya isteğe bağlı depsləri buraxmadan yenidən quraşdırın.
- **Docker** — əldə edilmiş şəkil qatına quraşdırma əmrini əlavə edin; nəşr olunan təsvir dizayn baxımından incədir.
- **VPS (PM2)** — tətbiqin `node_modules` ə quraşdırın, sonra prosesi yenidən başladın ki, işçi qapını yenidən yoxlasın.
- **Next.js müstəqil (`npm run build` → `.build/next/standalone/server.js`)** . Komanda yerli asılılıqları yoxlayır, Next.js qurur, sonra qurma müvəffəqiyyətli olduqdan sonra `scripts/build/colocate-standalone.mjs` işə salır. Kolokasiya skripti işçini esbuild ilə birləşdirir və Next.js izi onları buraxdığı üçün onun isteğe bağlı asılılıqlarını müstəqil ağaca köçürür. Yerləşdirmə idempotentdir və asılılıqlar olmadıqda mühərrik açılmır.

**Aktiv olduğunu yoxlayın:** LLMLingua seçildikdə, real nəsr əslində kiçilir (mühərrik uğursuz açılışı dayandırır) və ilk sorğu modelin `${DATA_DIR}/models/llmlingua`-ə endirilməsini tetikler. Qapı qəsdən yalnız `@atjsh/llmlingua-2` — yoxlayır, digər həmyaşıdlar yalnız ESM-dir və `require.resolve` mövcud — olduqda belə onlara atır, beləliklə, `import()` vaxtında hər hansı həmyaşıd həqiqətən itkin olarsa, işçi hələ də uğursuz açılır.

## Ard-arda düzülmüş konveyerlər

Ard-arda düzülmüş rejim konveyer addımlarını sıra ilə icra edir. Standart ardıcıllıq belədir:

```txt
rtk -> caveman
```

Bu rejimi əmrlərin çıxışını insan və ya köməkçi tərəfindən yazılmış mətnlə birləşdirən sorğuların olduğu kodlaşdırma agenti sessiyaları üçün istifadə edin. Əvvəlcə RTK səs-küylü alət jurnallarını azaldır, sonra Caveman qalan təbii dili sıxır.

Konveyer addımları sıxılma parametrlərində `stackedPipeline` ilə və ya sıxılma kombinasiyaları vasitəsilə konfiqurasiya edilir.

Hər iki mühərrik eyni uyğun məlumat yükünü azaltdıqda qənaət kumulyativ olur:

```txt
birləşdirilmiş = 1 - (1 - RTK qənaəti) * (1 - Caveman giriş qənaəti)
orta           = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
diapazon        = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## MCP əlçatanlıq ağacı filtri

MCP əlçatanlıq ağacının ağıllı filtri sorğularda və ya kontekstdə deyil, MCP **alət nəticələrində** işləyən icradan sonrakı sıxılma qatıdır. O, Playwright, computer-use və brauzer avtomatlaşdırması üçün MCP serverləri kimi alətlərin qaytardığı çoxhəcmli əlçatanlıq ağacı və brauzer anlıq görüntü məlumatlarını hədəfləyir.

### Nə edir

1. **Səs-küyün təmizlənməsi** — boş ümumi/mətn qeydlərini (`- generic:`, `- text: ""`) silir
2. **Qonşu elementlərin yığılması** — ≥ `collapseThreshold` (standart olaraq 30) ardıcıl sətir struktur baxımından təkrarlandıqda, onları ilk `collapseKeepHead` (standart olaraq 10) sətirə + say xülasəsinə + son `collapseKeepTail` (standart olaraq 5) sətirə yığır
3. **İstinadların qorunması** — Playwright/computer-use üçün tələb olunan `[ref=eXX]` lövbərlərinə heç vaxt toxunulmur
4. **Sərt kəsilmə** — yığılmadan sonra mətn hələ də `maxTextChars` (standart olaraq 50,000) həddini aşırsa, agentin işi davam etdirə bilməsi üçün naviqasiya göstərişi əlavə etməklə mətni kəsir

### Mühərrikin yerləşdiyi yer

```txt
open-sse/services/compression/engines/mcpAccessibility/
  index.ts            ← smartFilterText() giriş nöqtəsi
  collapseRepeated.ts ← qonşu elementləri yığma alqoritmi
  constants.ts        ← DEFAULT_MCP_ACCESSIBILITY_CONFIG
```

### Konfiqurasiya

Qlobal parametrlərdəki `compression.mcpAccessibility` ilə idarə olunur (miqrasiya 056). Standart konfiqurasiya:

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

Filtr yalnız `type` dəyəri `"text"` olan və uzunluğu `minLengthToProcess` həddini aşan alət nəticəsi məlumatlarına tətbiq edilir. O, sorğuların sıxılmasına və ya sorğu məlumatlarına təsir etmir.

### Gözlənilən qənaət

Səhifənin mürəkkəbliyindən asılı olaraq brauzer anlıq görüntüsü alət nəticələrində 60–80% qənaət. Yığılma alqoritminin sətir sayına görə mürəkkəbliyi O(n)-dir və cüzi gecikmə yaradır.

### Bu filtrlə yuxarıdakı sıxılma mühərriklərinin müqayisəsi

| Aspekt             | Caveman / RTK / Ard-arda düzülmüş | MCP əlçatanlıq filtri                  |
| ------------------ | --------------------------------- | -------------------------------------- |
| Hədəf              | Sorğular / kontekst               | MCP alət nəticələri                    |
| İşəsalma mexanizmi | Sıxılma rejimi parametri          | `compression.mcpAccessibility.enabled` |
| Əhatə dairəsi      | Bütün SSE mesajları               | Yalnız alət nəticələri                 |
| İstinad lövbərləri | Tətbiq edilmir                    | Şərtsiz qorunur                        |

---

## Sıxılma kombinləri

Sıxılma kombinləri marşrutlaşdırıcı kombinələrə təyin edilə bilən sıxılma profilləri adlanır:

- `compression_combos`: rejimi, boru xəttini, RTK konfiqurasiyasını, dil konfiqurasiyasını və defolt markeri saxlayır
- `compression_combo_assignments`: sıxılma kombinasiyasını marşrutlaşdırma kombinasiyası ilə əlaqələndirir
- iş vaxtı inteqrasiyası təyin edilmiş sıxılma kombinasiyasını ümumi kombin ləğv etməzdən əvvəl həll edir
- analitikaya `compression_combo_id` və `engine` daxildir

İdarə panelinin səthi: `Dashboard -> Context & Cache -> Compression Combos`.

## İlkin şərtlər / operator təlimatı (CCR & session-dedup)

CCR (`ccr`) və `session-dedup` mətni əvəz edir və ya silir və tərk edir a** marker** arxada. Bu bölmə müştəriyə naqil çəkmək, iki markeri oxumaq və örtülmüş məzmunu əldə etmək və ya diaqnostika etmək üçün operator istinadıdır. Hər bir mühərrikin mexanikası yuxarıda əhatə olunmuşdur; bu "necə işlədirəm" təbəqəsidir.

### Nəqliyyatlar və son nöqtələr

CCR alətlərini ifşa edən MCP serverinə üç yolla çatmaq olar. Defolt əsas URL `http://localhost:20128` (`OMNIROUTE_BASE_URL`):

| Nəqliyyat                                        | URL / əmr                               | Qeydlər                                                                                                                                                 |
| ------------------------------------------------ | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Yayım edilə bilən HTTP (müştəri, tövsiyə olunur) | `http://localhost:20128/api/mcp/stream` | Mövcud MCP müştərilərinin danışdıqları son nöqtə.                                                                                                       |
| Legacy SSE singleton                             | `http://localhost:20128/api/mcp/sse`    | Köhnə singleton nəqliyyatı. Bu** bağlayır** axın edilə bilən seanslar; `streamable-http` müştərilərini `/api/mcp/stream` qarşı istifadə edin, bu deyil. |
| stdio                                            | `omniroute --mcp`                       | Prosesi doğuran IDE MCP konfiqurasiyası üçün. `--dev` bayrağı yoxdur; `omniroute --mcp` stdio giriş nöqtəsidir.                                         |

### Yaddaş səviyyələri (yenidən başladıqdan sonra sağ qalan)

CCR a** iki qatlı** mağaza, yalnız yaddaşda deyil:

- **İsti yaddaşdaxili səviyyə** — hər blok üçün qapaq 2 MiB, hər əsas üzrə 16 MiB, qlobal 64 MiB. Girişlər standart olaraq 24 saat TTL (maksimum 7 gün). Yaddaşdan tam MCP axtarışı 256 KiB ilə məhdudlaşır; Menzilli / grep rejimləri vasitəsilə daha böyük hər hansı bir şey əldə edilə bilər.
- **Davamlı SQLite səviyyəsi** (`ccr_blocks`, `COMPRESSION_CCR_DURABLE_STORE`, defolt olaraq aktivdir) — yaddaşdaxili pilləni dəstəkləyir, beləliklə blok LRU çıxarılmasından, yenidən işə salınmadan və ya başqa nüsxədə bərpa enişindən sağ qalsın. Sətir blokun TTL saxlayır, ona görə də TTL dən keçən blok hər iki səviyyədən ayrılır.

Üç mühafizəçi dayanıqlı səviyyəni məhdudlaşdıran — blokunu yalnız aşağıdakı hallarda yaddaşda saxlayır:

1. blok bitdi** 512 KB** (`MAX_DURABLE_BLOCK_BYTES`);
2. iş vaxtı bulud işləmə vaxtıdır (yerli disk yoxdur);
3. `COMPRESSION_CCR_DURABLE_STORE=false`.

Beləliklə, "blok itdi" ümumi yenidən başladın hekayəsi deyil: yerli, buludsuz işləmə müddətindəki sub-512 KB bloku TTL bitənə qədər dayanıqlı səviyyə vasitəsilə yenidən başlamağa davam edir. Bu yazmaq ən yaxşı səydir və sorğu yolundan kənara çıxır: 1000 davamlı yazma artıq gözlənilən halda atılır, SQLite yazma xətası qeyd olunur (`[ccr] durable persist failed`) və təkrar cəhd edilmir və təxirə salınmış yazmadan əvvəl qəza da onu itirir. Belə blok yalnız yaddaşda qalır və yenidən başladıqdan sonra yox olur. Dəyişən üçün [Ətraf Mühit arayışına](../reference/ENVIRONMENT.md) baxın.

### İki marker

| Marker                                | Mənası                                                                                                                                        | Model nə etməlidir                                                                                                                                                                                    |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[CCR retrieve hash=<24hex> chars=N]` | Böyük bir blok məzmun ünvanlı saxlanıldı.                                                                                                     | ilə `omniroute_ccr_retrieve` zəng edin** 24 hex hex hərfi kopyalandı** orijinal mətni geri almaq üçün.                                                                                                |
| `[dedup:ref sha=…]`                   | `session-dedup` elided mətn artıq eyni sessiyanın əvvəlki növbəsində göndərilmişdir. Bu bir** qəsdən geriyə baxmaq** , itki və ya səhv deyil. | Et** yox** istənilən alətə zəng edin və edin** yox** onu "yenidən qurmağa" çalışın. Mətnin ilk təkrarlanması kanonik surətdir; cari növbə heç vaxt yenidən yazılmır, sonrakı döngədə deupsiya edilir. |

Bu `[dedup:ref]` geri baxış qəsdən protokol qərar — heç bir əvvəlcədən göndərmə yenidən qurulması var. Bunu "bu dəqiq mətn bu sessiyada əvvəllər teldə idi" kimi qəbul edin.

### Müştəri ilkin şərtləri

- **Açar (stdio):** stdio zəng edən şəxs hər sorğu üçün şəxsiyyət daşımır, ona görə də o, `OMNIROUTE_API_KEY` ilə autentifikasiya edir ( MCP serverinin `env` də təyin olunur). Onsuz zəng edən şəxs anonimdir və direktor tələb edən alətlər pisləşə bilər.
- **`tools[]` inyeksiya üçün ilkin şərtdir.** CCR retrieve-protocol təlimatı (#8033) yeridilir** yalnız** sorğunun elan edilmiş `tools[]` müştərinin həqiqətən `omniroute_ccr_retrieve` çata biləcəyini sübut etdikdə. Uyğunluq ayırıcı (`__`, `.`, `/`, `:`) ilə məhdudlaşan arxa seqment uyğunluğudur — heç vaxt çılpaq alt sətir — buna görə də `mcp__gateway__omniroute_ccr_retrieve` kimi ad boşluqlu ad hələ də sayılır. Qeyri-uyğun və ya uyğun olmayan `tools[]` o deməkdir ki, təlimat dizayna görə yeridilməyib.
- **`codemode:false` (OpenCode müştəriləri).** OpenCode defolt olaraq Kod Rejiminə uyğun olaraq modelə yalnız yerli alətlərini reklam edir və** etmir** MCP alətlərini yerli `tools[]` siyahısına qoyun. MCP server girişində `codemode: false` təyin edin ki, `omniroute_ccr_*` alətləri reklam olunsun. Bu a** müştəri** qəbulu, bir OmniRoute bir deyil. OpenCode aləti `<server>_<tool>` adlandırır, ona görə də `omniroute` adlı server `omniroute_omniroute_ccr_retrieve` ifşa edir; `_` uyğunlaşdırılmış separatorlardan biridir, ona görə də sorğu CCR markerini daşıdıqda CCR təlimatı həmin ad altında yeridilir.
- **Direktorlar.** Saxlama və axtarış autentifikasiya edilmiş əsas üzrə ( API açarına görə) təcrid olunur. Açar yalnız öz bloklarını görür.

### Alət üçün əhatə dairəsi

Dar əhatəli HTTP/SSE zəng edənlər üçün əhatə dairəsinin tətbiqi həmişə aktivdir. `omniroute_` CCR alətləri tələb edir:

| Alət                     | Əhatə dairəsi       |
| ------------------------ | ------------------- |
| `omniroute_ccr_store`    | `write:compression` |
| `omniroute_ccr_delete`   | `write:compression` |
| `omniroute_ccr_retrieve` | `read:compression`  |
| `omniroute_ccr_inspect`  | `read:compression`  |
| `omniroute_ccr_list`     | `read:compression`  |
| `omniroute_ccr_stats`    | `read:compression`  |

Çatışmayan əhatə dairəsi a qaytarır**MCP aləti xətası nəticəsi** (`isError: true`, HTTP 403 — deyil, `403 LOCAL_ONLY` ayrıca geri dönmə marşrutu qoruyucu auth-dur): `Error: Insufficient MCP scopes for <tool>. Missing: <scope>.` Minimal uzaqdan idarəetmə açarı `mcp:connect` (yalnız `/api/mcp/` yerli kəsilməsinə icazə verir) və ona lazım olan xüsusi read/write əhatəsini saxlaya bilər.

### Müştəri matrisi

| Müştəri           | Nəqliyyat                              | İstifadə etmək üçün konfiqurasiya                                                                                                                                                                                                                        | `tools[]` reklam olunur? (→ CCR təlimatı yeridildi)                                                                                                                         |
| ----------------- | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude kodu       | axın edilə bilən-http                  | `claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream`                                                                                                                                                                        | Bəli — MCP qabiliyyəti; enjekte edilir.                                                                                                                                     |
| Cursor / Cline    | `stdio`** və ya** `streamable-http`    | stdio: `env` ilə `OMNIROUTE_API_KEY` ilə `omniroute --mcp` ; və ya `http://localhost:20128/api/mcp/stream` yə işarə edən uzaq MCP girişi (bax. [Quraşdırma Bələdçisi → MCP Müştəri Konfiqurasiyası](../guides/SETUP_GUIDE.md#mcp-client-configuration) ) | Bəli — `omniroute_ccr_*` alətlərini reklam edin.                                                                                                                            |
| OpenCode          | axın edilə bilən-http                  | `opencode mcp add omniroute --url http://localhost:20128/api/mcp/stream`, plus `codemode: false`                                                                                                                                                         | Yalnız `codemode: false` ilə reklam edilən alətlər; sonra `omniroute_omniroute_ccr_retrieve` adlandırılaraq yeridilir ( [Müştəri şərtlərinə](#client-prerequisites) baxın). |
| OpenAI-a uyğundur | OpenAI uyğun HTTP (chat tamamlamaları) | OpenAI uyğun son nöqtəyə qarşı standart söhbət tamamlama müştərisi                                                                                                                                                                                       | **Heç vaxt** — adi OpenAI-a uyğun gələn zəng edənə heç vaxt alətə zəng etmək deyilmir və təlimat vurulmur.                                                                  |

### Axtarış limitləri və səhifələşdirmə

MCP alətinin mətn nəticələri `mcpAccessibility.maxTextChars` ətrafında kəsilir (defolt `50000`). Blokun `full` axtarışı 256 KiB — ilə məhdudlaşır** heç bir məhdudiyyətsiz tam bərpa yoxdur** . Blokun `chars=N` böyük olduqda, hər şeyi çəkmək əvəzinə onu səhifələyin:

- Əsas qayda:**`chars > 40000` → `mode` istifadə edin** , heç vaxt çılpaq dolu.
- `mode:"grep"` — regex `pattern` sətir-sətir, 1000-ə qədər uyğun sətir (`unique: true` düşmə təkrarlanır), "lazım olan bir xətti tap" üçün ən ucuzdur.
- `mode:"lines"` — 1 indeksli xətt diapazonu; həm `start`, həm də `end` lazımdır.
- `mode:"head"` / `mode:"tail"` — first/last `n` xətləri.
- `mode:"stats"` — sətri, simvolu və bayt sayları gövdəsiz.

Hər şeyi bir anda tələb etməkdənsə, səhifələrdə uzun bir blok gəzmək üçün `start`/`end` ilə `mode:"lines"` istifadə edin.

### Alətin adlandırılması

Axtarış aləti hazırda `omniroute_ccr_retrieve` adlanır ( `omniroute_` prefiksi serverlər arası adların toqquşması üçün tarixi keçmiş həll yoludur). Daha təmiz məhdudlaşdırılmış şəkilçi alət adı və MCP JSON nəticələri üçün düzəliş, kəsilmiş orta sətir yuxarı axın izləmələri kimi izlənilir; bu səhifə yalnız cari, göndərilmiş davranışı sənədləşdirir.

### Sessiyanın həyat dövrü

Streamable-HTTP seansları boş qalır və server onları yığır; boş pəncərə `OMNIROUTE_MCP_SESSION_IDLE_MS` tərəfindən təyin edilir (standart 5 dəqiqə; adla istinad edilir, sərt kodlaşdırılmış dəyər deyil, ona görə də bu səhifə dəyişdikdə sürüşmür). Boş qalan sessiyanın simptomu `Unknown Mcp-Session-Id` — ilə HTTP 404-dür, çarə sessiyanı yenidən qoşmaq və ya yenidən başlatmaqdır,** yox** düyməni fırlatmaq, əhatə dairəsini dəyişdirmək və ya alətin adını dəyişmək üçün.

## API interfeysi

| Marşrut                                | Məqsəd                                                                         |
| -------------------------------------- | ------------------------------------------------------------------------------ |
| `/api/settings/compression`            | Qlobal sıxılma parametrləri (`mcpAccessibility` konfiqurasiyası daxil olmaqla) |
| `/api/compression/preview`             | İstənilən sıxılma rejiminə önbaxış                                             |
| `/api/compression/language-packs`      | Mövcud Caveman dil paketlərini siyahıya almaq                                  |
| `/api/context/caveman/config`          | Caveman parametrləri üçün alternativ ad                                        |
| `/api/context/rtk/config`              | RTK standartları və parametrləri                                               |
| `/api/context/rtk/filters`             | RTK filtrləri kataloqu                                                         |
| `/api/context/rtk/test`                | RTK önbaxış/sınaq son nöqtəsi                                                  |
| `/api/context/rtk/raw-output/[id]`     | Autentifikasiya tələb edən, məxfi hissələri çıxarılmış xam çıxışın bərpası     |
| `/api/context/combos`                  | Sıxılma kombinasiyaları üçün CRUD                                              |
| `/api/context/combos/[id]/assignments` | Marşrutlaşdırma kombinasiyası təyinatları üçün CRUD                            |
| `/api/context/analytics`               | Sıxılma analitikası üçün alternativ ad                                         |

İdarəetmə marşrutları idarəetmə autentifikasiyası və ya API açarı siyasəti yoxlamalarını tələb edir.

## MCP alətləri

Sıxılma beş MCP aləti təqdim edir:

| Alət                                | Əhatə dairəsi       | Məqsəd                                              |
| ----------------------------------- | ------------------- | --------------------------------------------------- |
| `omniroute_compression_status`      | `read:compression`  | Parametrlər, analitika, keş statistikası            |
| `omniroute_compression_configure`   | `write:compression` | Qlobal parametrləri yeniləmək                       |
| `omniroute_set_compression_engine`  | `write:compression` | Rejimi və istəyə bağlı emal konveyerini təyin etmək |
| `omniroute_list_compression_combos` | `read:compression`  | Sıxılma kombinasiyalarını siyahıya almaq            |
| `omniroute_compression_combo_stats` | `read:compression`  | Kombinasiya/mühərrik analitikasını oxumaq           |

## Əhatə dairəsi və istisnalar

**Embeddinqlər heç vaxt sıxılmır.** `open-sse/handlers/embeddings.ts` heç bir
sıxılma mühərrikini çağırmır — sorğu/cavab gövdələri dəyişdirilmədən birbaşa icraçıya ötürülür.
Hazırda bu, struktur səviyyəsində təmin edilir (embeddinqlər və çat tamamlamaları ayrı-ayrı emalçılardır),
icra mühiti yoxlaması deyil, lakin bu o deməkdir ki, #8034-dəki vektor təhrifinə dair narahatlığın
embeddinq yolunda heç bir təsir səthi yoxdur.

**Model/son nöqtə üzrə istisna filtri (#8034).** Çat tamamlamaları üçün operator heç vaxt
sıxılmamalı olan model id-lərini / `provider/model` hədəflərini göstərə bilər — bu, sıxılma
gələcəkdə embeddinqə yaxın bir yola qoşularsa faydalı olan qoruyucu mexanizmdir və ümumiyyətlə,
bayt-bayt tam eyni promptun vacib olduğu istənilən model üçün yararlıdır (deterministik
qiymətləndirmələr, keşə həssas prefikslər və s.).

- Parametrlər sahəsi: qlobal sıxılma konfiqurasiyasında `exclusions?: string[]`
  (`GET`/`PUT /api/settings/compression`); mövcud `key_value` sıxılma ad məkanı
  (`src/lib/db/compression.ts`) vasitəsilə saxlanılır — yeni cədvəl yoxdur.
- İdarə paneli nişanı: **İdarə paneli → Sıxılma → İstisnalar**
  (`/dashboard/compression/exclusions`).
- Nümunə sintaksisi: `*` yeganə əvəzedici simvoldur. Nümunədəki bütün digər regex metasimvolları
  uyğunlaşdırmadan əvvəl ekranlaşdırılır, buna görə `gpt-5.6` yalnız hərfi sətri uyğunlaşdırır,
  heç vaxt `gpt-5x6` ilə uyğun gəlmir (ReDoS-a qarşı təhlükəsizdir, məhduddur və iç-içə kvantifikatorlar
  yoxdur). Nümunələr həm yalnız model id-si, həm də `provider/model` birləşməsi ilə registrdən asılı
  olmadan uyğunlaşdırılır — `gpt-5-6`, `openai/gpt-5-6` və `openai/*` hamısı işləyir,
  yalnız `*` isə hər modeli istisna edir.
- Uyğunlaşdırma: `open-sse/services/compression/exclusions.ts` daxilində
  `isCompressionExcluded()` / `normalizeCompressionExclusions()`. `chatCore.ts` istisna edilən
  hədəfi sıxılma parametrlərini müəyyən etdikdən dərhal sonra, **hər hansı mühərrik işə düşməzdən əvvəl**
  yoxlayır və uyğunluğu sıxılmanın qlobal şəkildə deaktiv edilməsi ilə tam eyni formada emal edir —
  sorğu gövdəsinin bayt səviyyəsində tam eyni olduğu sübut edilə bilər. Buraxılma analitikada
  görünməsi üçün `writeCompressionSkip(..., "excluded")` vasitəsilə qeydə alınır.
- Standart davranış (boş/mövcud olmayan siyahı): #8034-dən əvvəlki davranışla eynidir —
  heç nə istisna edilmir.

## Məlum məhdudiyyətlər

- **LLMLingua-2 (SLM) yanaşı yerləşdirilmiş əlavə asılılıqlar tələb edir.** Worker yalnız
  `@atjsh/llmlingua-2` və onun peer asılılıqları `dist/node_modules` daxilində yanaşı
  yerləşdirildikdə production build-də işləyir (bax: `scripts/build/colocateOptionals.mjs`,
  #4286). Onlar olmadan engine xəta zamanı ilkin mətni qaytarır. Worker-in həll edilməsi
  artıq `import.meta.url`-dan asılı deyil (o, standalone bundle daxilində işləmir) — əsas
  kimi runtime cwd / `argv[1]` istifadə olunur.
- **Caveman dil paketləri `de` / `fr` / `ja` qisməndir.** Onlar `context` + `filler` +
  `structural` qaydaları ilə təchiz edilir, lakin `dedup` / `ultra` paketlərini ehtiva
  etmir; buna görə həmin dillər üçün `ultra` intensivliyi `full` intensivliyindən daha
  güclü deyil (onlar yalnız öz qaydalarından istifadə edir — xarici dildəki mətni korlaya
  biləcək ingilis dilindəki `dedup`/`ultra` qaydalarına gizli geri dönüş yoxdur).
  `en` / `es` / `id` / `pt-BR` tamdır. Qismən paketlər üçün `dedup.json` + `ultra.json`
  töhfələri qəbul olunur.
- **Yığılmış telemetriya yalnız sıxılma həyata keçirmiş engine-ləri sadalayır.**
  Engine-i işə düşən, lakin 0 % qənaət təmin edən yığılmış pipeline addımı `stats:null`
  qaytarır və buna görə `engineBreakdown` daxilində görünmür — bu, ötürülmüş addımdan
  fərqləndirilə bilmir. "İşə düşdü, 0 %" ilə "ötürüldü" hallarını fərqləndirmək üçün
  breakdown modelində dəyişiklik tələb olunur və bu, sonraya saxlanılıb.

## Doğrulama

Bu sahə üçün diqqət mərkəzində olan qapılar:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-*.test.ts tests/unit/compression/pipeline-integration.test.ts tests/unit/compression/context-compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/*.test.ts tests/golden-set/*.test.ts tests/integration/compression-pipeline.test.ts tests/unit/api/compression/compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/mcpAccessibility*.test.ts
npm run typecheck:core
```
