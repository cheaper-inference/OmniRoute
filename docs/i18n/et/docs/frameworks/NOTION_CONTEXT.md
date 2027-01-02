# Notion Context Source (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/NOTION_CONTEXT.md) · 🇪🇹 [am](../../../am/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/NOTION_CONTEXT.md) · 🇦🇿 [az](../../../az/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/NOTION_CONTEXT.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/NOTION_CONTEXT.md) · 🇩🇰 [da](../../../da/docs/frameworks/NOTION_CONTEXT.md) · 🇩🇪 [de](../../../de/docs/frameworks/NOTION_CONTEXT.md) · 🇬🇷 [el](../../../el/docs/frameworks/NOTION_CONTEXT.md) · 🇪🇸 [es](../../../es/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/NOTION_CONTEXT.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/NOTION_CONTEXT.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇱 [he](../../../he/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/NOTION_CONTEXT.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/NOTION_CONTEXT.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/NOTION_CONTEXT.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇩 [id](../../../id/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇹 [it](../../../it/docs/frameworks/NOTION_CONTEXT.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/NOTION_CONTEXT.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇭 [km](../../../km/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇲 [my](../../../my/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇴 [no](../../../no/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [or](../../../or/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇰 [si](../../../si/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [te](../../../te/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇭 [th](../../../th/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/NOTION_CONTEXT.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/NOTION_CONTEXT.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/NOTION_CONTEXT.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/NOTION_CONTEXT.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/NOTION_CONTEXT.md)

---

> **Tõeallikad:** `src/lib/notion/api.ts` (REST-klient), `src/lib/db/notion.ts`
> (tokeni püsiv salvestamine), `open-sse/mcp-server/tools/notionTools.ts` (6 MCP-tööriista),
> `src/app/api/settings/notion/route.ts` (seadete API). Tööriistade registreerimine ja õiguste
> sidumine asuvad failis `open-sse/mcp-server/server.ts`.

## Mis see on

OmniRoute saab ühendada **Notioni** tööruumiga, kasutades seda **kontekstiallikana** — lugemis- ja kirjutamisõigusega
teadmusbaasina, millele agendid pääsevad juurde sisseehitatud MCP-serveri kaudu. Kui Notioni
integratsioonitoken on seadistatud, võimaldavad MCP-tööriistad LLM-il otsida lehti ja andmebaase,
lugeda lehtede sisu ja plokipuid, teha andmebaasipäringuid filtrite ja sortimisega ning lisada uusi
plokke — kõike seda vahendab OmniRoute (koos korduskatsete, ajalõpu ja vigade liigitamisega),
nii et mudel ei pöördu kunagi otse Notioni API poole.

Integratsioon on ametliku Notioni REST API õhuke, töökindlamaks muudetud ümbris
(`https://api.notion.com/v1`, `Notion-Version: 2026-03-11`). Klient
(`src/lib/notion/api.ts`) lisab:

- **Korduskatsed eksponentsiaalse viivitusega** (kuni 3 katset) vastuste `429` ja `5xx` korral.
- **55-sekundilise päringu ajalõpu** `AbortController`-i kaudu.
- **Tüübitud vigade liigitamise** — `NotionAuthError` (401/403),
  `NotionNotFoundError` (404), `NotionRateLimitError` (429, arvestab `retry after`
  vihjeid), `NotionValidationError` (400/409), `NotionServerError` (5xx),
  `NotionTimeoutError`.
- **Sõnumite puhastamise**, mis eemaldab enne kuvamist pinujälge meenutavad fragmendid.

## Seadistamine

