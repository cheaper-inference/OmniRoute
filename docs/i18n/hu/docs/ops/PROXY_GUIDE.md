# 🌐 OmniRoute Proxy Guide (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/PROXY_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/PROXY_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/PROXY_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/PROXY_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/PROXY_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/PROXY_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/PROXY_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/PROXY_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/PROXY_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/PROXY_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/PROXY_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/PROXY_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/PROXY_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/PROXY_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/PROXY_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/PROXY_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/PROXY_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/PROXY_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/PROXY_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/PROXY_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/PROXY_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/PROXY_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/PROXY_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/PROXY_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/PROXY_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/PROXY_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/PROXY_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/PROXY_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/PROXY_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/PROXY_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/PROXY_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/PROXY_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/PROXY_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/PROXY_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/PROXY_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/PROXY_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/PROXY_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/PROXY_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/PROXY_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/PROXY_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/PROXY_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/PROXY_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/PROXY_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/PROXY_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/PROXY_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/PROXY_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/PROXY_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/PROXY_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/PROXY_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/PROXY_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/PROXY_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/PROXY_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/PROXY_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/PROXY_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/PROXY_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/PROXY_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/PROXY_GUIDE.md)

---

> **Kerülje meg a földrajzi korlátozásokat, védje személyazonosságát, és irányítsa az AI-forgalmat bármilyen proxyn keresztül — mindezt konfigurációs bonyodalmak nélkül.**

Az OmniRoute teljes funkcionalitású proxykezelő rendszert tartalmaz, amellyel a felsőbb szintű AI-szolgáltatók felé irányuló forgalmat HTTP-, HTTPS- vagy SOCKS5-proxykon keresztül továbbíthatja. Akár blokkolt régióban tartózkodik, IP-rotációra van szüksége, vagy rejtett ujjlenyomat-kezelést szeretne — ez az útmutató minden részletre kitér.

---

## Tartalomjegyzék

