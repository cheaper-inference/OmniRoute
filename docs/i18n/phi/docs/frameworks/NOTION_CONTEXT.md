# Notion Context Source (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/NOTION_CONTEXT.md) · 🇪🇹 [am](../../../am/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/NOTION_CONTEXT.md) · 🇦🇿 [az](../../../az/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/NOTION_CONTEXT.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/NOTION_CONTEXT.md) · 🇩🇰 [da](../../../da/docs/frameworks/NOTION_CONTEXT.md) · 🇩🇪 [de](../../../de/docs/frameworks/NOTION_CONTEXT.md) · 🇬🇷 [el](../../../el/docs/frameworks/NOTION_CONTEXT.md) · 🇪🇸 [es](../../../es/docs/frameworks/NOTION_CONTEXT.md) · 🇪🇪 [et](../../../et/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/NOTION_CONTEXT.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/NOTION_CONTEXT.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇱 [he](../../../he/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/NOTION_CONTEXT.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/NOTION_CONTEXT.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/NOTION_CONTEXT.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇩 [id](../../../id/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇹 [it](../../../it/docs/frameworks/NOTION_CONTEXT.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/NOTION_CONTEXT.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇭 [km](../../../km/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇲 [my](../../../my/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇴 [no](../../../no/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [or](../../../or/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇰 [si](../../../si/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [te](../../../te/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇭 [th](../../../th/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/NOTION_CONTEXT.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/NOTION_CONTEXT.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/NOTION_CONTEXT.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/NOTION_CONTEXT.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/NOTION_CONTEXT.md)

---

> **Pinagmumulan ng katotohanan:** `src/lib/notion/api.ts` (REST client), `src/lib/db/notion.ts`
> (pagpapanatili ng token), `open-sse/mcp-server/tools/notionTools.ts` (6 na MCP tool),
> `src/app/api/settings/notion/route.ts` (settings API). Ang pagpaparehistro ng tool at
> pagkakabit ng scope ay nasa `open-sse/mcp-server/server.ts`.

## Ano ito

Maaaring kumonekta ang OmniRoute sa isang **Notion** workspace bilang **pinagmumulan ng konteksto** — isang read/write
na knowledge base na naa-access ng mga agent sa pamamagitan ng built-in na MCP server. Kapag na-configure na ang isang
Notion integration token, magagamit ng isang LLM ang mga MCP tool upang maghanap ng mga page at database,
magbasa ng nilalaman ng page at mga block tree, mag-query ng mga database gamit ang mga filter/sort, at magdagdag ng mga
bagong block — lahat ay ipinapadaan sa OmniRoute (na may retry, timeout, at pag-uuri ng error)
upang hindi kailanman direktang ma-access ng modelo ang Notion API.

Ang integration ay isang manipis at pinatibay na wrapper sa opisyal na Notion REST API
(`https://api.notion.com/v1`, `Notion-Version: 2026-03-11`). Nagdaragdag ang client
(`src/lib/notion/api.ts`) ng:

- **Retry na may exponential backoff** (hanggang 3 pagtatangka) para sa `429` at `5xx`.
- **55-segundong timeout ng request** sa pamamagitan ng `AbortController`.
- **May-type na pag-uuri ng error** — `NotionAuthError` (401/403),
  `NotionNotFoundError` (404), `NotionRateLimitError` (429, sinusunod ang mga pahiwatig na `retry after`),
  `NotionValidationError` (400/409), `NotionServerError` (5xx),
  `NotionTimeoutError`.
- **Paglilinis ng mensahe** na nag-aalis ng mga fragment na kahawig ng stack trace bago ipakita.

## Setup

meron** walang environment variable** para sa Notion token — ito ay nakaimbak sa SQLite `key_value` table (namespace `notion`, key `integration_token`) sa pamamagitan ng `src/lib/db/notion.ts`. I-configure ito mula sa** Mga Pinagmumulan ng Konteksto** tab ng Endpoint dashboard (ang kapatid ni `ObsidianSourceCard` na si `NotionSourceCard`), o sa pamamagitan ng mga setting REST API.

> [!NOTE]
> Ang token ay a**Notion internal integration token** . Gumawa ng integration sa <https://www.notion.com/my-integrations>, pagkatapos ay ibahagi ang pages/databases na gusto mong i-access ng OmniRoute sa integration na iyon ( ang modelo ng pahintulot ni Notion ay nakabatay sa pagbabahagi, hindi workspace-wide).

### I-configure sa pamamagitan ng REST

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

Ang lahat ng tatlong paraan ay nangangailangan ng pagpapatunay ng dashboard (`isAuthenticated`). Sa `POST`, OmniRoute ay unang nagpapatakbo ng isang 1-resultang pagsubok na paghahanap gamit ang bagong token. Kung tinanggihan ito ng Notion, o hindi maabot, mabibigo ang tawag sa `400` at mananatili sa lugar ang token na na-save na. Ang isang wastong token pagkatapos ay papalitan ang na-save; kung hindi ito maiimbak, ang tawag ay nabigo sa `500`.

