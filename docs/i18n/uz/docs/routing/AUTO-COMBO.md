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

## Rejimlar to'plami

`open-sse/services/autoCombo/modePacks.ts` da oldindan belgilangan 6 ta vazn profili. Har bir to'plam bir maqsadga yo'naltirilgan tanlov uchun standart og'irliklarni to'g'ridan-to'g'ri almashtiradi. Har bir to'plam allaqachon `1.0` ga yig'iladi (to'rtta o'nli kasrda chop etilgan `0.9999` ), shuning uchun to'plam faol bo'lganda — `normalizeScoringWeights()` qiymatlar yaxlitlash uchun to'lovchi qo'llaydi.

| Faktor                | tez        | tejamkor   | sifat - birinchi navbatda | oflayn rejimga mos | ishonchlilik - birinchi navbatda | tartibsizlik rejimi |
| :-------------------- | :--------- | :--------- | :------------------------ | :----------------- | :------------------------------- | :------------------ |
| `quota`               | 0.1133     | 0.1133     | 0.0752                    | **0.3324**         | 0.1133                           | 0.0376              |
| `health`              | 0.2667     | 0.1810     | 0.1714                    | 0.2667             | **0.3524**                       | **0.4000**          |
| `costInv`             | 0.0276     | **0.3324** | 0.0276                    | 0.0752             | 0.0181                           | 0.0140              |
| `latencyInv`          | **0.3048** | 0.0476     | 0.0476                    | 0.0476             | 0.0476                           | 0.0186              |
| `taskFit`             | 0.0952     | 0.0952     | **0.3524**                | 0.0000             | 0.0952                           | 0.1905              |
| `stability`           | 0.0000     | 0.0476     | 0.1429                    | 0.0952             | 0.1905                           | 0.1714              |
| `tierPriority`        | 0.0376     | 0.0376     | 0.0276                    | 0.0376             | 0.0276                           | 0.0040              |
| `tierAffinity`        | 0.0000     | 0.0000     | 0.0000                    | 0.0000             | 0.0000                           | 0.0000              |
| `specificityMatch`    | 0.0000     | 0.0000     | 0.0000                    | 0.0000             | 0.0000                           | 0.0000              |
| `contextAffinity`     | 0.0095     | 0.0000     | 0.0000                    | 0.0000             | 0.0000                           | 0.0186              |
| `sessionAvailability` | 0.0476     | 0.0476     | 0.0476                    | 0.0476             | 0.0476                           | 0.0476              |
| `resetWindowAffinity` | 0.0000     | 0.0000     | 0.0000                    | 0.0000             | 0.0000                           | 0.0000              |
| `connectionDensity`   | 0.0476     | 0.0476     | 0.0476                    | 0.0476             | 0.0476                           | 0.0476              |
| `quality`             | 0.02       | 0.02       | **0.03**                  | 0.02               | 0.02                             | 0.02                |
| `reliability`         | 0.03       | 0.03       | 0.03                      | 0.03               | **0.04**                         | 0.03                |

Eslatmalar:

