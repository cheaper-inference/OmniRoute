# Notion Context Source (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/NOTION_CONTEXT.md) · 🇪🇹 [am](../../../am/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/NOTION_CONTEXT.md) · 🇦🇿 [az](../../../az/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/NOTION_CONTEXT.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/NOTION_CONTEXT.md) · 🇩🇰 [da](../../../da/docs/frameworks/NOTION_CONTEXT.md) · 🇩🇪 [de](../../../de/docs/frameworks/NOTION_CONTEXT.md) · 🇬🇷 [el](../../../el/docs/frameworks/NOTION_CONTEXT.md) · 🇪🇸 [es](../../../es/docs/frameworks/NOTION_CONTEXT.md) · 🇪🇪 [et](../../../et/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/NOTION_CONTEXT.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/NOTION_CONTEXT.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇱 [he](../../../he/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/NOTION_CONTEXT.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/NOTION_CONTEXT.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇩 [id](../../../id/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇹 [it](../../../it/docs/frameworks/NOTION_CONTEXT.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/NOTION_CONTEXT.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇭 [km](../../../km/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/NOTION_CONTEXT.md) · 🇲🇲 [my](../../../my/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇴 [no](../../../no/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [or](../../../or/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/NOTION_CONTEXT.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/NOTION_CONTEXT.md) · 🇱🇰 [si](../../../si/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/NOTION_CONTEXT.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/NOTION_CONTEXT.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/NOTION_CONTEXT.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/NOTION_CONTEXT.md) · 🇮🇳 [te](../../../te/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇭 [th](../../../th/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/NOTION_CONTEXT.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/NOTION_CONTEXT.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/NOTION_CONTEXT.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/NOTION_CONTEXT.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/NOTION_CONTEXT.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/NOTION_CONTEXT.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/NOTION_CONTEXT.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/NOTION_CONTEXT.md)

---

> **Izvor istine:** `src/lib/notion/api.ts` (REST klijent), `src/lib/db/notion.ts`
> (pohrana tokena), `open-sse/mcp-server/tools/notionTools.ts` (6 MCP alata),
> `src/app/api/settings/notion/route.ts` (API za postavke). Registracija alata i povezivanje
> opsega nalaze se u `open-sse/mcp-server/server.ts`.

## Što je to

OmniRoute se može povezati s radnim prostorom **Notion** kao **izvorom konteksta** — bazom
znanja za čitanje i pisanje kojoj agenti pristupaju putem ugrađenog MCP poslužitelja. Nakon
konfiguriranja tokena integracije Notion, MCP alati omogućuju LLM-u pretraživanje stranica i
baza podataka, čitanje sadržaja stranica i stabala blokova, slanje upita bazama podataka uz
filtre/sortiranje te dodavanje novih blokova — sve posredstvom OmniRoutea (uz ponovne pokušaje,
vremensko ograničenje i klasifikaciju pogrešaka), tako da model nikada izravno ne pristupa
Notion API-ju.

Integracija je tanak, ojačan omotač oko službenog Notion REST API-ja
(`https://api.notion.com/v1`, `Notion-Version: 2026-03-11`). Klijent
(`src/lib/notion/api.ts`) dodaje:

- **Ponovne pokušaje s eksponencijalnim odmakom** (do 3 pokušaja) za `429` i `5xx`.
- **Vremensko ograničenje zahtjeva od 55 sekundi** putem `AbortController`.
- **Tipiziranu klasifikaciju pogrešaka** — `NotionAuthError` (401/403),
  `NotionNotFoundError` (404), `NotionRateLimitError` (429, poštuje smjernice `retry after`),
  `NotionValidationError` (400/409), `NotionServerError` (5xx),
  `NotionTimeoutError`.
- **Sanitizaciju poruka** koja uklanja fragmente nalik tragovima stoga prije prikazivanja.

## Postavljanje

Postoji** nema varijable okoline** za Notion token — pohranjuje se u SQLite `key_value` tablicu (namenski prostor `notion`, ključ `integration_token`) preko `src/lib/db/notion.ts`. Konfigurirajte ga iz** Izvori konteksta** karticu Endpoint nadzorne ploče (`ObsidianSourceCard`-ov brat `NotionSourceCard`), ili putem postavki REST API.

> [!NOTE]
> Token je a**Notion interni integracijski token** . Stvorite integraciju na <https://www.notion.com/my-integrations>, zatim podijelite pages/databases kojem želite da OmniRoute pristupi s tom integracijom (model dopuštenja Notion-a temelji se na dijeljenju, a ne na radnom prostoru).

### Konfigurirajte putem REST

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

Sve tri metode zahtijevaju provjeru autentičnosti nadzorne ploče (`isAuthenticated`). Na `POST`, OmniRoute prvo pokreće probno pretraživanje s 1 rezultatom s novim tokenom. Ako ga Notion odbije ili se ne može dobiti, poziv ne uspijeva sa `400` i već spremljeni token ostaje na mjestu. Važeći token tada zamjenjuje spremljeni; ako se ne može pohraniti, poziv ne uspijeva s `500`.

