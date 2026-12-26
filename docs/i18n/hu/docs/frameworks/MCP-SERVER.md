# OmniRoute MCP Server Documentation (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/MCP-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/MCP-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/MCP-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/MCP-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/MCP-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/MCP-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/MCP-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/MCP-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/MCP-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/MCP-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/MCP-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/MCP-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/MCP-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/MCP-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/MCP-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/MCP-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/MCP-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/MCP-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/MCP-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/MCP-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/MCP-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/MCP-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/MCP-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/MCP-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/MCP-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/MCP-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/MCP-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/MCP-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/MCP-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/MCP-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/MCP-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/MCP-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/MCP-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/MCP-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/MCP-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/MCP-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/MCP-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/MCP-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/MCP-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/MCP-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/MCP-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/MCP-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/MCP-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/MCP-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/MCP-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/MCP-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/MCP-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/MCP-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/MCP-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/MCP-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/MCP-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/MCP-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/MCP-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/MCP-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/MCP-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/MCP-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/MCP-SERVER.md)

---

> 129 eszközt biztosító Model Context Protocol-szerver útválasztási, gyorsítótárazási, tömörítési, memória-, készség-, proxy-, pool-, Radar- és kontextusforrás-műveletekhez.
>
> Az igazság forrása: `open-sse/mcp-server/server.ts` különböző szerszámneveket számol `countUniqueMcpTools()`-vel. A `schemas/tools.ts` kanonikus definícióit egyesíti a memória-, képesség-, ügynök-, GitHub készségekkel, pool-, gamification-, bővítmény-, Notion, Obsidian, helyi korpusz-, tömörítés- és Rosebud modulokkal. Egynél több modulban meghatározott eszköz egyszer számít. Az aktuális számhoz futtassa `npm run facts -- --key=code.mcpTools` a forráspénztárból.

## Telepítés

OmniRoute MCP be van építve. Kezdje ezzel:

```bash
omniroute --mcp
```

Vagy az open-sse transzporttal:

```bash
# Streamable HTTP transport (default port 20128, in-process on the dashboard server)
omniroute                                          # start the dashboard server
omniroute mcp enable --transport streamable-http   # from another shell; HTTP is off by default
# Client endpoint: http://localhost:20128/api/mcp/stream
# stdio: omniroute --mcp
```

A HTTP átvitelek (`sse` / `streamable-http`, folyamat közben az irányítópult-szerver szolgálja ki) alapértelmezés szerint ki vannak kapcsolva, és korábban csak a `/dashboard/mcp` oldalról válthatók át. A 3.8.51-es verziótól kezdve a CLI paritása:

```bash
omniroute mcp status                                  # enabled/online, transport, tool count
omniroute mcp enable [--transport stdio|sse|streamable-http]
omniroute mcp disable
omniroute mcp restart                                 # resets active sse/streamable-http sessions
```

`mcp enable`/`mcp disable` PATCH ugyanaz a `mcpEnabled` (és opcionálisan `mcpTransport`) a műszerfal beállítása `/api/settings` keresztül vált. `mcp restart` meghívja `POST /api/mcp/restart`: lebontja az aktív `sse`/`streamable-http` szekciókat, így a következő kérés tisztán újrainicializálódik, `409` adja vissza, ha MCP le van tiltva, és `501` adja vissza a `stdio` szállításhoz (az stdio kliensek saját alfolyamattal rendelkeznek — nincs folyamaton belüli fogantyú az újraindításhoz).

## Transzportok

Az MCP-kiszolgáló három transzportot tesz elérhetővé, amelyek mind ugyanazon a `createMcpServer()` gyáron alapulnak:

| Transzport        | Hely                                                    | Mikor használandó                                                               |
| :---------------- | :------------------------------------------------------ | :------------------------------------------------------------------------------ |
| `stdio`           | `open-sse/mcp-server/server.ts`                         | IDE-integrációkhoz (Claude Desktop, Cursor stb.)                                |
| `sse`             | `POST/GET /api/mcp/sse` a `httpTransport` használatával | Böngésző- vagy ügynökspecifikus kliensekhez, amelyek eseményfolyamot igényelnek |
| `streamable-http` | `POST/GET/DELETE /api/mcp/stream`                       | Több munkamenetet kezelő HTTP-kliensekhez (`mcp-session-id` fejléc)             |

Az aktív HTTP-transzportot (`sse` vagy `streamable-http`) az `mcpTransport` beállítás választja ki. A transzportok közötti váltás lezárja a másik transzport meglévő munkameneteit.

### Távoli hozzáférés (manage-hatókör megkerülése)

A [Rosebud eszköz- és játékeszközök](../providers/ROSEBUD.md) kezelési hitelesítő adatot és helyi vagy LAN hívót igényelnek. API kulcs csatlakozási korlátozásai is érvényesek.

Az `/api/mcp/*` az LOCAL_ONLY szinthez tartozik (`src/server/authz/routeGuard.ts`). Az útvonalvédő felismeri a loopback- és a megbízható privát LAN-címekről érkező kapcsolatokat. Más kliensek akkor érhetik el a transzportokat, ha a konfigurált `/api/mcp/` megkerülés engedélyezve van, és `mcp:connect`, `manage` vagy `admin` hatókörrel rendelkező `Authorization: Bearer <api-key>` fejlécet küldenek. Egy hitelesített irányítópult-munkamenet szintén teljesítheti ezt a megkerülést.

Egy kizárólag távoli MCP-klienst használó ügyfélnek adjon `mcp:connect` hatókört, valamint a szükséges eszközök hatóköreit; például az `mcp:connect` és a `read:health` lehetővé teszi a csatlakozást és az `omniroute_get_health` meghívását. A kapcsolódási hatókör önmagában nem jogosítja fel az ügyfelet az eszközműveletek végrehajtására. A hatókör-ellenőrzések kötelezőek a `manage` vagy `admin` hatókörrel nem rendelkező HTTP/SSE-kulcsok esetén, az `OMNIROUTE_MCP_ENFORCE_SCOPES` értékétől függetlenül.

```bash
# Hozzon létre egy OmniRoute-kulcsot mcp:connect hatókörrel és a szükséges eszköz-hatókörökkel.
# A manage vagy admin hatókörrel rendelkező kulcs szintén átjut a távoli útvonal-ellenőrzésen.

# Ezután csatlakozzon egy távoli MCP-kliensről:
curl -i \
  -H "Host: your-public-host.example" \
  -H "Authorization: Bearer sk-…" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"my-client","version":"0"}}}' \
  https://your-public-host.example/api/mcp/stream
```