- **Paketlarda `quality` va `reliability` bor** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`) va vazn xaritasini butunlay almashtiring (`weights = pack`, birlashma emas). `DEFAULT_WEIGHTS` `quality 0.03 / reliability 0` olib yuradi; `balanced`/`default` tanlash bu standart qiymatlarni saqlab qoladi, paketni tanlash yuqoridagi paket qiymatlaridan foydalanadi. Sovuq hovuzda (hali kuzatuvlar yo'q, shuning uchun `quality 0.5` va `reliability 1`) bu ikki omil umumiy to'plam ostida `+0.04` (`0.03 + 0.01`), `quality-first` ostida `+0.045` va `+0.05` ostida `reliability-first` qo'shadi.
- `tierAffinity`, `specificityMatch` va `resetWindowAffinity` har bir paketda aniq `0`.
- Bir qarashda har bir to'plamning urg'usi:
  - **tez** → latencyInv 0,3048 + sog‘lik 0,2667 (past kechikish, sog‘lom ulanishlar)
  - **tejamkor** → costInv 0.3324 (eng arzon tokenlar yutadi)
  - **sifat - birinchi navbatda** → taskFit 0,3524 + barqarorligi 0,1429 + sifat 0,03, har qanday paketning eng yuqorisi (topshiriq uchun eng yaxshi model, izchil)
  - **oflayn rejimga mos** → kvotasi 0,3324 + sog'lik 0,2667 ( speed/cost dan qat'iy nazar maksimal bosh maydoni)
  - **ishonchlilik - birinchi navbatda** → sog'ligi 0,3524 + barqarorligi 0,1905 + ishonchliligi 0,04, har qanday paketning eng yuqorisi (eng kam kutilmagan hodisalar)
  - **tartibsizlik rejimi** → sog'ligi 0,4000 + taskFit 0,1905 ( `auto/chaos` vazn to'plami o'z panel a'zolariga tayinlanadi; parallel fan-out bu og'irliklarni o'qimaydi va bu nosozlik profili emas, [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) qarang)

### Har bir so'rov uchun boshqaruv elementlari (sarlavhalar) — #6023 / #6024 / #6025 / #3470

`auto` kombinatsiyasini boshqarish mumkin** so'rov bo'yicha** kombinatsiyalangan saqlangan konfiguratsiyani o'zgartirmasdan uchta sarlavha orqali. Bular faqat `auto` strategiyasiga va faqat ularni olib boradigan so'rov uchun amal qiladi; sarlavha yo'q bo'lganda kombinatsiyaning saqlangan `modePack`/`budgetCap`/`budgetFallback` dan foydalaniladi.

| Sarlavha                      | Qabul qiladi                                                                                                                                                                                              | Effekt                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| :---------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `X-OmniRoute-Mode`            | oldindan oʻrnatilgan taxallus (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) yoki xom toʻplam nomi (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Bu soʻrov uchun reyting ogʻirliklarini bekor qiladi. `balanced`/`default` standart og'irliklarni majburlaydi (to'plam yo'q). Noma'lum qiymatlar e'tiborga olinmaydi (konfiguratsiya saqlanib qolgan).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `X-OmniRoute-Budget`          | ijobiy raqam (har bir so'rov uchun maksimal USD )                                                                                                                                                         | Qattiq xarajat chegarasi: taxminiy qiymati undan oshadigan nomzodlar tanlovdan oldin filtrlanadi. Qachon nima bo'ladi** har** nomzod undan oshib ketgani quyida `X-OmniRoute-Budget-Fallback` tomonidan nazorat qilinadi.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (standart, taxalluslar: `cheapest-viable`, `soft`) yoki `strict` (taxalluslar: `block`, `hard`)                                                                                                | `cheapest`: u hali ham chegaradan oshib ketgan bo'lsa ham, global miqyosdagi eng arzon nomzodga tushadi (eski xatti-harakatlar). `strict`: — tanlashni rad etadi, so'rov jimgina ortiqcha sarflash o'rniga `HTTP 402` bilan tez bajarilmaydi. Noma'lum qiymatlar e'tiborga olinmaydi.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `X-OmniRoute-Effort`          | `auto` (boshqa qiymatlar himoyalangan)                                                                                                                                                                    | OpenAI Chat Completions maqsadlarida shlyuz oxirgi foydalanuvchi xabaridan `low` `auto` `medium` yoki `high` ga, kontekst uzunligi va joriy burilish oldidan asbob natijalariga qarab hal qiladi. U so'nggi foydalanuvchi xabaridan keyingi voqealarni e'tiborsiz qoldirib, u vosita tsiklida harakatni barqaror ushlab turadi. Aniq mijoz nazorati ustunlik qiladi. Faqat mantiqiy `exclude` o'z ichiga olgan `reasoning` ob'ekti ko'rinishni boshqaradi, shuning uchun har bir kombinatsiyalangan maqsad hali ham o'z harakatini qo'llashi mumkin. Shlyuz `exclude` saqlaydi va ushbu ob'ektni qabul qiladigan maqsadlarga `reasoning.effort` qo'shadi. Sarlavha Claude yoki Gemini maqsadlariga ta'sir qilmaydi (qarang: `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`). Masalan, `reasoning: {"exclude": true}` bilan `-medium` birlamchi va `-xhigh` qaytarma ikkalasi ham yashirin fikrlashni talab qiladi, lekin har xil harakat darajalaridan foydalanadi. `reasoning: {"exclude": true, "effort": "low"}` yuborish ikkala urinishda ham `low` saqlaydi. Faqatgina ko‘rinish bayrog‘i hech qachon so‘rovni moslashuvchan harakatga kiritmaydi. |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

Rezolyutsiya sof funksiya (`open-sse/services/autoCombo/requestControls.ts`); hal qilingan qiymatlar dvigatelning mavjud `config.modePack` / `config.budgetCap` / `config.budgetFallback` kirishlarini oziqlantiradi. Komboning saqlangan `config.budgetFallback` ("qat'iy" | "eng arzon") doimiy siyosatni o'rnatadi; sarlavha bitta so'rov uchun uni bekor qiladi.

Yumshoq byudjet uchun, marshrutizator strategiyasidan qat'i nazar, dastlabki tanlov va qayta urinishlar uchun bir xil mos modellar to'plami ishlatiladi. Agar kamida bitta model mos bo'lsa, muvaffaqiyatsiz urinish taxminiy narxi shiftdan oshadigan modellarga tushmaydi. Agar dastlabki nomzodlarning hech biri mos kelmasa, dastlabki qayta urinish tartibida faqat eng past baholi model(lar) qoladi. Aks holda, bir xil oilaning tiklanishi hali ham birlashgan ro'yxatda bo'lmagan, lekin faqat ma'lum smeta shiftdagi (yoki yumshoq zaxira qo'llanilganda eng past bahodan yuqori bo'lmagan) aka-ukadan foydalanishi mumkin. Qattiq byudjet bilan tiklash, shuningdek, shift doirasida ma'lum smetaga ega bo'lishi kerak.

## Barcha marshrutlash strategiyalari

OmniRoute ning kombinatsiyalangan dvigatelini qo'llab-quvvatlaydi** 22 marshrutlash strategiyasi** ( `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES` da e'lon qilingan). Auto Combo dvigatelining o'zi `auto` strategiyasi ostida namoyon bo'ladi; qolganlari doimiy kombinatsiyalar uchun mavjud.

| Strategiya          | Tavsif                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | Aniq ustuvorlik bilan birinchi maqsadli tartiblangan roʻyxat                                                                                                                                                                                                                                                                                                                                                                                             |
| `weighted`          | Maqsadli vazn bo'yicha har bir so'rov uchun mutanosib tasodifiy o'yin; boshqa maqsadlar zaxiraga aylanadi (pastga qarang)                                                                                                                                                                                                                                                                                                                                |
| `round-robin`       | Nishonlarni tartibda, yopishqoq guruhlarda aylantiring (sukut bo'yicha har bir nishon uchun 3 ta muvaffaqiyat; pastga qarang)                                                                                                                                                                                                                                                                                                                            |
| `context-relay`     | Suhbat boshqa hisobga oʻtganda ustuvorlik tartibi va topshirish xulosasi                                                                                                                                                                                                                                                                                                                                                                                 |
| `fill-first`        | Keyingisiga o'tishdan oldin har bir maqsad uchun kvotani to'ldiring                                                                                                                                                                                                                                                                                                                                                                                      |
| `p2c`               | Ikki nishondan namuna oling va sog'lomroq, tezroq birini afzal ko'ring                                                                                                                                                                                                                                                                                                                                                                                   |
| `random`            | Har bir so'rov bo'yicha Fresh Fisher-Yates aralashtirma; ketma-ket so'rovlar bir xil maqsadda boshlanishi mumkin                                                                                                                                                                                                                                                                                                                                         |
| `least-used`        | Ushbu kombinatsiyada eng kam soʻrov yozilgan maqsadni tanlang ( + hisobi modeli uchun)                                                                                                                                                                                                                                                                                                                                                                   |
| `cost-optimized`    | Avval eng past katalogga kirish token narxini sinab ko'ring; noma'lum narxlar oxirgi bo'ladi (so'rovning yakuniy narxi emas)                                                                                                                                                                                                                                                                                                                             |
| `reset-aware` ⭐    | Qolgan seans va haftalik kvota va shoshilinchlikni tiklash; yaqin rishtalar aylanadi                                                                                                                                                                                                                                                                                                                                                                     |
| `reset-window`      | Kvota oynasi tezroq tiklanadigan maqsadlarga ustunlik bering                                                                                                                                                                                                                                                                                                                                                                                             |
| `expiry-first`      | Kvota muddati tugashi mumkin bo'lgan hisobni ishlatilmagan birinchi — hisobni sarflang, eng yaqin qayta o'rnatish muddati birinchi o'tadi.                                                                                                                                                                                                                                                                                                               |
| `headroom`          | Maqsadni eng ko'p qolgan kvotani tanlang                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `quota-weighted`    | So'rovlarni kvota mavjudligi va parvozdagi yuk bo'yicha taqsimlash; seans yaqinligini saqlash                                                                                                                                                                                                                                                                                                                                                            |
| `strict-random`     | Har bir kombo uchun aralash paluba: har bir nishon almashtirishdan oldin bir marta ishlatiladi; bir tsiklning oxirgisi hech qachon keyingisini boshlamaydi                                                                                                                                                                                                                                                                                               |
| `auto`              | Auto Combo ball (16-faktor) — foydalaning** tavsiya etiladi**                                                                                                                                                                                                                                                                                                                                                                                            |
| `lkgp`              | Oxirgi ma'lum - yaxshi yo'l (oxirgi muvaffaqiyatli provayderga bog'lanadi, keyin qoidalarga qaytadi)                                                                                                                                                                                                                                                                                                                                                     |
| `context-optimized` | Avval ma'lum bo'lgan eng katta kontekst oynasini sinab ko'ring (hal qilingan model imkoniyatlari chegaralari)                                                                                                                                                                                                                                                                                                                                            |
| `cache-optimized`   | Keshda (`open-sse/services/combo/promptCacheAffinity.ts`, #8008) tezkor prefiksni saqlashi mumkin bo'lgan mos ulanishni afzal ko'ring                                                                                                                                                                                                                                                                                                                    |
| `fusion` 🧬         | Parallel ravishda modellar paneliga chiqing, so'ngra bitta javobni sudya orqali sintez qiling (pastga qarang)                                                                                                                                                                                                                                                                                                                                            |
| `pipeline`          | Maqsadlarni ketma-ket bajaring, har bir qadamning chiqishini keyingi qadamning kirishiga bog'lang; faqat yakuniy javob qaytariladi (#6396)                                                                                                                                                                                                                                                                                                               |
| `jev`               | Foydalanuvchi tomonidan belgilangan imtiyozlar ro'yxati; TypeSafe Jev ushbu so'rov uchun qaysi yozuvlar bajarilishini tan oladi. Avval g'olib, boshqa qabul qilingan maqsadlar buyurtmangizni saqlab qoladi. Ro'yxatdan o'tish va to'langan: faqat `COMBO_JEV_STRATEGY_ENABLED` yoqilganda chaqiriladi (standart o'chirilgan); har bir qo'ng'iroq api.typesafe.ai saytiga cheklangan parcha yuboradi. Mavjud bo'lmaganda buyurtmangizga qaytadi (#15276) |

⭐ = v3.8.0 da yangi · 🧬 = v3.8.36 da yangi

`jev` strategiyasi faqat `COMBO_JEV_STRATEGY_ENABLED` yoqilganda pulli TypeSafe qo'ng'iroqlarini amalga oshiradi. Saqlangan TypeSafe kalitining o'zi uni faollashtirmaydi. Bayroq o'chirilgan holda, kombinatsiya operatorning buyrug'ini qo'ng'iroq qilmasdan saqlaydi (`open-sse/services/combo/jevAsk.ts`).

### Ustuvorlik tartibi va so'rovning muvofiqligi

`priority` kombinatsiyada saqlangan tartib bilan boshlanadi. Bu har bir so'rov uchun birinchi sozlangan maqsadni sinab ko'rish va'dasi emas, balki asosiy hisoblanadi.

Misol uchun, qisqa so'rov saqlangan tartibni saqlab qolishi mumkin, uzoq so'rov esa birinchi navbatda pastroq modelni sinab ko'rishi mumkin. Agar so‘rov maqsadning ma’lum kontekst chegarasidan oshib ketgan bo‘lsa va bir nechta nomzod qolsa, moslik filtri mos keladigan maqsadlarni ilgari surishi mumkin. Smeta kirish va so'ralgan chiqish byudjetini o'z ichiga olishi mumkin. Taqdim etilgan maqsadlar o'zlarining saqlangan tartibini saqlaydi va kichik o'lchamli yoki noma'lum kontekst oynasi bo'lgan nishonlar ularni saqlangan tartibda kuzatib boradi. Kichik o'lchamli yoki noma'lum kontekst oynasi o'z-o'zidan qiyin istisno emas. Bitta holat hali ham mos keladigan maqsadlarni qayta tartiblaydi: agar smeta qo‘lda kontekstni bekor qilishdan yuqori bo‘lsa, lekin undan ko‘pi bilan besh baravar ko‘p bo‘lmasa, avval saqlangan bekor qilish bilan mos keladigan maqsadlar, so‘ngra qo‘lda bekor qilish maqsadi, so‘ngra chegarasi faqat katalogdan kelib chiqadigan mos keladigan maqsadlar. Saqlangan bekor qilish avtomatik modelni topish, shuningdek, operatorni tahrirlashdan kelib chiqishi mumkin.

Alohida, agar `evalRouting` yoqilgan bo'lsa, mos keladigan so'nggi baholash natijalari moslik filtri ishga tushishidan oldin maqsadlarni qayta tartiblashi mumkin.

Tartibdagi o'zgarishlarni o'rganayotganda, saqlangan ro'yxat bilan haqiqiy so'rov uchun urinish maqsadlarini solishtiring. Bahoga asoslangan marshrutni, shuningdek, maqsadlarning kontekst oynalari va bekor qilishlarini tekshiring. `Trying model N/M` jurnali sozlangan uyaga emas, balki so'rovning urinish tartibidagi pozitsiyani beradi. MCP vositasi `omniroute_simulate_route` sozlangan roʻyxatdagi zaxira daraxt haqida xabar beradi. U so'rovlar bo'limi emas, balki xarajatlarni hisoblash uchun token smetasini qabul qiladi va jonli so'rov muvofiqligi filtrini ishga tushirmaydi. Shuning uchun qisqa prob yoki simulyatsiya uzoq so'rovdan farqli tartibni ko'rsatishi mumkin.

### `weighted` semantikasi

`weighted` - a** har bir so'rov uchun mutanosib tasodifiy chizish** (`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), ekvalayzer emas:

- Har bir so'rov chiziladi** bitta** `weight / totalWeight` ehtimolli qadam; qolgan qadamlar ushbu so'rov uchun zaxira zanjir sifatida kamayib borayotgan vazn bo'yicha tartiblanadi.
- Og'irligi `0` (yoki etishmayotgan) bo'lgan qadam** hech qachon chizilmagan** har qanday boshqa qadamning og'irligi > 0 — bo'lsa-da, u faqat chizilgan qadam muvaffaqiyatsizlikka uchraganidan keyin zaxira sifatida xizmat qilishi mumkin. Faqat qachon** hammasi** og'irliklar 0 bo'lsa, tanlov bir xil bo'ladi.
- Maqsadlari mavjud bo'lmagan — provayderi avtomatik to'xtatuvchisi `OPEN`, ulanishning sovishi, model blokirovkasi — bo'lgan qadamlar bu sodir bo'lishidan oldin o'yindan o'chiriladi (`open-sse/services/combo/targetResolution.ts`), shuning uchun bitta sog'lom qadam har bir so'rovni vaqtincha yutib yuborishi mumkin.
- `stickyWeightedLimit` (kombo konfiguratsiya, standart `1` = o'chirilgan) qayta chizishdan oldin shuncha ketma-ket muvaffaqiyatlar uchun chizilgan qadamni aniqlaydi.

Qattiq aylanish uchun `round-robin` foydalaning; `weighted` bo'yicha teng og'irliklar statistik — emas, balki qat'iy — balansini beradi.

### Agentlik quvuri rejimi

Kamida ikkita modelga ega `pipeline` kombinatsiyasi `config.agenticOrchestration.enabled` bilan planner/executor marshrutlashni tanlashi mumkin. Birinchi maqsad rejalashtirish va yakuniy javoblarga ega; ikkinchi maqsad mijozga tegishli vosita qo'ng'iroqlarini chiqaradi. OmniRoute so'rov protokolidan asbob-natija davomini aniqlaydi, rejalashtiruvchidan boshqa vosita bosqichi kerakmi yoki yo'qligini so'raydi va dinamik ravishda ijrochi yoki rejalashtiruvchini mijoz oldida turgan yakuniy bosqichga aylantiradi.

Ixtiyoriy `config.agenticOrchestration.contextCompaction` har bir rejalashtiruvchi yoki ijrochi jo‘natmasidan oldin alohida foydali yuk byudjetini qo‘llaydi. Uni aniq yoqing:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

Bu token kontekst oynalari yoki kafolatlangan yuqori oqim chegaralari emas, balki operator tomonidan tanlangan seriyali JSON belgilar byudjetlari. Aniq model IDs standartni bekor qiladi. Eshik chegarasidan yuqori bo'lsa, siqish bir xil asbob ta'riflarini olib tashlaydi, katta o'lchamdagi asboblar dalillarini dayjest bilan qisqartiradi va maqsadli nisbatga nisbatan eski to'liq tarix guruhlarini olib tashlaydi. system/developer ko'rsatmalarini, foydalanuvchining so'nggi so'rovini, parallel calls/results va Gemini ning etakchi marshrutlash yo'riqnomasini o'z ichiga olgan so'nggi vosita raundini saqlaydi. Yuqori darajadagi ko'rsatmalar va asbob sozlamalari saqlanib qolgan. Tushunmaslik belgisi olib tashlangan tarixni qayd qiladi; Bu semantik xulosa emas, balki deterministik kesishdir. Agar mahkamlangan kontekst hali ham byudjetdan oshsa, so'rov modelga murojaat qilishdan oldin 413 ni qaytaradi. Siqish o'chirilgan yoki chegaradan past bo'lsa, so'rov o'zgarishsiz o'tadi.

Asbob-natijani davom ettirishda, ketma-ket bajarilgan ikkita raund bir xil asbob qo'ng'iroqlarini o'zgarmagan natijalar bilan takrorlaganda yoki ketma-ket ikkita turda har bir aniq belgilangan natija muvaffaqiyatsizlikka uchraganda, OmniRoute ham bajarishni to'xtatadi. O'zgartirilgan natijalar takroriy qo'ng'iroqlarga ruxsat beradi (masalan, so'rov). Qo'riqchi yangi foydalanuvchi so'roviga ko'ra qayta tiklanadi, parallel qo'ng'iroqlarni bir turga guruhlaydi va Anthropic, Chat yakunlari, javoblar va Gemini tarixini qo'llab-quvvatlaydi. Rejalashtiruvchi sababni oladi va boshqa vosita turini talab qilsa ham yakuniy javobga ega bo'ladi.

