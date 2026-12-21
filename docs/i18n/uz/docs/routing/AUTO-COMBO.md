# OmniRoute Auto-Combo Engine (Oʻzbekcha)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **Foydalanuvchilar uchun**: Tezkor boshlashni xohlaysizmi? Sodda tushuntirishlar va misollar uchun [Auto-Combo foydalanuvchi qoʻllanmasi](../getting-started/AUTO-COMBO-GUIDE.md) bilan tanishing.

> Moslashuvchan baholash va sozlamalarsiz avtomatik yoʻnaltirishga ega oʻzini oʻzi boshqaruvchi model zanjirlari

## Nol-konfiguratsiyali avtomatik marshrutlash (`auto/` prefiksi)

Kombinatsiya yaratish talab etilmaydi. Mijozingizda toʻgʻridan-toʻgʻri `auto` yoki `auto/` variantidan foydalaning.

### Tezkor misollar

| Model ID            | Xatti-harakat                                                                                                                                                       |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Mos provayder modellari, LKGP strategiyasi va muvozanatlangan vaznlar                                                                                               |
| `auto/coding`       | Kodlash vazifalari uchun sifatga ustuvorlik beruvchi vaznlar                                                                                                        |
| `auto/fast`         | Pastroq kechikish va sogʻlom provayderlarni afzal koʻradi                                                                                                           |
| `auto/cheap`        | Tejamkor vaznlar: katalogdagi pastroq narxlarni afzal koʻradi; LKGP yopishqoqligini saqlaydi, qatʼiy eng arzondan boshlash tartibi emas                             |
| `auto/subscription` | Faqat rejaga kiritilgan kvota, jonli tarzda tasdiqlanadi; boʻsh pool HTTP 503 qaytaradi, hech qachon hisoblanadigan zaxira variant yoʻq                             |
| `auto/thrifty`      | subscription → keyless → free → cheap → premium, bir vaqtning oʻzida bir pogʻona; hisob-kitob qilinishi mumkin                                                      |
| `auto/offline`      | Kvota mavjudligi va provayder holatini (`offline-friendly` toʻplami) afzal koʻradi; oflayn inferensiya emas — soʻrovlar baribir masofaviy provayderlarga yuboriladi |
| `auto/smart`        | Sifatga ustuvorlik beruvchi vaznlar, 10% tadqiq qilish darajasi bilan                                                                                               |
| `auto/lkgp`         | Aniq LKGP, standart `auto` bilan bir xil vaznlar                                                                                                                    |
| `auto/chaos`        | Har bir provayder uchun bittadan model bilan parallel panel, sukut boʻyicha beshtagacha, bitta javob qaytaradi                                                      |

Vazn variantlari LKGP yopishqoqligini saqlaydi, shuning uchun `fast` va `cheap` har bir
soʻrovda eng past kechikish yoki narxni kafolatlamasdan, afzalliklarni ifodalaydi. `auto/chaos`
bir nechta yuqori darajadagi soʻrovlarni yuboradi. `auto/thrifty` pullik sigʻimdan foydalanishi
mumkin; rejadagi kvotaga qaytish faqat qayta tiklangan moslik va ulanishning sovishiga bogʻliq,
faqat reset vaqtiga emas. [Subscription-first routing](./SUBSCRIPTION_LADDER.md) boʻlimiga qarang.

### Kategoriya × Daraja kompozitsiyasi (`auto/<category>:<tier>`)