Az a külső kliens, amely nem tud eleget tenni az engedélyezett megkerülés feltételeinek, `403 LOCAL_ONLY` választ kap. A `localOnlyManageScopeBypassEnabled` letiltása vagy az `/api/mcp/` előtag eltávolítása letiltja az adott külső útvonalhoz való hozzáférést még management-kulcs esetén is. A testvér-előtag, az `/api/cli-tools/runtime/*` szándékosan nem kerülhető meg — lásd: [Útvonalvédelmi szintek — A manage-hatókör kivétele](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

### Origin-ellenőrzés

A hitelesítés után minden `/api/mcp/*` címre irányuló kérésnél — a transzportok és az olyan felügyeleti útvonalak esetében is, mint a `status`, `tools`, `audit` és `restart` — megtörténik az `Origin` fejléc ellenőrzése, függetlenül a hívó féltől (API-kulcs, CLI-token, irányítópult-munkamenet vagy névtelen loopback-kapcsolat letiltott bejelentkezés mellett). Ez az MCP Streamable HTTP-specifikáció által előírt DNS-újrakötés elleni védelem.

- **Nincs `Origin` fejléc** → engedélyezett. Az OmniRoute CLI-, SDK- és IDE-kliensei nem küldenek ilyet.
- **Engedélyezett `Origin`** → bármely porton a `localhost`, a `127.0.0.1` vagy a `[::1]`, illetve az OmniRoute saját nyilvános originje: `OMNIROUTE_PUBLIC_BASE_URL` / `NEXT_PUBLIC_BASE_URL` / `NEXT_PUBLIC_APP_URL`, egy megbízható fordított proxy továbbított originje (`OMNIROUTE_TRUST_PROXY`, csak akkor, ha nincs beállítva base URL), vagy egy közvetlen loopback-/LAN-IP-cím gazdagépe. A `Host` fejléc önmagában soha nem tesz megbízhatóvá egy origint.
- **Bármely más `Origin`, beleértve a `null` értéket is** → `403` válasz egy JSON-RPC-hibatörzzsel: `id: null`, `error.code: -32000`, `error.data.code: "INVALID_ORIGIN"`. Az érvényes CSRF-tokenhez tartozó irányítópult-munkamenetet a rendszer továbbra is elfogadja, ahogyan más irányítópult-írási műveletek esetén is.

A fordított proxy mögött kiszolgált böngészős MCP-klienshez szükség van az `OMNIROUTE_PUBLIC_BASE_URL` beállítására; más originekhez nincs engedélyezési lista. A CORS-előzetes kérés (`OPTIONS`) esetén nem történik Origin-ellenőrzés; az azt követő kérés ellenőrzése viszont megtörténik.

## IDE-konfiguráció

A Claude Desktop,
Cursor, Cline és kompatibilis MCP-kliensek beállításához lásd az [MCP-kliens konfigurációja](../guides/SETUP_GUIDE.md#mcp-client-configuration) című részt.

---

## Alapvető eszközök (14) — 1. fázis

| Tool                            | Scopes                | Description                                                                                                                                                                    |
| :------------------------------ | :-------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `omniroute_get_health`          | `read:health`         | Üzemidő, memória, áramkör-megszakítók, sebességkorlátok, gyorsítótár-statisztikák                                                                                              |
| `omniroute_list_combos`         | `read:combos`         | Az összes konfigurált kombináció stratégiákkal (opcionális metrikák)                                                                                                           |
| `omniroute_get_combo_metrics`   | `read:combos`         | Egy adott kombináció teljesítménymetrikái                                                                                                                                      |
| `omniroute_switch_combo`        | `write:combos`        | Egy kombináció aktiválása vagy deaktiválása                                                                                                                                    |
| `omniroute_create_combo`        | `write:combos`        | Érvényesített kombináció létrehozása a meglévő kombinációs API-n keresztül                                                                                                     |
| `omniroute_check_quota`         | `read:quota`          | Felhasznált/teljes kvóta, hátralévő százalék, visszaállítási idő, tokenállapot                                                                                                 |
| `omniroute_route_request`       | `execute:completions` | Chat completion küldése az OmniRoute útválasztásán keresztül                                                                                                                   |
| `omniroute_cost_report`         | `read:usage`          | Költségjelentés időszak szerint (munkamenet/nap/hét/hónap)                                                                                                                     |
| `omniroute_list_models_catalog` | `read:models`         | Teljes modellkatalógus képességekkel, állapottal és árazással                                                                                                                  |
| `omniroute_radar_catalog`       | `read:radar`          | Helyi, aláírt Radar-katalógus; opcionális szolgáltató-/családszűrők                                                                                                            |
| `omniroute_tool_search`         | `read:tools`          | Eszközök felderítése a regisztrált MCP-katalógusból                                                                                                                            |
| `omniroute_web_search`          | `execute:search`      | Webes keresés a konfigurált keresőszolgáltatókon keresztül. Nem támogatja az X/Twittert.                                                                                       |
| `omniroute_x_search`            | `execute:search`      | Keresés az X-en az xAI/SuperGrok segítségével, vagy az `xquik-search` kiválasztása az Xquik API eredményeihez. A kiválasztott háttérrendszerhez hitelesítő adatok szükségesek. |
| `omniroute_web_fetch`           | `execute:search`      | Webes tartalom lekérése a konfigurált lekérési szolgáltatókon keresztül                                                                                                        |

## Haladó eszközök (11) — 2. fázis

| Eszköz                             | Hatókörök                            | Leírás                                                                                                                  |
| :--------------------------------- | :----------------------------------- | :---------------------------------------------------------------------------------------------------------------------- |
| `omniroute_simulate_route`         | `read:health`, `read:combos`         | Próbaüzemű útválasztási szimuláció tartalékfával                                                                        |
| `omniroute_set_budget_guard`       | `write:budget`                       | Munkamenet-költségkeret csökkentési/letiltási/riasztási művelettel                                                      |
| `omniroute_set_routing_strategy`   | `write:combos`                       | A kombóstratégia futás közbeni frissítése (priority/weighted/auto/stb.)                                                 |
| `omniroute_set_resilience_profile` | `write:resilience`                   | `aggressive` / `balanced` / `conservative` ellenállóképességi előbeállítás alkalmazása                                  |
| `omniroute_test_combo`             | `execute:completions`, `read:combos` | A kombó minden szolgáltatójának éles tesztelése valódi upstream-hívással                                                |
| `omniroute_get_provider_metrics`   | `read:health`                        | Szolgáltatónkénti mérőszámok p50/p95/p99 késleltetéssel és a megszakító állapotával                                     |
| `omniroute_best_combo_for_task`    | `read:combos`, `read:health`         | Feladattípus alapján kombó ajánlása költségkeret- és késleltetési korlátozásokkal                                       |
| `omniroute_explain_route`          | `read:health`, `read:usage`          | Annak magyarázata, hogy egy kérés miért egy adott szolgáltatóhoz lett irányítva (pontozási tényezők + tartalékok)       |
| `omniroute_get_session_snapshot`   | `read:usage`                         | Teljes munkamenet-pillanatkép: költség, tokenek, leggyakrabban használt modellek/szolgáltatók, hibák, költségkeret-őr   |
| `omniroute_db_health_check`        | `read:health`, `write:resilience`    | Adatbázis-eltérések diagnosztizálása (és opcionális automatikus javítása), például hibás kombóhivatkozások / árva sorok |
| `omniroute_sync_pricing`           | `pricing:write`                      | Árazási adatok szinkronizálása külső forrásokból (LiteLLM); támogatja a `dryRun` módot                                  |

## Gyorsítótár-eszközök (2)

| Eszköz                  | Hatókörök     | Leírás                                                                     |
| :---------------------- | :------------ | :------------------------------------------------------------------------- |
| `omniroute_cache_stats` | `read:cache`  | Szemantikus gyorsítótár-, prompt-gyorsítótár- és idempotencia-statisztikák |
| `omniroute_cache_flush` | `write:cache` | A gyorsítótár ürítése globálisan vagy aláírás/modell alapján               |

## Tömörítő eszközök (13)

| Eszköz                              | Hatókör             | Leírás                                                                                                                                           |
| :---------------------------------- | :------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------- |
| `omniroute_compression_status`      | `read:compression`  | Tömörítési beállítások, elemzési összefoglaló és gyorsítótár-tudatos statisztikák (beleértve `analytics.mcpDescriptionCompression` metaadatokat) |
| `omniroute_compression_configure`   | `write:compression` | Konfigurálja a tömörítési módot, a küszöbértéket, a célarányt, a rendszer azonnali megőrzését, MCP leírásának tömörítési kapcsolóját             |
| `omniroute_set_compression_engine`  | `write:compression` | Válassza ki az aktív motort (off/caveman/rtk/stacked) és Caveman/RTK intenzitást                                                                 |
| `omniroute_list_compression_combos` | `read:compression`  | Sorolja fel a megnevezett kompressziós kombókat és azok motorvezetékeit                                                                          |
| `omniroute_compression_combo_stats` | `read:compression`  | Az elemzés tömörítési kombináció és motor szerint csoportosítva                                                                                  |
| `omniroute_ccr_store`               | `write:compression` | Tárolja a hívó féltől elkülönített tartalmat a behatárolt memórián belüli CCR tárolóban, és adjon vissza egy jelölőt és `ccr://` hivatkozást     |
| `omniroute_ccr_retrieve`            | `read:compression`  | Töltse le CCR tartalmat teljes egészében vagy fej, farok, vonalak, grep és statisztikai módokkal                                                 |
| `omniroute_ccr_inspect`             | `read:compression`  | A hívó tulajdonában lévő CCR metaadatok ellenőrzése tartalom visszaadása nélkül                                                                  |
| `omniroute_ccr_list`                | `read:compression`  | Sorolja fel a hívó tulajdonában lévő CCR blokkok oldalszámozott metaadatait                                                                      |
| `omniroute_ccr_delete`              | `write:compression` | Törölje a hívó tulajdonában lévő CCR blokkot                                                                                                     |
| `omniroute_ccr_stats`               | `read:compression`  | Jelentse a hívó hatókörű memóriahasználatot, az életciklus-számlálókat és a tárolási korlátokat                                                  |
| `omniroute_rtk_discover`            | `read:compression`  | Fedezze fel az ismétlődő zajokat az opt-in RTK kimeneti mintákban                                                                                |
| `omniroute_rtk_learn`               | `read:compression`  | Áttekinthető RTK szűrővázlat létrehozása az önkéntes mintákból                                                                                   |

CCR bejegyzések kétszintű tárolót használnak: egy forró memórián belüli réteget, amelyet helyi, nem felhőalapú futási környezeteken támogat egy tartós SQLite réteg (`ccr_blocks`, alapértelmezés szerint be van kapcsolva), így a blokk túléli a kilakoltatást vagy az újraindítást, amíg TTL ki nem fogy — `COMPRESSION_CCR_DURABLE_STORE=false` KB. A tartós írás a legjobb erőfeszítés: eldobják, amíg 1000 írás már függőben van, és a sikertelen SQLite írást naplózza, nem próbálja újra, így a blokk újraindításkor elveszik. Minden blokk 2 MiB-re, mindegyik fő 16 MiB, a globális tároló pedig 64 MiB ra korlátozódik. A bejegyzések alapértelmezés szerint 24 órás TTL (maximum hét nap). A teljes MCP lekérdezés 256 KiB-re korlátozódik; a nagyobb blokkok elérhetők maradnak a ranged és grep módokon keresztül. A tárolást, a visszakeresést, a listázást, az ellenőrzést, a törlést és a statisztikákat a hitelesített API-kulcs elválasztja. Az ellenőrzési rekordok kivonatokat és méret metaadatokat tartalmaznak, tartalmat soha. A kezelőre vonatkozó részletek (a két jelölő, az ügyfél előfeltételei, `codemode:false`, az eszközenkénti hatókör, az oldalszámozás és a diagnosztikai mátrix) megtalálhatók [a Compression Engines → Előfeltételek / kezelői útmutatóban](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

`omniroute_compression_status` külön jelenti MCP leírás tömörítését `analytics.mcpDescriptionCompression` alatt. Ezek az értékek MCP listázható leírások metaadat-méretére vonatkozó becslések (`tools`, `prompts`, `resources` és `resourceTemplates`); ezek nem szolgáltatói használati nyugták, és `source: "mcp_metadata_estimate"` jelzéssel vannak ellátva.

### MCP Accessibility Tree Filter (v3.8.0)

A fenti tömörítési eszközöktől eltekintve OmniRoute tartalmaz egy végrehajtás utáni szűrőt, amely tömöríti a** eszköz eredményeit** MCP browser/accessibility eszközöket, mielőtt visszaküldik őket az ügynöknek. Ez a szűrő önmagában nem egy eszköz — hanem transzparensen fut minden olyan eszközeredményen, amely bőbeszédű akadálymentesítési fát vagy böngésző-pillanatkép szöveget tartalmaz (≥ 2000 karakter).

Legfontosabb viselkedések:

- Összecsukja ≥ 30 egymást követő ismétlődő testvérsort a head + tail összefoglalóba
- Megőrzi Playwright/computer-use által igényelt `[ref=eXX]` horgonyokat
- A túlméretezett szöveget keményen csonkolja (> 50 000 karakter) navigációs utalással
- Várható megtakarítás:** 60-80%** a böngésző pillanatképei rakományain

Konfiguráció: `compression.mcpAccessibility` a globális beállításokban (migráció 056). Megvalósítás: `open-sse/services/compression/engines/mcpAccessibility/`. Teljes dokumentumok: [Compression Engines — MCP Accessibility Tree Filter](../compression/COMPRESSION_ENGINES.md#mcp-accessibility-tree-filter).

Az eszközök mögötti futásidejű tömörítési modellért lásd: [Compression Engines](../compression/COMPRESSION_ENGINES.md) és [RTK Compression](../compression/RTK_COMPRESSION.md).

## 1Proxy-eszközök (3)

| Eszköz                      | Hatókörök      | Leírás                                                                                      |
| :-------------------------- | :------------- | :------------------------------------------------------------------------------------------ |
| `omniroute_oneproxy_fetch`  | `read:proxies` | Ingyenes proxyk lekérése az 1proxy piacteréről (protokoll-/ország-/minőség-/limit-szűrők)   |
| `omniroute_oneproxy_rotate` | `read:proxies` | A stratégia alapján (`random` / `quality` / `sequential`) következő elérhető proxy lekérése |
| `omniroute_oneproxy_stats`  | `read:proxies` | Készletstatisztikák, szinkronizálási állapot, protokoll és ország szerinti eloszlás         |

## Memóriaeszközök (3)

A következő helyen definiálva: `open-sse/mcp-server/tools/memoryTools.ts`. A hitelesítés és a hatókörök kikényszerítése a szabványos MCP-hatókörfolyamaton keresztül történik.

| Eszköz                    | Hatókörök      | Leírás                                                                                          |
| :------------------------ | :------------- | :---------------------------------------------------------------------------------------------- |
| `omniroute_memory_search` | `read:memory`  | Memóriák keresése lekérdezés / típus / API-kulcs alapján, tokenkeret-kikényszerítéssel          |
| `omniroute_memory_add`    | `write:memory` | Új memória-bejegyzés hozzáadása (`factual` / `episodic` / `procedural` / `semantic`)            |
| `omniroute_memory_clear`  | `write:memory` | Memóriák törlése egy API-kulcshoz, opcionálisan típus vagy `olderThan` időbélyeg alapján szűrve |

## Képességeszközök (4)

A következő helyen definiálva: `open-sse/mcp-server/tools/skillTools.ts`. A `src/lib/skills/registry` + `src/lib/skills/executor` támogatásával működik.

| Eszköz                        | Hatókörök        | Leírás                                                                                                     |
| :---------------------------- | :--------------- | :--------------------------------------------------------------------------------------------------------- |
| `omniroute_skills_list`       | `read:skills`    | A regisztrált képességek listázása, opcionális szűréssel API-kulcs, név vagy engedélyezett állapot alapján |
| `omniroute_skills_enable`     | `write:skills`   | Egy adott képesség engedélyezése vagy letiltása azonosító alapján                                          |
| `omniroute_skills_execute`    | `execute:skills` | Képesség végrehajtása a megadott bemenettel, majd a végrehajtási rekord visszaadása                        |
| `omniroute_skills_executions` | `read:skills`    | A legutóbbi képesség-végrehajtások előzményeinek listázása                                                 |

## Notion-környezeti forrás (6)

A következő helyen definiálva: `open-sse/mcp-server/tools/notionTools.ts`. A token a `key_value` táblában tárolódik a `src/lib/db/notion.ts` használatával. REST-kliens itt: `src/lib/notion/api.ts`. A beállítások API-ja itt található: `src/app/api/settings/notion/route.ts`. Az irányítópult felhasználói felülete itt található: `src/app/(dashboard)/dashboard/endpoint/components/NotionSourceCard.tsx`.

Állítsd be a Notion-integrációs tokenedet az Endpoint irányítópult **Környezeti források** lapján vagy a REST API-n keresztül:

```bash
# Token beállítása
curl -X POST http://localhost:20128/api/settings/notion \
  -H "Content-Type: application/json" \
  -d '{"token": "ntn_..."}'

# Állapot ellenőrzése
curl http://localhost:20128/api/settings/notion

# Kapcsolat bontása
curl -X DELETE http://localhost:20128/api/settings/notion
```

| Eszköz                       | Hatókörök      | Leírás                                                                    |
| :--------------------------- | :------------- | :------------------------------------------------------------------------ |
| `notion_search`              | `read:notion`  | Teljes szövegű keresés az összes oldal és adatbázis között                |
| `notion_get_page`            | `read:notion`  | Oldal lekérése azonosító alapján a tulajdonságaival együtt                |
| `notion_list_block_children` | `read:notion`  | Egy oldal vagy blokk gyermekblokkjainak listázása                         |
| `notion_query_database`      | `read:notion`  | Adatbázis lekérdezése szűrőkkel, rendezésekkel és lapozással              |
| `notion_get_database`        | `read:notion`  | Adatbázisséma lekérése azonosító alapján                                  |
| `notion_append_blocks`       | `write:notion` | Gyermekblokkok hozzáfűzése egy szülőblokkhoz (kérésenként legfeljebb 100) |

## Agent Skill-katalógus eszközei (3)

A(z) `open-sse/mcp-server/tools/agentSkillTools.ts` fájlban definiálva. A `src/lib/agentSkills/catalog` által támogatva. Ezek az eszközök a 45 bejegyzést tartalmazó Agent Skills-dokumentációs katalógust teszik elérhetővé MCP-kliensek és külső ügynökök számára. Hatókör: `read:catalog`.

| Eszköz                            | Hatókörök      | Leírás                                                                                                                                                                        |
| :-------------------------------- | :------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `omniroute_agent_skills_list`     | `read:catalog` | Az összes 45 agent skill felsorolása opcionális `category` (api\|cli) és `area` szűrőkkel; metaadatokat és lefedettséget ad vissza                                            |
| `omniroute_agent_skills_get`      | `read:catalog` | Egyetlen skill teljes metaadatainak és SKILL.md-tartalmának lekérése a kanonikus `id` alapján                                                                                 |
| `omniroute_agent_skills_coverage` | `read:catalog` | Lefedettségi statisztikák: a 23 API-, 21 CLI- és 1 konfigurációs skill közül hány rendelkezik SKILL.md-fájllal a fájlrendszeren a katalógusban szereplő teljes számhoz képest |

A teljes katalógust és azt, hogy a külső ügynökök hogyan használhatják, lásd az [AGENT-SKILLS.md](./AGENT-SKILLS.md) fájlban.

## Kapcsolódó keretrendszerek (v3.8.0)

A fenti MCP eszközkészlet ( `countUniqueMcpTools()` által számolva) szándékosan a futásidejű routing/cache/compression/memory/skills/proxy/context-source műveletekre van beállítva. Két szomszédos keretrendszer érkezik a MCP szerver mellett a 3.8.0-s verzióban, és külön dokumentálják:

### Felhőügynökök

A felhőügynökök folyamaton kívül futó AI-kódoló ügynökök (codex-cloud, cursor-cloud, devin, jules), amelyek az LLM-szolgáltatóknál használt kapcsolati modellen keresztül kapcsolódnak az OmniRoute-hoz. Saját REST-felületükön (`/api/v1/agents/*`) érhetők el, és **nem** részei az MCP-eszközkatalógusnak — egy felhőügynök meghívása nem használ fel MCP-hatókört.

- Megvalósítás: `src/lib/cloudAgent/` (`registry.ts`, `agents/codex.ts`, `agents/cursor.ts`, `agents/devin.ts`, `agents/jules.ts`).
- Életciklus: `createTask`, `getStatus`, `approvePlan`, `sendMessage`, `listSources`.
- Dokumentáció: [docs/frameworks/CLOUD_AGENT.md](./CLOUD_AGENT.md).

### Guardrails

A Guardrails a csevegési folyamaton belül alkalmazott, végrehajtás előtti/utáni szűrők (vision-bridge, pii-masker, prompt-injection). Az MCP-eszköz-/útválasztási réteg elérése előtt futnak le, és strukturált szabálysértéseket küldenek az auditfolyamatba; nem MCP-eszközökként kerülnek meghívásra.

- Megvalósítás: `src/lib/guardrails/`.
- Dokumentáció: [docs/security/GUARDRAILS.md](../security/GUARDRAILS.md).

Egy blokkoltnak tűnő MCP-hívás hibakeresésekor ellenőrizze mind az MCP auditnaplóját (`scope_denied:*` bejegyzések), mind a Guardrails auditnyomát — előfordulhat, hogy egy kérést egy Guardrail elutasít, **mielőtt** az egyáltalán elérné az MCP-hatókörök kényszerítését végző réteget.

---

## REST API-végpontok

| Végpont                | Metódus               | Leírás                                                                                                        | Hitelesítés                 |
| :--------------------- | :-------------------- | :------------------------------------------------------------------------------------------------------------ | :-------------------------- |
| `/api/mcp/status`      | `GET`                 | Szerverállapot: szívverés, a HTTP-átvitel állapota, az audittevékenység összefoglalása                        | Kezelési (munkamenet/admin) |
| `/api/mcp/tools`       | `GET`                 | Eszközkatalógus (név, leírás, hatókörök, fázis, forrásvégpontok)                                              | Kezelési                    |
| `/api/mcp/sse`         | `GET` / `POST`        | SSE-átviteli végpont (az `mcpEnabled` + `mcpTransport === "sse"` beállítás engedélyezi)                       | API-kulcs + hatókörök       |
| `/api/mcp/stream`      | `POST`/`GET`/`DELETE` | Streamelhető HTTP-átvitel (az `mcp-session-id` fejlécet használja; a `DELETE` lezárja a munkamenetet)         | API-kulcs + hatókörök       |
| `/api/mcp/audit`       | `GET`                 | Az `mcp_tool_audit` auditnapló-bejegyzései (szűrők: `limit`, `offset`, `tool`, `success`, `apiKeyId`)         | Kezelési                    |
| `/api/mcp/audit/stats` | `GET`                 | Összesített auditstatisztikák (`totalCalls`, `successRate`, `avgDurationMs`, leggyakrabban használt eszközök) | Kezelési                    |

Forrásfájlok: `src/app/api/mcp/{status,tools,sse,stream,audit,audit/stats}/route.ts`.

Mind az SSE-, mind a Streamable HTTP-átvitel blokkolva van addig, amíg az MCP-szervert nem engedélyezik a Beállításokban (`mcpEnabled`), és ki nem választják a megfelelő `mcpTransport` értéket. Ha nem megfelelő átvitel van beállítva, a végpont HTTP 400-as választ ad a beállítások módosítására vonatkozó javaslattal.

---

## Hitelesítés és hatókörök

Az MCP-eszközhívások a hívó féltől olvassák be a hatókör-karakterláncokat. Ez az ellenőrzés a három
független névtér egyikében történik. Az egyik ellenőrzőnél elért siker nem jelent sikert a többi
ellenőrzőnél. A szabályok itt találhatók: [Három hatókörnévtér](#three-scope-namespaces).
Az eszközkatalógus itt található: [MCP-eszközök hatókörei](#mcp-tool-scopes).

### Három hatókörnévtér

Az API-kulcson lévő `manage`, az MCP-eszközön lévő `read:compression` és az
`oma_live_…` hozzáférési tokenen lévő `read` három különböző jogosultság. Azok a hívók, akik
`read` hozzáférési tokent küldenek egy módosító kezelési útvonalhoz, HTTP 403-as választ kapnak:
`Access token scope 'read' is insufficient; 'write' required.`
Ezt a rangsort a `scopeSatisfies` kezeli. Nem kérdezi le az MCP-táblát, és az MCP-illesztő sem
kérdezi le ezt.

| Névtér                 | Hitelesítő adat                                                                                         | Ellenőrző                          | Egy siker ezt engedélyezi                                                           |
| :--------------------- | :------------------------------------------------------------------------------------------------------ | :--------------------------------- | :---------------------------------------------------------------------------------- |
| API-kulcs kezelése     | `api_keys.scopes`                                                                                       | `hasManageScope`                   | A kezelési REST-műveleteket az adott Bearer-kulcshoz                                |
| API-kulcs-kiegészítő   | ugyanaz a tömb, egyetlen pontos karakterlánc                                                            | az alább megnevezett segédfüggvény | Csak az adott képességet                                                            |
| MCP-eszközök hatókörei | ugyanaz a tömb, ellenkező esetben MCP `_meta` (csak HTTP/SSE), ellenkező esetben `OMNIROUTE_MCP_SCOPES` | `scopeMatches`                     | Az adott eszközt, amint a kényszerítés be van kapcsolva                             |
| Hozzáférési token      | `oma_live_…`                                                                                            | `scopeSatisfies`                   | Azt a kezelési útvonalat, amelynek metódusa és elérési útja az adott rangot igényli |

Az egyes hitelesítő adatok létrehozását a
[Management Authentication](../guides/MANAGEMENT-AUTH.md) ismerteti.

#### API-kulcs-hatókörök

Egyetlen `api_keys.scopes` tömb szolgál két feladatra. Ezek különböző függvényeket használnak.

**Kezelési REST.** A `manage` és az `admin` a
`MANAGEMENT_API_KEY_SCOPES` (`src/shared/constants/managementScopes.ts`) elemei.
A `hasManageScope` engedélyezi az adott kulccsal végzett kezelési útvonalakat. Az `admin` ezeken
az útvonalakon kezelési jogosultságot biztosít. Az `admin` szó itt nem a hozzáférési token rangját
jelenti, és nem terjeszti ki az MCP-eszközök hatóköreit.

**Kiegészítő karakterláncok.** Mindegyik pontos tagsági teszt, és mindegyik a
`MANAGEMENT_API_KEY_SCOPES`-on kívül marad.

| Hatókör                        | Egy siker ezt engedélyezi                                                                                                                                                                   |
| :----------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `mcp:connect`                  | Csak a nem loopback `/api/mcp/` LOCAL_ONLY kivételt (`hasMcpConnectOrManageScope`). A `manage` vagy `admin` hatókörrel rendelkező kulcs szintén megfelel ennek a kivételnek.                |
| `self:usage`                   | A kulcshoz tartozó `GET /api/v1/me/status` kérést (`src/app/api/v1/me/status/route.ts`). A `POST /api/keys` létrehozáskor hozzáadja ezt a hatókört (`normalizeSelfServiceScopesForCreate`). |
| `self:account-quota`           | A státuszválaszban szereplő felsőbb szintű fiókkvótákat (`src/lib/usage/apiKeySelfService.ts`). A státuszútvonal továbbra is `self:usage` hatókört igényel.                                 |
| `policy:bypass-provider-quota` | A kulcshoz tartozó következtetési hívások kihagyják a szolgáltatói kvótára vonatkozó szabályzatot (`hasProviderQuotaBypassScope` a `src/sse/handlers/chat.ts` fájlban).                     |

#### Illesztés

A katalógus a [MCP-eszközök hatókörei](#mcp-tool-scopes) alatti táblázat. Ne kezeld a
`MCP_SCOPE_LIST` elemet a `src/shared/constants/mcpScopes.ts` fájlban katalógusként:
ez az eredeti, típusosan meghatározott részhalmaz. A későbbi eszközök további hatóköröket
deklarálnak mellette (`read:notion`, `read:skills`, `read:local-corpus` és a táblázat többi eleme).

Az `open-sse/mcp-server/scopeEnforcement.ts` fájlban található `evaluateToolScopes` akkor engedélyez
egy hívást, ha minden szükséges hatókör illeszkedik valamelyik megadott hatókörhöz:

- A `*` minden szükséges hatókörhöz illeszkedik.
- A `*` karakterre végződő megadott hatókör illeszkedik ahhoz a szükséges hatókörhöz, amely a csillag
  előtti előtaggal kezdődik. A `read:*` illeszkedik a `read:compression` hatókörhöz.
- Minden más megadott hatókör csak a vele azonos, pontos szükséges karakterlánchoz illeszkedik.

Az a kulcs, amelynek hatókörei `["manage"]`, nem felel meg a `read:compression` hatókörre végzett
`scopeMatches` ellenőrzésnek. Ugyanez a hívás sikertelen az `admin`, `mcp:connect`, `read` és
`write` esetén is, ha csak ezek a megadott karakterláncok állnak rendelkezésre. Az MCP-eszközök
hatókörei között nincs hierarchia a záró `*` karakteren túl.

Az `OMNIROUTE_MCP_ENFORCE_SCOPES=true` globálisan engedélyezi a kényszerítést (az alapértelmezett érték
`false`). A kényszerítés akkor is kötelező, amikor a HTTP/SSE az `authInfo` alapján oldja fel egy
kulcs hatóköreit, és a kulcs nem rendelkezik `manage` vagy `admin` hatókörrel, beleértve a loopbacken
keresztül küldött kéréseket is. A fennmaradó folyamatokban a globális jelző szabályozza, hogy a
`evaluateToolScopes` ellenőrzi-e a katalógust. A HTTP/SSE a Bearer-kulcs `api_keys.scopes` értékét
ettől a jelzőtől függetlenül az `authInfo` értékéhez köti
(lásd: [HTTP-hatókörök kulcsonkénti kötése](#per-key-http-scope-binding-7895)).
Ha nem oldhatók fel kulcshatókörök, a megadott halmaz először az MCP `_meta` értékére esik vissza
(csak HTTP/SSE-hívók esetén, HTTP-hitelesítési kontextuson belül veszi figyelembe; a stdio-hívó
`_meta` értékét figyelmen kívül hagyja, mert azt a kliens vezérli, és nem hordoz hívónkénti
identitást), majd az `OMNIROUTE_MCP_SCOPES` értékére.

#### Hozzáférési tokenek hatókörei

Az `oma_live_…` tokenek (`src/lib/accessTokens/scopes.ts`) `read`, `write` vagy `admin`
értéket hordoznak. A `scopeSatisfies` rangsor: az `admin` lefedi a `write` és a `read`
értéket, a `write` pedig lefedi a `read` értéket. Az ismeretlen hatókörök semmit sem fednek le.

Az `evaluateAccessTokenAuth` (`src/server/authz/accessTokenAuth.ts`) ezt a rangsort veti össze az
`inferRequiredScope` (`src/server/authz/accessScopes.ts`) értékével:

- A `GET`, `HEAD` és `OPTIONS` a `read` hatókört igényli.
- Minden más metódus a `write` hatókört igényli.
- Az `ADMIN_SCOPE_PREFIXES` útvonalai minden metódushoz `admin` hatókört igényelnek. Az `/api/mcp`
  szerepel ezen a listán, ezért egy `write` hozzáférési token továbbra sem hívhatja az MCP HTTP
  felületét.
- Az `ADMIN_MUTATION_PREFIXES` útvonalai csak módosítások esetén igényelnek `admin` hatókört.
- Az `ADMIN_MUTATION_EXACT_PATHS` (`/api/settings`,
  `/api/settings/require-login`) útvonalai csak módosítások esetén és kizárólag az adott
  pontos útvonalon igényelnek `admin` hatókört — az egyéb `/api/settings/*` alútvonalak továbbra is
  `write` hatókört használnak.

A `PATCH /api/keys/{id}` módosításnak számít, és nem szerepel ezekben az adminisztrátori listákban, ezért egy
`read` token 403-as választ kap:
`Access token scope 'read' is insufficient; 'write' required.`
Ezt az útvonalat egy `write` vagy `admin` hozzáférési token kielégíti. A dashboard JWT, a
loopback CLI gépazonosító-tokenje, valamint a `manage` vagy `admin` jogosultsággal rendelkező API-kulcs
más ágakat használ, és erre a rangsorra nem vonatkozik szűkítés.

Az a hozzáférési token, amely átmegy a `/api/mcp` útvonalhoz tartozó `scopeSatisfies` ellenőrzésen,
csak a kezelési kapun jutott át. Az eszközhívások továbbra is az API-kulcs hatókörein futtatják a
`scopeMatches` ellenőrzést. A hozzáférési token rangsora nem bemenet a `scopeMatches` számára.

### MCP-eszközök hatókörei

A hatókörök kikényszerítése az `open-sse/mcp-server/scopeEnforcement.ts` fájlban van központosítva.
Minden eszköz meghatározott hatóköröket igényel:

| Hatókör               | Eszközök                                                                                                                                                                          |
| :-------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `read:health`         | `get_health`, `get_provider_metrics`, `simulate_route`, `explain_route`, `best_combo_for_task`, `db_health_check`                                                                 |
| `read:combos`         | `list_combos`, `get_combo_metrics`, `simulate_route`, `best_combo_for_task`, `test_combo`                                                                                         |
| `write:combos`        | `switch_combo`, `set_routing_strategy`                                                                                                                                            |
| `read:quota`          | `check_quota`                                                                                                                                                                     |
| `read:usage`          | `cost_report`, `get_session_snapshot`, `explain_route`                                                                                                                            |
| `read:models`         | `list_models_catalog`                                                                                                                                                             |
| `execute:completions` | `route_request`, `test_combo`                                                                                                                                                     |
| `execute:search`      | `web_search`, `x_search`, `web_fetch`                                                                                                                                             |
| `write:budget`        | `set_budget_guard`                                                                                                                                                                |
| `write:resilience`    | `set_resilience_profile`, `db_health_check`                                                                                                                                       |
| `pricing:write`       | `sync_pricing`                                                                                                                                                                    |
| `read:cache`          | `cache_stats`                                                                                                                                                                     |
| `write:cache`         | `cache_flush`                                                                                                                                                                     |
| `read:compression`    | `compression_status`, `list_compression_combos`, `compression_combo_stats`                                                                                                        |
| `write:compression`   | `compression_configure`, `set_compression_engine`                                                                                                                                 |
| `read:proxies`        | `oneproxy_fetch`, `oneproxy_rotate`, `oneproxy_stats`                                                                                                                             |
| `read:notion`         | `notion_search`, `notion_get_page`, `notion_list_block_children`, `notion_query_database`, `notion_get_database`                                                                  |
| `write:notion`        | `notion_append_blocks`                                                                                                                                                            |
| `read:memory`         | `memory_search`                                                                                                                                                                   |
| `write:memory`        | `memory_add`, `memory_clear`                                                                                                                                                      |
| `read:skills`         | `skills_list`, `skills_executions`                                                                                                                                                |
| `write:skills`        | `skills_enable`                                                                                                                                                                   |
| `execute:skills`      | `skills_execute`                                                                                                                                                                  |
| `read:catalog`        | `agent_skills_list`, `agent_skills_get`, `agent_skills_coverage`                                                                                                                  |
| `read:tools`          | `omniroute_tool_search`                                                                                                                                                           |
| `read:radar`          | `omniroute_radar_catalog`                                                                                                                                                         |
| `read:gamification`   | `gamification_profile`, `gamification_rank`, `gamification_leaderboard`, `gamification_badges`, `gamification_servers`, `gamification_anomalies`                                  |
| `write:gamification`  | `gamification_invite`, `gamification_transfer`                                                                                                                                    |
| `read:plugins`        | `plugin_list`, `plugin_executions`                                                                                                                                                |
| `write:plugins`       | `plugin_scan`, `plugin_install`, `plugin_uninstall`, `plugin_activate`, `plugin_deactivate`, `plugin_configure`                                                                   |
| `read:obsidian`       | 13 olvasási eszköz — `obsidian_list_vault`, `obsidian_read_note`, `obsidian_search_simple`, `obsidian_search_structured`, `obsidian_get_periodic_note`, `obsidian_sync_status`, … |
| `write:obsidian`      | 9 írási eszköz — `obsidian_write_note`, `obsidian_append_note`, `obsidian_patch_note`, `obsidian_move_note`, `obsidian_delete_note`, `obsidian_sync_trigger`, …                   |
| `read:local-corpus`   | `local_corpus_search`, `local_corpus_read`, `local_corpus_status`                                                                                                                 |

A helyettesítő karakteres hatókörök támogatottak: a `read:*` minden olvasási hatókört megad, a `*` pedig teljes hozzáférést biztosít.

### `mcp:connect` — szűk útvonal-képesség (#7895)

A HTTP/SSE MCP-átvitel (`/api/mcp/*`) elérése a loopback-címen vagy a megbízható LAN-on kívülről megköveteli az
`/api/mcp/` LOCAL_ONLY kivételt (lásd: `docs/security/ROUTE_GUARD_TIERS.md`). Korábban
ez a kivétel csak teljes `manage`/`admin` hatókörű API-kulcsot fogadott el — ez túl széles egy
olyan hívó számára, amelynek csak MCP-vel kell kommunikálnia. A `src/shared/constants/managementScopes.ts` most
exportálja az `MCP_CONNECT_SCOPE = "mcp:connect"` értéket: ez egy hozzáadó, szűk hatókör (ugyanazon elv alapján, mint a
`SELF_USAGE_SCOPE`), amely KIZÁRÓLAG a `/api/mcp/` megkerülését engedélyezi a
`src/server/authz/policies/management.ts` fájlban — nem biztosít más management-útvonalakhoz hozzáférést,
és szándékosan NEM szerepel a `MANAGEMENT_API_KEY_SCOPES` értékében. Az `manage`/`admin`
hatókört tartalmazó kulcs továbbra is változatlanul átmegy a kivételen; az
`mcp:connect` alacsonyabb jogosultságú alternatíva távoli, kizárólag MCP-t használó hívók számára,
amelynek ellenőrzése a `hasMcpConnectOrManageScope()` segítségével történik.

### Kulcsonkénti HTTP-hatókör-hozzárendelés (#7895)

HTTP/SSE esetén az `open-sse/mcp-server/httpTransport.ts` most a
`resolveMcpCallerAuthInfo()` (`open-sse/mcp-server/httpAuthContext.ts`) segítségével feloldja a hívó tényleges
`api_keys.scopes` értékét, és továbbadja azt az MCP SDK
`transport.handleRequest(req, { authInfo })` metódusának, így az egyes eszközhívásokhoz eljutó
`extra.authInfo.scopes` a Bearer-kulcs saját hatóköreit tükrözi.
A `scopeEnforcement.ts` `resolveCallerScopeContext()` függvénye már korábban is előnyben részesítette az `authInfo` értéket
a `_meta` és az `OMNIROUTE_MCP_SCOPES` környezeti változó tartalékával szemben — ez most csak feltölti ezt az első,
legmagasabb prioritású forrást, amely korábban HTTP-n nem volt biztosítva. Ha nem oldható fel API-kulcs
(nincs fejléc vagy érvénytelen a kulcs), az `authInfo` értéke `undefined` marad, és a feloldás változatlanul
a meglévő `meta`/env láncon halad tovább. A stdio nem rendelkezik hívónkénti identitással (lásd:
`mcpCallerIdentity.ts`), ezért a kulcsonkénti hozzárendelés nem érinti — kihagyja a `_meta` lépést
(a `_meta` csak HTTP-hitelesítési kontextuson belül érvényesül, #15159), és kizárólag az
`OMNIROUTE_MCP_SCOPES` környezeti kulcsból oldja fel a hatóköröket.

**A kényszerített hatókör-ellenőrzés a szűk hatókörű HTTP/SSE-hívók esetén mindig aktív, függetlenül az
`OMNIROUTE_MCP_ENFORCE_SCOPES` értékétől.**
Az `open-sse/mcp-server/server.ts::withScopeEnforcement()` feltétel nélkül bekapcsolja az eszközönkénti hatókör-
ellenőrzést (`scopeEnforcement.ts` `shouldForceScopeEnforcement()` függvénye),
amikor a `resolveCallerScopeContext()` feloldása szerint
`source === "authInfo"` (vagyis valódi, kulcsonkénti HTTP Authorization-fejléc, csak HTTP/SSE esetén), ÉS az adott
kulcs nem rendelkezik teljes `manage`/`admin` hatókörrel. Ez megszünteti azt a hiányosságot, amelyben egy
KIZÁRÓLAG a szűk `mcp:connect` megkerülési hatókört tartalmazó kulcs — amelyről fentebb dokumentáltuk, hogy mást nem engedélyez, csak
a `/api/mcp/` LOCAL_ONLY kivételt — egyébként minden MCP-eszközt meghívhatott volna, miután egy üzemeltető
engedélyezte a távoli/nem loopbackes MCP-hozzáférést, pusztán azért, mert az `OMNIROUTE_MCP_ENFORCE_SCOPES` alapértelmezés szerint
`false` értékkel érkezik. A HTTP-n használt `manage`/`admin` kulcs, a stdio-hívók és a kulcsonkénti
`authInfo` nélküli HTTP-folyamatok továbbra is a globális jelző viselkedését követik. A localhost nem mentesíti a
szűk kulcshatókörökkel rendelkező HTTP-hívót a kötelező ellenőrzés alól.

## Környezeti változók

| Változó                                 | Alapértelmezett                       | Cél                                                                                                                                                                                                                                                                                                  |
| :-------------------------------------- | :------------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_BASE_URL`                    | `http://localhost:20128`              | Az MCP-kiszolgáló által az OmniRoute belső API-jainak hívásakor használt alap-URL                                                                                                                                                                                                                    |
| `OMNIROUTE_API_KEY`                     | (üres)                                | Az `Authorization: Bearer` fejlécként a belső API-hívásokhoz továbbított API-kulcs                                                                                                                                                                                                                   |
| `OMNIROUTE_MCP_ENFORCE_SCOPES`          | `false` (csak a `"true"` engedélyezi) | Globális eszköz-hatókör-ellenőrzéseket engedélyez; a megtagadások naplózása: `scope_denied:<reason>`. Az ellenőrzések mindig érvényesülnek a HTTP/SSE-hívóknál, ha a kulcsonkénti `authInfo` nem tartalmaz `manage`/`admin` értéket, még loopback esetén is. Más folyamatok ezt a jelzőt használják. |
| `OMNIROUTE_MCP_SCOPES`                  | (üres)                                | Vesszővel elválasztott engedélyezési lista az alapértelmezés szerint „elérhetőnek” tekintett hatókörökről (akkor használatos, ha a hívó nem adja meg a saját hatóköreit)                                                                                                                             |
| `OMNIROUTE_MCP_COMPRESS_DESCRIPTIONS`   | (nincs beállítva = be)                | Ha `0/false/off/no` értékre van állítva, letiltja az MCP-leírások tömörítését a regisztrációkor                                                                                                                                                                                                      |
| `OMNIROUTE_MCP_DESCRIPTION_COMPRESSION` | (nincs beállítva = be)                | A fenti kapcsoló alternatív aliasa                                                                                                                                                                                                                                                                   |
| `OMNIROUTE_MCP_FETCH_TIMEOUT_MS`        | `10000`                               | A belső kezelési olvasási műveletek (állapot, rugalmasság, kombinációk, kvóta, használat) megszakítására rendelkezésre álló idő                                                                                                                                                                      |
| `OMNIROUTE_MCP_UPSTREAM_TIMEOUT_MS`     | `60000`                               | A szolgáltatói válaszra váró ugrások (`route_request`, `web_search`, `web_fetch`) megszakítására rendelkezésre álló idő                                                                                                                                                                              |
| `MCP_TOOL_DENY`                         | (nincs beállítva = nincs szűrő)       | Vesszővel elválasztott eszköznevek, amelyeket ki kell hagyni a `tools/list` eredményéből (az eszközök számának csökkentése — lásd alább)                                                                                                                                                             |
| `MCP_TOOL_ALLOW`                        | (nincs beállítva = nincs szűrő)       | Vesszővel elválasztott eszköznevek, amelyeket kizárólag meg kell tartani (engedélyezési listás mód — lásd alább)                                                                                                                                                                                     |
| `DATA_DIR`                              | `~/.omniroute`                        | A heartbeat-fájl ide kerül: `${DATA_DIR}/runtime/mcp-heartbeat.json`                                                                                                                                                                                                                                 |

---

## Leírás tömörítése

Az MCP-eszközök, -promptok és -erőforrások regisztrációkor/listázáskor tömöríthetik a leírásokat, hogy csökkentsék a klienseknek átadott metaadatok méretét (és ezáltal a prompt kontextusköltségét). A megvalósítás az `open-sse/mcp-server/descriptionCompressor.ts` fájlban található, és a `createMcpServer()` függvényben található `compressMcpRegistryMetadata` kapcsolja be az MCP-szerverbe.

- A tömörítés a leírásszövegen fut le a Caveman szabálykészlettel (`getRulesForContext("all", "full")`), megőrzött blokkok kinyerésével (kódspanek, keretezett blokkok stb.), így a strukturális tartalom nem módosul.
- Telepítésenként kapcsolható a `key_value` beállítástáblában található `compression.mcpDescriptionCompressionEnabled` értékkel (alapértelmezés: engedélyezve) — a felületen **Analitika → MCP-leírások tömörítése** néven érhető el.
- Folyamatszinten a `OMNIROUTE_MCP_COMPRESS_DESCRIPTIONS=false` vagy a `OMNIROUTE_MCP_DESCRIPTION_COMPRESSION=false` használatával kapcsolható ki.
- A valós idejű statisztikák az `omniroute_compression_status` alatt, az `analytics.mcpDescriptionCompression` mezőben jelennek meg, és a `source: "mcp_metadata_estimate"` címkével vannak ellátva, hogy megkülönböztethetők legyenek a szolgáltatói tényleges használati bizonylatoktól.

---

## Eszközök számának csökkentése (F4.3)

A leírások tömörítése az egyes eszközök metaadatait zsugorítja; az **eszközök számának csökkentése** ennél is tovább megy azzal, hogy magát a bejelentett eszközök számát is csökkenti. Kevesebb eszköz hirdetése a `tools/list` manifestben csökkenti a kérésenkénti tokenköltséget, amelyet a kliens modellje az eszközkatalógusért fizet („5. rétegű” tömörítés). A megvalósítás egy tisztán állapot nélküli szűrő az `open-sse/mcp-server/toolCardinality.ts` fájlban (`reduceToolManifest`), amelyet a `createMcpServer()` regisztrációs ciklusa használ az `open-sse/mcp-server/server.ts` fájlban.

**Opt-in, alapértelmezés szerint kikapcsolva.** A szűrő csak akkor fut le, ha a két környezeti változó közül legalább az egyik be van állítva; ha egyik sincs beállítva, mind a 129 eszköz változatlanul kerül bejelentésre.

| Változó          | Mód                                                                                                  |
| :--------------- | :--------------------------------------------------------------------------------------------------- |
| `MCP_TOOL_DENY`  | Tiltólista — vesszővel elválasztott eszköznevek, amelyek mindig kikerülnek a `tools/list` listából   |
| `MCP_TOOL_ALLOW` | Engedélyezési lista — vesszővel elválasztott eszköznevek; csak ezek maradnak meg, minden más kikerül |

A `deny` elsőbbséget élvez az `allow` értékkel szemben. A neveket vessző választja el, a szóközök le vannak vágva, az üres elemek pedig figyelmen kívül maradnak. Példák:

```bash
# Két eszköz eltávolítása a katalógusból
MCP_TOOL_DENY="omniroute_get_health,omniroute_list_combos" omniroute --mcp

# Csak az útválasztási és kvótaeszközök bejelentése (engedélyezési lista mód)
MCP_TOOL_ALLOW="omniroute_route_request,omniroute_check_quota" omniroute --mcp
```

**A szűrt eszközök eltávolítása:** a regisztráció mindig sikeres; a profil által elutasított eszközön ezt követően meghívódik a `.disable()` az MCP SDK kezelőjén, így az soha nem jelenik meg a `tools/list` listában, miközben az összekötés érintetlen marad (tiszta engedélyezés/letiltás, újraregisztráció nélkül). A profilfeldolgozó a `readMcpToolProfileFromEnv(process.env)`, amely `null` értéket ad vissza (nincs szűrés), ha mindkét változó üres.

A `reduceToolManifest` mögött álló gazdagabb `ToolProfile`-struktúra hatókörmetszet-alapú szűrést (`allowScopes`, `read:*` jellegű helyettesítő karakteres illesztéssel) és determinisztikus `maxTools` korlátot is támogat, de ez a két beállítás teljes manifestet igényel a regisztráció időpontjában, és jelenleg nem érhető el a környezeti változókon keresztül (a `tools/list` szintű hook nyomon követett utómunkaként szerepel). Az `estimateManifestTokens()` használható a manifest tokenköltségének összehasonlítására a csökkentés előtt és után.

---

## Futási életjel

A stdio-átvitel 5 másodpercenként menti az életképességi állapotot a `${DATA_DIR}/runtime/mcp-heartbeat.json` fájlba. A vezérlőpult (`/api/mcp/status`) ezt a fájlt, valamint a PID életképességét olvassa be az `online` érték meghatározásához. A HTTP-átvitelek ehelyett a folyamaton belüli `getMcpHttpStatus()` állapotát jelentik (nem írnak fájlt).

Az életjel-pillanatkép a következőket tartalmazza:

```json
{
  "pid": 12345,
  "startedAt": "2026-05-13T12:34:56.000Z",
  "lastHeartbeatAt": "2026-05-13T12:35:01.000Z",
  "version": "1.8.1",
  "transport": "stdio",
  "scopesEnforced": false,
  "allowedScopes": [],
  "toolCount": 110
}
```

---

## Naplózás auditálási célokra

Minden eszközhívást az `open-sse/mcp-server/audit.ts` a SQLite `mcp_tool_audit` táblájába naplóz:

- Az eszköz neve, argumentumai (eszközönkénti `auditLevel` szerinti kivonatolással/csonkolással), eredménye
- Időtartam ezredmásodpercben, sikeres/sikertelen jelző, hibaüzenet (ha alkalmazható)
- API-kulcs kivonata, időbélyeg
- A hatókör-megtagadások `scope_denied:<reason>` formában kerülnek naplózásra a hiányzó hatókörök listájával

A legutóbbi hívások vizsgálatához használja a vezérlőpultot, illetve a `/api/mcp/audit` és `/api/mcp/audit/stats` REST-végpontokat.

---

## Fájlok

| Fájl                                                                     | Cél                                                                         |
| :----------------------------------------------------------------------- | :-------------------------------------------------------------------------- |
| `open-sse/mcp-server/server.ts`                                          | MCP-szervergyár, stdio-belépési pont, hatókörhöz kötött eszközregisztrációk |
| `open-sse/mcp-server/httpTransport.ts`                                   | SSE + Streamable HTTP-átvitel (munkamenet-kezelés)                          |
| `open-sse/mcp-server/scopeEnforcement.ts`                                | Eszköz-hatókörök kiértékelése és a hívó feloldása                           |
| `open-sse/mcp-server/audit.ts`                                           | Eszközhívások auditnaplózása (`mcp_tool_audit`)                             |
| `open-sse/mcp-server/runtimeHeartbeat.ts`                                | stdio-életjel írója (`mcp-heartbeat.json`)                                  |
| `open-sse/mcp-server/descriptionCompressor.ts`                           | Leírástömörítés az eszköz-, prompt- és erőforrás-regiszterekhez             |
| `open-sse/mcp-server/schemas/tools.ts`                                   | Zod-sémák + eszközregiszter (`MCP_TOOLS`, 45 bejegyzés)                     |
| `open-sse/mcp-server/tools/advancedTools.ts`                             | 2. fázisú + gyorsítótáras + 1proxy eszközkezelők                            |
| `open-sse/mcp-server/tools/compressionTools.ts`                          | Tömörítési eszközkezelők                                                    |
| `open-sse/mcp-server/tools/memoryTools.ts`                               | Memóriaeszköz-definíciók (3 eszköz)                                         |
| `open-sse/mcp-server/tools/skillTools.ts`                                | Képességeszköz-definíciók (4 eszköz)                                        |
| `open-sse/mcp-server/tools/notionTools.ts`                               | Notion-kontextusforrás eszközdefiníciói (6 eszköz)                          |
| `open-sse/mcp-server/tools/gamificationTools.ts`                         | Játékszerűsítési eszközdefiníciók (8 eszköz)                                |
| `open-sse/mcp-server/tools/pluginTools.ts`                               | Bővítményregisztrációs és -kezelési eszközök (8 eszköz)                     |
| `src/app/api/mcp/status/route.ts`                                        | `/api/mcp/status` végpont                                                   |
| `src/app/api/mcp/tools/route.ts`                                         | `/api/mcp/tools` végpont                                                    |
| `src/app/api/mcp/sse/route.ts`                                           | `/api/mcp/sse` SSE-átviteli útvonal                                         |
| `src/app/api/mcp/stream/route.ts`                                        | `/api/mcp/stream` Streamable HTTP-átviteli útvonal                          |
| `src/app/api/mcp/audit/route.ts`                                         | `/api/mcp/audit` auditnapló-lekérdezés                                      |
| `src/app/api/mcp/audit/stats/route.ts`                                   | `/api/mcp/audit/stats` összesített auditmetrikák                            |
| `src/lib/notion/api.ts`                                                  | Notion REST API-ügyfél (újrapróbálkozás, időkorlát, hibabesorolás)          |
| `src/lib/db/notion.ts`                                                   | Notion-tokenek megőrzése (`key_value` tábla)                                |
| `src/app/api/settings/notion/route.ts`                                   | Notion-beállítások API-ja (GET/POST/DELETE)                                 |
| `src/app/(dashboard)/dashboard/endpoint/components/NotionSourceCard.tsx` | Notion-tokenek kezelési felülete                                            |
| `tests/unit/notion-api.test.ts`                                          | Notion API-ügyfél tesztjei (7)                                              |
| `tests/unit/notion-tools.test.ts`                                        | Notion-eszközök hatókör-kényszerítési tesztjei (10)                         |
| `tests/unit/db/notion.test.mjs`                                          | Notion DB-modul tesztjei (3)                                                |