Ikkinchi nishondan keyin qo'shimcha modellar buyurtma qilingan ijrochi zahiralari. Muvaffaqiyatsiz HTTP javobi yoki transportdan istisno keyingi ijrochiga o'tadi, u bir xil rejalashtiruvchi qarori va mahalliy vositalarni, lekin o'sha ijrochining o'z qadami tez va hal qilingan ulanishni olib yuradi. Birinchi muvaffaqiyatli javob o'zgarishsiz qaytariladi, shu jumladan SSE oqimi; Muvaffaqiyatli oqim boshlanganidan keyin yuzaga kelgan nosozliklarni bu yerda qayta urinib bo‘lmaydi. Agar barcha ijrochilar muvaffaqiyatsiz bo'lsa, oxirgi muvaffaqiyatsizlik qaytariladi. Mijoz jo'natishni to'xtatadi.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

Ijrochi bir javobda bir nechta mustaqil qo'ng'iroqlarni chiqarishi mumkin. Bog'liq qo'ng'iroqlar mijozning asbob-natijalarining keyingi navbatlarida ko'rib chiqiladi, rejalashtiruvchi har bir natijani ko'rib chiqadi. `maxToolRounds` sukut bo'yicha `8` ni qabul qiladi va `1`–`32` ni qabul qiladi; erishgandan so'ng, rejalashtiruvchi eng yaxshi mavjud yakuniy javobni ishlab chiqishi kerak. Ichki rejalashtirish qarorlari buferlanadi, tanlangan mijozga qaratilgan javob esa asl oqim afzalligini saqlab qoladi.