- [Miért érdemes proxykat használni?](#why-use-proxies)
- [Az architektúra áttekintése](#architecture-overview)
- [Négyszintű proxyrendszer](#4-level-proxy-system)
- [Proxyregiszter (CRUD)](#proxy-registry-crud)
- [Az 1proxy ingyenes piactere](#1proxy-free-proxy-marketplace)
- [Proxyrotáció](#proxy-rotation)
- [Észlelés elleni védelem és rejtett működés](#anti-detection--stealth)
- [Felsőbb szintű proxymódok](#upstream-proxy-modes)
- [Vezérlőpult felhasználói felülete](#dashboard-ui)
- [API-referencia](#api-reference)
- [Környezeti változók](#environment-variables)
- [Hibaelhárítás](#troubleshooting)

---

## Miért érdemes proxykat használni?

Számos AI-szolgáltató földrajzi régió alapján korlátozza a hozzáférést. Az **Oroszországban, Kínában, Iránban, Kubában, Törökországban** és más országokban dolgozó fejlesztők az alábbihoz hasonló hibákkal találkozhatnak:

```
unsupported_country_region_territory
```

A proxyk a blokkolt régiókon kívül is hasznosak:

| Felhasználási mód                      | Leírás                                                                    |
| -------------------------------------- | ------------------------------------------------------------------------- |
| **Földrajzi korlátozások megkerülése** | Az OpenAI, Anthropic, Codex és Copilot elérése blokkolt országokból       |
| **IP-rotáció**                         | A kérések elosztása több IP-cím között a sebességkorlátozás elkerüléséhez |
| **Adatvédelem**                        | A valódi IP-cím elrejtése a felsőbb szintű szolgáltatók elől              |
| **Megfelelőség**                       | A forgalom meghatározott joghatóságokon keresztüli irányítása             |
| **Tesztelés**                          | Különböző régiókból érkező kérések szimulálása                            |

---

## Az architektúra áttekintése

```
┌───────────────────────────────────────────────────────────────┐
│                       OmniRoute-kiszolgáló                    │
│                                                               │
│  ┌─────────────┐    ┌──────────────┐    ┌──────────────────┐  │
│  │ Proxy-      │    │ Proxy-       │    │ Proxy            │  │
│  │ regiszter   │───▶│ diszpécser   │───▶│ Fetch (undici)   │  │
│  │ (SQLite)    │    │ (gyorsítótár)│    │                  │  │
│  └─────────────┘    └──────────────┘    └────────┬─────────┘  │
│         ▲                                        │            │
│         │                                        ▼            │
│  ┌──────┴──────┐                        ┌──────────────────┐  │
│  │ 1proxy-     │                        │ Felsőbb szintű   │  │
│  │ szinkroniz. │                        │ szolgáltatói API │  │
│  │ (ingyenes)  │                        │                  │  │
│  └─────────────┘                        └──────────────────┘  │
└───────────────────────────────────────────────────────────────┘
```

### Fő összetevők

| Összetevő              | Fájl                                         | Szerep                                                               |
| ---------------------- | -------------------------------------------- | -------------------------------------------------------------------- |
| **Proxyregiszter**     | `src/lib/db/proxies.ts`                      | CRUD-műveletek a proxybejegyzésekhez és a hatókör-hozzárendelésekhez |
| **Proxydiszpécser**    | `open-sse/utils/proxyDispatcher.ts`          | Gyorsítótárazott `undici` ProxyAgent/SOCKS diszpécserek létrehozása  |
| **Proxy Fetch**        | `open-sse/utils/proxyFetch.ts`               | A `fetch()` kiegészítése proxydiszpécser-injektálással               |
| **Beállítási útvonal** | `src/app/api/settings/proxy/route.ts`        | Korábbi proxykonfigurációs API (GET/PUT/DELETE)                      |
| **Kezelési útvonal**   | `src/app/api/v1/management/proxies/route.ts` | Regiszterkezelő CRUD API (GET/POST/PATCH/DELETE)                     |
| **1proxy-adatbázis**   | `src/lib/db/oneproxy.ts`                     | Az ingyenes proxypiactér adatainak tartós tárolása                   |

---

## Alapértelmezett proxy állapot az új fiókokhoz

In** Beállítások → Proxy → Globális konfiguráció** , használja** Alapértelmezés szerint engedélyezze a proxyt az új kapcsolatokhoz** az újonnan hozzáadott szolgáltatói fiókok kezdeti proxyállapotának kiválasztásához.

Az új beállítás szabályozza az újonnan hozzáadott szolgáltatói fiókok kezdeti proxy állapotát. Nem módosítja a meglévő fiókokat, és nem cseréli le a globális proxykapcsolót. Kezdeti értéke megőrzi a korábbi viselkedést. Kapcsolja ki egyszer, ha jövőbeli fiókokat szeretne létrehozni úgy, hogy a proxy alapértelmezés szerint le van tiltva.

A preferenciát a `defaultNewConnectionProxyEnabled` néven tárolja a meglévő API beállításokon keresztül. Alapértelmezés szerint `true`, amikor soha nem menti. `false` mentése a következő új fiókoknál újraindítás nélkül lép életbe. `POST /api/providers` elfogad egy opcionális szigorú logikai `proxyEnabled`; az explicit `true` vagy `false` elsőbbséget élvez a létrehozási alapértelmezett értékkel szemben. A duplikált fiók kihagyása vagy OAuth reconnect megőrzi a fiók tárolt állapotát. Az egyéni fiókok ezután is engedélyezhetők vagy letilthatók.

A szelektív szolgáltatói átvitel a céltelepítés alapértelmezett beállításait használja az új fiókokhoz, és megőrzi a célházirendet a meglévő fiókok cseréjekor. A proxy kapcsolók nem hordozható átviteli mezők. A teljes biztonsági másolat-visszaállítás és a történelmi JSON/SQL -migráció megtartja meglévő visszaállítási szemantikáját, beleértve a mentett fiókértékeket és a régi séma alapértelmezett beállításait; a beállítások teljes visszaállítása is visszaállíthatja ezt a preferenciát.

Ez a beállítás nem rendel hozzá proxyt, és nem állapítja meg, hogy az egészséges vagy használatban van-e. A tényleges útválasztás továbbra is a globális proxykapcsolótól és az alkalmazandó proxykonfigurációtól függ. A megőrzött fiók nélküli szintetikus szolgáltatók, a fiók létrehozása előtti OAuth forgalom, environment/system proxy-k és a külső háttérrendszerek hálózata nem tartozik a hatálya alá.

## Négyszintű proxyrendszer

Az OmniRoute **négy független hatókörben** támogatja a proxykonfigurációt, amelyek kiértékelése prioritási sorrendben történik:

```
Prioritási sorrend (legmagasabb → legalacsonyabb):

  1. 🔵 Fiók-/kapcsolati proxy  →  API-kulcsonként / OAuth-kapcsolatonként
  2. 🟡 Szolgáltatói proxy      →  szolgáltatónként (pl. az összes OpenAI-forgalom)
  3. 🟠 Kombinációs proxy       →  kombinációnként/útválasztási konfigurációnként
  4. 🟢 Globális proxy          →  minden forgalom, minden szolgáltató
```

### A feloldás működése

Amikor az OmniRoute kérést küld egy felsőbb szintű szolgáltatónak, meghívja a `resolveProxyForConnectionFromRegistry()` függvényt, amely sorrendben ellenőrzi az egyes szinteket:

1. **Fiókszint** — Van proxy hozzárendelve ehhez a konkrét kapcsolatazonosítóhoz?
2. **Szolgáltatói szint** — Van proxy hozzárendelve ehhez a szolgáltatóhoz (pl. `openai`)?
3. **Globális szint** — Van beállítva globális proxy?
4. **Nincs proxy** — Közvetlen kapcsolat a szolgáltatóval.

Az első egyezés érvényesül. Ez azt jelenti, hogy beállíthat egy globális proxyt tartalékmegoldásként, majd felülbírálhatja azt bizonyos szolgáltatók vagy kapcsolatok esetében.

### Milyen forgalom halad át a proxyn

| Forgalomtípus            | Proxyzott? | Megjegyzések                                             |
| ------------------------ | ---------- | -------------------------------------------------------- |
| Csevegési kiegészítések  | ✅         | Minden `/v1/chat/completions` kérés                      |
| Beágyazások              | ✅         | `/v1/embeddings`                                         |
| Képgenerálás             | ✅         | `/v1/images/generations`                                 |
| Hang (TTS/STT)           | ✅         | `/v1/audio/*`                                            |
| OAuth-token cseréje      | ✅         | Megoldja az `unsupported_country_region_territory` hibát |
| Kapcsolattesztelés       | ✅         | A „Kapcsolat tesztelése” gomb proxyt használ             |
| Tokenfrissítés           | ✅         | Háttérben végzett OAuth-megújítás                        |
| Modellek szinkronizálása | ✅         | Modellek listázása és felderítése                        |

---

## Proxy Registry (CRUD)

A proxy-nyilvántartás egy SQLite tábla (`proxy_registry`), amely az összes proxyt tárolja. Minden proxy rendelkezik:

| Mező       | Írja be    | Leírás                                                      |
| ---------- | ---------- | ----------------------------------------------------------- |
| `id`       | UUID       | Egyedi azonosító                                            |
| `name`     | Húr        | Ember által olvasható címke                                 |
| `type`     | Húr        | Protokoll: `http`, `https`, `socks5`                        |
| `host`     | Húr        | Proxy gazdagépnév vagy IP                                   |
| `port`     | Egész szám | Port száma                                                  |
| `username` | Húr        | Felhasználónév hitelesítés (nyugalmi állapotban titkosítva) |
| `password` | Húr        | Hitelesítési jelszó (nyugalmi állapotban titkosítva)        |
| `region`   | Húr        | Földrajzi régió címke                                       |
| `notes`    | Húr        | Szabad szövegű jegyzetek                                    |
| `status`   | Húr        | `active` vagy `inactive`                                    |
| `source`   | Húr        | `manual` vagy `oneproxy`                                    |

### Proxy létrehozása

**Az irányítópulton keresztül:**

1. Menj ide** Beállítások → Proxy**
2. Kattintson** Proxy hozzáadása**
3. Adja meg a típust, a gazdagépet, a portot és az opcionális hitelesítési adatokat
4. Megtakarítás

**API keresztül:**

```bash
curl -X POST http://localhost:20128/api/v1/management/proxies \
  -H "Content-Type: application/json" \
  -d '{
    "name": "US Proxy",
    "type": "http",
    "host": "proxy.example.com",
    "port": 8080,
    "username": "user",
    "password": "pass",
    "region": "US"
  }'
```

### Proxy frissítése

```bash
curl -X PATCH http://localhost:20128/api/v1/management/proxies \
  -H "Content-Type: application/json" \
  -d '{
    "id": "proxy-uuid-here",
    "host": "new-proxy.example.com",
    "port": 9090
  }'
```

HTTP, HTTPS és SOCKS5 esetén hagyja ki `username` és `password` karaktereket a tárolt hitelesítő adatok megőrzéséhez. Egy kifejezett üres karakterlánc törli a mezőt.

### Relé szerkesztése

Cloudflare, Vercel és Deno esetén csak a gazdagépet módosítsa egy megbízható végpontra ugyanannak a közvetítőnek. OmniRoute elküldi a relé hitelesítő adatait a konfigurált gazdagépnek. A közönséges szerkesztések megőrzik, beleértve a titkosított ábrázolását is. Az irányítópult külön szerkeszti az operátor megjegyzéseit. Az üres vagy nulla jegyzetek csak azt a szöveget tisztázzák. Az 1000 karakteres korlát minden privát metaadatot tartalmaz. A háttérprogramok közötti váltáshoz hozzon létre egy külön bejegyzést.

### Proxy törlése

```bash
# Fails if proxy is assigned to any scope
curl -X DELETE "http://localhost:20128/api/v1/management/proxies?id=proxy-uuid"

# Force delete (removes assignments too)
curl -X DELETE "http://localhost:20128/api/v1/management/proxies?id=proxy-uuid&force=1"
```

### Listázási proxyk

```bash
curl "http://localhost:20128/api/v1/management/proxies?limit=50&offset=0"
```

### Proxyk hozzárendelése hatókörhöz

```bash
# Assign to global scope
curl -X PUT http://localhost:20128/api/settings/proxy \
  -H "Content-Type: application/json" \
  -d '{"level": "global", "proxy": {"type":"http","host":"proxy.example.com","port":8080}}'

# Assign to a specific provider
curl -X PUT http://localhost:20128/api/settings/proxy \
  -H "Content-Type: application/json" \
  -d '{"level": "provider", "id": "openai", "proxy": {"type":"socks5","host":"socks.example.com","port":1080}}'

# Assign to a specific connection/key
curl -X PUT http://localhost:20128/api/settings/proxy \
  -H "Content-Type: application/json" \
  -d '{"level": "key", "id": "connection-uuid", "proxy": {"type":"http","host":"key-proxy.com","port":3128}}'
```

### A hatékony proxy feloldása

Ellenőrizze, hogy egy adott kapcsolathoz melyik proxy kerül felhasználásra:

```bash
curl "http://localhost:20128/api/settings/proxy?resolve=connection-uuid"
```

Visszaadja a feloldott proxyt a szintjével (`account`, `provider` vagy `global`) és a forrással együtt.

### Tömeges kiosztás

Egy proxy hozzárendelése több szolgáltatóhoz vagy kapcsolathoz egyszerre:

```bash
curl -X POST http://localhost:20128/api/v1/management/proxies/bulk-assign \
  -H "Content-Type: application/json" \
  -d '{
    "scope": "provider",
    "scopeIds": ["openai", "anthropic", "codex"],
    "proxyId": "proxy-uuid"
  }'
```

### Import/Export

A proxyk benne vannak a**Backup/Restore** rendszer. A OmniRoute konfiguráció exportálásakor:

1. Menj ide** Irányítópult → Beállítások → Biztonsági mentés**
2. Kattintson** Export** — proxy registry és hozzárendelések szerepelnek benne
3. A visszaállításhoz kattintson a gombra** Importálás** és töltse fel a biztonsági másolatot

A proxy registry is támogatja** a gazdagép + portja által feltöltve** — ha már létező proxyt importál (ugyanaz a gazdagép és port), akkor a duplikáció létrehozása helyett frissít.

### Örökségi migráció

Ha a proxykat egy régebbi verzióban (előzetes regisztrációs adatbázisban) konfigurálta, OmniRoute automatikusan migrálja őket:

```
Legacy key_value store → proxy_registry + proxy_assignments
```

Ez egyszer történik meg a frissítés utáni első indításkor. Használja `migrateLegacyProxyConfigToRegistry({ force: true })` az újrafutáshoz.

---

## 1proxy Ingyenes proxy piactér

> 🆕** Közreműködött: [@oyi77](https://github.com/oyi77)** — PR [#1847](https://github.com/cheaper-inference/OmniRoute/pull/1847) ( [#1788](https://github.com/cheaper-inference/OmniRoute/issues/1788) probléma)

OmniRoute integrálódik a** [1 proxy](https://1proxy-api.aitradepulse.com)** közösségi platform, amelyhez hozzáférést biztosít** több száz ingyenes, ellenőrzött proxy** a világ minden tájáról. Ez tökéletes azoknak a felhasználóknak, akik nem rendelkeznek saját proxy infrastruktúrával.

### Hogyan működik

```
┌─────────────┐     Sync      ┌─────────────────┐    Rotate     ┌──────────┐
│  1proxy API │ ────────────▶ │  proxy_registry  │ ────────────▶ │ Provider │
│  (external) │   up to 500   │  source=oneproxy │  by quality   │   API    │
└─────────────┘    proxies    └─────────────────┘               └──────────┘
```

1. **Szinkronizál** — OmniRoute lekéri az érvényesített proxykat az 1proxy API ről
2. **Bolt** — A proxy-k ugyanabba a `proxy_registry` táblába kerülnek mentésre `source = 'oneproxy'`
3. **Szűrő** — Szűrés protokoll, ország, minőségi pontszám szerint
4. **Forog** — Válassza ki a legjobb proxyt minőségi, véletlenszerű vagy szekvenciális stratégiák használatával
5. **Automatikus lebontás** — A sikertelen proxyk minőségi pontszámuk csökken; küszöb alatti → inaktívként van megjelölve

### Proxyk szinkronizálása

**Az irányítópulton keresztül:**

1. Menj ide** Beállítások → 1proxy** lapon
2. Kattintson** "Szinkronizálás most"**
3. Statisztikák megtekintése: összes proxy, aktív szám, átlagos minőség, országonkénti bontás

**API keresztül:**

```bash
# Trigger sync
curl -X POST http://localhost:20128/api/settings/oneproxy \
  -H "Content-Type: application/json" \
  -d '{}'

# Response:
# { "success": true, "added": 127, "updated": 45, "failed": 2, "total": 172 }
```

### Proxyk szűrése

```bash
# Filter by protocol
curl "http://localhost:20128/api/settings/oneproxy?protocol=socks5"

# Filter by country
curl "http://localhost:20128/api/settings/oneproxy?countryCode=US"

# Filter by minimum quality score
curl "http://localhost:20128/api/settings/oneproxy?minQuality=80"

# Combine filters
curl "http://localhost:20128/api/settings/oneproxy?protocol=http&countryCode=DE&minQuality=70"
```

### Proxy minőségi pontszámok

Minden 1proxy proxyhoz metaadatok tartoznak:

| Mező            | Leírás                                      |
| --------------- | ------------------------------------------- |
| `qualityScore`  | 0-100 értékelés 1proxy érvényesítésből      |
| `latencyMs`     | Mért hálózati késleltetés                   |
| `anonymity`     | `transparent`, `anonymous` vagy `elite`     |
| `googleAccess`  | A proxy hozzáfér-e Google szolgáltatásokhoz |
| `countryCode`   | Kétbetűs ISO országkód                      |
| `lastValidated` | Az utolsó érvényesítés időbélyege           |

A minőségi pontszámok dinamikusan korrigálódnak:

- **Sikertelen kérések** csökkentse a pontszámot 10 ponttal
- **A pontszám ≤ 10-re csökken** → proxy `inactive` jelölésű
- Az inaktív proxyk ki vannak zárva a forgatásból

### Rotációs stratégiák

```bash
# Rotate by quality (best proxy first) — default
curl -X POST http://localhost:20128/api/settings/oneproxy/rotate \
  -H "Content-Type: application/json" \
  -d '{"strategy": "quality"}'

# Random rotation
curl -X POST http://localhost:20128/api/settings/oneproxy/rotate \
  -d '{"strategy": "random"}'

# Sequential (least recently validated first)
curl -X POST http://localhost:20128/api/settings/oneproxy/rotate \
  -d '{"strategy": "sequential"}'
```

### Áramköri megszakító

Az 1proxy szinkron beépített megszakítóval rendelkezik:

- Után** 5 egymást követő szinkronizálási hiba** , a további szinkronizálási kísérletek le vannak tiltva
- Állítsa vissza a következővel: `resetOneproxyCircuitBreaker()` vagy indítsa újra a szervert
- A szinkronizálási állapot a `GET /api/settings/oneproxy?action=status` oldalon érhető el

### 1proxy proxyk törlése

```bash
# Delete a single 1proxy proxy
curl -X DELETE "http://localhost:20128/api/settings/oneproxy?id=proxy-uuid"

# Clear ALL 1proxy proxies (manual proxies are untouched)
curl -X DELETE "http://localhost:20128/api/settings/oneproxy?clearAll=1"
```

---

## Anti-Detection & Stealth

OmniRoute nem csak egy proxy — keresztül irányítja a forgalmat, hanem legitimnek tűnik:

### TLS Ujjlenyomat-hamisítás

`wreq-js` segítségével böngészőszerű TLS ujjlenyomatokat generál, megkerülve a nem böngésző TLS kézfogásait jelző botészlelő rendszereket.

### CLI Ujjlenyomat-illesztés

A**CLI ujjlenyomat kapcsoló** (`Settings → Security`) átrendezi HTTP fejléceket és JSON törzsmezőket, hogy megfeleljenek a natív CLI binárisok (Claude kód, Codex stb.) pontos aláírásának. Ez működik** tetején** a proxy:

```
Your IP (blocked) → Proxy IP (US) → Provider API
                    + TLS spoof
                    + CLI fingerprint
```

Mindkettőt megkapod**IP maszkolás** és** hitelességet kérni** egyidejűleg.

### Proxy IP megőrzése

Az irányítópulton színkódolt jelvények mutatják, hogy melyik proxyszint aktív:

| Jelvény | Szint       | Jelentése                                                 |
| ------- | ----------- | --------------------------------------------------------- |
| 🟢      | Globális    | Az összes forgalom ezen a proxyn keresztül megy keresztül |
| 🟡      | Szolgáltató | Csak ennek a szolgáltatónak a forgalma proxyzott          |
| 🔵      | Kapcsolat   | Ez a konkrét key/account ezt a proxyt használja           |

A jelvényen az ellenőrzéshez szükséges megoldott proxy IP is látható.

---

## Kimenő proxy módok

A CLIProxyAPI-mintát használó szolgáltatók esetén az OmniRoute három kimenő proxymódot támogat:

| Mód           | Leírás                                                                  |
| ------------- | ----------------------------------------------------------------------- |
| `native`      | Az OmniRoute közvetlenül kezeli a proxy útválasztását (alapértelmezett) |
| `cliproxyapi` | Átadja a feladatot egy külső CLIProxyAPI-példánynak                     |
| `fallback`    | Először a natív módot próbálja, majd visszavált a CLIProxyAPI-ra        |

Szolgáltatónként konfigurálható:

```bash
curl -X PUT "http://localhost:20128/api/upstream-proxy/openai" \
  -H "Content-Type: application/json" \
  -d '{"mode": "native", "enabled": true}'
```

---

## Irányítópult felhasználói felülete

### Beállítások → Proxy lap

- **Globális proxy** konfigurációja (egyszer állítható be az összes forgalomhoz)
- **Szolgáltatónkénti proxy** felülbírálások
- **Kapcsolatonkénti proxy** hozzárendelések
- **Kapcsolatteszt** a konfigurált proxyn keresztül
- Az aktív proxyszintet mutató **színkódolt jelvények**

### Beállítások → 1proxy lap

- **Szinkronizálás most** gomb az ingyenes proxyk lekéréséhez
- **Statisztikai kártyák**: Összes, Aktív, Átlagos minőség, Utolsó szinkronizálás
- **Szűrők**: Protokoll, Országkód, Minimális minőség
- **Proxytáblázat** a gazdagéppel, protokollal, országgal, minőségi pontszámmal, késleltetéssel, anonimitással és Google-hozzáféréssel
- **Szinkronizálási állapot** panel a sikeres és sikertelen műveletek követésével, valamint az egymást követő hibák számával
- **Összes törlése** az összes 1proxy-bejegyzés eltávolításához

---

## API-referencia

### Proxybeállítások API-ja

| Metódus  | Végpont                                        | Leírás                                 |
| -------- | ---------------------------------------------- | -------------------------------------- |
| `GET`    | `/api/settings/proxy`                          | A teljes proxykonfiguráció lekérése    |
| `GET`    | `/api/settings/proxy?level=global`             | A globális proxy lekérése              |
| `GET`    | `/api/settings/proxy?level=provider&id=openai` | A szolgáltatói proxy lekérése          |
| `GET`    | `/api/settings/proxy?resolve=connectionId`     | A tényleges proxy feloldása            |
| `PUT`    | `/api/settings/proxy`                          | A proxykonfiguráció frissítése         |
| `DELETE` | `/api/settings/proxy?level=provider&id=openai` | A proxy eltávolítása az adott szintről |

### Proxyregisztrációs API

| Metódus  | Végpont                                           | Leírás                           |
| -------- | ------------------------------------------------- | -------------------------------- |
| `GET`    | `/api/v1/management/proxies`                      | Az összes proxy listázása        |
| `GET`    | `/api/v1/management/proxies?id=uuid`              | Proxy lekérése azonosító alapján |
| `GET`    | `/api/v1/management/proxies?id=uuid&where_used=1` | Proxy-hozzárendelések lekérése   |
| `POST`   | `/api/v1/management/proxies`                      | Proxy létrehozása                |
| `PATCH`  | `/api/v1/management/proxies`                      | Proxy frissítése                 |
| `DELETE` | `/api/v1/management/proxies?id=uuid`              | Proxy törlése                    |
| `DELETE` | `/api/v1/management/proxies?id=uuid&force=1`      | Kényszerített törlés             |
| `POST`   | `/api/v1/management/proxies/bulk-assign`          | Tömeges hozzárendelés            |
| `GET`    | `/api/v1/management/proxies/assignments`          | Hozzárendelések listázása        |
| `GET`    | `/api/v1/management/proxies/health`               | Proxyk állapotstatisztikái       |

### Alagutak API-ja

Ha az OmniRoute-példányt a nyilvános interneten szeretné elérhetővé tenni (Cloudflare/ngrok/Tailscale) ahelyett, hogy a kimenő forgalmat proxyn keresztül irányítaná, tekintse meg a [TUNNELS_GUIDE.md](./TUNNELS_GUIDE.md) dokumentumot. Az alagutak REST API-ja az `/api/tunnels/{cloudflared,ngrok,tailscale}/*` alatt érhető el, és független a fent dokumentált kimenő proxylánctól.

### 1proxy API

| Metódus  | Végpont                                | Leírás                                           |
| -------- | -------------------------------------- | ------------------------------------------------ |
| `GET`    | `/api/settings/oneproxy`               | Az 1proxy proxyk listázása                       |
| `GET`    | `/api/settings/oneproxy?action=stats`  | Statisztikák és szinkronizálási állapot lekérése |
| `GET`    | `/api/settings/oneproxy?action=status` | Csak a szinkronizálási állapot lekérése          |
| `POST`   | `/api/settings/oneproxy`               | Szinkronizálás indítása                          |
| `POST`   | `/api/settings/oneproxy/rotate`        | Váltás a következő proxyra                       |
| `DELETE` | `/api/settings/oneproxy?id=uuid`       | Egy bejegyzés törlése                            |
| `DELETE` | `/api/settings/oneproxy?clearAll=1`    | Az összes törlése                                |

### Kimenő proxy API

| Metódus  | Végpont                           | Leírás                                    |
| -------- | --------------------------------- | ----------------------------------------- |
| `GET`    | `/api/upstream-proxy/:providerId` | A kimenő proxy konfigurációjának lekérése |
| `PUT`    | `/api/upstream-proxy/:providerId` | A kimenő proxymód beállítása              |
| `DELETE` | `/api/upstream-proxy/:providerId` | A kimenő proxykonfiguráció eltávolítása   |

---

## Környezeti változók

| Változó               | Alapértelmezett érték | Leírás                                                                                          |
| --------------------- | --------------------- | ----------------------------------------------------------------------------------------------- |
| `ENABLE_SOCKS5_PROXY` | `true`                | A SOCKS5-proxy támogatásának engedélyezése (alapértelmezetten `true` az `.env.example` fájlban) |

---

## Hibaelhárítás

### „A SOCKS5-proxy le van tiltva”

Állítsa be az `ENABLE_SOCKS5_PROXY=true` értéket az `.env` fájlban, majd indítsa újra a szolgáltatást.

### „socket hang up” hibák proxyn keresztül

Ez megszokott az olyan olcsó proxyknál, amelyek megszakítják az inaktív kapcsolatokat. Az OmniRoute ezt már kezeli a következő módokon:

- Letiltja a keep-alive használatát a proxykapcsolatoknál (`keepAliveTimeout: 1`)
- Letiltja a pipeline-kezelést (`pipelining: 0`)
- Gyorsítótárazza a diszpécsereket az ismételt kézfogások elkerülése érdekében

Ha a probléma továbbra is fennáll, próbáljon ki egy másik proxyt, vagy használja az 1proxy rotációs funkcióját.

### „unsupported_country_region_territory” az OAuth során

Győződjön meg róla, hogy a proxy **az OAuth-folyamat elindítása előtt** van konfigurálva. Az OmniRoute az OAuth-tokenek cseréjét a konfigurált proxyn keresztül irányítja. Először állítson be egy globális vagy szolgáltatói szintű proxyt, majd csatlakozzon.

### A proxy nincs használatban

Ellenőrizze a feloldási sorrendet:

1. Ellenőrizze a `GET /api/settings/proxy?resolve=your-connection-id` végponttal
2. Ellenőrizze, hogy a proxy `status` értéke `active` legyen (ne `inactive`)
3. Győződjön meg arról, hogy a proxy-hozzárendelés hatóköre megfelel a kapcsolatának

### Sikertelen 1proxy-szinkronizálás

Ellenőrizze a szinkronizálás állapotát:

```bash
curl "http://localhost:20128/api/settings/oneproxy?action=status"
```

Ha a `consecutiveFailures >= 5`, az áramkör-megszakító aktiválódott. Az alaphelyzetbe állításhoz indítsa újra a kiszolgálót, vagy várjon a kézi alaphelyzetbe állításra.

---

## Adatbázisséma

### `proxy_registry` tábla

```sql
CREATE TABLE proxy_registry (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'http',
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  username TEXT DEFAULT '',
  password TEXT DEFAULT '',
  region TEXT,
  notes TEXT,
  status TEXT DEFAULT 'active',
  source TEXT NOT NULL DEFAULT 'manual',    -- 'manual' vagy 'oneproxy'
  quality_score INTEGER,                     -- 0–100 (csak 1proxy)
  latency_ms INTEGER,                        -- ezredmásodperc (csak 1proxy)
  anonymity TEXT,                            -- transparent/anonymous/elite
  google_access INTEGER DEFAULT 0,           -- hozzáférhet a Google-höz? (1proxy)
  last_validated TEXT,                       -- ISO-időbélyeg (1proxy)
  country_code TEXT,                         -- kétbetűs ISO-kód (1proxy)
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
```

### `proxy_assignments` tábla

```sql
CREATE TABLE proxy_assignments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  proxy_id TEXT NOT NULL REFERENCES proxy_registry(id),
  scope TEXT NOT NULL,        -- 'global', 'provider', 'account', 'combo'
  scope_id TEXT,              -- szolgáltatói azonosító, kapcsolatazonosító vagy kombinációazonosító
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE(scope, scope_id)
);
```

---

## Proxyk állapotellenőrzése (v3.8.16+)

Az OmniRoute **proxy gyors hibafelismerési** mechanizmusa (`src/lib/proxyHealth.ts`) egy gyors TCP-kapcsolat-ellenőrzéssel kevesebb mint 2 másodperc alatt észleli a nem működő proxykat, majd **gyorsítótárazza az eredményt**, hogy elkerülje a kérésenkénti többletterhelést.

### Működése

```
Kérés ──▶ ProxyHealthCache.get(url)
           │
           ├─ Gyorsítótár-találat + friss?  ──▶ gyorsítótárazott állapot visszaadása
           │
           └─ Nincs találat / elavult?       ──▶ TCP-kapcsolódás ehhez: host:port
                                                  (időtúllépés: FAST_FAIL_TIMEOUT_MS)
                                                  ──▶ gyorsítótárazás HEALTH_CACHE_TTL_MS ideig
                                                  ──▶ eredmény visszaadása
```

Enélkül egy nem működő proxy minden kérést a teljes `PROXY_TIMEOUT_MS` időtartamára (alapértelmezetten 30 másodpercig) blokkolna, mielőtt hibával leállna.

### Hangolható környezeti változók

| Változó                      | Alapértelmezett érték | Rendeltetés                                        |
| ---------------------------- | --------------------- | -------------------------------------------------- |
| `PROXY_FAST_FAIL_TIMEOUT_MS` | `2000`                | TCP-kapcsolat időtúllépése állapotellenőrzésenként |
| `PROXY_HEALTH_CACHE_TTL_MS`  | `30000`               | Az állapoteredmény gyorsítótárazásának időtartama  |

**Ajánlott értékek:**

| Forgatókönyv                              | Gyors hibafelismerés időtúllépése | Gyorsítótár TTL-je | Indoklás                                                                                |
| ----------------------------------------- | --------------------------------- | ------------------ | --------------------------------------------------------------------------------------- |
| Nagy áteresztőképességű API-átjáró        | 1500ms                            | 60000ms            | Agresszív gyors hibafelismerés, hosszabb gyorsítótárazás az ellenőrzések csökkentéséhez |
| Földrajzilag elosztott csomópontok        | 3000ms                            | 15000ms            | A lassabb hálózatoknak több idő kell; rövidebb gyorsítótár a gyors átálláshoz           |
| Fejlesztés / tesztelés                    | 1000ms                            | 10000ms            | Gyors iteráció helyi proxykkal                                                          |
| Rejtett működés / észlelés elleni védelem | 2500ms                            | 45000ms            | Az adatforgalmi korlátokat aktiváló gyakori ellenőrzések elkerülése                     |

### A proxy állapotának vizsgálata

```ts
import { getAllProxyHealthStatuses, invalidateProxyHealth } from "omniroute/proxyHealth";

const statuses = getAllProxyHealthStatuses();
for (const s of statuses) {
  console.log(`${s.proxyUrl} → healthy=${s.healthy}, stale=${s.stale}`);
}

// Egy adott proxy újbóli ellenőrzésének kikényszerítése
invalidateProxyHealth("http://user:pass@203.0.113.7:8080");
```

A `stale` jelző értéke `true`, ha a gyorsítótár-bejegyzés túllépte a `HEALTH_CACHE_TTL_MS` időtartamot, és a következő kérés új ellenőrzést indít.

### Proxytípusonkénti alapértelmezett értékek

Az állapotellenőrzés az URL-séma alapján megfelelő alapértelmezett értékeket használ:

| Séma                       | Alapértelmezett port |
| -------------------------- | -------------------- |
| `http://`                  | 8080                 |
| `https://`                 | 443                  |
| `socks5://` / `socks5h://` | 1080                 |

Az URL-ben megadott egyéni portok (`http://host:9999`) mindig elsőbbséget élveznek a séma alapértelmezett értékével szemben.

---

## Proxyanalitika és megfigyelhetőség

Az OmniRoute proxynként követi a használatot, hogy segítsen az üzemeltetőknek az útválasztási minták, a késleltetési kiugrások és az ismétlődő hibák diagnosztizálásában.

### Nyomon követett adatok

Az OmniRoute minden, beállított proxyn keresztül érkező kérésnél a következőket rögzíti:

| Mérőszám     | Leírás                                                            |
| ------------ | ----------------------------------------------------------------- |
| `proxy_url`  | Teljes proxy-URL (kitakart hitelesítési adatokkal)                |
| `provider`   | A felsőbb szintű szolgáltató azonosítója (openai, anthropic stb.) |
| `latency_ms` | Teljes oda-vissza idő, beleértve a proxykézfogást                 |
| `connect_ms` | Csak a TCP-kapcsolódás ideje                                      |
| `status`     | A felsőbb szintű szolgáltatótól kapott HTTP-állapotkód            |
| `error`      | Hiba esetén a hiba osztálya                                       |
| `timestamp`  | ISO 8601 UTC                                                      |

### Az adatok elérése

```bash
# Legutóbbi proxyesemények
curl -H "Authorization: Bearer $OMNIROUTE_KEY" \
  "http://localhost:20128/api/usage/proxy-logs?limit=100"
```

A tényleges végpont a `/api/usage/proxy-logs` (lásd: `src/app/api/usage/proxy-logs/route.ts`). Ez a végpont a következőket támogatja:

- `GET /api/usage/proxy-logs` — proxynaplók lekérése
- `DELETE /api/usage/proxy-logs` — az összes proxynapló törlése

Szükség esetén az összesített statisztikák közvetlenül lekérdezhetők SQL használatával a `proxy_logs` táblából. Az irányítópult felhasználói felülete összesített nézeteket is kínálhat.

### Gyakori minták

**Instabil proxy észlelése** (felváltva sikeres és sikertelen):

```sql
SELECT proxy_url,
       COUNT(*) AS total,
       SUM(CASE WHEN status >= 500 THEN 1 ELSE 0 END) AS errors,
       ROUND(100.0 * SUM(CASE WHEN status >= 500 THEN 1 ELSE 0 END) / COUNT(*), 1) AS error_pct
FROM proxy_logs
WHERE timestamp > datetime('now', '-1 hour')
GROUP BY proxy_url
HAVING error_pct > 5
ORDER BY error_pct DESC;
```

**Lassú proxyk keresése** (p95 késleltetés > 2 s):

```sql
WITH ranked AS (
  SELECT proxy_url, latency_ms,
         PERCENT_RANK() OVER (PARTITION BY proxy_url ORDER BY latency_ms) AS pct
  FROM proxy_logs
  WHERE timestamp > datetime('now', '-24 hour')
)
SELECT proxy_url, latency_ms
FROM ranked
WHERE pct >= 0.95
ORDER BY latency_ms DESC;
```

---

## Forgatási stratégia döntési fája

Ha egy hatókörhöz több proxy van hozzárendelve, az OmniRoute egy **forgatási stratégiával** választja ki, hogy melyiket használja az egyes kérésekhez. A stratégia a hatókör szintjén állítható be (globálisan, szolgáltatónként, fiókonként vagy kombinációnként).

### Elérhető stratégiák

| Stratégia                   | Mikor használja                               | Kompromisszum                                                                                  |
| --------------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `quality` (alapértelmezett) | Éles környezetben, eltérő minőségű proxykkal  | Előnyben részesíti a magas értékelésű proxykat; az alacsony értékelésűek háttérbe szorulhatnak |
| `random`                    | Terheléselosztáshoz, adatvédelemhez           | Egyenletes elosztás; figyelmen kívül hagyja a minőségi jelzéseket                              |
| `sequential`                | Hibakereséshez, determinisztikus teszteléshez | Sorrendben halad végig a proxykon; könnyen átlátható                                           |

### Döntési fa

```
                    Rendelkezik minőségi pontszámokkal a proxykhoz?
                    │
        ┌───────────┴───────────┐
        │                       │
      IGEN                     NEM
        │                       │
   Minden proxy                │
   megközelítőleg              │
   azonos minőségű?            │
        │                       │
   ┌────┴────┐                  │
   │         │                  │
 IGEN       NEM              Használja a
   │         │              `random`
   │         │              stratégiát
   │         │              (az egyenletes
   │         │              elosztás idővel
   │         │              minőségi adatokat gyűjt)
   │         │
   │    Használja a `quality`
   │    stratégiát (eltérő
   │    minőség esetén
   │    ez a legjobb)
   │
Használja a `random`
stratégiát (egyenletes
terheléselosztás)
```

## Automatikus meghibásodási kizárás a saját proxyk számára

Az 1proxy piactér pool már önmagában is automatikusan lebontja a meghibásodott proxykat (lásd: [Proxy minőségi pontszámok](#proxy-quality-scores) ). A proxyknak** te** A rendszerleíró adatbázishoz hozzáadva a háttér állapotütemező (`src/lib/proxyHealth/scheduler.ts`) ugyanazt a "halott tag automatikus kizárása a láncból" viselkedést nyújtja anélkül, hogy bármit is törölne:

```bash
# .env — soft-disable a proxy after 3 consecutive failed probes, re-enable it
# automatically once it starts answering probes again.
PROXY_AUTO_DISABLE=true
PROXY_AUTO_REMOVE_AFTER=3
```

Hogyan illeszkedik egy több proxy láncba:

1. Az ütemező minden regisztrált proxyt minden `PROXY_HEALTH_INTERVAL_MS` megvizsgál (alapértelmezett 10 perc; minimum 1 perc).
2. `PROXY_AUTO_REMOVE_AFTER` után egymást követő** meggyőző** hibák (valódi kapcsolati hiba — egy időtúllépés vagy a vizsgáló célpont saját 5xx-je soha nem számít, lásd: [Proxy állapotellenőrzés](#proxy-health-checking-v3816) ), a proxy `status` értéke `dead`.
3. `dead` azon állapotok egyike, amelyeket pool/rotation felbontás által használt élő állapot szűrő kizár, így a hatókör forgatása (körbejárás / véletlenszerű / ragadós / késleltetés / munkamenet — lásd: [Rotációs stratégia döntési fa](#rotation-strategy-decision-tree) ) azonnal leállítja a proxy átadását az új kéréseknek. A készletben lévő [többi](#4-level-proxy-system) proxyt ez nem érinti, és az egész készlet soha nem esik vissza csendben egy közvetlen kapcsolatra —
4. Az ütemező folyamatosan vizsgálja `dead` proxykat ugyanazon az időközönként. A következő sikeres szonda visszafordítja `status` `active` -re, és újra belép — forgásba, nincs szükség kézi újraadásra.

Ez szándékosan** opt-in és roncsolásmentes** : alapértelmezés szerint az ütemező csak a hibákat számolja és naplózza (lásd a C házirendet `decision.ts`-ban), és `PROXY_AUTO_DISABLE` soha nem törli a — sort, erre szolgál a különálló, agresszívebb `PROXY_AUTO_REMOVE` jelző. Ha mindkettő `true` értékre van állítva, `PROXY_AUTO_REMOVE` nyer (a törlés előtt álló proxynak nincs értelme a közöttük lévő soft-disable-nak). A teljes változólistát az [Environment Config](../reference/ENVIRONMENT.md) hivatkozásban találja.

---

> 📖** Kapcsolódó dokumentáció:**
>
> - [Felhasználói útmutató](../guides/USER_GUIDE.md) — Általános beállítás és konfiguráció - [API Referencia](../reference/API_REFERENCE.md) — Teljes API dokumentáció - [Környezeti konfiguráció](../reference/ENVIRONMENT.md) — Minden környezeti változó
