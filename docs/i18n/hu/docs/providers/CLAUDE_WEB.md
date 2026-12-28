# Providers — Claude Web (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` OpenAI formátumú csevegési kérelmeket küld egy hitelesített `claude.ai` böngésző munkameneten keresztül. A végrehajtó normalizálja a szállított cookie-t, felold egy hitelesített szervezetet, előkészíti a beszélgetés állapotát, kiválaszt egy közvetlen vagy böngészős átvitelt, és szigorúan lefordítja az upstream SSE választ. A hangszerelés `open-sse/executors/claude-web.ts:320` ben van.

> **Új a webes cookie-szolgáltatók számára?**
>
> Olvas**`docs/getting-started/WEB-COOKIE-GUIDE.md`** az általános beállítási folyamathoz, a hitelesítési útmutatáshoz, a korlátozásokhoz és a hibaelhárításhoz, mielőtt követné ezt a szolgáltató-specifikus útmutatót.

### Modellkatalógus

A szolgáltatói nyilvántartás pontosan ezt a négy statikus IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`) modellt teszi közzé:

| ID modell                | Megjelenítési név       |
| ------------------------ | ----------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (web) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (web)  |
| `claude-sonnet-5`        | Claude Sonnet 5 (web)   |
| `claude-3-opus-20240229` | Claude Opus 3 (web)     |

Minden más ID modellt visszautasítanak 400-al, mielőtt bármit elküldenének a `claude.ai`.

> **Nyugdíjas modell:** `claude-sonnet-4-6` már nem kínálja az ingyenes claude.ai picker (a 2026-12-07-es rögzítésnél megszűntként szerepelt, és 2026-12-15-ig eltávolították), ezért nem szerepel a nyilvántartásban. `cw/claude-sonnet-4-6` hez rögzített kérések most 400-at adnak vissza; használjon helyette egy felsorolt modellt (`claude-haiku-5-5` az alapértelmezett).

A dinamikus modellfelderítés nincs megvalósítva ennél a szolgáltatónál. A fenti lista a futásidejű katalógus.

> [!WARNING]
> **Claude Web egy módja annak, hogy az ingyenes claude.ai felhasználók elérjék Claude, nem pedig a fizetős felhasználók.** Az ezt használó fizetős fiókok nagy valószínűséggel véglegesen kitiltásra kerülnek a Szolgáltatási feltételek megsértése miatt. Emiatt a szolgáltató modelllistája csak az ingyenes fiók által használható modelleket tartalmazza, valamint az Opus 3-at, amelyet Claude Code nem kínál.** A fizetős felhasználóknak erősen ajánlott Claude kód vagy a Anthropic API használata** , hacsak nincs szükségük Opus 3-ra.

### Igazolványok és szervezeti állásfoglalás

Adja meg a teljes `claude.ai` Cookie fejlécet vagy egy üres munkamenet-értéket. A csupasz értékeket `sessionKey`-re normalizáljuk; a többi cookie megmarad, ha rendelkezésre bocsátják. A végrehajtó elfogadja a cookie-t `cookie` vagy `apiKey` keresztül, és beolvassa az opcionális `deviceId` és `orgId` értékeket a kapcsolati adatokból (`open-sse/executors/claude-web.ts:72`).

Ha `orgId` hiányzik, a végrehajtó meghívja `GET https://claude.ai/api/organizations`, és a hitelesített Claude webes munkamenet (`open-sse/executors/claude-web.ts:141`) által visszaadott első szervezetet használja. Meghiúsul a bezárása, ha nem ad vissza érvényes szervezetet, az elutasított munkamenet-engedélyezést 401-ként jelzi, és megkülönbözteti a Cloudflare kihívást a hitelesítési hibától.

### Beszélgetési műveletek

Az opcionális legfelső szintű `claude_web` objektum szigorú. Az ismeretlen mezők elutasítva. Az elfogadott mezők `open-sse/executors/claude-web/session.ts:50`-ben vannak meghatározva:

| Mező                  | Jelentése                                                                    |
| --------------------- | ---------------------------------------------------------------------------- |
| `operation`           | `completion` alapértelmezés szerint; használja `retry` az újrapróbálkozáshoz |
| `conversation_id`     | Explicit UUID egy meglévő beszélgetéshez                                     |
| `parent_message_uuid` | Explicit UUID a szülői asszisztens üzenetéhez                                |
| `timezone`            | Érvényes IANA időzónanév                                                     |
| `locale`              | Szerkezetileg érvényes nyelvi beállítás                                      |
| `tool_states`         | Opcionális fiók-eszközállapot-tömb, 128 bejegyzésre korlátozva               |

Az előkészített kérések a két upstream végpont (`open-sse/executors/claude-web.ts:203`) egyikét használják:

- A `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion` új vagy követő köre megjelenik.
- Egy újrapróbálkozás jelenik meg `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion` oldalon.

Egy új fordulat `create_conversation_params` tartalmazza. A gyorsítótárazott vagy kifejezetten linkelt követés tartalmazza `parent_message_uuid`, és kihagyja `create_conversation_params`. Az újrapróbálkozáshoz mind a beszélgetés, mind a szülő üzenet állapota szükséges, és nem küld felszólítást (`open-sse/executors/claude-web/session.ts:254`). Az új beszélgetések megnyitják a hitelesített UI a `/new` címen; a gyorsítótárazott vagy kifejezetten linkelt követések megnyitják a pontos beszélgetési oldalt (`open-sse/executors/claude-web/session.ts:324`).

A beszélgetési állapot egy memórián belüli gyorsítótár, amelyet egy SHA-256 -fiók hatóköre és a hívó kanonikus átirata kulcsol. A bejegyzések 30 perc után lejárnak, és a gyorsítótár 5000 bejegyzésre korlátozódik (`open-sse/executors/claude-web/session.ts:12`). Az állapot csak azután történik meg, hogy a szigorú adatfolyam-elemző megfigyeli `message_stop`; a folyamat újraindul, dobja el. A gyorsítótár hiánya esetén a több üzenetet tartalmazó kérés egyetlen helyreállítási promptba sorosodik, ahelyett, hogy a korábbi üzeneteket csendben eldobnák.

A terület és az időzóna ezt az elsőbbséget használja: kérje `claude_web` értéket, a kapcsolati értéket, a futásidejű értéket, majd `en-US` a területi beállításhoz vagy `UTC` az időzónához (`open-sse/executors/claude-web/session.ts:218`).

### Eszközök és rakománykérések

A közvetlen kérések csak a hívó által biztosított szerkezetileg érvényes OpenAI függvényeszközöket alakítják át. Nincs gyártott statikus alapértelmezett szerszámlista (`open-sse/executors/claude-web/payload.ts:102`).

