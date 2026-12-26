# Router Backends & Embedded Services — architecture contract (ADR) (Oʻzbekcha)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **Holati:** Qabul qilingan ·** Kontekst:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** Shartnoma:** `domain/routing/routerBackends.ts` (yozilgan ro'yxatga olish kitobi — kodi [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) bilan joylashadi)

Bu ADR `ts` (mahalliy), `bifrost`, `cliproxy`, `9router` va VibeProxy-ga mos dvigatellarning bir-biriga qanday aloqasi borligini aniqlaydi, shuning uchun ishtirokchilar arxitektura jihatidan bir-biridan farq qiladigan ikkita narsani birlashtirishni to'xtatadilar. U router-backend-registr tomonidan kiritilgan ro'yxatga olish kitobini ushbu model uchun yagona haqiqat manbai sifatida hujjatlashtiradi.

## Asosiy farq — ikkita ortogonal oʻq

Dvigatelning roli reyestrdagi `RouterBackendDefinition` ichida birgalikda kodlangan
**ikkita mustaqil oʻq** bilan tavsiflanadi:

1. **Hayotiy sikl** (`RouterBackendLifecycle`) — _dvigatel qanday ishlaydi_:
   - `in-process` — OmniRoute Node jarayoni ichida ishlaydi (mahalliy TS konveyeri).
   - `supervised` — OmniRoute `ServiceSupervisor` orqali oʻrnatadigan/ishga tushiradigan/toʻxtatadigan/sogʻligʻini tekshiradigan,
     soʻng provayder ulanishi sifatida foydalanadigan mahalliy yordamchi jarayon.
   - `external` — OmniRoute soʻrovlarni yoʻnaltiradigan, ammo boshqarmaydigan
     HTTP endpointi (muhit oʻzgaruvchisidagi bazaviy URL orqali sozlanadi).
   - `disabled` — roʻyxatdan oʻtkazilgan, ammo tanlab boʻlmaydi.
2. **Tanlash oʻqi** (rele marshrutlash backendi) — _rele unga soʻrovlarni yoʻnaltiradimi_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"`
   `src/app/api/v1/relay/chat/completions/routingBackend.ts` faylida.

Yoʻl qoʻymaslik kerak boʻlgan xato: «ichki xizmat» va «marshrutlash backendi»ni bitta
roʻyxat sifatida qabul qilish. Ular bir xil emas. `supervised` dvigatel (9router/cliproxy) —
muqobil rele yoʻnaltirish backendi emas, balki **mahalliy konveyer foydalanadigan
provayder ulanishi**. `bifrost` esa buning aksi — u (tarixan)
faqat `external` boʻlgan rele yoʻnaltirish backendi.

## Ro'yxatga olish kitobi — yagona haqiqat manbai

`domain/routing/routerBackends.ts` shartnomasi (kod [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) bilan) har bir dvigatelni bir marta, uning ishlash davri, imkoniyatlari, xizmat identifikatori, standart port, sog'liqni saqlash konfiguratsiyasi va telemetriyani qo'llab-quvvatlashi bilan e'lon qiladi. Iste'molchilar dvigatellarni har bir yon aravachani maxsus korpus o'rniga `getRouterBackend(id)`, `listRouterBackends()` va `listRouterBackendsByCapability(cap)` orqali qidiradilar.

| Backend     | Hayot davrasi | Xizmat (A o'qi) | Relay backend (o'qi B) | Salomatlik    | Standart port |
| ----------- | ------------- | --------------- | ---------------------- | ------------- | ------------- |
| `ts`        | `in-process`  | —               | `ts` (mahalliy)        | —             | —             |
| `bifrost`   | `external`¹   | —¹              | `bifrost` / `auto`     | `/health`     | —             |
| `cliproxy`  | `supervised`  | `cliproxy`      | — (provayder)          | `/v1/models`  | 8317          |
| `9router`   | `supervised`  | `9router`       | — (provayder)          | `/api/health` | 20130         |
| `vibeproxy` | `external`    | —               | — (provayder adapteri) | `/v1/models`  | —             |

¹ Bifrostning `supervised` o'rnatilgan xizmatiga ko'tarilishi (installable/startable dan `/api/services/bifrost/`) [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) da kuzatiladi; u birlashmaguncha, Bifrost `external` -only (faqat `BIFROST_BASE_URL` orqali erishish mumkin).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) qo‘ng‘iroq qiluvchilarga har bir ID filialini qattiq kodlashdan ko‘ra, vosita aslida nima qila olishi bo‘yicha filtrlash imkonini beradi.

## Axis A — oʻrnatilgan xizmatlar (nazorat qilinadigan jarayon tomoni)

- **Nazorat qilinadigan jarayonlar reestri:** `src/lib/services/bootstrap.ts` `SERVICES[]` (bugungi kunda: `9router`, `cliproxy`).
- **Hayot davri egasi:** `src/lib/services/ServiceSupervisor.ts` — `start()` bolani tug'diradi, `waitForHealthy()` ustidagi darvozalar, stdout/stderr halqa buferiga uradi; `stop()` SIGTERM→SIGKILL; hammasi qulf ostida ketma-ketlashtirilgan.
- **Davlat ittifoqi** (`src/lib/services/types.ts`): `not_installed | stopped | starting | running | stopping | error`, ortiqcha ortogonal `HealthState = healthy | unhealthy | unknown`.
- **Nima uchun alohida jarayon (in-proc SDK emas)?** Jarayonni izolyatsiyalash install/start/stop/health/logs har bir yon vagonda mustaqil ravishda boshqarish imkonini beradi va loopback spawn-guard qo'llanilishiga imkon beradi. In-proc adapterini modellashtirish kelajakdagi ish — `native-hot-path` qobiliyati bayrog'i bu erda ifodalanadi.