### `round-robin` yopishqoq partiyasi va hisobni kengaytirish

Har bir bosqichda bitta so‘rov emas, davra-robin to‘plangan:

- `stickyRoundRobinLimit` (kombo konfiguratsiya, keyin `comboStickyRoundRobinLimit`, keyin `settings.stickyRoundRobinLimit`, standart** 3** ) aylanishdan oldin ko'plab ketma-ket muvaffaqiyatlar uchun bir xil maqsadni saqlaydi. Bir so'rovni aylantirish uchun kombinatsiyani bekor qilishni `1` ga o'rnating. Kombo muharriri samarali qiymatni va qaysi qatlamdan kelganligini ko'rsatadi.
- `connectionAwareExpansion` (kombo konfiguratsiya, keyin sozlamalar, standart** yolg'on** ) aylanishdan oldin provayder darajasidagi har bir qadamni har bir hisob maqsadlariga kengaytiradi. Guruh-B strategiyalari (ustuvorlik, vaznli, davra-robin, tasodifiy, p2c, eng kam foydalanilgan, xarajat optimallashtirilgan, lkgp, birinchi toʻldirish, qatʼiy-tasodifiy, kontekst-optimallashtirilgan, kesh-optimallashtirilgan, kontekst-rele, termoyadroviy, quvur liniyasi, jev) bu provayder darajasida koʻrinishni saqlab turadi. Kombo muharriri meros / yoqish / o'chirishni ko'rsatadi; inherit global standartdan foydalanadi (o'chirilgan).
- Tezkor-kesh joylashuvi marshrutlash (`promptCacheAffinityEnabled`, standart** rost** ) biriktirilgan ulanishlarni qayta tartiblaydi, shuning uchun mos kesh kalitlari bitta hisobda qoladi. U har bir hisob uchun belgilangan bosqichlar bo'ylab aylanma va vaznli aylanishdan ustun turadi. Agar sizga qat'iy aylantirish kerak bo'lsa, uni Sozlamalar → Combo defaults ostida o'chiring. Har bir kombinatsiyani bekor qilish yo'q.