Ehelyett a böngészőkérések rögzítik a hitelesített UI kérést, és megőrzik annak fiókeszközeit, eszközállapotait és személyre szabott stílusait. Az előkészített beszélgetés, modell, érvelés, prompt és üzenet UUID mezői továbbra is felülírják a rögzített kérést (`open-sse/executors/claude-web/browserTransport.ts:175`). A böngészősablonokat fiók, szervezet, cookie, területi beállítás és időzóna hash-je határozza meg, és 30 perc múlva lejár (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Ha egy közvetlen kérés nem rendelkezik hívóeszközökkel, újra felhasználhatja a hatókörbe tartozó sablont; Az explicit hívó eszközök élveznek elsőbbséget (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Szállítás kiválasztása

Az alapértelmezett elérési út `sendClaudeWebDirect()`, amely `tlsFetchClaude()` a konfigurált Chrome 146-profillal és a mellékelt cookie-val (`open-sse/services/claudeTlsClient.ts:23`) hívja meg. Nem indít el megoldót, és nem gyárt cseresütit.

Állítsa `WEB_COOKIE_USE_BROWSER` értéket `1`, `true` vagy `on` értékre, hogy a fiókra kiterjedő böngészőadapter legyen az elsődleges átvitel. Állítsa be `OMNIROUTE_BROWSER_POOL` ugyanazon értékek valamelyikére, hogy a felismert Cloudflare 403 kihívás visszakerüljön a böngészőadapterre (`open-sse/executors/claude-web.ts:195`) történő közvetlen átvitelből. Más HTTP hibák nem váltják ki ezt a tartalékot.

A böngészőadapter a cookie-kat ugyanabban a gyűjtött Playwright kontextusban tartja, a fent leírt hatókörű hash kulcsot használja, és ebből a kontextusból küldi el a befejezést (`open-sse/executors/claude-web/browserTransport.ts:444`). Soha nem exportál böngésző által megoldott cookie-t a közvetlen TLS kliensbe. A böngésző újrapróbálásához egy le nem járt UI sablonra van szükség, amely ugyanahhoz a tényleges Playwright kontextushoz (`open-sse/executors/claude-web/browserTransport.ts:467`) van kötve. A böngésző válaszolvasása fokozatosan fut le a hitelesített oldalon, a tisztelet kérés törlődik, és törli az upstream törzset, amint az meghaladja a 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

A végrehajtó egy redukált audit vetületet ad vissza a megosztott kérésnaplózónak: a szervezet, a beszélgetés és az üzenet UUIDs, prompt szöveg, eszközdefiníciók, cookie-k és eszközazonosítók kizárva (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). A szállítási kivételek szintén általános kapcsolódási hibát adnak vissza, nem pedig a dobott üzenetet.

### SSE viselkedés

`createClaudeWebResponse()` kezeli LF vagy CRLF keretezést és a többsoros `data:` mezőket. A szövegdeltákat `content`, a gondolkodási deltákat `reasoning_content` re, az ismert metaadat-eseményeket pedig a `claude_web` válaszkiterjesztésre képezi le. Minden metaadat-esemény a saját mező engedélyezési listáján (`open-sse/executors/claude-web/stream.ts:37`) keresztül kerül kivetítésre. A beszélgetés, a szülő-üzenet, az asszisztens-üzenet és a művelet metaadatai szintén `X-OmniRoute-Claude-Web-*` fejlécekben (`open-sse/executors/claude-web/stream.ts:364`) jelennek meg.

Az elemző meghiúsul, ha rosszul formázott JSON, upstream `error` események, ismeretlen eseménytípusok, érvénytelen sorrend, tartalomblokk eltérések vagy EOF előtti `message_stop`. A streaming kimenet egy befejező darabot és egy `[DONE]` bocsát ki; A pufferelt kimenet ugyanazt az elemzőt használja. Az elemző azonnal terminálként kezeli `message_stop`, törli a záró upstream adatokat, és továbbítja a lefelé irányuló törlést az upstream olvasónak (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). A befejezetlen SSE sorok és a felhalmozott események korlátja 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Fájlok

| Fájl                                                     | Cél                                                |
| -------------------------------------------------------- | -------------------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Statikus szolgáltatói modell-nyilvántartás         |
| `open-sse/executors/claude-web.ts`                       | Végrehajtó hangszerelés                            |
| `open-sse/executors/claude-web/payload.ts`               | Teher- és szerszámátalakítás                       |
| `open-sse/executors/claude-web/session.ts`               | Kapcsolja be az állapot és az átírás gyorsítótárát |
| `open-sse/executors/claude-web/transport.ts`             | Közvetlen szállítási adapter                       |
| `open-sse/executors/claude-web/browserTransport.ts`      | Fiókra kiterjedő böngészőadapter                   |
| `open-sse/executors/claude-web/stream.ts`                | Szigorú SSE fordítás                               |
| `open-sse/services/claudeTlsClient.ts`                   | Natív TLS szállítás                                |
| `open-sse/services/browserPool.ts`                       | Összevont Playwright összefüggések                 |

### Tesztelés

Futtassa a determinisztikus Claude webcsomagot valódi hitelesítő adatok nélkül:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

A `tests/unit/claude-web-auto-refresh.test.ts` drámaírófüggő esetei kifejezetten kimaradtak. Ez a lerakat jelenleg nem definiál hitelesítő adatokkal rendelkező Claude webes élő teszt szkriptet, így ezek az átugrott esetek nem futásidejűek.

### Beállítás

1. Indítsa el OmniRoute `npm run dev` vel vagy egy beépített telepítéssel.
2. Nyissa meg az irányítópultot. → Providers → Szolgáltató hozzáadása.
3. Válassza ki a Web Cookie kategóriát, majd Claude Web lehetőséget.
4. Illessze be a hitelesített `claude.ai` -kérésből kimásolt teljes Cookie-fejlécet.