## MCP tools (6)

Tinukoy sa `open-sse/mcp-server/tools/notionTools.ts`. Ang token ay naresolba sa oras ng tawag sa pamamagitan ng `getNotionToken()`; kung walang naka-configure ang tool ay nagtatapon ng `"Notion integration token not configured. Set it in Settings > Context Sources."`

| Tool                         | Saklaw         | Paglalarawan                                                                                                           |
| ---------------------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `notion_search`              | `read:notion`  | Maghanap ng mga pahina at database sa pamamagitan ng text query (nagbabalik ng mga pamagat, IDs, URLs). Naka-paginate. |
| `notion_get_page`            | `read:notion`  | Kumuha ng nilalaman at metadata ng isang pahina sa pamamagitan ng ID nito.                                             |
| `notion_list_block_children` | `read:notion`  | Ilista ang lahat ng block children ng isang block o page (ang block tree). Naka-paginate.                              |
| `notion_query_database`      | `read:notion`  | Mag-query ng database na may opsyonal na `filter` + `sorts` (Notion API format). Naka-paginate.                        |
| `notion_get_database`        | `read:notion`  | Kunin ang schema/metadata ng isang database sa pamamagitan ng ID.                                                      |
| `notion_append_blocks`       | `write:notion` | Idagdag ang mga block na bata sa isang umiiral na block o page (max 100 block bawat kahilingan).                       |

### Mga parameter ng input

- `notion_search` — `query` (1–500 character), `pageSize` (1–100, default 20), `startCursor` (opsyonal).
- `notion_get_page` — `pageId` (32-char hex o UUID).
- `notion_list_block_children` — `blockId`, `pageSize` (1–100, default 50), `startCursor` (opsyonal).
- `notion_query_database` — `databaseId`, `filter` (opsyonal, Notion filter format), `sorts` (opsyonal na array), `pageSize` (1–100, default 50), `startCursor` (opsyonal).
- `notion_get_database` — `databaseId`.
- `notion_append_blocks` — `blockId`, `children` (array ng mga block object), `after` (opsyonal na posisyon).

### Saklaw

Ang read tool ay nangangailangan ng `read:notion` at ang write tool ay nangangailangan ng `write:notion`. Ang mga saklaw ay ipinapatupad ng `withScopeEnforcement()` sa `open-sse/mcp-server/server.ts` kapag `OMNIROUTE_MCP_ENFORCE_SCOPES=true`, at palaging para sa isang HTTP/SSE na tumatawag na ang API key ay walang `manage`/`admin`; ang mga pinapayagang saklaw ng tumatawag ay nagmumula sa `OMNIROUTE_MCP_SCOPES` (comma-separated) o sa konteksto ng saklaw ng napatotohanang API key. Tingnan ang [MCP-SERVER.md](./MCP-SERVER.md) para sa buong saklaw na modelo.

## Mga Endpoint

| Pamamaraan | Path                   | Layunin                                       |
| ---------- | ---------------------- | --------------------------------------------- |
| `GET`      | `/api/settings/notion` | Ibalik ang `{ connected, hasToken }`.         |
| `POST`     | `/api/settings/notion` | I-save + i-validate ang integration token.    |
| `DELETE`   | `/api/settings/notion` | Idiskonekta (burahin ang nakaimbak na token). |

> Mga route ito para sa mga setting ng dashboard. **Walang pampublikong `/v1` Notion proxy
> endpoint** — maa-access lamang ang Notion sa pamamagitan ng mga MCP tool sa itaas.

## Mga kaso ng paggamit

- **Mga sagot na nakabatay sa kaalaman** — hayaan ang isang agent na gamitin ang `notion_search` sa workspace at
  ang `notion_get_page` sa nangungunang resulta bago sumagot, upang makapagbanggit ang mga tugon ng mga aktuwal na internal doc.
- **Mga workflow na sinusuportahan ng database** — gamitin ang `notion_query_database` sa isang tasks/CRM database na may
  mga filter + sort, pagkatapos ay ibuod o i-triage ang mga row.
- **Pagsulat pabalik / pag-log** — gamitin ang `notion_append_blocks` upang idagdag ang mga tala ng pulong, mga buod ng run,
  o output ng agent sa isang umiiral na page (append-only; walang mapanirang pag-edit).
- **Paggalugad ng istruktura** — gamitin ang `notion_list_block_children` upang libutin ang block tree ng isang page,
  o ang `notion_get_database` upang matuklasan ang property schema ng isang database bago ito i-query.

## Kaugnay

- [MCP Server](./MCP-SERVER.md) — mga transport, pagpapatupad ng saklaw, kumpletong imbentaryo ng mga tool.
- [Obsidian Context Source](./OBSIDIAN_CONTEXT.md) — ang isa pang built-in na context source.
- [Memory System](./MEMORY.md) — persistent na memorya ng pag-uusap (komplementaryong
  context layer, awtomatikong ini-inject sa halip na kunin gamit ang tool).