Bitta modelda ko'p hisobni aylantirish uchun afzal qiling** bitta dinamik hisob qadami** (bo'sh `connectionId`, butun hovuz) yopishqoq chegarasi bilan `1`, uchta pinned `connectionId` s emas. Qadamlar va yaqinlik RR hisoblagichi oldinga siljishida ham bir xil hisobga tushadi.

### Mulohazalarni to'xtatish (ro'yxatdan o'tish)

Odatiy bo'lib, kombinatsiya birinchi hodisasi mulohaza yuritgan paytda oqim maqsadini amalga oshiradi. Bir muncha vaqt mulohaza yuritadigan va keyin kesilgan maqsad allaqachon oqimni amalga oshirgan, shuning uchun kombinatsiya toza ishlamay qolmaydi. To'xtatib turish uni so'ragan kombinatsiyalar uchun bo'shliqni yopadi:

- Unga `COMBO_REASONING_HOLDBACK_ENABLED` belgisi kerak (standart** o'chirilgan** ) va kombinatsiyadagi `retainReasoningBeforeAnswer: true`** o'z** konfiguratsiya. Sozlamalar → Combo standart sozlamalari hech qachon ruxsat bermaydi.
- Qamrov: oddiy matnli tarixga ega (asboblar, asboblar natijalari yoki media), bog'langan sessiya yoki mahkamlangan model va ketma-ket jo'natish (xedjlash, himoyalangan ustuvor maqsad yo'q) bilan oqimli, bitta tanlovli Chatni yakunlash so'rovi. Boshqa har qanday narsa bugungi xatti-harakatni saqlaydi. U har bir maqsad uchun birinchi chiqish eshigi ichida ishlaydi, shuning uchun u `0` yuqori bo'lgan har bir maqsad uchun taym-autni ham talab qiladi: vaqt tugashi o'chirilgan bo'lsa, ushlab turish qo'llanilmaydi (mulohazalar odatdagidek davom etadi) va yuguruvchi nishonni nomlaydigan ogohlantirishni qayd qiladi.
- Maqsad faqat fikrlash, rol voqealari yoki sharhlarni yuborsa-da, oqim ushlab turiladi. Birinchi javob belgisi, asbob chaqiruvi, rad etish, tugatish sababi yoki noma'lum kadrlar buni amalga oshiradi va har bir ushlab turilgan bayt mijozga bir marta, tartibda yetib boradi. Ko'pi bilan** 64 KiB** ushlab turiladi va maqsadning qolgan birinchi mahsulot byudjeti hali ham amal qiladi.
- Agar maqsad kesilgan bo'lsa, mulohaza yuritayotganda vaqt tugasa yoki chegaradan oshib ketsa, kombinatsiya keyingi nishonga o'tadi. Faqat kesish yoki vaqt tugashi qoralama qoldiradi; toshib ketish hech qachon oldinga siljimaydi. Qoralama faqat provayderi kombinatsiyaning `reasoningCheckpointProviders` roʻyxatida koʻrsatilgan, yetakchi tizim xabarida ishonchsiz JSON maʼlumotlari sifatida koʻrsatilgan, hisob maʼlumotlari shaklidagi satrlari tahrirlangan maqsadga yoʻnaltiriladi. Ro'yxatda bo'lmagan maqsad yoki asboblarni chaqirishi mumkin bo'lgan so'rov asl korpusni oladi. Imzolangan, shifrlangan yoki yashirin fikrlash hech qachon qoralamaning bir qismi emas.
- Qoralama faqat so'rov uchun xotirada qoladi. U hech qachon ro'yxatga olinmaydi va uni jo'natgan jo'natma jurnalisiz so'rov kabi bajariladi: hech qanday qo'ng'iroqlar jurnali, quvur liniyasini ushlash yoki saqlanib qolgan so'rov yuki uni tashuvchi organni saqlamaydi (foydalanish hisoblagichlari va natijalari hali ham qayd etiladi).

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

### Kesilgan oqim davom ettirilmoqda (ro‘yxatdan o‘tish)

Yuqoridagi ushlab turish mulohaza yuritish paytida kesishni boshqaradi. Javobning bir qismi mijozga yetib kelganidan so'ng, boshqa holat: kombinatsiya keyingi maqsadda uni davom ettirishi mumkin.

- Unga `COMBO_STREAM_CHECKPOINT_ENABLED` belgisi kerak (standart** o'chirilgan** ), kombinatsiyadagi `resumeStreamFromCheckpoint: true`** o'z** config va bo'sh bo'lmagan `reasoningCheckpointProviders`; faqat ro'yxatga olingan provayderning keyingi maqsadi egallashi mumkin. Bunga `retainReasoningBeforeAnswer` kerak emas.
- Qo'llash doirasi to'xtatib turish bilan bir xil (oqim, bitta tanlovli suhbatni yakunlash, oddiy matn tarixi, bog'langan seans yoki mahkamlangan model, ketma-ket jo'natish).
- Har bir kesish uchun bitta almashtirish, oddiy eshiklar tomonidan qabul qilingan, bitta `maxGlobalAttempts` uyasi yordamida. U etkazilgan matndan aniq langarni aks ettirishi kerak; mijoz keyin faqat quyidagi narsani oladi. Mos keladigan langarsiz yoki biron bir nosozlik bo'lsa, mijoz o'z prefiksini saqlaydi va asl nosozlikni oladi.

Tafsilotlar, chegaralar va bir xil maqsadli davomga nisbatan ustunlik: [`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in).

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

## Virtual avto-kombo zavodi

Auto Combo dvigateli oldindan belgilangan kombinatsiyalarni talab qilmaydi. Buning o'rniga, `open-sse/services/autoCombo/virtualFactory.ts` nomzodlarni tezda tayyorlaydi:

1. `getProviderConnections({ isActive: true })` tortadi (barcha yoqilgan ulanishlar)
2. Yaroqli hisob ma'lumotlariga ega bo'lganlar uchun filtrlar (API kaliti yoki `hasUsableOAuthToken()` orqali muddati o'tmagan OAuth tokeni)
3. Model mavjudligi uchun `getProviderRegistry()` bilan o'zaro havolalar + narxlari
4. Har bir `(provider, model, connection)` korteji uchun `VirtualAutoComboCandidate` quradi
5. Jo'natish maqsadi sifatida `connection.defaultModel` (yoki reestrning birinchi modeli) ni tanlaydi
6. Har bir nomzodga 16 faktorli `scorePool()` va variantning vazn toʻplamidan foydalangan holda ball beradi
7. `handleComboChat()` — uchun hech qachon davom etmagan DB uchun olingan xotiradagi `AutoComboConfig` qaytaradi

Bu degani** `auto/*` yoqilgan yangi provayderni qo'shish nomzodlar pulini avtomatik ravishda kengaytiradi** — qo'lda kombinatsiyalangan tahrirlashni talab qilmaydi. Virtual kombinatsiya so'rov bo'yicha qayta tiklanadi, shuning uchun yangi qo'shilgan yoki yangi sog'lom ulanishlar darhol olinadi.

Nomzod yaratuvchisi dekodlangan sinxronlangan va moslashtirilgan katalog qatorlaridan faqat joriy SQLite qiymati o‘zgarmaganida qayta foydalanadi. U nomzodlar pulini keshda saqlamaydi, shuning uchun katalogdagi tahrirlar va olib tashlashlar keyingi tuzilishda aks ettiriladi.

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