On olemas** keskkonnamuutujat pole** Notion märgi — jaoks salvestatakse see `src/lib/db/notion.ts` kaudu SQLite `key_value` tabelisse (nimeruum `notion`, võti `integration_token`). Seadistage see rakendusest** Konteksti allikad** lõpp-punkti armatuurlaua vahekaardilt (`ObsidianSourceCard`'s sibling `NotionSourceCard`) või seadete REST API kaudu.

> [!NOTE]
> Märk on a**Notion sisemine integratsioonimärk** . Looge integratsioon saidil <https://www.notion.com/my-integrations>, seejärel jagage pages/databases millele soovite, OmniRoute saaks selle integratsiooniga juurde pääseda (Notion loamudel on jagamispõhine, mitte kogu tööruumi hõlmav).

### Seadistage REST kaudu

```bash
# Save + validate the integration token (POST validates by issuing a test search)
curl -X POST http://localhost:20128/api/settings/notion \
  -H "Content-Type: application/json" \
  -d '{"token":"ntn_xxx"}'

# Check connection status
curl http://localhost:20128/api/settings/notion

# Disconnect (clears the stored token)
curl -X DELETE http://localhost:20128/api/settings/notion
```

Kõik kolm meetodit nõuavad armatuurlaua autentimist (`isAuthenticated`). Rakenduses `POST` käivitab OmniRoute esmalt 1-tulemusega testotsingu uue märgiga. Kui Notion keeldub sellest või seda pole võimalik kätte saada, nurjub kõne `400` ja juba salvestatud tunnus jääb paigale. Salvestatud märgi asendab kehtiv märk; kui seda ei saa salvestada, nurjub kõne `500` abil.

## MCP tööriistad (6)

Määratletud keeles `open-sse/mcp-server/tools/notionTools.ts`. Token lahendatakse kõne ajal `getNotionToken()` kaudu; kui ükski pole konfigureeritud, viskab tööriist `"Notion integration token not configured. Set it in Settings > Context Sources."`

| Tööriist                     | Ulatus         | Kirjeldus                                                                                     |
| ---------------------------- | -------------- | --------------------------------------------------------------------------------------------- |
| `notion_search`              | `read:notion`  | Otsi lehekülgi ja andmebaase tekstipäringu järgi (tagastab pealkirjad, IDs, URLs). Lehtedega. |
| `notion_get_page`            | `read:notion`  | Hankige lehe sisu ja metaandmed selle ID abil.                                                |
| `notion_list_block_children` | `read:notion`  | Loetlege kõik ploki või lehe (plokipuu) ploki alamastmed. Lehtedega.                          |
| `notion_query_database`      | `read:notion`  | Tehke päring andmebaasist valikulise `filter` + `sorts` (Notion API vorminguga). Lehtedega.   |
| `notion_get_database`        | `read:notion`  | Hankige ID andmebaasi schema/metadata.                                                        |
| `notion_append_blocks`       | `write:notion` | Lisa olemasolevale plokile või lehele ploki alam (max 100 plokki päringu kohta).              |

### Sisendparameetrid

- `notion_search` — `query` (1–500 tähemärki), `pageSize` (1–100, vaikimisi 20), `startCursor` (valikuline).
- `notion_get_page` — `pageId` (32 tähemärgiga hex või UUID).
- `notion_list_block_children` — `blockId`, `pageSize` (1–100, vaikimisi 50), `startCursor` (valikuline).
- `notion_query_database` — `databaseId`, `filter` (valikuline, Notion filtrivorming), `sorts` (valikuline massiiv), `pageSize` (1–100, vaikeväärtus 50), `startCursor` (valikuline).
- `notion_get_database` — `databaseId`.
- `notion_append_blocks` — `blockId`, `children` (plokiobjektide massiiv), `after` (valikuline asukoht).

### Ulatused

Lugemistööriistad nõuavad `read:notion` ja kirjutamistööriist `write:notion`. Ulatused jõustatakse `withScopeEnforcement()` -ga `open-sse/mcp-server/server.ts`, kui `OMNIROUTE_MCP_ENFORCE_SCOPES=true`, ja alati HTTP/SSE helistaja jaoks, kelle API klahvil puudub `manage`/`admin`; helistaja lubatud ulatused pärinevad `OMNIROUTE_MCP_SCOPES` (komadega eraldatud) või autentitud API -võtme ulatuse kontekstist. Vaadake täielikku mudelit [MCP-SERVER.md](./MCP-SERVER.md).

## Lõpp-punktid

| Meetod   | Tee                    | Eesmärk                                           |
| -------- | ---------------------- | ------------------------------------------------- |
| `GET`    | `/api/settings/notion` | Tagastab `{ connected, hasToken }`.               |
| `POST`   | `/api/settings/notion` | Salvestab ja valideerib integratsioonitõendi.     |
| `DELETE` | `/api/settings/notion` | Katkestab ühenduse (kustutab salvestatud tõendi). |

> Need on töölaua seadete marsruudid. Avalikku `/v1` Notioni puhverserveri
> lõpp-punkti **ei ole** — Notioniga suheldakse ainult ülaltoodud MCP-tööriistade kaudu.

## Kasutusjuhud

- **Teadmusel põhinevad vastused** — laske agendil teha tööruumis `notion_search` ja
  enne vastamist parima vaste jaoks `notion_get_page`, et vastustes viidataks tegelikele sisedokumentidele.
- **Andmebaasipõhised töövood** — tehke ülesannete/CRM-i andmebaasis filtrite ja
  sortimisega `notion_query_database`, seejärel tehke ridadest kokkuvõte või määrake nende prioriteedid.
- **Tagasikirjutamine/logimine** — kasutage `notion_append_blocks`, et lisada olemasolevale
  lehele koosolekumärkmeid, käivituste kokkuvõtteid või agendi väljundit (ainult lisamine; hävitavaid muudatusi ei tehta).
- **Struktuuri uurimine** — kasutage lehe plokipuu läbimiseks `notion_list_block_children`
  või andmebaasi atribuudiskeemi tuvastamiseks enne päringu tegemist `notion_get_database`.

## Seotud teemad

- [MCP-server](./MCP-SERVER.md) — transpordid, ulatuse jõustamine ja tööriistade täielik loend.
- [Obsidiani kontekstiallikas](./OBSIDIAN_CONTEXT.md) — teine sisseehitatud kontekstiallikas.
- [Mälusüsteem](./MEMORY.md) — püsiv vestlusmälu (täiendav kontekstikiht,
  mis lisatakse automaatselt, mitte ei hangita tööriistaga).