OpenRouter uslubidagi suffikslar **marshrut turi** (kategoriya)ni uni **qanday optimallashtirish**
(daraja)dan ajratadi, shuning uchun ularni erkin birlashtirishingiz mumkin (#4235 Phase B, `open-sse/services/autoCombo/suffixComposition.ts`):

- **Kategoriyalar**: `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` ko‘rish qobiliyatiga ega modellarni saqlaydi; `reasoning` fikrlash/mulohaza yuritish modellarini saqlaydi. `coding` va `chat` hech qanday qobiliyat filtrini qoʻshmaydi. Chatga oid boʻlmagan kategoriyalar har qanday daraja oʻzgarishidan oldin sifatga ustuvorlik beruvchi vaznlarni tanlaydi.
- **Darajalar** (baholash vaznlari / pool filtrini tanlang): `fast` (tez yetkazib berish) · `cheap` (taxallus `floor`, tejamkorlik) · `reliable` (circuit-breaker holati + kechikish barqarorligi) · `free` / `pro` (poolni `classifyTier` orqali model darajasi boʻyicha filtrlaydi — bepul daraja va premium). `subscription` va `thrifty` ulanishga asoslangan [subscription ladder](./SUBSCRIPTION_LADDER.md)ni qoʻllaydi.

| Misol                  | Quyidagiga yechiladi                                                    |
| ---------------------- | ----------------------------------------------------------------------- |
| `auto/coding:fast`     | mos pool, past kechikish vaznlari                                       |
| `auto/coding:cheap`    | mos pool, tejamkor vaznlar (`auto/coding:floor` taxallusi)              |
| `auto/reasoning:pro`   | faqat fikrlash/mulohaza yuritish modellari, premium daraja              |
| `auto/vision`          | sifatga ustuvorlik beruvchi vaznlarga ega, koʻrish qobiliyatli modellar |
| `auto/multimodal:free` | multimodal qobiliyatli modellar, faqat bepul daraja                     |

Har qanday yaroqli `auto/<category>[:<tier>]` talab boʻyicha yechiladi; tanlangan toʻplam
`/v1/models` va boshqaruv panelida eʼlon qilinadi
(`open-sse/services/autoCombo/builtinCatalog.ts`dagi `AUTO_SUFFIX_VARIANTS`). Kategoriya/daraja filtrlashi
**sukut boʻyicha xavfsiz tarzda rad etadi**: agar mos modellar topilmasa, virtual kombinatsiya
boʻsh poolga ega boʻladi va chat yechuvchisi HTTP 503 qaytaradi (`src/sse/handlers/chatHelpers.ts`). Filtr
`open-sse/services/autoCombo/virtualFactory.ts`dagi `narrowPoolByCategoryTier` hisoblanadi.

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` filtrlash hech narsaga mos kelmaganda eski
kategoriya/daraja zaxira mexanizmini toʻliq poolga qaytaradi; bu soʻralgan daraja yoki qobiliyat
cheklovini bekor qilishi mumkin. Model oilasi filtrlari hech qachon bu zaxira mexanizmidan
foydalanmaydi, faqat obunaga oid marshrutlash esa rejaga kiritilgan tasdiqlangan sigʻimni talab qiladi.

> **Jonli model intellekti:** avtomatik marshrutlashning moslik darajasi jonli **Arena ELO** reytinglari + **models.dev** daraja maʼlumotlari orqali belgilanadi, agar `ARENA_ELO_SYNC_ENABLED` flagi yoqilgan boʻlsa (aks holda statik moslik xaritasiga qaytadi).

**Foydalanish usuli:**

```bash
# OpenAI formatini qoʻllab-quvvatlaydigan istalgan IDE yoki CLI vositasi
Asosiy URL: http://localhost:20128/v1
API kaliti:  <your-endpoint-key>

# Kodingiz/konfiguratsiyangizda modelni quyidagicha belgilang:
model: "auto"                 # muvozanatlangan standart
model: "auto/coding"          # kodlash vazifalariga moslikni afzal koʻrish
model: "auto/fast"            # pastroq kechikishni afzal koʻrish
model: "auto/cheap"           # katalogdagi pastroq narxni afzal koʻrish
```

**Nima sodir boʻladi:**

1. OmniRoute `src/sse/handlers/chat.ts`da `auto/` prefiksini aniqlaydi
2. Maʼlumotlar bazasidan barcha **faol provayder ulanishlari**ni soʻraydi
3. Hisob maʼlumotlari, model koʻrinuvchanligi va moslik filtrlarini qoʻllaydi
4. Mavjud modellardan mantiqiy provayder/model nomzodlarini tuzadi va joʻnatish uchun mos hisoblarning ruxsat berilgan roʻyxatlarini saqlaydi
5. Xotirada **virtual kombinatsiya** yaratadi (MBda saqlanmaydi)
6. Tanlangan variantning vazn profili + LKGP strategiyasidan foydalanib marshrutlaydi

**Asosiy xususiyatlar:**

- ✅ **Doim yoqilgan:** Hech qanday tugma, combo yaratish yoki konfiguratsiya kerak emas
- ✅ **Dinamik:** Hozirda ulangan provayderlarni avtomatik aks ettiradi
- ✅ **Sessiya yopishqoqligi:** LKGP oxirgi muvaffaqiyatli provayderga ustuvorlik beradi
- ✅ **Bir nechta akkauntni hisobga oladi:** Mantiqiy provayder/model nomzodlari foydalanishga ruxsat etilgan akkauntlar roʻyxatini saqlab qoladi
- ✅ **Saqlangan combo talab qilinmaydi:** Virtual konfiguratsiya xotirada saqlanadi; odatiy marshrutlash koʻrsatkichlari va ish vaqtidagi holat saqlanib qolishi mumkin

### Kalit boʻyicha nomzodlarni boshqarish (#7819, 1+2-darajalar)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = `auto/` dan keyingi suffiks yoki
asosiy kanal uchun aynan `auto`) — `auto/*` kanalining joriy nomzodlar havzasini
real vaqt rejimidagi ulanish imkoniyati bilan boyitilgan holda roʻyxatlaydigan **faqat oʻqish uchun**
endpoint boʻlib, mavjud barqarorlik maʼlumotlarini qayta ishlatadi (breakerʼning xom `state` qiymatini
hech qachon ishlatmaydi):

- provayder circuit breakerʼi — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- ulanishning cooldown holati — yechilgan `provider_connections` qatoridagi
  `rateLimitedUntil` / `testStatus`
- model bloklanishi — `isModelLocked(provider, connectionId, model)`

Har bir nomzod ushbu API kalitining `excluded` flagini ham oʻz ichiga oladi. Istisnolar har bir
API kaliti uchun alohida saqlanadi (`auto_candidate_overrides` jadvali, `128` migratsiyasi) —
OmniRoute bitta tenantli boʻlib, unda `users` jadvali mavjud emas, shuning uchun `apiKeyId` chaqiruvchining
real identifikatoriga eng yaqin qiymat hisoblanadi — va nomzodlar havzasi chokepointida
`open-sse/services/autoCombo/virtualFactory.ts` ichida sof, unit-testlardan oʻtkazilgan
`filterExcludedCandidates()` (`open-sse/services/autoCombo/candidateOverrides.ts`) orqali qoʻllanadi.
Filtr **fail-open** tamoyiliga amal qiladi: apiKeyId/channel oʻrnatilmagan boʻlsa yoki maʼlumotlar bazasidan
maʼlumot olishda xatolik yuz bersa, havza filtrlanmagan holda qoldiriladi; shu sababli hech qanday
override sozlanmagan operator uchun marshrutlash ushbu funksiyadan oldingidek baytma-bayt bir xil boʻladi.

**Keyingi masalaga qoldirildi:** har bir nomzod uchun ogʻirliklar + aniq tartib (3-daraja
— mavjud weighted/priority strategiya yoʻllariga uzatiladi) va har bir `auto/*` kanali uchun muayyan
`combo.ts` strategiyasini biriktirish (4-daraja). Bitta tenantli modelni hisobga olgan holda,
overrideʼlar har bir API kaliti uchun alohida qolishi yoki global boʻlishi kerakmi, degan ochiq savol
uchun #7819 rejasiga qarang.

**Ichki jarayon:**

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

**Amalga oshirish fayllari:**

| Fayl                                                      | Maqsad                                               |
| --------------------------------------------------------- | ---------------------------------------------------- |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Prefiks parseri (`parseAutoPrefix`)                  |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Virtual `AutoComboConfig` obyektlarini yaratadi      |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Provayderlar reyestrini mock qilish uchun test hooki |
| `src/sse/handlers/chat.ts`                                | Integratsiya: auto prefiksini qisqa tutashtirish     |
| `src/shared/constants/providers.ts`                       | `SYSTEM_PROVIDERS.auto` tizim elementi               |

## Saqlangan avtomatik kombinatsiyalar uchun hisob sozlamalari

Intelligent Auto muharriri ixtiyoriy taklif qiladi** Hisob sozlamalari** bo'limi. Har bir ulanish Afzal, Oddiy (standart), Zaxira yoki Cheklangan bo'lishi mumkin. Bir nechta ulanishlar bir darajani ulashishi mumkin. Avtomatik birinchi mos daraja ichida scoring/router xatti-harakatini saqlab qoladi; Muvaffaqiyatsiz urinishlar qolgan aniq hisoblarga to'g'ri keladi, zaxiradan oldin odatdagidan afzalroqdir. Cheklangan ulanishlar bu kombinatsiya tomonidan hech qachon ishlatilmaydi.

Sozlama `config.accountPreferences` sifatida saqlanadi, ID ulanishi bilan kalitlanadi:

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

O'tkazib yuborilgan yoki bo'sh xarita mavjud marshrutni saqlab qoladi. Afzalliklar oʻchirilgan ulanishlarni yoqmaydi, API kalitiga ruxsat bermaydi, kvota boʻyicha bloklangan nomzodlarni tiklamaydi yoki byudjet tekshiruvlarini chetlab oʻtmaydi. Har bir urinish o'zining aniq ulanishi bilan cheklangan, shuning uchun hisobni qayta tiklash kombinatsiyalangan router orqasida bir darajaga o'ta olmaydi. Mavjud seans yaqinligi tegishli hisobni saqlab qolishi mumkin; hisoblarni jimgina o'zgartirish o'rniga aylanuvchi to'xtash joyiga bog'langan hisob bundan mustasno.

Sozlangan afzalliklar hisob qaydnomasidan xabardor avtomatik yo'ldan foydalanadi: bog'lanmagan kontekst-kesh, smart-pipeline, tartibsizlik va soya yorliqlari yuborilmaydi. Bu soʻrovlar uchun spekulyativ xedjlash oʻchirib qoʻyilgan, shuning uchun zaxira hisoblar afzal qilinganlar bilan raqobatlasha olmaydi. Boshqa kombinatsiyalangan strategiyalar bu sozlamani izohlamaydi. Komboni Avtomatikdan uzoqroqqa o'zgartirish, keyinroq orqaga o'tish uchun saqlangan afzalliklarni saqlab qoladi.

## Haqiqiy model identifikatoriga mos keladigan combo nomlari

`name` qiymati yalangʻoch model identifikatori bilan bir xil boʻlgan combo (masalan, nomi
`gpt-5.5` boʻlgan combo) **ataylab qoʻllab-quvvatlanadigan pattern**, xato emas: bu
[#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940) da hujjatlashtirilgan har bir model identifikatori uchun provider fallback mexanizmidir. Combo
rezolyutsiyasi yalangʻoch model identifikatori rezolyutsiyasidan oldin tekshirilgani sababli
(`src/sse/services/model.ts` dagi `getComboForModel()`), yalangʻoch
`gpt-5.5` identifikatoriga yuborilgan soʻrov toʻgʻridan-toʻgʻri bitta providеrga emas, combo
targetlari orqali (masalan,
`acme-responses/gpt-5.5`, `backup-responses/gpt-5.5`) yoʻnaltiriladi — bu
[#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227) uchun yaratilgan combo-before-rewrite ustuvorligidan qayta foydalanadi va
`tests/unit/responses-combo-resolution-3227.test.ts` hamda
`tests/unit/combo-name-codex-responses-rewrite.test.ts` orqali regressiya testidan oʻtkaziladi.

Haqiqiy model identifikatorini yashiradigan nom bilan combo yaratish yoki uning nomini oʻzgartirish **hech qachon rad etilmaydi** — bunday qilish ushbu hujjatlashtirilgan ish jarayonini buzadi. Buning oʻrniga (#8530), `POST /api/combos` va `PUT /api/combos/[id]` (yangi) nom haqiqiy model identifikatori bilan toʻqnashganda javobga bloklamaydigan
`warning` maydonini qoʻshadi:

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

Ishga tushirish vaqtida `scanComboModelNameCollisionsAtBoot()`
(`src/instrumentation-node.ts`) mavjud model identifikatorini yashiradigan har bir combo roʻyxatini koʻrsatib, bir qatorli `[STARTUP]` ogohlantirishini ham jurnalga yozadi; shu tariqa buni (#6940 ga muvofiq ataylab emas, tasodifan) yuzaga keltirgan operatorlar buni sezishlari mumkin.
Aniqlash yordamchisi `src/lib/combos/modelNameCollision.ts` da joylashgan.

## Mijozdan maxsus combo'ni chaqirish

Saqlangan combo'lar (Settings → Combos) faqat mijoz `model` maydonida combo'ning **aniq nomini** yuborganda ishlatiladi — combo nomi noaniq yoki qisman moslashtirilmaydi va `auto/` prefiksi ham qo'llanilmaydi. Aniqlash tartibi (`getComboForModel()` in `src/sse/services/model.ts`):

1. combo nomining aniq mosligi (`model: "my-combo"`),
2. `combo/<name>` prefiksi (`model: "combo/my-combo"`),
3. model→combo glob moslashtirishlari (`/api/model-combo-mappings`).

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

Ko‘p uchraydigan ikkita muammo:

- **`auto` sizning combo'laringizdan foydalanmaydi.** `auto`/`auto/*` o‘zining nol-konfiguratsiyali nomzodlar havzasini yaratadi va saqlangan combo'larni faqat combo so‘zma-so‘z `auto` deb nomlangan bo‘lsa tekshiradi (tavsiya etilmaydi). Combo orqali yo‘naltirish uchun uning aniq nomini yuboring — `auto`ni emas.
- **`openrouter/auto` haqiqiy pullik OpenRouter mahsulotidir** ("Auto Best Available"), OmniRoute taxallusi emas. U OpenRouter registridagi yagona statik model yozuvidir (`open-sse/config/providers/registry/openrouter/index.ts`) va alohida haq undiriladi. Uni `auto` havzalaridan chiqarib tashlash uchun Settings → Routing → Hide paid models sozlamasidan foydalaning.

Ushbu hujjatdagi dastlabki chalkashlik haqida [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) va [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111) ga qarang.

## Qanday ishlaydi (saqlangan Auto-Combo’lar)

Auto-Combo Engine provayder/model nomzodlarini **16 ta e’lon qilingan
omil** yordamida dinamik ravishda baholaydi (`open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS` da
belgilangan). Standart og‘irliklar yig‘indisi `1.0` ga teng; maxsus
og‘irliklar `normalizeScoringWeights()` orqali qayta normallashtiriladi. Uchta
omil sukut bo‘yicha nol og‘irlikka ega: `cacheAffinity`, `resetWindowAffinity` va `reliability`.
Rejim to‘plamlari `reliability` ga `0.03` og‘irlik beradi, `reliability-first` rejimida esa
`0.04`; `quality` sukut bo‘yicha va `quality-first` rejimida `0.03`, boshqa
to‘plamlarda esa `0.02` og‘irlikka ega.
`cacheAffinity` shuningdek, vaznli baholashdan tashqarida prompt-keshni
deduplikatsiya qilishni boshqaradi.

![Auto-Combo 16 omilli baholash](../diagrams/exported/auto-combo-scoring.svg)

> Manba: [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) (`npm run docs:render-diagrams` orqali qayta generatsiya qiling). Fayl nomi tarixiy; manba va generatsiya qilingan diagrammada `DEFAULT_WEIGHTS` da e’lon qilingan barcha 16 ta omil ko‘rsatilgan.

| Factor                | Default Weight | Description                                                                                                                                                                                                                                                       |
| :-------------------- | :------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `quota`               | 0.1429         | Qolgan kvota / rate-limit zaxirasi [0..1]                                                                                                                                                                                                                         |
| `health`              | 0.1605         | Circuit breaker’dan olingan holat bahosi (CLOSED=1.0, HALF_OPEN=0.5, OPEN=0.0)                                                                                                                                                                                    |
| `costInv`             | 0.1429         | Teskari **aralashtirilgan** narx (60% kirish + 40% chiqish tokeni narxi, normallashtirilgan) — arzonroq = yuqoriroq baho                                                                                                                                          |
| `latencyInv`          | 0.1143         | Pool bo‘yicha normallashtirilgan teskari p95 kechikish — tezroq = yuqoriroq baho                                                                                                                                                                                  |
| `taskFit`             | 0.0762         | Vazifa turiga moslik (kodlash, ko‘rib chiqish, rejalashtirish, tahlil, nosozliklarni tuzatish, hujjatlar)                                                                                                                                                         |
| `stability`           | 0.0476         | Kechikish standart og‘ishiga asoslangan barqarorlik — javob vaqti ko‘proq o‘zgaradigan nomzod pastroq baho oladi                                                                                                                                                  |
| `tierPriority`        | 0.0476         | Hisob darajasi ustuvorligi — Ultra=1.0, Pro=0.67, Standard=0.33, Free=0.0                                                                                                                                                                                         |
| `tierAffinity`        | 0.0476         | Nomzod darajasi bilan manifest tavsiya qilgan daraja o‘rtasidagi moslik                                                                                                                                                                                           |
| `specificityMatch`    | 0.0476         | So‘rovning aniqligi (manifest ko‘rsatmasi) bilan model darajasi o‘rtasidagi moslik                                                                                                                                                                                |
| `contextAffinity`     | 0.0476         | So‘rovning kontekst oynasiga bo‘lgan ehtiyoji bilan model kontekst oynasi o‘rtasidagi moslik                                                                                                                                                                      |
| `sessionAvailability` | 0.0476         | Ushbu sessiya uchun nomzod ulanishining OAuth sessiyasi mavjudligi (`getOAuthSessionAvailability()`; OAuth bo‘lmagan ulanishlar 1.0 baho oladi)                                                                                                                   |
| `connectionDensity`   | 0.0476         | Bir provayderning ulanishlari bo‘yicha yuklamani taqsimlaydi (konsentratsiyaga qarshi)                                                                                                                                                                            |
| `cacheAffinity`       | 0.00           | Ushbu so‘rovning prompt-kesh prefiksini allaqachon saqlab turgan bo‘lishi ehtimoli eng yuqori ulanishga rendezvous-hash mosligi (`open-sse/services/combo/promptCacheAffinity.ts`); sukut bo‘yicha o‘chirilgan (#8008)                                            |
| `resetWindowAffinity` | 0.00           | Kvotani tiklash oynasi qulay bo‘lgan ulanishlarga moyillik (sukut bo‘yicha o‘chirilgan)                                                                                                                                                                           |
| `quality`             | 0.03           | Routing-event sifat kuzatuvchisidan olingan fikr-mulohazaga asoslangan chiqish sifati signali; kuzatuvlari bo‘lmagan nomzodlar neytral 0.5 baho oladi                                                                                                             |
| `reliability`         | 0.00           | 24 soatlik foydalanish tarixidan olingan kuzatilgan muvaffaqiyat ulushi, `1 - failureRate`, o‘nta namuna uchun minimal chegara bilan (aks holda real vaqt ko‘rsatkichlari); kuzatuvlari bo‘lmagan nomzodlar 1.0 sifatida qayd etiladi. Sukut bo‘yicha o‘chirilgan |

Xotiradagi `quality` kuzatuvchisi (`open-sse/services/routing/quality.ts`) sovuq
qayta ishga tushirilgandan keyin bo‘sh bo‘ladi, shuning uchun birinchi
kuzatuvlar kelib tushguncha har bir nomzod neytral `0.5` baho oladi.

> **Oʻqib boʻlmaydigan kvota (#15347).** Provayderda kvotani olish vositasi mavjud boʻlsa-yu, lekin u oʻqib boʻladigan hech narsa qaytarmasa
> (olish muvaffaqiyatsiz boʻlsa, hisob maʼlumotlari yetishmasa, foydalanish haqidagi xabar mavjud boʻlsayu, qiymat boʻlmasa yoki `windows` ajratib olinadigan
> va chekli `percentUsed` mavjud boʻlmagan notoʻgʻri snapshot boʻlsa, jumladan `percentUsed: null`), nomzod `quota` oʻqida
> `0` ball oladi va uning yakuniy bali `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` (0.5, `autoStrategy.ts`) ga koʻpaytiriladi —
> bu ulanish holati jarimasi bilan bir xil yumshoq jarima andozasidir. Muvaffaqiyatsiz foydalanish oʻqilishi provayder haqida emas,
> telemetriya haqida dalildir, shuning uchun u har qanday haqiqiy oʻqishdan, jumladan foydalanish 100% ga yetgani tasdiqlangan holatdan ham
> qatʼiy past oʻrin oladi, biroq hech qachon qattiq bloklanmaydi yoki chiqarib tashlanmaydi. Cheklovi mavjud boʻlmagan provayder
> `unlimited: true` ni bildiradi va toʻliq kvota ballini oladi; roʻyxatdan oʻtkazilgan kvotani olish vositasi mavjud boʻlmagan provayderda
> umuman telemetriya manbai boʻlmaydi va standart `100` qiymatini saqlab qoladi.

**Yigʻindi:** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0` `DEFAULT_WEIGHTS` da eʼlon qilinganidek; foydalanuvchi sozlagan ogʻirliklar baholashdan oldin `normalizeScoringWeights()` orqali taqsimotga qayta normallashtiriladi.

## Rejim paketlari

`open-sse/services/autoCombo/modePacks.ts` faylida oldindan belgilangan 6 ta vazn profili mavjud. Har bir paket tanlovni bitta maqsad tomon yoʻnaltirish uchun standart vaznlarni toʻliq almashtiradi. Har bir paketning yigʻindisi allaqachon `1.0` ga teng (toʻrtta kasr xonasi bilan chiqarilganda `0.9999`), shuning uchun paket faol boʻlganda `normalizeScoringWeights()` amalda tuzatishi kerak boʻlgan hech narsa yoʻq — quyidagi qiymatlar yaxlitlashni hisobga olganda baholagich qoʻllaydigan qiymatlardir.

| Omil                  | ship-fast  | cost-saver | quality-first | offline-friendly | reliability-first | chaos-mode |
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

Izohlar:

- **Paketlar `quality` va `reliability` qiymatlarini oʻz ichiga oladi** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`) va vaznlar xaritasini toʻliq almashtiradi (`weights = pack`, birlashtirish emas). `DEFAULT_WEIGHTS` tarkibida `quality 0.03 / reliability 0` mavjud; `balanced`/`default` tanlansa, ushbu standart qiymatlar saqlanadi, paket tanlansa esa yuqoridagi paket qiymatlaridan foydalaniladi. Boʻsh pulda (hali kuzatuvlar yoʻq, shuning uchun `quality 0.5` va `reliability 1`) bu ikki omil umumiy paketda `+0.04` (`0.03 + 0.01`), `quality-first` paketida `+0.045` va `reliability-first` paketida `+0.05` qoʻshadi.
- `tierAffinity`, `specificityMatch` va `resetWindowAffinity` har bir paketda aniq `0` qilib belgilangan.
- Har bir paketning asosiy urgʻusi qisqacha:
  - **ship-fast** → latencyInv 0.3048 + health 0.2667 (past kechikishli, sogʻlom ulanishlar)
  - **cost-saver** → costInv 0.3324 (eng arzon tokenlar yutadi)
  - **quality-first** → taskFit 0.3524 + stability 0.1429 + quality 0.03, barcha paketlar orasida eng yuqorisi (vazifa uchun eng yaxshi, izchil model)
  - **offline-friendly** → quota 0.3324 + health 0.2667 (tezlik/xarajatdan qatʼi nazar, maksimal zaxira)
  - **reliability-first** → health 0.3524 + stability 0.1905 + reliability 0.04, barcha paketlar orasida eng yuqorisi (eng kam kutilmagan holatlar)
  - **chaos-mode** → health 0.4000 + taskFit 0.1905 (`auto/chaos` vazn paketi oʻz paneli aʼzolariga tayinlaydigan qiymatlar; parallel tarqatish bu vaznlarni oʻqimaydi va bu nosozlik kiritish profili emas, [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) ga qarang)

### Har bir soʻrov uchun boshqaruv elementlari (sarlavhalar) — #6023 / #6024 / #6025 / #3470

`auto` kombinatsiyasini saqlangan konfiguratsiyasini oʻzgartirmasdan uchta sarlavha orqali **har bir soʻrov uchun** boshqarish mumkin. Ular faqat `auto` strategiyasiga va faqat ularni oʻz ichiga olgan soʻrovga tatbiq etiladi; sarlavha mavjud boʻlmaganda kombinatsiyaning saqlangan `modePack`/`budgetCap`/`budgetFallback` qiymatlaridan foydalaniladi.

| Sarlavha                      | Qabul qiladigan qiymatlar                                                                                                                                                                                 | Taʼsiri                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| :---------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | oldindan sozlangan taxallus (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) yoki paketning asl nomi (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Ushbu soʻrov uchun baholash vaznlarini almashtiradi. `balanced`/`default` standart vaznlardan majburiy foydalanadi (paketsiz). Nomaʼlum qiymatlar eʼtiborsiz qoldiriladi (konfiguratsiya saqlanadi).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `X-OmniRoute-Budget`          | musbat son (har bir soʻrov uchun maksimal USD)                                                                                                                                                            | Xarajatning qatʼiy yuqori chegarasi: taxminiy xarajati undan oshadigan nomzodlar tanlovdan oldin filtrlanadi. **Barcha** nomzodlar ushbu chegaradan oshganda nima yuz berishi quyidagi `X-OmniRoute-Budget-Fallback` orqali boshqariladi.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (standart, taxalluslari: `cheapest-viable`, `soft`) yoki `strict` (taxalluslari: `block`, `hard`)                                                                                              | `cheapest`: chegaradan baribir oshishiga qaramay, umumiy hisobda eng arzon nomzodga qaytadi (avvalgi xatti-harakat). `strict`: tanlashni rad etadi — ortiqcha xarajatni sezdirmasdan amalga oshirish oʻrniga, soʻrov darhol `HTTP 402` bilan muvaffaqiyatsiz tugaydi. Nomaʼlum qiymatlar eʼtiborsiz qoldiriladi.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `X-OmniRoute-Effort`          | `auto` (boshqa qiymatlar zaxiralangan)                                                                                                                                                                    | Moslashuvchan fikrlash budjeti: soʻrovda hech qanday koʻrinishdagi mulohaza yuritish maydoni (`reasoning_effort`, `reasoning`, `thinking`) boʻlmasa, shlyuz deterministik soʻrov tuzilishi signallari (foydalanuvchining oxirgi xabari uzunligi, foydalanuvchining oxirgi xabarigacha boʻlgan kontekst hajmi, oldingi vosita natijalari, vosita sikli chuqurligi) asosida `auto` qiymatini `low`/`medium`/`high` qiymatlaridan biriga aylantiradi. Signallar joriy yurish doirasida cheklanadi — foydalanuvchining oxirgi xabaridan keyingi barcha maʼlumotlar eʼtiborga olinmaydi — shu sababli vosita siklidagi har bir soʻrov bir xil darajaga ega boʻladi (har bir yurish uchun holatsiz mahkamlash, sessiya holatisiz, yuqori oqimdagi prompt-kesh prefikslarini buzishi mumkin boʻlgan sikl ichidagi oshirishsiz). Mijoz tomonidan aniq koʻrsatilgan mulohaza yuritish maydoni har doim ustun keladi. Yuqori oqimga yoʻnaltirilishi OpenAI Chat Completions shakliga (`targetFormat === FORMATS.OPENAI`) mos keladigan soʻrovlar bilan cheklangan — `reasoning_effort` OpenAI shaklidagi maydon boʻlgani uchun, Claude yoki Geminiʼga yoʻnaltirilgan soʻrovda bu sarlavha hech qanday taʼsir koʻrsatmaydi (`open-sse/handlers/chatCore/adaptiveEffortWiring.ts` fayliga qarang). |

```bash
# Eng tez profilni majburan tanlang, bu soʻrov xarajatini $0.05 bilan cheklang va ortiqcha sarflash oʻrniga qatʼiy bloklang
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

Aniqlash sof funksiya (`open-sse/services/autoCombo/requestControls.ts`) hisoblanadi;
aniqlangan qiymatlar mexanizmning mavjud `config.modePack` / `config.budgetCap` /
`config.budgetFallback` kirishlariga uzatiladi. Kombinatsiyada saqlangan `config.budgetFallback` ("strict" |
"cheapest") doimiy siyosatni belgilaydi; sarlavha uni bitta soʻrov uchun qayta belgilaydi.

## Barcha marshrutlash strategiyalari

OmniRoute kombinatsiya mexanizmi **22 ta marshrutlash strategiyasi**ni qoʻllab-quvvatlaydi (`src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES` faylida eʼlon qilingan). Auto Combo mexanizmining oʻzi `auto` strategiyasi ostida taqdim etiladi; qolganlari saqlangan kombinatsiyalar uchun mavjud.

| Strategy            | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| :------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | Aniq ustuvorlikka ega, birinchi nishondan boshlanadigan tartiblangan roʻyxat                                                                                                                                                                                                                                                                                                                                                                                       |
| `weighted`          | Har bir soʻrov uchun nishon vazniga koʻra proporsional tasodifiy tanlash; boshqa nishonlar zaxira variantlariga aylanadi (quyida koʻring)                                                                                                                                                                                                                                                                                                                          |
| `round-robin`       | Yopishqoq paketlarda nishonlar boʻylab tartib bilan aylanish (sukut boʻyicha har bir nishon uchun 3 ta muvaffaqiyat; quyida koʻring)                                                                                                                                                                                                                                                                                                                               |
| `context-relay`     | Ustuvorlik tartibi va suhbat boshqa hisobga oʻtganda kontekstni topshirish xulosasi                                                                                                                                                                                                                                                                                                                                                                                |
| `fill-first`        | Keyingisiga oʻtishdan oldin har bir nishon kvotasini toʻldirish                                                                                                                                                                                                                                                                                                                                                                                                    |
| `p2c`               | Ikkita nishonni tanlab, sogʻlomroq va tezroq nishonga ustunlik berish                                                                                                                                                                                                                                                                                                                                                                                              |
| `random`            | Har bir soʻrov uchun yangi Fisher-Yates aralashtirishi; ketma-ket soʻrovlar bir xil nishondan boshlanishi mumkin                                                                                                                                                                                                                                                                                                                                                   |
| `least-used`        | Ushbu kombinatsiyada qayd etilgan soʻrovlar soni eng kam boʻlgan nishonni tanlash (har bir model + hisob boʻyicha)                                                                                                                                                                                                                                                                                                                                                 |
| `cost-optimized`    | Katalogdagi kiruvchi token narxi eng past boʻlgan nishonni avval sinash; nomaʼlum narxlar oxiriga qoʻyiladi (yakuniy soʻrov narxi emas)                                                                                                                                                                                                                                                                                                                            |
| `reset-aware` ⭐    | Qolgan sessiya va haftalik kvota hamda tiklanish shoshilinchligi asosida baholash; deyarli teng natijalarda navbatma-navbat tanlash                                                                                                                                                                                                                                                                                                                                |
| `reset-window`      | Kvota oynasi eng tez tiklanadigan nishonlarga ustunlik berish                                                                                                                                                                                                                                                                                                                                                                                                      |
| `expiry-first`      | Kvotasi foydalanilmay qolgan holda avvalroq tugaydigan hisob sarflanadi — eng yaqin tiklanish muddati bo‘lgan eng katta qoldiq avval tanlanadi                                                                                                                                                                                                                                                                                                                     |
| `headroom`          | Qolgan kvota imkoniyati eng katta boʻlgan nishonni tanlash                                                                                                                                                                                                                                                                                                                                                                                                         |
| `quota-weighted`    | Soʻrovlarni kvota mavjudligi va bajarilayotgan yuklama asosida taqsimlash; sessiya bogʻliqligini saqlash                                                                                                                                                                                                                                                                                                                                                           |
| `strict-random`     | Har bir combo uchun aralashtirilgan koloda: har bir target qayta aralashtirishdan oldin bir marta ishlatiladi; bir siklning oxirgisi keyingisini hech qachon boshlamaydi                                                                                                                                                                                                                                                                                           |
| `auto`              | Auto Combo baholashidan foydalanish (16 omil) — **tavsiya etiladi**                                                                                                                                                                                                                                                                                                                                                                                                |
| `lkgp`              | Oxirgi ma’lum yaxshi yo‘l (oxirgi muvaffaqiyatli provider’ga biriktiriladi, keyin qoidalarga qaytadi)                                                                                                                                                                                                                                                                                                                                                              |
| `context-optimized` | Avval ma’lum bo‘lgan eng katta context oynasini sinash (aniqlangan model imkoniyatlari cheklovlari)                                                                                                                                                                                                                                                                                                                                                                |
| `cache-optimized`   | Prompt prefiksini keshda saqlashi ehtimoli yuqori bo‘lgan mos connection’ni afzal ko‘rish (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                                                                                                                |
| `fusion` 🧬         | Parallel ravishda modellar paneliga so‘rov yuborish, so‘ngra judge orqali bitta javobni sintez qilish (quyida ko‘ring)                                                                                                                                                                                                                                                                                                                                             |
| `pipeline`          | Target’larni ketma-ket ishga tushirish, har bir qadam natijasini keyingi qadam kirishiga uzatish; faqat yakuniy javob qaytariladi (#6396)                                                                                                                                                                                                                                                                                                                          |
| `jev`               | Foydalanuvchi reytingiga asoslangan afzalliklar ro‘yxati; TypeSafe Jev ushbu so‘rov uchun qaysi yozuvlar ishga tushishini belgilaydi. Avval g‘olib, qolgan ma’qullangan target’lar esa siz belgilagan tartibda qoladi. Ixtiyoriy va pullik: faqat `COMBO_JEV_STRATEGY_ENABLED` yoqilganida chaqiriladi (standart holatda o‘chiq); har bir chaqiruv api.typesafe.ai manziliga cheklangan parcha yuboradi. Mavjud bo‘lmaganda sizning tartibingizga qaytadi (#15276) |

⭐ = v3.8.0 versiyasida yangi · 🧬 = v3.8.36 versiyasida yangi

`jev` strategiyasi pullik TypeSafe chaqiruvlarini faqat `COMBO_JEV_STRATEGY_ENABLED` yoqilganida amalga oshiradi.
TypeSafe kalitining saqlangan bo‘lishi uni o‘z-o‘zidan yoqmaydi. Bayroq o‘chiq bo‘lsa, combo
ushbu chaqiruvni amalga oshirmasdan operator tartibini saqlab qoladi (`open-sse/services/combo/jevAsk.ts`).

### `weighted` semantikasi

`weighted` — har bir so‘rov uchun **mutanosib tasodifiy tanlov**
(`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), tenglashtiruvchi mexanizm emas:

- Har bir so‘rov `weight / totalWeight` ehtimoli bilan **bitta** qadamni tanlaydi; qolgan qadamlar
  ushbu so‘rov uchun zaxira zanjiri sifatida weight qiymati kamayish tartibida joylashtiriladi.
- Weight qiymati `0` bo‘lgan (yoki ko‘rsatilmagan) qadam boshqa biror qadamning
  weight qiymati 0 dan katta bo‘lganida **hech qachon tanlanmaydi** — u faqat tanlangan qadam
  muvaffaqiyatsiz bo‘lgandan keyin zaxira sifatida xizmat qilishi mumkin. Faqat barcha
  weight qiymatlari 0 bo‘lgandagina tanlov bir tekis taqsimlanadi.
- Barcha target’lari mavjud bo‘lmagan qadamlar — provider circuit breaker’ining `OPEN` holati,
  connection cooldown’i yoki model lockout’i sababli — tanlovdan oldin chiqarib tashlanadi
  (`open-sse/services/combo/targetResolution.ts`), shuning uchun bitta sog‘lom qadam vaqtincha
  har bir so‘rovda g‘olib bo‘lishi mumkin.
- `stickyWeightedLimit` (combo konfiguratsiyasi, standart qiymati `1` = o‘chiq) tanlangan
  qadamni qayta tanlashdan oldin ketma-ket shuncha muvaffaqiyat davomida biriktirib qo‘yadi.

Qat’iy aylanish uchun `round-robin`dan foydalaning; `weighted`dagi teng weight qiymatlari qat’iy emas,
statistik muvozanatni beradi.

### Agentic pipeline rejimi

Kamida ikkita modelga ega `pipeline` combo
`config.agenticOrchestration.enabled` orqali planner/executor yo‘naltirishini yoqishi mumkin. Birinchi target rejalashtirish va yakuniy javoblar uchun javob beradi;
ikkinchi target esa mijozga xos tool chaqiruvlarini chiqaradi. OmniRoute so‘rov protokolida tool-natija davomlarini aniqlaydi, planner’dan yana bir tool bosqichi kerak yoki kerak emasligini so‘raydi va executor yoki planner’ni dinamik ravishda mijozga ko‘rinadigan yakuniy qadamga aylantiradi.

Ixtiyoriy `config.agenticOrchestration.contextCompaction` har bir planner yoki executor dispatch’idan oldin alohida payload byudjetini qo‘llaydi. Uni aniq yoqing:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

Bular operator tomonidan tanlangan, seriallashtirilgan JSON belgilar byudjetlaridir; ular token context oynalari yoki upstream tomonidan kafolatlangan cheklovlar emas. Aniq model ID’lari standart qiymatni almashtiradi.
Chegaradan oshilganda kompaksiyalash bir xil tool ta’riflarini olib tashlaydi, hajmi katta tool dalillarini digest bilan qisqartiradi va eski, to‘liq tarix guruhlarini target nisbatiga qarab olib tashlaydi. U system/developer ko‘rsatmalarini, eng so‘nggi user so‘rovini, tool chaqiruvlari/natijalarini o‘z ichiga olgan oxirgi tool bosqichini hamda Gemini’ning boshidagi yo‘naltirish ko‘rsatmasini saqlab qoladi.
Yuqori darajadagi ko‘rsatmalar va tool sozlamalari saqlanadi. O‘chirilgan tarixni omission marker qayd etadi; bu semantik xulosa emas, deterministik qisqartirishdir. Agar biriktirilgan context hali ham byudjetdan oshsa, model bilan bog‘lanishdan oldin so‘rov 413 xatosini qaytaradi.
Kompaksiyalash o‘chiq bo‘lsa yoki chegara oshirilmagan bo‘lsa, so‘rov o‘zgartirilmasdan uzatiladi.

Tool-natija davomlarida OmniRoute ikkita ketma-ket yakunlangan bosqichda bir xil
tool chaqiruvlari o‘zgarmagan natijalar bilan takrorlansa yoki ikkita ketma-ket
bosqichdagi barcha aniq belgilangan natijalar muvaffaqiyatsiz bo‘lsa, bajarilishni
ham to‘xtatadi. O‘zgargan natijalar takroriy chaqiruvlarga (masalan, polling) ruxsat
beradi. Himoya yangi foydalanuvchi so‘rovida qayta tiklanadi, parallel chaqiruvlarni
bitta bosqichga guruhlaydi hamda Anthropic, Chat Completions, Responses va Gemini
tarixlarini qo‘llab-quvvatlaydi. Planner sababni oladi va yana bir tool bosqichini
so‘rasa ham, yakuniy javob uchun javobgar bo‘ladi.

Ikkinchi targetdan keyingi qo‘shimcha modellar executor zaxiralari sifatida tartiblanadi.
Muvaffaqiyatsiz HTTP javobi yoki transport istisnosi keyingi executor’ga o‘tadi; bunda
o‘sha planner qarori va native tool’lar, ammo executor’ning o‘z step prompt’i va
hal qilingan connection’i uzatiladi. Birinchi muvaffaqiyatli javob o‘zgartirilmagan
holda qaytariladi, jumladan SSE streaming ham; muvaffaqiyatli stream boshlanganidan
keyingi xatolarni bu yerda qayta urinib bo‘lmaydi. Agar barcha executor’lar
muvaffaqiyatsiz bo‘lsa, oxirgi xato qaytariladi. Client abort’lari dispatch’ni
to‘xtatadi.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

Executor bitta javobda bir nechta mustaqil chaqiruv chiqarishi mumkin. Bog‘liq
chaqiruvlar keyingi client tool-natija burilishlarida qayta ishlanadi, planner esa
har bir natijani ko‘rib chiqadi. `maxToolRounds` sukut bo‘yicha `8` ga teng va
`1`–`32` oralig‘idagi qiymatlarni qabul qiladi; bu chegaraga yetilgach, planner
mavjud eng yaxshi yakuniy javobni ishlab chiqishi kerak. Ichki planner qarorlari
buferlanadi, client’ga ko‘rsatiladigan tanlangan javob esa dastlabki streaming
afzalligini saqlab qoladi.

### `round-robin` sticky batch va account kengaytirilishi

Round-robin bosqichma-bosqich bitta so‘rov yuborish emas, batch ko‘rinishida ishlaydi:

- `stickyRoundRobinLimit` (combo config, keyin `comboStickyRoundRobinLimit`, undan
  keyin `settings.stickyRoundRobinLimit`, sukut bo‘yicha **3**) aylantirishdan oldin
  bir xil target’ni ketma-ket nechta muvaffaqiyat davomida saqlashni belgilaydi.
  Bir so‘rovlik aylantirish uchun combo override’ini `1` ga o‘rnating. Combo
  muharriri amaldagi qiymat va u qaysi qatlamdan olinganini ko‘rsatadi.
- `connectionAwareExpansion` (combo config, keyin settings, sukut bo‘yicha
  **false**) aylantirishdan oldin har bir provider-level bosqichni account’lar
  bo‘yicha target’larga ajratadi. Group-B strategiyalari (priority, weighted,
  round-robin, random, p2c, least-used, cost-optimized, lkgp, fill-first,
  strict-random, context-optimized, cache-optimized, context-relay, fusion,
  pipeline, jev) bu yoqilmaguncha provider-level ko‘rinishni saqlaydi. Combo
  muharriri inherit / on / off variantlarini taqdim etadi; inherit global
  standartdan foydalanadi (off).
- Prompt-cache locality routing (`promptCacheAffinityEnabled`, sukut bo‘yicha
  **true**) mos keluvchi cache key’lar bitta account’da qolishi uchun pinned
  connection’larni qayta tartiblaydi. U pinned per-account bosqichlar bo‘ylab
  round-robin va weighted aylantirishdan ustun turadi. Agar qat’iy aylantirish
  kerak bo‘lsa, uni Settings → Combo defaults orqali o‘chiring. Combo bo‘yicha
  alohida override mavjud emas.

Bitta modelda multi-account aylantirish uchun uchta pinned `connectionId` o‘rniga
sticky limit’i `1` bo‘lgan **bitta dynamic-account bosqichi** (`connectionId`
bo‘sh, butun pool)dan foydalaning. Pinned bosqichlar va affinity, RR hisoblagichi
oshishda davom etsa ham, bitta account’ga jamlanadi.

### Reasoning’ni ushlab turish (ixtiyoriy)

Sukut bo‘yicha combo birinchi event reasoning olib kelishi bilanoq streaming
target’ni tanlaydi. Bir muddat reasoning qilib, keyin uzilgan target stream’ni
allaqachon tanlab bo‘lgan hisoblanadi, shuning uchun combo muammosiz failover qila
olmaydi. Holdback bu imkoniyatni uni so‘ragan combo’lar uchun taqdim etadi:

- Buning uchun `COMBO_REASONING_HOLDBACK_ENABLED` feature flag’i (sukut bo‘yicha
  **off**) va combo’ning **o‘z** config’ida `retainReasoningBeforeAnswer: true`
  bo‘lishi kerak. Settings → Combo defaults uni hech qachon yoqmaydi.
- Qo‘llanish doirasi: streaming rejimidagi, bitta tanlovli Chat Completions so‘rovi,
  oddiy matnli tarix bilan (tool’lar, tool natijalari yoki media yo‘q), bog‘langan
  session yoki pinned model’siz va ketma-ket dispatch bilan (hedging yo‘q,
  himoyalangan priority target yo‘q). Boshqa barcha holatlarda bugungi xatti-harakat
  saqlanadi. U har bir target’ning first-output gate’i ichida ishlaydi, shuning
  uchun per-target timeout ham `0` dan katta bo‘lishi kerak: timeout o‘chirilgan
  bo‘lsa, holdback qo‘llanmaydi (reasoning odatdagidek stream qilinadi) va runner
  target nomi ko‘rsatilgan ogohlantirishni log qiladi.
- Target faqat reasoning, role event’lari yoki comment’larni yuborayotgan paytda
  stream ushlab turiladi. Birinchi answer token’i, tool chaqiruvi, refusal, finish
  reason yoki tanilmagan frame uni tanlaydi va ushlab turilgan har bir byte
  client’ga bir marta, tartib bilan yetkaziladi. Ko‘pi bilan **64 KiB** ushlab
  turiladi, target’ning qolgan first-output budget’i ham amal qiladi.
- Target reasoning paytida uzilsa, timeout’ga uchrasa yoki limitdan oshsa, combo
  keyingi target’ga o‘tadi. Faqat uzilish yoki timeout draft qoldiradi; overflow
  draft’ni hech qachon uzatmaydi. Draft faqat provider’i combo’dagi
  `reasoningCheckpointProviders` ro‘yxatida bo‘lgan target’ga uzatiladi: u
  credential’ga o‘xshash satrlar redakt qilingan, ishonchsiz JSON ma’lumotlari
  sifatida leading system message ichiga joylanadi. Ro‘yxatda bo‘lmagan target’ga
  yoki tool chaqirishi mumkin bo‘lgan so‘rovga dastlabki body beriladi. Imzolangan,
  shifrlangan yoki yashirilgan reasoning hech qachon draft tarkibiga kirmaydi.
- Draft faqat so‘rov davomida xotirada saqlanadi. U hech qachon log qilinmaydi va
  uni uzatadigan dispatch no-log so‘rov kabi qayta ishlanadi: hech qanday call log,
  pipeline capture yoki saqlanadigan request payload body’ni saqlab qolmaydi
  (usage hisoblagichlari va natijalar baribir qayd etiladi).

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

### Uzilgan stream’ni davom ettirish (ixtiyoriy)

Yuqoridagi holdback reasoning paytida uzilishni qayta ishlaydi. Javobning bir qismi
client’ga yetib borgach uzilish esa boshqa holat: combo uni keyingi target’da
davom ettirishi mumkin.

- Unga `COMBO_STREAM_CHECKPOINT_ENABLED` funksiya bayrog‘i (standart qiymati **off**),
  combo’ning **o‘z** konfiguratsiyasidagi `resumeStreamFromCheckpoint: true` va bo‘sh bo‘lmagan
  `reasoningCheckpointProviders` kerak; faqat ro‘yxatdagi provayderning keyingi targeti boshqaruvni o‘z zimmasiga olishi mumkin. Unga `retainReasoningBeforeAnswer` kerak emas.
- Qamrov holdback bilan bir xil (streaming, bitta tanlovli Chat Completions, oddiy matnli
  tarix, biriktirilgan sessiya yoki mahkamlangan model mavjud emas, ketma-ket dispatch).
- Har bir cut uchun bitta almashtirish, odatiy gate’lardan o‘tgan holda, `maxGlobalAttempts` slotlaridan biridan foydalanadi. U yetkazilgan matndan aniq anchor’ni aks ettirishi kerak; shundan keyin mijoz faqat undan keyingi qismini oladi. Mos keluvchi anchor bo‘lmasa yoki istalgan xatolik yuz bersa, mijoz o‘z prefix’ini saqlab qoladi va dastlabki xatolikni oladi.

Tafsilotlar, cheklovlar va ayni target’ning continuation’iga nisbatan ustuvorlik:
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

## Fusion strategiyasi

`fusion` — bitta nishonni tanlamaydigan **yagona** strategiya. U soʻrovni
**barcha panel modellariga parallel ravishda** yuboradi, soʻng sozlanadigan **hakam modeli** barcha
panel javoblaridan yagona yakuniy javobni sintez qiladi. Yuqoridagi `decolua/9router`
(OpenRouter'ning Fusion dizayni) loyihasidan koʻchirilgan; amalga oshirilishi `open-sse/services/fusion.ts` faylida.

U qanday ishlaydi:

0. **Vositali soʻrovni chetlab oʻtkazish** — `tool_choice` aniq `"none"` qilib
   belgilanmagan va boʻsh boʻlmagan `tools` massivini oʻz ichiga olgan soʻrov panelni butunlay
   chetlab oʻtadi: u oʻzgartirilmagan `tools`/`tool_choice` bilan toʻgʻridan-toʻgʻri
   bitta modelga (sozlangan hakam yoki `panel[0]`) yoʻnaltiriladi. Panel aʼzolarida vositalardan
   foydalanish imkoni yoʻq va hakamning sintez koʻrsatmasi vosita chaqiruvlarini yaratishni
   cheklaydi, shuning uchun agentli/vosita chaqiruvchi mijozlar sintezlangan matn oʻrniga
   haqiqiy vosita chaqirish qarorini oladi (#6771).
1. **Tarqatish** (faqat vositasiz soʻrovlar) — soʻrov barcha panel
   modellariga bir vaqtda yuboriladi, vositalar olib tashlangan holda oqimsiz rejim majburan
   qoʻllanadi (sintez qilish uchun hakamga toʻliq matn kerak).
2. **Kvorumdan keyingi imtiyozli yigʻish** — `minPanel` ta javob kelishi bilanoq, kechikayotganlar
   uchun qisqa imtiyoz taymeri ishga tushadi, soʻng fusion yigʻilgan barcha javoblar bilan davom etadi.
   Bu eng sekin modelning umumiy vaqtga taʼsirini cheklaydi va qatʼiy kutish vaqti bilan chegaralanadi.
3. **Hakam sintezi** — panel javoblari anonimlashtiriladi (`Source 1`, `Source 2`, … — shunda
   hakam model brendini emas, mazmunni baholaydi) va hakamga uzatiladi; u
   yakdillik / ziddiyatlar / qisman qamrov / noyob xulosalar / eʼtibordan chetda qolgan jihatlarni tahlil qiladi, soʻng
   **bitta** ishonchli javob yozadi. Hakam chaqiruvi mijozning asl
   `stream` bayrogʻi va vositalarini saqlab qoladi, shu sababli oqimli uzatish va quyi bosqichdagi vositalardan foydalanish ishlashda davom etadi.
4. **Bosqichma-bosqich soddalashish** — 0 ta panel javobi → `503`; aynan 1 ta saqlanib qolgan javob
   → oʻsha javob toʻgʻridan-toʻgʻri qaytariladi (birlashtirish uchun hech narsa yoʻq); bitta modelli panel toʻgʻridan-toʻgʻri javob beradi.

Panel aʼzosi boshqa komboga ishora qiluvchi `combo-ref` bosqichi (`{kind: "combo-ref", comboName: "..."}`) ham
boʻlishi mumkin — u **bitta qora quti panel ovozi** sifatida yechiladi (koʻrsatilgan komboning
oʻz nishonlariga tarqatish emas, balki unga toʻliq rekursiv yoʻnaltirish) va boshqa barcha combo-ref ishlatuvchi
strategiyalarda mavjud boʻlgan chuqurlik/sikl himoyasidan foydalanadi (#6764).

### Sozlash

Komboning `config` blobida sozlanadi (sxema migratsiyasi talab qilinmaydi — u mavjud
`combos` jadvalidan qayta foydalanadi):

| Maydon                                   | Tur      | Standart qiymat       | Maqsad                                                                                                                       |
| :--------------------------------------- | :------- | :-------------------- | :--------------------------------------------------------------------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | birinchi panel modeli | Yakuniy javobni sintez qiladigan model                                                                                       |
| `config.fusionTuning.minPanel`           | `number` | `2`                   | Imtiyoz taymeri boshlanishidan oldin talab qilinadigan muvaffaqiyatli javoblar soni (`[2, panelSize]` oraligʻida cheklanadi) |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`                | Kvorumga erishilgach, kechikayotganlarni qancha vaqt kutish kerak                                                            |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`               | Bitta qotib qolgan model soʻrovni toʻxtatib qoʻymasligi uchun mutlaq chegara                                                 |

Standart qiymatlar `FUSION_DEFAULTS` ichida (`open-sse/services/fusion.ts`) joylashgan.

### Misol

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

Soʻng uni boshqa har qanday kombo kabi chaqiring: `{"model":"fusion-panel","messages":[...]}`.

## Virtual Auto-Combo fabrikasi

Auto Combo mexanizmi oldindan belgilangan kombinatsiyalarni talab qilmaydi. Buning o‘rniga, `open-sse/services/autoCombo/virtualFactory.ts` nomzodlarni dinamik ravishda yaratadi:

1. `getProviderConnections({ isActive: true })` orqali barcha yoqilgan ulanishlarni oladi
2. Yaroqli hisob ma’lumotlariga ega ulanishlarni filtrlab oladi (API kaliti yoki `hasUsableOAuthToken()` orqali muddati tugamagan OAuth tokeni)
3. Modellarning mavjudligi va narxlarini aniqlash uchun `getProviderRegistry()` bilan o‘zaro tekshiradi
4. Har bir `(provider, model, connection)` korteji uchun `VirtualAutoComboCandidate` yaratadi
5. Jo‘natish nishoni sifatida `connection.defaultModel`ni (yoki registrdagi birinchi modelni) tanlaydi
6. Har bir nomzodni 16 omilli `scorePool()` va variantning vaznlar to‘plamidan foydalanib baholaydi
7. Natijada hosil bo‘lgan xotiradagi `AutoComboConfig`ni `handleComboChat()` uchun qaytaradi — ma’lumotlar bazasiga hech qachon saqlanmaydi

Bu shuni anglatadiki, **`auto/*` yoqilgan yangi provayderni qo‘shish nomzodlar to‘plamini avtomatik ravishda kengaytiradi** — kombinatsiyani qo‘lda tahrirlash talab qilinmaydi. Virtual kombinatsiya har bir so‘rov uchun qayta yaratiladi, shu sababli yangi qo‘shilgan yoki holati yangidan tiklangan ulanishlar darhol hisobga olinadi.

## O‘z-o‘zini tiklash

- **Vaqtinchalik chiqarib tashlash**: Baho < 0.2 → 5 daqiqaga chiqarib tashlanadi (bosqichma-bosqich ortuvchi kutish, ko‘pi bilan 30 daqiqa)
- **Avtomatik uzgich holatini hisobga olish**: OPEN → avtomatik chiqarib tashlanadi; HALF_OPEN → sinov so‘rovlari
- **Nosozlik rejimi**: >50% OPEN → tadqiqot o‘chiriladi, barqarorlik maksimal darajaga oshiriladi
- **Sovish davridan keyingi tiklanish**: Chiqarib tashlash muddati tugagach, birinchi so‘rov qisqartirilgan kutish vaqti bilan yuboriladigan «sinov» so‘rovi bo‘ladi

## Bandit usulidagi tadqiqot

So‘rovlarning 5%i (sozlanishi mumkin) tadqiqot maqsadida tasodifiy provayderlarga yo‘naltiriladi. Nosozlik rejimida o‘chiriladi.

## API

**`POST /api/combos/auto` uchun maxsus endpoint mavjud emas** — Auto-Combo ikki usulda ishlatiladi:

1. **Konfiguratsiyasiz (tavsiya etiladi):** `model: "auto"` yoki `model: "auto/<variant>"` bilan istalgan chat completion so‘rovini yuboring. Virtual factory har bir so‘rov uchun combo yaratadi — saqlash ham, API chaqiruvlari ham kerak emas.

2. **`strategy: "auto"` bilan saqlangan combo:** `POST /api/combos` orqali oddiy combo yarating va `strategy: "auto"` hamda `config.auto.weights` / `config.auto.candidatePool` qiymatlarini belgilang. Xuddi shu scoring engine ishlatiladi; combo `combos` ichida saqlanadi va ID orqali qayta ishlatilishi mumkin.

Aniqlash uchun `GET /api/combos/auto` barcha variantlarni ularning aniqlangan candidate pool’i hamda `context_length` / `max_output_tokens` qiymatlari bilan ro‘yxatlaydi — bu qiymatlar candidate pool oynalaridagi MAX qiymatidir. Klientlar (masalan, opencode plagini) `0` o‘rniga ushbu qiymatlarni e’lon qilishi kerak: nol kontekst opencode’ning auto-compaction funksiyasini butunlay o‘chiradi va sessiyalar gateway tarixni tozalab, kontekstni yo‘q qilguniga qadar o‘sishiga imkon beradi. MAX qiymatini e’lon qilish xavfsiz, chunki auto-combo kontekst pre-filter’i hajmi katta so‘rovlarni katta oynali candidate’larga yo‘naltiradi.

```bash
# Konfiguratsiyasiz foydalanish (combo yaratish shart emas)
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto/coding","messages":[{"role":"user","content":"Hello"}]}'

# Oddiy combos endpoint orqali saqlangan auto combo
curl -X POST http://localhost:20128/api/combos \
  -H "Content-Type: application/json" \
  -d '{"id":"my-auto","name":"Auto Coder","strategy":"auto","config":{"auto":{"candidatePool":["anthropic","google","openai"],"weights":{"quota":0.15,"health":0.3,"costInv":0.05,"latencyInv":0.35,"taskFit":0.1,"stability":0,"tierPriority":0.05}}}}'
```

### Auto router strategiyalari

Saqlangan `strategy: "auto"` combo’lar `config.routerStrategy` (yoki eski
`config.auto.routerStrategy`) qiymatini quyidagilardan biriga o‘rnatishi mumkin:

- `rules` — standart weighted scoring
- `score` — sozlangan weighted score qiymati eng yuqori bo‘lganini tanlaydi. To‘liq tengliklarda sozlangan
  candidate tartibi saqlanadi; mavjud `explorationRate` to‘liq ranked pool’dan tanlaydi.
- `cost` / `eco` — eng arzon sog‘lom provider
- `latency` / `fast` — ishonchlilik jarimasi hisobga olingan holda eng past p95 latency
- `sla-aware` / `sla` — p95 latency, xatolik darajasi va ixtiyoriy
  cost SLO’larini qanoatlantiradigan candidate’larni afzal ko‘radi
- `lkgp` — oxirgi ma’lum yaxshi provider’ni birinchi o‘ringa qo‘yadi
- `nadir` — prompt pool’dagi qaysi modelga muhtojligini [Nadir](https://getnadir.com) qaror API’sidan so‘raydi; ixtiyoriy, ishlamasa `rules` ga qaytadi
- `decision` — sozlangan decider’dan (TypeSafe System One, o‘zingizning decision URL’ingiz yoki combo’ning o‘z modellaridan biri) pool’dagi qaysi model so‘rovga mos kelishini so‘raydi; standart bo‘yicha o‘chirilgan `COMBO_DECISION_ROUTER_ENABLED` flag’i ortida ishlaydi, ishlamasa `rules` ga qaytadi

### Router strategiyalari batafsil

Auto-combo engine `config.routerStrategy` (yoki eski `config.auto.routerStrategy`) orqali
almashtirishingiz mumkin bo‘lgan 7 ta plaginli **RouterStrategy** implementatsiyasini taqdim etadi.
Har bir strategiya `RoutingContext` (task type, tool/vision hint’lari, token taxmini, ixtiyoriy SLA policy,
ixtiyoriy oxirgi ma’lum yaxshi provider) asosida candidate pool’dan bitta provider tanlaydi.

#### 1. `rules` (standart) — 16 faktorli weighted scoring

Mavjud scoring engine’ni o‘raydi. `OPEN` circuit-breaker holatidagi
candidate’larni chiqarib tashlaydi, so‘ng joriy task type va `getTaskFitness()` bilan
`scorePool()` ni ishga tushirib, eng yuqori score’ga ega provider’ni tanlaydi.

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

**Qachon foydalanish kerak**: Standart holat. Barcha signallar o‘rtasida muvozanatli
kelishuvni xohlaganingizda foydalaning.

**Alias**: `rules` (alias mavjud emas)

---

#### 2. `cost` / `eco` — eng arzon sog‘lom provider

Candidate pool’ni `costPer1MTokens` bo‘yicha (o‘sish tartibida) saralaydi va eng arzonini
tanlaydi. Avval `OPEN` candidate’larni chiqarib tashlaydi.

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

**Qachon foydalanish kerak**: Xarajatga sezgir workload’lar, batch processing yoki
fon vazifalari uchun.

**Aliaslar**: `cost`, `eco`

---

#### 3. `latency` / `fast` — ishonchlilik jarimasi bilan eng past p95 latency

`p95LatencyMs + (errorRate * 1000)` bo‘yicha saralaydi. Xatolik darajasi jarimasi
nominal latency’si past bo‘lsa ham, ishonchsiz provider’larning reytingda pastroq
joylashishini ta’minlaydi.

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

**Qachon foydalanish kerak**: Real vaqt chat’i, autocomplete yoki
interaktiv coding assistant’lar kabi latency’ga sezgir workload’lar uchun.

**Aliaslar**: `latency`, `fast`

---

#### 4. `sla-aware` / `sla` — latency/error/cost SLO talablariga muvofiqlik

Har bir candidate’ni sozlangan SLO policy’sini qanchalik yaxshi
qanoatlantirishiga qarab baholaydi:

| Omil               | Og‘irlik | Formula                                                     |
| ------------------ | -------- | ----------------------------------------------------------- |
| Kechikish bahosi   | 35%      | `threshold / max(value, ε)`                                 |
| Xatolar bahosi     | 35%      | `threshold / max(value, ε)`                                 |
| Sog‘lomlik bahosi  | 15%      | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN)           |
| Xarajat bahosi     | 10%      | `threshold / max(value, ε)` yoki teskari normallashtirilgan |
| Barqarorlik bahosi | 5%       | kechikish standart og‘ishining teskari normallashtirilgani  |

`hardConstraints: true` bo‘lganda, nomzodlar avvalo **buzilish bahosi**
(istalgan SLO’dan qanchalik oshib ketgani), so‘ngra kompozit baho bo‘yicha saralanadi. Aks holda, faqat
kompozit baho hisobga olinadi.

```ts
class SLAStrategyImpl implements RouterStrategy {
  readonly name = "sla-aware";
  readonly description =
    "Selects the provider most likely to satisfy latency, error-rate, and cost SLOs";

  select(pool, context) {
    // ... har bir nomzodga quyidagi siyosat bo‘yicha baho beradi: { targetP95Ms, maxErrorRate, maxCostPer1MTokens, hardConstraints }
  }
}
```

**SLA maydonlari** (combo konfiguratsiyasida o‘rnatiladi):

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

**Qachon foydalanish kerak**: Kechikish, xatolik darajasi yoki xarajat budjetlari qat’iy bo‘lgan ishlab chiqarish yuklamalari uchun.

**Taxalluslar**: `sla-aware`, `sla`

---

#### 5. `lkgp` — avval oxirgi ma’lum yaxshi provayder

Avval **oxirgi ma’lum yaxshi provayder**ni (agar o‘rnatilgan bo‘lsa) sinab ko‘radi, so‘ng
`rules` strategiyasiga qaytadi. Sessiya yopishqoqligi uchun foydali — suhbatdagi keyingi
so‘rovlarni ham ayni provayder qayta ishlaydi.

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

    // rules strategiyasiga qaytish
    return getStrategy("rules").select(pool, context);
  }
}
```

**Qachon foydalanish kerak**: Bir xil provayder keyingi so‘rovlarni qayta ishlashi kerak bo‘lgan
ko‘p bosqichli suhbatlarda (masalan, keshlash, kontekst uzluksizligi yoki narxlar
izchilligi uchun).

**Taxallus**: `lkgp` (taxallusi yo‘q)

---

#### 6. `nadir` — Nadir orqali promptdan xabardor model tanlovi

Yuqoridagi har bir strategiya nomzodlarni o‘z telemetriyasi asosida saralaydi; ularning hech biri
so‘rovni o‘qimaydi. `nadir` oxirgi foydalanuvchi navbatini hamda pooldagi model identifikatorlarini
[Nadir](https://getnadir.com) qarorlar API’siga (`POST /v1/bucket`) yuboradi va Nadir
menyudan tanlagan modelga yo‘naltiradi (`simple` → imkoniyatli modellar ichidagi eng arzon model,
`complex` → frontier modeli). Ushbu modelga xizmat ko‘rsatuvchi ulanishni baribir `rules` tanlaydi,
shuning uchun kvota, sog‘lomlik va xarajat qaysi hisob qaydnomasidan foydalanilishini belgilashda
davom etadi.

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

`OMNIROUTE_NADIR_API_KEY` va `OMNIROUTE_NADIR_BASE_URL` ikkita satr uchun muhitdagi zaxira
qiymatlardir. `baseUrl` faqat o‘z serveringizda joylashtirilgan Nadir uchun kerak
(oxiridagi `/v1` qabul qilinadi). Kalitsiz chaqiruvlar IP bo‘yicha tezlik cheklovi o‘rnatilgan
Nadir’ning anonim darajasiga tushadi. Kalit bilan
([kalit yarating](https://app.getnadir.com/dashboard/api-keys)) har bir qaror Nadir
boshqaruv panelida qayd etiladi. To‘liq sozlash va tekshirish:
[getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

Tizimdan tashqariga chiqadigan ma’lumotlar: oxirgi foydalanuvchi xabarining matni (dastlabki 16 ming
belgi), nomzod modellar identifikatorlari va `source: "omniroute"` kanal tegi. Tizim prompti,
tarix, vositalar yoki sarlavhalar yuborilmaydi.

Xatolik holatidagi xatti-harakat fail-open tamoyiliga asoslanadi: vaqt tugashi (standart qiymat
2000 ms), 2xx bo‘lmagan javob, ulanib bo‘lmaydigan host, noto‘g‘ri formatdagi javob yoki pooldan
tashqaridagi tanlov `rules` qaroriga olib keladi va sabab oldiga `NadirStrategy: fallback (…)`
qo‘shiladi. Muvaffaqiyatsiz chaqiruvdan so‘ng strategiya 30 soniya davomida tarmoqni chetlab o‘tadi,
shuning uchun uzilish har bir so‘rov uchun bittadan emas, har 30 soniyada bittadan vaqt tugashiga
olib keladi. Marshrutlash hodisalari `strategy: "nadir"`ni faqat tanlovni Nadir amalga oshirgan
hollarda qayd etadi.

**Qachon foydalanish kerak**: Turli darajadagi modellarni (kichik, o‘rta va frontier model)
qamrab olgan pooldagi murakkabligi aralash trafik uchun; bunda doimo frontier modeldan foydalanish
xarajatini kamaytirmoqchi bo‘lasiz.

**Taxallus**: `nadir` (taxallusi yo‘q)

---

#### 7. `decision` — ulanadigan qaror qabul qiluvchi modelni tanlaydi

`decision` **qaror qabul qiluvchidan** pooldagi qaysi model so‘rovga mos kelishini so‘raydi, so‘ng
poolni shu modelgacha qisqartiradi va ulanishni `rules`ga tanlatadi (kvota, sog‘lomlik va xarajat
baribir hisob qaydnomasini tanlaydi). Qaror qabul qiluvchi combo’ning decision blokida o‘rnatiladi —
router sozlamalari `config`ning yuqori qismida bo‘lsa (boshqaruv paneli yozadigan ko‘rinish),
`config.decision` orqali yoki `config.auto.routerStrategy` yonidagi
`config.auto.decision` orqali:

| `decider`     | Kim javob beradi                                                                                                                         | Kerak bo‘ladi                                         |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`), standart model `jev-latest`                                           | `typesafe` ulanishi yoki muhit kaliti                 |
| `http`        | `baseUrl` manzilidagi o‘zingizning decider’ingiz: `wire: "systemone"` (`{baseUrl}/v1/systemone`) yoki `"openai-chat"` (chat completions) | `baseUrl` + `model`; kalit ixtiyoriy                  |
| `combo-model` | provayder modellaringizdan biri, fusion judge kabi jarayon ichida chaqiriladi                                                            | `model`, `provider/model` ko‘rinishida (`combo` emas) |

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

Maydonlar (saqlash vaqtida va yana so‘rov vaqtida qat’iy sxema orqali tekshiriladi):

- `decider` — `systemone`, `http` yoki `combo-model`.
- `model` — TypeSafe modeli, URL manzilingizdagi qaror modeli yoki
  `combo-model` chaqiruvi uchun `provider/model` (200 belgigacha).
- `baseUrl` — faqat `http`: 500 belgigacha bo‘lgan, hisob ma’lumotlari,
  so‘rov parametrlari yoki fragmentisiz `http(s)` URL. Ushbu OmniRoute’ga
  (`loopback` + `PORT`) ko‘rsatuvchi URL rad etiladi.
- `wire` — faqat `http`: `systemone` (standart) yoki `openai-chat`.
- `connectionId` — kaliti ishlatiladigan saqlangan ulanish (faqat chaqiruvchi API
  kalitiga ruxsat etilgan ulanishlar ichida). U bo‘lmasa, `systemone` `typesafe`
  ulanishini o‘qiydi, barcha tarmoq decider’lari esa `OMNIROUTE_DECISION_API_KEY` ga
  qaytadi. `apiKey` maydoni mavjud emas: kalit hech qachon combo’da saqlanmaydi.
- `timeoutMs` — butun son, 100–5000, standart qiymati 2000.
- `minConfidence` — 0–1; ishonchliligi pastroq javob `rules` ga qaytadi (ishonchlilik
  haqida xabar bermaydigan decider 0 deb hisoblanadi).
- `descriptions` — 50 tagacha yozuv (kalit 300 tagacha, matn 1000 belgigacha),
  model identifikatori yoki `provider/model` bo‘yicha indekslanadi; ko‘rsatilmagan
  yozuvlarga yaratilgan xarajat darajasi tavsifi beriladi.

**Bayroq.** `COMBO_DECISION_ROUTER_ENABLED` (standart qiymati `false`) barcha decider’larni
boshqaradi. U o‘chirilgan paytda `decision` combo hech qanday hisob ma’lumotini
o‘qimaydi, chaqiruvni amalga oshirmaydi va `rules` yordamida yo‘naltiradi; jurnalda
`fallback (disabled)` ko‘rsatiladi. Saqlangan kalitning o‘zi uni yoqmaydi.
`decision` bloki bo‘lmagan combo’larga bu umuman ta’sir qilmaydi.

**Qutidan tashqariga nima chiqadi.** Faqat oxirgi foydalanuvchi xabarining matni (8000
belgigacha; chat/Claude uchun `messages` yoki Responses uchun `input`) hamda
tavsiflari bilan model identifikatorlari menyusi yuboriladi. Tizim prompti,
Responses `instructions`, vositalar, tarix, sarlavhalar yoki hisob ma’lumotlari hech
qachon yuborilmaydi. Tarmoq chaqiruvlari provayderning chiqish trafigini nazorat
qiluvchi himoyasi orqali amalga oshiriladi; qayta urinishlar va yo‘naltirishlar yo‘q,
javob hajmi 64 KB bilan cheklangan. `combo-model` chaqiruvi oqimsiz, vositalarsiz,
`temperature: 0` bilan va 256 tokenlik byudjetda amalga oshiriladi; qaror chaqiruvi
ichida boshlangan qaror rad etiladi.

**Xatolik holatidagi xatti-harakat** fail-open tamoyiliga asoslanadi: har qanday
xatolik `rules` qaroriga olib keladi va sabab
`decision(<decider>): fallback (<reason>)` ko‘rinishida bo‘ladi; bunda `<reason>` quyidagilardan
biri bo‘ladi: `disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`,
`invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion`,
`low_confidence`, `single_option` yoki `no_user_text`. Timeout, HTTP xatosi yoki tarmoq
xatosidan so‘ng endpoint 30 soniyaga o‘tkazib yuboriladi. Muvaffaqiyatli tanlov
`decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)` ko‘rinishida
bo‘ladi. Hech qanday URL, kalit, prompt yoki upstream tanasi jurnalga yozilmaydi.

Router strategiyasi `decision` bo‘lganda combo builder ushbu maydonlarni ko‘rsatadi;
yaratilgan tavsiflar joy to‘ldiruvchi sifatida beriladi va **Test decision** tugmasi
saqlanmagan sozlamalar bilan `POST /api/combos/decision-preview` ga bir marta
chaqiruv yuboradi (xuddi shu bayroq qo‘llanadi).

**Qachon foydalanish kerak**: aralash qiyinlikdagi trafikda darajani aynan Nadir emas,
siz tanlagan klassifikator har bir so‘rov uchun tanlashi kerak bo‘lganda.

**Taxallus**: `decision` (taxallus yo‘q)

---

### Maxsus router strategiyalari

Ommaviy API orqali o‘zingizning `RouterStrategy` amalga oshirishingizni ro‘yxatdan
o‘tkazishingiz mumkin:

```ts
import {
  registerStrategy,
  type RouterStrategy,
} from "@omniroute/open-sse/services/autoCombo/routerStrategy";

class MyCustomStrategy implements RouterStrategy {
  readonly name = "my-custom";
  readonly description = "My custom routing strategy";

  select(pool, context) {
    // Bu yerga yo‘naltirish mantiqingizni yozing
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

So‘ng undan foydalaning:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### Router strategiyasini tanlash bo‘yicha qo‘llanma

| Foydalanish holati            | Strategiya  | Sabab                                                 |
| ----------------------------- | ----------- | ----------------------------------------------------- |
| Muvozanatlangan yuklama       | `rules`     | Standart — barcha omillarni hisobga oladi             |
| Xarajatni minimallashtirish   | `cost`      | Har doim eng arzonini tanlaydi                        |
| Kechikishni minimallashtirish | `latency`   | Ishonchli provayderlar ichidan eng tezkorini tanlaydi |
| Qat’iy SLO’lar                | `sla-aware` | p95/xatolik/xarajat chegaralari bo‘yicha filtrlash    |
| Ko‘p navbatli chat            | `lkgp`      | Sessiyaga yopishib qolish                             |
| Aralash qiyinlik              | `nadir`     | Har bir prompt uchun model darajasini tanlaydi        |
| O‘z klassifikatoringiz        | `decision`  | Modellarni sizning decider’ingiz tanlaydi             |

SLA-aware maydonlari:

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

## Vazifaga moslik

30 dan ortiq model 6 ta vazifa turi (`coding`, `review`, `planning`, `analysis`, `debugging`, `documentation`) boʻyicha baholangan. Joker belgili andozalarni qoʻllab-quvvatlaydi (masalan, `*-coder` → kodlash uchun yuqori ball).

## Auto variantlari xulosasi

`AutoVariant` in `autoPrefix.ts` **7 ta qiymat**ni (`coding`, `fast`, `cheap`, `offline`,
`smart`, `lkgp`, `chaos`) e'lon qiladi. `parseAutoPrefix()` tomonidan
`variant: undefined` sifatida qayta ishlanadigan oddiy `auto` hamda `builtinCatalog.ts` dagi
`FLAT_TIER_OVERLAY_IDS` tarkibidagi ikkita tekis daraja overlay'i — `auto/subscription` va
`auto/thrifty` — bilan birgalikda **10 ta tekis model ID** mavjud:

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`,
`auto/chaos`, `auto/subscription`, `auto/thrifty`

Bulardan tashqari, `auto/<category>[:<tier>]` kompozitsiyalari, model oilasi ID'lari (masalan,
`auto/claude-opus`) hamda `builtinCatalog.ts` dagi `auto/best-*` / `auto/pro-*` taxalluslari ham
yechiladi.

## Darajalar Auto-Combo bilan qanday ishlaydi

16 omilli baholash funksiyasi (`open-sse/services/autoCombo/scoring.ts`) darajaga
mansublikni ikkita signal sifatida ko‘rib chiqadi: `tierPriority` (0.0476) va `tierAffinity` (0.0476). To‘liq
`DEFAULT_WEIGHTS` to‘plami uchun yuqoridagi kanonik [baholash omillari jadvali](#how-it-works-persisted-auto-combos)ga qarang — har bir paket uchun alohida sozlamalar (ship-fast/cost-saver/quality-first/
offline-friendly) “Har bir paket uchun vazn profillari” jadvalida keltirilgan.

Darajaning o‘zi Tier 1’ni birinchi bo‘lishga **majburlamaydi** — agar Tier 1 kechikishi yuqori bo‘lsa yoki
xarajat va sifat nisbati maqbul bo‘lmasa, Tier 2 ustun keladi. Darajalar tartibini majburan qo‘llash uchun
`priority` kombinatsiya strategiyasidan foydalaning va provayderlarni daraja bo‘yicha joylashtiring.

Tier 1’ni (obunani) kuchli afzal ko‘rish uchun `tierPriority` vaznini oshiring:

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

Daraja ta’riflari va provayderlar tasnifi uchun [`docs/guides/TIERS.md`](../guides/TIERS.md)ga qarang.

## Testlash va qamrov

### Deterministik marshrutlash-qarori matritsasi (`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts` haqiqiy combo pipeline va mock qilingan upstream orqali qamrab olingan ommaviy strategiyalarning marshrutlash **qarorini** end-to-end tarzda tasdiqlaydi.
Qamrov quyidagilarni o‘z ichiga oladi:

- 22 ta ommaviy `ROUTING_STRATEGY_VALUES` strategiyasidan 18 tasi (ordered, weighted, cost, context,
  fusion, …); `quota-weighted`, `cache-optimized`, `pipeline` va `jev` matritsa tomonidan sinovdan o‘tkazilmaydi va o‘z unit testlariga tayanadi.
- `quota-share` (ichki) end-to-end: haqiqiy `selectQuotaShareTarget` seam’i (`registerQuotaFetcher` / `setLKGP` /
  `__setHeadroomSaturationFetcherForTests`) orqali DRR adolatliligi + to‘yinganlikni past ustuvorlikka tushirish.
- Har qanday target soni bo‘ylab `context-relay` universal-handoff qamrovi.

Ushbu to‘plam CI’da (`test:integration` job) `--test-concurrency=1` va
`--test-force-exit` parametrlari bilan ishga tushadi, shuning uchun u deterministik bo‘lib, jonli credentiallarni talab qilmaydi.

### Cheklangan jonli smoke testi (CI’da EMAS — haqiqiy providerlar)

| Buyruq                                 | U nima qiladi                                                                                                           |
| :------------------------------------- | :---------------------------------------------------------------------------------------------------------------------- |
| `npm run test:combo:live`              | `RUN_COMBO_LIVE=1` bilan jarayon ichidagi haqiqiy marshrutlashni ishga tushiradi; jonli OmniRoute DB’dan snapshot oladi |
| `npm run test:combo:live:vps`          | Jonli OmniRoute serveriga HTTP so‘rovlarini yuboradi (`COMBO_LIVE_BASE_URL` ni o‘rnating)                               |
| `npm run test:combo:live:vps:failover` | Xuddi shu, ammo ataylab yuzaga keltirilgan failover ssenariylari bilan                                                  |

Ushbu smoke testlar haqiqiy wire path’ni (combo → provider → completion) sinovdan o‘tkazadi. Ular
jonli credentiallar va VPS’ga kirishni talab qilgani sababli ataylab CI’dan chiqarib tashlangan.

## Fayllar

| Fayl                                                      | Maqsad                                                                                                                                      |
| :-------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------ |
| `open-sse/services/autoCombo/scoring.ts`                  | 16 faktorli ball funksiyasi, `DEFAULT_WEIGHTS`, hovuz normasi                                                                               |
| `open-sse/services/autoCombo/taskFitness.ts`              | Model × vazifasi fitnes qidiruvi                                                                                                            |
| `open-sse/services/autoCombo/engine.ts`                   | Tanlov mantig'i, bandit, byudjet qopqog'i                                                                                                   |
| `open-sse/services/autoCombo/selfHealing.ts`              | Istisno qilish, problar, hodisa rejimi                                                                                                      |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 ta vazn profili (tezkor, tejamkorlik, sifat birinchi navbatda, oflayn rejimda qulay, ishonchlilik birinchi navbatda, tartibsizlik rejimi) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | `auto/` prefiksi parser + 6 varianti                                                                                                        |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Jonli ulanishlardan xotirada `AutoComboConfig` quradi                                                                                       |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Provayder registrini masxara qilish uchun sinov kancasi                                                                                     |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22 strategiya)                                                                                                   |
| `src/sse/handlers/chat.ts`                                | Integratsiya: avto-prefiks qisqa tutashuvi                                                                                                  |