### Hayotiy aylanish marshruti shartnomasi (`/api/services/<tool>/…`)

Status kodlari** dizayn bo'yicha state/verb/path-specific** — bu shartnoma, nomuvofiqlik emas:

| Qo'ng'iroq qiling                | Vaziyat                                       | Status                               |
| -------------------------------- | --------------------------------------------- | ------------------------------------ |
| `POST .../start`                 | `not_installed` xizmati                       | **409** (oldingi shart)              |
| `POST .../stop`                  | allaqachon to'xtagan                          | **200** (idempotent no-op)           |
| `GET .../status`                 | OK                                            | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`                 | tuxum etishmovchiligi                         | **503** (o'tkinchi)                  |
| `GET .../status`, `.../stop`     | tushunilmagan xato                            | **500**                              |
| `GET /api/services/<x>/logs`     | noma'lum vosita `<x>`                         | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`      | yo'qolgan `X-Reveal-Confirm: yes`             | **403** (faqat 9 router)             |
| **har qanday** `/api/services/*` | qo'ng'iroq qiluvchi loopback/private-LAN emas | **403 LOCAL_ONLY**                   |

Barcha xato jismlar `createErrorResponse()` → `{ error: { message, type }, requestId }` tomonidan shakllantiriladi, bu erda `type` statusdan (`500→server_error`, `404→not_found`, `409→conflict`, boshqa `invalid_request`) olinadi va mashina taʼsir etuvchi diskriminator hisoblanadi. Xabarlar oldindan tozalanadi (`sanitizeErrorMessage()`, Hard Rule #12).

**Orqaga aylanish qo'riqchisi** `403` ning eng keng tarqalgan manbai: `/api/services/` `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) ichida va `src/server/authz/policies/management.ts` har qanday orqaga qaytmaydigan / shaxsiy bo'lmagan LAN qo'ng'iroq qiluvchini rad etadi** avtorizatsiyadan oldin** , chunki bu marshrutlar bola jarayonlarini keltirib chiqaradi (Qattiq qoidalar 15 va 17). Ularga umumiy tunnel orqali yetib borish dizayn bo'yicha `403` hisoblanadi.

## B eksa — reley marshrutlash orqa tomoni (jo'natish tomoni)

Relay proksi yo'li `/api/v1/relay/chat/completions` dispetcherlik serverini tanlaydi. `/v1/chat/completions` va `/v1/messages` bir xil sozlamalarni `src/shared/services/bifrost/bifrostRouting.ts` orqali o‘qiydi va ba’zi so‘rovlarni mahalliy quvur liniyasida saqlaydi: [Bifrost so‘nggi nuqtalariga](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes) qarang.

- **Tanlash** (`resolveRelayRoutingBackend`): yagona global env almashish — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. Agar sozlanmagan boʻlsa, Bifrost sozlanganda `auto` + yoqilgan boʻlsa, `ts`.
- **Xulq-atvori:**
  - `bifrost` (majburiy): Bifrost etishmovchiligi → qattiq `502`, orqaga qaytish yo'q.
  - `auto`: Bifrost-ni sinab ko'ring, failure/cooldown -da indamasdan mahalliyga o'ting.
  - `ts` / orqaga qaytish: mahalliy `open-sse` translator/executor quvur liniyasi.
- **O'zingizni bosing:** `bifrostCooldown.ts` per-`baseUrl` muvaffaqiyatsizlik sovutish.

Tanlov - bu** bugun estafeta darajasida hammasi yoki hech narsa** — `release/v3.8.43` da provayder yoki so'rov bo'yicha dvigatelni almashtirish mavjud emas. Har bir soʻrov uchun eshik yonbosh manifest ishi ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) manifest + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`) tomonidan qoʻshilmoqda, bu `auto` Bifrost orqali faqat manifestga mos provayderlarni yoʻnaltirish imkonini beradi.

## Boshqaruv paneli integratsiyasi

Xizmatlar boshqaruv paneli har 5 soniyada
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts` orqali
`GET /api/services/<tool>/status` soʻrovini yuboradi va `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }` qiymatini qaytaradi. Umumiy foydalanish imkoniyati konteksti provayderi mavjud emas —
har bir komponent har bir vosita uchun hookʼni chaqiradi. `!res.ok` boʻlganda hook hozirda
faqat `HTTP <status>`ni koʻrsatadi; `error.type` maydonini foydalanuvchi uchun tushunarli izohga moslash
shartnoma oʻzgarishi emas, balki kuzatuvdagi UX yaxshilanishidir.

## Oqibatlar

- Yangi dvijoklar `ROUTER_BACKENDS`da bir marta roʻyxatdan oʻtkaziladi; isteʼmolchilar ularni yangi
  har bir identifikatorga xos tarmoqlanishlarsiz, imkoniyat soʻrovlari orqali oladi.
- «Bu xizmatmi yoki marshrutlash bekendimi?» savoliga identifikator qaysi roʻyxatda paydo boʻlishi bilan emas,
  `lifecycle` maydoni orqali javob beriladi.
- Bifrost nazorati (#5817) va nativ tezkor yoʻl migratsiyasi (#5670) har bir
  sidecarʼni alohida qayta ishlash oʻrniga ushbu umumiy shartnomaga asoslanadi.