## MCP alati (6)

Definirano u `open-sse/mcp-server/tools/notionTools.ts`. Token se rješava u vrijeme poziva putem `getNotionToken()`; ako nijedan nije konfiguriran, alat izbacuje `"Notion integration token not configured. Set it in Settings > Context Sources."`

| Alat                         | Opseg          | Opis                                                                                              |
| ---------------------------- | -------------- | ------------------------------------------------------------------------------------------------- |
| `notion_search`              | `read:notion`  | Pretraživanje stranica i baza podataka tekstualnim upitom (vraća naslove, IDs, URLs). Paginirano. |
| `notion_get_page`            | `read:notion`  | Dobijte sadržaj i metapodatke stranice prema ID.                                                  |
| `notion_list_block_children` | `read:notion`  | Popis svih potomaka blokova bloka ili stranice (stablo blokova). Paginirano.                      |
| `notion_query_database`      | `read:notion`  | Upit bazi podataka s izbornim `filter` + `sorts` (Notion API format). Paginirano.                 |
| `notion_get_database`        | `read:notion`  | Uzmite schema/metadata baze podataka pomoću ID.                                                   |
| `notion_append_blocks`       | `write:notion` | Dodavanje djece blokova postojećem bloku ili stranici (maksimalno 100 blokova po zahtjevu).       |

### Ulazni parametri

- `notion_search` — `query` (1–500 znakova), `pageSize` (1–100, zadano 20), `startCursor` (neobavezno).
- `notion_get_page` — `pageId` (32-char hex ili UUID).
- `notion_list_block_children` — `blockId`, `pageSize` (1–100, zadano 50), `startCursor` (neobavezno).
- `notion_query_database` — `databaseId`, `filter` (izborno, Notion format filtra), `sorts` (izborno polje), `pageSize` (1–100, zadano 50), `startCursor` (izborno).
- `notion_get_database` — `databaseId`.
- `notion_append_blocks` — `blockId`, `children` (niz blok objekata), `after` (neobavezna pozicija).

### Opsezi

Alati za čitanje zahtijevaju `read:notion`, a alati za pisanje `write:notion`. Opsege nameće `withScopeEnforcement()` u `open-sse/mcp-server/server.ts` kada `OMNIROUTE_MCP_ENFORCE_SCOPES=true`, i uvijek za HTTP/SSE pozivatelja čijem API ključu nedostaje `manage`/`admin`; dopušteni opseg pozivatelja dolazi iz konteksta opsega `OMNIROUTE_MCP_SCOPES` (odvojenog zarezom) ili autentificiranog konteksta ključa API. Pogledajte [MCP-SERVER.md](./MCP-SERVER.md) za model punog opsega.

## Krajnje točke

| Metoda   | Putanja                | Svrha                                    |
| -------- | ---------------------- | ---------------------------------------- |
| `GET`    | `/api/settings/notion` | Vraća `{ connected, hasToken }`.         |
| `POST`   | `/api/settings/notion` | Sprema i provjerava integracijski token. |
| `DELETE` | `/api/settings/notion` | Prekida vezu (briše pohranjeni token).   |

> Ovo su rute za postavke nadzorne ploče. **Ne postoji javna `/v1` proxy krajnja
> točka za Notion** — Notionu se pristupa isključivo putem gore navedenih MCP alata.

## Slučajevi upotrebe

- **Odgovori utemeljeni na znanju** — omogućite agentu da pomoću `notion_search` pretraži radni prostor i
  pomoću `notion_get_page` dohvati najrelevantniji rezultat prije odgovaranja kako bi odgovori citirali stvarnu internu dokumentaciju.
- **Tijekovi rada utemeljeni na bazi podataka** — pomoću `notion_query_database` pretražite bazu zadataka/CRM-a uz
  filtre i sortiranja, a zatim sažmite ili trijažirajte retke.
- **Povratni zapis / bilježenje** — upotrijebite `notion_append_blocks` za dodavanje bilješki sa sastanaka, sažetaka
  izvođenja ili izlaza agenta na postojeću stranicu (samo dodavanje; bez destruktivnih izmjena).
- **Istraživanje strukture** — upotrijebite `notion_list_block_children` za obilazak stabla blokova stranice
  ili `notion_get_database` za otkrivanje sheme svojstava baze podataka prije njezina pretraživanja.

## Povezano

- [MCP poslužitelj](./MCP-SERVER.md) — prijenosi, provedba opsega, potpuni popis alata.
- [Obsidian kao izvor konteksta](./OBSIDIAN_CONTEXT.md) — drugi ugrađeni izvor konteksta.
- [Sustav memorije](./MEMORY.md) — trajna konverzacijska memorija (komplementarni
  sloj konteksta koji se umeće automatski umjesto dohvaćanja alatom).
